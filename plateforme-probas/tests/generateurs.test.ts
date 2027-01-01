import { describe, it, expect } from 'vitest';
import { TOUT } from '../src/content';
import { FILIERES } from '../src/data/filieres';
import { GENERATEURS, contexteDe } from '../src/exerciseur/generateurs';
import { competencesSequence, tirerExercice } from '../src/exerciseur/moteur';
import { juger, bonneReponse, lireNombre } from '../src/engine/answer';
import { avecGraine } from '../src/engine/random';
import { INTERDITS, TUTOIEMENT, texte } from './controles';

describe('générateurs de l’exerciseur', () => {
  it('tirages exacts sur toutes les filières et difficultés', () => {
    for (const g of GENERATEURS)
      for (const f of FILIERES)
        for (const lv of [1, 2, 3])
          for (let t = 0; t < 25; t++) {
            const q = avecGraine(`${g.id}:${f.id}:${lv}:${t}`, () => g.gen(lv, contexteDe(f.id)));
            expect(juger(q, bonneReponse(q)).ok, `${g.id} ${q.q}`).toBe(true);
            if (q.kind === 'num' && /probabilit/i.test(q.q) && !/nombre|effectif/i.test(q.q) && !q.unit && !q.pct) {
              expect(q.a).toBeGreaterThanOrEqual(0);
              expect(q.a).toBeLessThanOrEqual(1);
            }
            if (g.niveau !== 'Tle') expect(q.kind).not.toBe('arbre');
            const v = texte([q.q, (q as { body?: string }).body, q.fig]);
            expect(v).not.toMatch(INTERDITS);
            expect(v).not.toMatch(TUTOIEMENT);
          }
  });
  it('probabilités des arbres dans [0 ; 1] et branches de somme 1', () => {
    for (const g of GENERATEURS.filter((x) => x.niveau === 'Tle'))
      for (let t = 0; t < 60; t++) {
        const q = avecGraine(`arb${g.id}${t}`, () => g.gen(1 + (t % 3), contexteDe('commun')));
        if (q.kind !== 'arbre') continue;
        const s = q.arbre;
        const val = (p: string | null) => (p === null ? NaN : lireNombre(p));
        for (const p of [...s.p1, ...s.p2].map(val).filter((x) => !Number.isNaN(x))) {
          expect(p).toBeGreaterThanOrEqual(0);
          expect(p).toBeLessThanOrEqual(1);
        }
        const [a, b] = s.p1.map(val);
        if (!Number.isNaN(a) && !Number.isNaN(b)) expect(a + b).toBeCloseTo(1, 9);
        for (const k of [0, 2]) {
          const [c, d] = [val(s.p2[k]), val(s.p2[k + 1])];
          if (!Number.isNaN(c) && !Number.isNaN(d)) expect(c + d).toBeCloseTo(1, 9);
        }
      }
  });
  it('jamais deux exercices identiques d’affilée', () => {
    for (const s of TOUT)
      for (const c of competencesSequence(s.id))
        for (const lv of [1, 2, 3]) {
          let prec: string | undefined;
          for (let r = 0; r < 12; r++) {
            const e = tirerExercice(c, lv, 'hotellerie', `x${r}`, r, prec);
            expect(e.cle).not.toBe(prec);
            prec = e.cle;
            if (s.niveau !== 'Tle') expect(e.question.kind).not.toBe('arbre');
          }
        }
  });
});
