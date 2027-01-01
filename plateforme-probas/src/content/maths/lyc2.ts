/* Contenu migré depuis Maths en série (src/lyc2.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { Nq, Qq, Vq, Mq, s_, histo, PTSn, NN, boite, Aq, Oq } from './lyc0';
import { pick, R, nf, shuffle, rnd, eur } from './content';
import { some, tab, svg, row } from './figures';
import { NF_ } from './nouveau';
import { pr } from './brevet';
import { D_ } from './cours';
import { dro, tt, K, ci } from './film';
import { ex, H, EX } from './exos';
import { cz } from './texte';
import { PB } from './problemes';
/* ===== V11 : statistique, commerce et géométrie de seconde, algorithmique ===== */
(() => {
  const N: any = Nq,
    Q: any = Qq,
    W: any = Vq,
    MM: any = Mq,
    s: any = s_,
    som: any = (a?: any) => a.reduce((x?: any, y?: any) => x + y, 0);
  /* ---------- Regrouper en classes ---------- */
  const CLS: any = [
    ['la durée de trajet de lycéens, en minutes', 'min', 10, 0],
    ['la taille de joueurs, en cm', 'cm', 5, 165],
    ["le montant d'achats, en euros", '€', 20, 0],
    ['la masse de colis, en kg', 'kg', 2, 0]
  ];
  const cls: any = () => {
    const [n, u, w, a]: any = pick(CLS),
      E: any = some([3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 4);
    return { n, u, w, a, E, I: E.map((_?: any, k?: any) => `[${a + k * w} ; ${a + (k + 1) * w}[`), T: som(E) };
  };
  const tC: any = (c?: any, f?: any) =>
      tab([
        ['classe', ...c.I],
        ['effectif', ...c.E.map((e?: any, k?: any) => (f ? f(e, k) : e))]
      ]),
    fH: any = (c?: any, o?: any) => svg(300, 24 + 12 * 12 + 40, histo(c.a, c.w, c.E, { max: 12, n: c.u, L: 58, ...o }), 'Histogramme', 330);
  NF_('l_classes', '111122222333', [
    () => {
      const c: any = cls(),
        k: any = R(0, 3),
        v: any = c.a + c.w * k + (alea() < 0.5 ? 0 : R(1, c.w - 1));
      return Q(
        `On étudie ${c.n}. Dans quelle classe se place la valeur ${v} ?`,
        c.I[k],
        c.I.filter((_?: any, i?: any) => i !== k),
        `${v} est supérieur ou égal à ${c.a + k * c.w} et strictement inférieur à ${c.a + (k + 1) * c.w}.`
      );
    },
    () => {
      const c: any = cls(),
        m: any = c.E.indexOf(Math.max(...c.E));
      return Q(
        `On étudie ${c.n}. Quelle est la classe modale ?${tC(c)}`,
        c.I[m],
        c.I.filter((_?: any, i?: any) => i !== m),
        `Le plus grand effectif est ${c.E[m]}. La classe modale est ${c.I[m]}.`
      );
    },
    () => {
      const c: any = cls();
      return N(`On étudie ${c.n}. Quel est l'effectif total ?${tC(c)}`, c.T, `${c.E.join(' + ')} = ${c.T}`);
    },
    () => {
      const c: any = cls(),
        k: any = R(0, 3);
      return N(
        `Quel est le centre de la classe ${c.I[k]} ?`,
        c.a + (k + 0.5) * c.w,
        `{${c.a + k * c.w} + ${c.a + (k + 1) * c.w}|2} = ${nf(c.a + (k + 0.5) * c.w)}`
      );
    },
    () => {
      const c: any = cls(),
        k: any = R(0, 3);
      return N(`L'histogramme représente ${c.n}. Quel est l'effectif de la classe ${c.I[k]} ?`, c.E[k], `La hauteur du rectangle est ${c.E[k]}.`, {
        fig: fH(c)
      });
    },
    () => {
      const c: any = cls(),
        B: any = c.a + 2 * c.w,
        V_: any = shuffle([
          ...PTSn(R(2, 4), () => c.a + R(0, c.w - 1)),
          ...PTSn(R(2, 5), () => c.a + c.w + R(0, c.w - 1)),
          B,
          ...PTSn(R(1, 3), () => B + R(0, c.w - 1))
        ]),
        e: any = [0, 1, 2].map((k?: any) => V_.filter((v?: any) => v >= c.a + k * c.w && v < c.a + (k + 1) * c.w).length);
      return MM(
        `On relève ${c.n} : ${V_.join(' ; ')}. Compléter les effectifs.`,
        (f?: any) =>
          tab([
            ['classe', ...c.I.slice(0, 3)],
            ['effectif', ...e.map((z?: any) => f(z))]
          ]),
        `La valeur ${B} se place dans la classe ${c.I[2]}, car la borne de droite est exclue.`
      );
    },
    () => {
      const c: any = cls(),
        k: any = R(2, 3);
      return N(
        `On étudie ${c.n}. Combien de valeurs sont strictement inférieures à ${c.a + k * c.w} ?${tC(c)}`,
        som(c.E.slice(0, k)),
        `On ajoute les effectifs des classes placées avant ${c.a + k * c.w} : ${c.E.slice(0, k).join(' + ')} = ${som(c.E.slice(0, k))}`
      );
    },
    () => {
      const c: any = cls(),
        k: any = R(1, 3);
      return N(
        `L'histogramme représente ${c.n}. Combien de valeurs sont supérieures ou égales à ${c.a + k * c.w} ?`,
        som(c.E.slice(k)),
        `${c.E.slice(k).join(' + ')} = ${som(c.E.slice(k))}`,
        { fig: fH(c) }
      );
    },
    () => {
      const [n, u, w, a]: any = pick(CLS),
        E: any = pick([
          [5, 10, 4, 1],
          [2, 8, 6, 4],
          [4, 6, 8, 2],
          [3, 9, 6, 2]
        ]),
        k: any = R(0, 3),
        I: any = E.map((_?: any, i?: any) => `[${a + i * w} ; ${a + (i + 1) * w}[`);
      return N(
        `On étudie ${n}. Quelle est la fréquence, en pourcentage, de la classe ${I[k]} ?${tab([
          ['classe', ...I],
          ['effectif', ...E]
        ])}`,
        E[k] * 5,
        `Effectif total : 20.<br>{${E[k]}|20} = ${nf(E[k] / 20)} = ${E[k] * 5} %`,
        { unit: '%' }
      );
    },
    () => {
      const w: any = pick([10, 20]),
        E: any = pick([
          [2, 4, 3, 1],
          [1, 3, 4, 2],
          [3, 4, 2, 1],
          [1, 2, 4, 3]
        ]),
        I: any = E.map((_?: any, i?: any) => `[${i * w} ; ${(i + 1) * w}[`),
        S: any = som(E.map((e?: any, i?: any) => e * (i + 0.5) * w));
      return MM(
        `Estimer la moyenne à l'aide du centre des classes.${tab([
          ['classe', ...I],
          ['effectif', ...E]
        ])}`,
        (f?: any) =>
          row(`centres : ${[0, 1, 2, 3].map((i?: any) => (i === 0 ? nf(w / 2) : f((i + 0.5) * w, { w: 3 }))).join(' ; ')}`, `moyenne ≈ ${f(S / 10)}`),
        `${E.map((e?: any, i?: any) => `${e} × ${nf((i + 0.5) * w)}`).join(' + ')} = ${S}<br>{${S}|10} = ${nf(S / 10)}`
      );
    },
    () => {
      const [g, o]: any = pick([
        ['la répartition des filières choisies par des élèves', 'un diagramme circulaire'],
        ["la durée d'appels téléphoniques, regroupée en classes", 'un histogramme'],
        ["le nombre d'enfants par famille : 0, 1, 2, 3 ou 4", 'un diagramme en bâtons'],
        ["la taille d'élèves, regroupée en classes", 'un histogramme'],
        ["les parts d'un budget", 'un diagramme circulaire'],
        ['le nombre de buts marqués par match', 'un diagramme en bâtons'],
        ['la masse de fruits, regroupée en classes', 'un histogramme']
      ]);
      return Q(
        `Quelle représentation convient le mieux pour ${g} ?`,
        o,
        ['un histogramme', 'un diagramme circulaire', 'un diagramme en bâtons'],
        (
          {
            'un histogramme': 'Les valeurs sont regroupées en classes : on trace des rectangles accolés.',
            'un diagramme circulaire': "On veut montrer les parts d'un total.",
            'un diagramme en bâtons': 'Le caractère prend peu de valeurs isolées : on trace un bâton pour chacune.'
          } as any
        )[o]
      );
    },
    () => {
      const c: any = cls(),
        k: any = c.E.indexOf(Math.max(...c.E)),
        q: any = pr();
      return Q(
        `${tC(c)}${q} dit que la classe modale est ${c.E[k]}. Que faut-il répondre ?`,
        `C'est faux : ${c.E[k]} est un effectif, la classe modale est ${c.I[k]}.`,
        ["C'est juste.", `C'est faux : la classe modale est ${c.I[(k + 1) % 4]}.`],
        'La classe modale est un intervalle, celui qui a le plus grand effectif.'
      );
    }
  ]);
  NN('l_classes', {
    p: () => {
      const c: any = cls(),
        k: any = c.E.indexOf(Math.max(...c.E)),
        v: any = c.a + c.w;
      return [
        `On étudie ${c.n}. Placer la valeur ${v}, puis trouver la classe modale.${tC(c)}`,
        [
          s(
            `[[${v}]] se place dans la classe §`,
            'Quelle classe contient cette valeur ?',
            [c.I[1], c.I[0]],
            "Le crochet tourné vers le nombre l'inclut, l'autre l'exclut."
          ),
          s(`Plus grand effectif : §`, 'Quel est le plus grand effectif ?', c.E[k], 'Comparer les nombres de la seconde ligne.'),
          s(`La classe modale est §`, 'Quelle classe a cet effectif ?', [c.I[k], c.I[(k + 1) % 4]], 'Lire la classe écrite au-dessus.'),
          s(`${c.E.map((e?: any) => `[[${e}]]`).join(' + ')} = §`, "Quel est l'effectif total ?", c.T, 'Ajouter tous les effectifs.')
        ]
      ];
    },
    v: ['La classe [10 ; 20[ contient le nombre 10.', 'La classe modale a le plus grand effectif.', 'Dans un histogramme, les rectangles se touchent.'],
    f: [
      ['La classe [10 ; 20[ contient le nombre 20.', '20 est exclu : il est dans la classe suivante.'],
      ['La classe modale est le plus grand effectif.', "C'est la classe qui a le plus grand effectif."],
      ['Le centre de la classe [10 ; 20[ est 10.', '{10 + 20|2} = 15']
    ],
    r: [
      ['classe', 'intervalle de valeurs'],
      ['effectif', 'nombre de valeurs dans la classe'],
      ['amplitude', 'largeur de la classe'],
      ['centre', 'milieu de la classe']
    ],
    o: [
      'Choisir des classes de même largeur',
      'Ranger chaque valeur dans une classe',
      "Compter l'effectif de chaque classe",
      "Tracer les rectangles de l'histogramme"
    ]
  });
  D_('l_classes', {
    l: "Un histogramme : la hauteur donne l'effectif de la classe.",
    d: [
      'Une *classe* est {{un intervalle}} dans lequel on regroupe des valeurs proches. Son *amplitude* est sa largeur.',
      'Le *mode* est la valeur qui {{a le plus grand effectif}}. La *classe modale* est la classe qui a le plus grand effectif.',
      'Un *histogramme* est un graphique formé de {{rectangles qui se touchent}}, un par classe.'
    ],
    r: [
      'La classe [10 ; 20[ contient 10, mais {{ne contient pas 20}}.',
      "Le *centre* d'une classe est {{la moyenne des deux bornes}}.",
      'Pour estimer la moyenne, on remplace chaque classe par {{son centre}}.',
      "On utilise un histogramme pour {{des valeurs regroupées}} en classes, un diagramme en bâtons pour des valeurs isolées, un diagramme circulaire pour les parts d'un total."
    ],
    m: ['Choisir des classes de même amplitude.', 'Compter les valeurs de chaque classe, sans compter la borne de droite.', 'Tracer un rectangle par classe.'],
    ex: [
      "Durées en minutes : 5 ; 12 ; 20 ; 18 ; 7 ; 14. Regrouper ces durées en classes d'amplitude 10.",
      'Classe [0 ; 10[ : 5 et 7, effectif 2.',
      'Classe [10 ; 20[ : 12, 18 et 14, effectif 3.',
      'Classe [20 ; 30[ : 20, effectif 1.',
      'La classe modale est [10 ; 20[.'
    ]
  });
  /* ---------- Quartiles et boîte à moustaches ---------- */
  const serQ: any = (n: any = pick([8, 12])) => {
    let a: any;
    do {
      a = PTSn(n, () => R(2, 30)).sort((x?: any, y?: any) => x - y);
    } while (new Set(a).size < n - 1 || a[n / 4 - 1] === a[n / 4] || (a[n / 2 - 1] + a[n / 2]) % 2);
    return { a, n, q1: a[n / 4 - 1], q3: a[(3 * n) / 4 - 1], me: (a[n / 2 - 1] + a[n / 2]) / 2 };
  };
  const cinq: any = () => {
    const g: any = R(1, 4),
      q: any = g + R(2, 4),
      m: any = q + R(1, 3),
      r: any = m + R(1, 4),
      b: any = r + R(2, 4);
    return [g, q, m, r, b];
  };
  const fB: any = (...L: any[]) =>
    svg(
      340,
      60 + L.length * 44,
      (() => {
        const D: any = dro(0, 20, 2, 24 + L.length * 44, 26, 306, 1);
        return D.g + L.map((z?: any, k?: any) => boite(D, 26 + k * 44, z[0], z[1]) + (z[2] ? tt(14, 31 + k * 44, z[2], K[z[1]], 14) : '')).join('');
      })(),
      'Boîte à moustaches',
      340
    );
  NF_('l_quart', '1111222223333', [
    () => {
      const z: any = serQ();
      return N(
        `Série rangée : ${z.a.join(' ; ')}. Déterminer le premier quartile Q<sub>1</sub>.`,
        z.q1,
        `Un quart de ${z.n} valeurs : {${z.n}|4} = ${z.n / 4}.<br>Q<sub>1</sub> est la ${z.n / 4}<sup>e</sup> valeur : ${z.q1}`
      );
    },
    () => {
      const z: any = serQ();
      return N(
        `Série rangée : ${z.a.join(' ; ')}. Déterminer le troisième quartile Q<sub>3</sub>.`,
        z.q3,
        `Trois quarts de ${z.n} valeurs : {3|4} × ${z.n} = ${(3 * z.n) / 4}.<br>Q<sub>3</sub> est la ${(3 * z.n) / 4}<sup>e</sup> valeur : ${z.q3}`
      );
    },
    () => {
      const c: any = cinq(),
        k: any = R(0, 4);
      return N(
        `Lire sur la boîte à moustaches ${['la plus petite valeur', 'le premier quartile Q<sub>1</sub>', 'la médiane', 'le troisième quartile Q<sub>3</sub>', 'la plus grande valeur'][k]}.`,
        c[k],
        [
          "C'est le bout gauche du trait.",
          "C'est le côté gauche de la boîte.",
          "C'est le trait à l'intérieur de la boîte.",
          "C'est le côté droit de la boîte.",
          "C'est le bout droit du trait."
        ][k] + ` On lit ${c[k]}.`,
        { fig: fB([c, 1]) }
      );
    },
    () => {
      const q: any = R(4, 20),
        r: any = q + R(3, 15);
      return N(
        `Une série a pour quartiles Q<sub>1</sub> = ${q} et Q<sub>3</sub> = ${r}. Calculer l'écart interquartile.`,
        r - q,
        `Q<sub>3</sub> − Q<sub>1</sub> = ${r} − ${q} = ${r - q}`
      );
    },
    () => {
      const c: any = cinq();
      return MM(
        "Compléter à l'aide de la boîte à moustaches.",
        (f?: any) => row(`étendue : ${f(c[4])} − ${f(c[0])} = ${f(c[4] - c[0])}`, `écart interquartile : ${f(c[3])} − ${f(c[1])} = ${f(c[3] - c[1])}`),
        "L'étendue utilise les deux bouts, l'écart interquartile les deux côtés de la boîte.",
        { fig: fB([c, 1]) }
      );
    },
    () => {
      const c: any = cinq(),
        [t, g, b]: any = pick([
          [`Au moins 25 % des valeurs sont inférieures ou égales à ${c[1]}.`, 1],
          [`Au moins 75 % des valeurs sont inférieures ou égales à ${c[3]}.`, 1],
          [`Au moins la moitié des valeurs sont comprises entre ${c[1]} et ${c[3]}.`, 1],
          [`75 % des valeurs sont inférieures à ${c[1]}.`, 0],
          [`La moitié des valeurs sont supérieures à ${c[3]}.`, 0]
        ]);
      return W(t, !!g, `Q<sub>1</sub> = ${c[1]}, médiane = ${c[2]}, Q<sub>3</sub> = ${c[3]}. La boîte contient environ la moitié des valeurs.`, {
        fig: fB([c, 1])
      });
    },
    () => {
      const z: any = serQ(8);
      return MM(
        `Série rangée : ${z.a.join(' ; ')}. Compléter le résumé de la série.`,
        (f?: any) =>
          tab([
            ['minimum', 'Q<sub>1</sub>', 'médiane', 'Q<sub>3</sub>', 'maximum'].map((t?: any) => `<span style="font-size:.85em">${t}</span>`),
            [z.a[0], z.q1, z.me, z.q3, z.a[7]].map((v?: any) => f(v))
          ]).replace(/<th>(<span data-f[^<]*<\/span>)<\/th>/, '<td>$1</td>'),
        `Q<sub>1</sub> est la 2<sup>e</sup> valeur, Q<sub>3</sub> la 6<sup>e</sup>.<br>Médiane : {${z.a[3]} + ${z.a[4]}|2} = ${nf(z.me)}`
      );
    },
    () => {
      let a: any, b: any;
      do {
        a = cinq();
        b = cinq();
      } while (a[3] - a[1] === b[3] - b[1]);
      const g: any = a[3] - a[1] > b[3] - b[1] ? 'A' : 'B';
      return Q(
        "Quelle série a l'écart interquartile le plus grand ?",
        `la série ${g}`,
        [`la série ${g === 'A' ? 'B' : 'A'}`, 'Ils sont égaux.'],
        `Série A : ${a[3]} − ${a[1]} = ${a[3] - a[1]}<br>Série B : ${b[3]} − ${b[1]} = ${b[3] - b[1]}`,
        { fig: fB([a, 1, 'A'], [b, 3, 'B']) }
      );
    },
    () => {
      const z: any = serQ(),
        l: any = shuffle(z.a);
      return N(
        `Temps d'attente en minutes : ${l.join(' ; ')}. Déterminer le premier quartile.`,
        z.q1,
        `Série rangée : ${z.a.join(' ; ')}.<br>{${z.n}|4} = ${z.n / 4} : on prend la ${z.n / 4}<sup>e</sup> valeur, ${z.q1}.`
      );
    },
    () => {
      let a: any, b: any;
      do {
        a = cinq();
        b = cinq();
      } while (a[2] === b[2]);
      const g: any = a[2] < b[2] ? 'A' : 'B';
      return Q(
        'Les boîtes montrent les temps de livraison, en jours, de deux sites. Quel site livre au moins la moitié de ses colis le plus rapidement ?',
        `le site ${g}`,
        [`le site ${g === 'A' ? 'B' : 'A'}`],
        `On compare les médianes : ${a[2]} jours pour A, ${b[2]} jours pour B.`,
        { fig: fB([a, 1, 'A'], [b, 3, 'B']) }
      );
    },
    () => {
      const c: any = cinq(),
        T_: any = pick([40, 80, 120, 200]);
      return N(
        `La boîte résume les notes de ${T_} candidats. Environ combien de candidats ont une note comprise entre ${c[1]} et ${c[3]} ?`,
        T_ / 2,
        `Entre Q<sub>1</sub> et Q<sub>3</sub>, il y a environ la moitié des valeurs : {${T_}|2} = ${T_ / 2}`,
        { fig: fB([c, 1]) }
      );
    },
    () => {
      const z: any = serQ(),
        l: any = z.a.slice();
      [l[0], l[1], l[2]] = [l[2], l[0], l[1]];
      const q: any = pr();
      return Q(
        `Série : ${l.join(' ; ')}. ${q} prend directement la ${z.n / 4}<sup>e</sup> valeur pour Q<sub>1</sub>. Quelle est l'erreur ?`,
        "La série n'est pas rangée.",
        ['Il fallait prendre la valeur du milieu.', "Il n'y a pas d'erreur."],
        `Il faut d'abord ranger les valeurs. Q<sub>1</sub> = ${z.q1}.`
      );
    },
    () => {
      const c: any = cinq();
      return Aq(
        'Associer chaque indicateur à sa valeur.',
        [
          ['minimum', `${c[0]}`],
          ['Q<sub>1</sub>', `${c[1]}`],
          ['médiane', `${c[2]}`],
          ['Q<sub>3</sub>', `${c[3]}`],
          ['maximum', `${c[4]}`]
        ],
        'De gauche à droite : minimum, Q<sub>1</sub>, médiane, Q<sub>3</sub>, maximum.',
        { fig: fB([c, 1]) }
      );
    }
  ]);
  NN('l_quart', {
    p: () => {
      const z: any = serQ();
      return [
        `Série rangée : ${z.a.join(' ; ')}. Déterminer Q<sub>1</sub>, Q<sub>3</sub> et l'écart interquartile.`,
        [
          s(`{[[${z.n}]]|4} = §`, 'Quel est le rang de Q<sub>1</sub> ?', z.n / 4, 'On prend un quart du nombre de valeurs.'),
          s(`Q<sub>1</sub> = §`, `Quelle est la ${z.n / 4}<sup>e</sup> valeur ?`, z.q1, 'Compter à partir de la plus petite valeur.'),
          s(
            `Q<sub>3</sub> est la [[${(3 * z.n) / 4}]]<sup>e</sup> valeur : §`,
            'Quelle est cette valeur ?',
            z.q3,
            'Trois quarts du nombre de valeurs donnent le rang.'
          ),
          s(`Écart interquartile : [[${z.q3}]] − [[${z.q1}]] = §`, "Quel est l'écart ?", z.q3 - z.q1, 'Q<sub>3</sub> − Q<sub>1</sub>')
        ]
      ];
    },
    v: [
      "Pour chercher les quartiles, il faut d'abord ranger la série.",
      'La boîte contient environ la moitié des valeurs.',
      "Le trait à l'intérieur de la boîte montre la médiane."
    ],
    f: [
      ["Le trait à l'intérieur de la boîte montre la moyenne.", 'Il montre la médiane.'],
      ["L'écart interquartile est la différence entre la plus grande et la plus petite valeur.", "Cette différence est l'étendue."],
      ['75 % des valeurs sont inférieures à Q<sub>1</sub>.', 'Ce sont environ 25 % des valeurs.']
    ],
    r: [
      ['Q<sub>1</sub>', 'côté gauche de la boîte'],
      ['médiane', 'trait dans la boîte'],
      ['Q<sub>3</sub>', 'côté droit de la boîte'],
      ['moustaches', 'de la plus petite à la plus grande valeur']
    ],
    o: ['Ranger les valeurs', 'Chercher la médiane', 'Chercher Q<sub>1</sub> et Q<sub>3</sub>', 'Tracer la boîte, puis les moustaches']
  });
  D_('l_quart', {
    l: 'Une boîte à moustaches résume une série avec cinq nombres.',
    d: [
      'Le *premier quartile* Q<sub>1</sub> est la plus petite valeur de la série telle que {{au moins 25 %}} des valeurs lui sont inférieures ou égales.',
      'Le *troisième quartile* Q<sub>3</sub> est la plus petite valeur telle que {{au moins 75 %}} des valeurs lui sont inférieures ou égales.',
      'La *médiane* partage la série rangée en {{deux groupes de même effectif}}.',
      'Une *boîte à moustaches* est un dessin qui montre {{les cinq nombres}} : minimum, Q<sub>1</sub>, médiane, Q<sub>3</sub>, maximum.'
    ],
    r: [
      '*Étendue* = {{maximum − minimum}}',
      '*Écart interquartile* = {{Q<sub>3</sub> − Q<sub>1</sub>}}',
      'Entre Q<sub>1</sub> et Q<sub>3</sub>, il y a environ {{la moitié des valeurs}}.',
      "Plus l'écart interquartile est petit, plus les valeurs sont {{proches de la médiane}}."
    ],
    m: [
      "Ranger les valeurs dans l'ordre croissant.",
      'Calculer le quart et les trois quarts du nombre de valeurs. On obtient les positions de Q<sub>1</sub> et de Q<sub>3</sub> dans la liste.',
      'Lire Q<sub>1</sub> et Q<sub>3</sub> à ces positions, puis tracer la boîte.'
    ],
    ex: [
      'Série : 3 ; 5 ; 6 ; 8 ; 10 ; 11 ; 14 ; 15. Déterminer les quartiles et la médiane.',
      '{8|4} = 2 : Q<sub>1</sub> est la 2^{e} valeur, 5.',
      '{3|4} × 8 = 6 : Q<sub>3</sub> est la 6^{e} valeur, 11.',
      'Médiane : {8 + 10|2} = 9',
      'Écart interquartile : 11 − 5 = 6'
    ]
  });
  /* ---------- Dispersion : étendue et écart type ---------- */
  const SER2: any = [
    ['les températures relevées dans deux villes', '°C'],
    ['les temps de deux nageurs', 's'],
    ['les longueurs de pièces coupées par deux machines', 'mm'],
    ['les durées de trajet de deux lignes de bus', 'min']
  ];
  const nuP: any = (L?: any, c?: any) =>
    svg(
      320,
      30 + 22 * 5,
      (() => {
        const D: any = dro(0, 20, 2, 96, 24, 292),
          n: any = {};
        return (
          D.g +
          L.map((v?: any) => {
            n[v] = (n[v] || 0) + 1;
            return ci(D.X(v), 98 - n[v] * 16, 6, K[c]);
          }).join('')
        );
      })(),
      'Série de points',
      330
    );
  NF_('l_ecart', '1111222333', [
    () => {
      const a: any = PTSn(6, () => R(3, 40));
      return N(
        `Calculer l'étendue de la série : ${a.join(' ; ')}.`,
        Math.max(...a) - Math.min(...a),
        `${Math.max(...a)} − ${Math.min(...a)} = ${Math.max(...a) - Math.min(...a)}`
      );
    },
    () => {
      const [n, u]: any = pick(SER2),
        m: any = R(12, 30),
        a: any = R(5, 15) / 10,
        b: any = a + R(8, 30) / 10,
        v: any = alea() < 0.5;
      return Q(
        `On compare ${n}. Série A : moyenne ${m} ${u}, écart type ${nf(v ? a : b)} ${u}. Série B : moyenne ${m} ${u}, écart type ${nf(v ? b : a)} ${u}. Quelle série est la plus régulière ?`,
        `la série ${v ? 'A' : 'B'}`,
        [`la série ${v ? 'B' : 'A'}`, 'Elles sont aussi régulières.'],
        "Plus l'écart type est petit, plus les valeurs sont proches de la moyenne."
      );
    },
    () => {
      const m: any = R(8, 12),
        A_: any = [m, m, m, m - 1, m + 1, m],
        B_: any = [m - 6, m - 4, m, m, m + 4, m + 6],
        v: any = alea() < 0.5;
      return Q(
        `Voici deux séries de même moyenne.<div>Série A</div>${nuP(v ? A_ : B_, 1)}<div>Série B</div>${nuP(v ? B_ : A_, 3)}Laquelle a le plus grand écart type ?`,
        `la série ${v ? 'B' : 'A'}`,
        [`la série ${v ? 'A' : 'B'}`],
        'Les valeurs les plus éloignées de la moyenne donnent le plus grand écart type.'
      );
    },
    () => {
      const c: any = R(5, 30);
      return N(
        `Une série contient cinq fois la même valeur : ${PTSn(5, () => c).join(' ; ')}. Quel est son écart type ?`,
        0,
        "Toutes les valeurs sont égales à la moyenne : il n'y a aucun écart."
      );
    },
    () => {
      const m: any = R(20, 80),
        e: any = R(2, 6);
      return MM(
        `Une série a pour moyenne ${m} et pour écart type ${e}. Compléter l'intervalle [moyenne − écart type ; moyenne + écart type].`,
        (f?: any) => row(`[${f(m - e)} ; ${f(m + e)}]`),
        `${m} − ${e} = ${m - e} et ${m} + ${e} = ${m + e}`
      );
    },
    () => {
      const a: any = [R(8, 14), R(15, 20), R(21, 26), R(27, 34), R(35, 45)],
        g: any = R(80, 120);
      return Q(
        `Dans la série ${a.join(' ; ')}, on remplace ${a[4]} par ${g}. Que devient l'étendue ?`,
        `Elle passe de ${a[4] - a[0]} à ${g - a[0]}.`,
        ['Elle ne change pas.', `Elle passe de ${a[4] - a[0]} à ${g - a[4]}.`],
        `L'étendue dépend seulement des valeurs extrêmes : ${g} − ${a[0]} = ${g - a[0]}.`
      );
    },
    () => {
      const c: any = pick([
        ['moyenne', 'position'],
        ['médiane', 'position'],
        ['étendue', 'dispersion'],
        ['écart type', 'dispersion'],
        ['écart interquartile', 'dispersion'],
        ['mode', 'position']
      ]);
      return Q(
        `Que mesure l'indicateur « ${c[0]} » ?`,
        c[1] === 'position' ? 'la position de la série' : 'la dispersion de la série',
        [c[1] === 'position' ? 'la dispersion de la série' : 'la position de la série', 'le nombre de valeurs'],
        c[1] === 'position' ? 'Il donne une valeur centrale ou fréquente.' : 'Il indique si les valeurs sont proches ou éloignées les unes des autres.'
      );
    },
    () => {
      const c: any = R(3, 9) * 10,
        a: any = R(2, 4) / 10,
        b: any = R(8, 14) / 10;
      return Q(
        `Une machine doit remplir des sachets de ${c} g. Réglage 1 : moyenne ${c} g, écart type ${nf(a)} g. Réglage 2 : moyenne ${c} g, écart type ${nf(b)} g. Quel réglage choisir ?`,
        'le réglage 1',
        ['le réglage 2', "n'importe lequel, car les moyennes sont égales"],
        'À moyenne égale, le plus petit écart type donne des masses plus régulières.'
      );
    },
    () => {
      const m: any = R(10, 14),
        e: any = R(1, 3),
        v: any = alea() < 0.5,
        x: any = v ? m + R(0, e) : m + e + R(1, 3);
      return W(
        `Une série de notes a pour moyenne ${m} et pour écart type ${e}. La note ${x} est à moins d'un écart type de la moyenne${v && x === m + e ? ', ou juste à cette distance' : ''}.`,
        v,
        `${x} − ${m} = ${x - m}. ${v ? `Cet écart ne dépasse pas ${e}.` : `Cet écart est plus grand que ${e}.`}`
      );
    },
    () => {
      const q: any = pr(),
        m: any = R(11, 14);
      return Q(
        `Deux classes ont ${m} de moyenne. ${q} affirme que les notes se ressemblent forcément dans les deux classes. Que faut-il répondre ?`,
        "C'est faux : il faut aussi comparer la dispersion.",
        ["C'est juste.", "C'est faux : il faut comparer les effectifs."],
        "Une classe peut avoir des notes proches de la moyenne, l'autre des notes très différentes."
      );
    }
  ]);
  NN('l_ecart', {
    p: () => {
      const m: any = R(12, 20),
        a: any = [m - 1, m, m, m + 1],
        b: any = [m - R(4, 6), m - 2, m + 2, 0];
      b[3] = 4 * m - b[0] - b[1] - b[2];
      return [
        `Série A : ${a.join(' ; ')}. Série B : ${b.join(' ; ')}. Laquelle est la plus régulière ?`,
        [
          s(`Moyenne de A : {[[${som(a)}]]|4} = §`, 'Quelle est la moyenne de la série A ?', m, 'Diviser la somme par le nombre de valeurs.'),
          s(`Moyenne de B : {[[${som(b)}]]|4} = §`, 'Quelle est la moyenne de la série B ?', m, 'Les deux sommes sont égales.'),
          s(
            `Étendue de B : [[${Math.max(...b)}]] − [[${Math.min(...b)}]] = §`,
            "Quelle est l'étendue de B ?",
            Math.max(...b) - Math.min(...b),
            'Plus grande valeur − plus petite valeur'
          ),
          s(
            "L'étendue de A est 2 : la série la plus régulière est §",
            'Quelle série choisir ?',
            ['la série A', 'la série B'],
            'Elle a la plus petite dispersion.'
          )
        ]
      ];
    },
    v: [
      'Deux séries peuvent avoir la même moyenne et des écarts types différents.',
      "Si toutes les valeurs sont égales, l'écart type vaut 0.",
      "L'étendue dépend seulement de la plus grande et de la plus petite valeur."
    ],
    f: [
      ['Un grand écart type signifie que les valeurs sont très regroupées.', 'Un grand écart type signifie que les valeurs sont dispersées.'],
      ["L'écart type est la différence entre le maximum et le minimum.", "Cette différence est l'étendue."],
      ['La moyenne mesure la dispersion.', 'La moyenne mesure la position.']
    ],
    r: [
      ['petit écart type', 'valeurs proches de la moyenne'],
      ['grand écart type', 'valeurs éloignées de la moyenne'],
      ['étendue', 'maximum − minimum'],
      ['moyenne', 'indicateur de position']
    ],
    o: ['Comparer les moyennes', 'Comparer les étendues', 'Comparer les écarts types', 'Conclure sur la régularité']
  });
  D_('l_ecart', {
    l: 'Deux séries de même moyenne : la seconde est plus dispersée.',
    d: [
      'Un indicateur de *position* donne {{une valeur centrale}} de la série : moyenne, médiane, mode.',
      'Un indicateur de *dispersion* dit si les valeurs sont {{proches ou éloignées}} les unes des autres.',
      "L'*étendue* est {{maximum − minimum}}. L'*écart type*, noté σ (sigma), mesure l'écart habituel {{autour de la moyenne}}."
    ],
    r: [
      "Plus l'écart type est petit, plus la série est {{régulière}} autour de la moyenne.",
      "L'écart type a {{la même unité}} que les valeurs.",
      "Une seule valeur extrême peut {{augmenter beaucoup}} l'étendue.",
      'Pour comparer deux séries, on compare {{un indicateur de position}} et un indicateur de dispersion.'
    ],
    m: [
      'Comparer les moyennes ou les médianes.',
      'Comparer les étendues, les écarts interquartiles ou les écarts types.',
      'Conclure avec les mots de la situation : plus régulier, plus dispersé.'
    ],
    ex: [
      'Comparer deux machines. A : moyenne 50 mm, écart type 0,2 mm. B : moyenne 50 mm, écart type 1,5 mm.',
      'Les moyennes sont égales.',
      '0,2 &lt; 1,5 : la machine A produit des pièces plus régulières.'
    ]
  });
  /* ---------- Fluctuation des fréquences ---------- */
  NF_('l_fluct', '1111222333', [
    () => {
      const n: any = pick([20, 50, 100, 200]),
        k: any = R(Math.round(n * 0.2), Math.round(n * 0.8));
      return N(
        `On lance une pièce ${n} fois. On obtient ${k} fois « pile ». Calculer la fréquence de « pile », sous forme décimale.`,
        rnd(k / n, 4),
        `{${k}|${n}} = ${nf(k / n)}`
      );
    },
    () => {
      const [e, p, w]: any = pick([
        ['« pile » avec une pièce équilibrée', '{1|2}', ['{1|6}', '1', '2']],
        ['le 4 avec un dé équilibré à six faces', '{1|6}', ['{4|6}', '{1|4}', '4']],
        ['un nombre pair avec un dé équilibré à six faces', '{1|2}', ['{1|6}', '{2|6}', '{1|3}']],
        ['une boule rouge dans un sac de 3 boules rouges et 7 bleues', '{3|10}', ['{3|7}', '{7|10}', '{1|3}']]
      ]);
      return Q(
        `On cherche la probabilité d'obtenir ${e}. Vers quel nombre la fréquence se rapproche-t-elle quand on répète un grand nombre de fois l'expérience ?`,
        p,
        w,
        `La fréquence se stabilise autour de la probabilité : ${p}.`
      );
    },
    () => {
      const a: any = R(4, 7),
        b: any = 10 - a,
        v: any = alea() < 0.5;
      return W(
        v
          ? `En lançant 10 fois une pièce équilibrée, on peut obtenir ${a} fois « pile ».`
          : `En lançant 10 fois une pièce équilibrée, on obtient toujours 5 fois « pile ».`,
        v,
        "Le hasard fait varier le résultat : c'est la fluctuation."
      );
    },
    () => {
      const t: any = pick([
        [10, 5000],
        [20, 2000],
        [50, 10000]
      ]);
      return Q(
        `On veut estimer une probabilité avec une simulation. Combien de lancers faut-il choisir : ${t[0]}, ${t[0] * 5} ou ${nf(t[1])} ?`,
        nf(t[1]),
        [`${t[0]}`, `${t[0] * 5}`],
        "Plus la taille de l'échantillon est grande, plus la fréquence est proche de la probabilité."
      );
    },
    () => {
      const F_: any = PTSn(4, () => (R(19, 31) * 2) / 100),
        g: any = Math.max(...F_),
        p: any = Math.min(...F_);
      return N(
        `Quatre groupes lancent 50 fois une pièce. Fréquences de « pile » : ${F_.map((v?: any) => nf(v)).join(' ; ')}. Calculer l'écart entre la plus grande et la plus petite fréquence.`,
        rnd(g - p, 2),
        `${nf(g)} − ${nf(p)} = ${nf(rnd(g - p, 2))}`
      );
    },
    () => {
      const [n, u]: any = pick([
          ['4', '1/6'],
          ['6', '1/6']
        ]),
        N_: any = pick([600, 1200, 3000, 6000]);
      return N(
        `On lance ${nf(N_)} fois un dé équilibré à six faces. Autour de quel nombre de « ${n} » peut-on s'attendre ?`,
        N_ / 6,
        `{1|6} × ${nf(N_)} = ${nf(N_ / 6)}. Le nombre obtenu sera proche de ${nf(N_ / 6)}, mais pas forcément égal.`
      );
    },
    () => {
      const L: any = [
        ['20 lancers', 0.3],
        ['200 lancers', 0.46],
        ['2 000 lancers', 0.507],
        ['20 000 lancers', 0.4988]
      ];
      const d: any = R(0, 1);
      return Oq(
        'Ces fréquences de « pile » viennent de simulations de plus en plus longues. Les ranger, de la simulation la plus courte à la plus longue.',
        (d ? [0.35, 0.54, 0.493, 0.5006] : [0.3, 0.46, 0.507, 0.4988]).map((v?: any) => nf(v)),
        'Plus la simulation est longue, plus la fréquence est proche de 0,5.'
      );
    },
    () => {
      const r: any = R(2, 6),
        n: any = 10,
        N_: any = pick([1000, 2000, 5000]),
        k: any = Math.round((N_ * r) / 10) + pick([-1, 1]) * R(2, 9);
      return Q(
        `Un sac contient 10 boules, rouges ou noires. On tire une boule, on la remet, et on recommence ${nf(N_)} fois. On obtient ${nf(k)} boules rouges. Combien le sac contient-il de boules rouges, le plus probablement ?`,
        `${r}`,
        [`${r + 1}`, `${10 - r === r ? r - 1 : 10 - r}`, `${r + 3}`],
        `Fréquence : {${nf(k)}|${nf(N_)}} ≈ ${nf(k / N_, 2)}. Elle est proche de {${r}|10}.`
      );
    },
    () => {
      const N_: any = 1000,
        k: any = pick([R(480, 520), R(640, 720)]),
        ok: any = k < 600;
      return Q(
        `On lance ${nf(N_)} fois une pièce et on obtient ${k} fois « pile ». La pièce semble-t-elle équilibrée ?`,
        ok ? 'Oui, la fréquence est proche de 0,5.' : 'Non, la fréquence est trop éloignée de 0,5.',
        [
          ok ? 'Non, il fallait exactement 500 fois « pile ».' : 'Oui, tous les résultats sont possibles.',
          ok ? 'Non, la fréquence est trop éloignée de 0,5.' : 'Oui, la fréquence est proche de 0,5.'
        ],
        `Fréquence : {${k}|${nf(N_)}} = ${nf(k / 1000)}. Avec ${nf(N_)} lancers, la fréquence doit être proche de 0,5.`
      );
    },
    () => {
      const q: any = pr(),
        c: any = pick(['« pile »', '« face »']);
      return Q(
        `Une pièce équilibrée vient de donner 5 fois de suite ${c}. ${q} pense que le prochain lancer donnera forcément l'autre côté. Que faut-il répondre ?`,
        "C'est faux : chaque côté a toujours une chance sur deux.",
        ["C'est juste, il faut équilibrer.", `C'est faux : ${c} est maintenant plus probable.`],
        "La pièce n'a pas de mémoire : la probabilité reste {1|2} à chaque lancer."
      );
    }
  ]);
  NN('l_fluct', {
    p: () => {
      const n: any = pick([50, 100]),
        k: any = R(Math.round(n * 0.4), Math.round(n * 0.6)),
        K_: any = R(990, 1010);
      return [
        `Une pièce équilibrée est lancée ${n} fois, puis ${nf(2000)} fois. On obtient ${k} fois, puis ${nf(K_)} fois « pile ». Comparer les fréquences à la probabilité.`,
        [
          s(
            `Fréquence sur ${n} lancers : {[[${k}]]|[[${n}]]} = §`,
            'Quelle est la première fréquence ?',
            k / n,
            'Nombre de « pile » divisé par nombre de lancers'
          ),
          s(
            `Fréquence sur 2 000 lancers : {[[${nf(K_)}]]|[[2 000]]} = §`,
            'Quelle est la seconde fréquence ?',
            K_ / 2000,
            `La moitié de ${nf(K_)}, divisée par 1 000`
          ),
          s('Probabilité de « pile » : §', 'Quelle est la probabilité, sous forme décimale ?', 0.5, 'Une chance sur deux'),
          s(
            'Quand le nombre de lancers augmente, la fréquence § de la probabilité',
            'Que fait la fréquence ?',
            ['se rapproche', "s'éloigne"],
            "C'est ce que l'on observe sur de longues simulations."
          )
        ]
      ];
    },
    v: [
      'Deux groupes qui font la même expérience peuvent obtenir des fréquences différentes.',
      "Quand la taille de l'échantillon augmente, la fréquence se rapproche de la probabilité.",
      'La probabilité de « pile » reste {1|2} à chaque lancer.'
    ],
    f: [
      ['Avec 100 lancers, on obtient toujours exactement 50 fois « pile ».', 'La fréquence fluctue autour de 0,5.'],
      ["Un petit échantillon donne une estimation plus sûre qu'un grand.", 'Un grand échantillon donne une fréquence plus proche de la probabilité.'],
      ['Après 4 « pile », « face » devient plus probable.', 'Chaque lancer est indépendant des précédents.']
    ],
    r: [
      ['échantillon', "résultats d'une expérience répétée"],
      ['taille', 'nombre de répétitions'],
      ['fluctuation', 'variation des fréquences'],
      ['stabilisation', 'fréquence de plus en plus proche de la probabilité']
    ],
    o: ["Répéter l'expérience un grand nombre de fois", 'Compter les résultats favorables', 'Calculer la fréquence', 'Estimer la probabilité']
  });
  D_('l_fluct', {
    l: 'La fréquence varie beaucoup au début, puis se stabilise.',
    d: [
      'Un *échantillon* de taille n est la liste des résultats obtenus en {{répétant n fois}} la même expérience.',
      "La *fluctuation* est la variation {{des fréquences observées}} d'un échantillon à l'autre.",
      "La *probabilité* d'un événement est un nombre {{compris entre 0 et 1}} qui mesure ses chances de se produire."
    ],
    r: [
      "Fréquence = {nombre de résultats favorables|taille de l'échantillon} : elle {{change à chaque échantillon}}.",
      "Quand la taille de l'échantillon augmente, la fréquence {{se rapproche de la probabilité}}.",
      "Une fréquence calculée sur un grand échantillon permet {{d'estimer une probabilité}}."
    ],
    m: [
      "Répéter l'expérience, ou la simuler avec un tableur.",
      'Calculer la fréquence.',
      "Augmenter la taille de l'échantillon et regarder vers quel nombre elle se stabilise."
    ],
    ex: [
      'On obtient 21 fois « pile » en 50 lancers, puis 2 510 fois « pile » en 5 000 lancers. Comparer les fréquences.',
      '50 lancers : {21|50} = 0,42',
      '5 000 lancers : {2 510|5 000} = 0,502',
      'La seconde fréquence est plus proche de la probabilité, 0,5.'
    ]
  });
  /* ---------- Calculs commerciaux ---------- */
  NF_('l_prix', '1111222223333', [
    () => {
      const P_: any = R(3, 20) * 10,
        t: any = pick([5, 10, 15, 20, 25]);
      return N(
        `Un article coûte ${P_} € brut. Le vendeur accorde une remise de ${t} %. Calculer le montant de la remise.`,
        rnd((P_ * t) / 100, 2),
        `${P_} × ${nf(t / 100)} = ${eur((P_ * t) / 100)}`,
        { unit: '€' }
      );
    },
    () => {
      const b: any = R(5, 30) * 10,
        r: any = R(1, 4) * 5;
      return N(`Le montant brut d'une facture est ${b} €. La remise est de ${r} €. Calculer le net commercial.`, b - r, `${b} − ${r} = ${b - r} €`, {
        unit: '€'
      });
    },
    () => {
      const a: any = R(20, 90),
        v: any = a + R(8, 40);
      return N(`Un magasin achète un article ${a} € HT et le revend ${v} € HT. Calculer la marge brute.`, v - a, `${v} − ${a} = ${v - a} €`, { unit: '€' });
    },
    () => {
      const a: any = R(20, 90),
        m: any = R(8, 40);
      return N(`Le coût d'achat d'un article est ${a} €. La marge brute est ${m} €. Calculer le prix de vente HT.`, a + m, `${a} + ${m} = ${a + m} €`, {
        unit: '€'
      });
    },
    () => {
      const q: any = R(2, 9),
        p: any = R(6, 25),
        n: any = R(2, 5),
        u: any = R(4, 15),
        B: any = q * p + n * u;
      return MM(
        'Compléter la facture.',
        (f?: any) =>
          tab([
            ['article', 'quantité', 'prix unitaire', 'total'],
            ['lampe', q, p + ' €', f(q * p) + ' €'],
            ['câble', n, u + ' €', f(n * u) + ' €'],
            ['montant brut', '', '', f(B) + ' €']
          ]),
        `${q} × ${p} = ${q * p} et ${n} × ${u} = ${n * u}<br>${q * p} + ${n * u} = ${B} €`
      );
    },
    () => {
      const b: any = R(4, 20) * 50,
        t: any = pick([4, 10, 20]),
        T_: any = pick([10, 20]),
        r: any = rnd((b * t) / 100, 2),
        h: any = rnd(b - r, 2),
        v: any = rnd((h * T_) / 100, 2);
      return MM(
        `Montant brut : ${b} €. Remise : ${t} %. TVA : ${T_} %. Compléter.`,
        (f?: any) => row(`remise : ${f(r)} €`, `net HT : ${f(h)} €`, `TVA : ${f(v)} €`, `net à payer TTC : ${f(rnd(h + v, 2))} €`),
        `${b} × ${nf(t / 100)} = ${nf(r)}<br>${b} − ${nf(r)} = ${nf(h)}<br>${nf(h)} × ${nf(T_ / 100)} = ${nf(v)}<br>${nf(h)} + ${nf(v)} = ${nf(rnd(h + v, 2))} €`
      );
    },
    () => {
      const [a, m]: any = pick([
        [40, 10],
        [50, 20],
        [80, 20],
        [60, 15],
        [25, 10],
        [120, 30],
        [80, 36]
      ]);
      return N(
        `Un article acheté ${a} € HT est revendu ${a + m} € HT. Calculer le taux de marge, en pourcentage du coût d'achat.`,
        rnd((m / a) * 100, 2),
        `Marge : ${a + m} − ${a} = ${m} €<br>Taux de marge = {marge|coût d'achat} = {${m}|${a}} = ${nf(m / a)} = ${nf((m / a) * 100)} %`,
        { unit: '%' }
      );
    },
    () => {
      const [v, m]: any = pick([
        [50, 10],
        [80, 20],
        [100, 35],
        [40, 12],
        [60, 15],
        [200, 50],
        [120, 30]
      ]);
      return N(
        `Un article est vendu ${v} € HT. La marge est de ${m} €. Calculer le taux de marque, en pourcentage du prix de vente HT.`,
        rnd((m / v) * 100, 2),
        `Taux de marque = {marge|prix de vente HT} = {${m}|${v}} = ${nf(m / v)} = ${nf((m / v) * 100)} %`,
        { unit: '%' }
      );
    },
    () =>
      Aq(
        'Associer chaque réduction à sa raison.',
        [
          ['remise', 'achat en quantité ou client fidèle'],
          ['rabais', 'article abîmé ou en retard'],
          ['ristourne', "total des achats de l'année"],
          ['escompte', 'paiement rapide']
        ],
        "Ces réductions n'ont pas la même raison, mais elles se calculent toutes en pourcentage."
      ),
    () => {
      const h: any = R(3, 30) * 10,
        T_: any = 20;
      return N(`Un prix TTC est de ${nf(h * 1.2)} €, avec une TVA à 20 %. Calculer le prix HT.`, h, `{${nf(h * 1.2)}|1,2} = ${h} €`, { unit: '€' });
    },
    () => {
      const h: any = R(4, 20) * 10,
        a: any = pick([10, 20]),
        b: any = 10,
        z: any = rnd(h * (1 - a / 100) * (1 - b / 100), 2);
      return N(
        `Un article à ${h} € bénéficie d'une remise de ${a} %, puis d'une seconde remise de ${b} % sur le nouveau prix. Calculer le prix final.`,
        z,
        `${h} × ${nf(1 - a / 100)} = ${nf(h * (1 - a / 100))}<br>${nf(h * (1 - a / 100))} × ${nf(1 - b / 100)} = ${nf(z)} €`,
        { unit: '€' }
      );
    },
    () => {
      const a: any = R(4, 20) * 5,
        c: any = pick([1.5, 2, 1.8, 2.5]),
        h: any = rnd(a * c, 2);
      return MM(
        `Un magasin multiplie le coût d'achat par ${nf(c)} pour fixer son prix de vente TTC. L'article coûte ${a} €. Compléter.`,
        (f?: any) => row(`prix de vente TTC : ${f(h)} €`, `écart avec le coût d'achat : ${f(rnd(h - a, 2))} €`),
        `${a} × ${nf(c)} = ${nf(h)}<br>${nf(h)} − ${a} = ${nf(rnd(h - a, 2))}`
      );
    },
    () => {
      const [a, m]: any = pick([
          [40, 10],
          [80, 20],
          [60, 20],
          [50, 10]
        ]),
        q: any = pr(),
        g: any = Math.round((m / a) * 100),
        w: any = Math.round((m / (a + m)) * 100);
      return Q(
        `Coût d'achat : ${a} €. Prix de vente HT : ${a + m} €. Pour le taux de marge, ${q} divise la marge par ${a + m}. Que faut-il répondre ?`,
        `C'est faux : il faut diviser par le coût d'achat, ${a} €.`,
        ["C'est juste.", "C'est faux : il faut multiplier."],
        `Taux de marge = {${m}|${a}}. En divisant par le prix de vente, on obtient le taux de marque.`
      );
    }
  ]);
  NN('l_prix', {
    p: () => {
      const b: any = R(4, 20) * 50,
        t: any = pick([10, 20]),
        r: any = (b * t) / 100,
        h: any = b - r;
      return [
        `Une commande a un montant brut de ${b} €. La remise est de ${t} % et la TVA de 20 %. Calculer le net à payer.`,
        [
          s(`Remise : [[${b}]] × ${nf(t / 100)} = §`, 'Quel est le montant de la remise ?', r, `Calculer ${t} % du montant brut.`),
          s(`Net HT : [[${b}]] − [[${r}]] = §`, 'Combien reste-t-il après la remise ?', h, 'On enlève la remise.'),
          s(`TVA : [[${h}]] × 0,2 = §`, 'Quel est le montant de la TVA ?', rnd(h * 0.2, 2), 'La TVA se calcule après la remise.'),
          s(`Net à payer : [[${h}]] + [[${nf(h * 0.2)}]] = §`, 'Quel est le montant TTC ?', rnd(h * 1.2, 2), 'On ajoute la TVA.')
        ]
      ];
    },
    v: [
      'La remise se calcule avant la TVA.',
      "La marge brute est le prix de vente HT moins le coût d'achat.",
      "Le taux de marge se calcule par rapport au coût d'achat."
    ],
    f: [
      ['Le net à payer est toujours HT.', 'Le client paie le montant TTC.'],
      ["Le taux de marque se calcule par rapport au coût d'achat.", 'Il se calcule par rapport au prix de vente HT.'],
      ["Une remise de 20 % suivie d'une remise de 10 % donne une remise de 30 %.", '0,8 × 0,9 = 0,72 : la remise totale est de 28 %.']
    ],
    r: [
      ['marge brute', "prix de vente HT − coût d'achat"],
      ['net commercial', 'montant brut − réductions'],
      ['taux de marge', "{marge|coût d'achat}"],
      ['taux de marque', '{marge|prix de vente HT}']
    ],
    o: ['Calculer le montant brut', 'Enlever la remise', 'Calculer la TVA', 'Ajouter la TVA pour trouver le net à payer']
  });
  D_('l_prix', {
    l: "Du coût d'achat au prix payé par le client.",
    d: [
      'Le *montant brut* est le total {{avant les réductions}}. Le *net commercial* est le total après les réductions, encore hors taxes.',
      "Une *remise* récompense {{une grosse commande}}, un *rabais* compense un défaut, une *ristourne* dépend du total des achats de l'année.",
      "Le *coût d'achat* est ce que l'article {{a coûté au magasin}}. La *marge brute* est {{prix de vente HT − coût d'achat}}."
    ],
    r: [
      'Remise = {{montant brut × taux}}',
      'Net à payer TTC = {{net HT + TVA}}',
      "*Taux de marge* = {marge|coût d'achat} : on compare la marge {{au coût d'achat}}.",
      '*Taux de marque* = {marge|prix de vente HT} : on compare la marge {{au prix de vente}}.'
    ],
    m: ['Calculer le montant brut, puis enlever les réductions.', 'Calculer la TVA sur le net HT.', 'Ajouter la TVA pour obtenir le montant payé.'],
    ex: [
      'Montant brut : 200 €, remise 10 %, TVA 20 %. Calculer le montant TTC.',
      'Remise : 200 × 0,1 = 20 €',
      'Net HT : 200 − 20 = 180 €',
      'TVA : 180 × 0,2 = 36 €',
      'Net à payer : 180 + 36 = 216 €'
    ]
  });
  /* ---------- Intérêts simples ---------- */
  const CT: any = () => [R(2, 20) * 500, pick([1.5, 2, 2.5, 3, 4])];
  NF_('l_intsimp', '1111222333', [
    () => {
      const [c, t]: any = CT();
      return N(
        `Un capital de ${nf(c)} € est placé à ${nf(t)} % par an, à intérêts simples. Calculer les intérêts d'une année.`,
        rnd((c * t) / 100, 2),
        `${nf(c)} × ${nf(t / 100)} = ${eur((c * t) / 100)}`,
        { unit: '€' }
      );
    },
    () => {
      const [c, t]: any = CT(),
        n: any = R(2, 6);
      return N(
        `Un capital de ${nf(c)} € est placé ${n} ans à ${nf(t)} % par an, à intérêts simples. Calculer les intérêts.`,
        rnd(((c * t) / 100) * n, 2),
        `${nf(c)} × ${nf(t / 100)} × ${n} = ${eur(((c * t) / 100) * n)}`,
        { unit: '€' }
      );
    },
    () => {
      const c: any = R(4, 40) * 100,
        i: any = R(5, 60) * 2;
      return N(`Un capital de ${nf(c)} € a rapporté ${i} € d'intérêts. Calculer la valeur acquise.`, c + i, `${nf(c)} + ${i} = ${nf(c + i)} €`, { unit: '€' });
    },
    () => {
      const t: any = pick([1.2, 2.4, 3, 3.6, 4.8, 6]);
      return N(
        `Un placement est rémunéré à ${nf(t)} % par an. Quel est le taux mensuel proportionnel, en pourcentage ?`,
        rnd(t / 12, 4),
        `{${nf(t)}|12} = ${nf(t / 12)} %`,
        { unit: '%' }
      );
    },
    () => {
      const c: any = R(4, 40) * 300,
        t: any = pick([2, 3, 4]),
        m: any = pick([3, 4, 6, 9]);
      return MM(
        `Un capital de ${nf(c)} € est placé ${m} mois à ${t} % par an, à intérêts simples. Compléter.`,
        (f?: any) => row(`intérêts d'une année : ${f(rnd((c * t) / 100, 2))} €`, `intérêts de ${m} mois : ${f(rnd((((c * t) / 100) * m) / 12, 2))} €`),
        `${nf(c)} × ${nf(t / 100)} = ${nf((c * t) / 100)}<br>${nf((c * t) / 100)} × {${m}|12} = ${nf(rnd((((c * t) / 100) * m) / 12, 2))}`
      );
    },
    () => {
      const c: any = R(2, 20) * 600,
        t: any = pick([1, 2, 3]),
        k: any = R(2, 11);
      return N(
        `Un capital de ${nf(c)} € est placé ${k} quinzaines à ${t} % par an. Une année compte 24 quinzaines. Calculer les intérêts simples.`,
        rnd((((c * t) / 100) * k) / 24, 2),
        `${nf(c)} × ${nf(t / 100)} × {${k}|24} = ${eur(rnd((((c * t) / 100) * k) / 24, 2))}`,
        { unit: '€' }
      );
    },
    () => {
      const [c, t]: any = CT(),
        i: any = (c * t) / 100;
      return MM(
        `Un capital de ${nf(c)} € est placé à ${nf(t)} % par an, à intérêts simples. Compléter la valeur acquise.`,
        (f?: any) =>
          tab([
            ['année', '1', '2', '3'],
            ['valeur acquise', f(rnd(c + i, 2)), f(rnd(c + 2 * i, 2)), f(rnd(c + 3 * i, 2))]
          ]),
        `Chaque année, on ajoute ${eur(i)}.`
      );
    },
    () => {
      const [c, t]: any = CT(),
        i: any = rnd((c * t) / 100, 2),
        n: any = R(2, 8);
      return N(
        `Un capital de ${nf(c)} €, placé à ${nf(t)} % par an à intérêts simples, a rapporté ${nf(i * n)} €. Combien d'années a duré le placement ?`,
        n,
        `Une année rapporte ${nf(c)} × ${nf(t / 100)} = ${nf(i)} €.<br>{${nf(i * n)}|${nf(i)}} = ${n}`,
        { unit: 'ans' }
      );
    },
    () => {
      const [c, t]: any = CT(),
        i: any = rnd((c * t) / 100, 2);
      return N(
        `Un capital de ${nf(c)} € a rapporté ${nf(i)} € en un an. Calculer le taux annuel, en pourcentage.`,
        t,
        `{${nf(i)}|${nf(c)}} = ${nf(i / c)} = ${nf(t)} %`,
        { unit: '%' }
      );
    },
    () => {
      const c: any = R(2, 9) * 1200,
        m: any = pick([3, 4, 6]),
        t: any = pick([2, 3, 4]),
        q: any = pr();
      return Q(
        `${nf(c)} € sont placés ${m} mois à ${t} % par an. ${q} calcule ${nf(c)} × ${nf(t / 100)} × ${m}. Quelle est l'erreur ?`,
        'Le taux est annuel et la durée est en mois.',
        ['Il fallait ajouter le capital.', "Il n'y a pas d'erreur."],
        `La durée doit être en années : {${m}|12}. Les intérêts sont ${nf(c)} × ${nf(t / 100)} × {${m}|12} = ${eur(rnd((((c * t) / 100) * m) / 12, 2))}.`
      );
    }
  ]);
  NN('l_intsimp', {
    p: () => {
      const c: any = R(2, 20) * 600,
        t: any = pick([2, 3, 4]),
        m: any = pick([3, 4, 6]),
        i: any = (c * t) / 100;
      return [
        `${nf(c)} € sont placés ${m} mois à ${t} % par an, à intérêts simples. Calculer la valeur acquise.`,
        [
          s(`Intérêts d'une année : [[${nf(c)}]] × ${nf(t / 100)} = §`, 'Combien rapporte une année entière ?', rnd(i, 2), 'Capital × taux annuel'),
          s(`Durée en années : {[[${m}]]|§}`, 'Combien y a-t-il de mois dans une année ?', 12, 'Le taux est annuel : la durée doit être en années.'),
          s(`Intérêts : [[${nf(i)}]] × {${m}|12} = §`, 'Quels sont les intérêts du placement ?', rnd((i * m) / 12, 2), `Diviser par ${12 / m}.`),
          s(
            `Valeur acquise : [[${nf(c)}]] + [[${nf((i * m) / 12)}]] = §`,
            'De combien dispose-t-on à la fin ?',
            rnd(c + (i * m) / 12, 2),
            'On ajoute les intérêts au capital.'
          )
        ]
      ];
    },
    v: [
      'À intérêts simples, chaque année rapporte la même somme.',
      'La valeur acquise est le capital plus les intérêts.',
      'Le taux et la durée doivent être dans la même unité de temps.'
    ],
    f: [
      ['À intérêts simples, les intérêts augmentent chaque année.', 'Ils sont toujours calculés sur le capital de départ.'],
      ['La valeur acquise est égale aux intérêts.', 'Il faut ajouter le capital.'],
      ['Un taux de 6 % par an correspond à 6 % par mois.', '{6|12} = 0,5 : le taux mensuel proportionnel est 0,5 %.']
    ],
    r: [
      ['capital', 'somme placée au départ'],
      ['taux', 'pourcentage par an'],
      ['intérêts', 'somme gagnée'],
      ['valeur acquise', 'capital + intérêts']
    ],
    o: ['Écrire le taux sous forme décimale', 'Écrire la durée en années', 'Multiplier capital, taux et durée', 'Ajouter les intérêts au capital']
  });
  D_('l_intsimp', {
    l: 'Chaque année, on ajoute la même somme : les intérêts simples.',
    d: [
      'Le *capital* est {{la somme placée}} ou empruntée au départ.',
      'Les *intérêts* sont {{la somme gagnée}} grâce au placement. Le *taux* annuel donne leur pourcentage pour un an.',
      'Les intérêts sont *simples* quand ils sont toujours calculés {{sur le capital de départ}}.',
      'La *valeur acquise* est la somme disponible {{à la fin du placement}}.'
    ],
    r: [
      'Intérêts = {{capital × taux × durée}}, avec la durée en années.',
      'Pour une durée en mois, on multiplie par {nombre de mois|12}. Pour des quinzaines, on divise {{par 24}}.',
      'Valeur acquise = {{capital + intérêts}}',
      'Le taux mensuel proportionnel est {{le taux annuel divisé}} par 12.'
    ],
    m: ['Écrire le taux sous forme décimale.', 'Exprimer la durée en années.', 'Calculer les intérêts, puis la valeur acquise.'],
    ex: [
      '1 200 € sont placés 5 mois à 3 % par an. Calculer les intérêts.',
      'Intérêts = 1 200 × 0,03 × {5|12}',
      'Intérêts = 36 × {5|12} = 15 €',
      'Valeur acquise = 1 200 + 15 = 1 215 €'
    ]
  });
  /* ---------- Réciproque de Pythagore ---------- */
  const TP: any = [
      [3, 4, 5],
      [6, 8, 10],
      [5, 12, 13],
      [8, 15, 17],
      [9, 12, 15],
      [7, 24, 25],
      [12, 16, 20]
    ],
    faux: any = () =>
      pick([
        [4, 5, 6],
        [5, 7, 9],
        [6, 7, 10],
        [7, 8, 11],
        [4, 7, 8],
        [6, 9, 11],
        [5, 9, 10],
        [8, 9, 12]
      ]);
  const nomT: any = () =>
    pick([
      ['A', 'B', 'C'],
      ['E', 'F', 'G'],
      ['R', 'S', 'T'],
      ['M', 'N', 'P']
    ]);
  NF_('l_pythrec', '1111222333', [
    () => {
      const z: any = shuffle(pick([...TP, faux(), faux()])),
        [A, B, C_]: any = nomT(),
        m: any = Math.max(...z),
        L: any = [A + B, B + C_, A + C_];
      return Q(
        `Un triangle a pour côtés ${L.map((l?: any, i?: any) => `${l} = ${z[i]} cm`).join(', ')}. Quel est le plus long côté ?`,
        `[${L[z.indexOf(m)]}]`,
        L.filter((_?: any, i?: any) => z[i] !== m).map((l?: any) => `[${l}]`),
        `La plus grande longueur est ${m} cm. Si le triangle est rectangle, ce côté est l'hypoténuse.`
      );
    },
    () => {
      const [a, b, c]: any = alea() < 0.5 ? pick(TP) : faux();
      return MM(
        `Un triangle a pour côtés ${a} cm, ${b} cm et ${c} cm. Compléter.`,
        (f?: any) => row(`${c}^{2} = ${f(c * c)}`, `${a}^{2} + ${b}^{2} = ${f(a * a + b * b)}`),
        `${a * a} + ${b * b} = ${a * a + b * b}`
      );
    },
    () => {
      const v: any = alea() < 0.5,
        [a, b, c]: any = v ? pick(TP) : faux();
      return Q(
        `Un triangle a pour côtés ${a} cm, ${b} cm et ${c} cm. Est-il rectangle ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        `${c}^{2} = ${c * c}<br>${a}^{2} + ${b}^{2} = ${a * a + b * b}<br>Ces nombres sont ${v ? 'égaux : le triangle est rectangle' : "différents : le triangle n'est pas rectangle"}.`
      );
    },
    () => {
      const [A, B, C_]: any = nomT();
      return Q(
        `Dans le triangle ${A}${B}${C_}, ${A}${C_}^{2} = ${A}${B}^{2} + ${B}${C_}^{2}. En quel point le triangle est-il rectangle ?`,
        `en ${B}`,
        [`en ${A}`, `en ${C_}`],
        `Le plus long côté est [${A}${C_}] : l'angle droit est en face, au point ${B}.`
      );
    },
    () => {
      const [a, b, c]: any = pick(TP),
        [A, B, C_]: any = nomT();
      return Oq(`Dans le triangle ${A}${B}${C_}, ${A}${B} = ${a} cm, ${B}${C_} = ${b} cm et ${A}${C_} = ${c} cm. Remettre la démonstration dans l'ordre.`, [
        `Le plus long côté est [${A}${C_}].`,
        `${A}${C_}^{2} = ${c * c}`,
        `${A}${B}^{2} + ${B}${C_}^{2} = ${a * a} + ${b * b} = ${a * a + b * b}`,
        `Donc ${A}${C_}^{2} = ${A}${B}^{2} + ${B}${C_}^{2}.`,
        `Le triangle est rectangle en ${B}.`
      ]);
    },
    () => {
      const v: any = alea() < 0.5,
        k: any = pick([10, 20]),
        [a, b]: any = pick([
          [3, 4],
          [6, 8]
        ]),
        c: any = Math.hypot(a, b) * k + (v ? 0 : pick([-2, 3]));
      return Q(
        `Pour vérifier un angle droit, on mesure ${a * k} cm et ${b * k} cm sur les deux côtés, puis ${c} cm entre les repères. L'angle est-il droit ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        `${a * k}^{2} + ${b * k}^{2} = ${nf((a * k) ** 2 + (b * k) ** 2)}<br>${c}^{2} = ${nf(c * c)}`
      );
    },
    () => {
      const [a, b, c]: any = pick(TP);
      return Q(
        `Un triangle a pour côtés ${a} cm, ${b} cm et ${c} cm. Quel calcul faut-il comparer à ${a}^{2} + ${b}^{2} ?`,
        `${c}^{2}`,
        [`2 × ${c}`, `${a + b}^{2}`],
        'On compare la somme des carrés des deux petits côtés au carré du plus grand.'
      );
    },
    () => {
      const [a, b, c]: any = pick(TP.slice(0, 5));
      return N(
        `Un triangle a deux côtés de ${a} cm et ${b} cm. Quelle doit être la longueur du plus grand côté, en cm, pour qu'il soit rectangle ?`,
        c,
        `${a}^{2} + ${b}^{2} = ${a * a + b * b}<br>${c}^{2} = ${c * c}, donc le côté mesure ${c} cm.`,
        { unit: 'cm' }
      );
    },
    () => {
      const [a, b, c]: any = pick(TP),
        h: any = c,
        q: any = pr();
      return Q(
        `${q} calcule ${a}^{2} + ${c}^{2} et compare le résultat à ${b}^{2} pour un triangle de côtés ${a}, ${b} et ${c}. Quelle est l'erreur ?`,
        `Il fallait ajouter les carrés des deux plus petits côtés.`,
        ['Il fallait ajouter les longueurs.', "Il n'y a pas d'erreur."],
        `On compare ${a}^{2} + ${b}^{2} à ${c}^{2}.`
      );
    },
    () => {
      const [a, b, c]: any = pick(TP.slice(0, 5));
      return N(
        `Un triangle a pour côtés ${a} cm, ${b} cm et ${c} cm. Calculer son aire, en cm², après avoir vérifié qu'il est rectangle.`,
        (a * b) / 2,
        `${a}^{2} + ${b}^{2} = ${c * c} = ${c}^{2} : le triangle est rectangle.<br>Aire = {${a} × ${b}|2} = ${(a * b) / 2} cm²`,
        { unit: 'cm²' }
      );
    }
  ]);
  NN('l_pythrec', {
    p: () => {
      const v: any = alea() < 0.6,
        [a, b, c]: any = v ? pick(TP) : faux();
      return [
        `Un triangle a pour côtés ${a} cm, ${b} cm et ${c} cm. Est-il rectangle ?`,
        [
          s('Le plus long côté mesure § cm', 'Quel est le plus long côté ?', c, "S'il y a un angle droit, il est en face du plus long côté."),
          s(`[[${c}]]^{2} = §`, 'Quel est le carré du plus long côté ?', c * c, `Calculer ${c} × ${c}.`),
          s(`[[${a}]]^{2} + [[${b}]]^{2} = §`, 'Quelle est la somme des deux autres carrés ?', a * a + b * b, `${a * a} + ${b * b}`),
          s(
            `${c * c} et ${a * a + b * b} sont § : le triangle ${v ? 'est' : "n'est pas"} rectangle`,
            'Que peut-on dire de ces deux nombres ?',
            v ? ['égaux', 'différents'] : ['différents', 'égaux'],
            'Comparer les deux résultats.'
          )
        ]
      ];
    },
    v: [
      'Un triangle de côtés 3, 4 et 5 est rectangle.',
      "L'angle droit est en face du plus long côté.",
      'On calcule séparément le carré du plus long côté et la somme des deux autres carrés.'
    ],
    f: [
      ['Un triangle de côtés 4, 5 et 6 est rectangle.', '16 + 25 = 41 et 36 : ces nombres sont différents.'],
      ['Il suffit que deux côtés soient égaux pour que le triangle soit rectangle.', 'Le triangle est alors isocèle, pas forcément rectangle.'],
      ["L'angle droit est en face du plus petit côté.", 'Il est en face du plus long côté.']
    ],
    r: [
      ['théorème de Pythagore', 'calculer une longueur'],
      ['réciproque', "prouver qu'un angle est droit"],
      ['hypoténuse', 'plus long côté'],
      ['carrés différents', 'triangle non rectangle']
    ],
    o: ['Repérer le plus long côté', 'Calculer son carré', 'Calculer la somme des carrés des deux autres côtés', 'Comparer et conclure']
  });
  D_('l_pythrec', {
    l: '3^{2} + 4^{2} = 5^{2} : le triangle est rectangle.',
    d: [
      "L'*hypoténuse* est le côté {{opposé à l'angle droit}} d'un triangle rectangle. C'est le plus long côté.",
      "La *réciproque* d'une propriété est la propriété {{lue dans l'autre sens}}."
    ],
    r: [
      'Si le carré du plus long côté est égal à {{la somme des carrés}} des deux autres côtés, alors le triangle {{est rectangle}}.',
      "L'angle droit est {{en face du plus long côté}}.",
      "Si les deux résultats sont différents, le triangle {{n'est pas rectangle}}."
    ],
    m: [
      'Repérer le plus long côté et calculer son carré.',
      'Calculer séparément la somme des carrés des deux autres côtés.',
      'Comparer les deux résultats et conclure.'
    ],
    ex: [
      'ABC : AB = 6 cm, BC = 8 cm, AC = 10 cm. Le triangle ABC est-il rectangle ?',
      'Le plus long côté est [AC] : AC^{2} = 10^{2} = 100',
      'AB^{2} + BC^{2} = 6^{2} + 8^{2} = 36 + 64 = 100',
      'AC^{2} = AB^{2} + BC^{2}, donc le triangle est rectangle en B.'
    ]
  });
  /* ---------- Lire un programme Python ---------- */
  const py: any = (...l: any[]) => `<pre class="py">${l.map((z?: any) => z.replace(/ /g, '&nbsp;')).join('<br>')}</pre>`;
  NF_('l_python', '1111222333', [
    () => {
      const a: any = R(2, 9),
        b: any = R(2, 9);
      return N(`Qu'affiche ce programme ?${py(`a = ${a}`, `b = a + ${b}`, 'print(b)')}`, a + b, `a vaut ${a}, puis b vaut ${a} + ${b} = ${a + b}.`);
    },
    () => {
      const a: any = R(2, 9),
        m: any = R(2, 6),
        b: any = R(1, 9);
      return N(
        `Qu'affiche ce programme ?${py(`x = ${a}`, `y = ${m} * x - ${b}`, 'print(y)')}`,
        m * a - b,
        `En Python, * est la multiplication : ${m} × ${a} − ${b} = ${m * a - b}`
      );
    },
    () => {
      const a: any = R(2, 9),
        k: any = R(1, 5),
        m: any = R(2, 4);
      return N(
        `Qu'affiche ce programme ?${py(`n = ${a}`, `n = n + ${k}`, `n = n * ${m}`, 'print(n)')}`,
        (a + k) * m,
        `n vaut ${a}, puis ${a + k}, puis ${(a + k) * m}.`
      );
    },
    () => {
      const [q, g, w]: any = pick([
        ['répéter des instructions', 'for', ['if', 'print', 'def']],
        ['choisir selon une condition', 'if', ['for', 'print', 'input']],
        ['afficher un résultat', 'print', ['for', 'if', 'def']],
        ['créer une fonction', 'def', ['for', 'if', 'print']]
      ]);
      return Q(`Quel mot de Python sert à ${q} ?`, g, w, `Le mot ${g} sert à ${q}.`);
    },
    () => {
      const n: any = R(3, 6),
        a: any = R(2, 9),
        k: any = R(2, 6);
      return N(
        `Qu'affiche ce programme ?${py(`s = ${a}`, `for i in range(${n}):`, `    s = s + ${k}`, 'print(s)')}`,
        a + n * k,
        `La boucle s'exécute ${n} fois. On ajoute ${n} fois ${k} : ${a} + ${n} × ${k} = ${a + n * k}`
      );
    },
    () => {
      const s0: any = R(10, 20),
        v: any = R(5, 25),
        ok: any = v >= s0;
      return Q(
        `Qu'affiche ce programme ?${py(`x = ${v}`, `if x >= ${s0}:`, '    print("reçu")', 'else:', '    print("refusé")')}`,
        ok ? 'reçu' : 'refusé',
        [ok ? 'refusé' : 'reçu', 'rien'],
        `${v} ${ok ? '≥' : '&lt;'} ${s0} : la condition est ${ok ? 'vraie' : 'fausse'}.`
      );
    },
    () => {
      const a: any = R(2, 6),
        b: any = R(1, 9),
        x: any = R(2, 9);
      return N(`Quel résultat donne f(${x}) ?${py('def f(x):', `    return ${a} * x + ${b}`)}`, a * x + b, `${a} × ${x} + ${b} = ${a * x + b}`);
    },
    () => {
      const L: any = PTSn(5, () => R(3, 19)),
        i: any = R(0, 4);
      return N(
        `Quel est le résultat de L[${i}] ?${py(`L = [${L.join(', ')}]`)}`,
        L[i],
        `En Python, les rangs d'une liste commencent à 0 : L[${i}] est le ${i + 1}<sup>${i ? 'e' : 'er'}</sup> nombre de la liste.`
      );
    },
    () => {
      const c: any = R(3, 9) * 100,
        t: any = R(1, 3) * 10,
        n: any = R(3, 5);
      return MM(
        `Suivre la valeur de c après chaque tour de boucle.${py(`c = ${c}`, `for i in range(${n - 1}):`, `    c = c + ${t}`)}`,
        (f?: any) =>
          tab([
            ['tour', ...PTSn(n - 1, (k?: any) => k + 1)],
            ['c', ...PTSn(n - 1, (k?: any) => f(c + (k + 1) * t))]
          ]),
        `On ajoute ${t} à chaque tour.`
      );
    },
    () => {
      const k: any = R(3, 9),
        a: any = R(2, 5),
        q: any = pr();
      return Q(
        `Ce programme doit afficher la somme 1 + 2 + … + ${k}.${py('s = 0', `for i in range(1, ${k}):`, '    s = s + i', 'print(s)')}Pourquoi le résultat est-il faux ?`,
        `range(1, ${k}) s'arrête à ${k - 1}.`,
        ['s ne doit pas commencer à 0.', 'Il manque une multiplication.'],
        `La borne de fin n'est pas prise. Il faut écrire range(1, ${k + 1}).`
      );
    }
  ]);
  NN('l_python', {
    p: () => {
      const a: any = R(5, 20),
        k: any = R(2, 5),
        n: any = R(3, 5);
      return [
        `Qu'affiche ce programme ?${py(`s = ${a}`, `for i in range(${n}):`, `    s = s + ${k}`, 'print(s)')}`,
        [
          s('Au départ, s = §', 'Quelle est la première valeur de s ?', a, 'Lire la première ligne.'),
          s("La boucle s'exécute § fois", 'Combien de tours y a-t-il ?', n, 'Lire le nombre écrit dans range.'),
          s(
            `Après le 1<sup>er</sup> tour, s = [[${a}]] + [[${k}]] = §`,
            'Quelle est la nouvelle valeur ?',
            a + k,
            'La ligne décalée est exécutée à chaque tour.'
          ),
          s(`À la fin, s = [[${a}]] + ${n} × [[${k}]] = §`, "Qu'affiche le programme ?", a + n * k, `On ajoute ${n} fois le même nombre.`)
        ]
      ];
    },
    v: ['En Python, le signe * est la multiplication.', 'Les lignes décalées sous « for » sont répétées.', 'range(5) fait 5 tours de boucle.'],
    f: [
      ["L'instruction n = n + 1 est une équation sans solution.", "C'est une affectation : n prend une nouvelle valeur."],
      ['range(5) prend les valeurs 1, 2, 3, 4 et 5.', 'range(5) prend les valeurs 0, 1, 2, 3 et 4.'],
      ['L[1] est le premier nombre de la liste L.', 'Le premier nombre est L[0].']
    ],
    r: [
      ['for', 'répéter'],
      ['if', 'tester une condition'],
      ['def', 'définir une fonction'],
      ['print', 'afficher']
    ],
    o: ['Lire les valeurs de départ', 'Compter le nombre de tours de la boucle', 'Suivre les valeurs tour après tour', 'Lire ce qui est affiché']
  });
  D_('l_python', {
    l: 'Une boucle répète les lignes décalées.',
    d: [
      "Un *programme* est une suite d'instructions exécutées {{les unes après les autres}}.",
      "Une *variable* est un nom qui contient {{une valeur}}. Écrire a = 5, c'est donner la valeur 5 à a : c'est une *affectation*.",
      'Une *boucle* répète {{plusieurs fois}} les mêmes instructions.',
      'Une *condition* est une phrase {{vraie ou fausse}} qui permet de choisir.'
    ],
    r: [
      'range(5) fait {{cinq tours}} : i prend les valeurs 0, 1, 2, 3 et 4.',
      'Les lignes {{décalées vers la droite}} appartiennent à la boucle, à la condition ou à la fonction.',
      'Dans une liste L, le premier élément est {{L[0]}}.',
      'En Python, on écrit &#42; pour multiplier et {{&#42;&#42; pour une puissance}}.'
    ],
    m: [
      'Écrire la valeur de départ de chaque variable.',
      'Suivre le programme ligne par ligne, en notant les nouvelles valeurs.',
      'Lire la valeur affichée par print.'
    ],
    ex: [
      's = 10, puis une boucle de 3 tours : s = s + 4. Quelle est la valeur finale de s ?',
      'Tour 1 : s = 10 + 4 = 14',
      'Tour 2 : s = 14 + 4 = 18',
      'Tour 3 : s = 18 + 4 = 22',
      'Le programme affiche 22.'
    ]
  });
  /* ---------- problèmes ---------- */
  ex('x_controle', 'Contrôler une production', '⚙️', ['seconde'], () => {
    const m: any = 20 * R(2, 5),
      a: any = [m - 2, m - 1, m, m, m + 1, m + 1, m + 2, m + 3],
      b: any = [m - 7, m - 4, m - 2, m, m + 2, m + 4, m + 5, m + 6];
    return {
      intro: cz(
        `Deux machines découpent des barres de ${m} mm. On mesure huit barres de chaque machine.<br>Machine A : ${a.join(' ; ')}<br>Machine B : ${b.join(' ; ')}`
      ),
      parts: [
        H(
          Mq(
            "Calculer l'étendue de chaque série.",
            (f?: any) => row(`A : ${f(a[7] - a[0])} mm`, `B : ${f(b[7] - b[0])} mm`),
            `${a[7]} − ${a[0]} = ${a[7] - a[0]}<br>${b[7]} − ${b[0]} = ${b[7] - b[0]}`
          ),
          'Plus grande valeur moins plus petite valeur.'
        ),
        H(
          Mq(
            'Déterminer les quartiles de la machine A.',
            (f?: any) => row(`Q<sub>1</sub> = ${f(a[1])}`, `Q<sub>3</sub> = ${f(a[5])}`),
            'Q<sub>1</sub> est la 2^{e} valeur, Q<sub>3</sub> la 6^{e}.'
          ),
          'Un quart de 8 valeurs donne le rang du premier quartile.'
        ),
        H(
          Mq(
            'Déterminer les quartiles de la machine B.',
            (f?: any) => row(`Q<sub>1</sub> = ${f(b[1])}`, `Q<sub>3</sub> = ${f(b[5])}`),
            'Q<sub>1</sub> est la 2^{e} valeur, Q<sub>3</sub> la 6^{e}.'
          ),
          'Prendre les mêmes rangs que pour la machine A.'
        ),
        H(
          Mq(
            'Calculer les écarts interquartiles.',
            (f?: any) => row(`A : ${f(a[5] - a[1])} mm`, `B : ${f(b[5] - b[1])} mm`),
            `${a[5]} − ${a[1]} = ${a[5] - a[1]}<br>${b[5]} − ${b[1]} = ${b[5] - b[1]}`
          ),
          'Q<sub>3</sub> − Q<sub>1</sub>'
        ),
        H(
          Qq(
            'Quelle machine est la plus régulière ?',
            'la machine A',
            ['la machine B', 'Elles sont aussi régulières.'],
            'Son étendue et son écart interquartile sont les plus petits.'
          ),
          'Comparer les indicateurs de dispersion.'
        )
      ]
    };
  });
  ex('x_attente', "Étudier un temps d'attente", '⏱️', ['seconde'], () => {
    const E: any = pick([
        [4, 8, 6, 2],
        [2, 6, 8, 4],
        [6, 8, 4, 2]
      ]),
      k: any = E.indexOf(8),
      S_: any = som(E.map((e?: any, i?: any) => e * (5 * i + 2.5)));
    return {
      intro:
        cz("Un magasin note le temps d'attente de 20 clients, en minutes.") +
        tab([
          ['temps', '[0 ; 5[', '[5 ; 10[', '[10 ; 15[', '[15 ; 20['],
          ['effectif', ...E]
        ]),
      parts: [
        H(
          Qq(
            'Quelle est la classe modale ?',
            `[${5 * k} ; ${5 * k + 5}[`,
            [0, 1, 2, 3].filter((i?: any) => i !== k).map((i?: any) => `[${5 * i} ; ${5 * i + 5}[`),
            "C'est la classe d'effectif 8."
          ),
          'Chercher le plus grand effectif.'
        ),
        H(
          Nq('Combien de clients attendent moins de 10 minutes ?', E[0] + E[1], `${E[0]} + ${E[1]} = ${E[0] + E[1]}`, { unit: 'clients' }),
          'Ajouter les effectifs des deux premières classes.'
        ),
        H(
          Nq(
            'Quel pourcentage des clients cela représente-t-il ?',
            (E[0] + E[1]) * 5,
            `{${E[0] + E[1]}|20} = ${nf((E[0] + E[1]) / 20)} = ${(E[0] + E[1]) * 5} %`,
            { unit: '%' }
          ),
          "Diviser par l'effectif total."
        ),
        H(
          Nq(
            "Estimer le temps d'attente moyen, en minutes, avec le centre des classes.",
            rnd(S_ / 20, 3),
            `${E.map((e?: any, i?: any) => `${e} × ${nf(5 * i + 2.5)}`).join(' + ')} = ${nf(S_)}<br>{${nf(S_)}|20} = ${nf(S_ / 20)}`,
            { unit: 'min' }
          ),
          'Les centres sont 2,5 ; 7,5 ; 12,5 et 17,5.'
        )
      ]
    };
  });
  ex('x_kermesse', 'Vérifier un jeu de kermesse', '🎡', ['seconde', 'troisieme'], () => {
    const g: any = R(1, 3),
      n: any = 10,
      a: any = R(1, 6),
      N_: any = 2000,
      k: any = (N_ * g) / 10 + pick([-1, 1]) * R(3, 14);
    return {
      intro: cz(`Une roue est partagée en 10 secteurs identiques, dont ${g} gagnant${g > 1 ? 's' : ''}.`),
      parts: [
        H(
          Nq('Quelle est la probabilité de gagner, sous forme décimale ?', g / 10, `{${g}|10} = ${nf(g / 10)}`),
          'Nombre de secteurs gagnants divisé par nombre total de secteurs.'
        ),
        H(
          Nq(`Un joueur fait 20 parties et gagne ${a} fois. Calculer la fréquence de gain.`, a / 20, `{${a}|20} = ${nf(a / 20)}`),
          'Nombre de gains divisé par nombre de parties.'
        ),
        H(
          Qq(
            'Cette fréquence est-elle toujours égale à la probabilité ?',
            "Non, elle fluctue d'un échantillon à l'autre.",
            ['Oui, toujours.', "Oui, si la roue n'est pas truquée."],
            "Avec 20 parties seulement, l'écart peut être important."
          ),
          'Penser au hasard sur un petit nombre de parties.'
        ),
        H(
          Nq(`Une simulation de ${nf(N_)} parties donne ${nf(k)} gains. Calculer la fréquence.`, k / N_, `{${nf(k)}|${nf(N_)}} = ${nf(k / N_)}`),
          'Même calcul, avec un grand échantillon.'
        ),
        H(
          Qq(
            'Que montre cette simulation ?',
            'La fréquence se rapproche de la probabilité.',
            ['La roue est truquée.', "La fréquence s'éloigne de la probabilité."],
            `${nf(k / N_)} est proche de ${nf(g / 10)}.`
          ),
          'Comparer la fréquence à la probabilité.'
        )
      ]
    };
  });
  ex('x_boutique', 'Établir une facture', '🧾', ['seconde'], () => {
    const a: any = R(5, 12) * 4,
      n: any = R(5, 12),
      m: any = pick([25, 50]),
      v: any = a * (1 + m / 100),
      B: any = v * n,
      r: any = B * 0.1,
      h: any = B - r;
    return {
      intro: cz(
        `Une boutique achète des casques ${a} € l'unité. Elle les revend avec un taux de marge de ${m} %. Un club commande ${n} casques et obtient une remise de 10 %. La TVA est de 20 %.`
      ),
      parts: [
        H(
          Nq('Calculer la marge sur un casque.', (a * m) / 100, `${a} × ${nf(m / 100)} = ${nf((a * m) / 100)} €`, { unit: '€' }),
          "Le taux de marge s'applique au coût d'achat."
        ),
        H(Nq("Calculer le prix de vente HT d'un casque.", v, `${a} + ${nf((a * m) / 100)} = ${nf(v)} €`, { unit: '€' }), "Coût d'achat plus marge."),
        H(Nq(`Calculer le montant brut de la commande.`, B, `${nf(v)} × ${n} = ${nf(B)} €`, { unit: '€' }), 'Prix unitaire multiplié par la quantité.'),
        H(
          Mq(
            'Compléter la facture.',
            (f?: any) => row(`remise : ${f(rnd(r, 2))} €`, `net HT : ${f(rnd(h, 2))} €`),
            `${nf(B)} × 0,1 = ${nf(r)}<br>${nf(B)} − ${nf(r)} = ${nf(rnd(h, 2))}`
          ),
          'La remise se calcule sur le montant brut.'
        ),
        H(
          Nq('Calculer le net à payer TTC. Arrondir au centime.', rnd(h * 1.2, 2), `${nf(rnd(h, 2))} × 1,2 = ${nf(h * 1.2, 2)} €`, { unit: '€', round: 2 }),
          'Ajouter 20 %, donc multiplier par 1,2.'
        )
      ]
    };
  });
  ex('x_livret', 'Placer son argent', '🏦', ['seconde', 'premiere'], () => {
    const c: any = R(4, 20) * 300,
      t: any = pick([2, 3, 4]),
      i: any = (c * t) / 100;
    return {
      intro: cz(`Une personne place ${nf(c)} € sur un compte rémunéré à ${t} % par an, à intérêts simples.`),
      parts: [
        H(Nq("Calculer les intérêts d'une année.", i, `${nf(c)} × ${nf(t / 100)} = ${nf(i)} €`, { unit: '€' }), 'Capital × taux'),
        H(
          Nq('Calculer les intérêts pour 4 mois.', rnd(i / 3, 2), `${nf(i)} × {4|12} = ${nf(rnd(i / 3, 2))} €`, { unit: '€' }),
          "4 mois représentent un tiers d'une année."
        ),
        H(
          Mq(
            'Compléter la valeur acquise.',
            (f?: any) =>
              tab([
                ['année', '1', '2', '3'],
                ['valeur', f(c + i), f(c + 2 * i), f(c + 3 * i)]
              ]),
            `On ajoute ${nf(i)} € chaque année.`
          ),
          'Les intérêts sont les mêmes chaque année.'
        ),
        H(
          Nq(`Au bout de combien d'années les intérêts atteignent-ils ${nf(6 * i)} € ?`, 6, `{${nf(6 * i)}|${nf(i)}} = 6`, { unit: 'ans' }),
          "Diviser par les intérêts d'une année."
        )
      ]
    };
  });
  ex('x_equerre', 'Vérifier un angle droit', '📐', ['seconde', 'troisieme', 'quatrieme'], () => {
    const k: any = pick([20, 30, 40]),
      a: any = 3 * k,
      b: any = 4 * k,
      c: any = 5 * k,
      d: any = R(2, 5);
    return {
      intro: cz(
        `Pour construire une étagère, on veut un angle droit entre le mur et le sol. On place un repère A sur le mur à ${a} cm du coin O, et un repère B sur le sol à ${b} cm du coin O.`
      ),
      parts: [
        H(
          Mq(
            'Calculer les carrés.',
            (f?: any) => row(`OA^{2} = ${f(a * a)}`, `OB^{2} = ${f(b * b)}`),
            `${a} × ${a} = ${nf(a * a)}<br>${b} × ${b} = ${nf(b * b)}`
          ),
          'Multiplier chaque longueur par elle-même.'
        ),
        H(
          Nq("Quelle distance AB, en cm, doit-on trouver si l'angle est droit ?", c, `AB^{2} = ${nf(a * a)} + ${nf(b * b)} = ${nf(c * c)}<br>AB = ${c}`, {
            unit: 'cm'
          }),
          'Appliquer le théorème de Pythagore.'
        ),
        H(
          Qq(
            `On mesure AB = ${c + d} cm. Que peut-on conclure ?`,
            "L'angle n'est pas droit.",
            ["L'angle est droit.", 'On ne peut rien conclure.'],
            `${c + d}^{2} = ${nf((c + d) ** 2)}, qui est différent de ${nf(c * c)}.`
          ),
          'Comparer les carrés.'
        ),
        H(
          Qq(
            "Comment est l'angle ?",
            'un peu trop ouvert',
            ['un peu trop fermé', 'exactement droit'],
            "La distance AB est trop grande : le sol et le mur s'écartent trop."
          ),
          "Imaginer que B s'éloigne de A."
        )
      ]
    };
  });
  ex('x_epargne_py', 'Suivre une épargne avec Python', '🐍', ['seconde', 'premiere'], () => {
    const c: any = R(2, 9) * 100,
      k: any = R(2, 6) * 10,
      n: any = R(5, 11);
    return {
      intro: cz(`Une personne possède ${c} € et ajoute ${k} € chaque mois.${py(`s = ${c}`, `for i in range(${n}):`, `    s = s + ${k}`, 'print(s)')}`),
      parts: [
        H(
          Qq(
            'Que contient la variable s ?',
            'la somme épargnée',
            ['le numéro du mois', 'la somme ajoutée chaque mois'],
            'Elle commence à la somme de départ et augmente chaque mois.'
          ),
          'Lire la première ligne.'
        ),
        H(Nq('Combien de mois le programme simule-t-il ?', n, `range(${n}) fait ${n} tours.`), 'Lire le nombre écrit dans range.'),
        H(Nq('Quelle est la valeur de s après un tour ?', c + k, `${c} + ${k} = ${c + k}`), 'Exécuter une fois la ligne décalée.'),
        H(Nq('Quel nombre est affiché ?', c + n * k, `${c} + ${n} × ${k} = ${c + n * k}`), 'Ajouter autant de fois la somme mensuelle.'),
        H(Nq('Quel nombre faut-il écrire dans range pour simuler 2 ans ?', 24, 'Deux ans comptent 24 mois.'), 'Un tour correspond à un mois.')
      ]
    };
  });
  Object.assign(PB, {
    l_classes: 'x_attente',
    l_quart: 'x_controle',
    l_ecart: 'x_controle',
    l_fluct: 'x_kermesse',
    l_prix: 'x_boutique',
    l_intsimp: 'x_livret',
    l_pythrec: 'x_equerre',
    l_python: 'x_epargne_py'
  });
  Object.entries({ x_controle: 2, x_attente: 1, x_kermesse: 1, x_boutique: 2, x_livret: 1, x_equerre: 2, x_epargne_py: 1 }).forEach(([k, v]: any) => {
    EX[k].dif = v;
  });
})();
