/**
 * Lecture écran par écran.
 *
 * Écran suivant : le premier bloc qui n'était pas entièrement visible
 * remonte juste sous la barre. Si ce bloc commence déjà en haut de l'écran
 * (bloc plus haut que l'écran), la recherche descend dans ses enfants :
 * sous-partie, puis carte, ligne de tableau, paragraphe…
 * Aucun texte n'est donc ni sauté ni coupé sous la barre.
 *
 * Appuis rapides : le calcul part de la cible du saut en cours,
 * pas de la position atteinte pendant l'animation.
 */

const GAP = 12; // espace entre la barre et le haut du bloc
const MIN_STEP = 48; // un saut vers un bloc plus proche ne vaut pas la peine

let pending: { target: number; at: number } | null = null;

/** Le bas de la barre fixe. Dans une fenêtre très basse, la barre défile avec la page : 0. */
export const basDeLaBarre = () => Math.max(0, document.querySelector('.nav')?.getBoundingClientRect().bottom ?? 0);

function area() {
  const top = basDeLaBarre();
  return { top, h: window.innerHeight - top };
}

// Le recouvrement reste proportionné dans une fenêtre basse.
const pas = (hauteur: number) => Math.max(1, hauteur - Math.min(64, Math.floor(hauteur / 3)));

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

/** Position de départ : la cible du saut en cours, s'il n'est pas fini. */
function from(): number {
  if (pending && performance.now() - pending.at < 700 && Math.abs(window.scrollY - pending.target) > 2) {
    return pending.target;
  }
  pending = null;
  return window.scrollY;
}

/** La vue est lue jusqu'au bout. Sous elle, il ne reste que le pied de page. */
export const atBottom = () => {
  const fin = root().getBoundingClientRect().bottom + window.scrollY;
  return from() + window.innerHeight >= Math.min(fin, document.documentElement.scrollHeight) - 4;
};
export const atTop = () => from() <= 4;

const smooth = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

function scrollTo(y: number) {
  const target = Math.round(Math.max(0, Math.min(y, maxScroll())));
  pending = { target, at: performance.now() };
  window.scrollTo({ top: target, behavior: smooth() });
}

type Box = { el: Element; top: number; bottom: number };

/** Enfants visibles d'un élément, en coordonnées de page. */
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

/**
 * Haut du premier bloc qui dépasse la ligne `cut`, et qui commence après `line + MIN_STEP`.
 * Descend dans les enfants tant que le bloc trouvé commence trop haut.
 */
function breakAfter(root: Element, line: number, cut: number, depth = 0): Box | null {
  if (depth > 8) return null;
  // Un bloc qui commence dans le premier tiers de l'écran ferait un saut trop court :
  // la recherche continue alors dans ses enfants.
  const far = line + Math.max(MIN_STEP, (cut - line) * 0.35);
  const items = kids(root).filter((b) => !(b.el as HTMLElement).classList.contains('acc__h'));
  // Un bloc qui commence sous l’écran ne peut pas servir de repère : il ferait sauter du contenu.
  const cutItems = items.filter((b) => b.top <= cut && b.bottom > cut - 4);
  if (!cutItems.length) return null;
  const first = cutItems.reduce((a, b) => (b.top < a.top ? b : a));
  if (first.top > far) return first;
  // Le bloc commence en haut de l'écran : chercher dans ses enfants.
  const inner = breakAfter(first.el, line, cut, depth + 1);
  if (inner !== null) return inner;
  // Pas d'enfant utile : essayer le bloc suivant de même niveau.
  const next = cutItems.filter((b) => b !== first && b.top > far).sort((a, b) => a.top - b.top)[0];
  return next ?? null;
}

/** En-tête collant d'une sous-partie ouverte, s'il est accroché sous la barre. */
function stuckHeader(top: number): number {
  for (const h of Array.from(document.querySelectorAll<HTMLElement>('.acc[data-open="true"] > .acc__h'))) {
    const r = h.getBoundingClientRect();
    if (r.height && Math.abs(r.top - top) < 2 && getComputedStyle(h).position === 'sticky') return r.height;
  }
  return 0;
}

/** Hauteur de l'en-tête collant de la sous-partie ouverte qui contient `el`. */
function stickyAbove(el: Element | null): number {
  const acc = el?.closest('.acc[data-open="true"]');
  if (!acc || el === acc) return 0;
  const head = acc.querySelector<HTMLElement>('.acc__h');
  return head && !head.contains(el) && getComputedStyle(head).position === 'sticky' ? head.offsetHeight : 0;
}

/** Tous les débuts de blocs, à toutes les profondeurs utiles. */
function allTops(root: Element, depth = 0, out: number[] = []): number[] {
  if (depth > 8) return out;
  for (const b of kids(root)) {
    out.push(b.top);
    if (b.bottom - b.top > 80) allTops(b.el, depth + 1, out);
  }
  return out;
}

function root(): Element {
  return document.querySelector('main') ?? document.body;
}

/** Descend d'un écran. Renvoie false si la vue est déjà en bas. */
export function pageDown(): boolean {
  if (atBottom()) return false;
  const { top, h } = area();
  const cur = from();
  const line = cur + top; // haut de la zone lisible, dans la page
  const cut = cur + top + h; // bas de l'écran, dans la page
  // Sous une sous-partie ouverte, son en-tête collant cache le haut de l'écran.
  const hidden = stuckHeader(top);
  const b = breakAfter(root(), line + hidden, cut);
  const lift = b ? stickyAbove(b.el) : 0;
  const next = b && b.top - top - lift - GAP > cur + MIN_STEP ? b.top - top - lift - GAP : cur + pas(h - hidden);
  scrollTo(next);
  return true;
}

/** Remonte d'un écran. Renvoie false si la vue est déjà en haut. */
export function pageUp(): boolean {
  if (atTop()) return false;
  const { top, h } = area();
  const cur = from();
  const hidden = stuckHeader(top);
  const line = cur + top + hidden;
  // Le nouvel écran se termine là où commence l'écran actuel.
  const wanted = line - h + GAP;
  const dernier = cur + top + GAP - MIN_STEP;
  const tops = allTops(root())
    .filter((t) => t >= wanted && t <= dernier)
    .sort((a, b) => a - b);
  const next = tops.length ? tops[0] - top - GAP : cur - pas(h - hidden);
  scrollTo(next);
  return true;
}
