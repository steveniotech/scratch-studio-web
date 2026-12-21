import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// Headers mirror netlify.toml so SharedArrayBuffer works for WASM
// without blocking cross-origin AI model assets.
const sharedHeaders = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'credentialless',
};

export default defineConfig({
  plugins: [tailwindcss()],
  server: {
    headers: sharedHeaders,
  },
  preview: {
    headers: sharedHeaders,
  },
  optimizeDeps: {
    exclude: ['@imgly/background-removal'],
  },
  build: {
    outDir: 'dist',
    target: 'es2022',
  },
});
