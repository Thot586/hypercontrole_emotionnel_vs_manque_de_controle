import type { Block, Verdict } from '../content/types';
import { cas } from '../content/comment';
import { Lines, rich, fr } from '../lib/text';
import { Doodle } from './Doodle';
import { Scene, Vignette } from './Images';
import { Icon, type IconName } from './Icon';
import { VideoPlayer } from './VideoPlayer';

const VERDICT: Record<Verdict, { label: string; icon: IconName }> = {
  aide: { label: 'Aide', icon: 'check' },
  nuit: { label: 'Nuit', icon: 'x' },
  prudence: { label: 'Avec prudence', icon: 'alert' },
};

/** 100 silhouettes, tête et épaules : 99 pleines en vert, la dernière en contour. */
function Silhouettes() {
  return (
    <svg className="silhouettes" viewBox="0 0 200 230" role="img" aria-label="100 silhouettes : 99 pleines, en vert. 1 en contour.">
      {Array.from({ length: 100 }, (_, i) => (
        <g key={i} className={i < 99 ? 'silhouette' : 'silhouette silhouette--contour'} transform={`translate(${(i % 10) * 20} ${Math.floor(i / 10) * 23})`}>
          <circle cx="10" cy="6.5" r="4.5" />
          <path d="M2.5 21v-2.5c0-4 3.4-6 7.5-6s7.5 2 7.5 6V21z" />
        </g>
      ))}
    </svg>
  );
}

function VerdictChip({ v }: { v: Verdict }) {
  return (
    <span className={`verdict verdict--${v}`}>
      <Icon name={VERDICT[v].icon} />
      {VERDICT[v].label}
    </span>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </>
  );
}

function BlockView({ block: b }: { block: Block }) {
  switch (b.kind) {
    case 'text':
      return <Lines lines={b.lines} className="text" />;

    case 'list':
      return (
        <div>
          {b.title && <h3 className="blk-title">{fr(b.title)}</h3>}
          <ul className="bullets">
            {b.items.map((it, i) => (
              <li key={i}>{rich(it)}</li>
            ))}
          </ul>
        </div>
      );

    case 'say':
      return (
        <div>
          {b.title && <h3 className="blk-title">{fr(b.title)}</h3>}
          <div className="say">
            <div className="say__col say__col--ok lx-creux">
              <div className="say__head">
                <Icon name="check" />À dire
              </div>
              <ul className="say__list">
                {b.say.map((s, i) => (
                  <li key={i}>{rich(s)}</li>
                ))}
              </ul>
            </div>
            <div className="say__col say__col--bad lx-creux">
              <div className="say__head">
                <Icon name="x" />À éviter
              </div>
              <ul className="say__list">
                {b.avoid.map((s, i) => (
                  <li key={i}>{rich(s)}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      );

    case 'steps':
      return (
        <div>
          {b.title && <h3 className="blk-title">{fr(b.title)}</h3>}
          <ol className="steps">
            {b.steps.map((s, i) => (
              <li className="step" key={i}>
                <span className="step__num" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <div className="step__title">
                    <span className="visually-hidden">Étape {i + 1} : </span>
                    {rich(s.title)}
                  </div>
                  <Lines lines={s.lines} className="step__lines" />
                  {s.say && <p className="quote">{rich(s.say)}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      );

    case 'compare':
      return (
        <table className="cmp">
          <thead>
            <tr>
              <td />
              <th scope="col" className="cmp__oc">
                Surcontrôle
              </th>
              <th scope="col" className="cmp__uc">
                Manque de contrôle
              </th>
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r, i) => (
              <tr key={i}>
                <th scope="row">{fr(r.label)}</th>
                <td className="cmp__cell--oc" data-label="Surcontrôle">
                  <Lines lines={r.oc} as="div" />
                </td>
                <td className="cmp__cell--uc" data-label="Manque de contrôle">
                  <Lines lines={r.uc} as="div" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      );

    case 'effects':
      return (
        <div className="effects">
        {b.title && <h3 className="blk-title">{fr(b.title)}</h3>}
        <table className="cmp">
          <thead>
            <tr>
              <th scope="col">Le geste soignant</th>
              <th scope="col" className="cmp__oc">
                Surcontrôle
              </th>
              <th scope="col" className="cmp__uc">
                Manque de contrôle
              </th>
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r, i) => (
              <tr key={i}>
                <th scope="row">{fr(r.gesture)}</th>
                {(['oc', 'uc'] as const).map((k) => (
                  <td key={k} className={`cmp__cell--${k}`} data-label={k === 'oc' ? 'Surcontrôle' : 'Manque de contrôle'}>
                    <VerdictChip v={r[k][0]} />
                    <Lines lines={r[k].slice(1) as string[]} as="div" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      );

    case 'cards':
      return (
        <div>
          {b.title && <h3 className="blk-title">{fr(b.title)}</h3>}
          <ul className="cards" style={{ listStyle: 'none' }}>
            {b.cards.map((c, i) => (
              <li className="card lx-creux" key={i}>
                <h4 className="card__title">{fr(c.title)}</h4>
                <Lines lines={c.lines} as="div" />
              </li>
            ))}
          </ul>
        </div>
      );

    case 'exercises':
      return (
        <div className="exos">
          {b.items.map((e, n) => (
            <article className="exo lx-creux" key={e.id} aria-labelledby={`exo-${e.id}`}>
              <header className="exo__head">
                {e.art && <Doodle id={e.art} />}
                <h3 className="exo__title" id={`exo-${e.id}`}>
                  <span className="visually-hidden">Exercice {n + 1} : </span>
                  {fr(e.title)}
                </h3>
              </header>
              <div className="exo__body">
                {e.video && <VideoPlayer video={e.video} />}
                {e.scene && <Scene scene={e.scene} className="exo__scene" />}
                {e.frames && (
                  <ol className="frames">
                    {e.frames.map((f, i) => (
                      <li className="frame lx-carte" key={f.scene.src}>
                        <Scene scene={f.scene} />
                        <span className="frame__num">{i < 3 ? i + 1 : '+ 1'}</span>
                        <span>{fr(f.caption)}</span>
                      </li>
                    ))}
                  </ol>
                )}
                <dl className="meta">
                  <dt>Quand</dt>
                  <dd>{rich(e.when)}</dd>
                  <dt>Comment</dt>
                  <dd>
                    <Lines lines={e.how} as="div" />
                  </dd>
                  <dt>Exemple</dt>
                  <dd>
                    <Lines lines={e.example} as="div" />
                  </dd>
                  {e.ideas && (
                    <>
                      <dt>Idées</dt>
                      <dd>
                        <ul className="bullets">
                          {e.ideas.map((x, i) => (
                            <li key={i}>{rich(x)}</li>
                          ))}
                        </ul>
                      </dd>
                    </>
                  )}
                </dl>
              </div>
            </article>
          ))}
        </div>
      );

    case 'states':
      return (
        <ol className="states" aria-label="Les 4 états, dans l’ordre de la crise">
          {b.states.map((s, i) => (
            <li className={`state state--${s.id} lx-creux`} key={s.id}>
              <div className="state__top">
                <Scene scene={s.scene} />
                <h3 className="state__name">
                  <span className="state__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  {fr(s.name)}
                </h3>
              </div>
              <div className="state__part">
                <div className="state__label">Ce qu’elle vit</div>
                <Lines lines={s.feels} as="div" />
              </div>
              <div className="state__part">
                <div className="state__label">Ce que fait l’équipe</div>
                <Lines lines={s.team} as="div" />
              </div>
            </li>
          ))}
        </ol>
      );

    case 'example':
      return (
        <div className="example lx-creux">
          <div className="example__title">{fr(b.title)}</div>
          <Lines lines={b.lines} as="div" />
        </div>
      );

    case 'note':
      return (
        <div className={`note note--${b.tone} lx-creux${b.tone === 'alerte' ? ' lx-creux--garde' : ''}`} role="note">
          <Icon name={b.tone === 'alerte' ? 'alert' : 'info'} />
          <Lines lines={b.lines} as="div" />
        </div>
      );

    case 'figure99':
      return (
        <figure className="fig99 lx-carte">
          <Silhouettes />
          <figcaption>
            <div className="fig99__title">Le trouble borderline s’améliore-t-il ?</div>
            <Lines
              lines={[
                'Une étude a suivi 290 personnes pendant 16 ans.',
                'Sur 100 personnes, 99 ont vu leurs symptômes reculer.',
                'Pendant au moins 2 ans, le diagnostic ne tenait plus.',
                'Une partie des personnes a rechuté ensuite.',
                'Un travail et des liens stables demandent souvent plus de temps.',
              ]}
              as="div"
            />
            <p className="fig99__end">{fr('Cet espoir, dit à la personne, fait partie du soin.')}</p>
            <p className="fig99__legend">
              {fr('1 silhouette = 1 personne. Pleine et verte : au moins 2 ans sans le trouble. Source : Zanarini et collègues, 2012.')}
            </p>
          </figcaption>
        </figure>
      );

    case 'cases':
      return (
        <div>
          <div className="cases">
            {cas.map((c) => (
              <article className="case lx-carte" key={c.id}>
                <Vignette scene={c.scene} />
                <div>
                  <h2 className="case__name">{fr(c.name)}</h2>
                  <span className={`chip chip--${c.tone}`}>{c.profile}</span>
                  <Lines lines={c.lines} as="div" />
                </div>
              </article>
            ))}
          </div>
          <p className="cases__note">{fr('Mme R. et M. K. sont des cas fictifs.')}</p>
        </div>
      );
  }
}
