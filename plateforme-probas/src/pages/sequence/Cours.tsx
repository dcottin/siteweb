import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { EcranSequence, type CtxSequence } from './commun';
import { coursPartie } from '../../engine/sequence';
import { SITU } from '../../engine/registre';
import { cleProgression, type ProgCours } from '../../services/progression';
import { Encadre } from '../../components/Blocs';
import MathText from '../../components/MathText';
import Duo from '../../components/Duo';

/** Cours seul : une notion (un encadré) par écran, jamais une longue page. */
function Notions({ c, k }: { c: CtxSequence; k: number }) {
  const a = useApp();
  const cle = cleProgression.cours(c.sid, k);
  const prec = a.prog<ProgCours>(cle);
  const S = useMemo(() => coursPartie(c.seq, k), [c.seq, k]);
  const ecrans = useMemo(() => S.flatMap((s, si) => s.encadres.map((b, j) => ({ s, si, b, j, n: s.encadres.length }))), [S]);
  const [i, setI] = useState(() => Math.min(prec?.ecran || 0, Math.max(0, ecrans.length - 1)));
  if (!ecrans.length) return <p>Pas de cours pour cette partie.</p>;
  const e = ecrans[i];
  const situ = SITU[c.info.cle]?.[k];
  const situation = e.b.lg || e.b.t2 || e.b.f ? (Array.isArray(situ) ? situ[e.si] || '' : situ || '') : '';
  const aller = (n: number) => {
    setI(n);
    a.sauver(cle, { vu: !!prec?.vu || n >= ecrans.length - 1, ecran: n } satisfies ProgCours);
    window.scrollTo({ top: 0 });
  };
  const gauche = situation ? (
    <div>
      <b>📌 Situation de l&apos;exemple</b>
      <MathText src={situation} mode="situation" />
    </div>
  ) : undefined;
  return (
    <Duo gauche={gauche}>
      <div className="carte">
        <p className="text-sm font-extrabold text-indigo-700 uppercase">
          {e.s.h.replace(/^\d+\. /, '')} · notion {e.j + 1} sur {e.n}
        </p>
        <div className="my-2 flex gap-1" aria-hidden>
          {ecrans.map((_, z) => (
            <span key={z} className={`h-1.5 flex-1 rounded ${z < i ? 'bg-green-500' : z === i ? 'bg-indigo-600' : 'bg-indigo-100'}`} />
          ))}
        </div>
        {situation && (
          <div className="seul-mobile mb-2 rounded-lg bg-indigo-50 px-3 py-2">
            <b>📌 Situation de l&apos;exemple</b>
            <MathText src={situation} mode="situation" />
          </div>
        )}
        <Encadre b={{ ...e.b, lg: e.b.lg && e.b.lg.replace(/Dans l'activité(?=\s*:)/, 'Dans l\u2019exemple') }} />
        <div className="mt-4 flex flex-wrap gap-2">
          {i > 0 && (
            <button type="button" className="btn sec" onClick={() => aller(i - 1)}>
              ← Notion précédente
            </button>
          )}
          {i + 1 < ecrans.length ? (
            <button type="button" className="btn" onClick={() => aller(i + 1)}>
              Notion suivante →
            </button>
          ) : (
            <Link
              className="btn ok"
              to={`/sequence/${c.sid}/exercices/${k}`}
              onClick={() => a.sauver(cle, { vu: true, ecran: i } satisfies ProgCours)}
            >
              Cours terminé : faire les exercices {k + 1}
            </Link>
          )}
        </div>
      </div>
    </Duo>
  );
}

export default function Cours() {
  const k = Number(useParams().k || 0);
  return (
    <EcranSequence etape={`cours${k}`} titre={`Cours ${k + 1}`}>
      {(c) => (
        <>
          <p className="-mt-2 mb-3 font-bold text-slate-600">{c.seq.parties[k]?.t}</p>
          <Notions key={k} c={c} k={k} />
        </>
      )}
    </EcranSequence>
  );
}
