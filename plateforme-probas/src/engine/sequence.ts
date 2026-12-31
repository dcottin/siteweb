/** Règles de progression d'une séquence (prérequis, activités, cours, exercices). */
import { avecGraine, shuffle } from './random';
import { ordonne, numerote, estCours, estTitre, type Bloc, type BlocCours, type BlocQuestion } from './blocks';
import { cleQuestion } from './questions';
import type { SequenceDef } from './registre';

/** Note sur 20 strictement supérieure au seuil (15) pour ouvrir la séquence. */
export const prerequisAcquis = (note: number, seq: SequenceDef): boolean => note > seq.seuil;

export interface QuestionControle {
  t: number;
  k: number;
  bloc: BlocQuestion;
}

/** Contrôle des prérequis : deux questions par rappel, de formes différentes, 2 points chacune. */
export function genererControle(seq: SequenceDef, graine: string, dernieres: string[] = []): QuestionControle[] {
  return avecGraine(graine, () => {
    const vus = new Set<string>();
    return seq.controle.flatMap((G_, t) => {
      const nn = G_.map((_, k) => k);
      const neuf = shuffle(nn.filter((k) => !dernieres.includes(`${t}-${k}`)));
      const vieux = shuffle(nn.filter((k) => dernieres.includes(`${t}-${k}`)));
      return [...neuf, ...vieux].slice(0, 2).map((k) => {
        let b = G_[k]();
        for (let n = 0; vus.has(cleQuestion(b.q)) && n < 30; n++) b = G_[k]();
        vus.add(cleQuestion(b.q));
        return { t, k, bloc: b };
      });
    });
  });
}

/** Points d'une réponse au contrôle : 2 si juste, sinon une part proportionnelle aux cases justes (au demi-point). */
export const pointsControle = (part: number, ok: boolean): number => (ok ? 2 : Math.round(part * 2 * 2) / 2);

/** Blocs d'une activité (rangés, numérotés), reproductibles par graine. */
export const blocsActivite = (seq: SequenceDef, k: number, graine: string): Bloc[] =>
  avecGraine(graine, () => numerote(ordonne(seq.parties[k].b()), seq.parties[k].e0));

/** Blocs d'un rappel guidé. */
export const blocsRappel = (seq: SequenceDef, k: number, graine: string): Bloc[] => avecGraine(graine, () => seq.rappels[k].b());

export interface SectionCours {
  h: string;
  encadres: BlocCours[];
}

/** Le cours d'une partie : une notion (un encadré) par écran, regroupées par section. */
export function coursPartie(seq: SequenceDef, k: number, graine = 'cours'): SectionCours[] {
  const B = blocsActivite(seq, k, graine);
  const S: SectionCours[] = [];
  B.forEach((b) => {
    if (estTitre(b)) S.push({ h: b.h, encadres: [] });
    else if (estCours(b) && b.d !== 'rap') {
      if (!S.length) S.push({ h: seq.parties[k].t, encadres: [] });
      S[S.length - 1].encadres.push(b);
    }
  });
  return S.filter((s) => s.encadres.length);
}

/** Les exercices de la partie k s'ouvrent après l'activité k OU le cours k. */
export const exercicesOuverts = (activiteFinie: boolean, coursVu: boolean): boolean => activiteFinie || coursVu;

export interface QuestionBilan {
  partie: number;
  serie: string;
  i: number;
  ac: number;
  lv: number;
  question: import('./questions').Question;
}

/** Bilan de 15 questions : 5 par partie (2 de niveau 1, 2 de niveau 2, 1 de niveau 3), dans l'ordre du cours, sans doublon. */
export function genererBilan(seq: SequenceDef, graine: string, F_: Record<string, (() => import('./questions').Question)[]>, NIV_: Record<string, number[]>, ai_: (x: string) => number[] | undefined): QuestionBilan[] {
  return avecGraine(graine, () => {
    const vus = new Set<string>();
    return seq.parties.flatMap((p, partie) => {
      const niv = NIV_[p.x] || [];
      const ai = ai_(p.x);
      const choisir = (lv: number, n: number) =>
        shuffle(niv.map((v, i) => (v === lv && (!ai || ai[i] >= 0) ? i : -1)).filter((i) => i >= 0))
          .slice(0, n)
          .sort((a, b) => a - b);
      return ([[1, 2], [2, 2], [3, 1]] as const).flatMap(([lv, n]) =>
        choisir(lv, n).map((i) => {
          let q = F_[p.x][i]();
          for (let e = 0; vus.has(cleQuestion(q)) && e < 20; e++) q = F_[p.x][i]();
          vus.add(cleQuestion(q));
          return { partie, serie: p.x, i, ac: ai ? ai[i] : 0, lv, question: q };
        })
      );
    });
  });
}
