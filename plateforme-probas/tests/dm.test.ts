import { describe, it, expect } from 'vitest';
import { sujetDm, graineDm, nouvelleCopie, repondre, recalculer, rendre, noter, statutSuivi, corrigeVisible, exportPronote, essaisRestants, questionOuverte, cleItem, type Devoir } from '../src/dm/devoirs';
import { bonneReponse } from '../src/engine/answer';
import { cleQuestion } from '../src/engine/questions';
import { hashString } from '../src/engine/random';
import { competencesSequence } from '../src/exerciseur/moteur';
import { exercicesPartie, problemesSequence } from '../src/dm/exercices';
import { CATALOGUE, TOUT, defSequence } from '../src/content/index';
import { FILIERES } from '../src/data/filieres';
import { EXOS_TABLEUR } from '../src/tableur/exercices';

const comp = competencesSequence('probas-1re');
const base = (individualise: boolean): Devoir => ({
  id: 'dm-test',
  enseignantId: 'p',
  titre: 'DM',
  consignes: '',
  items: [
    { type: 'competence', competence: comp[0].id, lv: 1, points: 4 },
    { type: 'competence', competence: comp[comp.length - 1].id, lv: 2, points: 6 },
    { type: 'tableur', exo: EXOS_TABLEUR[2].id, lv: 1, points: 5 },
    { type: 'competence', competence: comp[2].id, lv: 3, points: 5 }
  ],
  individualise,
  essais: 2,
  corrige: 'apres-rendu',
  ouverture: '2027-01-05T08:00:00.000Z',
  limite: '2027-01-12T18:00:00.000Z',
  classes: ['c'],
  creeLe: '2027-01-01T00:00:00.000Z'
});
const empreinte = (dm: Devoir, e: string) => sujetDm(dm, e, 'commerce').map((q) => cleQuestion(q.question)).join('|');

describe('graine des DM', () => {
  it('seed = hash(dm_id + student_id)', () => {
    expect(graineDm(base(true), 'eleve-1')).toBe(hashString('dm-test' + 'eleve-1'));
    expect(graineDm(base(false), 'eleve-1')).toBe(graineDm(base(false), 'eleve-2'));
  });
  it('sujet déterministe : même élève = même sujet, pour l’élève comme pour le professeur', () => {
    const dm = base(true);
    expect(empreinte(dm, 'eleve-1')).toBe(empreinte(dm, 'eleve-1'));
  });
  it('sujets individualisés différents, mêmes compétences', () => {
    const dm = base(true);
    const E = Array.from({ length: 12 }, (_, i) => `eleve-${i}`);
    const S = new Set(E.map((e) => empreinte(dm, e)));
    expect(S.size).toBeGreaterThanOrEqual(11);
    for (const e of E) expect(sujetDm(dm, e, 'commerce').map((q) => q.item)).toEqual(dm.items);
  });
  it('sujet commun si l’option est désactivée', () => {
    const dm = base(false);
    expect(empreinte(dm, 'a')).toBe(empreinte(dm, 'b'));
  });
});

describe('correction et note', () => {
  const dm = base(true);
  const S = sujetDm(dm, 'e', 'commerce');
  const t = '2027-01-06T10:00:00.000Z';

  it('tout juste = 20/20, correction automatique exacte', () => {
    let c = nouvelleCopie(dm, 'e', t);
    S.forEach((q, k) => (c = repondre(dm, S, c, k, bonneReponse(q.question), t).copie));
    const r = noter(dm, c);
    expect(r.total).toBe(20);
    expect(r.sur20).toBe(20);
  });
  it('essais limités et note partielle au dixième', () => {
    let c = nouvelleCopie(dm, 'e', t);
    c = repondre(dm, S, c, 0, bonneReponse(S[0].question), t).copie;
    c = repondre(dm, S, c, 1, 'faux', t).copie;
    c = repondre(dm, S, c, 1, 'faux', t).copie;
    const r3 = repondre(dm, S, c, 1, bonneReponse(S[1].question), t);
    expect(r3.accepte).toBe(false);
    expect(essaisRestants(dm, c, 1)).toBe(0);
    const r = noter(dm, c);
    expect(r.points[0]).toBe(4);
    expect(r.points[1]).toBeLessThan(6);
    expect(r.max).toBe(20);
    expect(Math.round(r.sur20 * 10)).toBe(r.sur20 * 10);
  });
  it('recalculer ignore des verdicts falsifiés', () => {
    let c = nouvelleCopie(dm, 'e', t);
    c = repondre(dm, S, c, 0, 'faux', t).copie;
    const triche = { ...c, reponses: { 0: { ...c.reponses[0], ok: true, part: 1 } } };
    expect(noter(dm, recalculer(dm, S, triche)).total).toBe(0);
  });
  it('note ajustée par le professeur', () => {
    const c = { ...nouvelleCopie(dm, 'e', t), noteFinale: 14.5 };
    expect(noter(dm, c).note).toBe(14.5);
  });
  it('une copie rendue n’accepte plus de réponse', () => {
    const c = rendre(nouvelleCopie(dm, 'e', t), t);
    expect(repondre(dm, S, c, 0, bonneReponse(S[0].question), t).accepte).toBe(false);
  });
});

describe('statuts et corrigé', () => {
  const dm = base(true);
  const avant = '2027-01-06T10:00:00.000Z',
    apres = '2027-01-13T10:00:00.000Z';
  it('Non commencé / En cours / Rendu / En retard', () => {
    const S = sujetDm(dm, 'e', 'commun');
    const c0 = nouvelleCopie(dm, 'e', avant);
    const c1 = repondre(dm, S, c0, 0, '0', avant).copie;
    expect(statutSuivi(dm, undefined, avant)).toBe('non-commence');
    expect(statutSuivi(dm, c0, avant)).toBe('non-commence');
    expect(statutSuivi(dm, c1, avant)).toBe('en-cours');
    expect(statutSuivi(dm, rendre(c1, avant), apres)).toBe('rendu');
    expect(statutSuivi(dm, c1, apres)).toBe('en-retard');
  });
  it('politique du corrigé', () => {
    const c = rendre(nouvelleCopie(dm, 'e', avant), avant);
    expect(corrigeVisible(dm, c, avant)).toBe(true);
    expect(corrigeVisible({ ...dm, corrige: 'apres-date' }, c, avant)).toBe(false);
    expect(corrigeVisible({ ...dm, corrige: 'apres-date' }, c, apres)).toBe(true);
  });
});

describe('export CSV Pronote', () => {
  it('format : BOM, point-virgule, virgule décimale, CRLF, tri par nom, N.Rdu', () => {
    const csv = exportPronote([
      { nom: 'Martin', prenom: 'Zoé', note: 12.25 },
      { nom: 'Ben Ali', prenom: 'Yanis', note: null },
      { nom: 'Dupont', prenom: 'Léa', note: 15, appreciation: 'Bon travail; à poursuivre' }
    ]);
    expect(csv.charCodeAt(0)).toBe(0xfeff);
    const L = csv.slice(1).split('\r\n');
    expect(L[0]).toBe('Nom;Prénom;Note;Appréciation');
    expect(L[1]).toBe('BEN ALI;Yanis;N.Rdu;');
    expect(L[2]).toBe('DUPONT;Léa;15;"Bon travail; à poursuivre"');
    expect(L[3]).toBe('MARTIN;Zoé;12,3;');
    expect(L[4]).toBe('');
    expect(csv).not.toMatch(/[^\r]\n/);
    expect(exportPronote([], false).charCodeAt(0)).not.toBe(0xfeff);
  });
});

describe('exercices des séquences en DM', () => {
  const t = '2027-01-06T10:00:00.000Z';
  const donner = (items: Devoir['items']): Devoir => ({ ...base(true), items });
  it('un niveau entier de chaque séquence se donne en DM, pour chaque filière', () => {
    for (const s of TOUT) {
      const seq = defSequence(s.id)!;
      const k = s.k % seq.parties.length, lv = (s.k % 3) + 1, f = FILIERES[s.k % FILIERES.length].id;
      const { courtes, petits } = exercicesPartie(seq.parties[k].x, lv, 'commun');
      const dm = donner([...courtes, ...petits].flatMap((c) => c.items));
      expect(new Set(dm.items.map(cleItem)).size, s.id).toBe(dm.items.length);
      expect(dm.items.length, s.id).toBeGreaterThanOrEqual(20);
      const S = sujetDm(dm, 'e', f);
      expect(new Set(S.map((q) => cleQuestion(q.question))).size, s.id).toBe(S.length);
      let c = nouvelleCopie(dm, 'e', t);
      S.forEach((q, i) => (c = repondre(dm, S, c, i, bonneReponse(q.question), t).copie));
      expect(noter(dm, recalculer(dm, S, c)).sur20, s.id).toBe(20);
    }
  });
  it('les problèmes se donnent en DM, et celui de la filière suit la classe', () => {
    const P = problemesSequence('probas-1re', 'commerce');
    expect(P.length).toBeGreaterThan(1);
    const dm = donner(P.flatMap((p) => p.items));
    const titres = (f: string) => sujetDm(dm, 'e', f).map((q) => q.titre);
    expect(titres('commerce')).not.toEqual(titres('industrie'));
    for (const s of CATALOGUE) for (const f of FILIERES) {
      const L = problemesSequence(s.id, 'commun').flatMap((p) => p.items);
      if (L.length) expect(sujetDm(donner(L), 'e', f.id)).toHaveLength(L.length);
    }
  });
  it('questions d’un exercice : même situation, ouvertes l’une après l’autre', () => {
    const ex = exercicesPartie(defSequence('probas-1re')!.parties[0].x, 1, 'commerce').petits[0];
    const dm = donner(ex.items), S = sujetDm(dm, 'e', 'commerce');
    expect(new Set(S.map((q) => q.intro)).size).toBe(1);
    const c = nouvelleCopie(dm, 'e', t);
    expect(questionOuverte(dm, S, c, 0)).toBe(true);
    expect(questionOuverte(dm, S, c, 1)).toBe(false);
    expect(repondre(dm, S, c, 1, bonneReponse(S[1].question), t).accepte).toBe(false);
    expect(questionOuverte(dm, S, repondre(dm, S, c, 0, bonneReponse(S[0].question), t).copie, 1)).toBe(true);
  });
});
