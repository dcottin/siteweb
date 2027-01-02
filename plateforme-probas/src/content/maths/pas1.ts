/* Contenu migré depuis Maths en série (src/pas1.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { V, U, nf, R, rnd, FR, pick, sup, money, poly, triFig } from './content';
import { RAC } from './figures';
import { moySerie, sum } from './brevet';
/* ===== Exemple pas à pas et questions de cours, notion par notion =====
   p : exemple pas à pas () => [énoncé, étapes]
   étape = s(ligne, question, réponse, aide) ; § = case à compléter ; [[…]] = élément en couleur
           réponse : un nombre, ou une liste de choix dont le premier est le bon
   v / f : affirmations vraies / fausses [phrase, correction] ; r : éléments à relier ; o : méthode à remettre dans l'ordre */
export const NO: any = {};
(() => {
  const s: any = (l?: any, q?: any, a?: any, h?: any) => ({ l, q, a, h }),
    x: any = V('x'),
    n: any = V('n'),
    f: any = V('f'),
    un: any = (i?: any) => U('u', i),
    cli: any = (t?: any) => `<g class="cli">${t}</g>`,
    neg: any = (v?: any) => nf(v),
    par: any = (v?: any) => (v < 0 ? `(${nf(v)})` : nf(v));
  const pts: any = (r?: any, c?: any) => `<div class="pts">${Array.from({ length: r }, () => '<i>' + '●'.repeat(c) + '</i>').join('')}</div>`;
  Object.assign(NO, {
    tables: {
      p: () => {
        const a: any = R(6, 9),
          b: any = R(6, 9);
        return [
          `Calculer ${a} × ${b} à partir d'un produit plus simple.`,
          [
            s(`${a} × [[5]] = §`, `Combien vaut ${a} × 5 ?`, a * 5, `C'est la moitié de ${a} × 10.`),
            s(`${a} × [[${b - 5}]] = §`, `Il manque encore ${b - 5} fois ${a}. Combien cela fait-il ?`, a * (b - 5), `${b} = 5 + ${b - 5}`),
            s(`${a} × ${b} = [[${a * 5}]] + [[${a * (b - 5)}]] = §`, 'Quel est le résultat ?', a * b, 'On ajoute les deux produits.')
          ]
        ];
      },
      v: ['7 × 8 est égal à 8 × 7.', 'Le double de 6 × 4 est 12 × 4.', 'Tout nombre multiplié par 0 donne 0.'],
      f: [
        ['7 × 8 est égal à 54.', '7 × 8 = 56'],
        ["Multiplier un nombre par 1 l'augmente de 1.", 'Multiplier par 1 ne change pas le nombre.'],
        ['56 divisé par 8 est égal à 6.', '7 × 8 = 56, donc 56 divisé par 8 est égal à 7.']
      ],
      r: [
        ['6 × 7', '42'],
        ['7 × 8', '56'],
        ['9 × 6', '54'],
        ['8 × 8', '64'],
        ['7 × 9', '63']
      ]
    },
    decimaux: {
      p: () => {
        const a: any = R(12, 48) / 10,
          b: any = R(2, 9),
          c: any = R(2, 6);
        return [
          `Calculer ${nf(a)} + ${b} × 0,${c}.`,
          [
            s(
              `${nf(a)} [[+]] ${b} [[×]] 0,${c}`,
              'Quelle opération faut-il faire en premier ?',
              ['la multiplication', "l'addition"],
              'La multiplication est prioritaire.'
            ),
            s(`[[${b} × 0,${c}]] = §`, `Combien vaut ${b} × 0,${c} ?`, rnd((b * c) / 10, 1), `${b} × ${c} = ${b * c}, puis on divise par 10.`),
            s(`${nf(a)} + [[${nf((b * c) / 10)}]] = §`, 'Quel est le résultat ?', rnd(a + (b * c) / 10, 1), 'On aligne les virgules.')
          ]
        ];
      },
      v: ['3,5 + 1,5 est égal à 5.', '0,5 × 8 est égal à la moitié de 8.', 'Multiplier par 0,1 revient à diviser par 10.'],
      f: [
        ['3,5 + 1,25 est égal à 4,30.', '3,50 + 1,25 = 4,75'],
        ['Multiplier par 0,5 agrandit toujours un nombre positif.', '0,5 × 8 = 4 : le résultat est plus petit.'],
        ['0,2 × 0,4 est égal à 0,8.', '0,2 × 0,4 = 0,08']
      ],
      r: [
        ['0,5 × 12', '6'],
        ['0,1 × 12', '1,2'],
        ['1,2 + 0,3', '1,5'],
        ['2 − 0,7', '1,3']
      ],
      o: ['Repérer les parenthèses', 'Faire les multiplications et les divisions', 'Faire les additions et les soustractions']
    },
    priorites: {
      p: () => {
        const a: any = R(3, 9),
          b: any = R(2, 5),
          c: any = R(2, 6),
          d: any = R(3, 7);
        return [
          `Calculer ${a} + ${b} × (${c} + ${d}).`,
          [
            s(
              `${a} + ${b} × [[(${c} + ${d})]]`,
              'Par quoi commence-t-on ?',
              ['la parenthèse', 'la multiplication', 'la première addition'],
              'Les parenthèses passent avant tout.'
            ),
            s(`${a} + ${b} × [[(${c} + ${d})]] = ${a} + ${b} × §`, 'Combien vaut la parenthèse ?', c + d, `${c} + ${d}`),
            s(`${a} + [[${b} × ${c + d}]] = ${a} + §`, 'Combien vaut la multiplication ?', b * (c + d), `${b} × ${c + d}`),
            s(`[[${a} + ${b * (c + d)}]] = §`, 'Quel est le résultat ?', a + b * (c + d), "Il ne reste que l'addition.")
          ]
        ];
      },
      v: ['2 + 3 × 4 est égal à 14.', '(2 + 3) × 4 est égal à 20.', 'Dans 10 − 4 + 1, on calcule de gauche à droite.'],
      f: [
        ['2 + 3 × 4 est égal à 20.', '3 × 4 = 12, puis 2 + 12 = 14'],
        ['10 − 4 + 1 est égal à 5.', '10 − 4 = 6, puis 6 + 1 = 7'],
        ['Les parenthèses ne changent jamais le résultat.', '2 + 3 × 4 = 14 mais (2 + 3) × 4 = 20']
      ],
      r: [
        ['2 + 3 × 5', '17'],
        ['(2 + 3) × 5', '25'],
        ['2 × 3 + 5', '11'],
        ['2 × (3 + 5)', '16']
      ],
      o: ['Calculer les parenthèses', 'Calculer les multiplications et les divisions', 'Calculer les additions et les soustractions']
    },
    rel_add: {
      p: () => {
        const a: any = R(3, 9),
          b: any = R(2, 8);
        return [
          `Calculer −${a} − (−${b}).`,
          [
            s(
              `−${a} [[− (−${b})]]`,
              `Soustraire −${b}, cela revient à quoi ?`,
              [`ajouter ${b}`, `soustraire ${b}`],
              "Soustraire un nombre, c'est ajouter son opposé."
            ),
            s(`−${a} [[+ §]]`, `Quel nombre ajoute-t-on ?`, b, `L'opposé de −${b}`),
            s(`[[−${a} + ${b}]] = §`, 'Quel est le résultat ?', b - a, `On part de −${a} et on avance de ${b}.`)
          ]
        ];
      },
      v: ['−3 + (−2) est égal à −5.', 'La somme de deux nombres opposés est égale à 0.', '5 − (−2) est égal à 7.'],
      f: [
        ['−3 + 5 est égal à −8.', '−3 + 5 = 2'],
        ['La somme de deux nombres négatifs est positive.', 'Elle est négative : −3 + (−2) = −5'],
        ['4 − 9 est égal à 5.', '4 − 9 = −5']
      ],
      r: [
        ['−3 + 5', '2'],
        ['−3 − 5', '−8'],
        ['3 − 5', '−2'],
        ['3 − (−5)', '8']
      ]
    },
    rel_mul: {
      p: () => {
        const a: any = R(3, 9),
          b: any = R(3, 9),
          m: any = alea() < 0.5;
        return [
          `Calculer −${a} × ${m ? `(−${b})` : b}.`,
          [
            s(
              `[[−]]${a} × ${m ? `([[−]]${b})` : `[[+]]${b}`}`,
              'Les deux nombres sont-ils de même signe ?',
              m ? ['oui', 'non'] : ['non', 'oui'],
              'On regarde seulement les signes.'
            ),
            s(
              'Le résultat est donc §',
              'Quel est le signe du produit ?',
              m ? ['positif', 'négatif'] : ['négatif', 'positif'],
              'Même signe : positif. Signes contraires : négatif.'
            ),
            s(`[[${a} × ${b}]] = §`, 'Sans les signes, combien trouve-t-on ?', a * b, 'On utilise les tables.'),
            s(`−${a} × ${m ? `(−${b})` : b} = §`, 'Quel est le résultat complet ?', m ? a * b : -a * b, 'On ajoute le signe trouvé plus haut.')
          ]
        ];
      },
      v: ['−4 × (−5) est égal à 20.', 'Le produit de deux nombres négatifs est positif.', `${FR('−12', 3)} est égal à −4.`],
      f: [
        ['−4 × 5 est égal à 20.', '−4 × 5 = −20'],
        ['Le carré de −3 est égal à −9.', '(−3) × (−3) = 9'],
        ["Le produit d'un positif par un négatif est positif.", 'Il est négatif.']
      ],
      r: [
        ['−3 × 4', '−12'],
        ['−3 × (−4)', '12'],
        ['−2 × 8', '−16'],
        ['−2 × (−8)', '16']
      ],
      o: ['Regarder les signes des deux nombres', 'Trouver le signe du résultat', 'Multiplier les nombres sans leur signe', 'Écrire le résultat avec son signe']
    },
    frac_simpl: {
      p: () => {
        const k: any = pick([2, 3, 4, 5, 6]),
          [a, b]: any = pick([
            [2, 3],
            [3, 4],
            [2, 5],
            [3, 5],
            [5, 6]
          ]);
        return [
          `Simplifier ${FR(a * k, b * k)}.`,
          [
            s(
              `[[${a * k}]] et [[${b * k}]] sont divisibles par §`,
              'Quel est le plus grand nombre qui divise les deux ?',
              [
                String(k),
                ...[2, 3, 4, 5, 6, 7]
                  .filter((z?: any) => (a * k) % z || (b * k) % z)
                  .slice(0, 2)
                  .map(String)
              ],
              'On cherche dans les tables.'
            ),
            s(`${FR(`[[${a * k}]]`, b * k)} : ${a * k} = ${k} × §`, 'Quel est le nouveau numérateur ?', a, `${k} fois combien donne ${a * k} ?`),
            s(`${FR(a * k, `[[${b * k}]]`)} : ${b * k} = ${k} × §`, 'Quel est le nouveau dénominateur ?', b, `${k} fois combien donne ${b * k} ?`),
            s(`${FR(a * k, b * k)} = §`, 'Quelle est la fraction simplifiée ?', [FR(a, b), FR(b, a)], 'Le numérateur reste en haut.')
          ]
        ];
      },
      v: [`${FR(6, 8)} est égal à ${FR(3, 4)}.`, `${FR(5, 4)} est plus grand que 1.`, `${FR(3, 7)} est plus petit que ${FR(5, 7)}.`],
      f: [
        [`${FR(3, 5)} est égal à ${FR(6, 5)}.`, `Il faut multiplier le haut et le bas : ${FR(3, 5)} = ${FR(6, 10)}`],
        [`${FR(1, 3)} est plus petit que ${FR(1, 4)}.`, "Une part sur 3 est plus grande qu'une part sur 4."],
        [`${FR(9, 12)} ne peut pas être simplifié.`, `On divise par 3 : ${FR(9, 12)} = ${FR(3, 4)}`]
      ],
      r: [
        [FR(4, 8), FR(1, 2)],
        [FR(6, 9), FR(2, 3)],
        [FR(15, 20), FR(3, 4)],
        [FR(4, 20), FR(1, 5)]
      ],
      o: ['Chercher un diviseur commun aux deux nombres', 'Diviser le numérateur et le dénominateur par ce nombre', "Vérifier que l'on ne peut plus simplifier"]
    },
    frac_quant: {
      p: () => {
        const [a, b]: any = pick([
            [2, 3],
            [3, 4],
            [2, 5],
            [3, 5],
            [5, 6]
          ]),
          c: any = R(3, 12) * b;
        return [
          `Calculer ${FR(a, b)} de ${c}.`,
          [
            s(`${FR(a, `[[${b}]]`)} : on partage ${c} en §`, 'En combien de parts égales partage-t-on ?', b, 'On regarde le dénominateur.'),
            s(`Une part : ${FR(c, `[[${b}]]`)} = §`, 'Combien vaut une part ?', c / b, `${b} fois combien donne ${c} ?`),
            s(`${FR(`[[${a}]]`, b)} : ${a} × ${c / b} = §`, `Combien valent ${a} parts ?`, (a * c) / b, 'On regarde le numérateur.')
          ]
        ];
      },
      v: ['Le quart de 40 est 10.', "50 % d'un nombre, c'est sa moitié.", '10 % de 80 est égal à 8.'],
      f: [
        ['Le tiers de 12 est 3.', 'Le tiers de 12 est 4, car 3 × 4 = 12.'],
        ['25 % de 60 est égal à 25.', "25 %, c'est le quart : 15."],
        [`${FR(3, 4)} de 20 est égal à 5.`, 'Le quart est 5, donc les trois quarts sont 15.']
      ],
      r: [
        ['50 %', 'la moitié'],
        ['25 %', 'le quart'],
        ['10 %', 'le dixième'],
        ['75 %', 'les trois quarts'],
        ['100 %', 'la totalité']
      ],
      o: ['Lire le dénominateur', 'Diviser la quantité par le dénominateur', 'Multiplier le résultat par le numérateur']
    },
    frac_add: {
      p: () => {
        const b: any = pick([3, 4, 5]),
          k: any = pick([2, 3]),
          c: any = R(1, 4);
        return [
          `Calculer ${FR(1, b)} + ${FR(c, b * k)}.`,
          [
            s(
              `${FR(1, `[[${b}]]`)} + ${FR(c, `[[${b * k}]]`)}`,
              'Peut-on ajouter tout de suite ?',
              ['non, les dénominateurs sont différents', 'oui'],
              'On compare les nombres du bas.'
            ),
            s(
              `${FR(1, b)} = ${FR('…', `[[${b * k}]]`)} : on multiplie en haut et en bas par §`,
              `Par combien multiplie-t-on ${b} pour obtenir ${b * k} ?`,
              k,
              `${b} × … = ${b * k}`
            ),
            s(`${FR(1, b)} = ${FR('§', b * k)}`, 'Quel est le nouveau numérateur ?', k, `1 × ${k}`),
            s(
              `${FR(`[[${k}]]`, b * k)} + ${FR(`[[${c}]]`, b * k)} = ${FR('§', b * k)}`,
              'Quel est le numérateur du résultat ?',
              k + c,
              'On ajoute les numérateurs, le bas ne change pas.'
            )
          ]
        ];
      },
      v: [
        `${FR(1, 5)} + ${FR(2, 5)} est égal à ${FR(3, 5)}.`,
        `${FR(1, 2)} + ${FR(1, 4)} est égal à ${FR(3, 4)}.`,
        `${FR(2, 3)} × ${FR(4, 5)} est égal à ${FR(8, 15)}.`
      ],
      f: [
        [`${FR(1, 2)} + ${FR(1, 3)} est égal à ${FR(2, 5)}.`, `On met au même dénominateur : ${FR(3, 6)} + ${FR(2, 6)} = ${FR(5, 6)}`],
        ['Pour multiplier deux fractions, il faut le même dénominateur.', "C'est utile pour additionner, pas pour multiplier."],
        [`${FR(2, 7)} + ${FR(3, 7)} est égal à ${FR(5, 14)}.`, `Le dénominateur ne change pas : ${FR(5, 7)}`]
      ],
      r: [
        [`${FR(1, 3)} + ${FR(1, 3)}`, FR(2, 3)],
        [`${FR(1, 2)} + ${FR(1, 4)}`, FR(3, 4)],
        [`${FR(1, 2)} × ${FR(1, 4)}`, FR(1, 8)],
        [`${FR(1, 2)} + ${FR(1, 2)}`, '1']
      ],
      o: ['Comparer les dénominateurs', 'Écrire les fractions avec le même dénominateur', 'Ajouter les numérateurs', "Simplifier si c'est possible"]
    },
    puissances: {
      p: () => {
        const a: any = R(2, 5),
          e: any = R(3, 4),
          r: any = a ** e;
        return [
          `Calculer ${sup(a, e)}.`,
          [
            s(`${a}<sup>[[${e}]]</sup> : on écrit § facteurs`, `Combien de fois écrit-on le nombre ${a} ?`, e, "On regarde l'exposant."),
            s(`[[${a} × ${a}]] = §`, `Combien vaut ${a} × ${a} ?`, a * a, 'On commence par deux facteurs.'),
            ...(e === 3
              ? [s(`[[${a * a}]] × ${a} = §`, 'Il reste un facteur. Quel est le résultat ?', r, `${a * a} × ${a}`)]
              : [
                  s(`[[${a * a}]] × ${a} = §`, 'On multiplie par le 3e facteur. Que trouve-t-on ?', a ** 3, `${a * a} × ${a}`),
                  s(`[[${a ** 3}]] × ${a} = §`, 'Il reste un facteur. Quel est le résultat ?', r, `${a ** 3} × ${a}`)
                ])
          ]
        ];
      },
      v: [
        `${sup(2, 3)} est égal à 8.`,
        `${sup(10, 3)} est égal à 1 000.`,
        `${sup(10, 2)} × ${sup(10, 4)} est égal à ${sup(10, 6)}.`,
        `${sup(10, '−2')} est égal à 0,01.`
      ],
      f: [
        [`${sup(2, 3)} est égal à 6.`, '2 × 2 × 2 = 8'],
        [`${sup(10, '−1')} est un nombre négatif.`, `${sup(10, '−1')} = 0,1`],
        [`${sup(10, 2)} × ${sup(10, 3)} est égal à ${sup(10, 6)}.`, `On ajoute les exposants : ${sup(10, 5)}`]
      ],
      r: [
        [sup(2, 3), '8'],
        [sup(3, 2), '9'],
        [sup(10, 4), '10 000'],
        [sup(10, '−2'), '0,01'],
        [sup(5, 2), '25']
      ]
    },
    propor: {
      p: () => {
        const a: any = R(2, 6),
          p: any = pick([1.5, 2, 2.5, 3, 4]),
          b: any = a + R(1, 6);
        return [
          `${a} stylos identiques coûtent ${money(a * p)} €. Calculer le prix de ${b} stylos.`,
          [
            s(`1 stylo : ${FR(`[[${money(a * p)}]]`, `[[${a}]]`)} = § €`, 'Combien coûte un stylo ?', p, `On divise le prix par ${a}.`),
            s(`${b} stylos : [[${b}]] × ${money(p)} = § €`, `Combien coûtent ${b} stylos ?`, rnd(b * p, 2), `On multiplie le prix d'un stylo par ${b}.`)
          ]
        ];
      },
      v: [
        'Si 2 kg de pommes coûtent 5 €, alors 4 kg coûtent 10 €.',
        'Dans un tableau de proportionnalité, on peut ajouter deux colonnes.',
        "Le prix de l'essence est proportionnel au nombre de litres."
      ],
      f: [
        ["La taille d'une personne est proportionnelle à son âge.", 'On ne double pas de taille entre 10 et 20 ans.'],
        ['Si 3 cahiers coûtent 6 €, alors 5 cahiers coûtent 8 €.', 'Un cahier coûte 2 €, donc 5 cahiers coûtent 10 €.']
      ],
      r: [
        ["2 pains à 1,10 € l'un", '2,20 €'],
        ['3 pains à 1,20 €', '3,60 €'],
        ['2 kg à 4 € le kg', '8 €'],
        ['5 L à 1,80 € le litre', '9 €']
      ],
      o: ['Repérer deux grandeurs proportionnelles', "Calculer la valeur d'une unité", 'Multiplier par la quantité demandée']
    },
    pourcent: {
      p: () => {
        const c: any = R(2, 15) * 20,
          t: any = pick([5, 10, 20, 30]),
          up: any = alea() < 0.5,
          m: any = (c * t) / 100;
        return [
          `Un article coûte ${c} €. Son prix ${up ? 'augmente' : 'baisse'} de ${t} %. Calculer le nouveau prix.`,
          [
            s(`[[10 %]] de ${c} = § €`, `Combien valent 10 % de ${c} € ?`, c / 10, 'On divise par 10.'),
            ...(t === 10
              ? []
              : [s(`[[${t} %]] de ${c} = § €`, `Combien valent ${t} % de ${c} € ?`, m, t === 5 ? "C'est la moitié de 10 %." : `C'est ${t / 10} fois 10 %.`)]),
            s(
              `${c} … ${nf(m)}`,
              'Que fait-on de ce montant ?',
              up ? ["on l'ajoute", "on l'enlève"] : ["on l'enlève", "on l'ajoute"],
              up ? 'Le prix augmente.' : 'Le prix baisse.'
            ),
            s(`${c} [[${up ? '+' : '−'}]] ${nf(m)} = § €`, 'Quel est le nouveau prix ?', up ? c + m : c - m, 'On termine le calcul.')
          ]
        ];
      },
      v: ['10 % de 50 € est égal à 5 €.', "Baisser un prix de 20 %, c'est le multiplier par 0,8.", 'Une hausse de 100 % double le prix.'],
      f: [
        ["Baisser un prix de 10 %, c'est lui enlever 10 €.", 'On enlève 10 % du prix, pas 10 €.'],
        ["Augmenter de 5 %, c'est multiplier par 1,5.", 'On multiplie par 1,05.'],
        ["Une hausse de 20 % suivie d'une baisse de 20 % redonne le prix de départ.", '1,2 × 0,8 = 0,96 : le prix final est plus petit.']
      ],
      r: [
        ['+ 10 %', '× 1,1'],
        ['− 10 %', '× 0,9'],
        ['+ 25 %', '× 1,25'],
        ['− 25 %', '× 0,75'],
        ['+ 5 %', '× 1,05']
      ],
      o: ['Calculer le montant du pourcentage', "Décider s'il faut ajouter ou enlever", 'Calculer le nouveau prix']
    },
    vitesse: {
      p: () => {
        const v: any = pick([40, 60, 80, 90]),
          t: any = pick([1.5, 2.5, 0.5]),
          h: any = Math.floor(t);
        return [
          `Une voiture roule à ${v} km/h pendant ${h ? h + ' h ' : ''}30 min. Calculer la distance parcourue.`,
          [
            s(`30 min = § h`, 'Combien valent 30 min en heures ?', 0.5, "La moitié d'une heure"),
            ...(h ? [s(`[[${h} h 30 min]] = § h`, 'Quelle est la durée totale en heures ?', t, `${h} + 0,5`)] : []),
            s(`[[km]]/h × [[h]] donne des §`, 'Que cherche-t-on ?', ['kilomètres', 'heures'], 'Distance = vitesse × durée'),
            s(`${v} × ${nf(t)} = § km`, 'Quelle est la distance ?', v * t, `${v} × ${nf(t)}`)
          ]
        ];
      },
      v: ["60 km/h, c'est 1 km par minute.", 'En 2 h à 50 km/h, on parcourt 100 km.', '1 h 30 min est égal à 1,5 h.'],
      f: [
        ['1 h 30 min est égal à 1,30 h.', "30 min est la moitié d'une heure : 1,5 h"],
        ['À 80 km/h, on parcourt 80 km en 30 min.', 'On parcourt 40 km en 30 min.'],
        ['Vitesse = distance × durée.', 'Vitesse = distance divisée par durée']
      ],
      r: [
        ['la vitesse', FR('distance', 'durée')],
        ['la distance', 'vitesse × durée'],
        ['la durée', FR('distance', 'vitesse')],
        ['30 min', '0,5 h']
      ],
      o: ['Écrire la durée en heures', 'Choisir la formule', 'Remplacer par les valeurs', 'Écrire le résultat avec son unité']
    },
    conversions: {
      p: () => {
        const [a, b, k]: any = pick([
            ['km', 'm', 1000],
            ['m', 'cm', 100],
            ['cm', 'mm', 10],
            ['kg', 'g', 1000],
            ['L', 'cL', 100]
          ]),
          v: any = R(12, 95) / 10;
        return [
          `Convertir ${nf(v)} ${a} en ${b}.`,
          [
            s(`1 [[${a}]] = § ${b}`, `Combien de ${b} y a-t-il dans 1 ${a} ?`, k, "C'est une égalité à connaître par cœur."),
            s(`${a} vers ${b} : on §`, "L'unité devient plus petite. Que fait-on ?", ['multiplie', 'divise'], 'Il faut plus de petites unités.'),
            s(`${nf(v)} × [[${nf(k)}]] = § ${b}`, 'Quel est le résultat ?', rnd(v * k, 3), `On multiplie par ${nf(k)}.`)
          ]
        ];
      },
      v: ['1,5 km est égal à 1 500 m.', '250 cL est égal à 2,5 L.', '3 kg est égal à 3 000 g.'],
      f: [
        ['1 m est égal à 1 000 cm.', '1 m = 100 cm'],
        ['45 mm est égal à 450 cm.', '45 mm = 4,5 cm'],
        ['0,5 L est égal à 5 cL.', '0,5 L = 50 cL']
      ],
      r: [
        ['1 km', '1 000 m'],
        ['1 m', '100 cm'],
        ['1 cm', '10 mm'],
        ['1 m et 50 cm', '1,5 m'],
        ['1 kg', '1 000 g']
      ]
    },
    substitution: {
      p: () => {
        const a: any = R(2, 7),
          b: any = R(1, 9),
          v: any = R(-5, 9) || 3;
        return [
          `Calculer ${a}${x} + ${b} pour ${x} = ${nf(v)}.`,
          [
            s(
              `${a}[[${x}]] + ${b} veut dire ${a} § ${x} + ${b}`,
              `Quel signe est caché entre ${a} et ${x} ?`,
              ['×', '+'],
              "On ne l'écrit pas, mais il est là."
            ),
            s(`${a} × [[${x}]] + ${b} = ${a} × (§) + ${b}`, `Par quel nombre remplace-t-on ${x} ?`, v, "Lire l'énoncé."),
            s(`[[${a} × ${par(v)}]] + ${b} = § + ${b}`, 'Combien vaut la multiplication ?', a * v, 'La multiplication est prioritaire.'),
            s(`[[${nf(a * v)} + ${b}]] = §`, 'Quel est le résultat ?', a * v + b, "On termine par l'addition.")
          ]
        ];
      },
      v: [`Pour ${x} = 3, 2${x} + 1 vaut 7.`, `5${x} veut dire 5 × ${x}.`, `Pour ${x} = 4, ${x}<sup>2</sup> vaut 16.`],
      f: [
        [`Pour ${x} = 3, 2${x} vaut 23.`, '2 × 3 = 6'],
        [`Pour ${x} = 5, 3${x}<sup>2</sup> vaut 225.`, 'Le carré ne porte que sur 5 : 3 × 25 = 75'],
        [`Pour ${x} = 2, 10 − ${x} vaut 12.`, '10 − 2 = 8']
      ],
      r: [
        [`2${x} pour ${x} = 5`, '10'],
        [`${x} + 2 pour ${x} = 5`, '7'],
        [`${x}<sup>2</sup> pour ${x} = 5`, '25'],
        [`${x} − 2 pour ${x} = 5`, '3']
      ],
      o: [
        'Remplacer la lettre par le nombre',
        'Remettre les signes × cachés',
        'Calculer les puissances et les multiplications',
        'Calculer les additions et les soustractions'
      ]
    },
    reduire: {
      p: () => {
        const a: any = R(3, 9),
          b: any = R(1, 9),
          c: any = R(1, a - 1),
          d: any = R(1, 9);
        return [
          `Réduire ${a}${x} + ${b} − ${c}${x} + ${d}.`,
          [
            s(
              `[[${a}${x}]] + ${b} [[− ${c}${x}]] + ${d}`,
              'Quels termes peut-on regrouper ?',
              [`${a}${x} et −${c}${x}`, `${a}${x} et ${b}`],
              `On cherche les termes qui contiennent ${x}.`
            ),
            s(`[[${a}${x} − ${c}${x}]] = §${x}`, `Combien de ${x} reste-t-il ?`, a - c, `${a} − ${c}`),
            s(`[[${b} + ${d}]] = §`, 'Combien vaut la somme des nombres ?', b + d, `${b} + ${d}`),
            s(
              'Résultat : §',
              "Quelle est l'expression réduite ?",
              [`${poly([a - c, b + d])}`, `${a - c + b + d}${x}`],
              `On ne peut pas ajouter les ${x} et les nombres.`
            )
          ]
        ];
      },
      v: [`3${x} + 2${x} est égal à 5${x}.`, `${x} + ${x} est égal à 2${x}.`, `${x} × ${x} est égal à ${x}<sup>2</sup>.`],
      f: [
        [`3${x} + 2 est égal à 5${x}.`, `On ne peut pas ajouter 3${x} et 2.`],
        [`${x} + ${x} est égal à ${x}<sup>2</sup>.`, `${x} + ${x} = 2${x}`],
        [`5${x} − ${x} est égal à 5.`, `5${x} − ${x} = 4${x}`]
      ],
      r: [
        [`${x} + ${x} + ${x}`, `3${x}`],
        [`${x} × ${x}`, `${x}<sup>2</sup>`],
        [`5${x} − ${x}`, `4${x}`],
        [`2 × 3${x}`, `6${x}`]
      ],
      o: [`Repérer les termes en ${x} et les nombres`, `Regrouper les termes en ${x}`, 'Regrouper les nombres', "Écrire l'expression réduite"]
    },
    developper: {
      p: () => {
        const k: any = R(2, 8),
          a: any = R(2, 5),
          b: any = R(2, 9);
        return [
          `Développer ${k}(${a}${x} + ${b}).`,
          [
            s(
              `[[${k}]]([[${a}${x}]] + [[${b}]])`,
              `Par quoi multiplie-t-on le nombre ${k} ?`,
              ['par chaque terme de la parenthèse', 'par le premier terme seulement'],
              "Aucun terme n'est oublié."
            ),
            s(`[[${k} × ${a}${x}]] = §${x}`, `Combien de ${x} obtient-on ?`, k * a, `${k} × ${a}`),
            s(`[[${k} × ${b}]] = §`, 'Combien vaut le second produit ?', k * b, `${k} × ${b}`),
            s('Résultat : §', 'Quelle est la forme développée ?', [poly([k * a, k * b]), poly([k * a, b])], 'On ajoute les deux produits.')
          ]
        ];
      },
      v: [`3(${x} + 2) est égal à 3${x} + 6.`, "Factoriser, c'est transformer une somme en produit.", `5${x} + 10 est égal à 5(${x} + 2).`],
      f: [
        [`3(${x} + 2) est égal à 3${x} + 2.`, `Le 3 multiplie aussi le 2 : 3${x} + 6`],
        ["Développer, c'est transformer une somme en produit.", "C'est l'inverse : on transforme un produit en somme."],
        [`2(${x} − 5) est égal à 2${x} + 10.`, `2 × (−5) = −10, donc 2${x} − 10`]
      ],
      r: [
        [`2(${x} + 3)`, `2${x} + 6`],
        [`3(${x} + 2)`, `3${x} + 6`],
        [`2(${x} − 3)`, `2${x} − 6`],
        [`6(${x} + 1)`, `6${x} + 6`]
      ]
    },
    equations: {
      p: () => {
        const a: any = R(2, 8),
          v: any = R(2, 9),
          b: any = R(1, 12);
        return [
          `Résoudre ${a}${x} + ${b} = ${a * v + b}.`,
          [
            s(
              `${a}${x} [[+ ${b}]] = ${a * v + b}`,
              `Comment faire disparaître + ${b} ?`,
              [`soustraire ${b} des deux côtés`, `ajouter ${b} des deux côtés`],
              "On fait l'opération contraire."
            ),
            s(`${a}${x} = [[${a * v + b} − ${b}]] = §`, 'Que vaut le membre de droite ?', a * v, `${a * v + b} − ${b}`),
            s(`[[${a}]]${x} = ${a * v}`, `Comment obtenir ${x} tout seul ?`, [`diviser par ${a}`, `soustraire ${a}`], `${a}${x} veut dire ${a} × ${x}.`),
            s(`${x} = ${FR(a * v, `[[${a}]]`)} = §`, `Quelle est la valeur de ${x} ?`, v, `${a} fois combien donne ${a * v} ?`),
            s(`${a} × ${v} + ${b} = §`, `Vérifier : que trouve-t-on en remplaçant ${x} par ${v} ?`, a * v + b, 'On doit retrouver le membre de droite.')
          ]
        ];
      },
      v: [`4 est solution de 2${x} + 1 = 9.`, 'On peut ajouter le même nombre aux deux membres.', `${x} + 5 = 12 a pour solution 7.`],
      f: [
        [`3${x} = 12 a pour solution 9.`, `${x} = ${FR(12, 3)} = 4`],
        [`Pour résoudre ${x} − 3 = 10, on soustrait 3.`, `On ajoute 3 : ${x} = 13`],
        ["On peut diviser un seul membre d'une équation.", 'Les deux membres de l’équation doivent être divisés par le même nombre.']
      ],
      r: [
        [`${x} + 3 = 10`, `${x} = 7`],
        [`2${x} = 10`, `${x} = 5`],
        [`${x} − 3 = 10`, `${x} = 13`],
        [`2${x} + 4 = 10`, `${x} = 3`]
      ],
      o: [`Isoler le terme en ${x}`, `Diviser par le nombre placé devant ${x}`, 'Écrire la solution', "Vérifier en remplaçant dans l'équation"]
    },
    aires: {
      p: () => {
        const b: any = R(3, 9) * 2,
          h: any = R(3, 9);
        return [
          `Calculer l'aire d'un triangle de base ${b} cm et de hauteur ${h} cm.`,
          [
            s('Aire = §', 'Quelle formule utilise-t-on ?', [FR('base × hauteur', 2), 'base × hauteur', 'base + hauteur'], "C'est la moitié d'un rectangle."),
            s(`base × hauteur = [[${b} × ${h}]] = §`, 'Combien vaut ce produit ?', b * h, `${b} × ${h}`),
            s(`${FR(`[[${b * h}]]`, 2)} = §`, "Quelle est l'aire ?", (b * h) / 2, 'On divise par 2.'),
            s(`${(b * h) / 2} §`, "Dans quelle unité s'exprime cette aire ?", ['cm²', 'cm', 'cm³'], 'Une aire se mesure avec des carrés.')
          ]
        ];
      },
      v: ["L'aire d'un rectangle de 5 cm sur 3 cm est 15 cm².", "L'aire d'un disque de rayon 1 cm est égale à π cm².", "Une aire peut s'exprimer en m²."],
      f: [
        ["L'aire d'un triangle est base × hauteur.", 'Il faut encore diviser par 2.'],
        ['Un carré de côté 4 cm a une aire de 8 cm².', '4 × 4 = 16 cm²'],
        ["L'aire d'un disque est π × diamètre.", "π × diamètre donne le périmètre. L'aire est π × rayon²."]
      ],
      r: [
        ["aire d'un rectangle", 'longueur × largeur'],
        ["aire d'un triangle", FR('base × hauteur', 2)],
        ["aire d'un disque", 'π × rayon<sup>2</sup>'],
        ["périmètre d'un cercle", 'π × diamètre']
      ]
    },
    pythagore: {
      p: () => {
        const [a, b, c]: any = pick([
          [3, 4, 5],
          [6, 8, 10],
          [5, 12, 13],
          [9, 12, 15],
          [8, 15, 17]
        ]);
        return [
          `Le triangle ABC est rectangle en B, avec AB = ${a} cm et BC = ${b} cm. Calculer AC.${triFig({ a: a + ' cm', b: b + ' cm', c: '?', angle: '', names: ['A', 'B', 'C'] })}`,
          [
            s("Le côté opposé à [[l'angle droit B]] est §", "Quel côté est l'hypoténuse ?", ['[AC]', '[AB]', '[BC]'], "C'est le côté qui ne touche pas B."),
            s(
              'AC<sup>2</sup> = §',
              'Quelle égalité écrit-on ?',
              ['AB<sup>2</sup> + BC<sup>2</sup>', 'AB<sup>2</sup> − BC<sup>2</sup>'],
              "On cherche l'hypoténuse : on ajoute."
            ),
            s(`[[${a}<sup>2</sup>]] = §`, `Combien vaut ${a} au carré ?`, a * a, `${a} × ${a}`),
            s(`[[${b}<sup>2</sup>]] = §`, `Combien vaut ${b} au carré ?`, b * b, `${b} × ${b}`),
            s(`AC<sup>2</sup> = [[${a * a} + ${b * b}]] = §`, 'Quelle est la somme ?', c * c, 'On ajoute les deux carrés.'),
            s(`AC = ${RAC(`[[${c * c}]]`)} = § cm`, 'Quelle est la longueur AC ?', c, `Quel nombre positif multiplié par lui-même donne ${c * c} ?`)
          ]
        ];
      },
      v: [
        "L'hypoténuse est le plus long côté du triangle rectangle.",
        "Le théorème de Pythagore s'utilise dans un triangle rectangle.",
        'Un triangle de côtés 6, 8 et 10 est rectangle.'
      ],
      f: [
        ["L'hypoténuse est un côté de l'angle droit.", "Elle est en face de l'angle droit."],
        ['Si AB² = 25, alors AB = 12,5.', `AB = ${RAC(25)} = 5`],
        ["Pour trouver un côté de l'angle droit, on ajoute les deux carrés connus.", 'On soustrait : hypoténuse² − autre côté².']
      ],
      r: [
        ['hypoténuse', "côté opposé à l'angle droit"],
        [RAC(36), '6'],
        ["chercher l'hypoténuse", 'ajouter les carrés'],
        ["chercher un côté de l'angle droit", 'soustraire les carrés']
      ],
      o: [
        'Vérifier que le triangle est rectangle',
        "Repérer l'hypoténuse",
        "Écrire l'égalité de Pythagore",
        'Remplacer par les longueurs',
        'Calculer la racine carrée'
      ]
    },
    volumes: {
      p: () => {
        const a: any = R(3, 9),
          b: any = R(2, 6),
          h: any = R(2, 9);
        return [
          `Calculer le volume d'un pavé droit de longueur ${a} cm, de largeur ${b} cm et de hauteur ${h} cm.`,
          [
            s(`Base : [[${a} × ${b}]] = § cm²`, "Quelle est l'aire de la base ?", a * b, 'La base est un rectangle.'),
            s(`Volume : [[${a * b}]] × [[${h}]] = §`, 'Que trouve-t-on en multipliant par la hauteur ?', a * b * h, `${a * b} × ${h}`),
            s(`${a * b * h} §`, "Dans quelle unité s'exprime ce volume ?", ['cm³', 'cm²', 'cm'], 'On compte des petits cubes.')
          ]
        ];
      },
      v: ['Un cube de côté 2 cm a un volume de 8 cm³.', "Le volume d'un cylindre est aire de la base × hauteur.", "Un volume peut s'exprimer en m³."],
      f: [
        ['Un cube de côté 3 cm a un volume de 9 cm³.', '3 × 3 × 3 = 27 cm³'],
        ["Si on double la hauteur d'un pavé, son volume ne change pas.", 'Le volume double aussi.'],
        ["La base d'un cylindre est un rectangle.", "C'est un disque."]
      ],
      r: [
        ['pavé droit', 'longueur × largeur × hauteur'],
        ['cube', 'côté × côté × côté'],
        ['cylindre', 'π × rayon<sup>2</sup> × hauteur'],
        ["aire d'un disque", 'π × rayon<sup>2</sup>']
      ],
      o: ['Reconnaître la base du solide', "Calculer l'aire de la base", 'Multiplier par la hauteur', "Écrire l'unité de volume"]
    },
    moyenne: {
      p: () => {
        const e: any = pick([4, 5]),
          m: any = R(8, 15),
          v: any = moySerie(e, 5, 20),
          t: any = sum(v);
        return [
          `Calculer la moyenne de la série : ${v.join(' ; ')}.`,
          [
            s(`[[${v.join(' + ')}]] = §`, 'Quelle est la somme des valeurs ?', t, 'On ajoute toutes les valeurs, sans en oublier.'),
            s(`${v.map((z?: any) => `[[${z}]]`).join(' ; ')} : § valeurs`, 'Combien y a-t-il de valeurs ?', e, 'On compte les nombres de la liste.'),
            s(`${FR(`[[${t}]]`, `[[${e}]]`)} = §`, 'Quelle est la moyenne ?', rnd(t / e, 4), 'somme divisée par nombre de valeurs')
          ]
        ];
      },
      v: [
        'La moyenne de 10 et 14 est 12.',
        'La moyenne est toujours comprise entre la plus petite et la plus grande valeur.',
        'La moyenne peut être un nombre décimal.'
      ],
      f: [
        ['La moyenne est toujours une valeur de la série.', 'La moyenne de 1 et 2 est 1,5.'],
        ['Pour calculer la moyenne, il faut ranger les valeurs.', "C'est utile pour la médiane. Ici, il suffit d'ajouter."],
        ['Une note de 0 ne compte pas dans la moyenne.', 'Elle compte : le nombre de notes augmente.']
      ],
      r: [
        ['moyenne de 4 et 6', '5'],
        ['moyenne de 10 et 20', '15'],
        ['moyenne de 0 et 8', '4'],
        ['moyenne de 7, 7 et 7', '7']
      ],
      o: ['Ajouter toutes les valeurs', 'Compter les valeurs', 'Diviser la somme par le nombre de valeurs']
    },
    mediane: {
      p: () => {
        const pair: any = alea() < 0.5,
          k: any = pair ? 6 : 5;
        let v: any;
        do v = Array.from({ length: k }, () => R(3, 20));
        while (new Set(v).size < k);
        const t: any = v.slice().sort((a?: any, b?: any) => a - b),
          a: any = t[k / 2 - 1],
          b: any = t[k / 2],
          m: any = pair ? (a + b) / 2 : t[2];
        return [
          `Déterminer la médiane de la série : ${v.join(' ; ')}.`,
          [
            s(
              `§`,
              'Quelle est la série rangée ?',
              [t.join(' ; '), v.join() === t.join() ? t.slice().reverse().join(' ; ') : v.join(' ; ')],
              'Du plus petit au plus grand'
            ),
            s(`Il y a § valeurs`, 'Combien y a-t-il de valeurs ?', k, 'On les compte.'),
            ...(pair
              ? [
                  s(
                    `${t.map((z?: any, i?: any) => (i === 2 || i === 3 ? `[[${z}]]` : z)).join(' ; ')} : la médiane est entre les deux valeurs du milieu. ${FR(`${a} + ${b}`, 2)} = §`,
                    'Quelle est la médiane ?',
                    m,
                    'On prend le nombre situé au milieu de ces deux valeurs.'
                  )
                ]
              : [
                  s(
                    `${t.map((z?: any, i?: any) => (i === 2 ? `[[${z}]]` : z)).join(' ; ')} : la médiane est §`,
                    'Quelle est la médiane ?',
                    m,
                    'Il y a 2 valeurs avant et 2 valeurs après.'
                  )
                ])
          ]
        ];
      },
      v: ['La médiane de 3 ; 5 ; 9 est 5.', "L'étendue de 4 ; 7 ; 12 est 8.", 'On range les valeurs avant de chercher la médiane.'],
      f: [
        ['La médiane de 9 ; 2 ; 5 est 2.', "On range d'abord : 2 ; 5 ; 9. La médiane est 5."],
        ['La médiane est toujours égale à la moyenne.', 'Pour 1 ; 2 ; 9, la médiane est 2 et la moyenne est 4.'],
        ["L'étendue est la plus grande valeur.", "C'est la plus grande valeur moins la plus petite."]
      ],
      r: [
        ['médiane', 'valeur du milieu de la série rangée'],
        ['étendue', 'plus grande valeur − plus petite valeur'],
        ['moyenne', 'partage égal du total'],
        ['effectif', 'nombre de fois où une valeur apparaît']
      ],
      o: ["Ranger les valeurs dans l'ordre croissant", 'Compter les valeurs', 'Chercher la valeur du milieu']
    },
    probas: {
      p: () => {
        const r: any = R(1, 5),
          v: any = R(1, 5),
          b: any = R(1, 5),
          t: any = r + v + b;
        return [
          `Un sac contient ${r} jeton${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''}, ${v} vert${v > 1 ? 's' : ''} et ${b} bleu${b > 1 ? 's' : ''}. Calculer la probabilité de tirer un jeton vert.`,
          [
            s(`[[${r} + ${v} + ${b}]] = §`, 'Combien y a-t-il de jetons en tout ?', t, 'On ajoute les trois couleurs.'),
            s(`Cas favorables : §`, 'Combien y a-t-il de jetons verts ?', v, "Lire l'énoncé."),
            s(
              'P(vert) = §',
              'Quelle est la probabilité ?',
              [FR(v, t), FR(t, v), FR(v, r + b)].filter((z?: any, i?: any, l?: any) => l.indexOf(z) === i),
              'cas favorables en haut, total en bas'
            )
          ]
        ];
      },
      v: [
        'Une probabilité est comprise entre 0 et 1.',
        `La probabilité d'obtenir 6 avec un dé équilibré est ${FR(1, 6)}.`,
        'Un événement impossible a pour probabilité 0.'
      ],
      f: [
        ['Une probabilité peut être égale à 1,5.', 'Elle ne dépasse jamais 1.'],
        ['Après trois « pile », une pièce équilibrée a plus de chances de donner « face ».', `La probabilité reste ${FR(1, 2)} : la pièce n'a pas de mémoire.`],
        [`Avec un dé équilibré, la probabilité d'un nombre pair est ${FR(1, 6)}.`, `Il y a 3 nombres pairs : ${FR(3, 6)} = ${FR(1, 2)}`]
      ],
      r: [
        ['événement certain', '1'],
        ['événement impossible', '0'],
        ['une chance sur deux', '0,5'],
        ['une chance sur quatre', '0,25']
      ],
      o: ['Compter toutes les issues', 'Compter les issues favorables', 'Écrire la fraction', 'Simplifier la fraction si possible']
    },
    fonctions: {
      p: () => {
        const a: any = R(2, 6),
          b: any = R(1, 9),
          v: any = pick([-3, -2, 2, 3, 4, 5]);
        return [
          `On donne ${f}(${x}) = ${a}${x} + ${b}. Calculer l'image de ${nf(v)}.`,
          [
            s(`${f}([[${x}]]) = ${a}[[${x}]] + ${b} : on remplace ${x} par §`, `Par quel nombre remplace-t-on ${x} ?`, v, "On cherche l'image de ce nombre."),
            s(`${f}(${nf(v)}) = [[${a} × ${par(v)}]] + ${b} = § + ${b}`, 'Combien vaut la multiplication ?', a * v, `${a} × ${par(v)}`),
            s(`${f}(${nf(v)}) = [[${nf(a * v)} + ${b}]] = §`, "Quelle est l'image ?", a * v + b, "On termine par l'addition."),
            s(
              `L'image de ${nf(v)} est ${nf(a * v + b)}, donc ${nf(v)} est § de ${nf(a * v + b)}.`,
              'Quel mot complète la phrase ?',
              ['un antécédent', "l'image"],
              "C'est le nombre de départ."
            )
          ]
        ];
      },
      v: [`Si ${f}(3) = 7, alors l'image de 3 est 7.`, `Si ${f}(3) = 7, alors 3 est un antécédent de 7.`, `Pour ${f}(${x}) = 2${x}, l'image de 5 est 10.`],
      f: [
        [`Si ${f}(2) = 9, alors l'image de 9 est 2.`, "C'est le contraire : l'image de 2 est 9."],
        [`${f}(4) veut dire ${f} × 4.`, `${f}(4) est l'image de 4 par la fonction ${f}.`],
        [`Pour ${f}(${x}) = ${x} + 3, l'antécédent de 10 est 13.`, "L'antécédent de 10 est 7, car 7 + 3 = 10."]
      ],
      r: [
        ['image de 2 par 3' + x, '6'],
        ['image de 2 par ' + x + ' + 3', '5'],
        ['image de 2 par ' + x + '<sup>2</sup>', '4'],
        ['antécédent de 6 par ' + x + ' + 5', '1']
      ],
      o: [
        `Repérer le nombre qui remplace ${x}`,
        `Écrire le calcul avec ce nombre à la place de ${x}`,
        'Faire les multiplications',
        'Faire les additions et conclure'
      ]
    }
  });
})();
