import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const srcPath = decodeURIComponent(
  new URL('./src', import.meta.url).pathname
).replace(/^\/([A-Za-z]:)/, '$1');

export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@': srcPath,
    },
  },
  server: {
    host: true,
    port: 4173,
    allowedHosts: true,
  },
  preview: {
    host: true,
    port: 4173,
    allowedHosts: true,
  },
  css: {
    modules: {
      generateScopedName: '[local]__[hash:base64:5]',
    },
  },
});
