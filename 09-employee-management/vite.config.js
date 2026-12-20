import { defineConfig } from 'vite';

// Forward React API requests to the Node/Express server.
export default defineConfig({
  server: { proxy: { '/api': 'http://localhost:5000' } },
  preview: { proxy: { '/api': 'http://localhost:5000' } }
});
