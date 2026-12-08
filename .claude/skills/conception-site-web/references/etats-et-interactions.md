# États des contrôles, microinteractions, clavier et glossaire

## Sommaire

1. Mouvement : durées, courbes, propriétés
2. Microinteractions qui ont un sens
3. États des contrôles
4. Le clignotement : cause et parade
5. Tactile
6. Clavier et focus
7. Mots difficiles et glossaire
8. Animations dans une application ou un jeu

## 1. Mouvement : durées, courbes, propriétés

- Durées : **100, 150, 200 ou 300 ms**, rien d'autre. Appui 100 ms, survol 150 ms, ouverture 200 ms, changement de vue 300 ms.
- Entrée en sortie douce `cubic-bezier(0.16, 1, 0.3, 1)`, sortie en accélération `cubic-bezier(0.7, 0, 0.84, 0)`,
  la sortie un peu plus courte que l'entrée.
- **Seulement `transform` et `opacity`.** Jamais `width`, `height`, `top`, `margin` : ils recalculent la page et saccadent.
  Pour déplier une sous-partie : grille `grid-template-rows: 0fr → 1fr` ou contenu en `transform`, avec la hauteur réservée.
- Jamais `transition: all`. Nommer chaque propriété.
- Ni rebond, ni élastique, ni boucle décorative.
- **Tout coupé en mouvement réduit** (`prefers-reduced-motion: reduce`) : défilement instantané, aucune transition de vue.
- Une transition CSS ne joue pas au premier affichage. Une animation `@keyframes` à l'entrée se garde
  pour un vrai changement, pas pour chaque rafraîchissement.

## 2. Microinteractions qui ont un sens

Un mouvement accompagne une action ou une progression. Sinon il n'existe pas.

- Changement de vue : glisse dans le sens du parcours.
- Curseur du volet et trait de la partie : glissent vers l'élément actif.
- Trait de progression : se remplit au défilement.
- Partie vue : sa coche apparaît une fois, à la première visite.
- Carte : soulevée au survol (`translateY(-1px)`, `--sh-2`), enfoncée à l'appui.
- Option choisie : s'enfonce (`--sh-in`) et reste enfoncée.
- Sous-partie : le chevron tourne, le contenu se dévoile de haut en bas.
- Icône qui change (thème) : fondu croisé court, seulement quand la valeur change.
- Accueil : **une seule** animation orchestrée, jouée une fois par visite.
- Rien de cela sur une page d'aide urgente.

## 3. États des contrôles

| État | Règle |
| --- | --- |
| Repos | Contraste d'au moins 3 pour le contour d'un contrôle, 4,5 pour son texte |
| Survol | Seulement dans `@media (hover: hover)`, et jamais sur un élément choisi ou inactif |
| Appui | `transform: scale(0.96)`, `--sh-in`, 100 ms. Jamais sous 0.95 |
| Focus clavier | `:focus-visible` : anneau de 2 px décalé de 2 px, couleur `--focus`, visible dans les 2 thèmes |
| Choisi | `aria-current`, `aria-pressed` ou `aria-checked`, fond et encre propres, enfoncé |
| Inactif | Ne réagit ni au survol ni à l'appui, garde un libellé lisible, `cursor: default` |
| Chargement | Largeur stable, aucune réaction à l'appui |

```css
@media (hover: hover) {
  .btn:hover:not(:disabled):not([aria-pressed='true']) { transform: translateY(-1px); box-shadow: var(--edge), var(--sh-2); }
}
.btn:active:not(:disabled) { transform: scale(0.96); box-shadow: var(--sh-in); transition-duration: 100ms; }
.btn:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
```

**Le fond et l'encre d'un état changent ensemble**, dans la même règle et à la même vitesse.
Jamais de fondu de couleur qui passe par une combinaison illisible, par exemple texte clair sur fond qui blanchit.
Si 2 états ont des couleurs très éloignées, changer sans fondu ou fondre l'opacité d'un calque.

## 4. Le clignotement : cause et parade

Cas réel du « jeu des bâtonnets » : après un clic sur « L'ordinateur » ou « Une personne », le bouton devenait blanc un instant.

- Cause : la règle de survol, plus précise que la règle de l'état choisi, gagnait pendant la transition.
  Le fond passait par le blanc avant d'atteindre la couleur choisie.
- Parade : survol exclu des éléments choisis (`:not([aria-pressed='true'])`), changement d'état instantané
  pour le fond, ou calque superposé dont seule l'opacité change.
- Contrôle : `scripts/qa/etats.py` clique les bascules et mesure le contraste à chaque image pendant 400 ms.

## 5. Tactile

- Le survol n'existe pas au doigt : un état de survol qui reste après un appui est un défaut.
  D'où `@media (hover: hover)` pour tout survol.
- `-webkit-tap-highlight-color: transparent` et un état d'appui propre.
- Cibles de 44 px, jamais 2 cibles qui se chevauchent.
- Aucune information ni action cachée derrière un survol : la définition d'un mot s'ouvre aussi au focus,
  et le mot mène au glossaire.

## 6. Clavier et focus

- Tout ce qui se fait à la souris se fait au clavier : Tab, Maj + Tab, Entrée, Espace.
- Menus : Entrée ou Espace ouvre, ↑ et ↓ déplacent, Échap referme et rend le focus au bouton.
- Fenêtres et éléments en grand : focus piégé dedans, rendu au déclencheur à la fermeture.
- Les touches de lecture écran par écran ne prennent pas Entrée et Espace quand le focus est sur un contrôle.
- Au changement de vue, le focus va au titre de la vue.
- Lien d'évitement « Aller au contenu » en premier élément.

## 7. Mots difficiles et glossaire

Règle de tous les sites : les mots difficiles sont surlignés, leur définition s'affiche au survol, un clic mène à leur entrée du glossaire.

- Dans les textes : `[[id]]` ou `[[id|mot affiché]]`. Le composant `Term` rend un lien `#g-id`.
- Info-bulle : `@floating-ui/react`, ouverture au survol (délai 120 ms, souris seulement) et au focus,
  `safePolygon` pour pouvoir y entrer, Échap referme, placement en haut qui se retourne au bord.
  Contenu : le mot, sa forme longue pour un sigle, la définition courte.
- Le glossaire est une vue. Chaque entrée a l'ancre `g-id`, une définition en facile à lire, un exemple si utile.
- Retour : la vue d'origine retient le mot d'où vient le lecteur (`sessionStorage`), le bouton Retour du navigateur y ramène.
- Le surlignage n'est jamais un soulignement : seuls les liens de phrase sont soulignés.

## 8. Animations dans une application ou un jeu

- Mouvement continu, pas une suite de sauts : une durée d'image commune (par exemple `--frame: 125ms`)
  et des courbes de glissement partagées, dans un seul fichier de mouvement.
- Plus lent qu'on ne croit : une pièce qui se déplace doit se suivre de l'œil.
- Les boutons de l'application gardent les mêmes états que ceux du site.
