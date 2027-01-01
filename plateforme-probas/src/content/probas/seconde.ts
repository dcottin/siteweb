/* Contenu migré depuis Maths en série (src/probas2.js) par scripts/migrer-sources.mjs. Textes pédagogiques inchangés. */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  R,
  alea,
  nf,
  rnd,
  X,
  N,
  C,
  Y,
  D,
  H,
  ACT_,
  SIT,
  EXO,
  AN,
  br,
  tk,
  FR,
  K,
  CL,
  VIO,
  fg,
  tt,
  rc,
  ci,
  sect,
  repere,
  SEQ,
  PBS2,
  pick,
  shuffle
} from '../runtime';
import { v4, croise, arbD, serie, pbSq, oN } from './outils';
/* =================== SECONDE · Probabilités : la roue d'un jeu de quiz =================== */

export function chargerSeconde(): void {
  const TH: any = { sport: 2, cinéma: 1, musique: 3, histoire: 4 },
    SEC: any[] = ['sport', 'cinéma', 'musique', 'sport', 'cinéma', 'sport', 'musique', 'cinéma', 'sport', 'histoire'];
  const roue = (hi?: any, r: any = 78) =>
    fg(
      172,
      SEC.map((t?: any, k?: any) => {
        const a = 90 - k * 36,
          m = ((a - 18) * Math.PI) / 180,
          o = !hi || hi.includes(k + 1);
        return sect(112, 86, r, a, a - 36, K[TH[t]], o ? 1 : 0.22) + tt(112 + 54 * Math.cos(m), 92 - 54 * Math.sin(m), k + 1, '#fff', 17);
      }).join('') +
        ci(112, 86, 9, '#fff') +
        ['sport', 'cinéma', 'musique', 'histoire']
          .map((t?: any, k?: any) => rc(222, 30 + k * 30, 17, 17, K[TH[t]], 1, 4) + tt(247, 44 + k * 30, t, K[0], 15, 1, 'start'))
          .join(''),
      'Roue de 10 secteurs. Sport : 1, 4, 6 et 9 ; cinéma : 2, 5 et 8 ; musique : 3 et 7 ; histoire : 10'
    );
  const PARTIES: any[] = [
    ['A', [6]],
    ['B', [2, 9, 13, 18]],
    ['C', [1, 4, 5, 11, 15, 19]],
    ['D', [3, 8, 17]],
    ['E', [0, 7, 10, 12, 16]]
  ];
  const parties = () =>
    fg(
      166,
      PARTIES.map(
        ([l, L]: any, j?: any) =>
          tt(14, 26 + j * 32, l, K[0], 16) +
          Array.from({ length: 20 }, (_?: any, k?: any) => rc(30 + k * 15, 12 + j * 32, 13, 20, L.includes(k) ? K[3] : CL[5], 1, 3)).join('')
      ).join(''),
      'Cinq parties de 20 questions. Nombre de questions de musique : A 1, B 4, C 6, D 3, E 5'
    );
  const legP =
    '<div class="legf"><span><i style="background:#2B8A3E"></i>question de musique</span><span><i style="background:#EDECF5"></i>autre thème</span></div>';
  const STAB: any[] = [
    [20, 0.05],
    [60, 0.11],
    [100, 0.15],
    [150, 0.23],
    [200, 0.25],
    [260, 0.22],
    [320, 0.18],
    [400, 0.19],
    [500, 0.212],
    [600, 0.204],
    [700, 0.196],
    [800, 0.202],
    [900, 0.199],
    [1000, 0.201]
  ];
  const stab = () =>
    repere({
      x0: 0,
      x1: 1000,
      sx: 100,
      y0: 0,
      y1: 0.4,
      sy: 0.05,
      u: 25,
      ml: 42,
      mr: 44,
      lx: 2,
      ly: 2,
      xn: 'questions',
      yn: 'fréquence',
      lines: [
        {
          p: [
            [0, 0.2],
            [1000, 0.2]
          ],
          c: '#0B8F6B'
        },
        { p: STAB, c: VIO }
      ]
    }).html;
  const AV: any[] = [
    ['C', '🐱', 'chat'],
    ['L', '🦁', 'lion'],
    ['O', '🐻', 'ours'],
    ['P', '🐼', 'panda']
  ];
  const avatars = () =>
    fg(
      92,
      AV.map(
        ([l, e, n]: any, k?: any) =>
          rc(12 + k * 82, 6, 70, 78, CL[k + 1], 1, 12, K[k + 1]) + tt(47 + k * 82, 46, e, K[0], 32) + tt(47 + k * 82, 74, n, K[0], 14)
      ).join(''),
      'Quatre avatars : chat, lion, ours, panda'
    );
  const duel = () =>
    croise(
      AV.map((z?: any) => z[0]),
      AV.map(([a]: any) => [a, ...AV.map(([b]: any) => `(${a} ; ${b})`)]),
      '1 \\ 2'
    );
  const vfArbre = (bon?: any, fin?: any) =>
    arbD([() => ['J', 'F'], () => ['J', 'F'], () => ['J', 'F']], { bon, fin, t: 'Arbre de trois réponses : 8 chemins' });

  /* ----- rappels ----- */
  const rappelsS: any[] = [
    {
      t: 'Simplifier une fraction',
      an: 'frac_simpl',
      b: () => {
        const [a, b] = pick([
            [2, 5],
            [3, 4],
            [1, 4],
            [3, 10],
            [4, 5]
          ]),
          k = R(2, 6);
        return [
          D('rap', 'Rappel · Simplifier une fraction', [
            'Pour simplifier une fraction, on divise son numérateur et son dénominateur par un même nombre.',
            '{6|9} = {2|3}, car 6 et 9 se divisent tous les deux par 3.'
          ]),
          X(
            `Simplifier la fraction {${a * k}|${b * k}} en divisant par ${k}.`,
            (f?: any) => [`{${a * k}|${b * k}} = {${f(a)}|${f(b)}}`],
            br(`${a * k} divisé par ${k} donne ${a}.`, `${b * k} divisé par ${k} donne ${b}.`),
            [`Chercher combien de fois ${k} est contenu dans ${a * k}, puis dans ${b * k}.`]
          )
        ];
      }
    },
    {
      t: "Passer d'une fraction à un pourcentage",
      an: 'b_ecritures',
      b: () => {
        const [a, b] = pick([
          [7, 20],
          [3, 20],
          [9, 25],
          [13, 50],
          [11, 20]
        ]);
        return [
          D('rap', "Rappel · Trois écritures d'une même proportion", [
            "Pour obtenir l'écriture décimale d'une fraction, on divise le numérateur par le dénominateur.",
            'Pour obtenir le pourcentage, on multiplie le nombre décimal par 100.',
            `{2|5} = ${tk(1, '0,4')} = ${tk(3, '40 %')}`
          ]),
          X(
            `Écrire {${a}|${b}} sous forme décimale, puis en pourcentage.`,
            (f?: any) => [`{${a}|${b}} = ${f(a / b)}`, `${nf(a / b)} × 100 = ${f(rnd((a / b) * 100, 4))}, soit ${f(rnd((a / b) * 100, 4))} %`],
            br(`${a} divisé par ${b} donne ${nf(a / b)}.`, `${nf(a / b)} × 100 = ${nf((a / b) * 100)}`),
            ['Diviser le nombre du haut par le nombre du bas.', 'Multiplier par 100 déplace la virgule de deux rangs vers la droite.']
          )
        ];
      }
    },
    {
      t: 'Calculer une fréquence',
      an: 'frequence',
      b: () => {
        const n = pick([20, 25, 40, 50]),
          k = R(3, n / 5) * (n === 40 ? 2 : 1),
          q = pick([
            ['personnes', 'viennent à vélo'],
            ['élèves', 'ont un chien'],
            ['joueurs', 'sont gauchers']
          ]);
        return [
          D('rap', 'Rappel · La fréquence', [
            "La fréquence d'une valeur est le quotient de son effectif par l'effectif total.",
            'Dans un groupe de 20 personnes, 12 viennent en bus. La fréquence est {12|20} = 0,6, soit 60 %.'
          ]),
          X(
            `Dans un groupe de ${n} ${q[0]}, ${k} ${q[1]}. Calculer la fréquence correspondante.`,
            (f?: any) => [`Fréquence = {${f(k)}|${f(n)}} = ${f(v4(k / n))}`],
            `{${k}|${n}} = ${nf(k / n)}`,
            ["L'effectif total est le nombre de personnes du groupe entier. Il s'écrit en bas."]
          )
        ];
      }
    },
    {
      t: 'Lire un tableau à double entrée',
      an: 'q_double',
      b: () => {
        const a = R(6, 12),
          b = R(4, 9) + 9,
          c = R(5, 9),
          d = R(10, 18);
        return [
          D('rap', 'Rappel · Le tableau à double entrée', [
            "Une case se lit au croisement d'une ligne et d'une colonne.",
            "Le total d'une ligne est la somme des cases de cette ligne. Le total d'une colonne est la somme des cases de cette colonne."
          ]),
          X(
            "On a demandé à des élèves de deux classes s'ils déjeunent à la cantine. Compléter le tableau.",
            (f?: any) => [
              croise(
                ['Cantine', 'Maison', 'Total'],
                [
                  ['Classe A', a, f(b), a + b],
                  ['Classe B', f(c), d, c + d],
                  ['Total', f(a + c), b + d, f(a + b + c + d)]
                ]
              )
            ],
            br(
              `Classe A, maison : ${a + b} − ${a} = ${b}`,
              `Classe B, cantine : ${c + d} − ${d} = ${c}`,
              `Total cantine : ${a} + ${c} = ${a + c}`,
              `Total général : ${a + b} + ${c + d} = ${a + b + c + d}`
            ),
            ['Commencer par les lignes où il manque un seul nombre.', 'Quand le total est connu, soustraire la case connue.']
          )
        ];
      }
    },
    {
      t: 'Comparer des nombres décimaux',
      an: 'q_ranger',
      b: () => {
        const u = R(1, 3) / 10,
          L: any[] = [u, rnd(u + R(2, 8) / 100, 2), rnd(u + 0.1, 2)];
        return [
          D('rap', 'Rappel · Comparer des nombres décimaux', [
            'On compare les dixièmes, puis les centièmes. On peut ajouter un zéro à la fin de la partie décimale.',
            '0,2 = 0,20 et 0,20 &gt; 0,05, donc 0,2 &gt; 0,05.'
          ]),
          X(
            `Ranger ces nombres du plus petit au plus grand : ${[1, 2, 0].map((k?: any) => nf(L[k])).join(' ; ')}.`,
            (f?: any) => [`${f(L[0])} &lt; ${f(L[1])} &lt; ${f(L[2])}`],
            br(...L.map((v?: any) => `${nf(v)} = {${nf(rnd(v * 100))}|100}`), `Donc ${L.map((v?: any) => nf(v)).join(' &lt; ')}.`),
            ['Écrire chaque nombre avec deux chiffres après la virgule, puis comparer.']
          )
        ];
      }
    }
  ];
  const controleS: any[] = [
    [
      () => {
        const [a, b] = pick([
            [1, 2],
            [2, 3],
            [3, 5],
            [5, 6],
            [1, 5],
            [3, 8]
          ]),
          k = R(2, 9);
        return X(
          `Simplifier la fraction {${a * k}|${b * k}} le plus possible.`,
          (f?: any) => [`{${a * k}|${b * k}} = {${f(a)}|${f(b)}}`],
          `On divise le numérateur et le dénominateur par ${k}.`
        );
      },
      () => {
        const [a, b] = pick([
            [1, 2],
            [1, 4],
            [2, 5],
            [3, 4]
          ]),
          k = R(3, 8);
        return C(
          `Quelle fraction est égale à {${a}|${b}} ?`,
          `{${a * k}|${b * k}}`,
          [`{${a + k}|${b + k}}`, `{${a * k}|${b * k + 1}}`],
          `On multiplie le numérateur et le dénominateur de {${a}|${b}} par ${k}.`
        );
      },
      () => {
        const [a, b] = pick([
            [3, 4],
            [2, 5],
            [5, 6],
            [3, 10]
          ]),
          k = R(2, 6);
        return X(
          "Compléter l'égalité.",
          (f?: any) => [`{${a}|${b}} = {${f(a * k)}|${b * k}}`],
          `${b} × ${k} = ${b * k}, donc le numérateur est ${a} × ${k} = ${a * k}.`
        );
      }
    ],
    [
      () => {
        const [a, b] = pick([
          [3, 4],
          [2, 5],
          [7, 10],
          [9, 20],
          [6, 25],
          [17, 50]
        ]);
        return N(`Écrire {${a}|${b}} sous forme décimale.`, v4(a / b), `${a} divisé par ${b} donne ${nf(a / b)}.`);
      },
      () => {
        const v = R(3, 96) / 100;
        return N(`Écrire le nombre ${nf(v)} en pourcentage.`, rnd(v * 100, 2), `${nf(v)} × 100 = ${nf(v * 100)}`, [], { unit: '%' });
      },
      () => {
        const v = R(2, 98);
        return N(`Écrire ${v} % sous forme décimale.`, v / 100, `${v} % = {${v}|100} = ${nf(v / 100)}`);
      }
    ],
    [
      () => {
        const n = pick([50, 200, 25]),
          k = R(3, 20);
        return N(
          `Dans une série de ${n} valeurs, une valeur apparaît ${k} fois. Quelle est sa fréquence, sous forme décimale ?`,
          v4(k / n),
          `{${k}|${n}} = ${nf(k / n)}`
        );
      },
      () => {
        const n = pick([20, 50]),
          k = R(4, 18);
        return N(
          `Une équipe a joué ${n} matchs et en a gagné ${k}. Quelle est la fréquence de victoire, en pourcentage ?`,
          rnd((k / n) * 100, 2),
          `{${k}|${n}} = ${nf(k / n)}, soit ${nf((k / n) * 100)} %`,
          [],
          { unit: '%' }
        );
      },
      () => {
        const n = pick([100, 200, 400]),
          p = pick([0.1, 0.2, 0.3, 0.6]);
        return N(
          `Dans un groupe de ${n} personnes, la fréquence des porteurs de lunettes est ${nf(p)}. Combien de personnes portent des lunettes ?`,
          rnd(n * p),
          `${nf(p)} × ${n} = ${nf(n * p)}`
        );
      }
    ],
    [
      () => {
        const a = R(5, 20),
          b = R(5, 20),
          c = R(5, 20),
          d = R(5, 20);
        return N(
          `Combien de personnes viennent en bus le soir ?${croise(
            ['Bus', 'Vélo', 'Total'],
            [
              ['Matin', a, b, a + b],
              ['Soir', c, d, c + d]
            ]
          )}`,
          c,
          `On lit la case au croisement de la ligne « Soir » et de la colonne « Bus » : ${c}.`
        );
      },
      () => {
        const a = R(5, 20),
          b = R(5, 20),
          c = R(5, 20),
          d = R(5, 20);
        return X(
          'Compléter le tableau.',
          (f?: any) => [
            croise(
              ['Oui', 'Non', 'Total'],
              [
                ['Groupe 1', a, f(b), a + b],
                ['Groupe 2', c, d, f(c + d)]
              ]
            )
          ],
          br(`${a + b} − ${a} = ${b}`, `${c} + ${d} = ${c + d}`)
        );
      },
      () => {
        const a = R(5, 20),
          b = R(5, 20),
          c = R(5, 20),
          d = R(5, 20);
        return N(
          `Quel est l'effectif total ?${croise(
            ['Chat', 'Chien'],
            [
              ['Ville', a, b],
              ['Campagne', c, d]
            ]
          )}`,
          a + b + c + d,
          `${a} + ${b} + ${c} + ${d} = ${a + b + c + d}`
        );
      }
    ],
    [
      () => {
        const a = R(1, 8) / 10,
          b = rnd(a - R(1, 9) / 100, 2);
        return C(
          `Quel est le plus grand nombre : ${nf(a)} ou ${nf(b)} ?`,
          nf(a),
          [nf(b)],
          `${nf(a)} = {${nf(a * 100)}|100} et ${nf(b)} = {${nf(b * 100)}|100}.`
        );
      },
      () => {
        const a = R(2, 5) / 10,
          L = shuffle([a, rnd(a + 0.05, 2), rnd(a - 0.08, 2), rnd(a + 0.13, 2)]),
          m = Math.max(...L);
        return N(
          `Quelle est la plus grande de ces valeurs : ${L.map((v?: any) => nf(v)).join(' ; ')} ?`,
          m,
          `On compare les dixièmes, puis les centièmes : la plus grande valeur est ${nf(m)}.`
        );
      },
      () => {
        const a = R(30, 60) / 100,
          b = rnd(a - R(5, 25) / 100, 2);
        return N(`Calculer ${nf(a)} − ${nf(b)}.`, rnd(a - b, 2), `${nf(a)} − ${nf(b)} = ${nf(a - b)}`);
      }
    ]
  ];

  /* ----- 1. Le hasard et les probabilités ----- */
  const s1 = () => {
    const B: any[] = [];
    B.push(
      H('1. Décrire une expérience aléatoire'),
      SIT(
        "Des amis jouent à un quiz sur leur téléphone. À chaque tour, l'application fait tourner une roue partagée en 10 secteurs de même taille. Le secteur obtenu donne le thème de la question.",
        { t: 'La roue du quiz', f: () => roue() }
      ),
      X(
        'Lire la roue, puis compléter le nombre de secteurs de chaque thème.',
        (f?: any) => [croise(['Sport', 'Cinéma', 'Musique', 'Histoire'], [['Secteurs', f(4), f(3), f(2), f(1)]], 'Thème')],
        br('Sport : secteurs 1, 4, 6 et 9.', 'Cinéma : secteurs 2, 5 et 8.', 'Musique : secteurs 3 et 7.', 'Histoire : secteur 10.'),
        ['Compter les secteurs de la même couleur.']
      ),
      C(
        'Avant de lancer la roue, que peut-on dire du résultat ?',
        'On connaît les secteurs possibles, mais on ne sait pas lequel va sortir',
        ['On sait quel secteur va sortir', 'On ne connaît pas les secteurs possibles'],
        "Les secteurs possibles sont les numéros 1 à 10. Le hasard choisit l'un d'eux.",
        ["Se demander ce que l'on voit sur la roue avant de la lancer."]
      ),
      C(
        'On lance deux fois la roue de la même façon. Obtient-on forcément deux secteurs différents ?',
        'Non, le même secteur peut sortir deux fois',
        ['Oui, car la roue a 10 secteurs', 'Oui, car un secteur déjà sorti ne peut plus sortir'],
        'La roue ne garde aucun souvenir du premier lancer : les 10 secteurs restent possibles.',
        ['Après le premier lancer, regarder si la roue a changé.']
      ),
      ACT_(
        "Bilan de l'activité",
        "On connaît tous les résultats possibles, mais on ne peut pas prévoir celui que l'on va obtenir. En mathématiques, une expérience de ce type porte un nom : c'est une *expérience aléatoire*."
      ),
      D(
        'def',
        'Expérience aléatoire',
        [
          'Une *expérience aléatoire* est une expérience dont on connaît {{tous les résultats possibles}}, mais dont on ne peut pas {{prévoir le résultat}}.',
          "Chaque résultat possible est {{une issue}} de l'expérience.",
          "L'*univers* est {{l'ensemble de toutes les issues}}. Il se note Ω, une lettre grecque qui se lit « oméga »."
        ],
        { lg: 'La roue du quiz a 10 issues : Ω = {1 ; 2 ; 3 ; 4 ; 5 ; 6 ; 7 ; 8 ; 9 ; 10}.' }
      ),
      ACT_('Obtenir une question de musique', 'Un joueur espère obtenir une question de musique.'),
      X(
        'Écrire les numéros des secteurs qui donnent le thème « musique », du plus petit au plus grand.',
        (f?: any) => [`Le joueur est satisfait avec le secteur ${f(3)} ou le secteur ${f(7)}.`],
        'Les deux secteurs verts portent les numéros 3 et 7.',
        ['Chercher les secteurs verts sur la roue.']
      ),
      Y(
        "Relier chaque phrase à ce que l'on peut en dire.",
        [
          ['Obtenir un numéro inférieur à 11', 'Se produit toujours'],
          ['Obtenir le numéro 12', 'Ne se produit jamais'],
          ['Obtenir le thème « musique »', 'Se produit parfois']
        ],
        br(
          'Tous les numéros de la roue sont inférieurs à 11.',
          "Le numéro 12 n'existe pas sur la roue.",
          'La musique sort avec les secteurs 3 et 7 seulement.'
        ),
        ['Vérifier chaque phrase avec les numéros écrits sur la roue.']
      ),
      AN('q_vocab'),
      D(
        'def',
        'Événement',
        [
          "Un *événement* est {{un ensemble d'issues}}. On le nomme avec une lettre majuscule.",
          'Un événement *certain* {{se produit toujours}}.',
          'Un événement *impossible* {{ne se produit jamais}}.'
        ],
        { f: () => roue([3, 7]), lg: "L'événement M « obtenir le thème musique » est formé de deux issues : M = {3 ; 7}." }
      )
    );

    B.push(
      H('2. Calculer une probabilité'),
      ACT_(
        'Mesurer ses chances',
        "Les 10 secteurs ont la même taille : chaque secteur a donc la même chance de sortir. On veut mesurer les chances d'obtenir chaque thème."
      ),
      C(
        'Quel thème a le plus de chances de sortir ?',
        'Le sport',
        ["L'histoire", 'Le cinéma', 'Tous les thèmes ont la même chance'],
        "Le sport occupe 4 secteurs sur 10. C'est le thème qui a le plus de secteurs.",
        ['Les secteurs ont la même taille. Comparer leur nombre pour chaque thème.']
      ),
      X(
        "Mesurer les chances d'obtenir le thème « musique ».",
        (f?: any) => [
          `${f(2)} secteurs donnent ce thème, sur ${f(10)} secteurs.`,
          `On écrit : {${f(2)}|${f(10)}} = ${f(0.2)}`,
          `Cela correspond à ${f(20)} %.`
        ],
        br('{2|10} = 0,2', '0,2 × 100 = 20, soit 20 %'),
        ['Placer le nombre de secteurs « musique » en haut et le nombre total en bas.']
      ),
      ACT_(
        'Donner un nom à ce nombre',
        "Le nombre 0,2 mesure les chances d'obtenir le thème « musique ». On l'appelle la *probabilité* de l'événement M."
      ),
      AN('q_proba'),
      D('def', "Probabilité d'un événement", [
        "La *probabilité* d'un événement mesure {{ses chances de se produire}}. Elle se note P(A) et se lit « P de A ».",
        "C'est un nombre compris entre {{0 et 1}}.",
        "La probabilité d'un événement impossible est 0. Celle d'un événement certain est 1."
      ]),
      D(
        'prop',
        'Cas où toutes les issues ont la même chance',
        [
          "Quand toutes les issues ont {{la même chance}} de se produire, on dit qu'il y a *équiprobabilité*. Dans ce cas :",
          `<span class="form fx"><span class="nw">P(A) =</span>${FR("{{nombre d'issues favorables}}", "{{nombre total d'issues}}")}</span>`,
          "Une issue est *favorable* quand elle réalise l'événement A."
        ],
        {
          t2: br(
            `S : « obtenir le thème sport »`,
            `P(S) = {${tk(2, '4')}|${tk(1, '10')}} = ${tk(3, '0,4')}`,
            "Il y a 40 % de chances d'obtenir une question de sport."
          )
        }
      )
    );
    {
      const c = pick([
          {
            l: (T_?: any, a?: any, b?: any) =>
              `Un sac contient ${T_} jetons de même taille : ${a} jetons rouges, ${b} jetons verts et des jetons bleus. On tire un jeton au hasard.`,
            e: 'le jeton est rouge',
            g: 'le jeton est bleu',
            n: 'jetons bleus'
          },
          {
            l: (T_?: any, a?: any, b?: any) =>
              `Une tombola propose ${T_} tickets : ${a} tickets font gagner un livre, ${b} font gagner une affiche et les autres sont perdants. On prend un ticket au hasard.`,
            e: 'le ticket fait gagner un livre',
            g: 'le ticket est perdant',
            n: 'tickets perdants'
          },
          {
            l: (T_?: any, a?: any, b?: any) =>
              `Une liste d'attente compte ${T_} personnes : ${a} enfants, ${b} adultes et des seniors. On tire au sort le nom d'une personne.`,
            e: 'la personne est un enfant',
            g: 'la personne est un senior',
            n: 'seniors'
          }
        ]),
        T_ = pick([20, 25, 50]),
        a = R(2, 6),
        b = R(7, 10),
        z = T_ - a - b;
      B.push(
        EXO('Calculer une probabilité', c.l(T_, a, b), { an_: 'q_proba' }),
        X(
          `On note A l'événement « ${c.e} ». Calculer P(A).`,
          (f?: any) => [`P(A) = {${f(a)}|${f(T_)}} = ${f(v4(a / T_))}`],
          `Il y a ${a} issues favorables sur ${T_} issues : P(A) = {${a}|${T_}} = ${nf(a / T_)}`,
          ["Compter les issues favorables, puis le nombre total d'issues."]
        ),
        X(
          `On note B l'événement « ${c.g} ». Calculer P(B).`,
          (f?: any) => [`Nombre de ${c.n} : ${T_} − ${a} − ${b} = ${f(z)}`, `P(B) = {${f(z)}|${f(T_)}} = ${f(v4(z / T_))}`],
          br(`${T_} − ${a} − ${b} = ${z}`, `P(B) = {${z}|${T_}} = ${nf(z / T_)}`),
          ["Le nombre d'issues favorables n'est pas donné : il faut d'abord le calculer."]
        )
      );
    }

    B.push(
      H("3. L'événement contraire"),
      ACT_('Éviter le sport', "Un joueur n'aime pas le sport. Il veut connaître la probabilité de ne pas obtenir ce thème."),
      X(
        'Compter les secteurs, puis compléter.',
        (f?: any) => [
          `P(« obtenir sport ») = {4|10} = ${f(0.4)}`,
          `${f(6)} secteurs ne donnent pas le thème « sport ».`,
          `P(« ne pas obtenir sport ») = {${f(6)}|10} = ${f(0.6)}`
        ],
        br('10 − 4 = 6 secteurs', '{6|10} = 0,6'),
        ['Enlever les secteurs « sport » du nombre total de secteurs.']
      ),
      X(
        'Additionner les deux probabilités.',
        (f?: any) => [`0,4 + 0,6 = ${f(1)}`],
        "À chaque lancer, on obtient le thème « sport » ou on ne l'obtient pas. Les deux événements réunis contiennent toutes les issues : la somme des probabilités est 1.",
        ["0,4, c'est 4 dixièmes. 0,6, c'est 6 dixièmes."]
      ),
      AN('q_contraire'),
      D('def', 'Événement contraire', [
        "L'*événement contraire* de A se produit quand {{A ne se produit pas}}.",
        'Il se note {{¬A}} et se lit « A barre ».'
      ]),
      D('prop', "Probabilité de l'événement contraire", ['<span class="form">P(¬A) = {{1 − P(A)}}</span>'], {
        lg: 'Pour la roue : P(¬S) = 1 − P(S) = 1 − 0,4 = 0,6.'
      })
    );
    {
      const c = pick([
          [
            'un bus arrive en retard',
            'le bus arrive en retard',
            "le bus n'arrive pas en retard",
            "le bus n'arrive jamais",
            'le bus arrive très en retard'
          ],
          [
            'un client paie par carte',
            'le client paie par carte',
            'le client ne paie pas par carte',
            'le client ne paie rien',
            'le client paie toujours par carte'
          ],
          ['une graine germe', 'la graine germe', 'la graine ne germe pas', 'toutes les graines germent', 'la graine germe plus tard']
        ]),
        p = R(12, 88) / 100;
      B.push(
        EXO("Utiliser l'événement contraire", `La probabilité qu'${c[0]} est ${nf(p)}. On note A l'événement « ${c[1]} ».`),
        C(
          "Que signifie l'événement ¬A ?",
          c[2][0].toUpperCase() + c[2].slice(1),
          [c[3], c[4]].map((z?: any) => z[0].toUpperCase() + z.slice(1)),
          "L'événement contraire se produit dans tous les cas où A ne se produit pas, et seulement dans ces cas.",
          ["Mettre la phrase de l'événement A à la forme négative."]
        ),
        X('Calculer sa probabilité.', (f?: any) => [`P(¬A) = ${f(1)} − ${f(p)} = ${f(rnd(1 - p, 2))}`], `P(¬A) = 1 − ${nf(p)} = ${nf(1 - p)}`, [
          'La somme des probabilités de A et de son contraire est 1.'
        ])
      );
    }
    return B;
  };

  /* ----- 2. Fluctuation d'une fréquence ----- */
  const s2 = () => {
    const B: any[] = [];
    B.push(
      H('1. Des résultats qui changent'),
      SIT(
        "Avec la roue du quiz, la probabilité d'obtenir le thème « musique » est 0,2. Une joueuse vient de répondre à 20 questions. Une seule question portait sur la musique. Elle trouve que c'est peu et pense que l'application est truquée. A‑t‑elle raison ?",
        { t: "L'application est-elle truquée ?" }
      ),
      C(
        'Que signifie une probabilité de 0,2 pour le thème « musique » ?',
        'En moyenne, 2 questions sur 10 portent sur la musique',
        ['Il y a toujours exactement 2 questions de musique sur 10', 'En moyenne, 2 questions sur 100 portent sur la musique'],
        "0,2 = {2|10}. C'est une moyenne sur un grand nombre de questions : le hasard peut donner un peu plus ou un peu moins.",
        ["Écrire 0,2 sous la forme d'une fraction de dénominateur 10.", 'Le résultat de chaque question dépend du hasard.']
      ),
      X(
        'En moyenne, combien de questions portent sur la musique ?',
        (f?: any) => [`Sur 10 questions : 0,2 × 10 = ${f(2)}`, `Sur 20 questions : 0,2 × ${f(20)} = ${f(4)}`],
        br('Sur 10 questions : 0,2 × 10 = 2', 'Sur 20 questions, il y en a deux fois plus : 0,2 × 20 = 4'),
        ['Multiplier la probabilité par le nombre de questions.']
      ),
      D(
        'rem',
        'Prévoir un nombre de résultats',
        [
          "Pour prévoir combien de fois un événement se produit, on multiplie {{sa probabilité}} par {{le nombre d'essais}}.",
          'Le nombre obtenu est {{une moyenne}} : le résultat réel peut être différent.'
        ],
        { lg: 'Pour 20 questions : 0,2 × 20 = 4 questions de musique en moyenne.' }
      ),
      ACT_(
        "Comparer avec d'autres parties",
        "La joueuse pouvait donc s'attendre à environ 4 questions de musique, mais elle n'en a eu qu'une. Est-ce le hasard ? Avant d'accuser l'application, elle observe quatre autres parties de 20 questions. La partie A est la sienne."
      ),
      X(
        'Compter les questions de musique de chaque partie. Calculer ensuite les fréquences.',
        (f?: any) => [
          croise(
            ['A', 'B', 'C', 'D', 'E'],
            [
              ['Musique', 1, f(4), 6, f(3), f(5)],
              ['Fréquence', '0,05', f(0.2), f(0.3), f(0.15), f(0.25)]
            ],
            'Partie'
          )
        ],
        br('B : {4|20} = 0,2', 'C : {6|20} = 0,3', 'D : {3|20} = 0,15', 'E : {5|20} = 0,25'),
        ['Compter les carrés verts de chaque ligne.', 'Diviser chaque nombre par 20, le nombre de questions de la partie.'],
        { fig: parties() + legP }
      ),
      C(
        'La roue est la même dans les cinq parties. Que remarque-t-on ?',
        "La fréquence change d'une partie à l'autre",
        ['La fréquence est toujours égale à 0,2', 'La fréquence augmente à chaque partie'],
        'Les fréquences vont de 0,05 à 0,3. Seule la partie B donne exactement 0,2.',
        ['Comparer les cinq fréquences du tableau.']
      ),
      ACT_(
        "Bilan de l'activité",
        "Chaque partie est une liste de 20 résultats obtenus dans les mêmes conditions : c'est un *échantillon*. D'un échantillon à l'autre, la fréquence varie. Ce phénomène porte un nom : la *fluctuation*."
      ),
      D(
        'def',
        'Échantillon',
        [
          'Un *échantillon de taille _n* est {{la liste des résultats}} obtenus quand on répète _n fois {{la même expérience}}.',
          `<span class="form fx"><span class="nw">fréquence =</span>${FR('{{nombre de fois où A se produit}}', "taille de l'échantillon")}</span>`
        ],
        { lg: 'La partie A est un échantillon de taille 20. La fréquence du thème « musique » est {1|20} = 0,05.' }
      ),
      AN('q_fluct'),
      D('def', "Fluctuation d'échantillonnage", [
        "La fréquence d'un événement {{varie d'un échantillon à l'autre}}, même si l'expérience ne change pas.",
        "Ce phénomène s'appelle la *fluctuation d'échantillonnage*. Il est dû {{au hasard}}."
      ]),
      X(
        "Mesurer l'écart entre les fréquences des cinq parties.",
        (f?: any) => [
          `La plus grande fréquence est ${f(0.3)}.`,
          `La plus petite fréquence est ${f(0.05)}.`,
          `L'écart est ${f(0.3)} − ${f(0.05)} = ${f(0.25)}.`
        ],
        '0,3 − 0,05 = 0,30 − 0,05 = 0,25',
        ['Relire la dernière ligne du tableau : 0,05 ; 0,2 ; 0,3 ; 0,15 ; 0,25.']
      ),
      D(
        'def',
        'Étendue des fréquences',
        [
          "L'*étendue* des fréquences est la différence entre {{la plus grande fréquence}} et {{la plus petite fréquence}}.",
          "Plus l'étendue est grande, plus les fréquences sont {{dispersées}}."
        ],
        { lg: 'Pour les cinq parties : 0,3 − 0,05 = 0,25.' }
      )
    );
    {
      const n = pick([20, 50]),
        L: any[] = [];
      while (L.length < 4) {
        const k = R(Math.round(n * 0.3), Math.round(n * 0.7));
        if (!L.includes(k)) L.push(k);
      }
      const F_ = L.map((k?: any) => v4(k / n)),
        M_ = Math.max(...F_),
        m = Math.min(...F_),
        c = pick([
          ['lancent une pièce', 'de « pile »'],
          ['tirent un jeton dans un sac, puis le remettent', 'de jetons rouges']
        ]);
      B.push(
        EXO(
          'Mesurer une fluctuation',
          `Quatre groupes ${c[0]}. Chaque groupe répète l'expérience ${n} fois. Le tableau donne le nombre ${c[1]}.` +
            croise(['1', '2', '3', '4'], [['Nombre', ...L]], 'Groupe')
        ),
        X(
          'Calculer la fréquence de chaque groupe.',
          (f?: any) => [croise(['1', '2', '3', '4'], [['Fréquence', ...F_.map((v?: any) => f(v))]], 'Groupe')],
          br(...L.map((k?: any, i?: any) => `Groupe ${i + 1} : {${k}|${n}} = ${nf(F_[i])}`)),
          [`Diviser chaque nombre par la taille de l'échantillon, ${n}.`]
        ),
        X("Calculer l'étendue des fréquences.", (f?: any) => [`${f(M_)} − ${f(m)} = ${f(rnd(M_ - m, 4))}`], `${nf(M_)} − ${nf(m)} = ${nf(M_ - m)}`, [
          'Repérer la plus grande fréquence et la plus petite.'
        ])
      );
    }

    B.push(
      H('2. Répéter un grand nombre de fois'),
      ACT_(
        'Jouer 2 000 fois avec un ordinateur',
        "Pour aller plus loin, la joueuse utilise une *simulation* : un ordinateur imite la roue et répète l'expérience très vite, un grand nombre de fois. Le graphique montre la fréquence du thème « musique » au fil des questions."
      ),
      X(
        'Lire la courbe violette, puis compléter.',
        (f?: any) => [
          `Après 100 questions, la fréquence est ${f(0.15)}.`,
          `Après 200 questions, la fréquence est ${f(0.25)}.`,
          `Après 1 000 questions, la fréquence est très proche de ${f(0.2)}.`
        ],
        br(
          'Pour 100 questions, la courbe est à la hauteur 0,15.',
          'Pour 200 questions, elle est à la hauteur 0,25.',
          'À la fin, elle suit presque la droite verte, à la hauteur 0,2.'
        ),
        [
          "Sur l'axe horizontal, 1 carreau représente 100 questions. Sur l'axe vertical, 1 carreau représente 0,05.",
          "Repérer le nombre de questions sur l'axe horizontal, monter jusqu'à la courbe, puis lire la hauteur."
        ],
        { fig: stab() }
      ),
      C(
        'Comment la courbe évolue-t-elle quand le nombre de questions augmente ?',
        "Elle varie beaucoup au début, puis elle reste proche d'une même valeur",
        ['Elle varie de plus en plus', "Elle monte sans s'arrêter"],
        'Au début, la fréquence passe de 0,05 à 0,25. Après 600 questions, elle reste tout près de 0,2.',
        ['Comparer le début et la fin de la courbe.']
      ),
      X(
        "L'ordinateur recommence avec cinq parties de 20 questions, puis cinq parties de 100, puis cinq parties de 1 000. Lire le tableau, puis compléter." +
          croise(['20', '100', '1 000'], [['Étendue des fréquences', '0,25', '0,11', '0,03']], 'Questions par partie'),
        (f?: any) => [
          `Quand la taille de l'échantillon augmente, l'étendue ${oN(f, 'diminue', ['augmente', 'diminue'])}.`,
          `Les fréquences sont donc ${oN(f, 'plus proches', ['plus proches', 'plus éloignées'])} les unes des autres.`
        ],
        '0,25 &gt; 0,11 &gt; 0,03 : la fluctuation est plus faible avec de grands échantillons.',
        ['Lire les étendues de gauche à droite.']
      ),
      AN('q_stab'),
      D(
        'prop',
        'Stabilisation de la fréquence',
        [
          "Quand la taille de l'échantillon {{devient très grande}}, la fréquence d'un événement {{se stabilise}} autour de {{sa probabilité}}.",
          'Pour estimer une probabilité inconnue, on calcule donc une fréquence sur {{un très grand échantillon}}.'
        ],
        { f: stab, lg: 'La fréquence du thème « musique » se rapproche de 0,2, la probabilité lue sur la roue.' }
      )
    );
    {
      const c = pick([
          {
            l: (n?: any, k?: any) =>
              `Un gobelet en carton lancé en l'air peut retomber debout ou couché. On le lance ${nf(n)} fois : il retombe ${k} fois debout.`,
            e: 'le gobelet retombe debout',
            p: [0.05, 0.15]
          },
          {
            l: (n?: any, k?: any) => `Un jardinier sème ${nf(n)} graines de la même variété : ${k} graines germent.`,
            e: 'la prochaine graine semée germe',
            p: [0.7, 0.9]
          },
          {
            l: (n?: any, k?: any) => `Une joueuse de basket s'entraîne aux lancers francs. Elle fait ${nf(n)} lancers et en réussit ${k}.`,
            e: 'la joueuse réussisse un lancer franc',
            p: [0.6, 0.85]
          }
        ]),
        n = pick([500, 1000, 2000]),
        k = Math.round((n * (c.p[0] + alea() * (c.p[1] - c.p[0]))) / 5) * 5;
      B.push(
        EXO('Estimer une probabilité', c.l(n, k), { an_: 'q_stab' }),
        X('Calculer la fréquence observée.', (f?: any) => [`{${f(k)}|${f(n)}} = ${f(v4(k / n))}`], `{${k}|${nf(n)}} = ${nf(k / n)}`, [
          "Diviser le nombre de fois où l'événement se produit par la taille de l'échantillon."
        ]),
        C(
          `Quelle est la meilleure estimation de la probabilité que ${c.e} ?`,
          `Environ ${nf(k / n, 2)}`,
          ['0,5, car il y a deux issues', `Environ ${nf(1 - k / n, 2)}`],
          "L'échantillon est très grand : la fréquence observée est proche de la probabilité.",
          ["Deux issues n'ont pas toujours la même chance de se produire."]
        )
      );
    }

    B.push(
      H('3. Garder un esprit critique'),
      ACT_('Retour à la question de départ', 'La joueuse a obtenu une fréquence de 0,05 sur 20 questions, alors que la probabilité est 0,2.'),
      C(
        "Ce résultat prouve-t-il que l'application est truquée ?",
        'Non, car avec 20 questions la fréquence peut être éloignée de 0,2',
        ['Oui, car il fallait obtenir exactement 4 questions de musique', 'Oui, car 0,05 est inférieur à 0,2'],
        "La simulation l'a montré : avec 20 questions, les fréquences sont très dispersées. Ce résultat peut être dû au hasard.",
        ["Relire l'étendue des fréquences pour des parties de 20 questions."]
      ),
      X(
        'Une deuxième application annonce la même probabilité, 0,2. Sur 1 000 questions, 90 portent sur la musique. Calculer la fréquence, puis conclure.',
        (f?: any) => [
          `Fréquence : {90|1000} = ${f(0.09)}`,
          `Avec 1 000 questions, la fréquence devrait être ${oN(f, 'très proche', ['très proche', 'très éloignée'])} de 0,2.`,
          `On ${oN(f, 'peut douter', ['peut douter', 'peut être sûr'])} de la probabilité annoncée.`
        ],
        "{90|1000} = 0,09. L'échantillon est grand et la fréquence est loin de 0,2 : le hasard explique difficilement un tel écart.",
        ['Relire la propriété de stabilisation de la fréquence.']
      ),
      AN('q_doute'),
      D('meth', 'Comparer une fréquence et une probabilité', [
        'Calculer {{la fréquence observée}} et la comparer à la probabilité.',
        "Regarder {{la taille de l'échantillon}}.",
        'Avec un petit échantillon, un écart peut être dû {{au hasard}}. Avec un très grand échantillon, un écart important est {{suspect}}.'
      ])
    );
    {
      const g = alea() < 0.5,
        n = g ? 1000 : 10,
        k = g ? R(30, 36) * 20 : 7;
      B.push(
        EXO(
          'Critiquer une affirmation',
          `Une personne lance une pièce ${nf(n)} fois et obtient ${k} fois « pile ». Elle affirme : « Cette pièce n'est pas équilibrée. » Une pièce est équilibrée quand la probabilité d'obtenir « pile » est 0,5.`,
          { an_: 'q_doute' }
        ),
        N('Calculer la fréquence de « pile ».', v4(k / n), `{${k}|${nf(n)}} = ${nf(k / n)}`, [
          'Diviser le nombre de « pile » par le nombre de lancers.'
        ]),
        C(
          'Que peut-on répondre à cette personne ?',
          g
            ? "L'affirmation est crédible, car l'échantillon est grand et la fréquence est loin de 0,5"
            : "On ne peut pas conclure, car l'échantillon est trop petit",
          g
            ? ['On ne peut pas conclure, car la fréquence varie toujours beaucoup', 'La pièce est équilibrée, car le hasard explique tout']
            : ["L'affirmation est vraie, car il fallait obtenir 5 fois « pile »", "La pièce est équilibrée, c'est certain"],
          g
            ? 'Avec 1 000 lancers, la fréquence devrait être très proche de 0,5.'
            : 'Avec 10 lancers seulement, obtenir 7 fois « pile » arrive souvent, même avec une pièce équilibrée.',
          ["Regarder d'abord le nombre de lancers."]
        )
      );
    }
    return B;
  };

  /* ----- 3. Dénombrer ----- */
  const sommes = (n?: any, s?: any) =>
    croise(
      Array.from({ length: n }, (_?: any, k?: any) => k + 1),
      Array.from({ length: n }, (_?: any, a?: any) => [a + 1, ...Array.from({ length: n }, (_?: any, b?: any) => a + b + 2)]),
      '+'
    );
  const s3 = () => {
    const B: any[] = [];
    B.push(
      H('1. Avec un tableau'),
      SIT(
        "Avant une partie en ligne, l'application donne au hasard un avatar à chacun des deux joueurs. Il y a 4 avatars : chat, lion, ours et panda. Les deux joueurs peuvent recevoir le même avatar. Quelle est la probabilité que cela arrive ?",
        { t: 'La partie en ligne', f: avatars }
      ),
      X(
        'Compter toutes les possibilités.',
        (f?: any) => [
          `Si le joueur 1 reçoit le chat, il y a ${f(4)} possibilités pour le joueur 2.`,
          `C'est pareil pour chacun des ${f(4)} avatars du joueur 1.`,
          `En tout, il y a ${f(4)} × ${f(4)} = ${f(16)} possibilités.`
        ],
        '4 possibilités pour chacun des 4 avatars du joueur 1 : 4 × 4 = 16',
        ['Le joueur 2 peut aussi recevoir le chat.']
      ),
      ACT_(
        'Tout écrire sans rien oublier',
        "On désigne chaque avatar par sa première lettre. Dans chaque case du tableau, la première lettre est l'avatar du joueur 1 et la seconde est celui du joueur 2."
      ),
      X(
        'Lire le tableau, puis calculer la probabilité cherchée.' + duel(),
        (f?: any) => [
          `Dans ${f(4)} cases, les deux avatars sont identiques.`,
          `Le tableau contient ${f(16)} cases.`,
          `P(« même avatar ») = {${f(4)}|${f(16)}} = ${f(0.25)}`
        ],
        br('Cases favorables : (C ; C), (L ; L), (O ; O) et (P ; P).', '{4|16} = 0,25, soit 25 %'),
        [
          'Chercher les cases où la même lettre est écrite deux fois.',
          'Toutes les cases ont la même chance : diviser le nombre de cases favorables par le nombre total de cases.'
        ]
      ),
      AN('q_table'),
      ACT_(
        "Bilan de l'activité",
        "L'expérience se fait en deux étapes : un avatar pour le joueur 1, puis un avatar pour le joueur 2. Chaque étape s'appelle une *épreuve*. Le tableau permet de compter toutes les issues sans en oublier : on dit que l'on *dénombre* les issues."
      ),
      D(
        'meth',
        'Dénombrer avec un tableau à double entrée',
        [
          'Écrire les issues de {{la première épreuve}} en lignes et celles de {{la deuxième épreuve}} en colonnes.',
          "Chaque case représente {{une issue}} de l'expérience complète.",
          'Compter les cases favorables, puis diviser par {{le nombre total de cases}}.'
        ],
        { p: "*Dénombrer*, c'est compter toutes les issues, sans oubli et sans répétition. Une *épreuve* est une étape de l'expérience." }
      )
    );
    {
      const n = pick([4, 6]),
        s = R(4, n === 4 ? 6 : 9),
        k = Math.min(s - 1, 2 * n + 1 - s),
        t = n * n;
      B.push(
        EXO(
          'Additionner deux dés',
          `On lance deux dés équilibrés à ${n} faces, numérotées de 1 à ${n}. On additionne les deux nombres obtenus. Le tableau donne la somme dans chaque cas.` +
            sommes(n),
          { an_: 'q_table' }
        ),
        X(
          `Calculer la probabilité d'obtenir une somme égale à ${s}.`,
          (f?: any) => [
            `Nombre total de cases : ${f(t)}`,
            `Nombre de cases où la somme est ${s} : ${f(k)}`,
            `P(« la somme est ${s} ») = {${f(k)}|${f(t)}}`
          ],
          br(`${n} × ${n} = ${t} cases`, `La somme ${s} apparaît dans ${k} cases.`, `La probabilité est {${k}|${t}}.`),
          [`Repérer toutes les cases où est écrit le nombre ${s}. Elles sont placées en diagonale.`]
        ),
        C(
          `La somme ${s} est-elle plus probable que la somme 2 ?`,
          'Oui, car plus de cases donnent cette somme',
          ['Non, car chaque somme a la même probabilité', 'Non, car 2 est le plus petit nombre'],
          `La somme 2 apparaît dans une seule case. La somme ${s} apparaît dans ${k} cases.`,
          ['Compter les cases où la somme est égale à 2.']
        )
      );
    }

    B.push(
      H('2. Avec un arbre'),
      ACT_(
        'Trois réponses au hasard',
        "À la fin de la partie, le joueur doit dire si trois affirmations sont vraies ou fausses. Il ne connaît pas les réponses et répond au hasard. Il gagne un bonus s'il a au moins deux réponses justes sur trois."
      ),
      C(
        'Pourquoi un tableau à double entrée ne suffit-il plus ?',
        "Il y a trois épreuves, et un tableau à double entrée n'en montre que deux",
        ['Il y a trop peu de réponses possibles', 'Le joueur répond au hasard'],
        "Les lignes servent à une épreuve et les colonnes à une autre. Il n'y a pas de place pour la troisième.",
        ['Compter le nombre de réponses que donne le joueur.']
      ),
      ACT_(
        'Un autre outil',
        'On note J une réponse juste et F une réponse fausse. À chaque affirmation, on trace deux branches : une pour J, une pour F.'
      ),
      X(
        "Suivre l'arbre de gauche à droite, puis compter.",
        (f?: any) => [
          `Après une affirmation, il y a ${f(2)} possibilités.`,
          `Après deux affirmations, il y a ${f(4)} possibilités.`,
          `Après trois affirmations, il y a ${f(8)} possibilités.`
        ],
        br('2 × 2 = 4', '4 × 2 = 8'),
        ['À chaque étape, compter les lettres écrites dans la colonne.'],
        { fig: vfArbre() }
      ),
      X(
        'Chaque trajet complet, de gauche à droite, donne une issue. Compter les trajets.',
        (f?: any) => [
          `Trajets avec 3 lettres J : ${f(1)}`,
          `Trajets avec exactement 2 lettres J : ${f(3)}`,
          `Trajets qui font gagner le bonus : ${f(4)}`,
          `P(« gagner le bonus ») = {${f(4)}|${f(8)}} = ${f(0.5)}`
        ],
        br('3 réponses justes : J J J.', '2 réponses justes : J J F, J F J et F J J.', '1 + 3 = 4 trajets favorables sur 8, donc {4|8} = 0,5'),
        ["Suivre chaque trajet du point de départ jusqu'au bout et compter les J.", '« Au moins deux » signifie deux ou trois.'],
        { fig: vfArbre(0, (f?: any) => f.join(' ')) }
      ),
      AN('q_arbre'),
      D(
        'def',
        'Arbre de dénombrement',
        [
          "Un *arbre de dénombrement* est un schéma où chaque *branche* représente {{une issue d'une épreuve}}.",
          "Un *chemin* est un trajet complet, du départ jusqu'au bout. Chaque chemin représente {{une issue}} de l'expérience."
        ],
        {
          f: () =>
            vfArbre(
              (f?: any) => f.filter((z?: any) => z === 'J').length > 1,
              (f?: any) => f.join(' ')
            ),
          lg: 'Les 4 chemins orange font gagner le bonus.'
        }
      ),
      D(
        'meth',
        'Dénombrer avec un arbre',
        [
          'Tracer une branche pour chaque issue de la première épreuve.',
          "Au bout de chaque branche, tracer {{les branches de l'épreuve suivante}}.",
          'Compter {{les chemins favorables}}, puis diviser par {{le nombre total de chemins}}.'
        ],
        { p: 'Cette méthode convient quand tous les chemins ont la même chance.' }
      )
    );
    {
      const c = pick([
        {
          l: 'Un self propose 2 entrées (soupe, tarte), 3 plats (pâtes, riz, frites) et 2 desserts (glace, yaourt). Une personne choisit au hasard une entrée, un plat et un dessert.',
          n: [
            ['S', 'T'],
            ['P', 'R', 'F'],
            ['G', 'Y']
          ],
          q: 'le menu contienne des frites et une glace',
          b: (f?: any) => f[1] === 'F' && f[2] === 'G',
          k: 2,
          a: ['Repérer les chemins qui passent par F, puis par G.']
        },
        {
          l: 'Une personne choisit sa tenue au hasard : un haut parmi 2 (blanc, noir), un bas parmi 3 (jean, short, survêtement) et une paire de chaussures parmi 2 (baskets, tongs).',
          n: [
            ['B', 'N'],
            ['J', 'S', 'V'],
            ['K', 'T']
          ],
          leg: 'B : haut blanc ; N : haut noir ; J : jean ; S : short ; V : survêtement ; K : baskets ; T : tongs.',
          q: 'la personne porte un short et des tongs',
          b: (f?: any) => f[1] === 'S' && f[2] === 'T',
          k: 2,
          a: ['Repérer les chemins qui passent par S, puis par T.']
        }
      ]);
      B.push(
        EXO('Utiliser un arbre', c.l + (c.leg ? '<br>' + c.leg : ' On désigne chaque choix par sa première lettre.'), {
          an_: 'q_arbre',
          f: () => arbD(c.n.map((z?: any) => () => z))
        }),
        X('Calculer le nombre total de chemins.', (f?: any) => [`${f(2)} × ${f(3)} × ${f(2)} = ${f(12)}`], '2 × 3 × 2 = 12 chemins', [
          "Multiplier le nombre de choix de chaque étape, dans l'ordre."
        ]),
        X(
          `Calculer la probabilité que ${c.q}.`,
          (f?: any) => [`Nombre de chemins favorables : ${f(c.k)}`, `P = {${f(c.k)}|12} = {1|${f(6)}}`],
          br(`${c.k} chemins sont favorables.`, `{2|12} = {1|6}`),
          [...c.a, 'Pour simplifier la fraction, diviser le numérateur et le dénominateur par 2.']
        )
      );
    }
    {
      const N_ = pick([
          ['Ana', 'Bilal', 'Chloé', 'Dina'],
          ['Aya', 'Bastien', 'Célia', 'David']
        ]),
        L_: any[] = ['A', 'B', 'C', 'D'],
        c = pick([
          ['le premier nom désigne la personne qui parle, le second celle qui prend des notes', 'une présentation'],
          ['le premier nom désigne la personne qui tient le score, le second celle qui arbitre', 'un tournoi']
        ]),
        w = R(0, 3);
      B.push(
        EXO(
          'Tirer deux noms sans répétition',
          `On tire au sort deux noms différents parmi ${N_.slice(0, 3).join(', ')} et ${N_[3]} pour ${c[1]} : ${c[0]}. On désigne chaque personne par sa première lettre.`,
          { an_: 'q_arbre', f: () => arbD([() => L_, (ch?: any) => L_.filter((z?: any) => !ch.includes(z))]) }
        ),
        C(
          "Pourquoi n'y a-t-il que 3 branches à la deuxième étape ?",
          'La personne déjà tirée ne peut pas être tirée une deuxième fois',
          ["Le deuxième tirage n'est pas fait au hasard", 'On a oublié une branche'],
          'Les deux noms sont différents : après le premier tirage, il reste 3 noms.',
          ["Relire l'énoncé : les deux noms sont différents."]
        ),
        X(
          `Calculer la probabilité de tirer le nom « ${N_[w]} », en premier ou en second.`,
          (f?: any) => [
            `Nombre total de chemins : ${f(4)} × ${f(3)} = ${f(12)}`,
            `Nombre de chemins où figure ${L_[w]} : ${f(6)}`,
            `P = {${f(6)}|${f(12)}} = ${f(0.5)}`
          ],
          br('4 × 3 = 12 chemins', `${L_[w]} en premier : 3 chemins. ${L_[w]} en second : 3 chemins.`, '{6|12} = 0,5'),
          [`Compter les chemins qui commencent par ${L_[w]}, puis ceux qui se terminent par ${L_[w]}.`]
        )
      );
    }
    B.push(
      D('rem', 'Tableau ou arbre ?', [
        'Avec deux épreuves, on peut utiliser {{un tableau ou un arbre}}.',
        'Avec trois épreuves ou plus, on utilise {{un arbre}}.'
      ])
    );
    return B;
  };

  /* ----- exercices ----- */
  const fr_ = (f?: any, a?: any, b?: any) => `{${f(a)}|${f(b)}}`;
  serie(
    'sq2a',
    'Hasard et probabilités',
    [
      () => {
        const [e, i, n] = pick([
          ['On lance un dé à 6 faces', 'Obtenir 5', ['Lancer le dé', 'Le nombre 6 est pair']],
          ['On lance une pièce', 'Obtenir « pile »', ['Lancer la pièce', 'La pièce est ronde']],
          ['On tire une carte dans un jeu', 'Obtenir le roi de cœur', ['Mélanger le jeu', 'Tirer une carte']]
        ]);
        return C(`${e}. Laquelle de ces phrases décrit une issue de l'expérience ?`, i, n, "Une issue est un résultat possible de l'expérience.");
      },
      () => {
        const n = pick([8, 10, 12, 20]),
          k = R(3, n - 2);
        return X(
          `On lance un dé équilibré à ${n} faces, numérotées de 1 à ${n}. Calculer la probabilité d'obtenir le nombre ${k}.`,
          (f?: any) => [`P = ${fr_(f, 1, n)}`],
          `Une seule issue est favorable, sur ${n} issues : la probabilité est {1|${n}}.`
        );
      },
      () => {
        const a = R(2, 9),
          b = R(2, 9),
          t = pick([20, 25]),
          c = t - a - b;
        return X(
          `Un sac contient ${a} billes rouges, ${b} billes jaunes et ${c} billes noires. Elles ont toutes la même taille. On tire une bille au hasard. Calculer la probabilité qu'elle soit rouge.`,
          (f?: any) => [`Nombre total de billes : ${f(t)}`, `P(« rouge ») = ${fr_(f, a, t)} = ${f(v4(a / t))}`],
          br(`${a} + ${b} + ${c} = ${t}`, `{${a}|${t}} = ${nf(a / t)}`)
        );
      },
      () => {
        const p = R(5, 95) / 100,
          c = pick([
            ['il pleuve demain', 'il ne pleuve pas demain'],
            ['une équipe gagne son match', 'cette équipe ne gagne pas son match'],
            ["un train soit à l'heure", "ce train ne soit pas à l'heure"]
          ]);
        return N(
          `La probabilité qu'${c[0]} est ${nf(p)}. Quelle est la probabilité ${c[1][0] === 'i' ? "qu'" : 'que '}${c[1]} ?`,
          rnd(1 - p, 2),
          `C'est l'événement contraire : 1 − ${nf(p)} = ${nf(1 - p)}.`
        );
      },
      () =>
        Y(
          'Associer chaque événement à sa description, quand on lance un dé à 6 faces.',
          [
            ['Obtenir un nombre inférieur à ' + R(7, 9), 'Événement certain'],
            ['Obtenir le nombre ' + R(7, 12), 'Événement impossible'],
            ['Obtenir ' + R(1, 6), "Événement formé d'une seule issue"],
            ['Obtenir un nombre pair', 'Événement formé de trois issues']
          ],
          'Les issues sont 1, 2, 3, 4, 5 et 6.'
        )
    ],
    [
      () => {
        const n = pick([10, 12, 20]),
          [t, g] = pick([
            ['un nombre pair', (k?: any) => k % 2 === 0],
            ['un multiple de 3', (k?: any) => k % 3 === 0],
            ['un nombre strictement supérieur à 7', (k?: any) => k > 7],
            ['un multiple de 5', (k?: any) => k % 5 === 0]
          ]),
          a = Array.from({ length: n }, (_?: any, k?: any) => k + 1).filter(g).length;
        return X(
          `On tire au hasard un jeton parmi ${n} jetons numérotés de 1 à ${n}. Calculer la probabilité d'obtenir ${t}.`,
          (f?: any) => [`Nombre d'issues favorables : ${f(a)}`, `P = ${fr_(f, a, n)}`],
          `Issues favorables : ${Array.from({ length: n }, (_?: any, k?: any) => k + 1)
            .filter(g)
            .join(' ; ')}. La probabilité est {${a}|${n}}.`
        );
      },
      () => {
        const t = pick([20, 25, 40, 50]),
          a = R(3, t - 5);
        return N(
          `Dans une classe de ${t} élèves, ${a} élèves étudient l'espagnol. On choisit un élève au hasard. Quelle est la probabilité, en pourcentage, qu'il étudie l'espagnol ?`,
          rnd((a / t) * 100, 2),
          `{${a}|${t}} = ${nf(a / t)}, soit ${nf((a / t) * 100)} %`,
          [],
          { unit: '%' }
        );
      },
      () => {
        const t = 20,
          a = R(3, 7),
          b = R(4, 8);
        return X(
          `Un paquet contient ${t} bonbons : ${a} à la fraise, ${b} au citron et les autres à la menthe. On prend un bonbon au hasard. Calculer la probabilité qu'il soit à la menthe.`,
          (f?: any) => [`Nombre de bonbons à la menthe : ${f(t - a - b)}`, `P(« menthe ») = ${fr_(f, t - a - b, t)} = ${f(v4((t - a - b) / t))}`],
          br(`${t} − ${a} − ${b} = ${t - a - b}`, `{${t - a - b}|${t}} = ${nf((t - a - b) / t)}`)
        );
      },
      () => {
        const t = pick([30, 50, 60]),
          a = R(4, 12);
        return X(
          `Une boîte contient ${t} ampoules, dont ${a} sont grillées. On prend une ampoule au hasard. On note G l'événement « l'ampoule est grillée ». Compléter.`,
          (f?: any) => [`P(G) = ${fr_(f, a, t)}`, `P(¬G) = ${fr_(f, t - a, t)}`],
          br(`${a} ampoules grillées sur ${t} : {${a}|${t}}`, `${t} − ${a} = ${t - a} ampoules en état de marche : {${t - a}|${t}}`)
        );
      },
      () => {
        const v = pick([1.2, 1.4, -0.3]),
          b = pick([0.35, 0.6, 0.05]);
        return C(
          'Un élève a calculé trois probabilités. Laquelle est forcément fausse ?',
          nf(v),
          [nf(b), '1'],
          `Une probabilité est toujours comprise entre 0 et 1. Le nombre ${nf(v)} ne convient pas.`
        );
      }
    ],
    [
      () => {
        const a = R(2, 5),
          b = R(2, 5),
          n = 10,
          d = R(2, 5),
          e = 20 - d;
        return X(
          `Pour gagner, il faut tirer un ticket gagnant. La boîte 1 contient ${a} tickets gagnants sur 10. La boîte 2 contient ${2 * a + 1} tickets gagnants sur 20. Dans quelle boîte a-t-on le plus de chances de gagner ?`,
          (f?: any) => [
            `Boîte 1 : P = ${f(a / 10)}`,
            `Boîte 2 : P = ${f(v4((2 * a + 1) / 20))}`,
            `Il vaut mieux choisir la boîte ${oN(f, '2', ['1', '2'])}.`
          ],
          br(`{${a}|10} = ${nf(a / 10)}`, `{${2 * a + 1}|20} = ${nf((2 * a + 1) / 20)}`)
        );
      },
      () => {
        const p = pick([0.2, 0.25, 0.4, 0.3]),
          t = pick([20, 40, 60]);
        return N(
          `Un sac contient ${t} boules. La probabilité de tirer une boule verte est ${nf(p)}. Combien le sac contient-il de boules vertes ?`,
          rnd(p * t),
          `${nf(p)} × ${t} = ${nf(p * t)}`
        );
      },
      () => {
        const p = R(1, 3) / 10,
          q = R(2, 4) / 10,
          z = rnd(1 - p - q, 1);
        return X(
          `Un feu tricolore est vert, orange ou rouge. Quand une personne arrive, la probabilité qu'il soit orange est ${nf(p / 2)} et la probabilité qu'il soit vert est ${nf(q)}. Calculer la probabilité qu'il soit rouge.`,
          (f?: any) => [`P(« orange ou vert ») = ${f(v4(p / 2 + q))}`, `P(« rouge ») = 1 − ${f(v4(p / 2 + q))} = ${f(v4(1 - p / 2 - q))}`],
          br(
            `${nf(p / 2)} + ${nf(q)} = ${nf(p / 2 + q)}`,
            `« Rouge » est le contraire de « orange ou vert » : 1 − ${nf(p / 2 + q)} = ${nf(1 - p / 2 - q)}`
          )
        );
      },
      () => {
        const r = R(3, 6),
          b = r + R(2, 4);
        return C(
          `Un sac contient ${r} boules rouges et ${b} boules bleues. Un élève affirme : « Il y a deux couleurs, donc la probabilité de tirer une boule rouge est {1|2}. » A-t-il raison ?`,
          `Non, car la probabilité est {${r}|${r + b}}`,
          ['Oui, car les deux couleurs ont la même chance', `Non, car la probabilité est {${r}|${b}}`],
          `Les issues équiprobables sont les ${r + b} boules, et non les deux couleurs.`
        );
      },
      () => {
        const a = R(3, 6),
          n = pick([20, 25]),
          k = R(2, 5);
        return X(
          `Un sac contient ${n - k} jetons, dont ${a} jetons dorés. On ajoute ${k} jetons dorés, puis on tire un jeton au hasard. Calculer la probabilité qu'il soit doré.`,
          (f?: any) => [`Nombre de jetons dorés : ${f(a + k)}`, `Nombre total de jetons : ${f(n)}`, `P(« doré ») = ${f(v4((a + k) / n))}`],
          br(`${a} + ${k} = ${a + k}`, `${n - k} + ${k} = ${n}`, `{${a + k}|${n}} = ${nf((a + k) / n)}`)
        );
      }
    ],
    {
      v: [
        "Une issue est un résultat possible d'une expérience aléatoire.",
        "La probabilité d'un événement est comprise entre 0 et 1.",
        "La probabilité d'un événement certain est 1.",
        'P(A) + P(¬A) = 1'
      ],
      f: [
        ['Une probabilité peut être égale à 1,5.', 'Une probabilité est comprise entre 0 et 1.'],
        ["La probabilité d'un événement impossible est 1.", "La probabilité d'un événement impossible est 0."],
        ["L'univers est l'issue la plus probable.", "L'univers est l'ensemble de toutes les issues."],
        ['Quand on lance une roue deux fois, on obtient forcément deux résultats différents.', 'Le même résultat peut sortir deux fois.']
      ],
      r: [
        ['Issue', 'Résultat possible'],
        ['Univers', 'Ensemble de toutes les issues'],
        ['Événement impossible', 'Sa probabilité est 0'],
        ['Événement certain', 'Sa probabilité est 1'],
        ['Événement contraire de A', 'Se produit quand A ne se produit pas']
      ],
      o: ['Compter toutes les issues.', 'Compter les issues favorables.', "Diviser le nombre d'issues favorables par le nombre total d'issues."]
    }
  );

  serie(
    'sq2b',
    "Fluctuation d'une fréquence",
    [
      () => {
        const n = pick([20, 25, 50, 100]),
          k = R(4, n - 4),
          c = pick([
            ['On lance une pièce', '« pile »'],
            ['On fait tourner une roue', 'un secteur rouge']
          ]);
        return N(
          `${c[0]} ${n} fois. On obtient ${k} fois ${c[1]}. Calculer la fréquence correspondante, sous forme décimale.`,
          v4(k / n),
          `{${k}|${n}} = ${nf(k / n)}`
        );
      },
      () => {
        const [e, p, b] = pick([
          ['« pile » avec une pièce équilibrée', '0,5', ['0,25', '1']],
          ['un nombre pair avec un dé équilibré à 6 faces', '0,5', ['0,3', '1']],
          ['un nombre strictement inférieur à 3 avec un dé équilibré à 10 faces', '0,2', ['0,3', '0,02']]
        ]);
        return C(
          `On répète un très grand nombre de fois la même expérience : obtenir ${e}. Autour de quel nombre la fréquence se stabilise-t-elle ?`,
          p,
          b,
          "La fréquence se stabilise autour de la probabilité de l'événement."
        );
      },
      () => {
        const L: any[] = [];
        while (L.length < 4) {
          const v = R(30, 70) / 100;
          if (!L.includes(v)) L.push(v);
        }
        const a = Math.max(...L),
          b = Math.min(...L);
        return N(
          `Quatre groupes lancent une pièce 50 fois. Ils obtiennent ces fréquences de « pile » : ${L.map((v?: any) => nf(v)).join(' ; ')}. Calculer l'étendue des fréquences.`,
          rnd(a - b, 2),
          `${nf(a)} − ${nf(b)} = ${nf(a - b)}`
        );
      },
      () => {
        const n = pick([10, 20, 50]);
        return C(
          `On lance ${n} fois une pièce équilibrée. Obtient-on toujours ${n / 2} fois « pile » ?`,
          "Non, le résultat varie d'un échantillon à l'autre",
          ['Oui, car la probabilité est 0,5', `Non, on obtient toujours moins de ${n / 2} fois « pile »`],
          "C'est la fluctuation d'échantillonnage : le nombre de « pile » varie à cause du hasard."
        );
      },
      () => {
        const L = shuffle([
          [R(1, 3) * 10, 'petit'],
          [R(1, 4) * 100 + 50, 'moyen'],
          [R(2, 9) * 1000, 'grand']
        ]);
        return C(
          `On veut estimer une probabilité avec une simulation. Quelle taille d'échantillon donne la meilleure estimation ?`,
          nf(L.find((z?: any) => z[1] === 'grand')[0]),
          L.filter((z?: any) => z[1] !== 'grand').map((z?: any) => nf(z[0])),
          "Plus l'échantillon est grand, plus la fréquence est proche de la probabilité, sauf exception."
        );
      }
    ],
    [
      () => {
        const n = pick([600, 1200, 3000]),
          k = R(1, 6);
        return N(
          `On lance ${nf(n)} fois un dé équilibré à 6 faces. À combien de fois le nombre ${k} peut-on s'attendre, environ ?`,
          n / 6,
          `{1|6} × ${nf(n)} = ${nf(n / 6)}. Le résultat obtenu sera proche de ce nombre, mais pas forcément égal.`
        );
      },
      () => {
        const n = pick([500, 1000, 2000]),
          k = (R(15, 40) * n) / 100,
          c = pick(['Un bouchon en plastique', 'Un jeton déformé']);
        return X(
          `${c} lancé en l'air retombe sur le côté A ou sur le côté B. Sur ${nf(n)} lancers, il retombe ${k} fois sur le côté A. Estimer la probabilité de chaque issue.`,
          (f?: any) => [`P(« côté A ») ≈ ${f(v4(k / n))}`, `P(« côté B ») ≈ ${f(v4(1 - k / n))}`],
          br(`{${k}|${nf(n)}} = ${nf(k / n)}`, `1 − ${nf(k / n)} = ${nf(1 - k / n)}`)
        );
      },
      () => {
        return Y(
          'Trois séries de cinq échantillons ont été simulées avec la même expérience. Associer chaque étendue des fréquences à la taille des échantillons.',
          [
            [`Étendue : 0,${R(28, 40)}`, '20'],
            [`Étendue : 0,1${R(0, 4)}`, '200'],
            [`Étendue : 0,0${R(1, 3)}`, '5 000']
          ],
          "Plus la taille des échantillons est grande, plus l'étendue est petite."
        );
      },
      () => {
        const n = 50,
          L: any[] = [R(5, 8), R(9, 12), R(13, 16)];
        return X(
          `Une roue tourne ${n} fois dans chacun des trois stands d'une fête. Le secteur gagnant sort ${L[0]} fois au stand 1, ${L[1]} fois au stand 2 et ${L[2]} fois au stand 3. Calculer l'étendue des fréquences.`,
          (f?: any) => [`Plus grande fréquence : ${f(L[2] / n)}`, `Plus petite fréquence : ${f(L[0] / n)}`, `Étendue : ${f(v4((L[2] - L[0]) / n))}`],
          br(`{${L[2]}|${n}} = ${nf(L[2] / n)}`, `{${L[0]}|${n}} = ${nf(L[0] / n)}`, `${nf(L[2] / n)} − ${nf(L[0] / n)} = ${nf((L[2] - L[0]) / n)}`)
        );
      },
      () => {
        const k = R(4, 7);
        return C(
          `Une pièce équilibrée vient de donner ${k} fois de suite « pile ». Quelle est la probabilité d'obtenir « pile » au lancer suivant ?`,
          '0,5',
          ['Moins de 0,5', 'Plus de 0,5'],
          'La pièce ne garde aucun souvenir des lancers précédents : la probabilité reste 0,5.'
        );
      }
    ],
    [
      () => {
        const p = R(2, 7),
          n = pick([1000, 2000]),
          k = (n * p) / 10 + pick([-1, 1]) * R(3, 12);
        return X(
          `Un sac contient 10 boules, rouges ou noires. On tire une boule, on note sa couleur, puis on la remet. On recommence ${nf(n)} fois et on obtient ${nf(k)} boules rouges. Estimer le contenu du sac.`,
          (f?: any) => [`Fréquence, arrondie au dixième : ${f(p / 10)}`, `Nombre de boules rouges, le plus probablement : ${f(p)}`],
          br(`{${nf(k)}|${nf(n)}} ≈ ${nf(p / 10)}`, `${nf(p / 10)} × 10 = ${p}`)
        );
      },
      () => {
        const g = alea() < 0.5,
          n = g ? 2000 : 20,
          k = g ? pick([1240, 1300, 760]) : pick([13, 7, 14]);
        return C(
          `Une pièce est lancée ${nf(n)} fois. On obtient ${nf(k)} fois « pile », soit une fréquence de ${nf(k / n)}. Que peut-on dire de cette pièce ?`,
          g ? "On peut penser qu'elle n'est pas équilibrée" : 'On ne peut pas conclure',
          [g ? 'On ne peut pas conclure' : "On est sûr qu'elle n'est pas équilibrée", "On est sûr qu'elle est équilibrée"],
          g
            ? `Avec ${nf(n)} lancers, la fréquence devrait être très proche de 0,5.`
            : `Avec ${n} lancers seulement, un tel écart est souvent dû au hasard.`
        );
      },
      () => {
        const p = pick([0.1, 0.2, 0.25]),
          n = 1000,
          k = rnd(p * n) + R(-6, 6);
        return X(
          `Un fabricant de céréales annonce que ${nf(p * 100)} % des paquets contiennent un cadeau. Une association ouvre ${nf(n)} paquets et trouve ${k} cadeaux. Compléter.`,
          (f?: any) => [
            `Fréquence observée : ${f(k / n)}`,
            `Probabilité annoncée : ${f(p)}`,
            `L'annonce du fabricant est ${oN(f, 'crédible', ['crédible', 'peu crédible'])}.`
          ],
          `{${k}|${nf(n)}} = ${nf(k / n)}. Cette fréquence est très proche de ${nf(p)} : l'annonce est crédible.`
        );
      },
      () => {
        const a = pick([
          [0.08, 0.31],
          [0.06, 0.29],
          [0.1, 0.34]
        ]);
        return C(
          `On a simulé dix échantillons avec une expérience de probabilité 0,2. Les fréquences vont de ${nf(a[0])} à ${nf(a[1])}. Quelle est la taille la plus vraisemblable des échantillons ?`,
          '30',
          ['3 000', '30 000'],
          'Les fréquences sont très dispersées : les échantillons sont petits.'
        );
      },
      () => {
        const n = pick([40, 50]),
          k = R(6, 9),
          m = R(28, 34) * 10;
        return X(
          `Un joueur calcule sa fréquence de victoire. Sur ses ${n} premières parties, il en gagne ${k}. Sur ses 1 000 premières parties, il en gagne ${m}. Quelle fréquence donne la meilleure estimation de sa probabilité de gagner ?`,
          (f?: any) => [
            `Fréquence sur ${n} parties : ${f(v4(k / n))}`,
            `Fréquence sur 1 000 parties : ${f(m / 1000)}`,
            `La meilleure estimation est ${f(m / 1000)}.`
          ],
          br(
            `{${k}|${n}} = ${nf(k / n)}`,
            `{${m}|1000} = ${nf(m / 1000)}`,
            'Le second échantillon est beaucoup plus grand : on choisit sa fréquence.'
          )
        );
      }
    ],
    {
      v: [
        "La fréquence varie d'un échantillon à l'autre.",
        'Avec un très grand échantillon, la fréquence est proche de la probabilité.',
        "L'étendue des fréquences diminue quand la taille des échantillons augmente.",
        'Une fréquence est comprise entre 0 et 1.'
      ],
      f: [
        ['La fréquence est toujours égale à la probabilité.', 'La fréquence fluctue autour de la probabilité.'],
        ['Après cinq « pile » de suite, « face » devient plus probable.', 'La pièce ne garde aucun souvenir : la probabilité reste 0,5.'],
        ['Un échantillon de taille 10 suffit pour connaître une probabilité avec précision.', 'Il faut un très grand échantillon.'],
        [
          "Si la fréquence n'est pas égale à la probabilité, l'expérience est truquée.",
          'Un écart peut être dû au hasard, surtout avec un petit échantillon.'
        ]
      ],
      r: [
        ['Échantillon', "Liste des résultats obtenus en répétant l'expérience"],
        ['Fluctuation', "Variation de la fréquence d'un échantillon à l'autre"],
        ['Étendue', 'Plus grande fréquence moins plus petite fréquence'],
        ['Simulation', 'Expérience imitée par un ordinateur']
      ],
      o: ['Calculer la fréquence observée.', 'La comparer à la probabilité.', "Regarder la taille de l'échantillon.", 'Conclure.']
    }
  );

  serie(
    'sq2c',
    'Dénombrement',
    [
      () => {
        const a = R(2, 6),
          b = R(2, 5),
          c = pick([
            ['un parfum de glace', 'un biscuit'],
            ['un film', 'une séance'],
            ['une couleur de coque', 'une taille de téléphone']
          ]);
        return X(
          `On choisit au hasard ${c[0]} parmi ${a}, puis ${c[1]} parmi ${b}. Combien de choix différents sont possibles ?`,
          (f?: any) => [`${f(a)} × ${f(b)} = ${f(a * b)}`],
          `Pour chacun des ${a} premiers choix, il y a ${b} possibilités : ${a} × ${b} = ${a * b}.`
        );
      },
      () => {
        const [L, C2] = pick([
            [
              ['P', 'F'],
              [1, 2, 3, 4]
            ],
            [
              ['R', 'V', 'B'],
              [1, 2, 3]
            ]
          ]),
          i = R(0, L.length - 1),
          j = R(1, C2.length);
        return X(
          `Ce tableau présente toutes les issues d'une expérience à deux épreuves. Compléter.${croise(
            C2,
            L.map((a?: any) => [a, ...C2.map((b?: any) => `(${a} ; ${b})`)])
          )}`,
          (f?: any) => [
            `Nombre total d'issues : ${f(L.length * C2.length)}`,
            `Nombre d'issues qui contiennent ${L[i]} : ${f(C2.length)}`,
            `Nombre d'issues qui contiennent ${j} : ${f(L.length)}`
          ],
          br(
            `${L.length} × ${C2.length} = ${L.length * C2.length} cases`,
            `La ligne ${L[i]} contient ${C2.length} cases.`,
            `La colonne ${j} contient ${L.length} cases.`
          )
        );
      },
      () => {
        const a = R(2, 3),
          b = R(2, 4),
          L = ['A', 'B', 'C'].slice(0, a),
          M_ = ['1', '2', '3', '4'].slice(0, b);
        return N('Combien de chemins cet arbre contient-il ?', a * b, `${a} × ${b} = ${a * b} chemins`, [], { fig: arbD([() => L, () => M_]) });
      },
      () => {
        const k = R(1, 2);
        return X(
          "On lance deux fois une pièce équilibrée. L'arbre montre toutes les issues (P : pile, F : face). Compléter.",
          (f?: any) => [
            `Nombre total d'issues : ${f(4)}`,
            `Nombre d'issues avec ${k === 2 ? 'deux fois « pile »' : 'exactement une fois « pile »'} : ${f(k === 2 ? 1 : 2)}`
          ],
          k === 2
            ? 'Les 4 issues sont P P, P F, F P et F F. Une seule contient deux P.'
            : 'Les 4 issues sont P P, P F, F P et F F. P F et F P contiennent exactement un P.',
          [],
          { fig: arbD([() => ['P', 'F'], () => ['P', 'F']], { fin: (f?: any) => f.join(' ') }) }
        );
      },
      () => {
        const n = R(3, 5),
          t = pick([
            ['un tableau à double entrée', 'deux dés sont lancés'],
            ['un arbre', n + ' pièces sont lancées']
          ]);
        return C(
          `On étudie une expérience où ${t[1]}. Quel outil permet de présenter toutes les issues ?`,
          t[0] === 'un arbre' ? 'Un arbre, car il y a plus de deux épreuves' : 'Un tableau à double entrée ou un arbre, car il y a deux épreuves',
          t[0] === 'un arbre'
            ? ['Un tableau à double entrée, car il y a des pièces', 'Aucun de ces deux outils']
            : ['Seulement un arbre, car il y a des dés', 'Aucun de ces deux outils'],
          'Un tableau à double entrée convient pour deux épreuves. Un arbre convient pour deux épreuves ou plus.'
        );
      }
    ],
    [
      () => {
        const s = R(3, 11),
          k = Math.min(s - 1, 13 - s);
        return X(
          `On lance deux dés équilibrés à 6 faces et on additionne les résultats. Calculer la probabilité d'obtenir ${s}.${sommes(6)}`,
          (f?: any) => [`P = ${fr_(f, k, 36)}`],
          `La somme ${s} apparaît dans ${k} case${k > 1 ? 's' : ''} sur 36.`
        );
      },
      () => {
        const n = pick([4, 5]);
        return X(
          `Deux personnes choisissent chacune, au hasard et en secret, un nombre entier de 1 à ${n}. Calculer la probabilité qu'elles choisissent le même nombre.`,
          (f?: any) => [`Nombre total d'issues : ${f(n * n)}`, `Nombre d'issues favorables : ${f(n)}`, `P = ${f(1 / n)}`],
          br(`${n} × ${n} = ${n * n}`, `Issues favorables : (1 ; 1), (2 ; 2), etc., jusqu'à (${n} ; ${n}).`, `{${n}|${n * n}} = ${nf(1 / n)}`)
        );
      },
      () => {
        const k = R(1, 3);
        return X(
          `Une personne lance trois fois une pièce équilibrée. L'arbre montre les 8 issues (P : pile, F : face). Calculer la probabilité d'obtenir exactement ${k} fois « pile ».`,
          (f?: any) => [`Nombre de chemins favorables : ${f([1, 3, 3, 1][k])}`, `P = ${fr_(f, [1, 3, 3, 1][k], 8)}`],
          k === 3
            ? 'Un seul chemin convient : P P P.'
            : k === 2
              ? 'Trois chemins conviennent : P P F, P F P et F P P.'
              : 'Trois chemins conviennent : P F F, F P F et F F P.',
          [],
          { fig: arbD([() => ['P', 'F'], () => ['P', 'F'], () => ['P', 'F']]) }
        );
      },
      () => {
        const a = R(2, 3),
          b = R(2, 4),
          c = 2;
        return X(
          `Une pizzeria propose ${a} pâtes, ${b} sauces et ${c} fromages. Une personne choisit au hasard une pâte, une sauce et un fromage. Calculer la probabilité de tomber exactement sur sa pizza préférée.`,
          (f?: any) => [`Nombre de pizzas possibles : ${f(a)} × ${f(b)} × ${f(c)} = ${f(a * b * c)}`, `P = ${fr_(f, 1, a * b * c)}`],
          `${a} × ${b} × ${c} = ${a * b * c} pizzas, et une seule est la préférée.`
        );
      },
      () => {
        const n = R(4, 6);
        return X(
          `On tire au sort deux personnes différentes dans un groupe de ${n} personnes : la première sera capitaine, la seconde sera gardienne de but. Combien de tirages différents sont possibles ?`,
          (f?: any) => [`${f(n)} × ${f(n - 1)} = ${f(n * (n - 1))}`],
          `Il y a ${n} choix pour la première personne, puis ${n - 1} choix pour la seconde : ${n} × ${n - 1} = ${n * (n - 1)}.`
        );
      }
    ],
    [
      () => {
        const a = R(2, 3),
          b = R(3, 4),
          x = R(1, a - 1),
          y = R(1, b - 1);
        return X(
          `Un premier sac contient ${a} jetons, dont ${x} vert${x > 1 ? 's' : ''}. Un second sac contient ${b} jetons, dont ${y} vert${y > 1 ? 's' : ''}. On tire un jeton dans chaque sac. Calculer la probabilité d'obtenir deux jetons verts.`,
          (f?: any) => [`Nombre total d'issues : ${f(a * b)}`, `Nombre d'issues favorables : ${f(x * y)}`, `P = ${fr_(f, x * y, a * b)}`],
          br(`${a} × ${b} = ${a * b} issues`, `${x} × ${y} = ${x * y} issue${x * y > 1 ? 's favorables' : ' favorable'}`)
        );
      },
      () => {
        const c = R(3, 9);
        return X(
          'Un code est formé de deux chiffres, de 0 à 9. Un chiffre peut être utilisé deux fois. Une personne essaie un code au hasard. Compléter.',
          (f?: any) => [
            `Nombre de codes possibles : ${f(100)}`,
            `Probabilité de trouver le bon code du premier coup : ${f(0.01)}`,
            `Probabilité d'essayer un code qui commence par ${c} : ${f(0.1)}`
          ],
          br('10 × 10 = 100 codes', '{1|100} = 0,01', `10 codes commencent par ${c} : {10|100} = 0,1`)
        );
      },
      () => {
        const k = pick([
          ['au moins une fois « pile »', 7, 'Seul le chemin F F F ne convient pas : 8 − 1 = 7.'],
          ['au moins deux fois « pile »', 4, 'P P P, P P F, P F P et F P P conviennent.'],
          ['trois fois le même côté', 2, 'P P P et F F F conviennent.']
        ]);
        return X(
          `On lance trois fois une pièce équilibrée. Calculer la probabilité d'obtenir ${k[0]}.`,
          (f?: any) => [`Nombre total de chemins : ${f(8)}`, `Nombre de chemins favorables : ${f(k[1])}`, `P = ${f(k[1] / 8)}`],
          br('2 × 2 × 2 = 8 chemins', k[2], `{${k[1]}|8} = ${nf(k[1] / 8)}`)
        );
      },
      () => {
        const [a, b] = pick([
            [2, 7],
            [12, 7],
            [3, 7],
            [11, 6]
          ]),
          n = (s?: any) => Math.min(s - 1, 13 - s);
        return C(
          `On lance deux dés équilibrés à 6 faces. Un élève affirme : « La somme ${a} et la somme ${b} ont la même probabilité, car le hasard ne choisit pas. » A-t-il raison ?`,
          `Non, la somme ${b} est plus probable`,
          ['Oui, toutes les sommes ont la même probabilité', `Non, la somme ${a} est plus probable`],
          `Sur 36 issues, ${n(b)} donnent la somme ${b} et ${n(a)} donne${n(a) > 1 ? 'nt' : ''} la somme ${a}.`
        );
      },
      () => {
        const n = pick([4, 5]);
        return X(
          `On tire deux jetons, l'un après l'autre et sans remise, parmi ${n} jetons numérotés de 1 à ${n}. Calculer la probabilité que le jeton 1 fasse partie des deux jetons tirés.`,
          (f?: any) => [
            `Nombre total de chemins : ${f(n)} × ${f(n - 1)} = ${f(n * (n - 1))}`,
            `Nombre de chemins favorables : ${f(2 * (n - 1))}`,
            `P = ${f(2 / n)}`
          ],
          br(
            `${n} × ${n - 1} = ${n * (n - 1)}`,
            `Jeton 1 en premier : ${n - 1} chemins. Jeton 1 en second : ${n - 1} chemins.`,
            `{${2 * (n - 1)}|${n * (n - 1)}} = ${nf(2 / n)}`
          )
        );
      }
    ],
    {
      v: [
        "Dénombrer, c'est compter toutes les issues sans en oublier.",
        'Dans un arbre, chaque chemin complet représente une issue.',
        'Un tableau à double entrée convient pour une expérience à deux épreuves.',
        'Avec 3 choix puis 4 choix, il y a 12 issues.'
      ],
      f: [
        ['Avec 3 choix puis 4 choix, il y a 7 issues.', 'On multiplie : 3 × 4 = 12.'],
        ['Quand on lance deux fois une pièce, il y a 3 issues.', 'Il y en a 4 : P P, P F, F P et F F.'],
        ['Un tableau à double entrée convient pour trois épreuves.', 'À partir de trois épreuves, on utilise un arbre.'],
        ['Quand on lance deux dés, toutes les sommes ont la même probabilité.', "La somme 7 est obtenue de 6 façons, la somme 2 d'une seule façon."]
      ],
      r: [
        ['Épreuve', "Étape de l'expérience"],
        ['Branche', "Issue d'une épreuve"],
        ['Chemin', "Issue de l'expérience complète"],
        ['Dénombrer', 'Compter toutes les issues']
      ],
      o: [
        'Tracer une branche pour chaque issue de la première épreuve.',
        "Au bout de chaque branche, tracer les branches de l'épreuve suivante.",
        'Compter les chemins favorables.',
        'Diviser par le nombre total de chemins.'
      ]
    }
  );

  /* ----- problèmes ----- */
  pbSq('x_tombola2', 'Préparer une tombola', '🎟️', 'seconde', 1, () => {
    const g = R(2, 4) * 5,
      m = R(5, 8) * 5,
      T_ = 200,
      p = 2,
      z = T_ - g - m,
      c = R(3, 5) * 100;
    return [
      `Une association organise une tombola avec ${T_} tickets.<br>${g} tickets font gagner un gros lot, ${m} tickets font gagner un petit lot et les autres sont perdants.<br>On achète un ticket au hasard. On note G l'événement « gagner un gros lot » et L l'événement « gagner un petit lot ».`,
      X(
        'Calculer P(G) et P(L), sous forme décimale.',
        (f?: any) => [`P(G) = ${f(v4(g / T_))}`, `P(L) = ${f(v4(m / T_))}`],
        br(`P(G) = {${g}|${T_}} = ${nf(g / T_)}`, `P(L) = {${m}|${T_}} = ${nf(m / T_)}`),
        ['Diviser le nombre de tickets concernés par le nombre total de tickets.']
      ),
      N('Combien de tickets sont perdants ?', z, `${T_} − ${g} − ${m} = ${z}`, ['Enlever tous les tickets gagnants du nombre total.']),
      X(
        'Calculer la probabilité de perdre, puis celle de gagner un lot.',
        (f?: any) => [`P(« perdre ») = ${f(v4(z / T_))}`, `P(« gagner un lot ») = 1 − ${f(v4(z / T_))} = ${f(v4(1 - z / T_))}`],
        br(`{${z}|${T_}} = ${nf(z / T_)}`, `1 − ${nf(z / T_)} = ${nf(1 - z / T_)}`),
        ["« Gagner un lot » est l'événement contraire de « perdre »."]
      ),
      C(
        "L'association veut que la probabilité de gagner un lot soit égale à 0,5, sans changer le nombre total de tickets. Que doit-elle faire ?",
        `Transformer ${100 - g - m} tickets perdants en tickets gagnants`,
        [`Transformer ${g + m} tickets perdants en tickets gagnants`, 'Ajouter 100 tickets perdants'],
        `Il faut {200|2} = 100 tickets gagnants. Il y en a déjà ${g + m}, donc il en manque ${100 - g - m}.`,
        ["Calculer d'abord le nombre de tickets gagnants nécessaires."]
      )
    ];
  });
  pbSq('x_cadeau', 'Vérifier une promesse', '🥣', 'seconde', 2, () => {
    const p = 0.2,
      A: any[] = [R(4, 6), R(9, 11), R(14, 16)],
      k = R(196, 204) * 5;
    return [
      "Une marque de céréales annonce : « 1 paquet sur 5 contient un cadeau ». Trois familles ouvrent chacune 50 paquets pendant l'année." +
        croise(['1', '2', '3'], [['Cadeaux trouvés', ...A]], 'Famille'),
      N('Écrire la probabilité annoncée sous forme décimale.', 0.2, '{1|5} = 0,2', ["« 1 sur 5 » s'écrit comme une fraction."]),
      X(
        'Calculer la fréquence obtenue par chaque famille.',
        (f?: any) => [croise(['1', '2', '3'], [['Fréquence', ...A.map((v?: any) => f(v / 50))]], 'Famille')],
        br(...A.map((v?: any, i?: any) => `Famille ${i + 1} : {${v}|50} = ${nf(v / 50)}`)),
        ['Diviser le nombre de cadeaux par le nombre de paquets ouverts.']
      ),
      N("Calculer l'étendue de ces fréquences.", v4((A[2] - A[0]) / 50), `${nf(A[2] / 50)} − ${nf(A[0] / 50)} = ${nf((A[2] - A[0]) / 50)}`, [
        'Soustraire la plus petite fréquence de la plus grande.'
      ]),
      C(
        'La famille 1 affirme que la marque ment. Que peut-on lui répondre ?',
        'Avec 50 paquets, un tel écart peut être dû au hasard',
        ['Elle a raison, car elle devait trouver exactement 10 cadeaux', 'Elle a raison, car les trois familles ont des résultats différents'],
        "La fréquence fluctue d'un échantillon à l'autre. Un échantillon de 50 paquets est petit.",
        ["Penser à la fluctuation d'échantillonnage."]
      ),
      X(
        `Une association contrôle 5 000 paquets et trouve ${nf(k)} cadeaux. Calculer la fréquence, puis conclure.`,
        (f?: any) => [`Fréquence : ${f(v4(k / 5000))}`, `L'annonce de la marque est ${oN(f, 'crédible', ['crédible', 'peu crédible'])}.`],
        `{${nf(k)}|5000} = ${nf(k / 5000)}. Sur un très grand échantillon, la fréquence est très proche de 0,2.`,
        ['Comparer la fréquence obtenue à la probabilité annoncée.']
      )
    ];
  });
  pbSq('x_photo', 'Choisir une tenue au hasard', '🧢', 'seconde', 2, () => {
    const n: any[] = [2, 3, 2];
    const c = pick([
      ['rouge', 'R'],
      ['bleue', 'B']
    ]);
    return [
      'Pour une photo, une personne tire au sort une casquette (rouge ou bleue), un t-shirt (blanc, gris ou noir) et une paire de lunettes (rondes ou carrées).<br>Tous les tirages ont la même chance.',
      X('Calculer le nombre de tenues possibles.', (f?: any) => [`${f(2)} × ${f(3)} × ${f(2)} = ${f(12)}`], '2 × 3 × 2 = 12 tenues', [
        'Multiplier le nombre de choix de chaque étape.'
      ]),
      X(
        "Calculer la probabilité d'obtenir la tenue « casquette " + c[0] + ', t-shirt noir, lunettes rondes ».',
        (f?: any) => [`P = {${f(1)}|${f(12)}}`],
        'Une seule tenue convient, sur 12.',
        ['Compter le nombre de chemins qui donnent exactement cette tenue.']
      ),
      X(
        `Calculer la probabilité que la casquette soit ${c[0]}, sous forme décimale.`,
        (f?: any) => [`Nombre de tenues favorables : ${f(6)}`, `P = {${f(6)}|12} = ${f(0.5)}`],
        'Avec cette casquette, il reste 3 × 2 = 6 tenues. {6|12} = 0,5',
        ['La casquette est fixée. Compter les choix possibles pour le t-shirt et les lunettes.']
      ),
      X(
        'Calculer la probabilité que le t-shirt ne soit pas noir.',
        (f?: any) => [
          `Nombre de tenues avec un t-shirt noir : ${f(4)}`,
          `Nombre de tenues sans t-shirt noir : ${f(8)}`,
          `P = {${f(8)}|12} = {2|${f(3)}}`
        ],
        br('2 × 2 = 4 tenues avec un t-shirt noir', '12 − 4 = 8', '{8|12} = {2|3}'),
        ["Compter d'abord les tenues avec un t-shirt noir.", 'Pour simplifier la fraction, diviser par 4.']
      )
    ];
  });
  Object.assign(PBS2, { probas: 'x_roue x_tombola2', l_fluct: 'x_kermesse x_cadeau', n_deux: 'x_photo' });

  SEQ['seconde:7'] = {
    controle: controleS,
    seuil: 15,
    rappels: rappelsS,
    pb: PBS2,
    parties: [
      { t: 'Le hasard et les probabilités', ic: '🎲', b: s1, ids: ['probas'], x: 'sq2a', e0: 0 },
      { t: "La fluctuation d'une fréquence", ic: '📊', b: s2, ids: ['l_fluct'], x: 'sq2b', e0: 2 },
      { t: 'Dénombrer avec un tableau ou un arbre', ic: '🌳', b: s3, ids: ['n_deux'], x: 'sq2c', e0: 5 }
    ]
  };
}
