import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { CATALOGUE, CATALOGUE_BREVET } from '../src/content/index';
import { SEQ } from '../src/engine/registre';
import { ICONES } from '../src/engine/icones';
import { surligne } from '../src/components/MathText';
import { ajuster, repartir } from '../src/pdf/FeuillesA4';
import { choixDocuments, construire, type SourceA4 } from '../src/pdf/documents';

const TOUT = [...CATALOGUE, ...CATALOGUE_BREVET];
const source = (sid: string): SourceA4 => {
  const info = TOUT.find((s) => s.id === sid)!;
  return { sid, info, seq: SEQ[info.cle], filiere: 'commun', tirage: 1 };
};
const html = (s: SourceA4, cle: string, corrige: boolean) => renderToStaticMarkup(<>{construire(s, cle, corrige).E.map((e, i) => <div key={i}>{e.n}</div>)}</>);

describe('mise en pages', () => {
  const dispo = 900;
  it('place chaque élément une fois, dans l’ordre, sans dépasser la page', () => {
    for (let t = 0; t < 200; t++) {
      const h = Array.from({ length: 40 }, (_, i) => 20 + ((i * 37 + t * 53) % 300)), suite = h.map((_, i) => (i + t) % 7 === 0);
      const P = repartir(h, suite, dispo);
      expect(P.flat()).toEqual(h.map((_, i) => i));
      P.forEach((p) => expect(p.reduce((s, i) => s + h[i], 0) + 9 * (p.length - 1)).toBeLessThanOrEqual(dispo));
    }
  });
  it('un titre n’est jamais seul en bas de page', () => {
    expect(repartir([860, 20, 100], [false, true, false], dispo)).toEqual([[0], [1, 2]]);
  });
  it('resserre les espaces pour éviter une dernière page presque vide', () => {
    const h = Array.from({ length: 10 }, () => 85);
    expect(repartir(h, h.map(() => false), dispo)).toHaveLength(2);
    expect(ajuster(h, h.map(() => false), dispo)).toMatchObject({ ecart: 4, pages: { length: 1 } });
  });
});

describe('documents à imprimer', () => {
  it('aucun plan de séquence, et les élèves n’ont que le cours et les mots croisés', () => {
    for (const s of TOUT) {
      const C = choixDocuments(source(s.id), () => true);
      expect(C.some((d) => /plan/i.test(d.t))).toBe(false);
      expect(C.filter((d) => !d.prof).every((d) => /^(cours\d+|mots)$/.test(d.cle)), s.id).toBe(true);
      expect(C.some((d) => d.cle.startsWith('cours')), s.id).toBe(true);
    }
  });
  it('un document fermé à la classe ne peut pas être choisi', () => {
    const C = choixDocuments(source('troisieme-k3'), (e) => e !== 'cours1');
    expect(C.map((d) => d.cle)).not.toContain('cours1');
  });
  it('les réponses ne figurent que dans le corrigé, pour les mêmes questions', () => {
    const s = source('troisieme-k3');
    for (const cle of ['ex0n1', 'act0', 'pre', 'bilan']) {
      const a = html(s, cle, false), b = html(s, cle, true);
      expect(a).not.toMatch(/class="ans/);
      expect(b).toMatch(/class="ans/);
      expect(a.match(/class="nq/g)?.length, cle).toBe(b.match(/class="nq/g)!.length);
    }
  });
});

describe('dessins', () => {
  it('les coordonnées ne gardent ni espace insécable ni signe typographique', () => {
    expect(surligne('<svg viewBox="0 0\u00a0230\u00a0220"><path d="M1 −2"/><text>−3</text></svg>')).toBe('<svg viewBox="0 0 230 220"><path d="M1 -2"/><text>−3</text></svg>');
  });
  it('¬A est surligné sans couper le dessin', () => {
    expect(surligne('<svg><text>P(¬A)</text></svg>')).toBe('<svg><text>P(<tspan text-decoration="overline">A</tspan>)</text></svg>');
  });
  it('tous les tracés des pictogrammes sont complets', () => {
    const N: Record<string, number> = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7 };
    for (const [nom, corps] of Object.entries(ICONES))
      for (const [, d] of corps.matchAll(/ d="([^"]*)"/g))
        for (const [tout, c, suite] of d.matchAll(/([a-z])([^a-z]*)/gi)) {
          if (c.toLowerCase() === 'z') continue;
          const arc = c.toLowerCase() === 'a';
          let n = 0, r = suite;
          while (r.trim()) {
            const m = (arc && [3, 4].includes(n % 7) ? /^[\s,]*[01]/ : /^[\s,]*[-+]?(?:\d+\.?\d*|\.\d+)/).exec(r);
            if (!m) break;
            r = r.slice(m[0].length);
            n++;
          }
          expect([r.trim(), n % N[c.toLowerCase()]], `${nom} ${tout}`).toEqual(['', 0]);
        }
  });
});
