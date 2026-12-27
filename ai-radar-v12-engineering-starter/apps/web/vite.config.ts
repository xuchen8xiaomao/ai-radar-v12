import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { previewApiOrigin } from './functions/api/v1/articles.js';

// Published feeds stay on the staging reader; Knowledge Graph and Knowledge Compounding use the local Worker
// during development. Deployed Pages uses the functions/ gateways instead.
const localWorker = 'http://127.0.0.1:8787';
const proxy = {
  '/api/v1/articles': {
    target: previewApiOrigin,
    changeOrigin: true,
  },
  '/api/v1/kg': {
    target: localWorker,
    changeOrigin: true,
  },
  '/api/v1/research': {
    target: localWorker,
    changeOrigin: true,
  },
};

export default defineConfig({ plugins: [react()], server: { proxy }, preview: { proxy } });
