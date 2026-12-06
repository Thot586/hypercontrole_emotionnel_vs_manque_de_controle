import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Spy } from '../hooks/useScrollSpy';
import { useTheme, type Theme } from '../hooks/useTheme';
import { fr } from '../lib/text';
import { Icon, type IconName } from './Icon';

export type NavSub = { id: string; label: string; num?: number; tone: string };
export type NavVolet = { id: string; num: number; label: string; subs: NavSub[] };

const THEMES: { id: Theme; label: string; icon: IconName }[] = [
  { id: 'auto', label: 'Automatique', icon: 'auto' },
  { id: 'clair', label: 'Clair', icon: 'sun' },
  { id: 'sombre', label: 'Sombre', icon: 'moon' },
];

function useOutside(ref: React.RefObject<HTMLElement | null>, open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [ref, open, close]);
}

function ThemeMenu() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useOutside(ref, open, () => setOpen(false));
  const current = THEMES.find((t) => t.id === theme) ?? THEMES[0];
  return (
    <div className="menu" ref={ref}>
      <button
        type="button"
        className="icon-btn"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`Thème : ${current.label}. Changer le thème`}
        title={`Thème : ${current.label}`}
        onClick={() => setOpen((o) => !o)}
      >
        <Icon name={current.icon} />
      </button>
      {open && (
        <ul className="menu__pop" role="menu" aria-label="Thème">
          {THEMES.map((t) => (
            <li key={t.id} role="none">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={theme === t.id}
                className="menu__opt"
                onClick={() => {
                  setTheme(t.id);
                  setOpen(false);
                }}
              >
                <Icon name={t.icon} />
                {t.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function BrandMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="bm" x1="0" x2="1">
          <stop offset="0" stopColor="var(--oc)" />
          <stop offset="0.5" stopColor="var(--ok)" />
          <stop offset="1" stopColor="var(--uc)" />
        </linearGradient>
      </defs>
      <rect x="3" y="13.5" width="26" height="5" rx="2.5" fill="url(#bm)" />
      <circle cx="16" cy="16" r="5.5" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
    </svg>
  );
}

/**
 * Barre fixe : les 2 volets en haut, les parties du volet en cours en dessous,
 * et une ligne de progression de la lecture.
 */
export function NavBar({ volets, extra, spy }: { volets: NavVolet[]; extra: NavVolet; spy: Spy }) {
  const segRef = useRef<HTMLElement>(null);
  const [thumb, setThumb] = useState<{ x: number; w: number } | null>(null);
  const [pickOpen, setPickOpen] = useState(false);
  const pickRef = useRef<HTMLDivElement>(null);
  useOutside(pickRef, pickOpen, () => setPickOpen(false));

  const activeVolet = [...volets, extra].find((v) => v.id === spy.volet) ?? null;
  const shown = activeVolet ?? volets[0];
  const activeSub = shown.subs.find((s) => s.id === spy.sub) ?? null;

  // Le curseur glisse sous le volet en cours.
  useLayoutEffect(() => {
    const seg = segRef.current;
    if (!seg) return;
    const place = () => {
      const a = seg.querySelector<HTMLElement>('[aria-current="true"]');
      setThumb(a ? { x: a.offsetLeft, w: a.offsetWidth } : null);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(seg);
    return () => ro.disconnect();
  }, [spy.volet]);

  return (
    <header className="nav">
      <div className="nav__bar">
        <a className="nav__brand" href="#haut">
          <span className="brand-mark">
            <BrandMark />
          </span>
          <span>Contrôle émotionnel</span>
        </a>

        <nav className="seg" ref={segRef} aria-label="Les 2 volets">
          {thumb && <span className="seg__thumb" style={{ transform: `translateX(${thumb.x}px)`, width: thumb.w }} />}
          {volets.map((v) => (
            <a key={v.id} className="seg__item" href={`#${v.id}`} aria-current={spy.volet === v.id ? 'true' : undefined}>
              <span className="seg__num">{v.num}</span>
              {v.label}
            </a>
          ))}
        </nav>

        <div className="nav__tools">
          <a
            className="icon-btn"
            href="#glossaire"
            aria-label="Glossaire"
            title="Glossaire"
            aria-current={spy.volet === 'glossaire' ? 'true' : undefined}
          >
            <Icon name="book" />
          </a>
          <ThemeMenu />
        </div>
      </div>

      <div className="nav__sub">
        <nav aria-label={`Parties : ${shown.label}`} style={{ display: 'contents' }}>
          <ul className="sublinks">
            {shown.subs.map((s) => (
              <li key={s.id}>
                <a
                  className="sublink"
                  href={`#${s.id}`}
                  style={{ '--tone': s.tone } as React.CSSProperties}
                  aria-current={spy.sub === s.id ? 'true' : undefined}
                >
                  {s.num !== undefined ? <span className="sublink__num">{s.num}</span> : <span className="sublink__dot" />}
                  {fr(s.label)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="subpick" ref={pickRef}>
          <button
            type="button"
            className="subpick__btn"
            aria-expanded={pickOpen}
            aria-controls="subpick-menu"
            onClick={() => setPickOpen((o) => !o)}
          >
            {activeSub ? (
              <>
                {activeSub.num !== undefined && (
                  <span className="sublink__num" style={{ '--tone': activeSub.tone } as React.CSSProperties}>
                    {activeSub.num}
                  </span>
                )}
                {fr(activeSub.label)}
              </>
            ) : (
              <>{fr(shown.label === 'Comment' ? 'Les parties du guide' : shown.label)}</>
            )}
            <Icon name="chevron" />
          </button>
          {pickOpen && (
            <ul className="subpick__menu" id="subpick-menu">
              {shown.subs.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} aria-current={spy.sub === s.id ? 'true' : undefined} onClick={() => setPickOpen(false)}>
                    {s.num !== undefined && (
                      <span className="sublink__num" style={{ '--tone': s.tone } as React.CSSProperties}>
                        {s.num}
                      </span>
                    )}
                    {fr(s.label)}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="nav__progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${spy.progress})` }} />
      </div>
    </header>
  );
}
