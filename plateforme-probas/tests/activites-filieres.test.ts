/** Activités de filière : figures à régler (réponse atteignable, jamais déjà en place, meilleur réglage réel). */
import { describe, it, expect, beforeAll } from 'vitest';
import { inscrireContenus } from '../src/content/tout';
import { ACTIVITES, BUTS, SEQ } from '../src/engine/registre';
import { blocsActivite } from '../src/engine/sequence';
import { estTitre } from '../src/engine/blocks';
import { avecGraine } from '../src/engine/random';
import type { QManip } from '../src/engine/questions';
import { visible, toHtml } from '../src/engine/mathText';

beforeAll(() => inscrireContenus());
const pour = (voir: (cle: string, b: ReturnType<(typeof ACTIVITES)[string][string]['b']>) => void) => {
  for (const [f, A] of Object.entries(ACTIVITES)) for (const [cle, z] of Object.entries(A)) for (const g of ['a', 'b']) voir(`${f} ${cle}`, avecGraine(g, z.b));
};
const valeurs = (c: QManip['m']['s'][number]) => Array.from({ length: Math.round((c.max - c.min) / c.pas) + 1 }, (_, k) => +(c.min + k * c.pas).toFixed(6));

describe('activités de filière', () => {
  it('cinq filières, les mêmes sections', () => {
    const L = Object.values(ACTIVITES).map((a) => Object.keys(a).sort().join());
    expect(L).toHaveLength(5);
    expect(new Set(L).size).toBe(1);
  });
  it('figure à régler : départ faux, réponse atteignable, dessin valide', () => {
    const pb: string[] = [];
    pour((cle, B) =>
      B.forEach((b) => {
        if (!('q' in b) || b.q.kind !== 'manip') return;
        const q = b.q, d = q.m.s.map((c) => c.depart);
        if (q.ok(...d)) pb.push(`${cle} : déjà en place`);
        if (!q.ok(...q.a)) pb.push(`${cle} : réponse inatteignable`);
        for (const x of valeurs(q.m.s[0])) for (const y of q.m.s[1] ? [q.m.s[1].min, q.m.s[1].depart, q.m.s[1].max] : [0]) {
          const t = q.m.d(x, y) + (q.m.b?.(x, y) || '');
          if (/NaN|undefined|Infinity/.test(t)) pb.push(`${cle} : dessin ${x} ${y}`);
        }
      })
    );
    expect(pb).toEqual([]);
  });
  it('le réglage attendu donne bien le plus petit écart', () => {
    const pb: string[] = [];
    pour((cle, B) =>
      B.forEach((b) => {
        if (!('q' in b) || b.q.kind !== 'manip' || !/plus petit|au plus près des points/.test(b.q.q)) return;
        const q = b.q, m = q.m.b;
        if (!m) return;
        if (!/total/.test(m(q.a[0]))) return;
        const e = (x: number) => +visible(toHtml(m(x))).match(/total\s*:\s*([\d\s\u202f\u00a0]+(?:,\d+)?)/)![1].replace(/[\s\u202f\u00a0]/g, '').replace(',', '.');
        if (valeurs(q.m.s[0]).some((x) => e(x) < e(q.a[0]))) pb.push(cle);
      })
    );
    expect(pb).toEqual([]);
  });
  it('pas deux questions identiques dans une même découverte', () => {
    pour((cle, B) => {
      const Q = B.flatMap((b) => ('q' in b ? [b.q.q] : []));
      expect(new Set(Q).size, cle).toBe(Q.length);
      expect(Q.length, cle).toBeGreaterThanOrEqual(2);
    });
  });
  it('un schéma, un tableau ou un arbre pour chaque situation, jamais une vignette', () => {
    const sans: string[] = [];
    pour((cle, B) => {
      const f = (B[0] as unknown as { f?: () => string }).f?.() || '';
      if (!/<svg|<table/.test(f) || f.includes('vignette')) sans.push(cle);
    });
    expect(sans).toEqual([]);
  });
  it('chaque section de chaque chapitre annonce ce que l’on cherche, puis ce que l’on a trouvé', () => {
    const sans: string[] = [];
    for (const [cle, seq] of Object.entries(SEQ))
      seq.parties.forEach((_, k) => {
        const B = blocsActivite(seq, k, 'a') as { but?: string; bilan?: string; titre?: string }[];
        const buts = B.filter((b) => b.but).length, bilans = B.filter((b) => b.bilan).length, n = B.filter((b) => 'b' in b || estTitre(b as never)).length;
        if (!buts || buts !== bilans || buts !== B.filter((b) => estTitre(b as never)).length) sans.push(`${cle} ${k} : ${buts} ${bilans} ${n}`);
      });
    expect(sans).toEqual([]);
    for (const [cle, t] of Object.entries(BUTS)) expect(t.join(' '), cle).not.toMatch(/\b(tu|ton|tes)\b|calculatrice|÷/i);
  });
});
