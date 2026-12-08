# Le lecteur sur le site

Fichiers prêts : `assets/lecteur/VideoPlayer.tsx` (React) et `assets/lecteur/video.css`.
Ils utilisent les jetons du skill `conception-site-web` (`--paper-2`, `--sh-1`, `--r-m`, `--nav-h`, `--sub-h`, `--gutter`),
un composant `Icon` (`replay`, `download`) et la fonction `fr` qui pose les espaces insécables.

## Données

```ts
export type Video = {
  src: string;            // './video/big3.mp4'
  poster: string;         // './video/big3-affiche.jpg'
  portrait?: { src: string; poster: string };   // version téléphone
  title: string;
  steps: { t: number; label: string; title: string; lines: string[] }[];
};
```

`steps` : une entrée par scène, avec son temps de départ en secondes, une étiquette courte pour le bouton
(« Avant », « 1 Se pencher »), un titre, et les lignes du texte complet.
Les temps suivent les durées de `SCENES` dans `page.py` : à recaler après chaque changement de durée.

## Comportement

- `<video controls playsInline preload="metadata">` avec l'affiche. Lecture d'une traite.
- Sous la vidéo, la liste des étapes en boutons : un clic va au temps de l'étape et lance la lecture.
  L'étape en cours a `aria-current="step"`, les étapes passées sont marquées.
- Sous les étapes : l'étiquette et le titre de l'étape en cours.
- À la fin : « Revoir la vidéo ». Toujours : « Télécharger la vidéo », qui télécharge le format affiché.
- « Texte de la vidéo » repliable, étape par étape.
- Version téléphone choisie par `matchMedia('(max-width: 640px)')`, suivie si l'écran tourne.

## Mise en page

- La vidéo et sa barre tiennent dans la hauteur visible :
  `max-height: calc(100vh - var(--nav-h) - var(--sub-h) - 12rem)` et largeur déduite du format.
- Sur téléphone, la version en hauteur va jusqu'aux bords de la carte. Vérifier qu'aucun parent ne la coupe
  (`.exo:has(.vid--portrait) { overflow: visible; }`).
- Les touches de lecture écran par écran ignorent `video` et `.vid` : la vidéo garde Espace et les flèches.

## Texte de la vidéo

Il reprend chaque étape en facile à lire. Les paroles des bulles se décrivent au lieu d'être citées
quand elles contiennent un mot exclu du site (« on ») :
« Le soignant propose de faire les 4 gestes ensemble. », « Mme R. est d'accord. »
