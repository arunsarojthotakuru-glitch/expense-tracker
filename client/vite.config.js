import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Forwards API calls to Express during development, so CORS is not needed.
  server: { proxy: { '/api': 'http://localhost:5000' } },
});
