/* Animations migrées depuis Maths en série (film8.js) par scripts/migrer-sources.mjs. */
/* eslint-disable */
import { nf, FILMS } from '../runtime';
import { seg, op, lisse, mix, dro, sect, rc, ci, tt, fle, K, CL } from '../maths/film';
import { ln } from '../../engine/svg';
export function chargerFilms(): void {
  const N_ = (n?: any, f?: any) => Array.from({ length: n }, (_?: any, k?: any) => f(k)).join(''),
    U = (n?: any) => `_u<sub>${n}</sub>`;
  const ux = (x?: any, y?: any, i?: any, c: any = K[0], z: any = 17, o: any = 1) =>
    tt(x, y, '_u', c, z, o) + tt(x + z * 0.62, y + 4, i, c, z * 0.68, o);
  const im = (p?: any, n?: any, k?: any, N?: any, d: any = 1.6) => p(n, k / (N + d - 1), Math.min(1, (k + d) / (N + d - 1))); // étape n, élément k sur N, l'un après l'autre
  const TL: any[] = [5, 8, 13, 20];
  const tole = (x?: any, y?: any, c?: any, n?: any, o: any = 1, vis: any = 1, rg: any = n) => {
    const e = (c * 0.5) / Math.max(n - 1, 1),
      r = Math.min(c * 0.055, e * 0.34);
    return op(
      o,
      rc(x, y, c, c, '#E5E9EC', 1, 5, '#4B5563') +
        N_(n, (a?: any) =>
          a < rg
            ? op(
                Math.min(1, rg - a),
                N_(n, (b?: any) => ci(x + c / 2 + (b - (n - 1) / 2) * e, y + c / 2 + (a - (n - 1) / 2) * e, r, K[2]))
              )
            : ''
        ) +
        [
          [0.1, 0.1],
          [0.9, 0.1],
          [0.1, 0.9],
          [0.9, 0.9]
        ]
          .map(([a, b]: any) => ci(x + a * c, y + b * c, c * 0.045 * vis, K[1]))
          .join('')
    );
  };
  const add = (o?: any) =>
    Object.entries(o).forEach(([k, [t, f]]: any) => {
      FILMS[k] = { titre: t, film: f };
    });
  const esc_ = (x1?: any, y1?: any, x2?: any, y2?: any, q?: any, c?: any, lab?: any) =>
    seg(x1, y1, x2, y1, lisse(q * 2), K[5], 2.5) +
    (q > 0.5 ? fle(x2, y1, x2, y2, lisse(q * 2 - 1), c, 4) : '') +
    (lab ? tt(x2 + 7, (y1 + y2) / 2 + 5, lab, c, 14, lisse(q * 3 - 2), 'start') : '');

  /* ===== Animations des séquences de probabilités ===== */
  const barF = (l?: any) => `<tspan text-decoration="overline">${l}</tspan>`,
    frv = (x?: any, y?: any, a?: any, b?: any, ca?: any, cb?: any, z: any = 20, o: any = 1) =>
      tt(x, y - 5, a, ca, z, o) + op(o, ln(x - 15, y + 1, x + 15, y + 1, K[0], 2.4)) + tt(x, y + z + 1, b, cb, z, o);
  const acc = (x1?: any, x2?: any, y?: any, c?: any, t?: any) =>
    `<path d="M${x1} ${y} v5 q0 5 5 5 H${(x1 + x2) / 2 - 5} l5 6 l5 -6 H${x2 - 5} q5 0 5 -5 v-5" fill="none" stroke="${c}" stroke-width="2.4"/>` +
    tt((x1 + x2) / 2, y + 28, t, c, 13);
  const cel = (x?: any, y?: any, w?: any, h?: any, t?: any, c?: any, o: any = 1, f: any = '#fff', z: any = 15) =>
    rc(x, y, w, h, f, o, 3, K[5]) + tt(x + w / 2, y + h / 2 + z * 0.35, t, c, z, o);
  const THQ: any[] = [2, 1, 3, 2, 1, 2, 3, 1, 2, 4],
    roueF = (x?: any, y?: any, r?: any, o?: any, rot: any = 0) =>
      N_(10, (k?: any) => {
        const a = 90 - k * 36 + rot,
          m = ((a - 18) * Math.PI) / 180;
        return sect(x, y, r, a, a - 36, K[THQ[k]], o(k + 1)) + tt(x + r * 0.7 * Math.cos(m), y + 5 - r * 0.7 * Math.sin(m), k + 1, '#fff', 15);
      }) + ci(x, y, 7, '#fff');
  const pastille = (x?: any, y?: any, n?: any, c?: any, o: any = 1) => ci(x, y, 13, c, o) + tt(x, y + 5, n, '#fff', 14, o);
  const FSIM: any = {
    20: [0.05, 0.2, 0.3, 0.15, 0.25, 0.1, 0.2, 0.35, 0.25, 0.15, 0.2, 0.3, 0.1, 0.4, 0.15, 0.2, 0.25],
    100: [0.15, 0.2, 0.26, 0.18, 0.22, 0.19, 0.24, 0.17, 0.21, 0.2, 0.23, 0.16, 0.25, 0.2, 0.18, 0.22, 0.19],
    1000: [0.19, 0.2, 0.21, 0.2, 0.195, 0.205, 0.2, 0.19, 0.215, 0.2, 0.205, 0.195, 0.2, 0.21, 0.2, 0.19, 0.205]
  };
  const nuF = (x?: any, n?: any, q?: any, D?: any, c?: any, d: any = 6) =>
    FSIM[n]
      .map((v?: any, k?: any, L?: any) => {
        const m = L.slice(0, k).filter((z?: any) => Math.abs(z - v) < 0.012).length;
        return ci(
          x + (m % 2 ? -1 : 1) * Math.ceil(m / 2) * (n > 500 ? 5 : n > 50 ? 7 : 10.5),
          D(v),
          d - 1,
          c,
          Math.min(1, Math.max(0, q * L.length - k))
        );
      })
      .join('');
  add({
    q_double: [
      'Lire et compléter un tableau',
      () => {
        const X: any[] = [96, 162, 228],
          Y: any[] = [40, 78, 116],
          V_: any[] = [
            [8, 12, 20],
            [9, 21, 30],
            [17, 33, 50]
          ],
          TI: any[] = ['Vélo', 'Bus', 'Total'],
          LI: any[] = ['Filles', 'Garçons', 'Total'];
        return {
          h: 160,
          d: (p?: any) =>
            N_(3, (k?: any) => cel(X[k], 6, 66, 32, TI[k], K[0], 1, CL[5], 14)) +
            N_(3, (k?: any) => cel(14, Y[k] - 2, 82, 38, LI[k], K[0], 1, CL[5], 14)) +
            N_(3, (j?: any) =>
              N_(3, (i?: any) => {
                const vide = j === 0 && i === 1 ? p(1) : j === 2 && i === 0 ? p(2) : 1;
                return (
                  cel(X[i], Y[j] - 2, 66, 38, '', K[0]) +
                  tt(X[i] + 33, Y[j] + 23, V_[j][i], (j === 0 && i === 1) || (j === 2 && i === 0) ? K[3] : K[0], 17, vide)
                );
              })
            ) +
            op(p(0) * (1 - p(1)), rc(16, Y[1], 276, 34, K[2], 0.18, 4, K[2]) + rc(X[0] + 2, 8, 62, 146, K[1], 0.18, 4, K[1])) +
            op(p(1) * (1 - p(2)), rc(X[0] + 2, Y[0], 194, 34, K[2], 0.18, 4, K[2])) +
            op(p(2), rc(X[0] + 2, Y[0], 62, 72, K[1], 0.18, 4, K[1])),
          s: [
            ['9 garçons viennent à vélo', 'On suit la <2:ligne « Garçons »> et la <1:colonne « Vélo »> : on lit la case où elles se croisent.'],
            ['20 − 8 = [a:12:3]', 'Dans la ligne « Filles », <2:8 et la case vide> donnent un total de 20. On soustrait.'],
            ['8 + 9 = [b:17:3]', "Le total d'une colonne est la <1:somme des cases> placées au-dessus."]
          ]
        };
      }
    ],

    q_ranger: [
      'Placer les nombres sur une droite',
      () => {
        const D = dro(0, 0.4, 0.1, 70, 30, 306, 0.05),
          L: any[] = [
            [0.2, 2],
            [0.05, 1],
            [0.25, 4]
          ];
        return {
          h: 118,
          d: (p?: any) =>
            D.g +
            L.map(
              ([v, c]: any, k?: any) =>
                fle(D.X(v), 26, D.X(v), 62, im(p, 1, k, 3), K[c], 3) +
                tt(
                  D.X(v) + (v === 0.2 ? -9 : v === 0.25 ? 9 : 0),
                  20,
                  nf(v),
                  K[c],
                  15,
                  im(p, 1, k, 3),
                  v === 0.2 ? 'end' : v === 0.25 ? 'start' : 'middle'
                )
            ).join('') +
            fle(40, 110, 290, 110, p(2), K[3], 3),
          s: [
            ['0,2 = 0,20', 'On écrit les nombres avec deux chiffres après la virgule : 0,20 ; 0,05 ; 0,25.'],
            ['5 centièmes, 20 centièmes, 25 centièmes', 'Chaque petite graduation vaut 5 centièmes. On place les trois nombres.', 3000],
            ['0,05 &lt; 0,2 &lt; 0,25', 'De gauche à droite, les nombres sont rangés <3:du plus petit au plus grand>.']
          ]
        };
      }
    ],

    q_vocab: [
      'De la roue aux événements',
      () => {
        const X = (k?: any) => 30 + k * 31;
        return {
          h: 200,
          d: (p?: any, i?: any) => {
            const f = i >= 2 ? p(2) : 0;
            return (
              roueF(170, 78, 70, (k?: any) => (k === 3 || k === 7 ? 1 : mix(1, 0.22, f)), i === 0 ? -360 * (1 - p(0)) * 1.5 : 0) +
              (i === 0
                ? ''
                : N_(10, (k?: any) => {
                    const v = k === 2 || k === 6;
                    return pastille(X(k), 178, k + 1, K[THQ[k]], im(p, 1, k, 10) * (v ? 1 : mix(1, 0.22, f)));
                  })) +
              op(p(2, 0.4), rc(X(2) - 17, 161, 34, 34, 'none', 1, 17, K[0]) + rc(X(6) - 17, 161, 34, 34, 'none', 1, 17, K[0])) +
              tt(170, 14 + 0, '', K[0], 12)
            );
          },
          s: [
            ['', "On fait tourner la roue. On ne peut pas prévoir le secteur obtenu : c'est une expérience aléatoire.", 2600],
            ['Ω = {1 ; 2 ; 3 ; 4 ; 5 ; 6 ; 7 ; 8 ; 9 ; 10}', "Chaque numéro est une issue. L'ensemble des issues est l'univers.", 3000],
            ['M = {[a:3:3] ; [b:7:3]}', "L'événement M « obtenir le thème musique » garde seulement les issues <3:3> et <3:7>."]
          ]
        };
      }
    ],

    q_proba: [
      'Compter pour calculer',
      () => {
        const X = (k?: any) => 27 + k * 32,
          ord: any[] = [3, 7, 1, 2, 4, 5, 6, 8, 9, 10];
        return {
          h: 176,
          d: (p?: any, i?: any) => {
            const a = i >= 1 ? p(1) : 0;
            return (
              ord
                .map((n?: any, k?: any) => {
                  const m = k < 2;
                  return pastille(mix(X(n - 1), X(k), a), 24, n, K[THQ[n - 1]], m ? 1 : mix(1, 0.25, a));
                })
                .join('') +
              op(p(1, 0.5), acc(X(0) - 14, X(1) + 14, 44, K[3], '') + tt(X(1) + 22, 58, '2 issues favorables', K[3], 13, 1, 'start')) +
              op(p(0), acc(X(0) - 14, X(9) + 14, 74, K[1], '10 issues en tout')) +
              (p(2) > 0
                ? ln(30, 142, 310, 142, K[0], 3) +
                  N_(3, (k?: any) => ln(30 + k * 140, 135, 30 + k * 140, 149, K[0], 2.5) + tt(30 + k * 140, 168, ['0', '0,5', '1'][k], K[0], 14)) +
                  fle(30 + 280 * 0.2, 112, 30 + 280 * 0.2, 137, p(2), K[3], 3) +
                  tt(30 + 280 * 0.2 + 12, 126, '0,2', K[3], 17, p(2), 'start')
                : '')
            );
          },
          s: [
            ['P(M) = {?|[n:10:1]}', 'Les secteurs ont la même taille : les <1:10 issues> ont toutes la même chance.'],
            ['P(M) = {[f:2:3]|[n:10:1]}', 'On regroupe les issues <3:favorables> : les secteurs 3 et 7.'],
            ['P(M) = {[f:2:3]|[n:10:1]} = [r:0,2:3]', 'On place cette probabilité entre 0 (impossible) et 1 (certain).']
          ]
        };
      }
    ],

    q_contraire: [
      'Un événement et son contraire',
      () => {
        const L: any[] = [1, 4, 6, 9, 2, 3, 5, 7, 8, 10],
          X = (k?: any) => 26 + k * 32;
        return {
          h: 150,
          d: (p?: any) =>
            L.map((n?: any, k?: any) => pastille(X(k), 24, n, K[THQ[n - 1]], k < 4 ? 1 : mix(1, 0.3, p(0) * (1 - p(1))))).join('') +
            rc(11, 54, 128 * p(0), 40, K[2], 1, 3) +
            tt(75, 80, '0,4', '#fff', 18, p(0, 0.5)) +
            rc(139, 54, 192 * p(1), 40, K[1], 1, 3) +
            tt(235, 80, '0,6', '#fff', 18, p(1, 0.5)) +
            tt(75, 114, 'S : sport', K[2], 14, p(0, 0.5)) +
            tt(235, 114, barF('S') + ' : pas sport', K[1], 14, p(1, 0.5)) +
            op(p(2), acc(11, 331, 122, K[3], 'ensemble : 1')),
          s: [
            ['P(S) = {4|10} = [a:0,4:2]', 'Une roue a dix secteurs. Quatre secteurs donnent le thème <2:sport>.'],
            ['P(¬S) = {6|10} = [b:0,6:1]', "Tous les autres secteurs forment <1:l'événement contraire>."],
            ['P(¬S) = 1 − [a:0,4:2] = [b:0,6:1]', 'Ensemble, les deux événements contiennent toutes les issues : le total est <3:1>.']
          ]
        };
      }
    ],

    q_fluct: [
      'Cinq parties, cinq fréquences',
      () => {
        const P_: any[] = [[6], [2, 9, 13, 18], [1, 4, 5, 11, 15, 19], [3, 8, 17], [0, 7, 10, 12, 16]],
          F_: any[] = [0.05, 0.2, 0.3, 0.15, 0.25],
          u = 8.2,
          X0 = 196,
          W = 270;
        return {
          h: 190,
          d: (p?: any) =>
            P_.map((L?: any, j?: any) => {
              const y = 12 + j * 30,
                a = im(p, 0, j, 5),
                g = p(1),
                xs = (k?: any) => {
                  const r = L.indexOf(k);
                  return r >= 0 ? mix(k, r, g) : mix(k, L.length + k - L.filter((z?: any) => z < k).length, g);
                };
              return (
                tt(10, y + 14, 'ABCDE'[j], K[0], 15, a) +
                N_(20, (k?: any) => rc(24 + xs(k) * u, y, u - 1, 18, L.includes(k) ? K[3] : '#DAD8EE', a, 1, L.includes(k) ? K[3] : '#DAD8EE')) +
                rc(X0 + 4, y, F_[j] * W * p(1), 18, K[3], 1, 2) +
                tt(336, y + 14, nf(F_[j]), K[3], 14, p(1, 0.5), 'end')
              );
            }).join('') +
            op(p(2), ln(X0 + 4 + 0.2 * W, 4, X0 + 4 + 0.2 * W, 160, K[4], 2.5, '5 4') + tt(X0 + 4 + 0.2 * W, 178, 'probabilité 0,2', K[4], 13)),
          s: [
            ['5 échantillons de taille 20', 'Chaque ligne est une partie. Les questions de <3:musique> tombent au hasard.', 3000],
            [
              '{1|20} = 0,05 ; {4|20} = 0,2 ; {6|20} = 0,3 …',
              'On regroupe les questions de musique, puis on calcule la <3:fréquence> de chaque partie.',
              3000
            ],
            ['', "Les fréquences varient autour de la <4:probabilité 0,2> : c'est la fluctuation."]
          ]
        };
      }
    ],

    q_stab: [
      'De plus en plus de questions',
      () => {
        const D = (v?: any) => 150 - v * 330,
          X: any[] = [90, 190, 290];
        return {
          h: 184,
          d: (p?: any) =>
            ln(40, 150, 330, 150, K[0], 2) +
            ln(40, 150, 40, 8, K[0], 2) +
            [0, 0.1, 0.2, 0.3, 0.4].map((v?: any) => tt(34, D(v) + 5, nf(v), K[5], 12, 1, 'end')).join('') +
            ln(40, D(0.2), 330, D(0.2), K[4], 2, '5 4') +
            [20, 100, 1000]
              .map(
                (n?: any, k?: any) =>
                  nuF(X[k], n, p(k), D, K[k ? (k === 1 ? 2 : 3) : 1], 5) +
                  tt(X[k], 172, nf(n) + ' questions', K[k ? (k === 1 ? 2 : 3) : 1], 12.5, p(k, 0, 0.3))
              )
              .join(''),
          s: [
            ['taille 20', "Chaque point est la fréquence d'une partie de <1:20 questions>. Les points sont très dispersés.", 3200],
            ['taille 100', 'Avec <2:100 questions>, les fréquences se resserrent.', 3200],
            ['taille 1 000', 'Avec <3:1 000 questions>, presque tous les points sont tout près de la <4:probabilité 0,2>.', 3200]
          ]
        };
      }
    ],

    q_doute: [
      'Hasard ou anomalie ?',
      () => {
        const D = (v?: any) => 150 - v * 330,
          X: any[] = [110, 250];
        return {
          h: 184,
          d: (p?: any) =>
            ln(40, 150, 330, 150, K[0], 2) +
            ln(40, 150, 40, 8, K[0], 2) +
            [0, 0.1, 0.2, 0.3, 0.4].map((v?: any) => tt(34, D(v) + 5, nf(v), K[5], 12, 1, 'end')).join('') +
            ln(40, D(0.2), 330, D(0.2), K[5], 2, '5 4') +
            [20, 1000]
              .map((n?: any, k?: any) => nuF(X[k], n, p(k, 0, 0.6), D, K[5], 5) + tt(X[k], 172, nf(n) + ' questions', K[0], 13, p(k, 0, 0.3)))
              .join('') +
            op(p(0, 0.6), ci(X[0], D(0.05), 8, K[1]) + tt(X[0] + 14, D(0.05) + 5, '0,05', K[1], 15, 1, 'start')) +
            op(p(1, 0.6), ci(X[1], D(0.09), 8, K[4]) + tt(X[1] + 14, D(0.09) + 5, '0,09', K[4], 15, 1, 'start')),
          s: [
            ['20 questions : 0,05', "La fréquence de la joueuse est à l'intérieur du nuage : le <1:hasard> peut l'expliquer.", 3200],
            ['1 000 questions : 0,09', 'Cette fréquence est loin de toutes les autres : le hasard explique difficilement un <4:tel écart>.', 3200]
          ]
        };
      }
    ],

    q_table: [
      'Remplir le tableau case par case',
      () => {
        const L: any[] = ['C', 'L', 'O', 'P'],
          X = (k?: any) => 66 + k * 62,
          Y = (k?: any) => 34 + k * 32;
        return {
          h: 168,
          d: (p?: any) =>
            N_(4, (k?: any) => cel(X(k), 4, 60, 28, L[k], K[2], 1, CL[2], 16) + cel(14, Y(k), 50, 30, L[k], K[1], 1, CL[1], 16)) +
            N_(4, (j?: any) =>
              N_(4, (i?: any) => {
                const k = j * 4 + i,
                  a = j === 0 ? im(p, 0, i, 4) : im(p, 1, k - 4, 12),
                  d = i === j ? p(2, 0.2 * i, 0.2 * i + 0.3) : 0;
                return (
                  rc(X(i), Y(j), 60, 30, d > 0.02 ? CL[3] : '#fff', a, 3, d > 0.02 ? K[3] : K[5]) +
                  tt(X(i) + 30, Y(j) + 20, `(${L[j]} ; ${L[i]})`, d > 0.02 ? K[3] : K[0], 14, a)
                );
              })
            ),
          s: [
            ['1 × 4 = 4 cases', 'Le <1:joueur 1> a le chat. Le <2:joueur 2> peut recevoir chacun des 4 avatars.'],
            ['4 × 4 = 16 cases', "On recommence pour les autres avatars du joueur 1. Aucune issue n'est oubliée.", 3400],
            ['P = {[a:4:3]|16} = 0,25', 'Dans <3:4 cases>, les deux avatars sont identiques.']
          ]
        };
      }
    ],

    q_arbre: [
      "Construire l'arbre, puis compter",
      () => {
        const y1: any[] = [52, 148],
          y2: any[] = [28, 76, 124, 172],
          y3 = (k?: any) => 16 + k * 24,
          Fv: any[] = ['J J J', 'J J F', 'J F J', 'J F F', 'F J J', 'F J F', 'F F J', 'F F F'],
          ok = (k?: any) => Fv[k].split('J').length > 2,
          L: any[] = ['J', 'F'];
        return {
          h: 200,
          d: (p?: any) => {
            const c = (b?: any, q?: any) => (q > 0.3 && b ? K[2] : K[5]),
              g = p(3);
            return (
              ci(14, 100, 5, K[0]) +
              N_(
                2,
                (k?: any) =>
                  seg(
                    18,
                    100,
                    76,
                    y1[k],
                    p(0),
                    c(
                      [0, 1, 2, 3].some((z?: any) => ok(k * 4 + z)),
                      g
                    ),
                    3
                  ) + tt(88, y1[k] + 5, L[k], K[1], 16, p(0, 0.6))
              ) +
              N_(
                4,
                (k?: any) =>
                  seg(98, y1[k >> 1], 154, y2[k], p(1), c(ok(k * 2) || ok(k * 2 + 1), g), 3) + tt(166, y2[k] + 5, L[k % 2], K[1], 16, p(1, 0.6))
              ) +
              N_(
                8,
                (k?: any) =>
                  seg(176, y2[k >> 1], 230, y3(k), p(2, 0, 0.7), c(ok(k), g), 3) +
                  tt(242, y3(k) + 5, L[k % 2], K[1], 15, p(2, 0.5)) +
                  tt(262, y3(k) + 5, Fv[k], ok(k) && g > 0.3 ? K[2] : K[0], 14, p(2, 0.7), 'start')
              ) +
              N_(8, (k?: any) => (ok(k) ? tt(316, y3(k) + 5, '✓', K[2], 16, g) : ''))
            );
          },
          s: [
            ['2 possibilités', 'Première affirmation : la réponse est juste (J) ou fausse (F).'],
            ['2 × 2 = 4 possibilités', 'Au bout de chaque branche, on trace deux nouvelles branches.'],
            ['4 × 2 = 8 chemins', 'On recommence pour la troisième affirmation. Chaque chemin donne une issue.'],
            ['P = {[a:4:2]|8} = 0,5', '<2:4 chemins> contiennent au moins deux J.']
          ]
        };
      }
    ],
    r_loi: [
      'Additionner les probabilités',
      () => {
        const L: any[] = [
            [0.15, 1, '− 12 ans'],
            [0.25, 2, '12 à 17 ans'],
            [0.5, 3, '18 à 59 ans'],
            [0.1, 4, '60 et +']
          ],
          X = [0, 0.15, 0.4, 0.9].map((v?: any) => 14 + v * 312);
        return {
          h: 124,
          d: (p?: any) =>
            L.map(([v, c, t]: any, k?: any) => {
              const a = im(p, 0, k, 4),
                o = k < 2 ? 1 : mix(1, 0.22, p(1));
              return (
                rc(X[k], 34, v * 312, 40, K[c], a * o, 3) +
                tt(X[k] + v * 156, 60, nf(v), '#fff', 15, a) +
                tt(X[k] + v * 156, 24, t, K[c], k === 3 ? 10.5 : k ? 12 : 10.5, a * o)
              );
            }).join('') + op(p(2), acc(X[0], X[2], 84, K[0], 'J : 0,4')),
          s: [
            ['0,15 + 0,25 + 0,5 + 0,1 = 1', 'Chaque part représente une issue. La bande entière représente 1.', 2800],
            ['J : « moins de 18 ans »', 'On garde les issues qui réalisent J : <1:moins de 12 ans> et <2:12 à 17 ans>.'],
            ['P(J) = [a:0,15:1] + [b:0,25:2] = 0,4', 'On met les deux parts bout à bout : on additionne leurs probabilités.']
          ]
        };
      }
    ],

    r_venn: [
      'Placer chaque visiteur une seule fois',
      () => ({
        h: 176,
        d: (p?: any) => {
          const g = p(1),
            a = mix(92, 131, g),
            b = mix(248, 209, g),
            f = p(2);
          return (
            op(p(2, 0.4), rc(14, 4, 312, 168, 'none', 1, 12, K[5])) +
            ci(a, 88, 60 * p(0, 0, 0.5), K[1], 0.28) +
            ci(b, 88, 60 * p(0, 0.4, 0.9), K[2], 0.28) +
            (g > 0.97 ? `<path d="M170 42 A60 60 0 0 1 170 134 A60 60 0 0 1 170 42" fill="${CL[3]}" stroke="${K[3]}" stroke-width="2.5"/>` : '') +
            tt(a - 36 * 1, 22, 'grand huit', K[1], 13, p(0, 0, 0.5)) +
            tt(b + 36, 22, 'rivière', K[2], 13, p(0, 0.4, 0.9)) +
            tt(a, 95, '120', K[1], 22, p(0, 0.2, 0.5) * (1 - g)) +
            tt(b, 95, '90', K[2], 22, p(0, 0.6, 0.9) * (1 - g)) +
            tt(170, 95, '40', K[3], 20, p(1, 0.7)) +
            tt(106, 95, '80', K[1], 20, f) +
            tt(234, 95, '50', K[2], 20, f) +
            tt(300, 160, '30', K[0], 18, p(2, 0.6))
          );
        },
        s: [
          ['[a:120:1] et [b:90:2]', 'Dans un parc, <1:120 visiteurs> ont fait le grand huit et <2:90 visiteurs> ont fait la rivière.', 2600],
          ['[c:40:3] visiteurs dans les deux cercles', 'Les cercles se recouvrent : <3:40 visiteurs> ont fait les deux attractions.', 2800],
          [
            '80 + 40 + 50 = 170',
            "On enlève 40 à chaque groupe. Il reste <1:80> d'un côté et <2:50> de l'autre. En dehors des cercles, il y a 200 − 170 = 30 visiteurs."
          ]
        ]
      })
    ],

    r_union: [
      'Ne pas compter deux fois la partie commune',
      () => {
        const X = (v?: any) => 16 + v * 286;
        return {
          h: 150,
          d: (p?: any) => {
            const g = p(1),
              x2 = mix(0.6, 0.4, g);
            return (
              ln(16, 118, X(1.06), 118, K[0], 2.5) +
              [0, 0.5, 1].map((v?: any) => ln(X(v), 111, X(v), 125, K[0], 2.5) + tt(X(v), 142, nf(v), K[0], 13)).join('') +
              rc(X(0), 24, 0.6 * 286 * p(0, 0, 0.5), 34, K[1], 1, 3) +
              tt(X(0.2), 47, 'P(G) = 0,6', '#fff', 14, p(0, 0.3, 0.6)) +
              rc(X(x2), 64, 0.45 * 286 * p(0, 0.5, 1), 34, K[2], 1, 3) +
              tt(X(x2 + 0.225), 87, 'P(R) = 0,45', '#fff', 14, p(0, 0.7)) +
              op(1 - p(1, 0, 0.3), ln(X(1), 14, X(1), 111, K[4], 2.5, '5 4')) +
              op(p(1, 0.6), rc(X(0.4), 20, 0.2 * 286, 82, CL[3], 0.55, 3, K[3]) + tt(X(0.5), 14, '0,2', K[3], 15)) +
              op(p(2), ln(X(0.85), 20, X(0.85), 118, K[4], 2.5, '5 4') + tt(X(0.85) + 6, 34, '0,85', K[4], 16, 1, 'start'))
            );
          },
          s: [
            ['0,6 + 0,45 = 1,05', "Mises bout à bout, les deux probabilités dépassent <4:1>. C'est impossible.", 2800],
            ['P(G ∩ R) = [i:0,2:3]', 'On superpose la <3:partie commune> : ces visiteurs sont dans les deux groupes.', 2800],
            ['0,6 + 0,45 − [i:0,2:3] = [u:0,85:4]', 'La partie commune est comptée une seule fois. On obtient P(G ∪ R).']
          ]
        };
      }
    ],

    r_groupe: [
      'Comparer deux groupes de tailles différentes',
      () => {
        const bl = (y?: any, n?: any, k?: any, c?: any, w?: any, a?: any, q?: any) =>
          N_(n, (i?: any) => rc(76 + i * w, y, w - 2, 34, i < k ? K[c] : CL[5], im(q, a, i, n), 3, '#fff'));
        return {
          h: 150,
          d: (p?: any) => {
            const g = p(1),
              w1 = mix(19, 240 / 8, g),
              w2 = mix(19, 240 / 12, g);
            return (
              tt(8, 38, 'Jeunes', K[1], 14, 1, 'start') +
              tt(8, 106, 'Adultes', K[2], 14, 1, 'start') +
              bl(16, 8, 6, 1, w1, 0, p) +
              bl(84, 12, 6, 2, w2, 0, p) +
              op(
                p(2),
                ln(76, 60, 76 + 180, 60, K[1], 3) +
                  tt(166, 73, '0,75', K[1], 14) +
                  ln(76, 126, 76 + 120, 126, K[2], 3) +
                  tt(136, 142, '0,5', K[2], 14)
              )
            );
          },
          s: [
            [
              '60 jeunes et 60 adultes',
              "Un carré représente 10 visiteurs d'un parc. Les carrés <1:bleus> et <2:orange> ont fait le grand huit : il y en a autant.",
              3000
            ],
            ['80 jeunes, mais 120 adultes', 'Pour comparer les groupes, on leur donne la même longueur.', 2600],
            ['{60|80} = [a:0,75:1] ; {60|120} = [b:0,5:2]', 'La part des <1:jeunes> est plus grande que celle des <2:adultes>.']
          ]
        };
      }
    ],

    r_sachant: [
      'Réduire le groupe étudié',
      () => {
        const P_ = (k?: any) => [44 + (k % 10) * 28, 36 + (k >> 3 ? 0 : 0)],
          pos = (k?: any) => (k < 8 ? [44 + (k % 4) * 30, 40 + (k >> 2) * 34] : [206 + ((k - 8) % 4) * 30, 22 + ((k - 8) >> 2) * 34]);
        return {
          h: 156,
          d: (p?: any) =>
            rc(26, 12, 128, 92, CL[1], p(0), 10, K[1]) +
            tt(90, 122, 'J : 8 sur 20', K[1], 14, p(0, 0.5) * (1 - p(2, 0, 0.3))) +
            tt(90, 122, 'groupe étudié : 8', K[1], 14, p(2, 0.5)) +
            N_(20, (k?: any) => {
              const [x, y] = pos(k),
                g = k < 6 || k >= 14;
              return ci(x, y, 11, k < 6 ? (mix(0, 1, p(1)) > 0.5 ? K[3] : K[5]) : K[5], k < 8 ? 1 : mix(1, 0.12, p(2)));
            }) +
            tt(251, 122, '12 adultes', K[5], 14, 1 - 0.8 * p(2)) +
            tt(90, 144, 'J ∩ G : 6', K[3], 14, p(1, 0.5)),
          s: [
            ['P(J) = {8|20} = [a:0,4:1]', 'Chaque point représente 10 visiteurs. Le cadre contient les <1:jeunes>.'],
            ['P(J ∩ G) = {6|20} = [b:0,3:3]', 'Les points <3:verts> sont des jeunes qui ont fait le grand huit.'],
            [
              'P[J](G) = {[b:0,3:3]|[a:0,4:1]} = {6|8} = 0,75',
              "On sait que c'est un jeune : on oublie les adultes. Il reste <3:6 points verts> sur <1:8 points>."
            ]
          ]
        };
      }
    ],

    r_ordre: [
      'Une ligne ou une colonne ?',
      () => {
        const X: any[] = [76, 154, 232],
          Y: any[] = [40, 78, 116],
          V_: any[] = [
            [60, 20, 80],
            [60, 60, 120],
            [120, 80, 200]
          ],
          TI: any[] = ['G', barF('G'), 'Total'],
          LI: any[] = ['J', barF('J'), 'Total'];
        return {
          h: 158,
          d: (p?: any) => {
            const a = p(0) * (1 - p(1, 0, 0.4)),
              b = p(1, 0.3);
            return (
              N_(3, (k?: any) => cel(X[k], 6, 76, 32, TI[k], K[0], 1, CL[5], 15) + cel(8, Y[k] - 2, 66, 36, LI[k], K[0], 1, CL[5], 15)) +
              N_(3, (j?: any) => N_(3, (i?: any) => cel(X[i], Y[j] - 2, 76, 36, V_[j][i], K[0], 1, '#fff', 17))) +
              op(a, rc(8, 38, 300, 36, K[1], 0.2, 4, K[1])) +
              op(b, rc(X[0], 6, 76, 146, K[2], 0.2, 4, K[2])) +
              rc(X[0] + 3, 41, 70, 30, 'none', p(0, 0.5), 5, K[3])
            );
          },
          s: [
            ['P[J](G) = {[n:60:3]|80} = 0,75', 'On sait que le visiteur est un jeune : on garde <1:la ligne J>, de total 80.', 2600],
            ['P[G](J) = {[n:60:3]|120} = 0,5', 'On sait que le visiteur a fait le grand huit : on garde <2:la colonne G>, de total 120.', 2600]
          ]
        };
      }
    ],

    t_prod: [
      "Une part d'une part",
      () => ({
        h: 188,
        d: (p?: any) =>
          N_(10, (i?: any) =>
            N_(10, (j?: any) => {
              const a = i < 3,
                b = a && j >= 6;
              return rc(
                90 + i * 16,
                8 + j * 16,
                15,
                15,
                b && p(1) > 0.05 ? K[3] : a ? K[1] : CL[5],
                a ? (b ? mix(p(0) * 0.9 + 0.1, 1, p(1)) : Math.max(0.12, p(0) * mix(1, 0.35, p(1)))) : 1,
                2
              );
            })
          ) +
          op(p(0), tt(114, 182, '0,3', K[1], 13)) +
          tt(80, 124, '0,4', K[3], 13, p(1), 'end'),
        s: [
          ['0,3', 'Le carré représente 1. On colorie <1:3 colonnes sur 10>.'],
          ['0,3 × 0,4', 'Dans ces colonnes, on garde <3:4 lignes sur 10>.'],
          ['0,3 × 0,4 = [r:0,12:3]', 'Il reste <3:12 petits carrés> sur 100. Le produit est plus petit que 0,3.']
        ]
      })
    ],

    t_construire: [
      "Du tableau à l'arbre",
      () => {
        const y1: any[] = [52, 144],
          y2: any[] = [28, 76, 120, 168],
          n2: any[] = ['N', barF('N'), 'N', barF('N')],
          q2: any[] = ['0,9', '0,1', '0,2', '0,8'],
          et = (x?: any, y?: any, t?: any, c?: any, o?: any) => op(o, rc(x - 17, y - 11, 34, 22, '#fff', 1, 5) + tt(x, y + 5, t, c, 14));
        return {
          h: 186,
          d: (p?: any) =>
            ci(20, 98, 5, K[0]) +
            N_(
              2,
              (k?: any) =>
                seg(24, 98, 112, y1[k], p(0), K[1], 3) +
                tt(126, y1[k] + 6, k ? barF('E') : 'E', K[1], 18, p(0, 0.6)) +
                et(68, (98 + y1[k]) / 2, k ? '0,7' : '0,3', K[1], p(0, 0.5))
            ) +
            N_(4, (k?: any) => {
              const e = k < 2 ? 1 : 2,
                c = K[k < 2 ? 2 : 3];
              return (
                seg(142, y1[k >> 1], 236, y2[k], p(e), c, 3) +
                tt(250, y2[k] + 6, n2[k], c, 17, p(e, 0.6)) +
                et(190, (y1[k >> 1] + y2[k]) / 2, q2[k], c, p(e, 0.5))
              );
            }),
          s: [
            ['P(E) = {60|200} = [a:0,3:1]', "Premières branches : il pleut <1:60 jours sur 200>. L'autre branche complète à 1.", 2600],
            ['P[E](N) = {54|60} = [b:0,9:2]', 'Après E, on étudie seulement les <2:60 jours de pluie>.', 2600],
            ['P[¬E](N) = {28|140} = [c:0,2:3]', 'Après ¬E, on étudie seulement les <3:140 jours sans pluie>.', 2600]
          ]
        };
      }
    ],

    t_chemin: [
      'Pourquoi multiplier ?',
      () => ({
        h: 160,
        d: (p?: any) => {
          const w = 300,
            x0 = 20;
          return (
            rc(x0, 16, w, 30, CL[5], 1, 3, K[5]) +
            tt(x0 + w / 2 + 40, 36, '200 jours', K[0], 14) +
            rc(x0, 62, w * 0.3, 30, K[1], p(0), 3) +
            fle(x0 + 45, 48, x0 + 45, 60, p(0, 0, 0.5), K[1], 2.5) +
            tt(x0 + 98, 83, '60 jours de pluie : 0,3', K[1], 14, p(0, 0.5), 'start') +
            rc(x0, 108, w * 0.27, 30, K[2], p(1), 3) +
            fle(x0 + 40, 94, x0 + 40, 106, p(1, 0, 0.5), K[2], 2.5) +
            tt(x0 + 98, 129, '54 jours de pluie annoncés', K[2], 14, p(1, 0.5), 'start') +
            op(p(2), ln(x0 + w * 0.27, 12, x0 + w * 0.27, 144, K[3], 2.5, '5 4') + ln(x0, 152, x0 + w * 0.27, 152, K[3], 4))
          );
        },
        s: [
          ['0,3 × 200 = 60', "On garde d'abord <1:30 % des jours> : ceux où il pleut."],
          ['0,9 × 60 = 54', 'On garde ensuite <2:90 % de ces 60 jours> : ceux où la pluie est annoncée.'],
          ['[a:0,3:1] × [b:0,9:2] = {54|200} = [r:0,27:3]', "Prendre 90 % de 30 %, c'est multiplier. On obtient <3:27 % de tous les jours>."]
        ]
      })
    ],

    t_total: [
      'Réunir les chemins qui mènent à N',
      () => {
        const X = 20,
          W = 300,
          S_ = 0.3 * W,
          R_: any[] = [
            [X, 14, S_, 108, 2, '0,27', 1],
            [X, 122, S_, 12, 5, '', 0],
            [X + S_, 14, W - S_, 24, 3, '0,14', 1],
            [X + S_, 38, W - S_, 96, 5, '', 0]
          ];
        return {
          h: 184,
          d: (p?: any) =>
            '<g transform="translate(0,8)">' +
            R_.map(([x, y, w, h, c, t, g]: any, k?: any) => {
              const o = g ? 1 : mix(1, 0.25, p(1));
              return rc(x, y, w, h, g ? K[c] : CL[5], p(0) * o, 2, '#fff') + tt(x + w / 2, y + h / 2 + 5, t, '#fff', 15, p(0, 0.5));
            }).join('') +
            tt(X + S_ / 2, 10, 'E', K[0], 13, p(0)) +
            tt(X + S_ + (W - S_) / 2, 10, barF('E'), K[0], 13, p(0)) +
            rc(X, 146, 0.27 * W * p(2, 0, 0.5), 24, K[2], 1, 2) +
            rc(X + 0.27 * W, 146, 0.14 * W * p(2, 0.5), 24, K[3], 1, 2) +
            tt(X + 0.41 * W + 10, 164, '0,41', K[0], 16, p(2, 0.7), 'start') +
            tt(X + 0.135 * W, 163, '0,27', '#fff', 13, p(2, 0.4)) +
            tt(X + 0.34 * W, 163, '0,14', '#fff', 13, p(2, 0.8)) +
            '</g>',
          s: [
            [
              '0,3 × 0,9 = [a:0,27:2] ; 0,7 × 0,2 = [b:0,14:3]',
              'Le rectangle représente tous les jours. Les zones colorées sont les jours où la pluie est annoncée.',
              2800
            ],
            ['N = (E ∩ N) ou (¬E ∩ N)', 'La pluie est annoncée <2:quand il pleut>, ou <3:quand il ne pleut pas>.'],
            ['P(N) = [a:0,27:2] + [b:0,14:3] = 0,41', 'On met les deux zones bout à bout : on additionne.']
          ]
        };
      }
    ],

    t_inverse: [
      'On sait que la pluie est annoncée',
      () => {
        const X = 20,
          W = 300;
        return {
          h: 128,
          d: (p?: any) => {
            const g = p(1),
              k = mix(W, W / 0.41, g);
            return (
              rc(X, 24, 0.27 * k, 40, K[2], 1, 2) +
              rc(X + 0.27 * k, 24, 0.14 * k, 40, K[3], 1, 2) +
              op(1 - p(0), rc(X + 0.41 * W, 24, 0.59 * W, 40, CL[5], 1, 2, '#fff') + tt(X + 0.7 * W, 49, 'pluie non annoncée', K[5], 13)) +
              tt(X + 0.135 * k, 50, '0,27', '#fff', 15) +
              tt(X + 0.34 * k, 50, '0,14', '#fff', 15) +
              op(p(0, 0.5), acc(X, X + 0.41 * k, 74, K[0], 'N : 0,41')) +
              tt(X + 0.135 * k, 16, 'il pleut', K[2], 13, p(1, 0.5)) +
              tt(X + 0.34 * k, 16, 'il ne pleut pas', K[3], 13, p(1, 0.5))
            );
          },
          s: [
            ['P(N) = 0,41', 'La pluie est annoncée : on oublie tous les autres jours.'],
            ['', 'On agrandit ce groupe. Il devient le nouveau total.'],
            [
              'P[N](E) = {[a:0,27:2]|0,41} ≈ 0,66',
              'La part <2:orange> occupe environ 66 % du groupe : il pleut environ 2 fois sur 3 quand la pluie est annoncée.'
            ]
          ]
        };
      }
    ],

    t_indep: [
      "L'information change-t-elle la probabilité ?",
      () => {
        const Lg = (y?: any, t?: any, v?: any, c?: any, o?: any) =>
          op(
            o,
            tt(8, y + 21, t, K[0], 13, 1, 'start') +
              rc(118, y, 200, 30, CL[5], 1, 3) +
              rc(118, y, 200 * v, 30, K[c], 1, 3) +
              tt(118 + 200 * v + 8, y + 21, nf(v), K[c], 15, 1, 'start')
          );
        return {
          h: 146,
          d: (p?: any) =>
            Lg(12, 'tous les jours', 0.3, 1, p(0)) +
            Lg(56, 'jours pairs', 0.3, 3, p(1)) +
            Lg(100, "jours d'hiver", 0.5, 4, p(2)) +
            op(p(1, 0.5), ln(178, 6, 178, 136, K[1], 2.5, '5 4')),
          s: [
            ['P(E) = {60|200} = [a:0,3:1]', "Sur l'ensemble des jours, il pleut <1:3 fois sur 10>."],
            ['P[J](E) = {30|100} = [b:0,3:3]', 'Les jours pairs, la probabilité est <3:la même> : E et J sont indépendants.'],
            ['P[H](E) = {25|50} = [c:0,5:4]', 'En hiver, la probabilité <4:change> : E et H ne sont pas indépendants.']
          ]
        };
      }
    ],

    t_remise: [
      'Avec ou sans remise ?',
      () => {
        const pos = (k?: any, y?: any) => [30 + k * 31, y];
        return {
          h: 152,
          d: (p?: any) =>
            N_(10, (k?: any) => {
              const [x, y] = pos(k, 26),
                pr = k === 0;
              return ci(x, y, 12, K[k < 4 ? 4 : 1], pr ? 1 - p(1, 0, 0.4) : 1);
            }) +
            tt(170, 58, '4 rouges sur 10', K[0], 14, 1 - p(1, 0, 0.4)) +
            op(p(1, 0.3), `<circle cx="30" cy="26" r="12" fill="none" stroke="${K[5]}" stroke-width="2" stroke-dasharray="4 3"/>`) +
            tt(170, 58, 'il reste 3 rouges sur 9', K[0], 14, p(1, 0.5)) +
            op(p(0), frv(110, 104, 4, 10, K[4], K[0], 20)) +
            tt(150, 110, '×', K[0], 20, p(1, 0.5)) +
            op(p(1, 0.5), frv(190, 104, 3, 9, K[4], K[0], 20)),
          s: [
            ['P(« premier jeton rouge ») = {[a:4:4]|10}', 'Le sac contient <4:4 jetons rouges> et <1:6 jetons bleus>.'],
            [
              'P = {4|10} × {[b:3:4]|9} = {12|90} ≈ 0,13',
              "Le premier jeton n'est pas remis : le contenu du sac a changé pour le deuxième tirage.",
              2800
            ]
          ]
        };
      }
    ],

    t_moins1: [
      'Passer par « aucune »',
      () => {
        const y1: any[] = [48, 138],
          y2: any[] = [26, 70, 116, 160],
          q: any[] = ['0,06', '0,24', '0,14', '0,56'],
          n1: any[] = ['A', barF('A')],
          n2: any[] = ['B', barF('B'), 'B', barF('B')];
        return {
          h: 180,
          d: (p?: any) =>
            ci(18, 93, 5, K[0]) +
            N_(2, (k?: any) => ln(22, 93, 92, y1[k], k && p(1) > 0.3 ? K[4] : K[5], 3) + tt(106, y1[k] + 6, n1[k], K[0], 17)) +
            N_(4, (k?: any) => {
              const c = k === 3 ? (p(1) > 0.3 ? K[4] : K[5]) : p(2) > 0.3 ? K[3] : K[5];
              return (
                ln(120, y1[k >> 1], 200, y2[k], c, k === 3 && p(1) > 0.3 ? 4 : 3) +
                tt(214, y2[k] + 6, n2[k], K[0], 17) +
                tt(246, y2[k] + 6, q[k], c === K[5] ? K[0] : c, 16, p(0, k * 0.2, k * 0.2 + 0.4), 'start')
              );
            }),
          s: [
            ['4 chemins', 'A : « il pleut dans la ville A ». B : « il pleut dans la ville B ». On multiplie le long de chaque chemin.', 2800],
            ['P(« aucune ville ») = 0,7 × 0,8 = [a:0,56:4]', 'Un seul chemin correspond à « il ne pleut dans <4:aucune ville> ».'],
            ['P(« au moins une ville ») = 1 − [a:0,56:4] = [r:0,44:3]', '<3:Tous les autres chemins> conviennent : on passe par le contraire.']
          ]
        };
      }
    ]
  });
}
