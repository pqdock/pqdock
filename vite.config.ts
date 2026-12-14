import { defineConfig, type Plugin } from 'vite';
import { resolve } from 'node:path';

const CLEAN_ROUTES = new Set(['/encrypt', '/how-it-works', '/post-quantum', '/faq', '/privacy']);

function cleanRoutesPlugin(): Plugin {
  return {
    name: 'pqdock-clean-routes',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const urlPath = (req.url || '').split('?')[0];
        if (CLEAN_ROUTES.has(urlPath)) {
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

export default defineConfig({
  root: '.',
  publicDir: 'public',
  plugins: [cleanRoutesPlugin(), offlineEncryptCspPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
    minify: 'esbuild',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        encrypt: resolve(__dirname, 'encrypt.html'),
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
