/* Contenu migré depuis Maths en série (src/lyc3.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { Nq, Qq, Vq, Mq, s_, Aq, NN, figF, ptsF, figTV, PTSn } from './lyc0';
import { signed, poly, pick, R, nf, rnd, V, P, mono } from './content';
import { tab, row, VIO, repere, svg, ln, INK, ORA, tx, some } from './figures';
import { NF_ } from './nouveau';
import { pr, F, nz } from './brevet';
import { D_ } from './cours';
import { fle, K, tt } from './film';
import { ex, H, EX } from './exos';
import { cz } from './texte';
import { PB } from './problemes';
/* ===== V11 : notions de première ===== */
(() => {
  const N: any = Nq,
    Q: any = Qq,
    W: any = Vq,
    MM: any = Mq,
    s: any = s_,
    sg: any = (b?: any) => signed(b),
    X2: any = '_x^{2}',
    ax: any = (a?: any, b: any = 0) => poly([a, b]),
    inf: any = '+∞';
  /* ---------- Tableau croisé, probabilités conditionnelles ---------- */
  const TC: any = () => {
    const T_: any = pick([50, 100, 200]),
      u: any = T_ / 50,
      [A, A2, B, B2, qui]: any = pick([
        ['fille', 'garçon', 'sport', 'pas de sport', 'élèves'],
        ['adulte', 'jeune', 'en ligne', 'en magasin', 'clients'],
        ['matin', 'soir', 'conforme', 'défaut', 'pièces'],
        ['interne', 'externe', 'cantine', 'sans cantine', 'élèves']
      ]),
      a: any = pick([20, 25, 30, 40].filter((z?: any) => z < 50)),
      n: any = a * u,
      ab: any = R(4, a - 4) * u,
      cb: any = R(4, 50 - a - 3) * u;
    return { T_, A, A2, B, B2, qui, a: n, ab, cb, b: ab + cb, x: n - ab, y: T_ - n - cb };
  };
  const tabC: any = (z?: any, f: any = {}) =>
    tab([
      ['', z.B, z.B2, 'total'],
      [z.A, f.ab ?? z.ab, f.x ?? z.x, f.a ?? z.a],
      [z.A2, f.cb ?? z.cb, f.y ?? z.y, f.c ?? z.T_ - z.a],
      ['total', f.b ?? z.b, f.d ?? z.T_ - z.b, z.T_]
    ]);
  const PA: any = (a?: any, b?: any) => `P<sub>${a}</sub>(${b})`;
  NF_('l_condi', '1111222223333', [
    () => {
      const z: any = TC();
      return MM(
        `Compléter le tableau croisé (${z.qui}).`,
        (f?: any) => tabC(z, { x: f(z.x), cb: f(z.cb), c: f(z.T_ - z.a), d: f(z.T_ - z.b) }),
        `Chaque total est la somme de sa ligne ou de sa colonne : ${z.a} − ${z.ab} = ${z.x} ; ${z.b} − ${z.ab} = ${z.cb}.`
      );
    },
    () => {
      const z: any = TC();
      return N(
        `Combien ${z.qui === 'élèves' ? "d'élèves" : 'de ' + z.qui} sont à la fois « ${z.A} » et « ${z.B} » ?${tabC(z)}`,
        z.ab,
        `On lit la case au croisement de la ligne « ${z.A} » et de la colonne « ${z.B} » : ${z.ab}`
      );
    },
    () => {
      const z: any = TC();
      return N(
        `On choisit au hasard parmi les ${z.T_} ${z.qui}. A est l'événement « ${z.A} ». Calculer P(A), sous forme décimale.${tabC(z)}`,
        z.a / z.T_,
        `P(A) = {${z.a}|${z.T_}} = ${nf(z.a / z.T_)}`
      );
    },
    () => {
      const z: any = TC();
      return N(
        `On choisit au hasard parmi les ${z.T_} ${z.qui}. A : « ${z.A} », B : « ${z.B} ». Calculer P(A ∩ B), sous forme décimale.${tabC(z)}`,
        z.ab / z.T_,
        `P(A ∩ B) = {${z.ab}|${z.T_}} = ${nf(z.ab / z.T_)}`
      );
    },
    () => {
      let z: any;
      do z = TC();
      while (!Number.isInteger((z.ab / z.a) * 100));
      return N(
        `Parmi le groupe « ${z.A} », quelle est la fréquence de « ${z.B} » ? Donner la forme décimale.${tabC(z)}`,
        z.ab / z.a,
        `On regarde seulement la ligne « ${z.A} » : {${z.ab}|${z.a}} = ${nf(z.ab / z.a)}`
      );
    },
    () => {
      const z: any = TC();
      return Q(
        `A : « ${z.A} », B : « ${z.B} ». Quel quotient donne ${PA('A', 'B')} ?${tabC(z)}`,
        `{${z.ab}|${z.a}}`,
        [`{${z.ab}|${z.T_}}`, `{${z.ab}|${z.b}}`, `{${z.a}|${z.T_}}`],
        `On sait que A est réalisé : on divise par l'effectif de A, ${z.a}.`
      );
    },
    () => {
      const a: any = pick([0.2, 0.4, 0.5, 0.8]),
        c: any = pick([0.1, 0.3, 0.5, 0.6, 0.9]);
      return N(
        `P(A) = ${nf(a)} et P(A ∩ B) = ${nf(rnd(a * c, 3))}. Calculer ${PA('A', 'B')}.`,
        c,
        `${PA('A', 'B')} = {P(A ∩ B)|P(A)} = {${nf(rnd(a * c, 3))}|${nf(a)}} = ${nf(c)}`
      );
    },
    () => {
      const z: any = TC();
      return Aq(
        `A : « ${z.A} », B : « ${z.B} ». Associer chaque probabilité à sa signification.`,
        [
          ['P(A ∩ B)', `« ${z.A} » et « ${z.B} », parmi tous`],
          [PA('A', 'B'), `« ${z.B} », parmi le groupe « ${z.A} »`],
          [PA('B', 'A'), `« ${z.A} », parmi le groupe « ${z.B} »`]
        ],
        'La lettre en indice donne le groupe dans lequel on se place.'
      );
    },
    () => {
      const g: any = pick([
        [
          'On tire un trèfle. Quelle est la probabilité que ce soit un roi ?',
          '{1|13}',
          ['{4|52}', '{1|52}', '{1|4}'],
          'Un jeu de 52 cartes contient 13 trèfles, dont un roi.'
        ],
        [
          'On tire une figure. Quelle est la probabilité que ce soit une dame ?',
          '{4|12}',
          ['{4|52}', '{12|52}', '{1|12}'],
          'Un jeu de 52 cartes contient 12 figures, dont 4 dames.'
        ],
        [
          'On tire une carte rouge. Quelle est la probabilité que ce soit un cœur ?',
          '{13|26}',
          ['{13|52}', '{26|52}', '{1|26}'],
          'Un jeu de 52 cartes contient 26 cartes rouges, dont 13 cœurs.'
        ]
      ]);
      return Q('Le jeu contient 52 cartes. ' + g[0], g[1], g[2], g[3]);
    },
    () => {
      let z: any;
      do z = TC();
      while (!Number.isInteger((z.ab / z.b) * 100));
      return MM(
        `A : « ${z.A} », B : « ${z.B} ». Compléter.${tabC(z)}`,
        (f?: any) => row(`${PA('B', 'A')} = ${f.fr(z.ab, z.b)} = ${f(z.ab / z.b)}`),
        `On sait que B est réalisé : on se place dans la colonne « ${z.B} », d'effectif ${z.b}.`
      );
    },
    () => {
      let z: any;
      do z = TC();
      while (!Number.isInteger((z.ab / z.a) * 100) || !Number.isInteger((z.cb / (z.T_ - z.a)) * 100) || z.ab / z.a === z.cb / (z.T_ - z.a));
      const p: any = z.ab / z.a,
        q: any = z.cb / (z.T_ - z.a);
      return Q(
        `Dans quel groupe la part de « ${z.B} » est-elle la plus grande ?${tabC(z)}`,
        `le groupe « ${p > q ? z.A : z.A2} »`,
        [`le groupe « ${p > q ? z.A2 : z.A} »`, 'Elle est la même dans les deux groupes.'],
        `« ${z.A} » : {${z.ab}|${z.a}} = ${nf(p)}<br>« ${z.A2} » : {${z.cb}|${z.T_ - z.a}} = ${nf(q)}`
      );
    },
    () => {
      const n: any = pick([200, 400, 1000]),
        p: any = pick([10, 20, 30]),
        k: any = pick([50, 60, 80]);
      return MM(
        `Une usine contrôle ${nf(n)} pièces. ${p} % viennent de la machine A, et ${k} % des pièces de A sont conformes. Compléter.`,
        (f?: any) => row(`pièces de la machine A : ${f((n * p) / 100)}`, `pièces de A conformes : ${f((n * p * k) / 10000)}`),
        `${nf(n)} × ${nf(p / 100)} = ${(n * p) / 100}<br>${(n * p) / 100} × ${nf(k / 100)} = ${(n * p * k) / 10000}`
      );
    },
    () => {
      const z: any = TC(),
        q: any = pr();
      return Q(
        `${tabC(z)}Pour calculer la probabilité de « ${z.B} » sachant « ${z.A} », ${q} calcule {${z.ab}|${z.T_}}. Quelle est l'erreur ?`,
        `Il fallait diviser par ${z.a}, l'effectif de « ${z.A} ».`,
        [`Il fallait diviser par ${z.b}, l'effectif de « ${z.B} ».`, "Il n'y a pas d'erreur."],
        'Le mot « sachant » réduit le groupe étudié.'
      );
    }
  ]);
  NN('l_condi', {
    p: () => {
      let z: any;
      do z = TC();
      while (!Number.isInteger((z.ab / z.a) * 100));
      return [
        `A : « ${z.A} », B : « ${z.B} ». Calculer ${PA('A', 'B')}.${tabC(z)}`,
        [
          s(`On sait que § est réalisé`, 'Quel événement est écrit en indice ?', ['A', 'B'], "L'indice donne le groupe étudié."),
          s('Effectif de A : §', `Combien y a-t-il de ${z.qui} dans A ?`, z.a, `Lire le total de la ligne « ${z.A} ».`),
          s('Effectif de A ∩ B : §', 'Combien sont aussi dans B ?', z.ab, 'Lire la case au croisement.'),
          s(`${PA('A', 'B')} = {[[${z.ab}]]|[[${z.a}]]} = §`, 'Quel est le résultat, sous forme décimale ?', z.ab / z.a, 'Diviser les deux effectifs.')
        ]
      ];
    },
    v: [
      'P<sub>A</sub>(B) se lit « probabilité de B sachant A ».',
      'Dans un tableau croisé, chaque total est la somme de sa ligne ou de sa colonne.',
      "P(A ∩ B) se calcule avec l'effectif total."
    ],
    f: [
      ['P<sub>A</sub>(B) et P<sub>B</sub>(A) sont toujours égales.', 'On ne divise pas par le même effectif.'],
      ["Pour calculer P<sub>A</sub>(B), on divise par l'effectif total.", "On divise par l'effectif de A."],
      ['P(A ∩ B) est la probabilité que A ou B se réalise.', "C'est la probabilité que A et B se réalisent tous les deux."]
    ],
    r: [
      ['P(A)', '{effectif de A|effectif total}'],
      ['P(A ∩ B)', '{effectif de A ∩ B|effectif total}'],
      ['P<sub>A</sub>(B)', '{effectif de A ∩ B|effectif de A}'],
      ['P<sub>B</sub>(A)', '{effectif de A ∩ B|effectif de B}']
    ],
    o: ["Repérer l'événement écrit en indice", "Lire l'effectif de ce groupe", "Lire l'effectif de l'intersection", 'Diviser le second par le premier']
  });
  D_('l_condi', {
    l: '« Sachant A » : on regarde seulement la ligne de A.',
    d: [
      "Un *tableau croisé* d'effectifs présente {{deux caractères à la fois}} : un en ligne, un en colonne.",
      'La *probabilité conditionnelle* P<sub>A</sub>(B) est la probabilité de B {{sachant que A est réalisé}}.',
      'Une *fréquence conditionnelle* est une fréquence calculée {{dans un seul groupe}}.'
    ],
    r: [
      'P(A) = {effectif de A|effectif total} et P(A ∩ B) = {effectif de A ∩ B|{{effectif total}}}'.replace('{{effectif total}}', 'effectif total') +
        ' : on compare {{à tout le monde}}.',
      'P<sub>A</sub>(B) = {effectif de A ∩ B|effectif de A} : on compare {{au groupe A}} seulement.',
      "P<sub>A</sub>(B) = {P(A ∩ B)|P(A)}, si P(A) {{n'est pas nul}}."
    ],
    m: [
      'Repérer le groupe connu, écrit en indice.',
      "Lire l'effectif de ce groupe et celui de l'intersection.",
      "Diviser l'effectif de l'intersection par celui du groupe."
    ],
    ex: [
      'Sur 100 élèves, 40 sont internes et 10 internes font du sport. Calculer la probabilité de « sport » sachant « interne ».',
      'P(internes) = {40|100} = 0,4',
      'P(interne et sport) = {10|100} = 0,1',
      'Probabilité de « sport » sachant « interne » : {10|40} = 0,25'
    ]
  });
  /* ---------- f(x) = g(x) ---------- */
  const deux: any = () => {
    const p: any = pick([
        [-1, 2],
        [0, 2],
        [-1, 1],
        [0, 1],
        [1, 2],
        [-2, 1],
        [-2, 0],
        [0, 3],
        [1, 3]
      ]),
      c: any = pick([0, 1, -1, 2]),
      S: any = p[0] + p[1],
      P_: any = p[0] * p[1];
    return { x1: p[0], x2: p[1], f: (x?: any) => x * x + c, g: (x?: any) => S * x - P_ + c, S, c, b: c - P_ };
  };
  const fD: any = (z?: any) =>
    figF({ x0: -3, x1: 4, y0: -2, y1: 9, u: 19 }, { p: ptsF(z.f, -3, 4, -2, 9), n: '' }, { p: ptsF(z.g, -3, 4, -2, 9), n: '' }) +
    '<div class="sub">Parabole : courbe de _f. Droite : courbe de _g.</div>'.replace(/_([fg])/g, (_?: any, l?: any) => V(l));
  NF_('l_fg', '1111222333', [
    () => {
      const z: any = deux();
      return MM(
        "Résoudre graphiquement l'équation _f(_x) = _g(_x). Donner les solutions, de la plus petite à la plus grande.",
        (f?: any) => row(`_x = ${f(z.x1)} ou _x = ${f(z.x2)}`),
        `Les deux courbes se coupent aux points d'abscisses ${nf(z.x1)} et ${nf(z.x2)}.`,
        { fig: fD(z) }
      );
    },
    () => {
      const z: any = deux(),
        i: any = pick([z.x1, z.x2]);
      return N(
        `Les courbes de _f et de _g se coupent au point d'abscisse ${nf(i)}. Lire l'ordonnée de ce point.`,
        z.f(i),
        `Au point commun, _f(${nf(i)}) = _g(${nf(i)}) = ${nf(z.f(i))}.`,
        { fig: fD(z) }
      );
    },
    () => {
      const z: any = deux(),
        a: any = R(-2, 3),
        c: any = z.f(a),
        d: any = z.g(a),
        v: any = c === d ? '=' : c > d ? '&gt;' : '&lt;';
      return Q(
        `Comparer _f(${nf(a)}) et _g(${nf(a)}) à l'aide du graphique.`,
        `_f(${nf(a)}) ${v} _g(${nf(a)})`,
        ['=', '&gt;', '&lt;'].filter((t?: any) => t !== v).map((t?: any) => `_f(${nf(a)}) ${t} _g(${nf(a)})`),
        `Pour _x = ${nf(a)}, la courbe de _f est ${c === d ? 'au même niveau que' : c > d ? 'au-dessus de' : 'au-dessous de'} celle de _g.`,
        { fig: fD(z) }
      );
    },
    () => {
      const n: any = R(0, 3);
      return N(
        `Sur un graphique, les courbes de _f et de _g ont ${['zéro point commun', 'un seul point commun', 'deux points communs', 'trois points communs'][n]}. Combien de solutions a l'équation _f(_x) = _g(_x) ?`,
        n,
        'Chaque point commun donne une solution : son abscisse.'
      );
    },
    () => {
      const z: any = deux();
      return Q(
        "Résoudre graphiquement l'inéquation _f(_x) ≤ _g(_x) sur [−3 ; 4].",
        `[${nf(z.x1)} ; ${nf(z.x2)}]`,
        [`[−3 ; ${nf(z.x1)}] ∪ [${nf(z.x2)} ; 4]`, `[${nf(Math.min(z.f(z.x1), z.f(z.x2)))} ; ${nf(Math.max(z.f(z.x1), z.f(z.x2)))}]`],
        'On garde les abscisses où la parabole est au-dessous de la droite, points communs compris.',
        { fig: fD(z) }
      );
    },
    () => {
      const z: any = deux();
      return Q(
        "Résoudre graphiquement l'inéquation _f(_x) ≥ _g(_x) sur [−3 ; 4].",
        `[−3 ; ${nf(z.x1)}] ∪ [${nf(z.x2)} ; 4]`,
        [`[${nf(z.x1)} ; ${nf(z.x2)}]`, '[−3 ; 4]'],
        'On garde les abscisses où la parabole est au-dessus de la droite, points communs compris.',
        { fig: fD(z) }
      );
    },
    () => {
      const z: any = deux(),
        v: any = alea() < 0.5,
        a: any = v ? pick([z.x1, z.x2]) : z.x2 + 1;
      return W(
        `Pour _f(_x) = ${X2}${z.c ? sg(z.c) : ''} et _g(_x) = ${ax(z.S, z.b) || 0}, le nombre ${nf(a)} est solution de _f(_x) = _g(_x).`,
        v,
        `_f(${nf(a)}) = ${nf(z.f(a))} et _g(${nf(a)}) = ${nf(z.g(a))}`
      );
    },
    () => {
      const x: any = R(3, 9),
        a: any = R(8, 15),
        c: any = R(2, 5),
        F_: any = (a - c) * x;
      return N(
        `La recette de ${V('q')} objets vendus est R(${V('q')}) = ${a}${V('q')}. Le coût est C(${V('q')}) = ${c}${V('q')} + ${F_}. Pour quelle quantité les deux courbes se coupent-elles ?`,
        x,
        `${a}${V('q')} = ${c}${V('q')} + ${F_}<br>${a - c}${V('q')} = ${F_}<br>${V('q')} = ${x}`
      );
    },
    () => {
      const x: any = R(2, 4),
        a: any = R(1, 2),
        b: any = R(0, 1),
        c: any = -1,
        d: any = a * x + b + x,
        f: any = (t?: any) => a * t + b,
        g: any = (t?: any) => d - t,
        o: any = { x0: 0, x1: 7, y0: 0, y1: 10, u: 19, xn: 'mois', yn: '× 100' };
      return MM(
        "Les droites montrent le nombre d'abonnés de deux chaînes, en centaines. Celle qui monte représente la chaîne A. Compléter.",
        (k?: any) => row(`égalité au bout de ${k(x)} mois`, `nombre d'abonnés à ce moment : ${k(100 * f(x))}`),
        `Les droites se coupent au point (${x} ; ${f(x)}). ${f(x)} centaines font ${100 * f(x)} abonnés.`,
        { fig: figF(o, f, g) }
      );
    },
    () => {
      const q: any = pr(),
        z: any = deux();
      return Q(
        `Pour résoudre _f(_x) = _g(_x), ${q} lit les ordonnées des points communs. Que faut-il répondre ?`,
        "C'est faux : les solutions sont les abscisses.",
        ["C'est juste.", "C'est faux : il faut lire les points où les courbes coupent les axes."],
        `Ici, les solutions sont ${nf(z.x1)} et ${nf(z.x2)}.`,
        { fig: fD(z) }
      );
    }
  ]);
  NN('l_fg', {
    p: () => {
      const z: any = deux();
      return [
        `Résoudre graphiquement _f(_x) = _g(_x), puis _f(_x) ≤ _g(_x).${fD(z)}`,
        [
          s('Les courbes ont § points communs', 'Combien y a-t-il de points communs ?', 2, 'Chercher où la droite coupe la parabole.'),
          s('Première solution : _x = §', 'Quelle est la plus petite abscisse ?', z.x1, "Lire sur l'axe horizontal."),
          s('Seconde solution : _x = §', 'Quelle est la plus grande abscisse ?', z.x2, "Lire sur l'axe horizontal."),
          s(
            `Entre [[${nf(z.x1)}]] et [[${nf(z.x2)}]], la courbe de _f est § de celle de _g`,
            'Où est la parabole ?',
            ['au-dessous', 'au-dessus'],
            'Les solutions de _f(_x) ≤ _g(_x) sont les nombres de cet intervalle.'
          )
        ]
      ];
    },
    v: [
      'Les solutions de _f(_x) = _g(_x) sont les abscisses des points communs.',
      'Quand la courbe de _f est au-dessus, _f(_x) est plus grand que _g(_x).',
      "Deux courbes peuvent n'avoir aucun point commun."
    ],
    f: [
      ['Les solutions de _f(_x) = _g(_x) sont des ordonnées.', 'Ce sont les abscisses des points communs.'],
      ['Pour résoudre _f(_x) ≥ _g(_x), on garde les points où la courbe de _f est au-dessous.', 'Il faut que la courbe de _f soit au-dessus.'],
      ['Si deux courbes se coupent, elles se coupent toujours une seule fois.', 'Une droite et une parabole peuvent se couper deux fois.']
    ],
    r: [
      ['_f(_x) = _g(_x)', 'points communs aux deux courbes'],
      ['_f(_x) ≥ _g(_x)', 'courbe de _f au-dessus'],
      ['_f(_x) ≤ _g(_x)', 'courbe de _f au-dessous'],
      ['pas de point commun', 'pas de solution']
    ],
    o: ['Tracer les deux courbes', 'Repérer les points communs', 'Lire leurs abscisses', 'Comparer les positions des courbes entre ces points']
  });
  D_('l_fg', {
    l: 'Les points communs donnent les solutions de _f(_x) = _g(_x).',
    d: [
      "*Résoudre graphiquement* _f(_x) = _g(_x), c'est chercher {{les points communs}} aux deux courbes.",
      "Le *point d'intersection* de deux courbes est un point qui {{appartient aux deux}} courbes."
    ],
    r: [
      "Les solutions de _f(_x) = _g(_x) sont {{les abscisses des points}} d'intersection.",
      'Les solutions de _f(_x) ≥ _g(_x) sont les abscisses des points où la courbe de _f est {{au-dessus de celle}} de _g, ou la touche.',
      'Une lecture graphique donne souvent {{une valeur approchée}}.'
    ],
    m: [
      "Repérer les points d'intersection.",
      "Lire leurs abscisses : ce sont les solutions de l'équation.",
      'Entre ces points, regarder quelle courbe est au-dessus.'
    ],
    ex: [
      'Les courbes se coupent aux points (−1 ; 1) et (2 ; 4). Résoudre _f(_x) = _g(_x), puis _f(_x) ≤ _g(_x).',
      '_f(_x) = _g(_x) a pour solutions −1 et 2.',
      'Entre −1 et 2, la courbe de _f est au-dessous.',
      '_f(_x) ≤ _g(_x) a pour solutions les nombres de [−1 ; 2].'
    ]
  });
  /* ---------- Racines, forme factorisée et signe d'un polynôme de degré 2 ---------- */
  const fac: any = (a?: any, p?: any, q?: any) => {
      const t: any = (r?: any) => (r === 0 ? '_x' : `(_x${sg(-r)})`);
      return (a === 1 ? '' : a === -1 ? '−' : nf(a)) + t(p) + t(q);
    },
    P2: any = (a?: any, p?: any, q?: any) => poly([a, -a * (p + q), a * p * q]);
  const RC: any = () => {
    const p: any = R(-4, 3),
      q: any = p + R(1, 5);
    return [p, q, pick([1, 1, 2, -1, -2])];
  };
  const fig2: any = (a?: any, p?: any, q?: any) => figF({ x0: -3, x1: 5, y0: -5, y1: 5, u: 20 }, (x?: any) => a * (x - p) * (x - q)),
    petit: any = () => {
      const p: any = R(-2, 1),
        q: any = p + pick([2, 3, 4]);
      return [p, q, pick([1, -1])];
    };
  NF_('l_racines', '1111222223333', [
    () => {
      const [p, q, a]: any = petit();
      return MM(
        "La parabole coupe l'axe des abscisses en deux points. Lire les racines du polynôme, de la plus petite à la plus grande.",
        (f?: any) => row(`${f(p)} et ${f(q)}`),
        `_f(_x) = 0 pour _x = ${nf(p)} et _x = ${nf(q)}.`,
        { fig: fig2(a, p, q) }
      );
    },
    () => {
      const [p, q, a]: any = RC(),
        v: any = alea() < 0.5,
        x: any = v ? pick([p, q]) : q + R(1, 2);
      return W(
        `Le nombre ${nf(x)} est une racine de _f(_x) = ${P2(a, p, q)}.`,
        v,
        `_f(${nf(x)}) = ${nf(a * (x - p) * (x - q))}. ${v ? "L'image est nulle" : "L'image n'est pas nulle"}.`
      );
    },
    () => {
      const [p, q, a]: any = RC();
      return MM(
        `Donner les racines de _f(_x) = ${fac(a, p, q)}, de la plus petite à la plus grande.`,
        (f?: any) => row(`${f(p)} et ${f(q)}`),
        `Un produit est nul si l'un de ses facteurs est nul.<br>_x${sg(-p) || ''} = 0 donne _x = ${nf(p)}. _x${sg(-q) || ''} = 0 donne _x = ${nf(q)}.`.replace(
          /_x \+ 0 = 0|_x = 0 donne _x = 0/g,
          '_x = 0 est une racine'
        )
      );
    },
    () => {
      const [p, q, a]: any = petit();
      return Q(
        'Quel est le signe de _f(_x) entre les deux racines ?',
        a > 0 ? 'négatif' : 'positif',
        [a > 0 ? 'positif' : 'négatif'],
        `Entre les racines, la courbe est ${a > 0 ? 'au-dessous' : 'au-dessus'} de l'axe des abscisses.`,
        { fig: fig2(a, p, q) }
      );
    },
    () => {
      const [p, q, a]: any = RC();
      return Q(
        `Le polynôme _f(_x) = ${P2(a, p, q)} a pour racines ${nf(p)} et ${nf(q)}. Quelle est sa forme factorisée ?`,
        fac(a, p, q),
        [fac(a, -p, -q), fac(-a, p, q)].filter((t?: any) => t !== fac(a, p, q)),
        `La forme factorisée est a(_x − x<sub>1</sub>)(_x − x<sub>2</sub>), avec a = ${nf(a)}.`
      );
    },
    () => {
      const [p, q, a]: any = petit(),
        s1: any = a > 0 ? '+' : '−',
        s2: any = a > 0 ? '−' : '+';
      return MM(
        `Compléter le signe de _f(_x) = ${P2(a, p, q)}, qui a pour racines ${nf(p)} et ${nf(q)}.`,
        (f?: any) =>
          row(
            `avant ${nf(p)} : ${f.s(s1, ['+', '−'], 1)}`,
            `entre ${nf(p)} et ${nf(q)} : ${f.s(s2, ['+', '−'], 1)}`,
            `après ${nf(q)} : ${f.s(s1, ['+', '−'], 1)}`
          ),
        `Le coefficient de ${X2} est ${a > 0 ? 'positif' : 'négatif'} : le polynôme a ce signe à l'extérieur des racines.`
      );
    },
    () => {
      const [p, q, a]: any = petit();
      return Q(
        `_f(_x) = ${P2(a, p, q)} a pour racines ${nf(p)} et ${nf(q)}. Résoudre l'inéquation _f(_x) ≥ 0.`,
        a > 0 ? `]−∞ ; ${nf(p)}] ∪ [${nf(q)} ; ${inf}[` : `[${nf(p)} ; ${nf(q)}]`,
        [a < 0 ? `]−∞ ; ${nf(p)}] ∪ [${nf(q)} ; ${inf}[` : `[${nf(p)} ; ${nf(q)}]`, `[${nf(q)} ; ${inf}[`],
        `La parabole est tournée vers le ${a > 0 ? 'haut' : 'bas'} : _f(_x) est positif ${a > 0 ? "à l'extérieur des" : 'entre les'} racines.`
      );
    },
    () => {
      const k: any = R(2, 9),
        a: any = pick([1, 2, 3]);
      return MM(
        `Résoudre l'équation ${poly([a, 0, -a * k * k])} = 0.`,
        (f?: any) => row(`${X2} = ${f(k * k)}`, `_x = ${f(-k)} ou _x = ${f(k)}`),
        `{${a * k * k}|${a}} = ${k * k}<br>${k}^{2} = ${k * k} et (−${k})^{2} = ${k * k}`
      );
    },
    () => {
      const h: any = R(-2, 3),
        n: any = pick([0, 1, 2]),
        up: any = alea() < 0.5,
        y0: any = n === 1 ? 0 : (n === 2) === up ? -R(1, 3) : R(1, 3);
      return N(
        'Combien de racines a ce polynôme de degré 2 ?',
        n,
        n
          ? `La parabole ${n === 1 ? "touche l'axe des abscisses en un seul point" : "coupe l'axe des abscisses en deux points"}.`
          : "La parabole ne coupe pas l'axe des abscisses.",
        { fig: figF({ x0: -5, x1: 6, y0: -5, y1: 5, u: 19 }, (x?: any) => (up ? 1 : -1) * (x - h) ** 2 + y0) }
      );
    },
    () => {
      const [p, q, a]: any = RC();
      if (p === 0 || q === 0) return F.l_racines[9]();
      return MM(
        `Le nombre ${nf(p)} est une racine de ${P2(a, p, q)}. Trouver l'autre racine.`,
        (f?: any) => row(`produit des racines : ${f(p * q)}`, `autre racine : ${f(q)}`),
        `Le produit des racines est égal à {c|a} = {${nf(a * p * q)}|${nf(a)}} = ${nf(p * q)}.<br>{${nf(p * q)}|${nf(p)}} = ${nf(q)}`
      );
    },
    () => {
      const p: any = R(2, 5) * 10,
        q: any = p + R(2, 6) * 10;
      return MM(
        `Le bénéfice d'un atelier pour _x objets est B(_x) = −(_x − ${p})(_x − ${q}). Quand le bénéfice est-il positif ?`,
        (f?: any) => row(`entre ${f(p)} et ${f(q)} objets`),
        `Les racines sont ${p} et ${q}. Le coefficient de ${X2} est −1 : le bénéfice est positif entre les racines.`
      );
    },
    () => {
      const t: any = R(2, 6);
      return N(
        `Un ballon a pour hauteur h(_x) = −5_x(_x − ${t}), en mètres, après _x secondes. Au bout de combien de secondes retombe-t-il au sol ?`,
        t,
        `h(_x) = 0 pour _x = 0, le départ, et pour _x = ${t}, le retour au sol.`,
        { unit: 's' }
      );
    },
    () => {
      const p: any = R(1, 4),
        q: any = p + R(1, 4),
        n: any = pr();
      return Q(
        `${n} dit que les racines de (_x − ${p})(_x + ${q}) sont ${p} et ${q}. Que faut-il répondre ?`,
        `C'est faux : les racines sont ${p} et −${q}.`,
        ["C'est juste.", `C'est faux : les racines sont −${p} et ${q}.`],
        `_x + ${q} = 0 donne _x = −${q}.`
      );
    }
  ]);
  NN('l_racines', {
    p: () => {
      const p: any = R(1, 3),
        q: any = p + R(1, 4),
        a: any = pick([1, 2]);
      return [
        `Le polynôme _f(_x) = ${P2(a, p, q)} a pour racines ${p} et ${q}. Écrire sa forme factorisée et étudier son signe.`,
        [
          s(`_f([[${p}]]) = §`, "Quelle est l'image d'une racine ?", 0, "C'est la définition d'une racine."),
          s(`_f(_x) = §(_x − [[${p}]])(_x − [[${q}]])`, 'Quel nombre se place devant les parenthèses ?', a, "C'est le coefficient de _x^{2}."),
          s(
            'La parabole est tournée vers §',
            'Le coefficient de _x^{2} est positif. Comment est la parabole ?',
            ['le haut', 'le bas'],
            'Penser à la courbe de la fonction carré.'
          ),
          s(
            `Entre [[${p}]] et [[${q}]], _f(_x) est §`,
            'Quel est le signe entre les racines ?',
            ['négatif', 'positif'],
            "Entre les racines, la courbe est au-dessous de l'axe."
          )
        ]
      ];
    },
    v: [
      "Une racine est un nombre dont l'image est 0.",
      'Un polynôme de degré 2 a au plus deux racines.',
      "Les racines se lisent où la courbe coupe l'axe des abscisses."
    ],
    f: [
      ['Un polynôme de degré 2 a toujours deux racines.', 'Il peut en avoir zéro, une ou deux.'],
      ['Les racines de (_x − 2)(_x + 5) sont 2 et 5.', 'Les racines sont 2 et −5.'],
      ["La racine d'un polynôme est l'image de 0.", "C'est un antécédent de 0."]
    ],
    r: [
      ["deux points sur l'axe", 'deux racines'],
      ["un seul point sur l'axe", 'une racine'],
      ["aucun point sur l'axe", 'aucune racine'],
      ['forme factorisée', 'produit de facteurs']
    ],
    o: ['Trouver les racines', 'Écrire la forme factorisée', 'Regarder le signe du coefficient de _x^{2}', 'Remplir le tableau de signes']
  });
  D_('l_racines', {
    l: "Les racines sont les abscisses des points situés sur l'axe horizontal.",
    d: [
      "Une *fonction polynôme de degré 2* s'écrit {{_f(_x) = a_x^{2} + b_x + c}}, avec a différent de 0.",
      "Une *racine* est un nombre dont {{l'image est zéro}} : c'est une solution de _f(_x) = 0.",
      "La *forme factorisée* est l'écriture {{sous la forme d'un produit}} : a(_x − x<sub>1</sub>)(_x − x<sub>2</sub>), où x<sub>1</sub> et x<sub>2</sub> sont les racines."
    ],
    r: [
      'Un polynôme de degré 2 a {{zéro, une ou deux}} racines.',
      'La parabole est tournée vers le haut si {{a est positif}}, vers le bas si a est négatif.',
      "Le polynôme est {{du signe de a}} à l'extérieur des racines, et du signe contraire entre les racines.",
      'Le produit des deux racines est égal à {c|a} : cela permet de trouver {{la seconde racine}}.'
    ],
    m: [
      'Trouver les racines par le calcul ou sur la courbe.',
      'Écrire la forme factorisée avec le coefficient a.',
      "En déduire le signe : du signe de a à l'extérieur des racines."
    ],
    ex: [
      '_f(_x) = 2_x^{2} − 8_x + 6 a pour racines 1 et 3. Donner sa forme factorisée et son signe.',
      'Vérification : _f(1) = 2 − 8 + 6 = 0',
      '_f(3) = 18 − 24 + 6 = 0',
      '_f(_x) = 2(_x − 1)(_x − 3)',
      'a = 2 est positif : _f(_x) est négatif entre 1 et 3, positif ailleurs.'
    ]
  });
  /* ---------- Signe de la dérivée et tableau de variations ---------- */
  const DV: any = () => {
    const a: any = pick([1, 2, 3, -1, -2, -3]),
      h: any = nz(-3, 4),
      c: any = R(-6, 9),
      b: any = -2 * a * h,
      m: any = a * h * h + b * h + c;
    return { a, h, b, c, m, f: poly([a, b, c]), d: ax(2 * a, b) };
  };
  const tvD: any = (z?: any) =>
    figTV(
      ['−∞', nf(z.h), inf],
      [
        ['', z.a > 0 ? 1 : 0],
        [nf(z.m), z.a > 0 ? 0 : 1],
        ['', z.a > 0 ? 1 : 0]
      ],
      z.a > 0 ? ['−', '+'] : ['+', '−']
    );
  NF_('l_signe', '1111222333', [
    () => {
      const p: any = alea() < 0.5,
        a: any = R(-3, 2),
        b: any = a + R(2, 5);
      return Q(
        `Sur l'intervalle [${nf(a)} ; ${nf(b)}], _f′(_x) est ${p ? 'positif' : 'négatif'}. Que peut-on dire de _f sur cet intervalle ?`,
        `_f est ${p ? 'croissante' : 'décroissante'}`,
        [`_f est ${p ? 'décroissante' : 'croissante'}`, `_f est ${p ? 'positive' : 'négative'}`],
        `Le signe de la dérivée donne le sens de variation, pas le signe de _f(_x).`
      );
    },
    () => {
      const z: any = DV();
      return N(
        `La dérivée d'une fonction est _f′(_x) = ${z.d}. Pour quelle valeur de _x s'annule-t-elle ?`,
        z.h,
        `${z.d} = 0<br>${ax(2 * z.a)} = ${nf(-z.b)}<br>_x = ${nf(z.h)}`
      );
    },
    () => {
      const z: any = DV(),
        x: any = z.h + pick([-1, 1]) * R(1, 3),
        v: any = 2 * z.a * x + z.b;
      return Q(
        `_f′(_x) = ${z.d}. Quel est le signe de _f′(${nf(x)}) ?`,
        v > 0 ? 'positif' : 'négatif',
        [v > 0 ? 'négatif' : 'positif', 'nul'],
        `_f′(${nf(x)}) = ${nf(2 * z.a)} × ${P(x)}${sg(z.b)} = ${nf(v)}`
      );
    },
    () => {
      const z: any = DV(),
        i: any = R(0, 1),
        cr: any = z.a > 0 === (i === 1);
      return Q(
        `D'après le tableau, comment varie _f ${i ? 'après' : 'avant'} ${nf(z.h)} ?`,
        cr ? 'Elle est croissante.' : 'Elle est décroissante.',
        [cr ? 'Elle est décroissante.' : 'Elle est croissante.'],
        `_f′(_x) est ${cr ? 'positif' : 'négatif'} : la flèche ${cr ? 'monte' : 'descend'}.`,
        { fig: tvD(z) }
      );
    },
    () => {
      const z: any = DV(),
        g: any = ['+', '−'];
      return MM(
        `On étudie _f(_x) = ${z.f}. Sa dérivée est _f′(_x) = ${z.d}. Compléter le signe de _f′(_x).`,
        (f?: any) =>
          row(
            `_f′(_x) = 0 pour _x = ${f(z.h)}`,
            `avant cette valeur : ${f.s(z.a > 0 ? '−' : '+', g, 1)}`,
            `après cette valeur : ${f.s(z.a > 0 ? '+' : '−', g, 1)}`
          ),
        `Le coefficient directeur de _f′ est ${nf(2 * z.a)}, ${z.a > 0 ? 'positif : _f′ passe du négatif au positif' : 'négatif : _f′ passe du positif au négatif'}.`
      );
    },
    () => {
      const z: any = DV();
      return Q(
        `_f′(_x) = ${z.d}. Sur quel intervalle la fonction _f est-elle croissante ?`,
        z.a > 0 ? `[${nf(z.h)} ; ${inf}[` : `]−∞ ; ${nf(z.h)}]`,
        [z.a > 0 ? `]−∞ ; ${nf(z.h)}]` : `[${nf(z.h)} ; ${inf}[`, `]−∞ ; ${inf}[`],
        `_f est croissante quand _f′(_x) est positif, donc ${z.a > 0 ? 'après' : 'avant'} ${nf(z.h)}.`
      );
    },
    () => {
      const z: any = DV(),
        y: any = { ...z, a: -z.a };
      return Q(
        `Soit _f(_x) = ${z.f}. Quel tableau de variations correspond à _f ?<div>Tableau 1</div>${tvD(z)}<div>Tableau 2</div>${tvD(y)}`,
        'le tableau 1',
        ['le tableau 2'],
        `Le coefficient de ${X2} est ${z.a > 0 ? 'positif' : 'négatif'} : la fonction ${z.a > 0 ? 'décroît puis croît' : 'croît puis décroît'}.`
      );
    },
    () => {
      const z: any = DV();
      return MM(
        `On étudie _f(_x) = ${z.f}. Compléter.`,
        (f?: any) =>
          row(
            `_f′(_x) = ${f(2 * z.a)}_x ${z.b < 0 ? '−' : '+'} ${f(Math.abs(z.b))}`,
            `_f′(_x) = 0 pour _x = ${f(z.h)}`,
            `${z.a > 0 ? 'minimum' : 'maximum'} : _f(${nf(z.h)}) = ${f(z.m)}`
          ),
        `Dérivée de ${mono(z.a, 2, true)} : ${ax(2 * z.a)}<br>${ax(2 * z.a)} = ${nf(-z.b)} donne _x = ${nf(z.h)}.<br>_f(${nf(z.h)}) = ${nf(z.m)}`
      );
    },
    () => {
      const h: any = R(3, 9),
        m: any = R(20, 60),
        c: any = m + h * h;
      return MM(
        `Le bénéfice, en centaines d'euros, pour _x tonnes vendues est B(_x) = −${X2} + ${2 * h}_x + ${m}. Pour quelle quantité le bénéfice est-il maximal ?`,
        (f?: any) => row(`B′(_x) = −2_x + ${f(2 * h)}`, `_x = ${f(h)} tonnes`, `bénéfice maximal : ${f(c)}`),
        `−2_x + ${2 * h} = 0 donne _x = ${h}.<br>B(${h}) = −${h * h} + ${2 * h * h} + ${m} = ${c}`
      );
    },
    () => {
      const z: any = DV(),
        q: any = pr();
      return Q(
        `_f′(_x) est positif sur [1 ; 5]. ${q} en déduit que la courbe de _f est au-dessus de l'axe des abscisses. Que faut-il répondre ?`,
        "C'est faux : on sait seulement que la courbe monte.",
        ["C'est juste.", "C'est faux : la courbe descend."],
        'Le signe de la dérivée renseigne sur les variations de la fonction, pas sur son signe.'
      );
    }
  ]);
  NN('l_signe', {
    p: () => {
      const z: any = DV();
      return [
        `Étudier les variations de _f(_x) = ${z.f}.`,
        [
          s(`_f′(_x) = §_x${sg(z.b)}`, 'Quel est le coefficient de _x dans la dérivée ?', 2 * z.a, `La dérivée de ${mono(z.a, 2, true)} est 2 × ${P(z.a)}_x.`),
          s(`[[${z.d}]] = 0 pour _x = §`, "Quand la dérivée s'annule-t-elle ?", z.h, "Résoudre l'équation."),
          s(
            `Avant [[${nf(z.h)}]], _f′(_x) est §`,
            `Quel est le signe de la dérivée avant ${nf(z.h)} ?`,
            z.a > 0 ? ['négatif', 'positif'] : ['positif', 'négatif'],
            `Essayer avec _x = ${nf(z.h - 1)}.`
          ),
          s(
            `En [[${nf(z.h)}]], la fonction a §`,
            'Que se passe-t-il à cet endroit ?',
            z.a > 0 ? ['un minimum', 'un maximum'] : ['un maximum', 'un minimum'],
            z.a > 0 ? 'Elle descend, puis elle monte.' : 'Elle monte, puis elle descend.'
          )
        ]
      ];
    },
    v: [
      'Quand _f′(_x) est positif, la fonction _f est croissante.',
      'Un extremum correspond à un changement de signe de la dérivée.',
      "La dérivée d'un polynôme de degré 2 est une fonction affine."
    ],
    f: [
      ['Quand _f′(_x) est positif, _f(_x) est positif.', 'Le signe de _f′ donne les variations de _f, pas son signe.'],
      ['Le maximum se trouve où _f(_x) = 0.', 'On cherche où _f′(_x) = 0.'],
      ['Si _f est décroissante, _f′(_x) est positif.', '_f′(_x) est négatif.']
    ],
    r: [
      ['_f′(_x) &gt; 0', '_f croissante'],
      ['_f′(_x) &lt; 0', '_f décroissante'],
      ['_f′ passe de + à −', 'maximum'],
      ['_f′ passe de − à +', 'minimum']
    ],
    o: ['Calculer la dérivée', 'Résoudre _f′(_x) = 0', 'Étudier le signe de _f′(_x)', 'Dresser le tableau de variations']
  });
  D_('l_signe', {
    l: 'Le signe de _f′ donne le sens des flèches.',
    d: [
      "*Étudier les variations* d'une fonction, c'est dire où elle est {{croissante ou décroissante}}.",
      'Un *tableau de variations* contient une ligne pour {{le signe de _f′(_x)}} et une ligne pour les flèches de _f.'
    ],
    r: [
      'Si _f′(_x) est positif sur un intervalle, _f est {{croissante sur cet intervalle}}.',
      'Si _f′(_x) est négatif, _f est {{décroissante}} sur cet intervalle.',
      "Si _f′ s'annule en {{changeant de signe}}, _f a un maximum ou un minimum à cet endroit."
    ],
    m: [
      'Calculer _f′(_x).',
      'Résoudre _f′(_x) = 0.',
      'Trouver le signe de _f′(_x) avant et après cette valeur.',
      'Tracer les flèches et calculer la valeur au bout.'
    ],
    ex: [
      'Étudier les variations de _f(_x) = _x^{2} − 6_x + 4.',
      '_f′(_x) = 2_x − 6',
      '2_x − 6 = 0 donne _x = 3.',
      '_f′(_x) est négatif avant 3 et positif après 3.',
      '_f décroît, puis croît : minimum _f(3) = 9 − 18 + 4 = −5'
    ]
  });
  /* ---------- Équation de la tangente (dans la suite de n_tangente) et fonction inverse ---------- */
  const hyp: any = (o?: any) =>
    figF(
      { x0: -5, x1: 5, y0: -5, y1: 5, u: 19 },
      { p: ptsF((x?: any) => (o || 1) / x, -5, -0.2, -5, 5), c: VIO },
      { p: ptsF((x?: any) => (o || 1) / x, 0.2, 5, -5, 5), c: VIO }
    );
  NF_('l_inverse', '1111222333', [
    () => {
      const v: any = pick([2, 4, 5, 8, 10, 0.5, 0.1, 0.25, -2, -4, -5, -10]);
      return N(`Soit _f(_x) = {1|_x}. Calculer _f(${nf(v)}), sous forme décimale.`, 1 / v, `{1|${nf(v)}} = ${nf(1 / v)}`);
    },
    () => {
      const a: any = R(2, 9),
        v: any = pick([1, 0, 2]);
      return Q("Quel nombre n'a pas d'image par la fonction inverse ?", '0', [`${a}`, `−${a}`, '1'], 'On ne peut pas diviser par 0.');
    },
    () => {
      const i: any = pick([[']−∞ ; 0['], [']0 ; +∞[']]);
      return Q(
        `Quel est le sens de variation de la fonction inverse sur ${i[0]} ?`,
        'décroissante',
        ['croissante', 'constante'],
        'La courbe descend de gauche à droite sur chaque intervalle.',
        { fig: hyp() }
      );
    },
    () => {
      const t: any = pick([
        ['{1|_x}', '−{1|_x^{2}}', ['{1|_x^{2}}', '−{1|_x}']],
        ['{2|_x}', '−{2|_x^{2}}', ['{2|_x^{2}}', '−{2|_x}']],
        ['{5|_x}', '−{5|_x^{2}}', ['{5|_x^{2}}', '−{5|_x}']],
        ['_x + {1|_x}', '1 − {1|_x^{2}}', ['1 + {1|_x^{2}}', '−{1|_x^{2}}']],
        ['3_x + {4|_x}', '3 − {4|_x^{2}}', ['3 + {4|_x^{2}}', '−{4|_x^{2}}']],
        ['_x^{2} + {1|_x}', '2_x − {1|_x^{2}}', ['2_x + {1|_x^{2}}', '_x − {1|_x^{2}}']]
      ]);
      return Q(`Quelle est la dérivée de _f(_x) = ${t[0]} ?`, t[1], t[2], 'La dérivée de {1|_x} est −{1|_x^{2}}. Un nombre qui multiplie reste en facteur.');
    },
    () => {
      const a: any = R(2, 5),
        b: any = a + R(1, 4),
        n: any = alea() < 0.5;
      return Q(
        n ? `Comparer {1|−${b}} et {1|−${a}}.` : `Comparer {1|${a}} et {1|${b}}.`,
        n ? `{1|−${b}} &gt; {1|−${a}}` : `{1|${a}} &gt; {1|${b}}`,
        [n ? `{1|−${b}} &lt; {1|−${a}}` : `{1|${a}} &lt; {1|${b}}`],
        `${n ? `−${b} &lt; −${a}` : `${a} &lt; ${b}`} et la fonction inverse est décroissante sur cet intervalle : l'ordre est inversé.`
      );
    },
    () => {
      const k: any = pick([12, 20, 24, 30, 36, 60]),
        v: any = pick([2, 3, 4, 6, -2, -3]);
      return N(`Soit _f(_x) = {${k}|_x}. Calculer _f(${nf(v)}).`, rnd(k / v, 4), `{${k}|${nf(v)}} = ${nf(k / v)}`);
    },
    () => {
      const k: any = pick([12, 24, 36, 60, 120]),
        X_: any = [1, 2, 3, 4, 6];
      return MM(
        `Compléter le tableau de valeurs de _f(_x) = {${k}|_x}.`,
        (f?: any) =>
          tab([
            ['_x', ...X_],
            ['_f(_x)', ...X_.map((x?: any, i?: any) => (i ? f(k / x) : k))]
          ]),
        X_.slice(1)
          .map((x?: any) => `{${k}|${x}} = ${k / x}`)
          .join(' ; ')
      );
    },
    () => {
      const k: any = R(3, 12) * 60,
        n: any = pick([2, 3, 4, 5, 6]);
      return MM(
        `Louer un bus coûte ${k} €. Le prix est partagé entre _x personnes : p(_x) = {${k}|_x}. Compléter.`,
        (f?: any) =>
          row(
            `p(${n * 10}) = ${f(rnd(k / n / 10, 2))} €`,
            `Quand le nombre de personnes augmente, le prix par personne ${f.s('diminue', ['diminue', 'augmente'], 1)}.`
          ),
        `{${k}|${n * 10}} = ${nf(k / n / 10)}<br>La fonction est décroissante.`
      );
    },
    () => {
      const d: any = pick([60, 120, 180, 240]),
        v: any = pick([20, 30, 40, 60]);
      return N(
        `Un trajet mesure ${d} km. La durée, en heures, pour une vitesse _x en km/h est t(_x) = {${d}|_x}. Pour quelle vitesse, en km/h, la durée est-elle de ${nf(d / v)} h ?`,
        v,
        `{${d}|_x} = ${nf(d / v)} donne _x = {${d}|${nf(d / v)}} = ${v}`,
        { unit: 'km/h' }
      );
    },
    () => {
      const q: any = pr(),
        a: any = R(2, 5),
        b: any = R(2, 5);
      return Q(
        `−${a} &lt; ${b}. ${q} en déduit que {1|−${a}} &gt; {1|${b}}, car la fonction inverse est décroissante. Que faut-il répondre ?`,
        `C'est faux : {1|−${a}} est négatif et {1|${b}} est positif.`,
        ["C'est juste.", "C'est faux : les deux nombres sont égaux."],
        'La fonction inverse est décroissante sur chaque intervalle séparément, pas sur les deux réunis.'
      );
    }
  ]);
  NN('l_inverse', {
    p: () => {
      const a: any = R(2, 5),
        b: any = pick([1, 2, 3]),
        v: any = pick([1, 2]),
        k: any = b * v * v;
      return [
        `Soit _f(_x) = ${a}_x + {${k}|_x}. Calculer _f′(${v}).`,
        [
          s(`La dérivée de ${a}_x est §`, 'Quelle est la dérivée du premier terme ?', a, 'La dérivée de a_x est a.'),
          s(
            `La dérivée de {[[${k}]]|_x} est §`,
            'Quelle est la dérivée du second terme ?',
            [`−{${k}|_x^{2}}`, `{${k}|_x^{2}}`],
            'La dérivée de {1|_x} est −{1|_x^{2}}.'
          ),
          s(`{[[${k}]]|[[${v}]]^{2}} = §`, `Combien vaut ce quotient pour _x = ${v} ?`, b, "Calculer d'abord le carré."),
          s(`_f′(${v}) = [[${a}]] − [[${b}]] = §`, 'Quel est le nombre dérivé ?', a - b, 'On regroupe les deux dérivées.')
        ]
      ];
    },
    v: ["La fonction inverse n'est pas définie en 0.", 'La courbe de la fonction inverse est une hyperbole.', "L'inverse d'un nombre positif est positif."],
    f: [
      ["L'inverse de 4 est −4.", "L'inverse de 4 est {1|4}. −4 est l'opposé."],
      ['La dérivée de {1|_x} est {1|_x^{2}}.', "C'est −{1|_x^{2}}."],
      ["La courbe de la fonction inverse coupe l'axe des ordonnées.", "Elle ne le coupe pas : 0 n'a pas d'image."]
    ],
    r: [
      ['{1|2}', 'inverse de 2'],
      ['−2', 'opposé de 2'],
      ['hyperbole', 'courbe de la fonction inverse'],
      ['−{1|_x^{2}}', 'dérivée de {1|_x}']
    ],
    o: ["Vérifier que _x n'est pas nul", 'Dériver chaque terme', 'Remplacer _x par sa valeur', 'Calculer']
  });
  D_('l_inverse', {
    l: "L'hyperbole d'équation _y = {1|_x}, en deux morceaux.",
    d: [
      "L'*inverse* d'un nombre _x différent de 0 est {{le quotient {1|_x}}}".replace('{{le quotient {1|_x}}}', 'le quotient {1|_x}') +
        ' : le nombre qui, multiplié par _x, {{donne 1}}.',
      'La *fonction inverse* associe à chaque nombre différent de 0 {{son inverse}}.',
      'Sa courbe est une *hyperbole*. Elle est formée de {{deux morceaux séparés}}.'
    ],
    r: [
      'La fonction inverse est définie pour tous les nombres {{sauf zéro}}.',
      'Elle est {{décroissante}} sur ]−∞ ; 0[ et sur ]0 ; +∞[.',
      'La dérivée de {1|_x} est −{1|_x^{2}}. Elle est {{toujours négative}}.'
    ],
    m: [
      "Vérifier que l'on ne divise pas par 0.",
      'Pour dériver, écrire la dérivée de {1|_x} et garder le nombre qui multiplie.',
      'Utiliser le signe de la dérivée pour trouver les variations.'
    ],
    ex: [
      'Soit _f(_x) = 4_x + {9|_x}, pour _x &gt; 0. Calculer _f′(3).',
      '_f′(_x) = 4 − {9|_x^{2}}',
      '_f′(3) = 4 − {9|9} = 4 − 1 = 3',
      "La tangente au point d'abscisse 3 monte."
    ]
  });
  /* ---------- Suites arithmétiques : variation, droite, seuil ---------- */
  const un: any = (k?: any) => `u~${k}`;
  NF_('l_seuil', '1111222223333', [
    () => {
      const r: any = nz(-8, 9),
        a: any = R(20, 60);
      return Q(
        `Une suite arithmétique a pour raison ${nf(r)}. Quel est son sens de variation ?`,
        r > 0 ? 'croissante' : 'décroissante',
        [r > 0 ? 'décroissante' : 'croissante', 'constante'],
        `La raison est ${r > 0 ? 'positive : les termes augmentent' : 'négative : les termes diminuent'}.`
      );
    },
    () => {
      const r: any = R(2, 9),
        a: any = R(3, 30),
        n: any = R(3, 9),
        b: any = a - r || 4;
      return N(
        `Une suite est définie par u~n = ${r}n ${b < 0 ? '−' : '+'} ${Math.abs(b)}. Calculer u~${n}.`.replace(/(\d)n /, '$1_n '),
        r * n + b,
        `${r} × ${n}${sg(b)} = ${r * n + b}`
      );
    },
    () => {
      const r: any = nz(-6, 8),
        b: any = R(5, 40);
      return N(
        `Les points (n ; u~n) d'une suite arithmétique sont alignés sur la droite d'équation _y = ${ax(r, b)}. Quelle est la raison ?`.replace('(n ;', '(_n ;'),
        r,
        `La raison est le coefficient directeur de la droite : ${nf(r)}.`
      );
    },
    () => {
      const a: any = R(2, 8),
        r: any = R(1, 3) * pick([1, 1, -1]),
        u: any = PTSn(5, (k?: any) => a + (r < 0 ? 12 : 0) + r * k).map((v?: any) => v);
      const mx: any = Math.max(...u),
        z: any = u.map((v?: any) => v - Math.min(...u) + 1);
      return N(
        'Le nuage de points représente une suite arithmétique. Lire sa raison.',
        r,
        `D'un point au suivant, on ${r > 0 ? 'monte' : 'descend'} de ${Math.abs(r)}.`,
        { fig: repere({ x0: 0, x1: 6, y0: 0, y1: Math.max(...z) + 1, u: 20, xn: 'n', yn: 'uₙ', pts: z.map((v?: any, k?: any) => [k + 1, v, '']) }).html }
      );
    },
    () => {
      const r: any = R(2, 9),
        a: any = R(5, 40);
      return Q(
        `Une suite arithmétique a pour premier terme u~1 = ${a} et pour raison ${r}. Quelle est l'expression de u~n ?`,
        `${r}_n + ${a - r}`.replace('+ -', '− ').replace('+ −', '− '),
        [`${r}_n + ${a}`, `${a}_n + ${r}`],
        `u~n = ${a} + (_n − 1) × ${r} = ${a} + ${r}_n − ${r} = ${r}_n${sg(a - r) || ''}`
      );
    },
    () => {
      const r: any = R(3, 12),
        a: any = R(10, 50),
        k: any = R(6, 15),
        S_: any = a + (k - 1) * r - R(1, r - 1);
      return N(
        `Une suite arithmétique a pour premier terme ${a} et pour raison ${r}. À partir de quel rang les termes dépassent-ils ${S_} ?`,
        k,
        `${a} + (_n − 1) × ${r} &gt; ${S_}<br>u~${k - 1} = ${a + (k - 2) * r} et u~${k} = ${a + (k - 1) * r}<br>Le premier rang est ${k}.`.replace(
          /u~(\d+)/g,
          'u~$1'
        )
      );
    },
    () => {
      const r: any = R(2, 8),
        a: any = R(80, 150),
        k: any = R(6, 12),
        S_: any = a - (k - 1) * r + R(1, r - 1);
      return N(
        `Un stock compte ${a} pièces la semaine 1, puis, chaque semaine, ${r} pièces de moins que la semaine précédente. À partir de quelle semaine compte-t-il moins de ${S_} pièces ?`,
        k,
        `Semaine ${k - 1} : ${a - (k - 2) * r} pièces<br>Semaine ${k} : ${a - (k - 1) * r} pièces<br>Le stock passe sous ${S_} à la semaine ${k}.`
      );
    },
    () => {
      const r: any = R(2, 9),
        b: any = R(1, 20),
        k: any = R(5, 20);
      return MM(
        `Une suite est définie par u~n = ${r}_n + ${b}. Trouver le rang du terme égal à ${r * k + b}.`,
        (f?: any) => row(`${r}_n = ${f(r * k)}`, `_n = ${f(k)}`),
        `${r * k + b} − ${b} = ${r * k}<br>{${r * k}|${r}} = ${k}`
      );
    },
    () => {
      const v: any = alea() < 0.5,
        [e, g]: any = pick(
          v
            ? [
                ['3_n + 5', 1],
                ['−2_n + 7', 1],
                ['10 − 4_n', 1],
                ['6_n', 1]
              ]
            : [
                ['_n^{2} + 1', 0],
                ['{12|_n}', 0],
                ['3 × 2^{_n}', 0],
                ['_n^{2} − 3_n', 0]
              ]
        );
      return W(
        `La suite définie par u~n = ${e} est arithmétique.`,
        v,
        v ? "L'expression est de la forme a_n + b : les points sont alignés." : "L'expression n'est pas de la forme a_n + b : l'écart entre deux termes change."
      );
    },
    () => {
      const a: any = R(8, 15) * 10,
        r: any = R(2, 5) * 5,
        k: any = R(6, 14),
        S_: any = a + (k - 1) * r;
      return MM(
        `Un sportif court ${a} minutes le mois 1, puis, chaque mois, ${r} minutes de plus que le mois précédent. Quel mois atteint-il ${S_} minutes ?`,
        (f?: any) => row(`${a} + (_n − 1) × ${r} = ${S_}`, `(_n − 1) × ${r} = ${f(S_ - a)}`, `_n − 1 = ${f(k - 1)}`, `mois ${f(k)}`),
        `${S_} − ${a} = ${S_ - a}<br>{${S_ - a}|${r}} = ${k - 1}`
      );
    },
    () => {
      const a: any = R(20, 60),
        r: any = R(4, 9),
        k: any = R(8, 15),
        w: any = (n?: any) => a + (n - 1) * r,
        S_: any = w(k) - R(1, r - 1);
      return MM(
        `On considère la suite définie par u~n = ${a} + (_n − 1) × ${r}. Calculer deux termes qui se suivent, puis trouver à partir de quel rang la suite dépasse ${S_}.`,
        (f?: any) => row(`u~${k - 1} = ${f(w(k - 1))}`, `u~${k} = ${f(w(k))}`, `À partir du rang ${f(k)}`),
        `u~${k - 1} = ${a} + ${k - 2} × ${r} = ${w(k - 1)} : le seuil n'est pas dépassé.<br>u~${k} = ${a} + ${k - 1} × ${r} = ${w(k)} : le seuil est dépassé.`
      );
    },
    () => {
      const a: any = R(100, 200),
        r: any = R(5, 12),
        q: any = pr(),
        k: any = R(5, 9);
      return Q(
        `Une suite arithmétique a pour premier terme u~1 = ${a} et pour raison ${r}. ${q} écrit u~${k} = ${a} + ${k} × ${r}. Que faut-il répondre ?`,
        `C'est faux : on ajoute la raison ${k - 1} fois.`,
        ["C'est juste.", `C'est faux : on ajoute la raison ${k + 1} fois.`],
        `Du rang 1 au rang ${k}, il y a ${k - 1} intervalles. u~${k} = ${a} + ${k - 1} × ${r} = ${a + (k - 1) * r}`
      );
    },
    () => {
      const a: any = R(10, 30),
        r: any = R(2, 6),
        b: any = R(60, 90),
        t: any = R(1, 2),
        k: any = (b - a) / (r + t);
      const K_: any = Math.floor(k) + 2;
      return N(
        `Le mois 1, le club A compte ${a} adhérents et le club B en compte ${b}. Chaque mois, le club A gagne ${r} adhérents et le club B en perd ${t}. À partir de quel mois le club A compte-t-il plus d'adhérents que le club B ?`,
        K_,
        `Écart de départ : ${b} − ${a} = ${b - a}. Il diminue de ${r + t} chaque mois.<br>{${b - a}|${r + t}} ${Number.isInteger(k) ? '=' : '≈'} ${nf(rnd(k, 2))} : il faut ${K_ - 1} mois après le mois 1, donc le mois ${K_}.`
      );
    }
  ]);
  NN('l_seuil', {
    p: () => {
      const r: any = R(4, 9),
        a: any = R(10, 40),
        k: any = R(6, 12),
        S_: any = a + (k - 1) * r;
      return [
        `Une suite arithmétique a pour premier terme ${a} et pour raison ${r}. À quel rang le terme est-il égal à ${S_} ?`,
        [
          s(`[[${a}]] + (_n − 1) × [[${r}]] = §`, 'Quel nombre le terme doit-il atteindre ?', S_, 'Lire la valeur demandée.'),
          s(`(_n − 1) × [[${r}]] = [[${S_}]] − [[${a}]] = §`, "Quel est l'écart à parcourir ?", S_ - a, 'On enlève le premier terme.'),
          s(`_n − 1 = {[[${S_ - a}]]|[[${r}]]} = §`, 'Combien de fois ajoute-t-on la raison ?', k - 1, "On divise l'écart par la raison."),
          s(`_n = [[${k - 1}]] + 1 = §`, 'Quel est le rang ?', k, 'La numérotation commence à 1.')
        ]
      ];
    },
    v: [
      'Une suite arithmétique de raison positive est croissante.',
      "Les points d'une suite arithmétique sont alignés.",
      'La raison est le coefficient directeur de la droite.'
    ],
    f: [
      ['Une suite arithmétique de raison −3 est croissante.', 'Les termes diminuent de 3 à chaque rang.'],
      ['Un rang peut être égal à 4,5.', 'Le rang est toujours un nombre entier.'],
      ['La suite u~n = _n^{2} est arithmétique.', "L'écart entre deux termes n'est pas constant."]
    ],
    r: [
      ['raison positive', 'suite croissante'],
      ['raison négative', 'suite décroissante'],
      ['raison nulle', 'suite constante'],
      ['nuage de points', 'points alignés']
    ],
    o: ["Écrire l'expression de u~n", "Écrire l'inéquation avec le seuil", 'Résoudre', 'Choisir le premier rang entier qui convient']
  });
  D_('l_seuil', {
    l: 'Les points sont alignés. Le seuil est dépassé à partir du rang 5.',
    d: [
      'Une suite est *croissante* quand ses termes {{augmentent}}, *décroissante* quand ils diminuent.',
      'Un *seuil* est {{une valeur à atteindre}} ou à dépasser.',
      "Le *nuage de points* d'une suite est formé des points {{de coordonnées (_n ; u~n)}}."
    ],
    r: [
      'Une suite arithmétique est croissante si {{sa raison est positive}}, décroissante si sa raison est négative.',
      'u~n = u~1 + (_n − 1) × _r est de la forme a_n + b : les points sont {{alignés sur une droite}} de coefficient directeur _r.',
      'Pour trouver quand un seuil est dépassé, on {{résout une inéquation}}, puis on choisit un rang entier.'
    ],
    m: ['Écrire u~n en fonction de _n.', 'Résoudre u~n &gt; seuil.', 'Prendre le premier nombre entier qui convient et vérifier.'],
    ex: [
      'u~1 = 12, _r = 5. Quand les termes dépassent-ils 40 ?',
      'u~n = 12 + (_n − 1) × 5 = 5_n + 7',
      '5_n + 7 &gt; 40',
      '5_n &gt; 33, donc _n &gt; 6,6',
      'À partir du rang 7 : u~7 = 5 × 7 + 7 = 42'
    ]
  });
  /* ---------- Coûts, recette, résultat ---------- */
  const q_: any = V('q');
  NF_('l_couts', '1111222333', [
    () => {
      const F_: any = R(2, 20) * 50,
        v: any = R(2, 15),
        q: any = R(4, 20) * 10;
      return N(
        `Une production a ${F_} € de coûts fixes et un coût variable de ${v} € par objet. Calculer le coût total de ${q} objets.`,
        F_ + v * q,
        `${F_} + ${v} × ${q} = ${nf(F_ + v * q)} €`,
        { unit: '€' }
      );
    },
    () => {
      const q: any = pick([10, 20, 50, 100]),
        m: any = R(4, 25);
      return N(`Le coût total de ${q} objets est ${nf(m * q)} €. Calculer le coût moyen d'un objet.`, m, `{${nf(m * q)}|${q}} = ${m} €`, { unit: '€' });
    },
    () => {
      const r: any = R(20, 90) * 10,
        c: any = r + pick([-1, 1]) * R(3, 15) * 10;
      return N(
        `La recette est de ${r} € et le coût total de ${c} €. Calculer le résultat. Un nombre négatif indique une perte.`,
        r - c,
        `${r} − ${c} = ${nf(r - c)} € : c'est ${r > c ? 'un bénéfice' : 'une perte'}.`,
        { unit: '€' }
      );
    },
    () => {
      const n: any = R(20, 90),
        c: any = R(200, 900),
        m: any = R(3, 15);
      return N(
        `Produire ${n} objets coûte ${c} €. Produire ${n + 1} objets coûte ${c + m} €. Quel est le coût marginal du ${n + 1}<sup>e</sup> objet ?`,
        m,
        `${c + m} − ${c} = ${m} €`,
        { unit: '€' }
      );
    },
    () => {
      const p: any = R(8, 20),
        v: any = R(2, p - 3),
        k: any = R(4, 12) * 10,
        F_: any = (p - v) * k;
      return N(
        `Un objet est vendu ${p} €. Les coûts fixes sont de ${F_} € et chaque objet coûte ${v} € à produire. Combien d'objets faut-il vendre pour que la recette soit égale au coût ?`,
        k,
        `${p}${q_} = ${v}${q_} + ${F_}<br>${p - v}${q_} = ${F_}<br>${q_} = ${k}`,
        { unit: 'objets' }
      );
    },
    () => {
      const a: any = R(1, 4),
        b: any = R(5, 20),
        c: any = R(50, 200),
        q: any = R(4, 10);
      return MM(
        `Le coût total est C(${q_}) = ${a === 1 ? '' : a}${q_}^{2} + ${b}${q_} + ${c}. Compléter pour ${q_} = ${q}.`,
        (f?: any) => row(`C(${q}) = ${f(a * q * q + b * q + c)} €`),
        `${a === 1 ? '' : a + ' × '}${q * q} + ${b} × ${q} + ${c} = ${a * q * q} + ${b * q} + ${c} = ${a * q * q + b * q + c}`
      );
    },
    () => {
      const a: any = R(1, 4),
        b: any = R(5, 20),
        c: any = R(50, 200);
      return Q(
        `Le coût total est C(${q_}) = ${a === 1 ? '' : a}${q_}^{2} + ${b}${q_} + ${c}. Quelle fonction donne le coût marginal ?`,
        `C′(${q_}) = ${2 * a}${q_} + ${b}`,
        [`C′(${q_}) = ${a === 1 ? '' : a}${q_} + ${b}`, `C′(${q_}) = ${2 * a}${q_} + ${b + c}`],
        'Le coût marginal est proche de la dérivée du coût total.'
      );
    },
    () => {
      const p: any = R(12, 30),
        v: any = R(4, 9),
        F_: any = R(10, 40) * 10;
      return MM(
        `Prix de vente : ${p} €. Coût variable : ${v} €. Coûts fixes : ${F_} €. Écrire le résultat pour ${q_} objets.`,
        (f?: any) => row(`B(${q_}) = ${f(p - v)}${q_} − ${f(F_)}`),
        `B(${q_}) = ${p}${q_} − (${v}${q_} + ${F_}) = ${p - v}${q_} − ${F_}`
      );
    },
    () => {
      const k: any = R(5, 20),
        p: any = 2 * k;
      return MM(
        `Le résultat est B(${q_}) = −${q_}^{2} + ${p}${q_} − 20. Trouver la quantité qui donne le plus grand bénéfice.`,
        (f?: any) => row(`B′(${q_}) = −2${q_} + ${f(p)}`, `${q_} = ${f(k)}`, `bénéfice maximal : ${f(k * k - 20)} €`),
        `−2${q_} + ${p} = 0 donne ${q_} = ${k}.<br>B(${k}) = −${k * k} + ${p * k} − 20 = ${k * k - 20}`
      );
    },
    () => {
      const q: any = pr(),
        p: any = R(10, 20),
        n: any = R(20, 50),
        c: any = p * n - R(1, 5) * 10;
      return Q(
        `${q} vend ${n} objets à ${p} € et annonce un bénéfice de ${p * n} €. Le coût total est de ${c} €. Que faut-il répondre ?`,
        `C'est faux : ${p * n} € est la recette, le bénéfice est ${p * n - c} €.`,
        ["C'est juste.", `C'est faux : le bénéfice est ${p * n + c} €.`],
        `${p * n} − ${c} = ${p * n - c}`
      );
    }
  ]);
  NN('l_couts', {
    p: () => {
      const F_: any = R(2, 9) * 50,
        v: any = R(3, 8),
        p: any = v + R(4, 9),
        q: any = R(3, 9) * 20;
      return [
        `Un atelier a ${F_} € de coûts fixes. Chaque objet coûte ${v} € à produire et se vend ${p} €. Calculer le résultat pour ${q} objets.`,
        [
          s(`Coût total : ${F_} + ${v} × [[${q}]] = §`, 'Quel est le coût total ?', F_ + v * q, "Coûts fixes + coût d'un objet × quantité"),
          s(`Recette : ${p} × [[${q}]] = §`, 'Quelle est la recette ?', p * q, 'Prix de vente × quantité'),
          s(`Résultat : [[${p * q}]] − [[${F_ + v * q}]] = §`, 'Quel est le résultat ?', p * q - F_ - v * q, 'Recette − coût total'),
          s(
            'Ce résultat est §',
            'Comment appelle-t-on ce résultat ?',
            p * q > F_ + v * q ? ['un bénéfice', 'une perte'] : p * q < F_ + v * q ? ['une perte', 'un bénéfice'] : ['nul', 'un bénéfice'],
            'Regarder le signe du résultat.'
          )
        ]
      ];
    },
    v: [
      'Les coûts fixes ne dépendent pas de la quantité produite.',
      'Le résultat est la recette moins le coût total.',
      'Le coût moyen est le coût total divisé par la quantité.'
    ],
    f: [
      ['La recette et le bénéfice sont la même chose.', 'Il faut enlever le coût total à la recette.'],
      ['Le coût marginal est le coût total divisé par la quantité.', "C'est le coût d'un objet supplémentaire."],
      ['Un résultat négatif est un bénéfice.', "C'est une perte."]
    ],
    r: [
      ['recette', 'prix de vente × quantité'],
      ['résultat', 'recette − coût total'],
      ['coût moyen', '{coût total|quantité}'],
      ['coût marginal', "coût d'un objet de plus"]
    ],
    o: ['Calculer le coût total', 'Calculer la recette', 'Soustraire le coût total de la recette', "Dire si c'est un bénéfice ou une perte"]
  });
  D_('l_couts', {
    l: 'Au-delà du point commun, la recette dépasse le coût total.',
    d: [
      'Les *coûts fixes* {{ne dépendent pas}} de la quantité produite : loyer, assurance. Les *coûts variables* augmentent avec la quantité.',
      'Le *coût total* est la somme {{des coûts fixes}} et des coûts variables. Le *coût moyen* est le coût total {{divisé par la quantité}}.',
      "Le *coût marginal* est le coût {{d'un objet supplémentaire}}.",
      "La *recette* est l'argent {{reçu en vendant}}. Le *résultat* est la recette moins le coût total."
    ],
    r: [
      "Résultat = {{recette − coût total}}. S'il est positif, c'est un *bénéfice*, sinon c'est une *perte*.",
      'Le *seuil de rentabilité* est la quantité pour laquelle {{recette et coût sont égaux}}.',
      'Le coût marginal est très proche de {{la dérivée du coût}} total.'
    ],
    m: [
      'Écrire le coût total et la recette en fonction de la quantité.',
      'Faire la différence pour obtenir le résultat.',
      'Résoudre une équation pour le seuil, ou dériver pour trouver un maximum.'
    ],
    ex: [
      'Coûts fixes : 300 €. Coût variable : 5 €. Prix de vente : 11 €. Trouver le seuil de rentabilité.',
      'Coût total : 5_q + 300. Recette : 11_q.',
      '11_q = 5_q + 300',
      '6_q = 300, donc _q = 50',
      "À partir de 51 objets, l'atelier fait un bénéfice."
    ]
  });
  /* ---------- Cercle trigonométrique ---------- */
  const DR: any = [
    [30, '{π|6}'],
    [45, '{π|4}'],
    [60, '{π|3}'],
    [90, '{π|2}'],
    [120, '{2π|3}'],
    [180, 'π'],
    [270, '{3π|2}'],
    [360, '2π']
  ];
  const cerT: any = (a?: any, o: any = {}) =>
    svg(
      230,
      220,
      (() => {
        const cx: any = 105,
          cy: any = 112,
          r: any = 80,
          t: any = (a * Math.PI) / 180,
          x: any = cx + r * Math.cos(t),
          y: any = cy - r * Math.sin(t);
        return (
          ln(8, cy, 212, cy) +
          ln(cx, 212, cx, 12) +
          `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="2.4"/>` +
          ln(cx, cy, x, y, VIO, 3) +
          ln(x, y, x, cy, ORA, 2, '5 4') +
          ln(x, y, cx, y, '#2B8A3E', 2, '5 4') +
          `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${VIO}"/>` +
          tx(x + (Math.cos(t) >= 0 ? 14 : -14), y + (Math.sin(t) >= 0 ? -7 : 16), 'M', { c: VIO }) +
          tx(cx + r + 9, cy + 16, '1', { s: 12 }) +
          tx(cx - 9, cy - r - 4, '1', { s: 12 }) +
          tx(cx - 9, cy + 14, 'O', { s: 12 })
        );
      })(),
      'Cercle trigonométrique',
      250
    );
  NF_('l_cercle', '1111222223333', [
    () => {
      const [d, r]: any = pick(DR);
      return Q(
        `Convertir ${d}° en radians.`,
        r,
        DR.filter((z?: any) => z[0] !== d)
          .map((z?: any) => z[1])
          .sort(() => alea() - 0.5)
          .slice(0, 3),
        `180° correspondent à π radians. ${d}° = {${d}|180} × π.`
      );
    },
    () => {
      const [d, r]: any = pick(DR);
      return N(`Convertir ${r} radians en degrés.`, d, `π radians correspondent à 180°, donc ${r} correspond à ${d}°.`, { unit: '°' });
    },
    () => {
      const c: any = R(-9, 9) / 10,
        s0: any = rnd(Math.sqrt(1 - c * c), 2),
        k: any = alea() < 0.5;
      return N(
        `Sur le cercle trigonométrique, le point M associé à l'angle _x a pour coordonnées (${nf(c)} ; ${nf(s0)}). Combien vaut ${k ? 'cos' : 'sin'}(_x) ?`,
        k ? c : s0,
        `cos(_x) est l'abscisse de M, sin(_x) est son ordonnée.`
      );
    },
    () => {
      const [a, c, s0]: any = pick([
        [0, 1, 0],
        [90, 0, 1],
        [180, -1, 0],
        [270, 0, -1]
      ]);
      return MM(
        `Donner les coordonnées du point M du cercle trigonométrique associé à l'angle ${a}°.`,
        (f?: any) => row(`cos(${a}°) = ${f(c)}`, `sin(${a}°) = ${f(s0)}`),
        "Partir du point (1 ; 0) et tourner dans le sens inverse des aiguilles d'une montre.",
        { fig: cerT(a) }
      );
    },
    () => {
      const a: any = pick([30, 50, 70, 110, 130, 150, 200, 220, 250, 290, 310, 340]),
        t: any = (a * Math.PI) / 180,
        k: any = alea() < 0.5,
        v: any = k ? Math.cos(t) : Math.sin(t);
      return Q(
        `Le point M est associé à l'angle ${a}°. Quel est le signe de ${k ? 'cos' : 'sin'}(${a}°) ?`,
        v > 0 ? 'positif' : 'négatif',
        [v > 0 ? 'négatif' : 'positif'],
        k ? `M est ${v > 0 ? 'à droite' : 'à gauche'} de l'axe vertical.` : `M est ${v > 0 ? 'au-dessus' : 'au-dessous'} de l'axe horizontal.`,
        { fig: cerT(a) }
      );
    },
    () => {
      const c: any = pick([
        [0.6, 0.8],
        [0.8, 0.6],
        [0.28, 0.96],
        [0.96, 0.28]
      ]);
      return N(
        `L'angle _x est aigu et cos(_x) = ${nf(c[0])}. Calculer sin(_x) avec la relation cos^{2}(_x) + sin^{2}(_x) = 1.`,
        c[1],
        `sin^{2}(_x) = 1 − ${nf(c[0])}^{2} = ${nf(1 - c[0] ** 2, 4)}<br>sin(_x) = ${nf(c[1])}`
      );
    },
    () => {
      const v: any = pick(
        [
          [0.3, 0],
          [-1, 1],
          [1.4, 0],
          [0.95, 1],
          [-1.2, 0],
          [2, 0],
          [0, 1],
          [-0.5, 1],
          [1, 1],
          [0.7, 1]
        ].filter((z?: any) => z[0] !== 0.3)
      );
      return W(
        `Il existe un nombre _x tel que sin(_x) = ${nf(v[0])}.`,
        !!v[1],
        "sin(_x) est l'ordonnée d'un point du cercle de rayon 1 : il est toujours compris entre −1 et 1."
      );
    },
    () =>
      Aq(
        'Associer chaque angle en degrés à sa mesure en radians.',
        some(DR, 4).map(([d, r]: any) => [`${d}°`, r]),
        '180° = π radians'
      ),
    () => {
      const k: any = R(1, 3),
        a: any = pick([
          [30, 0.5],
          [90, 1],
          [210, -0.5]
        ]);
      return N(
        `On donne sin(${a[0]}°) = ${nf(a[1])}. Combien vaut sin(${a[0] + 360 * k}°) ?`,
        a[1],
        `${a[0] + 360 * k} = ${a[0]} + ${k} × 360 : après ${k} tour${k > 1 ? 's' : ''} complet${k > 1 ? 's' : ''}, on revient au même point.`
      );
    },
    () => {
      const r: any = pick([
          [2, 'π'],
          [3, 'π'],
          [4, 'π']
        ]),
        a: any = pick([[30, 0.5]]),
        p: any = pick([
          ['la fonction sinus', '2π'],
          ['la fonction cosinus', '2π']
        ]);
      return Q(`Quelle est la période de ${p[0]} ?`, '2π', ['π', '1', '{π|2}'], 'Après un tour complet, soit 2π radians, on retrouve la même valeur.');
    },
    () => {
      const a: any = R(2, 9),
        c: any = 'sin';
      return MM(
        `Soit _f(_x) = ${a} × sin(_x). Compléter.`,
        (f?: any) => row(`maximum de _f : ${f(a)}`, `minimum de _f : ${f(-a)}`),
        `sin(_x) est compris entre −1 et 1, donc _f(_x) est compris entre −${a} et ${a}.`
      );
    },
    () => {
      const t: any = pick([
          [45, 0.125],
          [90, 0.25],
          [180, 0.5],
          [36, 0.1],
          [72, 0.2]
        ]),
        r: any = pick([2, 5, 10]);
      return N(
        `Une roue de rayon 1 m tourne de ${t[0]}°. Quelle part d'un tour a-t-elle faite ? Donner la forme décimale.`,
        t[1],
        `{${t[0]}|360} = ${nf(t[1])}`
      );
    },
    () => {
      const q: any = pr(),
        a: any = pick([
          [30, 1.57],
          [60, 0.5]
        ]);
      return Q(
        `${q} affirme que cos(180°) = 1, car M est sur l'axe horizontal. Que faut-il répondre ?`,
        "C'est faux : M a pour abscisse −1.",
        ["C'est juste.", "C'est faux : cos(180°) = 0."],
        'Après un demi-tour, M est au point (−1 ; 0).'
      );
    }
  ]);
  NN('l_cercle', {
    p: () => {
      const [a, c, s0, r]: any = pick([
        [60, 0.5, 0.87, 3],
        [120, -0.5, 0.87, 0],
        [30, 0.87, 0.5, 6],
        [45, 0.71, 0.71, 4]
      ]);
      const [n, d]: any = a === 120 ? [2, 3] : [1, r];
      return [
        `Le point M du cercle trigonométrique est associé à l'angle ${a}°. Convertir l'angle en radians, puis lire cos(${a}°) et sin(${a}°).${cerT(a)}`,
        [
          s(
            '180° correspondent à § radians',
            "Quelle est la mesure d'un demi-tour ?",
            ['π', '2π', '1'],
            "Le demi-tour d'un cercle de rayon 1 a pour longueur π."
          ),
          s(`${a}° = {${n === 1 ? 'π' : '2π'}|§}`, 'Quel est le dénominateur ?', d, `Simplifier {${a}|180}.`),
          s(`cos(${a}°) est § de M`, 'Que représente le cosinus ?', ["l'abscisse", "l'ordonnée"], "Le cosinus se lit sur l'axe horizontal."),
          s(
            `M a pour coordonnées ([[${nf(c)}]] ; [[${nf(s0)}]]) environ : sin(${a}°) ≈ §`,
            'Combien vaut le sinus ?',
            s0,
            "Le sinus se lit sur l'axe vertical."
          )
        ]
      ];
    },
    v: ['Le cercle trigonométrique a pour rayon 1.', "Le cosinus est l'abscisse du point M.", 'Un tour complet mesure 2π radians.'],
    f: [
      ["Le sinus d'un angle peut être égal à 2.", 'Il est toujours compris entre −1 et 1.'],
      ['π radians correspondent à 360°.', 'π radians correspondent à 180°.'],
      ["Le cosinus se lit sur l'axe vertical.", "Il se lit sur l'axe horizontal."]
    ],
    r: [
      ['cos(_x)', 'abscisse de M'],
      ['sin(_x)', 'ordonnée de M'],
      ['π radians', 'un demi-tour'],
      ['2π radians', 'un tour complet']
    ],
    o: ['Partir du point (1 ; 0)', "Tourner dans le sens inverse des aiguilles d'une montre", 'Placer le point M', "Lire l'abscisse et l'ordonnée de M"]
  });
  D_('l_cercle', {
    l: "Le cosinus se lit sur l'axe horizontal, le sinus sur l'axe vertical.",
    d: [
      "Le *cercle trigonométrique* est un cercle {{de rayon 1}}, centré à l'origine du repère. On y tourne dans {{le sens inverse}} des aiguilles d'une montre.",
      "Le *radian* est une unité d'angle. Un angle en radians est égal à {{la longueur de l'arc}} parcouru sur ce cercle.",
      "Le *cosinus* de _x est {{l'abscisse du point M}} associé à _x. Le *sinus* est {{son ordonnée}}."
    ],
    r: [
      '180° = {{π radians}} et 360° = 2π radians.',
      'cos(_x) et sin(_x) sont toujours compris {{entre −1 et 1}}.',
      'cos^{2}(_x) + sin^{2}(_x) = {{1}}',
      'Les fonctions sinus et cosinus se répètent {{tous les 2π}} : elles sont *périodiques*.'
    ],
    m: [
      "Convertir l'angle si nécessaire.",
      'Placer le point M sur le cercle à partir du point (1 ; 0).',
      "Lire l'abscisse pour le cosinus et l'ordonnée pour le sinus."
    ],
    ex: [
      'Convertir 60° en radians, puis donner son cosinus et son sinus.',
      '{60|180} × π = {π|3}',
      'M a pour abscisse 0,5 : cos({π|3}) = 0,5',
      'M a pour ordonnée environ 0,87 : sin({π|3}) ≈ 0,87',
      'Vérification : 0,5^{2} + 0,87^{2} ≈ 1'
    ]
  });
  /* ---------- Vecteurs égaux, opposés, colinéaires ---------- */
  const VE: any = (l?: any, c: any = 0) => `<span style="text-decoration:overline">${l}</span>`,
    vv: any = (l?: any) => V(l) + '&#8407;';
  const gr: any = (L?: any, o: any = {}) => {
    const { n = 11, m = 7, u = 24 }: any = o;
    let b: any = '';
    for (let i: any = 0; i <= n; i++) b += ln(8 + i * u, 8, 8 + i * u, 8 + m * u, '#DEDCF2', 1);
    for (let j: any = 0; j <= m; j++) b += ln(8, 8 + j * u, 8 + n * u, 8 + j * u, '#DEDCF2', 1);
    L.forEach(([x, y, a, c, t, k = 1]: any) => {
      b +=
        fle(8 + x * u, 8 + (m - y) * u, 8 + (x + a) * u, 8 + (m - y - c) * u, 1, K[k], 3.5) +
        tt(8 + (x + a / 2) * u + (Math.abs(c) > Math.abs(a) ? 14 : 0), 8 + (m - y - c / 2) * u - (Math.abs(c) > Math.abs(a) ? -4 : 8), `_${t}`, K[k], 17);
    });
    return svg(16 + n * u, 16 + m * u, b, 'Vecteurs sur un quadrillage', 340);
  };
  const cv: any = (a?: any, b?: any) => `(${nf(a)} ; ${nf(b)})`;
  NF_('l_colin', '1111222223333', [
    () => {
      const a: any = R(1, 3),
        b: any = R(1, 3),
        t: any = pick(['égaux', 'opposés', 'ni égaux, ni opposés']),
        [c, d]: any = t === 'égaux' ? [a, b] : t === 'opposés' ? [-a, -b] : [a, -b];
      return Q(
        'Comment sont les vecteurs _u et _v ?',
        t,
        ['égaux', 'opposés', 'ni égaux, ni opposés'],
        t === 'égaux'
          ? 'Même direction, même sens et même longueur.'
          : t === 'opposés'
            ? 'Même direction, même longueur, mais sens contraires.'
            : "Ils n'ont pas la même direction.",
        {
          fig: gr([
            [1, 1, a, b, 'u', 1],
            [7, d < 0 ? 5 : 2, c, d, 'v', 2]
          ])
        }
      );
    },
    () => {
      const a: any = nz(-8, 8),
        b: any = nz(-8, 8);
      return MM(
        `Le vecteur _u a pour coordonnées ${cv(a, b)}. Donner les coordonnées de son opposé.`,
        (f?: any) => row(`(${f(-a)} ; ${f(-b)})`),
        'On change les signes des deux coordonnées.'
      );
    },
    () => {
      const a: any = nz(-5, 5),
        b: any = nz(-5, 5),
        k: any = pick([2, 3, -2, -1.5, 0.5].filter((z?: any) => Number.isInteger(z * a * 2)));
      return MM(
        `Le vecteur _u a pour coordonnées ${cv(a, b)}. Calculer les coordonnées de ${nf(k)} × _u.`,
        (f?: any) => row(`(${f(k * a)} ; ${f(k * b)})`),
        `${nf(k)} × ${P(a)} = ${nf(k * a)}<br>${nf(k)} × ${P(b)} = ${nf(k * b)}`
      );
    },
    () => {
      const [a, b, c, d]: any = [nz(-6, 6), nz(-6, 6), nz(-6, 6), nz(-6, 6)];
      return MM(
        `_u a pour coordonnées ${cv(a, b)} et _v a pour coordonnées ${cv(c, d)}. Calculer les coordonnées de _u + _v.`,
        (f?: any) => row(`(${f(a + c)} ; ${f(b + d)})`),
        `${nf(a)} + ${P(c)} = ${nf(a + c)}<br>${nf(b)} + ${P(d)} = ${nf(b + d)}`
      );
    },
    () => {
      const a: any = nz(-4, 5),
        b: any = nz(-4, 5),
        k: any = pick([2, 3, -2, -3]),
        v: any = alea() < 0.5;
      return Q(
        `_u a pour coordonnées ${cv(a, b)} et _v a pour coordonnées ${cv(k * a, k * b + (v ? 0 : pick([1, -1])))}. Sont-ils colinéaires ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        v ? `_v = ${nf(k)} × _u : les coordonnées sont proportionnelles.` : `Pour la première coordonnée, on multiplie par ${nf(k)}, mais pas pour la seconde.`
      );
    },
    () => {
      const a: any = R(1, 3),
        b: any = pick([0, 1]),
        k: any = pick([2, -1, -2, 3].filter((z?: any) => Math.abs(z * a) < 7));
      return N(
        'Par quel nombre faut-il multiplier _u pour obtenir _v ?',
        k,
        `La longueur est multipliée par ${Math.abs(k)} et le sens est ${k > 0 ? 'le même' : 'contraire'}.`,
        {
          fig: gr([
            [k * a > 0 ? 1 : 1, 5 - 0, a, b, 'u', 1],
            [k > 0 ? 1 : 9, k * b < 0 ? 3 : 1, k * a, k * b, 'v', 2]
          ])
        }
      );
    },
    () => {
      const a: any = R(1, 3),
        b: any = R(1, 3),
        c: any = R(1, 4),
        d: any = -R(0, 2);
      return MM(
        'Les flèches montrent _u puis _v, placés bout à bout. Donner les coordonnées de _u + _v.',
        (f?: any) => row(`(${f(a + c)} ; ${f(b + d)})`),
        `On va du départ de _u à l'arrivée de _v : ${a} + ${c} = ${a + c} et ${b} + ${P(d)} = ${nf(b + d)}.`,
        {
          fig: gr([
            [1, 2, a, b, 'u', 1],
            [1 + a, 2 + b, c, d, 'v', 2]
          ])
        }
      );
    },
    () => {
      const p: any = pick([
        ['A', 'B', 'C'],
        ['E', 'F', 'G'],
        ['M', 'N', 'P']
      ]);
      return Q(
        `Quel vecteur est égal à la somme du vecteur ${p[0]}${p[1]} et du vecteur ${p[1]}${p[2]} ?`,
        `le vecteur ${p[0]}${p[2]}`,
        [`le vecteur ${p[2]}${p[0]}`, `le vecteur ${p[1]}${p[0]}`],
        `On va de ${p[0]} à ${p[1]}, puis de ${p[1]} à ${p[2]} : c'est la relation de Chasles.`
      );
    },
    () => {
      const a: any = R(-3, 2),
        b: any = R(-3, 2),
        c: any = nz(-4, 5),
        d: any = nz(-4, 5),
        e: any = R(-3, 3),
        g: any = R(-3, 3);
      return MM(
        `On donne A${cv(a, b)}, B${cv(a + c, b + d)} et D${cv(e, g)}. Trouver le point C tel que les vecteurs AB et DC soient égaux.`,
        (f?: any) => row(`vecteur AB : (${f(c)} ; ${f(d)})`, `C : (${f(e + c)} ; ${f(g + d)})`),
        `C s'obtient en ajoutant les coordonnées du vecteur AB à celles de D. ABCD est alors un parallélogramme.`
      );
    },
    () => {
      const a: any = nz(-4, 5),
        b: any = nz(-4, 5),
        k: any = pick([2, 3, -2]),
        x: any = R(-2, 3),
        y: any = R(-2, 3),
        v: any = alea() < 0.5;
      return Q(
        `On donne A${cv(x, y)}, B${cv(x + a, y + b)} et C${cv(x + k * a, y + k * b + (v ? 0 : 1))}. Les points A, B et C sont-ils alignés ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        `Vecteur AB : ${cv(a, b)}. Vecteur AC : ${cv(k * a, k * b + (v ? 0 : 1))}. ${v ? 'Ils sont colinéaires.' : 'Ils ne sont pas colinéaires.'}`
      );
    },
    () => {
      const a: any = pick([
          [3, 4, 5],
          [6, 8, 10],
          [5, 12, 13],
          [8, 15, 17]
        ]),
        k: any = R(2, 3);
      return N(
        `Le vecteur _u a pour coordonnées ${cv(a[0], a[1])}. Calculer la norme de ${k} × _u.`,
        k * a[2],
        `Norme de _u : √(${a[0]}^{2} + ${a[1]}^{2}) = √${a[2] ** 2} = ${a[2]}<br>${k} × ${a[2]} = ${k * a[2]}`
      );
    },
    () => {
      const f1: any = R(2, 6) * 10,
        f2: any = R(1, 6) * 10;
      return N(
        `Deux personnes tirent une caisse dans la même direction et le même sens. Les forces sont représentées par des vecteurs de normes ${f1} N et ${f2} N. Quelle est la norme de leur somme ?`,
        f1 + f2,
        `Les vecteurs ont le même sens : ${f1} + ${f2} = ${f1 + f2} N`,
        { unit: 'N' }
      );
    },
    () => {
      const q: any = pr(),
        k: any = R(2, 4),
        a: any = R(1, 4),
        b: any = R(1, 4);
      return Q(
        `${q} affirme que ${cv(a, b)} et ${cv(a + k, b + k)} sont colinéaires, car on ajoute ${k} aux deux coordonnées. Que faut-il répondre ?`,
        a === b ? 'La conclusion est juste, mais pas la raison.' : "C'est faux : il faut multiplier par un même nombre.",
        ["C'est juste.", a === b ? 'La conclusion est fausse.' : "C'est faux : il faut soustraire."],
        'Deux vecteurs sont colinéaires quand leurs coordonnées sont proportionnelles.'
      );
    }
  ]);
  NN('l_colin', {
    p: () => {
      const a: any = nz(-3, 4),
        b: any = nz(-3, 4),
        k: any = pick([2, 3, -2]);
      return [
        `_u a pour coordonnées ${cv(a, b)} et _v a pour coordonnées ${cv(k * a, k * b)}. Montrer que ces vecteurs sont colinéaires.`,
        [
          s(`{[[${nf(k * a)}]]|[[${nf(a)}]]} = §`, 'Quel est le quotient des premières coordonnées ?', k, 'Diviser la coordonnée de _v par celle de _u.'),
          s(`{[[${nf(k * b)}]]|[[${nf(b)}]]} = §`, 'Quel est le quotient des secondes coordonnées ?', k, 'Faire le même calcul.'),
          s('Les deux quotients sont §', 'Que remarque-t-on ?', ['égaux', 'différents'], 'Comparer les deux résultats.'),
          s(`_v = § × _u`, 'Quel nombre relie les deux vecteurs ?', k, "C'est la valeur des quotients.")
        ]
      ];
    },
    v: ['Deux vecteurs égaux ont les mêmes coordonnées.', 'Deux vecteurs opposés ont la même longueur.', 'Deux vecteurs colinéaires ont la même direction.'],
    f: [
      ['Deux vecteurs de même longueur sont toujours égaux.', 'Ils doivent aussi avoir la même direction et le même sens.'],
      ['Le vecteur AB et le vecteur BA sont égaux.', 'Ils sont opposés.'],
      ['Deux vecteurs colinéaires ont forcément le même sens.', 'Ils peuvent avoir des sens contraires.']
    ],
    r: [
      ['vecteurs égaux', 'même direction, même sens, même longueur'],
      ['vecteurs opposés', 'même longueur, sens contraires'],
      ['vecteurs colinéaires', 'même direction'],
      ['vecteur nul', 'aucun déplacement']
    ],
    o: ['Écrire les coordonnées des deux vecteurs', 'Diviser les premières coordonnées', 'Diviser les secondes coordonnées', 'Comparer les deux quotients']
  });
  D_('l_colin', {
    l: "_u et _v sont égaux, _w est l'opposé de _u, _t = 2 × _u.",
    d: [
      'Deux vecteurs sont *égaux* quand ils ont la même direction, {{le même sens et}} la même longueur.',
      'Deux vecteurs sont *opposés* quand ils ont la même direction, la même longueur et {{des sens contraires}}.',
      "Deux vecteurs sont *colinéaires* quand l'un est égal à l'autre {{multiplié par un nombre}}.",
      'Le *vecteur nul* a pour coordonnées {{(0 ; 0)}}.'
    ],
    r: [
      'Des vecteurs colinéaires ont {{la même direction}} et des coordonnées proportionnelles.',
      'Pour multiplier un vecteur par un nombre, on multiplie {{ses deux coordonnées}}.',
      '*Relation de Chasles* : vecteur AB + vecteur BC = {{vecteur AC}}.',
      'Les points A, B et C sont alignés si les vecteurs AB et AC {{sont colinéaires}}.'
    ],
    m: [
      'Écrire les coordonnées des vecteurs.',
      'Chercher un nombre k qui multiplie les deux coordonnées.',
      'Conclure : colinéaires si le même nombre convient.'
    ],
    ex: [
      '_u a pour coordonnées (2 ; −3) et _v a pour coordonnées (−6 ; 9). Ces vecteurs sont-ils colinéaires ?',
      '{−6|2} = −3 et {9|−3} = −3',
      '_v = −3 × _u',
      'Les vecteurs sont colinéaires, de sens contraires.'
    ]
  });
  /* ---------- Sections de solides ---------- */
  const SE: any = [
    ['un cube', 'parallèle à une face', 'un carré'],
    ['un pavé droit', 'parallèle à une face', 'un rectangle'],
    ['un cylindre', 'parallèle à la base', 'un disque'],
    ['un cylindre', 'parallèle à son axe', 'un rectangle'],
    ['un cône', 'parallèle à la base', 'un disque'],
    ['une pyramide à base carrée', 'parallèle à la base', 'un carré'],
    ['une boule', 'quelconque', 'un disque'],
    ['un pavé droit', 'parallèle à une arête', 'un rectangle']
  ];
  NF_('l_sections', '1111222333', [
    () => {
      const [a, b, c]: any = pick(SE);
      return Q(
        `On coupe ${a} par un plan ${b}. Quelle est la forme de la section ?`,
        c,
        ['un disque', 'un carré', 'un rectangle', 'un triangle'].filter((z?: any) => z !== c),
        `La section est ${c}.`
      );
    },
    () => {
      const c: any = R(3, 15);
      return N(
        `On coupe un cube d'arête ${c} cm par un plan parallèle à une face. Calculer l'aire de la section, en cm².`,
        c * c,
        `La section est un carré de côté ${c} cm : ${c} × ${c} = ${c * c} cm²`,
        { unit: 'cm²' }
      );
    },
    () => {
      const L: any = R(8, 20),
        l: any = R(4, 7),
        h: any = R(2, 12);
      return N(
        `On coupe un pavé droit de longueur ${L} cm, de largeur ${l} cm et de hauteur ${h} cm par un plan parallèle à la base. Calculer l'aire de la section, en cm².`,
        L * l,
        `La section a les mêmes dimensions que la base : ${L} × ${l} = ${L * l} cm²`,
        { unit: 'cm²' }
      );
    },
    () => {
      const r: any = R(3, 12),
        h: any = R(10, 30);
      return Q(
        `On coupe un cylindre de rayon ${r} cm par un plan parallèle à la base. Quel est le rayon du disque obtenu ?`,
        `${r} cm`,
        [`plus petit que ${r} cm`, `${2 * r} cm`],
        'Tous les disques parallèles à la base ont le même rayon.'
      );
    },
    () => {
      const r: any = R(3, 12),
        h: any = R(10, 30);
      return N(
        `On coupe un cylindre de rayon ${r} cm et de hauteur ${h} cm par un plan qui contient son axe. Calculer l'aire de la section, en cm².`,
        2 * r * h,
        `La section est un rectangle de largeur 2 × ${r} = ${2 * r} cm et de hauteur ${h} cm.<br>${2 * r} × ${h} = ${2 * r * h} cm²`,
        { unit: 'cm²' }
      );
    },
    () => {
      const k: any = pick([2, 4, 5]),
        r: any = R(1, 3) * k,
        h: any = R(3, 6) * k;
      return N(
        `Un cône a pour hauteur ${h} cm et pour rayon ${r} cm. On le coupe parallèlement à la base, à ${h / k} cm du sommet. Calculer le rayon de la section.`,
        r / k,
        `La section est une réduction de coefficient {${h / k}|${h}} = {1|${k}}.<br>{${r}|${k}} = ${r / k} cm`,
        { unit: 'cm' }
      );
    },
    () => {
      const [R_, d, r]: any = pick([
        [5, 3, 4],
        [5, 4, 3],
        [10, 6, 8],
        [10, 8, 6],
        [13, 5, 12],
        [13, 12, 5],
        [15, 9, 12],
        [17, 8, 15]
      ]);
      return N(
        `Une boule de rayon ${R_} cm est coupée par un plan situé à ${d} cm de son centre. Calculer le rayon du disque de section.`,
        r,
        `Le rayon de la boule est l'hypoténuse d'un triangle rectangle.<br>${R_}^{2} − ${d}^{2} = ${R_ * R_ - d * d}<br>√${R_ * R_ - d * d} = ${r} cm`,
        { unit: 'cm' }
      );
    },
    () => {
      const [a, b, c]: any = pick([
          [3, 4, 5],
          [6, 8, 10],
          [5, 12, 13],
          [8, 15, 17]
        ]),
        h: any = R(6, 20);
      return MM(
        `Un pavé droit a une base de ${a} cm sur ${b} cm et une hauteur de ${h} cm. On le coupe selon la diagonale de la base. Compléter les dimensions de la section.`,
        (f?: any) => row(`diagonale : ${f(c)} cm`, `aire : ${f(c * h)} cm²`),
        `√(${a}^{2} + ${b}^{2}) = √${c * c} = ${c}<br>La section est un rectangle : ${c} × ${h} = ${c * h} cm²`
      );
    },
    () => {
      const c: any = pick([6, 9, 12]),
        k: any = 3,
        h: any = c * 2;
      return MM(
        `Une pyramide a une base carrée de côté ${c} cm et une hauteur de ${h} cm. On la coupe parallèlement à la base, à ${h / 3} cm du sommet. Compléter.`,
        (f?: any) => row(`côté du carré de section : ${f(c / 3)} cm`, `aire de la section : ${f((c * c) / 9)} cm²`),
        `Coefficient de réduction : {${h / 3}|${h}} = {1|3}<br>{${c}|3} = ${c / 3} et ${c / 3} × ${c / 3} = ${(c * c) / 9}`
      );
    },
    () => {
      const q: any = pr(),
        r: any = R(4, 9);
      return Q(
        `${q} affirme que toutes les sections d'une boule de rayon ${r} cm ont pour rayon ${r} cm. Que faut-il répondre ?`,
        "C'est faux : seule la section qui passe par le centre a ce rayon.",
        ["C'est juste.", "C'est faux : les sections sont des carrés."],
        'Plus le plan est loin du centre, plus le disque est petit.'
      );
    }
  ]);
  NN('l_sections', {
    p: () => {
      const [R_, d, r]: any = pick([
        [5, 3, 4],
        [10, 6, 8],
        [13, 5, 12]
      ]);
      return [
        `Une boule de rayon ${R_} cm est coupée par un plan situé à ${d} cm de son centre. Calculer le rayon de la section.`,
        [
          s('La section est §', 'Quelle est la forme obtenue ?', ['un disque', 'un carré', 'un triangle'], 'Une boule est ronde dans toutes les directions.'),
          s(`Le triangle est rectangle, son hypoténuse mesure § cm`, "Quelle longueur est l'hypoténuse ?", R_, "C'est le rayon de la boule."),
          s(`[[${R_}]]^{2} − [[${d}]]^{2} = §`, 'Quel est le carré du rayon cherché ?', r * r, `${R_ * R_} − ${d * d}`),
          s(`√[[${r * r}]] = §`, 'Quel est le rayon de la section ?', r, 'Chercher le nombre dont le carré est connu.')
        ]
      ];
    },
    v: [
      "La section d'une boule par un plan est un disque.",
      "La section d'un cylindre parallèle à la base a le même rayon que la base.",
      "La section d'un cône parallèle à la base est une réduction de la base."
    ],
    f: [
      ["La section d'un cube par un plan parallèle à une face est un triangle.", "C'est un carré identique à la face."],
      ["La section d'un cylindre est toujours un disque.", "Si le plan est parallèle à l'axe, c'est un rectangle."],
      ["La section d'un cône parallèle à la base a toujours le même rayon que la base.", 'Elle est plus petite près du sommet.']
    ],
    r: [
      ['cube, plan parallèle à une face', 'carré'],
      ["cylindre, plan parallèle à l'axe", 'rectangle'],
      ['boule', 'disque'],
      ['pyramide, plan parallèle à la base', 'réduction de la base']
    ],
    o: ['Reconnaître le solide', 'Repérer la position du plan', 'Trouver la forme de la section', 'Calculer ses dimensions']
  });
  D_('l_sections', {
    l: 'Un plan coupe le solide : la surface obtenue est la section.',
    d: [
      "La *section* d'un solide par un plan est la surface obtenue {{en coupant le solide}} à cet endroit.",
      "Un *plan* est une surface plate {{qui n'a pas de bord}}. Il est *parallèle* à une face s'il ne la coupe jamais."
    ],
    r: [
      'Pavé ou cube, plan parallèle à une face : la section est {{identique à cette face}}.',
      "Cylindre : un disque si le plan est parallèle à la base, {{un rectangle}} si le plan est parallèle à l'axe.",
      'Cône ou pyramide, plan parallèle à la base : la section est {{une réduction de la base}}.',
      'Boule : la section est {{toujours un disque}}.'
    ],
    m: [
      'Reconnaître le solide et la position du plan.',
      'Dessiner la section à plat.',
      'Calculer ses dimensions avec Pythagore, Thalès ou le coefficient de réduction.'
    ],
    ex: [
      'Un cylindre a pour rayon 4 cm et pour hauteur 10 cm. Décrire sa section par un plan qui contient son axe.',
      'Un plan contient son axe : la section est un rectangle.',
      'Largeur : 2 × 4 = 8 cm. Hauteur : 10 cm.',
      'Aire : 8 × 10 = 80 cm²'
    ]
  });
  /* ---------- problèmes ---------- */
  ex('x_enquete', 'Analyser une enquête', '📋', ['premiere', 'terminale'], () => {
    const a: any = pick([80, 120]),
      T_: any = 200,
      ab: any = a * pick([0.25, 0.5, 0.75]),
      cb: any = (T_ - a) * pick([0.25, 0.5]),
      P_: any = ab / a,
      Q_: any = cb / (T_ - a);
    return {
      intro: cz(
        `Une salle de sport interroge 200 adhérents. ${a} ont moins de 25 ans, dont ${ab} viennent le week-end. Parmi les autres, ${cb} viennent le week-end. A : « moins de 25 ans », B : « vient le week-end ».`
      ),
      parts: [
        H(
          Mq(
            'Compléter le tableau croisé.',
            (f?: any) =>
              tab([
                ['', 'B', 'pas B', 'total'],
                ['A', ab, f(a - ab), a],
                ['pas A', cb, f(T_ - a - cb), f(T_ - a)],
                ['total', f(ab + cb), f(T_ - ab - cb), 200]
              ]),
            'Chaque total est la somme de sa ligne ou de sa colonne.'
          ),
          'Commencer par le total de la ligne « pas A ».'
        ),
        H(Nq('Calculer P(A ∩ B), sous forme décimale.', ab / 200, `{${ab}|200} = ${nf(ab / 200)}`), "Diviser par l'effectif total."),
        H(Nq(`Calculer ${PA('A', 'B')}, sous forme décimale.`, P_, `{${ab}|${a}} = ${nf(P_)}`), "Diviser par l'effectif de A."),
        H(
          Nq('Parmi les 25 ans et plus, quelle est la fréquence de ceux qui viennent le week-end ?', Q_, `{${cb}|${T_ - a}} = ${nf(Q_)}`),
          'Rester dans la ligne « pas A ».'
        ),
        H(
          Qq(
            'Que peut-on conclure ?',
            P_ > Q_
              ? 'Les moins de 25 ans viennent plus souvent le week-end.'
              : P_ < Q_
                ? 'Les 25 ans et plus viennent plus souvent le week-end.'
                : "L'âge ne change pas la part du week-end.",
            [
              'Les moins de 25 ans viennent plus souvent le week-end.',
              'Les 25 ans et plus viennent plus souvent le week-end.',
              "L'âge ne change pas la part du week-end."
            ],
            `${nf(P_)} et ${nf(Q_)} : on compare les deux fréquences.`
          ),
          'Comparer les deux derniers résultats.'
        )
      ]
    };
  });
  ex('x_rentable', 'Trouver le seuil de rentabilité', '💰', ['premiere'], () => {
    const p: any = R(12, 18),
      v: any = R(4, 8),
      k: any = R(3, 8) * 10,
      F_: any = (p - v) * k,
      n: any = k + R(2, 6) * 10;
    return {
      intro: cz(
        `Une mini-entreprise fabrique des gourdes. Les coûts fixes sont de ${F_} €. Chaque gourde coûte ${v} € à produire et se vend ${p} €. _q est le nombre de gourdes produites et vendues.`
      ),
      parts: [
        H(
          Mq(
            'Écrire le coût total et la recette.',
            (f?: any) => row(`C(_q) = ${f(v)}_q + ${f(F_)}`, `R(_q) = ${f(p)}_q`),
            "Le coût total contient les coûts fixes, la recette n'en contient pas."
          ),
          'Repérer ce qui dépend de la quantité.'
        ),
        H(
          Nq(
            'Calculer le résultat pour 10 gourdes. Un nombre négatif indique une perte.',
            10 * p - 10 * v - F_,
            `R(10) = ${10 * p} et C(10) = ${10 * v + F_}<br>${10 * p} − ${10 * v + F_} = ${nf(10 * p - 10 * v - F_)} €`,
            { unit: '€' }
          ),
          'Recette − coût total'
        ),
        H(
          Nq('Pour quelle quantité la recette est-elle égale au coût total ?', k, `${p}_q = ${v}_q + ${F_}<br>${p - v}_q = ${F_}<br>_q = ${k}`, {
            unit: 'gourdes'
          }),
          'Résoudre R(q) = C(q).'
        ),
        H(
          Nq(`Calculer le bénéfice pour ${n} gourdes.`, (p - v) * n - F_, `${p - v} × ${n} − ${F_} = ${(p - v) * n - F_} €`, { unit: '€' }),
          'Le bénéfice sur une gourde multiplié par la quantité, moins les coûts fixes.'
        ),
        H(
          Nq(
            `Calculer le coût moyen d'une gourde pour ${n} gourdes. Arrondir au centime.`,
            rnd((v * n + F_) / n, 2),
            `{${v * n + F_}|${n}} ≈ ${nf((v * n + F_) / n, 2)} €`,
            { unit: '€', round: 2 }
          ),
          'Coût total divisé par la quantité.'
        )
      ]
    };
  });
  ex('x_tir', 'Étudier un lancer de basket', '🏀', ['premiere'], () => {
    const h: any = R(2, 4),
      k: any = 2 * h,
      m: any = h * h;
    return {
      intro: cz(`La trajectoire d'un ballon est donnée par _f(_x) = −_x^{2} + ${k}_x. _x est la distance au sol, en mètres, et _f(_x) la hauteur, en mètres.`),
      parts: [
        H(
          Mq(
            'Trouver les racines de _f.',
            (f?: any) => row(`_f(_x) = _x(−_x + ${f(k)})`, `racines : 0 et ${f(k)}`),
            `Un produit est nul si un facteur est nul : _x = 0 ou −_x + ${k} = 0.`
          ),
          'Mettre x en facteur.'
        ),
        H(
          Qq(
            'Que représentent les racines ?',
            'les points où le ballon touche le sol',
            ['la hauteur maximale', 'la durée du lancer'],
            'La hauteur est égale à 0 en ces points.'
          ),
          'Aux racines, la hauteur est nulle.'
        ),
        H(
          Mq('Calculer la dérivée.', (f?: any) => row(`_f′(_x) = ${f(-2)}_x + ${f(k)}`), `La dérivée de −_x^{2} est −2_x, celle de ${k}_x est ${k}.`),
          'Dériver chaque terme.'
        ),
        H(Nq('Pour quelle valeur de _x la dérivée est-elle nulle ?', h, `−2_x + ${k} = 0<br>_x = ${h}`), "Résoudre l'équation."),
        H(Nq('Quelle est la hauteur maximale du ballon ?', m, `_f(${h}) = −${m} + ${k * h} = ${m}`, { unit: 'm' }), "Calculer l'image de la valeur trouvée.")
      ]
    };
  });
  ex('x_partage_bus', 'Partager un prix', '🚌', ['premiere'], () => {
    const c: any = pick([360, 480, 600, 720]),
      a: any = R(2, 5),
      n: any = pick([20, 30, 40]);
    return {
      intro: cz(
        `Un bus coûte ${c} €. Chaque personne paie aussi ${a} € d'entrée. Le prix payé par personne, pour _x personnes, est _f(_x) = {${c}|_x} + ${a}.`
      ),
      parts: [
        H(
          Nq(`Calculer _f(${n}).`, rnd(c / n + a, 2), `{${c}|${n}} + ${a} = ${nf(c / n)} + ${a} = ${nf(c / n + a)}`, { unit: '€' }),
          'Commencer par la division.'
        ),
        H(
          Qq(
            'Quelle est la dérivée de _f ?',
            `−{${c}|_x^{2}}`,
            [`{${c}|_x^{2}}`, `−{${c}|_x^{2}} + ${a}`],
            `La dérivée de {1|_x} est −{1|_x^{2}}. Celle de ${a} est 0.`
          ),
          "La dérivée d'une constante est nulle."
        ),
        H(
          Qq('Quel est le sens de variation de _f ?', 'décroissante', ['croissante', 'constante'], 'La dérivée est toujours négative.'),
          'Regarder le signe de la dérivée.'
        ),
        H(
          Nq(`Le groupe veut payer ${a + 12} € par personne. Combien faut-il de personnes ?`, c / 12, `{${c}|_x} = 12<br>_x = {${c}|12} = ${c / 12}`, {
            unit: 'personnes'
          }),
          "Enlever d'abord le prix de l'entrée."
        )
      ]
    };
  });
  ex('x_abonnes', 'Atteindre un objectif', '📱', ['premiere'], () => {
    const a: any = R(4, 12) * 50,
      r: any = R(2, 6) * 10,
      k: any = R(8, 16),
      S_: any = a + (k - 1) * r - R(1, 9);
    return {
      intro: cz(
        `Une chaîne de vidéos compte ${a} abonnés la semaine 1, puis, chaque semaine, ${r} abonnés de plus que la semaine précédente. On note u~n le nombre d'abonnés la semaine _n.`
      ),
      parts: [
        H(
          Mq(
            'Calculer les premiers termes.',
            (f?: any) => row(`u~1 = ${f(a)}`, `u~2 = ${f(a + r)}`, `u~3 = ${f(a + 2 * r)}`),
            `On ajoute ${r} à chaque semaine.`
          ),
          'Ajouter la raison à chaque rang.'
        ),
        H(
          Qq(
            'Comment peut-on décrire cette suite ?',
            'Elle est arithmétique et croissante',
            ['Elle est arithmétique et décroissante', 'Elle est croissante, mais pas arithmétique'],
            `On ajoute toujours ${r}, un nombre positif.`
          ),
          "Regarder comment on passe d'un terme au suivant."
        ),
        H(
          Mq('Écrire u~n en fonction de _n.', (f?: any) => row(`u~n = ${f(r)}_n + ${f(a - r)}`), `u~n = ${a} + (_n − 1) × ${r} = ${r}_n + ${a - r}`),
          cz('Écrire u~1 + (_n − 1) × _r, puis développer.')
        ),
        H(
          Nq(
            `À partir de quelle semaine la chaîne dépasse-t-elle ${S_} abonnés ?`,
            k,
            `${r}_n + ${a - r} &gt; ${S_}<br>_n &gt; {${S_ - a + r}|${r}} ${Number.isInteger(((S_ - a + r) / r) * 100) ? '=' : '≈'} ${nf(rnd((S_ - a + r) / r, 2))}<br>Semaine ${k} : ${a + (k - 1) * r} abonnés`
          ),
          "Chercher quand le nombre d'abonnés est égal à ce seuil, puis prendre le premier rang entier après."
        )
      ]
    };
  });
  ex('x_grande_roue', 'Monter sur une grande roue', '🎡', ['premiere'], () => {
    const r: any = R(4, 9) * 5,
      h: any = r + 5;
    return {
      intro: cz(
        `Une grande roue a un rayon de ${r} m. Son centre est à ${h} m du sol. Une cabine part du point le plus à droite et tourne dans le sens inverse des aiguilles d'une montre. Après un angle _x, sa hauteur est _h(_x) = ${h} + ${r} × sin(_x).`
      ),
      parts: [
        H(
          Qq('Combien de radians représente un quart de tour ?', '{π|2}', ['π', '{π|4}', '2π'], 'Un tour mesure 2π radians, un quart de tour {2π|4} = {π|2}.'),
          'Partir du tour complet.'
        ),
        H(
          Nq('Quelle est la hauteur de la cabine après un quart de tour ?', h + r, `sin({π|2}) = 1<br>${h} + ${r} × 1 = ${h + r} m`, { unit: 'm' }),
          'Le sinus vaut 1 en haut du cercle.'
        ),
        H(
          Nq('On donne sin({π|6}) = 0,5. Quelle est la hauteur pour cet angle ?', h + r / 2, `${h} + ${r} × 0,5 = ${nf(h + r / 2)} m`, { unit: 'm' }),
          'Remplacer le sinus par 0,5.'
        ),
        H(
          Nq('Quelle est la hauteur la plus basse de la cabine ?', h - r, `Le sinus le plus petit est −1 : ${h} − ${r} = ${h - r} m`, { unit: 'm' }),
          'Chercher la plus petite valeur possible du sinus.'
        )
      ]
    };
  });
  ex('x_grue', 'Déplacer une charge', '🏗️', ['premiere'], () => {
    const a: any = R(2, 5),
      b: any = R(1, 4),
      c: any = R(1, 4),
      d: any = R(2, 5);
    return {
      intro: cz(
        `Une grue déplace une charge du point A(1 ; 1) au point B, puis au point C. Le vecteur AB a pour coordonnées (${a} ; ${b}) et le vecteur BC a pour coordonnées (${c} ; ${d}). L'unité est le mètre.`
      ),
      parts: [
        H(
          Mq('Calculer les coordonnées de B.', (f?: any) => row(`B(${f(1 + a)} ; ${f(1 + b)})`), `1 + ${a} = ${1 + a} et 1 + ${b} = ${1 + b}`),
          'Ajouter les coordonnées du vecteur à celles de A.'
        ),
        H(
          Mq(
            'Calculer les coordonnées du vecteur AC.',
            (f?: any) => row(`(${f(a + c)} ; ${f(b + d)})`),
            `Relation de Chasles : ${a} + ${c} = ${a + c} et ${b} + ${d} = ${b + d}`
          ),
          'Le vecteur AC est la somme des deux déplacements.'
        ),
        H(
          Qq(
            'Les vecteurs AB et BC sont-ils colinéaires ?',
            a * d === b * c ? 'Oui' : 'Non',
            ['Oui', 'Non'],
            a * d === b * c ? 'Leurs coordonnées sont proportionnelles.' : 'Leurs coordonnées ne sont pas proportionnelles : la charge change de direction.'
          ),
          'Comparer les quotients des coordonnées.'
        ),
        H(
          Mq('Quel vecteur ramène directement la charge de C à A ?', (f?: any) => row(`(${f(-a - c)} ; ${f(-b - d)})`), "C'est l'opposé du vecteur AC."),
          'Changer les signes des coordonnées.'
        )
      ]
    };
  });
  ex('x_bougie', 'Couper une bougie', '🕯️', ['premiere', 'troisieme'], () => {
    const r: any = pick([3, 4, 5, 6]),
      h: any = pick([12, 15, 20, 24]);
    return {
      intro: cz(`Une bougie a la forme d'un cylindre de rayon ${r} cm et de hauteur ${h} cm.`),
      parts: [
        H(
          Qq(
            'On la coupe parallèlement à la base. Quelle forme obtient-on ?',
            'un disque',
            ['un rectangle', 'un carré'],
            'Le plan est parallèle à la base, qui est un disque.'
          ),
          'Penser à la forme de la base.'
        ),
        H(Nq('Quel est le diamètre de cette section ?', 2 * r, `2 × ${r} = ${2 * r} cm`, { unit: 'cm' }), 'La section a le même rayon que la base.'),
        H(
          Qq(
            'On la coupe maintenant de haut en bas, en passant par la mèche. Quelle forme obtient-on ?',
            'un rectangle',
            ['un disque', 'un triangle'],
            "Le plan contient l'axe du cylindre."
          ),
          'Imaginer la bougie ouverte en deux.'
        ),
        H(Nq("Calculer l'aire de cette seconde section, en cm².", 2 * r * h, `${2 * r} × ${h} = ${2 * r * h} cm²`, { unit: 'cm²' }), 'Diamètre × hauteur')
      ]
    };
  });
  Object.assign(PB, {
    l_condi: 'x_enquete',
    l_fg: 'x_rentable',
    l_racines: 'x_tir',
    l_signe: 'x_tir',
    l_inverse: 'x_partage_bus',
    l_seuil: 'x_abonnes',
    l_couts: 'x_rentable',
    l_cercle: 'x_grande_roue',
    l_colin: 'x_grue',
    l_sections: 'x_bougie'
  });
  Object.entries({ x_enquete: 2, x_rentable: 2, x_tir: 2, x_partage_bus: 2, x_abonnes: 2, x_grande_roue: 2, x_grue: 1, x_bougie: 1 }).forEach(([k, v]: any) => {
    EX[k].dif = v;
  });
  /* ---------- Équation réduite de la tangente ---------- */
  const TG: any = () => {
    const a: any = R(-2, 3),
      b: any = R(-3, 3),
      c: any = R(-4, 6),
      m: any = 2 * a + b,
      y: any = a * a + b * a + c;
    return m && b && c && a ? { a, b, c, m, y, p: y - m * a, f: poly([1, b, c]), d: ax(2, b) } : TG();
  };
  const TM: any = () => {
    const a: any = nz(-3, 4),
      m: any = nz(-4, 5),
      y: any = R(-4, 8);
    return { a, m, y, p: y - m * a };
  };
  NF_('l_eqtan', '1111222223333', [
    () => {
      const z: any = TM();
      return N(`Une tangente a pour équation _y = ${ax(z.m, z.y || 3)}. Quel est son coefficient directeur ?`, z.m, "C'est le nombre qui multiplie _x.");
    },
    () => {
      const z: any = TM();
      return MM(
        `La tangente à la courbe de _f au point d'abscisse ${nf(z.a)} a pour équation _y = ${ax(z.m, z.p || 2)}. Compléter.`,
        (f?: any) => row(`_f′(${nf(z.a)}) = ${f(z.m)}`, `ordonnée à l'origine : ${f(z.p || 2)}`),
        `_y = m_x + p : m = _f′(${nf(z.a)}) = ${nf(z.m)} et p = ${nf(z.p || 2)}`
      );
    },
    () => {
      const z: any = TM(),
        k: any = R(1, 5),
        y: any = z.m * k + (z.p || 1),
        v: any = alea() < 0.5,
        w: any = v ? y : y + pick([-1, 1, 2]);
      return W(`Le point (${k} ; ${nf(w)}) appartient à la droite d'équation _y = ${ax(z.m, z.p || 1)}.`, v, `${nf(z.m)} × ${k}${sg(z.p || 1)} = ${nf(y)}`);
    },
    () => {
      const y: any = R(1, 9),
        a: any = R(1, 6);
      return Q(
        `_f(${a}) = ${y} et _f′(${a}) = 0. Quelle est l'équation de la tangente au point d'abscisse ${a} ?`,
        `_y = ${y}`,
        [`_y = ${a === y ? a + 10 : a}`, `_x = ${y}`, '_y = 0'],
        'La tangente est horizontale : tous ses points ont la même ordonnée.'
      );
    },
    () => {
      const z: any = TM();
      return N(
        `Une tangente a pour coefficient directeur ${nf(z.m)} et passe par A(${nf(z.a)} ; ${nf(z.y)}). Calculer son ordonnée à l'origine p.`,
        z.p,
        `${nf(z.y)} = ${nf(z.m)} × ${P(z.a)} + p<br>p = ${nf(z.y)}${sg(-z.m * z.a)} = ${nf(z.p)}`
      );
    },
    () => {
      const z: any = TM();
      return MM(
        `_f(${nf(z.a)}) = ${nf(z.y)} et _f′(${nf(z.a)}) = ${nf(z.m)}. Écrire l'équation réduite de la tangente au point d'abscisse ${nf(z.a)}.`,
        (f?: any) => row(`_y = ${f(z.m)}_x + ${f(z.p)}`),
        `m = ${nf(z.m)}<br>p = ${nf(z.y)} − ${P(z.m)} × ${P(z.a)} = ${nf(z.p)}`
      );
    },
    () => {
      const z: any = TG();
      return MM(
        `Soit _f(_x) = ${z.f}. Sa dérivée est _f′(_x) = ${z.d}. Calculer les deux nombres utiles pour la tangente au point d'abscisse ${nf(z.a)}.`,
        (f?: any) => row(`_f(${nf(z.a)}) = ${f(z.y)}`, `_f′(${nf(z.a)}) = ${f(z.m)}`),
        `_f(${nf(z.a)}) = ${P(z.a)}^{2}${sg(z.b * z.a)}${sg(z.c)} = ${nf(z.y)}<br>_f′(${nf(z.a)}) = 2 × ${P(z.a)}${sg(z.b)} = ${nf(z.m)}`
      );
    },
    () => {
      const z: any = TM(),
        t: any = Math.sign(z.m);
      return Q(
        `Une tangente a pour équation _y = ${ax(z.m, z.p || 4)}. Comment varie la fonction près du point de contact ?`,
        t > 0 ? 'Elle est croissante.' : 'Elle est décroissante.',
        [t > 0 ? 'Elle est décroissante.' : 'Elle est croissante.', 'Elle est constante.'],
        `Le coefficient directeur ${nf(z.m)} est ${t > 0 ? 'positif' : 'négatif'}.`
      );
    },
    () => {
      const z: any = TM(),
        k: any = z.a + pick([1, 2]);
      return N(
        `Une tangente passe par A(${nf(z.a)} ; ${nf(z.y)}) et a pour coefficient directeur ${nf(z.m)}. Quelle est l'ordonnée de son point d'abscisse ${nf(k)} ?`,
        z.y + z.m * (k - z.a),
        `On avance de ${k - z.a} : ${nf(z.y)}${sg(z.m * (k - z.a))} = ${nf(z.y + z.m * (k - z.a))}`
      );
    },
    () => {
      const z: any = TG();
      return MM(
        `Soit _f(_x) = ${z.f}. Écrire l'équation réduite de la tangente au point d'abscisse ${nf(z.a)}.`,
        (f?: any) => row(`_y = ${f(z.m)}_x + ${f(z.p)}`),
        `_f′(_x) = ${z.d}<br>_f′(${nf(z.a)}) = ${nf(z.m)}<br>_f(${nf(z.a)}) = ${nf(z.y)}<br>p = ${nf(z.y)} − ${P(z.m)} × ${P(z.a)} = ${nf(z.p)}`
      );
    },
    () => {
      const v: any = R(2, 6),
        a: any = R(1, 4),
        y: any = a * a;
      return MM(
        `La hauteur d'une rampe est _f(_x) = ${X2}. Une planche suit la tangente au point d'abscisse ${a}. Écrire son équation.`,
        (f?: any) => row(`_y = ${f(2 * a)}_x − ${f(y)}`),
        `_f′(_x) = 2_x, donc _f′(${a}) = ${2 * a}.<br>_f(${a}) = ${y}<br>p = ${y} − ${2 * a} × ${a} = −${y}`
      );
    },
    () => {
      const z: any = TM(),
        q: any = pr();
      return Q(
        `_f(${nf(z.a)}) = ${nf(z.y)} et _f′(${nf(z.a)}) = ${nf(z.m)}. ${q} écrit que la tangente a pour équation _y = ${ax(z.m)}${sg(z.y || 5)}. ${z.y ? '' : 'On suppose ici _f(' + nf(z.a) + ') = 5. '}Que faut-il répondre ?`
          .replace(/_f\((−?\d+)\) = 0 et/, '_f($1) = 5 et')
          .replace(/On suppose.*?5\. /, ''),
        "C'est faux : l'ordonnée à l'origine n'est pas l'ordonnée du point de contact.",
        ["C'est juste.", "C'est faux : le coefficient directeur est l'image du point."],
        "L'ordonnée à l'origine se calcule avec les coordonnées du point de contact."
      );
    },
    () => {
      const a: any = R(2, 6),
        b: any = 2 * a,
        c: any = R(1, 9),
        y: any = -a * a + b * a + c;
      return MM(
        `Soit _f(_x) = −${X2} + ${b}_x + ${c}. Au point d'abscisse ${a}, la tangente est horizontale. Écrire son équation.`,
        (f?: any) => row(`_f′(${a}) = ${f(0)}`, `_y = ${f(y)}`),
        `_f′(_x) = −2_x + ${b} et _f′(${a}) = 0.<br>_f(${a}) = −${a * a} + ${b * a} + ${c} = ${y}`
      );
    }
  ]);
  NN('l_eqtan', {
    p: () => {
      const z: any = TG();
      return [
        `Soit _f(_x) = ${z.f}. Écrire l'équation de la tangente au point d'abscisse ${nf(z.a)}.`,
        [
          s(`_f([[${nf(z.a)}]]) = §`, "Quelle est l'ordonnée du point de contact ?", z.y, `Remplacer _x par ${nf(z.a)} dans _f(_x).`),
          s(`_f′(_x) = ${z.d}, donc _f′([[${nf(z.a)}]]) = §`, 'Quel est le coefficient directeur ?', z.m, `Remplacer _x par ${nf(z.a)} dans _f′(_x).`),
          s(`p = [[${nf(z.y)}]] − [[${P(z.m)}]] × ${P(z.a)} = §`, "Quelle est l'ordonnée à l'origine ?", z.p, "Faire d'abord la multiplication."),
          s(
            "L'équation est _y = §",
            "Quelle est l'équation réduite ?",
            [ax(z.m, z.p) || '0', ax(z.p || 7, z.m)].filter((t?: any, i?: any, A?: any) => A.indexOf(t) === i),
            'Le coefficient directeur multiplie _x.'
          )
        ]
      ];
    },
    v: ['La tangente est une droite.', 'La tangente passe par le point de contact.', 'Le coefficient directeur de la tangente est un nombre dérivé.'],
    f: [
      ["L'ordonnée à l'origine de la tangente est toujours _f(a).", 'Elle se calcule avec p = _f(a) − _f′(a) × a.'],
      ['Une tangente horizontale a pour équation _x = 3.', 'Son équation est de la forme _y = nombre.'],
      ['Une courbe a la même tangente en tous ses points.', 'La tangente change selon le point.']
    ],
    r: [
      ['m', 'nombre dérivé'],
      ['p', "ordonnée à l'origine"],
      ['_y = 4', 'tangente horizontale'],
      ['_y = 2_x + 1', 'tangente de pente 2']
    ],
    o: ['Calculer _f(a)', 'Calculer _f′(a)', "Calculer l'ordonnée à l'origine", "Écrire l'équation"]
  });
  D_('l_eqtan', {
    l: 'La tangente au point A(1 ; 1) a pour équation _y = 2_x − 1.',
    d: [
      "La *tangente* à la courbe de _f au point A d'abscisse a est la droite qui passe par A et dont le coefficient directeur est {{le nombre dérivé _f′(a)}}.",
      "L'*équation réduite* d'une droite non verticale est {{_y = m_x + p}} : m est le coefficient directeur et p l'ordonnée à l'origine."
    ],
    r: [
      "Pour la tangente au point d'abscisse a : m = {{_f′(a)}}.",
      "L'ordonnée à l'origine se calcule avec {{le point de contact}} : p = _f(a) − _f′(a) × a.",
      'On peut aussi écrire : _y = _f′(a)(_x − a) + _f(a).',
      'Si _f′(a) = 0, la tangente est {{horizontale}} : _y = _f(a).'
    ],
    m: ["Calculer _f(a), l'ordonnée du point de contact.", 'Calculer _f′(a), le coefficient directeur.', "Calculer p, puis écrire l'équation."],
    ex: [
      "Soit _f(_x) = _x^{2} + 3. Écrire l'équation de la tangente au point d'abscisse 2.",
      '_f(2) = 4 + 3 = 7',
      '_f′(_x) = 2_x, donc _f′(2) = 4',
      'p = 7 − 4 × 2 = −1',
      '_y = 4_x − 1'
    ]
  });
  ex('x_tremplin', 'Prolonger un tremplin', '🛹', ['premiere'], () => {
    const a: any = R(2, 4),
      k: any = pick([0.5, 1]),
      y: any = k * a * a,
      m: any = 2 * k * a,
      d: any = R(1, 3);
    return {
      intro: cz(
        `Le profil d'un tremplin est la courbe de _f(_x) = ${k === 1 ? '' : '0,5'}_x^{2}, en mètres. Au point A d'abscisse ${a}, on fixe une planche droite qui prolonge le tremplin. La planche suit la tangente à la courbe.`
      ),
      parts: [
        H(
          Nq('Quelle est la hauteur du point A ?', y, `_f(${a}) = ${k === 1 ? '' : '0,5 × '}${a}^{2} = ${nf(y)} m`, { unit: 'm' }),
          "Remplacer x par l'abscisse de A."
        ),
        H(
          Qq(
            'Quelle est la dérivée de _f ?',
            `_f′(_x) = ${k === 1 ? '2' : ''}_x`,
            [`_f′(_x) = ${k === 1 ? '' : '0,5'}_x`, `_f′(_x) = ${k === 1 ? '2_x^{2}' : '2_x'}`],
            'La dérivée de _x^{2} est 2_x.'
          ),
          'Un nombre qui multiplie reste en facteur.'
        ),
        H(Nq('Quel est le coefficient directeur de la planche ?', m, `_f′(${a}) = ${nf(m)}`), "C'est le nombre dérivé au point A."),
        H(
          Mq(
            "Écrire l'équation réduite de la droite qui porte la planche.",
            (f?: any) => row(`_y = ${f(m)}_x − ${f(m * a - y)}`),
            `p = ${nf(y)} − ${nf(m)} × ${a} = ${nf(y - m * a)}`
          ),
          "Calculer l'ordonnée à l'origine avec le point A."
        ),
        H(
          Nq(
            `La planche s'arrête ${d} m plus loin, à l'horizontale. À quelle hauteur est son extrémité ?`,
            y + m * d,
            `${nf(m)} × ${a + d} − ${nf(m * a - y)} = ${nf(y + m * d)} m`,
            { unit: 'm' }
          ),
          "Remplacer x dans l'équation de la planche."
        )
      ]
    };
  });
  PB.l_eqtan = 'x_tremplin';
  EX.x_tremplin.dif = 2;
})();
