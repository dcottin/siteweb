/* Contenu migré depuis Maths en série (src/nomi2.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { X, N, br, fg } from '../runtime';
import { croise, oN, v4 } from '../probas/outils';
import { MN, C } from '../notions/petits';
import { nf, R, pick, rnd } from './content';
import { tt, K } from './film';
/* =================== PREMIÈRE : petits exercices à plusieurs questions =================== */
{
  const pp: any = (v?: any) => (v < 0 ? `(${nf(v)})` : nf(v)),
    sg: any = (v?: any) => (v < 0 ? `− ${nf(-v)}` : `+ ${nf(v)}`),
    D: any = (t?: any) => `<div class="don">${t}</div>`,
    SV_: any = ['croissante', 'décroissante', 'constante'];
  const cx: any = (a?: any, v: any = '_x') => (a === 1 ? v : a === -1 ? `−${v}` : `${nf(a)}${v}`),
    tx: any = (a?: any, v: any = '_x') => (a < 0 ? `− ${cx(-a, v)}` : `+ ${cx(a, v)}`); // terme ax en tête, puis dans une somme
  const P2: any = (a?: any, b?: any, c?: any) => `${cx(a, '_x^{2}')} ${b ? tx(b) + ' ' : ''}${c ? sg(c) : ''}`.trim();

  MN(
    'poly_image',
    () => {
      const a: any = R(2, 4),
        b: any = R(-6, -1),
        c: any = R(1, 9),
        g: any = (x?: any) => a * x * x + b * x + c;
      return [
        `On considère la fonction _f définie par _f(_x) = ${P2(a, b, c)}.`,
        X('Donner les coefficients du polynôme.', (f?: any) => [`_a = ${f(a)}`, `_b = ${f(b)}`, `_c = ${f(c)}`], '_f(_x) = _a_x^{2} + _b_x + _c'),
        X(
          'Calculer _f(2), étape par étape.',
          (f?: any) => [`${a} × 2^{2} = ${f(4 * a)}`, `${nf(b)} × 2 = ${f(2 * b)}`, `_f(2) = ${f(g(2))}`],
          `${4 * a} ${sg(2 * b)} + ${c} = ${nf(g(2))}`
        ),
        X('Calculer deux autres images.', (f?: any) => [`_f(0) = ${f(c)}`, `_f(−1) = ${f(g(-1))}`], `Pour −1 : ${a} × 1 ${sg(-b)} + ${c} = ${g(-1)}`)
      ];
    },
    () => {
      const h: any = R(3, 6),
        c: any = R(1, 3),
        g: any = (x?: any) => -x * x + 2 * h * x + c;
      return [
        `Un jet d'eau sort d'une fontaine. À la distance _x du départ, en dizaines de centimètres, sa hauteur est _f(_x) = −_x^{2} + ${2 * h}_x + ${c}, dans la même unité.`,
        N('Calculer la hauteur du jet au départ.', c, '_f(0) = 0 + 0 + ' + c + ' = ' + c),
        X(
          'Compléter le tableau de valeurs.',
          (f?: any) => [croise([1, 2, h], [['_f(_x)', f(g(1)), f(g(2)), f(g(h))]], '_x')],
          br(`_f(1) = −1 + ${2 * h} + ${c} = ${g(1)}`, `_f(2) = −4 + ${4 * h} + ${c} = ${g(2)}`, `_f(${h}) = −${h * h} + ${2 * h * h} + ${c} = ${g(h)}`)
        ),
        C(
          'Dans quel sens est tournée la parabole ?',
          'Vers le bas, car le coefficient de _x^{2} est négatif',
          ['Vers le haut, car le coefficient de _x est positif', 'Vers le haut, car _c est positif', 'Vers le bas, car _c est positif'],
          'Le signe du coefficient _a donne le sens de la parabole.'
        ),
        X(
          'Calculer la hauteur pour deux distances symétriques.',
          (f?: any) => [`_f(${h - 1}) = ${f(g(h - 1))}`, `_f(${h + 1}) = ${f(g(h + 1))}`],
          `Les deux points sont à la même hauteur, de part et d'autre du sommet.`
        )
      ];
    },
    () => {
      const p: any = R(3, 6) * 10,
        c: any = R(2, 4) * 50,
        B: any = (x?: any) => -x * x + p * x - c;
      return [
        `Le bénéfice d'un atelier de bijoux, en euros, pour _x bijoux vendus est B(_x) = −_x^{2} + ${p}_x − ${c}.`,
        X(
          'Calculer B(0) et interpréter le résultat.',
          (f?: any) => [`B(0) = ${f(-c)}`, `Sans aucune vente, l'atelier fait ${oN(f, 'une perte', ['un gain', 'une perte'])} de ${f(c)} €.`],
          'Un bénéfice négatif est une perte.'
        ),
        X(
          'Calculer le bénéfice pour trois quantités.',
          (f?: any) => [croise([10, p / 2, p - 10], [['B(_x)', f(B(10)), f(B(p / 2)), f(B(p - 10))]], '_x')],
          br(`−100 + ${10 * p} − ${c} = ${nf(B(10))}`, `−${nf((p * p) / 4)} + ${nf((p * p) / 2)} − ${c} = ${nf(B(p / 2))}`, `B(${p - 10}) = B(10)`)
        ),
        X(
          'Comparer deux productions.',
          (f?: any) => [`Entre 10 et ${p / 2} bijoux, le bénéfice augmente de ${f(B(p / 2) - B(10))} €.`],
          `${nf(B(p / 2))} − ${pp(B(10))} = ${nf(B(p / 2) - B(10))}`
        ),
        C(
          `Un vendeur affirme que vendre ${p} bijoux donne le meilleur résultat. Que faut-il répondre ?`,
          `B(${p}) = −${c} : l'atelier perd de l'argent`,
          [`B(${p}) est le bénéfice maximal`, `B(${p}) = 0 : l'atelier ne gagne rien`, 'Plus on vend, plus le bénéfice augmente'],
          `−${nf(p * p)} + ${nf(p * p)} − ${c} = −${c}`
        )
      ];
    }
  );

  MN(
    'l_racines',
    () => {
      const a: any = R(1, 3),
        p: any = R(-5, -1),
        q: any = R(1, 6);
      return [
        `On considère la fonction _f définie par _f(_x) = ${a === 1 ? '' : a}(_x − ${q})(_x + ${-p}).`,
        X(
          'Trouver les racines.',
          (f?: any) => [`_x − ${q} = 0 pour _x = ${f(q)}`, `_x + ${-p} = 0 pour _x = ${f(p)}`],
          "Un produit est nul quand l'un de ses facteurs est nul."
        ),
        X('Vérifier avec une image.', (f?: any) => [`_f(${q}) = ${a === 1 ? '' : a + ' × '}${f(0)} × ${f(q - p)} = ${f(0)}`], "L'image d'une racine est zéro."),
        X(
          "Donner les abscisses des points où la parabole coupe l'axe horizontal.",
          (f?: any) => [`Plus petite abscisse : ${f(p)}`, `Plus grande abscisse : ${f(q)}`],
          'Ce sont les racines de _f.'
        )
      ];
    },
    () => {
      const p: any = R(1, 3),
        q: any = p + 2 * R(1, 3),
        a: any = pick([2, 3]),
        m: any = (p + q) / 2;
      return [
        `La fonction _f est définie par _f(_x) = ${a}_x^{2} − ${a * (p + q)}_x + ${a * p * q}. On veut trouver sa forme factorisée.`,
        X(
          'Vérifier que deux nombres sont des racines.',
          (f?: any) => [
            `_f(${p}) = ${a * p * p} − ${a * (p + q) * p} + ${a * p * q} = ${f(0)}`,
            `_f(${q}) = ${a * q * q} − ${a * (p + q) * q} + ${a * p * q} = ${f(0)}`
          ],
          'Une racine a pour image zéro.'
        ),
        X(
          'Écrire la forme factorisée.',
          (f?: any) => [`_f(_x) = ${f(a)}(_x − ${f(p)})(_x − ${f(q)})`],
          "_f(_x) = _a(_x − _x<sub>1</sub>)(_x − _x<sub>2</sub>). Écrire les racines dans l'ordre croissant."
        ),
        X(
          `Calculer _f(${m}) avec la forme factorisée.`,
          (f?: any) => [`${m} − ${p} = ${f(m - p)}`, `${m} − ${q} = ${f(m - q)}`, `_f(${m}) = ${f(a * (m - p) * (m - q))}`],
          `${a} × ${m - p} × (${nf(m - q)}) = ${nf(a * (m - p) * (m - q))}`
        ),
        C(
          'Où se trouve cette image par rapport à la parabole ?',
          'Au sommet, à égale distance des deux racines',
          ["Sur l'axe des abscisses", "Au point d'abscisse 0", "Au-dessus de l'axe des abscisses"],
          `{${p} + ${q}|2} = ${m}`
        )
      ];
    },
    () => {
      const L: any = R(4, 8),
        k: any = pick([1, 2]),
        H: any = (x?: any) => -k * x * (x - 2 * L);
      return [
        `Un ballon suit une trajectoire donnée par _h(_x) = −${k === 1 ? '' : k}_x(_x − ${2 * L}), où _x est la distance parcourue au sol, en mètres, et _h(_x) la hauteur en dizaines de centimètres.`,
        X('Trouver les distances où le ballon touche le sol.', (f?: any) => [`Départ : _x = ${f(0)}`, `Arrivée : _x = ${f(2 * L)}`], 'On résout _h(_x) = 0.'),
        X(
          'Trouver la distance pour laquelle la hauteur est maximale.',
          (f?: any) => [`_x = {0 + ${2 * L}|2} = ${f(L)}`],
          'Le sommet est à égale distance des deux racines.'
        ),
        N('Calculer cette hauteur maximale, en dizaines de centimètres.', H(L), `−${k === 1 ? '' : k + ' × '}${L} × (${L} − ${2 * L}) = ${H(L)}`),
        X(
          'Un filet de 2,40 m de haut est placé à 1 m du départ. Comparer les hauteurs.',
          (f?: any) => [
            `_h(1) = ${f(H(1))}`,
            `Le ballon passe ${oN(f, H(1) > 24 ? 'au-dessus' : 'au-dessous', ['au-dessus', 'au-dessous'])} du haut du filet.`
          ],
          `2,40 m = 24 dizaines de centimètres. On compare ${H(1)} et 24.`
        )
      ];
    }
  );

  MN(
    'l_fg',
    () => {
      const a: any = R(1, 2),
        b: any = R(1, 3),
        x: any = R(2, 3),
        c: any = b + a * x + x,
        y: any = a * x + b;
      return [
        `On compare deux fonctions : _f(_x) = ${cx(a)} + ${b} et _g(_x) = ${c} − _x.`,
        X(
          'Compléter le tableau de valeurs.',
          (f?: any) => [
            croise(
              [x - 1, x, x + 1],
              [
                ['_f(_x)', f(y - a), f(y), f(y + a)],
                ['_g(_x)', f(y + 1), f(y), f(y - 1)]
              ],
              '_x'
            )
          ],
          'On remplace _x par chaque valeur.'
        ),
        X('Trouver la solution de _f(_x) = _g(_x).', (f?: any) => [`_x = ${f(x)}`], 'On cherche la valeur de _x qui donne la même image.'),
        X("Donner le point d'intersection des deux courbes.", (f?: any) => [`Abscisse : ${f(x)}`, `Ordonnée : ${f(y)}`], `_f(${x}) = _g(${x}) = ${y}`)
      ];
    },
    () => {
      const a: any = R(3, 6),
        b: any = R(1, 2) * 10,
        d: any = a + R(1, 3),
        n: any = b / (d - a);
      return [
        `Deux salles d'escalade proposent des tarifs différents pour _x séances.${D(`Salle A : _f(_x) = ${a}_x + ${b}, en euros<br>Salle B : _g(_x) = ${d}_x, en euros`)}`,
        X(
          'Calculer les deux prix pour 3 séances.',
          (f?: any) => [`Salle A : ${f(3 * a + b)} €`, `Salle B : ${f(3 * d)} €`],
          br(`${a} × 3 + ${b} = ${3 * a + b}`, `${d} × 3 = ${3 * d}`)
        ),
        X(
          'Trouver la valeur de _x pour laquelle les prix sont égaux.',
          (f?: any) => [`${d}_x − ${a}_x = ${f(b)}`, `_x ${n % 1 ? '≈' : '='} ${f(rnd(n, 1))}`],
          `${cx(d - a)} = ${b}${n % 1 ? '. Le résultat est arrondi au dixième.' : ''}`
        ),
        C(
          "Où se trouve la courbe de _f après le point d'intersection ?",
          'Au-dessous de la courbe de _g',
          ['Au-dessus de la courbe de _g', 'Sur la courbe de _g', "Sur l'axe des abscisses"],
          'Le prix de la salle A augmente moins vite.'
        ),
        X(
          'Choisir la salle la moins chère pour 25 séances.',
          (f?: any) => [
            `La salle ${oN(f, 25 * a + b < 25 * d ? 'A' : 'B', ['A', 'B'])} est la moins chère.`,
            `Économie : ${f(Math.abs(25 * a + b - 25 * d))} €`
          ],
          `${25 * a + b} € pour la salle A et ${25 * d} € pour la salle B`
        )
      ];
    },
    () => {
      const p: any = R(1, 2),
        q: any = p + R(2, 3),
        s: any = p + q,
        k: any = p * q;
      return [
        `On compare la fonction carré _f(_x) = _x^{2} et la fonction affine _g(_x) = ${s}_x − ${k}.`,
        X(
          'Compléter le tableau de valeurs.',
          (f?: any) => [
            croise(
              [p, p + 1, q, q + 1],
              [
                ['_f(_x)', f(p * p), f((p + 1) ** 2), f(q * q), f((q + 1) ** 2)],
                ['_g(_x)', f(s * p - k), f(s * (p + 1) - k), f(s * q - k), f(s * (q + 1) - k)]
              ],
              '_x'
            )
          ],
          'On calcule le carré pour _f et la valeur de la fonction affine pour _g.'
        ),
        X(
          'Donner les solutions de _f(_x) = _g(_x).',
          (f?: any) => [`Plus petite solution : ${f(p)}`, `Plus grande solution : ${f(q)}`],
          'Ce sont les valeurs de _x qui donnent la même image.'
        ),
        C(
          'Quelles sont les solutions de _f(_x) ⩽ _g(_x) ?',
          `Les nombres compris entre ${p} et ${q}, bornes comprises`,
          [`Les nombres inférieurs à ${p}`, `Les nombres supérieurs à ${q}`, `Seulement ${p} et ${q}`],
          `Au point d'abscisse ${p + 1}, _f est inférieure à _g : la parabole est au-dessous de la droite entre les deux points communs.`
        ),
        N(
          `Calculer l'écart entre _f et _g pour _x = ${q + 1}.`,
          (q + 1) ** 2 - s * (q + 1) + k,
          `${(q + 1) ** 2} − ${s * (q + 1) - k} = ${(q + 1) ** 2 - s * (q + 1) + k}`
        )
      ];
    }
  );

  MN(
    'n_tangente',
    () => {
      const a: any = R(1, 3),
        m: any = pick([-2, 2, 3]),
        x2: any = a + 1,
        ya: any = R(3, 6),
        yb: any = ya + m;
      return [
        `La tangente à une courbe au point A(${a} ; ${ya}) passe aussi par le point B(${x2} ; ${yb}).`,
        X(
          'Calculer le coefficient directeur de la tangente.',
          (f?: any) => [`${yb} − ${ya} = ${f(m)} et ${x2} − ${a} = ${f(1)}`, `Coefficient directeur : ${f(m)}`],
          'On divise la différence des ordonnées par la différence des abscisses.'
        ),
        X('Donner le nombre dérivé.', (f?: any) => [`_f′(${a}) = ${f(m)}`], 'Le nombre dérivé est le coefficient directeur de la tangente.'),
        X(
          'Décrire la courbe près du point A.',
          (f?: any) => [`La tangente ${oN(f, m > 0 ? 'monte' : 'descend', ['monte', 'descend', 'est horizontale'])}.`],
          m > 0 ? 'Le nombre dérivé est positif.' : 'Le nombre dérivé est négatif.'
        )
      ];
    },
    () => {
      const m1: any = R(2, 4),
        m2: any = -R(1, 3);
      return [
        `Pour une fonction _f, on a relevé :${croise(
          [1, 3, 5],
          [
            ['_f(_x)', 2, 8, 5],
            ['_f′(_x)', m1, 0, m2]
          ],
          '_x'
        )}`,
        X('Lire le tableau.', (f?: any) => [`_f(3) = ${f(8)}`, `_f′(5) = ${f(m2)}`], 'La première ligne donne les images et la seconde les nombres dérivés.'),
        X(
          'Décrire les tangentes.',
          (f?: any) => [
            `Au point d'abscisse 1, la tangente ${oN(f, 'monte', ['monte', 'descend', 'est horizontale'])}.`,
            `Au point d'abscisse 3, elle ${oN(f, 'est horizontale', ['monte', 'descend', 'est horizontale'])}.`,
            `Au point d'abscisse 5, elle ${oN(f, 'descend', ['monte', 'descend', 'est horizontale'])}.`
          ],
          'On regarde le signe du nombre dérivé.'
        ),
        X(
          "On avance de 1 vers la droite sur la tangente au point d'abscisse 1. Trouver le nouveau point.",
          (f?: any) => [`Abscisse : ${f(2)}`, `Ordonnée : ${f(2 + m1)}`],
          `L'ordonnée augmente de ${m1} : 2 + ${m1} = ${2 + m1}`
        ),
        C(
          'Que représente _f(1) = 2 ?',
          'Le point (1 ; 2) est sur la courbe',
          ['La pente de la tangente est 2', 'Le point (2 ; 1) est sur la courbe', "La tangente passe par l'origine"],
          "L'image donne l'ordonnée du point."
        )
      ];
    },
    () => {
      const v: any = R(3, 6),
        t: any = R(2, 4);
      return [
        `La distance parcourue par un chariot, en mètres, dépend du temps _x, en secondes. Au point d'abscisse ${t}, la tangente à la courbe passe par (${t} ; ${v * t - v}) et (${t + 2} ; ${v * t + v}).`,
        X(
          'Calculer le coefficient directeur de la tangente.',
          (f?: any) => [`Différence des ordonnées : ${f(2 * v)}`, `Différence des abscisses : ${f(2)}`, `Coefficient directeur : ${f(v)}`],
          `{${2 * v}|2} = ${v}`
        ),
        C(
          'Que représente ce nombre dans cette situation ?',
          `La vitesse du chariot à l'instant ${t} s, en m/s`,
          [`La distance parcourue à l'instant ${t} s`, 'La durée du trajet', `La vitesse moyenne pendant ${t} s, en km/h`],
          "Le nombre dérivé d'une distance par rapport au temps est une vitesse."
        ),
        N('Convertir cette vitesse en km/h.', v * 3.6, `${v} × 3,6 = ${nf(v * 3.6)}`),
        C(
          'Plus tard, la tangente devient horizontale. Que fait le chariot ?',
          "Il s'arrête",
          ['Il accélère', 'Il avance à vitesse constante', 'Il fait demi-tour à la même vitesse'],
          'Le nombre dérivé est nul, donc la vitesse est nulle.'
        )
      ];
    }
  );

  MN(
    'derivee2',
    () => {
      const a: any = R(2, 5),
        b: any = R(2, 9),
        c: any = R(1, 9);
      return [
        `On considère la fonction _f(_x) = ${a}_x^{2} − ${b}_x + ${c}.`,
        X(
          'Dériver chaque terme.',
          (f?: any) => [`La dérivée de ${a}_x^{2} est ${f(2 * a)}_x.`, `La dérivée de −${b}_x est ${f(-b)}.`, `La dérivée de ${c} est ${f(0)}.`],
          'La dérivée de _x^{2} est 2_x. Celle de _x est 1.'
        ),
        C(
          "Donner l'expression de _f′(_x).",
          `${2 * a}_x − ${b}`,
          [`${2 * a}_x − ${b}_x`, `${a}_x − ${b}`, `${2 * a}_x − ${b} + ${c}`],
          'On additionne les dérivées des termes.'
        ),
        X('Calculer deux nombres dérivés.', (f?: any) => [`_f′(0) = ${f(-b)}`, `_f′(3) = ${f(6 * a - b)}`], `${2 * a} × 3 − ${b} = ${6 * a - b}`)
      ];
    },
    () => {
      const a: any = R(2, 4),
        k: any = R(2, 5),
        b: any = 2 * a * k,
        c: any = R(1, 9);
      return [
        `On considère la fonction _g(_x) = ${a}_x^{2} − ${b}_x + ${c}.`,
        X("Compléter l'expression de la dérivée.", (f?: any) => [`_g′(_x) = ${f(2 * a)}_x − ${f(b)}`], 'On dérive terme par terme. La constante disparaît.'),
        X('Trouver la valeur de _x qui annule la dérivée.', (f?: any) => [`${2 * a}_x = ${f(b)}`, `_x = ${f(k)}`], `{${b}|${2 * a}} = ${k}`),
        X(
          'Calculer le nombre dérivé avant et après cette valeur.',
          (f?: any) => [`_g′(${k - 1}) = ${f(-2 * a)}`, `_g′(${k + 1}) = ${f(2 * a)}`],
          br(`${2 * a} × ${k - 1} − ${b} = ${-2 * a}`.replace(/= -/, '= −'), `${2 * a} × ${k + 1} − ${b} = ${2 * a}`)
        ),
        C(
          `Que peut-on dire de la tangente au point d'abscisse ${k} ?`,
          'Elle est horizontale',
          ['Elle monte', 'Elle descend', 'Elle est verticale'],
          'Le nombre dérivé est nul.'
        )
      ];
    },
    () => {
      const v0: any = R(3, 6) * 10,
        t: any = v0 / 10;
      return [
        `Une balle est lancée vers le haut. Sa hauteur, en mètres, est _h(_x) = −5_x^{2} + ${v0}_x + 1, où _x est le temps en secondes. Sa vitesse est donnée par _h′(_x).`,
        X("Trouver l'expression de la vitesse.", (f?: any) => [`_h′(_x) = ${f(-10)}_x + ${f(v0)}`], 'La dérivée de −5_x^{2} est −10_x.'),
        X('Calculer la vitesse à deux instants, en m/s.', (f?: any) => [`_h′(0) = ${f(v0)}`, `_h′(1) = ${f(v0 - 10)}`], `−10 × 1 + ${v0} = ${v0 - 10}`),
        N("Trouver l'instant où la vitesse est nulle, en secondes.", t, `10_x = ${v0}, donc _x = ${t}`),
        N('Calculer la hauteur de la balle à cet instant, en mètres.', -5 * t * t + v0 * t + 1, `−5 × ${t * t} + ${v0} × ${t} + 1 = ${-5 * t * t + v0 * t + 1}`)
      ];
    }
  );

  MN(
    'l_eqtan',
    () => {
      const a: any = R(1, 3),
        p: any = R(-4, 6),
        m: any = 2 * a,
        fa: any = a * a + p;
      return [
        `On cherche l'équation de la tangente à la courbe de _f(_x) = _x^{2} ${p ? sg(p) : ''} au point A d'abscisse ${a}. On sait que _f′(_x) = 2_x.`,
        X(
          'Calculer les deux nombres utiles.',
          (f?: any) => [`_f(${a}) = ${f(fa)}`, `_f′(${a}) = ${f(m)}`],
          br(`${a}^{2} ${p ? sg(p) : ''} = ${nf(fa)}`, `2 × ${a} = ${m}`)
        ),
        X("Calculer l'ordonnée à l'origine.", (f?: any) => [`_p = ${pp(fa)} − ${m} × ${a} = ${f(fa - m * a)}`], '_p = _f(_a) − _f′(_a) × _a'),
        X("Écrire l'équation de la tangente.", (f?: any) => [`_y = ${f(m)}_x + (${f(fa - m * a)})`], '_y = _m_x + _p')
      ];
    },
    () => {
      const m: any = pick([-3, -2, 2, 4]),
        a: any = R(1, 4),
        y: any = R(1, 9),
        p: any = y - m * a;
      return [
        `Une courbe passe par le point A(${a} ; ${y}) et _f′(${a}) = ${nf(m)}.`,
        X(
          'Lire les informations.',
          (f?: any) => [`_f(${a}) = ${f(y)}`, `Coefficient directeur de la tangente en A : ${f(m)}`],
          "L'ordonnée de A est l'image de son abscisse."
        ),
        C(
          "Quelle est l'équation de la tangente en A ?",
          `_y = ${nf(m)}_x ${p ? sg(p) : ''}`,
          [`_y = ${nf(m)}_x ${sg(y)}`, `_y = ${nf(y)}_x ${sg(m)}`, `_y = ${nf(-m)}_x ${p ? sg(p) : '+ 1'}`],
          `_p = ${y} − ${pp(m)} × ${a} = ${nf(p)}`
        ),
        X(
          'Vérifier que la tangente passe par A.',
          (f?: any) => [`${nf(m)} × ${a} = ${f(m * a)}`, `Ordonnée obtenue : ${f(y)}`],
          `${nf(m * a)} ${sg(p)} = ${y}`
        ),
        N(`Calculer l'ordonnée du point de la tangente d'abscisse ${a + 2}.`, m * (a + 2) + p, `${nf(m)} × ${a + 2} ${sg(p)} = ${nf(m * (a + 2) + p)}`)
      ];
    },
    () => {
      const a: any = R(2, 3),
        k: any = R(5, 7),
        H: any = (x?: any) => -x * x + 2 * k * x,
        m: any = -2 * a + 2 * k,
        p: any = a * a;
      return [
        `Le profil d'une rampe est donné par _f(_x) = −_x^{2} + ${2 * k}_x. On prolonge la rampe en ligne droite à partir du point d'abscisse ${a}, en suivant la tangente.`,
        X(
          'Dériver, puis calculer la pente au point de départ.',
          (f?: any) => [`_f′(_x) = ${f(-2)}_x + ${f(2 * k)}`, `_f′(${a}) = ${f(m)}`],
          `−2 × ${a} + ${2 * k} = ${m}`
        ),
        N(`Calculer l'ordonnée du point d'abscisse ${a}.`, H(a), `−${a * a} + ${2 * k * a} = ${H(a)}`),
        X("Écrire l'équation de la tangente.", (f?: any) => [`_y = ${f(m)}_x + ${f(p)}`], `${H(a)} − ${m} × ${a} = ${p}`),
        X(
          `Comparer la tangente et la courbe pour _x = ${a + 1}.`,
          (f?: any) => [`Tangente : ${f(m * (a + 1) + p)}`, `Courbe : ${f(H(a + 1))}`, `Écart : ${f(1)}`],
          'Près du point de contact, la tangente reste proche de la courbe.'
        )
      ];
    }
  );

  MN(
    'l_signe',
    () => {
      const k: any = R(1, 5),
        a: any = pick([2, 3, 4]);
      return [
        `Une fonction _f a pour dérivée _f′(_x) = ${a}_x − ${a * k}.`,
        X('Trouver la valeur qui annule la dérivée.', (f?: any) => [`${a}_x = ${f(a * k)}`, `_x = ${f(k)}`], `{${a * k}|${a}} = ${k}`),
        X(
          "Calculer la dérivée de part et d'autre de cette valeur.",
          (f?: any) => [`_f′(${k - 1}) = ${f(-a)}`, `_f′(${k + 1}) = ${f(a)}`],
          'On remplace _x par chaque nombre.'
        ),
        X(
          'Donner le sens de variation de _f.',
          (f?: any) => [`Avant ${k}, _f est ${oN(f, 'décroissante', SV_)}.`, `Après ${k}, _f est ${oN(f, 'croissante', SV_)}.`],
          'Dérivée négative : fonction décroissante. Dérivée positive : fonction croissante.'
        )
      ];
    },
    () => {
      const k: any = R(2, 5),
        c: any = R(1, 9),
        a: any = pick([1, 2]),
        g: any = (x?: any) => a * x * x - 2 * a * k * x + c;
      return [
        `On étudie la fonction _f(_x) = ${P2(a, -2 * a * k, c)} sur l'intervalle [0 ; ${2 * k + 1}].`,
        X('Compléter la dérivée.', (f?: any) => [`_f′(_x) = ${f(2 * a)}_x − ${f(2 * a * k)}`], 'La dérivée de _x^{2} est 2_x.'),
        X(
          'Étudier le signe de la dérivée.',
          (f?: any) => [
            `Elle s'annule pour _x = ${f(k)}.`,
            `Entre 0 et ${k}, elle est ${oN(f, 'négative', ['positive', 'négative'])}.`,
            `Entre ${k} et ${2 * k + 1}, elle est ${oN(f, 'positive', ['positive', 'négative'])}.`
          ],
          `On peut tester 0 : _f′(0) = −${2 * a * k}`
        ),
        X(
          'Calculer les valeurs du tableau de variations.',
          (f?: any) => [`_f(0) = ${f(c)}`, `_f(${k}) = ${f(g(k))}`, `_f(${2 * k + 1}) = ${f(g(2 * k + 1))}`],
          "On remplace _x dans l'expression de _f, pas dans celle de la dérivée."
        ),
        C(
          `Que représente _f(${k}) ?`,
          'Le minimum de _f',
          ['Le maximum de _f', 'Une racine de _f', 'La pente de la tangente'],
          'La fonction diminue, puis elle augmente.'
        )
      ];
    },
    () => {
      const k: any = R(3, 4),
        T0: any = R(12, 16),
        g: any = (x?: any) => -x * x + 2 * k * x + T0;
      return [
        `La température d'une serre, en °C, est modélisée pendant la journée par _f(_x) = −_x^{2} + ${2 * k}_x + ${T0}, où _x est le temps en heures après 9 h, compris entre 0 et 8.`,
        N('Calculer la température à 9 h.', T0, `_f(0) = ${T0}`),
        X('Dériver et trouver la valeur qui annule la dérivée.', (f?: any) => [`_f′(_x) = ${f(-2)}_x + ${f(2 * k)}`, `_x = ${f(k)}`], `2_x = ${2 * k}`),
        X(
          "Décrire l'évolution de la température.",
          (f?: any) => [
            `Avant cet instant, la température ${oN(f, 'augmente', ['augmente', 'diminue'])}.`,
            `Après cet instant, elle ${oN(f, 'diminue', ['augmente', 'diminue'])}.`
          ],
          'La dérivée est positive, puis négative.'
        ),
        X(
          "Trouver la température maximale et l'heure correspondante.",
          (f?: any) => [`Température : ${f(g(k))} °C`, `Heure : ${f(9 + k)} h`],
          br(`−${k * k} + ${2 * k * k} + ${T0} = ${g(k)}`, `9 + ${k} = ${9 + k}`)
        )
      ];
    }
  );

  MN(
    'extremum',
    () => {
      const k: any = R(1, 4),
        s: any = pick([1, -1]),
        a: any = s * pick([1, 2]),
        m: any = R(2, 9);
      const c: any = m + a * k * k,
        L: any = s > 0 ? 'minimum' : 'maximum';
      return [
        `On considère la fonction _f(_x) = ${P2(a, -2 * a * k, c)}.`,
        X('Dériver la fonction.', (f?: any) => [`_f′(_x) = ${f(2 * a)}_x + (${f(-2 * a * k)})`], 'On dérive terme par terme.'),
        X("Trouver l'extremum.", (f?: any) => [`_f′(_x) = 0 pour _x = ${f(k)}`, `_f(${k}) = ${f(m)}`], `On remplace _x par ${k} dans l'expression de _f.`),
        C(
          'Quelle est la nature de cet extremum ?',
          `Un ${L}, car le coefficient de _x^{2} est ${s > 0 ? 'positif' : 'négatif'}`,
          [
            `Un ${s > 0 ? 'maximum' : 'minimum'}, car le coefficient de _x^{2} est ${s > 0 ? 'positif' : 'négatif'}`,
            `Un ${s > 0 ? 'maximum' : 'minimum'}, car la dérivée est nulle`,
            `Un ${L}, car la constante est positive`
          ],
          s > 0 ? 'La parabole est tournée vers le haut.' : 'La parabole est tournée vers le bas.'
        )
      ];
    },
    () => {
      const k: any = pick([20, 30, 40]),
        c: any = pick([100, 200, 300]),
        g: any = (x?: any) => -x * x + 2 * k * x - c;
      return [
        `Le bénéfice d'une entreprise, en euros, pour _x objets vendus est B(_x) = −_x^{2} + ${2 * k}_x − ${c}, avec _x compris entre 0 et ${2 * k}.`,
        X('Dériver et annuler la dérivée.', (f?: any) => [`B′(_x) = ${f(-2)}_x + ${f(2 * k)}`, `_x = ${f(k)}`], `2_x = ${2 * k}`),
        X(
          'Donner les variations du bénéfice.',
          (f?: any) => [`De 0 à ${k}, B est ${oN(f, 'croissante', SV_)}.`, `De ${k} à ${2 * k}, B est ${oN(f, 'décroissante', SV_)}.`],
          `B′(0) = ${2 * k} est positif et B′(${2 * k}) = −${2 * k} est négatif.`
        ),
        N('Calculer le bénéfice maximal, en euros.', g(k), `−${nf(k * k)} + ${nf(2 * k * k)} − ${c} = ${nf(g(k))}`),
        N(
          `Calculer la perte de bénéfice si l'entreprise vend ${k + 5} objets au lieu de la quantité idéale.`,
          25,
          `B(${k + 5}) = ${nf(g(k + 5))} et ${nf(g(k))} − ${nf(g(k + 5))} = 25`
        )
      ];
    },
    () => {
      const L: any = pick([20, 24, 32, 40]),
        k: any = L / 4;
      return [
        `Un club dispose de ${L} m de barrière pour entourer un terrain rectangulaire. On note _x la largeur du terrain, en mètres.`,
        X('Exprimer la longueur du terrain.', (f?: any) => [`Demi-périmètre : ${f(L / 2)} m`, `Longueur = ${f(L / 2)} − _x`], `{${L}|2} = ${L / 2}`),
        C(
          "Quelle expression donne l'aire du terrain ?",
          `−_x^{2} + ${L / 2}_x`,
          [`_x^{2} + ${L / 2}_x`, `−_x^{2} + ${L}_x`, `2_x + ${L}`],
          `_x(${L / 2} − _x) = ${L / 2}_x − _x^{2}`
        ),
        X(
          'Trouver la largeur qui donne la plus grande aire.',
          (f?: any) => [`La dérivée est ${f(-2)}_x + ${f(L / 2)}.`, `Elle s'annule pour _x = ${f(k)}.`],
          `2_x = ${L / 2}`
        ),
        X(
          "Donner les dimensions et l'aire maximale.",
          (f?: any) => [`Longueur : ${f(k)} m`, `Aire : ${f(k * k)} m²`, `Ce terrain est un ${oN(f, 'carré', ['carré', 'triangle', 'losange non carré'])}.`],
          `${L / 2} − ${k} = ${k} et ${k} × ${k} = ${k * k}`
        )
      ];
    }
  );

  MN(
    'l_inverse',
    () => {
      const a: any = pick([2, 4, 5, 10]);
      return [
        'On considère la fonction inverse, définie par _f(_x) = {1|_x}.',
        X(
          'Calculer les images.',
          (f?: any) => [`_f(${a}) = ${f(1 / a)}`, `_f(−${a}) = ${f(-1 / a)}`, `_f(0,5) = ${f(2)}`],
          br(`{1|${a}} = ${nf(1 / a)}`, '{1|0,5} = 2')
        ),
        C("Quel nombre n'a pas d'image ?", '0', ['1', '−1', '10'], 'On ne peut pas diviser par zéro.'),
        X(
          'Donner le sens de variation.',
          (f?: any) => [
            `Sur ]0 ; +∞[, la fonction inverse est ${oN(f, 'décroissante', SV_)}.`,
            `Comme 2 est inférieur à 5, {1|2} est ${oN(f, 'supérieur', ['inférieur', 'supérieur'])} à {1|5}.`
          ],
          "Une fonction décroissante change l'ordre des nombres positifs."
        )
      ];
    },
    () => {
      const a: any = pick([2, 4, 5]);
      return [
        'La dérivée de la fonction inverse _f(_x) = {1|_x} est _f′(_x) = −{1|_x^{2}}.',
        X(
          `Calculer le nombre dérivé en ${a}.`,
          (f?: any) => [`${a}^{2} = ${f(a * a)}`, `_f′(${a}) = ${f(-1 / (a * a))}`],
          `−{1|${a * a}} = ${nf(-1 / (a * a))}`
        ),
        X(
          'Comparer avec le nombre dérivé en 1.',
          (f?: any) => [`_f′(1) = ${f(-1)}`, `La courbe est la plus pentue au point d'abscisse ${oN(f, '1', ['1', String(a)])}.`],
          'Plus le nombre dérivé est éloigné de zéro, plus la pente est forte.'
        ),
        C(
          'Que peut-on dire du signe de _f′(_x) ?',
          'Il est toujours négatif',
          ['Il est toujours positif', 'Il est positif pour _x négatif', 'Il dépend de _x'],
          'Le carré _x^{2} est positif, donc −{1|_x^{2}} est négatif.'
        ),
        X(`Résoudre {1|_x} = ${nf(1 / a)}.`, (f?: any) => [`_x = ${f(a)}`], `L'inverse de ${nf(1 / a)} est ${a}.`)
      ];
    },
    () => {
      const c: any = pick([240, 360, 480]);
      return [
        `Un groupe loue un minibus pour ${c} € et partage le prix entre les passagers. Le prix payé par chaque personne, en euros, est _p(_x) = {${c}|_x}, où _x est le nombre de personnes, compris entre 1 et 12.`,
        X(
          'Compléter le tableau.',
          (f?: any) => [croise([4, 6, 8, 12], [['_p(_x)', f(c / 4), f(c / 6), f(c / 8), f(c / 12)]], '_x')],
          `On divise ${c} par le nombre de personnes.`
        ),
        X(
          'Calculer la baisse du prix par personne.',
          (f?: any) => [`De 4 à 6 personnes : ${f(c / 4 - c / 6)} €`, `De 6 à 8 personnes : ${f(c / 6 - c / 8)} €`],
          'La baisse est de moins en moins forte.'
        ),
        X(
          'Trouver le nombre de personnes nécessaire pour payer au maximum ' + c / 10 + ' € chacune.',
          (f?: any) => [`_x = ${f(10)}`],
          `{${c}|${c / 10}} = 10. Avec moins de personnes, le prix dépasse ${c / 10} €.`
        ),
        C(
          "Pourquoi le prix par personne n'est-il pas proportionnel au nombre de personnes ?",
          'Quand le nombre de personnes double, le prix est divisé par 2',
          ['Quand le nombre de personnes double, le prix double', 'Le prix du minibus change', 'Le prix par personne est toujours le même'],
          "C'est une situation de proportionnalité inverse."
        )
      ];
    }
  );

  MN(
    'coef_mult',
    () => {
      const h: any = pick([5, 10, 15, 20, 25]),
        b: any = pick([10, 20, 30, 40]),
        P: any = R(2, 9) * 100;
      return [
        `Un vélo coûte ${P} € et un casque coûte 60 €. Le prix du vélo augmente de ${h} % et celui du casque diminue de ${b} %.`,
        X(
          'Trouver les coefficients multiplicateurs.',
          (f?: any) => [`Hausse : 1 + {${h}|100} = ${f(1 + h / 100)}`, `Baisse : 1 − {${b}|100} = ${f(1 - b / 100)}`],
          'On ajoute pour une hausse et on soustrait pour une baisse.'
        ),
        X(
          'Calculer les nouveaux prix.',
          (f?: any) => [`Vélo : ${f(v4(P * (1 + h / 100)))} €`, `Casque : ${f(v4(60 * (1 - b / 100)))} €`],
          br(`${P} × ${nf(1 + h / 100)} = ${nf(v4(P * (1 + h / 100)))}`, `60 × ${nf(1 - b / 100)} = ${nf(v4(60 * (1 - b / 100)))}`)
        ),
        X(
          "Lire l'évolution à partir d'un coefficient.",
          (f?: any) => [`Coefficient 1,08 : hausse de ${f(8)} %`, `Coefficient 0,65 : baisse de ${f(35)} %`],
          br('1,08 − 1 = 0,08', '1 − 0,65 = 0,35')
        )
      ];
    },
    () => {
      const t: any = pick([20, 25, 30, 40]),
        P: any = pick([40, 60, 80, 120]),
        q: any = 1 - t / 100;
      return [
        `Pendant les soldes, un manteau est vendu ${nf(P * q)} € après une réduction de ${t} %.`,
        X('Trouver le coefficient multiplicateur de la réduction.', (f?: any) => [`1 − {${t}|100} = ${f(q)}`], `Il reste ${100 - t} % du prix.`),
        X(
          'Retrouver le prix avant la réduction.',
          (f?: any) => [`{${nf(P * q)}|${f(q)}} = ${f(P)} €`],
          'Pour revenir à la valeur de départ, on divise par le coefficient.'
        ),
        N('Calculer le montant de la réduction, en euros.', v4(P * (1 - q)), `${P} − ${nf(P * q)} = ${nf(v4(P * (1 - q)))}`),
        C(
          `Après les soldes, le prix est augmenté de ${t} %. Que peut-on dire du nouveau prix ?`,
          `Il est inférieur à ${P} €`,
          [`Il est égal à ${P} €`, `Il est supérieur à ${P} €`, `Il est égal à ${nf(P * q)} €`],
          `${nf(P * q)} × ${nf(1 + t / 100)} = ${nf(v4(P * q * (1 + t / 100)))} : la hausse porte sur un prix plus petit.`
        )
      ];
    },
    () => {
      const V: any = pick([2000, 4000]),
        a: any = pick([1.1, 1.2, 1.25]),
        b: any = pick([0.9, 0.8, 0.6]);
      return [
        `Le tableau donne le nombre de visiteurs d'un site internet.${croise(['Lundi', 'Mardi', 'Mercredi'], [['Visiteurs', nf(V), nf(V * a), nf(V * a * b)]], 'Jour')}`,
        X(
          'Calculer le coefficient multiplicateur de chaque évolution.',
          (f?: any) => [`De lundi à mardi : ${f(a)}`, `De mardi à mercredi : ${f(b)}`],
          br(`{${nf(V * a)}|${nf(V)}} = ${nf(a)}`, `{${nf(v4(V * a * b))}|${nf(V * a)}} = ${nf(b)}`)
        ),
        X(
          'Traduire chaque évolution en pourcentage.',
          (f?: any) => [`De lundi à mardi : hausse de ${f(Math.round((a - 1) * 100))} %`, `De mardi à mercredi : baisse de ${f(Math.round((1 - b) * 100))} %`],
          'On compare chaque coefficient avec 1.'
        ),
        X(
          "Calculer le coefficient de l'évolution entre lundi et mercredi.",
          (f?: any) => [`{${nf(v4(V * a * b))}|${V}} = ${f(v4(a * b))}`],
          `On retrouve le produit ${nf(a)} × ${nf(b)}.`
        ),
        N(
          'Jeudi, le nombre de visiteurs augmente de 50 % par rapport à mercredi. Calculer ce nombre.',
          v4(V * a * b * 1.5),
          `${nf(v4(V * a * b))} × 1,5 = ${nf(v4(V * a * b * 1.5))}`
        )
      ];
    }
  );

  MN(
    'evol_succ',
    () => {
      const a: any = pick([10, 20, 30]),
        b: any = pick([5, 10, 20]),
        p: any = v4((1 + a / 100) * (1 + b / 100));
      return [
        `Le loyer d'un local est de 500 €. Il augmente de ${a} %, puis de ${b} %.`,
        X(
          'Calculer le loyer après chaque hausse.',
          (f?: any) => [`Après la première hausse : ${f(500 * (1 + a / 100))} €`, `Après la seconde hausse : ${f(v4(500 * p))} €`],
          br(`500 × ${nf(1 + a / 100)} = ${nf(500 * (1 + a / 100))}`, `${nf(500 * (1 + a / 100))} × ${nf(1 + b / 100)} = ${nf(v4(500 * p))}`)
        ),
        X('Calculer le coefficient global.', (f?: any) => [`${nf(1 + a / 100)} × ${nf(1 + b / 100)} = ${f(p)}`], 'On multiplie les deux coefficients.'),
        N("Donner le taux global d'évolution, en pourcentage.", v4((p - 1) * 100), `${nf(p)} − 1 = ${nf(v4(p - 1))}. Ce n'est pas ${a} + ${b} = ${a + b}.`)
      ];
    },
    () => {
      const t: any = pick([10, 20, 30, 40]),
        q: any = v4((1 + t / 100) * (1 - t / 100));
      return [
        `Le prix d'un billet augmente de ${t} %, puis il baisse de ${t} %.`,
        C(
          'Que peut-on prévoir pour le prix final ?',
          'Il est inférieur au prix de départ',
          ['Il est égal au prix de départ', 'Il est supérieur au prix de départ', 'On ne peut rien dire sans connaître le prix de départ'],
          'La baisse porte sur un prix plus élevé que celui du départ.'
        ),
        X(
          'Calculer le coefficient global.',
          (f?: any) => [`${f(1 + t / 100)} × ${f(1 - t / 100)} = ${f(q)}`],
          'On écrit le coefficient de chaque évolution, puis on multiplie.'
        ),
        N('Donner le pourcentage de la baisse globale.', v4((1 - q) * 100), `1 − ${nf(q)} = ${nf(v4(1 - q))}`),
        N("Calculer le prix final d'un billet qui coûtait 50 €.", v4(50 * q), `50 × ${nf(q)} = ${nf(v4(50 * q))}`)
      ];
    },
    () => {
      const [a, b]: any = pick([
          [25, 20],
          [100, 50],
          [60, 37.5]
        ]),
        c: any = v4(1 + a / 100);
      return [
        `Le nombre d'abonnés d'un club augmente de ${a} % une année. L'année suivante, il revient exactement à sa valeur de départ.`,
        N('Trouver le coefficient multiplicateur de la première année.', c, `1 + {${a}|100} = ${nf(c)}`),
        X(
          'Trouver le coefficient de la seconde année.',
          (f?: any) => [`Coefficient global : ${f(1)}`, `Coefficient de la seconde année : {1|${nf(c)}} = ${f(v4(1 / c))}`],
          'Le produit des deux coefficients est égal à 1.'
        ),
        N('En déduire le pourcentage de baisse de la seconde année.', b, `1 − ${nf(v4(1 / c))} = ${nf(b / 100)}`),
        X(
          'Vérifier avec 400 abonnés au départ.',
          (f?: any) => [`Après la hausse : ${f(400 * c)}`, `Après la baisse : ${f(400)}`],
          br(`400 × ${nf(c)} = ${nf(400 * c)}`, `${nf(400 * c)} × ${nf(v4(1 / c))} = 400`)
        )
      ];
    }
  );

  MN(
    'tva',
    () => {
      const p: any = R(2, 9) * 50;
      return [
        `Un meuble coûte ${p} € hors taxes. La TVA est de 20 %.`,
        X(
          'Calculer le montant de la TVA et le prix TTC.',
          (f?: any) => [`TVA : ${f(p * 0.2)} €`, `Prix TTC : ${f(p * 1.2)} €`],
          br(`${p} × 0,2 = ${nf(p * 0.2)}`, `${p} + ${nf(p * 0.2)} = ${nf(p * 1.2)}`)
        ),
        N('Donner le coefficient qui permet de passer directement du prix HT au prix TTC.', 1.2, '1 + {20|100} = 1,2'),
        X(
          'Un livre coûte 20 € HT, avec une TVA de 5,5 %.',
          (f?: any) => [`TVA : ${f(1.1)} €`, `Prix TTC : ${f(21.1)} €`],
          br('20 × 0,055 = 1,1', '20 + 1,1 = 21,1')
        )
      ];
    },
    () => {
      const h: any = pick([30, 50, 80, 150]),
        k: any = pick([2, 3, 4]);
      return [
        `Une facture indique ${k} articles identiques pour un total de ${nf(v4(h * k * 1.2))} € TTC. La TVA est de 20 %.`,
        X(
          'Retrouver le total HT.',
          (f?: any) => [`{${nf(v4(h * k * 1.2))}|${f(1.2)}} = ${f(h * k)} €`],
          'Pour revenir au prix HT, on divise par le coefficient.'
        ),
        N('Calculer le montant de la TVA, en euros.', v4(h * k * 0.2), `${nf(v4(h * k * 1.2))} − ${h * k} = ${nf(v4(h * k * 0.2))}`),
        N("Calculer le prix HT d'un article, en euros.", h, `{${h * k}|${k}} = ${h}`),
        C(
          'Une personne enlève 20 % au prix TTC pour trouver le prix HT. Quelle est son erreur ?',
          'Les 20 % sont calculés sur le prix HT, pas sur le prix TTC',
          ['La TVA est toujours de 5,5 %', 'Il faut ajouter 20 % au prix TTC', 'Il faut multiplier par 1,2'],
          'La TVA est un pourcentage du prix hors taxes.'
        )
      ];
    },
    () => {
      const a: any = pick([40, 60, 80]),
        b: any = pick([10, 20, 30]);
      return [
        `Un restaurant établit une facture. Le repas coûte ${a} € HT, avec une TVA de 10 %. Les boissons coûtent ${b} € HT, avec une TVA de 20 %.`,
        X(
          'Compléter la facture.',
          (f?: any) => [
            croise(
              ['HT (€)', 'TVA (€)', 'TTC (€)'],
              [
                ['Repas', a, f(a * 0.1), f(v4(a * 1.1))],
                ['Boissons', b, f(b * 0.2), f(v4(b * 1.2))]
              ],
              ''
            )
          ],
          br(`${a} × 0,1 = ${nf(a * 0.1)}`, `${b} × 0,2 = ${nf(b * 0.2)}`)
        ),
        X(
          'Calculer les totaux.',
          (f?: any) => [`Total HT : ${f(a + b)} €`, `Total TTC : ${f(v4(a * 1.1 + b * 1.2))} €`],
          `${nf(v4(a * 1.1))} + ${nf(v4(b * 1.2))} = ${nf(v4(a * 1.1 + b * 1.2))}`
        ),
        N('Calculer le montant total de la TVA, en euros.', v4(a * 0.1 + b * 0.2), `${nf(a * 0.1)} + ${nf(b * 0.2)} = ${nf(v4(a * 0.1 + b * 0.2))}`),
        N(
          'Calculer la part de la TVA dans le total HT, en pourcentage. Arrondir au dixième.',
          rnd(((a * 0.1 + b * 0.2) / (a + b)) * 100, 1),
          `{${nf(v4(a * 0.1 + b * 0.2))}|${a + b}} ≈ ${nf(rnd((a * 0.1 + b * 0.2) / (a + b), 3))}. Le résultat est compris entre 10 % et 20 %.`
        )
      ];
    }
  );

  MN(
    'l_couts',
    () => {
      const F0: any = R(2, 5) * 100,
        v: any = R(3, 8),
        n: any = pick([50, 100]);
      return [
        `Un atelier fabrique des gourdes. Les coûts fixes sont de ${F0} € par mois. Chaque gourde coûte ${v} € de matière.`,
        X(
          `Calculer les coûts pour ${n} gourdes.`,
          (f?: any) => [`Coûts variables : ${f(v * n)} €`, `Coût total : ${f(v * n + F0)} €`],
          br(`${v} × ${n} = ${v * n}`, `${v * n} + ${F0} = ${nf(v * n + F0)}`)
        ),
        N("Calculer le coût moyen d'une gourde, en euros.", (v * n + F0) / n, `{${nf(v * n + F0)}|${n}} = ${nf((v * n + F0) / n)}`),
        N("Donner le coût marginal, c'est-à-dire le coût d'une gourde supplémentaire, en euros.", v, 'Seule la matière est à payer en plus.')
      ];
    },
    () => {
      const v: any = R(4, 8),
        p: any = v + pick([5, 10]),
        n0: any = pick([20, 30, 40, 50]),
        F0: any = (p - v) * n0;
      return [
        `Une entreprise vend des lampes ${p} € l'unité. Les coûts fixes sont de ${F0} € et chaque lampe coûte ${v} € à produire. On note _x le nombre de lampes vendues.`,
        C(
          'Quelle expression donne le coût total ?',
          `${v}_x + ${F0}`,
          [`${p}_x + ${F0}`, `${F0}_x + ${v}`, `${v}_x − ${F0}`],
          'Coût total = coûts variables + coûts fixes'
        ),
        X(
          'Écrire le résultat en fonction de _x.',
          (f?: any) => [`Recette : ${f(p)}_x`, `Résultat : ${f(p - v)}_x − ${f(F0)}`],
          `${p}_x − (${v}_x + ${F0}) = ${p - v}_x − ${F0}`
        ),
        N('Trouver le nombre de lampes pour lequel le résultat est nul.', n0, `${p - v}_x = ${F0}, donc _x = ${n0}`),
        N(`Calculer le résultat pour ${n0 + 20} lampes, en euros.`, (p - v) * 20, `${p - v} × ${n0 + 20} − ${F0} = ${(p - v) * 20}`)
      ];
    },
    () => {
      const F0: any = pick([100, 400, 900]),
        m: any = Math.sqrt(F0),
        b: any = R(2, 9),
        Ct: any = (x?: any) => x * x + b * x + F0;
      return [
        `Le coût total de fabrication de _x tables, en euros, est C(_x) = _x^{2} + ${b}_x + ${F0}.`,
        X("Lire l'expression du coût.", (f?: any) => [`Coûts fixes : ${f(F0)} €`, `C(${m}) = ${f(Ct(m))} €`], `${m}^{2} + ${b} × ${m} + ${F0} = ${nf(Ct(m))}`),
        X(
          'Calculer le coût moyen pour trois quantités.',
          (f?: any) => [croise([m / 2, m, 2 * m], [['Coût moyen (€)', f(Ct(m / 2) / (m / 2)), f(Ct(m) / m), f(Ct(2 * m) / (2 * m))]], 'Quantité')],
          'Coût moyen = coût total divisé par la quantité'
        ),
        X(
          'Trouver la quantité la plus avantageuse parmi ces trois quantités.',
          (f?: any) => [`Il faut fabriquer ${f(m)} tables.`],
          'On choisit le coût moyen le plus petit.'
        ),
        N(
          `Le coût marginal est donné par la dérivée C′(_x) = 2_x + ${b}. Le calculer pour ${m} tables.`,
          2 * m + b,
          `2 × ${m} + ${b} = ${2 * m + b}. Il est égal au coût moyen minimal.`
        )
      ];
    }
  );

  MN(
    'l_intsimp',
    () => {
      const c: any = pick([600, 1200, 2400]),
        t: any = pick([2, 3, 5]);
      return [
        `Une personne place ${nf(c)} € à intérêts simples, au taux annuel de ${t} %.`,
        N("Calculer les intérêts d'une année, en euros.", (c * t) / 100, `${nf(c)} × {${t}|100} = ${nf((c * t) / 100)}`),
        X(
          "Calculer les intérêts pour d'autres durées.",
          (f?: any) => [`2 ans : ${f((2 * c * t) / 100)} €`, `6 mois : ${f((c * t) / 200)} €`],
          "6 mois correspondent à la moitié d'une année."
        ),
        N('Calculer la valeur acquise après 2 ans, en euros.', c + (2 * c * t) / 100, `${nf(c)} + ${nf((2 * c * t) / 100)} = ${nf(c + (2 * c * t) / 100)}`)
      ];
    },
    () => {
      const c: any = pick([1200, 2400, 3600]),
        t: any = pick([2, 3, 4]),
        m: any = pick([3, 4, 8, 9]);
      return [
        `Un placement à intérêts simples de ${nf(c)} € dure ${m} mois. Le taux annuel est de ${t} %.`,
        C(
          'Quel calcul donne les intérêts ?',
          `${nf(c)} × {${t}|100} × {${m}|12}`,
          [`${nf(c)} × {${t}|100} × ${m}`, `${nf(c)} × ${t} × {${m}|12}`, `${nf(c)} × {${t}|100} × {12|${m}}`],
          'La durée doit être écrite en années.'
        ),
        N('Calculer les intérêts, en euros.', (c * t * m) / 1200, `${nf((c * t) / 100)} × {${m}|12} = ${nf((c * t * m) / 1200)}`),
        N('Calculer la valeur acquise, en euros.', c + (c * t * m) / 1200, `${nf(c)} + ${nf((c * t * m) / 1200)} = ${nf(c + (c * t * m) / 1200)}`),
        X(
          `Trouver la durée nécessaire pour gagner ${nf((c * t) / 200)} € d'intérêts.`,
          (f?: any) => [`Intérêts d'un an : ${f((c * t) / 100)} €`, `Durée : ${f(6)} mois`],
          "La somme demandée est la moitié des intérêts d'un an."
        )
      ];
    },
    () => {
      const c: any = pick([2000, 5000]),
        t: any = pick([3, 4]),
        d: any = pick([2, 3]);
      return [
        `Une personne a placé ${nf(c)} € à intérêts simples. Après ${d} ans, la valeur acquise est de ${nf(c * (1 + (t * d) / 100))} €.`,
        X(
          'Calculer les intérêts.',
          (f?: any) => [`Intérêts de ${d} ans : ${f((c * t * d) / 100)} €`, `Intérêts d'un an : ${f((c * t) / 100)} €`],
          br(`${nf(c * (1 + (t * d) / 100))} − ${nf(c)} = ${nf((c * t * d) / 100)}`, `{${nf((c * t * d) / 100)}|${d}} = ${nf((c * t) / 100)}`)
        ),
        X(
          'Trouver le taux annuel.',
          (f?: any) => [`{${nf((c * t) / 100)}|${nf(c)}} = ${f(t / 100)}`, `Taux annuel : ${f(t)} %`],
          "On compare les intérêts d'un an au capital de départ."
        ),
        X(
          'Trouver la durée nécessaire pour obtenir ' + nf(c * (1 + (5 * t) / 100)) + ' €.',
          (f?: any) => [`Intérêts nécessaires : ${f((5 * c * t) / 100)} €`, `Durée : ${f(5)} ans`],
          `{${nf((5 * c * t) / 100)}|${nf((c * t) / 100)}} = 5`
        )
      ];
    }
  );

  const tr3: any = () =>
    pick([
      [3, 4, 5],
      [6, 8, 10],
      [5, 12, 13],
      [8, 15, 17]
    ]);
  const triR: any = (o?: any, a?: any, h?: any) =>
    fg(
      150,
      `<path d="M60 124H240V24Z" fill="#EEF0FF" stroke="#5B4BDB" stroke-width="3" stroke-linejoin="round"/><path d="M226 124V110H240" fill="none" stroke="#5B4BDB" stroke-width="2"/>` +
        tt(50, 140, 'A', K[0], 16) +
        tt(250, 140, 'B', K[0], 16) +
        tt(250, 20, 'C', K[0], 16) +
        tt(150, 144, a, K[3], 15) +
        tt(272, 80, o, K[3], 15) +
        tt(128, 66, h, K[3], 15),
      'Triangle ABC rectangle en B'
    );
  MN(
    'trigo',
    () => {
      const [o, a, h]: any = tr3();
      return [
        [`Le triangle ABC est rectangle en B. On travaille avec l'angle de sommet A.`, triR(o + ' cm', a + ' cm', h + ' cm')],
        X(
          'Reconnaître les côtés.',
          (f?: any) => [
            `Hypoténuse : ${oN(f, '[AC]', ['[AB]', '[BC]', '[AC]'])}`,
            `Côté opposé à l'angle A : ${oN(f, '[BC]', ['[AB]', '[BC]', '[AC]'])}`,
            `Côté adjacent à l'angle A : ${oN(f, '[AB]', ['[AB]', '[BC]', '[AC]'])}`
          ],
          "L'hypoténuse est en face de l'angle droit. Le côté opposé est en face de l'angle A."
        ),
        X(
          'Écrire les quotients.',
          (f?: any) => [`cos(A) = {${f(a)}|${f(h)}}`, `sin(A) = {${f(o)}|${f(h)}}`, `tan(A) = {${f(o)}|${f(a)}}`],
          'Cosinus : adjacent sur hypoténuse. Sinus : opposé sur hypoténuse. Tangente : opposé sur adjacent.'
        ),
        N(
          "Calculer la mesure de l'angle A, en degrés. Arrondir à l'unité.",
          Math.round((Math.atan2(o, a) * 180) / Math.PI),
          `tan(A) = {${o}|${a}}, donc A ≈ ${Math.round((Math.atan2(o, a) * 180) / Math.PI)}°`
        )
      ];
    },
    () => {
      const g: any = pick([25, 35, 40, 50]),
        h: any = R(6, 15),
        r: any = (g * Math.PI) / 180;
      return [
        [
          `Le triangle ABC est rectangle en B. L'hypoténuse [AC] mesure ${h} cm et l'angle de sommet A mesure ${g}°. On veut calculer les deux autres côtés.`,
          triR('?', '?', h + ' cm')
        ],
        C(
          'Quel rapport faut-il utiliser pour calculer AB ?',
          'Le cosinus',
          ['Le sinus', 'La tangente', 'Aucun des trois'],
          "[AB] est le côté adjacent et on connaît l'hypoténuse."
        ),
        N('Calculer AB, en cm. Arrondir au dixième.', rnd(h * Math.cos(r), 1), `${h} × cos(${g}°) ≈ ${nf(rnd(h * Math.cos(r), 1))}`),
        N('Calculer BC, en cm. Arrondir au dixième.', rnd(h * Math.sin(r), 1), `${h} × sin(${g}°) ≈ ${nf(rnd(h * Math.sin(r), 1))}`),
        N("Calculer l'angle de sommet C, en degrés.", 90 - g, `90 − ${g} = ${90 - g}. Les deux angles aigus ont pour somme 90°.`)
      ];
    },
    () => {
      const d: any = pick([20, 30, 40]),
        g: any = pick([32, 38, 47]),
        y: any = 1.6,
        H: any = rnd(d * Math.tan((g * Math.PI) / 180), 1);
      return [
        `Une personne veut mesurer la hauteur d'un immeuble. Elle se place à ${d} m du pied de l'immeuble. Ses yeux sont à 1,6 m du sol. Elle voit le sommet sous un angle de ${g}° au-dessus de l'horizontale.`,
        C(
          'Quel rapport relie la hauteur au-dessus des yeux et la distance ?',
          'La tangente',
          ['Le cosinus', 'Le sinus', 'Le théorème de Pythagore'],
          'La hauteur est le côté opposé et la distance est le côté adjacent.'
        ),
        N('Calculer la hauteur au-dessus des yeux, en mètres. Arrondir au dixième.', H, `${d} × tan(${g}°) ≈ ${nf(H)}`),
        N("En déduire la hauteur de l'immeuble, en mètres.", v4(H + y), `${nf(H)} + 1,6 = ${nf(v4(H + y))}`),
        C(
          "La personne s'éloigne de l'immeuble. Que devient l'angle ?",
          'Il diminue',
          ['Il augmente', 'Il reste le même', 'Il devient égal à 90°'],
          "Pour une même hauteur, l'angle est plus petit quand la distance est plus grande."
        )
      ];
    }
  );

  MN(
    'volumes',
    () => {
      const L: any = R(4, 9),
        l: any = R(3, 6),
        h: any = R(2, 8),
        r: any = R(2, 5),
        H: any = pick([10, 20]);
      return [
        `On compare deux boîtes. La première est un pavé droit de ${L} cm sur ${l} cm sur ${h} cm. La seconde est un cylindre de rayon ${r} cm et de hauteur ${H} cm.`,
        X(
          'Calculer le volume du pavé droit.',
          (f?: any) => [`Aire de la base : ${f(L * l)} cm²`, `Volume : ${f(L * l * h)} cm³`],
          br(`${L} × ${l} = ${L * l}`, `${L * l} × ${h} = ${L * l * h}`)
        ),
        X(
          "Calculer le volume du cylindre. Arrondir à l'unité.",
          (f?: any) => [`Volume exact : ${f(r * r * H)}π cm³`, `Volume ≈ ${f(Math.round(Math.PI * r * r * H))} cm³`],
          `π × ${r}^{2} × ${H} = ${r * r * H}π`
        ),
        X('Convertir le volume du pavé droit.', (f?: any) => [`${L * l * h} cm³ = ${f((L * l * h) / 1000)} L`], '1 L = 1 000 cm³')
      ];
    },
    () => {
      const L: any = pick([50, 60, 80]),
        l: any = pick([30, 40]),
        h: any = pick([40, 50]),
        e: any = 10,
        V: any = (L * l * h) / 1000,
        w: any = (L * l * (h - e)) / 1000;
      return [
        `Un aquarium a la forme d'un pavé droit de ${L} cm de longueur, ${l} cm de largeur et ${h} cm de hauteur. L'eau s'arrête à 10 cm du bord supérieur.`,
        X(
          "Calculer le volume de l'aquarium.",
          (f?: any) => [`${L} × ${l} × ${h} = ${f(L * l * h)} cm³`, `Volume : ${f(V)} L`],
          '1 000 cm³ correspondent à 1 L.'
        ),
        X(
          "Calculer le volume d'eau.",
          (f?: any) => [`Hauteur d'eau : ${f(h - e)} cm`, `Volume d'eau : ${f(w)} L`],
          `${L} × ${l} × ${h - e} = ${nf(w * 1000)} cm³`
        ),
        N('Un robinet verse 4 L par minute. Calculer la durée du remplissage, en minutes.', w / 4, `{${nf(w)}|4} = ${nf(w / 4)}`),
        C('Toutes les dimensions sont multipliées par 2. Par combien le volume est-il multiplié ?', '8', ['2', '4', '6'], '2 × 2 × 2 = 8')
      ];
    },
    () => {
      const r: any = pick([3, 6]),
        h: any = pick([10, 15, 20]),
        hc: any = pick([4, 5]),
        vC: any = r * r * h,
        vK: any = (r * r * hc) / 3;
      return [
        `Un silo est formé d'un cylindre de rayon ${r} m et de hauteur ${h} m, surmonté d'un cône de même rayon et de hauteur ${hc} m.`,
        X(
          'Calculer les volumes exacts.',
          (f?: any) => [`Cylindre : ${f(vC)}π m³`, `Cône : ${f(vK)}π m³`],
          br(`π × ${r}^{2} × ${h} = ${vC}π`, `{π × ${r}^{2} × ${hc}|3} = ${vK}π`)
        ),
        N(
          "Calculer le volume total du silo, en m³. Arrondir à l'unité.",
          Math.round((vC + vK) * Math.PI),
          `${vC + vK}π ≈ ${nf(Math.round((vC + vK) * Math.PI))}`
        ),
        N(
          "Le silo est rempli de blé. Un mètre cube de blé pèse 0,75 tonne. Calculer la masse de blé, en tonnes, à partir du volume arrondi. Arrondir à l'unité.",
          Math.round(Math.round((vC + vK) * Math.PI) * 0.75),
          `${nf(Math.round((vC + vK) * Math.PI))} × 0,75 ≈ ${nf(Math.round(Math.round((vC + vK) * Math.PI) * 0.75))}`
        ),
        N(
          'Un camion transporte 25 tonnes. Calculer le nombre de camions nécessaires.',
          Math.ceil(Math.round(Math.round((vC + vK) * Math.PI) * 0.75) / 25),
          "On divise la masse par 25, puis on prend l'entier supérieur."
        )
      ];
    }
  );

  MN(
    'l_sections',
    () => {
      const a: any = R(7, 9),
        b: any = R(3, 6),
        h: any = R(10, 20),
        r: any = R(2, 6);
      return [
        `On coupe un pavé droit de ${a} cm sur ${b} cm sur ${h} cm, puis un cylindre de rayon ${r} cm et de hauteur ${h} cm.`,
        X(
          `On coupe le pavé droit parallèlement à la face de ${a} cm sur ${b} cm.`,
          (f?: any) => [`La section est un ${oN(f, 'rectangle', ['rectangle', 'triangle', 'disque'])}.`, `Son aire est ${f(a * b)} cm².`],
          `La section est identique à la face : ${a} × ${b} = ${a * b}`
        ),
        X(
          'On coupe le cylindre parallèlement à sa base.',
          (f?: any) => [`La section est un ${oN(f, 'disque', ['rectangle', 'triangle', 'disque'])}.`, `Son aire est ${f(r * r)}π cm².`],
          `π × ${r}^{2} = ${r * r}π`
        ),
        X(
          'On coupe le cylindre par un plan qui contient son axe.',
          (f?: any) => [`La section est un ${oN(f, 'rectangle', ['rectangle', 'triangle', 'disque'])}.`, `Ses dimensions sont ${f(2 * r)} cm et ${h} cm.`],
          `La largeur est égale au diamètre : 2 × ${r} = ${2 * r}`
        )
      ];
    },
    () => {
      const R_: any = pick([6, 9, 12]),
        h: any = pick([15, 18, 30]),
        k: any = 3;
      return [
        `Un cône a une base de rayon ${R_} cm et une hauteur de ${h} cm. On le coupe par un plan parallèle à la base, au tiers de la hauteur en partant du sommet.`,
        C('Quelle est la nature de la section ?', 'Un disque', ['Un triangle', 'Un rectangle', 'Un carré'], 'Le plan est parallèle à la base du cône.'),
        X(
          'Calculer les dimensions du petit cône.',
          (f?: any) => [`Hauteur : ${f(h / 3)} cm`, `Rayon de la section : ${f(R_ / 3)} cm`],
          'Le petit cône est une réduction du grand, de coefficient {1|3}.'
        ),
        X(
          'Comparer les aires des deux disques.',
          (f?: any) => [`Aire de la base : ${f(R_ * R_)}π cm²`, `Aire de la section : ${f((R_ * R_) / 9)}π cm²`, `L'aire est divisée par ${f(9)}.`],
          'Quand les longueurs sont divisées par 3, les aires sont divisées par 3^{2} = 9.'
        )
      ];
    },
    () => {
      const [d, ra, R_]: any = pick([
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13]
      ]);
      return [
        `Une boule en verre a un rayon de ${R_} cm. On la coupe par un plan situé à ${d} cm de son centre pour fabriquer un socle.`,
        C(
          'Quelle est la nature de la surface obtenue ?',
          'Un disque',
          ['Un carré', 'Une ellipse', 'Une boule plus petite'],
          "La section d'une boule par un plan est un disque."
        ),
        X(
          'Calculer le rayon de la section, avec le théorème de Pythagore.',
          (f?: any) => [`${R_}^{2} − ${d}^{2} = ${f(R_ * R_ - d * d)}`, `Rayon : ${f(ra)} cm`],
          `√${R_ * R_ - d * d} = ${ra}`
        ),
        N("Calculer l'aire de la section, en cm². Arrondir au dixième.", rnd(Math.PI * ra * ra, 1), `π × ${ra}^{2} ≈ ${nf(rnd(Math.PI * ra * ra, 1))}`),
        C(
          'Le plan se rapproche du centre de la boule. Que devient le rayon de la section ?',
          `Il augmente, sans dépasser ${R_} cm`,
          ['Il diminue', `Il reste égal à ${ra} cm`, `Il augmente et dépasse ${R_} cm`],
          'Au centre, la section a le même rayon que la boule.'
        )
      ];
    }
  );
}
