/**
 * Clés d'activation des contenus par classe. Même règle côté client et côté base (fonction SQL cle_ouverte) :
 * un contenu est ouvert si sa clé ET ses clés parentes sont actives.
 *   seq:<séquence>                 la séquence entière (rappels, contrôle, problèmes, jeux, bilan, fiche)
 *   partie:<séquence>:<k>          une partie
 *   act:<séquence>:<k>             l'activité k        (parents : seq, partie)
 *   cours:<séquence>:<k>           le cours k          (parents : seq, partie)
 *   ex:<séquence>:<k>              les exercices de la partie k (parents : seq, partie)
 *   exo:<séquence>                 l'exerciseur de la séquence  (parent : seq)
 */
import { CATALOGUE_BREVET, infoSequence, sequencesDe, type Niveau } from '../content/index';

export type Activations = Record<string, boolean>;

export const parents = (cle: string): string[] => {
  const [t, s, k] = cle.split(':');
  if (t === 'seq') return [];
  if (t === 'partie' || t === 'exo') return [`seq:${s}`];
  return [`seq:${s}`, `partie:${s}:${k}`];
};

export const cleOuverte = (A: Activations, cle: string): boolean => !!A[cle] && parents(cle).every((p) => !!A[p]);

/** Toutes les clés d'une séquence (une partie par automatisme pour un thème du brevet). */
export const clesSequence = (seq: string, nbParties = infoSequence(seq)?.parties.length ?? 3): string[] => [
  `seq:${seq}`,
  `exo:${seq}`,
  ...Array.from({ length: nbParties }, (_, k) => [`partie:${seq}:${k}`, `act:${seq}:${k}`, `cours:${seq}:${k}`, `ex:${seq}:${k}`]).flat()
];

/** Activations par défaut d'une nouvelle classe : tous les chapitres de son niveau ; en 3e, aussi les automatismes du brevet. */
export const activationsParDefaut = (niveau: Niveau): string[] =>
  [...sequencesDe(niveau), ...(niveau === '3e' ? CATALOGUE_BREVET : [])].flatMap((s) => clesSequence(s.id));
