import type { Part as PartT, Section } from '../content/types';
import { Lines, fr } from '../lib/text';
import type { ViewId } from '../routes';
import { Blocks } from './Blocks';
import { Doodle } from './Doodle';
import { Icon } from './Icon';
import { Crumbs, Pager, ViewTitle } from './ViewParts';

export type OpenMap = Record<string, boolean>;

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Place l'en-tête de la sous-partie juste sous la barre, une fois la page redessinée. */
function reveal(id: string, onlyIfAbove = false) {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const nav = document.querySelector('.nav')?.getBoundingClientRect().bottom ?? 0;
      const top = el.getBoundingClientRect().top;
      if (onlyIfAbove && top >= nav) return;
      window.scrollTo({ top: top + window.scrollY - nav - 12, behavior: reduced() ? 'instant' : 'smooth' });
    }),
  );
}

function Accordion({ s, index, open, onToggle }: { s: Section; index: number; open: boolean; onToggle: () => void }) {
  return (
    <div className="acc" id={s.id} data-open={open}>
      <h2 className="acc__h">
        <button
          type="button"
          className="acc__btn"
          id={`${s.id}-btn`}
          aria-expanded={open}
          aria-controls={`${s.id}-panel`}
          onClick={onToggle}
        >
          <span className="acc__icon" aria-hidden="true">
            {s.art ? <Doodle id={s.art} /> : <span className="acc__num">{index + 1}</span>}
          </span>
          <span>
            <span className="acc__title">{fr(s.title)}</span>
            <span className="acc__sum">{fr(s.summary)}</span>
          </span>
          <span className="acc__chev" aria-hidden="true">
            <Icon name="chevron" />
          </span>
        </button>
      </h2>
      <div className="acc__panel" id={`${s.id}-panel`} role="region" aria-labelledby={`${s.id}-btn`}>
        <div className="acc__clip">
          <div className="acc__inner">
            <Blocks blocks={s.blocks} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Une partie du volet « Comment », seule à l'écran. */
export function PartView({ part, open, setOpen }: { part: PartT; open: OpenMap; setOpen: (fn: (o: OpenMap) => OpenMap) => void }) {
  const allOpen = part.sections.every((s) => open[s.id]);
  return (
    <article className={`view part part--${part.tone}`} aria-labelledby="view-title">
      <Crumbs view={part.id as ViewId} />
      <header className="part__head">
        <span className="part__num" aria-hidden="true">
          {part.num}
        </span>
        <div>
          <span className="part__label">Partie {part.num}</span>
          <ViewTitle className="part__title">{fr(part.title)}</ViewTitle>
          <Lines lines={part.lead} className="part__lead" />
        </div>
        <Doodle id={part.art} className="part__art" />
      </header>

      <div className="part__body">
        {part.safety && (
          <aside className="safety" aria-label="Sécurité">
            <Doodle id="ico-lifebuoy" />
            <Lines lines={part.safety} as="div" />
          </aside>
        )}
        {part.intro && <Blocks blocks={part.intro} />}

        <div className="part__tools">
          <p className="part__count">{fr(`${part.sections.length} sous-parties, à ouvrir selon vos besoins.`)}</p>
          <button
            type="button"
            className="btn btn--quiet"
            onClick={() => setOpen((o) => ({ ...o, ...Object.fromEntries(part.sections.map((s) => [s.id, !allOpen])) }))}
          >
            <Icon name={allOpen ? 'collapse' : 'expand'} />
            {allOpen ? 'Tout fermer' : 'Tout ouvrir'}
          </button>
        </div>
        <div className="acc-list">
          {part.sections.map((s, i) => (
            <Accordion
              key={s.id}
              s={s}
              index={i}
              open={!!open[s.id]}
              onToggle={() => {
                const opening = !open[s.id];
                // Une seule sous-partie ouverte à la fois : les autres se ferment.
                setOpen((o) => ({
                  ...o,
                  ...Object.fromEntries(part.sections.map((x) => [x.id, false])),
                  [s.id]: opening,
                }));
                // L'écran se cale sur la sous-partie ouverte. À la fermeture, son titre reste visible.
                reveal(s.id, !opening);
              }}
            />
          ))}
        </div>
      </div>

      <Pager view={part.id as ViewId} />
    </article>
  );
}
