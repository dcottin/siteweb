/** Figures des propriétés et des exemples du cours de géométrie. Chaque point cité dans le texte est nommé sur la figure. */
import { ci, CL, fg, INK, K, ln, rc, sect, tt, VIO } from '../../engine/svg';
import { cote, emboite, papillon, poly, rectangle, sur } from './triangle';

type P = [number, number];
const pt = (p: P, n: string, dx = 0, dy = -9, c: string = INK): string => ci(p[0], p[1], 3.5, c) + tt(p[0] + dx, p[1] + dy, n, c, 15);
const R2 = Math.PI / 180;
/** petit trait de codage au milieu d'un segment */
const code = (a: P, b: P, n = 1, c: string = K[4]): string => {
  const m = sur(a, b, 0.5), l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: P = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  return Array.from({ length: n }, (_, i) => {
    const x = m[0] + u[0] * (i - (n - 1) / 2) * 6, y = m[1] + u[1] * (i - (n - 1) / 2) * 6;
    return ln(x - u[1] * 7, y + u[0] * 7, x + u[1] * 7, y - u[0] * 7, c, 2.6);
  }).join('');
};
/** angle droit en p, de côtés dirigés vers a et vers b */
const droit = (p: P, a: P, b: P, t = 12): string => {
  const d = (q: P): P => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [((q[0] - p[0]) / l) * t, ((q[1] - p[1]) / l) * t]; };
  const u = d(a), v = d(b);
  return `<path d="M${p[0] + u[0]} ${p[1] + u[1]} l${v[0]} ${v[1]} l${-u[0]} ${-u[1]}" fill="none" stroke="${INK}" stroke-width="2"/>`;
};

/* ---------- Thalès ---------- */
export const thales = () => fg(176, emboite(0.5), 'Triangle ABC, M sur [AB], N sur [AC], (MN) parallèle à (BC)');
export const thalesEx = () => fg(184, emboite(1 / 3, { AM: '3 cm', MN: '4 cm', BC: '?' }) + tt(36, 84, 'AB = 9 cm', K[1], 14), 'Triangle ABC : AM = 3 cm, AB = 9 cm, MN = 4 cm');
export const pap = () => fg(164, papillon(0.7), 'Les droites (BM) et (CN) se coupent en A ; (BC) et (MN) sont parallèles');
export const papEx = () => fg(164, papillon(2 / 3, { AM: '6 cm', AB: '9 cm', MN: '4 cm', BC: '?' }), 'Configuration papillon : AM = 6 cm, AB = 9 cm, MN = 4 cm');
export const recip = () => fg(176, emboite(0.5), 'Les points A, M, B et les points A, N, C sont alignés dans le même ordre');
export const recipEx = () => fg(184, emboite(2 / 3, { AM: '4 cm', AN: '6 cm' }) + tt(40, 88, 'AB = 6 cm', K[1], 14) + tt(304, 88, 'AC = 9 cm', K[1], 14), 'AM = 4 cm, AB = 6 cm, AN = 6 cm, AC = 9 cm');

/* ---------- triangle rectangle ---------- */
export const pyth = () => fg(166, rectangle(35, {}, { arc: false }), 'Triangle ABC rectangle en B, d’hypoténuse [AC]');
export const pythEx = () => fg(166, rectangle(36.87, { AB: '3 cm', BC: '4 cm', AC: '?' }, { l: 150, arc: false }), 'Triangle ABC rectangle en B : AB = 3 cm, BC = 4 cm');
export const pythRecEx = () => {
  const B: P = [80, 138], A: P = [80, 42], C: P = [208, 138];
  return fg(166, poly([A, B, C], '#F7F6FF', INK, 3) + tt(68, 144, 'B') + tt(78, 34, 'A') + tt(222, 144, 'C') + cote(A, B, C, '6 cm', K[2]) + cote(B, C, A, '8 cm', K[1]) + cote(A, C, B, '10 cm', K[4]), 'Triangle ABC : AB = 6 cm, BC = 8 cm, AC = 10 cm');
};
export const cosin = () => fg(166, rectangle(35, { BC: 'côté adjacent', AC: 'hypoténuse' }), 'Triangle ABC rectangle en B : côté adjacent à l’angle en C et hypoténuse');
export const cosEx = () => fg(166, rectangle(36.87, { BC: '4 cm', AC: '5 cm' }, { l: 150 }), 'Triangle ABC rectangle en B : BC = 4 cm, AC = 5 cm');
export const trigo = () => fg(166, rectangle(35, { AB: 'opposé', BC: 'adjacent', AC: 'hypoténuse' }, { x: 90 }), 'Triangle ABC rectangle en B : côtés nommés par rapport à l’angle en C');
export const trigoEx = () => fg(192, rectangle(60, { BC: '?', AC: '10 cm', c: '' }, { l: 158, x: 110, y: 164 }) + tt(139, 156, '60°', VIO, 13), 'Triangle ABC rectangle en B : AC = 10 cm, angle en C de 60°');
export const longEx = () => fg(166, rectangle(35, { AB: '?', AC: '8 cm', c: '35°' }), 'Triangle ABC rectangle en B : AC = 8 cm, angle en C de 35°');
export const angleEx = () => fg(166, rectangle(36.87, { AB: '3 cm', BC: '4 cm', c: '?' }, { l: 150 }), 'Triangle ABC rectangle en B : AB = 3 cm, BC = 4 cm, angle en C inconnu');

/* ---------- angles ---------- */
const paralleles = (a: string, b: string, corr: string): string => {
  const ang = 65, k = 1 / Math.tan(ang * R2), y1 = 52, y2 = 122, x1 = 190, x2 = x1 - (y2 - y1) * k;
  return (
    sect(x1, y1, 28, 180, 180 + ang, VIO, 0.45) + sect(x2, y2, 28, 0, ang, VIO, 0.45) + (corr ? sect(x1, y1, 28, 0, ang, K[3], 0.4) : '') +
    ln(40, y1, 300, y1, K[1], 3.5) + ln(40, y2, 300, y2, K[1], 3.5) + ln(x1 + 40 * k, y1 - 40, x2 - 34 * k, y2 + 34, K[2], 3.5) +
    tt(316, y1 + 5, '(d)', K[1], 14) + tt(318, y2 + 5, '(d′)', K[1], 14) + tt(x1 - 42, y1 + 24, a, VIO, 14) + tt(x2 + 44, y2 - 10, b, VIO, 14) + (corr ? tt(x1 + 44, y1 - 10, corr, K[3], 14) : '')
  );
};
export const angles = () => fg(166, paralleles('1', '2', '3'), 'Deux droites parallèles et une sécante : les angles 1 et 2 sont alternes internes, les angles 2 et 3 sont correspondants');
export const anglesEx = () => fg(166, paralleles('65°', '?', ''), 'Deux droites parallèles et une sécante : deux angles alternes internes');
export const opposes = (a = '1', b = '2', c = '3', d = '4') => {
  const O: P = [170, 80], t = 20 * R2, L = 130, q = (s: number, v: number): P => [O[0] + s * L * Math.cos(t), O[1] + v * L * Math.sin(t)];
  return fg(160, sect(...O, 42, -20, 20, VIO, 0.45) + sect(...O, 42, 160, 200, VIO, 0.45) + sect(...O, 26, 20, 160, K[3], 0.35) + sect(...O, 26, 200, 340, K[3], 0.35) + ln(...q(-1, -1), ...q(1, 1), K[1], 3.5) + ln(...q(-1, 1), ...q(1, -1), K[2], 3.5) + tt(230, 85, a, VIO, 15) + tt(110, 85, b, VIO, 15) + tt(170, 42, c, K[3], 15) + tt(170, 128, d, K[3], 15), 'Deux droites qui se coupent forment quatre angles');
};
export const opposesEx = () => opposes('40°', '?', '?', '?');
const triangle = (a: number, c: number, La: string, Lb: string, Lc: string, egal = false): string => {
  // angles en B (a) et en C (c), base [BC]
  const B: P = [70, 142], C: P = [270, 142], h = 200 / (1 / Math.tan(a * R2) + 1 / Math.tan(c * R2)), s = Math.min(1, 108 / h), w = 200 * s, b: P = [170 - w / 2, 142], k: P = [170 + w / 2, 142], A: P = [b[0] + (h * s) / Math.tan(a * R2), 142 - h * s];
  void B; void C;
  return poly([A, b, k], '#F7F6FF', INK, 3) + sect(...b, 24, 0, a, VIO, 0.4) + sect(...k, 24, 180 - c, 180, VIO, 0.4) + sect(...A, 22, 180 + a, 360 - c, K[2], 0.4) + tt(A[0], A[1] - 8, 'A') + tt(b[0] - 13, 148, 'B') + tt(k[0] + 13, 148, 'C') + tt(b[0] + Math.min(42, w / 3.1), 134, Lb, VIO, 14) + tt(k[0] - Math.min(42, w / 4), 134, Lc, VIO, 14) + tt(A[0] + 2, A[1] + 42, La, K[2], 14) + (egal ? code(A, b) + code(A, k) : '');
};
export const somme = () => fg(160, triangle(65, 50, '1', '2', '3'), 'Les trois angles d’un triangle ABC');
export const sommeEx = () => fg(160, triangle(70, 60, '50°', '70°', '?'), 'Triangle ABC : angle en A de 50°, angle en B de 70°');
export const isoEx = () => fg(160, triangle(50, 50, '?', '50°', '?', true), 'Triangle ABC isocèle en A : angle en B de 50°');
export const ineg = () => fg(160, triangle(55, 38, '', '', ''), 'Triangle ABC');

/* ---------- segments et symétries ---------- */
export const media = (ex = false) => {
  const u = 17, h = 4.9 * u, A: P = [85, 104], B: P = [85 + 10 * u, 104], I: P = [170, 104], M: P = [170, 104 - h], N: P = [170, 104 + h];
  const arc = (o: P, s: number, v: number) => { const a0 = Math.atan2(h, 5 * u) / R2, f = (d: number): P => [o[0] + s * 7 * u * Math.cos(d * R2), o[1] - v * 7 * u * Math.sin(d * R2)], p = f(a0 - 8), q = f(a0 + 8); return `<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)} A${7 * u} ${7 * u} 0 0 ${s * v > 0 ? 0 : 1} ${q[0].toFixed(1)} ${q[1].toFixed(1)}" fill="none" stroke="${K[1]}" stroke-width="2.4"/>`; };
  return fg(208, (ex ? arc(A, 1, 1) + arc(A, 1, -1) + arc(B, -1, 1) + arc(B, -1, -1) : ln(...A, ...M, K[1], 2.4, '6 5') + ln(...B, ...M, K[1], 2.4, '6 5') + code(A, M, 2, K[1]) + code(B, M, 2, K[1])) + ln(170, 6, 170, 202, K[4], 3) + ln(...A, ...B, INK, 3.5) + (ex ? '' : code(A, I) + code(I, B) + droit(I, B, M)) + pt(A, 'A', -12, 5) + pt(B, 'B', 12, 5) + pt(M, 'M', 14, -4) + (ex ? pt(N, 'N', 14, 10) : ''), ex ? 'Deux arcs de centres A et B se coupent en M et en N' : 'M est sur la médiatrice de [AB] : MA = MB');
};
export const mediaEx = () => media(true);
export const axiale = (ex = false) => {
  const A: P = [80, 76], B: P = [260, 76], I: P = [170, 76];
  return fg(150, ln(170, 8, 170, 142, K[4], 3) + tt(188, 138, '(d)', K[4], 14) + ln(...A, ...B, INK, 2.6, '7 5') + code(A, I) + code(I, B) + droit(I, B, [170, 10]) + pt(A, 'A', -13, 5) + pt(B, 'B', 13, 5) + (ex ? tt(125, 62, '3 cm', K[1], 14) : ''), 'B est le symétrique de A par rapport à la droite (d)');
};
export const axialeEx = () => axiale(true);
export const centrale = (ex = false) => {
  const A: P = [70, 110], B: P = [270, 40], O: P = [170, 75];
  return fg(140, ln(...A, ...B, INK, 3) + code(A, O) + code(O, B) + pt(A, 'A', -12, 6) + pt(B, 'B', 13, 2) + pt(O, 'O', 4, 22, K[4]) + (ex ? tt(104, 76, '4 cm', K[1], 14) : ''), 'O est le milieu de [AB]');
};
export const centraleEx = () => centrale(true);

/* ---------- quadrilatères ---------- */
export const parallelo = () => {
  const A: P = [110, 34], B: P = [280, 34], C: P = [230, 124], D: P = [60, 124], O = sur(A, C, 0.5);
  return fg(150, poly([A, B, C, D], CL[1], K[1], 3) + ln(...A, ...C, K[4], 2.2, '6 5') + ln(...B, ...D, K[2], 2.2, '6 5') + code(A, B) + code(D, C) + code(A, D, 2) + code(B, C, 2) + tt(106, 25, 'A') + tt(284, 25, 'B') + tt(240, 138, 'C') + tt(50, 138, 'D') + pt(O, 'O', 0, 20, INK), 'Parallélogramme ABCD de centre O');
};
export const paralleloEx = () => {
  const A: P = [110, 24], B: P = [280, 24], C: P = [230, 124], D: P = [60, 124];
  return fg(154, poly([A, B, C, D], CL[1], K[1], 3) + ln(...A, 110, 124, K[2], 3, '7 5') + droit([110, 124], [200, 124], A) + tt(145, 146, '8 cm', K[1], 14) + tt(118, 84, '5 cm', K[2], 14, 1, 'start'), 'Parallélogramme de base 8 cm et de hauteur 5 cm');
};
export const losangeCode = () => {
  const A: P = [170, 14], B: P = [270, 74], C: P = [170, 134], D: P = [70, 74];
  return fg(148, poly([A, B, C, D], CL[1], K[1], 3) + code(A, B) + code(B, C) + code(C, D) + code(D, A), 'Quadrilatère dont les quatre côtés portent le même codage');
};
export const diagonales = (ex = false) => {
  const A: P = [80, 28], B: P = [250, 28], C: P = [250, 124], D: P = [80, 124];
  return fg(150, poly([A, B, C, D], CL[1], K[1], 3) + ln(...A, ...C, K[4], 2.6) + ln(...B, ...D, K[2], 2.6) + tt(68, 24, 'A') + tt(263, 24, 'B') + tt(263, 138, 'C') + tt(68, 138, 'D') + (ex ? '' : pt(sur(A, C, 0.5), 'O', 0, 20)), 'Quadrilatère ABCD et ses deux diagonales');
};
export const diagonalesEx = () => diagonales(true);

/* ---------- triangles égaux, semblables ---------- */
const deux = (k: number, L: string[], cod: boolean): string => {
  const u = 13, B: P = [26, 128], C: P = [26 + 7 * u, 128], A: P = [26 + 2.72 * u, 128 - 4.2 * u], w = k * u, E: P = [186 - (k > 1 ? 20 : 0), 128], F: P = [E[0] + 7 * w, 128], D: P = [E[0] + 2.72 * w, 128 - 4.2 * w];
  return poly([A, B, C], CL[1], K[1], 3) + poly([D, E, F], CL[2], K[2], 3) + tt(A[0], A[1] - 8, 'A') + tt(B[0] - 10, 142, 'B') + tt(C[0] + 10, 142, 'C') + tt(D[0], D[1] - 8, 'D') + tt(E[0] - 10, 142, 'E') + tt(F[0] + 8, 142, 'F') +
    (cod ? code(A, B) + code(D, E) + code(B, C, 2) + code(E, F, 2) + code(A, C, 3) + code(D, F, 3) : '') +
    (L[0] ? cote(A, B, C, L[0], K[1], 12) : '') + (L[1] ? tt((B[0] + C[0]) / 2, 146, L[1], K[1], 14) : '') + (L[2] ? cote(D, E, F, L[2], K[2], 12) : '') + (L[3] ? tt((E[0] + F[0]) / 2, 146, L[3], K[2], 14) : '');
};
export const egaux = () => fg(152, deux(1, [], true), 'Triangles ABC et DEF dont les côtés sont égaux deux à deux');
export const semblables = () => fg(152, deux(1.6, [], false), 'Triangles semblables ABC et DEF');
export const semblablesEx = () => fg(152, deux(1.6, ['', '6 cm', '', '?'], false) + tt(18, 84, '4 cm', K[1], 13) + tt(160, 78, '10 cm', K[2], 13), 'Triangles semblables : AB = 4 cm, DE = 10 cm, BC = 6 cm');

/* ---------- aires, sections ---------- */
export const rect = (L: string, l: string) => () => fg(140, rc(90, 20, 160, 90, CL[1], 1, 2, K[1]) + tt(170, 130, L, K[1], 15) + tt(262, 70, l, K[2], 15, 1, 'start'), `Rectangle de ${L} sur ${l}`);
export const triAire = () => fg(160, poly([[130, 24], [70, 124], [262, 124]], CL[1], K[1], 3) + ln(130, 24, 130, 124, K[2], 3, '7 5') + droit([130, 124], [200, 124], [130, 24]) + tt(166, 146, '8 cm', K[1], 14) + tt(138, 90, '5 cm', K[2], 14, 1, 'start'), 'Triangle de base 8 cm et de hauteur 5 cm');
export const homoEx = () => fg(110, ln(20, 50, 325, 50, K[5], 2) + pt([240, 50], 'O', 0, -10, K[4]) + pt([290, 50], 'M', 0, -10, K[1]) + pt([90, 50], 'M′', 0, -10, K[2]) + tt(265, 76, '2 cm', K[1], 14) + tt(165, 76, '6 cm', K[2], 14), 'O est entre M et M′ : OM = 2 cm, OM′ = 6 cm');
