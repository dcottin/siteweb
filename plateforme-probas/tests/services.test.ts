import { describe, it, expect, beforeEach } from 'vitest';
import { cleOuverte, clesSequence, activationsParDefaut, parents } from '../src/services/activation';
import { DemoService, MOT_DE_PASSE_DEMO } from '../src/services/demo';
import { croises, meles, motEntre, association, motsDe } from '../src/jeux/jeux';
import { LEXIQUE, lettres } from '../src/data/lexique';
import { CATALOGUE } from '../src/content';
import { FILIERES } from '../src/data/filieres';
import { chargerDeclinaisons, SEANCES } from '../src/content/filieres';

class Memoire implements Storage {
  m = new Map<string, string>();
  get length() { return this.m.size; }
  clear() { this.m.clear(); }
  getItem(k: string) { return this.m.get(k) ?? null; }
  key(i: number) { return [...this.m.keys()][i] ?? null; }
  removeItem(k: string) { this.m.delete(k); }
  setItem(k: string, v: string) { this.m.set(k, v); }
}

describe('activation des chapitres', () => {
  it('une clé est ouverte seulement si ses parents le sont', () => {
    expect(parents('act:probas-2de:1')).toEqual(['seq:probas-2de', 'partie:probas-2de:1']);
    const A = Object.fromEntries(clesSequence('probas-2de').map((k) => [k, true]));
    expect(cleOuverte(A, 'act:probas-2de:1')).toBe(true);
    expect(cleOuverte({ ...A, 'partie:probas-2de:1': false }, 'act:probas-2de:1')).toBe(false);
    expect(cleOuverte({ ...A, 'seq:probas-2de': false }, 'exo:probas-2de')).toBe(false);
    expect(cleOuverte({}, 'seq:probas-2de')).toBe(false);
  });
  it('activations par défaut : seulement le niveau de la classe', () => {
    const D = activationsParDefaut('1re');
    expect(D.every((k) => k.includes('probas-1re'))).toBe(true);
    expect(D).toContain('exo:probas-1re');
  });
});

describe('mode démo', () => {
  let s: DemoService;
  beforeEach(() => {
    s = new DemoService(new Memoire());
  });
  it('comptes pré-remplis : professeur et élèves de 2de, 1re et Tle', async () => {
    const p = await s.connexion('prof@demo.fr', MOT_DE_PASSE_DEMO);
    expect(p.role).toBe('teacher');
    const C = await s.classes();
    expect(new Set(C.map((c) => c.niveau))).toEqual(new Set(['2de', '1re', 'Tle']));
    for (const e of ['eleve2de@demo.fr', 'eleve1re@demo.fr', 'eleveTle@demo.fr']) {
      const x = await s.connexion(e, MOT_DE_PASSE_DEMO);
      expect(x.role).toBe('student');
      expect(x.classeId).toBeTruthy();
    }
  });
  it('un élève ne peut pas faire une action de professeur', async () => {
    await s.connexion('eleve2de@demo.fr', MOT_DE_PASSE_DEMO);
    await expect(s.classes()).rejects.toThrow();
    await expect(s.noterCopie('x', 'y', 20, '')).rejects.toThrow();
  });
  it('inscription avec code classe : niveau et filière de la classe', async () => {
    await s.connexion('prof@demo.fr', MOT_DE_PASSE_DEMO);
    const c = await s.creerClasse({ nom: 'TPRO HR', niveau: 'Tle', filiere: 'hotellerie', annee: '2026-2027' });
    await s.deconnexion();
    await expect(s.inscription({ email: 'a@b.fr', motDePasse: '12345678', prenom: 'A', nom: 'B', code: 'ZZZZZZZ' })).rejects.toThrow(/Code classe/);
    const e = await s.inscription({ email: 'nouvel@eleve.fr', motDePasse: '12345678', prenom: 'Nina', nom: 'K.', code: c.code.toLowerCase() });
    expect(e.role).toBe('student');
    expect(e.classeId).toBe(c.id);
    const A = await s.activations(c.id);
    expect(cleOuverte(A, 'seq:probas-tle')).toBe(true);
    expect(cleOuverte(A, 'seq:probas-2de')).toBe(false);
  });
  it('un chapitre désactivé bloque l’enregistrement', async () => {
    await s.connexion('prof@demo.fr', MOT_DE_PASSE_DEMO);
    const c = (await s.classes()).find((x) => x.niveau === '2de')!;
    await s.definirActivations(c.id, ['act:probas-2de:0'], false);
    await s.connexion('eleve2de@demo.fr', MOT_DE_PASSE_DEMO);
    await expect(s.enregistrerProgression('probas-2de:act:0', 'act:probas-2de:0', {})).rejects.toThrow();
    await expect(s.enregistrerProgression('probas-2de:cours:0', 'cours:probas-2de:0', { vu: true })).resolves.toBeUndefined();
  });
  it('régénérer le code et purger une classe (RGPD)', async () => {
    await s.connexion('prof@demo.fr', MOT_DE_PASSE_DEMO);
    const c = (await s.classes())[0];
    const ancien = c.code;
    const code = await s.regenererCode(c.id);
    expect(code).not.toBe(ancien);
    expect(code).toMatch(/^[A-Z2-9]{7}$/);
    expect((await s.eleves(c.id)).length).toBeGreaterThan(0);
    await s.purgerClasse(c.id);
    expect(await s.eleves(c.id)).toHaveLength(0);
    expect((await s.classes()).find((x) => x.id === c.id)?.archivee).toBe(true);
  });
});

describe('jeux de vocabulaire', () => {
  for (const s of CATALOGUE) {
    const lex = LEXIQUE[s.lexique];
    it(`${s.niveau} : au moins 7 mots de 10 lettres ou moins`, () => {
      expect(lex.filter((m) => lettres(m.m).length <= 10).length).toBeGreaterThanOrEqual(7);
      expect(motsDe(lex, 7, 10)).toHaveLength(7);
    });
    it(`${s.niveau} : mots croisés, mots mêlés et association`, () => {
      for (let g = 0; g < 15; g++) {
        const C = croises(lex, g);
        expect(C.pl.length).toBeGreaterThanOrEqual(5);
        for (const m of C.pl) m.cells.forEach((xy, i) => expect(C.let[xy]).toBe(m.k[i]));
        const M = meles(lex, g);
        for (const m of M.pl) {
          const fin: [number, number] = [m.x + m.dx * (m.k.length - 1), m.y + m.dy * (m.k.length - 1)];
          expect(motEntre(M, [m.x, m.y], fin)?.k).toBe(m.k);
        }
        const A = association(lex, g);
        expect(A.mots.length).toBeGreaterThanOrEqual(5);
        expect([...A.defs].sort()).toEqual(A.mots.map((m) => m.d).sort());
      }
    });
  }
});

describe('filières', () => {
  it('chaque filière a une séance et un problème métier par niveau', () => {
    chargerDeclinaisons();
    expect(FILIERES.map((f) => f.id)).toContain('commun');
    for (const f of FILIERES) for (const n of ['2de', '1re', 'Tle'] as const) expect(SEANCES[f.id]?.[n]?.probleme).toBeTruthy();
  });
});
