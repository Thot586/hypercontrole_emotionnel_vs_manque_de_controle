import { useState } from 'react';
import { glossaire } from '../content/glossaire';
import { sources } from '../content/sources';
import { Lines, fr } from '../lib/text';
import { Doodle } from './Doodle';
import { Icon } from './Icon';
import { RETOUR } from './Term';
import { ViewTitle } from './ViewParts';

const sorted = [...glossaire].sort((a, b) => a.term.localeCompare(b.term, 'fr', { sensitivity: 'base' }));

/** Sans accent ni majuscule : « methode » trouve « Méthode ». */
const plat = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

const texteDe = (t: (typeof glossaire)[number]) => plat([t.term, t.full ?? '', ...t.definition].join(' ').replace(/\[\[|\]\]|\*\*/g, ' '));

function fromTerm(): string | null {
  try {
    return sessionStorage.getItem(RETOUR);
  } catch {
    return null;
  }
}

/** Glossaire et sources. Un mot surligné du texte ouvre son entrée, mise en évidence. */
export function GlossaireView({ target }: { target: string | null }) {
  const from = fromTerm();
  const [cherche, setCherche] = useState('');
  const mots = plat(cherche).split(/\s+/).filter(Boolean);
  const trouves = sorted.filter((t) => mots.every((m) => texteDe(t).includes(m)));
  return (
    <article className="view" aria-labelledby="view-title">
      <header className="gloss-head">
        <Doodle id="ico-book" />
        <ViewTitle className="block__title">Glossaire</ViewTitle>
        <div className="gloss-cherche">
          <input
            className="lx-champ"
            type="search"
            aria-label="Chercher un mot"
            placeholder="Chercher un mot"
            value={cherche}
            onChange={(e) => setCherche(e.target.value)}
          />
          <a className="lx-touche lx-touche--petite" href="#sources">
            Sources
          </a>
        </div>
      </header>
      <p className="visually-hidden" role="status">
        {mots.length > 0 && trouves.length > 0 && `${trouves.length} ${trouves.length > 1 ? 'mots trouvés' : 'mot trouvé'}`}
      </p>
      {trouves.length === 0 && (
        <p className="gloss-rien" role="status">
          {fr('Aucun mot trouvé. Essayez un autre mot.')}
        </p>
      )}

      <dl className="gloss">
        {trouves.map((t) => {
          const hit = target === `g-${t.id}`;
          return (
            <div className={`gloss__item lx-carte${hit ? ' is-target' : ''}`} id={`g-${t.id}`} key={t.id}>
              <dt className="gloss__term" lang={t.full === 'mot anglais' ? 'en' : undefined}>
                {fr(t.term)}
              </dt>
              {t.full && <dd className="gloss__full">{fr(t.full)}</dd>}
              <dd className="gloss__def">
                <Lines lines={t.definition} as="div" />
              </dd>
              {hit && from === t.id && (
                <dd className="gloss__back">
                  <button
                    type="button"
                    className="lx-touche lx-touche--petite"
                    onClick={() => {
                      try {
                        sessionStorage.removeItem(RETOUR);
                      } catch {
                        /* rien à effacer */
                      }
                      history.back();
                    }}
                  >
                    <Icon name="back" />
                    Revenir au texte
                  </button>
                </dd>
              )}
            </div>
          );
        })}
      </dl>

      <section className="sources" id="sources" aria-labelledby="sources-title">
        <h2 className="sources__title" id="sources-title">
          Sources
        </h2>
        <ul className="sources__list">
          {sources.map((s, i) => (
            <li key={i}>
              {s.text}{' '}
              {s.url && (
                <a href={s.url} target="_blank" rel="noopener">
                  {fr('Lire l’article')}
                  <span className="visually-hidden"> (nouvel onglet)</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
