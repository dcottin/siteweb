/* Contenu migré depuis Maths en série (src/lyc0.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { num, qcm, rnd, nf, COURSES } from './content';
import { cz } from './texte';
import { vf, M, order, match, check, row, repere, INK, ln, svg } from './figures';
import { NO } from './pas1';
import { tt, K, op, fle, CL, rc } from './film';
/* ===== Outils des notions ajoutées en V11 : même écriture courte que dans cours.js (_x variable, {a|b} fraction, ^{n} exposant, u~n indice) ===== */
export const Nq: any = (q?: any, a?: any, e?: any, x?: any) => num(cz(q), a, cz(e), x),
  Qq: any = (q?: any, g?: any, b?: any, e?: any, x?: any) => qcm(cz(q), cz(g), b.map(cz), cz(e), x),
  Vq: any = (q?: any, v?: any, e?: any, x?: any) => vf(cz('Vrai ou faux ? ' + q), v, cz(e), x),
  Mq: any = (q?: any, b?: any, e?: any, x?: any) => M(cz(q), (f?: any) => cz(b(f)), cz(e), x),
  Oq: any = (q?: any, l?: any, e?: any, x?: any) => order(cz(q), l.map(cz), cz(e || l.join(' ; ')), x),
  Aq: any = (q?: any, p?: any, e?: any, x?: any) =>
    match(
      cz(q),
      p.map((z?: any) => z.map(cz)),
      cz(e),
      x
    ),
  Cq: any = (q?: any, g?: any, b?: any, e?: any, x?: any) => check(cz(q), g.map(cz), b.map(cz), cz(e), x);
export const s_: any = (l?: any, q?: any, a?: any, h?: any) => ({ l: cz(l), q: cz(q), a: Array.isArray(a) ? a.map(cz) : a, h: cz(h) });
// pas à pas : p() → [énoncé, étapes], v affirmations vraies, f [fausse, correction], r paires, o étapes de la méthode
export const NN: any = (id?: any, o?: any) => {
  NO[id] = {
    p: () => {
      const z: any = o.p();
      return [cz(z[0]), z[1]];
    },
    v: o.v.map(cz),
    f: o.f.map((z?: any) => z.map(cz)),
    r: o.r.map((z?: any) => z.map(cz)),
    o: o.o.map(cz)
  };
};
export const Bn: any = (...p: any[]) => p.map(([k, v]: any) => ({ [k]: v }));
export const cz_: any = (s?: any) => cz(s),
  lx_: any = (...a: any[]) => row(...a.map(cz));
/* courbe découpée dans la fenêtre */
export const ptsF: any = (f?: any, a?: any, b?: any, y0?: any, y1?: any, n: any = 80) => {
  const L: any = [];
  for (let k: any = 0; k <= n; k++) {
    const x: any = a + ((b - a) * k) / n,
      y: any = f(x);
    if (y >= y0 - 1e-9 && y <= y1 + 1e-9) L.push([rnd(x, 3), rnd(y, 3)]);
  }
  return L;
};
export const figF: any = (o?: any, ...fs: any[]) =>
  repere({
    x0: -3,
    x1: 5,
    y0: -3,
    y1: 6,
    u: 21,
    ...o,
    lines: fs.map((z?: any) =>
      Array.isArray(z) ? { p: z } : typeof z === 'function' ? { p: ptsF(z, o.a ?? o.x0 ?? -3, o.b ?? o.x1 ?? 5, o.y0 ?? -3, o.y1 ?? 6) } : z
    )
  }).html;
/* tableau de variations : X abscisses, V = [[texte, 0 bas | 1 haut]…], S signes de la dérivée ; p = avancement des flèches */
export function tvar(X?: any, V?: any, S?: any, o: any = {}) {
  const { x = 14, y = 8, w = 312, g = 62, n = 'f', p = 1, ps = 1 }: any = o,
    W: any = w - g,
    h1: any = 28,
    h2: any = S ? 28 : 0,
    h3: any = 74,
    H: any = h1 + h2 + h3,
    m: any = X.length - 1,
    px: any = (k?: any) => x + g + 20 + ((W - 40) * k) / m,
    yv: any = (l?: any) => y + h1 + h2 + (l ? 20 : h3 - 10);
  let s: any =
    `<rect x="${x}" y="${y}" width="${w}" height="${H}" fill="#fff" stroke="${INK}" stroke-width="2"/>` +
    ln(x, y + h1, x + w, y + h1, INK, 1.6) +
    (S ? ln(x, y + h1 + h2, x + w, y + h1 + h2, INK, 1.6) : '') +
    ln(x + g, y, x + g, y + H, INK, 1.6) +
    tt(x + g / 2, y + 20, '_x', K[0], 15) +
    (S ? tt(x + g / 2, y + h1 + 20, `_${n}′(_x)`, K[0], 14) : '') +
    tt(x + g / 2, y + h1 + h2 + 42, `_${n}(_x)`, K[0], 15);
  X.forEach((t?: any, k?: any) => {
    s += tt(px(k), y + 20, t, K[0], 14);
    if (S && k && k < m) s += tt(px(k), y + h1 + 20, '0', K[0], 14, ps) + op(ps, ln(px(k), y + h1, px(k), y + h1 + 8, INK, 1.2));
  });
  if (S)
    S.forEach((t?: any, k?: any) => {
      s += tt((px(k) + px(k + 1)) / 2, y + h1 + 20, t, t === '+' ? K[3] : K[4], 18, ps);
    });
  V.forEach(([t, l]: any, k?: any) => {
    s += tt(px(k), yv(l), t, K[0], 14, p > k / Math.max(1, m) - 0.001 ? 1 : 0);
    if (k < m) {
      const q: any = Math.max(0, Math.min(1, p * m - k)),
        l2: any = V[k + 1][1],
        up: any = l2 > l;
      s += fle(px(k) + 20, yv(l) + (up ? -8 : -1), px(k + 1) - 20, yv(l2) + (up ? 0 : -9), q, up ? K[3] : K[4], 3);
    }
  });
  return s;
}
export const figTV: any = (X?: any, V?: any, S?: any, o: any = {}) => svg(340, S ? 146 : 118, tvar(X, V, S, o), 'Tableau de variations', 340);
/* boîte à moustaches sur un axe D = dro(...) */
export const boite: any = (D: any, y: any, [a, q, m, r, b]: any, c: any = 1, h: any = 26, o: any = 1) =>
  op(
    o,
    ln(D.X(a), y, D.X(q), y, K[c], 3) +
      ln(D.X(r), y, D.X(b), y, K[c], 3) +
      ln(D.X(a), y - h / 3, D.X(a), y + h / 3, K[c], 3) +
      ln(D.X(b), y - h / 3, D.X(b), y + h / 3, K[c], 3) +
      `<rect x="${D.X(q).toFixed(1)}" y="${y - h / 2}" width="${(D.X(r) - D.X(q)).toFixed(1)}" height="${h}" fill="${CL[c]}" stroke="${K[c]}" stroke-width="3"/>` +
      ln(D.X(m), y - h / 2, D.X(m), y + h / 2, K[2], 4)
  );
/* histogramme : classes de largeur w à partir de a, effectifs E */
export const histo: any = (a?: any, w?: any, E?: any, o: any = {}) => {
  const { p = 1, u = 12, x = 44, L = 54, hi = -1, c = 1, n = '', max = Math.max(...E) }: any = o,
    B: any = 24 + max * u;
  let s: any = '';
  const g: any = o.g || (max > 9 ? 2 : 1);
  for (let k: any = 0; k <= max; k += g) s += ln(x, B - k * u, x + E.length * L, B - k * u, '#DEDCF2', 1) + tt(x - 6, B - k * u + 4, k, K[5], 11, 1, 'end');
  E.forEach((e?: any, k?: any) => {
    s += rc(x + k * L, B - e * u * p, L, e * u * p, K[k === hi ? 2 : c], 1, 0);
  });
  for (let k: any = 0; k <= E.length; k++) s += tt(x + k * L, B + 16, nf(a + k * w), K[0], 12);
  return (
    s +
    ln(x, B, x + E.length * L + 8, B, INK, 2.4) +
    ln(x, B, x, 10, INK, 2.4) +
    tt(x + 6, 16, 'effectif', K[0], 11.5, 1, 'start') +
    tt(x + E.length * L, B + 32, n, K[0], 12, 1, 'end')
  );
};
export const PTSn: any = (n?: any, f?: any) => Array.from({ length: n }, (_?: any, k?: any) => f(k));
/* place des notions */
export const notion: any = (c?: any, ch?: any, apres?: any, id?: any, t?: any) => {
  const s: any = COURSES[c].units[ch].s,
    k: any = apres ? s.findIndex((z?: any) => z[0] === apres) : -1;
  s.splice(apres === '' ? 0 : k < 0 ? s.length : k + 1, 0, [id, t]);
};
