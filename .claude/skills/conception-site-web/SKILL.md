---
name: conception-site-web
description: "Méthode pour créer, refaire ou retoucher toute page web, tout site ou toute application web de ces projets (React, HTML, Django), quelle que soit la taille de la demande. Couvre la lecture écran par écran (Entrée, Espace, flèches, « Écran suivant » qui s'arrête au début d'un bloc), la hauteur réellement visible (barre des tâches, barres du navigateur), les tailles d'écran de 320 px à la 4K, les vues jamais surchargées, les repères qui disent où l'on en est, la profondeur, la matière, les ombres, les microinteractions, les états des contrôles, l'impression, la vérification en images et la publication. À charger avant d'écrire la moindre ligne d'interface, même pour une petite retouche visuelle, et avec ecriture-sans-formules pour les textes."
---

# Concevoir une page ou un site web

Le lecteur avance dans le site comme dans un diaporama.
Chaque écran tient dans la hauteur visible, ne montre que l'essentiel et dit où l'on en est.
La finition est de niveau professionnel : profondeur, matière, mouvements justes, états nets.

Ce skill rassemble ce qui a été mis au point sur le site « Dysrégulation émotionnelle »
(dépôt `hypercontrole_emotionnel_vs_manque_de_controle`) et sur les sites précédents.
Les fichiers de ce site servent d'exemple vivant : `src/lib/paging.ts`, `src/styles/tokens.css`,
`src/components/NavBar.tsx`, `src/components/Part.tsx`, `src/components/VideoPlayer.tsx`.

## Avant de coder

1. Lire le `CLAUDE.md` du dépôt. S'il n'existe pas, partir de `assets/CLAUDE-modele.md`.
2. Sur un site existant, faire d'abord le diagnostic en images : captures à 1440 et 390 px,
   en clair et en sombre, puis pistes classées par effet. Une refonte se fait sur une branche,
   avec captures avant et après, fusionnée seulement sur accord explicite.
3. Découper le contenu en vues : une vue par partie, listées dans un seul fichier (`routes.ts`).
   Dans chaque vue, l'essentiel en haut, le détail replié derrière un titre qui dit ce qu'il contient.
4. Charger les skills voisins selon la page :
   - `ecriture-sans-formules` et `falc` pour tout texte lu par le public ;
   - `illustrations-autonomes` pour un schéma, un pictogramme, une capture annotée ;
   - `videos-pas-a-pas` dès qu'une partie est pratique (un geste, un exercice, une démarche) ;
   - les skills d'interface installés (`motion`, `transitions`, `keyboard`, `ui-interactions`,
     `page-patterns`, `frontend-design`) : ce skill les applique déjà, ils précisent le détail.

## Les exigences

Chaque ligne renvoie à la référence qui donne le détail et le code.

| Exigence | Ce qui la réalise | Référence |
| --- | --- | --- |
| Une vue par partie, jamais tout le site d'un coup | Ancre simple (`#partie`, `#sous-partie`, `#g-terme`), retour du navigateur qui rend la même vue à la même position | `references/navigation-ecran-par-ecran.md` |
| Lecture écran par écran | Entrée, →, Espace, Page suivante descendent d'un écran et s'arrêtent au début d'un bloc ; en bas, la partie suivante s'ouvre ; ← remonte | `scripts/paging.ts`, même référence |
| Savoir où l'on est | Barre fixe opaque : volets, parties, « Écran suivant », précédent, suivant ; trait de progression ; parties vues cochées ; titre de sous-partie collé sous la barre | `references/navigation-ecran-par-ecran.md` |
| Ne jamais surcharger | Une idée par écran, détail replié, une seule sous-partie ouverte à la fois, l'écran se cale sur celle qu'on ouvre | `references/navigation-ecran-par-ecran.md` |
| Hauteur réellement visible | Mesure par `innerHeight` (barre des tâches et barres du navigateur déjà déduites), titres et marges en `vh`, barre plus fine sur écran bas, une seule ligne sur téléphone à l'horizontale | `references/hauteur-et-tailles.md` |
| Boutons à portée pendant l'usage | Barre attachée en haut du cadre d'un jeu, cadre à la hauteur visible, barre collée en haut d'un tableau en grand | `references/hauteur-et-tailles.md` |
| De 320 px à la 4K | Aucun défilement horizontal, texte jamais sous 19 px, cibles de 44 px, contenus recomposés pour téléphone | `references/hauteur-et-tailles.md` |
| Profondeur, matière, ombres | 3 hauteurs en jetons, liseré de lumière, grain de papier léger, polices choisies, thème sombre soigné | `references/finition-visuelle.md` |
| Microinteractions et états | Mouvements liés à une action, 100 à 300 ms, `transform` et `opacity` ; survol dans `@media (hover: hover)` ; appui `scale(0.96)` ; fond et encre changent ensemble | `references/etats-et-interactions.md` |
| Mots difficiles | Surlignés, définition au survol, un clic mène à l'entrée du glossaire | `references/etats-et-interactions.md` |
| Impression | Feuille `print.css`, le document utile s'imprime seul en A4, couleurs gardées | `references/finition-visuelle.md` |
| Vérifié en images | Matrice des tailles, test « Écran suivant », audit des états, fondus en sombre, textes contrôlés en CI | `references/verification.md`, `scripts/qa/` |
| Publié | GitHub Pages par workflow, aperçu en artefact d'un seul fichier, vidéos à côté | `references/publication.md`, `assets/deploy.yml` |

## Ce qui ne s'écrit jamais sur la page

Le mode d'emploi de l'interface : ce que le lecteur voit ou découvre en l'utilisant.
« Le tableau s'agrandit tout seul », « un clic ouvre le glossaire », « Entrée : écran suivant »,
« 4 sous-parties à ouvrir selon vos besoins », « ce schéma montre » : à retirer.
Même rejet que les traces de document de travail. Le détail est dans `ecriture-sans-formules`.

## Ordre de travail

1. Contenus et vues, avec les textes déjà conformes.
2. Jetons de design (`tokens.css`) puis composants, en clair et en sombre en même temps.
3. Navigation, lecture écran par écran, ancres, retour du navigateur.
4. Médias : pictogrammes, illustrations, vidéos des parties pratiques.
5. Vérification avec les scripts de `scripts/qa/`, puis regard sur les captures, à toutes les tailles.
6. Publication, puis contrôle de la page publiée.

## Avant de livrer

- [ ] Chaque vue tient dans l'écran visible ou se lit écran par écran sans texte coupé sous la barre.
- [ ] La partie suivante s'ouvre au bout de la vue, la précédente se rouvre à sa fin.
- [ ] Aucun défilement horizontal de 320 px à 2560 px, portrait et paysage.
- [ ] Aucun texte sous 19 px, aucune cible sous 44 px.
- [ ] Survol, appui, focus, choisi, inactif : lisibles dans les 2 thèmes, rien ne clignote.
- [ ] Mouvement réduit respecté, contraste renforcé respecté.
- [ ] `npm run check:text` passe, aucun tiret cadratin.
- [ ] Captures regardées en clair et en sombre, à 390 et 1440 px au moins.
- [ ] Publication vérifiée sur l'adresse réelle.
