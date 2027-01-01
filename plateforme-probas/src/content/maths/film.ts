/* Contenu migré depuis Maths en série (src/film.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { uns } from './texte';
import { FR, V, rnd, nf } from './content';
import { ln, INK } from './figures';
/* ===== Explications animées =====
   FI[id] = () => ({ h, d(p, i, t), s: [[calcul, légende], …] })
   - calcul : [clé:texte:couleur←a,b] = élément suivi d'une étape à l'autre ; les éléments a et b volent vers lui.
   - p(n, a, b) : avancement (0 à 1) de l'étape n, entre les instants a et b.
   Couleurs : 1 bleu, 2 orange, 3 vert (résultat), 4 rose (attention). */
export const FI: any = {};
export const K: any = ['#2B2A6B', '#1C7ED6', '#E8590C', '#2B8A3E', '#C2255C', '#8E8BB0'],
  CL: any = ['#EEF0FF', '#D0EBFF', '#FFE3CC', '#D3F9D8', '#FFDEEB', '#EDECF5'];
export const lisse: any = (x?: any) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x)),
  mix: any = (a?: any, b?: any, t?: any) => a + (b - a) * t;
export const joli: any = (s?: any) =>
  uns(
    s
      .replace(/P\[([^\]:]+)\]/g, 'P<sub>$1</sub>')
      .replace(/¬([A-Z])/g, '<span class="ovl">$1</span>')
      .replace(/ ([∩∪]) /g, '\u00a0$1\u00a0')
      .replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/\^\{(.+?)\}/g, '<sup>$1</sup>')
      .replace(
        /\[(\w+):([^\]]*?)(?::(\d))?(?:←([\w,]+))?\]/g,
        (_?: any, k?: any, t?: any, c?: any, f?: any) => `<span class="tk c${c || 0}" data-k="${k}"${f ? ` data-f="${f}"` : ''}>${t}</span>`
      )
      .replace(/<(\d):(.+?)>/g, '<b class="c$1">$2</b>')
      .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, (_?: any, a?: any, b?: any) => FR(a, b))
      .replace(/_([a-zA-Z])/g, (_?: any, l?: any) => V(l))
  );
/* dessins */
export const rc: any = (x?: any, y?: any, w?: any, h?: any, f?: any, o: any = 1, r: any = 5, s: any = '#fff') =>
  w > 0.2 && h > 0.2 && o > 0.01
    ? `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="2" opacity="${o.toFixed(2)}"/>`
    : '';
export const ci: any = (x?: any, y?: any, r?: any, f?: any, o: any = 1) =>
  r > 0.1 && o > 0.01 ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${f}" opacity="${o.toFixed(2)}"/>` : '';
export const tt: any = (x?: any, y?: any, s?: any, c: any = K[0], z: any = 16, o: any = 1, a: any = 'middle') =>
  o > 0.01
    ? `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${z}" font-weight="800" fill="${c}" text-anchor="${a}" opacity="${o.toFixed(2)}">${String(s)
        .replace(/_([a-zA-Z])/g, '<tspan font-family="STIX Two Text,Times New Roman,serif" font-style="italic" font-weight="600">$1</tspan>')
        .replace(/\^(\d+)/g, '<tspan dy="-.4em" font-size=".7em">$1</tspan>')}</text>`
    : '';
export const op: any = (o?: any, b?: any) => (o > 0.01 ? `<g opacity="${o.toFixed(2)}">${b}</g>` : '');
export const seg: any = (x1?: any, y1?: any, x2?: any, y2?: any, p?: any, c: any = K[0], w: any = 3, d: any = '') =>
  p > 0.01 ? ln(+x1.toFixed(1), +y1.toFixed(1), +mix(x1, x2, p).toFixed(1), +mix(y1, y2, p).toFixed(1), c, w, d) : '';
export const tete: any = (x?: any, y?: any, a?: any, c?: any) =>
  `<path d="M0 0 l-11 -6 v12 z" fill="${c}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})"/>`;
export const fle: any = (x1?: any, y1?: any, x2?: any, y2?: any, p?: any, c: any = K[0], w: any = 3) => {
  if (p < 0.03) return '';
  const X: any = mix(x1, x2, p),
    Y: any = mix(y1, y2, p),
    a: any = Math.atan2(y2 - y1, x2 - x1),
    r: any = 7;
  return seg(x1, y1, X - r * Math.cos(a), Y - r * Math.sin(a), 1, c, w) + tete(X, Y, (a * 180) / Math.PI, c);
};
export const arc2: any = (x1?: any, y1?: any, x2?: any, y2?: any, h?: any, p?: any, c?: any, lab: any = '', z: any = 15) => {
  // saut de (x1 ; y1) à (x2 ; y2) ; la pointe touche exactement l'arrivée et suit la fin de la courbe
  if (p < 0.01) return '';
  const P: any = (u?: any) => [mix(x1, x2, u), mix(y1, y2, u) - 4 * h * u * (1 - u)],
    [X, Y]: any = P(p);
  let f: any = p;
  if (p >= 1) while (f > 0.5 && Math.hypot(P(f)[0] - X, P(f)[1] - Y) < 9) f -= 0.01;
  const l: any = [];
  for (let k: any = 0; k <= 20; k++)
    l.push(
      P((f * k) / 20)
        .map((v?: any) => v.toFixed(1))
        .join(',')
    );
  const [A, B]: any = P(f);
  return (
    `<polyline points="${l.join(' ')}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>` +
    (p < 1 ? ci(X, Y, 6, c) : tete(X, Y, (Math.atan2(Y - B, X - A) * 180) / Math.PI, c)) +
    (lab ? tt((x1 + x2) / 2, (y1 + y2) / 2 - h - 8, lab, c, z, lisse((p - 0.5) * 2)) : '')
  );
};
export const arc: any = (x1?: any, x2?: any, y?: any, h?: any, p?: any, c?: any, lab?: any, z?: any) => arc2(x1, y, x2, y, h, p, c, lab, z);
export const poly_: any = (pts?: any, f?: any, s: any = K[0], o: any = 1, w: any = 2.5) =>
  o > 0.01
    ? `<polygon points="${pts.map((q?: any) => q.map((v?: any) => v.toFixed(1)).join(',')).join(' ')}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" opacity="${o.toFixed(2)}"/>`
    : '';
export const trace: any = (pts?: any, p?: any, c?: any, w: any = 3.5) => {
  const n: any = Math.max(1, Math.round(p * (pts.length - 1)));
  return p > 0.01
    ? `<polyline points="${pts
        .slice(0, n + 1)
        .map((q?: any) => q.map((v?: any) => v.toFixed(1)).join(','))
        .join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
    : '';
};
export const sect: any = (x?: any, y?: any, r?: any, a1?: any, a2?: any, f?: any, o: any = 1, s: any = '#fff') => {
  if (Math.abs(a2 - a1) < 0.2) return '';
  if (Math.abs(a2 - a1) > 359.9) return ci(x, y, r, f, o);
  const q: any = (a?: any) => [(x + r * Math.cos((a * Math.PI) / 180)).toFixed(1), (y - r * Math.sin((a * Math.PI) / 180)).toFixed(1)];
  return `<path d="M${x.toFixed(1)} ${y.toFixed(1)} L${q(a1)} A${r} ${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${a2 > a1 ? 0 : 1} ${q(a2)} Z" fill="${f}" stroke="${s}" stroke-width="1.5" opacity="${o.toFixed(2)}"/>`;
};
/* les 10 séances en ligne : un crochet relie les deux séances de chaque paire (q : avancement des 5 paires, inc : total remplacé par « ? ») */
export const dixSeances: any = (o?: any, q?: any, inc: any = 0, fin: any = 0) => {
  const X: any = (k?: any) => 11 + k * 32,
    C: any = [1, 2, 3, 4, 0],
    L_: any = (n?: any, f?: any) => Array.from({ length: n }, (_?: any, k?: any) => f(k)).join(''),
    g: any = L_(5, (k?: any) => {
      const v: any = q[k],
        c: any = K[C[k]],
        y: any = 14 + k * 22,
        a: any = X(k) + 15,
        b: any = X(9 - k) + 15,
        m: any = lisse(v * 2),
        h: any = lisse(v * 2 - 1),
        d: any = k < 4 ? 46 : 0,
        yb: any = k < 4 ? y : y + 9;
      return v < 0.01
        ? ''
        : seg(a, 119, a, yb, m, c, 2.5) +
            seg(b, 119, b, yb, m, c, 2.5) +
            (d ? seg(a, y, 170 - d, y, h, c, 2.5) + seg(b, y, 170 + d, y, h, c, 2.5) : '') +
            tt(170, y + 5, `${15 + 4 * k} + ${51 - 4 * k} = ${inc ? '?' : 66}`, fin > 0.5 ? K[3] : c, 13, h);
    });
  return (
    g +
    L_(10, (k?: any) => {
      const n: any = Math.min(k, 9 - k),
        v: any = q[n],
        w: any = o(k);
      return (
        rc(X(k), 120, 30, 28, '#B9B7D2', w, 5) +
        rc(X(k), 120, 30, 28, K[C[n]], w * lisse(v * 2), 5) +
        tt(X(k) + 15, 139, 15 + 4 * k, '#fff', 14, w) +
        tt(X(k) + 15, 163, k + 1, K[0], 12, w)
      );
    }) +
    tt(170, 181, 'numéro de la séance', K[5], 12, o(9))
  );
};
/* droite graduée de a à b, étiquettes tous les s */
export const dro: any = (a?: any, b?: any, s?: any, y?: any, x0: any = 24, x1: any = 312, sous: any = 0) => {
  const X: any = (v?: any) => x0 + ((v - a) / (b - a)) * (x1 - x0);
  let g: any = ln(x0 - 12, y, x1 + 12, y) + tete(x1 + 20, y, 0, INK);
  for (let v: any = a; v <= b + 1e-9; v = rnd(v + s, 6)) g += ln(X(v), y - 6, X(v), y + 6) + tt(X(v), y + 23, nf(v), K[0], 13);
  if (sous) for (let v: any = a; v <= b + 1e-9; v = rnd(v + sous, 6)) g += ln(X(v), y - 4, X(v), y + 4, INK, 1.4);
  return { X, g };
};
/* repère : un carreau = u pixels */
export const rep_: any = (o?: any) => {
  const { x0, x1, y0, y1, u = 24, ux = u, uy = u, sx = 1, sy = 1, l = 34, h = 18, lx = 1, ly = 1, xn = '_x', yn = '_y' }: any = o,
    X: any = (v?: any) => l + ((v - x0) / sx) * ux,
    Y: any = (v?: any) => h + ((y1 - v) / sy) * uy;
  let g: any = '';
  const nx: any = Math.round((x1 - x0) / sx),
    ny: any = Math.round((y1 - y0) / sy);
  for (let k: any = 0; k <= nx; k++) g += ln(X(x0 + k * sx), Y(y1), X(x0 + k * sx), Y(y0), '#DEDCF2', 1);
  for (let k: any = 0; k <= ny; k++) g += ln(X(x0), Y(y0 + k * sy), X(x1), Y(y0 + k * sy), '#DEDCF2', 1);
  const ax: any = Y(Math.max(0, y0)),
    ay: any = X(Math.max(0, x0));
  g += ln(X(x0), ax, X(x1) + 8, ax, INK, 2) + tete(X(x1) + 15, ax, 0, INK) + ln(ay, Y(y0), ay, Y(y1) - 6, INK, 2) + tete(ay, Y(y1) - 13, -90, INK);
  for (let k: any = 0; k <= nx; k += lx) {
    const v: any = rnd(x0 + k * sx, 4);
    if (v || x0 === 0) g += tt(X(v), ax + 15, nf(v), K[5], 11.5);
  }
  for (let k: any = 0; k <= ny; k += ly) {
    const v: any = rnd(y0 + k * sy, 4);
    if (v) g += tt(ay - 5, Y(v) + 4, nf(v), K[5], 11.5, 1, 'end');
  }
  return { X, Y, g: g + tt(X(x1) + 16, ax - 9, xn, K[0], 13) + tt(ay + 11, Y(y1) - 4, yn, K[0], 13, 1, 'start') };
};
