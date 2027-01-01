/**
 * Déroulé d'une activité (ou d'un rappel, d'une séance de filière) : chaque réponse fait apparaître la suite.
 * Sur ordinateur, la situation (ou l'exemple) reste visible à gauche (1/3) pendant que l'élève répond à droite (2/3).
 * La figure manipulée reste à droite, au-dessus de chaque question qui suit, sur tous les écrans.
 */
import { useMemo, type ReactNode } from 'react';
import { estActif, estCours, estExemple, estQuestion, estRepere, estSituation, estActivite, estTitre, type Bloc, type BlocSituation, type BlocActivite, type BlocCours, type BlocExemple } from '../engine/blocks';
import type { Manip } from '../engine/questions';
import { htmlFigure } from '../engine/blocks';
import QuestionView from './QuestionView';
import { BlocFixe, ContenuSituation, Encadre, EncadreACompleter } from './Blocs';
import MathText, { Figure } from './MathText';
import Duo from './Duo';

interface Props {
  blocs: Bloc[];
  graine: string;
  /** nombre de blocs actifs déjà terminés */
  pos: number;
  onAvance: (pos: number, juste: boolean, premier: boolean) => void;
  fin?: ReactNode;
}

type Contexte = BlocSituation | BlocActivite | BlocExemple | BlocCours;
/** Situation (ou exemple, ou propriété à utiliser) de la question en cours, et figure déjà manipulée dans cette situation. */
export function reperer(blocs: Bloc[], rangs: number[], pos: number): { contexte?: Contexte; memoire?: { m: Manip; v: number[] } } {
  let sit: Contexte | undefined, contexte: Contexte | undefined, prop: BlocCours | undefined, memoire: { m: Manip; v: number[] } | undefined;
  for (let i = 0; i < blocs.length; i++) {
    const b = blocs[i];
    if (estTitre(b)) memoire = undefined;
    else if (estSituation(b) || (estActivite(b) && b.l)) (sit = contexte = b), (memoire = undefined);
    else if (estRepere(b) && b.r === 'ap') memoire = undefined;
    else if (estExemple(b)) contexte = b;
    else if (estCours(b) && b.d === 'prop') prop = b;
    else if (estQuestion(b)) {
      if (b.ap) contexte = b.ap === 2 ? prop : sit;
      if (rangs[i] < pos && b.q.kind === 'manip') memoire = { m: b.q.m, v: b.q.a };
      else if (rangs[i] < pos && b.q.manip) memoire = { m: b.q.manip, v: memoire?.v || b.q.manip.s.map((c) => c.depart) };
    }
    if (rangs[i] === pos) break;
  }
  return { contexte, memoire };
}

function Contexte({ b }: { b: Contexte }) {
  if (estCours(b)) return <Encadre b={{ ...b, t: `${b.t} : à utiliser ici` }} />;
  return (
    <div>
      <h2 className="titre-doc">{estSituation(b) ? b.t || 'Situation' : estExemple(b) ? `Exemple ${b.no} : ${b.ex}` : b.act}</h2>
      {estSituation(b) ? <ContenuSituation b={b} /> : <MathText src={b.l || ''} mode="situation" />}
      {estExemple(b) && b.f && <Figure html={htmlFigure(b.f)} />}
    </div>
  );
}

export default function Flux({ blocs, graine, pos, onAvance, fin }: Props) {
  const rangs = useMemo(() => {
    let n = 0;
    return blocs.map((b) => (estActif(b) ? n++ : -1));
  }, [blocs]);
  const total = rangs.filter((r) => r >= 0).length;
  const visibles: { b: Bloc; i: number }[] = [];
  for (let i = 0; i < blocs.length; i++) {
    visibles.push({ b: blocs[i], i });
    if (rangs[i] === pos) break;
  }
  // ce que l'élève garde sous les yeux pour la question en cours : situation ou exemple à gauche, figure manipulée à droite
  const { contexte, memoire } = useMemo(() => reperer(blocs, rangs, pos), [blocs, rangs, pos]);
  const gauche = contexte && <Contexte b={contexte} />;

  return (
    <Duo gauche={gauche}>
      <progress className="avance" max={Math.max(1, total)} value={Math.min(pos, total)} aria-label={`Avancement : ${Math.min(pos, total)} sur ${total}`} />
      <div className="grid gap-3">
        {visibles.map(({ b, i }) => {
          const r = rangs[i];
          if (r < 0) {
            return (
              <div key={i} className={b === contexte ? 'seul-mobile' : ''}>
                <BlocFixe b={b} />
              </div>
            );
          }
          if (estQuestion(b)) {
            const fait = r < pos;
            return (
              <div key={`${i}-${graine}`} data-bloc="question">
                {fait ? (
                  <details className="faite">
                    <summary className="cursor-pointer font-bold">
                      Question {b.n} <span className="font-normal text-slate-600">revoir la correction</span>
                    </summary>
                    <MathText src={b.q.q} mode="question" />
                    <div className="correction">
                      <MathText src={b.q.expl} />
                    </div>
                  </details>
                ) : (
                  <QuestionView q={b.q} aides={b.a} numero={`Question ${b.n ?? ''}`} memoire={memoire} sansDuo onSuivant={(res) => onAvance(r + 1, res.ok, res.premier)} labelSuivant="Continuer" />
                )}
              </div>
            );
          }
          if (estCours(b)) {
            return (
              <div key={`${i}-${graine}`} data-bloc="cours">
                {r < pos ? <Encadre b={b} /> : <EncadreACompleter b={b} graine={graine} onFini={(j, p1) => onAvance(r + 1, j, p1)} />}
              </div>
            );
          }
          return null;
        })}
        {pos >= total && fin}
      </div>
    </Duo>
  );
}
