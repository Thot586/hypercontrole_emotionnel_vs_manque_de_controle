# Navigation écran par écran

Le site se lit comme un diaporama : une vue à la fois, un écran à la fois, et l'on sait toujours où l'on est.

## Sommaire

1. Vues et adresses
2. Lecture écran par écran
3. Repères : savoir où l'on est
4. Ne jamais surcharger une vue
5. Code de référence

## 1. Vues et adresses

- **Une vue par partie.** Jamais tout le guide d'un coup. Un seul fichier liste les vues et leur ordre
  (`src/routes.ts`), avec pour chacune : identifiant, volet, numéro, titre, titre court, couleur, contenu.
- **Ancre simple dans l'adresse**, lisible partout, y compris dans un aperçu Claude où le chemin ne change pas :
  - `#surcontrole` ouvre une partie ;
  - `#etats` ouvre la partie qui contient cette sous-partie, déplie la sous-partie et s'y cale ;
  - `#g-gpm` ouvre l'entrée du glossaire.
- **Retour et Suivant du navigateur** : même vue, même position de lecture.
  Avant chaque changement de vue, la position courante est gardée dans l'historique
  (`history.replaceState({ y: scrollY })`), puis `pushState` pour la nouvelle vue.
  Sur `popstate`, la vue revient et `scrollTo(y)` rend la position.
- **Changement de vue** : glisse dans le sens du parcours avec `document.startViewTransition`
  (`data-dir="next"` ou `"prev"`), instantané en mouvement réduit.
  Le focus va au titre de la nouvelle vue (`tabindex="-1"`) pour le lecteur d'écran.
- **Premier affichage** : attendre `document.fonts.ready`, puis rejoindre la cible de l'adresse.
  Sinon la position est calculée avec la police de secours et tombe à côté.
- Exemple complet : `src/hooks/useRouter.ts` du site « Dysrégulation émotionnelle ».

## 2. Lecture écran par écran

### Les touches

| Touche | Effet |
| --- | --- |
| Entrée, Espace, →, Page suivante | Un écran plus bas ; en bas de la vue, la partie suivante s'ouvre en haut |
| ←, Maj + Espace, Page précédente | Un écran plus haut ; en haut de la vue, la partie précédente s'ouvre à sa fin |

Les touches ne s'appliquent pas quand le lecteur écrit (champ, zone de texte, éditable),
quand le focus est sur un contrôle pour Entrée et Espace (le contrôle garde son action),
dans un lecteur vidéo (les touches pilotent la vidéo), en plein écran,
dans un menu ouvert ou un élément agrandi. Modificateurs Alt, Ctrl, Cmd : laisser au navigateur.

Le même mouvement existe en bouton dans la barre : « Écran suivant ».
Au bas de la vue, ce bouton devient « Partie suivante », fond et encre changeant ensemble.

### L'algorithme : s'arrêter au début d'un bloc

Un saut d'écran fixe coupe un paragraphe sous la barre ou saute une ligne.
`scripts/paging.ts` fait mieux :

1. Zone lisible = de la base de la barre fixe au bas de la fenêtre (`innerHeight`).
2. Chercher le premier bloc qui n'était pas entièrement visible.
3. S'il commence assez bas, le remonter juste sous la barre, à 12 px.
4. S'il commence déjà en haut, parce qu'il est plus haut que l'écran,
   descendre dans ses enfants : sous-partie, carte, ligne de tableau, paragraphe.
5. Un bloc qui commence dans le premier tiers de l'écran ferait un saut trop court :
   la recherche continue dans ses enfants.
6. Sous une sous-partie ouverte, son titre collé cache le haut de l'écran : en tenir compte.
7. Sans bloc utile, descendre d'un écran moins 64 px de recouvrement.
8. Appuis rapides : partir de la cible du saut en cours, pas de la position atteinte pendant l'animation.
9. Défilement doux, instantané en mouvement réduit.

En remontant, le nouvel écran se termine là où commençait l'écran actuel,
et commence au début de bloc le plus proche.

Résultat : aucun texte n'est sauté ni coupé sous la barre, quelle que soit la taille d'écran.

### Brancher

```ts
import { createPaging } from './lib/paging';
const paging = createPaging({ bar: '.nav', root: 'main', openHeader: '.acc[data-open="true"] > .acc__h' });

window.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || typing(e.target)) return;
  if (e.target instanceof Element && e.target.closest('video, .vid')) return;
  if (document.fullscreenElement || document.querySelector('.is-big, .is-max, [role="menu"]:not([hidden])')) return;
  const onControl = e.target instanceof Element && !!e.target.closest('a, button, summary, [role="button"], [tabindex]:not([tabindex="-1"])');
  const fwd = e.key === 'ArrowRight' || e.key === 'PageDown' || ((e.key === 'Enter' || e.key === ' ') && !e.shiftKey && !onControl);
  const back = e.key === 'ArrowLeft' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey && !onControl);
  if (!fwd && !back) return;
  e.preventDefault();
  if (fwd && !paging.pageDown() && next) go(`#${next.id}`);
  if (back && !paging.pageUp() && prev) go(`#${prev.id}`, { end: true });
});
```

`go(…, { end: true })` ouvre la partie précédente à sa fin, pour remonter écran par écran.

## 3. Repères : savoir où l'on est

- **Barre fixe opaque, sans flou.** Le flou coûte cher au défilement et rend le texte dessous illisible.
  Contenu : marque du site, volets en segments, parties numérotées, « Écran suivant », précédent et suivant,
  thème, glossaire.
- **Curseur qui glisse** vers le volet et la partie actifs (`transform: translateX`, 200 ms).
- **Trait de progression** sous la barre : `scaleX(scrollY / (scrollHeight - innerHeight))`,
  mis à jour au défilement et par `ResizeObserver` sur le corps.
- **Parties vues cochées** dans la barre et dans le sommaire, gardées pour la visite (`sessionStorage`),
  la coche apparaît une fois, avec une petite animation, à la première visite de la partie.
  Sur un sujet sensible, rien n'est gardé au-delà de la visite.
- **Titre de la sous-partie ouverte collé sous la barre** (`position: sticky; top: calc(var(--nav-h) + var(--sub-h) + 1px)`),
  pour garder le contexte en lisant le détail. Sur un écran de moins de 700 px de haut, il redevient statique.
- **Fil d'Ariane** discret en haut de vue, et « Partie précédente » et « Partie suivante » en bas de vue.
- **Sur téléphone** : la liste des parties devient un menu déroulant « 2 Surcontrôle ▾ », qui tient dans
  la hauteur visible et défile à l'intérieur s'il est long.
- **Sommaire** : déplie les étapes du chapitre ouvert, met en évidence l'étape affichée,
  marque les étapes vues et défile seul jusqu'à la page en cours.
- **Dans une vidéo ou une animation** : barre d'étapes cliquable, étape en cours marquée, étapes passées cochées.

## 4. Ne jamais surcharger une vue

- L'information principale en haut, en une phrase, puis le reste.
- Le détail secondaire dans des sous-parties repliables. Le titre de chaque sous-partie dit ce qu'elle contient,
  un résumé d'une ligne le complète.
- **Une seule sous-partie ouverte à la fois.** En ouvrir une referme les autres, et l'écran se cale sur son titre,
  juste sous la barre, une fois la page redessinée (2 `requestAnimationFrame`).
  « Tout ouvrir » reste possible pour l'impression ou la lecture continue.
- Une idée par écran ou par illustration. Un tableau long se découpe en plusieurs tableaux titrés.
- Les compteurs, les consignes d'usage et les annonces de contenu n'ont pas leur place :
  la structure se voit, elle ne se décrit pas.

## 5. Code de référence

- `scripts/paging.ts` : lecture écran par écran, à copier dans `src/lib/`.
- Site « Dysrégulation émotionnelle » : `src/App.tsx` (touches), `src/hooks/useRouter.ts` (vues, historique),
  `src/components/NavBar.tsx` (barre, curseurs, progression), `src/components/Part.tsx` (sous-parties, calage).
