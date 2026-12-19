// 100% offline local Post-Quantum Encryption tool.
// Zero network imports, zero third-party scripts, enforced by CSP connect-src 'none'.

import {
  cleanupStaleOpfsFiles,
  decryptFile,
  encryptHybrid,
  encryptPassphrase,
  formatArmoredKey,
  generateHybridKeyPair,
  inspectEncryptedMode,
} from './lib/pqcrypto';
import { formatBytes, triggerDownload } from './lib/format';
import { mountLangSwitcher, onLangChange, t } from './lib/i18n';

const LARGE_NOTICE_BYTES = 500 * 1024 * 1024;

type ActionMode = 'encrypt' | 'decrypt';
type CryptoMode = 'passphrase' | 'keypair';

const $ = <T extends HTMLElement>(id: string): T => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el as T;
};

let action: ActionMode = 'encrypt';
let cryptoMode: CryptoMode = 'passphrase';
let selectedFile: File | null = null;
let detectedDecryptMode: 'hybrid' | 'passphrase' | null = null;
let lastOutput: { blob: Blob; filename: string; cleanup?: () => Promise<void> } | null = null;

async function cleanupLastOutput(): Promise<void> {
  const prev = lastOutput;
  lastOutput = null;
  if (prev?.cleanup) await prev.cleanup().catch(() => {});
}

function setStatus(msg: string | null, tone: '' | 'ok' | 'err' = ''): void {
  const el = $<HTMLElement>('local-status');
  if (!msg) {
    el.classList.add('hidden');
    return;
  }
  el.textContent = msg;
  el.className = `status-line${tone ? ` ${tone}` : ''}`;
  el.classList.remove('hidden');
}

function setProgress(pct: number | null): void {
  const bar = $<HTMLProgressElement>('local-progress');
  if (pct === null) {
    bar.classList.add('hidden');
    bar.value = 0;
  } else {
    bar.classList.remove('hidden');
    bar.value = Math.max(0, Math.min(100, pct));
  }
}

function syncUI(): void {
  $<HTMLButtonElement>('act-encrypt').classList.toggle('active', action === 'encrypt');
  $<HTMLButtonElement>('act-decrypt').classList.toggle('active', action === 'decrypt');
  $<HTMLButtonElement>('mode-passphrase').classList.toggle('active', cryptoMode === 'passphrase');
  $<HTMLButtonElement>('mode-keypair').classList.toggle('active', cryptoMode === 'keypair');

  $<HTMLDivElement>('method-row').classList.toggle('hidden', action === 'decrypt');
  $<HTMLParagraphElement>('local-drop-main').textContent =
    action === 'encrypt' ? t('enc.dropEncrypt') : t('enc.dropDecrypt');

  const hasFile = selectedFile !== null;
  $<HTMLDivElement>('local-dropzone').classList.toggle('hidden', hasFile);
  $<HTMLDivElement>('local-work-stage').classList.toggle('hidden', !hasFile);
  $<HTMLParagraphElement>('local-large-notice').classList.toggle(
    'hidden',
    !selectedFile || selectedFile.size <= LARGE_NOTICE_BYTES,
  );

  const activeMethod: CryptoMode =
    action === 'encrypt'
      ? cryptoMode
      : detectedDecryptMode === 'hybrid'
        ? 'keypair'
        : 'passphrase';

  $<HTMLDivElement>('passphrase-fields').classList.toggle('hidden', activeMethod !== 'passphrase');
  $<HTMLDivElement>('pubkey-field').classList.toggle(
    'hidden',
    !(action === 'encrypt' && activeMethod === 'keypair'),
  );
  $<HTMLDivElement>('seckey-field').classList.toggle(
    'hidden',
    !(action === 'decrypt' && activeMethod === 'keypair'),
  );

  const showKeygen = activeMethod === 'keypair';
  $<HTMLElement>('keygen-panel').classList.toggle('hidden', !showKeygen);

  const runBtn = $<HTMLButtonElement>('local-run-btn');
  runBtn.textContent = action === 'encrypt' ? t('enc.actEncrypt') : t('enc.actDecrypt');
  runBtn.disabled = !hasFile;
}

async function handleFileSelect(file: File | null): Promise<void> {
  if (!file) return;
  selectedFile = file;
  detectedDecryptMode = null;
  setStatus(null);
  $<HTMLButtonElement>('local-save-again').classList.add('hidden');

  $<HTMLDivElement>('local-file-name').textContent = file.name;
  $<HTMLDivElement>('local-file-size').textContent = formatBytes(file.size);

  if (action === 'decrypt' || file.name.endsWith('.pqe')) {
    try {
      const head = new Uint8Array(await file.slice(0, 8).arrayBuffer());
      const mode = inspectEncryptedMode(head);
      if (mode === 'link') {
        throw new Error('Link-encrypted files are decrypted via their share link.');
      }
      detectedDecryptMode = mode;
      action = 'decrypt';
    } catch {
      if (action === 'decrypt') {
        setStatus(t('enc.invalidPqe'), 'err');
      }
    }
  }
  syncUI();
}

function clearFile(): void {
  void cleanupLastOutput();
  selectedFile = null;
  detectedDecryptMode = null;
  $<HTMLInputElement>('local-file-input').value = '';
  setStatus(null);
  setProgress(null);
  $<HTMLButtonElement>('local-save-again').classList.add('hidden');
  syncUI();
}

async function handleRun(): Promise<void> {
  if (!selectedFile) return;
  const runBtn = $<HTMLButtonElement>('local-run-btn');
  runBtn.disabled = true;
  $<HTMLButtonElement>('local-save-again').classList.add('hidden');
  setProgress(6);

  try {
    await cleanupLastOutput();
    if (action === 'encrypt') {
      const meta = {
        name: selectedFile.name,
        type: selectedFile.type || 'application/octet-stream',
        size: selectedFile.size,
      };
      let out;
      if (cryptoMode === 'passphrase') {
        const pass = $<HTMLInputElement>('local-passphrase').value;
        if (pass.length < 8) {
          throw new Error(t('enc.minPass'));
        }
        setStatus(t('enc.workingEnc'), '');
        out = await encryptPassphrase(selectedFile, meta, pass, (f) => setProgress(10 + f * 90));
      } else {
        const pub = $<HTMLTextAreaElement>('local-pubkey').value.trim();
        if (!pub) throw new Error(t('enc.needPub'));
        setStatus(t('enc.workingEncPq'), '');
        out = await encryptHybrid(selectedFile, meta, pub, (f) => setProgress(10 + f * 90));
      }

      const filename = `${selectedFile.name}.pqe`;
      lastOutput = { blob: out.blob, filename, cleanup: out.cleanup };
      triggerDownload(out.blob, filename);
      $<HTMLButtonElement>('local-save-again').classList.remove('hidden');
      setProgress(null);
      setStatus(t('enc.saved', { file: filename, size: formatBytes(out.size) }), 'ok');
    } else {
      const head = new Uint8Array(await selectedFile.slice(0, 8).arrayBuffer());
      const mode = inspectEncryptedMode(head);
      if (mode === 'link') {
        throw new Error('Link-encrypted files are decrypted via their share link.');
      }
      detectedDecryptMode = mode;
      syncUI();

      setStatus(t('enc.workingDec'), '');
      const result =
        mode === 'hybrid'
          ? await decryptFile(
              selectedFile,
              { secretKey: $<HTMLTextAreaElement>('local-seckey').value.trim() },
              (f) => setProgress(10 + f * 90),
            )
          : await decryptFile(
              selectedFile,
              { passphrase: $<HTMLInputElement>('local-passphrase').value },
              (f) => setProgress(10 + f * 90),
            );

      lastOutput = { blob: result.blob, filename: result.meta.name, cleanup: result.cleanup };
      triggerDownload(result.blob, result.meta.name);
      $<HTMLButtonElement>('local-save-again').classList.remove('hidden');
      setProgress(null);
      setStatus(
        t('enc.restored', { file: result.meta.name, size: formatBytes(result.meta.size) }),
        'ok',
      );
    }
  } catch (err) {
    setProgress(null);
    setStatus((err as Error).message, 'err');
  } finally {
    runBtn.disabled = !selectedFile;
  }
}

function bindEvents(): void {
  $<HTMLButtonElement>('act-encrypt').addEventListener('click', () => {
    action = 'encrypt';
    syncUI();
  });
  $<HTMLButtonElement>('act-decrypt').addEventListener('click', () => {
    action = 'decrypt';
    if (selectedFile) void handleFileSelect(selectedFile);
    else syncUI();
  });
  $<HTMLButtonElement>('mode-passphrase').addEventListener('click', () => {
    cryptoMode = 'passphrase';
    syncUI();
  });
  $<HTMLButtonElement>('mode-keypair').addEventListener('click', () => {
    cryptoMode = 'keypair';
    syncUI();
  });

  const dropzone = $<HTMLDivElement>('local-dropzone');
  const fileInput = $<HTMLInputElement>('local-file-input');
  dropzone.addEventListener('click', () => fileInput.click());
  dropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fileInput.click();
    }
  });
  fileInput.addEventListener('change', () => {
    void handleFileSelect(fileInput.files?.[0] || null);
  });
  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    void handleFileSelect(e.dataTransfer?.files?.[0] || null);
  });

  $<HTMLButtonElement>('local-file-clear').addEventListener('click', () => clearFile());
  $<HTMLButtonElement>('local-run-btn').addEventListener('click', () => void handleRun());
  $<HTMLButtonElement>('local-save-again').addEventListener('click', () => {
    if (lastOutput) triggerDownload(lastOutput.blob, lastOutput.filename);
  });

  $<HTMLButtonElement>('gen-keypair-btn').addEventListener('click', () => {
    const kp = generateHybridKeyPair();
    const pubArmored = formatArmoredKey('PUBLIC', kp.publicKeyB64);
    const secArmored = formatArmoredKey('PRIVATE', kp.secretKeyB64);
    $<HTMLTextAreaElement>('gen-pub-out').value = pubArmored;
    $<HTMLTextAreaElement>('gen-sec-out').value = secArmored;
    $<HTMLDivElement>('gen-output').classList.remove('hidden');
    if (action === 'encrypt') {
      $<HTMLTextAreaElement>('local-pubkey').value = pubArmored;
    }
  });

  $<HTMLButtonElement>('dl-pub-btn').addEventListener('click', () => {
    const txt = $<HTMLTextAreaElement>('gen-pub-out').value;
    if (txt) triggerDownload(new Blob([txt], { type: 'text/plain' }), 'pqdock-key.pqpub');
  });
  $<HTMLButtonElement>('dl-sec-btn').addEventListener('click', () => {
    const txt = $<HTMLTextAreaElement>('gen-sec-out').value;
    if (txt) triggerDownload(new Blob([txt], { type: 'text/plain' }), 'pqdock-key.pqkey');
  });
  $<HTMLButtonElement>('copy-pub-btn').addEventListener('click', () => {
    const txt = $<HTMLTextAreaElement>('gen-pub-out').value;
    if (txt) void navigator.clipboard.writeText(txt).catch(() => {});
  });

  $<HTMLInputElement>('load-pubkey-file').addEventListener('change', async (e) => {
    const f = (e.target as HTMLInputElement).files?.[0];
    if (f) $<HTMLTextAreaElement>('local-pubkey').value = (await f.text()).trim();
  });
  $<HTMLInputElement>('load-seckey-file').addEventListener('change', async (e) => {
    const f = (e.target as HTMLInputElement).files?.[0];
    if (f) $<HTMLTextAreaElement>('local-seckey').value = (await f.text()).trim();
  });
}

void cleanupStaleOpfsFiles();
window.addEventListener('pagehide', () => {
  void cleanupLastOutput();
});

mountLangSwitcher();
onLangChange(syncUI);
bindEvents();
syncUI();
