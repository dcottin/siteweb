import type { Champ as ChampDef } from '../engine/questions';
import { toHtml } from '../engine/mathText';

interface Props {
  def: ChampDef;
  valeur: string;
  onChange: (v: string) => void;
  etat?: boolean;
  desactive?: boolean;
  label: string;
  onEntree?: () => void;
}

/** Une case de réponse : saisie libre (nombre, fraction) ou liste déroulante. */
export default function Champ({ def, valeur, onChange, etat, desactive, label, onEntree }: Props) {
  const cls = `cell ${etat === true ? 'ok' : etat === false ? 'ko' : ''}`;
  if (def.opts) {
    return (
      <select className={cls} value={valeur} onChange={(e) => onChange(e.target.value)} disabled={desactive} aria-label={label}>
        <option value="">…</option>
        {def.opts.map((o) => (
          <option key={o} value={o} dangerouslySetInnerHTML={{ __html: toHtml(o).replace(/<[^>]+>/g, '') }} />
        ))}
      </select>
    );
  }
  const w = def.w || Math.min(10, Math.max(4, String(def.a).length + 2));
  return (
    <input
      className={cls}
      style={{ width: `${w + 1.5}ch` }}
      value={valeur}
      onChange={(e) => onChange(e.target.value)}
      disabled={desactive}
      aria-label={label}
      inputMode="text"
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onEntree?.();
      }}
    />
  );
}
