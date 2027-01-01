/** Explications animées : les repères de couleur sont traduits, jamais affichés tels quels. */
import { describe, it, expect, beforeAll } from 'vitest';
import { inscrireContenus } from '../src/content/tout';
import { FILMS } from '../src/engine/registre';
import { jetons, toHtml, visible } from '../src/engine/mathText';

beforeAll(() => inscrireContenus());
describe('explications animées', () => {
  it('aucun code visible dans les calculs ni les légendes', () => {
    const KO: string[] = [];
    for (const [id, f] of Object.entries(FILMS)) {
      try { f.film(); } catch { KO.push(`${id} : pas d’animation`); continue; }
      for (const e of f.film().s)
        for (const t of [e[0], e[1]]) {
          // un ensemble d'issues s'écrit avec des accolades : {3 ; 7}
          const v = visible(toHtml(jetons(String(t || '')))).replace(/= \{[\d ;]+\}/g, '');
          if (/\[\w+:|<\d|&lt;\d:|\d:.*>|[{}|]|undefined|NaN|class=/.test(v)) KO.push(`${id} : ${t} → ${v}`);
        }
    }
    expect(Object.keys(FILMS).length).toBeGreaterThan(100);
    expect(KO).toEqual([]);
  });
});
