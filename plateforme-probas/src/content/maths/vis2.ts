/* Contenu migré depuis Maths en série (src/vis2.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { st_, bx_, cf_, pt_, VIS } from './vis1';
import { INK, ln, VIO } from './figures';
import { CL, K, tt, ci, rep_, trace, seg, op, poly_, rc, mix, fle } from './film';
import { PTSn, tvar } from './lyc0';
import { nf, rnd } from './content';
/* ===== V11 : schémas, animations et activités des notions de première ===== */
(() => {
  const st: any = st_,
    bx: any = bx_,
    cf: any = cf_,
    pt: any = pt_,
    cer_: any = (x?: any, y?: any, r?: any) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="3"/>`;
  /* tableau croisé */
  const tcr: any = (o: any = {}) => {
    const {
        hi = 0,
        x = 20,
        y = 10,
        t = [
          [20, 20, 40],
          [15, 45, 60],
          [35, 65, 100]
        ],
        f = {}
      }: any = o,
      W: any = 76,
      H: any = 30,
      L: any = ['internes', 'externes', 'total'],
      C_: any = ['', 'sport', 'pas de sport', 'total'];
    let s: any = '';
    for (let j: any = 0; j < 4; j++)
      for (let i: any = 0; i < 4; i++) {
        const on: any = j && i && ((hi === 1 && j === 3) || (hi === 2 && j === 1) || (hi === 3 && j === 2)),
          v: any = !j ? C_[i] : !i ? L[j - 1] : t[j - 1][i - 1];
        s +=
          `<rect x="${x + i * W}" y="${y + j * H}" width="${W}" height="${H}" fill="${!i || !j ? CL[0] : on ? CL[i === 1 ? 2 : 1] : '#fff'}" stroke="${K[5]}" stroke-width="1.4"/>` +
          tt(x + i * W + W / 2, y + j * H + 20, v, on ? K[i === 1 ? 2 : i === 3 ? 1 : 0] : K[0], i && j ? 16 : 12, f[j + '' + i] ?? 1);
      }
    return s;
  };
  VIS('l_condi', {
    sc: () => [
      186,
      tcr({ hi: 2 }) + tt(170, 158, "On sait que l'élève est interne :", K[0], 14) + tt(170, 178, 'on regarde seulement la ligne des 40 internes.', K[2], 13)
    ],
    fi: () => ({
      h: 136,
      d: (p?: any) =>
        tcr({ hi: p(1) ? 2 : 0 }) +
        (p(1) ? `<rect x="96" y="40" width="228" height="30" fill="none" stroke="${K[4]}" stroke-width="${(4 * p(1)).toFixed(1)}"/>` : '') +
        (p(2) ? `<rect x="248" y="40" width="76" height="30" fill="none" stroke="${K[1]}" stroke-width="${(5 * p(2)).toFixed(1)}"/>` : '') +
        (p(3) ? `<rect x="96" y="40" width="76" height="30" fill="none" stroke="${K[2]}" stroke-width="${(5 * p(3)).toFixed(1)}"/>` : ''),
      s: [
        ['100 élèves', "Un tableau croisé présente deux caractères à la fois : le régime et la pratique d'un sport."],
        ['« sachant interne »', 'Le mot <4:sachant> réduit le groupe : on regarde seulement la <4:ligne des internes>.'],
        ['effectif du groupe : [a:40:1]', 'Le nouveau total est <1:40>, et non 100.'],
        ['{[b:20:2]|[a:40:1]} = [z:0,5:3]', 'Parmi ces 40 internes, <2:20> font du sport. La probabilité conditionnelle est <3:0,5>.']
      ]
    }),
    im: [
      96,
      () =>
        PTSn(
          20,
          (k?: any) =>
            ci(24 + (k % 10) * 32, 26 + Math.floor(k / 10) * 32, 11, k < 8 ? K[1] : K[5]) +
            (k < 4 || (k > 7 && k < 11) ? ci(24 + (k % 10) * 32, 26 + Math.floor(k / 10) * 32, 5, '#FFD43B') : '')
        ).join('') + tt(170, 90, 'bleu : interne ; point jaune : fait du sport', K[0], 13)
    ],
    act: {
      t: 'Qui fait du sport ?',
      s: 'Un lycée interroge 100 élèves : 40 internes et 60 externes. En tout, 35 élèves font du sport. Un article affirme : « Les internes font plus souvent du sport que les autres. »',
      q: 'Le nombre 35 suffit-il pour vérifier cette affirmation ?',
      av: ['Non, il faut regarder chaque groupe', 'Oui, car 35 est plus petit que 40', 'Oui, la part de sportifs est la même partout'],
      m: {
        c: 'Choisir le groupe dans lequel la moitié des élèves font du sport.',
        s: [['Groupe étudié', 1, 3, 1, 1]],
        h: 138,
        d: (v?: any) => tcr({ hi: v }),
        b: (v?: any) =>
          [`Tous les élèves : <2:35> sur <1:100>, soit 0,35`, `Les internes : <2:20> sur <1:40>, soit 0,5`, `Les externes : <2:15> sur <1:60>, soit 0,25`][
            v - 1
          ],
        ok: (v?: any) => v === 2,
        non: "Dans ce groupe, ce n'est pas la moitié des élèves.",
        oui: "Parmi les internes, la moitié fait du sport. L'affirmation est vérifiée."
      },
      e: [
        st('Parmi tous les élèves : {[[35]]|[[100]]} = §', 'Quelle est la fréquence du sport ?', 0.35, "Diviser par l'effectif total.", 1),
        st('Parmi les internes : {[[20]]|[[40]]} = §', 'Quelle est la fréquence du sport ?', 0.5, "Diviser par le nombre d'internes.", 2),
        st('Parmi les externes : {[[15]]|[[60]]} = §', 'Quelle est la fréquence du sport ?', 0.25, "Diviser par le nombre d'externes.", 3),
        st(
          "On divise toujours par l'effectif §",
          'Par quel nombre faut-il diviser ?',
          ['du groupe étudié', 'de tous les élèves'],
          'Comparer les trois calculs.',
          2
        )
      ],
      c: 'Une probabilité conditionnelle se calcule dans un seul groupe. Le mot « sachant » indique ce groupe, et on divise par son effectif.'
    },
    ap: {
      o: [
        'Effectif du groupe',
        'Élèves du groupe qui font du sport',
        [
          [100, [1]],
          [40, [2]],
          [60, [3]]
        ],
        (v?: any) => (({ 100: 35, 40: 20, 60: 15 }) as any)[v],
        'Dans quel groupe la part de sportifs est-elle la plus grande ?',
        ['Le groupe de 40 élèves', 'Le groupe de 100 élèves', 'Le groupe de 60 élèves']
      ],
      k: "P<sub>A</sub>(B) est la probabilité de B {{sachant que A}} est réalisé. On divise {{par l'effectif de A}}.",
      t: ['Sur 50 clients qui ont une carte, 30 achètent en ligne. Quelle est la probabilité de « achat en ligne » sachant « carte » ?', 0.6, '{30|50}']
    }
  });
  /* f(x) = g(x) */
  const rG: any = (o: any = {}) => rep_({ x0: 0, x1: 5, y0: 0, y1: 25, sy: 5, ux: 52, uy: 30, l: 46, h: 22, xn: '_x', ...o }),
    co: any = (x?: any) => x * x + 4,
    re: any = (x?: any) => 5 * x,
    cG: any = (r?: any) => trace(cf(r, co, 0, 4.58), 1, K[1], 4) + ln(r.X(0), r.Y(0), r.X(5), r.Y(25), K[2], 4);
  VIS('l_fg', {
    sc: () => {
      const r: any = rG({ uy: 27 });
      return [
        184,
        r.g +
          cG(r) +
          [1, 4].map((x?: any) => ln(r.X(x), r.Y(re(x)), r.X(x), r.Y(0), K[3], 2.5, '5 4') + ci(r.X(x), r.Y(re(x)), 7, K[3])).join('') +
          tt(r.X(2.7), r.Y(20), 'courbe de _g', K[2], 13) +
          tt(r.X(0.95), r.Y(9.5), 'courbe de _f', K[1], 13)
      ];
    },
    fi: () => {
      const r: any = rG({ uy: 28 });
      return {
        h: 188,
        d: (p?: any) =>
          r.g +
          trace(cf(r, co, 0, 4.58), p(0, 0, 0.5), K[1], 4) +
          seg(r.X(0), r.Y(0), r.X(5), r.Y(25), p(0, 0.5), K[2], 4) +
          [1, 4]
            .map(
              (x?: any, k?: any) =>
                ci(r.X(x), r.Y(re(x)), 9 * p(1, k * 0.4, k * 0.4 + 0.5), K[3]) +
                seg(r.X(x), r.Y(re(x)), r.X(x), r.Y(0), p(2, k * 0.4, k * 0.4 + 0.5), K[3], 3, '6 4')
            )
            .join('') +
          op(
            p(3),
            poly_(
              [
                ...cf(r, co, 1, 4, 20),
                ...[
                  [r.X(4), r.Y(20)],
                  [r.X(1), r.Y(5)]
                ]
              ],
              CL[3],
              K[3],
              0.8
            ) + ln(r.X(1), r.Y(0), r.X(4), r.Y(0), K[3], 6)
          ),
        s: [
          ['[f:_x² + 4:1] et [g:5_x:2]', 'On trace les courbes des deux fonctions dans le même repère.'],
          ['[f:_f(_x):1] = [g:_g(_x):2]', 'Aux <3:points communs>, les deux fonctions ont la même valeur.'],
          ['_x = [a:1:3] ou _x = [b:4:3]', "Les <3:abscisses> des points communs sont les solutions de l'équation."],
          ['[g:_g(_x):2] ≥ [f:_f(_x):1] : de 1 à 4', "Entre 1 et 4, la courbe <2:orange> est au-dessus : ce sont les solutions de l'inéquation."]
        ]
      };
    },
    im: [
      92,
      () => bx(20, 18, 136, 56, 'argent reçu|en vendant', 2, 15) + tt(170, 52, '?', K[0], 24) + bx(184, 18, 136, 56, 'argent dépensé|pour produire', 1, 15)
    ],
    act: {
      t: "Gagner ou perdre de l'argent",
      s: "Un atelier fabrique des lampes. Pour _x centaines de lampes, le coût de fabrication est _f(_x) = _x² + 4 et l'argent reçu est _g(_x) = 5_x, en milliers d'euros.",
      q: "L'atelier gagne-t-il de l'argent quelle que soit la quantité ?",
      av: ['Non, seulement pour certaines quantités', 'Oui, toujours', 'Non, jamais'],
      m: {
        c: "Trouver une quantité pour laquelle l'argent reçu est égal au coût.",
        s: [['Quantité', 0, 4.5, 0.5, 2.5, 'centaines']],
        h: 204,
        d: (v?: any) => {
          const r: any = rG();
          return (
            r.g +
            cG(r) +
            ln(r.X(v), r.Y(0), r.X(v), r.Y(25), K[5], 2, '5 4') +
            ci(r.X(v), r.Y(co(v)), 7, K[1]) +
            ci(r.X(v), r.Y(re(v)), 7, K[co(v) === re(v) ? 3 : 2])
          );
        },
        b: (v?: any) => `Coût : <1:${nf(co(v))}> ; argent reçu : <2:${nf(re(v))}>`,
        ok: (v?: any) => v === 1 || v === 4,
        non: 'Les deux valeurs sont différentes.',
        oui: "Les deux courbes se coupent ici : le coût est égal à l'argent reçu. Il existe un autre point commun."
      },
      e: [
        st('Pour _x = 1 : coût [[1]]^{2} + 4 = §', "Quel est le coût, en milliers d'euros ?", 5, 'Calculer le carré, puis ajouter 4.', 1),
        st('Pour _x = 4 : argent reçu 5 × [[4]] = §', "Quelle est la somme reçue, en milliers d'euros ?", 20, 'Remplacer _x par 4.', 4),
        st('_f(_x) = _g(_x) pour _x = [[1]] et _x = §', "Quelle est l'autre solution ?", 4, 'Chercher le second point commun.', 4),
        st(
          "Pour _x = 3, l'atelier §",
          'Quelle courbe est au-dessus ?',
          ["gagne de l'argent", "perd de l'argent"],
          'Comparer le coût 13 et la somme reçue 15.',
          3
        )
      ],
      c: 'Les solutions de _f(_x) = _g(_x) sont les abscisses des points communs. Entre ces points, on regarde quelle courbe est au-dessus.'
    },
    ap: {
      o: [
        'Quantité (centaines)',
        "Coût (milliers d'euros)",
        [0, 1, 3, 4],
        (v?: any) => v * v + 4,
        "Pour quelles quantités l'argent reçu dépasse-t-il le coût ?",
        ['Entre 1 et 4 centaines', 'Au-delà de 4 centaines', 'En dessous de 1 centaine']
      ],
      k: 'Aux points communs, {{les deux fonctions}} ont la même valeur. Les solutions sont {{les abscisses de ces points}}.',
      t: ['Les courbes de _f et de _g se coupent au point (6 ; 11). Donner une solution de _f(_x) = _g(_x).', 6, "L'abscisse est le premier nombre."]
    }
  });
  /* racines */
  const rR: any = (o: any = {}) => rep_({ x0: 0, x1: 6, y0: -5, y1: 5, ux: 42, uy: 18, l: 46, h: 20, ...o }),
    bn: any = (x?: any) => -(x - 1) * (x - 5),
    sR: any = (r?: any, w: any = 4) => trace(cf(r, bn, 0, 1), 1, K[4], w) + trace(cf(r, bn, 1, 5), 1, K[3], w) + trace(cf(r, bn, 5, 6), 1, K[4], w);
  VIS('l_racines', {
    sc: () => {
      const r: any = rR({ uy: 16 });
      return [
        186,
        r.g +
          sR(r) +
          [1, 5].map((x?: any) => ci(r.X(x), r.Y(0), 8, K[2])).join('') +
          tt(r.X(3), r.Y(1.6), 'positif : +', K[3], 14) +
          tt(r.X(0.9), r.Y(-3.6), '−', K[4], 24) +
          tt(r.X(5.1), r.Y(-3.6), '−', K[4], 24) +
          tt(r.X(3), 180, 'racines : 1 et 5', K[2], 14)
      ];
    },
    fi: () => {
      const r: any = rR({ uy: 16 });
      return {
        h: 188,
        d: (p?: any) =>
          r.g +
          trace(cf(r, bn, 0, 6), p(0), VIO, 4) +
          [1, 5].map((x?: any, k?: any) => ci(r.X(x), r.Y(0), 9 * p(1, k * 0.4, k * 0.4 + 0.5), K[2])).join('') +
          op(p(3), sR(r, 6) + tt(r.X(3), r.Y(1.6), '+', K[3], 28) + tt(r.X(0.9), r.Y(-3.6), '−', K[4], 28) + tt(r.X(5.1), r.Y(-3.6), '−', K[4], 28)),
        s: [
          ['_f(_x) = −_x² + 6_x − 5', "La courbe d'un polynôme de degré 2 est une <1:parabole>."],
          ['_f(1) = 0 et _f(5) = 0', "Elle coupe l'axe horizontal en deux points. Leurs abscisses sont les <2:racines> : 1 et 5."],
          ['_f(_x) = −(_x − [a:1:2])(_x − [b:5:2])', 'Avec les racines, on écrit la <2:forme factorisée>.'],
          ['', "Entre les racines, la courbe est au-dessus de l'axe : _f(_x) est <3:positif>. Ailleurs, il est <4:négatif>."]
        ]
      };
    },
    im: [
      96,
      () =>
        `<rect x="76" y="34" width="150" height="46" rx="8" fill="${CL[2]}" stroke="${K[2]}" stroke-width="3"/><path d="M226 48 h28 l16 16 v16 h-44 z" fill="${CL[1]}" stroke="${K[1]}" stroke-width="3"/>` +
        rc(96, 42, 80, 18, '#fff', 1, 3, K[2]) +
        ci(112, 82, 10, INK) +
        ci(242, 82, 10, INK) +
        tt(136, 56, 'menu', K[2], 13)
    ],
    act: {
      t: 'Le camion restaurant',
      s: "Un camion restaurant vend des menus. Son bénéfice, en centaines d'euros, dépend du nombre _x de dizaines de menus préparés. Avec trop peu de menus, il perd de l'argent. Avec trop de menus, il jette de la nourriture.",
      q: 'Pour combien de quantités différentes le bénéfice peut-il être exactement nul ?',
      av: ['2', '1', '3'],
      m: {
        c: 'Trouver une quantité pour laquelle le bénéfice est nul.',
        s: [['Dizaines de menus', 0, 6, 1, 3]],
        h: 214,
        d: (v?: any) => {
          const r: any = rR();
          return r.g + sR(r) + ln(r.X(v), r.Y(0), r.X(v), r.Y(bn(v)), K[2], 3, '5 4') + ci(r.X(v), r.Y(bn(v)), 8, K[2]);
        },
        b: (v?: any) =>
          `<2:${v} dizaine${v > 1 ? 's' : ''}> : ${bn(v) < 0 ? `<4:perte de ${-bn(v)} centaines d'euros>` : bn(v) ? `<3:gain de ${bn(v)} centaines d'euros>` : 'bénéfice <3:nul>'}`,
        ok: (v?: any) => bn(v) === 0,
        non: "Le bénéfice n'est pas nul.",
        oui: "La courbe coupe l'axe horizontal en ce point. Cette quantité est une racine. Il y en a une autre."
      },
      e: [
        st('Les deux racines sont [[1]] et §', "Quelle est l'autre racine ?", 5, "Chercher l'autre point de l'axe horizontal.", 5),
        st('_f(_x) = −(_x − [[1]])(_x − [[5]]). Pour _x = 3 : −([[2]]) × (−2) = §', 'Quel est le bénéfice pour 3 dizaines ?', 4, '3 − 1 = 2 et 3 − 5 = −2', 3),
        st('Entre [[1]] et [[5]], le bénéfice est §', 'Quel est son signe ?', ['positif', 'négatif'], "La courbe est au-dessus de l'axe.", 3),
        st('Pour _x = 6, le bénéfice est §', 'Quel est son signe ?', ['négatif', 'positif'], "La courbe est au-dessous de l'axe.", 6)
      ],
      c: "Les racines sont les nombres dont l'image est 0. Elles séparent les zones où le polynôme est positif de celles où il est négatif."
    },
    ap: {
      o: [
        'Dizaines de menus',
        "Bénéfice (centaines d'euros)",
        [0, 1, 3, 5],
        (v?: any) => bn(v) || 0,
        'Pour quelles quantités le bénéfice est-il nul ?',
        ['1 et 5 dizaines', '0 et 3 dizaines', '3 dizaines seulement']
      ],
      k: "Une racine est un nombre {{dont l'image est zéro}}. Le signe du polynôme change {{à chaque racine}} de la forme factorisée.",
      t: ['Quelle est la plus grande racine de (_x − 3)(_x − 8) ?', 8, '_x − 8 = 0']
    }
  });
  /* signe de la dérivée */
  const rV: any = (o: any = {}) => rep_({ x0: 0, x1: 5, y0: 0, y1: 6, ux: 48, uy: 20, l: 46, h: 20, ...o }),
    vl: any = (x?: any) => (x - 2) ** 2 + 1,
    tgV: any = (r?: any, x?: any, c?: any, L: any = 1.1) => {
      const m: any = 2 * x - 4,
        k: any = Math.min(L, 1.7 / Math.sqrt(1 + (m * m) / 2)),
        y: any = vl(x),
        a: any = x - k,
        b: any = x + k;
      return ln(r.X(a), r.Y(y - m * k), r.X(b), r.Y(y + m * k), c, 4) + ci(r.X(x), r.Y(y), 7, c);
    },
    cs: any = (m?: any) => K[m > 0.01 ? 3 : m < -0.01 ? 4 : 2];
  VIS('l_signe', {
    sc: () => {
      const r: any = rV({ uy: 15 });
      return [
        276,
        r.g +
          trace(cf(r, vl, 0, 2), 1, K[4], 4) +
          trace(cf(r, vl, 2, 4.236), 1, K[3], 4) +
          tgV(r, 0.8, K[4]) +
          tgV(r, 2, K[2]) +
          tgV(r, 3.4, K[3]) +
          tvar(
            [0, 2, 5],
            [
              [5, 1],
              [1, 0],
              [10, 1]
            ],
            ['−', '+'],
            { x: 14, y: 138 }
          )
      ];
    },
    fi: () => {
      const r: any = rV({ uy: 15 });
      return {
        h: 276,
        d: (p?: any, i?: any) => {
          const x: any = i === 0 ? mix(0.2, 1.4, p(0)) : i === 1 ? mix(1.4, 2, p(1)) : i === 2 ? mix(2, 3.6, p(2)) : 2;
          return (
            r.g +
            trace(cf(r, vl, 0, 4.236), 1, VIO, 3.5) +
            (i < 3 ? tgV(r, x, cs(2 * x - 4)) : tgV(r, 2, K[2])) +
            (i < 3
              ? op(1, rc(24, 138, 300, 40, '#fff', 1, 8, cs(2 * x - 4)) + tt(174, 163, `pente : ${nf(rnd(2 * x - 4, 1))}`, cs(2 * x - 4), 17))
              : tvar(
                  [0, 2, 5],
                  [
                    [5, 1],
                    [1, 0],
                    [10, 1]
                  ],
                  ['−', '+'],
                  { x: 14, y: 138, p: p(3) }
                ))
          );
        },
        s: [
          ['_f′(_x) &lt; 0', 'La tangente descend : sa pente est <4:négative>. La fonction est décroissante.'],
          ['_f′(2) = [z:0:2]', 'La tangente devient <2:horizontale> : la dérivée est nulle.'],
          ['_f′(_x) &gt; 0', 'La tangente monte : sa pente est <3:positive>. La fonction est croissante.'],
          ['', 'On résume dans un tableau : le <1:signe de la dérivée> donne le sens des flèches.']
        ]
      };
    },
    im: [
      96,
      () =>
        trace(
          PTSn(61, (k?: any) => [20 + k * 5, 20 + 62 * (1 - ((k - 30) / 30) ** 2)]),
          1,
          K[5],
          5
        ) +
        ci(60, 36, 11, K[4]) +
        ci(60, 36, 4, '#fff') +
        fle(76, 40, 102, 62, 1, K[4])
    ],
    act: {
      t: 'Au fond du skatepark',
      s: 'Une rampe de skate a la forme de la courbe _f(_x) = (_x − 2)² + 1. À chaque instant, la planche suit la tangente à la courbe.',
      q: 'Que vaut la pente de la planche au point le plus bas ?',
      av: ['0', '1', 'Elle est négative'],
      m: {
        c: "Déplacer la planche jusqu'à ce qu'elle soit horizontale.",
        s: [['Position', 0, 4, 0.5, 0.5, 'm']],
        h: 168,
        d: (v?: any) => {
          const r: any = rV();
          return r.g + trace(cf(r, vl, 0, 4.236), 1, VIO, 4) + tgV(r, v, cs(2 * v - 4), 1.2);
        },
        b: (v?: any) => {
          const m: any = 2 * v - 4;
          return `Position <1:${nf(v)} m> : pente <${m > 0 ? 3 : m < 0 ? 4 : 2}:${nf(m)}>`;
        },
        ok: (v?: any) => v === 2,
        non: 'La planche est encore inclinée.',
        oui: 'La pente est nulle. À gauche de ce point, la planche descend. À droite, elle monte.'
      },
      e: [
        st('_f′(_x) = 2_x − 4. Pour _x = 1 : 2 × [[1]] − 4 = §', 'Quelle est la pente en 1 ?', -2, 'Remplacer _x par 1.', 1),
        st('La pente est négative : la courbe §', 'Que fait la courbe à cet endroit ?', ['descend', 'monte'], 'Regarder la planche.', 1),
        st('2_x − 4 = 0 donne _x = §', 'Où la pente est-elle nulle ?', 2, 'Ajouter 4, puis diviser par 2.', 2),
        st('Au point le plus bas, _f([[2]]) = §', 'Quelle est la hauteur minimale ?', 1, '(2 − 2)² + 1', 2)
      ],
      c: 'Quand la dérivée est négative, la fonction décroît. Quand elle est positive, la fonction croît. Au minimum, la dérivée est nulle.'
    },
    ap: {
      o: [
        'Position (m)',
        'Pente de la planche',
        [0, 1, 3, 4],
        (v?: any) => 2 * v - 4,
        'Pour quelles positions la pente est-elle positive ?',
        ['Après 2 m', 'Avant 2 m', 'Toujours']
      ],
      k: 'Si la dérivée est positive, la fonction {{est croissante}}. Si elle {{est négative}}, la fonction est décroissante.',
      t: ["La dérivée d'une fonction est _f′(_x) = 3_x − 15. Pour quelle valeur de _x est-elle nulle ?", 5, '3_x = 15']
    }
  });
  /* fonction inverse */
  const rI: any = (o: any = {}) => rep_({ x0: 0, x1: 12, y0: 0, y1: 12, sx: 1, sy: 2, ux: 22, uy: 26, l: 44, h: 20, lx: 2, ...o }),
    iv: any = (x?: any) => 12 / x;
  VIS('l_inverse', {
    sc: () => {
      const r: any = rep_({ x0: -4, x1: 4, y0: -4, y1: 4, ux: 30, uy: 20, l: 50, h: 20 }),
        f: any = (x?: any) => 1 / x;
      return [
        206,
        r.g +
          trace(cf(r, f, -4, -0.25), 1, K[1], 4) +
          trace(cf(r, f, 0.25, 4), 1, K[1], 4) +
          pt(r, 2, 0.5, 2) +
          tt(r.X(2.6), r.Y(1.2), '(2 ; 0,5)', K[2], 13) +
          pt(r, 0.5, 2, 2) +
          tt(r.X(1.5), r.Y(2.6), '(0,5 ; 2)', K[2], 13) +
          tt(r.X(-2.5), r.Y(2.6), "pas d'image pour 0", K[4], 13)
      ];
    },
    fi: () => {
      const r: any = rep_({ x0: -4, x1: 4, y0: -4, y1: 4, ux: 34, uy: 21, l: 34, h: 20 }),
        f: any = (x?: any) => 1 / x;
      return {
        h: 210,
        d: (p?: any) =>
          r.g +
          [
            [1, 1],
            [2, 0.5],
            [4, 0.25],
            [0.5, 2],
            [0.25, 4]
          ]
            .map(([x, y]: any, k?: any) => ci(r.X(x), r.Y(y), 6 * p(0, k * 0.15, k * 0.15 + 0.3), K[2]))
            .join('') +
          trace(cf(r, f, 0.25, 4), p(1), K[1], 4) +
          trace(cf(r, f, -0.25, -4), p(2), K[1], 4) +
          (p(3) ? fle(r.X(1), r.Y(3.4), r.X(3.4), r.Y(1), p(3), K[4], 3.5) + fle(r.X(-3.4), r.Y(-1), r.X(-1), r.Y(-3.4), p(3), K[4], 3.5) : ''),
        s: [
          ['{1|2} = [a:0,5:2] ; {1|0,5} = [b:2:2]', "L'<2:inverse> d'un nombre est le quotient de 1 par ce nombre."],
          ['_f(_x) = {1|_x}', "Pour les nombres positifs, la courbe s'approche des deux axes sans les toucher."],
          ['{1|−2} = [a:−0,5:2]', "Les nombres négatifs ont un inverse négatif. Zéro n'a <4:pas d'inverse>."],
          ['_f′(_x) = −{1|_x²}', 'Sur chaque morceau, la courbe <4:descend> : la dérivée est négative.']
        ]
      };
    },
    im: [
      92,
      () =>
        rc(40, 18, 180, 56, '#FFE8A3', 1, 6, '#C99700') +
        PTSn(17, (k?: any) => ln(50 + k * 10, 18, 50 + k * 10, k % 5 ? 26 : 32, '#C99700', 1.6)).join('') +
        tt(130, 58, 'ruban de 12 m', K[0], 16) +
        tt(278, 44, 'à partager', K[0], 14) +
        tt(278, 62, 'entre _x personnes', K[0], 13)
    ],
    act: {
      t: 'Partager un ruban',
      s: 'Un ruban de 12 m est partagé en morceaux égaux entre plusieurs personnes. Plus il y a de personnes, plus les morceaux sont courts.',
      q: "Quand le nombre de personnes double, que devient la longueur d'un morceau ?",
      av: ['Elle est divisée par 2', 'Elle diminue de 2 m', 'Elle double'],
      m: {
        c: 'Trouver le nombre de personnes pour que chacune reçoive 3 m.',
        s: [['Personnes', 1, 12, 1, 2]],
        h: 202,
        d: (v?: any) => {
          const r: any = rI();
          return (
            r.g +
            `<rect x="${r.X(0)}" y="${r.Y(12 / v).toFixed(1)}" width="${r.X(v) - r.X(0)}" height="${(r.Y(0) - r.Y(12 / v)).toFixed(1)}" fill="#FFE8A3" opacity=".8" stroke="#C99700" stroke-width="2"/>` +
            trace(cf(r, iv, 1, 12), 1, K[1], 4) +
            ci(r.X(v), r.Y(12 / v), 8, K[2])
          );
        },
        b: (v?: any) => `<1:${v} personne${v > 1 ? 's' : ''}> : ${Number.isInteger((12 / v) * 100) ? '' : 'environ '}<2:${nf(rnd(12 / v, 2))} m> chacune`,
        ok: (v?: any) => v === 4,
        non: 'Chaque morceau ne mesure pas 3 m.',
        oui: "Quatre morceaux de 3 m font bien 12 m. L'aire du rectangle jaune reste toujours égale à 12."
      },
      e: [
        st('Pour 2 personnes : {12|[[2]]} = § m', "Quelle est la longueur d'un morceau ?", 6, 'Partager 12 en 2.', 2),
        st('Pour 4 personnes : {12|[[4]]} = § m', "Quelle est la longueur d'un morceau ?", 3, 'Partager 12 en 4.', 4),
        st('Quand le nombre de personnes double, la longueur est divisée par §', 'Comparer 6 m et 3 m.', 2, '6 est le double de 3.', 4),
        st('Le partage entre 0 personne §', 'Peut-on calculer {12|0} ?', ['est impossible', 'donne 0 m'], 'On ne peut pas diviser par 0.')
      ],
      c: "La fonction _x ↦ {12|_x} est décroissante. Elle est construite avec la fonction inverse _x ↦ {1|_x}, qui n'existe pas pour 0."
    },
    ap: {
      o: [
        'Nombre de personnes',
        "Longueur d'un morceau (m)",
        [1, 2, 3, 6],
        (v?: any) => 12 / v,
        'Que remarque-t-on quand on multiplie le nombre par la longueur ?',
        ['On trouve toujours 12', 'On trouve toujours 6', 'Le résultat change']
      ],
      k: "La fonction inverse associe à _x {{le quotient}} de 1 par _x. Elle n'est pas définie {{pour le nombre zéro}}.",
      t: ["Quel est l'inverse de 4, sous forme décimale ?", 0.25, '{1|4}']
    }
  });
  /* seuil d'une suite arithmétique */
  const rU: any = (o: any = {}) => rep_({ x0: 0, x1: 9, y0: 0, y1: 60, sy: 10, ux: 30, uy: 24, l: 44, h: 20, xn: '_n', yn: '', ...o }),
    ua: any = (n?: any) => 5 * n + 7;
  VIS('l_seuil', {
    sc: () => {
      const r: any = rU({ y1: 40, uy: 28, x1: 8, ux: 33 }),
        u: any = (n?: any) => 4 * n + 6;
      return [
        174,
        r.g +
          ln(r.X(0), r.Y(6), r.X(8), r.Y(38), K[5], 2, '5 4') +
          ln(r.X(0), r.Y(24), r.X(8), r.Y(24), K[4], 3) +
          PTSn(8, (k?: any) => ci(r.X(k + 1), r.Y(u(k + 1)), 6, K[u(k + 1) > 24 ? 3 : 1])).join('') +
          tt(r.X(1.4), r.Y(26), 'seuil : 24', K[4], 13) +
          tt(r.X(6.7), r.Y(16), 'dépassé dès', K[3], 13) +
          tt(r.X(6.7), r.Y(11), 'le rang 5', K[3], 13)
      ];
    },
    fi: () => {
      const r: any = rU({ uy: 22 });
      return {
        h: 178,
        d: (p?: any) =>
          r.g +
          PTSn(9, (k?: any) => ci(r.X(k + 1), r.Y(ua(k + 1)), 6 * p(0, k * 0.08, k * 0.08 + 0.3), K[p(3) && ua(k + 1) > 40 ? 3 : 1])).join('') +
          seg(r.X(0), r.Y(7), r.X(9), r.Y(52), p(1), K[5], 2.5, '5 4') +
          seg(r.X(0), r.Y(40), r.X(9), r.Y(40), p(2), K[4], 3.5) +
          (p(3) ? seg(r.X(7), r.Y(42), r.X(7), r.Y(0), p(3), K[3], 3, '6 4') : ''),
        s: [
          ['_u<sub>1</sub> = [a:12:1] ; _r = [r:5:2]', 'La raison est <2:positive> : la suite est <1:croissante>. On place les points (_n ; _u<sub>_n</sub>).'],
          ['_u<sub>_n</sub> = [r:5:2]_n + [b:7:1]', 'Les points sont <1:alignés>. La raison est le coefficient directeur de la droite.'],
          ['5_n + 7 > [s:40:4]', 'On cherche quand les termes dépassent le <4:seuil> 40.'],
          ['_n > 6,6, donc _n = [z:7:3]', 'Un rang est un nombre entier : le seuil est dépassé à partir du rang <3:7>.']
        ]
      };
    },
    im: [
      96,
      () =>
        PTSn(
          4,
          (k?: any) =>
            rc(40 + k * 68, 80 - (k * 5 + 12) * 1.9, 40, (k * 5 + 12) * 1.9, K[1], 1, 4) +
            tt(60 + k * 68, 94, `mois ${k + 1}`, K[0], 12) +
            tt(60 + k * 68, 74 - (k * 5 + 12) * 1.9 + 20, k * 5 + 12, '#fff', 15)
        ).join('')
    ],
    act: {
      t: 'Combien de mois pour réussir ?',
      s: 'Un club de théâtre compte 12 membres le mois 1. Chaque mois, il gagne 5 nouveaux membres. Pour louer une grande salle, il doit compter plus de 40 membres.',
      q: 'Le club atteint-il son objectif avant un an ?',
      av: ['Oui', 'Non', 'On ne peut pas le savoir'],
      m: {
        c: 'Trouver le premier mois où le club a plus de 40 membres.',
        s: [['Mois', 1, 9, 1, 2]],
        h: 192,
        d: (v?: any) => {
          const r: any = rU();
          return (
            r.g +
            ln(r.X(0), r.Y(40), r.X(9), r.Y(40), K[4], 3) +
            tt(r.X(1.5), r.Y(42.5), 'objectif : 40', K[4], 13) +
            PTSn(
              v,
              (k?: any) => ln(r.X(k + 1), r.Y(0), r.X(k + 1), r.Y(ua(k + 1)), K[5], 2) + ci(r.X(k + 1), r.Y(ua(k + 1)), 7, K[ua(k + 1) > 40 ? 3 : 1])
            ).join('')
          );
        },
        b: (v?: any) => `Mois <2:${v}> : <1:${ua(v)} membres>`,
        ok: (v?: any) => v === 7,
        non: "Ce n'est pas le premier mois qui dépasse l'objectif.",
        oui: "Le mois 6, il y a 37 membres. Le mois 7, il y en a 42 : l'objectif est dépassé."
      },
      e: [
        st('Mois 3 : [[12]] + 2 × [[5]] = § membres', 'Combien y a-t-il de membres le mois 3 ?', 22, 'Du mois 1 au mois 3, on ajoute 2 fois 5.', 3),
        st('Mois _n : _u<sub>_n</sub> = [[5]]_n + §', 'Quel nombre faut-il ajouter ?', 7, 'Pour le mois 1 : 5 × 1 + … = 12', 1),
        st('[[5]]_n + [[7]] > 40 donne [[5]]_n > §', 'Quel nombre obtient-on ?', 33, '40 − 7'),
        st('_n > 6,6, donc le premier mois est le mois §', 'Quel nombre entier faut-il choisir ?', 7, 'Prendre le nombre entier juste au-dessus.', 7)
      ],
      c: 'Une suite arithmétique de raison positive est croissante. Pour savoir quand elle dépasse un seuil, on résout une inéquation et on choisit un rang entier.'
    },
    ap: {
      o: [
        'Mois',
        'Nombre de membres',
        [1, 2, 4, 7],
        (v?: any) => 5 * v + 7,
        'Comment sont placés les points du graphique ?',
        ['Ils sont alignés', 'Ils forment une courbe', 'Ils sont dispersés']
      ],
      k: 'Si la raison est positive, la suite {{est croissante}}. Les points de coordonnées (_n ; _u<sub>_n</sub>) {{sont alignés}}.',
      t: ['Une suite arithmétique vérifie _u<sub>_n</sub> = 4_n + 2. À partir de quel rang dépasse-t-elle 21 ?', 5, '4_n > 19']
    }
  });
  /* coûts */
  const rQ: any = (o: any = {}) => rep_({ x0: 0, x1: 40, y0: 0, y1: 200, sx: 5, sy: 50, ux: 34, uy: 36, l: 44, h: 20, lx: 2, xn: '_q', yn: '€', ...o }),
    cT: any = (q?: any) => 60 + 2 * q,
    rT: any = (q?: any) => 5 * q,
    cQ: any = (r?: any) => ln(r.X(0), r.Y(60), r.X(40), r.Y(140), K[1], 4) + ln(r.X(0), r.Y(0), r.X(40), r.Y(200), K[2], 4);
  VIS('l_couts', {
    sc: () => {
      const r: any = rQ({ uy: 32 });
      return [
        192,
        r.g +
          poly_(
            [
              [r.X(20), r.Y(100)],
              [r.X(40), r.Y(200)],
              [r.X(40), r.Y(140)]
            ],
            CL[3],
            'none'
          ) +
          poly_(
            [
              [r.X(20), r.Y(100)],
              [r.X(0), r.Y(0)],
              [r.X(0), r.Y(60)]
            ],
            CL[4],
            'none'
          ) +
          cQ(r) +
          ci(r.X(20), r.Y(100), 7, K[3]) +
          tt(110, 184, 'zone rose : perte', K[4], 13) +
          tt(236, 184, 'zone verte : bénéfice', K[3], 13) +
          tt(r.X(26), r.Y(178), 'recette', K[2], 13) +
          tt(r.X(33), r.Y(104), 'coût total', K[1], 13)
      ];
    },
    fi: () => {
      const r: any = rQ({ uy: 32 });
      return {
        h: 172,
        d: (p?: any) =>
          r.g +
          op(
            p(3),
            poly_(
              [
                [r.X(20), r.Y(100)],
                [r.X(40), r.Y(200)],
                [r.X(40), r.Y(140)]
              ],
              CL[3],
              'none'
            ) +
              poly_(
                [
                  [r.X(20), r.Y(100)],
                  [r.X(0), r.Y(0)],
                  [r.X(0), r.Y(60)]
                ],
                CL[4],
                'none'
              )
          ) +
          ci(r.X(0), r.Y(60), 7 * p(0), K[1]) +
          seg(r.X(0), r.Y(60), r.X(40), r.Y(140), p(0, 0.3), K[1], 4) +
          seg(r.X(0), r.Y(0), r.X(40), r.Y(200), p(1), K[2], 4) +
          ci(r.X(20), r.Y(100), 9 * p(2), K[3]) +
          seg(r.X(20), r.Y(100), r.X(20), r.Y(0), p(2, 0.4), K[3], 3, '6 4'),
        s: [
          ['C(_q) = [f:60:4] + [v:2_q:1]', 'Le <1:coût total> contient les <4:coûts fixes>, payés même sans rien produire, et les coûts variables.'],
          ['R(_q) = [p:5_q:2]', 'La <2:recette> est le prix de vente multiplié par la quantité.'],
          ['5_q = 2_q + 60, donc _q = [z:20:3]', 'Au <3:seuil de rentabilité>, la recette est égale au coût total.'],
          ['B(_q) = [p:5_q:2] − ([v:2_q:1] + [f:60:4])', "Avant 20 objets, c'est une <4:perte>. Après, c'est un <3:bénéfice>."]
        ]
      };
    },
    im: [
      96,
      () =>
        bx(12, 14, 98, 66, 'stand|60 €', 4, 15) +
        tt(121, 53, '+', K[0], 20) +
        bx(132, 14, 88, 66, "fabriquer|2 € l'objet", 1, 14) +
        bx(240, 14, 90, 66, "vendre|5 € l'objet", 2, 14)
    ],
    act: {
      t: 'Un stand au marché',
      s: 'Des élèves vendent des bougies sur un marché. Le stand coûte 60 €. Chaque bougie coûte 2 € à fabriquer et se vend 5 €.',
      q: "S'ils vendent 10 bougies, gagnent-ils de l'argent ?",
      av: ['Non', 'Oui', 'Ils ne gagnent rien et ne perdent rien'],
      m: {
        c: 'Trouver le nombre de bougies pour lequel ils ne gagnent rien et ne perdent rien.',
        s: [['Bougies vendues', 0, 40, 5, 5]],
        h: 192,
        d: (v?: any) => {
          const r: any = rQ();
          return (
            r.g + cQ(r) + ln(r.X(v), r.Y(rT(v)), r.X(v), r.Y(cT(v)), K[v > 20 ? 3 : 4], 5) + ci(r.X(v), r.Y(cT(v)), 6, K[1]) + ci(r.X(v), r.Y(rT(v)), 6, K[2])
          );
        },
        b: (v?: any) => `Coût : <1:${cT(v)} €> ; recette : <2:${rT(v)} €>`,
        ok: (v?: any) => v === 20,
        non: 'La recette et le coût total sont différents.',
        oui: "Pour 20 bougies, la recette est égale au coût total. Au-delà, chaque vente rapporte de l'argent."
      },
      e: [
        st('Coût total de 10 bougies : [[60]] + 2 × [[10]] = § €', 'Combien dépense-t-on ?', 80, 'Stand + fabrication', 10),
        st('Recette de 10 bougies : 5 × [[10]] = § €', 'Combien reçoit-on ?', 50, 'Prix de vente × quantité', 10),
        st('Résultat : [[50]] − [[80]] = § €', 'Quel est le résultat ? Une perte est négative.', -30, 'Recette − coût total', 10),
        st('Résultat pour 30 bougies : [[150]] − [[120]] = § €', 'Quel est le résultat ?', 30, 'Recette − coût total', 30)
      ],
      c: 'Le résultat est la recette moins le coût total. Le seuil de rentabilité est la quantité pour laquelle les deux sont égaux.'
    },
    ap: {
      o: [
        'Bougies vendues',
        'Résultat (€)',
        [0, 10, 20, 40],
        (v?: any) => 3 * v - 60,
        'Que signifie un résultat négatif ?',
        ['Une perte', 'Un bénéfice', 'Une erreur de calcul']
      ],
      k: 'Le résultat est {{la recette moins le coût}} total. Le seuil de rentabilité est la quantité où {{les deux sont égaux}}.',
      t: [
        "Coûts fixes : 40 €. Coût variable : 1 €. Prix de vente : 3 €. Combien d'objets faut-il vendre pour atteindre le seuil de rentabilité ?",
        20,
        '3_q = _q + 40'
      ]
    }
  });
  /* cercle trigonométrique */
  const cert: any = (a?: any, o: any = {}) => {
    const { cx = 110, cy = 100, r = 78, p = 1, c = 1, s = 1, arcp = 1 }: any = o,
      t: any = (a * Math.PI) / 180,
      x: any = cx + r * Math.cos(t),
      y: any = cy - r * Math.sin(t);
    return (
      ln(cx - r - 14, cy, cx + r + 16, cy) +
      ln(cx, cy + r + 10, cx, cy - r - 14) +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="2.2"/>` +
      (a
        ? trace(
            PTSn(41, (k?: any) => {
              const u: any = (t * k) / 40;
              return [cx + 26 * Math.cos(u), cy - 26 * Math.sin(u)];
            }),
            arcp,
            VIO,
            3
          )
        : '') +
      op(p, ln(cx, cy, x, y, VIO, 3)) +
      (c ? ln(cx, cy, mix(cx, x, c), cy, K[1], 5) + ln(x, y, x, cy, K[5], 2, '4 4') : '') +
      (s ? ln(cx, cy, cx, mix(cy, y, s), K[2], 5) + ln(x, y, cx, y, K[5], 2, '4 4') : '') +
      ci(x, y, 7, VIO, p) +
      tt(cx + r + 9, cy + 16, '1', K[5], 12) +
      tt(cx - 9, cy - r - 4, '1', K[5], 12)
    );
  };
  VIS('l_cercle', {
    sc: () => [
      204,
      cert(50) +
        tt(182, 34, 'M', VIO, 17) +
        tt(262, 72, 'cos : abscisse', K[1], 14) +
        tt(262, 92, 'de M', K[1], 14) +
        tt(262, 124, 'sin : ordonnée', K[2], 14) +
        tt(262, 144, 'de M', K[2], 14)
    ],
    fi: () => ({
      h: 204,
      d: (p?: any) => {
        const a: any = p(3) ? mix(60, 150, p(3)) : 60 * p(0);
        return (
          cert(a, { c: p(1), s: p(2) }) +
          tt(262, 80, p(1) ? `cos ${Math.round(a) === 60 ? '=' : '≈'} ${nf(rnd(Math.cos((a * Math.PI) / 180), 2))}` : '', K[1], 16, p(1)) +
          tt(262, 110, p(2) ? `sin ${Math.round(a) === 150 ? '=' : '≈'} ${nf(rnd(Math.sin((a * Math.PI) / 180), 2))}` : '', K[2], 16, p(2)) +
          tt(262, 50, `angle : ${Math.round(a)}°`, VIO, 16)
        );
      },
      s: [
        ['', "On part du point (1 ; 0) et on tourne dans le <1:sens inverse> des aiguilles d'une montre."],
        ['cos(60°) = [c:0,5:1]', "Le <1:cosinus> est l'abscisse du point : on le lit sur l'axe horizontal."],
        ['sin(60°) ≈ [s:0,87:2]', "Le <2:sinus> est l'ordonnée du point : on le lit sur l'axe vertical."],
        ['cos(150°) ≈ [c:−0,87:1] ; sin(150°) = [s:0,5:2]', "De l'autre côté de l'axe vertical, le cosinus devient <1:négatif>."]
      ]
    }),
    im: [
      140,
      () =>
        cer_(120, 66, 54) +
        PTSn(8, (k?: any) => {
          const t: any = (k * Math.PI) / 4;
          return (
            ln(120, 66, 120 + 54 * Math.cos(t), 66 - 54 * Math.sin(t), K[5], 2) +
            rc(120 + 54 * Math.cos(t) - 7, 66 - 54 * Math.sin(t) - 5, 14, 12, K[k === 1 ? 2 : 1], 1, 3)
          );
        }).join('') +
        ln(120, 66, 88, 132, INK, 5) +
        ln(120, 66, 152, 132, INK, 5) +
        tt(256, 60, 'à quelle hauteur', K[2], 14) +
        tt(256, 78, 'est la nacelle ?', K[2], 14)
    ],
    act: {
      t: 'La grande roue',
      s: "Une grande roue miniature a un rayon de 1 m. On repère chaque nacelle par l'angle parcouru depuis la droite. La hauteur est mesurée par rapport au centre de la roue.",
      q: 'À 30°, une nacelle est à 0,5 m au-dessus du centre. Passe-t-elle une autre fois à cette hauteur pendant le tour ?',
      av: ['Oui, en redescendant', 'Non, jamais', 'Oui, sous le centre'],
      m: {
        c: "Trouver l'autre angle pour lequel la nacelle est à 0,5 m au-dessus du centre.",
        s: [['Angle', 0, 330, 30, 30, '°']],
        h: 204,
        d: (v?: any) => cert(v, { c: 0 }) + tt(262, 84, 'hauteur', K[2], 15) + tt(262, 106, nf(rnd(Math.sin((v * Math.PI) / 180), 2)) + ' m', K[2], 18),
        b: (v?: any) =>
          `Angle <1:${v}°> : hauteur <2:${Number.isInteger(rnd(2 * Math.sin((v * Math.PI) / 180), 6)) ? '' : 'environ '}${nf(rnd(Math.sin((v * Math.PI) / 180), 2))} m>`,
        ok: (v?: any) => v === 150,
        non: "Ce n'est pas l'angle cherché.",
        oui: "À 150°, la nacelle est à la même hauteur qu'à 30°, de l'autre côté de la roue."
      },
      e: [
        st("Tout en haut, l'angle est [[90]]° et la hauteur est § m", 'Quelle est la hauteur maximale ?', 1, "C'est le rayon de la roue.", 90),
        st(
          'À 210°, la hauteur est § m',
          'Sous le centre, la hauteur est négative. Quelle est la hauteur ?',
          -0.5,
          'La nacelle est sous le centre de la roue.',
          210
        ),
        st("Cette hauteur est le sinus de l'angle : sin(150°) = §", 'Combien vaut ce sinus ?', 0.5, 'Lire la hauteur pour 150°.', 150),
        st('Le cosinus indique la position §', "Que mesure l'abscisse du point ?", ['horizontale', 'verticale'], "Le cosinus se lit sur l'axe horizontal.", 30)
      ],
      c: 'Sur un cercle de rayon 1, le sinus est la hauteur du point et le cosinus est sa position horizontale. Après un tour, on retrouve les mêmes valeurs.'
    },
    ap: {
      o: [
        'Angle (°)',
        'Hauteur (m)',
        [0, 30, 90, 180],
        (v?: any) => rnd(Math.sin((v * Math.PI) / 180), 2),
        'Quelle est la hauteur la plus grande ?',
        ['1 m', '0,5 m', '90 m']
      ],
      k: "Le cosinus est {{l'abscisse du point}} du cercle. Le sinus est {{son ordonnée}}.",
      t: ["Un tour complet mesure 360°. Après 390°, la nacelle est au même endroit qu'après quel angle, en degrés ?", 30, '390 − 360']
    }
  });
  /* vecteurs colinéaires */
  const qd: any = (n: any = 12, m: any = 6, u: any = 26) => {
      let b: any = '';
      for (let i: any = 0; i <= n; i++) b += ln(14 + i * u, 8, 14 + i * u, 8 + m * u, '#DEDCF2', 1);
      for (let j: any = 0; j <= m; j++) b += ln(14, 8 + j * u, 14 + n * u, 8 + j * u, '#DEDCF2', 1);
      return b;
    },
    vf_: any = (x?: any, y?: any, a?: any, b?: any, k?: any, t: any = '', p: any = 1, u: any = 26, m: any = 6) =>
      (a || b ? fle(14 + x * u, 8 + (m - y) * u, 14 + (x + a) * u, 8 + (m - y - b) * u, p, K[k], 4) : ci(14 + x * u, 8 + (m - y) * u, 5, K[k])) +
      (t ? tt(14 + (x + a / 2) * u - 6, 8 + (m - y - b / 2) * u - 8, t, K[k], 17, p) : '');
  VIS('l_colin', {
    sc: () => [
      196,
      qd() +
        vf_(1, 4, 2, 1, 1, '_u') +
        vf_(4, 4, 2, 1, 1, '_v') +
        vf_(9.5, 5, -2, -1, 4, '_w') +
        vf_(1, 1, 4, 2, 3, '_t') +
        tt(170, 186, '_v = _u ; _w = −_u ; _t = 2 × _u', K[0], 15)
    ],
    fi: () => ({
      h: 172,
      d: (p?: any) =>
        qd() +
        vf_(4, 2, 2, 1, 1, '_u', p(0)) +
        (p(1) ? vf_(4 + 4 * p(1) * 0 + 0, 4, 2, 1, 1, '_v', p(1)) : '') +
        vf_(7, 2, 4, 2, 3, '_t', p(2)) +
        vf_(3, 5, -2, -1, 4, '_w', p(3)),
      s: [
        ['_u : (2 ; 1)', 'Le vecteur _u représente un déplacement de <1:2 vers la droite> et <1:1 vers le haut>.'],
        ['_v = _u', 'Même direction, même sens, même longueur : les deux vecteurs sont <1:égaux>.'],
        ['_t = 2 × _u : (4 ; 2)', 'On multiplie les deux coordonnées par 2. La direction ne change pas : les vecteurs sont <3:colinéaires>.'],
        ['_w = −1 × _u : (−2 ; −1)', 'Le sens est contraire et la longueur est la même : les vecteurs sont <4:opposés>.']
      ]
    }),
    im: [
      110,
      () =>
        rc(20, 62, 70, 34, CL[2], 1, 5, K[2]) +
        tt(55, 84, 'charge', K[2], 13) +
        ln(55, 62, 55, 24, INK, 3) +
        ln(20, 22, 320, 22, INK, 5) +
        fle(110, 80, 170, 50, 1, K[1], 4) +
        tt(142, 52, '_u', K[1], 17) +
        tt(250, 78, 'déplacement de base', K[1], 13)
    ],
    act: {
      t: 'Commander un pont roulant',
      s: "Un pont roulant déplace une charge selon le vecteur _u de coordonnées (2 ; 1). L'opérateur peut seulement choisir un nombre k : la charge se déplace alors de k × _u. L'arrivée souhaitée est le point orange.",
      q: "Peut-on atteindre n'importe quel point avec cette commande ?",
      av: ["Non, seulement les points d'une même droite", 'Oui, tous les points', 'Non, un seul point'],
      m: {
        c: 'Choisir le nombre k qui amène la charge sur le point orange.',
        s: [['Nombre k', -2, 3, 0.5, 1]],
        h: 172,
        d: (v?: any) =>
          qd() +
          ln(14 + 26, 8 + 5 * 26, 14 + 26 * 11, 8, K[5], 2, '5 4') +
          ci(14 + 26, 8 + 26 * 5, 9, K[2]) +
          ci(14 + 5 * 26, 8 + 3 * 26, 5, INK) +
          tt(14 + 5 * 26 + 12, 8 + 3 * 26 + 18, 'départ', K[0], 12) +
          vf_(5, 3, 2 * v, v, 1),
        b: (v?: any) => `<1:${nf(v)}> × _u : (<1:${nf(2 * v)}> ; <1:${nf(v)}>)`,
        ok: (v?: any) => v === -2,
        non: "La charge n'est pas sur le point orange.",
        oui: 'Un nombre négatif inverse le sens du déplacement. La direction reste toujours la même.'
      },
      e: [
        st('Pour k = 3 : 3 × [[2]] = § pour la première coordonnée', 'Quelle est la première coordonnée ?', 6, 'Multiplier 2 par 3.', 3),
        st('Pour k = 3, la seconde coordonnée est 3 × [[1]] = §', 'Quelle est la seconde coordonnée ?', 3, 'Multiplier 1 par 3.', 3),
        st(
          'Pour k = [[−1]], le vecteur obtenu est § de _u',
          "Même longueur, sens contraire : comment s'appelle ce vecteur ?",
          ["l'opposé", 'le double'],
          'Regarder la flèche pour k = −1.',
          -1
        ),
        st('Le vecteur (8 ; 4) est égal à § × _u', 'Quel nombre multiplie les deux coordonnées ?', 4, '{8|2} et {4|1}')
      ],
      c: 'Multiplier un vecteur par un nombre donne un vecteur colinéaire : même direction, coordonnées proportionnelles.'
    },
    ap: {
      o: [
        'Nombre k',
        'Première coordonnée de k × _u',
        [-1, 1, 2, 3],
        (v?: any) => 2 * v,
        'Que se passe-t-il quand k est négatif ?',
        ['Le sens de la flèche change', 'La direction change', 'La flèche disparaît']
      ],
      k: 'Deux vecteurs sont colinéaires quand {{leurs coordonnées}} sont proportionnelles. Ils ont {{la même direction}}.',
      t: ['Les vecteurs (3 ; −2) et (12 ; _y) sont colinéaires. Combien vaut _y ?', -8, 'On multiplie par 4.']
    }
  });
  /* sections */
  const el: any = (x?: any, y?: any, a?: any, b?: any, c?: any, f: any = 'none', w: any = 2.4, d: any = '') =>
    `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${Math.max(0.5, a).toFixed(1)}" ry="${Math.max(0.3, b).toFixed(1)}" fill="${f}" stroke="${c}" stroke-width="${w}" ${d ? `stroke-dasharray="${d}"` : ''}/>`;
  const cone: any = (h?: any, o: any = {}) => {
    const { x = 100, y = 14, H = 130, R = 65 }: any = o,
      k: any = h / 10;
    return (
      el(x, y + H, R, 15, K[5], CL[0]) +
      ln(x, y, x - R, y + H, K[0], 2.6) +
      ln(x, y, x + R, y + H, K[0], 2.6) +
      (h ? el(x, y + H * k, R * k, 15 * k, K[2], '#FFD8A8', 3) : ci(x, y, 4, K[2]))
    );
  };
  const cyl: any = (x?: any, y?: any, w?: any, h?: any, c?: any, o: any = {}) =>
    el(x, y + h, w, w * 0.26, K[0], '#fff') +
    ln(x - w, y, x - w, y + h, K[0], 2.4) +
    ln(x + w, y, x + w, y + h, K[0], 2.4) +
    el(x, y, w, w * 0.26, K[0], '#fff');
  VIS('l_sections', {
    sc: () => [
      160,
      cyl(54, 26, 32, 78) +
        el(54, 66, 32, 8.5, K[2], '#FFD8A8', 3) +
        tt(54, 134, 'disque', K[2], 13) +
        cyl(138, 26, 32, 78) +
        poly_(
          [
            [128, 34],
            [128, 112],
            [148, 96],
            [148, 18]
          ],
          '#FFD8A8',
          K[2],
          0.9
        ) +
        tt(138, 134, 'rectangle', K[2], 13) +
        cone(6, { x: 218, y: 20, H: 82, R: 34 }) +
        tt(218, 134, 'disque réduit', K[2], 12) +
        `<circle cx="298" cy="64" r="36" fill="${CL[0]}" stroke="${K[0]}" stroke-width="2.4"/>` +
        el(298, 50, 33, 8, K[2], '#FFD8A8', 3) +
        tt(298, 134, 'disque', K[2], 13) +
        tt(170, 154, 'sections de quatre solides', K[0], 13)
    ],
    fi: () => ({
      h: 168,
      d: (p?: any) =>
        cone(p(1) ? 6 * p(1) + 0.01 : 0).replace(p(1) ? '~' : /<circle[^>]*>/, p(1) ? '' : '') +
        (p(1) ? ln(18, 14 + 78 * p(1), 182, 14 + 78 * p(1), K[4], 2, '6 4') : '') +
        op(p(2), `<circle cx="262" cy="86" r="${39 * p(2)}" fill="#FFD8A8" stroke="${K[2]}" stroke-width="3"/>` + tt(262, 146, 'section à plat', K[2], 13)) +
        op(p(3), ln(262, 86, 301, 86, K[1], 4) + tt(281, 78, '3 cm', K[1], 14) + ln(100, 144, 165, 144, K[1], 4) + tt(134, 140, '5 cm', K[1], 14)),
      s: [
        ['', 'Un cône a une hauteur de 10 cm et un rayon de <1:5 cm>.'],
        ['', 'Un <4:plan> parallèle à la base coupe le cône à 6 cm du sommet.'],
        ['', "La surface obtenue est la <2:section>. C'est un <2:disque>, plus petit que la base."],
        ['{6|10} × [r:5:1] = [z:3 cm:1]', 'La section est une <2:réduction> de la base. On multiplie le rayon par le coefficient 0,6.']
      ]
    }),
    im: [
      118,
      () =>
        `<path d="M40 58 L240 24 Q262 58 240 92 Z" fill="#FFC078" stroke="${K[2]}" stroke-width="3"/>` +
        PTSn(3, (k?: any) => ln(90 + k * 48, [49, 41, 33][k], 90 + k * 48, [67, 75, 83][k], K[4], 3, '5 4')).join('') +
        tt(290, 54, 'où', K[0], 15) +
        tt(290, 72, 'couper ?', K[0], 15)
    ],
    act: {
      t: 'Couper une carotte',
      s: "Une carotte a la forme d'un cône de 10 cm de long. Son grand bout a un rayon de 5 cm sur le dessin agrandi. On coupe une rondelle bien droite, parallèle au grand bout.",
      q: 'Toutes les rondelles auront-elles le même rayon ?',
      av: ["Non, cela dépend de l'endroit où l'on coupe", 'Oui, toujours 5 cm', 'Non, ce ne seront pas des disques'],
      m: {
        c: "Couper à l'endroit où la rondelle a un rayon de 3 cm.",
        s: [['Distance à la pointe', 0, 10, 1, 9, 'cm']],
        h: 168,
        d: (v?: any) =>
          cone(v) +
          `<circle cx="262" cy="80" r="${(6.5 * v).toFixed(1)}" fill="#FFD8A8" stroke="${K[2]}" stroke-width="3"/>`.replace('r="0.0"', 'r="2"') +
          tt(262, 164, 'la rondelle à plat', K[2], 13),
        b: (v?: any) => `À <1:${v} cm> de la pointe : rayon <2:${nf(v / 2)} cm>`,
        ok: (v?: any) => v === 6,
        non: "Le rayon n'est pas de 3 cm.",
        oui: 'À 6 cm de la pointe, le rayon est 3 cm. La rondelle est une réduction du grand bout.'
      },
      e: [
        st('Au milieu, à [[5]] cm de la pointe, le rayon est § cm', 'Quel est le rayon de la rondelle ?', 2.5, 'La moitié de 5 cm', 5),
        st('À 8 cm de la pointe : {[[8]]|10} × 5 = § cm', 'Quel est le rayon de la rondelle ?', 4, '0,8 × 5', 8),
        st("La rondelle a toujours la forme d'un §", 'Quelle est la forme de la section ?', ['disque', 'rectangle'], 'Regarder la rondelle à plat.', 8),
        st(
          'Avec une boîte de conserve de rayon 5 cm, la coupe à mi-hauteur a un rayon de § cm',
          'Un cylindre a la même largeur partout. Quel est le rayon ?',
          5,
          'Le rayon ne change pas dans un cylindre.'
        )
      ],
      c: "La section d'un solide par un plan est une figure plane. Pour un cône coupé parallèlement à sa base, c'est un disque réduit."
    },
    ap: {
      o: [
        'Distance à la pointe (cm)',
        'Rayon de la rondelle (cm)',
        [2, 4, 8, 10],
        (v?: any) => v / 2,
        'Comment le rayon varie-t-il ?',
        ['Il est proportionnel à la distance', 'Il est toujours le même', 'Il diminue quand la distance augmente']
      ],
      k: "La section d'un cône parallèle à sa base est {{un disque plus petit}}. C'est {{une réduction de la base}}.",
      t: [
        'Une pyramide a une base carrée de côté 12 cm. On la coupe à mi-hauteur, parallèlement à la base. Quel est le côté du carré obtenu, en cm ?',
        6,
        'La moitié de 12'
      ]
    }
  });
  /* équation de la tangente */
  const rE: any = (o: any = {}) => rep_({ x0: -1, x1: 4, y0: -2, y1: 7, ux: 48, uy: 17, l: 60, h: 20, ...o }),
    sq: any = (x?: any) => x * x,
    dte: any = (r?: any, m?: any, p?: any, x0?: any, x1?: any, c?: any, q: any = 1) => {
      let a: any = x0,
        b: any = x1;
      if (m > 0) {
        a = Math.max(a, (-2 - p) / m);
        b = Math.min(b, (7 - p) / m);
      }
      return seg(r.X(a), r.Y(m * a + p), r.X(b), r.Y(m * b + p), q, c, 4);
    };
  VIS('l_eqtan', {
    sc: () => {
      const r: any = rE({ uy: 16 });
      return [
        184,
        r.g +
          trace(cf(r, sq, -1, 2.64), 1, K[1], 4) +
          dte(r, 2, -1, -1, 4, K[2]) +
          pt(r, 1, 1, 3, 'A', 12, 12) +
          ci(r.X(0), r.Y(-1), 6, K[4]) +
          tt(r.X(3.3), r.Y(2.4), 'pente : m = 2', K[2], 13) +
          tt(r.X(0.75), r.Y(-1.6), 'p = −1', K[4], 14)
      ];
    },
    fi: () => {
      const r: any = rE({ uy: 16 });
      return {
        h: 180,
        d: (p?: any) =>
          r.g +
          trace(cf(r, sq, -1, 2.64), 1, K[1], 4) +
          ci(r.X(1), r.Y(1), 8 * p(0), K[3]) +
          (p(1)
            ? dte(r, 2, -1, -1, 4, K[2], p(1)) + op(p(1), ln(r.X(1), r.Y(1), r.X(2), r.Y(1), K[5], 2.5) + ln(r.X(2), r.Y(1), r.X(2), r.Y(3), K[2], 5))
            : '') +
          ci(r.X(0), r.Y(-1), 8 * p(2), K[4]) +
          (p(0) ? ci(r.X(1), r.Y(1), 6, K[3]) : ''),
        s: [
          ['_f(_x) = _x² et _f(1) = [y:1:3]', 'Le <3:point de contact> est A(1 ; 1).'],
          ['_f′(_x) = 2_x, donc m = _f′(1) = [m:2:2]', 'Le nombre dérivé donne le <2:coefficient directeur> : on monte de 2 quand on avance de 1.'],
          ['p = [y:1:3] − [m:2:2] × 1 = [p:−1:4]', "On calcule l'<4:ordonnée à l'origine> avec les coordonnées de A."],
          ['_y = [m:2:2]_x − [p:1:4]', "On obtient l'équation réduite de la tangente."]
        ]
      };
    },
    im: [
      104,
      () =>
        trace(
          PTSn(41, (k?: any) => {
            const x: any = k * 3.4;
            return [30 + x, 92 - (x * x) / 330];
          }),
          1,
          K[1],
          6
        ) +
        ln(166, 36, 256, -4 + 14, K[2], 7) +
        ln(20, 95, 320, 95, INK, 3) +
        ln(166, 40, 166, 94, K[5], 2, '5 4') +
        tt(250, 58, 'planche droite', K[2], 14) +
        tt(82, 60, 'tremplin', K[1], 14)
    ],
    act: {
      t: 'Prolonger un tremplin',
      s: 'Un tremplin a la forme de la courbe _y = _x². Au point A(1 ; 1), on fixe une planche droite. Pour que le passage soit bien lisse, la planche doit suivre la tangente à la courbe.',
      q: "Si l'on connaît le point A, connaît-on toute la droite qui porte la planche ?",
      av: ['Non, il manque sa pente', 'Oui, un point suffit', 'Non, il manque la longueur de la planche'],
      m: {
        c: "Régler la pente de la planche pour qu'elle touche la courbe sans la traverser.",
        s: [['Pente m', 0, 4, 0.5, 4]],
        h: 194,
        d: (v?: any) => {
          const r: any = rE();
          return (
            r.g +
            trace(cf(r, sq, -1, 2.64), 1, K[1], 4) +
            dte(r, v, 1 - v, -1, 4, K[2]) +
            ci(r.X(1), r.Y(1), 7, K[3]) +
            ci(r.X(0), r.Y(Math.max(-2, 1 - v)), 5, 1 - v < -2 ? 'none' : K[4])
          );
        },
        b: (v?: any) =>
          `Droite : _y = ${v === 1 ? '_x' : v ? `<2:${nf(v)}>_x` : ''}${v === 1 ? '' : `${v ? (1 - v < 0 ? ' − ' : ' + ') : ''}<4:${nf(Math.abs(1 - v))}>`}`,
        ok: (v?: any) => v === 2,
        non: 'La planche traverse la courbe au point A.',
        oui: "La droite touche la courbe au point A sans la traverser. C'est la tangente, de pente 2."
      },
      e: [
        st('_f′(_x) = 2_x, donc _f′([[1]]) = §', 'Quel est le nombre dérivé en 1 ?', 2, 'Remplacer _x par 1.', 2),
        st(
          'La pente trouvée avec le curseur est égale §',
          'À quoi la pente correspond-elle ?',
          ['au nombre dérivé', "à l'image de 1"],
          'Comparer avec le calcul précédent.',
          2
        ),
        st('La droite passe par A : [[1]] = 2 × [[1]] + p, donc p = §', "Quelle est l'ordonnée à l'origine ?", -1, '1 − 2', 2),
        st('_y = 2_x − 1. Pour _x = [[3]], la hauteur est § m', 'Quelle est la hauteur de la planche ?', 5, 'Remplacer _x par 3.', 2)
      ],
      c: "La tangente est une droite. Le nombre dérivé donne son coefficient directeur, et le point de contact permet de calculer son ordonnée à l'origine."
    },
    ap: {
      o: [
        'Pente de la planche',
        "Ordonnée à l'origine de la droite",
        [0, 1, 2, 3],
        (v?: any) => 1 - v || 0,
        'Quel point est commun à toutes ces droites ?',
        ['A(1 ; 1)', "L'origine (0 ; 0)", 'Aucun']
      ],
      k: "La tangente a pour coefficient directeur {{le nombre dérivé}}. On trouve son ordonnée à l'origine avec {{le point de contact}}.",
      t: ["_f(2) = 5 et _f′(2) = 3. L'équation de la tangente au point d'abscisse 2 est _y = 3_x + p. Combien vaut p ?", -1, '5 − 3 × 2']
    }
  });
})();
