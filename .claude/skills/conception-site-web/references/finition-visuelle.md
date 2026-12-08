# Finition visuelle : profondeur, matière, ombres, typographie, thèmes, impression

Socle de départ de toute nouvelle page. Tiré de la refonte du site « Résolution de problème »
(novembre 2026) puis du site « Dysrégulation émotionnelle » (décembre 2026).

## Sommaire

1. Jetons
2. Profondeur et ombres
3. Matière
4. Typographie
5. Identité : pictogrammes et couleurs qui ont un sens
6. Thème sombre
7. Contraste renforcé
8. Impression
9. Ce qui est exclu

## 1. Jetons

- **Toute couleur passe par un jeton** de `src/styles/tokens.css`. Aucune couleur écrite en dur dans un composant.
- Les couleurs portent un sens constant dans tout le site, écrit en tête du fichier de jetons.
  Exemple : bleu = surcontrôle, braise = manque de contrôle, vert = ce qui aide.
  Chaque couleur de sens a 4 jetons : la couleur, son encre lisible sur fond clair, une teinte de fond, une teinte douce.
- Familles : papier et surfaces (`--paper`, `--surface`, `--surface-2`), encres (`--ink`, `--ink-2`, `--ink-3`),
  filets (`--line`, `--line-strong`), sens, verdicts (`--ok`, `--warn`, `--bad`), liens et focus,
  pictogrammes (`--d-ink`, `--p-*`), ombres, typographie, mise en page, mouvement.
- Un jeton = un rôle. Un composant ne choisit pas une couleur, il choisit un rôle.

## 2. Profondeur et ombres

3 hauteurs, chacune = **une ombre de contact nette + une ombre d'ambiance large**, plus un **liseré de lumière** sur l'arête haute.

```css
--edge: inset 0 1px 0 rgb(255 255 255 / 0.8);
--sh-1: 0 1px 1px rgb(16 26 38 / 0.06), 0 2px 4px -1px rgb(16 26 38 / 0.06), 0 8px 18px -10px rgb(16 26 38 / 0.16);
--sh-2: 0 1px 2px rgb(16 26 38 / 0.08), 0 6px 12px -4px rgb(16 26 38 / 0.1), 0 18px 36px -14px rgb(16 26 38 / 0.24);
--sh-3: 0 2px 4px rgb(16 26 38 / 0.1), 0 14px 28px -8px rgb(16 26 38 / 0.18), 0 32px 64px -20px rgb(16 26 38 / 0.32);
--sh-in: inset 0 1px 2px rgb(16 26 38 / 0.12), inset 0 2px 6px rgb(16 26 38 / 0.06);
```

| Hauteur | Pour quoi |
| --- | --- |
| Posé, `--sh-1` | cartes, volets, options, boutons |
| Soulevé, `--sh-2` | survol, bloc principal de l'écran |
| Flottant, `--sh-3` | fenêtres, info-bulles, menus |
| Enfoncé, `--sh-in` | option choisie, appui |

- Les ombres teintées de l'encre du site, jamais en noir pur.
- **Fond de page un ton sous les cartes** : `--paper` plus sombre que `--surface`.
- **Filets discrets** au lieu de cadres épais. Les bordures marquent ce qu'on touche.
- **Une seule hauteur par empilement** : un volet dans une carte reste à plat.
- Bouton principal en léger dégradé vertical (`--btn-top` vers `--btn-bottom`) avec liseré de lumière.

## 3. Matière

- **Grain de papier très léger** sur le fond et le bandeau d'accueil seulement :
  petite image PNG de 140 px en mosaïque. Pas de filtre SVG : trop lent au défilement.
  Cartes lisses. Grain retiré en sombre et en contraste renforcé.
- Un document à emporter s'affiche comme une feuille posée sur une seconde feuille qui dépasse par le bas.
  Jamais inclinée : une rotation déborde sur téléphone.
- Le logo est posé comme une pièce, avec sa propre ombre.

## 4. Typographie

- Texte courant en **Atkinson Hyperlegible Next**, police variable 400 à 800, romain et italique,
  conçue pour la lisibilité y compris en basse vision. Licence OFL.
- Titres dans une police qui a du caractère : **Bricolage Grotesque** sur le site « Dysrégulation émotionnelle ».
- Polices intégrées au site par `@fontsource-variable/…`, en sous-ensemble WOFF2.
  Jamais la police du système, qui change d'un appareil à l'autre.
- Corps de base : `clamp(16px, calc(16px + (100vw - 1600px) * 0.004), 24px)` sur `html`,
  texte courant à 1.1875rem soit 19 px, interligne 1.55.
- Titres en `vh` bornés (voir `hauteur-et-tailles.md`).
- Espaces insécables : avant « : ; ? ! », entre un nombre et son unité, après Mme, M., Dr, Pr.

## 5. Identité : pictogrammes et couleurs qui ont un sens

- Une illustration liée au sujet dans le bandeau d'accueil.
- Un pictogramme qui a un sens pour chaque partie ou catégorie, **dessiné à un seul endroit** (`src/art/`)
  et réutilisé partout : barre, sommaire, titres.
- Style au feutre noir avec aplat pastel décalé : voir le skill `illustrations-autonomes`.
  Encre `var(--d-ink)`, aplats `var(--p-*)`, pour que les dessins passent en sombre.
- Petite icône collée à droite du titre, à la hauteur des lettres. Jamais sur un titre.

## 6. Thème sombre

Un thème soigné, pas un négatif.

- **Une pièce plus haute est aussi plus claire** : `--surface-3` plus clair que `--surface`.
  Une ombre se voit peu sur fond foncé, la lumière porte la hauteur.
- Couleurs de sens éclaircies et lumineuses, fonds teintés en transparence (`rgb(… / 0.12)`).
- Pictogrammes : encre claire, aplats foncés, par les mêmes jetons.
- Schémas : leurs couleurs passent par des jetons. Une image exportée reste en clair.
- Sélecteur **Automatique / Clair / Sombre** dans la barre, avec une info-bulle courte (« Mode clair »).
  Le choix est appliqué avant le premier affichage (`data-theme` sur `html`) pour éviter un éclair blanc.
  Sur un site sensible, le choix vaut pour la visite et n'est gardé nulle part.
- Changement de thème : fondu court. Aucune image intermédiaire ne doit être plus claire que ses voisines
  (contrôle `scripts/qa/flash.py`).

## 7. Contraste renforcé

`@media (prefers-contrast: more)` : filets plus marqués, encre tertiaire remplacée par la secondaire, pas de grain.
Contrastes vérifiés dans chaque thème : 4,5 pour le texte, 3 pour les grands titres et les contrôles.

## 8. Impression

- Feuille `print.css`, tailles en points : le zoom de l'écran ne change rien au papier.
- Toujours le thème clair sur papier, **couleurs gardées** (`print-color-adjust: exact`).
- Ctrl + P : tout le contenu, sous-parties ouvertes, sans la navigation ni les éléments interactifs.
- Un document utile, comme un tableau à remplir, a son propre bouton et s'imprime **seul** en A4,
  en paysage s'il est large (`@page paysage`), sur une seule page.
- Vérifier en générant le PDF avec Chrome sans tête et en regardant chaque page.

## 9. Ce qui est exclu

- Verre dépoli épais, flou derrière la barre : coûteux au défilement, texte dessous illisible.
  La barre fixe est **opaque**.
- Parallaxe, rebonds marqués, animations en boucle décoratives.
- Dégradés de décoration, ombres grises identiques partout, cartes toutes pareilles.
- Étiquettes en capitales espacées au-dessus de chaque titre, numérotation décorative « 01 / 02 ».
