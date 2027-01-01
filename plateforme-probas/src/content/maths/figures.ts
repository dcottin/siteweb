/* Contenu migré depuis Maths en série (src/figures.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { rnd, nf, shuffle, FR, gcd } from './content';
/* ===== Figures et formes de questions (version 2) ===== */
export const INK: any = '#2B2A6B',
  VIO: any = '#5B4BDB',
  ORA: any = '#D9480F';
export const svg: any = (w?: any, h?: any, body?: any, label: any = 'Figure', max: any = 320) =>
  `<svg viewBox="0 0 ${w} ${h}" class="fig" style="max-width:${max}px" role="img" aria-label="${label}">${body}</svg>`;
export const tx: any = (x?: any, y?: any, s?: any, o: any = {}) =>
  `<text x="${x}" y="${y}" font-size="${o.s || 15}" font-weight="700" fill="${o.c || INK}" text-anchor="${o.a || 'middle'}">${s}</text>`;
export const ln: any = (x1?: any, y1?: any, x2?: any, y2?: any, c: any = INK, w: any = 2.2, d: any = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${d ? `stroke-dasharray="${d}"` : ''}/>`;
export const pg: any = (pts?: any, f: any = '#EEF0FF', c: any = INK) =>
  `<polygon points="${pts.map((p?: any) => p.join(',')).join(' ')}" fill="${f}" stroke="${c}" stroke-width="2.4" stroke-linejoin="round"/>`;

/* Repère gradué. o = {x0,x1,y0,y1 (valeurs), sx,sy (valeur d'un carreau), u (pixels par carreau), xn,yn, pts, lines, lx,ly (une étiquette tous les n carreaux)} */
export function repere(o?: any) {
  o = Object.assign({ sx: 1, sy: 1, u: 24, xn: 'x', yn: 'y', pts: [], lines: [], lx: 1, ly: 1 }, o);
  const nx: any = Math.round((o.x1 - o.x0) / o.sx),
    ny: any = Math.round((o.y1 - o.y0) / o.sy),
    ml: any = o.ml || 34,
    mt: any = 26,
    mb: any = 26,
    mr: any = o.mr || 34;
  const X: any = (v?: any) => ml + ((v - o.x0) / o.sx) * o.u,
    Y: any = (v?: any) => mt + ((o.y1 - v) / o.sy) * o.u,
    W: any = ml + nx * o.u + mr,
    H: any = mt + ny * o.u + mb;
  let b: any = '';
  for (let i: any = 0; i <= nx; i++) b += ln(ml + i * o.u, mt, ml + i * o.u, mt + ny * o.u, '#D6D3EE', 1);
  for (let j: any = 0; j <= ny; j++) b += ln(ml, mt + j * o.u, ml + nx * o.u, mt + j * o.u, '#D6D3EE', 1);
  const ax: any = Y(Math.max(o.y0, 0)),
    ay: any = X(Math.max(o.x0, 0)),
    xe: any = ml + nx * o.u + 9,
    yt: any = mt - 9;
  b +=
    ln(ml, ax, xe, ax) +
    `<path d="M${xe + 5} ${ax} l-9 -4.5 v9 z" fill="${INK}"/>` +
    ln(ay, mt + ny * o.u, ay, yt) +
    `<path d="M${ay} ${yt - 5} l-4.5 9 h9 z" fill="${INK}"/>`;
  for (let i: any = 0; i <= nx; i++) {
    const v: any = rnd(o.x0 + i * o.sx, 4);
    if (i % o.lx === 0 && !(v === 0 && o.x0 < 0)) b += tx(X(v), ax + 16, nf(v), { s: 11.5 });
  }
  for (let j: any = 0; j <= ny; j++) {
    const v: any = rnd(o.y0 + j * o.sy, 4);
    if (j % o.ly === 0 && !(v === 0)) b += tx(ay - 6, Y(v) + 4, nf(v), { s: 11.5, a: 'end' });
  }
  if (o.x0 < 0) b += tx(ay - 7, ax + 15, '0', { s: 11.5 });
  b += tx(W - 2, ax - 8, o.xn, { s: 12, a: 'end' }) + tx(ay + 9, 11, o.yn, { s: 12, a: 'start' });
  const col: any = [VIO, ORA, '#0B8F6B'];
  o.lines.forEach((L?: any, i?: any) => {
    b += `<polyline points="${L.p.map((p?: any) => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="none" stroke="${L.c || col[i % 3]}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
    if (L.n) {
      const e: any = L.p[L.p.length - 1];
      b += tx(X(e[0]) - 4, Y(e[1]) - 7, L.n, { s: 13, c: L.c || col[i % 3], a: 'end' });
    }
  });
  o.pts.forEach((p?: any) => {
    b +=
      `<g stroke="${ORA}" stroke-width="2.6">${ln(X(p[0]) - 5, Y(p[1]) - 5, X(p[0]) + 5, Y(p[1]) + 5, ORA, 2.6)}${ln(X(p[0]) - 5, Y(p[1]) + 5, X(p[0]) + 5, Y(p[1]) - 5, ORA, 2.6)}</g>` +
      tx(X(p[0]) + 11, Y(p[1]) + (p[1] < 0 ? 18 : -7), p[2], { s: 15, c: ORA });
  });
  b += '<g class="mark"></g>';
  return {
    html: svg(W, H, b, 'Repère', o.max || Math.max(280, Math.min(380, W * 1.15))),
    geo: { ml, mt, u: o.u, x0: o.x0, y1: o.y1, sx: o.sx, sy: o.sy, nx, ny }
  };
}
export function droite({ a, n, step, lab, pts = [] }: any) {
  // n graduations à partir de a ; lab = indices étiquetés
  const u: any = 290 / n,
    X: any = (i?: any) => 22 + i * u;
  let b: any = ln(10, 45, 332, 45) + `<path d="M340 45 l-10 -5 v10 z" fill="${INK}"/>`;
  for (let i: any = 0; i <= n; i++) {
    const big: any = lab.includes(i);
    b += ln(X(i), big ? 36 : 40, X(i), big ? 54 : 50, INK, big ? 2.4 : 1.5);
    if (big) b += tx(X(i), 72, nf(a + i * step), { s: 14 });
  }
  pts.forEach((p?: any) => {
    b += `<circle cx="${X(p[0])}" cy="45" r="5" fill="${ORA}"/>` + tx(X(p[0]), 26, p[1], { c: ORA, s: 17 });
  });
  return { html: svg(345, 82, b + '<g class="mark"></g>', 'Droite graduée', 400), geo: { line: true, ml: 22, mt: 45, u, x0: a, sx: step, nx: n } };
}
export function barres(lab?: any, val?: any, yn?: any, xn?: any, step: any = 1) {
  const m: any = Math.max(...val),
    nT: any = Math.ceil(m / step) + 1,
    u: any = Math.min(26, 170 / nT),
    w: any = 46,
    H: any = nT * u;
  let b: any = '';
  for (let j: any = 0; j <= nT; j++)
    b += ln(36, 24 + H - j * u, 40 + lab.length * w, 24 + H - j * u, '#D6D3EE', 1) + tx(30, 28 + H - j * u, nf(j * step), { s: 11.5, a: 'end' });
  val.forEach((v?: any, i?: any) => {
    const h: any = (v / step) * u;
    b += `<rect x="${48 + i * w}" y="${24 + H - h}" width="28" height="${h}" rx="3" fill="${VIO}"/>` + tx(62 + i * w, 40 + H, lab[i], { s: 12 });
  });
  b +=
    ln(36, 24 + H, 48 + lab.length * w, 24 + H) +
    ln(36, 24 + H, 36, 14) +
    `<path d="M36 8 l-4.5 9 h9 z" fill="${INK}"/>` +
    tx(46, 14, yn, { s: 12, a: 'start' }) +
    tx(40 + (lab.length * w) / 2, 58 + H, xn, { s: 12 });
  return svg(Math.max(56 + lab.length * w, 210), 66 + H, b, 'Diagramme en barres', 340);
}
export function camembert(parts?: any, labels?: any) {
  // parts en %
  const col: any = ['#5B4BDB', '#FFC531', '#12A150', '#FF8A3D', '#22B8CF'];
  let a: any = -90,
    b: any = '';
  parts.forEach((p?: any, i?: any) => {
    const a2: any = a + p * 3.6,
      r: any = Math.PI / 180,
      x1: any = 85 + 70 * Math.cos(a * r),
      y1: any = 85 + 70 * Math.sin(a * r),
      x2: any = 85 + 70 * Math.cos(a2 * r),
      y2: any = 85 + 70 * Math.sin(a2 * r);
    b +=
      `<path d="M85 85 L${x1.toFixed(1)} ${y1.toFixed(1)} A70 70 0 ${p > 50 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${col[i]}" stroke="#fff" stroke-width="2"/><rect x="172" y="${30 + i * 26}" width="14" height="14" rx="3" fill="${col[i]}"/>` +
      tx(192, 42 + i * 26, labels[i], { s: 13, a: 'start' });
    a = a2;
  });
  return svg(320, 170, b, 'Diagramme circulaire', 330);
}
export const tab: any = (rows?: any) =>
  `<div class="tw"><table class="qt">${rows.map((r?: any) => `<tr>${r.map((c?: any, j?: any) => (j === 0 ? `<th>${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`).join('')}</table></div>`;
export const cite: any = (s?: any) => `<div class="cit">${s}</div>`;
export const RAC: any = (s?: any) => `<span class="rac">√<span>${s}</span></span>`;

/* Triangle quelconque avec angles (placés dans chaque coin) */
export function triAng([a, b, c]: any, [A, B, C]: any) {
  return svg(
    300,
    175,
    pg([
      [40, 140],
      [262, 140],
      [115, 28]
    ]) +
      tx(28, 154, A, { s: 17 }) +
      tx(276, 154, B, { s: 17 }) +
      tx(115, 20, C, { s: 17 }) +
      tx(68, 133, a, { c: ORA, s: 14 }) +
      tx(212, 133, b, { c: ORA, s: 14 }) +
      tx(118, 60, c, { c: ORA, s: 14 }),
    'Triangle',
    300
  );
}
/* Triangles emboîtés : A sommet, M sur [AB], N sur [AC] */
export function thalesFig(L: any = {}) {
  const A: any = [150, 24],
    B: any = [45, 170],
    C: any = [270, 170],
    t: any = 0.55,
    M: any = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t],
    N: any = [A[0] + (C[0] - A[0]) * t, M[1]];
  return svg(
    310,
    195,
    pg([A, B, C]) +
      ln(...M, ...N, ORA, 2.6) +
      tx(150, 17, 'A', { s: 17 }) +
      tx(32, 184, 'B', { s: 17 }) +
      tx(284, 184, 'C', { s: 17 }) +
      tx(M[0] - 14, M[1] + 2, 'M', { s: 17 }) +
      tx(N[0] + 14, N[1] + 2, 'N', { s: 17 }) +
      tx(155, M[1] - 7, L.MN || '', { s: 13, c: ORA }) +
      tx(157, 188, L.BC || '', { s: 13, c: VIO }),
    'Triangles emboîtés, (MN) parallèle à (BC)',
    310
  );
}
/* Triangle isocèle en C, longueurs égales codées */
export const isoFig: any = (a?: any) =>
  svg(
    300,
    185,
    pg([
      [60, 150],
      [240, 150],
      [150, 28]
    ]) +
      tick(60, 150, 150, 28) +
      tick(240, 150, 150, 28) +
      tx(46, 164, 'A', { s: 17 }) +
      tx(254, 164, 'B', { s: 17 }) +
      tx(150, 20, 'C', { s: 17 }) +
      tx(92, 143, a, { c: ORA, s: 14 }),
    'Triangle isocèle en C',
    280
  );
/* Codages */
export const tick: any = (x1?: any, y1?: any, x2?: any, y2?: any, n: any = 1) => {
  const mx: any = (x1 + x2) / 2,
    my: any = (y1 + y2) / 2,
    L: any = Math.hypot(x2 - x1, y2 - y1),
    dx: any = (x2 - x1) / L,
    dy: any = (y2 - y1) / L;
  let s: any = '';
  for (let i: any = 0; i < n; i++) {
    const k: any = (i - (n - 1) / 2) * 6;
    const cx: any = mx + dx * k,
      cy: any = my + dy * k;
    s += ln(cx - dy * 7, cy + dx * 7, cx + dy * 7, cy - dx * 7, ORA, 2.4);
  }
  return s;
};
export const sq: any = (x?: any, y?: any, dx?: any, dy?: any) => `<path d="M${x + dx} ${y} v${dy} h${-dx}" fill="none" stroke="${ORA}" stroke-width="2.2"/>`;
export const CODE: any = {
  isocele: [
    'un triangle isocèle',
    () =>
      pg([
        [70, 140],
        [210, 140],
        [140, 25]
      ]) +
      tick(70, 140, 140, 25) +
      tick(210, 140, 140, 25),
    'Deux côtés portent le même codage : ils ont la même longueur.'
  ],
  equilateral: [
    'un triangle équilatéral',
    () =>
      pg([
        [70, 145],
        [210, 145],
        [140, 24]
      ]) +
      tick(70, 145, 140, 24) +
      tick(210, 145, 140, 24) +
      tick(70, 145, 210, 145),
    'Les trois côtés portent le même codage : ils ont la même longueur.'
  ],
  rectangle_t: [
    'un triangle rectangle',
    () =>
      pg([
        [70, 30],
        [70, 140],
        [225, 140]
      ]) + sq(70, 140, 15, -15),
    'Un angle droit est codé.'
  ],
  carre: [
    'un carré',
    () =>
      pg([
        [85, 28],
        [195, 28],
        [195, 138],
        [85, 138]
      ]) +
      tick(85, 28, 195, 28) +
      tick(195, 28, 195, 138) +
      tick(195, 138, 85, 138) +
      tick(85, 138, 85, 28) +
      sq(85, 138, 14, -14),
    "Quatre côtés de même longueur et un angle droit : c'est un carré."
  ],
  losange: [
    'un losange',
    () =>
      pg([
        [140, 18],
        [220, 84],
        [140, 150],
        [60, 84]
      ]) +
      tick(140, 18, 220, 84) +
      tick(220, 84, 140, 150) +
      tick(140, 150, 60, 84) +
      tick(60, 84, 140, 18),
    "Quatre côtés de même longueur, sans angle droit codé : c'est un losange."
  ],
  rectangle_q: [
    'un rectangle',
    () =>
      pg([
        [50, 40],
        [230, 40],
        [230, 130],
        [50, 130]
      ]) +
      sq(50, 130, 14, -14) +
      sq(230, 130, -14, -14) +
      sq(50, 40, 14, 14),
    "Trois angles droits sont codés : c'est un rectangle."
  ],
  mediatrice: [
    'la médiatrice de [AB]',
    () =>
      ln(50, 100, 230, 100) +
      ln(140, 20, 140, 150, VIO, 2.6) +
      tick(50, 100, 140, 100) +
      tick(140, 100, 230, 100) +
      sq(140, 100, 14, -14) +
      tx(44, 122, 'A', { s: 17 }) +
      tx(236, 122, 'B', { s: 17 }) +
      tx(158, 32, '(d)', { c: VIO }),
    'La droite (d) est perpendiculaire à [AB] et passe par son milieu.'
  ]
};
export const codeFig: any = (k?: any) => svg(280, 165, CODE[k][1](), 'Figure codée', 280);
/* Solides */
export const SOL: any = {
  cube: [
    'un cube',
    () =>
      pg([
        [70, 55],
        [160, 55],
        [160, 145],
        [70, 145]
      ]) +
      pg(
        [
          [70, 55],
          [105, 25],
          [195, 25],
          [160, 55]
        ],
        '#DDE0FF'
      ) +
      pg(
        [
          [160, 55],
          [195, 25],
          [195, 115],
          [160, 145]
        ],
        '#C9CEFF'
      )
  ],
  pave: [
    'un pavé droit',
    () =>
      pg([
        [40, 75],
        [190, 75],
        [190, 140],
        [40, 140]
      ]) +
      pg(
        [
          [40, 75],
          [80, 42],
          [230, 42],
          [190, 75]
        ],
        '#DDE0FF'
      ) +
      pg(
        [
          [190, 75],
          [230, 42],
          [230, 107],
          [190, 140]
        ],
        '#C9CEFF'
      )
  ],
  prisme: [
    'un prisme droit',
    () =>
      pg([
        [45, 140],
        [115, 140],
        [80, 60]
      ]) +
      pg(
        [
          [80, 60],
          [195, 30],
          [230, 110],
          [115, 140]
        ],
        '#DDE0FF'
      )
  ],
  cylindre: [
    'un cylindre',
    () =>
      `<path d="M80 40 V130 A60 17 0 0 0 200 130 V40" fill="#EEF0FF" stroke="${INK}" stroke-width="2.4"/><ellipse cx="140" cy="40" rx="60" ry="17" fill="#DDE0FF" stroke="${INK}" stroke-width="2.4"/><path d="M80 130 A60 17 0 0 1 200 130" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="5 5"/>`
  ],
  cone: [
    'un cône',
    () =>
      `<path d="M80 130 L140 18 L200 130 A60 17 0 0 1 80 130" fill="#EEF0FF" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M80 130 A60 17 0 0 1 200 130" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="5 5"/>`
  ],
  pyramide: [
    'une pyramide',
    () =>
      pg([
        [140, 18],
        [60, 135],
        [165, 150]
      ]) +
      pg(
        [
          [140, 18],
          [165, 150],
          [225, 115]
        ],
        '#C9CEFF'
      ) +
      ln(60, 135, 122, 102, INK, 1.6, '5 5') +
      ln(122, 102, 225, 115, INK, 1.6, '5 5') +
      ln(140, 18, 122, 102, INK, 1.6, '5 5')
  ]
};
export const solFig: any = (k?: any) => svg(280, 165, SOL[k][1](), 'Solide', 240);
/* Angles autour d'un point */
export function angFig(deg?: any, lab?: any) {
  const r: any = Math.PI / 180,
    x: any = 130 + 105 * Math.cos(deg * r),
    y: any = 125 - 105 * Math.sin(deg * r),
    q: any = 34;
  return svg(
    270,
    155,
    ln(130, 125, 245, 125) +
      ln(130, 125, x, y) +
      (deg === 90
        ? sq(130, 125, 15, -15)
        : `<path d="M${130 + q} 125 A${q} ${q} 0 0 0 ${(130 + q * Math.cos(deg * r)).toFixed(1)} ${(125 - q * Math.sin(deg * r)).toFixed(1)}" fill="none" stroke="${ORA}" stroke-width="2.6"/>`) +
      (lab ? tx(130 + 56 * Math.cos((deg * r) / 2), 130 - 56 * Math.sin((deg * r) / 2), lab, { c: ORA }) : ''),
    'Angle',
    270
  );
}
export function croixFig(a?: any, b?: any, c?: any) {
  // deux droites sécantes : a (droite), b (haut), c (gauche)
  return svg(
    290,
    160,
    ln(20, 80, 270, 80) + ln(75, 150, 215, 10) + tx(192, 70, a, { c: ORA }) + tx(130, 60, b, { c: ORA }) + tx(98, 102, c, { c: ORA }),
    'Deux droites sécantes',
    290
  );
}
/* Transformations : un drapeau sur quadrillage */
export function transFig(kind?: any) {
  const u: any = 20,
    F: any = [
      [2, 2],
      [2, 6],
      [4, 5],
      [2, 4]
    ];
  let I: any,
    ex: any = '';
  if (kind === 'axiale') {
    I = F.map(([x, y]: any) => [12 - x, y]);
    ex = ln(6 * u, 8, 6 * u, 152, ORA, 2.6) + tx(6 * u + 14, 20, '(d)', { c: ORA });
  }
  if (kind === 'centrale') {
    I = F.map(([x, y]: any) => [12 - x, 8 - y]);
    ex = `<circle cx="${6 * u}" cy="${4 * u}" r="4.5" fill="${ORA}"/>` + tx(6 * u + 12, 4 * u - 8, 'O', { c: ORA });
  }
  if (kind === 'translation') {
    I = F.map(([x, y]: any) => [x + 6, y - 1]);
    ex = `<path d="M${2 * u} ${7 * u} L${8 * u} ${6 * u}" stroke="${ORA}" stroke-width="2.6"/><path d="M${8 * u} ${6 * u} l-11 -3 l2 9 z" fill="${ORA}"/>`;
  }
  let b: any = '';
  for (let i: any = 0; i <= 12; i++) b += ln(i * u, 0, i * u, 160, '#E4E2F3', 1);
  for (let j: any = 0; j <= 8; j++) b += ln(0, j * u, 240, j * u, '#E4E2F3', 1);
  const D: any = (Q?: any, f?: any) =>
    pg(
      Q.slice(1).map((p?: any) => [p[0] * u, p[1] * u]),
      f
    ) + ln(Q[0][0] * u, Q[0][1] * u, Q[1][0] * u, Q[1][1] * u, INK, 2.6);
  const bas: any = (Q?: any) => [
    [Q[0][0], Q[0][1]],
    [Q[1][0], Q[1][1]],
    [Q[2][0], Q[2][1]],
    [Q[3][0], Q[3][1]]
  ];
  return svg(
    240,
    160,
    b +
      ex +
      D(bas(F), '#C9CEFF') +
      D(bas(I), '#FFE3B8') +
      tx(F[2][0] * u + 9, F[2][1] * u + 5, '1', { s: 14 }) +
      tx(I[2][0] * u + (kind === 'translation' ? 9 : -9), I[2][1] * u + 5, '2', { s: 14 }),
    'Figures 1 et 2',
    300
  );
}

/* ===== Nouvelles formes de questions ===== */
// M : à compléter. f(réponse) crée une case ; f.s(réponse, choix) crée un menu ; f.fr(n, d) une fraction à deux cases
export function M(q?: any, body?: any, expl?: any, extra: any = {}) {
  const fields: any = [],
    f: any = (a?: any, o: any = {}) => {
      fields.push({ a, ...o });
      return `<span data-f="${fields.length - 1}"></span>`;
    };
  f.s = (a?: any, opts?: any, keep?: any) => f(a, { opts: keep ? opts : shuffle(opts) });
  f.fr = (n?: any, d?: any) => FR(f(n, { w: 3 }), f(d, { w: 3 }));
  const html: any = body(f);
  return { q, kind: 'multi', body: html, fields, expl, ...extra };
}
export const order: any = (q?: any, items?: any, expl?: any, extra: any = {}) => {
  let c: any = shuffle(items);
  for (let i: any = 0; i < 9 && c.every((x?: any, k?: any) => x === items[k]); i++) c = shuffle(items);
  return { q, kind: 'order', a: items, choices: c, expl, ...extra };
};
export const match: any = (q?: any, pairs?: any, expl?: any, extra: any = {}) => ({
  q,
  kind: 'match',
  pairs,
  right: shuffle(pairs.map((p?: any) => p[1])),
  expl,
  ...extra
});
export const check: any = (q?: any, good?: any, bad?: any, expl?: any, extra: any = {}) => ({
  q,
  kind: 'check',
  a: good,
  choices: shuffle([...good, ...bad]),
  expl,
  ...extra
});
export const place: any = (q?: any, fig?: any, a?: any, expl?: any, extra: any = {}) => ({ q, kind: 'place', fig: fig.html, geo: fig.geo, a, expl, ...extra });
export const frac: any = (q?: any, n?: any, d?: any, expl?: any, extra: any = {}) => {
  const g: any = gcd(n, d);
  return { q, kind: 'frac', a: [n / g, d / g], expl, ...extra };
};
export const vf: any = (q?: any, vrai?: any, expl?: any, extra: any = {}) => ({
  q,
  kind: 'qcm',
  a: vrai ? 'Vrai' : 'Faux',
  choices: ['Vrai', 'Faux'],
  expl,
  ...extra
});
export const some: any = (a?: any, n?: any) => shuffle(a).slice(0, n);
export const lines: any = (...a: any[]) => a.filter(Boolean).join('<br>');
export const row: any = (...a: any[]) => a.map((x?: any) => `<div class="lg">${x}</div>`).join('');
/* ===== tableaux : la première colonne suit son intitulé, toutes les autres ont la même largeur ===== */
