/** Petits outils communs aux notions écrites par classe. */
import { progBox } from '../../maths/brevet';
import { nf } from '../../../engine/format';
import { GRIS, K, ln, mot } from '../../../engine/schemas';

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
/** droite graduée portant un ou plusieurs intervalles : borne nulle = infini, crochet tourné vers l'intérieur quand la borne est comprise */
export interface Inter { a: number | null; b: number | null; fa?: boolean; fb?: boolean; c?: number; t?: string }
export const droiteInter = (min: number, max: number, L: Inter[], o: { pas?: number; lab?: number; y?: number } = {}): string => {
  const X = (v: number) => 20 + ((v - min) / (max - min)) * 290, pas = o.pas ?? 1, lab = o.lab ?? pas, y = o.y ?? 44;
  const croch = (x: number, s: number, c: string) => `<path d="M${x + 7 * s} ${y - 13} H${x} V${y + 13} H${x + 7 * s}" fill="none" stroke="${c}" stroke-width="3.4"/>`;
  let g = ln(8, y, 326, y, GRIS, 2) + `<path d="M334 ${y} l-10 -5 v10 z" fill="${GRIS}"/>`;
  for (let v = min; v <= max + 1e-9; v = Math.round((v + pas) * 1e6) / 1e6) g += ln(X(v), y - 5, X(v), y + 5, GRIS, 1.6) + (Math.abs(v / lab - Math.round(v / lab)) < 1e-6 ? mot(X(v), y + 31, nf(v), { z: 13, c: GRIS }) : '');
  return g + L.map((z) => { const c = K[z.c ?? 1]; return ln(z.a === null ? 8 : X(z.a), y, z.b === null ? 322 : X(z.b), y, c, 6) + (z.a === null ? '' : croch(X(z.a), z.fa ? 1 : -1, c)) + (z.b === null ? '' : croch(X(z.b), z.fb ? -1 : 1, c)) + (z.t ? mot((X(z.a ?? min) + X(z.b ?? max)) / 2, y - 20, z.t, { z: 13, c }) : ''); }).join('');
};
/** écriture d'un intervalle */
export const inter = (a: number | string, b: number | string, fa = true, fb = true): string => `${fa ? '[' : ']'}${typeof a === 'number' ? nf(a) : a} ; ${typeof b === 'number' ? nf(b) : b}${fb ? ']' : '['}`;
/** a_x + b sans coefficient 1 ni terme nul */
export const aff = (a: number, b: number, x = '_x'): string => `${a === 1 ? '' : a === -1 ? '−' : nf(a)}${x}${b ? (b > 0 ? ` + ${nf(b)}` : ` − ${nf(-b)}`) : ''}`;
export const plusb = (b: number): string => (b > 0 ? ` + ${nf(b)}` : b < 0 ? ` − ${nf(-b)}` : '');
/** nombre écrit entre parenthèses quand il est négatif */
export const pa = (v: number): string => (v < 0 ? `(${nf(v)})` : nf(v));
