/** Corrections des explications animées générées (voir src/content/maths, qui ne se modifie pas à la main). */
import { FILMS } from '../../engine/registre';

export function ajusterFilms(): void {
  // notion de 6e : pas de nombre négatif, la dernière étape est retirée
  const f = FILMS.n_compdec, film = f.film;
  f.film = () => {
    const z = film();
    return { ...z, s: z.s.filter(([a, b]) => !/−\d|négatif/.test(a + b)) };
  };
}
