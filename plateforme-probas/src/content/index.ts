/**
 * Catalogue des séquences (léger, toujours chargé) et accès aux contenus (chargés à la demande).
 * Une séquence = un chapitre : sa clé `classe:k` est celle de src/content/notions/parcours.ts et ne change jamais.
 * Pour ajouter un chapitre, ajouter une ligne dans parcours.ts : catalogue, navigation, exerciseur, DM et
 * activation suivent sans toucher au moteur.
 */
import { SEQ } from '../engine/registre';
import { BREVET, CLASSES, PARCOURS, estCollege, type Niveau } from './notions/parcours';

export type { Niveau } from './notions/parcours';
export { estCollege } from './notions/parcours';

export interface SequenceInfo {
  /** identifiant stable (lié aux progressions enregistrées : ne jamais le changer) */
  id: string;
  /** clé dans SEQ : « classe:k » */
  cle: string;
  k: number;
  niveau: Niveau;
  titre: string;
  resume: string;
  ic: string;
  /** titres des parties */
  parties: string[];
  lexique: string;
  /** entraînements sans séquence complète (automatismes du brevet) */
  brevet?: boolean;
}

/** Identifiants et textes des trois séquences de probabilités, antérieurs au catalogue général. */
const PROBAS: Record<string, { id: string; lexique: string }> = {
  'seconde:7': { id: 'probas-2de', lexique: 'proba2' },
  'premiere:3': { id: 'probas-1re', lexique: 'proba1' },
  'terminale:3': { id: 'probas-tle', lexique: 'probaT' }
};

export const CATALOGUE: SequenceInfo[] = CLASSES.flatMap(({ c, id: niveau }) =>
  PARCOURS[c].map((ch) => {
    const cle = `${c}:${ch.k}`;
    return {
      id: PROBAS[cle]?.id || `${c}-k${ch.k}`,
      cle,
      k: ch.k,
      niveau,
      titre: ch.titre,
      resume: ch.parties.map((p) => p.t).join(', ') + '.',
      ic: ch.ic,
      parties: ch.parties.map((p) => p.t),
      lexique: PROBAS[cle]?.lexique || `${c}-${ch.k}`
    };
  })
);

/** Onglet « Automatismes du brevet » : six thèmes, 42 automatismes (une « partie » par automatisme). */
export const CATALOGUE_BREVET: SequenceInfo[] = BREVET.map((b, k) => ({
  id: `brevet-${k}`,
  cle: `brevet:${k}`,
  k,
  niveau: '3e',
  titre: b.t,
  resume: `${b.ids.length} automatismes.`,
  ic: b.ic,
  parties: b.ids,
  lexique: '',
  brevet: true
}));
export const TOUT: SequenceInfo[] = [...CATALOGUE, ...CATALOGUE_BREVET];

const parId = new Map(TOUT.map((s) => [s.id, s]));
export const infoSequence = (id: string): SequenceInfo | undefined => parId.get(id);
export const sequencesDe = (n: Niveau): SequenceInfo[] => CATALOGUE.filter((s) => s.niveau === n);
export const defSequence = (id: string) => {
  const i = infoSequence(id);
  return i ? SEQ[i.cle] : undefined;
};

/* ---------- contenus ---------- */
let pret = false;
let encours: Promise<void> | null = null;
export const contenusPrets = (): boolean => pret;
/** Charge tous les contenus (un seul fichier, mis en cache par le navigateur). Sans effet la deuxième fois. */
export function chargerContenus(): Promise<void> {
  encours ??= import('./tout').then((m) => {
    m.inscrireContenus();
    pret = true;
  });
  return encours;
}

export const NIVEAUX: { id: Niveau; nom: string; cycle: 'college' | 'lycee' }[] = CLASSES.map(({ id, nom, cycle }) => ({ id, nom, cycle }));
export const nomNiveau = (n: string): string => NIVEAUX.find((x) => x.id === n)?.nom || n;
/** « Seconde bac pro », « Sixième » */
export const nomNiveauLong = (n: string): string => nomNiveau(n) + (estCollege(n) ? '' : ' bac pro');
