/** Questions du fonds réécrites une par une : revoir(notion, rang de la forme, nouveau générateur). */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { R, pick, shuffle } from '../../engine/random';
import { nf, rnd } from '../../engine/format';
import { F } from '../maths/index';
import { row } from '../maths/figures';
import { Mq, Nq, Oq, Qq } from './ecrire';

export const revoir = (id: string, i: number, g: () => any): void => { if (!F[id]?.[i]) throw new Error(`forme absente : ${id} ${i}`); F[id][i] = g; };
const q_ = (a: number | string, b: number | string) => `{${a}|${b}}`;
void [pick, shuffle, nf, rnd, Nq, Oq, q_];

/* ----- Cinquième ----- */
revoir('b_divis', 1, () => { const n = R(101, 999), c = n % 10, S = String(n).split('').reduce((a, b) => a + +b, 0); return Mq(`Chercher les diviseurs de ${n} parmi 2, 3, 5 et 9.`, (f: any) => row(`chiffre des unités : ${f(c)}`, `somme des chiffres : ${f(S)}`, `${n} est divisible par ${f.s([2, 3, 5, 9].filter((d) => n % d === 0).join(', ') || 'aucun des quatre', [...new Set([[2, 3, 5, 9].filter((d) => n % d === 0).join(', ') || 'aucun des quatre', '2', '3, 9', '2, 5', '3', '5', 'aucun des quatre'])].slice(0, 5))}`), `Divisible par 2 ou par 5 : regarder le chiffre des unités, ${c}.<br>Divisible par 3 ou par 9 : regarder la somme des chiffres, ${S}.`); });
revoir('b_divis', 7, () => { const n = R(34, 332), S = String(n).split('').reduce((a, b) => a + +b, 0), d = S % 3 === 0; return Qq(`Que peut-on dire du nombre ${n} ?`, d ? `Il est divisible par 3, car ${S} est dans la table de 3` : `Il n’est pas divisible par 3, car ${S} n’est pas dans la table de 3`, [d ? `Il n’est pas divisible par 3, car il ne se termine pas par 3` : `Il est divisible par 3, car il a ${String(n).length} chiffres`, d ? `Il est divisible par 9, car ${S} est dans la table de 3` : `Il est divisible par 9, car ${S} est plus grand que 9`].slice(0, d && S % 9 === 0 ? 1 : 2).concat(d && S % 9 === 0 ? [`Il est divisible par 3, car il a ${String(n).length} chiffres`] : []), `Somme des chiffres : ${String(n).split('').join(' + ')} = ${S}`); });
revoir('c_homo', 6, () => { const k = pick([2, 3, 4]), o = R(2, 6), n = pick([0, 1]); return Mq(`M′ est l’image de M par l’homothétie de centre O et de rapport ${n ? '−' : ''}${k}. OM = ${o} cm. Compléter.`, (f: any) => row(`OM′ = ${f(k * o)} cm`, `Sur la droite (OM), ${f.s(n ? 'O est entre M et M′' : 'M est entre O et M′', ['O est entre M et M′', 'M est entre O et M′', 'M′ est entre O et M'])}`), `OM′ = ${k} × ${o} = ${k * o} cm<br>${n ? 'Le rapport est négatif : M et M′ sont de part et d’autre de O.' : 'Le rapport est positif : M et M′ sont du même côté de O.'}`); });
