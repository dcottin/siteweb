import { describe, it, expect, afterEach } from 'vitest';
import { INTERDITS, TUTOIEMENT, texte } from './controles';
import { Classeur, convertirSaisie, lireAdresse, nomCellule } from '../src/tableur/moteur';

let c: Classeur;
afterEach(() => c?.detruire());

describe('tableur HyperFormula en français', () => {
  it('fonctions officielles françaises', () => {
    c = new Classeur([
      [1, 2, 'C'],
      [3, 4, 'D'],
      [5, 6, 'C'],
      [7, 8, 'C']
    ]);
    expect(c.calculer('=SOMME(A1:A4)')).toBe(16);
    expect(c.calculer('=MOYENNE(A1:A4)')).toBe(4);
    expect(c.calculer('=NB(A1:C4)')).toBe(8);
    expect(c.calculer('=NB.SI(C1:C4;"C")')).toBe(3);
    expect(c.calculer('=NB.SI(A1:A4;">2")')).toBe(3);
    expect(c.calculer('=SOMME.SI(C1:C4;"C";B1:B4)')).toBe(16);
    expect(c.calculer('=SI(A1>0;"positif";"négatif")')).toBe('positif');
    expect(c.calculer('=PENTE(B1:B4;A1:A4)')).toBeCloseTo(1, 10);
    expect(c.calculer('=ORDONNEE.ORIGINE(B1:B4;A1:A4)')).toBeCloseTo(1, 10);
    expect(c.calculer('=COEFFICIENT.CORRELATION(A1:A4;B1:B4)')).toBeCloseTo(1, 10);
    expect(c.calculer('=PREVISION(10;B1:B4;A1:A4)')).toBeCloseTo(11, 10);
    expect(c.calculer('=PREVISION.LINEAIRE(10;B1:B4;A1:A4)')).toBeCloseTo(11, 10);
    expect(c.calculer('=ARRONDI(2,345;2)')).toBeCloseTo(2.35, 10);
  });

  it('ALEA et ALEA.ENTRE.BORNES restent dans leurs bornes', () => {
    c = new Classeur([[]]);
    for (let r = 0; r < 200; r++) c.saisir(0, r, '=ALEA.ENTRE.BORNES(1;6)');
    c.saisir(1, 0, '=ALEA()');
    const v = c.nombres({ c1: 0, r1: 0, c2: 0, r2: 199 });
    expect(v.every((x) => x !== null && Number.isInteger(x) && x >= 1 && x <= 6)).toBe(true);
    const a = c.valeur(1, 0) as number;
    expect(a >= 0 && a < 1).toBe(true);
  });

  it('FREQUENCE renvoie les effectifs par classe', () => {
    c = new Classeur([[1], [2], [2], [3], [5], [6], [6], [6]]);
    c.remplirPlage(1, 0, [[2], [4]]);
    c.saisir(2, 0, '=FREQUENCE(A1:A8;B1:B2)');
    expect([c.valeur(2, 0), c.valeur(2, 1), c.valeur(2, 2)]).toEqual([3, 1, 4]);
  });

  it('virgule décimale, pourcentages et séparateur ;', () => {
    expect(convertirSaisie('0,25')).toBe(0.25);
    expect(convertirSaisie('12 %')).toBe(0.12);
    expect(convertirSaisie('=A1')).toBe('=A1');
    c = new Classeur([[]]);
    c.saisir(0, 0, '0,5');
    c.saisir(0, 1, '=A1*3');
    expect(c.valeur(0, 1)).toBe(1.5);
    expect(c.affichage(0, 1)).toBe('1,5');
    expect(c.contenu(0, 0)).toBe('0,5');
  });

  it('recopie : références relatives et absolues ($)', () => {
    c = new Classeur([[2], [3], [4], [10]]);
    c.saisir(1, 0, '=A1*$A$4');
    c.recopier({ col: 1, row: 0 }, { c1: 1, r1: 0, c2: 1, r2: 2 });
    expect(c.contenu(1, 1)).toBe('=A2*$A$4');
    expect(c.valeur(1, 2)).toBe(40);
  });

  it('annuler et rétablir (Ctrl+Z, Ctrl+Y)', () => {
    c = new Classeur([[1]]);
    c.saisir(0, 0, '5');
    expect(c.valeur(0, 0)).toBe(5);
    c.annuler();
    expect(c.valeur(0, 0)).toBe(1);
    c.retablir();
    expect(c.valeur(0, 0)).toBe(5);
  });

  it('copier-coller compatible Calc / Excel (texte tabulé)', () => {
    c = new Classeur([[]]);
    c.collerTSV(0, 0, 'Lancer\tRésultat\n1\t0,5\n2\t1,25\n');
    expect(c.valeur(1, 2)).toBe(1.25);
    expect(c.versTSV({ c1: 0, r1: 1, c2: 1, r2: 2 })).toBe('1\t0,5\n2\t1,25');
  });

  it('adresses', () => {
    expect(nomCellule(27, 9)).toBe('AB10');
    expect(lireAdresse('$B$12')).toEqual({ col: 1, row: 11 });
  });
});

import { decalerFormule } from '../src/tableur/moteur';
describe('décalage des références', () => {
  it('relatives, absolues, mixtes, textes et noms de fonctions', () => {
    expect(decalerFormule('=SOMME(A1:B2)*$C$1+C$2+$D3', 1, 2)).toBe('=SOMME(B3:C4)*$C$1+D$2+$D5');
    expect(decalerFormule('=NB.SI(A1:A10;"A1")', 0, 1)).toBe('=NB.SI(A2:A11;"A1")');
    expect(decalerFormule('=LOG10(A1)', 0, 1)).toBe('=LOG10(A2)');
  });
});

describe('exercices tableur', async () => {
  const { EXOS_TABLEUR } = await import('../src/tableur/exercices');
  const { juger, bonneReponse } = await import('../src/engine/answer');
  const { avecGraine } = await import('../src/engine/random');
  it('chaque exercice charge des données et accepte sa bonne réponse', () => {
    for (const e of EXOS_TABLEUR)
      for (const f of ['commun', 'commerce', 'industrie', 'sanitaire'])
        for (const lv of [1, 2, 3]) {
          const q = avecGraine(`${e.id}${f}${lv}`, () => e.gen(lv, f));
          expect(q.feuille?.length).toBeGreaterThanOrEqual(3);
          expect(juger(q, bonneReponse(q)).ok, e.id).toBe(true);
          expect(texte([q.q, q.expl])).not.toMatch(INTERDITS);
          expect(texte(q.q)).not.toMatch(TUTOIEMENT);
        }
  });
  it('les formules du corrigé, saisies dans le tableur, donnent les valeurs annoncées', () => {
    let n = 0;
    for (const e of EXOS_TABLEUR)
      for (const f of ['commun', 'industrie', 'hotellerie'])
        for (const lv of [1, 2, 3]) {
          const q = avecGraine(`f${e.id}${f}${lv}`, () => e.gen(lv, f));
          c = new Classeur(q.feuille!);
          const L = q.expl.split('<br>').map((x) => x.replace(/<[^>]+>/g, ''));
          const poser = L.map((x) => x.match(/^En ([A-Z])(\d+) : (=[^ ]+?)(?:,? (?:recopié|puis recopier).*|\.| \(.*)?$/)).filter((x) => !!x);
          for (const m of poser) {
            const col = m![1].charCodeAt(0) - 65,
              row = Number(m![2]) - 1;
            c.saisir(col, row, m![3].replace(/[\u202f\u00a0]/g, ''));
          }
          for (const m of poser) {
            const col = m![1].charCodeAt(0) - 65,
              row = Number(m![2]) - 1;
            c.recopier({ col, row }, { c1: col, r1: row, c2: col, r2: 44 });
          }
          for (const x of L) {
            const m = x.match(/^(?:[^=]*: )?(=[^ ]+) donne (environ )?([−\d\s\u202f\u00a0,]+?)\.?$/);
            if (!m) continue;
            const attendu = Number(m[3].replace(/[\s\u202f\u00a0]/g, '').replace('−', '-').replace(',', '.'));
            const dec = (m[3].match(/,(\d+)/)?.[1] || '').length;
            const v = c.calculer(m[1]);
            expect(Math.abs(Number(v) - attendu), `${e.id} ${f} ${lv} : ${m[1]} = ${v}, attendu ${attendu}`).toBeLessThanOrEqual(0.5 * 10 ** -dec + 1e-6);
            n++;
          }
          c.detruire();
        }
    expect(n).toBeGreaterThan(80);
  });
  it('tableau d’amortissement : mêmes valeurs par recopie des trois formules', () => {
    const e = EXOS_TABLEUR.find((x) => x.id === 'tT-amortissement')!;
    for (const lv of [1, 2, 3]) {
      const q = avecGraine(`am${lv}`, () => e.gen(lv, 'commerce'));
      if (q.kind !== 'multi') throw new Error('multi attendu');
      c = new Classeur(q.feuille!);
      c.saisir(2, 1, '=B2*$G$1');
      c.saisir(3, 1, '=$G$2-C2');
      c.saisir(1, 2, '=B2-D2');
      for (const [col, row] of [[2, 1], [3, 1], [1, 2]]) c.recopier({ col, row }, { c1: col, r1: row, c2: col, r2: 13 });
      const m = [3, 6, 12][lv - 1];
      [1, 2, 3].forEach((col, i) => expect(Number(c.valeur(col, m))).toBeCloseTo(Number(q.fields[i].a), 1));
      c.detruire();
    }
  });
  it('la réponse attendue est celle que donne le tableur (NB.SI)', () => {
    const e = EXOS_TABLEUR.find((x) => x.id === 't2-simulation')!;
    for (let g = 0; g < 10; g++) {
      const q = avecGraine(`sim${g}`, () => e.gen(2, 'commun'));
      if (q.kind !== 'multi') throw new Error('multi attendu');
      const face = Number(q.body.match(/affiche (\d)/)![1]);
      c = new Classeur(q.feuille!);
      expect(c.calculer(`=NB.SI(B2:B${q.feuille!.length};${face})`)).toBe(q.fields[0].a);
      c.detruire();
    }
  });
});
