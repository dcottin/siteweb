/** Petits exercices à plusieurs questions, par notion et par niveau : PETITS[notion][niveau] = [générateur…]. */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { nf } from '../../engine/format';
import { C as CHOIX, type BlocQuestion } from '../../engine/blocks';
import type { MiniExo, MiniGen } from '../../engine/registre';

export const PETITS: Record<string, Record<number, MiniGen[]>> = {};

/** milliers séparés, hors balises et programmes */
const mil = (h: string): string =>
  String(h)
    .split(/(<pre[^]*?<\/pre>|<svg[^]*?<\/svg>|<[^>]*>)/)
    .map((z, k) => (k % 2 ? z : z.replace(/(^|[^\d,.#&])(\d{4,})(?![\d;])/g, (_m, a: string, n: string) => a + nf(+n))))
    .join('');
const milQ = (b: BlocQuestion): BlocQuestion => {
  const q = { ...b.q } as any;
  ['q', 'expl', 'body'].forEach((k) => {
    if (typeof q[k] === 'string') q[k] = mil(q[k]);
  });
  if (q.choices) {
    q.a = Array.isArray(q.a) ? q.a.map(mil) : mil(q.a);
    q.choices = q.choices.map(mil);
  }
  return { ...b, q };
};

/** MN(notion, niveau 1, niveau 2, niveau 3) : () => [énoncé ou [énoncé, figure], question, question…] */
export const MN = (id: string, ...g: (() => any[])[]): void => {
  PETITS[id] = Object.fromEntries(
    g.map((z, k) => [
      k + 1,
      [
        [
          0,
          (): MiniExo => {
            const [e, ...q] = z();
            return Array.isArray(e) ? { i: mil(e[0]), f: e[1], q: q.map(milQ) } : { i: mil(e), q: q.map(milQ) };
          }
        ] as MiniGen
      ]
    ])
  );
};

/** Un petit exercice de plus pour une notion et un niveau. */
export const MN1 = (id: string, lv: number, z: () => any[]): void => {
  const L = ((PETITS[id] ||= {})[lv] ||= []);
  L.push([
    0,
    (): MiniExo => {
      const [e, ...q] = z();
      return Array.isArray(e) ? { i: mil(e[0]), f: e[1], q: q.map(milQ) } : { i: mil(e), q: q.map(milQ) };
    }
  ] as MiniGen);
};

/** QCM des petits exercices : les propositions peuvent être des nombres. */
export const C = (q: any, bon: any, faux: any[], e: any, a?: any, x?: any): BlocQuestion =>
  CHOIX(q, typeof bon === 'number' ? nf(bon) : bon, faux.map((z) => (typeof z === 'number' ? nf(z) : z)), e, a, x);
