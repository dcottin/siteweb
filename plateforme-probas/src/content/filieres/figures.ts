/** Figures des activités de filière : dessins à régler (largeur 340) et petites aides de rédaction. */
import type { BlocQuestion } from '../../engine/blocks';
import type { Manip } from '../../engine/questions';
import { ci, fg, K, CL, ln, rc, tt } from '../../engine/svg';
import { nf, rnd } from '../../engine/format';
import type { FiliereId } from '../../data/filieres';
import type { Metier } from './metiers';

/** situation de départ et questions de recherche d'une section d'activité */
export interface Decouverte {
  /** titre de la situation */
  t: string;
  s: string;
  /** dessin ou tableau de la situation */
  f?: string;
  q: BlocQuestion[];
}
export type Activite = (c: Metier, f: FiliereId) => Decouverte;

/** une valeur par filière : industrie, commerce, gestion, hôtellerie, sanitaire */
export const par = <T,>(f: FiliereId, v: T[]): T => v[Math.max(0, ['industrie', 'commerce', 'gestion', 'hotellerie', 'sanitaire'].indexOf(f))];

export type Curseur = Manip['s'][number];
export const S = (nom: string, min: number, max: number, pas: number, depart: number, unite?: string): Curseur => ({ nom, min, max, pas, depart, unite });
const valeurs = (c: Curseur) => Array.from({ length: Math.round((c.max - c.min) / c.pas) + 1 }, (_, k) => rnd(c.min + k * c.pas, 6));

/** Question « régler la figure ». */
export function M(q: string, s: Curseur[], m: { h: number; d: (...v: number[]) => string; b?: (...v: number[]) => string }, ok: (...v: number[]) => boolean, oui: string, non: string): BlocQuestion {
  let a: number[] = s.map((c) => c.depart);
  boucle: for (const x of valeurs(s[0])) for (const y of s[1] ? valeurs(s[1]) : [0]) if (ok(x, y)) { a = s[1] ? [x, y] : [x]; break boucle; }
  return { q: { q, kind: 'manip', m: { ...m, s }, ok, a, non, expl: oui }, a: [] };
}

/** Barres horizontales, avec une valeur à atteindre en pointillés. */
export const barres = (L: { t: string; v: number; u: string; c?: number }[], max: number, cible?: { v: number; t: string }): { h: number; svg: string } => {
  const X = (v: number) => 14 + (Math.max(0, Math.min(v, max)) / max) * 300, h = 26 + L.length * 56;
  const noms = L.map((l, i) => tt(14, 36 + i * 56, `${l.t} : ${nf(rnd(l.v, 2))}${l.u ? ' ' + l.u : ''}`, K[0], 14, 1, 'start')).join('');
  const traits = L.map((l, i) => rc(14, 43 + i * 56, X(l.v) - 14, 24, K[l.c ?? ((i % 3) + 1)], 0.85)).join('');
  const but = cible ? ln(X(cible.v), 20, X(cible.v), h - 4, K[2], 2.5, '6 5') + tt(Math.max(40, Math.min(300, X(cible.v))), 14, cible.t, K[2], 13) : '';
  // les textes passent devant le repère, avec un contour blanc
  return { h, svg: `${traits}${but}<g style="paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round">${noms}</g>` };
};
/** la même chose, pour un curseur */
export const mBarres = (n: number, L: (...v: number[]) => { t: string; v: number; u: string; c?: number }[], max: number, cible?: { v: number; t: string }) => ({ h: 26 + n * 56, d: (...v: number[]) => barres(L(...v), max, cible).svg });

export interface Cadre { x0?: number; x1: number; y0?: number; y1: number; px: number; py: number; xn: string; yn: string; h?: number }
/** Repère gradué : `corps` reçoit les fonctions de placement. */
export const plan = (o: Cadre, corps: (X: (v: number) => number, Y: (v: number) => number) => string): string => {
  const x0 = o.x0 ?? 0, y0 = o.y0 ?? 0, h = o.h ?? 210;
  const X = (v: number) => 44 + ((v - x0) / (o.x1 - x0)) * 270, Y = (v: number) => h - 24 - ((v - y0) / (o.y1 - y0)) * (h - 54);
  let b = '';
  for (let v = x0; v <= o.x1 + 1e-9; v = rnd(v + o.px, 6)) b += ln(X(v), Y(y0), X(v), Y(o.y1), '#E3E1F2', 1) + tt(X(v), Y(y0 < 0 ? 0 : y0) + 15, nf(v), K[0], 11);
  for (let v = y0; v <= o.y1 + 1e-9; v = rnd(v + o.py, 6)) b += ln(X(x0), Y(v), X(o.x1), Y(v), '#E3E1F2', 1) + (v === 0 && y0 < 0 ? '' : tt(38, Y(v) + 4, nf(v), K[0], 11, 1, 'end'));
  const ax = Y(Math.max(0, y0));
  b += ln(X(x0), ax, 322, ax, K[0], 2) + `<path d="M328 ${ax} l-9 -4.5 v9 z" fill="${K[0]}"/>` + ln(X(x0), Y(y0), X(x0), Y(o.y1) - 8, K[0], 2) + `<path d="M${X(x0)} ${Y(o.y1) - 14} l-4.5 9 h9 z" fill="${K[0]}"/>`;
  return b + tt(330, ax - 8, o.xn, K[0], 12, 1, 'end') + tt(X(x0) + 8, 13, o.yn, K[0], 12, 1, 'start') + corps(X, Y);
};
export const trait = (X: (v: number) => number, Y: (v: number) => number, p: [number, number][], c: string = K[1], w = 3): string =>
  `<polyline points="${p.map(([x, y]) => X(x).toFixed(1) + ',' + Y(y).toFixed(1)).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
export const ech = (f: (x: number) => number, a: number, b: number, n = 60): [number, number][] => Array.from({ length: n + 1 }, (_, k) => [a + ((b - a) * k) / n, f(a + ((b - a) * k) / n)]);
/** point de la courbe, avec ses traits de lecture */
export const lecture = (X: (v: number) => number, Y: (v: number) => number, x: number, y: number, y0 = 0): string => ln(X(x), Y(y0), X(x), Y(y), K[2], 2, '5 4') + ln(44, Y(y), X(x), Y(y), K[3], 2, '5 4') + ci(X(x), Y(y), 6, K[4]);
/** ligne brisée : valeur en tout point */
export const brisee = (V: number[]) => (x: number): number => {
  const i = Math.min(V.length - 2, Math.floor(x));
  return V[i] + (V[i + 1] - V[i]) * (x - i);
};
/** bande partagée en parts égales, k parts colorées */
export const bande = (y: number, n: number, k: number, c = 1, h = 34): string => Array.from({ length: n }, (_, i) => rc(20 + (i * 300) / n, y, 300 / n, h, i < k ? K[c] : CL[5], i < k ? 0.85 : 1, 2)).join('');
export const fig = (o: Cadre, corps: Parameters<typeof plan>[1], l?: string): string => fg(o.h ?? 210, plan(o, corps), l);
/** tableau couché, colonnes de même largeur */
export const tab = (L: [string, (string | number)[]][]): string =>
  `<div class="tw"><table class="qt">${L.map(([t, v]) => `<tr><th>${t}</th>${v.map((z) => `<td>${typeof z === 'number' ? nf(z) : z}</td>`).join('')}</tr>`).join('')}</table></div>`;
/** « Une intervention de maintenance coûte 40 € de déplacement, puis 45 € par heure de travail. » */
export const tarif = (c: Metier, f: number, v: number): string => `${c.service.un} coûte ${f} € ${c.service.fixe}, puis ${v} € ${c.service.par}.`;
