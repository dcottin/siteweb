/** Liste déroulante des chapitres, groupés par niveau (et automatismes du brevet). */
import { CATALOGUE, CATALOGUE_BREVET, NIVEAUX, type SequenceInfo } from '../content/index';

interface Props {
  id?: string;
  valeur: string;
  onChange: (id: string) => void;
  /** chapitres proposés (tous par défaut) */
  choix?: SequenceInfo[];
  /** niveau placé en premier (celui de la classe) */
  dabord?: string;
  label?: string;
}

export default function ChoixSequence({ id, valeur, onChange, choix, dabord, label }: Props) {
  const L = choix || [...CATALOGUE, ...CATALOGUE_BREVET];
  const groupes = [
    ...NIVEAUX.map((n) => ({ t: n.nom, id: n.id as string, S: L.filter((s) => s.niveau === n.id && !s.brevet) })),
    { t: 'Automatismes du brevet', id: 'brevet', S: L.filter((s) => s.brevet) }
  ]
    .filter((g) => g.S.length)
    .sort((a, b) => Number(b.id === dabord) - Number(a.id === dabord));
  return (
    <select id={id} aria-label={label} className="champ-form" value={valeur} onChange={(e) => onChange(e.target.value)}>
      {groupes.map((g) => (
        <optgroup key={g.id} label={g.t}>
          {g.S.map((s) => (
            <option key={s.id} value={s.id}>
              {s.titre}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
