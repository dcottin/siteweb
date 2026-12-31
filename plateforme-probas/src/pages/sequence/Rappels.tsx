import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { EcranSequence, type CtxSequence } from './commun';
import { blocsRappel } from '../../engine/sequence';
import { cleProgression } from '../../services/progression';
import Flux from '../../components/Flux';

function Rappel({ c, k, onFini }: { c: CtxSequence; k: number; onFini: () => void }) {
  const graine = useMemo(() => `rappel:${c.sid}:${k}:${Date.now()}`, [c.sid, k]);
  const blocs = useMemo(() => blocsRappel(c.seq, k, graine), [c.seq, k, graine]);
  const [pos, setPos] = useState(0);
  return (
    <Flux
      blocs={blocs}
      graine={graine}
      pos={pos}
      onAvance={(p) => setPos(p)}
      fin={
        <button type="button" className="btn ok" onClick={onFini}>
          Rappel terminé
        </button>
      }
    />
  );
}

export default function Rappels() {
  const a = useApp();
  const [k, setK] = useState<number | null>(null);
  return (
    <EcranSequence etape="rappels" titre="Rappels guidés" sous="Revoir les outils utiles avant le contrôle des prérequis.">
      {(c) => {
        const cle = cleProgression.rappels(c.sid);
        const vus = a.prog<{ vus: number[] }>(cle)?.vus || [];
        if (k !== null)
          return (
            <div>
              <button type="button" className="btn sec petit mb-3" onClick={() => setK(null)}>
                ← Tous les rappels
              </button>
              <h2 className="mb-2 text-xl font-black">{c.seq.rappels[k].t}</h2>
              <Rappel
                key={k}
                c={c}
                k={k}
                onFini={() => {
                  a.sauver(cle, { vus: [...new Set([...vus, k])] });
                  setK(k + 1 < c.seq.rappels.length ? k + 1 : null);
                }}
              />
            </div>
          );
        return (
          <div className="colonne">
            <ol className="grid gap-2">
              {c.seq.rappels.map((r, i) => (
                <li key={i}>
                  <button type="button" className="flex w-full items-center justify-between rounded-xl border-2 border-indigo-100 bg-white px-3 py-3 text-left font-bold" onClick={() => setK(i)}>
                    <span>
                      {i + 1}. {r.t}
                    </span>
                    <span className={vus.includes(i) ? 'text-green-700' : 'text-indigo-500'}>{vus.includes(i) ? '✓' : '→'}</span>
                  </button>
                </li>
              ))}
            </ol>
            <Link to={`/sequence/${c.sid}/controle`} className="btn mt-4">
              Passer au contrôle des prérequis
            </Link>
          </div>
        );
      }}
    </EcranSequence>
  );
}
