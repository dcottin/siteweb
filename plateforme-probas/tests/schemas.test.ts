import { beforeAll, describe, expect, it } from 'vitest';
import { inscrireContenus } from '../src/content/tout';
import { PETITS } from '../src/content/notions/petits';
import { PETITS_SCHEMAS, schemaPetit } from '../src/content/notions/schemas-petits';
import { CLES_SERIES, schemaSerie } from '../src/content/notions/schemas-series';
import { CLES_PROBLEMES, schemaProbleme } from '../src/content/notions/schemas-problemes';
import { ACTIVITES, EX, SEQ, SEQX } from '../src/engine/registre';
import { MINI_FILIERE } from '../src/engine/series';
import { avecGraine } from '../src/engine/random';

/** Schémas des situations : chaque énoncé tiré au sort donne un schéma complet, sans valeur manquante. */
beforeAll(() => inscrireContenus());
const GRAINES = Array.from({ length: 25 }, (_, k) => `s${k}`);
const tester = (cle: string, tirer: () => string, schema: (i: string) => string): string[] =>
  GRAINES.flatMap((g) => {
    try {
      const f = schema(avecGraine(g, tirer));
      return /NaN|undefined|Infinity/.test(f) || !f.includes('<svg') ? [`${cle} (${g}) : valeur manquante`] : [];
    } catch (e) {
      return [`${cle} (${g}) : ${e}`];
    }
  });

describe('schémas des situations', () => {
  it('petits exercices', () => {
    const pb = Object.keys(PETITS_SCHEMAS).flatMap((cle) => {
      const [id, lv, k] = cle.split('|'), g = PETITS[id]?.[+lv]?.[+k];
      return g ? tester(cle, () => g[1]().i, (i) => schemaPetit(cle, i)) : [`${cle} : exercice introuvable`];
    });
    expect(pb).toEqual([]);
  });
  it('probabilités et suites', () => {
    const pb = CLES_SERIES.flatMap((cle) => {
      const [x, lv, k] = cle.split('|'), g = SEQX[x]?.mi?.[lv]?.[+k];
      return g ? tester(cle, () => g[1]().i, (i) => schemaSerie(cle, i)) : [`${cle} : exercice introuvable`];
    });
    expect(pb).toEqual([]);
  });
  it('problèmes', () => {
    const pb = CLES_PROBLEMES.flatMap((cle) => {
      const e = EX[cle] || EX[`${cle}_6`];
      return e ? tester(cle, () => e.make().intro, (i) => schemaProbleme(cle, i)) : [`${cle} : problème introuvable`];
    });
    expect(pb).toEqual([]);
  });
  it('petits exercices de métier : un schéma, un tableau ou un programme dans presque tous', () => {
    const sans = new Set<string>(), faux: string[] = [];
    for (const [f, S] of Object.entries(MINI_FILIERE)) for (const [x, N] of Object.entries(S)) for (const [lv, L] of Object.entries(N)) for (const [, g] of L) for (const s of ['a', 'b', 'c']) {
      const z = avecGraine(s, g), t = JSON.stringify(z);
      if (/NaN|undefined/.test(z.f || '')) faux.push(`${f} ${x} ${lv}`);
      if (!/<svg|<table|class=.{0,2}(py|prog)/.test(t)) sans.add(x);
    }
    expect(faux).toEqual([]);
    expect([...sans].sort()).toMatchInlineSnapshot(`
      [
        "1re-k1-p2",
        "1re-k5-p1",
        "1re-k5-p2",
        "2de-k0-p3",
        "tle-k1-p2",
        "tle-k2-p1",
        "tle-k2-p2",
      ]
    `);
  });
  it('un problème qui avait une figure la garde', () => {
    for (const id of ['x_meteo', 'x_trajet', 'x_rampe', 'x_phare']) expect(EX[id].make().fig, id).toContain('<svg');
  });
  it('situations d’activité de chaque filière, sur de nombreux tirages', () => {
    const pb = Object.entries(ACTIVITES).flatMap(([f, A]) => Object.entries(A).flatMap(([cle, a]) => tester(`${f} ${cle}`, () => { const b = a.b()[0] as unknown as { f?: () => string }; return b.f?.() || '<svg'; }, (i) => (i.includes('<table') ? `<svg${i}` : i))));
    expect(pb).toEqual([]);
  });
  it('plus aucune vignette décorative', () => {
    const avec: string[] = [];
    const voir = (cle: string, B: { f?: unknown }[]) => B.forEach((b) => typeof b.f === 'function' && String(b.f()).includes('fig vignette') && avec.push(cle));
    for (const [f, A] of Object.entries(ACTIVITES)) for (const [cle, a] of Object.entries(A)) voir(`${f} ${cle}`, a.b() as never);
    for (const [cle, s] of Object.entries(SEQ)) s.parties.forEach((p) => voir(cle, p.b() as never));
    expect(avec).toEqual([]);
  });
  it('aucun arbre pondéré avant la Terminale dans les schémas', () => {
    for (const x of ['sq2a', 'sq2b', 'sq2c', 'sq1a', 'sq1b', 'sq1c']) for (const L of Object.values(SEQX[x].mi || {})) for (const [, g] of L) expect(g().f || '').not.toMatch(/pondéré/i);
  });
});
