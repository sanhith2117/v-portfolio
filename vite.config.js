import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    entries: ['index.html'],
  },
  build: {
    outDir: 'dist',
    target: 'esnext',
    rollupOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'gsap-vendor',
              test: /node_modules[\\/]gsap/,
            },
          ],
        },
      },
    },
  },
});
