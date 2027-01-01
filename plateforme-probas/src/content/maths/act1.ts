/* Contenu migré depuis Maths en série (src/act1.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { poly_, ci, K, tt, rc, CL, fle, dro, sect } from './film';
import { PTS } from './film1';
import { ln, INK } from './figures';
import { nf, rnd } from './content';
import { PLUR } from './texte';
/* ===== Activités d'introduction : collège =====
   ACT[id] = { t: titre, s: situation, q: question du problème, av: [avis juste, autres avis],
     m: { c: consigne, s: [[nom, min, max, pas, départ, unité]…], h: hauteur, d(v, w): dessin, b(v, w): lecture, ok(v, w), non: aide, oui: constat },
     e: étapes st(ligne, question, réponse, aide), c: ce que l'on retient } */
export const ACT: any = {};
export const st: any = (l?: any, q?: any, a?: any, h?: any) => ({ l, q, a, h });

export const cube_: any = (x?: any, y?: any, w?: any, h?: any, dx?: any, dy?: any, c?: any, l?: any) =>
  poly_(
    [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h]
    ],
    l,
    c,
    1,
    1.6
  ) +
  poly_(
    [
      [x, y],
      [x + dx, y - dy],
      [x + w + dx, y - dy],
      [x + w, y]
    ],
    '#fff',
    c,
    1,
    1.6
  ) +
  poly_(
    [
      [x + w, y],
      [x + w + dx, y - dy],
      [x + w + dx, y + h - dy],
      [x + w, y + h]
    ],
    c,
    c,
    1,
    1.6
  );
Object.assign(ACT, {
  tables: {
    t: 'Un résultat oublié',
    s: 'Une salle contient 7 rangées de 8 chaises. On a oublié combien font 7 × 8, mais on connaît bien les tables de 2 et de 5.',
    q: 'Comment retrouver le nombre de chaises sans tout compter ?',
    av: ['En ajoutant 5 × 8 et 2 × 8', 'En ajoutant 5 × 8 et 2', "C'est impossible"],
    m: {
      c: 'Couper la salle en deux blocs pour obtenir deux calculs faciles.',
      s: [['Rangées bleues', 1, 6, 1, 1]],
      h: 176,
      d: (v?: any) =>
        PTS(56, (k?: any) => {
          const l: any = Math.floor(k / 8),
            o: any = l >= v;
          return ci(88 + (k % 8) * 23, 14 + l * 22 + (o ? 12 : 0), 8, K[o ? 2 : 1]);
        }) +
        tt(48, 14 + (v - 1) * 11 + 6, v, K[1], 20) +
        tt(48, 26 + (v + 6) * 11 + 6, 7 - v, K[2], 20),
      b: (v?: any) => `<1:${v} × 8> et <2:${7 - v} × 8>`,
      ok: (v?: any) => v === 5 || v === 2,
      non: 'Ces deux calculs ne sont pas tous les deux dans la table de 2 ou de 5.',
      oui: 'Un bloc de 5 rangées et un bloc de 2 rangées : deux calculs connus.'
    },
    e: [
      st('Un bloc : [[5]] × [[8]] = §', 'Combien de chaises y a-t-il dans le bloc de 5 rangées ?', 40, "C'est la moitié de 10 × 8."),
      st("L'autre bloc : [[2]] × [[8]] = §", 'Combien de chaises y a-t-il dans le bloc de 2 rangées ?', 16, "C'est le double de 8."),
      st('7 × 8 = [[40]] + [[16]] = §', 'Combien y a-t-il de chaises en tout ?', 56, 'On réunit les deux blocs.')
    ],
    c: 'On peut couper un produit difficile en deux produits connus : 7 × 8 = 5 × 8 + 2 × 8.'
  },
  decimaux: {
    t: 'Une addition suspecte',
    s: 'Pour calculer 3,6 + 1,75, une personne aligne les derniers chiffres à droite. Elle trouve 2,11.',
    q: 'Ce résultat est-il possible ?',
    av: ['Non, il est trop petit', 'Oui, il est possible', 'On ne peut pas savoir'],
    m: {
      c: 'Décaler le nombre du bas pour que chaque chiffre soit dans la bonne colonne.',
      s: [['Décalage', -1, 1, 1, -1]],
      h: 138,
      d: (v?: any) =>
        ['dizaines', 'unités', 'dixièmes', 'centièmes', 'millièmes']
          .map((n?: any, c?: any) => rc(10 + c * 64, 6, 60, 126, CL[[5, 1, 2, 4, 5][c]], 0.8, 8) + tt(40 + c * 64, 22, n, K[[5, 1, 2, 4, 5][c]], 11))
          .join('') +
        tt(104, 66, 3, K[1], 28) +
        tt(136, 66, ',', K[0], 28) +
        tt(168, 66, 6, K[2], 28) +
        ['1', '7', '5'].map((q?: any, k?: any) => tt(104 + (k + v) * 64, 112, q, v ? K[4] : K[3], 28)).join('') +
        tt(136, 112, ',', K[0], 28) +
        (v > 0 ? tt(104, 112, 0, K[5], 28) : ''),
      b: (v?: any) => `Le nombre du bas se lit : ${['17,5', '1,75', '0,175'][v + 1]}`,
      ok: (v?: any) => v === 0,
      non: "Le nombre du bas n'est plus 1,75.",
      oui: "Quand les chiffres sont bien placés, les virgules sont l'une sous l'autre."
    },
    e: [
      st('Dixièmes : [[6]] + [[7]] = 13, soit 1 unité et § dixièmes', "13 dixièmes, c'est 1 unité et combien de dixièmes ?", 3, '10 dixièmes font 1 unité.'),
      st('Unités : [[3]] + [[1]] + [[1]] = §', "Combien y a-t-il d'unités, avec la retenue ?", 5, 'La retenue vaut 1 unité.'),
      st('3,6[[0]] + 1,75 = §', 'Quel est le bon résultat ?', 5.35, '5 unités, 3 dixièmes et 5 centièmes.')
    ],
    c: "On ajoute ensemble les chiffres de même rang. C'est pour cela que l'on aligne les virgules, et non les derniers chiffres."
  },
  priorites: {
    t: 'Deux résultats pour un même calcul',
    s: "Dans une fête foraine, l'entrée coûte 5 € et chaque tour de manège coûte 2 €. Pour 5 + 3 × 2, une personne trouve 11, une autre trouve 16.",
    q: 'Laquelle a raison ?',
    av: ['Celle qui trouve 11', 'Celle qui trouve 16', 'Les deux'],
    m: {
      c: 'Régler le nombre de tours pour payer exactement 11 €.',
      s: [['Tours de manège', 0, 6, 1, 0]],
      h: 92,
      d: (v?: any) =>
        rc(8, 24, 90, 44, K[1]) +
        tt(53, 43, 'entrée', '#fff', 13) +
        tt(53, 61, '5 €', '#fff', 15) +
        PTS(v, (k?: any) => rc(104 + k * 38, 24, 36, 44, K[2]) + tt(122 + k * 38, 52, '2 €', '#fff', 14)),
      b: (v?: any) => `Prix payé : <3:${5 + 2 * v} €>`,
      ok: (v?: any) => v === 3,
      non: "Le prix payé n'est pas de 11 €.",
      oui: "Avec l'entrée et 3 tours, on paie 11 €."
    },
    e: [
      st('3 tours : [[3]] × [[2]] = §', 'Combien coûtent les 3 tours ?', 6, '3 fois 2 €.'),
      st("L'entrée et les tours : [[5]] + [[6]] = §", 'Combien paie-t-on en tout ?', 11, "On ajoute l'entrée une seule fois."),
      st(
        '(5 + 3) × 2 = 16. Ce serait le prix de §',
        'Que paierait-on avec 16 € ?',
        ['8 tours, sans entrée', "3 tours et l'entrée"],
        '5 + 3 = 8, puis 8 fois 2 €.'
      )
    ],
    c: "Dans 5 + 3 × 2, on calcule la multiplication d'abord. Pour commencer par l'addition, il faut des parenthèses."
  },
  rel_add: {
    t: "Dans l'ascenseur",
    s: 'Un ascenseur est au niveau −2, dans un parking souterrain. Il doit rejoindre le niveau −5.',
    q: 'Quel déplacement faut-il programmer ?',
    av: ['−3', '+3', '−7'],
    m: {
      c: 'Programmer le déplacement pour arriver au niveau −5.',
      s: [['Déplacement', -4, 6, 1, 3]],
      h: 220,
      d: (v?: any) => {
        const Y: any = (n?: any) => 88 - n * 17 + 14;
        let g: any = rc(120, Y(4) - 9, 100, 187, CL[1], 0.5, 3);
        for (let n: any = -6; n <= 4; n++)
          g += ln(120, Y(n) + 8.5, 220, Y(n) + 8.5, n === 0 ? INK : '#C9C6EA', n === 0 ? 3 : 1) + tt(104, Y(n) + 5, nf(n), n < 0 ? K[4] : n ? K[1] : K[0], 13);
        return (
          g +
          rc(140, Y(-2) - 7, 24, 14, '#fff', 1, 3, K[5]) +
          rc(176, Y(-2 + v) - 7, 24, 14, v < 0 ? K[4] : K[3], 1, 3) +
          (v ? fle(170, Y(-2), 170, Y(-2 + v), 1, v < 0 ? K[4] : K[3], 3) : '') +
          tt(272, 106, v > 0 ? '+' + v : nf(v), v < 0 ? K[4] : K[3], 26)
        );
      },
      b: (v?: any) => `Départ : −2. Arrivée : <3:${nf(-2 + v)}>`,
      ok: (v?: any) => v === -3,
      non: "L'ascenseur n'est pas au niveau −5.",
      oui: "Il faut descendre de 3 niveaux : c'est le déplacement −3."
    },
    e: [
      st('−2 + [[(−3)]] = §', 'Quelle addition vient-on de faire ? Donner le résultat.', -5, 'On part de −2 et on descend de 3.'),
      st("Ajouter [[−3]], c'est §", "À quoi revient l'ajout de −3 ?", ['soustraire 3', 'ajouter 3'], "L'ascenseur est descendu."),
      st('−5 + [[7]] = §', "Depuis le niveau −5, l'ascenseur monte de 7 niveaux. Où arrive-t-il ?", 2, 'Il monte de 5 pour atteindre 0, puis encore de 2.')
    ],
    c: 'Ajouter un nombre positif fait monter. Ajouter un nombre négatif fait descendre.'
  },
  rel_mul: {
    t: "Un film à l'envers",
    s: 'Une voiture recule de 3 mètres par seconde. On la filme quand elle passe devant le repère 0. Sa position est (−3) × temps. Un temps négatif veut dire « avant ».',
    q: 'Où était la voiture 2 secondes plus tôt ?',
    av: ['Du côté des nombres positifs', 'Du côté des nombres négatifs', 'Au repère 0'],
    m: {
      c: "Remonter le temps jusqu'à 2 secondes avant le passage au repère 0.",
      s: [['Temps', -4, 4, 1, 3, 's']],
      h: 112,
      d: (v?: any) => {
        const D: any = dro(-12, 12, 3, 74),
          x: any = D.X(-3 * v);
        return (
          D.g +
          ln(D.X(0), 30, D.X(0), 80, K[5], 2, '4 4') +
          rc(x - 17, 46, 34, 14, K[4], 1, 4) +
          rc(x - 9, 36, 18, 12, K[4], 1, 4) +
          ci(x - 9, 62, 5, INK) +
          ci(x + 9, 62, 5, INK) +
          fle(x - 20, 24, x - 46, 24, 1, K[4])
        );
      },
      b: (v?: any) => `Temps : ${nf(v)} s. Position : <3:${nf(-3 * v || 0)} m>`,
      ok: (v?: any) => v === -2,
      non: 'Il faut 2 secondes avant, donc un temps négatif.',
      oui: "Avant d'arriver au repère 0 en reculant, la voiture était forcément devant."
    },
    e: [
      st('2 s après : [[(−3)]] × [[2]] = §', 'Où est la voiture 2 secondes après ?', -6, 'Elle a reculé de 3 m, deux fois.'),
      st('2 s avant : [[(−3)]] × [[(−2)]] = §', 'Où était la voiture 2 secondes avant ?', 6, 'La figure montre sa position.'),
      st(
        'Négatif × négatif donne un résultat §',
        'Quel est le signe du produit de deux nombres négatifs ?',
        ['positif', 'négatif'],
        'Regarder le calcul précédent.'
      )
    ],
    c: 'Le produit de deux nombres de même signe est positif. Le produit de deux nombres de signes contraires est négatif.'
  },
  frac_simpl: {
    t: 'Qui a mangé le plus ?',
    s: 'Deux pizzas ont la même taille. La première est coupée en 8 : on en mange 6 parts. La seconde est coupée en 4.',
    q: 'Combien de parts de la seconde pizza faut-il manger pour en manger autant ?',
    av: ['3 parts', '6 parts', '2 parts'],
    m: {
      c: 'Manger la même quantité dans la seconde pizza.',
      s: [['Parts de la seconde pizza', 0, 4, 1, 1]],
      h: 144,
      d: (v?: any) =>
        [8, 4]
          .map(
            (n?: any, z?: any) =>
              ci(90 + z * 160, 72, 64, CL[5]) +
              PTS(n, (k?: any) => sect(90 + z * 160, 72, 60, 90 - (k * 360) / n, 90 - ((k + 1) * 360) / n, k < (z ? v : 6) ? K[z ? 2 : 1] : '#fff', 1, K[5]))
          )
          .join(''),
      b: (v?: any) => `<1:{6|8}> et <2:{${v}|4}>`,
      ok: (v?: any) => v === 3,
      non: 'Les deux surfaces colorées ne sont pas égales.',
      oui: 'Les deux surfaces colorées sont les mêmes.'
    },
    e: [
      st('{6|8} = {§|4}', 'Quel numérateur donne la même quantité ?', 3, "C'est le nombre de parts de la seconde pizza."),
      st('{6 : [[2]]|8 : [[2]]} : on a divisé en haut et en bas par §', 'Par quel nombre a-t-on divisé 6 et 8 ?', 2, 'De 6 à 3, et de 8 à 4.'),
      st('{10|15} = {2|§}', 'Compléter de la même façon.', 3, 'On divise 10 et 15 par 5.')
    ],
    c: "Une même quantité peut s'écrire avec plusieurs fractions. On simplifie en divisant le numérateur et le dénominateur par le même nombre."
  },
  frac_quant: {
    t: "Combien d'heures de batterie ?",
    s: 'Une enceinte pleine fonctionne pendant 20 heures. Sa batterie est encore chargée aux {3|4}.',
    q: "Combien d'heures de musique reste-t-il ?",
    av: ['15 heures', '5 heures', '7 heures'],
    m: {
      c: 'Placer le niveau de la batterie aux {3|4}.',
      s: [['Heures restantes', 0, 20, 1, 20, 'h']],
      h: 116,
      d: (v?: any) =>
        rc(20, 24, 288, 60, '#fff', 1, 10, INK) +
        rc(310, 42, 10, 24, INK, 1, 3) +
        rc(24, 28, (280 * v) / 20, 52, K[v > 5 ? 3 : 4], 1, 7) +
        [1, 2, 3].map((k?: any) => ln(24 + 70 * k, 18, 24 + 70 * k, 90, INK, 2, '5 4')).join('') +
        tt(24, 108, '0 h', K[0], 14, 1, 'start') +
        tt(304, 108, '20 h', K[0], 14, 1, 'end'),
      b: (v?: any) => `Il reste <3:${v} h>`,
      ok: (v?: any) => v === 15,
      non: 'La batterie est coupée en 4 parts égales : il en faut 3.',
      oui: 'Trois parts sur quatre sont remplies.'
    },
    e: [
      st('Une part : {20|[[4]]} = § h', "Combien d'heures représente un quart de la batterie ?", 5, 'On partage 20 heures en 4 parts égales.'),
      st('Trois parts : [[3]] × [[5]] = § h', "Combien d'heures représentent trois quarts ?", 15, '3 fois 5 heures.'),
      st('{2|5} de 20 h = § h', 'Et si la batterie était chargée aux deux cinquièmes ?', 8, 'Un cinquième de 20 vaut 4.')
    ],
    c: "Pour prendre une fraction d'une quantité, on divise par le dénominateur, puis on multiplie par le numérateur."
  },
  frac_add: {
    t: 'Remplir une bouteille',
    s: 'On verse {1|4} de litre, puis {3|8} de litre dans une bouteille de 1 litre. Une personne annonce : « En tout, {4|12} de litre. »',
    q: 'A-t-elle raison ?',
    av: ['Non', 'Oui', 'On ne peut pas savoir'],
    m: {
      c: 'Graduer la bouteille en parts égales pour que les deux niveaux tombent sur une graduation.',
      s: [['Nombre de parts', 2, 10, 1, 4]],
      h: 116,
      d: (v?: any) =>
        rc(20, 34, 300, 46, '#fff', 1, 8, INK) +
        rc(21, 36, 75, 42, K[1], 1, 4) +
        rc(96, 36, 112.5, 42, K[2], 1, 4) +
        tt(58, 63, 'un quart', '#fff', 13) +
        tt(152, 63, 'trois huitièmes', '#fff', 13) +
        Array.from({ length: v + 1 }, (_?: any, k?: any) => ln(20 + (300 * k) / v, 26, 20 + (300 * k) / v, 90, INK, 2)).join('') +
        tt(20, 108, 0, K[0], 14) +
        tt(320, 108, '1 L', K[0], 14),
      b: (v?: any) => `La bouteille est graduée en ${v} parts.`,
      ok: (v?: any) => v === 8,
      non: 'Au moins un des deux niveaux tombe entre deux graduations.',
      oui: 'Avec des huitièmes, les deux quantités se mesurent.'
    },
    e: [
      st('{1|4} = {§|[[8]]}', 'Combien de huitièmes y a-t-il dans un quart ?', 2, 'Compter les parts bleues.'),
      st('{[[2]]|8} + {[[3]]|8} = {§|8}', 'Combien de huitièmes y a-t-il en tout ?', 5, 'On compte les parts bleues et orange.'),
      st(
        "{4|12} = {1|3}. C'est § que {3|8}",
        'Comparer {4|12} avec la seconde quantité versée.',
        ['plus petit', 'plus grand'],
        '{1|3} ≈ 0,33 et {3|8} = 0,375.'
      )
    ],
    c: 'On ne peut ajouter que des parts de même taille. Avec le même dénominateur, on ajoute les numérateurs et on garde le dénominateur.'
  },
  puissances: {
    t: 'Plier une feuille',
    s: "On plie une feuille en deux, puis encore en deux, et ainsi de suite. Le nombre d'épaisseurs augmente à chaque pliage.",
    q: 'Combien de pliages faut-il pour dépasser 100 épaisseurs ?',
    av: ['7 pliages', '50 pliages', '100 pliages'],
    m: {
      c: 'Trouver le premier pliage qui dépasse 100 épaisseurs.',
      s: [['Pliages', 0, 8, 1, 0]],
      h: 150,
      d: (v?: any) => {
        const n: any = 2 ** v,
          w: any = 260 / 2 ** (v / 2),
          h: any = Math.min(130 / n, 14);
        return PTS(
          n,
          (k?: any) =>
            `<rect x="${170 - w / 2}" y="${(140 - (k + 1) * h).toFixed(2)}" width="${w.toFixed(1)}" height="${Math.max(0.4, h - (n > 32 ? 0.3 : 1)).toFixed(2)}" fill="${K[k % 2 ? 1 : 2]}"/>`
        );
      },
      b: (v?: any) => `<1:${PLUR(v, 'pliage')}> : <3:${PLUR(2 ** v, 'épaisseur')}>`,
      ok: (v?: any) => v === 7,
      non: 'On cherche le premier résultat supérieur à 100.',
      oui: 'Seulement 7 pliages : le nombre double à chaque fois.'
    },
    e: [
      st('3 pliages : [[2 × 2 × 2]] = §', "Combien d'épaisseurs obtient-on après 3 pliages ?", 8, 'On double 3 fois en partant de 1.'),
      st('7 pliages : 2 × 2 × 2 × 2 × 2 × 2 × 2 = 2^{§}', 'Combien de fois le nombre 2 est-il écrit ?', 7, 'Un facteur 2 par pliage.'),
      st('2^{3} est § 2 × 3', 'Comparer 2^{3} et 2 × 3.', ['différent de', 'égal à'], '2^{3} = 8 et 2 × 3 = 6.')
    ],
    c: "Une puissance est une écriture courte d'un produit répété : 2^{7} est un produit de 7 facteurs égaux à 2."
  },
  propor: {
    t: 'Garder le même goût',
    s: "Une boisson contient 2 verres de sirop pour 6 verres d'eau. On prépare une seconde carafe avec 3 verres de sirop.",
    q: "Combien de verres d'eau faut-il pour garder le même goût ?",
    av: ['9 verres', '7 verres', '6 verres'],
    m: {
      c: "Ajouter de l'eau jusqu'à obtenir la même couleur dans les deux carafes.",
      s: [["Verres d'eau", 3, 12, 1, 7]],
      h: 158,
      d: (v?: any) => {
        const C: any = (x?: any, s?: any, e?: any, l?: any) => {
          const t: any = s / (s + e),
            co: any = `rgb(255,${Math.round(245 - 520 * t)},${Math.round(250 - 560 * t)})`,
            h: any = (s + e) * 8;
          return (
            rc(x, 140 - h, 90, h, co, 1, 4, co) +
            `<path d="M${x - 2} 12 V142 H${x + 92} V12" fill="none" stroke="${INK}" stroke-width="3"/>` +
            tt(x + 45, 134, l, K[0], 13)
          );
        };
        return C(50, 2, 6, '2 et 6') + C(200, 3, v, `3 et ${v}`);
      },
      b: (v?: any) => `Seconde carafe : <4:3 sirop> et <1:${v} eau>`,
      ok: (v?: any) => v === 9,
      non: "Couleur plus foncée : il manque de l'eau. Couleur plus claire : il y en a trop.",
      oui: "Même couleur, même goût : il faut 9 verres d'eau."
    },
    e: [
      st(
        "Pour 1 verre de sirop : {[[6]]|[[2]]} = § verres d'eau",
        "Combien d'eau faut-il pour 1 verre de sirop ?",
        3,
        "2 verres de sirop vont avec 6 verres d'eau."
      ),
      st('Pour 3 verres de sirop : [[3]] × [[3]] = §', "Combien d'eau faut-il pour 3 verres de sirop ?", 9, "3 verres d'eau pour chaque verre de sirop."),
      st('Pour 5 verres de sirop : §', 'Et pour 5 verres de sirop ?', 15, 'On multiplie toujours par 3.')
    ],
    c: 'Dans une situation de proportionnalité, on multiplie toujours par le même nombre. Ajouter le même nombre des deux côtés ne convient pas.'
  },
  pourcent: {
    t: 'Deux promotions',
    s: 'Un sac coûte 60 € dans deux magasins. Le premier enlève 15 €. Le second affiche −20 %.',
    q: 'Quelle est la meilleure promotion ?',
    av: ['−15 €', '−20 %', 'Elles sont égales'],
    m: {
      c: 'Trouver le pourcentage qui correspond exactement à une réduction de 15 €.',
      s: [['Réduction', 0, 50, 5, 20, '%']],
      h: 118,
      d: (v?: any) =>
        rc(20, 14, 225, 34, K[1]) +
        rc(245, 14, 75, 34, K[4], 0.8) +
        tt(130, 37, 'à payer', '#fff', 14) +
        tt(282, 37, '− 15 €', '#fff', 15) +
        rc(20, 62, 300 * (1 - v / 100), 34, K[1]) +
        rc(320 - 3 * v, 62, 3 * v, 34, K[2], 0.85) +
        tt(20 + 150 * (1 - v / 100), 85, 'à payer', '#fff', 14) +
        ln(245, 6, 245, 104, INK, 2, '4 4') +
        tt(320, 114, '60 €', K[0], 13, 1, 'end'),
      b: (v?: any) => `<2:−${v} %> : réduction de ${nf(0.6 * v)} €`,
      ok: (v?: any) => v === 25,
      non: "Les deux réductions n'ont pas la même longueur.",
      oui: 'Pour enlever 15 €, il faudrait −25 %. La promotion de −20 % est donc moins bonne.'
    },
    e: [
      st('10 % de 60 € = {60|[[10]]} = § €', 'Combien valent 10 % de 60 € ?', 6, "10 %, c'est un dixième."),
      st('20 % de 60 € = 2 × [[6]] = § €', 'Combien valent 20 % de 60 € ?', 12, 'Deux fois 10 %.'),
      st('Second magasin : [[60]] − [[12]] = § €', 'Combien paie-t-on dans le second magasin ?', 48, 'On enlève la réduction.')
    ],
    c: 'Un pourcentage se calcule toujours sur un prix. Pour comparer deux réductions, on les écrit toutes les deux en euros ou toutes les deux en pourcentage.'
  },
  vitesse: {
    t: 'Qui roule le plus vite ?',
    s: 'Une personne parcourt 12 km à vélo en 30 minutes. Une autre parcourt 20 km en 1 heure.',
    q: 'Laquelle roule le plus vite ?',
    av: ['La première', 'La seconde', 'Elles vont à la même vitesse'],
    m: {
      c: 'Faire avancer le temps pour comparer les deux distances sur une même durée de 1 heure.',
      s: [['Temps', 0, 60, 10, 30, 'min']],
      h: 116,
      d: (v?: any) =>
        [
          [24, 1, 26],
          [20, 2, 70]
        ]
          .map(
            ([s, c, y]: any) =>
              rc(20, y + 12, 300, 10, CL[5], 1, 4) +
              rc(20, y + 12, ((s * v) / 60) * 12, 10, K[c], 1, 4) +
              ci(20 + ((s * v) / 60) * 12, y + 5, 10, K[c]) +
              tt(20 + ((s * v) / 60) * 12, y + 10, c, '#fff', 12)
          )
          .join('') +
        tt(20, 112, '0 km', K[5], 12, 1, 'start') +
        tt(320, 112, '25 km', K[5], 12, 1, 'end'),
      b: (v?: any) => `Après ${v} min : <1:${nf(rnd(0.4 * v, 1))} km> et <2:${nf(rnd(v / 3, 1))} km>`,
      ok: (v?: any) => v === 60,
      non: 'Il faut comparer après 60 minutes.',
      oui: 'En une même durée, la première personne va plus loin.'
    },
    e: [
      st('Première personne : en 1 h, 2 × [[12]] = § km', 'Quelle distance parcourt-elle en 1 heure ?', 24, "1 heure, c'est deux fois 30 minutes."),
      st('Sa vitesse est de § km/h', 'Quelle est sa vitesse moyenne ?', 24, "C'est la distance parcourue en 1 heure."),
      st('En 1 h 30 : 24 + [[12]] = § km', 'Quelle distance parcourt-elle en 1 h 30 ?', 36, 'On ajoute la distance de 30 minutes.')
    ],
    c: 'La vitesse moyenne est la distance parcourue en une unité de temps. Elle permet de comparer des trajets de durées différentes.'
  },
  conversions: {
    t: "L'étagère va-t-elle rentrer ?",
    s: 'Une étagère mesure 1,2 m de long. Elle doit rentrer dans un espace de 118 cm.',
    q: "L'étagère rentre-t-elle ?",
    av: ['Non, elle est trop longue', 'Oui, elle rentre', 'On ne peut pas comparer'],
    m: {
      c: "Donner à l'étagère sa vraie longueur, 1,2 m, sur la règle en centimètres.",
      s: [['Longueur', 100, 130, 1, 102, 'cm']],
      h: 122,
      d: (v?: any) => {
        const D: any = dro(100, 130, 10, 88, 24, 304, 1),
          x: any = D.X(118);
        return (
          D.g +
          rc(4, 20, D.X(v) - 4, 26, K[2], 1, 3) +
          tt(100, 39, 'étagère', '#fff', 14) +
          ln(x, 8, x, 82, K[4], 4) +
          tt(x + 6, 66, '118 cm', K[4], 13, 1, 'start')
        );
      },
      b: (v?: any) => `Longueur sur la règle : ${v} cm`,
      ok: (v?: any) => v === 120,
      non: '1 m = 100 cm, et 0,1 m = 10 cm.',
      oui: "1,2 m, c'est 120 cm : l'étagère dépasse."
    },
    e: [
      st('1,2 m = [[1,2]] × [[100]] = § cm', "Quelle est la longueur de l'étagère en centimètres ?", 120, '1 m = 100 cm.'),
      st('[[120]] − [[118]] = § cm', "De combien de centimètres l'étagère dépasse-t-elle ?", 2, 'On compare deux longueurs dans la même unité.'),
      st('118 cm = {118|[[100]]} = § m', "Quelle est la longueur de l'espace en mètres ?", 1.18, 'Il faut 100 cm pour faire 1 m.')
    ],
    c: 'Avant de comparer deux mesures, on les écrit dans la même unité. De m vers cm, on multiplie par 100 ; de cm vers m, on divise par 100.'
  },
  substitution: {
    t: 'Louer un vélo',
    s: "La location d'un vélo coûte 4 € de départ, puis 2 € par heure. On dispose de 20 €.",
    q: "Combien d'heures peut-on louer le vélo ?",
    av: ['8 heures', '10 heures', '5 heures'],
    m: {
      c: 'Régler la durée pour payer exactement 20 €.',
      s: [['Durée', 0, 10, 1, 1, 'h']],
      h: 84,
      d: (v?: any) =>
        rc(10, 26, 50, 34, K[2]) +
        tt(35, 49, '4 €', '#fff', 14) +
        PTS(v, (k?: any) => rc(60 + k * 25, 26, 25, 34, K[1]) + tt(72.5 + k * 25, 48, 2, '#fff', 14)) +
        ln(260, 14, 260, 72, K[4], 3, '5 4') +
        tt(260, 11, '20 €', K[4], 13),
      b: (v?: any) => `Prix payé : <3:${4 + 2 * v} €>`,
      ok: (v?: any) => v === 8,
      non: "Le prix n'est pas de 20 €.",
      oui: 'Avec 20 €, on loue le vélo pendant 8 heures.'
    },
    e: [
      st('Pour 3 h : 2 × [[3]] + 4 = §', 'Combien paie-t-on pour 3 heures ?', 10, '2 × 3 = 6, puis on ajoute 4.'),
      st(
        'Pour [[_x]] heures : §',
        'Comment écrire le prix pour une durée quelconque _x ?',
        ['2 × _x + 4', '4 × _x + 2', '6 × _x'],
        'On paie 2 € pour chaque heure et 4 € une seule fois.'
      ),
      st('Pour _x = [[8]] : 2 × [[8]] + 4 = §', 'Vérifier le prix avec _x = 8.', 20, 'On met 8 à la place de _x.')
    ],
    c: 'Une lettre remplace un nombre qui peut changer. Pour calculer, on met le nombre choisi à la place de la lettre.'
  },
  reduire: {
    t: 'Un raccourci trop rapide',
    s: 'Un cadre rectangulaire mesure _x sur 3. Son contour mesure _x + 3 + _x + 3, soit 2_x + 6. Une personne écrit : « 2_x + 6 = 8_x ».',
    q: 'Cette égalité est-elle toujours vraie ?',
    av: ['Non', 'Oui'],
    m: {
      c: "Chercher une valeur de _x qui montre que l'égalité est fausse.",
      s: [['Valeur de x', 1, 7, 1, 1]],
      h: 126,
      d: (v?: any) =>
        rc(170 - v * 14, 24, v * 28, 78, '#fff', 1, 0, '#fff') +
        ln(170 - v * 14, 24, 170 + v * 14, 24, K[1], 6) +
        ln(170 - v * 14, 102, 170 + v * 14, 102, K[1], 6) +
        ln(170 - v * 14, 24, 170 - v * 14, 102, K[2], 6) +
        ln(170 + v * 14, 24, 170 + v * 14, 102, K[2], 6) +
        tt(170, 15, '_x = ' + v, K[1], 15) +
        tt(170 + v * 14 + 14, 69, 3, K[2], 17),
      b: (v?: any) => `2_x + 6 = <3:${2 * v + 6}> et 8_x = <4:${8 * v}>`,
      ok: (v?: any) => v > 1,
      non: 'Ici, les deux résultats sont égaux. Essayer une autre valeur.',
      oui: "Les deux résultats sont différents : un seul exemple suffit pour prouver que l'égalité est fausse."
    },
    e: [
      st('Côtés bleus : [[_x]] + [[_x]] = §_x', 'Combien de fois _x compte-t-on ?', 2, 'Il y a deux côtés bleus.'),
      st('Côtés orange : [[3]] + [[3]] = §', 'Combien mesurent les deux côtés orange ensemble ?', 6, 'Ce sont deux nombres connus.'),
      st('5_x + 2 + _x = §', 'Réduire cette expression.', ['6_x + 2', '8_x', '7_x + 1'], 'On regroupe seulement les _x : 5_x et 1_x.')
    ],
    c: 'On regroupe les _x avec les _x, et les nombres avec les nombres. 2_x + 6 ne peut pas être réduit davantage.'
  },
  developper: {
    t: 'Agrandir un jardin',
    s: 'Un jardin rectangulaire a une largeur de 4 m et une longueur de _x m. On ajoute une bande de 3 m de long. Son aire devient 4 × (_x + 3).',
    q: 'Comment écrire cette aire sans parenthèses ?',
    av: ['4_x + 12', '4_x + 3', '7_x'],
    m: {
      c: "Régler _x pour que l'aire totale soit de 32 m².",
      s: [['Valeur de x', 1, 8, 1, 2, 'm']],
      h: 128,
      d: (v?: any) =>
        rc(36, 26, v * 25, 84, K[1], 1, 0) +
        rc(36 + v * 25, 26, 75, 84, K[2], 1, 0) +
        tt(36 + v * 12.5, 18, v, K[1], 16) +
        tt(73 + v * 25, 18, 3, K[2], 16) +
        tt(20, 74, 4, K[4], 18),
      b: (v?: any) => `Aire totale : <3:${4 * (v + 3)} m²>`,
      ok: (v?: any) => v === 5,
      non: "L'aire n'est pas de 32 m².",
      oui: 'Le jardin est formé de deux rectangles de même largeur.'
    },
    e: [
      st('Rectangle bleu : [[4]] × [[5]] = § m²', "Quelle est l'aire du rectangle bleu quand _x = 5 ?", 20, 'Largeur 4, longueur 5.'),
      st('Rectangle orange : [[4]] × [[3]] = § m²', "Quelle est l'aire de la bande orange ?", 12, 'La bande a aussi une largeur de 4 m.'),
      st(
        '4 × (_x + 3) = §',
        "Quelle écriture donne l'aire pour toutes les valeurs de _x ?",
        ['4_x + 12', '4_x + 3', '_x + 12'],
        'Aire bleue : 4 × _x. Aire orange : 4 × 3.'
      )
    ],
    c: 'Le nombre placé devant la parenthèse multiplie chaque terme : 4 × (_x + 3) = 4_x + 12.'
  },
  equations: {
    t: "La masse d'une boîte",
    s: 'Une balance porte à gauche 3 boîtes identiques et 2 kg, et à droite 14 kg.',
    q: "Pour trouver la masse d'une boîte sans perdre l'équilibre, par quoi peut-on commencer ?",
    av: ['Enlever 2 kg de chaque côté', 'Enlever 2 kg à gauche seulement', 'Enlever une boîte à gauche'],
    m: {
      c: "Régler la masse d'une boîte pour équilibrer la balance.",
      s: [["Masse d'une boîte", 1, 7, 1, 1, 'kg']],
      h: 152,
      d: (v?: any) => {
        const a: any = Math.max(-12, Math.min(12, (14 - 3 * v - 2) * 1.3)),
          y: any = Math.sin((a * Math.PI) / 180) * 105;
        return (
          ln(170, 78, 170, 140, INK, 5) +
          ln(130, 142, 210, 142, INK, 6) +
          ln(65, 78 - y, 275, 78 + y, INK, 5) +
          PTS(3, (k?: any) => rc(18 + k * 27, 50 - y, 25, 24, K[1]) + tt(30.5 + k * 27, 67 - y, '_x', '#fff', 15)) +
          rc(99, 50 - y, 28, 24, K[2]) +
          tt(113, 67 - y, 2, '#fff', 14) +
          rc(236, 38 + y, 78, 36, K[4]) +
          tt(275, 62 + y, '14 kg', '#fff', 16)
        );
      },
      b: (v?: any) => `À gauche : <1:${3 * v + 2} kg>. À droite : <4:14 kg>`,
      ok: (v?: any) => v === 4,
      non: "La balance n'est pas en équilibre.",
      oui: 'La balance est en équilibre avec 4 kg par boîte. Un calcul permet de trouver cette valeur sans essais.'
    },
    e: [
      st('3_x + [[2]] = 14. On enlève [[2]] de chaque côté : 3_x = §', 'Combien reste-t-il à droite ?', 12, '14 − 2'),
      st('3_x = 12, donc _x = {12|[[3]]} = §', "Quelle est la masse d'une boîte ?", 4, 'On partage 12 kg entre 3 boîtes.'),
      st('5_x + 1 = 21, donc 5_x = 20 et _x = §', 'Résoudre cette autre équation de la même façon.', 4, 'On divise 20 par 5.')
    ],
    c: "Résoudre une équation, c'est trouver la valeur de l'inconnue. On fait la même opération des deux côtés pour garder l'égalité."
  },
  aires: {
    t: 'Le sommet qui glisse',
    s: "Un triangle a une base de 8 cm et une hauteur de 5 cm. Son sommet glisse le long d'une droite parallèle à la base.",
    q: "Que devient l'aire du triangle quand le sommet glisse ?",
    av: ['Elle ne change pas', 'Elle augmente', 'Elle diminue'],
    m: {
      c: "Faire glisser le sommet jusqu'à obtenir un triangle rectangle.",
      s: [['Position du sommet', 0, 8, 1, 3]],
      h: 158,
      d: (v?: any) => {
        const u: any = 24,
          x: any = 74,
          y: any = 134;
        let g: any = '';
        for (let k: any = 0; k <= 8; k++) g += ln(x + k * u, y - 5 * u, x + k * u, y, '#DEDCF2', 1);
        for (let k: any = 0; k <= 5; k++) g += ln(x, y - k * u, x + 8 * u, y - k * u, '#DEDCF2', 1);
        return (
          g +
          poly_(
            [
              [x, y],
              [x + 8 * u, y],
              [x + v * u, y - 5 * u]
            ],
            CL[2],
            K[2]
          ) +
          ln(20, y - 5 * u, 320, y - 5 * u, K[5], 2, '6 5') +
          ln(x + v * u, y - 5 * u, x + v * u, y, K[4], 2.5, '5 4') +
          tt(x + 4 * u, 154, '8 cm', K[1], 14) +
          tt(x + v * u + 8, y - 50, '5 cm', K[4], 13, 1, 'start')
        );
      },
      b: () => 'Base : 8 cm. Hauteur : 5 cm. Aire mesurée : <3:20 cm²>',
      ok: (v?: any) => v === 0 || v === 8,
      non: "Placer le sommet au-dessus d'une extrémité de la base.",
      oui: "L'aire mesurée est restée la même. Ce triangle rectangle est la moitié du rectangle."
    },
    e: [
      st('Rectangle : [[8]] × [[5]] = § cm²', "Quelle est l'aire du rectangle quadrillé ?", 40, 'Longueur × largeur.'),
      st('Triangle : {[[40]]|[[2]]} = § cm²', "Quelle est l'aire du triangle ?", 20, 'Le triangle est la moitié du rectangle.'),
      st(
        'Autre triangle : {[[10]] × [[6]]|2} = § cm²',
        "Quelle est l'aire d'un triangle de base 10 cm et de hauteur 6 cm ?",
        30,
        '10 × 6 = 60, puis la moitié.'
      )
    ],
    c: "L'aire d'un triangle ne dépend que de sa base et de sa hauteur : c'est la moitié de base × hauteur."
  },
  pythagore: {
    t: 'Ouvrir un angle',
    s: 'Deux baguettes de 3 cm et de 4 cm sont attachées par un bout. Un élastique relie leurs deux autres bouts. On construit un carré sur chaque côté du triangle.',
    q: 'Les deux petits carrés ont-ils ensemble la même aire que le grand ?',
    av: ["Seulement si l'angle est droit", 'Toujours', 'Jamais'],
    m: {
      c: "Ouvrir l'angle jusqu'à ce que le grand carré ait la même aire que les deux petits réunis.",
      s: [['Angle', 60, 110, 5, 60, '°']],
      h: 214,
      d: (v?: any) => {
        const u: any = 17,
          A: any = [150, 130],
          B: any = [A[0] + 4 * u, A[1]],
          t: any = (v * Math.PI) / 180,
          C: any = [A[0] + 3 * u * Math.cos(t), A[1] - 3 * u * Math.sin(t)];
        const sq: any = (P?: any, Q?: any, c?: any, l?: any) => {
          const dx: any = Q[0] - P[0],
            dy: any = Q[1] - P[1];
          return poly_([P, Q, [Q[0] + dy, Q[1] - dx], [P[0] + dy, P[1] - dx]], c, l);
        };
        return (
          sq(B, A, CL[2], K[2]) +
          sq(A, C, CL[1], K[1]) +
          sq(C, B, CL[3], K[3]) +
          poly_([A, B, C], '#fff') +
          sect(A[0], A[1], 14, 0, v, v === 90 ? K[4] : K[5]) +
          tt(A[0] + 2 * u, A[1] + 2 * u + 6, 16, K[2], 18) +
          tt((A[0] + C[0]) / 2 - 1.5 * u * Math.sin(t), (A[1] + C[1]) / 2 - 1.5 * u * Math.cos(t) + 6, 9, K[1], 18)
        );
      },
      b: (v?: any) => `Petits carrés : <1:9> + <2:16>. Grand carré : <3:${nf(rnd(25 - 24 * Math.cos((v * Math.PI) / 180), 1))}>`,
      ok: (v?: any) => v === 90,
      non: "Le grand carré n'a pas une aire de 9 + 16.",
      oui: "L'égalité est vraie quand l'angle est droit."
    },
    e: [
      st('Aires des petits carrés : 3^{2} + 4^{2} = [[9]] + [[16]] = §', "Quelle est l'aire des deux petits carrés réunis ?", 25, 'En cm².'),
      st('Grand côté : § × § = [[25]]', 'Quelle est la longueur du grand côté ?', 5, 'Quel nombre multiplié par lui-même donne 25 ?'),
      st('Autre triangle rectangle : 6^{2} + 8^{2} = 36 + 64 = §', 'Quel est le carré du grand côté de cet autre triangle ?', 100, 'On ajoute les deux carrés.')
    ],
    c: "Dans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés. L'hypoténuse est le côté en face de l'angle droit."
  },
  volumes: {
    t: 'Remplir une boîte',
    s: 'On remplit une boîte avec des cubes de 1 cm de côté. Une couche contient 3 rangées de 5 cubes.',
    q: 'Si la boîte est deux fois plus haute, que devient le nombre de cubes ?',
    av: ['Il est multiplié par 2', 'Il est multiplié par 4', 'Il augmente de 2'],
    m: {
      c: 'Empiler les couches pour utiliser 60 cubes.',
      s: [['Nombre de couches', 1, 6, 1, 1]],
      h: 178,
      d: (v?: any) =>
        PTS(v, (l?: any) => {
          const y: any = 146 - l * 22,
            c: any = K[[1, 2, 4, 3, 1, 2][l]],
            f: any = CL[[1, 2, 4, 3, 1, 2][l]];
          let g: any = '';
          for (let r: any = 2; r >= 0; r--)
            for (let k: any = 0; k < 5; k++) if (r === 0 || k === 4 || l === v - 1) g += cube_(90 + k * 22 + r * 9, y - r * 7, 22, 22, 9, 7, c, f);
          return g;
        }),
      b: (v?: any) => `<1:${PLUR(v, 'couche')}> : hauteur de ${v} cm`,
      ok: (v?: any) => v === 4,
      non: "Compter les cubes d'une couche, puis le nombre de couches.",
      oui: 'Il faut 4 couches de 15 cubes.'
    },
    e: [
      st('Une couche : [[3]] × [[5]] = § cubes', 'Combien de cubes y a-t-il dans une couche ?', 15, '3 rangées de 5 cubes.'),
      st('4 couches : [[15]] × [[4]] = § cubes', 'Combien y a-t-il de cubes dans 4 couches ?', 60, '15 cubes par couche.'),
      st('Hauteur 8 cm : [[15]] × [[8]] = § cm³', 'Quel est le volume si la hauteur est de 8 cm ?', 120, "C'est le double du volume précédent.")
    ],
    c: 'Volume = aire de la base × hauteur. Chaque couche contient le même nombre de cubes.'
  },
  moyenne: {
    t: 'Tout mettre au même niveau',
    s: 'Trois personnes ont 2, 4 et 9 jetons. Elles veulent en avoir toutes le même nombre, sans en ajouter ni en enlever.',
    q: 'Combien de jetons aura chaque personne ?',
    av: ['5 jetons', '4 jetons', '9 jetons'],
    m: {
      c: 'Placer la ligne pour que les jetons au-dessus remplissent exactement les vides au-dessous.',
      s: [['Niveau', 2, 9, 1, 3]],
      h: 166,
      d: (v?: any) =>
        [2, 4, 9]
          .map((n?: any, c?: any) =>
            PTS(9, (k?: any) =>
              k < n ? rc(70 + c * 80, 140 - k * 15, 44, 14, K[k >= v ? 4 : 1], 1, 4) : k < v ? rc(70 + c * 80, 140 - k * 15, 44, 14, '#fff', 1, 4, K[5]) : ''
            )
          )
          .join('') + ln(40, 154 - v * 15, 304, 154 - v * 15, K[3], 3, '7 4'),
      b: (v?: any) => {
        const a: any = [2, 4, 9];
        return `Au-dessus : <4:${a.reduce((s?: any, n?: any) => s + Math.max(0, n - v), 0)}>. Vides : <1:${a.reduce((s?: any, n?: any) => s + Math.max(0, v - n), 0)}>`;
      },
      ok: (v?: any) => v === 5,
      non: 'Il faut autant de jetons au-dessus que de vides au-dessous.',
      oui: 'Au niveau 5, les jetons en trop remplissent tous les vides.'
    },
    e: [
      st('En tout : [[2 + 4 + 9]] = § jetons', 'Combien y a-t-il de jetons en tout ?', 15, 'On réunit tous les jetons.'),
      st('Parts égales : {[[15]]|[[3]]} = §', 'Combien chacun en reçoit-il ?', 5, 'On partage entre 3 personnes.'),
      st(
        'Une quatrième personne arrive avec 5 jetons. La moyenne §',
        'Que devient la moyenne ?',
        ['ne change pas', 'augmente', 'diminue'],
        'Elle a déjà exactement la moyenne.'
      )
    ],
    c: "La moyenne est la valeur obtenue en partageant le total en parts égales. Elle n'est pas toujours une des valeurs de départ."
  },
  mediane: {
    t: 'Un trajet très long',
    s: 'Cinq personnes mettent 10, 15, 20, 25 et 30 minutes pour venir. La dernière déménage beaucoup plus loin.',
    q: 'Le temps de trajet de la personne du milieu change-t-il ?',
    av: ['Non', 'Oui, il augmente', 'Oui, il diminue'],
    m: {
      c: "Allonger le dernier trajet jusqu'à ce que la moyenne dépasse 30 minutes.",
      s: [['Dernier trajet', 30, 120, 5, 30, 'min']],
      h: 128,
      d: (v?: any) =>
        [10, 15, 20, 25, v]
          .map(
            (n?: any, k?: any) =>
              rc(30, 8 + k * 23, n * 2.3, 18, k === 2 ? K[3] : k === 4 ? K[4] : K[1], 1, 4) + tt(36 + n * 2.3, 22 + k * 23, n, K[0], 14, 1, 'start')
          )
          .join(''),
      b: (v?: any) => `Moyenne : <4:${nf((70 + v) / 5)} min>`,
      ok: (v?: any) => v > 80,
      non: 'La moyenne ne dépasse pas encore 30 minutes.',
      oui: "La moyenne dépasse maintenant 4 trajets sur 5. La barre verte, elle, n'a pas bougé."
    },
    e: [
      st(
        '10 ; 15 ; [[20]] ; 25 ; 90 : il y a § valeurs de chaque côté',
        'Combien y a-t-il de valeurs de chaque côté de la barre verte ?',
        2,
        'Deux trajets plus courts, deux plus longs.'
      ),
      st('Valeur du milieu : § min', 'Quelle est la valeur du milieu ?', 20, "C'est la barre verte."),
      st(
        'Écart entre les extrêmes : [[90]] − [[10]] = § min',
        "Quel est l'écart entre le plus long et le plus court des trajets ?",
        80,
        'Dernier trajet : 90 min.'
      )
    ],
    c: "La médiane partage la série rangée en deux groupes de même effectif. Une valeur extrême change la moyenne, mais pas la médiane. L'étendue est l'écart entre les extrêmes."
  },
  probas: {
    t: 'Choisir le bon sac',
    s: 'Pour gagner, il faut tirer une boule orange. Le sac A contient 2 boules orange et 2 bleues. Le sac B contient 5 boules orange et 7 bleues.',
    q: 'Quel sac donne le plus de chances de gagner ?',
    av: ['Le sac A', 'Le sac B', 'Les deux se valent'],
    m: {
      c: 'Changer le nombre de boules bleues du sac B pour que les deux sacs se valent.',
      s: [['Boules bleues du sac B', 0, 10, 1, 7]],
      h: 130,
      d: (v?: any) => {
        const S_: any = (x?: any, w?: any, o?: any, b?: any, n?: any, l?: any) =>
          rc(x, 26, w, 98, CL[5], 1, 16, K[5]) +
          tt(x + w / 2, 18, l, K[0], 15) +
          PTS(o + b, (k?: any) => ci(x + 20 + (k % n) * 26, 46 + Math.floor(k / n) * 26, 10, K[k < o ? 2 : 1]));
        return S_(16, 66, 2, 2, 2, 'Sac A') + S_(130, 196, 5, v, 7, 'Sac B');
      },
      b: (v?: any) => `Sac B : <2:5 orange> sur ${5 + v} boules`,
      ok: (v?: any) => v === 5,
      non: 'Dans le sac A, la moitié des boules sont orange.',
      oui: 'Il faut autant de boules orange que de bleues, comme dans le sac A.'
    },
    e: [
      st(
        'Sac A : P(orange) = {[[2]]|[[4]]} = §',
        "Quelle est la probabilité de gagner avec le sac A ? Donner l'écriture décimale.",
        0.5,
        'La moitié des boules sont orange.'
      ),
      st('Sac B de départ : P(orange) = {5|§}', 'Combien y avait-il de boules en tout dans le sac B ?', 12, '5 orange et 7 bleues.'),
      st('{5|12} ≈ 0,42 : le meilleur sac est §', 'Quel sac donne le plus de chances de gagner ?', ['le sac A', 'le sac B'], 'Comparer 0,5 et 0,42.')
    ],
    c: 'La probabilité est le quotient du nombre de cas favorables par le nombre total de cas. Il ne suffit pas de compter les cas favorables.'
  },
  fonctions: {
    t: 'La machine secrète',
    s: 'Une machine transforme chaque nombre avec une règle secrète. Avec 1, elle donne 5. Avec 2, elle donne 7.',
    q: 'Que donnera-t-elle avec 3 ?',
    av: ['9', '8', '11'],
    m: {
      c: 'Trouver le nombre à entrer pour que la machine donne 13.',
      s: [['Nombre entré', 0, 6, 1, 1]],
      h: 84,
      d: (v?: any) =>
        ci(44, 42, 24, K[1]) +
        tt(44, 49, v, '#fff', 20) +
        fle(72, 42, 108, 42, 1, INK) +
        rc(112, 14, 116, 56, K[0], 1, 12) +
        tt(170, 48, 'machine', '#fff', 17) +
        fle(232, 42, 268, 42, 1, INK) +
        ci(296, 42, 24, K[3]) +
        tt(296, 49, 2 * v + 3, '#fff', 20),
      b: (v?: any) => `<1:${v}> donne <3:${2 * v + 3}>`,
      ok: (v?: any) => v === 5,
      non: 'La machine ne donne pas 13.',
      oui: 'Avec 5, la machine donne 13. Observer de combien le résultat augmente à chaque fois.'
    },
    e: [
      st('Quand on ajoute [[1]] au nombre entré, le résultat augmente de §', 'De combien le résultat augmente-t-il ?', 2, 'De 5 à 7, puis de 7 à 9.'),
      st('Avec _x, la machine donne §', 'Quelle est la règle secrète ?', ['2_x + 3', '_x + 4', '3_x + 2'], 'Tester chaque règle avec 1, puis avec 2.'),
      st('2 × [[10]] + 3 = §', 'Que donne la machine avec 10 ?', 23, 'On remplace _x par 10.'),
      st('2 × [[§]] + 3 = 17', 'Quel nombre faut-il entrer pour obtenir 17 ?', 7, '17 − 3 = 14, puis la moitié.')
    ],
    c: 'Cette machine est une fonction : à chaque nombre, elle associe un seul résultat, son image. Le nombre entré est un antécédent de ce résultat.'
  }
});
