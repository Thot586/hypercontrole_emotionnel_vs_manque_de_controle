/**
 * Types des contenus du guide.
 *
 * Syntaxe des textes :
 * - **mot** : gras ;
 * - [[id]] ou [[id|texte affiché]] : mot du glossaire, surligné, avec sa définition au survol.
 * Une phrase par chaîne : chaque phrase s'affiche sur sa propre ligne.
 */
import type { ArtId } from '../art';

/** Couleur d'une partie : surcontrôle, manque de contrôle ou neutre. */
export type Tone = 'oc' | 'uc' | 'neutral';

export type Verdict = 'aide' | 'nuit' | 'prudence';

/**
 * Image peinte de public/img/. `alt` dit ce qui se passe et ce que la personne ressent.
 * `legende` s'affiche sous l'image.
 */
export type SceneData = { src: string; alt: string; legende?: string };

export type Block =
  | { kind: 'text'; lines: string[] }
  | { kind: 'list'; title?: string; items: string[] }
  | { kind: 'say'; title?: string; say: string[]; avoid: string[] }
  | {
      kind: 'steps';
      title?: string;
      steps: { title: string; lines: string[]; say?: string }[];
    }
  | {
      kind: 'compare';
      title?: string;
      rows: { label: string; oc: string[]; uc: string[] }[];
    }
  | {
      kind: 'effects';
      title?: string;
      /** Pour chaque profil : l'effet, puis 1 phrase par ligne. */
      rows: { gesture: string; oc: [Verdict, ...string[]]; uc: [Verdict, ...string[]] }[];
    }
  | { kind: 'cards'; title?: string; cards: { title: string; art?: ArtId; lines: string[] }[] }
  | { kind: 'exercises'; items: Exercise[] }
  | { kind: 'states'; states: CrisisState[] }
  | { kind: 'example'; title: string; lines: string[] }
  | { kind: 'note'; tone: 'info' | 'alerte'; lines: string[] }
  | { kind: 'figure99' }
  | { kind: 'cases' };

/** Vidéo pas à pas : chaque étape a son repère dans le temps et son texte complet. */
export type Video = {
  src: string;
  poster: string;
  /** Version recomposée en hauteur, pour les téléphones tenus droits. */
  portrait?: { src: string; poster: string };
  title: string;
  steps: { t: number; label: string; title: string; lines: string[] }[];
};

export type Exercise = {
  id: string;
  title: string;
  art?: ArtId;
  scene?: SceneData;
  video?: Video;
  frames?: { scene: SceneData; caption: string }[];
  when: string;
  how: string[];
  example: string[];
  ideas?: string[];
};

export type CrisisState = {
  id: string;
  name: string;
  scene: SceneData;
  feels: string[];
  team: string[];
};

export type Section = {
  id: string;
  title: string;
  summary: string;
  art?: ArtId;
  /** Vrai : en haut de la partie, sans volet. Pour ce qui touche à la sécurité de la personne. */
  toujoursOuverte?: true;
  blocks: Block[];
};

export type Part = {
  id: string;
  num: number;
  tone: Tone;
  /** Titre complet de la partie. */
  title: string;
  /** Titre court, pour la barre de navigation. */
  short: string;
  /** Pictogramme de la partie, ou portrait de la personne suivie. */
  art?: ArtId;
  scene?: SceneData;
  lead: string[];
  intro?: Block[];
  sections: Section[];
};
