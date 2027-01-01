/* Contenu migré depuis Maths en série (suites.js, suites2.js, suites_ex.js, film7.js) par scripts/migrer-sources.mjs. */
/* eslint-disable */
import {
  R,
  alea,
  nf,
  rnd,
  X,
  N,
  C,
  Y,
  Z as Z0,
  D,
  H,
  ACT_,
  SIT,
  EXO,
  AN,
  br,
  tk,
  FR,
  T,
  VIO,
  fg,
  ln,
  repere as repere0,
  SEQ,
  SEQX,
  F,
  NIV,
  SITU,
  fmtMi,
  pick,
  shuffle,
  FILMS,
  order
} from '../runtime';
import { dixSeances, seg, arc, op, lisse, mix, rep_, rc, ci, tt, fle, K, CL, arc2 } from '../maths/film';
import { INK } from '../maths/figures';
const repere = repere0 as any,
  Z = Z0 as any;
export function chargerSuites(): void {
  const pas = (g?: any, ...l: any[]) => l.map((z?: any) => `${g} = ${z}`).join('<br>');
  const serieV = (id?: any, t?: any, ac?: any, n1?: any, n2?: any, n3?: any, mi?: any) => {
    const L_: any[] = [...n1, ...n2, ...n3];
    SEQX[id] = { t, ac, ai: L_.map((z?: any) => z[0]), mi: fmtMi(mi) };
    F[id] = L_.map((z?: any) => () => z[1]().q);
    NIV[id] = [...n1.map(() => 1), ...n2.map(() => 2), ...n3.map(() => 3)];
  };
  const ux = (x?: any, y?: any, i?: any, c: any = K[0], z: any = 15, u: any = '_u') => tt(x, y, u, c, z) + tt(x + z * 0.62, y + 4, i, c, z * 0.68);
  const xI = '<tspan font-family="STIX Two Text,Times New Roman,serif" font-style="italic" font-size="15">x</tspan>',
    yI = xI.replace('>x<', '>y<');
  const nI = '<tspan font-family="STIX Two Text,Times New Roman,serif" font-style="italic" font-size="15">n</tspan>',
    uI =
      '<tspan font-family="STIX Two Text,Times New Roman,serif" font-style="italic" font-size="15">u<tspan dy="3" font-size="10">n</tspan></tspan>';
  const nuage = (o?: any) => repere({ xn: nI, yn: uI, ...o });
  const repere_ = (o?: any) => repere({ xn: xI, yn: yI, ...o });
  const toles = (L?: any) =>
    fg(
      128,
      L.map((k?: any, j?: any) => {
        const x = 14 + j * 109,
          y = 8,
          c = 94,
          p = k ? Math.min(20, 58 / k) : 0;
        let s = rc(x, y, c, c, '#E5E9EC', 1, 5, '#4B5563');
        [
          [11, 11],
          [c - 11, 11],
          [11, c - 11],
          [c - 11, c - 11]
        ].forEach(([a, b]: any) => {
          s += ci(x + a, y + b, 4.5, '#4B5563');
        });
        for (let a = 0; a < k; a++)
          for (let b = 0; b < k; b++) s += ci(x + c / 2 + (b - (k - 1) / 2) * p, y + c / 2 + (a - (k - 1) / 2) * p, Math.min(6, p * 0.33), K[2]);
        return s + tt(x + c / 2, y + c + 18, 'Modèle ' + k, K[0], 14);
      }).join(''),
      'Tôles perforées des modèles ' + L.join(', ')
    );
  const legTole =
    '<div class="legf"><span><i style="background:#E8590C"></i>trou de la perforation</span><span><i style="background:#4B5563"></i>trou de fixation</span></div>';
  const rangs = (u?: any, hi: any = -1, m: any = '') =>
    fg(
      m ? 128 : 104,
      tt(34, 34, 'rang _n', K[2], 14) +
        tt(34, 79, 'terme', K[1], 14) +
        u
          .map((v?: any, k?: any) => {
            const x = 100 + k * 62,
              z = k === hi;
            return (
              rc(x - 25, 14, 50, 30, CL[2], 1, 7, K[2]) +
              tt(x, 35, k + 1, K[2], 17) +
              fle(x, 45, x, 58, 1, K[5], 2) +
              rc(x - 25, 60, 50, 30, z ? K[1] : CL[1], 1, 7, K[1]) +
              tt(x, 81, v, z ? '#fff' : K[1], 17)
            );
          })
          .join('') +
        (m ? tt(100 + hi * 62, 116, m, K[1], 15) : ''),
      "Rang et valeur des termes d'une suite"
    );
  const saut = (u?: any, r?: any, c: any = 2) =>
    fg(
      100,
      u
        .map((v?: any, k?: any) => {
          const x = 42 + k * 85;
          return (
            rc(x - 26, 40, 52, 32, CL[1], 1, 8, K[1]) +
            tt(x, 62, v, K[1], 17) +
            ux(x - 3, 90, k + 1) +
            (k ? arc(x - 80, x - 5, 38, 16, 1, K[c], (r < 0 ? '− ' : '+ ') + nf(Math.abs(r)), 14) : '')
          );
        })
        .join(''),
      'On ajoute toujours le même nombre'
    );
  const inscrits = () => {
    const y = (v?: any) => 150 - v * 1.35;
    return fg(
      178,
      ln(30, 150, 326, 150, INK, 2) +
        [0, 1, 2, 3]
          .map((k?: any) => {
            const x = 46 + k * 72;
            let s = rc(x, y(40), 46, 54, K[1], 1, 3) + (k ? '' : tt(x + 23, 128, '40', '#fff', 16));
            for (let j = 1; j <= k; j++)
              s +=
                rc(x, y(40 + 15 * j), 46, 20.2, j === k ? K[2] : '#FFC9A3', 1, 3) +
                (j === k ? tt(x + 23, y(40 + 15 * j) + 15, '+ 15', '#fff', 13) : '');
            return s + tt(x + 23, 168, 'sem. ' + (k + 1), K[0], 13);
          })
          .join(''),
      'Inscrits à la carte de fidélité, semaine après semaine'
    );
  };
  const arcs = (n?: any, lab?: any) => {
    const w = 300 / (n - 1),
      X = (k?: any) => 20 + k * w;
    return fg(
      92,
      ln(12, 58, 328, 58, '#C9C6EA', 3) +
        Array.from(
          { length: n },
          (_?: any, k?: any) =>
            (k ? arc(X(k - 1) + 3, X(k) - 3, 50, 13, 1, K[2], '', 13) : '') + ci(X(k), 58, 6, k === 0 ? K[1] : k === n - 1 ? K[3] : K[5])
        ).join('') +
        ux(X(0) - 1, 82, 1, K[1]) +
        ux(X(n - 1) - 4, 82, lab || n, K[3]),
      `De u1 à u${n}, on ajoute la raison ${n - 1} fois`
    );
  };
  const arcsN = () =>
    fg(
      100,
      ln(12, 60, 328, 60, '#C9C6EA', 3) +
        [20, 82, 144]
          .map(
            (x?: any, k?: any) =>
              (k ? arc(x - 59, x - 3, 52, 15, 1, K[2], '+ _r', 13) : '') + ci(x, 60, 6, k ? K[5] : K[1]) + ux(x - 3, 84, k + 1, k ? K[0] : K[1])
          )
          .join('') +
        tt(205, 64, '…', K[5], 24) +
        arc(262, 317, 52, 15, 1, K[2], '+ _r', 13) +
        ci(259, 60, 6, K[5]) +
        ci(320, 60, 6, K[3]) +
        tt(250, 84, '_u', K[0], 15) +
        tt(268, 88, '_n − 1', K[0], 10) +
        ux(314, 84, '_n', K[3]) +
        tt(170, 14, 'la raison est ajoutée _n − 1 fois', K[2], 14),
      'De u1 à un, la raison est ajoutée n − 1 fois'
    );
  const mini = (x?: any, L?: any, c?: any, t?: any, t2?: any) =>
    ln(x + 8, 92, x + 96, 92, K[5], 2) +
    ln(x + 8, 92, x + 8, 14, K[5], 2) +
    L.map((v?: any, k?: any) => ci(x + 20 + k * 17, 88 - v * 14, 4.6, c)).join('') +
    tt(x + 52, 112, t, c, 13) +
    (t2 ? tt(x + 52, 129, t2, K[0], 13) : '');
  const sens3 = () =>
    fg(
      120,
      mini(2, [0.6, 1.2, 2.1, 3.3, 4.8], K[3], 'croissante') +
        mini(116, [4.8, 4.1, 3, 1.6, 0.5], K[4], 'décroissante') +
        mini(230, [2, 4, 1.2, 3.2, 2.4], K[5], "ni l'un ni l'autre"),
      'Suite croissante, suite décroissante, suite ni croissante ni décroissante'
    );
  const sensR = () =>
    fg(
      136,
      mini(2, [0.6, 1.6, 2.6, 3.6, 4.6], K[3], 'croissante', '_r &gt; 0') +
        mini(116, [4.6, 3.6, 2.6, 1.6, 0.6], K[4], 'décroissante', '_r &lt; 0') +
        mini(230, [2.6, 2.6, 2.6, 2.6, 2.6], K[1], 'constante', '_r = 0'),
      'Sens de variation selon le signe de la raison'
    );
  const courbeTole = () =>
    repere({
      x0: 0,
      x1: 5,
      y0: 0,
      y1: 22,
      sy: 2,
      u: 22,
      xn: nI,
      yn: uI,
      pts: [
        [1, 5, ''],
        [2, 8, ''],
        [3, 13, ''],
        [4, 20, '']
      ],
      lines: [{ p: Array.from({ length: 34 }, (_?: any, k?: any) => [1 + k * 0.1, (1 + k * 0.1) ** 2 + 4]).filter((p?: any) => p[1] <= 22), c: VIO }]
    }).html;
  const nuageTole = () =>
    nuage({
      x0: 0,
      x1: 5,
      y0: 0,
      y1: 22,
      sy: 2,
      u: 22,
      pts: [
        [1, 5, ''],
        [2, 8, ''],
        [3, 13, ''],
        [4, 20, '']
      ],
      lines: [
        {
          p: [
            [3, 0],
            [3, 13],
            [0, 13]
          ],
          c: '#0B8F6B'
        }
      ]
    }).html;
  const droiteIns = () =>
    nuage({
      x0: 0,
      x1: 6,
      y0: 0,
      y1: 100,
      sy: 10,
      u: 24,
      pts: [
        [1, 40, ''],
        [2, 55, ''],
        [3, 70, ''],
        [4, 85, '']
      ],
      lines: [
        {
          p: [
            [0, 25],
            [5, 100]
          ],
          c: '#B9B3E8'
        },
        {
          p: [
            [2, 55],
            [3, 55],
            [3, 70]
          ],
          c: '#0B8F6B'
        }
      ]
    }).html + '<div class="legf"><span>Quand le rang augmente de 1, le terme augmente de 15.</span></div>';
  const entiers = (a?: any, x?: any) => {
    const X = (v?: any) => 60 + (v - a) * 110;
    return fg(
      84,
      ln(16, 44, 326, 44) +
        [0, 1, 2].map((k?: any) => ln(X(a + k), 37, X(a + k), 51) + tt(X(a + k), 70, a + k, k === 1 ? K[3] : K[0], k === 1 ? 19 : 15)).join('') +
        ci(X(x), 44, 6, K[2]) +
        tt(X(x), 28, '≈ ' + nf(x), K[2], 14) +
        arc(X(x) + 6, X(a + 1) - 2, 40, 9, 1, K[3]) +
        tt(X(a + 1) + 40, 20, 'premier entier après', K[3], 13),
      'On prend le premier entier après la solution'
    );
  };
  const tribune = (p: any = 0) => {
    let s = '';
    for (let k = 0; k < 10; k++) {
      const n = 24 + 3 * k,
        w = n * 4.6,
        y = 150 - k * 15,
        c = p ? K[[1, 2, 3, 4, 0][Math.min(k, 9 - k)]] : K[1];
      s += rc(150 - w / 2, y, w, 13, c, p ? 0.85 : 0.25 + 0.06 * k, 2, '#fff');
      if (!k || k === 9 || p) s += tt(278, y + 11, n, p ? c : K[0], 13) + (p ? '' : '');
      if (!k || k === 9) s += tt(318, y + 11, 'n° ' + (k + 1), K[5], 12);
    }
    return fg(170, s, 'Tribune de 10 rangées : 24 sièges en bas, 51 sièges en haut');
  };
  const tribune0 = () => {
    let s = '';
    for (let k = 0; k < 10; k++) {
      const n = 24 + 3 * k,
        w = n * 4.6,
        y = 150 - k * 15;
      s += rc(150 - w / 2, y, w, 13, K[1], 0.35 + 0.05 * k, 2, '#fff');
      if (k < 3) s += tt(278, y + 11, n, K[0], 13);
      if (k < 3 || k === 9) s += tt(318, y + 11, 'n° ' + (k + 1), K[5], 12);
    }
    return fg(170, s + tt(278, 26, '?', K[2], 16), 'Tribune de 10 rangées : 24 sièges dans la première, 3 de plus à chaque rangée');
  };
  const deuxDroites = () => {
    const o: any = { x0: 0, x1: 5, y0: 0, y1: 5, u: 17 },
      a = repere_({
        ...o,
        lines: [
          {
            p: [
              [0, 1],
              [4, 5]
            ],
            c: K[3]
          }
        ]
      }).html,
      b = repere_({
        ...o,
        lines: [
          {
            p: [
              [0, 5],
              [5, 0]
            ],
            c: K[4]
          }
        ]
      }).html;
    return `<div class="fig2"><div>${a}<b style="color:${K[3]}">${T('_a &gt; 0 : croissante')}</b></div><div>${b}<b style="color:${K[4]}">${T('_a &lt; 0 : décroissante')}</b></div></div>`;
  };

  const tableau = (a?: any, b?: any, L?: any, f?: any) =>
    `<div class="tw"><table class="qt"><tr><th>${a}</th>${L.map((z?: any) => `<td>${z[0]}</td>`).join('')}</tr><tr><th>${b}</th>${L.map((z?: any) => `<td>${z[1]}</td>`).join('')}</tr></table></div>`;
  const sg = (v?: any) => (v < 0 ? `(${nf(v)})` : nf(v)),
    pm = (v?: any, t: any = '') => (v < 0 ? `− ${nf(-v)}${t}` : `+ ${nf(v)}${t}`);

  /* =================== PRÉREQUIS =================== */
  const rappels: any[] = [
    {
      t: 'Calculer dans le bon ordre',
      an: 'priorites',
      b: () => {
        const a = R(3, 9) * 10,
          n = R(5, 9),
          r = R(3, 8),
          c = R(4, 9),
          d = R(3, 6),
          e = R(10, 30);
        return [
          D('rap', 'Rappel · Les priorités de calcul', [
            'On calcule dans cet ordre : les parenthèses, les puissances, les multiplications et les divisions, puis les additions et les soustractions.',
            `Avec un nombre négatif : 20 + 4 × (−3) = 20 + ${tk(2, '(−12)')} = 20 − 12 = ${tk(3, '8')}`,
            "Le produit d'un nombre positif et d'un nombre négatif est négatif."
          ]),
          X(
            `Calculer ${e} + ${c} × (−${d}) étape par étape.`,
            (f?: any) => [`${e} + ${c} × (−${d}) = ${e} − ${f(c * d)}`, `= ${f(e - c * d)}`],
            br(`${c} × (−${d}) = −${c * d}`, `${e} − ${c * d} = ${nf(e - c * d)}`),
            ['Commencer par la multiplication.', `Le résultat de ${c} × (−${d}) est négatif. On soustrait donc le produit de ${c} par ${d}.`]
          ),
          X(
            `Calculer ${a} + (${n} − 1) × ${r} étape par étape.`,
            (f?: any) => [`${a} + (${n} − 1) × ${r} = ${a} + ${f(n - 1)} × ${r}`, `= ${a} + ${f((n - 1) * r)}`, `= ${f(a + (n - 1) * r)}`],
            br(`${n} − 1 = ${n - 1}`, `${n - 1} × ${r} = ${(n - 1) * r}`, `${a} + ${(n - 1) * r} = ${a + (n - 1) * r}`),
            ['Commencer par la parenthèse, puis faire la multiplication.', `Multiplier par ${r} le résultat de la parenthèse, puis ajouter ${a}.`]
          )
        ];
      }
    },
    {
      t: "Calculer l'image d'un nombre",
      an: 'n_fonction',
      b: () => {
        const a = R(2, 6),
          b = R(3, 12),
          k = R(3, 8),
          c = R(1, 9),
          m = R(3, 7),
          z = R(2, 3);
        return [
          D('rap', "Rappel · L'image d'un nombre", [
            "Pour calculer l'image d'un nombre par une fonction _f, on remplace _x par ce nombre dans _f(_x).",
            `Avec _f(_x) = 3_x − 2 : _f(${tk(1, '4')}) = 3 × ${tk(1, '4')} − 2 = 12 − 2 = ${tk(3, '10')}`,
            `Avec _g(_x) = _x^{2} + 1 : _g(${tk(1, '5')}) = ${tk(1, '5')}^{2} + 1 = 25 + 1 = ${tk(3, '26')}`
          ]),
          X(
            `On considère la fonction _f définie par _f(_x) = ${a}_x + ${b}. Calculer _f(${k}).`,
            (f?: any) => [`_f(${k}) = ${a} × ${f(k)} + ${b}`, `= ${f(a * k)} + ${b}`, `= ${f(a * k + b)}`],
            pas(`_f(${k})`, `${a} × ${k} + ${b}`, `${a * k} + ${b}`, a * k + b),
            [`Remplacer _x par ${k}.`, `${a}_x signifie ${a} × _x. Faire d'abord cette multiplication.`]
          ),
          X(
            `On considère la fonction _g définie par _g(_x) = ${z}_x^{2} + ${c}. Calculer _g(${m}).`,
            (f?: any) => [`_g(${m}) = ${z} × ${f(m)}^{2} + ${c}`, `= ${z} × ${f(m * m)} + ${c}`, `= ${f(z * m * m + c)}`],
            pas(`_g(${m})`, `${z} × ${m}^{2} + ${c}`, `${z} × ${m * m} + ${c}`, `${z * m * m} + ${c}`, z * m * m + c),
            [
              `Remplacer _x par ${m}, puis calculer le carré en premier.`,
              `Le carré de ${m} est ${m} × ${m}. On multiplie ensuite par ${z}, puis on ajoute ${c}.`
            ]
          )
        ];
      }
    },
    {
      t: 'Reconnaître une fonction affine',
      an: 'fct_sens',
      b: () => {
        const a = R(2, 9),
          b = R(3, 15),
          c = R(2, 7),
          d = R(2, 12);
        return [
          D(
            'rap',
            'Rappel · La fonction affine',
            [
              "Une fonction affine s'écrit _f(_x) = _a_x + _b.",
              'Sa représentation graphique est une droite. Le nombre _a est le coefficient directeur de cette droite.',
              'Si _a est positif, la fonction est croissante. Si _a est négatif, la fonction est décroissante.'
            ],
            { f: deuxDroites }
          ),
          X(
            `On considère la fonction _f définie par _f(_x) = −${a}_x + ${b}. Compléter.`,
            (f?: any) => [
              `_a = ${f(-a)} et _b = ${f(b)}`,
              `Le nombre _a est ${f.s('négatif', ['positif', 'négatif'], 1)}.`,
              `La fonction _f est ${f.s('décroissante', ['croissante', 'décroissante'], 1)}.`
            ],
            br(`On compare avec _a_x + _b : _a = −${a} et _b = ${b}.`, `_a est négatif, donc la fonction est décroissante.`),
            ['Le nombre _a est placé devant _x, avec son signe.', 'Le signe « − » placé devant _x fait partie du nombre _a.']
          ),
          X(
            `On considère la fonction _g définie par _g(_x) = ${c}_x − ${d}. Compléter.`,
            (f?: any) => [`_a = ${f(c)} et _b = ${f(-d)}`, `La fonction _g est ${f.s('croissante', ['croissante', 'décroissante'], 1)}.`],
            br(`_g(_x) = ${c}_x + (−${d}), donc _a = ${c} et _b = −${d}.`, '_a est positif, donc la fonction est croissante.'),
            ['Soustraire un nombre revient à ajouter un nombre négatif.', '_a est le nombre placé devant _x. Son signe donne le sens de variation.']
          )
        ];
      }
    },
    {
      t: 'Résoudre une équation',
      an: 'equations',
      b: () => {
        const a = R(3, 8),
          x = R(4, 12),
          b = R(2, 20),
          c = pick([4, 5, 8]),
          y = R(3, 9) + pick([0.5, 0.25]),
          d = R(3, 15),
          y2 = c === 5 ? Math.floor(y) + 0.4 : y;
        return [
          D('rap', 'Rappel · Résoudre une équation', [
            'On isole _x en faisant la même opération dans les deux membres.',
            br('4_x + 6 = 50', `4_x = 50 ${tk(2, '− 6')} = 44`, `_x = {44|${tk(2, '4')}} = ${tk(3, '11')}`)
          ]),
          X(
            `Résoudre l'équation ${a}_x − ${b} = ${a * x - b}.`,
            (f?: any) => [`${a}_x = ${a * x - b} + ${f(b)}`, `${a}_x = ${f(a * x)}`, `_x = ${f(x)}`],
            br(`${a}_x = ${nf(a * x - b)} + ${b} = ${a * x}`, `_x = {${a * x}|${a}} = ${x}`),
            [
              `Pour supprimer « − ${b} », ajouter ${b} dans les deux membres.`,
              `Quand ${a}_x est seul dans un membre, diviser les deux membres par ${a}.`
            ]
          ),
          X(
            `Résoudre l'équation ${c}_x + ${d} = ${nf(c * y2 + d)}.`,
            (f?: any) => [`${c}_x = ${f(c * y2)}`, `_x = ${f(y2)}`],
            br(`${c}_x = ${nf(c * y2 + d)} − ${d} = ${nf(c * y2)}`, `_x = {${nf(c * y2)}|${c}} = ${nf(y2)}`),
            [`Soustraire ${d} dans les deux membres.`, `Diviser ensuite par ${c}. Le résultat est un nombre décimal.`]
          )
        ];
      }
    },
    {
      t: 'Lire et placer un point',
      an: 'b_repere',
      b: () => {
        const o: any = { x0: 0, x1: 7, y0: 0, y1: 8, u: 24 },
          A: any[] = [R(1, 3), R(4, 7)],
          B: any[] = [R(4, 6), R(1, 3)],
          P_: any[] = [R(4, 6), R(4, 7)];
        return [
          D(
            'rap',
            "Rappel · Les coordonnées d'un point",
            [
              'Un point est repéré par deux nombres : son abscisse, puis son ordonnée.',
              `Le point E(${tk(1, '3')} ; ${tk(2, '5')}) a pour abscisse ${tk(1, '3')}, lue sur l'axe horizontal, et pour ordonnée ${tk(2, '5')}, lue sur l'axe vertical.`
            ],
            {
              f: () =>
                repere_({
                  x0: 0,
                  x1: 6,
                  y0: 0,
                  y1: 6,
                  u: 24,
                  pts: [[3, 5, 'E']],
                  lines: [
                    {
                      p: [
                        [3, 0],
                        [3, 5]
                      ],
                      c: '#1C7ED6'
                    },
                    {
                      p: [
                        [3, 5],
                        [0, 5]
                      ],
                      c: '#E8590C'
                    }
                  ]
                }).html
            }
          ),
          X(
            'Lire les coordonnées des points A et B.',
            (f?: any) => [`A(${f(A[0])} ; ${f(A[1])})`, `B(${f(B[0])} ; ${f(B[1])})`],
            `A(${A[0]} ; ${A[1]}) et B(${B[0]} ; ${B[1]})`,
            ["Descendre du point vers l'axe horizontal pour lire l'abscisse.", "Aller ensuite du point vers l'axe vertical pour lire l'ordonnée."],
            {
              fig: repere_({
                ...o,
                pts: [
                  [...A, 'A'],
                  [...B, 'B']
                ]
              }).html
            }
          ),
          Z(`Placer le point C(${P_[0]} ; ${P_[1]}).`, repere_({ ...o }), P_, `Le point C a pour abscisse ${P_[0]} et pour ordonnée ${P_[1]}.`, [
            `Avancer de ${P_[0]} carreaux sur l'axe horizontal.`,
            `Monter ensuite de ${P_[1]} carreaux.`
          ])
        ];
      }
    }
  ];

  /* contrôle : deux questions par rappel, tirées parmi plusieurs formes ; chaque question vaut 2 points */
  const controle: any[] = [
    [
      () => {
        const a = R(10, 40),
          b = R(3, 9),
          c = R(2, 7);
        return N(`Calculer ${a} + ${b} × (−${c}).`, a - b * c, `${a} + ${b} × (−${c}) = ${a} − ${b * c} = ${nf(a - b * c)}`);
      },
      () => {
        const a = R(2, 12) * 5,
          n = R(6, 20),
          r = R(2, 9);
        return N(`Calculer ${a} + (${n} − 1) × ${r}.`, a + (n - 1) * r, `${a} + ${n - 1} × ${r} = ${a} + ${(n - 1) * r} = ${a + (n - 1) * r}`);
      },
      () => {
        const a = R(80, 150),
          n = R(6, 12),
          r = R(3, 8);
        return N(`Calculer ${a} − (${n} − 1) × ${r}.`, a - (n - 1) * r, `${a} − ${n - 1} × ${r} = ${a} − ${(n - 1) * r} = ${nf(a - (n - 1) * r)}`);
      },
      () => {
        const a = R(2, 5),
          n = R(3, 6),
          b = R(3, 20);
        return N(`Calculer ${a} × ${n}^{2} + ${b}.`, a * n * n + b, `${a} × ${n * n} + ${b} = ${a * n * n} + ${b} = ${a * n * n + b}`);
      },
      () => {
        const a = R(12, 30),
          b = R(3, 11);
        return N(`Calculer −${a} + ${b}.`, b - a, `−${a} + ${b} = −${a - b}`);
      }
    ],
    [
      () => {
        const a = R(3, 9),
          b = R(2, 15),
          k = R(4, 12);
        return N(
          `On considère la fonction _f définie par _f(_x) = ${a}_x − ${b}. Calculer _f(${k}).`,
          a * k - b,
          pas(`_f(${k})`, `${a} × ${k} − ${b}`, `${a * k} − ${b}`, a * k - b)
        );
      },
      () => {
        const c = R(2, 20),
          k = R(4, 9);
        return N(
          `On considère la fonction _g définie par _g(_x) = _x^{2} + ${c}. Calculer _g(${k}).`,
          k * k + c,
          pas(`_g(${k})`, `${k}^{2} + ${c}`, `${k * k} + ${c}`, k * k + c)
        );
      },
      () => {
        const a = R(2, 6),
          b = R(30, 60),
          k = R(3, 8);
        return N(
          `On considère la fonction _h définie par _h(_x) = −${a}_x + ${b}. Quelle est l'image de ${k} ?`,
          b - a * k,
          pas(`_h(${k})`, `−${a} × ${k} + ${b}`, `−${a * k} + ${b}`, b - a * k)
        );
      },
      () => {
        const a = R(2, 5),
          b = R(1, 9),
          L = shuffle([1, 2, 3, 4, 5]).slice(0, 2).sort();
        return X(
          `On considère la fonction _f définie par _f(_x) = ${a}_x + ${b}. Compléter le tableau de valeurs.`,
          (f?: any) => [
            tableau(
              '_x',
              '_f(_x)',
              L.map((x?: any) => [x, f(a * x + b)])
            )
          ],
          L.map((x?: any) => `_f(${x}) = ${a} × ${x} + ${b} = ${a * x + b}`).join('<br>')
        );
      }
    ],
    [
      () => {
        const a = R(2, 9) * pick([1, -1]),
          b = R(2, 15) * pick([1, -1]);
        return X(
          `La fonction _f définie par _f(_x) = ${nf(a)}_x ${pm(b)} est affine. Donner la valeur de _a et celle de _b.`,
          (f?: any) => [`_a = ${f(a)} et _b = ${f(b)}`],
          `_f(_x) = _a_x + _b avec _a = ${nf(a)} et _b = ${nf(b)}.`
        );
      },
      () => {
        const a = R(2, 9),
          b = R(5, 40),
          s = pick([1, -1]);
        return C(
          `La fonction _f définie par _f(_x) = ${nf(s * a)}_x + ${b} est-elle croissante ou décroissante ?`,
          s > 0 ? 'Croissante' : 'Décroissante',
          [s > 0 ? 'Décroissante' : 'Croissante', 'Constante'],
          `Le coefficient directeur ${nf(s * a)} est ${s > 0 ? 'positif, donc la fonction est croissante' : 'négatif, donc la fonction est décroissante'}.`
        );
      },
      () => {
        const a = R(2, 9),
          b = R(2, 9),
          c = R(2, 6);
        return C(
          'Laquelle de ces fonctions est une fonction affine ?',
          `_f(_x) = ${a}_x − ${b}`,
          [`_f(_x) = ${c}_x^{2} + ${b}`, `_f(_x) = {${a}|_x} + ${c}`],
          `Une fonction affine s'écrit _a_x + _b. Ici, _a = ${a} et _b = −${b}.`
        );
      },
      () => {
        const a = R(2, 8),
          b = R(1, 9);
        return N(
          `On considère la fonction _f définie par _f(_x) = −${a}_x + ${b}. Quel est le coefficient directeur de la droite qui la représente ?`,
          -a,
          `Le coefficient directeur est le nombre placé devant _x : −${a}.`
        );
      }
    ],
    [
      () => {
        const a = R(3, 9),
          x = R(3, 12),
          b = R(2, 25);
        return N(
          `Résoudre l'équation ${a}_x + ${b} = ${a * x + b}.`,
          x,
          br(`${a}_x = ${a * x + b} − ${b} = ${a * x}`, `_x = {${a * x}|${a}} = ${x}`),
          [],
          { pre: T('_x =') }
        );
      },
      () => {
        const a = R(3, 9),
          x = R(5, 12),
          b = R(2, 14);
        return N(
          `Résoudre l'équation ${a}_x − ${b} = ${a * x - b}.`,
          x,
          br(`${a}_x = ${a * x - b} + ${b} = ${a * x}`, `_x = {${a * x}|${a}} = ${x}`),
          [],
          { pre: T('_x =') }
        );
      },
      () => {
        const a = pick([4, 8, 12, 20]),
          x = R(2, 9) + 0.5;
        return N(`Résoudre l'équation ${a}_x = ${nf(a * x)}.`, x, `_x = {${nf(a * x)}|${a}} = ${nf(x)}`, [], { pre: T('_x =') });
      },
      () => {
        const a = R(3, 7),
          x = R(4, 9),
          b = R(10, 40);
        return N(
          `Un abonnement coûte ${b} € à l'inscription, puis ${a} € par séance. Une personne a payé ${a * x + b} €. Combien de séances a-t-elle faites ?`,
          x,
          br(`${a}_x + ${b} = ${a * x + b}`, `${a}_x = ${a * x}`, `_x = ${x}`),
          [],
          { unit: 'séances' }
        );
      }
    ],
    [
      () => {
        const p: any[] = [R(1, 6), R(1, 7)];
        return Z(
          `Placer le point M(${p[0]} ; ${p[1]}).`,
          repere_({ x0: 0, x1: 7, y0: 0, y1: 8, u: 24 }),
          p,
          `Le point M a pour abscisse ${p[0]} et pour ordonnée ${p[1]}.`
        );
      },
      () => {
        const p: any[] = [R(1, 6), R(1, 7)];
        if (p[0] === p[1]) p[1]++;
        return X('Lire les coordonnées du point M.', (f?: any) => [`M(${f(p[0])} ; ${f(p[1])})`], `M(${p[0]} ; ${p[1]})`, [], {
          fig: repere_({ x0: 0, x1: 7, y0: 0, y1: 8, u: 24, pts: [[...p, 'M']] }).html
        });
      },
      () => {
        const p: any[] = [R(1, 4), R(1, 6)],
          s = R(2, 4) * 5;
        return N(
          `Quelle est l'ordonnée du point M ?`,
          p[1] * s,
          `Sur l'axe vertical, 1 carreau représente ${s}. L'ordonnée du point M est ${p[1] * s}.`,
          [],
          { fig: repere_({ x0: 0, x1: 5, y0: 0, y1: 7 * s, sy: s, u: 26, ml: 40, pts: [[p[0], p[1] * s, 'M']] }).html }
        );
      },
      () => {
        const s = pick([2, 5]),
          p: any[] = [R(1, 5), R(2, 6) * s];
        return Z(
          `Placer le point M(${p[0]} ; ${p[1]}). Attention à la graduation de l'axe vertical.`,
          repere_({ x0: 0, x1: 6, y0: 0, y1: 7 * s, sy: s, u: 26, ml: 38 }),
          p,
          `1 carreau vertical représente ${s}. On monte de ${p[1] / s} carreaux pour atteindre ${p[1]}.`
        );
      }
    ]
  ];

  const signe = (f?: any, v?: any) =>
    f.s(
      v,
      ['&lt;', '&gt;'].map((z?: any) => (z === '&lt;' ? '<' : '>')),
      1
    );
  const ul = (...l: any[]) => `<ul class="pu">${l.map((z?: any) => `<li>${z}</li>`).join('')}</ul>`;

  const etape_ = (u1?: any, r?: any, n?: any) => (f?: any) => [
    `u~${n} = ${nf(u1)} + (${n} − 1) × ${sg(r)}`,
    `u~${n} = ${nf(u1)} + ${f(n - 1)} × ${sg(r)}`,
    `u~${n} = ${f(u1 + (n - 1) * r)}`
  ];
  const corr_ = (u1?: any, r?: any, n?: any) =>
    pas(`u~${n}`, `${nf(u1)} + (${n} − 1) × ${sg(r)}`, `${nf(u1)} + ${n - 1} × ${sg(r)}`, `${nf(u1)} ${pm((n - 1) * r)}`, nf(u1 + (n - 1) * r));
  const PTS2: any[] = [10, 40, 90, 160],
    DU: any[] = [15, 19, 23, 27];
  const niveaux = () =>
    fg(
      96,
      PTS2.map((v?: any, k?: any) => {
        const x = 45 + k * 83;
        return (
          rc(x - 36, 6, 72, 82, '#fff', 1, 10, K[2]) +
          tt(x, 27, 'Niveau ' + (k + 1), K[2], 14) +
          tt(x, 57, v, K[1], 23) +
          tt(x, 77, 'points', K[1], 13)
        );
      }).join(''),
      'Niveau 1 : 10 points ; niveau 2 : 40 points ; niveau 3 : 90 points ; niveau 4 : 160 points'
    );
  const JO: any[] = [20, 35, 15, 20, 45];
  const jours = () =>
    fg(
      84,
      JO.map((v?: any, k?: any) => {
        const x = 34 + k * 68;
        return (
          rc(x - 30, 6, 60, 70, '#fff', 1, 10, K[1]) + tt(x, 26, 'Jour ' + (k + 1), K[2], 13) + tt(x, 52, v, K[1], 21) + tt(x, 69, 'min', K[1], 12)
        );
      }).join(''),
      'Jour 1 : 20 minutes ; jour 2 : 35 ; jour 3 : 15 ; jour 4 : 20 ; jour 5 : 45'
    );
  const nuage2 = () =>
    nuage({
      x0: 0,
      x1: 5,
      y0: 0,
      y1: 180,
      sy: 20,
      u: 24,
      ml: 40,
      pts: PTS2.map((v?: any, k?: any) => [k + 1, v, '']),
      lines: [
        {
          p: [
            [4, 0],
            [4, 160],
            [0, 160]
          ],
          c: '#0B8F6B'
        }
      ]
    }).html;
  const courbe2 = () =>
    nuage({
      x0: 0,
      x1: 5,
      y0: 0,
      y1: 180,
      sy: 20,
      u: 24,
      ml: 40,
      xn: xI,
      yn: yI,
      pts: PTS2.map((v?: any, k?: any) => [k + 1, v, '']),
      lines: [
        { p: Array.from({ length: 33 }, (_?: any, k?: any) => [1 + k * 0.1, 10 * (1 + k * 0.1) ** 2]).filter((p?: any) => p[1] <= 180), c: VIO }
      ]
    }).html;
  const seances = () =>
    fg(
      150,
      ln(16, 124, 326, 124, INK, 2) +
        DU.map((v?: any, k?: any) => {
          const x = 36 + k * 74,
            h = v * 3.6;
          return (
            rc(x, 124 - h, 48, h, k ? CL[1] : K[1], 1, 3, K[1]) +
            (k ? tt(x + 24, 124 - h / 2 + 6, '?', K[1], 18) : tt(x + 24, 124 - h / 2 + 6, '15 min', '#fff', 13)) +
            tt(x + 24, 143, 'séance ' + (k + 1), K[0], 13)
          );
        }).join(''),
      'Durée des quatre premières séances : 15 minutes, puis 4 minutes de plus à chaque séance'
    );
  const paires2 = (inc?: any) =>
    fg(
      188,
      dixSeances(() => 1, [1, 1, 1, 1, 1], inc),
      inc ? 'Les 10 séances associées deux par deux' : 'Cinq paires de séances : chaque paire dure 66 minutes'
    );

  /* ----- 1. Découvrir les suites ----- */
  const p1v2 = () => {
    const B: any[] = [];
    B.push(
      H("1. Une liste dans l'ordre"),
      SIT(
        'Une application aide à reprendre le sport. Chaque séance rapporte des points. Pour réussir un niveau, il faut obtenir le nombre de points écrit sur sa fiche.',
        { t: 'Reprendre le sport', f: niveaux }
      ),
      X(
        'Lire les fiches, puis compléter.',
        (f?: any) => [`Pour réussir le niveau 3, il faut ${f(90)} points.`, `Avec 160 points, on réussit le niveau ${f(4)}.`],
        br('Au niveau 3, on lit 90 points.', 'Le nombre 160 est écrit au niveau 4.'),
        ['Chaque fiche donne le numéro du niveau, puis le nombre de points.']
      ),
      X(
        "Écrire ces quatre nombres de points dans l'ordre, du niveau 1 au niveau 4.",
        (f?: any) => [`${f(10)} ; ${f(40)} ; ${f(90)} ; ${f(160)}`],
        '10 ; 40 ; 90 ; 160',
        ['Commencer par le niveau 1, puis avancer niveau par niveau.']
      ),
      C(
        'Une personne recopie ces nombres dans un autre ordre : 90 ; 10 ; 160 ; 40. Sans regarder les fiches, peut-on encore retrouver le nombre de points du niveau 2 ?',
        'Non, car les nombres ont changé de place',
        ['Oui, car ce sont les mêmes nombres', "Oui, c'est toujours le deuxième nombre"],
        "Le deuxième nombre est maintenant 10, alors qu'il faut 40 points pour le niveau 2. L'ordre des nombres est donc important.",
        ['Lire le deuxième nombre de la nouvelle liste. Le comparer avec la fiche du niveau 2.']
      ),
      SIT("L'application enregistre aussi la durée de sport de chaque jour, en minutes.", { t: 'Une deuxième liste', f: jours }),
      X(
        'Lire cette deuxième liste, puis compléter.',
        (f?: any) => [
          `Le troisième nombre est ${f(15)}. C'est la durée de sport du jour ${f(3)}.`,
          `Le nombre 45 est la durée du jour ${f(5)}.`,
          `Le nombre 20 est écrit deux fois : au jour 1 et au jour ${f(4)}.`
        ],
        br(
          'Le troisième nombre est 15 : la durée de sport du jour 3 est de 15 minutes.',
          'Le nombre 45 est le cinquième de la liste.',
          "Le nombre 20 est aussi la durée du jour 4. Un même nombre peut donc revenir : c'est sa place qui indique le jour."
        ),
        ['Compter les places de gauche à droite.']
      ),
      X(
        'Comparer les deux listes, puis compléter.',
        (f?: any) => [
          `Dans la liste des points, le numéro indique ${f.s('le niveau', ['le niveau', 'le jour'], 1)}.`,
          `Dans la liste des durées, le numéro indique ${f.s('le jour', ['le niveau', 'le jour'], 1)}.`,
          `Dans les deux listes, chaque nombre a ${f.s('une place précise', ['une place précise', "n'importe quelle place"], 1)}.`
        ],
        'Les deux listes ne donnent pas la même information, mais elles sont construites de la même façon : à chaque numéro correspond un nombre.',
        ['Relire ce qui est écrit en haut des fiches.']
      ),
      ACT_(
        "Bilan de l'activité",
        "Ces deux listes ont un point commun : à chaque numéro (1, 2, 3, etc.) correspond un seul nombre. En mathématiques, une liste de ce type porte un nom : c'est une *suite*."
      ),
      D(
        'def',
        'Suite numérique',
        [
          'Une *suite numérique* est une liste de nombres {{rangés dans un ordre précis}}.',
          'Chaque nombre de la liste est {{un terme}} de la suite.',
          "Le *rang* d'un terme est {{son numéro}} dans la liste : 1, 2, 3, etc. Le rang est toujours un nombre entier."
        ],
        { f: () => rangs(PTS2), lg: 'Suite des points : le terme de rang 3 est 90.' }
      ),
      ACT_(
        'Écrire plus vite',
        'La phrase « le nombre de points du niveau 2 est 40 » est longue à écrire. Pour aller plus vite, on choisit une lettre, par exemple _u, et on écrit le rang en bas, à droite de cette lettre.'
      ),
      AN('film:v_rang'),
      D(
        'nota',
        "Écrire les termes d'une suite",
        [
          'Le terme de rang _n se note {{u~n}}. On lit « _u indice _n ».',
          'Le *premier terme* est {{u~1}}, le deuxième est u~2, et ainsi de suite.',
          'La suite entière se note (u~n), avec des parenthèses.'
        ],
        { lg: 'Suite des points : u~1 = 10, u~2 = 40, u~3 = 90 et u~4 = 160.' }
      ),
      Object.assign(
        X(
          'On note (u~n) la suite des durées de sport : 20 ; 35 ; 15 ; 20 ; 45. Compléter.',
          (f?: any) => [`u~2 = ${f(35)}`, `u~3 = ${f(15)}`, `Le terme 45 a pour rang ${f(5)}.`],
          br('u~2 est le terme de rang 2 : 35.', 'u~3 est le terme de rang 3 : 15.', '45 est le cinquième nombre de la liste : u~5 = 45.'),
          ["L'indice donne la place dans la liste."]
        ),
        { ap: 1 }
      ),
      AN('film:v_indice'),
      D('att', 'Deux écritures à ne pas confondre', [
        'u~[_n + 1] est {{le terme qui suit}} u~n.',
        'u~n + 1 est la valeur de u~n, {{augmentée de 1}}.'
      ])
    );
    {
      const c = pick([
          {
            l: 'Un téléphone affiche le nombre de notifications reçues chaque jour. On note u~1 le nombre de notifications du jour 1, u~2 celui du jour 2, et ainsi de suite.',
            s: (v?: any, k?: any) => `Le téléphone a reçu ${v} notifications le jour ${k}`,
            t: (v?: any, k?: any) => `Le téléphone a reçu ${v} notifications en ${k} jours`
          },
          {
            l: 'Une personne note le nombre de pages lues chaque jour. On note u~1 le nombre de pages du jour 1, u~2 celui du jour 2, et ainsi de suite.',
            s: (v?: any, k?: any) => `Elle a lu ${v} pages le jour ${k}`,
            t: (v?: any, k?: any) => `Elle a lu ${v} pages en ${k} jours`
          },
          {
            l: 'Une association compte ses bénévoles chaque semaine. On note u~1 le nombre de bénévoles de la semaine 1, u~2 celui de la semaine 2, et ainsi de suite.',
            s: (v?: any, k?: any) => `L'association compte ${v} bénévoles la semaine ${k}`,
            t: (v?: any, k?: any) => `L'association a gagné ${v} bénévoles en ${k} semaines`
          }
        ]),
        u: any[] = [];
      while (u.length < 5) {
        const v = R(12, 60);
        if (!u.some((z?: any) => Math.abs(z - v) < 2)) u.push(v);
      }
      B.push(
        EXO(
          "Lire les termes d'une suite",
          c.l + `<div class="don">${u.map((v?: any, k?: any) => `<span class="nw">u~${k + 1} = ${v}</span>`).join(' ; ')}</div>`
        ),
        C(`Que signifie l'égalité u~3 = ${u[2]} ?`, c.s(u[2], 3), [c.s(3, u[2]), c.t(u[2], 3)], `Le rang est 3 et le terme est ${u[2]}.`, [
          'Le rang est le numéro. Le terme est le nombre obtenu pour ce numéro.'
        ]),
        X(
          'Donner la valeur de chaque expression.',
          (f?: any) => [`u~[4 + 1] = ${f(u[4])}`, `u~4 + 1 = ${f(u[3] + 1)}`],
          br(`u~[4 + 1] = u~5 = ${u[4]}`, `u~4 + 1 = ${u[3]} + 1 = ${u[3] + 1}`),
          ["Quand le calcul est dans l'indice, calculer d'abord le rang."]
        )
      );
    }

    B.push(
      H('2. Calculer avec une formule'),
      ACT_('Et pour le niveau 8 ?', "L'application annonce un niveau 8, mais elle n'affiche pas le nombre de points à obtenir."),
      X(
        'Observer les calculs des niveaux 1 et 2, puis appliquer la même règle.',
        (f?: any) => [
          'Niveau 1 : 10 × 1^{2} = 10',
          'Niveau 2 : 10 × 2^{2} = 40',
          `Niveau 3 : 10 × ${f(3)}^{2} = 90`,
          `Niveau 8 : 10 × ${f(8)}^{2} = ${f(640)}`
        ],
        br('Niveau 3 : 10 × 3^{2} = 10 × 9 = 90', 'Niveau 8 : 10 × 8^{2} = 10 × 64 = 640'),
        ['Comparer le numéro du niveau et le nombre au carré.', 'Le carré de 8 est 8 × 8.']
      ),
      C(
        'Quelle formule donne le nombre de points u~n du niveau _n ?',
        'u~n = 10_n^{2}',
        ['u~n = 10_n', 'u~n = (10_n)^{2}', 'u~n = _n^{2} + 10'],
        'Au rang 3 : 10 × 3^{2} = 10 × 9 = 90. La formule donne bien le nombre de points du niveau 3.',
        ['Tester chaque formule avec le niveau 3.', 'Seul le numéro du niveau est au carré.']
      ),
      AN('film:v_formule'),
      D(
        'def',
        'Formule explicite',
        ['Une *formule explicite* donne u~n {{en fonction de _n}} : u~n = _f(_n).', 'Pour calculer un terme, on remplace _n par {{son rang}}.'],
        { t2: br(`u~${'6'} = 10 × ${tk(1, '6')}^{2}`, 'u~6 = 10 × 36', `u~6 = ${tk(3, '360')}`, 'Il faut 360 points pour réussir le niveau 6.') }
      )
    );

    B.push(
      H('3. Sens de variation et représentation'),
      X(
        'Comparer les nombres de points avec le signe &lt; ou &gt;.',
        (f?: any) => [
          `10 ${signe(f, '<')} 40`,
          `40 ${signe(f, '<')} 90`,
          `90 ${signe(f, '<')} 160`,
          `Les termes ${f.s('augmentent', ['augmentent', 'diminuent'], 1)}.`
        ],
        'Chaque terme est plus petit que le suivant : les termes augmentent.',
        ['Le signe &lt; se lit « est inférieur à ».']
      ),
      AN('film:v_sens'),
      D('def', 'Sens de variation', [
        'Une suite est *croissante* quand chaque terme est {{supérieur ou égal}} au terme précédent.',
        'Une suite est *décroissante* quand chaque terme est {{inférieur ou égal}} au terme précédent.',
        'Une suite est *constante* quand tous ses termes sont {{égaux}}.'
      ]),
      AN('film:v_nuage'),
      Z(
        'Placer le point qui représente le niveau 3.',
        nuage({
          x0: 0,
          x1: 5,
          y0: 0,
          y1: 100,
          sy: 10,
          u: 26,
          ml: 38,
          ly: 2,
          pts: [
            [1, 10, ''],
            [2, 40, '']
          ]
        }),
        [3, 90],
        'Il faut 90 points pour le niveau 3 : le point a pour coordonnées (3 ; 90).',
        ["L'abscisse est le numéro du niveau. L'ordonnée est le nombre de points.", "Sur l'axe vertical, 1 carreau représente 10 points."]
      ),
      C(
        'Faut-il relier les points du graphique ?',
        "Non, car il n'y a aucun niveau entre le niveau 2 et le niveau 3",
        ['Oui, car le nombre de points augmente', 'Oui, pour lire le nombre de points du niveau 2,5'],
        "Le numéro d'un niveau est un nombre entier. Entre deux points du graphique, il n'y a donc rien à lire.",
        ['Chercher ce que représenterait un point placé entre le niveau 2 et le niveau 3.']
      ),
      D(
        'def',
        'Représentation graphique',
        [
          'Une suite est représentée par {{un nuage de points}} de coordonnées (_n ; u~n).',
          'On ne relie pas les points, car le rang est {{un nombre entier}}.'
        ],
        { f: nuage2, lg: 'Il faut 160 points pour le niveau 4 : on place le point (4 ; 160).' }
      ),
      ACT_(
        'Une courbe qui passe par les points',
        'Sur le même graphique, on trace la courbe de la fonction _f définie par _f(_x) = 10_x^{2}. Cette fonction a la même formule que la suite : u~n = 10_n^{2}.'
      ),
      C(
        'Que peut-on remarquer sur ce graphique ?',
        'La courbe passe par tous les points et elle monte, comme les termes de la suite',
        ['La courbe passe par tous les points, mais elle descend', 'La courbe ne passe par aucun point de la suite'],
        'Pour _x = 1, _x = 2, _x = 3 et _x = 4, la fonction _f donne les termes de la suite. Elle est croissante pour _x ⩾ 1, et les termes de la suite augmentent aussi.',
        ['Suivre la courbe de la gauche vers la droite et regarder où sont les croix.'],
        { fig: courbe2() }
      ),
      D(
        'prop',
        'Suite et fonction',
        [
          'On considère une suite définie par u~n = _f(_n). Si la fonction _f est croissante pour _x ⩾ 1, la suite est {{croissante}}. Si la fonction _f est décroissante pour _x ⩾ 1, la suite est {{décroissante}}.'
        ],
        { lg: "Dans l'activité : la fonction _f est croissante pour _x ⩾ 1, donc la suite (u~n) est croissante." }
      )
    );
    {
      const c = pick([
          {
            l: 'Une vidéo est mise en ligne. Le nombre total de vues à la fin du jour _n est modélisé par la suite (u~n) définie par :',
            A: () => R(3, 9) * 10,
            b: () => R(2, 5),
            s: (v?: any, n?: any) => `La vidéo a ${nf(v)} vues à la fin du jour ${n}`,
            x: (v?: any, n?: any) => `La vidéo a ${n} vues à la fin du jour ${nf(v)}`
          },
          {
            l: "Une personne vide une piscine gonflable. Le volume d'eau restant, en litres, après _n minutes est modélisé par la suite (u~n) définie par :",
            A: () => R(5, 8) * 100,
            b: () => -R(3, 6),
            s: (v?: any, n?: any) => `Il reste ${nf(v)} litres après ${n} minutes`,
            x: (v?: any, n?: any) => `Il reste ${n} litres après ${nf(v)} minutes`
          },
          {
            l: "La charge d'un casque audio, en %, après _n heures d'écoute est modélisée par la suite (u~n) définie par :",
            A: () => 100,
            b: () => -pick([2, 3]),
            s: (v?: any, n?: any) => `La charge est de ${nf(v)} % après ${n} heures`,
            x: (v?: any, n?: any) => `La charge est de ${n} % après ${nf(v)} heures`
          }
        ]),
        A = c.A(),
        b = c.b(),
        w = (n?: any) => A + b * n * n,
        m = Math.abs(b),
        g = b < 0 ? '−' : '+',
        se = b < 0 ? 'décroissante' : 'croissante';
      B.push(
        EXO('Utiliser une formule', c.l + `<div class="don">u~n = ${A} ${g} ${m}_n^{2}</div>`, { an_: 'v_formule' }),
        X(
          'Calculer u~5 étape par étape.',
          (f?: any) => [`u~5 = ${A} ${g} ${m} × ${f(5)}^{2}`, `u~5 = ${A} ${g} ${f(m * 25)}`, `u~5 = ${f(w(5))}`],
          pas('u~5', `${A} ${g} ${m} × 5^{2}`, `${A} ${g} ${m} × 25`, `${A} ${g} ${m * 25}`, w(5)),
          ['Remplacer _n par le rang demandé.', `Calculer d'abord le carré, puis multiplier par ${m}.`]
        ),
        C('Que signifie ce résultat ?', c.s(w(5), 5), [c.x(w(5), 5)], 'Le rang indique le moment. Le terme indique la quantité à ce moment.', []),
        X(
          'Compléter le tableau, puis indiquer le sens de variation.',
          (f?: any) => [
            tableau(
              '_n',
              'u~n',
              [1, 2, 3, 4].map((n?: any) => [n, f(w(n))])
            ),
            `La suite semble ${f.s(se, ['croissante', 'décroissante', 'constante'], 1)}.`
          ],
          br(
            ...[1, 2, 3, 4].map((n?: any) => `u~${n} = ${A} ${g} ${m} × ${n * n} = ${nf(w(n))}`),
            `Les termes ${b < 0 ? 'diminuent' : 'augmentent'}.`
          ),
          [`Pour u~2, calculer ${A} ${g} ${m} × 2^{2}.`, 'Comparer chaque terme au terme précédent.']
        )
      );
    }
    return B;
  };

  /* ----- 2. Suites arithmétiques ----- */
  const p2v2 = () => {
    const B: any[] = [];
    B.push(
      H('1. Ajouter toujours le même nombre'),
      SIT(
        "L'application propose un programme d'entraînement. La séance 1 dure 15 minutes. Ensuite, chaque séance dure 4 minutes de plus que la séance précédente.<br>On note u~n la durée, en minutes, de la séance _n.",
        { t: "Le programme d'entraînement", f: seances }
      ),
      X(
        'Calculer la durée des séances 2, 3 et 4.',
        (f?: any) => ['u~1 = 15', `u~2 = 15 + 4 = ${f(19)}`, `u~3 = ${f(19)} + 4 = ${f(23)}`, `u~4 = ${f(23)} + 4 = ${f(27)}`],
        br('u~2 = 15 + 4 = 19', 'u~3 = 19 + 4 = 23', 'u~4 = 23 + 4 = 27'),
        ['À chaque fois, on repart de la durée de la séance précédente.']
      ),
      C(
        'Combien de minutes la séance 9 dure-t-elle de plus que la séance 8 ?',
        '4 minutes',
        ['9 minutes', '36 minutes'],
        "L'augmentation est la même entre deux séances qui se suivent, même quand on ne connaît pas leurs durées : 4 minutes.",
        ["Relire la règle du programme. Il n'est pas nécessaire de calculer la durée de la séance 8."]
      ),
      X(
        'Écrire la règle du programme avec les notations des suites.',
        (f?: any) => [`u~2 = u~1 + ${f(4)}`, `u~3 = u~2 + ${f(4)}`, `Pour tout rang _n : u~[_n + 1] = u~n + ${f(4)}`],
        'u~[_n + 1] est la durée de la séance qui suit la séance _n : elle dure 4 minutes de plus.',
        ['u~[_n + 1] est le terme qui suit u~n.']
      ),
      D(
        'def',
        'Suite arithmétique',
        [
          "Une suite est *arithmétique* quand on ajoute {{toujours le même nombre}} pour passer d'un terme au suivant.",
          'Ce nombre est {{la raison}} de la suite. Il se note _r.',
          'Pour tout rang _n : u~[_n + 1] = {{u~n + _r}}.'
        ],
        { f: () => saut(DU, 4), lg: 'La durée des séances forme une suite arithmétique de premier terme u~1 = 15 et de raison _r = 4.' }
      ),
      AN('film:v_raison'),
      AN('film:v_reco'),
      D('meth', 'Reconnaître une suite arithmétique', [
        'Calculer {{les différences}} entre les termes qui se suivent.',
        'Si elles sont {{toutes égales}}, la suite est arithmétique. Cette différence est la raison.',
        "Si deux différences ne sont pas égales, la suite n'est pas arithmétique."
      ])
    );
    {
      const c = pick([
          ['Deux plantes, A et B, sont mesurées chaque semaine, en cm.', 'Plante A', 'Plante B'],
          ['Deux personnes, A et B, notent chaque mois leurs économies, en €.', 'Personne A', 'Personne B'],
          ['On compte chaque heure les joueurs connectés à deux jeux en ligne, A et B.', 'Jeu A', 'Jeu B']
        ]),
        a = R(12, 40),
        r = R(5, 12),
        b = R(4, 9),
        A = [0, 1, 2, 3].map((k?: any) => a + k * r),
        E: any[] = [b, 2 * b, 4 * b, 8 * b];
      B.push(
        EXO('Reconnaître une suite arithmétique', c[0] + `<div class="don">${c[1]} : ${A.join(' ; ')}<br>${c[2]} : ${E.join(' ; ')}</div>`),
        X(
          `${c[1]} : calculer les différences, puis conclure.`,
          (f?: any) => [
            `${A[1]} − ${A[0]} = ${f(r)}`,
            `${A[2]} − ${A[1]} = ${f(r)}`,
            `${A[3]} − ${A[2]} = ${f(r)}`,
            `La suite ${f.s('est', ['est', "n'est pas"], 1)} arithmétique.`
          ],
          `Toutes les différences sont égales à ${r}. La suite est arithmétique, de raison ${r}.`,
          ['Calculer les trois différences, puis les comparer.']
        ),
        X(
          `${c[2]} : calculer les deux premières différences, puis conclure.`,
          (f?: any) => [
            `${E[1]} − ${E[0]} = ${f(b)}`,
            `${E[2]} − ${E[1]} = ${f(2 * b)}`,
            `La suite ${f.s("n'est pas", ['est', "n'est pas"], 1)} arithmétique.`
          ],
          `Les différences ${b} et ${2 * b} ne sont pas égales : la suite n'est pas arithmétique.`,
          ['Comparer les deux différences obtenues.']
        )
      );
    }

    B.push(
      H('2. Calculer un terme de rang donné'),
      ACT_('Aller directement à la séance 10', 'On cherche la durée de la séance 10, sans calculer la durée de toutes les séances précédentes.'),
      X(
        "Compter le nombre de fois où l'on ajoute 4.",
        (f?: any) => [
          `De u~1 à u~4, on ajoute ${f(3)} fois le nombre 4.`,
          `De u~1 à u~10, on ajoute ${f(9)} fois le nombre 4.`,
          `u~10 = 15 + ${f(9)} × 4 = ${f(51)}`
        ],
        br(
          'Il y a 3 flèches entre u~1 et u~4.',
          'De u~1 à u~10, il y a 10 termes, donc 9 sauts : on ajoute 9 fois le nombre 4.',
          'u~10 = 15 + 9 × 4 = 15 + 36 = 51',
          'La séance 10 dure 51 minutes.'
        ),
        ['Compter les flèches, et non les points.', "Comparer le nombre de flèches et le rang d'arrivée, 4. Faire de même pour le rang 10."],
        { fig: arcs(4) }
      ),
      AN('film:v_terme'),
      D(
        'prop',
        "Terme de rang _n d'une suite arithmétique",
        [
          'Pour une suite arithmétique de premier terme u~1 et de raison _r :',
          '<span class="form">u~n = {{u~1 + (_n − 1) × _r}}</span>',
          'De u~1 à u~n, la raison est ajoutée {{_n − 1 fois}}.'
        ],
        {
          f: arcsN,
          t2: br(
            `u~20 = 15 + (${tk(1, '20')} − 1) × 4`,
            `u~20 = 15 + ${tk(2, '19')} × 4`,
            `u~20 = 15 + 76 = ${tk(3, '91')}`,
            'La séance 20 dure 91 minutes.'
          )
        }
      )
    );
    {
      const c = pick([
          {
            u: () => R(5, 9),
            r: () => R(2, 4),
            n: 12,
            l: (a?: any, r?: any) =>
              `La location d'un vélo coûte ${a} € pour une heure. Chaque heure supplémentaire coûte ${r} €. On note u~n le prix, en €, d'une location de _n heures.`,
            s: (v?: any) => `Une location de 12 heures coûte ${v} €.`
          },
          {
            u: () => R(4, 9) * 10,
            r: () => R(3, 6) * 5,
            n: 12,
            l: (a?: any, r?: any) =>
              `Une personne a ${a} € d'économies à la fin du mois 1. Elle ajoute ensuite ${r} € chaque mois. On note u~n ses économies, en €, à la fin du mois _n.`,
            s: (v?: any) => `Elle a ${v} € d'économies à la fin du mois 12.`
          },
          {
            u: () => R(12, 20),
            r: () => R(2, 4),
            n: 15,
            l: (a?: any, r?: any) =>
              `Une salle de spectacle a ${a} fauteuils au rang 1. Chaque rang a ${r} fauteuils de plus que le rang précédent. On note u~n le nombre de fauteuils du rang _n.`,
            s: (v?: any) => `Le rang 15 compte ${v} fauteuils.`
          }
        ]),
        a = c.u(),
        r = c.r(),
        n = c.n;
      B.push(
        EXO('Une raison positive', c.l(a, r)),
        X(
          'Écrire u~n en fonction de _n.',
          (f?: any) => [`Premier terme : u~1 = ${f(a)}`, `Raison : _r = ${f(r)}`, `u~n = ${f(a)} + (_n − 1) × ${f(r)}`],
          `u~n = u~1 + (_n − 1) × _r avec u~1 = ${a} et _r = ${r}`,
          ['Le premier terme est la valeur au rang 1.', "La raison est le nombre que l'on ajoute à chaque fois."]
        ),
        X(`Calculer u~${n} étape par étape.`, etape_(a, r, n), br(corr_(a, r, n), c.s(a + (n - 1) * r)), [
          'Calculer la parenthèse en premier.',
          `Multiplier par ${r}, puis ajouter ${a}.`
        ])
      );
    }
    {
      const c = pick([
          {
            u: () => R(28, 40) * 10,
            r: () => -R(12, 20),
            n: 11,
            l: (a?: any, r?: any) =>
              `Un livre compte ${a} pages. Une personne en lit ${-r} chaque jour. On note u~n le nombre de pages qu'il lui reste à lire le matin du jour _n.`,
            s: (v?: any) => `Le matin du jour 11, il reste ${v} pages à lire.`
          },
          {
            u: () => R(9, 12) * 10,
            r: () => -R(5, 7),
            n: 12,
            l: (a?: any, r?: any) =>
              `Une carte de cantine contient ${a} € le matin du jour 1. Chaque repas coûte ${-r} €. La personne prend un repas par jour. On note u~n la somme, en €, sur la carte le matin du jour _n.`,
            s: (v?: any) => `Le matin du jour 12, il reste ${v} € sur la carte.`
          },
          {
            u: () => R(20, 24),
            r: () => -2,
            n: 9,
            l: (a?: any, r?: any) =>
              `Une boîte de médicaments contient ${a} comprimés le matin du jour 1. Une personne en prend ${-r} par jour. On note u~n le nombre de comprimés dans la boîte le matin du jour _n.`,
            s: (v?: any) => `Le matin du jour 9, il reste ${v} comprimés.`
          }
        ]),
        a = c.u(),
        r = c.r(),
        n = c.n;
      B.push(
        EXO('Une raison négative', c.l(a, r)),
        X(
          `Calculer u~${n} étape par étape.`,
          (f?: any) => [`u~1 = ${f(a)} et _r = ${f(r)}`, ...etape_(a, r, n)(f)],
          br(corr_(a, r, n), c.s(a + (n - 1) * r)),
          ['La quantité diminue : la raison est un nombre négatif.', `Multiplier par ${-r}, puis soustraire le produit.`]
        )
      );
    }
    B.push(
      ACT_(
        'Retrouver le nombre ajouté',
        "Un autre programme commence par une séance de 20 minutes. La séance 7 dure 50 minutes. D'une séance à la suivante, la durée augmente toujours du même nombre de minutes."
      ),
      X(
        'Calculer la raison de cette suite.',
        (f?: any) => [
          `De u~1 à u~7, la raison est ajoutée ${f(6)} fois.`,
          `La durée augmente de 50 − 20 = ${f(30)} minutes.`,
          `_r = {30|${f(6)}} = ${f(5)}`
        ],
        br('7 − 1 = 6', '50 − 20 = 30', '_r = {30|6} = 5 minutes par séance'),
        ['Compter les sauts entre la séance 1 et la séance 7.', "Partager l'augmentation en parts égales."]
      ),
      AN('film:v_deux'),
      D('prop', 'Raison calculée avec deux termes', [
        `<span class="form">_r = ${FR('{{u~n − u~1}}', '{{_n − 1}}')}</span>`,
        "On divise l'écart entre les deux termes par le nombre de fois où la raison est ajoutée."
      ])
    );

    B.push(
      H('3. Variation et représentation'),
      ACT_('Le programme en image', 'On représente la durée des quatre premières séances du premier programme.'),
      X(
        'Observer le graphique, puis compléter.',
        (f?: any) => [
          `Les quatre points sont ${f.s('alignés', ['alignés', 'placés au hasard'], 1)}.`,
          `Quand _n augmente de 1, u~n augmente de ${f(4)}.`,
          `La suite est ${f.s('croissante', ['croissante', 'décroissante'], 1)}.`
        ],
        'Les points sont sur une même droite. Ils montent de 4 à chaque rang : la suite est croissante.',
        ['Suivre les points de gauche à droite.', 'Comparer deux termes qui se suivent : 15 et 19.'],
        { fig: nuage({ x0: 0, x1: 5, y0: 0, y1: 30, sy: 2, u: 17, ly: 5, pts: DU.map((v?: any, k?: any) => [k + 1, v, '']) }).html }
      ),
      AN('film:v_droite'),
      X(
        'Un autre programme propose des séances de 90, 84, 78, puis 72 minutes. Compléter.',
        (f?: any) => [
          `Sa raison est _r = 84 − 90 = ${f(-6)}.`,
          `Cette suite est ${f.s('décroissante', ['croissante', 'décroissante', 'constante'], 1)}.`
        ],
        '84 − 90 = −6 : on enlève 6 minutes à chaque fois, donc les termes diminuent.',
        ['La raison est la différence entre un terme et le terme précédent.', 'Quand les termes diminuent, la raison est négative.']
      ),
      AN('film:v_signe'),
      D(
        'prop',
        'Variation et représentation',
        [
          'Si _r &gt; 0, la suite est {{croissante}}. Si _r &lt; 0, elle est {{décroissante}}. Si _r = 0, elle est {{constante}}.',
          'Les points de coordonnées (_n ; u~n) sont {{alignés}}. Le coefficient directeur de la droite est la raison.'
        ],
        { f: sensR }
      ),
      ACT_('Une suite qui ressemble à une fonction', 'On cherche le lien entre la suite des durées et les fonctions affines.'),
      X(
        "Développer l'expression de u~n, puis compléter.",
        (f?: any) => [
          `u~n = 15 + (_n − 1) × 4 = 15 + 4_n − ${f(4)}`,
          `u~n = 4_n + ${f(11)}`,
          `C'est la forme _a_x + _b, avec _a = ${f(4)} et _b = ${f(11)}.`
        ],
        br('(_n − 1) × 4 = 4_n − 4', '15 − 4 = 11', 'u~n = 4_n + 11'),
        ['Multiplier _n par 4, puis multiplier 1 par 4.', 'Regrouper les deux nombres écrits sans _n.']
      ),
      D(
        'prop',
        'Suite arithmétique et fonction affine',
        [
          "Pour une suite arithmétique, u~n peut s'écrire {{_r_n + _b}}, comme une fonction affine.",
          'Le nombre placé devant _n est {{la raison}}. Le nombre _b est égal à {{u~1 − _r}}.'
        ],
        { lg: "Dans l'activité : u~n = 4_n + 11, avec _r = 4 et _b = 15 − 4 = 11." }
      )
    );
    {
      const r = R(1, 3),
        a = R(1, 4),
        dec = alea() < 0.5,
        u1 = dec ? a + 4 * r : a,
        q = dec ? -r : r,
        L = [0, 1, 2, 3, 4].map((k?: any) => u1 + k * q),
        n = R(10, 20),
        H_ = Math.max(...L) + 1;
      B.push(
        EXO('Lire la raison sur un graphique', 'Le nuage de points représente une suite arithmétique (u~n).', {
          an_: 'v_droite',
          f: () => nuage({ x0: 0, x1: 6, y0: 0, y1: H_, u: H_ > 13 ? 20 : 23, pts: L.map((v?: any, k?: any) => [k + 1, v, '']) }).html
        }),
        X(
          'Lire les deux premiers termes, puis compléter.',
          (f?: any) => [
            `u~1 = ${f(L[0])} et u~2 = ${f(L[1])}`,
            `_r = u~2 − u~1 = ${f(q)}`,
            `La suite est ${f.s(q > 0 ? 'croissante' : 'décroissante', ['croissante', 'décroissante', 'constante'], 1)}.`
          ],
          br(
            `_r = ${L[1]} − ${L[0]} = ${nf(q)}`,
            `La raison est ${q > 0 ? 'positive : la suite est croissante' : 'négative : la suite est décroissante'}.`
          ),
          ["u~1 est l'ordonnée du point d'abscisse 1.", 'Si les points descendent, la raison est négative.']
        ),
        N(`Calculer u~${n}.`, u1 + (n - 1) * q, corr_(u1, q, n), [
          'Utiliser la formule u~n = u~1 + (_n − 1) × _r.',
          `Remplacer _n par ${n}. Calculer la parenthèse en premier.`
        ])
      );
    }

    B.push(
      H('4. Trouver quand un seuil est dépassé'),
      ACT_(
        'Quand dépasser 90 minutes ?',
        'On revient au premier programme : la séance 1 dure 15 minutes, puis chaque séance dure 4 minutes de plus que la précédente. À partir de quelle séance la durée dépasse-t-elle 90 minutes ?'
      ),
      X(
        "Pour savoir quand la durée est égale à 90 minutes, résoudre l'équation 15 + (_x − 1) × 4 = 90. Conclure ensuite.",
        (f?: any) => [
          `(_x − 1) × 4 = 90 − 15 = ${f(75)}`,
          `_x − 1 = {${f(75)}|4} = 18,75`,
          `_x = ${f(19.75)}`,
          `La durée dépasse 90 minutes à partir de la séance ${f(20)}.`
        ],
        br(
          '_x − 1 = {75|4} = 18,75',
          '_x = 18,75 + 1 = 19,75',
          'Le rang est un nombre entier : on prend 20.',
          'u~19 = 15 + 18 × 4 = 87 et 87 &lt; 90',
          'u~20 = 15 + 19 × 4 = 91 et 91 &gt; 90'
        ),
        ['Soustraire 15 dans les deux membres.', 'Un numéro de séance est un nombre entier. Choisir le premier entier après la solution.']
      ),
      AN('film:v_seuil'),
      D(
        'meth',
        'Trouver à partir de quel rang un seuil est dépassé',
        [
          "Résoudre l'équation u~1 + (_x − 1) × _r = {{seuil}}.",
          'Prendre {{le premier entier}} strictement plus grand que la solution.',
          'Vérifier avec le terme de ce rang et {{le terme précédent}}.'
        ],
        { p: 'Un *seuil* est une valeur à atteindre ou à dépasser.' }
      )
    );
    {
      const c = pick([
        {
          u: () => R(25, 40) * 10,
          r: () => pick([65, 75, 85]),
          S: () => 1200,
          l: (a?: any, r?: any, s?: any) =>
            `Une personne a ${a} € d'économies à la fin du mois 1. Elle ajoute ensuite ${r} € chaque mois. Elle partira en voyage dès que ses économies dépasseront ${nf(s)} €. On note u~n ses économies, en €, à la fin du mois _n.`,
          d: 'du mois'
        },
        {
          u: () => R(60, 90),
          r: () => R(6, 9),
          S: () => 200,
          l: (a?: any, r?: any, s?: any) =>
            `Un club compte ${a} adhérents l'année 1, puis, chaque année, ${r} adhérents de plus que l'année précédente. Il changera de salle dès qu'il dépassera ${s} adhérents. On note u~n le nombre d'adhérents l'année _n.`,
          d: "de l'année"
        },
        {
          u: () => R(10, 15) * 100,
          r: () => pick([170, 180, 190]),
          S: () => 5000,
          l: (a?: any, r?: any, s?: any) =>
            `Le matin du jour 1, le compteur d'un vélo indique ${nf(a)} km. Son propriétaire parcourt ${r} km par jour pendant un long voyage. Il devra changer la chaîne dès que le compteur dépassera ${nf(s)} km. On note u~n l'indication du compteur, en km, le matin du jour _n.`,
          d: 'du jour'
        }
      ]);
      let a, r, s, y;
      do {
        a = c.u();
        r = c.r();
        s = c.S();
        y = (s - a) / r;
      } while (Math.abs(y - Math.round(y)) < 0.06);
      const y2 = rnd(y, 2),
        k = Math.floor(y) + 2,
        w = (n?: any) => a + (n - 1) * r,
        eg = Math.abs(y - y2) < 1e-9 ? '=' : '≈';
      B.push(
        EXO('Dépasser un seuil', c.l(a, r, s)),
        X(
          `Pour trouver quand le seuil est atteint, résoudre l'équation ${nf(a)} + (_x − 1) × ${r} = ${nf(s)}. Arrondir au centième si besoin.`,
          (f?: any) => [`(_x − 1) × ${r} = ${f(s - a)}`, `_x − 1 ${eg} ${f(y2)}`, `_x ${eg} ${f(rnd(y2 + 1, 2))}`],
          br(
            `(_x − 1) × ${r} = ${nf(s)} − ${nf(a)} = ${nf(s - a)}`,
            `_x − 1 = {${nf(s - a)}|${r}} ${eg} ${nf(y2)}`,
            `_x ${eg} ${nf(rnd(y2 + 1, 2))}`
          ),
          [`Soustraire ${nf(a)} dans les deux membres.`, `Diviser par ${r}, puis ajouter 1.`]
        ),
        X(
          'Calculer les deux termes autour de cette valeur, puis conclure.',
          (f?: any) => [`u~${k - 1} = ${f(w(k - 1))}`, `u~${k} = ${f(w(k))}`, `Le seuil est dépassé à partir ${c.d} ${f(k)}.`],
          br(
            `u~${k - 1} = ${nf(a)} + ${k - 2} × ${r} = ${nf(w(k - 1))} : le seuil n'est pas dépassé.`,
            `u~${k} = ${nf(a)} + ${k - 1} × ${r} = ${nf(w(k))} : le seuil est dépassé.`
          ),
          [`Utiliser la formule avec _n = ${k - 1}, puis avec _n = ${k}.`]
        )
      );
    }
    return B;
  };

  /* ----- 3. Somme des termes ----- */
  const p3v2 = () => {
    const B: any[] = [];
    B.push(
      H('1. Calculer une somme plus rapidement'),
      SIT(
        "On reprend le programme d'entraînement : la séance 1 dure 15 minutes, puis chaque séance dure 4 minutes de plus que la précédente. La séance 10 dure 51 minutes. On cherche la durée totale des 10 premières séances.",
        { t: 'La durée totale du programme' }
      ),
      X(
        'Commencer par calculer la durée totale des 4 premières séances.',
        (f?: any) => [
          `u~1 + u~2 = 15 + 19 = ${f(34)}`,
          `u~1 + u~2 + u~3 = ${f(34)} + 23 = ${f(57)}`,
          `u~1 + u~2 + u~3 + u~4 = ${f(57)} + 27 = ${f(84)}`
        ],
        br('15 + 19 = 34', '34 + 23 = 57', '57 + 27 = 84', 'Les 4 premières séances durent 84 minutes en tout.'),
        ["À chaque ligne, on ajoute la durée d'une séance de plus."]
      ),
      ACT_(
        'Vers une méthode plus rapide',
        'Ce calcul serait long pour 10 séances, et encore plus pour 50. On note _S la durée totale des 10 séances. On cherche une méthode plus rapide.'
      ),
      X(
        "On associe les séances deux par deux : la première et la dernière, la deuxième et l'avant-dernière, et ainsi de suite. Compléter les calculs.",
        (f?: any) => [
          `u~1 + u~10 = 15 + 51 = ${f(66)}`,
          `u~2 + u~9 = 19 + 47 = ${f(66)}`,
          `u~3 + u~8 = 23 + 43 = ${f(66)}`,
          `Avec 10 séances, on forme ${f(5)} paires.`,
          `_S = ${f(5)} × 66 = ${f(330)} minutes`
        ],
        br(
          "Quand un terme augmente de 4, l'autre diminue de 4 : chaque paire dure 66 minutes.",
          '{10|2} = 5 paires',
          '_S = 5 × 66 = 330 minutes, soit 5 h 30 min'
        ),
        ['Additionner les deux durées de chaque paire.', 'Il y a 2 séances dans chaque paire. Toutes les paires ont la même durée.'],
        { fig: paires2(1) }
      ),
      D(
        'def',
        'Somme des termes',
        [
          'La *somme* _S des _n premiers termes est {{le résultat de leur addition}} :',
          '<span class="form">_S = u~1 + u~2 + … + u~n</span>',
          'De u~1 à u~n, il y a {{_n termes}}.'
        ],
        { lg: 'Pour le programme : _S = 15 + 19 + 23 + … + 51. Cette somme a 10 termes.' }
      ),
      AN('film:v_paires'),
      D(
        'prop',
        "Somme des termes d'une suite arithmétique",
        [
          `<span class="form fx"><span class="nw">_S =</span>${FR('{{nombre de termes}} × (premier terme + {{dernier terme}})', '2')}</span>`,
          'Pour les _n premiers termes :<span class="form fx"><span class="nw">_S =</span>{_n × (u~1 + u~n)|2}</span>',
          'Cette formule est valable seulement pour {{une suite arithmétique}}.'
        ],
        { f: () => paires2(), lg: 'Pour le programme : _S = {10 × (15 + 51)|2} = {660|2} = 330 minutes.' }
      )
    );
    const calc = (c?: any, titre?: any, choix?: any) => {
      const a = c.u(),
        r = c.r(),
        n = c.n,
        z = a + (n - 1) * r,
        S_ = (n * (a + z)) / 2;
      B.push(EXO(titre, c.l(a, r, n), { an_: choix ? 'v_total' : 'v_paires' }));
      if (choix)
        B.push(
          C('Que faut-il calculer pour répondre à la question ?', `La somme u~1 + u~2 + … + u~${n}`, [`Le terme u~${n}`, 'La raison _r'], c.p(n), [
            'Chercher si la question porte sur un seul rang ou sur plusieurs rangs réunis.'
          ])
        );
      B.push(
        X(
          'Calculer le dernier terme, puis la somme.',
          (f?: any) => [`u~${n} = ${a} + ${f(n - 1)} × ${sg(r)} = ${f(z)}`, `_S = {${f(n)} × (${a} + ${f(z)})|2}`, `_S = ${f(S_)}`],
          br(corr_(a, r, n), `_S = {${n} × (${a} + ${z})|2} = {${nf(n * (a + z))}|2} = ${nf(S_)}`, c.s(nf(S_))),
          [
            `De u~1 à u~${n}, la raison est ajoutée une fois de moins que le rang.`,
            `De u~1 à u~${n}, il y a ${n} termes. Calculer la parenthèse en premier.`
          ]
        )
      );
    };
    calc(
      pick([
        {
          u: () => R(3, 8),
          r: () => R(2, 4),
          n: 12,
          l: (a?: any, r?: any, n?: any) =>
            `Pour un défi d'épargne, une personne met ${a} € de côté la semaine 1, puis, chaque semaine, ${r} € de plus que la semaine précédente, pendant ${n} semaines. On note u~n la somme, en €, mise de côté la semaine _n. On cherche la somme totale épargnée.`,
          s: (v?: any) => `La personne épargne ${v} € en 12 semaines.`
        },
        {
          u: () => R(12, 20),
          r: () => R(2, 4),
          n: 14,
          l: (a?: any, r?: any, n?: any) =>
            `Une personne lit ${a} pages le jour 1, puis, chaque jour, ${r} pages de plus que la veille, pendant ${n} jours. On note u~n le nombre de pages lues le jour _n. On cherche le nombre total de pages lues.`,
          s: (v?: any) => `La personne lit ${v} pages en 14 jours.`
        },
        {
          u: () => R(14, 22),
          r: () => R(2, 3),
          n: 15,
          l: (a?: any, r?: any, n?: any) =>
            `Une salle de spectacle compte ${n} rangs. Le rang 1 a ${a} fauteuils. Chaque rang a ${r} fauteuils de plus que le rang précédent. On note u~n le nombre de fauteuils du rang _n. On cherche le nombre total de fauteuils.`,
          s: (v?: any) => `La salle compte ${v} fauteuils.`
        }
      ]),
      'Calculer une somme'
    );
    B.push(
      H('2. Terme ou somme ?'),
      ACT_(
        'Retour au programme',
        'Trois personnes posent chacune une question sur le programme. Ces trois questions ne demandent pas le même calcul.'
      ),
      Y(
        "Relier chaque question à ce qu'il faut calculer.",
        [
          ['Combien de temps dure la séance 7 ?', 'Le terme u~7'],
          ['Combien de temps durent les 7 premières séances réunies ?', 'La somme u~1 + u~2 + … + u~7'],
          ["De combien de minutes la durée augmente-t-elle d'une séance à la suivante ?", 'La raison _r']
        ],
        br(
          'Séance 7 : une seule séance, donc un terme.',
          '7 premières séances réunies : on additionne 7 termes.',
          "Augmentation d'une séance à la suivante : la raison."
        ),
        ['Chercher si la question porte sur une seule séance ou sur plusieurs séances réunies.']
      ),
      AN('film:v_total'),
      D('rem', 'Terme ou somme ?', [
        'Pour connaître la valeur {{à un seul rang}}, on calcule un terme.',
        'Pour connaître {{un total}} sur plusieurs rangs, on calcule une somme.'
      ])
    );
    calc(
      pick([
        {
          u: () => R(60, 80),
          r: () => -R(3, 5),
          n: 11,
          l: (a?: any, r?: any, n?: any) =>
            `Pour réduire son temps d'écran, une personne passe ${a} minutes sur son téléphone le jour 1, puis, chaque jour, ${-r} minutes de moins que la veille. On note u~n le temps d'écran, en minutes, du jour _n. Combien de minutes passe-t-elle en tout sur son téléphone pendant les ${n} premiers jours ?`,
          p: () => 'La question porte sur les 11 premiers jours réunis : on calcule une somme.',
          s: (v?: any) => `Elle passe ${v} minutes sur son téléphone en 11 jours.`
        },
        {
          u: () => R(40, 55),
          r: () => -R(2, 3),
          n: 13,
          l: (a?: any, r?: any, n?: any) =>
            `Un théâtre vend des billets pendant ${n} jours. Il en vend ${a} le jour 1, puis, chaque jour, ${-r} de moins que la veille. On note u~n le nombre de billets vendus le jour _n. Combien de billets vend-il en tout ?`,
          p: () => 'La question porte sur tous les jours réunis : on calcule une somme.',
          s: (v?: any) => `Le théâtre vend ${v} billets en tout.`
        },
        {
          u: () => R(24, 30),
          r: () => -2,
          n: 10,
          l: (a?: any, r?: any, n?: any) =>
            `Des verres sont empilés en pyramide sur ${n} étages. L'étage 1, en bas, compte ${a} verres. Chaque étage a ${-r} verres de moins que l'étage du dessous. On note u~n le nombre de verres de l'étage _n. Combien de verres faut-il pour construire toute la pyramide ?`,
          p: () => 'La question porte sur tous les étages réunis : on calcule une somme.',
          s: (v?: any) => `Il faut ${v} verres.`
        }
      ]),
      'Choisir le bon calcul',
      1
    );
    return B;
  };

  {
    const li = (n?: any, a: any = 8, b: any = 60) => {
      const u: any[] = [];
      while (u.length < n) {
        const v = R(a, b);
        if (!u.some((z?: any) => Math.abs(z - v) < 2)) u.push(v);
      }
      return u;
    };
    const ar = (a?: any, r?: any, n?: any) => Array.from({ length: n }, (_?: any, k?: any) => a + k * r),
      pt_ = (L?: any) => L.join(' ; '),
      pa = (v?: any) => (v < 0 ? `(${nf(v)})` : nf(v)),
      rg: any[] = [1, 2, 3, 4, 5],
      SV: any[] = ['croissante', 'décroissante', 'constante'],
      SN: any[] = [...SV, 'ni croissante ni décroissante'];
    const pz = (v?: any) => (v < 0 ? `− ${nf(-v)}` : `+ ${nf(v)}`),
      som = (n?: any, a?: any, b?: any) => (n * (a + b)) / 2;
    const nu_ = (L?: any, o: any = {}) =>
      nuage({ x0: 0, x1: L.length + 1, y0: 0, y1: Math.max(...L) + 1, u: 22, pts: L.map((v?: any, k?: any) => [k + 1, v, '']), ...o });
    const pts6 = () => {
      const L: any[] = [];
      while (L.length < 5) {
        const v = R(1, 9);
        if (!L.includes(v)) L.push(v);
      }
      return L;
    };
    const REL = () =>
      pick([
        { p: 'Une boulangerie note le nombre de tartes vendues chaque jour.', q: 'tartes vendues', j: 'jour' },
        { p: 'Une bibliothèque note le nombre de livres prêtés chaque semaine.', q: 'livres prêtés', j: 'semaine' },
        { p: 'Un musée note le nombre de groupes reçus chaque mois.', q: 'groupes reçus', j: 'mois' },
        { p: 'Une personne note le nombre de messages envoyés chaque jour.', q: 'messages envoyés', j: 'jour' }
      ]);
    const du = (j?: any) => (j === 'semaine' ? 'de la semaine' : 'du ' + j);

    const tn = (a?: any, r?: any, n?: any) => a + (n - 1) * r,
      cor = (a?: any, r?: any, n?: any) =>
        pas(`u~${n}`, `${a} + (${n} − 1) × ${pa(r)}`, `${a} + ${n - 1} × ${pa(r)}`, `${a} ${pz((n - 1) * r)}`, nf(tn(a, r, n)));
    const cs = (n?: any, a?: any, b?: any) => pas('_S', `{${n} × (${a} + ${b})|2}`, `{${nf(n * (a + b))}|2}`, nf(som(n, a, b)));
    /* ---------- petits exercices à plusieurs questions ---------- */
    const don = (t?: any) => `<div class="don">${t}</div>`,
      sens_ = (s?: any) => (s > 0 ? SV[0] : SV[1]);
    const MI1: any = {
      1: [
        [
          0,
          () => {
            const u = li(6, 15, 80),
              m = Math.max(...u),
              d = u[4] - u[1],
              c = pick([
                ['Une piscine compte ses visiteurs chaque jour.', 'visiteurs', 'jour'],
                ['Un club de lecture compte les livres empruntés chaque semaine.', 'livres', 'semaine'],
                ['Une application compte les nouveaux inscrits chaque mois.', 'inscrits', 'mois']
              ]),
              dd = du(c[2]);
            return {
              i: `${c[0]} Voici les six premiers résultats, dans l'ordre :${don(pt_(u))}On note u~n le nombre ${/^[aeiouh]/.test(c[1]) ? "d'" : 'de '}${c[1]} ${dd} _n.`,
              q: [
                X(
                  'Donner la valeur de chaque terme.',
                  (f?: any) => [`u~1 = ${f(u[0])}`, `u~4 = ${f(u[3])}`, `u~6 = ${f(u[5])}`],
                  "L'indice donne la place du nombre dans la liste."
                ),
                X(
                  'Trouver le plus grand résultat et son rang.',
                  (f?: any) => [`Le plus grand terme est ${f(m)}.`, `Son rang est ${f(u.indexOf(m) + 1)}.`],
                  `Le nombre ${m} est à la place ${u.indexOf(m) + 1}.`
                ),
                X(
                  'Donner la valeur de chaque expression.',
                  (f?: any) => [`u~[2 + 1] = ${f(u[2])}`, `u~2 + 1 = ${f(u[1] + 1)}`],
                  br(`u~[2 + 1] = u~3 = ${u[2]}`, `u~2 + 1 = ${u[1]} + 1 = ${u[1] + 1}`)
                ),
                X(
                  `Comparer les résultats ${dd} 2 et ${dd} 5.`,
                  (f?: any) => [
                    `u~5 − u~2 = ${f(d)}`,
                    `Le résultat ${dd} 5 est ${f.s(d > 0 ? 'supérieur' : 'inférieur', ['supérieur', 'inférieur'], 1)} à celui ${dd} 2.`
                  ],
                  `${u[4]} − ${u[1]} = ${nf(d)}`
                )
              ]
            };
          }
        ],
        [
          2,
          () => {
            const a = R(3, 9),
              b = R(10, 25),
              n = R(10, 15);
            return {
              i: `Un imprimeur facture ${b} € de frais fixes, puis ${a} € par affiche. Le prix, en €, de _n affiches est donné par la suite :${don(`u~n = ${a}_n + ${b}`)}`,
              q: [
                X(
                  "Calculer le prix d'une affiche, étape par étape.",
                  (f?: any) => [`u~1 = ${a} × ${f(1)} + ${b}`, `u~1 = ${f(a + b)}`],
                  `u~1 = ${a} + ${b} = ${a + b}`
                ),
                X(
                  'Compléter le tableau.',
                  (f?: any) => [
                    tableau(
                      '_n',
                      'u~n',
                      [2, 3, 4, 5].map((k?: any) => [k, f(a * k + b)])
                    )
                  ],
                  [2, 3, 4, 5].map((k?: any) => `u~${k} = ${a} × ${k} + ${b} = ${a * k + b}`).join('<br>')
                ),
                N(`Calculer le prix de ${n} affiches.`, a * n + b, `u~${n} = ${a} × ${n} + ${b} = ${a * n + b}`, [], { unit: '€' }),
                C(
                  `Que signifie l'égalité u~4 = ${4 * a + b} ?`,
                  `Le prix de 4 affiches est ${4 * a + b} €`,
                  [`Le prix de ${4 * a + b} affiches est 4 €`, `Chaque affiche coûte ${4 * a + b} €`, `Le prix augmente de 4 € par affiche`],
                  "Le rang est le nombre d'affiches. Le terme est le prix, en €."
                )
              ]
            };
          }
        ],
        [
          4,
          () => {
            const L: any[] = [R(1, 3), R(4, 6)];
            L.push(L[1] + R(1, 3));
            L.push(L[2] - R(2, 3));
            L.push(L[3] - 1);
            const m = Math.max(...L),
              p = Math.min(...L);
            return {
              i: "Ce nuage de points représente les cinq premiers termes d'une suite (u~n).",
              f: nu_(L).html,
              q: [
                X(
                  'Lire les termes sur le graphique.',
                  (f?: any) => [
                    tableau(
                      '_n',
                      'u~n',
                      rg.map((n?: any) => [n, f(L[n - 1])])
                    )
                  ],
                  "Pour chaque rang, on lit l'ordonnée du point."
                ),
                X(
                  'Trouver le plus grand et le plus petit de ces termes.',
                  (f?: any) => [`Plus grand terme : ${f(m)}`, `Plus petit terme : ${f(p)}`],
                  'On cherche le point le plus haut et le point le plus bas.'
                ),
                X(
                  "Décrire l'évolution des termes.",
                  (f?: any) => [
                    `Du rang 1 au rang ${f(3)}, les termes augmentent.`,
                    `Ensuite, ils ${f.s('diminuent', ['augmentent', 'diminuent', 'restent égaux'], 1)}.`
                  ],
                  "Les points montent jusqu'au rang 3, puis ils descendent."
                ),
                C(
                  'Quel est le sens de variation de cette suite ?',
                  SN[3],
                  SV,
                  "Les termes augmentent, puis diminuent : la suite n'est ni croissante ni décroissante."
                )
              ]
            };
          }
        ]
      ],
      2: [
        [
          2,
          () => {
            const a = pick([4, 5, 8]),
              n = R(8, 11),
              z = 100 - a * n;
            return {
              i: `La batterie d'une tablette est chargée à 100 %. Sa charge, en %, après _n heures d'utilisation est modélisée par la suite :${don(`u~n = 100 − ${a}_n`)}`,
              q: [
                X(
                  'Calculer les trois premiers termes.',
                  (f?: any) => [`u~1 = ${f(100 - a)}`, `u~2 = ${f(100 - 2 * a)}`, `u~3 = ${f(100 - 3 * a)}`],
                  br(`u~1 = 100 − ${a} × 1 = ${100 - a}`, `u~2 = 100 − ${a} × 2 = ${100 - 2 * a}`, `u~3 = 100 − ${a} × 3 = ${100 - 3 * a}`)
                ),
                X(
                  "Décrire l'évolution de la charge.",
                  (f?: any) => [`La suite est ${f.s(SV[1], SV, 1)}.`, `La charge diminue de ${f(a)} % par heure.`],
                  `Chaque terme est inférieur au précédent. La différence est toujours ${a}.`
                ),
                N('Calculer la charge après 6 heures.', 100 - 6 * a, `u~6 = 100 − ${a} × 6 = ${100 - 6 * a}`, [], { unit: '%' }),
                X(
                  `Après combien d'heures la charge est-elle de ${z} % ?`,
                  (f?: any) => [`${a}_n = 100 − ${z} = ${f(100 - z)}`, `_n = {${f(100 - z)}|${a}} = ${f(n)}`],
                  br(`100 − ${a}_n = ${z}`, `${a}_n = ${100 - z}`, `_n = ${n}`)
                ),
                C(
                  "Pour quelle valeur de _n ce modèle n'a-t-il plus de sens ?",
                  '_n = 30',
                  ['_n = 1', '_n = 5', '_n = 10'],
                  `Après 30 heures, le calcul donne 100 − ${30 * a} = ${nf(100 - 30 * a)}. Une charge ne peut pas être négative.`
                )
              ]
            };
          }
        ],
        [
          2,
          () => {
            const c = R(2, 6),
              n = R(8, 12);
            return {
              i: `Un artiste réalise des mosaïques carrées numérotées. La mosaïque _n contient _n rangées de _n carreaux, puis ${c} carreaux de décoration autour. On note u~n le nombre total de carreaux de la mosaïque _n.`,
              q: [
                X(
                  'Calculer le nombre de carreaux des trois premières mosaïques.',
                  (f?: any) => [`u~1 = 1 × 1 + ${c} = ${f(1 + c)}`, `u~2 = 2 × 2 + ${c} = ${f(4 + c)}`, `u~3 = ${f(9 + c)}`],
                  br(`u~1 = 1 + ${c} = ${1 + c}`, `u~2 = 4 + ${c} = ${4 + c}`, `u~3 = 9 + ${c} = ${9 + c}`)
                ),
                C(
                  'Quelle formule donne u~n ?',
                  `u~n = _n^{2} + ${c}`,
                  [`u~n = 2_n + ${c}`, `u~n = (_n + ${c})^{2}`, `u~n = ${c}_n^{2}`],
                  `_n rangées de _n carreaux donnent _n × _n = _n^{2} carreaux. On ajoute ensuite ${c}.`
                ),
                N(`Calculer le nombre de carreaux de la mosaïque ${n}.`, n * n + c, `u~${n} = ${n}^{2} + ${c} = ${n * n} + ${c} = ${n * n + c}`),
                X(
                  `Une mosaïque contient ${36 + c} carreaux. Trouver son numéro.`,
                  (f?: any) => [`_n^{2} = ${36 + c} − ${c} = ${f(36)}`, `_n = ${f(6)}`],
                  '6 × 6 = 36 et le numéro est positif, donc _n = 6.'
                )
              ]
            };
          }
        ],
        [
          3,
          () => {
            const a = R(2, 4),
              c = a + R(2, 4),
              k = R(4, 7),
              d = R(3, 9),
              b = d + (c - a) * k;
            return {
              i: `Deux salles d'escalade proposent un tarif. Le prix, en €, de _n séances est donné par une suite.${don(`Salle A : u~n = ${a}_n + ${b}<br>Salle B : v~n = ${c}_n + ${d}`)}`,
              q: [
                X(
                  'Calculer le prix de 2 séances dans chaque salle.',
                  (f?: any) => [`u~2 = ${f(2 * a + b)}`, `v~2 = ${f(2 * c + d)}`],
                  br(`u~2 = ${a} × 2 + ${b} = ${2 * a + b}`, `v~2 = ${c} × 2 + ${d} = ${2 * c + d}`)
                ),
                X(
                  'Calculer le prix de 12 séances dans chaque salle.',
                  (f?: any) => [`u~12 = ${f(12 * a + b)}`, `v~12 = ${f(12 * c + d)}`],
                  br(`u~12 = ${a} × 12 + ${b} = ${12 * a + b}`, `v~12 = ${c} × 12 + ${d} = ${12 * c + d}`)
                ),
                X(
                  'Donner la salle la moins chère dans chaque cas.',
                  (f?: any) => [`Pour 2 séances : salle ${f.s('B', ['A', 'B'], 1)}`, `Pour 12 séances : salle ${f.s('A', ['A', 'B'], 1)}`],
                  br(`Pour 2 séances : ${2 * c + d} &lt; ${2 * a + b}`, `Pour 12 séances : ${12 * a + b} &lt; ${12 * c + d}`)
                ),
                X(
                  `Calculer les deux prix pour ${k} séances.`,
                  (f?: any) => [`u~${k} = ${f(a * k + b)}`, `v~${k} = ${f(c * k + d)}`],
                  br(`u~${k} = ${a * k} + ${b} = ${a * k + b}`, `v~${k} = ${c * k} + ${d} = ${c * k + d}`, 'Les deux salles demandent le même prix.')
                )
              ]
            };
          }
        ]
      ],
      3: [
        [
          3,
          () => {
            const h = R(4, 6),
              M = R(4, 9) * 10 + h * h * 2,
              w = (n?: any) => M - 2 * (n - h) ** 2;
            return {
              i: `Un glacier prévoit le nombre de glaces vendues la semaine _n de l'été avec la suite :${don(`u~n = ${M} − 2(_n − ${h})^{2}`)}`,
              q: [
                X(
                  'Calculer u~1 étape par étape.',
                  (f?: any) => [`u~1 = ${M} − 2 × (${f(1 - h)})^{2}`, `u~1 = ${M} − 2 × ${f((h - 1) ** 2)}`, `u~1 = ${f(w(1))}`],
                  br(`1 − ${h} = ${nf(1 - h)}`, `(${nf(1 - h)})^{2} = ${(h - 1) ** 2}`, `u~1 = ${M} − ${2 * (h - 1) ** 2} = ${w(1)}`)
                ),
                X(
                  'Compléter le tableau.',
                  (f?: any) => [
                    tableau(
                      '_n',
                      'u~n',
                      [h - 1, h, h + 1, h + 2].map((n?: any) => [n, f(w(n))])
                    )
                  ],
                  [h - 1, h, h + 1, h + 2].map((n?: any) => `u~${n} = ${M} − 2 × ${(n - h) ** 2} = ${w(n)}`).join('<br>')
                ),
                X(
                  'Trouver la meilleure semaine.',
                  (f?: any) => [`Le plus grand nombre de glaces est vendu la semaine ${f(h)}.`, `Ce nombre est ${f(M)}.`],
                  `Un carré n'est jamais négatif. Le terme est donc le plus grand quand _n − ${h} = 0.`
                ),
                X(
                  "Décrire l'évolution des ventes.",
                  (f?: any) => [
                    `Avant la semaine ${h}, les ventes ${f.s('augmentent', ['augmentent', 'diminuent'], 1)}.`,
                    `Après la semaine ${h}, les ventes ${f.s('diminuent', ['augmentent', 'diminuent'], 1)}.`,
                    `La suite est ${f.s(SN[3], SN, 1)}.`
                  ],
                  'Les termes augmentent, puis diminuent.'
                )
              ]
            };
          }
        ],
        [
          2,
          () => {
            const a = R(2, 4),
              b = R(3, 8),
              n = R(15, 25),
              m = R(9, 14);
            return {
              i: `Un taxi demande un prix fixe, puis toujours la même somme par kilomètre. On note u~n le prix, en €, d'un trajet de _n km.${don(`u~1 = ${a + b} et u~2 = ${2 * a + b}`)}`,
              q: [
                X(
                  "Trouver le prix d'un kilomètre, puis le prix fixe.",
                  (f?: any) => [`Prix d'un kilomètre : ${2 * a + b} − ${a + b} = ${f(a)} €`, `Prix fixe : ${a + b} − ${f(a)} = ${f(b)} €`],
                  "Entre 1 km et 2 km, on ajoute le prix d'un seul kilomètre."
                ),
                X(
                  'Écrire u~n en fonction de _n.',
                  (f?: any) => [`u~n = ${f(a)}_n + ${f(b)}`],
                  `Le prix d'un kilomètre est multiplié par _n. Le prix fixe est ajouté une fois.`
                ),
                N(`Calculer le prix d'un trajet de ${n} km.`, a * n + b, `u~${n} = ${a} × ${n} + ${b} = ${a * n + b}`, [], { unit: '€' }),
                X(
                  `Un trajet coûte ${a * m + b} €. Trouver sa longueur.`,
                  (f?: any) => [`${a}_n = ${a * m + b} − ${b} = ${f(a * m)}`, `_n = ${f(m)} km`],
                  br(`${a}_n + ${b} = ${a * m + b}`, `_n = {${a * m}|${a}} = ${m}`)
                ),
                C(
                  'Un élève calcule le prix de 10 km en multipliant u~1 par 10. Que faut-il lui dire ?',
                  'Il compte dix fois le prix fixe',
                  ['Il oublie le prix fixe', 'Son calcul est juste', 'Il compte un kilomètre de trop'],
                  `u~1 contient déjà le prix fixe de ${b} €. Le bon calcul est ${a} × 10 + ${b} = ${10 * a + b}.`
                )
              ]
            };
          }
        ],
        [
          4,
          () => {
            const a = R(3, 8) * 5,
              n = R(7, 10),
              V = a * (n + R(3, 5)),
              z = V / a;
            return {
              i: `Une citerne contient ${V} litres d'eau. On retire ${a} litres chaque jour. On note u~n le volume restant, en litres, à la fin du jour _n.`,
              q: [
                X(
                  'Écrire la formule qui donne u~n.',
                  (f?: any) => [`u~n = ${f(V)} − ${f(a)}_n`],
                  `Au bout de _n jours, on a retiré ${a} × _n litres.`
                ),
                N(`Calculer le volume restant à la fin du jour ${n}.`, V - a * n, `u~${n} = ${V} − ${a} × ${n} = ${V - a * n}`, [], { unit: 'L' }),
                X(
                  'Étudier le sens de variation avec la fonction affine associée.',
                  (f?: any) => [
                    `_f(_x) = ${f(-a)}_x + ${V}`,
                    `Le coefficient directeur est ${f.s('négatif', ['positif', 'négatif', 'nul'], 1)}.`,
                    `La suite est ${f.s(SV[1], SV, 1)}.`
                  ],
                  `${V} − ${a}_n = −${a}_n + ${V}. Le coefficient −${a} est négatif.`
                ),
                X(
                  'Trouver le jour où la citerne est vide.',
                  (f?: any) => [`${a}_n = ${f(V)}`, `La citerne est vide à la fin du jour ${f(z)}.`],
                  `${V} − ${a}_n = 0, donc _n = {${V}|${a}} = ${z}`
                ),
                X(
                  'Décrire le nuage de points de cette suite.',
                  (f?: any) => [`Le premier point a pour coordonnées (1 ; ${f(V - a)}).`, `Le point d'ordonnée 0 a pour abscisse ${f(z)}.`],
                  `u~1 = ${V} − ${a} = ${V - a} et u~${z} = 0`
                )
              ]
            };
          }
        ]
      ]
    };
    const MI2: any = {
      1: [
        [
          0,
          () => {
            const a = R(15, 40),
              r = R(4, 9),
              L = ar(a, r, 4),
              c = pick([
                ['Une personne note ses économies, en €, à la fin de chaque semaine.', 'semaine', '€'],
                ["On mesure la hauteur d'une plante, en cm, à la fin de chaque semaine.", 'semaine', 'cm']
              ]);
            return {
              i: `${c[0]}${don(pt_(L))}L'évolution reste la même les semaines suivantes. On note u~n la valeur de la semaine _n.`,
              q: [
                X(
                  'Calculer les différences.',
                  (f?: any) => [`u~2 − u~1 = ${f(r)}`, `u~3 − u~2 = ${f(r)}`, `u~4 − u~3 = ${f(r)}`],
                  br(`${L[1]} − ${L[0]} = ${r}`, `${L[2]} − ${L[1]} = ${r}`, `${L[3]} − ${L[2]} = ${r}`)
                ),
                X(
                  'Décrire la suite.',
                  (f?: any) => [`La suite est arithmétique, de premier terme ${f(a)} et de raison ${f(r)}.`, `Elle est ${f.s(SV[0], SV, 1)}.`],
                  `On ajoute toujours ${r}, un nombre positif.`
                ),
                X(
                  'Calculer les deux termes suivants.',
                  (f?: any) => [`u~5 = ${f(a + 4 * r)}`, `u~6 = ${f(a + 5 * r)}`],
                  br(`u~5 = ${L[3]} + ${r} = ${a + 4 * r}`, `u~6 = ${a + 4 * r} + ${r} = ${a + 5 * r}`)
                ),
                X(
                  'Calculer u~12 sans calculer tous les termes.',
                  (f?: any) => [`u~12 = ${a} + ${f(11)} × ${r}`, `u~12 = ${f(a + 11 * r)}`],
                  cor(a, r, 12)
                )
              ]
            };
          }
        ],
        [
          1,
          () => {
            const a = R(20, 45),
              r = R(6, 14),
              n = R(6, 9);
            return {
              i: `La location d'une remorque coûte ${a} € le premier jour, puis ${r} € par jour supplémentaire. On note u~n le prix, en €, d'une location de _n jours.`,
              q: [
                X(
                  'Donner le premier terme et la raison de cette suite arithmétique.',
                  (f?: any) => [`u~1 = ${f(a)}`, `_r = ${f(r)}`],
                  "Le premier terme est le prix d'un jour. La raison est le prix ajouté pour chaque jour supplémentaire."
                ),
                X(
                  'Calculer le prix de 2 jours et de 3 jours.',
                  (f?: any) => [`u~2 = ${f(a + r)}`, `u~3 = ${f(a + 2 * r)}`],
                  br(`${a} + ${r} = ${a + r}`, `${a + r} + ${r} = ${a + 2 * r}`)
                ),
                X('Écrire u~n en fonction de _n.', (f?: any) => [`u~n = ${f(a)} + (_n − 1) × ${f(r)}`], 'u~n = u~1 + (_n − 1) × _r'),
                N(`Calculer le prix d'une location de ${n} jours.`, tn(a, r, n), cor(a, r, n), [], { unit: '€' })
              ]
            };
          }
        ],
        [
          3,
          () => {
            const r = R(1, 2),
              a = R(1, 4),
              L = ar(a, r, 4),
              n = R(10, 20);
            return {
              i: "Ce nuage de points représente les premiers termes d'une suite arithmétique (u~n).",
              f: nu_(L).html,
              q: [
                X(
                  'Lire les termes sur le graphique.',
                  (f?: any) => [`u~1 = ${f(L[0])}`, `u~2 = ${f(L[1])}`, `u~4 = ${f(L[3])}`],
                  "Le terme est l'ordonnée du point."
                ),
                X(
                  'Calculer la raison, puis conclure.',
                  (f?: any) => [`_r = u~2 − u~1 = ${f(r)}`, `La suite est ${f.s(SV[0], SV, 1)}.`],
                  `${L[1]} − ${L[0]} = ${r}. La raison est positive.`
                ),
                X(
                  'Trouver les coordonnées du point suivant.',
                  (f?: any) => [`(${f(5)} ; ${f(a + 4 * r)})`],
                  `Le rang suivant est 5 et u~5 = ${L[3]} + ${r} = ${a + 4 * r}.`
                ),
                N(`Calculer u~${n}.`, tn(a, r, n), cor(a, r, n))
              ]
            };
          }
        ]
      ],
      2: [
        [
          1,
          () => {
            const a = R(14, 24),
              r = R(2, 4),
              n = R(12, 18),
              k = R(6, 9);
            return {
              i: `Un théâtre a ${a} fauteuils au rang 1. Chaque rang compte ${r} fauteuils de plus que le rang précédent. On note u~n le nombre de fauteuils du rang _n.`,
              q: [
                X('Écrire u~n en fonction de _n.', (f?: any) => [`u~n = ${f(a)} + (_n − 1) × ${f(r)}`], `Premier terme : ${a}. Raison : ${r}.`),
                N(`Calculer le nombre de fauteuils du rang ${n}.`, tn(a, r, n), cor(a, r, n)),
                X(
                  "Développer, puis réduire l'expression de u~n.",
                  (f?: any) => [`u~n = ${f(r)}_n + ${f(a - r)}`],
                  br(`(_n − 1) × ${r} = ${r}_n − ${r}`, `${a} − ${r} = ${a - r}`)
                ),
                X(
                  `Un rang compte ${tn(a, r, k)} fauteuils. Trouver son numéro.`,
                  (f?: any) => [`(_n − 1) × ${r} = ${tn(a, r, k)} − ${a} = ${f((k - 1) * r)}`, `_n − 1 = ${f(k - 1)}`, `_n = ${f(k)}`],
                  `_n − 1 = {${(k - 1) * r}|${r}} = ${k - 1}, donc _n = ${k}`
                )
              ]
            };
          }
        ],
        [
          3,
          () => {
            const r = pick([3, 4, 5]),
              n = R(8, 11),
              a = r * (n + R(4, 8));
            return {
              i: `Une bougie mesure ${a} mm après une heure. Ensuite, elle perd ${r} mm par heure. On note u~n sa hauteur, en mm, après _n heures.`,
              q: [
                X(
                  'Donner le premier terme et la raison.',
                  (f?: any) => [`u~1 = ${f(a)}`, `_r = ${f(-r)}`],
                  'La hauteur diminue : la raison est négative.'
                ),
                X(
                  'Donner le sens de variation et la forme du nuage de points.',
                  (f?: any) => [
                    `La suite est ${f.s(SV[1], SV, 1)}.`,
                    `Les points sont ${f.s('alignés', ['alignés', 'placés sur une courbe', 'à la même hauteur'], 1)}.`
                  ],
                  "La raison est négative. Les points d'une suite arithmétique sont toujours alignés."
                ),
                N(`Calculer la hauteur après ${n} heures.`, tn(a, -r, n), cor(a, -r, n), [], { unit: 'mm' }),
                X(
                  'Compléter la forme réduite.',
                  (f?: any) => [`u~n = ${f(-r)}_n + ${f(a + r)}`],
                  br(`u~n = ${a} − ${r}(_n − 1)`, `u~n = ${a} − ${r}_n + ${r} = −${r}_n + ${a + r}`)
                ),
                X(
                  "Après combien d'heures la hauteur est-elle égale à 0 mm ?",
                  (f?: any) => [`${r}_n = ${f(a + r)}`, `_n = ${f((a + r) / r)}`],
                  `−${r}_n + ${a + r} = 0, donc _n = {${a + r}|${r}} = ${(a + r) / r}`
                )
              ]
            };
          }
        ],
        [
          4,
          () => {
            const a = R(20, 40),
              r = pick([6, 7, 9]),
              k = R(8, 12),
              u = tn(a, r, k),
              S_ = u + R(1, r - 1);
            return {
              i: `Une association compte ${a} adhérents à la fin du mois 1. Elle gagne ${r} adhérents chaque mois. Elle changera de local quand elle aura plus de ${S_} adhérents. On note u~n le nombre d'adhérents à la fin du mois _n.`,
              q: [
                X(
                  'Donner la nature de la suite.',
                  (f?: any) => [`La suite est arithmétique, de raison ${f(r)}.`, `Son premier terme est ${f(a)}.`],
                  `On ajoute ${r} chaque mois.`
                ),
                N(`Calculer u~${k}.`, u, cor(a, r, k)),
                N(`Calculer u~${k + 1}.`, u + r, cor(a, r, k + 1)),
                X(
                  "Trouver le mois où l'association changera de local.",
                  (f?: any) => [`À la fin du mois ${f(k)}, le seuil n'est pas encore dépassé.`, `Il est dépassé à la fin du mois ${f(k + 1)}.`],
                  `u~${k} = ${u} ⩽ ${S_} et u~${k + 1} = ${u + r} &gt; ${S_}`
                )
              ]
            };
          }
        ]
      ],
      3: [
        [
          2,
          () => {
            const p = R(3, 5),
              q = p + R(4, 6),
              r = R(3, 8),
              a = R(10, 30),
              n = R(20, 30),
              A = tn(a, r, p),
              B_ = tn(a, r, q);
            return {
              i: `Une entreprise fabrique chaque semaine un nombre d'objets qui augmente toujours de la même quantité. Elle fabrique ${A} objets la semaine ${p} et ${B_} objets la semaine ${q}. On note u~n le nombre d'objets de la semaine _n.`,
              q: [
                X(
                  'Calculer la raison.',
                  (f?: any) => [
                    `La raison est ajoutée ${f(q - p)} fois entre les semaines ${p} et ${q}.`,
                    `_r = {${B_} − ${A}|${f(q - p)}} = ${f(r)}`
                  ],
                  `{${B_ - A}|${q - p}} = ${r}`
                ),
                X(
                  'Retrouver le premier terme.',
                  (f?: any) => [`u~1 = ${A} − ${f(p - 1)} × ${f(r)} = ${f(a)}`],
                  `Pour revenir de la semaine ${p} à la semaine 1, on enlève ${p - 1} fois la raison.`
                ),
                X(
                  'Écrire la forme réduite de u~n.',
                  (f?: any) => [`u~n = ${f(r)}_n + ${f(a - r)}`],
                  `u~n = ${a} + (_n − 1) × ${r} = ${r}_n + ${a - r}`
                ),
                N(`Prévoir le nombre d'objets de la semaine ${n}.`, tn(a, r, n), cor(a, r, n))
              ]
            };
          }
        ],
        [
          4,
          () => {
            const r = pick([40, 50, 80]),
              a = R(10, 20) * 10,
              k = R(9, 13),
              S_ = tn(a, r, k) + pick([10, 20, 30]),
              x = (S_ - a) / r + 1;
            return {
              i: `Une personne veut acheter un vélo à ${nf(S_)} €. Elle a ${a} € d'économies à la fin du mois 1 et ajoute ${r} € chaque mois. On note u~n ses économies, en €, à la fin du mois _n.`,
              q: [
                X(
                  "Écrire l'équation qui permet de savoir quand elle a exactement le prix du vélo.",
                  (f?: any) => [`${f(a)} + (_x − 1) × ${f(r)} = ${f(S_)}`],
                  'On remplace u~n par le prix du vélo.'
                ),
                X(
                  `Résoudre l'équation ${a} + (_x − 1) × ${r} = ${nf(S_)}.`,
                  (f?: any) => [`_x − 1 = {${f(S_ - a)}|${r}} = ${f(x - 1)}`, `_x = ${f(x)}`],
                  br(`${nf(S_)} − ${a} = ${nf(S_ - a)}`, `_x = ${nf(x - 1)} + 1 = ${nf(x)}`)
                ),
                X(
                  "Trouver le premier mois où l'achat est possible.",
                  (f?: any) => [`Elle peut acheter le vélo à la fin du mois ${f(k + 1)}.`],
                  `Le rang est un entier. Le premier entier après ${nf(x)} est ${k + 1}.`
                ),
                X(
                  'Vérifier avec deux termes.',
                  (f?: any) => [`u~${k} = ${f(tn(a, r, k))}`, `u~${k + 1} = ${f(tn(a, r, k + 1))}`],
                  `${nf(tn(a, r, k))} &lt; ${nf(S_)} et ${nf(tn(a, r, k + 1))} &gt; ${nf(S_)}`
                ),
                N(
                  "Calculer la somme qu'il lui restera après l'achat.",
                  tn(a, r, k + 1) - S_,
                  `${nf(tn(a, r, k + 1))} − ${nf(S_)} = ${tn(a, r, k + 1) - S_}`,
                  [],
                  { unit: '€' }
                )
              ]
            };
          }
        ],
        [
          3,
          () => {
            const r = R(3, 5),
              s = r + R(2, 4),
              k = R(6, 9),
              b = R(10, 20),
              a = b + (s - r) * (k - 1);
            return {
              i: `Deux villages comptent leurs arbres plantés chaque année.${don(`Village A : ${a} arbres l'année 1, puis ${r} de plus chaque année<br>Village B : ${b} arbres l'année 1, puis ${s} de plus chaque année`)}On note u~n et v~n le nombre d'arbres plantés l'année _n dans les villages A et B.`,
              q: [
                X(
                  'Écrire les deux formes réduites.',
                  (f?: any) => [`u~n = ${f(r)}_n + ${f(a - r)}`, `v~n = ${f(s)}_n + ${f(b - s)}`],
                  br(`u~n = ${a} + (_n − 1) × ${r} = ${r}_n + ${a - r}`, `v~n = ${b} + (_n − 1) × ${s} = ${s}_n ${pz(b - s)}`)
                ),
                X(
                  "Comparer les villages l'année 3.",
                  (f?: any) => [
                    `u~3 = ${f(tn(a, r, 3))}`,
                    `v~3 = ${f(tn(b, s, 3))}`,
                    `Le village ${f.s('A', ['A', 'B'], 1)} plante le plus d'arbres.`
                  ],
                  br(`u~3 = ${a} + 2 × ${r} = ${tn(a, r, 3)}`, `v~3 = ${b} + 2 × ${s} = ${tn(b, s, 3)}`)
                ),
                X(
                  "Trouver l'année où les deux villages plantent le même nombre d'arbres.",
                  (f?: any) => [`${s - r}_n = ${f(a - r - b + s)}`, `_n = ${f(k)}`],
                  br(`${r}_n + ${a - r} = ${s}_n ${pz(b - s)}`, `${a - r - b + s} = ${s - r}_n`, `_n = ${k}`)
                ),
                X(
                  'Vérifier, puis conclure.',
                  (f?: any) => [
                    `u~${k} = ${f(tn(a, r, k))}`,
                    `v~${k} = ${f(tn(b, s, k))}`,
                    `À partir de l'année ${f(k + 1)}, le village B plante le plus d'arbres.`
                  ],
                  `Les deux termes de rang ${k} sont égaux. Ensuite, le village B augmente plus vite.`
                )
              ]
            };
          }
        ]
      ]
    };
    const MI3: any = {
      1: [
        [
          1,
          () => {
            const a = R(5, 15),
              r = R(2, 5),
              n = 8,
              L = ar(a, r, n),
              t = L[0] + L[7];
            return {
              i: `Une personne fait du vélo pendant 8 jours. Voici les distances, en km :${don(pt_(L))}Ces nombres sont les termes d'une suite arithmétique (u~n).`,
              q: [
                X(
                  'Décrire la liste.',
                  (f?: any) => [`Nombre de termes : ${f(n)}`, `Premier terme : ${f(L[0])}`, `Dernier terme : ${f(L[7])}`],
                  'On compte un terme par jour.'
                ),
                X(
                  'Associer les termes deux par deux.',
                  (f?: any) => [`u~1 + u~8 = ${f(t)}`, `u~2 + u~7 = ${f(t)}`, `u~3 + u~6 = ${f(t)}`, `u~4 + u~5 = ${f(t)}`],
                  `Chaque paire donne ${t}.`
                ),
                X('Calculer la distance totale avec les paires.', (f?: any) => [`${f(4)} × ${f(t)} = ${f(4 * t)} km`], `Il y a 4 paires de ${t} km.`),
                X(
                  'Retrouver ce résultat avec la formule.',
                  (f?: any) => [`_S = {${f(n)} × (${f(L[0])} + ${f(L[7])})|2} = ${f(4 * t)}`],
                  cs(n, L[0], L[7])
                )
              ]
            };
          }
        ],
        [
          2,
          () => {
            const a = R(8, 15),
              r = R(2, 4),
              n = 10,
              b = tn(a, r, n);
            return {
              i: `Un jardin compte 10 rangées de fleurs. La première rangée contient ${a} fleurs. Chaque rangée contient ${r} fleurs de plus que la précédente. On note u~n le nombre de fleurs de la rangée _n.`,
              q: [
                X(
                  'Calculer le nombre de fleurs des rangées 2 et 3.',
                  (f?: any) => [`u~2 = ${f(a + r)}`, `u~3 = ${f(a + 2 * r)}`],
                  br(`${a} + ${r} = ${a + r}`, `${a + r} + ${r} = ${a + 2 * r}`)
                ),
                X('Calculer le nombre de fleurs de la rangée 10.', (f?: any) => [`u~10 = ${a} + ${f(9)} × ${r} = ${f(b)}`], cor(a, r, n)),
                C(
                  'Que faut-il calculer pour connaître le nombre total de fleurs ?',
                  'La somme u~1 + u~2 + … + u~10',
                  ['Le terme u~10', 'La raison de la suite', 'Le produit 10 × u~10'],
                  "On réunit toutes les rangées : c'est une somme."
                ),
                X('Calculer le nombre total de fleurs.', (f?: any) => [`_S = {10 × (${f(a)} + ${f(b)})|2} = ${f(som(n, a, b))}`], cs(n, a, b))
              ]
            };
          }
        ],
        [
          2,
          () => {
            const a = R(3, 12),
              n = pick([12, 20]),
              b = a + R(4, 9) * 10;
            return {
              i: `Une suite arithmétique (u~n) vérifie :${don(`u~1 = ${a} et u~${n} = ${b}`)}On note _S la somme des ${n} premiers termes.`,
              q: [
                X(
                  'Compter les termes et les paires.',
                  (f?: any) => [`Nombre de termes : ${f(n)}`, `Nombre de paires : ${f(n / 2)}`],
                  `De u~1 à u~${n}, il y a ${n} termes.`
                ),
                N('Calculer u~1 + u~' + n + '.', a + b, `${a} + ${b} = ${a + b}`),
                N('Calculer _S.', som(n, a, b), cs(n, a, b)),
                C(
                  `Un élève trouve ${nf(n * (a + b))}. Quelle erreur a-t-il faite ?`,
                  'Il a oublié de diviser par 2',
                  ['Il a oublié le premier terme', 'Il a compté un terme de trop', 'Il a additionné au lieu de multiplier'],
                  `${n} × ${a + b} = ${nf(n * (a + b))}, puis il faut diviser par 2.`
                )
              ]
            };
          }
        ]
      ],
      2: [
        [
          0,
          () => {
            const a = R(10, 20),
              r = R(2, 4),
              n = pick([12, 14]),
              b = tn(a, r, n);
            return {
              i: `Une personne apprend des mots d'anglais : ${a} mots la semaine 1, puis, chaque semaine, ${r} mots de plus que la semaine précédente. Son programme dure ${n} semaines.`,
              q: [
                Y(
                  "Associer chaque question à ce qu'il faut chercher.",
                  [
                    ['De combien le nombre de mots augmente-t-il ?', 'La raison'],
                    [`Combien de mots apprend-elle la semaine ${n} ?`, `Le terme u~${n}`],
                    ['Combien de mots apprend-elle en tout ?', `La somme de u~1 à u~${n}`]
                  ],
                  'Une seule semaine : un terme. Toutes les semaines : une somme.'
                ),
                X('Écrire u~n en fonction de _n.', (f?: any) => [`u~n = ${f(a)} + (_n − 1) × ${f(r)}`], 'u~n = u~1 + (_n − 1) × _r'),
                N(`Calculer le nombre de mots appris la semaine ${n}.`, b, cor(a, r, n)),
                N('Calculer le nombre total de mots appris.', som(n, a, b), cs(n, a, b))
              ]
            };
          }
        ],
        [
          3,
          () => {
            const r = R(5, 8),
              n = 12,
              b = R(4, 10) * 5,
              a = b + 11 * r;
            return {
              i: `Un appareil est payé en 12 mois. La première mensualité est de ${a} €. Ensuite, chaque mensualité est inférieure de ${r} € à la précédente.`,
              q: [
                X(
                  'Donner le premier terme et la raison.',
                  (f?: any) => [`u~1 = ${f(a)}`, `_r = ${f(-r)}`],
                  'Les mensualités diminuent : la raison est négative.'
                ),
                N('Calculer la dernière mensualité.', b, cor(a, -r, n), [], { unit: '€' }),
                N('Calculer le prix total payé.', som(n, a, b), cs(n, a, b), [], { unit: '€' }),
                N("Calculer le montant moyen d'une mensualité.", (a + b) / 2, `{${nf(som(n, a, b))}|12} = ${nf((a + b) / 2)}`, [], { unit: '€' })
              ]
            };
          }
        ],
        [
          2,
          () => {
            const r = R(2, 6),
              c = R(3, 10),
              n = pick([15, 20]),
              a = r + c,
              b = r * n + c;
            return {
              i: `Une suite est définie par :${don(`u~n = ${r}_n + ${c}`)}`,
              q: [
                X(
                  'Donner la nature de cette suite.',
                  (f?: any) => [`Elle est arithmétique, de raison ${f(r)}.`, `Son premier terme est ${f(a)}.`],
                  br("La forme _r_n + _b est celle d'une suite arithmétique.", `u~1 = ${r} + ${c} = ${a}`)
                ),
                N(`Calculer u~${n}.`, b, `u~${n} = ${r} × ${n} + ${c} = ${b}`),
                N(`Calculer la somme des ${n} premiers termes.`, som(n, a, b), cs(n, a, b)),
                X(
                  `Calculer la somme des ${n + 1} premiers termes, sans refaire tout le calcul.`,
                  (f?: any) => [`u~${n + 1} = ${f(b + r)}`, `Nouvelle somme : ${f(som(n, a, b) + b + r)}`],
                  br(`u~${n + 1} = ${b} + ${r} = ${b + r}`, `${nf(som(n, a, b))} + ${b + r} = ${nf(som(n, a, b) + b + r)}`)
                )
              ]
            };
          }
        ]
      ],
      3: [
        [
          3,
          () => {
            const n = pick([10, 12]),
              a = R(15, 25),
              r = R(2, 5),
              b = tn(a, r, n),
              S_ = som(n, a, b);
            return {
              i: `Une tribune compte ${n} rangées et ${S_} places en tout. La première rangée a ${a} places. Le nombre de places augmente toujours de la même quantité d'une rangée à la suivante.`,
              q: [
                X(
                  'Retrouver le nombre de places de la dernière rangée.',
                  (f?: any) => [`u~1 + u~${n} = {2 × ${S_}|${n}} = ${f(a + b)}`, `u~${n} = ${f(b)}`],
                  br(`${n} × (u~1 + u~${n}) = ${2 * S_}`, `u~${n} = ${a + b} − ${a} = ${b}`)
                ),
                X('Calculer la raison.', (f?: any) => [`_r = {${f(b - a)}|${f(n - 1)}} = ${f(r)}`], `{${b} − ${a}|${n} − 1} = ${r}`),
                N('Calculer le nombre de places de la rangée 5.', tn(a, r, 5), cor(a, r, 5)),
                N('Calculer le nombre de places des 5 premières rangées réunies.', som(5, a, tn(a, r, 5)), cs(5, a, tn(a, r, 5)))
              ]
            };
          }
        ],
        [
          3,
          () => {
            const n = 12,
              r = pick([5, 10]),
              a = R(3, 5) * 10,
              b = tn(a, r, n),
              A = som(n, a, b),
              m = Math.round(A / n / 5) * 5 + 5;
            return {
              i: `Un magasin propose deux façons de payer un canapé en 12 mois.${don(`Offre 1 : ${a} € le mois 1, puis ${r} € de plus chaque mois<br>Offre 2 : ${m} € chaque mois`)}`,
              q: [
                X(
                  'Donner la raison de la suite des paiements pour chaque offre.',
                  (f?: any) => [`Offre 1 : _r = ${f(r)}`, `Offre 2 : _r = ${f(0)}`],
                  "Avec l'offre 2, le paiement ne change pas : la suite est constante."
                ),
                N("Calculer le dernier paiement de l'offre 1.", b, cor(a, r, n), [], { unit: '€' }),
                X(
                  'Calculer le prix total de chaque offre.',
                  (f?: any) => [`Offre 1 : ${f(A)} €`, `Offre 2 : ${f(12 * m)} €`],
                  br(cs(n, a, b), `Offre 2 : 12 × ${m} = ${nf(12 * m)}`)
                ),
                X(
                  'Comparer les prix totaux des deux offres.',
                  (f?: any) => [
                    `L'offre ${f.s(A < 12 * m ? '1' : '2', ['1', '2'], 1)} coûte le moins cher.`,
                    `L'économie est de ${f(Math.abs(12 * m - A))} €.`
                  ],
                  `${nf(Math.max(A, 12 * m))} − ${nf(Math.min(A, 12 * m))} = ${nf(Math.abs(12 * m - A))}`
                )
              ]
            };
          }
        ],
        [
          2,
          () => {
            const a = R(6, 15),
              r = R(3, 6),
              n = R(12, 18),
              b = tn(a, r, n),
              S_ = som(n, a, b);
            return {
              i: `On considère la somme :${don(`_S = ${a} + ${a + r} + ${a + 2 * r} + … + ${b}`)}Les nombres ajoutés sont les termes d'une suite arithmétique.`,
              q: [
                X('Donner le premier terme et la raison.', (f?: any) => [`u~1 = ${f(a)}`, `_r = ${f(r)}`], `${a + r} − ${a} = ${r}`),
                X(
                  'Trouver le nombre de termes.',
                  (f?: any) => [`(_n − 1) × ${r} = ${b} − ${a} = ${f(b - a)}`, `_n = ${f(n)}`],
                  `_n − 1 = {${b - a}|${r}} = ${n - 1}, donc _n = ${n}`
                ),
                N('Calculer _S.', S_, cs(n, a, b)),
                N(`On enlève le premier terme. Calculer la somme des termes qui restent.`, S_ - a, `${nf(S_)} − ${a} = ${nf(S_ - a)}`)
              ]
            };
          }
        ]
      ]
    };
    /* ---------- Partie 1 ---------- */
    serieV(
      'ss1',
      'Découvrir les suites',
      [
        'Repérer un rang et un terme',
        "Utiliser la notation d'une suite",
        'Calculer avec une formule',
        'Étudier le sens de variation',
        'Lire et construire un nuage de points'
      ],
      [
        [
          0,
          () => {
            const u = li(6),
              k = R(2, 6);
            return X(
              `On considère la suite : ${pt_(u)}. Compléter.`,
              (f?: any) => [`Le premier terme est ${f(u[0])}.`, `Le terme de rang 4 est ${f(u[3])}.`, `Le terme ${u[k - 1]} a pour rang ${f(k)}.`],
              `On numérote les termes à partir de 1. Le terme ${u[k - 1]} est à la place ${k}.`
            );
          }
        ],
        [
          1,
          () => {
            const u = li(5),
              c = REL(),
              k = pick([1, 3, 4]);
            return X(
              `${c.p} Voici les résultats, dans l'ordre : ${pt_(u)}. On note u~n le nombre de ${c.q} ${du(c.j)} _n. Compléter.`,
              (f?: any) => [`u~2 = ${f(u[1])}`, `u~5 = ${f(u[4])}`, `Le résultat ${u[k - 1]} est celui ${du(c.j)} ${f(k)}.`],
              br(`u~2 est le deuxième nombre : ${u[1]}.`, `u~5 est le cinquième nombre : ${u[4]}.`, `Le nombre ${u[k - 1]} est à la place ${k}.`)
            );
          }
        ],
        [
          1,
          () => {
            const k = R(3, 9);
            return Y(
              'Associer chaque notation à sa signification.',
              [
                ['u~1', 'Le premier terme'],
                [`u~${k}`, `Le terme de rang ${k}`],
                ['u~[_n + 1]', 'Le terme qui suit u~n'],
                ['u~n + 1', 'Le terme u~n, augmenté de 1']
              ],
              "Quand le calcul est dans l'indice, il porte sur le rang. Sinon, il porte sur la valeur du terme."
            );
          }
        ],
        [
          1,
          () => {
            const u = li(6),
              k = R(2, 5);
            return X(
              `Une suite commence par ${pt_(u)}. Donner la valeur de chaque expression.`,
              (f?: any) => [`u~[${k} + 1] = ${f(u[k])}`, `u~${k} + 1 = ${f(u[k - 1] + 1)}`],
              br(`u~[${k} + 1] = u~${k + 1} = ${u[k]}`, `u~${k} + 1 = ${u[k - 1]} + 1 = ${u[k - 1] + 1}`)
            );
          }
        ],
        [
          0,
          () => {
            const c = REL(),
              k = R(6, 12),
              v = R(20, 90);
            return X(
              `${c.p} On note u~n le nombre de ${c.q} ${du(c.j)} _n. Pour ${c.j === 'semaine' ? 'la semaine' : 'le ' + c.j} ${k}, le résultat est ${v}. Compléter.`,
              (f?: any) => [`Le rang est ${f(k)}.`, `Le terme est ${f(v)}.`, `Le terme suivant se note _u avec l'indice ${f(k + 1)}.`],
              br(`On écrit u~${k} = ${v}.`, `Le terme suivant est u~${k + 1}.`)
            );
          }
        ],
        [
          2,
          () => {
            const a = R(3, 9),
              b = R(2, 15),
              n = R(6, 12);
            return X(
              `Une suite est définie par u~n = ${a}_n + ${b}. Calculer u~${n} étape par étape.`,
              (f?: any) => [`u~${n} = ${a} × ${f(n)} + ${b}`, `u~${n} = ${f(a * n)} + ${b}`, `u~${n} = ${f(a * n + b)}`],
              pas(`u~${n}`, `${a} × ${n} + ${b}`, `${a * n} + ${b}`, a * n + b)
            );
          }
        ],
        [
          2,
          () => {
            const a = R(2, 7),
              b = R(1, 9);
            return X(
              `Une suite est définie par u~n = ${a}_n ${pz(-b)}. Compléter le tableau.`,
              (f?: any) => [
                tableau(
                  '_n',
                  'u~n',
                  [1, 2, 3, 4].map((n?: any) => [n, f(a * n - b)])
                )
              ],
              [1, 2, 3, 4].map((n?: any) => `u~${n} = ${a} × ${n} − ${b} = ${nf(a * n - b)}`).join('<br>')
            );
          }
        ],
        [
          2,
          () => {
            const n = R(4, 9),
              b = R(3, 20);
            return X(
              `Une suite est définie par u~n = _n^{2} + ${b}. Calculer u~${n}.`,
              (f?: any) => [`${n}^{2} = ${f(n * n)}`, `u~${n} = ${f(n * n + b)}`],
              pas(`u~${n}`, `${n}^{2} + ${b}`, `${n * n} + ${b}`, n * n + b)
            );
          }
        ],
        [
          3,
          () => {
            const a = R(5, 20),
              c: any[] = [ar(a, R(2, 6), 5), ar(a + 40, -R(3, 7), 5), Array(5).fill(a + 7), [a, a + 6, a + 2, a + 9, a + 4]],
              o = shuffle([0, 1, 2, 3]).slice(0, 3);
            return X(
              'Indiquer le sens de variation de chaque suite.',
              (f?: any) => o.map((k?: any) => `${pt_(c[k])} : ${f.s(SN[k], SN, 1)}`),
              o
                .map(
                  (k?: any) =>
                    `${pt_(c[k])} : ${['chaque terme est supérieur au précédent', 'chaque terme est inférieur au précédent', 'tous les termes sont égaux', 'les termes augmentent, puis diminuent, puis augmentent encore'][k]}.`
                )
                .join('<br>')
            );
          }
        ],
        [
          3,
          () => {
            const k = R(2, 4),
              u: any[] = [R(5, 15)];
            for (let i = 1; i < 6; i++) u.push(i === k ? u[i - 1] - R(2, 4) : u[i - 1] + R(3, 7));
            return X(
              `La suite ${pt_(u)} n'est pas croissante. Entre quels rangs les termes diminuent-ils ?`,
              (f?: any) => [`Les termes diminuent entre le rang ${f(k)} et le rang ${f(k + 1)}.`, `La diminution est de ${f(u[k - 1] - u[k])}.`],
              br(`u~${k} = ${u[k - 1]} et u~${k + 1} = ${u[k]}`, `${u[k - 1]} − ${u[k]} = ${u[k - 1] - u[k]}`)
            );
          }
        ],
        [
          4,
          () => {
            const L = pts6(),
              k = pick([1, 3, 5]);
            return X(
              'Ce nuage de points représente une suite (u~n). Lire le graphique, puis compléter.',
              (f?: any) => [`u~2 = ${f(L[1])}`, `u~4 = ${f(L[3])}`, `Le terme ${L[k - 1]} a pour rang ${f(k)}.`],
              "L'abscisse d'un point est le rang. Son ordonnée est la valeur du terme.",
              [],
              { fig: nu_(L).html }
            );
          }
        ],
        [
          4,
          () => {
            const L = pts6(),
              k = R(2, 5);
            if (L[k - 1] === k) L[k - 1] = k + 4 > 9 ? k - 1 : k + 4;
            return Z(
              `Une suite commence par ${pt_(L)}. Placer le point qui représente le terme de rang ${k}.`,
              nuage({ x0: 0, x1: 6, y0: 0, y1: 10, u: 17 }),
              [k, L[k - 1]],
              `Le terme de rang ${k} est ${L[k - 1]} : le point a pour coordonnées (${k} ; ${L[k - 1]}).`
            );
          }
        ]
      ],
      [
        [
          0,
          () => {
            const u = li(7),
              i = R(1, 3),
              j = R(5, 7);
            u[j - 1] = u[i - 1];
            return X(
              `On considère la suite : ${pt_(u)}. Compléter.`,
              (f?: any) => [
                `La liste contient ${f(7)} termes.`,
                `Le nombre ${u[i - 1]} est le terme de rang ${f(i)} et aussi celui de rang ${f(j)}.`,
                `Le terme placé juste avant u~5 est ${f(u[3])}.`
              ],
              br(`Le nombre ${u[i - 1]} est aux places ${i} et ${j}.`, `Le terme placé juste avant u~5 est u~4 = ${u[3]}.`)
            );
          }
        ],
        [
          1,
          () => {
            const k = R(6, 12),
              v = R(6, 30) * 10,
              [s, t, o] = pick([
                [
                  'Un parc compte ses visiteurs chaque jour. On note u~n le nombre de visiteurs du jour _n.',
                  (a?: any, b?: any) => `Le jour ${a}, le parc a reçu ${b} visiteurs`,
                  [
                    (a?: any, b?: any) => `En ${a} jours, le parc a reçu ${b} visiteurs en tout`,
                    (a?: any, b?: any) => `Le nombre de visiteurs a augmenté de ${b} en ${a} jours`
                  ]
                ],
                [
                  'Une chaîne compte ses nouveaux abonnés chaque semaine. On note u~n le nombre de nouveaux abonnés de la semaine _n.',
                  (a?: any, b?: any) => `La semaine ${a}, la chaîne a gagné ${b} abonnés`,
                  [
                    (a?: any, b?: any) => `En ${a} semaines, la chaîne a gagné ${b} abonnés en tout`,
                    (a?: any, b?: any) => `La chaîne gagne ${b} abonnés toutes les ${a} semaines`
                  ]
                ],
                [
                  'Une salle compte les billets vendus chaque soir. On note u~n le nombre de billets du soir _n.',
                  (a?: any, b?: any) => `Le soir ${a}, la salle a vendu ${b} billets`,
                  [
                    (a?: any, b?: any) => `En ${a} soirs, la salle a vendu ${b} billets en tout`,
                    (a?: any, b?: any) => `La salle vend ${b} billets de plus au bout de ${a} soirs`
                  ]
                ]
              ]);
            return C(
              `${s} Que signifie l'égalité u~${k} = ${v} ?`,
              t(k, v),
              [t(v, k), o[0](k, v), o[1](k, v)],
              `Le rang ${k} indique le moment. Le terme ${v} est la valeur pour ce moment seulement.`
            );
          }
        ],
        [
          1,
          () => {
            const k = R(8, 15),
              u = li(3, 30, 90);
            return X(
              `On sait que u~${k} = ${u[0]}, u~${k + 1} = ${u[1]} et u~${k + 2} = ${u[2]}. Donner la valeur de chaque expression pour _n = ${k + 1}.`,
              (f?: any) => [`u~n = ${f(u[1])}`, `u~[_n + 1] = ${f(u[2])}`, `u~n + 1 = ${f(u[1] + 1)}`],
              br(`u~n = u~${k + 1} = ${u[1]}`, `u~[_n + 1] = u~${k + 2} = ${u[2]}`, `u~n + 1 = ${u[1]} + 1 = ${u[1] + 1}`)
            );
          }
        ],
        [
          2,
          () => {
            const a = R(2, 6),
              b = R(60, 95),
              n = R(8, 12);
            return X(
              `Une suite est définie par u~n = −${a}_n + ${b}. Calculer les termes demandés.`,
              (f?: any) => [`u~1 = ${f(b - a)}`, `u~${n} = ${f(b - a * n)}`],
              br(`u~1 = −${a} × 1 + ${b} = ${b - a}`, `u~${n} = −${a} × ${n} + ${b} = −${a * n} + ${b} = ${b - a * n}`)
            );
          }
        ],
        [
          2,
          () => {
            const a = R(2, 6),
              b = R(3, 18),
              n = R(3, 6);
            return X(
              `Une suite est définie par u~n = ${a}_n^{2} − ${b}. Calculer u~${n} étape par étape.`,
              (f?: any) => [`u~${n} = ${a} × ${f(n * n)} − ${b}`, `u~${n} = ${f(a * n * n)} − ${b}`, `u~${n} = ${f(a * n * n - b)}`],
              br('Le carré se calcule avant la multiplication.', `u~${n} = ${a} × ${n * n} − ${b} = ${a * n * n} − ${b} = ${nf(a * n * n - b)}`)
            );
          }
        ],
        [
          2,
          () => {
            const a = R(8, 25),
              b = R(2, 9) * 10,
              n = R(6, 12);
            return X(
              `Une salle de sport demande ${b} € à l'inscription, puis ${a} € par mois. Le total payé, en €, après _n mois est u~n = ${a}_n + ${b}. Compléter.`,
              (f?: any) => [`Total payé après 1 mois : ${f(a + b)} €`, `Total payé après ${n} mois : ${f(a * n + b)} €`],
              br(`u~1 = ${a} × 1 + ${b} = ${a + b}`, `u~${n} = ${a} × ${n} + ${b} = ${a * n} + ${b} = ${a * n + b}`)
            );
          }
        ],
        [
          2,
          () => {
            const a = R(3, 6),
              b = R(2, 9);
            if (a === b)
              return X(
                `Une suite est définie par u~n = ${a}_n + ${b}. Calculer u~3 et u~10.`,
                (f?: any) => [`u~3 = ${f(3 * a + b)}`, `u~10 = ${f(10 * a + b)}`],
                br(`u~3 = ${3 * a} + ${b} = ${3 * a + b}`, `u~10 = ${10 * a} + ${b} = ${10 * a + b}`)
              );
            return C(
              `Une suite commence par ${pt_([1, 2, 3, 4].map((n?: any) => a * n + b))}. Quelle formule donne tous ces termes ?`,
              `u~n = ${a}_n + ${b}`,
              [`u~n = ${b}_n + ${a}`, `u~n = _n + ${a + b - 1}`, `u~n = ${a + b}_n`],
              br(
                `Au rang 1 : ${a} × 1 + ${b} = ${a + b}`,
                `Au rang 2 : ${a} × 2 + ${b} = ${2 * a + b}`,
                'Les autres formules donnent le bon premier terme, mais pas le deuxième.'
              )
            );
          }
        ],
        [
          2,
          () => {
            const a = R(2, 5),
              n = R(3, 6);
            return X(
              `Une suite est définie par u~n = ${a}_n^{2}. Pour calculer u~${n}, un élève écrit : ${a} × ${n}^{2} = ${a * n}^{2} = ${nf((a * n) ** 2)}. Corriger son calcul.`,
              (f?: any) => [`${n}^{2} = ${f(n * n)}`, `u~${n} = ${a} × ${f(n * n)} = ${f(a * n * n)}`],
              br("L'élève a multiplié avant de calculer le carré.", `Seul le rang ${n} est au carré : ${a} × ${n * n} = ${a * n * n}.`)
            );
          }
        ],
        [
          3,
          () => {
            const s = pick([1, -1]),
              a = R(3, 8),
              b = R(40, 70);
            return X(
              `Une suite est définie par u~n = ${b} ${s < 0 ? '−' : '+'} ${a}_n. Calculer les trois premiers termes, puis conclure.`,
              (f?: any) => [
                `u~1 = ${f(b + s * a)}`,
                `u~2 = ${f(b + 2 * s * a)}`,
                `u~3 = ${f(b + 3 * s * a)}`,
                `La suite semble ${f.s(s > 0 ? SV[0] : SV[1], SV, 1)}.`
              ],
              br(
                `u~1 = ${b} ${s < 0 ? '−' : '+'} ${a} = ${b + s * a}`,
                `u~2 = ${b + 2 * s * a}`,
                `u~3 = ${b + 3 * s * a}`,
                `Les termes ${s > 0 ? 'augmentent' : 'diminuent'}.`
              )
            );
          }
        ],
        [
          3,
          () => {
            const a = R(12, 60),
              k = R(15, 40),
              i = R(6, 9),
              j = R(2, 5);
            return X(
              `Une suite est constante et son premier terme est ${a}. Compléter.`,
              (f?: any) => [`u~${k} = ${f(a)}`, `u~${i} − u~${j} = ${f(0)}`],
              "Tous les termes d'une suite constante sont égaux au premier terme. La différence entre deux termes est donc égale à 0."
            );
          }
        ],
        [
          4,
          () => {
            const L = pts6(),
              m = Math.max(...L),
              k = L.indexOf(m) + 1,
              i = R(1, 4),
              d = L[i] - L[i - 1];
            return X(
              'Ce nuage de points représente une suite (u~n). Compléter.',
              (f?: any) => [
                `Le plus grand terme est ${f(m)}. Son rang est ${f(k)}.`,
                `Entre le rang ${i} et le rang ${i + 1}, le terme ${f.s(d > 0 ? 'augmente' : 'diminue', ['augmente', 'diminue'], 1)} de ${f(Math.abs(d))}.`
              ],
              br(`Le point le plus haut a pour coordonnées (${k} ; ${m}).`, `u~${i} = ${L[i - 1]} et u~${i + 1} = ${L[i]}`),
              [],
              { fig: nu_(L).html }
            );
          }
        ],
        [
          4,
          () => {
            const a = R(1, 2),
              b = R(1, 3),
              k = R(3, 4);
            return Z(
              `Une suite est définie par u~n = ${a === 1 ? '' : a}_n + ${b}. Calculer u~${k}, puis placer le point correspondant.`,
              nuage({ x0: 0, x1: 6, y0: 0, y1: 12, u: 16 }),
              [k, a * k + b],
              br(`u~${k} = ${a === 1 ? '' : a + ' × '}${k} + ${b} = ${a * k + b}`, `Le point a pour coordonnées (${k} ; ${a * k + b}).`)
            );
          }
        ]
      ],
      [
        [
          1,
          () => {
            const u = li(2, 40, 160),
              k = R(4, 9),
              d = u[1] - u[0];
            return X(
              `Une personne note son temps d'écran chaque jour, en minutes. On note u~n le temps du jour _n. On sait que u~${k} = ${u[0]} et u~${k + 1} = ${u[1]}. Compléter.`,
              (f?: any) => [
                `u~${k + 1} − u~${k} = ${f(d)}`,
                `Entre ces deux jours, le temps d'écran a ${f.s(d > 0 ? 'augmenté' : 'diminué', ['augmenté', 'diminué'], 1)} de ${f(Math.abs(d))} minutes.`
              ],
              br(`${u[1]} − ${u[0]} = ${nf(d)}`, `Le résultat est ${d > 0 ? 'positif : le temps a augmenté' : 'négatif : le temps a diminué'}.`)
            );
          }
        ],
        [
          1,
          () => {
            let u;
            do u = li(5, 10, 50);
            while (new Set([u[0], u[2], u[2] + 1, u[3]]).size < 4 || Math.abs(u[3] - u[2]) < 2);
            const L_ = [
              [u[0], 'u~1'],
              [u[2], 'u~3'],
              [u[2] + 1, 'u~3 + 1'],
              [u[3], 'u~[3 + 1]']
            ].sort((a?: any, b?: any) => a[0] - b[0]);
            return {
              q: order(
                T(`Une suite commence par ${pt_(u)}. Ranger ces expressions de la plus petite à la plus grande valeur.`),
                L_.map((z?: any) => T(z[1])),
                T(L_.map((z?: any) => `${z[1]} = ${z[0]}`).join('<br>'))
              ),
              a: []
            };
          }
        ],
        [
          2,
          () => {
            const a = R(3, 9),
              b = R(4, 25),
              n = R(7, 15);
            return X(
              `Une suite est définie par u~n = ${a}_n + ${b}. Trouver le rang du terme égal à ${a * n + b}.`,
              (f?: any) => [`${a}_n = ${a * n + b} − ${b} = ${f(a * n)}`, `_n = {${f(a * n)}|${a}} = ${f(n)}`],
              br(
                `${a}_n + ${b} = ${a * n + b}`,
                `${a}_n = ${a * n}`,
                `_n = {${a * n}|${a}} = ${n}`,
                `Vérification : ${a} × ${n} + ${b} = ${a * n + b}`
              )
            );
          }
        ],
        [
          2,
          () => {
            const a = R(2, 9),
              n = R(5, 11);
            return X(
              `Une suite est définie par u~n = ${a}_n^{2}. Trouver le rang du terme égal à ${nf(a * n * n)}.`,
              (f?: any) => [`_n^{2} = {${nf(a * n * n)}|${a}} = ${f(n * n)}`, `_n = ${f(n)}`],
              br(`_n^{2} = ${n * n}`, `Le rang est un entier positif et ${n} × ${n} = ${n * n}, donc _n = ${n}.`)
            );
          }
        ],
        [
          2,
          () => {
            const c = R(1, 9);
            return C(
              `Une suite commence par ${pt_([1, 2, 3, 4].map((n?: any) => n * n + c))}. Quelle formule donne tous ces termes ?`,
              `u~n = _n^{2} + ${c}`,
              [`u~n = 3_n ${c === 2 ? '' : pz(c - 2)}`, `u~n = (_n + ${c})^{2}`, `u~n = ${c + 1}_n`],
              br(
                `Au rang 3 : 3^{2} + ${c} = ${9 + c}`,
                `Au rang 4 : 4^{2} + ${c} = ${16 + c}`,
                'Il faut tester la formule sur plusieurs rangs, pas seulement sur le premier.'
              )
            );
          }
        ],
        [
          2,
          () => {
            const a = R(2, 5),
              b = R(3, 9),
              n = R(5, 9),
              [s, q] = pick([
                [`Un parking demande ${b} € à l'entrée, puis ${a} € par heure. On note u~n le prix, en €, pour _n heures.`, 'heures'],
                [`Une livraison coûte ${b} €, puis ${a} € par article. On note u~n le prix, en €, pour _n articles.`, 'articles'],
                [`Une fête foraine demande ${b} € à l'entrée, puis ${a} € par manège. On note u~n le prix, en €, pour _n tours de manège.`, 'tours']
              ]);
            return X(
              `${s} Écrire la formule, puis calculer un prix.`,
              (f?: any) => [`u~n = ${f(a)}_n + ${f(b)}`, `Prix pour ${n} ${q} : ${f(a * n + b)} €`],
              br(
                `Le prix qui se répète, ${a} €, est multiplié par _n. Le prix fixe, ${b} €, est ajouté une seule fois.`,
                `u~${n} = ${a} × ${n} + ${b} = ${a * n + b}`
              )
            );
          }
        ],
        [
          3,
          () => {
            const a = R(2, 7),
              b = R(50, 90),
              s = pick([1, -1]);
            return X(
              `Une suite est définie par u~n = _f(_n) avec _f(_x) = ${nf(s * a)}_x + ${b}. Étudier son sens de variation.`,
              (f?: any) => [
                `Le coefficient directeur de la droite est ${f(s * a)}.`,
                `La fonction _f est ${f.s(s > 0 ? SV[0] : SV[1], SV, 1)}.`,
                `La suite (u~n) est ${f.s(s > 0 ? SV[0] : SV[1], SV, 1)}.`,
                `Son premier terme est ${f(b + s * a)}.`
              ],
              br(
                `Le coefficient ${nf(s * a)} est ${s > 0 ? 'positif' : 'négatif'} : la fonction et la suite sont ${s > 0 ? 'croissantes' : 'décroissantes'}.`,
                `u~1 = ${nf(s * a)} + ${b} = ${b + s * a}`
              )
            );
          }
        ],
        [
          3,
          () => {
            const c = R(2, 9),
              w = (n?: any) => (n - 3) ** 2 + c;
            return X(
              `Une suite est définie par u~n = (_n − 3)^{2} + ${c}. Compléter le tableau, puis conclure.`,
              (f?: any) => [
                tableau(
                  '_n',
                  'u~n',
                  rg.map((n?: any) => [n, f(w(n))])
                ),
                `La suite est ${f.s(SN[3], SN, 1)}.`
              ],
              br(...rg.map((n?: any) => `u~${n} = ${pa(n - 3)}^{2} + ${c} = ${w(n)}`), 'Les termes diminuent, puis augmentent.')
            );
          }
        ],
        [
          4,
          () => {
            const [g, w, o] = pick([
              [`u~n = 2_n + 1`, (n?: any) => 2 * n + 1, ['u~n = _n + 2', 'u~n = 3_n', 'u~n = _n^{2} + 2']],
              ['u~n = 11 − 2_n', (n?: any) => 11 - 2 * n, ['u~n = 10 − _n', 'u~n = 9_n', 'u~n = 2_n + 7']],
              ['u~n = _n + 3', (n?: any) => n + 3, ['u~n = 4_n', 'u~n = 2_n + 2', 'u~n = 5 − _n']],
              ['u~n = 9 − _n', (n?: any) => 9 - n, ['u~n = 8_n', 'u~n = 10 − 2_n', 'u~n = _n + 7']]
            ]);
            return C(
              'Quelle formule correspond à ce nuage de points ?',
              g,
              o,
              br(`On lit u~1 = ${w(1)}, u~2 = ${w(2)} et u~3 = ${w(3)}.`, 'On teste chaque formule sur au moins deux points.'),
              [],
              { fig: nu_([1, 2, 3, 4, 5].slice(0, 4).map(w)).html }
            );
          }
        ],
        [
          4,
          () => {
            const a = R(3, 8),
              b = R(1, 12),
              k = R(5, 9),
              m = R(10, 14);
            return X(
              `Une suite définie par u~n = ${a}_n + ${b} est représentée par un nuage de points. Compléter.`,
              (f?: any) => [`Le point d'abscisse ${k} a pour ordonnée ${f(a * k + b)}.`, `Le point d'ordonnée ${a * m + b} a pour abscisse ${f(m)}.`],
              br(`u~${k} = ${a} × ${k} + ${b} = ${a * k + b}`, `${a}_n + ${b} = ${a * m + b}, donc ${a}_n = ${a * m} et _n = ${m}`)
            );
          }
        ],
        [
          0,
          () => {
            const [b, f1] = pick([
              [
                "La température d'une pièce à chaque instant de la journée",
                ['La température relevée chaque jour à midi', 'Le nombre de repas servis chaque jour', 'La note obtenue à chaque contrôle']
              ],
              [
                "La distance parcourue à chaque instant d'une course",
                ['La distance parcourue à chaque entraînement', 'Le temps mis pour chaque tour de piste', 'Le nombre de coureurs à chaque course']
              ],
              [
                "Le niveau d'eau à chaque instant pendant le remplissage d'un bassin",
                [
                  'Le nombre de bouteilles remplies chaque heure',
                  "Le relevé du compteur d'eau à la fin de chaque mois",
                  'Le nombre de douches prises chaque jour'
                ]
              ]
            ]);
            return C(
              'Trois de ces situations peuvent être décrites par une suite. Laquelle ne convient pas ?',
              b,
              f1,
              "Dans une suite, les valeurs sont numérotées 1, 2, 3, etc. Entre deux instants, il y a toujours d'autres instants : on ne peut pas les numéroter."
            );
          }
        ],
        [
          2,
          () => {
            const A = R(3, 9) * 10,
              b = R(2, 5),
              w = (n?: any) => A + b * n * n;
            return X(
              `Le nombre total de vues d'une vidéo à la fin du jour _n est modélisé par u~n = ${A} + ${b}_n^{2}. Compléter.`,
              (f?: any) => [
                `Nombre de vues à la fin du jour 4 : ${f(w(4))}`,
                `Nombre de vues à la fin du jour 10 : ${f(w(10))}`,
                `Vues gagnées entre ces deux jours : ${f(w(10) - w(4))}`
              ],
              br(`u~4 = ${A} + ${b} × 16 = ${w(4)}`, `u~10 = ${A} + ${b} × 100 = ${w(10)}`, `${w(10)} − ${w(4)} = ${w(10) - w(4)}`)
            );
          }
        ]
      ],
      MI1
    );

    /* ---------- Partie 2 ---------- */
    serieV(
      'ss2',
      'Les suites arithmétiques',
      [
        'Reconnaître une suite arithmétique',
        'Calculer un terme',
        'Trouver la raison ou le premier terme',
        'Relier la raison, le graphique et la fonction affine',
        'Trouver quand un seuil est dépassé'
      ],
      [
        [
          0,
          () => {
            const o = alea() < 0.5,
              a = R(5, 30),
              r = R(3, 9),
              L = ar(a, r, 4);
            if (!o) L[3] += R(1, 3);
            return X(
              `On considère la suite : ${pt_(L)}. Calculer les différences, puis conclure.`,
              (f?: any) => [
                `${L[1]} − ${L[0]} = ${f(r)}`,
                `${L[2]} − ${L[1]} = ${f(r)}`,
                `${L[3]} − ${L[2]} = ${f(L[3] - L[2])}`,
                `La suite ${f.s(o ? 'peut être arithmétique' : "n'est pas arithmétique", ['peut être arithmétique', "n'est pas arithmétique"], 1)}.`
              ],
              o
                ? `Les trois différences sont égales à ${r}. Les termes donnés sont ceux d'une suite arithmétique de raison ${r}.`
                : "Les différences ne sont pas toutes égales : la suite n'est pas arithmétique."
            );
          }
        ],
        [
          0,
          () => {
            const a = R(3, 40),
              r = R(3, 12);
            return X(
              'Compléter les termes de cette suite arithmétique.',
              (f?: any) => [`${a} ; ${a + r} ; ${f(a + 2 * r)} ; ${f(a + 3 * r)} ; ${f(a + 4 * r)}`],
              br(`La raison est ${a + r} − ${a} = ${r}.`, `On ajoute ${r} à chaque fois.`)
            );
          }
        ],
        [
          2,
          () => {
            const a = R(50, 90),
              r = -R(3, 9);
            return X(
              `Une suite arithmétique commence par ${pt_(ar(a, r, 4))}. Donner son premier terme et sa raison.`,
              (f?: any) => [`u~1 = ${f(a)}`, `_r = ${f(r)}`],
              br(`Le premier terme est ${a}.`, `_r = ${a + r} − ${a} = ${nf(r)}`)
            );
          }
        ],
        [
          1,
          () => {
            const a = R(30, 60),
              r = -R(3, 9);
            return X(
              `Une suite arithmétique a pour premier terme u~1 = ${a} et pour raison _r = ${nf(r)}. Calculer les termes suivants.`,
              (f?: any) => [`u~2 = ${f(a + r)}`, `u~3 = ${f(a + 2 * r)}`, `u~4 = ${f(a + 3 * r)}`],
              br(`u~2 = ${a} − ${-r} = ${a + r}`, `u~3 = ${a + r} − ${-r} = ${a + 2 * r}`, `u~4 = ${a + 2 * r} − ${-r} = ${a + 3 * r}`)
            );
          }
        ],
        [
          1,
          () => {
            const r = R(4, 12),
              v = R(40, 90),
              k = R(5, 12);
            return X(
              `Pour passer d'un terme d'une suite au suivant, on ajoute toujours ${r}. On sait que u~${k} = ${v}. Compléter.`,
              (f?: any) => [`u~[_n + 1] = u~n + ${f(r)}`, `u~${k + 1} = ${f(v + r)}`, `u~${k - 1} = ${f(v - r)}`],
              br(`Terme suivant : ${v} + ${r} = ${v + r}`, `Terme précédent : ${v} − ${r} = ${v - r}`)
            );
          }
        ],
        [
          1,
          () => {
            const a = R(5, 25),
              r = R(3, 9),
              n = R(7, 12);
            return X(
              `Une suite arithmétique a pour premier terme ${a} et pour raison ${r}. Calculer u~${n}.`,
              (f?: any) => [`De u~1 à u~${n}, la raison est ajoutée ${f(n - 1)} fois.`, `u~${n} = ${a} + ${f(n - 1)} × ${r} = ${f(tn(a, r, n))}`],
              br(`${n} − 1 = ${n - 1}`, `u~${n} = ${a} + ${(n - 1) * r} = ${tn(a, r, n)}`)
            );
          }
        ],
        [
          1,
          () => {
            const a = R(10, 40),
              r = R(2, 8),
              n = R(15, 25);
            return X(
              `On considère la suite arithmétique définie par u~n = ${a} + (_n − 1) × ${r}. Calculer u~${n} étape par étape.`,
              (f?: any) => [`u~${n} = ${a} + (${f(n)} − 1) × ${r}`, `u~${n} = ${a} + ${f((n - 1) * r)}`, `u~${n} = ${f(tn(a, r, n))}`],
              cor(a, r, n)
            );
          }
        ],
        [
          2,
          () => {
            const a = R(20, 60),
              r = R(3, 9),
              [s] = pick([
                [`Une plante mesure ${a} cm la semaine 1, puis elle grandit de ${r} cm chaque semaine. On note u~n sa taille, en cm, la semaine _n.`],
                [`Une bibliothèque a ${a} abonnés le mois 1, puis elle gagne ${r} abonnés chaque mois. On note u~n le nombre d'abonnés le mois _n.`],
                [
                  `Une collection compte ${a} timbres la semaine 1, puis elle augmente de ${r} timbres chaque semaine. On note u~n le nombre de timbres la semaine _n.`
                ]
              ]);
            return X(
              `${s} Compléter.`,
              (f?: any) => [`u~1 = ${f(a)}`, `_r = ${f(r)}`, `u~2 = ${f(a + r)}`],
              br(`Au départ : u~1 = ${a}`, `On ajoute toujours ${r} : c'est la raison.`, `u~2 = ${a} + ${r} = ${a + r}`)
            );
          }
        ],
        [
          3,
          () => {
            const o = shuffle([R(2, 9), -R(2, 9), 0]),
              s = (r?: any) => (r > 0 ? SV[0] : r < 0 ? SV[1] : SV[2]);
            return X(
              'Indiquer le sens de variation de la suite arithmétique pour chaque raison.',
              (f?: any) => o.map((r?: any) => `_r = ${nf(r)} : la suite est ${f.s(s(r), SV, 1)}.`),
              'Une raison positive fait augmenter les termes. Une raison négative les fait diminuer. Avec une raison nulle, les termes ne changent pas.'
            );
          }
        ],
        [
          3,
          () => {
            const r = R(1, 2),
              a = R(1, 3),
              L = ar(a, r, 5);
            return X(
              'Ce nuage de points représente une suite arithmétique (u~n). Compléter.',
              (f?: any) => [`u~1 = ${f(L[0])}`, `u~2 = ${f(L[1])}`, `_r = ${f(r)}`],
              `_r = u~2 − u~1 = ${L[1]} − ${L[0]} = ${r}`,
              [],
              { fig: nu_(L).html }
            );
          }
        ],
        [
          3,
          () => {
            const r = R(3, 9),
              b = R(2, 15);
            return X(
              `Une suite arithmétique est donnée par u~n = ${r}_n + ${b}. Compléter.`,
              (f?: any) => [`Sa raison est _r = ${f(r)}.`, `Son premier terme est u~1 = ${f(r + b)}.`],
              br(`La raison est le nombre placé devant _n : ${r}.`, `u~1 = ${r} × 1 + ${b} = ${r + b}`)
            );
          }
        ],
        [
          2,
          () => {
            const a = R(5, 30),
              r = R(3, 9),
              n = R(5, 9),
              z = tn(a, r, n);
            return X(
              `Dans une suite arithmétique, u~1 = ${a} et u~${n} = ${z}. Calculer la raison.`,
              (f?: any) => [
                `La raison est ajoutée ${f(n - 1)} fois.`,
                `L'écart entre les deux termes est ${z} − ${a} = ${f(z - a)}.`,
                `_r = {${f(z - a)}|${f(n - 1)}} = ${f(r)}`
              ],
              br(`${n} − 1 = ${n - 1}`, `_r = {${z - a}|${n - 1}} = ${r}`)
            );
          }
        ]
      ],
      [
        [
          0,
          () => {
            const a = R(3, 20),
              r = R(4, 9),
              k = R(0, 2),
              M_ = shuffle([
                [a, a * 2, a * 4, a * 8],
                [a, a + 1, a + 3, a + 6]
              ]);
            M_.splice(k, 0, ar(a + 2, r, 4));
            return X(
              `On donne trois suites.<br>A : ${pt_(M_[0])}<br>B : ${pt_(M_[1])}<br>C : ${pt_(M_[2])}<br>Trouver celle qui est arithmétique et donner sa raison.`,
              (f?: any) => [`La suite ${f.s('ABC'[k], ['A', 'B', 'C'], 1)} est arithmétique.`, `Sa raison est ${f(r)}.`],
              `Dans la suite ${'ABC'[k]}, les différences sont toutes égales à ${r}. Dans les deux autres, elles ne sont pas égales.`
            );
          }
        ],
        [
          2,
          () => {
            const a = R(10, 60),
              r = pick([1, -1]) * R(3, 8),
              L = ar(a + 30, r, 5);
            return X(
              'Compléter les termes manquants de cette suite arithmétique.',
              (f?: any) => [`${L[0]} ; ${f(L[1])} ; ${L[2]} ; ${f(L[3])} ; ${L[4]}`, `_r = ${f(r)}`],
              br(`De ${L[0]} à ${L[2]}, la raison est ajoutée 2 fois.`, `_r = {${L[2]} − ${L[0]}|2} = {${nf(2 * r)}|2} = ${nf(r)}`)
            );
          }
        ],
        [
          1,
          () => {
            const a = R(80, 120),
              r = -R(2, 4),
              n = R(16, 21);
            return N(`Une suite arithmétique a pour premier terme ${a} et pour raison ${nf(r)}. Calculer u~${n}.`, tn(a, r, n), cor(a, r, n));
          }
        ],
        [
          1,
          () => {
            const a = R(10, 50),
              r = R(3, 11),
              n = R(14, 22);
            return X(
              `Une suite arithmétique a pour premier terme ${a} et pour raison ${r}. Écrire u~n en fonction de _n, puis calculer u~${n}.`,
              (f?: any) => [`u~n = ${f(a)} + (_n − 1) × ${f(r)}`, `u~${n} = ${f(tn(a, r, n))}`],
              cor(a, r, n)
            );
          }
        ],
        [
          1,
          () => {
            const n = R(10, 14),
              [s, a, r, q] = pick([
                ((a?: any) => [
                  `Un forfait de location coûte ${a} € le jour 1. Chaque jour supplémentaire coûte 12 €. On note u~n le prix, en €, pour _n jours.`,
                  a,
                  12,
                  'Prix pour'
                ])(R(20, 40)),
                ((a?: any) => [
                  `Une personne court ${a} minutes la semaine 1, puis elle ajoute 5 minutes chaque semaine. On note u~n la durée, en minutes, de la semaine _n.`,
                  a,
                  5,
                  'Durée de la semaine'
                ])(R(15, 30)),
                ((a?: any) => [
                  `Une cagnotte contient ${a} € à la fin du mois 1, puis elle augmente de 15 € chaque mois. On note u~n son montant, en €, à la fin du mois _n.`,
                  a,
                  15,
                  'Montant à la fin du mois'
                ])(R(4, 9) * 10)
              ]);
            return X(
              `${s} Compléter.`,
              (f?: any) => [
                `u~1 = ${f(a)} et _r = ${f(r)}`,
                `${q} ${n}${q === 'Prix pour' ? ' jours' : ''} : ${f(tn(a, r, n))} ${q[0] === 'D' ? 'minutes' : '€'}`
              ],
              cor(a, r, n)
            );
          }
        ],
        [
          2,
          () => {
            const r = -R(2, 8),
              n = R(6, 12),
              z = R(5, 25),
              a = z - (n - 1) * r;
            return X(
              `Dans une suite arithmétique, u~1 = ${a} et u~${n} = ${z}. Calculer la raison.`,
              (f?: any) => [`u~${n} − u~1 = ${f(z - a)}`, `_r = {${f(z - a)}|${f(n - 1)}} = ${f(r)}`],
              br(`${z} − ${a} = ${nf(z - a)}`, `_r = {${nf(z - a)}|${n - 1}} = ${nf(r)}`, 'La raison est négative, car les termes diminuent.')
            );
          }
        ],
        [
          3,
          () => {
            const a = R(12, 40),
              r = R(3, 9);
            return X(
              `Une suite arithmétique est définie par u~n = ${a} + (_n − 1) × ${r}. Développer, puis réduire.`,
              (f?: any) => [`u~n = ${a} + ${r}_n − ${f(r)}`, `u~n = ${f(r)}_n + ${f(a - r)}`],
              br(`(_n − 1) × ${r} = ${r}_n − ${r}`, `${a} − ${r} = ${a - r}`)
            );
          }
        ],
        [
          3,
          () => {
            const r = R(2, 8),
              b = R(40, 90);
            return X(
              `Une suite arithmétique est donnée par u~n = −${r}_n + ${b}. Compléter.`,
              (f?: any) => [`_r = ${f(-r)}`, `u~1 = ${f(b - r)}`, `La suite est ${f.s(SV[1], SV, 1)}.`],
              br(
                `La raison est le nombre placé devant _n : −${r}.`,
                `u~1 = −${r} + ${b} = ${b - r}`,
                'La raison est négative : la suite est décroissante.'
              )
            );
          }
        ],
        [
          3,
          () => {
            const r = R(1, 2),
              a = R(1, 3),
              k = R(4, 5);
            return Z(
              `Une suite arithmétique a pour premier terme ${a} et pour raison ${r}. Placer le point qui représente u~${k}.`,
              nuage({ x0: 0, x1: 6, y0: 0, y1: 12, u: 16 }),
              [k, tn(a, r, k)],
              br(`u~${k} = ${a} + ${k - 1} × ${r} = ${tn(a, r, k)}`, `Le point a pour coordonnées (${k} ; ${tn(a, r, k)}).`)
            );
          }
        ],
        [
          4,
          () => {
            const a = R(10, 30),
              r = pick([4, 5, 8]),
              k = R(9, 16),
              S_ = tn(a, r, k) + pick([1, 2, 3]),
              x = (S_ - a) / r + 1;
            return X(
              `Une suite arithmétique a pour premier terme ${a} et pour raison ${r}. Trouver à partir de quel rang les termes dépassent ${S_}.`,
              (f?: any) => [
                `Équation à résoudre : ${a} + (_x − 1) × ${r} = ${S_}`,
                `(_x − 1) × ${r} = ${f(S_ - a)}`,
                `_x − 1 = ${f(x - 1)}`,
                `_x = ${f(x)}`,
                `Les termes dépassent ${S_} à partir du rang ${f(k + 1)}.`
              ],
              br(`_x − 1 = {${S_ - a}|${r}} = ${nf(x - 1)}`, `_x = ${nf(x)}`, `Le premier entier plus grand que ${nf(x)} est ${k + 1}.`)
            );
          }
        ],
        [
          4,
          () => {
            const a = R(20, 50),
              r = R(6, 9),
              k = R(8, 14),
              u = tn(a, r, k),
              S_ = u + R(2, r - 2);
            return X(
              `Une suite arithmétique a pour premier terme ${a} et pour raison ${r}. On cherche quand les termes dépassent ${S_}. Calculer deux termes, puis conclure.`,
              (f?: any) => [`u~${k} = ${f(u)}`, `u~${k + 1} = ${f(u + r)}`, `Le seuil ${S_} est dépassé à partir du rang ${f(k + 1)}.`],
              br(`u~${k} = ${a} + ${k - 1} × ${r} = ${u} et ${u} &lt; ${S_}`, `u~${k + 1} = ${u} + ${r} = ${u + r} et ${u + r} &gt; ${S_}`)
            );
          }
        ],
        [
          1,
          () => {
            const r = R(4, 9),
              a = R(12, 40),
              n = R(9, 15);
            return X(
              `Une suite arithmétique a pour premier terme ${a} et pour raison ${r}. Pour calculer u~${n}, un élève écrit : ${a} + ${n} × ${r} = ${a + n * r}. Corriger son calcul.`,
              (f?: any) => [`La raison est ajoutée ${f(n - 1)} fois, et non ${n} fois.`, `u~${n} = ${f(tn(a, r, n))}`],
              cor(a, r, n)
            );
          }
        ]
      ],
      [
        [
          0,
          () => {
            const b = R(2, 15);
            return C(
              `Un élève affirme : « La suite ${pt_([b, 2 * b, 4 * b, 8 * b])} est arithmétique, car il y a une règle. » Que faut-il lui répondre ?`,
              "Il a tort : on multiplie par 2, on n'ajoute pas toujours le même nombre",
              [
                'Il a raison : on ajoute toujours ' + b,
                'Il a tort : une suite arithmétique est toujours décroissante',
                'Il a raison : toute suite croissante est arithmétique'
              ],
              br(`${2 * b} − ${b} = ${b}`, `${4 * b} − ${2 * b} = ${2 * b}`, "Les différences ne sont pas égales : la suite n'est pas arithmétique.")
            );
          }
        ],
        [
          1,
          () => {
            const a = R(40, 60),
              r = R(2, 4),
              b = a - R(12, 20),
              q = r + R(2, 3),
              n = R(10, 14),
              x = tn(a, r, n),
              y = tn(b, q, n);
            if (x === y) return N(`Une suite arithmétique a pour premier terme ${a} et pour raison ${r}. Calculer u~${n}.`, x, cor(a, r, n));
            return X(
              `Deux clubs comptent leurs adhérents chaque mois.<br>Club A : ${a} adhérents le mois 1, puis ${r} de plus chaque mois.<br>Club B : ${b} adhérents le mois 1, puis ${q} de plus chaque mois.<br>Comparer les deux clubs le mois ${n}.`,
              (f?: any) => [
                `Club A : ${f(x)} adhérents`,
                `Club B : ${f(y)} adhérents`,
                `Le club ${f.s(x > y ? 'A' : 'B', ['A', 'B'], 1)} a le plus d'adhérents.`
              ],
              br(`Club A : ${a} + ${n - 1} × ${r} = ${x}`, `Club B : ${b} + ${n - 1} × ${q} = ${y}`)
            );
          }
        ],
        [
          2,
          () => {
            const p = R(3, 5),
              q = p + R(4, 7),
              r = pick([1, -1]) * R(3, 7),
              A = R(50, 80),
              B_ = A + (q - p) * r;
            return X(
              `Dans une suite arithmétique, u~${p} = ${A} et u~${q} = ${B_}. Calculer la raison.`,
              (f?: any) => [`De u~${p} à u~${q}, la raison est ajoutée ${f(q - p)} fois.`, `_r = {${B_} − ${A}|${f(q - p)}} = ${f(r)}`],
              br(`${q} − ${p} = ${q - p}`, `_r = {${nf(B_ - A)}|${q - p}} = ${nf(r)}`)
            );
          }
        ],
        [
          2,
          () => {
            const a = R(5, 40),
              r = R(3, 9),
              n = R(6, 11),
              z = tn(a, r, n);
            return X(
              `Une suite arithmétique a pour raison ${r}. On sait que u~${n} = ${z}. Retrouver le premier terme.`,
              (f?: any) => [`u~1 = ${z} − ${f(n - 1)} × ${r}`, `u~1 = ${f(a)}`],
              br(`De u~1 à u~${n}, on ajoute ${n - 1} fois ${r}. Pour revenir au premier terme, on soustrait.`, `${z} − ${(n - 1) * r} = ${a}`)
            );
          }
        ],
        [
          1,
          () => {
            const a = R(5, 30),
              r = R(4, 9),
              n = R(12, 24),
              z = tn(a, r, n);
            return X(
              `Une suite arithmétique a pour premier terme ${a} et pour raison ${r}. Quel est le rang du terme égal à ${z} ?`,
              (f?: any) => [`(_n − 1) × ${r} = ${z} − ${a} = ${f(z - a)}`, `_n − 1 = ${f(n - 1)}`, `_n = ${f(n)}`],
              br(`_n − 1 = {${z - a}|${r}} = ${n - 1}`, `_n = ${n - 1} + 1 = ${n}`)
            );
          }
        ],
        [
          3,
          () => {
            const r = R(3, 9),
              b = R(5, 30);
            return X(
              `Une droite a pour équation _y = ${r}_x + ${b}. Elle passe par tous les points d'une suite arithmétique (u~n). Compléter.`,
              (f?: any) => [`_r = ${f(r)}`, `u~1 = ${f(r + b)}`, `u~50 = ${f(50 * r + b)}`],
              br(`La raison est le coefficient directeur : ${r}.`, `u~1 = ${r} × 1 + ${b} = ${r + b}`, `u~50 = ${r} × 50 + ${b} = ${50 * r + b}`)
            );
          }
        ],
        [
          3,
          () => {
            const a = R(20, 40),
              r = R(3, 6);
            return C(
              `Une suite arithmétique commence par ${pt_(ar(a, -r, 4))}. Quelle formule donne tous ses termes ?`,
              `u~n = −${r}_n + ${a + r}`,
              [`u~n = −${r}_n + ${a}`, `u~n = ${r}_n + ${a - r}`, `u~n = ${a}_n − ${r}`],
              br(`La raison est −${r} : c'est le nombre placé devant _n.`, `Au rang 1 : −${r} + ${a + r} = ${a}`)
            );
          }
        ],
        [
          3,
          () => {
            const r = -R(1, 2),
              a = 10 + R(0, 1),
              L = ar(a, r, 5),
              n = R(12, 20);
            return X(
              'Ce nuage de points représente une suite arithmétique (u~n). Compléter.',
              (f?: any) => [`u~1 = ${f(a)}`, `_r = ${f(r)}`, `u~${n} = ${f(tn(a, r, n))}`],
              br(`_r = ${L[1]} − ${L[0]} = ${nf(r)}`, cor(a, r, n)),
              [],
              { fig: nu_(L, { u: 19 }).html }
            );
          }
        ],
        [
          4,
          () => {
            const a = R(15, 40) * 10,
              r = pick([40, 50, 80]),
              k = R(9, 14),
              S_ = tn(a, r, k) + pick([10, 20]),
              x = (S_ - a) / r + 1;
            return X(
              `Une personne a ${a} € d'économies à la fin du mois 1. Elle ajoute ${r} € chaque mois. À la fin de quel mois ses économies dépassent-elles ${nf(S_)} € pour la première fois ?`,
              (f?: any) => [`Solution de l'équation ${a} + (_x − 1) × ${r} = ${nf(S_)} : _x = ${f(x)}`, `Numéro du mois : ${f(k + 1)}`],
              br(
                `(_x − 1) × ${r} = ${nf(S_ - a)}`,
                `_x − 1 = ${nf(x - 1)} et _x = ${nf(x)}`,
                `u~${k + 1} = ${nf(tn(a, r, k + 1))} : le seuil est dépassé à la fin du mois ${k + 1}.`
              )
            );
          }
        ],
        [
          4,
          () => {
            const a = R(20, 30) * 10,
              r = -pick([12, 15, 16]),
              k = R(9, 13),
              u = tn(a, r, k),
              S_ = u - R(3, 9);
            return X(
              `Un réservoir contient ${a} litres le matin du jour 1. On utilise ${-r} litres chaque jour. On note u~n le volume, en litres, le matin du jour _n. On veut savoir quand il reste moins de ${S_} litres.`,
              (f?: any) => [`u~${k} = ${f(u)}`, `u~${k + 1} = ${f(u + r)}`, `Il reste moins de ${S_} litres à partir du jour ${f(k + 1)}.`],
              br(`u~${k} = ${a} − ${k - 1} × ${-r} = ${u} et ${u} &gt; ${S_}`, `u~${k + 1} = ${u} − ${-r} = ${u + r} et ${u + r} &lt; ${S_}`)
            );
          }
        ],
        [
          4,
          () => {
            const a = R(10, 40),
              r = R(5, 9),
              k = R(8, 15),
              S_ = tn(a, r, k),
              v = pick(['atteint', 'dépasse']),
              b = v === 'atteint' ? k : k + 1;
            return X(
              `Une suite arithmétique a pour premier terme ${a} et pour raison ${r}. Trouver le premier rang où le terme ${v === 'atteint' ? 'est égal à' : 'est strictement supérieur à'} ${S_}.`,
              (f?: any) => [`Solution de l'équation ${a} + (_x − 1) × ${r} = ${S_} : _x = ${f(k)}`, `Rang cherché : ${f(b)}`],
              br(
                `_x − 1 = {${S_ - a}|${r}} = ${k - 1}, donc _x = ${k}`,
                v === 'atteint'
                  ? `u~${k} est égal à ${S_}.`
                  : `u~${k} est égal à ${S_}, mais ne le dépasse pas. Il faut prendre le rang suivant : ${k + 1}.`
              )
            );
          }
        ],
        [
          2,
          () => {
            const a = R(8, 30),
              r = R(3, 8),
              n = R(6, 9),
              m = R(20, 30),
              z = tn(a, r, n);
            return X(
              `Dans une suite arithmétique, u~1 = ${a} et u~${n} = ${z}. Trouver la raison, puis calculer u~${m}.`,
              (f?: any) => [`_r = ${f(r)}`, `u~${m} = ${f(tn(a, r, m))}`],
              br(`_r = {${z} − ${a}|${n} − 1} = {${z - a}|${n - 1}} = ${r}`, cor(a, r, m))
            );
          }
        ]
      ],
      MI2
    );

    /* ---------- Partie 3 ---------- */
    serieV(
      'ss3',
      'La somme des termes',
      ['Choisir entre un terme et une somme', 'Compter les termes et former des paires', 'Calculer une somme', 'Résoudre un problème'],
      [
        [
          2,
          () => {
            const a = R(5, 25),
              r = R(3, 8),
              L = ar(a, r, 4);
            return X(
              `Une suite commence par ${pt_(L)}. Calculer les sommes, étape par étape.`,
              (f?: any) => [
                `u~1 + u~2 = ${f(L[0] + L[1])}`,
                `u~1 + u~2 + u~3 = ${f(L[0] + L[1] + L[2])}`,
                `u~1 + u~2 + u~3 + u~4 = ${f(som(4, L[0], L[3]))}`
              ],
              br(
                `${L[0]} + ${L[1]} = ${L[0] + L[1]}`,
                `${L[0] + L[1]} + ${L[2]} = ${L[0] + L[1] + L[2]}`,
                `${L[0] + L[1] + L[2]} + ${L[3]} = ${som(4, L[0], L[3])}`
              )
            );
          }
        ],
        [
          1,
          () => {
            const n = pick([14, 16, 18, 24, 30]);
            return X(
              `On calcule la somme _S = u~1 + u~2 + … + u~${n}. Compléter.`,
              (f?: any) => [`Cette somme contient ${f(n)} termes.`, `On peut former ${f(n / 2)} paires.`],
              br(`Les rangs vont de 1 à ${n} : il y a ${n} termes.`, `{${n}|2} = ${n / 2} paires`)
            );
          }
        ],
        [
          1,
          () => {
            const L = ar(R(4, 20), R(3, 8), 6),
              t = L[0] + L[5];
            return X(
              `Une suite arithmétique a pour termes ${pt_(L)}. Associer les termes deux par deux.`,
              (f?: any) => [`${L[0]} + ${f(L[5])} = ${f(t)}`, `${L[1]} + ${f(L[4])} = ${f(t)}`, `${L[2]} + ${f(L[3])} = ${f(t)}`],
              "On associe le premier et le dernier, puis le deuxième et l'avant-dernier, et ainsi de suite. Chaque paire donne le même total."
            );
          }
        ],
        [
          2,
          () => {
            const L = ar(R(4, 20), R(3, 8), 6);
            return X(
              `Calculer la somme _S = ${L.join(' + ')} avec la formule.`,
              (f?: any) => [`_S = {${f(6)} × (${f(L[0])} + ${f(L[5])})|2}`, `_S = ${f(som(6, L[0], L[5]))}`],
              cs(6, L[0], L[5])
            );
          }
        ],
        [
          2,
          () => {
            const a = R(5, 20),
              b = R(40, 80),
              n = pick([10, 12, 20]);
            return X(
              `Une suite arithmétique a pour premier terme u~1 = ${a}. On sait que u~${n} = ${b}. Calculer la somme _S des ${n} premiers termes.`,
              (f?: any) => [`u~1 + u~${n} = ${f(a + b)}`, `_S = {${f(n)} × ${f(a + b)}|2} = ${f(som(n, a, b))}`],
              cs(n, a, b)
            );
          }
        ],
        [
          1,
          () => {
            const n = pick([10, 12, 16, 20]),
              a = R(6, 25),
              b = a + R(4, 9) * 5;
            return X(
              `Dans une suite arithmétique, u~1 = ${a} et u~${n} = ${b}. On associe les ${n} premiers termes deux par deux. Compléter.`,
              (f?: any) => [
                `Nombre de paires : ${f(n / 2)}`,
                `Total de chaque paire : ${f(a + b)}`,
                `_S = ${f(n / 2)} × ${f(a + b)} = ${f(som(n, a, b))}`
              ],
              br(`{${n}|2} = ${n / 2}`, `${a} + ${b} = ${a + b}`, `_S = ${n / 2} × ${a + b} = ${som(n, a, b)}`)
            );
          }
        ],
        [
          0,
          () => {
            const k = R(6, 12),
              [a, b, c, d] = pick([
                [
                  `Combien de pages sont lues le jour ${k} ?`,
                  `Combien de pages sont lues en tout pendant les ${k} premiers jours ?`,
                  'De combien de pages la lecture augmente-t-elle chaque jour ?',
                  'Combien de pages sont lues le premier jour ?'
                ],
                [
                  `Combien coûte la semaine ${k} ?`,
                  `Combien coûtent les ${k} premières semaines réunies ?`,
                  'De combien le prix augmente-t-il chaque semaine ?',
                  'Combien coûte la première semaine ?'
                ],
                [
                  `Combien de sièges y a-t-il au rang ${k} ?`,
                  `Combien de sièges y a-t-il du rang 1 au rang ${k} ?`,
                  'Combien de sièges ajoute-t-on à chaque rang ?',
                  'Combien de sièges y a-t-il au premier rang ?'
                ]
              ]);
            return Y(
              "Associer chaque question à ce qu'il faut chercher.",
              [
                [a, `Le terme u~${k}`],
                [b, `La somme u~1 + … + u~${k}`],
                [c, 'La raison _r'],
                [d, 'Le terme u~1']
              ],
              "Un seul rang : on cherche un terme. Plusieurs rangs réunis : on cherche une somme. Une augmentation d'un rang au suivant : c'est la raison."
            );
          }
        ],
        [
          0,
          () => {
            const a = R(10, 20),
              r = R(2, 5),
              L = ar(a, r, 5);
            return X(
              `Une personne marche chaque jour. Les durées, en minutes, sont : ${pt_(L)}. Compléter.`,
              (f?: any) => [`Durée de marche du jour 5 : ${f(L[4])} minutes`, `Durée totale de marche en 5 jours : ${f(som(5, L[0], L[4]))} minutes`],
              br(`Le jour 5 correspond au terme u~5 = ${L[4]}.`, cs(5, L[0], L[4]))
            );
          }
        ],
        [
          1,
          () => {
            const n = R(8, 25);
            return X(
              'Compléter.',
              (f?: any) => [
                `La somme u~1 + u~2 + … + u~${n} contient ${f(n)} termes.`,
                `La somme des ${n + 5} premiers termes s'arrête au terme de rang ${f(n + 5)}.`
              ],
              'Quand la somme commence au rang 1, le nombre de termes est égal au rang du dernier terme.'
            );
          }
        ],
        [
          2,
          () => {
            const a = R(5, 20),
              r = R(2, 6),
              n = 10,
              b = tn(a, r, n);
            return X(
              `Une suite arithmétique a pour premier terme ${a} et pour raison ${r}. Calculer u~10, puis la somme _S des 10 premiers termes.`,
              (f?: any) => [`u~10 = ${a} + ${f(9)} × ${r} = ${f(b)}`, `_S = {10 × (${a} + ${f(b)})|2} = ${f(som(n, a, b))}`],
              br(`u~10 = ${a} + ${9 * r} = ${b}`, cs(n, a, b))
            );
          }
        ],
        [
          2,
          () => {
            const n = pick([20, 30, 40, 50, 60]);
            return X(
              `Calculer la somme des nombres entiers de 1 à ${n} : _S = 1 + 2 + 3 + … + ${n}.`,
              (f?: any) => [`Nombre de termes : ${f(n)}`, `Premier terme + dernier terme = ${f(n + 1)}`, `_S = ${f((n * (n + 1)) / 2)}`],
              cs(n, 1, n)
            );
          }
        ],
        [
          3,
          () => {
            const a = R(12, 20),
              r = R(2, 4),
              n = 8,
              b = tn(a, r, n);
            return X(
              `Une tribune compte ${n} rangées. La première a ${a} places et la dernière a ${b} places. Le nombre de places augmente toujours du même nombre d'une rangée à la suivante. Combien y a-t-il de places en tout ?`,
              (f?: any) => [`_S = {${f(n)} × (${f(a)} + ${f(b)})|2}`, `Il y a ${f(som(n, a, b))} places.`],
              cs(n, a, b)
            );
          }
        ]
      ],
      [
        [
          2,
          () => {
            const a = R(8, 30),
              r = R(3, 9),
              n = pick([12, 15, 20]),
              b = tn(a, r, n);
            return X(
              `Une suite arithmétique a pour premier terme ${a} et pour raison ${r}. Calculer la somme _S des ${n} premiers termes.`,
              (f?: any) => [`Dernier terme : u~${n} = ${f(b)}`, `_S = ${f(som(n, a, b))}`],
              br(`u~${n} = ${a} + ${n - 1} × ${r} = ${b}`, cs(n, a, b))
            );
          }
        ],
        [
          2,
          () => {
            const r = -R(2, 5),
              n = pick([11, 13, 16]),
              b = R(4, 15),
              a = b - (n - 1) * r;
            return X(
              `Une suite arithmétique a pour premier terme ${a} et pour raison ${nf(r)}. Calculer la somme _S des ${n} premiers termes.`,
              (f?: any) => [`Dernier terme : u~${n} = ${f(b)}`, `_S = ${f(som(n, a, b))}`],
              br(`u~${n} = ${a} − ${n - 1} × ${-r} = ${b}`, cs(n, a, b))
            );
          }
        ],
        [
          2,
          () => {
            const a = R(5, 25),
              r = R(2, 6),
              n = pick([14, 18, 22]),
              b = tn(a, r, n);
            return N(
              `Calculer la somme des ${n} premiers termes de la suite arithmétique de premier terme ${a} et de raison ${r}.`,
              som(n, a, b),
              br(`u~${n} = ${a} + ${n - 1} × ${r} = ${b}`, cs(n, a, b))
            );
          }
        ],
        [
          1,
          () => {
            const n = pick([7, 9, 11]),
              a = R(5, 20),
              r = R(2, 6),
              b = tn(a, r, n);
            return X(
              `Une suite arithmétique a ${n} termes : le premier est ${a} et le dernier est ${b}. Avec ${n} termes, on ne peut pas former un nombre entier de paires. La formule reste pourtant valable. Calculer la somme.`,
              (f?: any) => [`${n} × (${a} + ${b}) = ${f(n * (a + b))}`, `_S = {${f(n * (a + b))}|2} = ${f(som(n, a, b))}`],
              br(cs(n, a, b), 'Le nombre de termes peut donc être impair.')
            );
          }
        ],
        [
          0,
          () => {
            const a = R(20, 40),
              r = R(3, 6),
              n = R(9, 12),
              b = tn(a, r, n),
              [s, q] = pick([
                [
                  `Un théâtre a ${a} fauteuils au rang 1, puis ${r} fauteuils de plus à chaque rang.`,
                  `Quel calcul donne le nombre total de fauteuils des ${n} premiers rangs ?`
                ],
                [
                  `Une personne fait ${a} pompes le jour 1, puis ${r} pompes de plus chaque jour.`,
                  `Quel calcul donne le nombre total de pompes faites en ${n} jours ?`
                ]
              ]);
            return C(
              `${s} Le terme de rang ${n} est ${b}. ${q}`,
              `{${n} × (${a} + ${b})|2}`,
              [`${a} + (${n} − 1) × ${r}`, `${n} × ${b}`, `{${n} × (${a} + ${r})|2}`],
              "On cherche un total sur plusieurs rangs : c'est une somme. La formule utilise le nombre de termes, le premier terme et le dernier terme."
            );
          }
        ],
        [
          0,
          () => {
            const a = R(10, 30),
              r = R(2, 5),
              n = pick([10, 12]),
              b = tn(a, r, n);
            return X(
              `Une boutique vend ${a} bougies la semaine 1, puis ${r} bougies de plus chaque semaine. Compléter.`,
              (f?: any) => [`Bougies vendues la semaine ${n} : ${f(b)}`, `Bougies vendues en tout pendant ces ${n} semaines : ${f(som(n, a, b))}`],
              br('La première ligne demande un terme. La seconde demande une somme.', `u~${n} = ${a} + ${n - 1} × ${r} = ${b}`, cs(n, a, b))
            );
          }
        ],
        [
          2,
          () => {
            const a = R(5, 20),
              b = R(35, 70),
              n = pick([10, 14, 20]);
            return X(
              `Pour calculer la somme des ${n} premiers termes d'une suite arithmétique avec u~1 = ${a} et u~${n} = ${b}, un élève trouve ${n} × (${a} + ${b}) = ${nf(n * (a + b))}. Corriger son résultat.`,
              (f?: any) => [`Il faut diviser par ${f(2)}.`, `_S = ${f(som(n, a, b))}`],
              br('Le produit compte chaque paire deux fois.', cs(n, a, b))
            );
          }
        ],
        [
          1,
          () => {
            const n = pick([20, 30]),
              a = R(4, 12),
              r = R(2, 4),
              b = tn(a, r, n);
            return X(
              `Pour calculer u~1 + u~2 + … + u~${n}, un élève pense qu'il y a ${n - 1} termes, car la raison est ajoutée ${n - 1} fois. Avec u~1 = ${a} et u~${n} = ${b}, donner le bon calcul.`,
              (f?: any) => [`Nombre de termes : ${f(n)}`, `_S = ${f(som(n, a, b))}`],
              br(`De 1 à ${n}, il y a ${n} rangs, donc ${n} termes.`, cs(n, a, b))
            );
          }
        ],
        [
          3,
          () => {
            const a = R(10, 25),
              r = pick([5, 10]),
              n = 12,
              b = tn(a, r, n);
            return X(
              `Une personne met ${a} € de côté le mois 1, puis, chaque mois, ${r} € de plus que le mois précédent. Combien a-t-elle mis de côté en un an ?`,
              (f?: any) => [`Somme mise de côté le mois 12 : ${f(b)} €`, `Total sur un an : ${f(som(n, a, b))} €`],
              br(`u~12 = ${a} + 11 × ${r} = ${b}`, cs(n, a, b))
            );
          }
        ],
        [
          3,
          () => {
            const a = R(30, 40),
              r = -R(1, 2),
              n = 14,
              b = tn(a, r, n);
            return X(
              `Un livre est lu en ${n} jours. Le jour 1, la personne lit ${a} pages. Ensuite, elle lit chaque jour ${r === -1 ? '1 page' : -r + ' pages'} de moins que la veille. Combien de pages le livre compte-t-il ?`,
              (f?: any) => [`Nombre de pages lues le jour ${n} : ${f(b)}`, `Nombre total de pages : ${f(som(n, a, b))}`],
              br(`u~${n} = ${a} − ${n - 1} × ${-r} = ${b}`, cs(n, a, b))
            );
          }
        ],
        [
          2,
          () => {
            const r = R(2, 7),
              c = R(1, 9),
              n = pick([10, 20]);
            return X(
              `Une suite arithmétique est définie par u~n = ${r}_n + ${c}. Calculer la somme _S des ${n} premiers termes.`,
              (f?: any) => [`u~1 = ${f(r + c)}`, `u~${n} = ${f(r * n + c)}`, `_S = ${f(som(n, r + c, r * n + c))}`],
              br(`u~1 = ${r} × 1 + ${c} = ${r + c}`, `u~${n} = ${r} × ${n} + ${c} = ${r * n + c}`, cs(n, r + c, r * n + c))
            );
          }
        ],
        [
          3,
          () => {
            const h = R(8, 14),
              r = 1,
              n = h,
              b = 1;
            return X(
              `Des boîtes sont empilées : ${h} boîtes en bas, puis 1 boîte de moins à chaque étage, jusqu'à 1 boîte tout en haut. Compléter.`,
              (f?: any) => [`Nombre d'étages : ${f(h)}`, `Nombre total de boîtes : ${f((h * (h + 1)) / 2)}`],
              br(`Les étages ont ${h}, ${h - 1}, …, 2, 1 boîtes : il y a ${h} étages.`, cs(h, h, 1))
            );
          }
        ]
      ],
      [
        [
          1,
          () => {
            const a = R(4, 20),
              r = R(3, 7),
              n = R(12, 20),
              b = tn(a, r, n);
            return X(
              `On veut calculer _S = ${a} + ${a + r} + ${a + 2 * r} + … + ${b}. Les termes sont ceux d'une suite arithmétique. Trouver d'abord le nombre de termes.`,
              (f?: any) => [`_r = ${f(r)}`, `Nombre de termes : ${f(n)}`, `_S = ${f(som(n, a, b))}`],
              br(`_n − 1 = {${b} − ${a}|${r}} = ${n - 1}, donc _n = ${n}`, cs(n, a, b))
            );
          }
        ],
        [
          2,
          () => {
            const n = pick([10, 12, 20]),
              a = R(5, 25),
              b = a + R(3, 9) * 10,
              S_ = som(n, a, b);
            return X(
              `La somme des ${n} premiers termes d'une suite arithmétique est ${nf(S_)}. Le premier terme est ${a}. Retrouver le dernier terme.`,
              (f?: any) => [`u~1 + u~${n} = {2 × ${nf(S_)}|${n}} = ${f(a + b)}`, `u~${n} = ${f(b)}`],
              br(`${n} × (u~1 + u~${n}) = 2 × ${nf(S_)} = ${nf(2 * S_)}`, `u~1 + u~${n} = ${a + b}`, `u~${n} = ${a + b} − ${a} = ${b}`)
            );
          }
        ],
        [
          2,
          () => {
            const n = pick([10, 11, 15]),
              a = R(5, 30),
              r = R(3, 8),
              b = tn(a, r, n),
              m = 2 * n,
              c = tn(a, r, m);
            return X(
              `Dans une suite arithmétique, u~1 = ${a} et u~${n} = ${b}. Calculer la somme _S des ${m} premiers termes.`,
              (f?: any) => [`_r = ${f(r)}`, `u~${m} = ${f(c)}`, `_S = ${f(som(m, a, c))}`],
              br(`_r = {${b - a}|${n - 1}} = ${r}`, `u~${m} = ${a} + ${m - 1} × ${r} = ${c}`, cs(m, a, c))
            );
          }
        ],
        [
          0,
          () => {
            const b = R(2, 5),
              L: any[] = [b, 2 * b, 4 * b, 8 * b, 16 * b],
              S_ = 31 * b;
            return C(
              `Un élève calcule ${L.join(' + ')} avec la formule {5 × (${b} + ${16 * b})|2} et trouve ${nf(som(5, b, 16 * b))}. Le vrai total est ${S_}. Pourquoi la formule ne convient-elle pas ?`,
              "La suite n'est pas arithmétique",
              ['Le nombre de termes est impair', 'La suite est croissante', 'Il fallait multiplier par 4 et non par 5'],
              br(
                `${2 * b} − ${b} = ${b} et ${4 * b} − ${2 * b} = ${2 * b}`,
                'Les différences ne sont pas égales. La formule est valable seulement pour une suite arithmétique.'
              )
            );
          }
        ],
        [
          3,
          () => {
            const n = 10,
              a = R(20, 30),
              r = R(2, 3),
              c = a - R(8, 12),
              q = r + R(3, 4),
              A = som(n, a, tn(a, r, n)),
              B_ = som(n, c, tn(c, q, n));
            if (A === B_)
              return N(
                `Calculer la somme des ${n} premiers termes de la suite arithmétique de premier terme ${a} et de raison ${r}.`,
                A,
                cs(n, a, tn(a, r, n))
              );
            return X(
              `Deux programmes de marche durent ${n} jours.<br>Programme A : ${a} minutes le jour 1, puis ${r} minutes de plus chaque jour.<br>Programme B : ${c} minutes le jour 1, puis ${q} minutes de plus chaque jour.<br>Comparer les durées totales.`,
              (f?: any) => [
                `Programme A : ${f(A)} minutes`,
                `Programme B : ${f(B_)} minutes`,
                `Le programme ${f.s(A > B_ ? 'A' : 'B', ['A', 'B'], 1)} est le plus long.`
              ],
              br(
                `Programme A : dernier jour ${tn(a, r, n)} minutes, total {10 × (${a} + ${tn(a, r, n)})|2} = ${A}`,
                `Programme B : dernier jour ${tn(c, q, n)} minutes, total {10 × (${c} + ${tn(c, q, n)})|2} = ${B_}`
              )
            );
          }
        ],
        [
          3,
          () => {
            const n = pick([10, 12]),
              a = R(15, 25),
              r = 2,
              b = tn(a, r, n),
              S_ = som(n, a, b),
              p = pick([8, 12, 15]);
            return X(
              `Une salle compte ${n} rangs. Le rang 1 a ${a} places et chaque rang a ${r} places de plus que le précédent. Une place coûte ${p} €. Calculer la recette quand la salle est pleine.`,
              (f?: any) => [`Places du dernier rang : ${f(b)}`, `Nombre total de places : ${f(S_)}`, `Recette : ${f(S_ * p)} €`],
              br(`u~${n} = ${a} + ${n - 1} × ${r} = ${b}`, cs(n, a, b), `${S_} × ${p} = ${nf(S_ * p)}`)
            );
          }
        ],
        [
          2,
          () => {
            const n = pick([15, 20, 25, 30]);
            return X(
              `Calculer la somme des nombres pairs de 2 à ${2 * n} : _S = 2 + 4 + 6 + … + ${2 * n}.`,
              (f?: any) => [`Nombre de termes : ${f(n)}`, `_S = ${f(n * (n + 1))}`],
              br(`Le terme de rang _n est 2_n. L'équation 2_n = ${2 * n} donne _n = ${n}.`, cs(n, 2, 2 * n))
            );
          }
        ],
        [
          2,
          () => {
            const a = R(5, 15),
              r = R(2, 5),
              A = som(10, a, tn(a, r, 10)),
              B_ = som(20, a, tn(a, r, 20));
            return X(
              `Une suite arithmétique a pour premier terme ${a} et pour raison ${r}. Calculer la somme des termes de u~11 à u~20.`,
              (f?: any) => [`Somme de u~1 à u~20 : ${f(B_)}`, `Somme de u~1 à u~10 : ${f(A)}`, `Somme de u~11 à u~20 : ${f(B_ - A)}`],
              br(
                `u~20 = ${tn(a, r, 20)} et la somme de u~1 à u~20 est ${B_}.`,
                `u~10 = ${tn(a, r, 10)} et la somme de u~1 à u~10 est ${A}.`,
                `${B_} − ${A} = ${B_ - A}`
              )
            );
          }
        ],
        [
          3,
          () => {
            const r = pick([4, 5, 6]),
              n = R(9, 12),
              a = n * r;
            return X(
              `Une bougie de décoration est allumée ${a} minutes le jour 1, puis ${r} minutes de moins chaque jour. Le dernier jour, elle est allumée ${r} minutes. Compléter.`,
              (f?: any) => [`Nombre de jours : ${f(n)}`, `Durée totale : ${f(som(n, a, r))} minutes`],
              br(`${a} − (_n − 1) × ${r} = ${r}, donc _n − 1 = {${a - r}|${r}} = ${n - 1} et _n = ${n}`, cs(n, a, r))
            );
          }
        ],
        [
          2,
          () => {
            const r = R(2, 6),
              c = R(3, 12),
              n = 30;
            return N(
              `Une suite arithmétique est définie par u~n = ${r}_n + ${c}. Calculer la somme des ${n} premiers termes.`,
              som(n, r + c, r * n + c),
              br(`u~1 = ${r + c} et u~${n} = ${r * n + c}`, cs(n, r + c, r * n + c))
            );
          }
        ],
        [
          0,
          () => {
            const a = R(6, 12) * 10,
              r = pick([5, 10]),
              n = R(8, 12),
              b = tn(a, r, n);
            return X(
              `Un loueur demande ${a} € pour la semaine 1. Le prix augmente ensuite de ${r} € chaque semaine. Une personne loue pendant ${n} semaines. Compléter.`,
              (f?: any) => [
                `Raison de la suite : ${f(r)}`,
                `Prix de la dernière semaine : ${f(b)} €`,
                `Prix total de la location : ${f(som(n, a, b))} €`
              ],
              br(
                "L'augmentation est la raison. Le prix d'une semaine est un terme. Le prix total est une somme.",
                `u~${n} = ${a} + ${n - 1} × ${r} = ${b}`,
                cs(n, a, b)
              )
            );
          }
        ],
        [
          3,
          () => {
            const a = R(10, 20),
              r = R(2, 5),
              k = R(8, 11),
              A = som(k, a, tn(a, r, k)),
              B_ = som(k + 1, a, tn(a, r, k + 1)),
              O = A + R(3, Math.min(15, B_ - A - 2));
            return X(
              `Une personne parcourt ${a} km à vélo la semaine 1, puis ${r} km de plus chaque semaine. Elle veut dépasser ${O} km en tout. Compléter.`,
              (f?: any) => [
                `Distance totale après ${k} semaines : ${f(A)} km`,
                `Distance totale après ${k + 1} semaines : ${f(B_)} km`,
                `L'objectif est dépassé la semaine ${f(k + 1)}.`
              ],
              br(
                `u~${k} = ${tn(a, r, k)} et la somme des ${k} premiers termes est ${A}.`,
                `La semaine ${k + 1}, elle parcourt ${tn(a, r, k + 1)} km : ${A} + ${tn(a, r, k + 1)} = ${B_}.`,
                `${A} &lt; ${O} et ${B_} &gt; ${O}`
              )
            );
          }
        ]
      ],
      MI3
    );
  }
  (() => {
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

    /* ===== Animations de la version 2 des suites : niveaux de l'application (10 ; 40 ; 90 ; 160) et durée des séances (15 min, + 4) ===== */
    const PT: any[] = [10, 40, 90, 160],
      S4: any[] = [15, 19, 23, 27];
    const etoiles = (x?: any, y?: any, n?: any, o?: any) => N_(n, (k?: any) => tt(x + (k - (n - 1) / 2) * 14, y, '★', '#F2A100', 15, o));
    add({
      v_rang: [
        'Rang, terme et notation',
        () => {
          const X = (k?: any) => 46 + k * 82;
          return {
            h: 172,
            d: (p?: any) =>
              N_(4, (k?: any) => {
                const a = im(p, 0, k, 4),
                  b = im(p, 1, k, 4),
                  c = p(2),
                  vu = k === 1;
                return (
                  etoiles(X(k), 24, k + 1, a) +
                  fle(X(k), 32, X(k), 47, a, K[5], 2) +
                  rc(X(k) - 27, 50, 54, 32, CL[1], a, 7, K[1]) +
                  tt(X(k), 72, PT[k], K[1], 18, a) +
                  ci(X(k), 103, 14, K[2], b) +
                  tt(X(k), 109, k + 1, '#fff', 15, b) +
                  (vu
                    ? tt(X(k) - 5, 151, '_u', K[1], 24, c) + (c > 0.01 ? tt(mix(X(k), X(k) + 11, c), mix(109, 157, c), 2, K[2], 16, c) : '')
                    : ux(X(k) - 5, 151, k + 1, K[0], 24, p(3)))
                );
              }) + op(p(2), `<rect x="${X(1) - 37}" y="3" width="74" height="166" rx="12" fill="none" stroke="${K[3]}" stroke-width="3"/>`),
            s: [
              ['10 ; 40 ; 90 ; 160', "On écrit le nombre de points de chaque niveau, dans l'ordre."],
              ['10 ; 40 ; 90 ; 160', 'On numérote les nombres de la liste : 1, 2, 3, 4. Ce numéro est le <2:rang>.'],
              [`${U(2)} = [t:40:1]`, 'Au rang <2:2>, on lit le terme <1:40>. Le rang se place en bas, à droite de la lettre _u.'],
              [`${U(1)} ; ${U(2)} ; ${U(3)} ; ${U(4)}`, 'Chaque terme de la liste a donc son nom.']
            ]
          };
        }
      ],

      v_indice: [
        'Changer de rang ou ajouter 1',
        () => {
          const X = (k?: any) => 50 + k * 80;
          return {
            h: 158,
            d: (p?: any) => {
              const g = p(1),
                r = p(2),
                x = X(1) + (g - r) * 80;
              return (
                N_(4, (k?: any) => {
                  const v = k === 2 && g > 0.9 && r < 0.5;
                  return (
                    rc(X(k) - 27, 52, 54, 36, v ? K[3] : CL[1], k === 1 || k === 2 ? 1 : 0.45, 8, v ? K[3] : K[1]) +
                    tt(X(k), 76, k === 1 && r > 0.75 ? 41 : PT[k], v ? '#fff' : k === 1 && r > 0.75 ? K[4] : K[1], 19, k === 1 || k === 2 ? 1 : 0.5) +
                    ux(X(k) - 4, 110, k + 1, K[0], 19)
                  );
                }) +
                op(r, rc(X(1) - 19, mix(6, 26, r), 38, 22, K[4], 1, 6) + tt(X(1), mix(22, 42, r), '+ 1', '#fff', 15)) +
                `<rect x="${(x - 35).toFixed(1)}" y="3" width="70" height="118" rx="12" fill="none" stroke="${K[2]}" stroke-width="3"/>` +
                op(1 - r, arc(X(1), X(2), 128, -9, g, K[2]) + tt(X(1.5), 154, 'rang + 1', K[2], 13, p(1, 0.7)))
              );
            },
            s: [
              [`${U(2)} = [a:40:1]`, 'On part du terme de rang 2 : il vaut <1:40>.', 900],
              [`_u<sub>2 + 1</sub> = ${U(3)} = [a:90:3]`, "Le « + 1 » est dans l'indice : on <2:change de rang>. On lit le terme suivant."],
              [`${U(2)} + 1 = [a:40:1] + 1 = [z:41:4]`, 'Le « + 1 » est à côté de _u : on <2:reste au même rang> et on ajoute <4:1> à la valeur.']
            ]
          };
        }
      ],

      v_formule: [
        'Le même calcul à chaque niveau',
        () => {
          const Y = (k?: any) => 36 + k * 40,
            li = (k?: any, n?: any, v?: any, o?: any, q?: any) =>
              tt(18, Y(k), 'Niveau', K[0], 17, o, 'start') +
              rc(82, Y(k) - 19, 32, 26, CL[2], o, 6, K[2]) +
              tt(98, Y(k), n, K[2], 18, o) +
              tt(140, Y(k), '10 ×', K[0], 18, o, 'start') +
              arc(102, 191, Y(k) - 21, 7, q, K[2]) +
              tt(193, Y(k), n, K[2], 20, lisse(q * 4 - 3)) +
              tt(204, Y(k) - 8, '2', K[0], 12, lisse(q * 4 - 3)) +
              tt(222, Y(k), v ? '= ' + v : '', K[3], 18, lisse(q * 4 - 3), 'start');
          return {
            h: 208,
            d: (p?: any) =>
              N_(3, (k?: any) => li(k, k + 1, PT[k], im(p, 0, k, 3), p(0, k * 0.3 + 0.1, k * 0.3 + 0.4))) +
              li(3, 8, 640, p(1, 0, 0.2), p(1, 0.25, 0.8)) +
              li(4, '_n', '', p(2, 0, 0.2), p(2, 0.25, 0.8)),
            s: [
              ['10 × 3^{2} = 90', 'Le <2:numéro du niveau> prend toujours la même place dans le calcul.', 3600],
              ['10 × 8^{2} = 10 × 64 = 640', 'Pour le niveau <2:8>, on met 8 à cette place. On calcule le carré en premier.', 2600],
              [`_u<sub>_n</sub> = 10[b:_n:2]^{2}`, 'Pour un niveau quelconque, on écrit <2:_n> à cette place.', 2600]
            ]
          };
        }
      ],

      v_sens: [
        'Suivre les termes de gauche à droite',
        () => {
          const L: any[] = [
              [PT, 0.7],
              [[90, 70, 45, 20], 1.25],
              [[12, 17, 9, 14], 6.5]
            ],
            X = (k?: any) => 50 + k * 80,
            B_ = 156;
          return {
            h: 184,
            d: (p?: any, i?: any) => {
              const [u, e] = L[i],
                Y = (v?: any) => B_ - v * e;
              return (
                ln(12, B_, 328, B_, K[5], 2) +
                N_(4, (k?: any) => {
                  const q = p(i, k * 0.12, k * 0.12 + 0.25);
                  return rc(X(k) - 9, B_ - u[k] * e * q, 18, u[k] * e * q, CL[1], 1, 3, K[1]) + tt(X(k), 176, u[k], K[1], 17, q);
                }) +
                N_(3, (k?: any) => {
                  const q = p(i, 0.55 + k * 0.14, 0.7 + k * 0.14),
                    m = u[k + 1] > u[k],
                    y = (t?: any) => mix(Y(u[k]), Y(u[k + 1]), t) - 13;
                  return fle(X(k) + 3, y(3 / 80), X(k + 1) - 3, y(77 / 80), q, K[m ? 3 : 4], 4);
                })
              );
            },
            s: [
              ['10 &lt; 40 &lt; 90 &lt; 160', 'Points de chaque niveau : chaque flèche <3:monte>.', 2800],
              ['90 &gt; 70 &gt; 45 &gt; 20', "Charge d'un téléphone, en % : chaque flèche <4:descend>.", 2800],
              [
                '12 &lt; 17 &gt; 9 &lt; 14',
                "Températures relevées, en °C : une flèche <3:monte>, la suivante <4:descend>. Il n'y a pas de sens unique.",
                2800
              ]
            ]
          };
        }
      ],

      v_nuage: [
        'Placer un terme dans le repère',
        () => {
          const r = rep_({ x0: 0, x1: 5, y0: 0, y1: 100, sy: 10, ux: 54, uy: 15.5, ly: 2, l: 38, xn: '_n', yn: '' }),
            pt = (p?: any, i?: any, n?: any, v?: any) => {
              const a = p(i, 0, 0.4),
                b = p(i, 0.45, 0.9);
              return (
                seg(r.X(0), r.Y(0), r.X(n), r.Y(0), a, K[2], 5) +
                (b > 0 ? seg(r.X(n), r.Y(0), r.X(n), r.Y(v), b, K[1], 5) : '') +
                ci(r.X(a * n), r.Y(b * v), 6.5, b >= 1 ? K[3] : K[0])
              );
            };
          return {
            h: 196,
            d: (p?: any, i?: any) =>
              r.g +
              (i === 0
                ? tt(r.X(3), r.Y(0) - 12, 'numéro du niveau : _n', K[2], 14, p(0, 0, 0.5)) +
                  tt(r.X(0) + 12, r.Y(90), 'nombre de points', K[1], 14, p(0, 0.4, 0.9), 'start')
                : i === 1
                  ? pt(p, 1, 1, 10) + tt(r.X(1) + 10, r.Y(10) - 6, '(1 ; 10)', K[3], 16, p(1, 0.9), 'start')
                  : ci(r.X(1), r.Y(10), 6.5, K[3]) + pt(p, 2, 2, 40) + tt(r.X(2) + 10, r.Y(40) - 6, '(2 ; 40)', K[3], 16, p(2, 0.9), 'start')),
            s: [
              [`(_n ; ${U('_n')})`, "Le <2:rang> se lit sur l'axe horizontal, le <1:terme> sur l'axe vertical."],
              [`${U(1)} = 10 → ([a:1:2] ; [b:10:1])`, "Niveau 1 : on avance de <2:1>, puis on monte jusqu'à <1:10>.", 2800],
              [`${U(2)} = 40 → ([a:2:2] ; [b:40:1])`, "Niveau 2 : on repart de zéro, on avance de <2:2>, puis on monte jusqu'à <1:40>.", 2800]
            ]
          };
        }
      ],

      v_raison: [
        'Le même nombre ajouté à chaque fois',
        () => {
          const e = 4.7,
            B_ = 160,
            X = (k?: any) => 26 + k * 78;
          return {
            h: 188,
            d: (p?: any, i?: any) =>
              ln(12, B_, 328, B_, K[5], 2) +
              N_(4, (k?: any) => {
                if (!k) return rc(X(0), B_ - 15 * e * p(0), 50, 15 * e * p(0), K[1], 1, 3) + tt(X(0) + 25, 179, 15, K[1], 17, p(0));
                const t = i > 1 ? 1 : i === 1 ? Math.max(0, Math.min(1, p(1, (k - 1) * 0.33, k * 0.33))) : 0,
                  a = lisse(t * 2),
                  b = lisse(t * 2 - 1),
                  pr = S4[k - 1],
                  x = mix(X(k - 1), X(k), a);
                return t <= 0.01
                  ? ''
                  : rc(x, B_ - 15 * e, 50, 15 * e, K[1], a < 1 ? 1 : 0.55, 3) +
                      N_(k - 1, (j?: any) => rc(x, B_ - (19 + j * 4) * e, 50, 4 * e, K[2], 0.5, 3)) +
                      rc(X(k), B_ - (pr + 4) * e - 26 * (1 - b), 50, 4 * e, K[2], b, 3) +
                      tt(X(k) + 25, B_ - (pr + 2) * e + 5 - 26 * (1 - b), '+ 4', '#fff', 14, b) +
                      tt(X(k) + 25, 179, S4[k], K[0], 17, b);
              }) +
              N_(3, (k?: any) => arc2(X(k) + 29, B_ - S4[k] * e - 4, X(k + 1) + 21, B_ - S4[k + 1] * e - 4, 16, im(p, 2, k, 3), K[4])),
            s: [
              [`${U(1)} = [a:15:1]`, 'La séance 1 dure <1:15 minutes>.', 1400],
              ['15 ; 19 ; 23 ; 27', 'On garde la durée de la séance précédente, puis on ajoute <2:4 minutes>.', 5200],
              [`${U('_n + 1')} = ${U('_n')} + [r:4:2]`, 'La hauteur de la marche ne change jamais : la raison est _r = <2:4>.']
            ]
          };
        }
      ],

      v_reco: [
        'Comparer les différences',
        () => {
          const E: any[] = [12, 15, 18, 24],
            X = (k?: any) => 42 + k * 72,
            li = (p?: any, n?: any, L?: any, y?: any) =>
              N_(4, (k?: any) => {
                const o = p(n, k * 0.08, k * 0.08 + 0.2);
                return (
                  rc(X(k) - 25, y, 50, 32, CL[1], o, 8, K[1]) +
                  tt(X(k), y + 22, L[k], K[1], 17, o) +
                  (k
                    ? arc(
                        X(k - 1) + 5,
                        X(k) - 5,
                        y - 3,
                        13,
                        p(n, 0.3 + k * 0.15, 0.5 + k * 0.15),
                        K[k === 3 && L === E ? 4 : 2],
                        '+ ' + (L[k] - L[k - 1]),
                        15
                      )
                    : '')
                );
              });
          return {
            h: 172,
            d: (p?: any) => li(p, 0, S4, 42) + li(p, 1, E, 132) + tt(303, 65, '✓', K[3], 28, p(0, 0.92)) + tt(303, 155, '✗', K[4], 28, p(1, 0.92)),
            s: [
              ['19 − 15 = 23 − 19 = 27 − 23 = 4', 'Notre programme : les trois différences sont <2:égales>. La suite est arithmétique.', 3200],
              ['24 − 18 = [d:6:4]', "Un autre programme : la dernière différence est <4:6>, et non 3. La suite n'est pas arithmétique.", 3200]
            ]
          };
        }
      ],

      v_terme: [
        'Compter les sauts',
        () => {
          const X = (k?: any) => 22 + k * 33,
            W = 298 / 51;
          return {
            h: 172,
            d: (p?: any, i?: any) => {
              const pt = (k?: any, o?: any) => ci(X(k), 78, 7, k === 0 ? K[1] : K[0], o) + ux(X(k) - 4, 102, k + 1, k === 0 ? K[1] : K[0], 15, o);
              return (
                ln(12, 78, 332, 78, '#C9C6EA', 3) +
                N_(4, (k?: any) => pt(k, k ? p(0, (k - 1) * 0.25 + 0.1, (k - 1) * 0.25 + 0.3) : 1)) +
                N_(6, (k?: any) => pt(k + 4, p(1, k * 0.15, k * 0.15 + 0.2))) +
                N_(9, (k?: any) => {
                  const q = k < 3 ? p(0, k * 0.28, k * 0.28 + 0.3) : p(1, (k - 3) * 0.15, (k - 3) * 0.15 + 0.2);
                  return arc(X(k) + 2, X(k + 1) - 2, 68, 14, q, K[2]) + tt(X(k) + 17, 46, k + 1, K[2], 14, q);
                }) +
                (i > 1
                  ? rc(22, 122, 15 * W * p(2, 0, 0.15), 30, K[1], 1, 3) +
                    tt(22 + 7.5 * W, 143, 15, '#fff', 15, p(2, 0.1, 0.2)) +
                    N_(9, (k?: any) => {
                      const q = p(2, 0.18 + k * 0.08, 0.3 + k * 0.08);
                      return (
                        rc(22 + (15 + 4 * k) * W, mix(80, 122, q), 4 * W, 30, K[2], q, 2) +
                        tt(22 + (17 + 4 * k) * W, mix(101, 143, q), 4, '#fff', 13, q)
                      );
                    }) +
                    tt(22 + 33 * W, 168, '9 fois 4', K[2], 13, p(2, 0.9))
                  : '')
              );
            },
            s: [
              [`${U(4)} = [a:15:1] + [n:3:2] × [r:4:2]`, `De ${U(1)} à ${U(4)}, on compte les <2:sauts>, et non les points : il y en a <2:3>.`, 2600],
              [
                `${U(10)} = [a:15:1] + [n:9:2] × [r:4:2]`,
                `De ${U(1)} à ${U(10)}, il y a 10 points mais seulement <2:9 sauts> : on ne saute pas pour arriver au premier terme.`,
                3200
              ],
              [`${U(10)} = [a:15:1] + [m:36:2] = [z:51:3]`, "On ajoute 9 fois <2:4> d'un seul coup : 9\u00a0×\u00a04\u00a0=\u00a036.", 3600]
            ]
          };
        }
      ],

      v_deux: [
        "Partager l'écart en marches égales",
        () => {
          const N = 7,
            X = (k?: any) => 34 + k * 40,
            Y = (v?: any) => 150 - ((v - 20) / 30) * 116;
          return {
            h: 180,
            d: (p?: any) =>
              ln(16, 150, 326, 150, '#C9C6EA', 2) +
              seg(X(6) + 10, Y(50), X(6) + 34, Y(50), p(1), K[4], 1.5, '3 3') +
              N_(N, (k?: any) => ux(X(k) - 4, 171, k + 1, k % 6 ? K[5] : K[0], 15, k % 6 ? p(2) : p(0))) +
              fle(X(6) + 29, 150, X(6) + 29, Y(50), p(1), K[4], 4) +
              tt(X(6) + 35, 97, 30, K[4], 16, p(1, 0.5), 'start') +
              N_(6, (k?: any) => {
                const q = im(p, 2, k, 6),
                  y = Y(20 + 5 * k),
                  z = Y(25 + 5 * k);
                return (
                  esc_(X(k), y, X(k + 1), z + (k === 5 ? 8 : 0), q, K[2]) +
                  tt(X(k) + 20, y - 5, k + 1, K[2], 12, q * (1 - p(3))) +
                  tt(X(k + 1) + 6, (y + z) / 2 + 5, 5, K[2], 13, p(3), 'start')
                );
              }) +
              ci(X(0), Y(20), 8, K[1], p(0)) +
              tt(X(0), Y(20) - 15, 20, K[1], 17, p(0)) +
              ci(X(6), Y(50), 8, K[3], p(0)) +
              tt(X(6) - 14, Y(50) - 1, 50, K[3], 17, p(0), 'end'),
            s: [
              [`${U(1)} = [a:20:1] et ${U(7)} = [z:50:3]`, 'On connaît seulement la première et la septième durée.', 1500],
              ['[z:50:3] − [a:20:1] = [e:30:4]', 'Entre ces deux séances, la durée augmente de <4:30 minutes>.', 1800],
              ['7 − 1 = [n:6:2]', 'De la séance 1 à la séance 7, il y a <2:6 marches>, toutes de la même hauteur.', 3600],
              ['_r = {[e:30:4]|[n:6:2]} = [r:5:2]', 'On partage 30 en 6 parts égales : chaque marche mesure <2:5>.']
            ]
          };
        }
      ],

      v_droite: [
        'Avancer de 1, monter de 4',
        () => {
          const r = rep_({ x0: 0, x1: 5, y0: 0, y1: 30, sy: 2, ly: 5, ux: 54, uy: 12.5, l: 38, h: 20, xn: '_n', yn: '' });
          return {
            h: 232,
            d: (p?: any) =>
              r.g +
              (p(2) > 0.01 ? seg(r.X(0), r.Y(11), r.X(4.7), r.Y(29.8), p(2), VIO, 3) : '') +
              N_(3, (k?: any) => {
                const q = im(p, 1, k, 3);
                return q > 0.01
                  ? esc_(r.X(k + 1), r.Y(S4[k]), r.X(k + 2), r.Y(S4[k + 1]) + 7, q, K[2], '+ 4') +
                      (k ? '' : tt(r.X(1.5), r.Y(15) + 16, '+ 1', K[5], 13, q))
                  : '';
              }) +
              N_(4, (k?: any) => ci(r.X(k + 1), r.Y(S4[k]), 7, K[1], im(p, 0, k, 4))),
            s: [
              ['(1 ; 15), (2 ; 19), (3 ; 23), (4 ; 27)', 'Chaque séance donne un <1:point>.'],
              ['_r = [r:4:2]', "D'un point au suivant, on avance de 1, puis on monte de <2:4>. La marche est toujours la même.", 3400],
              ['coefficient directeur = [r:4:2]', 'Les marches sont identiques, donc une seule droite passe par tous les points.']
            ]
          };
        }
      ],

      v_signe: [
        'Ce que change le signe de la raison',
        () => {
          const L: any[] = [
              [15, 4, 3],
              [90, -6, 4],
              [30, 0, 1]
            ],
            X = (k?: any) => 40 + k * 63;
          return {
            h: 196,
            d: (p?: any, i?: any) => {
              const [a, r, c] = L[i],
                y = (k?: any) => (r > 0 ? 152 - k * 28 : r < 0 ? 40 + k * 28 : 96),
                s_ = Math.sign(r),
                Q = (k?: any) => (k ? p(i, (k - 1) * 0.22, (k - 1) * 0.22 + 0.3) : 1);
              return (
                N_(5, (k?: any) =>
                  k ? (r ? esc_(X(k - 1), y(k - 1), X(k), y(k) + 8 * s_, Q(k), K[2]) : seg(X(k - 1), y(k - 1), X(k), y(k), Q(k), K[5], 2.5)) : ''
                ) +
                N_(5, (k?: any) => {
                  const o = k ? lisse(Q(k) * 4 - 3) : 1;
                  return (
                    ci(X(k), y(k), 7, K[c], o) +
                    tt(X(k) + (r ? 8 : 0), y(k) + (r > 0 ? -7 : r < 0 ? -9 : -14), a + k * r, K[c], 16, o, r ? 'start' : 'middle') +
                    ux(X(k) - 4, 186, k + 1, K[0], 16, o)
                  );
                }) +
                (r
                  ? tt(X(1) + 7 * s_, (y(0) + y(1)) / 2 + 9, (r > 0 ? '+ ' : '− ') + Math.abs(r), K[2], 14, p(i, 0.3, 0.5), r > 0 ? 'start' : 'end')
                  : '')
              );
            },
            s: [
              ['_r = [r:4:3]', 'Raison positive : à chaque rang, on <3:monte> de 4.', 2800],
              ['_r = [r:−6:4]', 'Raison négative : à chaque rang, on <4:descend> de 6.', 2800],
              ['_r = [r:0:1]', 'Raison nulle : on ajoute 0. Les points restent <1:à la même hauteur>.', 2800]
            ]
          };
        }
      ],

      v_seuil: [
        'Franchir le seuil',
        () => {
          const w = (n?: any) => 15 + (n - 1) * 4,
            r = rep_({ x0: 0, x1: 22, y0: 0, y1: 110, sx: 2, sy: 10, ly: 2, ux: 25, uy: 14, l: 40, xn: '_n', yn: '' }),
            X = (x?: any) => 40 + (x - 18) * 86,
            Y = (v?: any) => 150 - (v - 80) * 8.5;
          return {
            h: 192,
            d: (p?: any, i?: any) => {
              const n = Math.floor(p(0) * 19 + 0.001);
              return i === 0
                ? r.g +
                    ln(r.X(0), r.Y(90), r.X(22), r.Y(90), K[4], 3, '7 5') +
                    tt(r.X(0.6), r.Y(90) - 7, 'seuil : 90', K[4], 14, 1, 'start') +
                    N_(n, (k?: any) => ci(r.X(k + 1), r.Y(w(k + 1)), 4.5, K[1])) +
                    (n ? tt(r.X(n) + 9, r.Y(w(n)) + 16, w(n), K[1], 14, 1, 'start') : '')
                : ln(20, 150, 326, 150, INK, 2) +
                    [18, 19, 20, 21]
                      .map((k?: any) => ln(X(k), 145, X(k), 155) + tt(X(k), 172, k, k === 20 && i > 1 ? K[3] : K[0], k === 20 && i > 1 ? 20 : 15))
                      .join('') +
                    ln(20, Y(90), 326, Y(90), K[4], 3, '7 5') +
                    tt(24, Y(90) - 8, 'seuil : 90', K[4], 14, 1, 'start') +
                    seg(X(17.8), Y(w(17.8)), X(21), Y(95), p(1, 0, 0.5), '#B9B3E8', 3) +
                    (p(1) > 0.5
                      ? seg(X(19.75), Y(90), X(19.75), 150, p(1, 0.5), K[2], 2.5, '5 4') +
                        ci(X(19.75), Y(90), 5, K[2]) +
                        tt(X(19.75) - 6, 142, '19,75', K[2], 14, p(1, 0.8), 'end')
                      : '') +
                    (i > 1
                      ? [19, 20]
                          .map((k?: any, j?: any) => {
                            const q = p(2, j * 0.5, j * 0.5 + 0.45);
                            return (
                              ci(X(k), Y(w(k)), 7, K[j ? 3 : 1], q) +
                              tt(X(k) + (j ? 4 : -11), Y(w(k)) + (j ? -13 : 20), w(k), K[j ? 3 : 1], 16, q, j ? 'middle' : 'end')
                            );
                          })
                          .join('')
                      : '');
            },
            s: [
              ['séance 19 : 87 minutes', "Les points montent de 4 en 4 vers le <4:seuil>. À la séance 19, il n'est pas encore atteint.", 3800],
              ['_x = [x:19,75:2]', "On agrandit le dessin. La droite coupe le seuil pour _x = <2:19,75>. Ce nombre n'est pas un rang.", 2600],
              [`${U(19)} = 87 et ${U(20)} = [z:91:3]`, 'La séance 19 est sous le seuil. La séance <3:20> est la première à le dépasser.', 2600]
            ]
          };
        }
      ],

      v_paires: [
        'Associer la première séance et la dernière',
        () => ({
          h: 188,
          d: (p?: any, i?: any) =>
            dixSeances((k?: any) => p(0, k * 0.07, k * 0.07 + 0.3), [p(1), p(2), p(3, 0, 0.3), p(3, 0.35, 0.65), p(3, 0.7, 1)], 0, p(4)),
          s: [
            [
              '15 + 19 + 23 + … + 51',
              "Voici les 10 séances, rangées dans l'ordre. Dans chaque case, on lit la durée en minutes. On veut le total.",
              2000
            ],
            [`${U(1)} + ${U(10)} = [a:15:1] + [b:51:1] = 66`, 'Première paire : on associe la <1:première séance> et la <1:dernière séance>.', 2400],
            [
              `${U(2)} + ${U(9)} = [c:19:2] + [d:47:2] = 66`,
              "Deuxième paire : la <2:deuxième> et l'<2:avant-dernière>. On ajoute 4 d'un côté, on enlève 4 de l'autre : le total reste 66.",
              2400
            ],
            ['23 + 43 = 27 + 39 = 31 + 35 = 66', 'On continue vers le milieu. Chaque séance est utilisée une seule fois.', 4500],
            ['_S = {10|2} × 66 = 5 × 66 = [s:330:3]', 'Les 10 séances forment <3:5 paires de 66 minutes>. Le total est 330 minutes.']
          ]
        })
      ],

      v_total: [
        'Une séance ou plusieurs séances',
        () => {
          const CU: any[] = [15, 34, 57, 84, 115, 150, 189];
          return {
            h: 178,
            d: (p?: any, i?: any) => {
              const m = i ? Math.min(7, Math.floor(p(1) * 7 + 0.001)) : 0;
              return (
                N_(10, (k?: any) => {
                  const n = 15 + 4 * k,
                    y = 8 + k * 16,
                    on = i ? k < m : k === 6 && p(0) > 0.3;
                  return (
                    rc(34, y, n * 4, 14, on ? K[i ? 3 : 1] : '#DAD8EE', 1, 2) +
                    (on ? tt(34 + n * 2, y + 11.6, n, '#fff', 12) : '') +
                    tt(26, y + 12, k + 1, on ? K[0] : K[5], 12, 1, 'end')
                  );
                }) +
                (i
                  ? (m ? tt(292, 86, CU[m - 1], K[3], 26) : '') + tt(292, 106, 'minutes', K[3], 13, m ? 1 : 0)
                  : tt(292, 86, 39, K[1], 26, p(0, 0.3)) + tt(292, 106, 'minutes', K[1], 13, p(0, 0.3)))
              );
            },
            s: [
              [`${U(7)} = [a:39:1]`, '« Combien de temps dure la séance 7 ? » On regarde <1:cette séance seulement> : on calcule un terme.'],
              [
                `_S = ${U(1)} + ${U(2)} + … + ${U(7)} = [s:189:3]`,
                '« Combien de temps durent les 7 premières séances ? » On <3:cumule> les séances 1 à 7 : on calcule une somme.',
                4200
              ]
            ]
          };
        }
      ]
    });
  })();
  SEQ['premiere:0'] = {
    controle,
    seuil: 15,
    rappels: rappels.map((r?: any) => ({ ...r, an: r.an && 'film:' + r.an, b: () => r.b().slice(0, 2) })),
    pb: {},
    parties: [
      { t: 'Découvrir les suites', ic: '🔢', b: p1v2, ids: ['n_suite'], x: 'ss1', e0: 0 },
      { t: 'Les suites arithmétiques', ic: '🪜', b: p2v2, ids: ['suite_suiv', 'suite_terme', 'suite_raison', 'l_seuil'], x: 'ss2', e0: 2 },
      { t: 'La somme des termes', ic: '➕', b: p3v2, ids: ['suite_somme'], x: 'ss3', e0: 7 }
    ]
  };
  SITU['premiere:0'] = [
    [
      'Dans une application de sport, il faut 10 points pour réussir le niveau 1, 40 points pour le niveau 2, 90 points pour le niveau 3 et 160 points pour le niveau 4. On note u~n le nombre de points du niveau _n.',
      'Dans une application de sport, il faut 10_n^{2} points pour réussir le niveau _n. On note u~n = 10_n^{2}.',
      'Dans une application de sport, il faut 10_n^{2} points pour réussir le niveau _n. On note u~n = 10_n^{2}. La fonction _f est définie par _f(_x) = 10_x^{2}.'
    ],
    'Dans un programme de sport, la séance 1 dure 15 minutes. Ensuite, chaque séance dure 4 minutes de plus que la précédente. On note u~n la durée, en minutes, de la séance _n.',
    'Dans un programme de sport, la séance 1 dure 15 minutes. Ensuite, chaque séance dure 4 minutes de plus que la précédente. La séance 10 dure 51 minutes. On cherche la durée totale des 10 premières séances.'
  ];
}
