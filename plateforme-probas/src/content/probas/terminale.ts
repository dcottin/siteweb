/* Contenu migré depuis Maths en série (src/probasT.js) par scripts/migrer-sources.mjs. Textes pédagogiques inchangés. */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { R, nf, rnd, X, N, C, D, H, ACT_, SIT, EXO, AN, br, FR, SEQ, pick } from '../runtime';
import { v4, an_, eg, barS, croise, arbP, serie, pbSq, oN } from './outils';
/* =================== TERMINALE · Probabilités : l'application météo =================== */

export function chargerTerminale(): void {
  const E_ = barS('E'),
    NB = barS('N'),
    fq = (f?: any, a?: any, b?: any) => `{${f(a)}|${f(b)}}`;
  const tabM = (a: any = [54, 6, 60], b: any = [28, 112, 140], c: any = [82, 118, 200]) =>
    croise(
      ['N', '¬N', 'Total'],
      [
        ['E', ...a],
        ['¬E', ...b],
        ['Total', ...c]
      ]
    );
  const arbM = (o: any = {}) =>
    arbP(['E', E_], o.p1 || ['0,3', '0,7'], ['N', NB, 'N', NB], o.p2 || ['0,9', '0,1', '0,2', '0,8'], {
      g: o.g,
      fin: o.fin,
      t: 'Arbre pondéré : E puis N'
    });
  const arbAB = (p?: any, q?: any, r?: any, o: any = {}) =>
    arbP(['A', barS('A')], [nf(p), nf(rnd(1 - p, 4))], ['B', barS('B'), 'B', barS('B')], [nf(q), nf(rnd(1 - q, 4)), nf(r), nf(rnd(1 - r, 4))], o);
  const arr = (v?: any) => (eg(v) === '≈' ? ' (au centième)' : '');
  const lot = () => {
    const p = pick([0.2, 0.3, 0.4, 0.6, 0.7]),
      q = pick([0.1, 0.5, 0.6, 0.8, 0.9]);
    let r;
    do {
      r = pick([0.1, 0.2, 0.3, 0.4, 0.5]);
    } while (r === q);
    return { p, q, r, a: v4(p * q), b: v4((1 - p) * r), t: v4(p * q + (1 - p) * r) };
  };
  /* situations à deux étapes : A puis B */
  const SITU: any[] = [
    [
      'Une piscine interroge ses visiteurs.',
      'le visiteur a un abonnement',
      'le visiteur vient le week-end',
      (p?: any, q?: any, r?: any) =>
        `${p} % des visiteurs ont un abonnement. Parmi eux, ${q} % viennent le week-end. Parmi les autres visiteurs, ${r} % viennent le week-end.`,
      'un visiteur'
    ],
    [
      'Un lycée étudie le petit déjeuner de ses élèves.',
      "l'élève est interne",
      "l'élève prend un petit déjeuner",
      (p?: any, q?: any, r?: any) =>
        `${p} % des élèves sont internes. Parmi eux, ${q} % prennent un petit déjeuner. Parmi les autres élèves, ${r} % prennent un petit déjeuner.`,
      'un élève'
    ],
    [
      'Une plateforme de jeux étudie ses joueurs.',
      'le joueur a moins de 20 ans',
      'le joueur se connecte tous les jours',
      (p?: any, q?: any, r?: any) =>
        `${p} % des joueurs ont moins de 20 ans. Parmi eux, ${q} % se connectent tous les jours. Parmi les autres joueurs, ${r} % se connectent tous les jours.`,
      'un joueur'
    ],
    [
      'Une ville étudie les trajets de ses habitants.',
      "l'habitant possède un vélo",
      "l'habitant utilise les pistes cyclables",
      (p?: any, q?: any, r?: any) =>
        `${p} % des habitants possèdent un vélo. Parmi eux, ${q} % utilisent les pistes cyclables. Parmi les autres habitants, ${r} % utilisent les pistes cyclables, par exemple en trottinette.`,
      'un habitant'
    ]
  ];
  const P100 = (v?: any) => nf(rnd(v * 100, 2));

  /* ----- rappels ----- */
  const rappelsT: any[] = [
    {
      t: "Calculer avec l'événement contraire",
      an: 'q_contraire',
      b: () => {
        const p = R(12, 88) / 100;
        return [
          D('rap', 'Rappel · Événement contraire', [
            "L'événement contraire de A se note ¬A. Il se produit quand A ne se produit pas.",
            'P(¬A) = 1 − P(A)'
          ]),
          X(
            `On sait que P(A) = ${nf(p)}. Calculer P(¬A).`,
            (f?: any) => [`P(¬A) = 1 − ${f(p)} = ${f(rnd(1 - p, 2))}`],
            `1 − ${nf(p)} = ${nf(1 - p)}`,
            ['La somme de P(A) et de P(¬A) est égale à 1.']
          )
        ];
      }
    },
    {
      t: 'Reconnaître une intersection',
      an: 'r_venn',
      b: () => {
        const t = pick([50, 100, 200]),
          u = t / 50,
          ab = R(4, 9) * u,
          a = ab + R(5, 11) * u,
          b = ab + R(6, 12) * u;
        return [
          D('rap', 'Rappel · Intersection', [
            "A ∩ B est l'événement « A et B se produisent en même temps ».",
            'Dans un tableau croisé, il correspond à la case placée au croisement de A et de B.'
          ]),
          X(
            `On choisit une personne au hasard. Calculer P(A ∩ B).${croise(
              ['B', '¬B', 'Total'],
              [
                ['A', ab, a - ab, a],
                ['¬A', b - ab, t - a - b + ab, t - a],
                ['Total', b, t - b, t]
              ]
            )}`,
            (f?: any) => [`P(A ∩ B) = ${fq(f, ab, t)} = ${f(v4(ab / t))}`],
            `{${ab}|${t}} = ${nf(ab / t)}`,
            ['On choisit parmi toutes les personnes : chercher le total général.']
          )
        ];
      }
    },
    {
      t: 'Calculer une probabilité conditionnelle',
      an: 'r_groupe',
      b: () => {
        const [k, a, l, d] = pick([
          [30, 40, 15, 60],
          [12, 50, 45, 50],
          [45, 60, 10, 40],
          [18, 30, 14, 70]
        ]);
        return [
          D('rap', 'Rappel · Probabilité conditionnelle', [
            "P[A](B) se lit « P de B sachant A ». C'est la probabilité de B à l'intérieur du groupe A.",
            "Avec un tableau croisé, on divise l'effectif de A ∩ B par l'effectif de A.",
            'P[A](B) = {P(A ∩ B)|P(A)}'
          ]),
          X(
            `On choisit une personne au hasard. Calculer P[A](B).${croise(
              ['B', '¬B', 'Total'],
              [
                ['A', k, a - k, a],
                ['¬A', l, d - l, d],
                ['Total', k + l, a + d - k - l, a + d]
              ]
            )}`,
            (f?: any) => [`P[A](B) = ${fq(f, k, a)} = ${f(v4(k / a))}`],
            `On étudie la ligne A : {${k}|${a}} = ${nf(k / a)}`,
            ['Garder seulement la ligne A du tableau.']
          )
        ];
      }
    },
    {
      t: 'Multiplier deux nombres décimaux',
      an: 't_prod',
      b: () => {
        const a = R(2, 9) / 10,
          b = pick([0.2, 0.3, 0.4, 0.6, 0.7]);
        return [
          D('rap', 'Rappel · Produit de deux nombres décimaux', [
            'On multiplie les nombres sans tenir compte des virgules. On compte ensuite les chiffres après les virgules.',
            '0,3 × 0,4 : 3 × 4 = 12, et il y a deux chiffres après les virgules, donc 0,3 × 0,4 = 0,12.'
          ]),
          X(
            `Calculer ${nf(a)} × ${nf(b)}.`,
            (f?: any) => [`${nf(a * 10)} × ${nf(b * 10)} = ${f(rnd(a * b * 100))}`, `${nf(a)} × ${nf(b)} = ${f(v4(a * b))}`],
            br(`${nf(a * 10)} × ${nf(b * 10)} = ${nf(a * b * 100)}`, `Deux chiffres après la virgule : ${nf(a * b)}`),
            ['Le résultat est plus petit que chacun des deux nombres.']
          )
        ];
      }
    },
    {
      t: "Passer d'un pourcentage à un nombre décimal",
      an: 'b_ecritures',
      b: () => {
        const v = R(12, 95),
          w = R(2, 9);
        return [
          D('rap', 'Rappel · Pourcentage et nombre décimal', [
            'Pour écrire un pourcentage sous forme décimale, on divise par 100.',
            '35 % = {35|100} = 0,35'
          ]),
          X(
            'Écrire ces pourcentages sous forme décimale.',
            (f?: any) => [`${v} % = ${f(v / 100)}`, `${w} % = ${f(w / 100)}`],
            br(`{${v}|100} = ${nf(v / 100)}`, `{${w}|100} = ${nf(w / 100)}`),
            ['Diviser par 100 déplace la virgule de deux rangs vers la gauche.']
          )
        ];
      }
    }
  ];
  const T4 = () => {
    const [k, a, l, d] = pick([
      [30, 40, 15, 60],
      [12, 50, 45, 50],
      [45, 60, 10, 40],
      [18, 30, 14, 70],
      [56, 80, 24, 120],
      [9, 20, 24, 80],
      [63, 90, 11, 110],
      [24, 40, 80, 160],
      [35, 50, 60, 150],
      [6, 25, 45, 75],
      [42, 60, 28, 140],
      [27, 30, 14, 20]
    ]);
    return {
      k,
      a,
      l,
      d,
      h: croise(
        ['B', '¬B', 'Total'],
        [
          ['A', k, a - k, a],
          ['¬A', l, d - l, d],
          ['Total', k + l, a + d - k - l, a + d]
        ]
      )
    };
  };
  const controleT: any[] = [
    [
      () => {
        const p = R(8, 92) / 100;
        return N(`On sait que P(A) = ${nf(p)}. Calculer P(¬A).`, rnd(1 - p, 2), `1 − ${nf(p)} = ${nf(1 - p)}`);
      },
      () => {
        const p = R(8, 92) / 100;
        return N(
          `La probabilité qu'un train arrive à l'heure est ${nf(p)}. Quelle est la probabilité qu'il n'arrive pas à l'heure ?`,
          rnd(1 - p, 2),
          `1 − ${nf(p)} = ${nf(1 - p)}`
        );
      },
      () => {
        const c = pick([
          ['au moins un joueur est absent', "Aucun joueur n'est absent", ['Un seul joueur est absent', 'Tous les joueurs sont absents']],
          ['le colis arrive avant mardi', 'Le colis arrive mardi ou après mardi', ['Le colis arrive exactement mardi', "Le colis n'arrive jamais"]]
        ]);
        return C(
          `Quel est l'événement contraire de « ${c[0]} » ?`,
          c[1],
          c[2],
          "L'événement contraire se produit dans tous les cas où le premier événement ne se produit pas."
        );
      }
    ],
    [
      () => {
        const z = T4();
        return N(
          `On choisit une personne au hasard. Calculer P(A ∩ B).${z.h}`,
          v4(z.k / (z.a + z.d)),
          `{${z.k}|${z.a + z.d}} = ${nf(z.k / (z.a + z.d))}`
        );
      },
      () => {
        const z = T4();
        return N(
          `On choisit une personne au hasard. Calculer P(¬A ∩ B).${z.h}`,
          v4(z.l / (z.a + z.d)),
          `{${z.l}|${z.a + z.d}} = ${nf(z.l / (z.a + z.d))}`
        );
      },
      () => {
        const z = T4();
        return N(
          `On choisit une personne au hasard. Calculer P(B).${z.h}`,
          v4((z.k + z.l) / (z.a + z.d)),
          `{${z.k + z.l}|${z.a + z.d}} = ${nf((z.k + z.l) / (z.a + z.d))}`
        );
      }
    ],
    [
      () => {
        const z = T4();
        return N(`On choisit une personne au hasard. Calculer P[A](B).${z.h}`, v4(z.k / z.a), `Dans la ligne A : {${z.k}|${z.a}} = ${nf(z.k / z.a)}`);
      },
      () => {
        const z = T4();
        return N(
          `On choisit une personne au hasard. Calculer P[¬A](B).${z.h}`,
          v4(z.l / z.d),
          `Dans la ligne ¬A : {${z.l}|${z.d}} = ${nf(z.l / z.d)}`
        );
      },
      () => {
        const a = pick([0.2, 0.4, 0.5]),
          q = pick([0.3, 0.6, 0.7, 0.9]);
        return N(`On sait que P(A) = ${nf(a)} et P(A ∩ B) = ${nf(v4(a * q))}. Calculer P[A](B).`, q, `{${nf(a * q)}|${nf(a)}} = ${nf(q)}`);
      }
    ],
    [
      () => {
        const a = R(2, 9) / 10,
          b = R(2, 9) / 10;
        return N(
          `Calculer ${nf(a)} × ${nf(b)}.`,
          v4(a * b),
          `${nf(a * 10)} × ${nf(b * 10)} = ${nf(a * b * 100)}, donc ${nf(a)} × ${nf(b)} = ${nf(a * b)}`
        );
      },
      () => {
        const a = pick([0.25, 0.15, 0.35, 0.05]),
          b = pick([0.2, 0.4, 0.6]);
        return N(
          `Calculer ${nf(a)} × ${nf(b)}.`,
          v4(a * b),
          `${nf(a * 100)} × ${nf(b * 10)} = ${nf(a * b * 1000)}, donc ${nf(a)} × ${nf(b)} = ${nf(a * b)}`
        );
      },
      () => {
        const a = pick([0.2, 0.3, 0.4]),
          b = pick([0.5, 0.6]),
          c = pick([0.1, 0.2]);
        return X(
          'Calculer en deux étapes.',
          (f?: any) => [`${nf(a)} × ${nf(b)} = ${f(v4(a * b))}`, `${nf(a)} × ${nf(b)} + ${nf(c)} = ${f(v4(a * b + c))}`],
          br(`${nf(a)} × ${nf(b)} = ${nf(a * b)}`, `${nf(a * b)} + ${nf(c)} = ${nf(a * b + c)}`)
        );
      }
    ],
    [
      () => {
        const v = R(11, 97);
        return N(`Écrire ${v} % sous forme décimale.`, v / 100, `{${v}|100} = ${nf(v / 100)}`);
      },
      () => {
        const v = R(1, 9);
        return N(`Écrire ${v} % sous forme décimale.`, v / 100, `{${v}|100} = ${nf(v / 100)}`);
      },
      () => {
        const v = R(5, 97) / 100;
        return N(`Écrire ${nf(v)} en pourcentage.`, rnd(v * 100, 2), `${nf(v)} × 100 = ${nf(v * 100)}`, [], { unit: '%' });
      }
    ]
  ];

  /* ----- 1. Arbres pondérés ----- */
  const t1 = () => {
    const B: any[] = [];
    B.push(
      H("1. Du tableau croisé à l'arbre"),
      SIT(
        "Une application météo annonce chaque soir s'il va pleuvoir le lendemain. Pendant 200 jours, on compare l'annonce avec le temps réel. Il a plu 60 jours. Parmi ces 60 jours, la pluie était annoncée 54 fois. Parmi les 140 jours sans pluie, la pluie était pourtant annoncée 28 fois.",
        { t: "Peut-on faire confiance à l'application ?" }
      ),
      X(
        "On note E : « il pleut » et N : « l'application annonce de la pluie ». Compléter le tableau croisé.",
        (f?: any) => [tabM([f(54), f(6), 60], [f(28), f(112), 140], [f(82), f(118), 200])],
        br('Ligne E : 54 et 60 − 54 = 6', 'Ligne ¬E : 28 et 140 − 28 = 112', 'Totaux : 54 + 28 = 82 et 6 + 112 = 118'),
        ["Placer d'abord les nombres 54 et 28 donnés dans l'énoncé."]
      ),
      X(
        'On choisit un jour au hasard. Calculer ces probabilités.',
        (f?: any) => [`P(E) = {60|200} = ${f(0.3)}`, `P[E](N) = {${f(54)}|60} = ${f(0.9)}`, `P[¬E](N) = {${f(28)}|140} = ${f(0.2)}`],
        br('{60|200} = 0,3', 'Parmi les 60 jours de pluie : {54|60} = 0,9', 'Parmi les 140 jours sans pluie : {28|140} = 0,2'),
        ['P[E](N) : garder seulement la ligne E.', 'P[¬E](N) : garder seulement la ligne ¬E.']
      ),
      ACT_(
        'Une nouvelle représentation',
        "On range ces probabilités dans un schéma qui se lit de gauche à droite. On regarde d'abord s'il pleut (E ou ¬E), puis ce que l'application a annoncé (N ou ¬N)."
      ),
      X(
        'Trouver les trois probabilités manquantes.',
        (f?: any) => [`P(¬E) = 1 − 0,3 = ${f(0.7)}`, `P[E](¬N) = 1 − ${f(0.9)} = ${f(0.1)}`, `P[¬E](¬N) = 1 − ${f(0.2)} = ${f(0.8)}`],
        br('1 − 0,3 = 0,7', '1 − 0,9 = 0,1', '1 − 0,2 = 0,8'),
        ['Deux traits qui partent du même point correspondent à deux événements contraires.'],
        { fig: arbM({ p1: ['0,3', '?'], p2: ['0,9', '?', '0,2', '?'] }) }
      ),
      AN('t_construire'),
      D(
        'def',
        'Arbre pondéré',
        [
          "Un *arbre pondéré* est un schéma qui représente les étapes d'une expérience et {{leurs probabilités}}.",
          "Un *nœud* est un point d'où partent {{plusieurs branches}}.",
          'Une *branche* relie deux événements. Elle porte {{une probabilité}}.',
          'Les branches de la deuxième étape portent des {{probabilités conditionnelles}}.'
        ],
        { f: () => arbM(), lg: 'La branche qui va de E à N porte P[E](N) = 0,9.' }
      ),
      D('prop', 'Somme des branches', ["La somme des probabilités des branches qui partent d'un même nœud est {{égale à 1}}."], {
        lg: '0,3 + 0,7 = 1 ; 0,9 + 0,1 = 1 ; 0,2 + 0,8 = 1'
      })
    );
    {
      const s = pick(SITU),
        z = lot();
      B.push(
        EXO(
          "Construire un arbre à partir d'un texte",
          `${s[0]} ${s[3](P100(z.p), P100(z.q), P100(z.r))}<br>On choisit ${s[4]} au hasard. A : « ${s[1]} » ; B : « ${s[2]} ».`,
          { an_: 't_construire', f: () => arbP(['A', barS('A')], ['?', '?'], ['B', barS('B'), 'B', barS('B')], ['?', '?', '?', '?']) }
        ),
        X(
          'Trouver dans le texte les trois probabilités données.',
          (f?: any) => [`P(A) = ${f(z.p)}`, `P[A](B) = ${f(z.q)}`, `P[¬A](B) = ${f(z.r)}`],
          br(
            `${P100(z.p)} % = ${nf(z.p)}`,
            `« Parmi eux » désigne le groupe A : P[A](B) = ${nf(z.q)}`,
            `« Parmi les autres » désigne le groupe ¬A : P[¬A](B) = ${nf(z.r)}`
          ),
          ['Les mots « parmi eux » annoncent une probabilité conditionnelle.', 'Écrire les pourcentages sous forme décimale.']
        ),
        X(
          'Calculer les probabilités des autres branches.',
          (f?: any) => [`P(¬A) = ${f(rnd(1 - z.p, 2))}`, `P[A](¬B) = ${f(rnd(1 - z.q, 2))}`, `P[¬A](¬B) = ${f(rnd(1 - z.r, 2))}`],
          br(`1 − ${nf(z.p)} = ${nf(1 - z.p)}`, `1 − ${nf(z.q)} = ${nf(1 - z.q)}`, `1 − ${nf(z.r)} = ${nf(1 - z.r)}`),
          ["La somme des branches qui partent d'un même nœud est 1."]
        )
      );
    }

    B.push(
      H("2. La probabilité d'un chemin"),
      ACT_('Pluie annoncée et pluie réelle', "On veut la probabilité qu'il pleuve et que la pluie soit annoncée. C'est l'événement E ∩ N." + tabM()),
      X(
        'Calculer P(E ∩ N) avec le tableau.',
        (f?: any) => [`P(E ∩ N) = {${f(54)}|${f(200)}} = ${f(0.27)}`],
        'La case au croisement de E et de N contient 54 jours sur 200 : {54|200} = 0,27',
        ['Choisir la case au croisement de la ligne E et de la colonne N.']
      ),
      X(
        "Suivre le trajet orange dans l'arbre, puis chercher l'opération qui donne le même résultat.",
        (f?: any) => [`0,3 ${oN(f, '×', ['+', '×', '−'])} 0,9 = ${f(0.27)}`],
        br('0,3 + 0,9 = 1,2, ce qui est impossible pour une probabilité.', '0,3 × 0,9 = 0,27'),
        ['Essayer les opérations proposées et comparer avec le résultat du tableau.'],
        { fig: arbM({ g: [0] }) }
      ),
      AN('t_chemin'),
      D(
        'prop',
        "Probabilité d'un chemin",
        [
          "Un *chemin* est une suite de branches, du départ jusqu'à une extrémité. Il représente {{l'intersection}} des événements rencontrés.",
          "La probabilité d'un chemin est {{le produit des probabilités}} de ses branches.",
          '<span class="form">P(A ∩ B) = {{P(A) × P[A](B)}}</span>'
        ],
        { f: () => arbM({ g: [0], fin: ['0,27'] }), lg: 'P(E ∩ N) = 0,3 × 0,9 = 0,27' }
      ),
      Object.assign(
        X(
          'Calculer les probabilités des trois autres chemins, puis vérifier.',
          (f?: any) => [
            `P(E ∩ ¬N) = 0,3 × 0,1 = ${f(0.03)}`,
            `P(¬E ∩ N) = 0,7 × ${f(0.2)} = ${f(0.14)}`,
            `P(¬E ∩ ¬N) = 0,7 × ${f(0.8)} = ${f(0.56)}`,
            `Somme des quatre chemins : 0,27 + 0,03 + 0,14 + 0,56 = ${f(1)}`
          ],
          br('0,3 × 0,1 = 0,03', '0,7 × 0,2 = 0,14', '0,7 × 0,8 = 0,56', 'Les quatre chemins représentent tous les cas : la somme est 1.'),
          ['Multiplier les deux probabilités rencontrées le long du chemin.'],
          { fig: arbM() }
        ),
        { ap: 1 }
      )
    );
    {
      const z = lot(),
        k = R(0, 3),
        nom: any[] = ['A ∩ B', 'A ∩ ¬B', '¬A ∩ B', '¬A ∩ ¬B'],
        u: any[] = [z.p, z.p, rnd(1 - z.p, 2), rnd(1 - z.p, 2)],
        v: any[] = [z.q, rnd(1 - z.q, 2), z.r, rnd(1 - z.r, 2)],
        j = (k + 2) % 4;
      B.push(
        EXO('Utiliser un arbre pondéré', 'Cet arbre représente une expérience aléatoire à deux étapes.', {
          an_: 't_chemin',
          f: () => arbAB(z.p, z.q, z.r)
        }),
        ...[k, j].map((m?: any) =>
          X(
            `Calculer P(${nom[m]}).`,
            (f?: any) => [`P(${nom[m]}) = ${f(u[m])} × ${f(v[m])} = ${f(v4(u[m] * v[m]))}`],
            `${nf(u[m])} × ${nf(v[m])} = ${nf(u[m] * v[m])}`,
            ['Repérer le chemin qui passe par ces deux événements.', "Écrire les probabilités dans l'ordre du chemin, puis les multiplier."]
          )
        )
      );
    }
    return B;
  };

  /* ----- 2. Probabilités totales ----- */
  const t2 = () => {
    const B: any[] = [];
    B.push(
      H('1. Quand plusieurs chemins conviennent'),
      SIT("On ouvre l'application météo un soir au hasard. On veut la probabilité qu'elle annonce de la pluie, sans savoir s'il pleuvra vraiment.", {
        t: "Quelle est la probabilité d'une annonce de pluie ?",
        f: () => arbM()
      }),
      C(
        'Quels chemins se terminent par N ?',
        'Le chemin qui passe par E et le chemin qui passe par ¬E',
        ['Seulement le chemin qui passe par E', 'Les quatre chemins'],
        'La pluie peut être annoncée quand il pleut (E ∩ N) ou quand il ne pleut pas (¬E ∩ N).',
        ["Chercher la lettre N, sans barre, à droite de l'arbre."]
      ),
      X(
        'Calculer la probabilité de chacun de ces deux chemins.',
        (f?: any) => [`P(E ∩ N) = 0,3 × ${f(0.9)} = ${f(0.27)}`, `P(¬E ∩ N) = 0,7 × ${f(0.2)} = ${f(0.14)}`],
        br('0,3 × 0,9 = 0,27', '0,7 × 0,2 = 0,14'),
        ['Multiplier les probabilités le long de chaque chemin.']
      ),
      X(
        'En déduire P(N), puis vérifier avec les 82 annonces de pluie observées en 200 jours.',
        (f?: any) => [`P(N) = 0,27 + ${f(0.14)} = ${f(0.41)}`, `Vérification : {82|200} = ${f(0.41)}`],
        br('Un jour donné, un seul des deux chemins se réalise : on additionne.', '0,27 + 0,14 = 0,41', '{82|200} = 0,41'),
        ["L'annonce de pluie se produit par l'un ou l'autre des deux chemins."]
      ),
      AN('t_total'),
      D(
        'prop',
        'Probabilité totale',
        [
          "La probabilité d'un événement est {{la somme des probabilités}} des chemins qui {{mènent à cet événement}}.",
          '<span class="form">P(B) = {{P(A ∩ B)}} + {{P(¬A ∩ B)}}</span>'
        ],
        { f: () => arbM({ g: [0, 2], fin: ['0,27', '', '0,14'] }), lg: 'P(N) = 0,27 + 0,14 = 0,41' }
      ),
      D('meth', 'Calculer avec un arbre', [
        "Repérer tous les chemins qui mènent à l'événement.",
        '{{Multiplier}} les probabilités le long de chaque chemin.',
        '{{Additionner}} les résultats obtenus.'
      ])
    );
    {
      const s = pick(SITU),
        z = lot();
      B.push(
        EXO('Calculer une probabilité totale', `${s[0]} On choisit ${s[4]} au hasard. A : « ${s[1]} » ; B : « ${s[2]} ».`, {
          an_: 't_total',
          f: () => arbAB(z.p, z.q, z.r)
        }),
        X(
          'Calculer P(B).',
          (f?: any) => [`P(A ∩ B) = ${f(z.a)}`, `P(¬A ∩ B) = ${f(z.b)}`, `P(B) = ${f(z.t)}`],
          br(`${nf(z.p)} × ${nf(z.q)} = ${nf(z.a)}`, `${nf(1 - z.p)} × ${nf(z.r)} = ${nf(z.b)}`, `${nf(z.a)} + ${nf(z.b)} = ${nf(z.t)}`),
          ['Repérer les deux chemins qui se terminent par B.', 'Multiplier le long de chaque chemin, puis additionner.']
        ),
        N('Calculer P(¬B).', v4(1 - z.t), `1 − ${nf(z.t)} = ${nf(1 - z.t)}`, ["¬B est l'événement contraire de B."])
      );
    }

    B.push(
      H("2. Revenir en arrière dans l'arbre"),
      ACT_(
        'Faut-il prendre un parapluie ?',
        "Ce soir, l'application annonce de la pluie. Faut-il prendre un parapluie demain ? On cherche la probabilité qu'il pleuve, sachant que la pluie est annoncée."
      ),
      C(
        'Quelle probabilité cherche-t-on ?',
        'P[N](E)',
        ['P[E](N)', 'P(E ∩ N)'],
        "L'événement connu est N : l'annonce de pluie. On cherche la probabilité de E. L'arbre donne P[E](N), pas P[N](E).",
        ['Se demander quel événement est déjà connu.']
      ),
      X(
        'Calculer cette probabilité.',
        (f?: any) => [`P[N](E) = {P(E ∩ N)|P(N)} = {${f(0.27)}|${f(0.41)}}`, `P[N](E) ≈ ${f(0.66)} (au centième)`],
        br('P(E ∩ N) = 0,27 et P(N) = 0,41', '{0,27|0,41} ≈ 0,66'),
        ['Utiliser les résultats déjà calculés.', "La probabilité de l'événement connu s'écrit en bas."]
      ),
      AN('t_inverse'),
      X(
        "Un autre soir, l'application n'annonce pas de pluie. Calculer la probabilité qu'il pleuve quand même.",
        (f?: any) => [`P(¬N) = 1 − 0,41 = ${f(0.59)}`, `P(E ∩ ¬N) = ${f(0.03)}`, `P[¬N](E) = {${f(0.03)}|${f(0.59)}} ≈ ${f(0.05)} (au centième)`],
        br('1 − 0,41 = 0,59', '0,3 × 0,1 = 0,03', '{0,03|0,59} ≈ 0,05'),
        ["L'événement connu est maintenant ¬N.", "P(E ∩ ¬N) a été calculée dans la partie 1. On peut la retrouver avec l'arbre."],
        { fig: arbM({ g: [1] }) }
      ),
      C(
        'Que peut-on conseiller à une personne qui utilise cette application ?',
        'Prendre un parapluie quand la pluie est annoncée, et sortir sans parapluie sinon',
        ["Ne jamais tenir compte de l'application", "Prendre un parapluie seulement quand la pluie n'est pas annoncée"],
        "Il pleut environ 66 fois sur 100 quand la pluie est annoncée, et environ 5 fois sur 100 quand elle ne l'est pas.",
        ["Comparer les deux probabilités que l'on vient de calculer."]
      ),
      D('meth', "Calculer P[B](A) quand l'arbre commence par A", [
        'Calculer P(A ∩ B) en {{multipliant}} le long du chemin.',
        'Calculer P(B) avec {{la probabilité totale}}.',
        `Diviser : P[B](A) = ${FR('{{P(A ∩ B)}}', '{{P(B)}}')}`
      ])
    );
    {
      const s = pick(SITU),
        z = lot(),
        q = z.a / z.t;
      B.push(
        EXO('Revenir en arrière', `${s[0]} On choisit ${s[4]} au hasard. A : « ${s[1]} » ; B : « ${s[2]} ».`, {
          an_: 't_inverse',
          f: () => arbAB(z.p, z.q, z.r)
        }),
        X(
          'Calculer P(A ∩ B) et P(B).',
          (f?: any) => [`P(A ∩ B) = ${f(z.a)}`, `P(B) = ${f(z.t)}`],
          br(`${nf(z.p)} × ${nf(z.q)} = ${nf(z.a)}`, `${nf(z.a)} + ${nf(1 - z.p)} × ${nf(z.r)} = ${nf(z.t)}`),
          ['Deux chemins mènent à B.']
        ),
        X(
          `On sait que ${s[2]}. Calculer la probabilité que ${s[1]}.`
            .replace(/que (l'\S+|le \S+) est interne/, 'que $1 soit interne')
            .replace(/Calculer la probabilité que (le joueur|le spectateur) a /, 'Calculer la probabilité que $1 ait '),
          (f?: any) => [`P[B](A) = {${f(z.a)}|${f(z.t)}} ${eg(q)} ${f(an_(q))}${arr(q)}`],
          `{P(A ∩ B)|P(B)} = {${nf(z.a)}|${nf(z.t)}} ${eg(q)} ${nf(an_(q))}`,
          ["L'événement connu est B : sa probabilité s'écrit en bas."]
        )
      );
    }
    return B;
  };

  /* ----- 3. Indépendance ----- */
  const t3 = () => {
    const B: any[] = [];
    B.push(
      H('1. Une information qui ne change rien'),
      SIT(
        'Sur les 200 jours étudiés, il a plu 60 jours : P(E) = 0,3. On se demande si la probabilité de pluie dépend de la date. J : « le numéro du jour dans le mois est pair ». H : « le jour est en hiver ».' +
          croise(
            ['Jours pairs (J)', "Jours d'hiver (H)"],
            [
              ['Nombre de jours', 100, 50],
              ['Jours de pluie', 30, 25]
            ]
          ),
        { t: 'La date a-t-elle une influence ?' }
      ),
      X(
        'Calculer la probabilité de pluie dans chaque groupe.',
        (f?: any) => [`P[J](E) = {${f(30)}|${f(100)}} = ${f(0.3)}`, `P[H](E) = {${f(25)}|${f(50)}} = ${f(0.5)}`],
        br('{30|100} = 0,3', '{25|50} = 0,5'),
        ['Dans chaque groupe, diviser le nombre de jours de pluie par le nombre de jours du groupe.']
      ),
      X(
        'Comparer ces résultats à P(E) = 0,3.',
        (f?: any) => [
          `Savoir que le jour est pair ${oN(f, 'ne change pas', ['change', 'ne change pas'])} la probabilité de pluie.`,
          `Savoir que le jour est en hiver ${oN(f, 'change', ['change', 'ne change pas'])} la probabilité de pluie.`
        ],
        br('P[J](E) = 0,3 = P(E)', 'P[H](E) = 0,5, ce qui est différent de P(E).'),
        ['Chercher le résultat égal à 0,3.']
      ),
      AN('t_indep'),
      ACT_(
        "Bilan de l'activité",
        "La parité du jour n'apporte aucune information sur la pluie : on dit que les événements J et E sont *indépendants*. Les événements H et E ne sont pas indépendants."
      ),
      D('def', 'Événements indépendants', [
        "Deux événements A et B sont *indépendants* quand la réalisation de l'un {{ne change pas la probabilité}} de l'autre.",
        '<span class="form">P[A](B) = {{P(B)}}</span>'
      ]),
      X(
        'Comparer P(A ∩ B) et le produit P(A) × P(B) dans les deux cas.',
        (f?: any) => [
          `Jours pairs : P(J ∩ E) = {30|200} = ${f(0.15)}`,
          `P(J) × P(E) = 0,5 × 0,3 = ${f(0.15)}`,
          `Jours d'hiver : P(H ∩ E) = {25|200} = ${f(0.125)}`,
          `P(H) × P(E) = 0,25 × 0,3 = ${f(0.075)}`,
          `Les deux résultats sont égaux quand l'information ${oN(f, 'ne change pas', ['ne change pas', 'change'])} la probabilité de pluie.`
        ],
        br('{30|200} = 0,15 et 0,5 × 0,3 = 0,15', '{25|200} = 0,125 et 0,25 × 0,3 = 0,075'),
        ['Calculer séparément le quotient et le produit, puis comparer.']
      ),
      D(
        'prop',
        "Reconnaître l'indépendance",
        ['A et B sont indépendants si, et seulement si :', '<span class="form">P(A ∩ B) = {{P(A) × P(B)}}</span>'],
        { lg: 'J et E sont indépendants : 0,5 × 0,3 = 0,15 = P(J ∩ E).' }
      )
    );
    {
      const o = R(0, 1),
        [a, b, i] = o
          ? pick([
              [80, 50, 20],
              [120, 60, 36],
              [100, 70, 35],
              [40, 100, 20]
            ])
          : pick([
              [80, 50, 30],
              [120, 60, 30],
              [100, 70, 45],
              [40, 100, 30]
            ]),
        t = 200,
        c = pick([
          ['Un lycée interroge 200 élèves.', "l'élève porte des lunettes", "l'élève est gaucher"],
          ['Un cinéma interroge 200 spectateurs.', 'le spectateur a moins de 25 ans', 'le spectateur achète du popcorn']
        ]);
      B.push(
        EXO(
          "Tester l'indépendance",
          `${c[0]} A : « ${c[1]} » ; B : « ${c[2]} ».` +
            croise(
              ['B', '¬B', 'Total'],
              [
                ['A', i, a - i, a],
                ['¬A', b - i, t - a - b + i, t - a],
                ['Total', b, t - b, t]
              ]
            ),
          { an_: 't_indep' }
        ),
        X(
          'Calculer les deux nombres à comparer.',
          (f?: any) => [`P(A ∩ B) = ${f(v4(i / t))}`, `P(A) × P(B) = ${f(v4(a / t))} × ${f(v4(b / t))} = ${f(v4((a * b) / t / t))}`],
          br(
            `{${i}|200} = ${nf(i / t)}`,
            `P(A) = {${a}|200} = ${nf(a / t)} et P(B) = {${b}|200} = ${nf(b / t)}`,
            `${nf(a / t)} × ${nf(b / t)} = ${nf((a * b) / t / t)}`
          ),
          ["Lire l'intersection dans une case du tableau.", 'Lire les totaux de A et de B, puis diviser chacun par 200.']
        ),
        C(
          'Que peut-on conclure ?',
          o ? 'A et B sont indépendants, car P(A ∩ B) = P(A) × P(B)' : 'A et B ne sont pas indépendants, car P(A ∩ B) ≠ P(A) × P(B)',
          [
            o ? 'A et B ne sont pas indépendants, car P(A ∩ B) ≠ P(A) × P(B)' : 'A et B sont indépendants, car P(A ∩ B) = P(A) × P(B)',
            'A et B sont incompatibles, car P(A ∩ B) = 0'
          ],
          o ? `Les deux nombres sont égaux à ${nf(i / t)}.` : `${nf(i / t)} et ${nf((a * b) / t / t)} sont différents.`,
          ['Comparer les deux nombres calculés.']
        )
      );
    }

    B.push(
      H('2. Répéter des épreuves indépendantes'),
      ACT_(
        'Deux villes très éloignées',
        "Demain, il pleut dans la ville A avec la probabilité 0,3 et dans la ville B avec la probabilité 0,2. Les deux villes sont très éloignées : on considère que la pluie dans l'une ne dépend pas de la pluie dans l'autre."
      ),
      C(
        'Pourquoi les branches de B portent-elles les mêmes nombres après A et après ¬A ?',
        'Le temps de la ville A ne change pas les probabilités de la ville B',
        ['Il pleut autant dans les deux villes', 'La somme de toutes les branches doit être égale à 1'],
        'Les événements A et B sont indépendants : P[A](B) = P[¬A](B) = P(B) = 0,2.',
        ['Relire la phrase sur la distance entre les deux villes.'],
        { fig: arbAB(0.3, 0.2, 0.2) }
      ),
      X(
        "Calculer ces probabilités à l'aide de l'arbre.",
        (f?: any) => [
          `Il pleut dans les deux villes : 0,3 × 0,2 = ${f(0.06)}`,
          `Il ne pleut dans aucune des deux villes : ${f(0.7)} × ${f(0.8)} = ${f(0.56)}`
        ],
        br('0,3 × 0,2 = 0,06', '0,7 × 0,8 = 0,56'),
        ["Repérer le premier et le dernier chemin de l'arbre."]
      ),
      X(
        "En déduire la probabilité qu'il pleuve dans au moins une des deux villes.",
        (f?: any) => [`1 − ${f(0.56)} = ${f(0.44)}`],
        br('Le contraire de « au moins une ville » est « aucune ville ».', '1 − 0,56 = 0,44'),
        ["Chercher l'événement contraire de « au moins une »."]
      ),
      AN('t_moins1'),
      D('def', 'Épreuves indépendantes', [
        "Des épreuves sont *indépendantes* quand le résultat de l'une {{n'a pas d'influence}} sur les autres.",
        "Pour obtenir la probabilité d'une suite de résultats, {{on multiplie les probabilités}}."
      ]),
      D('meth', 'Calculer la probabilité de « au moins un »', [
        "Décrire l'événement contraire : {{« aucun »}}.",
        'Calculer sa probabilité en multipliant le long du chemin.',
        'Soustraire le résultat {{à 1}}.'
      ])
    );
    {
      const n = R(2, 3),
        p = pick([0.1, 0.2, 0.3, 0.4, 0.5]),
        c = pick([
          ['Une joueuse de basket tire des lancers francs. Elle rate chaque lancer avec la probabilité', '', 'lancers'],
          ['Une personne compose un numéro très demandé. La ligne est occupée avec la probabilité', '', 'appels'],
          ['Une graine ne germe pas avec la probabilité', '', 'graines semées']
        ]),
        g = c[2] === 'graines semées';
      const Q =
        c[2] === 'lancers'
          ? ["Calculer la probabilité qu'elle rate tous ses lancers.", "Calculer la probabilité qu'elle réussisse au moins un lancer."]
          : g
            ? ["Calculer la probabilité qu'aucune graine ne germe.", "Calculer la probabilité qu'au moins une graine germe."]
            : [
                'Calculer la probabilité que la ligne soit occupée à chaque appel.',
                'Calculer la probabilité que la ligne soit libre au moins une fois.'
              ];
      B.push(
        EXO('Répéter une épreuve', `${c[0]} ${nf(p)}. On étudie ${n} ${c[2]}. Les résultats sont indépendants.`, { an_: 't_moins1' }),
        X(
          Q[0],
          (f?: any) => [`${Array.from({ length: n }, () => f(p)).join(' × ')} = ${f(v4(p ** n))}`],
          `${Array.from({ length: n }, () => nf(p)).join(' × ')} = ${nf(v4(p ** n))}`,
          ['Les épreuves sont indépendantes : multiplier les probabilités.']
        ),
        N(Q[1], v4(1 - p ** n), `C'est l'événement contraire : 1 − ${nf(v4(p ** n))} = ${nf(v4(1 - p ** n))}`, [
          "Utiliser l'événement contraire, étudié à la question précédente."
        ])
      );
    }

    B.push(
      H("3. Des épreuves qui dépendent l'une de l'autre"),
      ACT_(
        'Une autre expérience',
        "Un sac contient 10 jetons : 4 rouges et 6 bleus. On tire un premier jeton, puis un deuxième. On veut la probabilité d'obtenir deux jetons rouges."
      ),
      X(
        'Premier cas : on remet le premier jeton dans le sac avant de tirer le deuxième.',
        (f?: any) => [`Au deuxième tirage, il y a ${f(4)} jetons rouges sur ${f(10)}.`, `{4|10} × {4|10} = 0,4 × 0,4 = ${f(0.16)}`],
        "Le contenu du sac n'a pas changé : 0,4 × 0,4 = 0,16",
        ['Compter les jetons présents dans le sac au moment du deuxième tirage.']
      ),
      X(
        'Deuxième cas : le premier jeton est rouge et on ne le remet pas dans le sac.',
        (f?: any) => [
          `Au deuxième tirage, il reste ${f(3)} jetons rouges sur ${f(9)}.`,
          `{4|10} × {${f(3)}|${f(9)}} = {${f(12)}|90} ≈ ${f(0.13)} (au centième)`
        ],
        br('Il manque un jeton rouge : il en reste 3 sur 9.', '4 × 3 = 12 et 10 × 9 = 90', '{12|90} ≈ 0,13'),
        ['Un jeton rouge a quitté le sac.']
      ),
      AN('t_remise'),
      D('rem', 'Avec ou sans remise', [
        'Quand on tire *avec remise*, le contenu ne change pas : les épreuves sont {{indépendantes}}.',
        'Quand on tire *sans remise*, le contenu change : les épreuves {{ne sont pas indépendantes}}.'
      ]),
      C(
        'On lance une pièce une seule fois. Les événements « obtenir pile » et « obtenir face » sont-ils indépendants ?',
        "Non : si l'un se produit, la probabilité de l'autre devient 0",
        ['Oui, car ils ont la même probabilité', 'Oui, car ils ne peuvent pas se produire ensemble'],
        'Quand « pile » se produit, « face » est impossible. Ces événements sont incompatibles, mais ils ne sont pas indépendants.',
        ['Chercher si le fait de connaître le premier événement change la probabilité du second.']
      ),
      D('rem', 'Ne pas confondre', [
        'Des événements *incompatibles* {{ne peuvent pas se produire}} en même temps : P(A ∩ B) = 0.',
        "Des événements *indépendants* peuvent se produire en même temps, mais {{sans s'influencer}}."
      ])
    );
    {
      const [n, r] = pick([
          [5, 2],
          [5, 3],
          [6, 3],
          [6, 4],
          [10, 5],
          [8, 4]
        ]),
        c = pick([
          ['Une boîte contient', 'chocolats', 'au lait', 'On mange un premier chocolat pris au hasard, puis un deuxième.', 'deux chocolats au lait'],
          [
            'Un sachet contient',
            'bonbons',
            'à la fraise',
            'On prend un premier bonbon au hasard et on le mange, puis on en prend un deuxième.',
            'deux bonbons à la fraise'
          ]
        ]);
      B.push(
        EXO('Tirer sans remise', `${c[0]} ${n} ${c[1]}, dont ${r} ${c[2]}. ${c[3]}`, { an_: 't_remise' }),
        C(
          'Les deux tirages sont-ils indépendants ?',
          'Non, car le contenu change après le premier tirage',
          ['Oui, car on tire au hasard', 'Oui, car on tire deux fois de suite'],
          "Ce que l'on a pris en premier n'est pas remis : il reste un objet de moins.",
          ['Compter ce qui reste avant le deuxième tirage.']
        ),
        X(
          `Calculer la probabilité d'obtenir ${c[4]}.`,
          (f?: any) => [`P = {${f(r)}|${f(n)}} × {${f(r - 1)}|${f(n - 1)}} = {${f(r * (r - 1))}|${f(n * (n - 1))}}`],
          br(
            `Premier tirage : {${r}|${n}}`,
            `Deuxième tirage : il en reste ${r - 1} sur ${n - 1}, donc {${r - 1}|${n - 1}}`,
            `{${r}|${n}} × {${r - 1}|${n - 1}} = {${r * (r - 1)}|${n * (n - 1)}}`
          ),
          ['Écrire la fraction du premier tirage, puis celle du deuxième.', 'Multiplier les numérateurs entre eux et les dénominateurs entre eux.']
        )
      );
    }
    return B;
  };
  /* ----- exercices ----- */
  const NOM: any[] = ['A ∩ B', 'A ∩ ¬B', '¬A ∩ B', '¬A ∩ ¬B'],
    brs = (z?: any) => [
      [z.p, z.q],
      [z.p, rnd(1 - z.q, 2)],
      [rnd(1 - z.p, 2), z.r],
      [rnd(1 - z.p, 2), rnd(1 - z.r, 2)]
    ];
  const trou = (z?: any, k?: any) => {
    const p1 = [nf(z.p), nf(1 - z.p)].map((v?: any, i?: any) => (k === i ? '?' : v)),
      p2 = [z.q, 1 - z.q, z.r, 1 - z.r].map((v?: any, i?: any) => (k === i + 2 ? '?' : nf(rnd(v, 2))));
    return arbP(['A', barS('A')], p1, ['B', barS('B'), 'B', barS('B')], p2);
  };
  serie(
    'sqTa',
    'Arbres pondérés',
    [
      () => {
        const z = lot(),
          k = R(0, 5),
          v = [z.p, 1 - z.p, z.q, 1 - z.q, z.r, 1 - z.r].map((x?: any) => rnd(x, 2));
        return N(
          "Calculer la probabilité remplacée par le point d'interrogation.",
          v[k],
          `La somme des branches qui partent du même nœud est 1 : 1 − ${nf(1 - v[k])} = ${nf(v[k])}`,
          [],
          { fig: trou(z, k) }
        );
      },
      () => {
        const z = lot(),
          k = R(0, 3),
          [u, v] = brs(z)[k];
        return X(
          `Calculer P(${NOM[k]}).`,
          (f?: any) => [`P(${NOM[k]}) = ${f(u)} × ${f(v)} = ${f(v4(u * v))}`],
          `Le chemin passe par deux branches : ${nf(u)} × ${nf(v)} = ${nf(u * v)}`,
          [],
          { fig: arbAB(z.p, z.q, z.r) }
        );
      },
      () => {
        const z = lot(),
          [n, v, w] = pick([
            ['P[A](B)', z.q, 'La branche qui va de A à B porte cette probabilité.'],
            ['P[¬A](B)', z.r, 'La branche qui va de ¬A à B porte cette probabilité.'],
            ['P[A](¬B)', rnd(1 - z.q, 2), 'La branche qui va de A à ¬B porte cette probabilité.']
          ]);
        return N(`Lire ${n} dans l'arbre.`, v, `${w} Elle est égale à ${nf(v)}.`, [], { fig: arbAB(z.p, z.q, z.r) });
      },
      () => {
        const c = pick([
          [
            'Que représente une branche placée entre A et B ?',
            'La probabilité de B sachant A',
            ['La probabilité de A et B', 'La probabilité de A sachant B']
          ],
          ['Que représente un chemin qui passe par A puis par B ?', "L'événement A ∩ B", ["L'événement A ∪ B", "L'événement contraire de B"]],
          ["Combien vaut la somme des branches qui partent d'un même nœud ?", '1', ['0,5', "Cela dépend de l'arbre"]]
        ]);
        return C(
          c[0],
          c[1],
          c[2],
          "Une branche de la deuxième étape porte une probabilité conditionnelle. Un chemin représente une intersection. Les branches qui partent d'un nœud ont pour somme 1."
        );
      },
      () => {
        const s = pick(SITU),
          z = lot();
        return X(
          `${s[0]} ${s[3](P100(z.p), P100(z.q), P100(z.r))} On note A : « ${s[1]} » et B : « ${s[2]} ». Traduire le texte.`,
          (f?: any) => [`P(A) = ${f(z.p)}`, `P[A](B) = ${f(z.q)}`, `P[¬A](B) = ${f(z.r)}`],
          `« Parmi eux » annonce P[A](B) = ${nf(z.q)}. « Parmi les autres » annonce P[¬A](B) = ${nf(z.r)}.`
        );
      }
    ],
    [
      () => {
        const z = lot();
        return X(
          'Calculer les probabilités des quatre chemins.',
          (f?: any) => brs(z).map(([u, v]: any, k?: any) => `P(${NOM[k]}) = ${f(v4(u * v))}`),
          br(...brs(z).map(([u, v]: any) => `${nf(u)} × ${nf(v)} = ${nf(u * v)}`)),
          [],
          { fig: arbAB(z.p, z.q, z.r) }
        );
      },
      () => {
        const [k, a, l, d] = pick([
            [30, 40, 15, 60],
            [12, 50, 45, 50],
            [45, 60, 10, 40],
            [18, 30, 14, 70],
            [32, 40, 48, 160]
          ]),
          t = a + d;
        return X(
          `Utiliser le tableau pour trouver les probabilités d'un arbre qui commence par A.${croise(
            ['B', '¬B', 'Total'],
            [
              ['A', k, a - k, a],
              ['¬A', l, d - l, d],
              ['Total', k + l, t - k - l, t]
            ]
          )}`,
          (f?: any) => [`P(A) = ${f(v4(a / t))}`, `P[A](B) = ${f(v4(k / a))}`, `P[¬A](B) = ${f(v4(l / d))}`],
          br(`{${a}|${t}} = ${nf(a / t)}`, `{${k}|${a}} = ${nf(k / a)}`, `{${l}|${d}} = ${nf(l / d)}`)
        );
      },
      () => {
        const s = pick(SITU),
          z = lot();
        return N(
          `${s[0]} ${s[3](P100(z.p), P100(z.q), P100(z.r))} On choisit ${s[4]} au hasard. A : « ${s[1]} » ; B : « ${s[2]} ». Calculer P(A ∩ B).`,
          z.a,
          `P(A) × P[A](B) = ${nf(z.p)} × ${nf(z.q)} = ${nf(z.a)}`
        );
      },
      () => {
        const z = lot(),
          w = pick([0.1, 0.2]);
        return C(
          `Un élève a construit un arbre. À partir de A, il écrit ${nf(z.q)} sur la branche vers B et ${nf(rnd(1 - z.q + w, 2))} sur la branche vers ¬B. Que peut-on dire ?`,
          "Il y a une erreur, car la somme n'est pas égale à 1",
          ["L'arbre est correct", 'Il y a une erreur, car les deux nombres doivent être égaux'],
          `${nf(z.q)} + ${nf(1 - z.q + w)} = ${nf(1 + w)}. La somme doit être égale à 1.`
        );
      },
      () => {
        const z = lot(),
          n = pick([200, 500, 1000]);
        return X(
          `On choisit une personne au hasard dans un groupe de ${nf(n)} personnes. Prévoir le nombre de personnes qui réalisent A et B.`,
          (f?: any) => [`P(A ∩ B) = ${f(z.a)}`, `Nombre de personnes : ${f(z.a)} × ${nf(n)} = ${f(rnd(z.a * n))}`],
          br(`${nf(z.p)} × ${nf(z.q)} = ${nf(z.a)}`, `${nf(z.a)} × ${nf(n)} = ${nf(z.a * n)}`),
          [],
          { fig: arbAB(z.p, z.q, z.r) }
        );
      }
    ],
    [
      () => {
        const p = pick([0.2, 0.4, 0.5]),
          q = pick([0.3, 0.6, 0.7, 0.9]);
        return X(
          `Dans un arbre, P(A) = ${nf(p)} et le chemin A puis B a pour probabilité ${nf(v4(p * q))}. Calculer P[A](B), puis P[A](¬B).`,
          (f?: any) => [`P[A](B) = {${f(v4(p * q))}|${f(p)}} = ${f(q)}`, `P[A](¬B) = ${f(rnd(1 - q, 2))}`],
          br(`{${nf(p * q)}|${nf(p)}} = ${nf(q)}`, `1 − ${nf(q)} = ${nf(1 - q)}`)
        );
      },
      () => {
        const s = pick(SITU),
          z = lot(),
          [u, v] = brs(z)[3];
        return X(
          `${s[0]} ${s[3](P100(z.p), P100(z.q), P100(z.r))} On choisit ${s[4]} au hasard. A : « ${s[1]} » ; B : « ${s[2]} ». Calculer P(¬A ∩ ¬B).`,
          (f?: any) => [`P(¬A) = ${f(u)}`, `P[¬A](¬B) = ${f(v)}`, `P(¬A ∩ ¬B) = ${f(v4(u * v))}`],
          br(`1 − ${nf(z.p)} = ${nf(u)}`, `1 − ${nf(z.r)} = ${nf(v)}`, `${nf(u)} × ${nf(v)} = ${nf(u * v)}`)
        );
      },
      () => {
        const z = lot(),
          L: any[] = [z.a, v4(z.p - z.a), z.b, v4(1 - z.p - z.b)],
          k = R(0, 3);
        return N(
          `On connaît la probabilité de trois chemins d'un arbre : ${L.filter((_?: any, i?: any) => i !== k)
            .map((v?: any) => nf(v))
            .join(' ; ')}. Calculer la probabilité du quatrième chemin.`,
          L[k],
          `La somme des quatre chemins est 1 : 1 − ${L.filter((_?: any, i?: any) => i !== k)
            .map((v?: any) => nf(v))
            .join(' − ')} = ${nf(L[k])}`
        );
      },
      () => {
        const p = pick([0.3, 0.4, 0.6]),
          q = pick([0.5, 0.8, 0.9]);
        return C(
          `Pour calculer la probabilité d'un chemin, un élève écrit : ${nf(p)} + ${nf(q)} = ${nf(p + q)}. Quelle est son erreur ?`,
          "Il faut multiplier les probabilités le long d'un chemin",
          ['Il faut soustraire les deux probabilités', "Il a fait une erreur de calcul dans l'addition"],
          `La probabilité du chemin est ${nf(p)} × ${nf(q)} = ${nf(p * q)}.`
        );
      },
      () => {
        const z = lot(),
          L = brs(z).map(([u, v]: any) => v4(u * v)),
          m = Math.max(...L),
          k = L.indexOf(m),
          u2 = L.filter((v?: any) => v === m).length > 1;
        return X(
          u2 ? 'Calculer P(A ∩ B), puis P(¬A ∩ B).' : 'Trouver le chemin le plus probable.',
          (f?: any) =>
            u2
              ? [`P(A ∩ B) = ${f(L[0])}`, `P(¬A ∩ B) = ${f(L[2])}`]
              : [`La plus grande probabilité est ${f(m)}.`, `C'est celle de ${oN(f, NOM[k], NOM)}.`],
          br(...brs(z).map(([u, v]: any, i?: any) => `P(${NOM[i]}) = ${nf(u)} × ${nf(v)} = ${nf(u * v)}`)),
          [],
          { fig: arbAB(z.p, z.q, z.r) }
        );
      }
    ],
    {
      v: [
        "La somme des branches qui partent d'un même nœud est 1.",
        "La probabilité d'un chemin est le produit des probabilités de ses branches.",
        'Dans un arbre, la branche de A vers B porte P[A](B).',
        'La somme des probabilités de tous les chemins est 1.'
      ],
      f: [
        ["La probabilité d'un chemin est la somme des probabilités de ses branches.", "On multiplie les probabilités le long d'un chemin."],
        ['La branche de A vers B porte P(A ∩ B).', "Elle porte P[A](B). C'est le chemin entier qui donne P(A ∩ B)."],
        ["La somme de toutes les branches d'un arbre est 1.", "La somme est 1 seulement pour les branches qui partent d'un même nœud."],
        ['P(A ∩ B) = P(A) + P[A](B)', 'P(A ∩ B) = P(A) × P[A](B)']
      ],
      r: [
        ['Nœud', "Point d'où partent plusieurs branches"],
        ['Branche', 'Porte une probabilité'],
        ['Chemin', 'Représente une intersection'],
        ['P[A](B)', 'Probabilité de B sachant A']
      ],
      o: [
        'Placer P(A) et P(¬A) sur les premières branches.',
        'Placer les probabilités conditionnelles sur les branches suivantes.',
        "Repérer le chemin qui correspond à l'événement.",
        'Multiplier les probabilités de ce chemin.'
      ]
    }
  );

  serie(
    'sqTb',
    'Probabilité totale',
    [
      () => {
        const z = lot();
        return X(
          'Calculer P(B).',
          (f?: any) => [`P(A ∩ B) = ${f(z.a)}`, `P(¬A ∩ B) = ${f(z.b)}`, `P(B) = ${f(z.t)}`],
          br(`${nf(z.p)} × ${nf(z.q)} = ${nf(z.a)}`, `${nf(1 - z.p)} × ${nf(z.r)} = ${nf(z.b)}`, `${nf(z.a)} + ${nf(z.b)} = ${nf(z.t)}`),
          [],
          { fig: arbAB(z.p, z.q, z.r) }
        );
      },
      () => {
        const z = lot();
        return N(`On sait que P(A ∩ B) = ${nf(z.a)} et P(¬A ∩ B) = ${nf(z.b)}. Calculer P(B).`, z.t, `${nf(z.a)} + ${nf(z.b)} = ${nf(z.t)}`);
      },
      () => {
        const [n, r, w] = pick([
            ['B', 'Les chemins 1 et 3', ['Les chemins 1 et 2', 'Les chemins 3 et 4']],
            ['¬B', 'Les chemins 2 et 4', ['Les chemins 1 et 3', 'Les chemins 1 et 2']]
          ]),
          z = lot();
        return C(
          `On numérote les chemins de 1 à 4, de haut en bas. Quels chemins faut-il utiliser pour calculer P(${n}) ?`,
          r,
          w,
          `Ce sont les deux chemins qui se terminent par ${n}.`,
          [],
          { fig: arbAB(z.p, z.q, z.r) }
        );
      },
      () => {
        const z = lot();
        return N(`On sait que P(B) = ${nf(z.t)}. Calculer P(¬B).`, v4(1 - z.t), `1 − ${nf(z.t)} = ${nf(1 - z.t)}`);
      },
      () => {
        const a = pick([0.12, 0.18, 0.24, 0.3]),
          b = pick([0.4, 0.5, 0.6]);
        return X(
          `On sait que P(A ∩ B) = ${nf(a)} et P(B) = ${nf(b)}. Calculer P[B](A).`,
          (f?: any) => [`P[B](A) = {${f(a)}|${f(b)}} ${eg(a / b)} ${f(an_(a / b))}${arr(a / b)}`],
          `{${nf(a)}|${nf(b)}} ${eg(a / b)} ${nf(an_(a / b))}`
        );
      }
    ],
    [
      () => {
        const s = pick(SITU),
          z = lot();
        return X(
          `${s[0]} ${s[3](P100(z.p), P100(z.q), P100(z.r))} On choisit ${s[4]} au hasard. Calculer la probabilité de B : « ${s[2]} ».`,
          (f?: any) => [
            `Premier chemin : ${f(z.p)} × ${f(z.q)} = ${f(z.a)}`,
            `Second chemin : ${f(rnd(1 - z.p, 2))} × ${f(z.r)} = ${f(z.b)}`,
            `P(B) = ${f(z.t)}`
          ],
          br(`${nf(z.p)} × ${nf(z.q)} = ${nf(z.a)}`, `${nf(1 - z.p)} × ${nf(z.r)} = ${nf(z.b)}`, `${nf(z.a)} + ${nf(z.b)} = ${nf(z.t)}`),
          ["Écrire d'abord le chemin du groupe donné au début du texte."]
        );
      },
      () => {
        const z = lot(),
          c = v4(z.p * (1 - z.q)),
          d = v4((1 - z.p) * (1 - z.r));
        return X(
          "Calculer P(¬B) à l'aide des chemins.",
          (f?: any) => [`P(A ∩ ¬B) = ${f(c)}`, `P(¬A ∩ ¬B) = ${f(d)}`, `P(¬B) = ${f(v4(c + d))}`],
          br(`${nf(z.p)} × ${nf(1 - z.q)} = ${nf(c)}`, `${nf(1 - z.p)} × ${nf(1 - z.r)} = ${nf(d)}`, `${nf(c)} + ${nf(d)} = ${nf(c + d)}`),
          [],
          { fig: arbAB(z.p, z.q, z.r) }
        );
      },
      () => {
        const a = pick([0.4, 0.6]),
          n = pick([
            [3, 1],
            [4, 2],
            [2, 5],
            [6, 3]
          ]),
          r: any[] = [n[0] / 10, n[1] / 10],
          t = v4(a * r[0] + (1 - a) * r[1]);
        return X(
          `On choisit la boîte 1 avec la probabilité ${nf(a)}, sinon la boîte 2. La boîte 1 contient ${n[0]} tickets gagnants sur 10. La boîte 2 contient ${n[1]} ticket${n[1] > 1 ? 's gagnants' : ' gagnant'} sur 10. On tire un ticket dans la boîte choisie. Calculer la probabilité de gagner.`,
          (f?: any) => [
            `Avec la boîte 1 : ${nf(a)} × ${f(r[0])} = ${f(v4(a * r[0]))}`,
            `Avec la boîte 2 : ${nf(1 - a)} × ${f(r[1])} = ${f(v4((1 - a) * r[1]))}`,
            `P(« gagner ») = ${f(t)}`
          ],
          br(`${nf(a)} × ${nf(r[0])} = ${nf(a * r[0])}`, `${nf(1 - a)} × ${nf(r[1])} = ${nf((1 - a) * r[1])}`, `La somme est ${nf(t)}.`)
        );
      },
      () => {
        const z = lot(),
          q = z.a / z.t;
        return X(
          'Calculer P(B), puis P[B](A).',
          (f?: any) => [`P(B) = ${f(z.t)}`, `P[B](A) = {${f(z.a)}|${f(z.t)}} ${eg(q)} ${f(an_(q))}${arr(q)}`],
          br(`${nf(z.a)} + ${nf(z.b)} = ${nf(z.t)}`, `{${nf(z.a)}|${nf(z.t)}} ${eg(q)} ${nf(an_(q))}`),
          [],
          { fig: arbAB(z.p, z.q, z.r) }
        );
      },
      () => {
        const z = lot();
        return C(
          `Un élève calcule P(B) en écrivant ${nf(z.q)} + ${nf(z.r)}. Quelle est son erreur ?`,
          'Il additionne des probabilités conditionnelles au lieu des probabilités des chemins',
          ['Il fallait multiplier ces deux nombres', 'Il fallait soustraire ces deux nombres'],
          `P(B) = ${nf(z.p)} × ${nf(z.q)} + ${nf(1 - z.p)} × ${nf(z.r)} = ${nf(z.t)}`,
          [],
          { fig: arbAB(z.p, z.q, z.r) }
        );
      }
    ],
    [
      () => {
        const s = pick(SITU),
          z = lot(),
          q = z.b / z.t;
        return X(
          `${s[0]} ${s[3](P100(z.p), P100(z.q), P100(z.r))} On choisit ${s[4]} au hasard. A : « ${s[1]} » ; B : « ${s[2]} ». Calculer P[B](¬A).`,
          (f?: any) => [`P(¬A ∩ B) = ${f(z.b)}`, `P(B) = ${f(z.t)}`, `P[B](¬A) ${eg(q)} ${f(an_(q))}${arr(q)}`],
          br(`${nf(1 - z.p)} × ${nf(z.r)} = ${nf(z.b)}`, `${nf(z.a)} + ${nf(z.b)} = ${nf(z.t)}`, `{${nf(z.b)}|${nf(z.t)}} ${eg(q)} ${nf(an_(q))}`)
        );
      },
      () => {
        const z = lot(),
          n = 1000;
        return X(
          `Une salle accueille ${nf(n)} personnes. L'arbre donne la répartition. Prévoir le nombre de personnes qui réalisent B, puis le nombre de celles qui réalisent aussi A.`,
          (f?: any) => [`Personnes qui réalisent B : ${f(rnd(z.t * n))}`, `Parmi elles, personnes qui réalisent A : ${f(rnd(z.a * n))}`],
          br(`P(B) = ${nf(z.t)}, donc ${nf(z.t)} × ${nf(n)} = ${nf(z.t * n)}`, `P(A ∩ B) = ${nf(z.a)}, donc ${nf(z.a)} × ${nf(n)} = ${nf(z.a * n)}`),
          [],
          { fig: arbAB(z.p, z.q, z.r) }
        );
      },
      () => {
        const p = pick([0.4, 0.5, 0.6]),
          q = pick([0.2, 0.3, 0.7]),
          r = pick([0.1, 0.5, 0.8]),
          t = v4(p * q + (1 - p) * r);
        return X(
          `On sait que P(A) = ${nf(p)}, P[A](B) = ${nf(q)} et P(B) = ${nf(t)}. Retrouver P(¬A ∩ B), puis P[¬A](B).`,
          (f?: any) => [
            `P(A ∩ B) = ${f(v4(p * q))}`,
            `P(¬A ∩ B) = ${f(t)} − ${f(v4(p * q))} = ${f(v4((1 - p) * r))}`,
            `P[¬A](B) = {${f(v4((1 - p) * r))}|${f(rnd(1 - p, 2))}} = ${f(r)}`
          ],
          br(`${nf(p)} × ${nf(q)} = ${nf(p * q)}`, `${nf(t)} − ${nf(p * q)} = ${nf((1 - p) * r)}`, `{${nf((1 - p) * r)}|${nf(1 - p)}} = ${nf(r)}`)
        );
      },
      () => {
        const z = pick([
            [0.1, 0.9, 0.05],
            [0.05, 0.8, 0.1],
            [0.02, 0.9, 0.05],
            [0.05, 0.9, 0.02]
          ]),
          a = v4(z[0] * z[1]),
          b = v4((1 - z[0]) * z[2]),
          q = a / (a + b);
        return X(
          `Un détecteur de fumée équipe des logements. Un soir donné, il y a de la fumée (F) avec la probabilité ${nf(z[0])}. Le détecteur sonne (S) dans ${P100(z[1])} % des cas quand il y a de la fumée, et dans ${P100(z[2])} % des cas quand il n'y en a pas. Calculer P[S](F).`,
          (f?: any) => [`P(F ∩ S) = ${f(a)}`, `P(S) = ${f(v4(a + b))}`, `P[S](F) ${eg(q)} ${f(an_(q))}${arr(q)}`],
          br(
            `${nf(z[0])} × ${nf(z[1])} = ${nf(a)}`,
            `${nf(a)} + ${nf(1 - z[0])} × ${nf(z[2])} = ${nf(a + b)}`,
            `{${nf(a)}|${nf(a + b)}} ${eg(q)} ${nf(an_(q))}`
          )
        );
      },
      () => {
        const [q, r, w] = pick([
          [
            'P[B](A)',
            'On connaît B et on cherche la probabilité de A',
            ['On connaît A et on cherche la probabilité de B', 'On cherche la probabilité de A et B']
          ],
          [
            'P[A](B)',
            'On connaît A et on cherche la probabilité de B',
            ['On connaît B et on cherche la probabilité de A', 'On cherche la probabilité de A ou B']
          ]
        ]);
        return C(
          `Un arbre commence par A, puis se poursuit par B. Que signifie ${q} ?`,
          r,
          w,
          q === 'P[A](B)' ? 'P[A](B) se lit directement sur une branche.' : "P[B](A) ne se lit pas sur l'arbre : on calcule {P(A ∩ B)|P(B)}."
        );
      }
    ],
    {
      v: [
        'P(B) = P(A ∩ B) + P(¬A ∩ B)',
        'Pour calculer P(B), on additionne les chemins qui mènent à B.',
        'P[B](A) = {P(A ∩ B)|P(B)}',
        "On multiplie le long d'un chemin, puis on additionne les chemins."
      ],
      f: [
        ['P(B) = P[A](B) + P[¬A](B)', 'On additionne les probabilités des chemins, pas celles des branches.'],
        ['P[B](A) se lit directement sur un arbre qui commence par A.', "L'arbre donne P[A](B). Il faut calculer P[B](A)."],
        ["On additionne le long d'un chemin, puis on multiplie les chemins.", "C'est l'inverse : on multiplie, puis on additionne."],
        ['P[B](A) = {P(B)|P(A ∩ B)}', "P(B) s'écrit en bas de la fraction."]
      ],
      r: [
        ['P(A ∩ B)', "Probabilité d'un chemin"],
        ['P(B)', 'Somme de deux chemins'],
        ['P[A](B)', 'Probabilité lue sur une branche'],
        ['P[B](A)', 'Quotient de P(A ∩ B) par P(B)']
      ],
      o: [
        'Repérer les chemins qui mènent à B.',
        'Multiplier les probabilités le long de chaque chemin.',
        'Additionner les résultats pour obtenir P(B).',
        'Diviser P(A ∩ B) par P(B) pour obtenir P[B](A).'
      ]
    }
  );

  serie(
    'sqTc',
    'Indépendance',
    [
      () => {
        const a = R(2, 8) / 10,
          b = R(2, 8) / 10;
        return N(
          `A et B sont indépendants. On sait que P(A) = ${nf(a)} et P(B) = ${nf(b)}. Calculer P(A ∩ B).`,
          v4(a * b),
          `P(A) × P(B) = ${nf(a)} × ${nf(b)} = ${nf(a * b)}`
        );
      },
      () => {
        const b = R(15, 85) / 100,
          o = R(0, 1),
          q = o ? b : rnd(b + (b > 0.5 ? -0.1 : 0.1), 2);
        return C(
          `On sait que P(B) = ${nf(b)} et P[A](B) = ${nf(q)}. Que peut-on conclure sur les événements A et B ?`,
          o ? 'Ils sont indépendants, car P[A](B) = P(B)' : 'Ils ne sont pas indépendants, car P[A](B) ≠ P(B)',
          [
            o ? 'Ils ne sont pas indépendants, car P[A](B) ≠ P(B)' : 'Ils sont indépendants, car P[A](B) = P(B)',
            'Ils sont incompatibles, car P[A](B) = 0'
          ],
          o
            ? 'Savoir que A est réalisé ne change pas la probabilité de B.'
            : `La probabilité de B passe de ${nf(b)} à ${nf(q)} quand on sait que A est réalisé.`
        );
      },
      () => {
        const [t, o, w] = pick([
          ['On lance un dé, puis une pièce', 1, "Le résultat du dé n'a aucune influence sur la pièce."],
          ['On tire un jeton dans un sac, on le garde, puis on tire un deuxième jeton dans le même sac', 0, 'Il manque un jeton au deuxième tirage.'],
          ['On tire une boule, on la remet dans le sac, puis on tire une deuxième boule', 1, 'Le contenu du sac est le même aux deux tirages.'],
          ["On prend deux bonbons, l'un après l'autre, dans un paquet et on les mange", 0, 'Il reste un bonbon de moins au deuxième tirage.']
        ]);
        return C(
          `${t}. Que peut-on dire des deux épreuves ?`,
          o
            ? 'Elles sont indépendantes : la première ne change pas les probabilités de la seconde'
            : 'Elles ne sont pas indépendantes : la première change les probabilités de la seconde',
          [
            o
              ? 'Elles ne sont pas indépendantes : la première change les probabilités de la seconde'
              : 'Elles sont indépendantes : la première ne change pas les probabilités de la seconde',
            'Elles donnent forcément le même résultat'
          ],
          w
        );
      },
      () => {
        const p = pick([0.2, 0.3, 0.4, 0.5, 0.6]);
        return X(
          `Une épreuve réussit avec la probabilité ${nf(p)}. On la répète deux fois, de façon indépendante. Calculer la probabilité de réussir deux fois.`,
          (f?: any) => [`${f(p)} × ${f(p)} = ${f(v4(p * p))}`],
          `${nf(p)} × ${nf(p)} = ${nf(p * p)}`
        );
      },
      () => {
        const p = pick([0.05, 0.12, 0.2, 0.36, 0.49]);
        return N(
          `La probabilité qu'aucun train ne soit en retard est ${nf(p)}. Calculer la probabilité qu'au moins un train soit en retard.`,
          rnd(1 - p, 2),
          `1 − ${nf(p)} = ${nf(1 - p)}`
        );
      }
    ],
    [
      () => {
        const [a, b] = pick([
            [0.4, 0.5],
            [0.2, 0.6],
            [0.3, 0.5],
            [0.6, 0.7]
          ]),
          o = R(0, 1),
          i = o ? v4(a * b) : v4(a * b + 0.05);
        return X(
          `On sait que P(A) = ${nf(a)}, P(B) = ${nf(b)} et P(A ∩ B) = ${nf(i)}. Les événements A et B sont-ils indépendants ?`,
          (f?: any) => [`P(A) × P(B) = ${f(v4(a * b))}`, `A et B ${oN(f, o ? 'sont' : 'ne sont pas', ['sont', 'ne sont pas'])} indépendants.`],
          o ? `${nf(a)} × ${nf(b)} = ${nf(a * b)} = P(A ∩ B)` : `${nf(a)} × ${nf(b)} = ${nf(a * b)}, ce qui est différent de ${nf(i)}.`
        );
      },
      () => {
        const p = pick([0.7, 0.8, 0.9, 0.6]),
          n = R(2, 3);
        return X(
          `Un élève répond juste à une question avec la probabilité ${nf(p)}. Ses réponses sont indépendantes. Il répond à ${n} questions. Calculer la probabilité qu'il se trompe au moins une fois.`,
          (f?: any) => [`Toutes les réponses justes : ${f(v4(p ** n))}`, `Au moins une erreur : 1 − ${f(v4(p ** n))} = ${f(v4(1 - p ** n))}`],
          br(`${Array.from({ length: n }, () => nf(p)).join(' × ')} = ${nf(v4(p ** n))}`, `1 − ${nf(v4(p ** n))} = ${nf(v4(1 - p ** n))}`)
        );
      },
      () => {
        const [n, r] = pick([
          [5, 3],
          [6, 4],
          [8, 3],
          [10, 4],
          [10, 7]
        ]);
        return X(
          `Un sac contient ${n} boules, dont ${r} rouges. On tire deux boules, l'une après l'autre et sans remise. Calculer la probabilité d'obtenir deux boules rouges.`,
          (f?: any) => [`P = ${fq(f, r, n)} × ${fq(f, r - 1, n - 1)} = ${fq(f, r * (r - 1), n * (n - 1))}`],
          `Après une boule rouge, il reste ${r - 1} boule${r > 2 ? 's rouges' : ' rouge'} sur ${n - 1}.`
        );
      },
      () => {
        const [n, r] = pick([
            [5, 2],
            [10, 3],
            [10, 6],
            [5, 4],
            [10, 7]
          ]),
          p = r / n;
        return X(
          `Un sac contient ${n} boules, dont ${r} rouges. On tire deux boules, l'une après l'autre et avec remise. Calculer la probabilité d'obtenir deux boules rouges.`,
          (f?: any) => [`Probabilité d'une boule rouge à chaque tirage : ${f(p)}`, `P = ${f(v4(p * p))}`],
          br(`{${r}|${n}} = ${nf(p)}`, `${nf(p)} × ${nf(p)} = ${nf(p * p)}`)
        );
      },
      () => {
        const p = pick([0.5, 0.2, 0.3]),
          q = pick([0.4, 0.6, 0.1]);
        return X(
          "A et B sont indépendants. Calculer la probabilité qu'un seul des deux événements se produise.",
          (f?: any) => [`P(A ∩ ¬B) = ${f(v4(p * (1 - q)))}`, `P(¬A ∩ B) = ${f(v4((1 - p) * q))}`, `Somme : ${f(v4(p * (1 - q) + (1 - p) * q))}`],
          br(
            `${nf(p)} × ${nf(1 - q)} = ${nf(p * (1 - q))}`,
            `${nf(1 - p)} × ${nf(q)} = ${nf((1 - p) * q)}`,
            `La somme est ${nf(p * (1 - q) + (1 - p) * q)}.`
          ),
          [],
          { fig: arbAB(p, q, q) }
        );
      }
    ],
    [
      () => {
        const a = pick([0.2, 0.4, 0.5]),
          b = pick([0.3, 0.6, 0.7]);
        return X(
          `A et B sont indépendants. On sait que P(A) = ${nf(a)} et P(A ∩ B) = ${nf(v4(a * b))}. Calculer P(B).`,
          (f?: any) => [`P(B) = {${f(v4(a * b))}|${f(a)}} = ${f(b)}`],
          `P(A) × P(B) = ${nf(a * b)}, donc P(B) = {${nf(a * b)}|${nf(a)}} = ${nf(b)}`
        );
      },
      () => {
        const a = pick([0.4, 0.5, 0.6]),
          b = pick([0.3, 0.2, 0.7]),
          i = v4(a * b);
        return X(
          `A et B sont indépendants. On sait que P(A) = ${nf(a)} et P(B) = ${nf(b)}. Calculer P(A ∪ B).`,
          (f?: any) => [`P(A ∩ B) = ${f(i)}`, `P(A ∪ B) = ${f(a)} + ${f(b)} − ${f(i)} = ${f(v4(a + b - i))}`],
          br(`${nf(a)} × ${nf(b)} = ${nf(i)}`, `${nf(a)} + ${nf(b)} − ${nf(i)} = ${nf(a + b - i)}`)
        );
      },
      () => {
        const p = pick([0.1, 0.2, 0.3]),
          n = 3;
        return C(
          `Une alarme reste muette avec la probabilité ${nf(p)}. On installe trois alarmes indépendantes. Quelle est la probabilité qu'au moins une alarme fonctionne ?`,
          nf(v4(1 - p ** n)),
          [nf(rnd(1 - p, 2)), nf(rnd(1 - 3 * p, 2))].filter((v?: any) => v !== nf(v4(1 - p ** n))),
          `Aucune ne fonctionne : ${nf(p)} × ${nf(p)} × ${nf(p)} = ${nf(v4(p ** 3))}. Au moins une fonctionne : 1 − ${nf(v4(p ** 3))} = ${nf(v4(1 - p ** 3))}.`
        );
      },
      () => {
        const [n, r] = pick([
            [10, 4],
            [10, 3],
            [5, 2],
            [8, 5]
          ]),
          b = n - r;
        return X(
          `Un sac contient ${n} jetons : ${r} rouges et ${b} bleus. On tire deux jetons sans remise. Calculer la probabilité d'obtenir un jeton rouge, puis un jeton bleu.`,
          (f?: any) => [`P = ${fq(f, r, n)} × ${fq(f, b, n - 1)} = ${fq(f, r * b, n * (n - 1))}`],
          `Après le jeton rouge, il reste ${b} jetons bleus sur ${n - 1}.`
        );
      },
      () => {
        const k = R(3, 6);
        return C(
          `Une pièce équilibrée vient de donner ${k} fois de suite « pile ». Un joueur affirme : « La prochaine fois, ce sera sûrement face. » A-t-il raison ?`,
          "Non, la probabilité d'obtenir « face » est toujours 0,5",
          ['Oui, car « face » est en retard', 'Non, « pile » est maintenant plus probable'],
          'Les lancers sont indépendants : la pièce ne garde aucun souvenir des lancers précédents.'
        );
      }
    ],
    {
      v: [
        'Si A et B sont indépendants, alors P[A](B) = P(B).',
        'Si A et B sont indépendants, alors P(A ∩ B) = P(A) × P(B).',
        'Avec remise, deux tirages successifs sont indépendants.',
        'Le contraire de « au moins un » est « aucun ».'
      ],
      f: [
        ['Deux événements incompatibles sont toujours indépendants.', "Si l'un se produit, l'autre devient impossible : sa probabilité change."],
        ['Sans remise, deux tirages successifs sont indépendants.', 'Le contenu change après le premier tirage.'],
        ['Après trois « pile » de suite, « face » devient plus probable.', 'Les lancers sont indépendants : la probabilité reste 0,5.'],
        ['P(A ∩ B) = P(A) × P(B) est vrai pour tous les événements.', "C'est vrai seulement si A et B sont indépendants."]
      ],
      r: [
        ['Événements indépendants', "L'un ne change pas la probabilité de l'autre"],
        ['Événements incompatibles', 'Ils ne se produisent jamais ensemble'],
        ['Tirage avec remise', 'Le contenu ne change pas'],
        ['Tirage sans remise', 'Le contenu change'],
        ['Contraire de « au moins un »', 'Aucun']
      ],
      o: ["Décrire l'événement contraire : « aucun ».", 'Multiplier les probabilités de chaque épreuve.', 'Soustraire le résultat à 1.']
    }
  );

  /* ----- problèmes ----- */
  pbSq('x_festivalT', "Prévoir les repas d'un self", '🍽️', 'terminale', 1, () => {
    const p = pick([0.4, 0.6]),
      q = pick([0.7, 0.8, 0.9]),
      r = pick([0.1, 0.2]),
      a = v4(p * q),
      b = v4((1 - p) * r),
      n = 5000;
    return [
      `Un self sert ${nf(n)} clients par mois. ${P100(p)} % des clients prennent un dessert (D). Parmi eux, ${P100(q)} % prennent aussi un café (C). Parmi les autres clients, ${P100(r)} % prennent un café. On choisit un client au hasard.`,
      X(
        "Traduire l'énoncé par des probabilités.",
        (f?: any) => [`P(D) = ${f(p)}`, `P[D](C) = ${f(q)}`, `P[¬D](C) = ${f(r)}`],
        br(`${P100(p)} % = ${nf(p)}`, `${P100(q)} % = ${nf(q)}`, `${P100(r)} % = ${nf(r)}`),
        ['« Parmi eux » annonce une probabilité conditionnelle.']
      ),
      X(
        'Calculer les probabilités des deux chemins qui mènent à C.',
        (f?: any) => [`P(D ∩ C) = ${f(a)}`, `P(¬D ∩ C) = ${f(b)}`],
        br(`${nf(p)} × ${nf(q)} = ${nf(a)}`, `${nf(1 - p)} × ${nf(r)} = ${nf(b)}`),
        ['Multiplier les probabilités le long de chaque chemin.'],
        { fig: arbP(['D', barS('D')], [nf(p), nf(1 - p)], ['C', barS('C'), 'C', barS('C')], [nf(q), nf(1 - q), nf(r), nf(1 - r)]) }
      ),
      N('Calculer P(C).', v4(a + b), `${nf(a)} + ${nf(b)} = ${nf(a + b)}`, ['Additionner les deux chemins.']),
      N('Prévoir le nombre de cafés servis pendant le mois.', rnd((a + b) * n), `${nf(a + b)} × ${nf(n)} = ${nf((a + b) * n)}`, [
        'Multiplier la probabilité par le nombre de clients.'
      ])
    ];
  });
  pbSq('x_testT', 'Interpréter un test de dépistage', '🧪', 'terminale', 3, () => {
    const p = pick([0.02, 0.05, 0.1]),
      q = 0.9,
      r = pick([0.05, 0.1]),
      a = v4(p * q),
      b = v4((1 - p) * r),
      t = v4(a + b),
      k = a / t;
    return [
      `Pendant une épidémie, ${P100(p)} % des habitants d'une ville sont malades (M). Un test rapide est positif (T) pour ${P100(q)} % des malades. Il est aussi positif, par erreur, pour ${P100(r)} % des personnes qui ne sont pas malades.`,
      X(
        "On choisit un habitant au hasard. Calculer la probabilité qu'il soit malade et que son test soit positif.",
        (f?: any) => [`P(M ∩ T) = ${f(p)} × ${f(q)} = ${f(a)}`],
        `${nf(p)} × ${nf(q)} = ${nf(a)}`,
        ['Multiplier les probabilités le long du chemin M puis T.'],
        { fig: arbP(['M', barS('M')], [nf(p), nf(1 - p)], ['T', barS('T'), 'T', barS('T')], [nf(q), nf(1 - q), nf(r), nf(1 - r)]) }
      ),
      X(
        'Calculer la probabilité que son test soit positif.',
        (f?: any) => [`P(¬M ∩ T) = ${f(b)}`, `P(T) = ${f(t)}`],
        br(`${nf(1 - p)} × ${nf(r)} = ${nf(b)}`, `${nf(a)} + ${nf(b)} = ${nf(t)}`),
        ['Deux chemins mènent à un test positif.']
      ),
      X(
        "Le test d'un habitant est positif. Calculer la probabilité qu'il soit vraiment malade.",
        (f?: any) => [`P[T](M) ${eg(k)} ${f(an_(k))}${arr(k)}`],
        `{${nf(a)}|${nf(t)}} ${eg(k)} ${nf(an_(k))}`,
        ["L'événement connu est T : P(T) s'écrit en bas."]
      ),
      C(
        'Comment expliquer ce résultat ?',
        'Les personnes non malades sont beaucoup plus nombreuses, donc les erreurs du test le sont aussi',
        ['Le test ne détecte presque jamais les malades', 'Le calcul est faux : la probabilité devrait être 0,9'],
        `P[M](T) = 0,9, mais P[T](M) ${eg(k)} ${nf(an_(k))}. Même si le pourcentage d'erreur est faible, il s'applique à ${P100(1 - p)} % des habitants.`,
        ['Comparer le nombre de malades et le nombre de personnes non malades.']
      )
    ];
  });
  pbSq('x_busT', 'Comparer deux trajets', '🚌', 'terminale', 2, () => {
    const p = pick([0.3, 0.4, 0.6]),
      q = pick([0.2, 0.3]),
      r = pick([0.05, 0.1]),
      a = v4(p * q),
      b = v4((1 - p) * r),
      t = v4(a + b),
      k = a / t;
    return [
      `Pour aller au lycée, un élève prend le bus (B) dans ${P100(p)} % des cas. Sinon, il vient à vélo. Il arrive en retard (R) dans ${P100(q)} % des trajets en bus et dans ${P100(r)} % des trajets à vélo.`,
      X(
        "Compléter les probabilités de l'arbre.",
        (f?: any) => [`P(¬B) = ${f(rnd(1 - p, 2))}`, `P[B](R) = ${f(q)}`, `P[¬B](R) = ${f(r)}`],
        br(`1 − ${nf(p)} = ${nf(1 - p)}`, `${P100(q)} % = ${nf(q)}`, `${P100(r)} % = ${nf(r)}`),
        ['¬B correspond aux trajets à vélo.']
      ),
      X(
        "Calculer la probabilité que l'élève arrive en retard.",
        (f?: any) => [`P(B ∩ R) = ${f(a)}`, `P(¬B ∩ R) = ${f(b)}`, `P(R) = ${f(t)}`],
        br(`${nf(p)} × ${nf(q)} = ${nf(a)}`, `${nf(1 - p)} × ${nf(r)} = ${nf(b)}`, `${nf(a)} + ${nf(b)} = ${nf(t)}`),
        ['Deux chemins mènent à un retard.'],
        { fig: arbP(['B', barS('B')], [nf(p), nf(1 - p)], ['R', barS('R'), 'R', barS('R')], [nf(q), nf(1 - q), nf(r), nf(1 - r)]) }
      ),
      X(
        "L'élève est en retard. Calculer la probabilité qu'il ait pris le bus.",
        (f?: any) => [`P[R](B) ${eg(k)} ${f(an_(k))}${arr(k)}`],
        `{${nf(a)}|${nf(t)}} ${eg(k)} ${nf(an_(k))}`,
        ["L'événement connu est R."]
      ),
      C(
        'Les événements B et R sont-ils indépendants ?',
        "Non, car la probabilité d'être en retard dépend du moyen de transport",
        ['Oui, car un retard est dû au hasard', 'Oui, car les deux événements peuvent se produire ensemble'],
        `P[B](R) = ${nf(q)} et P[¬B](R) = ${nf(r)} sont différentes.`,
        ["Comparer la probabilité d'un retard en bus et à vélo."]
      )
    ];
  });
  pbSq('x_reveilT', 'Être sûr de se réveiller', '⏰', 'terminale', 2, () => {
    const p = pick([0.1, 0.2]),
      n = 3;
    return [
      `Une personne n'entend pas la sonnerie de son réveil avec la probabilité ${nf(p)}. Avant un examen, elle programme plusieurs sonneries. On considère que les sonneries sont indépendantes.`,
      N("Calculer la probabilité qu'elle n'entende aucune des deux premières sonneries.", v4(p * p), `${nf(p)} × ${nf(p)} = ${nf(p * p)}`, [
        'Les épreuves sont indépendantes : multiplier.'
      ]),
      N("Calculer la probabilité qu'elle entende au moins une des deux premières sonneries.", v4(1 - p * p), `1 − ${nf(p * p)} = ${nf(1 - p * p)}`, [
        "Utiliser l'événement contraire."
      ]),
      X(
        'Elle ajoute une troisième sonnerie. Refaire les deux calculs.',
        (f?: any) => [`Aucune sonnerie entendue : ${f(v4(p ** 3))}`, `Au moins une sonnerie entendue : ${f(v4(1 - p ** 3))}`],
        br(`${nf(p)} × ${nf(p)} × ${nf(p)} = ${nf(v4(p ** 3))}`, `1 − ${nf(v4(p ** 3))} = ${nf(v4(1 - p ** 3))}`),
        ['Multiplier trois probabilités égales.']
      ),
      C(
        "Les sonneries se suivent à une minute d'intervalle et la personne porte des bouchons d'oreilles. L'hypothèse d'indépendance est-elle encore réaliste ?",
        "Non, car une même cause empêche d'entendre toutes les sonneries",
        ['Oui, car les sonneries sont différentes', 'Oui, car la probabilité est faible'],
        "Si les bouchons empêchent d'entendre la première sonnerie, ils empêchent sans doute d'entendre les suivantes.",
        ['Se demander si une sonnerie non entendue donne une information sur la suivante.']
      )
    ];
  });
  pbSq('x_archerT', 'Réussir deux tirs', '🏹', 'terminale', 2, () => {
    const p = pick([0.6, 0.7, 0.8]),
      q = pick([0.5, 0.4]),
      i = v4(p * q),
      z = v4((1 - p) * (1 - q));
    return [
      `Deux archers tirent chacun une flèche. L'archer A touche la cible avec la probabilité ${nf(p)} et l'archer B avec la probabilité ${nf(q)}. Leurs tirs sont indépendants. On note A : « l'archer A touche la cible » et B : « l'archer B touche la cible ».`,
      N('Calculer la probabilité que les deux archers touchent la cible.', i, `${nf(p)} × ${nf(q)} = ${nf(i)}`, ['A et B sont indépendants.'], {
        fig: arbAB(p, q, q)
      }),
      X(
        "Calculer la probabilité qu'aucun archer ne touche la cible.",
        (f?: any) => [`${f(rnd(1 - p, 2))} × ${f(rnd(1 - q, 2))} = ${f(z)}`],
        `${nf(1 - p)} × ${nf(1 - q)} = ${nf(z)}`,
        ['Suivre le chemin ¬A puis ¬B.']
      ),
      N('Calculer la probabilité que la cible soit touchée au moins une fois.', v4(1 - z), `1 − ${nf(z)} = ${nf(1 - z)}`, [
        "Le contraire est « la cible n'est pas touchée »."
      ]),
      X(
        'Retrouver ce résultat avec la formule de la réunion.',
        (f?: any) => [`P(A ∪ B) = ${f(p)} + ${f(q)} − ${f(i)} = ${f(v4(p + q - i))}`],
        `${nf(p)} + ${nf(q)} − ${nf(i)} = ${nf(p + q - i)}`,
        ['P(A ∪ B) = P(A) + P(B) − P(A ∩ B)']
      )
    ];
  });

  SEQ['terminale:3'] = {
    controle: controleT,
    seuil: 15,
    rappels: rappelsT,
    pb: { arbre: 'x_festivalT x_testT x_busT', l_indep: 'x_reveilT x_archerT' },
    parties: [
      { t: 'Les arbres pondérés', ic: '🌳', b: t1, ids: ['arbre'], x: 'sqTa', e0: 0 },
      { t: 'La probabilité totale', ic: '☔', b: t2, ids: ['arbre'], x: 'sqTb', e0: 2 },
      { t: "L'indépendance", ic: '🎯', b: t3, ids: ['l_indep'], x: 'sqTc', e0: 4 }
    ]
  };
}
