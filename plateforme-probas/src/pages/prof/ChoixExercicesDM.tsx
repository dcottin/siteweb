/** Choix des exercices d'une séquence à donner en DM : un niveau entier, ou les questions et exercices cochés. */
import { useMemo, useState } from 'react';
import MathText from '../../components/MathText';
import ChoixSequence from '../../components/ChoixSequence';
import { defSequence, infoSequence } from '../../content/index';
import { exercicesPartie, problemesSequence, type ChoixDm } from '../../dm/exercices';
import { cleItem, type ItemDm } from '../../dm/devoirs';

interface Props {
  depart: { sid: string; partie: number; lv: number };
  filiere: string;
  /** exercices déjà dans le DM */
  deja: ItemDm[];
  onAjout: (L: ItemDm[]) => void;
  onRetrait: (L: ItemDm[]) => void;
}

const PROBLEMES = -1;
const cle = (c: ChoixDm): string => cleItem(c.items[0]);

export default function ChoixExercicesDM({ depart, filiere, deja, onAjout, onRetrait }: Props) {
  const [sid, setSid] = useState(depart.sid);
  const [partie, setPartie] = useState(depart.partie);
  const [lv, setLv] = useState(depart.lv);
  const [pts, setPts] = useState(1);
  const [coches, setCoches] = useState<Set<string>>(new Set());
  const seq = defSequence(sid)!;
  const pb = partie === PROBLEMES;
  const { courtes, petits } = useMemo(() => {
    if (pb) return { courtes: [], petits: problemesSequence(sid, filiere) };
    return exercicesPartie(seq.parties[partie].x, lv, filiere);
  }, [sid, seq, partie, lv, filiere, pb]);
  const dans = useMemo(() => new Set(deja.map(cleItem)), [deja]);
  const tous = [...courtes, ...petits];
  const libres = tous.filter((c) => !dans.has(cle(c)));
  const choisis = libres.filter((c) => coches.has(cle(c)));
  const n = choisis.reduce((s, c) => s + c.items.length, 0);
  const changer = (f: () => void) => (f(), setCoches(new Set()));
  const basculer = (c: ChoixDm) => {
    const s = new Set(coches);
    if (!s.delete(cle(c))) s.add(cle(c));
    setCoches(s);
  };
  const numero = (c: ChoixDm) => tous.slice(0, tous.indexOf(c)).reduce((s, x) => s + x.items.length, 1);
  return (
    <div data-testid="choix-exercices">
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        <label className="block">
          <span className="lbl">Séquence</span>
          <ChoixSequence valeur={sid} onChange={(v) => changer(() => (setSid(v), setPartie(0)))} />
        </label>
        <label className="block">
          <span className="lbl">Exercices</span>
          <select className="champ-form" aria-label="Exercices" value={partie} onChange={(e) => changer(() => setPartie(Number(e.target.value)))}>
            {seq.parties.map((p, k) => (
              <option key={k} value={k}>
                {k + 1}. {p.t}
              </option>
            ))}
            {!infoSequence(sid)?.brevet && <option value={PROBLEMES}>Problèmes de la séquence</option>}
          </select>
        </label>
        {!pb && (
          <label className="block">
            <span className="lbl">Niveau</span>
            <select className="champ-form" aria-label="Niveau" value={lv} onChange={(e) => changer(() => setLv(Number(e.target.value)))}>
              {[1, 2, 3].map((v) => (
                <option key={v} value={v}>
                  Niveau {v}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className="block">
          <span className="lbl">Points par question</span>
          <input type="number" min={0.5} max={20} step={0.5} className="champ-form" value={pts} onChange={(e) => setPts(Number(e.target.value))} />
        </label>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" className="btn sec petit" disabled={!libres.length} onClick={() => setCoches(choisis.length === libres.length ? new Set() : new Set(libres.map(cle)))}>
          {choisis.length && choisis.length === libres.length ? 'Tout décocher' : pb ? 'Tout cocher' : `Cocher tout le niveau ${lv}`}
        </button>
        {!pb && <span className="text-sm text-slate-600">{tous.reduce((s, c) => s + c.items.length, 0)} questions à ce niveau</span>}
      </div>
      <ul className="choix-dm">
        {tous.map((c) => {
          const pris = dans.has(cle(c)), n0 = numero(c);
          return (
            <li key={cle(c)}>
              <label className={pris ? 'pris' : ''}>
                <input type="checkbox" checked={pris || coches.has(cle(c))} onChange={() => (pris ? onRetrait(c.items) : basculer(c))} />
                <span>
                  {c.titre && (
                    <b className="block">
                      {c.titre} ({c.items.length} question{c.items.length > 1 ? 's' : ''})
                    </b>
                  )}
                  {c.intro && <MathText className="text-slate-700" src={c.intro} />}
                  {c.questions.map((q, k) => (
                    <span key={k} className={`q ${c.titre ? 'mt-1 text-[14px]' : ''}`}>
                      <b>{pb ? k + 1 : n0 + k}.</b> <MathText src={q} />
                    </span>
                  ))}
                  {pris && <span className="block text-sm font-bold text-green-800">Dans le DM : décocher pour le retirer</span>}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <p className="mt-1 text-sm text-slate-600">Les nombres affichés sont un exemple : chaque sujet a les siens.</p>
      <button
        type="button"
        className="btn mt-3"
        disabled={!n || !(pts > 0)}
        onClick={() => {
          onAjout(choisis.flatMap((c) => c.items.map((it) => ({ ...it, points: pts }))));
          setCoches(new Set());
        }}
      >
        {n ? `Ajouter ${n} question${n > 1 ? 's' : ''} au DM` : 'Cocher des exercices à ajouter'}
      </button>
    </div>
  );
}
