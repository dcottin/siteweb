/** Modèle de question : une forme de réponse par `kind`. Tous les textes sont en écriture courte (voir mathText.ts). */
import { shuffle } from './random';
import { gcd, nf } from './format';
import type { Geo } from './svg';

export interface Champ {
  /** réponse attendue : nombre, ou texte pour une liste déroulante */
  a: number | string;
  /** liste déroulante */
  opts?: string[];
  /** largeur de la case, en caractères */
  w?: number;
  /** tolérance absolue acceptée pour cette case */
  tol?: number;
}

interface Base {
  q: string;
  expl: string;
  fig?: string;
  hint?: string;
  /** phrase ou calcul à terminer, affiché sous la question d'un QCM */
  phrase?: string;
  unit?: string;
  pre?: string;
  /** nombre de décimales demandé (message « vérifier l'arrondi ») */
  round?: number;
  /** tolérance absolue (exerciseur, DM) */
  tol?: number;
  /** accepter un pourcentage pour une proportion (25 % = 0,25) */
  pct?: boolean;
  /** données à charger dans le tableur intégré (lignes de cellules) */
  feuille?: (string | number)[][];
  /** figure à manipuler affichée au-dessus de la réponse (tableau de mesures) */
  manip?: Manip;
}

/** Figure à manipuler : des curseurs règlent le dessin. */
export interface Manip {
  /** hauteur du dessin (largeur 340) */
  h: number;
  /** curseurs : nom, minimum, maximum, pas, départ, unité */
  s: {
    nom: string; min: number; max: number; pas: number; depart: number; unite?: string;
    /** geste : libellés des boutons à la place du curseur, et grands pas éventuels */
    g?: { moins: string; plus: string; pas?: number[] };
  }[];
  d: (...v: number[]) => string;
  /** lecture affichée sous le dessin */
  b?: (...v: number[]) => string;
  /** figure où l'on agit en touchant les objets */
  objets?: boolean;
}
/** Régler une figure jusqu'à la position demandée. */
export interface QManip extends Base {
  kind: 'manip';
  m: Manip;
  ok: (...v: number[]) => boolean;
  /** une position qui convient */
  a: number[];
  /** indication après un essai faux */
  non: string;
}

export interface QNum extends Base { kind: 'num'; a: number }
export interface QQcm extends Base { kind: 'qcm'; a: string; choices: string[] }
export interface QMulti extends Base { kind: 'multi'; body: string; fields: Champ[]; swap?: [number, number][] }
export interface QMatch extends Base { kind: 'match'; pairs: [string, string][]; right: string[] }
export interface QPlace extends Base { kind: 'place'; fig: string; geo: Geo; a: [number, number] }
export interface QFrac extends Base { kind: 'frac'; a: [number, number]; any?: boolean }
export interface QOrder extends Base { kind: 'order'; a: string[]; choices: string[] }
export interface QCheck extends Base { kind: 'check'; a: string[]; choices: string[] }

/** Arbre pondéré interactif (Terminale uniquement) : les branches marquées `null` sont à compléter. */
export interface ArbreSpec {
  /** événements du premier niveau, puis du second (4 noms) */
  n1: [string, string];
  n2: [string, string, string, string];
  /** probabilités affichées (texte) ou `null` pour une case à compléter */
  p1: [string | null, string | null];
  p2: [string | null, string | null, string | null, string | null];
  /** chemins (0 à 3) à colorer */
  g?: number[];
  /** textes au bout des chemins */
  fin?: (string | null)[];
}
export interface QArbre extends Base {
  kind: 'arbre';
  arbre: ArbreSpec;
  /** réponses attendues des cases, dans l'ordre : p1, p2, puis fin */
  fields: Champ[];
}

export type Question = QNum | QQcm | QMulti | QMatch | QPlace | QFrac | QOrder | QCheck | QArbre | QManip;
export type Extra = Partial<Omit<Base, 'q' | 'expl'>> & Record<string, unknown>;

export const qcm = (q: string, good: string, bad: string[], expl: string, extra: Extra = {}): QQcm => ({
  q,
  kind: 'qcm',
  a: good,
  choices: shuffle([good, ...bad.filter((b, i, t) => b !== good && t.indexOf(b) === i)].slice(0, 4)),
  expl,
  ...extra
});

/** 0,00009999999999999999 devient 0,0001 */
const net = <T,>(a: T): T => (typeof a === 'number' && Number.isFinite(a) ? (+a.toPrecision(12) as T) : a);
export const num = (q: string, a: number, expl: string, extra: Extra = {}): QNum => ({ q, kind: 'num', a: net(a), expl, ...extra });

/** Fonction de case passée aux textes à compléter : f(réponse), f.s(réponse, choix), f.fr(n, d). */
export interface FieldFn {
  (a: number | string, o?: Partial<Champ>): string;
  s: (a: string, opts: string[], keep?: boolean | number) => string;
  fr: (n: number, d: number) => string;
}

export function multi(q: string, body: (f: FieldFn) => string, expl: string, extra: Extra = {}): QMulti {
  const fields: Champ[] = [];
  const f = ((a: number | string, o: Partial<Champ> = {}) => {
    fields.push({ a: net(a), ...o });
    return `<span data-f="${fields.length - 1}"></span>`;
  }) as FieldFn;
  f.s = (a, opts, keep) => f(a, { opts: keep ? opts : shuffle(opts) });
  f.fr = (n, d) => `<span class="frc"><span>${f(n, { w: 3 })}</span><span>${f(d, { w: 3 })}</span></span>`;
  const html = body(f);
  return { q, kind: 'multi', body: html, fields, expl, ...extra };
}

export const match = (q: string, pairs: [string, string][], expl: string, extra: Extra = {}): QMatch => ({
  q,
  kind: 'match',
  pairs,
  right: shuffle(pairs.map((p) => p[1])),
  expl,
  ...extra
});

export const place = (q: string, fig: { html: string; geo: Geo }, a: [number, number], expl: string, extra: Extra = {}): QPlace => ({
  q,
  kind: 'place',
  fig: fig.html,
  geo: fig.geo,
  a,
  expl,
  ...extra
});

export const frac = (q: string, n: number, d: number, expl: string, extra: Extra = {}): QFrac => {
  const g = gcd(n, d);
  return { q, kind: 'frac', a: [n / g, d / g], expl, ...extra };
};

export const order = (q: string, items: string[], expl: string, extra: Extra = {}): QOrder => {
  let c = shuffle(items);
  for (let i = 0; i < 9 && c.every((x, k) => x === items[k]); i++) c = shuffle(items);
  return { q, kind: 'order', a: items, choices: c, expl, ...extra };
};

export const arbre = (q: string, spec: ArbreSpec, fields: Champ[], expl: string, extra: Extra = {}): QArbre => ({ q, kind: 'arbre', arbre: spec, fields, expl, ...extra });

/** Nombre de cases d'un arbre (pour vérifier la cohérence spec ↔ réponses). */
export const casesArbre = (s: ArbreSpec): number => [...s.p1, ...s.p2, ...(s.fin || [])].filter((p) => p === null).length;

/** Clé d'identité d'une question (détection des doublons). */
export const cleQuestion = (q: Question): string => {
  const base = q.q + '§' + q.kind;
  switch (q.kind) {
    case 'multi':
      return base + q.body + JSON.stringify(q.fields.map((f) => f.a));
    case 'arbre':
      return base + JSON.stringify(q.arbre) + JSON.stringify(q.fields.map((f) => f.a));
    case 'match':
      return base + JSON.stringify(q.pairs);
    case 'place':
      return base + q.a.join(';');
    case 'frac':
      return base + q.a.join('/');
    case 'num':
    case 'manip':
      return base + q.a;
    default:
      return base + JSON.stringify(q.a);
  }
};

/** Réponse attendue sous forme lisible. */
export const solution = (q: Question): string => {
  switch (q.kind) {
    case 'num':
      return nf(q.a) + (q.unit ? ' ' + q.unit : '');
    case 'qcm':
      return q.a;
    case 'frac':
      return `{${q.a[0]}|${q.a[1]}}`;
    case 'place':
      return q.geo.line ? nf(q.a[0]) : `(${nf(q.a[0])} ; ${nf(q.a[1])})`;
    case 'manip':
      return q.a.map((v, i) => `${q.m.s[i].nom} : ${nf(v)}${q.m.s[i].unite ? ' ' + q.m.s[i].unite : ''}`).join(' ; ');
    case 'order':
      return q.a.join(' ; ');
    case 'check':
      return q.a.join(' ; ');
    case 'match':
      return q.pairs.map((p) => `${p[0]} : ${p[1]}`).join(' ; ');
    case 'multi':
    case 'arbre':
      return q.fields.map((f) => (typeof f.a === 'number' ? nf(f.a) : f.a)).join(' ; ');
  }
};
