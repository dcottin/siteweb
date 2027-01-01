/* Contenu migré depuis Maths en série (src/act5.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { ACT } from './act1';
import { dro, rc, K, ci, fle, tt, poly_, CL, rep_, trace } from './film';
import { nf, rnd } from './content';
import { ln, INK } from './figures';
import { PTS } from './film1';
/* ===== Activités des notions de départ ===== */
(() => {
  const st: any = (l?: any, q?: any, a?: any, h?: any) => ({ l, q, a, h }),
    AN: any = [40, 46, 55, 61, 58, 66];
  Object.assign(ACT, {
    n_compdec: ACT.b_compdec,
    n_droite: ACT.b_droite,
    b_compdec: {
      t: 'La ville la plus froide',
      s: "Un matin d'hiver, il fait −7 °C à Oslo et −3 °C à Lille. Une personne dit : « 7 est plus grand que 3, donc −7 est plus grand que −3. »",
      q: 'Dans quelle ville fait-il le plus froid ?',
      av: ['À Oslo', 'À Lille', 'Il fait aussi froid dans les deux villes'],
      m: {
        c: "Régler le thermomètre sur une température plus froide que celle d'Oslo.",
        s: [['Température', -9, 4, 1, 2, '°C']],
        h: 118,
        d: (v?: any) => {
          const D: any = dro(-9, 4, 1, 66, 22, 306);
          return (
            rc(16, 54, D.X(v) - 16, 10, K[v < 0 ? 1 : 4], 1, 5) +
            D.g +
            ci(D.X(v), 59, 9, K[v < 0 ? 1 : 4]) +
            fle(D.X(-7), 32, D.X(-7), 48, 1, K[2]) +
            tt(D.X(-7), 26, 'Oslo', K[2], 14) +
            fle(D.X(-3), 32, D.X(-3), 48, 1, K[3]) +
            tt(D.X(-3), 26, 'Lille', K[3], 14) +
            tt(60, 112, 'plus froid', K[1], 13) +
            tt(276, 112, 'plus chaud', K[4], 13)
          );
        },
        b: (v?: any) => `Température : <1:${nf(v)} °C>`,
        ok: (v?: any) => v < -7,
        non: "Cette température n'est pas plus froide que −7 °C.",
        oui: 'Pour avoir plus froid, il faut aller plus à gauche, donc plus loin de zéro.'
      },
      e: [
        st('Oslo est à § de zéro', 'À quelle distance de zéro est −7 ?', 7, 'Compter les graduations entre −7 et 0.'),
        st('Lille est à § de zéro', 'À quelle distance de zéro est −3 ?', 3, 'Compter les graduations entre −3 et 0.'),
        st('Sur la droite, [[−7]] est § de [[−3]]', 'Où se trouve −7 ?', ['à gauche', 'à droite'], 'Regarder les deux flèches.'),
        st(
          '[[−7]] § [[−3]]',
          'Quel signe faut-il écrire ?',
          ['<', '>'].map((z?: any) => (z === '<' ? 'est plus petit que' : 'est plus grand que')),
          'Le plus petit nombre est à gauche.'
        )
      ],
      c: "Le plus petit nombre est à gauche sur la droite graduée. Pour deux nombres négatifs, c'est le plus éloigné de zéro : −7 est plus petit que −3."
    },
    n_suite: {
      t: 'Des nombres sans étiquette',
      s: "Un club de sport a noté son nombre d'adhérents pendant six ans. Sur un vieux papier, on lit : 55 ; 40 ; 66 ; 61 ; 46 ; 58. Personne n'a écrit les années.",
      q: "Peut-on savoir combien d'adhérents le club avait la 3^{e} année ?",
      av: ["Non, il faut connaître l'ordre des nombres", "Oui, c'est le 3^{e} nombre du papier", "Oui, c'est le 3^{e} plus petit nombre"],
      m: {
        c: "Le registre du club est retrouvé : les nombres sont dans l'ordre des années. Trouver l'année où le club a 55 adhérents.",
        s: [['Année', 1, 6, 1, 1]],
        h: 158,
        d: (v?: any) =>
          AN.map((n?: any, k?: any) => {
            const h: any = (n - 20) * 2.2,
              o: any = k === v - 1;
            return (
              rc(30 + k * 49, 126 - h, 36, h, K[o ? 2 : 1], o ? 1 : 0.35, 3) +
              tt(48 + k * 49, 144, k + 1, K[o ? 2 : 5], 16) +
              (o ? tt(48 + k * 49, 118 - h, n, K[2], 17) : '')
            );
          }).join('') + ln(18, 127, 326, 127, INK, 2.5),
        b: (v?: any) => `Année <2:${v}> : <1:${AN[v - 1]} adhérents>`,
        ok: (v?: any) => v === 3,
        non: "Cette année-là, le club n'a pas 55 adhérents.",
        oui: "Le club a 55 adhérents la 3^{e} année. Le numéro de l'année donne la place dans la liste."
      },
      e: [
        st("Liste dans l'ordre : 40 ; 46 ; 55 ; 61 ; 58 ; 66. Rang [[1]] : §", 'Quel nombre porte le numéro 1 ?', 40, "C'est le premier nombre de la liste."),
        st(
          '_u<sub>[[4]]</sub> = §',
          'On note _u<sub>4</sub> le nombre placé au rang 4. Combien vaut-il ?',
          61,
          'Compter les nombres de la liste à partir du premier.'
        ),
        st(
          'Dans _u<sub>[[4]]</sub> = [[61]], le nombre 4 est § et le nombre 61 est le terme',
          'Que donne le nombre 4 ?',
          ['le rang', "le nombre d'adhérents"],
          "Le nombre 4 est le numéro de l'année."
        ),
        st('Après _u<sub>4</sub> vient _u<sub>§</sub>', 'Quel est le rang suivant ?', 5, 'Le rang augmente de 1.')
      ],
      c: "Une suite est une liste ordonnée de nombres. Le rang est la place dans la liste, le terme est la valeur. Sans l'ordre, on ne peut rien dire."
    },
    n_fonction: {
      t: 'La balance du marché',
      s: "Sur un marché, une balance calcule le prix des cerises. On pose une masse, et le prix s'affiche. Un matin, la balance affiche 8 € pour 2 kg, puis 11 € pour la même masse de 2 kg, avec les mêmes cerises.",
      q: 'La balance fonctionne-t-elle correctement ?',
      av: ['Non, une même masse doit donner un seul prix', 'Oui, un prix peut changer sans raison', 'On ne peut pas savoir'],
      m: {
        c: 'La balance est réparée : une même masse donne maintenant toujours le même prix. Trouver la masse qui coûte 20 €.',
        s: [['Masse', 0, 7, 0.5, 1, 'kg']],
        h: 150,
        d: (v?: any) => {
          const n: any = Math.round(v * 2);
          return (
            poly_(
              [
                [70, 84],
                [270, 84],
                [290, 142],
                [50, 142]
              ],
              CL[0],
              INK
            ) +
            rc(112, 98, 116, 32, '#1B1A45', 1, 6) +
            tt(170, 121, nf(4 * v) + ' €', '#7CF29A', 19) +
            ln(60, 82, 280, 82, INK, 6) +
            PTS(n, (k?: any) => ci(100 + (k % 7) * 23, 68 - Math.floor(k / 7) * 22, 10, K[4]))
          );
        },
        b: (v?: any) => `<1:${nf(v)} kg> : prix affiché <3:${nf(4 * v)} €>`,
        ok: (v?: any) => v === 5,
        non: "Le prix affiché n'est pas de 20 €.",
        oui: 'Une seule masse affiche 20 € : 5 kg. Et chaque masse affiche toujours le même prix.'
      },
      e: [
        st('Pour [[3]] kg, la balance affiche § €', "Quel prix s'affiche ?", 12, 'Un kilogramme coûte 4 €.'),
        st("Ce prix est l'image de 3 : _f([[3]]) = §", "Compléter l'écriture.", 12, 'On écrit le nombre de départ entre parenthèses, puis le résultat.'),
        st(
          '_f([[5]]) = [[20]] : le nombre 5 est § de 20',
          'Comment appelle-t-on le nombre de départ ?',
          ['un antécédent', "l'image"],
          "Le résultat s'appelle l'image."
        ),
        st('Pour _x kg, _f(_x) = §_x', 'Par quel nombre multiplie-t-on la masse ?', 4, "C'est le prix d'un kilogramme.")
      ],
      c: 'Une fonction associe à chaque nombre un seul résultat, son image. Le nombre de départ est un antécédent de ce résultat.'
    },
    n_tangente: {
      t: 'La vitesse au moment du flash',
      s: 'Une moto démarre. Après _x secondes, elle a parcouru _f(_x) = _x^{2} mètres. Un radar prend une photo exactement 2 secondes après le départ. Pour calculer une vitesse, il faut deux mesures : une distance et une durée.',
      q: "Comment trouver la vitesse à l'instant précis de la photo ?",
      av: ['Prendre deux mesures de plus en plus proches', 'Prendre deux mesures très éloignées', "C'est impossible"],
      m: {
        c: "Le point A correspond à la photo. Rapprocher la seconde mesure B jusqu'à ce que la droite suive la courbe en A.",
        s: [['Écart entre les mesures', 0, 2, 0.1, 2, 's']],
        h: 220,
        d: (v?: any) => {
          const r: any = rep_({ x0: 0, x1: 4.5, y0: 0, y1: 16, sx: 0.5, sy: 2, ux: 26, uy: 21, l: 60, h: 24, lx: 2, ly: 2, xn: 's', yn: 'm' }),
            m: any = 4 + v,
            xb: any = 2 - 4 / m,
            xh: any = Math.min(4.2, 2 + 12 / m);
          return (
            r.g +
            trace(
              Array.from({ length: 81 }, (_?: any, k?: any) => [r.X(k * 0.05), r.Y((k * 0.05) ** 2)]),
              1,
              K[1]
            ) +
            ln(r.X(xb), r.Y(0), r.X(xh), r.Y(4 + m * (xh - 2)), K[v ? 5 : 3], 3.5) +
            ci(r.X(2 + v), r.Y((2 + v) ** 2), 6, K[2]) +
            (v > 0.3 ? tt(r.X(2 + v) + 15, r.Y((2 + v) ** 2) + 6, 'B', K[2], 16) : '') +
            ci(r.X(2), r.Y(4), 6, K[4]) +
            tt(r.X(2) + 14, r.Y(4) + 16, 'A', K[4], 16)
          );
        },
        b: (v?: any) => (v ? `Vitesse moyenne entre A et B : <2:${nf(rnd(4 + v, 1))} m/s>` : 'La droite est la tangente en A. Pente : <3:4 m/s>'),
        ok: (v?: any) => v === 0,
        non: 'La droite coupe encore la courbe en deux points.',
        oui: 'Quand B rejoint A, la droite devient la tangente à la courbe. Sa pente est 4.'
      },
      e: [
        st('Entre 2 s et 4 s : {[[16]] − [[4]]|2} = § m/s', 'Quelle est la vitesse moyenne ?', 6, 'La distance passe de 4 m à 16 m en 2 s.'),
        st('Entre 2 s et 3 s : {[[9]] − [[4]]|1} = § m/s', 'Quelle est la vitesse moyenne ?', 5, 'La distance passe de 4 m à 9 m en 1 s.'),
        st(
          "Quand l'écart devient presque nul, la vitesse se rapproche de § m/s",
          'De quel nombre se rapproche-t-elle ?',
          4,
          'Regarder la pente de la tangente.'
        ),
        st('Cette pente se note _f′([[2]]) = §', 'Combien vaut le nombre dérivé en 2 ?', 4, "C'est la pente de la tangente au point d'abscisse 2.")
      ],
      c: 'La droite qui suit la courbe en un point est la tangente. Sa pente est le nombre dérivé : ici _f′(2) = 4, la vitesse de la moto à 2 secondes.'
    }
  });
  ACT.n_suite.ih = 120;
  ACT.n_suite.im = () =>
    `<path d="M40 12 L292 6 L304 108 L52 114 Z" fill="#FFF8E1" stroke="${K[5]}" stroke-width="2"/>` +
    [
      [78, 42, 55],
      [162, 34, 40],
      [246, 46, 66],
      [102, 94, 61],
      [186, 80, 46],
      [262, 92, 58]
    ]
      .map((z?: any) => tt(...z, K[0], 24))
      .join('');
  ACT.n_suite.e[1].v = [4];
  ACT.n_fonction.e[0].v = [3];
  ACT.n_tangente.e[1].v = [1];
  ACT.n_tangente.e[1].v0 = 2;
  ACT.n_tangente.e[2].v = [0];
  ACT.n_tangente.e[2].v0 = 2;
})();
