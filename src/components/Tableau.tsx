import { useCallback, useEffect, useRef, useState } from 'react';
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

function IdeaItem({ idea, onSave, onDelete }: { idea: Idea; onSave: (t: string) => void; onDelete: () => void }) {
  return (
    <li className="idea">
      <div
        className="idea__text"
        contentEditable="plaintext-only"
        suppressContentEditableWarning
        role="textbox"
        aria-label="Modifier cette idée"
        onBlur={(e) => {
          const t = (e.currentTarget.textContent ?? '').trim();
          if (!t) onDelete();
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
      <button type="button" className="icon-btn idea__del" onClick={onDelete} aria-label={`Supprimer : ${idea.text}`} title="Supprimer">
        <Icon name="trash" />
      </button>
    </li>
  );
}

/**
 * Tableau à remplir avec le public : 2 colonnes, 2 lignes.
 * Les idées restent dans ce navigateur. Impression en A4 paysage, couleurs gardées.
 */
export function Tableau() {
  const [board, setBoard] = useState<Board>(load);
  const [saved, setSaved] = useState<'ok' | 'off'>('ok');
  const [confirm, setConfirm] = useState(false);
  const [big, setBig] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(board));
      setSaved('ok');
    } catch {
      setSaved('off');
    }
  }, [board]);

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
          {saved === 'ok'
            ? fr(`${count} idée${count > 1 ? 's' : ''}. Le tableau reste dans ce navigateur.`)
            : 'Ce navigateur ne garde pas le tableau. Imprimez-le avant de fermer la page.'}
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
                            onSave={(t) => update(cell, (l) => l.map((x) => (x.id === idea.id ? { ...x, text: t } : x)))}
                            onDelete={() => update(cell, (l) => l.filter((x) => x.id !== idea.id))}
                          />
                        ))}
                      </ul>
                    )}
                    <Adder label={label} onAdd={(t) => update(cell, (l) => [...l, { id: uid(), text: t }])} />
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
