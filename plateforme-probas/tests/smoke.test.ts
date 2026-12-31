import { describe, it, expect } from 'vitest';
import { chargerContenus, CATALOGUE } from '../src/content';
import { SEQ, EX } from '../src/engine/registre';
import { planSerie, genererSerie } from '../src/engine/series';
import { blocsActivite, genererControle, blocsRappel } from '../src/engine/sequence';
import { FILIERES } from '../src/data/filieres';
import { SEANCES } from '../src/content/filieres';
import { avecGraine } from '../src/engine/random';

describe('smoke', () => {
  it('charge et génère', () => {
    chargerContenus();
    for (const s of CATALOGUE) {
      const d = SEQ[s.cle];
      expect(d).toBeTruthy();
      genererControle(d, 'x');
      d.rappels.forEach((_, k) => blocsRappel(d, k, 'r' + k));
      d.parties.forEach((p, k) => {
        blocsActivite(d, k, 'g');
        for (const f of FILIERES) {
          const L = [1, 2, 3].map((lv) => planSerie(p.x, lv, f.id).length);
          if (f.id === 'industrie') console.log(s.id, k, L.join('/'));
          for (let g = 0; g < 20; g++) [1, 2, 3].forEach((lv) => genererSerie(p.x, lv, 'a' + g, f.id));
        }
      });
    }
    for (const f of FILIERES) for (const n of ['2de', '1re', 'Tle'] as const) for (let g = 0; g < 30; g++) avecGraine(g, () => { SEANCES[f.id]![n].blocs(); EX[SEANCES[f.id]![n].probleme].make(); });
    console.log('problemes', Object.keys(EX).length);
  });
});
