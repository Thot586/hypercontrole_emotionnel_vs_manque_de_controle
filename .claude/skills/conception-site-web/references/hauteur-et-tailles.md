# Hauteur visible et tailles d'écran

La mise en page suit la largeur **et** la hauteur réellement visibles.
Un portable 1366 × 768 sous Windows n'offre qu'environ 625 px de haut à la page :
la barre des tâches et les barres du navigateur prennent le reste.

## Sommaire

1. Mesurer la bonne hauteur
2. Une mise en page qui suit la hauteur
3. Faire tenir un élément dans l'écran visible
4. Garder les boutons à portée
5. Tailles d'écran : de 320 px à la 4K
6. Contenus recomposés, pas seulement la mise en page

## 1. Mesurer la bonne hauteur

- En JavaScript, `window.innerHeight` : la fenêtre visible, barre des tâches du système
  et barres du navigateur déjà déduites. Jamais `screen.height`, qui compte l'écran entier.
- Sur téléphone, `100vh` vaut la hauteur barres du navigateur cachées : un cadre en `100vh` déborde.
  Pour un cadre plein écran : `height: 100vh; height: 100dvh;` (la 2e ligne gagne là où elle est comprise).
  `svh` pour la plus petite hauteur, quand rien ne doit être caché barres affichées.
- Clavier virtuel ouvert : `window.visualViewport.height`.
- La zone lisible commence sous la barre fixe : `bar.getBoundingClientRect().bottom`.
- Recalculer à `resize`, après `document.fonts.ready`, à `fullscreenchange`,
  et une fois 350 ms après l'ouverture : les polices et les images changent les hauteurs.

## 2. Une mise en page qui suit la hauteur

- **Titres et marges en `vh`**, bornés par `clamp` : sur un écran bas, ils rapetissent au lieu de pousser le contenu hors de l'écran.

```css
--fs-h1: clamp(2.2rem, min(1.2rem + 4.4vw, 9vh), 5.2rem);
--fs-h2: clamp(1.9rem, min(1.3rem + 2.6vw, 6.2vh), 3.6rem);
--space-v: clamp(1rem, 3.2vh, 2.5rem);
```

- **Barre plus fine sur écran bas**, une seule ligne sur téléphone à l'horizontale :

```css
:root { --nav-h: 4rem; --sub-h: 3rem; }
@media (max-height: 800px) and (min-width: 861px) { :root { --nav-h: 3.5rem; --sub-h: 2.75rem; } }
@media (max-height: 520px) { :root { --nav-h: 3.25rem; --sub-h: 0px; } }
```

- **Les ancres tombent sous la barre** : `html { scroll-padding-top: calc(var(--nav-h) + var(--sub-h) + 1rem); }`
  et `scroll-margin-top` sur les cadres qu'on rejoint.
- **Titre collé de sous-partie** statique sous 700 px de haut, pour ne pas manger l'écran.
- Toute hauteur fixe s'écrit en fonction de la barre : `calc(100vh - var(--nav-h) - var(--sub-h) - …)`.

## 3. Faire tenir un élément dans l'écran visible

Un tableau à remplir, une vidéo, un jeu, une illustration se voient en entier, avec leur légende, sans défiler.

- **Vidéo** : la largeur découle de la hauteur disponible et du format.

```css
.vid__screen {
  aspect-ratio: 16 / 9;
  max-width: calc((100vh - var(--nav-h) - var(--sub-h) - 12rem) * 16 / 9);
}
.vid--portrait .vid__screen {
  aspect-ratio: 1080 / 1180;
  max-width: calc((100vh - var(--nav-h) - var(--sub-h) - 12rem) * 1080 / 1180);
}
```

- **Tableau** : la hauteur des cases se calcule en JavaScript à partir de la place qui reste sous l'en-tête.

```ts
const fit = () => {
  if (innerWidth <= 820) return board.style.removeProperty('--cell-h'); // téléphone : cases empilées
  const below = head.getBoundingClientRect().bottom + (big ? 0 : scrollY);
  const avail = innerHeight - below - padBottom - 24;
  board.style.setProperty('--cell-h', `${Math.round(Math.max(70, Math.min(420, avail / 2 - 10)))}px`);
};
```

- **Jeu ou application intégrée** : cadre à la hauteur visible, `--game-h: innerHeight - barre - 16 px`, au moins 240 px.
- **Illustration** : `max-height` sur la hauteur visible, la légende reste dessous dans le même écran.

## 4. Garder les boutons à portée

Les boutons d'un élément restent visibles pendant qu'on s'en sert, sans remonter la page.

- Barre d'outils **attachée en haut du cadre** d'un jeu ou d'une application intégrée, plein écran compris.
- **Mode « en grand »** d'un tableau : couvre l'écran, sa barre est collée en haut, le tableau tient dessous.
- **Confirmation** (« Effacer le tableau ? ») : affichée à côté du bouton qui l'a demandée, dans l'écran.
- **Menu déroulant** : tient dans la hauteur visible et défile à l'intérieur s'il est long.
- Lancer un élément intégré cale l'écran sur son cadre : rien à chercher plus haut.
- Échap referme ce qui a été ouvert et rend le focus au bouton d'origine.

## 5. Tailles d'écran : de 320 px à la 4K

| Écran | Taille à tester |
| --- | --- |
| Petit téléphone | 320 × 568 |
| Téléphones | 375 × 667, 390 × 844 |
| Téléphone à l'horizontale | 844 × 390 |
| Tablette | 768 × 1024, 1024 × 768 |
| Portable avec barre des tâches et navigateur | 1366 × 625, 1280 × 720 |
| Portables et écrans courants | 1366 × 768, 1536 × 864, 1920 × 1080 |
| Grand écran | 2560 × 1440, puis 3840 × 2160 |

- **Aucun défilement horizontal**, jamais : `scrollWidth - innerWidth` vaut 0 partout.
- **Texte jamais sous 19 px** sur un site lu par le public, seuil du facile à lire.
  Ailleurs, jamais sous 16 px. Sur une illustration, jamais sous 12 px à la taille affichée.
- **Cibles tactiles de 44 px** au moins, élargies par un pseudo-élément si le dessin est plus petit.
- **Largeurs de lecture** bornées : texte vers 46rem, vues larges vers 96rem, marges `clamp(1rem, 0.4rem + 2.6vw, 3.5rem)`.
  En 4K, tout grandit par `rem` et `clamp`, rien ne s'étire d'un bord à l'autre.
- Mots longs : `overflow-wrap: anywhere` sur les cellules étroites, jamais de césure automatique en facile à lire.

## 6. Contenus recomposés, pas seulement la mise en page

- Chaque illustration a une version large et une version recomposée en hauteur pour téléphone,
  choisie selon la lisibilité du texte.
- Chaque vidéo a une version 16:9 et une version téléphone recomposée en hauteur (par exemple 1080 × 1180),
  choisie par `matchMedia('(max-width: 640px)')`.
- Sur téléphone, un média peut aller d'un bord à l'autre de l'écran ;
  vérifier qu'aucun parent ne le coupe (`overflow: hidden`).
- Un tableau à 2 dimensions devient une pile de cartes sur téléphone, sans perdre les intitulés.
