/**
 * Écrire une notion complète en un seul objet : titre, but, activité, cours rédigé, exemple guidé, question d'application
 * (avec une vraie aide et une correction complète), formes d'exercices sur trois niveaux, petits exercices et schémas.
 * `decliner` reprend une notion du fonds pour une classe : formes gardées, textes remplacés.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { BlocQuestion } from '../../engine/blocks';
import { ACT, AP, C as COURS, CF, F, FI, NIV, NO, SC } from '../maths/index';
import { NF_ } from '../maths/nouveau';
import { NN } from '../maths/lyc0';
import { D_ } from '../maths/cours';
import { VIS, st_ } from '../maths/vis1';
import { cz } from '../maths/texte';
import { PB } from '../maths/problemes';
import { LX } from '../maths/lexique';
import { TITRES } from './nouvelles';
import { TEXTES_BUTS } from './buts';
import { REDACTIONS, type Redaction } from './cours-rigoureux';
import { NOTIONS } from './schemas-situations';
import { MN, PETITS } from './petits';
import { PLUS } from './approfondir';
import { RETOUCHES, type Retouche } from './retouches';
import { RICHES } from './manipulations';

export { st_ as st };
export { s_, Nq, Qq, Mq, Oq, Aq } from '../maths/lyc0';

/** question d'application : aide et correction, quand elles sont différentes (c'est toujours le cas d'une notion écrite ici) */
export const APPLIQUER: Record<string, { aide: string; corr: string; q?: string; r?: number }> = {};

type Petit = () => [string | [string, string], ...BlocQuestion[]];
export interface Ecrit {
  titre: string;
  /** ce que l'on cherche ; ce que l'on a trouvé */
  but: [string, string];
  /** niveau de chaque forme : '111222333' */
  niveaux: string;
  formes: (() => any)[];
  act: { t: string; s: string; q: string; av: string[]; m: Record<string, any>; e: any[] };
  /** relevé de mesures sur la figure : ligne 1, ligne 2, valeurs, fonction, question, réponses */
  releve?: [string, string, number[], (x: number) => number, string, string[]];
  schema: () => string;
  cours: { td?: string; l?: string; d: string[]; tp: string; r: string[]; tm: string; m: string[]; ex: string[]; sc: () => [number, string]; fr?: () => string; fx?: () => string };
  guide: () => [string, any[]];
  etapes: string[];
  paires: [string, string][];
  vrai: string[];
  faux: [string, string][];
  app: [string, number, string, string];
  appFig?: () => string;
  petits: [Petit, [Petit, Petit], [Petit, Petit]];
  /** problèmes existants (clés de EX) */
  pb?: string;
  mots?: string;
  classique?: Retouche['classique'];
}

export function notion(id: string, o: Ecrit): void {
  if (o.niveaux.length !== o.formes.length) throw new Error(`${id} : ${o.formes.length} formes, ${o.niveaux.length} niveaux`);
  TITRES[id] = o.titre;
  TEXTES_BUTS[id] = o.but;
  NF_(id, o.niveaux, o.formes);
  NN(id, { p: o.guide, v: o.vrai, f: o.faux, r: o.paires, o: o.etapes });
  D_(id, { l: o.cours.l, d: o.cours.d, r: o.cours.r, m: o.cours.m, ex: o.cours.ex });
  VIS(id, { sc: o.cours.sc, act: { ...o.act, c: o.but[1] }, ap: { o: o.releve, k: '', t: [o.app[0], o.app[1], o.app[3]] } });
  APPLIQUER[id] = { aide: o.app[2], corr: o.app[3] };
  REDACTIONS[id] = { t: [o.cours.tp, o.cours.tm], td: o.cours.td, fr: o.cours.fr, fx: o.cours.fx };
  NOTIONS[id] = o.schema;
  MN(id, o.petits[0], o.petits[1][0], o.petits[2][0]);
  PLUS(id, 2, o.petits[1][1] as any);
  PLUS(id, 3, o.petits[2][1] as any);
  if (o.pb) PB[id] = o.pb;
  if (o.mots) LX[id] = o.mots;
  if (o.classique || o.appFig || !o.releve) RETOUCHES[id] = { ...(o.classique ? { classique: o.classique } : {}), ...(o.appFig ? { apf: o.appFig } : {}), ...(o.releve ? {} : { tab: false }) };
}

/* ---------- reprise d'une notion du fonds pour une classe ---------- */
export interface Declinaison {
  de: string;
  titre: string;
  but?: [string, string];
  /** numéros (à partir de 0) des formes du fonds écartées */
  sans?: number[];
  /** formes ajoutées : niveaux et générateurs */
  niveaux?: string;
  formes?: (() => any)[];
  /** numéros des petits exercices écartés, par niveau */
  sansPetits?: Record<number, number[]>;
  act?: Ecrit['act'];
  schema?: () => string;
  /** textes du cours remplacés */
  cours?: Partial<Redaction> & { l?: string; sc?: () => [number, string] };
  guide?: Ecrit['guide'];
  app?: Ecrit['app'];
  vrai?: string[];
  faux?: [string, string][];
  paires?: [string, string][];
  etapes?: string[];
  classique?: Retouche['classique'];
  /** pas d'animation reprise */
  sansFilm?: boolean;
}
const DECLINEES: [string, Declinaison][] = [];
export const ORIGINE: Record<string, string> = {};

/** Les formes sont copiées tout de suite (plans.json en dépend) ; les textes le sont après les retouches. */
export function decliner(id: string, o: Declinaison): void {
  const garde = (_: any, k: number) => !o.sans?.includes(k);
  F[id] = [...(F[o.de] || []).filter(garde), ...(o.formes || [])];
  NIV[id] = [...(NIV[o.de] || []).filter(garde), ...[...(o.niveaux || '')].map(Number)];
  NO[id] = { ...NO[o.de], ...(o.guide ? { p: () => { const z = o.guide!(); return [cz(z[0]), z[1]]; } } : {}), ...(o.vrai ? { v: o.vrai.map(cz) } : {}), ...(o.faux ? { f: o.faux.map((z) => z.map(cz)) } : {}), ...(o.paires ? { r: o.paires.map((z) => z.map(cz)) } : {}), ...(o.etapes ? { o: o.etapes.map(cz) } : {}) };
  ORIGINE[id] = o.de;
  TITRES[id] = o.titre;
  DECLINEES.push([id, o]);
}

const lignes = (neuf: (string | null)[] | undefined, vieux: string[]): string[] => (neuf ? neuf.map((l, k) => (l === null ? vieux[k] : cz(l))) : vieux);
/** appelé une fois, après `retoucher()` : copie le cours, l'activité et les petits exercices déjà corrigés */
export function poserDeclinaisons(): void {
  for (const [id, o] of DECLINEES) {
    const c = COURS[o.de], z = o.cours || {};
    COURS[id] = { ...c, d: lignes(z.d, c.d), r: lignes(z.r, c.r), m: lignes(z.me, c.m), ex: lignes(z.ex, c.ex) };
    CF[id] = z.l ? cz(z.l) : CF[o.de];
    SC[id] = z.sc || SC[o.de];
    FI[id] = o.sansFilm ? undefined : FI[o.de];
    ACT[id] = o.act ? { ...o.act, c: o.but?.[1] } : ACT[o.de];
    AP[id] = o.app ? { ...AP[o.de], o: undefined, t: [o.app[0], o.app[1], o.app[3]] } : o.act ? { ...AP[o.de], o: undefined } : AP[o.de];
    if (o.app) APPLIQUER[id] = { aide: o.app[2], corr: o.app[3] };
    else if (APPLIQUER[o.de]) APPLIQUER[id] = APPLIQUER[o.de];
    const R = REDACTIONS[o.de];
    REDACTIONS[id] = { ...R, ...z, t: z.t || R?.t || [o.titre, 'Méthode'] };
    TEXTES_BUTS[id] = o.but || TEXTES_BUTS[o.de];
    if (o.schema) NOTIONS[id] = o.schema;
    else if (!o.act && NOTIONS[o.de]) NOTIONS[id] = NOTIONS[o.de];
    if (!o.act && RICHES[o.de]) RICHES[id] = RICHES[o.de];
    const V = RETOUCHES[o.de];
    RETOUCHES[id] = { ...(!o.act && !o.schema && V?.im ? { im: V.im } : {}), ...(!o.act && V?.o ? { o: V.o } : {}), ...(o.act ? { tab: false as const } : V?.tab === false ? { tab: false as const } : {}), ...(o.classique ? { classique: o.classique } : o.act ? {} : V?.classique ? { classique: V.classique } : {}), ...(!o.app && V?.apf ? { apf: V.apf } : {}) };
    PETITS[id] = Object.fromEntries([1, 2, 3].map((lv) => [lv, [...(PETITS[o.de]?.[lv] || []).filter((_, k) => !o.sansPetits?.[lv]?.includes(k)), ...(PETITS[id]?.[lv] || [])]]));
    if (!PB[id]) PB[id] = PB[o.de];
  }
}

export { PLUS };
/** remplace l'exemple guidé d'une ou de plusieurs notions */
export const guider = (ids: string, p: () => [string, any[]]): void => ids.split(' ').forEach((id) => { NO[id] = { ...NO[id], p: () => { const [e, E] = p(); return [cz(e), E]; } }; });
