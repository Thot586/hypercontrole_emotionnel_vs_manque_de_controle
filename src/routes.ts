import { parties } from './content/comment';
import type { ArtId } from './art';
import type { SceneData } from './content/types';

/**
 * Le site est découpé en vues : une vue par partie.
 * L'adresse garde une ancre simple (#surcontrole, #etats, #g-gpm…),
 * lisible partout, y compris dans un aperçu Claude.
 */
export type ViewId = 'accueil' | 'reperer' | 'surcontrole' | 'gpm' | 'tableau' | 'jeu' | 'conclusion' | 'glossaire';

export type View = {
  id: ViewId;
  volet: 0 | 1 | 2 | 3;
  /** Numéro dans le volet. */
  num?: number;
  title: string;
  short: string;
  tone: string;
  art?: ArtId;
  scene?: SceneData;
  /** Ce que contient la vue, pour le sommaire. */
  contents: { id: string; title: string }[];
};

const TONE = { oc: 'var(--oc)', uc: 'var(--uc)', neutral: 'var(--nt)' } as const;

export const VOLETS = {
  1: { num: 1, label: 'Comment', title: 'Comment accompagner' },
  2: { num: 2, label: 'Pourquoi', title: 'Pourquoi suivre une méthode systématisée ?' },
} as const;

export const VIEWS: View[] = [
  { id: 'accueil', volet: 0, title: 'Accueil', short: 'Accueil', tone: 'var(--ink)', contents: [] },
  ...parties.map(
    (p): View => ({
      id: p.id as ViewId,
      volet: 1,
      num: p.num,
      title: p.title,
      short: p.short,
      tone: TONE[p.tone],
      art: p.art,
      scene: p.scene,
      contents: [...p.sections.map((s) => ({ id: s.id, title: s.title })), { id: `rappel-${p.id}`, title: 'Question de rappel' }],
    }),
  ),
  {
    id: 'tableau',
    volet: 2,
    num: 1,
    title: 'Apports et limites d’une méthode systématisée',
    short: 'Le tableau',
    tone: 'var(--ok)',
    art: 'ico-sprout',
    contents: [
      { id: 'grille-methode', title: 'Apports et limites' },
      { id: 'rappel-tableau', title: 'Question de rappel' },
    ],
  },
  {
    id: 'jeu',
    volet: 2,
    num: 2,
    title: 'Une méthode aide-t-elle à réussir ?',
    short: 'Le jeu',
    tone: 'var(--warn)',
    art: 'ill-sticks',
    contents: [
      { id: 'hypothese-jeu', title: 'L’hypothèse' },
      { id: 'jouer', title: 'Le jeu des bâtonnets' },
      { id: 'rappel-jeu', title: 'Question de rappel' },
    ],
  },
  {
    id: 'conclusion',
    volet: 2,
    num: 3,
    title: 'Conclusion',
    short: 'Conclusion',
    tone: 'var(--ink)',
    art: 'ico-bulb',
    contents: [
      { id: 'charge', title: 'La charge cognitive' },
      { id: 'jeu-et-soin', title: 'Le jeu et le soin' },
      { id: '3-regards', title: 'Disease, illness, sickness' },
      { id: 'rappel-conclusion', title: 'Question de rappel' },
    ],
  },
  { id: 'glossaire', volet: 3, title: 'Glossaire et sources', short: 'Glossaire', tone: 'var(--warn)', art: 'ico-book', contents: [] },
];

export const viewById = Object.fromEntries(VIEWS.map((v) => [v.id, v])) as Record<ViewId, View>;

/** Ordre de lecture : les parties des 2 volets, puis le glossaire. */
export const ORDER: ViewId[] = ['reperer', 'surcontrole', 'gpm', 'tableau', 'jeu', 'conclusion'];

/** Anciennes ancres et ancres internes : vers quelle vue mènent-elles ? */
const ALIAS: Record<string, ViewId> = {
  haut: 'accueil',
  comment: 'reperer',
  pourquoi: 'tableau',
  sources: 'glossaire',
  'glossaire-liste': 'glossaire',
};

const sectionToView: Record<string, ViewId> = Object.fromEntries(VIEWS.filter((v) => v.contents.length).flatMap((v) => [[`plan-${v.id}`, v.id], ...v.contents.map((c) => [c.id, v.id])]));

export type Route = { view: ViewId; target: string | null };

export function parseHash(hash: string): Route {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) return { view: 'accueil', target: null };
  if (id in viewById) return { view: id as ViewId, target: null };
  if (id.startsWith('g-') || id.startsWith('s-')) return { view: 'glossaire', target: id };
  if (id in sectionToView) return { view: sectionToView[id], target: id };
  if (id in ALIAS) return { view: ALIAS[id], target: id === 'sources' ? 'sources' : null };
  return { view: 'accueil', target: null };
}

/** La page parente d'une vue : la partie pour une sous-partie, le glossaire pour un mot. L'accueil n'en a pas. */
export function parente({ view, target }: Route): string | null {
  if (view === 'accueil') return null;
  return target ? `#${view}` : '#accueil';
}

export function neighbours(view: ViewId): { prev: View | null; next: View | null } {
  const i = ORDER.indexOf(view);
  if (view === 'glossaire') return { prev: viewById[ORDER[ORDER.length - 1]], next: null };
  if (i < 0) return { prev: null, next: viewById[ORDER[0]] };
  return {
    prev: i > 0 ? viewById[ORDER[i - 1]] : viewById.accueil,
    next: i < ORDER.length - 1 ? viewById[ORDER[i + 1]] : viewById.glossaire,
  };
}

/** L'ancre mène-t-elle à une vue ? « #contenu » (lien d'évitement) reste une ancre ordinaire. */
export function isRouteHash(hash: string): boolean {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  return id === '' || id in viewById || id.startsWith('g-') || id.startsWith('s-') || id in sectionToView || id in ALIAS;
}
