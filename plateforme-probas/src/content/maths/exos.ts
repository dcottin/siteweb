/* Contenu migré depuis Maths en série (src/exos.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { pick, liste, num, FR, R, nf, qcm, rnd, triFig, V, money, U, poly, sup } from './content';
import { uniq, sum, med, medEx, progBox, pr } from './brevet';
import { cite, M, row, barres, tab, RAC, svg, pg, ln, ORA, sq, tx, repere, solFig, frac, vf } from './figures';
import { de_ } from './texte';
/* ===== Exercices complets : une situation, plusieurs questions à compléter =====
   make() renvoie { intro, fig?, parts: [question…] }. Les nombres changent à chaque fois.
   Chaque question peut avoir un indice (hint), affiché après une première erreur. */
export const puces: any = (...a: any[]) =>
  `<ul class="pu">${a
    .filter(Boolean)
    .map((x?: any) => `<li>${x}</li>`)
    .join('')}</ul>`;
export const EX: any = {};
export const ex: any = (id?: any, t?: any, ic?: any, courses?: any, make?: any) => {
  EX[id] = { t, ic, courses, make };
};
export const H: any = (q?: any, hint?: any) => ((q.hint = hint), q);

ex('x_stats', 'Étudier une série de valeurs', '📱', ['brevet', 'college', 'seconde'], () => {
  const c: any = pick([
    ['On a demandé à 7 élèves leur temps passé sur leur téléphone hier, en minutes.', 20, 120, 'min', "d'élèves"],
    ["On a relevé le nombre de visiteurs d'une médiathèque pendant 7 jours.", 30, 95, 'visiteurs', 'de jours'],
    ['Une équipe de basket note les points marqués lors de ses 7 derniers matchs.', 40, 88, 'points', 'de matchs']
  ]);
  let s: any;
  do s = uniq(7, c[1], c[2]);
  while (sum(s) % 7);
  const [m, t]: any = med(s),
    S: any = sum(s),
    seuil: any = t[4],
    n: any = t.filter((x?: any) => x > seuil).length;
  return {
    intro: `${c[0]} Voici les valeurs relevées :${cite(liste(s))}`,
    parts: [
      H(
        M("Ranger les valeurs dans l'ordre croissant.", (f?: any) => row(t.map((x?: any) => f(x, { w: 3 })).join(' ; ')), liste(t)),
        "Commencer par la plus petite valeur. Vérifier qu'il y a bien 7 valeurs."
      ),
      H(
        num('Déterminer la médiane de cette série.', m, medEx(t), { unit: c[3] }),
        'Faire deux groupes de 3 valeurs dans la série rangée : une valeur reste au milieu.'
      ),
      H(
        M(
          'Calculer la moyenne.',
          (f?: any) => row(`somme des valeurs : ${f(S)}`, `${FR('somme', 'nombre de valeurs')} = ${FR(f(S, { w: 4 }), f(7, { w: 2 }))} = ${f(S / 7)} ${c[3]}`),
          `${s.join(' + ')} = ${S}<br>${FR(S, 7)} = ${S / 7}`
        ),
        'Ajouter les 7 valeurs, puis diviser par 7.'
      ),
      H(
        num("Calculer l'étendue de la série.", t[6] - t[0], `${t[6]} − ${t[0]} = ${t[6] - t[0]}`, { unit: c[3] }),
        'Étendue = plus grande valeur − plus petite valeur.'
      ),
      H(
        num(`Combien ${c[4]} ont une valeur strictement supérieure à ${seuil} ?`, n, `Valeurs supérieures à ${seuil} : ${liste(t.slice(5))}`),
        `La valeur ${seuil} ne compte pas.`
      )
    ]
  };
});
ex('x_diag', "Compléter un tableau d'effectifs", '📊', ['brevet', 'college', 'seconde'], () => {
  const N: any = pick([20, 50]),
    k: any = N === 20 ? 1 : 2;
  let v: any;
  do {
    v = [0, 1, 2, 3].map(() => R(2, 8));
  } while (sum(v) !== 20 || new Set(v).size < 3);
  v = v.map((x?: any) => x * (N / 20 === 1 ? 1 : 2.5));
  if (v.some((x?: any) => x % 1)) return EX.x_diag.make();
  const c: any = pick([
      ['On a interrogé des élèves sur leur moyen de transport pour venir au lycée.', ['Bus', 'Vélo', 'À pied', 'Voiture'], 'élèves'],
      ["On a demandé à des adhérents d'un club leur sport préféré.", ['Foot', 'Basket', 'Danse', 'Judo'], 'adhérents'],
      ["On a noté la boisson choisie par les clients d'un café.", ['Café', 'Thé', 'Jus', 'Eau'], 'clients']
    ]),
    i: any = v.indexOf(Math.max(...v));
  return {
    intro: `${c[0]} Les réponses sont représentées ci-dessous.`,
    fig: barres(c[1], v, c[2], '', N === 20 ? 1 : 2.5 * 2),
    parts: [
      H(
        M(
          "Compléter le tableau à l'aide du diagramme.",
          (f?: any) =>
            tab([
              ['', ...c[1], 'Total'],
              ['Effectif', ...v.map((x?: any) => f(x, { w: 3 })), f(N, { w: 3 })]
            ]),
          `Effectifs : ${liste(v)}<br>Total : ${v.join(' + ')} = ${N}`
        ),
        "La hauteur de chaque barre donne l'effectif. Le total est la somme des quatre effectifs."
      ),
      H(
        M(
          'Calculer les fréquences en pourcentage.',
          (f?: any) =>
            tab([
              ['', ...c[1], 'Total'],
              ['Fréquence (%)', ...v.map((x?: any) => f((x / N) * 100, { w: 3 })), f(100, { w: 3 })]
            ]),
          v.map((x?: any, j?: any) => `${c[1][j]} : ${FR(x, N)} = ${nf(x / N)} = ${nf((x / N) * 100)} %`).join('<br>')
        ),
        `Diviser chaque effectif par ${N}, puis multiplier par 100.`
      ),
      H(
        qcm(
          `On choisit au hasard une personne parmi les ${N}. Quelle est la probabilité qu'elle ait répondu « ${c[1][i]} » ?`,
          FR(v[i], N),
          [FR(v[i], 100), FR(N - v[i], N), FR(1, 4)],
          `${v[i]} réponses « ${c[1][i]} » sur ${N} : ${FR(v[i], N)}`
        ),
        'Probabilité = nombre de cas favorables sur nombre total de cas.'
      )
    ]
  };
});
ex('x_pyth', 'Calculer des longueurs avec Pythagore', '🪜', ['brevet', 'college', 'seconde'], () => {
  const [p, q, r]: any = pick([
      [3, 4, 5],
      [6, 8, 10],
      [5, 12, 13],
      [9, 12, 15],
      [8, 15, 17]
    ]),
    k: any = pick([0.1, 0.5, 1]),
    a: any = rnd(p * k, 2),
    b: any = rnd(q * k, 2),
    c: any = rnd(r * k, 2),
    sc: any = pick([
      ["Un câble relie le haut d'un mât [AB] à un point C du sol. Le sol est horizontal et le mât est vertical.", 'du câble', 'mât'],
      ['Une rampe [AC] permet de monter sur une scène. Le mur [AB] est vertical et le sol [BC] est horizontal.', 'de la rampe', 'mur'],
      ['Une échelle [AC] est appuyée contre un mur [AB]. Le mur est vertical et le sol [BC] est horizontal.', "de l'échelle", 'mur']
    ]);
  const L: any = c + pick([0.5, -0.3, 1]),
    ok: any = L >= c;
  return {
    intro: `${sc[0]}${puces(`AB = ${nf(a)} m`, `BC = ${nf(b)} m`)}`,
    fig: triFig({ a: nf(a) + ' m', b: nf(b) + ' m', c: '?' }),
    parts: [
      H(
        M(
          'Compléter la phrase.',
          (f?: any) =>
            row(
              `Le triangle ABC est ${f.s('rectangle', ['rectangle', 'isocèle', 'équilatéral'])} en ${f.s('B', ['A', 'B', 'C'], 1)}.`,
              `Son hypoténuse est ${f.s('[AC]', ['[AB]', '[BC]', '[AC]'], 1)}.`
            ),
          "L'angle droit est en B. L'hypoténuse est le côté opposé à l'angle droit : [AC]."
        ),
        `Chercher l'angle droit entre le ${sc[2]} et le sol.`
      ),
      H(
        M(
          `Calculer la longueur AC.`,
          (f?: any) =>
            row(
              `AC<sup>2</sup> = AB<sup>2</sup> + BC<sup>2</sup>`,
              `AC<sup>2</sup> = ${f(rnd(a * a, 4))} + ${f(rnd(b * b, 4))}`,
              `AC<sup>2</sup> = ${f(rnd(c * c, 4))}`,
              `AC = ${f(c)} m`
            ),
          `AC<sup>2</sup> = ${nf(a * a)} + ${nf(b * b)} = ${nf(c * c)}<br>AC = ${RAC(nf(c * c))} = ${nf(c)} m`,
          { swap: [[0, 1]] }
        ),
        `Calculer d'abord ${nf(a)} × ${nf(a)}, puis ${nf(b)} × ${nf(b)}.`
      ),
      H(
        qcm(
          `On dispose d'une longueur de ${nf(L)} m. Est-ce suffisant pour la longueur ${sc[1]} ?`,
          `${ok ? 'Oui, il reste' : 'Non, il manque'} ${nf(rnd(Math.abs(L - c), 2))} m`,
          [`${ok ? 'Non, il manque' : 'Oui, il reste'} ${nf(rnd(Math.abs(L - c), 2))} m`, `Oui, il reste ${nf(L)} m`],
          `${nf(L)} ${ok ? '&gt;' : '&lt;'} ${nf(c)}`
        ),
        'Comparer avec la longueur AC calculée.'
      )
    ]
  };
});
ex('x_thales', 'Mesurer une hauteur avec Thalès', '🌳', ['brevet', 'college', 'seconde'], () => {
  const h: any = pick([1.5, 1.6, 1.8]),
    am: any = pick([2, 2.5, 3]),
    k: any = R(3, 6),
    ab: any = am * k,
    o: any = pick(['arbre', 'lampadaire', 'immeuble']);
  const fig: any = svg(
    330,
    175,
    pg(
      [
        [30, 145],
        [300, 145],
        [300, 25]
      ],
      '#F4F3FF'
    ) +
      ln(120, 145, 120, 105, ORA, 3) +
      sq(300, 145, -12, -12) +
      sq(120, 145, -10, -10) +
      tx(20, 160, 'A', { s: 17 }) +
      tx(120, 164, 'M', { s: 17 }) +
      tx(110, 96, 'N', { s: 17 }) +
      tx(300, 164, 'B', { s: 17 }) +
      tx(312, 24, 'C', { s: 17 }),
    'Triangles emboîtés',
    330
  );
  return {
    intro: `Un bâton [MN] et un ${o} [BC] sont verticaux. Leurs ombres se terminent au même point A.${puces(`AM = ${nf(am)} m`, `AB = ${nf(ab)} m`, `MN = ${nf(h)} m`)}`,
    fig,
    parts: [
      H(
        qcm(
          'Pourquoi peut-on utiliser le théorème de Thalès ?',
          'Les droites (MN) et (BC) sont parallèles.',
          ['Les longueurs AM et MB sont égales.', 'Le triangle ABC est isocèle.'],
          '(MN) et (BC) sont toutes les deux perpendiculaires au sol : elles sont parallèles.'
        ),
        'Les deux objets sont verticaux.'
      ),
      H(
        M(
          "Compléter l'égalité.",
          (f?: any) => row(`${FR('AM', f.s('AB', ['AB', 'MB', 'AC']))} = ${FR(f.s('MN', ['MN', 'AN', 'BC']), 'BC')}`),
          `${FR('AM', 'AB')} = ${FR('MN', 'BC')}`
        ),
        'Le petit triangle AMN est au numérateur, le grand triangle ABC est au dénominateur.'
      ),
      H(num('Combien de fois le grand triangle est-il plus grand que le petit ?', k, `${FR(nf(ab), nf(am))} = ${k}`), 'Comparer AB et AM.'),
      H(
        num(`Calculer la hauteur BC.`, rnd(h * k, 2), `${nf(h)} × ${k} = ${nf(h * k)} m`, { unit: 'm' }),
        'Multiplier MN par le nombre trouvé à la question précédente.'
      )
    ]
  };
});
ex('x_tarifs', 'Comparer deux tarifs', '🎳', ['brevet', 'college', 'seconde'], () => {
  const c: any = pick([
      ['Un bowling', 'partie', 'parties'],
      ['Une piscine', 'entrée', 'entrées'],
      ["Une salle d'escalade", 'séance', 'séances'],
      ['Un cinéma', 'film', 'films']
    ]),
    n0: any = pick([3, 4, 5]),
    pb: any = pick([2, 3]),
    pa: any = pb + pick([1, 2]),
    k: any = (pa - pb) * n0,
    N: any = n0 + 2,
    ym: any = Math.ceil((pa * 7) / 5) * 5,
    sy: any = ym > 30 ? 5 : ym > 20 ? 4 : 2,
    top: any = Math.ceil((pa * 7 + 1) / sy) * sy;
  return {
    intro: `${c[0]} propose deux tarifs.${puces(`Tarif A : ${pa} € par ${c[1]}.`, `Tarif B : une carte à ${k} €, puis ${pb} € par ${c[1]}.`)}`,
    parts: [
      H(
        M(
          'Compléter le tableau.',
          (f?: any) =>
            tab([
              ['Nombre', 1, n0, N],
              ['Tarif A (€)', f(pa, { w: 3 }), f(pa * n0, { w: 3 }), f(pa * N, { w: 3 })],
              ['Tarif B (€)', f(k + pb, { w: 3 }), f(k + pb * n0, { w: 3 }), f(k + pb * N, { w: 3 })]
            ]),
          `Tarif A : 1 × ${pa} = ${pa} ; ${n0} × ${pa} = ${n0 * pa} ; ${N} × ${pa} = ${N * pa}<br>Tarif B : ${k} + 1 × ${pb} = ${k + pb} ; ${k} + ${n0} × ${pb} = ${k + n0 * pb} ; ${k} + ${N} × ${pb} = ${k + N * pb}`
        ),
        `Pour le tarif B, ajouter toujours les ${k} € de la carte.`
      ),
      H(
        qcm(
          'Quel tarif est proportionnel au nombre choisi ?',
          'le tarif A',
          ['le tarif B', 'les deux tarifs', 'aucun des deux'],
          `Au tarif A, on multiplie toujours par ${pa}. Au tarif B, il y a ${k} € à payer même au départ.`
        ),
        'Chercher le tarif pour lequel on multiplie toujours par le même nombre.'
      ),
      H(
        num(
          `Le graphique représente les deux tarifs. Pour quel nombre ${de_(c[2])} les prix sont-ils égaux ?`,
          n0,
          `Les deux droites se coupent au point d'abscisse ${n0}.`,
          {
            fig: repere({
              x0: 0,
              x1: 8,
              y0: 0,
              y1: top + sy,
              sy,
              u: 25,
              xn: c[2],
              yn: 'prix (€)',
              mr: 60,
              lines: [
                {
                  p: [
                    [0, 0],
                    [7, 7 * pa]
                  ],
                  n: 'A'
                },
                {
                  p: [
                    [0, k],
                    [7, k + 7 * pb]
                  ],
                  n: 'B'
                }
              ]
            }).html
          }
        ),
        "Lire l'abscisse du point où les droites se coupent."
      ),
      H(
        qcm(
          `Quel tarif est le plus avantageux pour ${N} ${c[2]} ?`,
          'le tarif B',
          ['le tarif A', 'les deux sont égaux'],
          `Tarif A : ${N * pa} € ; tarif B : ${k + N * pb} €`
        ),
        'Comparer les deux prix de la dernière colonne du tableau.'
      )
    ]
  };
});
ex('x_prog', 'Étudier un programme de calcul', '🧮', ['brevet', 'college'], () => {
  const a: any = R(2, 5),
    b: any = R(2, 9),
    n: any = R(2, 8),
    m: any = R(3, 9);
  return {
    intro: `Voici un programme de calcul.${progBox(['Choisir un nombre', `Ajouter ${b}`, `Multiplier le résultat par ${a}`])}`,
    parts: [
      H(
        M(
          `Appliquer le programme au nombre ${n}.`,
          (f?: any) => row(`${n} + ${b} = ${f(n + b)}`, `${f(n + b)} × ${a} = ${f(a * (n + b))}`),
          `${n} + ${b} = ${n + b}<br>${n + b} × ${a} = ${a * (n + b)}`
        ),
        "Suivre les étapes dans l'ordre."
      ),
      H(num('Appliquer le programme au nombre −1.', a * (b - 1), `−1 + ${b} = ${b - 1}<br>${b - 1} × ${a} = ${a * (b - 1)}`), `Commencer par −1 + ${b}.`),
      H(
        qcm(
          `On note ${V('x')} le nombre choisi. Quelle expression donne le résultat du programme ?`,
          `${a}(${V('x')} + ${b})`,
          [`${a}${V('x')} + ${b}`, `${V('x')} + ${a * b}`],
          `On ajoute d'abord ${b} : ${V('x')} + ${b}<br>On multiplie toute la parenthèse par ${a}.`
        ),
        "L'addition est faite avant la multiplication : il faut des parenthèses."
      ),
      H(
        M('Développer cette expression.', (f?: any) => row(`${f(a)}${V('x')} + ${f(a * b)}`), `${a} × ${V('x')} + ${a} × ${b} = ${a}${V('x')} + ${a * b}`),
        `Multiplier ${V('x')}, puis ${b}, par le même nombre.`
      ),
      H(
        num(`Quel nombre faut-il choisir pour obtenir ${a * (m + b)} ?`, m, `${FR(a * (m + b), a)} = ${m + b}<br>${m + b} − ${b} = ${m}`),
        'Remonter le programme avec les opérations contraires.'
      )
    ]
  };
});
ex('x_facture', 'Compléter une facture', '🧾', ['brevet', 'college', 'seconde'], () => {
  const A: any = pick([
    ['Ballons', 'Maillots', 'Chasubles'],
    ['Tables', 'Chaises', 'Lampes'],
    ['Peinture (pots)', 'Pinceaux', 'Rouleaux']
  ]);
  let q: any, p: any, T: any;
  do {
    q = [R(2, 9), R(2, 9), R(2, 9)];
    p = [R(8, 25), R(8, 25), R(5, 15)];
    T = q.reduce((s?: any, x?: any, i?: any) => s + x * p[i], 0);
  } while (T % 50);
  const rem: any = T / 10,
    net: any = T - rem,
    tva: any = net / 5;
  return {
    intro: 'Voici une facture à compléter. La remise est de 10 % et la TVA est de 20 %.',
    parts: [
      H(
        M(
          'Compléter les montants hors taxes (HT).',
          (f?: any) =>
            tab([
              ['Article', 'Quantité', 'Prix (€)', 'Montant (€)'],
              ...A.map((x?: any, i?: any) => [x, q[i], p[i], f(q[i] * p[i], { w: 4 })]),
              ['Total HT', '', '', f(T, { w: 4 })]
            ]),
          q.map((x?: any, i?: any) => `${x} × ${p[i]} = ${x * p[i]} €`).join('<br>') + `<br>Total : ${T} €`
        ),
        'Montant = quantité × prix. Le total est la somme des trois montants.'
      ),
      H(
        num('Calculer le montant de la remise.', rem, `${FR(10, 100)} × ${T} = ${nf(rem)} €`, { unit: '€' }),
        "Prendre 10 %, c'est prendre le dixième du total HT."
      ),
      H(num('Calculer le total HT après la remise.', net, `${T} − ${nf(rem)} = ${nf(net)} €`, { unit: '€' }), 'Soustraire la remise du total HT.'),
      H(
        M(
          'Calculer la TVA et le prix TTC.',
          (f?: any) => row(`TVA : ${f(tva)} €`, `prix TTC : ${f(net + tva)} €`),
          `TVA : ${FR(20, 100)} × ${nf(net)} = ${nf(tva)} €<br>TTC : ${nf(net)} + ${nf(tva)} = ${nf(net + tva)} €`
        ),
        'La TVA se calcule sur le total HT après la remise.'
      )
    ]
  };
});
ex('x_aqua', 'Remplir un aquarium', '🐠', ['brevet', 'college', 'seconde'], () => {
  const L: any = pick([50, 60, 80, 100]),
    l: any = pick([30, 40, 50]),
    h: any = pick([40, 50]),
    v: any = (L * l * h) / 1000,
    d: any = pick([2, 4, 5].filter((x?: any) => v % x === 0 || x === 2)),
    he: any = h - 10,
    ve: any = (L * l * he) / 1000;
  return {
    intro: `Un aquarium a la forme d'un pavé droit.${puces(`longueur : ${L} cm`, `largeur : ${l} cm`, `hauteur : ${h} cm`)}`,
    fig: solFig('pave'),
    parts: [
      H(
        num("Calculer l'aire du fond de l'aquarium.", L * l, `${L} × ${l} = ${nf(L * l)} cm²`, { unit: 'cm²' }),
        'Le fond est un rectangle : longueur × largeur.'
      ),
      H(
        M(
          "Calculer le volume de l'aquarium, puis le convertir en litres.",
          (f?: any) => row(`volume : ${f(v * 1000, { w: 7 })} cm³`, `volume : ${f(v)} L`),
          `${nf(L * l)} × ${h} = ${nf(v * 1000)} cm³<br>1 L = 1 000 cm³, donc ${nf(v * 1000)} cm³ = ${nf(v)} L`
        ),
        "Multiplier l'aire du fond par la hauteur. Ensuite : 1 L = 1 000 cm³."
      ),
      H(
        num(
          `On verse de l'eau jusqu'à une hauteur de ${he} cm. Quel est le volume d'eau en litres ?`,
          ve,
          `${nf(L * l)} × ${he} = ${nf(ve * 1000)} cm³ = ${nf(ve)} L`,
          { unit: 'L' }
        ),
        `Utiliser la hauteur de l'eau, et non celle de l'aquarium.`
      ),
      H(
        num(`Le robinet verse ${d} L par minute. Combien de minutes faut-il pour verser cette eau ?`, rnd(ve / d, 3), `${FR(nf(ve), d)} = ${nf(ve / d)} min`, {
          unit: 'min'
        }),
        "Diviser le volume d'eau par le débit."
      )
    ]
  };
});
ex('x_roue', 'Tenter sa chance à la roue', '🎡', ['brevet', 'college', 'seconde'], () => {
  const a: any = R(1, 4),
    b: any = R(1, 4),
    c: any = 10 - a - b,
    g: any = 10 * R(5, 20);
  return {
    intro: `Une roue de kermesse est partagée en 10 secteurs de même taille.${puces(`${a} secteur${a > 1 ? 's font' : ' fait'} gagner un porte-clés.`, `${b} secteur${b > 1 ? 's font' : ' fait'} gagner une boisson.`, `Les autres secteurs sont perdants.`)}`,
    parts: [
      H(num('Combien de secteurs sont perdants ?', c, `10 − ${a} − ${b} = ${c}`), 'Il y a 10 secteurs au total.'),
      H(
        M(
          'Compléter le tableau des probabilités (en écriture décimale).',
          (f?: any) =>
            tab([
              ['Résultat', 'Porte-clés', 'Boisson', 'Perdu', 'Total'],
              ['Probabilité', f(a / 10, { w: 3 }), f(b / 10, { w: 3 }), f(c / 10, { w: 3 }), f(1, { w: 3 })]
            ]),
          `${FR(a, 10)} = ${nf(a / 10)} ; ${FR(b, 10)} = ${nf(b / 10)} ; ${FR(c, 10)} = ${nf(c / 10)}<br>La somme des probabilités est 1.`
        ),
        'Diviser le nombre de secteurs par 10.'
      ),
      H(
        num('Quelle est la probabilité de gagner un lot ?', (a + b) / 10, `${nf(a / 10)} + ${nf(b / 10)} = ${nf((a + b) / 10)}`),
        'Gagner est le contraire de perdre.'
      ),
      H(
        num(`${g} personnes lancent la roue. Combien de boissons peut-on prévoir de donner ?`, (g * b) / 10, `${nf(b / 10)} × ${g} = ${(g * b) / 10}`, {
          unit: 'boissons'
        }),
        'Multiplier le nombre de personnes par la probabilité.'
      )
    ]
  };
});
ex('x_recette', 'Adapter une recette', '🥞', ['brevet', 'college'], () => {
  const n: any = pick([6, 8, 12]),
    k: any = pick([2, 1.5, 2.5]),
    f0: any = 2 * pick([100, 125, 150]),
    lait: any = 2 * pick([20, 25, 30]),
    oe: any = 2 * R(1, 2),
    N: any = n * k,
    pr0: any = pick([1.2, 1.5, 1.8]);
  return {
    intro: `Une recette de crêpes pour ${n} personnes contient :${puces(`${f0} g de farine`, `${lait} cL de lait`, `${oe} œufs`)}`,
    parts: [
      H(num(`On cuisine pour ${N} personnes. Par quel nombre faut-il multiplier les quantités ?`, k, `${FR(N, n)} = ${nf(k)}`), `Diviser ${N} par ${n}.`),
      H(
        M(
          'Compléter le tableau.',
          (f?: any) =>
            tab([
              ['Personnes', n, N],
              ['Farine (g)', f0, f(f0 * k, { w: 4 })],
              ['Lait (cL)', lait, f(lait * k, { w: 4 })],
              ['Œufs', oe, f(oe * k, { w: 4 })]
            ]),
          `${f0} × ${nf(k)} = ${nf(f0 * k)}<br>${lait} × ${nf(k)} = ${nf(lait * k)}<br>${oe} × ${nf(k)} = ${nf(oe * k)}`
        ),
        'Multiplier chaque quantité par le nombre trouvé.'
      ),
      H(
        num('Convertir la quantité de lait trouvée en litres.', rnd((lait * k) / 100, 3), `${FR(nf(lait * k), 100)} = ${nf((lait * k) / 100)} L`, {
          unit: 'L'
        }),
        '1 L = 100 cL'
      ),
      H(
        num(
          `Un kilogramme de farine coûte ${money(pr0)} €. Combien coûte 500 g de farine ?`,
          pr0 / 2,
          `500 g, c'est la moitié de 1 kg : ${FR(money(pr0), 2)} = ${money(pr0 / 2)} €`,
          { unit: '€' }
        ),
        '500 g est la moitié de 1 kg.'
      )
    ]
  };
});
ex('x_tableur', 'Utiliser un tableur', '💻', ['brevet', 'college', 'seconde'], () => {
  const q: any = [R(3, 9), R(3, 9)],
    p: any = [R(2, 9), R(2, 9)],
    T: any = q[0] * p[0] + q[1] * p[1],
    A: any = pick([
      ['Cahiers', 'Classeurs'],
      ['Crêpes', 'Gaufres'],
      ['Affiches', 'Badges']
    ]);
  return {
    intro: `Un club prépare une commande avec un tableur.${tab([
      ['', 'A', 'B', 'C', 'D'],
      [1, 'Article', 'Quantité', 'Prix (€)', 'Total (€)'],
      [2, A[0], q[0], p[0], ''],
      [3, A[1], q[1], p[1], ''],
      [4, 'Somme', '', '', '']
    ])}`,
    parts: [
      H(
        M(
          'Lire la feuille de calcul.',
          (f?: any) => row(`contenu de la cellule B3 : ${f(q[1])}`, `contenu de la cellule C2 : ${f(p[0])}`),
          `B3 : colonne B, ligne 3 : ${q[1]}<br>C2 : colonne C, ligne 2 : ${p[0]}`
        ),
        'La lettre donne la colonne, le nombre donne la ligne.'
      ),
      H(
        qcm(
          'Quelle formule faut-il saisir en D2 pour calculer le total de la ligne 2 ?',
          '=B2*C2',
          ['=B2+C2', 'B2*C2', `=${q[0]}+${p[0]}`],
          'Une formule commence par le signe =. Total = quantité × prix.'
        ),
        'Une formule commence toujours par le signe =.'
      ),
      H(
        qcm(
          'On recopie la formule de D2 vers le bas. Quelle formule obtient-on en D3 ?',
          '=B3*C3',
          ['=B2*C2', '=C2*D2', '=B4*C4'],
          "En descendant d'une ligne, les numéros de ligne augmentent de 1."
        ),
        'Les numéros de ligne changent quand on descend.'
      ),
      H(
        M(
          'Calculer les valeurs affichées.',
          (f?: any) => row(`D2 : ${f(q[0] * p[0])}`, `D3 : ${f(q[1] * p[1])}`, `D4 : ${f(T)}`),
          `${q[0]} × ${p[0]} = ${q[0] * p[0]}<br>${q[1]} × ${p[1]} = ${q[1] * p[1]}<br>${q[0] * p[0]} + ${q[1] * p[1]} = ${T}`
        ),
        'D4 est la somme de D2 et D3.'
      ),
      H(
        qcm('Quelle formule peut-on saisir en D4 ?', '=SOMME(D2:D3)', ['=D2*D3', '=SOMME(B2:C3)', 'D2+D3'], 'On ajoute les cellules D2 et D3.'),
        'On additionne les deux totaux.'
      )
    ]
  };
});
ex('x_trajet', "Lire le graphique d'un trajet", '🚴', ['brevet', 'college', 'seconde'], () => {
  const v1: any = pick([20, 15, 10]),
    a: any = R(1, 2),
    s: any = 1,
    d: any = v1 * a,
    b: any = a + s,
    e: any = b + pick([1, 2]),
    st: any = 5,
    who: any = pr();
  return {
    intro: `${who} part de sa maison à vélo pour aller au lac, fait une pause au lac, puis rentre. Le graphique donne la distance à la maison en fonction du temps.`,
    fig: repere({
      x0: 0,
      x1: 6,
      y0: 0,
      y1: d + 10,
      sy: st,
      u: Math.min(30, 230 / ((d + 10) / st)),
      xn: 'temps (h)',
      yn: 'distance (km)',
      mr: 60,
      lines: [
        {
          p: [
            [0, 0],
            [a, d],
            [b, d],
            [e, 0]
          ]
        }
      ]
    }).html,
    parts: [
      H(
        num('À quelle distance de la maison se trouve le lac ?', d, `La plus grande distance lue est ${d} km.`, { unit: 'km' }),
        "Lire l'ordonnée du point le plus haut."
      ),
      H(
        num('Combien de temps dure la pause ?', s, `La distance ne change pas entre ${a} h et ${b} h : 1 h`, { unit: 'h' }),
        'Pendant la pause, la distance ne change pas.'
      ),
      H(
        M(
          "Calculer la vitesse moyenne à l'aller.",
          (f?: any) => row(`distance : ${f(d)} km`, `durée : ${f(a)} h`, `vitesse : ${f(v1)} km/h`),
          `${FR(d, a)} = ${v1} km/h`
        ),
        'Vitesse moyenne = distance divisée par durée.'
      ),
      H(
        num('Quelle distance totale a été parcourue pendant toute la sortie ?', 2 * d, `Aller : ${d} km<br>Retour : ${d} km<br>Total : ${2 * d} km`, {
          unit: 'km'
        }),
        'Ne pas oublier le retour.'
      ),
      H(
        qcm(
          'La distance à la maison est-elle proportionnelle au temps sur toute la sortie ?',
          'Non',
          ['Oui', 'Non'],
          "La représentation graphique n'est pas une droite passant par l'origine."
        ),
        "Penser à la forme du graphique d'une situation de proportionnalité."
      )
    ]
  };
});
ex('x_terrain', 'Clôturer un terrain', '🌻', ['brevet', 'college'], () => {
  const [p, q, r]: any = pick([
      [6, 8, 10],
      [9, 12, 15],
      [5, 12, 13],
      [12, 16, 20]
    ]),
    pe: any = p + q + r,
    ro: any = pick([5, 10]),
    nb: any = Math.ceil(pe / ro),
    pr1: any = R(12, 25);
  return {
    intro: `Un potager a la forme d'un triangle ABC rectangle en B. On veut poser un grillage tout autour.${puces(`AB = ${p} m`, `BC = ${q} m`, `Le grillage est vendu en rouleaux de ${ro} m, à ${pr1} € le rouleau.`)}`,
    fig: triFig({ a: p + ' m', b: q + ' m', c: '?' }),
    parts: [
      H(
        M(
          'Calculer AC.',
          (f?: any) => row(`AC<sup>2</sup> = ${f(p * p)} + ${f(q * q)} = ${f(r * r)}`, `AC = ${f(r)} m`),
          `AC<sup>2</sup> = ${p * p} + ${q * q} = ${r * r}<br>AC = ${RAC(r * r)} = ${r} m`,
          { swap: [[0, 1]] }
        ),
        'Utiliser le théorème de Pythagore.'
      ),
      H(num('Calculer le périmètre du potager.', pe, `${p} + ${q} + ${r} = ${pe} m`, { unit: 'm' }), 'Ajouter les longueurs des trois côtés.'),
      H(
        num('Combien de rouleaux faut-il acheter ?', nb, `${FR(pe, ro)} = ${nf(pe / ro)}<br>Il faut ${nb} rouleaux.`),
        'On ne peut acheter que des rouleaux entiers.'
      ),
      H(
        num('Calculer le prix total du grillage.', nb * pr1, `${nb} × ${pr1} = ${nb * pr1} €`, { unit: '€' }),
        "Multiplier le nombre de rouleaux par le prix d'un rouleau."
      ),
      H(
        num("Calculer l'aire du potager.", (p * q) / 2, `${FR(p + ' × ' + q, 2)} = ${(p * q) / 2} m²`, { unit: 'm²' }),
        "Dans un triangle rectangle, les deux côtés de l'angle droit servent de base et de hauteur."
      )
    ]
  };
});
ex('x_scratch', 'Comprendre un script', '🐱', ['brevet', 'college'], () => {
  const [n, a, nom]: any = pick([
      [4, 90, 'un carré'],
      [3, 120, 'un triangle équilatéral'],
      [6, 60, 'un hexagone régulier']
    ]),
    c: any = pick([40, 50, 60]),
    k: any = R(2, 3);
  return {
    intro: `Voici un script.${progBox(['quand on clique sur le drapeau', "stylo en position d'écriture", `répéter ${n} fois :`, `&emsp;avancer de ${c} pas`, `&emsp;tourner à droite de ${a} degrés`])}`,
    parts: [
      H(
        qcm(
          'Quelle figure est tracée ?',
          nom,
          ['un carré', 'un triangle équilatéral', 'un hexagone régulier', 'un rectangle'],
          `${n} côtés de même longueur et le même angle à chaque sommet : ${nom}.`
        ),
        'Compter le nombre de côtés tracés.'
      ),
      H(
        num('Calculer le périmètre de la figure, en pas.', n * c, `${n} × ${c} = ${n * c} pas`, { unit: 'pas' }),
        "Multiplier la longueur d'un côté par le nombre de côtés."
      ),
      H(
        num(`On veut une figure ${k} fois plus grande. Quel nombre de pas faut-il écrire dans « avancer de … pas » ?`, c * k, `${k} × ${c} = ${c * k}`, {
          unit: 'pas'
        }),
        'Seule la longueur des côtés change.'
      ),
      H(
        M(
          'Modifier le script pour tracer un octogone régulier, qui a 8 côtés.',
          (f?: any) => row(`répéter ${f(8, { w: 3 })} fois`, `tourner à droite de ${f(45, { w: 4 })} degrés`),
          `${FR(360, 8)} = 45 degrés`
        ),
        'Diviser 360 par le nombre de côtés.'
      )
    ]
  };
});

/* ---------- Seconde ---------- */
ex('x_devis', 'Choisir entre deux devis', '🛠️', ['seconde'], () => {
  const h: any = pick([800, 1000, 1200, 1500]),
    ra: any = pick([10, 15, 20]),
    hb: any = h - pick([50, 100]),
    rb: any = 5,
    na: any = h * (1 - ra / 100),
    nb: any = hb * (1 - rb / 100);
  return {
    intro: `Une association compare deux devis pour du mobilier. La TVA est de 20 %.${puces(`Devis A : ${nf(h)} € HT, remise de ${ra} %.`, `Devis B : ${nf(hb)} € HT, remise de ${rb} %.`)}`,
    parts: [
      H(
        num('Quel est le coefficient multiplicateur correspondant à la remise du devis A ?', 1 - ra / 100, `1 − ${FR(ra, 100)} = ${nf(1 - ra / 100)}`),
        'Une remise est une baisse : 1 − le taux.'
      ),
      H(
        M(
          'Calculer les prix HT après remise.',
          (f?: any) => row(`devis A : ${f(na)} €`, `devis B : ${f(nb)} €`),
          `A : ${nf(h)} × ${nf(1 - ra / 100)} = ${money(na)} €<br>B : ${nf(hb)} × 0,95 = ${money(nb)} €`
        ),
        'Multiplier chaque prix HT par son coefficient.'
      ),
      H(
        num('Calculer le prix TTC du devis A.', rnd(na * 1.2, 2), `${money(na)} × 1,2 = ${money(na * 1.2)} €`, { unit: '€' }),
        'Une TVA de 20 % correspond à une multiplication par 1,2.'
      ),
      H(
        qcm(
          'Quel devis est le moins cher ?',
          na < nb ? 'le devis A' : 'le devis B',
          ['le devis A', 'le devis B'],
          `Prix HT après remise : ${money(na)} € et ${money(nb)} €`
        ),
        'La TVA est la même : comparer les prix HT après remise.'
      )
    ]
  };
});
ex('x_taxi', "Modéliser le prix d'une course", '🚕', ['seconde'], () => {
  const b: any = R(3, 6),
    a: any = pick([1.5, 2, 2.5]),
    x: any = pick([6, 8, 10]),
    y: any = R(12, 20);
  return {
    intro: `Une course en taxi coûte ${b} € de prise en charge, puis ${nf(a)} € par kilomètre. On note ${V('x')} la distance en km et ${V('f')}(${V('x')}) le prix en euros.`,
    parts: [
      H(
        num(`Calculer le prix d'une course de ${x} km.`, a * x + b, `${nf(a)} × ${x} + ${b} = ${nf(a * x + b)} €`, { unit: '€' }),
        'Ajouter la prise en charge au prix des kilomètres.'
      ),
      H(
        M(
          `Compléter l'expression de la fonction ${V('f')}.`,
          (f?: any) => row(`${V('f')}(${V('x')}) = ${f(a)} ${V('x')} + ${f(b)}`),
          `${V('f')}(${V('x')}) = ${a === 1 ? '' : nf(a)}${V('x')} + ${b}`
        ),
        `Le nombre devant ${V('x')} est le prix d'un kilomètre.`
      ),
      H(
        qcm(
          `Quelle est la nature de la fonction ${V('f')} ?`,
          'affine, non linéaire',
          ['linéaire', 'constante'],
          `La fonction s'écrit ${V('a')}${V('x')} + ${V('b')} avec ${V('b')} différent de 0.`
        ),
        "Le prix n'est pas nul quand la distance est nulle."
      ),
      H(
        M(
          `Une course coûte ${nf(a * y + b)} €. Résoudre une équation pour trouver la distance.`,
          (f?: any) =>
            row(`${a === 1 ? '' : nf(a)}${V('x')} + ${b} = ${nf(a * y + b)}`, `${a === 1 ? '' : nf(a)}${V('x')} = ${f(a * y)}`, `${V('x')} = ${f(y)} km`),
          `${nf(a * y + b)} − ${b} = ${nf(a * y)}<br>${FR(nf(a * y), nf(a))} = ${y}`
        ),
        "Soustraire d'abord la prise en charge."
      )
    ]
  };
});
ex('x_notes', 'Comparer deux groupes', '⚖️', ['seconde'], () => {
  const v: any = [8, 10, 12, 14, 16];
  let e: any, S: any, N: any;
  do {
    e = v.map(() => R(1, 6));
    N = sum(e);
    S = e.reduce((s?: any, x?: any, i?: any) => s + x * v[i], 0);
  } while (((S % N) * 10) % N || N < 15);
  const m: any = S / N,
    mb: any = rnd(m + pick([-1, 1.5, -0.5]), 2),
    k: any = e[3] + e[4];
  return {
    intro: `Voici les notes du groupe 1 à une évaluation.${tab([
      ['Note', ...v],
      ['Effectif', ...e]
    ])}La moyenne du groupe 2 est ${nf(mb)}.`,
    parts: [
      H(num("Calculer l'effectif total du groupe 1.", N, `${e.join(' + ')} = ${N}`), 'Ajouter tous les effectifs.'),
      H(
        M(
          'Calculer la moyenne du groupe 1.',
          (f?: any) => row(`somme de toutes les notes : ${f(S)}`, `moyenne : ${f(m)}`),
          `${v.map((x?: any, i?: any) => `${e[i]} × ${x}`).join(' + ')} = ${S}<br>${FR(S, N)} = ${nf(m)}`
        ),
        'Multiplier chaque note par son effectif, puis ajouter.'
      ),
      H(
        qcm('Quel groupe a la meilleure moyenne ?', m > mb ? 'le groupe 1' : 'le groupe 2', ['le groupe 1', 'le groupe 2'], `${nf(m)} et ${nf(mb)}`),
        'Comparer les deux moyennes.'
      ),
      H(
        frac('Quelle fraction du groupe 1 a une note supérieure ou égale à 14 ?', k, N, `${e[3]} + ${e[4]} = ${k}<br>${FR(k, N)}`, { any: true }),
        'Ajouter les effectifs des notes 14 et 16.'
      )
    ]
  };
});
ex('x_cuve', 'Remplir une cuve cylindrique', '🛢️', ['seconde'], () => {
  const d: any = pick([1, 1.2, 1.6, 2]),
    h: any = pick([1.5, 2, 2.5]),
    r: any = d / 2,
    V0: any = Math.PI * r * r * h,
    v: any = rnd(V0, 2),
    db: any = pick([50, 40, 25]);
  return {
    intro: `Une cuve à eau a la forme d'un cylindre.${puces(`diamètre : ${nf(d)} m`, `hauteur : ${nf(h)} m`)}`,
    fig: solFig('cylindre'),
    parts: [
      H(num('Quel est le rayon de la cuve ?', r, `${FR(nf(d), 2)} = ${nf(r)} m`, { unit: 'm' }), 'Le rayon est la moitié du diamètre.'),
      H(
        num('Calculer le volume de la cuve. Arrondir au centième.', v, `π × ${nf(r)}<sup>2</sup> × ${nf(h)} ≈ ${nf(v, 2)} m³`, { unit: 'm³', round: 2 }),
        'Volume = π × rayon<sup>2</sup> × hauteur.'
      ),
      H(num('Convertir ce volume arrondi en litres.', rnd(v * 1000), `${nf(v)} × 1 000 = ${nf(v * 1000)} L`, { unit: 'L' }), '1 m³ = 1 000 L'),
      H(
        num(
          `Une pompe verse ${db} L par minute. Combien de minutes faut-il pour remplir la cuve ? Arrondir à l'unité.`,
          rnd(rnd(v * 1000) / db),
          `${FR(nf(v * 1000), db)} ≈ ${nf((v * 1000) / db, 0)} min`,
          { unit: 'min', round: 0 }
        ),
        'Diviser le volume en litres par le débit.'
      )
    ]
  };
});

/* ---------- Première ---------- */
ex('x_suite', 'Suivre une évolution régulière', '🐷', ['premiere'], () => {
  const c: any = pick([
      ['Une élève épargne', '€', 'le montant épargné, en euros, le mois', 'mois', 'Épargne'],
      ['Une salle de sport enregistre', 'inscriptions', "le nombre d'inscriptions pendant le mois", 'mois', 'Nombre'],
      ['Une médiathèque prête', 'livres', 'le nombre de livres prêtés pendant la semaine', 'semaine', 'Prêts']
    ]),
    a: any = 10 * R(3, 9),
    r: any = pick([5, 10, 15]),
    n: any = pick([10, 12]),
    t: any = a + (n - 1) * r,
    fem: any = c[3] === 'semaine';
  return {
    intro: `${c[0]} ${a} ${c[1]} ${fem ? 'la semaine' : 'le mois'} 1, puis, chaque ${c[3]}, ${r} ${c[1]} de plus que ${fem ? 'la semaine précédente' : 'le mois précédent'}. On note ${V('u')}<sub>${V('n')}</sub> ${c[2]} ${V('n')}.`,
    parts: [
      H(
        M(
          'Calculer les premiers termes.',
          (f?: any) => row(`${U('u', 1)} = ${f(a)}`, `${U('u', 2)} = ${f(a + r)}`, `${U('u', 3)} = ${f(a + 2 * r)}`),
          `${a}<br>${a} + ${r} = ${a + r}<br>${a + r} + ${r} = ${a + 2 * r}`
        ),
        `Ajouter ${r} à chaque fois.`
      ),
      H(
        M(
          'Reconnaître la suite.',
          (f?: any) => row(`La suite ${f.s('est', ['est', "n'est pas"], 1)} arithmétique.`, `Pour passer d'un terme au suivant, on ajoute ${f(r)}.`),
          `On ajoute toujours ${r} : la suite est arithmétique de raison ${r}.`
        ),
        "Relire comment on passe d'un mois ou d'une semaine à l'autre."
      ),
      H(
        M(
          `Compléter l'expression de ${U('u', V('n'))}.`,
          (f?: any) => row(`${U('u', V('n'))} = ${f(a)} + (${V('n')} − 1) × ${f(r)}`),
          `${U('u', V('n'))} = ${U('u', 1)} + (${V('n')} − 1) × ${V('r')} = ${a} + (${V('n')} − 1) × ${r}`
        ),
        `Utiliser ${U('u', 1)} et la raison.`
      ),
      H(num(`Calculer ${U('u', n)}.`, t, `${a} + ${n - 1} × ${r} = ${t}`), `Remplacer ${V('n')} par ${n}.`),
      H(
        num(`Calculer la somme des ${n} premiers termes.`, (n * (a + t)) / 2, `${n} × ${FR(a + ' + ' + t, 2)} = ${nf((n * (a + t)) / 2)}`),
        'Utiliser la formule de la somme, avec le nombre de termes, le premier terme et le dernier terme.'
      )
    ]
  };
});
ex('x_benef', 'Chercher un bénéfice maximal', '📈', ['premiere'], () => {
  const m: any = R(5, 15) * 2,
    a: any = pick([1, 2, 3]),
    c: any = 10 * R(1, Math.floor((a * m * m) / 20)),
    b: any = 2 * a * m,
    x: any = m - 5,
    B: any = (t?: any) => -a * t * t + b * t - c;
  return {
    intro: `Le bénéfice, en euros, réalisé pour la vente de ${V('x')} objets est modélisé par ${V('B')}(${V('x')}) = ${poly([-a, b, -c])}, pour ${V('x')} compris entre 0 et ${2 * m}.`,
    parts: [
      H(num(`Calculer ${V('B')}(${x}).`, B(x), `−${a === 1 ? '' : a + ' × '}${sup(x, 2)} + ${b} × ${x} − ${c} = ${nf(B(x))}`), 'Calculer le carré en premier.'),
      H(
        M(
          `Compléter la dérivée de ${V('B')}.`,
          (f?: any) => row(`${V('B')}′(${V('x')}) = ${f(-2 * a)} ${V('x')} + ${f(b)}`),
          `${V('B')}′(${V('x')}) = ${poly([-2 * a, b])}`
        ),
        `La dérivée de ${V('x')}<sup>2</sup> est 2${V('x')}.`
      ),
      H(
        num(`Pour quelle valeur de ${V('x')} la dérivée est-elle nulle ?`, m, `${poly([-2 * a, b])} = 0<br>${V('x')} = ${FR(b, 2 * a)} = ${m}`),
        `Résoudre ${V('B')}′(${V('x')}) = 0.`
      ),
      H(
        M(
          'Compléter le sens de variation.',
          (f?: any) =>
            row(
              `Avant cette valeur, ${V('B')} est ${f.s('croissante', ['croissante', 'décroissante'], 1)}.`,
              `Après cette valeur, ${V('B')} est ${f.s('décroissante', ['croissante', 'décroissante'], 1)}.`
            ),
          'La dérivée est positive avant cette valeur, puis négative après.'
        ),
        'Chercher le signe de la dérivée.'
      ),
      H(
        num('Calculer le bénéfice maximal.', B(m), `${V('B')}(${m}) = ${nf(B(m))} €`, { unit: '€' }),
        `Calculer ${V('B')} pour la valeur trouvée à la question 3.`
      )
    ]
  };
});
ex('x_rampe', "Vérifier une rampe d'accès", '♿', ['premiere'], () => {
  const h: any = R(4, 16) / 20,
    ang: any = pick([3, 4, 5, 6]),
    L: any = h / Math.sin((ang * Math.PI) / 180),
    l: any = rnd(L, 1),
    D: any = rnd(h / Math.tan((ang * Math.PI) / 180), 1),
    p: any = rnd(Math.tan((ang * Math.PI) / 180) * 100, 1),
    ok: any = p <= 8;
  return {
    intro: `Une rampe [AC] permet d'accéder à une entrée située à ${nf(h)} m du sol. Le triangle ABC est rectangle en B et l'angle en C mesure ${ang}°.`,
    fig: triFig({ a: nf(h) + ' m', b: '', c: '?', angle: ang + '°' }),
    parts: [
      H(
        qcm(
          `Quelle formule relie l'angle en C, AB et AC ?`,
          `sin(C) = ${FR('AB', 'AC')}`,
          [`cos(C) = ${FR('AB', 'AC')}`, `tan(C) = ${FR('AB', 'AC')}`],
          "[AB] est le côté opposé à l'angle en C, [AC] est l'hypoténuse."
        ),
        "[AB] est le côté opposé à l'angle en C."
      ),
      H(
        num('Calculer la longueur AC de la rampe. Arrondir au dixième.', l, `AC = ${FR(nf(h), `sin(${ang}°)`)} ≈ ${nf(l, 1)} m`, { unit: 'm', round: 1 }),
        `Diviser ${nf(h)} par sin(${ang}°).`
      ),
      H(
        num('Calculer la longueur BC. Arrondir au dixième.', D, `BC = ${FR(nf(h), `tan(${ang}°)`)} ≈ ${nf(D, 1)} m`, { unit: 'm', round: 1 }),
        `Utiliser la tangente : tan(C) = ${FR('AB', 'BC')}.`
      ),
      H(
        num('La pente en pourcentage est égale à 100 × tan(C). Calculer cette pente. Arrondir au dixième.', p, `100 × tan(${ang}°) ≈ ${nf(p, 1)} %`, {
          unit: '%',
          round: 1
        }),
        "Vérifier que l'angle est bien en degrés."
      ),
      H(
        qcm('La pente ne doit pas dépasser 8 %. La rampe convient-elle ?', ok ? 'Oui' : 'Non', ['Oui', 'Non'], `${nf(p, 1)} % ${ok ? '&lt;' : '&gt;'} 8 %`),
        'Comparer la pente calculée à 8 %.'
      )
    ]
  };
});
ex('x_evols', 'Suivre un prix qui change', '🏷️', ['premiere'], () => {
  const p: any = pick([100, 200, 400, 500]),
    a: any = pick([10, 20, 30]),
    b: any = pick([10, 20, 50]),
    c1: any = 1 - a / 100,
    c2: any = 1 - b / 100,
    g: any = rnd(c1 * c2, 4),
    t: any = rnd((1 - g) * 100, 2);
  return {
    intro: `Un vélo coûte ${p} €. Son prix baisse de ${a} %, puis encore de ${b} %.`,
    parts: [
      H(
        M(
          'Donner les coefficients multiplicateurs.',
          (f?: any) => row(`première baisse : ${f(c1)}`, `deuxième baisse : ${f(c2)}`),
          `1 − ${FR(a, 100)} = ${nf(c1)}<br>1 − ${FR(b, 100)} = ${nf(c2)}`
        ),
        'Pour une baisse : 1 − le taux.'
      ),
      H(num('Calculer le coefficient multiplicateur global.', g, `${nf(c1)} × ${nf(c2)} = ${nf(g)}`), 'Multiplier les deux coefficients.'),
      H(
        num('Calculer le prix final.', rnd(p * g, 2), `${p} × ${nf(g)} = ${money(p * g)} €`, { unit: '€' }),
        'Multiplier le prix de départ par le coefficient global.'
      ),
      H(
        num('Quel est le pourcentage de baisse au total ?', t, `1 − ${nf(g)} = ${nf(1 - g)} = ${nf(t)} %`, { unit: '%' }),
        'Calculer 1 − le coefficient global.'
      ),
      H(
        vf(
          `Vrai ou faux ? Ces deux baisses reviennent à une seule baisse de ${a + b} %.`,
          false,
          `La baisse totale est de ${nf(t)} %. On n'ajoute pas les pourcentages.`
        ),
        'Comparer avec la réponse précédente.'
      )
    ]
  };
});

/* ---------- Terminale ---------- */
ex('x_place', 'Suivre un placement', '🏦', ['terminale'], () => {
  const c: any = 1000 * R(1, 5),
    t: any = pick([2, 3, 4, 5]),
    q: any = 1 + t / 100,
    u: any = (n?: any) => c * q ** (n - 1),
    n: any = pick([6, 8, 10]);
  return {
    intro: `Un capital de ${nf(c)} € est placé à ${t} % d'intérêts composés par an. On note ${U('u', V('n'))} le capital disponible, en euros, au début de l'année ${V('n')}. Ainsi, ${U('u', 1)} = ${nf(c)}.`,
    parts: [
      H(
        M(
          'Compléter la phrase.',
          (f?: any) => row(`Chaque année, le capital est multiplié par ${f(q)}.`, `La suite est ${f.s('géométrique', ['arithmétique', 'géométrique'])}.`),
          `1 + ${FR(t, 100)} = ${nf(q)}<br>On multiplie toujours par le même nombre : la suite est géométrique.`
        ),
        'Une hausse correspond à une multiplication par 1 + le taux.'
      ),
      H(num(`Calculer ${U('u', 2)}.`, rnd(u(2), 2), `${nf(c)} × ${nf(q)} = ${money(u(2))} €`, { unit: '€' }), `Multiplier ${U('u', 1)} par la raison.`),
      H(
        M(
          `Compléter l'expression de ${U('u', V('n'))}.`,
          (f?: any) => row(`${U('u', V('n'))} = ${f(c)} × ${f(q)}<sup>${V('n')} − 1</sup>`),
          `${U('u', V('n'))} = ${U('u', 1)} × ${V('q')}<sup>${V('n')} − 1</sup> = ${nf(c)} × ${nf(q)}<sup>${V('n')} − 1</sup>`
        ),
        'Utiliser le premier terme et la raison.'
      ),
      H(
        num(`Calculer ${U('u', n)}. Arrondir au centième.`, rnd(u(n), 2), `${nf(c)} × ${nf(q)}<sup>${n - 1}</sup> ≈ ${nf(u(n), 2)} €`, { unit: '€', round: 2 }),
        `L'exposant est ${n} − 1.`
      ),
      H(
        num(
          `Calculer les intérêts gagnés entre le début de l'année 1 et le début de l'année ${n}. Arrondir au centième.`,
          rnd(u(n) - c, 2),
          `${nf(u(n), 2)} − ${nf(c)} = ${nf(u(n) - c, 2)} €`,
          { unit: '€', round: 2 }
        ),
        'Soustraire le capital de départ.'
      )
    ]
  };
});
ex('x_arbre', 'Contrôler une production', '🌳', ['terminale'], () => {
  const a: any = pick([0.6, 0.7, 0.8]),
    d1: any = pick([0.02, 0.05, 0.1]),
    d2: any = pick([0.04, 0.15, 0.2]),
    pa: any = rnd(a * d1, 4),
    pb: any = rnd((1 - a) * d2, 4),
    p: any = rnd(pa + pb, 4);
  return {
    intro: `Deux machines fabriquent des bouchons.${puces(`La machine A fabrique ${nf(a * 100)} % des bouchons.`, `La machine B fabrique le reste.`, `${nf(d1 * 100)} % des bouchons de A ont un défaut.`, `${nf(d2 * 100)} % des bouchons de B ont un défaut.`)}On choisit un bouchon au hasard. On note A « le bouchon vient de A », B « le bouchon vient de B » et D « le bouchon a un défaut ».`,
    parts: [
      H(
        M(
          "Compléter les probabilités de l'arbre.",
          (f?: any) => row(`P(A) = ${f(a)}`, `P(B) = ${f(1 - a)}`, `P<sub>A</sub>(D) = ${f(d1)}`, `P<sub>B</sub>(D) = ${f(d2)}`),
          `P(A) = ${nf(a)}<br>P(B) = 1 − ${nf(a)} = ${nf(1 - a)}<br>P<sub>A</sub>(D) = ${nf(d1)}<br>P<sub>B</sub>(D) = ${nf(d2)}`
        ),
        'Écrire les pourcentages sous forme décimale. La somme de P(A) et P(B) est 1.'
      ),
      H(num('Calculer P(A ∩ D).', pa, `${nf(a)} × ${nf(d1)} = ${nf(pa)}`), 'Multiplier les probabilités le long du chemin.'),
      H(num('Calculer P(B ∩ D).', pb, `${nf(1 - a)} × ${nf(d2)} = ${nf(pb)}`), 'Multiplier les probabilités le long du chemin.'),
      H(num('Calculer P(D).', p, `${nf(pa)} + ${nf(pb)} = ${nf(p)}`), 'Ajouter les probabilités des deux chemins qui mènent à D.'),
      H(
        num(
          "Un bouchon a un défaut. Calculer la probabilité qu'il vienne de la machine A. Arrondir au centième.",
          rnd(pa / p, 2),
          `P<sub>D</sub>(A) = ${FR(nf(pa), nf(p))} ${Math.abs(pa / p - rnd(pa / p, 2)) < 1e-9 ? '=' : '≈'} ${nf(pa / p, 2)}`,
          { round: 2 }
        ),
        `P<sub>D</sub>(A) = ${FR('P(A ∩ D)', 'P(D)')}`
      )
    ]
  };
});
ex('x_expo', 'Étudier une population de bactéries', '🧫', ['terminale'], () => {
  const N: any = 100 * R(2, 9),
    q: any = pick([1.2, 1.3, 1.5]),
    k: any = pick([3, 4]),
    m: any = pick([10, 20]),
    v: any = N * q ** k,
    t: any = Math.log(m) / Math.log(q);
  return {
    intro: `Le nombre de bactéries d'une culture au bout de ${V('t')} heures est modélisé par ${V('f')}(${V('t')}) = ${N} × ${nf(q)}<sup>${V('t')}</sup>.`,
    parts: [
      H(
        num('Combien y a-t-il de bactéries au départ ?', N, `${V('f')}(0) = ${N} × ${nf(q)}<sup>0</sup> = ${N}`),
        `Remplacer ${V('t')} par 0. Tout nombre non nul à la puissance 0 est égal à 1.`
      ),
      H(
        num(
          `Combien y a-t-il de bactéries au bout de ${k} heures ? Arrondir à l'unité.`,
          rnd(v),
          `${N} × ${nf(q)}<sup>${k}</sup> ${Math.abs(v - Math.round(v)) < 1e-6 ? '=' : '≈'} ${nf(v, 0)}`,
          { round: 0 }
        ),
        `Calculer d'abord ${nf(q)}<sup>${k}</sup>.`
      ),
      H(
        qcm(
          'Quel est le sens de variation de la fonction ?',
          'croissante',
          ['décroissante', 'constante'],
          `${nf(q)} est supérieur à 1 : la fonction est croissante.`
        ),
        `Comparer ${nf(q)} à 1.`
      ),
      H(
        num(
          'De quel pourcentage le nombre de bactéries augmente-t-il chaque heure ?',
          rnd((q - 1) * 100),
          `${nf(q)} − 1 = ${nf(q - 1)} = ${nf((q - 1) * 100, 0)} %`,
          { unit: '%' }
        ),
        'Le coefficient multiplicateur est 1 + le taux.'
      ),
      H(
        num(
          `Au bout de combien d'heures le nombre de départ est-il multiplié par ${m} ? Arrondir au dixième.`,
          rnd(t, 1),
          `${nf(q)}<sup>${V('t')}</sup> = ${m}<br>${V('t')} = ${FR(`log(${m})`, `log(${nf(q)})`)} ≈ ${nf(t, 1)} h`,
          { unit: 'h', round: 1 }
        ),
        `Résoudre ${nf(q)}<sup>${V('t')}</sup> = ${m} avec le logarithme.`
      )
    ]
  };
});
ex('x_deg3', 'Étudier une fonction de degré 3', '📉', ['terminale'], () => {
  const [p, q]: any = pick([
      [1, 3],
      [-1, 3],
      [1, 5],
      [-2, 2],
      [-1, 1],
      [-3, 1]
    ]),
    b: any = (-3 * (p + q)) / 2,
    c: any = 3 * p * q,
    d: any = R(1, 9),
    f_: any = (x?: any) => x ** 3 + b * x * x + c * x + d;
  return {
    intro: `La fonction ${V('f')} est définie par ${V('f')}(${V('x')}) = ${poly([1, b, c, d])} sur l'intervalle [−6 ; 6].`,
    parts: [
      H(
        M(
          `Compléter la dérivée de ${V('f')}.`,
          (f?: any) =>
            b === 0
              ? row(`${V('f')}′(${V('x')}) = ${f(3)} ${V('x')}<sup>2</sup> ${c < 0 ? '−' : '+'} ${f(Math.abs(c))}`)
              : row(
                  `${V('f')}′(${V('x')}) = ${f(3)} ${V('x')}<sup>2</sup> ${b < 0 ? '−' : '+'} ${f(Math.abs(2 * b))} ${V('x')} ${c < 0 ? '−' : '+'} ${f(Math.abs(c))}`
                ),
          `${V('f')}′(${V('x')}) = ${poly([3, 2 * b, c])}`
        ),
        `La dérivée de ${V('x')}<sup>3</sup> est 3${V('x')}<sup>2</sup>.`
      ),
      H(
        M(
          `Calculer ${V('f')}′(${nf(p)}) et ${V('f')}′(${nf(q)}).`,
          (f?: any) => row(`${V('f')}′(${nf(p)}) = ${f(0)}`, `${V('f')}′(${nf(q)}) = ${f(0)}`),
          `Les deux résultats sont égaux à 0 : la dérivée s'annule en ${nf(p)} et en ${nf(q)}.`
        ),
        `Remplacer ${V('x')} dans l'expression de la dérivée.`
      ),
      H(
        M(
          `Compléter les variations de ${V('f')}.`,
          (f?: any) =>
            row(
              `de −6 à ${nf(p)} : ${f.s('croissante', ['croissante', 'décroissante'], 1)}`,
              `de ${nf(p)} à ${nf(q)} : ${f.s('décroissante', ['croissante', 'décroissante'], 1)}`,
              `de ${nf(q)} à 6 : ${f.s('croissante', ['croissante', 'décroissante'], 1)}`
            ),
          'La dérivée est positive, puis négative entre ses deux racines, puis positive.'
        ),
        'Calculer la dérivée pour une valeur de chaque intervalle et regarder son signe.'
      ),
      H(
        M(
          'Calculer les extremums locaux.',
          (f?: any) => row(`${V('f')}(${nf(p)}) = ${f(f_(p))}`, `${V('f')}(${nf(q)}) = ${f(f_(q))}`),
          `${V('f')}(${nf(p)}) = ${nf(f_(p))}<br>${V('f')}(${nf(q)}) = ${nf(f_(q))}`
        ),
        `Remplacer ${V('x')} dans l'expression de ${V('f')}.`
      )
    ]
  };
});
