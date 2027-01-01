/** Les trois niveaux d'exercices progressent vraiment, et une classe ne rencontre pas une notion qu'elle n'a pas étudiée. */
import { beforeAll, describe, expect, it } from 'vitest';
import { CATALOGUE, chargerContenus } from '../src/content';
import { COMPOSITION, estReprise, idSerie } from '../src/content/notions/assembler';
import { PETITS } from '../src/content/notions/petits';
import { PARCOURS, type Classe } from '../src/content/notions/parcours';
import { SEQX } from '../src/engine/registre';
import { genererSerie, planSerie } from '../src/engine/series';
import { texte } from './controles';

beforeAll(() => chargerContenus());
const niveau = (s: string, n: number) => COMPOSITION[s].filter((l) => l[0] === String(n)).map((l) => l.split('|').slice(1).join('|'));
const communes = (a: string[], b: string[]) => a.filter((x) => b.includes(x)).length;
const enonces = (x: string, lv: number, g: string) => genererSerie(x, lv, g).flatMap((z) => [texte(z.question), texte(z.intro || '')]).join('\n');

describe('progression des niveaux', () => {
  it('chaque niveau compte 20 à 25 questions', () => {
    for (const s of Object.keys(COMPOSITION)) for (const lv of [1, 2, 3]) { const n = planSerie(s, lv).length; expect(n >= 20 && n <= 25, `${s} niveau ${lv} : ${n}`).toBe(true); }
  });
  it('les niveaux 2 et 3 ont plusieurs petits exercices', () => {
    for (const s of Object.keys(COMPOSITION)) for (const lv of [2, 3]) expect((SEQX[s].mi as Record<number, unknown[]>)[lv].length, `${s} niveau ${lv}`).toBeGreaterThanOrEqual(2);
  });
  it('le niveau 3 reprend peu le niveau 1', () => {
    for (const s of Object.keys(COMPOSITION).filter((z) => !z.startsWith('brevet'))) {
      const c = communes(niveau(s, 3), niveau(s, 1));
      expect(c, `${s} : ${c} questions du niveau 1 au niveau 3`).toBeLessThanOrEqual(4);
    }
  });
  it('chaque notion a au moins deux petits exercices aux niveaux 2 et 3', () => {
    for (const classe of Object.keys(PARCOURS) as Classe[]) for (const ch of PARCOURS[classe]) if (!ch.ecrit) for (const p of ch.parties) for (const id of p.ids) for (const lv of [2, 3]) expect((PETITS[id]?.[lv]?.length || 0) + (PETITS[`${id}@${classe}`]?.[lv]?.length || 0), `${id} niveau ${lv}`).toBeGreaterThanOrEqual(2);
  });
});

describe('notions dans le bon ordre', () => {
  it('pas de cône ni de boule en 5e dans les volumes', () => {
    for (const ch of PARCOURS.cinquieme) ch.parties.forEach((p, k) => { if (p.ids.some((i) => /volum/.test(i))) for (const lv of [1, 2, 3]) for (const g of ['a', 'b']) expect(enonces(idSerie('cinquieme', ch.k, k), lv, g)).not.toMatch(/cône|pyramide|sphère/i); });
  });
  it('les extremums de terminale portent sur le degré 3', () => {
    for (const ch of PARCOURS.terminale) ch.parties.forEach((p, k) => { if (p.ids.includes('extremum')) for (const lv of [2, 3]) expect(genererSerie(idSerie('terminale', ch.k, k), lv, 'a').map((z) => JSON.stringify([z.intro, z.question])).join('')).toMatch(/\^\{3\}|<sup>3/); });
  });
  it('une notion reprise est reconnue dans la classe suivante seulement', () => {
    expect(estReprise('extremum', 'premiere')).toBe(false);
    expect(estReprise('extremum', 'terminale')).toBe(true);
  });
  it('le catalogue est complet', () => expect(CATALOGUE.length).toBeGreaterThan(60));
});
