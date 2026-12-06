import { useRef, useState } from 'react';
import { pourquoi } from '../content/pourquoi';
import { Lines, fr, rich } from '../lib/text';
import { Doodle } from './Doodle';
import { Icon } from './Icon';
import { Tableau } from './Tableau';
import { Crumbs, Pager, ViewTitle } from './ViewParts';

const { tableau, jeu, conclusion: C } = pourquoi;

function Head({ num, children }: { num: number; children: React.ReactNode }) {
  return (
    <header className="block__head">
      <span className="block__num" aria-hidden="true">
        {num}
      </span>
      <ViewTitle className="block__title">{children}</ViewTitle>
    </header>
  );
}

/** Temps 1 : la question du volet, puis le tableau à remplir avec le public. */
export function TableauView() {
  return (
    <article className="view" aria-labelledby="view-title">
      <Crumbs view="tableau" />
      <div className="question">
        <p className="question__q">{fr(pourquoi.title)}</p>
        <Lines lines={pourquoi.lead} className="question__lead" />
      </div>
      <Head num={1}>{fr(tableau.title)}</Head>
      <Lines lines={tableau.hint} className="block__lead" />
      <Tableau />
      <Pager view="tableau" />
    </article>
  );
}

/** Temps 2 : l'affirmation, puis le jeu. */
export function JeuView() {
  const [on, setOn] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  return (
    <article className="view" aria-labelledby="view-title">
      <Crumbs view="jeu" />
      <Head num={2}>L’affirmation</Head>
      <blockquote className="claim">
        <p>{rich(jeu.affirmation)}</p>
      </blockquote>

      <section className="game" aria-labelledby="game-title">
        <div className="game__head">
          <Doodle id="ill-sticks" />
          <h2 className="game__title" id="game-title">
            {fr(jeu.title)}
          </h2>
          <div className="game__actions">
            {!on ? (
              <button type="button" className="btn btn--primary btn--big" onClick={() => setOn(true)}>
                <Icon name="play" />
                Lancer le jeu ici
              </button>
            ) : (
              <>
                <button type="button" className="btn" onClick={() => frame.current?.requestFullscreen?.().catch(() => undefined)}>
                  <Icon name="expand" />
                  Plein écran
                </button>
                <button type="button" className="btn" onClick={() => setOn(false)}>
                  <Icon name="x" />
                  Fermer le jeu
                </button>
              </>
            )}
            <a href={jeu.url} target="_blank" rel="noopener">
              Ouvrir le jeu dans un nouvel onglet
            </a>
          </div>
        </div>
        {on && (
          <div className="game__frame" ref={frame}>
            <iframe src={jeu.url} title="Le jeu des bâtonnets" allow="fullscreen; autoplay" allowFullScreen />
          </div>
        )}
      </section>
      <Pager view="jeu" />
    </article>
  );
}

/** Temps 3 : la conclusion, en 3 points. */
export function ConclusionView() {
  return (
    <article className="view" aria-labelledby="view-title">
      <Crumbs view="conclusion" />
      <Head num={3}>{fr(C.title)}</Head>
      <ol className="conc">
        <li className="point">
          <span className="point__num" aria-hidden="true">
            1
          </span>
          <h2 className="point__title">{rich(C.charge.title.replace('charge cognitive', '[[charge|charge cognitive]]'))}</h2>
          <div className="point__body">
            <Lines lines={C.charge.lines} />
          </div>
        </li>

        <li className="point">
          <span className="point__num" aria-hidden="true">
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

        <li className="point">
          <span className="point__num" aria-hidden="true">
            3
          </span>
          <h2 className="point__title">{fr(C.humain.title)}</h2>
          <div className="point__body">
            <Lines lines={C.humain.lead} />
            <ul className="faces">
              {C.humain.faces.map((f) => (
                <li key={f.id} className={`face${f.methode ? ' face--methode' : ''}`}>
                  <Doodle id={f.art} />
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

      <div className="final on-ink">
        <Doodle id="ico-bulb" />
        <Lines lines={C.fin} />
      </div>
      <Pager view="conclusion" />
    </article>
  );
}
