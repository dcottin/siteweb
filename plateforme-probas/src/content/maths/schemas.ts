/* Contenu migré depuis Maths en série (src/schemas.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { rc, CL, K, tt, fle, sect, arc, poly_, ci, dro, rep_, mix, trace } from './film';
import { ln, INK } from './figures';
import { PTS } from './film1';
import { fsv } from './film4';
import { MEME, CF } from './cours';
import { uns } from './texte';
/* ===== Schémas du cours : SC[id] = () => [hauteur, dessin] ===== */
export const SC: any = {};
(() => {
  const box: any = (x?: any, y?: any, w?: any, h?: any, t?: any, c: any = 0, z: any = 15) =>
    rc(x, y, w, h, CL[c], 1, 8, K[c]) +
    t
      .split('|')
      .map((l?: any, i?: any, a?: any) => tt(x + w / 2, y + h / 2 + 5 + (i - (a.length - 1) / 2) * (z + 3), l, K[c], z))
      .join('');
  const lab: any = (x?: any, y?: any, t?: any, X?: any, Y?: any, c: any = 4, z: any = 13, a: any = 'middle') =>
    tt(x, y, t, c >= 0 ? K[c] : K[0], z, 1, a) + (X == null ? '' : fle(x, y + (Y > y ? 5 : -z - 1), X, Y, 1, K[c], 2));
  const li: any = (x1?: any, y1?: any, x2?: any, y2?: any, c: any = K[0], w: any = 3, d?: any) => ln(x1, y1, x2, y2, c, w, d);
  const ad: any = (x?: any, y?: any, dx?: any, dy?: any, c: any = K[4]) =>
    `<path d="M${x + dx} ${y} v${dy} h${-dx}" fill="none" stroke="${c}" stroke-width="2.4"/>`;
  const arcA: any = (x?: any, y?: any, r?: any, a1?: any, a2?: any, c?: any, w: any = 3) => {
    const q: any = (a?: any) => `${(x + r * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(y - r * Math.sin((a * Math.PI) / 180)).toFixed(1)}`;
    return `<path d="M${q(a1)} A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${q(a2)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  };
  const cer: any = (x?: any, y?: any, r?: any, c?: any, w: any = 3, f: any = 'none') =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
  const ell: any = (x?: any, y?: any, a?: any, b?: any, c?: any, f: any = 'none', d: any = '') =>
    `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${c}" stroke-width="2.4" ${d ? `stroke-dasharray="${d}"` : ''}/>`;
  const tb: any = (x?: any, y?: any, w?: any, h?: any, L?: any, col: any = []) =>
    L.map((r?: any, j?: any) =>
      r
        .map((t?: any, i?: any) => {
          const W: any = i ? w[1] : w[0],
            X: any = x + (i ? w[0] + (i - 1) * w[1] : 0),
            c: any = i ? (col[j] ?? 0) : 0;
          return (
            `<rect x="${X}" y="${y + j * h}" width="${W}" height="${h}" fill="${i ? '#fff' : CL[0]}" stroke="${K[5]}" stroke-width="1.4"/>` +
            tt(X + W / 2, y + j * h + h / 2 + 5, t, K[c], i ? 15 : 13)
          );
        })
        .join('')
    ).join('');
  const cb: any = (f?: any, r?: any, a?: any, b?: any, n: any = 60) =>
    Array.from({ length: n + 1 }, (_?: any, k?: any) => {
      const x: any = a + ((b - a) * k) / n;
      return [r.X(x), r.Y(f(x))];
    });
  const par: any = (a?: any) => PTS(a.length, (k?: any) => a[k]);
  const cam: any = (x?: any, y?: any, r?: any, n?: any, m?: any, c: any = 1) =>
    PTS(n, (k?: any) => sect(x, y, r, 90 - (k * 360) / n, 90 - ((k + 1) * 360) / n, k < m ? K[c] : '#fff', 1, K[5]));
  const suite: any = (u?: any, y?: any, op_?: any, c: any = 2, rg: any = 1) =>
    u
      .map((v?: any, k?: any) => {
        const x: any = 40 + k * 86;
        return (
          rc(x - 26, y, 52, 32, CL[1], 1, 8, K[1]) +
          tt(x, y + 22, v, K[1], 17) +
          (rg ? tt(x, y + 50, `_u`, K[0], 15) + tt(x + 9, y + 54, k + 1, K[0], 10) : '') +
          (k ? arc(x - 74, x - 12, y - 3, 17, 1, K[c], op_, 14) : '')
        );
      })
      .join('');
  const triR: any = (k?: any, l?: any) => {
    const A: any = [62, 26],
      B: any = [62, 142],
      C_: any = [268, 142];
    return (
      poly_([A, B, C_], CL[0]) + ad(62, 142, 14, -14) + tt(50, 24, 'A', K[0], 17) + tt(48, 158, 'B', K[0], 17) + tt(284, 158, 'C', K[0], 17) + (l ? l : '')
    );
  };
  Object.assign(SC, {
    n_compdec: () => [
      96,
      tb(
        18,
        14,
        [76, 76],
        34,
        [
          ['unités', 'dixièmes', 'centièmes', 'millièmes'],
          ['3', '6', '5', '0']
        ],
        [0, 2]
      ).replace(/font-size="15"([^>]*>[dcm])/g, 'font-size="12"$1') +
        ci(94, 77, 4, K[4]) +
        tt(100, 92, 'virgule', K[4], 11)
    ],
    b_compdec: () => {
      const D: any = dro(-4, 4, 1, 62, 26, 312);
      return [
        116,
        D.g +
          ci(D.X(-3), 62, 6, K[4]) +
          ci(D.X(2), 62, 6, K[1]) +
          arc(D.X(0), D.X(-3), 52, 16, 1, K[4], 'distance 3', 13) +
          arc(D.X(0), D.X(2), 52, 10, 1, K[1], 'distance 2', 13) +
          tt(90, 108, 'nombres négatifs', K[4], 13) +
          tt(250, 108, 'nombres positifs', K[1], 13)
      ];
    },
    b_droite: () => {
      const D: any = dro(2, 3, 1, 60, 40, 300, 0.2);
      return [
        106,
        D.g +
          ci(D.X(2.6), 60, 6, K[2]) +
          tt(D.X(2.6), 46, 'A', K[2], 17) +
          tt(D.X(2.6), 83, '2,6', K[2], 15) +
          arc(D.X(2), D.X(2.2), 56, 8, 1, K[1]) +
          tt(D.X(2.1), 32, 'un intervalle : 0,2', K[1], 13) +
          tt(170, 102, '5 intervalles entre 2 et 3', K[0], 13)
      ];
    },
    decimaux: () => {
      const t: any = (y?: any, a?: any, c?: any) => a.map((v?: any, i?: any) => (v == null ? '' : tt([110, 134, 158, 190][i], y, v, K[c[i]], 24))).join('');
      return [
        142,
        rc(144, 8, 30, 126, CL[2], 1, 6) +
          rc(176, 8, 30, 126, CL[3], 1, 6) +
          rc(96, 8, 28, 126, CL[1], 1, 6) +
          t(38, ['3', ',', '6', '0'], [1, 4, 2, 5]) +
          t(72, ['1', ',', '7', '5'], [1, 4, 2, 3]) +
          tt(74, 72, '+', K[0], 24) +
          li(68, 86, 214, 86) +
          t(118, ['5', ',', '3', '5'], [1, 4, 2, 3]) +
          tt(228, 34, 'virgules', K[4], 14, 1, 'start') +
          tt(228, 52, 'alignées', K[4], 14, 1, 'start')
      ];
    },
    b_calcdec: () => SC.decimaux(),
    tables: () => [
      112,
      PTS(15, (k?: any) => ci(80 + (k % 5) * 28, 22 + Math.floor(k / 5) * 28, 11, K[1])) +
        tt(266, 56, '3 × 5 = 15', K[3], 19) +
        tt(136, 108, '5 par rangée', K[2], 14) +
        tt(40, 52, '3', K[2], 18) +
        tt(36, 68, 'rangées', K[2], 12)
    ],
    n_diveucl: () => [
      112,
      PTS(
        4,
        (g?: any) => rc(12 + g * 58, 14, 52, 74, CL[1], 1, 8, K[1]) + PTS(6, (k?: any) => ci(26 + g * 58 + (k % 2) * 24, 30 + Math.floor(k / 2) * 21, 7, K[1]))
      ) +
        PTS(5, (k?: any) => ci(264 + (k % 2) * 24, 30 + Math.floor(k / 2) * 21, 7, K[4])) +
        tt(124, 107, '4 groupes de 6', K[1], 14) +
        tt(280, 107, 'reste : 5', K[4], 14)
    ],
    b_vocab: () => {
      const D: any = dro(12, 18, 1, 58, 26, 312);
      return [
        104,
        D.g +
          ci(D.X(15), 58, 6, K[1]) +
          arc(D.X(15), D.X(16), 50, 14, 1, K[3], '+ 1') +
          arc(D.X(15), D.X(14), 50, 14, 1, K[4], '− 1') +
          tt(D.X(16) + 34, 100, 'successeur', K[3], 13) +
          tt(D.X(14) - 34, 100, 'prédécesseur', K[4], 13)
      ];
    },
    b_fracdec: () => [
      126,
      cam(76, 62, 54, 4, 3) +
        fsv(178, 62, 3, 4, K[0], 26) +
        lab(256, 34, 'numérateur', null, null, 2, 14) +
        tt(256, 52, 'parts prises', K[2], 12) +
        lab(256, 82, 'dénominateur', null, null, 1, 14) +
        tt(256, 100, "parts dans l'unité", K[1], 12) +
        fle(210, 38, 192, 46, 1, K[2], 2) +
        fle(202, 82, 192, 78, 1, K[1], 2)
    ],
    frac_quant: () => [
      96,
      PTS(4, (k?: any) => rc(20 + k * 75, 30, 73, 32, k < 3 ? K[2] : CL[5]) + tt(56 + k * 75, 52, 5, k < 3 ? '#fff' : K[0], 17)) +
        tt(132, 86, 'trois quarts : 3 × 5 = 15', K[2], 15) +
        tt(170, 20, '20 partagé en 4', K[0], 14)
    ],
    conversions: () => [
      100,
      ['m', 'dm', 'cm', 'mm']
        .map((u?: any, k?: any) => box(18 + k * 84, 40, 54, 34, u, 1, 17) + (k ? arc(45 + (k - 1) * 84 + 8, 45 + k * 84 - 8, 38, 13, 1, K[2], '× 10', 13) : ''))
        .join('') + tt(170, 94, '1 m = 10 dm = 100 cm = 1 000 mm', K[0], 14)
    ],
    n_cercle: () => [
      152,
      cer(120, 76, 62, K[4]) +
        li(58, 76, 182, 76, K[1], 4) +
        li(120, 76, 160, 29, K[2], 4) +
        ci(120, 76, 4, INK) +
        tt(124, 96, 'O', K[0], 16) +
        tt(88, 94, 'diamètre', K[1], 13) +
        tt(139, 68, 'rayon', K[2], 13, 1, 'start') +
        tt(264, 60, 'longueur', K[4], 14) +
        tt(264, 78, 'du cercle', K[4], 14) +
        tt(264, 104, '≈ 3,14 × diamètre', K[4], 13)
    ],
    b_perim: () => [
      128,
      rc(60, 20, 196, 78, CL[0], 1, 0, K[4]) +
        `<rect x="60" y="20" width="196" height="78" fill="none" stroke="${K[4]}" stroke-width="5"/>` +
        tt(158, 118, 'longueur', K[1], 14) +
        tt(264, 64, 'largeur', K[2], 14, 1, 'start') +
        tt(158, 64, 'périmètre = tour', K[4], 15)
    ],
    b_durees: () => {
      const X: any = [30, 104, 230, 312];
      return [
        96,
        li(16, 58, 324, 58) +
          X.map((x?: any, k?: any) => li(x, 50, x, 66) + tt(x, 86, ['14 h 40', '15 h', '16 h', '16 h 25'][k], K[0], 13)).join('') +
          arc(30, 104, 50, 14, 1, K[1], '20 min', 13) +
          arc(104, 230, 50, 20, 1, K[2], '1 h', 14) +
          arc(230, 312, 50, 14, 1, K[1], '25 min', 13)
      ];
    },
    b_codage: () => [
      140,
      poly_(
        [
          [60, 118],
          [170, 118],
          [115, 20]
        ],
        CL[1]
      ) +
        li(80, 72, 94, 64, K[4], 3) +
        li(136, 64, 150, 72, K[4], 3) +
        poly_(
          [
            [210, 30],
            [310, 30],
            [310, 118],
            [210, 118]
          ],
          CL[2]
        ) +
        ad(210, 118, 14, -14) +
        tt(115, 136, 'isocèle', K[0], 14) +
        tt(262, 80, 'angle', K[4], 14) +
        tt(262, 98, 'droit', K[4], 14) +
        fle(244, 100, 227, 108, 1, K[4], 2)
    ],
    b_angles: () => [
      132,
      li(96, 108, 300, 108) +
        li(96, 108, 220, 18) +
        arcA(96, 108, 44, 0, 36, K[4], 4) +
        ci(96, 108, 5, K[2]) +
        tt(84, 128, 'O', K[2], 17) +
        tt(40, 104, 'sommet', K[2], 14) +
        tt(288, 128, 'A', K[0], 17) +
        tt(210, 14, 'B', K[0], 17) +
        tt(176, 92, 'angle', K[4], 15) +
        tt(262, 62, 'demi-droites', K[1], 13)
    ],
    n_symaxe: () => [
      140,
      li(170, 8, 170, 132, K[1], 3) +
        tt(186, 20, '(d)', K[1], 15) +
        li(80, 76, 260, 76, K[5], 2.5, '5 4') +
        ci(80, 76, 6, K[2]) +
        ci(260, 76, 6, K[2]) +
        tt(74, 62, 'A', K[2], 17) +
        tt(266, 62, 'B', K[2], 17) +
        ad(170, 76, 12, -12) +
        [125, 215].map((x?: any) => li(x - 3, 70, x - 3, 82, K[4], 2.6) + li(x + 3, 70, x + 3, 82, K[4], 2.6)).join('') +
        tt(125, 104, '3 cm', K[0], 14) +
        tt(215, 104, '3 cm', K[0], 14)
    ],
    b_solides: () => [
      142,
      poly_(
        [
          [70, 60],
          [190, 60],
          [190, 120],
          [70, 120]
        ],
        CL[1]
      ) +
        poly_(
          [
            [70, 60],
            [104, 30],
            [224, 30],
            [190, 60]
          ],
          '#fff'
        ) +
        poly_(
          [
            [190, 60],
            [224, 30],
            [224, 90],
            [190, 120]
          ],
          CL[0]
        ) +
        li(190, 60, 190, 120, K[2], 5) +
        ci(224, 30, 6, K[4]) +
        lab(278, 22, 'sommet', 233, 29, 4, 14) +
        lab(276, 116, 'arête', 197, 96, 2, 14) +
        tt(130, 96, 'face', K[1], 16)
    ],
    propor: () => [
      120,
      tb(
        30,
        26,
        [104, 56],
        34,
        [
          ['masse (kg)', '1', '2', '4'],
          ['prix (€)', '2,50', '5', '10']
        ],
        [1, 3]
      ) +
        fle(312, 40, 312, 80, 1, K[2], 3) +
        tt(322, 24, '× 2,5', K[2], 14, 1, 'end') +
        tt(162, 114, 'coefficient : 2,5 € par kg', K[2], 14)
    ],
    b_graph: () => {
      const h: any = [6, 9, 5];
      return [
        150,
        tb(
          8,
          34,
          [58, 32],
          32,
          [
            ['sport', 'foot', 'judo', 'vélo'],
            ['effectif', '6', '9', '5']
          ],
          [0, 2]
        ).replace(/font-size="15"/g, 'font-size="12"') +
          li(196, 122, 334, 122) +
          li(196, 122, 196, 14) +
          [3, 6, 9].map((v?: any) => li(196, 122 - v * 11, 330, 122 - v * 11, '#DEDCF2', 1) + tt(190, 126 - v * 11, v, K[5], 12, 1, 'end')).join('') +
          h
            .map((v?: any, k?: any) => rc(210 + k * 40, 122 - v * 11, 26, v * 11, K[2], 1, 2) + tt(223 + k * 40, 138, ['foot', 'judo', 'vélo'][k], K[0], 12))
            .join('') +
          tt(94, 124, 'effectif total : 20', K[3], 13)
      ];
    },
    n_hasard: () => [
      110,
      rc(26, 12, 120, 80, CL[5], 1, 18, K[5]) +
        PTS(8, (k?: any) => ci(46 + (k % 4) * 27, 36 + Math.floor(k / 4) * 32, 11, K[k === 2 || k === 5 ? 4 : 1])) +
        fsv(186, 54, 2, 8, K[0], 24) +
        tt(210, 46, 'cas favorables', K[4], 13, 1, 'start') +
        tt(210, 76, 'cas possibles', K[0], 13, 1, 'start') +
        tt(86, 107, '8 issues', K[0], 13)
    ],
    priorites: () => [
      132,
      tt(110, 24, '5 + 3 × (6 − 2)', K[0], 21) +
        rc(128, 32, 60, 4, K[4], 1, 2) +
        tt(110, 60, '5 + 3 × 4', K[0], 21) +
        rc(98, 68, 56, 4, K[2], 1, 2) +
        tt(110, 96, '5 + 12', K[0], 21) +
        rc(78, 104, 64, 4, K[1], 1, 2) +
        tt(110, 128, '17', K[3], 21) +
        tt(212, 38, '1. parenthèse', K[4], 14, 1, 'start') +
        tt(212, 74, '2. multiplication', K[2], 14, 1, 'start') +
        tt(212, 110, '3. addition', K[1], 14, 1, 'start')
    ],
    b_divis: () => [
      104,
      PTS(12, (k?: any) => rc(48 + (k % 4) * 26, 12 + Math.floor(k / 4) * 26, 24, 24, K[1], 1, 4)) +
        tt(238, 34, '12 = 3 × 4', K[0], 20) +
        tt(238, 60, '3 est un diviseur de 12', K[2], 13) +
        tt(238, 80, '12 est un multiple de 3', K[3], 13) +
        tt(99, 102, 'aucun reste', K[1], 13)
    ],
    b_carres: () => [
      118,
      PTS(16, (k?: any) => rc(60 + (k % 4) * 23, 10 + Math.floor(k / 4) * 23, 22, 22, K[1], 1, 2)) +
        tt(106, 115, '4', K[2], 16) +
        tt(48, 62, '4', K[2], 16) +
        tt(244, 48, '4^2 = 4 × 4', K[0], 21) +
        tt(244, 78, '= 16 cases', K[3], 18)
    ],
    rel_add: () => {
      const D: any = dro(-4, 4, 1, 62, 26, 312);
      return [
        112,
        D.g +
          ci(D.X(-3), 62, 6, K[4]) +
          ci(D.X(3), 62, 6, K[1]) +
          arc(D.X(0), D.X(-3), 52, 20, 1, K[4], 'distance 3', 13) +
          arc(D.X(0), D.X(3), 52, 20, 1, K[1], 'distance 3', 13) +
          tt(170, 108, '−3 et 3 sont opposés', K[0], 14)
      ];
    },
    b_repere: () => {
      const r: any = rep_({ x0: -4, x1: 4, y0: -1, y1: 4, u: 25, l: 60, h: 24, xn: '', yn: '' });
      return [
        178,
        r.g +
          li(r.X(-2), r.Y(0), r.X(-2), r.Y(3), K[2], 3, '5 4') +
          li(r.X(0), r.Y(3), r.X(-2), r.Y(3), K[1], 3, '5 4') +
          ci(r.X(-2), r.Y(3), 6, K[4]) +
          tt(r.X(-2) - 12, r.Y(3) - 6, 'A', K[4], 17) +
          tt(r.X(-2), r.Y(0) + 15, '−2', K[2], 14) +
          tt(r.X(0) + 12, r.Y(3) + 5, '3', K[1], 14) +
          tt(r.X(3) - 4, r.Y(0) + 34, 'abscisses', K[2], 13) +
          tt(r.X(0) + 12, 14, 'ordonnées', K[1], 13, 1, 'start') +
          tt(r.X(0) + 11, r.Y(0) + 15, 'O', K[0], 14)
      ];
    },
    frac_simpl: () => [
      128,
      cam(84, 58, 50, 4, 3) +
        cam(256, 58, 50, 8, 6) +
        tt(170, 66, '=', K[0], 28) +
        fsv(84, 120, '', '', K[0], 1).slice(0, 0) +
        tt(84, 126, '3 parts sur 4', K[1], 14) +
        tt(256, 126, '6 parts sur 8', K[1], 14)
    ],
    frac_add: () => [
      84,
      PTS(8, (k?: any) => rc(26 + k * 36, 22, 36, 34, k < 2 ? K[1] : k < 5 ? K[2] : '#fff', 1, 2, K[5])) +
        fsv(62, 14, '', '', K[0], 1).slice(0, 0) +
        tt(62, 76, '2 huitièmes', K[1], 13) +
        tt(152, 76, '3 huitièmes', K[2], 13) +
        tt(260, 76, 'en tout : 5 huitièmes', K[3], 13) +
        tt(170, 14, 'toutes les parts ont la même taille', K[0], 13)
    ],
    b_ecritures: () => [
      126,
      PTS(100, (k?: any) => rc(28 + Math.floor(k / 10) * 11, 8 + (k % 10) * 11, 11, 11, k < 20 ? K[2] : CL[1], 1, 1)) +
        box(176, 8, 146, 32, 'décimale : 0,2', 1, 14) +
        rc(176, 46, 146, 38, CL[2], 1, 8, K[2]) +
        tt(236, 70, 'fraction :', K[2], 14) +
        fsv(290, 65, 1, 5, K[2], 14) +
        box(176, 90, 146, 30, 'pourcentage : 20 %', 3, 14)
    ],
    substitution: () => [
      116,
      tt(170, 28, '3_x + 4', K[0], 24) +
        tt(150, 28, '', K[0]) +
        fle(156, 38, 156, 64, 1, K[2], 3) +
        tt(206, 56, '_x = 5', K[2], 17) +
        tt(170, 90, '3 × 5 + 4 = 19', K[0], 22) +
        tt(170, 112, 'le signe × est sous-entendu entre 3 et _x', K[5], 12.5)
    ],
    b_prog: () => {
      const X: any = [14, 137, 260];
      return [
        120,
        ['5', '15', '17'].map((t?: any, k?: any) => box(X[k], 42, 66, 36, t, k === 2 ? 3 : 1, 18)).join('') +
          arc(54, 162, 38, 14, 1, K[2], '× 3', 15) +
          arc(178, 286, 38, 14, 1, K[2], '+ 2', 15) +
          fle(286, 92, 180, 92, 1, K[4], 3) +
          fle(162, 92, 56, 92, 1, K[4], 3) +
          tt(233, 112, '− 2', K[4], 15) +
          tt(109, 112, 'diviser par 3', K[4], 14)
      ];
    },
    b_instr: () => [
      150,
      li(80, 120, 170, 120, K[1], 5) +
        li(170, 120, 170, 34, K[1], 5) +
        li(170, 34, 84, 34, K[1], 5) +
        li(84, 34, 84, 116, K[1], 3, '6 5') +
        li(170, 120, 226, 120, K[5], 2.5, '5 4') +
        arcA(170, 120, 30, 0, 90, K[4], 3.5) +
        tt(214, 96, '90°', K[4], 16) +
        ci(80, 120, 6, K[3]) +
        tt(70, 140, 'départ', K[3], 13) +
        box(236, 16, 98, 66, 'répéter 4 fois|avancer|tourner de 90°', 0, 11.5)
    ],
    b_somang: () => {
      const A: any = [50, 120],
        B: any = [280, 120],
        C_: any = [212, 24];
      return [
        142,
        poly_([A, B, C_], CL[0]) +
          sect(50, 120, 34, 0, 30.7, K[1]) +
          sect(280, 120, 34, 125, 180, K[2]) +
          sect(212, 24, 30, 210.7, 305, K[4]) +
          tt(98, 112, '50°', K[1], 14) +
          tt(226, 112, '60°', K[2], 14) +
          tt(206, 72, '70°', K[4], 14)
      ];
    },
    n_parall: () => {
      const a: any = 60,
        P: any = [198, 40],
        Q: any = [150, 123];
      return [
        160,
        li(24, 40, 316, 40) +
          li(24, 123, 316, 123) +
          li(221, 0, 129, 159, K[5], 3) +
          sect(P[0], P[1], 26, 180, 240, K[2], 0.8) +
          sect(Q[0], Q[1], 26, 0, 60, K[2], 0.8) +
          sect(P[0], P[1], 26, 0, 60, K[2], 0.35) +
          tt(66, 30, '(d₁)', K[0], 14) +
          tt(66, 113, '(d₂)', K[0], 14) +
          tt(254, 16, 'sécante', K[5], 13) +
          tt(262, 84, 'alternes internes', K[2], 13)
      ];
    },
    n_parallelo: () => [
      146,
      poly_(
        [
          [60, 118],
          [220, 118],
          [278, 28],
          [118, 28]
        ],
        CL[1]
      ) +
        li(118, 28, 118, 118, K[4], 3, '6 4') +
        ad(118, 118, 12, -12) +
        tt(140, 78, 'hauteur', K[4], 14, 1, 'start').replace('x="140', 'x="126') +
        tt(140, 138, 'base', K[1], 15) +
        tt(60, 72, 'côté', K[5], 13)
    ],
    b_transfo: () => {
      const F: any = (x?: any, y?: any, m?: any, r?: any) =>
          `<g transform="translate(${x} ${y}) scale(${m} ${r})"><path d="M0 0 V-46 L24 -34 L0 -22" fill="${CL[1]}" stroke="${K[1]}" stroke-width="3" stroke-linejoin="round"/></g>`,
        G: any = (x?: any, y?: any, m?: any, r?: any) => F(x, y, m, r).replace(CL[1], CL[2]).replace(K[1], K[2]);
      return [
        118,
        F(12, 76, 1, 1) +
          G(66, 70, 1, 1) +
          fle(40, 60, 62, 57, 1, K[4], 2) +
          tt(52, 110, 'translation', K[0], 13) +
          F(134, 76, 1, 1) +
          G(206, 76, -1, 1) +
          li(170, 16, 170, 90, K[4], 2.5) +
          tt(170, 110, 'sym. axiale', K[0], 13) +
          F(254, 58, 1, 1) +
          G(316, 38, -1, -1).replace('46', '46') +
          ci(285, 48, 4, K[4]) +
          tt(286, 110, 'sym. centrale', K[0], 13)
      ];
    },
    aires: () => [
      136,
      poly_(
        [
          [60, 22],
          [240, 22],
          [240, 108],
          [60, 108]
        ],
        '#fff',
        K[5]
      ) +
        poly_(
          [
            [60, 108],
            [240, 108],
            [170, 22]
          ],
          CL[2],
          K[2]
        ) +
        li(170, 22, 170, 108, K[4], 3, '6 4') +
        ad(170, 108, 12, -12) +
        tt(163, 90, 'hauteur', K[4], 13, 1, 'end') +
        tt(150, 128, 'base', K[1], 15) +
        fsv(290, 62, 'base × h', 2, K[2], 13)
    ],
    b_convav: () => [
      134,
      PTS(100, (k?: any) => rc(40 + (k % 10) * 11, 6 + Math.floor(k / 10) * 11, 11, 11, k === 90 ? K[2] : CL[1], 1, 1)) +
        tt(96, 130, '1 dm = 10 cm', K[0], 13) +
        tt(240, 40, '10 × 10', K[1], 20) +
        tt(240, 64, '1 dm² = 100 cm²', K[0], 16) +
        tt(240, 96, 'un carreau : 1 cm²', K[2], 13)
    ],
    volumes: () => [
      142,
      poly_(
        [
          [60, 62],
          [170, 62],
          [170, 118],
          [60, 118]
        ],
        CL[1]
      ) +
        poly_(
          [
            [60, 62],
            [92, 34],
            [202, 34],
            [170, 62]
          ],
          '#fff'
        ) +
        poly_(
          [
            [170, 62],
            [202, 34],
            [202, 90],
            [170, 118]
          ],
          CL[1]
        ) +
        poly_(
          [
            [60, 118],
            [92, 90],
            [202, 90],
            [170, 118]
          ],
          K[2],
          K[2],
          0.55,
          1
        ) +
        tt(130, 110, 'base', '#fff', 14) +
        li(48, 62, 48, 118, K[4], 3) +
        tt(26, 94, 'h', K[4], 16) +
        `<path d="M238 40 V112 A36 11 0 0 0 310 112 V40" fill="${CL[1]}" stroke="${K[0]}" stroke-width="2.4"/>` +
        ell(274, 40, 36, 11, K[0], '#fff') +
        ell(274, 112, 36, 11, K[2], K[2]) +
        tt(274, 117, 'base', '#fff', 13) +
        tt(120, 137, 'prisme droit', K[0], 13) +
        tt(274, 139, 'cylindre', K[0], 13)
    ],
    b_recprop: () => {
      const r: any = rep_({ x0: 0, x1: 6, y0: 0, y1: 12, sy: 2, ux: 34, uy: 20, l: 50, h: 22, xn: 'kg', yn: '€' });
      return [
        168,
        r.g +
          li(r.X(0), r.Y(0), r.X(5.8), r.Y(11.6), K[1], 2.5) +
          PTS(5, (k?: any) => ci(r.X(k + 1), r.Y(2 * k + 2), 5, K[2])) +
          ci(r.X(0), r.Y(0), 6, K[4]) +
          tt(296, 74, 'points', K[2], 13) +
          tt(296, 90, 'alignés avec', K[2], 13) +
          tt(296, 106, "l'origine", K[4], 13)
      ];
    },
    pourcent: () => [
      84,
      PTS(10, (k?: any) => rc(20 + k * 30, 26, 30, 32, k < 8 ? CL[1] : K[4], 1, 2, K[1]) + tt(35 + k * 30, 47, '6 €', k < 8 ? K[1] : '#fff', 12)) +
        tt(140, 76, 'il reste 48 € (80 %)', K[1], 14) +
        tt(272, 76, '−20 % : 12 €', K[4], 13) +
        tt(170, 16, '60 € partagés en 10 parts', K[0], 13)
    ],
    moyenne: () => [
      130,
      [2, 4, 9].map((n?: any, c?: any) => PTS(n, (k?: any) => rc(40 + c * 46, 104 - k * 11, 34, 10, K[k >= 5 ? 4 : 1], 1, 2))).join('') +
        li(30, 59, 316, 59, K[3], 3, '6 4') +
        PTS(3, (c?: any) => PTS(5, (k?: any) => rc(204 + c * 38, 104 - k * 11, 30, 10, K[3], 1, 2))) +
        tt(103, 128, '2 ; 4 ; 9', K[0], 14) +
        tt(258, 128, '5 ; 5 ; 5', K[3], 14) +
        tt(258, 46, 'moyenne : 5', K[3], 14)
    ],
    frequence: () => [
      124,
      tb(
        10,
        10,
        [108, 70],
        30,
        [
          ['lunettes', 'oui', 'non', 'total'],
          ['effectif', '5', '15', '20'],
          ['fréquence', '0,25', '0,75', '1']
        ],
        [0, 2, 3]
      ) + tt(170, 119, 'population : 20 élèves. Caractère : porter des lunettes', K[0], 12)
    ],
    probas: () => [
      118,
      cadreU() +
        PTS(6, (k?: any) => ci(64 + k * 42, 62, 15, K[k % 2 ? 2 : 5]) + tt(64 + k * 42, 68, k + 1, '#fff', 17)) +
        tt(170, 26, 'univers : 6 issues', K[0], 14) +
        PTS(3, (k?: any) => cer(106 + k * 84, 62, 19, K[2], 3)) +
        tt(170, 104, 'événement « nombre pair » : 3 issues', K[2], 14)
    ],
    rel_mul: () => {
      const c: any = (x?: any, y?: any, t?: any, k?: any) => rc(x, y, 60, 32, CL[k], 1, 6, K[k]) + tt(x + 30, y + 23, t, K[k], 22);
      return [
        124,
        tt(98, 46, '+', K[0], 22) +
          tt(98, 86, '−', K[0], 22) +
          tt(150, 18, '+', K[0], 22) +
          tt(216, 18, '−', K[0], 22) +
          tt(66, 20, '×', K[0], 20) +
          c(120, 26, '+', 3) +
          c(186, 26, '−', 4) +
          c(120, 66, '−', 4) +
          c(186, 66, '+', 3) +
          tt(170, 118, 'mêmes signes : + ; signes contraires : −', K[0], 13)
      ];
    },
    n_fracmul: () => [
      122,
      PTS(12, (k?: any) => {
        const c: any = k % 4,
          l: any = Math.floor(k / 4);
        return rc(48 + c * 34, 10 + l * 30, 34, 30, c < 3 ? (l < 2 ? K[2] : CL[1]) : '#fff', 1, 2, K[5]);
      }) +
        tt(99, 118, '3 colonnes sur 4', K[1], 13) +
        tt(264, 36, '6 cases sur 12', K[2], 14) +
        tt(264, 74, '=', K[0], 20) +
        fsv(232, 70, 6, 12, K[2], 17) +
        fsv(294, 70, 1, 2, K[3], 17)
    ],
    puissances: () => [
      110,
      tt(76, 62, '2', K[1], 40) +
        tt(100, 40, '3', K[2], 24) +
        tt(150, 62, '=', K[0], 26) +
        tt(236, 62, '2 × 2 × 2 = 8', K[0], 22) +
        tt(158, 20, 'exposant', K[2], 14) +
        fle(118, 18, 108, 26, 1, K[2], 2) +
        tt(204, 90, '3 facteurs égaux', K[1], 14) +
        li(172, 72, 240, 72, K[1], 3)
    ],
    b_scien: () => [
      100,
      tt(170, 34, '45 000 = 4,5 × 10^4', K[0], 23) +
        [0, 1, 2, 3].map((k?: any) => arc(262 - k * 48, 214 - k * 48, 78, 12, 1, K[2])).join('') +
        tt(280, 92, 'virgule', K[5], 13) +
        tt(96, 92, '4 rangs', K[2], 15)
    ],
    reduire: () => [
      130,
      rc(80, 26, 170, 66, CL[0], 1, 0) +
        li(80, 26, 250, 26, K[1], 5) +
        li(80, 92, 250, 92, K[1], 5) +
        li(80, 26, 80, 92, K[2], 5) +
        li(250, 26, 250, 92, K[2], 5) +
        tt(165, 18, '_x', K[1], 18) +
        tt(165, 110, '_x', K[1], 18) +
        tt(66, 64, '3', K[2], 17) +
        tt(264, 64, '3', K[2], 17) +
        tt(165, 65, 'tour : 2_x + 6', K[0], 17)
    ],
    developper: () => [
      128,
      rc(60, 26, 130, 70, K[1], 0.85, 0) +
        rc(190, 26, 80, 70, K[2], 0.85, 0) +
        tt(125, 68, '4 × _x', '#fff', 19) +
        tt(230, 68, '4 × 3', '#fff', 18) +
        tt(125, 18, '_x', K[1], 17) +
        tt(230, 18, '3', K[2], 17) +
        tt(44, 68, '4', K[0], 18) +
        tt(165, 120, '4(_x + 3) = 4_x + 12', K[0], 17)
    ],
    equations: () => [
      148,
      tt(170, 20, '3_x + 2 = 14', K[0], 21) +
        li(116, 28, 176, 28, K[1], 3) +
        li(196, 28, 222, 28, K[4], 3) +
        tt(82, 44, 'membre de gauche', K[1], 12.5) +
        tt(264, 44, 'membre de droite', K[4], 12.5) +
        li(170, 100, 170, 138, INK, 5) +
        li(136, 140, 204, 140, INK, 5) +
        li(60, 100, 280, 100, INK, 5) +
        PTS(3, (k?: any) => rc(30 + k * 26, 74, 24, 23, K[1]) + tt(42 + k * 26, 91, '_x', '#fff', 15)) +
        rc(108, 74, 24, 23, K[2]) +
        tt(120, 91, 2, '#fff', 14) +
        rc(226, 66, 72, 31, K[4]) +
        tt(262, 87, 14, '#fff', 16)
    ],
    pythagore: () => [
      166,
      triR(
        0,
        tt(186, 74, 'hypoténuse', K[4], 15, 1, 'start') +
          li(62, 26, 268, 142, K[4], 5) +
          tt(150, 162, "côté de l'angle droit", K[1], 13) +
          tt(52, 90, 'côté', K[1], 13, 1, 'end')
      )
    ],
    b_cos: () => [
      166,
      triR(
        0,
        li(62, 26, 268, 142, K[4], 5) +
          li(62, 142, 268, 142, K[1], 5) +
          arcA(268, 142, 38, 150.6, 180, K[2], 4) +
          tt(178, 72, 'hypoténuse', K[4], 15, 1, 'start') +
          tt(156, 162, 'côté adjacent à C', K[1], 14)
      )
    ],
    vitesse: () => [
      104,
      li(20, 54, 320, 54, K[5], 6) +
        ci(24, 54, 6, K[0]) +
        ci(170, 54, 6, K[1]) +
        ci(316, 54, 6, K[2]) +
        arc(24, 170, 44, 14, 1, K[1], '30 min', 14) +
        arc(170, 316, 44, 14, 1, K[1], '30 min', 14) +
        tt(24, 80, '0 km', K[0], 13) +
        tt(170, 80, '40 km', K[1], 14) +
        tt(306, 80, '80 km', K[2], 14) +
        tt(170, 100, 'en 1 h : 80 km, donc 80 km/h', K[2], 14)
    ],
    n_ratio: () => [
      90,
      PTS(8, (k?: any) => rc(22 + k * 37, 28, 37, 32, K[k < 3 ? 2 : 1], 1, 3) + tt(40.5 + k * 37, 49, '5 €', '#fff', 14)) +
        tt(77, 80, '3 parts : 15 €', K[2], 14) +
        tt(226, 80, '5 parts : 25 €', K[1], 14) +
        tt(170, 18, '40 € en 8 parts égales', K[0], 13)
    ],
    n_pyram: () => [
      146,
      poly_(
        [
          [40, 118],
          [130, 118],
          [164, 92],
          [74, 92]
        ],
        CL[2],
        K[2]
      ) +
        [
          [40, 118],
          [130, 118],
          [164, 92]
        ]
          .map((p?: any) => li(102, 14, ...p))
          .join('') +
        li(102, 14, 74, 92, K[0], 2, '5 4') +
        li(102, 14, 102, 105, K[4], 3, '6 4') +
        ad(102, 105, 10, -10) +
        `<path d="M218 112 L268 14 L318 112" fill="${CL[0]}" stroke="${K[0]}" stroke-width="2.6"/>` +
        ell(268, 112, 50, 13, K[2], CL[2]) +
        li(268, 14, 268, 112, K[4], 3, '6 4') +
        tt(185, 60, 'hauteur', K[4], 14) +
        tt(100, 138, 'pyramide', K[0], 13) +
        tt(268, 142, 'cône', K[0], 13)
    ],
    mediane: () => [
      96,
      [3, 5, 7, 9, 12].map((v?: any, k?: any) => rc(38 + k * 54, 26, 46, 36, K[k === 2 ? 3 : k < 2 ? 1 : 2]) + tt(61 + k * 54, 50, v, '#fff', 18)).join('') +
        tt(88, 84, '2 valeurs', K[1], 14) +
        tt(169, 84, 'médiane', K[3], 14) +
        tt(250, 84, '2 valeurs', K[2], 14) +
        tt(170, 17, "série rangée dans l'ordre croissant", K[0], 13)
    ],
    moy_pond: () => [
      112,
      tb(
        48,
        8,
        [90, 74],
        30,
        [
          ['note', '10', '15'],
          ['effectif', '3', '2']
        ],
        [0, 2]
      ) +
        tt(120, 100, '3 × 10 + 2 × 15', K[0], 15).replace('x="120', 'x="126') +
        li(66, 105, 186, 105, K[0], 1.8).slice(0, 0) +
        tt(262, 100, '= 60 pour 5 élèves', K[3], 14)
    ],
    n_premiers: () => {
      const N: any = (x?: any, y?: any, t?: any, p?: any) =>
          p ? ci(x, y, 16, K[3]) + tt(x, y + 6, t, '#fff', 16) : rc(x - 20, y - 15, 40, 30, CL[1], 1, 7, K[1]) + tt(x, y + 6, t, K[1], 16),
        B: any = (a?: any, b?: any, c?: any, d?: any) => li(a, b, c, d, K[5], 2.5);
      return [
        150,
        B(130, 22, 88, 58) +
          B(130, 22, 172, 58) +
          B(172, 58, 134, 96) +
          B(172, 58, 212, 96) +
          B(212, 96, 176, 132) +
          B(212, 96, 250, 132) +
          N(130, 20, 60) +
          N(88, 58, 2, 1) +
          N(172, 58, 30) +
          N(134, 96, 2, 1) +
          N(212, 96, 15) +
          N(176, 132, 3, 1) +
          N(250, 132, 5, 1) +
          tt(258, 40, '2 × 2 × 3 × 5', K[3], 15)
      ];
    },
    coef_mult: () => [
      118,
      rc(20, 40, 200, 30, K[1]) +
        tt(120, 60, 'valeur de départ : 100 %', '#fff', 13) +
        rc(220, 40, 30, 30, K[2]) +
        tt(236, 32, '+ 15 %', K[2], 14) +
        tt(292, 52, 'arrivée :', K[3], 13) +
        tt(292, 69, '115 %', K[3], 15) +
        arc(60, 280, 78, -18, 1, K[3]) +
        tt(170, 112, '× 1,15', K[3], 17)
    ],
    evolution: () => [
      118,
      rc(60, 38, 56, 64, K[1]) +
        rc(170, 22, 56, 80, CL[1]) +
        rc(170, 22, 56, 16, K[2]) +
        li(116, 38, 240, 38, K[5], 2, '5 4') +
        tt(88, 74, '40 €', '#fff', 15) +
        tt(198, 74, '50 €', K[1], 15) +
        tt(88, 116, 'départ', K[0], 13) +
        tt(198, 116, 'arrivée', K[0], 13) +
        tt(238, 34, 'écart : 10 €', K[2], 13, 1, 'start') +
        tt(238, 64, '10 sur 40 = 0,25', K[3], 13, 1, 'start').replace('x="238', 'x="234') +
        tt(238, 82, 'soit 25 %', K[3], 14, 1, 'start')
    ],
    n_dbl: () => [
      146,
      rc(66, 26, 100, 62, K[1], 0.85, 0) +
        rc(166, 26, 70, 62, K[2], 0.85, 0) +
        rc(66, 88, 100, 36, K[3], 0.85, 0) +
        rc(166, 88, 70, 36, K[4], 0.85, 0) +
        tt(116, 62, '_a × _c', '#fff', 16) +
        tt(201, 62, '_a × _d', '#fff', 15) +
        tt(116, 111, '_b × _c', '#fff', 15) +
        tt(201, 111, '_b × _d', '#fff', 15) +
        tt(116, 18, '_c', K[0], 17) +
        tt(201, 18, '_d', K[0], 17) +
        tt(52, 62, '_a', K[0], 17) +
        tt(52, 111, '_b', K[0], 17) +
        tt(290, 78, '4 produits', K[0], 14)
    ],
    n_nul: () => [
      116,
      tt(170, 24, '(_x − 2)(8 − _x) = 0', K[0], 20) +
        fle(140, 34, 92, 58, 1, K[1], 2.6) +
        fle(196, 34, 246, 58, 1, K[2], 2.6) +
        tt(84, 78, '_x − 2 = 0', K[1], 17) +
        tt(254, 78, '8 − _x = 0', K[2], 17) +
        tt(170, 78, 'ou', K[0], 15) +
        tt(84, 106, '_x = 2', K[3], 18) +
        tt(254, 106, '_x = 8', K[3], 18)
    ],
    n_fonction: () => {
      const F: any = (y?: any, a?: any, b?: any, c?: any) =>
        ci(52, y, 16, K[1]) +
        tt(52, y + 6, a, '#fff', 16) +
        fle(70, y, 124, mix(y, 64, 0.7), 1, K[1], 2.4) +
        fle(216, mix(y, 64, 0.7), 268, y, 1, K[3], 2.4) +
        ci(288, y, 16, K[3]) +
        tt(288, y + 6, b, '#fff', 16);
      return [
        142,
        F(24, 1, 3) +
          F(64, 2, 5) +
          F(104, 3, 7) +
          rc(126, 32, 88, 64, CL[2], 1, 12, K[2]) +
          tt(170, 60, 'fonction _f', K[2], 15) +
          tt(170, 80, 'une règle', K[2], 12) +
          tt(52, 137, 'nombre _x', K[1], 14) +
          tt(284, 137, 'image _f(_x)', K[3], 14)
      ];
    },
    b_fgraph: () => {
      const r: any = rep_({ x0: 0, x1: 6, y0: 0, y1: 5, ux: 38, uy: 25, l: 40, h: 22 }),
        f: any = (x?: any) => 4 - 0.25 * (x - 4) ** 2 + 0;
      return [
        172,
        r.g +
          trace(cb(f, r, 0.3, 6), 1, K[0]) +
          fle(r.X(2), r.Y(0), r.X(2), r.Y(3) + 4, 1, K[1]) +
          fle(r.X(2), r.Y(3), r.X(0) + 4, r.Y(3), 1, K[2]) +
          ci(r.X(2), r.Y(3), 5, K[4]) +
          tt(r.X(2) + 12, r.Y(1), 'antécédent : 2', K[1], 13, 1, 'start') +
          tt(r.X(1) + 2, r.Y(3) - 8, 'image : 3', K[2], 13)
      ];
    },
    fonctions: () => [
      110,
      ci(40, 50, 21, K[1]) +
        tt(40, 57, 4, '#fff', 19) +
        fle(64, 50, 96, 50, 1) +
        box(98, 26, 62, 48, '× 3', 2, 19) +
        fle(162, 50, 186, 50, 1) +
        box(188, 26, 62, 48, '− 2', 2, 19) +
        fle(252, 50, 278, 50, 1) +
        ci(300, 50, 21, K[3]) +
        tt(300, 57, 10, '#fff', 19) +
        tt(48, 96, 'antécédent', K[1], 14) +
        tt(296, 96, 'image', K[3], 14) +
        tt(174, 98, '_f(_x) = 3_x − 2', K[0], 16)
    ],
    n_lin: () => {
      const r: any = rep_({ x0: -3, x1: 4, y0: -2, y1: 4, u: 24, l: 60, h: 22 });
      return [
        184,
        r.g +
          li(r.X(-2), r.Y(-2), r.X(4), r.Y(4), K[1], 3.5) +
          ci(r.X(0), r.Y(0), 6, K[4]) +
          tt(r.X(0) + 34, r.Y(0) + 32, 'origine', K[4], 14) +
          tt(286, 70, '_f(_x) = _a_x', K[1], 16)
      ];
    },
    affine_coef: () => {
      const r: any = rep_({ x0: -1, x1: 4, y0: 0, y1: 8, ux: 40, uy: 19, l: 40, h: 22 });
      return [
        198,
        r.g +
          li(r.X(-0.5), r.Y(0), r.X(3.4), r.Y(7.8), K[1], 3.5) +
          ci(r.X(0), r.Y(1), 6, K[4]) +
          tt(r.X(0) + 12, r.Y(1) + 6, '_b = 1', K[4], 15, 1, 'start') +
          li(r.X(2), r.Y(5), r.X(3), r.Y(5), K[5], 3) +
          li(r.X(3), r.Y(5), r.X(3), r.Y(7), K[2], 4) +
          tt(r.X(2.5), r.Y(5) + 16, '+ 1', K[5], 13) +
          tt(r.X(3) + 8, r.Y(6) + 5, '_a = 2', K[2], 15, 1, 'start')
      ];
    },
    b_thales: () => {
      const A: any = [170, 14],
        B: any = [50, 142],
        C_: any = [282, 142],
        t: any = 0.55,
        M_: any = [mix(170, 50, t), mix(14, 142, t)],
        N: any = [mix(170, 282, t), mix(14, 142, t)];
      return [
        164,
        poly_([A, B, C_], CL[0]) +
          poly_([A, M_, N], CL[2], K[2]) +
          li(...M_, ...N, K[4], 4) +
          li(...B, ...C_, K[4], 4) +
          tt(186, 16, 'A', K[0], 16) +
          tt(M_[0] - 14, M_[1] + 2, 'M', K[0], 16) +
          tt(N[0] + 14, N[1] + 2, 'N', K[0], 16) +
          tt(38, 158, 'B', K[0], 16) +
          tt(296, 158, 'C', K[0], 16) +
          tt(170, 116, 'droites parallèles', K[4], 13)
      ];
    },
    trigo: () => [
      168,
      triR(
        0,
        li(62, 26, 268, 142, K[4], 5) +
          li(62, 142, 268, 142, K[1], 5) +
          li(62, 26, 62, 142, K[2], 5) +
          ad(62, 142, 14, -14) +
          arcA(268, 142, 38, 150.6, 180, K[3], 4) +
          tt(178, 72, 'hypoténuse', K[4], 15, 1, 'start') +
          tt(166, 163, 'côté adjacent', K[1], 14) +
          tt(70, 100, 'côté opposé', K[2], 13, 1, 'start')
      )
    ],
    n_agr: () => [
      116,
      rc(40, 60, 40, 30, K[1], 1, 0) +
        PTS(4, (k?: any) => rc(180 + (k % 2) * 40, 30 + Math.floor(k / 2) * 30, 40, 30, K[k === 2 ? 1 : 2], 1, 0)) +
        fle(94, 74, 166, 74, 1) +
        tt(130, 64, '× 2', K[0], 17) +
        tt(60, 110, 'aire : 1 fois', K[1], 13) +
        tt(222, 110, 'aire : 2 × 2 = 4 fois', K[2], 13)
    ],
    n_deux: () => arb('P', 'F', ['0,5', '0,5'], ['0,5', '0,5', '0,5', '0,5'], ['(P ; P)', '(P ; F)', '(F ; P)', '(F ; F)']),
    tva: () => [
      90,
      rc(20, 26, 220, 34, K[1]) +
        rc(240, 26, 44, 34, K[2]) +
        tt(130, 48, 'prix HT : 50 €', '#fff', 15) +
        tt(262, 48, '10 €', '#fff', 14) +
        tt(262, 18, 'TVA', K[2], 14) +
        li(20, 68, 284, 68, K[3], 3) +
        tt(152, 86, 'prix TTC : 60 €', K[3], 15)
    ],
    fct_sens: () => {
      const g: any = (x?: any, a?: any, t?: any, c?: any) =>
        li(x, 100, x + 88, 100, K[5], 2) +
        li(x + 10, 110, x + 10, 14, K[5], 2) +
        li(x + 14, a > 0 ? 88 : a < 0 ? 24 : 56, x + 82, a > 0 ? 24 : a < 0 ? 88 : 56, K[c], 4) +
        tt(x + 46, 126, t, K[c], 13) +
        tt(x + 58, a > 0 ? 88 : a < 0 ? 24 : 42, a > 0 ? '_a > 0' : a < 0 ? '_a < 0' : '_a = 0', K[c], 14);
      return [134, g(12, 1, 'croissante', 3).replace('_', '_') + g(124, -1, 'décroissante', 4) + g(236, 0, 'constante', 1)];
    },
    n_suite: () => [
      138,
      [40, 46, 55, 61]
        .map((v?: any, k?: any) => {
          const x: any = 116 + k * 60;
          return (
            rc(x - 26, 12, 52, 30, CL[2], 1, 7, K[2]) +
            tt(x, 33, k + 1, K[2], 17) +
            fle(x, 46, x, 62, 1, K[5], 2) +
            rc(x - 26, 64, 52, 32, CL[1], 1, 7, K[1]) +
            tt(x, 86, v, K[1], 17) +
            tt(x - 3, 118, '_u', K[0], 17) +
            tt(x + 7, 122, k + 1, K[0], 11)
          );
        })
        .join('') +
        tt(44, 33, 'rang _n', K[2], 14) +
        tt(44, 86, 'terme', K[1], 14) +
        tt(44, 118, 'notation', K[0], 13)
    ],
    suite_suiv: () => [98, suite([4, 7, 10, 13], 38, '+ 3')],
    suite_terme: () => [122, suite([5, 8, 11, 14], 38, '+ 3') + tt(170, 117, '14 = 5 + 3 × 3', K[3], 14)],
    suite_raison: () => [
      118,
      PTS(5, (k?: any) => {
        const x: any = 34 + k * 68;
        return ci(x, 60, 9, K[1]) + tt(x - 3, 88, '_u', K[0], 15) + tt(x + 6, 92, k + 1, K[0], 10) + (k ? arc(x - 60, x - 8, 50, 14, 1, K[2], k, 14) : '');
      }) + tt(170, 114, '5 termes, 4 intervalles', K[2], 14)
    ],
    suite_somme: () => [
      128,
      PTS(4, (l?: any) => PTS(5, (k?: any) => ci(44 + k * 27, 20 + l * 25, 11, K[k <= l ? 1 : 2]))) +
        tt(252, 36, '1 + 2 + 3 + 4', K[1], 15) +
        tt(252, 60, 'moitié de 4 × 5', K[0], 14) +
        tt(252, 86, '= 10', K[3], 18) +
        tt(98, 125, 'deux fois la somme', K[0], 13)
    ],
    poly_image: () => {
      const r1: any = rep_({ x0: -2, x1: 2, y0: 0, y1: 4, u: 24, l: 32, h: 22, xn: '', yn: '' }),
        r2: any = rep_({ x0: -2, x1: 2, y0: 0, y1: 4, u: 24, l: 210, h: 22, xn: '', yn: '' });
      return [
        150,
        r1.g +
          r2.g +
          trace(
            cb((x?: any) => x * x, r1, -2, 2),
            1,
            K[1]
          ) +
          trace(
            cb((x?: any) => 4 - x * x, r2, -2, 2),
            1,
            K[2]
          ) +
          tt(80, 147, '_a > 0', K[1], 14) +
          tt(258, 147, '_a < 0', K[2], 14)
      ];
    },
    n_tangente: () => {
      const r: any = rep_({ x0: -2, x1: 3, y0: -1, y1: 5, u: 25, l: 60, h: 22 });
      return [
        186,
        r.g +
          trace(
            cb((x?: any) => x * x, r, -2, 2.23),
            1,
            K[1]
          ) +
          li(r.X(0.02), r.Y(-0.96), r.X(2.95), r.Y(4.9), K[2], 3) +
          li(r.X(1), r.Y(1), r.X(2), r.Y(1), K[5], 3) +
          li(r.X(2), r.Y(1), r.X(2), r.Y(3), K[4], 4) +
          ci(r.X(1), r.Y(1), 5.5, K[4]) +
          tt(r.X(1) - 12, r.Y(1) - 6, 'A', K[4], 15) +
          tt(r.X(2) + 7, r.Y(2) + 5, '+ 2', K[4], 14, 1, 'start') +
          tt(r.X(1.6), r.Y(1) + 15, '+ 1', K[5], 12) +
          tt(262, 60, 'tangente', K[2], 15) +
          tt(262, 82, 'courbe', K[1], 15)
      ];
    },
    derivee2: () => {
      const r: any = rep_({ x0: -3, x1: 3, y0: 0, y1: 6, u: 23, l: 54, h: 22 }),
        T: any = (a?: any, c?: any) => {
          const m: any = 2 * a,
            d: any = (0.75 / Math.sqrt(1 + m * m)) * 1.6;
          return li(r.X(a - d), r.Y(a * a - m * d), r.X(a + d), r.Y(a * a + m * d), K[c], 4) + ci(r.X(a), r.Y(a * a), 4, K[c]);
        };
      return [
        184,
        r.g +
          trace(
            cb((x?: any) => x * x, r, -2.4, 2.4),
            1,
            K[5]
          ) +
          T(-1.5, 4) +
          T(0, 1) +
          T(1.5, 3) +
          tt(276, 52, '_x = 1,5 : pente 3', K[3], 13) +
          tt(276, 78, '_x = 0 : pente 0', K[1], 13) +
          tt(276, 104, '_x = −1,5 : pente −3', K[4], 12.5)
      ];
    },
    extremum: () => {
      const L: any = (y1?: any, y2?: any) => `<rect x="10" y="${y1}" width="320" height="${y2 - y1}" fill="none" stroke="${K[5]}" stroke-width="1.6"/>`;
      return [
        138,
        L(6, 34) +
          L(34, 64) +
          L(64, 132) +
          li(76, 6, 76, 132, K[5], 1.6) +
          tt(43, 26, '_x', K[0], 15) +
          tt(43, 55, '_f′(_x)', K[0], 15) +
          tt(43, 104, '_f(_x)', K[0], 15) +
          tt(92, 26, '0', K[0], 14) +
          tt(202, 26, '3', K[0], 14) +
          tt(316, 26, '8', K[0], 14) +
          tt(146, 55, '−', K[4], 20) +
          tt(202, 55, '0', K[0], 14) +
          tt(258, 55, '+', K[3], 20) +
          fle(96, 78, 186, 114, 1, K[4]) +
          fle(220, 114, 312, 78, 1, K[3]) +
          tt(202, 122, 'min', K[1], 14)
      ];
    },
    evol_succ: () => [
      112,
      ['100 €', '120 €', '108 €'].map((t?: any, k?: any) => box(12 + k * 124, 40, 70, 34, t, k === 2 ? 3 : 1, 15)).join('') +
        arc(54, 164, 36, 12, 1, K[2], '× 1,2', 14) +
        arc(178, 288, 36, 12, 1, K[4], '× 0,9', 14) +
        arc(47, 292, 80, -14, 1, K[3]) +
        tt(170, 110, '1,2 × 0,9 = 1,08', K[3], 15)
    ],
    proba_union: () => [
      142,
      `<rect x="16" y="6" width="308" height="126" rx="10" fill="#fff" stroke="${K[5]}" stroke-width="2"/>` +
        ci(130, 70, 52, K[1], 0.35) +
        ci(200, 70, 52, K[2], 0.35) +
        cer(130, 70, 52, K[1]) +
        cer(200, 70, 52, K[2]) +
        tt(104, 76, 'A', K[1], 20) +
        tt(226, 76, 'B', K[2], 20) +
        tt(165, 75, 'A ∩ B', K[0], 11.5) +
        tt(286, 122, 'A ∪ B', K[0], 14) +
        tt(286, 106, 'en couleur :', K[5], 11.5)
    ],
    point_moyen: () => {
      const r: any = rep_({ x0: 0, x1: 8, y0: 0, y1: 10, sy: 2, ux: 27, uy: 25, l: 46, h: 22 }),
        P: any = [
          [1, 2],
          [3, 5],
          [5, 5],
          [7, 8]
        ];
      return [
        172,
        r.g +
          P.map((p?: any) => ci(r.X(p[0]), r.Y(p[1]), 5.5, K[1])).join('') +
          li(r.X(4), r.Y(0), r.X(4), r.Y(5), K[2], 2.5, '5 4') +
          li(r.X(0), r.Y(5), r.X(4), r.Y(5), K[2], 2.5, '5 4') +
          ci(r.X(4), r.Y(5), 7, K[2]) +
          tt(r.X(4) + 2, r.Y(5) - 12, 'G(4 ; 5)', K[2], 15)
      ];
    },
    vecteurs: () => {
      const u: any = 26;
      let g: any = '';
      for (let i: any = 0; i <= 8; i++) g += ln(50 + i * u, 10, 50 + i * u, 10 + 5 * u, '#DEDCF2', 1);
      for (let j: any = 0; j <= 5; j++) g += ln(50, 10 + j * u, 50 + 8 * u, 10 + j * u, '#DEDCF2', 1);
      return [
        160,
        g +
          li(102, 114, 206, 114, K[1], 3, '6 4') +
          li(206, 114, 206, 36, K[2], 3, '6 4') +
          fle(102, 114, 206, 36, 1, K[4], 4) +
          tt(92, 128, 'A', K[0], 17) +
          tt(216, 32, 'B', K[0], 17) +
          tt(154, 132, '+ 4', K[1], 15) +
          tt(214, 82, '+ 3', K[2], 15, 1, 'start')
      ];
    },
    geo_reco: () => [
      194,
      suite([5, 8, 11, 14], 38, '+ 3', 1, 0) +
        suite([3, 6, 12, 24], 138, '× 2', 2, 0) +
        tt(170, 88, 'arithmétique', K[1], 14) +
        tt(170, 190, 'géométrique', K[2], 14)
    ],
    geo_suiv: () => [98, suite([5, 15, 45, 135], 38, '× 3')],
    geo_terme: () => [122, suite([5, 10, 20, 40], 38, '× 2') + tt(170, 117, '40 = 5 × 2^3', K[3], 14)],
    expo: () => {
      const r: any = rep_({ x0: -2, x1: 3, y0: 0, y1: 5, u: 28, l: 50, h: 22 });
      return [
        184,
        r.g +
          trace(
            cb((x?: any) => 1.7 ** x, r, -2, 3),
            1,
            K[3]
          ) +
          trace(
            cb((x?: any) => 0.55 ** x, r, -2, 3),
            1,
            K[4]
          ) +
          ci(r.X(0), r.Y(1), 5.5, K[2]) +
          tt(r.X(3) + 48, r.Y(4.6), '_q > 1', K[3], 15) +
          tt(r.X(3) + 58, r.Y(0.7), '0 < _q < 1', K[4], 14) +
          tt(r.X(0) + 20, r.Y(1) - 12, '1', K[2], 15)
      ];
    },
    logdec: () => [
      130,
      box(30, 48, 78, 36, '3', 1, 19) +
        box(226, 48, 84, 36, '1 000', 3, 18) +
        arc(74, 262, 44, 14, 1, K[2], '10^3 = 1 000', 14) +
        arc(262, 74, 90, -12, 1, K[4]) +
        tt(168, 122, 'log(1 000) = 3', K[4], 15) +
        tt(44, 40, 'exposant', K[1], 12)
    ],
    derivee3: () => [
      112,
      tt(74, 62, '_x^3', K[1], 36) +
        fle(116, 52, 204, 52, 1, K[0], 3) +
        tt(160, 42, 'dériver', K[0], 14) +
        tt(252, 62, '3_x^2', K[3], 36) +
        tt(236, 92, "l'exposant 3 passe devant", K[2], 12.5) +
        tt(270, 18, '3 − 1 = 2', K[4], 14) +
        fle(278, 24, 282, 32, 1, K[4], 2)
    ],
    arbre: () => arb('A', 'Ā', ['0,4', '0,6'], ['0,5', '0,5', '0,1', '0,9'], ['A ∩ B', '', '', ''], ['B', 'B̄', 'B', 'B̄']),
    interets: () => [
      132,
      PTS(5, (k?: any) => {
        const a: any = 40 + 8 * k,
          b: any = 40 * 1.2 ** k;
        return rc(26 + k * 60, 104 - a, 20, a, K[1], 1, 2) + rc(48 + k * 60, 104 - b, 20, b, K[2], 1, 2) + tt(47 + k * 60, 120, k, K[0], 12);
      }) +
        li(14, 104, 326, 104) +
        tt(90, 18, 'A : intérêts simples', K[1], 13) +
        tt(98, 36, 'B : intérêts composés', K[2], 13) +
        tt(312, 131, 'années', K[5], 12)
    ],
    ajustement: () => {
      const r: any = rep_({ x0: 0, x1: 6, y0: 0, y1: 80, sy: 20, ux: 38, uy: 30, l: 50, h: 22 }),
        Y_: any = [22, 28, 41, 48, 61];
      return [
        168,
        r.g +
          li(r.X(0), r.Y(10), r.X(6), r.Y(70), K[2], 3) +
          Y_.map((y?: any, k?: any) => ci(r.X(k + 1), r.Y(y), 5, K[1])).join('') +
          ci(r.X(3), r.Y(40), 7, K[4]) +
          tt(r.X(3) + 14, r.Y(40) + 18, 'G', K[4], 16) +
          tt(r.X(4.3), r.Y(8), "droite d'ajustement", K[2], 12.5)
      ];
    }
  });
  function cadreU() {
    return `<rect x="30" y="8" width="280" height="80" rx="16" fill="${CL[0]}" stroke="${K[5]}" stroke-width="2"/>`;
  }
  function arb(a?: any, b?: any, p?: any, q?: any, f?: any, n?: any) {
    const y: any = [
        [42, 118],
        [22, 62, 98, 138]
      ],
      N: any = (x?: any, Y?: any, t?: any, c?: any) => rc(x - 15, Y - 13, 30, 26, CL[c], 1, 7, K[c]) + tt(x, Y + 6, t, K[c], 15),
      e: any = n || [a, b, a, b];
    return [
      156,
      y[0].map((Y?: any, i?: any) => li(24, 80, 105, Y, K[5], 2.5) + tt(58, i ? 118 : 54, p[i], K[i ? 2 : 1], 14)).join('') +
        y[1]
          .map(
            (Y?: any, k?: any) =>
              li(135, y[0][k >> 1], 205, Y, K[5], 2.5) +
              tt(172, Y + (k % 2 ? 6 : -4) - (k % 2 ? -4 : 0), q[k], K[k % 2 ? 2 : 1], 13) +
              N(222, Y, e[k], k % 2 ? 2 : 1) +
              (f[k] ? tt(248, Y + 5, f[k], K[3], 14, 1, 'start') : '')
          )
          .join('') +
        y[0].map((Y?: any, i?: any) => N(120, Y, i ? b : a, i ? 2 : 1)).join('') +
        ci(24, 80, 5, K[0])
    ];
  }
  SC.n_droite = SC.b_droite;
  for (const b in MEME) if (!SC[b]) SC[b] = SC[MEME[b]];
})();
export const schema: any = (id?: any) => {
  const s: any = SC[id];
  if (!s) return '';
  const [h, g]: any = s();
  return `<div class="card figc"><svg viewBox="0 0 340 ${h}" role="img" aria-label="Schéma du cours">${g}</svg>${CF[id] ? `<div class="legc">${uns(CF[id])}</div>` : ''}</div>`;
};
