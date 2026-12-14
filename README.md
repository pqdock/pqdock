# pqdock

Lightweight, zero-knowledge, post-quantum file transfer by 6-digit code (`215-345`) plus a 100% offline local post-quantum encryptor (`/encrypt`).

- **Zero logins, zero links to copy** — open on both devices, drop a file, type the 6-digit code, approve on the receiver.
- **Post-quantum end-to-end encryption** — Hybrid **ML-KEM-768 (NIST FIPS 203) + X25519 + HKDF-SHA-256 + AES-256-GCM** in 4 MiB authenticated chunks, with encrypted filenames, multi-file bundling (up to 50 files / 2 GB via hybrid RAM + OPFS streaming), and an 8-character SAS verification fingerprint.
- **Zero-knowledge ephemeral relay** — encrypted blobs upload directly from browser to private Cloudflare R2 (`$0` egress) via `Content-Length`-signed SigV4 URLs and are deleted immediately on delivery/decline (1-hour hard TTL).
- **Offline Local Encryptor (`/encrypt`)** — Passphrase (`PBKDF2-HMAC-SHA-256` → `AES-256-GCM`) and Hybrid Keypair (`.pqpub` / `.pqkey`) encryption running strictly in browser memory under `Content-Security-Policy: connect-src 'none'`.
- **Tiny & auditable** — vanilla TypeScript + Vite + Cloudflare Worker/Durable Object; only 3 runtime dependencies (`@noble/post-quantum`, `@noble/curves`, `uqr`).

## Files to Audit
- `src/lib/pqcrypto.ts` — `PQE1` binary format, Hybrid ML-KEM-768 + X25519 key encapsulation, chunked AES-256-GCM, and decryption verification.
- `worker/src/index.ts` — API router, Turnstile verification, strict `/encrypt` CSP header, and edge geo-language hint.
- `worker/src/hub.ts` — `TransferHub` Durable Object (ephemeral codes, rate limits, brute-force locks, daily upload cap, R2 cleanup).
- `worker/src/sigv4.ts` — Zero-dependency AWS SigV4 presigner binding exact `Content-Length`.
- `worker/src/identity.ts` — HMAC-signed `HttpOnly` pseudonymous device handle cookie.

## Local Development
```bash
npm install
npm test
npm run dev
```
Open `http://localhost:5173` in two browser tabs to test a complete end-to-end encrypted transfer (Wrangler simulates Workers, Durable Objects, and R2 locally with zero cloud setup).

## Deploy to Cloudflare (Free Tier)
1. Authenticate and create the ephemeral R2 bucket:
   ```bash
   npx wrangler login
   npx wrangler r2 bucket create pqdock-ephemeral
   ```
2. In the Cloudflare R2 dashboard for `pqdock-ephemeral`:
   - Add a **1-hour Object Lifecycle Expiration rule**.
   - Add a **CORS rule** allowing `PUT` and `GET` from `https://pqdock.com`.
3. Create an R2 API Token (Object Read & Write on `pqdock-ephemeral`) and set Worker secrets:
   ```bash
   npx wrangler secret put SESSION_SECRET
   npx wrangler secret put R2_ACCOUNT_ID
   npx wrangler secret put R2_ACCESS_KEY_ID
   npx wrangler secret put R2_SECRET_ACCESS_KEY
   npx wrangler secret put TURNSTILE_SECRET_KEY
   ```
4. Update `wrangler.toml`:
   - Set `DEV_BLOB_PROXY = "false"`
   - Optional: set `TURNSTILE_SITE_KEY`, `ADSENSE_CLIENT`, `ADSENSE_SLOT`
5. Deploy:
   ```bash
   npm run deploy
   ```

## Security & License
See [SECURITY.md](./SECURITY.md) for the threat model and vulnerability disclosure policy.

Licensed under the [GNU Affero General Public License v3.0 (AGPL-3.0)](./LICENSE). The `pqdock` name and logo artwork in `public/logo/` are excluded from the code license (all rights reserved).
