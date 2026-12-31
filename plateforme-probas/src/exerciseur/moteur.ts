/**
 * Exerciseur : entraînement ciblé illimité sur une compétence (acquis d'une série), à 3 difficultés.
 * Réservoir = générateurs paramétriques contextualisés (generateurs.ts) + questions des séries de la séquence
 * rattachées au même acquis. Jamais deux questions identiques d'affilée.
 */
import { avecGraine, hashString } from '../engine/random';
import { cleQuestion, type Question } from '../engine/questions';
import { F, NIV, SEQ, SEQX } from '../engine/registre';
import { CATALOGUE, chargerContenus, type Niveau } from '../content/index';
import { GENERATEURS, contexteDe, type Generateur } from './generateurs';
import type { FiliereId } from '../data/filieres';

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
  chargerContenus();
  const info = CATALOGUE.find((s) => s.id === sequenceId);
  if (!info) return [];
  const seq = SEQ[info.cle];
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

export const toutesCompetences = (): Competence[] => CATALOGUE.flatMap((s) => competencesSequence(s.id));
export const competence = (id: string): Competence | undefined => toutesCompetences().find((c) => c.id === id);

export type SourceExo = { t: 'gen'; g: Generateur } | { t: 'serie'; serie: string; i: number };

/** Réservoir d'une compétence à une difficulté : on prend les niveaux voisins si une difficulté est vide. */
export function reservoir(c: Competence, lv: number): SourceExo[] {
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
  return [...gens, ...qs];
}

export interface ExerciceTire {
  question: Question;
  source: string;
  cle: string;
}

const produire = (s: SourceExo, lv: number, filiere: FiliereId | string): Question =>
  s.t === 'gen' ? s.g.gen(lv, contexteDe(filiere)) : F[s.serie][s.i]();

/**
 * Tire un exercice. `rang` fait tourner les sources (variété des formes) ; la graine rend le tirage
 * reproductible ; `precedente` (clé) n'est jamais reproduite.
 */
export function tirerExercice(c: Competence, lv: number, filiere: FiliereId | string, graine: string | number, rang: number, precedente?: string): ExerciceTire {
  chargerContenus();
  const R_ = reservoir(c, lv);
  if (!R_.length) throw new Error(`aucun exercice pour la compétence ${c.id}`);
  for (let essai = 0; essai < 40; essai++) {
    const s = R_[(rang + essai) % R_.length];
    const q = avecGraine(`${graine}:${rang}:${essai}`, () => produire(s, lv, filiere));
    const cle = cleQuestion(q);
    if (cle !== precedente) return { question: q, source: s.t === 'gen' ? s.g.id : `${s.serie}#${s.i}`, cle };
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
export const etiquetteMaitrise = (taux: number, n: number) => (n < 3 ? { nom: 'Pas assez de réponses', couleur: '#868E96' } : NIVEAUX_MAITRISE.find((x) => taux >= x.min)!);
