/** Images des situations des séquences écrites section par section qui n'ont ni figure ni tableau (clé = titre de la situation). */
import { SEQ } from '../../engine/registre';
import { estSituation } from '../../engine/blocks';
import { vignette } from '../../engine/scenes';

const IMAGES: Record<string, string> = {
  'L\'application est-elle truquée ?': 'mobile-phone|20 questions + headphone|1 question de musique > warning|Truquée ?',
  'Le visiteur du jour': 'ticket|200 visiteurs > raised-hand|Tirage au sort > wrapped-gift|Une entrée gratuite',
  'Un calcul surprenant': 'carousel-horse|Grand huit : 120 + water-wave|Rivière : 90 > busts-in-silhouette|En tout ?',
  'Une conclusion trop rapide ?': 'busts-in-silhouette|80 jeunes / busts-in-silhouette|120 adultes > carousel-horse|Grand huit',
  'Peut-on faire confiance à l\'application ?': 'mobile-phone|Annonce du soir > umbrella-on-ground|Temps du lendemain',
  'La date a-t-elle une influence ?': 'calendar|Jour pair ? / snowflake|Jour d’hiver ? > umbrella-on-ground|Pluie',
  'La durée totale du programme': 'running-shoe|10 séances > stopwatch|Durée totale ?'
};

export function illustrerSituations(): void {
  for (const cle of ['seconde:7', 'premiere:3', 'terminale:3', 'premiere:0'])
    SEQ[cle].parties.forEach((p) => {
      const blocs = p.b;
      p.b = () => blocs().map((b) => (estSituation(b) && !b.f && IMAGES[b.t || ''] ? { ...b, f: () => vignette(IMAGES[b.t || '']) } : b));
    });
}
