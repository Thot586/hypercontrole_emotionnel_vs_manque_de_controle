import { useLayoutEffect } from 'react';
import { regleLEcran } from '../../vendor/socle/ecran.js';
import { tailles } from '../content/images';
import { fr, rich } from '../lib/text';
import { VIEWS, VOLETS } from '../routes';
import { Doodle } from './Doodle';
import { Icon } from './Icon';
import { Scene, Vignette } from './Images';
import { StepNum } from './NavBar';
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

type Repere = { scene: (typeof ATTENTE)[keyof typeof ATTENTE]; ton: 'oc' | 'ok' | 'uc'; nom: string; quoi: string };

function Stop({ scene, ton, nom, quoi }: Repere) {
  const [w, h] = tailles[scene.src] ?? [3, 4];
  return (
    <div className={`stop stop--${ton}`}>
      <div className="stop__image ec-image" style={{ '--ratio': w / h } as React.CSSProperties}>
        <Scene scene={scene} className="stop__scene" eager />
      </div>
      <div>
        <div className="stop__name">{fr(nom)}</div>
        <div className="stop__what">{fr(quoi)}</div>
      </div>
    </div>
  );
}

function Way({ ton, children }: { ton: 'oc' | 'uc'; children: string }) {
  return (
    <div className={`way way--${ton}${ton === 'uc' ? ' way--rev' : ''}`}>
      <Doodle id="ill-arrow" />
      <Icon name="next" />
      <span>{children}</span>
    </div>
  );
}

function Gauge() {
  return (
    <figure className="gauge lx-carte lx-carte--grande" aria-labelledby="gauge-title">
      <div className="gauge__tete">
        <figcaption className="gauge__title" id="gauge-title">
          {fr('Où se situe la personne ?')}
        </figcaption>
        <p className="gauge__cas ec-facultatif">{fr('Le soignant est en retard. 2 personnes attendent.')}</p>
      </div>
      {/* Les flèches ont leur colonne, plus étroite que celles des personnes. */}
      <div className="gauge__track" data-colonnes-inegales>
        <Stop scene={ATTENTE.mmeR} ton="oc" nom={`Sur\u00adcontrôle`} quoi="Elle retient tout." />
        <Way ton="oc">Assouplir</Way>
        <Stop scene={ATTENTE.souple} ton="ok" nom="Contrôle souple" quoi="Le but, pour les 2." />
        <Way ton="uc">Apaiser et structurer</Way>
        <Stop scene={ATTENTE.mK} ton="uc" nom="Manque de contrôle" quoi="Ses émotions débordent." />
      </div>
      <p className="gauge__end ec-facultatif">{fr('Les 2 profils visent le même but, par des chemins opposés.')}</p>
    </figure>
  );
}

/**
 * Accueil : le titre, les 2 profils, puis les 6 parties. Le tout tient sur le premier écran.
 * Chaque carte du sommaire ouvre une partie, seule à l'écran.
 */
export function Accueil({ visited }: { visited: Set<string> }) {
  // ecran.js mesure la page et choisit sa présentation. Il suit ensuite la fenêtre et les polices.
  useLayoutEffect(() => regleLEcran(), []);

  return (
    <div className="view home ec-premier" data-serre="0">
      <header className="home__head">
        <ViewTitle className="home__title">{rich('[[dysregulation|Dysrégulation émotionnelle]]')}</ViewTitle>
        <p className="home__sub ec-facultatif">{fr('Distinguer le surcontrôle émotionnel du manque de contrôle émotionnel.')}</p>
      </header>

      <Gauge />

      <section aria-labelledby="toc-title">
        <h2 className="visually-hidden" id="toc-title">
          Sommaire
        </h2>
        <div className="toc">
          {([1, 2] as const).map((n) => (
            <section className="toc__volet" key={n} aria-labelledby={`toc-v${n}`}>
              <h3 className="toc__vtitle" id={`toc-v${n}`}>
                <span className="toc__vnum lx-medaillon" aria-hidden="true">
                  {n}
                </span>
                <span className="toc__vlong">{fr(VOLETS[n].title)}</span>
                <span className="toc__vcourt">{VOLETS[n].label}</span>
              </h3>
              <ol className="toc__list">
                {VIEWS.filter((v) => v.volet === n).map((v) => (
                  <li key={v.id}>
                    <a className="toc-card lx-carte lx-carte--touche" href={`#${v.id}`}>
                      <span className="toc-card__art lx-niche lx-niche--petite" aria-hidden="true">
                        <Vignette art={v.art} scene={v.scene} eager />
                      </span>
                      <span>
                        <span className="toc-card__title">
                          <StepNum v={v} done={visited.has(v.id)} />
                          <span>
                            {fr(v.short)}
                            {visited.has(v.id) && <span className="visually-hidden"> (déjà vue)</span>}
                          </span>
                        </span>
                        <span className="toc-card__contents">
                          {v.contents.map((c, i) => (
                            <span key={i} className="line">
                              {fr(c.title)}
                            </span>
                          ))}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
