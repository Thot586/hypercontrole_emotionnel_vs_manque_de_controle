import type { SceneData } from '../content/types';
import type { ArtId } from '../art';
import incluses from 'virtual:images-incluses';
import { tailles } from '../content/images';
import { fr } from '../lib/text';
import { Doodle } from './Doodle';

/**
 * Scène peinte : taille déclarée, texte alternatif, chargement différé sauf sur l'accueil.
 * Une image qui n'est pas encore posée dans public/img/ ne s'affiche pas (tools/images/poser.py).
 */
export function Scene({ scene, className = 'scene', eager }: { scene: SceneData; className?: string; eager?: boolean }) {
  const taille = tailles[scene.src];
  if (!taille) return null;
  const image = (
    <img
      className={scene.legende ? 'scene' : className}
      src={incluses[scene.src] ?? scene.src}
      width={taille[0]}
      height={taille[1]}
      alt={scene.alt}
      loading={eager ? undefined : 'lazy'}
      decoding="async"
    />
  );
  if (!scene.legende) return image;
  return (
    <figure className={className}>
      {image}
      <figcaption>{fr(scene.legende)}</figcaption>
    </figure>
  );
}

/** Le repère d'une partie : le portrait rond de la personne suivie, ou un pictogramme au feutre. */
export function Vignette({
  art,
  scene,
  className = '',
  eager,
}: {
  art?: ArtId;
  scene?: SceneData;
  className?: string;
  eager?: boolean;
}) {
  if (scene) return <Scene scene={scene} className={`portrait ${className}`.trim()} eager={eager} />;
  return art ? <Doodle id={art} className={className || undefined} /> : null;
}
