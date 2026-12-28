import { useEffect, useRef, useState } from 'react';
import { pourquoi } from '../content/pourquoi';
import { basDeLaBarre } from '../lib/paging';
import { Lines, fr, rich } from '../lib/text';
import { Doodle } from './Doodle';
import { Icon } from './Icon';
import { Scene } from './Images';
import { Tableau } from './Tableau';
import { EntreeCours, RappelCours } from './Parcours';
import { PlanDePartie } from './PlanDePartie';
import { Pager, ViewTitle } from './ViewParts';

const { tableau, jeu, conclusion: C } = pourquoi;

function Head({ num, children }: { num: number; children: React.ReactNode }) {
  return (
    <header className="block__head">
      <span className="block__num lx-medaillon" aria-hidden="true">
        {num}
      </span>
      <ViewTitle className="block__title">{children}</ViewTitle>
    </header>
  );
}

/** Temps 1 : la question du volet, puis le tableau à remplir avec le public. */
export function TableauView() {
  return (
    <article className="view view--tableau" aria-labelledby="view-title">
      <div className="question lx-bande">
        <p className="question__q">{fr(pourquoi.title)}</p>
        <Lines lines={pourquoi.lead} className="question__lead" />
      </div>
      <Head num={1}>{fr(tableau.title)}</Head>
      <PlanDePartie view="tableau" />
      <EntreeCours partie="tableau" />
      <Tableau />
      <RappelCours partie="tableau" />
      <Pager view="tableau" />
    </article>
  );
}

/** Temps 2 : l'affirmation, puis le jeu. */
export function JeuView() {
  const [on, setOn] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [max, setMax] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const launch = useRef<HTMLButtonElement>(null);
  const closed = useRef(false);

  // Le cadre du jeu prend toute la hauteur visible sous la barre :
  // ses boutons et le jeu tiennent ensemble dans l'écran.
  useEffect(() => {
    if (!on) return;
    const fit = () => {
      const nav = basDeLaBarre();
      frame.current?.style.setProperty('--game-h', `${Math.max(240, window.innerHeight - nav - 16)}px`);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [on]);

  // Au lancement, le cadre vient se placer juste sous la barre.
  useEffect(() => {
    if (!on) return;
    setLoaded(false);
    requestAnimationFrame(() => {
      const el = frame.current;
      const nav = basDeLaBarre();
      if (!el) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - nav - 8, behavior: reduce ? 'instant' : 'smooth' });
    });
  }, [on]);

  // Jeu fermé : le focus revient sur « Lancer le jeu ici ».
  useEffect(() => {
    if (!on && closed.current) launch.current?.focus({ preventScroll: true });
  }, [on]);

  // Plein écran du navigateur quand il existe, sinon le cadre couvre la fenêtre.
  // Échap ou la sortie du plein écran ramènent le cadre dans la page.
  useEffect(() => {
    if (!max) return;
    const root = document.documentElement;
    root.classList.add('game-max');
    const onFs = () => {
      if (!document.fullscreenElement) setMax(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.fullscreenElement) setMax(false);
    };
    document.addEventListener('fullscreenchange', onFs);
    document.addEventListener('keydown', onKey);
    return () => {
      root.classList.remove('game-max');
      document.removeEventListener('fullscreenchange', onFs);
      document.removeEventListener('keydown', onKey);
    };
  }, [max]);

  const toggleMax = async () => {
    if (max) {
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => undefined);
      setMax(false);
      return;
    }
    setMax(true);
    await frame.current?.requestFullscreen?.().catch(() => undefined);
  };

  const close = async () => {
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => undefined);
    setMax(false);
    closed.current = true;
    setOn(false);
  };

  return (
    <article className="view" aria-labelledby="view-title">
      <Head num={2}>{fr(jeu.question)}</Head>
      <PlanDePartie view="jeu" />
      <EntreeCours partie="jeu" />
      <blockquote id="hypothese-jeu" className="claim lx-bande">
        <span className="claim__kicker lx-plaque">{fr(jeu.kicker)}</span>
        <p>{rich(jeu.affirmation)}</p>
      </blockquote>

      <section id="jouer" className="game lx-carte lx-carte--grande" aria-labelledby="game-title">
        <div className="game__head">
          <Doodle id="ill-sticks" />
          <div className="game__titles">
            <h2 className="game__title" id="game-title">
              {fr(jeu.title)}
            </h2>
            <p className="game__sub">{fr(jeu.sub)}</p>
          </div>
          {!on && (
            <div className="game__actions">
              <button ref={launch} type="button" className="lx-touche lx-touche--pleine" onClick={() => setOn(true)}>
                <Icon name="play" />
                Lancer le jeu ici
              </button>
              <a href={jeu.url} target="_blank" rel="noopener">
                Ouvrir le jeu dans un nouvel onglet
              </a>
            </div>
          )}
        </div>
        {on && (
          <div className={`game__frame${max ? ' is-max' : ''}`} ref={frame} data-loaded={loaded}>
            <div className="game__bar">
              <button type="button" className="lx-touche lx-touche--petite" onClick={toggleMax}>
                <Icon name={max ? 'collapse' : 'expand'} />
                <span className="game__lbl">{max ? 'Quitter le plein écran' : 'Plein écran'}</span>
              </button>
              <a className="game__tab lx-touche lx-touche--petite" href={jeu.url} target="_blank" rel="noopener">
                <Icon name="external" />
                <span className="game__lbl">Ouvrir dans un nouvel onglet</span>
              </a>
              <button type="button" className="lx-touche lx-touche--petite game__close" onClick={close}>
                <Icon name="x" />
                <span className="game__lbl">Fermer le jeu</span>
              </button>
            </div>
            <div className="game__stage">
              {!loaded && (
                <p className="game__loading" role="status">
                  <span className="spinner" aria-hidden="true" />
                  Chargement du jeu
                </p>
              )}
              <iframe
                ref={iframe}
                src={jeu.url}
                title="Le jeu des bâtonnets"
                allow="fullscreen; autoplay"
                allowFullScreen
                onLoad={() => {
                  setLoaded(true);
                  iframe.current?.focus({ preventScroll: true });
                }}
              />
            </div>
          </div>
        )}
      </section>
      <RappelCours partie="jeu" />
      <Pager view="jeu" />
    </article>
  );
}

/** Temps 3 : la conclusion, en 3 points. */
export function ConclusionView() {
  return (
    <article className="view" aria-labelledby="view-title">
      <Head num={3}>{fr(C.title)}</Head>
      <PlanDePartie view="conclusion" />
      <EntreeCours partie="conclusion" />
      <ol className="conc">
        <li className="point lx-carte" id="charge">
          <span className="point__num lx-medaillon" aria-hidden="true">
            1
          </span>
          <h2 className="point__title">{rich(C.charge.title.replace('charge cognitive', '[[charge|charge cognitive]]'))}</h2>
          <div className="point__body">
            <Lines lines={C.charge.lines} />
          </div>
        </li>

        <li className="point lx-carte" id="jeu-et-soin">
          <span className="point__num lx-medaillon" aria-hidden="true">
            2
          </span>
          <h2 className="point__title">{fr(C.complexite.title)}</h2>
          <div className="point__body">
            <table className="vs">
              <thead>
                <tr>
                  <th scope="col">Le jeu des bâtonnets</th>
                  <th scope="col">Le soin en psychiatrie</th>
                </tr>
              </thead>
              <tbody>
                {C.complexite.rows.map(([a, b], i) => (
                  <tr key={i}>
                    <td>{fr(a)}</td>
                    <td>{fr(b)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </li>

        <li className="point lx-carte" id="3-regards">
          <span className="point__num lx-medaillon" aria-hidden="true">
            3
          </span>
          <h2 className="point__title">{fr(C.humain.title)}</h2>
          <div className="point__body">
            <Lines lines={C.humain.lead} />
            <ul className="faces">
              {C.humain.faces.map((f) => (
                <li key={f.id} className={`face${f.methode ? ' face--methode lx-carte' : ' lx-creux'}`}>
                  <Scene scene={f.scene} className="piece" eager />
                  <div>
                    <div className="face__word" lang="en">
                      {rich(`[[${f.id}|${f.word}]]`)}
                    </div>
                    <div className="face__fr">{fr(f.fr)}</div>
                  </div>
                  <Lines lines={f.lines} as="div" />
                  <div className="face__aide">
                    <Icon name={f.methode ? 'check' : 'speech'} />
                    {fr(f.aide)}
                  </div>
                </li>
              ))}
            </ul>
            <p className="faces__src">{fr(C.humain.source)}</p>
          </div>
        </li>
      </ol>

      <div className="final on-ink lx-bande">
        <Doodle id="ico-bulb" />
        <Lines lines={C.fin} />
      </div>
      <RappelCours partie="conclusion" />
      <Pager view="conclusion" />
    </article>
  );
}
