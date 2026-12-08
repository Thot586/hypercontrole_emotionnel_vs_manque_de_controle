# Publier

## GitHub Pages

- Dépôt GitHub, branche `main`. Le site se construit et se publie à chaque push par `.github/workflows/deploy.yml`
  (modèle dans `assets/deploy.yml`). Réglage à faire une fois : Settings, Pages, Source = GitHub Actions.
- Le workflow lance `npm run check:text` **avant** la construction : un texte refusé bloque la publication.
- Vite : `base: './'` pour que le site marche dans un sous-dossier (`utilisateur.github.io/depot/`).
  Modèle avec le mode « un seul fichier » : `assets/vite.config.ts`.
- Après le push : `gh run list --limit 1` jusqu'à `completed success`, puis ouvrir l'adresse publiée.
- Une refonte se fait sur une branche, avec captures avant et après. Fusion dans `main` sur accord explicite.
- Messages de commit en français, qui disent ce qui change pour le lecteur.

## Aperçu dans Claude

Un aperçu partageable se publie comme artefact :

- construction en un seul fichier avec `vite-plugin-singlefile` : `npm run build:single` (mode `single`),
  qui écrit `dist-single/index.html` ;
- les fichiers lourds restent à côté : vidéos et affiches dans `dist-single/video/` ;
- publication de `index.html` et de chaque fichier à côté, avec leur chemin servi (`video/big3.mp4`) ;
- pour mettre à jour : lire la version en ligne, puis republier sur cette version.

Dans un aperçu, le chemin de l'adresse ne change pas : d'où les ancres simples (`#partie`) pour toute la navigation.

## Fichiers

- Noms de fichiers livrés : lettres, chiffres, espaces, `. _ -`. Pas d'apostrophe ni de `&`.
- Vidéos : `public/video/`, version 16:9, version téléphone et affiche de chaque, avec leur source de fabrication
  dans `tools/`.
- Le dossier `qa/` des captures reste hors du dépôt (`.gitignore`).
