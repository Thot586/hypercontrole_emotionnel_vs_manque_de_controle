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
- Expressions en peu de traits, mais justes et soignés : regard orienté, sourcils qui montent ou se froncent,
  bouche droite, en arc, ouverte ou ondulée, traits en zigzag autour de la tête pour la tension, bulles.
- Corps construit malgré la simplicité : épaules, coude, poignet qui s'affine, moufle avec un vrai pouce,
  genou, pied en forme de chaussure. La posture porte l'émotion autant que le visage.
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

## Minutie : ce qui fait simpliste, et la parade

Le propriétaire a jugé certains personnages « très simplistes » (site « Dysrégulation émotionnelle », décembre 2026) :
même au feutre, le dessin doit être minutieux dans les détails et très artistique.

| Simpliste | Soigné |
| --- | --- |
| Buste en goutte, sans épaules | Épaules marquées, carrure propre au personnage, tête qui s'incline |
| Bras en tube du cou à la hanche | Bras qui part de l'épaule, plie au coude, s'affine au poignet |
| Main en simple rond | Moufle avec pouce, dans une position qui a un sens : sur le genou, ouverte, croisée, qui montre |
| Personnage figé de face, symétrique | Trois quarts ou profil, poids sur un côté, geste en cours |
| Personnages identiques, copiés | Chacun sa taille, sa carrure, son port de tête, gardés d'une image à l'autre |
| Groupe de silhouettes toutes pareilles | Personnes qui se chevauchent, de tailles et d'attitudes différentes, qui regardent quelque chose |
| Chaise en bâtons épais | Dossier, épaisseur d'assise, 4 pieds fins en légère perspective |
| Table en rectangle | Plateau épais, pieds, assiettes, verres, une nappe ou un objet qui situe le repas |
| Trait aussi épais sur une icône que sur une grande scène | Épaisseur proportionnelle à la taille, détails intérieurs plus fins que le contour |
| Personnages minuscules dans un plan large | Plan recadré : un personnage fait au moins le tiers de la hauteur de l'image |
| Visage réduit au même sourire partout | Regard, sourcils et bouche accordés au moment de la scène |

Méthode :

1. Mise en place : proportions, posture, regard, composition, place du texte. Croquis rapide de chaque pose avant le trait final.
2. Détails : mains, visage, jonctions des membres, objets, finesse du trait.
3. Regard critique en taille réelle et agrandi 4 fois, comparé aux références du style.
4. Une passe de plus tant qu'un détail sonne bâclé. Question finale : un illustrateur signerait-il ce dessin ?
