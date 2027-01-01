import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '../../app/contexte';
import { EcranSequence, type CtxSequence } from './commun';
import { coursPartie, exempleCours, situationEncadre } from '../../engine/sequence';
import { cleProgression, type ProgCours } from '../../services/progression';
import { Encadre } from '../../components/Blocs';
import Flux from '../../components/Flux';
import MathText, { Figure } from '../../components/MathText';
import Duo from '../../components/Duo';
import type { Bloc } from '../../engine/blocks';

/** Exemple du métier : une situation de la filière et trois questions, à faire pour vérifier que le cours est compris. */
function ExempleMetier({ blocs, cle }: { blocs: Bloc[]; cle: string }) {
  const [pos, setPos] = useState(0);
  return <Flux blocs={blocs} graine={cle} pos={pos} onAvance={setPos} fin={<p className="font-bold">Exemple terminé.</p>} />;
}

/** Cours seul : une notion (un encadré) par écran, jamais une longue page. */
function Notions({ c, k }: { c: CtxSequence; k: number }) {
  const a = useApp();
  const cle = cleProgression.cours(c.sid, k);
  const prec = a.prog<ProgCours>(cle);
  const S = useMemo(() => coursPartie(c.seq, k, a.filiere), [c.seq, k, a.filiere]);
  const metier = useMemo(() => exempleCours(c.seq, k, a.filiere), [c.seq, k, a.filiere]);
  const ecrans = useMemo(() => S.flatMap((s, si) => s.encadres.map((b, j) => ({ s, si, b, j, n: s.encadres.length }))), [S]);
  const total = ecrans.length + (metier.length ? 1 : 0);
  const [i, setI] = useState(() => Math.min(prec?.ecran || 0, Math.max(0, total - 1)));
  if (!ecrans.length) return <p>Pas de cours pour cette partie.</p>;
  const aller = (n: number) => {
    setI(n);
    a.sauver(cle, { vu: !!prec?.vu || n >= total - 1, ecran: n } satisfies ProgCours);
    window.scrollTo({ top: 0 });
  };
  const e = ecrans[i];
  const situation = e && situationEncadre(c.info.cle, k, e.si, e.b);
  const document = situation && (
    <>
      <h2 className="titre-doc">Situation de l&apos;exemple</h2>
      <MathText src={situation.s} mode="situation" />
      {situation.f && <Figure html={situation.f} />}
    </>
  );
  const suite = (
    <div className="mt-4 flex flex-wrap gap-2">
      <span className="order-last ml-auto self-center text-slate-600">
        {i + 1} sur {total}
      </span>
      {i > 0 && (
        <button type="button" className="btn sec" onClick={() => aller(i - 1)}>
          Notion précédente
        </button>
      )}
      {i + 1 < total ? (
        <button type="button" className="btn" onClick={() => aller(i + 1)}>
          {i + 1 < ecrans.length ? 'Notion suivante' : a.filiere === 'commun' ? 'Faire un exemple' : 'Faire un exemple du métier'}
        </button>
      ) : (
        <Link className="btn ok" to={`/sequence/${c.sid}/exercices/${k}`} onClick={() => a.sauver(cle, { vu: true, ecran: i } satisfies ProgCours)}>
          Cours terminé : faire les exercices {k + 1}
        </Link>
      )}
    </div>
  );
  if (!e)
    return (
      <div>
        <h2 className="titre-section !mt-0">{a.filiere === 'commun' ? 'Exemple à faire' : 'Exemple du métier'}</h2>
        <ExempleMetier key={a.filiere} blocs={metier} cle={`${cle}:${a.filiere}`} />
        {suite}
      </div>
    );
  return (
    <Duo gauche={document && <div>{document}</div>}>
      <div>
        <h2 className="titre-section !mt-0">{e.s.h}</h2>
        {document && <div className="seul-mobile document mb-3">{document}</div>}
        <Encadre b={{ ...e.b, lg: e.b.lg && e.b.lg.replace(/Dans l'activité(?=\s*:)/, 'Dans l\u2019exemple') }} />
        {suite}
      </div>
    </Duo>
  );
}

export default function Cours() {
  const k = Number(useParams().k || 0);
  return (
    <EcranSequence etape={`cours${k}`} titre={`Cours ${k + 1}`} sous={(c) => c.seq.parties[k]?.t}>
      {(c) => (
        <>
          <Notions key={k} c={c} k={k} />
        </>
      )}
    </EcranSequence>
  );
}
