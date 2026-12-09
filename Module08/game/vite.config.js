import { defineConfig } from 'vite';
import { attachBridge } from './server/bridge.mjs';

export default defineConfig({
  server: { host: '127.0.0.1', port: 8765, strictPort: false },
  preview: { host: '127.0.0.1', port: 8765, strictPort: false },
  plugins: [{ name: 'motion-pool-local-ws', configureServer(server) { if(server.httpServer)attachBridge(server.httpServer); },
    configurePreviewServer(server) { if(server.httpServer)attachBridge(server.httpServer); } }],
  build: { chunkSizeWarningLimit: 1000, sourcemap: false }
});
