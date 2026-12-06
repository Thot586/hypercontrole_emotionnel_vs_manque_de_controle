/**
 * Lecture écran par écran.
 * Le saut s'arrête au début d'un bloc (sous-partie, étape, carte) quand c'est possible :
 * aucun bloc n'est coupé en haut de l'écran.
 */
const BLOCKS = [
  '.view > *',
  '.part__body > *',
  '.acc',
  '.acc__inner > *',
  '.step',
  '.state',
  '.exo',
  '.card',
  '.cmp tbody tr',
  '.point',
  '.toc__volet',
  '.toc-card',
  '.gloss__item',
  '.quad tbody tr',
  '.say',
  '.frames',
].join(',');

function area() {
  const nav = document.querySelector<HTMLElement>('.nav');
  const top = nav?.offsetHeight ?? 0;
  return { top, h: window.innerHeight - top };
}

function tops(): number[] {
  const y = window.scrollY;
  const out: number[] = [];
  document.querySelectorAll<HTMLElement>(BLOCKS).forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.height > 0 && el.offsetParent !== null) out.push(Math.round(r.top + y));
  });
  return [...new Set(out)].sort((a, b) => a - b);
}

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
export const atBottom = () => window.scrollY >= maxScroll() - 4;
export const atTop = () => window.scrollY <= 4;

const smooth = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

/** Descend d'un écran. Renvoie false si la vue est déjà en bas. */
export function pageDown(): boolean {
  if (atBottom()) return false;
  const { top, h } = area();
  const cur = window.scrollY;
  const line = cur + top; // haut de la zone visible, dans la page
  const gap = 14;
  const candidates = tops().filter((t) => t > line + h * 0.35 && t <= line + h - 24);
  let next = candidates.length ? candidates[candidates.length - 1] - top - gap : cur + h - 64;
  if (next <= cur + 24) next = cur + h - 64;
  window.scrollTo({ top: Math.min(next, maxScroll()), behavior: smooth() });
  return true;
}

/** Remonte d'un écran. Renvoie false si la vue est déjà en haut. */
export function pageUp(): boolean {
  if (atTop()) return false;
  const { top, h } = area();
  const cur = window.scrollY;
  const line = cur + top;
  const gap = 14;
  const candidates = tops().filter((t) => t >= line - h + 24 && t < line - h * 0.35);
  let next = candidates.length ? candidates[0] - top - gap : cur - h + 64;
  if (next >= cur - 24) next = cur - h + 64;
  window.scrollTo({ top: Math.max(next, 0), behavior: smooth() });
  return true;
}
