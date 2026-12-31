/**
 * Point d'entrée des contenus. Pour ajouter une séquence (suites, statistiques à deux variables…) :
 *  1. écrire son fichier de contenu (rappels, contrôle, parties, séries) qui s'inscrit dans SEQ / SEQX ;
 *  2. l'appeler dans `chargerContenus` ;
 *  3. déclarer la séquence dans CATALOGUE (titre, niveau, clé) et ses mots dans LEXIQUE.
 * Le moteur ne change pas.
 */
import { chargerSeconde } from './probas/seconde';
import { chargerPremiere } from './probas/premiere';
import { chargerTerminale } from './probas/terminale';
import { chargerExercices } from './probas/exercices';
import { chargerSituations } from './probas/situations';
import { chargerDeclinaisons } from './filieres';
import { SEQ } from '../engine/registre';

let charge = false;
export function chargerContenus(): void {
  if (charge) return;
  charge = true;
  chargerSeconde();
  chargerPremiere();
  chargerTerminale();
  chargerExercices();
  chargerSituations();
  chargerDeclinaisons();
}

export type Niveau = '2de' | '1re' | 'Tle';

export interface SequenceInfo {
  /** identifiant stable (lié aux progressions enregistrées : ne jamais le changer) */
  id: string;
  /** clé dans SEQ */
  cle: string;
  niveau: Niveau;
  titre: string;
  resume: string;
  ic: string;
  lexique: string;
}

export const CATALOGUE: SequenceInfo[] = [
  {
    id: 'probas-2de',
    cle: 'seconde:7',
    niveau: '2de',
    titre: 'Probabilités et fluctuation',
    resume: 'Expériences aléatoires, événements, probabilité, fluctuation et stabilisation des fréquences, dénombrement.',
    ic: '🎲',
    lexique: 'proba2'
  },
  {
    id: 'probas-1re',
    cle: 'premiere:3',
    niveau: '1re',
    titre: 'Probabilités et tableaux croisés',
    resume: 'Loi de probabilité, intersection et réunion, P(A ∪ B), probabilités conditionnelles lues dans un tableau croisé.',
    ic: '🎡',
    lexique: 'proba1'
  },
  {
    id: 'probas-tle',
    cle: 'terminale:3',
    niveau: 'Tle',
    titre: 'Arbres pondérés et indépendance',
    resume: 'Probabilité conditionnelle P[A](B), arbres pondérés, formule des probabilités totales, événements indépendants.',
    ic: '🌳',
    lexique: 'probaT'
  }
];

export const infoSequence = (id: string): SequenceInfo | undefined => CATALOGUE.find((s) => s.id === id);
export const defSequence = (id: string) => {
  chargerContenus();
  const i = infoSequence(id);
  return i ? SEQ[i.cle] : undefined;
};
export const NIVEAUX: { id: Niveau; nom: string }[] = [
  { id: '2de', nom: 'Seconde' },
  { id: '1re', nom: 'Première' },
  { id: 'Tle', nom: 'Terminale' }
];
