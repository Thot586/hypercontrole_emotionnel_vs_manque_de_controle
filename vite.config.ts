import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

/** En mode "single", les images de public/img/ entrent dans la page. Ailleurs, la liste est vide. */
function imagesIncluses(inclure: boolean): Plugin {
  const nom = 'virtual:images-incluses';
  const dossier = new URL('./public/img/', import.meta.url);
  return {
    name: 'images-incluses',
    resolveId: (id) => (id === nom ? `\0${nom}` : undefined),
    load(id) {
      if (id !== `\0${nom}`) return;
      const images = (inclure ? readdirSync(dossier) : [])
        .filter((f) => f.endsWith('.webp'))
        .map((f) => [`./img/${f}`, `data:image/webp;base64,${readFileSync(new URL(f, dossier)).toString('base64')}`]);
      return `export default ${JSON.stringify(Object.fromEntries(images))};`;
    },
  };
}

// base relative : le site marche à la racine comme à l'adresse
// https://thot586.github.io/hypercontrole_emotionnel_vs_manque_de_controle/.
// Le mode "single" produit un seul fichier HTML, polices, dessins et images compris. Les vidéos restent à côté.
export default defineConfig(({ mode }) => ({
  plugins: [react(), imagesIncluses(mode === 'single'), ...(mode === 'single' ? [viteSingleFile()] : [])],
  base: './',
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    assetsInlineLimit: mode === 'single' ? 100_000_000 : 4096,
  },
}));
