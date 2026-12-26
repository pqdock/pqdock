import { defineConfig, type Plugin } from 'vite';
import { resolve } from 'node:path';

const GUIDE_SLUGS = [
  'safe-file-transfer-public-computers',
  'whatsapp-web-risks-shared-computers',
  'what-is-zero-knowledge-encryption',
  'post-quantum-cryptography-harvest-now-decrypt-later',
  'send-uncompressed-photos-design-files',
  'temporary-file-sharing-without-account',
  'client-side-vs-server-side-encryption',
  'instant-phone-to-pc-transfer-qr-code',
];

const CLEAN_ROUTES = new Set([
  '/encrypt',
  '/solutions',
  '/apps',
  '/feedback',
  '/how-it-works',
  '/post-quantum',
  '/faq',
  '/privacy',
  ...GUIDE_SLUGS.map((slug) => `/guides/${slug}`),
]);

function cleanRoutesPlugin(): Plugin {
  return {
    name: 'pqdock-clean-routes',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const urlPath = (req.url || '').split('?')[0];
        if (urlPath === '/guides' || urlPath === '/guides/') {
          req.url = '/guides/index.html';
        } else if (CLEAN_ROUTES.has(urlPath)) {
          req.url = `${urlPath}.html`;
        }
        next();
      });
    },
  };
}

function offlineEncryptCspPlugin(): Plugin {
  return {
    name: 'pqdock-encrypt-csp',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.filename.endsWith('encrypt.html')) return html;
        const csp =
          "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; connect-src 'none'; font-src 'self'; object-src 'none'; base-uri 'none'";
        return html.replace(
          '<meta name="viewport"',
          `<meta http-equiv="Content-Security-Policy" content="${csp}" />\n    <meta name="viewport"`,
        );
      },
    },
  };
}

function inlineCssPlugin(): Plugin {
  return {
    name: 'pqdock-inline-css',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        // Keep external stylesheet on /encrypt to preserve strict CSP style-src 'self'
        if (ctx.filename.endsWith('encrypt.html') || !ctx.bundle) return html;
        return html.replace(
          /<link\s+rel="stylesheet"[^>]*href="\/([^"]+\.css)"[^>]*>/g,
          (tag, fileName: string) => {
            const asset = ctx.bundle?.[fileName];
            if (asset && asset.type === 'asset' && typeof asset.source === 'string') {
              return `<style>${asset.source}</style>`;
            }
            return tag;
          },
        );
      },
    },
  };
}

export default defineConfig({
  root: '.',
  publicDir: 'public',
  plugins: [cleanRoutesPlugin(), offlineEncryptCspPlugin(), inlineCssPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
    minify: 'esbuild',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        encrypt: resolve(__dirname, 'encrypt.html'),
        guides: resolve(__dirname, 'guides/index.html'),
        ...Object.fromEntries(
          GUIDE_SLUGS.map((slug) => [`guides-${slug}`, resolve(__dirname, `guides/${slug}.html`)]),
        ),
        solutions: resolve(__dirname, 'solutions.html'),
        apps: resolve(__dirname, 'apps.html'),
        feedback: resolve(__dirname, 'feedback.html'),
        'how-it-works': resolve(__dirname, 'how-it-works.html'),
        'post-quantum': resolve(__dirname, 'post-quantum.html'),
        faq: resolve(__dirname, 'faq.html'),
        privacy: resolve(__dirname, 'privacy.html'),
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8787',
        changeOrigin: true,
        ws: true,
      },
    },
  },
});
