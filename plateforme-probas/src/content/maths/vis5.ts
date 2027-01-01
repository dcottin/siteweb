/* Contenu migré depuis Maths en série (src/vis5.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { st_, bx_, VIS, cerc_ } from './vis1';
import { rc, CL, K, tt, fle, poly_, trace, ci, op, mix, seg } from './film';
import { ln, INK } from './figures';
import { PTSn } from './lyc0';
import { pick, R, rnd, nf } from './content';
import { C5 } from './col2';
/* ===== V11 : schémas, animations et activités ajoutés en 5e ===== */
(() => {
  const st: any = st_,
    bx: any = bx_,
    frb: any = (x?: any, y?: any, a?: any, b?: any, c?: any) =>
      rc(x - 48, y - 34, 96, 68, CL[c], 1, 9, K[c]) + tt(x, y - 7, a, K[c], 18) + ln(x - 24, y, x + 24, y, K[c], 2.4) + tt(x, y + 21, b, K[c], 18);
  /* diviser par un décimal */
  const verres: any = (n?: any, w?: any, x?: any, y?: any, c?: any) => PTSn(n, (k?: any) => rc(x + k * w, y, w, 30, CL[c], 1, 2, K[c])).join('');
  VIS('c_divdec', {
    sc: () => [
      120,
      frb(66, 46, '7,2', '0,6', 1) +
        fle(122, 46, 212, 46, 1, K[2]) +
        tt(166, 34, '× 10', K[2], 16) +
        tt(166, 66, 'en haut et en bas', K[2], 11) +
        frb(268, 46, '72', '6', 3) +
        tt(170, 112, 'Les deux quotients sont égaux à 12.', K[0], 13)
    ],
    fi: () => {
      const d: any = pick([0.4, 0.5, 0.3, 0.6]),
        n: any = R(3, 6),
        T: any = rnd(d * n, 1),
        w: any = 280 / n;
      return {
        h: 118,
        d: (p?: any) =>
          rc(30, 14, 280, 30, CL[1], 1, 3, K[1]) +
          tt(170, 34, `${nf(T)} L`, K[1], 15, 1 - p(2)) +
          (p(1) ? tt(170, 62, `${nf(T)} L = ${nf(T * 10)} dL`, K[2], 13.5, p(1)) : '') +
          (p(2)
            ? PTSn(n, (k?: any) =>
                p(2) * n > k ? rc(30 + k * w, 76, w, 28, CL[3], 1, 2, K[3]) + tt(30 + (k + 0.5) * w, 95, `${nf(d * 10)} dL`, K[3], n > 5 ? 11 : 13) : ''
              ).join('')
            : ''),
        s: [
          [`{[a:${nf(T)}:1]|[d:${nf(d)}:4]}`, `On cherche combien de fois <4:${nf(d)}> L tient dans <1:${nf(T)}> L.`],
          [
            `{${nf(T)} × [k:10:2]|${nf(d)} × [k:10:2]}`,
            `On <2:multiplie les deux nombres par 10>. C'est comme passer des litres aux décilitres : la quantité ne change pas.`
          ],
          [`{${nf(T)}|${nf(d)}} = {[a:${nf(T * 10)}:1]|[d:${nf(d * 10)}:4]}`, `Le dénominateur est devenu un nombre entier.`],
          [`{${nf(T * 10)}|${nf(d * 10)}} = [r:${n}:3]`, `On compte <3:${n} parts>. Vérification : ${n} × ${nf(d)} = ${nf(T)}.`]
        ]
      };
    },
    im: [
      108,
      () =>
        rc(30, 14, 60, 80, CL[1], 1, 8, K[1]) +
        tt(60, 58, '3 L', K[1], 18) +
        PTSn(6, (k?: any) => rc(130 + k * 32, 54, 22, 40, k < 4 ? CL[1] : '#fff', 1, 3, K[1])).join('') +
        tt(222, 40, '0,2 L par verre', K[2], 14)
    ],
    act: {
      t: 'Servir du jus',
      s: "On a 3 L de jus d'orange. On remplit des verres de 0,2 L.",
      q: 'Combien de verres peut-on remplir ?',
      av: ['Plus que 3', 'Moins que 3', 'Exactement 3'],
      m: {
        c: "Verser le jus dans les verres jusqu'à vider la carafe de 3 L.",
        s: [['Verres', 0, 20, 1, 4]],
        h: 128,
        d: (v?: any) =>
          rc(20, 10, 56, 104, '#fff', 1, 6, INK) +
          rc(23, 111 - Math.max(0, 3 - v * 0.2) * 32, 50, Math.max(0, 3 - v * 0.2) * 32, K[1], 0.7, 2) +
          PTSn(v, (k?: any) => rc(98 + (k % 10) * 23, 14 + Math.floor(k / 10) * 52, 17, 38, k < 15 ? CL[1] : '#fff', 1, 2, k < 15 ? K[1] : K[4])).join(''),
        b: (v?: any) =>
          v <= 15
            ? `<1:${v} verre${v > 1 ? 's' : ''}> : <2:${nf(rnd(v * 0.2, 1))} L> servis, il reste <3:${nf(rnd(3 - v * 0.2, 1))} L>`
            : `Il n'y a pas assez de jus pour <4:${v} verres>`,
        ok: (v?: any) => v === 15,
        non: "La carafe n'est pas exactement vide.",
        oui: '15 verres de 0,2 L vident la carafe : 15 × 0,2 = 3.'
      },
      e: [
        st('Avec 1 L, on remplit § verres', 'Combien de verres de 0,2 L remplit-on avec 1 L ?', 5, '5 × 0,2 = 1', 5),
        st('3 L = § dL', 'Convertir 3 L en décilitres.', 30, '1 L = 10 dL'),
        st('0,2 L = § dL', 'Convertir 0,2 L en décilitres.', 2, '1 L = 10 dL'),
        st('{3|0,2} = {30|2} = §', 'Quel est le quotient ?', 15, 'Les deux nombres ont été multipliés par 10.', 15)
      ],
      c: 'Diviser par un nombre plus petit que 1 donne un résultat plus grand que le nombre de départ. On multiplie les deux nombres par 10 ou 100 pour diviser par un entier.'
    },
    ap: {
      o: [
        'Verres servis',
        'Jus restant (L)',
        [1, 5, 10, 15],
        (v?: any) => rnd(3 - 0.2 * v, 1),
        'Pourquoi remplit-on plus de 3 verres avec 3 L ?',
        ['Un verre contient moins de 1 L', 'Un verre contient 1 L', 'La carafe est trop grande']
      ],
      k: 'Un quotient ne change pas si on multiplie {{le numérateur et le dénominateur}} par le même nombre. On obtient ainsi {{un dénominateur entier}}.',
      t: ['Combien de sachets de 0,25 kg remplit-on avec 2 kg de bonbons ?', 8, '{2|0,25} = {200|25}']
    }
  });
  /* équations */
  const bal: any = (x?: any, b?: any, t?: any, o: any = {}) => {
    const { a = 0, k = 1, L = 'x', nx = 1 }: any = o,
      X: any = 170,
      y: any = 104,
      dy: any = Math.max(-16, Math.min(16, a));
    const pl: any = (cx?: any, cy?: any, items?: any) => {
      let g: any = ln(cx - 58, cy, cx + 58, cy, INK, 4) + ln(cx, cy, cx, cy + 16, INK, 3);
      const w: any = items.reduce((s?: any, i?: any) => s + i[1], 0);
      let u: any = cx - w / 2;
      items.forEach(([c, ww, tx]: any) => {
        g += rc(u, cy - 32, ww, 30, CL[c], 1, 4, K[c]) + tt(u + ww / 2, cy - 11, tx, K[c], 16);
        u += ww;
      });
      return g;
    };
    return (
      ln(X - 95, y + dy, X + 95, y - dy, INK, 5) +
      poly_(
        [
          [X, y + 2],
          [X - 16, y + 34],
          [X + 16, y + 34]
        ],
        CL[0],
        INK
      ) +
      pl(X - 95, y - 16 + dy, [...PTSn(nx, () => [1, nx > 1 ? 34 : 46, L]), ...(b ? [[2, 38, b]] : [])]) +
      pl(X + 95, y - 16 - dy, [...(t ? [[3, 50, t]] : []), ...(o.d ? [[2, 38, o.d]] : [])])
    );
  };
  VIS('c_eq5', {
    sc: () => [
      160,
      `<g transform="translate(-6 -40) scale(.75)">${bal(0, 3, 5, { L: '_x', d: 3 })}</g>` +
        `<g transform="translate(-6 46) scale(.75)">${bal(0, 0, 5, { L: '_x' })}</g>` +
        tt(290, 40, '_x + 3 = 8', K[0], 16) +
        fle(290, 54, 290, 96, 1, K[2]) +
        tt(300, 80, '− 3', K[2], 15, 1, 'start') +
        tt(290, 122, '_x = 5', K[3], 16)
    ],
    fi: () => {
      const x: any = R(4, 9),
        b: any = R(2, 5);
      return {
        h: 142,
        d: (p?: any) =>
          bal(0, p(1) > 0.6 ? 0 : b, x, { L: p(2) > 0.5 ? x : '_x', d: p(1) > 0.6 ? 0 : b }) +
          (p(1) && p(1) < 0.98 ? tt(170, 30, `− ${b} de chaque côté`, K[2], 14, 1 - Math.abs(2 * p(1) - 1)) : ''),
        s: [
          [`[x:_x:1] + [b:${b}:2] = [c:${x + b}:3]`, `La balance est en équilibre. Le poids <3:${x + b}> est partagé en ${x} et ${b}.`],
          [`_x + ${b} − [b:${b}:2] = ${x + b} − [b:${b}:2]`, `On <2:enlève ${b}> des deux côtés. La balance reste en équilibre.`],
          [`[x:_x:1] = [r:${x}:3]`, `Il reste <1:_x> d'un côté et <3:${x}> de l'autre.`],
          [`[r:${x}:3] + ${b} = ${x + b}`, `On vérifie en remplaçant _x par ${x} : l'égalité est vraie.`]
        ]
      };
    },
    im: [
      96,
      () =>
        bx(20, 18, 130, 56, 'sac|? kg', 1, 17) +
        tt(170, 54, '+', INK, 22) +
        bx(190, 18, 60, 56, '4 kg', 2, 17) +
        tt(268, 54, '=', INK, 22) +
        tt(306, 53, '11 kg', K[3], 17)
    ],
    act: {
      t: 'Peser un sac',
      s: "Pour connaître la masse d'un sac, on le pose sur une balance avec un poids de 4 kg. De l'autre côté, on pose 11 kg : la balance est en équilibre.",
      q: 'Comment trouver la masse du sac sans le peser seul ?',
      av: ['On enlève 4 kg de chaque côté', 'On ajoute 4 kg de chaque côté', 'On enlève 4 kg seulement à gauche'],
      m: {
        c: 'Choisir la masse du sac qui met la balance en équilibre.',
        s: [['Masse du sac', 1, 12, 1, 3, 'kg']],
        h: 144,
        d: (v?: any) => bal(0, 4, 11, { L: v, a: (v + 4 - 11) * 3 }),
        b: (v?: any) => `À gauche : <1:${v}> + <2:4> = ${v + 4} kg. À droite : <3:11 kg>`,
        ok: (v?: any) => v === 7,
        non: 'La balance penche : les deux côtés sont différents.',
        oui: 'Avec 7 kg, la balance est en équilibre : 7 + 4 = 11.'
      },
      e: [
        st("On note _x la masse du sac. L'égalité est _x + § = 11", 'Quel nombre est ajouté à _x ?', 4, "C'est le poids posé à côté du sac.", 7),
        st('[[11]] − [[4]] = § kg', "Combien reste-t-il à droite si l'on enlève 4 kg ?", 7, 'On fait la même chose des deux côtés.', 7),
        st('Trois sacs identiques pèsent 21 kg : 3_x = 21, donc _x = §', 'Combien pèse un sac ?', 7, 'Partager 21 en 3 parts égales.'),
        st('Pour passer de 3_x à _x, on §', 'Quelle opération fait-on sur les deux membres ?', ['divise par 3', 'soustrait 3'], '3_x signifie 3 × _x.')
      ],
      c: 'Une équation est comme une balance en équilibre. On fait la même opération des deux côtés pour isoler le nombre inconnu.'
    },
    ap: {
      o: [
        'Masse du sac (kg)',
        'Masse à gauche, avec le poids de 4 kg (kg)',
        [2, 5, 7, 9],
        (v?: any) => v + 4,
        "Pour quelle masse du sac l'égalité avec 11 kg est-elle vraie ?",
        ['7 kg', '5 kg', '9 kg']
      ],
      k: "Résoudre une équation, c'est trouver {{les valeurs de l'inconnue}} qui rendent l'égalité vraie. On fait {{la même opération}} sur les deux membres.",
      t: ["Résoudre l'équation _x + 8 = 15.", 7, '15 − 8']
    }
  });
  /* inégalité triangulaire */
  const compas: any = (a?: any, b?: any, c?: any, p1: any = 1, p2: any = 1, y: any = 118) => {
    const u: any = 200 / c,
      x0: any = 70,
      x1: any = 270,
      A: any = (r?: any, x?: any, d?: any, col?: any, p?: any) => {
        const m: any = Math.min(1.35, Math.asin(Math.min(1, 110 / (r * u)))),
          pts: any = PTSn(41, (k?: any) => {
            const t: any = (k / 40) * m;
            return [x + d * r * u * Math.cos(t), y - r * u * Math.sin(t)];
          });
        return trace(pts, p, col, 2.6);
      };
    return (
      ln(x0, y, x1, y, K[1], 5) +
      ci(x0, y, 5, INK) +
      ci(x1, y, 5, INK) +
      A(a, x0, 1, K[2], p1) +
      A(b, x1, -1, K[3], p2) +
      tt(170, y + 20, `${nf(c)} cm`, K[1], 14)
    );
  };
  const som3: any = (a?: any, b?: any, c?: any, y: any = 118) => {
    const u: any = 200 / c,
      X: any = (a * a - b * b + c * c) / (2 * c),
      H: any = Math.sqrt(Math.max(0, a * a - X * X));
    return [70 + X * u, y - H * u];
  };
  VIS('c_ineg', {
    sc: () => {
      const S: any = [120, 22];
      return [
        138,
        ln(50, 104, 290, 104, K[3], 6) +
          ln(50, 104, ...S, K[2], 4) +
          ln(...S, 290, 104, K[2], 4) +
          ci(50, 104, 5, INK) +
          ci(290, 104, 5, INK) +
          ci(...S, 5, INK) +
          tt(38, 110, 'B', K[0], 16) +
          tt(303, 110, 'C', K[0], 16) +
          tt(120, 14, 'A', K[0], 16) +
          tt(170, 126, 'ligne droite : le plus court', K[3], 13) +
          tt(238, 52, 'détour par A', K[2], 13)
      ];
    },
    fi: () => {
      const [a, b, c]: any = pick([
          [5, 6, 8],
          [4, 6, 7],
          [5, 5, 8],
          [6, 7, 10]
        ]),
        S: any = som3(a, b, c);
      return {
        h: 146,
        d: (p?: any) => compas(a, b, c, p(1), p(2)) + (p(3) ? op(p(3), ln(70, 118, ...S, K[2], 4.5) + ln(270, 118, ...S, K[3], 4.5) + ci(...S, 6, K[4])) : ''),
        s: [
          [`[c:${c}:1] < [a:${a}:2] + [b:${b}:3]`, `On compare le <1:plus grand côté> avec la somme des deux autres : ${a} + ${b} = ${a + b}.`],
          [`rayon [a:${a} cm:2]`, `On trace un <2:arc de rayon ${a} cm>.`],
          [`rayon [b:${b} cm:3]`, `On trace un <3:arc de rayon ${b} cm> depuis l'autre extrémité.`],
          [``, `Les arcs <4:se coupent> : le triangle existe.`]
        ]
      };
    },
    im: [
      104,
      () =>
        bx(12, 60, 66, 34, 'maison', 1, 13) +
        bx(262, 60, 66, 34, 'collège', 3, 13) +
        bx(130, 6, 80, 32, 'boulangerie', 2, 12) +
        ln(78, 82, 262, 82, K[3], 4) +
        ln(70, 58, 128, 26, K[2], 3, '6 4') +
        ln(212, 26, 272, 58, K[2], 3, '6 4')
    ],
    act: {
      t: 'Le détour',
      s: "La maison et le collège sont à 8 km l'un de l'autre. La boulangerie est à 5 km de la maison. On ne connaît pas la distance entre la boulangerie et le collège.",
      q: 'La boulangerie peut-elle être à 2 km du collège ?',
      av: ["Non, c'est impossible", "Oui, c'est possible", 'Oui, si elle est sur la route'],
      m: {
        c: 'Trouver la distance pour laquelle la boulangerie est exactement sur la route entre la maison et le collège.',
        s: [['Boulangerie-collège', 1, 8, 1, 5, 'km']],
        h: 146,
        d: (v?: any) => {
          const S: any = som3(5, v, 8),
            k: any = v >= 3;
          return compas(5, v, 8).replace('8 cm', '8 km') + (k ? ln(70, 118, ...S, K[2], 4) + ln(270, 118, ...S, K[3], 4) + ci(...S, 7, K[4]) : '');
        },
        b: (v?: any) =>
          `<2:5> + <3:${v}> = ${5 + v} km : ${v < 3 ? 'les arcs ne se coupent pas' : v === 3 ? 'la boulangerie est sur la route' : 'le trajet est un détour'}`,
        ok: (v?: any) => v === 3,
        non: "La boulangerie n'est pas sur le segment qui joint la maison et le collège.",
        oui: 'Avec 3 km, on a 5 + 3 = 8 : les trois points sont alignés.'
      },
      e: [
        st('Avec 2 km : [[5]] + [[2]] = § km', 'Quelle est la longueur du trajet par la boulangerie ?', 7, 'Ajouter les deux distances.', 2),
        st(
          '[[7]] km est § que la distance directe',
          'Comparer avec 8 km.',
          ['plus petit', 'plus grand'],
          'Un détour peut-il être plus court que la ligne droite ?',
          2
        ),
        st('Avec 6 km, le trajet par la boulangerie mesure § km', 'Quelle est la longueur du trajet ?', 11, '5 + 6', 6),
        st('Ce trajet dépasse la ligne droite de § km', 'De combien le détour est-il plus long ?', 3, '11 − 8', 6)
      ],
      c: 'La ligne droite est le plus court chemin. Dans un triangle, chaque côté est donc plus petit que la somme des deux autres.'
    },
    ap: {
      o: [
        'Boulangerie-collège (km)',
        'Trajet par la boulangerie (km)',
        [3, 4, 6, 8],
        (v?: any) => v + 5,
        'Pour quelle distance le trajet par la boulangerie est-il le plus court possible ?',
        ['3 km', '4 km', '8 km']
      ],
      k: "Dans un triangle, un côté est toujours {{plus petit que la somme}} des deux autres. En cas d'égalité, les trois points sont {{alignés sur une droite}}.",
      t: [
        "Deux côtés d'un triangle mesurent 6 cm et 9 cm. Quelle est la plus grande longueur entière possible du troisième côté, en cm ?",
        14,
        'Plus petit que 6 + 9'
      ]
    }
  });
  /* quadrilatères particuliers */
  const qdr: any = (a?: any, b?: any, t?: any, o: any = {}) => {
    const cx: any = o.x ?? 170,
      cy: any = o.y ?? 76,
      c: any = Math.cos((t * Math.PI) / 180),
      s: any = Math.sin((t * Math.PI) / 180),
      P: any = [
        [cx - a, cy],
        [cx - b * c, cy - b * s],
        [cx + a, cy],
        [cx + b * c, cy + b * s]
      ],
      k: any = o.c ?? 1;
    return poly_(P, CL[k], K[k]) + ln(...P[0], ...P[2], K[2], 3) + ln(...P[1], ...P[3], K[4], 3) + ci(cx, cy, 4, INK);
  };
  VIS('c_quadpart', {
    sc: () => [
      126,
      qdr(48, 48, 58, { x: 58, y: 54 }) +
        qdr(50, 32, 90, { x: 170, y: 54, c: 3 }) +
        qdr(44, 44, 90, { x: 282, y: 54, c: 5 }) +
        tt(58, 118, 'rectangle', K[1], 14) +
        tt(170, 118, 'losange', K[3], 14) +
        tt(282, 118, 'carré', K[0], 14)
    ],
    fi: () => ({
      h: 160,
      d: (p?: any) => qdr(72, mix(46, 72, p(1)) - 26 * p(2) + 26 * p(3), 50 + 40 * p(2), { y: 78 }),
      s: [
        ['', "Les <2:diagonales> se coupent <0:en leur milieu> : c'est un parallélogramme."],
        ['[a:AC:2] = [b:BD:4]', "Si les diagonales ont <3:la même longueur>, c'est un <1:rectangle>."],
        ['(AC) ⊥ (BD)', "Si les diagonales sont <3:perpendiculaires>, c'est un <1:losange>."],
        ['[a:AC:2] = [b:BD:4] et (AC) ⊥ (BD)', "Avec les deux propriétés à la fois, c'est un <1:carré>."]
      ]
    }),
    im: [
      100,
      () =>
        ln(40, 78, 150, 20, K[2], 6) +
        ln(40, 20, 150, 78, K[4], 6) +
        ci(95, 49, 6, INK) +
        fle(176, 50, 214, 50, 1, K[5]) +
        poly_(
          [
            [226, 20],
            [320, 20],
            [320, 80],
            [226, 80]
          ],
          '#fff',
          K[5]
        ) +
        tt(273, 57, '?', K[5], 24)
    ],
    act: {
      t: 'Un cerf-volant à deux baguettes',
      s: "On fixe deux baguettes en leur milieu, puis on tend une toile entre leurs quatre extrémités. On obtient toujours un parallélogramme. On peut changer la longueur de la seconde baguette et l'angle entre les deux.",
      q: 'Que faut-il pour obtenir un rectangle ?',
      av: ['Deux baguettes de même longueur', 'Deux baguettes perpendiculaires', 'Deux baguettes de longueurs différentes'],
      m: {
        c: "La première baguette mesure 60 cm. Régler la seconde baguette et l'angle pour obtenir un carré.",
        s: [
          ['Seconde baguette', 30, 60, 15, 45, 'cm'],
          ['Angle', 45, 90, 15, 60, '°']
        ],
        h: 152,
        d: (b?: any, t?: any) => qdr(66, b * 1.1, t),
        b: (b?: any, t?: any) =>
          `<2:60 cm> et <4:${b} cm>, angle de ${t}° : <1:${b === 60 ? (t === 90 ? 'carré' : 'rectangle') : t === 90 ? 'losange' : 'parallélogramme'}>. Milieu de la seconde baguette à <4:${nf(b / 2)} cm> du bout`,
        ok: (b?: any, t?: any) => b === 60 && t === 90,
        non: "La toile n'est pas encore carrée.",
        oui: 'Il faut deux baguettes de même longueur et perpendiculaires.'
      },
      e: [
        st(
          'Seconde baguette de § cm : la toile est un rectangle',
          'Quelle longueur donne un rectangle, avec un angle de 60° ?',
          60,
          'Les deux baguettes ont la même longueur.',
          [60, 60]
        ),
        st(
          'Angle de §° : la toile est un losange',
          'Quel angle donne un losange, avec une baguette de 45 cm ?',
          90,
          'Les baguettes sont perpendiculaires.',
          [45, 90]
        ),
        st(
          'Le milieu commun est à § cm des extrémités de la première baguette',
          'Quelle est la moitié de 60 cm ?',
          30,
          'Les diagonales se coupent en leur milieu.',
          [45, 60]
        ),
        st('Un carré est § un rectangle', 'Le carré est-il un rectangle ?', ['toujours', 'jamais'], 'Il a quatre angles droits.', [60, 90])
      ],
      c: 'Les diagonales permettent de reconnaître un parallélogramme particulier : même longueur pour le rectangle, perpendiculaires pour le losange, les deux pour le carré.'
    },
    ap: {
      o: [
        'Seconde baguette (cm)',
        "Distance du milieu à l'extrémité (cm)",
        [
          [30, [30, 90]],
          [45, [45, 90]],
          [60, [60, 90]]
        ],
        (v?: any) => v / 2,
        'Les baguettes mesurent 40 cm et 60 cm et sont perpendiculaires. Quelle figure obtient-on ?',
        ['Un losange', 'Un rectangle', 'Un carré']
      ],
      k: "Les diagonales d'un rectangle ont {{la même longueur}}. Les diagonales d'un losange sont {{perpendiculaires entre elles}}.",
      t: ['ABCD est un rectangle. AC = 13 cm. Combien mesure BD, en cm ?', 13, 'Les diagonales sont égales.']
    }
  });
  /* symétrie centrale */
  const FL: any = [
      [-86, -12],
      [-40, -12],
      [-40, -30],
      [-14, 0],
      [-40, 30],
      [-40, 12],
      [-86, 12]
    ].map(([a, b]: any) => [a - 26, b - 30]),
    tour: any = (P?: any, a?: any, cx: any = 170, cy: any = 82) =>
      P.map(([x, y]: any) => {
        const t: any = (a * Math.PI) / 180;
        return [cx + x * Math.cos(t) - y * Math.sin(t), cy + x * Math.sin(t) + y * Math.cos(t)];
      });
  VIS('c_symc', {
    sc: () => {
      const A: any = tour(FL, 0),
        B: any = tour(FL, 180),
        k: any = 3;
      return [
        166,
        poly_(A, CL[1], K[1]) +
          poly_(B, CL[2], K[2]) +
          [0, 3].map((i?: any) => ln(...A[i], ...B[i], K[4], 1.8, '5 4')).join('') +
          ci(170, 82, 6, K[4]) +
          tt(170, 104, 'O', K[4], 16) +
          tt(A[3][0] + 14, A[3][1] - 4, 'A', K[1], 15) +
          tt(B[3][0] - 14, B[3][1] + 14, 'B', K[2], 15)
      ];
    },
    fi: () => {
      const A: any = tour(FL, 0),
        B: any = tour(FL, 180),
        i: any = 3;
      return {
        h: 168,
        d: (p?: any) =>
          poly_(A, CL[1], K[1]) +
          ci(170, 82, 6, K[4]) +
          tt(170, 106, 'O', K[4], 16) +
          ci(...A[i], 6, K[1]) +
          tt(A[i][0] + 6, A[i][1] - 12, 'A', K[1], 15) +
          (p(0) ? seg(...A[i], 170, 82, p(0), K[4], 3) : '') +
          (p(1) ? seg(170, 82, ...B[i], p(1), K[2], 3) + ci(...B[i], 6 * p(1), K[2]) + tt(B[i][0] - 6, B[i][1] + 20, 'B', K[2], 15, p(1)) : '') +
          (p(2) ? poly_(tour(FL, 180 * p(2)), CL[2], K[2], 0.8) : '') +
          (p(3) ? [0, 1, 6].map((j?: any) => seg(...A[j], ...B[j], p(3), K[3], 1.8, '5 4')).join('') : ''),
        s: [
          ['OA', 'On joint le point <1:A> au <4:centre O>.'],
          ['[a:OB:2] = [b:OA:4]', "On prolonge de la <2:même longueur> de l'autre côté de O. On obtient <2:B>."],
          ['demi-tour : [r:180°:2]', 'Toute la figure fait un <2:demi-tour> autour de O.'],
          ['', 'Pour chaque point, O est le <3:milieu> du segment qui le joint à son symétrique.']
        ]
      };
    },
    im: [
      96,
      () =>
        rc(60, 12, 50, 72, '#fff', 1, 6, K[1]) +
        tt(74, 34, '6', K[1], 20) +
        tt(96, 78, '9', K[2], 20) +
        fle(136, 48, 196, 48, 1, K[5]) +
        rc(224, 12, 50, 72, '#fff', 1, 6, K[1]) +
        tt(249, 58, '?', K[5], 26)
    ],
    act: {
      t: 'Tourner un motif',
      s: "Sur une étiquette, le motif du haut se retrouve en bas, à l'envers. Ainsi, l'étiquette se lit dans les deux sens. Le dessinateur trace la flèche bleue, puis veut obtenir la flèche orange avec un seul mouvement.",
      q: 'Quel mouvement autour du centre O faut-il faire ?',
      av: ['Un demi-tour', 'Un quart de tour', 'Un pliage'],
      m: {
        c: "Faire tourner la flèche orange autour de O jusqu'à ce qu'elle recouvre le contour gris.",
        s: [['Rotation', 0, 270, 45, 45, '°']],
        h: 190,
        d: (v?: any) =>
          `<g transform="translate(34 30) scale(.8)">` +
          poly_(tour(FL, 0), CL[1], K[1]) +
          poly_(tour(FL, 180), '#fff', K[5]) +
          (v ? poly_(tour(FL, v), CL[2], K[2], 0.85) : '') +
          ci(170, 82, 6, K[4]) +
          tt(184, 80, 'O', K[4], 15) +
          '</g>',
        b: (v?: any) => `Rotation de <2:${v}°> autour de O${v <= 180 ? `. Angle restant pour un demi-tour : <3:${180 - v}°>` : ''}`,
        ok: (v?: any) => v === 180,
        non: 'La flèche ne recouvre pas le contour gris.',
        oui: 'Avec un demi-tour, soit 180°, la flèche orange recouvre le contour gris.'
      },
      e: [
        st('Un demi-tour mesure §°', "Quel est l'angle d'un demi-tour ?", 180, 'La moitié de 360°', 180),
        st('A est à 3 cm de O. Son symétrique B est à § cm de O', 'À quelle distance de O se trouve B ?', 3, 'La figure tourne sans se déformer.', 180),
        st('AB = § cm', 'Combien mesure AB ?', 6, 'O est entre A et B.', 180),
        st('Les longueurs de la flèche §', 'Que deviennent les longueurs ?', ['ne changent pas', 'doublent'], 'Comparer les deux flèches.', 180)
      ],
      c: "La symétrie centrale est un demi-tour autour d'un point. Ce point est le milieu du segment qui joint un point et son symétrique."
    },
    ap: {
      o: [
        'Rotation effectuée (°)',
        'Angle restant pour un demi-tour (°)',
        [45, 90, 135, 180],
        (v?: any) => 180 - v,
        "B est l'image du point A après le demi-tour. Où se trouve O ?",
        ['Au milieu de [AB]', "À l'extérieur de [AB]", 'Plus près de A']
      ],
      k: 'Par une symétrie centrale de centre O, le point O est {{le milieu du segment}} qui joint un point et son image. La figure fait {{un demi-tour}}.',
      t: ['B est le symétrique de A par rapport à O. AB = 11 cm. Combien mesure OA, en cm ?', 5.5, 'La moitié de AB']
    }
  });
  /* diagramme circulaire */
  const cam: any = (P?: any, o: any = {}) => {
    const { x = 170, y = 78, r = 66 }: any = o;
    let a: any = -90,
      g: any = '';
    P.forEach(([d, c, t]: any) => {
      if (d <= 0) return;
      const b: any = a + d,
        X: any = (q?: any) => [x + r * Math.cos((q * Math.PI) / 180), y + r * Math.sin((q * Math.PI) / 180)],
        m: any = (a + b) / 2;
      g +=
        d >= 359.9
          ? cerc_(x, y, r, K[c], 2, CL[c])
          : `<path d="M${x} ${y} L${X(a)} A${r} ${r} 0 ${d > 180 ? 1 : 0} 1 ${X(b)} Z" fill="${CL[c]}" stroke="${K[c]}" stroke-width="2.4"/>`;
      if (t) g += tt(x + r * 0.6 * Math.cos((m * Math.PI) / 180), y + r * 0.6 * Math.sin((m * Math.PI) / 180) + 5, t, K[c], 13);
      a = b;
    });
    return g;
  };
  VIS('c_circ', {
    sc: () => [
      150,
      cam(
        [
          [90, 2, '90°'],
          [270, 1, '']
        ],
        { x: 90, y: 76 }
      ) +
        tt(80, 104, '270°', K[1], 14) +
        rc(186, 40, 16, 16, CL[2], 1, 3, K[2]) +
        tt(210, 53, 'vélo : 6 sur 24', K[2], 14, 1, 'start') +
        rc(186, 78, 16, 16, CL[1], 1, 3, K[1]) +
        tt(210, 91, 'autres : 18 sur 24', K[1], 14, 1, 'start')
    ],
    fi: () => {
      const n: any = pick([12, 18, 20, 24]),
        k: any = n / pick(n === 20 ? [4, 5] : [3, 6]),
        a: any = 360 / n;
      return {
        h: 156,
        d: (p?: any) =>
          cerc_(170, 78, 66, K[1], 2.6, CL[1]) +
          (p(1)
            ? PTSn(n, (i?: any) =>
                i / n < p(1)
                  ? ln(170, 78, 170 + 66 * Math.cos(((i * a - 90) * Math.PI) / 180), 78 + 66 * Math.sin(((i * a - 90) * Math.PI) / 180), K[1], 1.2)
                  : ''
              ).join('')
            : '') +
          (p(2) ? cam([[a * k * p(2), 2, '']]) : '') +
          (p(3) ? tt(248, 30, `${nf(a * k)}°`, K[2], 18, p(3)) : ''),
        s: [
          [`[k:${k}:2] élèves sur [n:${n}:1]`, `Le disque entier représente les <1:${n} élèves> : c'est un tour de 360°.`],
          [`{360|[n:${n}:1]} = [a:${nf(a)}:4]°`, `On partage le tour en ${n} parts égales. Un élève correspond à <4:${nf(a)}°>.`],
          [`[k:${k}:2] × [a:${nf(a)}:4]°`, `On prend <2:${k} parts>, une par élève.`],
          [`[k:${k}:2] × [a:${nf(a)}:4] = [r:${nf(a * k)}:3]°`, `Le secteur a un angle de <3:${nf(a * k)}°>.`]
        ]
      };
    },
    im: [
      96,
      () =>
        PTSn(12, (k?: any) => ci(28 + (k % 6) * 26, 26 + Math.floor(k / 6) * 36, 10, k < 6 ? K[1] : k < 9 ? K[2] : K[3])).join('') +
        fle(184, 44, 224, 44, 1, K[5]) +
        cerc_(280, 46, 36, K[5], 3) +
        tt(280, 54, '?', K[5], 24)
    ],
    act: {
      t: 'Le vote de la classe',
      s: 'Douze délégués votent pour une sortie : 6 choisissent le musée, 3 choisissent la piscine et 3 choisissent le bowling. On veut représenter le vote par un disque partagé en trois secteurs.',
      q: 'Quel angle faut-il donner au secteur de la piscine ?',
      av: ['90°', '3°', '120°'],
      m: {
        c: "Régler l'angle pour que le secteur orange contienne exactement les 3 voix de la piscine.",
        s: [['Angle', 30, 180, 30, 30, '°']],
        h: 156,
        d: (v?: any) =>
          cam([
            [v, 2, ''],
            [360 - v, 5, '']
          ]) +
          PTSn(12, (i?: any) => {
            const q: any = ((i * 30 - 75) * Math.PI) / 180;
            return ci(170 + 48 * Math.cos(q), 78 + 48 * Math.sin(q), 7, i * 30 < v ? K[2] : K[5]);
          }).join(''),
        b: (v?: any) => `Angle de <2:${v}°> : <2:${v / 30} voix> sur 12`,
        ok: (v?: any) => v === 90,
        non: 'Le secteur ne contient pas 3 voix.',
        oui: 'Avec 90°, le secteur contient 3 voix sur 12, soit un quart du disque.'
      },
      e: [
        st('Une voix : {[[360]]|[[12]]} = §°', 'Quel angle correspond à une voix ?', 30, 'Partager le tour complet en 12.', 30),
        st('Piscine : [[3]] × [[30]] = §°', "Quel est l'angle du secteur « piscine » ?", 90, '3 voix', 90),
        st('Musée : [[6]] × [[30]] = §°', "Quel est l'angle du secteur « musée » ?", 180, '6 voix', 180),
        st('[[180]] + [[90]] + [[90]] = §°', 'Quelle est la somme des angles ?', 360, 'Un tour complet')
      ],
      c: "Dans un diagramme circulaire, l'angle de chaque secteur est proportionnel à l'effectif. Le total est toujours 360°."
    },
    ap: {
      o: [
        'Angle (°)',
        'Nombre de voix',
        [30, 90, 150, 180],
        (v?: any) => v / 30,
        "Une sortie reçoit deux fois plus de voix qu'une autre. Que peut-on dire de son angle ?",
        ['Il est deux fois plus grand', 'Il est le même', 'Il a deux degrés de plus']
      ],
      k: "L'angle d'un secteur est {{proportionnel à l'effectif}}. La somme des angles est égale à {{un tour complet}}.",
      t: ["Sur 40 élèves, 10 jouent d'un instrument. Quel est l'angle de ce secteur, en degrés ?", 90, '{10|40} × 360']
    }
  });
  /* échelles */
  const plan: any = (o: any = {}) => {
    const { w = 150, h = 90, x = 95, y = 14, c = 1 }: any = o;
    return rc(x, y, w, h, CL[c], 1, 0, K[c]);
  };
  VIS('c_echelle', {
    sc: () => [
      130,
      plan({ x: 24, y: 44, w: 56, h: 40 }) +
        tt(52, 102, '4 cm', K[1], 14) +
        tt(52, 34, 'plan', K[1], 14) +
        fle(92, 64, 150, 64, 1, K[2]) +
        tt(121, 52, '× 100', K[2], 14) +
        plan({ x: 164, y: 18, w: 156, h: 84, c: 3 }) +
        tt(242, 122, '400 cm = 4 m', K[3], 14) +
        tt(242, 66, 'réalité', K[3], 15)
    ],
    fi: () => {
      const c: any = R(3, 8),
        e: any = pick([50, 100, 200]);
      return {
        h: 116,
        d: (p?: any) =>
          ln(30, 34, 30 + c * 24, 34, K[1], 5) +
          PTSn(c + 1, (k?: any) => ln(30 + k * 24, 26, 30 + k * 24, 42, K[1], 2)).join('') +
          tt(30 + c * 12, 20, `${c} cm sur le plan`, K[1], 14) +
          (p(1) ? ln(30, 34, 54, 34, K[2], 8) + tt(66, 62, `1 cm pour ${e} cm`, K[2], 13, p(1), 'start') : '') +
          (p(2) ? seg(30, 90, 310, 90, p(2), K[3], 6) + tt(170, 80, `${nf(c * e)} cm`, K[3], 15, p(2)) : '') +
          (p(3) ? tt(170, 112, `soit ${nf((c * e) / 100)} m`, K[3], 15, p(3)) : ''),
        s: [
          [`échelle {1|[e:${e}:2]}`, `On mesure la longueur sur le plan : <1:${c} cm>.`],
          [`1 cm → [e:${e} cm:2]`, `Chaque centimètre du plan représente <2:${e} cm> en réalité.`],
          [`[c:${c}:1] × [e:${e}:2] = [r:${nf(c * e)}:3] cm`, `On multiplie pour obtenir la longueur réelle.`],
          [`[r:${nf(c * e)}:3] cm = [m:${nf((c * e) / 100)}:3] m`, `On convertit en mètres.`]
        ]
      };
    },
    im: [
      108,
      () =>
        rc(20, 10, 130, 84, '#fff', 1, 3, K[5]) +
        rc(34, 24, 60, 40, CL[1], 1, 0, K[1]) +
        tt(64, 49, 'chambre', K[1], 12) +
        ln(34, 80, 94, 80, K[2], 3) +
        tt(118, 85, '? cm', K[2], 13) +
        rc(210, 40, 90, 44, CL[2], 1, 8, K[2]) +
        tt(255, 67, 'lit : 2 m', K[2], 13)
    ],
    act: {
      t: 'Dessiner sa chambre',
      s: 'Une chambre mesure 4 m de long. On veut dessiner son plan sur une feuille de 30 cm de large, le plus grand possible, avec une échelle simple.',
      q: 'Si 1 cm représente 10 cm en réalité, le plan tient-il sur la feuille ?',
      av: ['Non, il mesurerait 40 cm', 'Oui, il mesurerait 4 cm', 'Oui, il mesurerait 14 cm'],
      m: {
        c: 'Choisir ce que représente 1 cm pour obtenir un plan de 20 cm de long.',
        s: [['1 cm représente', 10, 50, 10, 10, 'cm']],
        h: 132,
        d: (v?: any) => {
          const L: any = 400 / v,
            u: any = 6.6;
          return (
            rc(20, 12, 30 * u, 100, '#fff', 1, 3, K[5]) +
            rc(30, 26, L * u - 6, Math.min(74, L * u * 0.62), CL[1], 0.9, 0, L > 28 ? K[4] : K[1]) +
            tt(20 + 15 * u, 127, 'feuille : 30 cm', K[5], 12)
          );
        },
        b: (v?: any) => `Longueur sur le plan : <1:${nf(rnd(400 / v, 1))} cm>`,
        ok: (v?: any) => v === 20,
        non: 'Le plan ne mesure pas 20 cm de long.',
        oui: 'Si 1 cm représente 20 cm, la chambre de 400 cm est dessinée par un segment de 20 cm.'
      },
      e: [
        st('4 m = § cm', 'Convertir la longueur réelle en centimètres.', 400, '1 m = 100 cm'),
        st('{[[400]]|[[20]]} = § cm', 'Quelle est la longueur sur le plan ?', 20, 'Combien de fois 20 cm dans 400 cm ?', 20),
        st("L'échelle est {1|§}", 'Combien de centimètres réels représente 1 cm du plan ?', 20, 'Lire la valeur du curseur.', 20),
        st('Un lit de 2 m mesure § cm sur ce plan', 'Quelle est la longueur du lit sur le plan ?', 10, '200 cm partagés par 20', 20)
      ],
      c: 'Une échelle indique par quel nombre on divise toutes les longueurs réelles pour faire le plan. Il faut utiliser la même unité.'
    },
    ap: {
      o: [
        '1 cm représente (cm)',
        'Longueur sur le plan (cm)',
        [10, 20, 40, 50],
        (v?: any) => 400 / v,
        'Quand 1 cm représente une plus grande longueur, comment change le plan ?',
        ['Il devient plus petit', 'Il devient plus grand', 'Il ne change pas']
      ],
      k: "L'échelle est le quotient {{d'une longueur du plan}} par la longueur réelle, exprimées {{dans la même unité}}.",
      t: ["Sur un plan à l'échelle {1|50}, une porte mesure 4 cm. Quelle est sa hauteur réelle, en m ?", 2, '4 × 50 = 200 cm']
    }
  });
  /* patrons */
  const patP: any = (a?: any, b?: any, c?: any, u?: any, x?: any, y?: any, p: any = 1, k: any = 1) => {
    const A: any = a * u,
      B: any = b * u,
      C: any = c * u,
      f: any = (X?: any, Y?: any, w?: any, h?: any, col?: any, o?: any) => op(o, rc(X, Y, w, h, CL[col], 1, 0, K[col]));
    return (
      f(x, y, A, C, 1, 1) + f(x, y - B, A, B, 2, p) + f(x, y + C, A, B, 2, p) + f(x + A, y, B, C, 3, p) + f(x - B, y, B, C, 3, p) + f(x, y + C + B, A, C, 1, p)
    );
  };
  VIS('c_patron', {
    sc: () => [
      168,
      `<g transform="translate(-22 -2) scale(.72)">${C5.pavF(5, 3, 2.6, { sans: 1 }).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>` +
        fle(160, 84, 192, 84, 1, K[5]) +
        patP(5, 2.4, 2.6, 15, 224, 40) +
        tt(78, 126, 'en perspective', K[0], 13) +
        tt(168, 154, 'à plat : le patron', K[0], 13)
    ],
    fi: () => {
      const a: any = 5,
        b: any = 2,
        c: any = 3,
        u: any = 16;
      return {
        h: 170,
        d: (p?: any) => {
          const x: any = 130,
            y: any = 36,
            A: any = a * u,
            B: any = b * u,
            C: any = c * u;
          return (
            rc(x, y, A, C, CL[1], 1, 0, K[1]) +
            (p(1) ? op(p(1), rc(x, y - B, A, B, CL[2], 1, 0, K[2]) + rc(x, y + C, A, B, CL[2], 1, 0, K[2])) : '') +
            (p(2) ? op(p(2), rc(x - B, y, B, C, CL[3], 1, 0, K[3]) + rc(x + A, y, B, C, CL[3], 1, 0, K[3])) : '') +
            (p(3) ? op(p(3), rc(x, y + C + B, A, C, CL[1], 1, 0, K[1])) : '')
          );
        },
        s: [
          ['avant : [a:5:1] × [c:3:1]', 'On déplie une boîte de 5 cm sur 2 cm sur 3 cm. On commence par la <1:face avant>.'],
          ['dessus et dessous : [a:5:2] × [b:2:2]', 'Au-dessus et au-dessous, on rabat les <2:deux faces> de 5 cm sur 2 cm.'],
          ['côtés : [b:2:3] × [c:3:3]', 'À gauche et à droite, on rabat les <3:deux côtés> de 2 cm sur 3 cm.'],
          ['arrière : [a:5:1] × [c:3:1]', 'On termine par la <1:face arrière>. Il y a bien 6 faces.']
        ]
      };
    },
    im: [
      110,
      () =>
        `<g transform="translate(-6 -10) scale(.66)">${C5.pavF(4, 3, 3, { sans: 1 }).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>` +
        fle(160, 56, 204, 56, 1, K[5]) +
        tt(264, 68, '?', K[5], 34)
    ],
    act: {
      t: 'Ouvrir une boîte',
      s: 'On découpe une boîte de conserve en carton, en forme de cylindre, pour la mettre à plat. On obtient deux disques et une grande étiquette. Le disque a un diamètre de 6 cm.',
      q: "Quelle est la forme de l'étiquette dépliée ?",
      av: ['Un rectangle', 'Un disque', 'Un triangle'],
      m: {
        c: "Dérouler l'étiquette et trouver sa longueur, en nombre de diamètres.",
        s: [['Diamètres', 1, 4, 0.5, 1]],
        h: 176,
        d: (v?: any) => {
          const D: any = 62,
            x: any = 40,
            L: any = Math.PI * D;
          return (
            cerc_(x + 31, 36, 31, K[2], 2.4, CL[2]) +
            tt(x + 31, 41, '6 cm', K[2], 14) +
            rc(x, 76, L, 54, CL[1], 1, 0, K[1]) +
            tt(x + L / 2, 108, 'étiquette dépliée', K[1], 14) +
            PTSn(Math.ceil(v), (k?: any) => rc(x + k * D, 140, Math.min(1, v - k) * D, 14, K[2], 0.8, 2)).join('') +
            ln(x + L, 68, x + L, 164, K[3], 2.5, '4 3')
          );
        },
        b: (v?: any) => `<2:${nf(v)} diamètre${v >= 2 ? 's' : ''}> = ${nf(6 * v)} cm`,
        ok: (v?: any) => v === 3,
        non: "La barre orange n'est pas la plus proche de la longueur de l'étiquette.",
        oui: "L'étiquette mesure un peu plus de 3 diamètres : c'est le périmètre du disque, π × 6 cm."
      },
      e: [
        st('Le patron contient § disques', 'Combien de disques y a-t-il ?', 2, 'Un dessous et un dessus'),
        st(
          'Longueur du rectangle : π × [[6]] ≈ § cm (au dixième)',
          'Quel est le périmètre du disque ?',
          18.8,
          'Prendre 3,14 pour π, puis arrondir au dixième.',
          3
        ),
        st(
          'La largeur du rectangle est §',
          'À quoi correspond la largeur ?',
          ['la hauteur de la boîte', 'le rayon du disque'],
          "Imaginer l'étiquette enroulée."
        ),
        st('Un cube a § faces dans son patron', 'Combien de faces a un cube ?', 6, 'Penser à un dé.')
      ],
      c: "Un patron est le solide mis à plat. Les côtés que l'on colle doivent avoir la même longueur : pour un cylindre, la longueur du rectangle est le périmètre du disque."
    },
    ap: {
      o: [
        'Nombre de diamètres',
        'Longueur de la barre orange (cm)',
        [1, 2, 3, 4],
        (v?: any) => 6 * v,
        'Pourquoi la longueur du rectangle est-elle égale au périmètre du disque ?',
        ["Le rectangle s'enroule autour du disque", 'Le rectangle a la même aire que le disque', "C'est le double du rayon"]
      ],
      k: 'Un patron permet de {{former le solide}} après pliage. En perspective cavalière, les arêtes cachées sont dessinées {{en pointillés}}.',
      t: ["Un pavé droit mesure 5 cm sur 4 cm sur 3 cm. Quelle est l'aire de sa plus grande face, en cm² ?", 20, '5 × 4']
    }
  });
})();
