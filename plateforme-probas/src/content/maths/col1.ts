/* Contenu migré depuis Maths en série (src/col1.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { Nq, Qq, Vq, Mq, s_, NN, Cq, PTSn, Oq } from './lyc0';
import { rnd, R, nf, pick, gcd, FR, PRENOMS } from './content';
import { NF_ } from './nouveau';
import { row, some, svg, ln, INK } from './figures';
import { F, pr } from './brevet';
import { D_ } from './cours';
import { rc, K, CL, tt, poly_, ci } from './film';
import { ex, EX, H } from './exos';
import { cz } from './texte';
import { PB } from './problemes';
/* ===== V11 : notions de 6e et de 5e ===== */
export const C6: any = {}; // dessins partagés avec les schémas
(() => {
  const N: any = Nq,
    Q: any = Qq,
    W: any = Vq,
    MM: any = Mq,
    s: any = s_,
    z2: any = (v?: any) => rnd(v, 2),
    z3: any = (v?: any) => rnd(v, 4),
    dec: any = (a?: any, b?: any, k?: any) => rnd(R(a * 10 ** k, b * 10 ** k) / 10 ** k, k);
  const EU: any = (v?: any) => (Number.isInteger(v) ? nf(v) : v.toFixed(2).replace('.', ',')) + ' €';
  const dn: any = (a?: any, b?: any, k?: any) => {
    let v: any;
    do v = dec(a, b, k);
    while (k && Number.isInteger(rnd(v * 10 ** (k - 1), 4)));
    return v;
  };
  /* ---------- Arrondir et encadrer ---------- */
  const arr: any = () => {
    let v: any;
    do v = dn(1, 90, 2);
    while (rnd(v * 100, 0) % 10 === 5 || rnd(v * 100, 0) % 100 === 50);
    return v;
  };
  NF_('c_arrond', '1111222333', [
    () => {
      const v: any = arr();
      return N(
        `Arrondir ${nf(v)} à l'unité.`,
        Math.round(v),
        `${nf(v)} est entre ${Math.floor(v)} et ${Math.floor(v) + 1}. Il est plus proche de ${Math.round(v)}.`
      );
    },
    () => {
      const v: any = arr(),
        a: any = Math.floor(v);
      return MM(
        `Encadrer ${nf(v)} entre deux nombres entiers qui se suivent.`,
        (f?: any) => row(`${f(a)} &lt; ${nf(v)} &lt; ${f(a + 1)}`),
        `La partie entière de ${nf(v)} est ${a}.`
      );
    },
    () => {
      const v: any = arr(),
        a: any = Math.floor(v),
        b: any = Math.round(v);
      return W(`${nf(v)} est plus proche de ${a} que de ${a + 1}.`, a === b, `Le chiffre des dixièmes est ${Math.floor(rnd(v * 10, 2)) % 10}.`);
    },
    () => {
      const v: any = arr(),
        r: any = rnd(Math.round(rnd(v * 10, 3)) / 10, 1);
      return N(
        `Arrondir ${nf(v)} au dixième.`,
        r,
        `Le chiffre des centièmes est ${rnd(v * 100, 0) % 10} : on arrondit ${rnd(v * 100, 0) % 10 < 5 ? 'en dessous' : 'au-dessus'}.`
      );
    },
    () => {
      const v: any = arr(),
        a: any = rnd(Math.floor(rnd(v * 10, 3)) / 10, 1);
      return MM(
        `Encadrer ${nf(v)} au dixième.`,
        (f?: any) => row(`${f(a)} &lt; ${nf(v)} &lt; ${f(rnd(a + 0.1, 1))}`),
        `On garde un seul chiffre après la virgule, puis on ajoute un dixième.`
      );
    },
    () => {
      const a: any = R(1, 30),
        k: any = R(1, 8) / 10,
        u: any = rnd(a + k, 1),
        w: any = rnd(u + 0.1, 1),
        ok: any = rnd(u + R(2, 8) / 100, 2);
      return Q(
        `Quel nombre est compris entre ${nf(u)} et ${nf(w)} ?`,
        nf(ok),
        [nf(rnd(u - 0.03, 2)), nf(rnd(w + 0.02, 2)), nf(rnd(a + k / 10, 2))].filter((t?: any) => t !== nf(ok)),
        `${nf(u)} = ${nf(u)}0 et ${nf(w)} = ${nf(w)}0. Entre les deux, il y a ${nf(ok)}.`.replace(/(\d+)0 /g, (m?: any, d?: any) => (/,/.test(m) ? m : m))
      );
    },
    () => {
      const v: any = rnd(R(1100, 9890) / 1000 + 0.001, 3),
        r: any = rnd(Math.round(v * 100) / 100, 2);
      return rnd(v * 1000, 0) % 10 === 5 || rnd(v * 1000, 0) % 10 === 0
        ? F.c_arrond[6]()
        : N(
            `Arrondir ${nf(v)} au centième.`,
            r,
            `Le chiffre des millièmes est ${rnd(v * 1000, 0) % 10} : on arrondit ${rnd(v * 1000, 0) % 10 < 5 ? 'en dessous' : 'au-dessus'}.`
          );
    },
    () => {
      const a: any = R(3, 9),
        b: any = R(11, 29),
        p: any = rnd(b + pick([-0.1, 0.1, 0.2, -0.2]), 1);
      return Q(
        `Un article coûte ${nf(p)} €. On en achète ${a}. Quel calcul donne un bon ordre de grandeur du prix total ?`,
        `${a} × ${b}`,
        [`${a} × ${b * 10}`, `${a} + ${b}`],
        `${nf(p)} est proche de ${b}.`
      );
    },
    () => {
      const v: any = R(12, 60),
        k: any = pick([3, 7, 6]),
        e: any = v / k;
      return v % k === 0 || Math.abs(((e * 100) % 1) - 0.5) < 0.02
        ? F.c_arrond[8]()
        : N(
            `Le quotient de ${v} par ${k} est environ ${nf(rnd(Math.floor(e * 1e4) / 1e4, 4))}. L'arrondir au centième.`,
            rnd(e, 2),
            `On garde deux chiffres après la virgule et on regarde le troisième.`
          );
    },
    () => {
      const v: any = arr(),
        q: any = pr(),
        r: any = Math.round(v),
        t: any = Math.floor(v) === r ? r + 1 : r - 1;
      return Q(
        `${q} arrondit ${nf(v)} à l'unité et trouve ${t}. Que faut-il répondre ?`,
        `C'est faux : ${nf(v)} est plus proche de ${r}.`,
        ["C'est juste.", `C'est faux : le résultat est ${nf(rnd(v, 1))}.`],
        `Le chiffre des dixièmes est ${Math.floor(rnd(v * 10, 2)) % 10}.`
      );
    }
  ]);
  NN('c_arrond', {
    p: () => {
      const v: any = arr(),
        a: any = Math.floor(v),
        d: any = Math.floor(rnd(v * 10, 2)) % 10;
      return [
        `Arrondir ${nf(v)} à l'unité.`,
        [
          s(`[[${nf(v)}]] est entre § et ${a + 1}`, 'Quel est le nombre entier juste au-dessous ?', a, "C'est la partie entière."),
          s(`Chiffre des dixièmes : §`, 'Quel est le premier chiffre après la virgule ?', d, 'Lire juste après la virgule.'),
          s(
            `[[${d}]] est § 5`,
            'Que peut-on dire de ce chiffre ?',
            d < 5 ? ['plus petit que', 'plus grand ou égal à'] : ['plus grand ou égal à', 'plus petit que'],
            'Comparer avec 5.'
          ),
          s(
            `Arrondi de [[${nf(v)}]] : §`,
            "Quel est l'arrondi à l'unité ?",
            Math.round(v),
            d < 5 ? 'On garde le nombre du dessous.' : 'On prend le nombre du dessus.'
          )
        ]
      ];
    },
    v: ["L'arrondi de 7,2 à l'unité est 7.", "L'arrondi de 3,48 au dixième est 3,5.", '12,6 est compris entre 12 et 13.'],
    f: [
      ["L'arrondi de 5,8 à l'unité est 5.", '5,8 est plus proche de 6.'],
      ["Arrondir au dixième, c'est garder deux chiffres après la virgule.", 'On garde un seul chiffre après la virgule.'],
      ['Le nombre 4,37 est compris entre 4,4 et 4,5.', 'Il est compris entre 4,3 et 4,4.']
    ],
    r: [
      ["à l'unité", 'aucun chiffre après la virgule'],
      ['au dixième', 'un chiffre après la virgule'],
      ['au centième', 'deux chiffres après la virgule'],
      ['≈', 'environ égal à']
    ],
    o: ['Repérer le chiffre à garder', 'Regarder le chiffre juste après', 'Comparer ce chiffre avec 5', "Écrire l'arrondi"]
  });
  D_('c_arrond', {
    l: '3,7 est plus proche de 4 que de 3.',
    d: [
      "*Encadrer* un nombre, c'est le placer {{entre deux autres nombres}}.",
      "L'*arrondi* d'un nombre est le nombre {{le plus proche}} de lui, avec la précision demandée.",
      'Un *ordre de grandeur* est un résultat approché, {{facile à calculer}} de tête.'
    ],
    r: [
      "On regarde le chiffre {{juste après}} celui que l'on garde.",
      "S'il est 0, 1, 2, 3 ou 4, on arrondit {{en dessous}}.",
      "S'il est 5, 6, 7, 8 ou 9, on arrondit {{au-dessus}}.",
      'Le signe ≈ se lit {{« environ égal à »}}.'
    ],
    m: ["Repérer le chiffre que l'on garde.", 'Regarder le chiffre qui le suit.', 'Arrondir en dessous ou au-dessus.'],
    ex: [
      "Arrondir 8,47 à l'unité, puis au dixième.",
      "À l'unité : le chiffre des dixièmes est 4, donc 8,47 ≈ 8.",
      'Au dixième : le chiffre des centièmes est 7, donc 8,47 ≈ 8,5.'
    ]
  });
  /* ---------- Multiplier par 10, 100, 0,1… ---------- */
  const P10: any = [10, 100, 1000],
    PD: any = [0.1, 0.01, 0.001];
  NF_('c_dixieme', '1111222333', [
    () => {
      const v: any = dn(1, 60, R(1, 2)),
        k: any = pick(P10);
      return N(`Calculer ${nf(v)} × ${nf(k)}.`, rnd(v * k, 3), `Chaque chiffre prend une valeur ${nf(k)} fois plus grande : ${nf(rnd(v * k, 3))}.`);
    },
    () => {
      const v: any = R(12, 980),
        k: any = pick([10, 100]);
      return N(`Calculer le quotient de ${v} par ${k}.`, rnd(v / k, 3), `Chaque chiffre prend une valeur ${k} fois plus petite : ${nf(rnd(v / k, 3))}.`);
    },
    () => {
      const v: any = R(3, 90),
        i: any = R(0, 1);
      return Q(
        `Multiplier un nombre par ${nf(PD[i])}, c'est comme le…`,
        `diviser par ${P10[i]}`,
        [`multiplier par ${P10[i]}`, `diviser par ${nf(PD[i])}`],
        `${nf(PD[i])} est ${i ? 'un centième' : 'un dixième'}.`
      );
    },
    () => {
      const v: any = R(3, 480),
        i: any = R(0, 1);
      return N(`Calculer ${v} × ${nf(PD[i])}.`, rnd(v * PD[i], 4), `C'est ${v} divisé par ${P10[i]} : ${nf(rnd(v * PD[i], 4))}.`);
    },
    () => {
      const v: any = dn(1, 90, 1),
        k: any = pick([0.1, 0.01]);
      return N(`Calculer ${nf(v)} × ${nf(k)}.`, rnd(v * k, 4), `C'est ${nf(v)} divisé par ${1 / k} : ${nf(rnd(v * k, 4))}.`);
    },
    () => {
      const v: any = R(11, 99),
        i: any = R(0, 2);
      return MM(
        'Compléter.',
        (f?: any) => row(`${v} × 0,1 = ${f(v / 10)}`, `${v} × 0,01 = ${f(v / 100)}`, `${v} × 0,001 = ${f(v / 1000)}`),
        'Chaque résultat est dix fois plus petit que le précédent.'
      );
    },
    () => {
      const v: any = dn(1, 20, 2),
        k: any = pick([10, 100, 1000]);
      return Q(
        `Quel nombre complète l'égalité ${nf(v)} × … = ${nf(rnd(v * k, 3))} ?`,
        nf(k),
        [10, 100, 1000, 0.1].filter((t?: any) => t !== k).map((t?: any) => nf(t)),
        `Le résultat est ${nf(k)} fois plus grand que ${nf(v)}.`
      );
    },
    () => {
      const e: any = R(5, 60),
        n: any = pick([100, 1000]),
        g: any = rnd(e / n, 4);
      return N(
        `Une feuille de papier a une épaisseur de 0,1 mm. Quelle est l'épaisseur, en mm, d'une pile de ${e * 10} feuilles ?`,
        e,
        `${e * 10} × 0,1 = ${e} mm`,
        { unit: 'mm' }
      );
    },
    () => {
      const a: any = R(2, 9),
        b: any = R(2, 9),
        p: any = a * b;
      return MM(
        `Sachant que ${a} × ${b} = ${p}, compléter.`,
        (f?: any) => row(`${a} × ${nf(b / 10)} = ${f(z3(p / 10))}`, `${nf(a / 10)} × ${nf(b / 10)} = ${f(z3(p / 100))}`),
        `${nf(b / 10)} = ${b} × 0,1, donc le résultat est dix fois plus petit que ${p}.`
      );
    },
    () => {
      const v: any = R(20, 90),
        q: any = pr();
      return Q(
        `${q} dit : « Quand on multiplie, on trouve toujours un nombre plus grand. » Quel calcul montre que c'est faux ?`,
        `${v} × 0,1 = ${nf(v / 10)}`,
        [`${v} × 10 = ${v * 10}`, `${v} × 1 = ${v}`].slice(0, 2),
        `${nf(v / 10)} est plus petit que ${v}.`
      );
    }
  ]);
  NN('c_dixieme', {
    p: () => {
      const v: any = R(12, 95),
        i: any = R(0, 1);
      return [
        `Calculer ${v} × ${nf(PD[i])}.`,
        [
          s(
            `${nf(PD[i])} se lit §`,
            'Comment lit-on ce nombre ?',
            i ? ['un centième', 'un dixième'] : ['un dixième', 'un centième'],
            'Compter les chiffres après la virgule.'
          ),
          s(
            `Multiplier par ${nf(PD[i])}, c'est diviser par §`,
            'Par quel nombre faut-il diviser ?',
            P10[i],
            `Il faut ${P10[i]} ${i ? 'centièmes' : 'dixièmes'} pour faire une unité.`
          ),
          s(`{[[${v}]]|[[${P10[i]}]]} = §`, 'Quel est le résultat ?', v / P10[i], 'Les chiffres prennent une valeur plus petite.'),
          s(`Le résultat est § que [[${v}]]`, 'Comparer avec le nombre de départ.', ['plus petit', 'plus grand'], '0,1 et 0,01 sont plus petits que 1.')
        ]
      ];
    },
    v: ["Multiplier par 0,1, c'est diviser par 10.", '3,25 × 100 = 325', '0,01 est égal à un centième.'],
    f: [
      ['4,5 × 10 = 4,50', '4,5 × 10 = 45'],
      ["Multiplier par 0,01, c'est multiplier par 100.", "C'est diviser par 100."],
      ['Une multiplication donne toujours un nombre plus grand.', 'Multiplier par 0,1 donne un nombre dix fois plus petit.']
    ],
    r: [
      ['× 0,1', 'diviser par 10'],
      ['× 0,01', 'diviser par 100'],
      ['× 0,001', 'diviser par 1 000'],
      ['× 10', 'dix fois plus grand']
    ],
    o: ['Lire le nombre qui multiplie', 'Dire si le résultat sera plus grand ou plus petit', 'Changer la valeur de chaque chiffre', 'Vérifier le résultat']
  });
  D_('c_dixieme', {
    l: 'Multiplier par 0,1 : chaque chiffre vaut dix fois moins.',
    d: [
      "Un *dixième* se note 0,1. C'est l'unité partagée {{en dix parts égales}}.",
      "Un *centième* se note 0,01. C'est l'unité partagée {{en cent parts égales}}."
    ],
    r: [
      'Multiplier par 10, 100 ou 1 000 donne un nombre {{10, 100 ou 1 000 fois}} plus grand.',
      "Multiplier par 0,1, c'est {{diviser par dix}}.",
      "Multiplier par 0,01, c'est {{diviser par cent}}.",
      "Multiplier par 0,001, c'est {{diviser par mille}}."
    ],
    m: [
      'Dire si le résultat sera plus grand ou plus petit.',
      'Changer la valeur de chaque chiffre dans le tableau de numération.',
      'Ajouter ou enlever des zéros si besoin.'
    ],
    ex: ['Calculer 45 × 0,1, puis 3,6 × 100.', "45 × 0,1, c'est 45 divisé par 10 : 4,5", '3,6 × 100 = 360']
  });
  /* ---------- La fraction, un quotient ---------- */
  const QU: any = () => {
    const b: any = R(2, 9);
    let a: any;
    do a = R(2, 30);
    while (gcd(a, b) !== 1);
    return [a, b];
  };
  NF_('c_quot', '1111222333', [
    () => {
      const [a, b]: any = QU();
      return Q(
        `On partage ${a} L de jus en ${b} parts égales. Quelle fraction donne la quantité d'une part, en litres ?`,
        `{${a}|${b}}`,
        [`{${b}|${a}}`, `{1|${a + b}}`],
        `C'est le quotient de ${a} par ${b}.`
      );
    },
    () => {
      const [a, b]: any = QU();
      return N(`Compléter : ${b} × {${a}|${b}} = …`, a, `{${a}|${b}} est le nombre qui, multiplié par ${b}, donne ${a}.`);
    },
    () => {
      const b: any = pick([2, 4, 5, 10]),
        a: any = pick([1, 3, 7, 9, 11, 13]);
      return N(`Écrire {${a}|${b}} sous forme décimale.`, rnd(a / b, 3), `On divise ${a} par ${b} : ${nf(rnd(a / b, 3))}.`);
    },
    () => {
      const b: any = R(2, 9),
        k: any = R(2, 9),
        v: any = alea() < 0.6,
        a: any = v ? b * k : b * k + 1;
      return W(`{${a}|${b}} est un nombre entier.`, v, v ? `${a} = ${b} × ${k}, donc {${a}|${b}} = ${k}.` : `${a} n'est pas dans la table de ${b}.`);
    },
    () => {
      const [a, b]: any = QU();
      return MM(
        `Compléter la multiplication à trou avec une fraction.`,
        (f?: any) => row(`${b} × {${f(a)}|${f(b)}} = ${a}`.replace(/\{(.*)\|(.*)\} = /, (m?: any, x?: any, y?: any) => `${FR(x, y)} = `)),
        `Le nombre qui, multiplié par ${b}, donne ${a} est {${a}|${b}}.`
      );
    },
    () => {
      const L: any = [
        ['{1|3}', 0],
        ['{3|4}', 1],
        ['{2|7}', 0],
        ['{7|2}', 1],
        ['{5|6}', 0],
        ['{9|10}', 1],
        ['{4|9}', 0],
        ['{6|5}', 1]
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
        'Cocher les fractions qui sont des nombres décimaux.',
        g.map((z?: any) => z[0]),
        b.map((z?: any) => z[0]),
        'Pour les autres, la division ne se termine jamais.'
      );
    },
    () => {
      const b: any = R(2, 6),
        e: any = R(1, 4),
        r: any = R(1, b - 1),
        a: any = b * e + r;
      return MM(
        `Encadrer {${a}|${b}} entre deux nombres entiers qui se suivent.`,
        (f?: any) => row(`${f(e)} &lt; ${FR(a, b)} &lt; ${f(e + 1)}`),
        `${b} × ${e} = ${b * e} et ${b} × ${e + 1} = ${b * e + b}. Le nombre ${a} est entre les deux.`
      );
    },
    () => {
      const b: any = pick([4, 5, 8, 10]),
        a: any = pick([3, 6, 7, 9]);
      return N(
        `Un ruban de ${a} m est coupé en ${b} morceaux égaux. Quelle est la longueur d'un morceau, en mètres ?`,
        rnd(a / b, 3),
        `{${a}|${b}} = ${nf(rnd(a / b, 3))} m`,
        { unit: 'm' }
      );
    },
    () => {
      const [a, b]: any = QU(),
        k: any = b * R(2, 4);
      return N(
        `${b} cahiers identiques coûtent ${a} €. Combien coûtent ${k} cahiers ?`,
        (a * k) / b,
        `Un cahier coûte {${a}|${b}} €. ${k} cahiers, c'est ${k / b} fois ${b} cahiers : ${k / b} × ${a} = ${(a * k) / b} €.`,
        { unit: '€' }
      );
    },
    () => {
      const q: any = pr();
      let a: any, b: any;
      do [a, b] = QU();
      while (a % 10 === 0 || a < b);
      return Q(
        `${q} partage ${a} € entre ${b} personnes et écrit : « Chaque personne reçoit {${b}|${a}} €. » Que faut-il répondre ?`,
        `C'est faux : chaque personne reçoit {${a}|${b}} €.`,
        ["C'est juste.", `C'est faux : chaque personne reçoit ${a - b} €.`],
        `La somme à partager est ${a} : c'est le numérateur.`
      );
    }
  ]);
  NN('c_quot', {
    p: () => {
      const b: any = pick([4, 5]),
        a: any = pick([3, 7, 9]);
      return [
        `On partage ${a} kg de farine en ${b} sachets identiques. Quelle est la masse d'un sachet ?`,
        [
          s(`On partage § kg`, 'Quelle quantité est partagée ?', a, "C'est le numérateur."),
          s(`en § parts égales`, 'Combien y a-t-il de sachets ?', b, "C'est le dénominateur."),
          s(`Masse d'un sachet : §`, 'Quelle fraction donne la masse, en kg ?', [`{${a}|${b}}`, `{${b}|${a}}`], 'Quantité partagée sur nombre de parts.'),
          s(`{[[${a}]]|[[${b}]]} = § kg`, 'Quelle est son écriture décimale ?', rnd(a / b, 2), `Diviser ${a} par ${b}.`)
        ]
      ];
    },
    v: ['{3|4} est le quotient de 3 par 4.', '5 × {2|5} = 2', '{12|3} est un nombre entier.'],
    f: [
      ['{3|4} est le quotient de 4 par 3.', "C'est le quotient de 3 par 4."],
      ['{1|3} est égal à 0,3.', '3 × 0,3 = 0,9 et non 1.'],
      ['Une fraction est toujours plus petite que 1.', '{7|2} est égal à 3,5.']
    ],
    r: [
      ['numérateur', 'quantité partagée'],
      ['dénominateur', 'nombre de parts'],
      ['{6|2}', 'nombre entier'],
      ['{1|2}', '0,5']
    ],
    o: ['Repérer la quantité à partager', 'Repérer le nombre de parts', 'Écrire la fraction', "Donner l'écriture décimale si elle existe"]
  });
  D_('c_quot', {
    l: '3 bandes partagées entre 4 personnes : chacune reçoit {3|4} de bande.',
    d: [
      'Le *quotient* de a par b est le nombre qui, {{multiplié par b}}, donne a.',
      'La *fraction* {a|b} est {{le quotient de a par b}}. Le nombre b ne peut pas être 0.',
      'Le nombre du haut est le *numérateur*. Le nombre du bas est {{le dénominateur}}.'
    ],
    r: [
      'b × {a|b} = {{a, le numérateur}}. Par exemple : 4 × {3|4} = 3.',
      'Une fraction peut être {{un nombre entier}}, comme {8|2} = 4.',
      'Elle peut être un nombre décimal, comme {3|4} = 0,75, ou {{ne pas être décimale}}, comme {1|3}.'
    ],
    m: ['Écrire la quantité partagée au numérateur.', 'Écrire le nombre de parts au dénominateur.', 'Diviser pour trouver une écriture décimale.'],
    ex: ["Partager 7 L d'eau entre 4 bouteilles identiques.", 'Une bouteille contient {7|4} L.', '{7|4} = 1,75', 'Vérification : 4 × 1,75 = 7']
  });
  /* ---------- Opérations simples sur les fractions ---------- */
  const FD: any = () => {
    const d: any = R(3, 12),
      a: any = R(1, d - 1),
      b: any = R(1, d - 1);
    return [a, b, d];
  };
  const bar6: any = (n?: any, d?: any, c: any = 0) =>
    svg(
      300,
      44,
      PTSn(Math.max(d, n), (k?: any) => rc(10 + (k * 280) / Math.max(d, n), 6, 280 / Math.max(d, n), 32, k < n ? K[1] : CL[0], 1, 2, K[0])).join(''),
      'Bande partagée',
      300
    );
  NF_('c_frac6', '1111222333', [
    () => {
      const [a, b, d]: any = FD();
      return MM(`Calculer {${a}|${d}} + {${b}|${d}}.`, (f?: any) => row(FR(f(a + b), d)), `On ajoute des parts de même taille : ${a} + ${b} = ${a + b}.`);
    },
    () => {
      let [a, b, d]: any = FD();
      if (a === b) a = a > 1 ? a - 1 : a + 1;
      if (a < b) [a, b] = [b, a];
      return MM(`Calculer {${a}|${d}} − {${b}|${d}}.`, (f?: any) => row(FR(f(a - b), d)), `On enlève des parts de même taille : ${a} − ${b} = ${a - b}.`);
    },
    () => {
      const d: any = R(4, 10),
        a: any = R(1, d - 1);
      return MM(
        'Quelle fraction de la bande est colorée ? Et quelle fraction manque-t-il pour faire 1 ?',
        (f?: any) => row(`colorée : ${FR(f(a), d)}`, `il manque : ${FR(f(d - a), d)}`),
        `La bande entière est {${d}|${d}} = 1.`,
        { fig: bar6(a, d) }
      );
    },
    () => {
      const d: any = R(3, 9),
        n: any = R(1, 5),
        k: any = R(2, 6);
      return MM(`Calculer ${k} × {${n}|${d}}.`, (f?: any) => row(FR(f(k * n), d)), `${k} fois ${n} parts font ${k * n} parts.`);
    },
    () => {
      const d: any = R(2, 5),
        m: any = R(2, 3),
        a: any = R(1, d - 1),
        b: any = R(1, d * m - 1);
      return MM(
        `Calculer {${a}|${d}} + {${b}|${d * m}}.`,
        (f?: any) => row(`${FR(a, d)} = ${FR(f(a * m), d * m)}`, `somme : ${FR(f(a * m + b), d * m)}`),
        `On écrit les deux fractions avec le dénominateur ${d * m}.`
      );
    },
    () => {
      const e: any = R(1, 4),
        d: any = R(2, 9),
        a: any = R(1, d - 1);
      return MM(
        `Écrire ${e} + {${a}|${d}} sous la forme d'une seule fraction.`,
        (f?: any) => row(`${e} = ${FR(f(e * d), d)}`, `${e} + ${FR(a, d)} = ${FR(f(e * d + a), d)}`),
        `${e} unité${e > 1 ? 's' : ''}, c'est ${e} × ${d} = ${e * d} parts.`
      );
    },
    () => {
      const [a, b, d]: any = FD(),
        v: any = alea() < 0.5;
      return W(
        v ? `{${a}|${d}} + {${b}|${d}} = {${a + b}|${d}}` : `{${a}|${d}} + {${b}|${d}} = {${a + b}|${2 * d}}`,
        v,
        'On ajoute les numérateurs. Le dénominateur, qui donne la taille des parts, ne change pas.'
      );
    },
    () => {
      const d: any = pick([8, 10, 12]),
        a: any = R(1, 4),
        b: any = R(1, d - a - 1);
      return MM(
        `${pr()} mange {${a}|${d}} d'une tarte, puis {${b}|${d}}. Quelle fraction de la tarte reste-t-il ?`,
        (f?: any) => row(FR(f(d - a - b), d)),
        `Mangé : {${a + b}|${d}}. Reste : {${d}|${d}} − {${a + b}|${d}} = {${d - a - b}|${d}}`
      );
    },
    () => {
      const k: any = R(3, 8),
        t: any = pick([
          [3, 4],
          [1, 2],
          [2, 5],
          [1, 4],
          [3, 10]
        ]);
      return N(
        `Une bouteille contient {${t[0]}|${t[1]}} L. Combien de litres contiennent ${k} bouteilles ? Donner l'écriture décimale.`,
        rnd((k * t[0]) / t[1], 3),
        `${k} × {${t[0]}|${t[1]}} = {${k * t[0]}|${t[1]}} = ${nf(rnd((k * t[0]) / t[1], 3))} L`,
        { unit: 'L' }
      );
    },
    () => {
      const q: any = pr(),
        [a, b, d]: any = FD();
      return Q(
        `${q} écrit {${a}|${d}} + {${b}|${d}} = {${a + b}|${2 * d}}. Quelle est l'erreur ?`,
        "Les dénominateurs ne s'ajoutent pas.",
        ['Il fallait multiplier les numérateurs.', "Il n'y a pas d'erreur."],
        `Le résultat est {${a + b}|${d}}.`
      );
    }
  ]);
  NN('c_frac6', {
    p: () => {
      const d: any = R(2, 4),
        m: any = pick([2, 3]),
        a: any = R(1, d - 1),
        b: any = R(1, d * m - 1),
        D: any = d * m;
      return [
        `Calculer {${a}|${d}} + {${b}|${D}}.`,
        [
          s(`Dénominateur commun : §`, `${D} est un multiple de ${d}. Quel dénominateur choisir ?`, D, 'Prendre le plus grand des deux.'),
          s(`{[[${a}]]|${d}} = {§|${D}}`, `Quel est le nouveau numérateur ?`, a * m, `Multiplier par ${m} en haut et en bas.`),
          s(`[[${a * m}]] + [[${b}]] = §`, 'Quelle est la somme des numérateurs ?', a * m + b, 'On ajoute les parts.'),
          s('Le résultat est §', 'Quel est le résultat ?', [`{${a * m + b}|${D}}`, `{${a * m + b}|${D + d}}`], 'Le dénominateur ne change pas.')
        ]
      ];
    },
    v: ['{2|7} + {3|7} = {5|7}', '3 × {2|5} = {6|5}', '{8|8} est égal à 1.'],
    f: [
      ['{1|4} + {1|4} = {2|8}', "{1|4} + {1|4} = {2|4}, c'est-à-dire {1|2}."],
      ['3 × {2|5} = {6|15}', '3 × {2|5} = {6|5}'],
      ['Pour ajouter {1|2} et {1|4}, on ajoute tout de suite 1 et 1.', "On écrit d'abord {1|2} = {2|4}."]
    ],
    r: [
      ['{1|2} + {1|4}', '{3|4}'],
      ['1 − {1|4}', '{3|4} aussi'.replace(' aussi', '')],
      ['{1|2} + {1|2}', '1'],
      ['5 × {1|4}', '{5|4}']
    ]
      .filter((_?: any, i?: any) => i !== 1)
      .concat([['1 − {1|3}', '{2|3}']]),
    o: ['Regarder les dénominateurs', 'Écrire les fractions avec le même dénominateur', 'Ajouter les numérateurs', 'Garder le dénominateur']
  });
  D_('c_frac6', {
    l: '{2|5} + {1|5} = {3|5} : on ajoute des parts de même taille.',
    d: [
      'Deux fractions ont le *même dénominateur* quand leurs parts ont {{la même taille}}.',
      'Un *nombre mixte* est {{un nombre entier et une fraction}} : 2 + {1|3}.'
    ],
    r: [
      'Pour ajouter ou soustraire deux fractions de même dénominateur, on ajoute ou on soustrait {{les numérateurs}} et on garde {{le dénominateur}}.',
      "Si les dénominateurs sont différents, on écrit d'abord les fractions {{avec le même dénominateur}}.",
      'Pour multiplier une fraction par un nombre entier, on multiplie {{le numérateur seul}}.'
    ],
    m: ['Comparer les dénominateurs.', 'Si besoin, transformer une fraction.', 'Calculer avec les numérateurs et garder le dénominateur.'],
    ex: ['Calculer {1|3} + {5|6}, puis 4 × {2|7}.', '{1|3} = {2|6}', '{2|6} + {5|6} = {7|6}', '4 × {2|7} = {8|7}']
  });
  /* ---------- Aire du carré et du rectangle ---------- */
  const recF: any = (L?: any, l?: any, u: any = 'cm') => {
    const k: any = Math.min(190 / L, 96 / l);
    return svg(
      300,
      150,
      rc(60, 20, L * k, l * k, CL[1], 1, 0, K[1]) +
        tt(60 + (L * k) / 2, 20 + l * k + 20, `${nf(L)} ${u}`, K[0], 14) +
        tt(50, 25 + (l * k) / 2, `${nf(l)} ${u}`, K[0], 14, 1, 'end'),
      'Rectangle',
      300
    );
  };
  const carF: any = (L?: any) =>
    svg(
      300,
      24 + L.length * 22,
      L.map((r?: any, j?: any) =>
        [...r]
          .map(
            (c?: any, i?: any) =>
              `<rect x="${40 + i * 22}" y="${10 + j * 22}" width="22" height="22" fill="${c === '1' ? CL[2] : '#fff'}" stroke="${c === '1' ? K[2] : '#D6D3EE'}" stroke-width="1.5"/>`
          )
          .join('')
      ).join(''),
      'Figure sur un quadrillage',
      300
    );
  NF_('c_aire6', '1111222333', [
    () => {
      const w: any = R(4, 7),
        h: any = R(3, 4),
        L: any = PTSn(h, () => {
          const a: any = R(1, w);
          return '1'.repeat(a) + '0'.repeat(w - a);
        }),
        n: any = L.join('').split('1').length - 1;
      return N("Chaque carreau a une aire de 1 cm². Quelle est l'aire de la figure orange ?", n, `On compte ${n} carreaux.`, { unit: 'cm²', fig: carF(L) });
    },
    () => {
      const L: any = R(5, 14),
        l: any = R(2, L - 1);
      return N("Calculer l'aire de ce rectangle.", L * l, `${L} × ${l} = ${L * l} cm²`, { unit: 'cm²', fig: recF(L, l) });
    },
    () => {
      const c: any = R(3, 12);
      return N(`Un carré a des côtés de ${c} m. Quelle est son aire ?`, c * c, `${c} × ${c} = ${c * c} m²`, { unit: 'm²' });
    },
    () => {
      const L: any = R(4, 12),
        l: any = R(2, L - 1),
        p: any = alea() < 0.5;
      return Q(
        `Un rectangle mesure ${L} cm sur ${l} cm. Que calcule-t-on avec ${p ? `2 × (${L} + ${l})` : `${L} × ${l}`} ?`,
        p ? 'son périmètre' : 'son aire',
        [p ? 'son aire' : 'son périmètre', 'son volume'],
        p ? 'On ajoute les longueurs des quatre côtés.' : 'On compte les carrés de 1 cm de côté qui recouvrent le rectangle.'
      );
    },
    () => {
      const a: any = R(2, 60),
        [u, v]: any = pick([
          ['m²', 'dm²'],
          ['dm²', 'cm²']
        ]);
      return N(`Convertir ${a} ${u} en ${v}.`, a * 100, `1 ${u} = 100 ${v}, donc ${a} ${u} = ${a * 100} ${v}.`, { unit: v });
    },
    () => {
      const L: any = R(4, 12),
        l: any = R(2, 9),
        A: any = L * l;
      return N(
        `Un rectangle a une aire de ${A} cm². Sa longueur est ${Math.max(L, l)} cm. Quelle est sa largeur ?`,
        Math.min(L, l),
        `${Math.max(L, l)} × ${Math.min(L, l)} = ${A}`,
        { unit: 'cm' }
      );
    },
    () => {
      const L: any = dn(3, 9, 1),
        l: any = R(2, 6);
      return N(
        `Une chambre rectangulaire mesure ${nf(L)} m sur ${l} m. Quelle est l'aire du sol ?`,
        rnd(L * l, 2),
        `${nf(L)} × ${l} = ${nf(rnd(L * l, 2))} m²`,
        { unit: 'm²' }
      );
    },
    () => {
      const L: any = R(8, 14),
        l: any = R(6, 9),
        a: any = R(2, 4),
        b: any = R(2, 4);
      return MM(
        `Dans un rectangle de ${L} m sur ${l} m, on creuse un bassin rectangulaire de ${a} m sur ${b} m. Calculer l'aire qui reste.`,
        (f?: any) => row(`terrain : ${f(L * l)} m²`, `bassin : ${f(a * b)} m²`, `reste : ${f(L * l - a * b)} m²`),
        `${L} × ${l} = ${L * l}<br>${a} × ${b} = ${a * b}<br>${L * l} − ${a * b} = ${L * l - a * b}`
      );
    },
    () => {
      const L: any = R(3, 8),
        l: any = R(2, 5),
        p: any = pick([8, 12, 15, 20]);
      return N(
        `On pose du carrelage dans une cuisine de ${L} m sur ${l} m. Un mètre carré coûte ${p} €. Combien coûte le carrelage ?`,
        L * l * p,
        `Aire : ${L} × ${l} = ${L * l} m²<br>${L * l} × ${p} = ${L * l * p} €`,
        { unit: '€' }
      );
    },
    () => {
      const c: any = R(3, 9),
        q: any = pr();
      return Q(
        `${q} dit : « Un carré de ${c} cm de côté a une aire de ${4 * c} cm². » Que faut-il répondre ?`,
        `C'est faux : ${4 * c} cm est le périmètre.`,
        ["C'est juste.", `C'est faux : l'aire est ${2 * c} cm².`],
        `Aire : ${c} × ${c} = ${c * c} cm²`
      );
    }
  ]);
  NN('c_aire6', {
    p: () => {
      const L: any = R(5, 12),
        l: any = R(3, L - 1);
      return [
        `Calculer l'aire d'un rectangle de ${L} cm sur ${l} cm.`,
        [
          s(`Longueur : § cm`, 'Quelle est la longueur du rectangle ?', L, "C'est le plus grand côté."),
          s(`Largeur : § cm`, 'Quelle est la largeur ?', l, "C'est le plus petit côté."),
          s(`[[${L}]] × [[${l}]] = §`, 'Quel est le produit ?', L * l, 'Longueur × largeur'),
          s(`Aire : [[${L * l}]] §`, "Quelle est l'unité ?", ['cm²', 'cm'], 'Une aire se mesure avec des carrés.')
        ]
      ];
    },
    v: ["1 m² est l'aire d'un carré de 1 m de côté.", '1 dm² = 100 cm²', "L'aire d'un rectangle est longueur × largeur."],
    f: [
      ['1 m² = 10 dm²', '1 m² = 10 dm × 10 dm = 100 dm²'],
      ["L'aire se mesure en centimètres.", 'Elle se mesure en centimètres carrés.'],
      ['Deux rectangles de même périmètre ont toujours la même aire.', '5 × 1 et 3 × 3 ont le même périmètre, 12, mais pas la même aire.']
    ],
    r: [
      ['longueur × largeur', "aire d'un rectangle"],
      ['côté × côté', "aire d'un carré"],
      ['4 × côté', "périmètre d'un carré"],
      ['cm²', "unité d'aire"]
    ],
    o: ['Vérifier que les longueurs ont la même unité', 'Choisir la formule', 'Multiplier', "Écrire l'unité au carré"]
  });
  D_('c_aire6', {
    l: '4 rangées de 6 carrés : 24 carrés de 1 cm².',
    d: ["L'*aire* d'une figure est la mesure de {{sa surface}}.", "Le *centimètre carré*, noté cm², est l'aire {{d'un carré de 1 cm}} de côté."],
    r: ["Aire d'un rectangle = {{longueur × largeur}}", "Aire d'un carré = {{côté × côté}}", '1 m² = {{100 dm²}} et 1 dm² = 100 cm²'],
    m: ['Écrire toutes les longueurs dans la même unité.', 'Multiplier la longueur par la largeur.', "Donner le résultat avec une unité d'aire."],
    ex: ["Calculer l'aire d'un rectangle de 8 cm sur 5 cm.", '8 × 5 = 40', "L'aire est 40 cm²."]
  });
  /* ---------- Assemblages de cubes ---------- */
  const cube3: any = (x?: any, y?: any, u?: any, c: any = 1) =>
    poly_(
      [
        [x, y],
        [x + u, y],
        [x + u, y + u],
        [x, y + u]
      ],
      CL[c],
      K[c],
      1,
      1.8
    ) +
    poly_(
      [
        [x, y],
        [x + u * 0.45, y - u * 0.4],
        [x + u * 1.45, y - u * 0.4],
        [x + u, y]
      ],
      '#fff',
      K[c],
      1,
      1.8
    ) +
    poly_(
      [
        [x + u, y],
        [x + u * 1.45, y - u * 0.4],
        [x + u * 1.45, y + u * 0.6],
        [x + u, y + u]
      ],
      ['#B9B7D6', '#7DB8EA', '#F3AC7E', '#86BC92', '#DE8BA9'][c],
      K[c],
      1,
      1.8
    );
  const pile: any = (H?: any, o: any = {}) => {
    const { u = 26, x = 40, y = 120, c = 1 }: any = o;
    let s: any = '';
    for (let j: any = H.length - 1; j >= 0; j--)
      H[j].forEach((h?: any, i?: any) => {
        for (let k: any = 0; k < h; k++) s += cube3(x + i * u + j * u * 0.45, y - k * u - j * u * 0.4 - u, u, c);
      });
    return s;
  };
  C6.pile = pile;
  C6.cube3 = cube3;
  const pilF: any = (H?: any) => svg(260, 134, pile(H, { x: 50, y: 126, u: H[0].length > 4 ? 22 : 26 }), 'Assemblage de cubes', 260);
  NF_('c_cubes', '1111222333', [
    () => {
      const w: any = R(2, 4),
        h: any = R(1, 3),
        H: any = [PTSn(w, () => h)];
      return N('Combien de cubes contient cet assemblage ?', w * h, `${h} étage${h > 1 ? 's' : ''} de ${w} cubes : ${w * h} cubes`, { fig: pilF(H) });
    },
    () => {
      const H: any = [PTSn(R(2, 4), () => R(1, 3))],
        n: any = H[0].reduce((a?: any, b?: any) => a + b);
      return N(
        'Chaque petit cube a un volume de 1 cm³. Quel est le volume de cet assemblage ?',
        n,
        `On compte colonne par colonne : ${H[0].join(' + ')} = ${n} cm³`,
        { unit: 'cm³', fig: pilF(H) }
      );
    },
    () => {
      const t: any = pick([
        ["la quantité d'eau dans un aquarium", 'un volume', ['une aire', 'une longueur']],
        ["la surface d'un mur à peindre", 'une aire', ['un volume', 'une longueur']],
        ['la place occupée par un carton', 'un volume', ['une aire', 'une longueur']],
        ["la hauteur d'une étagère", 'une longueur', ['un volume', 'une aire']]
      ]);
      return Q(`Que mesure-t-on pour connaître ${t[0]} ?`, t[1], t[2], "Le volume mesure l'espace occupé, l'aire mesure une surface.");
    },
    () => {
      const w: any = R(2, 4),
        d: any = 2,
        h: any = R(2, 3),
        H: any = PTSn(d, () => PTSn(w, () => h));
      return N(
        `Cet assemblage contient ${d} rangées, sans trou. Combien contient-il de cubes ?`,
        w * d * h,
        `Un étage : ${w} × ${d} = ${w * d} cubes<br>${h} étages : ${h} × ${w * d} = ${w * d * h} cubes`,
        { fig: pilF(H) }
      );
    },
    () => {
      const a: any = R(3, 6),
        b: any = R(2, 5),
        c: any = R(2, 4);
      return MM(
        `Une boîte est remplie de cubes de 1 cm de côté : ${a} dans la longueur, ${b} dans la largeur et ${c} dans la hauteur. Compléter.`,
        (f?: any) => row(`un étage : ${f(a * b)} cubes`, `volume : ${f(a * b * c)} cm³`),
        `${a} × ${b} = ${a * b}<br>${c} × ${a * b} = ${a * b * c}`
      );
    },
    () => {
      const A: any = [PTSn(3, () => R(1, 3))],
        B: any = [PTSn(3, () => R(1, 3))],
        S: any = (z?: any) => z[0].reduce((a?: any, b?: any) => a + b),
        a: any = S(A),
        b: any = S(B);
      return a === b
        ? F.c_cubes[5]()
        : Q(
            `Quel assemblage a le plus grand volume ?<div>Assemblage 1</div>${pilF(A)}<div>Assemblage 2</div>${pilF(B)}`,
            a > b ? "l'assemblage 1" : "l'assemblage 2",
            [a > b ? "l'assemblage 2" : "l'assemblage 1"],
            `${a} cubes et ${b} cubes`
          );
    },
    () => {
      const H: any = [PTSn(4, () => R(1, 3))];
      const v: any = H[0];
      return Q(
        'On regarde cet assemblage de face. Combien de cubes y a-t-il dans chaque colonne, de gauche à droite ?',
        v.join(' ; '),
        [
          ...new Set([
            v.slice().reverse().join(' ; '),
            v.map((z?: any) => 4 - z).join(' ; '),
            [(v[0] % 3) + 1, ...v.slice(1)].join(' ; '),
            [...v.slice(0, 3), (v[3] % 3) + 1].join(' ; ')
          ])
        ]
          .filter((t?: any) => t !== v.join(' ; '))
          .slice(0, 3),
        'On compte chaque colonne de bas en haut.',
        { fig: pilF(H) }
      );
    },
    () => {
      const c: any = R(2, 4),
        n: any = R(1, c * c * c - 2);
      return N(
        `On veut construire un grand cube avec ${c} petits cubes sur chaque côté. On a déjà posé ${n} petit${n > 1 ? 's' : ''} cube${n > 1 ? 's' : ''}. Combien en manque-t-il ?`,
        c ** 3 - n,
        `Grand cube : ${c} × ${c} × ${c} = ${c ** 3} petits cubes<br>${c ** 3} − ${n} = ${c ** 3 - n}`
      );
    },
    () => {
      const a: any = R(4, 9),
        b: any = R(2, 4),
        c: any = R(2, 5);
      return N(
        `Un carton contient des boîtes identiques : ${a} par rangée, ${b} rangées par étage et ${c} étages. Combien contient-il de boîtes ?`,
        a * b * c,
        `${a} × ${b} × ${c} = ${a * b * c}`
      );
    },
    () => {
      const H: any = [
        [R(2, 3), R(2, 3), 2],
        [R(1, 2), 1, 1]
      ].reverse();
      const n: any = H.flat().reduce((a?: any, b?: any) => a + b),
        q: any = pr(),
        w: any = 3 * 2 * 3;
      const v: any = pick([true, false]);
      return N(
        'Chaque petit cube a un volume de 1 cm³. Les cubes de derrière sont tous visibles ou posés les uns sur les autres. Quel est le volume ?',
        n,
        `On compte colonne par colonne : ${H[0].join(' + ')} devant et ${H[1].join(' + ')} derrière, soit ${n} cm³.`,
        { unit: 'cm³', fig: pilF(H) }
      );
    }
  ]);
  NN('c_cubes', {
    p: () => {
      const a: any = R(3, 5),
        b: any = R(2, 4),
        c: any = R(2, 4);
      return [
        `Une boîte contient ${a} cubes dans la longueur, ${b} dans la largeur et ${c} étages. Chaque cube a un volume de 1 cm³. Quel est le volume de la boîte ?`,
        [
          s(`Un étage : [[${a}]] × [[${b}]] = § cubes`, 'Combien de cubes contient un étage ?', a * b, `${b} rangées de ${a} cubes`),
          s("Nombre d'étages : §", "Combien y a-t-il d'étages ?", c, "Lire l'énoncé."),
          s(`[[${a * b}]] × [[${c}]] = § cubes`, 'Combien de cubes y a-t-il en tout ?', a * b * c, "Cubes par étage × nombre d'étages"),
          s(`Volume : [[${a * b * c}]] §`, "Quelle est l'unité ?", ['cm³', 'cm²'], 'Chaque cube mesure 1 cm dans trois directions.')
        ]
      ];
    },
    v: ['Un cube de 1 cm de côté a un volume de 1 cm³.', 'Le volume ne change pas si on déplace les cubes.', 'On peut compter les cubes étage par étage.'],
    f: [
      ['On compte seulement les cubes visibles.', 'Des cubes peuvent être cachés dessous ou derrière.'],
      ['Le volume se mesure en cm².', 'Il se mesure en cm³.'],
      ['Un grand cube de 2 cm de côté contient 4 petits cubes de 1 cm de côté.', 'Il en contient 2 × 2 × 2 = 8.']
    ],
    r: [
      ['cm', 'longueur'],
      ['cm²', 'aire'],
      ['cm³', 'volume'],
      ['un cube de 1 cm de côté', '1 cm³']
    ],
    o: ["Compter les cubes d'un étage", 'Compter les étages', 'Multiplier', "Écrire l'unité de volume"]
  });
  D_('c_cubes', {
    l: '2 étages de 6 cubes : 12 cubes, donc 12 cm³.',
    d: ["Le *volume* d'un solide est la mesure de {{l'espace qu'il occupe}}.", "Le *centimètre cube*, noté cm³, est le volume {{d'un cube de 1 cm}} de côté."],
    r: [
      "Pour compter les cubes d'un assemblage, on procède {{étage par étage}} ou colonne par colonne.",
      'Il faut penser aux {{cubes cachés}}.',
      'Si on déplace les cubes, le volume {{ne change pas}}.'
    ],
    m: ["Compter les cubes d'un étage.", 'Compter les étages.', "Multiplier, ou ajouter les étages s'ils sont différents."],
    ex: [
      'Une boîte contient 3 étages. Chaque étage contient 4 rangées de 5 cubes de 1 cm³. Calculer son volume.',
      'Un étage : 4 × 5 = 20 cubes',
      'La boîte : 3 × 20 = 60 cubes',
      'Son volume est 60 cm³.'
    ]
  });
  /* ---------- Médiatrice, bissectrice ---------- */
  const medF: any = (o: any = {}) =>
    svg(
      300,
      150,
      ln(60, 100, 240, 100, INK, 3) +
        ci(60, 100, 4, INK) +
        ci(240, 100, 4, INK) +
        tt(50, 118, 'A', K[0], 15) +
        tt(250, 118, 'B', K[0], 15) +
        ln(150, 12, 150, 142, K[2], 3) +
        `<path d="M150 88 h12 v12" fill="none" stroke="${K[2]}" stroke-width="2"/>` +
        ln(100, 94, 108, 106, K[1], 2.5) +
        ln(192, 94, 200, 106, K[1], 2.5) +
        (o.m
          ? ci(150, 34, 5, K[3]) +
            tt(166, 32, 'M', K[3], 15) +
            ln(60, 100, 150, 34, K[3], 2, '5 4') +
            ln(240, 100, 150, 34, K[3], 2, '5 4') +
            (o.t ? tt(92, 58, o.t, K[3], 14) : '')
          : '') +
        tt(150, 118, 'I', K[0], 15).replace('150.0', '142.0'),
      'Segment et droite',
      300
    );
  const bisF: any = (a?: any) => {
    const x: any = 60,
      y: any = 126,
      L: any = 190,
      P: any = (t?: any) => [x + L * Math.cos((t * Math.PI) / 180), y - L * Math.sin((t * Math.PI) / 180) * 0.999],
      q: any = P(a),
      m: any = P(a / 2),
      k: any = a > 60 ? 0.6 : 1;
    return svg(
      300,
      140,
      ln(x, y, x + L, y, INK, 3) +
        ln(x, y, x + (q[0] - x) * k, y + (q[1] - y) * k, INK, 3) +
        ln(x, y, x + (m[0] - x) * k, y + (m[1] - y) * k, K[2], 3, '7 5') +
        tt(x - 12, y + 4, 'O', K[0], 15),
      'Angle partagé en deux',
      300
    );
  };
  NF_('c_media', '1111222333', [
    () => {
      const a: any = R(5, 11) * 10;
      return alea() < 0.3
        ? Q(
            "Comment s'appelle la droite orange ?",
            'la médiatrice du segment [AB]',
            ['la bissectrice du segment [AB]', 'la parallèle au segment [AB]'],
            'Elle est perpendiculaire au segment et passe par son milieu.',
            { fig: medF() }
          )
        : Q(
            `Cet angle mesure ${a}°. La demi-droite orange forme deux angles de ${a / 2}°. Comment s'appelle-t-elle ?`,
            "la bissectrice de l'angle",
            ["la médiatrice de l'angle", "la hauteur de l'angle"],
            "Elle partage l'angle en deux angles égaux.",
            { fig: bisF(a) }
          );
    },
    () => {
      const v: any = R(3, 12);
      return N(
        `Le point M est sur la médiatrice de [AB] et MA = ${v} cm. Combien mesure MB ?`,
        v,
        'Un point de la médiatrice est à la même distance de A et de B.',
        { unit: 'cm', fig: medF({ m: 1, t: `${v} cm` }) }
      );
    },
    () => {
      const v: any = R(4, 20);
      return N(`I est le milieu d'un segment [AB] de ${v} cm. Combien mesure AI ?`, v / 2, `La moitié de ${v} cm est ${nf(v / 2)} cm.`, { unit: 'cm' });
    },
    () => {
      const a: any = R(10, 65) * 2;
      return N(
        `Un angle mesure ${a}°. Sa bissectrice le partage en deux angles égaux. Combien mesure chacun d'eux ?`,
        a / 2,
        `La moitié de ${a}° est ${a / 2}°.`,
        { unit: '°', fig: bisF(a > 120 ? 120 : a) }
      );
    },
    () => {
      const a: any = R(3, 9),
        v: any = alea() < 0.5,
        b: any = v ? a : a + 1;
      return Q(
        `MA = ${a} cm et MB = ${b} cm. Le point M est-il sur la médiatrice de [AB] ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        v ? 'M est à la même distance de A et de B.' : 'Les deux distances sont différentes.'
      );
    },
    () => {
      const a: any = R(12, 44);
      return N(`La bissectrice d'un angle le partage en deux angles de ${a}°. Combien mesure l'angle entier ?`, 2 * a, `2 × ${a}° = ${2 * a}°`, { unit: '°' });
    },
    () => {
      const v: any = R(5, 12),
        k: any = Math.ceil(v / 2) + R(1, 3);
      return Q(
        `[AB] mesure ${v} cm. Pour tracer sa médiatrice au compas, quels arcs peut-on tracer ?`,
        `deux arcs de rayon ${k} cm, de centres A et B`,
        [`deux arcs de rayon ${Math.max(1, Math.floor(v / 2) - 1)} cm, de centres A et B`, `un seul arc de rayon ${k} cm, de centre A`],
        `Les deux arcs ont le même rayon. Ce rayon dépasse la moitié de ${v} cm, sinon les arcs ne se coupent pas.`
      );
    },
    () => {
      const u: any = pick([
        ['une fontaine', 'deux écoles'],
        ['un arrêt de bus', 'deux immeubles'],
        ['un terrain de jeu', 'deux villages'],
        ['une borne de recharge', 'deux parkings'],
        ["un point d'eau", 'deux refuges'],
        ['une antenne', 'deux fermes'],
        ['un panneau', 'deux carrefours']
      ]);
      return Q(
        `On veut placer ${u[0]} à la même distance de ${u[1]}. Où peut-on le placer ?`.replace('le placer', u[0].startsWith('une') ? 'la placer' : 'le placer'),
        'sur la médiatrice du segment qui les joint',
        ['sur la bissectrice du segment qui les joint', "n'importe où entre les deux"],
        'Tous les points de la médiatrice sont à la même distance des deux extrémités.'
      );
    },
    () => {
      const a: any = R(4, 8),
        b: any = R(5, 9);
      return MM(
        `M et N sont sur la médiatrice de [AB]. MA = ${a} cm et NB = ${b} cm. Calculer le périmètre de AMBN.`,
        (f?: any) => row(`MB = ${f(a)} cm`, `NA = ${f(b)} cm`, `périmètre : ${f(2 * a + 2 * b)} cm`),
        `${a} + ${a} + ${b} + ${b} = ${2 * a + 2 * b}`
      );
    },
    () => {
      const q: any = pr();
      return Q(
        `${q} trace une droite perpendiculaire à [AB] qui passe par A et dit que c'est la médiatrice. Que faut-il répondre ?`,
        "C'est faux : elle doit passer par le milieu de [AB].",
        ["C'est juste.", "C'est faux : elle doit être parallèle à [AB]."],
        'La médiatrice est perpendiculaire au segment en son milieu.'
      );
    }
  ]);
  NN('c_media', {
    p: () => {
      const v: any = R(3, 9) * 2,
        m: any = R(6, 12);
      return [
        `[AB] mesure ${v} cm. M est un point de la médiatrice de [AB] et MA = ${m} cm. La médiatrice coupe [AB] en I. Trouver AI et MB.`,
        [
          s('La médiatrice coupe [AB] en son §', 'En quel point passe-t-elle ?', ['milieu', 'extrémité'], 'Regarder la définition.'),
          s(`AI = {[[${v}]]|2} = § cm`, 'Combien mesure AI ?', v / 2, 'La moitié du segment'),
          s(
            'MA et MB sont §',
            'M est sur la médiatrice. Que peut-on dire de ces deux distances ?',
            ['égales', 'différentes'],
            "C'est la propriété de la médiatrice."
          ),
          s(`MB = [[MA]] = § cm`, 'Combien mesure MB ?', m, "Utiliser l'égalité.")
        ]
      ];
    },
    v: [
      "La médiatrice d'un segment passe par son milieu.",
      'La bissectrice partage un angle en deux angles égaux.',
      'Un point de la médiatrice de [AB] est à la même distance de A et de B.'
    ],
    f: [
      ['La médiatrice partage un angle en deux.', "C'est la bissectrice. La médiatrice coupe un segment."],
      ['Toute droite qui passe par le milieu de [AB] est sa médiatrice.', 'Elle doit aussi être perpendiculaire à [AB].'],
      ["La bissectrice d'un angle de 80° forme deux angles de 80°.", 'Elle forme deux angles de 40°.']
    ],
    r: [
      ['médiatrice', 'coupe un segment en son milieu, à angle droit'],
      ['bissectrice', 'partage un angle en deux angles égaux'],
      ['milieu', 'point du segment à égale distance des extrémités'],
      ['cercle', 'points à la même distance du centre']
    ],
    o: ['Écarter le compas', 'Tracer un arc de centre A', "Tracer un arc de centre B, sans changer l'écartement", "Joindre les deux points d'intersection"]
  });
  D_('c_media', {
    l: 'M est sur la médiatrice de [AB] : MA = MB.',
    d: [
      "Le *milieu* d'un segment est le point du segment {{à égale distance}} de ses extrémités.",
      "La *médiatrice* d'un segment est la droite {{perpendiculaire au segment}} et qui passe {{par son milieu}}.",
      "La *bissectrice* d'un angle est la demi-droite qui le partage {{en deux angles égaux}}."
    ],
    r: [
      'Si un point est sur la médiatrice de [AB], alors il est {{à la même distance}} de A et de B.',
      'Si un point est à la même distance de A et de B, alors il est {{sur la médiatrice}} de [AB].'
    ],
    m: ['Tracer deux arcs de même rayon, de centres A et B.', 'Ces arcs se coupent en deux points.', 'Tracer la droite qui passe par ces deux points.'],
    ex: [
      'M est sur la médiatrice de [AB]. MA = 7 cm et AB = 10 cm. Combien mesurent MB et AI, si I est le milieu de [AB] ?',
      'MB = MA = 7 cm',
      'AI = {10|2} = 5 cm'
    ]
  });
  /* ---------- Triangles ---------- */
  const tr6: any = (P?: any, L: any = {}) => {
    const [A, B, C_]: any = P;
    let g: any = poly_(P, CL[1], K[1]);
    const mk: any = (a?: any, b?: any, n?: any) => {
      const mx: any = (a[0] + b[0]) / 2,
        my: any = (a[1] + b[1]) / 2,
        dx: any = b[0] - a[0],
        dy: any = b[1] - a[1],
        l: any = Math.hypot(dx, dy);
      return PTSn(n, (k?: any) => {
        const o: any = (k - (n - 1) / 2) * 6;
        const x: any = mx + (dx / l) * o,
          y: any = my + (dy / l) * o;
        return ln(x - (dy / l) * 7, y + (dx / l) * 7, x + (dy / l) * 7, y - (dx / l) * 7, K[2], 2.5);
      }).join('');
    };
    (L.c || []).forEach(([i, j, n]: any) => {
      g += mk(P[i], P[j], n);
    });
    if (L.d) g += `<path d="M${B[0] + 13} ${B[1]} v-13 h-13" fill="none" stroke="${K[4]}" stroke-width="2.5"/>`;
    (L.t || []).forEach(([x, y, t]: any) => {
      g += tt(x, y, t, K[0], 15);
    });
    return svg(260, 140, g, 'Triangle', 260);
  };
  const T6: any = {
    iso: (L?: any) =>
      tr6(
        [
          [130, 14],
          [70, 120],
          [190, 120]
        ],
        {
          c: [
            [0, 1, 2],
            [0, 2, 2]
          ],
          ...L
        }
      ),
    equ: (L?: any) =>
      tr6(
        [
          [130, 20],
          [72, 120],
          [188, 120]
        ],
        {
          c: [
            [0, 1, 2],
            [0, 2, 2],
            [1, 2, 2]
          ],
          ...L
        }
      ),
    rec: (L?: any) =>
      tr6(
        [
          [70, 20],
          [70, 120],
          [200, 120]
        ],
        { d: 1, ...L }
      )
  };
  NF_('c_tri6', '1111222333', [
    () => {
      if (alea() < 0.5) {
        const a: any = R(4, 9),
          b: any = a + R(1, 3),
          e: any = alea() < 0.4;
        return Q(
          `Un triangle a des côtés de ${a} cm, ${a} cm et ${e ? a : b} cm. Quelle est sa nature ?`,
          e ? 'équilatéral' : 'isocèle',
          [e ? 'rectangle' : 'équilatéral', 'quelconque'],
          e ? 'Ses trois côtés sont égaux.' : 'Seulement deux de ses côtés sont égaux.'
        );
      }
      const k: any = pick(['iso', 'equ', 'rec']),
        n: any = { iso: 'un triangle isocèle', equ: 'un triangle équilatéral', rec: 'un triangle rectangle' };
      return Q(
        'Quelle est la nature de ce triangle ?',
        n[k],
        Object.values(n).filter((t?: any) => t !== n[k]),
        'Regarder les codages : côtés égaux ou angle droit.',
        { fig: T6[k]() }
      );
    },
    () => {
      const c: any = R(4, 12);
      return N(`Un triangle équilatéral a un côté de ${c} cm. Quel est son périmètre ?`, 3 * c, `3 × ${c} = ${3 * c} cm`, { unit: 'cm' });
    },
    () => {
      const a: any = R(20, 80);
      return N("Ce triangle est isocèle. Combien mesure l'angle marqué « ? » ?", a, 'Dans un triangle isocèle, les deux angles à la base sont égaux.', {
        unit: '°',
        fig: T6.iso({
          t: [
            [92, 112, a + '°'],
            [168, 112, '?']
          ]
        })
      });
    },
    () => {
      const a: any = R(3, 6),
        b: any = R(3, 6),
        v: any = alea() < 0.5,
        c: any = v ? R(Math.abs(a - b) + 1, a + b - 1) : a + b + R(1, 4);
      return Q(
        `Peut-on construire un triangle avec des côtés de ${a} cm, ${b} cm et ${c} cm ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        v
          ? 'Le plus grand côté est plus petit que la somme des deux autres.'
          : `${a} + ${b} = ${a + b}, plus petit que ${c} : les deux petits côtés ne se rejoignent pas.`
      );
    },
    () => {
      const a: any = R(20, 75);
      return N(`Un triangle rectangle a un angle de ${a}°. Combien mesure le troisième angle ?`, 90 - a, `180 − 90 − ${a} = ${90 - a}°`, {
        unit: '°',
        fig: T6.rec({
          t: [
            [172, 112, a + '°'],
            [84, 48, '?']
          ]
        })
      });
    },
    () => {
      const a: any = R(20, 70);
      return MM(
        `Un triangle isocèle a deux angles à la base de ${a}°. Compléter.`,
        (f?: any) => row(`somme de ces deux angles : ${f(2 * a)}°`, `troisième angle : ${f(180 - 2 * a)}°`),
        `2 × ${a} = ${2 * a}<br>180 − ${2 * a} = ${180 - 2 * a}`
      );
    },
    () => {
      const a: any = R(15, 70) * 2;
      return N(
        `Dans un triangle isocèle, l'angle au sommet principal mesure ${a}°. Combien mesure chaque angle à la base ?`,
        (180 - a) / 2,
        `180 − ${a} = ${180 - a}<br>{${180 - a}|2} = ${(180 - a) / 2}°`,
        { unit: '°' }
      );
    },
    () => {
      const b: any = R(4, 9),
        p: any = b + 2 * R(5, 10);
      return N(
        `Un triangle isocèle a une base de ${b} cm et un périmètre de ${p} cm. Combien mesure chacun des deux côtés égaux ?`,
        (p - b) / 2,
        `${p} − ${b} = ${p - b}<br>{${p - b}|2} = ${(p - b) / 2} cm`,
        { unit: 'cm' }
      );
    },
    () => {
      const a: any = R(3, 8),
        b: any = R(3, 8),
        c: any = R(5, 9);
      return Oq(
        `On veut construire un triangle ABC avec AB = ${c} cm, AC = ${a + 2} cm et BC = ${b + 2} cm. Remettre les étapes dans l'ordre.`,
        [
          `Tracer le segment [AB] de ${c} cm`,
          `Tracer un arc de centre A et de rayon ${a + 2} cm`,
          `Tracer un arc de centre B et de rayon ${b + 2} cm`,
          "Placer C à l'intersection des arcs"
        ],
        'On commence par un côté, puis on utilise le compas.'
      );
    },
    () => {
      const a: any = pick([60, 60, 45, 50]),
        q: any = pr();
      return Q(
        `${q} dit : « Un triangle isocèle avec un angle de 60° est équilatéral. » Que faut-il répondre ?`,
        "C'est juste : ses trois angles mesurent 60°.",
        ["C'est faux : il est rectangle.", "C'est faux : ses angles mesurent 60°, 30° et 90°."],
        "Les deux autres angles sont égaux ou l'un d'eux mesure 60°. Dans tous les cas, on trouve trois angles de 60°."
      );
    }
  ]);
  NN('c_tri6', {
    p: () => {
      const a: any = R(20, 70) * 2;
      return [
        `ABC est isocèle en A. L'angle en A mesure ${a}°. Calculer les angles en B et en C.`,
        [
          s('Les angles en B et en C sont §', 'Que peut-on dire de ces deux angles ?', ['égaux', 'différents'], 'Le triangle est isocèle en A.'),
          s('La somme des trois angles est §°', "Combien vaut la somme des angles d'un triangle ?", 180, "C'est la même pour tous les triangles."),
          s(`[[180]] − [[${a}]] = §°`, 'Combien reste-t-il pour les angles en B et en C ?', 180 - a, "Enlever l'angle en A."),
          s(`{[[${180 - a}]]|2} = §°`, 'Combien mesure chacun des deux angles ?', (180 - a) / 2, 'Partager en deux parts égales.')
        ]
      ];
    },
    v: ['Un triangle équilatéral a trois angles de 60°.', "La somme des angles d'un triangle est 180°.", 'Un triangle isocèle a deux angles égaux.'],
    f: [
      ['On peut construire un triangle avec trois longueurs quelconques.', 'Si un côté est trop long, les deux autres ne se rejoignent pas.'],
      ['Un triangle peut avoir deux angles droits.', 'Leur somme fait déjà 180°.'],
      ['Un triangle isocèle a trois côtés égaux.', 'Il a deux côtés égaux.']
    ],
    r: [
      ['isocèle', 'deux côtés égaux'],
      ['équilatéral', 'trois côtés égaux'],
      ['rectangle', 'un angle droit'],
      ['cercle circonscrit', 'passe par les trois sommets']
    ],
    o: ['Tracer un côté à la règle', 'Tracer un premier arc au compas', 'Tracer un second arc au compas', 'Relier les points']
  });
  D_('c_tri6', {
    l: 'Trois triangles particuliers et leurs codages.',
    d: [
      'Un *triangle isocèle* a {{deux côtés égaux}}. Le point commun à ces côtés est le *sommet principal*, et le côté opposé est la *base*.',
      'Un *triangle équilatéral* a {{trois côtés égaux}}.',
      'Un *triangle rectangle* a {{un angle droit}}.',
      'Le *cercle circonscrit* à un triangle est le cercle qui passe par {{ses trois sommets}}. Son centre est le point commun des trois médiatrices.'
    ],
    r: [
      "La somme des angles d'un triangle est {{toujours 180°}}.",
      'Dans un triangle isocèle, {{les angles à la base}} sont égaux.',
      'Dans un triangle équilatéral, chaque angle mesure {{soixante degrés, 60°}}.'
    ],
    m: ['Repérer les angles connus et les angles égaux.', 'Enlever les angles connus à 180°.', 'Partager le reste si deux angles sont égaux.'],
    ex: [
      "ABC est isocèle en A et l'angle en B mesure 50°. Calculer les deux autres angles.",
      "L'angle en C est égal à l'angle en B : 50°.",
      'Angle en A : 180 − 50 − 50 = 80°'
    ]
  });
  /* ---------- Motifs et nombres inconnus ---------- */
  const motif: any = (n?: any, a?: any, b?: any, o: any = {}) => {
    const { x = 20, y = 90, u = 13, c = 1 }: any = o;
    let s: any = '';
    for (let j: any = 0; j < a; j++) for (let i: any = 0; i < n; i++) s += rc(x + i * (u + 2), y - j * (u + 2), u, u, K[c], 1, 2);
    for (let k: any = 0; k < b; k++) s += rc(x + (k % Math.max(2, n)) * (u + 2), y - a * (u + 2) - Math.floor(k / Math.max(2, n)) * (u + 2), u, u, K[2], 1, 2);
    return s;
  };
  C6.motif = motif;
  const motF: any = (a?: any, b?: any, N_: any = 3) =>
    svg(
      300,
      120,
      PTSn(N_, (k?: any) => motif(k + 1, a, b, { x: 14 + k * 95, y: 84 }) + tt(40 + k * 95, 114, `motif ${k + 1}`, K[0], 13)).join(''),
      'Suite de motifs',
      300
    );
  const barI: any = (n?: any, b?: any, T?: any) =>
    svg(
      300,
      74,
      PTSn(n, (k?: any) => rc(10 + (k * 200) / n, 8, 200 / n, 30, CL[1], 1, 3, K[1]) + tt(10 + ((k + 0.5) * 200) / n, 29, '?', K[1], 16)).join('') +
        (b ? rc(210, 8, 70, 30, CL[2], 1, 3, K[2]) + tt(245, 29, b, K[2], 15) : '') +
        ln(10, 48, b ? 280 : 210, 48, INK, 2) +
        tt(b ? 145 : 110, 66, `total : ${T}`, K[0], 14),
      'Schéma en barre',
      300
    );
  NF_('c_motif', '1111222333', [
    () => {
      const a: any = R(2, 4),
        b: any = R(1, 3),
        n: any = R(4, 5);
      return N(
        `Combien de carrés contiendra le motif ${n} ?`,
        n * a + b,
        `On ajoute ${a} carrés à chaque fois : ${PTSn(n - 2, (k?: any) => (k + 3) * a + b).join(', ')}.`,
        { fig: motF(a, b) }
      );
    },
    () => {
      const a: any = R(2, 4),
        b: any = R(1, 3);
      return N("Combien de carrés ajoute-t-on pour passer d'un motif au suivant ?", a, `${a + b}, ${2 * a + b}, ${3 * a + b} : l'écart est ${a}.`, {
        fig: motF(a, b)
      });
    },
    () => {
      const x: any = R(4, 15),
        b: any = R(3, 12);
      return N('Quelle est la valeur de « ? » dans ce schéma ?', x, `${x + b} − ${b} = ${x}`, { fig: barI(1, b, x + b) });
    },
    () => {
      const n: any = R(3, 5),
        x: any = R(3, 12);
      return N('Quelle est la valeur de chaque « ? » dans ce schéma ?', x, `{${n * x}|${n}} = ${x}`, { fig: barI(n, 0, n * x) });
    },
    () => {
      const a: any = R(2, 4),
        b: any = R(1, 2),
        n: any = pick([10, 20, 50]);
      return N(`Combien de carrés contiendra le motif ${n} ?`, n * a + b, `${n} colonnes de ${a} carrés, plus ${b} : ${n} × ${a} + ${b} = ${n * a + b}`, {
        fig: motF(a, b)
      });
    },
    () => {
      const n: any = R(2, 4),
        x: any = R(3, 12),
        b: any = R(2, 14);
      return MM(
        'Compléter pour trouver la valeur de chaque « ? ».',
        (f?: any) => row(`sans la partie orange : ${f(n * x)}`, `chaque « ? » vaut ${f(x)}`),
        `${n * x + b} − ${b} = ${n * x}<br>{${n * x}|${n}} = ${x}`,
        { fig: barI(n, b, n * x + b) }
      );
    },
    () => {
      const a: any = R(3, 6),
        b: any = R(1, 4);
      return Q(
        `Pour trouver le nombre de carrés d'un motif, on multiplie son numéro par ${a}, puis on ajoute ${b}. Quel calcul donne le nombre de carrés du motif 8 ?`,
        `${a} × 8 + ${b}`,
        [`${a} + 8 + ${b}`, `${a} × ${b} + 8`],
        `Le numéro du motif est multiplié par ${a}.`
      );
    },
    () => {
      const x: any = R(4, 12),
        e: any = R(2, 8);
      return MM(
        `Deux personnes ont ${2 * x + e} € ensemble. La première a ${e} € de plus que la seconde. Combien ont-elles ?`,
        (f?: any) => row(`seconde personne : ${f(x)} €`, `première personne : ${f(x + e)} €`),
        `${2 * x + e} − ${e} = ${2 * x}<br>{${2 * x}|2} = ${x} €<br>${x} + ${e} = ${x + e} €`
      );
    },
    () => {
      const a: any = R(2, 5),
        b: any = R(1, 6),
        n: any = R(8, 15);
      return N(
        `Le nombre de carrés d'un motif est égal à ${a} × numéro + ${b}. Quel est le numéro du motif qui contient ${a * n + b} carrés ?`,
        n,
        `${a * n + b} − ${b} = ${a * n}<br>{${a * n}|${a}} = ${n}`
      );
    },
    () => {
      const c: any = R(4, 9),
        p: any = R(2, 5),
        g: any = c * 3 + p;
      return N(`3 cahiers identiques et un stylo à ${p} € coûtent ${g} €. Combien coûte un cahier ?`, c, `${g} − ${p} = ${3 * c}<br>{${3 * c}|3} = ${c} €`, {
        unit: '€'
      });
    }
  ]);
  NN('c_motif', {
    p: () => {
      const a: any = R(2, 4),
        b: any = R(1, 3);
      return [
        `Le motif 1 contient ${a + b} carrés, le motif 2 en contient ${2 * a + b} et le motif 3 en contient ${3 * a + b}. Combien le motif 20 contient-il de carrés ?`,
        [
          s(`[[${2 * a + b}]] − [[${a + b}]] = §`, 'Combien de carrés ajoute-t-on à chaque motif ?', a, 'Comparer deux motifs qui se suivent.'),
          s(`Motif 1 : 1 × [[${a}]] + § = ${a + b}`, 'Combien faut-il ajouter ?', b, `${a + b} − ${a}`),
          s('Règle : numéro × §', 'Par quel nombre le numéro est-il multiplié ?', a, "C'est le nombre de carrés ajoutés à chaque fois."),
          s(`Motif 20 : 20 × [[${a}]] + [[${b}]] = §`, 'Combien y a-t-il de carrés ?', 20 * a + b, "Faire d'abord la multiplication.")
        ]
      ];
    },
    v: [
      'Une règle permet de trouver un motif sans dessiner les précédents.',
      'Un schéma en barre aide à trouver un nombre inconnu.',
      'Dans une suite de motifs, on cherche ce qui change et ce qui reste.'
    ],
    f: [
      ['Pour connaître le motif 50, il faut dessiner les 49 premiers.', 'La règle permet de le calculer directement.'],
      ['Si 3 nombres égaux font 12, chacun vaut 9.', 'Chacun vaut {12|3} = 4.'],
      ['Le motif 10 contient toujours 10 fois plus de carrés que le motif 1.', "Ce n'est pas vrai s'il y a des carrés qui ne changent pas."]
    ],
    r: [
      ['ce qui change', 'dépend du numéro'],
      ['ce qui ne change pas', 'reste le même dans chaque motif'],
      ['total − partie connue', 'partie inconnue'],
      ['total partagé en 4', 'une part sur quatre']
    ],
    o: ['Observer deux motifs qui se suivent', "Trouver ce que l'on ajoute", 'Trouver ce qui ne change pas', 'Écrire la règle avec le numéro']
  });
  D_('c_motif', {
    l: 'Motif 1, 2, 3 : on ajoute 2 carrés bleus à chaque fois.',
    d: [
      'Une *suite de motifs* est une liste de dessins qui grandit {{en suivant une règle}}.',
      'Un *schéma en barre* représente {{des quantités par des rectangles}}.',
      "Un *nombre inconnu* est un nombre que l'on cherche. On peut l'écrire {{avec un symbole}}, comme « ? »."
    ],
    r: [
      'Dans un motif, on repère {{ce qui change}} et ce qui ne change pas.',
      'La règle permet de calculer un motif {{sans dessiner les autres}}.',
      'Dans un schéma en barre, on enlève {{la partie connue}}, puis on partage le reste.'
    ],
    m: ['Compter les éléments des premiers motifs.', 'Trouver le nombre ajouté à chaque fois.', "Écrire la règle, puis l'utiliser."],
    ex: [
      'Les motifs 1, 2 et 3 contiennent 5, 8 et 11 carrés. Combien le motif 30 contient-il de carrés ?',
      'On ajoute 3 carrés à chaque fois.',
      'Règle : 3 × numéro + 2',
      '3 × 30 + 2 = 92'
    ]
  });
  /* ---------- Problèmes de 6e ---------- */
  const pbk: any = (id?: any, t?: any, ic?: any, c?: any, f?: any, d?: any) => {
    ex(id, t, ic, c, f);
    EX[id].dif = d;
  };
  pbk(
    'x_courses6',
    'Vérifier un ticket de caisse',
    '🧾',
    ['sixieme'],
    () => {
      const p: any = [rnd(R(2, 8) + pick([0.1, 0.2, 0.85, 0.9]), 2), rnd(R(3, 9) + pick([0.15, 0.9, 0.8]), 2), rnd(R(1, 6) + pick([0.95, 0.05, 0.1]), 2)],
        T: any = z2(p[0] + p[1] + p[2]);
      return {
        intro: cz(`Un ticket contient trois prix : ${p.map((v?: any) => EU(v)).join(', ')}.`),
        parts: [
          H(
            Mq(
              "Arrondir chaque prix à l'unité.",
              (f?: any) => row(p.map((v?: any) => f(Math.round(v))).join(' ; ')),
              p.map((v?: any) => `${EU(v)} ≈ ${Math.round(v)} €`).join('<br>')
            ),
            'Regarder le chiffre des dixièmes.'
          ),
          H(
            Nq(
              "Quel est l'ordre de grandeur du total ?",
              p.reduce((a?: any, v?: any) => a + Math.round(v), 0),
              p.map((v?: any) => Math.round(v)).join(' + '),
              { unit: '€' }
            ),
            'Ajouter les prix arrondis.'
          ),
          H(Nq('Calculer le total exact.', T, `${p.map((v?: any) => nf(v)).join(' + ')} = ${nf(T)} €`, { unit: '€' }), 'Aligner les virgules.'),
          H(
            Qq(
              'Une personne trouve un total de ' + EU(z2(T * 10)) + '. Que faut-il en penser ?',
              "Ce résultat est faux : il est trop loin de l'ordre de grandeur.",
              ['Ce résultat est possible.', 'Ce résultat est trop petit.'],
              "L'ordre de grandeur permet de repérer une erreur."
            ),
            "Comparer avec l'ordre de grandeur."
          )
        ]
      };
    },
    1
  );
  pbk(
    'x_epaisseur',
    "Mesurer l'épaisseur d'une feuille",
    '📄',
    ['sixieme'],
    () => {
      const e: any = pick([0.1, 0.01]),
        n: any = pick([100, 200, 500]),
        t: any = n * 0.1;
      return {
        intro: cz(`Une feuille de papier a une épaisseur de 0,1 mm. Un paquet contient ${n} feuilles.`),
        parts: [
          H(Nq("Quelle est l'épaisseur du paquet, en mm ?", t, `${n} × 0,1 = ${t} mm`, { unit: 'mm' }), "Multiplier par 0,1, c'est diviser par 10."),
          H(Nq('Convertir cette épaisseur en cm.', t / 10, `${t} mm = ${nf(t / 10)} cm`, { unit: 'cm' }), '10 mm font 1 cm.'),
          H(
            Nq('Une armoire contient 100 paquets identiques. Combien de feuilles contient-elle ?', n * 100, `${n} × 100 = ${nf(n * 100)}`),
            'Multiplier par 100.'
          ),
          H(
            Nq('Quelle serait la hauteur, en cm, de ces 100 paquets empilés ?', t * 10, `${nf(t / 10)} × 100 = ${t * 10} cm`, { unit: 'cm' }),
            "Utiliser l'épaisseur d'un paquet."
          )
        ]
      };
    },
    2
  );
  pbk(
    'x_partage_jus',
    'Partager du jus de fruits',
    '🧃',
    ['sixieme'],
    () => {
      const n: any = pick([4, 5, 8]),
        L: any = pick([3, 6, 7]),
        k: any = R(2, 3);
      return {
        intro: cz(`On verse ${L} L de jus dans ${n} carafes identiques, avec la même quantité dans chaque carafe.`),
        parts: [
          H(
            Qq('Quelle fraction de litre contient une carafe ?', `{${L}|${n}}`, [`{${n}|${L}}`, `{1|${n}}`], `C'est le quotient de ${L} par ${n}.`),
            'Quantité partagée sur nombre de parts.'
          ),
          H(Nq('Écrire cette quantité sous forme décimale.', rnd(L / n, 3), `{${L}|${n}} = ${nf(rnd(L / n, 3))} L`, { unit: 'L' }), `Diviser ${L} par ${n}.`),
          H(
            Mq(
              `Quelle quantité contiennent ${k} carafes ? Donner une fraction.`,
              (f?: any) => row(`${FR(f(k * L), n)} L`),
              `${k} × {${L}|${n}} = {${k * L}|${n}}`
            ),
            'Multiplier le numérateur.'
          ),
          H(
            Mq('Une carafe est vidée. Quelle fraction du jus reste-t-il ?', (f?: any) => row(FR(f(n - 1), n)), `{${n}|${n}} − {1|${n}} = {${n - 1}|${n}}`),
            `Le jus est réparti dans ${n} carafes.`
          )
        ]
      };
    },
    2
  );
  pbk(
    'x_potager',
    'Aménager un potager',
    '🥕',
    ['sixieme'],
    () => {
      const L: any = R(6, 12),
        l: any = R(4, 5),
        a: any = R(1, 2),
        b: any = l;
      const g: any = pick([3, 4, 5]);
      return {
        intro: cz(
          `Un potager rectangulaire mesure ${L} m de longueur et ${l} m de largeur. Une allée de ${a} m de large le traverse, parallèlement à la largeur.`
        ),
        parts: [
          H(Nq("Calculer l'aire du potager.", L * l, `${L} × ${l} = ${L * l} m²`, { unit: 'm²' }), 'Longueur × largeur'),
          H(Nq("Calculer l'aire de l'allée.", a * l, `${a} × ${l} = ${a * l} m²`, { unit: 'm²' }), "L'allée est aussi un rectangle."),
          H(Nq("Calculer l'aire à cultiver.", L * l - a * l, `${L * l} − ${a * l} = ${L * l - a * l} m²`, { unit: 'm²' }), "Enlever l'allée."),
          H(
            Nq(`On plante ${g} salades par mètre carré. Combien faut-il de salades ?`, g * (L * l - a * l), `${g} × ${L * l - a * l} = ${g * (L * l - a * l)}`),
            "Multiplier par l'aire à cultiver."
          )
        ]
      };
    },
    2
  );
  pbk(
    'x_caisse',
    'Remplir une caisse',
    '📦',
    ['sixieme'],
    () => {
      const a: any = R(4, 8),
        b: any = R(3, 5),
        c: any = R(2, 4),
        n: any = R(1, 2) * a * b;
      return {
        intro: cz(
          `On range des boîtes en forme de cube dans une caisse. On peut en placer ${a} dans la longueur, ${b} dans la largeur et ${c} dans la hauteur.`
        ),
        parts: [
          H(Nq('Combien de boîtes contient un étage ?', a * b, `${a} × ${b} = ${a * b}`), `${b} rangées de ${a} boîtes`),
          H(Nq('Combien de boîtes contient la caisse pleine ?', a * b * c, `${a * b} × ${c} = ${a * b * c}`), "Boîtes par étage × nombre d'étages"),
          H(Nq(`On a ${3 * a * b * c} boîtes. Combien de caisses faut-il ?`, 3, `{${3 * a * b * c}|${a * b * c}} = 3`), 'Combien de fois une caisse pleine ?'),
          H(
            Nq(`Chaque boîte a un volume de 1 dm³. Quel est le volume de la caisse, en dm³ ?`, a * b * c, `${a * b * c} boîtes de 1 dm³`, { unit: 'dm³' }),
            'Compter les boîtes.'
          )
        ]
      };
    },
    1
  );
  pbk(
    'x_fontaine',
    'Placer une fontaine',
    '⛲',
    ['sixieme'],
    () => {
      const d: any = R(3, 8) * 100,
        m: any = R(5, 9) * 100;
      return {
        intro: cz(`Deux maisons A et B sont distantes de ${d} m. On veut installer une fontaine F à la même distance des deux maisons.`),
        parts: [
          H(
            Qq(
              'Sur quelle droite faut-il placer F ?',
              'la médiatrice de [AB]',
              ['la bissectrice de [AB]', 'la droite (AB)'],
              'Tous ses points sont à la même distance de A et de B.'
            ),
            'Même distance de A et de B.'
          ),
          H(
            Nq('Si F est sur le segment [AB], à quelle distance est-elle de A ?', d / 2, `{${d}|2} = ${d / 2} m`, { unit: 'm' }),
            'F est alors le milieu de [AB].'
          ),
          H(
            Nq(`On place finalement F à ${m} m de A, sur la même droite. À quelle distance est-elle de B ?`, m, 'FA = FB', { unit: 'm' }),
            'Utiliser la propriété de la médiatrice.'
          ),
          H(
            Nq('Quelle est alors la longueur du trajet de A à F, puis de F à B ?', 2 * m, `2 × ${m} = ${2 * m} m`, { unit: 'm' }),
            'Ajouter les deux distances.'
          )
        ]
      };
    },
    1
  );
  pbk(
    'x_fanion',
    'Fabriquer un fanion',
    '🚩',
    ['sixieme'],
    () => {
      const c: any = R(24, 40),
        a: any = pick([40, 50, 36, 44, 30]),
        b: any = Math.round(2 * c * Math.sin((a * Math.PI) / 360)),
        n: any = R(6, 12);
      return {
        intro: cz(
          `Un fanion a la forme d'un triangle isocèle. Ses deux côtés égaux mesurent ${c} cm. Sa base, arrondie au centimètre, mesure ${b} cm. L'angle au sommet principal mesure ${a}°.`
        ),
        parts: [
          H(Nq('Calculer le périmètre du fanion.', b + 2 * c, `${b} + 2 × ${c} = ${b + 2 * c} cm`, { unit: 'cm' }), 'Ajouter les trois côtés.'),
          H(
            Nq('Calculer la mesure de chaque angle à la base.', (180 - a) / 2, `180 − ${a} = ${180 - a}<br>{${180 - a}|2} = ${(180 - a) / 2}°`, { unit: '°' }),
            'La somme des angles est 180°.'
          ),
          H(
            Nq(
              `On coud un ruban autour de ${n} fanions. Quelle longueur de ruban faut-il, en cm ?`,
              n * (b + 2 * c),
              `${n} × ${b + 2 * c} = ${nf(n * (b + 2 * c))} cm`,
              { unit: 'cm' }
            ),
            'Multiplier le périmètre.'
          ),
          H(
            Qq(
              'Pourrait-on fabriquer un fanion avec une base de ' + (2 * c + 5) + ' cm et les mêmes côtés ?',
              'Non, la base serait trop longue',
              ['Oui, car les deux côtés sont égaux', 'Oui, il serait équilatéral'],
              `${c} + ${c} = ${2 * c}, plus petit que ${2 * c + 5}.`
            ),
            'Comparer la base avec la somme des deux autres côtés.'
          )
        ]
      };
    },
    2
  );
  pbk(
    'x_mosaique',
    'Prévoir une mosaïque',
    '🟦',
    ['sixieme'],
    () => {
      const a: any = R(3, 5),
        b: any = R(2, 4),
        n: any = pick([12, 15, 25]),
        m: any = R(8, 11);
      return {
        intro: cz(
          `Une frise est faite de motifs numérotés. Le motif 1 contient ${a + b} carreaux, le motif 2 en contient ${2 * a + b} et le motif 3 en contient ${3 * a + b}.`
        ),
        parts: [
          H(Nq('Combien de carreaux ajoute-t-on à chaque motif ?', a, `${2 * a + b} − ${a + b} = ${a}`), 'Comparer deux motifs qui se suivent.'),
          H(Nq('Combien de carreaux contient le motif 5 ?', 5 * a + b, `${3 * a + b} + ${a} + ${a} = ${5 * a + b}`), 'Continuer la suite.'),
          H(Nq(`Combien de carreaux contient le motif ${n} ?`, n * a + b, `${n} × ${a} + ${b} = ${n * a + b}`), 'Écrire une règle avec le numéro du motif.'),
          H(
            Nq(`Un motif contient ${m * a + b} carreaux. Quel est son numéro ?`, m, `${m * a + b} − ${b} = ${m * a}<br>{${m * a}|${a}} = ${m}`),
            'Enlever ce qui ne change pas, puis partager.'
          )
        ]
      };
    },
    2
  );
  Object.assign(PB, {
    c_arrond: 'x_courses6',
    c_dixieme: 'x_epaisseur',
    c_quot: 'x_partage_jus',
    c_frac6: 'x_partage_jus',
    c_aire6: 'x_potager',
    c_cubes: 'x_caisse',
    c_media: 'x_fontaine',
    c_tri6: 'x_fanion',
    c_motif: 'x_mosaique'
  });
})();
ex('x_pizzas6', 'Comparer deux parts de pizza', '🍕', ['sixieme'], () => {
  const [a, b]: any = pick([
      [3, 1],
      [5, 3],
      [7, 3],
      [3, 2],
      [5, 2],
      [1, 1]
    ]),
    [A, B]: any = some(PRENOMS, 2);
  return {
    intro: cz(
      `Deux pizzas ont la même taille. La première est coupée en 8 parts égales : ${A} en mange ${a}. La seconde est coupée en 4 parts égales : ${B} en mange ${b}.`
    ),
    parts: [
      H(
        Mq(
          'Écrire la fraction de pizza mangée par chaque personne.',
          (f?: any) => row(`${A} : ${FR(f(a), f(8))}`, `${B} : ${FR(f(b), f(4))}`),
          'Nombre de parts mangées en haut, nombre total de parts en bas'
        ),
        'Le dénominateur indique le nombre de parts de la pizza entière.'
      ),
      H(
        Mq(
          `Écrire {${b}|4} avec le dénominateur 8.`,
          (f?: any) => row(`${FR(b, 4)} = ${FR(f(2 * b), 8)}`),
          `On multiplie en haut et en bas par 2 : {${b}|4} = {${2 * b}|8}.`
        ),
        '4 × 2 = 8'
      ),
      H(
        Qq(
          'Qui a mangé la plus grande quantité de pizza ?',
          a > 2 * b ? A : B,
          [a > 2 * b ? B : A, 'Les deux quantités sont égales.'],
          `{${a}|8} ${a > 2 * b ? '>' : '<'} {${2 * b}|8}`
        ),
        'Comparer les fractions qui ont le même dénominateur.'
      ),
      H(
        Qq(
          `${A} affirme : « 8 est plus grand que 4, donc un huitième de pizza est plus grand qu'un quart. » Que faut-il répondre ?`,
          "C'est faux : plus il y a de parts, plus elles sont petites.",
          ["C'est juste.", "C'est faux : un huitième et un quart sont égaux."],
          '{1|4} = {2|8}, donc {1|8} < {1|4}.'
        ),
        'Imaginer la pizza coupée en 8, puis en 4.'
      )
    ]
  };
});
EX.x_pizzas6.dif = 1;
PB.b_fraccomp = (PB.b_fraccomp || '') + ' x_pizzas6';
