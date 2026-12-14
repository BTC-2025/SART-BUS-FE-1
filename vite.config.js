import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3007,
    host: true,
    proxy: {
      '/AdminSart/api': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/api/business/vehicles-catalog': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
      },
    },
  }
});
