---
name: illustrations-autonomes
description: "Méthode et style de toute illustration de ces projets (schéma, pictogramme, personnage, graphique, frise, capture annotée, image de vidéo) pour un site, un diaporama, un document ou une vidéo. L'illustration se comprend seule, sans orateur ni notes, et suit le style au feutre noir avec aplat pastel décalé et bonhommes ronds, dessinés avec minutie et sens artistique, jamais simplistes : corps construits, mains et visages expressifs, décor soigné. Fournit une bibliothèque Python qui dessine dans ce style et un export SVG thématisable pour le mode sombre. À charger avant de dessiner, de choisir ou de corriger la moindre image, même une petite icône de titre."
---

# Illustrations autonomes, au feutre

Une illustration se comprend seule, hors contexte, par un nouveau venu.
Elle porte son titre, sa légende, sa conclusion et sa source.
Elle est dessinée dans un seul style : trait de feutre noir, un aplat pastel décalé, bonhommes ronds.

Méthode tirée de la refonte des diaporamas GALAPSY (décembre 2026), style tiré du diaporama
« Mieux comprendre pour mieux agir », appliqués au site « Dysrégulation émotionnelle ».

## Le fond : ce que porte chaque illustration

1. **Un titre qui pose la question traitée** ou affirme le fait montré.
2. **Une légende** : couleurs, formes, repères numérotés. Le même code couleur d'une illustration à l'autre.
3. **Une conclusion** : le message à retenir, dans l'image.
4. **La source et le statut des chiffres** : arrondis, illustratifs, « cas fictif ».
5. **Un texte alternatif** qui donne le contenu et le message, pas la description du dessin.

Et dans le dessin :

- **Du concret avant l'abstrait.** Un même cas fictif suivi d'un bout à l'autre comme fil conducteur.
  Sous chaque catégorie, de vrais exemples : insomnie sous « symptôme », épisode dépressif caractérisé sous « diagnostic ».
- **Les mots du public**, jamais la cuisine interne : ce qui ne parle pas au public disparaît ou s'explique.
- **Chiffres en fréquences naturelles** sur 100 personnes, en pictogrammes : le compte d'abord, le pourcentage ensuite
  (« 12 sur 20, soit 60 % »). Montrer que le point de départ compte.
- **Capture d'écran gardée entière**, avec repères numérotés posés dessus et légende numérotée à côté.
- **Analogie en étapes visuelles**, chacune avec sa valeur et sa raison, puis une bande de conclusion.
- **Ne pas répéter le texte** de la diapositive ou de la page : l'image apporte autre chose.
- **Responsive** : une version large et une version recomposée en hauteur pour téléphone. Texte jamais sous 12 px affiché.
- Réfléchir la direction artistique avant l'exécution : composition, couleur de chaque rôle, ce qui attire l'œil en premier.

## La forme : le style au feutre

Résumé ici, détail et références dans `references/style-feutre.md`.

- **Trait** d'encre presque noire `#141818`, façon feutre : épaisseur qui varie, bouts arrondis, léger tremblé,
  lignes parfois ouvertes ou croisées aux jonctions. Ni cercle parfait ni ligne à la règle.
- **Couleur** : un seul aplat pastel par dessin, posé comme un coup de feutre rapide, **décalé** de quelques pixels
  (il déborde d'un côté, laisse un liseré blanc de l'autre). Ni dégradé, ni ombre, ni texture.
- **Personnages** : bonhommes ronds et neutres, tête en cercle, buste arrondi sans cou, mains en moufle avec pouce,
  visage réduit à 2 petits tirets et un sourire. Ni cheveux, ni vêtements, ni couleur de peau.
- **Scènes** : relations simples entre 2 personnes, assises face à face ou debout avec 2 bulles.
- **Place** : petite icône collée à droite du titre, à la hauteur des lettres ; vignette de personnages en bas à droite.
  Jamais sur un titre.

## La minutie : sobre ne veut pas dire simpliste

Le style est sobre, le dessin est soigné. Chaque personnage, chaque objet est dessiné comme par un illustrateur :
proportions, geste, regard, mains, décor. Le feutre donne la matière, pas une excuse pour bâcler.

- **Trait hiérarchisé** : contour extérieur plus épais, détails intérieurs plus fins (visage, doigts, pieds de chaise, plis).
  Épaisseur proportionnelle à la taille du dessin, la même pour tout un jeu. Jamais un trait épais sur une petite icône.
- **Corps construit** : épaules marquées, tête qui peut s'incliner, bras qui partent de l'épaule, plient au coude
  et s'affinent vers le poignet, mains en moufle avec un vrai pouce et une position lisible (posée sur le genou,
  ouverte, croisées, qui désigne), jambes avec genou, pieds en forme de chaussure.
- **Posture qui raconte** : la silhouette seule doit dire l'état. Tension : épaules hautes, dos raide, mains serrées,
  tête rentrée. Détente : épaules basses, dos appuyé, mains ouvertes. Asymétrie naturelle ; jamais, par défaut,
  un personnage figé de face, bras le long du corps.
- **Visage expressif**, peu de traits mais justes : regard orienté vers l'autre ou vers l'objet, sourcils qui portent
  l'émotion, bouche dont la forme varie, petites marques de joue ou de tension quand elles aident.
  2 personnages qui se parlent se regardent.
- **Objets et décor dessinés** : chaise avec dossier, épaisseur d'assise et 4 pieds en légère perspective ;
  table avec plateau épais et couverts ; porte avec chambranle et poignée ; 1 ou 2 objets qui situent la scène.
  Une ligne de sol, une perspective cohérente.
- **Échelle et cadrage** : les personnages occupent l'image. Dans un plan large, un personnage fait au moins
  le tiers de la hauteur, sinon recadrer plus serré. Personnages et meubles à la même échelle.
- **Personnages distincts** : jamais un copier-coller. Carrure, taille, port de tête et couleur propres à chacun,
  gardés d'une image à l'autre.
- **Composition pensée avant le trait** : où va l'œil en premier, poids des masses, rythme des courbes,
  chevauchements pour la profondeur, espace libre pour le texte.

Travailler en 2 passes au moins : la mise en place (proportions, posture, composition), puis les détails
(mains, visage, objets, finesse du trait). Exemples de ce qui fait simpliste : `references/style-feutre.md`.

## Dessiner

`scripts/doodle.py` donne le trait et une base de personnages : un point de départ à enrichir pour chaque scène
(coudes, pouces, posture, regard, objets), pas un résultat. `scripts/icons.py` contient une vingtaine d'icônes de titre,
`scripts/svg_theme.py` rend un dessin thématisable pour un site (encre `var(--d-ink)`, aplats `var(--p-*)`).

```python
from doodle import Doodle, person, seated
d = Doodle(400, 260, seed=3, width=5.0, offset=(4, 3))   # offset : décalage de l'aplat
seated(d, 120, 90, R=30, fill="ciel", facing=1)           # personne assise, tournée à droite
seated(d, 280, 90, R=30, fill="sauge", facing=-1)
d.line((30, 240), (370, 240), w=4)                         # le sol, trait libre
open("scene.svg", "w").write(d.svg())                       # ou d.save("scene", 1200) pour un PNG
```

```bash
python3 svg_theme.py scene.svg --sortie src/art     # SVG du site, qui passe en sombre
```

Besoins : Python 3, numpy ; `rsvg-convert` et Pillow pour l'export PNG.

## Vérifier

- Images fixes en taille réelle aux moments les plus chargés, regardées, avant tout rendu complet.
- Chaque dessin regardé en taille réelle puis agrandi 4 fois : mains, visages, jonctions, objets.
  Question à se poser : un illustrateur signerait-il ce dessin ? Sinon, une passe de détails de plus.
- Aucun buste en goutte sans épaules, aucun bras en tube, aucune main en simple rond, aucun meuble en bâtons.
- Test final : **seule et hors contexte**, l'illustration dit-elle de quoi il s'agit, comment la lire et quoi retenir ?
- Aucun pictogramme ne chevauche un titre ou un texte.
- Aucun symbole à double lecture. Un cœur entre deux personnes se lit comme de l'amour : pour dire le lien ou le soutien,
  dessiner un maillon de chaîne. Se demander ce qu'un lecteur pourrait comprendre d'autre, surtout en soin.
- En sombre, le dessin reste lisible : encre claire, aplats foncés, par les jetons.

## Vidéos

Une vidéo seulement quand elle est pertinente, sinon une frise ou une image fixe améliorée.
Toute partie pratique (un geste, un exercice) a sa vidéo pas à pas : skill `videos-pas-a-pas`.
