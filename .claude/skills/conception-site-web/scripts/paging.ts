/**
 * Lecture écran par écran, pour tout site.
 *
 * Écran suivant : le premier bloc qui n'était pas entièrement visible
 * remonte juste sous la barre fixe. Si ce bloc commence déjà en haut de l'écran
 * (bloc plus haut que l'écran), la recherche descend dans ses enfants :
 * sous-partie, puis carte, ligne de tableau, paragraphe.
 * Aucun texte n'est donc ni sauté ni coupé sous la barre.
 *
 * Appuis rapides : le calcul part de la cible du saut en cours,
 * pas de la position atteinte pendant l'animation.
 *
 * Usage :
 *   const paging = createPaging({ bar: '.nav', root: 'main', openHeader: '.acc[data-open="true"] > .acc__h' });
 *   paging.pageDown(); // false si la vue est déjà en bas : ouvrir alors la partie suivante
 *   paging.pageUp();   // false si la vue est déjà en haut : ouvrir la fin de la partie précédente
 *
 * Tiré du site « Dysrégulation émotionnelle » (src/lib/paging.ts).
 */

export type PagingOptions = {
  /** Barre fixe du haut. La zone lisible commence sous elle. */
  bar?: string;
  /** Conteneur de la vue. */
  root?: string;
  /** En-têtes collants des sous-parties ouvertes : ils cachent le haut de l'écran. */
  openHeader?: string;
  /** Sous-partie ouverte qui porte un en-tête collant, et cet en-tête. */
  openSection?: string;
  sectionHeader?: string;
  /** Espace entre la barre et le haut du bloc, en px. */
  gap?: number;
  /** Un saut plus petit ne vaut pas la peine, en px. */
  minStep?: number;
  /** Recouvrement quand aucun bloc ne convient, en px. */
  overlap?: number;
};

type Box = { el: Element; top: number; bottom: number };

export function createPaging(opts: PagingOptions = {}) {
  const BAR = opts.bar ?? '.nav';
  const ROOT = opts.root ?? 'main';
  const OPEN_HEADER = opts.openHeader ?? '.acc[data-open="true"] > .acc__h';
  const OPEN_SECTION = opts.openSection ?? '.acc[data-open="true"]';
  const SECTION_HEADER = opts.sectionHeader ?? '.acc__h';
  const HEADER_CLASS = SECTION_HEADER.replace(/^\./, '');
  const GAP = opts.gap ?? 12;
  const MIN_STEP = opts.minStep ?? 48;
  const OVERLAP = opts.overlap ?? 64;

  let pending: { target: number; at: number } | null = null;

  /** Zone lisible : de la base de la barre au bas de la fenêtre visible. */
  function area() {
    const bar = document.querySelector<HTMLElement>(BAR);
    const top = bar?.getBoundingClientRect().bottom ?? 0;
    return { top, h: window.innerHeight - top };
  }

  const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

  function from(): number {
    if (pending && performance.now() - pending.at < 700 && Math.abs(window.scrollY - pending.target) > 2) {
      return pending.target;
    }
    pending = null;
    return window.scrollY;
  }

  const atBottom = () => from() >= maxScroll() - 4;
  const atTop = () => from() <= 4;

  const smooth = (): ScrollBehavior =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

  function scrollTo(y: number) {
    const target = Math.round(Math.max(0, Math.min(y, maxScroll())));
    pending = { target, at: performance.now() };
    window.scrollTo({ top: target, behavior: smooth() });
  }

  function kids(el: Element): Box[] {
    const out: Box[] = [];
    for (const c of Array.from(el.children)) {
      if (!(c instanceof HTMLElement) || c.offsetParent === null) continue;
      if (getComputedStyle(c).position === 'fixed') continue;
      const r = c.getBoundingClientRect();
      if (r.height < 1) continue;
      out.push({ el: c, top: r.top + window.scrollY, bottom: r.bottom + window.scrollY });
    }
    return out;
  }

  function breakAfter(root: Element, line: number, cut: number, depth = 0): Box | null {
    if (depth > 8) return null;
    const far = line + Math.max(MIN_STEP, (cut - line) * 0.35);
    const items = kids(root).filter((b) => !(b.el as HTMLElement).classList.contains(HEADER_CLASS));
    const cutItems = items.filter((b) => b.bottom > cut - 4);
    if (!cutItems.length) return null;
    const first = cutItems.reduce((a, b) => (b.top < a.top ? b : a));
    if (first.top > far) return first;
    const inner = breakAfter(first.el, line, cut, depth + 1);
    if (inner !== null) return inner;
    const next = cutItems.filter((b) => b !== first && b.top > far).sort((a, b) => a.top - b.top)[0];
    return next ?? null;
  }

  function stuckHeader(top: number): number {
    for (const h of Array.from(document.querySelectorAll<HTMLElement>(OPEN_HEADER))) {
      const r = h.getBoundingClientRect();
      if (r.height && Math.abs(r.top - top) < 2) return r.height;
    }
    return 0;
  }

  function stickyAbove(el: Element | null): number {
    const sec = el?.closest(OPEN_SECTION);
    if (!sec || el === sec) return 0;
    const head = sec.querySelector<HTMLElement>(SECTION_HEADER);
    return head && !head.contains(el) ? head.offsetHeight : 0;
  }

  function allTops(root: Element, depth = 0, out: number[] = []): number[] {
    if (depth > 8) return out;
    for (const b of kids(root)) {
      out.push(b.top);
      if (b.bottom - b.top > 80) allTops(b.el, depth + 1, out);
    }
    return out;
  }

  const rootEl = (): Element => document.querySelector(ROOT) ?? document.body;

  /** Descend d'un écran. Renvoie false si la vue est déjà en bas. */
  function pageDown(): boolean {
    if (atBottom()) return false;
    const { top, h } = area();
    const cur = from();
    const line = cur + top;
    const cut = cur + top + h;
    const hidden = stuckHeader(top);
    const b = breakAfter(rootEl(), line + hidden, cut);
    const lift = b ? stickyAbove(b.el) : 0;
    const next = b && b.top - top - lift - GAP > cur + MIN_STEP ? b.top - top - lift - GAP : cur + h - hidden - OVERLAP;
    scrollTo(next);
    return true;
  }

  /** Remonte d'un écran. Renvoie false si la vue est déjà en haut. */
  function pageUp(): boolean {
    if (atTop()) return false;
    const { top, h } = area();
    const cur = from();
    const hidden = stuckHeader(top);
    const line = cur + top + hidden;
    const wanted = line - h + hidden + GAP;
    const tops = allTops(rootEl())
      .filter((t) => t >= wanted && t < line - MIN_STEP)
      .sort((a, b) => a - b);
    const next = tops.length ? tops[0] - top - GAP : cur - h + OVERLAP;
    scrollTo(next);
    return true;
  }

  return { pageDown, pageUp, atTop, atBottom };
}
