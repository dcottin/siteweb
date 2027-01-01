/**
 * Devoirs maison : composition, sujets individualisés par graine, correction automatique,
 * statuts, note sur 20 et export CSV compatible Pronote. Fonctions pures (testées dans tests/dm.test.ts).
 */
import { avecGraine, hashString } from '../engine/random';
import { juger, type Reponse } from '../engine/answer';
import { cleQuestion, type Question } from '../engine/questions';
import { EX, F, SEQX } from '../engine/registre';
import { genMini } from '../engine/series';
import { competence, tirerExercice } from '../exerciseur/moteur';
import { exoTableur } from '../tableur/exercices';
import type { FiliereId } from '../data/filieres';

export type ItemDm =
  /** générateur de l'exerciseur (compétence + difficulté) */
  | { type: 'competence'; competence: string; lv: number; points: number }
  /** question d'une série de séance (exercice de la séquence) */
  | { type: 'serie'; serie: string; i: number; points: number }
  /** question k d'un petit exercice de la séquence (plusieurs questions sur une même situation) */
  | { type: 'exercice'; serie: string; lv: number; source: 'serie' | 'filiere'; c: number; k: number; points: number }
  /** question k d'un problème ; « * » dans l'identifiant : la filière de la classe */
  | { type: 'probleme'; pb: string; k: number; points: number }
  /** exercice à faire avec le tableur intégré */
  | { type: 'tableur'; exo: string; lv: number; points: number };

export type PolitiqueCorrige = 'apres-rendu' | 'apres-date';

export interface Devoir {
  id: string;
  enseignantId: string;
  titre: string;
  consignes: string;
  items: ItemDm[];
  /** sujets individualisés : seed = hash(dm_id + student_id) */
  individualise: boolean;
  /** nombre d'essais par question */
  essais: number;
  corrige: PolitiqueCorrige;
  /** dates ISO */
  ouverture: string;
  limite: string;
  classes: string[];
  /** tolérance d'arrondi acceptée (0 : réglage par défaut) */
  tolerance?: number;
  creeLe: string;
}

export interface ReponseItem {
  essais: Reponse[];
  ok: boolean;
  /** meilleure part juste obtenue (0 à 1) */
  part: number;
}

export interface Copie {
  devoirId: string;
  eleveId: string;
  reponses: Record<number, ReponseItem>;
  statut: 'en-cours' | 'rendu';
  debut: string;
  renduLe?: string;
  /** note sur 20 ajustée par le professeur (null : note automatique) */
  noteFinale?: number | null;
  appreciation?: string;
  maj: string;
}

export type StatutSuivi = 'non-commence' | 'en-cours' | 'rendu' | 'en-retard';
export const LIBELLE_STATUT: Record<StatutSuivi, string> = {
  'non-commence': 'Non commencé',
  'en-cours': 'En cours',
  rendu: 'Rendu',
  'en-retard': 'En retard'
};

/** Graine du sujet d'un élève. */
export const graineDm = (dm: Pick<Devoir, 'id' | 'individualise'>, eleveId: string): number =>
  dm.individualise ? hashString(dm.id + eleveId) : hashString(dm.id);

export interface QuestionDm {
  k: number;
  item: ItemDm;
  question: Question;
  titre: string;
  /** questions d'un même exercice : situation commune et questions qui précèdent */
  groupe?: string;
  intro?: string;
  introFig?: string;
  precedentes?: Question[];
  aides?: string[];
}

/** Questions d'un même exercice : même groupe, donc même situation et mêmes nombres. */
export const groupeItem = (it: ItemDm): string | undefined =>
  it.type === 'exercice' ? `${it.serie}:${it.lv}:${it.source}:${it.c}` : it.type === 'probleme' ? it.pb : undefined;
/** Identité d'une question : sert à ne pas l'ajouter deux fois. */
export const cleItem = (it: ItemDm): string => {
  const { points: _p, ...reste } = it;
  return JSON.stringify(reste);
};
export const problemeDe = (pb: string, filiere: string) => EX[pb.replace('*', filiere)] || EX[pb.replace('*', 'commun')];

const titreItem = (it: ItemDm): string => {
  if (it.type === 'competence') return competence(it.competence)?.titre || it.competence;
  if (it.type === 'tableur') return exoTableur(it.exo)?.titre || it.exo;
  if (it.type === 'probleme') return problemeDe(it.pb, 'commun')?.t || 'Problème';
  return SEQX[it.serie]?.t || 'Exercice de la séquence';
};

/** Sujet exact d'un élève : même graine = mêmes énoncés, pour l'élève comme pour le professeur. */
export function sujetDm(dm: Devoir, eleveId: string, filiere: FiliereId | string): QuestionDm[] {
  const g = graineDm(dm, eleveId);
  const vus = new Set<string>();
  const exercices = new Map<string, { i: string; f?: string; q: Question[]; a: string[][] }>();
  return dm.items.map((item, k) => {
    const graine = `${g}:${k}`, titre = titreItem(item), groupe = groupeItem(item);
    if (item.type === 'exercice' || item.type === 'probleme') {
      let e = exercices.get(groupe!);
      if (!e) {
        const tirer = (graineEx: string) => {
          if (item.type === 'exercice') {
            const z = genMini(item.serie, item.lv, filiere, item.source, item.c, graineEx);
            return { i: z.i, f: z.f, q: z.q.map((b) => b.q), a: z.q.map((b) => b.a) };
          }
          const p = problemeDe(item.pb, filiere);
          if (!p) throw new Error(`problème inconnu : ${item.pb}`);
          const z = avecGraine(graineEx, () => p.make());
          return { i: z.intro, f: z.fig, q: z.parts, a: z.parts.map((): string[] => []) };
        };
        e = tirer(`${g}:${groupe}`);
        // deux exercices ne posent jamais la même question avec les mêmes nombres
        for (let n = 1; n < 30 && e.q.some((q) => vus.has(cleQuestion(q))); n++) e = tirer(`${g}:${groupe}:${n}`);
        e.q.forEach((q) => vus.add(cleQuestion(q)));
        exercices.set(groupe!, e);
      }
      const question = e.q[item.k];
      if (!question) throw new Error(`question inconnue : ${groupe}#${item.k}`);
      return { k, item, question, titre: item.type === 'probleme' ? problemeDe(item.pb, filiere).t : titre, groupe, intro: e.i, introFig: e.f, precedentes: e.q.slice(0, item.k), aides: e.a[item.k] };
    }
    let question: Question;
    if (item.type === 'competence') {
      const c = competence(item.competence);
      if (!c) throw new Error(`compétence inconnue : ${item.competence}`);
      question = tirerExercice(c, item.lv, filiere, graine, k).question;
    } else if (item.type === 'tableur') {
      const e = exoTableur(item.exo);
      if (!e) throw new Error(`exercice tableur inconnu : ${item.exo}`);
      question = avecGraine(graine, () => e.gen(item.lv, filiere));
    } else {
      const f = F[item.serie]?.[item.i];
      if (!f) throw new Error(`question inconnue : ${item.serie}#${item.i}`);
      question = avecGraine(graine, () => f());
      // deux formes voisines peuvent tomber sur le même énoncé : la seconde est tirée à nouveau
      for (let n = 1; vus.has(cleQuestion(question)) && n < 30; n++) question = avecGraine(`${graine}:${n}`, () => f());
      vus.add(cleQuestion(question));
    }
    return { k, item, question, titre };
  });
}

export const nouvelleCopie = (dm: Devoir, eleveId: string, maintenant: string): Copie => ({
  devoirId: dm.id,
  eleveId,
  reponses: {},
  statut: 'en-cours',
  debut: maintenant,
  maj: maintenant
});

export const essaisRestants = (dm: Devoir, c: Copie, k: number): number => {
  const r = c.reponses[k];
  return r?.ok ? 0 : dm.essais - (r?.essais.length || 0);
};

/**
 * Dans un exercice à plusieurs questions, une question s'ouvre quand les précédentes sont terminées :
 * son énoncé peut rappeler leurs résultats.
 */
export const questionOuverte = (dm: Devoir, sujet: QuestionDm[], c: Copie, k: number): boolean =>
  c.statut === 'rendu' || !sujet[k]?.groupe || sujet.every((q, j) => j >= k || q.groupe !== sujet[k].groupe || essaisRestants(dm, c, j) <= 0);

/** Enregistre un essai (refusé s'il n'en reste plus ou si la copie est rendue). */
export function repondre(dm: Devoir, sujet: QuestionDm[], c: Copie, k: number, rep: Reponse, maintenant: string): { copie: Copie; ok: boolean; accepte: boolean; near?: string } {
  if (c.statut === 'rendu' || essaisRestants(dm, c, k) <= 0 || !questionOuverte(dm, sujet, c, k)) return { copie: c, ok: !!c.reponses[k]?.ok, accepte: false };
  const v = juger(sujet[k].question, rep, { tolerance: dm.tolerance || undefined });
  const prec = c.reponses[k] || { essais: [], ok: false, part: 0 };
  const r: ReponseItem = { essais: [...prec.essais, rep], ok: v.ok, part: Math.max(prec.part, v.part) };
  return { copie: { ...c, reponses: { ...c.reponses, [k]: r }, maj: maintenant }, ok: v.ok, accepte: true, near: v.near };
}

/** Recalcule une copie à partir des seules réponses saisies (le professeur ne fait jamais confiance aux verdicts enregistrés). */
export function recalculer(dm: Devoir, sujet: QuestionDm[], c: Copie): Copie {
  const reponses: Record<number, ReponseItem> = {};
  for (const [k, r] of Object.entries(c.reponses)) {
    const q = sujet[Number(k)];
    if (!q) continue;
    const essais = r.essais.slice(0, dm.essais);
    const V = essais.map((e) => juger(q.question, e, { tolerance: dm.tolerance || undefined }));
    const i = V.findIndex((v) => v.ok);
    const garde = i >= 0 ? essais.slice(0, i + 1) : essais;
    reponses[Number(k)] = { essais: garde, ok: i >= 0, part: V.slice(0, garde.length).reduce((m, v) => Math.max(m, v.part), 0) };
  }
  return { ...c, reponses };
}

export const rendre = (c: Copie, maintenant: string): Copie => ({ ...c, statut: 'rendu', renduLe: maintenant, maj: maintenant });

export interface Resultat {
  points: number[];
  total: number;
  max: number;
  /** note automatique sur 20, au dixième */
  sur20: number;
  /** note retenue (ajustement du professeur, sinon automatique) */
  note: number;
}

export const arrondiNote = (x: number): number => Math.round(x * 10) / 10;

export function noter(dm: Devoir, c: Copie | undefined): Resultat {
  const points = dm.items.map((it, k) => {
    const r = c?.reponses[k];
    return r ? Math.round(it.points * r.part * 100) / 100 : 0;
  });
  const total = Math.round(points.reduce((s, p) => s + p, 0) * 100) / 100;
  const max = dm.items.reduce((s, it) => s + it.points, 0);
  const sur20 = max ? arrondiNote((total / max) * 20) : 0;
  const note = c?.noteFinale !== undefined && c?.noteFinale !== null ? c.noteFinale : sur20;
  return { points, total, max, sur20, note };
}

export function statutSuivi(dm: Devoir, c: Copie | undefined, maintenant: string): StatutSuivi {
  if (c?.statut === 'rendu') return 'rendu';
  if (maintenant > dm.limite) return 'en-retard';
  if (!c || !Object.keys(c.reponses).length) return 'non-commence';
  return 'en-cours';
}

export const dmOuvert = (dm: Devoir, maintenant: string): boolean => maintenant >= dm.ouverture;

/** Le corrigé est visible après le rendu, ou seulement après la date limite. */
export const corrigeVisible = (dm: Devoir, c: Copie | undefined, maintenant: string): boolean =>
  dm.corrige === 'apres-rendu' ? c?.statut === 'rendu' || maintenant > dm.limite : maintenant > dm.limite;

/* ---------- export Pronote ---------- */
export interface LigneNote {
  nom: string;
  prenom: string;
  /** null : devoir non rendu */
  note: number | null;
  appreciation?: string;
}

const champCsv = (s: string): string => (/[;"\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
const noteFr = (n: number): string => String(arrondiNote(n)).replace('.', ',');

/**
 * CSV pour Pronote (Notes > Importer) : séparateur point-virgule, virgule décimale, UTF-8 avec BOM,
 * fins de ligne CRLF, élèves triés par nom puis prénom. Un devoir non rendu est noté « N.Rdu »
 * (code Pronote « non rendu »).
 */
export function exportPronote(lignes: LigneNote[], bom = true): string {
  const L = [...lignes].sort((a, b) => a.nom.localeCompare(b.nom, 'fr') || a.prenom.localeCompare(b.prenom, 'fr'));
  const corps = [
    'Nom;Prénom;Note;Appréciation',
    ...L.map((l) => [l.nom.toUpperCase(), l.prenom, l.note === null ? 'N.Rdu' : noteFr(l.note), l.appreciation || ''].map(champCsv).join(';'))
  ].join('\r\n');
  return (bom ? '\ufeff' : '') + corps + '\r\n';
}
