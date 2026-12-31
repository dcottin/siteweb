import { describe, it, expect, beforeAll } from 'vitest';
import { chargerContenus, CATALOGUE } from '../src/content';
import { SEQ, EX } from '../src/engine/registre';
import { planSerie, genererSerie, MAX_SERIE } from '../src/engine/series';
import { blocsActivite, genererControle, blocsRappel, coursPartie, genererBilan } from '../src/engine/sequence';
import { F, NIV, SEQX } from '../src/engine/registre';
import { FILIERES } from '../src/data/filieres';
import { SEANCES } from '../src/content/filieres';
import { GENERATEURS, contexteDe } from '../src/exerciseur/generateurs';
import { competencesSequence, tirerExercice } from '../src/exerciseur/moteur';
import { juger, bonneReponse, lireNombre } from '../src/engine/answer';
import { cleQuestion, type Question } from '../src/engine/questions';
import { avecGraine } from '../src/engine/random';
import { toHtml, visible } from '../src/engine/mathText';

/** contextes déjà pris dans les séquences de Dc : interdits */
const INTERDITS = /(?<!\p{L})(playlists?|coffres?|duels?|festivals?|campings?|spams?|messageries?|jeux? de cartes?|cartes? à jouer)(?!\p{L})/iu;

const TUTOIEMENT = /(?<!\p{L})(tu|ton|ta|tes|toi)(?!\p{L})/iu;

const texte = (x: unknown): string => visible(toHtml(JSON.stringify(x)));

/** Tout le contenu généré d'une séquence (plusieurs tirages, toutes filières). */
function contenu(cle: string, niveau: string, tirages = 6): { textes: string[]; questions: Question[] } {
  const d = SEQ[cle];
  const textes: string[] = [];
  const questions: Question[] = [];
  for (let g = 0; g < tirages; g++) {
    const C = genererControle(d, 'c' + g);
    C.forEach((c) => questions.push(c.bloc.q));
    textes.push(JSON.stringify(C));
    d.rappels.forEach((_, k) => textes.push(JSON.stringify(blocsRappel(d, k, `r${k}:${g}`))));
    d.parties.forEach((p, k) => {
      textes.push(JSON.stringify(blocsActivite(d, k, `a${g}`)));
      textes.push(JSON.stringify(coursPartie(d, k, `co${g}`)));
      for (const f of FILIERES)
        [1, 2, 3].forEach((lv) =>
          genererSerie(p.x, lv, `s${g}`, f.id).forEach((s) => {
            questions.push(s.question);
            textes.push(JSON.stringify([s.question, s.intro, s.introFig]));
          })
        );
    });
    for (const id of Object.values(d.pb || {}).join(' ').split(/\s+/).filter((i) => EX[i])) {
      const pb = avecGraine(`pb${g}`, () => EX[id].make());
      questions.push(...pb.parts);
      textes.push(JSON.stringify(pb));
    }
    for (const f of FILIERES) {
      const s = SEANCES[f.id]?.[niveau as '2de'];
      if (!s) continue;
      textes.push(JSON.stringify(avecGraine(`se${g}`, () => s.blocs())));
      const pb = avecGraine(`pf${g}`, () => EX[s.probleme].make());
      questions.push(...pb.parts);
      textes.push(JSON.stringify(pb));
    }
  }
  return { textes, questions };
}

beforeAll(() => chargerContenus());

describe.each(CATALOGUE.map((s) => [s.niveau, s] as const))('séquence %s', (niveau, s) => {
  let C: ReturnType<typeof contenu>;
  beforeAll(() => {
    C = contenu(s.cle, niveau);
  });

  it('arbre pondéré réservé à la Terminale', () => {
    const arbres = C.questions.filter((q) => q.kind === 'arbre').length;
    const svg = C.textes.filter((t) => t.includes('data-arbre=\\"pondere\\"') || t.includes('data-arbre="pondere"')).length;
    const mots = C.textes.filter((t) => /probabilités? totales?/i.test(t)).length;
    if (niveau === 'Tle') {
      expect(arbres + svg).toBeGreaterThan(0);
    } else {
      expect(arbres).toBe(0);
      expect(svg).toBe(0);
      expect(mots).toBe(0);
    }
  });

  it('aucun contexte déjà utilisé, pas de « tu », pas de calculatrice', () => {
    for (const t of C.textes) {
      const v = texte(t);
      expect(v, v.match(INTERDITS)?.[0]).not.toMatch(INTERDITS);
      expect(v).not.toMatch(/calculatrice/i);
    }
    for (const q of C.questions) {
      const v = texte(q.q);
      expect(v, v).not.toMatch(TUTOIEMENT);
      expect(v).not.toMatch(/÷/);
      expect(v, v).not.toMatch(/\b\d+\/\d+\b/);
      expect(v).not.toMatch(/\b(vrai ou faux|oui ou non)\b/i);
    }
  });

  it('chaque question accepte sa propre bonne réponse', () => {
    for (const q of C.questions) {
      if (q.kind === 'place') continue;
      expect(juger(q, bonneReponse(q)).ok, q.q).toBe(true);
    }
  });

  it('séries : 20 à 25 questions par niveau, jamais deux questions identiques', () => {
    const d = SEQ[s.cle];
    for (const p of d.parties)
      for (const f of FILIERES)
        for (const lv of [1, 2, 3]) {
          const n = planSerie(p.x, lv, f.id).length;
          expect(n).toBeGreaterThanOrEqual(19);
          expect(n).toBeLessThanOrEqual(MAX_SERIE);
          for (let g = 0; g < 5; g++) {
            const Q = genererSerie(p.x, lv, `u${g}`, f.id).map((x) => cleQuestion(x.question));
            expect(new Set(Q).size).toBe(Q.length);
          }
        }
  });

  it('même graine = même série (reprise)', () => {
    const p = SEQ[s.cle].parties[0];
    const a = genererSerie(p.x, 2, 'fixe', 'commerce').map((x) => cleQuestion(x.question));
    const b = genererSerie(p.x, 2, 'fixe', 'commerce').map((x) => cleQuestion(x.question));
    expect(a).toEqual(b);
  });

  it('contrôle des prérequis : 10 questions, bilan : 15 questions', () => {
    const d = SEQ[s.cle];
    expect(genererControle(d, 'k')).toHaveLength(10);
    expect(d.seuil).toBe(15);
    const B = genererBilan(d, 'b', F, NIV, (x) => SEQX[x]?.ai);
    expect(B).toHaveLength(15);
    expect(new Set(B.map((b) => cleQuestion(b.question))).size).toBe(15);
  });
});

describe('générateurs de l’exerciseur', () => {
  it('tirages exacts sur toutes les filières et difficultés', () => {
    for (const g of GENERATEURS)
      for (const f of FILIERES)
        for (const lv of [1, 2, 3])
          for (let t = 0; t < 25; t++) {
            const q = avecGraine(`${g.id}:${f.id}:${lv}:${t}`, () => g.gen(lv, contexteDe(f.id)));
            expect(juger(q, bonneReponse(q)).ok, `${g.id} ${q.q}`).toBe(true);
            if (q.kind === 'num' && /probabilit/i.test(q.q) && !/nombre|effectif/i.test(q.q) && !q.unit && !q.pct) {
              expect(q.a).toBeGreaterThanOrEqual(0);
              expect(q.a).toBeLessThanOrEqual(1);
            }
            if (g.niveau !== 'Tle') expect(q.kind).not.toBe('arbre');
            const v = texte([q.q, (q as { body?: string }).body, q.fig]);
            expect(v).not.toMatch(INTERDITS);
            expect(v).not.toMatch(TUTOIEMENT);
          }
  });
  it('probabilités des arbres dans [0 ; 1] et branches de somme 1', () => {
    for (const g of GENERATEURS.filter((x) => x.niveau === 'Tle'))
      for (let t = 0; t < 60; t++) {
        const q = avecGraine(`arb${g.id}${t}`, () => g.gen(1 + (t % 3), contexteDe('commun')));
        if (q.kind !== 'arbre') continue;
        const s = q.arbre;
        const val = (p: string | null) => (p === null ? NaN : lireNombre(p));
        for (const p of [...s.p1, ...s.p2].map(val).filter((x) => !Number.isNaN(x))) {
          expect(p).toBeGreaterThanOrEqual(0);
          expect(p).toBeLessThanOrEqual(1);
        }
        const [a, b] = s.p1.map(val);
        if (!Number.isNaN(a) && !Number.isNaN(b)) expect(a + b).toBeCloseTo(1, 9);
        for (const k of [0, 2]) {
          const [c, d] = [val(s.p2[k]), val(s.p2[k + 1])];
          if (!Number.isNaN(c) && !Number.isNaN(d)) expect(c + d).toBeCloseTo(1, 9);
        }
      }
  });
  it('jamais deux exercices identiques d’affilée', () => {
    for (const s of CATALOGUE)
      for (const c of competencesSequence(s.id))
        for (const lv of [1, 2, 3]) {
          let prec: string | undefined;
          for (let r = 0; r < 12; r++) {
            const e = tirerExercice(c, lv, 'hotellerie', `x${r}`, r, prec);
            expect(e.cle).not.toBe(prec);
            prec = e.cle;
            if (s.niveau !== 'Tle') expect(e.question.kind).not.toBe('arbre');
          }
        }
  });
});
