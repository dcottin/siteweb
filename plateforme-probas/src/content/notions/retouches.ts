/**
 * Corrections apportées aux notions du fonds (content/maths, généré) : situation, figure, questions, cours, image.
 * Un champ absent laisse le contenu d'origine. Les textes sont en écriture courte (_x, {a|b}, {{mot}}, *mot défini*).
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ACT, AP, C as COURS, CF } from '../maths/index';
import { cz } from '../maths/texte';
import type { Bloc } from '../../engine/blocks';
import { GEOMETRIE } from './retouches-geometrie';
import { COLLEGE } from './retouches-college';
import { LYCEE } from './retouches-lycee';
import { REDACTIONS } from './cours-rigoureux';

export interface EtapeR { l: string; q: string; a: any; h: string }
export interface Retouche {
  t?: string;
  s?: string;
  q?: string;
  /** réponses au problème : la première est la bonne */
  av?: string[];
  /** figure à régler : champs remplacés */
  m?: Record<string, any>;
  /** toutes les étapes de recherche, à la place de celles d'origine */
  e?: EtapeR[];
  /** étapes corrigées (numéro à partir de 1) */
  ee?: Record<number, Partial<EtapeR>>;
  /** étapes supprimées (numéro à partir de 1) */
  x?: number[];
  /** dessin de la situation (les schémas avec données sont dans schemas-situations.ts) */
  im?: () => string;
  /** pas de relevé de mesures */
  tab?: false;
  /** relevé de mesures : [valeurs, question, réponses] */
  o?: [number[], string, string[]];
  /** cours : définitions, propriétés, méthode, exemple rédigé ; null garde la ligne d'origine */
  d?: (string | null)[];
  r?: (string | null)[];
  me?: (string | null)[];
  ex?: (string | null)[];
  /** légende du schéma du cours */
  lg?: string;
  /** question d'application : énoncé, réponse, correction */
  ap?: [string, number, string];
  /** figure de la question d'application */
  apf?: () => string;
  /** activité classique, placée avant la situation */
  classique?: () => Bloc[];
}

export const RETOUCHES: Record<string, Retouche> = { ...GEOMETRIE, ...COLLEGE, ...LYCEE };

const lignes = (neuf: (string | null)[] | undefined, vieux: string[]): string[] => (neuf ? neuf.map((l, k) => (l === null ? vieux[k] : cz(l))) : vieux);

/** Notions du brevet qui reprennent l'activité d'une notion déjà vue : même retouche. */
const memes: Record<string, string> = {};
export const retoucheDe = (id: string): Retouche | undefined => RETOUCHES[id] || RETOUCHES[memes[id]];

let fait = false;
/** Applique les corrections une seule fois, au chargement, sur des copies (une même notion peut servir dans deux classes). */
export function retoucher(): void {
  if (fait) return;
  fait = true;
  for (const id of Object.keys(ACT)) {
    const o = !RETOUCHES[id] && Object.keys(RETOUCHES).find((x) => ACT[x] === ACT[id]);
    if (o) memes[id] = o;
  }
  const cours = { ...COURS }, app = { ...AP };
  for (const [id, source] of [...Object.keys(RETOUCHES).map((x) => [x, x]), ...Object.entries(memes)]) {
    // le cours et l'application d'une notion jumelle ne sont corrigés que s'ils sont eux aussi repris tels quels
    const R0 = RETOUCHES[source], memeC = cours[id] === cours[source], memeA = app[id] === app[source];
    const R: Retouche = { ...R0, ...(memeC ? {} : { d: undefined, r: undefined, me: undefined, ex: undefined, lg: undefined }), ...(memeA ? {} : { ap: undefined, apf: undefined }) };
    const A = ACT[id], c = COURS[id], P = AP[id];
    if (!A || ((!c || !P) && id === source)) throw new Error(`Retouche d'une notion inconnue : ${id}`);
    const e = (R.e || A.e.map((z: any, k: number) => ({ ...z, ...R.ee?.[k + 1] }))).filter((_z: any, k: number) => !R.x?.includes(k + 1));
    ACT[id] = { ...A, t: R.t ?? A.t, s: R.s ?? A.s, q: R.q ?? A.q, av: R.av ?? A.av, m: { ...A.m, ...R.m }, e };
    if (c) COURS[id] = { ...c, d: lignes(R.d, c.d), r: lignes(R.r, c.r), m: lignes(R.me, c.m), ex: lignes(R.ex, c.ex) };
    if (P) AP[id] = { ...P, o: R.o ? [P.o[0], P.o[1], R.o[0], P.o[3], R.o[1], R.o[2]] : P.o, t: R.ap ?? P.t };
    if (R.lg) CF[id] = cz(R.lg);
  }
  // rédaction des encadrés du cours, après les retouches
  for (const [id, z] of Object.entries(REDACTIONS)) {
    const c = COURS[id];
    if (!c) throw new Error(`Rédaction d'une notion inconnue : ${id}`);
    COURS[id] = { ...c, d: lignes(z.d, c.d), r: lignes(z.r, c.r), m: lignes(z.me, c.m), ex: lignes(z.ex, c.ex) };
  }
}
