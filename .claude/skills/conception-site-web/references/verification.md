# Vérifier en images et par scripts

Un site se vérifie en le regardant, à toutes les tailles, dans les 2 thèmes.
Les scripts trouvent ce qu'un œil rate ; les captures montrent ce qu'un script ne juge pas.

## Préparer

```bash
npm run build
npx vite preview --port 4173 &     # ou le serveur du projet
pip install playwright pillow --break-system-packages   # si besoin ; Chrome du système utilisé s'il existe
```

Les scripts sont dans `scripts/qa/` de ce skill. Chacun s'arrête avec le code 1 s'il trouve un défaut.

## Les contrôles

| Script | Ce qu'il vérifie | Exemple |
| --- | --- | --- |
| `tailles.py` | De 320 × 568 à 2560 × 1440, portable avec barre des tâches compris : débordement horizontal, texte sous 19 px, cibles sous 44 px, erreurs JavaScript ; une capture par vue et par taille | `python3 tailles.py --vues accueil,reperer,tableau --sortie qa/tailles` |
| `ecran_suivant.py` | Entrée jusqu'au bout d'une vue : la page bouge à chaque appui, aucune ligne coupée sous la barre, la partie suivante s'ouvre ; puis ← rouvre la vue à sa fin | `python3 ecran_suivant.py --vue gpm --taille 1366x625 --ouvrir "Tout ouvrir"` |
| `etats.py` | Survol de chaque contrôle en clair et en sombre : contraste, inactif qui réagit, curseur ; puis clic des bascules et contraste à chaque image pendant 400 ms | `python3 etats.py --vues accueil,surcontrole --bascules "surcontrole\|.acc__btn" --theme "theme:clair:sombre"` |
| `flash.py` | Navigation filmée en sombre : image nettement plus claire que ses voisines | `python3 flash.py --theme "theme:sombre" --clics 'a[href="#tableau"]'` |
| `survol_css.py` | Règles `:hover` écrites hors de `@media (hover: hover)` | `python3 survol_css.py src/styles` |
| `check-text.mjs` (skill `ecriture-sans-formules`) | Textes du site : formulations refusées, FALC, tiret cadratin | `npm run check:text` |

Un défaut signalé se corrige dans le site, pas dans le script. Une exclusion (`--ignorer`) se justifie par écrit.

## Regarder les captures

- Ouvrir les captures et les regarder vraiment : alignements, coupures, chevauchements, pictogramme sur un titre,
  texte illisible sur une image, éléments qui ne tiennent pas dans la hauteur visible.
- Pour comparer, assembler une planche : 2 ou 3 tailles côte à côte, ou avant et après.
- Tailles minimales à regarder à chaque livraison : 390 × 844 et 1440 × 900, en clair et en sombre.
  Pour une refonte : toute la matrice, plus 844 × 390 et 1366 × 625.
- Pour un détail d'état (survol, appui, focus), capturer pendant l'état : `page.hover`, `page.mouse.down`, `page.keyboard.press('Tab')`.

## Contrôles à la main, rapides

- Retour du navigateur après un changement de vue : même vue, même position.
- Ancre d'une sous-partie collée dans la barre d'adresse : la sous-partie s'ouvre et se cale.
- Mouvement réduit (`reduced_motion="reduce"` dans le contexte Playwright) : plus aucune transition.
- Contraste renforcé : `forced_colors` et `prefers-contrast` dans les outils du navigateur.
- Au doigt (`has_touch=True, is_mobile=True`) : aucun état de survol ne reste après un appui.
- Impression : PDF généré par Chrome sans tête, chaque page regardée.

```bash
google-chrome --headless --print-to-pdf=/tmp/page.pdf --no-pdf-header-footer "http://localhost:4173/#tableau"
```

## Ce que la vérification a déjà trouvé

- Un bouton qui clignote en blanc après un clic : survol plus précis que l'état choisi.
- Un état de survol resté collé au doigt sur téléphone.
- Une vidéo coupée sur téléphone par un parent en `overflow: hidden`.
- Le bouton plein écran d'un jeu hors de l'écran au lancement : il fallait remonter.
- Un texte de sous-titre qui se coupe au mauvais endroit sur la version téléphone d'une vidéo.
- Des libellés de barre à 16 ou 17 px et des cibles de 40 px, sous les seuils du projet.
