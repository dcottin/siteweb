/* Contenu migré depuis Maths en série (src/act4.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { ACT, st } from './act1';
import { ci, K, tt, CL, trace, rc, sect, poly_, rep_ } from './film';
import { PLUR } from './texte';
import { ln, INK } from './figures';
import { nf, rnd } from './content';
/* ===== Activités d'introduction : notions des parcours 6e à 3e ===== */
(() => {
  const PTS: any = (n?: any, f?: any) => Array.from({ length: n }, (_?: any, k?: any) => f(k)).join(''),
    rad: any = Math.PI / 180;
  Object.assign(ACT, {
    n_diveucl: {
      t: 'Remplir des sachets',
      s: "On met 29 chouquettes dans des sachets de 6. Une personne calcule : « 29, c'est 4 sachets et il reste 5 chouquettes. » Une autre répond : « Non, c'est 3 sachets et il en reste 11. »",
      q: 'Qui a fait le plus de sachets complets possible ?',
      av: ['La première personne', 'La seconde personne', 'Les deux'],
      m: {
        c: "Choisir le nombre de sachets pour qu'il ne soit plus possible d'en remplir un autre.",
        s: [['Sachets complets', 0, 4, 1, 3]],
        h: 142,
        d: (v?: any) =>
          PTS(29, (k?: any) => {
            const g: any = Math.floor(k / 6),
              L: any = g < v,
              j: any = k - 6 * v;
            return L ? ci(34 + (k % 6) * 20, 20 + g * 30, 8, K[1]) : ci(196 + (j % 7) * 20, 20 + Math.floor(j / 7) * 24, 8, K[4]);
          }) +
          PTS(v, (g?: any) => `<rect x="22" y="${6 + g * 30}" width="124" height="28" rx="13" fill="none" stroke="${K[1]}" stroke-width="2"/>`) +
          tt(256, 136, 'reste', K[4], 14),
        b: (v?: any) => `<1:${PLUR(v, 'sachet')}>, reste : <4:${29 - 6 * v}>`,
        ok: (v?: any) => v === 4,
        non: 'Il reste au moins 6 chouquettes : on peut remplir un autre sachet.',
        oui: "Il reste 5 chouquettes, moins que le contenu d'un sachet."
      },
      e: [
        st('[[6]] × [[4]] = §', 'Combien de chouquettes sont dans les sachets complets ?', 24, '4 sachets de 6.'),
        st('[[29]] − [[24]] = §', 'Combien en reste-t-il ?', 5, 'Enlever celles des sachets.'),
        st(
          'Dans une division par 6, le plus grand reste possible est §',
          'Quel est le plus grand reste possible ?',
          5,
          'Avec un reste de 6, on remplirait un sachet de plus.'
        )
      ],
      c: "Diviser, c'est former le plus de groupes complets possible. Le reste est donc toujours plus petit que le diviseur : 29 = 6 × 4 + 5."
    },
    n_cercle: {
      t: "Un ruban autour d'une boîte",
      s: 'Une boîte ronde a un diamètre de 10 cm. On veut coller un ruban tout autour, sans mesurer le tour.',
      q: 'Quelle longueur de ruban faut-il à peu près ?',
      av: ['Un peu plus de 30 cm', '20 cm', '50 cm'],
      m: {
        c: 'Régler la longueur du ruban pour faire exactement le tour, au centimètre près.',
        s: [['Ruban', 10, 40, 1, 20, 'cm']],
        h: 150,
        d: (v?: any) => {
          const c: any = [170, 74],
            r: any = 54,
            a: any = Math.min(359.9, (v / 31.4) * 360),
            n: any = 60,
            P_: any = Array.from({ length: n + 1 }, (_?: any, k?: any) => {
              const t: any = (90 - (a * k) / n) * rad;
              return [c[0] + r * Math.cos(t), c[1] - r * Math.sin(t)];
            });
          return (
            ci(...c, r, CL[1]) +
            trace(P_, 1, v > 31 ? K[4] : K[3], 8) +
            ln(116, 74, 224, 74, K[2], 3) +
            tt(170, 66, '10 cm', K[2], 15) +
            (v > 31 ? tt(300, 74, 'trop long', K[4], 14) : '')
          );
        },
        b: (v?: any) => `Ruban : <3:${v} cm>`,
        ok: (v?: any) => v === 31,
        non: 'Le ruban ne fait pas exactement le tour.',
        oui: 'Il faut environ 31 cm : un peu plus de 3 fois le diamètre.'
      },
      e: [
        st('{[[31,4]]|[[10]]} = §', 'Le tour exact mesure environ 31,4 cm. Par combien le diamètre est-il multiplié ?', 3.14, 'Diviser par 10.'),
        st(
          'Boîte de 20 cm de diamètre : 3,14 × [[20]] = § cm',
          "Quelle est la longueur du tour d'une boîte deux fois plus large ?",
          62.8,
          'Multiplier le diamètre par 3,14.'
        ),
        st(
          "Avec un rayon de 5 cm, il faut d'abord calculer §",
          'On connaît seulement le rayon. Que faut-il calculer ?',
          ['le diamètre', "l'aire", 'le centre'],
          'Le nombre 3,14 multiplie le diamètre.'
        )
      ],
      c: 'Dans tous les cercles, le tour est égal au diamètre multiplié par le même nombre, un peu plus grand que 3. On le note π et on utilise souvent 3,14.'
    },
    n_symaxe: {
      t: "Le reflet dans l'eau",
      s: "Une lampe L est allumée au-dessus d'un lac calme, à 3 carreaux de la surface. On voit son reflet dans l'eau.",
      q: 'Où le reflet semble-t-il se trouver ?',
      av: ['3 carreaux sous la surface', "À la surface de l'eau", '6 carreaux sous la surface'],
      m: {
        c: "Placer le reflet R pour qu'en pliant le dessin le long de la surface, L et R se superposent.",
        s: [
          ['Horizontal', 0, 11, 1, 9],
          ['Profondeur', 0, 4, 1, 1]
        ],
        h: 192,
        d: (v?: any, w?: any) => {
          const u: any = 22,
            X: any = (q?: any) => 38 + q * u,
            Y: any = (q?: any) => 90 - q * u;
          let g: any = rc(38, 90, 264, 88, CL[1], 1, 0, 'none');
          for (let k: any = 0; k <= 12; k++) g += ln(X(k), 2, X(k), 178, '#DEDCF2', 1);
          for (let k: any = -4; k <= 4; k++) g += ln(38, Y(k), 302, Y(k), '#DEDCF2', 1);
          return (
            g +
            ln(38, 90, 302, 90, K[1], 4) +
            ln(X(5), Y(3), X(v), Y(-w), K[5], 2, '5 4') +
            ci(X(5), Y(3), 8, K[2]) +
            tt(X(5) - 15, Y(3) + 5, 'L', K[2], 16) +
            ci(X(v), Y(-w), 8, K[4]) +
            tt(X(v) + 16, Y(-w) + 5, 'R', K[4], 16)
          );
        },
        b: (v?: any, w?: any) => `<4:R> est à ${PLUR(w, 'carreau', 'carreaux')} sous la surface`,
        ok: (v?: any, w?: any) => v === 5 && w === 3,
        non: 'R doit être juste en dessous de L, à la même distance de la surface.',
        oui: 'Le segment [LR] est perpendiculaire à la surface, qui le coupe en son milieu.'
      },
      e: [
        st(
          'De L à la surface : [[3]] carreaux. De la surface à R : § carreaux',
          'À quelle distance de la surface est le reflet ?',
          3,
          'Compter les carreaux sous la surface.'
        ),
        st('LR = § carreaux', 'Quelle est la distance entre la lampe et son reflet ?', 6, 'Ajouter les deux distances.'),
        st('Un mât vertical de 2 m a un reflet de § m', 'Quelle est la longueur du reflet du mât ?', 2, 'Le pliage ne change pas les longueurs.')
      ],
      c: 'Deux points symétriques par rapport à une droite sont à la même distance de cette droite, sur une même perpendiculaire. Le pliage conserve les longueurs.'
    },
    n_hasard: {
      t: 'Choisir le bon sac',
      s: 'Le sac A contient 1 bille gagnante sur 4 billes. Dans le sac B, il y a 2 billes gagnantes, et des billes perdantes dont on choisit le nombre.',
      q: 'Le sac B contient plus de billes gagnantes. Est-il toujours le meilleur choix ?',
      av: ['Non, cela dépend du nombre total de billes', 'Oui, toujours'],
      m: {
        c: 'Régler les billes perdantes du sac B pour que les deux sacs donnent la même chance de gagner.',
        s: [['Perdantes dans B', 1, 12, 1, 2]],
        h: 130,
        d: (v?: any) => {
          const S: any = (x?: any, t?: any, n?: any, g?: any) =>
            tt(x + 62, 18, t, K[0], 15) +
            `<rect x="${x}" y="26" width="136" height="100" rx="16" fill="${CL[5]}" stroke="${K[5]}" stroke-width="2"/>` +
            PTS(n, (k?: any) => ci(x + 20 + (k % 5) * 24, 44 + Math.floor(k / 5) * 26, 10, k < g ? K[3] : K[5]));
          return S(20, 'sac A', 4, 1) + S(184, 'sac B', v + 2, 2);
        },
        b: (v?: any) => `Sac B : <3:2 gagnantes> sur ${v + 2} billes`,
        ok: (v?: any) => v === 6,
        non: 'Dans le sac A, il y a 1 gagnante pour 3 perdantes.',
        oui: "2 sur 8, c'est la même chance que 1 sur 4."
      },
      e: [
        st('Sac A : {1|[[§]]}', 'Quel est le nombre total de billes du sac A ?', 4, 'Compter toutes les billes.'),
        st('Sac B : {2|[[8]]} = {1|§}', 'Compléter la fraction égale.', 4, 'Diviser le haut et le bas par 2.'),
        st('Avec 2 gagnantes sur 10 billes, le meilleur choix est §', 'Quel sac faut-il choisir ?', ['le sac A', 'le sac B'], '{1|4} = 0,25 et {2|10} = 0,2')
      ],
      c: "Pour mesurer une chance, on compare le nombre de cas favorables au nombre total de cas. Cette fraction s'appelle une probabilité."
    },
    n_parall: {
      t: 'Des rails bien parallèles',
      s: 'Une traverse coupe deux rails. Le rail du haut fait un angle de 60° avec la traverse. On peut faire tourner le rail du bas.',
      q: 'Quel angle le rail du bas doit-il faire avec la traverse pour que les rails ne se rencontrent jamais ?',
      av: ['60°', '120°', '90°'],
      m: {
        c: "Tourner le rail du bas jusqu'à ce que les deux rails soient parallèles.",
        s: [['Angle du bas', 40, 80, 5, 45, '°']],
        h: 172,
        d: (v?: any) => {
          const P_: any = [192, 48],
            Q: any = [146, 127.7],
            a: any = (60 - v) * rad,
            D: any = [Math.cos(a), -Math.sin(a)];
          return (
            ln(15, 48, 325, 48, INK, 4) +
            ln(112, 186.6, 217, 5, K[5], 5) +
            ln(Q[0] - 140 * D[0], Q[1] - 140 * D[1], Q[0] + 180 * D[0], Q[1] + 180 * D[1], v === 60 ? K[3] : K[4], 4) +
            sect(...P_, 26, 0, 60, K[1], 0.8) +
            tt(P_[0] + 42, P_[1] - 12, '60°', K[1], 15) +
            sect(...Q, 26, 60 - v, 60, K[2], 0.8) +
            tt(Q[0] + 44, Q[1] - 18, v + '°', K[2], 15)
          );
        },
        b: (v?: any) => (v === 60 ? `Angles : <1:60°> et <2:60°>` : `Angles : <1:60°> et <2:${v}°>, les rails se coupent ${v > 60 ? 'à gauche' : 'à droite'}`),
        ok: (v?: any) => v === 60,
        non: "Les deux rails se rapprochent d'un côté : ils finiront par se couper.",
        oui: 'Avec deux angles égaux, les rails gardent toujours le même écart.'
      },
      e: [
        st(
          'Les deux angles colorés ont la même position : ils sont §',
          'Comment nomme-t-on ces deux angles ?',
          ['correspondants', 'opposés par le sommet'],
          'Chacun est à droite de la traverse, au-dessus de son rail.'
        ),
        st(
          "Rails parallèles, angle du haut de 75° : l'angle du bas mesure §°",
          "Combien mesure l'angle correspondant ?",
          75,
          'Les rails sont parallèles : les angles sont égaux.'
        ),
        st(
          "À côté de l'angle de 60°, l'autre angle mesure 180 − [[60]] = §°",
          "Combien mesure l'angle voisin, de l'autre côté de la traverse ?",
          120,
          'Les deux angles forment un angle plat.'
        )
      ],
      c: 'Deux droites coupées par une sécante sont parallèles quand les angles correspondants sont égaux. Les angles permettent donc de prouver un parallélisme sans prolonger les droites.'
    },
    n_parallelo: {
      t: 'Un cadre qui se déforme',
      s: 'Quatre baguettes forment un cadre rectangulaire de 8 dm sur 5 dm. En poussant le côté du haut, le cadre penche. Les baguettes ne changent pas de longueur.',
      q: "L'aire à l'intérieur du cadre change-t-elle ?",
      av: ['Oui, elle diminue', 'Non, car les côtés sont les mêmes', 'Oui, elle augmente'],
      m: {
        c: "Pencher le cadre pour que l'aire ne soit plus que de 24 dm².",
        s: [['Décalage du haut', 0, 4, 1, 0, 'dm']],
        h: 150,
        d: (v?: any) => {
          const u: any = 21,
            h: any = Math.sqrt(25 - v * v),
            X: any = 50,
            Y: any = 126,
            A: any = [X, Y],
            B: any = [X + 8 * u, Y],
            C_: any = [X + (8 + v) * u, Y - h * u],
            D: any = [X + v * u, Y - h * u];
          return (
            poly_([A, B, C_, D], CL[1], K[1], 1, 5) +
            ln(D[0], D[1], D[0], Y, K[4], 3, '6 4') +
            tt(D[0] + 24, Y - (h * u) / 2 + 5, nf(rnd(h, 1)), K[4], 16) +
            tt(X + 4 * u, Y + 20, '8', K[1], 16) +
            ci(...A, 5, INK) +
            ci(...B, 5, INK) +
            ci(...C_, 5, INK) +
            ci(...D, 5, INK)
          );
        },
        b: (v?: any) => {
          const h: any = Math.sqrt(25 - v * v);
          return `Hauteur : <4:${nf(rnd(h, 1))} dm>. Aire ${Number.isInteger(h) ? '=' : '≈'} <3:${nf(rnd(8 * h, 1))} dm²>`;
        },
        ok: (v?: any) => v === 4,
        non: "L'aire n'est pas de 24 dm².",
        oui: "La hauteur n'est plus que de 3 dm : l'aire a diminué, mais pas le périmètre."
      },
      e: [
        st('Cadre droit : [[8]] × [[5]] = § dm²', "Quelle est l'aire du rectangle de départ ?", 40, 'longueur × largeur'),
        st('Cadre penché : [[8]] × [[3]] = § dm²', "Quelle est l'aire quand la hauteur vaut 3 dm ?", 24, 'Multiplier la base par la hauteur.'),
        st('Périmètre du cadre penché : 2 × ([[8]] + [[5]]) = § dm', 'Quel est son périmètre ?', 26, "Les baguettes n'ont pas changé.")
      ],
      c: "L'aire d'un parallélogramme est base × hauteur. Le côté penché sert au périmètre, pas à l'aire."
    },
    n_fracmul: {
      t: "Une part d'une part",
      s: "Il reste {3|4} d'une tablette de chocolat. On mange {2|3} de ce reste.",
      q: 'Quelle fraction de la tablette entière a-t-on mangée ?',
      av: ['La moitié', 'Les deux tiers', 'Les trois quarts'],
      m: {
        c: "Colorier en vert ce que l'on mange : 2 lignes sur 3 dans la partie qui reste.",
        s: [['Carrés mangés', 0, 9, 1, 2]],
        h: 130,
        d: (v?: any) =>
          PTS(12, (k?: any) => {
            const c: any = Math.floor(k / 3),
              l: any = k % 3,
              j: any = c * 1 + l * 3;
            return rc(74 + c * 48, 8 + l * 38, 46, 36, c > 2 ? CL[5] : l * 3 + c < v ? K[3] : '#B08968', 1, 4);
          }) +
          tt(290, 64, 'déjà', K[5], 13) +
          tt(290, 80, 'mangé', K[5], 13),
        b: (v?: any) => `<3:${PLUR(v, 'carré')}> sur les 12 de la tablette`,
        ok: (v?: any) => v === 6,
        non: 'Le reste contient 9 carrés, en 3 lignes. Il en faut 2 lignes.',
        oui: "6 carrés sur 12 : c'est la moitié de la tablette."
      },
      e: [
        st('{2|3} × {3|4} = {[[6]]|§}', 'Compléter le dénominateur avec le nombre total de carrés.', 12, '3 lignes de 4 carrés.'),
        st('{6|12} = {1|§}', 'Simplifier la fraction.', 2, '6 est la moitié de 12.'),
        st('{1|2} × {3|5} = {3|§}', 'Calculer la moitié de {3|5}.', 10, 'Multiplier en haut et en bas.')
      ],
      c: "Prendre une fraction d'une fraction, c'est multiplier : les numérateurs entre eux et les dénominateurs entre eux. Aucun dénominateur commun n'est nécessaire."
    },
    n_pyram: {
      t: 'Vider un cône dans un cylindre',
      s: "Un cornet et un verre ont la même ouverture et la même hauteur. Le cornet est un cône, le verre est un cylindre. On remplit le cornet d'eau et on le vide dans le verre.",
      q: 'Combien de cornets faut-il pour remplir le verre ?',
      av: ['3', '2', '4'],
      m: {
        c: "Verser des cornets jusqu'à remplir exactement le verre.",
        s: [['Cornets versés', 0, 4, 1, 1]],
        h: 158,
        d: (v?: any) => {
          const y: any = 134 - (96 * Math.min(v, 3)) / 3,
            E: any = (cx?: any, cy?: any, f?: any, s: any = K[1]) =>
              `<ellipse cx="${cx}" cy="${cy.toFixed(1)}" rx="46" ry="12" fill="${f}" stroke="${s}" stroke-width="2.4"/>`;
          return (
            (v ? `<path d="M194 ${y} V134 A46 12 0 0 0 286 134 V${y}" fill="#A5D8FF"/>` + E(240, y, '#74C0FC') : '') +
            `<path d="M194 38 V134 A46 12 0 0 0 286 134 V38" fill="none" stroke="${K[1]}" stroke-width="3"/>` +
            E(240, 38, 'none') +
            `<path d="M44 38 L90 146 L136 38" fill="${CL[2]}" stroke="${K[2]}" stroke-width="3" stroke-linejoin="round"/>` +
            E(90, 38, '#74C0FC', K[2]) +
            (v > 3 ? tt(240, 18, 'ça déborde', K[4], 15) : '')
          );
        },
        b: (v?: any) => `Verre rempli : <1:${v > 3 ? 'plus que plein' : v === 3 ? 'plein' : v ? `{${v}|3}` : 'vide'}>`,
        ok: (v?: any) => v === 3,
        non: "Le verre n'est pas exactement plein.",
        oui: "Le cornet contient trois fois moins d'eau que le verre."
      },
      e: [
        st('Verre : [[30]] cm² de base × [[10]] cm de hauteur = § cm³', 'Quel est le volume du verre ?', 300, 'aire de la base × hauteur'),
        st('Cornet : {[[300]]|§} cm³', 'Par combien divise-t-on pour obtenir le volume du cornet ?', 3, 'Compter les cornets versés.'),
        st('Le volume du cornet est § cm³', 'Quel est le volume du cornet ?', 100, 'Le tiers de 300')
      ],
      c: "Le volume d'un cône est le tiers du volume du cylindre de même base et de même hauteur. Pour une pyramide, c'est la même chose avec un prisme."
    },
    n_ratio: {
      t: 'Le même goût de grenadine',
      s: "Un verre réussi contient 2 doses de sirop pour 5 doses d'eau. On prépare une carafe avec 6 doses de sirop.",
      q: "Combien de doses d'eau faut-il pour garder le même goût ?",
      av: ['15', '9', '12'],
      m: {
        c: "Ajouter de l'eau jusqu'à retrouver la même couleur que le verre réussi.",
        s: [["Doses d'eau", 3, 20, 1, 9]],
        h: 150,
        d: (v?: any) => {
          const col: any = (r?: any) => `hsl(345 80% ${Math.round(45 + 45 * (1 - r) ** 1.3)}%)`,
            H_: any = (6 + v) * 5;
          return (
            rc(40, 116 - 35, 60, 35, col(2 / 7), 1, 2) +
            `<path d="M40 60 V116 H100 V60" fill="none" stroke="${INK}" stroke-width="3"/>` +
            tt(70, 137, 'verre', K[0], 14) +
            rc(180, 116 - H_ * 0.8, 110, H_ * 0.8, col(6 / (6 + v)), 1, 2) +
            `<path d="M180 8 V116 H290 V8" fill="none" stroke="${INK}" stroke-width="3"/>` +
            tt(235, 137, 'carafe', K[0], 14)
          );
        },
        b: (v?: any) => `Carafe : <4:6 doses de sirop>, <1:${v} doses d'eau>`,
        ok: (v?: any) => v === 15,
        non: "Le goût est différent. Le verre contient 5 doses d'eau pour 2 doses de sirop.",
        oui: "6 et 15, c'est 3 fois le verre réussi."
      },
      e: [
        st('Sirop : [[2]] × § = [[6]]', 'Par combien la quantité de sirop est-elle multipliée ?', 3, 'De 2 à 6 doses.'),
        st('Eau : [[5]] × [[3]] = §', "Combien de doses d'eau faut-il ?", 15, 'Multiplier par le même nombre.'),
        st('En tout, le verre contient [[2]] + [[5]] = § doses', 'Combien de doses le verre contient-il en tout ?', 7, 'Sirop et eau')
      ],
      c: "On dit que le sirop et l'eau sont dans le ratio 2 : 5. On garde ce ratio en multipliant les deux quantités par un même nombre, pas en ajoutant la même quantité."
    },
    n_premiers: {
      t: 'Ranger des dalles en rectangle',
      s: 'On veut poser des dalles carrées pour former un rectangle plein, avec au moins 2 lignes et au moins 2 colonnes.',
      q: 'Est-ce possible avec 13 dalles ?',
      av: ['Non', 'Oui'],
      m: {
        c: 'Choisir un nombre de lignes pour ranger 12 dalles en rectangle, avec 3 lignes ou plus et sans dalle isolée.',
        s: [['Lignes', 2, 5, 1, 2]],
        h: 128,
        d: (v?: any) => {
          const D: any = (x?: any, n?: any, t?: any) => {
            const c: any = Math.floor(n / v),
              r: any = n % v,
              L_: any = c * v;
            return (
              tt(x + 60, 16, t, K[0], 14) +
              PTS(L_, (k?: any) => rc(x + Math.floor(k / v) * 19, 26 + (k % v) * 19, 18, 18, K[1], 1, 2)) +
              PTS(r, (k?: any) => rc(x + c * 19 + 6, 26 + k * 19, 18, 18, K[4], 1, 2))
            );
          };
          return D(24, 12, '12 dalles') + D(190, 13, '13 dalles');
        },
        b: (v?: any) => `${v} lignes. Dalles isolées : <1:${12 % v}> avec 12, <4:${13 % v}> avec 13`,
        ok: (v?: any) => v >= 3 && 12 % v === 0,
        non: 'Avec 12 dalles, il faut au moins 3 lignes et aucune dalle isolée.',
        oui: 'Avec 12 dalles, il y a plusieurs rectangles. Avec 13, il reste toujours une dalle isolée.'
      },
      e: [
        st('12 = [[3]] × §', 'Compléter ce rectangle de 12 dalles.', 4, 'Compter les colonnes.'),
        st('12 = 3 × [[4]] = 3 × 2 × §', 'Décomposer encore 4.', 2, '4 = 2 × 2'),
        st(
          'Le nombre suivant qui ne forme aucun rectangle, après 13, est §',
          'Lequel de ces nombres ne forme aucun rectangle ?',
          ['17', '15', '16'],
          '15 = 3 × 5 et 16 = 4 × 4'
        )
      ],
      c: 'Un nombre premier ne se décompose pas en produit de deux nombres plus grands que 1. Les autres nombres se décomposent en un produit de nombres premiers.'
    },
    n_dbl: {
      t: 'Agrandir un carré',
      s: "Un carré a un côté de _x cm. On allonge un côté de 3 cm et l'autre de 2 cm. Une personne affirme que l'aire devient _x^{2} + 6.",
      q: 'A-t-elle raison ?',
      av: ['Non, il manque des morceaux', 'Oui, car 3 × 2 = 6'],
      m: {
        c: 'Faire varier _x et chercher la valeur pour laquelle les deux bandes orange ont ensemble une aire de 20 cm².',
        s: [['Valeur de x', 1, 7, 1, 2]],
        h: 172,
        d: (v?: any) => {
          const u: any = 16,
            X: any = 90,
            Y: any = 6,
            Z: any = (a?: any, b?: any, w?: any, h?: any, c?: any) => rc(X + a * u, Y + b * u, w * u, h * u, K[c], 0.8, 1);
          let g: any = '';
          for (let k: any = 0; k <= v + 3; k++) g += ln(X + k * u, Y, X + k * u, Y + (v + 2) * u, '#fff', 1);
          for (let k: any = 0; k <= v + 2; k++) g += ln(X, Y + k * u, X + (v + 3) * u, Y + k * u, '#fff', 1);
          return Z(0, 0, v, v, 1) + Z(v, 0, 3, v, 2) + Z(0, v, v, 2, 2) + Z(v, v, 3, 2, 4) + g;
        },
        b: (v?: any) => `Bleu : <1:${v * v}>. Orange : <2:${5 * v}>. Rose : <4:6>. Total : ${(v + 3) * (v + 2)} cm²`,
        ok: (v?: any) => v === 4,
        non: 'Les bandes orange mesurent 3 × _x et 2 × _x.',
        oui: 'Les bandes orange valent 5 × _x. Elles manquaient dans _x^{2} + 6.'
      },
      e: [
        st('Bandes orange : 3_x + 2_x = §_x', 'Combien de _x valent ces deux bandes ?', 5, 'Ajouter les deux nombres.'),
        st('Aire totale : _x^{2} + [[5]]_x + §', 'Quel nombre ajoute le petit rectangle rose ?', 6, '3 × 2'),
        st('(_x + 4)(_x + 1) = _x^{2} + §_x + 4', 'Compléter avec deux autres bandes, de largeur 4 et 1.', 5, '4_x + _x')
      ],
      c: 'Pour développer un produit de deux sommes, on calcule quatre produits : les quatre morceaux du rectangle. Aucun ne doit être oublié.'
    },
    n_nul: {
      t: 'Quand le bénéfice est-il nul ?',
      s: 'Une association vend des gâteaux. Avec _x euros comme prix de vente, son bénéfice est (_x − 2)(8 − _x). À certains prix, elle ne gagne rien.',
      q: 'Combien de prix donnent un bénéfice nul ?',
      av: ['2', '1', 'Aucun'],
      m: {
        c: 'Trouver le plus grand prix qui donne un bénéfice nul.',
        s: [['Prix de vente', 1, 9, 1, 5, '€']],
        h: 190,
        d: (v?: any) => {
          const r: any = rep_({ x0: 0, x1: 10, y0: -8, y1: 10, sy: 2, ux: 25, uy: 17, l: 46, h: 18 }),
            f: any = (x?: any) => (x - 2) * (8 - x),
            P_: any = Array.from({ length: 51 }, (_?: any, k?: any) => 0.9 + (k * 8.2) / 50).map((x?: any) => [r.X(x), r.Y(f(x))]),
            y: any = Math.max(-8, f(v));
          return r.g + trace(P_, 1, K[5], 3) + ln(r.X(v), r.Y(0), r.X(v), r.Y(y), f(v) < 0 ? K[4] : K[3], 5) + ci(r.X(v), r.Y(y), 7, f(v) ? K[2] : K[4]);
        },
        b: (v?: any) => `<1:(${v} − 2)> × <2:(8 − ${v})> = <3:${nf((v - 2) * (8 - v))}>`,
        ok: (v?: any) => v === 8,
        non: "Chercher un prix qui annule l'un des deux facteurs.",
        oui: 'Le facteur 8 − 8 vaut 0, donc tout le produit vaut 0.'
      },
      e: [
        st('[[_x − 2]] = 0 donne _x = §', 'Quel autre prix annule le bénéfice ?', 2, 'Quel nombre moins 2 donne 0 ?'),
        st('[[8 − _x]] = 0 donne _x = §', 'Retrouver le prix trouvé avec le curseur.', 8, '8 − 8 = 0'),
        st('(_x − 5)(_x − 9) = 0 a pour solutions 5 et §', 'Trouver la seconde solution de cette autre équation.', 9, 'Annuler le second facteur.')
      ],
      c: "Un produit est nul quand l'un de ses facteurs est nul. Une équation produit nul se ramène donc à deux équations très simples."
    },
    n_lin: {
      t: 'Payer au kilomètre',
      s: 'Une société de covoiturage fait payer 3 € pour 2 km, sans aucun frais de départ. Le prix est proportionnel à la distance.',
      q: 'Sur le graphique du prix en fonction de la distance, où la droite commence-t-elle ?',
      av: ['Au point (0 ; 0)', 'Au point (0 ; 3)', 'Au point (2 ; 0)'],
      m: {
        c: 'Régler le coefficient pour que la droite passe par le point (2 ; 3).',
        s: [['Coefficient', 0.5, 3, 0.25, 1]],
        h: 206,
        d: (v?: any) => {
          const r: any = rep_({ x0: 0, x1: 6, y0: 0, y1: 9, ux: 36, uy: 19, l: 52, h: 18, xn: 'km', yn: '€' }),
            m: any = Math.min(6, 9 / v);
          return (
            r.g +
            ln(r.X(0), r.Y(0), r.X(m), r.Y(m * v), v === 1.5 ? K[3] : K[1], 4) +
            ci(r.X(2), r.Y(3), 7, K[2]) +
            tt(r.X(2) + 27, r.Y(3) + 16, '(2 ; 3)', K[2], 13) +
            ci(r.X(0), r.Y(0), 6, K[4])
          );
        },
        b: (v?: any) => `Prix = <1:${nf(v)}> × distance. Pour 2 km : <2:${nf(2 * v)} €>`,
        ok: (v?: any) => v === 1.5,
        non: 'La droite ne passe pas par le point orange.',
        oui: "Le coefficient 1,5 est le prix d'un kilomètre."
      },
      e: [
        st('{[[3]]|[[2]]} = §', 'Retrouver le coefficient par le calcul.', 1.5, 'Diviser le prix par la distance.'),
        st('10 km : [[1,5]] × [[10]] = § €', 'Combien coûte un trajet de 10 km ?', 15, 'Multiplier par le coefficient.'),
        st(
          'Avec 5 € de frais de départ, la droite §',
          'Que se passerait-il avec des frais de départ ?',
          ["ne passerait plus par l'origine", "passerait encore par l'origine"],
          'Pour 0 km, on paierait 5 €.'
        )
      ],
      c: "Une situation de proportionnalité se traduit par une fonction linéaire : on multiplie toujours par le même coefficient. Sa droite passe par l'origine."
    },
    n_agr: {
      t: 'Une pizza deux fois plus large',
      s: 'Une pizza de 20 cm de diamètre coûte 6 €. Une pizza de même épaisseur, mais de 40 cm de diamètre, coûte 18 €.',
      q: 'Quelle offre donne le plus de pizza pour son argent ?',
      av: ['La grande', 'La petite', "C'est pareil"],
      m: {
        c: 'Chercher combien de petites pizzas ont la même aire que la grande.',
        s: [['Petites pizzas', 1, 6, 1, 2]],
        h: 160,
        d: (v?: any) => {
          const r: any = 34;
          let s: any = ci(78, 82, 68, '#FFD8A8') + ci(78, 82, 60, '#FFA94D');
          for (let k: any = 0; k < v; k++) {
            const x: any = 196 + (k % 3) * 0 + (k % 2) * 74,
              y: any = 30 + Math.floor(k / 2) * 52;
            s += ci(x, y, 25, '#FFD8A8') + ci(x, y, 21, '#FFA94D');
          }
          return s + tt(78, 88, '40 cm', K[0], 15);
        },
        b: (v?: any) => `Aire de ${PLUR(v, 'petite pizza', 'petites pizzas')} : <1:${nf(v * 314)} cm²>. Grande : <2:${nf(1256)} cm²>`,
        ok: (v?: any) => v === 4,
        non: 'Comparer les deux aires affichées.',
        oui: 'Diamètre × 2, mais aire × 4.'
      },
      e: [
        st('Coefficient des longueurs : {[[40]]|[[20]]} = §', 'Par combien le diamètre est-il multiplié ?', 2, '40 est le double de 20.'),
        st('Coefficient des aires : [[2]] × [[2]] = §', "Par combien l'aire est-elle multipliée ?", 4, 'On agrandit en longueur et en largeur.'),
        st('4 petites pizzas coûtent [[4]] × [[6]] = § €', 'Quel est le prix de 4 petites pizzas ?', 24, 'La grande coûte 18 € pour la même quantité.')
      ],
      c: 'Quand les longueurs sont multipliées par k, les aires sont multipliées par k^{2}, et les volumes par k^{3}. Doubler les dimensions ne double pas la quantité.'
    },
    n_deux: {
      t: 'Deux pièces, trois paris',
      s: "On lance deux pièces. Trois personnes parient : l'une sur « deux piles », l'autre sur « deux faces », la dernière sur « une pile et une face ».",
      q: 'Les trois paris ont-ils la même chance de gagner ?',
      av: ['Non, « une pile et une face » gagne plus souvent', 'Oui, un tiers chacun'],
      m: {
        c: "Avancer dans les lancers jusqu'à voir tous les résultats possibles des deux pièces.",
        s: [['Résultats affichés', 0, 4, 1, 1]],
        h: 158,
        d: (v?: any) =>
          PTS(4, (k?: any) => {
            const y: any = 22 + k * 38,
              a: any = k < 2,
              b: any = k % 2 === 0,
              g: any = (x?: any, t?: any) => ci(x, y, 16, t ? K[1] : K[2]) + tt(x, y + 6, t ? 'P' : 'F', '#fff', 16);
            return k < v
              ? g(90, a) + g(134, b) + tt(235, y + 6, a && b ? 'deux piles' : !a && !b ? 'deux faces' : 'une de chaque', a === b ? K[0] : K[3], 15)
              : '';
          }),
        b: (v?: any) => `Résultats affichés : <1:${v}>`,
        ok: (v?: any) => v === 4,
        non: 'Il manque des résultats : la première pièce peut aussi donner face.',
        oui: 'Il y a 4 résultats, et « une de chaque » apparaît deux fois.'
      },
      e: [
        st('Résultats possibles : [[2]] × [[2]] = §', 'Combien de résultats y a-t-il en tout ?', 4, 'Chaque pièce donne 2 résultats.'),
        st('« Une pile et une face » : {§|4}', 'Combien de résultats conviennent ?', 2, '(pile ; face) et (face ; pile)'),
        st('« Deux piles » : {1|2} × {1|2} = {1|§}', 'Compléter ce calcul de probabilité.', 4, 'Multiplier les dénominateurs.')
      ],
      c: 'Avant de comparer des chances, on liste tous les résultats possibles, avec un arbre ou un tableau. (pile ; face) et (face ; pile) sont deux résultats différents.'
    }
  });
  const V4: any = {
    n_diveucl: { 0: [4], 1: [4] },
    n_symaxe: { 0: [5, 3], 1: [5, 3] },
    n_parallelo: { 0: [0], 1: [4], 2: [4] },
    n_fracmul: { 0: [6], 1: [6] },
    n_pyram: { 1: [3] },
    n_ratio: { 1: [15] },
    n_premiers: { 0: [3] },
    n_nul: { 0: [2], 1: [8] },
    n_agr: { 1: [4] },
    n_deux: { 0: [4], 1: [4] }
  };
  for (const k in V4) for (const i in V4[k]) ACT[k].e[i].v = V4[k][i];
})();
