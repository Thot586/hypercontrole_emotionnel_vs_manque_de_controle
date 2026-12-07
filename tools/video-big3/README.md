# Vidéo « Big 3 + 1 : détendre le corps »

Vidéo pas à pas de l'exercice, dans le style des pictogrammes du site.
Sortie : `public/video/big3.mp4` (16:9) et `public/video/big3-portrait.mp4` (téléphone tenu droit), avec leurs affiches.

```bash
cd tools/video-big3
python3 assets.py            # calques dessinés au feutre
python3 page.py              # page animée : textes et découpage dans SCENES
python3 render.py            # version 16:9
python3 render.py portrait   # version téléphone
```

Prérequis : Python 3 avec numpy, Playwright et Chrome ou Chromium, ffmpeg, `npm install` déjà fait (polices du site).
Les repères des étapes du lecteur, dans `src/content/comment.ts`, suivent les durées de `SCENES`.
