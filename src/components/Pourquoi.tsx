import { useRef, useState } from 'react';
import { pourquoi } from '../content/pourquoi';
import { Lines, fr, rich } from '../lib/text';
import { Doodle } from './Doodle';
import { Icon } from './Icon';
import { Tableau } from './Tableau';

const { tableau, jeu, conclusion: C } = pourquoi;

function BlockHead({ num, title, id }: { num: number; title: string; id: string }) {
  return (
    <header className="block__head">
      <span className="block__num" aria-hidden="true">
        {num}
      </span>
      <h3 className="block__title" id={id}>
        {fr(title)}
      </h3>
    </header>
  );
}

function Jeu() {
  const [on, setOn] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  return (
    <section className="block" id={jeu.id} data-spy="sub" aria-labelledby="jeu-title">
      <BlockHead num={2} title="L’affirmation" id="jeu-title" />
      <blockquote className="claim">
        <p>{rich(jeu.affirmation)}</p>
      </blockquote>

      <div className="game">
        <div className="game__head">
          <Doodle id="ill-sticks" />
          <h4 className="game__title">{fr(jeu.title)}</h4>
          <div className="game__actions">
            {!on ? (
              <button type="button" className="btn btn--primary" onClick={() => setOn(true)}>
                <Icon name="play" />
                Lancer le jeu ici
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="btn"
                  onClick={() => frame.current?.requestFullscreen?.().catch(() => undefined)}
                >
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
      </div>
    </section>
  );
}

function Conclusion() {
  return (
    <section className="block" id={C.id} data-spy="sub" aria-labelledby="conc-title">
      <BlockHead num={3} title={C.title} id="conc-title" />
      <ol className="conc" style={{ listStyle: 'none', padding: 0 }}>
        <li className="point">
          <span className="point__num" aria-hidden="true">
            1
          </span>
          <h4 className="point__title">{rich(C.charge.title.replace('charge cognitive', '[[charge|charge cognitive]]'))}</h4>
          <div className="point__body">
            <Lines lines={C.charge.lines} />
          </div>
        </li>

        <li className="point">
          <span className="point__num" aria-hidden="true">
            2
          </span>
          <h4 className="point__title">{fr(C.complexite.title)}</h4>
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
          <h4 className="point__title">{fr(C.humain.title)}</h4>
          <div className="point__body">
            <Lines lines={C.humain.lead} />
            <ul className="faces" style={{ listStyle: 'none', padding: 0 }}>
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

      <div className="final on-ink" style={{ marginTop: '1.25rem' }}>
        <Doodle id="ico-bulb" />
        <Lines lines={C.fin} />
      </div>
    </section>
  );
}

/** Volet 2, présenté à l'oral : le tableau, l'affirmation et le jeu, la conclusion. */
export function Pourquoi() {
  return (
    <section className="volet wrap" id="pourquoi" data-spy="volet" aria-labelledby="pourquoi-title">
      <header className="volet__head">
        <span className="volet__num" aria-hidden="true">
          2
        </span>
        <h2 className="volet__title" id="pourquoi-title">
          {fr(pourquoi.title)}
        </h2>
        <Lines lines={pourquoi.lead} className="volet__lead" />
      </header>

      <section className="block" id={tableau.id} data-spy="sub" aria-labelledby="tableau-title">
        <BlockHead num={1} title={tableau.title} id="tableau-title" />
        <Lines lines={tableau.hint} className="block__lead" />
        <Tableau />
      </section>

      <Jeu />
      <Conclusion />
    </section>
  );
}
