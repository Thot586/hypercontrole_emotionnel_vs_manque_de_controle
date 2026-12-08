# Règles du dépôt

Site en vues séparées : « [Titre] », [sous-titre qui dit le sujet].
Public : [qui lit le site, dans quel cadre].
React 19 + TypeScript + Vite. Publié sur GitHub Pages par `.github/workflows/deploy.yml`.

Méthode générale : skills `conception-site-web`, `ecriture-sans-formules`, `illustrations-autonomes`,
`videos-pas-a-pas`. Ce fichier ne garde que ce qui est propre à ce site.

## Écriture

- Jamais de tiret cadratin, nulle part : textes, code, commentaires.
- Textes du site en FALC : une idée par phrase, 12 mots au plus, une phrase par ligne,
  « vous » pour le lecteur, ni « nous » ni « on », ni parenthèse ni point-virgule,
  nombres en chiffres, sigles et mots rares expliqués dans le glossaire.
- Aucune formulation robotique ou forcée, aucun mode d'emploi de la page dans le texte.
  Détail et exemples : skill `ecriture-sans-formules`.
- Ton assertif, jamais directif : gestes à l'infinitif, descriptions plutôt qu'ordres.
- `npm run check:text` vérifie une partie de ces règles. La CI le lance avant chaque publication.

## Navigation

- Une vue par partie : `src/routes.ts` liste les vues et leur ordre.
- Ancres simples : `#partie`, `#sous-partie`, `#g-terme`. Retour du navigateur : même vue, même position.
- Barre fixe opaque : volets, parties, « Écran suivant », précédent et suivant.
- Une seule sous-partie ouverte à la fois ; l'écran se cale sur elle, son titre reste collé sous la barre.
- Lecture écran par écran (`src/lib/paging.ts`) : Entrée, →, Espace, Page suivante ; ← remonte.
- Mise en page réglée sur la largeur et la hauteur visibles, barre des tâches et navigateur déduits.
- Mouvement : 100, 150, 200 ou 300 ms, `transform` et `opacity`, appui `scale(0.96)`, coupé en mouvement réduit.
- Survol dans `@media (hover: hover)`, jamais sur un élément choisi ou inactif. Fond et encre d'un état changent ensemble.

## Où sont les contenus

- `src/content/*.ts` : textes des vues. `[[id]]` ou `[[id|mot]]` surligne un mot du glossaire, `**texte**` met en gras.
- `src/content/glossaire.ts` : définitions. `src/content/sources.ts` : références avec DOI.
- `public/video/` : vidéos des parties pratiques, 16:9 et téléphone, sources dans `tools/`.

## Design

- Toute couleur passe par un jeton de `src/styles/tokens.css`. [Sens de chaque couleur.] Thèmes clair et sombre.
- Pictogrammes au feutre dans `src/art/` : encre `var(--d-ink)`, aplats `var(--p-*)`.
- Texte jamais sous 19 px. Cibles tactiles de 44 px. Responsive de 320 px à la 4K.
- Impression : `src/styles/print.css`.
