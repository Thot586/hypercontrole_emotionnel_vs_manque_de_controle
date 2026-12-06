import { useEffect, useState } from 'react';
import { glossaire } from '../content/glossaire';
import { sources } from '../content/sources';
import { Lines, fr } from '../lib/text';
import { Doodle } from './Doodle';
import { Icon } from './Icon';
import { RETOUR } from './Term';

const sorted = [...glossaire].sort((a, b) => a.term.localeCompare(b.term, 'fr', { sensitivity: 'base' }));

/** Glossaire : chaque mot surligné du texte mène à son entrée. */
export function Glossaire() {
  // L'entrée ouverte depuis un mot du texte propose de revenir au texte.
  const [from, setFrom] = useState<string | null>(null);
  useEffect(() => {
    const sync = () => {
      let r: string | null = null;
      try {
        r = sessionStorage.getItem(RETOUR);
      } catch {
        r = null;
      }
      setFrom(r && location.hash === `#g-${r}` ? r : null);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  return (
    <section className="volet wrap" id="glossaire" data-spy="volet" aria-labelledby="glossaire-title">
      <header className="volet__head">
        <span className="volet__num" aria-hidden="true" style={{ background: 'var(--surface)', boxShadow: 'var(--edge), var(--sh-1)' }}>
          <Doodle id="ico-book" />
        </span>
        <h2 className="volet__title" id="glossaire-title">
          Glossaire
        </h2>
        <p className="volet__lead">{fr('Les mots surlignés dans le texte, expliqués.')}</p>
      </header>

      <dl className="gloss" id="glossaire-liste" data-spy="sub">
        {sorted.map((t) => (
          <div className="gloss__item" id={`g-${t.id}`} key={t.id}>
            <dt className="gloss__term" lang={t.full ? 'en' : undefined}>
              {fr(t.term)}
            </dt>
            {t.full && <dd className="gloss__full" style={{ margin: 0 }}>{fr(t.full)}</dd>}
            <dd className="gloss__def">
              <Lines lines={t.definition} as="div" />
            </dd>
            {from === t.id && (
              <dd className="gloss__back" style={{ margin: '0.6rem 0 0' }}>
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
        ))}
      </dl>

      <section className="sources" id="sources" data-spy="sub" aria-labelledby="sources-title">
        <h3 className="block__title" id="sources-title" style={{ marginTop: '3rem', marginBottom: '1rem' }}>
          Sources
        </h3>
        <ul className="sources__list">
          {sources.map((s, i) => (
            <li key={i}>
              {s.text}{' '}
              {s.url && (
                <a href={s.url} target="_blank" rel="noopener">
                  {fr(`Lire l’article`)}
                  <span className="visually-hidden"> (nouvel onglet)</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
