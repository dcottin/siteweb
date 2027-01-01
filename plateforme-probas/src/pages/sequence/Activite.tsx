import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { EcranSequence, type CtxSequence } from './commun';
import { blocsActivite } from '../../engine/sequence';
import { estActif, estCours } from '../../engine/blocks';
import { cleProgression, type ProgActivite } from '../../services/progression';
import Flux from '../../components/Flux';
import { Encadre } from '../../components/Blocs';
import { Fin } from '../../components/Mascotte';

function Deroule({ c, k }: { c: CtxSequence; k: number }) {
  const a = useApp();
  const cle = cleProgression.activite(c.sid, k);
  const prec = a.prog<ProgActivite>(cle);
  const [graine, setGraine] = useState(() => prec?.graine || `act:${a.profil?.id}:${c.sid}:${k}:${Date.now()}`);
  const blocs = useMemo(() => blocsActivite(c.seq, k, graine, a.filiere), [c.seq, k, graine, a.filiere]);
  const total = blocs.filter(estActif).length;
  const [pos, setPos] = useState(() => Math.min(prec?.pos || 0, total));
  const [justes, setJustes] = useState(prec?.justes || 0);
  const fini = pos >= total;
  return (
    <Flux
      key={`${graine} ${a.filiere}`}
      blocs={blocs}
      graine={graine}
      pos={pos}
      onAvance={(p, juste) => {
        const j = justes + (juste ? 1 : 0);
        setPos(p);
        setJustes(j);
        a.sauver(cle, { graine, pos: p, justes: j, total, fini: !!prec?.fini || p >= total } satisfies ProgActivite);
      }}
      fin={
        fini && (
          <div className="carte border-2 border-green-200" data-testid="activite-finie">
            <Fin reussi>
              <p className="text-xl font-black">Activité {k + 1} terminée !</p>
            </Fin>
            <p>Le cours de la partie, à relire :</p>
            <div className="mt-2 grid gap-2">
              {blocs.filter(estCours).filter((b) => b.d !== 'rap').map((b, i) => (
                <details key={i} className="rounded-lg border border-red-100">
                  <summary className="cursor-pointer px-3 py-2 font-bold">{b.t}</summary>
                  <Encadre b={b} />
                </details>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link className="btn ok" to={`/sequence/${c.sid}/exercices/${k}`}>
                Exercices {k + 1}
              </Link>
              <Link className="btn sec" to={`/sequence/${c.sid}/cours/${k}`}>
                Cours {k + 1}
              </Link>
              <button
                type="button"
                className="btn sec"
                onClick={() => {
                  const g = `act:${a.profil?.id}:${c.sid}:${k}:${Date.now()}`;
                  setGraine(g);
                  setPos(0);
                  setJustes(0);
                }}
              >
                Refaire l&apos;activité avec d&apos;autres valeurs
              </button>
            </div>
          </div>
        )
      }
    />
  );
}

export default function Activite() {
  const k = Number(useParams().k || 0);
  return (
    <EcranSequence etape={`act${k}`} titre={`Activité ${k + 1}`} sous={(c) => c.seq.parties[k]?.t}>
      {(c) => (
        <>
          <Deroule key={k} c={c} k={k} />
        </>
      )}
    </EcranSequence>
  );
}
