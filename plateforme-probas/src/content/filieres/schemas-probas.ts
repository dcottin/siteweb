/** Schémas des petits exercices et problèmes de probabilités de chaque filière ; les nombres sont lus dans l'énoncé. */
import type { MiniExo } from '../../engine/registre';
import { colonnes, compo, essais, etages, surN } from '../../engine/schemas-hasard';
import type { CtxFiliere } from './contextes';
import { nombres } from './schemas';

const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const nom = (s: string) => s.replace(/^des? /, '').replace(/^une? /, '');
/** partie k (0 à 2) de la séquence de probabilités du niveau ; rien si l'énoncé a déjà son tableau */
export function schemaProba(c: CtxFiliere, niv: '2de' | '1re' | 'Tle', k: number, lv: number, i: string): string | undefined {
  const n = nombres(i);
  if (niv === '2de') {
    if (k === 0) return compo(`${n[0]} en tout`, [[n[1], c.lot.noms[0]], [n[2], c.lot.noms[1]], ['?', c.lot.noms[2]]]);
    if (k === 1) return lv === 1 ? surN([[maj(c.essai.unite), n[1], n[0]]], c.essai.compte.toLowerCase()) : undefined;
    return colonnes(c.choix.etapes.map(([t, L]) => [maj(nom(t)), L]));
  }
  if (niv === '1re') return undefined;
  const A = c.arbre;
  if (k === 2 && lv === 3) {
    const [p, q] = i.match(/0,\d+/g) ?? [];
    return p && q ? essais([['premier événement', [['E', p], ['¬E', '?']]], ['second événement', [['F', q], ['¬F', '?']]]]) : undefined;
  }
  const P = [...i.matchAll(/(\d+(?:,\d+)?)\s?%/g)].map((m) => `${m[1]} %`);
  return P.length >= 3 ? etages([P[0], P[1], P[2]], [`A : ${A.A}`, `¬A : ${A.nA}`, `B : ${A.B}`, '¬B']) : undefined;
}
export const avecSchema = (e: MiniExo, c: CtxFiliere, niv: '2de' | '1re' | 'Tle', k: number, lv: number): MiniExo => (e.f || /<table/.test(e.i) ? e : { ...e, f: schemaProba(c, niv, k, lv, e.i) });
