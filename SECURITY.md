# Security Policy

## Cryptographic Design
- **Key Exchange (Hybrid Post-Quantum):** NIST FIPS 203 `ML-KEM-768` + `X25519` ECDH combined via `HKDF-SHA-256` with SHA-256 transcript binding (`src/lib/pqcrypto.ts`).
- **Bulk Encryption:** Native Web Crypto `AES-256-GCM` in 4 MiB chunks with per-chunk nonces and AAD binding chunk index + final-chunk flag (prevents reordering and truncation).
- **Encrypted Metadata:** Original filenames and MIME types are encrypted inside the `PQE1` header and never sent in plaintext to the signaling server or R2.
- **6-Digit Rendezvous Codes:** Never used as an encryption key; codes only point to the receiver's ephemeral post-quantum public key, expire after 5 minutes, and are rate-limited against enumeration.
- **Offline Local Encryptor (`/encrypt`):** Enforces `Content-Security-Policy: connect-src 'none'` at both HTTP header and HTML `<meta>` layers, with zero ads and zero external scripts.
- **Relay Storage:** Direct browser-to-R2 presigned URLs bind exact `Content-Length` into AWS SigV4; blobs are deleted immediately upon receiver acknowledgment or decline, with a 1-hour hard expiry fallback.
- **Large-File Streaming (OPFS):** Transfers up to 150 MiB are processed in RAM; transfers above 150 MiB (up to 2 GB) stream in 4 MiB chunks via browser-local Origin Private File System (OPFS) temporary storage that never leaves the device unencrypted and is automatically deleted on completion or next visit.

## Threat Model & Limitations
- **Web Trust Model:** As with any browser-delivered web app, users must trust the hosting origin to serve unmodified JavaScript matching this repository. For high-assurance local encryption, clone this repository, run `npm run build`, and open `/encrypt` offline.
- **MITM Verification:** Compare the 8-character SAS verification fingerprint displayed on both devices to verify that the signaling server did not substitute the receiver's public key.

## Reporting a Vulnerability
Please do **not** open a public GitHub issue for security vulnerabilities.

Instead, report vulnerabilities privately via GitHub Security Advisories (`Security → Advisories → New draft security advisory`) or email `info@pqdock.com` with:
1. Affected file(s) and steps to reproduce.
2. Impact assessment and suggested fix (if known).

We aim to acknowledge reports within 48 hours.
