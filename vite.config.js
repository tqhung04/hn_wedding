import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import rsvp from './api/rsvp.js';
import attendance from './api/attendance.js';

function localApi() {
  function install(server) {
    server.middlewares.use((req, res, next) => {
      const url = new URL(req.url, 'http://localhost');
      const pathname = url.pathname;
      if (pathname === '/thamgia' || pathname === '/thamgia/') {
        req.url = '/thamgia/index.html' + url.search;
        return next();
      }
      const handler = pathname === '/api/rsvp' ? rsvp : pathname === '/api/attendance' ? attendance : null;
      if (!handler) return next();
      handler(req, res).catch(next);
    });
  }
  return { name: 'local-rsvp-api', configureServer: install, configurePreviewServer: install };
}
export default defineConfig({
  plugins: [localApi()],
  server: { fs: { deny: ['.env', '.env.*', '**/.git/**', '**/.data/**', '**/server/**', '**/api/**', '**/tests/**'] } },
  build: {
    rollupOptions: {
      input: {
        wedding: fileURLToPath(new URL('./index.html', import.meta.url)),
        attendance: fileURLToPath(new URL('./thamgia/index.html', import.meta.url)),
      },
    },
  },
});
