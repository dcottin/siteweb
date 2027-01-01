/** Figures géométriques du tronc commun reprises telles quelles dans une activité de filière, avec d'autres consignes. */
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { BlocQuestion } from '../../engine/blocks';
import { rnd } from '../../engine/format';
import { manipuler } from '../notions/assembler';
import { ACT } from '../maths/index';

interface Options {
  c?: string;
  oui?: string;
  non?: string;
  /** remplacements dans les textes affichés sous la figure et dans la figure */
  mots?: [RegExp, string | ((m: string) => string)][];
}
export function origine(id: string, o: Options): BlocQuestion {
  const m = ACT[id].m;
  const change = (s: string): string => (o.mots || []).reduce((t, [a, b]) => t.replace(a, b as string), s);
  void rnd;
  return manipuler({
    ...m,
    c: o.c ?? change(m.c),
    oui: o.oui ?? change(m.oui),
    non: o.non ?? change(m.non),
    s: m.s.map((z: any) => [change(z[0]), ...z.slice(1)]),
    d: (...v: number[]) => change(m.d(...v)),
    b: m.b && ((...v: number[]) => change(m.b(...v)))
  });
}
