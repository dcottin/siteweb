import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { CATALOGUE, NIVEAUX } from '../../content/index';
import { competencesSequence, etiquetteMaitrise, maitrise, tirerExercice, type Competence } from '../../exerciseur/moteur';
import QuestionView from '../../components/QuestionView';
import { filiere } from '../../data/filieres';

function Entrainement({ comp, lv, onQuitter }: { comp: Competence; lv: number; onQuitter: () => void }) {
  const a = useApp();
  const [rang, setRang] = useState(0);
  const [base] = useState(() => `exo:${a.profil?.id}:${comp.id}:${lv}:${Date.now()}`);
  const [prec, setPrec] = useState<string | undefined>(undefined);
  const [serie, setSerie] = useState({ n: 0, j: 0 });
  const ex = useMemo(() => tirerExercice(comp, lv, a.filiere, `${base}:${rang}`, rang, prec), [comp, lv, a.filiere, base, rang]); // eslint-disable-line react-hooks/exhaustive-deps
  const m = maitrise(a.tentatives, comp.id);
  const e = etiquetteMaitrise(m.taux, m.n);
  const suivant = () => {
    setPrec(ex.cle);
    setRang(rang + 1);
  };
  return (
    <div>
      <div className="colonne mb-3 flex flex-wrap items-center gap-2">
        <button type="button" className="btn sec petit" onClick={onQuitter}>
          ← Changer de compétence
        </button>
        <span className="font-bold">
          {comp.titre} · difficulté {lv}
        </span>
        <span className="ml-auto rounded-lg px-2 py-0.5 text-sm font-bold text-white" style={{ background: e.couleur }} data-testid="maitrise">
          {e.nom}
        </span>
      </div>
      <p className="colonne mb-2 text-sm text-slate-600">
        Cette séance : {serie.j} juste{serie.j > 1 ? 's' : ''} du premier coup sur {serie.n}.
      </p>
      <QuestionView
        key={`${base}:${rang}`}
        q={ex.question}
        numero={`Exercice ${rang + 1}`}
        onFini={(r) => {
          setSerie((s) => ({ n: s.n + 1, j: s.j + (r.premier ? 1 : 0) }));
          a.tenter({ competence: comp.id, ok: r.ok, premier: r.premier, lv, origine: 'exerciseur' }, `exo:${comp.sequence}`);
        }}
        onSuivant={suivant}
        labelSuivant="Exercice similaire"
      />
      <div className="colonne mt-2">
        <button type="button" className="btn sec petit" onClick={suivant}>
          Passer : autre exercice similaire
        </button>
      </div>
    </div>
  );
}

export default function Exerciseur() {
  const a = useApp();
  const [sp] = useSearchParams();
  const ouvertes = CATALOGUE.filter((s) => a.ouvert(`exo:${s.id}`));
  const [sid, setSid] = useState(() => sp.get('sequence') && ouvertes.some((s) => s.id === sp.get('sequence')) ? sp.get('sequence')! : ouvertes[0]?.id || '');
  const [comp, setComp] = useState<Competence | null>(null);
  const [lv, setLv] = useState(1);
  const comps = useMemo(() => (sid ? competencesSequence(sid).filter((c) => a.ouvert(`partie:${c.sequence}:${c.partie}`)) : []), [sid, a]);
  if (comp) return <Entrainement comp={comp} lv={lv} onQuitter={() => setComp(null)} />;
  return (
    <div className="colonne">
      <h1 className="text-2xl font-black">Exerciseur</h1>
      <p className="text-slate-700">Entraînement illimité sur une compétence, avec des situations de la filière {filiere(a.filiere).nom.toLowerCase()}.</p>
      {!ouvertes.length ? (
        <p className="carte mt-3">L&apos;exerciseur n&apos;est pas encore ouvert pour la classe.</p>
      ) : (
        <div className="carte mt-3">
          <label className="lbl" htmlFor="seq">
            Niveau et chapitre
          </label>
          <select id="seq" className="champ-form" value={sid} onChange={(e) => setSid(e.target.value)}>
            {ouvertes.map((s) => (
              <option key={s.id} value={s.id}>
                {NIVEAUX.find((n) => n.id === s.niveau)?.nom} · {s.titre}
              </option>
            ))}
          </select>
          <p className="lbl">Difficulté</p>
          <div className="flex gap-2">
            {[1, 2, 3].map((d) => (
              <button key={d} type="button" className={`btn petit ${lv === d ? '' : 'sec'}`} onClick={() => setLv(d)}>
                {d}
              </button>
            ))}
          </div>
          <p className="lbl">Compétence</p>
          <div className="grid gap-2">
            {comps.map((c) => {
              const m = maitrise(a.tentatives, c.id);
              const e = etiquetteMaitrise(m.taux, m.n);
              return (
                <button key={c.id} type="button" className="flex items-center justify-between gap-2 rounded-xl border-2 border-indigo-100 bg-white px-3 py-2 text-left font-bold hover:border-indigo-400" onClick={() => setComp(c)} data-competence={c.id}>
                  <span>
                    {c.titre}
                    <span className="block text-sm font-semibold text-slate-500">Partie {c.partie + 1} · {c.partieTitre}</span>
                  </span>
                  <span className="shrink-0 rounded-md px-2 py-0.5 text-xs text-white" style={{ background: e.couleur }}>
                    {e.nom}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
