# Vidéo « Big 3 + 1 : détendre le corps »

Vidéo pas à pas de l'exercice. Les personnes sont peintes à la gouache, comme les images fixes du site.
Le scénario, les plans et les choix de mise en scène sont dans `SCENARIO.md`.

Sortie dans `public/video/`, avec leurs affiches :
- `big3.mp4` : 1920 × 1080, pour l'ordinateur ;
- `big3-portrait.mp4` : 1080 × 1180, pour le téléphone tenu droit.

```bash
cd tools/video-big3
python3 assets.py                    # images des 2 formats, avec celles entre 2 postures
python3 page.py                      # page animée : textes et découpage dans SCENES, dessin dans scene.js
python3 render.py                    # version 16:9
python3 render.py portrait           # version téléphone
python3 render.py --only 1,3         # refaire seulement les scènes 1 et 3
```

Chaque scène est un fichier mp4 à part, puis les fichiers sont joints sans réencodage.
Les scènes ne se fondent pas l'une dans l'autre : refaire une scène ne touche pas ses voisines.

## Les images peintes

`personnes/` garde une image par personne et par geste, à fond transparent, avec la place de la tête dans un fichier `.json`.
Elles viennent du dépôt du village, dossier `illustrations/` :

```bash
python gouache/scenes/table_commun.py lutin mme penche7 dossier          # un geste
python gouache/scenes/table_commun.py lutin mme penche7:gros dossier     # le même, en gros plan
python gouache/scenes/table_commun.py mines mme penche7 dossier          # ses mines : sourcils, yeux, bouche
python gouache/scenes/mobilier_video.py dossier repas                    # la porte, le plat, les gobelets, les fonds
```

`penche0` à `penche7` vont du dos raide au dos contre le dossier. Le voisin et la voisine sont `client` et `associee` du village.

Prérequis : Python 3 avec numpy et Pillow, Playwright et Chrome ou Chromium, ffmpeg, `npm install` déjà fait (polices du site).
Les repères des étapes du lecteur, dans `src/content/comment.ts`, suivent le début de chaque scène : `page.py` les affiche.

## Le rythme

La vidéo dure 1 min 56. Chaque phrase reste 1 seconde, plus le temps de la lire à 130 mots par minute. Le temps ajouté est dans
`pauses`, pour chaque scène de `SCENES` : l'action s'arrête, les yeux clignent encore, puis elle repart à la même vitesse.
Les 4 gestes, pauses comprises, tiennent en moins d'une minute : le sous-titre de la fin le dit.
