import { describe, it, expect } from 'vitest';
import { lireNombre, memeNombre, juger, bonneReponse, TOL_DEFAUT } from '../src/engine/answer';
import { num, qcm, frac, multi, match, order } from '../src/engine/questions';
import { toHtml, visible, cles } from '../src/engine/mathText';
import { soigne } from '../src/components/MathText';
import { nf } from '../src/engine/format';

describe('lecture des nombres', () => {
  it('accepte virgule, point et espaces', () => {
    expect(lireNombre('0,25')).toBe(0.25);
    expect(lireNombre('0.25')).toBe(0.25);
    expect(lireNombre(' 1 250,5 ')).toBe(1250.5);
    expect(lireNombre('−3,5')).toBe(-3.5);
    expect(lireNombre(',5')).toBe(0.5);
  });
  it('lit les fractions', () => {
    expect(lireNombre('1/4')).toBe(0.25);
    expect(lireNombre('3/12')).toBe(0.25);
    expect(lireNombre('(2)/(8)')).toBe(0.25);
    expect(Number.isNaN(lireNombre('1/0'))).toBe(true);
  });
  it('pourcentages seulement si la question les autorise', () => {
    expect(Number.isNaN(lireNombre('25 %'))).toBe(true);
    expect(lireNombre('25 %', { pct: true })).toBe(0.25);
    expect(lireNombre('12,5%', { pct: true })).toBe(0.125);
  });
  it('ignore une unité et refuse le texte', () => {
    expect(lireNombre('12 €')).toBe(12);
    expect(Number.isNaN(lireNombre('abc'))).toBe(true);
    expect(Number.isNaN(lireNombre(''))).toBe(true);
    expect(Number.isNaN(lireNombre('1,2,3'))).toBe(true);
  });
  it('compare avec tolérance', () => {
    expect(memeNombre(0.1 + 0.2, 0.3)).toBe(true);
    expect(memeNombre(0.333, 1 / 3)).toBe(false);
    expect(memeNombre(0.333, 1 / 3, 0.001)).toBe(true);
  });
});

describe('juger', () => {
  it('question numérique : virgule, point, fraction équivalente', () => {
    const q = num('Calculer P(A).', 0.25, '');
    for (const r of ['0,25', '0.25', '1/4', '2/8', '0,250']) expect(juger(q, r).ok).toBe(true);
    expect(juger(q, '0,24').ok).toBe(false);
    expect(juger(q, '25').ok).toBe(false);
  });
  it('pourcentage accepté si pct', () => {
    const q = num('Calculer P(A).', 0.25, '', { pct: true });
    expect(juger(q, '25 %').ok).toBe(true);
    expect(juger(num('x', 0.25, ''), '25 %').ok).toBe(false);
  });
  it('arrondi : la fraction exacte est acceptée pour une valeur arrondie', () => {
    const q = num('Arrondir au centième.', 0.33, '', { round: 2 });
    expect(juger(q, '0,33').ok).toBe(true);
    expect(juger(q, '1/3').ok).toBe(true);
    expect(juger(q, '0,34').ok).toBe(false);
  });
  it('tolérance par défaut et tolérance du professeur', () => {
    const q = num('x', 1 / 3, '');
    expect(juger(q, '0,3333').ok).toBe(true);
    expect(TOL_DEFAUT).toBeLessThan(1e-4);
    expect(juger(q, '0,33').ok).toBe(false);
    expect(juger(q, '0,33', { tolerance: 0.01 }).ok).toBe(true);
  });
  it('QCM, fraction, cases, association, ordre', () => {
    const c = qcm('Choisir.', 'bonne', ['a', 'b', 'c'], '');
    expect(juger(c, 'bonne').ok).toBe(true);
    expect(juger(c, 'a').ok).toBe(false);
    const f = frac('Écrire sous forme de fraction.', 3, 12, '', { any: true });
    expect(juger(f, ['1', '4']).ok).toBe(true);
    const m = multi('Compléter.', (F) => `${F(0.2)} et ${F(0.8)}`, '');
    expect(juger(m, ['0,2', '0,8']).ok).toBe(true);
    const v = juger(m, ['0,2', '0,7']);
    expect(v.ok).toBe(false);
    expect(v.part).toBeCloseTo(0.5);
    const a = match('Relier.', [['A', '1'], ['B', '2']], '');
    expect(juger(a, { A: '1', B: '2' }).ok).toBe(true);
    expect(juger(a, { A: '2', B: '1' }).ok).toBe(false);
    const o = order('Ranger.', ['x', 'y', 'z'], '');
    expect(juger(o, ['x', 'y', 'z']).ok).toBe(true);
    expect(juger(o, ['y', 'x', 'z']).ok).toBe(false);
  });
  it('bonneReponse est toujours jugée juste', () => {
    const L = [num('x', 0.125, ''), qcm('x', 'g', ['a', 'b', 'c'], ''), frac('x', 2, 5, ''), multi('x', (F) => F(3) + F(0.45), ''), match('x', [['u', 'v'], ['w', 't']], ''), order('x', ['1', '2', '3'], '')];
    for (const q of L) expect(juger(q, bonneReponse(q)).ok).toBe(true);
  });
  it('un verdict faux ne contient jamais la réponse', () => {
    const q = num('x', 0.37, '');
    const v = juger(q, '0,3');
    expect(JSON.stringify(v)).not.toContain('0,37');
    expect(JSON.stringify(v)).not.toContain('0.37');
  });
});

describe('typographie et syntaxe courte', () => {
  it('virgule décimale', () => {
    expect(nf(0.25)).toBe('0,25');
    expect(nf(1250)).toMatch(/^1[\s\u202f\u00a0]250$/);
  });
  it('variables, indices, fractions, contraire, mots-clés', () => {
    const h = toHtml('P(¬A) = {1|4} et _x et *probabilité* et u~n');
    expect(h).toContain('frc');
    expect(h).not.toContain('{1|4}');
    expect(h).not.toContain('¬A');
    expect(h).toContain('class="v"');
    expect(h).toContain('<sub');
    expect(visible(h)).not.toContain('*');
    expect(visible(h)).not.toMatch(/\d\/\d/);
    expect(cles(toHtml('une {{issue}}'))).toContain('<b class="cle">issue</b>');
    expect(cles(toHtml('une {{issue}}'), 'trou')).toContain('data-mot="issue"');
  });
  it('signes moins et multiplication', () => {
    expect(visible(toHtml('x = -3'))).toContain('−3');
    expect(toHtml('1 − 0,2 = 0,8')).toMatch(/1\u00a0− 0,2 =\u00a00,8|1 −\u00a00,2/);
  });
  it('une case reste avec ses voisins (pas de case seule sur une ligne)', () => {
    const h = soigne('Compléter : P(A) = <span data-f="0"></span> environ.');
    expect(h).toMatch(/<span class="nw">[^<]+<span data-f="0"><\/span>[^<]+<\/span>/);
  });
});
