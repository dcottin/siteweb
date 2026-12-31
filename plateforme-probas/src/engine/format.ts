/** Écriture française des nombres : virgule décimale, espace fine insécable pour les milliers, signe − typographique. */

/** Arrondi à d décimales, robuste aux erreurs binaires (0,1 + 0,2). */
export const rnd = (x: number, d = 0): number => {
  const k = 10 ** d;
  return Math.round((x + Math.sign(x) * 1e-12) * k) / k;
};

export const gcd = (a: number, b: number): number => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
};

/** Nombre au format français. `d` impose le nombre de décimales. */
export function nf(x: number | string, d?: number): string {
  if (typeof x === 'string') return x;
  x = d !== undefined ? rnd(x, d) : rnd(x, 6);
  const neg = x < 0;
  x = Math.abs(x);
  let [i, f] = (d !== undefined ? x.toFixed(d) : String(x)).split('.');
  if (String(x).includes('e')) {
    i = x.toFixed(0);
    f = '';
  }
  i = i.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
  return (neg ? '−' : '') + i + (f ? ',' + f : '');
}

/** « = » si la valeur arrondie à d décimales est exacte, « ≈ » sinon. */
export const egal = (v: number, d = 2): '=' | '≈' => (Math.abs(v - rnd(v, d)) < 1e-9 ? '=' : '≈');

/** Pourcentage écrit à partir d'une proportion. */
export const pct = (v: number, d = 2): string => nf(rnd(v * 100, d)) + '\u00a0%';

/** Échappement HTML. */
export const esc = (s: unknown): string =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

/** Fraction irréductible [n, d]. */
export const reduit = (n: number, d: number): [number, number] => {
  const g = gcd(n, d);
  const s = d < 0 ? -1 : 1;
  return [(s * n) / g, (s * d) / g];
};
