/** Registre des séances de filière (léger) : rempli par chargerDeclinaisons quand les contenus sont chargés. */
import type { FiliereId } from '../../data/filieres';
import type { Bloc } from '../../engine/blocks';

export interface SeanceFiliere {
  titre: string;
  blocs: () => Bloc[];
  probleme: string;
}
/** SEANCES[filière][séquence] */
export const SEANCES: Partial<Record<FiliereId, Record<string, SeanceFiliere>>> = {};
