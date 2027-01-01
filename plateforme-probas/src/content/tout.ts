/** Tous les contenus, inscrits dans les registres du moteur. Chargé à la demande par content/index.ts. */
import './maths/index';
import './notions/nouvelles';
import './notions/triangle';
import { chargerSuites } from './suites/premiere';
import { chargerSeconde } from './probas/seconde';
import { chargerPremiere } from './probas/premiere';
import { chargerTerminale } from './probas/terminale';
import { chargerFilms } from './probas/films';
import { chargerAutresExemples } from './notions/autres-exemples';
import { chargerExercices } from './probas/exercices';
import { chargerSituations } from './probas/situations';
import { chargerNotions } from './notions/assembler';
import { illustrerSituations } from './notions/images-situations';
import { ajusterFilms } from './notions/films';
import { chargerDeclinaisons } from './filieres/index';

let fait = false;
export function inscrireContenus(): void {
  if (fait) return;
  fait = true;
  chargerSeconde();
  chargerPremiere();
  chargerTerminale();
  chargerSuites();
  chargerFilms();
  chargerAutresExemples();
  chargerExercices();
  chargerSituations();
  chargerNotions();
  illustrerSituations();
  ajusterFilms();
  chargerDeclinaisons();
}
