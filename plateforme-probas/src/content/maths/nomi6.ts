/* Contenu migré depuis Maths en série (src/nomi6.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { X, N, br, fg } from '../runtime';
import { v4, oN } from '../probas/outils';
import { MN, C } from '../notions/petits';
import { D5, dif5, gradu, CP, barres } from './nomi5';
import { R, shuffle, nf, pick } from './content';
import { sum } from './brevet';
import { ln } from './figures';
import { K, tt } from './film';
/* =================== SIXIÈME (aucun nombre négatif) : petits exercices à plusieurs questions =================== */
{
  const D: any = D5,
    dif: any = dif5;

  MN(
    'n_compdec',
    () => {
      const [u, d, c]: any = dif(3, 1, 9);
      return [
        `On considère le nombre ${u},${d}${c}.`,
        X(
          'Donner chaque chiffre.',
          (f?: any) => [`Unités : ${f(u)}`, `Dixièmes : ${f(d)}`, `Centièmes : ${f(c)}`],
          'Le premier chiffre après la virgule est celui des dixièmes.'
        ),
        X(
          'Décomposer le nombre.',
          (f?: any) => [`${u},${d}${c} = ${u} + {${f(d)}|10} + {${f(c)}|100}`],
          'On ajoute les unités, les dixièmes et les centièmes.'
        ),
        C(
          `Quel nombre est égal à ${u},${d} ?`,
          `${u},${d}0`,
          [`${u},0${d}`, `${u}0,${d}`, `${u},${d}1`],
          'On peut écrire un zéro à la fin de la partie décimale.'
        )
      ];
    },
    () => {
      const u: any = R(2, 5),
        d: any = R(3, 6),
        L: any = shuffle([v4(u + d / 10), v4(u + d / 100), v4(u + d / 10 + 0.05), v4(u + 1.02)]),
        O: any = [...L].sort((a?: any, b?: any) => a - b);
      return [
        `Quatre sauteurs ont réalisé ces longueurs, en mètres :${D(L.map((v?: any) => nf(v)).join(' ; '))}`,
        X(
          "Ranger les longueurs dans l'ordre croissant.",
          (f?: any) => [`${f(O[0])} &lt; ${f(O[1])}`, `&lt; ${f(O[2])} &lt; ${f(O[3])}`],
          'On compare les unités, puis les dixièmes, puis les centièmes.'
        ),
        X(
          "Calculer l'écart entre les deux meilleures longueurs.",
          (f?: any) => [`${nf(O[3])} − ${nf(O[2])} = ${f(v4(O[3] - O[2]))} m`],
          'On aligne les virgules.'
        ),
        C(
          `Une personne pense que ${u},${d}5 est plus petit que ${u},${d}. Quelle est la bonne explication ?`,
          `${u},${d} = ${u},${d}0 et 5 centièmes est plus grand que 0 centième`,
          ['Le nombre avec le plus de chiffres est toujours le plus petit', 'Les deux nombres sont égaux', 'On compare seulement les unités'],
          `${u},${d}5 est donc plus grand.`
        )
      ];
    },
    () => {
      const a: any = R(2, 7),
        b: any = pick([2, 4, 5, 6, 7, 8]);
      return [
        `Un nombre mystère a deux chiffres après la virgule. Il est compris entre ${a} et ${a + 1}. Son chiffre des dixièmes est ${b} et son chiffre des centièmes est la moitié de 6.`,
        N('Trouver le nombre mystère.', v4(a + b / 10 + 0.03), 'On place chaque chiffre à son rang.'),
        X(
          'Encadrer ce nombre au dixième.',
          (f?: any) => [`${f(v4(a + b / 10))} &lt; ${nf(v4(a + b / 10 + 0.03))} &lt; ${f(v4(a + (b + 1) / 10))}`],
          "On cherche les deux nombres à un chiffre après la virgule qui l'encadrent."
        ),
        N(
          'On échange le chiffre des dixièmes et celui des centièmes. Donner le nouveau nombre.',
          v4(a + 0.3 + b / 100),
          'Les dixièmes sont écrits juste après la virgule.'
        ),
        N(
          'Combien y a-t-il de centièmes en tout dans le nombre mystère ?',
          a * 100 + b * 10 + 3,
          'Une unité contient 100 centièmes et un dixième contient 10 centièmes.'
        )
      ];
    }
  );

  MN(
    'n_droite',
    () => {
      const a: any = R(2, 8),
        i: any = R(2, 4),
        j: any = R(6, 9);
      return [
        [
          'On lit les abscisses des points A et B sur la droite graduée.',
          gradu(a, a + 1, 10, [
            ['A', i],
            ['B', j]
          ])
        ],
        N("Calculer la valeur d'un intervalle.", 0.1, '{1|10} = 0,1'),
        X(
          'Donner les abscisses des points.',
          (f?: any) => [`A : ${f(v4(a + i / 10))}`, `B : ${f(v4(a + j / 10))}`],
          `Le point A est à ${i} intervalles après ${a}.`
        ),
        N('Calculer la distance entre A et B, en unités.', v4((j - i) / 10), `${j - i} × 0,1 = ${nf((j - i) / 10)}`)
      ];
    },
    () => {
      const [n, p]: any = pick([
          [5, 2],
          [4, 5],
          [5, 4]
        ]),
        a: any = 10 * R(1, 5),
        b: any = a + n * p,
        i: any = R(1, 2),
        j: any = n - 1;
      return [
        [
          `La droite est graduée régulièrement de ${a} à ${b}.`,
          gradu(a, b, n, [
            ['A', i],
            ['B', j]
          ])
        ],
        X(
          "Calculer la valeur d'un intervalle.",
          (f?: any) => [`Écart : ${b} − ${a} = ${f(b - a)}`, `Nombre d'intervalles : ${f(n)}`, `Valeur d'un intervalle : ${f(p)}`],
          `{${b - a}|${n}} = ${p}`
        ),
        X('Donner les abscisses des points.', (f?: any) => [`A : ${f(a + i * p)}`, `B : ${f(a + j * p)}`], `On ajoute ${p} à chaque graduation.`),
        C(
          'Une personne compte les traits au lieu des intervalles. Combien en trouve-t-elle ?',
          n + 1,
          [n, n - 1, n + 2],
          "Il y a toujours un trait de plus que d'intervalles."
        )
      ];
    },
    () => {
      const a: any = R(2, 6),
        i: any = R(1, 2),
        j: any = R(3, 4);
      return [
        [
          'La droite graduée représente une portion de route, en kilomètres. Un refuge est au point A et une source au point B.',
          gradu(a, a + 1, 5, [
            ['A', i],
            ['B', j]
          ])
        ],
        N("Calculer la valeur d'un intervalle, en km.", 0.2, '{1|5} = 0,2'),
        X(
          'Donner les abscisses des points.',
          (f?: any) => [`Refuge : ${f(v4(a + i * 0.2))}`, `Source : ${f(v4(a + j * 0.2))}`],
          `Depuis ${a}, on ajoute 0,2 à chaque graduation.`
        ),
        N(
          'Calculer la distance entre le refuge et la source, en mètres.',
          (j - i) * 200,
          `${j - i} × 0,2 km = ${nf(v4((j - i) * 0.2))} km = ${(j - i) * 200} m`
        ),
        N(
          'Un panneau est placé exactement au milieu du segment [AB]. Calculer son abscisse.',
          v4(a + (i + j) * 0.1),
          "On ajoute à l'abscisse de A la moitié de la distance AB."
        )
      ];
    }
  );

  MN(
    'c_arrond',
    () => {
      const u: any = R(3, 8),
        d: any = R(1, 8),
        c: any = R(6, 9);
      return [
        `On considère le nombre ${u},${d}${c}.`,
        X('Encadrer le nombre par deux entiers qui se suivent.', (f?: any) => [`${f(u)} &lt; ${u},${d}${c} &lt; ${f(u + 1)}`], 'On regarde la partie entière.'),
        X(
          'Arrondir le nombre.',
          (f?: any) => [`Au dixième : ${f(v4(u + (d + 1) / 10))}`, `À l'unité : ${f(Math.round(u + d / 10 + c / 100))}`],
          `Pour le dixième, on regarde le chiffre des centièmes : ${c}.`
        ),
        C('Que signifie le symbole ≈ ?', 'Environ égal à', ['Exactement égal à', 'Plus grand que', 'Différent de'], "On l'utilise avec une valeur arrondie.")
      ];
    },
    () => {
      const a: any = pick([19.8, 29.7, 39.9]),
        b: any = pick([4.95, 5.1, 9.9]),
        A: any = Math.round(a / 10) * 10,
        B: any = Math.round(b);
      return [
        `On veut estimer ${nf(a)} × ${nf(b)} sans poser l'opération.`,
        X(
          'Remplacer chaque nombre par un nombre simple.',
          (f?: any) => [`Dizaine la plus proche : ${nf(a)} ≈ ${f(A)}`, `Unité la plus proche : ${nf(b)} ≈ ${f(B)}`],
          'On cherche le nombre le plus proche.'
        ),
        N("Calculer l'ordre de grandeur du produit.", A * B, `${A} × ${B} = ${A * B}`),
        C(
          'Quel résultat est possible pour le produit exact ?',
          nf(v4(a * b)),
          [nf(v4((a * b) / 10)), nf(v4(a * b * 10)), nf(v4(a * b + 200))],
          "Il doit être proche de l'ordre de grandeur."
        )
      ];
    },
    () => {
      const p: any = pick([
          [2.95, 4.9, 1.15],
          [3.9, 5.05, 2.1],
          [1.9, 6.95, 3.05]
        ]),
        s: any = v4(sum(p)),
        e: any = (v?: any) => v.toFixed(2).replace('.', ',');
      return [
        `Une personne achète trois articles à ${e(p[0])} €, ${e(p[1])} € et ${e(p[2])} €.`,
        X(
          "Arrondir chaque prix à l'unité.",
          (f?: any) => p.map((v?: any, i?: any) => `Article ${i + 1} : ${f(Math.round(v))} €`),
          'On regarde le chiffre des dixièmes.'
        ),
        N(
          'Calculer un ordre de grandeur du total, en euros.',
          sum(p.map((v?: any) => Math.round(v))),
          `${p.map((v?: any) => Math.round(v)).join(' + ')} = ${sum(p.map((v?: any) => Math.round(v)))}`
        ),
        N('Calculer le total exact, en euros.', s, `${p.map((v?: any) => nf(v)).join(' + ')} = ${nf(s)}`),
        C(
          `Le ticket de caisse affiche ${nf(v4(s * 10))}. Que faut-il penser ?`,
          "Il y a une erreur, car ce nombre est très différent de l'ordre de grandeur",
          ['Le résultat est correct', "Le prix a été arrondi à l'unité", 'Il faut ajouter les trois articles une seconde fois'],
          'Une virgule a été oubliée ou mal placée.'
        )
      ];
    }
  );

  MN(
    'decimaux',
    () => {
      const a: any = R(12, 48) / 10,
        b: any = R(11, 39) / 10,
        k: any = R(3, 9);
      return [
        'Il faut calculer avec des nombres décimaux.',
        X(
          'Calculer une somme et une différence.',
          (f?: any) => [`${nf(a)} + ${nf(b)} = ${f(v4(a + b))}`, `9,8 − ${nf(a)} = ${f(v4(9.8 - a))}`],
          'On aligne les virgules.'
        ),
        X(
          'Multiplier par 10, 100 et 1 000.',
          (f?: any) => [`${nf(a)} × 10 = ${f(v4(a * 10))}`, `${nf(a)} × 100 = ${f(v4(a * 100))}`, `${nf(a)} × 1 000 = ${f(v4(a * 1000))}`],
          'Chaque chiffre prend une valeur plus grande.'
        ),
        X('Calculer un produit.', (f?: any) => [`3 × ${k} = ${f(3 * k)}`, `0,3 × ${k} = ${f(v4(0.3 * k))}`], `3 dixièmes × ${k} = ${3 * k} dixièmes`)
      ];
    },
    () => {
      const p: any = pick([1.2, 1.5, 2.4]),
        q: any = pick([3, 4]);
      return [
        `Une baguette coûte ${nf(p)} €. Une personne achète ${q} baguettes et une tarte à 4,3 €.`,
        N('Calculer le prix des baguettes, en euros.', v4(p * q), `${q} × ${nf(p)} = ${nf(v4(p * q))}`),
        N('Calculer la dépense totale, en euros.', v4(p * q + 4.3), `${nf(v4(p * q))} + 4,3 = ${nf(v4(p * q + 4.3))}`),
        N(
          'La personne donne un billet de 20 €. Calculer la monnaie rendue, en euros.',
          v4(20 - p * q - 4.3),
          `20 − ${nf(v4(p * q + 4.3))} = ${nf(v4(20 - p * q - 4.3))}`
        )
      ];
    },
    () => {
      const a: any = pick([2.5, 3.5, 4.5]),
        b: any = pick([1.2, 1.4]),
        r: any = v4(a * b);
      return [
        `Une table mesure ${nf(a)} m de long et ${nf(b)} m de large.`,
        X(
          "Calculer l'aire de la table.",
          (f?: any) => [`${a * 10} × ${v4(b * 10)} = ${f(v4(a * b * 100))}`, `${nf(a)} × ${nf(b)} = ${f(r)} m²`],
          'Les deux facteurs ont en tout deux chiffres après la virgule.'
        ),
        N('Calculer le périmètre de la table, en mètres.', v4(2 * (a + b)), `2 × (${nf(a)} + ${nf(b)}) = ${nf(v4(2 * (a + b)))}`),
        N('Une nappe dépasse de 0,2 m de chaque côté. Calculer la longueur de la nappe, en mètres.', v4(a + 0.4), `${nf(a)} + 2 × 0,2 = ${nf(v4(a + 0.4))}`),
        C(
          `Une personne trouve ${nf(v4(r * 10))} m² pour l'aire. Comment voir que c'est une erreur ?`,
          `L'aire est proche de ${nf(a)} × 1, soit ${nf(a)} m²`,
          ["L'aire doit être un nombre entier", "L'aire doit être plus petite que 1 m²", "L'aire doit être égale au périmètre"],
          'La virgule est mal placée.'
        )
      ];
    }
  );

  MN(
    'c_dixieme',
    () => {
      const n: any = R(12, 96);
      return [
        "Multiplier par 0,1, c'est prendre un dixième du nombre.",
        X(
          'Calculer.',
          (f?: any) => [`${n} × 0,1 = ${f(n / 10)}`, `${n} × 0,01 = ${f(n / 100)}`, `${n} × 10 = ${f(n * 10)}`],
          'Multiplier par 0,1 revient à diviser par 10.'
        ),
        X('Trouver le nombre manquant.', (f?: any) => [`7 × ${f(0.1)} = 0,7`, `7 × ${f(0.01)} = 0,07`], 'On compare la valeur du chiffre 7.'),
        C(
          "Quel est l'effet d'une multiplication par 0,01 ?",
          'Le nombre est divisé par 100',
          ['Le nombre est divisé par 10', 'Le nombre est multiplié par 100', 'Le nombre diminue de 0,01'],
          '0,01 est un centième.'
        )
      ];
    },
    () => {
      const m: any = pick([120, 150, 180, 200, 250]);
      return [
        `Une feuille de papier a une épaisseur de 0,1 mm. Un livre contient ${m} feuilles.`,
        N("Calculer l'épaisseur de l'ensemble des feuilles, en mm.", m / 10, `${m} × 0,1 = ${m / 10}`),
        N("La couverture ajoute 2 mm. Calculer l'épaisseur totale du livre, en mm.", m / 10 + 2, `${m / 10} + 2 = ${m / 10 + 2}`),
        N('Calculer le nombre de feuilles dans une pile de 5 mm.', 50, '50 × 0,1 = 5')
      ];
    },
    () => {
      const c: any = R(4, 9) * 100 + 50;
      return [
        `Une tirelire contient ${c} pièces de 0,01 € et 30 pièces de 0,1 €.`,
        X('Calculer la valeur des pièces.', (f?: any) => [`Pièces de 0,01 € : ${f(c / 100)} €`, `Pièces de 0,1 € : ${f(3)} €`], `${c} × 0,01 = ${nf(c / 100)}`),
        N('Calculer la somme totale, en euros.', c / 100 + 3, `${nf(c / 100)} + 3 = ${nf(c / 100 + 3)}`),
        N('Calculer le nombre de pièces de 0,1 € nécessaires pour obtenir 7 €.', 70, '70 × 0,1 = 7'),
        C(
          'Un nombre est multiplié par 0,1, puis par 100. Quelle multiplication donne le même résultat ?',
          'Multiplier par 10',
          ['Multiplier par 1 000', 'Multiplier par 0,01', 'Multiplier par 100'],
          'Diviser par 10, puis multiplier par 100, revient à multiplier par 10.'
        )
      ];
    }
  );

  MN(
    'tables',
    () => {
      const [a, b]: any = dif(2, 6, 9),
        c: any = R(3, 5);
      return [
        'Les tables de multiplication servent aussi à diviser.',
        X('Calculer des produits.', (f?: any) => [`${a} × ${b} = ${f(a * b)}`, `${a} × ${c} = ${f(a * c)}`], "On peut changer l'ordre des facteurs."),
        X('Trouver le facteur manquant.', (f?: any) => [`${b} × ${f(c)} = ${b * c}`, `${f(b)} × 10 = ${b * 10}`], 'On cherche dans la table.'),
        X('Calculer des quotients.', (f?: any) => [`{${b * 7}|${b}} = ${f(7)}`, `{${a * 8}|8} = ${f(a)}`], 'On vérifie avec une multiplication.')
      ];
    },
    () => {
      const p: any = R(6, 9),
        r: any = R(4, 8),
        k: any = R(2, 4);
      return [
        `Une salle de spectacle a ${r} rangées de ${p} fauteuils.`,
        N('Calculer le nombre de fauteuils.', r * p, `${r} × ${p} = ${r * p}`),
        N(`On ajoute ${k} rangées. Calculer le nouveau nombre de fauteuils.`, (r + k) * p, `${r + k} × ${p} = ${(r + k) * p}`),
        N(`Un groupe de ${p * 3} personnes remplit des rangées complètes. Calculer le nombre de rangées.`, 3, `{${p * 3}|${p}} = 3`),
        X(
          'Calculer avec des dizaines.',
          (f?: any) => [`${r} × ${p}0 = ${f(r * p * 10)}`, `${r}0 × ${p}0 = ${f(r * p * 100)}`],
          `On part de ${r} × ${p} = ${r * p}.`
        )
      ];
    },
    () => {
      const a: any = R(6, 9),
        b: any = R(3, 5),
        c: any = R(12, 18);
      return [
        `Un club de sport achète ${a} ballons à ${c} € et ${b} filets à ${a + 2} €.`,
        X(
          'Calculer le prix des ballons en décomposant.',
          (f?: any) => [`${a} × 10 = ${f(a * 10)}`, `${a} × ${c - 10} = ${f(a * (c - 10))}`, `${a} × ${c} = ${f(a * c)}`],
          `${c} = 10 + ${c - 10}`
        ),
        N('Calculer le prix des filets, en euros.', b * (a + 2), `${b} × ${a + 2} = ${b * (a + 2)}`),
        N('Calculer la dépense totale, en euros.', a * c + b * (a + 2), `${a * c} + ${b * (a + 2)} = ${a * c + b * (a + 2)}`),
        C(
          `Quel calcul donne aussi ${a} × ${c} ?`,
          `${a} × 20 − ${a} × ${20 - c}`,
          [`${a} × 20 − ${20 - c}`, `${a} × 20 + ${a} × ${20 - c}`, `${a} × 10 + ${c - 10}`],
          `${c} = 20 − ${20 - c}`
        )
      ];
    }
  );

  MN(
    'n_diveucl',
    () => {
      const d: any = R(4, 9),
        q: any = R(5, 9),
        r: any = R(1, d - 1),
        n: any = d * q + r;
      return [
        `On fait la division euclidienne de ${n} par ${d}.`,
        X('Donner le quotient et le reste.', (f?: any) => [`Quotient : ${f(q)}`, `Reste : ${f(r)}`], `${d} × ${q} = ${d * q} et ${n} − ${d * q} = ${r}`),
        X("Écrire l'égalité.", (f?: any) => [`${n} = ${d} × ${f(q)} + ${f(r)}`], 'Dividende = diviseur × quotient + reste'),
        C(`Quel reste est impossible dans une division par ${d} ?`, d, [0, d - 1, 1], 'Le reste est toujours plus petit que le diviseur.')
      ];
    },
    () => {
      const b: any = pick([6, 8, 12]),
        q: any = R(7, 12),
        r: any = R(2, b - 1),
        n: any = b * q + r;
      return [
        `Une ferme a ramassé ${n} œufs. Elle les range dans des boîtes de ${b}.`,
        N('Calculer le nombre de boîtes pleines.', q, `${b} × ${q} = ${b * q}`),
        N("Calculer le nombre d'œufs restants.", r, `${n} − ${b * q} = ${r}`),
        N("Calculer le nombre d'œufs à ajouter pour remplir une boîte de plus.", b - r, `${b} − ${r} = ${b - r}`),
        C(
          'Que représente le reste de cette division ?',
          'Les œufs qui ne remplissent pas une boîte',
          ['Le nombre de boîtes pleines', "Le nombre d'œufs dans une boîte", "Le nombre total d'œufs"],
          'Le quotient donne le nombre de boîtes pleines.'
        )
      ];
    },
    () => {
      const p: any = pick([48, 50, 52]),
        k: any = R(3, 5),
        r: any = R(5, 30),
        n: any = p * k + r,
        j: any = pick([100, 150, 200]);
      return [
        `Un collège emmène ${n} personnes en sortie. Un car contient ${p} places.`,
        X('Écrire la division euclidienne.', (f?: any) => [`${n} = ${p} × ${f(k)} + ${f(r)}`], `${p} × ${k} = ${p * k}`),
        N('Trouver le nombre de cars nécessaires.', k + 1, `${k} cars ne suffisent pas : il reste ${r} personnes.`),
        N('Calculer le nombre de places libres dans le dernier car.', p - r, `${p} − ${r} = ${p - r}`),
        X(
          `Un projet dure ${j} jours. Écrire cette durée en semaines et en jours.`,
          (f?: any) => [`${f(Math.floor(j / 7))} semaines et ${f(j % 7)} jours`],
          `7 × ${Math.floor(j / 7)} = ${7 * Math.floor(j / 7)}`
        )
      ];
    }
  );

  MN(
    'b_vocab',
    () => {
      const n: any = 2 * R(4, 12);
      return [
        `On choisit le nombre ${n}.`,
        X(
          'Calculer.',
          (f?: any) => [`Son double : ${f(2 * n)}`, `Sa moitié : ${f(n / 2)}`, `Son successeur : ${f(n + 1)}`],
          "Le successeur est l'entier juste après."
        ),
        X('Calculer des carrés.', (f?: any) => [`Carré de 5 : ${f(25)}`, `Carré de 10 : ${f(100)}`], 'On multiplie le nombre par lui-même.'),
        C('Quelle écriture désigne le double de _n ?', '2_n', ['_n + 2', '_n × _n', '{_n|2}'], '2_n signifie 2 × _n.')
      ];
    },
    () => {
      const x: any = R(3, 8),
        a: any = R(2, 9);
      return [
        'On traduit des phrases par des calculs avec la lettre _n.',
        C(
          `Quelle expression correspond à « le nombre _n multiplié par 3, puis augmenté de ${a} » ?`,
          `3_n + ${a}`,
          [`3 × (_n + ${a})`, `_n + ${3 + a}`, `_n × _n × _n + ${a}`],
          "On multiplie d'abord par 3, puis on ajoute."
        ),
        N(`Calculer cette expression pour _n = ${x}.`, 3 * x + a, `3 × ${x} + ${a} = ${3 * x + a}`),
        X(`Calculer pour _n = ${x}.`, (f?: any) => [`Prédécesseur de _n : ${f(x - 1)}`, `Carré de _n : ${f(x * x)}`], `${x} × ${x} = ${x * x}`)
      ];
    },
    () => {
      const n: any = 2 * R(5, 14);
      return [
        "On cherche des nombres à partir d'indices.",
        N(`Le double d'un nombre est ${2 * n}. Trouver ce nombre.`, n, `{${2 * n}|2} = ${n}`),
        N(`La moitié d'un nombre est ${n / 2 + 3}. Trouver ce nombre.`, n + 6, `2 × ${n / 2 + 3} = ${n + 6}`),
        X(
          `La somme de deux entiers qui se suivent est ${2 * n + 1}. Trouver ces nombres.`,
          (f?: any) => [`Plus petit nombre : ${f(n)}`, `Plus grand nombre : ${f(n + 1)}`],
          `${n} + ${n + 1} = ${2 * n + 1}`
        ),
        C(
          '_n est un nombre entier. Quelle expression donne toujours un nombre pair ?',
          '2_n',
          ['_n + 1', '2_n + 1', '_n + 2'],
          'Un double est toujours divisible par 2.'
        )
      ];
    }
  );

  MN(
    'b_fracdec',
    () => [
      'On connaît quelques écritures décimales de fractions.',
      X(
        "Donner l'écriture décimale.",
        (f?: any) => [`{1|2} = ${f(0.5)}`, `{1|4} = ${f(0.25)}`, `{1|10} = ${f(0.1)}`],
        'Une fraction est le quotient de deux nombres.'
      ),
      X('Utiliser le quart.', (f?: any) => [`{3|4} = 3 × ${f(0.25)} = ${f(0.75)}`], '{3|4} contient trois quarts.'),
      C('Quelle fraction est égale à 0,2 ?', '{1|5}', ['{1|2}', '{2|1}', '{2|100}'], '{1|5} = {2|10}')
    ],
    () => {
      const [n, d, v]: any = pick([
          [3, 5, 0.6],
          [7, 10, 0.7],
          [4, 5, 0.8],
          [9, 10, 0.9]
        ]),
        k: any = R(1, 4);
      return [
        `On étudie la fraction {${n}|${d}}.`,
        X(
          'Donner le nom des nombres.',
          (f?: any) => {
            const Z: any = ['numérateur', 'dénominateur'];
            return [`${n} est le ${oN(f, Z[0], Z)}.`, `${d} est le ${oN(f, Z[1], Z)}.`];
          },
          'Le dénominateur est écrit en bas.'
        ),
        N("Donner l'écriture décimale de cette fraction.", v, `{${n}|${d}} = ${nf(v)}`),
        X(
          'Ajouter un nombre entier. Donner le résultat en écriture décimale.',
          (f?: any) => [`${k} + {${n}|${d}} = ${f(k + v)}`],
          `${k} + ${nf(v)} = ${nf(k + v)}`
        )
      ];
    },
    () => {
      const k: any = R(2, 4);
      return [
        "Un pichet contient {3|4} L d'eau. Une bouteille contient {1|2} L et un verre {1|5} L.",
        X(
          'Écrire les contenances sous forme décimale.',
          (f?: any) => [`Pichet : ${f(0.75)} L`, `Bouteille : ${f(0.5)} L`, `Verre : ${f(0.2)} L`],
          '{1|5} = {2|10} = 0,2'
        ),
        N('Calculer la différence entre le pichet et la bouteille, en litres.', 0.25, '0,75 − 0,5 = 0,25'),
        N(`Calculer la contenance de ${k} pichets, en litres.`, 0.75 * k, `${k} × 0,75 = ${nf(0.75 * k)}`),
        N("Calculer le nombre de verres pleins que l'on peut remplir avec 1 L.", 5, '5 × 0,2 = 1')
      ];
    }
  );

  MN(
    'c_quot',
    () => {
      const b: any = R(3, 9),
        a: any = pick([2, 4, 5, 7, 8].filter((v?: any) => v !== b)),
        k: any = R(2, 6);
      return [
        'Une fraction est un quotient : {3|4} est le nombre qui, multiplié par 4, donne 3.',
        X('Compléter.', (f?: any) => [`${b} × {${a}|${b}} = ${f(a)}`, `{${b * k}|${b}} = ${f(k)}`], `${b} × ${k} = ${b * k}`),
        X('Écrire sous forme de fraction.', (f?: any) => [`Quotient de ${a + 6} par ${b} : {${f(a + 6)}|${f(b)}}`], 'Le premier nombre est le numérateur.'),
        C('Quelle fraction est un nombre entier ?', '{12|4}', ['{12|5}', '{4|12}', '{10|4}'], '4 × 3 = 12')
      ];
    },
    () => {
      const [n, p, v]: any = pick([
          [3, 4, 0.75],
          [5, 4, 1.25],
          [7, 2, 3.5],
          [6, 5, 1.2]
        ]),
        g: any = "Elle est plus grande qu'une pizza",
        q: any = "Elle est plus petite qu'une pizza";
      return [
        `On partage ${n} pizzas identiques entre ${p} personnes, en parts égales.`,
        X("Écrire la part d'une personne.", (f?: any) => [`Fraction : {${f(n)}|${f(p)}} de pizza`, `Écriture décimale : ${f(v)}`], `${p} × ${nf(v)} = ${n}`),
        C(
          'Comment comparer cette part à une pizza entière ?',
          n < p ? q : g,
          [n < p ? g : q, 'Elle est égale à une pizza', 'Elle est égale à deux pizzas'],
          `On compare ${n} et ${p}.`
        ),
        X('Vérifier.', (f?: any) => [`${p} × {${n}|${p}} = ${f(n)}`], 'On retrouve le nombre de pizzas.')
      ];
    },
    () => {
      const [a, p, v]: any = pick([
          [7, 4, 1.75],
          [5, 4, 1.25],
          [9, 4, 2.25]
        ]),
        [b, q, w]: any = pick([
          [9, 5, 1.8],
          [8, 5, 1.6],
          [7, 5, 1.4]
        ]);
      return [
        "On coupe des rubans en parts égales. On veut savoir si la longueur d'une part est un nombre décimal.",
        X(
          "Calculer la longueur d'une part.",
          (f?: any) => [`${a} m en ${p} parts : ${f(v)} m`, `${b} m en ${q} parts : ${f(w)} m`],
          br(`${p} × ${nf(v)} = ${a}`, `${q} × ${nf(w)} = ${b}`)
        ),
        C(
          "Un ruban de 2 m est coupé en 3 parts. Quelle est la longueur exacte d'une part ?",
          '{2|3} m',
          ['0,66 m', '0,7 m', '{3|2} m'],
          'La division de 2 par 3 ne se termine jamais.'
        ),
        X('Encadrer {2|3} au dixième.', (f?: any) => [`${f(0.6)} &lt; {2|3} &lt; ${f(0.7)}`], '3 × 0,6 = 1,8 et 3 × 0,7 = 2,1'),
        N('Calculer la longueur totale des 3 parts du dernier ruban, en mètres.', 2, '3 × {2|3} = 2')
      ];
    }
  );

  MN(
    'b_fraccomp',
    () => {
      const [a, b]: any = pick([
          [1, 3],
          [2, 5],
          [3, 4],
          [2, 7]
        ]),
        k: any = R(2, 5);
      return [
        'On cherche des fractions égales et on compare des fractions.',
        X(
          'Trouver des fractions égales.',
          (f?: any) => [`{${a}|${b}} = {${f(a * k)}|${b * k}}`, `{${a * 10}|${b * 10}} = {${f(a)}|${b}}`],
          'On multiplie ou on divise les deux nombres par le même nombre.'
        ),
        X(
          'Compléter avec &lt; ou &gt;.',
          (f?: any) => [`{${b + 2}|${b + 1}} ${CP(f, false)} 1`, `{${a}|${b + 1}} ${CP(f, true)} {${a}|${b}}`],
          'Avec le même numérateur, le plus grand dénominateur donne les parts les plus petites.'
        ),
        C('Quelle fraction est irréductible ?', '{5|8}', ['{4|8}', '{6|9}', '{10|15}'], 'On ne peut diviser 5 et 8 par aucun même entier plus grand que 1.')
      ];
    },
    () => {
      const k: any = pick([2, 3, 4]),
        [a, b]: any = pick([
          [3, 5],
          [2, 3],
          [3, 4],
          [5, 6]
        ]);
      return [
        `Deux classes ont semé des graines. {${a * k}|${b * k}} des graines de la classe A et {${a * 5}|${b * 5}} des graines de la classe B ont germé.`,
        X(
          'Simplifier les fractions.',
          (f?: any) => [`{${a * k}|${b * k}} = {${f(a)}|${f(b)}}`, `{${a * 5}|${b * 5}} = {${f(a)}|${f(b)}}`],
          br(`On divise les deux nombres par ${k}.`, 'On divise les deux nombres par 5.')
        ),
        C(
          'Que peut-on conclure ?',
          'La part de graines germées est la même dans les deux classes',
          ['La part est plus grande dans la classe A', 'La part est plus grande dans la classe B', 'On ne peut pas comparer ces fractions'],
          'Les deux fractions sont égales.'
        ),
        X(
          `Trouver une fraction égale de dénominateur ${b * 10}.`,
          (f?: any) => [`{${a}|${b}} = {${f(a * 10)}|${b * 10}}`],
          'On multiplie les deux nombres par 10.'
        )
      ];
    },
    () => {
      const [a, b, c, d, m]: any = pick([
          [2, 3, 3, 4, 12],
          [3, 4, 5, 6, 12],
          [2, 5, 3, 10, 10],
          [3, 5, 2, 3, 15]
        ]),
        p: any = (a * m) / b,
        q: any = (c * m) / d;
      return [
        `Deux gourdes identiques sont remplies : la première aux {${a}|${b}}, la seconde aux {${c}|${d}}.`,
        X(
          `Écrire les fractions avec le dénominateur ${m}.`,
          (f?: any) => [`{${a}|${b}} = {${f(p)}|${m}}`, `{${c}|${d}} = {${f(q)}|${m}}`],
          br(`Première fraction : on multiplie par ${m / b}.`, `Seconde fraction : on multiplie par ${m / d}.`)
        ),
        X(
          'Comparer les gourdes.',
          (f?: any) => [`La plus remplie est la ${oN(f, p > q ? 'première' : 'seconde', ['première', 'seconde'])}.`],
          'Avec le même dénominateur, on compare les numérateurs.'
        ),
        X('Calculer la différence entre les deux fractions.', (f?: any) => [`{${f(Math.abs(p - q))}|${m}}`], 'On soustrait les numérateurs.'),
        C(
          `Quelle fraction est comprise entre {${a}|${b}} et {${c}|${d}} ?`,
          `{${p + q}|${2 * m}}`,
          [`{${Math.max(p, q) * 2 + 1}|${2 * m}}`, `{${Math.min(p, q) - 1}|${m}}`, `{${m}|${m}}`],
          `On écrit les deux fractions avec le dénominateur ${2 * m}.`
        )
      ];
    }
  );

  MN(
    'c_frac6',
    () => {
      const d: any = pick([7, 8, 9]),
        a: any = R(1, 3),
        b: any = R(1, d - 4);
      return [
        `On calcule avec des fractions de dénominateur ${d}.`,
        X(
          'Calculer une somme et une différence.',
          (f?: any) => [`{${a}|${d}} + {${b}|${d}} = {${f(a + b)}|${d}}`, `{${d - 1}|${d}} − {${a}|${d}} = {${f(d - 1 - a)}|${d}}`],
          'On garde le dénominateur.'
        ),
        X('Compléter pour obtenir 1.', (f?: any) => [`{${a}|${d}} + {${f(d - a)}|${d}} = 1`], `1 = {${d}|${d}}`),
        C(
          `Une personne écrit {${a}|${d}} + {${b}|${d}} = {${a + b}|${2 * d}}. Quelle est son erreur ?`,
          'Elle a ajouté les dénominateurs',
          ['Elle a oublié de multiplier', 'Elle devait soustraire les numérateurs', 'Elle devait échanger les deux nombres'],
          'Les parts gardent la même taille.'
        )
      ];
    },
    () => {
      const d: any = pick([3, 4, 5]),
        e: any = R(1, 3),
        n: any = R(1, d - 1),
        k: any = R(2, 4);
      return [
        `On étudie le nombre mixte ${e} + {${n}|${d}}.`,
        X(
          'Écrire ce nombre avec une seule fraction.',
          (f?: any) => [`${e} = {${f(e * d)}|${d}}`, `${e} + {${n}|${d}} = {${f(e * d + n)}|${d}}`],
          `${e} × ${d} = ${e * d}`
        ),
        X('Multiplier une fraction par un entier.', (f?: any) => [`${k} × {${n}|${d}} = {${f(k * n)}|${d}}`], 'On multiplie seulement le numérateur.'),
        X(
          'Ajouter des fractions de dénominateurs différents.',
          (f?: any) => [`{1|2} = {${f(3)}|6}`, `{1|2} + {1|6} = {${f(4)}|6}`],
          "On écrit d'abord les fractions avec le même dénominateur."
        )
      ];
    },
    () => {
      const m: any = R(3, 5);
      return [
        `Pour une randonnée, chaque personne emporte {3|4} L d'eau. Le groupe compte ${m} personnes.`,
        X(
          "Calculer la quantité totale d'eau.",
          (f?: any) => [`${m} × {3|4} = {${f(3 * m)}|4}`, `Écriture décimale : ${f(0.75 * m)} L`],
          `{${3 * m}|4} = ${nf(0.75 * m)}`
        ),
        X('Pendant la montée, une personne boit {1|2} L. Calculer ce qui lui reste.', (f?: any) => [`{3|4} − {${f(2)}|4} = {${f(1)}|4} L`], '{1|2} = {2|4}'),
        X(
          'Le groupe parcourt {3|8} du trajet, puis {1|4} du trajet. Calculer la fraction parcourue.',
          (f?: any) => [`{3|8} + {${f(2)}|8} = {${f(5)}|8}`],
          '{1|4} = {2|8}'
        ),
        X('Calculer la fraction du trajet restante.', (f?: any) => [`1 − {5|8} = {${f(3)}|8}`], '1 = {8|8}')
      ];
    }
  );

  MN(
    'n_cercle',
    () => {
      const r: any = R(3, 9);
      return [
        `Un cercle a un rayon de ${r} cm. On prend 3,14 pour π.`,
        N('Calculer son diamètre, en cm.', 2 * r, `2 × ${r} = ${2 * r}`),
        N('Calculer la longueur du cercle, en cm.', v4(6.28 * r), `3,14 × ${2 * r} = ${nf(v4(6.28 * r))}`),
        C(
          "Quelle formule donne la longueur d'un cercle ?",
          'π × diamètre',
          ['π × rayon', '2 × diamètre', 'rayon × rayon'],
          'Le diamètre est le double du rayon.'
        )
      ];
    },
    () => {
      const d: any = pick([50, 60, 70]);
      return [
        `Une roue de vélo a un diamètre de ${d} cm. On prend 3,14 pour π.`,
        N('Calculer le rayon de la roue, en cm.', d / 2, `{${d}|2} = ${d / 2}`),
        N('Calculer la distance parcourue en un tour de roue, en cm.', v4(3.14 * d), `3,14 × ${d} = ${nf(v4(3.14 * d))}`),
        X('Calculer la distance parcourue en 100 tours.', (f?: any) => [`En cm : ${f(v4(314 * d))}`, `En m : ${f(v4(3.14 * d))}`], '100 cm = 1 m')
      ];
    },
    () => {
      const L: any = pick([50, 80, 100]),
        d: any = pick([20, 30, 40]);
      return [
        `Une piste est formée de deux lignes droites de ${L} m et de deux demi-cercles de ${d} m de diamètre. On prend 3,14 pour π.`,
        N('Calculer la longueur totale des lignes droites, en mètres.', 2 * L, `2 × ${L} = ${2 * L}`),
        N('Calculer la longueur totale des deux demi-cercles, en mètres.', v4(3.14 * d), `Ils forment un cercle complet : 3,14 × ${d} = ${nf(v4(3.14 * d))}`),
        N("Calculer la longueur d'un tour de piste, en mètres.", v4(2 * L + 3.14 * d), `${2 * L} + ${nf(v4(3.14 * d))} = ${nf(v4(2 * L + 3.14 * d))}`),
        C(
          "On double le diamètre d'un cercle. Que devient sa longueur ?",
          'Elle est multipliée par 2',
          ['Elle est multipliée par 4', 'Elle augmente de 2 m', 'Elle est multipliée par 3,14'],
          'La longueur est proportionnelle au diamètre.'
        )
      ];
    }
  );

  MN(
    'b_perim',
    () => {
      const L: any = R(6, 12),
        l: any = R(2, 5),
        c: any = R(3, 9);
      return [
        "Le périmètre d'une figure est la longueur de son contour.",
        N(`Calculer le périmètre d'un rectangle de ${L} cm sur ${l} cm, en cm.`, 2 * (L + l), `2 × (${L} + ${l}) = ${2 * (L + l)}`),
        N(`Calculer le périmètre d'un carré de ${c} cm de côté, en cm.`, 4 * c, `4 × ${c} = ${4 * c}`),
        N(
          `Un triangle a des côtés de ${c} cm, ${c + 1} cm et ${c + 2} cm. Calculer son périmètre, en cm.`,
          3 * c + 3,
          `${c} + ${c + 1} + ${c + 2} = ${3 * c + 3}`
        )
      ];
    },
    () => {
      const L: any = R(15, 25),
        l: any = R(8, 14),
        p: any = R(5, 9),
        P: any = 2 * (L + l);
      return [
        `Un jardin rectangulaire mesure ${L} m sur ${l} m. On l'entoure d'une clôture, avec une ouverture de 2 m pour le portail.`,
        N('Calculer le périmètre du jardin, en mètres.', P, `2 × (${L} + ${l}) = ${P}`),
        N('Calculer la longueur de clôture nécessaire, en mètres.', P - 2, `${P} − 2 = ${P - 2}`),
        N(`Un mètre de clôture coûte ${p} €. Calculer le prix de la clôture, en euros.`, p * (P - 2), `${P - 2} × ${p} = ${p * (P - 2)}`)
      ];
    },
    () => {
      const c: any = pick([10, 20]),
        L: any = R(6, 9),
        P: any = 2 * (L + 4);
      return [
        `Une figure est formée d'un carré de ${c} cm de côté et d'un demi-disque collé sur un de ses côtés. On prend 3,14 pour π.`,
        N('Calculer la longueur du demi-cercle, en cm.', v4(1.57 * c), `{3,14 × ${c}|2} = ${nf(v4(1.57 * c))}`),
        C('Combien de côtés du carré font partie du contour ?', 3, [4, 2, 1], "Le côté commun est à l'intérieur de la figure."),
        N('Calculer le périmètre de la figure, en cm.', v4(4.57 * c), `3 × ${c} + ${nf(v4(1.57 * c))} = ${nf(v4(4.57 * c))}`),
        N(`Un rectangle a un périmètre de ${P} cm et une longueur de ${L} cm. Calculer sa largeur, en cm.`, 4, `{${P}|2} = ${P / 2} et ${P / 2} − ${L} = 4`)
      ];
    }
  );

  MN(
    'c_aire6',
    () => {
      const L: any = R(5, 9),
        l: any = R(2, 4),
        c: any = R(3, 8);
      return [
        "L'aire d'une figure est la mesure de sa surface.",
        X(
          `Calculer pour un rectangle de ${L} cm sur ${l} cm.`,
          (f?: any) => [`Aire : ${f(L * l)} cm²`, `Périmètre : ${f(2 * (L + l))} cm`],
          `${L} × ${l} = ${L * l}`
        ),
        N(`Calculer l'aire d'un carré de ${c} cm de côté, en cm².`, c * c, `${c} × ${c} = ${c * c}`),
        C(
          'Que représente 1 cm² ?',
          "L'aire d'un carré de 1 cm de côté",
          ["La longueur d'un segment de 1 cm", "Le périmètre d'un carré de 1 cm de côté", "L'aire d'un carré de 2 cm de côté"],
          'On compte le nombre de ces carrés dans une figure.'
        )
      ];
    },
    () => {
      const [a, b, c, d]: any = [R(5, 7), R(3, 4), 2, 1];
      return [
        `Une chambre rectangulaire de ${a} m sur ${b} m contient un placard rectangulaire de ${c} m sur ${d} m.`,
        X('Calculer les aires.', (f?: any) => [`Chambre : ${f(a * b)} m²`, `Placard : ${f(c * d)} m²`], 'Aire = longueur × largeur'),
        N("Calculer l'aire du sol libre, en m².", a * b - c * d, `${a * b} − ${c * d} = ${a * b - c * d}`),
        X("Convertir l'aire de la chambre.", (f?: any) => [`${a * b} m² = ${f(a * b * 100)} dm²`], '1 m² = 100 dm²')
      ];
    },
    () => {
      const L: any = R(4, 6),
        S: any = L * 2.5 - 1;
      return [
        `Un mur de ${L} m de long et 2,5 m de haut a une fenêtre carrée de 1 m de côté. Un pot de peinture couvre 5 m².`,
        X(
          'Calculer la surface à peindre.',
          (f?: any) => [`Mur : ${f(L * 2.5)} m²`, `Fenêtre : ${f(1)} m²`, `Surface à peindre : ${f(S)} m²`],
          `${L} × 2,5 = ${nf(L * 2.5)}`
        ),
        N(
          'Calculer le nombre de pots nécessaires.',
          Math.ceil(S / 5),
          `${Math.floor(S / 5)} ${Math.floor(S / 5) > 1 ? 'pots couvrent' : 'pot couvre'} seulement ${5 * Math.floor(S / 5)} m².`
        ),
        X(
          'Deux rectangles ont un périmètre de 16 m. Calculer leurs aires.',
          (f?: any) => [`6 m sur 2 m : ${f(12)} m²`, `5 m sur 3 m : ${f(15)} m²`],
          'Aire = longueur × largeur'
        ),
        C(
          'Que montre cette comparaison ?',
          'Deux figures de même périmètre peuvent avoir des aires différentes',
          [
            'Deux figures de même périmètre ont toujours la même aire',
            "L'aire est toujours égale au périmètre",
            'Le rectangle le plus long a la plus grande aire'
          ],
          "Le périmètre et l'aire mesurent des choses différentes."
        )
      ];
    }
  );

  MN(
    'b_durees',
    () => {
      const h: any = R(2, 5),
        m: any = pick([10, 20, 30]),
        k: any = pick([80, 100, 110]);
      return [
        'Il faut convertir des durées.',
        X('Convertir en minutes.', (f?: any) => [`${h} h = ${f(60 * h)} min`, `${h} h ${m} min = ${f(60 * h + m)} min`], '1 h = 60 min'),
        X('Convertir en heures et minutes.', (f?: any) => [`${k} min = ${f(1)} h ${f(k - 60)} min`], `${k} = 60 + ${k - 60}`),
        C('Que vaut 0,5 h ?', '30 min', ['50 min', '5 min', '15 min'], "C'est la moitié d'une heure.")
      ];
    },
    () => {
      const a: any = pick([14, 15, 16]),
        m: any = pick([40, 45, 50]),
        d: any = pick([35, 50]),
        t: any = a * 60 + m + 60 + d;
      return [
        `Un film commence à ${a} h ${m}. Il dure 1 h ${d} min.`,
        X(
          "Calculer l'heure de fin.",
          (f?: any) => [`Le film finit à ${f(Math.floor(t / 60))} h ${f(t % 60)}.`],
          `${m} min + ${d} min = ${m + d} min = 1 h ${m + d - 60} min`
        ),
        N('Calculer la durée du film, en minutes.', 60 + d, `60 + ${d} = ${60 + d}`),
        X(
          "Une personne arrive 25 minutes avant le début du film. Calculer son heure d'arrivée.",
          (f?: any) => [`Elle arrive à ${f(a)} h ${f(m - 25)}.`],
          `${m} − 25 = ${m - 25}`
        )
      ];
    },
    () => {
      const q: any = pick([15, 45]),
        n: any = pick([4, 6]);
      return [
        `Une personne court ${q} minutes par jour, ${n} jours par semaine.`,
        X(
          'Calculer la durée totale par semaine.',
          (f?: any) => [`En minutes : ${f(q * n)} min`, `En heures et minutes : ${f(Math.floor((q * n) / 60))} h ${f((q * n) % 60)} min`],
          `${n} × ${q} = ${q * n}`
        ),
        X(
          "Écrire la durée d'une séance en heure décimale.",
          (f?: any) => [`{${q}|60} = ${f(q / 60)} h`],
          `${q} min, c'est ${q === 15 ? 'un quart' : 'trois quarts'} d'heure.`
        ),
        X('Convertir une durée décimale.', (f?: any) => [`1,25 h = ${f(1)} h ${f(15)} min`], "0,25 h est un quart d'heure."),
        C(
          'Une personne écrit 1 h 30 min = 1,30 h. Quelle est son erreur ?',
          "Elle écrit les minutes comme des centièmes d'heure",
          ['Elle devait écrire 1,03 h', 'Elle devait multiplier par 60', 'Elle devait écrire 90 h'],
          '30 min = 0,5 h, donc 1 h 30 min = 1,5 h'
        )
      ];
    }
  );

  MN(
    'b_codage',
    () => {
      const a: any = R(3, 8);
      return [
        `Un triangle ABC porte le même codage sur les côtés [AB] et [AC]. On donne AB = ${a} cm et BC = ${a + 1} cm.`,
        N('Donner la longueur AC, en cm.', a, 'Les segments qui portent le même codage ont la même longueur.'),
        C(
          'Quelle est la nature du triangle ABC ?',
          'Isocèle en A',
          ['Équilatéral', 'Isocèle en B', 'Isocèle en C'],
          'Le point commun aux deux côtés égaux est A.'
        ),
        N('Calculer le périmètre du triangle, en cm.', 3 * a + 1, `${a} + ${a} + ${a + 1} = ${3 * a + 1}`)
      ];
    },
    () => {
      const c: any = R(4, 9),
        Q_: any = ['losange', 'rectangle', 'carré'];
      return [
        'On étudie des quadrilatères et leurs codages.',
        X(
          'Donner le nom le plus précis.',
          (f?: any) => [
            `Quatre côtés égaux, aucun angle droit : ${oN(f, Q_[0], Q_)}`,
            `Quatre angles droits, deux longueurs différentes : ${oN(f, Q_[1], Q_)}`,
            `Quatre côtés égaux et quatre angles droits : ${oN(f, Q_[2], Q_)}`
          ],
          'Un carré est à la fois un losange et un rectangle.'
        ),
        N(`Un losange a un côté de ${c} cm. Calculer son périmètre, en cm.`, 4 * c, `4 × ${c} = ${4 * c}`),
        C(
          'Que signifie un petit carré dessiné dans un angle ?',
          "L'angle est droit",
          ['La figure est un carré', "L'angle mesure 45°", 'Les côtés sont égaux'],
          "C'est le codage de l'angle droit."
        )
      ];
    },
    () => {
      const m: any = R(3, 7);
      return [
        `Sur un segment [AB], le point M est placé pour que [AM] et [MB] portent le même codage. On donne AM = ${m} cm. Une droite perpendiculaire à (AB) passe par M.`,
        N('Calculer AB, en cm.', 2 * m, `2 × ${m} = ${2 * m}`),
        C(
          'Que représente le point M pour le segment [AB] ?',
          'Son milieu',
          ['Une extrémité', 'Un sommet', 'Un point placé en dehors du segment'],
          'Il est à égale distance de A et de B, sur le segment.'
        ),
        N("Donner la mesure de l'angle entre les deux droites, en degrés.", 90, 'Des droites perpendiculaires forment un angle droit.'),
        C(
          "Une figure semble avoir quatre côtés égaux, mais aucun codage n'est indiqué. Que peut-on affirmer ?",
          'On ne peut pas affirmer que les côtés sont égaux',
          ["C'est un losange", "C'est un carré", 'Les quatre angles sont droits'],
          "Il faut un codage ou une information dans l'énoncé."
        )
      ];
    }
  );

  const xx: any = (g?: any) => {
    const r: any = (g * Math.PI) / 180,
      dx: any = 120 * Math.cos(r / 2),
      dy: any = 120 * Math.sin(r / 2);
    return fg(
      150,
      ln(160 - dx, 75 - dy, 160 + dx, 75 + dy, K[5], 3) +
        ln(160 - dx, 75 + dy, 160 + dx, 75 - dy, K[5], 3) +
        tt(214, 80, g + '°', K[2], 16) +
        tt(106, 80, 'A', K[3], 17) +
        tt(160, 44, 'B', K[3], 17),
      'Deux droites sécantes'
    );
  };
  MN(
    'b_angles',
    () => {
      const g: any = R(40, 58);
      return [
        ['Deux droites se coupent. On connaît un des quatre angles.', xx(g)],
        N("Donner la mesure de l'angle A, en degrés.", g, 'Deux angles opposés par le sommet sont égaux.'),
        N("Calculer la mesure de l'angle B, en degrés.", 180 - g, `Les deux angles forment un angle plat : 180 − ${g} = ${180 - g}`),
        X(
          'Donner la nature des angles.',
          (f?: any) => {
            const Z: any = ['aigu', 'droit', 'obtus'];
            return [`L'angle A est ${oN(f, 'aigu', Z)}.`, `L'angle B est ${oN(f, 'obtus', Z)}.`];
          },
          'Un angle aigu mesure moins de 90°. Un angle obtus mesure plus de 90°.'
        )
      ];
    },
    () => {
      const a: any = R(20, 70),
        b: any = R(20, 60);
      return [
        "On calcule des angles à partir d'un angle droit ou d'un angle plat.",
        N(`Un angle droit est partagé en deux. Le premier angle mesure ${a}°. Calculer le second, en degrés.`, 90 - a, `90 − ${a} = ${90 - a}`),
        N(
          `Un angle plat est partagé en trois. Deux angles mesurent ${a}° et ${b}°. Calculer le troisième, en degrés.`,
          180 - a - b,
          `180 − ${a} − ${b} = ${180 - a - b}`
        ),
        C('Quelle mesure correspond à un angle obtus ?', '120°', ['60°', '90°', '180°'], 'Un angle obtus est compris entre 90° et 180°.')
      ];
    },
    () => {
      const h: any = pick([1, 2, 5]),
        k: any = pick([5, 10, 15]);
      return [
        "Les aiguilles d'une horloge tournent régulièrement. Un tour complet mesure 360°.",
        N("Calculer l'angle entre deux heures qui se suivent sur le cadran, en degrés.", 30, '{360|12} = 30'),
        X(
          "Calculer l'angle entre les aiguilles.",
          (f?: any) => [`À ${h} h : ${f(30 * h)}°`, `À 4 h : ${f(120)}°`],
          "La grande aiguille est sur 12. On multiplie 30° par le nombre d'heures."
        ),
        N(
          `Calculer l'angle parcouru par la grande aiguille en ${k} minutes, en degrés.`,
          6 * k,
          `En une minute, elle tourne de {360|60} = 6 degrés : ${k} × 6 = ${6 * k}`
        ),
        C('À quelle heure les aiguilles forment-elles un angle plat ?', '6 h', ['3 h', '9 h', '12 h'], '6 × 30 = 180')
      ];
    }
  );

  MN(
    'c_media',
    () => {
      const a: any = 2 * R(3, 7),
        p: any = R(8, 12),
        g: any = 2 * R(20, 60);
      return [
        `Une droite (d) est la médiatrice d'un segment [AB] de ${a} cm. Elle coupe [AB] en I. Un point P de (d) est à ${p} cm de A.`,
        N('Calculer AI, en cm.', a / 2, `I est le milieu de [AB] : {${a}|2} = ${a / 2}`),
        N('Donner la longueur PB, en cm.', p, 'Un point de la médiatrice est à la même distance de A et de B.'),
        N(`La bissectrice d'un angle de ${g}° le partage en deux angles égaux. Calculer leur mesure, en degrés.`, g / 2, `{${g}|2} = ${g / 2}`)
      ];
    },
    () => {
      const r: any = R(4, 8);
      return [
        `Au compas, on trace deux cercles de même rayon ${r} cm, de centres A et B. Ils se coupent en M et N.`,
        X('Donner des longueurs.', (f?: any) => [`MA = ${f(r)} cm`, `MB = ${f(r)} cm`, `NB = ${f(r)} cm`], 'M et N appartiennent aux deux cercles.'),
        C(
          'Quelle droite passe par M et N ?',
          'La médiatrice de [AB]',
          ["La bissectrice de l'angle A", 'La parallèle à (AB)', 'La droite (AB)'],
          'M et N sont à la même distance de A et de B.'
        ),
        N("Donner la mesure de l'angle entre les droites (MN) et (AB), en degrés.", 90, 'La médiatrice est perpendiculaire au segment.')
      ];
    },
    () => {
      const d: any = 2 * R(3, 6);
      return [
        `Deux villages A et B sont distants de ${d} km. On veut construire une piscine à la même distance des deux villages.`,
        C(
          'Où faut-il placer la piscine ?',
          'Sur la médiatrice de [AB]',
          ["Sur la bissectrice d'un angle", "N'importe où sur la droite (AB)", 'Sur un cercle de centre A'],
          'Ce sont tous les points à la même distance de A et de B.'
        ),
        N("On choisit l'endroit le plus proche des deux villages. Calculer sa distance au village A, en km.", d / 2, "C'est le milieu de [AB]."),
        N(`Un autre endroit de la médiatrice est à ${d} km de A. Donner sa distance à B, en km.`, d, 'Il est à la même distance des deux villages.'),
        C(
          'Quel triangle forment A, B et ce dernier endroit ?',
          'Un triangle équilatéral',
          ['Un triangle rectangle', 'Un triangle isocèle, mais pas équilatéral', 'Un triangle aux trois côtés différents'],
          `Les trois côtés mesurent ${d} km.`
        )
      ];
    }
  );

  MN(
    'n_symaxe',
    () => {
      const a: any = R(2, 7),
        l: any = R(3, 9);
      return [
        `A et A′ sont symétriques par rapport à une droite (d). Le point A est à ${a} cm de (d).`,
        X('Calculer des longueurs.', (f?: any) => [`Distance de A′ à (d) : ${f(a)} cm`, `AA′ = ${f(2 * a)} cm`], "L'axe coupe [AA′] en son milieu."),
        N("Donner la mesure de l'angle entre (AA′) et (d), en degrés.", 90, "L'axe est la médiatrice de [AA′]."),
        N(`Un segment mesure ${l} cm. Donner la longueur de son symétrique, en cm.`, l, 'Les figures se superposent par pliage.')
      ];
    },
    () => [
      'On compte les axes de symétrie de figures usuelles.',
      X(
        "Donner le nombre d'axes de symétrie.",
        (f?: any) => [`Carré : ${f(4)}`, `Rectangle qui n'est pas un carré : ${f(2)}`, `Triangle équilatéral : ${f(3)}`],
        'On imagine tous les pliages qui superposent les deux moitiés.'
      ),
      C(
        "Quelle figure a un nombre illimité d'axes de symétrie ?",
        'Le cercle',
        ['Le carré', 'Le losange', 'Le triangle isocèle'],
        'Toutes les droites qui passent par son centre conviennent.'
      ),
      C("Quelle lettre n'a aucun axe de symétrie ?", 'N', ['A', 'M', 'T'], 'Aucun pliage ne superpose ses deux moitiés.')
    ],
    () => {
      const h: any = R(3, 6),
        L: any = R(4, 8);
      return [
        `On plie une feuille en deux et on découpe un rectangle de ${L} cm sur ${h} cm, avec un côté de ${L} cm sur le pli. On déplie la forme obtenue.`,
        X(
          'Donner les dimensions de la forme dépliée.',
          (f?: any) => [`Côté parallèle au pli : ${f(L)} cm`, `Côté perpendiculaire au pli : ${f(2 * h)} cm`],
          'Le côté perpendiculaire au pli est doublé.'
        ),
        X(
          'Calculer les aires.',
          (f?: any) => [`Rectangle découpé : ${f(L * h)} cm²`, `Forme dépliée : ${f(2 * L * h)} cm²`],
          'Les deux moitiés ont la même aire.'
        ),
        C(
          'Que représente le pli pour la forme dépliée ?',
          'Un axe de symétrie',
          ['Une diagonale', 'Un côté', 'Un rayon'],
          'Les deux moitiés se superposent le long du pli.'
        ),
        N('Calculer le périmètre de la forme dépliée, en cm.', 2 * (L + 2 * h), `2 × (${L} + ${2 * h}) = ${2 * (L + 2 * h)}`)
      ];
    }
  );

  MN(
    'c_tri6',
    () => {
      const a: any = R(5, 9),
        b: any = R(3, 4),
        g: any = R(65, 75);
      return [
        `Un triangle ABC est isocèle en A. On donne AB = ${a} cm et BC = ${b} cm.`,
        X(
          'Donner les éléments du triangle.',
          (f?: any) => [`Sommet principal : ${oN(f, 'A', ['A', 'B', 'C'])}`, `Base : ${oN(f, '[BC]', ['[AB]', '[BC]', '[AC]'])}`],
          'La base est le côté opposé au sommet principal.'
        ),
        N('Calculer le périmètre du triangle, en cm.', 2 * a + b, `2 × ${a} + ${b} = ${2 * a + b}`),
        N(
          `Un autre triangle DEF est isocèle en D et son angle E mesure ${g}°. Donner la mesure de l'angle F, en degrés.`,
          g,
          'Les angles à la base sont égaux.'
        )
      ];
    },
    () => {
      const a: any = R(25, 60),
        b: any = R(40, 70),
        c: any = R(50, 70);
      return [
        "La somme des angles d'un triangle est égale à 180°.",
        N(`Un triangle rectangle a un angle de ${a}°. Calculer le troisième angle, en degrés.`, 90 - a, `180 − 90 − ${a} = ${90 - a}`),
        N(`Un triangle a des angles de ${b}° et ${c}°. Calculer le troisième angle, en degrés.`, 180 - b - c, `180 − ${b} − ${c} = ${180 - b - c}`),
        N("Calculer la mesure de chaque angle d'un triangle équilatéral, en degrés.", 60, '{180|3} = 60')
      ];
    },
    () => {
      const r: any = R(3, 7);
      return [
        `Un cercle de centre O passe par les trois sommets d'un triangle ABC. On donne OA = ${r} cm et AB = ${r} cm.`,
        C(
          "Comment s'appelle ce cercle ?",
          'Le cercle circonscrit au triangle',
          ['Le cercle intérieur au triangle', 'Le cercle de diamètre [AB]', 'Le cercle de centre A'],
          'Il passe par les trois sommets.'
        ),
        X('Donner des longueurs.', (f?: any) => [`OB = ${f(r)} cm`, `OC = ${f(r)} cm`], 'Tous les points du cercle sont à la même distance de O.'),
        C(
          'Quelle est la nature du triangle OAB ?',
          'Équilatéral',
          ['Rectangle', 'Isocèle, mais pas équilatéral', 'Sans propriété particulière'],
          `OA = OB = AB = ${r} cm`
        ),
        N("Donner la mesure de l'angle AOB, en degrés.", 60, "Les trois angles d'un triangle équilatéral sont égaux.")
      ];
    }
  );

  MN(
    'c_cubes',
    () => {
      const L: any = R(3, 5),
        l: any = R(2, 4),
        h: any = R(2, 4);
      return [
        `On construit un pavé avec des cubes de 1 cm de côté. Un étage contient ${l} rangées de ${L} cubes. Il y a ${h} étages.`,
        N("Calculer le nombre de cubes d'un étage.", L * l, `${l} × ${L} = ${L * l}`),
        N('Calculer le nombre total de cubes.', L * l * h, `${h} × ${L * l} = ${L * l * h}`),
        C("Quel est le volume d'un seul cube ?", '1 cm³', ['1 cm', '1 cm²', '6 cm³'], 'Le volume se mesure en unités cubes.')
      ];
    },
    () => {
      const a: any = R(6, 9),
        b: any = R(3, 5),
        c: any = 2;
      return [
        `Un assemblage de cubes a trois étages : ${a} cubes en bas, ${b} cubes au milieu et ${c} cubes en haut. Chaque cube a un volume de 1 cm³.`,
        N("Calculer le volume de l'assemblage, en cm³.", a + b + c, `${a} + ${b} + ${c} = ${a + b + c}`),
        C(
          'On déplace un cube du haut pour le poser en bas. Que devient le volume ?',
          'Il ne change pas',
          ['Il augmente de 1 cm³', 'Il diminue de 1 cm³', 'Il double'],
          'Le nombre de cubes est le même.'
        ),
        N('On veut obtenir un volume de 27 cm³. Calculer le nombre de cubes à ajouter.', 27 - a - b - c, `27 − ${a + b + c} = ${27 - a - b - c}`)
      ];
    },
    () => {
      const n: any = R(3, 5),
        r: any = R(3, 8),
        q: any = n ** 3 - r;
      return [
        `On veut construire un grand cube avec ${n} petits cubes sur chaque arête. On a déjà posé ${r} petits cubes.`,
        X(
          'Calculer le nombre de petits cubes nécessaires.',
          (f?: any) => [`Un étage : ${f(n * n)}`, `Le grand cube : ${f(n ** 3)}`],
          `${n} × ${n} × ${n} = ${n ** 3}`
        ),
        N('Calculer le nombre de petits cubes à ajouter.', q, `${n ** 3} − ${r} = ${q}`),
        N(
          'Une boîte contient 20 petits cubes. Calculer le nombre de boîtes à ouvrir pour les cubes à ajouter.',
          Math.ceil(q / 20),
          'On prend assez de boîtes pour avoir tous les cubes.'
        ),
        N('Le grand cube terminé est peint sur toutes ses faces. Calculer le nombre de petits carrés peints.', 6 * n * n, `6 faces × ${n * n} = ${6 * n * n}`)
      ];
    }
  );

  MN(
    'b_fracde',
    () => {
      const n: any = 12 * R(2, 5);
      return [
        `Une boîte contient ${n} crayons.`,
        X(
          'Calculer des parts.',
          (f?: any) => [`La moitié : ${f(n / 2)}`, `Le tiers : ${f(n / 3)}`, `Le quart : ${f(n / 4)}`],
          'On divise par 2, par 3 ou par 4.'
        ),
        N('Calculer les {3|4} des crayons.', (3 * n) / 4, `3 × ${n / 4} = ${(3 * n) / 4}`),
        C(
          "Que faut-il faire pour calculer 25 % d'un nombre ?",
          'Le diviser par 4',
          ['Le diviser par 25', 'Le diviser par 2', 'Le multiplier par 25'],
          '25 % = {1|4}'
        )
      ];
    },
    () => {
      const n: any = 20 * R(3, 8);
      return [
        `Une bibliothèque a ${n} bandes dessinées. {2|5} sont empruntées et 10 % sont en réparation.`,
        X(
          'Calculer le nombre de bandes dessinées empruntées.',
          (f?: any) => [`{1|5} de ${n} : ${f(n / 5)}`, `{2|5} de ${n} : ${f((2 * n) / 5)}`],
          `2 × ${n / 5} = ${(2 * n) / 5}`
        ),
        N('Calculer le nombre de bandes dessinées en réparation.', n / 10, `10 % = {1|10} et {${n}|10} = ${n / 10}`),
        N('Calculer le nombre de bandes dessinées disponibles.', n / 2, `${n} − ${(2 * n) / 5} − ${n / 10} = ${n / 2}`)
      ];
    },
    () => {
      const k: any = R(2, 5) * 2;
      return [
        `Une personne a parcouru les {2|3} d'une randonnée. Cela représente ${2 * k} km.`,
        X(
          'Retrouver la longueur totale.',
          (f?: any) => [`{1|3} de la randonnée : ${f(k)} km`, `Randonnée entière : ${f(3 * k)} km`],
          `{${2 * k}|2} = ${k} et 3 × ${k} = ${3 * k}`
        ),
        N('Calculer la distance restante, en km.', k, `${3 * k} − ${2 * k} = ${k}`),
        N('Le matin, la personne a parcouru 50 % de la distance totale. Calculer cette distance, en km.', 1.5 * k, `{${3 * k}|2} = ${1.5 * k}`),
        C(
          "Quelle fraction d'une quantité obtient-on en prenant la moitié d'un quart ?",
          '{1|8}',
          ['{1|6}', '{1|2}', '{2|4}'],
          'Chaque quart est partagé en deux : il y a 8 parts égales.'
        )
      ];
    }
  );

  MN(
    'b_graph',
    () => {
      const V: any = shuffle([4, 6, 8, 10]),
        S_: any = ['Foot', 'Natation', 'Danse', 'Judo'];
      return [
        [
          "Des élèves ont choisi leur sport préféré. Le diagramme donne l'effectif de chaque réponse.",
          barres(
            S_.map((s?: any, i?: any) => [s, V[i]]),
            12,
            2
          )
        ],
        X('Lire des effectifs.', (f?: any) => [`Foot : ${f(V[0])}`, `Danse : ${f(V[2])}`], 'On lit la hauteur de chaque barre.'),
        C(
          'Quel sport a été le plus choisi ?',
          S_[V.indexOf(10)],
          S_.filter((_?: any, i?: any) => V[i] !== 10),
          "C'est la barre la plus haute."
        ),
        N("Calculer l'effectif total.", 28, `${V.join(' + ')} = 28`)
      ];
    },
    () => {
      const L: any = pick([
        [12, 18, 6, 24],
        [18, 6, 24, 12],
        [18, 24, 12, 6]
      ]);
      return [
        [
          'Le diagramme donne le nombre de livres empruntés pendant quatre jours.',
          barres(
            [
              ['Lundi', L[0]],
              ['Mardi', L[1]],
              ['Jeudi', L[2]],
              ['Vendredi', L[3]]
            ],
            24,
            6
          )
        ],
        N('Calculer le nombre total de livres empruntés.', 60, `${L.join(' + ')} = 60`),
        N("Calculer l'écart entre le plus grand et le plus petit nombre d'emprunts.", 18, '24 − 6 = 18'),
        N(`Le lundi suivant, le nombre d'emprunts est le double de celui du lundi du diagramme. Calculer ce nombre.`, 2 * L[0], `2 × ${L[0]} = ${2 * L[0]}`)
      ];
    },
    () => {
      const L: any = pick([
        [20, 15, 10, 5],
        [25, 10, 10, 5],
        [20, 10, 15, 5]
      ]);
      return [
        [
          'On a demandé à 50 personnes leur boisson du matin.',
          barres(
            [
              ['Café', L[0]],
              ['Thé', L[1]],
              ['Lait', L[2]],
              ['Jus', L[3]]
            ],
            25,
            5
          )
        ],
        X(
          'Calculer des pourcentages.',
          (f?: any) => [
            `Café : {${L[0]}|50} = {${f(2 * L[0])}|100}, soit ${f(2 * L[0])} %`,
            `Jus : {${L[3]}|50} = {${f(2 * L[3])}|100}, soit ${f(2 * L[3])} %`
          ],
          'On écrit la fraction avec le dénominateur 100.'
        ),
        X('Calculer la fraction des personnes qui ne boivent pas de café.', (f?: any) => [`{${f(50 - L[0])}|50}`], `50 − ${L[0]} = ${50 - L[0]}`),
        N(
          'Une commune compte 1 000 habitants avec la même répartition. Calculer le nombre de personnes qui boivent du thé.',
          20 * L[1],
          `1 000 = 20 × 50 et 20 × ${L[1]} = ${20 * L[1]}`
        ),
        C(
          'Quel diagramme montre le mieux la part de chaque boisson dans le total ?',
          'Un diagramme circulaire',
          ['Un diagramme en bâtons', 'Une droite graduée', 'Un plan'],
          'Le disque entier représente toutes les réponses.'
        )
      ];
    }
  );

  MN(
    'n_hasard',
    () => {
      const r: any = R(2, 4),
        b: any = 10 - r;
      return [
        `Un sac contient ${r} jetons rouges et ${b} jetons bleus. On tire un jeton au hasard.`,
        X(
          'Calculer des probabilités.',
          (f?: any) => [`Jeton rouge : {${f(r)}|${f(10)}}`, `Jeton bleu : {${f(b)}|${f(10)}}`],
          'Nombre de jetons de la couleur sur nombre total de jetons'
        ),
        N('Donner la probabilité de tirer un jeton vert.', 0, "Il n'y a aucun jeton vert : c'est impossible."),
        C("Quelle est la probabilité d'un événement certain ?", 1, [0, 10, 100], 'Une probabilité est comprise entre 0 et 1.')
      ];
    },
    () => {
      const n: any = pick([8, 10, 12]);
      return [
        `Une roue est partagée en ${n} secteurs identiques, numérotés de 1 à ${n}.`,
        N("Donner le nombre d'issues.", n, 'Chaque numéro est une issue.'),
        X(
          'Calculer des probabilités.',
          (f?: any) => [`Obtenir un nombre pair : {${f(n / 2)}|${n}}`, `Obtenir un nombre plus petit que 4 : {${f(3)}|${n}}`],
          'Les nombres plus petits que 4 sont 1, 2 et 3.'
        ),
        C(
          'Comment comparer ces deux événements ?',
          'Obtenir un nombre pair est plus probable',
          ['Obtenir un nombre plus petit que 4 est plus probable', 'Ils ont la même probabilité', 'Les deux événements sont impossibles'],
          `${n / 2} issues favorables sont plus nombreuses que 3.`
        )
      ];
    },
    () => {
      const a: any = R(2, 3),
        b: any = pick([3, 4, 5, 6, 7]),
        Z: any = ['La boîte A', 'La boîte B', "L'une ou l'autre, la probabilité est la même", 'Aucune, il est impossible de gagner'],
        g: any = 2 * a > b ? Z[0] : 2 * a < b ? Z[1] : Z[2];
      return [
        `La boîte A contient ${a} billets gagnants sur 10. La boîte B contient ${b} billets gagnants sur 20.`,
        X(
          'Écrire la probabilité de gagner avec chaque boîte.',
          (f?: any) => [`Boîte A : {${f(a)}|10} = {${f(2 * a)}|20}`, `Boîte B : {${f(b)}|20}`],
          'On utilise le même dénominateur pour comparer.'
        ),
        C(
          'Quelle boîte faut-il choisir ?',
          g,
          Z.filter((t?: any) => t !== g),
          `On compare ${2 * a} et ${b}.`
        ),
        N('Calculer le nombre de billets perdants dans la boîte A.', 10 - a, `10 − ${a} = ${10 - a}`),
        N(
          'Combien de billets gagnants faudrait-il parmi les 20 billets de la boîte B pour que la probabilité de gagner soit {1|2} ?',
          10,
          'La moitié de 20 est 10.'
        )
      ];
    }
  );

  MN(
    'c_motif',
    () => {
      const d: any = R(3, 6),
        r: any = R(2, 4);
      return [
        `Une suite de motifs est faite avec des bâtons. Le motif 1 contient ${d} bâtons. Chaque motif contient ${r} bâtons de plus que le précédent.`,
        X(
          'Calculer le nombre de bâtons.',
          (f?: any) => [`Motif 2 : ${f(d + r)}`, `Motif 3 : ${f(d + 2 * r)}`, `Motif 4 : ${f(d + 3 * r)}`],
          `On ajoute ${r} à chaque fois.`
        ),
        N("Compter le nombre de fois où l'on ajoute des bâtons pour passer du motif 1 au motif 10.", 9, 'Il y a 9 passages entre 10 motifs.'),
        N('Calculer le nombre de bâtons du motif 10.', d + 9 * r, `${d} + 9 × ${r} = ${d + 9 * r}`)
      ];
    },
    () => {
      const x: any = R(5, 12),
        a: any = R(3, 9);
      return [
        `Deux enfants ont ${2 * x + a} images en tout. Le second enfant a ${a} images de plus que le premier.`,
        X(
          'Raisonner comme avec un schéma en barre.',
          (f?: any) => [`On enlève la partie en plus : ${2 * x + a} − ${a} = ${f(2 * x)}`, `Part du premier enfant : ${f(x)}`],
          `{${2 * x}|2} = ${x}`
        ),
        N("Calculer le nombre d'images du second enfant.", x + a, `${x} + ${a} = ${x + a}`),
        X('Vérifier.', (f?: any) => [`${x} + ${x + a} = ${f(2 * x + a)}`], "On retrouve le nombre total d'images.")
      ];
    },
    () => {
      const n: any = R(5, 9),
        k: any = R(10, 20);
      return [
        'Des tables carrées sont collées en ligne. Une table seule reçoit 4 personnes, deux tables collées reçoivent 6 personnes et trois tables collées reçoivent 8 personnes.',
        N('Combien de places ajoute-t-on avec chaque nouvelle table ?', 2, '6 − 4 = 2 et 8 − 6 = 2'),
        C(
          'Quelle règle donne le nombre de places ?',
          '2 × nombre de tables + 2',
          ['4 × nombre de tables', '2 × nombre de tables', 'nombre de tables + 3'],
          'Chaque table a deux places sur les côtés, et il y a une place à chaque bout.'
        ),
        N(`Calculer le nombre de places avec ${n} tables collées.`, 2 * n + 2, `2 × ${n} + 2 = ${2 * n + 2}`),
        N(`Trouver le nombre de tables nécessaires pour ${2 * k + 2} personnes.`, k, `${2 * k + 2} − 2 = ${2 * k} et {${2 * k}|2} = ${k}`)
      ];
    }
  );
}
