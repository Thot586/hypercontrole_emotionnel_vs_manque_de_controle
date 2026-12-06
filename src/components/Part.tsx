import { useEffect, useState } from 'react';
import type { Part as PartT, Section } from '../content/types';
import { Lines, fr } from '../lib/text';
import { Blocks } from './Blocks';
import { Doodle } from './Doodle';
import { Icon } from './Icon';

function Accordion({ s, index, open, onToggle }: { s: Section; index: number; open: boolean; onToggle: () => void }) {
  return (
    <div className="acc" id={s.id} data-open={open}>
      <h4 className="acc__h">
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
      </h4>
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

/** Une grande partie du volet « Comment » : en-tête, sécurité visible, sous-parties repliables. */
export function Part({ part }: { part: PartT }) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const allOpen = part.sections.every((s) => open[s.id]);

  // Un lien vers une sous-partie l'ouvre.
  useEffect(() => {
    const sync = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (part.sections.some((s) => s.id === id)) setOpen((o) => ({ ...o, [id]: true }));
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [part.sections]);

  return (
    <section className={`part part--${part.tone}`} id={part.id} aria-labelledby={`${part.id}-title`} data-spy="sub">
      <header className="part__head">
        <span className="part__num" aria-hidden="true">
          {part.num}
        </span>
        <div>
          <span className="part__label">Partie {part.num}</span>
          <h3 className="part__title" id={`${part.id}-title`}>
            {fr(part.title)}
          </h3>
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
          <button
            type="button"
            className="btn btn--quiet"
            onClick={() => setOpen(Object.fromEntries(part.sections.map((s) => [s.id, !allOpen])))}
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
              onToggle={() => setOpen((o) => ({ ...o, [s.id]: !o[s.id] }))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
