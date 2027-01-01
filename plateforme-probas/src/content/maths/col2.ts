/* Contenu migré depuis Maths en série (src/col2.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { cz } from './texte';
import { Nq, Qq, Vq, Mq, s_, NN, PTSn, Cq } from './lyc0';
import { rnd, pick, R, nf, FR, eur, shuffle, V } from './content';
import { ex, EX, H } from './exos';
import { NF_ } from './nouveau';
import { row, ln, INK, svg, some } from './figures';
import { pr, F } from './brevet';
import { D_ } from './cours';
import { poly_, CL, K, tt, rc } from './film';
import { PB } from './problemes';
/* ===== V11 : notions de 5e ===== */
export const C5: any = {}; // dessins partagés avec les schémas
(() => {
  const VAR: any = (t?: any) => cz('_' + t);
  const N: any = Nq,
    Q: any = Qq,
    W: any = Vq,
    MM: any = Mq,
    s: any = s_,
    z2: any = (v?: any) => rnd(v, 2),
    z3: any = (v?: any) => rnd(v, 4);
  const pbk: any = (id?: any, t?: any, ic?: any, c?: any, f?: any, d?: any) => {
    ex(id, t, ic, c, f);
    EX[id].dif = d;
  };
  /* ---------- Diviser par un nombre décimal ---------- */
  const DV: any = () => {
    const k: any = pick([1, 1, 2]),
      d: any = k === 1 ? rnd(R(2, 25) / 10, 1) : rnd(R(2, 25) / 100, 2),
      q: any = R(2, 12);
    return Number.isInteger(d) || rnd(d * 10 ** (k - 1), 4) % 1 === 0 ? DV() : [z3(d * q), d, q, 10 ** k];
  };
  NF_('c_divdec', '1111222333', [
    () => {
      const [a, d, q, k]: any = DV();
      return N(
        `Par quel nombre faut-il multiplier ${nf(d)} pour obtenir un nombre entier ? Donner le plus petit : 10, 100 ou 1 000.`,
        k,
        `${nf(d)} × ${k} = ${nf(z3(d * k))}`
      );
    },
    () => {
      const [a, d, q, k]: any = DV();
      return MM(
        `Compléter pour obtenir un dénominateur entier.`,
        (f?: any) => row(`${FR(nf(a), nf(d))} = ${FR(f(z3(a * k)), f(z3(d * k)))}`),
        `On multiplie le numérateur et le dénominateur par ${k}.`
      );
    },
    () => {
      const [a, d, q, k]: any = DV();
      return Q(
        `Quel quotient est égal à {${nf(a)}|${nf(d)}} ?`,
        `{${nf(z3(a * k))}|${nf(z3(d * k))}}`,
        [`{${nf(a)}|${nf(z3(d * k))}}`, `{${nf(z3(a * k))}|${nf(d)}}`],
        `Il faut multiplier les deux nombres par ${k}.`
      );
    },
    () => {
      const [a, d, q, k]: any = DV();
      return N(`Calculer {${nf(a)}|${nf(d)}}.`, q, `{${nf(a)}|${nf(d)}} = {${nf(z3(a * k))}|${nf(z3(d * k))}} = ${q}`);
    },
    () => {
      const a: any = R(2, 30),
        d: any = pick([0.1, 0.5, 0.2, 0.25]);
      return N(`Calculer {${a}|${nf(d)}}.`, z2(a / d), `{${a}|${nf(d)}} = {${nf(a * 100)}|${nf(d * 100)}} = ${nf(z2(a / d))}`);
    },
    () => {
      const a: any = R(5, 40),
        v: any = alea() < 0.5,
        d: any = v ? pick([0.2, 0.5, 0.8]) : pick([1.2, 1.5, 2.5]);
      return Q(
        `Le quotient de ${a} par ${nf(d)} est-il plus grand ou plus petit que ${a} ?`,
        v ? 'plus grand' : 'plus petit',
        [v ? 'plus petit' : 'plus grand', 'égal'],
        v ? `On divise par un nombre plus petit que 1.` : 'On divise par un nombre plus grand que 1.'
      );
    },
    () => {
      const d: any = pick([0.25, 0.5, 0.75, 0.2, 1.5]),
        q: any = R(6, 24);
      return N(
        `On remplit des bouteilles de ${nf(d)} L avec ${nf(z2(d * q))} L d'huile. Combien de bouteilles remplit-on ?`,
        q,
        `{${nf(z2(d * q))}|${nf(d)}} = {${nf(z2(d * q * 100))}|${nf(d * 100)}} = ${q}`
      );
    },
    () => {
      const p: any = R(3, 18),
        m: any = pick([0.5, 0.4, 0.8, 1.5, 1.2, 2.5]);
      return N(`${nf(m)} kg de cerises coûtent ${eur(z2(p * m))}. Quel est le prix d'un kilogramme ?`, p, `{${nf(z2(p * m))}|${nf(m)}} = ${p} €`, {
        unit: '€'
      });
    },
    () => {
      const l: any = pick([0.4, 0.6, 0.8, 1.2]),
        n: any = R(5, 12),
        r: any = rnd(l * pick([0.25, 0.5, 0.75]), 2),
        L: any = z2(l * n + r);
      return MM(
        `On coupe des morceaux de ${nf(l)} m dans une corde de ${nf(L)} m. Compléter.`,
        (f?: any) => row(`nombre de morceaux entiers : ${f(n)}`, `longueur qui reste : ${f(r)} m`),
        `${n} × ${nf(l)} = ${nf(z2(l * n))} m<br>${nf(L)} − ${nf(z2(l * n))} = ${nf(r)} m`
      );
    },
    () => {
      const [a, d, q, k]: any = DV(),
        p: any = pr();
      return Q(
        `${p} écrit {${nf(a)}|${nf(d)}} = {${nf(a)}|${nf(z3(d * k))}}. Quelle est l'erreur ?`,
        `Le numérateur doit aussi être multiplié par ${k}.`,
        ['Il fallait diviser le numérateur.', "Il n'y a pas d'erreur."],
        `{${nf(a)}|${nf(d)}} = {${nf(z3(a * k))}|${nf(z3(d * k))}}`
      );
    }
  ]);
  NN('c_divdec', {
    p: () => {
      const [a, d, q, k]: any = DV();
      return [
        `Calculer {${nf(a)}|${nf(d)}}.`,
        [
          s(`[[${nf(d)}]] × § donne un nombre entier`, 'Par quel nombre faut-il multiplier : 10 ou 100 ?', k, 'Compter les chiffres après la virgule.'),
          s(`[[${nf(d)}]] × [[${k}]] = §`, 'Quel est le nouveau dénominateur ?', z3(d * k), "C'est un nombre entier."),
          s(`[[${nf(a)}]] × [[${k}]] = §`, 'Quel est le nouveau numérateur ?', z3(a * k), 'Multiplier par le même nombre.'),
          s(`{[[${nf(z3(a * k))}]]|[[${nf(z3(d * k))}]]} = §`, 'Quel est le résultat ?', q, 'Combien de fois le dénominateur dans le numérateur ?')
        ]
      ];
    },
    v: [
      '{6|0,5} = {60|5}',
      'Diviser par 0,5 donne un résultat plus grand que le nombre de départ.',
      'Un quotient ne change pas si on multiplie les deux nombres par 10.'
    ],
    f: [
      ['{8|0,4} = {8|4}', '{8|0,4} = {80|4}'],
      ['Une division donne toujours un nombre plus petit.', '{6|0,5} = 12'],
      ['On ne peut pas diviser par un nombre à virgule.', "On transforme d'abord le quotient."]
    ],
    r: [
      ['{3|0,5}', '{30|5}'],
      ['{3|0,05}', '{300|5}'],
      ['{0,3|0,5}', '{3|5}'],
      ['{30|0,5}', '{300|5}']
    ],
    o: ['Repérer le nombre décimal au dénominateur', 'Choisir 10, 100 ou 1 000', 'Multiplier les deux nombres', 'Effectuer la division']
  });
  D_('c_divdec', {
    l: 'On multiplie les deux nombres par 10 : le quotient ne change pas.',
    d: ['Le *quotient* de a par b est le nombre qui, multiplié par b, {{donne a}}. On le note {a|b}, avec b différent de 0.'],
    r: [
      'Un quotient ne change pas quand on multiplie le numérateur et le dénominateur {{par un même nombre}} différent de 0.',
      'Pour diviser par un nombre décimal, on se ramène {{à un dénominateur entier}}.',
      'Diviser par un nombre plus petit que 1 donne un résultat {{plus grand que le nombre}} de départ.'
    ],
    m: ['Écrire le quotient sous forme de fraction.', 'Multiplier les deux nombres par 10, 100 ou 1 000.', 'Effectuer la division.'],
    ex: ['Calculer {7,2|0,6}.', '{7,2|0,6} = {72|6}', '{72|6} = 12', 'Vérification : 12 × 0,6 = 7,2']
  });
  /* ---------- Équations x + b = c et a x = c ---------- */
  const LT: any = () => pick(['x', 'y', 't', 'n']);
  NF_(
    'c_eq5',
    '1111222333',
    [
      () => {
        const x: any = R(2, 30),
          b: any = R(3, 25),
          l: any = LT();
        return N(`Résoudre l'équation _${l} + ${b} = ${x + b}.`, x, `On soustrait ${b} aux deux membres : _${l} = ${x + b} − ${b} = ${x}`);
      },
      () => {
        const x: any = R(2, 12),
          a: any = R(2, 9),
          l: any = LT();
        return N(`Résoudre l'équation ${a}_${l} = ${a * x}.`, x, `On divise les deux membres par ${a} : _${l} = {${a * x}|${a}} = ${x}`);
      },
      () => {
        const x: any = R(3, 12),
          b: any = R(2, 15),
          v: any = alea() < 0.5,
          c: any = v ? x + b : x + b + R(1, 5);
        return W(`${x} est une solution de l'équation _x + ${b} = ${c}.`, v, `On remplace _x par ${x} : ${x} + ${b} = ${x + b}.`);
      },
      () => {
        const x: any = R(8, 40),
          b: any = R(2, 20),
          l: any = LT();
        return N(`Résoudre l'équation _${l} − ${b} = ${x}.`, x + b, `On ajoute ${b} aux deux membres : _${l} = ${x} + ${b} = ${x + b}`);
      },
      () => {
        const b: any = R(2, 9),
          c: any = R(11, 30),
          t: any = R(0, 2),
          eqs: any = [
            [`_x + ${b} = ${c}`, `soustraire ${b}`],
            [`${b}_x = ${b * c}`, `diviser par ${b}`],
            [`_x − ${b} = ${c}`, `ajouter ${b}`]
          ];
        return Q(
          `Quelle opération faut-il faire aux deux membres de ${eqs[t][0]} pour trouver _x ?`,
          eqs[t][1],
          eqs.filter((_?: any, i?: any) => i !== t).map((e?: any) => e[1]),
          "On utilise l'opération inverse."
        );
      },
      () => {
        const x: any = R(2, 15),
          b: any = x + R(2, 15);
        return N(`Résoudre l'équation _x + ${b} = ${b - x}.`, -x, `_x = ${b - x} − ${b} = −${x}`);
      },
      () => {
        const x: any = R(2, 9),
          a: any = pick([2, 4, 5]),
          k: any = x * 2 + 1;
        return N(`Résoudre l'équation ${a}_x = ${k}. Donner l'écriture décimale.`, z3(k / a), `_x = {${k}|${a}} = ${nf(z3(k / a))}`);
      },
      () => {
        const x: any = R(4, 25),
          n: any = R(3, 8),
          o: any = pick([
            ['cahiers', 'cahier'],
            ['places', 'place'],
            ['stylos', 'stylo']
          ]),
          p: any = x / 2;
        return Q(
          `${n} ${o[0]} identiques coûtent ${eur(n * p)}. On note _x le prix d'un ${o[1] === 'place' ? '' : ''}${o[1]}, en euros. Quelle équation correspond ?`.replace(
            "d'un place",
            "d'une place"
          ),
          `${n}_x = ${nf(n * p)}`,
          [`_x + ${n} = ${nf(n * p)}`, `${nf(n * p)}_x = ${n}`],
          `${n} fois le prix donne le total.`
        );
      },
      () => {
        const x: any = R(12, 60),
          b: any = R(5, 30);
        return MM(
          `Après avoir dépensé ${b} €, il reste ${x} €. On note _x la somme de départ. Compléter l'équation, puis la résoudre.`,
          (f?: any) => row(`${VAR('x')} − ${f(b)} = ${f(x)}`, `${VAR('x')} = ${f(x + b)}`),
          `_x = ${x} + ${b} = ${x + b}`
        );
      },
      () => {
        const a: any = R(3, 6),
          c: any = R(4, 12);
        return MM(
          `Un polygone a ${a} côtés de même longueur et un périmètre de ${a * c} cm. On note _x la longueur d'un côté. Compléter.`,
          (f?: any) => row(`équation : ${f(a)} ${VAR('x')} = ${f(a * c)}`, `${VAR('x')} = ${f(c)} cm`),
          `_x = {${a * c}|${a}} = ${c}`
        );
      },
      () => {
        const a: any = R(3, 9),
          x: any = R(4, 12),
          p: any = pr();
        return Q(
          `Pour résoudre ${a}_x = ${a * x}, ${p} écrit _x = ${a * x} − ${a}. Quelle est l'erreur ?`,
          `Il faut diviser par ${a}, car ${a}_x est un produit.`,
          [`Il faut ajouter ${a}.`, "Il n'y a pas d'erreur."],
          `_x = {${a * x}|${a}} = ${x}`
        );
      }
    ].filter((_?: any, i?: any) => i !== 8)
  );
  NN('c_eq5', {
    p: () => {
      const x: any = R(3, 20),
        b: any = R(4, 15);
      return [
        `Résoudre l'équation _x + ${b} = ${x + b}.`,
        [
          s(`L'opération est « + [[${b}]] »`, "Quelle est l'opération inverse ?", [`soustraire ${b}`, `diviser par ${b}`], "L'inverse de l'addition"),
          s(`_x = [[${x + b}]] − §`, 'Que faut-il soustraire au second membre ?', b, 'On fait la même opération des deux côtés.'),
          s('_x = §', 'Quelle est la valeur de _x ?', x, 'Effectuer la soustraction.'),
          s(`Vérification : [[${x}]] + ${b} = §`, 'Que trouve-t-on en remplaçant _x ?', x + b, 'On doit retrouver le second membre.')
        ]
      ];
    },
    v: ['7 est une solution de _x + 5 = 12.', 'Pour résoudre 4_x = 20, on divise par 4.', 'On fait la même opération sur les deux membres.'],
    f: [
      ['La solution de 3_x = 12 est 9.', '_x = {12|3} = 4'],
      ['La solution de _x + 8 = 3 est 5.', '_x = 3 − 8 = −5'],
      ['3_x signifie 3 + _x.', '3_x signifie 3 × _x.']
    ],
    r: [
      ['_x + 4 = 10', '_x = 6'],
      ['4_x = 10', '_x = 2,5'],
      ['_x − 4 = 10', '_x = 14'],
      ['_x + 10 = 4', '_x = −6']
    ],
    o: ["Écrire l'équation", "Repérer l'opération faite sur _x", "Faire l'opération inverse sur les deux membres", 'Vérifier en remplaçant _x']
  });
  D_('c_eq5', {
    l: 'On enlève 3 de chaque côté : la balance reste en équilibre.',
    d: [
      'Une *équation* est une égalité qui contient {{un nombre inconnu}}, noté par une lettre.',
      "Les deux côtés de l'égalité sont *les membres* {{de l'équation}}.",
      "Une *solution* est une valeur de la lettre qui rend {{l'égalité vraie}}. *Résoudre* une équation, c'est trouver toutes ses solutions."
    ],
    r: [
      'On peut ajouter ou soustraire {{un même nombre}} aux deux membres.',
      'On peut multiplier ou diviser les deux membres par {{un même nombre différent de 0}}.',
      'Si _x + b = c, alors _x = {{c moins b}}. Si a_x = c, alors _x = {c|a}.'
    ],
    m: [
      "Repérer l'opération faite sur la lettre.",
      "Faire l'opération inverse sur les deux membres.",
      'Vérifier en remplaçant la lettre par la valeur trouvée.'
    ],
    ex: ['Résoudre _x + 7 = 19, puis 5_x = 40.', '_x = 19 − 7 = 12', '_x = {40|5} = 8', 'Vérification : 12 + 7 = 19 et 5 × 8 = 40']
  });
  /* ---------- Droites remarquables et inégalité triangulaire ---------- */
  const TD: any = [
    [
      [150, 16],
      [50, 116],
      [230, 116]
    ]
  ];
  const triD: any = (k?: any, o: any = {}) => {
    const [A, B, C]: any = [
        [118, 18],
        [40, 118],
        [250, 118]
      ],
      M: any = [(B[0] + C[0]) / 2, 118];
    let g: any = poly_([A, B, C], CL[1], K[1]);
    if (k === 'hauteur') g += ln(118, 8, 118, 118, K[2], 3) + `<path d="M118 106 h12 v12" fill="none" stroke="${K[2]}" stroke-width="2"/>`;
    if (k === 'mediatrice')
      g +=
        ln(M[0], 6, M[0], 134, K[2], 3) +
        `<path d="M${M[0]} 106 h12 v12" fill="none" stroke="${K[2]}" stroke-width="2"/>` +
        ln(89, 111, 96, 125, INK, 2.5) +
        ln(196, 111, 203, 125, INK, 2.5);
    if (k === 'mediane') g += ln(A[0], A[1], M[0], 118, K[2], 3) + ln(89, 111, 96, 125, INK, 2.5) + ln(196, 111, 203, 125, INK, 2.5);
    return svg(290, 146, g + tt(106, 18, 'A', K[0], 15) + tt(28, 128, 'B', K[0], 15) + tt(262, 128, 'C', K[0], 15), 'Triangle ABC et une droite', 290);
  };
  C5.triD = triD;
  const TNM: any = { hauteur: 'une hauteur du triangle', mediatrice: 'une médiatrice du triangle', mediane: 'une médiane du triangle' };
  NF_('c_ineg', '1111222333', [
    () => {
      if (alea() < 0.5) {
        const t: any = pick([
          ['passe par un sommet et est perpendiculaire au côté opposé', 'hauteur'],
          ['coupe un côté en son milieu, à angle droit', 'mediatrice'],
          ['joint un sommet au milieu du côté opposé', 'mediane'],
          ['contient tous les points à la même distance de deux sommets', 'mediatrice'],
          ['partage le triangle en deux triangles de même aire', 'mediane'],
          ["sert à calculer l'aire avec {base × …|2}", 'hauteur']
        ]);
        return Q(
          `Cette droite ${t[0]}. Comment s'appelle-t-elle ?`,
          TNM[t[1]],
          Object.values(TNM).filter((z?: any) => z !== TNM[t[1]]),
          'Se rappeler les trois définitions.'
        );
      }
      const k: any = pick(Object.keys(TNM));
      return Q(
        'Que représente la droite orange pour le triangle ABC ?',
        TNM[k],
        Object.values(TNM).filter((t?: any) => t !== TNM[k]),
        (
          {
            hauteur: 'Elle passe par A et elle est perpendiculaire à (BC).',
            mediatrice: 'Elle coupe [BC] en son milieu et à angle droit.',
            mediane: 'Elle joint A au milieu de [BC].'
          } as any
        )[k],
        { fig: triD(k) }
      );
    },
    () => {
      const a: any = R(3, 9),
        b: any = R(3, 9),
        v: any = alea() < 0.5,
        c: any = v ? Math.max(a, b, a + b - R(1, 3)) : a + b + R(1, 4);
      return Q(
        `Peut-on construire un triangle avec des côtés de ${a} cm, ${b} cm et ${c} cm ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        `Plus grand côté : ${c} cm. Somme des deux autres : ${a} + ${b} = ${a + b} cm.`
      );
    },
    () => {
      const a: any = R(4, 12),
        b: any = R(4, 12);
      return MM(
        'Avant de construire le triangle, on fait un contrôle. Compléter.',
        (f?: any) => row(`${a} + ${b} = ${f(a + b)}`, `${f(Math.max(a, b) + 2)} &lt; ${a + b}`),
        `Côtés : ${a} cm, ${b} cm et ${Math.max(a, b) + 2} cm. Le plus grand est ${Math.max(a, b) + 2} cm.`,
        { fig: `<p>Côtés : ${a} cm, ${b} cm et ${Math.max(a, b) + 2} cm</p>` }
      );
    },
    () => {
      const a: any = R(3, 8),
        b: any = R(3, 8);
      return N(
        `Deux côtés d'un triangle mesurent ${a} cm et ${b} cm. Quelle est la plus grande longueur entière possible, en cm, pour le troisième côté ?`,
        a + b - 1,
        `Il doit être plus petit que ${a} + ${b} = ${a + b} cm.`,
        { unit: 'cm' }
      );
    },
    () => {
      const a: any = R(6, 14),
        b: any = R(2, 5);
      return N(
        `Deux côtés d'un triangle mesurent ${a} cm et ${b} cm. Quelle est la plus petite longueur entière possible, en cm, pour le troisième côté ?`,
        a - b + 1,
        `Il faut que ${b} + le troisième côté soit plus grand que ${a}. Il doit dépasser ${a - b} cm.`,
        { unit: 'cm' }
      );
    },
    () => {
      const h: any = R(3, 9),
        b: any = R(2, 7) * 2;
      return N(
        `Dans un triangle ABC, la hauteur issue de A mesure ${h} cm et BC = ${b} cm. Quelle est l'aire du triangle ?`,
        (b * h) / 2,
        `{${b} × ${h}|2} = ${(b * h) / 2} cm²`,
        { unit: 'cm²' }
      );
    },
    () => {
      const r: any = R(3, 12);
      return N(
        `O est le point commun des médiatrices du triangle ABC et OA = ${r} cm. Combien mesure OC ?`,
        r,
        "O est à la même distance des trois sommets : c'est le centre du cercle circonscrit.",
        { unit: 'cm' }
      );
    },
    () => {
      const a: any = R(20, 60),
        b: any = R(20, 60),
        c: any = a + b,
        v: any = alea() < 0.5,
        d: any = v ? c : c - R(3, 9);
      return Q(
        `AB = ${a} m, BC = ${b} m et AC = ${d} m. Le point B est-il sur le segment [AC] ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        `AB + BC = ${c} m. ${v ? "C'est égal à AC : les points sont alignés." : `C'est plus grand que ${d} m : le détour par B est plus long.`}`
      );
    },
    () => {
      const a: any = R(4, 9),
        b: any = a + R(1, 3),
        c: any = a + b + pick([0, 2]);
      const p: any = pr();
      return Q(
        `${p} veut construire un triangle avec des côtés de ${a} cm, ${b} cm et ${c} cm. Que va-t-il se passer ?`,
        c === a + b ? 'Les trois sommets seront alignés.' : 'Les deux arcs ne se couperont pas.',
        [c === a + b ? 'Les deux arcs ne se couperont pas.' : 'Les trois sommets seront alignés.', 'La construction donnera un triangle.'],
        `${a} + ${b} = ${a + b}, à comparer avec ${c}.`
      );
    },
    () => {
      const h: any = R(4, 8),
        b: any = R(3, 6) * 2;
      return MM(
        `Un triangle ABC a une aire de ${(b * h) / 2} cm² et BC = ${b} cm. M est le milieu de [BC]. Compléter.`,
        (f?: any) => row(`hauteur issue de A : ${f(h)} cm`, `aire du triangle ABM : ${f((b * h) / 4)} cm²`),
        `{2 × ${(b * h) / 2}|${b}} = ${h}<br>La médiane partage le triangle en deux triangles de même aire.`
      );
    }
  ]);
  NN('c_ineg', {
    p: () => {
      const a: any = R(4, 9),
        b: any = R(4, 9),
        v: any = alea() < 0.5,
        c: any = v ? Math.max(a, b) + 2 : a + b + R(1, 3);
      return [
        `Peut-on construire un triangle avec des côtés de ${a} cm, ${b} cm et ${c} cm ?`,
        [
          s('Plus grand côté : § cm', 'Quel est le plus grand côté ?', c, 'Comparer les trois longueurs.'),
          s(`[[${a}]] + [[${b}]] = § cm`, 'Quelle est la somme des deux autres ?', a + b, 'Ajouter les deux autres côtés.'),
          s(`[[${c}]] § [[${a + b}]]`, 'Comparer.', c < a + b ? ['<', '>'] : ['>', '<'], 'Le côté le plus long doit être le plus petit des deux nombres.'),
          s(
            'Conclusion : §',
            'Le triangle est-il constructible ?',
            c < a + b ? ['Oui', 'Non'] : ['Non', 'Oui'],
            'Le grand côté doit être plus petit que la somme.'
          )
        ]
      ];
    },
    v: [
      'Une hauteur passe par un sommet et est perpendiculaire au côté opposé.',
      'Avec 5 cm, 6 cm et 9 cm, on peut construire un triangle.',
      "Les trois médiatrices d'un triangle se coupent en un même point."
    ],
    f: [
      ['Avec 3 cm, 4 cm et 9 cm, on peut construire un triangle.', '3 + 4 = 7, plus petit que 9.'],
      ["Une hauteur passe toujours par le milieu d'un côté.", "C'est la médiane qui passe par le milieu."],
      ['Une médiatrice passe toujours par un sommet.', "Elle passe par le milieu d'un côté, à angle droit."]
    ],
    r: [
      ['hauteur', 'passe par un sommet, à angle droit avec le côté opposé'],
      ['médiane', 'joint un sommet au milieu du côté opposé'],
      ['médiatrice', 'coupe un côté en son milieu, à angle droit'],
      ['cercle circonscrit', 'passe par les trois sommets']
    ],
    o: ['Repérer le plus grand côté', 'Ajouter les deux autres côtés', 'Comparer les deux nombres', 'Dire si le triangle existe']
  });
  D_('c_ineg', {
    l: 'Aller de B à C en ligne droite est plus court que passer par A.',
    d: [
      "Une *hauteur* d'un triangle passe par un sommet et est {{perpendiculaire au côté opposé}}.",
      "Une *médiatrice* d'un triangle est la médiatrice {{d'un de ses côtés}} : elle le coupe en son milieu, à angle droit.",
      "Une *médiane* d'un triangle joint un sommet {{au milieu du côté opposé}}."
    ],
    r: [
      '*Inégalité triangulaire* : dans un triangle, chaque côté est plus petit que {{la somme des deux autres}}.',
      'Si une longueur est égale à la somme des deux autres, les trois points {{sont alignés}}.',
      'Les trois médiatrices se coupent en un point : {{le centre du cercle circonscrit}}.'
    ],
    m: ['Repérer le plus grand côté.', 'Calculer la somme des deux autres.', 'Le triangle existe si le plus grand côté est plus petit que cette somme.'],
    ex: ['Un triangle peut-il avoir des côtés de 4 cm, 7 cm et 10 cm ?', 'Plus grand côté : 10 cm', '4 + 7 = 11', '10 < 11, donc le triangle existe.']
  });
  /* ---------- Quadrilatères particuliers ---------- */
  const quadF: any = (k?: any, o: any = {}) => {
    const P: any = (
        {
          rect: [
            [50, 24],
            [230, 24],
            [230, 116],
            [50, 116]
          ],
          los: [
            [140, 8],
            [236, 70],
            [140, 132],
            [44, 70]
          ],
          car: [
            [88, 18],
            [192, 18],
            [192, 122],
            [88, 122]
          ],
          par: [
            [82, 26],
            [240, 26],
            [198, 116],
            [40, 116]
          ]
        } as any
      )[k],
      [A, B, C, D]: any = P;
    let g: any = poly_(P, CL[1], K[1]);
    const mk: any = (a?: any, b?: any, n?: any, c: any = K[2]) => {
      const mx: any = (a[0] + b[0]) / 2,
        my: any = (a[1] + b[1]) / 2,
        dx: any = b[0] - a[0],
        dy: any = b[1] - a[1],
        l: any = Math.hypot(dx, dy);
      return PTSn(n, (i?: any) => {
        const q: any = (i - (n - 1) / 2) * 6,
          x: any = mx + (dx / l) * q,
          y: any = my + (dy / l) * q;
        return ln(x - (dy / l) * 7, y + (dx / l) * 7, x + (dy / l) * 7, y - (dx / l) * 7, c, 2.5);
      }).join('');
    };
    const O: any = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
    if (o.diag)
      g +=
        ln(...A, ...C, K[4], 2.2) +
        ln(...B, ...D, K[4], 2.2) +
        (k === 'rect' || k === 'car' ? [A, B, C, D].map((p?: any) => mk(p, O, 2, K[2])).join('') : mk(A, O, 1) + mk(C, O, 1) + mk(B, O, 2) + mk(D, O, 2)) +
        (k === 'los' ? `<path d="M${O[0]} ${O[1] - 12} h12 v12" fill="none" stroke="${K[4]}" stroke-width="2"/>` : '') +
        (k === 'car' ? `<path d="M${O[0] - 9} ${O[1] - 9} l9 -9 l9 9" fill="none" stroke="${K[4]}" stroke-width="2"/>` : '');
    else {
      if (k === 'rect' || k === 'car')
        g += `<path d="M${D[0]} ${D[1] - 12} h12 v12 M${A[0] + 12} ${A[1]} v12 h-12 M${B[0]} ${B[1] + 12} h-12 v-12${k === 'rect' ? '' : ''}" fill="none" stroke="${K[4]}" stroke-width="2.4"/>`;
      if (k === 'los') g += mk(A, B, 2) + mk(B, C, 2) + mk(C, D, 2) + mk(D, A, 2);
      if (k === 'car') g += mk(A, B, 2) + mk(B, C, 2);
      if (k === 'par') g += mk(A, B, 1) + mk(C, D, 1) + mk(B, C, 2) + mk(D, A, 2);
    }
    if (o.n)
      g += ['A', 'B', 'C', 'D']
        .map((t?: any, i?: any) => {
          const p: any = P[i],
            dx: any = p[0] - O[0],
            dy: any = p[1] - O[1],
            l: any = Math.hypot(dx, dy);
          return tt(p[0] + (dx / l) * 14, p[1] + (dy / l) * 14 + 5, t, K[0], 14);
        })
        .join('');
    return svg(280, 150, `<g transform="translate(0 6)">${g}</g>`, 'Quadrilatère codé', 280);
  };
  C5.quadF = quadF;
  const QN: any = { rect: 'un rectangle', los: 'un losange', car: 'un carré', par: 'un parallélogramme non particulier' };
  NF_('c_quadpart', '1111222333', [
    () => {
      const k: any = pick(Object.keys(QN)),
        d: any = k !== 'par' && alea() < 0.5;
      return Q(
        "Quelle est la nature de ce quadrilatère, d'après les codages ?",
        QN[k],
        some(
          Object.keys(QN).filter((t?: any) => t !== k),
          3
        ).map((t?: any) => QN[t]),
        (
          {
            rect: 'On voit des angles droits ou des diagonales de même longueur.',
            los: 'Les quatre côtés sont égaux ou les diagonales sont perpendiculaires.',
            car: 'Il est à la fois rectangle et losange.',
            par: 'Ses côtés opposés sont égaux, sans autre codage.'
          } as any
        )[k],
        { fig: quadF(k, { diag: d }) }
      );
    },
    () => {
      const v: any = R(4, 15);
      return N(`ABCD est un rectangle et AC = ${v} cm. Combien mesure BD ?`, v, "Les diagonales d'un rectangle ont la même longueur.", {
        unit: 'cm',
        fig: quadF('rect', { n: 1, diag: 1 })
      });
    },
    () => {
      const c: any = R(3, 14);
      return N(`ABCD est un losange et AB = ${c} cm. Quel est son périmètre ?`, 4 * c, `Les quatre côtés sont égaux : 4 × ${c} = ${4 * c} cm`, {
        unit: 'cm',
        fig: quadF('los', { n: 1 })
      });
    },
    () => {
      const L: any = [
        ['Un carré est un rectangle.', true, 'Il a quatre angles droits.'],
        ['Un losange est un rectangle.', false, 'Ses angles ne sont pas toujours droits.'],
        ['Un carré est un losange.', true, 'Il a quatre côtés égaux.'],
        ['Un rectangle est un parallélogramme.', true, 'Ses côtés opposés sont parallèles.'],
        ['Un rectangle est un losange.', false, 'Ses côtés ne sont pas tous égaux.'],
        ['Un losange est un parallélogramme.', true, 'Ses côtés opposés sont parallèles.'],
        ["Les diagonales d'un losange ont toujours la même longueur.", false, "C'est vrai pour un rectangle."],
        ["Les diagonales d'un carré sont perpendiculaires.", true, 'Un carré est un losange.'],
        ["Les diagonales d'un rectangle se coupent en leur milieu.", true, 'Un rectangle est un parallélogramme.'],
        ["Les diagonales d'un rectangle sont toujours perpendiculaires.", false, "C'est vrai pour un losange."],
        ['Un losange qui a un angle droit est un carré.', true, 'Il a quatre côtés égaux et quatre angles droits.'],
        ['Tous les parallélogrammes sont des losanges.', false, 'Leurs côtés ne sont pas tous égaux.']
      ];
      const t: any = pick(L);
      return W(t[0], t[1], t[2]);
    },
    () => {
      const L: any = [
          ['ses diagonales ont la même longueur', 'un rectangle', 'un losange'],
          ['ses diagonales sont perpendiculaires', 'un losange', 'un rectangle'],
          ['il a un angle droit', 'un rectangle', 'un losange'],
          ['deux côtés qui se suivent sont égaux', 'un losange', 'un rectangle'],
          ['ses diagonales ont la même longueur et sont perpendiculaires', 'un carré', 'un trapèze'],
          ['il a deux côtés perpendiculaires', 'un rectangle', 'un losange'],
          ['AB = BC', 'un losange', 'un rectangle'],
          ['AC = BD', 'un rectangle', 'un losange'],
          ['(AC) est perpendiculaire à (BD)', 'un losange', 'un rectangle'],
          ["AB = BC et l'angle ABC est droit", 'un carré', 'un trapèze']
        ],
        t: any = pick(L);
      return Q(
        `ABCD est un parallélogramme et ${t[0]}. Que peut-on affirmer ?`,
        `C'est ${t[1]}.`,
        [`C'est ${t[2]}.`, 'On ne peut rien dire de plus.'],
        "C'est une propriété des parallélogrammes particuliers."
      );
    },
    () => {
      const d: any = R(3, 12) * 2;
      return MM(
        `ABCD est un rectangle de centre O et AC = ${d} cm. Compléter.`,
        (f?: any) => row(`BD = ${f(d)} cm`, `OA = ${f(d / 2)} cm`, `OB = ${f(d / 2)} cm`),
        'Les diagonales ont la même longueur et se coupent en leur milieu.',
        { fig: quadF('rect', { n: 1, diag: 1 }) }
      );
    },
    () => {
      const a: any = R(20, 70);
      return N(
        `ABCD est un losange de centre O. L'angle OAB mesure ${a}°. Combien mesure l'angle ABO ?`,
        90 - a,
        `Les diagonales sont perpendiculaires : le triangle AOB est rectangle en O.<br>90 − ${a} = ${90 - a}°`,
        { unit: '°', fig: quadF('los', { n: 1, diag: 1 }) }
      );
    },
    () => {
      const p: any = pr(),
        v: any = R(3, 9);
      return Q(
        `Pour vérifier qu'une porte est bien rectangulaire, ${p} mesure les côtés opposés : ils sont égaux deux à deux. Que faut-il encore vérifier ?`,
        'que les deux diagonales ont la même longueur',
        ['que les diagonales sont perpendiculaires', 'que les quatre côtés sont égaux'],
        'Un parallélogramme dont les diagonales ont la même longueur est un rectangle.'
      );
    },
    () => {
      const a: any = R(3, 9),
        b: any = R(2, 8);
      return MM(
        `Les diagonales d'un losange mesurent ${2 * a} cm et ${2 * b} cm. Elles le partagent en 4 triangles rectangles. Compléter.`,
        (f?: any) => row(`aire d'un triangle : ${f((a * b) / 2)} cm²`, `aire du losange : ${f(2 * a * b)} cm²`),
        `{${a} × ${b}|2} = ${nf((a * b) / 2)}<br>4 × ${nf((a * b) / 2)} = ${2 * a * b}`,
        { fig: quadF('los', { diag: 1 }) }
      );
    },
    () => {
      const p: any = pr(),
        d: any = R(5, 12);
      return Q(
        `${p} trace deux segments de ${d} cm qui se coupent en leur milieu, puis joint leurs extrémités. Quel quadrilatère obtient-on à coup sûr ?`,
        'un rectangle',
        ['un losange', 'un carré'],
        'Les diagonales ont la même longueur et le même milieu. On ne sait pas si elles sont perpendiculaires.'
      );
    }
  ]);
  NN('c_quadpart', {
    p: () => {
      const d: any = R(4, 12) * 2;
      return [
        `ABCD est un parallélogramme de centre O. OA = ${d / 2} cm et BD = ${d} cm. Quelle est la nature de ABCD ?`,
        [
          s(`AC = 2 × [[${d / 2}]] = § cm`, 'O est le milieu de [AC]. Combien mesure AC ?', d, 'Les diagonales se coupent en leur milieu.'),
          s(`BD = § cm`, 'Combien mesure BD ?', d, "Lire l'énoncé."),
          s('AC et BD sont §', 'Que peut-on dire des diagonales ?', ['égales', 'différentes'], 'Comparer les deux longueurs.'),
          s('ABCD est §', 'Quelle est la nature de ABCD ?', ['un rectangle', 'un losange'], 'Un parallélogramme avec des diagonales égales.')
        ]
      ];
    },
    v: [
      'Un carré est à la fois un rectangle et un losange.',
      "Les diagonales d'un losange sont perpendiculaires.",
      "Les diagonales d'un rectangle ont la même longueur."
    ],
    f: [
      ['Un parallélogramme a toujours un angle droit.', "S'il a un angle droit, c'est un rectangle."],
      ['Un quadrilatère avec quatre côtés égaux est toujours un carré.', "C'est un losange. Il faut aussi un angle droit."],
      ["Les diagonales d'un rectangle sont toujours perpendiculaires.", "C'est vrai seulement si c'est un carré."]
    ],
    r: [
      ['rectangle', 'quatre angles droits'],
      ['losange', 'quatre côtés égaux'],
      ['carré', 'quatre côtés égaux et quatre angles droits'],
      ['parallélogramme', 'côtés opposés parallèles']
    ],
    o: [
      "Montrer que c'est un parallélogramme",
      'Observer les diagonales ou les angles',
      'Choisir la propriété qui convient',
      'Conclure sur la nature du quadrilatère'
    ]
  });
  D_('c_quadpart', {
    l: 'Rectangle, losange et carré, avec leurs diagonales.',
    d: [
      'Un *rectangle* est un quadrilatère qui a {{quatre angles droits}}.',
      'Un *losange* est un quadrilatère qui a {{quatre côtés égaux}}.',
      'Un *carré* est à la fois {{un rectangle et un losange}}.'
    ],
    r: [
      'Ces trois figures sont des parallélogrammes : leurs diagonales {{se coupent en leur milieu}}.',
      "Les diagonales d'un rectangle ont {{la même longueur}}.",
      "Les diagonales d'un losange sont {{perpendiculaires entre elles}}.",
      'Un parallélogramme qui a {{un angle droit}} est un rectangle.',
      'Un parallélogramme qui a deux côtés consécutifs égaux est {{un losange}}.'
    ],
    m: [
      'Vérifier que le quadrilatère est un parallélogramme.',
      'Observer les diagonales, un angle ou deux côtés qui se suivent.',
      'Conclure avec la propriété.'
    ],
    ex: [
      'ABCD est un parallélogramme, avec AC = 6 cm et BD = 6 cm. Quelle est sa nature ?',
      'Ses diagonales ont la même longueur.',
      'Donc ABCD est un rectangle.'
    ]
  });
  /* ---------- Symétrie centrale ---------- */
  const symG: any = (P?: any, o: any = {}) => {
    const u: any = 20,
      X: any = (x?: any) => 10 + x * u,
      Y: any = (y?: any) => 170 - y * u;
    let g: any = '';
    for (let i: any = 0; i <= 14; i++) g += ln(X(i), 10, X(i), 170, '#D6D3EE', 1);
    for (let j: any = 0; j <= 8; j++) g += ln(10, Y(j), 290, Y(j), '#D6D3EE', 1);
    if (o.f)
      g += poly_(
        o.f.map((p?: any) => [X(p[0]), Y(p[1])]),
        CL[1],
        K[1]
      );
    if (o.g)
      g += poly_(
        o.g.map((p?: any) => [X(p[0]), Y(p[1])]),
        CL[2],
        K[2]
      );
    P.forEach(([x, y, t, c = 0]: any) => {
      g += ln(X(x) - 5, Y(y) - 5, X(x) + 5, Y(y) + 5, K[c], 2.6) + ln(X(x) - 5, Y(y) + 5, X(x) + 5, Y(y) - 5, K[c], 2.6) + tt(X(x) + 13, Y(y) - 7, t, K[c], 15);
    });
    return svg(300, 180, g, 'Figure sur quadrillage', 300);
  };
  C5.symG = symG;
  NF_('c_symc', '1111222333', [
    () => {
      const dx: any = pick([-4, -3, -2, 2, 3, 4]),
        dy: any = pick([-3, -2, -1, 1, 2, 3]),
        O: any = [7, 4],
        g: any = [7 - dx, 4 - dy],
        b: any = [
          [7 - dx, 4 + dy],
          [7 + dx, 4 - dy]
        ],
        L: any = shuffle([g, ...b]),
        n: any = 'BCD';
      return Q(
        'Quel point est le symétrique de A par rapport à O ?',
        n[L.indexOf(g)],
        [n[L.indexOf(b[0])], n[L.indexOf(b[1])]],
        'O doit être le milieu du segment qui joint les deux points.',
        { fig: symG([[...O, 'O', 4], [7 + dx, 4 + dy, 'A', 1], ...L.map((p?: any, i?: any) => [...p, n[i], 0])]) }
      );
    },
    () => {
      const a: any = R(3, 25) / 2;
      return N(
        `B est le symétrique de A par rapport à O et OA = ${nf(a)} cm. Combien mesure AB ?`,
        2 * a,
        `O est le milieu de [AB] : 2 × ${nf(a)} = ${nf(2 * a)} cm`,
        { unit: 'cm' }
      );
    },
    () => {
      const t: any = pick([
        ['longueur', R(3, 14), 'cm', 'le segment [AB] mesure', 'son symétrique'],
        ['mesure', R(20, 150), '°', 'un angle mesure', 'son symétrique'],
        ['aire', R(6, 40), 'cm²', 'une figure a une aire de', 'sa symétrique'],
        ['périmètre', R(12, 40), 'cm', 'une figure a un périmètre de', 'sa symétrique']
      ]);
      return N(
        `Avant une symétrie centrale, ${t[3]} ${t[1]}${t[2] === '°' ? '' : ' '}${t[2]}. Et pour ${t[4]} ?`,
        t[1],
        'La symétrie centrale conserve les longueurs, les angles et les aires.',
        { unit: t[2] }
      );
    },
    () => {
      const L: any = [
          ['Par une symétrie centrale, une droite a pour image une droite parallèle.', true, "C'est une propriété de la symétrie centrale."],
          ["Une symétrie centrale est un demi-tour autour d'un point.", true, 'La figure tourne de 180°.'],
          ['Une symétrie centrale revient à plier la feuille.', false, "Plier la feuille, c'est la symétrie axiale."],
          ['Une symétrie centrale agrandit la figure.', false, 'Les longueurs ne changent pas.'],
          ['Le symétrique de O par rapport à O est O lui-même.', true, 'Le centre ne bouge pas.'],
          ['Une symétrie centrale change la mesure des angles.', false, 'Les angles sont conservés.'],
          ["Le centre de symétrie d'un parallélogramme est le point commun de ses diagonales.", true, 'Les diagonales se coupent en leur milieu.'],
          ['Un cercle a pour image un cercle de même rayon.', true, 'Les longueurs sont conservées.'],
          ["Une figure et son symétrique n'ont pas la même aire.", false, 'Les aires sont conservées.'],
          ['Après deux demi-tours de même centre, la figure revient à sa place.', true, '180° + 180° = 360°']
        ],
        t: any = pick(L);
      return W(t[0], t[1], t[2]);
    },
    () => {
      const L: any = [
        ['un parallélogramme', true],
        ['un triangle équilatéral', false],
        ['un cercle', true],
        ['un rectangle', true],
        ['un losange', true],
        ['un triangle isocèle', false],
        ['la lettre S', true],
        ['la lettre A', false],
        ['la lettre N', true],
        ['la lettre M', false],
        ['la lettre Z', true],
        ['la lettre T', false]
      ];
      const g: any = some(
          L.filter((z?: any) => z[1]),
          2
        ),
        b: any = some(
          L.filter((z?: any) => !z[1]),
          2
        );
      return Cq(
        'Cocher les figures qui ont un centre de symétrie.',
        g.map((z?: any) => z[0]),
        b.map((z?: any) => z[0]),
        'La figure doit se retrouver identique après un demi-tour.'
      );
    },
    () => {
      const a: any = R(1, 6),
        b: any = R(1, 6),
        o: any = R(7, 9),
        p: any = R(2, 5);
      return MM(
        `Dans un repère, A a pour coordonnées (${a} ; ${b}) et O est le point (0 ; 0). Quelles sont les coordonnées du symétrique de A par rapport à O ?`,
        (f?: any) => row(`( ${f(-a)} ; ${f(-b)} )`),
        'Les deux coordonnées changent de signe.'
      );
    },
    () => {
      const f: any = [
          [2, 2],
          [5, 2],
          [2, 4]
        ],
        ok: any = f.map((p?: any) => [14 - p[0], 8 - p[1]]),
        k: any = pick([0, 1, 2]),
        im: any = k === 0 ? ok : k === 1 ? f.map((p?: any) => [14 - p[0], p[1]]) : f.map((p?: any) => [p[0] + 7, p[1] + 2]);
      const n: any = ['une symétrie centrale', 'une symétrie axiale', 'une translation'];
      return Q(
        'Quelle transformation fait passer de la figure bleue à la figure orange ?',
        n[k],
        n.filter((_?: any, i?: any) => i !== k),
        ['La figure a fait un demi-tour.', 'La figure est retournée, comme dans un miroir.', 'La figure a glissé sans tourner.'][k],
        { fig: symG([], { f, g: im }) }
      );
    },
    () => {
      const a: any = R(3, 9),
        b: any = R(3, 9),
        c: any = R(3, 9);
      return N(
        `A′, B′ et C′ sont les symétriques de A, B et C par rapport à O. AB = ${a + 3} cm, BC = ${b + 3} cm et AC = ${c + 3} cm. Quel est le périmètre du triangle A′B′C′ ?`,
        a + b + c + 9,
        `Les longueurs sont conservées : ${a + 3} + ${b + 3} + ${c + 3} = ${a + b + c + 9} cm`,
        { unit: 'cm' }
      );
    },
    () => {
      const c: any = R(3, 9),
        e: any = R(3, 9);
      return MM(
        `ABCD est un parallélogramme de centre O. OA = ${c} cm et BD = ${2 * e} cm. Compléter.`,
        (f?: any) => row(`OC = ${f(c)} cm`, `OB = ${f(e)} cm`, `AC = ${f(2 * c)} cm`),
        'Le centre du parallélogramme est son centre de symétrie : C est le symétrique de A.'
      );
    },
    () => {
      const p: any = pr(),
        v: any = R(3, 8);
      return Q(
        `Pour construire le symétrique B de A par rapport à O, ${p} place B sur la droite (OA), à ${v} cm de O, du même côté que A. Quelle est l'erreur ?`,
        "B doit être de l'autre côté de O, avec OB = OA.",
        ['B ne doit pas être sur la droite (OA).', "Il n'y a pas d'erreur."],
        'O doit être le milieu de [AB].'
      );
    }
  ]);
  NN('c_symc', {
    p: () => {
      const a: any = R(3, 9);
      return [
        `Construire B, le symétrique de A par rapport à O, sachant que OA = ${a} cm.`,
        [
          s(
            "On trace la demi-droite d'origine §",
            'Quelle demi-droite faut-il tracer ?',
            ['A qui passe par O', 'O qui passe par A'],
            'Il faut dépasser le point O.'
          ),
          s('OB = § cm', 'À quelle distance de O faut-il placer B ?', a, 'O est le milieu de [AB].'),
          s('B est § que A', 'De quel côté de O est le point B ?', ["de l'autre côté de O", 'du même côté de O'], 'O est entre A et B.'),
          s(`AB = 2 × [[${a}]] = § cm`, 'Combien mesure AB ?', 2 * a, 'Deux fois la distance OA.')
        ]
      ];
    },
    v: [
      'Une symétrie centrale est un demi-tour.',
      'O est le milieu du segment qui joint un point et son symétrique.',
      'La symétrie centrale conserve les longueurs.'
    ],
    f: [
      ['Un triangle équilatéral a un centre de symétrie.', 'Après un demi-tour, sa pointe est en bas.'],
      ['Le symétrique de A par rapport à O est du même côté que A.', "Il est de l'autre côté de O."],
      ["L'image d'une droite est une droite perpendiculaire.", "L'image est une droite parallèle."]
    ],
    r: [
      ['symétrie centrale', 'demi-tour'],
      ['symétrie axiale', 'pliage'],
      ['translation', 'glissement'],
      ['centre de symétrie', 'milieu de [AB]']
    ],
    o: ["Tracer la demi-droite d'origine A qui passe par O", 'Mesurer OA au compas', "Reporter cette longueur de l'autre côté de O", 'Placer le point B']
  });
  D_('c_symc', {
    l: 'La figure bleue fait un demi-tour autour de O.',
    d: [
      'La *symétrie centrale* de centre O est {{un demi-tour}} autour du point O.',
      'B est le *symétrique* de A par rapport à O si O est {{le milieu de [AB]}}.',
      'Une figure a un *centre de symétrie* si elle est {{identique après un demi-tour}} autour de ce point.'
    ],
    r: [
      'La symétrie centrale conserve {{les longueurs, les angles}} et les aires.',
      "Le symétrique d'une droite est {{une droite parallèle}}.",
      "Le centre d'un parallélogramme est {{son centre de symétrie}}."
    ],
    m: ["Tracer la demi-droite d'origine A qui passe par O.", "Reporter la distance OA de l'autre côté de O.", 'Recommencer pour chaque sommet, puis relier.'],
    ex: [
      'B est le symétrique de A par rapport à O, et OA = 4 cm. Où se trouve B, et combien mesure AB ?',
      "B est sur la droite (OA), de l'autre côté de O.",
      'OB = 4 cm',
      'AB = 8 cm'
    ]
  });
  /* ---------- Diagramme circulaire ---------- */
  const PIEC: any = [1, 2, 3, 4];
  const pieF: any = (E?: any, o: any = {}) => {
    const t: any = E.reduce((a?: any, e?: any) => a + e[1], 0),
      cx: any = 78,
      cy: any = 78,
      r: any = 66;
    let a: any = -Math.PI / 2,
      g: any = '';
    E.forEach((e?: any, i?: any) => {
      const b: any = a + (e[1] / t) * 2 * Math.PI,
        x1: any = cx + r * Math.cos(a),
        y1: any = cy + r * Math.sin(a),
        x2: any = cx + r * Math.cos(b),
        y2: any = cy + r * Math.sin(b);
      g += `<path d="M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${x2} ${y2} Z" fill="${CL[PIEC[i]]}" stroke="${K[PIEC[i]]}" stroke-width="2.2"/>`;
      const m: any = (a + b) / 2;
      if (o.v) g += tt(cx + r * 0.62 * Math.cos(m), cy + r * 0.62 * Math.sin(m) + 5, o.v(e, i), K[PIEC[i]], 13);
      g += rc(168, 26 + i * 28, 16, 16, CL[PIEC[i]], 1, 3, K[PIEC[i]]) + tt(192, 39 + i * 28, e[0], INK, 13.5, 1, 'start');
      a = b;
    });
    return svg(300, 158, g, 'Diagramme circulaire', 300);
  };
  C5.pieF = pieF;
  const PTH: any = [
    ['Moyen de transport', ['bus', 'vélo', 'marche', 'voiture']],
    ['Sport préféré', ['football', 'danse', 'natation', 'judo']],
    ['Petit déjeuner', ['céréales', 'pain', 'fruits', 'rien']],
    ['Loisir préféré', ['lecture', 'jeux', 'musique', 'cinéma']]
  ];
  const PAR: any = () =>
    pick([
      [180, 90, 90],
      [120, 120, 120],
      [180, 120, 60],
      [90, 90, 120, 60],
      [180, 60, 60, 60],
      [150, 120, 90],
      [90, 150, 60, 60],
      [144, 108, 72, 36],
      [72, 144, 144]
    ]);
  const SE5: any = () => {
    const A: any = shuffle(PAR()),
      T: any = pick(PTH),
      n: any = A.every((a?: any) => a % 60 === 0)
        ? pick([12, 24, 30, 36, 60])
        : A.every((a?: any) => a % 30 === 0)
          ? pick([12, 24, 36, 60])
          : pick([20, 30, 40, 50]);
    return { A, n, t: T[0], E: A.map((a?: any, i?: any) => [T[1][i], (a * n) / 360]) };
  };
  NF_('c_circ', '1111222333', [
    () => {
      const S: any = SE5(),
        i: any = R(0, S.A.length - 1);
      return N(
        `Sur ${S.n} personnes interrogées, ${S.E[i][1]} ont répondu « ${S.E[i][0]} ». Quel est l'angle de ce secteur dans un diagramme circulaire ?`,
        S.A[i],
        `{${S.E[i][1]}|${S.n}} × 360 = ${S.A[i]}°`,
        { unit: '°' }
      );
    },
    () => {
      const S: any = SE5(),
        m: any = Math.max(...S.A),
        b: any = S.A.filter((a?: any) => a === m).length > 1;
      if (b) return F.c_circ[1]();
      return Q(
        `${S.t} : quelle réponse est la plus fréquente ?`,
        S.E[S.A.indexOf(m)][0],
        S.E.map((e?: any) => e[0]).filter((_?: any, i?: any) => S.A[i] !== m),
        "C'est le plus grand secteur.",
        { fig: pieF(S.E) }
      );
    },
    () => {
      const a: any = pick([
        [180, '{1|2}', ['{1|4}', '{1|3}']],
        [90, '{1|4}', ['{1|2}', '{1|9}']],
        [120, '{1|3}', ['{1|2}', '{1|12}']],
        [60, '{1|6}', ['{1|3}', '{6|10}']],
        [36, '{1|10}', ['{36|100}', '{1|3}']],
        [72, '{1|5}', ['{1|7}', '{72|100}']],
        [270, '{3|4}', ['{1|4}', '{2|3}']],
        [45, '{1|8}', ['{1|4}', '{45|100}']]
      ]);
      return Q(`Un secteur a un angle de ${a[0]}°. Quelle fraction du disque représente-t-il ?`, a[1], a[2], `Le disque entier correspond à 360°.`);
    },
    () => {
      const S: any = SE5();
      return N(
        `On a interrogé ${S.n} personnes. Combien de degrés représente une personne dans le diagramme circulaire ?`,
        z3(360 / S.n),
        `{360|${S.n}} = ${nf(z3(360 / S.n))}°`,
        { unit: '°' }
      );
    },
    () => {
      const S: any = SE5(),
        i: any = R(0, S.A.length - 1);
      return N(
        `Dans une enquête auprès de ${S.n} personnes, le secteur « ${S.E[i][0]} » a un angle de ${S.A[i]}°. Combien de personnes ont donné cette réponse ?`,
        S.E[i][1],
        `{${S.A[i]}|360} × ${S.n} = ${S.E[i][1]}`
      );
    },
    () => {
      const S: any = SE5();
      return MM(
        `${S.t} : compléter les angles du diagramme circulaire, pour ${S.n} personnes interrogées.`,
        (f?: any) => row(...S.E.map((e?: any, i?: any) => `${e[0]} (${e[1]}) : ${f(S.A[i])}°`)),
        `Une personne correspond à {360|${S.n}} = ${nf(z3(360 / S.n))}°.`
      );
    },
    () => {
      const S: any = SE5(),
        k: any = S.A.length - 1;
      return N(
        `Un diagramme circulaire a ${k + 1} secteurs. ${k === 2 ? 'Deux' : 'Trois'} d'entre eux mesurent ${S.A.slice(0, k)
          .map((a?: any) => a + '°')
          .join(', ')}. Combien mesure le dernier ?`,
        S.A[k],
        `360 − ${S.A.slice(0, k).join(' − ')} = ${S.A[k]}°`,
        { unit: '°' }
      );
    },
    () => {
      const p: any = pick([10, 20, 25, 30, 40, 50, 60, 75, 5, 15]);
      return N(
        `Dans un diagramme circulaire, un secteur représente ${p} % des réponses. Quel est son angle ?`,
        z3(p * 3.6),
        `{${p}|100} × 360 = ${nf(z3(p * 3.6))}°`,
        { unit: '°' }
      );
    },
    () => {
      const a: any = pick([18, 36, 54, 72, 90, 108, 126, 144, 180]),
        n: any = pick([200, 400, 500]);
      return MM(
        `Un secteur a un angle de ${a}°. L'enquête porte sur ${n} personnes. Compléter.`,
        (f?: any) => row(`pourcentage : ${f(z3(a / 3.6))} %`, `effectif : ${f(z3((a / 360) * n))} personnes`),
        `{${a}|360} × 100 = ${nf(z3(a / 3.6))}<br>{${a}|360} × ${n} = ${nf(z3((a / 360) * n))}`
      );
    },
    () => {
      const p: any = pr(),
        S: any = SE5();
      let i: any = 0;
      while ((S.E[i][1] * 100) / S.n === S.A[i]) i++;
      return Q(
        `Pour ${S.E[i][1]} réponses sur ${S.n}, ${p} calcule {${S.E[i][1]}|${S.n}} × 100 pour trouver l'angle. Quelle est l'erreur ?`,
        'Il faut multiplier par 360, car le tour complet mesure 360°.',
        ['Il faut multiplier par 180.', "Il n'y a pas d'erreur."],
        `{${S.E[i][1]}|${S.n}} × 360 = ${S.A[i]}°`
      );
    }
  ]);
  NN('c_circ', {
    p: () => {
      const S: any = SE5(),
        i: any = R(0, S.A.length - 1),
        e: any = S.E[i][1];
      return [
        `${e} personnes sur ${S.n} ont répondu « ${S.E[i][0]} ». Calculer l'angle de ce secteur.`,
        [
          s('Un tour complet mesure §°', 'Combien mesure un tour complet ?', 360, "C'est deux fois 180°."),
          s(`Une personne : {[[360]]|[[${S.n}]]} = §°`, 'Quel angle correspond à une personne ?', z3(360 / S.n), 'Partager le tour complet.'),
          s(`[[${e}]] × [[${nf(z3(360 / S.n))}]] = §°`, "Quel est l'angle du secteur ?", S.A[i], 'Multiplier par le nombre de personnes.'),
          s(
            `Le secteur représente § du disque`,
            'Quelle part du disque ?',
            S.A[i] > 180
              ? ['plus de la moitié', 'moins de la moitié']
              : S.A[i] === 180
                ? ['la moitié', 'moins de la moitié']
                : ['moins de la moitié', 'plus de la moitié'],
            'Comparer avec 180°.'
          )
        ]
      ];
    },
    v: [
      "La somme des angles d'un diagramme circulaire est 360°.",
      'Un secteur de 90° représente un quart des réponses.',
      "L'angle est proportionnel à l'effectif."
    ],
    f: [
      ["La somme des angles d'un diagramme circulaire est 100°.", 'La somme des pourcentages est 100. La somme des angles est 360°.'],
      ['Un secteur de 50 % a un angle de 50°.', 'Il a un angle de 180°.'],
      ['Un secteur deux fois plus grand correspond au même effectif.', "L'effectif est aussi deux fois plus grand."]
    ],
    r: [
      ['50 %', '180°'],
      ['25 %', '90°'],
      ['10 %', '36°'],
      ['100 %', '360°']
    ],
    o: ["Calculer l'effectif total", "Calculer l'angle pour une personne", "Calculer l'angle de chaque secteur", 'Tracer les secteurs au rapporteur']
  });
  D_('c_circ', {
    l: 'Un quart des réponses correspond à un secteur de 90°.',
    d: [
      'Un *diagramme circulaire* est un disque partagé en secteurs. Chaque secteur représente {{une réponse possible}}.',
      "L'*effectif* d'une réponse est {{le nombre de fois}} où elle apparaît."
    ],
    r: [
      "L'angle d'un secteur est {{proportionnel à l'effectif}}.",
      'La somme de tous les angles est {{un tour complet}}, 360°.',
      'Angle = {effectif|effectif total} × {{360, le tour complet}}'
    ],
    m: [
      "Calculer l'effectif total.",
      "Calculer l'angle de chaque secteur.",
      'Vérifier que la somme des angles est 360°.',
      'Tracer les secteurs avec un rapporteur.'
    ],
    ex: ["Sur 24 élèves, 6 viennent à vélo. Quel est l'angle du secteur « vélo » ?", '{6|24} × 360 = 90', 'Le secteur a un angle de 90°.']
  });
  /* ---------- Échelles ---------- */
  const EC: any = () => {
    const e: any = pick([20, 50, 100, 200, 500, 1000, 25000, 50000, 100000]),
      c: any = R(2, 15),
      u: any = e < 2000 ? 'm' : 'km',
      r: any = z3((c * e) / (u === 'm' ? 100 : 1e5));
    return { e, c, u, r, E: `{1|${nf(e)}}` };
  };
  NF_('c_echelle', '1111222333', [
    () => {
      const { e, E, u }: any = EC();
      return N(
        `Un plan est à l'échelle ${E}. Combien de centimètres en réalité représente 1 cm sur le plan ?`,
        e,
        `Les longueurs réelles sont ${nf(e)} fois plus grandes.`,
        { unit: 'cm' }
      );
    },
    () => {
      const { e, c, E }: any = EC();
      return N(
        `Sur un plan à l'échelle ${E}, une longueur mesure ${c} cm. Quelle est la longueur réelle, en cm ?`,
        c * e,
        `${c} × ${nf(e)} = ${nf(c * e)} cm`,
        { unit: 'cm' }
      );
    },
    () => {
      const { e, c, u, r }: any = EC(),
        k: any = u === 'm' ? 100 : 100000;
      return N(`Convertir ${nf(c * e)} cm en ${u}.`, r, `1 ${u} = ${nf(k)} cm, donc ${nf(c * e)} cm = ${nf(r)} ${u}.`, { unit: u });
    },
    () => {
      const e: any = pick([50, 100, 200, 1000]),
        c: any = R(2, 9);
      return Q(
        `Sur un plan, ${c} cm représentent ${nf((c * e) / 100)} m. Quelle est l'échelle ?`,
        `{1|${nf(e)}}`,
        [`{1|${nf(e * 10)}}`, `{1|${nf(e / 10)}}`],
        `${nf((c * e) / 100)} m = ${nf(c * e)} cm<br>{${c}|${nf(c * e)}} = {1|${nf(e)}}`
      );
    },
    () => {
      const { e, c, u, r, E }: any = EC();
      return N(
        `Sur ${u === 'm' ? 'un plan' : 'une carte'} à l'échelle ${E}, deux points sont distants de ${c} cm. Quelle est la distance réelle, en ${u} ?`,
        r,
        `${c} × ${nf(e)} = ${nf(c * e)} cm = ${nf(r)} ${u}`,
        { unit: u }
      );
    },
    () => {
      const { e, c, u, r, E }: any = EC();
      return N(
        `Une longueur réelle est de ${nf(r)} ${u}. Quelle est sa longueur, en cm, sur un document à l'échelle ${E} ?`,
        c,
        `${nf(r)} ${u} = ${nf(c * e)} cm<br>{${nf(c * e)}|${nf(e)}} = ${c} cm`,
        { unit: 'cm' }
      );
    },
    () => {
      const k: any = pick([5, 10, 20, 50]),
        l: any = R(2, 9),
        o: any = pick(['une fourmi', 'une puce électronique', 'un grain de riz', 'une vis de montre']);
      return N(
        `On dessine ${o} à l'échelle ${k}. Sa longueur réelle est ${l} mm. Quelle est sa longueur sur le dessin, en mm ?`,
        k * l,
        `C'est un agrandissement : ${l} × ${k} = ${k * l} mm`,
        { unit: 'mm' }
      );
    },
    () => {
      const L: any = R(3, 9),
        l: any = R(2, 6),
        e: any = pick([50, 100]);
      return MM(
        `Sur un plan à l'échelle {1|${e}}, une pièce rectangulaire mesure ${L * 2} cm sur ${l * 2} cm. Compléter.`,
        (f?: any) =>
          row(`longueur réelle : ${f((L * 2 * e) / 100)} m`, `largeur réelle : ${f((l * 2 * e) / 100)} m`, `aire réelle : ${f((L * l * 4 * e * e) / 1e4)} m²`),
        `On calcule d'abord les longueurs réelles, puis l'aire.`
      );
    },
    () => {
      const c: any = R(4, 12),
        v: any = pick([4, 5]),
        d: any = c * 0.5;
      return MM(
        `Sur une carte à l'échelle {1|50 000}, un sentier mesure ${c} cm. On marche à ${v} km/h. Compléter.`,
        (f?: any) => row(`longueur du sentier : ${f(z2(d))} km`, `durée : ${f(z2((d / v) * 60))} min`),
        `${c} × 50 000 = ${nf(c * 50000)} cm = ${nf(d)} km<br>{${nf(d)}|${v}} × 60 = ${nf(z2((d / v) * 60))} min`
      );
    },
    () => {
      const p: any = pr(),
        c: any = R(3, 9);
      return Q(
        `Sur un plan à l'échelle {1|200}, un mur mesure ${c} cm. ${p} répond : « En réalité, il mesure ${200 * c} m. » Quelle est l'erreur ?`,
        `Le résultat ${200 * c} est en centimètres, soit ${2 * c} m.`,
        ['Il fallait diviser par 200.', "Il n'y a pas d'erreur."],
        `${c} × 200 = ${200 * c} cm = ${2 * c} m`
      );
    }
  ]);
  NN('c_echelle', {
    p: () => {
      const e: any = pick([25000, 50000, 100000]),
        c: any = R(3, 12);
      return [
        `Sur une carte à l'échelle {1|${nf(e)}}, un chemin mesure ${c} cm. Calculer sa longueur réelle en km.`,
        [
          s(`1 cm sur la carte : § cm en réalité`, 'Que représente 1 cm ?', e, "Lire le dénominateur de l'échelle."),
          s(`[[${c}]] × [[${nf(e)}]] = § cm`, 'Quelle est la longueur réelle en cm ?', c * e, 'Multiplier par le même nombre.'),
          s('1 km = § cm', 'Combien de centimètres y a-t-il dans 1 km ?', 100000, '1 km = 1 000 m et 1 m = 100 cm'),
          s(`{[[${nf(c * e)}]]|[[100 000]]} = § km`, 'Quelle est la longueur en km ?', z3((c * e) / 1e5), 'Diviser pour convertir.')
        ]
      ];
    },
    v: [
      "À l'échelle {1|100}, 1 cm représente 1 m.",
      'Les longueurs du plan sont proportionnelles aux longueurs réelles.',
      "À l'échelle {1|50}, la réalité est 50 fois plus grande que le plan."
    ],
    f: [
      ["À l'échelle {1|100}, 1 cm représente 100 m.", "1 cm représente 100 cm, c'est-à-dire 1 m."],
      ['Une échelle plus grande que 1 donne une réduction.', "C'est un agrandissement."],
      ['On peut calculer une échelle avec des cm et des m.', 'Il faut la même unité.']
    ],
    r: [
      ['{1|100}', '1 cm pour 1 m'],
      ['{1|100 000}', '1 cm pour 1 km'],
      ['{1|50}', '1 cm pour 0,5 m'],
      ['échelle 10', 'agrandissement']
    ],
    o: ["Lire l'échelle", 'Multiplier la longueur du plan', 'Obtenir la longueur réelle en cm', 'Convertir en m ou en km']
  });
  D_('c_echelle', {
    l: 'Une pièce de 4 m dessinée par un segment de 4 cm : échelle {1|100}.',
    d: [
      "L'*échelle* d'un plan est le quotient {{d'une longueur sur le plan}} par la longueur réelle, dans la même unité.",
      'Une échelle plus petite que 1 donne {{une réduction}}. Une échelle plus grande que 1 donne un agrandissement.'
    ],
    r: [
      "Les longueurs du plan et les longueurs réelles sont {{proportionnelles}}, si l'échelle est la même partout.",
      "À l'échelle {1|100}, 1 cm sur le plan représente {{100 cm en réalité}}, soit 1 m.",
      'Échelle = {longueur sur le plan|longueur réelle}, avec {{la même unité}}.'
    ],
    m: ['Écrire ce que représente 1 cm.', "Multiplier pour passer du plan à la réalité, ou diviser pour l'inverse.", "Convertir dans l'unité demandée."],
    ex: ["Sur un plan à l'échelle {1|200}, un mur mesure 6 cm. Quelle est sa longueur réelle ?", '6 × 200 = 1 200 cm', '1 200 cm = 12 m']
  });
  /* ---------- Patrons et perspective ---------- */
  const pavF: any = (a?: any, b?: any, c?: any, o: any = {}) => {
    const u: any = Math.min(150 / a, 84 / c, 24),
      A: any = a * u,
      C: any = c * u,
      d: any = Math.min(b * u * 0.5, 50),
      dx: any = d * 0.85,
      dy: any = d * 0.62,
      x: any = 40,
      y: any = 134;
    const g: any =
      poly_(
        [
          [x, y],
          [x + A, y],
          [x + A, y - C],
          [x, y - C]
        ],
        CL[1],
        K[1]
      ) +
      poly_(
        [
          [x, y - C],
          [x + dx, y - C - dy],
          [x + A + dx, y - C - dy],
          [x + A, y - C]
        ],
        '#fff',
        K[1]
      ) +
      poly_(
        [
          [x + A, y],
          [x + A + dx, y - dy],
          [x + A + dx, y - C - dy],
          [x + A, y - C]
        ],
        CL[4],
        K[1]
      ) +
      ln(x, y, x + dx, y - dy, K[1], 1.8, '5 4') +
      ln(x + dx, y - dy, x + A + dx, y - dy, K[1], 1.8, '5 4') +
      ln(x + dx, y - dy, x + dx, y - C - dy, K[1], 1.8, '5 4');
    return svg(
      280,
      158,
      g +
        (o.sans
          ? ''
          : tt(x + A / 2, y + 17, a + ' cm', K[0], 13) +
            tt(x - 6, y - C / 2 + 4, c + ' cm', K[0], 13, 1, 'end').replace('x="34"', 'x="36"') +
            tt(x + A + dx / 2 + 8, y - dy / 2 + 12, b + ' cm', K[0], 13, 1, 'start')),
      'Pavé droit en perspective cavalière',
      280
    );
  };
  C5.pavF = pavF;
  const patC: any = (L?: any, u: any = 26) => {
    const xs: any = L.map((p?: any) => p[0]),
      ys: any = L.map((p?: any) => p[1]),
      w: any = Math.max(...xs) + 1,
      h: any = Math.max(...ys) + 1;
    return svg(
      240,
      h * u + 12,
      L.map(([i, j]: any) => rc(120 - (w * u) / 2 + i * u, 6 + j * u, u, u, CL[1], 1, 0, K[1])).join(''),
      'Assemblage de 6 carrés ou moins',
      240
    );
  };
  const POUI: any = [
    [
      [1, 0],
      [0, 1],
      [1, 1],
      [2, 1],
      [3, 1],
      [1, 2]
    ],
    [
      [0, 0],
      [0, 1],
      [1, 1],
      [2, 1],
      [3, 1],
      [3, 2]
    ],
    [
      [0, 0],
      [1, 0],
      [1, 1],
      [2, 1],
      [2, 2],
      [3, 2]
    ],
    [
      [2, 0],
      [0, 1],
      [1, 1],
      [2, 1],
      [3, 1],
      [1, 2]
    ],
    [
      [0, 0],
      [1, 0],
      [2, 0],
      [2, 1],
      [3, 1],
      [4, 1]
    ]
  ];
  const PNON: any = [
    [
      [0, 0],
      [1, 0],
      [2, 0],
      [3, 0],
      [4, 0],
      [5, 0]
    ],
    [
      [0, 0],
      [1, 0],
      [2, 0],
      [0, 1],
      [1, 1],
      [2, 1]
    ],
    [
      [1, 0],
      [2, 0],
      [0, 1],
      [1, 1],
      [2, 1],
      [3, 1]
    ],
    [
      [1, 0],
      [0, 1],
      [1, 1],
      [2, 1],
      [1, 2]
    ],
    [
      [0, 0],
      [1, 0],
      [2, 0],
      [3, 0],
      [0, 1],
      [1, 1]
    ]
  ];
  C5.patC = patC;
  NF_('c_patron', '1111222333', [
    () => {
      const v: any = alea() < 0.5;
      return Q(
        'Cet assemblage de carrés est-il un patron de cube ?',
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        v ? 'Il a 6 faces et elles ne se superposent pas quand on plie.' : 'Il manque une face, ou deux faces se superposent quand on plie.',
        { fig: patC(pick(v ? POUI : PNON)) }
      );
    },
    () => {
      const L: any = [
          ['un cube', 'faces', 6],
          ['un cube', 'arêtes', 12],
          ['un cube', 'sommets', 8],
          ['un pavé droit', 'faces', 6],
          ['un pavé droit', 'arêtes', 12],
          ['un prisme droit à base triangulaire', 'faces', 5],
          ['un prisme droit à base triangulaire', 'arêtes', 9],
          ['un prisme droit à base triangulaire', 'sommets', 6]
        ],
        t: any = pick(L);
      return N(
        `Combien ${t[1] === 'faces' ? 'de faces' : t[1] === 'arêtes' ? "d'arêtes" : 'de sommets'} possède ${t[0]} ?`,
        t[2],
        `On compte sans oublier les éléments cachés : ${t[2]} ${t[1]}.`
      );
    },
    () => {
      const L: any = [
          ["un angle droit d'une face de côté", "par un angle qui n'est plus droit", ['toujours par un angle droit', 'par un angle de 180°']],
          [
            'deux arêtes de même longueur et parallèles',
            'par deux segments de même longueur',
            ['par deux segments de longueurs différentes', 'par un seul segment']
          ],
          ['une arête de la face avant', 'avec sa vraie longueur', ['en pointillés', 'plus courte que dans la réalité']],
          ['les arêtes cachées', 'en pointillés', ['en traits épais', 'on ne les dessine pas']],
          ['deux arêtes parallèles', 'par des segments parallèles', ['par des segments perpendiculaires', 'par des segments qui se coupent']],
          ['la face avant', 'en vraie grandeur', ['toujours en plus petit', 'par un losange']],
          ["les arêtes qui s'éloignent", 'plus courtes que dans la réalité', ['plus longues que dans la réalité', 'par des lignes courbes']]
        ],
        t: any = pick(L);
      return Q(`En perspective cavalière, comment représente-t-on ${t[0]} ?`, t[1], t[2], "C'est une règle de la perspective cavalière.");
    },
    () => {
      let a: any, b: any, c: any;
      do {
        a = R(4, 9);
        b = R(2, 5);
        c = R(2, 6);
      } while (a === b || b === c || a === c);
      const i: any = R(0, 2),
        t: any = [
          ['avant', a, c],
          ['du dessus', a, b],
          ['de droite', b, c]
        ][i];
      return MM(
        `Quelles sont les dimensions réelles de la face ${t[0]} ?`,
        (f?: any) => row(`le plus grand côté : ${f(Math.max(t[1], t[2]))} cm`, `le plus petit côté : ${f(Math.min(t[1], t[2]))} cm`),
        'Repérer les deux arêtes qui bordent cette face.',
        { fig: pavF(a, b, c) }
      );
    },
    () => {
      const a: any = R(3, 9),
        b: any = R(2, 6),
        c: any = R(2, 7);
      return N(
        'Quelle est la longueur totale des arêtes de ce pavé droit ?',
        4 * (a + b + c),
        `Il y a 4 arêtes de chaque longueur : 4 × (${a} + ${b} + ${c}) = ${4 * (a + b + c)} cm`,
        { unit: 'cm', fig: pavF(a, b, c) }
      );
    },
    () => {
      const L: any = [
          ['un cylindre', 'deux disques et un rectangle', ['deux disques et un triangle', 'un disque et un rectangle']],
          ['un pavé droit', 'six rectangles', ['quatre rectangles', 'deux triangles et trois rectangles']],
          ['un prisme droit à base triangulaire', 'deux triangles et trois rectangles', ['trois triangles et deux rectangles', 'quatre triangles']],
          ['un cube', 'six carrés', ['quatre carrés', 'huit carrés']],
          ['un prisme droit à base carrée', 'deux carrés et quatre rectangles', ['quatre carrés et deux rectangles', 'deux carrés et trois rectangles']],
          [
            'un prisme droit à base hexagonale',
            'deux hexagones et six rectangles',
            ['deux hexagones et quatre rectangles', 'six triangles et deux rectangles']
          ],
          ['une boîte de conserve', 'deux disques et un rectangle', ['deux disques et deux rectangles', 'un disque et un triangle']]
        ],
        t: any = pick(L);
      return Q(`De quoi est formé le patron d'${t[0]} ?`, t[1], t[2], 'On met à plat toutes les faces du solide.');
    },
    () => {
      const r: any = R(2, 9);
      return N(
        `Un cylindre a une base de ${r} cm de rayon. Quelle est, au dixième près, la longueur du rectangle de son patron ? Prendre π ≈ 3,14.`,
        rnd(2 * 3.14 * r, 1),
        `C'est le périmètre du disque : 2 × 3,14 × ${r} ≈ ${nf(rnd(2 * 3.14 * r, 1))} cm`,
        { unit: 'cm' }
      );
    },
    () => {
      const a: any = R(3, 9),
        b: any = R(2, 6),
        c: any = R(2, 7);
      return MM(
        "Calculer l'aire totale du carton nécessaire pour fabriquer cette boîte fermée.",
        (f?: any) =>
          row(
            `avant et arrière : ${f(2 * a * c)} cm²`,
            `dessus et dessous : ${f(2 * a * b)} cm²`,
            `côtés : ${f(2 * b * c)} cm²`,
            `total : ${f(2 * (a * b + b * c + a * c))} cm²`
          ),
        'Les faces sont égales deux à deux.',
        { fig: pavF(a, b, c) }
      );
    },
    () => {
      const c: any = R(3, 12);
      return N(
        `Un patron de cube a un périmètre de ${14 * c} cm. Il est formé de 6 carrés et son contour contient 14 côtés de carré. Quelle est la longueur d'une arête du cube ?`,
        c,
        `{${14 * c}|14} = ${c} cm`,
        { unit: 'cm' }
      );
    },
    () => {
      const p: any = pr(),
        v: any = R(3, 8);
      return Q(
        `${p} dessine le patron d'un cylindre de rayon ${v} cm. Le rectangle a une longueur de ${2 * v} cm. Quelle est l'erreur ?`,
        'La longueur du rectangle doit être le périmètre du disque.',
        ['La longueur du rectangle doit être le rayon.', "Il n'y a pas d'erreur."],
        `2 × π × ${v} ≈ ${nf(rnd(2 * Math.PI * v, 1))} cm : le rectangle s'enroule autour du disque.`
      );
    }
  ]);
  NN('c_patron', {
    p: () => {
      const a: any = R(4, 9),
        b: any = R(2, 5),
        c: any = R(2, 6);
      return [
        `Un pavé droit mesure ${a} cm sur ${b} cm sur ${c} cm. Calculer l'aire de son patron.`,
        [
          s(`Face avant : [[${a}]] × [[${c}]] = § cm²`, "Quelle est l'aire de la face avant ?", a * c, 'Longueur × hauteur'),
          s(`Face du dessus : [[${a}]] × [[${b}]] = § cm²`, "Quelle est l'aire de la face du dessus ?", a * b, 'Longueur × largeur'),
          s(`Face de côté : [[${b}]] × [[${c}]] = § cm²`, "Quelle est l'aire d'une face de côté ?", b * c, 'Largeur × hauteur'),
          s(
            `2 × ([[${a * c}]] + [[${a * b}]] + [[${b * c}]]) = § cm²`,
            "Quelle est l'aire du patron ?",
            2 * (a * b + b * c + a * c),
            'Chaque face existe en double.'
          )
        ]
      ];
    },
    v: [
      'Un pavé droit a 6 faces, 12 arêtes et 8 sommets.',
      'En perspective cavalière, les arêtes cachées sont en pointillés.',
      "Le patron d'un cylindre contient deux disques."
    ],
    f: [
      ['Tout assemblage de 6 carrés est un patron de cube.', 'Si 6 carrés sont alignés, des faces se superposent.'],
      ['En perspective, tous les angles droits restent droits.', 'Une face de côté est dessinée par un parallélogramme.'],
      ['Un cube a 8 faces.', 'Il a 6 faces et 8 sommets.']
    ],
    r: [
      ['cube', 'six carrés'],
      ['cylindre', 'deux disques et un rectangle'],
      ['prisme à base triangulaire', 'deux triangles et trois rectangles'],
      ['pavé droit', 'six rectangles']
    ],
    o: [
      'Tracer la face avant en vraie grandeur',
      "Tracer les arêtes qui s'éloignent, parallèles entre elles",
      'Tracer la face arrière',
      'Mettre les arêtes cachées en pointillés'
    ]
  });
  D_('c_patron', {
    l: 'Le même pavé droit : en perspective, puis à plat.',
    d: [
      'Un *patron* est une figure plane qui permet, {{après pliage}}, de former le solide.',
      'La *perspective cavalière* est une façon de dessiner {{un solide sur une feuille}}.',
      'Un *prisme droit* a deux bases identiques et parallèles. Ses autres faces sont {{des rectangles}}.',
      'Un *cylindre* a pour bases {{deux disques identiques}} et parallèles.'
    ],
    r: [
      'En perspective cavalière, les arêtes parallèles sont dessinées {{parallèles}}. Les arêtes cachées sont {{en pointillés}}.',
      "Le patron d'un cylindre contient deux disques et un rectangle. La longueur du rectangle est {{le périmètre du disque}}."
    ],
    m: ['Compter les faces du solide.', 'Dessiner une face, puis les faces voisines qui la touchent.', 'Vérifier que les côtés à coller ont la même longueur.'],
    ex: [
      "De quoi est formé le patron d'un pavé droit de 5 cm sur 3 cm sur 2 cm ?",
      'Deux rectangles de 5 cm sur 3 cm',
      'Deux rectangles de 5 cm sur 2 cm',
      'Deux rectangles de 3 cm sur 2 cm'
    ]
  });
  /* ---------- Problèmes de 5e ---------- */
  const c5: any = ['cinquieme'];
  pbk(
    'x_bouteilles',
    'Mettre du jus en bouteilles',
    '🍎',
    c5,
    () => {
      const n: any = R(12, 30),
        v: any = pick([0.75, 0.5, 0.25]),
        p: any = pick([1.5, 2.5, 1.2]),
        T: any = z2(n * v),
        m: any = pick([0.8, 1.6]),
        q: any = R(5, 12);
      return {
        intro: cz(`Une association presse des pommes et obtient ${nf(T)} L de jus. Elle remplit des bouteilles de ${nf(v)} L.`),
        parts: [
          H(
            N('Combien de bouteilles remplit-elle ?', n, `{${nf(T)}|${nf(v)}} = {${nf(z2(T * 100))}|${nf(v * 100)}} = ${n}`),
            'Multiplier les deux nombres par 100.'
          ),
          H(
            N(`Chaque bouteille est vendue ${eur(p)}. Quelle est la recette ?`, z2(n * p), `${n} × ${nf(p)} = ${nf(z2(n * p))} €`, { unit: '€' }),
            'Nombre de bouteilles × prix'
          ),
          H(
            N(
              `Il faut ${nf(m)} kg de pommes pour 1 L de jus. Quelle masse de pommes a-t-elle pressée ?`,
              z2(T * m),
              `${nf(T)} × ${nf(m)} = ${nf(z2(T * m))} kg`,
              { unit: 'kg' }
            ),
            'Multiplier par le nombre de litres.'
          ),
          H(
            N(`Combien de litres de jus obtient-on avec ${nf(z2(q * m))} kg de pommes ?`, q, `{${nf(z2(q * m))}|${nf(m)}} = ${q} L`, { unit: 'L' }),
            'Diviser par la masse nécessaire pour 1 L.'
          )
        ]
      };
    },
    2
  );
  pbk(
    'x_cadenas5',
    'Retrouver des nombres cachés',
    '🔐',
    c5,
    () => {
      const a: any = R(5, 30),
        b: any = R(8, 25),
        c: any = R(3, 9),
        d: any = R(4, 12),
        e: any = R(3, 6),
        g: any = R(5, 20);
      return {
        intro: cz("Un cadenas s'ouvre avec trois nombres. Trois énigmes permettent de les trouver."),
        parts: [
          H(
            MM(
              `Énigme 1 : « J'ajoute ${b} à mon nombre _x et je trouve ${a + b}. » Compléter.`,
              (f?: any) => row(`${VAR('x')} + ${f(b)} = ${f(a + b)}`, `${VAR('x')} = ${f(a)}`),
              `_x = ${a + b} − ${b} = ${a}`
            ),
            "Écrire l'équation, puis soustraire."
          ),
          H(
            N(
              `Énigme 2 : « Je multiplie mon nombre par ${c} et je trouve ${c * d}. » Quel est ce nombre ?`,
              d,
              `${c}_x = ${c * d}<br>_x = {${c * d}|${c}} = ${d}`
            ),
            "L'inverse de la multiplication est la division."
          ),
          H(
            N(`Énigme 3 : « J'enlève ${g} à mon nombre et je trouve ${e}. » Quel est ce nombre ?`, e + g, `_x − ${g} = ${e}<br>_x = ${e} + ${g} = ${e + g}`),
            "L'inverse de la soustraction est l'addition."
          ),
          H(
            N('Le code du cadenas est la somme des trois nombres. Quel est ce code ?', a + d + e + g, `${a} + ${d} + ${e + g} = ${a + d + e + g}`),
            'Ajouter les trois solutions.'
          )
        ]
      };
    },
    1
  );
  pbk(
    'x_tipi',
    'Construire un abri en bois',
    '⛺',
    c5,
    () => {
      const a: any = R(20, 26),
        b: any = R(18, 24),
        c: any = R(28, 36),
        h: any = R(8, 15) * 2,
        B: any = R(12, 20) * 2;
      return {
        intro: cz(`Pour la façade triangulaire d'un abri, on dispose de trois planches de ${nf(a / 10)} m, ${nf(b / 10)} m et ${nf(c / 10)} m.`),
        parts: [
          H(
            N(
              'Quelle est la somme des longueurs des deux planches les plus courtes ?',
              z2((a + b) / 10),
              `${nf(a / 10)} + ${nf(b / 10)} = ${nf(z2((a + b) / 10))} m`,
              { unit: 'm' }
            ),
            "Repérer d'abord la plus longue."
          ),
          H(
            Q(
              'Peut-on former un triangle avec ces trois planches ?',
              `Oui, car ${nf(c / 10)} < ${nf(z2((a + b) / 10))}`,
              [`Non, car ${nf(c / 10)} > ${nf(b / 10)}`, 'Oui, car trois planches suffisent toujours'],
              `${nf(c / 10)} < ${nf(z2((a + b) / 10))}`
            ),
            'Comparer avec la planche la plus longue.'
          ),
          H(
            Q(
              `On coupe la planche de ${nf(a / 10)} m : il en reste ${nf(z2((c - b - 2) / 10))} m. Peut-on encore former un triangle ?`,
              'Non, les deux planches les plus courtes ne se rejoignent pas',
              ['Oui, car il reste trois planches', 'Oui, mais le triangle est plus petit'],
              `${nf(z2((c - b - 2) / 10))} + ${nf(b / 10)} = ${nf(z2((c - 2) / 10))} m, plus petit que ${nf(c / 10)} m.`
            ),
            'Refaire la comparaison.'
          ),
          H(
            N(
              `Une autre façade a une base de ${nf(B / 10)} m et une hauteur de ${nf(h / 10)} m. Quelle est son aire ?`,
              z3((B * h) / 200),
              `{${nf(B / 10)} × ${nf(h / 10)}|2} = ${nf(z3((B * h) / 200))} m²`,
              { unit: 'm²' }
            ),
            'Base × hauteur, puis diviser par 2.'
          )
        ]
      };
    },
    2
  );
  pbk(
    'x_cadre',
    'Vérifier un cadre de porte',
    '🚪',
    c5,
    () => {
      const L: any = R(20, 23) * 10,
        l: any = R(7, 9) * 10,
        d: any = Math.round(Math.hypot(L, l));
      return {
        intro: cz(`Un cadre de porte a quatre côtés. Ses côtés opposés sont égaux deux à deux : ${L} cm et ${l} cm.`),
        parts: [
          H(
            Q('Quelle est la nature du cadre, à coup sûr ?', 'un parallélogramme', ['un rectangle', 'un losange'], 'On connaît seulement les côtés opposés.'),
            'On ne sait rien des angles.'
          ),
          H(N('Quel est le périmètre du cadre ?', 2 * (L + l), `2 × (${L} + ${l}) = ${2 * (L + l)} cm`, { unit: 'cm' }), 'Ajouter les quatre côtés.'),
          H(
            Q(
              `On mesure les diagonales : ${d} cm et ${d - 4} cm. Le cadre est-il rectangulaire ?`,
              'Non, les diagonales sont différentes',
              ['Oui, les côtés opposés sont égaux', 'On ne peut pas savoir'],
              "Les diagonales d'un rectangle ont la même longueur."
            ),
            'Penser à la propriété des diagonales.'
          ),
          H(
            N(
              `On corrige le cadre pour qu'il soit rectangulaire. Une diagonale mesure alors ${d} cm. Combien mesure l'autre ?`,
              d,
              'Les deux diagonales ont la même longueur.',
              { unit: 'cm' }
            ),
            'Le cadre est maintenant un rectangle.'
          )
        ]
      };
    },
    1
  );
  pbk(
    'x_carrelage5',
    'Compléter un motif',
    '🔄',
    c5,
    () => {
      const a: any = R(5, 9),
        b: any = R(6, 11),
        c: any = Math.min(R(6, 12), a + b - 3),
        h: any = (a + b + c) / 2,
        A: any = Math.round(Math.sqrt(h * (h - a) * (h - b) * (h - c))),
        n: any = R(6, 15);
      return {
        intro: cz(
          `Un motif est formé d'un triangle ABC et de son symétrique par rapport à un point O. AB = ${a} cm, BC = ${b} cm, AC = ${c} cm. L'aire de ABC, arrondie à l'unité, est ${A} cm².`
        ),
        parts: [
          H(
            N('A′ et B′ sont les symétriques de A et B. Combien mesure A′B′ ?', a, 'La symétrie centrale conserve les longueurs.', { unit: 'cm' }),
            'Penser à ce qui ne change pas.'
          ),
          H(
            Q(
              'Que peut-on dire des droites (AB) et (A′B′) ?',
              'Elles sont parallèles.',
              ['Elles sont perpendiculaires.', 'Elles se coupent en O.'],
              "L'image d'une droite est une droite parallèle."
            ),
            'Penser à la propriété des droites.'
          ),
          H(
            N("Le triangle et son symétrique ne se superposent pas. Quelle est l'aire totale du motif ?", 2 * A, `2 × ${A} = ${2 * A} cm²`, { unit: 'cm²' }),
            'La symétrie conserve les aires.'
          ),
          H(
            N(`On répète ce motif ${n} fois. Quelle est l'aire totale colorée ?`, 2 * A * n, `${n} × ${2 * A} = ${2 * A * n} cm²`, { unit: 'cm²' }),
            'Multiplier par le nombre de motifs.'
          )
        ]
      };
    },
    2
  );
  pbk(
    'x_enquete5',
    'Présenter une enquête',
    '📊',
    c5,
    () => {
      const S: any = {
          A: shuffle(
            pick([
              [180, 90, 60, 30],
              [120, 120, 90, 30],
              [150, 90, 60, 60],
              [180, 60, 90, 30]
            ])
          ),
          n: pick([24, 36, 48, 60])
        },
        nm: any = ['à pied', 'en bus', 'à vélo', 'en voiture'],
        e: any = S.A.map((a?: any) => (a * S.n) / 360);
      return {
        intro: cz(`On a demandé à des élèves comment ils viennent au collège : ${e.map((v?: any, i?: any) => `${v} ${nm[i]}`).join(', ')}.`),
        parts: [
          H(N("Combien d'élèves ont répondu ?", S.n, `${e.join(' + ')} = ${S.n}`), "Calculer l'effectif total."),
          H(
            N('Dans un diagramme circulaire, quel angle correspond à un élève ?', z3(360 / S.n), `{360|${S.n}} = ${nf(z3(360 / S.n))}°`, { unit: '°' }),
            'Partager le tour complet.'
          ),
          H(
            MM(
              'Compléter les angles des secteurs.',
              (f?: any) => row(...nm.map((t?: any, i?: any) => `${t} : ${f(S.A[i])}°`)),
              nm.map((t?: any, i?: any) => `${e[i]} × ${nf(z3(360 / S.n))} = ${S.A[i]}°`).join('<br>')
            ),
            "Multiplier chaque effectif par l'angle d'un élève."
          ),
          H(N('Quelle est la somme des quatre angles ?', 360, `${S.A.join(' + ')} = 360°`, { unit: '°' }), 'Cela permet de vérifier les calculs.')
        ]
      };
    },
    2
  );
  pbk(
    'x_randocarte',
    'Préparer une randonnée',
    '🗺️',
    c5,
    () => {
      const a: any = R(4, 9),
        b: any = R(5, 12),
        T: any = (a + b) * 0.25,
        h: any = pick([2, 4, 6]);
      return {
        intro: cz(`Sur une carte à l'échelle {1|25 000}, le chemin du parking au lac mesure ${a} cm et le chemin du lac au refuge mesure ${b} cm.`),
        parts: [
          H(N('Quelle distance réelle, en m, représente 1 cm sur la carte ?', 250, '25 000 cm = 250 m', { unit: 'm' }), '1 m = 100 cm'),
          H(
            N('Quelle est la distance réelle du parking au lac, en m ?', 250 * a, `${a} × 250 = ${nf(250 * a)} m`, { unit: 'm' }),
            'Multiplier par la distance pour 1 cm.'
          ),
          H(
            N(
              "Quelle est la longueur totale jusqu'au refuge, en km ?",
              T,
              `${a} + ${b} = ${a + b} cm<br>${a + b} × 250 = ${nf((a + b) * 250)} m = ${nf(T)} km`,
              { unit: 'km' }
            ),
            'Ajouter les deux longueurs de la carte.'
          ),
          H(
            N(
              `Le refuge est à ${h} km d'un village. Quelle est cette distance sur la carte, en cm ?`,
              h * 4,
              `${h} km = ${nf(h * 1000)} m<br>{${nf(h * 1000)}|250} = ${h * 4} cm`,
              { unit: 'cm' }
            ),
            'Diviser par la distance pour 1 cm.'
          )
        ]
      };
    },
    2
  );
  pbk(
    'x_coffret',
    'Fabriquer un coffret en carton',
    '🎁',
    c5,
    () => {
      const a: any = R(12, 20),
        b: any = R(8, 11),
        c: any = R(5, 9),
        t: any = 2 * (a * b + b * c + a * c);
      return {
        intro: cz(`On fabrique un coffret fermé en forme de pavé droit. Il mesure ${a} cm de longueur, ${b} cm de largeur et ${c} cm de hauteur.`),
        parts: [
          H(N('Combien de rectangles contient son patron ?', 6, 'Un pavé droit a 6 faces.'), 'Une par face du solide.'),
          H(
            MM(
              "Calculer l'aire des faces.",
              (f?: any) => row(`dessus : ${f(a * b)} cm²`, `avant : ${f(a * c)} cm²`, `côté : ${f(b * c)} cm²`),
              `${a} × ${b} = ${a * b}<br>${a} × ${c} = ${a * c}<br>${b} × ${c} = ${b * c}`
            ),
            'Longueur × largeur pour chaque rectangle.'
          ),
          H(N("Quelle est l'aire totale du patron ?", t, `2 × (${a * b} + ${a * c} + ${b * c}) = ${t} cm²`, { unit: 'cm²' }), 'Chaque face existe en double.'),
          H(
            N(
              'On colle un ruban sur toutes les arêtes. Quelle longueur de ruban faut-il ?',
              4 * (a + b + c),
              `4 × (${a} + ${b} + ${c}) = ${4 * (a + b + c)} cm`,
              { unit: 'cm' }
            ),
            'Il y a 4 arêtes de chaque longueur.'
          )
        ]
      };
    },
    2
  );
  Object.assign(PB, {
    c_divdec: 'x_bouteilles',
    c_eq5: 'x_cadenas5',
    c_ineg: 'x_tipi',
    c_quadpart: 'x_cadre',
    c_symc: 'x_carrelage5',
    c_circ: 'x_enquete5',
    c_echelle: 'x_randocarte',
    c_patron: 'x_coffret'
  });
})();
ex('x_trousses', 'Préparer des lots pour un tournoi', '🏅', ['cinquieme'], () => {
  const k: any = R(6, 15),
    a: any = R(3, 8),
    b: any = R(2, 9) + (a === 5 ? 1 : 0),
    p: any = pr(),
    x: any = V('x');
  return {
    intro: cz(`Pour un tournoi, une association prépare ${k} lots identiques. Chaque lot contient une gourde à ${a} € et une serviette à ${b} €.`),
    parts: [
      H(
        Mq(
          "Calculer le prix d'un lot, puis le prix de tous les lots.",
          (f?: any) => row(`un lot : ${f(a + b)} €`, `tous les lots : ${f(k * (a + b))} €`),
          `${a} + ${b} = ${a + b}<br>${k} × ${a + b} = ${k * (a + b)}`
        ),
        'Commencer par ajouter les deux prix.'
      ),
      H(
        Mq(
          'Calculer séparément le prix des gourdes et celui des serviettes, puis le total.',
          (f?: any) => row(`gourdes : ${f(k * a)} €`, `serviettes : ${f(k * b)} €`, `total : ${f(k * (a + b))} €`),
          `${k} × ${a} = ${k * a}<br>${k} × ${b} = ${k * b}<br>${k * a} + ${k * b} = ${k * (a + b)}`
        ),
        `Il y a ${k} gourdes et ${k} serviettes.`
      ),
      H(
        Qq(
          'Quelle égalité ces deux calculs montrent-ils ?',
          `${k} × (${a} + ${b}) = ${k} × ${a} + ${k} × ${b}`,
          [`${k} × (${a} + ${b}) = ${k} × ${a} + ${b}`, `${k} × (${a} + ${b}) = ${k} + ${a} × ${b}`],
          `Le facteur ${k} multiplie les deux termes de la somme.`
        ),
        'Comparer les deux méthodes.'
      ),
      H(
        Qq(
          `Le prix d'une serviette change. On le note _x. Quelle expression donne le prix total, en euros ?`,
          `${k * a} + ${k}_x`,
          [`${k * a} + _x`, `${k * a}_x`],
          `${k}(${a} + _x) = ${k} × ${a} + ${k} × _x = ${k * a} + ${k}_x`
        ),
        'Développer en multipliant chaque terme.'
      )
    ]
  };
});
EX.x_trousses.dif = 2;
PB.b_devfact = (PB.b_devfact || '') + ' x_trousses';
