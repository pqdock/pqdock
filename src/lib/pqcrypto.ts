import { ml_kem768 } from '@noble/post-quantum/ml-kem';
import { x25519 } from '@noble/curves/ed25519';

// PQE1 Binary Format:
// [4B Magic "PQE1"] [1B Mode: 0x01=Hybrid ML-KEM-768+X25519 | 0x02=Passphrase PBKDF2 | 0x03=Raw 256-bit Link Key]
// Mode 0x01: [1088B kemCiphertext] [32B ephemeralX25519Pub] [32B hkdfSalt]
// Mode 0x02: [32B pbkdf2Salt] [4B iterations uint32BE]
// Mode 0x03: (no extra header; 256-bit AES-GCM key lives strictly in URL #fragment)
// Common:    [12B baseNonce] [4B encMetaLen uint32BE] [encMeta (AES-256-GCM, idx 0)]
// Chunks:    repeated [4B encChunkLen uint32BE] [encChunk (AES-256-GCM, idx 1..N)]
//            Each chunk AAD binds its index and isFinal flag (0 or 1), preventing
//            chunk reordering, replay, or truncation attacks.
//
// Hybrid Memory / OPFS Streaming:
// - Files <= 150 MiB stay purely in RAM (fast, works in Incognito/Private mode).
// - Files > 150 MiB stream 4 MiB chunks through Origin Private File System (OPFS)
//   so peak RAM stays under ~20 MiB even for 2 GB transfers.

const MAGIC = new Uint8Array([0x50, 0x51, 0x45, 0x31]); // "PQE1"
const MODE_HYBRID = 0x01;
const MODE_PASSPHRASE = 0x02;
const MODE_RAW_KEY = 0x03;
const KEY_VERSION = 0x01;

const MLKEM_PUB_LEN = 1184;
const MLKEM_SEC_LEN = 2400;
const MLKEM_CT_LEN = 1088;
const X25519_LEN = 32;
const SALT_LEN = 32;
const NONCE_LEN = 12;
const PBKDF2_ITERATIONS = 600_000;
const CHUNK_SIZE = 4 * 1024 * 1024; // 4 MiB plaintext chunks

export const OPFS_THRESHOLD_BYTES = 150 * 1024 * 1024; // 150 MiB
const OPFS_PREFIX = 'pqdock-tmp-';

const textEnc = new TextEncoder();
const textDec = new TextDecoder();

export interface HybridKeyPair {
  publicKey: Uint8Array;
  secretKey: Uint8Array;
  publicKeyB64: string;
  secretKeyB64: string;
}

export interface FileEntryMeta {
  name: string;
  type: string;
  size: number;
}

export interface FileMeta {
  name: string;
  type: string;
  size: number;
  files?: FileEntryMeta[];
}

export interface DecryptedEntry {
  name: string;
  type: string;
  size: number;
  blob: Blob;
}

export interface EncryptResult {
  blob: Blob;
  size: number;
  sas?: string;
  keyB64Url?: string;
  usedOpfs?: boolean;
  cleanup?: () => Promise<void>;
}

export interface DecryptResult {
  blob: Blob;
  meta: FileMeta;
  mode: 'hybrid' | 'passphrase' | 'link';
  sas?: string;
  usedOpfs?: boolean;
  cleanup?: () => Promise<void>;
}

interface OpfsSink {
  write: (data: Uint8Array) => Promise<void>;
  finish: (mimeType: string) => Promise<{ blob: Blob; cleanup?: () => Promise<void> }>;
  abort: () => Promise<void>;
}

function randomId(): string {
  const b = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
}

export async function cleanupStaleOpfsFiles(): Promise<void> {
  try {
    const getDir = navigator?.storage?.getDirectory;
    if (typeof getDir !== 'function') return;
    const root = (await getDir.call(navigator.storage)) as FileSystemDirectoryHandle & {
      keys?: () => AsyncIterable<string>;
    };
    if (typeof root.keys !== 'function') return;
    for await (const name of root.keys()) {
      if (name.startsWith(OPFS_PREFIX)) {
        await root.removeEntry(name).catch(() => {});
      }
    }
  } catch {
    // OPFS unavailable (e.g. Private/Incognito mode) — ignore safely.
  }
}

async function createOutputSink(expectedBytes: number): Promise<{ sink: OpfsSink; usedOpfs: boolean }> {
  if (expectedBytes <= OPFS_THRESHOLD_BYTES) {
    const parts: BlobPart[] = [];
    return {
      usedOpfs: false,
      sink: {
        async write(data: Uint8Array) {
          parts.push(new Uint8Array(data) as unknown as BlobPart);
        },
        async finish(mimeType: string) {
          return { blob: new Blob(parts, { type: mimeType }) };
        },
        async abort() {
          parts.length = 0;
        },
      },
    };
  }

  // Large transfer (>150 MiB): stream to OPFS temporary disk storage.
  if (typeof navigator === 'undefined' || typeof navigator.storage?.getDirectory !== 'function') {
    throw new Error('Large files (>150 MB) require a browser supporting local temporary storage (OPFS) in normal browsing mode.');
  }

  // Best-effort free-space check before starting large OPFS write.
  if (typeof navigator.storage.estimate === 'function') {
    try {
      const est = await navigator.storage.estimate();
      if (typeof est.quota === 'number' && typeof est.usage === 'number') {
        const avail = est.quota - est.usage;
        if (avail < expectedBytes + 16 * 1024 * 1024) {
          throw new Error('Not enough free browser storage space for this large transfer.');
        }
      }
    } catch (err) {
      if ((err as Error).message.includes('Not enough free')) throw err;
    }
  }

  let root: FileSystemDirectoryHandle;
  let handle: FileSystemFileHandle;
  const tempName = `${OPFS_PREFIX}${randomId()}.bin`;
  try {
    root = await navigator.storage.getDirectory();
    handle = await root.getFileHandle(tempName, { create: true });
    if (typeof handle.createWritable !== 'function') {
      await root.removeEntry(tempName).catch(() => {});
      throw new Error('This browser does not support streaming large files (>150 MB) to local temporary storage.');
    }
  } catch (err) {
    if ((err as Error).message.includes('large files')) throw err;
    throw new Error('Large files (>150 MB) require normal (non-private) browsing mode with local storage enabled.');
  }

  const writable = await handle.createWritable();
  let closed = false;
  const removeTemp = async () => {
    await root.removeEntry(tempName).catch(() => {});
  };

  return {
    usedOpfs: true,
    sink: {
      async write(data: Uint8Array) {
        await writable.write(data as unknown as BufferSource);
      },
      async finish(mimeType: string) {
        await writable.close();
        closed = true;
        const diskFile = await handle.getFile();
        // Wrap slice with desired MIME type (zero-copy disk-backed Blob).
        const typed = mimeType ? diskFile.slice(0, diskFile.size, mimeType) : diskFile;
        return { blob: typed, cleanup: removeTemp };
      },
      async abort() {
        if (!closed) {
          await writable.abort().catch(() => {});
          closed = true;
        }
        await removeTemp();
      },
    },
  };
}

class ByteStreamReader {
  private reader: ReadableStreamDefaultReader<Uint8Array>;
  private chunks: Uint8Array[] = [];
  private buffered = 0;
  private eof = false;

  constructor(stream: ReadableStream<Uint8Array>) {
    this.reader = stream.getReader();
  }

  private async fill(minBytes: number): Promise<void> {
    while (this.buffered < minBytes && !this.eof) {
      const { value, done } = await this.reader.read();
      if (done) {
        this.eof = true;
        break;
      }
      if (value && value.byteLength > 0) {
        this.chunks.push(value);
        this.buffered += value.byteLength;
      }
    }
  }

  async readExact(n: number): Promise<Uint8Array> {
    await this.fill(n);
    if (this.buffered < n) {
      throw new Error('Corrupted or truncated PQE1 stream (unexpected EOF).');
    }
    const out = new Uint8Array(n);
    let written = 0;
    while (written < n) {
      const head = this.chunks[0];
      const need = n - written;
      if (head.byteLength <= need) {
        out.set(head, written);
        written += head.byteLength;
        this.chunks.shift();
      } else {
        out.set(head.subarray(0, need), written);
        this.chunks[0] = head.subarray(need);
        written += need;
      }
    }
    this.buffered -= n;
    return out;
  }

  async hasMore(): Promise<boolean> {
    if (this.buffered > 0) return true;
    await this.fill(1);
    return this.buffered > 0;
  }

  async release(): Promise<void> {
    await this.reader.cancel().catch(() => {});
  }
}

export function bytesToBase64(bytes: Uint8Array): string {
  let bin = '';
  const step = 0x8000;
  for (let i = 0; i < bytes.length; i += step) {
    bin += String.fromCharCode(...bytes.subarray(i, i + step));
  }
  return btoa(bin);
}

export function base64ToBytes(b64: string): Uint8Array {
  const cleaned = b64
    .replace(/-----[A-Z0-9 -]+-----/g, '')
    .replace(/\s+/g, '');
  const bin = atob(cleaned);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

export function formatArmoredKey(kind: 'PUBLIC' | 'PRIVATE', b64: string): string {
  const lines = b64.match(/.{1,64}/g) || [];
  return [
    `-----BEGIN PQDOCK ${kind} KEY V1-----`,
    ...lines,
    `-----END PQDOCK ${kind} KEY V1-----`,
  ].join('\n');
}

function concatBytes(...parts: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const p of parts) total += p.length;
  const out = new Uint8Array(total);
  let off = 0;
  for (const p of parts) {
    out.set(p, off);
    off += p.length;
  }
  return out;
}

function u32be(n: number): Uint8Array {
  const b = new Uint8Array(4);
  new DataView(b.buffer).setUint32(0, n, false);
  return b;
}

function readU32be(buf: Uint8Array, offset = 0): number {
  if (offset + 4 > buf.length) throw new Error('Corrupted PQE1 file (unexpected EOF).');
  return new DataView(buf.buffer, buf.byteOffset + offset, 4).getUint32(0, false);
}

function chunkNonce(baseNonce: Uint8Array, index: number): Uint8Array {
  const nonce = new Uint8Array(baseNonce);
  let v = BigInt(index);
  for (let i = 11; i >= 4; i--) {
    nonce[i] ^= Number(v & 0xffn);
    v >>= 8n;
  }
  return nonce;
}

function formatSas(bytes: Uint8Array): string {
  let hex = '';
  for (let i = 0; i < 4; i++) {
    hex += bytes[i].toString(16).padStart(2, '0').toUpperCase();
  }
  return `${hex.slice(0, 4)}-${hex.slice(4, 8)}`;
}

export function generateHybridKeyPair(): HybridKeyPair {
  const kem = ml_kem768.keygen();
  const xPriv = x25519.utils.randomPrivateKey();
  const xPub = x25519.getPublicKey(xPriv);

  const publicKey = concatBytes(new Uint8Array([KEY_VERSION]), kem.publicKey, xPub);
  const secretKey = concatBytes(new Uint8Array([KEY_VERSION]), kem.secretKey, xPriv);

  return {
    publicKey,
    secretKey,
    publicKeyB64: bytesToBase64(publicKey),
    secretKeyB64: bytesToBase64(secretKey),
  };
}

function parsePublicKey(raw: Uint8Array): { kemPub: Uint8Array; xPub: Uint8Array } {
  if (raw.length !== 1 + MLKEM_PUB_LEN + X25519_LEN || raw[0] !== KEY_VERSION) {
    throw new Error('Invalid PQDOCK public key format or length.');
  }
  return {
    kemPub: raw.subarray(1, 1 + MLKEM_PUB_LEN),
    xPub: raw.subarray(1 + MLKEM_PUB_LEN),
  };
}

function parseSecretKey(raw: Uint8Array): { kemSec: Uint8Array; xPriv: Uint8Array } {
  if (raw.length !== 1 + MLKEM_SEC_LEN + X25519_LEN || raw[0] !== KEY_VERSION) {
    throw new Error('Invalid PQDOCK private key format or length.');
  }
  return {
    kemSec: raw.subarray(1, 1 + MLKEM_SEC_LEN),
    xPriv: raw.subarray(1 + MLKEM_SEC_LEN),
  };
}

async function deriveHybridMaterial(
  kemSecret: Uint8Array,
  ecdhSecret: Uint8Array,
  kemCt: Uint8Array,
  ephXPub: Uint8Array,
  salt: Uint8Array,
): Promise<{ aesKey: CryptoKey; sas: string }> {
  const ikm = concatBytes(kemSecret, ecdhSecret);
  const transcriptHash = new Uint8Array(
    await crypto.subtle.digest('SHA-256', concatBytes(kemCt, ephXPub) as unknown as BufferSource),
  );
  const info = concatBytes(
    textEnc.encode('pqdock-v1-mlkem768-x25519-aes256gcm'),
    transcriptHash,
  );
  const baseKey = await crypto.subtle.importKey(
    'raw',
    ikm as unknown as BufferSource,
    'HKDF',
    false,
    ['deriveBits'],
  );
  const derived = new Uint8Array(
    await crypto.subtle.deriveBits(
      {
        name: 'HKDF',
        hash: 'SHA-256',
        salt: salt as unknown as BufferSource,
        info: info as unknown as BufferSource,
      },
      baseKey,
      (32 + 4) * 8,
    ),
  );
  const aesKey = await crypto.subtle.importKey(
    'raw',
    derived.subarray(0, 32) as unknown as BufferSource,
    { name: 'AES-GCM' },
    false,
    ['encrypt', 'decrypt'],
  );
  return { aesKey, sas: formatSas(derived.subarray(32, 36)) };
}

async function derivePassphraseKey(
  passphrase: string,
  salt: Uint8Array,
  iterations: number,
): Promise<CryptoKey> {
  if (!passphrase) throw new Error('Passphrase cannot be empty.');
  const baseKey = await crypto.subtle.importKey(
    'raw',
    textEnc.encode(passphrase) as unknown as BufferSource,
    'PBKDF2',
    false,
    ['deriveKey'],
  );
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt: salt as unknown as BufferSource,
      iterations,
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

async function encryptBodyChunks(
  file: Blob,
  meta: FileMeta,
  aesKey: CryptoKey,
  headerPrefix: Uint8Array,
  onProgress?: (fraction: number) => void,
): Promise<{ blob: Blob; size: number; usedOpfs: boolean; cleanup?: () => Promise<void> }> {
  const { sink, usedOpfs } = await createOutputSink(file.size + 4096);
  try {
    const baseNonce = crypto.getRandomValues(new Uint8Array(NONCE_LEN));
    const metaBytes = textEnc.encode(JSON.stringify(meta));
    const encMeta = new Uint8Array(
      await crypto.subtle.encrypt(
        {
          name: 'AES-GCM',
          iv: chunkNonce(baseNonce, 0) as unknown as BufferSource,
          additionalData: textEnc.encode('PQE1-META') as unknown as BufferSource,
        },
        aesKey,
        metaBytes as unknown as BufferSource,
      ),
    );

    await sink.write(headerPrefix);
    await sink.write(baseNonce);
    await sink.write(u32be(encMeta.length));
    await sink.write(encMeta);
    let totalSize = headerPrefix.length + NONCE_LEN + 4 + encMeta.length;

    const totalPlain = file.size;
    const totalChunks = Math.max(1, Math.ceil(totalPlain / CHUNK_SIZE));

    for (let i = 0; i < totalChunks; i++) {
      const start = i * CHUNK_SIZE;
      const end = Math.min(totalPlain, start + CHUNK_SIZE);
      const plain = new Uint8Array(await file.slice(start, end).arrayBuffer());
      const idx = i + 1;
      const isFinal = i === totalChunks - 1 ? 1 : 0;
      const aad = textEnc.encode(`PQE1-CHUNK:${idx}:${isFinal}`);

      const encChunk = new Uint8Array(
        await crypto.subtle.encrypt(
          {
            name: 'AES-GCM',
            iv: chunkNonce(baseNonce, idx) as unknown as BufferSource,
            additionalData: aad as unknown as BufferSource,
          },
          aesKey,
          plain as unknown as BufferSource,
        ),
      );
      await sink.write(u32be(encChunk.length));
      await sink.write(encChunk);
      totalSize += 4 + encChunk.length;
      onProgress?.((i + 1) / totalChunks);
    }

    const finished = await sink.finish('application/octet-stream');
    return {
      blob: finished.blob,
      size: totalSize,
      usedOpfs,
      cleanup: finished.cleanup,
    };
  } catch (err) {
    await sink.abort();
    throw err;
  }
}

export async function encryptHybrid(
  file: Blob,
  meta: FileMeta,
  recipientPubKeyB64: string,
  onProgress?: (fraction: number) => void,
): Promise<EncryptResult> {
  const { kemPub, xPub } = parsePublicKey(base64ToBytes(recipientPubKeyB64));
  const { cipherText: kemCt, sharedSecret: kemSecret } = ml_kem768.encapsulate(kemPub);

  const ephPriv = x25519.utils.randomPrivateKey();
  const ephPub = x25519.getPublicKey(ephPriv);
  const ecdhSecret = x25519.getSharedSecret(ephPriv, xPub);

  const salt = crypto.getRandomValues(new Uint8Array(SALT_LEN));
  const { aesKey, sas } = await deriveHybridMaterial(kemSecret, ecdhSecret, kemCt, ephPub, salt);

  const headerPrefix = concatBytes(
    MAGIC,
    new Uint8Array([MODE_HYBRID]),
    kemCt,
    ephPub,
    salt,
  );
  const out = await encryptBodyChunks(file, meta, aesKey, headerPrefix, onProgress);
  return { ...out, sas };
}

export async function encryptPassphrase(
  file: Blob,
  meta: FileMeta,
  passphrase: string,
  onProgress?: (fraction: number) => void,
): Promise<EncryptResult> {
  const salt = crypto.getRandomValues(new Uint8Array(SALT_LEN));
  const aesKey = await derivePassphraseKey(passphrase, salt, PBKDF2_ITERATIONS);
  const headerPrefix = concatBytes(
    MAGIC,
    new Uint8Array([MODE_PASSPHRASE]),
    salt,
    u32be(PBKDF2_ITERATIONS),
  );
  return encryptBodyChunks(file, meta, aesKey, headerPrefix, onProgress);
}

export async function encryptLink(
  file: Blob,
  meta: FileMeta,
  onProgress?: (fraction: number) => void,
): Promise<EncryptResult> {
  const rawKey = crypto.getRandomValues(new Uint8Array(32));
  const aesKey = await crypto.subtle.importKey(
    'raw',
    rawKey as unknown as BufferSource,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt'],
  );
  const headerPrefix = concatBytes(MAGIC, new Uint8Array([MODE_RAW_KEY]));
  const out = await encryptBodyChunks(file, meta, aesKey, headerPrefix, onProgress);
  const keyB64Url = bytesToBase64(rawKey).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return { ...out, keyB64Url };
}

export function inspectEncryptedMode(headerSlice: Uint8Array): 'hybrid' | 'passphrase' | 'link' {
  if (
    headerSlice.length < 5 ||
    headerSlice[0] !== MAGIC[0] ||
    headerSlice[1] !== MAGIC[1] ||
    headerSlice[2] !== MAGIC[2] ||
    headerSlice[3] !== MAGIC[3]
  ) {
    throw new Error('Not a valid PQE1 encrypted file.');
  }
  if (headerSlice[4] === MODE_HYBRID) return 'hybrid';
  if (headerSlice[4] === MODE_PASSPHRASE) return 'passphrase';
  if (headerSlice[4] === MODE_RAW_KEY) return 'link';
  throw new Error(`Unsupported PQE1 mode: ${headerSlice[4]}`);
}

export async function decryptStream(
  stream: ReadableStream<Uint8Array>,
  credentials: { secretKey?: Uint8Array | string; passphrase?: string; rawKey?: Uint8Array | string },
  expectedEncryptedBytes?: number,
  onProgress?: (fraction: number) => void,
): Promise<DecryptResult> {
  const reader = new ByteStreamReader(stream);
  let bytesConsumed = 0;
  let sink: OpfsSink | null = null;
  let usedOpfs = false;

  const read = async (n: number): Promise<Uint8Array> => {
    const out = await reader.readExact(n);
    bytesConsumed += n;
    return out;
  };

  try {
    const prefix = await read(5);
    const mode = inspectEncryptedMode(prefix);

    let aesKey: CryptoKey;
    let sas: string | undefined;

    if (mode === 'hybrid') {
      if (!credentials.secretKey) {
        throw new Error('This file requires a PQDOCK private key to decrypt.');
      }
      const secBytes =
        typeof credentials.secretKey === 'string'
          ? base64ToBytes(credentials.secretKey)
          : credentials.secretKey;
      const { kemSec, xPriv } = parseSecretKey(secBytes);

      const kemCt = await read(MLKEM_CT_LEN);
      const ephPub = await read(X25519_LEN);
      const salt = await read(SALT_LEN);

      const kemSecret = ml_kem768.decapsulate(kemCt, kemSec);
      const ecdhSecret = x25519.getSharedSecret(xPriv, ephPub);
      const material = await deriveHybridMaterial(kemSecret, ecdhSecret, kemCt, ephPub, salt);
      aesKey = material.aesKey;
      sas = material.sas;
    } else if (mode === 'link') {
      if (!credentials.rawKey) {
        throw new Error('Missing decryption key in link.');
      }
      const keyBytes =
        typeof credentials.rawKey === 'string'
          ? base64ToBytes(
              credentials.rawKey.replace(/-/g, '+').replace(/_/g, '/') +
                '='.repeat((4 - (credentials.rawKey.length % 4)) % 4),
            )
          : credentials.rawKey;
      if (keyBytes.length !== 32) {
        throw new Error('Invalid decryption key in link.');
      }
      aesKey = await crypto.subtle.importKey(
        'raw',
        keyBytes as unknown as BufferSource,
        { name: 'AES-GCM', length: 256 },
        false,
        ['decrypt'],
      );
    } else {
      if (!credentials.passphrase) {
        throw new Error('This file requires a passphrase to decrypt.');
      }
      const salt = await read(SALT_LEN);
      const iterations = readU32be(await read(4));
      if (iterations < 100_000 || iterations > 5_000_000) {
        throw new Error('Unsupported KDF iteration count.');
      }
      aesKey = await derivePassphraseKey(credentials.passphrase, salt, iterations);
    }

    const baseNonce = await read(NONCE_LEN);
    const encMetaLen = readU32be(await read(4));
    if (encMetaLen < 16 || encMetaLen > 1024 * 1024) {
      throw new Error('Corrupted PQE1 metadata length.');
    }
    const encMeta = await read(encMetaLen);

    let meta: FileMeta;
    try {
      const plainMeta = await crypto.subtle.decrypt(
        {
          name: 'AES-GCM',
          iv: chunkNonce(baseNonce, 0) as unknown as BufferSource,
          additionalData: textEnc.encode('PQE1-META') as unknown as BufferSource,
        },
        aesKey,
        encMeta as unknown as BufferSource,
      );
      meta = JSON.parse(textDec.decode(plainMeta)) as FileMeta;
    } catch {
      throw new Error('Decryption failed: wrong key/passphrase or corrupted file.');
    }

    const created = await createOutputSink(meta.size);
    sink = created.sink;
    usedOpfs = created.usedOpfs;

    let chunkIndex = 1;
    let sawFinal = false;

    while (await reader.hasMore()) {
      const chunkLen = readU32be(await read(4));
      if (chunkLen < 16 || chunkLen > CHUNK_SIZE + 64) {
        throw new Error('Corrupted or invalid PQE1 chunk length.');
      }
      const encChunk = await read(chunkLen);
      const more = await reader.hasMore();
      const isFinal = more ? 0 : 1;
      const aad = textEnc.encode(`PQE1-CHUNK:${chunkIndex}:${isFinal}`);

      try {
        const plainChunk = await crypto.subtle.decrypt(
          {
            name: 'AES-GCM',
            iv: chunkNonce(baseNonce, chunkIndex) as unknown as BufferSource,
            additionalData: aad as unknown as BufferSource,
          },
          aesKey,
          encChunk as unknown as BufferSource,
        );
        await sink.write(new Uint8Array(plainChunk));
      } catch {
        throw new Error('Authentication failed: file was tampered with or truncated.');
      }

      if (isFinal === 1) sawFinal = true;
      chunkIndex += 1;
      if (expectedEncryptedBytes && expectedEncryptedBytes > 0) {
        onProgress?.(Math.min(1, bytesConsumed / expectedEncryptedBytes));
      }
    }

    if (!sawFinal) {
      throw new Error('File truncated: missing authenticated final chunk.');
    }

    const finished = await sink.finish(meta.type || 'application/octet-stream');
    return {
      blob: finished.blob,
      meta,
      mode,
      sas,
      usedOpfs,
      cleanup: finished.cleanup,
    };
  } catch (err) {
    if (sink) await sink.abort();
    await reader.release();
    throw err;
  }
}

export async function decryptFile(
  encryptedBlob: Blob,
  credentials: { secretKey?: Uint8Array | string; passphrase?: string; rawKey?: Uint8Array | string },
  onProgress?: (fraction: number) => void,
): Promise<DecryptResult> {
  return decryptStream(encryptedBlob.stream(), credentials, encryptedBlob.size, onProgress);
}

export function unpackDecryptedFiles(result: DecryptResult): DecryptedEntry[] {
  const entries = result.meta.files;
  if (!entries || entries.length === 0) {
    return [
      {
        name: result.meta.name,
        type: result.meta.type || 'application/octet-stream',
        size: result.meta.size,
        blob: result.blob,
      },
    ];
  }

  let total = 0;
  for (const e of entries) total += e.size;
  if (total !== result.blob.size) {
    throw new Error('Corrupted multi-file bundle: size mismatch.');
  }

  const out: DecryptedEntry[] = [];
  let offset = 0;
  for (const e of entries) {
    const type = e.type || 'application/octet-stream';
    out.push({
      name: e.name,
      type,
      size: e.size,
      blob: result.blob.slice(offset, offset + e.size, type),
    });
    offset += e.size;
  }
  return out;
}
