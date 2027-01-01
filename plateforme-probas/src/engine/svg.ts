/** Petits outils de dessin SVG (portage de figures.js et film.js). Ils renvoient du balisage SVG statique. */
import { nf, rnd } from './format';

export const K = ['#22204A', '#1C7ED6', '#E8590C', '#2B8A3E', '#C2255C', '#7C8794'] as const;
export const CL = ['#EAF0F7', '#D0EBFF', '#FFE3CC', '#D3F9D8', '#FFDEEB', '#E6EAEE'] as const;
export const INK = '#22204A';
export const VIO = '#5B4BDB';
export const ORA = '#D9480F';

const f1 = (v: number) => v.toFixed(1);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export const svg = (w: number, h: number, body: string, label = 'Figure', max = 320): string =>
  `<svg viewBox="0 0 ${w} ${h}" class="fig" style="max-width:${max}px" role="img" aria-label="${label.replace(/"/g, '&quot;')}">${body}</svg>`;

/** Figure standard de largeur 340. */
export const fg = (h: number, b: string, l?: string): string => svg(340, h, b, l, 420);

export const tx = (x: number, y: number, s: string | number, o: { s?: number; c?: string; a?: string } = {}): string =>
  `<text x="${x}" y="${y}" font-size="${o.s || 15}" font-weight="700" fill="${o.c || INK}" text-anchor="${o.a || 'middle'}">${s}</text>`;

export const ln = (x1: number, y1: number, x2: number, y2: number, c: string = INK, w = 2.2, d = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${d ? `stroke-dasharray="${d}"` : ''}/>`;

export const rc = (x: number, y: number, w: number, h: number, f: string, o = 1, r = 5, s = '#fff'): string =>
  w > 0.2 && h > 0.2 && o > 0.01
    ? `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="2" opacity="${o.toFixed(2)}"/>`
    : '';

export const ci = (x: number, y: number, r: number, f: string, o = 1): string =>
  r > 0.1 && o > 0.01 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" opacity="${o.toFixed(2)}"/>` : '';

/** Texte SVG ; `_x` en italique STIX, `^2` en exposant. */
export const tt = (x: number, y: number, s: string | number, c: string = K[0], z = 16, o = 1, a = 'middle'): string =>
  o > 0.01
    ? `<text x="${f1(x)}" y="${f1(y)}" font-size="${z}" font-weight="800" fill="${c}" text-anchor="${a}" opacity="${o.toFixed(2)}">${String(s)
        .replace(/_([a-zA-Z])/g, '<tspan font-family="STIX Two Text,Times New Roman,serif" font-style="italic" font-weight="600">$1</tspan>')
        .replace(/\^(\d+)/g, '<tspan dy="-.4em" font-size=".7em">$1</tspan>')}</text>`
    : '';

const seg = (x1: number, y1: number, x2: number, y2: number, p: number, c: string = K[0], w = 3): string =>
  p > 0.01 ? ln(+f1(x1), +f1(y1), +f1(mix(x1, x2, p)), +f1(mix(y1, y2, p)), c, w) : '';

const tete = (x: number, y: number, a: number, c: string): string =>
  `<path d="M0 0 l-11 -6 v12 z" fill="${c}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})"/>`;

/** Flèche : part de (x1 ; y1), sa pointe touche exactement (x2 ; y2). */
export const fle = (x1: number, y1: number, x2: number, y2: number, p = 1, c: string = K[0], w = 3): string => {
  if (p < 0.03) return '';
  const X = mix(x1, x2, p),
    Y = mix(y1, y2, p),
    a = Math.atan2(y2 - y1, x2 - x1),
    r = 7;
  return seg(x1, y1, X - r * Math.cos(a), Y - r * Math.sin(a), 1, c, w) + tete(X, Y, (a * 180) / Math.PI, c);
};

/** Secteur angulaire (roue, diagramme circulaire). Angles en degrés, sens trigonométrique. */
export const sect = (x: number, y: number, r: number, a1: number, a2: number, f: string, o = 1, s = '#fff'): string => {
  if (Math.abs(a2 - a1) < 0.2) return '';
  if (Math.abs(a2 - a1) > 359.9) return ci(x, y, r, f, o);
  const q = (a: number) => [f1(x + r * Math.cos((a * Math.PI) / 180)), f1(y - r * Math.sin((a * Math.PI) / 180))];
  return `<path d="M${f1(x)} ${f1(y)} L${q(a1)} A${r} ${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${a2 > a1 ? 0 : 1} ${q(a2)} Z" fill="${f}" stroke="${s}" stroke-width="1.5" opacity="${o.toFixed(2)}"/>`;
};

export interface Geo {
  /** droite graduée : seule l'abscisse compte */
  line?: boolean;
  ml: number;
  mt: number;
  u: number;
  x0: number;
  y1: number;
  sx: number;
  sy: number;
  nx: number;
  ny: number;
}

export interface RepereOptions {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  sx?: number;
  sy?: number;
  u?: number;
  xn?: string;
  yn?: string;
  pts?: [number, number, string][];
  lines?: { p: [number, number][]; c?: string; n?: string }[];
  lx?: number;
  ly?: number;
  ml?: number;
  mr?: number;
  max?: number;
}

/** Repère gradué orthonormé, quadrillage clair. */
export function repere(opt: RepereOptions): { html: string; geo: Geo } {
  const o = { sx: 1, sy: 1, u: 24, xn: 'x', yn: 'y', pts: [], lines: [], lx: 1, ly: 1, ...opt } as Required<RepereOptions>;
  const nx = Math.round((o.x1 - o.x0) / o.sx),
    ny = Math.round((o.y1 - o.y0) / o.sy),
    ml = opt.ml || 34,
    mt = 26,
    mb = 26,
    mr = opt.mr || 34;
  const X = (v: number) => ml + ((v - o.x0) / o.sx) * o.u,
    Y = (v: number) => mt + ((o.y1 - v) / o.sy) * o.u,
    W = ml + nx * o.u + mr,
    H = mt + ny * o.u + mb;
  let b = '';
  for (let i = 0; i <= nx; i++) b += ln(ml + i * o.u, mt, ml + i * o.u, mt + ny * o.u, '#D9D7EC', 1);
  for (let j = 0; j <= ny; j++) b += ln(ml, mt + j * o.u, ml + nx * o.u, mt + j * o.u, '#D9D7EC', 1);
  const ax = Y(Math.max(o.y0, 0)),
    ay = X(Math.max(o.x0, 0)),
    xe = ml + nx * o.u + 9,
    yt = mt - 9;
  b += ln(ml, ax, xe, ax) + `<path d="M${xe + 5} ${ax} l-9 -4.5 v9 z" fill="${INK}"/>` + ln(ay, mt + ny * o.u, ay, yt) + `<path d="M${ay} ${yt - 5} l-4.5 9 h9 z" fill="${INK}"/>`;
  for (let i = 0; i <= nx; i++) {
    const v = rnd(o.x0 + i * o.sx, 4);
    if (i % o.lx === 0 && !(v === 0 && o.x0 < 0)) b += tx(X(v), ax + 16, nf(v), { s: 11.5 });
  }
  for (let j = 0; j <= ny; j++) {
    const v = rnd(o.y0 + j * o.sy, 4);
    if (j % o.ly === 0 && v !== 0) b += tx(ay - 6, Y(v) + 4, nf(v), { s: 11.5, a: 'end' });
  }
  if (o.x0 < 0) b += tx(ay - 7, ax + 15, '0', { s: 11.5 });
  b += tx(W - 2, ax - 8, o.xn, { s: 12, a: 'end' }) + tx(ay + 9, 11, o.yn, { s: 12, a: 'start' });
  const col = [VIO, ORA, '#0B8F6B'];
  o.lines.forEach((L, i) => {
    b += `<polyline points="${L.p.map((p) => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="none" stroke="${L.c || col[i % 3]}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
    if (L.n) {
      const e = L.p[L.p.length - 1];
      b += tx(X(e[0]) - 4, Y(e[1]) - 7, L.n, { s: 13, c: L.c || col[i % 3], a: 'end' });
    }
  });
  o.pts.forEach((p) => {
    b += `<g stroke="${ORA}" stroke-width="2.6">${ln(X(p[0]) - 5, Y(p[1]) - 5, X(p[0]) + 5, Y(p[1]) + 5, ORA, 2.6)}${ln(X(p[0]) - 5, Y(p[1]) + 5, X(p[0]) + 5, Y(p[1]) - 5, ORA, 2.6)}</g>` +
      tx(X(p[0]) + 11, Y(p[1]) + (p[1] < 0 ? 18 : -7), p[2], { s: 15, c: ORA });
  });
  b += '<g class="mark"></g>';
  return { html: svg(W, H, b, 'Repère', opt.max || Math.max(280, Math.min(380, W * 1.15))), geo: { ml, mt, u: o.u, x0: o.x0, y1: o.y1, sx: o.sx, sy: o.sy, nx, ny } };
}
