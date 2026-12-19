import { renderSVG } from 'uqr';
import {
  cleanupStaleOpfsFiles,
  decryptFile,
  decryptStream,
  encryptHybrid,
  encryptLink,
  generateHybridKeyPair,
  unpackDecryptedFiles,
  type DecryptedEntry,
  type HybridKeyPair,
} from './lib/pqcrypto';
import {
  formatBytes,
  formatCode,
  formatCountdown,
  formatMbps,
  normalizeCode,
  triggerDownload,
} from './lib/format';
import { mountLangSwitcher, onLangChange, t } from './lib/i18n';

interface AppConfig {
  handle?: string;
  maxFileBytes: number;
  codeTtlSeconds: number;
  turnstileSiteKey: string;
  adsenseClient: string;
  adsenseSlot: string;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        opts: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          size?: 'invisible' | 'compact' | 'normal' | 'flexible';
          appearance?: 'always' | 'execute' | 'interaction-only';
          execution?: 'execute' | 'render';
          callback: (token: string) => void;
          'before-interactive-callback'?: () => void;
          'after-interactive-callback'?: () => void;
          'error-callback'?: () => void;
          'expired-callback'?: () => void;
        },
      ) => string;
      execute: (widgetId: string) => void;
      reset: (widgetId: string) => void;
    };
    adsbygoogle?: unknown[];
  }
}

const $ = <T extends HTMLElement>(id: string): T => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el as T;
};

let config: AppConfig = {
  maxFileBytes: 2_147_483_648,
  codeTtlSeconds: 300,
  turnstileSiteKey: '',
  adsenseClient: '',
  adsenseSlot: '',
};

const MAX_FILES_PER_TRANSFER = 50;
const LARGE_NOTICE_BYTES = 500 * 1024 * 1024;

// Receiver state
let receiverKeys: HybridKeyPair | null = null;
let activeCode = '';
let activeToken = '';
let activeExpiresAt = 0;
let ws: WebSocket | null = null;
let timerInterval: number | null = null;
let lastReceivedFiles: DecryptedEntry[] = [];
let lastReceivedCleanup: (() => Promise<void>) | null = null;
let activeTransferCount = 0;
let wakeLockSentinel: { release: () => Promise<void> } | null = null;

async function acquireWakeLock(): Promise<void> {
  try {
    const wl = (navigator as Navigator & {
      wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
    }).wakeLock;
    if (wl && !wakeLockSentinel && document.visibilityState === 'visible') {
      wakeLockSentinel = await wl.request('screen');
    }
  } catch {
    // Wake Lock unsupported or denied — ignore safely
  }
}

async function releaseWakeLock(): Promise<void> {
  const sentinel = wakeLockSentinel;
  wakeLockSentinel = null;
  if (sentinel) await sentinel.release().catch(() => {});
}

function beginActiveTransfer(): void {
  activeTransferCount += 1;
  void acquireWakeLock();
}

function endActiveTransfer(): void {
  activeTransferCount = Math.max(0, activeTransferCount - 1);
  if (activeTransferCount === 0) {
    void releaseWakeLock();
  }
}
let pendingIncoming: {
  transferId: string;
  senderName: string;
  size: number;
  fileCount: number;
  downloadUrl: string;
  sas: string;
} | null = null;

// Sender state
let selectedFiles: File[] = [];
let lookedUpTarget: { code: string; receiverName: string; pubKey: string } | null = null;
let lastSentTarget: { code: string; receiverName: string } | null = null;
let qrPrefilledCode = '';
let otpInputs: HTMLInputElement[] = [];

// Turnstile lazy invisible helper
let turnstileWidgetId: string | null = null;
let turnstileResolver: ((token: string) => void) | null = null;
let turnstileRejecter: ((err: Error) => void) | null = null;

function loadScript(src: string, attrs?: Record<string, string>): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
    }
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(s);
  });
}

async function getTurnstileToken(): Promise<string> {
  if (!config.turnstileSiteKey) return '';
  if (!window.turnstile) {
    await loadScript(
      'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit',
    );
  }
  const container = $<HTMLDivElement>('turnstile-mount');
  return new Promise<string>((resolve, reject) => {
    turnstileResolver = resolve;
    turnstileRejecter = reject;
    if (!turnstileWidgetId) {
      turnstileWidgetId = window.turnstile!.render(container, {
        sitekey: config.turnstileSiteKey,
        theme: 'light',
        appearance: 'interaction-only',
        execution: 'execute',
        'before-interactive-callback': () => {
          container.classList.remove('turnstile-silent');
        },
        'after-interactive-callback': () => {
          container.classList.add('turnstile-silent');
        },
        callback: (token: string) => {
          container.classList.add('turnstile-silent');
          turnstileResolver?.(token);
          turnstileResolver = null;
          turnstileRejecter = null;
        },
        'error-callback': () => {
          container.classList.add('turnstile-silent');
          turnstileRejecter?.(new Error('Bot verification failed.'));
          turnstileResolver = null;
          turnstileRejecter = null;
        },
        'expired-callback': () => {
          if (turnstileWidgetId) window.turnstile?.reset(turnstileWidgetId);
        },
      });
    } else {
      window.turnstile!.reset(turnstileWidgetId);
    }
    window.turnstile!.execute(turnstileWidgetId);
  });
}

async function initAdSense(): Promise<void> {
  const slotWrap = $<HTMLElement>('ad-slot-wrap');
  const mount = $<HTMLDivElement>('ad-slot-mount');
  if (!config.adsenseClient || !config.adsenseSlot) {
    slotWrap.classList.add('hidden');
    return;
  }
  mount.innerHTML = '';
  const ins = document.createElement('ins');
  ins.className = 'adsbygoogle';
  ins.style.display = 'block';
  ins.style.width = '100%';
  ins.style.minHeight = '90px';
  ins.setAttribute('data-ad-client', config.adsenseClient);
  ins.setAttribute('data-ad-slot', config.adsenseSlot);
  ins.setAttribute('data-ad-format', 'horizontal');
  ins.setAttribute('data-full-width-responsive', 'true');
  mount.appendChild(ins);
  slotWrap.classList.remove('hidden');

  try {
    if (!document.querySelector('script[src*="adsbygoogle.js"]')) {
      await loadScript(
        `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(config.adsenseClient)}`,
        { crossorigin: 'anonymous' },
      );
    }
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  } catch {
    // Ad-blocker active — fail silently.
  }
}

function setStatus(elId: string, msg: string | null, tone: '' | 'ok' | 'err' = '', center = false): void {
  const el = $<HTMLElement>(elId);
  if (!msg) {
    el.classList.add('hidden');
    return;
  }
  el.textContent = msg;
  el.className = `status-line${center ? ' status-center' : ''}${tone ? ` ${tone}` : ''}`;
  el.classList.remove('hidden');
}

function setProgress(barId: string, pct: number | null): void {
  const bar = $<HTMLProgressElement>(barId);
  if (pct === null) {
    bar.classList.add('hidden');
    bar.value = 0;
  } else {
    bar.classList.remove('hidden');
    bar.value = Math.max(0, Math.min(100, pct));
  }
}

async function apiJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'same-origin',
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });
  const data = (await res.json().catch(() => ({}))) as { error?: string } & T;
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

// OTP 6-slot helpers
function getOtpCode(): string {
  return otpInputs.map((el) => el.value).join('');
}

function setOtpCode(raw: string): void {
  const digits = normalizeCode(raw);
  for (let i = 0; i < 6; i++) {
    const ch = digits[i] || '';
    otpInputs[i].value = ch;
    otpInputs[i].classList.toggle('filled', ch !== '');
  }
  setStatus('send-status', null);
  updateSendButton();
  void lookupCode(digits);
}

function setHandleUI(handle: string): void {
  $<HTMLSpanElement>('identity-handle').textContent = handle;
  const spec = document.getElementById('spec-handle');
  if (spec) {
    spec.removeAttribute('data-i18n');
    spec.textContent = handle;
  }
}

async function loadIdentity(): Promise<void> {
  const data = await apiJson<{ handle: string }>('/api/identity');
  setHandleUI(data.handle);
}

async function refreshIdentity(): Promise<void> {
  const btn = $<HTMLButtonElement>('identity-refresh');
  btn.disabled = true;
  try {
    const data = await apiJson<{ handle: string }>('/api/identity/refresh', {
      method: 'POST',
      body: '{}',
    });
    setHandleUI(data.handle);
    await registerReceiverCode();
  } catch (err) {
    setStatus('receive-status', (err as Error).message, 'err');
  } finally {
    btn.disabled = false;
  }
}

function updateQr(code: string): void {
  const qrUrl = `${window.location.origin}/?to=${formatCode(code)}`;
  $<HTMLDivElement>('qr-svg').innerHTML = renderSVG(qrUrl, {
    ecc: 'M',
    border: 1,
    blackColor: '#0061ff',
    whiteColor: '#ffffff',
  });
  $<HTMLSpanElement>('qr-caption').textContent = qrUrl.replace(/^https?:\/\//, '');
}

function startCountdown(): void {
  if (timerInterval) clearInterval(timerInterval);
  const meta = $<HTMLSpanElement>('receive-timer');
  const ttlBar = document.getElementById('receive-ttl-bar') as HTMLProgressElement | null;
  const totalMs = Math.max(1000, config.codeTtlSeconds * 1000);
  const tick = () => {
    const remaining = Math.max(0, activeExpiresAt - Date.now());
    meta.textContent = formatCountdown(activeExpiresAt);
    if (ttlBar) {
      ttlBar.value = Math.min(100, (remaining / totalMs) * 100);
    }
    if (remaining <= 0 && activeExpiresAt > 0) {
      clearInterval(timerInterval!);
      timerInterval = null;
      meta.textContent = t('recv.expired');
      setStatus('receive-status', t('recv.expiredMsg'), '');
    }
  };
  tick();
  timerInterval = window.setInterval(tick, 1000);
}

function connectReceiverSocket(code: string, token: string): void {
  if (ws) {
    try {
      ws.close();
    } catch {
      // ignore
    }
  }
  const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const wsUrl = `${proto}//${window.location.host}/api/receive/ws?code=${encodeURIComponent(code)}&token=${encodeURIComponent(token)}`;
  ws = new WebSocket(wsUrl);

  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(String(ev.data)) as {
      type: string;
      transferId?: string;
      senderName?: string;
      size?: number;
      fileCount?: number;
      sas?: string;
      downloadUrl?: string;
      expiresAt?: number;
    };

    if (msg.type === 'connected') {
      setStatus('receive-status', null);
    } else if (msg.type === 'incoming') {
      if (msg.expiresAt) {
        activeExpiresAt = Math.max(activeExpiresAt, msg.expiresAt);
      }
      $<HTMLDivElement>('receive-done-row').classList.add('hidden');
      $<HTMLDivElement>('receive-file-list').classList.add('hidden');
      $<HTMLDivElement>('receive-prompt').classList.add('hidden');
      setStatus(
        'receive-status',
        t('recv.uploadingFrom', {
          name: msg.senderName || 'sender',
          size: formatBytes(msg.size || 0),
        }),
        '',
      );
      setProgress('receive-progress', 15);
    } else if (msg.type === 'ready' && msg.downloadUrl && msg.transferId) {
      if (msg.expiresAt) {
        activeExpiresAt = Math.max(activeExpiresAt, msg.expiresAt);
      }
      showIncomingApproval({
        transferId: msg.transferId,
        senderName: msg.senderName || 'sender',
        size: msg.size || 0,
        fileCount: msg.fileCount || 1,
        downloadUrl: msg.downloadUrl,
        sas: msg.sas || '',
      });
    } else if (msg.type === 'expired') {
      pendingIncoming = null;
      $<HTMLDivElement>('receive-prompt').classList.add('hidden');
      setStatus('receive-status', t('recv.expiredMsg'), '');
    }
  });

  ws.addEventListener('close', () => {
    if (Date.now() < activeExpiresAt && activeCode === code) {
      setTimeout(() => {
        if (activeCode === code && Date.now() < activeExpiresAt) {
          connectReceiverSocket(code, token);
        }
      }, 1500);
    }
  });
}

async function cleanupLastReceived(): Promise<void> {
  const fn = lastReceivedCleanup;
  lastReceivedCleanup = null;
  if (fn) await fn().catch(() => {});
}

function createTransferMeter() {
  const samples: Array<{ t: number; b: number }> = [];
  let lastRender = 0;

  return (loaded: number, total: number, force = false): string | null => {
    const now = performance.now();
    samples.push({ t: now, b: loaded });
    while (samples.length > 2 && now - samples[0].t > 1500) {
      samples.shift();
    }
    if (!force && now - lastRender < 180) return null;
    lastRender = now;

    const first = samples[0];
    const dt = (now - first.t) / 1000;
    const speed = dt > 0.15 && loaded > first.b ? ` · ${formatMbps((loaded - first.b) / dt)}` : '';
    const clamped = total > 0 ? Math.min(loaded, total) : loaded;
    const ratio = total > 0 ? `${formatBytes(clamped)} / ${formatBytes(total)}` : formatBytes(clamped);
    return `${ratio}${speed}`;
  };
}

function uploadWithProgress(
  url: string,
  blob: Blob,
  onProgress: (loaded: number, total: number) => void,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('PUT', url, true);
    xhr.upload.onprogress = (e) => {
      const total = e.lengthComputable && e.total > 0 ? e.total : blob.size;
      onProgress(e.loaded, total);
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        onProgress(blob.size, blob.size);
        resolve();
      } else {
        reject(new Error(`Upload failed (${xhr.status})`));
      }
    };
    xhr.onerror = () => reject(new Error('Network error while uploading.'));
    xhr.send(blob);
  });
}

function formatIncomingSize(fileCount: number, size: number): string {
  return fileCount > 1
    ? `${t('send.filesCount', { count: String(fileCount) })} · ${formatBytes(size)}`
    : formatBytes(size);
}

function renderReceivedFileList(): void {
  const listEl = $<HTMLDivElement>('receive-file-list');
  const saveAgainBtn = $<HTMLButtonElement>('receive-save-again');

  if (lastReceivedFiles.length <= 1) {
    listEl.classList.add('hidden');
    listEl.innerHTML = '';
    saveAgainBtn.textContent = t('recv.saveAgain');
    return;
  }

  listEl.innerHTML = '';
  for (const entry of lastReceivedFiles) {
    const row = document.createElement('div');
    row.className = 'recv-file-row';

    const name = document.createElement('span');
    name.className = 'file-item-name';
    name.textContent = entry.name;

    const right = document.createElement('div');
    right.className = 'file-item-right';

    const sizeEl = document.createElement('span');
    sizeEl.textContent = formatBytes(entry.size);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn';
    btn.textContent = t('recv.save');
    btn.addEventListener('click', () => triggerDownload(entry.blob, entry.name));

    right.appendChild(sizeEl);
    right.appendChild(btn);
    row.appendChild(name);
    row.appendChild(right);
    listEl.appendChild(row);
  }
  listEl.classList.remove('hidden');
  saveAgainBtn.textContent = t('recv.saveAll', { count: String(lastReceivedFiles.length) });
}

function saveAllReceived(): void {
  lastReceivedFiles.forEach((entry, idx) => {
    setTimeout(() => triggerDownload(entry.blob, entry.name), idx * 180);
  });
}

function showIncomingApproval(item: {
  transferId: string;
  senderName: string;
  size: number;
  fileCount: number;
  downloadUrl: string;
  sas: string;
}): void {
  pendingIncoming = item;
  setProgress('receive-progress', null);
  setStatus('receive-status', null);
  $<HTMLDivElement>('receive-done-row').classList.add('hidden');
  $<HTMLDivElement>('receive-file-list').classList.add('hidden');
  $<HTMLElement>('incoming-from').textContent = t('recv.incomingFrom', { name: item.senderName });
  $<HTMLSpanElement>('incoming-size').textContent = formatIncomingSize(item.fileCount, item.size);
  $<HTMLElement>('incoming-sas').textContent = item.sas || '-';
  $<HTMLParagraphElement>('receive-large-notice').classList.toggle(
    'hidden',
    item.size <= LARGE_NOTICE_BYTES,
  );
  $<HTMLButtonElement>('receive-accept').disabled = false;
  $<HTMLButtonElement>('receive-decline').disabled = false;
  $<HTMLDivElement>('receive-prompt').classList.remove('hidden');
}

async function acceptIncoming(): Promise<void> {
  if (!pendingIncoming || !receiverKeys) return;
  const item = pendingIncoming;
  $<HTMLButtonElement>('receive-accept').disabled = true;
  $<HTMLButtonElement>('receive-decline').disabled = true;
  $<HTMLDivElement>('receive-prompt').classList.add('hidden');
  pendingIncoming = null;

  await handleIncomingReady(
    item.transferId,
    item.senderName,
    item.downloadUrl,
    item.sas,
    item.size,
  );
}

async function declineIncoming(): Promise<void> {
  if (!pendingIncoming) return;
  const { transferId, senderName } = pendingIncoming;
  pendingIncoming = null;
  $<HTMLDivElement>('receive-prompt').classList.add('hidden');
  setProgress('receive-progress', null);

  void apiJson('/api/transfer/ack', {
    method: 'POST',
    body: JSON.stringify({ transferId }),
  }).catch(() => {});

  setStatus('receive-status', t('recv.declined', { name: senderName }), '');
}

async function handleIncomingReady(
  transferId: string,
  senderName: string,
  downloadUrl: string,
  senderSas: string,
  expectedSize: number,
): Promise<void> {
  if (!receiverKeys) return;
  beginActiveTransfer();
  try {
    await cleanupLastReceived();
    const baseLabel = t('recv.downloading', { name: senderName }).replace(/…$/, '');
    setStatus('receive-status', t('recv.downloading', { name: senderName }), '');
    setProgress('receive-progress', 2);

    const res = await fetch(downloadUrl);
    if (!res.ok) {
      throw new Error(`Download failed (${res.status})`);
    }
    const contentLength =
      Number(res.headers.get('Content-Length') || '0') || expectedSize || 0;

    // Stream directly from R2 -> counting TransformStream -> AES-256-GCM decrypt -> RAM/OPFS
    let result;
    if (res.body) {
      const meter = createTransferMeter();
      let received = 0;
      const counted = res.body.pipeThrough(
        new TransformStream<Uint8Array, Uint8Array>({
          transform(chunk, controller) {
            received += chunk.byteLength;
            if (contentLength > 0) {
              setProgress('receive-progress', (received / contentLength) * 100);
            }
            const stats = meter(received, contentLength);
            if (stats) {
              setStatus('receive-status', `${baseLabel} · ${stats}`, '');
            }
            controller.enqueue(chunk);
          },
        }),
      );
      result = await decryptStream(
        counted,
        { secretKey: receiverKeys.secretKey },
        contentLength || undefined,
      );
    } else {
      result = await decryptFile(
        await res.blob(),
        { secretKey: receiverKeys.secretKey },
        (f) => setProgress('receive-progress', 10 + f * 90),
      );
    }

    lastReceivedCleanup = result.cleanup || null;

    void apiJson('/api/transfer/ack', {
      method: 'POST',
      body: JSON.stringify({ transferId }),
    }).catch(() => {});

    const unpacked = unpackDecryptedFiles(result);
    lastReceivedFiles = unpacked;
    renderReceivedFileList();

    const sasMatch = !senderSas || !result.sas || senderSas === result.sas;
    $<HTMLSpanElement>('receive-sas-value').textContent = result.sas || senderSas || '-';
    $<HTMLDivElement>('receive-done-row').classList.remove('hidden');
    setProgress('receive-progress', null);

    if (unpacked.length === 1) {
      triggerDownload(unpacked[0].blob, unpacked[0].name);
      if (sasMatch) {
        setStatus(
          'receive-status',
          t('recv.saved', {
            file: unpacked[0].name,
            size: formatBytes(unpacked[0].size),
            name: senderName,
          }),
          'ok',
        );
      } else {
        setStatus('receive-status', t('recv.mismatch', { file: unpacked[0].name }), 'err');
      }
    } else {
      const totalSize = unpacked.reduce((acc, f) => acc + f.size, 0);
      if (sasMatch) {
        setStatus(
          'receive-status',
          t('recv.readyFiles', {
            count: String(unpacked.length),
            size: formatBytes(totalSize),
            name: senderName,
          }),
          'ok',
        );
      } else {
        setStatus(
          'receive-status',
          t('recv.mismatch', { file: t('send.filesCount', { count: String(unpacked.length) }) }),
          'err',
        );
      }
    }
  } catch (err) {
    setProgress('receive-progress', null);
    setStatus('receive-status', (err as Error).message, 'err');
  } finally {
    endActiveTransfer();
  }
}

async function registerReceiverCode(): Promise<void> {
  const btn = $<HTMLButtonElement>('receive-refresh');
  const copyBtn = $<HTMLButtonElement>('receive-copy');
  const copyLinkBtn = $<HTMLButtonElement>('receive-copy-link');
  const shareBtn = $<HTMLButtonElement>('receive-share');
  const qrBtn = $<HTMLButtonElement>('receive-qr-toggle');
  const loadingEl = $<HTMLDivElement>('receive-loading');
  const codeEl = $<HTMLDivElement>('receive-code');

  btn.disabled = true;
  copyBtn.disabled = true;
  copyLinkBtn.disabled = true;
  shareBtn.disabled = true;
  qrBtn.disabled = true;
  if (pendingIncoming) {
    void declineIncoming();
  }
  loadingEl.classList.remove('hidden');
  codeEl.classList.add('hidden');
  setStatus('receive-status', null);

  try {
    receiverKeys = generateHybridKeyPair();
    const turnstileToken = await getTurnstileToken();
    const data = await apiJson<{ code: string; token: string; expiresAt: number }>(
      '/api/receive/register',
      {
        method: 'POST',
        body: JSON.stringify({
          pubKey: receiverKeys.publicKeyB64,
          previousCode: activeCode,
          previousToken: activeToken,
          turnstileToken,
        }),
      },
    );
    activeCode = data.code;
    activeToken = data.token;
    activeExpiresAt = data.expiresAt;

    codeEl.textContent = formatCode(data.code);
    loadingEl.classList.add('hidden');
    codeEl.classList.remove('hidden');
    copyBtn.disabled = false;
    copyLinkBtn.disabled = false;
    shareBtn.disabled = false;
    qrBtn.disabled = false;
    updateQr(data.code);
    startCountdown();
    connectReceiverSocket(data.code, data.token);
  } catch (err) {
    loadingEl.classList.add('hidden');
    codeEl.textContent = '--- ---';
    codeEl.classList.remove('hidden');
    setStatus('receive-status', (err as Error).message, 'err');
  } finally {
    btn.disabled = false;
  }
}

function updateSendButton(): void {
  const code = getOtpCode();
  const btn = $<HTMLButtonElement>('send-btn');
  const ready = code.length === 6 && selectedFiles.length > 0;
  btn.disabled = !ready;
  btn.textContent =
    lookedUpTarget && lookedUpTarget.code === code
      ? t('send.to', { name: lookedUpTarget.receiverName })
      : t('send.btn');
}

function renderDropBanner(): void {
  const banner = $<HTMLDivElement>('qr-target-banner');
  if (lastSentTarget && (!lookedUpTarget || lookedUpTarget.code === lastSentTarget.code)) {
    banner.textContent = t('send.lastSent', {
      name: lastSentTarget.receiverName,
      code: formatCode(lastSentTarget.code),
    });
    banner.classList.remove('hidden');
  } else if (qrPrefilledCode && lookedUpTarget && lookedUpTarget.code === qrPrefilledCode) {
    banner.textContent = t('send.qrBanner', {
      name: lookedUpTarget.receiverName,
      code: formatCode(lookedUpTarget.code),
    });
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
  }
}

async function lookupCode(code: string): Promise<void> {
  const hint = $<HTMLDivElement>('send-target-hint');
  if (code.length !== 6) {
    lookedUpTarget = null;
    hint.className = 'target-feedback';
    hint.textContent = '';
    renderDropBanner();
    updateSendButton();
    return;
  }
  hint.className = 'target-feedback';
  hint.textContent = t('send.checking');
  try {
    const res = await apiJson<{ code: string; receiverName: string; pubKey: string }>(
      '/api/send/lookup',
      {
        method: 'POST',
        body: JSON.stringify({ code }),
      },
    );
    lookedUpTarget = res;
    hint.className = 'target-feedback ready';
    hint.textContent = `● ${res.receiverName}`;
  } catch (err) {
    lookedUpTarget = null;
    hint.className = 'target-feedback err';
    hint.textContent = (err as Error).message;
  }
  renderDropBanner();
  updateSendButton();
}

function renderSelectedFiles(): void {
  const totalBytes = selectedFiles.reduce((sum, f) => sum + f.size, 0);
  const nameEl = $<HTMLDivElement>('send-file-name');
  const sizeEl = $<HTMLDivElement>('send-file-size');
  const listEl = $<HTMLDivElement>('send-file-list');

  if (selectedFiles.length === 0) {
    clearSelectedFiles();
    return;
  }

  if (selectedFiles.length === 1) {
    nameEl.textContent = selectedFiles[0].name;
    sizeEl.textContent = formatBytes(selectedFiles[0].size);
    listEl.classList.add('hidden');
    listEl.innerHTML = '';
  } else {
    nameEl.textContent = t('send.filesCount', { count: String(selectedFiles.length) });
    sizeEl.textContent = formatBytes(totalBytes);
    listEl.innerHTML = '';
    selectedFiles.forEach((f, idx) => {
      const item = document.createElement('div');
      item.className = 'file-item';

      const n = document.createElement('span');
      n.className = 'file-item-name';
      n.textContent = f.name;

      const right = document.createElement('div');
      right.className = 'file-item-right';

      const s = document.createElement('span');
      s.textContent = formatBytes(f.size);

      const rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'icon-btn';
      rm.textContent = '✕';
      rm.setAttribute('aria-label', `Remove ${f.name}`);
      rm.addEventListener('click', () => {
        selectedFiles.splice(idx, 1);
        renderSelectedFiles();
      });

      right.appendChild(s);
      right.appendChild(rm);
      item.appendChild(n);
      item.appendChild(right);
      listEl.appendChild(item);
    });
    listEl.classList.remove('hidden');
  }
  $<HTMLParagraphElement>('send-large-notice').classList.toggle(
    'hidden',
    totalBytes <= LARGE_NOTICE_BYTES,
  );
  updateSendButton();
}

function addSelectedFiles(fileList: FileList | File[] | null): void {
  if (!fileList || fileList.length === 0) return;
  const incoming = Array.from(fileList);
  const combined = [...selectedFiles, ...incoming];

  if (combined.length > MAX_FILES_PER_TRANSFER) {
    setStatus(
      'send-status',
      t('send.maxCountErr', { max: String(MAX_FILES_PER_TRANSFER) }),
      'err',
      true,
    );
    return;
  }
  const totalBytes = combined.reduce((sum, f) => sum + f.size, 0);
  if (totalBytes > config.maxFileBytes) {
    setStatus('send-status', t('send.maxErr', { max: formatBytes(config.maxFileBytes) }), 'err', true);
    return;
  }

  const wasEmpty = selectedFiles.length === 0;
  selectedFiles = combined;
  $<HTMLDivElement>('send-dropzone').classList.add('hidden');
  $<HTMLDivElement>('send-stage').classList.remove('hidden');
  setStatus('send-status', null);
  $<HTMLElement>('send-sas-row').classList.add('hidden');
  renderSelectedFiles();

  if (wasEmpty) {
    const currentCode = getOtpCode();
    if (currentCode.length < 6) {
      otpInputs[currentCode.length]?.focus();
    }
  }
}

function clearSelectedFiles(): void {
  selectedFiles = [];
  $<HTMLInputElement>('send-file-input').value = '';
  $<HTMLDivElement>('send-file-list').innerHTML = '';
  $<HTMLDivElement>('send-file-list').classList.add('hidden');
  $<HTMLParagraphElement>('send-large-notice').classList.add('hidden');
  $<HTMLDivElement>('send-link-result').classList.add('hidden');
  $<HTMLDivElement>('send-link-qr-wrap').classList.add('hidden');
  $<HTMLDivElement>('send-stage').classList.add('hidden');
  $<HTMLDivElement>('send-dropzone').classList.remove('hidden');
  setProgress('send-progress', null);
  setStatus('send-status', null);
  $<HTMLElement>('send-sas-row').classList.add('hidden');
  updateSendButton();
}

function buildPayloadAndMeta(): { payloadBlob: Blob; meta: { name: string; type: string; size: number; files?: Array<{ name: string; type: string; size: number }> } } {
  const totalPlainSize = selectedFiles.reduce((sum, f) => sum + f.size, 0);
  const payloadBlob: Blob =
    selectedFiles.length === 1 ? selectedFiles[0] : new Blob(selectedFiles);
  const meta =
    selectedFiles.length === 1
      ? {
          name: selectedFiles[0].name,
          type: selectedFiles[0].type || 'application/octet-stream',
          size: selectedFiles[0].size,
        }
      : {
          name: `${selectedFiles.length} files`,
          type: 'application/x-pqdock-bundle',
          size: totalPlainSize,
          files: selectedFiles.map((f) => ({
            name: f.name,
            type: f.type || 'application/octet-stream',
            size: f.size,
          })),
        };
  return { payloadBlob, meta };
}

async function handleCreateLink(): Promise<void> {
  if (selectedFiles.length === 0) return;

  const sendBtn = $<HTMLButtonElement>('send-btn');
  const linkBtn = $<HTMLButtonElement>('send-link-btn');
  sendBtn.disabled = true;
  linkBtn.disabled = true;
  $<HTMLElement>('send-sas-row').classList.add('hidden');
  $<HTMLDivElement>('send-link-result').classList.add('hidden');
  $<HTMLDivElement>('send-link-qr-wrap').classList.add('hidden');
  beginActiveTransfer();

  try {
    setStatus('send-status', t('send.encrypting'), '', true);
    setProgress('send-progress', 8);

    const { payloadBlob, meta } = buildPayloadAndMeta();
    const encrypted = await encryptLink(payloadBlob, meta, (f) =>
      setProgress('send-progress', 8 + f * 35),
    );

    let transferId = '';
    try {
      if (encrypted.size > config.maxFileBytes + 65_536) {
        throw new Error(t('send.limitErr'));
      }
      const turnstileToken = await getTurnstileToken();
      const init = await apiJson<{ transferId: string; uploadUrl: string }>('/api/link/init', {
        method: 'POST',
        body: JSON.stringify({
          size: encrypted.size,
          fileCount: selectedFiles.length,
          turnstileToken,
        }),
      });
      transferId = init.transferId;

      const uploadLabel = t('send.linkUploading').replace(/…$/, '');
      const uploadMeter = createTransferMeter();
      setStatus(
        'send-status',
        `${uploadLabel} · ${formatBytes(0)} / ${formatBytes(encrypted.size)}`,
        '',
        true,
      );
      setProgress('send-progress', 0);
      await uploadWithProgress(init.uploadUrl, encrypted.blob, (loaded, total) => {
        if (total > 0) setProgress('send-progress', (loaded / total) * 100);
        const stats = uploadMeter(loaded, total, loaded >= total);
        if (stats) {
          setStatus('send-status', `${uploadLabel} · ${stats}`, '', true);
        }
      });

      await apiJson('/api/link/complete', {
        method: 'POST',
        body: JSON.stringify({ transferId }),
      });
    } finally {
      await encrypted.cleanup?.();
    }

    const shareUrl = `${window.location.origin}/?dl=${transferId}#${encrypted.keyB64Url}`;
    const urlInput = $<HTMLInputElement>('send-link-url');
    urlInput.value = shareUrl;
    $<HTMLDivElement>('send-link-qr-svg').innerHTML = renderSVG(shareUrl, {
      ecc: 'M',
      border: 1,
      blackColor: '#0061ff',
      whiteColor: '#ffffff',
    });
    $<HTMLDivElement>('send-link-result').classList.remove('hidden');
    setProgress('send-progress', null);
    setStatus('send-status', t('send.linkReady'), 'ok', true);
  } catch (err) {
    setProgress('send-progress', null);
    setStatus('send-status', (err as Error).message, 'err', true);
  } finally {
    endActiveTransfer();
    linkBtn.disabled = false;
    updateSendButton();
  }
}

let lastLinkFiles: DecryptedEntry[] = [];

async function initSharedLinkDownload(transferId: string): Promise<void> {
  const card = $<HTMLElement>('link-download-card');
  const fromEl = $<HTMLElement>('link-dl-from');
  const sizeEl = $<HTMLSpanElement>('link-dl-size');
  const btn = $<HTMLButtonElement>('link-dl-btn');
  const saveAgainBtn = $<HTMLButtonElement>('link-dl-save-again');
  const listEl = $<HTMLDivElement>('link-dl-file-list');

  card.classList.remove('hidden');
  const rawKey = window.location.hash.replace(/^#/, '').trim();
  if (!rawKey) {
    btn.disabled = true;
    setStatus('link-dl-status', t('link.missingKey'), 'err');
    return;
  }

  btn.disabled = true;
  try {
    const info = await apiJson<{
      transferId: string;
      senderName: string;
      size: number;
      fileCount: number;
      downloadUrl: string;
    }>(`/api/link/info?id=${encodeURIComponent(transferId)}`);

    fromEl.textContent = t('link.sharedBy', { name: info.senderName || 'pqdock' });
    sizeEl.textContent = formatIncomingSize(info.fileCount, info.size);
    $<HTMLParagraphElement>('link-dl-large-notice').classList.toggle(
      'hidden',
      info.size <= LARGE_NOTICE_BYTES,
    );
    btn.disabled = false;

    btn.addEventListener('click', async () => {
      btn.disabled = true;
      beginActiveTransfer();
      try {
        await cleanupLastReceived();
        const baseLabel = t('link.downloading').replace(/…$/, '');
        setStatus('link-dl-status', t('link.downloading'), '');
        setProgress('link-dl-progress', 2);

        const res = await fetch(info.downloadUrl);
        if (!res.ok) throw new Error(`Download failed (${res.status})`);
        const contentLength =
          Number(res.headers.get('Content-Length') || '0') || info.size || 0;

        let result;
        if (res.body) {
          const meter = createTransferMeter();
          let received = 0;
          const counted = res.body.pipeThrough(
            new TransformStream<Uint8Array, Uint8Array>({
              transform(chunk, controller) {
                received += chunk.byteLength;
                if (contentLength > 0) {
                  setProgress('link-dl-progress', (received / contentLength) * 100);
                }
                const stats = meter(received, contentLength);
                if (stats) setStatus('link-dl-status', `${baseLabel} · ${stats}`, '');
                controller.enqueue(chunk);
              },
            }),
          );
          result = await decryptStream(counted, { rawKey }, contentLength || undefined);
        } else {
          result = await decryptFile(await res.blob(), { rawKey }, (f) =>
            setProgress('link-dl-progress', 10 + f * 90),
          );
        }

        lastReceivedCleanup = result.cleanup || null;
        void apiJson('/api/transfer/ack', {
          method: 'POST',
          body: JSON.stringify({ transferId: info.transferId }),
        }).catch(() => {});

        // Scrub link + key from browser address bar once downloaded
        try {
          window.history.replaceState({}, '', '/');
        } catch {
          // ignore
        }

        const unpacked = unpackDecryptedFiles(result);
        lastLinkFiles = unpacked;
        setProgress('link-dl-progress', null);
        btn.classList.add('hidden');
        saveAgainBtn.classList.remove('hidden');

        if (unpacked.length === 1) {
          triggerDownload(unpacked[0].blob, unpacked[0].name);
          saveAgainBtn.textContent = t('recv.saveAgain');
          setStatus(
            'link-dl-status',
            t('link.saved', { file: unpacked[0].name, size: formatBytes(unpacked[0].size) }),
            'ok',
          );
        } else {
          const totalSize = unpacked.reduce((acc, f) => acc + f.size, 0);
          listEl.innerHTML = '';
          for (const entry of unpacked) {
            const row = document.createElement('div');
            row.className = 'recv-file-row';
            const n = document.createElement('span');
            n.className = 'file-item-name';
            n.textContent = entry.name;
            const right = document.createElement('div');
            right.className = 'file-item-right';
            const s = document.createElement('span');
            s.textContent = formatBytes(entry.size);
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'chip-btn';
            b.textContent = t('recv.save');
            b.addEventListener('click', () => triggerDownload(entry.blob, entry.name));
            right.appendChild(s);
            right.appendChild(b);
            row.appendChild(n);
            row.appendChild(right);
            listEl.appendChild(row);
          }
          listEl.classList.remove('hidden');
          saveAgainBtn.textContent = t('recv.saveAll', { count: String(unpacked.length) });
          setStatus(
            'link-dl-status',
            t('link.readyFiles', { count: String(unpacked.length), size: formatBytes(totalSize) }),
            'ok',
          );
        }
      } catch (err) {
        setProgress('link-dl-progress', null);
        setStatus('link-dl-status', (err as Error).message, 'err');
        btn.disabled = false;
      } finally {
        endActiveTransfer();
      }
    });

    saveAgainBtn.addEventListener('click', () => {
      if (lastLinkFiles.length === 1) {
        triggerDownload(lastLinkFiles[0].blob, lastLinkFiles[0].name);
      } else {
        lastLinkFiles.forEach((entry, idx) => {
          setTimeout(() => triggerDownload(entry.blob, entry.name), idx * 180);
        });
      }
    });
  } catch (err) {
    btn.classList.add('hidden');
    setStatus('link-dl-status', (err as Error).message, 'err');
  }
}

async function handleSend(): Promise<void> {
  const code = getOtpCode();
  if (code.length !== 6 || selectedFiles.length === 0) return;

  const btn = $<HTMLButtonElement>('send-btn');
  btn.disabled = true;
  $<HTMLElement>('send-sas-row').classList.add('hidden');
  beginActiveTransfer();

  try {
    let target = lookedUpTarget && lookedUpTarget.code === code ? lookedUpTarget : null;
    if (!target) {
      setStatus('send-status', t('send.connecting'), '', true);
      target = await apiJson<{ code: string; receiverName: string; pubKey: string }>(
        '/api/send/lookup',
        {
          method: 'POST',
          body: JSON.stringify({ code }),
        },
      );
      lookedUpTarget = target;
    }

    setStatus('send-status', t('send.encrypting'), '', true);
    setProgress('send-progress', 8);

    const totalPlainSize = selectedFiles.reduce((sum, f) => sum + f.size, 0);
    const payloadBlob: Blob =
      selectedFiles.length === 1 ? selectedFiles[0] : new Blob(selectedFiles);
    const meta =
      selectedFiles.length === 1
        ? {
            name: selectedFiles[0].name,
            type: selectedFiles[0].type || 'application/octet-stream',
            size: selectedFiles[0].size,
          }
        : {
            name: `${selectedFiles.length} files`,
            type: 'application/x-pqdock-bundle',
            size: totalPlainSize,
            files: selectedFiles.map((f) => ({
              name: f.name,
              type: f.type || 'application/octet-stream',
              size: f.size,
            })),
          };

    const encrypted = await encryptHybrid(
      payloadBlob,
      meta,
      target.pubKey,
      (f) => setProgress('send-progress', 8 + f * 38),
    );

    try {
      if (encrypted.size > config.maxFileBytes + 65_536) {
        throw new Error(t('send.limitErr'));
      }

      const turnstileToken = await getTurnstileToken();
      const init = await apiJson<{ transferId: string; uploadUrl: string }>(
        '/api/send/init',
        {
          method: 'POST',
          body: JSON.stringify({
            code,
            size: encrypted.size,
            fileCount: selectedFiles.length,
            turnstileToken,
          }),
        },
      );

      const uploadLabel = t('send.uploading', { name: target.receiverName }).replace(/…$/, '');
      const uploadMeter = createTransferMeter();
      setStatus(
        'send-status',
        `${uploadLabel} · ${formatBytes(0)} / ${formatBytes(encrypted.size)}`,
        '',
        true,
      );
      setProgress('send-progress', 0);
      await uploadWithProgress(init.uploadUrl, encrypted.blob, (loaded, total) => {
        if (total > 0) setProgress('send-progress', (loaded / total) * 100);
        const stats = uploadMeter(loaded, total, loaded >= total);
        if (stats) {
          setStatus('send-status', `${uploadLabel} · ${stats}`, '', true);
        }
      });

      await apiJson('/api/send/complete', {
        method: 'POST',
        body: JSON.stringify({
          transferId: init.transferId,
          sas: encrypted.sas || '',
        }),
      });
    } finally {
      await encrypted.cleanup?.();
    }

    lastSentTarget = { code, receiverName: target.receiverName };
    if (qrPrefilledCode === code) qrPrefilledCode = '';
    renderDropBanner();

    setProgress('send-progress', null);
    $<HTMLSpanElement>('send-sas-value').textContent = encrypted.sas || '-';
    $<HTMLElement>('send-sas-row').classList.remove('hidden');
    setStatus('send-status', t('send.done', { name: target.receiverName }), 'ok', true);
  } catch (err) {
    setProgress('send-progress', null);
    const msg = (err as Error).message;
    const hint = $<HTMLDivElement>('send-target-hint');
    if (hint.classList.contains('err') && hint.textContent === msg) {
      setStatus('send-status', null);
    } else {
      setStatus('send-status', msg, 'err', true);
    }
  } finally {
    endActiveTransfer();
    updateSendButton();
  }
}

function bindOtpInputs(): void {
  otpInputs = Array.from(document.querySelectorAll<HTMLInputElement>('#otp-row .otp-box'));
  let pendingPasteDigits: string | null = null;

  otpInputs.forEach((input, idx) => {
    input.addEventListener('input', () => {
      if (pendingPasteDigits !== null) {
        const pasted = pendingPasteDigits;
        pendingPasteDigits = null;
        setOtpCode(pasted);
        otpInputs[Math.min(5, pasted.length - 1)].focus();
        return;
      }
      const clean = input.value.replace(/\D/g, '');
      if (clean.length > 2) {
        setOtpCode(clean);
        otpInputs[Math.min(5, Math.max(0, clean.length - 1))].focus();
        return;
      }
      const digit = clean.slice(-1);
      input.value = digit;
      input.classList.toggle('filled', digit !== '');
      setStatus('send-status', null);
      if (digit && idx < 5) {
        otpInputs[idx + 1].focus();
      }
      const code = getOtpCode();
      updateSendButton();
      if (code.length === 6) {
        void lookupCode(code);
      } else {
        lookedUpTarget = null;
        const hint = $<HTMLDivElement>('send-target-hint');
        hint.className = 'target-feedback';
        hint.textContent = '';
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !input.value && idx > 0) {
        otpInputs[idx - 1].value = '';
        otpInputs[idx - 1].classList.remove('filled');
        otpInputs[idx - 1].focus();
        lookedUpTarget = null;
        $<HTMLDivElement>('send-target-hint').textContent = '';
        setStatus('send-status', null);
        updateSendButton();
      } else if (e.key === 'ArrowLeft' && idx > 0) {
        otpInputs[idx - 1].focus();
      } else if (e.key === 'ArrowRight' && idx < 5) {
        otpInputs[idx + 1].focus();
      } else if (e.key === 'Enter' && !$<HTMLButtonElement>('send-btn').disabled) {
        void handleSend();
      }
    });

    // Capture pasted digits without calling preventDefault(); consumed by the native input event
    input.addEventListener('paste', (e) => {
      const digits = normalizeCode(e.clipboardData?.getData('text') || '');
      if (!digits) return;
      pendingPasteDigits = digits;
      setTimeout(() => {
        if (pendingPasteDigits === digits) {
          pendingPasteDigits = null;
          setOtpCode(digits);
          otpInputs[Math.min(5, digits.length - 1)].focus();
        }
      }, 0);
    });
  });
}

function bindEvents(): void {
  bindOtpInputs();

  $<HTMLButtonElement>('identity-refresh').addEventListener('click', () => {
    void refreshIdentity();
  });

  $<HTMLButtonElement>('receive-refresh').addEventListener('click', () => {
    void registerReceiverCode();
  });

  $<HTMLButtonElement>('receive-copy').addEventListener('click', async () => {
    if (!activeCode) return;
    await navigator.clipboard.writeText(formatCode(activeCode)).catch(() => {});
    const btn = $<HTMLButtonElement>('receive-copy');
    btn.textContent = t('recv.copied');
    setTimeout(() => {
      btn.textContent = t('recv.copy');
    }, 1200);
  });

  $<HTMLButtonElement>('receive-copy-link').addEventListener('click', async () => {
    if (!activeCode) return;
    const url = `${window.location.origin}/?to=${formatCode(activeCode)}`;
    await navigator.clipboard.writeText(url).catch(() => {});
    const btn = $<HTMLButtonElement>('receive-copy-link');
    btn.textContent = t('recv.linkCopied');
    setTimeout(() => {
      btn.textContent = t('recv.copyLink');
    }, 1200);
  });

  const shareBtn = $<HTMLButtonElement>('receive-share');
  if (typeof navigator.share === 'function') {
    shareBtn.classList.remove('hidden');
    shareBtn.addEventListener('click', async () => {
      if (!activeCode) return;
      const url = `${window.location.origin}/?to=${formatCode(activeCode)}`;
      await navigator
        .share({
          title: 'pqdock',
          text: formatCode(activeCode),
          url,
        })
        .catch(() => {});
    });
  }

  $<HTMLDivElement>('receive-code').addEventListener('click', () => {
    $<HTMLButtonElement>('receive-copy').click();
  });

  $<HTMLButtonElement>('receive-qr-toggle').addEventListener('click', () => {
    const wrap = $<HTMLDivElement>('qr-wrap');
    const hidden = wrap.classList.toggle('hidden');
    $<HTMLButtonElement>('receive-qr-toggle').classList.toggle('active', !hidden);
    $<HTMLSpanElement>('receive-qr-label').textContent = hidden ? t('recv.qr') : t('recv.hideQr');
  });

  $<HTMLButtonElement>('receive-save-again').addEventListener('click', () => {
    if (lastReceivedFiles.length === 1) {
      triggerDownload(lastReceivedFiles[0].blob, lastReceivedFiles[0].name);
    } else if (lastReceivedFiles.length > 1) {
      saveAllReceived();
    }
  });

  $<HTMLButtonElement>('receive-accept').addEventListener('click', () => {
    void acceptIncoming();
  });

  $<HTMLButtonElement>('receive-decline').addEventListener('click', () => {
    void declineIncoming();
  });

  const dropzone = $<HTMLDivElement>('send-dropzone');
  const slipRoot = $<HTMLElement>('slip-root');
  const fileInput = $<HTMLInputElement>('send-file-input');

  dropzone.addEventListener('click', () => fileInput.click());
  dropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fileInput.click();
    }
  });
  fileInput.addEventListener('change', () => {
    addSelectedFiles(fileInput.files);
    fileInput.value = '';
  });

  // Allow dropping one or more files anywhere on the slip
  slipRoot.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });
  slipRoot.addEventListener('dragleave', (e) => {
    if (!slipRoot.contains(e.relatedTarget as Node | null)) {
      dropzone.classList.remove('dragover');
    }
  });
  slipRoot.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    addSelectedFiles(e.dataTransfer?.files || null);
  });

  $<HTMLButtonElement>('send-file-add').addEventListener('click', () => {
    fileInput.click();
  });

  $<HTMLButtonElement>('send-file-clear').addEventListener('click', () => {
    clearSelectedFiles();
  });

  $<HTMLButtonElement>('send-btn').addEventListener('click', () => {
    void handleSend();
  });

  $<HTMLButtonElement>('send-link-btn').addEventListener('click', () => {
    void handleCreateLink();
  });

  $<HTMLInputElement>('send-link-url').addEventListener('click', (e) => {
    (e.target as HTMLInputElement).select();
  });

  $<HTMLButtonElement>('send-link-copy').addEventListener('click', async () => {
    const url = $<HTMLInputElement>('send-link-url').value;
    if (!url) return;
    await navigator.clipboard.writeText(url).catch(() => {});
    const btn = $<HTMLButtonElement>('send-link-copy');
    btn.textContent = t('recv.linkCopied');
    setTimeout(() => {
      btn.textContent = t('recv.copyLink');
    }, 1200);
  });

  const sendShareBtn = $<HTMLButtonElement>('send-link-share');
  if (typeof navigator.share === 'function') {
    sendShareBtn.classList.remove('hidden');
    sendShareBtn.addEventListener('click', async () => {
      const url = $<HTMLInputElement>('send-link-url').value;
      if (!url) return;
      await navigator.share({ title: 'pqdock', url }).catch(() => {});
    });
  }

  $<HTMLButtonElement>('send-link-qr-toggle').addEventListener('click', () => {
    const wrap = $<HTMLDivElement>('send-link-qr-wrap');
    const hidden = wrap.classList.toggle('hidden');
    $<HTMLButtonElement>('send-link-qr-toggle').classList.toggle('active', !hidden);
  });
}

function updateLocalizedDynamicUI(): void {
  $<HTMLParagraphElement>('send-drop-sub').textContent = t('drop.sub', {
    max: formatBytes(config.maxFileBytes),
  });
  const qrHidden = $<HTMLDivElement>('qr-wrap').classList.contains('hidden');
  $<HTMLButtonElement>('receive-qr-toggle').classList.toggle('active', !qrHidden);
  $<HTMLSpanElement>('receive-qr-label').textContent = qrHidden ? t('recv.qr') : t('recv.hideQr');
  if (pendingIncoming) {
    $<HTMLElement>('incoming-from').textContent = t('recv.incomingFrom', {
      name: pendingIncoming.senderName,
    });
    $<HTMLSpanElement>('incoming-size').textContent = formatIncomingSize(
      pendingIncoming.fileCount,
      pendingIncoming.size,
    );
  }
  if (selectedFiles.length > 1) {
    renderSelectedFiles();
  }
  if (lastReceivedFiles.length > 0) {
    renderReceivedFileList();
  }
  renderDropBanner();
  updateSendButton();
}

async function boot(): Promise<void> {
  void cleanupStaleOpfsFiles();
  window.addEventListener('pagehide', () => {
    void cleanupLastReceived();
    void releaseWakeLock();
  });
  window.addEventListener('beforeunload', (e) => {
    if (activeTransferCount > 0) {
      e.preventDefault();
      e.returnValue = '';
    }
  });
  const reconnectIfNeeded = () => {
    if (activeTransferCount > 0 && document.visibilityState === 'visible') {
      void acquireWakeLock();
    }
    if (
      activeCode &&
      activeToken &&
      Date.now() < activeExpiresAt &&
      (!ws || ws.readyState === WebSocket.CLOSED || ws.readyState === WebSocket.CLOSING)
    ) {
      connectReceiverSocket(activeCode, activeToken);
    }
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') reconnectIfNeeded();
  });
  window.addEventListener('online', reconnectIfNeeded);

  mountLangSwitcher();
  onLangChange(updateLocalizedDynamicUI);
  bindEvents();
  updateLocalizedDynamicUI();

  try {
    config = await apiJson<AppConfig>('/api/config');
    updateLocalizedDynamicUI();
    if (config.handle) {
      setHandleUI(config.handle);
    }
  } catch {
    // Use defaults
  }

  if (!config.handle) {
    await loadIdentity().catch(() => {});
  }
  void initAdSense();
  await registerReceiverCode();

  // Pre-fill target code if opened by scanning a QR code (?to=215-345)
  const params = new URLSearchParams(window.location.search);
  const prefill = normalizeCode(params.get('to') || '');
  if (prefill.length === 6) {
    qrPrefilledCode = prefill;
    setOtpCode(prefill);
  }

  // Open shared-link download card if opened via ?dl=<id>#<key>
  const dlId = (params.get('dl') || '').trim();
  if (dlId) {
    void initSharedLinkDownload(dlId);
  }
}

void boot();
