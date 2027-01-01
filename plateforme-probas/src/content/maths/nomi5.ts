/* Contenu migré depuis Maths en série (src/nomi5.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea } from '../../engine/random';
import { fg, X, N, br } from '../runtime';
import { oN, v4, croise } from '../probas/outils';
import { MN, C } from '../notions/petits';
import { R, nf, pick, shuffle } from './content';
import { ln } from './figures';
import { K, tt, ci } from './film';
import { sum } from './brevet';
/* =================== CINQUIÈME : petits exercices à plusieurs questions =================== */
export const D5: any = (t?: any) => `<div class="don">${t}</div>`,
  S5: any = (f?: any, o?: any, a?: any, b?: any) => oN(f, o ? a : b, [a, b]),
  CP: any = (f?: any, o?: any) => oN(f, o ? '&lt;' : '&gt;', ['&lt;', '&gt;']);
export const dif5: any = (n?: any, a?: any, b?: any) => {
  const L: any = [];
  while (L.length < n) {
    const v: any = R(a, b);
    if (!L.includes(v)) L.push(v);
  }
  return L;
};
export const nx: any = (v?: any) => (v === 1 ? '_x' : v + '_x');
/* droite graduée : n intervalles de a à b, points [lettre, rang] */
export const gradu: any = (a?: any, b?: any, n?: any, pts?: any) => {
  let s: any = ln(22, 60, 296, 60, K[0], 2.5) + '<path d="M296 54L306 60L296 66Z" fill="#2B2A4C"/>';
  const x: any = (i?: any) => 34 + (i * 246) / n;
  for (let i: any = 0; i <= n; i++) {
    const g: any = i === 0 || i === n;
    s += ln(x(i), g ? 50 : 54, x(i), g ? 70 : 66, K[0], 2);
  }
  s += tt(x(0), 90, nf(a), K[0], 15) + tt(x(n), 90, nf(b), K[0], 15);
  for (const [l, i] of pts) s += ci(x(i), 60, 5, K[2]) + tt(x(i), 40, l, K[2], 16);
  return fg(104, s, 'Droite graduée');
};
/* diagramme en barres */
export const barres: any = (E?: any, mx?: any, pas?: any) => {
  let s: any = '';
  const Y: any = (v?: any) => 150 - (v * 120) / mx;
  for (let v: any = 0; v <= mx; v += pas) s += ln(44, Y(v), 310, Y(v), '#D9D5EE', 1.5) + tt(26, Y(v) + 5, nf(v), K[0], 12);
  E.forEach(([n, v]: any, i?: any) => {
    const w: any = 260 / E.length,
      x: any = 50 + i * w;
    s +=
      `<rect x="${x + w * 0.2}" y="${Y(v)}" width="${w * 0.6}" height="${150 - Y(v)}" rx="3" fill="${K[[5, 3, 2, 5, 3][i]]}"/>` +
      tt(x + w / 2, 168, n, K[0], 12.5);
  });
  return fg(176, s + ln(44, 150, 310, 150, K[0], 2), 'Diagramme en barres');
};
{
  const D: any = D5,
    S3: any = S5,
    dif: any = dif5;

  MN(
    'b_divis',
    () => {
      const n: any = pick([132, 234, 312, 156, 228]),
        m: any = pick([145, 235, 325]);
      return [
        `On utilise les critères de divisibilité pour les nombres ${n} et ${m}.`,
        X(
          `Calculer la somme des chiffres de ${n}.`,
          (f?: any) => [`${[...('' + n)].join(' + ')} = ${f(sum([...('' + n)].map(Number)))}`],
          'La somme est divisible par 3, donc le nombre aussi.'
        ),
        C(
          `Par quels nombres ${n} est-il divisible ?`,
          'Par 2 et par 3',
          ['Par 2 et par 5', 'Par 3 et par 5', 'Par 5 et par 10'],
          `${n} se termine par un chiffre pair et la somme de ses chiffres est divisible par 3.`
        ),
        N(`Trouver le plus petit nombre entier à ajouter à ${m} pour obtenir un multiple de 10.`, 5, `${m} + 5 = ${m + 5}, qui se termine par 0.`)
      ];
    },
    () => {
      const g: any = pick([6, 8, 12]),
        a: any = g * pick([5, 7]),
        b: any = g * pick([4, 9]);
      return [
        `Une association a ${a} stylos et ${b} carnets. Elle prépare des lots identiques en utilisant tous les objets.`,
        X(
          'Vérifier que 2 lots sont possibles.',
          (f?: any) => [`{${a}|2} = ${f(a / 2)} stylos par lot`, `{${b}|2} = ${f(b / 2)} carnets par lot`],
          'Les deux quotients sont entiers.'
        ),
        C(
          'À quelle condition un nombre de lots est-il possible ?',
          `Il est un diviseur de ${a} et de ${b}`,
          [`Il est un multiple de ${a} et de ${b}`, `Il est un diviseur de ${a} seulement`, 'Il est un nombre pair'],
          'Il ne doit rester aucun stylo et aucun carnet.'
        ),
        X(
          `L'association prépare ${g} lots. Donner la composition d'un lot.`,
          (f?: any) => [`Stylos : ${f(a / g)}`, `Carnets : ${f(b / g)}`],
          br(`{${a}|${g}} = ${a / g}`, `{${b}|${g}} = ${b / g}`)
        )
      ];
    },
    () => {
      const [p, q, m]: any = pick([
        [6, 8, 24],
        [8, 12, 24],
        [10, 15, 30],
        [12, 18, 36],
        [9, 12, 36]
      ]);
      return [
        `Deux bus partent en même temps du même arrêt à 8 h. Le premier passe toutes les ${p} minutes et le second toutes les ${q} minutes.`,
        X(
          'Donner les trois passages suivants de chaque bus, en minutes après 8 h.',
          (f?: any) => [`Premier bus : ${f(p)} ; ${f(2 * p)} ; ${f(3 * p)}`, `Second bus : ${f(q)} ; ${f(2 * q)} ; ${f(3 * q)}`],
          'On écrit les premiers multiples de chaque nombre.'
        ),
        N('Au bout de combien de minutes les deux bus partent-ils de nouveau en même temps ?', m, `${m} est le plus petit multiple commun à ${p} et ${q}.`),
        N("Compter les départs communs jusqu'à 10 h, sans compter celui de 8 h.", Math.floor(120 / m), `On cherche les multiples de ${m} jusqu'à 120.`),
        C(
          'Que faut-il chercher pour répondre à ce type de problème ?',
          'Un multiple commun aux deux durées',
          ['Un diviseur commun aux deux durées', 'La somme des deux durées', 'La moyenne des deux durées'],
          'Un passage a lieu à chaque multiple de la durée.'
        )
      ];
    }
  );

  MN(
    'b_carres',
    () => {
      const [a, b]: any = dif(2, 4, 11).map((v?: any) => (v === 10 ? 12 : v));
      return [
        "Le carré d'un nombre est le produit de ce nombre par lui-même.",
        X('Calculer des carrés.', (f?: any) => [`${a}^{2} = ${f(a * a)}`, `${b}^{2} = ${f(b * b)}`, `10^{2} = ${f(100)}`], `${a} × ${a} = ${a * a}`),
        X('Calculer des cubes.', (f?: any) => [`2^{3} = ${f(8)}`, `3^{3} = ${f(27)}`], '3 × 3 × 3 = 27'),
        C(
          `Une personne écrit ${a}^{2} = ${2 * a}. Quelle est son erreur ?`,
          'Elle a calculé le double au lieu du carré',
          ['Elle a calculé la moitié', 'Elle a calculé le cube', 'Elle a oublié une unité'],
          `${a}^{2} = ${a} × ${a}`
        )
      ];
    },
    () => {
      const c: any = pick([5, 6, 8, 9, 10, 11, 12]);
      return [
        `Une salle carrée a un côté de ${c} m.`,
        N('Calculer son aire, en m².', c * c, `${c}^{2} = ${c} × ${c} = ${c * c}`),
        N('Une autre salle carrée a une aire de 49 m². Trouver son côté, en mètres.', 7, '7 × 7 = 49'),
        X('Étudier un carré de côté double.', (f?: any) => [`Côté double : ${f(2 * c)} m`, `Aire : ${f(4 * c * c)} m²`], `${2 * c}^{2} = ${4 * c * c}`),
        C(
          "On double le côté d'un carré. Que devient son aire ?",
          'Elle est multipliée par 4',
          ['Elle est multipliée par 2', 'Elle est multipliée par 8', 'Elle augmente de 4 m²'],
          '2 × 2 = 4'
        )
      ];
    },
    () => {
      const n: any = R(5, 9),
        r: any = R(2, 8);
      return [
        `On dispose de ${n * n + r} carreaux carrés identiques. On veut former le plus grand carré possible.`,
        X(
          'Encadrer le nombre de carreaux par deux carrés parfaits.',
          (f?: any) => [`${f(n)}^{2} = ${n * n}`, `${f(n + 1)}^{2} = ${(n + 1) ** 2}`],
          `${n * n + r} est compris entre ${n * n} et ${(n + 1) ** 2}.`
        ),
        N('Donner le nombre de carreaux sur un côté du carré.', n, `Il faudrait ${(n + 1) ** 2} carreaux pour un carré plus grand.`),
        N('Calculer le nombre de carreaux restants.', r, `${n * n + r} − ${n * n} = ${r}`),
        N(
          `Calculer le nombre de carreaux à acheter pour former un carré de ${n + 1} carreaux de côté.`,
          (n + 1) ** 2 - n * n - r,
          `${(n + 1) ** 2} − ${n * n + r} = ${(n + 1) ** 2 - n * n - r}`
        )
      ];
    }
  );

  MN(
    'c_divdec',
    () => {
      const d: any = pick([0.2, 0.4, 0.5, 0.3, 0.6]),
        k: any = R(4, 9),
        n: any = v4(d * k);
      return [
        `On veut calculer {${nf(n)}|${nf(d)}}.`,
        X(
          'Rendre le dénominateur entier.',
          (f?: any) => [`{${nf(n)}|${nf(d)}} = {${f(v4(n * 10))}|${f(v4(d * 10))}}`],
          'On multiplie le numérateur et le dénominateur par 10.'
        ),
        N('Calculer le quotient.', k, `{${nf(v4(n * 10))}|${nf(v4(d * 10))}} = ${k}`),
        X('Vérifier avec une multiplication.', (f?: any) => [`${k} × ${nf(d)} = ${f(n)}`], 'On retrouve le numérateur de départ.')
      ];
    },
    () => {
      const v: any = pick([1.5, 2.4, 3.6]),
        g: any = pick([0.2, 0.3]),
        n: any = v4(v / g);
      return [
        `Un bidon contient ${nf(v)} L de sirop. On le verse dans des flacons de ${nf(g)} L.`,
        X(
          'Écrire le quotient avec un dénominateur entier.',
          (f?: any) => [`{${nf(v)}|${nf(g)}} = {${f(v4(v * 10))}|${f(v4(g * 10))}}`],
          'On multiplie les deux nombres par 10.'
        ),
        N(
          'Calculer le nombre de flacons complets.',
          Math.floor(n),
          n % 1 ? `Le quotient est ${nf(n)}. On garde l'entier inférieur.` : `Le quotient est ${nf(n)}.`
        ),
        C(
          'Pourquoi le résultat est-il plus grand que le volume de départ ?',
          'On divise par un nombre plus petit que 1',
          ['On a fait une erreur', 'On divise par un nombre plus grand que 1', 'On a multiplié par la contenance'],
          "Un flacon contient moins d'un litre : il en faut plus que le nombre de litres."
        )
      ];
    },
    () => {
      const p: any = pick([12, 16, 18]),
        q: any = pick([0.5, 1.5]);
      return [
        `Un morceau de fromage de ${nf(q)} kg coûte ${nf(p * q)} €. Un autre fromage coûte ${nf(p + 1.5)} € le kilogramme.`,
        X(
          'Écrire le prix au kilogramme du premier fromage avec un dénominateur entier.',
          (f?: any) => [`{${nf(p * q)}|${nf(q)}} = {${f(p * q * 10)}|${f(q * 10)}}`],
          'On multiplie les deux nombres par 10.'
        ),
        N('Calculer ce prix, en euros par kilogramme.', p, `Le quotient est égal à ${p}.`),
        N("Calculer l'écart entre les prix au kilogramme, en euros.", 1.5, `${nf(p + 1.5)} − ${p} = 1,5`),
        N(`Calculer la masse du premier fromage achetée avec ${p * 2} €, en kg.`, 2, `{${p * 2}|${p}} = 2`)
      ];
    }
  );

  MN(
    'b_compdec',
    () => {
      const a: any = R(2, 8),
        x: any = R(2, 4),
        y: any = R(6, 9);
      return [
        'Il faut comparer des nombres décimaux positifs et négatifs.',
        X(
          'Compléter avec &lt; ou &gt;.',
          (f?: any) =>
            shuffle([
              [v4(a + x / 10), v4(a + y / 100)],
              [-a - 2, -a],
              [-y, x]
            ]).map(([u, v]: any) => `${nf(u)} ${CP(f, u < v)} ${nf(v)}`),
          br('On compare les dixièmes avant les centièmes.', 'De deux nombres négatifs, le plus petit est celui qui a la plus grande distance à zéro.')
        ),
        C(
          `Quel nombre est compris entre ${a},${x} et ${a},${x + 1} ?`,
          `${a},${x}7`,
          [`${a},0${x}`, `${a},${x + 1}2`, `${a + 1},${x}`],
          `${a},${x} = ${a},${x}0 et ${a},${x + 1} = ${a},${x + 1}0`
        ),
        X('Donner la distance à zéro.', (f?: any) => [`Pour −${a} : ${f(a)}`, `Pour ${y} : ${f(y)}`], "C'est le nombre sans son signe.")
      ];
    },
    () => {
      const a: any = R(2, 5),
        L: any = shuffle([-a - 0.5, -a, -a + 0.3, a - 1.6, a + 0.2].map(v4)),
        O: any = [...L].sort((x?: any, y?: any) => x - y);
      return [
        `On donne cinq nombres :${D(L.map((v?: any) => nf(v)).join(' ; '))}`,
        X(
          "Ranger ces nombres dans l'ordre croissant.",
          (f?: any) => [
            O.slice(0, 3)
              .map((v?: any) => f(v))
              .join(' &lt; '),
            '&lt; ' +
              O.slice(3)
                .map((v?: any) => f(v))
                .join(' &lt; ')
          ],
          'Les nombres négatifs sont placés avant les nombres positifs.'
        ),
        N(
          'Trouver le nombre qui a la plus petite distance à zéro.',
          [...L].sort((x?: any, y?: any) => Math.abs(x) - Math.abs(y))[0],
          'On compare les nombres sans leur signe.'
        ),
        C(
          `Quel nombre entier vient juste avant −${a} sur une droite graduée ?`,
          `−${a + 1}`,
          [`−${a - 1}`, `${a}`, `${a + 1}`],
          'Il est à gauche, donc plus petit.'
        )
      ];
    },
    () => {
      const o: any = R(0, 3) / 10;
      return [
        `Voici la température minimale relevée dans quatre stations de montagne.${croise(['A', 'B', 'C', 'D'], [['°C', nf(v4(-4.5 - o)), nf(v4(-4.05 - o)), nf(1.2), nf(v4(-7.3 + o))]], 'Station')}`,
        X(
          'Trouver les stations extrêmes.',
          (f?: any) => {
            const S_: any = ['A', 'B', 'C', 'D'];
            return [`La plus froide : ${oN(f, 'D', S_)}`, `La moins froide : ${oN(f, 'C', S_)}`];
          },
          'La plus froide a la température la plus petite.'
        ),
        C(
          'Comment comparer les stations A et B ?',
          'La station A est plus froide, car sa température est plus éloignée de zéro',
          [
            'La station B est plus froide, car sa température a plus de chiffres',
            'La station A est moins froide, car sa température est plus grande',
            'Les deux températures sont égales'
          ],
          'On compare les distances à zéro.'
        ),
        X(
          'Encadrer la température de la station A par deux entiers qui se suivent.',
          (f?: any) => [`${f(-5)} &lt; ${nf(v4(-4.5 - o))} &lt; ${f(-4)}`],
          'Le plus petit entier est à gauche.'
        )
      ];
    }
  );

  MN(
    'rel_add',
    () => {
      const a: any = R(6, 12),
        b: any = R(2, a - 1),
        c: any = R(2, 9);
      return [
        'Il faut calculer avec des nombres relatifs.',
        X(
          'Calculer des sommes.',
          (f?: any) => [`(−${a}) + ${b} = ${f(b - a)}`, `(−${a}) + (−${c}) = ${f(-a - c)}`, `${a} + (−${b}) = ${f(a - b)}`],
          'Mêmes signes : on ajoute les distances à zéro. Signes contraires : on les soustrait.'
        ),
        X(
          'Transformer une soustraction en addition, puis calculer.',
          (f?: any) => [`${b} − (−${c}) = ${b} + ${f(c)} = ${f(b + c)}`],
          "Soustraire un nombre, c'est ajouter son opposé."
        ),
        X('Donner des opposés.', (f?: any) => [`Opposé de −${a} : ${f(a)}`, `Opposé de ${c} : ${f(-c)}`], 'Deux nombres opposés ont une somme nulle.')
      ];
    },
    () => {
      const t: any = R(-6, -2),
        m: any = R(9, 14),
        s: any = R(3, 8);
      return [
        `Au lever du jour, la température est de ${nf(t)} °C. Elle augmente de ${m} °C jusqu'à midi, puis baisse de ${s} °C jusqu'au soir.`,
        N('Calculer la température à midi, en °C.', t + m, `${nf(t)} + ${m} = ${nf(t + m)}`),
        N('Calculer la température du soir, en °C.', t + m - s, `${nf(t + m)} − ${s} = ${nf(t + m - s)}`),
        X('Calculer la variation entre le lever du jour et le soir.', (f?: any) => [`${m} − ${s} = ${f(m - s)} °C`], 'Il y a une hausse, puis une baisse.'),
        C(
          `Quel calcul donne l'écart entre ${m} °C et ${nf(t)} °C ?`,
          `${m} − (${nf(t)})`,
          [`${m} + (${nf(t)})`, `${nf(t)} − ${m}`, `${m} − ${-t}`],
          'Écart = plus grande valeur − plus petite valeur'
        )
      ];
    },
    () => {
      const [a, b, c, d]: any = [R(3, 9), R(10, 15), R(2, 8), R(4, 9)];
      return [
        `Pendant un jeu, un joueur gagne ou perd des points. Voici ses résultats : +${b} ; −${a} ; +${c} ; −${d}.`,
        X(
          'Regrouper les points gagnés et les points perdus.',
          (f?: any) => [`Points gagnés : ${b} + ${c} = ${f(b + c)}`, `Points perdus : ${a} + ${d} = ${f(a + d)}`],
          'On additionne les nombres de même signe.'
        ),
        N('Calculer le score final.', b + c - a - d, `${b + c} − ${a + d} = ${nf(b + c - a - d)}`),
        N('Un autre joueur a −7 points. Il termine à 5 points. Calculer le nombre de points gagnés à la dernière manche.', 12, '5 − (−7) = 5 + 7 = 12'),
        C(
          'Une personne calcule −7 + 5 = −12. Quelle est son erreur ?',
          'Elle ajoute les distances à zéro alors que les signes sont contraires',
          ['Elle oublie le signe −', 'Elle devait multiplier les nombres', 'Elle devait trouver 12'],
          '7 − 5 = 2 et le résultat est négatif : −7 + 5 = −2'
        )
      ];
    }
  );

  MN(
    'b_repere',
    () => {
      const x: any = R(1, 4),
        y: any = R(1, 4);
      return [
        `Dans un repère du plan, le point A a pour coordonnées (${x} ; −${y}).`,
        X(
          "Donner l'abscisse et l'ordonnée de A.",
          (f?: any) => [`Abscisse : ${f(x)}`, `Ordonnée : ${f(-y)}`],
          "Le premier nombre est l'abscisse, le second est l'ordonnée."
        ),
        X(
          "Décrire le déplacement de l'origine jusqu'à A.",
          (f?: any) => [`${x} vers la ${oN(f, 'droite', ['droite', 'gauche'])}, puis ${y} vers le ${oN(f, 'bas', ['haut', 'bas'])}`],
          'Une abscisse positive est à droite. Une ordonnée négative est en bas.'
        ),
        C(
          "Quel point est situé sur l'axe des ordonnées ?",
          `B(0 ; ${y})`,
          [`C(${y} ; 0)`, `E(${x} ; ${x})`, `F(−${x} ; ${y})`],
          'Son abscisse est égale à zéro.'
        )
      ];
    },
    () => {
      const a: any = R(1, 3),
        b: any = R(1, 3),
        L: any = R(4, 6),
        h: any = b + R(1, 3);
      return [
        `Dans un repère, on place A(−${a} ; −${b}), B(${L - a} ; −${b}) et C(${L - a} ; ${h - b}). On veut un point D pour que ABCD soit un rectangle.`,
        X('Donner les coordonnées de D.', (f?: any) => [`(${f(-a)} ; ${f(h - b)})`], 'D a la même abscisse que A et la même ordonnée que C.'),
        X(
          'Calculer les dimensions du rectangle.',
          (f?: any) => [`AB = ${f(L)} unités`, `BC = ${f(h)} unités`],
          br(`${L - a} − (−${a}) = ${L}`, `${h - b} − (−${b}) = ${h}`)
        ),
        N("Calculer l'aire du rectangle, en unités d'aire.", L * h, `${L} × ${h} = ${L * h}`)
      ];
    },
    () => {
      const x: any = R(1, 3),
        y: any = R(1, 3);
      return [
        `Un drone est au point (−${x} ; ${y}) d'un plan. Chaque unité représente 10 m. Il avance de 5 unités vers la droite, puis de ${y + 2} unités vers le bas.`,
        X(
          'Donner la position du drone après chaque déplacement.',
          (f?: any) => [`Première étape : (${f(5 - x)} ; ${f(y)})`, `Seconde étape : (${f(5 - x)} ; ${f(-2)})`],
          br(`−${x} + 5 = ${5 - x}`, `${y} − ${y + 2} = −2`)
        ),
        N('Calculer la distance totale parcourue, en mètres.', 10 * (y + 7), `(5 + ${y + 2}) × 10 = ${10 * (y + 7)}`),
        X(
          'Décrire le retour au point de départ.',
          (f?: any) => [`${f(y + 2)} unités vers le haut, puis ${f(5)} unités vers la gauche`],
          'On fait les déplacements contraires.'
        ),
        C(
          `Une personne place le point (−${x} ; ${y + 3}) à l'endroit du point (${y + 3} ; −${x}). Quelle est son erreur ?`,
          "Elle a échangé l'abscisse et l'ordonnée",
          ['Elle a oublié un signe', 'Elle a mal compté les unités', 'Elle a choisi une mauvaise origine'],
          "La première coordonnée se lit sur l'axe horizontal."
        )
      ];
    }
  );

  MN(
    'b_ecritures',
    () => {
      const n: any = pick([7, 13, 37, 43, 61]),
        [a, b, d]: any = pick([
          [1, 4, 0.25],
          [3, 4, 0.75],
          [1, 5, 0.2],
          [2, 5, 0.4]
        ]);
      return [
        'Un même nombre peut avoir plusieurs écritures.',
        X(
          `Donner deux autres écritures de ${n} %.`,
          (f?: any) => [`Fraction : {${f(n)}|100}`, `Écriture décimale : ${f(n / 100)}`],
          `${n} % signifie ${n} centièmes.`
        ),
        X(
          `Donner deux autres écritures de {${a}|${b}}.`,
          (f?: any) => [`Écriture décimale : ${f(d)}`, `Pourcentage : ${f(d * 100)} %`],
          `{${a}|${b}} = {${d * 100}|100}`
        ),
        C('Quelle écriture est égale à 0,3 ?', '30 %', ['3 %', '0,3 %', '{1|3}'], '0,3 = 0,30 = {30|100}')
      ];
    },
    () => {
      const b: any = pick([20, 25, 50]),
        a: any = R(3, 19),
        p: any = (a * 100) / b;
      return [
        `Dans un sachet de ${b} bonbons, ${a} sont à la fraise.`,
        X(
          'Écrire la part de bonbons à la fraise sous trois formes.',
          (f?: any) => [`Fraction : {${f(a)}|${f(b)}}`, `Écriture décimale : ${f(a / b)}`, `Pourcentage : ${f(p)} %`],
          `{${a}|${b}} = {${p}|100}`
        ),
        N('Calculer le pourcentage des autres bonbons.', 100 - p, `100 − ${p} = ${100 - p}`),
        C('Quelle fraction décimale est égale à 0,08 ?', '{8|100}', ['{8|10}', '{8|1 000}', '{1|8}'], '0,08 se lit « huit centièmes ».')
      ];
    },
    () => {
      const [A, B, C_, v]: any = pick([
        ['{2|5}', 38, 0.42, 40],
        ['{1|4}', 23, 0.27, 25],
        ['{3|5}', 58, 0.62, 60]
      ]);
      return [
        `Trois classes ont voté pour une sortie au zoo. Part des votes favorables : ${A} en classe A, ${B} % en classe B et ${nf(C_)} en classe C.`,
        X(
          'Écrire deux parts en pourcentage.',
          (f?: any) => [`Classe A : ${f(v)} %`, `Classe C : ${f(Math.round(C_ * 100))} %`],
          'On écrit chaque nombre avec le dénominateur 100.'
        ),
        X(
          'Trouver la classe la plus favorable et la classe la moins favorable.',
          (f?: any) => {
            const Z: any = ['A', 'B', 'C'];
            return [`La plus favorable : ${oN(f, 'C', Z)}`, `La moins favorable : ${oN(f, 'B', Z)}`];
          },
          'On compare les trois pourcentages.'
        ),
        N('La classe A compte 20 élèves. Calculer le nombre de votes favorables.', v / 5, `${A} × 20 = ${v / 5}`)
      ];
    }
  );

  MN(
    'substitution',
    () => {
      const a: any = R(3, 8),
        b: any = R(2, 9),
        x: any = R(2, 6);
      return [
        `On considère l'expression A = ${a}_x + ${b}.`,
        X(`Calculer A pour _x = ${x}.`, (f?: any) => [`${a} × ${f(x)} + ${b} = ${f(a * x + b)}`], 'On remplace la lettre par sa valeur.'),
        X(
          'Calculer A pour deux autres valeurs.',
          (f?: any) => [`Pour _x = 0 : ${f(b)}`, `Pour _x = 10 : ${f(10 * a + b)}`],
          `${a} × 10 + ${b} = ${10 * a + b}`
        ),
        C(`Que signifie ${a}_x ?`, `${a} × _x`, [`${a} + _x`, `_x − ${a}`, `_x^{${a}}`], 'Le signe × est sous-entendu entre un nombre et une lettre.')
      ];
    },
    () => {
      const [x, y]: any = dif(2, 2, 6),
        a: any = R(2, 4),
        b: any = R(2, 4);
      return [
        `On donne _x = ${x} et _y = ${y}.`,
        X(
          'Calculer deux expressions.',
          (f?: any) => [`${a}_x + ${b}_y = ${f(a * x + b * y)}`, `_x_y = ${f(x * y)}`],
          br(`${a} × ${x} + ${b} × ${y} = ${a * x + b * y}`, `${x} × ${y} = ${x * y}`)
        ),
        X(
          'Calculer une expression avec un carré.',
          (f?: any) => [`_x^{2} = ${f(x * x)}`, `${a}_x^{2} = ${f(a * x * x)}`],
          `Le carré est prioritaire : ${a} × ${x * x} = ${a * x * x}`
        ),
        C(
          `Une personne calcule ${a}_x^{2} en faisant (${a} × ${x})^{2}. Quelle est son erreur ?`,
          'Le carré porte seulement sur _x',
          [`Il fallait ajouter ${a}`, 'Il fallait doubler le résultat', 'Il fallait remplacer _x par _y'],
          'On calcule le carré avant la multiplication.'
        )
      ];
    },
    () => {
      const p: any = R(8, 12),
        e: any = R(3, 6),
        n: any = R(3, 6);
      return [
        `Une piscine vend des entrées adultes à ${p} € et des entrées enfants à ${e} €. On note _a le nombre d'adultes et _e le nombre d'enfants.`,
        C(
          'Quelle expression donne le prix total, en euros ?',
          `${p}_a + ${e}_e`,
          [`${p + e}_a_e`, `${p} + _a + ${e} + _e`, `${e}_a + ${p}_e`],
          "On multiplie chaque nombre de personnes par le prix d'une entrée."
        ),
        N(`Calculer le prix pour 2 adultes et ${n} enfants, en euros.`, 2 * p + n * e, `2 × ${p} + ${n} × ${e} = ${2 * p + n * e}`),
        N(
          `Un adulte vient avec des enfants. Il paie ${p + 4 * e} €. Calculer le nombre d'enfants.`,
          4,
          `${p + 4 * e} − ${p} = ${4 * e} et {${4 * e}|${e}} = 4`
        ),
        N(
          'Une réduction de 5 € est accordée à un groupe de 3 adultes et 10 enfants. Calculer le prix payé, en euros.',
          3 * p + 10 * e - 5,
          `3 × ${p} + 10 × ${e} − 5 = ${3 * p + 10 * e - 5}`
        )
      ];
    }
  );

  MN(
    'c_eq5',
    () => {
      const a: any = R(3, 9),
        x: any = R(4, 12),
        k: any = R(2, 8);
      return [
        "Résoudre une équation, c'est trouver toutes les valeurs de la lettre qui rendent l'égalité vraie.",
        X(
          `Tester des nombres dans l'équation _x + ${a} = ${x + a}.`,
          (f?: any) => [`Pour ${x - 1} : ${x - 1} + ${a} = ${f(x - 1 + a)}`, `Pour ${x} : ${x} + ${a} = ${f(x + a)}`],
          'La solution est le nombre qui donne une égalité vraie.'
        ),
        X(
          'Résoudre deux équations.',
          (f?: any) => [`_x − ${a} = ${k}, donc _x = ${f(k + a)}`, `${k}_x = ${k * 5}, donc _x = ${f(5)}`],
          'On fait la même opération aux deux membres.'
        ),
        C(
          `Quelle opération permet de résoudre ${k}_x = ${k * 9} ?`,
          `Diviser les deux membres par ${k}`,
          [`Soustraire ${k} aux deux membres`, `Multiplier les deux membres par ${k}`, `Ajouter ${k} aux deux membres`],
          `_x est multiplié par ${k} : on fait l'opération contraire.`
        )
      ];
    },
    () => {
      const a: any = R(2, 6),
        x: any = R(3, 9),
        b: any = R(2, 12);
      return [
        `On veut résoudre l'équation ${a}_x + ${b} = ${a * x + b}.`,
        X('Isoler le terme en _x.', (f?: any) => [`${a}_x = ${a * x + b} − ${f(b)}`, `${a}_x = ${f(a * x)}`], `On soustrait ${b} aux deux membres.`),
        N('Calculer _x.', x, `{${a * x}|${a}} = ${x}`),
        X('Vérifier la solution.', (f?: any) => [`${a} × ${x} + ${b} = ${f(a * x + b)}`], 'On retrouve le second membre.')
      ];
    },
    () => {
      const c: any = R(6, 9),
        n: any = R(3, 5),
        s: any = R(5, 15);
      return [
        `Une personne achète ${n} cahiers au même prix et un classeur à ${c} €. Elle paie ${2 * n + c} €. On note _x le prix d'un cahier, en euros.`,
        C(
          'Quelle équation traduit la situation ?',
          `${n}_x + ${c} = ${2 * n + c}`,
          [`${c}_x + ${n} = ${2 * n + c}`, `_x + ${n} + ${c} = ${2 * n + c}`, `${n}_x − ${c} = ${2 * n + c}`],
          'Prix des cahiers + prix du classeur = prix total'
        ),
        X("Résoudre l'équation.", (f?: any) => [`${n}_x = ${f(2 * n)}`, `_x = ${f(2)}`], `${2 * n + c} − ${c} = ${2 * n}`),
        N(
          `Un rectangle a une longueur de ${s} cm et un périmètre de ${2 * s + 8} cm. Calculer sa largeur, en cm.`,
          4,
          `2 × largeur = ${2 * s + 8} − ${2 * s} = 8, donc la largeur mesure 4 cm.`
        ),
        N(`Trouver le nombre dont le triple, augmenté de 5, est égal à ${3 * s + 5}.`, s, `3_x = ${3 * s}, donc _x = ${s}`)
      ];
    }
  );

  const sec: any = () =>
    fg(
      170,
      ln(30, 50, 290, 50, K[5], 3) +
        ln(30, 120, 290, 120, K[5], 3) +
        ln(108, 160, 216, 10, K[0], 3) +
        tt(280, 42, '(d)', K[5], 14) +
        tt(280, 112, '(e)', K[5], 14) +
        tt(214, 70, '1', K[2], 16) +
        tt(160, 70, '2', K[2], 16) +
        tt(118, 110, '3', K[3], 16) +
        tt(166, 110, '4', K[3], 16),
      'Une sécante coupe les droites (d) et (e)'
    );
  MN(
    'n_parall',
    () => {
      const g: any = R(48, 58);
      return [
        [`Les droites (d) et (e) sont parallèles. L'angle 2 mesure ${g}°.`, sec()],
        C(
          "Comment s'appellent les angles 2 et 4 ?",
          'Des angles alternes internes',
          ['Des angles correspondants', 'Des angles opposés par le sommet', 'Des angles droits'],
          "Ils sont entre les deux droites, de part et d'autre de la sécante."
        ),
        N("Donner la mesure de l'angle 4, en degrés.", g, 'Les droites sont parallèles, donc les angles alternes internes sont égaux.'),
        N("Calculer la mesure de l'angle 1, en degrés.", 180 - g, `Les angles 1 et 2 forment un angle plat : 180 − ${g} = ${180 - g}`)
      ];
    },
    () => {
      const g: any = R(47, 57),
        o: any = alea() < 0.5,
        h: any = o ? g : g + pick([2, 3]);
      return [
        [`On ne sait pas si les droites (d) et (e) sont parallèles. L'angle 2 mesure ${g}° et l'angle 3 mesure ${180 - h}°.`, sec()],
        N("Calculer la mesure de l'angle 4, en degrés.", h, `Les angles 3 et 4 forment un angle plat : 180 − ${180 - h} = ${h}`),
        X(
          'Comparer les angles alternes internes 2 et 4, puis conclure.',
          (f?: any) => [`Les angles 2 et 4 sont ${S3(f, o, 'égaux', 'différents')}.`, `Les droites (d) et (e) ${S3(f, o, 'sont', 'ne sont pas')} parallèles.`],
          'Deux droites sont parallèles quand les angles alternes internes sont égaux.'
        ),
        C(
          'Quelle propriété permet de conclure ?',
          'La réciproque de la propriété des angles alternes internes',
          ["La somme des angles d'un triangle", "L'égalité des angles opposés par le sommet", "L'inégalité triangulaire"],
          'On part des angles pour conclure sur les droites.'
        )
      ];
    },
    () => {
      const a: any = R(40, 60),
        b: any = R(50, 75);
      return [
        `Dans un triangle ABC, l'angle B mesure ${a}° et l'angle C mesure ${b}°. On trace la droite parallèle à (BC) qui passe par A.`,
        C(
          "Un angle formé par (AB) et cette parallèle est égal à l'angle B. Pourquoi ?",
          'Ce sont des angles alternes internes',
          ['Ce sont des angles droits', 'Le triangle est isocèle', 'Ce sont des angles opposés par le sommet'],
          '(AB) est une sécante aux deux droites parallèles.'
        ),
        X(
          'Donner les angles formés au point A, de chaque côté du triangle.',
          (f?: any) => [`Du côté de B : ${f(a)}°`, `Du côté de C : ${f(b)}°`],
          'On utilise les deux sécantes (AB) et (AC).'
        ),
        N("Calculer l'angle A du triangle, en degrés.", 180 - a - b, `Les trois angles en A forment un angle plat : 180 − ${a} − ${b} = ${180 - a - b}`),
        N('Calculer la somme des trois angles du triangle, en degrés.', 180, `${180 - a - b} + ${a} + ${b} = 180`)
      ];
    }
  );

  MN(
    'b_somang',
    () => {
      const a: any = R(40, 70),
        b: any = R(45, 80),
        c: any = R(25, 65);
      return [
        "La somme des angles d'un triangle est égale à 180°.",
        N(`Un triangle a deux angles de ${a}° et ${b}°. Calculer le troisième angle, en degrés.`, 180 - a - b, `180 − ${a} − ${b} = ${180 - a - b}`),
        N(`Un triangle rectangle a un angle de ${c}°. Calculer l'autre angle aigu, en degrés.`, 90 - c, `180 − 90 − ${c} = ${90 - c}`),
        C("Quels angles peuvent être ceux d'un triangle ?", '50°, 60° et 70°', ['50°, 60° et 80°', '90°, 90° et 10°', '40°, 40° et 40°'], '50 + 60 + 70 = 180')
      ];
    },
    () => {
      const s: any = 2 * pick([...Array(29)].map((_?: any, i?: any) => i + 15).filter((v?: any) => v !== 30)),
        b: any = R(35, 75);
      return [
        'Dans un triangle isocèle, les deux angles à la base sont égaux.',
        X(
          `Un triangle isocèle a un angle au sommet principal de ${s}°.`,
          (f?: any) => [`Somme des angles à la base : ${f(180 - s)}°`, `Chaque angle à la base : ${f(90 - s / 2)}°`],
          `{180 − ${s}|2} = ${90 - s / 2}`
        ),
        N(
          `Un autre triangle isocèle a des angles à la base de ${b}°. Calculer l'angle au sommet principal, en degrés.`,
          180 - 2 * b,
          `180 − 2 × ${b} = ${180 - 2 * b}`
        ),
        C(
          "Quelle est la nature d'un triangle isocèle qui a un angle de 60° ?",
          'Équilatéral',
          ['Rectangle', 'Aplati', 'Isocèle, mais pas équilatéral'],
          'Les trois angles mesurent alors 60°.'
        )
      ];
    },
    () => {
      const a: any = pick([20, 24, 32, 36]);
      return [
        `Un cerf-volant ABCD est formé de deux triangles collés par leur côté commun [BD]. Le triangle ABD est isocèle en A et son angle A mesure ${2 * a}°. Le triangle BCD est équilatéral.`,
        X(
          'Calculer les angles à la base du triangle ABD.',
          (f?: any) => [`Angle en B : ${f(90 - a)}°`, `Angle en D : ${f(90 - a)}°`],
          `{180 − ${2 * a}|2} = ${90 - a}`
        ),
        X('Donner la mesure de chaque angle du triangle BCD.', (f?: any) => [`Chaque angle : ${f(60)}°`], '{180|3} = 60'),
        N("Calculer l'angle ABC du cerf-volant, en degrés.", 150 - a, `${90 - a} + 60 = ${150 - a}`),
        N('Calculer la somme des quatre angles du cerf-volant, en degrés.', 360, 'Il est formé de deux triangles : 2 × 180 = 360')
      ];
    }
  );

  MN(
    'c_ineg',
    () => {
      const a: any = R(3, 6),
        b: any = R(5, 8),
        g: any = a + b + R(1, 4);
      return [
        `On essaie de construire un triangle avec des côtés de ${a} cm, ${b} cm et ${g} cm.`,
        X(
          'Comparer le plus grand côté à la somme des deux autres.',
          (f?: any) => [`Somme : ${f(a + b)} cm`, `Plus grand côté : ${f(g)} cm`],
          `${a} + ${b} = ${a + b}`
        ),
        C(
          'Que peut-on conclure ?',
          "Le triangle n'existe pas",
          ['Le triangle existe', 'Le triangle est aplati', 'Le triangle est équilatéral'],
          'Le plus grand côté est plus long que la somme des deux autres.'
        ),
        N(
          `On garde les côtés de ${a} cm et ${b} cm. Trouver la plus grande longueur entière possible pour le troisième côté, en cm.`,
          a + b - 1,
          `Il doit être plus petit que ${a + b} cm.`
        )
      ];
    },
    () => {
      const T_: any = ['hauteur', 'médiane', 'médiatrice'],
        c: any = R(3, 7) * 2,
        h: any = R(3, 6);
      return [
        `Dans un triangle ABC, le côté [BC] mesure ${c} cm. La hauteur qui passe par A mesure ${h} cm.`,
        X(
          'Associer chaque droite à son nom.',
          (f?: any) => [
            `Elle passe par A et est perpendiculaire à (BC) : ${oN(f, T_[0], T_)}`,
            `Elle passe par A et par le milieu de [BC] : ${oN(f, T_[1], T_)}`,
            `Elle coupe [BC] en son milieu, à angle droit : ${oN(f, T_[2], T_)}`
          ],
          'La médiatrice ne passe pas toujours par un sommet.'
        ),
        N('La médiane qui passe par A coupe [BC] en M. Calculer BM, en cm.', c / 2, `M est le milieu de [BC] : {${c}|2} = ${c / 2}`),
        N("Calculer l'aire du triangle ABC, en cm².", (c * h) / 2, `{${c} × ${h}|2} = ${(c * h) / 2}`)
      ];
    },
    () => {
      const a: any = R(6, 9),
        b: any = R(3, 5);
      return [
        `Un village A est à ${a} km d'un village B. Le village B est à ${b} km d'un village C. On ne connaît pas la distance entre A et C en ligne droite.`,
        X(
          'Donner les distances extrêmes entre A et C.',
          (f?: any) => [`Plus grande distance possible : ${f(a + b)} km`, `Plus petite distance possible : ${f(a - b)} km`],
          'Elles sont obtenues quand les trois villages sont alignés.'
        ),
        C(
          'Que peut-on dire des villages si AC est égale à AB + BC ?',
          'Ils sont alignés, avec B entre A et C',
          ['Ils forment un triangle rectangle', 'Ils sont alignés, avec C entre A et B', 'Cette situation est impossible'],
          'Le triangle est aplati.'
        ),
        C(
          'Quelle distance AC est possible si les villages forment un vrai triangle ?',
          `${a} km`,
          [`${a + b} km`, `${a + b + 2} km`, `${a - b} km`],
          `AC doit être comprise entre ${a - b} km et ${a + b} km, sans être égale à ces valeurs.`
        )
      ];
    }
  );

  MN(
    'n_parallelo',
    () => {
      const [a, b]: any = [R(5, 9), R(2, 4)],
        g: any = R(50, 80);
      return [
        `ABCD est un parallélogramme. On donne AB = ${a} cm, BC = ${b} cm et l'angle A mesure ${g}°.`,
        X('Donner des longueurs.', (f?: any) => [`CD = ${f(a)} cm`, `AD = ${f(b)} cm`], 'Les côtés opposés ont la même longueur.'),
        N("Donner la mesure de l'angle C, en degrés.", g, 'Les angles opposés sont égaux.'),
        N('Calculer le périmètre, en cm.', 2 * (a + b), `2 × (${a} + ${b}) = ${2 * (a + b)}`)
      ];
    },
    () => {
      const b: any = R(7, 12),
        h: any = R(3, 5),
        c: any = h + 1;
      return [
        `Un parallélogramme ABCD a une base de ${b} cm, un autre côté de ${c} cm et une hauteur de ${h} cm par rapport à la base.`,
        C('Quel calcul donne son aire ?', `${b} × ${h}`, [`${b} × ${c}`, `{${b} × ${h}|2}`, `2 × (${b} + ${c})`], 'Aire = base × hauteur'),
        N('Calculer cette aire, en cm².', b * h, `${b} × ${h} = ${b * h}`),
        N(
          `Ses diagonales se coupent en O. La diagonale [AC] mesure ${b} cm. Calculer AO, en cm.`,
          b / 2,
          `O est le milieu de chaque diagonale : {${b}|2} = ${nf(b / 2)}`
        )
      ];
    },
    () => {
      const L: any = R(10, 14),
        l: any = R(6, 9),
        e: any = R(2, 3),
        A: any = (L - e) * l;
      return [
        `Une pelouse rectangulaire de ${L} m sur ${l} m est traversée par une allée. L'allée est un parallélogramme : sa base de ${e} m est sur la longueur de la pelouse et sa hauteur est égale à la largeur de la pelouse.`,
        N("Calculer l'aire de l'allée, en m².", e * l, `${e} × ${l} = ${e * l}`),
        N("Calculer l'aire de la pelouse restante, en m².", A, `${L} × ${l} − ${e * l} = ${A}`),
        C(
          "On incline davantage l'allée, avec la même base et la même hauteur. Que devient son aire ?",
          'Elle ne change pas',
          ['Elle augmente', 'Elle diminue', 'Elle double'],
          "L'aire dépend seulement de la base et de la hauteur."
        ),
        N(
          'Un sac de graines couvre 20 m². Calculer le nombre de sacs nécessaires pour la pelouse restante.',
          Math.ceil(A / 20),
          `{${A}|20} = ${nf(A / 20)}${A % 20 ? ". On prend l'entier supérieur." : ''}`
        )
      ];
    }
  );

  MN(
    'c_quadpart',
    () => {
      const c: any = R(4, 9),
        Q_: any = ['rectangle', 'losange', 'carré'];
      return [
        'Il faut reconnaître des quadrilatères particuliers.',
        X(
          'Donner le nom le plus précis.',
          (f?: any) => [
            `Quatre angles droits, côtés de 3 cm et 5 cm : ${oN(f, Q_[0], Q_)}`,
            `Quatre côtés égaux, aucun angle droit : ${oN(f, Q_[1], Q_)}`,
            `Quatre côtés égaux et quatre angles droits : ${oN(f, Q_[2], Q_)}`
          ],
          'Un carré est à la fois un rectangle et un losange.'
        ),
        C(
          "Quelle propriété ont les diagonales d'un rectangle ?",
          'Elles ont la même longueur',
          ['Elles sont toujours perpendiculaires', 'Elles sont parallèles', "Elles n'ont aucun point commun"],
          'Elles se coupent aussi en leur milieu.'
        ),
        N(`Un losange a un côté de ${c} cm. Calculer son périmètre, en cm.`, 4 * c, `4 × ${c} = ${4 * c}`)
      ];
    },
    () => {
      const d: any = R(6, 12);
      return [
        `ABCD est un parallélogramme de centre O. On donne AC = ${d} cm et BD = ${d} cm.`,
        C(
          'Que peut-on affirmer sur ABCD ?',
          "C'est un rectangle",
          ["C'est un losange", "C'est un carré", 'Ses quatre côtés sont égaux'],
          "C'est un parallélogramme dont les diagonales ont la même longueur."
        ),
        X('Calculer des longueurs.', (f?: any) => [`OA = ${f(d / 2)} cm`, `OB = ${f(d / 2)} cm`], 'Les diagonales se coupent en leur milieu.'),
        N("Donner la mesure de l'angle ABC, en degrés.", 90, 'Un rectangle a quatre angles droits.'),
        C(
          'Quelle information supplémentaire prouve que ABCD est un carré ?',
          'Ses diagonales sont perpendiculaires',
          ['Ses côtés opposés sont égaux', 'Ses diagonales se coupent en leur milieu', 'Ses angles opposés sont égaux'],
          'Un rectangle dont les diagonales sont perpendiculaires est un carré.'
        )
      ];
    },
    () => {
      const a: any = R(3, 8),
        b: any = a + R(1, 3);
      return [
        `Les diagonales d'un losange mesurent ${2 * a} cm et ${2 * b} cm. Elles partagent le losange en quatre triangles.`,
        C(
          'Quelle est la nature de ces quatre triangles ?',
          'Des triangles rectangles de même taille',
          ['Des triangles équilatéraux', 'Des triangles isocèles de tailles différentes', 'Des triangles rectangles de tailles différentes'],
          'Les diagonales sont perpendiculaires et se coupent en leur milieu.'
        ),
        X(
          "Donner les côtés de l'angle droit d'un triangle, du plus petit au plus grand.",
          (f?: any) => [`${f(a)} cm et ${f(b)} cm`],
          `{${2 * a}|2} = ${a} et {${2 * b}|2} = ${b}`
        ),
        N("Calculer l'aire d'un triangle, en cm².", (a * b) / 2, `{${a} × ${b}|2} = ${nf((a * b) / 2)}`),
        N("Calculer l'aire du losange, en cm².", 2 * a * b, `4 × ${nf((a * b) / 2)} = ${2 * a * b}`)
      ];
    }
  );

  MN(
    'c_symc',
    () => {
      const a: any = R(3, 8),
        l: any = R(4, 9);
      return [
        `B est le symétrique de A par rapport à O. On donne OA = ${a} cm.`,
        X('Calculer des longueurs.', (f?: any) => [`OB = ${f(a)} cm`, `AB = ${f(2 * a)} cm`], 'O est le milieu de [AB].'),
        N(`Un segment [CD] mesure ${l} cm. Donner la longueur de son symétrique, en cm.`, l, 'La symétrie centrale conserve les longueurs.'),
        C(
          'À quel mouvement correspond une symétrie centrale ?',
          "Un demi-tour autour d'un point",
          ["Un pliage le long d'une droite", 'Un glissement', 'Un quart de tour'],
          'La figure tourne de 180°.'
        )
      ];
    },
    () => {
      const L: any = R(5, 9),
        l: any = R(2, 4);
      return [
        `On construit le symétrique d'un rectangle de ${L} cm sur ${l} cm par rapport à un point O placé en dehors du rectangle.`,
        X(
          "Donner les mesures de l'image.",
          (f?: any) => [`Périmètre : ${f(2 * (L + l))} cm`, `Aire : ${f(L * l)} cm²`],
          "L'image a les mêmes dimensions que le rectangle de départ."
        ),
        C(
          "Que peut-on dire d'un côté et de son symétrique ?",
          'Ils sont parallèles et de même longueur',
          ['Ils sont perpendiculaires', 'Ils sont parallèles et de longueurs différentes', 'Ils se coupent au point O'],
          "Le symétrique d'une droite est une droite parallèle."
        ),
        C('Quelle lettre a un centre de symétrie ?', 'N', ['A', 'M', 'T'], 'La lettre N est identique après un demi-tour.')
      ];
    },
    () => {
      const a: any = R(5, 7),
        b: any = R(3, 4);
      return [
        `ABCD est un parallélogramme de centre O. On donne AB = ${a} cm, AD = ${b} cm et OA = 4 cm.`,
        X(
          'Trouver les symétriques par rapport à O.',
          (f?: any) => {
            const P: any = ['A', 'B', 'C', 'D'];
            return [`Symétrique de A : ${oN(f, 'C', P)}`, `Symétrique de B : ${oN(f, 'D', P)}`];
          },
          'O est le milieu des diagonales [AC] et [BD].'
        ),
        X('Calculer des longueurs.', (f?: any) => [`AC = ${f(8)} cm`, `CD = ${f(a)} cm`], 'Le symétrique de [AB] est [CD].'),
        C(
          'Une droite passe par O et coupe le parallélogramme en deux parties. Que peut-on dire de leurs aires ?',
          'Elles sont égales',
          ['La partie qui contient A est plus grande', 'La partie qui contient C est plus grande', 'On ne peut rien dire sans mesurer'],
          "Chaque partie est l'image de l'autre par la symétrie de centre O."
        )
      ];
    }
  );

  MN(
    'c_patron',
    () => {
      const S_: any = ['prisme droit', 'cylindre', 'cube'];
      return [
        'Un patron est une figure plane qui permet de former un solide par pliage.',
        X(
          'Reconnaître le solide à partir des pièces de son patron.',
          (f?: any) => [`Deux disques et un rectangle : ${oN(f, S_[1], S_)}`, `Deux triangles et trois rectangles : ${oN(f, S_[0], S_)}`],
          "On repère d'abord les bases."
        ),
        X("Compter les faces du patron d'un cube.", (f?: any) => [`Nombre de carrés : ${f(6)}`], 'Un cube a six faces carrées.'),
        C(
          'Que représentent les traits en pointillés en perspective cavalière ?',
          'Des arêtes cachées',
          ['Des arêtes plus courtes', 'Des arêtes à couper', 'Des axes de symétrie'],
          'On ne les voit pas quand on regarde le solide.'
        )
      ];
    },
    () => {
      const [a, b, c]: any = pick([
          [3, 4, 5],
          [6, 8, 10],
          [5, 6, 7]
        ]),
        h: any = R(11, 15);
      return [
        `Un prisme droit de ${h} cm de hauteur a pour base un triangle dont les côtés mesurent ${a} cm, ${b} cm et ${c} cm.`,
        X('Compter les faces.', (f?: any) => [`Bases : ${f(2)}`, `Faces rectangulaires : ${f(3)}`], 'Il y a une face rectangulaire par côté de la base.'),
        X(
          'Donner les dimensions de la plus grande face rectangulaire.',
          (f?: any) => [`Largeur : ${f(c)} cm`, `Longueur : ${f(h)} cm`],
          "Un côté est commun avec la base, l'autre est la hauteur du prisme."
        ),
        N(
          "Les trois rectangles du patron, placés côte à côte, forment un grand rectangle. Une dimension est la hauteur du prisme. Calculer l'autre dimension, en cm.",
          a + b + c,
          `Elle est égale au périmètre de la base : ${a} + ${b} + ${c} = ${a + b + c}`
        ),
        N("Calculer l'aire totale des trois rectangles, en cm².", (a + b + c) * h, `${a + b + c} × ${h} = ${(a + b + c) * h}`)
      ];
    },
    () => {
      const r: any = pick([3, 5, 10]),
        h: any = pick([8, 10, 12]);
      return [
        `Une boîte de conserve est un cylindre de rayon ${r} cm et de hauteur ${h} cm. L'étiquette fait tout le tour de la boîte, sur toute la hauteur. On prend 3,14 pour π.`,
        C(
          "Quelle est la forme de l'étiquette dépliée ?",
          'Un rectangle',
          ['Un disque', 'Un triangle', 'Un demi-disque'],
          "La surface courbe d'un cylindre se déplie en rectangle."
        ),
        X(
          "Calculer les dimensions de l'étiquette.",
          (f?: any) => [`Hauteur : ${f(h)} cm`, `Longueur : ${f(v4(6.28 * r))} cm`],
          `La longueur est celle du cercle de base : 2 × 3,14 × ${r} = ${nf(v4(6.28 * r))}`
        ),
        N("Calculer l'aire de l'étiquette, en cm².", v4(6.28 * r * h), `${nf(v4(6.28 * r))} × ${h} = ${nf(v4(6.28 * r * h))}`),
        N("Calculer l'aire d'un couvercle, en cm².", v4(3.14 * r * r), `3,14 × ${r} × ${r} = ${nf(v4(3.14 * r * r))}`)
      ];
    }
  );

  MN(
    'b_convav',
    () => {
      const a: any = R(2, 9),
        b: any = R(2, 9);
      return [
        'Il faut convertir des aires, des volumes et des contenances.',
        X(
          'Convertir des aires.',
          (f?: any) => [`${a} m² = ${f(100 * a)} dm²`, `${b} cm² = ${f(100 * b)} mm²`],
          "Vers l'unité suivante plus petite, on multiplie par 100."
        ),
        X(
          'Convertir des volumes.',
          (f?: any) => [`${a} dm³ = ${f(1000 * a)} cm³`, `${b} m³ = ${f(1000 * b)} L`],
          "Vers l'unité suivante plus petite, on multiplie par 1 000."
        ),
        C('Quelle égalité est vraie ?', '1 dm³ = 1 L', ['1 m³ = 1 L', '1 cm³ = 1 L', '1 m³ = 100 L'], "Un cube de 10 cm d'arête contient 1 litre.")
      ];
    },
    () => {
      const L: any = pick([40, 50, 60]),
        l: any = 20,
        h: any = pick([30, 35]);
      return [
        `Un aquarium mesure ${L} cm de long, ${l} cm de large et ${h} cm de haut.`,
        N('Calculer son volume, en cm³.', L * l * h, `${L} × ${l} × ${h} = ${nf(L * l * h)}`),
        X('Convertir ce volume.', (f?: any) => [`En dm³ : ${f((L * l * h) / 1000)}`, `En litres : ${f((L * l * h) / 1000)}`], '1 000 cm³ = 1 dm³ = 1 L'),
        X("Calculer l'aire du fond.", (f?: any) => [`En cm² : ${f(L * l)}`, `En dm² : ${f((L * l) / 100)}`], '100 cm² = 1 dm²')
      ];
    },
    () => {
      const L: any = pick([8, 10]),
        l: any = pick([4, 5]),
        h: any = pick([1.5, 2]),
        V: any = L * l * h;
      return [
        `Un bassin rectangulaire de ${L} m sur ${l} m est rempli sur une hauteur de ${nf(h)} m. Une pompe vide 10 m³ par heure.`,
        X("Calculer le volume d'eau.", (f?: any) => [`En m³ : ${f(V)}`, `En litres : ${f(V * 1000)}`], `${L} × ${l} × ${nf(h)} = ${V}`),
        N('Calculer la durée nécessaire pour vider le bassin, en heures.', V / 10, `{${V}|10} = ${nf(V / 10)}`),
        N(
          'Le fond est recouvert de carreaux de 100 cm². Calculer le nombre de carreaux.',
          L * l * 100,
          `${L * l} m² = ${nf(L * l * 10000)} cm² et {${nf(L * l * 10000)}|100} = ${nf(L * l * 100)}`
        ),
        C(
          `Une personne écrit ${L * l} m² = ${nf(L * l * 100)} cm². Quelle est son erreur ?`,
          'Elle utilise 1 m² = 100 cm² au lieu de 10 000 cm²',
          ['Elle devait diviser par 100', 'Elle devait multiplier par 1 000', "Elle a confondu l'aire et le périmètre"],
          'Un carré de 1 m de côté mesure 100 cm sur 100 cm.'
        )
      ];
    }
  );

  MN(
    'b_recprop',
    () => {
      const p: any = R(2, 6),
        o: any = alea() < 0.5,
        z: any = 10 * p - (o ? 0 : 4);
      return [
        `Voici le prix de barquettes de framboises.${croise([2, 5, 10], [['Prix (€)', 2 * p, 5 * p, z]], 'Barquettes')}`,
        X(
          'Calculer les quotients prix sur nombre de barquettes.',
          (f?: any) => [`{${2 * p}|2} = ${f(p)}`, `{${5 * p}|5} = ${f(p)}`, `{${z}|10} = ${f(z / 10)}`],
          "On obtient le prix d'une barquette dans chaque cas."
        ),
        X(
          'Conclure.',
          (f?: any) => [
            `Les trois quotients ${S3(f, o, 'sont', 'ne sont pas')} égaux.`,
            `Le prix ${S3(f, o, 'est', "n'est pas")} proportionnel au nombre de barquettes.`
          ],
          'Il faut que tous les quotients soient égaux.'
        ),
        C(
          'Comment reconnaître une situation de proportionnalité sur un graphique ?',
          "Les points sont alignés avec l'origine",
          ['Les points sont alignés, sans autre condition', 'Les points sont tous à la même hauteur', 'Les points forment une courbe'],
          "Les deux conditions sont nécessaires : alignement et passage par l'origine."
        )
      ];
    },
    () => {
      const a: any = R(5, 9),
        b: any = R(2, 3);
      return [
        `Un parc de loisirs demande ${a} € d'entrée, puis ${b} € par activité.`,
        X(
          'Compléter le tableau.',
          (f?: any) => [croise([2, 4, 8], [['Prix (€)', f(a + 2 * b), f(a + 4 * b), f(a + 8 * b)]], 'Activités')],
          `Pour 2 activités : ${a} + 2 × ${b} = ${a + 2 * b}`
        ),
        C(
          "Le prix est-il proportionnel au nombre d'activités ?",
          'Non, car il y a un montant fixe',
          ['Oui, car le prix augmente régulièrement', 'Oui, car chaque activité a le même prix', 'Non, car les activités sont différentes'],
          `Le double de ${a + 2 * b} est ${2 * a + 4 * b}, mais 4 activités coûtent ${a + 4 * b} €.`
        ),
        N(`Calculer le nombre d'activités choisies avec ${a + 10 * b} €.`, 10, `${a + 10 * b} − ${a} = ${10 * b} et {${10 * b}|${b}} = 10`)
      ];
    },
    () => {
      const c: any = R(3, 9);
      return [
        "On étudie le périmètre et l'aire de plusieurs carrés.",
        X(
          'Calculer le périmètre selon le côté.',
          (f?: any) => [croise([1, 2, c + 1], [['Périmètre (cm)', f(4), f(8), f(4 * c + 4)]], 'Côté (cm)')],
          'Périmètre = 4 × côté'
        ),
        X(
          "Calculer l'aire selon le côté.",
          (f?: any) => [croise([1, 2, c + 1], [['Aire (cm²)', f(1), f(4), f((c + 1) ** 2)]], 'Côté (cm)')],
          'Aire = côté × côté'
        ),
        C(
          'Quelle grandeur est proportionnelle au côté ?',
          'Le périmètre seulement',
          ["L'aire seulement", "Le périmètre et l'aire", 'Aucune des deux'],
          'Les quotients périmètre sur côté sont tous égaux à 4.'
        ),
        C(
          'Un enfant mesure 80 cm à 1 an. Peut-on prévoir sa taille à 5 ans par proportionnalité ?',
          "Non, car la taille n'est pas proportionnelle à l'âge",
          ['Oui, il mesurera 400 cm', 'Oui, il mesurera 85 cm', 'Oui, car il grandit chaque année'],
          'Un enfant ne grandit pas de 80 cm chaque année.'
        )
      ];
    }
  );

  MN(
    'pourcent',
    () => {
      const n: any = pick([40, 60, 80, 200]),
        t: any = pick([20, 30]);
      return [
        `Un club compte ${n} membres. ${t} % des membres sont des débutants.`,
        X(
          'Calculer 10 %, puis le nombre de débutants.',
          (f?: any) => [`10 % de ${n} = ${f(n / 10)}`, `${t} % de ${n} = ${f((n * t) / 100)}`],
          `${t} % = ${t / 10} × 10 %`
        ),
        N('Calculer le nombre de membres qui ne sont pas débutants.', n - (n * t) / 100, `${n} − ${(n * t) / 100} = ${n - (n * t) / 100}`),
        C(
          `Quel calcul donne ${t} % de ${n} ?`,
          `${n} × {${t}|100}`,
          [`${n} × ${t}`, `{${n}|${t}}`, `${n} − ${t}`],
          `Prendre ${t} %, c'est prendre ${t} centièmes.`
        )
      ];
    },
    () => {
      const p: any = pick([40, 60, 80]),
        t: any = pick([10, 20, 25]),
        r: any = (p * t) / 100;
      return [
        `Un jeu de société coûte ${p} €. Il est vendu avec une réduction de ${t} %.`,
        X('Calculer le nouveau prix.', (f?: any) => [`Réduction : ${f(r)} €`, `Nouveau prix : ${f(p - r)} €`], `${p} × {${t}|100} = ${r}`),
        X(
          'Trouver le nombre par lequel le prix est multiplié.',
          (f?: any) => [`100 % − ${t} % = ${f(100 - t)} %`, `Écriture décimale : ${f((100 - t) / 100)}`],
          `Il reste ${100 - t} % du prix.`
        ),
        C(
          `Une personne calcule ${p} − ${t} pour trouver le nouveau prix. Quelle est son erreur ?`,
          "Elle soustrait un pourcentage comme si c'étaient des euros",
          ['Elle devait ajouter la réduction', 'Elle devait diviser le prix par 2', 'Elle devait multiplier le prix par la réduction'],
          `${t} % signifie ${t} € pour 100 €.`
        )
      ];
    },
    () => {
      const n: any = pick([400, 500, 800]),
        t: any = pick([10, 20]),
        m: any = (n * (100 + t)) / 100;
      return [
        `Un village compte ${n} habitants. La population augmente de ${t} % la première année, puis diminue de ${t} % la seconde année.`,
        N('Calculer la population après la première année.', m, `${n} + ${(n * t) / 100} = ${m}`),
        X(
          'Calculer la population après la seconde année.',
          (f?: any) => [`Diminution : ${f((m * t) / 100)} habitants`, `Population : ${f(m - (m * t) / 100)} habitants`],
          `On calcule ${t} % de ${m}.`
        ),
        C(
          'Pourquoi la population finale est-elle différente de la population de départ ?',
          'Les deux pourcentages ne portent pas sur la même quantité',
          ['Les deux pourcentages sont différents', 'Il y a une erreur de calcul', "Une diminution est toujours plus forte qu'une augmentation"],
          `La diminution porte sur ${m} habitants.`
        ),
        N('Dans un autre village, 30 habitants sur 120 ont moins de 18 ans. Calculer ce pourcentage.', 25, '{30|120} = 0,25 = 25 %')
      ];
    }
  );

  MN(
    'c_echelle',
    () => {
      const e: any = pick([100, 200, 500]),
        a: any = R(3, 8);
      return [
        `Un plan est à l'échelle {1|${e}}.`,
        X(
          'Compléter.',
          (f?: any) => [`1 cm sur le plan représente ${f(e)} cm en réalité.`, `1 cm sur le plan représente ${f(e / 100)} m en réalité.`],
          '100 cm = 1 m'
        ),
        N(`Un mur mesure ${a} cm sur le plan. Calculer sa longueur réelle, en mètres.`, (a * e) / 100, `${a} × ${e / 100} = ${(a * e) / 100}`),
        C(
          'Que signifie cette échelle ?',
          'Le plan est une réduction de la réalité',
          ['Le plan est un agrandissement', 'Le plan a les dimensions réelles', `Le plan mesure ${e} cm`],
          "L'échelle est plus petite que 1."
        )
      ];
    },
    () => {
      const k: any = pick([2, 5]),
        a: any = R(3, 9);
      return [
        `Sur une carte, 1 cm représente ${k} km en réalité.`,
        X("Écrire l'échelle.", (f?: any) => [`${k} km = ${f(k * 100000)} cm`, `Échelle : {1|${f(k * 100000)}}`], '1 km = 1 000 m = 100 000 cm'),
        N(`Deux villes sont séparées de ${a} cm sur la carte. Calculer la distance réelle, en km.`, a * k, `${a} × ${k} = ${a * k}`),
        N(`Deux autres villes sont distantes de ${k * 10} km. Calculer leur distance sur la carte, en cm.`, 10, `{${10 * k}|${k}} = 10`)
      ];
    },
    () => {
      const g: any = pick([20, 50]),
        L: any = R(4, 9);
      return [
        `Le dessin d'une fourmi est à l'échelle ${g}. La fourmi dessinée mesure ${nf((L * g) / 10)} cm.`,
        C(
          'Que signifie une échelle plus grande que 1 ?',
          'Le dessin est un agrandissement',
          ['Le dessin est une réduction', 'Le dessin a les dimensions réelles', 'Le dessin est faux'],
          'Les longueurs du dessin sont plus grandes que les longueurs réelles.'
        ),
        X(
          'Calculer la longueur réelle de la fourmi.',
          (f?: any) => [`${nf((L * g) / 10)} cm = ${f(L * g)} mm`, `Longueur réelle : ${f(L)} mm`],
          `{${L * g}|${g}} = ${L}`
        ),
        N('Une patte mesure 3 mm en réalité. Calculer sa longueur sur le dessin, en mm.', 3 * g, `3 × ${g} = ${3 * g}`),
        X(
          "Une maquette de 25 cm représente un bateau de 50 m. Calculer l'échelle.",
          (f?: any) => [`50 m = ${f(5000)} cm`, `Échelle : {1|${f(200)}}`],
          '{5 000|25} = 200'
        )
      ];
    }
  );

  MN(
    'c_circ',
    () => {
      const [a, b, c]: any = pick([
        [10, 6, 4],
        [9, 6, 5],
        [8, 7, 5]
      ]);
      return [
        `On demande à 20 élèves leur moyen de transport : ${a} viennent en bus, ${b} à pied et ${c} à vélo. On construit un diagramme circulaire.`,
        N("Calculer l'angle qui correspond à un élève, en degrés.", 18, '{360|20} = 18'),
        X(
          "Calculer l'angle de chaque secteur.",
          (f?: any) => [`Bus : ${f(18 * a)}°`, `À pied : ${f(18 * b)}°`, `Vélo : ${f(18 * c)}°`],
          `${a} × 18 = ${18 * a}`
        ),
        N('Calculer la somme de ces angles, en degrés.', 360, 'Le disque entier correspond à un tour complet.')
      ];
    },
    () => {
      const n: any = pick([40, 60, 80, 120]);
      return [
        `Un sondage porte sur ${n} personnes. Dans le diagramme circulaire, le secteur « cinéma » a un angle de 90° et le secteur « musique » a un angle de 180°. Le reste correspond à « lecture ».`,
        X('Donner la fraction du disque.', (f?: any) => [`Cinéma : {1|${f(4)}}`, `Musique : {1|${f(2)}}`], '{90|360} = {1|4} et {180|360} = {1|2}'),
        N("Calculer l'angle du secteur « lecture », en degrés.", 90, '360 − 90 − 180 = 90'),
        X('Calculer les effectifs.', (f?: any) => [`Cinéma : ${f(n / 4)}`, `Musique : ${f(n / 2)}`, `Lecture : ${f(n / 4)}`], `{1|4} × ${n} = ${n / 4}`)
      ];
    },
    () => {
      const p: any = pick([25, 35, 40]),
        q: any = pick([20, 30]);
      return [
        `Une famille répartit son budget : ${p} % pour le logement, ${q} % pour l'alimentation et le reste pour les autres dépenses.`,
        N('Calculer le pourcentage des autres dépenses.', 100 - p - q, `100 − ${p} − ${q} = ${100 - p - q}`),
        X(
          'Calculer les angles du diagramme circulaire.',
          (f?: any) => [`Logement : ${f(v4(3.6 * p))}°`, `Alimentation : ${f(v4(3.6 * q))}°`],
          `1 % correspond à 3,6° : ${p} × 3,6 = ${nf(v4(3.6 * p))}`
        ),
        N("Le budget total est de 2 000 €. Calculer la somme consacrée à l'alimentation, en euros.", 20 * q, `2 000 × {${q}|100} = ${20 * q}`),
        C(
          'Le budget de la famille double, avec la même répartition. Que deviennent les angles ?',
          'Ils ne changent pas',
          ['Ils doublent', 'Ils sont divisés par 2', 'Ils augmentent de 100°'],
          'Chaque part reste la même fraction du total.'
        )
      ];
    }
  );

  MN(
    'probas',
    () => {
      const n: any = pick([6, 8, 12]);
      return [
        `On lance un dé équilibré à ${n} faces, numérotées de 1 à ${n}.`,
        X(
          'Calculer des probabilités.',
          (f?: any) => [
            `Obtenir 4 : {${f(1)}|${n}}`,
            `Obtenir un nombre pair : {${f(n / 2)}|${n}}`,
            `Obtenir un nombre plus grand que ${n - 2} : {${f(2)}|${n}}`
          ],
          `Nombres plus grands que ${n - 2} : ${n - 1} et ${n}.`
        ),
        N(`Donner la probabilité d'obtenir ${n + 1}.`, 0, "C'est un événement impossible."),
        C(
          'Quel événement est certain ?',
          `Obtenir un nombre plus petit que ${n + 1}`,
          ['Obtenir un nombre pair', `Obtenir ${n}`, `Obtenir un nombre plus petit que ${n}`],
          'Toutes les issues réalisent cet événement.'
        )
      ];
    },
    () => {
      const r: any = R(3, 6),
        n: any = 20,
        b: any = R(4, 7),
        v: any = n - r - b;
      return [
        `Une urne contient ${r} boules rouges, ${b} boules bleues et ${v} boules vertes. On tire une boule au hasard.`,
        N('Calculer le nombre total de boules.', n, `${r} + ${b} + ${v} = 20`),
        X('Calculer des probabilités, en écriture décimale.', (f?: any) => [`Rouge : ${f(r / n)}`, `Bleue : ${f(b / n)}`], `{${r}|20} = ${nf(r / n)}`),
        X('Calculer la probabilité de ne pas tirer une boule rouge.', (f?: any) => [`1 − ${nf(r / n)} = ${f(v4(1 - r / n))}`], "C'est l'événement contraire.")
      ];
    },
    () => {
      const a: any = pick([
        [3, 10, 4, 20],
        [4, 10, 5, 20],
        [4, 10, 7, 25]
      ]);
      return [
        `À la fête de l'école, le stand A propose ${a[0]} tickets gagnants sur ${a[1]}. Le stand B propose ${a[2]} tickets gagnants sur ${a[3]}.`,
        X(
          'Calculer la probabilité de gagner à chaque stand, en écriture décimale.',
          (f?: any) => [`Stand A : ${f(a[0] / a[1])}`, `Stand B : ${f(a[2] / a[3])}`],
          br(`{${a[0]}|${a[1]}} = ${nf(a[0] / a[1])}`, `{${a[2]}|${a[3]}} = ${nf(a[2] / a[3])}`)
        ),
        C(
          'Quel stand faut-il choisir ?',
          'Le stand A, car la probabilité de gagner est plus grande',
          ['Le stand B, car il y a plus de tickets gagnants', 'Le stand B, car il y a plus de tickets', "L'un ou l'autre, car la probabilité est la même"],
          'On compare les probabilités, pas les nombres de tickets gagnants.'
        ),
        N('Calculer la probabilité de perdre au stand A.', v4(1 - a[0] / a[1]), `1 − ${nf(a[0] / a[1])} = ${nf(v4(1 - a[0] / a[1]))}`),
        C(
          'On ajoute 5 tickets perdants au stand B. Que devient la probabilité de gagner à ce stand ?',
          'Elle diminue',
          ['Elle augmente', 'Elle ne change pas', 'Elle devient nulle'],
          'Le nombre de tickets gagnants est le même, mais il y a plus de tickets au total.'
        )
      ];
    }
  );
}
