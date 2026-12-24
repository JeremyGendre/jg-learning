import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 3000, open: true },
  // Firebase hosting serves the "build" folder (see firebase.json)
  build: { outDir: 'build' },
});
