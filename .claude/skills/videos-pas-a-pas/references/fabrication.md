# Fabriquer la vidéo

Pipeline de l'exemple « Big 3 + 1 », à copier et adapter depuis `assets/exemple-big3/`
(`doodle.py` et `icons.py` viennent du skill `illustrations-autonomes`).

## Prérequis

Python 3 avec numpy et Playwright, Chrome ou Chromium, ffmpeg, Pillow.
Polices du site copiées depuis `node_modules/@fontsource-variable/` : la vidéo a la typographie du site.

## Organisation

```
tools/video-<nom>/
  SCENARIO.md    histoire, choix, déroulé : relu avant toute image
  assets.py      calques dessinés au feutre, un décor par plan, écrit out/layers.json
  page.py        écrit out/stage.html : décors, cartons, bulles, sous-titres, pastilles d'étapes ; liste SCENES
  render.py      filme la page, un MP4 par scène, puis les joint ; copie dans public/video/
  README.md      commandes
  out/           fichiers produits, hors du dépôt
```

## Les calques (`assets.py`)

- Une toile de même taille par décor (par exemple 1600 × 760) : couloir, bustes, visages, repas.
- Chaque personnage découpé en calques nommés (`couloir_mme_buste`, `visages_inf_sourcils`…), chacun un SVG au feutre.
- Les points de pivot à côté (`couloir_mme: {hip, head, f}`), pour pencher un buste ou lever des sourcils par `transform`.
- Un `seed` fixe par calque : le tremblé ne change pas d'une image à l'autre.

## La page (`page.py`)

- Scène au centre (par exemple 1760 × 836 à (80, 104) en 16:9), barre d'étapes en haut, sous-titre en bas.
- `window.render(t)` : calcule la scène à `t`, place les calques, règle les opacités et les transformations.
  Aucune horloge, aucune animation CSS : chaque image est reproductible.
- `SCENES` : pour chaque scène, son identifiant, sa durée, son plan, son étape, son carton et ses sous-titres
  avec leur temps dans la scène. `|` dans un sous-titre marque la coupure de la version téléphone.
- Fonctions d'aide : posture d'un personnage de profil (penché, sourire, sourcils, souffle), visage de face, clin de sourcils,
  rythme de respiration.
- `?portrait` recompose la page en 1080 × 1180 : scène réduite et recadrée, cartons et sous-titres déplacés, texte plus grand.
- Le geste commence après le départ du carton. Le personnage qui suit démarre un peu après celui qui montre.
- Transitions entre plans : fondu à l'intérieur de la scène, jamais entre 2 fichiers.
- `document.body.dataset.scene` porte la scène en cours, pour des règles CSS propres à une scène.

## Le rendu (`render.py`)

```bash
cd tools/video-<nom>
python3 assets.py && python3 page.py
python3 render.py                 # 1920 × 1080
python3 render.py portrait        # 1080 × 1180
python3 render.py --only 1,2      # refait seulement les scènes 1 et 2, garde les autres fichiers
```

- 30 images/s, captures JPEG qualité 92 à la taille de sortie.
- Un MP4 par scène, tous avec les mêmes réglages : `libx264 -preset veryfast -crf 22 -pix_fmt yuv420p -r 30`.
  Écrit sous un nom temporaire en `.mp4`, renommé seulement si ffmpeg réussit.
- Jonction : `ffmpeg -f concat -safe 0 -i list.txt -c copy -movflags +faststart`. Aucun réencodage.
- Affiche : l'image à 2,5 s, réduite à 1280 px (720 px pour le téléphone), en JPEG.
- Copie dans `public/video/<nom>.mp4`, `<nom>-portrait.mp4`, `<nom>-affiche.jpg`, `<nom>-portrait-affiche.jpg`.
- Poids indicatif : 3 Mo pour 1 min 22 en 16:9, 2,5 Mo en version téléphone.

## Contrôler

- Avant le rendu : `render(t)` aux moments les plus chargés, capture en taille réelle, regardée.
  Pour les sous-titres du téléphone : une planche de toutes les phrases, coupées comme dans la vidéo.
- Après le rendu : durée identique des 2 formats (`ffprobe`), quelques images extraites (`ffmpeg -ss … -frames:v 1`).
- Changer une phrase : modifier `SCENES`, relancer `page.py`, puis `render.py --only` sur la scène concernée, dans les 2 formats.
- Puis recaler les repères d'étapes et le texte de la vidéo sur le site.
