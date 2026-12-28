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
import { pageDown, pageUp } from './lib/paging';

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
  // Parties cochées pendant cette visite : leur coche apparaît avec une petite animation.
  const [fresh, setFresh] = useState<Set<string>>(new Set());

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
      setFresh((f) => new Set(f).add(route.view));
      try {
        sessionStorage.setItem(VUES, JSON.stringify([...n]));
      } catch {
        /* la visite n'est pas gardée : sans gravité */
      }
      return n;
    });
  }, [route.view]);

  // Lecture écran par écran, comme un diaporama.
  // Entrée, → , Espace ou Page suivante : un écran plus bas, puis la partie suivante une fois en bas.
  // ←, Maj + Espace ou Page précédente : un écran plus haut, puis la fin de la partie précédente.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || typing(e.target)) return;
      // Dans le lecteur vidéo, les touches pilotent la vidéo.
      if (e.target instanceof Element && e.target.closest('video, .vid')) return;
      if (document.fullscreenElement || document.querySelector('.board.is-big, .game__frame.is-max, dialog[open]')) return;
      const t = e.target instanceof Element ? e.target : null;
      const onControl = !!t?.closest('a, button, summary, [role="button"], [role="menuitemradio"], [tabindex]:not([tabindex="-1"])');
      const fwd =
        e.key === 'ArrowRight' || e.key === 'PageDown' || ((e.key === 'Enter' || e.key === ' ') && !e.shiftKey && !onControl);
      const back = e.key === 'ArrowLeft' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey && !onControl);
      if (!fwd && !back) return;
      e.preventDefault();
      const { prev, next } = neighbours(route.view);
      if (fwd && !pageDown() && next) go(`#${next.id}`);
      if (back && !pageUp() && prev) go(`#${prev.id}`, { end: prev.id !== 'accueil' });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [route.view, go]);

  const part = parties.find((p) => p.id === route.view);

  return (
    <>
      <a className="skip lx-touche lx-touche--petite" href="#contenu">
        Aller au contenu
      </a>
      <NavBar route={route} visited={visited} fresh={fresh} go={go} />
      <div className="page">
        <main id="contenu" className="wrap">
          {route.view === 'accueil' && <Accueil visited={visited} />}
          {part && <PartView key={part.id} part={part} open={open} setOpen={setOpen} />}
          {route.view === 'tableau' && <TableauView />}
          {route.view === 'jeu' && <JeuView />}
          {route.view === 'conclusion' && <ConclusionView />}
          {route.view === 'glossaire' && <GlossaireView target={route.target} />}
        </main>

        <footer className="foot lx-bande lx-bande--bas lx-pied">
          <p className="foot__credit">{fr('Dr FENOHASINA T.J. Felicien - Psychiatre - développeur d’application web')}</p>
          <ul>
            <li>
              <a className="foot__link" href="#glossaire">
                Glossaire et sources
              </a>
            </li>
          </ul>
        </footer>
      </div>
    </>
  );
}
