# Règles du dépôt

Site en vues séparées : « Dysrégulation émotionnelle », distinguer le surcontrôle émotionnel du manque de contrôle émotionnel.
Public : l'équipe soignante, en formation interne.
React 19 + TypeScript + Vite. Publié sur GitHub Pages par `.github/workflows/deploy.yml`.

Méthode générale, réutilisable sur tout nouveau projet : `.claude/skills/`
(`conception-site-web`, `ecriture-sans-formules`, `illustrations-autonomes`, `videos-pas-a-pas`, `diaporama-de-cours`).
Ce fichier garde ce qui est propre à ce site.

## Écriture

- Jamais de tiret cadratin, nulle part : textes, code, commentaires.
- Textes du site en FALC : une idée par phrase, 12 mots au plus, une phrase par ligne,
  « vous » pour le lecteur, ni « nous » ni « on », ni parenthèse ni point-virgule,
  nombres en chiffres, sigles et mots rares expliqués dans le glossaire.
- Aucune formulation robotique ou forcée : ni annonce de leçon (« la leçon est simple », « retenez »),
  ni antithèse « X plutôt que Y » ou « X, pas Y », ni « Du X au Y », ni slogan en 3 temps, ni réassurance creuse,
  ni titre étiquette suivi d'un compte (« Votre attitude : 6 repères »), ni résumé qui répète ce compte.
  Le fait concret, en mots du métier. Test : un collègue l'écrirait-il ainsi ?
- Ton assertif, jamais directif : le lien est envoyé à des collègues. Gestes à l'infinitif
  (« Poser la question directement. »), descriptions plutôt qu'ordres (« Ce qui facilite la transmission »).
  Aucun jugement implicite sur les pratiques des collègues, aucun mot qui évoque une surveillance (« enregistré »).
- Aucun mode d'emploi de la page dans le texte : ce que le lecteur voit ou découvre en l'utilisant
  ne s'écrit pas (« le tableau s'agrandit tout seul », « un clic ouvre le glossaire », « à ouvrir selon vos besoins »,
  « les flèches du clavier… », « ce schéma montre… »). Même rejet que les traces de document de travail.
- `npm run check:text` vérifie une partie de ces règles. La CI le lance avant chaque publication.

## Navigation

- Une vue par partie, jamais tout le guide d'un coup : `src/routes.ts` liste les vues et leur ordre.
- L'adresse garde une ancre simple : `#surcontrole` ouvre une partie, `#etats` ouvre la sous-partie,
  `#g-gpm` ouvre l'entrée du glossaire. Retour du navigateur : même vue, même position de lecture.
- L'essentiel d'une vue se voit sur le premier écran, sur téléphone et sur ordinateur, barres comprises.
  L'accueil : la question, les 2 profils, les 6 parties. Le script du socle (`vendor/socle/ecran.js`) essaie
  4 présentations et garde la première qui tient (`data-serre`, de 0 à 3, dans `src/styles/accueil.css`).
  Une partie : son titre, puis « Dans cette partie » (`src/components/PlanDePartie.tsx`), un lien par sous-partie.
- Barre fixe du socle (`barre-fixe`), opaque, sur 1 rangée de 56 px : maison, retour, parties, « Écran suivant »,
  glossaire, thème. Large, elle nomme les 6 parties. Étroite, elle nomme la partie en cours, qui ouvre la liste ;
  sous 480 px, le thème est au bas de cette liste. La maison et le retour restent à toutes les tailles
  (règle du propriétaire, 27 décembre 2026) ; le retour manque seulement sur l'accueil.
- Une fenêtre (`src/components/Fenetre.tsx`) a une tête qui reste : titre, « i » (1 ou 2 phrases), « Fermer ».
  Pas de fil d'Ariane : il répéterait la barre. Ce qui se colle dessous prend `var(--barre-haut)`.
- Le glossaire a sa recherche et un lien vers les sources, en haut.
- Les volets restent ouverts jusqu’à leur fermeture. Le plan mène au titre choisi. Le titre reste dans son volet
  pendant la lecture sur un écran large et haut, hors navigation au clavier dans le volet.
- Ce qui touche à la sécurité de la personne n'est jamais dans un volet fermé : `toujoursOuverte: true`,
  en haut de sa partie (`#detresse` et `#crise`, dans `src/content/comment.ts`).
- Lecture écran par écran (`src/lib/paging.ts`) : Entrée, →, Espace ou Page suivante descendent d'un écran,
  en s'arrêtant au début d'un bloc ; en bas de la vue, la partie suivante s'ouvre. ← remonte.
- Mise en page réglée sur la largeur et la hauteur de l'écran : titres et marges en `vh`,
  sans taille d'écran écrite en dur. Un texte agrandi à 200 % passe sur 1 colonne et n'est jamais coupé.
  Les cartes d'une même grille ont la même largeur : `minmax(0, 1fr)`.
  Le tableau du volet 2 tient dans la hauteur visible (barre des tâches et navigateur déduits).
- Mouvement : 100, 150, 200 ou 300 ms, `transform` et `opacity` seulement, appui = `scale(0.96)`,
  coupé en mouvement réduit.
- Les boutons d'un élément restent à portée pendant qu'on s'en sert, sans remonter la page :
  barre attachée en haut du cadre du jeu, cadre à la hauteur visible, barre collée en haut du tableau en grand.
- États des contrôles : le survol vit dans `@media (hover: hover)`, jamais sur un élément choisi ou inactif.
  Le fond et l'encre d'un état changent ensemble, sans fondu qui passe par un texte illisible.

## Où sont les contenus

- `src/content/comment.ts` : volet 1, les 3 parties et leurs sous-parties repliables.
- `src/content/pourquoi.ts` : volet 2, le tableau, l'affirmation et le jeu, la conclusion.
- `src/content/glossaire.ts` : définitions. Dans un texte, `[[id]]` ou `[[id|mot affiché]]` surligne le mot.
- `src/content/sources.ts` : références, avec lien DOI.
- `**texte**` met en gras.
- `public/video/` : vidéos pas à pas des parties pratiques, version 16:9 et version téléphone.
  Sources et rendu dans `tools/video-big3/`. Les personnes y sont peintes à la gouache.
  Chaque partie pratique a sa vidéo explicative, autonome.

## Design

- Toute couleur passe par un jeton de `src/styles/tokens.css`. Bleu = surcontrôle, braise = manque de contrôle,
  vert = ce qui aide. Thèmes clair et sombre.
- Pictogrammes au feutre dans `src/art/` : encre `var(--d-ink)`, aplats `var(--p-*)`.
- Texte jamais sous 19 px. Cibles tactiles de 44 px. Responsive de 320 px à la 4K.
- Impression : `src/styles/print.css`. Le tableau s'imprime seul en A4 paysage, couleurs gardées.
