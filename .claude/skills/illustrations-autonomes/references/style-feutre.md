# Le style au feutre, en détail

Retenu par le propriétaire à partir du diaporama « Mieux comprendre pour mieux agir : astuces pour capter les vrais besoins »
(décembre 2026), surtout les bonhommes en bas à droite des diapositives et la petite icône à côté du titre.
Références montrées : diapositive « Les entretiens » (2 personnes assises face à face, aplat bleu, presse-papiers à côté du titre)
et diapositive « Le questionnaire » (2 personnes et 2 bulles qui se chevauchent, aplat vert).
Le garçon à la loupe du même diaporama est d'un autre style : il n'est pas un modèle.

## Trait

- Encre presque noire, environ `#141818`. En sombre, encre claire `#e4e9ee` par le jeton `--d-ink`.
- Épaisseur qui varie le long du trait, bouts arrondis, léger tremblé.
- Lignes parfois ouvertes ou qui se croisent aux jonctions, comme un vrai feutre.
- Bras et jambes tracés par 2 lignes presque parallèles.
- Ni cercle parfait ni ligne à la règle.

## Couleur

- **Un seul aplat pastel par dessin**, une teinte par thème.
- Posé comme un coup de feutre rapide et **décalé** de quelques pixels par rapport au trait :
  il déborde d'un côté, laisse un liseré blanc de l'autre.
- Ni dégradé, ni ombre, ni texture. Fond blanc ou fond de la page.

| Nom | Clair | Sombre | Rôle dans le site « Dysrégulation émotionnelle » |
| --- | --- | --- | --- |
| `ciel` | `#B6D3F0` | `#2f4d72` | surcontrôle |
| `gris` | `#C8D9EB` | `#34485e` | neutre, structure |
| `sauge` | `#C1DECB` | `#2e5442` | équipe, ce qui aide |
| `menthe` | `#C8E6E2` | `#2b5752` | méthode, GPM |
| `peche` | `#F6D2C2` | `#6b3d2c` | manque de contrôle |

Le rôle de chaque teinte se fixe au début d'un projet et ne change plus.

## Personnages

- Bonhommes ronds et neutres : tête en cercle, corps en buste arrondi sans cou, mains en moufle avec pouce.
- Visage réduit à 2 petits tirets et un sourire en arc ou une bouche ouverte, parfois sans visage.
- Ni cheveux, ni vêtements, ni couleur de peau : le genre et l'origine restent ouverts.
- Expressions par peu de moyens : sourcils qui montent, bouche droite ou en arc, traits en zigzag autour de la tête
  pour la tension, bulles.
- Un même personnage garde sa couleur d'une image à l'autre : Mme R. en bleu, le soignant en vert.

## Scènes

- Relations simples entre 2 personnes : assises face à face sur des chaises au trait fin, ou debout avec 2 bulles
  qui se chevauchent.
- Peu d'objets, au même trait et avec le même aplat décalé : presse-papiers à cases cochées un peu incliné,
  pouce levé dans un cercle, nuage de pensée, bulles, loupe, porte, table.
- Un décor réduit à ce qui situe la scène : une porte et une plaque « Salle à manger », une table.

## Place dans une page ou une diapositive

- Petite icône collée à droite du titre, à la hauteur des lettres.
- Vignette de personnages en bas à droite, environ un sixième de la hauteur de la diapositive, sans cadre.
- Jamais par-dessus un titre ou un texte.

## Bibliothèque

| Fonction | Ce qu'elle dessine |
| --- | --- |
| `Doodle(w, h, seed, width, offset)` | La toile : `seed` fixe le tremblé, `width` l'épaisseur, `offset` le décalage de l'aplat |
| `d.line(p1, p2)`, `d.path(points)`, `d.arc(…)` | Traits libres |
| `d.circle(cx, cy, r, fill=…)`, `d.rrect(x, y, w, h, r, fill=…)` | Formes avec aplat décalé |
| `d.fill(points, couleur)` | Aplat seul |
| `person(d, x, y, R, fill, arms, mouth, brows, lean)` | Personnage de face, en buste |
| `seated(d, x, y, R, fill, facing, arm, slump)` | Personnage assis de profil, sur sa chaise |
| `face(d, cx, cy, R, T, mouth, eyes, brows)` | Visage seul, pour les gros plans |
| `d.svg()`, `d.save(nom, largeur_px)` | Export SVG, ou PNG recadré |
| `icons.ico_*()` | Icônes de titre : question, presse-papiers, loupe, balance, bulles, équipe, bouclier, cœur… |
