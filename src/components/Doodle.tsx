import { art, type ArtId } from '../art';

/**
 * Pictogramme au feutre, intégré au document pour suivre le thème.
 * Sans `label`, il est décoratif et caché aux lecteurs d'écran.
 */
export function Doodle({ id, label, className }: { id: ArtId; label?: string; className?: string }) {
  return (
    <span
      className={`doodle${className ? ` ${className}` : ''}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: art(id) }}
    />
  );
}
