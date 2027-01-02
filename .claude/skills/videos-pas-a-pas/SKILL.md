---
name: videos-pas-a-pas
description: "Faire une vidéo explicative pas à pas, autonome et sans son, pour une partie pratique d'un site, d'un diaporama ou d'un support (un geste, un exercice, une démarche, un outil) : vrai scénario avec un avant et un après, personnes peintes à la gouache qui font réellement les gestes, plans variés, sous-titres en facile à lire, version 16:9 et version téléphone, fabrication image par image en MP4, puis lecteur intégré au site avec étapes cliquables et texte complet. À charger dès qu'une partie pratique doit être montrée concrètement, même si la demande ne dit pas « vidéo », et pour toute correction d'une vidéo existante faite ainsi."
---

# Vidéos pas à pas

Toute partie pratique d'un support a sa vidéo explicative : pas à pas, autonome, bien expliquée,
qui montre concrètement le geste ou l'exercice. Elle se comprend seule, en plein écran, sans son et sans orateur.

Exemple complet : « Big 3 + 1 : détendre le corps », site « Dysrégulation émotionnelle »,
sources dans `tools/video-big3/` du dépôt. `assets/exemple-big3/` garde l'ancienne version au feutre : la prendre
pour la page et le rendu, pas pour les personnes. Une série de vidéos à table, debout ou au bureau :
`tools/art/videos/gouache.py` du dépôt `negociation_et_leadership` (23 vidéos).

## 1. Écrire le scénario avant de dessiner

Le scénario est un fichier à part, `SCENARIO.md`, relu avant toute image. Modèle et exemple : `references/scenario.md`.

- **Une histoire courte avec un avant et un après.** Un cas fictif, une situation réelle du terrain
  (Mme R., en surcontrôle, avant le repas en groupe). Le spectateur voit le problème, puis le changement.
- **Celui qui montre fait vraiment le geste.** Si le texte dit « ensemble », les 2 personnages le font.
  Le soignant fait chaque geste en premier, la personne le refait avec un léger décalage.
  Le texte dit ce que l'image montre, jamais autre chose.
- **Le bon rôle.** Un geste que toute l'équipe peut proposer est montré par « le soignant », pas par un métier.
- **L'effet se voit.** Un signe visible de l'état (3 traits en zigzag de tension) qui change après chaque geste.
- **Plans variés selon ce qu'il faut voir** : large de profil pour une posture, de face pour la respiration,
  gros plan des visages pour une expression.
- **Une étape = un carton** (« Geste 2 », puis son nom) suivi de l'action. Le geste commence quand le carton est parti.
- **Les paroles dans des bulles**, dans la scène. Le récit en sous-titre, en bas, une phrase à la fois.
- **Première image = l'affiche** : l'état final, le titre et une pastille « pas à pas ».
  **Dernière image = le résumé** : toutes les étapes, la conclusion, la source et « cas fictif ».
- **Étapes visibles en haut** pendant toute la vidéo : étape en cours marquée, étapes passées cochées.
- Couleurs du support : même code que le site, chaque personnage garde sa couleur.

## 2. Le texte

- Sous-titres en facile à lire : 12 mots au plus, une idée, « vous » si le spectateur est visé, ni « on » ni « nous ».
- Le temps de lire : chaque phrase reste 1 seconde, plus ses mots à 130 par minute (6 mots : 3,8 s ; 12 mots : 6,5 s).
  Une bulle qui arrive en même temps compte aussi. Un texte du décor compte pour un tiers.
  Le temps ajouté est une pause de l'action, une fois le geste fait ou juste avant : un geste ne se ralentit pas.
  Règle du propriétaire, 2 janvier 2027 : il trouvait les vidéos trop rapides à suivre.
  Repère : plafond des sous-titres éducatifs du premier niveau (DCMP, https://dcmp.org/learn/captioningkey/601).
- Aucune formule (skill `ecriture-sans-formules`). Aucun mot du métier qui ne parle pas au public.
- Version téléphone : coupure de ligne à la pause naturelle (« Le cœur ralentit, | les épaules descendent. »),
  `text-wrap: balance`, espace insécable dans « Mme R. » et avant un pronom final (« comme lui »).
- Sur le site, le texte complet de la vidéo suit, étape par étape, sans dialogue en « on » :
  la scène se décrit (« Le soignant propose de faire les 4 gestes ensemble. »).

## 3. Le dessin

Les personnes sont peintes à la gouache, comme dans les images fixes (skill `illustrations-autonomes`, « La gouache »).
Choix du propriétaire, 2 janvier 2027. Aucun personnage au feutre.

- **Une image entière par personne et par geste**, peinte d'après une pose 3D. Le dépôt `fenohasina-village` les fabrique :
  `illustrations/gouache/scenes/table_commun.py lutin <qui> <geste> <dossier>`, puis `mines` pour les sourcils, les yeux et
  la bouche. La planche des 36 personnes déjà peintes : `illustrations/gouache/images/personnes-des-videos.webp`.
  Jamais de membre découpé qui tourne autour d'un point : la jointure se voit.
- **Passer d'un geste à l'autre** : un fondu court entre 2 images. Un mouvement lent (se pencher) : 6 à 8 images posées en 3D.
  Une marche : 4 images pour 2 pas, qui se suivent.
- **La mine se pose par-dessus**, sans repeindre le corps. Sourcils froncés : colère. Sourcils inquiets : peur, stress.
  Une personne apaisée prend les sourcils `doux` : les sourcils calmes lui donnent un air sévère.
- **Une main ne touche jamais une autre personne par hasard.** Regarder chaque image où 2 personnes sont proches.
- Une vidéo ne mélange pas 2 styles. Cartes, bulles et horloges : aplat et bord fin de la même teinte, sans trait noir.

Les personnages sont peints avec la même minutie qu'une illustration
(sections « Les articulations et les pieds » et « Les mains » du skill `illustrations-autonomes`) :

- épaules, coudes, mains avec pouce, genoux : le geste montré doit se lire, c'est le sujet de la vidéo ;
- posture et visage qui changent avec l'état, du crispé au détendu, à chaque étape ;
- personnages assez grands dans l'image : au moins le tiers de la hauteur dans un plan large, sinon un plan plus serré ;
- chaises, table, porte, couverts dessinés avec leurs détails et à la même échelle que les personnages ;
- chaque personnage reconnaissable d'un plan à l'autre : carrure, taille, couleur.

## 4. Fabriquer

Détail, commandes et réglages : `references/fabrication.md`. En bref :

1. `assets.py` prépare les images peintes aux 2 tailles, avec la place de chaque tête, et écrit `out/layers.json`.
2. `page.py` écrit une page HTML dont `window.render(t)` dessine l'image au temps `t`, sans horloge.
   Les scènes, durées, cartons et sous-titres sont dans la liste `SCENES`.
3. `render.py` filme la page image par image à 30 images/s (JPEG qualité 92), un MP4 par scène
   (libx264, crf 26, veryfast, yuv420p ; ou crf 23, slow, `-tune animation`), puis les joint sans réencoder (`-c copy`, `+faststart`).
   `--only 1,2` refait seulement ces scènes ; `portrait` fait la version téléphone.
4. Avant le rendu complet : images fixes en taille réelle aux moments les plus chargés, regardées.
   Puis un contrôle des bulles par programme, à 2 images par seconde : pointe visible, aucune tête, aucune autre bulle,
   aucune horloge couverte, rien qui touche le bord.
5. Après : une planche du MP4 final, une image toutes les 3 secondes, dans les 2 formats. Le grain
   du papier alourdit le fichier : comparer son poids avec celui de l'ancien.

Formats : **1920 × 1080** pour l'ordinateur et la projection, **1080 × 1180** recomposé en hauteur pour le téléphone.
Le texte reste lisible une fois la vidéo intégrée dans une diapositive.

## 5. Intégrer au site

Lecteur prêt : `assets/lecteur/VideoPlayer.tsx` et `assets/lecteur/video.css`. Détail : `references/lecteur.md`.

- Lecture d'une traite, étapes cliquables sous la vidéo, étape en cours nommée, « Revoir la vidéo » à la fin,
  « Télécharger la vidéo », « Texte de la vidéo » repliable.
- Version téléphone choisie par `(max-width: 640px)`, de bord à bord sur téléphone.
- La vidéo et sa barre tiennent dans la hauteur visible.
- Les touches de lecture écran par écran laissent la vidéo tranquille quand le focus y est.
- Dans un diaporama : la vidéo est un fichier MP4 à part, pausable, avec avance et retour.
  Pour Google Slides, déposer les MP4 sur Drive et les insérer depuis Drive.

## Avant de livrer

- [ ] Le scénario a un avant, un après, et celui qui montre fait chaque geste.
- [ ] Chaque sous-titre dit ce que l'image montre à ce moment.
- [ ] Affiche et résumé final se comprennent seuls.
- [ ] Les 2 formats sont rendus, à la même durée, et leurs images clés regardées.
- [ ] Aucun texte coupé ni recouvert : cartons, bulles, sous-titres, pastilles.
- [ ] La mine dit la bonne émotion : une personne stressée n'a pas l'air fâchée.
- [ ] Repères d'étapes du site recalés sur les nouvelles durées, texte de la vidéo à jour.
- [ ] Source et « cas fictif » sur la dernière image.
