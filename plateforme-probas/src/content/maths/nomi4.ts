/* Contenu migré depuis Maths en série (src/nomi4.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea } from '../../engine/random';
import { X, N, br, fg } from '../runtime';
import { oN, v4, eg, croise } from '../probas/outils';
import { MN, C } from '../notions/petits';
import { nf, R, shuffle, pick, rnd } from './content';
import { ln } from './figures';
import { K, tt } from './film';
import { sum } from './brevet';
/* =================== TROISIÈME et QUATRIÈME : petits exercices à plusieurs questions =================== */
{
  const pp: any = (v?: any) => (v < 0 ? `(${nf(v)})` : nf(v)),
    sg: any = (v?: any) => (v < 0 ? `− ${nf(-v)}` : `+ ${nf(v)}`),
    D: any = (t?: any) => `<div class="don">${t}</div>`,
    dif: any = (n?: any, a?: any, b?: any) => {
      const L: any = [];
      while (L.length < n) {
        const v: any = R(a, b);
        if (!L.includes(v)) L.push(v);
      }
      return L;
    };
  const PR: any = [2, 3, 5, 7, 11, 13],
    ON: any = (f?: any, o?: any, a?: any, b?: any) => oN(f, o ? a : b, [a, b]);

  MN(
    'n_premiers',
    () => {
      const L: any = shuffle([pick([11, 13, 17, 19, 23]), pick([21, 27, 33, 39]), pick([25, 35, 55]), pick([29, 31, 37])]),
        P: any = L.filter((n?: any) => [11, 13, 17, 19, 23, 29, 31, 37].includes(n)).sort((a?: any, b?: any) => a - b);
      return [
        `On considère les nombres ${L.join(' ; ')}.`,
        X(
          'Trouver les deux nombres premiers de cette liste.',
          (f?: any) => [`Le plus petit : ${f(P[0])}`, `Le plus grand : ${f(P[1])}`],
          'Un nombre premier a exactement deux diviseurs : 1 et lui-même.'
        ),
        C(
          "Pourquoi 1 n'est-il pas un nombre premier ?",
          'Il a un seul diviseur',
          ['Il est impair', 'Il est trop petit', 'Il a deux diviseurs'],
          'Le seul diviseur de 1 est 1.'
        ),
        X("Donner tous les diviseurs de 15, dans l'ordre croissant.", (f?: any) => [`${f(1)} ; ${f(3)} ; ${f(5)} ; ${f(15)}`], '1 × 15 = 15 et 3 × 5 = 15')
      ];
    },
    () => {
      const [a, b, c]: any = pick([
          [2, 3, 5],
          [2, 3, 7],
          [2, 5, 7],
          [3, 5, 7]
        ]),
        n: any = a * a * b * c;
      return [
        `On veut décomposer ${n} en produit de facteurs premiers.`,
        X(
          'Diviser par les nombres premiers successifs.',
          (f?: any) => [`${n} = ${a} × ${f(n / a)}`, `${n / a} = ${a} × ${f(n / a / a)}`, `${n / a / a} = ${b} × ${f(c)}`],
          "On divise tant que c'est possible par le plus petit nombre premier."
        ),
        C(
          `Quelle est la décomposition de ${n} ?`,
          `${a}^{2} × ${b} × ${c}`,
          [`${a} × ${b} × ${c}`, `${a} × ${b}^{2} × ${c}`, `${a * a * b} × ${c}`],
          `Le facteur ${a} apparaît deux fois.`
        ),
        X(
          'Utiliser la décomposition pour trouver des diviseurs.',
          (f?: any) => [`${a} × ${b} = ${f(a * b)}`, `${a}^{2} × ${c} = ${f(a * a * c)}`],
          'Tout produit de facteurs de la décomposition est un diviseur.'
        )
      ];
    },
    () => {
      const [g, a, b]: any = pick([
          [12, 5, 7],
          [18, 4, 5],
          [24, 3, 5],
          [15, 4, 7]
        ]),
        A: any = g * a,
        B: any = g * b;
      return [
        `Un fleuriste a ${A} roses et ${B} tulipes. Il veut faire le plus grand nombre possible de bouquets identiques, en utilisant toutes les fleurs.`,
        C(
          'Que faut-il chercher ?',
          `Le plus grand diviseur commun à ${A} et ${B}`,
          [`Le plus petit multiple commun à ${A} et ${B}`, `La somme de ${A} et ${B}`, `Le plus grand nombre premier inférieur à ${A}`],
          'Le nombre de bouquets doit diviser les deux quantités.'
        ),
        X(
          'Vérifier que 3 est un diviseur commun.',
          (f?: any) => [`{${A}|3} = ${f(A / 3)}`, `{${B}|3} = ${f(B / 3)}`],
          "Les deux quotients sont entiers, mais 3 n'est pas forcément le plus grand."
        ),
        N('Trouver le nombre maximal de bouquets.', g, `${A} = ${g} × ${a} et ${B} = ${g} × ${b}. Les nombres ${a} et ${b} n'ont que 1 comme diviseur commun.`),
        X("Donner la composition d'un bouquet.", (f?: any) => [`Roses : ${f(a)}`, `Tulipes : ${f(b)}`], br(`{${A}|${g}} = ${a}`, `{${B}|${g}} = ${b}`))
      ];
    }
  );

  MN(
    'c_irred',
    () => {
      const [a, b]: any = pick([
          [3, 4],
          [4, 9],
          [5, 6],
          [4, 7],
          [3, 8]
        ]),
        k: any = pick([6, 10, 12]);
      return [
        `On veut rendre irréductible la fraction {${a * k}|${b * k}}.`,
        X('Simplifier par 2.', (f?: any) => [`{${a * k}|${b * k}} = {${f((a * k) / 2)}|${f((b * k) / 2)}}`], 'On divise les deux nombres par 2.'),
        X('Terminer la simplification.', (f?: any) => [`{${(a * k) / 2}|${(b * k) / 2}} = {${f(a)}|${f(b)}}`], `On divise les deux nombres par ${k / 2}.`),
        C(
          'Pourquoi la fraction obtenue est-elle irréductible ?',
          `Le seul diviseur commun à ${a} et ${b} est 1`,
          [`${a} est plus petit que ${b}`, `${b} est un nombre pair`, `${a} et ${b} sont tous les deux premiers`],
          'On ne peut plus diviser les deux nombres par un même entier plus grand que 1.'
        )
      ];
    },
    () => {
      const [A, a2, B, b2, n, d]: any = pick([
        [84, '2^{2} × 3 × 7', 90, '2 × 3^{2} × 5', 14, 15],
        [60, '2^{2} × 3 × 5', 126, '2 × 3^{2} × 7', 10, 21],
        [70, '2 × 5 × 7', 84, '2^{2} × 3 × 7', 5, 6]
      ]);
      return [
        `On donne les décompositions ${A} = ${a2} et ${B} = ${b2}.`,
        N(`Trouver le plus grand diviseur commun à ${A} et ${B}.`, A / n, 'On multiplie les facteurs premiers présents dans les deux décompositions.'),
        X(`Rendre irréductible la fraction {${A}|${B}}.`, (f?: any) => [`{${A}|${B}} = {${f(n)}|${f(d)}}`], `On divise les deux nombres par ${A / n}.`),
        C(
          `La fraction {${n}|${d}} est-elle un nombre décimal ?`,
          `Non, car ${d} a un facteur premier différent de 2 et de 5`,
          ['Oui, car elle est irréductible', 'Oui, car toute fraction est un nombre décimal', 'Non, car elle est plus petite que 1'],
          "Une fraction irréductible est un nombre décimal quand son dénominateur n'a que des facteurs 2 et 5."
        )
      ];
    },
    () => {
      const [N_, a, b, n, d]: any = pick([
          [180, 84, 96, 7, 15],
          [240, 90, 150, 3, 8],
          [300, 126, 174, 21, 50]
        ]),
        g: any = N_ / d;
      return [
        `Un village compte ${N_} logements : ${a} appartements et ${b} maisons.`,
        X(
          'Écrire la fraction des appartements, puis la rendre irréductible.',
          (f?: any) => [`{${f(a)}|${f(N_)}} = {${f(n)}|${f(d)}}`],
          `On divise les deux nombres par ${g}.`
        ),
        X(
          'En déduire la fraction irréductible des maisons.',
          (f?: any) => [`1 − {${n}|${d}} = {${f(d - n)}|${f(d)}}`],
          `{${d}|${d}} − {${n}|${d}} = {${d - n}|${d}}`
        ),
        N(
          `Un autre village a la même proportion d'appartements et ${2 * d * 5} logements. Calculer son nombre d'appartements.`,
          10 * n,
          `{${n}|${d}} × ${10 * d} = ${10 * n}`
        ),
        C(
          `Une personne simplifie {${n + 10}|${d + 10}} en supprimant 10 en haut et en bas. Quelle est son erreur ?`,
          'On peut diviser les deux nombres par un même nombre, mais pas soustraire',
          ['Il fallait ajouter 10', 'Il fallait supprimer 10 seulement en haut', 'Il fallait multiplier les deux nombres par 10'],
          'Soustraire le même nombre change la valeur de la fraction.'
        )
      ];
    }
  );

  MN(
    'c_pneg',
    () => {
      const n: any = R(2, 5),
        m: any = R(2, 4);
      return [
        'On calcule avec des puissances de 10.',
        X(
          "Donner l'écriture décimale.",
          (f?: any) => [`10^{−1} = ${f(0.1)}`, `10^{−3} = ${f(0.001)}`, `10^{${n}} = ${f(10 ** n)}`],
          'Pour 10^{−3}, il y a trois chiffres après la virgule.'
        ),
        X(
          'Écrire avec une seule puissance de 10.',
          (f?: any) => [`10^{${n + 2}} × 10^{−${m}} = 10^{${f(n + 2 - m)}}`, `{10^{${n}}|10^{${m + 3}}} = 10^{${f(n - m - 3)}}`],
          'On ajoute les exposants pour un produit. On les soustrait pour un quotient.'
        ),
        X("Compléter l'inverse.", (f?: any) => [`10^{−${m}} = {1|10^{${f(m)}}}`], "10^{−_n} est l'inverse de 10^{_n}.")
      ];
    },
    () => {
      const a: any = R(12, 98) / 10,
        n: any = R(3, 6),
        b: any = pick([2, 3, 4]);
      return [
        'On utilise la notation scientifique : un nombre compris entre 1 et 10, multiplié par une puissance de 10.',
        X('Écrire en notation scientifique.', (f?: any) => [`${nf(a * 10 ** n)} = ${f(a)} × 10^{${f(n)}}`], `La virgule se déplace de ${n} rangs.`),
        X(
          'Écrire en notation scientifique un nombre plus petit que 1.',
          (f?: any) => [`${nf(v4(b * 0.001))} = ${f(b)} × 10^{${f(-3)}}`],
          `${b} millièmes = ${b} × 10^{−3}`
        ),
        X('Calculer un produit.', (f?: any) => [`(${b} × 10^{5}) × (2 × 10^{−2}) = ${f(2 * b)} × 10^{${f(3)}}`], `${b} × 2 = ${2 * b} et 5 + (−2) = 3`),
        C(
          'Quelle écriture est une notation scientifique ?',
          '3,4 × 10^{5}',
          ['34 × 10^{4}', '0,34 × 10^{6}', '3,4 × 5^{10}'],
          'Le premier nombre doit être compris entre 1 et 10, et la puissance doit être une puissance de 10.'
        )
      ];
    },
    () => {
      const k: any = pick([2, 4, 5]),
        d: any = pick([20, 40, 50]);
      return [
        `Un globule rouge a un diamètre de 7 × 10^{−6} m. Une bactérie a une longueur de ${k} × 10^{−6} m.`,
        X(
          'Écrire ces longueurs en micromètres. Un micromètre vaut 10^{−6} m.',
          (f?: any) => [`Globule rouge : ${f(7)} micromètres`, `Bactérie : ${f(k)} micromètres`],
          'On compte le nombre de fois 10^{−6} m.'
        ),
        X(
          'On aligne 1 000 globules rouges. Calculer la longueur obtenue.',
          (f?: any) => [`1 000 = 10^{${f(3)}}`, `Longueur : 7 × 10^{${f(-3)}} m`, `Longueur en millimètres : ${f(7)} mm`],
          '10^{3} × 10^{−6} = 10^{−3} et 10^{−3} m = 1 mm'
        ),
        N(
          `Un microscope grossit ${d * 10} fois. Calculer la longueur de l'image de la bactérie, en millimètres.`,
          v4((k * d * 10) / 1000),
          `${k} micromètres × ${d * 10} = ${nf(k * d * 10)} micromètres = ${nf(v4((k * d * 10) / 1000))} mm`
        )
      ];
    }
  );

  MN(
    'n_dbl',
    () => {
      const a: any = R(2, 6),
        b: any = R(2, 7);
      return [
        `On veut développer A = (_x + ${a})(_x + ${b}).`,
        X(
          'Calculer les quatre produits.',
          (f?: any) => [`_x × _x = _x^{${f(2)}}`, `_x × ${b} = ${f(b)}_x`, `${a} × _x = ${f(a)}_x`, `${a} × ${b} = ${f(a * b)}`],
          'Chaque terme de la première parenthèse multiplie chaque terme de la seconde.'
        ),
        X('Réduire le résultat.', (f?: any) => [`A = _x^{2} + ${f(a + b)}_x + ${f(a * b)}`], `${b}_x + ${a}_x = ${a + b}_x`),
        X(
          'Vérifier avec _x = 1.',
          (f?: any) => [`(1 + ${a})(1 + ${b}) = ${f((1 + a) * (1 + b))}`, `1 + ${a + b} + ${a * b} = ${f((1 + a) * (1 + b))}`],
          'Les deux écritures donnent le même résultat.'
        )
      ];
    },
    () => {
      const a: any = R(2, 4),
        b: any = R(2, 5),
        c: any = R(2, 6);
      return [
        `On considère les expressions B = (${a}_x + ${b})(_x − ${c}) et C = (_x + ${c})(_x − ${c}).`,
        X(
          'Développer B.',
          (f?: any) => [`B = ${f(a)}_x^{2} − ${f(a * c)}_x + ${f(b)}_x − ${f(b * c)}`],
          'Attention aux signes : un produit par −' + c + ' donne un signe −.'
        ),
        X('Réduire B.', (f?: any) => [`B = ${a}_x^{2} + (${f(b - a * c)})_x − ${b * c}`], `−${a * c} + ${b} = ${nf(b - a * c)}`),
        X("Développer C avec l'identité remarquable.", (f?: any) => [`C = _x^{2} − ${f(c * c)}`], '(_a + _b)(_a − _b) = _a^{2} − _b^{2}'),
        C(
          `Une personne écrit (_x + ${b})(_x + ${c}) = _x^{2} + ${b * c}. Quelle est son erreur ?`,
          `Elle a oublié les produits ${b} × _x et ${c} × _x`,
          [`Elle devait additionner ${b} et ${c}`, 'Elle devait écrire 2_x au lieu de _x^{2}', 'Elle a oublié un signe −'],
          'La double distributivité donne quatre produits.'
        )
      ];
    },
    () => {
      const a: any = R(5, 9),
        b: any = R(3, 4),
        x: any = 2;
      return [
        `Un terrain rectangulaire de ${a} m sur ${b} m est agrandi de _x mètres dans sa longueur et dans sa largeur.`,
        C(
          'Quelle expression donne la nouvelle aire ?',
          `(${a} + _x)(${b} + _x)`,
          [`${a * b} + _x`, `${a} × ${b} + _x^{2}`, `(${a} + _x) + (${b} + _x)`],
          'Aire = nouvelle longueur × nouvelle largeur'
        ),
        X(
          'Développer et réduire cette expression.',
          (f?: any) => [`_x^{2} + ${f(a + b)}_x + ${f(a * b)}`],
          `${a}_x + ${b}_x = ${a + b}_x et ${a} × ${b} = ${a * b}`
        ),
        X(
          'Calculer la nouvelle aire pour _x = 2.',
          (f?: any) => [`4 + ${f(2 * (a + b))} + ${a * b} = ${f((a + 2) * (b + 2))} m²`],
          `${a + 2} × ${b + 2} = ${(a + 2) * (b + 2)}`
        ),
        N("Calculer l'augmentation de l'aire, en m².", (a + 2) * (b + 2) - a * b, `${(a + 2) * (b + 2)} − ${a * b} = ${(a + 2) * (b + 2) - a * b}`)
      ];
    }
  );

  MN(
    'c_ident',
    () => {
      const a: any = R(3, 9),
        k: any = R(2, 6),
        b: any = R(2, 9);
      return [
        'Il faut développer ou factoriser des expressions.',
        X("Développer avec l'identité remarquable.", (f?: any) => [`(_x + ${a})(_x − ${a}) = _x^{2} − ${f(a * a)}`], `${a}^{2} = ${a * a}`),
        X("Factoriser avec l'identité remarquable.", (f?: any) => [`_x^{2} − ${b * b} = (_x + ${f(b)})(_x − ${f(b)})`], `${b * b} = ${b}^{2}`),
        X('Factoriser avec un facteur commun.', (f?: any) => [`${k}_x + ${k * b} = ${f(k)}(_x + ${f(b)})`], `${k * b} = ${k} × ${b}`)
      ];
    },
    () => {
      const n: any = pick([20, 30, 50, 100]),
        a: any = R(1, 3);
      return [
        `On peut calculer vite ${n + a} × ${n - a} avec l'identité (_a + _b)(_a − _b) = _a^{2} − _b^{2}.`,
        X('Écrire les deux facteurs.', (f?: any) => [`${n + a} = ${f(n)} + ${f(a)}`, `${n - a} = ${n} − ${f(a)}`], `Le nombre rond ${n} joue le rôle de _a.`),
        X(
          'Calculer le produit.',
          (f?: any) => [`${n}^{2} = ${f(n * n)}`, `${a}^{2} = ${f(a * a)}`, `${n + a} × ${n - a} = ${f(n * n - a * a)}`],
          `${nf(n * n)} − ${a * a} = ${nf(n * n - a * a)}`
        ),
        N(
          `Calculer de la même façon ${n + a}^{2} − ${n - a}^{2}.`,
          4 * n * a,
          `(${n + a} + ${n - a}) × (${n + a} − ${n - a}) = ${2 * n} × ${2 * a} = ${nf(4 * n * a)}`
        )
      ];
    },
    () => {
      const c: any = R(6, 10),
        x: any = R(2, 4);
      return [
        `Dans un carré de côté _x cm, on enlève un carré de ${x} cm de côté. On suppose _x supérieur à ${x}.`,
        C(
          "Quelle expression donne l'aire restante ?",
          `_x^{2} − ${x * x}`,
          [`(_x − ${x})^{2}`, `2_x − ${2 * x}`, `_x^{2} + ${x * x}`],
          `On soustrait l'aire du petit carré : ${x}^{2} = ${x * x}`
        ),
        X('Factoriser cette expression.', (f?: any) => [`(_x + ${f(x)})(_x − ${f(x)})`], '_a^{2} − _b^{2} = (_a + _b)(_a − _b)'),
        X(
          `Calculer l'aire pour _x = ${c} de deux façons.`,
          (f?: any) => [`${c}^{2} − ${x * x} = ${f(c * c - x * x)} cm²`, `${f(c + x)} × ${f(c - x)} = ${f(c * c - x * x)} cm²`],
          'Les deux expressions sont égales.'
        ),
        C(
          "L'aire restante peut être placée dans un rectangle de même aire. Quelles sont ses dimensions ?",
          `_x + ${x} et _x − ${x}`,
          [`_x et _x − ${x}`, `_x^{2} et ${x * x}`, `2_x et ${x}`],
          'La forme factorisée est un produit de deux longueurs.'
        )
      ];
    }
  );

  MN(
    'n_nul',
    () => {
      const a: any = R(2, 9),
        b: any = R(2, 9);
      return [
        `On veut résoudre l'équation (_x − ${a})(_x + ${b}) = 0.`,
        C(
          'Quelle propriété faut-il utiliser ?',
          'Un produit est nul quand au moins un facteur est nul',
          [
            'Un produit est nul quand tous les facteurs sont nuls',
            'Une somme est nulle quand ses termes sont positifs',
            'Un produit est nul quand les facteurs sont égaux'
          ],
          "Il suffit qu'un seul facteur soit égal à zéro."
        ),
        X(
          'Résoudre une équation par facteur.',
          (f?: any) => [`_x − ${a} = 0, donc _x = ${f(a)}`, `_x + ${b} = 0, donc _x = ${f(-b)}`],
          'On isole _x dans chaque équation.'
        ),
        X(
          'Vérifier la solution positive.',
          (f?: any) => [`(${a} − ${a}) × (${a} + ${b}) = ${f(0)} × ${f(a + b)} = ${f(0)}`],
          "Le produit d'un nombre par zéro est nul."
        )
      ];
    },
    () => {
      const p: any = R(2, 5),
        x: any = R(1, 6),
        a: any = R(2, 9);
      return [
        'Il faut résoudre deux équations.',
        X(
          `Résoudre (${p}_x − ${p * x})(_x + ${a}) = 0.`,
          (f?: any) => [`${p}_x = ${f(p * x)}, donc _x = ${f(x)}`, `_x = ${f(-a)}`],
          'On écrit que chaque facteur peut être nul.'
        ),
        X(
          `Résoudre _x^{2} = ${(x + 2) ** 2}.`,
          (f?: any) => [`Solution positive : ${f(x + 2)}`, `Solution négative : ${f(-x - 2)}`],
          'Deux nombres opposés ont le même carré.'
        ),
        C("Combien l'équation _x^{2} = −9 a-t-elle de solutions ?", '0', ['1', '2', '3'], "Le carré d'un nombre n'est jamais négatif.")
      ];
    },
    () => {
      const a: any = R(3, 8);
      return [
        `On considère l'équation _x^{2} = ${a}_x. Une personne divise les deux membres par _x et trouve une seule solution : ${a}.`,
        X('Vérifier que 0 est aussi une solution.', (f?: any) => [`0^{2} = ${f(0)}`, `${a} × 0 = ${f(0)}`], 'Les deux membres sont égaux.'),
        X(`Factoriser _x^{2} − ${a}_x.`, (f?: any) => [`_x^{2} − ${a}_x = _x(_x − ${f(a)})`], 'Le facteur commun est _x.'),
        X(
          "Donner toutes les solutions de l'équation.",
          (f?: any) => [`Plus petite solution : ${f(0)}`, `Plus grande solution : ${f(a)}`],
          'On utilise la propriété du produit nul.'
        ),
        C(
          "Quelle est l'erreur de cette personne ?",
          'Elle a divisé par _x, qui peut être égal à zéro',
          ['Elle devait multiplier par _x', `Elle devait trouver −${a}`, 'Elle devait diviser par 2'],
          'On ne peut pas diviser par zéro : la solution 0 a été perdue.'
        )
      ];
    }
  );

  MN(
    'n_lin',
    () => {
      const a: any = R(3, 9),
        k: any = R(4, 9);
      return [
        `On considère la fonction linéaire _f définie par _f(_x) = ${a}_x.`,
        X('Calculer des images.', (f?: any) => [`_f(0) = ${f(0)}`, `_f(5) = ${f(5 * a)}`, `_f(−2) = ${f(-2 * a)}`], `On multiplie chaque nombre par ${a}.`),
        N(`Trouver l'antécédent de ${a * k}.`, k, `{${a * k}|${a}} = ${k}`),
        C(
          'Quelle est la représentation graphique de _f ?',
          "Une droite qui passe par l'origine",
          ['Une droite horizontale', 'Une parabole', "Une droite qui ne passe pas par l'origine"],
          '_f(0) = 0 : le point (0 ; 0) appartient à la droite.'
        )
      ];
    },
    () => {
      const p: any = R(2, 6),
        m: any = R(3, 5);
      return [
        `Le prix du raisin est proportionnel à la masse achetée. ${m} kg coûtent ${m * p} €. On note _f(_x) le prix, en euros, de _x kg.`,
        X(
          'Trouver la fonction.',
          (f?: any) => [`Coefficient : {${m * p}|${m}} = ${f(p)}`, `_f(_x) = ${f(p)}_x`],
          "Le coefficient est le prix d'un kilogramme."
        ),
        X('Calculer des prix.', (f?: any) => [`_f(2,5) = ${f(2.5 * p)}`, `_f(8) = ${f(8 * p)}`], `On multiplie la masse par ${p}.`),
        N(`Calculer la masse achetée avec ${p * 7} €, en kg.`, 7, `{${p * 7}|${p}} = 7`),
        C('Quel point appartient à la droite qui représente _f ?', `(3 ; ${3 * p})`, [`(${3 * p} ; 3)`, `(3 ; ${p + 3})`, `(0 ; ${p})`], `_f(3) = ${3 * p}`)
      ];
    },
    () => {
      const t: any = pick([10, 20, 30]),
        q: any = 1 - t / 100;
      return [
        `Un magasin accorde une réduction de ${t} % sur tous les articles. On note _x l'ancien prix et _f(_x) le nouveau prix, en euros.`,
        X("Trouver l'expression de la fonction.", (f?: any) => [`Pourcentage restant : ${f(100 - t)} %`, `_f(_x) = ${f(q)}_x`], `100 − ${t} = ${100 - t}`),
        X('Calculer de nouveaux prix.', (f?: any) => [`_f(50) = ${f(50 * q)}`, `_f(120) = ${f(v4(120 * q))}`], `On multiplie l'ancien prix par ${nf(q)}.`),
        N(`Un article coûte maintenant ${nf(80 * q)} €. Calculer son ancien prix, en euros.`, 80, `{${nf(80 * q)}|${nf(q)}} = 80`),
        C(
          'Une carte de fidélité retire en plus 5 € au nouveau prix. Quelle fonction donne le prix final ?',
          `Une fonction affine : ${nf(q)}_x − 5`,
          [`Une fonction linéaire : ${nf(q)}_x`, `Une fonction linéaire : ${nf(v4(q - 0.05))}_x`, `Une fonction affine : 5_x + ${nf(q)}`],
          "On retire un nombre fixe : la fonction n'est plus linéaire."
        )
      ];
    }
  );

  const pap: any = () =>
    fg(
      150,
      ln(70, 20, 262, 134, K[5], 3) +
        ln(250, 20, 70, 134, K[5], 3) +
        ln(70, 20, 250, 20, K[2], 3) +
        ln(70, 134, 262, 134, K[2], 3) +
        tt(162, 66, 'A', K[0], 16) +
        tt(58, 20, 'N', K[0], 16) +
        tt(264, 20, 'M', K[0], 16) +
        tt(58, 142, 'B', K[0], 16) +
        tt(276, 142, 'C', K[0], 16),
      'Configuration papillon : les droites (MB) et (NC) se coupent en A'
    );
  MN(
    'c_threc',
    () => {
      const k: any = pick([2, 3]),
        a: any = R(2, 5),
        b: any = R(2, 5),
        c: any = R(3, 6);
      return [
        [
          `Les droites (MB) et (NC) se coupent en A. Les droites (MN) et (BC) sont parallèles. On donne AM = ${a} cm, AB = ${a * k} cm, AN = ${b} cm et MN = ${c} cm.`,
          pap()
        ],
        C(
          "Comment s'appelle cette configuration ?",
          'La configuration papillon',
          ['La configuration des triangles emboîtés', 'Un parallélogramme', 'Un triangle rectangle'],
          'Le point A est entre les deux droites parallèles.'
        ),
        X(
          "Écrire l'égalité de Thalès.",
          (f?: any) => [`{AM|AB} = {AN|${oN(f, 'AC', ['AB', 'AC', 'BC'])}} = {MN|${oN(f, 'BC', ['AB', 'AC', 'BC'])}}`],
          "Les côtés d'un triangle sont aux numérateurs, ceux de l'autre aux dénominateurs."
        ),
        X('Calculer les longueurs.', (f?: any) => [`AC = ${f(b * k)} cm`, `BC = ${f(c * k)} cm`], `Le coefficient est {${a * k}|${a}} = ${k}.`)
      ];
    },
    () => {
      const o: any = alea() < 0.5,
        a: any = R(2, 4),
        k: any = R(2, 3),
        b: any = R(3, 6),
        c: any = b * k + (o ? 0 : 2);
      return [
        [
          `Les droites (MB) et (NC) se coupent en A. On donne AM = ${a} cm, AB = ${a * k} cm, AN = ${b} cm et AC = ${c} cm. On veut savoir si (MN) et (BC) sont parallèles.`,
          pap()
        ],
        X(
          'Comparer les produits en croix.',
          (f?: any) => [`AM × AC = ${f(a * c)}`, `AB × AN = ${f(a * k * b)}`],
          'Les quotients {AM|AB} et {AN|AC} sont égaux si ces produits sont égaux.'
        ),
        X(
          'Conclure sur les droites.',
          (f?: any) => [`Les quotients sont ${ON(f, o, 'égaux', 'différents')}.`, `Les droites (MN) et (BC) ${ON(f, o, 'sont', 'ne sont pas')} parallèles.`],
          o ? "C'est la réciproque du théorème de Thalès." : 'Si les droites étaient parallèles, les quotients seraient égaux.'
        ),
        C(
          "Quelle information faut-il vérifier sur les points avant d'utiliser la réciproque ?",
          'Leur ordre sur les deux droites',
          ['Leur distance au point A est entière', 'Ils forment un triangle rectangle', 'Ils sont tous sur la même droite'],
          'M, A, B et N, A, C doivent être alignés dans le même ordre.'
        )
      ];
    },
    () => {
      const h: any = pick([1.5, 1.6]),
        d: any = pick([2, 3]),
        k: any = pick([4, 5, 10]);
      return [
        `Pour mesurer la hauteur d'un arbre, une personne pose un petit miroir au sol. Ses yeux sont à ${nf(h)} m du sol et ses pieds à ${d} m du miroir. Elle voit le sommet de l'arbre quand le miroir est à ${d * k} m du pied de l'arbre. On admet que les deux triangles formés ont leurs côtés proportionnels.`,
        N('Calculer le coefficient entre les deux distances au sol.', k, `{${d * k}|${d}} = ${k}`),
        N("Calculer la hauteur de l'arbre, en mètres.", v4(h * k), `${nf(h)} × ${k} = ${nf(v4(h * k))}`),
        N(
          'Une autre personne, dont les yeux sont à 1,8 m du sol, regarde le même arbre avec le miroir au même endroit. Calculer sa distance au miroir, en mètres.',
          v4((1.8 * d) / h),
          `{1,8|${nf(v4(h * k))}} = {distance|${d * k}}, donc la distance est égale à {1,8 × ${d * k}|${nf(v4(h * k))}} = ${nf(v4((1.8 * d) / h))}`
        ),
        C(
          'Pourquoi les deux triangles ont-ils chacun un angle droit ?',
          "La personne et l'arbre sont verticaux et le sol est horizontal",
          ['Le miroir est petit', 'Les deux triangles ont la même taille', "Le sommet de l'arbre est très haut"],
          'Une droite verticale et une droite horizontale sont perpendiculaires.'
        )
      ];
    }
  );

  MN(
    'c_sembl',
    () => {
      const a: any = R(35, 60),
        b: any = R(62, 80);
      return [
        `Le triangle ABC a un angle de ${a}° en A et un angle de ${b}° en B. Le triangle DEF a un angle de ${a}° en D et un angle de ${180 - a - b}° en F.`,
        X('Calculer les angles manquants.', (f?: any) => [`Angle en C : ${f(180 - a - b)}°`, `Angle en E : ${f(b)}°`], `180 − ${a} − ${b} = ${180 - a - b}`),
        C(
          'Que peut-on dire de ces triangles ?',
          'Ils sont semblables, car leurs angles sont égaux deux à deux',
          ['Ils sont égaux, car leurs angles sont égaux', 'Ils sont rectangles', 'On ne peut rien dire sans les longueurs'],
          'Deux angles égaux suffisent pour affirmer que deux triangles sont semblables.'
        ),
        X(
          'Associer les sommets.',
          (f?: any) => [`A correspond à ${oN(f, 'D', ['D', 'E', 'F'])}`, `B correspond à ${oN(f, 'E', ['D', 'E', 'F'])}`],
          'Les sommets qui se correspondent ont le même angle.'
        )
      ];
    },
    () => {
      const [x, y, z]: any = pick([
          [3, 4, 6],
          [4, 5, 7],
          [5, 6, 8]
        ]),
        k: any = pick([2, 3, 1.5]);
      return [
        `Les triangles ABC et DEF sont semblables. Dans le triangle ABC, AB = ${x} cm, BC = ${y} cm et AC = ${z} cm. Le côté [DE], qui correspond à [AB], mesure ${nf(x * k)} cm.`,
        N("Calculer le coefficient d'agrandissement.", k, `{${nf(x * k)}|${x}} = ${nf(k)}`),
        X(
          'Calculer les autres côtés de DEF.',
          (f?: any) => [`EF = ${f(y * k)} cm`, `DF = ${f(z * k)} cm`],
          br(`${y} × ${nf(k)} = ${nf(y * k)}`, `${z} × ${nf(k)} = ${nf(z * k)}`)
        ),
        X(
          'Comparer les périmètres.',
          (f?: any) => [`Périmètre de ABC : ${f(x + y + z)} cm`, `Périmètre de DEF : ${f((x + y + z) * k)} cm`],
          `Le périmètre est aussi multiplié par ${nf(k)}.`
        ),
        N("Trouver le nombre par lequel l'aire est multipliée.", k * k, `${nf(k)}^{2} = ${nf(k * k)}`)
      ];
    },
    () => {
      const o: any = alea() < 0.5,
        k: any = 1.5,
        T1: any = [4, 6, 8],
        T2: any = [6, 9, o ? 12 : 13];
      return [
        `Un logo triangulaire a des côtés de 4 cm, 6 cm et 8 cm. Une affiche montre un triangle de 60 cm, 90 cm et ${o ? 120 : 130} cm. On veut savoir si l'affiche respecte la forme du logo.`,
        X(
          'Calculer les quotients des côtés correspondants.',
          (f?: any) => [`{60|4} = ${f(15)}`, `{90|6} = ${f(15)}`, `{${o ? 120 : 130}|8} = ${f((o ? 120 : 130) / 8)}`],
          'On associe les côtés du plus petit au plus grand.'
        ),
        X(
          'Conclure sur la forme.',
          (f?: any) => [`Les longueurs ${ON(f, o, 'sont', 'ne sont pas')} proportionnelles.`, `Les triangles ${ON(f, o, 'sont', 'ne sont pas')} semblables.`],
          o ? 'Les trois quotients sont égaux.' : 'Le dernier quotient est différent.'
        ),
        X(
          "Calculer les côtés d'un triangle semblable au logo, avec un petit côté de 10 cm.",
          (f?: any) => [`Coefficient : ${f(2.5)}`, `Autres côtés : ${f(15)} cm et ${f(20)} cm`],
          '{10|4} = 2,5 ; 6 × 2,5 = 15 ; 8 × 2,5 = 20'
        )
      ];
    }
  );

  MN(
    'c_homo',
    () => {
      const k: any = pick([2, 3]),
        a: any = R(2, 6);
      return [
        `Une homothétie de centre O et de rapport ${k} transforme le segment [AB] en [A′B′]. On donne OA = ${a} cm et AB = ${a + 2} cm.`,
        X('Calculer des longueurs.', (f?: any) => [`OA′ = ${f(a * k)} cm`, `A′B′ = ${f((a + 2) * k)} cm`], `Toutes les longueurs sont multipliées par ${k}.`),
        C(
          'Où se trouve le point A′ ?',
          'Sur la demi-droite [OA)',
          ['Au milieu de [OA]', "De l'autre côté de O par rapport à A", 'Sur la droite perpendiculaire à (OA)'],
          'Le rapport est positif : A et A′ sont du même côté de O.'
        ),
        C(
          'Que peut-on dire des droites (AB) et (A′B′) ?',
          'Elles sont parallèles',
          ['Elles sont perpendiculaires', 'Elles se coupent en O', 'Elles sont confondues'],
          'Une homothétie transforme une droite en une droite parallèle.'
        )
      ];
    },
    () => {
      const n: any = pick([5, 6, 8, 9, 10, 12]);
      return [
        `Une roue de vélo décorée est inchangée quand on la fait tourner autour de son centre d'un angle bien choisi. Son motif est répété ${n} fois régulièrement.`,
        N('Calculer le plus petit angle de rotation qui laisse la roue inchangée, en degrés.', 360 / n, `{360|${n}} = ${360 / n}`),
        X(
          "Trouver d'autres angles qui conviennent.",
          (f?: any) => [`Pour deux motifs : ${f(720 / n)}°`, `Pour trois motifs : ${f(1080 / n)}°`],
          `On multiplie ${360 / n}° par le nombre de motifs.`
        ),
        C(
          'Que conserve une rotation ?',
          'Les longueurs, les angles et les aires',
          ['Seulement les angles', 'Seulement les aires', 'Rien, la figure est agrandie'],
          'La figure tourne sans être déformée.'
        )
      ];
    },
    () => {
      const L: any = R(3, 6),
        l: any = 2,
        k: any = pick([0.5, 2, 1.5]);
      return [
        `Un rectangle de ${L * 2} cm sur ${l * 2} cm est transformé par une homothétie de rapport −${nf(k)}.`,
        X(
          "Calculer les dimensions de l'image.",
          (f?: any) => [`Longueur : ${f(L * 2 * k)} cm`, `Largeur : ${f(l * 2 * k)} cm`],
          `Les longueurs sont multipliées par ${nf(k)}, sans le signe.`
        ),
        C(
          'Que signifie le signe − du rapport ?',
          "L'image est de l'autre côté du centre",
          ["L'image a des longueurs négatives", "L'image est toujours plus petite", "L'image est identique au rectangle"],
          "Un point et son image sont de part et d'autre du centre."
        ),
        X(
          'Comparer les aires.',
          (f?: any) => [`Aire de départ : ${f(4 * L * l)} cm²`, `Aire de l'image : ${f(4 * L * l * k * k)} cm²`],
          `L'aire est multipliée par ${nf(k)}^{2} = ${nf(k * k)}.`
        ),
        N(
          "Trouver le rapport positif de l'homothétie qui permet de revenir aux longueurs de départ. Arrondir au centième si besoin.",
          rnd(1 / k, 2),
          `{1|${nf(k)}} ${eg(1 / k)} ${nf(rnd(1 / k, 2))}`
        )
      ];
    }
  );

  MN(
    'c_boule',
    () => {
      const r: any = R(3, 9);
      return [
        `On étudie une boule de rayon ${r} cm.`,
        X("Calculer l'aire de sa surface.", (f?: any) => [`4 × π × ${r}^{2} = ${f(4 * r * r)}π cm²`], `4 × ${r * r} = ${4 * r * r}`),
        X(
          'Calculer son volume.',
          (f?: any) => [`${r}^{3} = ${f(r ** 3)}`, `Volume ≈ ${f(Math.round((4 / 3) * Math.PI * r ** 3))} cm³, à l'unité près`],
          `{4|3} × π × ${r ** 3} ≈ ${nf(Math.round((4 / 3) * Math.PI * r ** 3))}`
        ),
        C(
          `Un point est à ${r} cm du centre. Où se trouve-t-il ?`,
          'Sur la sphère',
          ['Au centre de la boule', "À l'extérieur de la boule", "Au milieu d'un rayon"],
          'La sphère contient tous les points situés à cette distance du centre.'
        )
      ];
    },
    () => {
      const r: any = pick([10, 12, 15]),
        h: any = 2 * r;
      return [
        `Un ballon de rayon ${r} cm est rangé dans une boîte cylindrique de même rayon et de hauteur ${h} cm.`,
        N(
          "Calculer le volume du ballon, en cm³. Arrondir à l'unité.",
          Math.round((4 / 3) * Math.PI * r ** 3),
          `{4|3} × π × ${r}^{3} ≈ ${nf(Math.round((4 / 3) * Math.PI * r ** 3))}`
        ),
        N(
          "Calculer le volume de la boîte, en cm³. Arrondir à l'unité.",
          Math.round(Math.PI * r * r * h),
          `π × ${r}^{2} × ${h} ≈ ${nf(Math.round(Math.PI * r * r * h))}`
        ),
        C(
          'Quelle fraction de la boîte le ballon occupe-t-il ?',
          '{2|3}',
          ['{1|2}', '{3|4}', '{1|3}'],
          'On divise le volume du ballon par celui de la boîte : le quotient est environ égal à 0,67.'
        ),
        N(
          'Calculer le volume libre dans la boîte, en cm³, à partir des résultats arrondis.',
          Math.round(Math.PI * r * r * h) - Math.round((4 / 3) * Math.PI * r ** 3),
          'On soustrait les deux volumes.'
        )
      ];
    },
    () => {
      const r: any = 3,
        n: any = pick([4, 5, 6]);
      return [
        `Une glacière contient ${n * 1000} cm³ de crème glacée. Une cuillère forme des boules de 3 cm de rayon.`,
        X(
          "Calculer le volume d'une boule.",
          (f?: any) => [`Valeur exacte : ${f(36)}π cm³`, `Valeur arrondie à l'unité : ${f(113)} cm³`],
          '{4|3} × 27 = 36 et 36π ≈ 113'
        ),
        N(
          'Calculer le nombre de boules complètes, à partir du volume arrondi.',
          Math.floor((n * 1000) / 113),
          `{${nf(n * 1000)}|113} ≈ ${nf(rnd((n * 1000) / 113, 1))}. On garde l'entier inférieur.`
        ),
        N("Une autre cuillère a un rayon deux fois plus petit. Par combien le volume d'une boule est-il divisé ?", 8, '2^{3} = 8'),
        N(
          'Un cornet contient 2 grosses boules. Calculer le nombre de cornets complets.',
          Math.floor(Math.floor((n * 1000) / 113) / 2),
          "On divise le nombre de boules par 2 et on garde l'entier inférieur."
        )
      ];
    }
  );

  MN(
    'c_sphere',
    () => {
      const la: any = R(20, 60),
        lo: any = R(10, 120),
        n: any = alea() < 0.5,
        e: any = alea() < 0.5;
      return [
        `Une ville a pour coordonnées ${la}° ${n ? 'Nord' : 'Sud'} et ${lo}° ${e ? 'Est' : 'Ouest'}.`,
        X('Lire les coordonnées.', (f?: any) => [`Latitude : ${f(la)}°`, `Longitude : ${f(lo)}°`], 'La latitude est toujours donnée en premier.'),
        X(
          'Situer la ville.',
          (f?: any) => [`Elle est dans l'hémisphère ${ON(f, n, 'Nord', 'Sud')}.`, `Elle est à ${ON(f, !e, "l'ouest", "l'est")} du méridien de Greenwich.`],
          'On lit les deux points cardinaux.'
        ),
        C("Quelle est la latitude de l'équateur ?", '0°', ['90°', '180°', '360°'], "La latitude est mesurée à partir de l'équateur.")
      ];
    },
    () => {
      const lo: any = pick([15, 30, 45, 60, 75]);
      return [
        `La Terre fait un tour complet, soit 360°, en 24 heures. Une ville A est sur le méridien de Greenwich. Une ville B est à la longitude ${lo}° Est.`,
        N("Calculer l'angle dont tourne la Terre en une heure, en degrés.", 15, '{360|24} = 15'),
        N('Calculer le décalage horaire théorique entre A et B, en heures.', lo / 15, `{${lo}|15} = ${lo / 15}`),
        N(
          "Il est 10 h dans la ville A. Donner l'heure théorique dans la ville B.",
          10 + lo / 15,
          `Le Soleil se lève plus tôt à l'est : 10 + ${lo / 15} = ${10 + lo / 15}`
        ),
        C(
          'Que peut-on dire de deux villes situées sur le même méridien ?',
          'Elles ont la même longitude',
          ['Elles ont la même latitude', "Elles sont sur l'équateur", 'Elles sont dans le même hémisphère'],
          'Un méridien joint les deux pôles : tous ses points ont la même longitude.'
        )
      ];
    },
    () => {
      const a: any = pick([10, 20, 30, 40]),
        b: any = a + pick([9, 18, 36]);
      return [
        `On considère la Terre comme une sphère dont un méridien complet mesure 40 000 km. Deux villes sont sur le même méridien, aux latitudes ${a}° Nord et ${b}° Nord.`,
        N("Calculer l'écart entre les latitudes, en degrés.", b - a, `${b} − ${a} = ${b - a}`),
        X(
          'Calculer la distance entre les villes le long du méridien.',
          (f?: any) => [`Fraction du tour : {${b - a}|${f(360)}}`, `Distance : ${f((40000 * (b - a)) / 360)} km`],
          `40 000 × {${b - a}|360} = ${nf((40000 * (b - a)) / 360)}`
        ),
        N('Calculer le rayon de la Terre, en km. Arrondir à la centaine.', 6400, '{40 000|2π} ≈ 6 366, arrondi à 6 400'),
        C(
          "Une troisième ville est à la même distance de la première, mais vers l'est. A-t-elle la même longitude ?",
          'Non, car elle est sur un autre méridien',
          ['Oui, car la distance est la même', 'Oui, car elle est dans le même hémisphère', 'Non, car sa latitude est nulle'],
          "En allant vers l'est, la longitude change."
        )
      ];
    }
  );

  MN(
    'moyenne',
    () => {
      const m: any = R(8, 14),
        d: any = shuffle([-3, -1, 0, 1, 3]),
        L: any = d.map((z?: any) => m + z);
      return [
        `Voici cinq notes obtenues par un élève :${D(L.join(' ; '))}`,
        X('Calculer la moyenne.', (f?: any) => [`Somme des notes : ${f(5 * m)}`, `Nombre de notes : ${f(5)}`, `Moyenne : ${f(m)}`], `{${5 * m}|5} = ${m}`),
        X("Calculer l'étendue.", (f?: any) => [`${f(m + 3)} − ${f(m - 3)} = ${f(6)}`], 'Étendue = plus grande valeur − plus petite valeur'),
        C(
          "L'élève obtient une sixième note égale à sa moyenne. Que devient la moyenne ?",
          'Elle ne change pas',
          ['Elle augmente', 'Elle diminue', 'Elle double'],
          `{${5 * m} + ${m}|6} = ${m}`
        )
      ];
    },
    () => {
      const m: any = R(11, 14),
        L: any = [m - 2, m + 1, m - 1],
        x: any = 4 * m - sum(L);
      return [
        `Une joueuse a marqué ${L.join(', ')} points pendant ses trois premiers matchs. Elle veut obtenir une moyenne de ${m} points sur quatre matchs.`,
        N('Calculer la moyenne des trois premiers matchs. Arrondir au dixième.', rnd(sum(L) / 3, 1), `{${sum(L)}|3} ≈ ${nf(rnd(sum(L) / 3, 1))}`),
        N('Calculer le total de points nécessaire sur quatre matchs.', 4 * m, `4 × ${m} = ${4 * m}`),
        N('Calculer le nombre de points à marquer au quatrième match.', x, `${4 * m} − ${sum(L)} = ${x}`),
        C(
          `Elle marque finalement ${x + 4} points. Que devient sa moyenne par rapport à ${m} ?`,
          'Elle augmente de 1 point',
          ['Elle augmente de 4 points', 'Elle ne change pas', 'Elle diminue de 1 point'],
          'Les 4 points supplémentaires sont partagés entre quatre matchs.'
        )
      ];
    },
    () => {
      const m: any = R(10, 16),
        A: any = [m, m, m, m, m].map((z?: any, i?: any) => z + [-1, 1, 0, 2, -2][i]),
        B: any = [m, m, m, m, m].map((z?: any, i?: any) => z + [-7, 6, 8, -9, 2][i]);
      return [
        `On a relevé la température à midi pendant cinq jours dans deux villes, en °C.${croise(
          ['L', 'M', 'M', 'J', 'V'],
          [
            ['Ville A', ...A],
            ['Ville B', ...B]
          ],
          'Jour'
        )}`,
        X('Calculer les moyennes.', (f?: any) => [`Ville A : ${f(m)} °C`, `Ville B : ${f(m)} °C`], `Les deux sommes sont égales à ${5 * m}.`),
        X('Calculer les étendues.', (f?: any) => [`Ville A : ${f(4)} °C`, `Ville B : ${f(17)} °C`], br(`${m + 2} − ${m - 2} = 4`, `${m + 8} − ${m - 9} = 17`)),
        C(
          'Que peut-on conclure ?',
          'Les moyennes sont égales, mais la ville B a des températures plus variables',
          ['La ville B est plus chaude', 'La ville A est plus chaude', 'Les deux villes ont eu les mêmes températures'],
          "L'étendue montre l'écart entre le jour le plus chaud et le jour le plus froid."
        )
      ];
    }
  );

  MN(
    'l_fluct',
    () => {
      const n: any = 50,
        a: any = R(18, 23),
        b: any = R(26, 31);
      return [
        `Deux élèves lancent chacun ${n} fois une pièce équilibrée. Le premier obtient ${a} fois « face » et le second ${b} fois.`,
        X(
          'Calculer la fréquence de « face » pour chaque élève.',
          (f?: any) => [`Premier élève : ${f(a / n)}`, `Second élève : ${f(b / n)}`],
          br(`{${a}|50} = ${nf(a / n)}`, `{${b}|50} = ${nf(b / n)}`)
        ),
        N("Donner la probabilité d'obtenir « face ».", 0.5, 'La pièce est équilibrée : les deux côtés ont la même probabilité.'),
        C(
          'Comment expliquer la différence entre les deux fréquences ?',
          "C'est la fluctuation : les résultats varient d'un échantillon à l'autre",
          ['La pièce est truquée', "Le premier élève s'est trompé", 'La probabilité change à chaque lancer'],
          'Le hasard donne des résultats différents à chaque série de lancers.'
        )
      ];
    },
    () => {
      const L: any = [
        [10, 3],
        [100, 13],
        [1000, 170],
        [10000, 1664]
      ];
      return [
        `On simule des lancers d'un dé équilibré à six faces et on compte les « 6 ».${croise(
          L.map((z?: any) => nf(z[0])),
          [['Nombre de 6', ...L.map((z?: any) => nf(z[1]))]],
          'Lancers'
        )}`,
        X(
          'Calculer les fréquences du « 6 ».',
          (f?: any) => [`10 lancers : ${f(0.3)}`, `100 lancers : ${f(0.13)}`, `1 000 lancers : ${f(0.17)}`],
          'On divise le nombre de 6 par le nombre de lancers.'
        ),
        N("Calculer la probabilité d'obtenir « 6 ». Arrondir au millième.", 0.167, '{1|6} ≈ 0,167'),
        C(
          'Que montre ce tableau ?',
          'La fréquence se rapproche de la probabilité quand le nombre de lancers augmente',
          ['La fréquence est toujours égale à la probabilité', 'Le dé est truqué', 'La probabilité augmente avec le nombre de lancers'],
          '{1 664|10 000} = 0,1664, très proche de {1|6}.'
        )
      ];
    },
    () => {
      const p: any = pick([0.4, 0.6, 0.2]),
        n: any = 200,
        k: any = Math.round(n * p) + pick([-6, 5, 7]);
      return [
        `Une urne contient ${p * 10} jetons rouges et ${10 - p * 10} jetons bleus. On tire un jeton, on note sa couleur, puis on le remet. On recommence ${n} fois et on obtient ${k} jetons rouges.`,
        N('Calculer la probabilité de tirer un jeton rouge.', p, `{${p * 10}|10} = ${nf(p)}`),
        N('Calculer le nombre de jetons rouges attendu en 200 tirages.', n * p, `200 × ${nf(p)} = ${n * p}`),
        N('Calculer la fréquence observée des jetons rouges.', k / n, `{${k}|200} = ${nf(k / n)}`),
        C(
          "Faut-il penser que l'expérience est truquée ?",
          "Non, l'écart est faible et s'explique par la fluctuation",
          [
            "Oui, car la fréquence n'est pas égale à la probabilité",
            'Oui, car le nombre de tirages est trop grand',
            'Non, car la fréquence est exactement égale à la probabilité'
          ],
          `On compare ${nf(k / n)} et ${nf(p)}.`
        )
      ];
    }
  );

  MN(
    'n_deux',
    () => [
      'On lance deux fois de suite une pièce équilibrée. On note P pour « pile » et F pour « face ».',
      X('Compter les résultats possibles.', (f?: any) => [`2 × 2 = ${f(4)}`], 'Les résultats sont PP, PF, FP et FF.'),
      X(
        'Calculer des probabilités.',
        (f?: any) => [`Obtenir deux fois « pile » : {${f(1)}|4}`, `Obtenir une fois « pile » et une fois « face » : {${f(2)}|4}`],
        'Deux résultats donnent un côté de chaque : PF et FP.'
      ),
      C(
        "Quel est l'événement contraire de « obtenir deux fois pile » ?",
        'Obtenir au moins une fois « face »',
        ['Obtenir deux fois « face »', 'Obtenir une seule fois « face »', "N'obtenir aucune « face »"],
        'Le contraire réunit tous les autres résultats : PF, FP et FF.'
      )
    ],
    () => {
      const r: any = pick([2, 3]),
        b: any = 5 - r;
      return [
        `Une boîte contient ${r} jetons rouges et ${b} jetons verts. On tire un jeton, on le remet, puis on en tire un second.`,
        X(
          'Compter les résultats possibles pour les deux tirages.',
          (f?: any) => [`5 × 5 = ${f(25)}`],
          'Chaque jeton du premier tirage peut être suivi de chaque jeton du second.'
        ),
        X(
          'Calculer la probabilité de tirer deux jetons rouges.',
          (f?: any) => [`Résultats favorables : ${r} × ${r} = ${f(r * r)}`, `Probabilité : {${f(r * r)}|25}`],
          'Chaque jeton rouge du premier tirage peut être suivi de chaque jeton rouge du second.'
        ),
        X(
          'Calculer la probabilité de tirer un jeton rouge, puis un jeton vert.',
          (f?: any) => [`Résultats favorables : ${r} × ${b} = ${f(r * b)}`, `Probabilité : {${f(r * b)}|25}`],
          'Chaque jeton rouge du premier tirage peut être suivi de chaque jeton vert du second.'
        ),
        C(
          'Pourquoi y a-t-il encore 5 jetons au second tirage ?',
          'Le premier jeton est remis dans la boîte',
          ['Les jetons ont des couleurs différentes', 'On tire deux jetons', 'Il y a un nombre impair de jetons'],
          'Le contenu de la boîte est le même pour les deux tirages.'
        )
      ];
    },
    () => [
      'On lance deux dés équilibrés à six faces, un rouge et un bleu, et on calcule la somme des deux nombres.',
      X('Compter les résultats possibles.', (f?: any) => [`6 × 6 = ${f(36)}`], 'Chaque face du dé rouge peut être associée à chaque face du dé bleu.'),
      X(
        'Compter les résultats favorables.',
        (f?: any) => [`Somme égale à 2 : ${f(1)}`, `Somme égale à 5 : ${f(4)}`, `Somme égale à 7 : ${f(6)}`],
        'Pour 5 : 1 + 4, 2 + 3, 3 + 2 et 4 + 1.'
      ),
      X(
        'Calculer des probabilités.',
        (f?: any) => [`Somme égale à 7 : {${f(6)}|36}`, `Obtenir un double : {${f(6)}|36}`],
        'Il y a six doubles, de 1 + 1 à 6 + 6.'
      ),
      C(
        'Une personne affirme que les sommes de 2 à 12 ont toutes la même probabilité. Que faut-il répondre ?',
        "C'est faux, car il y a plus de façons d'obtenir 7 que 2",
        ["C'est vrai, car les dés sont équilibrés", "C'est faux, car la somme 12 est impossible", "C'est vrai, car il y a 11 sommes"],
        'Ce sont les 36 couples de faces qui ont la même probabilité.'
      )
    ]
  );

  MN(
    'b_prog',
    () => {
      const a: any = R(3, 6),
        b: any = a + pick([-2, 1, 2, 3]),
        x: any = R(2, 5);
      return [
        `Voici un programme de calcul :${D(`Choisir un nombre.<br>Le multiplier par ${a}.<br>Ajouter ${b}.`)}`,
        X(
          `Appliquer le programme au nombre ${x}.`,
          (f?: any) => [`${x} × ${a} = ${f(a * x)}`, `${a * x} + ${b} = ${f(a * x + b)}`],
          "On fait les étapes dans l'ordre."
        ),
        X('Trouver le résultat pour deux autres nombres.', (f?: any) => [`Pour 0 : ${f(b)}`, `Pour 10 : ${f(10 * a + b)}`], `10 × ${a} + ${b} = ${10 * a + b}`),
        C(
          'Le nombre choisi augmente de 1. Que devient le résultat ?',
          `Il augmente de ${a}`,
          ['Il augmente de 1', `Il augmente de ${b}`, 'Il ne change pas'],
          `Le nombre choisi est multiplié par ${a}.`
        )
      ];
    },
    () => {
      const a: any = R(3, 6),
        b: any = R(2, 9),
        x: any = R(4, 9),
        r: any = a * x - b;
      return [
        `Voici un programme de calcul :${D(`Choisir un nombre.<br>Le multiplier par ${a}.<br>Soustraire ${b}.`)}Une personne obtient ${r}.`,
        C(
          'Comment retrouver le nombre de départ ?',
          `Ajouter ${b}, puis diviser par ${a}`,
          [`Diviser par ${a}, puis ajouter ${b}`, `Soustraire ${b}, puis multiplier par ${a}`, `Ajouter ${b}, puis multiplier par ${a}`],
          'On part de la fin et on fait les opérations contraires.'
        ),
        X('Calculer le nombre de départ.', (f?: any) => [`${r} + ${b} = ${f(r + b)}`, `{${r + b}|${a}} = ${f(x)}`], 'On remonte le programme.'),
        X('Vérifier.', (f?: any) => [`${x} × ${a} = ${f(a * x)}`, `${a * x} − ${b} = ${f(r)}`], 'On applique le programme au nombre trouvé.')
      ];
    },
    () => {
      const b: any = R(2, 6),
        k: any = R(2, 4);
      return [
        `On compare deux programmes de calcul :${D(`Programme A :<br>— choisir un nombre<br>— ajouter ${b}<br>— multiplier le résultat par ${k}<br>Programme B :<br>— choisir un nombre<br>— le multiplier par ${k}<br>— ajouter ${k * b}`)}`,
        X(
          'Appliquer les deux programmes au nombre 5.',
          (f?: any) => [`Programme A : ${f((5 + b) * k)}`, `Programme B : ${f(5 * k + k * b)}`],
          br(`(5 + ${b}) × ${k} = ${(5 + b) * k}`, `5 × ${k} + ${k * b} = ${5 * k + k * b}`)
        ),
        X(
          'Appliquer les deux programmes au nombre 10.',
          (f?: any) => [`Programme A : ${f((10 + b) * k)}`, `Programme B : ${f(10 * k + k * b)}`],
          "On suit les étapes dans l'ordre."
        ),
        C(
          'On note _x le nombre choisi. Quelle expression correspond au programme A ?',
          `${k}(_x + ${b})`,
          [`${k}_x + ${b}`, `_x + ${k * b}`, `${k + b}_x`],
          "On ajoute d'abord, puis on multiplie toute la somme."
        ),
        C(
          'Que peut-on conclure ?',
          'Les deux programmes donnent toujours le même résultat',
          [
            'Le programme A donne toujours un résultat plus grand',
            'Les résultats sont égaux seulement pour 5 et 10',
            'Le programme B donne toujours un résultat plus grand'
          ],
          `${k}(_x + ${b}) = ${k}_x + ${k * b}`
        )
      ];
    }
  );

  MN(
    'b_instr',
    () => {
      const c: any = R(3, 9) * 10;
      return [
        `Un robot exécute ce programme :${D(`Répéter 4 fois :<br>— avancer de ${c} cm<br>— tourner à droite de 90 degrés`)}`,
        C(
          'Quelle figure le robot trace-t-il ?',
          'Un carré',
          ['Un triangle', 'Un cercle', "Un rectangle qui n'est pas un carré"],
          'Les quatre côtés sont égaux et les angles sont droits.'
        ),
        N('Calculer la distance totale parcourue, en cm.', 4 * c, `4 × ${c} = ${4 * c}`),
        X(
          'Compter les instructions exécutées.',
          (f?: any) => [`Nombre de fois où le robot avance : ${f(4)}`, `Nombre de fois où le robot tourne : ${f(4)}`],
          'La boucle répète les deux instructions quatre fois.'
        )
      ];
    },
    () => {
      const L: any = R(6, 9) * 10,
        l: any = R(2, 5) * 10;
      return [
        `On veut faire tracer un rectangle de ${L} cm sur ${l} cm à un robot.${D('Répéter … fois :<br>— avancer de … cm<br>— tourner de 90 degrés<br>— avancer de … cm<br>— tourner de 90 degrés')}`,
        X(
          'Compléter le programme.',
          (f?: any) => [`Répéter ${f(2)} fois`, `Première longueur : ${L} cm ; seconde longueur : ${f(l)} cm`],
          'Un rectangle a deux longueurs et deux largeurs.'
        ),
        N('Calculer la distance totale parcourue, en cm.', 2 * (L + l), `2 × (${L} + ${l}) = ${2 * (L + l)}`),
        N("Calculer l'angle total dont le robot a tourné, en degrés.", 360, '4 × 90 = 360 : le robot a fait un tour complet.'),
        C(
          'Que se passe-t-il si on répète 4 fois au lieu de 2 ?',
          'Le robot repasse sur le même rectangle',
          ['Le rectangle est deux fois plus grand', 'Le robot trace un carré', 'Le robot trace un octogone'],
          'Après deux répétitions, le robot est revenu au départ, dans le même sens.'
        )
      ];
    },
    () => {
      const n: any = pick([3, 5, 6, 8]),
        c: any = R(2, 5) * 10,
        k: any = pick([3, 4]);
      return [
        `Un lutin exécute ce programme :${D(`Mettre longueur à 20.<br>Répéter ${k} fois :<br>— avancer de longueur<br>— tourner de 90 degrés<br>— ajouter ${c} à longueur`)}`,
        X(
          'Suivre la valeur de longueur.',
          (f?: any) => [`Après le tour 1 : ${f(20 + c)}`, `Après le tour 2 : ${f(20 + 2 * c)}`, `Après le tour ${k} : ${f(20 + k * c)}`],
          `On ajoute ${c} à chaque tour.`
        ),
        N(
          'Calculer la distance totale parcourue.',
          20 * k + (c * k * (k - 1)) / 2,
          `${Array.from({ length: k }, (_?: any, i?: any) => 20 + i * c).join(' + ')} = ${20 * k + (c * k * (k - 1)) / 2}`
        ),
        C(
          'Quelle figure le lutin trace-t-il ?',
          "Le début d'une spirale carrée",
          ['Un carré', 'Un rectangle', 'Un triangle'],
          'Chaque segment est plus long que le précédent.'
        ),
        N(
          `Pour tracer un polygone régulier à ${n} côtés, on répète ${n} fois « avancer, tourner ». Calculer l'angle de rotation, en degrés.`,
          360 / n,
          `{360|${n}} = ${360 / n}`
        )
      ];
    }
  );

  /* ---------- 4e ---------- */
  MN(
    'rel_mul',
    () => {
      const a: any = R(3, 9),
        b: any = R(2, 9);
      return [
        'Il faut multiplier et diviser des nombres relatifs.',
        X(
          'Calculer des produits.',
          (f?: any) => [`(−${a}) × ${b} = ${f(-a * b)}`, `(−${a}) × (−${b}) = ${f(a * b)}`, `${a} × (−10) = ${f(-10 * a)}`],
          'Signes différents : résultat négatif. Mêmes signes : résultat positif.'
        ),
        X(
          'Calculer des quotients.',
          (f?: any) => [`{−${a * b}|${a}} = ${f(-b)}`, `{−${a * b}|−${b}} = ${f(a)}`],
          'La règle des signes est la même que pour les produits.'
        ),
        X('Trouver le nombre manquant.', (f?: any) => [`−${b} × ${f(-a)} = ${a * b}`], 'Le produit est positif, donc les deux facteurs sont de même signe.')
      ];
    },
    () => {
      const a: any = R(2, 5),
        b: any = R(2, 5),
        c: any = R(2, 4),
        d: any = R(5, 15);
      return [
        `On considère l'expression A = (−${a}) × ${b} − ${c} × (−${d}).`,
        X(
          'Calculer les deux produits.',
          (f?: any) => [`(−${a}) × ${b} = ${f(-a * b)}`, `${c} × (−${d}) = ${f(-c * d)}`],
          'Les multiplications sont prioritaires.'
        ),
        X('Terminer le calcul.', (f?: any) => [`A = ${nf(-a * b)} − (${f(-c * d)}) = ${f(c * d - a * b)}`], `Soustraire −${c * d}, c'est ajouter ${c * d}.`),
        C(
          'Quel est le signe du produit (−2) × (−3) × (−5) × (−1) ?',
          'Positif, car il y a quatre facteurs négatifs',
          ['Négatif, car tous les facteurs sont négatifs', 'Positif, car le dernier facteur est −1', 'Négatif, car il y a quatre facteurs'],
          'Un nombre pair de facteurs négatifs donne un produit positif.'
        )
      ];
    },
    () => {
      const d: any = pick([2, 3, 4]),
        h: any = R(4, 8),
        t0: any = R(5, 15);
      return [
        `Une chambre froide est à ${t0} °C. Sa température baisse de ${d} °C par heure.`,
        C(
          `Quelle expression donne la température après ${h} heures ?`,
          `${t0} + ${h} × (−${d})`,
          [`${t0} × ${h} − ${d}`, `${t0} + ${h} − ${d}`, `(${t0} − ${d}) × ${h}`],
          `On ajoute ${h} fois la variation −${d}.`
        ),
        X(
          'Calculer cette température.',
          (f?: any) => [`${h} × (−${d}) = ${f(-h * d)}`, `Température : ${f(t0 - h * d)} °C`],
          `${t0} − ${h * d} = ${nf(t0 - h * d)}`
        ),
        N(`Une autre chambre passe de 0 °C à −${6 * d} °C en 6 heures. Calculer la variation par heure, en °C.`, -d, `{−${6 * d}|6} = −${d}`),
        N('Pendant quatre nuits, on relève −3 °C, −7 °C, 2 °C et −4 °C. Calculer la température moyenne, en °C.', -3, '−3 − 7 + 2 − 4 = −12 et {−12|4} = −3')
      ];
    }
  );

  MN(
    'n_fracmul',
    () => {
      const [a, b, c, d]: any = pick([
        [2, 3, 4, 5],
        [3, 4, 5, 7],
        [2, 5, 3, 7],
        [5, 6, 1, 4]
      ]);
      return [
        `On travaille avec les fractions {${a}|${b}} et {${c}|${d}}.`,
        X(
          'Calculer leur produit.',
          (f?: any) => [`{${a}|${b}} × {${c}|${d}} = {${f(a * c)}|${f(b * d)}}`],
          'On multiplie les numérateurs entre eux et les dénominateurs entre eux.'
        ),
        X(
          "Donner l'inverse de la seconde fraction.",
          (f?: any) => [`L'inverse de {${c}|${d}} est {${f(d)}|${f(c)}}.`],
          'On échange le numérateur et le dénominateur.'
        ),
        X(
          'Calculer leur quotient.',
          (f?: any) => [`{${a}|${b}} divisé par {${c}|${d}} = {${a}|${b}} × {${d}|${c}} = {${f(a * d)}|${f(b * c)}}`],
          "Diviser par une fraction, c'est multiplier par son inverse."
        )
      ];
    },
    () => {
      const v: any = pick([3, 6, 9]),
        n: any = pick([120, 180, 240]);
      return [
        `Un producteur a ${n} L de jus de pomme. Il en vend les {2|3} au marché. Le reste est mis dans des bouteilles de {3|4} L.`,
        X('Calculer la quantité vendue et le reste.', (f?: any) => [`Vendu : ${f((2 * n) / 3)} L`, `Reste : ${f(n / 3)} L`], `{2|3} × ${n} = ${(2 * n) / 3}`),
        C(
          'Quel calcul donne le nombre de bouteilles pleines ?',
          `${n / 3} × {4|3}`,
          [`${n / 3} × {3|4}`, `${n} × {4|3}`, `${n / 3} − {3|4}`],
          "On divise le reste par {3|4}, donc on multiplie par l'inverse."
        ),
        N(
          'Calculer le nombre de bouteilles pleines.',
          Math.floor(((n / 3) * 4) / 3),
          `{${(4 * n) / 3}|3} ${eg((4 * n) / 9)} ${nf(rnd((4 * n) / 9, 2))}${((4 * n) / 9) % 1 ? ". On garde l'entier inférieur." : ''}`
        )
      ];
    },
    () => {
      const [n, k]: any = pick([
        [240, 2],
        [360, 3],
        [480, 4]
      ]);
      return [
        `Dans un collège de ${n} élèves, les {3|5} sont externes. Parmi les externes, {1|4} viennent à vélo.`,
        X(
          'Calculer la fraction des élèves qui sont externes et viennent à vélo.',
          (f?: any) => [`{1|4} × {3|5} = {${f(3)}|${f(20)}}`],
          "On prend une fraction d'une fraction."
        ),
        N('Calculer le nombre de ces élèves.', (n * 3) / 20, `{3|20} × ${n} = ${(n * 3) / 20}`),
        X(
          'Calculer la fraction des élèves externes qui ne viennent pas à vélo.',
          (f?: any) => [`Parmi les externes : {${f(3)}|4}`, `Parmi tous les élèves : {3|4} × {3|5} = {${f(9)}|${f(20)}}`],
          '1 − {1|4} = {3|4}'
        ),
        X('Vérifier la fraction des externes.', (f?: any) => [`{3|20} + {9|20} = {${f(12)}|20} = {3|${f(5)}}`], 'On retrouve la fraction donnée au départ.')
      ];
    }
  );

  MN(
    'b_scien',
    () => {
      const a: any = R(12, 98) / 10,
        n: any = R(3, 6),
        m: any = R(2, 4),
        b: any = R(2, 9);
      return [
        "Un nombre positif en notation scientifique s'écrit _a × 10^{_n}, avec _a compris entre 1 et 10.",
        X(
          "Donner l'écriture décimale.",
          (f?: any) => [`${nf(a)} × 10^{${n}} = ${f(Math.round(a * 10 ** n))}`, `${b} × 10^{−${m}} = ${f(v4(b * 10 ** -m))}`],
          'Un exposant positif agrandit le nombre. Un exposant négatif le réduit.'
        ),
        X(
          'Donner la notation scientifique.',
          (f?: any) => [`${nf(b * 1000)} = ${f(b)} × 10^{${f(3)}}`, `${nf(b / 100)} = ${f(b)} × 10^{${f(-2)}}`],
          'On compte le nombre de rangs du déplacement de la virgule.'
        ),
        C(
          "Pourquoi 25 × 10^{3} n'est-il pas une notation scientifique ?",
          "25 n'est pas compris entre 1 et 10",
          ['3 est trop petit', '25 est un entier', "L'exposant doit être négatif"],
          'La notation scientifique est 2,5 × 10^{4}.'
        )
      ];
    },
    () => [
      'On compare les distances de trois planètes au Soleil : Mars, 2,3 × 10^{8} km ; Vénus, 1,1 × 10^{8} km ; Neptune, 4,5 × 10^{9} km.',
      X(
        'Ranger les planètes de la plus proche à la plus éloignée du Soleil.',
        (f?: any) => {
          const P: any = ['Mars', 'Vénus', 'Neptune'];
          return [`${oN(f, 'Vénus', P)} ; ${oN(f, 'Mars', P)} ; ${oN(f, 'Neptune', P)}`];
        },
        "On compare d'abord les exposants, puis les premiers facteurs."
      ),
      X(
        'Écrire la distance de Mars en millions de kilomètres.',
        (f?: any) => [`2,3 × 10^{8} = ${f(230)} × 10^{6}`, `Distance : ${f(230)} millions de km`],
        '10^{6} correspond à un million.'
      ),
      C(
        "Quel est l'ordre de grandeur du quotient de la distance de Neptune par celle de Mars ?",
        '20',
        ['2', '200', '2 000'],
        '{4,5 × 10^{9}|2,3 × 10^{8}} ≈ 2 × 10^{1}'
      )
    ],
    () => {
      const h: any = pick([2, 5, 10]);
      return [
        `La lumière parcourt environ 3 × 10^{5} km par seconde. La Terre est à environ 1,5 × 10^{8} km du Soleil.`,
        N(`Calculer la distance parcourue par la lumière en ${h} secondes, en km.`, h * 3e5, `${h} × 300 000 = ${nf(h * 3e5)}`),
        X(
          'Calculer la durée du trajet de la lumière du Soleil à la Terre, en secondes.',
          (f?: any) => [`{1,5 × 10^{8}|3 × 10^{5}} = ${f(0.5)} × 10^{${f(3)}}`, `Durée : ${f(500)} s`],
          '{1,5|3} = 0,5 et 8 − 5 = 3'
        ),
        X('Convertir cette durée.', (f?: any) => [`${f(8)} min ${f(20)} s`], '8 × 60 = 480 et 500 − 480 = 20'),
        X('Écrire la durée en notation scientifique.', (f?: any) => [`${f(5)} × 10^{${f(2)}} s`], '500 = 5 × 100')
      ];
    }
  );

  MN(
    'reduire',
    () => {
      const a: any = R(3, 9),
        b: any = R(2, a - 1),
        c: any = R(4, 12),
        d: any = R(1, 3);
      return [
        `On considère l'expression A = ${a}_x + ${c} − ${b}_x − ${d}.`,
        X(
          'Regrouper les termes de même nature.',
          (f?: any) => [`Termes en _x : ${a}_x − ${b}_x = ${a - b === 1 ? f(1) + '_x' : f(a - b) + '_x'}`, `Nombres : ${c} − ${d} = ${f(c - d)}`],
          'On ne mélange pas les termes en _x et les nombres seuls.'
        ),
        C(
          'Quelle est la forme réduite de A ?',
          `${cz2(a - b)} + ${c - d}`,
          [`${a - b + c - d}_x`, `${a + b}_x + ${c - d}`, `${cz2(a - b)} + ${c + d}`],
          'La somme ne peut plus être réduite.'
        ),
        N('Calculer A pour _x = 3.', 3 * (a - b) + c - d, `${a - b} × 3 + ${c - d} = ${3 * (a - b) + c - d}`)
      ];
    },
    () => {
      const a: any = R(3, 7),
        b: any = R(2, 6),
        c: any = R(2, 5);
      return [
        `Un triangle a des côtés de longueurs ${a}_x, ${b}_x + ${c} et ${a + 1}_x, en centimètres.`,
        X('Écrire le périmètre sous forme réduite.', (f?: any) => [`${f(2 * a + 1 + b)}_x + ${f(c)}`], `${a}_x + ${b}_x + ${a + 1}_x = ${2 * a + 1 + b}_x`),
        N('Calculer le périmètre pour _x = 2, en cm.', 2 * (2 * a + 1 + b) + c, `${2 * a + 1 + b} × 2 + ${c} = ${2 * (2 * a + 1 + b) + c}`),
        C(
          `Une personne écrit ${b}_x + ${c} = ${b + c}_x. Quelle est son erreur ?`,
          `Elle ajoute un terme en _x et un nombre seul`,
          ['Elle devait multiplier les nombres', 'Elle devait supprimer _x', `Elle devait écrire ${b * c}_x`],
          `Pour _x = 1, les deux écritures sont égales, mais pas pour _x = 2.`
        )
      ];
    },
    () => {
      const a: any = R(2, 5),
        b: any = R(2, 5),
        c: any = R(3, 6),
        d: any = R(2, 6);
      return [
        'Il faut réduire des produits et des sommes.',
        X('Réduire les produits.', (f?: any) => [`${a}_x × ${b} = ${f(a * b)}_x`, `${a}_x × ${b}_x = ${f(a * b)}_x^{2}`], '_x × _x = _x^{2}'),
        X(
          `Réduire B = ${c}_x^{2} + ${a}_x + ${d}_x^{2} − ${b} + ${b}_x.`,
          (f?: any) => [`B = ${f(c + d)}_x^{2} + ${f(a + b)}_x − ${f(b)}`],
          'On regroupe les termes en _x^{2}, puis les termes en _x.'
        ),
        N('Calculer B pour _x = 2.', 4 * (c + d) + 2 * (a + b) - b, `${c + d} × 4 + ${a + b} × 2 − ${b} = ${4 * (c + d) + 2 * (a + b) - b}`),
        C(
          'Quelle expression est égale à _x + _x + _x × _x ?',
          '2_x + _x^{2}',
          ['4_x', '3_x^{2}', '2_x^{2} + _x'],
          'Une somme donne 2_x, un produit donne _x^{2}.'
        )
      ];
    }
  );
  function cz2(v?: any) {
    return v === 1 ? '_x' : v + '_x';
  }

  MN(
    'b_devfact',
    () => {
      const k: any = R(2, 8),
        a: any = R(2, 9);
      return [
        'Il faut transformer des expressions.',
        X(
          'Développer.',
          (f?: any) => [`${k}(_x + ${a}) = ${f(k)}_x + ${f(k * a)}`, `${k}(_x − ${a}) = ${k}_x − ${f(k * a)}`],
          `On multiplie chaque terme de la parenthèse par ${k}.`
        ),
        X('Factoriser.', (f?: any) => [`${k}_x + ${2 * k} = ${f(k)}(_x + ${f(2)})`], `${2 * k} = ${k} × 2`),
        C(
          'Que fait-on quand on factorise ?',
          'On transforme une somme en produit',
          ['On transforme un produit en somme', 'On calcule la valeur de _x', 'On supprime les parenthèses'],
          "Développer est l'opération contraire."
        )
      ];
    },
    () => {
      const n: any = R(12, 48),
        k: any = pick([5, 6, 7]);
      return [
        'La distributivité permet de calculer plus vite.',
        X(`Calculer ${n} × 101.`, (f?: any) => [`${n} × 100 = ${f(n * 100)}`, `${n} × 101 = ${f(n * 101)}`], `${n} × 101 = ${n} × 100 + ${n}`),
        X(`Calculer ${n} × 99.`, (f?: any) => [`${n} × 100 − ${f(n)} = ${f(n * 99)}`], `99 = 100 − 1`),
        X(`Calculer ${k} × 17 + ${k} × 83.`, (f?: any) => [`${k} × (17 + 83) = ${k} × ${f(100)} = ${f(100 * k)}`], `Le facteur commun est ${k}.`)
      ];
    },
    () => {
      const p: any = R(3, 8),
        b: any = R(2, 5),
        n: any = R(6, 12);
      return [
        `Une place de cinéma coûte ${p} € et un paquet de maïs soufflé coûte ${b} €. Un groupe de _n personnes prend une place et un paquet chacun.`,
        C(
          'Quelle expression factorisée donne la dépense totale ?',
          `_n(${p} + ${b})`,
          [`_n × ${p} + ${b}`, `_n + ${p} + ${b}`, `${p * b}_n`],
          'Chaque personne dépense la même somme.'
        ),
        X('Développer et réduire cette expression.', (f?: any) => [`_n × ${p} + _n × ${b} = ${f(p + b)}_n`], `${p} + ${b} = ${p + b}`),
        N(`Calculer la dépense pour ${n} personnes, en euros.`, n * (p + b), `${n} × ${p + b} = ${n * (p + b)}`),
        N(`Un autre groupe a dépensé ${15 * (p + b)} €. Calculer le nombre de personnes.`, 15, `{${15 * (p + b)}|${p + b}} = 15`)
      ];
    }
  );

  MN(
    'b_prop',
    () => {
      const p: any = R(3, 9),
        m: any = R(2, 5);
      return [
        `${m} places de manège coûtent ${m * p} €. Le prix est proportionnel au nombre de places.`,
        N("Calculer le prix d'une place, en euros.", p, `{${m * p}|${m}} = ${p}`),
        X(
          'Compléter le tableau.',
          (f?: any) => [croise([m + 2, 10, 12], [['Prix (€)', f(p * (m + 2)), f(10 * p), f(12 * p)]], 'Places')],
          `On multiplie le nombre de places par ${p}.`
        ),
        N(`Calculer le nombre de places achetées avec ${8 * p} €.`, 8, `{${8 * p}|${p}} = 8`)
      ];
    },
    () => {
      const v: any = pick([
        [3, 4.5, 8],
        [4, 6, 10],
        [5, 7.5, 14]
      ]);
      return [
        `Pour ${v[0]} L de peinture, on couvre ${v[0] * 10} m². La surface couverte est proportionnelle à la quantité de peinture.`,
        X(
          "Compléter l'égalité des produits en croix pour trouver la peinture nécessaire à 85 m².",
          (f?: any) => [`${v[0] * 10} × _x = ${f(v[0])} × 85`, `_x = ${f(8.5)} L`],
          `{${v[0]} × 85|${v[0] * 10}} = 8,5`
        ),
        N(`Calculer la surface couverte avec ${nf(v[1])} L, en m².`, v[1] * 10, `${nf(v[1])} × 10 = ${v[1] * 10}`),
        N('La peinture est vendue en pots de 2,5 L. Calculer le nombre de pots nécessaires pour 85 m².', 4, "{8,5|2,5} = 3,4. On prend l'entier supérieur.")
      ];
    },
    () => {
      const a: any = R(3, 5),
        f0: any = R(5, 9) * 2,
        o: any = pick([
          [10, a * 10],
          [20, a * 20]
        ]);
      return [
        `Une salle de jeux propose deux tarifs.${croise(
          [5, 10, 20],
          [
            ['Tarif A (€)', 5 * a, 10 * a, 20 * a],
            ['Tarif B (€)', f0 + 10, f0 + 20, f0 + 40]
          ],
          'Parties'
        )}`,
        X(
          'Calculer les quotients prix sur nombre de parties pour le tarif A.',
          (f?: any) => [`{${5 * a}|5} = ${f(a)}`, `{${10 * a}|10} = ${f(a)}`, `{${20 * a}|20} = ${f(a)}`],
          "Les quotients sont égaux : c'est une situation de proportionnalité."
        ),
        C(
          'Le tarif B est-il proportionnel au nombre de parties ?',
          'Non, car les quotients ne sont pas égaux',
          ['Oui, car le prix augmente', 'Oui, car on ajoute toujours 2 € par partie', 'Non, car il est plus cher que le tarif A'],
          `{${f0 + 10}|5} = ${nf((f0 + 10) / 5)} et {${f0 + 20}|10} = ${nf((f0 + 20) / 10)}`
        ),
        X(
          'Comparer les tarifs pour 20 parties.',
          (f?: any) => [`Tarif le moins cher : ${oN(f, 20 * a < f0 + 40 ? 'A' : 'B', ['A', 'B'])}`, `Écart : ${f(Math.abs(20 * a - f0 - 40))} €`],
          `On compare ${20 * a} et ${f0 + 40}.`
        ),
        N(
          "Avec le tarif B, chaque partie coûte 2 € et il faut payer un droit d'entrée. Calculer ce droit d'entrée, en euros.",
          f0,
          `${f0 + 10} − 5 × 2 = ${f0}`
        )
      ];
    }
  );

  MN(
    'c_racine',
    () => {
      const a: any = R(3, 12),
        n: any = a * a;
      return [
        "La racine carrée d'un nombre positif est le nombre positif dont le carré est égal à ce nombre.",
        X('Calculer.', (f?: any) => [`√${n} = ${f(a)}`, `√1 = ${f(1)}`, `(√7)^{2} = ${f(7)}`], `${a}^{2} = ${n}`),
        X(
          `Encadrer √${n + 1} par deux entiers qui se suivent.`,
          (f?: any) => [`${f(a)} &lt; √${n + 1} &lt; ${f(a + 1)}`],
          `${a}^{2} = ${n} et ${a + 1}^{2} = ${(a + 1) ** 2}`
        ),
        C("Quel nombre n'a pas de racine carrée ?", '−16', ['16', '0', '0,25'], "Le carré d'un nombre n'est jamais négatif.")
      ];
    },
    () => {
      const c: any = pick([20, 30, 45, 60]);
      return [
        `Un terrain carré a une aire de ${c} m². On cherche la longueur _c de son côté.`,
        C('Quelle est la valeur exacte du côté ?', `√${c} m`, [`${nf(c / 2)} m`, `${nf(c / 4)} m`, `${c}^{2} m`], '_c^{2} = ' + c),
        N('Donner une valeur approchée du côté, au dixième, en mètres.', rnd(Math.sqrt(c), 1), `√${c} ≈ ${nf(rnd(Math.sqrt(c), 1))}`),
        N(
          'Calculer une valeur approchée du périmètre, en mètres, à partir de ce résultat arrondi.',
          v4(4 * rnd(Math.sqrt(c), 1)),
          `4 × ${nf(rnd(Math.sqrt(c), 1))} = ${nf(v4(4 * rnd(Math.sqrt(c), 1)))}`
        ),
        C(
          "Une personne calcule le côté en divisant l'aire par 4. Quelle est son erreur ?",
          "Elle utilise la formule du périmètre au lieu de celle de l'aire",
          ['Elle devait diviser par 2', 'Elle devait multiplier par 4', "Elle a oublié l'unité"],
          "L'aire d'un carré est côté × côté."
        )
      ];
    },
    () => {
      const a: any = pick([4, 9, 16]),
        b: any = pick([9, 16]),
        A: any = Math.sqrt(a),
        B: any = Math.sqrt(b);
      return [
        'On étudie les racines carrées et les opérations.',
        X('Calculer séparément.', (f?: any) => [`√${a} + √${b} = ${f(A + B)}`, `√${a} × √${b} = ${f(A * B)}`], br(`√${a} = ${A}`, `√${b} = ${B}`)),
        X(
          'Comparer pour le produit.',
          (f?: any) => [`${a} × ${b} = ${f(a * b)}`, `√${a * b} = ${f(A * B)}`],
          "La racine carrée d'un produit est égale au produit des racines carrées."
        ),
        C(
          `Que peut-on dire de √(${a} + ${b}) ?`,
          `Il est différent de √${a} + √${b}`,
          [`Il est égal à √${a} + √${b}`, `Il est égal à ${a + b}`, "Il n'existe pas"],
          `√${a + b} ${eg(Math.sqrt(a + b), 1)} ${nf(rnd(Math.sqrt(a + b), 1))} et √${a} + √${b} = ${A + B}`
        ),
        N("L'aire d'un carré est multipliée par 9. Par combien son côté est-il multiplié ?", 3, '√9 = 3')
      ];
    }
  );

  const tq: any = (a?: any, h?: any, g?: any) =>
    fg(
      150,
      `<path d="M60 124H240V30Z" fill="#EEF0FF" stroke="#5B4BDB" stroke-width="3" stroke-linejoin="round"/><path d="M226 124V110H240" fill="none" stroke="#5B4BDB" stroke-width="2"/>` +
        tt(48, 140, 'R', K[0], 16) +
        tt(252, 140, 'S', K[0], 16) +
        tt(252, 26, 'T', K[0], 16) +
        tt(150, 144, a, K[3], 15) +
        tt(132, 66, h, K[3], 15) +
        tt(98, 118, g, K[2], 14),
      'Triangle RST rectangle en S'
    );
  MN(
    'b_cos',
    () => {
      const [a, h]: any = pick([
          [4, 5],
          [3, 5],
          [12, 13],
          [8, 10]
        ]),
        g: any = Math.round((Math.acos(a / h) * 180) / Math.PI);
      return [
        ['Le triangle RST est rectangle en S.', tq(a + ' cm', h + ' cm', '')],
        X(
          'Reconnaître les côtés.',
          (f?: any) => [`Hypoténuse : ${oN(f, '[RT]', ['[RS]', '[ST]', '[RT]'])}`, `Côté adjacent à l'angle R : ${oN(f, '[RS]', ['[RS]', '[ST]', '[RT]'])}`],
          "L'hypoténuse est en face de l'angle droit."
        ),
        X("Écrire le cosinus de l'angle R.", (f?: any) => [`cos(R) = {${f(a)}|${f(h)}}`], 'Cosinus = côté adjacent sur hypoténuse'),
        N(
          "Calculer la mesure de l'angle R, en degrés. Arrondir à l'unité.",
          g,
          `cos(R) = ${nf(rnd(a / h, 3))}${((a / h) * 1000) % 1 > 1e-6 && ((a / h) * 1000) % 1 < 1 - 1e-6 ? ' environ' : ''}, donc R ≈ ${g}°`
        )
      ];
    },
    () => {
      const h: any = R(6, 15),
        g: any = pick([25, 35, 40, 55, 65]),
        c: any = Math.cos((g * Math.PI) / 180);
      return [
        [`Le triangle RST est rectangle en S. L'hypoténuse mesure ${h} cm et l'angle R mesure ${g}°.`, tq('?', h + ' cm', g + '°')],
        C(
          'Quelle égalité permet de calculer RS ?',
          `cos(${g}°) = {RS|${h}}`,
          [`cos(${g}°) = {${h}|RS}`, `cos(${g}°) = {ST|${h}}`, `cos(${h}) = {RS|${g}}`],
          "[RS] est le côté adjacent à l'angle R."
        ),
        N('Calculer RS, en cm. Arrondir au dixième.', rnd(h * c, 1), `${h} × cos(${g}°) ≈ ${nf(rnd(h * c, 1))}`),
        N("Calculer l'angle T, en degrés.", 90 - g, `180 − 90 − ${g} = ${90 - g}`)
      ];
    },
    () => {
      const d: any = pick([2, 3, 4]),
        g: any = pick([15, 20, 30, 35]),
        L: any = rnd(d / Math.cos((g * Math.PI) / 180), 2);
      return [
        `Le toit d'un abri fait un angle de ${g}° avec l'horizontale. Il couvre une largeur horizontale de ${d} m.`,
        C(
          'Dans le triangle rectangle, que représente la longueur du toit ?',
          "L'hypoténuse",
          ["Le côté adjacent à l'angle", "Le côté opposé à l'angle", 'La hauteur'],
          "La largeur horizontale est le côté adjacent à l'angle."
        ),
        N('Calculer la longueur du toit, en mètres. Arrondir au centième.', L, `{${d}|cos(${g}°)} ≈ ${nf(L)}`),
        N("L'abri mesure 5 m de long. Calculer l'aire du toit, en m², à partir de la longueur arrondie.", v4(5 * L), `5 × ${nf(L)} = ${nf(v4(5 * L))}`),
        C(
          "On augmente l'angle du toit sans changer la largeur couverte. Que devient la longueur du toit ?",
          'Elle augmente',
          ['Elle diminue', 'Elle ne change pas', 'Elle devient égale à la largeur'],
          "Le cosinus diminue quand l'angle augmente, donc le quotient augmente."
        )
      ];
    }
  );

  MN(
    'c_egaux',
    () => {
      const [a, b, c]: any = [R(3, 5), R(6, 7), R(8, 9)];
      return [
        `Les triangles ABC et DEF vérifient AB = DE = ${a} cm, BC = EF = ${b} cm et AC = DF = ${c} cm.`,
        C(
          'Pourquoi ces triangles sont-ils égaux ?',
          'Leurs trois côtés sont égaux deux à deux',
          ['Leurs trois angles sont droits', 'Ils ont le même nom', 'Ils ont deux côtés égaux'],
          'Trois côtés égaux deux à deux suffisent.'
        ),
        X(
          'Associer les sommets.',
          (f?: any) => [`A correspond à ${oN(f, 'D', ['D', 'E', 'F'])}`, `C correspond à ${oN(f, 'F', ['D', 'E', 'F'])}`],
          '[AB] correspond à [DE] et [BC] correspond à [EF].'
        ),
        X(
          'Calculer les périmètres.',
          (f?: any) => [`Triangle ABC : ${f(a + b + c)} cm`, `Triangle DEF : ${f(a + b + c)} cm`],
          'Deux triangles égaux ont le même périmètre.'
        )
      ];
    },
    () => {
      const g: any = R(35, 55),
        h: any = R(60, 80),
        c: any = R(4, 9);
      return [
        `Le triangle ABC a un angle de ${g}° en A, un angle de ${h}° en B et AB = ${c} cm. Le triangle MNP a un angle de ${g}° en M, un angle de ${h}° en N et MN = ${c} cm.`,
        C(
          'Quelle propriété prouve que les triangles sont égaux ?',
          'Un côté égal, compris entre deux angles égaux deux à deux',
          ['Trois côtés égaux deux à deux', 'Deux côtés égaux et un angle égal', 'Trois angles égaux'],
          '[AB] est entre les angles A et B, comme [MN] est entre les angles M et N.'
        ),
        N("Calculer l'angle P, en degrés.", 180 - g - h, `180 − ${g} − ${h} = ${180 - g - h}`),
        X('Trouver le côté égal à [BC].', (f?: any) => [`BC = ${oN(f, 'NP', ['MN', 'NP', 'MP'])}`], 'B correspond à N et C correspond à P.')
      ];
    },
    () => {
      const o: any = R(3, 6),
        a: any = R(4, 8),
        g: any = R(40, 70);
      return [
        `Deux segments [AC] et [BD] se coupent en leur milieu commun O. On donne OA = ${o} cm, OB = ${a} cm et l'angle AOB mesure ${g}°.`,
        X('Donner les longueurs connues du triangle COD.', (f?: any) => [`OC = ${f(o)} cm`, `OD = ${f(a)} cm`], 'O est le milieu de [AC] et de [BD].'),
        N("Donner la mesure de l'angle COD, en degrés.", g, 'Les angles AOB et COD sont opposés par le sommet.'),
        C(
          'Pourquoi les triangles AOB et COD sont-ils égaux ?',
          'Un angle égal, compris entre deux côtés égaux deux à deux',
          ['Ils ont trois angles droits', 'Ils ont seulement un sommet commun', 'Leurs périmètres sont différents'],
          "On connaît OA = OC, OB = OD et l'angle entre ces côtés."
        ),
        C(
          'Quelle est la nature du quadrilatère ABCD ?',
          'Un parallélogramme',
          ['Un triangle', "Un trapèze qui n'est pas un parallélogramme", 'Un cercle'],
          'Ses diagonales se coupent en leur milieu.'
        )
      ];
    }
  );

  MN(
    'b_transfo',
    () => {
      const a: any = R(3, 9),
        g: any = R(35, 80);
      return [
        `Un triangle a un côté de ${a} cm et un angle de ${g}°. On construit son image par différentes transformations.`,
        X(
          "Donner les mesures de l'image par une symétrie centrale.",
          (f?: any) => [`Côté correspondant : ${f(a)} cm`, `Angle correspondant : ${f(g)}°`],
          'Cette transformation conserve les longueurs et les angles.'
        ),
        X(
          'Reconnaître les transformations.',
          (f?: any) => {
            const T_: any = ['symétrie axiale', 'symétrie centrale', 'translation'];
            return [
              `Plier le long d'une droite : ${oN(f, T_[0], T_)}`,
              `Faire un demi-tour autour d'un point : ${oN(f, T_[1], T_)}`,
              `Glisser sans tourner : ${oN(f, T_[2], T_)}`
            ];
          },
          'Chaque transformation correspond à un mouvement.'
        ),
        C(
          'Dans une symétrie centrale de centre O, où se trouve O par rapport à un point A et à son image A′ ?',
          'Au milieu de [AA′]',
          ['Sur la médiatrice de [AA′], hors du segment', 'Au point A′', 'En dehors de la droite (AA′)'],
          "Le demi-tour place A′ à la même distance de O, de l'autre côté."
        )
      ];
    },
    () => {
      const x: any = R(1, 4),
        y: any = R(1, 4);
      return [
        `Dans un repère, le point A a pour coordonnées (${x} ; ${y}). L'origine du repère est O.`,
        X(
          "Donner l'image de A par la symétrie d'axe vertical (l'axe des ordonnées).",
          (f?: any) => [`(${f(-x)} ; ${f(y)})`],
          "La hauteur ne change pas. L'abscisse change de signe."
        ),
        X("Donner l'image de A par la symétrie de centre O.", (f?: any) => [`(${f(-x)} ; ${f(-y)})`], 'Les deux coordonnées changent de signe.'),
        X(
          "Une translation déplace chaque point de 3 vers la droite et de 2 vers le haut. Donner l'image de A.",
          (f?: any) => [`(${f(x + 3)} ; ${f(y + 2)})`],
          br(`${x} + 3 = ${x + 3}`, `${y} + 2 = ${y + 2}`)
        )
      ];
    },
    () => {
      const n: any = pick([5, 6, 8]),
        m: any = pick([12, 15, 20]);
      return [
        `Une frise de ${n * m} cm est formée d'un motif de ${m} cm répété par translation. Le motif est une fleur dont l'aire est de ${m} cm².`,
        N('Calculer le nombre de motifs de la frise.', n, `{${n * m}|${m}} = ${n}`),
        N("Calculer l'aire totale des fleurs, en cm².", n * m, `${n} × ${m} = ${n * m}. Chaque image a la même aire que le motif de départ.`),
        N('Calculer le déplacement qui transforme le premier motif en quatrième motif, en cm.', 3 * m, `Il y a 3 intervalles : 3 × ${m} = ${3 * m}`),
        C(
          'La fleur est identique après un demi-tour autour de son centre. Que peut-on dire ?',
          'Elle a un centre de symétrie',
          ['Elle a forcément un axe de symétrie', "Elle n'a aucune symétrie", "C'est un disque"],
          'Un demi-tour correspond à une symétrie centrale.'
        )
      ];
    }
  );

  MN(
    'vitesse',
    () => {
      const v: any = pick([60, 80, 90]),
        t: any = pick([2, 3]);
      return [
        `Une voiture parcourt ${v * t} km en ${t} heures.`,
        X('Calculer la vitesse moyenne.', (f?: any) => [`{${v * t}|${f(t)}} = ${f(v)} km/h`], 'Vitesse = distance divisée par durée'),
        N('Calculer la distance parcourue en 5 heures à cette vitesse, en km.', 5 * v, `${v} × 5 = ${5 * v}`),
        N(
          `Calculer la durée d'un trajet de ${v / 2} km à cette vitesse, en minutes.`,
          30,
          'La distance parcourue en une heure est divisée par 2, donc la durée est une demi-heure.'
        )
      ];
    },
    () => {
      const v: any = pick([12, 15, 18]),
        m: any = pick([20, 40]);
      return [
        `Une cycliste roule à ${v} km/h pendant ${m} minutes.`,
        X('Écrire la durée en heure.', (f?: any) => [`${m} min = {${m}|${f(60)}} h`], '1 h = 60 min'),
        N('Calculer la distance parcourue, en km.', (v * m) / 60, `${v} × {${m}|60} = ${nf((v * m) / 60)}`),
        C(
          `Une personne calcule ${v} × 0,${m}. Quelle est son erreur ?`,
          `Elle écrit ${m} min = 0,${m} h`,
          ['Elle devait diviser la vitesse par la durée', 'Elle devait ajouter la durée', 'Elle devait convertir la vitesse en minutes'],
          'Une heure contient 60 minutes, pas 100.'
        ),
        N('Calculer la vitesse en m/s. Arrondir au dixième.', rnd(v / 3.6, 1), `{${v}|3,6} ${eg(v / 3.6, 1)} ${nf(rnd(v / 3.6, 1))}`)
      ];
    },
    () => {
      const a: any = pick([30, 60]),
        A: any = a * 2,
        B: any = 60,
        d: any = 60;
      return [
        `Un véhicule parcourt 60 km à ${a} km/h, puis 60 km à ${2 * a} km/h.`,
        X(
          'Calculer la durée de chaque partie, en heures.',
          (f?: any) => [`Première partie : ${f(60 / a)} h`, `Seconde partie : ${f(60 / (2 * a))} h`],
          'Durée = distance divisée par vitesse'
        ),
        X(
          'Calculer la vitesse moyenne sur tout le trajet.',
          (f?: any) => [`Distance totale : ${f(120)} km`, `Durée totale : ${f(90 / a)} h`, `Vitesse moyenne : ${f((120 * a) / 90)} km/h`],
          `{120|${nf(90 / a)}} = ${nf((120 * a) / 90)}`
        ),
        C(
          `Pourquoi le résultat n'est-il pas ${1.5 * a} km/h, la moyenne des deux vitesses ?`,
          'Le véhicule roule plus longtemps à la vitesse la plus faible',
          ['Les deux distances sont différentes', 'La vitesse maximale est limitée', 'Il faut arrondir le résultat'],
          'La vitesse moyenne se calcule avec la distance totale et la durée totale.'
        )
      ];
    }
  );

  MN(
    'c_compo',
    () => {
      const v: any = pick([120, 180, 240]),
        t: any = pick([10, 12, 15]);
      return [
        `Un robinet remplit une cuve de ${v} L en ${t} minutes.`,
        N('Calculer le débit, en litres par minute.', v / t, `{${v}|${t}} = ${v / t}`),
        N('Calculer le volume versé en 25 minutes, en litres.', (25 * v) / t, `25 × ${v / t} = ${(25 * v) / t}`),
        C(
          "De quel type de grandeur s'agit-il ?",
          'Une grandeur quotient, car on divise un volume par une durée',
          ['Une grandeur produit, car on multiplie deux durées', 'Une longueur', 'Un nombre sans unité'],
          "L'unité L/min indique une division."
        )
      ];
    },
    () => {
      const [n, r]: any = pick([
          ['aluminium', 2.7],
          ['fer', 7.9],
          ['cuivre', 9]
        ]),
        v: any = pick([10, 20, 50]);
      return [
        `La masse volumique de l'${n} est de ${nf(r)} g/cm³. Un objet en ${n} a un volume de ${v} cm³.`
          .replace("l'fer", 'du fer')
          .replace("de l'cuivre", 'du cuivre')
          .replace('de du', 'du'),
        C(
          'Que signifie cette masse volumique ?',
          `1 cm³ de ce métal pèse ${nf(r)} g`,
          [`${nf(r)} cm³ de ce métal pèsent 1 g`, `L'objet pèse ${nf(r)} g`, `1 kg de ce métal occupe ${nf(r)} cm³`],
          "C'est la masse d'une unité de volume."
        ),
        N("Calculer la masse de l'objet, en grammes.", v4(r * v), `${nf(r)} × ${v} = ${nf(v4(r * v))}`),
        N(`Un autre objet en ${n} pèse ${nf(v4(r * 100))} g. Calculer son volume, en cm³.`, 100, `{${nf(v4(r * 100))}|${nf(r)}} = 100`),
        N('Écrire la masse volumique en kg par dm³.', r, '1 dm³ = 1 000 cm³ et 1 kg = 1 000 g : le nombre ne change pas.')
      ];
    },
    () => {
      const p: any = pick([1000, 1500, 2000]),
        h: any = pick([2, 3]),
        c: any = 0.2;
      return [
        `Un radiateur a une puissance de ${nf(p)} W. Il fonctionne ${h} heures par jour. Un kilowattheure (kWh) coûte 0,20 €.`,
        X(
          "Calculer l'énergie consommée en un jour.",
          (f?: any) => [`Puissance : ${f(p / 1000)} kW`, `Énergie : ${f((p / 1000) * h)} kWh`],
          `Énergie = puissance × durée : ${nf(p / 1000)} × ${h} = ${nf((p / 1000) * h)}`
        ),
        N("Calculer le coût d'une journée, en euros.", v4((p / 1000) * h * c), `${nf((p / 1000) * h)} × 0,20 = ${nf(v4((p / 1000) * h * c))}`),
        N('Calculer le coût de 30 jours, en euros.', v4((p / 1000) * h * c * 30), `30 × ${nf(v4((p / 1000) * h * c))} = ${nf(v4((p / 1000) * h * c * 30))}`),
        C(
          'Le kilowattheure est-il une grandeur produit ou une grandeur quotient ?',
          'Une grandeur produit : des kilowatts multipliés par des heures',
          ['Une grandeur quotient : des kilowatts divisés par des heures', 'Une durée', 'Une puissance'],
          'On multiplie la puissance par la durée.'
        )
      ];
    }
  );

  MN(
    'n_ratio',
    () => {
      const [a, b]: any = pick([
          [2, 3],
          [1, 4],
          [3, 5],
          [2, 5]
        ]),
        p: any = R(4, 12),
        n: any = (a + b) * p;
      return [
        `On partage ${n} bonbons entre deux enfants dans le ratio ${a} : ${b}.`,
        N('Calculer le nombre total de parts.', a + b, `${a} + ${b} = ${a + b}`),
        N("Calculer le nombre de bonbons d'une part.", p, `{${n}|${a + b}} = ${p}`),
        X(
          'Calculer le nombre de bonbons de chaque enfant.',
          (f?: any) => [`Premier enfant : ${f(a * p)}`, `Second enfant : ${f(b * p)}`],
          br(`${a} × ${p} = ${a * p}`, `${b} × ${p} = ${b * p}`)
        )
      ];
    },
    () => {
      const k: any = R(2, 5);
      return [
        `Pour faire un cocktail de fruits, on mélange du jus d'orange, du jus d'ananas et de la grenadine dans le ratio 5 : 3 : 1. On utilise ${15 * k} cL de jus d'ananas.`,
        N('Calculer la quantité correspondant à une part, en cL.', 5 * k, `{${15 * k}|3} = ${5 * k}`),
        X('Calculer les autres quantités.', (f?: any) => [`Jus d'orange : ${f(25 * k)} cL`, `Grenadine : ${f(5 * k)} cL`], `5 × ${5 * k} = ${25 * k}`),
        N('Calculer la quantité totale, en cL.', 45 * k, `9 × ${5 * k} = ${45 * k}`),
        C("Quelle fraction du mélange représente le jus d'ananas ?", '{1|3}', ['{3|5}', '{1|9}', '{3|1}'], 'Il y a 3 parts sur 9.')
      ];
    },
    () => {
      const h: any = pick([1080, 720]),
        w: any = (h * 16) / 9;
      return [
        `Un écran au format 16 : 9 affiche ${nf(w)} points en largeur et ${nf(h)} points en hauteur.`,
        X(
          'Vérifier le ratio.',
          (f?: any) => [`{${nf(w)}|16} = ${f(h / 9)}`, `{${nf(h)}|9} = ${f(h / 9)}`],
          "Les deux quotients sont égaux à la valeur d'une part."
        ),
        N('Un autre écran au même format mesure 64 cm de largeur. Calculer sa hauteur, en cm.', 36, '{64|16} = 4 et 4 × 9 = 36'),
        C(
          'Une photo de 20 cm sur 15 cm est-elle au format 16 : 9 ?',
          'Non, elle est au format 4 : 3',
          ['Oui, car 20 est plus grand que 15', "Oui, car l'écart est de 5 cm", 'Non, elle est au format 16 : 15'],
          '20 = 4 × 5 et 15 = 3 × 5'
        ),
        N("Calculer la hauteur d'une image de 80 cm de largeur au format 16 : 9, en cm.", 45, '{80|16} = 5 et 5 × 9 = 45')
      ];
    }
  );

  MN(
    'c_depend',
    () => {
      const p: any = R(2, 6);
      return [
        `Un mètre de ruban coûte ${p} €. On note _x la longueur achetée, en mètres, et _P le prix, en euros.`,
        C('Quelle formule donne le prix ?', `_P = ${p} × _x`, [`_P = ${p} + _x`, `_x = ${p} × _P`, `_P = {_x|${p}}`], "Prix = prix d'un mètre × longueur"),
        X(
          'Compléter le tableau de valeurs.',
          (f?: any) => [croise([2, 5, 10], [['_P', f(2 * p), f(5 * p), f(10 * p)]], '_x')],
          `On multiplie chaque longueur par ${p}.`
        ),
        N(`Trouver la longueur achetée avec ${p * 15} €, en mètres.`, 15, `{${15 * p}|${p}} = 15`)
      ];
    },
    () => {
      const c0: any = R(12, 24),
        v: any = 2;
      return [
        `Une bougie mesure ${c0} cm. Elle perd ${v} cm par heure. On note _t la durée, en heures, et _h la hauteur, en cm.`,
        C(
          'Quelle formule donne la hauteur ?',
          `_h = ${c0} − ${v} × _t`,
          [`_h = ${c0} + ${v} × _t`, `_h = ${v} − ${c0} × _t`, `_h = ${c0} × _t − ${v}`],
          'On part de la hauteur de départ et on enlève la hauteur perdue.'
        ),
        X(
          'Compléter le tableau de valeurs.',
          (f?: any) => [croise([0, 2, 5], [['_h (cm)', f(c0), f(c0 - 2 * v), f(c0 - 5 * v)]], '_t (h)')],
          `Pour 2 heures : ${c0} − ${2 * v} = ${c0 - 2 * v}`
        ),
        N('Trouver la durée au bout de laquelle la bougie est entièrement brûlée, en heures.', c0 / v, `{${c0}|${v}} = ${nf(c0 / v)}`),
        C(
          'La hauteur est-elle proportionnelle à la durée ?',
          "Non, car la hauteur n'est pas nulle au départ",
          ['Oui, car on multiplie la durée par ' + v, 'Oui, car la hauteur diminue régulièrement', 'Non, car la durée est en heures'],
          `Pour une durée nulle, la hauteur est de ${c0} cm.`
        )
      ];
    },
    () => {
      const s: any = 1;
      return [
        "Pour estimer la distance d'un orage, on compte le nombre _t de secondes entre l'éclair et le tonnerre. Le son parcourt 340 m par seconde. On note _d la distance, en mètres.",
        C('Quelle formule donne la distance ?', '_d = 340 × _t', ['_d = 340 + _t', '_d = {340|_t}', '_t = 340 × _d'], 'Distance = vitesse × durée'),
        X(
          'Calculer la distance pour deux durées.',
          (f?: any) => [`3 secondes : ${f(1020)} m`, `10 secondes : ${f(3400)} m`],
          br('340 × 3 = 1 020', '340 × 10 = 3 400')
        ),
        N("L'orage est à 1 700 m. Calculer la durée entre l'éclair et le tonnerre, en secondes.", 5, '{1 700|340} = 5'),
        C(
          'Une règle dit : « on divise le nombre de secondes par 3 pour obtenir la distance en kilomètres ». Pourquoi fonctionne-t-elle ?',
          'En 3 secondes, le son parcourt environ 1 km',
          ['Il y a 3 secondes entre deux éclairs', 'Le son parcourt 3 km par seconde', "L'éclair dure 3 secondes"],
          '340 × 3 = 1 020 m, soit environ 1 km'
        )
      ];
    }
  );

  MN(
    'n_pyram',
    () => {
      const c: any = pick([3, 6]),
        h: any = R(4, 10),
        r: any = pick([3, 6]);
      return [
        `On étudie une pyramide à base carrée de ${c} cm de côté et de hauteur ${h} cm, puis un cône de rayon ${r} cm et de même hauteur.`,
        X(
          'Calculer le volume de la pyramide.',
          (f?: any) => [`Aire de la base : ${f(c * c)} cm²`, `Volume : ${f((c * c * h) / 3)} cm³`],
          `{${c * c} × ${h}|3} = ${(c * c * h) / 3}`
        ),
        X(
          'Calculer le volume du cône.',
          (f?: any) => [`Volume exact : ${f((r * r * h) / 3)}π cm³`, `Volume ≈ ${f(Math.round((Math.PI * r * r * h) / 3))} cm³, à l'unité près`],
          `{π × ${r}^{2} × ${h}|3} = ${(r * r * h) / 3}π`
        ),
        C(
          "Quelle est la forme des faces latérales d'une pyramide ?",
          'Des triangles',
          ['Des rectangles', 'Des carrés', 'Des disques'],
          'Elles se rejoignent toutes au sommet.'
        )
      ];
    },
    () => {
      const r: any = pick([3, 6]),
        h: any = pick([9, 12, 15]),
        V: any = r * r * h;
      return [
        `Un verre a la forme d'un cône de rayon ${r} cm et de hauteur ${h} cm. Une carafe cylindrique a le même rayon et la même hauteur.`,
        X(
          'Calculer les volumes exacts.',
          (f?: any) => [`Carafe : ${f(V)}π cm³`, `Verre : ${f(V / 3)}π cm³`],
          'Le volume du cône est le tiers de celui du cylindre.'
        ),
        N("Calculer le nombre de verres que l'on peut remplir avec une carafe pleine.", 3, `{${V}π|${V / 3}π} = 3`),
        N(
          "Calculer la contenance d'un verre, en cL. Arrondir à l'unité.",
          Math.round(((V / 3) * Math.PI) / 10),
          `${V / 3}π ≈ ${nf(rnd((V / 3) * Math.PI, 1))} cm³ et 10 cm³ = 1 cL`
        ),
        C(
          'On double la hauteur du verre sans changer le rayon. Que devient son volume ?',
          'Il est multiplié par 2',
          ['Il est multiplié par 4', 'Il est multiplié par 8', 'Il ne change pas'],
          'Le volume est proportionnel à la hauteur.'
        )
      ];
    },
    () => {
      const c: any = pick([30, 60, 90]),
        h: any = pick([20, 40]);
      return [
        `Une pyramide en verre a une base carrée de ${c} m de côté et une hauteur de ${h} m.`,
        X(
          'Calculer son volume.',
          (f?: any) => [`Aire de la base : ${f(c * c)} m²`, `Volume : ${f((c * c * h) / 3)} m³`],
          `{${nf(c * c)} × ${h}|3} = ${nf((c * c * h) / 3)}`
        ),
        X(
          "On réalise une maquette à l'échelle {1|100}.",
          (f?: any) => [`Côté : ${f(c)} cm`, `Hauteur : ${f(h)} cm`],
          '1 m en réalité correspond à 1 cm sur la maquette.'
        ),
        N('Calculer le volume de la maquette, en cm³.', (c * c * h) / 3, "Les nombres sont les mêmes, mais l'unité est le cm³."),
        C(
          "Une autre pyramide a la même base et une hauteur trois fois plus grande. Quel solide a le même volume qu'elle ?",
          `Un pavé droit de même base et de hauteur ${h} m`,
          [`Un cube de ${c} m de côté`, 'Un cône de même hauteur', `Un pavé droit de hauteur ${3 * h} m`],
          `{aire de la base × ${3 * h}|3} = aire de la base × ${h}`
        )
      ];
    }
  );

  MN(
    'c_pave',
    () => {
      const a: any = R(4, 7),
        b: any = R(2, 4),
        h: any = R(2, 5);
      return [
        `Un pavé droit mesure ${a} cm sur l'axe des abscisses, ${b} cm sur l'axe des ordonnées et ${h} cm en hauteur. L'origine O est un sommet de la face du dessous.`,
        X('Donner les coordonnées de O.', (f?: any) => [`(${f(0)} ; ${f(0)} ; ${f(0)})`], "L'origine a trois coordonnées nulles."),
        X('Donner les coordonnées du sommet placé juste au-dessus de O.', (f?: any) => [`(${f(0)} ; ${f(0)} ; ${f(h)})`], "Seule l'altitude change."),
        X(
          'Donner les coordonnées du sommet opposé à O.',
          (f?: any) => [`(${f(a)} ; ${f(b)} ; ${f(h)})`],
          'On avance de toute la longueur, de toute la largeur et de toute la hauteur.'
        )
      ];
    },
    () => {
      const x: any = R(1, 3),
        y: any = R(1, 3),
        z: any = R(1, 3);
      return [
        `Dans un entrepôt, un robot est au point M(${x} ; ${y} ; ${z}). Les coordonnées sont données en mètres : abscisse, ordonnée, altitude.`,
        X(
          "Il avance de 2 m dans le sens de l'axe des abscisses. Donner sa position.",
          (f?: any) => [`(${f(x + 2)} ; ${f(y)} ; ${f(z)})`],
          "Seule l'abscisse augmente."
        ),
        X('Il monte ensuite de 3 m. Donner sa position.', (f?: any) => [`(${f(x + 2)} ; ${f(y)} ; ${f(z + 3)})`], "Seule l'altitude augmente."),
        C(
          'Le robot est au sol. Quelle coordonnée est nulle ?',
          "L'altitude",
          ["L'abscisse", "L'ordonnée", 'Les trois coordonnées'],
          'Le sol correspond à une hauteur de 0 m.'
        )
      ];
    },
    () => {
      const a: any = 2 * R(2, 4),
        b: any = 2 * R(2, 3),
        h: any = 2 * R(1, 3);
      return [
        `Une boîte en forme de pavé droit a un sommet à l'origine O(0 ; 0 ; 0) et le sommet opposé en S(${a} ; ${b} ; ${h}). L'unité est le décimètre.`,
        N('Calculer le volume de la boîte, en dm³.', a * b * h, `${a} × ${b} × ${h} = ${a * b * h}`),
        X(
          'Donner les coordonnées du centre de la boîte.',
          (f?: any) => [`(${f(a / 2)} ; ${f(b / 2)} ; ${f(h / 2)})`],
          'Le centre est à la moitié de chaque dimension.'
        ),
        X('Une fourmi va de O à S en suivant les arêtes.', (f?: any) => [`Longueur du trajet : ${f(a + b + h)} dm`], `${a} + ${b} + ${h} = ${a + b + h}`),
        C(
          `Le point K(${a} ; 0 ; ${h}) est-il un sommet de la boîte ?`,
          'Oui, chaque coordonnée est nulle ou égale à une dimension complète',
          ['Non, car une coordonnée est nulle', "Non, car il est au centre d'une face", 'Oui, car toutes ses coordonnées sont différentes'],
          'Les sommets sont aux extrémités dans les trois directions.'
        )
      ];
    }
  );

  MN(
    'c_contr',
    () => {
      const r: any = R(2, 5),
        b: any = R(2, 4),
        v: any = 10 - r - b;
      return [
        `Un sac contient 10 billes : ${r} rouges, ${b} bleues et ${v} vertes. On tire une bille au hasard.`,
        X(
          'Calculer des probabilités.',
          (f?: any) => [`Bille rouge : {${f(r)}|10}`, `Bille bleue : {${f(b)}|10}`, `Bille verte : {${f(v)}|10}`],
          'Nombre de billes de la couleur sur nombre total de billes'
        ),
        N('Calculer la somme de ces trois probabilités.', 1, `{${r} + ${b} + ${v}|10} = 1`),
        X(
          'Calculer la probabilité de ne pas tirer une bille rouge.',
          (f?: any) => [`1 − {${r}|10} = {${f(10 - r)}|10}`],
          "C'est l'événement contraire de « tirer une bille rouge »."
        )
      ];
    },
    () => {
      const p: any = pick([15, 20, 30, 35]);
      return [
        `La météo annonce une probabilité de pluie de ${p} % pour demain.`,
        N("Calculer la probabilité qu'il ne pleuve pas, en pourcentage.", 100 - p, `100 − ${p} = ${100 - p}`),
        X(
          'Écrire la probabilité de pluie autrement.',
          (f?: any) => [`Écriture décimale : ${f(p / 100)}`, `Fraction : {${f(p)}|100}`],
          'Un pourcentage est une fraction de dénominateur 100.'
        ),
        C(
          'Que signifie cette annonce ?',
          "La pluie est possible, mais il est plus probable qu'il ne pleuve pas",
          ['Il pleuvra pendant ' + p + ' minutes', "Il est certain qu'il ne pleuvra pas", 'Il pleuvra sur ' + p + ' villes'],
          `La probabilité est inférieure à 50 %.`
        )
      ];
    },
    () => [
      "Une roue est partagée en 12 secteurs identiques, numérotés de 1 à 12. On note A l'événement « obtenir un multiple de 3 » et B l'événement « obtenir un nombre supérieur à 4 ».",
      X(
        'Compter les issues favorables.',
        (f?: any) => [`Événement A : ${f(4)}`, `Événement B : ${f(8)}`],
        'Multiples de 3 : 3, 6, 9 et 12. Nombres supérieurs à 4 : de 5 à 12.'
      ),
      X('Calculer les probabilités de A et de son contraire.', (f?: any) => [`A : {${f(4)}|12}`, `Contraire de A : {${f(8)}|12}`], '12 − 4 = 8'),
      X(
        'Compter les issues qui réalisent A et B en même temps.',
        (f?: any) => [`Nombre d'issues : ${f(3)}`, `Probabilité : {${f(3)}|12}`],
        'Ce sont 6, 9 et 12.'
      ),
      C(
        "B est-il l'événement contraire de A ?",
        'Non, car le nombre 6 réalise les deux événements',
        ['Oui, car leurs probabilités ont pour somme 1', 'Oui, car les deux événements sont différents', 'Non, car B est impossible'],
        "Deux événements contraires n'ont aucune issue commune."
      )
    ]
  );
}
