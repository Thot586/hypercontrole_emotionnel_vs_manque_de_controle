import { fr } from '../lib/text';
import { viewById, type ViewId } from '../routes';

/** Ce que contient la partie, dès son premier écran : un lien par sous-partie. */
export function PlanDePartie({ view }: { view: ViewId }) {
  return (
    <nav id={`plan-${view}`} className="plan" aria-label="Dans cette partie">
      <ol>
        {viewById[view].contents.map((c) => (
          <li key={c.id}>
            <a className="lx-touche lx-touche--petite" href={`#${c.id}`}>
              {fr(c.title)}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
