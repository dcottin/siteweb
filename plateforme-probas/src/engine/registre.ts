/**
 * Registres des contenus. Les fichiers de contenu s'y inscrivent ; le moteur ne connaît que ces types.
 * Ajouter une séquence = écrire un fichier de contenu qui appelle `SEQ[...] = …` puis l'ajouter à content/index.ts.
 */
import type { Bloc, BlocQuestion } from './blocks';
import type { Question } from './questions';

export interface Rappel {
  t: string;
  an?: string;
  /** encadré de rappel, puis exemples guidés */
  b: () => Bloc[];
}

export interface PartieDef {
  t: string;
  ic: string;
  b: () => Bloc[];
  /** notions travaillées (clés historiques de Maths en série) */
  ids: string[];
  /** série d'exercices de la partie */
  x: string;
  /** numéro du premier exemple - 1 */
  e0: number;
}

export interface SequenceDef {
  rappels: Rappel[];
  /** contrôle des prérequis : pour chaque rappel, plusieurs formes ; deux questions tirées par rappel, 2 points chacune */
  controle: (() => BlocQuestion)[][];
  /** note à dépasser (sur 20) */
  seuil: number;
  /** problèmes rattachés aux notions */
  pb: Record<string, string>;
  parties: PartieDef[];
}

/** Petit exercice à plusieurs questions sur une même situation. */
export interface MiniExo {
  i: string;
  q: BlocQuestion[];
  f?: string;
}
export type MiniGen = [number, () => MiniExo];

export interface SerieMeta {
  t: string;
  /** acquis évalués */
  ac?: string[];
  /** acquis de chaque question (−1 : question retirée) */
  ai?: number[];
  /** petits exercices par niveau */
  mi?: Record<string, MiniGen[]>;
}

export interface Probleme {
  t: string;
  ic: string;
  courses: string[];
  /** fig : schéma de la situation, visible à toutes les questions */
  make: () => { intro: string; fig?: string; parts: Question[] };
  dif?: number;
}

export interface Notions {
  v: string[];
  f: string[][];
  r: string[][];
  o: string[];
}

export const SEQ: Record<string, SequenceDef> = {};
export const SEQX: Record<string, SerieMeta> = {};
export const F: Record<string, (() => Question)[]> = {};
export const NIV: Record<string, number[]> = {};
export const G: Record<string, () => Question> = {};
export const NO: Record<string, Notions> = {};
export const EX: Record<string, Probleme> = {};
/** Explication animée, jouée étape par étape : d(p, i, t) dessine l'étape i ; p(n) = avancement de l'étape n. */
export interface FilmDef {
  h: number;
  d?: (p: (n: number, a?: number, b?: number) => number, i: number, t: number) => string;
  /** étapes : calcul, légende, durée en ms */
  s: [string, string, number?][];
  ms?: number;
}
export const FILMS: Record<string, { titre: string; film: () => FilmDef }> = {};
/** Suites et probabilités : la situation d'une explication animée, quand la filière a la sienne. */
export const AUTRES: Record<string, string> = {};
/** … et le passage de l'activité au cours, sans citer la situation commune : « série : section : titre » → texte. */
export const TRANSITIONS: Record<string, string> = {};
export const PBS2: Record<string, string> = {};
/** situations résumées, pour lire le cours sans l'activité (clé de séquence → une entrée par partie, ou par section) */
export const SITU: Record<string, (string | string[])[]> = {};

export const ex = (id: string, t: string, ic: string, courses: string[], make: Probleme['make']): void => {
  EX[id] = { t, ic, courses, make };
};

/** Mise en forme des petits exercices (identité : les textes restent en écriture courte). */
export const fmtMi = (mi: Record<string, MiniGen[]> | undefined): Record<string, MiniGen[]> => mi || {};

/** Découvertes propres à une filière : filière → « série de la partie : numéro de section » → blocs qui remplacent ceux du tronc commun. */
export const ACTIVITES: Record<string, Record<string, ActiviteFiliere>> = {};
export interface ActiviteFiliere {
  b: () => Bloc[];
  /** le cours de la section cite la situation commune : retirer ses légendes, figures et animations */
  cite: boolean;
}

/** Exemples du cours propres à une filière : filière → « série : section » → situation et exemple de chaque encadré (par titre). */
export interface CoursFiliere {
  s: string;
  f?: string;
  e: Record<string, { lg?: string; t2?: string; f?: string; s?: string }>;
}
export const COURS: Record<string, Record<string, () => CoursFiliere>> = {};
/** Exemple rédigé des méthodes, au lycée : filière → « série : section » → énoncé et correction. */
export const EXEMPLES_COURS: Record<string, Record<string, string>> = {};
/** « Exemple du métier » placé à la fin du cours d'une partie : filière → série → situation et questions. */
export const EXEMPLES: Record<string, Record<string, () => Bloc[]>> = {};

/** Fil des activités : ce que l'on cherche, puis ce que les questions ont montré. Clé : notion ou « série:section ». */
export const BUTS: Record<string, [string, string]> = {};
