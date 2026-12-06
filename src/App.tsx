import { useCallback, useEffect, useState } from 'react';
import { parties } from './content/comment';
import { fr } from './lib/text';
import { useRouter } from './hooks/useRouter';
import { neighbours, type Route } from './routes';
import { NavBar } from './components/NavBar';
import { Accueil } from './components/Accueil';
import { PartView, type OpenMap } from './components/Part';
import { ConclusionView, JeuView, TableauView } from './components/Pourquoi';
import { GlossaireView } from './components/Glossaire';

const VUES = 'vues';

function loadVisited(): Set<string> {
  try {
    return new Set(JSON.parse(sessionStorage.getItem(VUES) ?? '[]') as string[]);
  } catch {
    return new Set();
  }
}

const typing = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT|IFRAME)$/.test(el.tagName));

export function App() {
  // Sous-parties ouvertes : gardées d'une vue à l'autre.
  const [open, setOpen] = useState<OpenMap>({});
  const [visited, setVisited] = useState<Set<string>>(loadVisited);

  const onEnter = useCallback((r: Route) => {
    if (r.target) setOpen((o) => ({ ...o, [r.target as string]: true }));
  }, []);
  const { route, go } = useRouter(onEnter);

  // Parties vues pendant la visite, cochées dans la navigation et le sommaire.
  useEffect(() => {
    if (route.view === 'accueil' || route.view === 'glossaire') return;
    setVisited((s) => {
      if (s.has(route.view)) return s;
      const n = new Set(s).add(route.view);
      try {
        sessionStorage.setItem(VUES, JSON.stringify([...n]));
      } catch {
        /* la visite n'est pas gardée : sans gravité */
      }
      return n;
    });
  }, [route.view]);

  // Flèches gauche et droite : partie précédente ou suivante.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || typing(e.target)) return;
      if (document.querySelector('.board.is-big, .menu__pop, .pick__menu')) return;
      const { prev, next } = neighbours(route.view);
      if (e.key === 'ArrowRight' && next) go(`#${next.id}`);
      else if (e.key === 'ArrowLeft' && prev) go(`#${prev.id}`);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [route.view, go]);

  const part = parties.find((p) => p.id === route.view);

  return (
    <>
      <a className="skip" href="#contenu">
        Aller au contenu
      </a>
      <NavBar route={route} visited={visited} />
      <div className="page">
        <main id="contenu" className="wrap">
          {route.view === 'accueil' && <Accueil visited={visited} />}
          {part && <PartView key={part.id} part={part} open={open} setOpen={setOpen} />}
          {route.view === 'tableau' && <TableauView />}
          {route.view === 'jeu' && <JeuView />}
          {route.view === 'conclusion' && <ConclusionView />}
          {route.view === 'glossaire' && <GlossaireView target={route.target} />}
        </main>

        <footer className="foot">
          <div className="wrap foot__inner">
            <p className="foot__credit">{fr('Dr FENOHASINA T.J. Felicien - Psychiatre - développeur d’application web')}</p>
            <a className="foot__link" href="#glossaire">
              Glossaire et sources
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
