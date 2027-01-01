/**
 * Jeux de vocabulaire : mots croisés, mots mêlés, association mot ↔ définition.
 * Portage de jeux.js (Maths en série). Tirages reproductibles par graine (la fiche et son corrigé vont ensemble).
 */
import { alea, avecGraine, pick, shuffle } from '../engine/random';
import { lettres, type Mot } from '../data/lexique';

export interface MotJeu extends Mot {
  /** lettres du mot dans la grille */
  k: string;
}

const versJeu = (L: Mot[]): MotJeu[] => L.map((m) => ({ ...m, k: lettres(m.m) }));

/** n mots dont aucune définition ne donne un autre mot choisi. */
export function motsDe(lex: Mot[], n: number, max = 12): MotJeu[] {
  // certains mots s'excluent entre eux (l'un est dans la définition de l'autre) : on garde le meilleur de plusieurs tirages
  let mieux: MotJeu[] = [];
  for (let e = 0; e < 25 && mieux.length < n; e++) {
    const L = tirageMots(lex, n, max);
    if (L.length > mieux.length) mieux = L;
  }
  return mieux;
}
function tirageMots(lex: Mot[], n: number, max: number): MotJeu[] {
  const out: MotJeu[] = [];
  const mots = (d: string) =>
    d
      .replace(/<[^>]+>/g, ' ')
      .split(/[^A-Za-zÀ-ÿŒœ]+/)
      .map(lettres);
  const dans = (d: string, k: string) => mots(d).some((x) => x.startsWith(k.slice(0, Math.max(4, k.length - 2))) && Math.abs(x.length - k.length) < 3);
  for (const m of shuffle(versJeu(lex))) {
    if (m.k.length > max || m.k.length < 3) continue;
    if (out.some((o) => dans(o.d, m.k) || dans(m.d, o.k))) continue;
    out.push(m);
    if (out.length === n) break;
  }
  return out;
}

/* ---------- mots croisés ---------- */
export interface MotPlace extends MotJeu {
  x: number;
  y: number;
  /** vertical */
  v: boolean;
  /** numéro de la définition */
  n: number;
  cells: string[];
}
export interface Croises {
  pl: MotPlace[];
  w: number;
  h: number;
  /** lettre de chaque case « x,y » */
  let: Record<string, string>;
  /** numéro écrit dans la case de départ « x,y » */
  num: Record<string, number>;
}

export function croises(lex: Mot[], graine: string | number, n = 7, W = 11, H = 12): Croises {
  return avecGraine(graine, () => {
    type Brut = MotJeu & { x: number; y: number; v: boolean };
    let best: { s: number; pl: Brut[]; w: number; h: number } | null = null;
    for (let t = 0; t < 120; t++) {
      const L_ = motsDe(lex, n + 3).sort((a, b) => b.k.length - a.k.length);
      const g = new Map<string, { c: string; h?: 1; v?: 1 }>();
      const at = (x: number, y: number) => g.get(x + ',' + y);
      const pl: Brut[] = [];
      let x0 = 0,
        x1 = 0,
        y0 = 0,
        y1 = 0;
      const essai = (k: string, x: number, y: number, v: boolean): number => {
        const dx = v ? 0 : 1,
          dy = v ? 1 : 0,
          l = k.length;
        let c = 0;
        if (Math.max(x1, x + dx * (l - 1)) - Math.min(x0, x) >= W || Math.max(y1, y + dy * (l - 1)) - Math.min(y0, y) >= H) return -1;
        if (at(x - dx, y - dy) || at(x + dx * l, y + dy * l)) return -1;
        for (let i = 0; i < l; i++) {
          const X = x + dx * i,
            Y = y + dy * i,
            e = at(X, Y);
          if (e) {
            if (e.c !== k[i] || e[v ? 'v' : 'h']) return -1;
            c++;
          } else if (at(X + dy, Y + dx) || at(X - dy, Y - dx)) return -1;
        }
        return c;
      };
      const pose = (m: MotJeu, x: number, y: number, v: boolean) => {
        const dx = v ? 0 : 1,
          dy = v ? 1 : 0;
        [...m.k].forEach((c, i) => {
          const key = x + dx * i + ',' + (y + dy * i);
          const e = g.get(key) || { c };
          e[v ? 'v' : 'h'] = 1;
          g.set(key, e);
        });
        pl.push({ ...m, x, y, v });
        x0 = Math.min(x0, x);
        y0 = Math.min(y0, y);
        x1 = Math.max(x1, x + dx * (m.k.length - 1));
        y1 = Math.max(y1, y + dy * (m.k.length - 1));
      };
      L_.forEach((m, r) => {
        if (pl.length >= n) return;
        if (!r) return pose(m, 0, 0, m.k.length > W || alea() < 0.5);
        let b: { x: number; y: number; v: boolean; s: number } | null = null;
        for (const p of pl)
          for (let i = 0; i < p.k.length; i++)
            for (let j = 0; j < m.k.length; j++)
              if (p.k[i] === m.k[j]) {
                const v = !p.v,
                  x = v ? p.x + i : p.x - j,
                  y = v ? p.y - j : p.y + i,
                  c = essai(m.k, x, y, v),
                  s = c + alea() * 0.8;
                if (c > 0 && (!b || s > b.s)) b = { x, y, v, s };
              }
        if (b) pose(m, b.x, b.y, b.v);
      });
      const s = pl.length * 100 - ((x1 - x0 + 1) * (y1 - y0 + 1)) / 2;
      if (!best || s > best.s) best = { s, pl: pl.map((p) => ({ ...p, x: p.x - x0, y: p.y - y0 })), w: x1 - x0 + 1, h: y1 - y0 + 1 };
      if (best.pl.length === n && t > 40) break;
    }
    const o = best!;
    const num: Record<string, number> = {};
    let k = 0;
    o.pl
      .slice()
      .sort((a, b) => a.y - b.y || a.x - b.x)
      .forEach((p) => {
        const c = p.x + ',' + p.y;
        if (!num[c]) num[c] = ++k;
      });
    const pl: MotPlace[] = o.pl
      .map((p) => ({
        ...p,
        n: num[p.x + ',' + p.y],
        cells: [...p.k].map((_, i) => p.x + (p.v ? 0 : i) + ',' + (p.y + (p.v ? i : 0)))
      }))
      .sort((a, b) => Number(a.v) - Number(b.v) || a.n - b.n);
    const lt: Record<string, string> = {};
    pl.forEach((p) => p.cells.forEach((c, i) => (lt[c] = p.k[i])));
    return { pl, w: o.w, h: o.h, let: lt, num };
  });
}

/* ---------- mots mêlés ---------- */
export interface MotCache extends MotJeu {
  x: number;
  y: number;
  dx: number;
  dy: number;
}
export interface Meles {
  g: string[][];
  pl: MotCache[];
  N: number;
}

export function meles(lex: Mot[], graine: string | number, n = 7, N = 10): Meles {
  return avecGraine(graine, () => {
    for (let t = 0; t < 400; t++) {
      const g: string[][] = Array.from({ length: N }, () => Array(N).fill(''));
      const pl: MotCache[] = [];
      for (const m of motsDe(lex, n, N).sort((a, b) => b.k.length - a.k.length)) {
        for (let e = 0; e < 80; e++) {
          const [dx, dy] = pick([
              [1, 0],
              [0, 1],
              [1, 1]
            ]),
            l = m.k.length,
            x = Math.floor(alea() * (N - dx * (l - 1))),
            y = Math.floor(alea() * (N - dy * (l - 1)));
          if ([...m.k].every((c, i) => !g[y + dy * i][x + dx * i] || g[y + dy * i][x + dx * i] === c)) {
            [...m.k].forEach((c, i) => (g[y + dy * i][x + dx * i] = c));
            pl.push({ ...m, x, y, dx, dy });
            break;
          }
        }
      }
      if (pl.length < n - (t > 240 ? 2 : t > 120 ? 1 : 0)) continue;
      for (const r of g) for (let i = 0; i < N; i++) if (!r[i]) r[i] = pick([...'AEIOURSTLNDMPCBFGHQVZ']);
      return { g, pl: shuffle(pl), N };
    }
    throw new Error('grille de mots mêlés impossible : pas assez de mots courts');
  });
}

/** Cases (« x,y ») d'un mot caché. */
export const casesMot = (m: MotCache): string[] => [...m.k].map((_, i) => `${m.x + m.dx * i},${m.y + m.dy * i}`);

/** Le mot lu entre deux cases alignées (dans un sens ou dans l'autre), ou null. */
export function motEntre(G: Meles, a: [number, number], b: [number, number]): MotCache | null {
  const dx = Math.sign(b[0] - a[0]),
    dy = Math.sign(b[1] - a[1]);
  const lx = Math.abs(b[0] - a[0]),
    ly = Math.abs(b[1] - a[1]);
  if (!(lx === 0 || ly === 0 || lx === ly)) return null;
  const l = Math.max(lx, ly) + 1;
  const lu = Array.from({ length: l }, (_, i) => G.g[a[1] + dy * i][a[0] + dx * i]).join('');
  return G.pl.find((m) => m.k === lu || m.k === [...lu].reverse().join('')) || null;
}

/* ---------- association ---------- */
export interface Association {
  mots: MotJeu[];
  /** définitions mélangées */
  defs: string[];
}
export const association = (lex: Mot[], graine: string | number, n = 6): Association =>
  avecGraine(graine, () => {
    const mots = motsDe(lex, n, 14);
    return { mots, defs: shuffle(mots.map((m) => m.d)) };
  });
