/* Contenu migré depuis Maths en série (src/pas3.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { V, pick, FR, nf, rnd, R, triFig } from './content';
import { NO } from './pas1';
import { droite, repere, codeFig, croixFig, triAng, solFig, transFig, thalesFig, camembert, tab } from './figures';
import { nz } from './brevet';
/* Suite : automatismes du brevet */
(() => {
  const s: any = (l?: any, q?: any, a?: any, h?: any) => ({ l, q, a, h }),
    x: any = V('x'),
    n: any = V('n'),
    f: any = V('f');
  const PAIR: any = {
    b_calcdec: 'decimaux',
    b_fraccomp: 'frac_simpl',
    b_fraccalc: 'frac_add',
    b_fracde: 'frac_quant',
    b_simpl: 'reduire',
    b_valeur: 'substitution',
    b_devfact: 'developper',
    b_equa: 'equations',
    b_pyth: 'pythagore',
    b_conv: 'conversions',
    b_aires: 'aires',
    b_volumes: 'volumes',
    b_proba: 'probas',
    b_freq: 'frequence',
    b_moy: 'moyenne',
    b_med: 'mediane',
    b_prop: 'propor',
    b_evol: 'pourcent'
  };
  for (const k in PAIR) NO[k] = NO[PAIR[k]];
  Object.assign(NO, {
    b_fracdec: {
      p: () => {
        const [a, b]: any = pick([
          [3, 2],
          [5, 2],
          [7, 2],
          [5, 4],
          [7, 4],
          [9, 4],
          [7, 10],
          [13, 10],
          [2, 5],
          [4, 5],
          [6, 5]
        ]);
        return [
          `Écrire ${FR(a, b)} sous forme décimale.`,
          [
            s(
              `${FR(a, `[[${b}]]`)} : on commence par ${FR(1, b)} = §`,
              `Quelle est l'écriture décimale de ${FR(1, b)} ?`,
              1 / b,
              "C'est une valeur à connaître par cœur."
            ),
            s(`${FR(`[[${a}]]`, b)}, c'est § fois ${FR(1, b)}`, 'Combien de fois prend-on cette fraction ?', a, 'On lit le numérateur.'),
            s(`${a} × [[${nf(1 / b)}]] = §`, 'Quel est le résultat ?', rnd(a / b, 3), `${a} × ${nf(1 / b)}`)
          ]
        ];
      },
      v: [`${FR(1, 4)} est égal à 0,25.`, `${FR(3, 10)} est égal à 0,3.`, `${FR(5, 2)} est égal à 2,5.`],
      f: [
        [`${FR(1, 4)} est égal à 1,4.`, `${FR(1, 4)} = 0,25`],
        [`${FR(1, 5)} est égal à 0,5.`, `${FR(1, 5)} = 0,2`],
        [`${FR(7, 100)} est égal à 0,7.`, `${FR(7, 100)} = 0,07`]
      ],
      r: [
        [FR(1, 2), '0,5'],
        [FR(1, 4), '0,25'],
        [FR(3, 4), '0,75'],
        [FR(1, 5), '0,2'],
        [FR(1, 10), '0,1']
      ]
    },
    b_ecritures: {
      p: () => {
        const [a, b, k]: any = pick([
          [3, 5, 20],
          [1, 4, 25],
          [3, 4, 25],
          [7, 10, 10],
          [9, 20, 5],
          [6, 5, 20],
          [3, 2, 50]
        ]);
        return [
          `Écrire ${FR(a, b)} sous forme de pourcentage.`,
          [
            s(`[[${b}]] × § = 100`, `Par combien multiplie-t-on ${b} pour obtenir 100 ?`, k, 'On veut le dénominateur 100.'),
            s(`[[${a}]] × ${k} = §`, 'Quel est le nouveau numérateur ?', a * k, 'On multiplie le haut par le même nombre.'),
            s(`${FR(`[[${a * k}]]`, 100)} = § %`, 'Quel est le pourcentage ?', a * k, 'On lit le numérateur.')
          ]
        ];
      },
      v: ['0,5 est égal à 50 %.', `${FR(3, 4)} est égal à 75 %.`, '1,2 est égal à 120 %.'],
      f: [
        ['0,3 est égal à 3 %.', '0,3 = 0,30 = 30 %'],
        ['7 % est égal à 0,7.', '7 % = 0,07'],
        [`${FR(1, 3)} est égal à 13 %.`, `${FR(1, 3)} est environ égal à 33 %.`]
      ],
      r: [
        ['0,25', '25 %'],
        ['0,025', '2,5 %'],
        ['2,5', '250 %'],
        ['0,1', '10 %'],
        ['1', '100 %']
      ]
    },
    b_compdec: {
      p: () => {
        const e: any = R(1, 12),
          a: any = R(3, 9),
          b: any = R(11, 99);
        const p: any = a * 10,
          g: any = p > b;
        if (p === b) return NO.b_compdec.p();
        return [
          `Comparer −${e},${a} et −${e},${b}.`,
          [
            s(
              `Sans les signes : ${e},[[${a}0]] et ${e},[[${b}]]. Le plus grand est §`,
              'Quel nombre est le plus grand ?',
              g ? [`${e},${a}`, `${e},${b}`] : [`${e},${b}`, `${e},${a}`],
              'On compare les centièmes.'
            ),
            s(
              `Avec le signe [[−]], l'ordre §`,
              "Que devient l'ordre pour les nombres négatifs ?",
              ['est inversé', 'ne change pas'],
              'Le plus loin de zéro est le plus petit.'
            ),
            s(
              `−${e},${a} § −${e},${b}`,
              'Quel signe complète la comparaison ?',
              g ? ['&lt;', '&gt;'] : ['&gt;', '&lt;'],
              'Le plus petit est le plus à gauche sur une droite graduée.'
            )
          ]
        ];
      },
      v: ['2,5 est plus grand que 2,45.', '−3 est plus petit que −2,9.', '1,20 est égal à 1,2.'],
      f: [
        ['3,12 est plus grand que 3,2.', '3,20 est plus grand que 3,12.'],
        ['−5 est plus grand que −4.', '−5 est plus loin de zéro : il est plus petit.'],
        ['0,08 est égal à 0,8.', '8 centièmes et 8 dixièmes sont différents.']
      ],
      r: null,
      o: null
    },
    b_scien: {
      p: () => {
        const m: any = R(11, 98) / 10,
          e: any = pick([3, 4, 5, 6]),
          N_: any = rnd(m * 10 ** e);
        return Number.isInteger(m)
          ? NO.b_scien.p()
          : [
              `Écrire ${nf(N_)} en notation scientifique.`,
              [
                s(
                  `[[${String(N_)[0]}]]${nf(N_).slice(1)} : le premier facteur est §`,
                  'Où place-t-on la virgule ?',
                  [nf(m), nf(m * 10), nf(m / 10)],
                  'Un seul chiffre non nul avant la virgule'
                ),
                s(
                  `De ${nf(m)} à ${nf(N_)}, la virgule avance de § rangs`,
                  'De combien de rangs la virgule se déplace-t-elle ?',
                  e,
                  'On compte les chiffres placés après le premier.'
                ),
                s(`${nf(N_)} = [[${nf(m)}]] × 10<sup>§</sup>`, "Quel est l'exposant ?", e, "Le nombre est grand : l'exposant est positif.")
              ]
            ];
      },
      v: ['3,2 × 10<sup>4</sup> est égal à 32 000.', '5 × 10<sup>−3</sup> est égal à 0,005.', '7,1 × 10<sup>2</sup> est une notation scientifique.'],
      f: [
        ['45 × 10<sup>3</sup> est une notation scientifique.', '45 est plus grand que 10 : on écrit 4,5 × 10<sup>4</sup>.'],
        ['Un exposant négatif donne un nombre négatif.', '10<sup>−2</sup> = 0,01'],
        ['0,6 × 10<sup>5</sup> est une notation scientifique.', '0,6 est plus petit que 1 : on écrit 6 × 10<sup>4</sup>.']
      ],
      r: [
        ['4 × 10<sup>3</sup>', '4 000'],
        ['4 × 10<sup>−3</sup>', '0,004'],
        ['4 × 10<sup>−1</sup>', '0,4'],
        ['4 × 10<sup>5</sup>', '400 000']
      ],
      o: [
        'Placer la virgule après le premier chiffre non nul',
        'Compter les rangs entre les deux positions de la virgule',
        "Choisir le signe de l'exposant",
        'Écrire le produit'
      ]
    },
    b_carres: {
      p: () => {
        const a: any = R(11, 19),
          u: any = a - 10;
        return [
          `Calculer ${a}<sup>2</sup>.`,
          [
            s(`${a}<sup>2</sup> = [[${a}]] × §`, 'Par quel nombre multiplie-t-on ?', a, 'Par lui-même'),
            s(`${a} × [[10]] = §`, 'Combien vaut ce premier produit ?', a * 10, 'On multiplie par 10.'),
            s(`${a} × [[${u}]] = §`, 'Combien vaut ce second produit ?', a * u, `${a} = 10 + ${u}`),
            s(`[[${a * 10}]] + [[${a * u}]] = §`, 'Quel est le résultat ?', a * a, 'On ajoute les deux produits.')
          ]
        ];
      },
      v: ['9<sup>2</sup> est égal à 81.', '12<sup>2</sup> est égal à 144.', '49 est le carré de 7.'],
      f: [
        ['8<sup>2</sup> est égal à 16.', '8 × 8 = 64'],
        ["50 est le carré d'un nombre entier.", '7<sup>2</sup> = 49 et 8<sup>2</sup> = 64'],
        ['Le carré de 0,5 est 1.', '0,5 × 0,5 = 0,25']
      ],
      r: [
        ['6<sup>2</sup>', '36'],
        ['7<sup>2</sup>', '49'],
        ['9<sup>2</sup>', '81'],
        ['11<sup>2</sup>', '121'],
        ['12<sup>2</sup>', '144']
      ]
    },
    b_divis: {
      p: () => {
        let a: any;
        do a = R(100, 999);
        while (a % 10 && a % 2);
        const S_: any = String(a)
            .split('')
            .reduce((c?: any, d?: any) => c + +d, 0),
          u: any = a % 10,
          d2: any = u % 2 === 0,
          d3: any = S_ % 3 === 0,
          on: any = (v?: any) => (v ? ['oui', 'non'] : ['non', 'oui']);
        return [
          `Le nombre ${a} est-il divisible par 2, par 3 et par 5 ?`,
          [
            s(
              `${String(a).slice(0, 2)}[[${u}]] : divisible par 2 ? §`,
              `Le nombre ${a} est-il divisible par 2 ?`,
              on(d2),
              'Le dernier chiffre doit être 0, 2, 4, 6 ou 8.'
            ),
            s(
              `${String(a).slice(0, 2)}[[${u}]] : divisible par 5 ? §`,
              `Le nombre ${a} est-il divisible par 5 ?`,
              on(u % 5 === 0),
              'Le dernier chiffre doit être 0 ou 5.'
            ),
            s(`[[${String(a).split('').join(' + ')}]] = §`, 'Quelle est la somme des chiffres ?', S_, 'On ajoute les trois chiffres.'),
            s(`[[${S_}]] : divisible par 3 ? §`, `Le nombre ${a} est-il divisible par 3 ?`, on(d3), 'On regarde si la somme est dans la table de 3.')
          ]
        ];
      },
      v: ['135 est divisible par 5.', '414 est divisible par 9.', 'Tout nombre divisible par 9 est divisible par 3.'],
      f: [
        ['124 est divisible par 3.', "1 + 2 + 4 = 7, qui n'est pas dans la table de 3."],
        ['Tout nombre qui se termine par 3 est divisible par 3.', "13 ne l'est pas."],
        ['Tout nombre divisible par 3 est divisible par 9.', '12 est divisible par 3, mais pas par 9.']
      ],
      r: [
        ['divisible par 2', 'se termine par 0, 2, 4, 6 ou 8'],
        ['divisible par 5', 'se termine par 0 ou 5'],
        ['divisible par 10', 'se termine par 0'],
        ['divisible par 9', 'somme des chiffres divisible par 9']
      ],
      o: null
    },
    b_droite: {
      p: () => {
        const a: any = R(-3, 6),
          k: any = pick([4, 5, 10]),
          i: any = R(1, k - 1),
          st: any = 1 / k,
          g: any = droite({ a, n: k, step: st, lab: [0, k], pts: [[i, 'M']] });
        return [
          `Lire l'abscisse du point M.${g.html}`,
          [
            s(`De [[${nf(a)}]] à [[${nf(a + 1)}]] : § intervalles`, "Combien d'intervalles compte-t-on ?", k, 'On compte les espaces.'),
            s(`Un intervalle : ${FR(1, `[[${k}]]`)} = §`, 'Combien vaut un intervalle ?', st, `1 divisé par ${k}`),
            s(`De ${nf(a)} à M : § intervalles`, "Combien d'intervalles y a-t-il ?", i, 'On compte à partir de la gauche.'),
            s(`${nf(a)} + [[${i}]] × ${nf(st)} = §`, "Quelle est l'abscisse de M ?", rnd(a + i * st, 3), 'On avance à partir du nombre de gauche.')
          ]
        ];
      },
      v: [
        'Avec 10 intervalles entre 0 et 1, une graduation vaut 0,1.',
        'Avec 4 intervalles entre 0 et 1, une graduation vaut 0,25.',
        'Un point à gauche de 0 a une abscisse négative.'
      ],
      f: [
        ['Avec 5 intervalles entre 0 et 1, une graduation vaut 0,5.', `${FR(1, 5)} = 0,2`],
        ['Sur une droite graduée, −3 est à droite de −1.', '−3 est à gauche, plus loin de zéro.'],
        ["On compte les traits pour trouver la valeur d'une graduation.", 'On compte les intervalles.']
      ],
      r: null,
      o: ['Repérer deux nombres connus', 'Compter les intervalles entre eux', "Calculer la valeur d'un intervalle", "Compter les intervalles jusqu'au point"]
    },
    b_vocab: {
      p: () => {
        const k: any = R(2, 9),
          m: any = pick([
            ['le double', 2],
            ['le triple', 3]
          ]),
          A: any = alea() < 0.5;
        return [
          `Traduire : « ${m[0]} de la somme de ${n} et de ${k} ».`,
          [
            s(`« la [[somme]] de ${n} et de ${k} » : §`, "Comment s'écrit la somme ?", [`${n} + ${k}`, `${k}${n}`], 'Somme veut dire addition.'),
            s(`« ${m[0]} de… » : on multiplie par §`, 'Par combien multiplie-t-on ?', m[1], m[0] === 'le double' ? '2 fois' : '3 fois'),
            s(
              `On multiplie [[toute la somme]] : §`,
              'Quelle expression convient ?',
              [`${m[1]}(${n} + ${k})`, `${m[1]}${n} + ${k}`],
              'Il faut des parenthèses autour de la somme.'
            )
          ]
        ];
      },
      v: [`Le double de ${n} s'écrit 2${n}.`, 'Le successeur de 9 est 10.', `Le carré de ${n} s'écrit ${n}<sup>2</sup>.`],
      f: [
        [`Le double de ${n} s'écrit ${n}<sup>2</sup>.`, `C'est 2${n}. ${n}<sup>2</sup> est le carré.`],
        ['Le prédécesseur de 20 est 21.', "C'est 19."],
        [`La moitié de ${n} s'écrit ${n} − 2.`, `Elle s'écrit ${FR(n, 2)}.`]
      ],
      r: [
        [`le double de ${n}`, `2${n}`],
        [`le carré de ${n}`, `${n}<sup>2</sup>`],
        [`le successeur de ${n}`, `${n} + 1`],
        [`la moitié de ${n}`, FR(n, 2)],
        [`le triple de ${n}`, `3${n}`]
      ]
    },
    b_prog: {
      p: () => {
        const a: any = R(2, 6),
          b: any = R(2, 12),
          v: any = R(2, 9),
          t: any = a * v + b;
        return [
          `Programme : choisir un nombre, multiplier par ${a}, ajouter ${b}. Le résultat est ${t}. Trouver le nombre de départ.`,
          [
            s('On commence par §', 'Par quelle étape commence-t-on pour remonter ?', ['la dernière étape', 'la première étape'], 'On remonte le programme.'),
            s(
              `Contraire de [[+ ${b}]] : §`,
              'Quelle opération fait-on ?',
              [`soustraire ${b}`, `ajouter ${b}`, `multiplier par ${b}`],
              "L'opération qui annule l'addition"
            ),
            s(`[[${t}]] − ${b} = §`, 'Combien trouve-t-on ?', a * v, `${t} − ${b}`),
            s(`Contraire de × ${a} : ${FR(`[[${a * v}]]`, a)} = §`, 'Quel est le nombre de départ ?', v, `On divise par ${a}.`)
          ]
        ];
      },
      v: ['Le contraire de « ajouter 5 » est « soustraire 5 ».', 'Avec « multiplier par 3, ajouter 1 », le nombre 4 donne 13.', "L'ordre des étapes compte."],
      f: [
        ['Le contraire de « multiplier par 2 » est « soustraire 2 ».', "C'est « diviser par 2 »."],
        ['« Ajouter 1 puis multiplier par 3 » et « multiplier par 3 puis ajouter 1 » donnent le même résultat.', "Avec 2 : 9 dans un cas, 7 dans l'autre."],
        ['Pour remonter un programme, on garde les mêmes opérations.', 'On fait les opérations contraires.']
      ],
      r: [
        ['ajouter 4', 'soustraire 4'],
        ['multiplier par 4', 'diviser par 4'],
        ['soustraire 4', 'ajouter 4'],
        ['diviser par 4', 'multiplier par 4']
      ],
      o: null
    },
    b_instr: {
      p: () => {
        const k: any = pick([3, 5, 6, 8, 9, 10]),
          c: any = R(3, 9) * 10;
        return [
          `Un lutin trace un polygone régulier à ${k} côtés de ${c} pas. Compléter le programme.`,
          [
            s(`répéter [[§]] fois`, 'Combien de fois répète-t-on ?', k, 'Une fois par côté'),
            s('avancer de [[§]] pas', 'De combien avance-t-il à chaque fois ?', c, "La longueur d'un côté"),
            s(`tourner de ${FR(360, `[[${k}]]`)} = § degrés`, 'De quel angle tourne-t-il ?', 360 / k, `360 divisé par ${k}`),
            s(`Longueur totale : ${k} × ${c} = § pas`, 'Quelle longueur parcourt-il ?', k * c, "nombre de côtés × longueur d'un côté")
          ]
        ];
      },
      v: [
        '« Répéter 3 fois : avancer de 10 » fait avancer de 30.',
        'Pour tracer un hexagone régulier, on tourne de 60 degrés.',
        'Une boucle répète des instructions.'
      ],
      f: [
        ['Pour tracer un triangle équilatéral, on tourne de 60 degrés.', `${FR(360, 3)} = 120 degrés`],
        ['« Répéter 4 fois : avancer de 20 » fait avancer de 24.', '4 × 20 = 80'],
        ["Un programme peut s'exécuter dans n'importe quel ordre.", "Les instructions sont suivies dans l'ordre."]
      ],
      r: [
        ['carré', 'tourner de 90°'],
        ['triangle équilatéral', 'tourner de 120°'],
        ['hexagone régulier', 'tourner de 60°'],
        ['octogone régulier', 'tourner de 45°']
      ]
    },
    b_repere: {
      p: () => {
        const a: any = nz(-4, 4),
          b: any = nz(-3, 3),
          g: any = repere({ x0: -5, x1: 5, y0: -4, y1: 4, u: 24, pts: [[a, b, 'M']] });
        return [
          `Lire les coordonnées du point M.${g.html}`,
          [
            s(
              "Sur l'axe horizontal, M est §",
              "De quel côté de l'origine se trouve M ?",
              a > 0 ? ['à droite', 'à gauche'] : ['à gauche', 'à droite'],
              "À gauche, l'abscisse est négative."
            ),
            s('Abscisse de M : §', "Quelle est l'abscisse de M ?", a, "On descend ou on monte jusqu'à l'axe horizontal."),
            s('Ordonnée de M : §', "Quelle est l'ordonnée de M ?", b, "On rejoint l'axe vertical."),
            s(
              'M §',
              'Comment écrit-on les coordonnées ?',
              a === b ? [`(${nf(a)} ; ${nf(b)})`, `(${nf(-a)} ; ${nf(b)})`] : [`(${nf(a)} ; ${nf(b)})`, `(${nf(b)} ; ${nf(a)})`],
              "L'abscisse s'écrit en premier."
            )
          ]
        ];
      },
      v: ["Dans (4 ; −1), l'abscisse est 4.", "L'origine a pour coordonnées (0 ; 0).", "Un point d'ordonnée 0 est sur l'axe des abscisses."],
      f: [
        ['Les points (2 ; 5) et (5 ; 2) sont confondus.', "L'ordre des coordonnées compte."],
        ["Le point (−3 ; 1) est à droite de l'origine.", 'Son abscisse est négative : il est à gauche.'],
        ["L'ordonnée se lit sur l'axe horizontal.", "Elle se lit sur l'axe vertical."]
      ],
      r: [
        ['(3 ; 2)', 'à droite et en haut'],
        ['(−3 ; 2)', 'à gauche et en haut'],
        ['(3 ; −2)', 'à droite et en bas'],
        ['(−3 ; −2)', 'à gauche et en bas']
      ]
    },
    b_codage: {
      p: () => {
        const [k, nom, bad]: any = pick([
            ['carre', 'un carré', ['un rectangle', 'un losange']],
            ['losange', 'un losange', ['un carré', 'un rectangle']],
            ['rectangle_q', 'un rectangle', ['un carré', 'un losange']]
          ]),
          dr: any = k !== 'losange',
          eg: any = k !== 'rectangle_q';
        return [
          `Reconnaître ce quadrilatère à l'aide des codes.${codeFig(k)}`,
          [
            s(
              'Quatre côtés de même longueur ? §',
              'Les quatre côtés portent-ils le même code ?',
              eg ? ['oui', 'non'] : ['non', 'oui'],
              'On cherche les petits traits.'
            ),
            s(
              'Angle droit codé ? §',
              'Y a-t-il un petit carré dans un angle ?',
              dr ? ['oui', 'non'] : ['non', 'oui'],
              'Le petit carré indique un angle droit.'
            ),
            s('Cette figure est §', 'Quelle est la nature du quadrilatère ?', [nom, ...bad], 'On réunit les deux informations.')
          ]
        ];
      },
      v: ['Un petit carré dans un angle indique un angle droit.', 'Un triangle isocèle a deux côtés de même longueur.', 'Un carré est aussi un losange.'],
      f: [
        ['Deux côtés qui semblent égaux le sont toujours.', 'Il faut un code ou une mesure.'],
        ['Un losange a toujours quatre angles droits.', 'Seul le carré a aussi quatre angles droits.'],
        ['Deux codes différents indiquent la même longueur.', "C'est un même code qui l'indique."]
      ],
      r: [
        ['3 côtés égaux', 'triangle équilatéral'],
        ['2 côtés égaux', 'triangle isocèle'],
        ['4 côtés égaux', 'losange'],
        ['4 angles droits', 'rectangle']
      ]
    },
    b_angles: {
      p: () => {
        const a: any = R(25, 155);
        return a === 90
          ? NO.b_angles.p()
          : [
              `Deux droites se coupent. Un des angles mesure ${a}°. Calculer les autres.${a < 90 ? croixFig(a + '°', '?', '') : croixFig('?', a + '°', '')}`,
              [
                s(`[[${a}°]] : cet angle est §`, "Comment s'appelle cet angle ?", a < 90 ? ['aigu', 'obtus'] : ['obtus', 'aigu'], 'On le compare à 90°.'),
                s(`L'angle d'à côté : [[180 − ${a}]] = §°`, "Combien mesure l'angle voisin ?", 180 - a, 'Ensemble, ils forment un angle plat.'),
                s(`L'angle opposé à ${a}° mesure §°`, "Combien mesure l'angle opposé par le sommet ?", a, 'Deux angles opposés par le sommet sont égaux.')
              ]
            ];
      },
      v: ['Un angle de 120° est obtus.', 'Deux angles opposés par le sommet sont égaux.', 'Un angle plat mesure 180°.'],
      f: [
        ['Un angle de 95° est aigu.', 'Il dépasse 90° : il est obtus.'],
        ['Deux angles supplémentaires ont une somme de 90°.', 'Leur somme est de 180°.'],
        ['Un angle change de mesure quand on prolonge ses côtés.', "La longueur des côtés ne change pas l'angle."]
      ],
      r: [
        ['35°', 'angle aigu'],
        ['90°', 'angle droit'],
        ['110°', 'angle obtus'],
        ['180°', 'angle plat']
      ]
    },
    b_somang: {
      p: () => {
        const a: any = R(30, 80),
          b: any = R(30, 80),
          c: any = 180 - a - b;
        return [
          `Calculer l'angle en C.${triAng([a + '°', b + '°', '?'], ['A', 'B', 'C'])}`,
          [
            s('Somme des trois angles : §°', "Combien vaut la somme des angles d'un triangle ?", 180, 'Elle est la même pour tous les triangles.'),
            s(`[[${a}]] + [[${b}]] = §°`, 'Combien valent les deux angles connus ?', a + b, 'On les ajoute.'),
            s(`180 − [[${a + b}]] = §°`, "Combien mesure l'angle en C ?", c, 'On enlève les deux angles connus.')
          ]
        ];
      },
      v: ['Un triangle équilatéral a trois angles de 60°.', 'Un triangle rectangle a deux angles aigus.', 'Un triangle isocèle a deux angles égaux.'],
      f: [
        ['Un triangle peut avoir deux angles droits.', 'Il ne resterait rien pour le troisième angle.'],
        ["Un grand triangle a une somme d'angles plus grande.", 'Elle est toujours de 180°.'],
        ['Un triangle peut avoir des angles de 50°, 60° et 80°.', '50 + 60 + 80 = 190']
      ],
      r: [
        ['40° et 60°', '80°'],
        ['90° et 30°', '60°'],
        ['45° et 45°', '90°'],
        ['20° et 30°', '130°']
      ],
      o: ['Repérer les angles connus', 'Ajouter ces angles', 'Soustraire le résultat de 180°']
    },
    b_solides: {
      p: () => {
        const [k, nom, b, r, bad]: any = pick([
          ['cylindre', 'un cylindre', 2, 1, ['un cône', 'un prisme droit']],
          ['cone', 'un cône', 1, 1, ['un cylindre', 'une pyramide']],
          ['pyramide', 'une pyramide', 1, 0, ['un cône', 'un prisme droit']],
          ['prisme', 'un prisme droit', 2, 0, ['une pyramide', 'un cylindre']]
        ]);
        return [
          `Reconnaître ce solide.${solFig(k)}`,
          [
            s('Le solide a une partie arrondie ? §', 'Voit-on une surface courbe ?', r ? ['oui', 'non'] : ['non', 'oui'], "On regarde s'il peut rouler."),
            s(
              'Le solide se termine en pointe ? §',
              'Voit-on une pointe opposée à la base ?',
              b === 1 ? ['oui', 'non'] : ['non', 'oui'],
              'On cherche un sommet principal.'
            ),
            s('Ce solide est §', 'Quel est son nom ?', [nom, ...bad], 'Avec une pointe : cône ou pyramide. Sans pointe : cylindre ou prisme.')
          ]
        ];
      },
      v: ['Un cube a 6 faces carrées.', 'Un cylindre a deux bases en forme de disque.', 'Une pyramide a une seule base.'],
      f: [
        ['Un cube a 8 arêtes.', 'Il a 12 arêtes et 8 sommets.'],
        ['Un cône a deux bases.', 'Il a une base et un sommet.'],
        ['Un prisme droit peut rouler.', 'Toutes ses faces sont planes.']
      ],
      r: [
        ['boîte de conserve', 'cylindre'],
        ['dé à jouer', 'cube'],
        ['cornet de glace', 'cône'],
        ['boîte à chaussures', 'pavé droit'],
        ['ballon', 'boule']
      ]
    },
    b_transfo: {
      p: () => {
        const [k, nom, ge, bad]: any = pick([
          ['axiale', 'la symétrie axiale', 'un pliage', ['la symétrie centrale', 'la translation']],
          ['centrale', 'la symétrie centrale', 'un demi-tour', ['la symétrie axiale', 'la translation']],
          ['translation', 'la translation', 'un glissement', ['la symétrie axiale', 'la symétrie centrale']]
        ]);
        return [
          `Quelle transformation fait passer de la figure 1 à la figure 2 ?${transFig(k)}`,
          [
            s(
              "L'élément orange est §",
              'Que voit-on en orange ?',
              k === 'axiale'
                ? ['une droite', 'un point', 'une flèche']
                : k === 'centrale'
                  ? ['un point', 'une droite', 'une flèche']
                  : ['une flèche', 'une droite', 'un point'],
              "C'est l'indice principal de la figure."
            ),
            s(
              'Le mouvement ressemble à §',
              'Quel geste faut-il imaginer ?',
              [ge, ...['un pliage', 'un demi-tour', 'un glissement'].filter((z?: any) => z !== ge)],
              k === 'axiale'
                ? 'On plie la feuille le long de la droite.'
                : k === 'centrale'
                  ? 'On fait tourner la feuille autour du point.'
                  : 'On suit la flèche.'
            ),
            s("C'est §", 'Quel est le nom de la transformation ?', [nom, ...bad], 'pliage : axiale ; demi-tour : centrale ; glissement : translation')
          ]
        ];
      },
      v: ['Une symétrie conserve les longueurs.', 'La symétrie centrale correspond à un demi-tour.', 'Une translation ne fait pas tourner la figure.'],
      f: [
        ['La symétrie axiale agrandit la figure.', 'Elle conserve les longueurs.'],
        ['Une translation correspond à un pliage.', 'Elle correspond à un glissement.'],
        ['La symétrie centrale se fait par rapport à une droite.', 'Elle se fait par rapport à un point.']
      ],
      r: [
        ['pliage', 'symétrie axiale'],
        ['demi-tour', 'symétrie centrale'],
        ['glissement', 'translation'],
        ["tourner d'un quart de tour", 'rotation de 90°']
      ]
    },
    b_thales: {
      p: () => {
        const k: any = pick([2, 3, 4]),
          am: any = R(2, 5),
          mn: any = R(2, 7);
        return [
          `Les droites (MN) et (BC) sont parallèles. AM = ${am} cm, AB = ${am * k} cm et MN = ${mn} cm. Calculer BC.${thalesFig()}`,
          [
            s('Petit triangle AMN, grand triangle §', 'Quel est le grand triangle ?', ['ABC', 'MNB'], 'Il contient le petit triangle.'),
            s(
              `${FR('AM', 'AB')} = ${FR('AN', 'AC')} = ${FR('[[MN]]', '§')}`,
              'Quelle longueur manque-t-il ?',
              ['BC', 'AB', 'AC'],
              'Le côté du grand triangle parallèle à [MN]'
            ),
            s(
              `${FR(`[[${am}]]`, `[[${am * k}]]`)} = ${FR(mn, 'BC')} : ${am} × § = ${am * k}`,
              'Par combien multiplie-t-on ?',
              k,
              'On passe du petit au grand triangle.'
            ),
            s(`BC = [[${mn}]] × ${k} = § cm`, 'Quelle est la longueur BC ?', mn * k, 'On multiplie par le même nombre.')
          ]
        ];
      },
      v: [
        'Le théorème de Thalès utilise des droites parallèles.',
        'Le théorème de Thalès permet de calculer des longueurs.',
        'Quand (MN) et (BC) sont parallèles, les triangles AMN et ABC ont les mêmes angles.'
      ],
      f: [
        ['Le théorème de Thalès demande un angle droit.', "C'est le théorème de Pythagore qui en demande un."],
        [`On peut écrire ${FR('AM', 'AB')} = ${FR('AC', 'AN')}.`, `Le petit triangle reste au numérateur : ${FR('AN', 'AC')}`],
        ['Thalès sert à calculer des angles.', 'Il sert à calculer des longueurs.']
      ],
      r: null,
      o: ['Repérer les droites parallèles', 'Écrire les trois rapports égaux', 'Remplacer par les longueurs connues', 'Calculer la longueur cherchée']
    },
    b_cos: {
      p: () => {
        const c: any = R(3, 12) * 2;
        return [
          `Le triangle ABC est rectangle en B. L'angle en C mesure 60° et AC = ${c} cm. Calculer BC, avec cos(60°) = 0,5.${triFig({ a: '', b: '?', c: c + ' cm', angle: '60°', names: ['A', 'B', 'C'] })}`,
          [
            s('Hypoténuse : §', "Quel côté est l'hypoténuse ?", ['[AC]', '[AB]', '[BC]'], "Il est en face de l'angle droit B."),
            s("Côté adjacent à l'angle en C : §", "Quel côté touche l'angle en C, sans être l'hypoténuse ?", ['[BC]', '[AB]'], "Il va de C à l'angle droit."),
            s(`cos(60°) = ${FR('[[BC]]', '§')}`, 'Quelle longueur écrit-on au dénominateur ?', ['AC', 'AB'], 'côté adjacent sur hypoténuse'),
            s(`BC = [[${c}]] × [[0,5]] = § cm`, 'Quelle est la longueur BC ?', c / 2, `${c} × 0,5`)
          ]
        ];
      },
      v: [`cos = ${FR('côté adjacent', 'hypoténuse')}`, "Le cosinus d'un angle aigu est compris entre 0 et 1.", 'cos(60°) est égal à 0,5.'],
      f: [
        ["Le cosinus d'un angle aigu peut valoir 2.", "L'hypoténuse est le plus grand côté : le rapport est inférieur à 1."],
        ["Le cosinus s'exprime en degrés.", "C'est un nombre sans unité."],
        ["Le côté adjacent est en face de l'angle.", "En face, c'est le côté opposé."]
      ],
      r: [
        ['hypoténuse', "en face de l'angle droit"],
        ['côté adjacent', "touche l'angle étudié"],
        ['côté opposé', "en face de l'angle étudié"],
        ['cos(60°)', '0,5']
      ],
      o: ['Vérifier que le triangle est rectangle', "Repérer l'hypoténuse et le côté adjacent", 'Écrire la formule du cosinus', 'Calculer la longueur']
    },
    b_convav: {
      p: () => {
        const v: any = R(2, 95) / 10;
        return alea() < 0.5
          ? [
              `Convertir ${nf(v)} m² en cm².`,
              [
                s('1 m = § cm', 'Combien de centimètres y a-t-il dans 1 m ?', 100, 'À connaître par cœur'),
                s('1 m² = [[100]] × [[100]] = § cm²', 'Combien de cm² y a-t-il dans 1 m² ?', 10000, '100 rangées de 100'),
                s(`${nf(v)} × [[10 000]] = § cm²`, 'Quel est le résultat ?', rnd(v * 10000), 'On décale la virgule de 4 rangs.')
              ]
            ]
          : [
              `Convertir ${nf(v)} m³ en litres.`,
              [
                s('1 dm³ = § L', 'Combien de litres contient 1 dm³ ?', 1, 'Un cube de 10 cm de côté'),
                s('1 m³ = [[10]] × [[10]] × [[10]] dm³ = § L', 'Combien de litres contient 1 m³ ?', 1000, '10 × 10 × 10'),
                s(`${nf(v)} × [[1 000]] = § L`, 'Quel est le résultat ?', rnd(v * 1000), 'On décale la virgule de 3 rangs.')
              ]
            ];
      },
      v: ['1 dm³ est égal à 1 L.', '1 m² est égal à 10 000 cm².', '1 m³ est égal à 1 000 L.'],
      f: [
        ['1 m² est égal à 100 cm².', '100 × 100 = 10 000 cm²'],
        ['1 cm³ est égal à 1 L.', '1 cm³ = 1 mL'],
        ['500 L est égal à 5 m³.', '500 L = 0,5 m³']
      ],
      r: [
        ['1 L', '1 dm³'],
        ['1 mL', '1 cm³'],
        ['1 000 L', '1 m³'],
        ['1 m²', '100 dm²']
      ]
    },
    b_durees: {
      p: () => {
        const h: any = R(1, 5),
          d: any = pick([0.25, 0.5, 0.75, 0.2, 0.1, 0.4]),
          m: any = rnd(d * 60);
        return [
          `Convertir ${nf(h + d)} h en heures et minutes.`,
          [
            s(`[[${h}]],${String(d).slice(2)} h : § heures entières`, "Combien d'heures entières y a-t-il ?", h, 'On lit avant la virgule.'),
            s(`[[${nf(d)}]] h × 60 = § min`, 'Combien de minutes représente la partie décimale ?', m, `${nf(d)} × 60`),
            s(
              `${nf(h + d)} h = §`,
              'Quelle est la durée ?',
              [`${h} h ${String(m).padStart(2, '0')} min`, `${h} h ${String(d).slice(2).padEnd(2, '0')} min`].filter(
                (z?: any, i?: any, l?: any) => l.indexOf(z) === i
              ),
              'On réunit les heures et les minutes.'
            )
          ]
        ];
      },
      v: ['1,5 h est égal à 1 h 30 min.', '90 min est égal à 1 h 30 min.', "Un quart d'heure est égal à 0,25 h."],
      f: [
        ['2,3 h est égal à 2 h 30 min.', '0,3 × 60 = 18 : 2 h 18 min'],
        ['1 h 40 min est égal à 140 min.', '60 + 40 = 100 min'],
        ['0,1 h est égal à 10 min.', '0,1 × 60 = 6 min']
      ],
      r: [
        ['0,5 h', '30 min'],
        ['0,25 h', '15 min'],
        ['0,75 h', '45 min'],
        ['0,1 h', '6 min'],
        ['1,2 h', '72 min']
      ]
    },
    b_perim: {
      p: () => {
        const r: any = R(2, 15);
        return [
          `Calculer le périmètre d'un cercle de rayon ${r} cm. Prendre π ≈ 3,14.`,
          [
            s(`Diamètre : [[2]] × ${r} = § cm`, 'Quel est le diamètre ?', 2 * r, 'Deux fois le rayon'),
            s('Périmètre = §', 'Quelle formule utilise-t-on ?', ['π × diamètre', 'π × rayon<sup>2</sup>'], "L'autre formule donne l'aire."),
            s(`3,14 × [[${2 * r}]] = § cm`, 'Quelle est la valeur approchée du périmètre ?', rnd(3.14 * 2 * r, 2), 'On multiplie.')
          ]
        ];
      },
      v: [
        'Un carré de côté 6 cm a un périmètre de 24 cm.',
        "Le périmètre d'un cercle de diamètre 1 cm est π cm.",
        "Un périmètre s'exprime en cm, en m ou en km."
      ],
      f: [
        ['Un rectangle de 5 cm sur 3 cm a un périmètre de 15 cm.', '5 + 3 + 5 + 3 = 16 cm. 15 est son aire.'],
        ["Le périmètre d'un cercle est π × rayon.", "C'est π × diamètre."],
        ['Deux figures de même aire ont le même périmètre.', 'Un rectangle 8 sur 2 et un carré de côté 4 ont la même aire, mais des périmètres de 20 et 16.']
      ],
      r: [
        ['carré de côté 5', '20'],
        ['rectangle 5 sur 2', '14'],
        ['triangle équilatéral de côté 5', '15'],
        ['cercle de diamètre 5', '5π']
      ]
    },
    b_graph: {
      p: () => {
        const p: any = pick([
            [50, 25, 15, 10],
            [40, 30, 20, 10],
            [50, 20, 20, 10]
          ]),
          t: any = R(2, 9) * 20;
        return [
          `Ce diagramme montre les réponses de ${t} personnes. Combien ont choisi « thé » ?${camembert(p, ['café ' + p[0] + ' %', 'thé ' + p[1] + ' %', 'jus ' + p[2] + ' %', 'eau ?'])}`,
          [
            s('Le disque entier représente § %', 'Quel pourcentage représente tout le disque ?', 100, 'Toutes les réponses'),
            s('Part « thé » : § %', 'Quel pourcentage lit-on ?', p[1], "On lit l'étiquette."),
            s(`[[${p[1]} %]] de [[${t}]] = §`, 'Combien de personnes ont choisi le thé ?', (p[1] * t) / 100, `${p[1]} × ${t}, puis on divise par 100`),
            s(`Part « eau » : 100 − ${p[0]} − ${p[1]} − ${p[2]} = § %`, "Quel pourcentage a choisi l'eau ?", p[3], 'Le total doit faire 100 %.')
          ]
        ];
      },
      v: [
        'Dans un diagramme circulaire, la moitié du disque représente 50 %.',
        'Dans un diagramme en barres, la plus haute barre correspond au plus grand effectif.',
        "La somme des pourcentages d'un diagramme circulaire est 100 %."
      ],
      f: [
        ['Un quart du disque représente 40 %.', 'Un quart représente 25 %.'],
        ["Dans un diagramme en barres, la largeur donne l'effectif.", "C'est la hauteur."],
        ["Un diagramme circulaire en pourcentages donne toujours l'effectif total.", 'Il faut le connaître en plus.']
      ],
      r: [
        ['disque entier', '100 %'],
        ['demi-disque', '50 %'],
        ['quart de disque', '25 %'],
        ['trois quarts du disque', '75 %']
      ]
    },
    b_recprop: {
      p: () => {
        const k: any = R(2, 6),
          ok: any = alea() < 0.5,
          A: any = [2, 3, 5],
          B: any = [2 * k, 3 * k, 5 * k + (ok ? 0 : pick([-1, 1]))];
        return [
          `Ce tableau est-il un tableau de proportionnalité ?${tab([
            ['Quantité', ...A],
            ['Prix (€)', ...B]
          ])}`,
          [
            ...A.map((a?: any, i?: any) =>
              s(
                `${FR(`[[${B[i]}]]`, `[[${a}]]`)} = §`,
                `Quel est le quotient de la ${i + 1}${i ? 'e' : 're'} colonne ?`,
                B[i] % a ? [nf(B[i] / a), nf(k)] : B[i] / a,
                'prix divisé par quantité'
              )
            ),
            s('Les quotients sont §', 'Les trois quotients sont-ils égaux ?', ok ? ['égaux', 'différents'] : ['différents', 'égaux'], 'On les compare.'),
            s(
              'Le tableau § un tableau de proportionnalité',
              'Que peut-on conclure ?',
              ok ? ['est', "n'est pas"] : ["n'est pas", 'est'],
              'Il faut trois quotients égaux.'
            )
          ]
        ];
      },
      v: [
        "Une droite qui passe par l'origine représente une proportionnalité.",
        "Le périmètre d'un carré est proportionnel à son côté.",
        'Dans un tableau de proportionnalité, tous les quotients sont égaux.'
      ],
      f: [
        ['Toute droite représente une situation de proportionnalité.', "Elle doit passer par l'origine du repère."],
        ["L'aire d'un carré est proportionnelle à son côté.", 'Côté 1 : aire 1. Côté 2 : aire 4.'],
        ['Un forfait de 5 € plus 2 € par heure est proportionnel à la durée.', '1 h coûte 7 € et 2 h coûtent 9 €.']
      ],
      r: null,
      o: null
    },
    b_fgraph: {
      p: () => {
        const Y: any = [
            [1, 3, 5, 2],
            [4, 2, 1, 5],
            [2, 5, 3, 0]
          ][R(0, 2)],
          X: any = [0, 2, 4, 6],
          i: any = R(1, 2),
          g: any = repere({ x0: 0, x1: 6, y0: 0, y1: 6, u: 27, lines: [{ p: X.map((a?: any, k?: any) => [a, Y[k]]) }] });
        return [
          `Lire l'image de ${X[i]} sur la courbe de la fonction ${f}.${g.html}`,
          [
            s(
              `On cherche l'image de [[${X[i]}]] : on part de l'axe §`,
              'De quel axe part-on ?',
              ['des abscisses', 'des ordonnées'],
              `${X[i]} est une valeur de ${x}.`
            ),
            s(
              "On rejoint la courbe, puis on lit sur l'axe §",
              'Sur quel axe lit-on le résultat ?',
              ['des ordonnées', 'des abscisses'],
              "L'image est une hauteur."
            ),
            s(`${f}([[${X[i]}]]) = §`, 'Quelle valeur lit-on ?', Y[i], `On monte à la verticale de ${X[i]}.`)
          ]
        ];
      },
      v: ["L'image se lit sur l'axe des ordonnées.", 'Un nombre peut avoir plusieurs antécédents.', `Si la courbe passe par (3 ; 7), alors ${f}(3) = 7.`],
      f: [
        ['Un nombre peut avoir plusieurs images par une fonction.', 'Il en a une seule au plus.'],
        [`Si la courbe passe par (2 ; 5), alors ${f}(5) = 2.`, `${f}(2) = 5`],
        ["L'antécédent se lit sur l'axe vertical.", "Il se lit sur l'axe horizontal."]
      ],
      r: null,
      o: ["Repérer la valeur sur l'axe des abscisses", 'Rejoindre la courbe à la verticale', "Rejoindre l'axe des ordonnées", "Lire l'image"]
    }
  });
})();
