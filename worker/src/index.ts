import { EmailMessage } from 'cloudflare:email';
import { buildIdentityCookie, generateHandle, getOrCreateIdentity } from './identity';
import { parseLocalizedRoute, rewriteLocalizedHtml } from './seo';
import { presignR2Url, signDevBlobToken, type R2SigV4Config } from './sigv4';
export { TransferHub } from './hub';

export interface Env {
  ASSETS: Fetcher;
  BUCKET: R2Bucket;
  HUB: DurableObjectNamespace;
  MAILER?: SendEmail;
  CONTACT_EMAIL?: string;
  SESSION_SECRET?: string;
  TURNSTILE_SECRET_KEY?: string;
  TURNSTILE_SITE_KEY?: string;
  ADSENSE_CLIENT?: string;
  ADSENSE_SLOT?: string;
  R2_ACCOUNT_ID?: string;
  R2_ACCESS_KEY_ID?: string;
  R2_SECRET_ACCESS_KEY?: string;
  R2_BUCKET_NAME?: string;
  DEV_BLOB_PROXY?: string;
  MAX_FILE_BYTES: string;
  CODE_TTL_SECONDS: string;
  DAILY_UPLOAD_CAP: string;
}

const ENCRYPT_PAGE_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data: blob:",
  "connect-src 'none'",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
].join('; ');

function json(data: unknown, status = 200, extraHeaders?: HeadersInit): Response {
  const headers = new Headers(extraHeaders);
  headers.set('Content-Type', 'application/json');
  headers.set('Cache-Control', 'no-store');
  return new Response(JSON.stringify(data), { status, headers });
}

function getSecret(env: Env): string {
  return env.SESSION_SECRET || 'pqdock-dev-only-secret-change-in-prod';
}

function getR2SigV4Config(env: Env): R2SigV4Config | null {
  if (env.R2_ACCOUNT_ID && env.R2_ACCESS_KEY_ID && env.R2_SECRET_ACCESS_KEY) {
    return {
      accountId: env.R2_ACCOUNT_ID,
      accessKeyId: env.R2_ACCESS_KEY_ID,
      secretAccessKey: env.R2_SECRET_ACCESS_KEY,
      bucketName: env.R2_BUCKET_NAME || 'pqdock-ephemeral',
    };
  }
  return null;
}

function clientIp(request: Request): string {
  return (
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0].trim() ||
    '127.0.0.1'
  );
}

async function verifyTurnstile(
  env: Env,
  token: string,
  ip: string,
): Promise<boolean> {
  // Enforce automatically whenever TURNSTILE_SECRET_KEY is configured in production.
  if (!env.TURNSTILE_SECRET_KEY) return true;
  if (!token) return false;
  const form = new URLSearchParams();
  form.set('secret', env.TURNSTILE_SECRET_KEY);
  form.set('response', token);
  form.set('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: form,
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

function getHubStub(env: Env): DurableObjectStub {
  const id = env.HUB.idFromName('global-hub-v1');
  return env.HUB.get(id);
}

async function callHub(
  env: Env,
  path: string,
  ip: string,
  payload: Record<string, unknown>,
): Promise<Response> {
  return getHubStub(env).fetch(`https://hub.internal${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Client-IP': ip,
    },
    body: JSON.stringify(payload),
  });
}

async function createBlobUrl(
  env: Env,
  method: 'PUT' | 'GET',
  objectKey: string,
  contentLength: number,
  expiresSeconds = 120,
): Promise<string> {
  const r2Cfg = getR2SigV4Config(env);
  if (r2Cfg) {
    return presignR2Url(r2Cfg, {
      method,
      objectKey,
      expiresSeconds,
      contentLength: method === 'PUT' ? contentLength : undefined,
    });
  }
  if (env.DEV_BLOB_PROXY !== 'true') {
    throw new Error('R2 presign credentials are not configured.');
  }
  const exp = Math.floor(Date.now() / 1000) + expiresSeconds;
  const sig = await signDevBlobToken(getSecret(env), method, objectKey, contentLength, exp);
  // Relative path works seamlessly across both direct Wrangler (:8787) and Vite proxy (:5173).
  return `/api/dev-blob/${encodeURIComponent(objectKey)}?len=${contentLength}&exp=${exp}&sig=${sig}`;
}

async function handleDevBlob(request: Request, env: Env, url: URL): Promise<Response> {
  if (env.DEV_BLOB_PROXY !== 'true' || getR2SigV4Config(env)) {
    return json({ error: 'Not enabled' }, 404);
  }
  const method = request.method === 'PUT' ? 'PUT' : request.method === 'GET' ? 'GET' : null;
  if (!method) return json({ error: 'Method not allowed' }, 405);

  const objectKey = decodeURIComponent(url.pathname.slice('/api/dev-blob/'.length));
  const len = Number(url.searchParams.get('len') || '0');
  const exp = Number(url.searchParams.get('exp') || '0');
  const sig = url.searchParams.get('sig') || '';

  if (Math.floor(Date.now() / 1000) > exp) {
    return json({ error: 'Signed blob URL expired.' }, 403);
  }
  const expected = await signDevBlobToken(getSecret(env), method, objectKey, len, exp);
  if (sig !== expected) {
    return json({ error: 'Invalid blob signature.' }, 403);
  }

  if (method === 'PUT') {
    const buf = await request.arrayBuffer();
    if (buf.byteLength !== len) {
      return json({ error: 'Payload length does not match signed Content-Length.' }, 400);
    }
    await env.BUCKET.put(objectKey, buf, {
      httpMetadata: { contentType: 'application/octet-stream' },
    });
    return new Response(null, { status: 200 });
  }

  const obj = await env.BUCKET.get(objectKey);
  if (!obj) return json({ error: 'Blob not found or already deleted.' }, 404);
  return new Response(obj.body, {
    status: 200,
    headers: {
      'Content-Type': 'application/octet-stream',
      'Cache-Control': 'no-store',
    },
  });
}

async function handleApi(request: Request, env: Env, url: URL): Promise<Response> {
  const secret = getSecret(env);
  const ip = clientIp(request);

  if (url.pathname === '/api/config' && request.method === 'GET') {
    const { handle, setCookie } = await getOrCreateIdentity(request, secret);
    const headers: HeadersInit = setCookie ? { 'Set-Cookie': setCookie } : {};
    return json(
      {
        handle,
        maxFileBytes: Number(env.MAX_FILE_BYTES || '2147483648'),
        codeTtlSeconds: Number(env.CODE_TTL_SECONDS || '300'),
        turnstileSiteKey: env.TURNSTILE_SITE_KEY || '',
        adsenseClient: env.ADSENSE_CLIENT || '',
        adsenseSlot: env.ADSENSE_SLOT || '',
      },
      200,
      headers,
    );
  }

  if (url.pathname === '/api/identity' && request.method === 'GET') {
    const { handle, setCookie } = await getOrCreateIdentity(request, secret);
    const headers: HeadersInit = setCookie ? { 'Set-Cookie': setCookie } : {};
    return json({ handle }, 200, headers);
  }

  if (request.method === 'POST') {
    const origin = request.headers.get('Origin');
    if (origin && origin !== url.origin) {
      return json({ error: 'Cross-origin request blocked.' }, 403);
    }
  }

  if (url.pathname === '/api/identity/refresh' && request.method === 'POST') {
    const handle = generateHandle();
    const setCookie = await buildIdentityCookie(request, handle, secret);
    return json({ handle }, 200, { 'Set-Cookie': setCookie });
  }

  if (url.pathname === '/api/receive/ws' && request.method === 'GET') {
    const wsUrl = new URL('https://hub.internal/ws');
    wsUrl.search = url.search;
    return getHubStub(env).fetch(wsUrl.toString(), {
      headers: request.headers,
    });
  }

  if (url.pathname === '/api/link/info' && request.method === 'GET') {
    const transferId = (url.searchParams.get('id') || '').trim();
    if (!/^[0-9a-f]{32}$/.test(transferId)) {
      return json({ error: 'Invalid transfer link.' }, 400);
    }
    const metaRes = await callHub(env, '/get-link', ip, { transferId });
    const meta = (await metaRes.json()) as {
      transferId?: string;
      objectKey?: string;
      senderName?: string;
      size?: number;
      fileCount?: number;
      expiresAt?: number;
      error?: string;
    };
    if (!metaRes.ok || !meta.objectKey || !meta.size) {
      return json(meta, metaRes.status);
    }
    const downloadUrl = await createBlobUrl(env, 'GET', meta.objectKey, meta.size, 3600);
    return json({
      transferId: meta.transferId,
      senderName: meta.senderName,
      size: meta.size,
      fileCount: meta.fileCount || 1,
      expiresAt: meta.expiresAt,
      downloadUrl,
    });
  }

  if (url.pathname.startsWith('/api/dev-blob/')) {
    return handleDevBlob(request, env, url);
  }

  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;

  if (url.pathname === '/api/receive/register') {
    const ok = await verifyTurnstile(env, String(body.turnstileToken || ''), ip);
    if (!ok) return json({ error: 'Bot verification failed. Please retry.' }, 403);

    const { handle, setCookie } = await getOrCreateIdentity(request, secret);
    const hubRes = await callHub(env, '/register', ip, {
      pubKey: body.pubKey,
      receiverName: handle,
      previousCode: body.previousCode,
      previousToken: body.previousToken,
    });
    const out = await hubRes.json();
    const headers: HeadersInit = setCookie ? { 'Set-Cookie': setCookie } : {};
    return json(out, hubRes.status, headers);
  }

  if (url.pathname === '/api/send/lookup') {
    const hubRes = await callHub(env, '/lookup', ip, { code: body.code });
    return json(await hubRes.json(), hubRes.status);
  }

  if (url.pathname === '/api/send/init') {
    const ok = await verifyTurnstile(env, String(body.turnstileToken || ''), ip);
    if (!ok) return json({ error: 'Bot verification failed. Please retry.' }, 403);

    const { handle, setCookie } = await getOrCreateIdentity(request, secret);
    const size = Number(body.size || 0);
    const hubRes = await callHub(env, '/init-transfer', ip, {
      code: body.code,
      size,
      fileCount: body.fileCount,
      senderName: handle,
    });
    const hubData = (await hubRes.json()) as {
      transferId?: string;
      objectKey?: string;
      error?: string;
    };
    if (!hubRes.ok || !hubData.transferId || !hubData.objectKey) {
      return json(hubData, hubRes.status);
    }

    const uploadUrl = await createBlobUrl(env, 'PUT', hubData.objectKey, size, 3600);
    const headers: HeadersInit = setCookie ? { 'Set-Cookie': setCookie } : {};
    return json(
      { transferId: hubData.transferId, uploadUrl, expiresIn: 3600 },
      200,
      headers,
    );
  }

  if (url.pathname === '/api/send/complete') {
    const transferId = String(body.transferId || '');
    const sas = String(body.sas || '');
    const metaRes = await callHub(env, '/get-transfer', ip, { transferId });
    const meta = (await metaRes.json()) as {
      objectKey?: string;
      size?: number;
      error?: string;
    };
    if (!metaRes.ok || !meta.objectKey || !meta.size) {
      return json(meta, metaRes.status);
    }

    const downloadUrl = await createBlobUrl(env, 'GET', meta.objectKey, meta.size, 3600);
    const doneRes = await callHub(env, '/complete-transfer', ip, {
      transferId,
      sas,
      downloadUrl,
    });
    return json(await doneRes.json(), doneRes.status);
  }

  if (url.pathname === '/api/link/init') {
    const ok = await verifyTurnstile(env, String(body.turnstileToken || ''), ip);
    if (!ok) return json({ error: 'Bot verification failed. Please retry.' }, 403);

    const { handle, setCookie } = await getOrCreateIdentity(request, secret);
    const size = Number(body.size || 0);
    const hubRes = await callHub(env, '/init-link', ip, {
      size,
      fileCount: body.fileCount,
      senderName: handle,
    });
    const hubData = (await hubRes.json()) as {
      transferId?: string;
      objectKey?: string;
      error?: string;
    };
    if (!hubRes.ok || !hubData.transferId || !hubData.objectKey) {
      return json(hubData, hubRes.status);
    }
    const uploadUrl = await createBlobUrl(env, 'PUT', hubData.objectKey, size, 3600);
    const headers: HeadersInit = setCookie ? { 'Set-Cookie': setCookie } : {};
    return json({ transferId: hubData.transferId, uploadUrl, expiresIn: 3600 }, 200, headers);
  }

  if (url.pathname === '/api/link/complete') {
    const transferId = String(body.transferId || '');
    const doneRes = await callHub(env, '/complete-link', ip, { transferId });
    return json(await doneRes.json(), doneRes.status);
  }

  if (url.pathname === '/api/transfer/ack') {
    const hubRes = await callHub(env, '/ack-transfer', ip, {
      transferId: body.transferId,
    });
    return json(await hubRes.json(), hubRes.status);
  }

  if (url.pathname === '/api/contact') {
    const ok = await verifyTurnstile(env, String(body.turnstileToken || ''), ip);
    if (!ok) return json({ error: 'Bot verification failed. Please retry.' }, 403);

    const limitRes = await callHub(env, '/contact-limit', ip, {});
    if (!limitRes.ok) {
      return json(await limitRes.json(), limitRes.status);
    }

    const kind = body.kind === 'solutions' ? 'solutions' : 'feedback';
    const cleanHeader = (v: unknown, max: number) =>
      String(v || '')
        .replace(/[\r\n]+/g, ' ')
        .trim()
        .slice(0, max);
    const cleanBody = (v: unknown, max: number) =>
      String(v || '')
        .replace(/\r\n/g, '\n')
        .trim()
        .slice(0, max);

    const name = cleanHeader(body.name, 120);
    const email = cleanHeader(body.email, 160);
    const company = cleanHeader(body.company, 120);
    const setupMode = cleanHeader(body.setupMode, 40);
    const teamSize = cleanHeader(body.teamSize, 40);
    const message = cleanBody(body.message, 4000);

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: 'Please enter a valid email address.' }, 400);
    }
    if (kind === 'solutions' && !email) {
      return json({ error: 'Work email is required so we can reply with pricing.' }, 400);
    }
    if (message.length < 5) {
      return json({ error: 'Please write a short message (at least 5 characters).' }, 400);
    }

    if (!env.MAILER || !env.CONTACT_EMAIL) {
      return json(
        { error: 'Direct email form is not configured yet. Please email info@pqdock.com directly.' },
        503,
      );
    }

    const subject =
      kind === 'solutions'
        ? `[pqdock Solutions] ${company || name || email}`
        : `[pqdock Feedback] ${email || 'Anonymous'}`;

    const lines =
      kind === 'solutions'
        ? [
            'New pqdock Solutions / Pricing Request',
            '--------------------------------------',
            `Name:       ${name || '—'}`,
            `Company:    ${company || '—'}`,
            `Email:      ${email}`,
            `Setup mode: ${setupMode === 'turkey-onsite' ? 'Face-to-face setup (Turkey)' : 'Online / remote setup'}`,
            `Team size:  ${teamSize || '—'}`,
            `Country IP: ${(request as Request & { cf?: { country?: string } }).cf?.country || 'unknown'}`,
            '',
            'Details:',
            message,
          ]
        : [
            'New pqdock Feedback',
            '-------------------',
            `From:       ${email || 'Anonymous'}`,
            `Country IP: ${(request as Request & { cf?: { country?: string } }).cf?.country || 'unknown'}`,
            '',
            'Message:',
            message,
          ];

    const fromAddr = 'info@pqdock.com';
    const toAddr = env.CONTACT_EMAIL.trim();
    const subjectBytes = new TextEncoder().encode(subject);
    let subjectBin = '';
    for (let i = 0; i < subjectBytes.length; i++) {
      subjectBin += String.fromCharCode(subjectBytes[i]);
    }
    const mimeHeaders = [
      `From: pqdock <${fromAddr}>`,
      `To: ${toAddr}`,
      ...(email ? [`Reply-To: ${email}`] : []),
      `Subject: =?UTF-8?B?${btoa(subjectBin)}?=`,
      `Date: ${new Date().toUTCString()}`,
      `Message-ID: <${crypto.randomUUID()}@pqdock.com>`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=utf-8',
    ];
    const rawMime = `${mimeHeaders.join('\r\n')}\r\n\r\n${lines.join('\r\n')}\r\n`;

    try {
      await env.MAILER.send(new EmailMessage(fromAddr, toAddr, rawMime));
      return json({ ok: true });
    } catch (err) {
      console.error('MAILER.send failed:', err);
      return json(
        { error: 'Could not deliver message right now. Please email info@pqdock.com directly.' },
        502,
      );
    }
  }

  return json({ error: 'Not found' }, 404);
}

function countryToLang(country?: string): string {
  switch ((country || '').toUpperCase()) {
    case 'TR':
      return 'tr';
    case 'DE':
    case 'AT':
    case 'LI':
      return 'de';
    case 'FR':
    case 'MC':
      return 'fr';
    default:
      return '';
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      return handleApi(request, env, url);
    }

    const { routeLang, basePath } = parseLocalizedRoute(url.pathname);
    let assetReq = request;
    if (routeLang || basePath === '/guides') {
      const rewritten = new URL(url.toString());
      rewritten.pathname = basePath === '/guides' ? '/guides/' : basePath;
      assetReq = new Request(rewritten.toString(), request);
    }

    const res = await env.ASSETS.fetch(assetReq);
    const headers = new Headers(res.headers);
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    headers.set('X-Frame-Options', 'DENY');

    // Enforce zero-network CSP on the offline local encryption page.
    if (basePath === '/encrypt') {
      headers.set('Content-Security-Policy', ENCRYPT_PAGE_CSP);
    }

    const cfCountry = (request as Request & { cf?: { country?: string } }).cf?.country;
    const geoLang = countryToLang(cfCountry);
    const ct = headers.get('Content-Type') || '';

    if (ct.includes('text/html')) {
      const html = rewriteLocalizedHtml(await res.text(), basePath, routeLang, geoLang);
      headers.delete('Content-Length');
      return new Response(html, {
        status: res.status,
        statusText: res.statusText,
        headers,
      });
    }

    return new Response(res.body, {
      status: res.status,
      statusText: res.statusText,
      headers,
    });
  },
};
