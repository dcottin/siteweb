/* Contenu migré depuis Maths en série (src/film5.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { FI, rc, CL, K, tt, ci, fle, op, mix, arc, rep_, trace, seg, dro } from './film';
import { R, nf } from './content';
import { ln } from './figures';
Object.assign(FI, {
  n_compdec: FI.b_compdec,
  n_suite: () => {
    const u: any = [40, 46, 55, 61],
      X: any = (k?: any) => 62 + k * 72;
    return {
      h: 150,
      d: (p?: any) =>
        u
          .map(
            (v?: any, k?: any) =>
              rc(X(k) - 28, 58, 56, 36, CL[1], p(0, k * 0.2, k * 0.2 + 0.3), 8, K[1]) +
              tt(X(k), 82, v, K[1], 19, p(0, k * 0.2, k * 0.2 + 0.3)) +
              ci(X(k), 26, 15, K[2], p(1, k * 0.2, k * 0.2 + 0.3)) +
              tt(X(k), 32, k + 1, '#fff', 16, p(1, k * 0.2, k * 0.2 + 0.3)) +
              fle(X(k), 43, X(k), 56, p(1, k * 0.2, k * 0.2 + 0.3), K[5], 2) +
              op(p(2, k * 0.2, k * 0.2 + 0.3), tt(X(k) - 4, 120, '_u', K[0], 20) + tt(X(k) + 8, 125, k + 1, K[2], 13))
          )
          .join('') +
        (p(3) > 0.02
          ? `<rect x="${X(2) - 34}" y="6" width="68" height="128" rx="12" fill="none" stroke="${K[3]}" stroke-width="${(4 * p(3)).toFixed(1)}"/>`
          : ''),
      s: [
        ['[a:40:1] ; [b:46:1] ; [c:55:1] ; [d:61:1]', "Nombre d'adhérents d'un club, année après année. Cette <1:liste ordonnée> est une <1:suite>."],
        ['[a:40:1] ; [b:46:1] ; [c:55:1] ; [d:61:1]', 'On numérote les nombres à partir de 1. Chaque numéro est un <2:rang>.'],
        ['_u<sub>1</sub> = [a:40:1]', 'Le nombre placé au rang 1 est le <1:premier terme>. On le note _u<sub>1</sub>.'],
        ['_u<sub>3</sub> = [c:55:3]', 'Au rang <2:3>, le terme est <3:55> : la 3<sup>e</sup> année, le club compte 55 adhérents.']
      ]
    };
  },
  n_fonction: () => {
    const a: any = R(2, 5),
      m: any = R(2, 4),
      b: any = R(1, 6),
      z: any = m * a + b;
    return {
      h: 142,
      d: (p?: any) =>
        rc(118, 20, 104, 74, CL[2], p(0), 14, K[2]) +
        tt(170, 52, 'fonction _f', K[2], 16, p(0)) +
        tt(170, 76, `× ${m}, puis + ${b}`, K[2], 13, p(0)) +
        (p(2) < 1
          ? ci(mix(38, 116, p(2, 0, 0.6)), 57, 19, K[1], p(1) * (1 - p(2, 0.5, 0.7))) +
            tt(mix(38, 116, p(2, 0, 0.6)), 63, a, '#fff', 18, p(1) * (1 - p(2, 0.5, 0.7)))
          : '') +
        ci(38, 57, 19, K[1], p(2) >= 1 ? 1 : 0) +
        tt(38, 63, a, '#fff', 18, p(2) >= 1 ? 1 : 0) +
        ci(mix(224, 300, p(2, 0.6, 1)), 57, 19, K[3], p(2, 0.6, 0.7)) +
        tt(mix(224, 300, p(2, 0.6, 1)), 63, z, '#fff', 18, p(2, 0.6, 0.7)) +
        tt(44, 134, 'antécédent', K[1], 14, p(3)) +
        tt(296, 134, 'image', K[3], 14, p(3)) +
        arc(40, 298, 84, -20, p(3), K[5]),
      s: [
        ['', `Une <2:fonction> est comme une machine : elle applique toujours la même règle.`],
        [`_x = [a:${a}:1]`, `On choisit un nombre de départ : <1:${a}>.`],
        [`_f([a:${a}:1]) = ${m} × [a2:${a}:1] + ${b} = [z:${z}:3]`, `La machine donne un seul résultat : <3:${z}>.`],
        [`_f([a:${a}:1]) = [z:${z}:3]`, `<3:${z}> est l'<3:image> de <1:${a}>. <1:${a}> est un <1:antécédent> de <3:${z}>.`]
      ]
    };
  },
  n_tangente: () => {
    const r: any = rep_({ x0: 0, x1: 4, y0: 0, y1: 9, ux: 52, uy: 18, l: 60, h: 22 }),
      P_: any = Array.from({ length: 61 }, (_?: any, k?: any) => [r.X(k * 0.05), r.Y((k * 0.05) ** 2)]),
      sec: any = (h?: any, o?: any, c?: any) => {
        const m: any = 4 + h,
          y0: any = 4 + m * (1.05 - 2),
          x1: any = Math.min(3.3, 2 + 5 / m);
        return op(o, ln(r.X(1.05), r.Y(y0), r.X(x1), r.Y(4 + m * (x1 - 2)), c, 3.5));
      };
    return {
      h: 208,
      d: (p?: any) => {
        const h: any = 1 - p(2);
        return (
          r.g +
          trace(P_, p(0), K[1]) +
          ci(r.X(2), r.Y(4), 6, K[4], p(1)) +
          tt(r.X(2) + 14, r.Y(4) + 16, 'A', K[4], 17, p(1)) +
          (p(1) > 0 ? sec(h, p(1), p(2) >= 1 ? K[2] : K[5]) + (h > 0.02 ? ci(r.X(2 + h), r.Y((2 + h) ** 2), 6, K[5], p(1)) : '') : '') +
          (p(3) > 0
            ? seg(r.X(2), r.Y(4), r.X(3), r.Y(4), p(3, 0, 0.5), K[5], 3) +
              seg(r.X(3), r.Y(4), r.X(3), r.Y(8), p(3, 0.5), K[4], 4) +
              tt(r.X(3) + 8, r.Y(6), '+ 4', K[4], 16, p(3, 0.5), 'start') +
              tt(r.X(2.62), r.Y(4) + 15, '+ 1', K[5], 13, p(3))
            : '') +
          tt(r.X(3.35), 34, 'tangente', K[2], 14, p(3), 'start')
        );
      },
      s: [
        ['_f(_x) = _x^{2}', 'La courbe monte de plus en plus vite : sa direction change en chaque point.'],
        ['', 'On trace une droite qui coupe la courbe en <4:A> et en un second point.'],
        ['', 'Le second point se rapproche de <4:A>. La droite devient la <2:tangente> en A.'],
        ['_f′(2) = [m:4:4]', 'Quand _x augmente de 1, la <2:tangente> monte de <4:4>. Cette pente est le <4:nombre dérivé> de _f en 2.']
      ]
    };
  }
});
FI.b_compdec = () => {
  const a: any = R(5, 8),
    b: any = R(1, a - 3),
    D: any = dro(-9, 3, 1, 78, 24, 304);
  return {
    h: 124,
    d: (p?: any) =>
      D.g +
      ci(D.X(-a), 78, 7, K[1], p(0)) +
      ci(D.X(-b), 78, 7, K[2], p(0)) +
      arc(D.X(0), D.X(-b), 66, 14, p(1), K[2], nf(b)) +
      arc(D.X(0), D.X(-a), 66, 36, p(1, 0.4), K[1], nf(a)) +
      (p(2) ? fle(D.X(3), 118, mix(D.X(3), D.X(-9), p(2)), 118, 1, K[3]) : ''),
    s: [
      [`[a:−${a}:1] et [b:−${b}:2]`, 'On place les deux nombres sur la droite graduée.'],
      [`[a:−${a}:1] et [b:−${b}:2]`, `<1:−${a}> est à la distance <1:${a}> de zéro. <2:−${b}> est à la distance <2:${b}> de zéro.`],
      [`[a:−${a}:1] et [b:−${b}:2]`, 'Plus on va vers la gauche, plus les nombres sont <3:petits>.'],
      [`[a:−${a}:1] < [b:−${b}:2]`, `<1:−${a}> est le plus à gauche : c'est le plus petit nombre.`]
    ]
  };
};
FI.n_droite = () => {
  let z: any;
  do z = FI.b_droite();
  while (/−/.test(z.s.join('')));
  return z;
};
