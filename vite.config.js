import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';

const page = (file) => fileURLToPath(new URL(file, import.meta.url));

/** Writes build-id.txt next to index.html: the page fetches it to learn whether a newer build is live (src/profile/staleBuild.js). */
const buildIdFile = (id) => ({
  name: 'build-id-file',
  apply: 'build',
  generateBundle() { this.emitFile({ type: 'asset', fileName: 'build-id.txt', source: id }); },
});

export default defineConfig(({ command, mode }) => {
  const id = loadEnv(mode, '.', 'VITE_').VITE_BUILD_ID || `t${Date.now().toString(36)}`;
  return {
    base: './',
    define: { __BVS_BUILD__: JSON.stringify(command === 'build' ? id : 'dev') },
    plugins: [buildIdFile(id)],
    server: { host: '0.0.0.0', port: 5199 },
    build: {
      chunkSizeWarningLimit: 900,
      // the game, and the owner's read-only admin page
      rollupOptions: { input: { index: page('./index.html'), admin: page('./admin.html') } },
    },
  };
});
