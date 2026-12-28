import type { ReactNode } from 'react';
import { fr } from '../lib/text';
import { neighbours, viewById, type ViewId } from '../routes';
import { Vignette } from './Images';
import { Icon } from './Icon';

/** Titre d'une vue : reçoit le focus au changement de vue, pour les lecteurs d'écran. */
export function ViewTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h1 id="view-title" tabIndex={-1} className={className}>
      {children}
    </h1>
  );
}

/** Précédent et suivant, en bas de chaque vue. */
export function Pager({ view }: { view: ViewId }) {
  const { prev, next } = neighbours(view);
  return (
    <>
      {viewById[view].contents.length > 0 && (
        <p className="plan-retour"><a className="lx-touche lx-touche--petite" href={`#plan-${view}`}>Revenir au plan de cette partie</a></p>
      )}
      <nav className="pager" aria-label="Changer de partie">
        {prev ? (
          <a className="pager__card pager__card--prev lx-carte lx-carte--touche" href={`#${prev.id}`}>
            <span className="pager__dir">
              <Icon name="prev" />
              Précédent
            </span>
            <span className="pager__title">{fr(prev.id === 'accueil' ? 'Accueil et sommaire' : prev.short)}</span>
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a className="pager__card pager__card--next lx-carte lx-carte--touche" href={`#${next.id}`} style={{ '--tone': next.tone } as React.CSSProperties}>
            <span className="pager__dir">
              Suivant
              <Icon name="next" />
            </span>
            <span className="pager__title">
              {/* Le titre suit : le portrait est décoratif ici. */}
              <Vignette art={next.art} scene={next.scene && { ...next.scene, alt: '' }} />
              {fr(next.short === 'Glossaire' ? 'Glossaire et sources' : next.title)}
            </span>
          </a>
        ) : (
          <span />
        )}
      </nav>
    </>
  );
}
