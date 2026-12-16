export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB'];
  let v = bytes / 1024;
  let u = 0;
  while (v >= 1024 && u < units.length - 1) {
    v /= 1024;
    u += 1;
  }
  return `${v.toFixed(v >= 10 ? 1 : 2)} ${units[u]}`;
}

export function formatMbps(bytesPerSec: number): string {
  const mbps = (bytesPerSec * 8) / 1_000_000;
  if (mbps >= 1) return `${mbps.toFixed(mbps >= 100 ? 0 : 1)} Mbps`;
  return `${Math.max(1, Math.round(mbps * 1000))} Kbps`;
}

export function formatCode(digits: string): string {
  const clean = digits.replace(/\D/g, '').slice(0, 6);
  if (clean.length <= 3) return clean;
  return `${clean.slice(0, 3)}-${clean.slice(3)}`;
}

export function normalizeCode(input: string): string {
  return input.replace(/\D/g, '').slice(0, 6);
}

export function formatCountdown(expiresAt: number): string {
  const diff = Math.max(0, Math.floor((expiresAt - Date.now()) / 1000));
  const m = Math.floor(diff / 60);
  const s = diff % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function triggerDownload(blob: Blob, filename: string): void {
  const safeName = filename.replace(/[\\/:*?"<>|\x00-\x1f]/g, '_') || 'download';
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = safeName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
