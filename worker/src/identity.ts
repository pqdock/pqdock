const WORDS = [
  'amber', 'anchor', 'atlas', 'badger', 'basalt', 'beacon', 'birch', 'bison',
  'cedar', 'cipher', 'cobalt', 'comet', 'copper', 'coral', 'crow', 'delta',
  'drift', 'dune', 'echo', 'ember', 'falcon', 'fern', 'flint', 'fox',
  'frost', 'granite', 'harbor', 'hawk', 'hazel', 'heron', 'indigo', 'ivory',
  'jackal', 'jasper', 'joker', 'juniper', 'kestrel', 'larch', 'linen', 'lynx',
  'maple', 'marble', 'marten', 'mesa', 'moss', 'nickel', 'nova', 'ochre',
  'olive', 'onyx', 'osprey', 'otter', 'pebble', 'pine', 'plover', 'quartz',
  'raven', 'ridge', 'river', 'sable', 'sage', 'slate', 'spruce', 'swift',
];

const COOKIE_NAME = 'pqdock_id';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days
const HANDLE_RE = /^[a-z]{3,10}-\d{4}$/;

function randomUint32(): number {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0];
}

export function generateHandle(): string {
  const word = WORDS[randomUint32() % WORDS.length];
  const num = 1000 + (randomUint32() % 9000);
  return `${word}-${num}`;
}

async function hmacSign(secret: string, value: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(value));
  const bytes = new Uint8Array(sig);
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out.slice(0, 32);
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function parseCookie(header: string | null, name: string): string | null {
  if (!header) return null;
  const parts = header.split(';');
  for (const part of parts) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    if (k === name) return decodeURIComponent(part.slice(idx + 1).trim());
  }
  return null;
}

export async function readVerifiedHandle(
  request: Request,
  secret: string,
): Promise<string | null> {
  const raw = parseCookie(request.headers.get('Cookie'), COOKIE_NAME);
  if (!raw) return null;
  const dot = raw.indexOf('.');
  if (dot === -1) return null;
  const handle = raw.slice(0, dot);
  const sig = raw.slice(dot + 1);
  if (!HANDLE_RE.test(handle)) return null;
  const expected = await hmacSign(secret, handle);
  return timingSafeEqual(sig, expected) ? handle : null;
}

export async function buildIdentityCookie(
  request: Request,
  handle: string,
  secret: string,
): Promise<string> {
  const sig = await hmacSign(secret, handle);
  const isHttps = new URL(request.url).protocol === 'https:';
  const attrs = [
    `${COOKIE_NAME}=${encodeURIComponent(`${handle}.${sig}`)}`,
    'Path=/',
    `Max-Age=${COOKIE_MAX_AGE}`,
    'HttpOnly',
    'SameSite=Lax',
  ];
  if (isHttps) attrs.push('Secure');
  return attrs.join('; ');
}

export async function getOrCreateIdentity(
  request: Request,
  secret: string,
): Promise<{ handle: string; setCookie: string | null }> {
  const existing = await readVerifiedHandle(request, secret);
  if (existing) return { handle: existing, setCookie: null };
  const handle = generateHandle();
  const setCookie = await buildIdentityCookie(request, handle, secret);
  return { handle, setCookie };
}
