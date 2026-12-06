import { fr } from '../lib/text';
import { Doodle } from './Doodle';

/**
 * Accueil : le titre, puis le curseur du contrôle émotionnel.
 * L'illustration se lit seule : 2 profils aux extrémités, le même but au centre.
 */
export function Hero() {
  return (
    <section className="hero wrap" id="haut" aria-labelledby="titre">
      <h1 className="hero__title" id="titre">
        Surcontrôle et manque de contrôle émotionnel
      </h1>
      <p className="hero__sub">{fr('Guide pratique pour l’équipe soignante.')}</p>
      <div className="hero__ctas">
        <a className="btn btn--primary btn--big" href="#comment">
          <span className="btn__num">1</span>
          Comment accompagner
        </a>
        <a className="btn btn--big" href="#pourquoi">
          <span className="btn__num">2</span>
          Pourquoi une méthode
        </a>
      </div>

      <figure className="gauge" aria-labelledby="gauge-title">
        <figcaption className="gauge__title" id="gauge-title">
          {fr('Où se situe la personne ?')}
        </figcaption>
        <div className="gauge__track">
          <div className="stop stop--oc">
            <Doodle id="ill-mme-r" />
            <div>
              <div className="stop__name">Surcontrôle</div>
              <div className="stop__what">Elle retient tout.</div>
            </div>
          </div>
          <div className="way way--oc">
            <Doodle id="ill-arrow" />
            <span>Assouplir</span>
          </div>
          <div className="stop stop--ok">
            <Doodle id="ill-flex" />
            <div>
              <div className="stop__name">Contrôle souple</div>
              <div className="stop__what">{fr('Le but, pour les 2.')}</div>
            </div>
          </div>
          <div className="way way--uc way--rev">
            <Doodle id="ill-arrow" />
            <span>Apaiser et structurer</span>
          </div>
          <div className="stop stop--uc">
            <Doodle id="ill-m-k" />
            <div>
              <div className="stop__name">Manque de contrôle</div>
              <div className="stop__what">Ses émotions débordent.</div>
            </div>
          </div>
        </div>
        <p className="gauge__end">{fr('Les 2 profils visent le même but, par des chemins opposés.')}</p>
      </figure>
    </section>
  );
}
