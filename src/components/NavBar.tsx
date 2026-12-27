import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { suisLaBarre } from '../../vendor/socle/barre.js';
import { useTheme, type Theme } from '../hooks/useTheme';
import { fr } from '../lib/text';
import { VIEWS, VOLETS, parente, viewById, type Route, type View } from '../routes';
import { Fenetre } from './Fenetre';
import { Icon, type IconName } from './Icon';
import { PageStepper } from './PageStepper';

const THEMES: { id: Theme; label: string; icon: IconName }[] = [
  { id: 'auto', label: 'Automatique', icon: 'auto' },
  { id: 'clair', label: 'Clair', icon: 'sun' },
  { id: 'sombre', label: 'Sombre', icon: 'moon' },
];

const ThemeContext = createContext<ReturnType<typeof useTheme>>({ theme: 'auto', setTheme: () => {} });

/** Flèches haut et bas dans un menu ouvert. */
function menuKeys(e: React.KeyboardEvent<HTMLElement>) {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  const items = [...e.currentTarget.querySelectorAll<HTMLElement>('a, button')];
  const i = items.indexOf(document.activeElement as HTMLElement);
  const n = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
  items[n]?.focus();
  e.preventDefault();
}

/** Les 3 choix de thème : dans leur fenêtre, et dans le plan quand la barre est trop étroite. */
function ThemeChoix({ choisi }: { choisi?: () => void }) {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <ul className="menu__liste" role="menu" aria-label="Thème" onKeyDown={menuKeys}>
      {THEMES.map((t) => (
        <li key={t.id} role="none">
          <button
            type="button"
            role="menuitemradio"
            aria-checked={theme === t.id}
            className="menu__opt lx-onglet"
            onClick={() => {
              setTheme(t.id);
              choisi?.();
            }}
          >
            <Icon name={t.icon} />
            {t.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

function ThemeMenu() {
  const { theme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);
  const current = THEMES.find((t) => t.id === theme) ?? THEMES[0];
  const premier = useRef(theme);
  return (
    <div className="menu">
      <button
        type="button"
        className="icon-btn lx-touche lx-touche--petite"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="fenetre-theme"
        aria-label={`Thème : ${current.label}. Changer le thème`}
        title={`Thème : ${current.label}`}
        onClick={() => setOpen(true)}
      >
        <span key={current.id} className={current.id === premier.current ? undefined : 'icon-swap'}>
          <Icon name={current.icon} />
        </span>
      </button>
      <Fenetre
        id="fenetre-theme"
        className="fenetre--theme"
        titre="Thème"
        dit="Le thème change les couleurs de la page. Automatique suit le réglage de l’appareil."
        ouverte={open}
        fermer={() => setOpen(false)}
      >
        <ThemeChoix choisi={() => setOpen(false)} />
      </Fenetre>
    </div>
  );
}

export function StepNum({ v, done, fresh = false }: { v: View; done: boolean; fresh?: boolean }) {
  return (
    <span className="step-num" style={{ '--tone': v.tone } as React.CSSProperties}>
      {v.num}
      {done && (
        <span className={`step-num__done${fresh ? ' is-fresh' : ''}`}>
          <Icon name="check" />
        </span>
      )}
    </span>
  );
}

/** Une partie dans la liste à ouvrir. */
function PickItem({ v, current, done }: { v: View; current: boolean; done: boolean }) {
  return (
    <a className="lx-onglet" href={`#${v.id}`} aria-current={current ? 'page' : undefined}>
      {v.num ? <StepNum v={v} done={done && !current} /> : <Icon name="book" />}
      <span>
        {v.volet === 1 || v.volet === 2 ? <span className="pick__volet">{VOLETS[v.volet].label}</span> : null}
        {fr(v.num ? v.short : v.title)}
      </span>
    </a>
  );
}

/**
 * Barre fixe, sur 1 rangée.
 * Fenêtre large : les 6 parties, rangées par volet. Fenêtre étroite : la partie en cours, qui ouvre la liste.
 * Sur l'accueil d'un téléphone, le sommaire est déjà dans la page : le glossaire prend la place de la liste.
 */
export function NavBar({
  route,
  visited,
  fresh,
  go,
}: {
  route: Route;
  visited: Set<string>;
  fresh: Set<string>;
  go: (hash: string) => void;
}) {
  const navRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [pick, setPick] = useState(false);
  // Un seul état du thème pour les 2 endroits où il se choisit.
  const theme = useTheme();

  useEffect(() => setPick(false), [route.view]);

  // Le socle mesure la barre : --barre-haut, ou la laisse défiler dans une fenêtre très basse.
  useLayoutEffect(() => (navRef.current ? suisLaBarre(navRef.current) : undefined), []);

  // Progression de la lecture dans la vue : un trait sous la barre.
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    const ro = new ResizeObserver(on);
    ro.observe(document.body);
    return () => {
      window.removeEventListener('scroll', on);
      ro.disconnect();
    };
  }, [route.view]);

  const view = viewById[route.view];
  const accueil = view.id === 'accueil';

  const parent = parente(route);

  return (
    <ThemeContext.Provider value={theme}>
    <header className={`nav barre-fixe lx-bande lx-bande--haut${accueil ? ' nav--accueil' : ''}`} ref={navRef}>
      <div className="nav__bar">
        <a className="lx-touche lx-touche--sombre barre-accueil" href="#accueil" title="Accueil" aria-current={accueil ? 'page' : undefined}>
          <span>Accueil</span>
        </a>
        {parent && (
          <a className="lx-touche lx-touche--sombre barre-retour" href={parent} title="Retour">
            <span>Retour</span>
          </a>
        )}

        <nav className="parties" aria-label="Les parties">
          {([1, 2] as const).map((n) => (
            <div key={n} className="parties__volet" role="group" aria-label={VOLETS[n].title}>
              <span className="parties__nom" aria-hidden="true">
                {VOLETS[n].label}
              </span>
              <ol>
                {VIEWS.filter((v) => v.volet === n).map((v) => (
                  <li key={v.id}>
                    <a className="partie" href={`#${v.id}`} aria-current={v.id === view.id ? 'page' : undefined}>
                      <StepNum v={v} done={visited.has(v.id) && v.id !== view.id} fresh={fresh.has(v.id)} />
                      {fr(v.short)}
                      {visited.has(v.id) && v.id !== view.id && <span className="visually-hidden"> (déjà vue)</span>}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </nav>

        <div className="pick">
          <button
            type="button"
            className="pick__btn lx-touche lx-touche--petite"
            aria-haspopup="dialog"
            aria-expanded={pick}
            aria-controls="fenetre-plan"
            onClick={() => setPick(true)}
          >
            {view.num ? (
              <>
                <StepNum v={view} done={false} />
                <span className="pick__label">{fr(view.short)}</span>
                <span className="pick__count">{view.num} sur 3</span>
              </>
            ) : (
              <span className="pick__label">{accueil ? 'Choisir une partie' : 'Glossaire'}</span>
            )}
            <Icon name="chevron" />
          </button>
        </div>

        <PageStepper view={route.view} go={go} />
        <a
          className="nav__glossaire icon-btn lx-touche lx-touche--petite"
          href="#glossaire"
          aria-label="Glossaire et sources"
          title="Glossaire et sources"
          aria-current={route.view === 'glossaire' ? 'page' : undefined}
        >
          <Icon name="book" />
          <span className="nav__glossaire-nom">Glossaire</span>
        </a>
        <ThemeMenu />
      </div>
      <div className="nav__progress" aria-hidden="true">
        <span ref={barRef} />
      </div>
    </header>
    {/* Hors de la barre : la fenêtre ne prend pas l'encre ivoire des liens de la bande. */}
    <Fenetre
      id="fenetre-plan"
      className="fenetre--plan"
      titre="Plan du guide"
      dit={
        <>
          Le plan mène à chaque partie du guide et au glossaire.
          <span className="pick__dit-theme"> Les couleurs se changent aussi ici.</span>
        </>
      }
      ouverte={pick}
      fermer={() => setPick(false)}
    >
      <ul className="pick__menu" onKeyDown={menuKeys}>
        {VIEWS.filter((v) => v.id !== 'accueil').map((v, i, all) => (
          <li key={v.id} className={i > 0 && all[i - 1].volet !== v.volet ? 'pick__sep' : undefined}>
            <PickItem v={v} current={v.id === view.id} done={visited.has(v.id)} />
          </li>
        ))}
      </ul>
      {!accueil && (
        <div className="pick__theme">
          <ThemeChoix />
        </div>
      )}
    </Fenetre>
    </ThemeContext.Provider>
  );
}
