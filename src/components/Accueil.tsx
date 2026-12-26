import { fr, rich } from '../lib/text';
import { VIEWS, VOLETS, viewById } from '../routes';
import { Doodle } from './Doodle';
import { Icon } from './Icon';
import { Scene, Vignette } from './Images';
import { ViewTitle } from './ViewParts';

/** La même salle d'attente : 2 réactions, puis le contrôle souple. */
const ATTENTE = {
  mmeR: {
    src: './img/attente-mme-r.webp',
    alt: 'Mme R. attend, assise, les mains serrées. Elle garde son inquiétude pour elle.',
  },
  souple: {
    src: './img/attente-souple.webp',
    alt: 'Mme R. parle et M. K. l’écoute, assis face à face. Les 2 sont calmes.',
  },
  mK: {
    src: './img/attente-m-k.webp',
    alt: 'M. K. s’est levé, il crie et montre l’horloge. La main sur la poitrine, il est très en colère.',
  },
};

function Gauge() {
  return (
    <figure className="gauge lx-carte lx-carte--grande" aria-labelledby="gauge-title">
      <figcaption className="gauge__title" id="gauge-title">
        {fr('Où se situe la personne ?')}
      </figcaption>
      <p className="gauge__cas">{fr('Le soignant est en retard. 2 personnes attendent.')}</p>
      <div className="gauge__track">
        <div className="stop stop--oc">
          <Scene scene={ATTENTE.mmeR} className="stop__scene" eager />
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
          <Scene scene={ATTENTE.souple} className="stop__scene stop__scene--large" eager />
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
          <Scene scene={ATTENTE.mK} className="stop__scene" eager />
          <div>
            <div className="stop__name">Manque de contrôle</div>
            <div className="stop__what">Ses émotions débordent.</div>
          </div>
        </div>
      </div>
      <p className="gauge__end">{fr('Les 2 profils visent le même but, par des chemins opposés.')}</p>
    </figure>
  );
}

/**
 * Accueil : le titre, le curseur du contrôle émotionnel, puis le sommaire.
 * Chaque carte du sommaire ouvre une partie, seule à l'écran.
 */
export function Accueil({ visited }: { visited: Set<string> }) {
  return (
    <div className="view home">
      <header className="home__head">
        <ViewTitle className="home__title">{rich('[[dysregulation|Dysrégulation émotionnelle]]')}</ViewTitle>
        <p className="home__sub">{fr('Distinguer le surcontrôle émotionnel du manque de contrôle émotionnel.')}</p>
      </header>

      <Gauge />

      <section className="toc" aria-labelledby="toc-title">
        <h2 className="toc__title" id="toc-title">
          Sommaire
        </h2>
        <div className="toc__volets">
          {([1, 2] as const).map((n) => (
            <section className="toc__volet" key={n} aria-labelledby={`toc-v${n}`}>
              <header className="toc__vhead">
                <span className="toc__vnum lx-medaillon" aria-hidden="true">
                  {n}
                </span>
                <div>
                  <h3 className="toc__vtitle" id={`toc-v${n}`}>
                    {fr(VOLETS[n].title)}
                  </h3>
                </div>
              </header>
              <ol className="toc__list">
                {VIEWS.filter((v) => v.volet === n).map((v) => (
                  <li key={v.id}>
                    <a className="toc-card lx-carte lx-carte--touche" href={`#${v.id}`} style={{ '--tone': v.tone } as React.CSSProperties}>
                      <span className="toc-card__art lx-niche lx-niche--petite" aria-hidden="true">
                        <Vignette art={v.art} scene={v.scene} eager />
                      </span>
                      <span className="toc-card__body">
                        <span className="toc-card__kicker">
                          Partie {v.num}
                          {visited.has(v.id) && (
                            <span className="toc-card__seen">
                              <Icon name="check" />
                              déjà vue
                            </span>
                          )}
                        </span>
                        <span className="toc-card__title">{fr(v.title)}</span>
                        <span className="toc-card__contents">
                          {v.contents.map((c, i) => (
                            <span key={i} className="line">
                              {fr(c.title)}
                            </span>
                          ))}
                        </span>
                      </span>
                      <span className="toc-card__go" aria-hidden="true">
                        <Icon name="right" />
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <a className="toc-gloss lx-carte lx-carte--touche" href="#glossaire">
          <Doodle id="ico-book" />
          <span>
            <span className="toc-card__title">{fr(viewById.glossaire.title)}</span>
            <span className="toc-gloss__lead">{fr('Définitions des mots difficiles. Références citées.')}</span>
          </span>
          <span className="toc-card__go" aria-hidden="true">
            <Icon name="right" />
          </span>
        </a>
      </section>
    </div>
  );
}
