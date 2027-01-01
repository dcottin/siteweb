/**
 * Séries d'exercices d'une partie : ordre fixe (celui du cours), valeurs renouvelées à chaque essai,
 * jamais deux questions identiques, petits exercices à plusieurs questions sur une même situation.
 * Un niveau est validé à 75 % de réponses justes du premier coup.
 */
import { avecGraine } from './random';
import { cleQuestion, type Question } from './questions';
import { F, NIV, SEQX, type MiniExo, type MiniGen } from './registre';

export const SEUIL_EX = 0.75;
/** longueur visée d'une série : 20 à 25 questions par niveau */
export const MAX_SERIE = 25;
export const NIVEAUX_EX = [1, 2, 3] as const;
export type NiveauEx = (typeof NIVEAUX_EX)[number];

/** Petits exercices ajoutés par les déclinaisons de filière : MINI_FILIERE[filière][série][niveau]. */
export const MINI_FILIERE: Record<string, Record<string, Record<number, MiniGen[]>>> = {};

export type ItemSerie =
  | { t: 'q'; id: string; i: number; ac: number }
  | { t: 'mi'; id: string; source: 'serie' | 'filiere'; c: number; k: number; n: number; ac: number };

/** Petits exercices d'un niveau : ceux de la série, puis celui de la filière. */
export const minisDe = (id: string, lv: number, filiere: string): { gen: MiniGen; source: 'serie' | 'filiere'; c: number }[] => [
  ...((SEQX[id]?.mi || {})[lv] || []).map((gen, c) => ({ gen, source: 'serie' as const, c })),
  ...(((MINI_FILIERE[filiere] || {})[id] || {})[lv] || []).map((gen, c) => ({ gen, source: 'filiere' as const, c }))
];

/** Nombre de questions d'un petit exercice (stable : la structure ne dépend pas des valeurs). */
const tailleMini = (g: MiniGen): number => avecGraine(1, () => g[1]().q.length);

/** Plan d'un niveau : chaque question une seule fois, puis les petits exercices. */
export function planSerie(id: string, lv: number, filiere = 'commun'): ItemSerie[] {
  const ai = SEQX[id]?.ai;
  const q: ItemSerie[] = (NIV[id] || [])
    .map((v, i) => (v === lv && (!ai || ai[i] >= 0) ? ({ t: 'q', id, i, ac: ai ? ai[i] : 0 } as ItemSerie) : null))
    .filter((x): x is ItemSerie => x !== null);
  const m: ItemSerie[] = [];
  const minis = minisDe(id, lv, filiere);
  const reserve = minis.some((x) => x.source === 'filiere') ? 2 : 0;
  for (const { gen, source, c } of minis) {
    // jamais plus de MAX_SERIE questions : le dernier exercice est raccourci ; celui de la filière garde au moins 2 questions
    const place = MAX_SERIE - q.length - m.length;
    const n = Math.min(tailleMini(gen), source === 'filiere' ? Math.max(2, place) : Math.max(0, place - reserve));
    for (let k = 0; k < n; k++) m.push({ t: 'mi', id, source, c, k, n, ac: gen[0] });
  }
  return [...q, ...m];
}

export interface QuestionSerie {
  item: ItemSerie;
  question: Question;
  /** contexte commun d'un petit exercice */
  intro?: string;
  introFig?: string;
  /** questions précédentes du même exercice, avec leurs réponses */
  precedentes?: Question[];
  aides: string[];
}

/** Un petit exercice complet : sa situation et toutes ses questions. */
export const genMini = (id: string, lv: number, filiere: string, source: 'serie' | 'filiere', c: number, graine: string): MiniExo => {
  const L = minisDe(id, lv, filiere).filter((m) => m.source === source);
  return avecGraine(graine, () => L[c].gen[1]());
};

/** Matérialise toute une série avec une graine : même graine = mêmes énoncés (reprise, DM). */
export function genererSerie(id: string, lv: number, graine: string, filiere = 'commun'): QuestionSerie[] {
  const plan = planSerie(id, lv, filiere);
  const vus = new Set<string>();
  const minis = new Map<string, MiniExo>();
  return plan.map((item, idx) => {
    if (item.t === 'q') {
      let q: Question = avecGraine(`${graine}:${idx}`, () => F[id][item.i]());
      for (let essai = 1; vus.has(cleQuestion(q)) && essai < 30; essai++) q = avecGraine(`${graine}:${idx}:${essai}`, () => F[id][item.i]());
      vus.add(cleQuestion(q));
      return { item, question: q, aides: q.hint ? [q.hint] : [] };
    }
    const cle = `${item.source}:${item.c}`;
    let e = minis.get(cle);
    if (!e) {
      e = genMini(id, lv, filiere, item.source, item.c, `${graine}:mi:${cle}`);
      for (let n = 1; n < 30 && e.q.some((b) => vus.has(cleQuestion(b.q))); n++) e = genMini(id, lv, filiere, item.source, item.c, `${graine}:mi:${cle}:${n}`);
      minis.set(cle, e);
    }
    const b = e.q[item.k];
    vus.add(cleQuestion(b.q));
    return { item, question: b.q, intro: e.i, introFig: e.f, precedentes: e.q.slice(0, item.k).map((z) => z.q), aides: b.a };
  });
}

/** Taux de réussite du premier coup → niveau validé ? */
export const niveauValide = (justesPremierCoup: number, total: number): boolean => total > 0 && justesPremierCoup / total >= SEUIL_EX;
