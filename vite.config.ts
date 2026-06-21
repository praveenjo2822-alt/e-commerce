import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Output to 'vite-dist' to avoid overwriting the pre-built static site in 'dist/'
    // The actual Netlify deployment uses 'dist/' directly (see netlify.toml)
    outDir: 'vite-dist',
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});

