import { useMemo, useState } from 'react';
import { useApp } from '../../app/contexte';
import { EcranSequence, type CtxSequence } from './commun';
import { genererBilan } from '../../engine/sequence';
import { F, NIV, SEQX } from '../../engine/registre';
import { cleProgression, type ProgBilan } from '../../services/progression';
import QuestionView from '../../components/QuestionView';
import { nf } from '../../engine/format';
import { Fin } from '../../components/Mascotte';

function Passation({ c, onFin }: { c: CtxSequence; onFin: (n: number, sur: number) => void }) {
  const a = useApp();
  const graine = useMemo(() => `bilan:${c.sid}:${Date.now()}`, [c.sid]);
  const Q = useMemo(() => genererBilan(c.seq, graine, F, NIV, (x) => SEQX[x]?.ai), [c.seq, graine]);
  const [i, setI] = useState(0);
  const [j, setJ] = useState(0);
  const q = Q[i];
  return (
    <div>
      <progress className="avance" max={Q.length} value={i} aria-label={`Question ${i + 1} sur ${Q.length}`} />
      <QuestionView
        key={i}
        q={q.question}
        essais={1}
        numero={`Question ${i + 1} sur ${Q.length}`}
        onFini={(r) => a.tenter({ competence: `${q.serie}:${q.ac}`, ok: r.ok, premier: r.premier, lv: q.lv, origine: 'bilan' }, `seq:${c.sid}`)}
        onSuivant={(r) => {
          const jj = j + (r.ok ? 1 : 0);
          setJ(jj);
          if (i + 1 < Q.length) setI(i + 1);
          else onFin(jj, Q.length);
        }}
        labelSuivant={i + 1 < Q.length ? 'Question suivante' : 'Voir le résultat'}
      />
    </div>
  );
}

export default function Bilan() {
  const a = useApp();
  const [etat, setEtat] = useState<'accueil' | 'passe' | 'fini'>('accueil');
  const [res, setRes] = useState<[number, number]>([0, 15]);
  return (
    <EcranSequence etape="bilan" titre="Bilan de la séquence" sous="15 questions sur toute la séquence, une seule réponse par question.">
      {(c) => {
        const cle = cleProgression.bilan(c.sid);
        const prec = a.prog<ProgBilan>(cle);
        if (etat === 'passe')
          return (
            <Passation
              c={c}
              onFin={(n, sur) => {
                setRes([n, sur]);
                setEtat('fini');
                const note = Math.round((n / sur) * 20 * 10) / 10;
                a.sauver(cle, { notes: [...(prec?.notes || []), note], meilleure: Math.max(note, prec?.meilleure || 0) } satisfies ProgBilan);
              }}
            />
          );
        return (
          <div className="colonne">
            {etat === 'fini' && (
              <Fin reussi={res[0] / res[1] >= 0.75}>
                <p className="text-2xl font-black">
                  {res[0]} réponses justes sur {res[1]}, soit {nf(Math.round((res[0] / res[1]) * 200) / 10)} / 20
                </p>
              </Fin>
            )}
            {prec && etat !== 'fini' && (
              <p>
                Meilleure note : <b>{nf(prec.meilleure)} / 20</b>.
              </p>
            )}
            <button type="button" className="btn mt-3" onClick={() => setEtat('passe')}>
              {prec || etat === 'fini' ? 'Refaire le bilan' : 'Commencer le bilan'}
            </button>
          </div>
        );
      }}
    </EcranSequence>
  );
}
