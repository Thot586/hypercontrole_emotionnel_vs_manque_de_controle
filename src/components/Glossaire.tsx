import { glossaire } from '../content/glossaire';
import { sources } from '../content/sources';
import { Lines, fr } from '../lib/text';
import { Doodle } from './Doodle';
import { Icon } from './Icon';
import { RETOUR } from './Term';
import { Crumbs, ViewTitle } from './ViewParts';

const sorted = [...glossaire].sort((a, b) => a.term.localeCompare(b.term, 'fr', { sensitivity: 'base' }));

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
  return (
    <article className="view" aria-labelledby="view-title">
      <Crumbs view="glossaire" />
      <header className="gloss-head">
        <Doodle id="ico-book" />
        <div>
          <ViewTitle className="block__title">Glossaire</ViewTitle>
          <p className="block__lead">{fr('Les mots surlignés dans le texte, expliqués.')}</p>
        </div>
      </header>

      <dl className="gloss">
        {sorted.map((t) => {
          const hit = target === `g-${t.id}`;
          return (
            <div className={`gloss__item${hit ? ' is-target' : ''}`} id={`g-${t.id}`} key={t.id}>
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
                    className="btn"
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
