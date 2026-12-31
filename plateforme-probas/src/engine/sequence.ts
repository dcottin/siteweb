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
