/** Outils communs aux situations de filière : une situation = une suite de cinq questions, de difficulté croissante. */
import { C, N, X, type BlocQuestion } from '../../engine/blocks';
import type { Extra } from '../../engine/questions';
import { nf, rnd, egal } from '../../engine/format';
import type { Metier } from './metiers';

export interface Situation {
  i: string;
  f?: string;
  /** cinq questions indépendantes les unes des autres, de la plus simple à la plus complexe */
  q: BlocQuestion[];
}
export type Theme = (c: Metier, lv: number) => Situation;

export { C, N, X };
/** « de vis », « d’équerres » */
export const de = (s: string): string => (/^[aeiouéèêh]/i.test(s) ? `d\u2019${s}` : `de ${s}`);
export const maj = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
/** montant en euros, avec deux décimales si nécessaire */
export const eur = (v: number): string => (Number.isInteger(rnd(v, 2)) ? nf(rnd(v, 2)) : nf(v, 2)) + '\u00a0€';
/** unité de mesure entre parenthèses ; rien pour un simple comptage (« articles ») */
export const enU = (u: string): string => (/^(min|m|km|h)$/.test(u) ? ` (en ${u})` : '');
export const pc = (v: number): string => `${nf(v)}\u00a0%`;
/** « = 12,5 » ou « ≈ 12,53 » */
export const ou = (v: number, d = 2): string => `${egal(rnd(v, 9), d)} ${nf(rnd(v, d))}`;
/** QCM dont les propositions sont toujours différentes */
export const QC = (q: string, bon: string, faux: string[], e: string, a: string, x?: Extra): BlocQuestion => {
  const F = [...new Set(faux)].filter((z) => z !== bon).slice(0, 3);
  return C(q, bon, F, e, a, x);
};
/** entier multiple de p entre a et b */
export const signe = (v: number): string => (v < 0 ? `− ${nf(-v)}` : `+ ${nf(v)}`);
/** produit d'un coefficient et d'une lettre : 1x → x, −1x → −x */
export const terme = (a: number, x: string): string => (a === 1 ? x : a === -1 ? `−${x}` : `${nf(a)}${x}`);
/** ax + b, sans terme nul */
export const affine = (a: number, b: number, x = '_x'): string => terme(a, x) + (b ? ` ${signe(b)}` : '');
/** ax² + bx + c */
export const trinome = (a: number, b: number, c: number, x = '_x'): string =>
  terme(a, `${x}²`) + (b ? ` ${b < 0 ? '−' : '+'} ${terme(Math.abs(b), x)}` : '') + (c ? ` ${signe(c)}` : '');
export const DEC = ['à l\u2019unité', 'au dixième', 'au centième', 'au millième'];
/** première ligne du tableau : intitulé, puis valeurs */
export const tableauQ = (L: [string, (string | number)[]][]): string =>
  L[0][1].length > 4 && L.length < 4 ? tableauDebout(L) : tableauCouche(L);
const cellule = (z: string | number) => `<td>${typeof z === 'number' ? nf(z) : z}</td>`;
/** plus de quatre valeurs : tableau vertical, toujours visible en entier sur téléphone et dans la colonne de gauche */
const tableauDebout = (L: [string, (string | number)[]][]): string =>
  `<div class="tw"><table class="qt debout"><tr>${L.map(([t]) => `<th>${t}</th>`).join('')}</tr>${L[0][1].map((_, k) => `<tr>${L.map(([, v]) => cellule(v[k])).join('')}</tr>`).join('')}</table></div>`;
const tableauCouche = (L: [string, (string | number)[]][]): string =>
  `<div class="tw"><table class="qt">${L.map(([t, v]) => `<tr><th>${t}</th>${v.map((z) => `<td>${typeof z === 'number' ? nf(z) : z}</td>`).join('')}</tr>`).join('')}</table></div>`;

/** « colis » → « un colis », « portions » → « une portion » */
export const unSeul = (pluriel: string): string => {
  const s = pluriel.replace(/^colis/, 'coliss').replace(/^(\S+?)(?:(?<=eau)x|s)(?= |$)/, '$1');
  return `${/^(heure|gourde|portion|semaine|personne|pièce)/.test(s) ? 'une' : 'un'} ${s}`;
};
