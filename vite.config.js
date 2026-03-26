import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    allowedHosts: ['dreadingly-hyperexcursive-columbus.ngrok-free.dev'],
  },
});
