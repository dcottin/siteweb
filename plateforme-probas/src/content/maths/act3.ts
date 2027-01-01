/* Contenu migré depuis Maths en série (src/act3.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { rnd, nf } from './content';
import { ci, trace, rc, K, tt, CL, rep_, seg, arc, sect, fle, dro } from './film';
import { ACT, st } from './act1';
import { ln, VIO, INK } from './figures';
import { PTS } from './film1';
import { PLUR } from './texte';
import { NO } from './pas1';
/* ===== Activités d'introduction : lycée ===== */
(() => {
  const un: any = '_u<sub>_n</sub>',
    eur: any = (v?: any) => {
      const x: any = rnd(v, 2);
      return (Number.isInteger(x) ? nf(x) : nf(Math.floor(x)) + ',' + x.toFixed(2).split('.')[1]) + ' €';
    },
    pt: any = (r?: any, l?: any, c?: any, z: any = 6) => l.map(([a, b]: any) => ci(r.X(a), r.Y(b), z, c)).join('');
  const cour: any = (r?: any, f?: any, a?: any, b?: any, c?: any, n: any = 60) =>
    trace(
      Array.from({ length: n + 1 }, (_?: any, k?: any) => {
        const x: any = a + ((b - a) * k) / n;
        return [r.X(x), r.Y(f(x))];
      }),
      1,
      c
    );
  Object.assign(ACT, {
    coef_mult: {
      t: 'Changer toutes les étiquettes',
      s: "Un magasin augmente tous ses prix de 15 %. Il y a des centaines d'articles. On cherche un seul nombre par lequel multiplier chaque ancien prix.",
      q: 'Par quel nombre faut-il multiplier les prix ?',
      av: ['1,15', '0,15', '15'],
      m: {
        c: "Régler le nombre pour que l'article à 100 € passe à 115 €.",
        s: [['Multiplier par', 0.05, 1.5, 0.05, 0.15]],
        h: 136,
        d: (v?: any) =>
          [40, 60, 100]
            .map(
              (n?: any, k?: any) =>
                rc(20, 8 + k * 44, n * 1.7, 15, K[1], 1, 3) +
                rc(20, 24 + k * 44, n * v * 1.7, 15, K[v < 1 ? 4 : 3], 1, 3) +
                tt(28 + n * 1.7, 20 + k * 44, n + ' €', K[1], 13, 1, 'start') +
                tt(28 + n * v * 1.7, 37 + k * 44, eur(n * v), K[v < 1 ? 4 : 3], 13, 1, 'start')
            )
            .join(''),
        b: (v?: any) => `Coefficient : <3:${nf(rnd(v, 2))}>`,
        ok: (v?: any) => Math.abs(v - 1.15) < 0.001,
        non: "L'article à 100 € doit coûter 115 € après la hausse.",
        oui: 'Les trois prix ont augmenté de 15 % avec le même nombre.'
      },
      e: [
        st('Article à 100 € : hausse de 15 % de 100 € = § €', 'De combien le prix augmente-t-il ?', 15, '{15|100} × 100'),
        st(
          '100 % + [[15 %]] = § %',
          "Quel pourcentage de l'ancien prix le nouveau prix représente-t-il ?",
          115,
          'On garde tout le prix, puis on ajoute la hausse.'
        ),
        st('Pour une baisse de 15 % : 1 − [[0,15]] = §', 'Par quel nombre faudrait-il multiplier pour une baisse de 15 % ?', 0.85, 'On garde 85 % du prix.')
      ],
      c: 'Le coefficient multiplicateur regroupe deux calculs en un seul : 1 + taux pour une hausse, 1 − taux pour une baisse.'
    },
    tva: {
      t: 'Retrouver le prix hors taxes',
      s: 'Une facture affiche 120 € TTC, avec une TVA de 20 %. Pour retrouver le prix hors taxes, une personne enlève 20 % de 120 € et trouve 96 €.',
      q: 'Le prix hors taxes est-il de 96 € ?',
      av: ['Non, il est plus élevé', 'Oui', 'Non, il est plus bas'],
      m: {
        c: 'Régler le prix HT pour obtenir 120 € TTC.',
        s: [['Prix HT', 80, 120, 1, 96, '€']],
        h: 104,
        d: (v?: any) =>
          rc(20, 28, v * 1.9, 36, K[1], 1, 4) +
          rc(20 + v * 1.9, 28, v * 0.38, 36, K[2], 1, 4) +
          tt(20 + v * 0.95, 52, 'HT', '#fff', 16) +
          tt(20 + v * 2.09, 51, 'TVA', '#fff', 11) +
          ln(248, 12, 248, 80, K[4], 3, '5 4') +
          tt(248, 97, '120 € TTC', K[4], 13),
        b: (v?: any) => `<1:${v} €> + <2:TVA ${eur(0.2 * v)}> = <3:${eur(1.2 * v)}>`,
        ok: (v?: any) => v === 100,
        non: "Le total n'est pas de 120 €.",
        oui: 'Avec 100 € HT, on obtient bien 120 € TTC. Avec 96 €, on ne retrouve pas la facture.'
      },
      e: [
        st('20 % de [[100]] € = § €', 'Quel est le montant de la TVA ?', 20, 'La TVA se calcule sur le prix HT.'),
        st('[[100]] × § = 120', 'Par quel nombre passe-t-on du prix HT au prix TTC ?', 1.2, '1 + 0,20'),
        st('Autre facture : {[[180]]|[[1,2]]} = § €', "Quel est le prix HT d'un article à 180 € TTC ?", 150, 'Pour revenir en arrière, on divise par 1,2.')
      ],
      c: 'La TVA se calcule sur le prix HT. Pour passer du HT au TTC, on multiplie par le coefficient ; pour revenir au HT, on divise par ce coefficient.'
    },
    evolution: {
      t: 'Quelle hausse est la plus forte ?',
      s: 'Un café passe de 2 € à 2,50 €. Un repas passe de 20 € à 21 €. Un client se plaint du repas, car il a augmenté de 1 €.',
      q: 'Quel produit a le plus augmenté en pourcentage ?',
      av: ['Le café', 'Le repas', 'Ils ont augmenté autant'],
      m: {
        c: 'Trouver le pourcentage de hausse du café.',
        s: [['Hausse du café', 0, 50, 5, 5, '%']],
        h: 100,
        d: (v?: any) =>
          rc(20, 18, 200, 28, K[1], 1, 4) +
          tt(120, 38, '2 €', '#fff', 15) +
          rc(20, 54, 200, 28, CL[1], 1, 4, K[1]) +
          rc(220, 54, 2 * v, 28, K[2], 1, 4) +
          ln(270, 8, 270, 90, K[4], 3, '5 4') +
          tt(276, 38, '2,50 €', K[4], 13, 1, 'start'),
        b: (v?: any) => `Prix du café après <2:+${v} %> : <3:${eur(2 + 0.02 * v)}>`,
        ok: (v?: any) => v === 25,
        non: 'Le café doit coûter 2,50 €.',
        oui: 'Le café a augmenté de 25 %.'
      },
      e: [
        st('Café : écart [[0,50]], départ [[2]] : {0,50|2} = §', "Diviser l'écart par le prix de départ.", 0.25, '0,50 rentre 4 fois dans 2.'),
        st('Repas : {[[1]]|[[20]]} = §', 'Faire le même calcul pour le repas.', 0.05, '1 rentre 20 fois dans 20.'),
        st('Le repas a augmenté de § %', "Quel est le taux d'évolution du repas ?", 5, '0,05 = {5|100}')
      ],
      c: "Un écart en euros ne suffit pas pour comparer. Le taux d'évolution compare l'écart à la valeur de départ : {arrivée − départ|départ}."
    },
    affine_coef: {
      t: 'Le tarif du livreur',
      s: "Un livreur facture un prix fixe, puis un prix par kilomètre. Il n'indique pas son tarif, mais on connaît trois factures : 3 € pour 1 km, 5 € pour 2 km et 7 € pour 3 km.",
      q: 'Combien ajoute-t-il pour chaque kilomètre ?',
      av: ['2 €', '3 €', '1 €'],
      m: {
        c: 'Régler les deux nombres pour que la droite passe par les trois factures.',
        s: [
          ['Prix par km', 0, 4, 1, 1],
          ['Prix fixe', 0, 5, 1, 3]
        ],
        h: 200,
        d: (v?: any, w?: any) => {
          const r: any = rep_({ x0: 0, x1: 4, y0: 0, y1: 9, ux: 52, uy: 17.5, l: 60, h: 20, xn: 'km', yn: '€' }),
            e: any = v ? Math.min(4, (9 - w) / v) : 4;
          return (
            r.g +
            seg(r.X(0), r.Y(w), r.X(e), r.Y(w + v * e), 1, VIO, 4) +
            pt(
              r,
              [
                [1, 3],
                [2, 5],
                [3, 7]
              ],
              K[4],
              7
            ) +
            ci(r.X(0), r.Y(w), 7, K[2])
          );
        },
        b: (v?: any, w?: any) => `_f(_x) = <1:${v === 1 ? '' : v}_x> + <2:${w}>`,
        ok: (v?: any, w?: any) => v === 2 && w === 1,
        non: 'La droite ne passe pas par les trois points roses.',
        oui: 'La droite passe par les trois factures.'
      },
      e: [
        st('Pour 1 km de plus, le prix augmente de § €', 'De combien le prix augmente-t-il à chaque kilomètre ?', 2, 'De 3 à 5, puis de 5 à 7.'),
        st('Pour 0 km, on paie § €', 'Quel est le prix fixe ?', 1, "C'est la hauteur du point orange."),
        st('Pour 10 km : [[2]] × 10 + [[1]] = §', 'Combien paie-t-on pour 10 km ?', 21, 'Prix par km × distance + prix fixe.')
      ],
      c: "Pour _f(_x) = _a_x + _b, le nombre _a est le coefficient directeur : il indique de combien on monte quand _x augmente de 1. Le nombre _b est l'ordonnée à l'origine."
    },
    fct_sens: {
      t: 'Remplir ou vider une cuve',
      s: "Une cuve contient 30 litres d'eau. Une pompe change la quantité d'eau de façon régulière : _q(_t) = _a × _t + 30, où _t est le temps en minutes.",
      q: 'Comment choisir _a pour vider la cuve ?',
      av: ['_a négatif', '_a positif', '_a égal à 0'],
      m: {
        c: 'Choisir le débit _a pour que la cuve soit vide après 6 minutes.',
        s: [['Débit', -6, 5, 1, 3, 'L/min']],
        h: 182,
        d: (v?: any) => {
          const r: any = rep_({ x0: 0, x1: 6, y0: 0, y1: 60, sy: 10, ux: 34, uy: 23, l: 50, h: 20, xn: '_t', yn: '_q' }),
            e: any = v < -5 ? 30 / -v : 6,
            c: any = v < 0 ? K[4] : v ? K[3] : K[5],
            z: any = Math.max(0, 30 + 6 * v);
          return (
            r.g +
            seg(r.X(0), r.Y(30), r.X(e), r.Y(30 + v * e), 1, c, 4.5) +
            ci(r.X(0), r.Y(30), 6, K[2]) +
            rc(280, 40, 44, 116, '#fff', 1, 4, INK) +
            rc(282, 154 - z * 1.86, 40, z * 1.86, K[1], 1, 2)
          );
        },
        b: (v?: any) => `Après 6 minutes : <1:${Math.max(0, 30 + 6 * v)} L>`,
        ok: (v?: any) => v === -5,
        non: 'La cuve doit être vide exactement à 6 minutes.',
        oui: 'La droite descend et rejoint 0 à 6 minutes.'
      },
      e: [
        st('Chaque minute, la cuve perd § L', "Quelle quantité d'eau part chaque minute ?", 5, '30 L en 6 minutes.'),
        st(
          'Quand _a est [[négatif]], la fonction est §',
          'Quel est le sens de variation ?',
          ['décroissante', 'croissante', 'constante'],
          "La quantité d'eau diminue."
        ),
        st(
          '_f(_x) = 7 − 2_x est §',
          "Attention à l'ordre des termes. Quel est son sens de variation ?",
          ['décroissante', 'croissante'],
          'Le nombre placé devant _x est −2.'
        )
      ],
      c: 'Le signe du coefficient directeur donne le sens de variation : positif, la fonction est croissante ; négatif, elle est décroissante ; nul, elle est constante.'
    },
    moy_pond: {
      t: "La note d'un restaurant",
      s: 'Un restaurant a reçu 8 avis à 5 étoiles et 2 avis à 1 étoile. Une personne calcule la moyenne de 5 et de 1, et trouve 3 étoiles.',
      q: 'La note moyenne du restaurant est-elle vraiment de 3 ?',
      av: ['Non, elle est plus élevée', 'Oui', 'Non, elle est plus basse'],
      m: {
        c: "Trouver combien d'avis à 1 étoile il faudrait pour obtenir une moyenne de 3.",
        s: [['Avis à 1 étoile', 0, 12, 1, 2]],
        h: 124,
        d: (v?: any) => {
          const m: any = (40 + v) / (8 + v);
          return (
            PTS(8, (k?: any) => rc(20 + k * 24, 10, 22, 22, K[3], 1, 4) + tt(31 + k * 24, 27, 5, '#fff', 14)) +
            PTS(v, (k?: any) => rc(20 + k * 24, 36, 22, 22, K[4], 1, 4) + tt(31 + k * 24, 53, 1, '#fff', 14)) +
            ln(40, 92, 300, 92, INK, 3) +
            [1, 2, 3, 4, 5].map((k?: any) => ln(40 + (k - 1) * 65, 86, 40 + (k - 1) * 65, 98, INK) + tt(40 + (k - 1) * 65, 116, k, K[0], 13)).join('') +
            ci(40 + (m - 1) * 65, 92, 9, K[2])
          );
        },
        b: (v?: any) => `Moyenne : <2:${nf(rnd((40 + v) / (8 + v), 1))} étoiles>`,
        ok: (v?: any) => v === 8,
        non: "La moyenne n'est pas de 3 étoiles.",
        oui: "Il faut autant d'avis à 1 étoile que d'avis à 5 étoiles."
      },
      e: [
        st('Avis à 5 étoiles : [[8]] × [[5]] = § étoiles', "Combien d'étoiles représentent ces 8 avis ?", 40, '5 étoiles, 8 fois.'),
        st('Avis à 1 étoile : [[2]] × [[1]] = § étoiles', "Combien d'étoiles représentent les 2 autres avis ?", 2, '1 étoile, 2 fois.'),
        st('Moyenne : {[[40 + 2]]|10} = §', 'Quelle est la vraie note moyenne ?', 4.2, 'Il y a 10 avis en tout.')
      ],
      c: "Dans une moyenne pondérée, chaque valeur compte autant de fois qu'elle apparaît. On multiplie chaque valeur par son effectif, puis on divise par l'effectif total."
    },
    frequence: {
      t: 'Quelle machine faut-il régler ?',
      s: 'La machine A a produit 6 pièces défectueuses sur 50. La machine B a produit 8 pièces défectueuses sur 100.',
      q: 'Quelle machine produit la plus grande part de défauts ?',
      av: ['La machine A', 'La machine B', 'Les deux autant'],
      m: {
        c: 'La machine A garde la même proportion. Régler son nombre de défauts sur 100 pièces.',
        s: [['Défauts sur 100', 0, 20, 1, 6]],
        h: 158,
        d: (v?: any) =>
          tt(50, 14, 'A : 50', K[1], 13) +
          tt(162, 14, 'A : 100', K[1], 13) +
          tt(278, 14, 'B : 100', K[2], 13) +
          PTS(50, (k?: any) => ci(20 + (k % 5) * 13, 28 + Math.floor(k / 5) * 13, 5, k < 6 ? K[4] : CL[1])) +
          PTS(100, (k?: any) => ci(104 + (k % 10) * 13, 28 + Math.floor(k / 10) * 13, 5, k < v ? K[4] : CL[1])) +
          PTS(100, (k?: any) => ci(244 + (k % 10) * 9.5, 28 + Math.floor(k / 10) * 13, 4, k < 8 ? K[4] : CL[2])),
        b: (v?: any) => `Machine A : <4:${v} défauts> sur 100 pièces`,
        ok: (v?: any) => v === 12,
        non: "100 pièces, c'est deux fois 50 pièces.",
        oui: 'Sur 100 pièces, A aurait 12 défauts et B en a 8.'
      },
      e: [
        st('Machine A : {[[6]]|[[50]]} = §', 'Quelle est la fréquence des défauts de la machine A ?', 0.12, '{6|50} = {12|100}'),
        st('Machine B : {[[8]]|[[100]]} = §', 'Quelle est la fréquence des défauts de la machine B ?', 0.08, '8 centièmes.'),
        st('0,12 = § %', 'Écrire la fréquence de la machine A en pourcentage.', 12, '{12|100}')
      ],
      c: 'Deux effectifs ne se comparent pas directement quand les totaux sont différents. La fréquence, effectif divisé par effectif total, permet de comparer.'
    },
    suite_suiv: {
      t: 'Empiler des chaises',
      s: "Une chaise a une hauteur de 80 cm. Quand on empile des chaises, elles s'emboîtent : chaque chaise ajoutée dépasse de 5 cm.",
      q: "Quelle est la hauteur d'une pile de 2 chaises ?",
      av: ['85 cm', '160 cm', '80 cm'],
      m: {
        c: "Trouver le nombre de chaises d'une pile qui atteint exactement une étagère placée à 105 cm.",
        s: [['Nombre de chaises', 1, 9, 1, 1]],
        h: 176,
        d: (v?: any) => {
          const y: any = 160,
            k_: any = 1.25;
          return (
            ln(40, y, 300, y, INK, 4) +
            PTS(v, (k?: any) => {
              const d: any = k * 5 * k_ * 1,
                X: any = 120,
                c: any = K[k % 2 ? 2 : 1];
              return (
                ln(X, y - d, X, y - 80 * k_ - d, c, 5) +
                ln(X, y - 40 * k_ - d, X + 48, y - 40 * k_ - d, c, 5) +
                ln(X + 48, y - 40 * k_ - d, X + 48, y - d, c, 5)
              );
            }) +
            ln(40, y - 105 * k_, 300, y - 105 * k_, K[4], 3, '7 5') +
            tt(296, y - 105 * k_ - 7, '105 cm', K[4], 13, 1, 'end') +
            ln(220, y, 220, y - (75 + 5 * v) * k_, K[3], 4) +
            tt(230, y - 45, 75 + 5 * v + ' cm', K[3], 16, 1, 'start')
          );
        },
        b: (v?: any) => `<1:${PLUR(v, 'chaise')}> : <3:${75 + 5 * v} cm>`,
        ok: (v?: any) => v === 6,
        non: "La pile n'atteint pas exactement 105 cm.",
        oui: 'Une pile de 6 chaises mesure 105 cm.'
      },
      e: [
        st('Hauteurs : 80 ; 85 ; 90 ; … On ajoute toujours §', 'Quel nombre ajoute-t-on à chaque étape ?', 5, 'Une chaise de plus dépasse de 5 cm.'),
        st('Après 105 cm : [[105]] + [[5]] = § cm', "Quelle est la hauteur d'une pile de 7 chaises ?", 110, 'On ajoute une chaise.'),
        st('12 ; 19 ; 26 ; §', 'Trouver le terme suivant de cette autre suite.', 33, "Chercher ce que l'on ajoute à chaque fois.")
      ],
      c: "Quand on ajoute toujours le même nombre pour passer d'un terme au suivant, la suite est arithmétique. Ce nombre est la raison."
    },
    suite_terme: {
      t: "Percer les trous d'un portail",
      s: 'Sur une traverse, le 1^{er} trou est à 80 mm du bord. Les trous sont ensuite espacés de 110 mm. On veut percer directement le 10^{e} trou, sans mesurer les autres.',
      q: "Combien d'espaces y a-t-il entre le 1^{er} et le 10^{e} trou ?",
      av: ['9', '10', '11'],
      m: {
        c: 'Trouver le numéro du trou qui se trouve à 6 espaces du 1^{er}.',
        s: [['Numéro du trou', 1, 10, 1, 2]],
        h: 104,
        d: (v?: any) => {
          const X: any = (k?: any) => 24 + k * 32;
          return (
            rc(8, 52, 324, 26, CL[5], 1, 3, INK) +
            PTS(
              10,
              (k?: any) =>
                ci(X(k), 65, 7, k === v - 1 ? K[3] : k < v ? K[1] : '#fff') +
                `<circle cx="${X(k)}" cy="65" r="7" fill="none" stroke="${INK}" stroke-width="1.5"/>` +
                tt(X(k), 97, k + 1, k === v - 1 ? K[3] : K[5], 13)
            ) +
            PTS(v - 1, (k?: any) => arc(X(k), X(k + 1), 50, 18, 1, K[2]))
          );
        },
        b: (v?: any) => `Trou numéro <3:${v}>. Compter les sauts orange.`,
        ok: (v?: any) => v === 7,
        non: 'On ne compte pas 6 sauts.',
        oui: "Pour 6 espaces, il faut aller jusqu'au 7e trou."
      },
      e: [
        st('10^{e} trou : § espaces', "Combien d'espaces y a-t-il jusqu'au 10^{e} trou ?", 9, 'Toujours un de moins que le numéro.'),
        st('80 + [[9]] × [[110]] = § mm', 'À quelle distance du bord percer le 10^{e} trou ?', 1070, '9 × 110 = 990'),
        st(
          'Trou numéro _n : 80 + § × 110',
          "Combien d'espaces y a-t-il jusqu'au trou numéro _n ?",
          ['(_n − 1)', '_n', '(_n + 1)'],
          'Pour 7, il y en a 6. Pour 10, il y en a 9.'
        )
      ],
      c: `Pour aller du 1^{er} terme au _n^{e}, on ajoute (_n − 1) fois la raison : ${un} = _u<sub>1</sub> + (_n − 1) × _r.`
    },
    suite_raison: {
      t: 'Répartir des étagères',
      s: 'On fixe 5 étagères à intervalles réguliers. La 1^{re} est à 20 cm du sol, la 5^{e} à 140 cm.',
      q: 'Quel écart faut-il entre deux étagères ?',
      av: ['30 cm', '24 cm', '28 cm'],
      m: {
        c: "Régler l'écart pour que la 5^{e} étagère soit à 140 cm.",
        s: [['Écart', 10, 35, 1, 24, 'cm']],
        h: 186,
        d: (v?: any) => {
          const y: any = (h?: any) => 174 - h;
          return (
            ln(60, y(0), 280, y(0), INK, 4) +
            ln(90, y(0), 90, y(165), K[5], 4) +
            ln(230, y(0), 230, y(165), K[5], 4) +
            PTS(5, (k?: any) => ln(90, y(20 + k * v), 230, y(20 + k * v), K[k ? (k === 4 ? 3 : 1) : 2], 6)) +
            ln(60, y(140), 290, y(140), K[4], 2.5, '6 5') +
            tt(296, y(140) + 5, '140', K[4], 14, 1, 'start') +
            PTS(4, (k?: any) => tt(250, y(20 + (k + 0.5) * v) + 5, k + 1, K[1], 12))
          );
        },
        b: (v?: any) => `5^{e} étagère : <3:${20 + 4 * v} cm>`,
        ok: (v?: any) => v === 30,
        non: "La 5e étagère n'est pas à 140 cm.",
        oui: "L'écart est de 30 cm. Compter les intervalles numérotés."
      },
      e: [
        st('Écart total : [[140]] − [[20]] = § cm', 'Quelle distance sépare la 1^{re} et la 5^{e} étagère ?', 120, 'On enlève les 20 cm du bas.'),
        st('5 étagères : § intervalles', "Combien y a-t-il d'intervalles ?", 4, "Un de moins que le nombre d'étagères."),
        st('{[[120]]|[[4]]} = § cm', "Quel est l'écart entre deux étagères ?", 30, 'On partage la distance entre les intervalles.')
      ],
      c: "Pour retrouver la raison, on divise l'écart total par le nombre d'intervalles, et non par le nombre de termes."
    },
    suite_somme: {
      t: 'Compter une pile de tubes',
      s: "Une pile de tubes compte 1 tube en haut, 2 dessous, puis 3, et ainsi de suite jusqu'à 10 tubes en bas. On prend une seconde pile identique, retournée.",
      q: 'Comment compter les tubes sans ajouter les 10 rangées ?',
      av: ['Former un rectangle avec les deux piles', 'Multiplier 10 par 10', 'Multiplier 10 par 2'],
      m: {
        c: 'Approcher la pile retournée pour former un rectangle complet.',
        s: [['Écart entre les piles', 0, 8, 1, 8]],
        h: 158,
        d: (v?: any) => {
          let g: any = '';
          for (let l: any = 0; l < 10; l++) {
            for (let k: any = 0; k <= l; k++) g += ci(48 + k * 15, 12 + l * 15, 6.6, K[1]);
            for (let k: any = 0; k < 10 - l; k++) g += ci(48 + (l + 1 + k) * 15 + v * 12, 12 + l * 15, 6.6, K[2]);
          }
          return g;
        },
        b: (v?: any) => (v ? 'Les deux piles sont séparées.' : 'Les deux piles forment un rectangle.'),
        ok: (v?: any) => v === 0,
        non: 'Il reste un vide entre les deux piles.',
        oui: 'Toutes les rangées contiennent maintenant le même nombre de tubes.'
      },
      e: [
        st('Une rangée du rectangle : [[1]] + [[10]] = § tubes', 'Combien y a-t-il de tubes dans chaque rangée ?', 11, 'En haut : 1 tube bleu et 10 orange.'),
        st('Rectangle : [[10]] × [[11]] = § tubes', 'Combien y a-t-il de tubes dans les deux piles ?', 110, '10 rangées de 11 tubes.'),
        st('Une seule pile : {[[110]]|2} = § tubes', 'Combien y a-t-il de tubes dans une pile ?', 55, 'Les deux piles sont identiques.'),
        st('1 + 2 + … + 20 = {20 × [[21]]|2} = §', "Utiliser la même méthode jusqu'à 20.", 210, '20 × 21 = 420')
      ],
      c: "Somme de termes d'une suite arithmétique = nombre de termes × {premier + dernier|2}."
    },
    poly_image: {
      t: "S'arrêter à temps",
      s: "Pour une voiture qui roule à la vitesse _x, en dizaines de km/h, la distance d'arrêt en mètres est environ _f(_x) = _x^{2} + 3_x. La partie _x^{2} correspond au freinage.",
      q: 'Si la vitesse double, par combien la distance de freinage est-elle multipliée ?',
      av: ['Par 4', 'Par 2', 'Par 3'],
      m: {
        c: "Un obstacle se trouve à 40 m. Trouver la vitesse qui permet de s'arrêter juste devant.",
        s: [['Vitesse x', 1, 10, 1, 3]],
        h: 116,
        d: (v?: any) => {
          const k: any = 2.2,
            a: any = 3 * v * k,
            b: any = v * v * k;
          return (
            ln(8, 84, 334, 84, K[5], 4) +
            rc(12, 58, 30, 14, K[4], 1, 4) +
            ci(19, 74, 5, INK) +
            ci(35, 74, 5, INK) +
            rc(44, 78, Math.min(a, 288), 12, K[2], 1, 2) +
            rc(44 + a, 78, Math.max(0, Math.min(b, 288 - a)), 12, K[1], 1, 2) +
            rc(44 + 40 * k, 44, 8, 40, K[0], 1, 1) +
            tt(48 + 40 * k, 36, 'obstacle à 40 m', K[0], 13) +
            tt(44, 110, 'réaction', K[2], 13, 1, 'start') +
            tt(120, 110, 'freinage', K[1], 13, 1, 'start')
          );
        },
        b: (v?: any) => `${v * 10} km/h : <2:${3 * v} m> + <1:${v * v} m> = <3:${v * v + 3 * v} m>`,
        ok: (v?: any) => v === 5,
        non: "La voiture ne s'arrête pas juste devant l'obstacle.",
        oui: "À 50 km/h, la voiture s'arrête en 40 m."
      },
      e: [
        st('Freinage à 50 km/h : [[5]] × [[5]] = § m', 'Quelle est la distance de freinage pour _x = 5 ?', 25, "C'est _x^{2}."),
        st('Freinage à 100 km/h : [[10]] × [[10]] = § m', 'Quelle est la distance de freinage pour _x = 10 ?', 100, 'Comparer avec le résultat précédent.'),
        st(
          '_f(10) = 10^{2} + 3 × [[10]] = §',
          "Quelle est la distance d'arrêt à 100 km/h ?",
          130,
          'On remplace _x partout, puis on calcule le carré en premier.'
        )
      ],
      c: 'Pour calculer une image, on remplace _x partout où il apparaît, puis on respecte les priorités : carré, multiplications, additions.'
    },
    derivee2: {
      t: 'La pente change tout le temps',
      s: "Le profil d'une piste de skate suit la courbe de _f(_x) = _x^{2}. La pente n'est pas la même partout. On pose une règle qui touche la courbe en un point : c'est la tangente.",
      q: 'Où la pente est-elle égale à 0 ?',
      av: ['En bas de la courbe', 'En haut à droite', 'Nulle part'],
      m: {
        c: 'Placer le point où la pente est égale à 4.',
        s: [['Valeur de x', -3, 3, 0.5, -1]],
        h: 206,
        d: (v?: any) => {
          const r: any = rep_({ x0: -3, x1: 3, y0: 0, y1: 9, ux: 36, uy: 18.5, l: 56, h: 20 }),
            m: any = 2 * v,
            w: any = (34 / Math.hypot(36, m * 18.5)) * 1.2;
          return (
            r.g +
            cour(r, (x?: any) => x * x, -3, 3, VIO) +
            ln(r.X(v) - 36 * w, r.Y(v * v) + m * 18.5 * w, r.X(v) + 36 * w, r.Y(v * v) - m * 18.5 * w, m < 0 ? K[4] : K[3], 5) +
            ci(r.X(v), r.Y(v * v), 6, K[2])
          );
        },
        b: (v?: any) => `_x = <2:${nf(v)}>. Pente : <3:${nf(2 * v || 0)}>`,
        ok: (v?: any) => v === 2,
        non: "La pente n'est pas égale à 4.",
        oui: 'La pente vaut 4 quand _x = 2.'
      },
      e: [
        st('_x = 1 : pente 2. _x = 2 : pente 4. _x = 3 : pente §', 'Quelle est la pente pour _x = 3 ?', 6, 'Utiliser le curseur ou observer la régularité.'),
        st('Pour un nombre _x quelconque : pente = §', 'Comment écrire la pente ?', ['2_x', '_x + 2', '_x^{2}'], 'La pente est toujours le double de _x.'),
        st('Quand _x est négatif, la pente est §', 'Quel est le signe de la pente à gauche ?', ['négative', 'positive'], 'La courbe descend.')
      ],
      c: 'La fonction qui donne la pente en chaque point est la fonction dérivée. Pour _f(_x) = _x^{2}, on a _f′(_x) = 2_x.'
    },
    extremum: {
      t: 'Plier une gouttière',
      s: "On fabrique une gouttière avec une bande de tôle de 20 cm de large. On relève les deux bords de _x cm. L'aire de la section, en cm², est _f(_x) = −2_x^{2} + 20_x.",
      q: "Où faut-il plier pour faire passer le plus d'eau possible ?",
      av: ['À 5 cm', 'À 2 cm', 'À 9 cm'],
      m: {
        c: 'Trouver le pliage qui donne la plus grande aire.',
        s: [['Bords relevés', 1, 9, 0.5, 1, 'cm']],
        h: 204,
        d: (v?: any) => {
          const u: any = 8,
            l: any = (20 - 2 * v) * u,
            x: any = 170 - l / 2;
          const r: any = rep_({ x0: 0, x1: 10, y0: 0, y1: 50, sy: 10, ux: 22, uy: 16, l: 60, h: 104, xn: '_x', yn: '' });
          return (
            rc(x, 82 - v * u, l, v * u, CL[1], 1, 0, CL[1]) +
            `<path d="M${x} ${82 - v * u} V82 H${x + l} V${82 - v * u}" fill="none" stroke="${INK}" stroke-width="5"/>` +
            r.g +
            cour(r, (t?: any) => -2 * t * t + 20 * t, 0, v, K[1], 40) +
            ci(r.X(v), r.Y(-2 * v * v + 20 * v), 6, K[2])
          );
        },
        b: (v?: any) => `Bords : ${nf(v)} cm. Aire : <3:${nf(-2 * v * v + 20 * v)} cm²>`,
        ok: (v?: any) => v === 5,
        non: 'On peut encore trouver une aire plus grande.',
        oui: 'La plus grande aire est de 50 cm², avec des bords de 5 cm.'
      },
      e: [
        st(
          "Avant 5, l'aire [[augmente]] : la dérivée est §",
          'Quel est le signe de la dérivée avant le sommet ?',
          ['positive', 'négative'],
          'Quand la fonction monte, la pente est positive.'
        ),
        st(
          "Après 5, l'aire [[diminue]] : la dérivée est §",
          'Quel est le signe de la dérivée après le sommet ?',
          ['négative', 'positive'],
          'La courbe descend.'
        ),
        st('_f′(_x) = −4_x + 20 = 0 pour _x = §', 'Pour quelle valeur la dérivée est-elle nulle ?', 5, '4_x = 20')
      ],
      c: "À un maximum, la dérivée s'annule en passant du positif au négatif. Le calcul de la dérivée permet de le trouver sans essais."
    },
    evol_succ: {
      t: 'Moins 50 %, puis encore moins 20 %',
      s: "Un manteau coûte 100 €. Il est soldé à −50 %, puis une seconde remise de −20 % s'applique sur le prix soldé.",
      q: 'Quelle remise unique donne le même prix ?',
      av: ['−60 %', '−70 %', '−30 %'],
      m: {
        c: 'Trouver la remise unique qui donne le même prix final.',
        s: [['Remise unique', 0, 100, 5, 70, '%']],
        h: 126,
        d: (v?: any) =>
          [
            [100, 1],
            [50, 1],
            [40, 3]
          ]
            .map(([n, c]: any, k?: any) => rc(20, 8 + k * 26, n * 2.8, 20, K[c], 1, 3) + tt(20 + n * 1.4, 23 + k * 26, n + ' €', '#fff', 13))
            .join('') +
          rc(160, 34, 140, 20, K[4], 0.35, 3) +
          rc(132, 60, 28, 20, K[4], 0.35, 3) +
          tt(230, 49, '− 50 %', K[4], 13) +
          tt(166, 75, '− 20 %', K[4], 13, 1, 'start') +
          rc(20, 96, (100 - v) * 2.8, 22, K[2], 1, 3) +
          ln(132, 56, 132, 124, INK, 2, '4 4'),
        b: (v?: any) => `Remise unique de ${v} % : <2:${100 - v} €>`,
        ok: (v?: any) => v === 60,
        non: "La barre orange n'a pas la même longueur que la barre verte.",
        oui: 'Les deux remises valent une remise unique de 60 %, et non de 70 %.'
      },
      e: [
        st('Après −50 % : 100 × [[0,5]] = § €', 'Quel est le prix après la première remise ?', 50, 'La moitié de 100 €.'),
        st('Après −20 % : [[50]] × [[0,8]] = § €', 'Quel est le prix après la seconde remise ?', 40, 'On garde 80 % de 50 €.'),
        st('Coefficient global : [[0,5]] × [[0,8]] = §', 'Quel est le coefficient multiplicateur global ?', 0.4, 'De 100 € à 40 €.')
      ],
      c: "Des pourcentages successifs ne s'ajoutent pas, car ils ne portent pas sur le même prix. On multiplie les coefficients."
    },
    proba_union: {
      t: 'Trop de clients ?',
      s: 'Une boulangerie a servi 30 clients. 18 ont acheté du pain et 15 ont acheté une pâtisserie. Pourtant, 18 + 15 = 33.',
      q: "Comment expliquer que l'on trouve plus de 30 ?",
      av: ['Certains clients ont acheté les deux', 'Une personne a mal compté', "Des clients n'ont rien acheté"],
      m: {
        c: 'Au total, 25 clients ont acheté au moins un des deux produits. Trouver combien ont acheté les deux.',
        s: [['Clients ayant acheté les deux', 0, 15, 1, 0]],
        h: 156,
        d: (v?: any) => {
          const e: any = v * 4.4,
            x1: any = 104 + e / 2,
            x2: any = 236 - e / 2;
          return (
            ci(x1, 82, 62, K[1], 0.55) +
            ci(x2, 82, 62, K[2], 0.55) +
            tt(x1 - 26, 88, 18 - v, K[0], 19) +
            tt(x2 + 26, 88, 15 - v, K[0], 19) +
            (v ? tt(170, 88, v, K[4], 20) : '') +
            tt(x1 - 20, 14, 'pain', K[1], 14) +
            tt(x2 + 20, 14, 'pâtisserie', K[2], 14)
          );
        },
        b: (v?: any) => `<1:${18 - v}> + <4:${v}> + <2:${15 - v}> = <3:${33 - v} clients>`,
        ok: (v?: any) => v === 8,
        non: "On n'obtient pas 25 clients.",
        oui: '8 clients ont acheté les deux.'
      },
      e: [
        st(
          'Les 8 clients de la partie commune sont comptés § fois dans 18 + 15',
          'Combien de fois sont-ils comptés ?',
          2,
          'Une fois avec le pain, une fois avec la pâtisserie.'
        ),
        st('18 + 15 − [[8]] = § clients', 'Combien de clients ont acheté au moins un des deux ?', 25, 'On enlève une fois la partie commune.'),
        st(
          'P(A ∪ B) = {§|30}',
          "Quelle est la probabilité qu'un client choisi au hasard ait acheté au moins un des deux ? Donner le numérateur.",
          25,
          'Il y a 30 clients en tout.'
        )
      ],
      c: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B) : on enlève une fois la partie commune, car elle a été comptée deux fois.'
    },
    point_moyen: {
      t: 'Placer un entrepôt',
      s: 'Quatre magasins sont repérés sur un plan. On veut placer un entrepôt au centre : les écarts à gauche et à droite doivent se compenser, et aussi les écarts en haut et en bas.',
      q: 'Comment trouver ce centre par le calcul ?',
      av: ['Avec les moyennes des coordonnées', 'Avec le plus grand et le plus petit magasin', 'En prenant un des magasins'],
      m: {
        c: "Placer l'entrepôt G pour que tous les écarts se compensent.",
        s: [
          ['Horizontal', 0, 8, 1, 1],
          ['Vertical', 0, 9, 1, 8]
        ],
        h: 194,
        d: (v?: any, w?: any) => {
          const r: any = rep_({ x0: 0, x1: 8, y0: 0, y1: 9, ux: 27, uy: 17, l: 58, h: 20 }),
            M: any = [
              [1, 2],
              [3, 5],
              [5, 5],
              [7, 8]
            ];
          return (
            r.g +
            M.map(([a, b]: any) => ln(r.X(v), r.Y(w), r.X(a), r.Y(b), K[5], 1.6, '4 4')).join('') +
            pt(r, M, VIO, 7) +
            ci(r.X(v), r.Y(w), 8, K[3]) +
            tt(r.X(v) + 14, r.Y(w) - 6, 'G', K[3], 16)
          );
        },
        b: (v?: any, w?: any) => {
          const s: any = (l?: any, c?: any, p?: any, m?: any) => {
            const d: any = l.reduce((a?: any, n?: any) => a + n - c, 0);
            return d ? `${Math.abs(d)} ${d > 0 ? p : m}` : 'équilibre';
          };
          return `Écarts : <1:${s([1, 3, 5, 7], v, 'à droite', 'à gauche')}> ; <2:${s([2, 5, 5, 8], w, 'en haut', 'en bas')}>`;
        },
        ok: (v?: any, w?: any) => v === 4 && w === 5,
        non: 'Les écarts ne se compensent pas dans les deux directions.',
        oui: "L'équilibre est atteint en G(4 ; 5)."
      },
      e: [
        st('Abscisses : {[[1 + 3 + 5 + 7]]|4} = §', 'Quelle est la moyenne des abscisses ?', 4, 'Le total est de 16.'),
        st('Ordonnées : {[[2 + 5 + 5 + 8]]|4} = §', 'Quelle est la moyenne des ordonnées ?', 5, 'Le total est de 20.'),
        st('Les deux moyennes sont §', 'Que retrouve-t-on ?', ['les coordonnées de G', "les coordonnées d'un magasin"], 'Comparer avec la position trouvée.')
      ],
      c: "Le point moyen G d'un nuage a pour coordonnées la moyenne des abscisses et la moyenne des ordonnées."
    },
    trigo: {
      t: "La rampe d'accès",
      s: 'Une rampe de 2 m fait un angle de 30° avec le sol. Elle monte de 1 m. On veut une rampe plus longue, avec le même angle, pour atteindre un quai de 2,5 m de haut.',
      q: 'Quelle longueur de rampe faut-il ?',
      av: ['5 m', '3,5 m', '4,5 m'],
      m: {
        c: "Allonger la rampe jusqu'au niveau du quai.",
        s: [['Longueur', 1, 6, 0.5, 2, 'm']],
        h: 158,
        d: (v?: any) => {
          const u: any = 43,
            x: any = 24,
            y: any = 138,
            c: any = v * u * Math.cos(Math.PI / 6),
            s: any = (v * u) / 2;
          return (
            ln(8, y, 332, y, K[5], 3) +
            ln(8, y - 2.5 * u, 332, y - 2.5 * u, K[3], 2.5, '7 5') +
            tt(12, y - 2.5 * u + 18, 'quai : 2,5 m', K[3], 13, 1, 'start') +
            sect(x, y, 34, 0, 30, VIO, 0.6) +
            ln(x, y, x + c, y - s, K[4], 6) +
            ln(x + c, y, x + c, y - s, K[2], 5) +
            tt(x + 48, y - 6, '30°', VIO, 13)
          );
        },
        b: (v?: any) => `<4:Rampe : ${nf(v)} m>. <2:Hauteur : ${nf(v / 2)} m>`,
        ok: (v?: any) => v === 5,
        non: "La rampe n'arrive pas au niveau du quai.",
        oui: 'Une rampe de 5 m monte de 2,5 m.'
      },
      e: [
        st('Première rampe : {[[1]]|[[2]]} = §', 'Diviser la hauteur par la longueur de la rampe.', 0.5, 'Elle monte de 1 m pour 2 m.'),
        st('Longue rampe : {[[2,5]]|[[5]]} = §', 'Faire le même calcul pour la longue rampe.', 0.5, 'Comparer avec le résultat précédent.'),
        st(
          "Hauteur et longueur de la rampe : ce quotient est le § de l'angle",
          "La hauteur est le côté opposé à l'angle, la rampe est l'hypoténuse. Quel est le nom du quotient ?",
          ['sinus', 'cosinus', 'tangente'],
          'opposé sur hypoténuse'
        )
      ],
      c: "Dans un triangle rectangle, le quotient de deux côtés ne dépend que de l'angle. Selon les côtés choisis, on l'appelle cosinus, sinus ou tangente."
    },
    vecteurs: {
      t: 'Programmer un bras robotisé',
      s: 'Un bras robotisé doit porter une pièce du point A au point B. On lui donne un seul ordre : un déplacement horizontal, puis un déplacement vertical.',
      q: "Si le bras part d'un autre point avec le même ordre, que peut-on dire du déplacement ?",
      av: ["C'est le même vecteur", 'Le vecteur change', 'Le bras arrive aussi en B'],
      m: {
        c: "Donner l'ordre qui amène la pièce de A à B.",
        s: [
          ['Horizontal', -2, 6, 1, 1],
          ['Vertical', -2, 5, 1, 0]
        ],
        h: 176,
        d: (v?: any, w?: any) => {
          const r: any = rep_({ x0: -1, x1: 8, y0: -1, y1: 6, ux: 27, uy: 20, l: 44, h: 20 }),
            A: any = [2, 1];
          return (
            r.g +
            (v ? fle(r.X(2), r.Y(1), r.X(2 + v), r.Y(1), 1, K[1], 3) : '') +
            (w ? fle(r.X(2 + v), r.Y(1), r.X(2 + v), r.Y(1 + w), 1, K[2], 3) : '') +
            (v || w ? fle(r.X(2), r.Y(1), r.X(2 + v), r.Y(1 + w), 1, K[3], 5) : '') +
            ci(r.X(2), r.Y(1), 6, VIO) +
            ci(r.X(6), r.Y(4), 6, K[4]) +
            tt(r.X(2) - 12, r.Y(1) + 16, 'A', VIO, 16) +
            tt(r.X(6) + 13, r.Y(4) - 6, 'B', K[4], 16)
          );
        },
        b: (v?: any, w?: any) => `Ordre : (<1:${nf(v)}> ; <2:${nf(w)}>)`,
        ok: (v?: any, w?: any) => v === 4 && w === 3,
        non: "La flèche verte n'arrive pas en B.",
        oui: "L'ordre (4 ; 3) amène la pièce en B."
      },
      e: [
        st('A(2 ; 1) et B(6 ; 4) : [[6]] − [[2]] = §', 'Retrouver la première coordonnée par le calcul.', 4, 'Arrivée moins départ.'),
        st('[[4]] − [[1]] = §', 'Retrouver la seconde coordonnée par le calcul.', 3, 'Arrivée moins départ.'),
        st('Depuis C(1 ; 2), le même ordre amène en D(5 ; §)', "Quelle est l'ordonnée du point D ?", 5, '2 + 3')
      ],
      c: 'Un vecteur décrit un déplacement, quel que soit le point de départ. Ses coordonnées se calculent avec « arrivée − départ ».'
    },
    geo_reco: {
      t: "Choisir la bonne offre d'emploi",
      s: 'Deux entreprises proposent un salaire de 1 000 € la première année. Offre A : 100 € de plus chaque année. Offre B : 8 % de plus chaque année.',
      q: 'Quelle offre devient la meilleure à long terme ?',
      av: ["L'offre B", "L'offre A", 'Elles restent égales'],
      m: {
        c: "Trouver la première année où l'offre B dépasse l'offre A.",
        s: [['Année', 1, 12, 1, 1]],
        h: 164,
        d: (v?: any) =>
          PTS(v, (k?: any) => {
            const a: any = 1000 + 100 * k,
              b: any = 1000 * 1.08 ** k;
            return (
              rc(18 + k * 26, 142 - (a - 900) * 0.08 - 14, 11, (a - 900) * 0.08 + 14, K[1], 1, 2) +
              rc(29 + k * 26, 142 - (b - 900) * 0.08 - 14, 11, (b - 900) * 0.08 + 14, K[2], 1, 2) +
              tt(29 + k * 26, 158, k + 1, K[5], 11.5)
            );
          }) + ln(10, 142, 332, 142, INK, 2),
        b: (v?: any) => `Année ${v} : A <1:${nf(1000 + 100 * (v - 1))} €>, B <2:${nf(Math.round(1000 * 1.08 ** (v - 1)))} €>`,
        ok: (v?: any) => v === 8,
        non: 'Chercher la première année où B est supérieur à A.',
        oui: "À partir de la 8e année, l'offre B est la meilleure."
      },
      e: [
        st('Offre A : 1 000 ; 1 100 ; 1 200. On ajoute toujours §', 'Quel nombre ajoute-t-on ?', 100, 'La suite est arithmétique.'),
        st('Offre B : 1 000 × § = 1 080', 'Par quel nombre multiplie-t-on pour ajouter 8 % ?', 1.08, '1 + 0,08'),
        st(
          'Offre B : {1 080|1 000} et {1 166,4|1 080} sont §',
          'Que peut-on dire de ces deux quotients ?',
          ['égaux', 'différents'],
          'On multiplie toujours par 1,08.'
        )
      ],
      c: 'Ajouter toujours le même nombre donne une suite arithmétique. Multiplier toujours par le même nombre donne une suite géométrique.'
    },
    geo_suiv: {
      t: 'Laminer une tôle',
      s: "Une tôle de 16 mm d'épaisseur passe dans un laminoir. À chaque passage, son épaisseur est divisée par 2.",
      q: 'La tôle perd-elle la même épaisseur à chaque passage ?',
      av: ['Non, elle perd de moins en moins', 'Oui, 8 mm à chaque fois', 'Non, elle perd de plus en plus'],
      m: {
        c: 'Trouver le nombre de passages pour obtenir une tôle de 2 mm.',
        s: [['Passages', 0, 5, 1, 0]],
        h: 150,
        d: (v?: any) =>
          PTS(v + 1, (k?: any) => {
            const h: any = (16 / 2 ** k) * 7;
            return rc(20 + k * 52, 128 - h, 40, h, K[k === v ? 3 : 1], 1, 1) + tt(40 + k * 52, 146, k, K[5], 13);
          }) +
          ln(10, 128, 332, 128, INK, 2.5) +
          ln(10, 114, 332, 114, K[4], 2, '5 5') +
          tt(332, 108, '2 mm', K[4], 12, 1, 'end'),
        b: (v?: any) => `<1:${PLUR(v, 'passage')}> : <3:${nf(16 / 2 ** v)} mm>`,
        ok: (v?: any) => v === 3,
        non: "L'épaisseur n'est pas de 2 mm.",
        oui: 'Après 3 passages, la tôle mesure 2 mm.'
      },
      e: [
        st('16 ; 8 ; 4 ; 2 : on multiplie toujours par §', "Diviser par 2, c'est multiplier par quel nombre décimal ?", 0.5, 'La moitié.'),
        st('Après 2 mm : [[2]] × [[0,5]] = § mm', "Quelle est l'épaisseur après un passage de plus ?", 1, 'La moitié de 2.'),
        st('5 ; 15 ; 45 ; §', 'Trouver le terme suivant de cette autre suite géométrique.', 135, '{15|5} = 3, puis on multiplie par 3.')
      ],
      c: "Dans une suite géométrique, on passe d'un terme au suivant en multipliant toujours par le même nombre, la raison _q. On la trouve en divisant un terme par le précédent."
    },
    geo_terme: {
      t: 'Un centime qui double',
      s: "Deux façons d'être payé pendant un mois : 100 € par jour, ou bien 1 centime le premier jour, puis le double chaque jour.",
      q: 'Pour un mois entier de 30 jours, quelle façon rapporte le plus ?',
      av: ['Le centime qui double', '100 € par jour', 'Les deux se valent'],
      m: {
        c: 'Trouver le premier jour où la paie qui double dépasse 100 €.',
        s: [['Jour', 1, 20, 1, 1]],
        h: 160,
        d: (v?: any) => {
          const r: any = 124;
          return (
            ln(12, 140, 332, 140, INK, 2.5) +
            PTS(20, (k?: any) => {
              const p: any = 0.01 * 2 ** k,
                h: any = Math.min(r, p * 0.62);
              return k < v ? rc(16 + k * 15.6, 140 - Math.max(2, h), 13, Math.max(2, h), K[p > 100 ? 3 : 1], 1, 1) : '';
            }) +
            ln(12, 78, 332, 78, K[4], 2.5, '6 5') +
            tt(18, 71, '100 €', K[4], 13, 1, 'start') +
            tt(23 + (v - 1) * 15.6, 156, v, K[0], 13)
          );
        },
        b: (v?: any) => `Jour ${v} : <3:${eur(0.01 * 2 ** (v - 1))}>`,
        ok: (v?: any) => v === 15,
        non: 'Chercher le premier jour au-dessus de 100 €.',
        oui: "Dès le 15e jour, la paie qui double dépasse 100 €. Le 30e jour, elle dépasse 5 millions d'euros."
      },
      e: [
        st('Jour 4 : 0,01 × [[2 × 2 × 2]] = 0,01 × 2^{§}', "Combien de fois a-t-on doublé jusqu'au jour 4 ?", 3, "Le jour 1, on n'a pas encore doublé."),
        st('Jour 15 : 0,01 × 2^{§}', "Quel est l'exposant pour le jour 15 ?", 14, 'Un de moins que le numéro du jour.'),
        st('Jour _n : 0,01 × 2^{§}', "Quel est l'exposant pour le jour _n ?", ['_n − 1', '_n', '_n + 1'], "Pour le jour 4, l'exposant est 3.")
      ],
      c: `Pour aller du 1^{er} terme au _n^{e}, on multiplie (_n − 1) fois par la raison : ${un} = _u<sub>1</sub> × _q^{_n − 1}.`
    },
    expo: {
      t: 'Un nombre qui décide de tout',
      s: "Le nombre d'abonnés d'une chaîne est multiplié chaque mois par un même nombre _q. Après _x mois, il a été multiplié par _q^{_x}.",
      q: 'Pour quelles valeurs de _q la chaîne perd-elle des abonnés ?',
      av: ['Entre 0 et 1', 'Au-dessus de 1', 'Seulement en dessous de 0'],
      m: {
        c: "Trouver la valeur de _q pour laquelle le nombre d'abonnés ne change pas.",
        s: [['Valeur de q', 0.4, 2, 0.1, 1.6]],
        h: 186,
        d: (v?: any) => {
          const r: any = rep_({ x0: 0, x1: 4, y0: 0, y1: 5, ux: 58, uy: 29, l: 46, h: 20 }),
            c: any = v > 1.001 ? K[3] : v < 0.999 ? K[4] : K[2],
            e: any = v > 1 ? Math.min(4, Math.log(5) / Math.log(v)) : 4;
          return (
            r.g +
            cour(r, (x?: any) => v ** x, 0, e, c) +
            pt(
              r,
              [0, 1, 2, 3, 4].map((k?: any) => [k, v ** k]).filter((p?: any) => p[1] <= 5),
              c,
              5.5
            )
          );
        },
        b: (v?: any) => `_q = <2:${nf(rnd(v, 1))}>. Après 3 mois, multiplié par <3:${nf(rnd(v ** 3, 2))}>`,
        ok: (v?: any) => Math.abs(v - 1) < 0.01,
        non: "La courbe n'est pas horizontale.",
        oui: 'Avec _q = 1, rien ne change. Au-dessus, la courbe monte ; en dessous, elle descend.'
      },
      e: [
        st('_q = [[2]] : après 3 mois, 2^{3} = §', "Par combien le nombre d'abonnés est-il multiplié ?", 8, '2 × 2 × 2'),
        st('_q = [[0,5]] : après 2 mois, 0,5^{2} = §', "Par combien le nombre d'abonnés est-il multiplié ?", 0.25, 'La moitié de la moitié.'),
        st('La fonction 0,9^{_x} est §', 'Quel est son sens de variation ?', ['décroissante', 'croissante'], 'Comparer 0,9 avec 1.')
      ],
      c: 'La fonction _q^{_x} est croissante si _q est supérieur à 1, et décroissante si _q est compris entre 0 et 1. Pour _x = 0, elle vaut toujours 1.'
    },
    logdec: {
      t: 'Un exposant introuvable ?',
      s: "On sait que 10^{2} = 100 et que 10^{3} = 1 000. On cherche maintenant l'exposant qui donne 500.",
      q: 'Où se trouve cet exposant ?',
      av: ['Entre 2 et 3', 'Entre 50 et 100', "Il n'existe pas"],
      m: {
        c: "Régler l'exposant pour s'approcher le plus possible de 500.",
        s: [['Exposant', 0, 3, 0.1, 2]],
        h: 128,
        d: (v?: any) => {
          const D: any = dro(0, 3, 1, 66, 30, 300, 0.1);
          return (
            D.g +
            [0, 1, 2, 3].map((k?: any) => tt(D.X(k), 114, nf(10 ** k), K[1], 15)).join('') +
            ln(D.X(v), 30, D.X(v), 66, K[2], 4) +
            ci(D.X(v), 66, 8, K[2]) +
            tt(Math.max(44, Math.min(290, D.X(v))), 22, nf(rnd(10 ** v, v < 1 ? 1 : 0)), K[3], 18)
          );
        },
        b: (v?: any) => `10^{${nf(rnd(v, 1))}} ${Number.isInteger(rnd(v, 1)) ? '=' : '≈'} <3:${nf(rnd(10 ** v, v < 1 ? 1 : 0))}>`,
        ok: (v?: any) => Math.abs(v - 2.7) < 0.01,
        non: "On peut s'approcher davantage de 500.",
        oui: "Avec l'exposant 2,7, on obtient environ 501 : c'est très proche."
      },
      e: [
        st('10^{[[§]]} = 10 000', 'Quel exposant donne 10 000 ?', 4, 'Compter les zéros.'),
        st("L'exposant qui donne 1 000 s'écrit log(1 000) = §", 'Quelle est la valeur de log(1 000) ?', 3, '10 × 10 × 10 = 1 000'),
        st('log(500) ≈ §', 'Quelle valeur approchée vient-on de trouver ?', ['2,7', '50', '500'], "C'est l'exposant réglé sur la figure.")
      ],
      c: "Le logarithme décimal d'un nombre positif est l'exposant qu'il faut donner à 10 pour obtenir ce nombre. Il permet de résoudre des équations où l'inconnue est en exposant."
    },
    derivee3: {
      t: 'Une pente de plus en plus forte',
      s: 'On connaît la pente de la courbe de _x^{2} : elle vaut 2_x. On étudie maintenant la courbe de _f(_x) = _x^{3}.',
      q: 'La pente de _x^{3} vaut-elle 3_x ?',
      av: ['Non', 'Oui'],
      m: {
        c: 'Placer le point où la pente est égale à 12.',
        s: [['Valeur de x', 0, 2, 0.5, 0.5]],
        h: 206,
        d: (v?: any) => {
          const r: any = rep_({ x0: 0, x1: 2, y0: 0, y1: 8, ux: 100, uy: 21, l: 60, h: 20 }),
            m: any = 3 * v * v,
            w: any = 38 / Math.hypot(100, m * 21);
          return (
            r.g +
            cour(r, (x?: any) => x ** 3, 0, 2, VIO) +
            ln(r.X(v) - 100 * w, r.Y(v ** 3) + m * 21 * w, r.X(v) + 100 * w, r.Y(v ** 3) - m * 21 * w, K[3], 5) +
            ci(r.X(v), r.Y(v ** 3), 6, K[2])
          );
        },
        b: (v?: any) => `_x = <2:${nf(v)}>. Pente : <3:${nf(3 * v * v)}>`,
        ok: (v?: any) => v === 2,
        non: "La pente n'est pas égale à 12.",
        oui: 'Pour _x = 2, la pente est 12. Avec 3_x, on aurait trouvé 6.'
      },
      e: [
        st('_x = 1 : pente 3 = 3 × [[1]]. _x = 2 : pente 12 = 3 × [[§]]', 'Compléter le second calcul.', 4, '{12|3}'),
        st(
          '1 = 1^{2} et 4 = 2^{2} : la pente est 3 × §',
          'Quelle expression obtient-on pour _x quelconque ?',
          ['_x^{2}', '_x', '_x^{3}'],
          'On multiplie 3 par le carré de _x.'
        ),
        st('Dérivée de _x^{3} pour _x = 10 : 3 × [[10^{2}]] = §', 'Quelle est la pente pour _x = 10 ?', 300, '10^{2} = 100')
      ],
      c: "La dérivée de _x^{3} est 3_x^{2} : l'exposant passe devant, puis il baisse de 1. La dérivée de _x^{2} suit la même règle."
    },
    arbre: {
      t: "D'où viennent les défauts ?",
      s: 'Un atelier reçoit 100 pièces de deux fournisseurs. 20 % des pièces du fournisseur A ont un défaut, contre 10 % pour le fournisseur B.',
      q: 'Peut-on dire que 30 % des pièces ont un défaut ?',
      av: ['Non', 'Oui'],
      m: {
        c: 'Régler le nombre de pièces de A pour obtenir 14 pièces défectueuses en tout.',
        s: [['Pièces du fournisseur A', 0, 100, 10, 100]],
        h: 164,
        d: (v?: any) => {
          const N: any = (x?: any, y?: any, t?: any, c?: any) => rc(x - 27, y - 15, 54, 30, K[c], 1, 8) + tt(x, y + 6, t, '#fff', 15),
            L_: any = (a?: any, b?: any, c?: any, d?: any, t?: any, co?: any) =>
              ln(a, b, c, d, K[co], 3) + rc((a + c) / 2 - 20, (b + d) / 2 - 10, 40, 19, '#fff') + tt((a + c) / 2, (b + d) / 2 + 5, t, K[co], 12.5);
          return (
            L_(58, 82, 140, 42, 'A', 1) +
            L_(58, 82, 140, 122, 'B', 2) +
            L_(188, 42, 278, 42, '20 %', 1) +
            L_(188, 122, 278, 122, '10 %', 2) +
            N(34, 82, 100, 0) +
            N(162, 42, v, 1) +
            N(162, 122, 100 - v, 2) +
            N(302, 42, nf(0.2 * v), 4) +
            N(302, 122, nf(0.1 * (100 - v)), 4) +
            tt(302, 18, 'défauts', K[4], 13)
          );
        },
        b: (v?: any) => `Défauts : <4:${nf(rnd(0.2 * v, 0))}> + <4:${nf(rnd(0.1 * (100 - v), 0))}> = <4:${nf(rnd(10 + 0.1 * v, 0))}>`,
        ok: (v?: any) => v === 40,
        non: "On n'obtient pas 14 pièces défectueuses.",
        oui: 'Avec 40 pièces de A et 60 pièces de B, il y a 14 défauts.'
      },
      e: [
        st('Chemin A puis défaut : [[0,4]] × [[0,2]] = §', 'Quelle est la probabilité de ce chemin ?', 0.08, '8 pièces sur 100.'),
        st('Chemin B puis défaut : [[0,6]] × [[0,1]] = §', 'Quelle est la probabilité de ce chemin ?', 0.06, '6 pièces sur 100.'),
        st('P(défaut) = [[0,08]] + [[0,06]] = §', 'Quelle est la probabilité de prendre une pièce défectueuse ?', 0.14, '14 pièces sur 100.')
      ],
      c: "Sur un arbre, on multiplie les probabilités le long d'un chemin, puis on ajoute les chemins qui mènent au même événement."
    },
    interets: {
      t: 'Quand le capital va-t-il doubler ?',
      s: "On place 1 000 € à 10 % par an. Placement A : 100 € d'intérêts chaque année. Placement B : les intérêts rejoignent le capital et rapportent à leur tour.",
      q: 'Le placement A double en 10 ans. Et le placement B ?',
      av: ['Avant 10 ans', 'En 10 ans aussi', 'Après 10 ans'],
      m: {
        c: "Trouver le nombre d'années pour que le placement B dépasse 2 000 €.",
        s: [['Années', 0, 12, 1, 0]],
        h: 170,
        d: (v?: any) =>
          PTS(v + 1, (k?: any) => {
            const a: any = 1000 + 100 * k,
              b: any = 1000 * 1.1 ** k;
            return (
              rc(14 + k * 24.5, 148 - a * 0.043, 10, a * 0.043, K[1], 1, 1) +
              rc(24 + k * 24.5, 148 - b * 0.043, 10, b * 0.043, K[2], 1, 1) +
              tt(24 + k * 24.5, 164, k, K[5], 11.5)
            );
          }) +
          ln(8, 148, 334, 148, INK, 2) +
          ln(8, 62, 334, 62, K[4], 2.5, '6 5') +
          tt(12, 55, '2 000 €', K[4], 13, 1, 'start'),
        b: (v?: any) => `A : <1:${nf(1000 + 100 * v)} €>. B : <2:${nf(Math.round(1000 * 1.1 ** v))} €>`,
        ok: (v?: any) => v === 8,
        non: 'Chercher la première année où B dépasse 2 000 €.',
        oui: 'Le placement B double en 8 ans environ.'
      },
      e: [
        st('Placement B, année 1 : 1 000 × [[1,1]] = § €', 'Quel est le capital après 1 an ?', 1100, "1 000 € et 10 % d'intérêts."),
        st('Année 2 : [[1 100]] × [[1,1]] = § €', 'Quel est le capital après 2 ans ?', 1210, 'Les 10 % se calculent sur 1 100 €.'),
        st('Après 8 ans : 1 000 × 1,1^{§}', "Quel est l'exposant après 8 ans ?", 8, 'On multiplie par 1,1 chaque année.')
      ],
      c: 'Avec des intérêts composés, le capital est multiplié chaque année par (1 + taux). Après _n années : capital de départ × (1 + taux)^{_n}.'
    },
    ajustement: {
      t: 'Prévoir les ventes',
      s: 'Un magasin a noté ses ventes pendant 5 semaines. Les points ne sont pas parfaitement alignés, mais ils suivent une tendance.',
      q: 'Comment prévoir les ventes de la semaine 6 ?',
      av: ['Avec une droite proche de tous les points', 'En reprenant les ventes de la semaine 5', "C'est impossible"],
      m: {
        c: "Incliner la droite pour qu'elle passe au plus près de tous les points.",
        s: [['Pente de la droite', 2, 14, 1, 4]],
        h: 194,
        d: (v?: any) => {
          const r: any = rep_({ x0: 0, x1: 7, y0: 0, y1: 80, sy: 10, ux: 32, uy: 19, l: 54, h: 20 }),
            M: any = [
              [1, 22],
              [2, 28],
              [3, 41],
              [4, 49],
              [5, 61]
            ],
            e: any = Math.min(7, 70 / v);
          return (
            r.g +
            seg(r.X(0), r.Y(10), r.X(e), r.Y(10 + v * e), 1, K[3], 4) +
            M.map(([a, b]: any) => ln(r.X(a), r.Y(b), r.X(a), r.Y(10 + v * a), K[4], 2.5)).join('') +
            pt(r, M, VIO, 6)
          );
        },
        b: (v?: any) =>
          `Somme des écarts roses : <4:${[
            [1, 22],
            [2, 28],
            [3, 41],
            [4, 49],
            [5, 61]
          ].reduce((s: any, [a, b]: any) => s + Math.abs(b - 10 - v * a), 0)}>`,
        ok: (v?: any) => v === 10,
        non: 'On peut encore réduire les écarts roses.',
        oui: "C'est la droite la plus proche des points : _y = 10_x + 10."
      },
      e: [
        st('_y = 10 × [[6]] + 10 = §', 'Quelles ventes peut-on prévoir pour la semaine 6 ?', 70, 'On remplace _x par 6.'),
        st('Pour atteindre 90 ventes : 10_x + 10 = 90, donc _x = §', 'Pour quelle semaine peut-on prévoir 90 ventes ?', 8, '10_x = 80'),
        st(
          'Cette prévision est §',
          'Quelle confiance peut-on lui accorder ?',
          ['une estimation', 'une certitude'],
          'Les points ne sont pas exactement sur la droite.'
        )
      ],
      c: "La droite d'ajustement passe au plus près des points du nuage. Son équation sert à estimer une valeur, si la tendance continue."
    }
  });
  /* position de la figure montrée par l'aide : { notion: { étape: [curseurs] } } */
  const VUE: any = {
    tables: { 0: [5], 1: [5], 2: [5] },
    priorites: { 0: [3] },
    rel_mul: { 0: [2], 1: [-2] },
    puissances: { 0: [3] },
    substitution: { 0: [3] },
    volumes: { 0: [1], 1: [4] },
    b_fracdec: { 0: [0.25], 1: [0.75] },
    b_ecritures: { 0: [20], 1: [30] },
    b_carres: { 0: [8], 2: [7] },
    b_divis: { 2: [3] },
    b_droite: { 0: [2.2], 1: [2.6] },
    b_repere: { 1: [4, -1] },
    b_solides: { 0: [12], 1: [12] },
    b_cos: { 0: [2], 1: [4] },
    b_convav: { 0: [10] },
    b_durees: { 0: [20], 1: [105] },
    b_fgraph: { 0: [4], 1: [2] },
    moy_pond: { 1: [2] },
    suite_terme: { 0: [10] },
    derivee2: { 2: [-1.5] },
    extremum: { 0: [3], 1: [8] },
    trigo: { 0: [2], 1: [5] },
    geo_suiv: { 1: [4] },
    logdec: { 1: [3] }
  };
  for (const k in VUE)
    for (const i in VUE[k]) {
      ACT[k].e[i].v = VUE[k][i];
      if (k === 'extremum' && i === '1') ACT[k].e[i].v0 = 5;
    }
  for (const k in NO) if (!ACT[k]) ACT[k] = ACT[Object.keys(ACT).find((i?: any) => NO[i] === NO[k])!]; // notions du brevet déjà vues au collège
})();
