import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        not_found: resolve(process.cwd(), '404.html'),
      },
    },
  },
  server: {
    allowedHosts: ['dreadingly-hyperexcursive-columbus.ngrok-free.dev'],
  },
});
