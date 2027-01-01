/** Schémas de probabilités : composition d'un lot, groupes partagés, diagramme de Venn, essais successifs, roue, choix. Ce qui est demandé est noté « ? ». */
import { BORD, CL, GRIS, K, NUIT, accolade, boite, ci, couper, figure, lignes, mot, rc, sect, taille, vers } from './schemas';

const JAUNE = { f: '#FFF6D6', s: '#C99A1B' };
const part = (x: number, y: number, l: number, h: number, t: string, c: number) => boite(x, y, l, h, [t], { ...(t === '?' ? JAUNE : { f: CL[c], s: K[c] }), r: 0, z: 15 });
const nom = (x: number, y: number, l: number, t: string, c: string) => { const L = couper(t, Math.max(8, Math.floor(l / 7))); return { b: lignes(x, y + (L.length - 1) * 7, L, { z: Math.min(...L.map((s) => taille(s, l - 4, 12.5))), c, pas: 15 }), n: L.length }; };

/** parties d'un tout : [valeur écrite, nom] ; largeurs égales, pour ne pas donner la réponse */
export const compo = (total: string, P: [string, string][]): string => {
  const l = 328 / P.length, N = P.map(([, t], k) => nom(6 + l * (k + 0.5), 92, l, t, K[(k % 4) + 1])), h = 92 + Math.max(...N.map((z) => z.n)) * 15;
  return figure(h + 18, accolade(6, 334, 30, total) + P.map(([v], k) => part(6 + k * l, 36, l, 40, v, (k % 4) + 1)).join('') + N.map((z) => z.b).join('') + mot(170, h + 10, 'schéma sans échelle', { c: GRIS, z: 12 }), total);
};
/** un groupe partagé selon A, puis chaque partie selon B : proportions p, b (dans A), c (dans le reste) */
export const etages = ([p, b, c]: [string, string, string], [A, nA, B, nB]: [string, string, string, string], total = ''): string => {
  const y = total ? 34 : 0, M = (x: number, t: string, k: number) => nom(x, y + 14, 158, t, K[k]), m = [M(87, A, 1), M(253, nA, 3)], h = y + 14 + Math.max(...m.map((z) => z.n)) * 15 - 6;
  return figure(h + 136, (total ? accolade(6, 334, 28, total) : '') + m.map((z) => z.b).join('') + part(6, h, 162, 34, p, 1) + part(172, h, 162, 34, '?', 3) + vers(87, h + 36, 87, h + 54, GRIS) + vers(253, h + 36, 253, h + 54, GRIS) + part(6, h + 58, 81, 34, b, 2) + part(87, h + 58, 81, 34, '?', 5) + part(172, h + 58, 81, 34, c, 2) + part(253, h + 58, 81, 34, '?', 5) +
    ci(14, h + 110, 6, K[2]) + mot(25, h + 114, `en orange : ${B}`, { a: 'start', z: taille(`en orange : ${B}`, 300, 12.5) }) + mot(25, h + 130, `à côté : ${nB}`, { a: 'start', c: GRIS, z: taille(`à côté : ${nB}`, 300, 12.5) }), 'Groupe partagé en deux étapes');
};
/** deux événements qui peuvent se produire ensemble */
export const venn = (o: { A: string; B: string; a?: string; b?: string; deux?: string; hors?: string; N?: string; tout?: string }): string => {
  const e = (x: number, k: number) => `<ellipse cx="${x}" cy="96" rx="92" ry="54" fill="${K[k]}" opacity=".2"/><ellipse cx="${x}" cy="96" rx="92" ry="54" fill="none" stroke="${K[k]}" stroke-width="2.4"/>`, v = (x: number, t = '?', c = NUIT) => mot(x, 102, t, { c, z: 16 });
  return figure(182, `<rect x="4" y="4" width="332" height="172" rx="12" fill="#fff" stroke="${BORD}" stroke-width="2"/>` + e(128, 1) + e(212, 2) + mot(14, 26, o.A, { a: 'start', c: K[1], z: taille(o.A, 152, 14) }) + mot(326, 26, o.B, { a: 'end', c: K[2], z: taille(o.B, 152, 14) }) + v(76, o.a, K[1]) + v(170, o.deux) + v(264, o.b, K[2]) + mot(14, 168, o.N ?? '', { a: 'start', c: GRIS }) + mot(326, 168, `hors des deux : ${o.hors ?? '?'}`, { a: 'end', z: 12.5 }), 'Deux événements et leur partie commune');
};
/** essais successifs : mêmes issues à chaque étape */
export const essais = (E: [string, [string, string][]][]): string => {
  const n = E.length, l = (340 - (n - 1) * 26) / n - 4, m = Math.max(...E.map(([, v]) => v.length));
  return figure(34 + m * 40, E.map(([t, v], k) => { const x = 2 + k * (l + 26); return mot(x + l / 2, 16, t, { z: taille(t, l + 18, 13.5) }) + v.map(([a, p], j) => boite(x, 26 + j * 40, l, 33, [p ? `${a} : ${p}` : a], { f: p === '?' ? '#fff' : CL[j + 1], s: K[j + 1] })).join('') + (k ? vers(x - 23, 26 + m * 20, x - 3, 26 + m * 20, GRIS) : ''); }).join(''), 'Étapes successives');
};
/** roue partagée en n secteurs égaux ; couleur de chaque secteur, numéros si besoin */
export const roueSecteurs = (n: number, c: (k: number) => number = (k) => (k % 4) + 1, num = false, leg: [number, string][] = []): string => {
  const x = leg.length ? 92 : 170, a = 360 / n;
  return figure(178, Array.from({ length: n }, (_, k) => { const m = ((90 - (k + 0.5) * a) * Math.PI) / 180, q = c(k); return sect(x, 94, 76, 90 - (k + 1) * a, 90 - k * a, q ? CL[q] : '#fff', 1, q ? K[q] : GRIS) + (num ? mot(x + 58 * Math.cos(m), 99 - 58 * Math.sin(m), `${k + 1}`, { z: 14 }) : ''); }).join('') + `<path d="M${x} 24 l-8 -16 h16 z" fill="${K[4]}"/>` + leg.map(([q, t], k) => rc(190, 64 + k * 28, 18, 18, q ? CL[q] : '#fff', 1, 3, q ? K[q] : GRIS) + mot(216, 78 + k * 28, t, { a: 'start', z: taille(t, 120, 13) })).join(''), `Roue de ${n} secteurs égaux`);
};
/** boules ou jetons numérotés de 1 à n */
export const numeros = (n: number): string => { const c = n > 10 ? 10 : n, p = Math.min(33, 330 / c), x = (340 - p * c) / 2; return figure(Math.ceil(n / c) * p + 8, Array.from({ length: n }, (_, k) => ci(x + ((k % c) + 0.5) * p, 4 + (Math.floor(k / c) + 0.5) * p, p * 0.43, CL[1]) + `<circle cx="${(x + ((k % c) + 0.5) * p).toFixed(1)}" cy="${(4 + (Math.floor(k / c) + 0.5) * p).toFixed(1)}" r="${(p * 0.43).toFixed(1)}" fill="none" stroke="${K[1]}" stroke-width="2"/>` + mot(x + ((k % c) + 0.5) * p, 9 + (Math.floor(k / c) + 0.5) * p, `${k + 1}`, { z: 14 })).join(''), `Numéros de 1 à ${n}`); };
/** choix successifs : une colonne par choix, les possibilités en dessous */
export const colonnes = (L: [string, string[]][]): string => { const p = 340 / L.length, m = Math.max(...L.map(([, v]) => v.length)), h = m > 4 ? 26 : 30; return figure(30 + m * (h + 6), L.map(([t, v], k) => mot(p * (k + 0.5), 16, t, { z: taille(t, p - 6, 14) }) + v.map((q, j) => boite(p * k + 8, 26 + j * (h + 6), p - 16, h, [q], { f: CL[k + 1], s: K[k + 1] })).join('')).join(''), 'Choix possibles'); };
/** groupes comparés : k cas sur n ; barres de même longueur */
export const surN = (L: [string, string, string][], leg: string): string => figure(L.length * 62 + 20, L.map(([t, k, n], i) => mot(6, 16 + i * 62, `${t} : ${n}`, { a: 'start', z: taille(`${t} : ${n}`, 328, 13) }) + part(6, 22 + i * 62, 96, 32, k, 2) + boite(102, 22 + i * 62, 232, 32, [''], { f: CL[5], s: GRIS, r: 0 })).join('') + mot(6, L.length * 62 + 12, `en orange : ${leg} (sans échelle)`, { a: 'start', c: K[2], z: taille(`en orange : ${leg} (sans échelle)`, 328, 12.5) }), leg);
