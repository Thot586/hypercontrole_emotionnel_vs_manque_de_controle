---
name: illustrations-autonomes
description: "Méthode et style de toute illustration de ces projets (schéma, pictogramme, personnage, graphique, frise, capture annotée, image de vidéo) pour un site, un diaporama, un document ou une vidéo. L'illustration se comprend seule, sans orateur ni notes, et suit le style au feutre noir avec aplat pastel décalé et bonhommes ronds. Fournit une bibliothèque Python qui dessine dans ce style et un export SVG thématisable pour le mode sombre. À charger avant de dessiner, de choisir ou de corriger la moindre image, même une petite icône de titre."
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

## Dessiner

`scripts/doodle.py` dessine dans ce style, `scripts/icons.py` contient une vingtaine d'icônes de titre prêtes,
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
- Test final : **seule et hors contexte**, l'illustration dit-elle de quoi il s'agit, comment la lire et quoi retenir ?
- Aucun pictogramme ne chevauche un titre ou un texte.
- En sombre, le dessin reste lisible : encre claire, aplats foncés, par les jetons.

## Vidéos

Une vidéo seulement quand elle est pertinente, sinon une frise ou une image fixe améliorée.
Toute partie pratique (un geste, un exercice) a sa vidéo pas à pas : skill `videos-pas-a-pas`.
