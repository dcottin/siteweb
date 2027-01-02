/** Petits outils communs aux notions écrites par classe. */
import { progBox } from '../../maths/brevet';

export const PREN = ['Lina', 'Sami', 'Nora', 'Paul', 'Zoé', 'Hugo'];
/** vraie fraction */
export const q_ = (a: number | string, b: number | string): string => `{${a}|${b}}`;
/** « = » si l'arrondi au centième est exact, « ≈ » sinon */
export const eg = (v: number, r = 2): string => (Math.abs(v * 10 ** r - Math.round(v * 10 ** r)) < 1e-7 ? '=' : '≈');
/** tableau dont la première ligne et la première colonne sont des titres */
export const tabl = (T: (string | number)[][]): string =>
  `<div class="tw"><table class="qt">${T.map((l, k) => `<tr>${l.map((c, j) => (k && j ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</table></div>`;
/** programme écrit en blocs, une instruction par ligne ; `»` en début de ligne décale l'instruction */
export const P_ = (L: string[]): string => progBox(L.map((l) => l.replace(/^(»+)/, (m) => '&emsp;'.repeat(m.length))));
export const demande = (q: string): string => `demander « ${q} ? » et attendre`;
/** image plane : cases d'un quadrillage de pas p, origine en bas à gauche (x0, y0) */
export const grille = (x0: number, y0: number, nx: number, ny: number, p: number): string => {
  let g = '';
  for (let i = 0; i <= nx; i++) g += `<path d="M${x0 + i * p} ${y0} v${-ny * p}" stroke="#DCD9F3" stroke-width="1"/>`;
  for (let j = 0; j <= ny; j++) g += `<path d="M${x0} ${y0 - j * p} h${nx * p}" stroke="#DCD9F3" stroke-width="1"/>`;
  return g;
};
