/**
 * Exerciseur : entraînement ciblé illimité sur une compétence (acquis d'une série), à 3 difficultés.
 * Réservoir = générateurs paramétriques contextualisés (generateurs.ts) + questions des séries de la séquence
 * rattachées au même acquis. Jamais deux questions identiques d'affilée.
 */
import { avecGraine, hashString } from '../engine/random';
import { cleQuestion, type Question } from '../engine/questions';
import { F, NIV, SEQ, SEQX, type MiniGen } from '../engine/registre';
import { MINI_FILIERE } from '../engine/series';
import { infoSequence, TOUT, type Niveau } from '../content/index';
import { GENERATEURS, contexteDe, type Generateur } from './generateurs';
import type { FiliereId } from '../data/filieres';
import { EXOS_TABLEUR, type ExoTableur } from '../tableur/exercices';

export interface Competence {
  /** « série:acquis », stable */
  id: string;
  sequence: string;
  niveau: Niveau;
  partie: number;
  partieTitre: string;
  serie: string;
  acquis: number;
  titre: string;
}

/** Compétences évaluées d'une séquence (une par acquis de chaque série). */
export function competencesSequence(sequenceId: string): Competence[] {
  const info = infoSequence(sequenceId);
  const seq = info && SEQ[info.cle];
  if (!info || !seq) return [];
  return seq.parties.flatMap((p, k) =>
    (SEQX[p.x]?.ac || []).map((t, a) => ({
      id: `${p.x}:${a}`,
      sequence: info.id,
      niveau: info.niveau,
      partie: k,
      partieTitre: p.t,
      serie: p.x,
      acquis: a,
      titre: t
    }))
  );
}

export const toutesCompetences = (): Competence[] => TOUT.flatMap((s) => competencesSequence(s.id));
let index: Map<string, Competence> | null = null;
/** Une compétence par son identifiant (l'index est établi une fois les contenus chargés). */
export function competence(id: string): Competence | undefined {
  if (!index?.size) index = new Map(toutesCompetences().map((c) => [c.id, c]));
  return index.get(id);
}

export type SourceExo = { t: 'gen'; g: Generateur } | { t: 'serie'; serie: string; i: number } | { t: 'filiere'; id: string; g: MiniGen } | { t: 'tableur'; e: ExoTableur };

/** Réservoir d'une compétence à une difficulté : on prend les niveaux voisins si une difficulté est vide. */
export function reservoir(c: Competence, lv: number, filiere: FiliereId | string = 'commun'): SourceExo[] {
  const gens: SourceExo[] = GENERATEURS.filter((g) => g.serie === c.serie && g.acquis === c.acquis).map((g) => ({ t: 'gen', g }));
  const ai = SEQX[c.serie]?.ai || [];
  const niv = NIV[c.serie] || [];
  const deNiveau = (l: number): SourceExo[] =>
    niv.map((v, i) => (v === l && ai[i] === c.acquis ? ({ t: 'serie', serie: c.serie, i } as SourceExo) : null)).filter((x): x is SourceExo => x !== null);
  let qs = deNiveau(lv);
  for (const d of [1, 2]) {
    if (qs.length) break;
    qs = [...deNiveau(lv - d), ...deNiveau(lv + d)];
  }
  // chapitres sans générateur dédié : première question des exercices de la filière (situation + question)
  const fil: SourceExo[] = gens.length ? [] : (MINI_FILIERE[filiere]?.[c.serie]?.[lv] || []).filter((g) => g[0] === c.acquis).map((g, k) => ({ t: 'filiere', id: `${c.serie}:${lv}:${k}`, g }));
  const tab: SourceExo[] = EXOS_TABLEUR.filter((e) => e.competence === c.id).map((e) => ({ t: 'tableur', e }));
  return [...gens, ...tab, ...fil, ...qs];
}

export interface ExerciceTire {
  question: Question;
  source: string;
  cle: string;
}

const produire = (s: SourceExo, lv: number, filiere: FiliereId | string): Question =>
  s.t === 'gen' ? s.g.gen(lv, contexteDe(filiere)) : s.t === 'tableur' ? s.e.gen(lv, filiere) : s.t === 'serie' ? F[s.serie][s.i]() : isoler(s.g);
/** la situation d'un petit exercice et sa première question, en une seule question */
function isoler(g: MiniGen): Question {
  const e = g[1]();
  return { ...e.q[0].q, q: `${e.i} ${e.q[0].q.q}`, hint: e.q[0].a[0], ...(e.f ? { fig: e.f } : {}) };
}

/**
 * Tire un exercice. `rang` fait tourner les sources (variété des formes) ; la graine rend le tirage
 * reproductible ; `precedente` (clé) n'est jamais reproduite.
 */
export function tirerExercice(c: Competence, lv: number, filiere: FiliereId | string, graine: string | number, rang: number, precedente?: string): ExerciceTire {
  const R_ = reservoir(c, lv, filiere);
  if (!R_.length) throw new Error(`aucun exercice pour la compétence ${c.id}`);
  for (let essai = 0; essai < 40; essai++) {
    const s = R_[(rang + essai) % R_.length];
    const q = avecGraine(`${graine}:${rang}:${essai}`, () => produire(s, lv, filiere));
    const cle = cleQuestion(q);
    if (cle !== precedente) return { question: q, source: s.t === 'gen' ? s.g.id : s.t === 'serie' ? `${s.serie}#${s.i}` : s.t === 'tableur' ? `tableur:${s.e.id}` : `filiere:${s.id}`, cle };
  }
  throw new Error('impossible de tirer un exercice différent du précédent');
}

/** Graine d'une session d'entraînement. */
export const graineExerciseur = (eleve: string, comp: string, lv: number, n: number): number => hashString(`${eleve}|${comp}|${lv}|${n}`);

/* ---------- maîtrise ---------- */
export interface Tentative {
  competence: string;
  ok: boolean;
  /** juste du premier coup */
  premier: boolean;
  lv: number;
  /** horodatage ISO */
  date: string;
  origine: 'exerciseur' | 'serie' | 'dm' | 'bilan' | 'controle';
}

/** Taux de maîtrise : réussite du premier coup sur les 20 dernières tentatives, pondérée par la difficulté. */
export function maitrise(T: Tentative[], comp: string): { taux: number; n: number } {
  const L = T.filter((t) => t.competence === comp)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-20);
  if (!L.length) return { taux: 0, n: 0 };
  const poids = (t: Tentative) => 0.75 + 0.25 * t.lv;
  const tot = L.reduce((s, t) => s + poids(t), 0);
  const ok = L.reduce((s, t) => s + (t.premier ? poids(t) : 0), 0);
  return { taux: ok / tot, n: L.length };
}

export const NIVEAUX_MAITRISE = [
  { min: 0.85, nom: 'Maîtrisé', couleur: '#2B8A3E' },
  { min: 0.6, nom: 'En voie de maîtrise', couleur: '#E67700' },
  { min: 0, nom: 'À travailler', couleur: '#C92A2A' }
];
export const etiquetteMaitrise = (taux: number, n: number) => (n < 3 ? { nom: 'Pas encore évalué', couleur: '#6B7583' } : NIVEAUX_MAITRISE.find((x) => taux >= x.min)!);
