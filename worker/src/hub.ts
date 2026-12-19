interface ReceiverSession {
  code: string;
  token: string;
  receiverName: string;
  pubKey: string;
  expiresAt: number;
  ws: WebSocket | null;
}

type StoredSession = Omit<ReceiverSession, 'ws'>;

interface PendingTransfer {
  transferId: string;
  code: string;
  objectKey: string;
  senderName: string;
  size: number;
  fileCount: number;
  createdAt: number;
  expiresAt: number;
  uploaded: boolean;
  downloadUrl?: string;
  sas?: string;
}

interface RateBucket {
  count: number;
  resetAt: number;
}

interface ByteBucket {
  bytes: number;
  resetAt: number;
}

const MAX_BYTES_PER_IP_HOUR = 4 * 1024 * 1024 * 1024; // 4 GiB / IP / hour
const MAX_GLOBAL_ACTIVE_BYTES = 8 * 1024 * 1024 * 1024; // 8 GiB max in-flight in R2

export interface HubEnv {
  BUCKET: R2Bucket;
  MAX_FILE_BYTES: string;
  CODE_TTL_SECONDS: string;
  DAILY_UPLOAD_CAP: string;
}

function randomDigits(len: number): string {
  const bytes = new Uint8Array(len);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < len; i++) {
    out += String(bytes[i] % 10);
  }
  return out;
}

function randomToken(bytesLen = 16): string {
  const bytes = new Uint8Array(bytesLen);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out;
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export class TransferHub implements DurableObject {
  private sessions = new Map<string, ReceiverSession>();
  private transfers = new Map<string, PendingTransfer>();
  private rateLimits = new Map<string, RateBucket>();
  private byteLimits = new Map<string, ByteBucket>();
  private dailyKey = '';
  private dailyUploads = 0;
  private dailyContacts = 0;

  constructor(
    private readonly state: DurableObjectState,
    private readonly env: HubEnv,
  ) {
    this.state.blockConcurrencyWhile(async () => {
      const entries = await this.state.storage.list<StoredSession | PendingTransfer>();
      const now = Date.now();
      for (const [key, val] of entries) {
        if (key.startsWith('s:')) {
          const s = val as StoredSession;
          if (now <= s.expiresAt) {
            this.sessions.set(s.code, { ...s, ws: null });
          } else {
            await this.state.storage.delete(key);
          }
        } else if (key.startsWith('t:')) {
          const t = val as PendingTransfer;
          if (now <= t.expiresAt) {
            this.transfers.set(t.transferId, t);
          } else {
            await this.env.BUCKET.delete(t.objectKey).catch(() => {});
            await this.state.storage.delete(key);
          }
        }
      }
      if (this.sessions.size > 0 || this.transfers.size > 0) {
        await this.scheduleCleanup();
      }
    });
  }

  private async persistSession(s: ReceiverSession): Promise<void> {
    const stored: StoredSession = {
      code: s.code,
      token: s.token,
      receiverName: s.receiverName,
      pubKey: s.pubKey,
      expiresAt: s.expiresAt,
    };
    await this.state.storage.put(`s:${s.code}`, stored);
  }

  private async deleteSession(code: string): Promise<void> {
    this.sessions.delete(code);
    await this.state.storage.delete(`s:${code}`);
  }

  private async persistTransfer(t: PendingTransfer): Promise<void> {
    await this.state.storage.put(`t:${t.transferId}`, t);
  }

  private async deleteTransfer(transferId: string): Promise<void> {
    this.transfers.delete(transferId);
    await this.state.storage.delete(`t:${transferId}`);
  }

  private checkLimit(key: string, max: number, windowMs: number): boolean {
    const now = Date.now();
    const bucket = this.rateLimits.get(key);
    if (!bucket || now > bucket.resetAt) {
      this.rateLimits.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }
    if (bucket.count >= max) return false;
    bucket.count += 1;
    return true;
  }

  private checkByteLimit(key: string, addBytes: number, maxBytes: number, windowMs: number): boolean {
    const now = Date.now();
    const bucket = this.byteLimits.get(key);
    if (!bucket || now > bucket.resetAt) {
      if (addBytes > maxBytes) return false;
      this.byteLimits.set(key, { bytes: addBytes, resetAt: now + windowMs });
      return true;
    }
    if (bucket.bytes + addBytes > maxBytes) return false;
    bucket.bytes += addBytes;
    return true;
  }

  private getActiveTransferBytes(now: number): number {
    let total = 0;
    for (const t of this.transfers.values()) {
      if (now <= t.expiresAt) total += t.size;
    }
    return total;
  }

  private checkDailyCap(): boolean {
    const today = new Date().toISOString().slice(0, 10);
    if (this.dailyKey !== today) {
      this.dailyKey = today;
      this.dailyUploads = 0;
      this.dailyContacts = 0;
    }
    const cap = Number(this.env.DAILY_UPLOAD_CAP || '50000');
    if (this.dailyUploads >= cap) return false;
    this.dailyUploads += 1;
    return true;
  }

  private checkDailyContactCap(): boolean {
    const today = new Date().toISOString().slice(0, 10);
    if (this.dailyKey !== today) {
      this.dailyKey = today;
      this.dailyUploads = 0;
      this.dailyContacts = 0;
    }
    if (this.dailyContacts >= 50) return false;
    this.dailyContacts += 1;
    return true;
  }

  private async scheduleCleanup(): Promise<void> {
    const current = await this.state.storage.getAlarm();
    if (!current) {
      await this.state.storage.setAlarm(Date.now() + 60_000);
    }
  }

  async alarm(): Promise<void> {
    const now = Date.now();
    for (const [code, s] of this.sessions) {
      if (now > s.expiresAt) {
        try {
          s.ws?.send(JSON.stringify({ type: 'expired' }));
          s.ws?.close(1000, 'expired');
        } catch {
          // ignore closed socket
        }
        await this.deleteSession(code);
      }
    }
    for (const [id, t] of this.transfers) {
      if (now > t.expiresAt) {
        await this.env.BUCKET.delete(t.objectKey).catch(() => {});
        await this.deleteTransfer(id);
      }
    }
    for (const [k, b] of this.rateLimits) {
      if (now > b.resetAt) this.rateLimits.delete(k);
    }
    for (const [k, b] of this.byteLimits) {
      if (now > b.resetAt) this.byteLimits.delete(k);
    }
    if (this.sessions.size > 0 || this.transfers.size > 0) {
      await this.state.storage.setAlarm(Date.now() + 60_000);
    }
  }

  private generateUniqueCode(): string | null {
    for (let i = 0; i < 40; i++) {
      const code = randomDigits(6);
      if (!this.sessions.has(code)) return code;
    }
    return null;
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const ip = request.headers.get('X-Client-IP') || 'unknown';

    // WebSocket upgrade for live receiver notifications
    if (url.pathname === '/ws') {
      const code = (url.searchParams.get('code') || '').replace(/\D/g, '');
      const token = url.searchParams.get('token') || '';
      const session = this.sessions.get(code);
      if (!session || session.token !== token || Date.now() > session.expiresAt) {
        return new Response('Invalid or expired session', { status: 403 });
      }
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      server.accept();
      if (session.ws) {
        try {
          session.ws.close(1000, 'replaced');
        } catch {
          // ignore
        }
      }
      session.ws = server;
      server.addEventListener('close', () => {
        if (session.ws === server) session.ws = null;
      });
      server.send(JSON.stringify({ type: 'connected', code, expiresAt: session.expiresAt }));

      // Replay any in-flight or already-uploaded transfer that arrived while disconnected
      const now = Date.now();
      for (const t of this.transfers.values()) {
        if (t.code !== code || now > t.expiresAt) continue;
        if (t.uploaded && t.downloadUrl) {
          server.send(JSON.stringify({
            type: 'ready',
            transferId: t.transferId,
            senderName: t.senderName,
            size: t.size,
            fileCount: t.fileCount,
            sas: t.sas || '',
            downloadUrl: t.downloadUrl,
            expiresAt: session.expiresAt,
          }));
        } else {
          server.send(JSON.stringify({
            type: 'incoming',
            transferId: t.transferId,
            senderName: t.senderName,
            size: t.size,
            fileCount: t.fileCount,
            expiresAt: session.expiresAt,
          }));
        }
      }

      return new Response(null, { status: 101, webSocket: client });
    }

    if (request.method !== 'POST') {
      return json({ error: 'Method not allowed' }, 405);
    }

    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;

    if (url.pathname === '/register') {
      if (!this.checkLimit(`reg:${ip}`, 30, 3_600_000)) {
        return json({ error: 'Too many receive codes created. Try again shortly.' }, 429);
      }
      const pubKey = String(body.pubKey || '');
      const receiverName = String(body.receiverName || 'device-0000');
      const prevCode = String(body.previousCode || '').replace(/\D/g, '');
      const prevToken = String(body.previousToken || '');

      if (pubKey.length < 1500 || pubKey.length > 2200) {
        return json({ error: 'Invalid post-quantum public key.' }, 400);
      }

      if (prevCode) {
        const old = this.sessions.get(prevCode);
        if (old && old.token === prevToken) {
          try {
            old.ws?.close(1000, 'refreshed');
          } catch {
            // ignore
          }
          await this.deleteSession(prevCode);
        }
      }

      const code = this.generateUniqueCode();
      if (!code) {
        return json({ error: 'Code pool busy. Retry in a moment.' }, 503);
      }
      const ttlMs = Number(this.env.CODE_TTL_SECONDS || '300') * 1000;
      const expiresAt = Date.now() + ttlMs;
      const token = randomToken(16);

      const newSession: ReceiverSession = {
        code,
        token,
        receiverName,
        pubKey,
        expiresAt,
        ws: null,
      };
      this.sessions.set(code, newSession);
      await this.persistSession(newSession);
      await this.scheduleCleanup();
      return json({ code, token, expiresAt });
    }

    if (url.pathname === '/lookup') {
      const code = String(body.code || '').replace(/\D/g, '');
      const failKey = `fail:${ip}`;
      const existingFail = this.rateLimits.get(failKey);
      if (existingFail && Date.now() <= existingFail.resetAt && existingFail.count >= 8) {
        return json({ error: 'Too many invalid codes. Wait 5 minutes.' }, 429);
      }

      const session = this.sessions.get(code);
      if (!session || Date.now() > session.expiresAt) {
        this.checkLimit(failKey, 8, 300_000);
        return json({ error: 'Code not found or expired.' }, 404);
      }

      return json({
        code: session.code,
        receiverName: session.receiverName,
        pubKey: session.pubKey,
      });
    }

    if (url.pathname === '/init-transfer') {
      if (!this.checkLimit(`put:${ip}`, 12, 3_600_000)) {
        return json({ error: 'Hourly upload limit reached for this IP.' }, 429);
      }
      if (!this.checkDailyCap()) {
        return json({ error: 'Service daily capacity reached. Try again later.' }, 503);
      }

      const code = String(body.code || '').replace(/\D/g, '');
      const size = Number(body.size || 0);
      const rawCount = Number(body.fileCount || 1);
      const fileCount = Number.isInteger(rawCount) && rawCount >= 1 && rawCount <= 100 ? rawCount : 1;
      const senderName = String(body.senderName || 'device-0000');
      const maxBytes = Number(this.env.MAX_FILE_BYTES || '2147483648');
      const maxEncryptedBytes = maxBytes + 65_536; // allow PQ header + per-chunk GCM tag overhead

      const session = this.sessions.get(code);
      const now = Date.now();
      if (!session || now > session.expiresAt) {
        return json({ error: 'Receiver code not found or expired.' }, 404);
      }
      if (!Number.isInteger(size) || size <= 0 || size > maxEncryptedBytes) {
        return json({ error: `Encrypted size must be between 1 byte and ${Math.round(maxBytes / 1048576)} MB.` }, 400);
      }
      if (this.getActiveTransferBytes(now) + size > MAX_GLOBAL_ACTIVE_BYTES) {
        return json({ error: 'Relay storage busy. Please retry in a few minutes.' }, 503);
      }
      if (!this.checkByteLimit(`bytes:${ip}`, size, MAX_BYTES_PER_IP_HOUR, 3_600_000)) {
        return json({ error: 'Hourly data limit (4 GB) reached for this IP.' }, 429);
      }

      const transferId = randomToken(16);
      const objectKey = `ephemeral/${transferId}.pqe`;
      // Keep the receiver session alive while a large transfer is actively uploading
      session.expiresAt = Math.max(session.expiresAt, now + 35 * 60_000);
      await this.persistSession(session);
      const pending: PendingTransfer = {
        transferId,
        code,
        objectKey,
        senderName,
        size,
        fileCount,
        createdAt: now,
        expiresAt: now + 60 * 60_000, // 1-hour hard safety expiry (deleted immediately on ack)
        uploaded: false,
      };
      this.transfers.set(transferId, pending);
      await this.persistTransfer(pending);
      await this.scheduleCleanup();

      try {
        session.ws?.send(JSON.stringify({
          type: 'incoming',
          transferId,
          senderName,
          size,
          fileCount,
          expiresAt: session.expiresAt,
        }));
      } catch {
        session.ws = null;
      }

      return json({ transferId, objectKey });
    }

    if (url.pathname === '/complete-transfer') {
      const transferId = String(body.transferId || '');
      const downloadUrl = String(body.downloadUrl || '');
      const sas = String(body.sas || '');
      const transfer = this.transfers.get(transferId);
      if (!transfer || Date.now() > transfer.expiresAt) {
        return json({ error: 'Transfer not found or expired.' }, 404);
      }
      if (transfer.uploaded) {
        return json({ error: 'Transfer already completed.' }, 409);
      }

      const session = this.sessions.get(transfer.code);
      if (!session || Date.now() > session.expiresAt) {
        return json({ error: 'Receiver session expired.' }, 410);
      }

      // Verify the encrypted blob actually landed in R2 with the exact expected size
      const head = await this.env.BUCKET.head(transfer.objectKey);
      if (!head || head.size !== transfer.size) {
        return json({ error: 'Uploaded file not found or incomplete.' }, 400);
      }

      transfer.uploaded = true;
      transfer.downloadUrl = downloadUrl;
      transfer.sas = sas;
      session.expiresAt = Math.max(session.expiresAt, Date.now() + 35 * 60_000);
      await this.persistTransfer(transfer);
      await this.persistSession(session);

      if (session.ws) {
        try {
          session.ws.send(JSON.stringify({
            type: 'ready',
            transferId,
            senderName: transfer.senderName,
            size: transfer.size,
            fileCount: transfer.fileCount,
            sas,
            downloadUrl,
            expiresAt: session.expiresAt,
          }));
          return json({ ok: true });
        } catch {
          session.ws = null;
        }
      }

      // Receiver socket briefly disconnected — queued and replayed on reconnect
      return json({ ok: true, queued: true });
    }

    if (url.pathname === '/get-transfer') {
      const transferId = String(body.transferId || '');
      const transfer = this.transfers.get(transferId);
      if (!transfer || Date.now() > transfer.expiresAt) {
        return json({ error: 'Transfer not found or expired.' }, 404);
      }
      return json({
        transferId: transfer.transferId,
        objectKey: transfer.objectKey,
        size: transfer.size,
      });
    }

    if (url.pathname === '/init-link') {
      if (!this.checkLimit(`put:${ip}`, 12, 3_600_000)) {
        return json({ error: 'Hourly upload limit reached for this IP.' }, 429);
      }
      if (!this.checkDailyCap()) {
        return json({ error: 'Service daily capacity reached. Try again later.' }, 503);
      }

      const size = Number(body.size || 0);
      const rawCount = Number(body.fileCount || 1);
      const fileCount = Number.isInteger(rawCount) && rawCount >= 1 && rawCount <= 100 ? rawCount : 1;
      const senderName = String(body.senderName || 'device-0000');
      const maxBytes = Number(this.env.MAX_FILE_BYTES || '2147483648');
      const maxEncryptedBytes = maxBytes + 65_536;
      const now = Date.now();

      if (!Number.isInteger(size) || size <= 0 || size > maxEncryptedBytes) {
        return json({ error: `Encrypted size must be between 1 byte and ${Math.round(maxBytes / 1048576)} MB.` }, 400);
      }
      if (this.getActiveTransferBytes(now) + size > MAX_GLOBAL_ACTIVE_BYTES) {
        return json({ error: 'Relay storage busy. Please retry in a few minutes.' }, 503);
      }
      if (!this.checkByteLimit(`bytes:${ip}`, size, MAX_BYTES_PER_IP_HOUR, 3_600_000)) {
        return json({ error: 'Hourly data limit (4 GB) reached for this IP.' }, 429);
      }

      const transferId = randomToken(16);
      const objectKey = `ephemeral/${transferId}.pqe`;
      const pending: PendingTransfer = {
        transferId,
        code: '',
        objectKey,
        senderName,
        size,
        fileCount,
        createdAt: now,
        expiresAt: now + 60 * 60_000,
        uploaded: false,
      };
      this.transfers.set(transferId, pending);
      await this.persistTransfer(pending);
      await this.scheduleCleanup();

      return json({ transferId, objectKey });
    }

    if (url.pathname === '/complete-link') {
      const transferId = String(body.transferId || '');
      const transfer = this.transfers.get(transferId);
      if (!transfer || transfer.code !== '' || Date.now() > transfer.expiresAt) {
        return json({ error: 'Transfer not found or expired.' }, 404);
      }
      if (transfer.uploaded) {
        return json({ error: 'Transfer already completed.' }, 409);
      }
      const head = await this.env.BUCKET.head(transfer.objectKey);
      if (!head || head.size !== transfer.size) {
        return json({ error: 'Uploaded file not found or incomplete.' }, 400);
      }
      transfer.uploaded = true;
      await this.persistTransfer(transfer);
      return json({ ok: true, expiresAt: transfer.expiresAt });
    }

    if (url.pathname === '/get-link') {
      const transferId = String(body.transferId || '');
      const transfer = this.transfers.get(transferId);
      if (!transfer || transfer.code !== '' || !transfer.uploaded || Date.now() > transfer.expiresAt) {
        return json({ error: 'Link not found, already downloaded, or expired.' }, 404);
      }
      return json({
        transferId: transfer.transferId,
        objectKey: transfer.objectKey,
        senderName: transfer.senderName,
        size: transfer.size,
        fileCount: transfer.fileCount,
        expiresAt: transfer.expiresAt,
      });
    }

    if (url.pathname === '/ack-transfer') {
      const transferId = String(body.transferId || '');
      const transfer = this.transfers.get(transferId);
      if (!transfer) return json({ ok: true });
      await this.env.BUCKET.delete(transfer.objectKey).catch(() => {});
      await this.deleteTransfer(transferId);
      return json({ ok: true, deleted: true });
    }

    if (url.pathname === '/contact-limit') {
      if (!this.checkLimit(`contact:${ip}`, 5, 3_600_000)) {
        return json({ error: 'Too many messages sent. Please wait an hour or email info@pqdock.com.' }, 429);
      }
      if (!this.checkDailyContactCap()) {
        return json({ error: 'Daily contact form limit reached. Please email info@pqdock.com directly.' }, 429);
      }
      return json({ ok: true });
    }

    return json({ error: 'Unknown hub endpoint' }, 404);
  }
}
