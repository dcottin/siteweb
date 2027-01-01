/* Contenu migré depuis Maths en série (src/nomi3.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea } from '../../engine/random';
import { fg, X, N, br } from '../runtime';
import { oN, eg, croise, v4 } from '../probas/outils';
import { MN, C } from '../notions/petits';
import { nf, R, pick, shuffle, rnd } from './content';
import { repere, ln } from './figures';
import { tt, K } from './film';
import { sum } from './brevet';
/* =================== SECONDE (et notions communes au collège) : petits exercices à plusieurs questions =================== */
{
  const pp: any = (v?: any) => (v < 0 ? `(${nf(v)})` : nf(v)),
    sg: any = (v?: any) => (v < 0 ? `− ${nf(-v)}` : `+ ${nf(v)}`),
    D: any = (t?: any) => `<div class="don">${t}</div>`,
    SV_: any = ['croissante', 'décroissante', 'constante'];
  const cx: any = (a?: any, v: any = '_x') => (a === 1 ? v : a === -1 ? `−${v}` : `${nf(a)}${v}`),
    tri_: any = (L?: any) => [...L].sort((a?: any, b?: any) => a - b),
    dif: any = (n?: any, a?: any, b?: any) => {
      const L: any = [];
      while (L.length < n) {
        const v: any = R(a, b);
        if (!L.includes(v)) L.push(v);
      }
      return L;
    };
  const ligne: any = (pts?: any, o: any = {}) =>
    repere({
      x0: 0,
      x1: Math.max(...pts.map((p?: any) => p[0])) + 1,
      y0: 0,
      y1: Math.max(...pts.map((p?: any) => p[1])) + 1,
      u: 26,
      pts: pts.map((p?: any) => [...p, '']),
      lines: [{ p: pts, c: '#5B4BDB' }],
      ...o
    }).html;
  const triF: any = (a?: any, b?: any, c?: any, S: any = 'ABC') =>
    fg(
      150,
      `<path d="M70 124H230V28Z" fill="#EEF0FF" stroke="#5B4BDB" stroke-width="3" stroke-linejoin="round"/><path d="M216 124V110H230" fill="none" stroke="#5B4BDB" stroke-width="2"/>` +
        tt(58, 140, S[0], K[0], 16) +
        tt(242, 140, S[1], K[0], 16) +
        tt(242, 24, S[2], K[0], 16) +
        tt(150, 144, a, K[3], 15) +
        tt(266, 82, b, K[3], 15) +
        tt(128, 68, c, K[3], 15),
      `Triangle ${S} rectangle en ${S[1]}`
    );

  MN(
    'priorites',
    () => {
      const [a, b, c, d]: any = [R(10, 20), R(2, 5), R(3, 6), R(2, 9)];
      return [
        `On s'intéresse au calcul suivant :${D(`A = ${a + b * c} − ${b} × ${c} + ${d}`)}`,
        X(
          "Faire d'abord l'opération prioritaire.",
          (f?: any) => [`${b} × ${c} = ${f(b * c)}`],
          "La multiplication est prioritaire sur l'addition et la soustraction."
        ),
        X('Terminer le calcul, de gauche à droite.', (f?: any) => [`${a + b * c} − ${b * c} = ${f(a)}`, `A = ${f(a + d)}`], `${a} + ${d} = ${a + d}`),
        N(`Calculer (${a} − ${b}) × ${c}.`, (a - b) * c, `On commence par la parenthèse : ${a - b} × ${c} = ${(a - b) * c}`)
      ];
    },
    () => {
      const [c, s, g]: any = [R(2, 4), R(2, 3), R(5, 9)],
        p: any = R(12, 19);
      return [
        `Une famille achète ${c} cahiers à ${s} € et un sac à ${p} €. Elle paie avec un billet de 50 €.`,
        C(
          'Quel calcul donne la monnaie rendue ?',
          `50 − (${c} × ${s} + ${p})`,
          [`50 − ${c} × ${s} + ${p}`, `(50 − ${c}) × ${s} + ${p}`, `50 − (${c} + ${s} + ${p})`],
          'On soustrait la dépense totale de 50.'
        ),
        X(
          'Calculer la dépense, puis la monnaie.',
          (f?: any) => [`Dépense : ${f(c * s + p)} €`, `Monnaie : ${f(50 - c * s - p)} €`],
          br(`${c} × ${s} + ${p} = ${c * s + p}`, `50 − ${c * s + p} = ${50 - c * s - p}`)
        ),
        N(
          `Une personne écrit 50 − ${c} × ${s} + ${p} sans parenthèses. Calculer le résultat de cette expression.`,
          50 - c * s + p,
          `50 − ${c * s} + ${p} = ${50 - c * s + p}. Ce résultat ne correspond pas à la situation.`
        )
      ];
    },
    () => {
      const [a, b, c, d]: any = [R(2, 5), R(3, 8), R(2, 6), R(2, 4)],
        n: any = d * R(4, 7);
      return [
        'Il faut calculer trois expressions en respectant les priorités.',
        X(
          `Calculer A = ${a} × (${b} + ${c}) − ${d}.`,
          (f?: any) => [`Parenthèse : ${f(b + c)}`, `Produit : ${f(a * (b + c))}`, `A = ${f(a * (b + c) - d)}`],
          `${a} × ${b + c} − ${d} = ${a * (b + c) - d}`
        ),
        X(
          `Calculer B = {${n * 2 - c} + ${c}|${d}}.`,
          (f?: any) => [`Numérateur : ${f(n * 2)}`, `B = ${f((n * 2) / d)}`],
          'Le trait de fraction joue le rôle de parenthèses.'
        ),
        C(
          `Où placer des parenthèses pour que ${b} + ${c} × ${a} soit égal à ${(b + c) * a} ?`,
          `(${b} + ${c}) × ${a}`,
          [`${b} + (${c} × ${a})`, `(${b} + ${c} × ${a})`, `${b} + ${c} × (${a})`],
          `${b + c} × ${a} = ${(b + c) * a}`
        )
      ];
    }
  );

  MN(
    'frac_quant',
    () => {
      const n: any = pick([24, 36, 60, 120]);
      return [
        `Un collège organise une sortie avec ${n} élèves.`,
        X(
          'Calculer des fractions simples de ce nombre.',
          (f?: any) => [`La moitié : ${f(n / 2)} élèves`, `Le tiers : ${f(n / 3)} élèves`, `Le quart : ${f(n / 4)} élèves`],
          'On divise par 2, par 3 ou par 4.'
        ),
        X(
          'Les {3|4} des élèves viennent en bus.',
          (f?: any) => [`{1|4} de ${n} = ${f(n / 4)}`, `{3|4} de ${n} = ${f((3 * n) / 4)}`],
          `3 × ${n / 4} = ${(3 * n) / 4}`
        ),
        N("Calculer le nombre d'élèves qui ne viennent pas en bus.", n / 4, `${n} − ${(3 * n) / 4} = ${n / 4}`)
      ];
    },
    () => {
      const n: any = pick([200, 400, 600]),
        p: any = pick([10, 20]),
        q: any = pick([25, 50]);
      return [
        `Une médiathèque possède ${n} films. ${p} % sont des documentaires, ${q} % sont des comédies et les autres sont des films d'action.`,
        X(
          'Calculer le nombre de documentaires et de comédies.',
          (f?: any) => [`Documentaires : ${f((n * p) / 100)}`, `Comédies : ${f((n * q) / 100)}`],
          br(`${p} % de ${n} = ${(n * p) / 100}`, `${q} % de ${n} = ${(n * q) / 100}`)
        ),
        X(
          "Calculer le nombre de films d'action.",
          (f?: any) => [`${n} − ${(n * p) / 100} − ${(n * q) / 100} = ${f((n * (100 - p - q)) / 100)}`],
          'On soustrait les deux autres catégories.'
        ),
        N("Calculer le pourcentage de films d'action.", 100 - p - q, `100 − ${p} − ${q} = ${100 - p - q}`),
        C(
          `Quelle fraction de la collection représentent les comédies ?`,
          q === 25 ? '{1|4}' : '{1|2}',
          [q === 25 ? '{1|2}' : '{1|4}', '{1|5}', '{3|4}'],
          `${q} % = {${q}|100}`
        )
      ];
    },
    () => {
      const n: any = pick([60, 120, 180]),
        a: any = n / 3,
        b: any = ((n - a) * 3) / 4;
      return [
        `Une cuve contient ${n} L d'eau de pluie. On utilise {1|3} de cette eau pour le jardin, puis {3|4} du reste pour nettoyer une terrasse.`,
        X(
          'Calculer la quantité utilisée pour le jardin et le reste.',
          (f?: any) => [`Jardin : ${f(a)} L`, `Reste : ${f(n - a)} L`],
          br(`{${n}|3} = ${a}`, `${n} − ${a} = ${n - a}`)
        ),
        C(
          'De quelle quantité faut-il prendre les {3|4} ?',
          `Du reste, ${n - a} L`,
          [`De la cuve pleine, ${n} L`, `De l'eau du jardin, ${a} L`, 'De 1 L'],
          "L'énoncé dit : les {3|4} du reste."
        ),
        X(
          'Calculer la quantité utilisée pour la terrasse et la quantité finale.',
          (f?: any) => [`Terrasse : ${f(b)} L`, `Quantité finale : ${f(n - a - b)} L`],
          br(`3 × {${n - a}|4} = ${b}`, `${n - a} − ${b} = ${n - a - b}`)
        ),
        X('Écrire la quantité finale comme une fraction de la cuve pleine.', (f?: any) => [`{${n - a - b}|${n}} = {1|${f(6)}}`], `${n} = 6 × ${n / 6}`)
      ];
    }
  );

  MN(
    'frac_simpl',
    () => {
      const [a, b]: any = pick([
          [2, 3],
          [3, 4],
          [2, 5],
          [3, 5],
          [5, 6]
        ]),
        k: any = pick([2, 3, 5]),
        m: any = pick([4, 6]);
      return [
        `On travaille avec la fraction {${a * k}|${b * k}}.`,
        X(
          'Simplifier cette fraction.',
          (f?: any) => [`{${a * k} ÷ ${k}|${b * k} ÷ ${k}} = {${f(a)}|${f(b)}}`.replace(/ ÷ /g, ' : ')],
          `On divise le numérateur et le dénominateur par ${k}.`
        ),
        X(
          'Écrire une fraction égale avec un autre dénominateur.',
          (f?: any) => [`{${a}|${b}} = {${f(a * m)}|${b * m}}`],
          `On multiplie les deux nombres par ${m}.`
        ),
        C(
          "Quelle fraction n'est pas égale aux autres ?",
          `{${a + 1}|${b + 1}}`,
          [`{${a}|${b}}`, `{${2 * a}|${2 * b}}`, `{${10 * a}|${10 * b}}`],
          'Ajouter le même nombre en haut et en bas change la fraction.'
        )
      ];
    },
    () => {
      const [a, b, g]: any = pick([
          [3, 4, 12],
          [2, 3, 15],
          [3, 5, 12],
          [2, 5, 18],
          [5, 6, 12]
        ]),
        A: any = a * g,
        B: any = b * g;
      return [
        `Dans un lycée, ${A} élèves sur ${B} ont répondu à une enquête.`,
        X(
          'Écrire la fraction des élèves qui ont répondu, puis la simplifier.',
          (f?: any) => [`{${f(A)}|${f(B)}} = {${f(a)}|${f(b)}}`],
          `On divise les deux nombres par ${g}. La fraction obtenue est irréductible.`
        ),
        X("Donner la fraction des élèves qui n'ont pas répondu.", (f?: any) => [`{${f(b - a)}|${b}}`], `{${b}|${b}} − {${a}|${b}} = {${b - a}|${b}}`),
        X(
          "Écrire la première fraction en pourcentage. Arrondir à l'unité.",
          (f?: any) => [`{${a}|${b}} ${(100 * a) % b ? '≈' : '='} ${f(Math.round((100 * a) / b))} %`],
          `On calcule la valeur décimale de {${a}|${b}}, puis on multiplie par 100.`
        )
      ];
    },
    () => {
      const L: any = shuffle([
          ['A', 18, 24, 3, 4],
          ['B', 20, 30, 2, 3],
          ['C', 15, 25, 3, 5],
          ['D', 35, 42, 5, 6]
        ]).slice(0, 3),
        S: any = [...L].sort((x?: any, y?: any) => x[3] / x[4] - y[3] / y[4]);
      return [
        `Trois élèves tirent des paniers. Voici leurs réussites :${D(L.map((z?: any) => `Élève ${z[0]} : ${z[1]} paniers sur ${z[2]} tirs`).join('<br>'))}`,
        X(
          "Écrire chaque résultat sous la forme d'une fraction irréductible.",
          (f?: any) => L.map((z?: any) => `Élève ${z[0]} : {${z[1]}|${z[2]}} = {${f(z[3])}|${f(z[4])}}`),
          'On divise le numérateur et le dénominateur par le même nombre.'
        ),
        X(
          'Écrire ces fractions avec le dénominateur 60.',
          (f?: any) => L.map((z?: any) => `{${z[3]}|${z[4]}} = {${f((60 * z[3]) / z[4])}|60}`),
          'On multiplie les deux nombres de la fraction irréductible par le même nombre.'
        ),
        X(
          'Comparer les élèves.',
          (f?: any) => [
            `La meilleure réussite est celle de l'élève ${oN(
              f,
              S[2][0],
              L.map((z?: any) => z[0])
            )}.`,
            `La plus faible est celle de l'élève ${oN(
              f,
              S[0][0],
              L.map((z?: any) => z[0])
            )}.`
          ],
          'Avec le même dénominateur, on compare les numérateurs.'
        )
      ];
    }
  );

  MN(
    'frac_add',
    () => {
      const [b, k]: any = pick([
          [3, 2],
          [4, 2],
          [5, 2],
          [2, 4],
          [3, 3]
        ]),
        a: any = R(1, b - 1),
        c: any = 1,
        B: any = b * k;
      return [
        `On considère les fractions {${a}|${b}} et {${c}|${B}}.`,
        X(
          'Mettre la première fraction au même dénominateur que la seconde.',
          (f?: any) => [`{${a}|${b}} = {${f(a * k)}|${B}}`],
          `On multiplie les deux nombres par ${k}.`
        ),
        X(
          'Calculer la somme.',
          (f?: any) => [`{${a}|${b}} + {${c}|${B}} = {${f(a * k + c)}|${f(B)}}`],
          'On ajoute les numérateurs et on garde le dénominateur.'
        ),
        X(
          'Calculer le produit.',
          (f?: any) => [`{${a}|${b}} × {${c}|${B}} = {${f(a * c)}|${f(b * B)}}`],
          'On multiplie les numérateurs entre eux et les dénominateurs entre eux.'
        )
      ];
    },
    () => {
      const [a, b, c, d, m]: any = pick([
          [1, 2, 1, 3, 6],
          [1, 3, 1, 4, 12],
          [2, 5, 1, 2, 10],
          [1, 4, 2, 5, 20]
        ]),
        A: any = (a * m) / b,
        C_: any = (c * m) / d;
      return [
        `Une personne lit {${a}|${b}} d'un roman le samedi et {${c}|${d}} de ce roman le dimanche.`,
        X(
          'Mettre les deux fractions au même dénominateur.',
          (f?: any) => [`{${a}|${b}} = {${f(A)}|${m}}`, `{${c}|${d}} = {${f(C_)}|${m}}`],
          `${m} est un multiple de ${b} et de ${d}.`
        ),
        X(
          'Calculer la fraction du roman lue pendant le week-end.',
          (f?: any) => [`{${A}|${m}} + {${C_}|${m}} = {${f(A + C_)}|${m}}`],
          'On ajoute les numérateurs.'
        ),
        X(
          'Calculer la fraction qui reste à lire.',
          (f?: any) => [`{${m}|${m}} − {${A + C_}|${m}} = {${f(m - A - C_)}|${m}}`],
          'Le roman entier correspond à 1.'
        ),
        N(
          `Le roman a ${m * 20} pages. Calculer le nombre de pages qui restent à lire.`,
          (m - A - C_) * 20,
          `${m - A - C_} × {${m * 20}|${m}} = ${(m - A - C_) * 20}`
        )
      ];
    },
    () => {
      const L: any = pick([60, 120]);
      return [
        `Un terrain de ${L * 10} m² est partagé. Les {2|3} sont occupés par un potager. Les {3|4} du potager sont plantés de légumes. Le reste du potager est planté de fraises.`,
        X(
          'Calculer la fraction du terrain occupée par les légumes.',
          (f?: any) => [`{3|4} × {2|3} = {${f(6)}|${f(12)}}`, `Cette fraction est égale à {1|${f(2)}}.`],
          "Prendre les {3|4} des {2|3}, c'est multiplier les deux fractions."
        ),
        X(
          'Calculer la fraction du terrain occupée par les fraises.',
          (f?: any) => [`{2|3} − {1|2} = {${f(4)}|6} − {${f(3)}|6} = {${f(1)}|6}`],
          'On met les fractions au même dénominateur.'
        ),
        X(
          'Calculer les aires.',
          (f?: any) => [`Légumes : ${f(L * 5)} m²`, `Fraises : ${f((L * 10) / 6)} m²`],
          br(`{${L * 10}|2} = ${L * 5}`, `{${L * 10}|6} = ${(L * 10) / 6}`)
        ),
        C("Quelle fraction du terrain n'est pas un potager ?", '{1|3}', ['{1|2}', '{1|4}', '{2|3}'], '1 − {2|3} = {1|3}')
      ];
    }
  );

  MN(
    'puissances',
    () => {
      const a: any = R(2, 5),
        n: any = R(3, 6),
        m: any = R(2, 4);
      return [
        'On travaille avec des puissances.',
        X(
          'Calculer des puissances.',
          (f?: any) => [`${a}^{2} = ${f(a * a)}`, `${a}^{3} = ${f(a ** 3)}`, `${a}^{0} = ${f(1)}`],
          br(`${a} × ${a} = ${a * a}`, `${a} × ${a} × ${a} = ${a ** 3}`, "Par définition, une puissance d'exposant 0 est égale à 1.")
        ),
        X(
          "Donner l'écriture décimale.",
          (f?: any) => [`10^{${n}} = ${f(10 ** n)}`, `10^{−${m}} = ${f(10 ** -m)}`],
          `10^{${n}} s'écrit avec un 1 suivi de ${n} zéros. 10^{−${m}} est l'inverse de 10^{${m}}.`
        ),
        X("Trouver l'exposant.", (f?: any) => [`10^{${n}} × 10^{${m}} = 10^{${f(n + m)}}`], 'On ajoute les exposants.')
      ];
    },
    () => {
      const n: any = R(2, 4),
        a: any = pick([2, 3, 5]);
      return [
        `Un clip est partagé sur un réseau. Le premier jour, ${a} personnes le partagent. Chaque jour, le nombre de partages est multiplié par ${a}.`,
        X(
          'Écrire le nombre de partages avec des puissances.',
          (f?: any) => [`Jour 2 : ${a} × ${a} = ${a}^{${f(2)}}`, `Jour 5 : ${a}^{${f(5)}}`],
          `Le nombre de facteurs égaux à ${a} est le numéro du jour.`
        ),
        X(
          'Calculer ces nombres.',
          (f?: any) => [`Jour 2 : ${f(a * a)}`, `Jour 5 : ${f(a ** 5)}`],
          `${a}^{5} = ${Array(5).fill(a).join(' × ')} = ${nf(a ** 5)}`
        ),
        N(
          'Trouver le premier jour où le nombre de partages dépasse 1 000.',
          [...Array(15).keys()].find((k?: any) => a ** k > 1000)!,
          `On compare les puissances de ${a} avec 1 000 : ${a}^{${[...Array(15).keys()].find((k?: any) => a ** k > 1000)!}} = ${nf(a ** [...Array(15).keys()].find((k?: any) => a ** k > 1000)!)}`
        ),
        C(
          `Quelle erreur correspond au calcul ${a}^{5} = ${5 * a} ?`,
          `On a multiplié ${a} par 5`,
          [`On a multiplié ${a} par lui-même cinq fois`, `On a ajouté 5 à ${a}`, `On a calculé 5^{${a}}`],
          `L'exposant indique le nombre de facteurs égaux à ${a}.`
        )
      ];
    },
    () => {
      const a: any = pick([
          [3, 8],
          [2, 8],
          [6, 8]
        ]),
        g: any = pick([4, 5, 8]);
      return [
        `Un disque dur a une capacité de ${g} téraoctets. Un téraoctet vaut 10^{12} octets et un mégaoctet vaut 10^{6} octets.`,
        X('Écrire la capacité avec une puissance de 10.', (f?: any) => [`${g} × 10^{${f(12)}} octets`], 'On remplace un téraoctet par sa valeur.'),
        X(
          'Trouver combien de mégaoctets contient un téraoctet.',
          (f?: any) => [`{10^{12}|10^{6}} = 10^{${f(6)}}`, `Écriture décimale : ${f(1e6)}`],
          'Pour un quotient, on soustrait les exposants.'
        ),
        X(
          'Une photo occupe 4 mégaoctets. Calculer le nombre de photos que peut contenir le disque.',
          (f?: any) => [`Capacité : ${f(g * 1e6)} mégaoctets`, `Nombre de photos : ${f((g * 1e6) / 4)}`],
          `{${nf(g * 1e6)}|4} = ${nf((g * 1e6) / 4)}`
        ),
        C('Quelle écriture est égale à 10^{−3} ?', '{1|1 000}', ['−1 000', '−30', '{1|30}'], "Un exposant négatif donne l'inverse, pas un nombre négatif.")
      ];
    }
  );

  MN(
    'conversions',
    () => {
      const a: any = R(12, 95) / 10,
        b: any = R(15, 95) * 10,
        c: any = R(2, 9) * 25;
      return [
        'Il faut convertir des mesures.',
        X('Convertir les longueurs.', (f?: any) => [`${nf(a)} km = ${f(a * 1000)} m`, `${b} cm = ${f(b / 100)} m`], '1 km = 1 000 m et 1 m = 100 cm'),
        X('Convertir les masses.', (f?: any) => [`${nf(a)} kg = ${f(a * 1000)} g`, `${b} g = ${f(b / 1000)} kg`], '1 kg = 1 000 g'),
        X('Convertir les contenances.', (f?: any) => [`${c} cL = ${f(c / 100)} L`, `${nf(a)} L = ${f(a * 1000)} mL`], '1 L = 100 cL = 1 000 mL')
      ];
    },
    () => {
      const n: any = R(4, 8),
        v: any = pick([25, 20, 15]),
        b: any = pick([1.5, 2]);
      return [
        `Pour un goûter, on prépare ${n * 10} verres de ${v} cL de jus de fruits. Le jus est vendu en bouteilles de ${nf(b)} L.`,
        X(
          'Calculer la quantité de jus nécessaire.',
          (f?: any) => [`En centilitres : ${f(n * 10 * v)} cL`, `En litres : ${f((n * v) / 10)} L`],
          br(`${n * 10} × ${v} = ${n * 10 * v}`, 'On divise par 100 pour passer des centilitres aux litres.')
        ),
        N(
          'Calculer le nombre de bouteilles à acheter.',
          Math.ceil((n * v) / 10 / b),
          `{${nf((n * v) / 10)}|${nf(b)}} ${eg((n * v) / 10 / b)} ${nf(rnd((n * v) / 10 / b, 2))}. On prend l'entier ${((n * v) / 10 / b) % 1 ? 'supérieur' : 'obtenu'}.`
        ),
        N("Convertir la contenance d'une bouteille en centilitres.", b * 100, `${nf(b)} × 100 = ${b * 100}`),
        C(
          'Une personne calcule le nombre de bouteilles en divisant des centilitres par des litres. Quelle est son erreur ?',
          "Les deux mesures n'ont pas la même unité",
          ['Il faut multiplier', 'Il faut ajouter les contenances', "Il n'y a pas d'erreur"],
          "On convertit d'abord dans la même unité."
        )
      ];
    },
    () => {
      const L: any = pick([4, 5, 6]),
        l: any = pick([2, 3]),
        p: any = 1.5,
        V: any = L * l * p;
      return [
        `Une piscine a la forme d'un pavé droit de ${L} m de longueur et ${l} m de largeur. On la remplit sur une hauteur de 150 cm.`,
        X("Calculer le volume d'eau.", (f?: any) => [`Hauteur : ${f(1.5)} m`, `Volume : ${f(V)} m³`], `${L} × ${l} × 1,5 = ${nf(V)}`),
        N('Convertir ce volume en litres.', V * 1000, `1 m³ = 1 000 L, donc ${nf(V)} × 1 000 = ${nf(V * 1000)}`),
        X(
          'Le robinet verse 50 L par minute. Calculer la durée du remplissage.',
          (f?: any) => [`En minutes : ${f(V * 20)}`, `En heures : ${f(V / 3)}`],
          br(`{${nf(V * 1000)}|50} = ${nf(V * 20)}`, `{${nf(V * 20)}|60} = ${nf(V / 3)}`)
        ),
        X("Convertir l'aire du fond.", (f?: any) => [`En m² : ${f(L * l)}`, `En cm² : ${f(L * l * 10000)}`], '1 m² = 100 × 100 cm² = 10 000 cm²')
      ];
    }
  );

  MN(
    'propor',
    () => {
      const p: any = R(2, 6),
        q: any = R(3, 5),
        o: any = dif(2, 6, 12);
      return [
        `Au marché, ${q} kg de pommes coûtent ${p * q} €. Le prix est proportionnel à la masse.`,
        X("Calculer le prix d'un kilogramme.", (f?: any) => [`{${p * q}|${q}} = ${f(p)} €`], 'On divise le prix par la masse.'),
        X(
          'Compléter le tableau.',
          (f?: any) => [croise(o, [['Prix (€)', ...o.map((z?: any) => f(z * p))]], 'Masse (kg)')],
          `On multiplie chaque masse par ${p}.`
        ),
        N(`Calculer la masse achetée avec ${p * 20} €, en kg.`, 20, `{${p * 20}|${p}} = 20`)
      ];
    },
    () => {
      const a: any = pick([4, 6]),
        b: any = pick([10, 15]),
        f0: any = pick([200, 250, 300]),
        l: any = (a / 2) * pick([1, 2]);
      return [
        `Une recette de crêpes pour ${a} personnes demande ${f0} g de farine et ${l} dL de lait. On veut préparer des crêpes pour ${a * 2.5} personnes.`,
        N('Trouver le coefficient de proportionnalité entre les deux nombres de personnes.', 2.5, `{${a * 2.5}|${a}} = 2,5`),
        X(
          'Calculer les quantités nécessaires.',
          (f?: any) => [`Farine : ${f(f0 * 2.5)} g`, `Lait : ${f(l * 2.5)} dL`],
          br(`${f0} × 2,5 = ${f0 * 2.5}`, `${l} × 2,5 = ${nf(l * 2.5)}`)
        ),
        N(
          "Calculer la quantité de farine pour 1 personne, en grammes. Arrondir à l'unité si besoin.",
          Math.round(f0 / a),
          `{${f0}|${a}} ${eg(f0 / a, 0)} ${Math.round(f0 / a)}`
        ),
        C(
          "Quelle situation n'est pas une situation de proportionnalité ?",
          "L'âge et la taille d'un enfant",
          ['Le nombre de crêpes et la quantité de farine', 'La masse de fruits et le prix à payer', 'La durée et la distance à vitesse constante'],
          "La taille ne double pas quand l'âge double."
        )
      ];
    },
    () => {
      const e: any = pick([25000, 50000, 200000]),
        d: any = R(3, 8);
      return [
        `Sur une carte à l'échelle {1|${nf(e)}}, la distance entre deux villages mesure ${d} cm.`,
        X(
          "Interpréter l'échelle.",
          (f?: any) => [`1 cm sur la carte représente ${f(e)} cm en réalité.`, `Cette distance est égale à ${f(e / 100000)} km.`],
          '1 km = 100 000 cm'
        ),
        N('Calculer la distance réelle entre les villages, en km.', (d * e) / 100000, `${d} × ${nf(e / 100000)} = ${nf((d * e) / 100000)}`),
        N(
          'Deux autres villages sont distants de ' + nf((10 * e) / 100000) + ' km. Calculer leur distance sur la carte, en cm.',
          10,
          `{${nf((10 * e) / 100000)}|${nf(e / 100000)}} = 10`
        ),
        C(
          'Sur une carte au 1/10 000, la distance entre les deux premiers villages serait-elle plus grande ?'.replace('au 1/10 000', "à l'échelle {1|10 000}"),
          'Oui, car 1 cm représente une distance réelle plus petite',
          ['Non, car 10 000 est plus petit', 'Non, la distance sur la carte ne change pas', 'Oui, car la distance réelle augmente'],
          'Il faut plus de centimètres pour représenter la même distance réelle.'
        )
      ];
    }
  );

  MN(
    'evolution',
    () => {
      const d: any = pick([50, 80, 200, 400]),
        t: any = pick([10, 20, 25, 50]),
        s: any = pick([1, -1]),
        a: any = d * (1 + (s * t) / 100);
      return [
        `Le prix d'un objet passe de ${d} € à ${nf(a)} €.`,
        X('Calculer la variation absolue.', (f?: any) => [`${nf(a)} − ${d} = ${f(a - d)} €`], "On soustrait la valeur de départ de la valeur d'arrivée."),
        X(
          "Calculer le taux d'évolution.",
          (f?: any) => [`{${f(a - d)}|${f(d)}} = ${f((s * t) / 100)}`, `En pourcentage : ${f(s * t)} %`],
          'On divise par la valeur de départ.'
        ),
        X(
          'Interpréter le résultat.',
          (f?: any) => [`Le prix a ${oN(f, s > 0 ? 'augmenté' : 'diminué', ['augmenté', 'diminué'])} de ${f(t)} %.`],
          s > 0 ? 'Un taux positif correspond à une hausse.' : 'Un taux négatif correspond à une baisse.'
        )
      ];
    },
    () => {
      const A: any = pick([40, 50, 80]),
        B: any = pick([200, 400, 500]),
        k: any = pick([10, 20]);
      return [
        `Le club de judo passe de ${A} à ${A + k} adhérents. Le club de football passe de ${B} à ${B + k} adhérents.`,
        X('Calculer les variations absolues.', (f?: any) => [`Judo : ${f(k)}`, `Football : ${f(k)}`], "Valeur d'arrivée − valeur de départ"),
        X(
          "Calculer les taux d'évolution, en pourcentage.",
          (f?: any) => [`Judo : ${f((k / A) * 100)} %`, `Football : ${f((k / B) * 100)} %`],
          br(`{${k}|${A}} = ${nf(k / A)}`, `{${k}|${B}} = ${nf(k / B)}`)
        ),
        C(
          'Quel club a la plus forte progression relative ?',
          'Le judo, car la même hausse porte sur un effectif plus petit',
          ["Le football, car il a plus d'adhérents", 'Les deux clubs, car la hausse est la même', 'Le football, car son taux est plus petit'],
          'Le taux compare la hausse à la valeur de départ.'
        )
      ];
    },
    () => {
      const v: any = pick([1000, 2000, 5000]),
        a: any = pick([20, 50]),
        b: any = pick([10, 20]);
      const m: any = v * (1 + a / 100),
        g: any = m * (1 - b / 100);
      return [
        `Le tableau donne le nombre de spectateurs d'un spectacle pendant trois ans.${croise([1, 2, 3], [['Spectateurs', nf(v), nf(m), nf(g)]], 'Année')}`,
        X(
          "Calculer le taux d'évolution entre les années 1 et 2.",
          (f?: any) => [`{${f(m - v)}|${nf(v)}} = ${f(a / 100)}, soit ${f(a)} %`],
          "On divise la variation par la valeur de l'année 1."
        ),
        X(
          "Calculer le taux d'évolution entre les années 2 et 3.",
          (f?: any) => [`{${f(g - m)}|${nf(m)}} = ${f(-b / 100)}, soit ${f(-b)} %`],
          "On divise la variation par la valeur de l'année 2."
        ),
        N(
          "Calculer le taux d'évolution entre les années 1 et 3, en pourcentage.",
          v4(((g - v) / v) * 100),
          `{${nf(g)} − ${nf(v)}|${nf(v)}} = ${nf(v4((g - v) / v))}`
        ),
        C(
          `Pourquoi ce résultat est-il différent de ${a} − ${b} = ${a - b} ?`,
          'Les deux taux ne portent pas sur la même valeur',
          ['Il y a une erreur dans le tableau', 'La baisse est plus forte que la hausse', 'Il faut ajouter les deux taux'],
          "Le second taux est calculé sur la valeur de l'année 2."
        )
      ];
    }
  );

  MN(
    'l_prix',
    () => {
      const b: any = R(2, 9) * 100,
        r: any = pick([5, 10, 20]);
      return [
        `Une entreprise achète pour ${b} € de matériel (montant brut). Le fournisseur accorde une remise de ${r} %. La TVA est de 20 %.`,
        X(
          'Calculer la remise et le net commercial.',
          (f?: any) => [`Remise : ${f((b * r) / 100)} €`, `Net commercial : ${f(b - (b * r) / 100)} €`],
          br(`${b} × ${nf(r / 100)} = ${(b * r) / 100}`, `${b} − ${(b * r) / 100} = ${b - (b * r) / 100}`)
        ),
        X(
          'Calculer la TVA et le net à payer.',
          (f?: any) => [`TVA : ${f(v4((b - (b * r) / 100) * 0.2))} €`, `Net à payer TTC : ${f(v4((b - (b * r) / 100) * 1.2))} €`],
          'La TVA se calcule sur le net commercial.'
        ),
        C(
          "Comment s'appelle une réduction accordée pour un léger défaut du produit ?",
          'Un rabais',
          ['Une remise', 'Une ristourne', 'Une marge'],
          "La remise récompense une grosse commande. La ristourne dépend des achats de l'année."
        )
      ];
    },
    () => {
      const c: any = pick([20, 40, 50]),
        m: any = pick([10, 15, 20]),
        v: any = c + m;
      return [
        `Un magasin achète un article ${c - 2} € et paie 2 € de transport. Il le vend ${v} € HT.`,
        X(
          "Calculer le coût d'achat et la marge brute.",
          (f?: any) => [`Coût d'achat : ${f(c)} €`, `Marge brute : ${f(m)} €`],
          br(`${c - 2} + 2 = ${c}`, `${v} − ${c} = ${m}`)
        ),
        N('Calculer le prix de vente TTC, avec une TVA de 20 %.', v4(v * 1.2), `${v} × 1,2 = ${nf(v4(v * 1.2))}`),
        N(`Calculer la marge totale pour 30 articles vendus, en euros.`, 30 * m, `30 × ${m} = ${30 * m}`),
        C(
          'Le prix de vente ne change pas, mais le transport augmente. Que devient la marge ?',
          'Elle diminue',
          ['Elle augmente', 'Elle ne change pas', 'Elle devient égale au prix de vente'],
          "Le coût d'achat augmente, donc la différence diminue."
        )
      ];
    },
    () => {
      const b: any = pick([1000, 2000, 3000]),
        r: any = 10,
        q: any = 2,
        p: any = 50;
      const n1: any = b * 0.9,
        n2: any = n1 * 0.98;
      return [
        `Une facture a un montant brut de ${nf(b)} €. Le fournisseur accorde une remise de 10 %, puis un escompte de 2 % pour un paiement immédiat. L'escompte se calcule sur le montant obtenu après la remise. Le transport coûte ${p} € HT.`,
        X(
          'Calculer les deux réductions.',
          (f?: any) => [`Remise : ${f(b * 0.1)} €`, `Montant après remise : ${f(n1)} €`, `Escompte : ${f(v4(n1 * 0.02))} €`],
          br(`${nf(b)} × 0,1 = ${nf(b * 0.1)}`, `${nf(n1)} × 0,02 = ${nf(v4(n1 * 0.02))}`)
        ),
        N('Calculer le montant HT à payer, avec le transport.', v4(n2 + p), `${nf(n1)} − ${nf(v4(n1 * 0.02))} + ${p} = ${nf(v4(n2 + p))}`),
        N('Calculer le net à payer TTC, avec une TVA de 20 %.', v4((n2 + p) * 1.2), `${nf(v4(n2 + p))} × 1,2 = ${nf(v4((n2 + p) * 1.2))}`),
        C(
          'Une personne applique une réduction unique de 12 % au montant brut. Quelle est son erreur ?',
          'Les deux réductions ne portent pas sur le même montant',
          ['Il faut soustraire les deux taux', "L'escompte est toujours de 3 %", 'Il faut calculer la TVA avant la remise'],
          '0,9 × 0,98 = 0,882, soit une réduction globale de 11,8 %.'
        )
      ];
    }
  );

  MN(
    'developper',
    () => {
      const k: any = R(2, 6),
        a: any = R(2, 5),
        b: any = R(2, 9);
      return [
        `On considère l'expression A = ${k}(${a}_x + ${b}).`,
        X('Développer A.', (f?: any) => [`A = ${k} × ${a}_x + ${k} × ${f(b)}`, `A = ${f(k * a)}_x + ${f(k * b)}`], `On multiplie chaque terme par ${k}.`),
        X(
          'Vérifier avec _x = 1.',
          (f?: any) => [`Forme de départ : ${k} × ${a + b} = ${f(k * (a + b))}`, `Forme développée : ${k * a} + ${k * b} = ${f(k * (a + b))}`],
          'Les deux expressions donnent le même résultat.'
        ),
        X(`Factoriser B = ${k}_x + ${k * b}.`, (f?: any) => [`B = ${f(k)}(_x + ${f(b)})`], `Le facteur commun est ${k} : ${k * b} = ${k} × ${b}`)
      ];
    },
    () => {
      const k: any = R(3, 6),
        a: any = pick([2, 3, 4, 5, 7].filter((z?: any) => z !== k)),
        b: any = R(2, 6),
        c: any = R(2, 9);
      return [
        `On considère l'expression C = ${k}(_x + ${a}) − ${b}(_x − ${c}).`.replace(`− ${b}(`, `+ ${b}(`),
        X(
          'Développer chaque produit.',
          (f?: any) => [`${k}(_x + ${a}) = ${k}_x + ${f(k * a)}`, `${b}(_x − ${c}) = ${b}_x − ${f(b * c)}`],
          'On distribue le nombre placé devant la parenthèse.'
        ),
        X(
          "Réduire l'expression.",
          (f?: any) => [`C = ${f(k + b)}_x + (${f(k * a - b * c)})`],
          `On regroupe les termes en _x, puis les nombres : ${k * a} − ${b * c} = ${nf(k * a - b * c)}`
        ),
        N('Calculer C pour _x = 2.', 2 * (k + b) + k * a - b * c, `${k + b} × 2 ${sg(k * a - b * c)} = ${2 * (k + b) + k * a - b * c}`),
        C(
          `Une personne écrit ${k}(_x + ${a}) = ${k}_x + ${a}. Quelle est son erreur ?`,
          `Elle n'a pas multiplié ${a} par ${k}`,
          [`Elle n'a pas multiplié _x par ${k}`, `Elle devait ajouter ${k}`, `Elle devait écrire ${k + a}_x`],
          'Le facteur multiplie tous les termes de la parenthèse.'
        )
      ];
    },
    () => {
      const a: any = R(2, 6),
        b: any = R(3, 9);
      return [
        `Un jardin rectangulaire a une largeur de ${a} m. Sa longueur est formée d'une partie de _x m et d'une partie de ${b} m.`,
        C(
          "Quelle expression donne l'aire du jardin ?",
          `${a}(_x + ${b})`,
          [`${a}_x + ${b}`, `${a} + _x + ${b}`, `2(${a} + _x + ${b})`],
          'Aire = largeur × longueur'
        ),
        X('Développer cette expression.', (f?: any) => [`${f(a)}_x + ${f(a * b)}`], `${a} × _x + ${a} × ${b}`),
        X("Calculer l'aire pour _x = 10.", (f?: any) => [`Longueur : ${f(10 + b)} m`, `Aire : ${f(a * (10 + b))} m²`], `${a} × ${10 + b} = ${a * (10 + b)}`),
        X(
          "Factoriser l'expression du périmètre, 2_x + " + (2 * a + 2 * b) + '.',
          (f?: any) => [`2_x + ${2 * a + 2 * b} = ${f(2)}(_x + ${f(a + b)})`],
          `Le facteur commun est 2 : ${2 * a + 2 * b} = 2 × ${a + b}`
        )
      ];
    }
  );

  MN(
    'equations',
    () => {
      const a: any = R(3, 8),
        b: any = R(2, 15),
        x: any = R(3, 9);
      return [
        `On veut résoudre l'équation ${a}_x + ${b} = ${a * x + b}.`,
        C(
          'Quelle est la première étape ?',
          `Soustraire ${b} aux deux membres`,
          [`Soustraire ${a} aux deux membres`, `Ajouter ${b} aux deux membres`, `Multiplier les deux membres par ${a}`],
          "On isole d'abord le terme qui contient _x."
        ),
        X("Résoudre l'équation.", (f?: any) => [`${a}_x = ${f(a * x)}`, `_x = ${f(x)}`], br(`${a * x + b} − ${b} = ${a * x}`, `{${a * x}|${a}} = ${x}`)),
        X('Vérifier la solution.', (f?: any) => [`${a} × ${f(x)} + ${b} = ${f(a * x + b)}`], 'On remplace _x par la solution dans le premier membre.')
      ];
    },
    () => {
      const a: any = R(5, 9),
        c: any = R(2, a - 2),
        x: any = R(2, 8),
        b: any = R(1, 9),
        d: any = (a - c) * x + b;
      return [
        `On veut résoudre l'équation ${a}_x + ${b} = ${c}_x + ${d}.`,
        X(
          'Regrouper les termes en _x dans le premier membre.',
          (f?: any) => [`${a}_x − ${c}_x + ${b} = ${d}`, `${f(a - c)}_x + ${b} = ${d}`],
          `On soustrait ${c}_x aux deux membres.`
        ),
        X('Terminer la résolution.', (f?: any) => [`${a - c}_x = ${f(d - b)}`, `_x = ${f(x)}`], br(`${d} − ${b} = ${d - b}`, `{${d - b}|${a - c}} = ${x}`)),
        X('Vérifier la solution.', (f?: any) => [`Premier membre : ${f(a * x + b)}`, `Second membre : ${f(c * x + d)}`], 'Les deux membres doivent être égaux.')
      ];
    },
    () => {
      const p: any = R(8, 15),
        e: any = R(3, 6),
        n: any = R(4, 9),
        T_: any = p + e * n;
      return [
        `Pour louer un vélo, on paie ${p} € de forfait, puis ${e} € par heure. Une personne a payé ${T_} €. On note _x le nombre d'heures.`,
        C(
          'Quelle équation traduit la situation ?',
          `${e}_x + ${p} = ${T_}`,
          [`${p}_x + ${e} = ${T_}`, `${e + p}_x = ${T_}`, `${e}_x − ${p} = ${T_}`],
          "Prix = prix par heure × nombre d'heures + forfait"
        ),
        X("Résoudre l'équation.", (f?: any) => [`${e}_x = ${f(e * n)}`, `_x = ${f(n)}`], br(`${T_} − ${p} = ${e * n}`, `{${e * n}|${e}} = ${n}`)),
        N(
          'Un autre magasin demande ' + (e + 2) + ' € par heure, sans forfait. Calculer le prix pour la même durée, en euros.',
          (e + 2) * n,
          `${e + 2} × ${n} = ${(e + 2) * n}`
        ),
        X(
          'Trouver la durée pour laquelle les deux magasins demandent le même prix.',
          (f?: any) => [`${e + 2}_x = ${e}_x + ${p}`, `${f(2)}_x = ${p}`, `_x = ${f(p / 2)}`],
          `On soustrait ${e}_x aux deux membres, puis on divise par 2.`
        )
      ];
    }
  );

  MN(
    'l_ineq',
    () => {
      const a: any = R(2, 6),
        b: any = R(1, 9),
        x: any = R(2, 8);
      return [
        `On veut résoudre l'inéquation ${a}_x + ${b} &gt; ${a * x + b}.`,
        X(
          'Isoler _x.',
          (f?: any) => [`${a}_x &gt; ${f(a * x)}`, `_x &gt; ${f(x)}`],
          `On soustrait ${b}, puis on divise par ${a}, qui est positif : le sens ne change pas.`
        ),
        X(
          'Tester deux nombres.',
          (f?: any) => [
            `Le nombre ${x + 1} ${oN(f, 'est', ['est', "n'est pas"])} une solution.`,
            `Le nombre ${x} ${oN(f, "n'est pas", ['est', "n'est pas"])} une solution.`
          ],
          `L'inégalité est stricte : ${x} n'est pas accepté.`
        ),
        C(
          'Quel intervalle donne toutes les solutions ?',
          `]${x} ; +∞[`,
          [`[${x} ; +∞[`, `]−∞ ; ${x}[`, `]0 ; ${x}[`],
          `Le crochet est ouvert du côté de ${x}, car ce nombre n'est pas une solution.`
        )
      ];
    },
    () => {
      const a: any = R(2, 5),
        b: any = R(10, 20),
        x: any = R(2, 6),
        c: any = b - a * x;
      return [
        `On veut résoudre l'inéquation −${a}_x + ${b} ⩾ ${nf(c)}.`,
        X('Isoler le terme en _x.', (f?: any) => [`−${a}_x ⩾ ${f(-a * x)}`], `${nf(c)} − ${b} = ${-a * x}`.replace('= -', '= −')),
        X(
          'Diviser par un nombre négatif.',
          (f?: any) => [`Le sens de l'inégalité ${oN(f, 'change', ['change', 'ne change pas'])}.`, `_x ⩽ ${f(x)}`],
          `On divise les deux membres par −${a}.`
        ),
        C(
          'Quel intervalle donne toutes les solutions ?',
          `]−∞ ; ${x}]`,
          [`[${x} ; +∞[`, `]−∞ ; ${x}[`, `[0 ; ${x}]`],
          `${x} est une solution : le crochet est fermé.`
        ),
        X(
          'Vérifier avec _x = 0.',
          (f?: any) => [`Premier membre : ${f(b)}`, `${b} ${oN(f, '≥', ['≥', '<'])} ${nf(c)}`],
          "0 est une solution, car l'inégalité est vraie."
        )
      ];
    },
    () => {
      const p: any = R(3, 6),
        f0: any = R(4, 9) * 10,
        B: any = f0 + p * R(12, 25) + R(1, p - 1),
        n: any = Math.floor((B - f0) / p);
      return [
        `Une association loue une salle ${f0} € et prévoit ${p} € de boissons par personne. Son budget est de ${B} €. On note _x le nombre de personnes.`,
        C(
          'Quelle inéquation traduit la situation ?',
          `${p}_x + ${f0} ⩽ ${B}`,
          [`${p}_x + ${f0} ⩾ ${B}`, `${f0}_x + ${p} ⩽ ${B}`, `${p}_x − ${f0} ⩽ ${B}`],
          'La dépense ne doit pas dépasser le budget.'
        ),
        X(
          "Résoudre l'inéquation. Arrondir au dixième si besoin.",
          (f?: any) => [`${p}_x ⩽ ${f(B - f0)}`, `_x ⩽ ${f(rnd((B - f0) / p, 1))}`],
          `{${B - f0}|${p}} ${eg((B - f0) / p, 1)} ${nf(rnd((B - f0) / p, 1))}`
        ),
        N('Donner le nombre maximal de personnes.', n, 'On prend le plus grand entier qui convient.'),
        N('Calculer la somme qui reste avec ce nombre de personnes, en euros.', B - f0 - p * n, `${B} − (${p} × ${n} + ${f0}) = ${B - f0 - p * n}`)
      ];
    }
  );

  MN(
    'l_syst',
    () => {
      const x: any = R(1, 5),
        y: any = R(1, 5),
        s: any = x + y,
        d: any = 2 * x + y;
      return [
        `On considère le système formé de ces deux équations :${D(`_x + _y = ${s}<br>2_x + _y = ${d}`)}`,
        X('Soustraire la première équation de la seconde.', (f?: any) => [`2_x − _x = ${d} − ${s}`, `_x = ${f(x)}`], 'Les termes en _y disparaissent.'),
        X('Trouver _y.', (f?: any) => [`_y = ${s} − ${f(x)} = ${f(y)}`], 'On remplace _x dans la première équation.'),
        X('Vérifier dans la seconde équation.', (f?: any) => [`2 × ${x} + ${y} = ${f(d)}`], 'La solution doit vérifier les deux équations.')
      ];
    },
    () => {
      const x: any = R(1, 4),
        a: any = R(2, 4),
        c: any = R(1, 3),
        b: any = R(1, 4),
        y: any = a * x + b,
        d: any = y + c * x;
      return [
        `Deux droites ont pour équations _y = ${a}_x + ${b} et _y = −${c === 1 ? '' : c}_x + ${d}.`,
        X(
          "Trouver l'abscisse du point d'intersection.",
          (f?: any) => [`${a}_x + ${b} = −${c === 1 ? '' : c}_x + ${d}`, `${f(a + c)}_x = ${f(d - b)}`, `_x = ${f(x)}`],
          'Au point commun, les deux ordonnées sont égales.'
        ),
        X(
          "Calculer l'ordonnée avec les deux équations.",
          (f?: any) => [`${a} × ${x} + ${b} = ${f(y)}`, `−${c} × ${x} + ${d} = ${f(y)}`],
          'Les deux calculs doivent donner le même résultat.'
        ),
        C(
          `Que peut-on dire des droites d'équations _y = ${a}_x + ${b} et _y = ${a}_x + ${b + 3} ?`,
          "Elles sont parallèles et n'ont aucun point commun",
          ['Elles se coupent en un point', 'Elles sont confondues', 'Elles sont perpendiculaires'],
          "Elles ont le même coefficient directeur et des ordonnées à l'origine différentes."
        )
      ];
    },
    () => {
      const a: any = R(6, 9),
        e: any = R(3, 5),
        x: any = R(10, 30),
        y: any = R(20, 40),
        n: any = x + y,
        T_: any = a * x + e * y;
      return [
        `Un cinéma vend ${n} billets pour une séance. Un billet adulte coûte ${a} € et un billet enfant coûte ${e} €. La recette est de ${T_} €. On note _x le nombre d'adultes et _y le nombre d'enfants.`,
        C(
          'Quel système traduit la situation ?',
          `_x + _y = ${n} et ${a}_x + ${e}_y = ${T_}`,
          [`_x + _y = ${T_} et ${a}_x + ${e}_y = ${n}`, `${a}_x + _y = ${n} et _x + ${e}_y = ${T_}`, `_x + _y = ${n} et ${e}_x + ${a}_y = ${T_}`],
          "La première équation compte les billets, la seconde compte l'argent."
        ),
        X(
          'Exprimer _y et remplacer dans la seconde équation.',
          (f?: any) => [`_y = ${f(n)} − _x`, `${a}_x + ${e}(${n} − _x) = ${T_}`, `${f(a - e)}_x + ${f(e * n)} = ${T_}`],
          `${e} × ${n} = ${e * n}`
        ),
        X('Terminer la résolution.', (f?: any) => [`_x = ${f(x)}`, `_y = ${f(y)}`], br(`{${T_} − ${e * n}|${a - e}} = ${x}`, `${n} − ${x} = ${y}`)),
        X('Vérifier la recette.', (f?: any) => [`Adultes : ${f(a * x)} €`, `Enfants : ${f(e * y)} €`, `Total : ${f(T_)} €`], `${a * x} + ${e * y} = ${T_}`)
      ];
    }
  );

  MN(
    'n_fonction',
    () => {
      const a: any = R(2, 6),
        b: any = R(1, 9);
      return [
        `Une fonction _f associe à chaque nombre _x le nombre ${a}_x + ${b}.`,
        X('Calculer des images.', (f?: any) => [`_f(0) = ${f(b)}`, `_f(2) = ${f(2 * a + b)}`], br(`${a} × 0 + ${b} = ${b}`, `${a} × 2 + ${b} = ${2 * a + b}`)),
        X(
          'Compléter avec « image » ou « antécédent ».',
          (f?: any) => [
            `${2 * a + b} est l'${oN(f, 'image', ['image', 'antécédent'])} de 2.`,
            `2 est un ${oN(f, 'antécédent', ['image', 'antécédent'])} de ${2 * a + b}.`
          ],
          `_f(2) = ${2 * a + b}`
        ),
        C('Comment se lit _f(2) ?', '« f de 2 »', ['« f fois 2 »', '« f plus 2 »', '« 2 de f »'], '_f est le nom de la fonction, pas un nombre.')
      ];
    },
    () => {
      const v: any = dif(4, 2, 12),
        xs: any = [0, 1, 2, 3];
      return [
        `Une fonction _f est donnée par ce tableau de valeurs :${croise(xs, [['_f(_x)', ...v]], '_x')}`,
        X('Lire des images.', (f?: any) => [`_f(1) = ${f(v[1])}`, `_f(3) = ${f(v[3])}`], 'Les images sont sur la seconde ligne.'),
        X(
          'Lire un antécédent.',
          (f?: any) => [`Un antécédent de ${v[2]} est ${f(2)}.`],
          'On cherche le nombre dans la seconde ligne, puis on lit la première.'
        ),
        X(
          "Donner les coordonnées d'un point de la courbe.",
          (f?: any) => [`Le point d'abscisse 0 a pour ordonnée ${f(v[0])}.`],
          "L'ordonnée d'un point de la courbe est l'image de son abscisse."
        ),
        C(
          `Quelle égalité traduit la colonne « 1 » du tableau ?`,
          `_f(1) = ${v[1]}`,
          [`_f(${v[1]}) = 1`, `1 = _f + ${v[1]}`, `_f = ${v[1]}`],
          `L'image de 1 est ${v[1]}.`
        )
      ];
    },
    () => {
      const h: any = R(4, 8);
      return [
        `Un rectangle a un périmètre de ${4 * h} cm. On note _x sa largeur, en cm. La fonction A associe à _x l'aire du rectangle, en cm².`,
        X('Exprimer la longueur.', (f?: any) => [`Demi-périmètre : ${f(2 * h)} cm`, `Longueur = ${f(2 * h)} − _x`], 'Largeur + longueur = demi-périmètre'),
        C(
          'Quelle formule définit la fonction A ?',
          `A(_x) = _x(${2 * h} − _x)`,
          [`A(_x) = _x + ${2 * h} − _x`, `A(_x) = 2(_x + ${2 * h})`, `A(_x) = _x(${4 * h} − _x)`],
          'Aire = largeur × longueur'
        ),
        X(
          'Calculer des images.',
          (f?: any) => [`A(1) = ${f(2 * h - 1)}`, `A(${h - 1}) = ${f((h - 1) * (h + 1))}`, `A(${h}) = ${f(h * h)}`],
          `A(${h}) = ${h} × ${h} = ${h * h}`
        ),
        C(
          'Pour quelles valeurs de _x la fonction A a-t-elle un sens ?',
          `Entre 0 et ${2 * h}`,
          [`Entre ${2 * h} et ${4 * h}`, 'Pour tous les nombres', `Seulement pour ${h}`],
          'La largeur et la longueur doivent être positives.'
        )
      ];
    }
  );

  const cb4: any = () => {
    const m: any = R(1, 3),
      M_: any = m + R(3, 4),
      a: any = R(m + 1, M_ - 1);
    return [
      [0, a],
      [2, M_],
      [5, m],
      [7, m + 2]
    ];
  };
  MN(
    'b_fgraph',
    () => {
      const P: any = cb4();
      return [
        ["La courbe d'une fonction _f est tracée dans ce repère.", ligne(P)],
        X(
          'Lire des images.',
          (f?: any) => [`_f(0) = ${f(P[0][1])}`, `_f(2) = ${f(P[1][1])}`, `_f(5) = ${f(P[2][1])}`],
          "On part de l'abscisse, on rejoint la courbe, puis on lit l'ordonnée."
        ),
        X(
          "Trouver l'antécédent de la plus grande valeur.",
          (f?: any) => [`Plus grande valeur : ${f(P[1][1])}`, `Antécédent : ${f(2)}`],
          'On cherche le point le plus haut de la courbe.'
        ),
        C(
          'Sur quel axe lit-on les images ?',
          "L'axe des ordonnées",
          ["L'axe des abscisses", 'Sur les deux axes', 'Sur la courbe seulement'],
          'Les abscisses donnent _x et les ordonnées donnent _f(_x).'
        )
      ];
    },
    () => {
      const y: any = R(2, 5),
        P: any = [
          [0, y - 1],
          [1, y],
          [3, y + 2],
          [5, y],
          [7, y - 2]
        ];
      return [
        ["La courbe représente la hauteur _h(_x) d'un ballon, en mètres, en fonction de la distance _x au sol, en mètres.", ligne(P, { y1: y + 3 })],
        X(
          'Lire la hauteur au départ et la hauteur maximale.',
          (f?: any) => [`Départ : ${f(y - 1)} m`, `Maximum : ${f(y + 2)} m`],
          'Le départ correspond à _x = 0. Le maximum est au point le plus haut.'
        ),
        X(
          `Trouver les distances pour lesquelles la hauteur est de ${y} m.`,
          (f?: any) => [`Plus petite distance : ${f(1)} m`, `Plus grande distance : ${f(5)} m`],
          `La droite horizontale à la hauteur ${y} coupe la courbe en deux points.`
        ),
        N(`Calculer la distance pendant laquelle le ballon est à plus de ${y} m de haut, en mètres.`, 4, '5 − 1 = 4'),
        C(`Combien le nombre ${y + 2} a-t-il d'antécédents ?`, '1', ['0', '2', '3'], 'La courbe atteint cette hauteur en un seul point.')
      ];
    },
    () => {
      const b: any = R(2, 4),
        P: any = [
          [0, b],
          [2, b + 3],
          [4, b + 3],
          [7, 0]
        ];
      return [
        ["Une cuve se remplit, puis se vide. La courbe donne le volume d'eau, en centaines de litres, en fonction du temps, en heures.", ligne(P)],
        X(
          'Lire les volumes.',
          (f?: any) => [`Au départ : ${f(b)} centaines de litres`, `Après 2 h : ${f(b + 3)} centaines de litres`],
          "On lit l'ordonnée des points d'abscisses 0 et 2."
        ),
        X(
          'Calculer le débit de remplissage.',
          (f?: any) => [`Volume ajouté : ${f(300)} L`, `Débit : ${f(150)} L par heure`],
          br('3 centaines de litres = 300 L', '{300|2} = 150')
        ),
        C(
          'Que se passe-t-il entre 2 h et 4 h ?',
          'Le volume reste constant',
          ['La cuve se vide', 'La cuve se remplit', 'La cuve est vide'],
          'La courbe est horizontale.'
        ),
        X('Décrire la vidange.', (f?: any) => [`Elle dure ${f(3)} h.`, `La cuve est vide au bout de ${f(7)} h.`], 'La courbe descend de 4 h à 7 h.')
      ];
    }
  );

  MN(
    'fonctions',
    () => {
      const a: any = R(2, 5),
        b: any = R(1, 8),
        k: any = R(3, 7);
      return [
        `On considère la fonction _f définie par _f(_x) = ${a}_x − ${b}.`,
        X(
          'Calculer des images.',
          (f?: any) => [`_f(3) = ${f(3 * a - b)}`, `_f(−1) = ${f(-a - b)}`],
          br(`${a} × 3 − ${b} = ${3 * a - b}`, `${a} × (−1) − ${b} = −${a + b}`)
        ),
        X(
          `Trouver l'antécédent de ${a * k - b}.`,
          (f?: any) => [`${a}_x − ${b} = ${a * k - b}`, `${a}_x = ${f(a * k)}`, `_x = ${f(k)}`],
          "On résout l'équation _f(_x) = " + (a * k - b) + '.'
        ),
        X('Vérifier le résultat.', (f?: any) => [`_f(${k}) = ${f(a * k - b)}`], `${a} × ${k} − ${b} = ${a * k - b}`)
      ];
    },
    () => {
      const p: any = R(8, 12),
        r: any = R(3, 6),
        x: any = R(5, 9);
      return [
        `Une société de taxis facture une prise en charge de ${r} €, puis 2 € par kilomètre. On note _f(_x) le prix, en euros, d'un trajet de _x km.`,
        C("Quelle est l'expression de _f(_x) ?", `2_x + ${r}`, [`${r}_x + 2`, `${2 + r}_x`, `2_x − ${r}`], 'Prix = 2 × distance + prise en charge'),
        X(
          'Calculer le prix de deux trajets.',
          (f?: any) => [`_f(5) = ${f(10 + r)}`, `_f(12) = ${f(24 + r)}`],
          br(`2 × 5 + ${r} = ${10 + r}`, `2 × 12 + ${r} = ${24 + r}`)
        ),
        X(
          `Un client a payé ${2 * (x + 10) + r} €. Trouver la distance.`,
          (f?: any) => [`2_x = ${f(2 * (x + 10))}`, `_x = ${f(x + 10)}`],
          `On cherche l'antécédent de ${2 * (x + 10) + r}.`
        ),
        C(
          'Le prix est-il proportionnel à la distance ?',
          'Non, à cause de la prise en charge',
          ['Oui, car on multiplie par 2', 'Oui, car le prix augmente', 'Non, car la distance peut être nulle'],
          `Pour 0 km, le prix serait de ${r} € et non de 0 €.`
        )
      ];
    },
    () => {
      const c: any = R(1, 9),
        a: any = R(3, 5);
      return [
        `On considère la fonction _g définie par _g(_x) = _x^{2} − ${c}.`,
        X(
          'Calculer des images.',
          (f?: any) => [`_g(${a}) = ${f(a * a - c)}`, `_g(−${a}) = ${f(a * a - c)}`, `_g(0) = ${f(-c)}`],
          br(`${a}^{2} − ${c} = ${a * a - c}`, `(−${a})^{2} − ${c} = ${a * a - c}`)
        ),
        X(
          `Trouver tous les antécédents de ${36 - c}.`,
          (f?: any) => [`_x^{2} = ${f(36)}`, `Antécédent positif : ${f(6)}`, `Antécédent négatif : ${f(-6)}`],
          '6^{2} = 36 et (−6)^{2} = 36'
        ),
        C(
          `Le nombre −${c + 1} a-t-il un antécédent ?`,
          "Non, car un carré n'est jamais négatif",
          ['Oui, −1', 'Oui, 1', 'Oui, car tout nombre a un antécédent'],
          `Il faudrait _x^{2} = −1.`
        )
      ];
    }
  );

  MN(
    'l_varia',
    () => {
      const a: any = R(3, 6),
        m: any = R(0, 2),
        M_: any = R(7, 9);
      return [
        [
          "La courbe d'une fonction _f est tracée sur [0 ; 7].",
          ligne([
            [0, a],
            [3, M_],
            [7, m]
          ])
        ],
        X(
          'Donner le sens de variation.',
          (f?: any) => [`De 0 à ${f(3)}, _f est ${oN(f, 'croissante', SV_)}.`, `De 3 à 7, _f est ${oN(f, 'décroissante', SV_)}.`],
          'La courbe monte, puis elle descend.'
        ),
        X(
          'Donner les extremums.',
          (f?: any) => [`Maximum : ${f(M_)}, atteint pour _x = ${f(3)}`, `Minimum : ${f(m)}, atteint pour _x = ${f(7)}`],
          'On lit le point le plus haut et le point le plus bas.'
        ),
        C(
          'Quels nombres écrit-on sur la première ligne du tableau de variations ?',
          '0 ; 3 ; 7',
          [`${a} ; ${M_} ; ${m}`, '0 ; 7', `3 ; ${M_}`],
          'La première ligne contient les valeurs de _x où le sens change et les bornes.'
        )
      ];
    },
    () => {
      const [t0, t1, t2, t3]: any = [R(-3, 2), R(12, 18), R(8, 10), R(20, 25)];
      return [
        `On a relevé la température à différents moments.${croise([6, 12, 18, 24].slice(0, 3).concat(20), [['Température (°C)', nf(t0), t1, t2, t2 - 4]], 'Heure')}On suppose que la température augmente de 6 h à 12 h, puis diminue.`,
        X(
          'Compléter le tableau de variations.',
          (f?: any) => [`De 6 h à 12 h, la température est ${oN(f, 'croissante', SV_)}.`, `De 12 h à 20 h, elle est ${oN(f, 'décroissante', SV_)}.`],
          'Les températures relevées augmentent, puis diminuent.'
        ),
        X(
          "Donner la température maximale et l'heure correspondante.",
          (f?: any) => [`Maximum : ${f(t1)} °C`, `Heure : ${f(12)} h`],
          'Le maximum est la plus grande valeur.'
        ),
        N('Calculer la variation de température entre 6 h et 12 h, en degrés.', t1 - t0, `${t1} − ${pp(t0)} = ${t1 - t0}`),
        C(
          'La température à 15 h est-elle connue exactement ?',
          `Non, on sait seulement qu'elle est comprise entre ${t2} °C et ${t1} °C`,
          [`Oui, elle est de ${t2} °C`, `Oui, elle est de ${t1} °C`, 'Non, elle peut être négative'],
          '15 h est entre 12 h et 18 h, et la température diminue pendant cet intervalle.'
        )
      ];
    },
    () => {
      const M_: any = R(6, 9),
        a: any = R(1, 3),
        b: any = R(2, 4),
        c: any = M_ - 2;
      return [
        `Une fonction _f est définie sur [0 ; 10]. Elle est croissante de 0 à 4, décroissante de 4 à 8, puis croissante de 8 à 10. On sait que _f(0) = ${a}, _f(4) = ${M_}, _f(8) = ${-b} et _f(10) = ${c}.`.replace(
          /= -/,
          '= −'
        ),
        X('Donner les extremums.', (f?: any) => [`Maximum : ${f(M_)}`, `Minimum : ${f(-b)}`], 'On compare les quatre valeurs données.'),
        X(
          'Comparer des images.',
          (f?: any) => [`_f(1) ${oN(f, '<', ['<', '>'])} _f(3)`, `_f(5) ${oN(f, '>', ['<', '>'])} _f(7)`],
          "Une fonction croissante garde l'ordre. Une fonction décroissante change l'ordre."
        ),
        C(
          "Combien l'équation _f(_x) = 0 a-t-elle de solutions ?",
          '2',
          ['0', '1', '3'],
          "La courbe traverse l'axe une fois entre 4 et 8, puis une fois entre 8 et 10."
        ),
        C('Entre quels nombres se trouve _f(6) ?', `${nf(-b)} et ${M_}`, [`${a} et ${M_}`, `${nf(-b)} et ${a}`, `0 et ${c}`], '_f décroît de _f(4) à _f(8).')
      ];
    }
  );

  MN(
    'l_resg',
    () => {
      const y: any = R(2, 4),
        P: any = [
          [0, y - 2],
          [2, y],
          [4, y + 2],
          [6, y],
          [8, y - 2]
        ];
      return [
        [`La courbe d'une fonction _f est tracée sur [0 ; 8]. On veut résoudre _f(_x) = ${y}.`, ligne(P)],
        X(
          'Choisir la droite à tracer.',
          (f?: any) => [`Il faut tracer la droite horizontale d'équation _y = ${f(y)}.`],
          'On cherche les points de la courbe qui ont cette ordonnée.'
        ),
        X(
          'Lire les solutions.',
          (f?: any) => [`Plus petite solution : ${f(2)}`, `Plus grande solution : ${f(6)}`],
          'Les solutions sont les abscisses des points communs.'
        ),
        C(
          `Quelles sont les solutions de _f(_x) &gt; ${y} ?`,
          'Les nombres de ]2 ; 6[',
          ['Les nombres de [0 ; 2[', 'Les nombres de ]6 ; 8]', `Les nombres supérieurs à ${y}`],
          'On garde les abscisses des points situés au-dessus de la droite.'
        )
      ];
    },
    () => {
      const b: any = R(1, 3),
        P: any = [
          [0, b],
          [3, b + 6],
          [8, b + 1]
        ];
      return [
        ["La courbe donne la puissance d'un panneau solaire, en centaines de watts, en fonction du temps écoulé depuis 9 h, en heures.", ligne(P)],
        X(
          `Trouver les instants où la puissance est de ${b + 4} centaines de watts.`,
          (f?: any) => [`Premier instant : ${f(2)} h après 9 h`, `Second instant : ${f(5)} h après 9 h`],
          `On trace la droite horizontale à la hauteur ${b + 4}.`
        ),
        X('Donner les heures correspondantes.', (f?: any) => [`Première heure : ${f(11)} h`, `Seconde heure : ${f(14)} h`], '9 + 2 = 11 et 9 + 5 = 14'),
        N(`Calculer la durée pendant laquelle la puissance dépasse ${b + 4} centaines de watts, en heures.`, 3, '5 − 2 = 3'),
        C(`Combien l'équation _f(_x) = ${b + 7} a-t-elle de solutions ?`, '0', ['1', '2', '3'], "La courbe ne monte pas jusqu'à cette hauteur.")
      ];
    },
    () => {
      const m: any = R(1, 2),
        P: any = [
          [0, m + 4],
          [2, m],
          [4, m + 4],
          [6, m + 4],
          [8, m + 2]
        ];
      return [
        ["La courbe d'une fonction _f est tracée sur [0 ; 8].", ligne(P)],
        X('Résoudre _f(_x) = ' + m + '.', (f?: any) => [`Il y a ${f(1)} solution : _x = ${f(2)}`], "C'est le minimum de la fonction."),
        X(
          `Résoudre _f(_x) = ${m + 2}. Donner les solutions dans l'ordre croissant.`,
          (f?: any) => [`Première solution : ${f(1)}`, `Deuxième solution : ${f(3)}`, `Troisième solution : ${f(8)}`],
          `La droite d'équation _y = ${m + 2} rencontre la courbe en trois points.`
        ),
        C(
          `Quelles sont les solutions de _f(_x) &lt; ${m + 2} ?`,
          'Les nombres de ]1 ; 3[',
          ['Les nombres de [0 ; 1[', 'Les nombres de ]3 ; 8]', 'Les nombres de [1 ; 8]'],
          'On garde les points situés au-dessous de la droite.'
        ),
        C(
          `Quelles sont les solutions de _f(_x) = ${m + 4} ?`,
          '0 et tous les nombres de [4 ; 6]',
          ['0 et 4 seulement', '4 et 6 seulement', "Il n'y a pas de solution"],
          'La courbe est horizontale entre 4 et 6.'
        )
      ];
    }
  );

  MN(
    'affine_coef',
    () => {
      const a: any = pick([-3, -2, 2, 3, 4]),
        b: any = R(1, 8);
      return [
        `On considère la fonction affine _f définie par _f(_x) = ${nf(a)}_x + ${b}.`,
        X("Lire l'expression.", (f?: any) => [`Coefficient directeur : ${f(a)}`, `Ordonnée à l'origine : ${f(b)}`], '_f(_x) = _a_x + _b'),
        X(
          'Trouver deux points de la droite.',
          (f?: any) => [`Pour _x = 0 : _y = ${f(b)}`, `Pour _x = 2 : _y = ${f(2 * a + b)}`],
          `${nf(a)} × 2 + ${b} = ${nf(2 * a + b)}`
        ),
        X(
          'Interpréter le coefficient directeur.',
          (f?: any) => [`Quand _x augmente de 1, _f(_x) ${oN(f, a > 0 ? 'augmente' : 'diminue', ['augmente', 'diminue'])} de ${f(Math.abs(a))}.`],
          'Le signe du coefficient donne le sens de la variation.'
        )
      ];
    },
    () => {
      const a: any = pick([-3, -2, 2, 3, 5]),
        b: any = R(-5, 9),
        x: any = R(1, 3),
        d: any = R(2, 4);
      return [
        `Une droite passe par les points A(${x} ; ${nf(a * x + b)}) et B(${x + d} ; ${nf(a * (x + d) + b)}).`,
        X(
          'Calculer le coefficient directeur.',
          (f?: any) => [`Différence des ordonnées : ${f(a * d)}`, `Différence des abscisses : ${f(d)}`, `_a = ${f(a)}`],
          `{${nf(a * d)}|${d}} = ${nf(a)}`
        ),
        X(
          "Calculer l'ordonnée à l'origine.",
          (f?: any) => [`_b = ${nf(a * x + b)} − ${pp(a)} × ${x} = ${f(b)}`],
          '_b = _y − _a × _x, avec les coordonnées de A'
        ),
        N("Calculer l'image de 10 par cette fonction.", 10 * a + b, `${nf(a)} × 10 ${sg(b)} = ${nf(10 * a + b)}`),
        C(
          `Le point C(0 ; ${nf(b)}) est-il sur la droite ?`,
          "Oui, car son ordonnée est l'ordonnée à l'origine",
          ['Non, car son abscisse est nulle', "Non, car il n'est pas entre A et B", `Oui, car le coefficient directeur est ${nf(b)}`],
          `_f(0) = ${nf(b)}`
        )
      ];
    },
    () => {
      const h: any = pick([24, 28, 30]),
        v: any = pick([2, 4]),
        t: any = pick([2, 3]);
      return [
        `Une bougie mesure ${h} cm. Elle brûle régulièrement et perd ${v} cm par heure. On note _f(_x) sa hauteur, en cm, après _x heures.`,
        C(
          "Quelle est l'expression de _f(_x) ?",
          `−${v}_x + ${h}`,
          [`${v}_x + ${h}`, `${h}_x − ${v}`, `−${h}_x + ${v}`],
          "La hauteur de départ est l'ordonnée à l'origine. La perte par heure donne le coefficient directeur."
        ),
        X(
          'Calculer la hauteur à deux instants.',
          (f?: any) => [`_f(${t}) = ${f(h - v * t)}`, `_f(${t + 2}) = ${f(h - v * (t + 2))}`],
          `−${v} × ${t} + ${h} = ${h - v * t}`
        ),
        X('Trouver la durée totale de combustion.', (f?: any) => [`−${v}_x + ${h} = ${f(0)}`, `_x = ${f(h / v)} h`], `{${h}|${v}} = ${nf(h / v)}`),
        X(
          'Une autre bougie passe de 18 cm à 12 cm en 4 heures.',
          (f?: any) => [`Perte par heure : ${f(1.5)} cm`, `Durée totale : ${f(12)} h`],
          br('{18 − 12|4} = 1,5', '{18|1,5} = 12')
        )
      ];
    }
  );

  MN(
    'fct_sens',
    () => {
      const a: any = pick([-4, -3, -2, 2, 3, 5]),
        b: any = R(-6, 9);
      return [
        `On considère la fonction affine _f définie par _f(_x) = ${nf(a)}_x ${b ? sg(b) : ''}.`,
        X(
          'Donner le sens de variation.',
          (f?: any) => [`Coefficient directeur : ${f(a)}`, `La fonction _f est ${oN(f, a > 0 ? 'croissante' : 'décroissante', SV_)}.`],
          a > 0 ? 'Le coefficient directeur est positif.' : 'Le coefficient directeur est négatif.'
        ),
        X(
          'Vérifier avec deux images.',
          (f?: any) => [`_f(1) = ${f(a + b)}`, `_f(4) = ${f(4 * a + b)}`],
          br(`${nf(a)} × 1 ${sg(b)} = ${nf(a + b)}`, `${nf(a)} × 4 ${sg(b)} = ${nf(4 * a + b)}`)
        ),
        X(
          'Comparer sans calculer.',
          (f?: any) => [`_f(10) ${oN(f, a > 0 ? '>' : '<', ['<', '>'])} _f(9)`],
          a > 0 ? "Une fonction croissante garde l'ordre." : "Une fonction décroissante change l'ordre."
        )
      ];
    },
    () => {
      const a: any = R(2, 4),
        b: any = a * R(2, 5);
      return [
        `On étudie la fonction _f définie sur [0 ; 10] par _f(_x) = −${a}_x + ${b}.`,
        X('Calculer les valeurs aux bornes.', (f?: any) => [`_f(0) = ${f(b)}`, `_f(10) = ${f(b - 10 * a)}`], `−${a} × 10 + ${b} = ${nf(b - 10 * a)}`),
        X(
          'Compléter le tableau de variations.',
          (f?: any) => [`De 0 à 10, _f est ${oN(f, 'décroissante', SV_)}.`, `Maximum : ${f(b)}`, `Minimum : ${f(b - 10 * a)}`],
          'Une fonction décroissante atteint son maximum à la borne de gauche.'
        ),
        X('Trouver la valeur de _x qui annule la fonction.', (f?: any) => [`−${a}_x + ${b} = 0`, `_x = ${f(b / a)}`], `{${b}|${a}} = ${b / a}`),
        X(
          'Donner le signe de _f(_x).',
          (f?: any) => [
            `Avant ${b / a}, _f(_x) est ${oN(f, 'positif', ['positif', 'négatif'])}.`,
            `Après ${b / a}, _f(_x) est ${oN(f, 'négatif', ['positif', 'négatif'])}.`
          ],
          'La fonction décroît et passe par zéro.'
        )
      ];
    },
    () => {
      const a: any = R(2, 3),
        b: any = R(12, 18),
        c: any = R(1, 2),
        d: any = R(30, 36);
      return [
        `Deux réservoirs contiennent de l'eau. Après _x minutes, le volume du premier est _f(_x) = ${a}_x + ${b} et celui du second est _g(_x) = −${c === 1 ? '' : c}_x + ${d}, en litres.`,
        X(
          'Décrire les deux réservoirs.',
          (f?: any) => [`Le premier ${oN(f, 'se remplit', ['se remplit', 'se vide'])}.`, `Le second ${oN(f, 'se vide', ['se remplit', 'se vide'])}.`],
          'On regarde le signe des coefficients directeurs.'
        ),
        X(
          'Calculer les volumes après 3 minutes.',
          (f?: any) => [`Premier : ${f(3 * a + b)} L`, `Second : ${f(d - 3 * c)} L`],
          br(`${a} × 3 + ${b} = ${3 * a + b}`, `−${c} × 3 + ${d} = ${d - 3 * c}`)
        ),
        N(
          "Trouver l'instant où les volumes sont égaux, en minutes. Arrondir au dixième si besoin.",
          rnd((d - b) / (a + c), 1),
          `${a + c}_x = ${d - b}, donc _x ${eg((d - b) / (a + c), 1)} ${nf(rnd((d - b) / (a + c), 1))}`
        ),
        C(
          "Après cet instant, quel réservoir contient le plus d'eau ?",
          'Le premier, car son volume augmente',
          ["Le second, car il contenait plus d'eau au départ", 'Les deux, car les volumes restent égaux', 'Le second, car son volume diminue'],
          "Une fonction est croissante et l'autre est décroissante."
        )
      ];
    }
  );

  MN(
    'l_carre',
    () => {
      const a: any = R(3, 9);
      return [
        'On considère la fonction carré _f(_x) = _x^{2}.',
        X(
          'Calculer des images.',
          (f?: any) => [`_f(${a}) = ${f(a * a)}`, `_f(−${a}) = ${f(a * a)}`, `_f(0,5) = ${f(0.25)}`],
          'Deux nombres opposés ont le même carré.'
        ),
        X(
          'Donner le sens de variation.',
          (f?: any) => [`Sur ]−∞ ; 0], _f est ${oN(f, 'décroissante', SV_)}.`, `Sur [0 ; +∞[, _f est ${oN(f, 'croissante', SV_)}.`],
          "La parabole descend jusqu'à l'origine, puis elle remonte."
        ),
        X(
          `Résoudre _x^{2} = ${(a + 1) ** 2}.`,
          (f?: any) => [`Solution positive : ${f(a + 1)}`, `Solution négative : ${f(-a - 1)}`],
          `${a + 1}^{2} = ${(a + 1) ** 2} et (−${a + 1})^{2} = ${(a + 1) ** 2}`
        )
      ];
    },
    () => {
      const k: any = R(2, 6),
        a: any = pick([2, 3]);
      return [
        `On compare la fonction carré avec les fonctions _g(_x) = _x^{2} + ${k} et _h(_x) = −${a}_x^{2}.`,
        X(
          'Calculer les images de 2.',
          (f?: any) => [`Fonction carré : ${f(4)}`, `_g(2) = ${f(4 + k)}`, `_h(2) = ${f(-4 * a)}`],
          br(`4 + ${k} = ${4 + k}`, `−${a} × 4 = −${4 * a}`)
        ),
        C(
          'Comment obtient-on la courbe de _g à partir de celle de la fonction carré ?',
          `En la déplaçant de ${k} vers le haut`,
          [`En la déplaçant de ${k} vers la droite`, `En la déplaçant de ${k} vers le bas`, 'En la retournant'],
          `Toutes les ordonnées augmentent de ${k}.`
        ),
        X('Donner les extremums.', (f?: any) => [`Minimum de _g : ${f(k)}`, `Maximum de _h : ${f(0)}`], 'Ils sont atteints pour _x = 0.'),
        C(
          'Dans quel sens est tournée la courbe de _h ?',
          'Vers le bas, car le coefficient est négatif',
          ['Vers le haut, car un carré est positif', "Vers le bas, car elle passe par l'origine", 'Vers le haut, car le coefficient est négatif'],
          `Le coefficient −${a} change le signe des carrés.`
        )
      ];
    },
    () => {
      const v: any = pick([5, 8, 10]);
      return [
        `La distance de freinage d'un véhicule sur route sèche est donnée par _d(_x) = 0,005_x^{2}, où _x est la vitesse en km/h et _d(_x) la distance en mètres.`,
        X(
          'Calculer la distance de freinage pour deux vitesses.',
          (f?: any) => [`À 50 km/h : ${f(12.5)} m`, `À 100 km/h : ${f(50)} m`],
          br('0,005 × 2 500 = 12,5', '0,005 × 10 000 = 50')
        ),
        C(
          'La vitesse est multipliée par 2. Que devient la distance de freinage ?',
          'Elle est multipliée par 4',
          ['Elle est multipliée par 2', 'Elle augmente de 2 m', 'Elle ne change pas'],
          '{50|12,5} = 4, car (2_x)^{2} = 4_x^{2}'
        ),
        X(
          `Trouver la vitesse qui correspond à une distance de freinage de ${nf(0.005 * (v * 10 + 30) ** 2)} m.`,
          (f?: any) => [`_x^{2} = ${f((v * 10 + 30) ** 2)}`, `_x = ${f(v * 10 + 30)} km/h`],
          `On divise par 0,005, puis on cherche le nombre positif dont le carré est ${nf((v * 10 + 30) ** 2)}.`
        ),
        N('Sur route mouillée, la distance de freinage est multipliée par 2. La calculer à 80 km/h, en mètres.', 64, '0,005 × 6 400 = 32 et 2 × 32 = 64')
      ];
    }
  );

  const s4: any = (N_?: any) => {
    let v: any;
    do {
      v = [R(1, 4), R(1, 4), R(1, 4)].map((z?: any) => (z * N_) / 10);
      v.push(N_ - sum(v));
    } while (v[3] <= 0);
    return v;
  };
  MN(
    'frequence',
    () => {
      const N_: any = pick([20, 40, 50]),
        v: any = s4(N_),
        c: any = ['Bus', 'Vélo', 'À pied', 'Voiture'];
      return [
        `On demande à des élèves comment ils viennent au lycée.${croise(c, [['Effectif', ...v]], 'Transport')}`,
        X("Calculer l'effectif total.", (f?: any) => [`${v.join(' + ')} = ${f(N_)}`], 'On additionne tous les effectifs.'),
        X(
          'Calculer deux fréquences.',
          (f?: any) => [`Bus : {${f(v[0])}|${f(N_)}} = ${f(v[0] / N_)}`, `Vélo : {${f(v[1])}|${f(N_)}} = ${f(v[1] / N_)}`],
          'Fréquence = effectif divisé par effectif total'
        ),
        X(
          'Écrire ces fréquences en pourcentage.',
          (f?: any) => [`Bus : ${f(v4((v[0] / N_) * 100))} %`, `Vélo : ${f(v4((v[1] / N_) * 100))} %`],
          "On multiplie l'écriture décimale par 100."
        )
      ];
    },
    () => {
      const N_: any = pick([200, 400, 500]),
        a: any = pick([10, 15, 20]),
        b: any = pick([30, 35, 45]),
        c: any = 100 - a - b;
      return [
        `Une enquête porte sur ${N_} personnes et leur moyen d'information préféré. ${a} % choisissent la presse écrite, ${b} % la télévision et les autres internet.`,
        N('Calculer la fréquence du choix « internet », en pourcentage.', c, `100 − ${a} − ${b} = ${c}. La somme des fréquences est égale à 100 %.`),
        X(
          'Calculer les effectifs.',
          (f?: any) => [`Presse écrite : ${f((N_ * a) / 100)}`, `Télévision : ${f((N_ * b) / 100)}`, `Internet : ${f((N_ * c) / 100)}`],
          `Effectif = fréquence × ${N_}`
        ),
        X(
          "Vérifier l'effectif total.",
          (f?: any) => [`${(N_ * a) / 100} + ${(N_ * b) / 100} + ${(N_ * c) / 100} = ${f(N_)}`],
          'On retrouve le nombre de personnes interrogées.'
        ),
        C(
          'Quel est le caractère étudié ?',
          "Le moyen d'information préféré",
          ['Le nombre de personnes interrogées', "L'âge des personnes", 'Le pourcentage de chaque réponse'],
          "Le caractère est ce que l'on étudie dans la population."
        )
      ];
    },
    () => {
      const [a, A, b, B]: any = pick([
        [12, 20, 15, 30],
        [18, 24, 21, 30],
        [9, 25, 12, 40],
        [14, 20, 18, 30]
      ]);
      return [
        `Dans la classe A, ${a} élèves sur ${A} pratiquent un sport. Dans la classe B, ${b} élèves sur ${B} en pratiquent un.`,
        X(
          'Calculer les fréquences, en pourcentage.',
          (f?: any) => [`Classe A : ${f(v4((a / A) * 100))} %`, `Classe B : ${f(v4((b / B) * 100))} %`],
          br(`{${a}|${A}} = ${nf(a / A)}`, `{${b}|${B}} = ${nf(b / B)}`)
        ),
        C(
          'Comment comparer la pratique du sport dans les deux classes ?',
          'Comparer les fréquences, car les effectifs totaux sont différents',
          ['Comparer les effectifs des sportifs', 'Comparer les effectifs totaux', 'Additionner les deux fréquences'],
          `La classe B a plus de sportifs, mais elle compte plus d'élèves.`
        ),
        X(
          'Réunir les deux classes.',
          (f?: any) => [`Sportifs : ${f(a + b)} sur ${f(A + B)} élèves`, `Fréquence ≈ ${f(rnd(((a + b) / (A + B)) * 100, 0))} %, à l'unité près`],
          `{${a + b}|${A + B}} ≈ ${nf(rnd((a + b) / (A + B), 3))}`
        ),
        C(
          "Une personne additionne les deux pourcentages pour trouver la fréquence de l'ensemble. Quelle est son erreur ?",
          'Les fréquences ne portent pas sur le même effectif total',
          ['Il faut les multiplier', 'Il faut les soustraire', 'Elle devait additionner les effectifs totaux seulement'],
          'On additionne les effectifs, puis on recalcule la fréquence.'
        )
      ];
    }
  );

  const cl4: any = () => {
    const L: any = dif(4, 2, 12),
      t: any = sum(L);
    return { L, t };
  };
  MN(
    'l_classes',
    () => {
      const L: any = dif(4, 3, 12),
        i: any = L.indexOf(Math.max(...L)),
        c: any = ['[0 ; 10[', '[10 ; 20[', '[20 ; 30[', '[30 ; 40['];
      return [
        `On note la durée du trajet de plusieurs personnes, en minutes.${croise(c, [['Effectif', ...L]], 'Durée')}`,
        N("Donner l'amplitude des classes, en minutes.", 10, 'On soustrait les deux bornes : 10 − 0 = 10'),
        X(
          'Trouver la classe modale.',
          (f?: any) => [`Classe modale : ${oN(f, c[i], c)}`, `Effectif de cette classe : ${f(L[i])}`],
          'La classe modale a le plus grand effectif.'
        ),
        X(
          'Calculer des centres de classes.',
          (f?: any) => [`Centre de [0 ; 10[ : ${f(5)}`, `Centre de [20 ; 30[ : ${f(25)}`],
          'Le centre est la moyenne des deux bornes.'
        )
      ];
    },
    () => {
      let L: any;
      do {
        L = [R(2, 5), R(4, 9), R(3, 8), R(1, 4)];
      } while (sum(L) !== 20);
      const S: any = 5 * L[0] + 15 * L[1] + 25 * L[2] + 35 * L[3];
      return [
        `Vingt personnes indiquent leur dépense dans un magasin, en euros.${croise(['[0 ; 10[', '[10 ; 20[', '[20 ; 30[', '[30 ; 40['], [['Effectif', ...L]], 'Dépense')}`,
        C(
          'Dans quelle classe faut-il ranger une dépense de 20 € ?',
          '[20 ; 30[',
          ['[10 ; 20[', '[0 ; 10[', '[30 ; 40['],
          'Le crochet fermé contient la borne : 20 appartient à [20 ; 30[.'
        ),
        N('Calculer le nombre de personnes qui ont dépensé moins de 20 €.', L[0] + L[1], `${L[0]} + ${L[1]} = ${L[0] + L[1]}`),
        X(
          'Calculer la somme des produits centre × effectif.',
          (f?: any) => [
            `5 × ${L[0]} = ${f(5 * L[0])} ; 15 × ${L[1]} = ${f(15 * L[1])}`,
            `25 × ${L[2]} = ${f(25 * L[2])} ; 35 × ${L[3]} = ${f(35 * L[3])}`,
            `Somme : ${f(S)}`
          ],
          'On remplace chaque valeur de la classe par le centre.'
        ),
        N('Calculer une estimation de la dépense moyenne, en euros.', S / 20, `{${S}|20} = ${nf(S / 20)}`)
      ];
    },
    () => {
      const A: any = R(4, 9),
        B: any = R(10, 14),
        C_: any = R(5, 9),
        t: any = 40,
        D_: any = t - A - B - C_;
      return [
        `Une salle de sport note l'âge de 40 adhérents. Un effectif a été effacé.${croise(['[15 ; 25[', '[25 ; 35[', '[35 ; 45[', '[45 ; 55['], [['Effectif', A, B, C_, '?']], 'Âge')}`,
        N("Trouver l'effectif effacé.", D_, `40 − (${A} + ${B} + ${C_}) = ${D_}`),
        X(
          'Calculer des fréquences, en pourcentage.',
          (f?: any) => [`Classe [25 ; 35[ : ${f(v4((B / t) * 100))} %`, `Adhérents de moins de 35 ans : ${f(v4(((A + B) / t) * 100))} %`],
          br(`{${B}|40} = ${nf(B / t)}`, `{${A} + ${B}|40} = ${nf((A + B) / t)}`)
        ),
        N(
          "Calculer une estimation de l'âge moyen. Arrondir à l'unité.",
          Math.round((20 * A + 30 * B + 40 * C_ + 50 * D_) / t),
          `{20 × ${A} + 30 × ${B} + 40 × ${C_} + 50 × ${D_}|40} ${eg((20 * A + 30 * B + 40 * C_ + 50 * D_) / t, 0)} ${Math.round((20 * A + 30 * B + 40 * C_ + 50 * D_) / t)}`
        ),
        C(
          'Pourquoi cette moyenne est-elle seulement une estimation ?',
          'On a remplacé chaque âge par le centre de sa classe',
          ["Le nombre d'adhérents est inconnu", "Les classes n'ont pas la même amplitude", 'Les effectifs sont arrondis'],
          'Dans un regroupement en classes, on ne connaît plus les valeurs exactes.'
        )
      ];
    }
  );

  MN(
    'moy_pond',
    () => {
      let n: any;
      do {
        n = [R(2, 6), R(3, 7), R(1, 5)];
      } while (sum(n) !== 10);
      const v: any = [1, 2, 3],
        S: any = n[0] + 2 * n[1] + 3 * n[2];
      return [
        `On demande à 10 familles leur nombre d'enfants.${croise(v, [['Effectif', ...n]], 'Enfants')}`,
        X(
          'Calculer les produits valeur × effectif.',
          (f?: any) => [`1 × ${n[0]} = ${f(n[0])}`, `2 × ${n[1]} = ${f(2 * n[1])}`, `3 × ${n[2]} = ${f(3 * n[2])}`],
          'Chaque valeur compte autant de fois que son effectif.'
        ),
        X('Calculer la moyenne.', (f?: any) => [`Somme des produits : ${f(S)}`, `Moyenne : {${S}|${f(10)}} = ${f(S / 10)}`], "On divise par l'effectif total."),
        C(
          "Que signifie l'effectif " + n[1] + ' dans ce tableau ?',
          `${n[1]} familles ont 2 enfants`,
          [`2 familles ont ${n[1]} enfants`, `Il y a ${n[1]} enfants au total`, `Chaque famille a ${n[1]} enfants`],
          "La première ligne donne le nombre d'enfants, la seconde le nombre de familles."
        )
      ];
    },
    () => {
      const a: any = R(8, 12),
        b: any = R(10, 15),
        c: any = R(6, 16);
      return [
        `Un élève a eu trois notes sur 20 : ${a} (coefficient 1), ${b} (coefficient 2) et ${c} (coefficient 2).`,
        X(
          'Calculer le total des points et des coefficients.',
          (f?: any) => [`Points : ${f(a + 2 * b + 2 * c)}`, `Coefficients : ${f(5)}`],
          `${a} × 1 + ${b} × 2 + ${c} × 2 = ${a + 2 * b + 2 * c}`
        ),
        N('Calculer la moyenne.', (a + 2 * b + 2 * c) / 5, `{${a + 2 * b + 2 * c}|5} = ${nf((a + 2 * b + 2 * c) / 5)}`),
        N(
          'Calculer la moyenne si toutes les notes avaient le même coefficient. Arrondir au dixième si besoin.',
          rnd((a + b + c) / 3, 1),
          `{${a} + ${b} + ${c}|3} ${eg((a + b + c) / 3, 1)} ${nf(rnd((a + b + c) / 3, 1))}`
        ),
        C(
          "Quel est l'effet d'un grand coefficient ?",
          "La note a plus d'influence sur la moyenne",
          ['La note devient plus grande', 'La moyenne augmente toujours', 'La note compte moins'],
          'La note est comptée plusieurs fois.'
        )
      ];
    },
    () => {
      const m1: any = R(10, 13),
        m2: any = m1 + pick([1, 2]),
        n1: any = 20,
        n2: any = 30;
      return [
        `Dans un lycée, une classe de ${n1} élèves a une moyenne de ${m1} et une classe de ${n2} élèves a une moyenne de ${m2}.`,
        X(
          'Calculer le total des points de chaque classe.',
          (f?: any) => [`Première classe : ${f(n1 * m1)}`, `Seconde classe : ${f(n2 * m2)}`],
          'Total = moyenne × effectif'
        ),
        X(
          'Calculer la moyenne des 50 élèves.',
          (f?: any) => [`Total des points : ${f(n1 * m1 + n2 * m2)}`, `Moyenne : ${f((n1 * m1 + n2 * m2) / 50)}`],
          `{${n1 * m1 + n2 * m2}|50} = ${nf((n1 * m1 + n2 * m2) / 50)}`
        ),
        C(
          `Pourquoi cette moyenne est-elle différente de ${nf((m1 + m2) / 2)} ?`,
          "Les deux classes n'ont pas le même effectif",
          ['Les notes sont sur 20', 'Il y a une erreur de calcul', 'La première classe est meilleure'],
          'La classe la plus nombreuse compte davantage.'
        ),
        N(
          'Un nouvel élève arrive dans la première classe avec une moyenne de ' + (m1 - 1) + '. Calculer la nouvelle moyenne de cette classe, au centième.',
          rnd((n1 * m1 + m1 - 1) / 21, 2),
          `{${n1 * m1} + ${m1 - 1}|21} ≈ ${nf(rnd((n1 * m1 + m1 - 1) / 21, 2))}`
        )
      ];
    }
  );

  MN(
    'mediane',
    () => {
      const L: any = dif(5, 3, 20),
        s: any = tri_(L);
      return [
        `Voici les notes de cinq élèves :${D(L.join(' ; '))}`,
        X("Ranger les notes dans l'ordre croissant.", (f?: any) => [s.map((z?: any) => f(z)).join(' ; ')], "On écrit d'abord la plus petite."),
        X('Trouver la médiane.', (f?: any) => [`C'est la ${f(3)}^{e} valeur : ${f(s[2])}`], 'Deux notes sont avant et deux notes sont après.'),
        X("Calculer l'étendue.", (f?: any) => [`${f(s[4])} − ${f(s[0])} = ${f(s[4] - s[0])}`], 'Étendue = plus grande valeur − plus petite valeur')
      ];
    },
    () => {
      const s: any = tri_(dif(6, 10, 40)),
        L: any = shuffle(s),
        m: any = (s[2] + s[3]) / 2;
      return [
        `Voici les âges de six personnes :${D(L.join(' ; '))}`,
        X(
          'Trouver les deux valeurs du milieu de la série rangée.',
          (f?: any) => [`Troisième valeur : ${f(s[2])}`, `Quatrième valeur : ${f(s[3])}`],
          `Série rangée : ${s.join(' ; ')}`
        ),
        N('Calculer la médiane.', m, `{${s[2]} + ${s[3]}|2} = ${nf(m)}`),
        C(
          'Que signifie cette médiane ?',
          `La moitié des personnes a moins de ${nf(m)} ans`,
          [`La moyenne des âges est ${nf(m)} ans`, `Toutes les personnes ont ${nf(m)} ans`, `La personne la plus âgée a ${nf(m)} ans`],
          'Trois personnes sont en dessous et trois personnes sont au-dessus.'
        ),
        N('La personne la plus âgée est remplacée par une personne de 70 ans. Donner la nouvelle médiane.', m, 'Les deux valeurs du milieu ne changent pas.')
      ];
    },
    () => {
      const L: any = [
          [1500, 1600, 1600, 1700, 1800, 1900, 6000],
          [1400, 1500, 1600, 1700, 1700, 1800, 5000]
        ][R(0, 1)],
        S: any = sum(L),
        M_: any = Math.round(S / 7);
      return [
        `Une petite entreprise compte sept salariés. Voici leurs salaires, en euros :${D(L.map((z?: any) => nf(z)).join(' ; '))}`,
        X(
          "Donner la médiane et l'étendue.",
          (f?: any) => [`Médiane : ${f(L[3])} €`, `Étendue : ${f(L[6] - L[0])} €`],
          `La série est déjà rangée. ${nf(L[6])} − ${nf(L[0])} = ${nf(L[6] - L[0])}`
        ),
        X('Calculer la moyenne.', (f?: any) => [`Somme : ${f(S)} €`, `Moyenne ≈ ${f(M_)} €, à l'unité près`], `{${nf(S)}|7} ≈ ${nf(M_)}`),
        C(
          "Quel indicateur décrit le mieux le salaire d'un salarié habituel de l'entreprise ?",
          "La médiane, car elle n'est pas influencée par le salaire le plus élevé",
          ['La moyenne, car elle utilise tous les salaires', "L'étendue, car elle est la plus grande", "Le maximum, car c'est le plus haut salaire"],
          'Une seule valeur très élevée augmente beaucoup la moyenne.'
        ),
        N(
          'Calculer le nombre de salariés qui gagnent moins que la moyenne.',
          L.filter((z?: any) => z < M_).length,
          `On compte les salaires inférieurs à ${nf(M_)} €.`
        )
      ];
    }
  );

  MN(
    'l_quart',
    () => {
      const s: any = tri_(dif(8, 2, 30));
      return [
        `Voici une série rangée de huit valeurs :${D(s.join(' ; '))}`,
        X(
          'Trouver le rang des quartiles.',
          (f?: any) => [`Pour Q<sub>1</sub> : {8|4} = ${f(2)}`, `Pour Q<sub>3</sub> : {3 × 8|4} = ${f(6)}`],
          "On calcule 25 % et 75 % de l'effectif."
        ),
        X('Donner les quartiles.', (f?: any) => [`Q<sub>1</sub> = ${f(s[1])}`, `Q<sub>3</sub> = ${f(s[5])}`], 'On prend la 2^{e} et la 6^{e} valeur.'),
        X("Calculer l'écart interquartile.", (f?: any) => [`Q<sub>3</sub> − Q<sub>1</sub> = ${f(s[5] - s[1])}`], `${s[5]} − ${s[1]} = ${s[5] - s[1]}`)
      ];
    },
    () => {
      const s: any = tri_(dif(10, 5, 40)),
        m: any = (s[4] + s[5]) / 2;
      return [
        `On a relevé le nombre de clients d'un magasin pendant dix jours. Série rangée :${D(s.join(' ; '))}`,
        X(
          'Donner les quartiles.',
          (f?: any) => [`Q<sub>1</sub> = ${f(s[2])}`, `Q<sub>3</sub> = ${f(s[7])}`],
          '{10|4} = 2,5 : on prend la 3^{e} valeur. {3 × 10|4} = 7,5 : on prend la 8^{e} valeur.'
        ),
        N('Calculer la médiane.', m, `{${s[4]} + ${s[5]}|2} = ${nf(m)}`),
        X(
          'Donner les nombres nécessaires pour tracer la boîte à moustaches.',
          (f?: any) => [`Minimum : ${f(s[0])}`, `Maximum : ${f(s[9])}`, `Largeur de la boîte : ${f(s[7] - s[2])}`],
          'La boîte va de Q<sub>1</sub> à Q<sub>3</sub>.'
        ),
        C(
          'Que contient la boîte ?',
          'Au moins la moitié des valeurs',
          ['Toutes les valeurs', 'Un quart des valeurs', 'Seulement la médiane'],
          'Environ 25 % des valeurs sont avant la boîte et environ 25 % sont après.'
        )
      ];
    },
    () => {
      const m: any = R(9, 12);
      return [
        `On compare les notes de deux classes.${croise(
          ['Min', 'Q<sub>1</sub>', 'Médiane', 'Q<sub>3</sub>', 'Max'],
          [
            ['Classe A', 2, m - 4, m, m + 5, 20],
            ['Classe B', 5, m - 1, m, m + 2, 17]
          ],
          ''
        )}`,
        X('Calculer les étendues.', (f?: any) => [`Classe A : ${f(18)}`, `Classe B : ${f(12)}`], '20 − 2 = 18 et 17 − 5 = 12'),
        X('Calculer les écarts interquartiles.', (f?: any) => [`Classe A : ${f(9)}`, `Classe B : ${f(3)}`], 'Q<sub>3</sub> − Q<sub>1</sub>'),
        C(
          'Que peut-on conclure ?',
          'Les médianes sont égales, mais la classe B est plus homogène',
          ['La classe A est meilleure', 'La classe B est meilleure, car sa médiane est plus grande', 'Les deux classes ont les mêmes notes'],
          'Un petit écart interquartile indique des valeurs regroupées autour de la médiane.'
        ),
        C(
          `Dans la classe A, quelle part des élèves a une note supérieure ou égale à ${m + 5} ?`,
          'Environ un quart',
          ['Environ la moitié', 'Environ les trois quarts', 'Tous les élèves'],
          `${m + 5} est le troisième quartile.`
        )
      ];
    }
  );

  MN(
    'l_ecart',
    () => {
      const m: any = R(10, 14),
        A: any = [m - 1, m, m, m + 1],
        B: any = [m - 6, m - 2, m + 3, m + 5];
      return [
        `Deux élèves ont quatre notes chacun.${D(`Élève A : ${A.join(' ; ')}<br>Élève B : ${B.join(' ; ')}`)}`,
        X('Calculer les moyennes.', (f?: any) => [`Élève A : ${f(m)}`, `Élève B : ${f(m)}`], `Les deux sommes sont égales à ${4 * m}.`),
        X('Calculer les étendues.', (f?: any) => [`Élève A : ${f(2)}`, `Élève B : ${f(11)}`], br(`${m + 1} − ${m - 1} = 2`, `${m + 5} − ${m - 6} = 11`)),
        X(
          'Comparer les écarts types sans les calculer.',
          (f?: any) => [`Le plus petit écart type est celui de l'élève ${oN(f, 'A', ['A', 'B'])}.`],
          'Ses notes sont proches de la moyenne.'
        )
      ];
    },
    () => {
      const m: any = pick([250, 500]),
        a: any = pick([0.8, 1.2]),
        b: any = pick([3.5, 4.2]);
      return [
        `Deux machines remplissent des paquets de ${m} g. On contrôle un échantillon de chaque machine.${croise(
          ['Moyenne (g)', 'Écart type (g)'],
          [
            ['Machine A', m + 1, nf(a)],
            ['Machine B', m, nf(b)]
          ],
          ''
        )}`,
        C(
          'Quelle machine est la plus régulière ?',
          'La machine A, car son écart type est plus petit',
          [`La machine B, car sa moyenne est exactement ${m} g`, 'La machine B, car son écart type est plus grand', 'Les deux, car les moyennes sont proches'],
          'Un petit écart type indique des valeurs regroupées autour de la moyenne.'
        ),
        X(
          "Calculer l'intervalle [moyenne − 2σ ; moyenne + 2σ] pour la machine A.",
          (f?: any) => [`Borne inférieure : ${f(v4(m + 1 - 2 * a))} g`, `Borne supérieure : ${f(v4(m + 1 + 2 * a))} g`],
          `2 × ${nf(a)} = ${nf(2 * a)}`
        ),
        X(
          'Calculer le même intervalle pour la machine B.',
          (f?: any) => [`Borne inférieure : ${f(v4(m - 2 * b))} g`, `Borne supérieure : ${f(v4(m + 2 * b))} g`],
          `2 × ${nf(b)} = ${nf(2 * b)}`
        ),
        C(
          "Quelle est l'unité de l'écart type ?",
          'Le gramme',
          ['Le pourcentage', "Il n'a pas d'unité", 'Le nombre de paquets'],
          "L'écart type a la même unité que les valeurs."
        )
      ];
    },
    () => {
      const m: any = R(14, 20);
      return [
        `On relève la température dans deux villes. Ville A : moyenne ${m} °C et écart type 2 °C. Ville B : moyenne ${m} °C et écart type 8 °C.`,
        C(
          'Que peut-on dire du climat de ces villes ?',
          'Les températures varient beaucoup plus dans la ville B',
          ['La ville B est plus chaude', 'La ville A est plus chaude', 'Les deux climats sont identiques'],
          'Les moyennes sont égales, mais les écarts types sont différents.'
        ),
        X(
          "Calculer l'intervalle [moyenne − σ ; moyenne + σ] pour chaque ville.",
          (f?: any) => [`Ville A : de ${f(m - 2)} °C à ${f(m + 2)} °C`, `Ville B : de ${f(m - 8)} °C à ${f(m + 8)} °C`],
          "On soustrait, puis on ajoute l'écart type."
        ),
        C(
          `Une température de ${m + 7} °C est relevée. Dans quelle ville est-elle la plus habituelle ?`,
          'Ville B',
          ['Ville A', 'Autant dans les deux villes', 'Dans aucune des deux'],
          `L'écart à la moyenne est de 7 °C, inférieur à l'écart type de la ville B.`
        ),
        X(
          'Toutes les températures de la ville A augmentent de 3 °C.',
          (f?: any) => [`Nouvelle moyenne : ${f(m + 3)} °C`, `Nouvel écart type : ${f(2)} °C`],
          'Les écarts entre les valeurs ne changent pas.'
        )
      ];
    }
  );

  const PYT: any = [
    [3, 4, 5],
    [6, 8, 10],
    [5, 12, 13],
    [9, 12, 15],
    [8, 15, 17]
  ];
  MN(
    'pythagore',
    () => {
      const [a, b, c]: any = pick(PYT);
      return [
        ['Le triangle ABC est rectangle en B. On veut calculer AC.', triF(a + ' cm', b + ' cm', '?')],
        C(
          'Quelle égalité faut-il écrire ?',
          'AC^{2} = AB^{2} + BC^{2}',
          ['AB^{2} = AC^{2} + BC^{2}', 'AC = AB + BC', 'AC^{2} = AB^{2} − BC^{2}'],
          "[AC] est l'hypoténuse."
        ),
        X('Calculer les carrés.', (f?: any) => [`AB^{2} = ${f(a * a)}`, `BC^{2} = ${f(b * b)}`, `AC^{2} = ${f(c * c)}`], `${a * a} + ${b * b} = ${c * c}`),
        X('Calculer la longueur.', (f?: any) => [`AC = √${c * c} = ${f(c)} cm`], `${c}^{2} = ${c * c}`)
      ];
    },
    () => {
      const [a, b, c]: any = pick(PYT);
      return [
        `Une échelle de ${c} dm est posée contre un mur vertical. Son pied est à ${a} dm du mur.`,
        C(
          "Quel côté représente l'échelle dans le triangle rectangle ?",
          "L'hypoténuse",
          ["Le petit côté de l'angle droit", "Le grand côté de l'angle droit", 'La hauteur du triangle'],
          "L'échelle est en face de l'angle droit formé par le mur et le sol."
        ),
        X('Calculer la hauteur atteinte.', (f?: any) => [`${c}^{2} − ${a}^{2} = ${f(c * c - a * a)}`, `Hauteur : ${f(b)} dm`], `√${b * b} = ${b}`),
        N('Convertir cette hauteur en mètres.', b / 10, `{${b}|10} = ${nf(b / 10)}`),
        C(
          "On éloigne le pied de l'échelle du mur. Que devient la hauteur atteinte ?",
          'Elle diminue',
          ['Elle augmente', 'Elle ne change pas', "Elle devient égale à la longueur de l'échelle"],
          "La longueur de l'échelle ne change pas : si un côté augmente, l'autre diminue."
        )
      ];
    },
    () => {
      const L: any = pick([4, 6]),
        l: any = 3,
        h: any = pick([2.5, 2]),
        d: any = rnd(Math.hypot(L, l), 2),
        D_: any = rnd(Math.hypot(L, l, h), 2);
      return [
        `Une pièce rectangulaire mesure ${L} m sur ${l} m. Sa hauteur est de ${nf(h)} m. On veut savoir si une tige droite de 5,5 m peut entrer dans la pièce.`,
        X(
          'Calculer la diagonale du sol. Arrondir au centième si besoin.',
          (f?: any) => [`${L}^{2} + ${l}^{2} = ${f(L * L + l * l)}`, `Diagonale ${Number.isInteger(Math.hypot(L, l)) ? '=' : '≈'} ${f(d)} m`],
          `√${L * L + l * l} ${eg(Math.hypot(L, l))} ${nf(d)}`
        ),
        X(
          'Calculer la plus grande diagonale de la pièce, du sol au plafond.',
          (f?: any) => [`${L * L + l * l} + ${nf(h)}^{2} = ${f(L * L + l * l + h * h)}`, `Diagonale ≈ ${f(D_)} m, au centième près`],
          'On utilise un triangle rectangle formé par la diagonale du sol et la hauteur.'
        ),
        C(
          'La tige de 5,5 m peut-elle entrer dans la pièce ?',
          D_ >= 5.5 ? 'Oui, car la grande diagonale est plus longue' : 'Non, car même la grande diagonale est plus courte',
          [
            D_ >= 5.5 ? 'Non, car la pièce est moins longue que 5,5 m dans tous les sens' : 'Oui, car la grande diagonale est plus longue',
            'Oui, car le périmètre dépasse 5,5 m',
            `Non, car la hauteur est inférieure à 5,5 m`
          ],
          `On compare 5,5 et ${nf(D_)}.`
        )
      ];
    }
  );

  MN(
    'l_pythrec',
    () => {
      const [a, b, c]: any = pick(PYT);
      return [
        `Un triangle a des côtés de ${a} cm, ${b} cm et ${c} cm. On veut savoir s'il est rectangle.`,
        X('Calculer le carré du plus long côté.', (f?: any) => [`${f(c)}^{2} = ${f(c * c)}`], "Si le triangle est rectangle, ce côté est l'hypoténuse."),
        X(
          'Calculer la somme des carrés des deux autres côtés.',
          (f?: any) => [`${a}^{2} + ${b}^{2} = ${f(a * a + b * b)}`],
          `${a * a} + ${b * b} = ${a * a + b * b}`
        ),
        C(
          'Que faut-il conclure ?',
          'Les résultats sont égaux : le triangle est rectangle',
          ['Les résultats sont égaux : le triangle est isocèle', 'Les résultats sont différents : le triangle est rectangle', 'On ne peut pas conclure'],
          "C'est la réciproque du théorème de Pythagore."
        )
      ];
    },
    () => {
      const [a, b, c]: any = pick(PYT),
        o: any = alea() < 0.5,
        C_: any = o ? c : c + 1;
      return [
        `Le triangle MNP vérifie MN = ${a} cm, NP = ${b} cm et MP = ${C_} cm.`,
        X(
          'Comparer les carrés.',
          (f?: any) => [`MP^{2} = ${f(C_ * C_)}`, `MN^{2} + NP^{2} = ${f(a * a + b * b)}`],
          'On calcule séparément les deux résultats.'
        ),
        X(
          'Conclure avec ces résultats.',
          (f?: any) => [
            `Les deux résultats sont ${oN(f, o ? 'égaux' : 'différents', ['égaux', 'différents'])}.`,
            `Le triangle ${oN(f, o ? 'est' : "n'est pas", ['est', "n'est pas"])} rectangle.`
          ],
          o ? "L'égalité de Pythagore est vérifiée." : "L'égalité de Pythagore n'est pas vérifiée."
        ),
        C(
          "Si ce type de triangle est rectangle, où se trouve l'angle droit ?",
          'En N',
          ['En M', 'En P', 'Au milieu de [MP]'],
          "L'angle droit est en face du plus long côté, [MP]."
        )
      ];
    },
    () => {
      const [a, b, c]: any = pick([
          [30, 40, 50],
          [60, 80, 100],
          [90, 120, 150]
        ]),
        e: any = pick([1, 2]);
      return [
        `Pour vérifier qu'une étagère est perpendiculaire au mur, une personne marque un point à ${a} cm sur le mur et un point à ${b} cm sur l'étagère. Elle mesure ${c + e} cm entre les deux points.`,
        X(
          'Calculer la distance attendue pour un angle droit.',
          (f?: any) => [`${a}^{2} + ${b}^{2} = ${f(c * c)}`, `Distance : ${f(c)} cm`],
          `√${nf(c * c)} = ${c}`
        ),
        C(
          "Que peut-on dire de l'étagère ?",
          "Elle n'est pas perpendiculaire au mur",
          ['Elle est perpendiculaire au mur', 'Elle est parallèle au mur', 'On ne peut rien conclure'],
          `La distance mesurée, ${c + e} cm, est différente de ${c} cm.`
        ),
        C(
          "L'angle entre le mur et l'étagère est-il plus grand ou plus petit que 90° ?",
          'Plus grand, car la distance mesurée est trop grande',
          ['Plus petit, car la distance mesurée est trop grande', 'Égal à 90°', "Plus grand, car l'étagère est plus longue que le mur"],
          "Quand l'angle s'ouvre, les deux points s'éloignent."
        ),
        N("Calculer l'écart entre la distance mesurée et la distance attendue, en cm.", e, `${c + e} − ${c} = ${e}`)
      ];
    }
  );

  const thF: any = (a?: any, b?: any, c?: any, d?: any) =>
    fg(
      168,
      `<path d="M170 14L70 142H290Z" fill="#EEF0FF" stroke="#5B4BDB" stroke-width="3" stroke-linejoin="round"/>` +
        ln(116, 83, 235, 83, K[2], 3) +
        tt(170, 10, 'A', K[0], 15) +
        tt(104, 86, 'M', K[0], 15) +
        tt(248, 86, 'N', K[0], 15) +
        tt(60, 154, 'B', K[0], 15) +
        tt(300, 154, 'C', K[0], 15),
      'Configuration de Thalès : (MN) parallèle à (BC)'
    );
  MN(
    'b_thales',
    () => {
      const k: any = pick([2, 3]),
        a: any = R(2, 5),
        b: any = R(3, 6),
        c: any = R(2, 6);
      return [
        [`Les droites (MN) et (BC) sont parallèles. On donne AM = ${a} cm, AB = ${a * k} cm, AN = ${b} cm et MN = ${c} cm.`, thF()],
        X(
          "Écrire l'égalité de Thalès.",
          (f?: any) => [`{AM|AB} = {AN|${oN(f, 'AC', ['AC', 'BC', 'AB'])}} = {MN|${oN(f, 'BC', ['AC', 'BC', 'AB'])}}`],
          'Les côtés du petit triangle sont aux numérateurs.'
        ),
        X(
          "Calculer le coefficient d'agrandissement.",
          (f?: any) => [`{AB|AM} = {${a * k}|${a}} = ${f(k)}`],
          'On passe du petit triangle au grand en multipliant par ce nombre.'
        ),
        X(
          'Calculer les longueurs du grand triangle.',
          (f?: any) => [`AC = ${f(b * k)} cm`, `BC = ${f(c * k)} cm`],
          br(`${b} × ${k} = ${b * k}`, `${c} × ${k} = ${c * k}`)
        )
      ];
    },
    () => {
      const k: any = pick([4, 5, 8]),
        b: any = pick([1.5, 1.6, 1.8]),
        o: any = pick([2, 2.5, 3]);
      return [
        `Un bâton de ${nf(b)} m est planté verticalement. Son ombre mesure ${nf(o)} m. Au même moment, l'ombre d'un arbre mesure ${nf(o * k)} m. Les deux ombres se terminent au même point.`,
        C(
          'Pourquoi peut-on appliquer le théorème de Thalès ?',
          "Le bâton et l'arbre sont parallèles",
          ['Le bâton et son ombre sont parallèles', "L'arbre et le bâton ont la même hauteur", 'Les deux ombres ont la même longueur'],
          "Le bâton et l'arbre sont tous les deux verticaux."
        ),
        N('Calculer le coefficient entre les deux ombres.', k, `{${nf(o * k)}|${nf(o)}} = ${k}`),
        N("Calculer la hauteur de l'arbre, en mètres.", v4(b * k), `${nf(b)} × ${k} = ${nf(v4(b * k))}`),
        N("Calculer la distance entre le bâton et le pied de l'arbre, en mètres.", o * k - o, `${nf(o * k)} − ${nf(o)} = ${nf(o * k - o)}`)
      ];
    },
    () => {
      const o: any = alea() < 0.5,
        a: any = R(2, 4),
        k: any = R(2, 3),
        b: any = R(3, 5),
        C_: any = b * k + (o ? 0 : 1);
      return [
        [
          `On donne AM = ${a} cm, AB = ${a * k} cm, AN = ${b} cm et AC = ${C_} cm. Les points A, M, B et A, N, C sont alignés dans le même ordre. On veut savoir si les droites (MN) et (BC) sont parallèles.`,
          thF()
        ],
        X(
          'Calculer les produits en croix.',
          (f?: any) => [`AM × AC = ${f(a * C_)}`, `AN × AB = ${f(b * a * k)}`],
          'Les quotients {AM|AB} et {AN|AC} sont égaux si ces produits sont égaux.'
        ),
        X(
          'Conclure avec ces produits.',
          (f?: any) => [
            `Les quotients sont ${oN(f, o ? 'égaux' : 'différents', ['égaux', 'différents'])}.`,
            `Les droites ${oN(f, o ? 'sont' : 'ne sont pas', ['sont', 'ne sont pas'])} parallèles.`
          ],
          o ? "C'est la réciproque du théorème de Thalès." : 'Si les droites étaient parallèles, les quotients seraient égaux.'
        ),
        N('Calculer la longueur AC nécessaire pour que les droites soient parallèles, en cm.', b * k, `${b} × ${k} = ${b * k}`)
      ];
    }
  );

  MN(
    'aires',
    () => {
      const L: any = R(6, 12),
        l: any = R(3, 5),
        b: any = R(4, 10),
        h: any = 2 * R(2, 4),
        r: any = R(2, 6);
      return [
        `On étudie un rectangle de ${L} cm sur ${l} cm, un triangle de base ${b} cm et de hauteur ${h} cm, et un disque de rayon ${r} cm.`,
        N("Calculer l'aire du rectangle, en cm².", L * l, `${L} × ${l} = ${L * l}`),
        N("Calculer l'aire du triangle, en cm².", (b * h) / 2, `{${b} × ${h}|2} = ${(b * h) / 2}`),
        X(
          "Calculer l'aire du disque.",
          (f?: any) => [`Valeur exacte : ${f(r * r)}π cm²`, `Valeur arrondie au dixième : ${f(rnd(Math.PI * r * r, 1))} cm²`],
          `π × ${r}^{2} = ${r * r}π`
        )
      ];
    },
    () => {
      const L: any = pick([5, 6, 8]),
        l: any = pick([3, 4]),
        p: any = pick([12, 15, 18]);
      return [
        `Une chambre rectangulaire mesure ${L} m sur ${l} m. On veut poser du parquet vendu en paquets de 2 m², à ${p} € le paquet. On ajoute 10 % de surface pour les découpes.`,
        X(
          "Calculer l'aire à prévoir.",
          (f?: any) => [`Aire de la chambre : ${f(L * l)} m²`, `Avec 10 % de plus : ${f(v4(L * l * 1.1))} m²`],
          `${L * l} × 1,1 = ${nf(v4(L * l * 1.1))}`
        ),
        N(
          'Calculer le nombre de paquets à acheter.',
          Math.ceil((L * l * 1.1) / 2),
          `{${nf(v4(L * l * 1.1))}|2} = ${nf(v4((L * l * 1.1) / 2))}${v4((L * l * 1.1) / 2) % 1 ? ". On prend l'entier supérieur." : ''}`
        ),
        N(
          'Calculer le prix total, en euros.',
          Math.ceil((L * l * 1.1) / 2) * p,
          `${Math.ceil((L * l * 1.1) / 2)} × ${p} = ${Math.ceil((L * l * 1.1) / 2) * p}`
        ),
        N(
          'Calculer la longueur de plinthe nécessaire pour faire le tour de la chambre, en mètres.',
          2 * (L + l),
          `2 × (${L} + ${l}) = ${2 * (L + l)}. On calcule un périmètre, pas une aire.`
        )
      ];
    },
    () => {
      const c: any = pick([10, 20, 40]),
        r: any = c / 2,
        A: any = c * c,
        B: any = rnd(Math.PI * r * r, 1);
      return [
        `On découpe le plus grand disque possible dans une plaque carrée de ${c} cm de côté.`,
        X(
          "Calculer l'aire de la plaque et le rayon du disque.",
          (f?: any) => [`Aire de la plaque : ${f(A)} cm²`, `Rayon : ${f(r)} cm`],
          'Le diamètre du disque est égal au côté du carré.'
        ),
        N("Calculer l'aire du disque, en cm². Arrondir au dixième.", B, `π × ${r}^{2} ≈ ${nf(B)}`),
        N("Calculer l'aire des chutes, en cm², à partir du résultat arrondi.", v4(A - B), `${nf(A)} − ${nf(B)} = ${nf(v4(A - B))}`),
        C(
          'Quelle part de la plaque est perdue ?',
          'Environ 21 %',
          ['Environ 10 %', 'Environ 50 %', 'Environ 79 %'],
          `{${nf(v4(A - B))}|${nf(A)}} ≈ 0,21. Cette part ne dépend pas de la taille du carré.`
        )
      ];
    }
  );

  MN(
    'b_solides',
    () => {
      const p: any = pick([
          ['pavé droit', 6, 12, 8],
          ['cube', 6, 12, 8],
          ['prisme droit à base triangulaire', 5, 9, 6],
          ['pyramide à base carrée', 5, 8, 5]
        ]),
        q: any = p[0][1] === 'y' ? 'une' : 'un';
      return [
        `On étudie ${q} ${p[0]}.`,
        X(
          'Compter les éléments de ce solide.',
          (f?: any) => [`Nombre de faces : ${f(p[1])}`, `Nombre d'arêtes : ${f(p[2])}`, `Nombre de sommets : ${f(p[3])}`],
          'Une arête est un côté commun à deux faces. Un sommet est un coin.'
        ),
        X(
          'Calculer faces + sommets − arêtes.',
          (f?: any) => [`${p[1]} + ${p[3]} − ${p[2]} = ${f(2)}`],
          'Ce résultat est le même pour tous les solides de ce type.'
        ),
        C(
          "Quel solide n'a aucune arête droite ?",
          'La boule',
          ['Le cube', 'La pyramide', 'Le prisme droit'],
          "La surface d'une boule est entièrement arrondie."
        )
      ];
    },
    () => {
      const a: any = R(3, 6),
        b: any = R(2, 4),
        h: any = R(5, 9);
      return [
        `Une boîte en forme de pavé droit mesure ${a} cm sur ${b} cm sur ${h} cm.`,
        X(
          "Calculer l'aire des faces.",
          (f?: any) => [
            `Face de ${a} cm sur ${b} cm : ${f(a * b)} cm²`,
            `Face de ${a} cm sur ${h} cm : ${f(a * h)} cm²`,
            `Face de ${b} cm sur ${h} cm : ${f(b * h)} cm²`
          ],
          'Chaque face est un rectangle.'
        ),
        N(
          "Calculer l'aire totale des six faces, en cm².",
          2 * (a * b + a * h + b * h),
          `2 × (${a * b} + ${a * h} + ${b * h}) = ${2 * (a * b + a * h + b * h)}`
        ),
        N('Calculer la longueur totale de toutes les arêtes, en cm.', 4 * (a + b + h), `4 × (${a} + ${b} + ${h}) = ${4 * (a + b + h)}`)
      ];
    },
    () => {
      const r: any = R(3, 6),
        h: any = R(8, 12);
      return [
        `Une boîte de conserve a la forme d'un cylindre de rayon ${r} cm et de hauteur ${h} cm. On veut fabriquer une étiquette qui recouvre exactement la surface latérale.`,
        C(
          "Quelle est la forme de l'étiquette posée à plat ?",
          'Un rectangle',
          ['Un disque', 'Un triangle', 'Un trapèze'],
          "La surface latérale d'un cylindre se déroule en un rectangle."
        ),
        X(
          "Donner les dimensions de l'étiquette.",
          (f?: any) => [`Hauteur : ${f(h)} cm`, `Longueur ≈ ${f(rnd(2 * Math.PI * r, 1))} cm, au dixième près`],
          `La longueur est le périmètre du disque : 2 × π × ${r}`
        ),
        N(
          "Calculer l'aire de l'étiquette, en cm², à partir de la longueur arrondie. Arrondir à l'unité.",
          Math.round(h * rnd(2 * Math.PI * r, 1)),
          `${h} × ${nf(rnd(2 * Math.PI * r, 1))} ≈ ${Math.round(h * rnd(2 * Math.PI * r, 1))}`
        ),
        N('Donner le nombre de disques nécessaires pour fermer entièrement la boîte.', 2, 'Un disque pour le fond et un disque pour le couvercle.')
      ];
    }
  );

  MN(
    'n_agr',
    () => {
      const k: any = pick([2, 3, 4]),
        a: any = R(3, 5),
        b: any = R(6, 9);
      return [
        `Un rectangle mesure ${a} cm sur ${b} cm. On l'agrandit avec le coefficient ${k}.`,
        X(
          'Calculer les nouvelles dimensions.',
          (f?: any) => [`Côté de ${a} cm : il mesure maintenant ${f(a * k)} cm.`, `Côté de ${b} cm : il mesure maintenant ${f(b * k)} cm.`],
          `On multiplie chaque longueur par ${k}.`
        ),
        X(
          'Calculer les aires.',
          (f?: any) => [`Rectangle de départ : ${f(a * b)} cm²`, `Rectangle agrandi : ${f(a * b * k * k)} cm²`],
          br(`${a} × ${b} = ${a * b}`, `${a * k} × ${b * k} = ${a * b * k * k}`)
        ),
        N("Trouver le nombre par lequel l'aire a été multipliée.", k * k, `{${a * b * k * k}|${a * b}} = ${k * k} = ${k}^{2}`)
      ];
    },
    () => {
      const k: any = pick([0.1, 0.2]),
        L: any = R(3, 8) * 10,
        A: any = R(2, 9) * 100;
      return [
        `On fabrique une maquette de bâtiment avec le coefficient de réduction ${nf(k)}. Le bâtiment a une hauteur de ${L} m et une façade de ${A} m².`,
        N('Calculer la hauteur de la maquette, en mètres.', v4(L * k), `${L} × ${nf(k)} = ${nf(v4(L * k))}`),
        X(
          "Calculer l'aire de la façade de la maquette.",
          (f?: any) => [`${nf(k)}^{2} = ${f(v4(k * k))}`, `Aire : ${f(v4(A * k * k))} m²`],
          'Les aires sont multipliées par le carré du coefficient.'
        ),
        C(
          'Que deviennent les angles du bâtiment sur la maquette ?',
          'Ils ne changent pas',
          [`Ils sont multipliés par ${nf(k)}`, `Ils sont divisés par ${nf(k)}`, 'Ils deviennent tous droits'],
          'Un agrandissement ou une réduction conserve les angles.'
        ),
        N(`Par quel nombre faut-il multiplier le volume ?`, v4(k ** 3), `${nf(k)}^{3} = ${nf(v4(k ** 3))}`)
      ];
    },
    () => {
      const V: any = pick([200, 250, 500]),
        k: any = pick([2, 3]),
        p: any = pick([1.5, 2]);
      return [
        `Une bougie contient ${V} cm³ de cire. Une seconde bougie de même forme a toutes ses longueurs multipliées par ${k}. La première coûte ${nf(p)} € de cire.`,
        X(
          'Calculer le volume de la seconde bougie.',
          (f?: any) => [`${k}^{3} = ${f(k ** 3)}`, `Volume : ${f(V * k ** 3)} cm³`],
          'Les volumes sont multipliés par le cube du coefficient.'
        ),
        N('Calculer le prix de la cire de la seconde bougie, en euros.', p * k ** 3, `${nf(p)} × ${k ** 3} = ${nf(p * k ** 3)}`),
        X(
          "L'emballage de la première bougie demande 300 cm² de papier.",
          (f?: any) => [`Aire pour la seconde : ${f(300 * k * k)} cm²`],
          `300 × ${k}^{2} = ${nf(300 * k * k)}`
        ),
        C(
          `Une personne pense que la seconde bougie contient ${k} fois plus de cire. Quelle est son erreur ?`,
          'Elle multiplie le volume par le coefficient au lieu de son cube',
          ['Elle a oublié le papier', 'Elle devait diviser par le coefficient', 'Elle devait utiliser le carré du coefficient'],
          `La longueur, la largeur et la hauteur sont toutes multipliées par ${k}.`
        )
      ];
    }
  );
}
