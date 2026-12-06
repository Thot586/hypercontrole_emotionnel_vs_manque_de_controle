import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { pourquoi } from '../content/pourquoi';
import { fr } from '../lib/text';
import { Doodle } from './Doodle';
import { Icon } from './Icon';

type Idea = { id: string; text: string };
type Board = Record<string, Idea[]>;

const KEY = 'tableau-methode-v1';
const T = pourquoi.tableau;

function load(): Board {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Board;
  } catch {
    /* stockage indisponible ou illisible : tableau vide */
  }
  return {};
}

const uid = () => Math.random().toString(36).slice(2, 10);

/** Zone de saisie qui grandit avec le texte. Entrée ajoute, Maj + Entrée va à la ligne. */
function Adder({ label, onAdd }: { label: string; onAdd: (t: string) => void }) {
  const [v, setV] = useState('');
  const ref = useRef<HTMLTextAreaElement>(null);
  const grow = () => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  };
  const submit = () => {
    const t = v.trim();
    if (!t) return;
    onAdd(t);
    setV('');
    requestAnimationFrame(grow);
  };
  return (
    <div className="adder">
      <textarea
        ref={ref}
        rows={1}
        value={v}
        aria-label={label}
        placeholder="Ajouter une idée"
        onChange={(e) => {
          setV(e.target.value);
          grow();
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
      />
      <button type="button" className="icon-btn" onClick={submit} aria-label={`Ajouter : ${label}`} title="Ajouter">
        <Icon name="plus" />
      </button>
    </div>
  );
}

function IdeaItem({
  idea,
  fresh,
  onSave,
  onDelete,
}: {
  idea: Idea;
  fresh: boolean;
  onSave: (t: string) => void;
  onDelete: () => void;
}) {
  const [leaving, setLeaving] = useState(false);
  // La ligne s'efface en douceur avant de disparaître.
  const remove = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return onDelete();
    setLeaving(true);
    window.setTimeout(onDelete, 150);
  };
  return (
    <li className={`idea${fresh ? ' is-new' : ''}${leaving ? ' is-leaving' : ''}`}>
      <div
        className="idea__text"
        contentEditable="plaintext-only"
        suppressContentEditableWarning
        role="textbox"
        aria-label="Modifier cette idée"
        onBlur={(e) => {
          const t = (e.currentTarget.textContent ?? '').trim();
          if (!t) remove();
          else if (t !== idea.text) onSave(t);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            e.currentTarget.blur();
          }
        }}
      >
        {idea.text}
      </div>
      <button type="button" className="icon-btn idea__del" onClick={remove} aria-label={`Supprimer : ${idea.text}`} title="Supprimer">
        <Icon name="trash" />
      </button>
    </li>
  );
}

/**
 * Tableau à remplir avec le public : 2 colonnes, 2 lignes.
 * Les idées restent dans ce navigateur. Impression en A4 paysage, couleurs gardées.
 */
export function Tableau({ hint }: { hint: string }) {
  const [board, setBoard] = useState<Board>(load);
  const [saved, setSaved] = useState<'ok' | 'off'>('ok');
  const [fresh, setFresh] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const first = useRef(true);
  const [confirm, setConfirm] = useState(false);
  const [big, setBig] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(board));
      setSaved('ok');
      // Petite confirmation « Enregistré », sauf au chargement de la page.
      if (!first.current) setTick((t) => t + 1);
    } catch {
      setSaved('off');
    }
    first.current = false;
  }, [board]);

  useEffect(() => {
    if (!tick) return;
    const t = window.setTimeout(() => setTick(0), 1600);
    return () => window.clearTimeout(t);
  }, [tick]);

  const count = Object.values(board).reduce((n, l) => n + l.length, 0);

  const update = (cell: string, fn: (l: Idea[]) => Idea[]) => setBoard((b) => ({ ...b, [cell]: fn(b[cell] ?? []) }));

  // Affichage en grand : plein écran si possible, sinon le tableau couvre la page.
  const toggleBig = useCallback(async () => {
    const el = boardRef.current;
    if (!el) return;
    if (big) {
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => undefined);
      setBig(false);
      return;
    }
    setBig(true);
    if (el.requestFullscreen) await el.requestFullscreen().catch(() => undefined);
  }, [big]);

  useEffect(() => {
    const onFs = () => {
      if (!document.fullscreenElement) setBig(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && big && !document.fullscreenElement) setBig(false);
    };
    document.addEventListener('fullscreenchange', onFs);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('fullscreenchange', onFs);
      document.removeEventListener('keydown', onKey);
    };
  }, [big]);

  // Les 4 cases se partagent la hauteur de l'écran sous les en-têtes :
  // page en haut, tout le tableau est visible, quelle que soit la taille de l'écran.
  useLayoutEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const fit = () => {
      if (window.innerWidth <= 820) {
        board.style.removeProperty('--cell-h');
        return;
      }
      const head = board.querySelector('.quad thead');
      if (!head) return;
      // En grand, le tableau couvre l'écran : la mesure part du haut du tableau lui-même.
      const below = big ? head.getBoundingClientRect().bottom : head.getBoundingClientRect().bottom + window.scrollY;
      const pad = parseFloat(getComputedStyle(board).paddingBottom) || 0;
      const avail = window.innerHeight - below - pad - 24;
      board.style.setProperty('--cell-h', `${Math.round(Math.max(70, Math.min(420, avail / 2 - 10)))}px`);
    };
    fit();
    document.fonts.ready.then(fit);
    const t = window.setTimeout(fit, 350);
    window.addEventListener('resize', fit);
    document.addEventListener('fullscreenchange', fit);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('resize', fit);
      document.removeEventListener('fullscreenchange', fit);
    };
  }, [big]);

  const print = () => {
    document.body.classList.add('print-tableau');
    const done = () => {
      document.body.classList.remove('print-tableau');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  };

  const today = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className={`board${big ? ' is-big' : ''}`} ref={boardRef}>
      <h3 className="board__bigtitle">{fr(T.title)}</h3>
      <p className="print-only print-date">{fr(`Séance du ${today}`)}</p>

      <div className="board__bar">
        <p className="board__status" aria-live="polite">
          <span className="board__hint">{fr(hint)}</span>
          <span className="board__count">
            {saved === 'ok'
              ? fr(`${count} idée${count > 1 ? 's' : ''}, gardée${count > 1 ? 's' : ''} dans ce navigateur.`)
              : 'Ce navigateur ne garde pas le tableau. Imprimez-le avant de fermer la page.'}
            <span className={`saved${tick ? ' is-on' : ''}`} aria-hidden={!tick}>
              <Icon name="check" />
              Enregistré
            </span>
          </span>
        </p>
        <button type="button" className="btn" onClick={toggleBig}>
          <Icon name={big ? 'collapse' : 'expand'} />
          {big ? 'Réduire' : 'Afficher en grand'}
        </button>
        <button type="button" className="btn" onClick={print}>
          <Icon name="print" />
          Imprimer le tableau
        </button>
        <button type="button" className="btn btn--danger" onClick={() => setConfirm(true)} disabled={count === 0}>
          <Icon name="trash" />
          Effacer le tableau
        </button>
        {confirm && (
          <div className="board__confirm" role="alertdialog" aria-label="Effacer le tableau">
            <p>{fr(`Effacer les ${count} idées ? Elles ne pourront pas revenir.`)}</p>
            <button
              type="button"
              className="btn btn--danger"
              onClick={() => {
                setBoard({});
                setConfirm(false);
              }}
            >
              Oui, effacer
            </button>
            <button type="button" className="btn" onClick={() => setConfirm(false)} autoFocus>
              Annuler
            </button>
          </div>
        )}
      </div>

      <table className="quad">
        <thead>
          <tr>
            <td className="quad__corner" />
            {T.columns.map((c) => (
              <th scope="col" key={c.id} className={`quad__col quad__col--${c.id}`}>
                <span>
                  <Doodle id={c.art} />
                  {fr(c.title)}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {T.rows.map((r) => (
            <tr key={r.id}>
              <th scope="row" className="quad__row">
                <span className="quad__row-title">{fr(r.title)}</span>
                <span className="quad__row-sub">{fr(r.sub)}</span>
              </th>
              {T.columns.map((c) => {
                const cell = `${r.id}-${c.id}`;
                const ideas = board[cell] ?? [];
                const label = `${c.title}, ${r.title.toLowerCase()}`;
                return (
                  <td key={c.id} className={`quad__cell quad__cell--${c.id}`} data-label={fr(c.title)}>
                    {ideas.length > 0 && (
                      <ul className="quad__list" aria-label={label}>
                        {ideas.map((idea) => (
                          <IdeaItem
                            key={idea.id}
                            idea={idea}
                            fresh={fresh === idea.id}
                            onSave={(t) => update(cell, (l) => l.map((x) => (x.id === idea.id ? { ...x, text: t } : x)))}
                            onDelete={() => update(cell, (l) => l.filter((x) => x.id !== idea.id))}
                          />
                        ))}
                      </ul>
                    )}
                    <Adder
                      label={label}
                      onAdd={(t) => {
                        const id = uid();
                        setFresh(id);
                        update(cell, (l) => [...l, { id, text: t }]);
                      }}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
