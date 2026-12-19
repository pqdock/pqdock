import { describe, expect, it } from 'vitest';
import {
  decryptFile,
  decryptStream,
  encryptHybrid,
  encryptLink,
  encryptPassphrase,
  formatArmoredKey,
  generateHybridKeyPair,
  inspectEncryptedMode,
  unpackDecryptedFiles,
} from '../src/lib/pqcrypto';
import { buildIdentityCookie, generateHandle, readVerifiedHandle } from '../worker/src/identity';
import { presignR2Url } from '../worker/src/sigv4';

describe('PQE1 post-quantum cryptography', () => {
  it('roundtrips Hybrid ML-KEM-768 + X25519 + AES-256-GCM with matching SAS and encrypted metadata', async () => {
    const kp = generateHybridKeyPair();
    const payload = new TextEncoder().encode('Confidential post-quantum transfer payload!');
    const plainBlob = new Blob([payload], { type: 'text/plain' });

    const encrypted = await encryptHybrid(
      plainBlob,
      { name: 'secret-notes.txt', type: 'text/plain', size: payload.byteLength },
      formatArmoredKey('PUBLIC', kp.publicKeyB64),
    );

    const encBytes = new Uint8Array(await encrypted.blob.arrayBuffer());
    expect(inspectEncryptedMode(encBytes)).toBe('hybrid');
    // Verify plaintext filename does not appear anywhere in ciphertext
    expect(new TextDecoder('latin1').decode(encBytes)).not.toContain('secret-notes.txt');

    const decrypted = await decryptFile(encrypted.blob, {
      secretKey: formatArmoredKey('PRIVATE', kp.secretKeyB64),
    });

    expect(decrypted.mode).toBe('hybrid');
    expect(decrypted.sas).toBe(encrypted.sas);
    expect(decrypted.meta.name).toBe('secret-notes.txt');
    expect(decrypted.meta.size).toBe(payload.byteLength);
    expect(new Uint8Array(await decrypted.blob.arrayBuffer())).toEqual(payload);
  });

  it('rejects wrong private key and tampered ciphertext', async () => {
    const kp1 = generateHybridKeyPair();
    const kp2 = generateHybridKeyPair();
    const plainBlob = new Blob([new Uint8Array([1, 2, 3, 4, 5])]);

    const encrypted = await encryptHybrid(
      plainBlob,
      { name: 'a.bin', type: 'application/octet-stream', size: 5 },
      kp1.publicKeyB64,
    );

    await expect(
      decryptFile(encrypted.blob, { secretKey: kp2.secretKey }),
    ).rejects.toThrow();

    // Tamper with last byte of ciphertext
    const bytes = new Uint8Array(await encrypted.blob.arrayBuffer());
    bytes[bytes.length - 1] ^= 0xff;
    await expect(
      decryptFile(new Blob([bytes]), { secretKey: kp1.secretKey }),
    ).rejects.toThrow();
  });

  it('roundtrips empty 0-byte files and passphrase mode', async () => {
    const empty = new Blob([]);
    const enc = await encryptPassphrase(
      empty,
      { name: 'empty.txt', type: 'text/plain', size: 0 },
      'correct-horse-battery-staple',
    );
    const dec = await decryptFile(enc.blob, {
      passphrase: 'correct-horse-battery-staple',
    });
    expect(dec.mode).toBe('passphrase');
    expect(dec.meta.name).toBe('empty.txt');
    expect(dec.blob.size).toBe(0);

    await expect(
      decryptFile(enc.blob, { passphrase: 'wrong-passphrase' }),
    ).rejects.toThrow();
  });

  it('packs 4 files into 1 PQE1 blob and unpacks back into 4 separate original files', async () => {
    const kp = generateHybridKeyPair();
    const parts = [
      { name: 'one.txt', type: 'text/plain', data: new TextEncoder().encode('alpha') },
      { name: 'two.bin', type: 'application/octet-stream', data: new Uint8Array([0, 1, 2, 255]) },
      { name: 'empty.log', type: 'text/plain', data: new Uint8Array(0) },
      { name: 'four.json', type: 'application/json', data: new TextEncoder().encode('{"ok":true}') },
    ];
    const combined = new Blob(parts.map((p) => p.data));
    const totalSize = parts.reduce((acc, p) => acc + p.data.byteLength, 0);

    const encrypted = await encryptHybrid(
      combined,
      {
        name: '4 files',
        type: 'application/x-pqdock-bundle',
        size: totalSize,
        files: parts.map((p) => ({ name: p.name, type: p.type, size: p.data.byteLength })),
      },
      kp.publicKeyB64,
    );

    const decrypted = await decryptFile(encrypted.blob, { secretKey: kp.secretKey });
    const unpacked = unpackDecryptedFiles(decrypted);

    expect(unpacked).toHaveLength(4);
    for (let i = 0; i < parts.length; i++) {
      expect(unpacked[i].name).toBe(parts[i].name);
      expect(unpacked[i].type).toBe(parts[i].type);
      expect(unpacked[i].size).toBe(parts[i].data.byteLength);
      expect(new Uint8Array(await unpacked[i].blob.arrayBuffer())).toEqual(parts[i].data);
    }
  });

  it('streams decryptStream() across arbitrary fragmented network chunks and rejects truncation', async () => {
    const kp = generateHybridKeyPair();
    // 5 MiB payload spans 2 encrypted 4 MiB chunks
    const size = 5 * 1024 * 1024 + 123;
    const payload = new Uint8Array(size);
    for (let i = 0; i < size; i++) payload[i] = (i * 31) & 0xff;

    const encrypted = await encryptHybrid(
      new Blob([payload]),
      { name: 'stream.bin', type: 'application/octet-stream', size },
      kp.publicKeyB64,
    );
    const encBytes = new Uint8Array(await encrypted.blob.arrayBuffer());

    // Fragment into irregular 65537-byte chunks to exercise ByteStreamReader boundaries
    const makeStream = (bytes: Uint8Array, step: number) =>
      new ReadableStream<Uint8Array>({
        start(controller) {
          for (let off = 0; off < bytes.byteLength; off += step) {
            controller.enqueue(bytes.subarray(off, Math.min(bytes.byteLength, off + step)));
          }
          controller.close();
        },
      });

    let lastProgress = 0;
    const decrypted = await decryptStream(
      makeStream(encBytes, 65537),
      { secretKey: kp.secretKey },
      encBytes.byteLength,
      (f) => {
        lastProgress = f;
      },
    );

    expect(decrypted.sas).toBe(encrypted.sas);
    expect(decrypted.meta.name).toBe('stream.bin');
    expect(decrypted.blob.size).toBe(size);
    expect(lastProgress).toBeGreaterThan(0.9);
    const outBytes = new Uint8Array(await decrypted.blob.arrayBuffer());
    expect(outBytes.byteLength).toBe(payload.byteLength);
    let mismatch = -1;
    for (let i = 0; i < outBytes.byteLength; i++) {
      if (outBytes[i] !== payload[i]) {
        mismatch = i;
        break;
      }
    }
    expect(mismatch).toBe(-1);

    // Truncated stream (missing second chunk) must fail final-chunk AAD check
    const truncated = encBytes.subarray(0, encBytes.byteLength - 100);
    await expect(
      decryptStream(makeStream(truncated, 65537), { secretKey: kp.secretKey }),
    ).rejects.toThrow();
  });

  it('roundtrips zero-knowledge one-time link mode (PQE1 Mode 0x03) and rejects wrong key', async () => {
    const payload = new TextEncoder().encode('Zero-knowledge link-shared file contents');
    const enc = await encryptLink(
      new Blob([payload]),
      { name: 'link-file.txt', type: 'text/plain', size: payload.byteLength },
    );
    expect(enc.keyB64Url).toBeDefined();
    expect(enc.keyB64Url!.length).toBe(43);

    const encBytes = new Uint8Array(await enc.blob.arrayBuffer());
    expect(inspectEncryptedMode(encBytes)).toBe('link');
    expect(new TextDecoder('latin1').decode(encBytes)).not.toContain('link-file.txt');

    const dec = await decryptFile(enc.blob, { rawKey: enc.keyB64Url });
    expect(dec.mode).toBe('link');
    expect(dec.meta.name).toBe('link-file.txt');
    expect(new Uint8Array(await dec.blob.arrayBuffer())).toEqual(payload);

    // Wrong 256-bit key must fail decryption
    const wrongKey = 'A'.repeat(43);
    await expect(decryptFile(enc.blob, { rawKey: wrongKey })).rejects.toThrow();
  });
});

describe('Worker identity cookies & R2 SigV4', () => {
  it('signs and verifies device identity cookies and rejects tampering', async () => {
    const secret = 'test-secret-key';
    const handle = generateHandle();
    expect(handle).toMatch(/^[a-z]{3,10}-\d{4}$/);

    const req = new Request('https://pqdock.example/api/identity');
    const cookieHeader = await buildIdentityCookie(req, handle, secret);
    expect(cookieHeader).toContain('HttpOnly');
    expect(cookieHeader).toContain('Secure');

    const cookiePair = cookieHeader.split(';')[0];
    const verified = await readVerifiedHandle(
      new Request('https://pqdock.example/api/identity', {
        headers: { Cookie: cookiePair },
      }),
      secret,
    );
    expect(verified).toBe(handle);

    // Tampered handle must fail verification
    const forged = cookiePair.replace(handle, 'admin-0000');
    const bad = await readVerifiedHandle(
      new Request('https://pqdock.example/api/identity', {
        headers: { Cookie: forged },
      }),
      secret,
    );
    expect(bad).toBeNull();
  });

  it('presigns R2 PUT URL with content-length bound into SignedHeaders', async () => {
    const url = await presignR2Url(
      {
        accountId: '0123456789abcdef',
        accessKeyId: 'AKIA_TEST_KEY',
        secretAccessKey: 'SECRET_TEST_KEY',
        bucketName: 'pqdock-ephemeral',
      },
      {
        method: 'PUT',
        objectKey: 'ephemeral/abc123.pqe',
        expiresSeconds: 120,
        contentLength: 1048576,
      },
    );
    const parsed = new URL(url);
    expect(parsed.host).toBe('0123456789abcdef.r2.cloudflarestorage.com');
    expect(parsed.searchParams.get('X-Amz-SignedHeaders')).toBe('content-length;host');
    expect(parsed.searchParams.get('X-Amz-Expires')).toBe('120');
    expect(parsed.searchParams.get('X-Amz-Signature')).toMatch(/^[0-9a-f]{64}$/);
  });
});
