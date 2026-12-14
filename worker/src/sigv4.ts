// Zero-dependency AWS Signature V4 presigner for Cloudflare R2.
// Binds exact Content-Length on PUT so R2 rejects oversized or mismatched payloads.

const enc = new TextEncoder();

function toHex(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out;
}

async function sha256Hex(data: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', enc.encode(data));
  return toHex(digest);
}

async function hmacRaw(key: Uint8Array | ArrayBuffer, data: string): Promise<ArrayBuffer> {
  const rawKey = key instanceof ArrayBuffer ? new Uint8Array(key) : key;
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    rawKey as unknown as BufferSource,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  return crypto.subtle.sign('HMAC', cryptoKey, enc.encode(data));
}

function encodeRfc3986(str: string): string {
  return encodeURIComponent(str).replace(
    /[!'()*]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

export interface R2SigV4Config {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucketName: string;
}

export interface PresignOptions {
  method: 'PUT' | 'GET';
  objectKey: string;
  expiresSeconds: number;
  contentLength?: number;
}

export async function presignR2Url(
  cfg: R2SigV4Config,
  opts: PresignOptions,
): Promise<string> {
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const region = 'auto';
  const service = 's3';
  const host = `${cfg.accountId}.r2.cloudflarestorage.com`;
  const canonicalUri = `/${encodeRfc3986(cfg.bucketName)}/${opts.objectKey
    .split('/')
    .map(encodeRfc3986)
    .join('/')}`;

  const signedHeadersList: Array<[string, string]> = [];
  if (opts.method === 'PUT' && typeof opts.contentLength === 'number') {
    signedHeadersList.push(['content-length', String(opts.contentLength)]);
  }
  signedHeadersList.push(['host', host]);
  signedHeadersList.sort((a, b) => a[0].localeCompare(b[0]));

  const canonicalHeaders = signedHeadersList.map(([k, v]) => `${k}:${v}\n`).join('');
  const signedHeaders = signedHeadersList.map(([k]) => k).join(';');
  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;

  const queryParams: Array<[string, string]> = [
    ['X-Amz-Algorithm', 'AWS4-HMAC-SHA256'],
    ['X-Amz-Credential', `${cfg.accessKeyId}/${credentialScope}`],
    ['X-Amz-Date', amzDate],
    ['X-Amz-Expires', String(opts.expiresSeconds)],
    ['X-Amz-SignedHeaders', signedHeaders],
  ];
  queryParams.sort((a, b) => a[0].localeCompare(b[0]));

  const canonicalQuery = queryParams
    .map(([k, v]) => `${encodeRfc3986(k)}=${encodeRfc3986(v)}`)
    .join('&');

  const canonicalRequest = [
    opts.method,
    canonicalUri,
    canonicalQuery,
    canonicalHeaders,
    signedHeaders,
    'UNSIGNED-PAYLOAD',
  ].join('\n');

  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    await sha256Hex(canonicalRequest),
  ].join('\n');

  const kDate = await hmacRaw(enc.encode(`AWS4${cfg.secretAccessKey}`), dateStamp);
  const kRegion = await hmacRaw(kDate, region);
  const kService = await hmacRaw(kRegion, service);
  const kSigning = await hmacRaw(kService, 'aws4_request');
  const signature = toHex(await hmacRaw(kSigning, stringToSign));

  return `https://${host}${canonicalUri}?${canonicalQuery}&X-Amz-Signature=${signature}`;
}

export async function signDevBlobToken(
  secret: string,
  method: 'PUT' | 'GET',
  key: string,
  len: number,
  exp: number,
): Promise<string> {
  const mac = await hmacRaw(enc.encode(secret), `${method}:${key}:${len}:${exp}`);
  return toHex(mac).slice(0, 32);
}
