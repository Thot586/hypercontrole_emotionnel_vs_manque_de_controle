import { useEffect } from 'react';
import { parties } from './content/comment';
import { fr, Lines } from './lib/text';
import { useScrollSpy } from './hooks/useScrollSpy';
import { NavBar, type NavVolet } from './components/NavBar';
import { Hero } from './components/Hero';
import { Part } from './components/Part';
import { Pourquoi } from './components/Pourquoi';
import { Glossaire } from './components/Glossaire';
import { Icon } from './components/Icon';

const TONE = { oc: 'var(--oc)', uc: 'var(--uc)', neutral: 'var(--nt)' } as const;

const VOLETS: NavVolet[] = [
  {
    id: 'comment',
    num: 1,
    label: 'Comment',
    subs: parties.map((p) => ({ id: p.id, label: p.short, num: p.num, tone: TONE[p.tone] })),
  },
  {
    id: 'pourquoi',
    num: 2,
    label: 'Pourquoi',
    subs: [
      { id: 'tableau', label: 'Le tableau', num: 1, tone: 'var(--ink)' },
      { id: 'jeu', label: 'L’affirmation et le jeu', num: 2, tone: 'var(--ink)' },
      { id: 'conclusion', label: 'Conclusion', num: 3, tone: 'var(--ink)' },
    ],
  },
];

const EXTRA: NavVolet = {
  id: 'glossaire',
  num: 0,
  label: 'Glossaire',
  subs: [
    { id: 'glossaire-liste', label: 'Glossaire', tone: 'var(--warn)' },
    { id: 'sources', label: 'Sources', tone: 'var(--ink-3)' },
  ],
};

export function App() {
  const spy = useScrollSpy();

  // Adresse avec ancre (#etats, #tableau…) : la page est dessinée après le chargement,
  // donc le défilement vers l'ancre se fait ici, une fois les polices prêtes.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: 'auto' });
    document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(go)));
  }, []);
  return (
    <>
      <a className="skip" href="#contenu">
        Aller au contenu
      </a>
      <NavBar volets={VOLETS} extra={EXTRA} spy={spy} />
      <div className="page">
        <main id="contenu">
          <Hero />

          <section className="volet wrap" id="comment" data-spy="volet" aria-labelledby="comment-title">
            <header className="volet__head">
              <span className="volet__num" aria-hidden="true">
                1
              </span>
              <h2 className="volet__title" id="comment-title">
                Comment accompagner
              </h2>
              <Lines
                className="volet__lead"
                lines={['3 parties, à lire dans l’ordre ou séparément.', 'Chaque ligne s’ouvre d’un clic.']}
              />
            </header>
            {parties.map((p) => (
              <Part key={p.id} part={p} />
            ))}
          </section>

          <Pourquoi />
          <Glossaire />
        </main>

        <footer className="foot">
          <div className="wrap foot__inner">
            <p className="foot__credit">{fr('Dr FENOHASINA T.J. Felicien - Psychiatre - développeur d’application web')}</p>
            <a href="#haut" className="btn btn--quiet">
              <Icon name="up" />
              Retour en haut
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
