import { exerciceDe, type PartieDeCours } from '../content/parcours';
import { fr, Lines } from '../lib/text';

export function EntreeCours({ partie }: { partie: PartieDeCours }) {
  const { situation, objectif } = exerciceDe(partie);
  return (
    <div className="entree-cours lx-creux">
      <Lines lines={situation} />
      <p><strong>{fr(objectif)}</strong></p>
    </div>
  );
}

export function RappelCours({ partie }: { partie: PartieDeCours }) {
  const { question, reponse, source } = exerciceDe(partie);
  return (
    <section className="rappel-cours lx-carte" id={`rappel-${partie}`} aria-labelledby={`question-${partie}`}>
      <h2 id={`question-${partie}`}>{fr(question)}</h2>
      <details>
        <summary className="lx-touche lx-touche--petite">{fr('Voir la réponse')}</summary>
        <Lines lines={reponse} />
        {source && <p><a href={`#${source.id}`}>{fr(source.label)}</a></p>}
      </details>
    </section>
  );
}
