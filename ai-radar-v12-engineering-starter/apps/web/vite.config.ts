import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { previewApiOrigin } from './functions/api/v1/articles.js';

const proxy = {
  '/api/v1/articles': {
    target: previewApiOrigin,
    changeOrigin: true,
    rewrite: () => '/api/v1/articles?limit=50',
  },
};

export default defineConfig({ plugins: [react()], server: { proxy }, preview: { proxy } });
