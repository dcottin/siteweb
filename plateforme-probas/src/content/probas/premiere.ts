/* Contenu migré depuis Maths en série (src/probas1.js) par scripts/migrer-sources.mjs. Textes pédagogiques inchangés. */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { R, nf, rnd, X, N, C, D, H, ACT_, SIT, EXO, AN, br, FR, K, CL, fg, tt, SEQ, pick, shuffle } from '../runtime';
import { v4, an_, eg, croise, bande, serie, pbSq, oN } from './outils';
/* =================== PREMIÈRE · Probabilités : une journée au parc d'attractions =================== */

export function chargerPremiere(): void {
  const barA: any[] = ['Moins de 12 ans', '12 à 17 ans', '18 à 59 ans', '60 ans et plus'];
  /* diagramme de deux ensembles : v = [A seul, les deux, B seul, aucun], h = zones colorées (0 à 3), n = noms */
  const venn = (v?: any, h: any = [], n: any = ['G', 'R']) => {
    const L = 'M170 40 A60 60 0 0 1 170 132 A60 60 0 0 1 170 40',
      o = (k?: any) => (h.includes(k) ? 0.85 : 0);
    return fg(
      172,
      `<rect x="16" y="6" width="308" height="160" rx="12" fill="${h.includes(3) ? CL[4] : '#fff'}" stroke="${K[5]}" stroke-width="2.5"/>` +
        `<circle cx="131" cy="86" r="60" fill="${h.includes(0) ? CL[1] : '#fff'}"/><circle cx="209" cy="86" r="60" fill="${h.includes(2) ? CL[2] : '#fff'}"/><path d="${L}" fill="${h.includes(1) ? CL[3] : '#fff'}"/>` +
        `<circle cx="131" cy="86" r="60" fill="none" stroke="${K[1]}" stroke-width="3"/><circle cx="209" cy="86" r="60" fill="none" stroke="${K[2]}" stroke-width="3"/>` +
        tt(62, 34, n[0], K[1], 20) +
        tt(278, 34, n[1], K[2], 20) +
        tt(110, 92, v[0], v[0] === '?' ? K[4] : K[1], 18) +
        tt(170, 92, v[1], v[1] === '?' ? K[4] : K[3], 18) +
        tt(230, 92, v[2], v[2] === '?' ? K[4] : K[2], 18) +
        (v[3] === '' ? '' : tt(296, 154, v[3], v[3] === '?' ? K[4] : K[0], 18)),
      `Diagramme des événements ${n[0]} et ${n[1]}`
    );
  };
  const tabG = (a: any = [40, 80, 120], b: any = [50, 30, 80], c: any = [90, 110, 200]) =>
    croise(
      ['R', '¬R', 'Total'],
      [
        ['G', ...a],
        ['¬G', ...b],
        ['Total', ...c]
      ]
    );
  const tabJ = (a: any = [60, 20, 80], b: any = [60, 60, 120], c: any = [120, 80, 200]) =>
    croise(
      ['G', '¬G', 'Total'],
      [
        ['J', ...a],
        ['¬J', ...b],
        ['Total', ...c]
      ]
    );
  const fq = (f?: any, a?: any, b?: any) => `{${f(a)}|${f(b)}}`;
  /* tableau croisé tiré au hasard : effectif total t, renvoie les cases */
  const cas = () => {
    const t = pick([50, 100, 200]),
      u = t / 50,
      ab = R(4, 9) * u,
      a_ = R(5, 11) * u,
      b_ = R(6, 12) * u;
    return { t, ab, anb: a_, nab: b_, nn: t - ab - a_ - b_, a: ab + a_, b: ab + b_ };
  };

  /* ----- rappels ----- */
  const rappelsP: any[] = [
    {
      t: 'Calculer une probabilité',
      an: 'q_proba',
      b: () => {
        const t = pick([20, 25, 50]),
          a = R(3, 9);
        return [
          D('rap', "Rappel · Probabilité d'un événement", [
            "Quand toutes les issues ont la même chance, la probabilité d'un événement est le quotient du nombre d'issues favorables par le nombre total d'issues.",
            'Une probabilité est toujours comprise entre 0 et 1.'
          ]),
          X(
            `Un sac contient ${t} jetons, dont ${a} jetons verts. On tire un jeton au hasard. Calculer la probabilité d'obtenir un jeton vert.`,
            (f?: any) => [`P(« vert ») = ${fq(f, a, t)} = ${f(v4(a / t))}`],
            `${a} jetons verts sur ${t} jetons : {${a}|${t}} = ${nf(a / t)}`,
            ['Les issues favorables sont les jetons verts.']
          )
        ];
      }
    },
    {
      t: "Passer d'une écriture à une autre",
      an: 'b_ecritures',
      b: () => {
        const [a, b] = pick([
          [3, 20],
          [7, 25],
          [9, 50],
          [13, 20],
          [11, 25]
        ]);
        return [
          D('rap', 'Rappel · Fraction, nombre décimal, pourcentage', [
            'On divise le numérateur par le dénominateur pour obtenir le nombre décimal.',
            'On multiplie le nombre décimal par 100 pour obtenir le pourcentage.',
            '{3|4} = 0,75 = 75 %'
          ]),
          X(
            `Écrire {${a}|${b}} sous forme décimale, puis en pourcentage.`,
            (f?: any) => [`{${a}|${b}} = ${f(a / b)}`, `Cela correspond à ${f(rnd((a / b) * 100, 2))} %.`],
            br(`${a} divisé par ${b} donne ${nf(a / b)}.`, `${nf(a / b)} × 100 = ${nf((a / b) * 100)}`),
            ['Diviser le nombre du haut par le nombre du bas.']
          )
        ];
      }
    },
    {
      t: 'Compléter un tableau croisé',
      an: 'q_double',
      b: () => {
        const a = R(12, 25),
          b = R(8, 20),
          c = R(10, 24),
          d = R(9, 21);
        return [
          D('rap', 'Rappel · Le tableau croisé', [
            "Un *tableau croisé* répartit un groupe selon deux informations : l'une est lue en lignes, l'autre en colonnes.",
            "Le total d'une ligne ou d'une colonne est la somme de ses cases."
          ]),
          X(
            'Un cinéma compte ses spectateurs. Compléter le tableau.',
            (f?: any) => [
              croise(
                ['Avec popcorn', 'Sans popcorn', 'Total'],
                [
                  ['Après-midi', a, f(b), a + b],
                  ['Soir', f(c), d, f(c + d)],
                  ['Total', a + c, f(b + d), f(a + b + c + d)]
                ]
              )
            ],
            br(
              `Après-midi, sans popcorn : ${a + b} − ${a} = ${b}`,
              `Soir, avec popcorn : ${a + c} − ${a} = ${c}`,
              `Total du soir : ${c} + ${d} = ${c + d}`,
              `Total sans popcorn : ${b} + ${d} = ${b + d}`,
              `Total général : ${a + b} + ${c + d} = ${a + b + c + d}`
            ),
            ['Commencer par une ligne ou une colonne où il manque un seul nombre.']
          )
        ];
      }
    },
    {
      t: 'Additionner et soustraire des décimaux',
      an: 'decimaux',
      b: () => {
        const a = R(35, 60) / 100,
          b = R(20, 45) / 100,
          c = R(5, 18) / 100;
        return [
          D('rap', 'Rappel · Calculer avec des nombres décimaux', [
            'On ajoute les centièmes avec les centièmes et les dixièmes avec les dixièmes.',
            '0,6 + 0,35 = 0,60 + 0,35 = 0,95'
          ]),
          X(
            `Calculer ${nf(a)} + ${nf(b)} − ${nf(c)}.`,
            (f?: any) => [`${nf(a)} + ${nf(b)} = ${f(rnd(a + b, 2))}`, `${f(rnd(a + b, 2))} − ${nf(c)} = ${f(rnd(a + b - c, 2))}`],
            br(`${nf(a)} + ${nf(b)} = ${nf(a + b)}`, `${nf(a + b)} − ${nf(c)} = ${nf(a + b - c)}`),
            ['Écrire tous les nombres avec deux chiffres après la virgule.']
          )
        ];
      }
    },
    {
      t: 'Diviser deux nombres décimaux',
      an: 'c_divdec',
      b: () => {
        const [a, b] = pick([
          [0.12, 0.4],
          [0.18, 0.6],
          [0.35, 0.5],
          [0.06, 0.3],
          [0.32, 0.8],
          [0.1, 0.4]
        ]);
        return [
          D('rap', 'Rappel · Diviser par un nombre décimal', [
            'On ne change pas un quotient quand on multiplie le numérateur et le dénominateur par un même nombre.',
            '{0,15|0,3} = {15|30} = 0,5'
          ]),
          X(
            `Calculer {${nf(a)}|${nf(b)}}.`,
            (f?: any) => [`{${nf(a)}|${nf(b)}} = ${fq(f, rnd(a * 100), rnd(b * 100))} = ${f(v4(a / b))}`],
            br('On multiplie le numérateur et le dénominateur par 100.', `{${nf(a * 100)}|${nf(b * 100)}} = ${nf(a / b)}`),
            ['Multiplier les deux nombres par 100 pour ne plus avoir de virgule.']
          )
        ];
      }
    }
  ];
  const controleP: any[] = [
    [
      () => {
        const t = pick([20, 40, 50]),
          a = R(3, 15);
        return N(
          `Une boîte contient ${t} bonbons, dont ${a} à la menthe. On prend un bonbon au hasard. Quelle est la probabilité d'obtenir un bonbon à la menthe, sous forme décimale ?`,
          v4(a / t),
          `{${a}|${t}} = ${nf(a / t)}`
        );
      },
      () => {
        const p = R(8, 92) / 100;
        return N(
          `La probabilité d'un événement A est ${nf(p)}. Quelle est la probabilité de l'événement contraire ?`,
          rnd(1 - p, 2),
          `1 − ${nf(p)} = ${nf(1 - p)}`
        );
      },
      () => {
        const k = R(2, 5);
        return X(
          `On lance un dé équilibré à 6 faces. Calculer la probabilité d'obtenir un nombre inférieur ou égal à ${k}.`,
          (f?: any) => [`P = ${fq(f, k, 6)}`],
          `Les issues favorables sont les nombres de 1 à ${k} : il y en a ${k} sur 6.`
        );
      }
    ],
    [
      () => {
        const [a, b] = pick([
          [1, 4],
          [3, 5],
          [7, 20],
          [9, 25],
          [21, 50],
          [3, 8]
        ]);
        return N(`Écrire {${a}|${b}} sous forme décimale.`, v4(a / b), `${a} divisé par ${b} donne ${nf(a / b)}.`);
      },
      () => {
        const v = R(4, 97) / 100;
        return N(`Écrire le nombre ${nf(v)} en pourcentage.`, rnd(v * 100, 2), `${nf(v)} × 100 = ${nf(v * 100)}`, [], { unit: '%' });
      },
      () => {
        const v = pick([2.5, 7, 12.5, 4, 35, 62]);
        return N(`Écrire ${nf(v)} % sous forme décimale.`, v4(v / 100), `{${nf(v)}|100} = ${nf(v4(v / 100), 4)}`);
      }
    ],
    [
      () => {
        const a = R(10, 30),
          b = R(10, 30),
          c = R(10, 30),
          d = R(10, 30);
        return X(
          'Compléter le tableau.',
          (f?: any) => [
            croise(
              ['Oui', 'Non', 'Total'],
              [
                ['Jeunes', a, f(b), a + b],
                ['Adultes', c, d, f(c + d)]
              ]
            )
          ],
          br(`${a + b} − ${a} = ${b}`, `${c} + ${d} = ${c + d}`)
        );
      },
      () => {
        const a = R(10, 30),
          b = R(10, 30),
          c = R(10, 30),
          d = R(10, 30);
        return N(
          `Combien de personnes au total n'ont pas de voiture ?${croise(
            ['Voiture', 'Pas de voiture'],
            [
              ['Ville', a, b],
              ['Campagne', c, d]
            ]
          )}`,
          b + d,
          `${b} + ${d} = ${b + d}`
        );
      },
      () => {
        const a = R(10, 30),
          b = R(10, 30),
          c = R(10, 30),
          d = R(10, 30);
        return N(
          `Combien d'adultes ont choisi le ski ?${croise(
            ['Ski', 'Luge'],
            [
              ['Enfants', a, b],
              ['Adultes', c, d]
            ]
          )}`,
          c,
          `On lit la case au croisement de la ligne « Adultes » et de la colonne « Ski » : ${c}.`
        );
      }
    ],
    [
      () => {
        const a = R(21, 59) / 100,
          b = R(11, 39) / 100;
        return N(`Calculer ${nf(a)} + ${nf(b)}.`, rnd(a + b, 2), `${nf(a)} + ${nf(b)} = ${nf(a + b)}`);
      },
      () => {
        const a = R(5, 9) / 10,
          b = R(11, 45) / 100;
        return N(`Calculer ${nf(a)} − ${nf(b)}.`, rnd(a - b, 2), `${nf(a)} − ${nf(b)} = ${nf(a - b)}`);
      },
      () => {
        const a = R(11, 30) / 100,
          b = R(11, 30) / 100;
        return N(
          `Calculer 1 − ${nf(a)} − ${nf(b)}.`,
          rnd(1 - a - b, 2),
          br(`1 − ${nf(a)} = ${nf(1 - a)}`, `${nf(1 - a)} − ${nf(b)} = ${nf(1 - a - b)}`)
        );
      }
    ],
    [
      () => {
        const [a, b] = pick([
          [0.2, 0.5],
          [0.3, 0.6],
          [0.24, 0.4],
          [0.27, 0.9],
          [0.45, 0.5]
        ]);
        return X(
          'Calculer le quotient.',
          (f?: any) => [`{${nf(a)}|${nf(b)}} = ${f(v4(a / b))}`],
          `{${nf(a)}|${nf(b)}} = {${nf(a * 100)}|${nf(b * 100)}} = ${nf(a / b)}`
        );
      },
      () => {
        const [a, b] = pick([
          [0.12, 0.3],
          [0.14, 0.2],
          [0.36, 0.4],
          [0.05, 0.2]
        ]);
        return C(
          `Quelle fraction est égale à {${nf(a)}|${nf(b)}} ?`,
          `{${nf(a * 100)}|${nf(b * 100)}}`,
          [`{${nf(a * 100)}|${nf(b * 10)}}`, `{${nf(b * 100)}|${nf(a * 100)}}`],
          'On multiplie le numérateur et le dénominateur par 100.'
        );
      },
      () => {
        const b = pick([0.2, 0.4, 0.5]),
          q = pick([0.3, 0.6, 0.7, 0.9]),
          a = v4(b * q);
        return N(`Par quel nombre faut-il multiplier ${nf(b)} pour obtenir ${nf(a)} ?`, q, `{${nf(a)}|${nf(b)}} = ${nf(q)}`);
      }
    ]
  ];

  /* ----- 1. Probabilité d'un événement ----- */
  const p1 = () => {
    const B: any[] = [];
    B.push(
      H("1. Des issues qui n'ont pas la même chance"),
      SIT(
        "Chaque jour, un parc d'attractions tire au sort un visiteur, qui gagne une entrée gratuite. Aujourd'hui, 200 visiteurs participent. Le tableau donne leur répartition selon l'âge." +
          croise(['Moins de 12 ans', '12 à 17 ans', '18 à 59 ans', '60 ans et plus'], [['Effectif', 30, 50, 100, 20]], 'Âge'),
        { t: 'Le visiteur du jour' }
      ),
      X(
        "Calculer la probabilité que le visiteur tiré au sort appartienne à chaque tranche d'âge.",
        (f?: any) => [
          croise(['Moins de 12 ans', '12 à 17 ans', '18 à 59 ans', '60 ans et plus'], [['Probabilité', f(0.15), f(0.25), f(0.5), f(0.1)]], 'Âge')
        ],
        br('{30|200} = 0,15', '{50|200} = 0,25', '{100|200} = 0,5', '{20|200} = 0,1'),
        ['Diviser chaque effectif par le nombre total de visiteurs.']
      ),
      C(
        "On s'intéresse seulement à la tranche d'âge du gagnant. Les quatre issues ont-elles la même chance ?",
        'Non, la tranche « 18 à 59 ans » est la plus probable',
        ['Oui, car il y a quatre issues', 'Oui, car le gagnant est tiré au hasard'],
        'Les probabilités 0,15 ; 0,25 ; 0,5 et 0,1 sont différentes. Il y a plus de visiteurs de 18 à 59 ans.',
        ['Comparer les quatre probabilités du tableau.']
      ),
      X(
        'Additionner les quatre probabilités.',
        (f?: any) => [`0,15 + 0,25 + 0,5 + 0,1 = ${f(1)}`],
        "Le gagnant appartient forcément à l'une des quatre tranches d'âge : la somme des probabilités est 1.",
        ['Commencer par 0,15 + 0,25.']
      ),
      ACT_(
        "Bilan de l'activité",
        "Le tableau associe une probabilité à chaque issue. Il décrit complètement l'expérience aléatoire : on dit qu'il donne la *loi de probabilité*."
      ),
      D(
        'def',
        'Loi de probabilité',
        [
          "Donner la *loi de probabilité* d'une expérience, c'est associer {{une probabilité}} à {{chaque issue}}.",
          'La somme des probabilités de toutes les issues est {{égale à 1}}.'
        ],
        {
          f: () =>
            bande(
              [
                ['− de 12', 0.15, 1],
                ['12 à 17', 0.25, 2],
                ['18 à 59 ans', 0.5, 3],
                ['60 et +', 0.1, 4]
              ],
              'Répartition des probabilités : 0,15 ; 0,25 ; 0,5 ; 0,1'
            ),
          lg: 'La bande entière représente le total, 1.'
        }
      ),
      X(
        "On s'intéresse maintenant à la personne tirée au sort, et non à son âge. Calculer la probabilité de gagner pour chaque visiteur.",
        (f?: any) => [`Nombre d'issues : ${f(200)}`, `Probabilité de chaque issue : {${f(1)}|${f(200)}} = ${f(0.005)}`],
        'Chaque visiteur a une chance sur 200 : {1|200} = 0,005',
        ['Il y a maintenant une issue par visiteur.']
      ),
      D('def', 'Équiprobabilité', [
        'Il y a *équiprobabilité* quand toutes les issues ont {{la même probabilité}}.',
        'La probabilité de chaque issue est alors :',
        `<span class="form fx"><span class="nw">P =</span>${FR('1', "{{nombre total d'issues}}")}</span>`
      ])
    );

    B.push(
      H('2. Additionner les probabilités des issues'),
      ACT_('Le gagnant est-il mineur ?', "On note J l'événement « le gagnant a moins de 18 ans »."),
      C(
        "Quelles issues réalisent l'événement J ?",
        '« Moins de 12 ans » et « 12 à 17 ans »',
        ['« Moins de 12 ans » seulement', '« 12 à 17 ans » et « 18 à 59 ans »'],
        'Une personne de moins de 18 ans a moins de 12 ans, ou bien elle a de 12 à 17 ans.',
        ["Regarder l'âge maximal de chaque tranche."]
      ),
      X(
        'Calculer P(J) de deux façons.',
        (f?: any) => [`Avec les effectifs : {30 + 50|200} = {${f(80)}|200} = ${f(0.4)}`, `Avec les probabilités : 0,15 + ${f(0.25)} = ${f(0.4)}`],
        br('30 + 50 = 80 visiteurs, et {80|200} = 0,4', '0,15 + 0,25 = 0,4'),
        [
          'Avec les effectifs, compter tous les visiteurs de moins de 18 ans.',
          'Avec les probabilités, relire celles des deux issues qui réalisent J.'
        ]
      ),
      AN('r_loi'),
      D('prop', "Probabilité d'un événement", ["La probabilité d'un événement est {{la somme des probabilités}} des issues qui {{le réalisent}}."], {
        lg: 'P(J) = 0,15 + 0,25 = 0,4'
      })
    );
    {
      const c = pick([
          [
            'Une enquête donne le moyen de transport utilisé pour aller au lycée. On interroge un élève au hasard.',
            ['Bus', 'Voiture', 'Vélo', 'À pied'],
            "l'élève vient en bus ou en voiture",
            'Transport'
          ],
          [
            'Un glacier note le parfum choisi par ses clients. On choisit un client au hasard.',
            ['Vanille', 'Chocolat', 'Fraise', 'Citron'],
            'le client choisit la vanille ou le chocolat',
            'Parfum'
          ],
          [
            'Une plateforme de vidéo classe ses films par genre. On ouvre un film au hasard.',
            ['Comédie', 'Action', 'Animation', 'Horreur'],
            "le film est une comédie ou un film d'action",
            'Genre'
          ]
        ]),
        a = R(24, 38) / 100,
        b = R(15, 30) / 100,
        d = R(6, 14) / 100,
        z = rnd(1 - a - b - d, 2);
      B.push(
        EXO('Utiliser une loi de probabilité', c[0] + croise(c[1], [['Probabilité', nf(a), nf(b), '?', nf(d)]], c[3]), { an_: 'r_loi' }),
        X(
          'Calculer la probabilité manquante.',
          (f?: any) => [`1 − (${nf(a)} + ${nf(b)} + ${nf(d)}) = 1 − ${f(rnd(a + b + d, 2))} = ${f(z)}`],
          br(`${nf(a)} + ${nf(b)} + ${nf(d)} = ${nf(a + b + d)}`, `1 − ${nf(a + b + d)} = ${nf(z)}`),
          ['La somme de toutes les probabilités est égale à 1.']
        ),
        X(
          `On note A l'événement « ${c[2]} ». Calculer P(A).`,
          (f?: any) => [`P(A) = ${f(a)} + ${f(b)} = ${f(rnd(a + b, 2))}`],
          `P(A) = ${nf(a)} + ${nf(b)} = ${nf(a + b)}`,
          ["Repérer les deux issues qui réalisent l'événement A."]
        )
      );
    }

    B.push(
      H("3. L'événement contraire"),
      ACT_('Et si le gagnant est majeur ?', "L'événement contraire de J se note ¬J et se lit « J barre »."),
      X(
        'Décrire ¬J, puis calculer sa probabilité avec la loi de probabilité.',
        (f?: any) => [
          `¬J : « le gagnant a ${oN(f, '18 ans ou plus', ['moins de 18 ans', '18 ans ou plus', 'plus de 60 ans'])} »`,
          `P(¬J) = 0,5 + ${f(0.1)} = ${f(0.6)}`
        ],
        br('Le contraire de « moins de 18 ans » est « 18 ans ou plus ».', '0,5 + 0,1 = 0,6'),
        ['Chercher tous les cas où J ne se produit pas.', "Deux tranches d'âge réalisent ¬J."]
      ),
      X(
        'Comparer P(J) et P(¬J).',
        (f?: any) => [`P(J) + P(¬J) = 0,4 + 0,6 = ${f(1)}`, `P(¬J) = 1 − ${f(0.4)}`],
        'J et ¬J contiennent ensemble toutes les issues, donc P(J) + P(¬J) = 1.',
        ['Relire la valeur de P(J) calculée plus haut.']
      ),
      D(
        'prop',
        "Probabilité de l'événement contraire",
        ["L'événement contraire ¬A est formé de toutes les issues qui {{ne réalisent pas A}}.", '<span class="form">P(¬A) = {{1 − P(A)}}</span>'],
        { lg: "Cette formule est utile quand ¬A contient moins d'issues que A." }
      )
    );
    {
      const p: any[] = [0.05, 0.15, 0.2, 0.25, 0.2, 0.15],
        q = shuffle(p),
        k = R(1, 6);
      B.push(
        EXO(
          'Choisir le calcul le plus court',
          "Un dé est truqué. Ses faces n'ont pas toutes la même probabilité." +
            croise([1, 2, 3, 4, 5, 6], [['Probabilité', ...q.map((v?: any) => nf(v))]], 'Face')
        ),
        C(
          `On note A l'événement « ne pas obtenir ${k} ». Quel est le calcul le plus court pour trouver P(A) ?`,
          `1 − ${nf(q[k - 1])}`,
          [`${nf(q[k - 1])} − 1`, `{5|6}`],
          `L'événement contraire de A est « obtenir ${k} », de probabilité ${nf(q[k - 1])}. Le dé est truqué : la fraction {5|6} ne convient pas.`,
          ["Décrire l'événement contraire de A."]
        ),
        N('Calculer P(A).', rnd(1 - q[k - 1], 2), `P(A) = 1 − ${nf(q[k - 1])} = ${nf(1 - q[k - 1])}`, [
          'Effectuer la soustraction choisie à la question précédente.'
        ])
      );
    }
    return B;
  };

  /* ----- 2. Intersection et réunion ----- */
  const p2 = () => {
    const B: any[] = [];
    B.push(
      H('1. Combiner deux événements'),
      SIT(
        'Le parc interroge ses 200 visiteurs en fin de journée. 120 visiteurs ont fait le grand huit. 90 visiteurs ont fait la rivière. Le responsable veut savoir combien de visiteurs ont fait au moins une de ces deux attractions. Il calcule 120 + 90.',
        { t: 'Un calcul surprenant' }
      ),
      X(
        'Vérifier le calcul du responsable.',
        (f?: any) => [
          `120 + 90 = ${f(210)}`,
          `Ce résultat est ${oN(f, 'plus grand', ['plus petit', 'plus grand'])} que le nombre de visiteurs interrogés.`
        ],
        '210 &gt; 200 : le résultat est impossible.',
        ['Comparer le résultat au nombre de visiteurs interrogés.']
      ),
      C(
        "D'où vient l'erreur ?",
        'Les visiteurs qui ont fait les deux attractions sont comptés deux fois',
        ["Des visiteurs n'ont fait aucune attraction", 'Il fallait multiplier les deux nombres'],
        'Une personne qui a fait les deux attractions se trouve à la fois dans les 120 et dans les 90.',
        ['Imaginer une personne qui a fait le grand huit et la rivière. Dans quels nombres est-elle comptée ?']
      ),
      ACT_(
        'Une information de plus',
        "Le responsable apprend que 40 visiteurs ont fait les deux attractions. On note G l'événement « le visiteur a fait le grand huit » et R l'événement « le visiteur a fait la rivière »."
      ),
      X(
        'Dans ce diagramme, le cercle bleu représente G et le cercle orange représente R. Répartir les 200 visiteurs dans les quatre zones.',
        (f?: any) => [
          `Grand huit seulement : 120 − 40 = ${f(80)}`,
          `Rivière seulement : 90 − ${f(40)} = ${f(50)}`,
          `Au moins une des deux attractions : 80 + 40 + 50 = ${f(170)}`,
          `Aucune des deux : 200 − ${f(170)} = ${f(30)}`
        ],
        br('120 − 40 = 80', '90 − 40 = 50', '80 + 40 + 50 = 170', '200 − 170 = 30'),
        ['Les 40 visiteurs de la partie commune font partie des 120 et des 90.'],
        { fig: venn(['?', 40, '?', '?']) }
      ),
      AN('r_venn'),
      ACT_(
        'Donner un nom à chaque groupe',
        "Les 40 visiteurs placés dans la partie commune réalisent G et R en même temps : ils forment l'*intersection*. Les 170 visiteurs placés dans au moins un cercle forment la *réunion*."
      ),
      D(
        'def',
        'Intersection',
        [
          "L'*intersection* de A et de B est l'événement formé des issues qui réalisent {{A et B à la fois}}.",
          'Elle se note A ∩ B et se lit {{« A inter B »}}.'
        ],
        { f: () => venn(['', 40, '', ''], [1]), lg: 'G ∩ R : le visiteur a fait le grand huit et la rivière.' }
      ),
      D(
        'def',
        'Réunion',
        [
          "La *réunion* de A et de B est l'événement formé des issues qui réalisent {{au moins un des deux}} événements.",
          'Elle se note A ∪ B et se lit {{« A union B »}}.'
        ],
        { f: () => venn([80, 40, 50, ''], [0, 1, 2]), lg: 'G ∪ R : le visiteur a fait le grand huit, ou la rivière, ou les deux.' }
      ),
      X(
        'Les mêmes résultats peuvent être rangés dans un tableau croisé. Compléter le tableau.',
        (f?: any) => [tabG([f(40), f(80), 120], [f(50), f(30), f(80)], [90, f(110), 200])],
        br(
          'Case G et R : 40 visiteurs',
          'Case G et ¬R : 80 visiteurs',
          'Case ¬G et R : 50 visiteurs',
          'Case ¬G et ¬R : 30 visiteurs',
          'Totaux : 50 + 30 = 80 et 80 + 30 = 110'
        ),
        [
          "La ligne ¬G contient les visiteurs qui n'ont pas fait le grand huit.",
          'La case au croisement de la ligne G et de la colonne R contient les visiteurs qui ont fait les deux attractions.'
        ]
      )
    );

    B.push(
      H("2. Calculer la probabilité d'une réunion"),
      ACT_('Un tirage au sort parmi les visiteurs', 'On tire au sort un visiteur parmi les 200.'),
      X(
        'Utiliser le tableau croisé pour calculer ces probabilités.',
        (f?: any) => [
          `P(G) = {120|200} = ${f(0.6)}`,
          `P(R) = {90|200} = ${f(0.45)}`,
          `P(G ∩ R) = {${f(40)}|200} = ${f(0.2)}`,
          `P(G ∪ R) = {${f(170)}|200} = ${f(0.85)}`
        ],
        br('{120|200} = 0,6', '{90|200} = 0,45', '{40|200} = 0,2', '{170|200} = 0,85'),
        [
          "Pour l'intersection, chercher les visiteurs qui ont fait les deux attractions.",
          'Pour la réunion, compter les visiteurs qui ont fait au moins une attraction.'
        ]
      ),
      X(
        'Chercher un lien entre ces quatre nombres.',
        (f?: any) => [
          `P(G) + P(R) = 0,6 + 0,45 = ${f(1.05)}`,
          `Pour obtenir P(G ∪ R) = 0,85, il faut enlever ${f(0.2)}.`,
          `Ce nombre est la probabilité de ${oN(f, 'G ∩ R', ['¬G', 'G ∩ R', '¬R'])}.`
        ],
        br('0,6 + 0,45 = 1,05', '1,05 − 0,85 = 0,2', "0,2 est la probabilité de l'intersection, comptée deux fois dans la somme."),
        ['Calculer la différence entre la somme obtenue et 0,85.', 'Chercher ce nombre dans la question précédente.']
      ),
      AN('r_union'),
      D(
        'prop',
        "Probabilité d'une réunion",
        [
          '<span class="form">P(A ∪ B) = {{P(A) + P(B)}} − {{P(A ∩ B)}}</span>',
          'On enlève P(A ∩ B), car la partie commune est {{comptée deux fois}} dans la somme.'
        ],
        { lg: 'P(G ∪ R) = 0,6 + 0,45 − 0,2 = 0,85' }
      )
    );
    {
      const z = cas(),
        c = pick([
          [
            "Un club de sport interroge ses adhérents. On note M : « l'adhérent utilise la salle de musculation » et C : « l'adhérent suit un cours collectif ».",
            'M',
            'C',
            'un adhérent'
          ],
          [
            "Une médiathèque interroge ses abonnés. On note L : « l'abonné emprunte des livres » et F : « l'abonné emprunte des films ».",
            'L',
            'F',
            'un abonné'
          ]
        ]),
        [, a, b] = c;
      B.push(
        EXO(
          'Lire un tableau croisé',
          `${c[0]} On choisit ${c[3]} au hasard.` +
            croise(
              [b, '¬' + b, 'Total'],
              [
                [a, z.ab, z.anb, z.a],
                ['¬' + a, z.nab, z.nn, z.t - z.a],
                ['Total', z.b, z.t - z.b, z.t]
              ]
            ),
          { an_: 'r_venn' }
        ),
        X(
          `Calculer P(${a} ∩ ${b}).`,
          (f?: any) => [`P(${a} ∩ ${b}) = ${fq(f, z.ab, z.t)} = ${f(v4(z.ab / z.t))}`],
          `La case au croisement de la ligne ${a} et de la colonne ${b} contient ${z.ab} personnes : {${z.ab}|${z.t}} = ${nf(z.ab / z.t)}`,
          ["L'intersection se lit dans une seule case du tableau.", 'On choisit parmi toutes les personnes : le nombre du bas est le total général.']
        ),
        X(
          `Calculer P(${a} ∪ ${b}).`,
          (f?: any) => [
            `Nombre de personnes : ${f(z.ab)} + ${f(z.anb)} + ${f(z.nab)} = ${f(z.ab + z.anb + z.nab)}`,
            `P(${a} ∪ ${b}) = ${f(v4((z.ab + z.anb + z.nab) / z.t))}`
          ],
          br(
            `Dans l'ordre du tableau : ${z.ab} + ${z.anb} + ${z.nab} = ${z.ab + z.anb + z.nab}`,
            `{${z.ab + z.anb + z.nab}|${z.t}} = ${nf((z.ab + z.anb + z.nab) / z.t)}`
          ),
          ['Trois cases du tableau correspondent à la réunion. Les écrire en lisant le tableau ligne par ligne.']
        )
      );
    }
    {
      const i = R(5, 20) / 100,
        a = rnd(i + R(15, 35) / 100, 2),
        b = rnd(i + R(10, 25) / 100, 2),
        u = rnd(a + b - i, 2),
        c = pick([
          [
            'Dans une ville, on choisit un foyer au hasard. On note A : « le foyer a un chat » et B : « le foyer a un chien ».',
            "le foyer n'ait ni chat ni chien"
          ],
          [
            "On choisit au hasard un abonné d'une plateforme. On note A : « l'abonné regarde des séries » et B : « l'abonné regarde du sport ».",
            "l'abonné ne regarde ni séries ni sport"
          ]
        ]);
      B.push(
        EXO('Utiliser la formule', `${c[0]} On sait que P(A) = ${nf(a)}, P(B) = ${nf(b)} et P(A ∩ B) = ${nf(i)}.`, { an_: 'r_union' }),
        X('Calculer P(A ∪ B).', (f?: any) => [`P(A ∪ B) = ${f(a)} + ${f(b)} − ${f(i)} = ${f(u)}`], `${nf(a)} + ${nf(b)} − ${nf(i)} = ${nf(u)}`, [
          'Additionner P(A) et P(B), puis enlever la partie comptée deux fois.'
        ]),
        N(`Calculer la probabilité que ${c[1]}.`, rnd(1 - u, 2), br("C'est l'événement contraire de A ∪ B.", `1 − ${nf(u)} = ${nf(1 - u)}`), [
          "« Ni l'un ni l'autre » est le contraire de « au moins un des deux »."
        ])
      );
    }

    B.push(
      H('3. Des événements qui ne peuvent pas se produire ensemble'),
      ACT_(
        'Deux âges à la fois ?',
        "On tire au sort un visiteur. On note E l'événement « le visiteur a moins de 12 ans » et S l'événement « le visiteur a 60 ans ou plus ». On sait que P(E) = 0,15 et P(S) = 0,1."
      ),
      C(
        'Les événements E et S peuvent-ils se produire en même temps ?',
        'Non, une personne ne peut pas avoir ces deux âges à la fois',
        ['Oui, si le parc est très fréquenté', 'Oui, car les deux événements sont possibles'],
        'Le visiteur tiré au sort a un seul âge.',
        ['On tire au sort une seule personne.']
      ),
      X(
        'Calculer la probabilité de E ∪ S.',
        (f?: any) => [`P(E ∩ S) = ${f(0)}`, `P(E ∪ S) = 0,15 + 0,1 − ${f(0)} = ${f(0.25)}`],
        br('Aucun visiteur ne réalise E et S à la fois : P(E ∩ S) = 0.', '0,15 + 0,1 = 0,25'),
        ['Chercher combien de visiteurs réalisent les deux événements à la fois.']
      ),
      D(
        'def',
        'Événements incompatibles',
        [
          'Deux événements sont *incompatibles* quand ils {{ne peuvent pas se produire}} en même temps. Alors P(A ∩ B) = 0.',
          'Dans ce cas, on additionne simplement :',
          '<span class="form">P(A ∪ B) = {{P(A) + P(B)}}</span>'
        ],
        {
          f: () =>
            fg(
              112,
              `<rect x="16" y="6" width="308" height="100" rx="12" fill="#fff" stroke="${K[5]}" stroke-width="2.5"/><circle cx="104" cy="56" r="42" fill="${CL[1]}" stroke="${K[1]}" stroke-width="3"/><circle cx="236" cy="56" r="42" fill="${CL[2]}" stroke="${K[2]}" stroke-width="3"/>` +
                tt(104, 63, 'A', K[1], 20) +
                tt(236, 63, 'B', K[2], 20),
              'Deux ensembles sans partie commune'
            ),
          lg: "Les deux ensembles n'ont aucune partie commune."
        }
      )
    );
    {
      const c = pick([
        { a: 'obtenir un nombre pair', b: 'obtenir 5', n: 3, m: 1, i: 0, w: "Le nombre 5 n'est pas pair." },
        { a: 'obtenir un nombre inférieur à 3', b: 'obtenir 6', n: 2, m: 1, i: 0, w: "Le nombre 6 n'est pas inférieur à 3." },
        { a: 'obtenir un nombre pair', b: 'obtenir un multiple de 3', n: 3, m: 2, i: 1, w: "Le nombre 6 est pair et c'est un multiple de 3." },
        { a: 'obtenir un nombre impair', b: 'obtenir un nombre supérieur à 4', n: 3, m: 2, i: 1, w: 'Le nombre 5 est impair et supérieur à 4.' }
      ]);
      B.push(
        EXO('Vérifier avant de calculer', `On lance un dé équilibré à 6 faces. On note A : « ${c.a} » et B : « ${c.b} ».`),
        C(
          'Que peut-on dire des événements A et B ?',
          c.i ? 'Ils ne sont pas incompatibles : une issue réalise les deux' : 'Ils sont incompatibles : aucune issue ne les réalise en même temps',
          [
            c.i ? 'Ils sont incompatibles : aucune issue ne les réalise en même temps' : 'Ils ne sont pas incompatibles : une issue réalise les deux',
            "Ils sont contraires l'un de l'autre"
          ],
          c.w,
          ['Écrire les issues de A, puis celles de B. Chercher une issue commune.']
        ),
        X(
          'Calculer P(A ∪ B).',
          (f?: any) => [`Nombre d'issues qui réalisent A ∪ B : ${f(c.n + c.m - c.i)}`, `P(A ∪ B) = ${fq(f, c.n + c.m - c.i, 6)}`],
          c.i
            ? `A contient ${c.n} issues et B en contient ${c.m}, dont 1 commune : ${c.n} + ${c.m} − 1 = ${c.n + c.m - 1}.`
            : `A contient ${c.n} issues et B en contient ${c.m}, sans issue commune : ${c.n} + ${c.m} = ${c.n + c.m}.`,
          ['Compter une seule fois une issue qui réalise les deux événements.']
        )
      );
    }
    return B;
  };

  /* ----- 3. Probabilité conditionnelle ----- */
  const p3 = () => {
    const B: any[] = [];
    B.push(
      H('1. Comparer deux groupes'),
      SIT(
        "Le parc étudie le succès du grand huit. Parmi les 200 visiteurs, 80 sont des jeunes de moins de 18 ans et 120 sont des adultes. 60 jeunes et 60 adultes ont fait le grand huit. Le responsable conclut : « Le grand huit plaît autant aux jeunes qu'aux adultes. »",
        { t: 'Une conclusion trop rapide ?' }
      ),
      X(
        'Compléter le tableau croisé. J : « le visiteur est un jeune » ; G : « le visiteur a fait le grand huit ».',
        (f?: any) => [tabJ([60, f(20), 80], [f(60), f(60), f(120)], [f(120), f(80), 200])],
        br(
          "Jeunes qui n'ont pas fait le grand huit : 80 − 60 = 20",
          'Adultes : 200 − 80 = 120',
          "Adultes qui n'ont pas fait le grand huit : 120 − 60 = 60",
          'Totaux : 60 + 60 = 120 et 20 + 60 = 80'
        ),
        ['La ligne ¬J correspond aux adultes.']
      ),
      X(
        'Calculer la fréquence de ceux qui ont fait le grand huit dans chaque groupe.',
        (f?: any) => [`Parmi les jeunes : {60|${f(80)}} = ${f(0.75)}`, `Parmi les adultes : {60|${f(120)}} = ${f(0.5)}`],
        br('60 jeunes sur 80 : {60|80} = 0,75, soit 75 %', '60 adultes sur 120 : {60|120} = 0,5, soit 50 %'),
        ["Le nombre du bas est l'effectif du groupe étudié, et non le nombre total de visiteurs."]
      ),
      C(
        'Que peut-on répondre au responsable ?',
        'Le grand huit attire davantage les jeunes : 75 % contre 50 %',
        ["Il a raison, car 60 jeunes et 60 adultes l'ont fait", 'Le grand huit attire davantage les adultes, car ils sont plus nombreux'],
        "Les deux groupes n'ont pas la même taille. Il faut comparer les fréquences, pas les effectifs.",
        ["Comparer les deux fréquences que l'on vient de calculer."]
      ),
      AN('r_groupe'),
      ACT_(
        "Bilan de l'activité",
        "On a calculé une fréquence à l'intérieur d'un seul groupe, sans regarder les autres visiteurs. On impose donc une condition : « être un jeune », par exemple. C'est une *fréquence conditionnelle*."
      ),
      D(
        'def',
        'Fréquence conditionnelle',
        [
          "La *fréquence conditionnelle* de B sachant A est la fréquence de B {{à l'intérieur du groupe A}}.",
          `<span class="form fx"><span>fréquence de B sachant A =</span>${FR('{{effectif de A ∩ B}}', '{{effectif de A}}')}</span>`
        ],
        { lg: 'Fréquence de G sachant J : {60|80} = 0,75' }
      )
    );

    B.push(
      H('2. Probabilité de B sachant A'),
      ACT_(
        "On sait que c'est un jeune",
        "On tire au sort un visiteur parmi les 200. On apprend que c'est un jeune, mais on ne connaît pas encore son nom."
      ),
      X(
        'Calculer la probabilité que ce visiteur ait fait le grand huit.',
        (f?: any) => [
          `Nombre de visiteurs encore possibles : ${f(80)}`,
          `Parmi eux, ${f(60)} ont fait le grand huit.`,
          `La probabilité cherchée est {${f(60)}|${f(80)}} = ${f(0.75)}.`
        ],
        "On sait que c'est un jeune : il ne reste que les 80 jeunes. {60|80} = 0,75",
        ["L'information reçue élimine tous les adultes."]
      ),
      ACT_(
        'Un nouveau nom',
        "L'information « c'est un jeune » a changé la probabilité : P(G) = {120|200} = 0,6 devient 0,75. Cette nouvelle probabilité s'appelle la *probabilité de G sachant J*."
      ),
      D(
        'def',
        'Probabilité conditionnelle',
        [
          'La *probabilité de B sachant A* est la probabilité que B se produise quand on sait que {{A est réalisé}}.',
          'Elle se note {{P[A](B)}} et se lit {{« P de B sachant A »}}.'
        ],
        { lg: "P[J](G) = 0,75 : quand on sait que le visiteur est un jeune, la probabilité qu'il ait fait le grand huit est 0,75." }
      ),
      X(
        'Retrouver ce résultat sans les effectifs, avec les probabilités.',
        (f?: any) => [`P(J) = {80|200} = ${f(0.4)}`, `P(J ∩ G) = {60|200} = ${f(0.3)}`, `{P(J ∩ G)|P(J)} = {${f(0.3)}|${f(0.4)}} = ${f(0.75)}`],
        br('{80|200} = 0,4', '{60|200} = 0,3', '{0,3|0,4} = {3|4} = 0,75'),
        [
          "Les 60 visiteurs qui sont jeunes et qui ont fait le grand huit forment l'intersection.",
          'Pour la division, multiplier le numérateur et le dénominateur par 10.'
        ]
      ),
      AN('r_sachant'),
      D(
        'prop',
        'Calculer une probabilité conditionnelle',
        [`Si P(A) n'est pas nul :`, `<span class="form fx"><span class="nw">P[A](B) =</span>${FR('{{P(A ∩ B)}}', '{{P(A)}}')}</span>`],
        { lg: 'P[J](G) = {0,3|0,4} = 0,75' }
      )
    );
    {
      const c = pick([
          [
            "Une école de conduite étudie ses résultats. A : « le candidat a suivi au moins 30 heures de conduite » ; B : « le candidat a réussi l'examen ».",
            'un candidat'
          ],
          ['Un site de vente étudie ses commandes. A : « la commande est livrée à domicile » ; B : « la commande arrive en retard ».', 'une commande']
        ]),
        [a, k, d, l] = pick([
          [80, 60, 40, 20],
          [50, 40, 50, 25],
          [40, 14, 60, 18],
          [60, 45, 40, 10],
          [120, 30, 80, 8]
        ]);
      B.push(
        EXO(
          'Utiliser un tableau croisé',
          `${c[0]} On choisit ${c[1]} au hasard.` +
            croise(
              ['B', '¬B', 'Total'],
              [
                ['A', k, a - k, a],
                ['¬A', l, d - l, d],
                ['Total', k + l, a + d - k - l, a + d]
              ]
            ),
          { an_: 'r_groupe' }
        ),
        X(
          'Calculer P[A](B).',
          (f?: any) => [`P[A](B) = ${fq(f, k, a)} = ${f(v4(k / a))}`],
          `On regarde seulement la ligne A : {${k}|${a}} = ${nf(k / a)}`,
          ['Sachant A : garder seulement la ligne A du tableau.', 'Le nombre du bas est le total de cette ligne.']
        ),
        X(
          'Calculer P[¬A](B).',
          (f?: any) => [`P[¬A](B) = ${fq(f, l, d)} = ${f(v4(l / d))}`],
          `On regarde seulement la ligne ¬A : {${l}|${d}} = ${nf(l / d)}`,
          ["Garder cette fois l'autre ligne du tableau."]
        )
      );
    }
    {
      const pa = pick([0.2, 0.4, 0.5, 0.8]),
        q = pick([0.3, 0.6, 0.7, 0.9]),
        i = v4(pa * q),
        c = pick([
          [
            'A : « le client achète une boisson » ; B : « le client achète un sandwich »',
            'le client a acheté une boisson',
            'il achète aussi un sandwich'
          ],
          ["A : « l'élève déjeune à la cantine » ; B : « l'élève prend un dessert »", "l'élève déjeune à la cantine", 'il prenne un dessert']
        ]);
      B.push(
        EXO('Utiliser la formule', `On note ${c[0]}. On sait que P(A) = ${nf(pa)} et P(A ∩ B) = ${nf(i)}.`, { an_: 'r_sachant' }),
        X('Calculer P[A](B).', (f?: any) => [`P[A](B) = {${f(i)}|${f(pa)}} = ${f(q)}`], `{${nf(i)}|${nf(pa)}} = ${nf(q)}`, [
          "La probabilité de l'intersection s'écrit en haut.",
          "La probabilité de l'événement connu s'écrit en bas."
        ]),
        C(
          'Que signifie ce résultat ?',
          `Quand on sait que ${c[1]}, la probabilité qu'${c[2]} est ${nf(q)}`,
          [`La probabilité que les deux événements se produisent est ${nf(q)}`, `La probabilité que B se produise est toujours ${nf(q)}`],
          `P[A](B) est calculée dans le cas où l'événement A est réalisé. La probabilité des deux événements à la fois est P(A ∩ B) = ${nf(i)}.`,
          ['Lire la notation P[A](B) : « P de B sachant A ».']
        )
      );
    }

    B.push(
      H('3. Ne pas confondre les deux ordres'),
      ACT_(
        "On sait qu'il a fait le grand huit",
        "On tire au sort un visiteur. Cette fois, on apprend qu'il a fait le grand huit. On veut la probabilité que ce soit un jeune." + tabJ()
      ),
      X(
        'Repérer le groupe étudié, puis calculer.',
        (f?: any) => [
          `Nombre de visiteurs qui ont fait le grand huit : ${f(120)}`,
          `Parmi eux, il y a ${f(60)} jeunes.`,
          `P[G](J) = {${f(60)}|${f(120)}} = ${f(0.5)}`
        ],
        'Le groupe étudié est la colonne G, de total 120 : {60|120} = 0,5',
        ['On sait que le visiteur a fait le grand huit : garder seulement la colonne G.']
      ),
      C(
        'On a trouvé P[J](G) = 0,75 et P[G](J) = 0,5. Pourquoi les résultats sont-ils différents ?',
        "Le groupe étudié n'est pas le même : les jeunes d'un côté, les visiteurs du grand huit de l'autre",
        ['Le nombre de jeunes qui ont fait le grand huit a changé', "L'un des deux calculs est faux"],
        'Les 60 visiteurs du numérateur sont les mêmes. Le dénominateur change : 80 jeunes, ou 120 visiteurs du grand huit.',
        ['Comparer les deux fractions : {60|80} et {60|120}.']
      ),
      AN('r_ordre'),
      D('rem', "L'ordre compte", [
        'En général, P[A](B) et P[B](A) sont {{deux nombres différents}}.',
        "L'événement écrit en petit, à côté de P, est {{celui que l'on connaît}}."
      ])
    );
    {
      const [ab, a, b, t] = pick([
          [12, 40, 60, 200],
          [18, 30, 90, 200],
          [24, 80, 40, 100],
          [15, 60, 25, 100],
          [30, 50, 120, 200]
        ]),
        c = pick([
          [
            'Une salle de concert interroge ses spectateurs. L : « le spectateur a moins de 25 ans » ; T : « le spectateur est venu en train ».',
            'L',
            'T'
          ],
          ["Un lycée interroge ses élèves. I : « l'élève est interne » ; S : « l'élève fait du sport en club ».", 'I', 'S']
        ]);
      B.push(
        EXO(
          'Choisir le bon groupe',
          c[0] +
            croise(
              [c[2], '¬' + c[2], 'Total'],
              [
                [c[1], ab, a - ab, a],
                ['¬' + c[1], b - ab, t - a - b + ab, t - a],
                ['Total', b, t - b, t]
              ]
            ),
          { an_: 'r_ordre' }
        ),
        X(
          `Calculer P[${c[1]}](${c[2]}).`,
          (f?: any) => [`P[${c[1]}](${c[2]}) = ${fq(f, ab, a)} = ${f(v4(ab / a))}`],
          `Le groupe étudié est la ligne ${c[1]} : {${ab}|${a}} = ${nf(ab / a)}`,
          [`On connaît ${c[1]} : chercher le total de ce groupe.`]
        ),
        X(
          `Calculer P[${c[2]}](${c[1]}).`,
          (f?: any) => [`P[${c[2]}](${c[1]}) = ${fq(f, ab, b)} = ${f(v4(ab / b))}`],
          `Le groupe étudié est la colonne ${c[2]} : {${ab}|${b}} = ${nf(ab / b)}`,
          [`On connaît ${c[2]} : le groupe étudié est maintenant une colonne.`]
        )
      );
    }
    return B;
  };
  /* ----- exercices ----- */
  const loi = (n?: any, p?: any, t?: any) => croise(n, [['Probabilité', ...p.map((v?: any) => (typeof v === 'string' ? v : nf(v)))]], t);
  serie(
    'sq1a',
    "Probabilité d'un événement",
    [
      () => {
        const p = pick([
            [0.2, 0.5, 0.3],
            [0.1, 0.6, 0.3],
            [0.25, 0.35, 0.4],
            [0.45, 0.15, 0.4]
          ]),
          k = R(0, 2);
        return X(
          `Compléter cette loi de probabilité.${loi(
            ['A', 'B', 'C'],
            p.map((v?: any, i?: any) => (i === k ? '?' : v)),
            'Issue'
          )}`,
          (f?: any) => [`Probabilité de l'issue ${'ABC'[k]} : ${f(p[k])}`],
          `La somme des probabilités est 1 : 1 − ${p
            .filter((_?: any, i?: any) => i !== k)
            .map((v?: any) => nf(v))
            .join(' − ')} = ${nf(p[k])}`
        );
      },
      () => {
        const n = pick([4, 5, 8, 10, 20, 25]);
        return N(
          `Une roue est partagée en ${n} secteurs de même taille. Quelle est la probabilité d'obtenir chaque secteur, sous forme décimale ?`,
          v4(1 / n),
          `Il y a équiprobabilité : {1|${n}} = ${nf(1 / n)}`
        );
      },
      () => {
        const p = R(12, 88) / 100,
          c = pick(["un colis arrive à l'heure", 'un élève possède un vélo', 'un client laisse un avis']);
        return N(
          `On note A l'événement « ${c} ». On sait que P(A) = ${nf(p)}. Calculer P(¬A).`,
          rnd(1 - p, 2),
          `P(¬A) = 1 − ${nf(p)} = ${nf(1 - p)}`
        );
      },
      () => {
        const a = R(2, 4) / 10,
          b = R(1, 3) / 10;
        return N(
          `Un feu de circulation est vert avec la probabilité ${nf(a)}, orange avec la probabilité ${nf(b)} et rouge dans les autres cas. Quelle est la probabilité qu'il soit vert ou orange ?`,
          rnd(a + b, 1),
          `${nf(a)} + ${nf(b)} = ${nf(a + b)}`
        );
      },
      () => {
        const [e, o, n] = pick([
          ['On lance un dé équilibré et on note le nombre obtenu', 1, 'Les 6 faces ont la même chance'],
          ['On tire au hasard un ticket dans une urne de 50 tickets numérotés et on note son numéro', 1, 'Tous les tickets ont la même chance'],
          [
            'On choisit un élève au hasard et on note son mois de naissance, dans une classe où 5 élèves sont nés en mai et 1 seul en juin',
            0,
            "Les mois « mai » et « juin » n'ont pas la même probabilité"
          ],
          [
            'On tire un jeton dans un sac de 7 jetons rouges et 3 jetons bleus et on note la couleur',
            0,
            'La couleur rouge est plus probable que la couleur bleue'
          ]
        ]);
        return C(
          `${e}. Que peut-on dire des issues de cette expérience ?`,
          o
            ? 'Elles ont toutes la même probabilité : il y a équiprobabilité'
            : "Elles n'ont pas toutes la même probabilité : il n'y a pas équiprobabilité",
          [
            o
              ? "Elles n'ont pas toutes la même probabilité : il n'y a pas équiprobabilité"
              : 'Elles ont toutes la même probabilité : il y a équiprobabilité',
            "Il n'y a qu'une seule issue possible"
          ],
          n + '.'
        );
      }
    ],
    [
      () => {
        const p = pick([
            [0.1, 0.2, 0.3, 0.4],
            [0.15, 0.35, 0.2, 0.3],
            [0.05, 0.45, 0.3, 0.2]
          ]),
          [i, j] = pick([
            [0, 1],
            [1, 2],
            [2, 3],
            [0, 3]
          ]),
          J_: any[] = ['Lundi', 'Mardi', 'Jeudi', 'Vendredi'];
        return N(
          `Un magasin tire au sort le jour d'une promotion selon la loi suivante.${loi(J_, p, 'Jour')}Quelle est la probabilité que la promotion ait lieu un ${J_[i].toLowerCase()} ou un ${J_[j].toLowerCase()} ?`,
          rnd(p[i] + p[j], 2),
          `${nf(p[i])} + ${nf(p[j])} = ${nf(p[i] + p[j])}`
        );
      },
      () => {
        const t = pick([40, 60, 200]),
          a = (R(4, 9) * t) / 20,
          b = (R(3, 7) * t) / 20,
          c = t - a - b;
        return X(
          `Dans un groupe de ${t} personnes, ${nf(a)} parlent seulement français, ${nf(b)} parlent deux langues et ${nf(c)} parlent au moins trois langues. Écrire la loi de probabilité du nombre de langues parlées par une personne tirée au sort.`,
          (f?: any) => [croise(['1', '2', '3 ou plus'], [['Probabilité', f(v4(a / t)), f(v4(b / t)), f(v4(c / t))]], 'Langues')],
          br(`{${nf(a)}|${t}} = ${nf(a / t)}`, `{${nf(b)}|${t}} = ${nf(b / t)}`, `{${nf(c)}|${t}} = ${nf(c / t)}`)
        );
      },
      () => {
        const a = R(2, 3) / 10,
          b = rnd(a * 2, 1),
          z = rnd(1 - a - b, 1);
        return X(
          `Un sac contient des jetons bleus, blancs et rouges. La probabilité de tirer un jeton bleu est ${nf(a)}. La probabilité de tirer un jeton blanc est le double. Compléter.`,
          (f?: any) => [`P(« blanc ») = ${f(b)}`, `P(« rouge ») = ${f(z)}`],
          br(`2 × ${nf(a)} = ${nf(b)}`, `1 − ${nf(a)} − ${nf(b)} = ${nf(z)}`)
        );
      },
      () => {
        const c = pick([
          ['au moins un élève est absent', "Aucun élève n'est absent", ['Un seul élève est absent', 'Tous les élèves sont absents']],
          [
            'le nombre obtenu est supérieur ou égal à 4',
            'Le nombre obtenu est inférieur à 4',
            ['Le nombre obtenu est égal à 4', 'Le nombre obtenu est inférieur ou égal à 4']
          ],
          ['le film dure plus de 2 heures', 'Le film dure 2 heures ou moins', ['Le film dure moins de 1 heure', 'Le film dure exactement 2 heures']],
          ['le train arrive avant midi', 'Le train arrive à midi ou après midi', ['Le train arrive exactement à midi', "Le train n'arrive jamais"]]
        ]);
        return C(
          `On note A l'événement « ${c[0]} ». Quel est l'événement ¬A ?`,
          c[1],
          c[2],
          "L'événement contraire se produit dans tous les cas où A ne se produit pas."
        );
      },
      () => {
        const p = pick([
            [0.3, 0.4, 0.2, 0.2],
            [0.25, 0.25, 0.4, 0.2],
            [0.5, 0.3, 0.1, 0.2]
          ]),
          s = rnd(
            p.reduce((a?: any, b?: any) => a + b, 0),
            2
          );
        return C(
          `Un élève propose cette loi de probabilité.${loi(['A', 'B', 'C', 'D'], p, 'Issue')}Est-elle possible ?`,
          `Non, car la somme des probabilités est ${nf(s)}`,
          ['Oui, car chaque probabilité est comprise entre 0 et 1', "Non, car les issues n'ont pas la même probabilité"],
          `${p.map((v?: any) => nf(v)).join(' + ')} = ${nf(s)}. La somme doit être égale à 1.`
        );
      }
    ],
    [
      () => {
        const k = 5,
          p = pick([0.5, 0.4, 0.3, 0.25, 0.2, 0.1]),
          n = 6,
          q = v4((1 - p) / k);
        return X(
          `Un dé truqué a ${n} faces. La probabilité d'obtenir la face ${n} est ${nf(p)}. Les ${k} autres faces ont toutes la même probabilité. Calculer la probabilité d'obtenir la face 1.`,
          (f?: any) => [
            `Probabilité de ne pas obtenir ${n} : ${f(rnd(1 - p, 2))}`,
            `Probabilité de la face 1 : {${f(rnd(1 - p, 2))}|${f(k)}} = ${f(q)}`
          ],
          br(`1 − ${nf(p)} = ${nf(1 - p)}`, `On partage cette probabilité entre ${k} faces : {${nf(1 - p)}|${k}} = ${nf(q)}`)
        );
      },
      () => {
        const t = pick([200, 400, 500]),
          p: any[] = [0.35, 0.4, 0.2, 0.05],
          k = R(1, 2);
        return X(
          `La loi donne la pointure de chaussures des clients d'un magasin.${loi(['38 ou moins', '39 à 42', '43 à 45', '46 ou plus'], p, 'Pointure')}Le magasin attend ${t} clients. Prévoir le nombre de clients de chaque catégorie.`,
          (f?: any) => [
            `Pointure ${k === 1 ? '39 à 42' : '43 à 45'} : ${f(rnd(p[k] * t))} clients`,
            `Pointure 46 ou plus : ${f(rnd(p[3] * t))} clients`
          ],
          br(`${nf(p[k])} × ${t} = ${nf(p[k] * t)}`, `${nf(p[3])} × ${t} = ${nf(p[3] * t)}`)
        );
      },
      () => {
        const a = R(5, 12) / 100,
          b = R(15, 25) / 100,
          c = R(25, 35) / 100,
          z = rnd(1 - a - b - c, 2);
        return X(
          `Une ligne d'assistance note le nombre d'appels de chaque client.${croise(['1', '2', '3', '4 ou plus'], [['Probabilité', '?', nf(c), nf(b), nf(a)]], 'Appels')}Calculer la probabilité qu'un client appelle au moins 2 fois, puis la probabilité qu'il appelle une seule fois.`,
          (f?: any) => [`P(« au moins 2 appels ») = ${f(rnd(a + b + c, 2))}`, `P(« 1 appel ») = ${f(z)}`],
          br(`${nf(c)} + ${nf(b)} + ${nf(a)} = ${nf(a + b + c)}`, `1 − ${nf(a + b + c)} = ${nf(z)}`)
        );
      },
      () => {
        const p = pick([0.15, 0.2, 0.35]),
          n = pick([20, 40, 60]);
        return C(
          `Un jeu affiche : « La probabilité de perdre est ${nf(1 - p)}. » Un joueur fait ${n} parties. Combien de victoires peut-il espérer, environ ?`,
          `${nf(rnd(p * n))}`,
          [`${nf(rnd((1 - p) * n))}`, `${n}`],
          `Probabilité de gagner : 1 − ${nf(1 - p)} = ${nf(p)}. Nombre de victoires attendu : ${nf(p)} × ${n} = ${nf(p * n)}.`
        );
      },
      () => {
        const c = pick([
          [
            "On lance deux pièces et on compte le nombre de « pile » : 0, 1 ou 2. Un élève affirme : « La probabilité d'obtenir 1 est {1|3}. »",
            "Non, car l'issue 1 peut être obtenue de deux façons",
            'Les issues P F et F P donnent toutes les deux un seul « pile ». La probabilité est {2|4} = 0,5.'
          ],
          [
            'Une équipe gagne, perd ou fait match nul. Un élève affirme : « La probabilité de gagner est {1|3}. »',
            "Non, car les trois issues n'ont pas forcément la même probabilité",
            "Rien n'indique que les trois issues sont équiprobables. La probabilité dépend des équipes."
          ]
        ]);
        return C(`${c[0]} A-t-il raison ?`, c[1], ['Oui, car il y a trois issues', 'Non, car la probabilité est toujours 0,5'], c[2]);
      }
    ],
    {
      v: [
        'La somme des probabilités de toutes les issues est 1.',
        "La probabilité d'un événement est la somme des probabilités des issues qui le réalisent.",
        "Dans un cas d'équiprobabilité avec 5 issues, chaque issue a la probabilité 0,2.",
        'P(¬A) = 1 − P(A)'
      ],
      f: [
        ["Les issues d'une expérience aléatoire ont toujours la même probabilité.", "Ce n'est vrai que s'il y a équiprobabilité."],
        ['Si P(A) = 0,35, alors P(¬A) = 0,75.', 'P(¬A) = 1 − 0,35 = 0,65'],
        ['La somme des probabilités de toutes les issues est 100.', 'Elle est égale à 1, ou à 100 %.'],
        ['Le contraire de « au moins un » est « exactement un ».', 'Le contraire de « au moins un » est « aucun ».']
      ],
      r: [
        ['Loi de probabilité', 'Associe une probabilité à chaque issue'],
        ['Équiprobabilité', 'Toutes les issues ont la même probabilité'],
        ['¬A', 'Événement contraire de A'],
        ['Événement certain', 'Sa probabilité est 1']
      ],
      o: [
        "Repérer les issues qui réalisent l'événement.",
        'Lire la probabilité de chacune de ces issues.',
        'Additionner ces probabilités.',
        'Vérifier que le résultat est compris entre 0 et 1.'
      ]
    }
  );

  serie(
    'sq1b',
    'Intersection et réunion',
    [
      () => {
        const [q, r, w] = pick([
          ['A et B se produisent tous les deux', 'A ∩ B', ['A ∪ B', '¬A']],
          ['Au moins un des deux événements A et B se produit', 'A ∪ B', ['A ∩ B', '¬B']],
          ['A ne se produit pas', '¬A', ['A ∩ B', 'A ∪ B']]
        ]);
        return C(
          `Quelle notation correspond à la phrase « ${q} » ?`,
          r,
          w,
          "A ∩ B : les deux à la fois. A ∪ B : au moins un des deux. ¬A : l'événement contraire de A."
        );
      },
      () => {
        const v: any[] = [R(12, 30), R(5, 11), R(12, 30), R(3, 11)];
        return X(
          'Lire le diagramme, puis compléter.',
          (f?: any) => [
            `Nombre d'éléments de A ∩ B : ${f(v[1])}`,
            `Nombre d'éléments de A : ${f(v[0] + v[1])}`,
            `Nombre d'éléments de A ∪ B : ${f(v[0] + v[1] + v[2])}`
          ],
          br(
            `Partie commune : ${v[1]}`,
            `Cercle A : ${v[0]} + ${v[1]} = ${v[0] + v[1]}`,
            `Les deux cercles réunis : ${v[0]} + ${v[1]} + ${v[2]} = ${v[0] + v[1] + v[2]}`
          ),
          [],
          { fig: venn(v, [], ['A', 'B']) }
        );
      },
      () => {
        const z = cas();
        return N(
          `On choisit une personne au hasard. Calculer P(A ∩ B).${croise(
            ['B', '¬B', 'Total'],
            [
              ['A', z.ab, z.anb, z.a],
              ['¬A', z.nab, z.nn, z.t - z.a],
              ['Total', z.b, z.t - z.b, z.t]
            ]
          )}`,
          v4(z.ab / z.t),
          `Case au croisement de A et de B : {${z.ab}|${z.t}} = ${nf(z.ab / z.t)}`
        );
      },
      () => {
        const a = R(3, 5) / 10,
          b = R(11, 35) / 100;
        return N(
          `Les événements A et B sont incompatibles. On sait que P(A) = ${nf(a)} et P(B) = ${nf(b)}. Calculer P(A ∪ B).`,
          rnd(a + b, 2),
          `Les événements sont incompatibles : ${nf(a)} + ${nf(b)} = ${nf(a + b)}`
        );
      },
      () => {
        const [a, b, o, w] = pick([
          ['obtenir 2', 'obtenir 5', 1, 'Un seul nombre sort à chaque lancer : il ne peut pas être à la fois 2 et 5.'],
          ['obtenir un nombre pair', 'obtenir 4', 0, "Le 4 est pair : l'issue 4 réalise les deux événements."],
          ['obtenir un nombre impair', 'obtenir 6', 1, "Le 6 n'est pas impair : aucune issue ne réalise les deux événements."],
          ['obtenir un nombre supérieur à 4', 'obtenir un nombre pair', 0, 'Le 6 est supérieur à 4 et pair : il réalise les deux événements.']
        ]);
        const I = 'Ils sont incompatibles : aucune issue ne les réalise en même temps',
          P_ = 'Ils ne sont pas incompatibles : une même issue peut réaliser les deux';
        return C(
          `On lance un dé équilibré à 6 faces. Que peut-on dire des événements « ${a} » et « ${b} » ?`,
          o ? I : P_,
          [o ? P_ : I, "Ils sont contraires l'un de l'autre"],
          w
        );
      }
    ],
    [
      () => {
        const i = R(5, 20) / 100,
          a = rnd(i + R(10, 35) / 100, 2),
          b = rnd(i + R(10, 30) / 100, 2);
        return N(
          `On sait que P(A) = ${nf(a)}, P(B) = ${nf(b)} et P(A ∩ B) = ${nf(i)}. Calculer P(A ∪ B).`,
          rnd(a + b - i, 2),
          `${nf(a)} + ${nf(b)} − ${nf(i)} = ${nf(a + b - i)}`
        );
      },
      () => {
        const z = cas();
        return X(
          `On choisit une personne au hasard. Calculer P(A ∪ B).${croise(
            ['B', '¬B', 'Total'],
            [
              ['A', z.ab, z.anb, z.a],
              ['¬A', z.nab, z.nn, z.t - z.a],
              ['Total', z.b, z.t - z.b, z.t]
            ]
          )}`,
          (f?: any) => [`Nombre de personnes qui réalisent A ou B : ${f(z.t - z.nn)}`, `P(A ∪ B) = ${f(v4((z.t - z.nn) / z.t))}`],
          br(`${z.ab} + ${z.anb} + ${z.nab} = ${z.t - z.nn}`, `{${z.t - z.nn}|${z.t}} = ${nf((z.t - z.nn) / z.t)}`)
        );
      },
      () => {
        const t = pick([30, 32, 28]),
          a = R(14, 18),
          b = R(10, 13),
          i = R(4, 7);
        return X(
          `Dans une classe de ${t} élèves, ${a} élèves ont un frère, ${b} élèves ont une sœur et ${i} élèves ont un frère et une sœur. Compléter.`,
          (f?: any) => [
            `Élèves qui ont au moins un frère ou une sœur : ${f(a)} + ${f(b)} − ${f(i)} = ${f(a + b - i)}`,
            `Élèves qui n'ont ni frère ni sœur : ${f(t - a - b + i)}`
          ],
          br(`${a} + ${b} − ${i} = ${a + b - i}`, `${t} − ${a + b - i} = ${t - a - b + i}`)
        );
      },
      () => {
        const [a, b, na, nb, i] = pick([
          ['un nombre pair', 'un multiple de 5', 10, 4, 2],
          ['un multiple de 3', 'un multiple de 5', 6, 4, 1],
          ['un nombre pair', 'un multiple de 3', 10, 6, 3],
          ['un multiple de 4', 'un multiple de 5', 5, 4, 1]
        ]);
        return X(
          `On tire au hasard un jeton parmi 20 jetons numérotés de 1 à 20. A : « obtenir ${a} » ; B : « obtenir ${b} ». Calculer P(A ∪ B).`,
          (f?: any) => [
            `A contient ${f(na)} issues et B contient ${f(nb)} issues.`,
            `A ∩ B contient ${f(i)} issue${i > 1 ? 's' : ''}.`,
            `P(A ∪ B) = ${fq(f, na + nb - i, 20)} = ${f((na + nb - i) / 20)}`
          ],
          br(`${na} + ${nb} − ${i} = ${na + nb - i} issues`, `{${na + nb - i}|20} = ${nf((na + nb - i) / 20)}`)
        );
      },
      () => {
        const a = R(30, 60) / 100,
          u = rnd(a + R(10, 30) / 100, 2);
        return N(
          `On sait que P(A ∪ B) = ${nf(u)}. Calculer la probabilité que ni A ni B ne se produise.`,
          rnd(1 - u, 2),
          `« Ni A ni B » est le contraire de A ∪ B : 1 − ${nf(u)} = ${nf(1 - u)}`
        );
      }
    ],
    [
      () => {
        const i = R(5, 20) / 100,
          a = rnd(i + R(15, 30) / 100, 2),
          b = rnd(i + R(10, 30) / 100, 2),
          u = rnd(a + b - i, 2);
        return X(
          `On sait que P(A) = ${nf(a)}, P(B) = ${nf(b)} et P(A ∪ B) = ${nf(u)}. Calculer P(A ∩ B).`,
          (f?: any) => [`P(A) + P(B) = ${f(rnd(a + b, 2))}`, `P(A ∩ B) = ${f(rnd(a + b, 2))} − ${f(u)} = ${f(i)}`],
          br(`${nf(a)} + ${nf(b)} = ${nf(a + b)}`, `La différence avec P(A ∪ B) est la partie comptée deux fois : ${nf(a + b)} − ${nf(u)} = ${nf(i)}`)
        );
      },
      () => {
        const a = R(5, 7) / 10,
          b = R(4, 6) / 10;
        return C(
          `On sait que P(A) = ${nf(a)} et P(B) = ${nf(a + b > 1.05 ? b : rnd(1.1 - a, 1))}. Un élève affirme : « A et B sont incompatibles. » A-t-il raison ?`,
          'Non, car P(A) + P(B) est supérieur à 1',
          ['Oui, car les probabilités sont différentes', 'On ne peut pas savoir'],
          'Si A et B étaient incompatibles, P(A ∪ B) serait égal à P(A) + P(B). Une probabilité ne peut pas être supérieure à 1.'
        );
      },
      () => {
        const t = 200,
          ab = R(12, 30),
          a = ab + R(30, 60),
          b = ab + R(20, 50);
        return X(
          `Une salle de sport compte ${t} adhérents. ${a} suivent le cours de yoga (Y), ${b} suivent le cours de boxe (B) et ${ab} suivent les deux. Compléter le tableau.`,
          (f?: any) => [
            croise(
              ['B', '¬B', 'Total'],
              [
                ['Y', f(ab), f(a - ab), a],
                ['¬Y', f(b - ab), f(t - a - b + ab), f(t - a)],
                ['Total', b, f(t - b), t]
              ]
            )
          ],
          br(
            `Ligne Y : ${a} − ${ab} = ${a - ab}`,
            `Colonne B : ${b} − ${ab} = ${b - ab}`,
            `Total de la ligne ¬Y : ${t} − ${a} = ${t - a}`,
            `Dernière case : ${t - a} − ${b - ab} = ${t - a - b + ab}`,
            `Total de la colonne ¬B : ${t} − ${b} = ${t - b}`
          )
        );
      },
      () => {
        const z = cas(),
          k = R(0, 2),
          q: any = [
            ['A ∩ ¬B', z.anb, 'La ligne A et la colonne ¬B se croisent dans la case'],
            ['¬A ∩ B', z.nab, 'La ligne ¬A et la colonne B se croisent dans la case'],
            ['¬A ∩ ¬B', z.nn, 'La ligne ¬A et la colonne ¬B se croisent dans la case']
          ][k];
        return N(
          `On choisit une personne au hasard. Calculer P(${q[0]}).${croise(
            ['B', '¬B', 'Total'],
            [
              ['A', z.ab, z.anb, z.a],
              ['¬A', z.nab, z.nn, z.t - z.a],
              ['Total', z.b, z.t - z.b, z.t]
            ]
          )}`,
          v4(q[1] / z.t),
          `${q[2]} ${q[1]} : {${q[1]}|${z.t}} = ${nf(q[1] / z.t)}`
        );
      },
      () => {
        const u = R(80, 95) / 100,
          a = R(50, 65) / 100,
          b = R(45, 60) / 100,
          i = rnd(a + b - u, 2);
        return X(
          `Dans une ville, ${nf(u * 100)} % des foyers ont une voiture ou un vélo, ${nf(a * 100)} % ont une voiture et ${nf(b * 100)} % ont un vélo. Calculer le pourcentage de foyers qui ont les deux.`,
          (f?: any) => [
            `${f(rnd(a * 100))} + ${f(rnd(b * 100))} − ${f(rnd(u * 100))} = ${f(rnd(i * 100))}`,
            `${f(rnd(i * 100))} % des foyers ont une voiture et un vélo.`
          ],
          `${nf(a * 100)} + ${nf(b * 100)} − ${nf(u * 100)} = ${nf(i * 100)}`
        );
      }
    ],
    {
      v: [
        "L'événement A ∩ B se produit quand A et B se produisent en même temps.",
        "L'événement A ∪ B se produit quand au moins un des deux événements se produit.",
        'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
        'Si A et B sont incompatibles, alors P(A ∩ B) = 0.'
      ],
      f: [
        ['P(A ∪ B) est toujours égal à P(A) + P(B).', "C'est vrai seulement si A et B sont incompatibles."],
        ['A ∪ B se lit « A inter B ».', 'A ∪ B se lit « A union B ».'],
        ['Quand on lance un dé, « obtenir un nombre pair » et « obtenir 2 » sont incompatibles.', 'Le nombre 2 réalise les deux événements.'],
        ['P(A ∩ B) peut être plus grand que P(A).', 'Toutes les issues de A ∩ B sont dans A : P(A ∩ B) est inférieur ou égal à P(A).']
      ],
      r: [
        ['A ∩ B', 'A et B à la fois'],
        ['A ∪ B', 'Au moins un des deux événements'],
        ['Événements incompatibles', 'Ils ne peuvent pas se produire ensemble'],
        ['Contraire de A ∪ B', 'Ni A, ni B']
      ],
      o: [
        'Additionner P(A) et P(B).',
        'Chercher la probabilité de A ∩ B.',
        'Soustraire cette probabilité.',
        'Vérifier que le résultat est compris entre 0 et 1.'
      ]
    }
  );

  const T3 = () => {
    const [k, a, l, d] = pick([
      [30, 40, 15, 60],
      [12, 50, 45, 50],
      [45, 60, 10, 40],
      [18, 30, 14, 70],
      [56, 80, 24, 120],
      [9, 20, 24, 80],
      [63, 90, 11, 110]
    ]);
    return {
      k,
      a,
      l,
      d,
      t: a + d,
      b: k + l,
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
  serie(
    'sq1c',
    'Probabilité conditionnelle',
    [
      () => {
        const z = T3();
        return X(
          `On choisit une personne au hasard. Calculer P[A](B).${z.h}`,
          (f?: any) => [`P[A](B) = ${fq(f, z.k, z.a)} = ${f(v4(z.k / z.a))}`],
          `Dans la ligne A : {${z.k}|${z.a}} = ${nf(z.k / z.a)}`
        );
      },
      () => {
        const c = pick([
          ['P[A](B)', 'La probabilité de B sachant A', ['La probabilité de A sachant B', 'La probabilité de A et B']],
          ['P[B](A)', 'La probabilité de A sachant B', ['La probabilité de B sachant A', 'La probabilité de A ou B']],
          ['P(A ∩ B)', 'La probabilité de A et B', ['La probabilité de B sachant A', 'La probabilité de A ou B']]
        ]);
        return C(`Que représente ${c[0]} ?`, c[1], c[2], "L'événement écrit en petit, en bas, est celui que l'on connaît.");
      },
      () => {
        const n = pick([20, 25, 40, 50]),
          k = R(6, 18),
          c = pick([
            ['élèves qui portent des lunettes', "jouent d'un instrument"],
            ['clients qui paient par carte', 'laissent un pourboire'],
            ['joueurs de moins de 20 ans', 'jouent en ligne chaque jour']
          ]);
        return N(
          `Parmi ${n} ${c[0]}, ${k} ${c[1]}. Calculer cette fréquence conditionnelle, sous forme décimale.`,
          v4(k / n),
          `{${k}|${n}} = ${nf(k / n)}`
        );
      },
      () => {
        const a = pick([0.2, 0.4, 0.5]),
          q = pick([0.2, 0.3, 0.6, 0.7, 0.8]),
          i = v4(a * q);
        return X(
          `On sait que P(A) = ${nf(a)} et P(A ∩ B) = ${nf(i)}. Calculer P[A](B).`,
          (f?: any) => [`P[A](B) = {${f(i)}|${f(a)}} = ${f(q)}`],
          `{P(A ∩ B)|P(A)} = {${nf(i)}|${nf(a)}} = ${nf(q)}`
        );
      },
      () => {
        const c = pick([
          [
            "On sait qu'une personne est abonnée. On cherche la probabilité qu'elle ait moins de 30 ans.",
            'Les abonnés',
            ['Les personnes de moins de 30 ans', 'Toutes les personnes']
          ],
          [
            "On sait qu'un élève est interne. On cherche la probabilité qu'il fasse du sport.",
            'Les internes',
            ['Les élèves qui font du sport', 'Tous les élèves']
          ],
          [
            "On sait qu'un colis est arrivé en retard. On cherche la probabilité qu'il vienne de l'étranger.",
            'Les colis en retard',
            ["Les colis venus de l'étranger", 'Tous les colis']
          ]
        ]);
        return C(`${c[0]} Quel groupe faut-il étudier ?`, c[1], c[2], "On garde seulement le groupe correspondant à l'information que l'on connaît.");
      }
    ],
    [
      () => {
        const z = T3();
        return X(
          `On choisit une personne au hasard. Calculer P[B](A).${z.h}`,
          (f?: any) => [`P[B](A) = ${fq(f, z.k, z.b)}`],
          `On étudie la colonne B, de total ${z.b} : {${z.k}|${z.b}}`
        );
      },
      () => {
        const z = T3();
        return X(
          `Comparer les deux groupes.${z.h}`,
          (f?: any) => [
            `P[A](B) = ${f(v4(z.k / z.a))}`,
            `P[¬A](B) ${eg(z.l / z.d)} ${f(an_(z.l / z.d))}${eg(z.l / z.d) === '≈' ? ' (au centième)' : ''}`,
            `L'événement B est plus fréquent dans le groupe ${oN(f, z.k / z.a > z.l / z.d ? 'A' : '¬A', ['A', '¬A'])}.`
          ],
          br(`{${z.k}|${z.a}} = ${nf(z.k / z.a)}`, `{${z.l}|${z.d}} ${eg(z.l / z.d)} ${nf(an_(z.l / z.d))}`)
        );
      },
      () => {
        const a = pick([0.2, 0.3, 0.4, 0.6]),
          q = pick([0.2, 0.4, 0.5, 0.7, 0.9]);
        return N(
          `On sait que P(A) = ${nf(a)} et P[A](B) = ${nf(q)}. Calculer P(A ∩ B).`,
          v4(a * q),
          `Comme {P(A ∩ B)|P(A)} = ${nf(q)}, on multiplie : P(A ∩ B) = ${nf(a)} × ${nf(q)} = ${nf(a * q)}`,
          ["L'égalité {P(A ∩ B)|P(A)} = P[A](B) permet d'obtenir P(A ∩ B) par une multiplication."]
        );
      },
      () => {
        const t = pick([200, 400]),
          a = t / pick([2, 4]),
          q = pick([0.3, 0.6, 0.7]),
          k = rnd(a * q);
        return X(
          `Un sondage porte sur ${t} personnes. ${a} personnes ont moins de 25 ans. Parmi elles, ${nf(q * 100)} % écoutent des podcasts. Calculer le nombre de personnes de moins de 25 ans qui écoutent des podcasts.`,
          (f?: any) => [`${f(q)} × ${f(a)} = ${f(k)}`],
          `${nf(q * 100)} % de ${a} : ${nf(q)} × ${a} = ${k}`
        );
      },
      () => {
        const k = R(1, 3),
          c: any = [
            ['un nombre pair', 'obtenir 2', 1, 3, 'Il y a 3 nombres pairs : 2, 4 et 6.'],
            ['un nombre supérieur à 3', 'obtenir un nombre pair', 2, 3, "Les nombres supérieurs à 3 sont 4, 5 et 6. Deux d'entre eux sont pairs."],
            ['un nombre inférieur à 5', 'obtenir 3', 1, 4, 'Les nombres inférieurs à 5 sont 1, 2, 3 et 4.']
          ][k - 1];
        return X(
          `On lance un dé équilibré à 6 faces. On sait que le résultat est ${c[0]}. Calculer la probabilité d'${c[1]}.`,
          (f?: any) => [`Nombre d'issues encore possibles : ${f(c[3])}`, `Probabilité : ${fq(f, c[2], c[3])}`],
          c[4]
        );
      }
    ],
    [
      () => {
        const [pa, pb, i] = pick([
          [0.4, 0.5, 0.2],
          [0.5, 0.25, 0.1],
          [0.2, 0.8, 0.16],
          [0.6, 0.4, 0.24],
          [0.5, 0.2, 0.15]
        ]);
        return X(
          `On sait que P(A) = ${nf(pa)}, P(B) = ${nf(pb)} et P(A ∩ B) = ${nf(i)}. Calculer les deux probabilités conditionnelles.`,
          (f?: any) => [`P[A](B) = ${f(v4(i / pa))}`, `P[B](A) = ${f(v4(i / pb))}`],
          br(`{${nf(i)}|${nf(pa)}} = ${nf(i / pa)}`, `{${nf(i)}|${nf(pb)}} = ${nf(i / pb)}`)
        );
      },
      () => {
        const n = pick([40, 60, 80]),
          k = n * 0.75;
        return C(
          `Dans un club, ${k} filles sur ${n} viennent à l'entraînement chaque semaine. C'est aussi le cas de ${k} garçons sur ${n * 2}. Un responsable affirme : « Les filles et les garçons viennent aussi souvent. » A-t-il raison ?`,
          'Non, car la fréquence est plus grande chez les filles',
          ['Oui, car les deux effectifs sont égaux', 'Non, car la fréquence est plus grande chez les garçons'],
          `Chez les filles : {${k}|${n}} = 0,75. Chez les garçons : {${k}|${n * 2}} = 0,375.`
        );
      },
      () => {
        const t = 200,
          a = pick([80, 50, 120]),
          q = pick([0.6, 0.8]),
          r = pick([0.1, 0.3]),
          k = rnd(a * q),
          l = rnd((t - a) * r);
        return X(
          `Un cinéma interroge ${t} spectateurs. ${a} spectateurs ont un abonnement (A). ${nf(q * 100)} % des abonnés et ${nf(r * 100)} % des non-abonnés viennent chaque semaine (S). Compléter le tableau.`,
          (f?: any) => [
            croise(
              ['S', '¬S', 'Total'],
              [
                ['A', f(k), f(a - k), a],
                ['¬A', f(l), f(t - a - l), f(t - a)],
                ['Total', f(k + l), f(t - k - l), t]
              ]
            )
          ],
          br(
            `Ligne A : ${nf(q)} × ${a} = ${k}, puis ${a} − ${k} = ${a - k}`,
            `Ligne ¬A : ${t} − ${a} = ${t - a}, puis ${nf(r)} × ${t - a} = ${l} et ${t - a} − ${l} = ${t - a - l}`,
            `Totaux : ${k} + ${l} = ${k + l} et ${t} − ${k + l} = ${t - k - l}`
          )
        );
      },
      () => {
        const q = pick([0.6, 0.7, 0.8, 0.9]),
          a = pick([0.2, 0.3, 0.5]);
        return C(
          `On sait que P(A) = ${nf(a)} et P[A](B) = ${nf(q)}. Quelle phrase est correcte ?`,
          `Quand A est réalisé, B a ${nf(q * 100)} % de chances de se produire`,
          [`A et B se produisent ensemble dans ${nf(q * 100)} % des cas`, `Quand B est réalisé, A a ${nf(q * 100)} % de chances de se produire`],
          `P[A](B) se lit « P de B sachant A » : on sait que A est réalisé. La probabilité de A ∩ B est ${nf(a)} × ${nf(q)} = ${nf(a * q)}.`
        );
      },
      () => {
        const n = pick([10, 12]),
          r = R(3, 6),
          s = R(1, r - 1);
        return X(
          `Une boîte contient ${n} chocolats. ${r} chocolats sont noirs, dont ${s} ${s > 1 ? 'ont' : 'a'} une noisette. On prend un chocolat au hasard. N : « le chocolat est noir » ; Z : « le chocolat a une noisette ». Compléter.`,
          (f?: any) => [`P(N ∩ Z) = ${fq(f, s, n)}`, `P[N](Z) = ${fq(f, s, r)}`],
          br(
            `${s} chocolat${s > 1 ? 's noirs ont' : ' noir a'} une noisette, sur ${n} chocolats.`,
            `Parmi les ${r} chocolats noirs, ${s} ${s > 1 ? 'ont' : 'a'} une noisette.`
          )
        );
      }
    ],
    {
      v: [
        'P[A](B) se lit « P de B sachant A ».',
        'Pour calculer P[A](B) avec un tableau, on divise par le total du groupe A.',
        'P[A](B) = {P(A ∩ B)|P(A)}',
        'Une probabilité conditionnelle est comprise entre 0 et 1.'
      ],
      f: [
        ['P[A](B) et P[B](A) sont toujours égales.', 'En général, ces deux nombres sont différents.'],
        ["Pour calculer P[A](B) avec un tableau, on divise par l'effectif total.", "On divise par l'effectif du groupe A."],
        ['P[A](B) = {P(A)|P(A ∩ B)}', "P(A) s'écrit en bas de la fraction."],
        ['Deux groupes de tailles différentes se comparent avec leurs effectifs.', 'On compare des fréquences.']
      ],
      r: [
        ['P[A](B)', 'Probabilité de B sachant A'],
        ['P(A ∩ B)', 'Probabilité de A et B'],
        ['P(A ∪ B)', 'Probabilité de A ou B'],
        ['P[B](A)', 'Probabilité de A sachant B']
      ],
      o: [
        "Repérer l'événement que l'on connaît.",
        'Garder seulement ce groupe dans le tableau.',
        "Lire l'effectif de l'intersection.",
        'Diviser cet effectif par le total du groupe.'
      ]
    }
  );

  /* ----- problèmes ----- */
  pbSq('x_urne1', 'Régler un jeu de hasard', '🎯', 'premiere', 1, () => {
    const g = R(5, 9) / 100,
      m = R(12, 18) / 100,
      p = R(22, 28) / 100,
      z = rnd(1 - g - m - p, 2),
      n = 500;
    return [
      `Un site propose une roue numérique. Le tableau donne la probabilité de chaque lot.${loi(['Gros lot', "Bon d'achat", 'Porte-clés', 'Perdu'], [g, m, p, '?'], 'Résultat')}`,
      N("Calculer la probabilité d'obtenir « Perdu ».", z, `1 − (${nf(g)} + ${nf(m)} + ${nf(p)}) = 1 − ${nf(g + m + p)} = ${nf(z)}`, [
        'La somme des quatre probabilités est égale à 1.'
      ]),
      N("Calculer la probabilité de gagner le gros lot ou un bon d'achat.", rnd(g + m, 2), `${nf(g)} + ${nf(m)} = ${nf(g + m)}`, [
        'Additionner les probabilités des deux issues favorables.'
      ]),
      X(
        `Le site attend ${n} participations. Prévoir le nombre de gros lots et de porte-clés à commander.`,
        (f?: any) => [`Gros lots : ${f(rnd(g * n))}`, `Porte-clés : ${f(rnd(p * n))}`],
        br(`${nf(g)} × ${n} = ${nf(g * n)}`, `${nf(p)} × ${n} = ${nf(p * n)}`),
        ['Multiplier la probabilité par le nombre de participations.']
      ),
      C(
        "Le site affiche : « Plus d'une chance sur deux de gagner un lot ! » Que peut-on dire de cette annonce ?",
        z < 0.5
          ? 'Elle est exacte : la probabilité de gagner un lot dépasse 0,5'
          : 'Elle est fausse : la probabilité de gagner un lot ne dépasse pas 0,5',
        [
          z < 0.5
            ? 'Elle est fausse : la probabilité de gagner un lot ne dépasse pas 0,5'
            : 'Elle est exacte : la probabilité de gagner un lot dépasse 0,5',
          'On ne peut pas le savoir sans faire tourner la roue'
        ],
        `La probabilité de gagner un lot est 1 − ${nf(z)} = ${nf(1 - z)}. On la compare à 0,5.`,
        ['Calculer la probabilité de gagner un lot, puis la comparer à 0,5.']
      )
    ];
  });
  pbSq('x_sondage1', 'Analyser un sondage', '📺', 'premiere', 2, () => {
    const z = (() => {
      const t = 400,
        i = R(8, 14) * 10,
        a = i + R(8, 14) * 10,
        b = i + R(4, 9) * 10;
      return { t, i, a, b, u: a + b - i };
    })();
    return [
      `Un sondage porte sur ${z.t} personnes. ${z.a} personnes regardent des séries (S), ${z.b} personnes regardent du sport (T) et ${z.i} personnes regardent les deux. On choisit une personne au hasard.`,
      X(
        'Compléter le tableau croisé.',
        (f?: any) => [
          croise(
            ['T', '¬T', 'Total'],
            [
              ['S', z.i, f(z.a - z.i), z.a],
              ['¬S', f(z.b - z.i), f(z.t - z.u), f(z.t - z.a)],
              ['Total', z.b, f(z.t - z.b), z.t]
            ]
          )
        ],
        br(
          `${z.a} − ${z.i} = ${z.a - z.i}`,
          `${z.b} − ${z.i} = ${z.b - z.i}`,
          `${z.t} − ${z.a} = ${z.t - z.a}`,
          `${z.t - z.a} − ${z.b - z.i} = ${z.t - z.u}`,
          `${z.t} − ${z.b} = ${z.t - z.b}`
        ),
        ['Commencer par la ligne S et la colonne T.']
      ),
      X(
        'Calculer ces probabilités.',
        (f?: any) => [`P(S) = ${f(v4(z.a / z.t))}`, `P(T) = ${f(v4(z.b / z.t))}`, `P(S ∩ T) = ${f(v4(z.i / z.t))}`],
        br(`{${z.a}|${z.t}} = ${nf(z.a / z.t)}`, `{${z.b}|${z.t}} = ${nf(z.b / z.t)}`, `{${z.i}|${z.t}} = ${nf(z.i / z.t)}`),
        [`Diviser chaque effectif par ${z.t}.`]
      ),
      N('Utiliser la formule pour calculer P(S ∪ T).', v4(z.u / z.t), `${nf(z.a / z.t)} + ${nf(z.b / z.t)} − ${nf(z.i / z.t)} = ${nf(z.u / z.t)}`, [
        'Additionner P(S) et P(T), puis soustraire P(S ∩ T).'
      ]),
      N('Calculer la probabilité que la personne ne regarde ni séries ni sport.', v4(1 - z.u / z.t), `1 − ${nf(z.u / z.t)} = ${nf(1 - z.u / z.t)}`, [
        "C'est l'événement contraire de S ∪ T."
      ])
    ];
  });
  pbSq('x_fete1', "Prévoir le repas d'une fête", '🥗', 'premiere', 2, () => {
    const v = R(12, 18) / 100,
      g = R(8, 11) / 100,
      i = R(2, 5) / 100,
      u = rnd(v + g - i, 2),
      n = 200;
    return [
      `Une association prépare un repas pour ${n} invités. D'après une enquête, ${nf(v * 100)} % des invités sont végétariens (V), ${nf(g * 100)} % mangent sans gluten (G) et ${nf(i * 100)} % sont dans les deux cas. On choisit un invité au hasard.`,
      X(
        "Traduire l'énoncé par des probabilités.",
        (f?: any) => [`P(V) = ${f(v)}`, `P(G) = ${f(g)}`, `P(V ∩ G) = ${f(i)}`],
        br(`${nf(v * 100)} % = ${nf(v)}`, `${nf(g * 100)} % = ${nf(g)}`, `${nf(i * 100)} % = ${nf(i)}`),
        ['Diviser chaque pourcentage par 100.']
      ),
      N("Calculer la probabilité que l'invité ait besoin d'au moins un repas adapté : V ∪ G.", u, `${nf(v)} + ${nf(g)} − ${nf(i)} = ${nf(u)}`, [
        "Les invités qui sont dans les deux cas ne doivent être comptés qu'une fois."
      ]),
      X(
        'Calculer le nombre de repas de chaque type.',
        (f?: any) => [`Repas adaptés : ${f(u)} × ${n} = ${f(rnd(u * n))}`, `Repas ordinaires : ${f(rnd(n - u * n))}`],
        br(`${nf(u)} × ${n} = ${nf(u * n)}`, `${n} − ${nf(u * n)} = ${nf(n - u * n)}`),
        ["Multiplier la probabilité par le nombre d'invités."]
      ),
      C(
        'Les événements V et G sont-ils incompatibles ?',
        'Non, car des invités réalisent les deux',
        ['Oui, car ce sont deux régimes différents', 'Oui, car leurs probabilités sont différentes'],
        `P(V ∩ G) = ${nf(i)} n'est pas nul : certains invités sont végétariens et mangent sans gluten.`,
        ['Deux événements incompatibles ne peuvent pas se produire en même temps.']
      )
    ];
  });
  pbSq('x_trajet1', 'Comparer deux trajets', '🚲', 'premiere', 2, () => {
    const [a, k, d, l] = pick([
        [80, 12, 120, 36],
        [50, 6, 150, 48],
        [100, 14, 100, 27],
        [40, 4, 160, 40]
      ]),
      t = a + d;
    return [
      `Pendant une année, un élève note comment il va au lycée et s'il arrive en retard. V : « il vient à vélo » ; R : « il arrive en retard ».${croise(
        ['R', '¬R', 'Total'],
        [
          ['V', k, '', a],
          ['¬V', l, '', d],
          ['Total', '', '', t]
        ]
      )}`,
      X(
        'Compléter les cases vides.',
        (f?: any) => [
          croise(
            ['R', '¬R', 'Total'],
            [
              ['V', k, f(a - k), a],
              ['¬V', l, f(d - l), d],
              ['Total', f(k + l), f(t - k - l), t]
            ]
          )
        ],
        br(`${a} − ${k} = ${a - k}`, `${d} − ${l} = ${d - l}`, `${k} + ${l} = ${k + l}`, `${t} − ${k + l} = ${t - k - l}`),
        ['Utiliser les totaux des lignes.']
      ),
      X(
        "Calculer la probabilité d'arriver en retard dans chaque cas.",
        (f?: any) => [`P[V](R) = ${fq(f, k, a)} = ${f(v4(k / a))}`, `P[¬V](R) = ${fq(f, l, d)} = ${f(v4(l / d))}`],
        br(`{${k}|${a}} = ${nf(k / a)}`, `{${l}|${d}} = ${nf(l / d)}`),
        ['Étudier une ligne du tableau à la fois.']
      ),
      C(
        'Quel conseil peut-on donner à cet élève ?',
        'Venir à vélo, car les retards sont moins fréquents',
        ['Ne pas venir à vélo, car il est arrivé en retard à vélo', 'Les deux choix se valent'],
        `À vélo, la fréquence des retards est ${nf(k / a)}. Autrement, elle est ${nf(l / d)}.`,
        ['Comparer les deux probabilités conditionnelles.']
      ),
      X(
        "Un matin, l'élève arrive en retard. Calculer la probabilité qu'il soit venu à vélo.",
        (f?: any) => [`P[R](V) = ${fq(f, k, k + l)} ${eg(k / (k + l))} ${f(an_(k / (k + l)))}${eg(k / (k + l)) === '≈' ? ' (au centième)' : ''}`],
        `On étudie la colonne R : {${k}|${k + l}} ${eg(k / (k + l))} ${nf(an_(k / (k + l)))}`,
        ["On sait que l'élève est en retard : garder la colonne R."]
      )
    ];
  });
  pbSq('x_appli1', 'Tester une application de réveil', '⏰', 'premiere', 3, () => {
    const a = pick([0.4, 0.6]),
      q = pick([0.8, 0.9]),
      r = pick([0.5, 0.6]),
      n = 500,
      A = n * a,
      k = rnd(A * q),
      l = rnd((n - A) * r),
      b = k + l;
    return [
      `Une application de réveil est testée par ${n} personnes. ${nf(a * 100)} % des personnes utilisent la version payante (V). Parmi elles, ${nf(q * 100)} % sont satisfaites (S). Parmi les personnes qui utilisent la version gratuite, ${nf(r * 100)} % sont satisfaites.`,
      X(
        'Compléter le tableau croisé.',
        (f?: any) => [
          croise(
            ['S', '¬S', 'Total'],
            [
              ['V', f(k), f(A - k), f(A)],
              ['¬V', f(l), f(n - A - l), f(n - A)],
              ['Total', f(b), f(n - b), n]
            ]
          )
        ],
        br(
          `Version payante : ${nf(a)} × ${n} = ${nf(A)}, puis ${nf(q)} × ${nf(A)} = ${k}`,
          `Version gratuite : ${n} − ${nf(A)} = ${nf(n - A)}, puis ${nf(r)} × ${nf(n - A)} = ${l}`,
          `Personnes satisfaites : ${k} + ${l} = ${b}`
        ),
        ["Calculer d'abord le total de chaque ligne.", 'Calculer ensuite le nombre de personnes satisfaites dans chaque ligne.']
      ),
      X(
        'On choisit une personne au hasard. Calculer ces probabilités.',
        (f?: any) => [`P(S) = ${f(v4(b / n))}`, `P(V ∩ S) = ${f(v4(k / n))}`],
        br(`{${b}|${n}} = ${nf(b / n)}`, `{${k}|${n}} = ${nf(k / n)}`),
        ['Diviser par le nombre total de personnes.']
      ),
      X(
        "La personne choisie est satisfaite. Calculer la probabilité qu'elle utilise la version payante.",
        (f?: any) => [`P[S](V) = {${f(v4(k / n))}|${f(v4(b / n))}} ${eg(k / b)} ${f(an_(k / b))}${eg(k / b) === '≈' ? ' (au centième)' : ''}`],
        `{P(V ∩ S)|P(S)} = {${nf(k / n)}|${nf(b / n)}} ${eg(k / b)} ${nf(an_(k / b))}`,
        ["L'événement connu est S : sa probabilité s'écrit en bas."]
      ),
      C(
        'Quelle phrase résume correctement le test ?',
        'Les personnes qui utilisent la version payante sont plus souvent satisfaites',
        ['Toutes les personnes satisfaites utilisent la version payante', 'La version utilisée ne change rien à la satisfaction'],
        `P[V](S) = ${nf(q)} et P[¬V](S) = ${nf(r)}.`,
        ["Comparer les pourcentages de satisfaction donnés dans l'énoncé."]
      )
    ];
  });

  SEQ['premiere:3'] = {
    controle: controleP,
    seuil: 15,
    rappels: rappelsP,
    pb: { proba_union: 'x_sondage1 x_urne1 x_fete1', l_condi: 'x_trajet1 x_appli1' },
    parties: [
      { t: "La probabilité d'un événement", ic: '🎟️', b: p1, ids: ['proba_union'], x: 'sq1a', e0: 0 },
      { t: "L'intersection et la réunion", ic: '🎢', b: p2, ids: ['proba_union'], x: 'sq1b', e0: 2 },
      { t: 'La probabilité conditionnelle', ic: '🔍', b: p3, ids: ['l_condi'], x: 'sq1c', e0: 5 }
    ]
  };
}
