/** Contrôles communs à tous les chapitres : chaque fichier sequences-*.test.ts les lance sur un cycle (exécution en parallèle). */
import { describe, it, expect, beforeAll } from 'vitest';
import type { SequenceInfo } from '../src/content';
import { estCollege } from '../src/content';
import { SEQ, EX, F, NIV, SEQX } from '../src/engine/registre';
import { planSerie, genererSerie, MAX_SERIE } from '../src/engine/series';
import { blocsActivite, genererControle, blocsRappel, coursPartie, genererBilan } from '../src/engine/sequence';
import { FILIERES } from '../src/data/filieres';
import { SEANCES } from '../src/content/filieres';
import { LEXIQUE, lettres } from '../src/data/lexique';
import { juger, bonneReponse } from '../src/engine/answer';
import { cleQuestion, type Question } from '../src/engine/questions';
import { avecGraine } from '../src/engine/random';
import { toHtml, visible } from '../src/engine/mathText';
import { verifierEgalites } from './egalites';

/** contextes déjà pris dans les séquences de Dc : interdits */
export const INTERDITS = /(?<!\p{L})(playlists?|coffres?|duels?|festivals?|campings?|spams?|messageries?|jeux? de cartes?|cartes? à jouer)(?!\p{L})/iu;
export const TUTOIEMENT = /(?<!\p{L})(tu|ton|ta|tes|toi)(?!\p{L})/iu;
/** mots de métier interdits au collège (contextes neutres) */
const METIER = /(?<!\p{L})(chaudronn\p{L}*|maintenance industrielle|chiffre d[’']affaires|bac pro|ehpad|aide-soignant\p{L}*)(?!\p{L})/iu;

export const texte = (x: unknown): string => visible(toHtml(typeof x === 'string' ? x : JSON.stringify(x)));
const sansDessin = (h: string) => h.replace(/<svg[^]*?<\/svg>|<pre[^]*?<\/pre>|<div class="py">[^]*?<\/div>/g, ' ');

/** textes d'une question, un par un */
const champs = (q: Question): string[] => {
  const r = q as unknown as { body?: string; choices?: string[]; a?: unknown; hint?: string };
  return [q.q, r.body || '', q.expl, r.hint || '', ...(Array.isArray(r.choices) ? r.choices : []), typeof r.a === 'string' ? r.a : ''].filter((x) => typeof x === 'string' && x);
};
/** toutes les chaînes d'un contenu ; seule la clé « f » (figure) est une fonction sans argument à évaluer */
const chaines = (x: unknown, cle = ''): string[] =>
  typeof x === 'string'
    ? [x]
    : Array.isArray(x)
      ? x.flatMap((y) => chaines(y))
      : typeof x === 'function'
        ? cle === 'f' && !x.length
          ? chaines(x())
          : []
        : x && typeof x === 'object'
          ? Object.entries(x).flatMap(([k, y]) => chaines(y, k))
          : [];

interface Contenu {
  textes: string[];
  /** cours, rappels et situations (sans les réponses proposées) */
  cours: string[];
  questions: Question[];
}
/** Tout le contenu généré d'une séquence (plusieurs tirages, toutes les filières au lycée). */
export function contenu(s: SequenceInfo, tirages = 2): Contenu {
  const d = SEQ[s.cle];
  const textes: string[] = [],
    questions: Question[] = [];
  const voir = (x: unknown) => textes.push(...chaines(x));
  const filieres = estCollege(s.niveau) ? FILIERES.filter((f) => f.id === 'commun') : FILIERES;
  for (let g = 0; g < tirages; g++) {
    if (!s.brevet) genererControle(d, 'c' + g).forEach((c) => questions.push(c.bloc.q));
    d.rappels.forEach((_, k) => voir(blocsRappel(d, k, `r${k}:${g}`)));
    d.parties.forEach((p, k) => {
      const B = blocsActivite(d, k, `a${g}`);
      voir(B.map((b) => ('q' in b ? [] : b)));
      B.forEach((b) => 'q' in b && typeof b.q === 'object' && questions.push(b.q as Question));
      voir(coursPartie(d, k, `co${g}`));
      for (const f of filieres)
        if (f.id !== 'commun') {
          const A = blocsActivite(d, k, `a${g}`, f.id);
          voir(A.map((b) => ('q' in b ? [] : b)));
          A.forEach((b) => 'q' in b && typeof b.q === 'object' && questions.push(b.q as Question));
        }
      for (const f of filieres)
        for (const lv of [1, 2, 3])
          genererSerie(p.x, lv, `s${g}`, f.id).forEach((z) => {
            questions.push(z.question);
            voir([z.intro, z.introFig]);
          });
    });
    for (const id of new Set(Object.values(d.pb || {}).join(' ').split(/\s+/).filter((i) => EX[i]))) {
      const pb = avecGraine(`pb${g}`, () => EX[id].make());
      questions.push(...pb.parts);
      voir(pb.intro);
    }
    if (!estCollege(s.niveau))
      for (const f of filieres) {
        const z = SEANCES[f.id]![s.id];
        voir(avecGraine(`se${g}`, () => z.blocs()));
        const pb = avecGraine(`pf${g}`, () => EX[z.probleme].make());
        questions.push(...pb.parts);
        voir(pb.intro);
      }
  }
  const cours = [...new Set(textes)];
  questions.forEach((q) => textes.push(...champs(q), typeof q.fig === 'string' ? q.fig : ''));
  return { textes: [...new Set(textes)], cours, questions };
}

export function controlerSequences(liste: SequenceInfo[]): void {
  describe.each(liste.map((s) => [`${s.niveau} · ${s.titre}`, s] as const))('%s', (_n, s) => {
    let C: Contenu;
    const d = SEQ[s.cle];
    beforeAll(() => {
      C = contenu(s);
    });

    it('chapitre complet : rappels, trois parties (activité et cours), problèmes, lexique', () => {
      expect(d).toBeTruthy();
      for (let k = 0; k < d.parties.length; k++) {
        expect(blocsActivite(d, k, 'x').filter((b) => 'q' in b).length, `activité ${k + 1}`).toBeGreaterThanOrEqual(6);
        expect(coursPartie(d, k).flatMap((z) => z.encadres).length, `cours ${k + 1}`).toBeGreaterThan(0);
      }
      if (s.brevet) return;
      expect(d.parties).toHaveLength(3);
      expect(d.rappels.length).toBeGreaterThan(0);
      expect(new Set(Object.values(d.pb).join(' ').split(/\s+/).filter((i) => EX[i])).size).toBeGreaterThan(0);
      expect(LEXIQUE[s.lexique].filter((m) => lettres(m.m).length <= 10).length).toBeGreaterThanOrEqual(7);
    });

    if (!estCollege(s.niveau) && !s.brevet)
      it('une situation propre à chaque filière dans chaque section des activités', () => {
        d.parties.forEach((_, k) => {
          const sit = (f: string) => blocsActivite(d, k, 'x', f).filter((b) => 's' in b).map((b) => (b as { s: string }).s);
          const sections = blocsActivite(d, k, 'x').filter((b) => 'h' in b).length;
          const commun = sit('commun'), vus = new Set<string>(commun);
          for (const f of FILIERES.filter((z) => z.id !== 'commun')) {
            const L = sit(f.id);
            expect(L.length, `${f.id}, activité ${k + 1}`).toBe(sections);
            L.forEach((t) => expect(vus.has(t), `${f.id} : ${t}`).toBe(false));
            L.forEach((t) => vus.add(t));
            expect(coursPartie(d, k).flatMap((z) => z.encadres).length).toBe(blocsActivite(d, k, 'x', f.id).filter((b) => 'd' in b && b.d !== 'rap').length);
          }
        });
      });

    it('arbre pondéré réservé à la Terminale', () => {
      const n = C.questions.filter((q) => q.kind === 'arbre').length + C.textes.filter((t) => t.includes('data-arbre="pondere"')).length;
      if (s.id === 'probas-tle') expect(n).toBeGreaterThan(0);
      else if (s.niveau !== 'Tle') {
        expect(n).toBe(0);
        expect(C.textes.filter((t) => /arbres? pondérés?|probabilités? totales?/i.test(t))).toEqual([]);
      }
    });

    it('rédaction : contexte permis, pas de « tu », pas de calculatrice, pas de ÷ ni a/b, pas de vrai ou faux', () => {
      const pb: string[] = [];
      for (const t of C.textes) {
        const v = texte(sansDessin(t));
        for (const [nom, re] of [
          ['contexte', INTERDITS],
          ['calculatrice', /calculatrice/i],
          ['division', /÷/],
          ['valeur', /undefined|NaN|Infinity|\[object/]
        ] as const)
          if (re.test(v)) pb.push(`${nom} : ${v.slice(0, 160)}`);
        if (estCollege(s.niveau) && METIER.test(v)) pb.push(`métier : ${v.slice(0, 160)}`);
        if (s.niveau === '6e' && /(^|[^\d\p{L}\s)²³€%°π.,;:=}\]])\s*−\s?\d|[(=;:]\s*−\s?\d|°C[^.]*(au-dessous|en dessous) de (zéro|0)/u.test(v)) pb.push(`négatif en 6e : ${v.slice(0, 160)}`);
        if (/u~0|[uv]<\/i><sub>0<|u\(0\)|\b[uv]_0\b/.test(t)) pb.push(`terme de rang 0 : ${v.slice(0, 160)}`);
      }
      for (const q of C.questions) {
        const v = texte(sansDessin(q.q));
        if (TUTOIEMENT.test(v)) pb.push(`tu : ${v}`);
        if (/(?<![\d,])\d+\/\d+(?![\d,])/.test(v)) pb.push(`a/b : ${v}`);
        if (/vrai ou faux|oui ou non/i.test(v)) pb.push(`oui/non : ${v}`);
        if (q.kind === 'qcm') {
          const ch = q.choices.map((c) => texte(c).toLowerCase().trim());
          if (ch.length < 3 && ch.every((c) => /^(oui|non|vrai|faux)$/.test(c))) pb.push(`devinable : ${v}`);
        }
      }
      expect([...new Set(pb)].slice(0, 12)).toEqual([]);
    });

    it('exactitude : égalités écrites recalculées, chaque question accepte sa bonne réponse', () => {
      const faux = new Set<string>();
      const voir = (t: string) => verifierEgalites(t).forEach((e) => faux.add(e));
      C.cours.forEach(voir);
      for (const q of C.questions) {
        voir(q.expl);
        // un énoncé qui demande de repérer une erreur contient volontairement une égalité fausse
        if (/erreur|fausse|juste|bonne valeur|écrit|affirmation|calcule|égalité/i.test(q.q)) continue;
        voir(q.q);
        if (q.kind === 'multi' && !q.swap) voir(q.body);
        if (q.kind === 'qcm') voir(q.a);
      }
      for (const q of C.questions) if (q.kind !== 'place' && !juger(q, bonneReponse(q)).ok) faux.add(`refusée : ${q.q.slice(0, 120)}`);
      expect([...faux].slice(0, 12)).toEqual([]);
    });

    it('séries : 20 à 25 questions par niveau, jamais deux questions identiques', () => {
      const filieres = estCollege(s.niveau) ? ['commun'] : FILIERES.map((f) => f.id as string);
      for (const p of d.parties)
        for (const f of filieres)
          for (const lv of [1, 2, 3]) {
            const n = planSerie(p.x, lv, f).length;
            expect(n, `${p.x} ${f} niveau ${lv}`).toBeGreaterThanOrEqual(20);
            expect(n).toBeLessThanOrEqual(MAX_SERIE);
            for (let g = 0; g < 2; g++) {
              const Q = genererSerie(p.x, lv, `u${g}`, f).map((x) => cleQuestion(x.question));
              expect(new Set(Q).size, `${p.x} ${f} niveau ${lv}`).toBe(Q.length);
            }
          }
    });

    it('même graine = même série (reprise)', () => {
      const p = d.parties[0];
      const tirage = () => genererSerie(p.x, 2, 'fixe', 'commerce').map((x) => cleQuestion(x.question));
      expect(tirage()).toEqual(tirage());
    });

    it.skipIf(s.brevet)('contrôle des prérequis : 10 questions ; bilan : 15 questions', () => {
      expect(genererControle(d, 'k')).toHaveLength(10);
      expect(d.seuil).toBe(15);
      const B = genererBilan(d, 'b', F, NIV, (x) => SEQX[x]?.ai);
      expect(B).toHaveLength(15);
      expect(new Set(B.map((b) => cleQuestion(b.question))).size).toBe(15);
    });
  });
}
