/* Contenu migré depuis Maths en série (src/col4.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { Nq, Qq, Vq, Mq, s_, NN } from './lyc0';
import { cz } from './texte';
import { rnd, pick, R, nf } from './content';
import { repere, tab, row } from './figures';
import { NF_ } from './nouveau';
import { pr } from './brevet';
import { D_ } from './cours';
import { ex, H, EX } from './exos';
import { PB } from './problemes';
/* ===== V11 : relier deux grandeurs (5e et 4e), sans la notation des fonctions ===== */
(() => {
  const N: any = Nq,
    Q: any = Qq,
    W: any = Vq,
    MM: any = Mq,
    s: any = s_,
    v_: any = (t?: any) => cz('_' + t),
    z2: any = (v?: any) => rnd(v, 2);
  const SIT: any = () => {
    const z: any = pick([
      ["Le prix _P d'un trajet en taxi, en euros, dépend de la distance _d, en km.", 'P', 'd', R(3, 6), R(2, 3), '€', 'prix (€)', 'distance (km)'],
      ["Le prix _P de la location d'un vélo, en euros, dépend de la durée _t, en heures.", 'P', 't', R(4, 9), R(2, 4), '€', 'prix (€)', 'durée (h)'],
      ["Le volume d'eau _V dans une cuve, en litres, dépend de la durée _t, en minutes.", 'V', 't', R(5, 12), R(2, 5), 'L', 'volume (L)', 'durée (min)'],
      ["La hauteur _H d'une plante, en centimètres, dépend de la durée _t, en semaines.", 'H', 't', R(4, 12), R(2, 4), 'cm', 'hauteur (cm)', 'durée (semaines)']
    ]);
    return { i: z[0], P: z[1], d: z[2], b: z[3], a: z[4], u: z[5], yn: z[6], xn: z[7] };
  };
  const fo: any = (z?: any) => `_${z.P} = ${z.b} + ${z.a} × _${z.d}`,
    gra: any = (z?: any, o: any = {}) => {
      const m: any = z.b + 5 * z.a,
        sy: any = m > 20 ? 5 : 2;
      return repere({
        x0: 0,
        x1: 6,
        y0: 0,
        y1: Math.ceil((m + 1) / sy) * sy,
        sy,
        u: 27,
        xn: z.xn,
        yn: z.yn,
        mr: 70,
        lines: [
          {
            p: [
              [0, z.b],
              [5, m]
            ]
          }
        ],
        ...o
      }).html;
    };
  const LG: any = () => {
    const sy: any = 2,
      a: any = 2,
      b: any = 2 * R(1, 3);
    return { ...SIT(), a, b };
  };
  NF_('c_depend', '1111222333', [
    () => {
      const z: any = SIT(),
        k: any = R(2, 9);
      return N(
        `${z.i} On a la formule ${fo(z)}. Calculer _${z.P} pour _${z.d} = ${k}.`,
        z.b + z.a * k,
        `_${z.P} = ${z.b} + ${z.a} × ${k} = ${z.b} + ${z.a * k} = ${z.b + z.a * k}`,
        { unit: z.u }
      );
    },
    () => {
      const z: any = SIT(),
        X: any = [1, 2, 4, 5],
        i: any = R(0, 3);
      return N(
        `${z.i} Lire dans le tableau la valeur de _${z.P} pour _${z.d} = ${X[i]}.${tab([
          [v_(z.d), ...X],
          [v_(z.P), ...X.map((k?: any) => z.b + z.a * k)]
        ])}`,
        z.b + z.a * X[i],
        `Sous ${X[i]}, on lit ${z.b + z.a * X[i]}.`,
        { unit: z.u }
      );
    },
    () => {
      const z: any = LG(),
        k: any = R(1, 5);
      return N(
        `${z.i} Lire sur le graphique la valeur de _${z.P} pour _${z.d} = ${k}.`,
        z.b + z.a * k,
        `On part de ${k} sur l'axe horizontal, on monte jusqu'à la droite, puis on lit ${z.b + z.a * k} sur l'axe vertical.`,
        { unit: z.u, fig: gra(z) }
      );
    },
    () => {
      const t: any = pick([
        ["On note _c la longueur du côté d'un carré. Quelle expression donne son périmètre ?", '4 × _c', ['_c + 4', '_c × _c']],
        ["On note _c la longueur du côté d'un carré. Quelle expression donne son aire ?", '_c × _c', ['2 × _c', '4 × _c']],
        ['Un cahier coûte 3 €. On achète _n cahiers. Quelle expression donne le prix, en euros ?', '3 × _n', ['3 + _n', '_n × _n']],
        ['Une personne a _a ans. Quelle expression donne son âge dans 5 ans ?', '_a + 5', ['5 × _a', '_a − 5']],
        ["On note _c la longueur du côté d'un triangle équilatéral. Quelle expression donne son périmètre ?", '3 × _c', ['_c + 3', '_c × _c × _c']],
        ['On paie _s euros avec un billet de 20 €. Quelle expression donne la monnaie rendue, en euros ?', '20 − _s', ['20 + _s', '20 × _s']],
        ['Un garage contient _n vélos. Quelle expression donne le nombre de roues ?', '2 × _n', ['2 + _n', '_n × _n']],
        ['On partage _p bonbons entre 4 personnes. Quelle expression donne la part de chaque personne ?', '{_p|4}', ['4 × _p', '_p − 4']]
      ]);
      return Q(t[0], t[1], t[2], 'Essayer avec un nombre simple, par exemple 8.');
    },
    () => {
      const z: any = SIT(),
        X: any = [0, 2, 3, 5];
      return MM(
        `Compléter le tableau de valeurs avec la formule ${fo(z)}.`,
        (f?: any) =>
          tab([
            [v_(z.d), ...X],
            [v_(z.P), ...X.map((k?: any, i?: any) => (i === 1 ? z.b + 2 * z.a : f(z.b + z.a * k, { w: 3 })))]
          ]),
        `Pour ${v_(z.d)} = 3 : ${z.b} + ${z.a} × 3 = ${z.b + 3 * z.a}`
      );
    },
    () => {
      const z: any = LG(),
        k: any = R(1, 5);
      return N(
        `${z.i} D'après le graphique, pour quelle valeur de _${z.d} a-t-on _${z.P} = ${z.b + z.a * k} ?`,
        k,
        `On part de ${z.b + z.a * k} sur l'axe vertical, on rejoint la droite, puis on lit ${k} sur l'axe horizontal.`,
        { fig: gra(z) }
      );
    },
    () => {
      const z: any = SIT();
      return Q(
        `${z.i}${tab([
          [v_(z.d), 0, 1, 2, 3],
          [v_(z.P), ...[0, 1, 2, 3].map((k?: any) => z.b + z.a * k)]
        ])}Quelle formule lui correspond ?`,
        fo(z),
        [`_${z.P} = ${z.a} + ${z.b} × _${z.d}`, `_${z.P} = ${z.a} × _${z.d}`].filter((t?: any) => t !== fo(z)),
        `Pour 0, on lit ${z.b}. Ensuite, on ajoute ${z.a} à chaque fois.`
      );
    },
    () => {
      const h: any = pick([18, 20, 24, 30]),
        v: any = pick([2, 3]),
        t: any = R(2, 5);
      return MM(
        `Une bougie de ${h} cm perd ${v} cm par heure. On note _t la durée, en heures, et _H la hauteur, en centimètres. Compléter.`,
        (f?: any) => row(`${v_('H')} = ${f(h)} − ${f(v)} × ${v_('t')}`, `hauteur après ${t} h : ${f(h - v * t)} cm`),
        `${h} − ${v} × ${t} = ${h - v * t}`
      );
    },
    () => {
      const z: any = SIT(),
        k: any = R(6, 15);
      return N(
        `${z.i} On a la formule ${fo(z)}. Pour quelle valeur de _${z.d} obtient-on _${z.P} = ${z.b + z.a * k} ?`,
        k,
        `${z.b + z.a * k} − ${z.b} = ${z.a * k}<br>{${z.a * k}|${z.a}} = ${k}`
      );
    },
    () => {
      const z: any = SIT(),
        p: any = pr(),
        k: any = R(2, 5);
      return Q(
        `Avec la formule ${fo(z)}, ${p} calcule pour _${z.d} = ${k} : ${z.b + z.a} × ${k} = ${(z.b + z.a) * k}. Quelle est l'erreur ?`,
        `Il faut d'abord multiplier ${z.a} par ${k}.`,
        [`Il faut multiplier ${z.b} par ${k}.`, "Il n'y a pas d'erreur."],
        `La multiplication est prioritaire : ${z.b} + ${z.a * k} = ${z.b + z.a * k}`
      );
    }
  ]);
  NN('c_depend', {
    p: () => {
      const b: any = R(3, 9),
        a: any = R(2, 5),
        k: any = R(3, 8);
      return [
        `Un manège demande ${b} € à l'entrée, puis ${a} € par tour. Exprimer le prix _P en fonction du nombre de tours _n, puis calculer _P pour ${k} tours.`,
        [
          s(`Prix fixe : § €`, 'Quelle somme paie-t-on une seule fois ?', b, "Le prix de l'entrée"),
          s(`Prix des tours : § × _n`, 'Par quel nombre faut-il multiplier _n ?', a, "Le prix d'un tour"),
          s(`_P = [[${b}]] § [[${a}]] × _n`, 'Quelle opération relie les deux parties ?', ['+', '−'], "On paie l'entrée et les tours."),
          s(`Pour ${k} tours : [[${b}]] + [[${a}]] × [[${k}]] = §`, 'Combien paie-t-on ?', b + a * k, 'La multiplication est prioritaire.')
        ]
      ];
    },
    v: [
      "Une formule permet de calculer une grandeur à partir d'une autre.",
      "Le périmètre d'un carré est donné par 4 × _c.",
      'Sur un graphique, chaque point donne deux valeurs.'
    ],
    f: [
      ['Le prix 5 + 2 × _n est proportionnel à _n.', 'Il y a un montant fixe de 5 €.'],
      [
        "Sur un graphique, on lit d'abord la valeur sur l'axe vertical pour calculer un prix à partir d'une durée.",
        "On part de la durée, sur l'axe horizontal."
      ],
      ['Un tableau de valeurs donne toutes les valeurs possibles.', 'Il donne seulement quelques valeurs.']
    ],
    r: [
      ['formule', '_P = 5 + 2 × _n'],
      ['tableau de valeurs', 'deux lignes de nombres'],
      ['graphique', 'points dans un repère'],
      ['montant fixe', 'valeur pour _n = 0']
    ],
    o: ['Repérer les deux grandeurs', 'Écrire la formule', 'Calculer un tableau de valeurs', 'Placer les points sur le graphique']
  });
  D_('c_depend', {
    l: 'Une même situation : une formule, un tableau de valeurs, un graphique.',
    d: [
      "Exprimer une grandeur *en fonction* d'une autre, c'est dire comment {{la calculer à partir}} de cette autre grandeur.",
      'Une *formule* est une égalité qui permet de {{calculer une grandeur}}.',
      'Un *tableau de valeurs* donne plusieurs valeurs {{des deux grandeurs}}.'
    ],
    r: [
      'Pour utiliser une formule, on {{remplace la lettre}} par le nombre donné.',
      "Sur un graphique, on lit la première grandeur sur {{l'axe horizontal}} et la seconde sur {{l'axe vertical}}.",
      "Si les points du graphique sont alignés avec l'origine, les deux grandeurs sont {{proportionnelles}}."
    ],
    m: [
      'Choisir une lettre pour chaque grandeur.',
      'Chercher la partie fixe et la partie qui change.',
      'Écrire la formule, puis la tester avec un nombre simple.'
    ],
    ex: [
      'Un parking coûte 2 €, puis 3 € par heure. Donner le prix _P en fonction de la durée _t, puis calculer _P pour 4 heures.',
      '_P = 2 + 3 × _t',
      'Pour _t = 4 : _P = 2 + 3 × 4 = 14',
      'On paie 14 € pour 4 heures.'
    ]
  });
  ex('x_cuve5', 'Remplir une citerne', '🚰', ['cinquieme', 'quatrieme'], () => {
    const b: any = R(2, 6) * 50,
      a: any = pick([20, 25, 40, 50]),
      n: any = R(8, 15),
      T: any = b + a * n,
      k: any = R(3, 6);
    return {
      intro: cz(
        `Une citerne contient déjà ${b} L d'eau. On ouvre un robinet qui verse ${a} L par minute. On note _t la durée, en minutes, et _V le volume d'eau, en litres.`
      ),
      parts: [
        H(
          MM(
            'Compléter le tableau de valeurs.',
            (f?: any) =>
              tab([
                [v_('t'), 0, 1, 2, k],
                [v_('V'), f(b, { w: 4 }), f(b + a, { w: 4 }), f(b + 2 * a, { w: 4 }), f(b + k * a, { w: 4 })]
              ]),
            `Pour ${v_('t')} = ${k} : ${b} + ${a} × ${k} = ${nf(b + k * a)}`
          ),
          `On ajoute ${a} L à chaque minute.`
        ),
        H(
          Q(
            'Quelle formule donne le volume en fonction de la durée ?',
            `_V = ${b} + ${a} × _t`,
            [`_V = ${a} + ${b} × _t`, `_V = ${b + a} × _t`],
            'Le volume de départ est fixe. Le volume versé dépend de la durée.'
          ),
          'Tester chaque formule avec une valeur du tableau.'
        ),
        H(
          Q(
            'Le volume est-il proportionnel à la durée ?',
            "Non, car la citerne n'est pas vide au départ.",
            ['Oui, car le robinet coule régulièrement.', 'Oui, car le volume augmente.'],
            `Pour une durée de 0 minute, le volume est ${b} L.`
          ),
          'Regarder le volume pour une durée de 0 minute.'
        ),
        H(
          N(
            `La citerne est pleine quand elle contient ${nf(T)} L. Combien de minutes faut-il pour la remplir ?`,
            n,
            `${nf(T)} − ${b} = ${nf(a * n)}<br>{${nf(a * n)}|${a}} = ${n}`,
            { unit: 'min' }
          ),
          "Calculer d'abord le volume à verser."
        )
      ]
    };
  });
  EX.x_cuve5.dif = 2;
  PB.c_depend = 'x_cuve5';
})();
