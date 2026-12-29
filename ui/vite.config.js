import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: '../assets/app',
    emptyOutDir: true,
    lib: { entry: 'src/gallery.jsx', formats: ['es'], fileName: () => 'gallery.js', cssFileName: 'gallery' },
  },
});
