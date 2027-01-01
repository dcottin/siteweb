/* Contenu migré depuis Maths en série (src/vis6.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { st_, bx_, VIS } from './vis1';
import { K, tt, rc, CL, op, poly_, mix, ci } from './film';
import { PTSn } from './lyc0';
import { R, nf, rnd, pick } from './content';
import { ln, INK } from './figures';
import { C3 } from './col3';
/* ===== V11 : schémas, animations et activités ajoutés en 4e ===== */
(() => {
  const st: any = st_,
    bx: any = bx_,
    rad: any = Math.PI / 180;
  const rcn: any = (x?: any, y?: any, t?: any, c: any = K[0], z: any = 16) => {
    const w: any = String(t).length * z * 0.58;
    return `<path d="M${x - w / 2 - 11} ${y - 4} l4 -2 l5 7 l5 -${z} h${w + 2}" fill="none" stroke="${c}" stroke-width="2.2"/>` + tt(x + 6, y, t, c, z);
  };
  /* racine carrée */
  const car_: any = (c?: any, u?: any, x?: any, y?: any, k: any = 1, n: any = 0) =>
    PTSn(c * c, (i?: any) => rc(x + (i % c) * u, y + Math.floor(i / c) * u, u, u, CL[k], 1, 0, K[k])).join('');
  VIS('c_racine', {
    sc: () => [
      146,
      car_(4, 17, 26, 24) +
        tt(60, 112, 'côté 4', K[1], 13) +
        tt(60, 134, 'aire 16', K[1], 13) +
        rc(136, 18, 76, 76, CL[2], 1, 0, K[2]) +
        tt(174, 62, 'aire 20', K[2], 15) +
        rcn(168, 113, '20', K[2], 16) +
        tt(174, 134, 'côté ?', K[2], 0) +
        car_(5, 17, 236, 9, 3) +
        tt(278, 112, 'côté 5', K[3], 13) +
        tt(278, 134, 'aire 25', K[3], 13)
    ],
    fi: () => {
      const a: any = R(3, 7),
        n: any = a * a + R(1, 2 * a),
        u: any = 100 / (a + 1),
        q: any = Math.sqrt(n) * u;
      return {
        h: 126,
        d: (p?: any) =>
          (p(1) ? op(p(1), rc(100, 8, (a + 1) * u, (a + 1) * u, CL[3], 1, 0, K[3])) : '') +
          rc(100, 108 - q, q, q, CL[2], 1, 0, K[2]) +
          (p(0) ? op(p(0), car_(a, u, 100, 108 - a * u)) : '') +
          (p(3) ? ln(100, 116, 100 + q, 116, K[2], 5) : '') +
          tt(222, 40, `aire ${(a + 1) ** 2}`, K[3], 14, p(1), 'start') +
          tt(222, 68, `aire ${n}`, K[2], 14, 1, 'start') +
          tt(222, 96, `aire ${a * a}`, K[1], 14, p(0), 'start'),
        s: [
          [`[a:${a}²:1] = ${a * a}`, `On cherche le côté d'un carré d'aire <2:${n}>. Un carré de côté <1:${a}> est un peu trop petit.`],
          [`[b:${a + 1}²:3] = ${(a + 1) ** 2}`, `Un carré de côté <3:${a + 1}> est trop grand.`],
          [`${a * a} < [n:${n}:2] < ${(a + 1) ** 2}`, `L'aire <2:${n}> est entre ces deux carrés parfaits.`],
          [`[a:${a}:1] < √[n:${n}:2] < [b:${a + 1}:3]`, `Le côté cherché est la racine carrée de ${n}. Elle est comprise entre ${a} et ${a + 1}.`]
        ]
      };
    },
    im: [
      104,
      () =>
        rc(40, 8, 84, 84, CL[3], 1, 0, K[3]) +
        tt(82, 56, '20 m²', K[3], 18) +
        ln(152, 92, 152, 8, K[2], 3) +
        tt(172, 56, '?', K[2], 24) +
        tt(256, 44, 'potager carré', K[0], 15) +
        tt(256, 68, 'quel côté ?', K[2], 15)
    ],
    act: {
      t: 'Un potager de 20 m²',
      s: 'On veut faire un potager carré de 20 m² exactement. Il faut connaître la longueur de son côté pour acheter les planches.',
      q: 'Le côté de ce potager mesure-t-il un nombre entier de mètres ?',
      av: ['Non, il est entre 4 m et 5 m', 'Oui, 5 m', 'Oui, 10 m'],
      m: {
        c: "Régler le côté pour s'approcher le plus possible d'une aire de 20 m².",
        s: [['Côté', 3, 6, 0.1, 3, 'm']],
        h: 150,
        d: (v?: any) => {
          const u: any = 21;
          return (
            rc(100, 140 - v * u, v * u, v * u, CL[1], 1, 0, v * v > 20.05 ? K[4] : K[1]) +
            `<rect x="100" y="${(140 - Math.sqrt(20) * u).toFixed(1)}" width="${(Math.sqrt(20) * u).toFixed(1)}" height="${(Math.sqrt(20) * u).toFixed(1)}" fill="none" stroke="${K[2]}" stroke-width="3" stroke-dasharray="6 4"/>` +
            tt(284, 40, '20 m²', K[2], 15) +
            ln(236, 36, 256, 36, K[2], 3, '6 4')
          );
        },
        b: (v?: any) => `Côté <1:${nf(v)} m> : aire <3:${nf(rnd(v * v, 2))} m²>`,
        ok: (v?: any) => v === 4.5,
        non: "On peut s'approcher davantage de 20 m².",
        oui: "4,5 × 4,5 = 20,25. C'est très proche de 20, mais ce n'est pas exactement 20."
      },
      e: [
        st('4² = § et 5² = 25', "Quelle est l'aire d'un carré de 4 m de côté ?", 16, '4 × 4', 4),
        st('4,4² = §', "Quelle est l'aire d'un carré de 4,4 m de côté ?", 19.36, '4,4 × 4,4', 4.4),
        st('Le côté exact est compris entre 4,4 m et § m', 'Quel est le nombre suivant, avec un chiffre après la virgule ?', 4.5, '4,5² dépasse 20.', 4.5),
        st('Avec la touche √, on trouve √20 ≈ § m, au centième', 'Quelle est la longueur du côté, arrondie au centième ?', 4.47, 'Arrondir le nombre affiché.')
      ],
      c: "Le côté d'un carré d'aire 20 est le nombre positif dont le carré est 20. On le note √20. Ce n'est pas un nombre entier."
    },
    ap: {
      o: [
        'Côté du carré (m)',
        'Aire du carré (m²)',
        [3, 4, 5, 6],
        (v?: any) => v * v,
        "Entre quels nombres entiers se trouve le côté du carré d'aire 20 m² ?",
        ['Entre 4 et 5', 'Entre 3 et 4', 'Entre 5 et 6']
      ],
      k: "La racine carrée d'un nombre positif a est le nombre positif {{dont le carré est a}}. On peut l'encadrer avec {{des carrés parfaits}}.",
      t: ['Une table carrée a une aire de 1,44 m². Combien mesure son côté, en m ?', 1.2, '1,2 × 1,2 = 1,44']
    }
  });
  /* triangles égaux */
  const TA: any = [
      [0, 0],
      [90, 0],
      [28, -66]
    ],
    plc: any = (P?: any, x?: any, y?: any, a: any = 0, f: any = 1) =>
      P.map(([u, v]: any) => {
        const X: any = u * f,
          t: any = a * rad;
        return [x + X * Math.cos(t) - v * Math.sin(t), y + X * Math.sin(t) + v * Math.cos(t)];
      });
  VIS('c_egaux', {
    sc: () => {
      const A: any = plc(TA, 28, 96),
        D: any = plc(TA, 304, 96, 0, -1);
      return [
        124,
        poly_(A, CL[1], K[1]) +
          poly_(D, CL[2], K[2]) +
          tt(18, 104, 'B', K[1], 15) +
          tt(128, 104, 'C', K[1], 15) +
          tt(56, 22, 'A', K[1], 15) +
          tt(316, 104, 'E', K[2], 15) +
          tt(204, 104, 'F', K[2], 15) +
          tt(276, 22, 'D', K[2], 15) +
          ln(136, 60, 198, 60, K[5], 2.5, '5 4') +
          tt(167, 50, 'retourner', K[5], 13) +
          tt(73, 116, 'BC', K[1], 12) +
          tt(259, 116, 'EF', K[2], 12)
      ];
    },
    fi: () => ({
      h: 132,
      d: (p?: any) => {
        const A: any = plc(TA, 120, 104),
          m: any = p(3),
          f: any = 1 - 2 * (1 - m);
        const D: any = plc(TA, mix(320, 120, m), 104, 0, Math.abs(f) < 0.06 ? 0.06 : f),
          g: any = (P?: any, i?: any, j?: any, c?: any, o?: any, n: any = 1) => op(o, ln(...P[i], ...P[j], K[c], 6));
        return (
          poly_(m > 0.5 ? A : plc(TA, mix(30, 120, m), 104), CL[1], K[1]) +
          poly_(D, CL[2], K[2], 0.85) +
          (m ? '' : [plc(TA, 30, 104), D].map((P?: any) => g(P, 0, 1, 3, p(0)) + g(P, 0, 2, 4, p(1)) + (p(2) ? ci(...P[0], 11, K[0], p(2)) : '')).join(''))
        );
      },
      s: [
        ['[a:BC:3] = [b:EF:3]', 'On repère un <3:premier côté égal> dans les deux triangles.'],
        ['[a:AB:4] = [b:DE:4]', 'On repère un <4:deuxième côté égal>.'],
        ['angle B = angle E', "L'<0:angle entre ces deux côtés> est le même."],
        ['ABC et DEF sont égaux', 'On retourne le triangle orange : il se <3:superpose> au triangle bleu.']
      ]
    }),
    im: [
      100,
      () =>
        poly_(plc(TA, 24, 84), CL[1], K[1]) +
        rc(150, 26, 60, 44, '#fff', 1, 6, K[5]) +
        tt(180, 53, 'SMS', K[5], 14) +
        poly_(plc(TA, 230, 84), '#fff', K[5]) +
        tt(270, 72, '?', K[5], 22)
    ],
    act: {
      t: 'Décrire un triangle à distance',
      s: "Une personne a dessiné un triangle. Elle envoie un message à une autre personne, qui doit dessiner exactement le même. Le message doit contenir le moins d'informations possible.",
      q: 'Envoyer seulement les trois angles suffit-il ?',
      av: ['Non', 'Oui', 'Oui, si le triangle est rectangle'],
      m: {
        c: "Le triangle orange a les mêmes angles que le bleu. Régler sa taille pour qu'il soit superposable au bleu.",
        s: [['Taille du triangle orange', 50, 130, 10, 70, '%']],
        h: 116,
        d: (v?: any) =>
          poly_(plc(TA, 26, 100), CL[1], K[1]) +
          poly_(
            plc(
              TA.map((q?: any) => q.map((z?: any) => (z * v) / 100)),
              186,
              100
            ),
            CL[2],
            K[2]
          ),
        b: (v?: any) => `Mêmes angles. Base bleue : <1:9 cm>, base orange : <2:${nf(0.09 * v)} cm>`,
        ok: (v?: any) => v === 100,
        non: 'Les deux triangles ont les mêmes angles, mais pas la même taille.',
        oui: 'Avec une base de 9 cm, les triangles sont superposables. Les angles seuls ne suffisaient pas.'
      },
      e: [
        st(
          'Avec les trois angles seulement, on peut dessiner § triangles différents',
          'Combien de triangles différents peut-on dessiner ?',
          ['beaucoup de', 'un seul type de'],
          'Déplacer le curseur : les angles ne changent pas.',
          120
        ),
        st("Il faut au moins connaître la longueur d'un §", 'Que manque-t-il ?', ['côté', 'angle'], 'La taille doit être fixée.', 100),
        st(
          'Trois côtés de 5 cm, 6 cm et 9 cm donnent § triangle, à un retournement près',
          'Combien de triangles non superposables peut-on construire ?',
          1,
          'Penser à la construction au compas.',
          100
        ),
        st(
          'Le triangle égal a un périmètre de § cm',
          'Le premier triangle a des côtés de 5 cm, 6 cm et 9 cm. Quel est le périmètre du second ?',
          20,
          '5 + 6 + 9'
        )
      ],
      c: "Deux triangles égaux sont superposables. Trois informations bien choisies, avec au moins un côté, suffisent pour l'affirmer."
    },
    ap: {
      o: [
        'Taille du triangle orange (%)',
        'Base du triangle orange (cm)',
        [50, 80, 100, 120],
        (v?: any) => 0.09 * v,
        'Dans quel cas les triangles sont-ils égaux ?',
        ['Quand la taille est 100 %', 'Quand la taille est 50 %', 'Dans tous les cas']
      ],
      k: 'Deux triangles sont égaux quand ils sont {{superposables}}. Avoir trois angles égaux {{ne suffit pas}}.',
      t: [
        'ABC et DEF sont égaux, avec A, B, C qui correspondent à D, E, F. AB = 6 cm et BC = 7,5 cm. Combien mesure EF, en cm ?',
        7.5,
        '[EF] correspond à [BC].'
      ]
    }
  });
  /* grandeurs composées */
  const cuve: any = (x?: any, w?: any, h?: any, q?: any, max?: any, c: any = 1, lab: any = '') =>
    rc(x, 14, w, h, '#fff', 1, 4, INK) +
    rc(x + 2, 12 + h - (h - 4) * Math.min(1, q / max), w - 4, (h - 4) * Math.min(1, q / max), K[c], 0.7, 2) +
    tt(x + w / 2, 14 + h + 20, lab, K[c], 14);
  VIS('c_compo', {
    sc: () => [
      136,
      PTSn(
        3,
        (k?: any) => cuve(24 + k * 62, 48, 76, 4 * (k + 1), 12, 1, `${k + 1} min`) + tt(48 + k * 62, 8 + 76 - 22 * k + 0, `${4 * (k + 1)} L`, K[0], 0)
      ).join('') +
        bx(224, 22, 100, 62, '4 L par|minute', 2, 16) +
        tt(274, 112, 'débit : 4 L/min', K[2], 14)
    ],
    fi: () => {
      const d: any = R(3, 8),
        t: any = R(3, 5);
      return {
        h: 128,
        d: (p?: any) =>
          PTSn(t, (k?: any) =>
            cuve(20 + k * 44, 36, 76, d * (k + 1) * (k ? p(0, k / t, (k + 1) / t) : p(0, 0, 1 / t)), d * t, p(2) && !k ? 2 : 1, `${k + 1}`)
          ).join('') +
          tt(20 + t * 22, 126, 'minutes', K[0], 12) +
          (p(1) ? tt(284, 40, `${d * t} L`, K[1], 17, p(1)) + ln(262, 48, 306, 48, K[0], 2.4) + tt(284, 68, `${t} min`, K[4], 17, p(1)) : '') +
          (p(2) ? tt(284, 98, `${d} L/min`, K[2], 17, p(2)) : ''),
        s: [
          [`[v:${d * t}:1] L en [t:${t}:4] min`, `L'eau monte régulièrement : chaque minute, le même volume s'ajoute.`],
          [`débit = {[v:volume:1]|[t:temps:4]}`, `L'unité <2:L/min> indique le calcul : des litres divisés par des minutes.`],
          [`{[v:${d * t}:1]|[t:${t}:4]} = [d:${d}:2] L/min`, `En une minute, il coule <2:${d} L>. C'est le débit.`],
          [`[d:${d}:2] × 10 = [r:${d * 10}:3] L`, `En 10 minutes, il coule <3:${d * 10} L>.`]
        ]
      };
    },
    im: [104, () => bx(16, 14, 146, 70, 'robinet A|30 L en 5 min', 1, 15) + bx(178, 14, 146, 70, 'robinet B|32 L en 8 min', 2, 15)],
    act: {
      t: 'Quel robinet choisir ?',
      s: 'Deux robinets remplissent des seaux. Le robinet A donne 30 L en 5 minutes. Le robinet B donne 32 L en 8 minutes. On veut remplir une baignoire le plus vite possible.',
      q: 'Quel robinet coule le plus vite ?',
      av: ['Le robinet A', 'Le robinet B', 'Ils coulent aussi vite'],
      m: {
        c: 'Régler le temps de façon à ce que le robinet A ait versé 12 L de plus que le robinet B.',
        s: [['Temps', 1, 10, 1, 1, 'min']],
        h: 142,
        d: (v?: any) => cuve(50, 90, 92, 6 * v, 60, 1, `A : ${6 * v} L`) + cuve(200, 90, 92, 4 * v, 60, 2, `B : ${4 * v} L`),
        b: (v?: any) => `Après ${v} min, l'écart est de <3:${2 * v} L>`,
        ok: (v?: any) => v === 6,
        non: "L'écart n'est pas de 12 L.",
        oui: 'Après 6 minutes, A a versé 36 L et B a versé 24 L.'
      },
      e: [
        st('Robinet A : {[[30]]|[[5]]} = § L/min', 'Combien de litres coulent en une minute ?', 6, 'Partager 30 L en 5 minutes.', 5),
        st('Robinet B : {[[32]]|[[8]]} = § L/min', 'Combien de litres coulent en une minute ?', 4, 'Partager 32 L en 8 minutes.', 8),
        st('Avec A, une baignoire de 150 L se remplit en § min', 'Combien de temps faut-il ?', 25, 'Diviser 150 par 6.'),
        st("L'unité L/min signifie litres § minutes", 'Quelle opération indique la barre ?', ['divisés par', 'multipliés par'], 'Regarder le calcul du débit.')
      ],
      c: "Pour comparer deux robinets, on calcule le volume qui coule en une minute. Cette grandeur, le débit, est le quotient d'un volume par un temps."
    },
    ap: {
      o: [
        'Temps (min)',
        'Volume versé par le robinet A (L)',
        [2, 5, 8, 10],
        (v?: any) => 6 * v,
        'Que se passe-t-il si le temps double ?',
        ['Le volume double', 'Le débit double', 'Le volume ne change pas']
      ],
      k: 'Un débit, une vitesse, une masse volumique sont {{des grandeurs quotients}}. Une énergie est {{une grandeur produit}}.',
      t: ['Un cycliste parcourt 45 km en 3 h. Quelle est sa vitesse moyenne, en km/h ?', 15, '{45|3}']
    }
  });
  /* événement contraire */
  VIS('c_contr', {
    sc: () => [
      118,
      rc(30, 34, 84, 40, K[3], 0.85, 4) +
        rc(114, 34, 196, 40, CL[5], 1, 4, K[5]) +
        tt(72, 59, 'gagner', '#fff', 14) +
        tt(212, 59, 'ne pas gagner', K[0], 14) +
        tt(72, 24, '0,3', K[3], 16) +
        tt(212, 24, '1 − 0,3 = 0,7', K[0], 16) +
        ln(30, 88, 310, 88, K[2], 3) +
        ln(30, 82, 30, 94, K[2], 3) +
        ln(310, 82, 310, 94, K[2], 3) +
        tt(170, 110, 'total : 1', K[2], 15)
    ],
    fi: () => {
      const n: any = pick([8, 10, 12]),
        k: any = R(2, n - 3),
        w: any = 280 / n;
      return {
        h: 96,
        d: (p?: any) =>
          PTSn(n, (i?: any) => ci(30 + w * (i + 0.5), 34, Math.min(12, w * 0.42), i < k && p(0) > 0.3 ? K[4] : K[5])).join('') +
          (p(1) ? ln(30, 60, 30 + 280 * p(1), 60, K[2], 4) : '') +
          (p(2) ? ln(30, 74, 30 + k * w * p(2), 74, K[4], 6) : '') +
          (p(3) ? ln(30 + k * w, 74, mix(30 + k * w, 310, p(3)), 74, K[3], 6) : ''),
        s: [
          [`P(rouge) = {[k:${k}:4]|${n}}`, `Un sac contient ${n} boules, dont <4:${k} rouges>.`],
          [`{${n}|${n}} = [u:1:2]`, `Toutes les boules ensemble représentent <2:le total, 1>.`],
          [`[u:1:2] − {[k:${k}:4]|${n}}`, `On enlève la part des <4:boules rouges>.`],
          [`P(pas rouge) = {[r:${n - k}:3]|${n}}`, `Il reste <3:${n - k} boules> : c'est l'événement contraire.`]
        ]
      };
    },
    im: [
      112,
      () =>
        `<g transform="translate(20 0) scale(.72)">${C3.roue([
          [0.25, 3, ''],
          [0.75, 5, '']
        ]).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>` +
        tt(228, 44, 'vert : gagné', K[3], 16) +
        tt(228, 74, 'gris : perdu', K[5], 16)
    ],
    act: {
      t: 'Une roue bien réglée',
      s: "Pour une fête, on fabrique une roue avec un secteur vert, qui fait gagner, et un secteur gris, qui fait perdre. L'organisatrice veut que l'on perde 7 fois sur 10 en moyenne.",
      q: 'Quelle doit être la probabilité de gagner ?',
      av: ['0,3', '0,5', '0,7'],
      m: {
        c: 'Régler la probabilité de gagner pour que celle de perdre soit 0,7.',
        s: [['Probabilité de gagner', 0.1, 0.9, 0.1, 0.5]],
        h: 172,
        d: (v?: any) =>
          `<g transform="translate(76 4) scale(1.08)">${C3.roue([
            [v, 3, ''],
            [rnd(1 - v, 2), 5, '']
          ]).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>`,
        b: (v?: any) => `P(gagner) = <3:${nf(v)}> ; P(perdre) = <0:${nf(rnd(1 - v, 1))}>`,
        ok: (v?: any) => v === 0.3,
        non: "La probabilité de perdre n'est pas 0,7.",
        oui: 'Avec 0,3 pour gagner, il reste 0,7 pour perdre. La somme est toujours 1.'
      },
      e: [
        st('P(gagner) + P(perdre) = §', 'Quelle est la somme des deux probabilités ?', 1, 'Une des deux issues se réalise toujours.', 0.3),
        st('1 − [[0,7]] = §', 'Quelle est la probabilité de gagner ?', 0.3, 'Enlever la probabilité de perdre.', 0.3),
        st('Le secteur vert a un angle de § degrés', 'Quel est son angle ?', 108, '0,3 × 360', 0.3),
        st('Sur 200 parties, on peut prévoir environ § parties perdues', 'Combien de parties perdues peut-on prévoir ?', 140, '0,7 × 200', 0.3)
      ],
      c: 'Un événement et son contraire se partagent toutes les issues. La somme de leurs probabilités est donc égale à 1.'
    },
    ap: {
      o: [
        'Probabilité de gagner',
        'Probabilité de perdre',
        [0.1, 0.4, 0.5, 0.8],
        (v?: any) => rnd(1 - v, 1),
        'Dans quel cas a-t-on autant de chances de gagner que de perdre ?',
        ['Quand la probabilité de gagner est 0,5', 'Quand la probabilité de gagner est 1', 'Jamais']
      ],
      k: "L'événement contraire de A se réalise quand {{A ne se réalise pas}}. Sa probabilité est égale à {{1 moins P(A)}}.",
      t: ["La probabilité qu'un bus soit en retard est 0,15. Quelle est la probabilité qu'il ne soit pas en retard ?", 0.85, '1 − 0,15']
    }
  });
  /* repère dans un pavé */
  const rep3: any = (p?: any, o: any = {}) => C3.repP(5, 3, 4, { p: p ? [[...p, 'M']] : [], ...o }).replace(/<svg[^>]*>|<\/svg>/g, '');
  VIS('c_pave', {
    sc: () => [178, `<g transform="translate(16 0)">${rep3([4, 2, 3], { tr: 1 })}</g>`],
    fi: () => {
      const p0: any = [R(2, 5), R(1, 3), R(1, 4)];
      return {
        h: 178,
        d: (p?: any) => {
          const x: any = p0[0] * p(0),
            y: any = p0[1] * p(1),
            z: any = p0[2] * p(2),
            u: any = 24,
            v: any = 80 / 4,
            w: any = 16,
            X: any = (a?: any, b?: any, c?: any) => [92 + a * u - b * w * 0.8, 98 - c * v + b * w * 0.62];
          return (
            `<g transform="translate(16 0)">${rep3(null)}` +
            ln(...X(0, 0, 0), ...X(x, 0, 0), K[1], 6) +
            (p(1) ? ln(...X(p0[0], 0, 0), ...X(p0[0], y, 0), K[2], 5) : '') +
            (p(2) ? ln(...X(p0[0], p0[1], 0), ...X(p0[0], p0[1], z), K[3], 5) : '') +
            ci(...X(x, y, z), 7, K[4]) +
            (p(3) ? tt(X(...p0)[0] + 14, X(...p0)[1] - 8, 'M', K[4], 17, p(3)) : '') +
            '</g>'
          );
        },
        s: [
          [`abscisse : [a:${p0[0]}:1]`, `On part de l'origine et on avance de <1:${p0[0]}> le long de l'axe x.`],
          [`ordonnée : [b:${p0[1]}:2]`, `On avance de <2:${p0[1]}> dans la direction de l'axe y.`],
          [`altitude : [c:${p0[2]}:3]`, `On monte de <3:${p0[2]}>.`],
          [`M([a:${p0[0]}:1] ; [b:${p0[1]}:2] ; [c:${p0[2]}:3])`, `On écrit les trois nombres dans cet ordre : abscisse, ordonnée, altitude.`]
        ]
      };
    },
    im: [
      104,
      () =>
        PTSn(3, (j?: any) => PTSn(4, (i?: any) => rc(90 + i * 40, 8 + j * 28, 40, 28, i === 2 && j === 1 ? K[2] : CL[0], 1, 0, K[5])).join('')).join('') +
        tt(290, 52, '?', K[2], 26) +
        tt(50, 52, 'entrepôt', K[0], 13)
    ],
    act: {
      t: 'Retrouver un colis',
      s: "Dans un entrepôt automatisé, un robot va chercher un colis. On lui donne la position du colis à partir du coin de l'entrepôt.",
      q: 'Combien de nombres faut-il donner au robot pour repérer le colis ?',
      av: ['Trois', 'Deux', 'Un'],
      m: {
        c: "Amener le robot au-dessus du point du sol qui se trouve à 4 m selon l'axe x, puis le faire monter à 3 m.",
        s: [
          ['Axe x', 0, 5, 1, 1, 'm'],
          ['Hauteur', 0, 4, 1, 0, 'm']
        ],
        h: 178,
        d: (x?: any, z?: any) => `<g transform="translate(16 0)">${rep3([x, 2, z], { tr: 1 })}</g>`,
        b: (x?: any, z?: any) => `M(<1:${x}> ; <2:2> ; <3:${z}>)`,
        ok: (x?: any, z?: any) => x === 4 && z === 3,
        non: "Le robot n'est pas encore à la bonne position.",
        oui: 'Le robot est au point (4 ; 2 ; 3). Il fallait trois nombres pour le repérer.'
      },
      e: [
        st("Au sol, l'altitude est §", "Quelle est l'altitude d'un point du sol ?", 0, 'On ne monte pas.', [4, 0]),
        st('Le colis est au point (4 ; 2 ; §)', 'Quelle est son altitude ?', 3, 'Troisième coordonnée', [4, 3]),
        st('Le robot monte de 1 m : seule § change', 'Quelle coordonnée change ?', ["l'altitude", "l'abscisse"], 'Le robot monte sans avancer.', [4, 4]),
        st("Le robot revient à l'origine : ses trois coordonnées valent §", 'Quelle est la valeur commune ?', 0, "C'est le point de départ.", [0, 0])
      ],
      c: "Dans l'espace, un point est repéré par trois nombres : l'abscisse, l'ordonnée et l'altitude, dans cet ordre."
    },
    ap: {
      o: [
        "Hauteur atteinte à partir de l'altitude 1 (m montés)",
        'Altitude (m)',
        [
          [0, [4, 1]],
          [1, [4, 2]],
          [2, [4, 3]],
          [3, [4, 4]]
        ],
        (v?: any) => v + 1,
        'Le robot monte sans avancer. Quelles coordonnées restent les mêmes ?',
        ["L'abscisse et l'ordonnée", "L'abscisse et l'altitude", 'Aucune']
      ],
      k: "Dans un pavé droit, un point est repéré par {{trois coordonnées}}. L'ordre est toujours : {{abscisse, ordonnée, altitude}}.",
      t: ['Un oiseau est au point (3 ; 1 ; 5). Il descend de 2 m. Quelle est sa nouvelle altitude, en m ?', 3, '5 − 2']
    }
  });
})();
