/** Figures cotées construites à partir de points : triangles, quadrilatères, solides, repères. */
import { CL, GRIS, K, NUIT, angle, ci, cote, cylindre, figure, ln, mot, pave, poly, rc, sect, vers } from './schemas';
import { plan } from '../content/filieres/figures';

export type Pt = [number, number];
export interface Geo {
  /** points nommés, en unités de la figure, ordonnée vers le haut ; un nom qui commence par « . » n'est pas écrit */
  p: Record<string, Pt>;
  /** polygones pleins, « A B C » */
  f?: string[];
  /** segments « A B » : mesure écrite à côté ; préfixe « - » en pointillé, « > » flèche, « + » trait fort */
  s?: Record<string, string>;
  /** mesures écrites le long d'un côté déjà tracé */
  l?: Record<string, string>;
  /** angles « B A C » (sommet au milieu) */
  a?: Record<string, string>;
  /** angles droits */
  d?: string[];
  /** codages de longueurs égales */
  c?: Record<string, number>;
  /** cercles [centre, rayon] */
  o?: [string, number][];
  /** largeur et hauteur disponibles */
  w?: number;
  h?: number;
  x?: number;
  y?: number;
  c0?: number;
  /** rayon des arcs d'angle */
  ra?: number;
}
const n2 = (v: number) => +v.toFixed(1);
export interface Trace { b: string; h: number; P: Record<string, Pt>; k: number }
export function tracer(g: Geo): Trace {
  const w = g.w ?? 236, h = g.h ?? 128, x = g.x ?? 0, l = g.w ? g.w + 104 : 340, y = g.y ?? 0, N = Object.keys(g.p), c0 = g.c0 ?? 1;
  const ex: Pt[] = [...Object.values(g.p), ...(g.o ?? []).flatMap(([c, r]) => [[g.p[c][0] - r, g.p[c][1] - r], [g.p[c][0] + r, g.p[c][1] + r]] as Pt[])];
  const X0 = Math.min(...ex.map((p) => p[0])), X1 = Math.max(...ex.map((p) => p[0])), Y0 = Math.min(...ex.map((p) => p[1])), Y1 = Math.max(...ex.map((p) => p[1]));
  const k = Math.min(w / Math.max(1e-9, X1 - X0), h / Math.max(1e-9, Y1 - Y0)), ox = x + (l - (X1 - X0) * k) / 2;
  const P: Record<string, Pt> = Object.fromEntries(N.map((n) => [n, [n2(ox + (g.p[n][0] - X0) * k), n2(y + 26 + (Y1 - g.p[n][1]) * k)]]));
  const G: Pt = [N.reduce((s, n) => s + P[n][0], 0) / N.length, N.reduce((s, n) => s + P[n][1], 0) / N.length];
  const u = (t: string) => t.split(' ').map((n) => P[n]);
  let b = '';
  for (const [c, r] of g.o ?? []) b += `<circle cx="${P[c][0]}" cy="${P[c][1]}" r="${n2(r * k)}" fill="#fff" stroke="${K[1]}" stroke-width="2.6"/>`;
  (g.f ?? []).forEach((t, i) => (b += poly(u(t), CL[i ? (c0 % 3) + 1 : c0], K[i ? (c0 % 3) + 1 : c0], 2.8)));
  const mesure = (A: Pt, B: Pt, t: string, c: string) => {
    if (!t) return '';
    const m: Pt = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
    let q: Pt = [-(B[1] - A[1]) / L, (B[0] - A[0]) / L];
    const s = (m[0] - G[0]) * q[0] + (m[1] - G[1]) * q[1];
    if (s < -2 || (Math.abs(s) <= 2 && q[1] > 0)) q = [-q[0], -q[1]];
    const a = q[0] > 0.35 ? 'start' : q[0] < -0.35 ? 'end' : 'middle';
    return mot(m[0] + q[0] * 9, m[1] + q[1] * (a === 'middle' ? 14 : 10) + 4.5, t, { c, a, z: 13.5, h: true });
  };
  for (const [t, v] of Object.entries(g.s ?? {})) {
    const m = t[0], [A, B] = u(t.replace(/^[-+>]/, '')), c = m === '-' ? GRIS : m === '>' || m === '+' ? K[2] : NUIT;
    b += m === '>' ? vers(...A, ...B, c, 3) : ln(...A, ...B, c, m === '+' ? 4 : 2.4, m === '-' ? '6 5' : undefined);
    b += mesure(A, B, v, m === '-' ? K[4] : c);
  }
  for (const [t, v] of Object.entries(g.a ?? {})) {
    const [A, S, B] = u(t), d = (q: Pt) => (Math.atan2(S[1] - q[1], q[0] - S[0]) * 180) / Math.PI;
    let [p, q] = [d(A), d(B)];
    if (((q - p + 360) % 360) > 180) [p, q] = [q, p];
    const e = (q - p + 360) % 360, r = e < 35 ? 34 : (g.ra ?? 24), m = ((p + e / 2) * Math.PI) / 180, R = r + (e < 35 ? 20 : g.ra ? 13 : 16);
    b += angle(...S, r, p, p + e) + (v ? mot(S[0] + R * Math.cos(m), S[1] - R * Math.sin(m) + 5, v, { c: K[2], z: 13, h: true }) : '');
  }
  for (const t of g.d ?? []) {
    const [A, S, B] = u(t), v = (q: Pt): Pt => { const L = Math.hypot(q[0] - S[0], q[1] - S[1]); return [((q[0] - S[0]) / L) * 11, ((q[1] - S[1]) / L) * 11]; }, [p, q] = [v(A), v(B)];
    b += `<path d="M${n2(S[0] + p[0])} ${n2(S[1] + p[1])} L${n2(S[0] + p[0] + q[0])} ${n2(S[1] + p[1] + q[1])} L${n2(S[0] + q[0])} ${n2(S[1] + q[1])}" fill="none" stroke="${K[4]}" stroke-width="2"/>`;
  }
  for (const [t, n] of Object.entries(g.c ?? {})) {
    const [A, B] = u(t), L = Math.hypot(B[0] - A[0], B[1] - A[1]), e: Pt = [(B[0] - A[0]) / L, (B[1] - A[1]) / L];
    for (let i = 0; i < n; i++) { const X = (A[0] + B[0]) / 2 + e[0] * (i - (n - 1) / 2) * 5, Y = (A[1] + B[1]) / 2 + e[1] * (i - (n - 1) / 2) * 5; b += ln(n2(X - e[1] * 6), n2(Y + e[0] * 6), n2(X + e[1] * 6), n2(Y - e[0] * 6), K[4], 2.4); }
  }
  for (const [t, v] of Object.entries(g.l ?? {})) { const [A, B] = u(t); b += mesure(A, B, v, K[4]); }
  const bord = new Set((g.f ?? []).join(' ').split(' '));
  for (const n of N) {
    if (n[0] === '.') continue;
    const [X, Y] = P[n], L = Math.hypot(X - G[0], Y - G[1]), e: Pt = L < 6 ? [0, -1] : [(X - G[0]) / L, (Y - G[1]) / L];
    b += (bord.has(n) ? '' : ci(X, Y, 3.6, NUIT)) + mot(X + e[0] * 14, Y + e[1] * 13 + 5, n, { z: 15, h: true });
  }
  return { b, h: 26 + (Y1 - Y0) * k + 24, P, k };
}
export const geo = (g: Geo, l = 'Figure cotée', plus: (t: Trace) => string = () => ''): string => { const t = tracer(g); return figure(Math.ceil(y0(g) + t.h), t.b + plus(t), l); };
const y0 = (g: Geo) => g.y ?? 0;
/** deux figures côte à côte */
export const duo = (a: Geo, b: Geo, l = 'Deux figures', H = 104, plus = ''): string => {
  const A = tracer({ w: 96, h: H, ra: 13, ...a, x: -15 }), h = Math.max(A.h, tracer({ w: 96, h: H, ...b }).h), B = tracer({ w: 96, h: H, ra: 13, ...b, x: 155, c0: b.c0 ?? 2 });
  return figure(Math.ceil(h), A.b + B.b + plus, l);
};
const rad = (d: number) => (d * Math.PI) / 180;
/** triangle ABC de côtés AB, BC, CA, avec [BC] horizontal */
export const cotes3 = (AB: number, BC: number, CA: number, n = 'ABC'): Record<string, Pt> => {
  const x = (AB * AB + BC * BC - CA * CA) / (2 * BC), y = Math.sqrt(Math.max(0, AB * AB - x * x));
  return { [n[0]]: [x, y], [n[1]]: [0, 0], [n[2]]: [BC, 0] };
};
/** triangle ABC d'angles B et C, avec BC = 1 */
export const angles3 = (B: number, C: number, n = 'ABC'): Record<string, Pt> => { const y = 1 / (1 / Math.tan(rad(B)) + 1 / Math.tan(rad(C))); return { [n[0]]: [y / Math.tan(rad(B)), y], [n[1]]: [0, 0], [n[2]]: [1, 0] }; };
/** parallélogramme ABCD : AB horizontal, angle A */
export const parallelo = (AB: number, AD: number, A: number): Record<string, Pt> => { const u: Pt = [AD * Math.cos(rad(A)), AD * Math.sin(rad(A))]; return { A: [0, 0], B: [AB, 0], C: [AB + u[0], u[1]], D: u }; };
export const rectP = (L: number, l: number, n = 'ABCD'): Record<string, Pt> => ({ [n[0]]: [0, 0], [n[1]]: [L, 0], [n[2]]: [L, l], [n[3]]: [0, l] });
/** rectangle sans noms de sommets, cotes sur deux côtés */
export const R4 = (L: number, l: number, tL: string, tl: string): Geo => ({ p: { '.a': [0, 0], '.b': [L, 0], '.c': [L, l], '.d': [0, l] }, f: ['.a .b .c .d'], l: { '.a .b': tL, '.b .c': tl }, d: ['.b .a .d'] });
export const T3 = (p: Record<string, Pt>, l: Geo['l'], g: Partial<Geo> = {}): Geo => ({ p, f: [Object.keys(p).slice(0, 3).join(' ')], l, ...g });

/* ---------- solides ---------- */
export const boule = (x: number, y: number, r: number, t = '', c = 1): string =>
  `<circle cx="${x}" cy="${y}" r="${n2(r)}" fill="${CL[c]}" stroke="${K[c]}" stroke-width="2.6"/><path d="M${n2(x - r)} ${y} A${n2(r)} ${n2(r * 0.28)} 0 0 0 ${n2(x + r)} ${y}" fill="none" stroke="${K[c]}" stroke-width="1.6"/><path d="M${n2(x - r)} ${y} A${n2(r)} ${n2(r * 0.28)} 0 0 1 ${n2(x + r)} ${y}" fill="none" stroke="${K[c]}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
  ci(x, y, 3, NUIT) + (t ? cote(x, y, x + r, y, t) : '');
/** cône : centre de la base (x ; y), sommet en haut, ou en bas si `inv` */
export const cone = (x: number, y: number, r: number, h: number, t: { r?: string; h?: string; g?: string } = {}, inv = false, c = 2): string => {
  const e = r * 0.28, s = inv ? y + h : y - h;
  return `<path d="M${n2(x - r)} ${y} L${x} ${n2(s)} L${n2(x + r)} ${y}" fill="${CL[c]}" stroke="${K[c]}" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="${x}" cy="${y}" rx="${n2(r)}" ry="${n2(e)}" fill="${inv ? '#fff' : CL[c]}" stroke="${K[c]}" stroke-width="2.4"/>` +
    ln(x, y, x, n2(s), GRIS, 1.6, '5 4') + (t.r ? ln(x, y, n2(x + r), y, K[4], 2) + mot(x + r + 6, y + (inv ? -4 : 9), t.r, { c: K[4], a: 'start' }) : '') + (t.h ? cote(x - r - 10, y, x - r - 10, s, t.h, { a: 'end', dx: -6 }) : '') + (t.g ? mot(x + r / 2 + 9, (y + s) / 2 - 2, t.g, { c: K[4], a: 'start' }) : '');
};
/** pyramide à base carrée : coin avant gauche (x ; y) */
export const pyramide = (x: number, y: number, a: number, h: number, t: { a?: string; h?: string } = {}, c = 1, coupe = 0): string => {
  const u = a * 0.42, v = a * 0.3, O: Pt = [x + (a + u) / 2, y - v / 2], S: Pt = [O[0], O[1] - h], B: Pt[] = [[x, y], [x + a, y], [x + a + u, y - v], [x + u, y - v]], q = (p: Pt): Pt => [S[0] + (p[0] - S[0]) * coupe, S[1] + (p[1] - S[1]) * coupe];
  return poly([B[0], B[1], S], CL[c], K[c]) + poly([B[1], B[2], S], CL[c], K[c]) + [[B[0], B[3]], [B[3], B[2]], [B[3], S]].map(([p, r]) => ln(p[0], p[1], r[0], r[1], K[c], 1.5, '5 4')).join('') + ln(O[0], O[1], S[0], S[1], GRIS, 1.6, '5 4') +
    (coupe ? poly(B.map(q), CL[2], K[2], 2.4) : '') + (t.a ? cote(x, y + 9, x + a, y + 9, t.a, { dy: 17 }) : '') + (t.h ? cote(x + a + u + 10, O[1], x + a + u + 10, S[1], t.h) : '');
};
/** prisme droit à base triangulaire, posé sur une face */
export const prisme = (x: number, y: number, a: number, h: number, L: number, t: { a?: string; b?: string; L?: string } = {}, c = 3, som = 0.5): string => {
  const u = L * 0.78, v = L * 0.36, A: Pt = [x, y], B: Pt = [x + a, y], C: Pt = [x + a * som, y - h], q = (p: Pt): Pt => [p[0] + u, p[1] - v];
  return poly([C, q(C), q(B), B], '#fff', K[c]) + poly([A, B, C], CL[c], K[c]) + [[A, q(A)], [q(A), q(B)], [q(A), q(C)]].map(([p, r]) => ln(p[0], p[1], r[0], r[1], K[c], 1.5, '5 4')).join('') + (t.a ? cote(x, y + 9, x + a, y + 9, t.a, { dy: 17 }) : '') + (t.b ? mot(x + (a * som) / 2 - 8, y - h / 2, t.b, { c: K[4], a: 'end' }) : '') + (t.L ? cote(B[0] + 8, B[1] + 5, q(B)[0] + 8, q(B)[1] + 5, t.L, { dx: 8, dy: 12, a: 'start' }) : '');
};
const borne = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
/** pavé droit coté, centré dans la colonne [x ; x + l] */
export const pv = (L: number, l: number, h: number, t?: [string, string, string], x = 0, col = 340, H = 116, c = 1): { b: string; h: number } => {
  const e = Math.min((col - (t ? 84 : 20)) / (L + 0.56 * l), H / (h + 0.4 * l)), a = Math.max(16, L * e), p = borne(l * e * 0.8, 16, 90), z = Math.max(14, h * e), larg = a + p * 0.7 + (t ? 54 : 0);
  return { b: pave(x + (col - larg) / 2, H + 24, a, z, p, { f: c, t, cache: true }), h: H + 52 };
};
export const cyl = (r: number, h: number, t?: [string, string], x = 0, col = 340, H = 110, c = 2): string => { const f = Math.min((col - 76) / 2 / r, H / h, 62 / r), R = Math.max(13, r * f), z = Math.max(18, h * f); return cylindre(x + (col - (t ? 50 : 0)) / 2, H + 30, R, z, t, c); };
/** pavé formé de petits cubes */
export const cubes = (a: number, b: number, c: number, x: number, y: number, q: number): string => {
  const u = q * 0.5, v = q * 0.36, k = K[1];
  let s = poly([[x, y], [x + a * q, y], [x + a * q, y - c * q], [x, y - c * q]], CL[1], k) + poly([[x, y - c * q], [x + a * q, y - c * q], [x + a * q + b * u, y - c * q - b * v], [x + b * u, y - c * q - b * v]], '#fff', k) + poly([[x + a * q, y], [x + a * q + b * u, y - b * v], [x + a * q + b * u, y - b * v - c * q], [x + a * q, y - c * q]], CL[1], k);
  for (let i = 1; i < a; i++) s += ln(x + i * q, y, x + i * q, y - c * q, k, 1.3) + ln(x + i * q, y - c * q, x + i * q + b * u, n2(y - c * q - b * v), k, 1.3);
  for (let i = 1; i < c; i++) s += ln(x, y - i * q, x + a * q, y - i * q, k, 1.3) + ln(x + a * q, y - i * q, x + a * q + b * u, n2(y - i * q - b * v), k, 1.3);
  for (let i = 1; i < b; i++) s += ln(x + i * u, n2(y - c * q - i * v), x + a * q + i * u, n2(y - c * q - i * v), k, 1.3) + ln(x + a * q + i * u, n2(y - i * v), x + a * q + i * u, n2(y - i * v - c * q), k, 1.3);
  return s;
};
/* ---------- repères ---------- */
export interface Rep { s?: [string, string, string?][]; f?: string; pas?: number; nom?: boolean; vect?: [string, number, number][] }
/** points placés dans un repère orthonormé ; s : segments, « > » pour une flèche */
export const rep = (Q: [string, number, number][], o: Rep = {}): string => {
  const V = o.vect ?? [], xs = [...Q.map((q) => q[1]), ...V.map((q) => q[1]), 0], ys = [...Q.map((q) => q[2]), ...V.map((q) => q[2]), 0], x0 = Math.min(...xs) - (Math.min(...xs) < 0 ? 1 : 0), y0 = Math.min(...ys) - (Math.min(...ys) < 0 ? 1 : 0), y1 = Math.max(3, Math.max(...ys) + 1);
  let x1 = Math.max(4, Math.max(...xs) + 1); x1 = Math.max(x1, x0 + Math.ceil((y1 - y0) * 1.2));
  const h = 54 + ((y1 - y0) * 270) / (x1 - x0) + 12, P = Object.fromEntries(Q.map((q) => [q[0], [q[1], q[2]]])), F = o.f?.split(' ') ?? [];
  /* nom du point : à l'opposé des segments qui en partent */
  const nom = (n: string, x: number, y: number): Pt => { if (x === 0 && F.length + (o.s?.length ?? 0) > 0) return y === 0 ? [-12, -8] : [14, 16]; const V2 = [...(o.s ?? []).filter((z) => z[0] === n || z[1] === n).map((z) => P[z[0] === n ? z[1] : z[0]]), ...(F.includes(n) ? F.filter((m) => m !== n).map((m) => P[m]) : [])]; if (!V2.length) return [x < 0 ? -12 : 12, y < 0 ? 18 : -8]; const u = V2.reduce((s, p) => { const d = Math.hypot(p[0] - x, p[1] - y) || 1; return [s[0] + (p[0] - x) / d, s[1] + (p[1] - y) / d]; }, [0, 0]), L = Math.hypot(u[0], u[1]); return L < 0.3 ? [12, -8] : [(-u[0] / L) * 15, (u[1] / L) * 14 + 5]; };
  return figure(h, plan({ x0, x1, y0, y1, px: 1, py: 1, xn: 'x', yn: 'y', h, ...(x1 - x0 > 10 ? { lab: 2 } : {}) }, (X, Y) =>
    (o.f ? poly(o.f.split(' ').map((n) => [X(P[n][0]), Y(P[n][1])] as Pt), CL[1], K[1], 2.4) : '') +
    (o.s ?? []).map(([a, b, m]) => (m === '=' ? ln(X(1.6 * P[a][0] - 0.6 * P[b][0]), Y(1.6 * P[a][1] - 0.6 * P[b][1]), X(1.6 * P[b][0] - 0.6 * P[a][0]), Y(1.6 * P[b][1] - 0.6 * P[a][1]), K[2], 2.6) : m === '>' ? vers(X(P[a][0]), Y(P[a][1]), X(P[b][0]), Y(P[b][1]), K[1], 3) : ln(X(P[a][0]), Y(P[a][1]), X(P[b][0]), Y(P[b][1]), K[1], 2.6))).join('') +
    V.map(([n, x, y], k) => vers(X(0), Y(0), X(x), Y(y), K[k ? 2 : 1], 3) + mot(X(x / 2) + (k ? 12 : -10), Y(y / 2) + (k ? 16 : -8), n, { c: K[k ? 2 : 1], z: 17, h: true })).join('') +
    Q.map(([n, x, y], k) => ci(X(x), Y(y), 5, K[[4, 2, 3, 5][k % 4]]) + mot(X(x) + nom(n, x, y)[0], Y(y) + nom(n, x, y)[1], n, { c: K[[4, 2, 3, 5][k % 4]], z: 16, h: true })).join('')), 'Points placés dans un repère');
};
/** repère de l'espace : pavé construit sur les axes, points avec leurs traits de rappel */
export const esp = (o: { pave?: [number, number, number]; t?: [string, string, string]; pts?: [string, number, number, number][]; nom?: [string, string, string] }): string => {
  const Q = o.pts ?? [], B = o.pave ?? [0, 0, 0], M = [0, 1, 2].map((i) => Math.max(1, B[i], ...Q.map((q) => q[i + 1] as number))), e = Math.min(110 / M[0], 156 / M[1], 108 / M[2], 60), E = [Math.max(e, 44 / M[0]), Math.max(e, 46 / M[1]), Math.max(e, 40 / M[2])], O: Pt = [132, 142], [a, b, c] = B, f = (x: number, y: number, z: number): Pt => [n2(O[0] + y * E[1] - x * E[0] * 0.78), n2(O[1] - z * E[2] + x * E[0] * 0.5)];
  const ax = (q: Pt, t: string, dx: number, dy: number) => vers(...O, ...q) + mot(q[0] + dx, q[1] + dy, t, { z: 15 }), L = (p: Pt, q: Pt, k: string, d?: string) => ln(...p, ...q, k, 2.2, d), N = o.nom ?? ['_x', '_y', '_z'];
  const s = f(M[0] + 34 / E[0], 0, 0), s2: Pt = [Math.min(326, f(0, M[1], 0)[0] + 34), O[1]], s3: Pt = [O[0], f(0, 0, M[2])[1] - 20];
  return figure(Math.ceil(Math.max(s[1], ...Q.map((q) => f(q[1], q[2], 0)[1]), o.t ? f(a, b, 0)[1] + 8 : 0) + 16),
    (o.pave ? poly([f(a, 0, 0), f(a, b, 0), f(a, b, c), f(a, 0, c)], CL[1], K[1]) + poly([f(a, b, 0), f(0, b, 0), f(0, b, c), f(a, b, c)], CL[1], K[1]) + poly([f(0, 0, c), f(0, b, c), f(a, b, c), f(a, 0, c)], '#fff', K[1]) : '') + ax(s, N[0], -12, 4) + ax(s2, N[1], 0, 18) + ax(s3, N[2], -14, 8) +
    (o.t ? mot((f(a, b, 0)[0] + f(0, b, 0)[0]) / 2 + 8, (f(a, b, 0)[1] + f(0, b, 0)[1]) / 2 + 13, o.t[0], { a: 'start', c: K[4], h: true }) + mot((f(a, 0, 0)[0] + f(a, b, 0)[0]) / 2, f(a, 0, 0)[1] + 16, o.t[1], { c: K[4], h: true }) + mot(f(0, b, c)[0] + 7, (f(0, b, c)[1] + O[1]) / 2, o.t[2], { a: 'start', c: K[4], h: true }) : '') +
    Q.map(([n, x, y, z], k) => { const p = f(x, y, z), g = f(x, y, 0), C = K[[4, 2, 3][k % 3]]; return (o.pave ? '' : L(f(x, 0, 0), g, GRIS, '5 4') + L(g, f(0, y, 0), GRIS, '5 4') + L(g, p, C, '5 4')) + ci(...p, 5, C) + mot(p[0] + 13, p[1] - 5, n, { c: C, z: 15, h: true }); }).join('') + (Q.some((q) => q[0] === 'O') || !o.pave ? '' : mot(O[0] - 11, O[1] - 5, 'O', { z: 14, h: true })), 'Repère de l’espace');
};
/** disque partagé : [angle, texte] */
export const disque = (S: [number, string][], l = 'Diagramme circulaire', R = 74): string => {
  let a = 90, b = '', t = '';
  S.forEach(([d, s], k) => { const m = rad(a - d / 2); b += sect(170, 96, R, a - d, a, CL[(k % 4) + 1], 1, K[(k % 4) + 1]); const r = d < 50 ? R + 14 : R * 0.6, c = Math.cos(m); t += s.split('|').map((z, i, L) => mot(170 + r * c, 96 - r * Math.sin(m) + 5 + (i - (L.length - 1) / 2) * 16, z, { z: 13, a: d < 50 ? (c > 0.3 ? 'start' : c < -0.3 ? 'end' : 'middle') : 'middle' })).join(''); a -= d; });
  return figure(184, b + t, l);
};
/** parts égales côte à côte : [nombre de parts, nom, quantité] */
export const parts = (L: [number, string, string][], total = '', un = ''): string => {
  const n = Math.max(...L.map((z) => z[0])), q = Math.min(30, 190 / n);
  return figure(L.length * 38 + (total ? 26 : 4), L.map(([k, t, v], i) => mot(4, 24 + i * 38, t, { a: 'start', z: 13 }) + Array.from({ length: k }, (_, j) => rc(100 + j * q, 6 + i * 38, q - 2, 26, CL[i + 1], 1, 3, K[i + 1]) + (un && !i && !j ? mot(100 + q / 2, 24, un, { z: 12 }) : '')).join('') + (v ? mot(106 + k * q, 24 + i * 38, v, { a: 'start', c: K[4] }) : '')).join('') + (total ? mot(4, L.length * 38 + 18, total, { a: 'start' }) : ''), 'Parts égales');
};
export { angle, ci, cote, figure, ln, mot, poly, rc, sect, vers, K, CL, GRIS, NUIT };
