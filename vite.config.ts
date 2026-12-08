import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/Portfolio/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1050,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three') || id.includes('@react-three')) {
            return 'vendor-three';
          }
          if (
            id.includes('node_modules/gsap') ||
            id.includes('node_modules/lenis') ||
            id.includes('node_modules/framer-motion')
          ) {
            return 'vendor-motion';
          }
        },
      },
    },
  },
});
