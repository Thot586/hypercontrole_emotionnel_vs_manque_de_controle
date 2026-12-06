# Règles du dépôt

Site en vues séparées : guide pratique pour l'équipe soignante, surcontrôle et manque de contrôle émotionnel.
React 19 + TypeScript + Vite. Publié sur GitHub Pages par `.github/workflows/deploy.yml`.

## Écriture

- Jamais de tiret cadratin, nulle part : textes, code, commentaires.
- Textes du site en FALC : une idée par phrase, 12 mots au plus, une phrase par ligne,
  « vous » pour le lecteur, ni « nous » ni « on », ni parenthèse ni point-virgule,
  nombres en chiffres, sigles et mots rares expliqués dans le glossaire.
- Aucune formulation robotique ou forcée : ni annonce de leçon (« la leçon est simple », « retenez »),
  ni antithèse « X plutôt que Y », ni « Du X au Y », ni slogan en 3 temps, ni réassurance creuse.
  Le fait concret, en mots du métier. Test : un collègue l'écrirait-il ainsi ?
- `npm run check:text` vérifie une partie de ces règles. La CI le lance avant chaque publication.

## Navigation

- Une vue par partie, jamais tout le guide d'un coup : `src/routes.ts` liste les vues et leur ordre.
- L'adresse garde une ancre simple : `#surcontrole` ouvre une partie, `#etats` ouvre la sous-partie,
  `#g-gpm` ouvre l'entrée du glossaire. Retour du navigateur : même vue, même position de lecture.
- Barre fixe opaque, sans flou : volets, parties, « Écran suivant », précédent et suivant.
- Lecture écran par écran (`src/lib/paging.ts`) : Entrée, →, Espace ou Page suivante descendent d'un écran,
  en s'arrêtant au début d'un bloc ; en bas de la vue, la partie suivante s'ouvre. ← remonte.
- Mise en page réglée sur la largeur et la hauteur de l'écran : titres et marges en `vh`,
  barre plus fine sur écran bas, une seule ligne de barre sur téléphone à l'horizontale.

## Où sont les contenus

- `src/content/comment.ts` : volet 1, les 3 parties et leurs sous-parties repliables.
- `src/content/pourquoi.ts` : volet 2, le tableau, l'affirmation et le jeu, la conclusion.
- `src/content/glossaire.ts` : définitions. Dans un texte, `[[id]]` ou `[[id|mot affiché]]` surligne le mot.
- `src/content/sources.ts` : références, avec lien DOI.
- `**texte**` met en gras.

## Design

- Toute couleur passe par un jeton de `src/styles/tokens.css`. Bleu = surcontrôle, braise = manque de contrôle,
  vert = ce qui aide. Thèmes clair et sombre.
- Pictogrammes au feutre dans `src/art/` : encre `var(--d-ink)`, aplats `var(--p-*)`.
- Texte jamais sous 19 px. Cibles tactiles de 44 px. Responsive de 320 px à la 4K.
- Impression : `src/styles/print.css`. Le tableau s'imprime seul en A4 paysage, couleurs gardées.
