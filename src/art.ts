/**
 * Pictogrammes au feutre (trait d'encre et aplat pastel décalé).
 * Les couleurs passent par des variables CSS : --d-ink et --p-*.
 * Dessins tirés du moteur de pictogrammes du diaporama de la formation.
 */
const files = import.meta.glob('./art/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export type ArtId =
  | 'ico-book'
  | 'ico-bulb'
  | 'ico-chairs'
  | 'ico-clipboard'
  | 'ico-heart'
  | 'ico-lifebuoy'
  | 'ico-loupe'
  | 'ico-puzzle'
  | 'ico-question'
  | 'ico-shield'
  | 'ico-smile'
  | 'ico-speech'
  | 'ico-sprout'
  | 'ico-team'
  | 'ico-warning'
  | 'ill-array99'
  | 'ill-arrow'
  | 'ill-b31'
  | 'ill-b32'
  | 'ill-b33'
  | 'ill-b34'
  | 'ill-connecte'
  | 'ill-desespoir'
  | 'ill-flex'
  | 'ill-illness'
  | 'ill-m-k'
  | 'ill-menace'
  | 'ill-mme-r'
  | 'ill-novelty'
  | 'ill-seul'
  | 'ill-sickness'
  | 'ill-sticks';

export const art = (id: ArtId): string => files[`./art/${id}.svg`] ?? '';
