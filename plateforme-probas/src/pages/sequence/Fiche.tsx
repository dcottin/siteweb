import { useMemo } from 'react';
import { EcranSequence } from './commun';
import { coursPartie, exempleCours, situationEncadre } from '../../engine/sequence';
import { estQuestion, estSituation, htmlFigure, type Bloc, type BlocCours } from '../../engine/blocks';
import { useApp } from '../../app/contexte';
import { Encadre } from '../../components/Blocs';
import MathText, { Figure } from '../../components/MathText';
import { LEXIQUE } from '../../data/lexique';
import { croises } from '../../jeux/jeux';

/** Fiche A4 à imprimer : le cours complet de la séquence, le vocabulaire et une grille de mots croisés. */
export default function Fiche() {
  const { filiere } = useApp();
  return (
    <EcranSequence etape="fiche" titre="Fiche de cours à imprimer">
      {(c) => (
        <FicheA4
          sid={c.sid}
          titre={c.info.titre}
          lexique={c.info.lexique}
          parties={c.seq.parties.map((p, k) => {
            let avant = '';
            const B = coursPartie(c.seq, k, filiere).flatMap((s, si) =>
              s.encadres.map((b) => {
                const z = situationEncadre(c.info.cle, k, si, b), neuve = z && z.s !== avant ? z : undefined;
                if (z) avant = z.s;
                return { b, situ: neuve };
              })
            );
            return { t: p.t, B, metier: exempleCours(c.seq, k, filiere) };
          })}
        />
      )}
    </EcranSequence>
  );
}

interface PartieFiche {
  t: string;
  B: { b: BlocCours; situ?: { s: string; f?: string } }[];
  metier: Bloc[];
}

/** exemple du métier rédigé : situation, questions et corrections (les questions au tableur restent sur l'écran) */
function MetierRedige({ blocs }: { blocs: Bloc[] }) {
  const sit = blocs.find(estSituation), Q = blocs.filter(estQuestion).filter((b) => !b.q.feuille);
  if (!sit || !Q.length) return null;
  return (
    <div className="document">
      <h4 className="titre-doc">Exemple</h4>
      <MathText src={sit.s} mode="situation" />
      {sit.f && <Figure html={htmlFigure(sit.f)} />}
      {Q.map((b, i) => (
        <div key={i} className="mt-2">
          <MathText src={`${i + 1}. ${b.q.q}`} mode="question" />
          {b.q.kind === 'qcm' && <MathText src={b.q.a} />}
          <MathText src={b.q.expl} />
        </div>
      ))}
    </div>
  );
}

function FicheA4({ sid, titre, lexique, parties }: { sid: string; titre: string; lexique: string; parties: PartieFiche[] }) {
  const lex = LEXIQUE[lexique] || [];
  const G = useMemo(() => croises(lex, `fiche:${sid}`), [lex, sid]);
  return (
    <div className="fiche mx-auto max-w-[210mm]">
      <div className="no-print mb-3 flex gap-2">
        <button type="button" className="btn" onClick={() => window.print()}>
          Imprimer ou enregistrer en PDF
        </button>
      </div>
      <article className="carte page-a4 print:p-0">
        <h2 className="text-2xl font-black">{titre}</h2>
        {parties.map((p, k) => (
          <section key={k} className="mt-4">
            <h3 className="mb-2 text-xl font-black text-indigo-900">
              {k + 1}. {p.t}
            </h3>
            <div className="grid gap-3">
              {p.B.map(({ b, situ }, i) => (
                <div key={i} style={{ breakInside: 'avoid' }}>
                  {situ && (
                    <div className="document mb-2">
                      <h4 className="titre-doc">Situation de l&apos;exemple</h4>
                      <MathText src={situ.s} mode="situation" />
                      {situ.f && <Figure html={situ.f} />}
                    </div>
                  )}
                  <Encadre b={b} />
                </div>
              ))}
              <MetierRedige blocs={p.metier} />
            </div>
          </section>
        ))}
      </article>
      <article className="carte mt-4 print:p-0">
        <h3 className="text-xl font-black">Mots croisés du vocabulaire</h3>
        <div className="tw">
          <div className="mx-auto mt-2 grid w-max" style={{ gridTemplateColumns: `repeat(${G.w}, 7mm)` }}>
            {Array.from({ length: G.h }).flatMap((_, y) =>
              Array.from({ length: G.w }).map((__, x) => {
                const k = `${x},${y}`;
                return (
                  <span key={k} className={`relative h-[7mm] w-[7mm] ${G.let[k] ? 'border border-slate-700' : ''}`}>
                    {G.num[k] && <span className="absolute top-0 left-0.5 text-[8px] font-bold">{G.num[k]}</span>}
                  </span>
                );
              })
            )}
          </div>
        </div>
        <div className="mt-2 grid gap-2 text-[14px] sm:grid-cols-2">
          {[false, true].map((v) => (
            <ul key={String(v)}>
              <li className="font-black">{v ? 'Verticalement' : 'Horizontalement'}</li>
              {G.pl
                .filter((p) => p.v === v)
                .map((p) => (
                  <li key={p.k}>
                    {p.n}. {p.d}
                  </li>
                ))}
            </ul>
          ))}
        </div>
      </article>
    </div>
  );
}
