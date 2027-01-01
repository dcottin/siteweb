/**
 * Blocs d'une séquence et langage de description des contenus.
 * Une activité est une liste de blocs ; chaque question répondue fait apparaître la suite.
 */
import { match, multi, num, place, qcm, type Extra, type FieldFn, type Question } from './questions';
import type { Geo } from './svg';

export type TypeEncadre = 'def' | 'prop' | 'meth' | 'nota' | 'rap' | 'att' | 'rem';
export const LIBELLE_ENCADRE: Record<TypeEncadre, string> = {
  def: 'Définition',
  prop: 'Propriété',
  meth: 'Méthode',
  nota: 'Notation',
  rap: 'Rappel',
  att: 'Attention',
  rem: 'À retenir'
};

type Figure = string | { html: string };
export type FigureFn = () => Figure;

export interface BlocTitre { h: string; sous?: string; k?: number; but?: string }
export interface BlocActivite { act: string; l?: string }
export interface BlocSituation {
  s: string;
  t?: string;
  f?: FigureFn;
  /** problème posé au départ, sans réponse attendue */
  pb?: string;
  /** sa réponse, rappelée dans « Ce que l'on a trouvé » */
  rep?: string;
  /** situation mathématique classique, commune à toutes les filières */
  classique?: true;
}
export interface BlocExemple { ex: string; l: string; f?: FigureFn; an_?: string; no?: number }
/** `autre` : l'animation reprend l'idée sur un autre exemple que celui de la filière, décrit par ce texte */
export interface BlocAnimation { an: string; autre?: string }
/** `ap` : 1 = question d'application sur la situation de la section ; 2 = question autonome, à traiter avec la propriété du cours */
export interface BlocQuestion { q: Question; a: string[]; ap?: number; n?: number }
export interface BlocCours {
  d: TypeEncadre;
  t: string;
  l: string[];
  lg?: string;
  /** exemple rédigé, une étape par ligne */
  t2?: string;
  /** la première ligne de `t2` est l'énoncé de l'exemple */
  enonce?: boolean;
  /** figure de l'exemple, sous l'énoncé */
  fx?: FigureFn;
  p?: string;
  f?: FigureFn;
  /** situation de l'exemple, quand l'encadré est lu sans l'activité (version de la filière) */
  situ?: { s: string; f?: string };
}
export interface BlocRepere { r: 'cours' | 'ap'; bilan?: string; pb?: string; rep?: string }

export type Bloc = BlocTitre | BlocActivite | BlocSituation | BlocExemple | BlocAnimation | BlocQuestion | BlocCours | BlocRepere;

export const estTitre = (b: Bloc): b is BlocTitre => 'h' in b;
export const estQuestion = (b: Bloc): b is BlocQuestion => 'q' in b;
export const estCours = (b: Bloc): b is BlocCours => 'd' in b;
export const estExemple = (b: Bloc): b is BlocExemple => 'ex' in b;
export const estSituation = (b: Bloc): b is BlocSituation => 's' in b;
export const estActivite = (b: Bloc): b is BlocActivite => 'act' in b;
export const estRepere = (b: Bloc): b is BlocRepere => 'r' in b;
export const estAnimation = (b: Bloc): b is BlocAnimation => 'an' in b;
/** un bloc qui attend une action de l'élève */
export const estActif = (b: Bloc): boolean => estQuestion(b) || estCours(b);

export const htmlFigure = (f?: Figure | FigureFn | null): string => {
  if (!f) return '';
  const v = typeof f === 'function' ? f() : f;
  return typeof v === 'string' ? v : v.html;
};

/* ---------- langage des contenus (mêmes noms que les sources de Maths en série) ---------- */

/** Écriture courte conservée telle quelle : la conversion en HTML se fait à l'affichage (<MathText>). */
export const T = (s: string | number): string => String(s);

const Q_ = (q: Question, a?: string | string[]): BlocQuestion => ({ q, a: ([] as string[]).concat(a || []) });

/** Réponse en nombre. */
export const N = (q: string, r: number, e: string, a?: string | string[], x?: Extra): BlocQuestion => Q_(num(q, r, e, x), a);
/** Choix parmi plusieurs (QCM à 3 ou 4 propositions plausibles). */
export const C = (q: string, bon: string, faux: string[], e: string, a?: string | string[], x?: Extra): BlocQuestion => Q_(qcm(q, bon, faux, e, x), a);
/** Calcul ou phrase à compléter : chaque ligne renvoyée par `b` devient une ligne de l'énoncé. */
export const X = (q: string, b: (f: FieldFn) => string[], e: string, a?: string | string[], x?: Extra): BlocQuestion =>
  Q_(multi(q, (f) => b(f).map((l) => (l.startsWith('<div') ? l : `<div class="lg">${l}</div>`)).join(''), e, x), a);
/** Relier. */
export const Y = (q: string, p: [string, string][], e: string, a?: string | string[]): BlocQuestion => Q_(match(q, p, e), a);
/** Placer un point. */
export const Z = (q: string, fig: { html: string; geo: Geo }, p: [number, number], e: string, a?: string | string[]): BlocQuestion => Q_(place(q, fig, p, e), a);
/** Encadré du cours. */
export const D = (d: TypeEncadre, t: string, l: string[], o: Partial<Omit<BlocCours, 'd' | 't' | 'l'>> = {}): BlocCours => ({ d, t, l, ...o });
export const H = (h: string, sous?: string): BlocTitre => ({ h, sous });
export const ACT_ = (t: string, l?: string): BlocActivite => ({ act: t, l });
export const SIT = (l: string, o: Omit<BlocSituation, 's'> = {}): BlocSituation => ({ s: l, ...o });
export const EXO = (t: string, l: string, o: { f?: FigureFn; an_?: string } = {}): BlocExemple => ({ ex: t, l, ...o });
export const AN = (id: string): BlocAnimation => ({ an: id });

/** Lignes d'une correction. */
export const br = (...l: (string | number)[]): string => l.join('<br>');
/** Étiquette colorée (exemples du cours). */
export const tk = (c: number, t: string | number): string => `<span class="tk c${c}">${t}</span>`;
export { FR } from './mathText';

/**
 * Range une partie : pour chaque section, les questions de découverte, puis « Ce que je retiens »
 * (tout le cours de la section), puis « J'applique » (exemples et questions marquées `ap`).
 * Portage fidèle de `ordonne` (sequence.js).
 */
export function ordonne(B: Bloc[]): Bloc[] {
  const S_: Bloc[][] = [];
  B.forEach((b) => {
    if (estTitre(b) || !S_.length) S_.push([]);
    S_[S_.length - 1].push(b);
  });
  return S_.flatMap((s) => {
    const tete: Bloc[] = [],
      dec: Bloc[] = [],
      ret: Bloc[] = [],
      app: Bloc[] = [],
      att: Bloc[] = [];
    let ex = false;
    s.forEach((b) => {
      if (estTitre(b)) return void tete.push(b);
      if (estExemple(b)) {
        (ret.length ? ret : dec).push(...att.splice(0));
        ex = true;
        app.push(b);
        return;
      }
      if (estCours(b) && b.d !== 'rap') {
        ex = false;
        ret.push(...att.splice(0), b);
        return;
      }
      if (estActivite(b) || estSituation(b)) ex = false;
      if (estActif(b)) {
        (ex || (estQuestion(b) && b.ap) ? app : dec).push(...att.splice(0), b);
        return;
      }
      att.push(b);
    });
    (ret.length ? ret : dec).push(...att);
    return [...tete, ...dec, ...(ret.length ? [{ r: 'cours' } as BlocRepere, ...ret] : []), ...(ret.length && app.length ? [{ r: 'ap' } as BlocRepere] : []), ...app];
  });
}

/** Numérote les exemples (à partir de e0) et les questions de chaque section. */
export function numerote(B: Bloc[], e0 = 0): Bloc[] {
  let e = e0,
    n = 0;
  return B.map((b) => {
    if (estTitre(b) || estExemple(b)) n = 0;
    if (estExemple(b)) return { ...b, no: ++e };
    if (estQuestion(b)) {
      n++;
      return { ...b, n };
    }
    return b;
  });
}
