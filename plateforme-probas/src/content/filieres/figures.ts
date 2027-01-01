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
export function M(q: string, s: Curseur[], m: Pick<Manip, 'h' | 'd' | 'b' | 'objets'>, ok: (...v: number[]) => boolean, oui: string, non: string): BlocQuestion {
  let a: number[] = s.map((c) => c.depart);
  boucle: for (const x of valeurs(s[0])) for (const y of s[1] ? valeurs(s[1]) : [0]) if (ok(x, y)) { a = s[1] ? [x, y] : [x]; break boucle; }
  return { q: { q, kind: 'manip', m: { ...m, s }, ok, a, non, expl: oui }, a: [] };
}

/** réglage commandé par deux boutons qui disent ce que l'on fait : « Retirer un article », « Ajouter un article » */
export const G = (c: Curseur, moins: string, plus: string, pas?: number[]): Curseur => ({ ...c, g: { moins, plus, pas } });
/** figure faite d'objets à toucher (voir engine/scenes.ts) */
export const objet = (m: Pick<Manip, 'h' | 'd' | 'b'>) => ({ ...m, objets: true });
/** « heures » → « une heure » */
export const un = (pluriel: string): string => (pluriel === 'heures' ? 'une ' : 'un ') + pluriel.replace(/s$/, '');

export interface Cadre {
  /** n'écrire que les graduations multiples de ce nombre */
  lab?: number; x0?: number; x1: number; y0?: number; y1: number; px: number; py: number; xn: string; yn: string; h?: number }
/** Repère gradué : `corps` reçoit les fonctions de placement. */
export const plan = (o: Cadre, corps: (X: (v: number) => number, Y: (v: number) => number) => string): string => {
  const x0 = o.x0 ?? 0, y0 = o.y0 ?? 0, h = o.h ?? 210;
  const X = (v: number) => 44 + ((v - x0) / (o.x1 - x0)) * 270, bas = y0 < 0 ? 24 : 36, Y = (v: number) => h - bas - ((v - y0) / (o.y1 - y0)) * (h - 30 - bas);
  /* l'axe des ordonnées passe par l'origine dès que des abscisses sont négatives */
  const xa = x0 < 0 ? 0 : x0, nz = (v: number) => v === xa && y0 < 0;
  let b = '';
  for (let v = x0; v <= o.x1 + 1e-9; v = rnd(v + o.px, 6)) b += ln(X(v), Y(y0), X(v), Y(o.y1), '#E3E1F2', 1) + (nz(v) || (x0 < 0 && v === 0) || (o.lab && v % o.lab) ? '' : tt(X(v), Y(y0 < 0 ? 0 : y0) + 15, nf(v), K[0], 11));
  for (let v = y0; v <= o.y1 + 1e-9; v = rnd(v + o.py, 6)) b += ln(X(x0), Y(v), X(o.x1), Y(v), '#E3E1F2', 1) + ((v === 0 && y0 < 0) || (o.lab && v % o.lab) ? '' : tt(X(xa) - 6, Y(v) + 4, nf(v), K[0], 11, 1, 'end'));
  const ax = Y(Math.max(0, y0));
  b += ln(X(x0), ax, 322, ax, K[0], 2) + `<path d="M328 ${ax} l-9 -4.5 v9 z" fill="${K[0]}"/>` + ln(X(xa), Y(y0), X(xa), Y(o.y1) - 8, K[0], 2) + `<path d="M${X(xa)} ${Y(o.y1) - 14} l-4.5 9 h9 z" fill="${K[0]}"/>`;
  const nom = (t: string, s: string) => (t.length === 1 ? s.replace(`>${t}<`, `><tspan font-family="STIX Two Text,Times New Roman,serif" font-style="italic" font-size="15">${t}</tspan><`) : s);
  return b + nom(o.xn, tt(330, y0 < 0 ? ax - 8 : ax + 30, o.xn, K[0], 12, 1, 'end')) + nom(o.yn, tt(X(xa) + 8, 13, o.yn, K[0], 12, 1, 'start')) + corps(X, Y);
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
  `<div class="tw"><table class="qt">${L.map(([t, v]) => `<tr><th>${t.replace(/_([a-z])/g, '<i class="v">$1</i>')}</th>${v.map((z) => `<td>${typeof z === 'number' ? nf(z) : z}</td>`).join('')}</tr>`).join('')}</table></div>`;
/** « Une intervention de maintenance coûte 40 € de déplacement, puis 45 € par heure de travail. » */
export const tarif = (c: Metier, f: number, v: number): string => `${c.service.un} coûte ${f} € ${c.service.fixe}, puis ${v} € ${c.service.par}.`;
