/* Contenu migré depuis Maths en série (src/vis4.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { st_, bx_, VIS, cerc_ } from './vis1';
import { ln, INK } from './figures';
import { PTSn } from './lyc0';
import { tt, K, rc, CL, ci, mix, fle, poly_, trace, seg } from './film';
import { R, pick, nf, rnd } from './content';
import { C6 } from './col1';
/* ===== V11 : schémas, animations et activités ajoutés en 6e ===== */
(() => {
  const st: any = st_,
    bx: any = bx_;
  /* arrondir */
  const axU: any = (a?: any, b?: any, y?: any, x0: any = 30, x1: any = 310) => {
    const X: any = (v?: any) => x0 + ((v - a) * (x1 - x0)) / (b - a);
    return {
      X,
      g:
        ln(x0 - 14, y, x1 + 14, y, INK, 2.5) +
        PTSn((b - a) * 10 + 1, (k?: any) => ln(X(a + k / 10), y - (k % 10 ? 5 : 11), X(a + k / 10), y + (k % 10 ? 5 : 11), INK, k % 10 ? 1.4 : 2.6)).join('') +
        PTSn(b - a + 1, (k?: any) => tt(X(a + k), y + 30, a + k, K[0], 17)).join('')
    };
  };
  VIS('c_arrond', {
    sc: () => {
      const D: any = axU(3, 4, 62);
      return [
        106,
        D.g +
          rc(D.X(3), 40, D.X(3.5) - D.X(3), 18, CL[4], 1, 2) +
          rc(D.X(3.5), 40, D.X(4) - D.X(3.5), 18, CL[3], 1, 2) +
          tt(D.X(3.25), 34, 'plus proche de 3', K[4], 12.5) +
          tt(D.X(3.76), 34, 'plus proche de 4', K[3], 12.5) +
          ci(D.X(3.7), 62, 7, K[2]) +
          tt(D.X(3.7), 88, '3,7', K[2], 15)
      ];
    },
    fi: () => {
      const a: any = R(2, 8),
        d: any = pick([2, 3, 6, 7, 8]),
        v: any = a + d / 10,
        D: any = axU(a, a + 1, 60),
        n: any = d < 5 ? a : a + 1;
      return {
        h: 100,
        d: (p?: any) =>
          D.g +
          (p(0) ? ci(D.X(a), 60, 9 * p(0), K[1]) + ci(D.X(a + 1), 60, 9 * p(0), K[1]) : '') +
          (p(1) ? ci(mix(D.X(a), D.X(v), p(1)), 60, 7, K[2]) + tt(mix(D.X(a), D.X(v), p(1)), 42, nf(v), K[2], 15) : '') +
          (p(2) ? ln(D.X(a + 0.5), 22, D.X(a + 0.5), 76, K[4], 3, '5 4') + tt(D.X(a + 0.5), 16, 'milieu', K[4], 13) : '') +
          (p(3) ? fle(D.X(v), 74, mix(D.X(v), D.X(n), 0.92), 74, p(3), K[3]) : ''),
        s: [
          [`[a:${a}:1] &lt; ${nf(v)} &lt; [b:${a + 1}:1]`, `On <1:encadre> ${nf(v)} entre deux nombres entiers qui se suivent.`],
          [`[v:${nf(v)}:2]`, `On place <2:${nf(v)}> : on avance de ${d} dixièmes à partir de ${a}.`],
          [`[d:${d}:2] ${d < 5 ? '&lt;' : '>'} [m:5:4]`, `On compare avec le <4:milieu>. Le chiffre des dixièmes est ${d}.`],
          [`${nf(v)} ≈ [n:${n}:3]`, `${nf(v)} est plus proche de <3:${n}>. C'est son arrondi à l'unité.`]
        ]
      };
    },
    im: [100, () => bx(16, 14, 92, 70, 'pain|1,20 €', 1) + bx(124, 14, 92, 70, 'fromage|4,85 €', 2) + bx(232, 14, 92, 70, 'fruits|3,10 €', 3)],
    act: {
      t: 'Un billet de 10 € suffit-il ?',
      s: 'Dans un magasin, on a choisi du pain à 1,20 €, du fromage à 4,85 € et des fruits à 3,10 €. On a un billet de 10 €. On veut savoir vite, de tête, si cela suffit.',
      q: 'Le billet de 10 € suffit-il pour payer ?',
      av: ['Oui', 'Non', 'Il manque 1 €'],
      m: {
        c: 'Placer le curseur sur le nombre entier le plus proche de 4,85.',
        s: [['Nombre entier', 3, 6, 1, 3]],
        h: 104,
        d: (v?: any) => {
          const D: any = axU(3, 6, 52);
          return D.g + ci(D.X(4.85), 52, 7, K[2]) + tt(D.X(4.85), 34, '4,85', K[2], 15) + ci(D.X(v), 52, 9, K[1]) + ln(D.X(v), 70 + 20, D.X(4.85), 90, K[3], 5);
        },
        b: (v?: any) => `Distance entre <1:${v}> et <2:4,85> : <3:${nf(rnd(Math.abs(v - 4.85), 2))}>`,
        ok: (v?: any) => v === 5,
        non: 'Un autre nombre entier est plus proche.',
        oui: '4,85 est à 0,15 de 5 et à 0,85 de 4. On peut remplacer 4,85 par 5 pour calculer de tête.'
      },
      e: [
        st('1,20 ≈ §', "Quel est l'entier le plus proche de 1,20 ?", 1, 'Comparer la distance à 1 et la distance à 2.'),
        st('3,10 ≈ §', "Quel est l'entier le plus proche de 3,10 ?", 3, '3,10 est juste après 3.', 3),
        st('[[1]] + [[5]] + [[3]] = § €', 'Quel est le total avec les prix arrondis ?', 9, "C'est un ordre de grandeur."),
        st('1,20 + 4,85 + 3,10 = § €', 'Quel est le total exact ?', 9.15, 'Aligner les virgules.')
      ],
      c: "Arrondir, c'est remplacer un nombre par un nombre proche, plus simple. On peut ainsi prévoir un résultat, puis vérifier un calcul."
    },
    ap: {
      o: [
        'Nombre entier',
        'Distance avec 4,85',
        [3, 4, 5, 6],
        (v?: any) => Math.abs(v - 4.85),
        "Quel est l'arrondi à l'unité de 4,85 ?",
        ['5, car la distance est la plus petite', '4, car 4,85 commence par 4', '6, car on prend le plus grand']
      ],
      k: "Arrondir un nombre, c'est prendre le nombre {{le plus proche}}, avec la précision demandée. Le résultat obtenu est {{un ordre de grandeur}}.",
      t: ["Un livre coûte 12,90 €. Quel est l'arrondi de ce prix à l'unité, en euros ?", 13, 'Le chiffre des dixièmes est 9.']
    }
  });
  /* × 0,1 */
  const NUM: any = [
      ['centaines', 'c'],
      ['dizaines', 'd'],
      ['unités', 'u'],
      ['dixièmes', '1/10'],
      ['centièmes', '1/100']
    ],
    grN: any = (hh: any = 74) =>
      NUM.map(
        (n?: any, i?: any) =>
          rc(12 + i * 63.2, 8, 63.2, 24, CL[i < 3 ? 1 : 2], 1, 0, INK) +
          tt(43.6 + i * 63.2, 25, n[0], INK, 11.5) +
          rc(12 + i * 63.2, 32, 63.2, hh - 32, '#fff', 1, 0, INK)
      ).join('') + tt(12 + 3 * 63.2, hh - 6, ',', K[4], 26);
  const cx5: any = (i?: any) => 43.6 + i * 63.2;
  VIS('c_dixieme', {
    sc: () => [
      142,
      grN(112) +
        tt(cx5(1), 58, '4', K[1], 22) +
        tt(cx5(2), 58, '5', K[1], 22) +
        tt(cx5(2), 100, '4', K[3], 22) +
        tt(cx5(3), 100, '5', K[3], 22) +
        fle(cx5(1), 66, cx5(2) - 8, 86, 1, K[2]) +
        fle(cx5(2), 66, cx5(3) - 8, 86, 1, K[2]) +
        tt(170, 134, '45 × 0,1 = 4,5', K[3], 16)
    ],
    fi: () => {
      const a: any = R(2, 9),
        b: any = R(1, 9),
        h: any = R(0, 1),
        k: any = h ? 100 : 10,
        v: any = 10 * a + b;
      return {
        h: 96,
        d: (p?: any) =>
          grN(90) +
          [a, b].map((c?: any, i?: any) => tt(mix(cx5(1 + i), cx5(1 + i + (h ? 2 : 1)), p(2)), 68, c, K[p(2) > 0.5 ? 3 : 1], 24)).join('') +
          (h ? tt(cx5(2), 68, '0', K[5], 24, p(3)) : ''),
        s: [
          [`[v:${v}:1] × ${h ? '0,01' : '0,1'}`, `On écrit <1:${v}> dans le tableau : ${a} dizaines et ${b} unité${b > 1 ? 's' : ''}.`],
          [`${h ? '0,01 = {1|100}' : '0,1 = {1|10}'}`, `Multiplier par ${h ? 'un centième' : 'un dixième'}, c'est <2:diviser par ${k}>.`],
          [`${v} divisé par ${k}`, `Chaque chiffre vaut <3:${k} fois moins>. Il change de colonne.`],
          [
            `${v} × ${h ? '0,01' : '0,1'} = [r:${nf(v / k)}:3]`,
            `On lit le résultat : <3:${nf(v / k)}>. ${h ? 'On écrit 0 dans la colonne des unités.' : 'Il est plus petit que le nombre de départ.'}`
          ]
        ]
      };
    },
    im: [
      108,
      () =>
        PTSn(9, (k?: any) =>
          poly_(
            [
              [70, 88 - k * 7],
              [210, 88 - k * 7],
              [250, 70 - k * 7],
              [110, 70 - k * 7]
            ],
            k % 2 ? '#fff' : CL[1],
            K[1]
          )
        ).join('') +
        ln(266, 14, 266, 88, K[2], 3) +
        tt(296, 56, '?', K[2], 24)
    ],
    act: {
      t: 'Une pile de feuilles',
      s: 'Une feuille de papier a une épaisseur de 0,1 mm. On empile des feuilles.',
      q: "Quelle est l'épaisseur d'une pile de 50 feuilles ?",
      av: ['5 mm', '50 mm', '500 mm'],
      m: {
        c: 'Régler le nombre de feuilles pour obtenir une pile de 3 mm.',
        s: [['Feuilles', 0, 50, 10, 10]],
        h: 130,
        d: (v?: any) => {
          const e: any = 1.9;
          return (
            PTSn(v, (k?: any) => rc(60, 112 - (k + 1) * e, 130, e - 0.3, k % 10 < 5 ? K[1] : K[2], 1, 0, 'none')).join('') +
            ln(204, 112, 204, 112 - 5.2 * 19, INK, 2) +
            PTSn(6, (k?: any) => ln(204, 112 - k * 19, 214, 112 - k * 19, INK, 2) + tt(222, 117 - k * 19, `${k} mm`, K[0], 13, 1, 'start')).join('')
          );
        },
        b: (v?: any) => `<1:${v} feuilles> : <3:${nf(v / 10)} mm>`,
        ok: (v?: any) => v === 30,
        non: 'La pile ne mesure pas 3 mm.',
        oui: 'Il faut 30 feuilles : 10 feuilles font 1 mm, donc 30 feuilles font 3 mm.'
      },
      e: [
        st('10 feuilles : [[10]] × 0,1 = § mm', "Quelle est l'épaisseur de 10 feuilles ?", 1, '10 dixièmes font une unité.', 10),
        st('50 feuilles : [[50]] × 0,1 = § mm', "Quelle est l'épaisseur de 50 feuilles ?", 5, 'Combien de paquets de 10 feuilles y a-t-il ?', 50),
        st("Multiplier par 0,1, c'est diviser par §", 'Quelle division donne le même résultat ?', 10, 'Comparer 50 et 5.'),
        st('Le résultat est § que 50', 'Comparer le résultat avec le nombre de départ.', ['plus petit', 'plus grand'], '5 et 50')
      ],
      c: "Une multiplication ne donne pas toujours un nombre plus grand. Multiplier par 0,1, c'est prendre un dixième, donc diviser par 10."
    },
    ap: {
      o: [
        'Nombre de feuilles',
        'Épaisseur (mm)',
        [10, 20, 40, 50],
        (v?: any) => v / 10,
        "Comment passe-t-on du nombre de feuilles à l'épaisseur ?",
        ['On divise par 10', 'On multiplie par 10', 'On enlève 10']
      ],
      k: 'Multiplier par 0,1 revient à {{diviser par dix}}. Multiplier par 0,01 revient à {{diviser par cent}}.',
      t: ["Une feuille a une épaisseur de 0,1 mm. Quelle est l'épaisseur de 80 feuilles, en mm ?", 8, '80 divisé par 10']
    }
  });
  /* quotient */
  const bandes: any = (n?: any, d?: any, y0?: any, o: any = {}) =>
    PTSn(n, (j?: any) =>
      PTSn(d, (i?: any) => rc(30 + (i * 240) / d, y0 + j * 30, 240 / d, 24, (o.c || ((a?: any, b?: any) => (b === 0 ? K[2] : CL[1])))(j, i), 1, 1, K[1])).join(
        ''
      )
    ).join('');
  VIS('c_quot', {
    sc: () => [
      134,
      bandes(3, 4, 6) +
        fle(60, 98, 60, 108, 1, K[2]) +
        PTSn(3, (i?: any) => rc(30 + i * 60, 110, 60, 20, K[2], 1, 1, INK)).join('') +
        rc(210, 110, 60, 20, '#fff', 1, 1, K[5]) +
        tt(304, 126, '3 quarts', K[2], 13)
    ],
    fi: () => {
      const [n, d]: any = pick([
        [3, 4],
        [2, 5],
        [2, 3],
        [3, 5],
        [4, 5]
      ]);
      return {
        h: 40 + n * 30 + 30,
        d: (p?: any) =>
          bandes(n, p(1) > 0.4 ? d : 1, 8, { c: (j?: any, i?: any) => (p(2) > j / n && i === 0 && p(1) > 0.4 ? K[2] : CL[1]) }) +
          (p(3) ? PTSn(n, (j?: any) => rc(mix(30, 30 + (j * 240) / d, p(3)), mix(8 + j * 30, 20 + n * 30, p(3)), 240 / d, 24, K[2], 1, 1, INK)).join('') : ''),
        s: [
          [`[n:${n}:1] bandes pour [d:${d}:4] personnes`, `On partage <1:${n} bandes> de papier entre <4:${d} personnes>.`],
          [`1 bande partagée en [d:${d}:4]`, `On coupe chaque bande en <4:${d} parts égales>.`],
          [`une part : {1|${d}}`, `Chaque personne prend <2:une part de chaque bande>.`],
          [`{[n:${n}:1]|[d:${d}:4]} de bande`, `Elle a reçu <2:${n} parts> : c'est {${n}|${d}} de bande, le quotient de ${n} par ${d}.`]
        ]
      };
    },
    im: [
      96,
      () =>
        PTSn(3, (k?: any) => `<circle cx="${50 + k * 62}" cy="48" r="28" fill="${CL[2]}" stroke="${K[2]}" stroke-width="3"/>`).join('') +
        PTSn(4, (k?: any) => ci(236 + k * 28, 34, 9, K[1]) + rc(227 + k * 28, 46, 18, 26, K[1], 1, 7)).join('')
    ],
    act: {
      t: 'Trois crêpes pour quatre',
      s: 'Quatre personnes veulent se partager trois crêpes, sans rien laisser. Chaque personne doit recevoir la même quantité.',
      q: 'Que reçoit chaque personne ?',
      av: ['Trois quarts de crêpe', 'Un quart de crêpe', 'Une crêpe entière'],
      m: {
        c: 'Choisir en combien de parts égales couper chaque crêpe pour que le partage entre 4 personnes soit possible, avec le moins de parts.',
        s: [['Parts par crêpe', 1, 6, 1, 2]],
        h: 150,
        d: (v?: any) => {
          const n: any = 3 * v,
            q: any = Math.floor(n / 4);
          return (
            PTSn(3, (j?: any) => {
              const x: any = 62 + j * 108,
                y: any = 52,
                r: any = 44;
              let g: any = '';
              for (let i: any = 0; i < v; i++) {
                const a: any = -Math.PI / 2 + (i * 2 * Math.PI) / v,
                  b: any = a + (2 * Math.PI) / v,
                  m: any = j * v + i,
                  w: any = Math.floor(m / Math.max(1, q)),
                  c: any = q && w < 4 ? w + 1 : 5;
                g +=
                  v === 1
                    ? ci(x, y, r, CL[5]) + cerc_(x, y, r, INK)
                    : `<path d="M${x} ${y} L${x + r * Math.cos(a)} ${y + r * Math.sin(a)} A${r} ${r} 0 0 1 ${x + r * Math.cos(b)} ${y + r * Math.sin(b)} Z" fill="${c === 5 ? '#fff' : K[c]}" fill-opacity="${c === 5 ? 1 : 0.75}" stroke="${INK}" stroke-width="2"/>`;
              }
              return g;
            }).join('') +
            PTSn(
              4,
              (k?: any) => rc(24 + k * 76, 116, 18, 18, K[k + 1], 0.75, 4) + tt(48 + k * 76, 130, `${q} part${q > 1 ? 's' : ''}`, K[0], 13, 1, 'start')
            ).join('')
          );
        },
        b: (v?: any) => `<2:${3 * v} parts> pour 4 personnes : il en reste <4:${(3 * v) % 4}>`,
        ok: (v?: any) => v === 4,
        non: "Il reste des parts, ou certaines personnes n'ont rien.",
        oui: 'Avec des quarts, il y a 12 parts : chaque personne en reçoit 3, et il ne reste rien.'
      },
      e: [
        st('En tout : 3 × [[4]] = § parts', 'Combien de parts obtient-on ?', 12, '4 parts dans chaque crêpe', 4),
        st('{[[12]]|[[4]]} = § parts par personne', 'Combien de parts reçoit chaque personne ?', 3, 'Partager 12 parts entre 4 personnes.', 4),
        st('Chaque part est § de crêpe', 'Quelle fraction de crêpe représente une part ?', ['{1|4}', '{1|3}'], 'Une crêpe est coupée en 4 parts égales.', 4),
        st('4 × {3|4} = §', 'Combien de crêpes obtient-on en réunissant les parts des 4 personnes ?', 3, 'On retrouve les crêpes du départ.', 4)
      ],
      c: "Partager 3 crêpes entre 4 personnes, c'est donner {3|4} de crêpe à chacune. La fraction {3|4} est le quotient de 3 par 4."
    },
    ap: {
      o: [
        'Nombre de personnes',
        'Nombre de parts, avec 3 crêpes coupées en autant de parts que de personnes',
        [2, 4, 5, 6],
        (v?: any) => 3 * v,
        'Que reçoit chacune des 5 personnes ?',
        ['3 parts sur 5, soit {3|5} de crêpe', '5 parts sur 3, soit {5|3} de crêpe', '1 part sur 5, soit {1|5} de crêpe']
      ],
      k: "La fraction {3|4} est {{le quotient de 3 par 4}}. C'est le nombre qui, multiplié par 4, {{donne 3}}.",
      t: ['On partage 5 kg de pommes entre 4 familles. Quelle masse reçoit chaque famille, en kg ?', 1.25, 'Diviser 5 par 4.']
    }
  });
  /* additionner des fractions */
  const ban: any = (y?: any, d?: any, f?: any, w: any = 280, x: any = 30) => PTSn(d, (i?: any) => rc(x + (i * w) / d, y, w / d, 28, f(i), 1, 1, INK)).join('');
  VIS('c_frac6', {
    sc: () => [
      126,
      ban(8, 5, (i?: any) => (i < 2 ? K[1] : i < 3 ? K[2] : '#fff')) +
        tt(86, 56, '2 cinquièmes', K[1], 13) +
        tt(226, 56, '1 cinquième', K[2], 13) +
        ban(70, 5, (i?: any) => (i < 3 ? K[3] : '#fff')) +
        tt(114, 118, '3 cinquièmes', K[3], 14)
    ],
    fi: () => {
      const [a, d, m, b]: any = pick([
          [1, 2, 2, 1],
          [1, 3, 2, 3],
          [2, 3, 2, 1],
          [1, 2, 3, 2],
          [1, 4, 2, 3]
        ]),
        D: any = d * m;
      return {
        h: 122,
        d: (p?: any) =>
          ban(8, p(1) > 0.5 ? D : d, (i?: any) => (i < (p(1) > 0.5 ? a * m : a) ? K[1] : '#fff')) +
          ban(46, D, (i?: any) => (i < b ? K[2] : '#fff')) +
          (p(2) ? ban(86, D, (i?: any) => (i < a * m * Math.min(1, p(2) * 2) ? K[1] : i < a * m + b * Math.max(0, p(2) * 2 - 1) ? K[2] : '#fff')) : ''),
        s: [
          [`{[a:${a}:1]|${d}} + {[b:${b}:2]|${D}}`, `Les parts n'ont pas la même taille : on ne peut pas encore les compter ensemble.`],
          [`{[a:${a}:1]|${d}} = {[c:${a * m}:1]|${D}}`, `On partage chaque part bleue en ${m}. La quantité ne change pas.`],
          [`{[c:${a * m}:1]|${D}} + {[b:${b}:2]|${D}}`, `Toutes les parts ont maintenant <0:la même taille>. On les met bout à bout.`],
          [`{[c:${a * m}:1] + [b:${b}:2]|${D}} = {[r:${a * m + b}:3]|${D}}`, `On ajoute les <3:numérateurs>. Le dénominateur ne change pas.`]
        ]
      };
    },
    im: [
      92,
      () =>
        ban(14, 8, (i?: any) => (i < 3 ? K[1] : i < 5 ? K[2] : '#fff')) +
        tt(82, 64, 'midi', K[1], 14) +
        tt(205, 64, 'goûter', K[2], 14) +
        tt(265, 64, '?', K[5], 16)
    ],
    act: {
      t: 'La plaque de chocolat',
      s: 'Une plaque de chocolat est partagée en 8 barres égales. À midi, on mange {1|4} de la plaque. Au goûter, on mange {3|8} de la plaque.',
      q: 'Quelle fraction de la plaque a-t-on mangée ?',
      av: ['{5|8}', '{4|12}', '{4|8}'],
      m: {
        c: "Régler le nombre de barres bleues pour qu'elles représentent exactement {1|4} de la plaque.",
        s: [['Barres bleues', 0, 5, 1, 1]],
        h: 120,
        d: (v?: any) =>
          ban(10, 4, (i?: any) => (i < 1 ? K[1] : '#fff')) +
          tt(172, 58, 'un quart de la plaque', K[1], 12.5) +
          ban(68, 8, (i?: any) => (i < v ? K[1] : i < v + 3 ? K[2] : '#fff')) +
          ln(100, 6, 100, 104, K[4], 2.5, '5 4'),
        b: (v?: any) => `<1:${v} barre${v > 1 ? 's' : ''}> et <2:3 barres> : <3:${v + 3} barres sur 8>`,
        ok: (v?: any) => v === 2,
        non: "Les deux parties bleues n'ont pas la même longueur.",
        oui: "Un quart de la plaque, c'est 2 barres sur 8. On compte alors 5 barres mangées sur 8."
      },
      e: [
        st('{1|4} = {§|8}', 'Combien de huitièmes font un quart ?', 2, 'Chaque quart contient 2 barres.', 2),
        st('{[[2]]|8} + {3|8} = {§|8}', 'Quel est le numérateur de la somme ?', 5, 'Compter les barres mangées.', 2),
        st('{8|8} − {[[5]]|8} = {§|8}', 'Combien de huitièmes reste-t-il ?', 3, 'La plaque entière est {8|8}.', 2),
        st('Dans la somme, le dénominateur §', 'Que devient le dénominateur ?', ['ne change pas', 'est doublé'], 'La taille des barres reste la même.')
      ],
      c: 'On peut ajouter deux fractions quand leurs parts ont la même taille. On ajoute alors les numérateurs, et le dénominateur reste le même.'
    },
    ap: {
      o: [
        'Barres mangées à midi',
        'Barres mangées en tout, avec les 3 du goûter',
        [1, 2, 4, 5],
        (v?: any) => v + 3,
        'À midi, on mange la moitié de la plaque. Quelle fraction a-t-on mangée en tout ?',
        ['{7|8}', '{4|10}', '{4|16}']
      ],
      k: 'Pour ajouter des fractions de même dénominateur, on ajoute {{les numérateurs}} et on garde {{le dénominateur}}.',
      t: ['Un gâteau est coupé en 12 parts. On mange {1|3} du gâteau, puis {5|12}. Combien de parts a-t-on mangées ?', 9, "{1|3} du gâteau, c'est 4 parts."]
    }
  });
  /* aire */
  const carr: any = (L?: any, l?: any, u?: any, x?: any, y?: any, f?: any) =>
    PTSn(L * l, (k?: any) => rc(x + (k % L) * u, y + Math.floor(k / L) * u, u, u, f(k % L, Math.floor(k / L)), 1, 0, K[1])).join('');
  VIS('c_aire6', {
    sc: () => [
      138,
      carr(6, 4, 26, 92, 6, () => CL[1]) +
        rc(92, 6, 26, 26, K[2], 1, 0, K[1]) +
        tt(170, 130, '6 cm', K[0], 15) +
        tt(82, 63, '4 cm', K[0], 15, 1, 'end') +
        tt(258, 24, '1 cm²', K[2], 14, 1, 'start') +
        ln(254, 19, 122, 19, K[2], 1.8, '4 3')
    ],
    fi: () => {
      const L: any = R(4, 8),
        l: any = R(2, 4),
        u: any = Math.min(28, 110 / l),
        x: any = 170 - (L * u) / 2;
      return {
        h: l * u + 34,
        d: (p?: any) =>
          rc(x, 6, L * u, l * u, '#fff', 1, 0, K[1]) +
          (p(1) ? carr(Math.max(1, Math.round(L * p(1))), 1, u, x, 6, () => K[2]) : '') +
          (p(2) ? PTSn(l, (j?: any) => (p(2) * l > j ? carr(L, 1, u, x, 6 + j * u, () => (j ? CL[2] : K[2])) : '')).join('') : '') +
          tt(170, 6 + l * u + 20, L + ' cm', K[1], 15) +
          tt(x - 8, 10 + (l * u) / 2, l + ' cm', K[4], 15, 1, 'end'),
        s: [
          [`[L:${L}:1] cm sur [l:${l}:4] cm`, `On veut mesurer la surface de ce rectangle avec des carrés de 1 cm de côté.`],
          [`1 rangée : [L:${L}:1] carrés`, `Dans la longueur, on place <2:${L} carrés>.`],
          [`[l:${l}:4] rangées de [L:${L}:1] carrés`, `Dans la largeur, il y a <4:${l} rangées>.`],
          [`[L:${L}:1] × [l:${l}:4] = [r:${L * l}:3] cm²`, `Le rectangle contient <3:${L * l} carrés> de 1 cm² : c'est son aire.`]
        ]
      };
    },
    im: [
      112,
      () =>
        rc(30, 14, 130, 60, CL[1], 1, 2, K[1]) +
        tt(95, 50, 'chambre A', K[1], 14) +
        tt(95, 96, '5 m sur 2 m', K[0], 14) +
        rc(220, 8, 78, 72, CL[2], 1, 2, K[2]) +
        tt(259, 48, 'chambre B', K[2], 14) +
        tt(259, 100, '4 m sur 3 m', K[0], 14)
    ],
    act: {
      t: 'Quelle chambre choisir ?',
      s: 'Deux chambres sont rectangulaires. La chambre A mesure 5 m sur 2 m. La chambre B mesure 4 m sur 3 m. On fait le tour de chaque chambre : il mesure 14 m dans les deux cas.',
      q: 'Les deux chambres offrent-elles la même surface au sol ?',
      av: ['Non, la chambre B est plus grande', 'Oui, car leur tour est le même', 'Non, la chambre A est plus grande'],
      m: {
        c: 'Le tour reste égal à 14 m. Régler la longueur pour obtenir le rectangle qui contient le plus de carreaux.',
        s: [['Longueur', 4, 6, 1, 6, 'm']],
        h: 152,
        d: (v?: any) => {
          const l: any = 7 - v,
            u: any = 32,
            x: any = 170 - (v * u) / 2;
          return carr(v, l, u, x, 12, () => CL[1]) + tt(170, 12 + l * u + 20, `${v} m`, K[1], 15) + tt(x - 8, 18 + (l * u) / 2, `${l} m`, K[4], 15, 1, 'end');
        },
        b: (v?: any) => `Tour : 14 m. Surface : <3:${v * (7 - v)} carreaux de 1 m²>`,
        ok: (v?: any) => v === 4,
        non: 'Une autre longueur donne plus de carreaux.',
        oui: 'Avec 4 m sur 3 m, on compte 12 carreaux. Le tour est pourtant le même que celui des autres rectangles.'
      },
      e: [
        st('Chambre A : 2 rangées de 5 carreaux, soit § m²', 'Quelle est la surface de la chambre A ?', 10, '5 + 5', 5),
        st('Chambre B : [[4]] × [[3]] = § m²', 'Quelle est la surface de la chambre B ?', 12, '3 rangées de 4 carreaux', 4),
        st('Tour de A : 5 + 2 + 5 + 2 = § m', 'Quel est le périmètre de la chambre A ?', 14, 'Ajouter les quatre côtés.', 5),
        st('Même périmètre et aires §', 'Que peut-on dire des deux aires ?', ['différentes', 'égales'], 'Comparer 10 et 12.')
      ],
      c: "Le périmètre mesure le tour, l'aire mesure la surface. L'aire d'un rectangle est le nombre de carrés unités : longueur × largeur."
    },
    ap: {
      o: [
        'Longueur du rectangle (m)',
        'Surface (m²), avec un tour de 14 m',
        [4, 5, 6],
        (v?: any) => v * (7 - v),
        "Que se passe-t-il quand le rectangle s'allonge, avec le même tour ?",
        ['Sa surface diminue', 'Sa surface augmente', 'Sa surface ne change pas']
      ],
      k: "L'aire mesure {{la surface d'une figure}}. Pour un rectangle, on multiplie {{la longueur par la largeur}}.",
      t: ['Une table rectangulaire mesure 2 m sur 1,5 m. Quelle est son aire, en m² ?', 3, '2 × 1,5']
    }
  });
  /* cubes */
  const etg: any = (L?: any, l?: any, h?: any, u?: any, x?: any, y?: any, c: any = 1) =>
    C6.pile(
      PTSn(l, () => PTSn(L, () => h)),
      { x, y, u, c }
    );
  VIS('c_cubes', {
    sc: () => [
      142,
      etg(3, 2, 1, 26, 12, 118) +
        tt(62, 136, '1 étage : 6 cubes', K[0], 13) +
        fle(136, 90, 172, 90, 1, K[2]) +
        etg(3, 2, 2, 26, 200, 118, 2) +
        tt(254, 136, '2 étages : 12 cubes', K[0], 13)
    ],
    fi: () => {
      const L: any = R(3, 4),
        l: any = 2,
        h: any = R(2, 3),
        u: any = 25;
      return {
        h: 138,
        d: (p?: any) =>
          p(1) < 1 && !p(1)
            ? C6.pile([PTSn(L, (i?: any) => 1)], { x: 90, y: 128, u, c: 2 })
            : !p(2)
              ? C6.pile(
                  PTSn(l, (j?: any) => PTSn(L, () => (j === 0 || p(1) > 0.5 ? 1 : 0))),
                  { x: 90, y: 128, u, c: 2 }
                )
              : etg(L, l, 1 + Math.round((h - 1) * p(2)), u, 90, 128, p(3) > 0.5 ? 3 : 2),
        s: [
          [`[L:${L}:2] cubes dans une rangée`, `Chaque cube mesure 1 cm de côté : son volume est 1 cm³.`],
          [`[L:${L}:2] × [l:${l}:4] = [e:${L * l}:1] cubes`, `Il y a <4:${l} rangées> dans un étage. Celle de derrière est en partie cachée.`],
          [`[h:${h}:4] étages de [e:${L * l}:1] cubes`, `On empile <4:${h} étages> identiques.`],
          [`[h:${h}:4] × [e:${L * l}:1] = [r:${L * l * h}:3] cm³`, `L'assemblage contient <3:${L * l * h} cubes>.`]
        ]
      };
    },
    im: [118, () => etg(4, 2, 3, 22, 100, 108)],
    act: {
      t: 'Combien de cubes cachés ?',
      s: 'Des cubes de 1 cm de côté sont rangés dans une boîte : 4 dans la longueur, 2 dans la largeur, sur 3 étages. Sur la photo, on ne voit que 18 cubes.',
      q: 'La boîte contient-elle plus de 18 cubes ?',
      av: ['Oui, certains sont cachés', 'Non, il y en a exactement 18', 'Non, il y en a moins'],
      m: {
        c: "Ajouter des étages jusqu'à obtenir la boîte de la photo : 3 étages.",
        s: [['Étages', 1, 4, 1, 1]],
        h: 146,
        d: (v?: any) => etg(4, 2, v, 25, 90, 138),
        b: (v?: any) => `<1:${v} étage${v > 1 ? 's' : ''}> de 8 cubes : <3:${8 * v} cubes>`,
        ok: (v?: any) => v === 3,
        non: "Ce n'est pas la boîte de la photo.",
        oui: 'Avec 3 étages de 8 cubes, il y a 24 cubes. Certains sont cachés sur la photo.'
      },
      e: [
        st('Un étage : [[4]] × [[2]] = § cubes', 'Combien de cubes contient un étage ?', 8, '2 rangées de 4 cubes', 1),
        st('La boîte : [[3]] × [[8]] = § cubes', 'Combien de cubes contient la boîte ?', 24, '3 étages de 8 cubes', 3),
        st('Cubes cachés : [[24]] − [[18]] = §', 'Combien de cubes sont cachés ?', 6, 'Total moins cubes visibles', 3),
        st('Le volume de la boîte est § cm³', 'Quel est le volume, avec des cubes de 1 cm³ ?', 24, 'Un cube = 1 cm³', 3)
      ],
      c: "Le volume mesure l'espace occupé. On compte les cubes étage par étage, sans oublier ceux que l'on ne voit pas."
    },
    ap: {
      o: [
        "Nombre d'étages",
        'Volume (cm³)',
        [1, 2, 3, 4],
        (v?: any) => 8 * v,
        'Que se passe-t-il quand on ajoute un étage ?',
        ['Le volume augmente de 8 cm³', 'Le volume augmente de 1 cm³', 'Le volume double']
      ],
      k: "Le volume est la mesure de {{l'espace occupé}} par un solide. Un cube de 1 cm de côté a un volume de {{1 centimètre cube}}.",
      t: ['Une boîte contient 5 étages de 6 cubes de 1 cm³. Quel est son volume, en cm³ ?', 30, '5 × 6']
    }
  });
  /* médiatrice */
  const mdt: any = (m?: any, o: any = {}) => {
    const A: any = [70, 104],
      B: any = [270, 104],
      M: any = [170, 104 - m];
    return (
      ln(...A, ...B, INK, 3) +
      (o.d === 0 ? '' : ln(170, 6, 170, 140, K[2], 3)) +
      ci(...A, 6, K[1]) +
      ci(...B, 6, K[1]) +
      tt(56, 110, 'A', K[1], 16) +
      tt(284, 110, 'B', K[1], 16)
    );
  };
  VIS('c_media', {
    sc: () => [
      146,
      mdt(0) +
        `<path d="M170 92 h12 v12" fill="none" stroke="${K[2]}" stroke-width="2"/>` +
        ln(116, 97, 124, 111, K[4], 2.5) +
        ln(216, 97, 224, 111, K[4], 2.5) +
        ln(70, 104, 170, 34, K[3], 2.6, '6 4') +
        ln(270, 104, 170, 34, K[3], 2.6, '6 4') +
        ci(170, 34, 6, K[3]) +
        tt(186, 32, 'M', K[3], 16) +
        tt(252, 24, 'médiatrice', K[2], 13) +
        tt(100, 60, 'MA', K[3], 13) +
        tt(242, 60, 'MB', K[3], 13)
    ],
    fi: () => {
      const r: any = 124,
        h: any = Math.sqrt(r * r - 100 * 100),
        arcs: any = (x?: any, c?: any, p?: any, d?: any) => {
          const a0: any = Math.asin(88 / r);
          return PTSn(1, () => {
            const pts: any = PTSn(31, (k?: any) => {
              const a: any = -a0 + (2 * a0 * k) / 30;
              return [x + d * r * Math.cos(a), 92 - r * Math.sin(a)];
            });
            return trace(pts, p, c, 3);
          }).join('');
        };
      return {
        h: 184,
        d: (p?: any) =>
          ln(70, 92, 270, 92, INK, 3) +
          ci(70, 92, 6, K[1]) +
          ci(270, 92, 6, K[1]) +
          tt(56, 98, 'A', K[1], 16) +
          tt(284, 98, 'B', K[1], 16) +
          arcs(70, K[1], p(0), 1) +
          arcs(270, K[4], p(1), -1) +
          (p(2) ? ci(170, 92 - h, 7 * p(2), K[3]) + ci(170, 92 + h, 7 * p(2), K[3]) : '') +
          seg(170, 6, 170, 178, p(3), K[2], 3.5),
        s: [
          ['compas : centre [A:A:1]', 'On écarte le compas de plus de la moitié de AB. On trace un <1:arc de centre A>.'],
          ['même écartement, centre [B:B:4]', "Sans changer l'écartement, on trace un <4:arc de centre B>."],
          ['', "Les <3:deux points d'intersection> sont à la même distance de A et de B."],
          ['', 'La droite qui les joint est la <2:médiatrice> du segment [AB].']
        ]
      };
    },
    im: [
      100,
      () =>
        bx(16, 40, 74, 44, 'école A', 1) +
        bx(250, 40, 74, 44, 'école B', 1) +
        ln(94, 62, 246, 62, K[5], 3, '7 5') +
        ci(170, 26, 13, K[2]) +
        tt(170, 32, '?', '#fff', 16)
    ],
    act: {
      t: 'Un arrêt de bus équitable',
      s: "Deux écoles A et B se trouvent dans la même rue. On veut placer un arrêt de bus S à la même distance des deux écoles. La rue est en travaux : l'arrêt ne peut pas être dans la rue.",
      q: 'Combien de places possibles existe-t-il pour cet arrêt ?',
      av: ['Une infinité', 'Une seule', 'Deux'],
      m: {
        c: "Déplacer l'arrêt horizontalement pour qu'il soit à la même distance des deux écoles.",
        s: [
          ['Position de S', 0, 10, 1, 2],
          ['Hauteur', 1, 4, 1, 2]
        ],
        h: 150,
        d: (v?: any, h?: any) => {
          const X: any = 50 + v * 24,
            Y: any = 118 - h * 26;
          return (
            ln(50, 118, 290, 118, INK, 3) +
            ci(50, 118, 7, K[1]) +
            ci(290, 118, 7, K[1]) +
            tt(50, 142, 'A', K[1], 16) +
            tt(290, 142, 'B', K[1], 16) +
            ln(50, 118, X, Y, K[3], 3) +
            ln(290, 118, X, Y, K[4], 3) +
            ci(X, Y, 8, K[2]) +
            tt(X, Y - 13, 'S', K[2], 16)
          );
        },
        b: (v?: any, h?: any) =>
          `SA ≈ <3:${nf(rnd(Math.hypot(v * 24, h * 26) / 2.4, 0))} m> ; SB ≈ <4:${nf(rnd(Math.hypot(240 - v * 24, h * 26) / 2.4, 0))} m>`,
        ok: (v?: any) => v === 5,
        non: 'Les deux distances sont différentes.',
        oui: "S est au milieu, à n'importe quelle hauteur. Les places possibles forment une droite."
      },
      e: [
        st(
          'Quand SA = SB, S est au-dessus §',
          'Au-dessus de quel point du segment se trouve S ?',
          ['du milieu de [AB]', 'du point A'],
          'Changer la hauteur : la position ne change pas.',
          [5, 4]
        ),
        st('Si AB = 100 m, le milieu est à § m de A', 'À quelle distance de A se trouve le milieu ?', 50, 'La moitié de 100', [5, 1]),
        st(
          'La droite formée par ces points est § à la rue',
          'Quelle est sa direction ?',
          ['perpendiculaire', 'parallèle'],
          "Observer l'angle avec la rue.",
          [5, 3]
        ),
        st('Si SA = 65 m, alors SB = § m', 'Quelle est la distance de S à B ?', 65, 'S est sur cette droite.', [5, 3])
      ],
      c: 'Tous les points situés à la même distance de A et de B forment une droite : la médiatrice du segment [AB].'
    },
    ap: {
      o: [
        'SA (m), avec S sur la médiatrice',
        'SB (m)',
        [
          [51, [5, 1]],
          [54, [5, 2]],
          [60, [5, 3]],
          [66, [5, 4]]
        ],
        (v?: any) => v,
        'Que peut-on dire de tous les points de la médiatrice ?',
        ['Ils sont à la même distance de A et de B', 'Ils sont plus proches de A', 'Ils sont tous à 50 m de A']
      ],
      k: "La médiatrice d'un segment est {{perpendiculaire à ce segment}} et passe {{par son milieu}}.",
      t: ['M est sur la médiatrice de [AB] et MB = 8,5 cm. Combien mesure MA, en cm ?', 8.5, 'Les deux distances sont égales.']
    }
  });
  /* triangles */
  const tisec: any = (x?: any, y?: any, b?: any, h?: any, c?: any, o: any = 1) =>
    poly_(
      [
        [x, y],
        [x + b, y],
        [x + b / 2, y - h]
      ],
      CL[c],
      K[c],
      o
    );
  VIS('c_tri6', {
    sc: () => {
      const m: any = (a?: any, b?: any, n?: any) =>
          PTSn(n, (k?: any) => {
            const mx: any = (a[0] + b[0]) / 2,
              my: any = (a[1] + b[1]) / 2,
              dx: any = b[0] - a[0],
              dy: any = b[1] - a[1],
              l: any = Math.hypot(dx, dy),
              q: any = (k - (n - 1) / 2) * 5;
            return ln(
              mx + (dx / l) * q - (dy / l) * 6,
              my + (dy / l) * q + (dx / l) * 6,
              mx + (dx / l) * q + (dy / l) * 6,
              my + (dy / l) * q - (dx / l) * 6,
              K[2],
              2.4
            );
          }).join(''),
        A: any = [
          [55, 12],
          [22, 94],
          [88, 94]
        ],
        E: any = [
          [170, 18],
          [126, 94],
          [214, 94]
        ],
        R_: any = [
          [252, 18],
          [252, 94],
          [322, 94]
        ];
      return [
        122,
        poly_(A, CL[1], K[1]) +
          m(A[0], A[1], 2) +
          m(A[0], A[2], 2) +
          poly_(E, CL[3], K[3]) +
          m(E[0], E[1], 2) +
          m(E[0], E[2], 2) +
          m(E[1], E[2], 2) +
          poly_(R_, CL[2], K[2]) +
          `<path d="M264 94 v-12 h-12" fill="none" stroke="${K[4]}" stroke-width="2.4"/>` +
          tt(55, 116, 'isocèle', K[1], 14) +
          tt(170, 116, 'équilatéral', K[3], 14) +
          tt(286, 116, 'rectangle', K[2], 14)
      ];
    },
    fi: () => {
      const a: any = R(20, 36) * 2,
        b: any = (180 - a) / 2,
        h: any = 104,
        w: any = 2 * h * Math.tan((a * Math.PI) / 360),
        x: any = 170 - w / 2,
        y: any = 120,
        an: any = (px?: any, py?: any, d0?: any, d1?: any, c?: any, o?: any) => {
          const q: any = (t?: any) => [px + 22 * Math.cos((t * Math.PI) / 180), py - 22 * Math.sin((t * Math.PI) / 180)];
          return `<path d="M${px} ${py} L${q(d0)} A22 22 0 0 0 ${q(d1)} Z" fill="${c}" opacity="${o}"/>`;
        };
      return {
        h: 144,
        d: (p?: any) =>
          poly_(
            [
              [x, y],
              [x + w, y],
              [170, y - h]
            ],
            CL[1],
            K[1]
          ) +
          an(170, y - h, -90 - a / 2, -90 + a / 2, K[2], p(0)) +
          an(x, y, 0, b, K[3], p(1)) +
          an(x + w, y, 180 - b, 180, K[3], p(1)) +
          tt(196 + w / 8, y - h + 14, a + '°', K[2], 15, p(0), 'start') +
          (p(3) ? tt(x - 8, y - 8, b + '°', K[3], 15, p(3), 'end') + tt(x + w + 8, y - 8, b + '°', K[3], 15, p(3), 'start') : '') +
          tt(170, 140, 'base', K[1], 13),
        s: [
          [`angle au sommet : [a:${a}°:2]`, `Le triangle est isocèle. On connaît l'<2:angle au sommet principal>.`],
          ['', `Les <3:deux angles à la base> sont égaux.`],
          [`[t:180°:0] − [a:${a}°:2] = [r:${180 - a}°:3]`, `La somme des trois angles est 180°. Il reste ${180 - a}° pour les deux angles verts.`],
          [`{[r:${180 - a}:3]|2} = [b:${b}°:3]`, `On partage en deux parts égales : chaque angle à la base mesure <3:${b}°>.`]
        ]
      };
    },
    im: [
      92,
      () =>
        ln(20, 30, 130, 30, K[1], 7) +
        tt(75, 20, '10 cm', K[1], 14) +
        ln(20, 60, 86, 60, K[2], 7) +
        tt(53, 52, '6 cm', K[2], 14) +
        ln(20, 86, 53, 86, K[3], 7) +
        tt(78, 90, '3 cm', K[3], 14) +
        poly_(
          [
            [200, 80],
            [310, 80],
            [262, 30]
          ],
          '#fff',
          K[5]
        ) +
        tt(256, 66, '?', K[5], 22)
    ],
    act: {
      t: 'Trois baguettes',
      s: 'On a une baguette de 10 cm et une de 6 cm. On en ajoute une troisième, puis on essaie de former un triangle en joignant les extrémités.',
      q: 'Peut-on former un triangle avec une troisième baguette de 3 cm ?',
      av: ['Non', 'Oui, toujours', 'Oui, un triangle rectangle'],
      m: {
        c: 'Trouver la plus petite longueur entière de la troisième baguette qui permet de fermer le triangle.',
        s: [['Troisième baguette', 1, 9, 1, 2, 'cm']],
        h: 150,
        d: (v?: any) => {
          const u: any = 19,
            x0: any = 75,
            x1: any = x0 + 10 * u,
            y: any = 128,
            ok: any = v > 4;
          if (ok) {
            const X: any = (36 - v * v + 100) / 20,
              H: any = Math.sqrt(Math.max(0, 36 - X * X));
            return (
              ln(x0, y, x1, y, K[1], 6) +
              ln(x0, y, x0 + X * u, y - H * u, K[2], 6) +
              ln(x1, y, x0 + X * u, y - H * u, K[3], 6) +
              ci(x0 + X * u, y - H * u, 6, INK)
            );
          }
          const t: any = v === 4 ? 0 : 0.3,
            P: any = [x0 + 6 * u * Math.cos(t), y - 6 * u * Math.sin(t)],
            Q_: any = [x1 - v * u * Math.cos(t), y - v * u * Math.sin(t)];
          return (
            ln(x0, y, x1, y, K[1], 6) +
            ln(x0, y - (t ? 0 : 8), P[0], P[1] - (t ? 0 : 8), K[2], 6) +
            ln(x1, y - (t ? 0 : 8), Q_[0], Q_[1] - (t ? 0 : 8), K[3], 6)
          );
        },
        b: (v?: any) =>
          v < 4
            ? `<2:6> + <3:${v}> = ${6 + v} : les baguettes ne se rejoignent pas`
            : v === 4
              ? '<2:6> + <3:4> = 10 : le triangle est complètement aplati'
              : `<2:6> + <3:${v}> = ${6 + v} : le triangle se ferme`,
        ok: (v?: any) => v === 5,
        non: 'Le triangle ne se ferme pas, ou une baguette plus courte suffit.',
        oui: 'À partir de 5 cm, la somme 6 + 5 = 11 dépasse 10. Le triangle se ferme.'
      },
      e: [
        st('Avec 3 cm : [[6]] + [[3]] = § cm', 'Quelle est la longueur totale des deux petites baguettes ?', 9, 'Les mettre bout à bout.', 3),
        st('[[9]] est § que 10', 'Comparer avec la grande baguette.', ['plus petit', 'plus grand'], 'Les baguettes se rejoignent-elles ?', 3),
        st('Avec 6 cm, le triangle a deux côtés égaux : il est §', "Comment s'appelle ce triangle ?", ['isocèle', 'équilatéral'], 'Deux côtés de 6 cm', 6),
        st('Un triangle équilatéral de côté 6 cm a un périmètre de § cm', 'Quel est son périmètre ?', 18, 'Trois côtés de 6 cm', 6)
      ],
      c: "On ne peut pas construire un triangle avec n'importe quelles longueurs : le plus grand côté doit être plus petit que la somme des deux autres."
    },
    ap: {
      o: [
        'Troisième baguette (cm)',
        'Somme des deux petites baguettes, avec celle de 6 cm',
        [3, 5, 7, 8],
        (v?: any) => v + 6,
        'Pour quelle longueur le triangle ne se ferme-t-il pas ?',
        ['3 cm', '5 cm', '8 cm']
      ],
      k: 'Un triangle isocèle a {{deux côtés égaux}}. Un triangle équilatéral a {{trois côtés égaux}}.',
      t: [
        'Un triangle isocèle a un angle au sommet principal de 40°. Combien mesure chaque angle à la base, en degrés ?',
        70,
        '180 − 40 = 140, puis partager en deux.'
      ]
    }
  });
  /* motifs */
  const lamp: any = (n?: any, u?: any, x?: any, y?: any) => {
    let g: any = '';
    for (let k: any = 0; k < n; k++) {
      const X: any = x + k * u;
      g += (k ? '' : ln(X, y, X, y - u, K[2], 5)) + ln(X, y - u, X + u, y - u, K[1], 5) + ln(X + u, y - u, X + u, y, K[1], 5) + ln(X, y, X + u, y, K[1], 5);
    }
    return g;
  };
  VIS('c_motif', {
    sc: () => [
      122,
      [1, 2, 3].map((n?: any, i?: any) => C6.motif(n, 2, 1, { x: 34 + i * 106, y: 76, u: 20 }) + tt([46, 162, 280][i], 116, `motif ${n}`, K[0], 14)).join('') +
        tt(110, 40, '+ 2', K[1], 16) +
        tt(218, 40, '+ 2', K[1], 16)
    ],
    fi: () => {
      const n: any = 4,
        u: any = 34,
        x: any = 30,
        y: any = 74;
      return {
        h: 92,
        d: (p?: any) => {
          const k: any = p(3) ? n : p(2) ? 3 : p(1) ? 2 : 1;
          return lamp(k, u, x, y);
        },
        s: [
          ['1 carré : [d:1:2] + [a:3:1] = 4 allumettes', 'On place <2:une allumette de départ>, puis <1:trois autres> pour fermer le carré.'],
          ['2 carrés : [d:1:2] + 2 × [a:3:1] = 7', 'Pour ajouter un carré, il suffit de <1:3 allumettes>.'],
          ['3 carrés : [d:1:2] + 3 × [a:3:1] = 10', 'On ajoute encore <1:3 allumettes>.'],
          ['4 carrés : [d:1:2] + 4 × [a:3:1] = [r:13:3]', "La règle est : <2:1> + nombre de carrés × <1:3>. On n'a plus besoin de dessiner."]
        ]
      };
    },
    im: [84, () => lamp(3, 50, 30, 66) + tt(214, 50, '…', K[5], 28) + tt(280, 50, '?', K[2], 28)],
    act: {
      t: 'Des carrés en allumettes',
      s: 'On construit une rangée de carrés avec des allumettes. Deux carrés voisins ont une allumette en commun. On veut construire une rangée de 20 carrés.',
      q: "Combien faut-il d'allumettes ?",
      av: ['61', '80', '60'],
      m: {
        c: 'Régler le nombre de carrés pour utiliser exactement 16 allumettes.',
        s: [['Carrés', 1, 8, 1, 1]],
        h: 72,
        d: (v?: any) => lamp(v, 38, 18, 58),
        b: (v?: any) => `<1:${v} carré${v > 1 ? 's' : ''}> : <3:${3 * v + 1} allumettes>`,
        ok: (v?: any) => v === 5,
        non: "Ce n'est pas 16 allumettes.",
        oui: 'Avec 5 carrés, on utilise 16 allumettes : 1 au départ, puis 3 par carré.'
      },
      e: [
        st('De 2 à 3 carrés, on ajoute § allumettes', "Combien d'allumettes ajoute-t-on ?", 3, 'Comparer 7 et 10.', 3),
        st('10 carrés : 1 + [[10]] × [[3]] = §', "Combien d'allumettes faut-il pour 10 carrés ?", 31, "Multiplication d'abord"),
        st('20 carrés : 1 + [[20]] × [[3]] = §', "Combien d'allumettes faut-il pour 20 carrés ?", 61, 'Même règle'),
        st('Avec 40 allumettes : {[[40]] − 1|3} = § carrés', 'Combien de carrés peut-on construire ?', 13, "Enlever l'allumette de départ, puis partager.")
      ],
      c: "Dans une suite de motifs, on repère ce que l'on ajoute à chaque fois et ce qui ne change pas. On obtient une règle qui donne n'importe quel motif."
    },
    ap: {
      o: [
        'Nombre de carrés',
        "Nombre d'allumettes",
        [1, 3, 6, 8],
        (v?: any) => 3 * v + 1,
        "Pourquoi le résultat n'est-il pas 4 fois le nombre de carrés ?",
        ['Les carrés voisins ont une allumette en commun', "Les carrés n'ont que 3 côtés", 'Il manque des allumettes']
      ],
      k: "Pour trouver la règle, on repère {{ce que l'on ajoute}} à chaque motif et {{ce qui ne change pas}}.",
      t: ["Une guirlande a 2 crochets, puis 5 fanions par mètre. Combien d'objets y a-t-il pour 6 m ?", 32, '2 + 6 × 5']
    }
  });
})();
