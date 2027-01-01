/**
 * Validation des réponses : virgule ou point, espaces, fractions (1/4 = 0,25), pourcentages,
 * tolérance d'arrondi configurable. Fonctions pures, testées dans tests/answer.test.ts.
 */
import type { Champ, Question } from './questions';
import { nf } from './format';

export interface OptionsLecture {
  /** accepter « 25 % » pour 0,25 */
  pct?: boolean;
}

/** Lit un nombre saisi par un élève. Renvoie NaN si la saisie n'est pas un nombre. */
export function lireNombre(saisie: string, o: OptionsLecture = {}): number {
  let s = String(saisie)
    .trim()
    .replace(/[\s\u202f\u00a0]/g, '')
    .replace(/[−–]/g, '-')
    .replace(/,/g, '.');
  let pourcent = false;
  if (/%$/.test(s)) {
    pourcent = true;
    s = s.slice(0, -1);
  }
  s = s.replace(/(€|°C|°|cm²|cm³|m²|m³|cm|mm|km|kg|g|m|L|h|min|s)$/i, '');
  if (!s) return NaN;
  let v: number;
  const fr = s.match(/^\(?(-?\d+(?:\.\d+)?)\)?\/\(?(-?\d+(?:\.\d+)?)\)?$/);
  if (fr) {
    const b = Number(fr[2]);
    v = b ? Number(fr[1]) / b : NaN;
  } else if (/^-?(\d+\.?\d*|\.\d+)$/.test(s)) v = Number(s);
  else return NaN;
  if (pourcent) return o.pct ? v / 100 : NaN;
  return v;
}

/** Égalité numérique : exacte à 1e-9 près (relatif), ou à la tolérance donnée. */
export const memeNombre = (v: number, a: number, tol = 0): boolean =>
  Number.isFinite(v) && Math.abs(v - a) <= Math.max(tol, 1e-9 * Math.max(1, Math.abs(a)));

export interface Verdict {
  ok: boolean;
  /** indication sans révéler la réponse */
  near?: string;
  /** pour une question à cases : état de chaque case */
  cases?: boolean[];
  /** part juste (0 à 1), pour les barèmes */
  part: number;
}

export type Reponse = string | string[] | number[] | [number, number] | Record<string, string>;

const champJuste = (f: Champ, saisie: string, o: OptionsLecture, tol = 0): boolean =>
  f.opts || typeof f.a === 'string' ? String(saisie) === String(f.a) : memeNombre(lireNombre(saisie, o), f.a as number, f.tol ?? tol);

/** Tolérance par défaut : une valeur exacte arrondie au dix-millième est acceptée (1/3 ≈ 0,3333). */
export const TOL_DEFAUT = 5e-5;

export interface OptionsJuge {
  /** tolérance absolue imposée (réglage du professeur dans un DM) */
  tolerance?: number;
}

/** Juge une réponse. Ne renvoie jamais la valeur attendue. */
export function juger(q: Question, r: Reponse, oj: OptionsJuge = {}): Verdict {
  const o: OptionsLecture = { pct: q.pct };
  const tolQ = Math.max(q.tol ?? 0, oj.tolerance ?? TOL_DEFAUT);
  switch (q.kind) {
    case 'num': {
      const v = lireNombre(String(r), o);
      if (!Number.isFinite(v)) {
        if (/%\s*$/.test(String(r)) && !q.pct) return { ok: false, part: 0, near: 'Écrire la réponse sous forme décimale ou de fraction, sans le signe %.' };
        return { ok: false, part: 0, near: 'Écrire seulement un nombre, par exemple 0,25 ou 1/4.' };
      }
      const fraction = /\d\s*\/\s*\(?-?\d/.test(String(r));
      const ok = memeNombre(v, q.a, tolQ) || (fraction && q.round !== undefined && memeNombre(Math.round(v * 10 ** q.round) / 10 ** q.round, q.a));
      if (ok) return { ok, part: 1 };
      if (q.round !== undefined && Math.abs(v - q.a) <= 0.5 * 10 ** -q.round + 1e-9) return { ok, part: 0, near: 'Presque : vérifier l\u2019arrondi.' };
      if (q.unit === '%' && memeNombre(v * 100, q.a)) return { ok, part: 0, near: 'C\u2019est l\u2019écriture décimale : la réponse est attendue en pourcentage.' };
      if (q.unit !== '%' && memeNombre(v / 100, q.a)) return { ok, part: 0, near: 'Une probabilité est un nombre entre 0 et 1 : convertir le pourcentage.' };
      if (v === -q.a && q.a !== 0) return { ok, part: 0, near: 'Attention au signe.' };
      if (v < 0 || v > 1) {
        if (q.a >= 0 && q.a <= 1 && /P\(|probabilit/i.test(q.q)) return { ok, part: 0, near: 'Une probabilité est toujours comprise entre 0 et 1.' };
      }
      return { ok, part: 0 };
    }
    case 'qcm':
      return { ok: r === q.a, part: r === q.a ? 1 : 0 };
    case 'frac': {
      const [n, d] = (r as string[]).map((x) => lireNombre(x));
      if (!Number.isFinite(n) || !Number.isFinite(d) || !d) return { ok: false, part: 0 };
      const eq = memeNombre(n / d, q.a[0] / q.a[1]);
      const ok = q.any ? eq : n === q.a[0] && d === q.a[1];
      return { ok, part: ok ? 1 : 0, near: !ok && eq ? 'C\u2019est la bonne valeur, mais la fraction peut encore être simplifiée.' : undefined };
    }
    case 'multi':
    case 'arbre': {
      const s = r as string[];
      const exp = q.fields.slice();
      if (q.kind === 'multi')
        (q.swap || []).forEach(([a, b]) => {
          if (!champJuste(exp[a], s[a], o, tolQ) && champJuste(exp[b], s[a], o, tolQ)) [exp[a], exp[b]] = [exp[b], exp[a]];
        });
      const cases = exp.map((f, i) => champJuste(f, s[i] ?? '', o, tolQ));
      const bons = cases.filter(Boolean).length;
      const ok = bons === cases.length;
      return {
        ok,
        cases,
        part: cases.length ? bons / cases.length : 0,
        near: !ok && bons > 0 ? `${bons} case${bons > 1 ? 's' : ''} juste${bons > 1 ? 's' : ''} sur ${cases.length}.` : undefined
      };
    }
    case 'match': {
      const m = r as Record<string, string>;
      const cases = q.pairs.map(([g, d]) => m[g] === d);
      const bons = cases.filter(Boolean).length;
      return { ok: bons === cases.length, cases, part: bons / cases.length };
    }
    case 'place': {
      const [x, y] = r as [number, number];
      if (q.geo.line) {
        const bon = memeNombre(x, q.a[0], q.geo.sx / 4);
        return { ok: bon, part: bon ? 1 : 0 };
      }
      const ok = memeNombre(x, q.a[0], q.geo.sx / 4) && memeNombre(y, q.a[1], q.geo.sy / 4);
      const inverse = !ok && memeNombre(x, q.a[1]) && memeNombre(y, q.a[0]);
      return { ok, part: ok ? 1 : 0, near: inverse ? 'L\u2019abscisse et l\u2019ordonnée sont inversées.' : undefined };
    }
    case 'manip': {
      const ok = q.ok(...(r as number[]));
      return { ok, part: ok ? 1 : 0, near: ok ? undefined : q.non };
    }
    case 'order': {
      const s = r as string[];
      const ok = s.length === q.a.length && s.every((x, i) => x === q.a[i]);
      return { ok, part: ok ? 1 : 0 };
    }
    case 'check': {
      const s = new Set(r as string[]);
      const ok = s.size === q.a.length && q.a.every((x) => s.has(x));
      return { ok, part: ok ? 1 : 0 };
    }
  }
}

/** Écriture française d'une réponse numérique attendue (corrigés). */
export const ecrireReponse = (f: Champ): string => (typeof f.a === 'number' ? nf(f.a) : f.a);

const ecrit = (a: number | string): string => (typeof a === 'number' ? String(a).replace('.', ',') : a);

/** Réponse juste, sous la forme que saisirait un élève (tests, démonstration, corrigés). */
export function bonneReponse(q: Question): Reponse {
  switch (q.kind) {
    case 'num':
      return ecrit(q.a);
    case 'qcm':
      return q.a;
    case 'frac':
      return [String(q.a[0]), String(q.a[1])];
    case 'multi':
    case 'arbre':
      return q.fields.map((f) => ecrit(f.a));
    case 'match':
      return Object.fromEntries(q.pairs);
    case 'place':
      return [q.a[0], q.a[1]];
    case 'manip':
      return q.a.slice();
    case 'order':
    case 'check':
      return q.a.slice();
  }
}
