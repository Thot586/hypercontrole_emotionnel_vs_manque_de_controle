# Vidéo « Big 3 + 1 : détendre le corps »

Vidéo pas à pas de l'exercice, dans le style des pictogrammes du site.
Le scénario, les plans et les choix de mise en scène sont dans `SCENARIO.md`.

Sortie dans `public/video/`, avec leurs affiches :
- `big3.mp4` : 1920 × 1080, pour l'ordinateur ;
- `big3-portrait.mp4` : 1080 × 1180, pour le téléphone tenu droit.

```bash
cd tools/video-big3
python3 assets.py                    # calques dessinés au feutre, par plan
python3 page.py                      # page animée : textes et découpage dans SCENES
python3 render.py                    # version 16:9
python3 render.py portrait           # version téléphone
python3 render.py --only 1,3         # refaire seulement les scènes 1 et 3
```

Chaque scène est un fichier mp4 à part, puis les fichiers sont joints sans réencodage.
Les scènes ne se fondent pas l'une dans l'autre : refaire une scène ne touche pas ses voisines.

Prérequis : Python 3 avec numpy, Playwright et Chrome ou Chromium, ffmpeg, `npm install` déjà fait (polices du site).
Les repères des étapes du lecteur, dans `src/content/comment.ts`, suivent les durées de `SCENES`.
