/** Rédaction des encadrés du cours : hypothèses, méthode, exemple avec énoncé et conclusion, figures de géométrie. */
import { describe, it, expect } from 'vitest';
import { C as COURS } from '../src/content/maths/index';
import { REDACTIONS } from '../src/content/notions/cours-rigoureux';
import { EXEMPLES_NOTIONS } from '../src/content/filieres/exemples-notions';
import { PARCOURS } from '../src/content/notions/parcours';
import { TUTOIEMENT, INTERDITS, texte } from './controles';
import { verifierEgalites } from './egalites';

const IDS = [...new Set(PARCOURS_IDS())];
function PARCOURS_IDS(): string[] {
  return Object.values(PARCOURS).flat().filter((c) => !c.ecrit).flatMap((c) => c.parties.flatMap((p) => p.ids));
}
const THEOREMES = ['pythagore', 'b_pyth', 'l_pythrec', 'b_thales', 'thales_pap', 'c_threc'];
const FIL = ['industrie', 'commerce', 'gestion', 'hotellerie', 'sanitaire'] as const;
/** une dernière ligne conclut : une phrase, ou une égalité complète */
const conclut = (l: string) => /[.!]$/.test(l.trim()) || /[=≈<>≤≥]|&[lg]t;/.test(l);

describe('rédaction du cours', () => {
  it('chaque notion a deux titres différents, une méthode et un exemple avec énoncé', () => {
    for (const id of IDS) {
      const z = REDACTIONS[id], c = COURS[id];
      expect(z, id).toBeTruthy();
      expect(z.t[0], id).not.toBe(z.t[1]);
      expect(c.m.length, `${id} : méthode`).toBeGreaterThan(1);
      expect(c.ex.length, `${id} : exemple`).toBeGreaterThan(2);
      expect(c.ex[0].trim(), `${id} : énoncé`).toMatch(/[.?]$/);
      expect(conclut(c.ex[c.ex.length - 1]), `${id} : ${c.ex[c.ex.length - 1]}`).toBe(true);
    }
  });
  it('un théorème a ses hypothèses, sa conclusion, une figure, et il est cité dans l’exemple', () => {
    for (const id of THEOREMES.filter((i) => REDACTIONS[i])) {
      const z = REDACTIONS[id], r = COURS[id].r.join(' ');
      expect(r, id).toMatch(/\bsi\b[^]*\balors\b/i);
      expect(z.fr && z.fx, id).toBeTruthy();
      expect(COURS[id].ex.join(' '), id).toMatch(/D’après (le|la)/);
    }
  });
  it('les exemples des filières sont justes, rédigés et conclus', () => {
    const faux: string[] = [];
    for (const [id, g] of Object.entries(EXEMPLES_NOTIONS))
      for (const f of FIL) {
        const L = g(f), t = texte(L.join(' '));
        if (!/[.?]$/.test(L[0].trim()) || !conclut(L[L.length - 1])) faux.push(`${id} ${f} : ${L[L.length - 1]}`);
        if (TUTOIEMENT.test(t) || INTERDITS.test(t) || /undefined|NaN|§/.test(t)) faux.push(`${id} ${f} : ${t}`);
        for (const l of L) for (const e of verifierEgalites(l)) faux.push(`${id} ${f} : ${JSON.stringify(e)}`);
      }
    expect(faux).toEqual([]);
  });
});
