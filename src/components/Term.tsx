import { useState } from 'react';
import {
  useFloating,
  useHover,
  useFocus,
  useDismiss,
  useRole,
  useInteractions,
  offset,
  flip,
  shift,
  autoUpdate,
  safePolygon,
  FloatingPortal,
} from '@floating-ui/react';
import { glossaireParId } from '../content/glossaire';
import { fr } from '../lib/text';

/** « Perfectionnisme » devient « perfectionnisme » ; « GPM » et « RO-DBT » restent tels quels. */
const defaultLabel = (t: string) => (/^\p{Lu}\p{Ll}/u.test(t) ? t[0].toLowerCase() + t.slice(1) : t);

/** Clé de session : le lecteur vient d'un mot du texte et peut y revenir. */
export const RETOUR = 'glossaire-retour';

/**
 * Mot difficile : surligné, définition au survol ou au focus,
 * un clic mène à son entrée du glossaire.
 */
export function Term({ id, label }: { id: string; label?: string }) {
  const entry = glossaireParId[id];
  const [open, setOpen] = useState(false);
  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    placement: 'top',
    middleware: [offset(10), flip({ padding: 12 }), shift({ padding: 12 })],
    whileElementsMounted: autoUpdate,
  });
  const hover = useHover(context, { delay: { open: 120, close: 80 }, handleClose: safePolygon(), mouseOnly: true });
  const focus = useFocus(context);
  const dismiss = useDismiss(context);
  const role = useRole(context, { role: 'tooltip' });
  const { getReferenceProps, getFloatingProps } = useInteractions([hover, focus, dismiss, role]);

  if (!entry) return <>{label ?? id}</>;

  return (
    <>
      <a
        ref={refs.setReference}
        className="term"
        href={`#g-${id}`}
        onClick={() => {
          try {
            sessionStorage.setItem(RETOUR, id);
          } catch {
            /* stockage indisponible : le bouton Retour du navigateur suffit */
          }
          setOpen(false);
        }}
        {...getReferenceProps()}
      >
        {label ?? fr(defaultLabel(entry.term))}
      </a>
      {open && (
        <FloatingPortal>
          <div ref={refs.setFloating} className="tip" style={floatingStyles} {...getFloatingProps()}>
            <div className="tip__term">{fr(entry.term)}</div>
            {entry.full && <div className="tip__full">{fr(entry.full)}</div>}
            <div className="lines">
              {entry.definition.map((l, i) => (
                <span className="line" key={i}>
                  {fr(l)}
                </span>
              ))}
            </div>
            <div className="tip__go">Cliquez pour ouvrir le glossaire.</div>
          </div>
        </FloatingPortal>
      )}
    </>
  );
}
