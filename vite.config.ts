import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// base relative : le site marche à la racine comme à l'adresse
// https://thot586.github.io/hypercontrole_emotionnel_vs_manque_de_controle/.
// Le mode "single" produit un seul fichier HTML, polices et dessins compris.
export default defineConfig(({ mode }) => ({
  plugins: mode === 'single' ? [react(), viteSingleFile()] : [react()],
  base: './',
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    assetsInlineLimit: mode === 'single' ? 100_000_000 : 4096,
  },
}));
