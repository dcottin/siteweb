import { useMemo, useState } from 'react';
import { useApp } from '../../app/contexte';
import { EcranSequence, type CtxSequence } from './commun';
import { EX } from '../../engine/registre';
import { avecGraine } from '../../engine/random';
import { cleProgression, type ProgProblemes } from '../../services/progression';
import QuestionView from '../../components/QuestionView';

/** Problèmes de la séquence (tronc commun) + problème métier de la filière de la classe. */
export const problemesDe = (c: CtxSequence, filiere: string): string[] => {
  const ids = Object.values(c.seq.pb || {})
    .join(' ')
    .split(/\s+/)
    .filter((id) => id && EX[id]);
  const pf = `pf_${c.info.niveau}_${filiere}`;
  return [...new Set([...ids, ...(EX[pf] ? [pf] : [])])];
};

function Probleme({ id, onFini }: { id: string; onFini: () => void }) {
  const graine = useMemo(() => `pb:${id}:${Date.now()}`, [id]);
  const pb = useMemo(() => avecGraine(graine, () => EX[id].make()), [id, graine]);
  const [i, setI] = useState(0);
  const fin = i >= pb.parts.length;
  return (
    <div>
      {fin ? (
        <div className="carte colonne">
          <p className="text-xl font-black">Problème terminé !</p>
          <button type="button" className="btn mt-3" onClick={onFini}>
            Choisir un autre problème
          </button>
        </div>
      ) : (
        <QuestionView
          key={`${graine}:${i}`}
          q={pb.parts[i]}
          intro={pb.intro}
          precedentes={pb.parts.slice(0, i)}
          numero={`Question ${i + 1} sur ${pb.parts.length}`}
          onSuivant={() => setI(i + 1)}
          labelSuivant={i + 1 < pb.parts.length ? 'Question suivante' : 'Terminer'}
        />
      )}
    </div>
  );
}

export default function Problemes() {
  const a = useApp();
  const [sel, setSel] = useState<string | null>(null);
  return (
    <EcranSequence etape="problemes" titre="Problèmes">
      {(c) => {
        const cle = cleProgression.problemes(c.sid);
        const faits = a.prog<ProgProblemes>(cle)?.faits || [];
        if (sel)
          return (
            <div>
              <button type="button" className="btn sec petit mb-3" onClick={() => setSel(null)}>
                ← Tous les problèmes
              </button>
              <h2 className="mb-2 text-xl font-black">
                {EX[sel].ic} {EX[sel].t}
              </h2>
              <Probleme
                id={sel}
                onFini={() => {
                  a.sauver(cle, { faits: [...new Set([...faits, sel])] } satisfies ProgProblemes);
                  setSel(null);
                }}
              />
            </div>
          );
        return (
          <div className="colonne grid gap-2">
            {problemesDe(c, a.filiere).map((id) => (
              <button key={id} type="button" className="flex items-center justify-between rounded-xl border-2 border-indigo-100 bg-white px-3 py-3 text-left font-bold" onClick={() => setSel(id)}>
                <span>
                  {EX[id].ic} {EX[id].t}
                  {id.startsWith('pf_') && <span className="ml-2 rounded bg-amber-100 px-1.5 text-sm text-amber-800">ma filière</span>}
                </span>
                <span className={faits.includes(id) ? 'text-green-700' : 'text-indigo-500'}>{faits.includes(id) ? '✓' : '→'}</span>
              </button>
            ))}
          </div>
        );
      }}
    </EcranSequence>
  );
}
