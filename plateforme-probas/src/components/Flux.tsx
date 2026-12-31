/**
 * Déroulé d'une activité (ou d'un rappel, d'une séance de filière) : chaque réponse fait apparaître la suite.
 * Sur ordinateur, la dernière situation reste visible à gauche (1/3) pendant que l'élève répond à droite (2/3).
 */
import { useMemo, type ReactNode } from 'react';
import { estActif, estCours, estQuestion, estSituation, estActivite, type Bloc, type BlocSituation, type BlocActivite } from '../engine/blocks';
import { htmlFigure } from '../engine/blocks';
import QuestionView from './QuestionView';
import { BlocFixe, Encadre, EncadreACompleter } from './Blocs';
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
  const derniereSit = [...visibles].reverse().find(({ b }) => estSituation(b) || (estActivite(b) && !!b.l))?.b as BlocSituation | BlocActivite | undefined;
  const gauche = derniereSit ? (
    <div>
      <b>🔎 {'s' in derniereSit ? `Activité${derniereSit.t ? ' · ' + derniereSit.t : ''}` : derniereSit.act}</b>
      <MathText src={'s' in derniereSit ? derniereSit.s : derniereSit.l || ''} mode="situation" />
      {'s' in derniereSit && derniereSit.f && <Figure html={htmlFigure(derniereSit.f)} />}
    </div>
  ) : undefined;

  return (
    <Duo gauche={gauche}>
      <div className="mb-3 h-2 overflow-hidden rounded-full bg-indigo-100" aria-label={`Avancement : ${Math.min(pos, total)} sur ${total}`}>
        <div className="h-full bg-indigo-600 transition-all" style={{ width: `${(100 * Math.min(pos, total)) / Math.max(1, total)}%` }} />
      </div>
      <div className="grid gap-3">
        {visibles.map(({ b, i }) => {
          const r = rangs[i];
          if (r < 0) {
            const sit = estSituation(b) || estActivite(b);
            return (
              <div key={i} className={sit && b === derniereSit ? 'seul-mobile' : ''}>
                <BlocFixe b={b} />
              </div>
            );
          }
          if (estQuestion(b)) {
            const fait = r < pos;
            return (
              <div key={`${i}-${graine}`} data-bloc="question">
                {fait ? (
                  <details className="carte opacity-80">
                    <summary className="cursor-pointer font-bold">
                      Question {b.n} · <span className="font-normal">revoir la correction</span>
                    </summary>
                    <MathText src={b.q.q} mode="question" />
                    <div className="correction">
                      <MathText src={b.q.expl} />
                    </div>
                  </details>
                ) : (
                  <QuestionView q={b.q} aides={b.a} numero={`Question ${b.n ?? ''}`} sansDuo onSuivant={(res) => onAvance(r + 1, res.ok, res.premier)} labelSuivant="Continuer" />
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
