import { useMemo, useState } from 'react';
import { useApp } from '../../app/contexte';
import { EcranSequence, type CtxSequence } from './commun';
import { EX } from '../../engine/registre';
import { avecGraine } from '../../engine/random';
import { cleProgression, type ProgProblemes } from '../../services/progression';
import QuestionView from '../../components/QuestionView';
import { EXOS_TABLEUR } from '../../tableur/exercices';
import { Fin } from '../../components/Mascotte';

/** Problèmes de la séquence (tronc commun) + problème métier de la filière de la classe. */
export const problemesDe = (c: CtxSequence, filiere: string): string[] => {
  const ids = Object.values(c.seq.pb || {})
    .join(' ')
    .split(/\s+/)
    .filter((id) => id && EX[id]);
  // exercices au tableur rattachés à une compétence du chapitre, dans le contexte de la filière
  const tab = EXOS_TABLEUR.filter((e) => c.seq.parties.some((p) => p.x === e.competence.split(':')[0])).map((e) => `tab_${e.id}_${filiere}`);
  const pf = `pf_${c.sid}_${filiere}`;
  return [...new Set([...ids, ...tab.filter((id) => EX[id]), ...(EX[pf] ? [pf] : [])])];
};

function Probleme({ id, onFini }: { id: string; onFini: () => void }) {
  const graine = useMemo(() => `pb:${id}:${Date.now()}`, [id]);
  const pb = useMemo(() => avecGraine(graine, () => EX[id].make()), [id, graine]);
  const [i, setI] = useState(0);
  const fin = i >= pb.parts.length;
  return (
    <div>
      {fin ? (
        <div className="colonne">
          <Fin reussi>
            <p className="text-xl font-black">Problème terminé !</p>
          </Fin>
          <button type="button" className="btn mt-3" onClick={onFini}>
            Choisir un autre problème
          </button>
        </div>
      ) : (
        <QuestionView
          key={`${graine}:${i}`}
          q={pb.parts[i]}
          intro={pb.intro}
          introFig={pb.fig}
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
                Tous les problèmes
              </button>
              <h2 className="mb-2 text-xl font-black">
                {EX[sel].t}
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
          <div className="colonne liste">
            {problemesDe(c, a.filiere).map((id) => (
              <button key={id} type="button" className="ligne" onClick={() => setSel(id)}>
                <span>
                  {EX[id].t}
                  {id.startsWith('pf_') && <span className="block text-sm font-normal text-slate-600">Problème de la filière</span>}
                  {id.startsWith('tab_') && <span className="block text-sm font-normal text-slate-600">Avec le tableur</span>}
                </span>
                {faits.includes(id) && <span className="etat">fait</span>}
              </button>
            ))}
          </div>
        );
      }}
    </EcranSequence>
  );
}
