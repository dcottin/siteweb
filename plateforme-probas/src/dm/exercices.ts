/** Exercices d'une séquence que le professeur peut donner en DM : questions courtes, petits exercices, problèmes. */
import { avecGraine } from '../engine/random';
import { EX, F, NIV, SEQX } from '../engine/registre';
import { genMini, minisDe } from '../engine/series';
import { defSequence } from '../content/index';
import { EXOS_TABLEUR } from '../tableur/exercices';
import { problemeDe, type ItemDm } from './devoirs';
import type { Question } from '../engine/questions';

export interface ChoixDm {
  /** une entrée par question : un petit exercice ou un problème se donne en entier */
  items: ItemDm[];
  titre?: string;
  intro?: string;
  questions: string[];
}

/** énoncé en écriture courte, à rendre avec MathText */
const enonce = (q: Question): string => q.q;

/** Exercices d'une partie et d'un niveau, dans l'ordre de la série. */
export function exercicesPartie(serie: string, lv: number, filiere: string, points = 1): { courtes: ChoixDm[]; petits: ChoixDm[] } {
  const ai = SEQX[serie]?.ai;
  const courtes = (NIV[serie] || [])
    .map((v, i) => (v === lv && (!ai || ai[i] >= 0) ? i : -1))
    .filter((i) => i >= 0)
    .map((i): ChoixDm => ({ items: [{ type: 'serie', serie, i, points }], questions: [enonce(avecGraine(`apercu:${i}`, () => F[serie][i]()))] }));
  const petits = minisDe(serie, lv, filiere).map(({ source, c }): ChoixDm => {
    const e = genMini(serie, lv, filiere, source, c, 'apercu');
    return {
      titre: source === 'filiere' && filiere !== 'commun' ? 'Exercice de la filière' : 'Exercice à plusieurs questions',
      intro: e.i,
      items: e.q.map((_, k) => ({ type: 'exercice', serie, lv, source, c, k, points })),
      questions: e.q.map((b) => enonce(b.q))
    };
  });
  return { courtes, petits };
}

/** Problèmes de la séquence ; celui de la filière suit la classe de chaque élève. */
export function problemesSequence(sid: string, filiere: string, points = 1): ChoixDm[] {
  const seq = defSequence(sid);
  if (!seq) return [];
  const communs = Object.values(seq.pb || {})
    .join(' ')
    .split(/\s+/)
    .filter((id) => id && EX[id]);
  const tableur = EXOS_TABLEUR.filter((e) => seq.parties.some((p) => p.x === e.competence.split(':')[0])).map((e) => `tab_${e.id}_*`);
  return [...new Set([...communs, ...tableur, `pf_${sid}_*`])].flatMap((pb): ChoixDm[] => {
    const p = problemeDe(pb, filiere);
    if (!p) return [];
    const z = avecGraine('apercu', () => p.make());
    return [{ titre: p.t, intro: z.intro, items: z.parts.map((_, k) => ({ type: 'probleme', pb, k, points })), questions: z.parts.map(enonce) }];
  });
}
