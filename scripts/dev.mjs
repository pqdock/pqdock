import { spawn } from 'node:child_process';

const worker = spawn(
  process.execPath,
  ['./node_modules/wrangler/bin/wrangler.js', 'dev', '--port', '8787', '--local', '--ip', '127.0.0.1'],
  { stdio: 'inherit', env: { ...process.env, WRANGLER_SEND_METRICS: 'false' } },
);

async function waitForWorker() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch('http://127.0.0.1:8787/api/config');
      if (res.ok) return;
    } catch {
      // still booting
    }
    await new Promise((r) => setTimeout(r, 400));
  }
}

await waitForWorker();

const vite = spawn(
  process.execPath,
  ['./node_modules/vite/bin/vite.js', '--port', '5173'],
  { stdio: 'inherit' },
);

function shutdown() {
  worker.kill();
  vite.kill();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
worker.on('exit', () => { vite.kill(); process.exit(0); });
vite.on('exit', () => { worker.kill(); process.exit(0); });
