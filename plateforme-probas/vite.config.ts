import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base relative : le même build fonctionne sur GitHub Pages (sous-dossier) et sur Vercel (racine).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1800,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules/hyperformula')) return 'tableur-moteur';
          if (id.includes('node_modules/@supabase')) return 'supabase';
          if (id.includes('/src/content/')) return 'contenus';
          return undefined;
        }
      }
    }
  }
});
