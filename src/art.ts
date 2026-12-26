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
  | 'ico-bubbles'
  | 'ico-loupe'
  | 'ico-question'
  | 'ico-shield'
  | 'ico-speech'
  | 'ico-sprout'
  | 'ico-team'
  | 'ico-warning'
  | 'ill-arrow'
  | 'ill-sticks';

export const art = (id: ArtId): string => files[`./art/${id}.svg`] ?? '';
