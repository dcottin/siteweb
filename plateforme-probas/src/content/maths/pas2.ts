/* Contenu migré depuis Maths en série (src/pas2.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { V, U, nf, pick, R, rnd, FR, poly, mono, triFig, sup } from './content';
import { NO } from './pas1';
import { nz, moySerie, sum } from './brevet';
import { tab } from './figures';
/* Suite : notions de Seconde, Première et Terminale */
(() => {
  const s: any = (l?: any, q?: any, a?: any, h?: any) => ({ l, q, a, h }),
    x: any = V('x'),
    n: any = V('n'),
    f: any = V('f'),
    u1: any = U('u', 1),
    un: any = U('u', V('n')),
    U_: any = (i?: any) => U('u', i),
    cli: any = (t?: any) => `<g class="cli">${t}</g>`,
    par: any = (v?: any) => (v < 0 ? `(${nf(v)})` : nf(v)),
    fd: any = `${V('f')}′(${V('x')})`,
    fx: any = `${V('f')}(${V('x')})`,
    vec: any = (t?: any) => `<span class="vec">${t}</span>`,
    bar: any = (t?: any) => `<span style="text-decoration:overline">${t}</span>`;
  Object.assign(NO, {
    coef_mult: {
      p: () => {
        const t: any = pick([4, 8, 12, 15, 30, 35]),
          up: any = alea() < 0.5,
          c: any = R(2, 9) * 50,
          k: any = rnd(up ? 1 + t / 100 : 1 - t / 100, 2);
        return [
          `Un prix de ${c} € ${up ? 'augmente' : 'baisse'} de ${t} %. Calculer le nouveau prix avec le coefficient multiplicateur.`,
          [
            s(`[[${t} %]] = ${FR(t, 100)} = §`, "Quelle est l'écriture décimale du taux ?", t / 100, 'On divise par 100.'),
            s(
              `Le prix [[${up ? 'augmente' : 'baisse'}]] : 1 § ${nf(t / 100)}`,
              'Quelle opération fait-on avec 1 ?',
              up ? ['+', '−'] : ['−', '+'],
              up ? 'On ajoute à 100 % du prix.' : 'On enlève à 100 % du prix.'
            ),
            s(
              `[[1 ${up ? '+' : '−'} ${nf(t / 100)}]] = §`,
              'Quel est le coefficient multiplicateur ?',
              k,
              up ? 'Il est plus grand que 1.' : 'Il est plus petit que 1.'
            ),
            s(`${c} × [[${nf(k)}]] = § €`, 'Quel est le nouveau prix ?', rnd(c * k, 2), 'On multiplie le prix de départ.')
          ]
        ];
      },
      v: [
        'Une hausse de 8 % correspond au coefficient 1,08.',
        'Un coefficient plus petit que 1 correspond à une baisse.',
        'Le coefficient 0,75 correspond à une baisse de 25 %.'
      ],
      f: [
        ['Une hausse de 5 % correspond au coefficient 1,5.', `1 + ${FR(5, 100)} = 1,05`],
        ['Une baisse de 30 % correspond au coefficient 0,3.', '1 − 0,3 = 0,7'],
        ['Le coefficient 2 correspond à une hausse de 200 %.', "2 = 1 + 1 : c'est une hausse de 100 %."]
      ],
      r: [
        ['hausse de 12 %', '× 1,12'],
        ['baisse de 12 %', '× 0,88'],
        ['hausse de 2 %', '× 1,02'],
        ['baisse de 2 %', '× 0,98']
      ],
      o: ['Écrire le taux sous forme décimale', "L'ajouter à 1 ou le soustraire de 1", 'Multiplier la valeur de départ par ce coefficient']
    },
    tva: {
      p: () => {
        const h: any = R(2, 30) * 10,
          T: any = rnd(h * 1.2, 2);
        return [
          `Un article coûte ${nf(T)} € TTC avec une TVA de 20 %. Calculer son prix HT.`,
          [
            s('[[1 + 0,20]] = §', 'Quel est le coefficient multiplicateur de la TVA ?', 1.2, "C'est une hausse de 20 %."),
            s(
              `prix HT × 1,2 = [[prix TTC]]. Pour trouver le prix HT, on §`,
              'Quelle opération faut-il faire ?',
              ['divise le prix TTC par 1,2', 'enlève 20 % au prix TTC'],
              "On fait l'opération contraire de « × 1,2 »."
            ),
            s(`${FR(`[[${nf(T)}]]`, '1,2')} = § €`, 'Quel est le prix HT ?', h, 'On divise.'),
            s(`${h} × 1,2 = § €`, 'Vérifier : que retrouve-t-on ?', T, 'On doit retrouver le prix TTC.')
          ]
        ];
      },
      v: [
        'Le prix TTC est plus grand que le prix HT.',
        'TTC veut dire « toutes taxes comprises ».',
        'Avec une TVA à 5,5 %, on multiplie le prix HT par 1,055.'
      ],
      f: [
        ['Pour passer du TTC au HT, on enlève 20 % au prix TTC.', 'On divise par 1,2.'],
        ['La TVA se calcule sur le prix TTC.', 'Elle se calcule sur le prix HT.'],
        ['Avec une TVA à 10 %, on multiplie le prix HT par 1,01.', 'On multiplie par 1,1.']
      ],
      r: [
        ['TVA à 20 %', '× 1,2'],
        ['TVA à 10 %', '× 1,1'],
        ['TVA à 5,5 %', '× 1,055'],
        ['TVA à 2,1 %', '× 1,021']
      ],
      o: [
        'Repérer si le prix connu est HT ou TTC',
        'Écrire le coefficient de la TVA',
        'Multiplier ou diviser par ce coefficient',
        'Vérifier que le prix TTC est le plus grand'
      ]
    },
    evolution: {
      p: () => {
        const a: any = R(2, 20) * 20,
          t: any = pick([-50, -25, -20, -10, -5, 5, 10, 15, 20, 25, 40]),
          b: any = rnd(a * (1 + t / 100), 2);
        return [
          `Un prix passe de ${a} € à ${nf(b)} €. Calculer le taux d'évolution.`,
          [
            s(`Valeur de départ : §`, 'Quelle est la valeur de départ ?', a, "C'est le prix d'avant."),
            s(`[[${nf(b)} − ${a}]] = §`, "Quel est l'écart, avec son signe ?", rnd(b - a, 2), "valeur d'arrivée − valeur de départ"),
            s(`${FR(nf(b - a), `[[${a}]]`)} = §`, 'Quel est le résultat sous forme décimale ?', t / 100, 'On divise par la valeur de départ.'),
            s(`[[${nf(t / 100)}]] × 100 = § %`, 'Quel est le taux en pourcentage ?', t, 'On multiplie par 100.')
          ]
        ];
      },
      v: [
        "Passer de 50 à 60, c'est augmenter de 20 %.",
        "Un taux d'évolution négatif correspond à une baisse.",
        "Pour calculer un taux d'évolution, on divise par la valeur de départ."
      ],
      f: [
        ["Passer de 80 à 100, c'est augmenter de 20 %.", `${FR(20, 80)} = 0,25, soit 25 %`],
        ["Passer de 100 à 50, c'est baisser de 100 %.", "C'est baisser de 50 %."],
        ['Un prix qui double augmente de 200 %.', 'Il augmente de 100 %.']
      ],
      r: [
        ['de 100 à 120', '+ 20 %'],
        ['de 50 à 25', '− 50 %'],
        ['de 10 à 20', '+ 100 %'],
        ['de 200 à 180', '− 10 %']
      ],
      o: [
        'Repérer la valeur de départ',
        "Calculer valeur d'arrivée − valeur de départ",
        'Diviser par la valeur de départ',
        "Multiplier par 100 pour l'écrire en pourcentage"
      ]
    },
    affine_coef: {
      p: () => {
        const a: any = pick([-3, -2, 2, 3, 4]),
          b: any = R(-4, 6),
          p: any = R(1, 3),
          q: any = p + R(2, 4),
          y1: any = a * p + b,
          y2: any = a * q + b;
        return [
          `Une droite passe par A(${p} ; ${nf(y1)}) et B(${q} ; ${nf(y2)}). Calculer son coefficient directeur.`,
          [
            s(`Écart des ordonnées : [[${nf(y2)} − ${par(y1)}]] = §`, "Quel est l'écart entre les ordonnées ?", y2 - y1, 'ordonnée de B − ordonnée de A'),
            s(`Écart des abscisses : [[${q} − ${p}]] = §`, "Quel est l'écart entre les abscisses ?", q - p, 'abscisse de B − abscisse de A'),
            s(
              `${V('a')} = ${FR(`[[${nf(y2 - y1)}]]`, `[[${q - p}]]`)} = §`,
              'Quel est le coefficient directeur ?',
              a,
              "On divise l'écart vertical par l'écart horizontal."
            ),
            s('La droite §', 'Que peut-on en déduire ?', a > 0 ? ['monte', 'descend'] : ['descend', 'monte'], 'On regarde le signe du coefficient.')
          ]
        ];
      },
      v: [
        `Pour ${fx} = 3${x} + 5, l'ordonnée à l'origine est 5.`,
        `Pour ${fx} = −2${x} + 1, le coefficient directeur est −2.`,
        `La droite de ${fx} = 4${x} passe par l'origine.`
      ],
      f: [
        [`Pour ${fx} = 3${x} + 5, le coefficient directeur est 5.`, `C'est 3, le nombre placé devant ${x}.`],
        [`La droite de ${fx} = 2${x} + 3 passe par l'origine.`, "Elle coupe l'axe des ordonnées en 3."],
        [`Pour ${fx} = ${x} − 4, le coefficient directeur est 0.`, `Devant ${x}, il y a 1.`]
      ],
      r: [
        [`2${x} + 3`, 'coefficient directeur 2'],
        [`3${x} + 2`, 'coefficient directeur 3'],
        [`${x} − 5`, 'coefficient directeur 1'],
        [`−${x} + 5`, 'coefficient directeur −1']
      ],
      o: [
        'Choisir deux points de la droite',
        "Calculer l'écart des ordonnées",
        "Calculer l'écart des abscisses",
        "Diviser l'écart des ordonnées par celui des abscisses"
      ]
    },
    fct_sens: {
      p: () => {
        const a: any = nz(-6, 6),
          b: any = nz(-9, 9);
        return [
          `Donner le sens de variation de ${fx} = ${poly([a, b])}.`,
          [
            s(
              `Nombre placé devant [[${x}]] : §`,
              'Quel est le coefficient directeur ?',
              a,
              Math.abs(a) === 1 ? `${x} seul veut dire 1${x}.` : 'On garde son signe.'
            ),
            s(`[[${nf(a)}]] est §`, 'Quel est son signe ?', a > 0 ? ['positif', 'négatif'] : ['négatif', 'positif'], 'On le compare à zéro.'),
            s(
              `La fonction ${f} est §`,
              'Quel est le sens de variation ?',
              a > 0 ? ['croissante', 'décroissante'] : ['décroissante', 'croissante'],
              'positif : elle monte ; négatif : elle descend'
            )
          ]
        ];
      },
      v: [`${fx} = 2${x} − 7 est croissante.`, `${fx} = 5 − ${x} est décroissante.`, "La droite d'une fonction décroissante descend de gauche à droite."],
      f: [
        [`${fx} = 3${x} − 8 est décroissante.`, `Devant ${x}, il y a 3, qui est positif : elle est croissante.`],
        ["L'ordonnée à l'origine donne le sens de variation.", "C'est le coefficient directeur qui le donne."],
        [`${fx} = −${x} + 100 est croissante.`, 'Le coefficient directeur est −1 : elle est décroissante.']
      ],
      r: [
        ['coefficient directeur positif', 'fonction croissante'],
        ['coefficient directeur négatif', 'fonction décroissante'],
        ['coefficient directeur nul', 'fonction constante']
      ],
      o: null
    },
    moy_pond: {
      p: () => {
        const e: any = [R(1, 4), R(1, 4), 0];
        e[2] = 10 - e[0] - e[1];
        const v: any = [R(1, 3), R(4, 6), R(7, 9)],
          t: any = v.reduce((c?: any, z?: any, i?: any) => c + z * e[i], 0);
        return [
          `Calculer la moyenne de cette série.${tab([
            ['Valeur', ...v],
            ['Effectif', ...e]
          ])}`,
          [
            s(`[[${e.join(' + ')}]] = §`, "Quel est l'effectif total ?", 10, 'On ajoute les effectifs.'),
            ...v.map((z?: any, i?: any) => s(`[[${z}]] × [[${e[i]}]] = §`, `Quel est le produit pour la valeur ${z} ?`, z * e[i], 'valeur × effectif')),
            s(`[[${v.map((z?: any, i?: any) => z * e[i]).join(' + ')}]] = §`, 'Quelle est la somme des produits ?', t, 'On ajoute les trois résultats.'),
            s(`${FR(`[[${t}]]`, '[[10]]')} = §`, 'Quelle est la moyenne ?', t / 10, "On divise par l'effectif total.")
          ]
        ];
      },
      v: [
        'Pour calculer une moyenne pondérée, on multiplie chaque valeur par son effectif.',
        "Pour finir une moyenne pondérée, on divise par l'effectif total.",
        'La moyenne reste entre la plus petite et la plus grande valeur.'
      ],
      f: [
        ['Pour calculer une moyenne pondérée, on divise par le nombre de colonnes du tableau.', "On divise par l'effectif total."],
        ['La moyenne est la moyenne des effectifs.', 'On calcule la moyenne des valeurs, pas des effectifs.'],
        ['Un effectif de 1 peut être oublié.', 'Toutes les valeurs comptent.']
      ],
      r: [
        ['3 notes de 10', '30 points'],
        ['2 notes de 12', '24 points'],
        ['4 notes de 9', '36 points'],
        ['5 notes de 8', '40 points']
      ],
      o: ["Calculer l'effectif total", 'Multiplier chaque valeur par son effectif', 'Ajouter les produits', "Diviser par l'effectif total"]
    },
    frequence: {
      p: () => {
        const t: any = pick([20, 25, 40, 50]),
          e: any = R(2, t / 2 - 1),
          k: any = rnd(e / t, 4);
        return [
          `Dans un groupe de ${t} personnes, ${e} portent des lunettes. Calculer la fréquence en pourcentage.`,
          [
            s('Effectif de la valeur : §', 'Combien de personnes portent des lunettes ?', e, "Lire l'énoncé."),
            s('Effectif total : §', 'Combien de personnes y a-t-il en tout ?', t, "Lire l'énoncé."),
            s(`${FR(`[[${e}]]`, `[[${t}]]`)} = §`, 'Quelle est la fréquence sous forme décimale ?', k, 'effectif divisé par effectif total'),
            s(`[[${nf(k)}]] × 100 = § %`, 'Quelle est la fréquence en pourcentage ?', rnd(k * 100, 2), 'On multiplie par 100.')
          ]
        ];
      },
      v: ['Une fréquence est comprise entre 0 et 1.', 'La somme de toutes les fréquences est égale à 1.', "5 élèves sur 20, c'est une fréquence de 25 %."],
      f: [
        ['Une fréquence de 0,3 correspond à 3 %.', '0,3 × 100 = 30 %'],
        ['La fréquence est le nombre de fois où la valeur apparaît.', "Ce nombre est l'effectif. La fréquence est une part du total."],
        ['Une fréquence peut dépasser 100 %.', 'Une partie du groupe ne dépasse pas le groupe entier.']
      ],
      r: [
        ['10 sur 20', '50 %'],
        ['5 sur 50', '10 %'],
        ['3 sur 4', '75 %'],
        ['1 sur 5', '20 %']
      ],
      o: ["Lire l'effectif de la valeur", "Lire l'effectif total", "Diviser l'effectif par l'effectif total", "Multiplier par 100 pour l'écrire en pourcentage"]
    },
    suite_suiv: {
      p: () => {
        const a: any = R(5, 40),
          r: any = nz(-7, 9);
        return [
          `Une suite arithmétique commence par ${a} ; ${nf(a + r)} ; ${nf(a + 2 * r)}. Calculer le terme suivant.`,
          [
            s(`[[${nf(a + r)}]] − [[${a}]] = §`, "Quel est l'écart entre les deux premiers termes ?", r, '2e terme − 1er terme'),
            s(`[[${nf(a + 2 * r)}]] − [[${nf(a + r)}]] = §`, "Quel est l'écart suivant ?", r, '3e terme − 2e terme'),
            s(`Raison : ${V('r')} = §`, 'Quelle est la raison ?', r, 'Les deux écarts sont égaux.'),
            s(`${nf(a + 2 * r)} + ${par(r)} = §`, 'Quel est le 4e terme ?', a + 3 * r, 'On ajoute encore la raison.')
          ]
        ];
      },
      v: ['4 ; 7 ; 10 ; 13 est une suite arithmétique de raison 3.', 'La raison peut être négative.', 'Si la raison est négative, les termes diminuent.'],
      f: [
        ['2 ; 4 ; 8 ; 16 est une suite arithmétique.', 'Les écarts sont 2, 4 et 8 : ils ne sont pas égaux.'],
        ['20 ; 15 ; 10 ; 5 est arithmétique de raison 5.', 'On enlève 5 : la raison est −5.'],
        ['La raison est le premier terme de la suite.', "C'est le nombre que l'on ajoute."]
      ],
      r: [
        ['3 ; 5 ; 7 ; 9', 'raison 2'],
        ['9 ; 7 ; 5 ; 3', 'raison −2'],
        ['2 ; 7 ; 12 ; 17', 'raison 5'],
        ['17 ; 12 ; 7 ; 2', 'raison −5']
      ],
      o: ["Calculer l'écart entre deux termes qui se suivent", 'Vérifier que tous les écarts sont égaux', 'Ajouter la raison au dernier terme']
    },
    suite_terme: {
      p: () => {
        const a: any = R(3, 40),
          r: any = nz(-6, 9),
          k: any = R(8, 25);
        return [
          `Une suite arithmétique a pour premier terme ${u1} = ${a} et pour raison ${V('r')} = ${nf(r)}. Calculer ${U_(k)}.`,
          [
            s(`${un} = ${u1} + ([[${n}]] − 1) × ${V('r')} : on remplace ${n} par §`, `Quel est le rang ${n} ?`, k, "C'est le petit nombre écrit en bas."),
            s(`[[${k} − 1]] = §`, 'Combien de fois ajoute-t-on la raison ?', k - 1, 'Un de moins que le rang'),
            s(`${U_(k)} = [[${a}]] + [[${k - 1} × ${par(r)}]] = ${a} + (§)`, 'Combien vaut la multiplication ?', (k - 1) * r, 'Elle est prioritaire.'),
            s(`${a} + ${par((k - 1) * r)} = §`, `Combien vaut ${U_(k)} ?`, a + (k - 1) * r, "On termine par l'addition.")
          ]
        ];
      },
      v: [
        `Pour ${u1} = 5 et ${V('r')} = 2, le 3e terme est 9.`,
        `Entre ${u1} et ${U_(10)}, on ajoute 9 fois la raison.`,
        `${un} = ${u1} + (${n} − 1) × ${V('r')}`
      ],
      f: [
        [`Pour ${u1} = 5 et ${V('r')} = 2, le 10e terme est 25.`, '5 + 9 × 2 = 23'],
        [`Entre ${u1} et ${U_(20)}, on ajoute 20 fois la raison.`, "On l'ajoute 19 fois."],
        [`${un} = (${u1} + ${n} − 1) × ${V('r')}`, 'La raison ne multiplie que ' + `(${n} − 1).`]
      ],
      r: [
        [`${u1} = 1 ; ${V('r')} = 3`, `${un} = 1 + (${n} − 1) × 3`],
        [`${u1} = 3 ; ${V('r')} = 1`, `${un} = 3 + (${n} − 1) × 1`],
        [`${u1} = 3 ; ${V('r')} = 2`, `${un} = 3 + (${n} − 1) × 2`],
        [`${u1} = 2 ; ${V('r')} = 3`, `${un} = 2 + (${n} − 1) × 3`]
      ],
      o: ['Repérer le premier terme, la raison et le rang', 'Enlever 1 au rang', 'Multiplier par la raison', 'Ajouter le premier terme']
    },
    suite_raison: {
      p: () => {
        const p: any = R(1, 4),
          q: any = p + R(3, 6),
          r: any = nz(-5, 9),
          a: any = R(20, 50),
          A: any = a,
          B: any = a + (q - p) * r;
        return [
          `Une suite arithmétique vérifie ${U_(p)} = ${A} et ${U_(q)} = ${nf(B)}. Calculer sa raison.`,
          [
            s(`Écart des termes : [[${nf(B)} − ${A}]] = §`, "Quel est l'écart entre les deux termes ?", B - A, 'dernier terme − premier terme connu'),
            s(`Écart des rangs : [[${q} − ${p}]] = §`, 'Combien de fois a-t-on ajouté la raison ?', q - p, 'On soustrait les rangs.'),
            s(`${V('r')} = ${FR(`[[${nf(B - A)}]]`, `[[${q - p}]]`)} = §`, 'Quelle est la raison ?', r, 'écart des termes divisé par écart des rangs')
          ]
        ];
      },
      v: [`${V('r')} = ${U_(2)} − ${u1}`, `Entre ${U_(3)} et ${U_(7)}, on ajoute 4 fois la raison.`, `Si ${u1} = 10 et ${U_(3)} = 16, la raison est 3.`],
      f: [
        [`${V('r')} = ${u1} − ${U_(2)}`, `C'est ${U_(2)} − ${u1}.`],
        [`Si ${u1} = 10 et ${U_(6)} = 30, la raison est 20.`, `${FR(20, 5)} = 4`],
        [`Si ${u1} = 8 et ${U_(2)} = 5, la raison est 3.`, '5 − 8 = −3']
      ],
      r: [
        [`${u1} = 2 ; ${U_(2)} = 7`, 'raison 5'],
        [`${u1} = 7 ; ${U_(2)} = 2`, 'raison −5'],
        [`${u1} = 4 ; ${U_(3)} = 10`, 'raison 3'],
        [`${u1} = 1 ; ${U_(5)} = 9`, 'raison 2']
      ],
      o: ["Calculer l'écart entre les deux termes", "Calculer l'écart entre les deux rangs", "Diviser l'écart des termes par l'écart des rangs"]
    },
    suite_somme: {
      p: () => {
        const a: any = R(2, 12),
          r: any = R(2, 6),
          k: any = pick([10, 12, 20, 30]),
          b: any = a + (k - 1) * r;
        return [
          `Une suite arithmétique a ${k} termes. Le premier est ${a} et le dernier est ${b}. Calculer leur somme.`,
          [
            s(`[[${a}]] + [[${b}]] = §`, 'Combien vaut premier terme + dernier terme ?', a + b, `${a} + ${b}`),
            s(`${FR(`[[${k}]]`, 2)} = §`, 'Combien y a-t-il de paires ?', k / 2, 'La moitié du nombre de termes'),
            s(`S = [[${k / 2}]] × [[${a + b}]] = §`, 'Quelle est la somme ?', (k * (a + b)) / 2, "nombre de paires × valeur d'une paire"),
            s(
              `C'est la formule S = ${k} × §`,
              'Quelle fraction complète la formule ?',
              [FR(`${a} + ${b}`, 2), FR(`${a} × ${b}`, 2)],
              'nombre de termes × (premier + dernier) divisé par 2'
            )
          ]
        ];
      },
      v: [
        '1 + 2 + 3 + … + 100 est égal à 5 050.',
        `De ${u1} à ${U_(12)}, il y a 12 termes.`,
        'La somme se calcule avec le premier terme, le dernier terme et le nombre de termes.'
      ],
      f: [
        [`De ${u1} à ${U_(12)}, il y a 11 termes.`, 'Il y a 12 termes et 11 écarts.'],
        ['Pour 5 termes de 2 à 10, la somme est 60.', `5 × ${FR('2 + 10', 2)} = 30`],
        ['La formule de la somme est valable pour toutes les suites.', 'Elle est valable pour les suites arithmétiques.']
      ],
      r: [
        ['1 + 2 + 3 + 4', '10'],
        ['2 + 4 + 6 + 8', '20'],
        ['1 + 3 + 5 + 7', '16'],
        ['5 + 10 + 15 + 20', '50']
      ],
      o: ['Compter le nombre de termes', 'Ajouter le premier et le dernier terme', 'Multiplier par le nombre de termes', 'Diviser par 2']
    },
    poly_image: {
      p: () => {
        const a: any = pick([-2, -1, 2, 3]),
          b: any = nz(-5, 6),
          c: any = nz(-9, 9),
          v: any = pick([-3, -2, 2, 3, 4, 5]),
          t: any = a * v * v + b * v;
        return [
          `On donne ${fx} = ${poly([a, b, c])}. Calculer ${f}(${nf(v)}).`,
          [
            s(
              `${poly([a, b, c]).split(x).join(`[[${x}]]`)} : on remplace chaque ${x} par §`,
              `Par quel nombre remplace-t-on ${x} ?`,
              v,
              `Dans ${f}(${nf(v)}), il est écrit entre parenthèses.`
            ),
            s(`[[${par(v)}<sup>2</sup>]] = §`, 'Combien vaut le carré ?', v * v, `${par(v)} × ${par(v)}`),
            s(
              `[[${nf(a)}]] × [[${v * v}]] = §`,
              `Combien vaut le terme en ${x}<sup>2</sup> ?`,
              a * v * v,
              Math.abs(a) === 1 ? 'Le signe − devant le carré change le signe du résultat.' : 'Le carré est calculé avant la multiplication.'
            ),
            s(`[[${nf(b)}]] × [[${par(v)}]] = §`, `Combien vaut le terme en ${x} ?`, b * v, `${nf(b)} × ${par(v)}`),
            s(`[[${nf(a * v * v)}]] + ${par(b * v)} + ${par(c)} = §`, `Combien vaut ${f}(${nf(v)}) ?`, t + c, 'On ajoute les trois résultats.')
          ]
        ];
      },
      v: [`Pour ${fx} = ${x}<sup>2</sup> + 1, ${f}(3) = 10.`, `Pour ${fx} = 2${x}<sup>2</sup>, ${f}(−1) = 2.`, "Le carré d'un nombre négatif est positif."],
      f: [
        [`Pour ${fx} = 2${x}<sup>2</sup>, ${f}(3) = 36.`, "On calcule d'abord le carré : 2 × 9 = 18"],
        [`Pour ${fx} = ${x}<sup>2</sup>, ${f}(−4) = −16.`, '(−4) × (−4) = 16'],
        [`Pour ${fx} = ${x}<sup>2</sup> − 5${x}, ${f}(0) = −5.`, '0 − 0 = 0']
      ],
      r: [
        [`${x}<sup>2</sup> pour ${x} = 3`, '9'],
        [`2${x}<sup>2</sup> pour ${x} = 3`, '18'],
        [`${x}<sup>2</sup> + 3 pour ${x} = 3`, '12'],
        [`${x}<sup>2</sup> − 3 pour ${x} = 3`, '6']
      ],
      o: [`Remplacer chaque ${x} par le nombre`, 'Calculer le carré', 'Calculer les multiplications', 'Calculer les additions et les soustractions']
    },
    derivee2: {
      p: () => {
        const a: any = nz(-5, 6),
          b: any = nz(-9, 9),
          c: any = nz(-9, 9);
        return [
          `Calculer la dérivée de ${fx} = ${poly([a, b, c])}.`,
          [
            s(`${x}<sup>2</sup> a pour dérivée §`, `Quelle est la dérivée de ${x}<sup>2</sup> ?`, [`2${x}`, x, '2'], "C'est une formule à connaître."),
            s(`Terme en ${x}<sup>2</sup> : [[${nf(a)}]] × 2${x} = §${x}`, 'Quel nombre obtient-on ?', 2 * a, `${nf(a)} × 2`),
            s(
              `Terme en ${x} : [[${mono(b, 1, true)}]] a pour dérivée §`,
              'Quelle est la dérivée de ce terme ?',
              b,
              `La dérivée de ${V('a')}${x} est ${V('a')}.`
            ),
            s(`Constante : [[${nf(c)}]] a pour dérivée §`, 'Quelle est la dérivée de la constante ?', 0, 'Un nombre seul ne varie pas.'),
            s(`${fd} = §`, 'Quelle est la dérivée complète ?', [poly([2 * a, b]), poly([a, b]), poly([2 * a, b, c])], 'On ajoute les trois dérivées.')
          ]
        ];
      },
      v: [`La dérivée de ${x}<sup>2</sup> est 2${x}.`, `La dérivée de 7${x} est 7.`, "La dérivée d'une constante est 0."],
      f: [
        [`La dérivée de 3${x}<sup>2</sup> est 3${x}.`, `3 × 2${x} = 6${x}`],
        ['La dérivée de 8 est 8.', "La dérivée d'une constante est 0."],
        [`La dérivée de 5${x} est 5${x}.`, "C'est 5."]
      ],
      r: [
        [`${x}<sup>2</sup>`, `2${x}`],
        [`2${x}<sup>2</sup>`, `4${x}`],
        [`2${x}`, '2'],
        ['2', '0'],
        [`${x}<sup>2</sup> + 2${x}`, `2${x} + 2`]
      ],
      o: ['Repérer chaque terme de la fonction', 'Dériver les termes un par un', 'Ajouter les dérivées obtenues']
    },
    extremum: {
      p: () => {
        const a: any = pick([-3, -2, -1, 1, 2, 3]),
          m: any = R(1, 6),
          c: any = R(1, 9),
          b: any = -2 * a * m;
        return [
          `Trouver l'extremum de ${fx} = ${poly([a, b, c])}.`,
          [
            s(`${fd} = §`, 'Quelle est la dérivée ?', [poly([2 * a, b]), poly([a, b]), poly([2 * a, b, c])], 'On dérive chaque terme.'),
            s(`[[${poly([2 * a, b])}]] = 0 pour ${x} = §`, "Pour quelle valeur la dérivée s'annule-t-elle ?", m, `On divise ${nf(-b)} par ${nf(2 * a)}.`),
            s(
              `Devant ${x}<sup>2</sup>, il y a [[${nf(a)}]] : c'est un §`,
              'Est-ce un maximum ou un minimum ?',
              a > 0 ? ['minimum', 'maximum'] : ['maximum', 'minimum'],
              a > 0 ? "Le nombre est positif : la courbe a la forme d'un creux." : "Le nombre est négatif : la courbe a la forme d'une bosse."
            ),
            s(`${f}([[${m}]]) = §`, 'Quelle est la valeur de cet extremum ?', a * m * m + b * m + c, `On remplace ${x} par ${m} dans ${fx}.`)
          ]
        ];
      },
      v: [
        'Au sommet de la courbe, la dérivée est nulle.',
        `${x}<sup>2</sup> − 4${x} a un minimum pour ${x} = 2.`,
        `Si le nombre devant ${x}<sup>2</sup> est négatif, il y a un maximum.`
      ],
      f: [
        [`−${x}<sup>2</sup> + 6${x} a un minimum.`, 'Devant ' + `${x}<sup>2</sup>, il y a −1 : c'est un maximum.`],
        ['Quand la dérivée est positive, la fonction est décroissante.', 'Elle est croissante.'],
        ["L'extremum se lit sur la dérivée.", `La dérivée donne ${x}. La valeur de l'extremum se calcule avec ${f}.`]
      ],
      r: [
        [`${fd} positive`, `${f} croissante`],
        [`${fd} négative`, `${f} décroissante`],
        ['f′ passe de + à −', 'maximum'],
        ['f′ passe de − à +', 'minimum']
      ],
      o: ['Calculer la dérivée', 'Chercher la valeur qui annule la dérivée', 'Étudier le signe de la dérivée', "Calculer la valeur de l'extremum"]
    },
    evol_succ: {
      p: () => {
        const a: any = pick([10, 20, 30, 50]),
          b: any = pick([5, 10, 20, 40]),
          k1: any = 1 + a / 100,
          k2: any = 1 - b / 100,
          k: any = rnd(k1 * k2, 4),
          t: any = rnd((k - 1) * 100, 2);
        return [
          `Un prix augmente de ${a} %, puis baisse de ${b} %. Calculer le taux d'évolution global.`,
          [
            s(`Hausse de ${a} % : [[1 + ${nf(a / 100)}]] = §`, 'Quel est le premier coefficient ?', rnd(k1, 2), 'On ajoute le taux à 1.'),
            s(`Baisse de ${b} % : [[1 − ${nf(b / 100)}]] = §`, 'Quel est le second coefficient ?', rnd(k2, 2), 'On soustrait le taux de 1.'),
            s(`[[${nf(k1)}]] × [[${nf(k2)}]] = §`, 'Quel est le coefficient global ?', k, 'On multiplie les deux coefficients.'),
            s(`(${nf(k)} − 1) × 100 = § %`, 'Quel est le taux global, avec son signe ?', t, 'On enlève 1, puis on multiplie par 100.')
          ]
        ];
      },
      v: [
        'Pour des évolutions successives, on multiplie les coefficients.',
        'Deux hausses de 10 % donnent une hausse globale de 21 %.',
        "L'ordre des évolutions ne change pas le prix final."
      ],
      f: [
        ['Deux hausses de 10 % donnent une hausse de 20 %.', '1,1 × 1,1 = 1,21, soit 21 %'],
        ["Une baisse de 50 % suivie d'une hausse de 50 % redonne le prix de départ.", '0,5 × 1,5 = 0,75 : il manque 25 %.'],
        ['Pour trouver le coefficient global, on ajoute les coefficients.', 'On les multiplie.']
      ],
      r: [
        ['+ 10 % puis + 10 %', '× 1,21'],
        ['− 10 % puis − 10 %', '× 0,81'],
        ['+ 10 % puis − 10 %', '× 0,99'],
        ['+ 100 % puis − 50 %', '× 1']
      ],
      o: ['Écrire le coefficient de chaque évolution', 'Multiplier les coefficients', 'Enlever 1 au résultat', 'Multiplier par 100']
    },
    proba_union: {
      p: () => {
        const i: any = R(1, 2) / 10,
          a: any = rnd(i + R(1, 3) / 10, 1),
          b: any = rnd(i + R(1, 3) / 10, 1),
          t: any = rnd(a + b - i, 1);
        return [
          `On donne P(A) = ${nf(a)}, P(B) = ${nf(b)} et P(A ∩ B) = ${nf(i)}. Calculer P(A ∪ B).`,
          [
            s('A ∪ B veut dire §', 'Que signifie le symbole ∪ ?', ['A ou B', 'A et B'], "∪ est le symbole de l'union."),
            s(`[[${nf(a)}]] + [[${nf(b)}]] = §`, 'Combien vaut P(A) + P(B) ?', rnd(a + b, 1), 'On ajoute les deux probabilités.'),
            s(`La partie commune [[A ∩ B]] est comptée deux fois : ${nf(a + b)} − § `, 'Quel nombre faut-il enlever ?', i, "C'est P(A ∩ B)."),
            s(`P(A ∪ B) = [[${nf(a + b)} − ${nf(i)}]] = §`, 'Quel est le résultat ?', t, 'On termine la soustraction.')
          ]
        ];
      },
      v: [`P(${bar('A')}) = 1 − P(A)`, 'A ∩ B se lit « A et B ».', 'Si P(A) = 0,3, son contraire a pour probabilité 0,7.'],
      f: [
        ['P(A ∪ B) est toujours égal à P(A) + P(B).', 'Il faut enlever P(A ∩ B).'],
        ['A ∪ B se lit « A et B ».', 'Il se lit « A ou B ».'],
        ['P(A ∪ B) peut être plus grand que 1.', 'Une probabilité ne dépasse jamais 1.']
      ],
      r: [
        ['A ∪ B', 'A ou B'],
        ['A ∩ B', 'A et B'],
        [bar('A'), 'contraire de A'],
        ['P(A) = 1', 'événement certain']
      ],
      o: ['Repérer P(A), P(B) et P(A ∩ B)', 'Ajouter P(A) et P(B)', 'Soustraire P(A ∩ B)', 'Vérifier que le résultat est compris entre 0 et 1']
    },
    point_moyen: {
      p: () => {
        const X: any = pick([
            [1, 2, 4, 5],
            [2, 3, 5, 6],
            [1, 3, 4, 8],
            [2, 5, 6, 7]
          ]),
          Y: any = moySerie(4, 5, 30),
          a: any = sum(X),
          b: any = sum(Y);
        return [
          `Calculer les coordonnées du point moyen G.${tab([
            [x, ...X],
            [V('y'), ...Y]
          ])}`,
          [
            s(`[[${X.join(' + ')}]] = §`, 'Quelle est la somme des abscisses ?', a, `On ajoute la ligne des ${x}.`),
            s(`${FR(`[[${a}]]`, 4)} = §`, "Quelle est l'abscisse de G ?", a / 4, 'Il y a 4 points.'),
            s(`[[${Y.join(' + ')}]] = §`, 'Quelle est la somme des ordonnées ?', b, `On ajoute la ligne des ${V('y')}.`),
            s(`${FR(`[[${b}]]`, 4)} = §`, "Quelle est l'ordonnée de G ?", b / 4, 'Il y a 4 points.')
          ]
        ];
      },
      v: [
        "L'abscisse de G est la moyenne des abscisses.",
        'La droite des moindres carrés passe par le point moyen G.',
        "G n'est pas forcément un point du nuage."
      ],
      f: [
        ['G est toujours un point du nuage.', 'Il est calculé avec les moyennes.'],
        ["L'ordonnée de G est la plus grande ordonnée.", "C'est la moyenne des ordonnées."],
        ['Pour 5 points, on divise les sommes par 2.', 'On divise par le nombre de points : 5.']
      ],
      r: [
        ['abscisse de G', `moyenne des ${x}`],
        ['ordonnée de G', `moyenne des ${V('y')}`],
        ['nuage', 'ensemble des points'],
        ['points alignés', 'ajustement par une droite']
      ],
      o: null
    },
    trigo: {
      p: () => {
        const k: any = R(2, 9) * 2,
          sn: any = alea() < 0.5,
          an: any = sn ? 30 : 60;
        return [
          `Le triangle ABC est rectangle en B. L'angle en C mesure ${an}° et AC = ${k} cm. Calculer ${sn ? 'AB' : 'BC'}.${triFig({ a: sn ? '?' : '', b: sn ? '' : '?', c: k + ' cm', angle: an + '°', names: ['A', 'B', 'C'] })}`,
          [
            s('[[AC]] est §', "Comment s'appelle le côté connu ?", ["l'hypoténuse", 'le côté opposé', 'le côté adjacent'], "Il est en face de l'angle droit."),
            s(
              `[[${sn ? 'AB' : 'BC'}]] est §`,
              "Comment s'appelle le côté cherché, par rapport à l'angle en C ?",
              sn ? ['le côté opposé', 'le côté adjacent'] : ['le côté adjacent', 'le côté opposé'],
              sn ? "Il est en face de l'angle en C." : "Il touche l'angle en C."
            ),
            s(
              'On utilise §',
              'Quelle formule relie ces deux côtés ?',
              sn ? ['le sinus', 'le cosinus', 'la tangente'] : ['le cosinus', 'le sinus', 'la tangente'],
              sn ? 'opposé et hypoténuse' : 'adjacent et hypoténuse'
            ),
            s(
              `${sn ? 'sin(30°)' : 'cos(60°)'} = [[0,5]]. ${sn ? 'AB' : 'BC'} = [[${k}]] × 0,5 = § cm`,
              'Quelle est la longueur cherchée ?',
              k / 2,
              `${k} × 0,5`
            )
          ]
        ];
      },
      v: [
        `cos = ${FR('côté adjacent', 'hypoténuse')}`,
        "Le sinus d'un angle aigu est plus petit que 1.",
        'Le cosinus et le sinus se calculent dans un triangle rectangle.'
      ],
      f: [
        [`sin = ${FR('côté adjacent', 'hypoténuse')}`, `C'est le cosinus. sin = ${FR('côté opposé', 'hypoténuse')}`],
        ['Le côté adjacent est le plus long côté.', "Le plus long côté est l'hypoténuse."],
        ['On peut utiliser le cosinus dans tous les triangles avec la formule adjacent sur hypoténuse.', 'Le triangle doit être rectangle.']
      ],
      r: [
        ['cosinus', FR('adjacent', 'hypoténuse')],
        ['sinus', FR('opposé', 'hypoténuse')],
        ['tangente', FR('opposé', 'adjacent')]
      ],
      o: ['Vérifier que le triangle est rectangle', 'Nommer le côté connu et le côté cherché', 'Choisir la formule', 'Remplacer par les valeurs et calculer']
    },
    vecteurs: {
      p: () => {
        const a: any = R(-4, 4),
          b: any = R(-4, 4),
          c: any = R(-4, 5),
          d: any = R(-4, 5);
        return [
          `On donne A(${nf(a)} ; ${nf(b)}) et B(${nf(c)} ; ${nf(d)}). Calculer les coordonnées de ${vec('AB')}.`,
          [
            s(
              `${vec('AB')} : on fait §`,
              'Dans quel ordre soustrait-on ?',
              ['coordonnées de B − coordonnées de A', 'coordonnées de A − coordonnées de B'],
              'arrivée − départ'
            ),
            s(
              `Abscisses : [[${nf(c)}]] − [[${par(a)}]] = §`,
              'Quelle est la première coordonnée ?',
              c - a,
              a < 0 ? `Soustraire ${nf(a)}, c'est ajouter ${-a}.` : 'abscisse de B − abscisse de A'
            ),
            s(
              `Ordonnées : [[${nf(d)}]] − [[${par(b)}]] = §`,
              'Quelle est la seconde coordonnée ?',
              d - b,
              b < 0 ? `Soustraire ${nf(b)}, c'est ajouter ${-b}.` : 'ordonnée de B − ordonnée de A'
            )
          ]
        ];
      },
      v: [
        `Les vecteurs ${vec('AB')} et ${vec('BA')} sont opposés.`,
        'Deux vecteurs égaux ont les mêmes coordonnées.',
        'Un vecteur a une direction, un sens et une longueur.'
      ],
      f: [
        [`Pour ${vec('AB')}, on calcule coordonnées de A − coordonnées de B.`, "C'est le contraire : B − A."],
        [`Si A(1 ; 2) et B(4 ; 2), alors ${vec('AB')} (0 ; 3).`, `${vec('AB')} (3 ; 0)`],
        ['Deux vecteurs de même longueur sont toujours égaux.', 'Ils doivent aussi avoir la même direction et le même sens.']
      ],
      r: [
        ['(3 ; 0)', '3 vers la droite'],
        ['(0 ; 3)', '3 vers le haut'],
        ['(−3 ; 0)', '3 vers la gauche'],
        ['(0 ; −3)', '3 vers le bas']
      ],
      o: null
    },
    geo_reco: {
      p: () => {
        const g: any = alea() < 0.5,
          a: any = R(2, 6),
          q: any = R(2, 3),
          r: any = R(2, 9),
          t: any = g ? [a, a * q, a * q * q] : [a, a + r, a + 2 * r];
        const a1: any = t[1] - t[0],
          a2: any = t[2] - t[1];
        return [
          `Donner la nature de la suite ${t.join(' ; ')} ; …`,
          [
            s(`[[${t[1]}]] − [[${t[0]}]] = §`, 'Quel est le premier écart ?', a1, 'On soustrait deux termes voisins.'),
            s(`[[${t[2]}]] − [[${t[1]}]] = §`, 'Quel est le deuxième écart ?', a2, 'On soustrait deux termes voisins.'),
            s(
              `${a1} et ${a2} : les écarts sont §`,
              'Les écarts sont-ils égaux ?',
              a1 === a2 ? ['égaux', 'différents'] : ['différents', 'égaux'],
              'Égaux : la suite semble arithmétique.'
            ),
            ...(g
              ? [
                  s(
                    `${FR(t[1], t[0])} = ${q} et ${FR(`[[${t[2]}]]`, `[[${t[1]}]]`)} = §`,
                    'Quel est le deuxième quotient ?',
                    q,
                    'On divise deux termes voisins.'
                  )
                ]
              : []),
            s(
              'Ces termes suivent une progression §',
              'Quelle est la nature de la suite ?',
              g ? ['géométrique', 'arithmétique'] : ['arithmétique', 'géométrique'],
              g ? 'Les quotients sont égaux.' : 'Les écarts sont égaux.'
            )
          ]
        ];
      },
      v: [
        '2 ; 6 ; 18 ; 54 est géométrique de raison 3.',
        '5 ; 8 ; 11 ; 14 est arithmétique de raison 3.',
        'Une hausse de 2 % par an donne une suite géométrique.'
      ],
      f: [
        ['3 ; 6 ; 9 ; 12 est géométrique.', 'On ajoute 3 : elle est arithmétique.'],
        ['1 ; 4 ; 9 ; 16 est géométrique.', `${FR(4, 1)} = 4 et ${FR(9, 4)} = 2,25 : les quotients sont différents.`],
        ['Ajouter 50 € chaque mois donne une suite géométrique.', 'Elle est arithmétique.']
      ],
      r: [
        ['+ 5 à chaque étape', 'arithmétique de raison 5'],
        ['× 5 à chaque étape', 'géométrique de raison 5'],
        ['+ 5 % à chaque étape', 'géométrique de raison 1,05'],
        ['− 5 % à chaque étape', 'géométrique de raison 0,95']
      ],
      o: null
    },
    geo_suiv: {
      p: () => {
        const a: any = R(2, 8),
          q: any = R(2, 5);
        return [
          `Une suite géométrique commence par ${a} ; ${a * q} ; ${a * q * q}. Calculer le terme suivant.`,
          [
            s(`${FR(`[[${a * q}]]`, `[[${a}]]`)} = §`, 'Quelle est la raison ?', q, '2e terme divisé par 1er terme'),
            s(`${FR(`[[${a * q * q}]]`, `[[${a * q}]]`)} = §`, 'Que donne le quotient suivant ?', q, 'On doit retrouver la même raison.'),
            s(`${a * q * q} × [[${q}]] = §`, 'Quel est le 4e terme ?', a * q ** 3, 'On multiplie encore par la raison.')
          ]
        ];
      },
      v: ['La suite 3 ; 6 ; 12 a pour raison 2.', 'La raison peut être un nombre décimal.', 'Avec une raison de 0,5, les termes positifs diminuent.'],
      f: [
        ['La raison de 4 ; 12 ; 36 est 8.', `${FR(12, 4)} = 3`],
        [`La raison est ${FR(u1, U_(2))}.`, `C'est ${FR(U_(2), u1)}.`],
        ['Le terme qui suit 2 ; 6 ; 18 est 30.', '18 × 3 = 54']
      ],
      r: [
        ['1 ; 2 ; 4 ; 8', 'raison 2'],
        ['8 ; 4 ; 2 ; 1', 'raison 0,5'],
        ['1 ; 10 ; 100', 'raison 10'],
        ['2 ; 6 ; 18', 'raison 3']
      ],
      o: ['Diviser un terme par le précédent', 'Vérifier avec les termes suivants', 'Multiplier le dernier terme par la raison']
    },
    geo_terme: {
      p: () => {
        const a: any = R(2, 9),
          q: any = R(2, 3),
          k: any = R(4, 6);
        return [
          `Une suite géométrique a pour premier terme ${u1} = ${a} et pour raison ${V('q')} = ${q}. Calculer ${U_(k)}.`,
          [
            s(`[[${k}]] − 1 = §`, 'Combien de fois multiplie-t-on par la raison ?', k - 1, 'Un de moins que le rang'),
            s(
              `${U_(k)} = §`,
              'Quel calcul faut-il faire ?',
              [`${a} × ${sup(q, k - 1)}`, `(${a} × ${q})<sup>${k - 1}</sup>`, `${a} + ${k - 1} × ${q}`],
              'premier terme × raison puissance (rang − 1)'
            ),
            s(`[[${sup(q, k - 1)}]] = §`, 'Combien vaut la puissance ?', q ** (k - 1), 'Elle se calcule avant la multiplication.'),
            s(`${a} × [[${q ** (k - 1)}]] = §`, `Combien vaut ${U_(k)} ?`, a * q ** (k - 1), 'On multiplie par le premier terme.')
          ]
        ];
      },
      v: [
        `${un} = ${u1} × ${V('q')}<sup>${n} − 1</sup>`,
        `Pour ${u1} = 3 et ${V('q')} = 2, le 4e terme est 24.`,
        `Entre ${u1} et ${U_(5)}, on multiplie 4 fois par la raison.`
      ],
      f: [
        [`Pour ${u1} = 3 et ${V('q')} = 2, le 4e terme est 48.`, '3 × 2<sup>3</sup> = 24'],
        [`${un} = ${u1} + ${V('q')}<sup>${n} − 1</sup>`, "On multiplie, on n'ajoute pas."],
        [`Pour ${u1} = 2 et ${V('q')} = 3, le 3e terme est 36.`, '2 × 3<sup>2</sup> = 2 × 9 = 18']
      ],
      r: [
        [`${u1} = 2 ; ${V('q')} = 3`, `2 × 3<sup>${n} − 1</sup>`],
        [`${u1} = 3 ; ${V('q')} = 2`, `3 × 2<sup>${n} − 1</sup>`],
        [`${u1} = 3 ; ${V('r')} = 2`, `3 + (${n} − 1) × 2`],
        [`${u1} = 2 ; ${V('r')} = 3`, `2 + (${n} − 1) × 3`]
      ],
      o: [
        'Repérer le premier terme, la raison et le rang',
        "Enlever 1 au rang pour trouver l'exposant",
        'Calculer la puissance',
        'Multiplier par le premier terme'
      ]
    },
    expo: {
      p: () => {
        const [q, up]: any = pick([
            [1.08, 1],
            [1.5, 1],
            [3, 1],
            [0.9, 0],
            [0.4, 0],
            [0.75, 0]
          ]),
          t: any = rnd((q - 1) * 100, 2);
        return [
          `Étudier la fonction ${fx} = ${nf(q)}<sup>${x}</sup>.`,
          [
            s(`[[${nf(q)}]]<sup>${x}</sup> : la base est §`, 'Quelle est la base ?', q, `C'est le nombre qui porte l'exposant ${x}.`),
            s(
              `[[${nf(q)}]] est §`,
              'Où se place la base par rapport à 1 ?',
              up ? ['supérieur à 1', 'compris entre 0 et 1'] : ['compris entre 0 et 1', 'supérieur à 1'],
              'On compare la base à 1.'
            ),
            s(
              `La fonction est §`,
              'Quel est le sens de variation ?',
              up ? ['croissante', 'décroissante'] : ['décroissante', 'croissante'],
              'Base supérieure à 1 : elle monte.'
            ),
            s(`${f}(0) = ${nf(q)}<sup>0</sup> = §`, "Quelle est l'image de 0 ?", 1, 'Un nombre non nul puissance 0 donne 1.')
          ]
        ];
      },
      v: [
        `${fx} = 1,2<sup>${x}</sup> est croissante.`,
        `${fx} = 0,8<sup>${x}</sup> est décroissante.`,
        `${V('q')}<sup>0</sup> est égal à 1 pour ${V('q')} positif.`
      ],
      f: [
        [`${fx} = 0,99<sup>${x}</sup> est croissante.`, '0,99 est plus petit que 1 : elle est décroissante.'],
        ['2<sup>3</sup> est égal à 6.', '2 × 2 × 2 = 8'],
        [`${fx} = 3<sup>${x}</sup> peut donner un résultat négatif.`, 'Les images sont toujours positives.']
      ],
      r: [
        [`2<sup>${x}</sup> pour ${x} = 0`, '1'],
        [`2<sup>${x}</sup> pour ${x} = 1`, '2'],
        [`2<sup>${x}</sup> pour ${x} = 4`, '16'],
        [`2<sup>${x}</sup> pour ${x} = 5`, '32']
      ],
      o: null
    },
    logdec: {
      p: () => {
        const q: any = pick([2, 3, 5]),
          a: any = pick([20, 50, 100, 200]),
          r: any = Math.log10(a) / Math.log10(q),
          la: any = rnd(Math.log10(a), 3),
          lq: any = rnd(Math.log10(q), 3);
        return [
          `Résoudre ${q}<sup>${x}</sup> = ${a}.`,
          [
            s(
              `log(${q}<sup>[[${x}]]</sup>) = log(${a})`,
              "Que devient l'exposant avec le logarithme ?",
              ['il passe devant', 'il disparaît'],
              `log(${V('q')}<sup>${x}</sup>) = ${x} × log(${V('q')})`
            ),
            s(
              `[[${x}]] × log(${q}) = log(${a}). On divise par §`,
              `Par quoi faut-il diviser pour isoler ${x} ?`,
              [`log(${q})`, String(q)],
              `${x} est multiplié par ce nombre.`
            ),
            s(
              `${x} = §`,
              'Quelle est la solution exacte ?',
              [FR(`log(${a})`, `log(${q})`), FR(`log(${q})`, `log(${a})`), `log(${a}) − log(${q})`],
              'Le logarithme du résultat est en haut.'
            ),
            s(
              `${x} ≈ §`,
              'Quelle est la valeur approchée de la solution ?',
              [nf(r, 2), nf(1 / r, 2), nf(la - lq, 2)].filter((z?: any, i?: any, l?: any) => l.indexOf(z) === i),
              `${q}<sup>${Math.floor(r)}</sup> = ${nf(q ** Math.floor(r))} et ${q}<sup>${Math.floor(r) + 1}</sup> = ${nf(q ** (Math.floor(r) + 1))}`
            )
          ]
        ];
      },
      v: ['log(10) est égal à 1.', 'log(1) est égal à 0.', 'log(10<sup>5</sup>) est égal à 5.'],
      f: [
        ['log(1 000) est égal à 1 000.', 'log(10<sup>3</sup>) = 3'],
        ['log(0) est égal à 0.', "Le logarithme de 0 n'existe pas."],
        ['log(2 × 5) est égal à log(2) × log(5).', "Le logarithme d'un produit est une somme : log(2) + log(5) = 1"]
      ],
      r: [
        ['log(10)', '1'],
        ['log(100)', '2'],
        ['log(1)', '0'],
        ['log(0,1)', '−1'],
        ['log(1 000)', '3']
      ],
      o: ['Écrire le logarithme des deux membres', "Faire passer l'exposant devant", 'Diviser par le logarithme de la base', 'Calculer la valeur approchée']
    },
    derivee3: {
      p: () => {
        const a: any = nz(-3, 4),
          b: any = nz(-5, 5),
          c: any = nz(-9, 9);
        return [
          `Calculer la dérivée de ${fx} = ${poly([a, b, c, 5])}.`,
          [
            s(`Terme en ${x}<sup>3</sup> : [[${nf(a)}]] × 3${x}<sup>2</sup> = §${x}<sup>2</sup>`, 'Quel nombre obtient-on ?', 3 * a, `${nf(a)} × 3`),
            s(`Terme en ${x}<sup>2</sup> : [[${nf(b)}]] × 2${x} = §${x}`, 'Quel nombre obtient-on ?', 2 * b, `${nf(b)} × 2`),
            s(`Terme en ${x} : [[${mono(c, 1, true)}]] donne §`, 'Quelle est la dérivée de ce terme ?', c, `La dérivée de ${V('a')}${x} est ${V('a')}.`),
            s('Constante : [[5]] donne §', 'Quelle est la dérivée de la constante ?', 0, 'Un nombre seul ne varie pas.'),
            s(
              `${fd} = §`,
              'Quelle est la dérivée complète ?',
              [poly([3 * a, 2 * b, c]), poly([a, b, c]), poly([3 * a, 2 * b, c, 5])],
              'On ajoute les dérivées des termes.'
            )
          ]
        ];
      },
      v: [
        `La dérivée de ${x}<sup>3</sup> est 3${x}<sup>2</sup>.`,
        `La dérivée de 2${x}<sup>3</sup> est 6${x}<sup>2</sup>.`,
        `La dérivée d'une somme est la somme des dérivées.`
      ],
      f: [
        [`La dérivée de ${x}<sup>3</sup> est 3${x}.`, `C'est 3${x}<sup>2</sup>.`],
        [`La dérivée de 4${x}<sup>3</sup> est 4${x}<sup>2</sup>.`, `4 × 3${x}<sup>2</sup> = 12${x}<sup>2</sup>`],
        [`La dérivée de ${x}<sup>3</sup> + 7 est 3${x}<sup>2</sup> + 7.`, 'La dérivée de 7 est 0.']
      ],
      r: [
        [`${x}<sup>3</sup>`, `3${x}<sup>2</sup>`],
        [`${x}<sup>2</sup>`, `2${x}`],
        [`2${x}<sup>3</sup>`, `6${x}<sup>2</sup>`],
        [`3${x}`, '3'],
        ['3', '0']
      ],
      o: ['Repérer chaque terme de la fonction', 'Dériver les termes un par un', 'Ajouter les dérivées obtenues']
    },
    arbre: {
      p: () => {
        const a: any = pick([0.2, 0.3, 0.4, 0.6]),
          b: any = pick([0.1, 0.2, 0.5]),
          c: any = pick([0.4, 0.3, 0.6]),
          t1: any = rnd(a * b, 4),
          t2: any = rnd((1 - a) * c, 4),
          A: any = bar('A');
        return [
          `On donne P(A) = ${nf(a)}, P<sub>A</sub>(B) = ${nf(b)} et P<sub>${A}</sub>(B) = ${nf(c)}. Calculer P(B).`,
          [
            s(`P(${A}) = [[1 − ${nf(a)}]] = §`, 'Quelle est la probabilité du contraire de A ?', rnd(1 - a, 2), 'Deux branches du même nœud ont pour somme 1.'),
            s(`Chemin A puis B : [[${nf(a)}]] × [[${nf(b)}]] = §`, 'Quelle est la probabilité de ce chemin ?', t1, 'On multiplie le long du chemin.'),
            s(
              `Chemin ${A} puis B : [[${nf(1 - a)}]] × [[${nf(c)}]] = §`,
              "Quelle est la probabilité de l'autre chemin ?",
              t2,
              'On multiplie le long du chemin.'
            ),
            s(`P(B) = [[${nf(t1)}]] + [[${nf(t2)}]] = §`, 'Quelle est la probabilité de B ?', rnd(t1 + t2, 4), 'On ajoute les chemins qui mènent à B.')
          ]
        ];
      },
      v: [
        "Le long d'un chemin, on multiplie les probabilités.",
        'Pour plusieurs chemins, on ajoute leurs probabilités.',
        "Les branches issues d'un même nœud ont pour somme 1."
      ],
      f: [
        ["Le long d'un chemin, on ajoute les probabilités.", 'On les multiplie.'],
        [`Si P(A) = 0,3, alors P(${bar('A')}) = 0,3.`, '1 − 0,3 = 0,7'],
        ['P(A ∩ B) est plus grand que P(A).', "C'est une partie de A : il ne peut pas être plus grand."]
      ],
      r: [
        ['nœud', 'point de départ des branches'],
        ['chemin', 'produit des probabilités'],
        ['plusieurs chemins', 'somme des probabilités'],
        ['P<sub>A</sub>(B)', 'probabilité de B sachant A']
      ],
      o: ["Construire l'arbre", 'Compléter les branches', 'Multiplier le long des chemins', 'Ajouter les chemins qui conviennent']
    },
    interets: {
      p: () => {
        const c: any = R(1, 9) * 1000,
          t: any = pick([2, 3, 4, 5, 10]),
          k: any = 1 + t / 100;
        return [
          `${nf(c)} € sont placés à ${t} % d'intérêts composés par an. Calculer le capital après 2 ans.`,
          [
            s(`[[1 + ${nf(t / 100)}]] = §`, 'Quel est le coefficient multiplicateur ?', rnd(k, 2), `C'est une hausse de ${t} %.`),
            s(`Après 1 an : ${nf(c)} × [[${nf(k)}]] = § €`, 'Quel est le capital après un an ?', rnd(c * k, 2), 'On multiplie le capital par le coefficient.'),
            s(
              `Après 2 ans : [[${nf(c * k)}]] × ${nf(k)} = § €`,
              'Quel est le capital après deux ans ?',
              rnd(c * k * k, 2),
              'On multiplie encore par le même coefficient.'
            ),
            s(`On peut écrire directement ${nf(c)} × ${nf(k)}<sup>§</sup>`, "Quel est l'exposant ?", 2, "Le nombre d'années")
          ]
        ];
      },
      v: [
        'Avec des intérêts simples, on ajoute la même somme chaque année.',
        'À 3 % par an composés, on multiplie chaque année par 1,03.',
        'Les intérêts composés forment une suite géométrique.'
      ],
      f: [
        ['À 5 % composés pendant 2 ans, on gagne 10 % du capital.', '1,05 × 1,05 = 1,1025, soit 10,25 %'],
        ['Avec des intérêts simples, le capital est multiplié chaque année par le même nombre.', "C'est le cas des intérêts composés."],
        ['À 4 % par an, on multiplie le capital par 1,4.', 'On multiplie par 1,04.']
      ],
      r: [
        ['intérêts simples', 'suite arithmétique'],
        ['intérêts composés', 'suite géométrique'],
        ['2 % par an', '× 1,02'],
        ['20 % par an', '× 1,2']
      ],
      o: ['Écrire le coefficient multiplicateur', "L'élever à la puissance du nombre d'années", 'Multiplier par le capital de départ']
    },
    ajustement: {
      p: () => {
        const a: any = R(2, 9),
          b: any = R(2, 9) * 5,
          X: any = R(6, 20),
          X2: any = R(21, 40),
          Y: any = a * X2 + b;
        return [
          `La droite d'ajustement a pour équation ${V('y')} = ${a}${x} + ${b}. Estimer ${V('y')} pour ${x} = ${X}, puis ${x} pour ${V('y')} = ${Y}.`,
          [
            s(`${V('y')} = ${a} × [[${X}]] + ${b} = §`, `Que vaut ${V('y')} pour ${x} = ${X} ?`, a * X + b, `On remplace ${x} par ${X}.`),
            s(
              `[[${Y}]] = ${a}${x} + ${b} : c'est maintenant §`,
              `Que faut-il faire pour trouver ${x} ?`,
              ['une équation à résoudre', 'une image à calculer'],
              `On connaît ${V('y')} et on cherche ${x}.`
            ),
            s(`${a}${x} = [[${Y} − ${b}]] = §`, 'Que vaut le membre de droite ?', Y - b, `On soustrait ${b}.`),
            s(`${x} = ${FR(`[[${Y - b}]]`, `[[${a}]]`)} = §`, `Que vaut ${x} ?`, X2, `On divise par ${a}.`)
          ]
        ];
      },
      v: [
        `Pour ${V('y')} = 2${x} + 5 et ${x} = 10, on trouve ${V('y')} = 25.`,
        "La droite d'ajustement passe au plus près des points.",
        "Une estimation n'est pas une valeur certaine."
      ],
      f: [
        ["Tous les points du nuage sont sur la droite d'ajustement.", 'Ils en sont seulement proches.'],
        [`Pour ${V('y')} = 3${x} + 1 et ${V('y')} = 10, on trouve ${x} = 31.`, `3${x} = 9, donc ${x} = 3`],
        ["L'ajustement par une droite convient à tous les nuages.", 'Il faut que les points soient presque alignés.']
      ],
      r: [
        [`estimer ${V('y')}`, `remplacer ${x} dans l'équation`],
        [`estimer ${x}`, 'résoudre une équation'],
        ['points presque alignés', 'ajustement par une droite'],
        ['point G', 'point moyen du nuage']
      ],
      o: null
    }
  });
})();
