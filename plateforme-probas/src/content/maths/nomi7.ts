/* Contenu migré depuis Maths en série (src/nomi7.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea } from '../../engine/random';
import { X, N, br } from '../runtime';
import { v4, croise } from '../probas/outils';
import { MN, C } from '../notions/petits';
import { D5, S5, gradu, nx } from './nomi5';
import { R, nf, pick, rnd, shuffle } from './content';
import { sum } from './brevet';
/* =================== AUTOMATISMES DU BREVET : petits exercices à plusieurs questions =================== */
{
  const D: any = D5,
    S3: any = S5;

  MN(
    'b_calcdec',
    () => {
      const a: any = R(12, 48) / 10,
        b: any = R(5, 9);
      return [
        'Il faut calculer mentalement avec des décimaux et des nombres relatifs.',
        X(
          'Calculer avec des décimaux.',
          (f?: any) => [`${nf(a)} + 0,9 = ${f(v4(a + 0.9))}`, `${nf(a)} × 100 = ${f(v4(a * 100))}`, `0,${b} × 0,2 = ${f(v4(b * 0.02))}`],
          "Ajouter 0,9, c'est ajouter 1, puis enlever 0,1."
        ),
        X('Calculer avec des nombres relatifs.', (f?: any) => [`−${b} + 4 = ${f(4 - b)}`, `−${b} − 4 = ${f(-b - 4)}`], 'On se déplace sur une droite graduée.'),
        C('Par quel nombre faut-il multiplier pour diviser un nombre par 10 ?', '0,1', ['10', '0,01', '−10'], 'Un dixième est égal à 0,1.')
      ];
    },
    () => {
      const p: any = pick([2.5, 3.5, 4.5]),
        n: any = R(4, 8);
      return [
        `Un kilogramme de tomates coûte ${nf(p)} €. Un client achète ${n} kg de tomates et profite d'un bon de réduction de 1,5 €.`,
        N('Calculer le prix des tomates sans la réduction, en euros.', p * n, `${n} × ${nf(p)} = ${nf(p * n)}`),
        N('Calculer la somme payée, en euros.', p * n - 1.5, `${nf(p * n)} − 1,5 = ${nf(p * n - 1.5)}`),
        X(
          'Utiliser la moitié et le dixième du prix au kilogramme.',
          (f?: any) => [`0,5 kg de tomates : ${f(p / 2)} €`, `0,1 kg de tomates : ${f(p / 10)} €`],
          'On divise par 2, puis par 10.'
        )
      ];
    },
    () => {
      const a: any = R(3, 5),
        b: any = R(2, 5),
        c: any = R(7, 9);
      return [
        `On considère A = ${c} − ${a} × (−${b}) et B = (${c} − ${a}) × (−${b}).`,
        X('Calculer A.', (f?: any) => [`${a} × (−${b}) = ${f(-a * b)}`, `A = ${f(c + a * b)}`], 'La multiplication est prioritaire.'),
        X('Calculer B.', (f?: any) => [`${c} − ${a} = ${f(c - a)}`, `B = ${f(-(c - a) * b)}`], 'Le calcul entre parenthèses est prioritaire.'),
        X('Calculer des quotients.', (f?: any) => [`{−${a * b}|${b}} = ${f(-a)}`, `{0,${a}|0,1} = ${f(a)}`], 'Diviser par 0,1 revient à multiplier par 10.'),
        C(
          'Pourquoi A et B sont-ils différents ?',
          "Les parenthèses changent l'ordre des opérations",
          ['Les nombres sont différents', 'Le signe − est oublié dans B', 'La multiplication est interdite dans A'],
          'Dans B, on commence par la soustraction.'
        )
      ];
    }
  );

  MN(
    'b_fraccalc',
    () => {
      const d: any = pick([5, 7, 9]),
        a: any = R(1, 2),
        b: any = R(1, 2),
        e: any = R(2, 4);
      return [
        'Il faut calculer avec des fractions.',
        X('Ajouter des fractions de même dénominateur.', (f?: any) => [`{${a}|${d}} + {${b}|${d}} = {${f(a + b)}|${d}}`], 'On ajoute les numérateurs.'),
        X(
          'Multiplier des fractions.',
          (f?: any) => [`{${a}|${d}} × {3|4} = {${f(3 * a)}|${f(4 * d)}}`],
          'On multiplie les numérateurs, puis les dénominateurs.'
        ),
        X('Multiplier par un entier.', (f?: any) => [`${e} × {2|${d}} = {${f(2 * e)}|${d}}`], 'On multiplie seulement le numérateur.')
      ];
    },
    () => {
      const [a, b, c, d]: any = pick([
          [1, 2, 1, 6],
          [2, 3, 1, 9],
          [3, 4, 1, 8],
          [2, 5, 3, 10]
        ]),
        k: any = d / b;
      return [
        `On veut calculer {${a}|${b}} + {${c}|${d}}.`,
        X('Mettre au même dénominateur.', (f?: any) => [`{${a}|${b}} = {${f(a * k)}|${d}}`], `On multiplie les deux nombres par ${k}.`),
        X(
          'Calculer la somme et la différence.',
          (f?: any) => [`{${a}|${b}} + {${c}|${d}} = {${f(a * k + c)}|${d}}`, `{${a}|${b}} − {${c}|${d}} = {${f(a * k - c)}|${d}}`],
          'On garde le dénominateur commun.'
        ),
        C(`Quel est le résultat de 1 − {${c}|${d}} ?`, `{${d - c}|${d}}`, [`{${d - c}|${2 * d}}`, `{${d + c}|${d}}`, `{${c}|${d - 1}}`], `1 = {${d}|${d}}`)
      ];
    },
    () => {
      const n: any = pick([60, 120, 180]);
      return [
        `Un réservoir de ${n} L est plein. On utilise {1|3} de l'eau le matin et {1|4} de l'eau l'après-midi.`,
        X(
          'Calculer la fraction utilisée.',
          (f?: any) => [`{1|3} + {1|4} = {${f(4)}|12} + {${f(3)}|12}`, `Fraction utilisée : {${f(7)}|12}`],
          'Le dénominateur commun est 12.'
        ),
        X('Calculer la fraction restante.', (f?: any) => [`1 − {7|12} = {${f(5)}|12}`], '1 = {12|12}'),
        N('Calculer le volume restant, en litres.', (5 * n) / 12, `{5|12} × ${n} = ${(5 * n) / 12}`),
        X(
          'La moitié du reste sert à arroser les fleurs. Calculer la fraction correspondante du réservoir.',
          (f?: any) => [`{1|2} × {5|12} = {${f(5)}|${f(24)}}`],
          "Prendre la moitié, c'est multiplier par {1|2}."
        )
      ];
    }
  );

  MN(
    'b_droite',
    () => {
      const a: any = R(1, 7),
        i: any = R(2, 4),
        j: any = R(6, 9);
      return [
        [
          'On étudie les points A et B de cette droite graduée.',
          gradu(a, a + 1, 10, [
            ['A', i],
            ['B', j]
          ])
        ],
        N("Calculer la valeur d'un intervalle.", 0.1, '{1|10} = 0,1'),
        X('Donner les abscisses.', (f?: any) => [`A : ${f(v4(a + i / 10))}`, `B : ${f(v4(a + j / 10))}`], `On part de ${a}.`),
        C(
          `Entre quels nombres se trouve ${a},${i}5 ?`,
          `${a},${i} et ${a},${i + 1}`,
          [`${a},${i - 1} et ${a},${i}`, `${a},${i + 1} et ${a},${i + 2}`, `${a + 1} et ${a + 2}`],
          `${a},${i}5 est au milieu de l'intervalle.`
        )
      ];
    },
    () => {
      const [n, p]: any = pick([
          [4, 5],
          [5, 4],
          [5, 2],
          [4, 25]
        ]),
        a: any = -p * R(1, 2),
        b: any = a + n * p;
      return [
        [
          `La droite est graduée régulièrement de ${nf(a)} à ${b}.`,
          gradu(a, b, n, [
            ['A', 1],
            ['B', 3]
          ])
        ],
        X(
          "Calculer la valeur d'un intervalle.",
          (f?: any) => [`Écart : ${b} − (${nf(a)}) = ${f(b - a)}`, `Valeur d'un intervalle : ${f(p)}`],
          `{${b - a}|${n}} = ${p}`
        ),
        X('Donner les abscisses.', (f?: any) => [`A : ${f(a + p)}`, `B : ${f(a + 3 * p)}`], `On ajoute ${p} à chaque graduation.`),
        N('Calculer la distance AB, en unités.', 2 * p, `2 × ${p} = ${2 * p}`)
      ];
    },
    () => {
      const a: any = R(1, 3),
        [n, i, j]: any = pick([
          [4, 1, 3],
          [5, 2, 4],
          [8, 3, 6]
        ]);
      return [
        [
          `Le segment de ${a} à ${a + 1} est partagé en parts égales. On écrit les abscisses avec des fractions.`,
          gradu(a, a + 1, n, [
            ['A', i],
            ['B', j]
          ])
        ],
        X('Écrire les abscisses.', (f?: any) => [`A : ${a} + {${f(i)}|${n}}`, `B : ${a} + {${f(j)}|${n}}`], `L'unité est partagée en ${n} parts égales.`),
        X("Donner l'abscisse décimale des points.", (f?: any) => [`A : ${f(a + i / n)}`, `B : ${f(a + j / n)}`], `{${i}|${n}} = ${nf(i / n)}`),
        X("Écrire l'abscisse de A avec une seule fraction.", (f?: any) => [`{${f(a * n + i)}|${n}}`], `${a} = {${a * n}|${n}}`),
        N('Calculer la longueur AB, en écriture décimale.', (j - i) / n, `{${j - i}|${n}} = ${nf((j - i) / n)}`)
      ];
    }
  );

  MN(
    'b_simpl',
    () => {
      const a: any = R(3, 9),
        b: any = R(2, 6),
        c: any = R(2, 9);
      return [
        'Il faut écrire des expressions sous leur forme la plus simple.',
        X('Réduire des sommes.', (f?: any) => [`${a}_x + ${b}_x = ${f(a + b)}_x`, `${b + 9}_x − ${b}_x = ${f(9)}_x`], `${a} + ${b} = ${a + b}`),
        X('Réduire des produits.', (f?: any) => [`${b} × ${c}_x = ${f(b * c)}_x`, `_x × _x = _x^{${f(2)}}`], `${b} × ${c} = ${b * c}`),
        C(
          'Quelle expression ne peut pas être réduite ?',
          `${a}_x + ${c}`,
          [`${a}_x + _x`, `${a} × ${c}_x`, `${a}_x − 2_x`],
          "Un terme en _x et un nombre seul ne s'ajoutent pas."
        )
      ];
    },
    () => {
      const a: any = R(4, 7),
        b: any = R(4, 9),
        c: any = R(1, 2),
        d: any = R(1, 3),
        t: any = c === 1 ? '' : c;
      return [
        `On considère A = ${a}_x + ${b} − ${t}_x + ${d}.`,
        X('Réduire A.', (f?: any) => [`A = ${f(a - c)}_x + ${f(b + d)}`], br(`${a}_x − ${t}_x = ${nx(a - c)}`, `${b} + ${d} = ${b + d}`)),
        N('Calculer A pour _x = 2.', 2 * (a - c) + b + d, `${a - c} × 2 + ${b + d} = ${2 * (a - c) + b + d}`),
        C(
          `Une personne écrit ${a}_x + ${b} = ${a + b}_x. Quelle est son erreur ?`,
          'Elle ajoute des termes de natures différentes',
          ['Elle devait multiplier les deux nombres', 'Elle a oublié de développer', 'Elle devait enlever _x'],
          `${b} n'est pas multiplié par _x.`
        )
      ];
    },
    () => {
      const a: any = R(2, 6),
        b: any = R(2, 7);
      return [
        `Un rectangle a une largeur _x et une longueur _x + ${b}, en centimètres. Un carré a un côté égal à ${a}_x, en centimètres.`,
        X(
          'Exprimer les périmètres sous forme réduite.',
          (f?: any) => [`Rectangle : ${f(4)}_x + ${f(2 * b)}`, `Carré : ${f(4 * a)}_x`],
          `2 × (_x + _x + ${b}) = 4_x + ${2 * b}`
        ),
        X("Exprimer l'aire du carré.", (f?: any) => [`${f(a * a)}_x^{2}`], `${a}_x × ${a}_x = ${a * a}_x^{2}`),
        N('Calculer le périmètre du rectangle pour _x = 5, en cm.', 20 + 2 * b, `4 × 5 + ${2 * b} = ${20 + 2 * b}`),
        X('Réduire la somme des deux périmètres.', (f?: any) => [`${f(4 + 4 * a)}_x + ${f(2 * b)}`], `4_x + ${4 * a}_x = ${4 + 4 * a}_x`)
      ];
    }
  );

  MN(
    'b_valeur',
    () => {
      const a: any = R(2, 7),
        b: any = R(2, 9),
        x: any = R(3, 7);
      return [
        `On considère A = ${a}_x − ${b}.`,
        X(
          'Calculer A pour plusieurs valeurs de _x.',
          (f?: any) => [`Pour _x = ${x} : ${f(a * x - b)}`, `Pour _x = 0 : ${f(-b)}`, `Pour _x = 10 : ${f(10 * a - b)}`],
          `${a} × ${x} − ${b} = ${nf(a * x - b)}`
        ),
        N('Calculer _x^{2} pour _x = −3.', 9, '(−3) × (−3) = 9'),
        C(`Que vaut ${a}_x pour _x = 5 ?`, 5 * a, ['' + a + 5, a + 5, 5 * a + 1], `${a} × 5 = ${5 * a}`)
      ];
    },
    () => {
      const a: any = R(2, 4),
        b: any = R(2, 6),
        x: any = R(2, 5);
      return [
        `On considère B = ${a}_x^{2} − ${b}_x.`,
        X(
          `Calculer B pour _x = ${x}.`,
          (f?: any) => [`${a} × ${x}^{2} = ${f(a * x * x)}`, `${b} × ${x} = ${f(b * x)}`, `B = ${f(a * x * x - b * x)}`],
          'Le carré est calculé en premier.'
        ),
        X('Calculer B pour _x = −1.', (f?: any) => [`(−1)^{2} = ${f(1)}`, `B = ${f(a + b)}`], `${a} × 1 − ${b} × (−1) = ${a + b}`),
        C(
          `Une personne calcule ${a} × ${x}^{2} = ${(a * x) ** 2}. Quelle est son erreur ?`,
          `Elle a multiplié par ${a} avant de calculer le carré`,
          ['Elle a calculé le double au lieu du carré', 'Elle a oublié un signe −', `Elle a remplacé _x par ${x + 1}`],
          'La puissance est prioritaire sur la multiplication.'
        )
      ];
    },
    () => {
      const v: any = R(3, 5) * 10;
      return [
        "On estime la distance d'arrêt d'une voiture, en mètres, avec l'expression 0,3 × _v + 0,01 × _v^{2}, où _v est la vitesse en km/h.",
        X(
          `Calculer la distance d'arrêt à ${v} km/h.`,
          (f?: any) => [`0,3 × ${v} = ${f(v4(0.3 * v))}`, `0,01 × ${v}^{2} = ${f(v4(0.01 * v * v))}`, `Distance : ${f(v4(0.3 * v + 0.01 * v * v))} m`],
          `${v}^{2} = ${nf(v * v)}`
        ),
        N("Calculer la distance d'arrêt à 100 km/h, en mètres.", 130, '0,3 × 100 + 0,01 × 10 000 = 30 + 100 = 130'),
        N("Calculer la distance d'arrêt à 20 km/h, en mètres.", 10, '0,3 × 20 + 0,01 × 400 = 6 + 4 = 10'),
        C("La vitesse est multipliée par 5, de 20 à 100 km/h. Par combien la distance d'arrêt est-elle multipliée ?", 13, [5, 25, 10], '{130|10} = 13')
      ];
    }
  );

  MN(
    'b_equa',
    () => {
      const a: any = R(3, 9),
        x: any = R(2, 9),
        k: any = R(2, 7);
      return [
        'Il faut résoudre des équations simples.',
        X(
          'Résoudre.',
          (f?: any) => [`_x + ${a} = ${a + x}, donc _x = ${f(x)}`, `_x − ${a} = −1, donc _x = ${f(a - 1)}`, `${k}_x = ${k * 8}, donc _x = ${f(8)}`],
          'On fait la même opération aux deux membres.'
        ),
        C(`Quel nombre est solution de ${k}_x + 1 = ${2 * k + 1} ?`, 2, [1, 3, 2 * k], `${k} × 2 + 1 = ${2 * k + 1}`),
        N('Résoudre {_x|3} = 4. Donner la valeur de _x.', 12, '3 × 4 = 12')
      ];
    },
    () => {
      const a: any = R(3, 6),
        c: any = R(1, 2),
        x: any = R(2, 8),
        b: any = R(1, 9),
        d: any = (a - c) * x + b,
        t: any = c === 1 ? '' : c;
      return [
        `On veut résoudre ${a}_x + ${b} = ${t}_x + ${d}.`,
        X(
          'Regrouper les termes en _x.',
          (f?: any) => [`On soustrait ${t}_x aux deux membres.`, `${f(a - c)}_x + ${b} = ${d}`],
          `${a}_x − ${t}_x = ${nx(a - c)}`
        ),
        X('Terminer la résolution.', (f?: any) => [`${nx(a - c)} = ${f(d - b)}`, `_x = ${f(x)}`], `${d} − ${b} = ${d - b}`),
        X(
          'Vérifier dans chaque membre.',
          (f?: any) => [`${a} × ${x} + ${b} = ${f(a * x + b)}`, `${c === 1 ? '' : c + ' × '}${x} + ${d} = ${f(c * x + d)}`],
          'Les deux membres sont égaux.'
        )
      ];
    },
    () => {
      const a: any = R(3, 5),
        n: any = R(5, 9),
        i: any = 2 * n;
      return [
        `Une salle de sport propose deux tarifs. Tarif A : ${i} € d'inscription, puis ${a} € par séance. Tarif B : ${a + 2} € par séance, sans inscription. On note _x le nombre de séances.`,
        C(
          'Quelle équation permet de trouver le nombre de séances pour lequel les prix sont égaux ?',
          `${a}_x + ${i} = ${a + 2}_x`,
          [`${i}_x + ${a} = ${a + 2}_x`, `${a}_x = ${a + 2}_x + ${i}`, `${a}_x + ${i} = ${a + 2}`],
          "On écrit le prix de chaque tarif, puis l'égalité."
        ),
        X("Résoudre l'équation.", (f?: any) => [`2_x = ${f(i)}`, `_x = ${f(n)}`], `${a + 2}_x − ${a}_x = 2_x`),
        N('Calculer le prix commun, en euros.', (a + 2) * n, `${n} × ${a + 2} = ${(a + 2) * n}`),
        C(
          `Quel tarif est le plus intéressant pour ${n + 5} séances ?`,
          'Le tarif A',
          ['Le tarif B', "L'un ou l'autre, les prix sont égaux", 'On ne peut pas le savoir'],
          `Tarif A : ${a * (n + 5) + i} €. Tarif B : ${(a + 2) * (n + 5)} €.`
        )
      ];
    }
  );

  const TR: any = [
    [3, 4, 5],
    [6, 8, 10],
    [5, 12, 13],
    [9, 12, 15],
    [8, 15, 17]
  ];
  MN(
    'b_pyth',
    () => {
      const [a, b, c]: any = pick(TR);
      return [
        `Le triangle ABC est rectangle en B. On donne AB = ${a} cm et BC = ${b} cm.`,
        C("Quel côté est l'hypoténuse ?", '[AC]', ['[AB]', '[BC]', 'Aucun des trois'], "Elle est opposée à l'angle droit B."),
        X(
          'Calculer AC^{2}.',
          (f?: any) => [`AC^{2} = AB^{2} + BC^{2}`, `AC^{2} = ${f(a * a)} + ${f(b * b)} = ${f(c * c)}`],
          'On utilise le théorème de Pythagore.'
        ),
        N('Calculer AC, en cm.', c, `√${c * c} = ${c}`)
      ];
    },
    () => {
      const [a, b, c]: any = pick(TR);
      return [
        `Le triangle EFG est rectangle en F. On donne EG = ${c} cm et EF = ${a} cm.`,
        C(
          'Quelle égalité permet de calculer FG ?',
          `FG^{2} = ${c}^{2} − ${a}^{2}`,
          [`FG^{2} = ${c}^{2} + ${a}^{2}`, `FG = ${c} − ${a}`, `FG^{2} = ${a}^{2} − ${c}^{2}`],
          "[EG] est l'hypoténuse."
        ),
        X('Calculer FG.', (f?: any) => [`FG^{2} = ${f(c * c - a * a)}`, `FG = ${f(b)} cm`], `${c * c} − ${a * a} = ${b * b}`),
        N("Calculer l'aire du triangle EFG, en cm².", (a * b) / 2, `{${a} × ${b}|2} = ${(a * b) / 2}`)
      ];
    },
    () => {
      const [a, b, c]: any = pick([
          [3, 4, 5],
          [6, 8, 10]
        ]),
        o: any = alea() < 0.5,
        d: any = o ? c : c + 1;
      return [
        `Une personne vérifie qu'une étagère est perpendiculaire au mur. Depuis le coin, elle marque un point à ${a} dm sur le mur et un point à ${b} dm sur l'étagère. Ces deux points sont distants de ${d} dm.`,
        X('Calculer séparément.', (f?: any) => [`${d}^{2} = ${f(d * d)}`, `${a}^{2} + ${b}^{2} = ${f(c * c)}`], `${a * a} + ${b * b} = ${c * c}`),
        X(
          'Conclure.',
          (f?: any) => [`Les deux résultats sont ${S3(f, o, 'égaux', 'différents')}.`, `L'étagère ${S3(f, o, 'est', "n'est pas")} perpendiculaire au mur.`],
          o ? "C'est la réciproque du théorème de Pythagore." : 'Dans un triangle rectangle, les deux résultats seraient égaux.'
        ),
        N(
          'Une échelle de 13 dm est posée contre un mur vertical. Son pied est à 5 dm du mur, sur un sol horizontal. Calculer la hauteur atteinte, en dm.',
          12,
          '√(169 − 25) = √144 = 12'
        )
      ];
    }
  );

  MN(
    'b_conv',
    () => {
      const a: any = R(12, 95) / 10,
        b: any = R(2, 9);
      return [
        'Il faut convertir des longueurs, des masses et des contenances.',
        X('Convertir des longueurs.', (f?: any) => [`${nf(a)} km = ${f(v4(a * 1000))} m`, `${b}5 mm = ${f(b + 0.5)} cm`], '1 km = 1 000 m et 1 cm = 10 mm'),
        X(
          'Convertir des masses et des contenances.',
          (f?: any) => [`${b} kg = ${f(1000 * b)} g`, `${b}0 cL = ${f(b / 10)} L`],
          '1 kg = 1 000 g et 1 L = 100 cL'
        ),
        C('Que signifie « kilo » ?', '1 000 fois plus', ['100 fois plus', '1 000 fois moins', '10 fois plus'], '1 kg = 1 000 g')
      ];
    },
    () => {
      const g: any = pick([20, 25, 33, 50]),
        n: any = pick([6, 12]);
      return [
        `Un pack contient ${n} bouteilles de ${g} cL.`,
        X('Calculer la contenance du pack.', (f?: any) => [`En cL : ${f(g * n)}`, `En L : ${f((g * n) / 100)}`], `${n} × ${g} = ${g * n}`),
        N("Calculer la contenance d'une bouteille, en mL.", g * 10, '1 cL = 10 mL'),
        N('Un sirop se dose à 15 mL par verre. Calculer le nombre de verres préparés avec 0,75 L de sirop.', 50, '0,75 L = 750 mL et {750|15} = 50')
      ];
    },
    () => {
      const m: any = pick([350, 450, 550]),
        k: any = R(2, 4);
      return [
        `Un colis contient ${k} livres de ${m} g et un jeu de 1,2 kg. Le carton vide pèse 150 g.`,
        X('Exprimer les masses en grammes.', (f?: any) => [`Livres : ${f(k * m)} g`, `Jeu : ${f(1200)} g`], `${k} × ${m} = ${nf(k * m)}`),
        N('Calculer la masse totale du colis, en kg.', (k * m + 1350) / 1000, `${nf(k * m)} + 1 200 + 150 = ${nf(k * m + 1350)}, en grammes`),
        N('Le colis a une longueur de 0,4 m. Exprimer cette longueur en mm.', 400, '0,4 m = 40 cm = 400 mm'),
        C(
          'Une personne écrit 1,2 kg = 120 g. Quelle est son erreur ?',
          'Elle a multiplié par 100 au lieu de 1 000',
          ['Elle a divisé par 10', 'Elle a multiplié par 10 000', 'Elle a oublié la masse du carton'],
          '1,2 × 1 000 = 1 200'
        )
      ];
    }
  );

  MN(
    'b_aires',
    () => {
      const b: any = 2 * R(3, 7),
        h: any = R(3, 9),
        r: any = R(2, 9);
      return [
        'Il faut calculer des aires usuelles.',
        N(`Un triangle a une base de ${b} cm et une hauteur de ${h} cm. Calculer son aire, en cm².`, (b * h) / 2, `{${b} × ${h}|2} = ${(b * h) / 2}`),
        N(`Un rectangle mesure ${b + 1} cm sur ${h} cm. Calculer son aire, en cm².`, (b + 1) * h, `${b + 1} × ${h} = ${(b + 1) * h}`),
        X(`Donner l'aire exacte d'un disque de rayon ${r} cm.`, (f?: any) => [`π × ${r}^{2} = ${f(r * r)}π cm²`], `${r} × ${r} = ${r * r}`)
      ];
    },
    () => {
      const L: any = R(9, 12),
        l: any = 2 * R(2, 4);
      return [
        `Une figure est formée d'un rectangle de ${L} cm sur ${l} cm et d'un triangle posé sur un côté de ${l} cm. La hauteur du triangle par rapport à ce côté est de 3 cm.`,
        X('Calculer les aires.', (f?: any) => [`Rectangle : ${f(L * l)} cm²`, `Triangle : ${f(1.5 * l)} cm²`], `{${l} × 3|2} = ${1.5 * l}`),
        N("Calculer l'aire de la figure, en cm².", L * l + 1.5 * l, `${L * l} + ${1.5 * l} = ${L * l + 1.5 * l}`),
        C(
          "Une personne calcule l'aire du triangle avec base × hauteur. Que trouve-t-elle ?",
          "Le double de l'aire du triangle",
          ["La moitié de l'aire du triangle", 'Le périmètre du triangle', "L'aire exacte du triangle"],
          'Il faut diviser le produit par 2.'
        )
      ];
    },
    () => {
      const c: any = pick([4, 6, 10]),
        r: any = c / 2,
        A: any = rnd(Math.PI * r * r, 1);
      return [
        `Dans une plaque carrée de ${c} dm de côté, on découpe le plus grand disque possible.`,
        N('Calculer le rayon du disque, en dm.', r, `{${c}|2} = ${r}`),
        N("Calculer l'aire du disque, en dm². Arrondir au dixième.", A, `π × ${r}^{2} ≈ ${nf(A)}`),
        N("Calculer l'aire des chutes, en dm², à partir de cet arrondi.", v4(c * c - A), `${c * c} − ${nf(A)} = ${nf(v4(c * c - A))}`),
        C(
          "On double le rayon d'un disque. Que devient son aire ?",
          'Elle est multipliée par 4',
          ['Elle est multipliée par 2', 'Elle est multipliée par π', 'Elle augmente de 4 dm²'],
          "L'aire dépend du carré du rayon."
        )
      ];
    }
  );

  MN(
    'b_volumes',
    () => {
      const [a, b, h]: any = [R(3, 6), R(2, 5), R(2, 9)],
        c: any = R(2, 5);
      return [
        'Il faut calculer des volumes usuels.',
        N(`Un pavé droit mesure ${a} cm, ${b} cm et ${h} cm. Calculer son volume, en cm³.`, a * b * h, `${a} × ${b} × ${h} = ${a * b * h}`),
        N(`Calculer le volume d'un cube de ${c} cm d'arête, en cm³.`, c ** 3, `${c} × ${c} × ${c} = ${c ** 3}`),
        N(`Un prisme droit a une base de ${a + 20} cm² et une hauteur de 10 cm. Calculer son volume, en cm³.`, 10 * a + 200, `${a + 20} × 10 = ${10 * a + 200}`)
      ];
    },
    () => {
      const r: any = pick([3, 4, 5]),
        h: any = pick([10, 12, 20]),
        V: any = r * r * h;
      return [
        `Une bougie cylindrique a un rayon de ${r} cm et une hauteur de ${h} cm.`,
        X('Calculer les valeurs exactes.', (f?: any) => [`Aire de la base : ${f(r * r)}π cm²`, `Volume : ${f(V)}π cm³`], `${r}^{2} = ${r * r}`),
        N("Calculer le volume, en cm³. Arrondir à l'unité.", Math.round(Math.PI * V), `${V}π ≈ ${nf(Math.round(Math.PI * V))}`),
        C(
          'La bougie brûle et sa hauteur est divisée par 2. Que devient son volume ?',
          'Il est divisé par 2',
          ['Il est divisé par 4', 'Il est divisé par 8', 'Il ne change pas'],
          'Le volume est proportionnel à la hauteur.'
        )
      ];
    },
    () => {
      const L: any = pick([50, 80]),
        l: any = pick([30, 40]),
        h: any = pick([20, 30]),
        V: any = (L * l * h) / 1000;
      return [
        `Un bac de ${L} cm sur ${l} cm est rempli de terre sur ${h} cm de hauteur. La terre est vendue par sacs de 20 L.`,
        X('Calculer le volume de terre.', (f?: any) => [`En cm³ : ${f(V * 1000)}`, `En L : ${f(V)}`], '1 000 cm³ = 1 L'),
        N('Calculer le nombre de sacs à acheter.', Math.ceil(V / 20), `{${V}|20} = ${nf(V / 20)}${V % 20 ? ". On prend l'entier supérieur." : ''}`),
        N(
          "On verse 6 L d'eau dans un aquarium dont le fond mesure 30 cm sur 20 cm. Calculer la hauteur de l'eau, en cm.",
          10,
          '6 L = 6 000 cm³ et {6 000|600} = 10'
        ),
        N("Toutes les arêtes d'un cube sont multipliées par 2. Par combien son volume est-il multiplié ?", 8, '2 × 2 × 2 = 8')
      ];
    }
  );

  MN(
    'b_proba',
    () => {
      const r: any = R(2, 3),
        v: any = R(4, 5),
        j: any = 10 - r - v;
      return [
        `Un sac contient ${r} jetons rouges, ${v} jetons verts et ${j} jetons jaunes. On tire un jeton au hasard.`,
        X('Calculer des probabilités, en écriture décimale.', (f?: any) => [`Rouge : ${f(r / 10)}`, `Vert : ${f(v / 10)}`], `{${r}|10} = ${nf(r / 10)}`),
        N('Calculer la probabilité de ne pas tirer un jeton vert.', v4(1 - v / 10), `1 − ${nf(v / 10)} = ${nf(v4(1 - v / 10))}`),
        C('Quelle valeur ne peut pas être une probabilité ?', '1,2', ['0', '{1|3}', '0,05'], 'Une probabilité est comprise entre 0 et 1.')
      ];
    },
    () => {
      const m: any = R(14, 17);
      return [
        'On lance un dé équilibré à vingt faces, numérotées de 1 à 20.',
        X(
          'Calculer des probabilités.',
          (f?: any) => [`Obtenir un multiple de 5 : {${f(4)}|20}`, `Obtenir un nombre plus grand que ${m} : {${f(20 - m)}|20}`],
          `Multiples de 5 : 5, 10, 15 et 20. Nombres plus grands que ${m} : de ${m + 1} à 20.`
        ),
        X(
          "Écrire autrement la probabilité d'obtenir un multiple de 5.",
          (f?: any) => [`Écriture décimale : ${f(0.2)}`, `Pourcentage : ${f(20)} %`],
          '{4|20} = {1|5} = 0,2'
        ),
        C(
          'Quel événement est le contraire de « obtenir un nombre pair » ?',
          'Obtenir un nombre impair',
          ['Obtenir un nombre plus petit que 10', 'Obtenir 1', 'Obtenir un multiple de 5'],
          'Il contient toutes les autres issues.'
        )
      ];
    },
    () => {
      const n: any = pick([200, 400, 600]),
        p: any = pick([10, 20]),
        d: any = pick([4, 5]),
        g: any = (n * p) / 100;
      return [
        `Une loterie propose ${n} billets. ${p} % des billets sont gagnants. Parmi les billets gagnants, {1|${d}} donnent un vélo.`,
        N('Calculer le nombre de billets gagnants.', g, `${n} × {${p}|100} = ${g}`),
        N('Calculer le nombre de vélos.', g / d, `{${g}|${d}} = ${g / d}`),
        N('Calculer la probabilité de gagner un vélo avec un billet, en écriture décimale.', v4(g / d / n), `{${g / d}|${n}} = ${nf(v4(g / d / n))}`),
        C(
          'Une personne perd avec ses trois premiers billets. Que peut-on dire ?',
          'Ce résultat est possible, car la plupart des billets sont perdants',
          ['Elle gagnera forcément avec le quatrième', 'La loterie est truquée', 'La probabilité de gagner est égale à 0'],
          `${100 - p} % des billets sont perdants.`
        )
      ];
    }
  );

  MN(
    'b_freq',
    () => {
      const [a, b, c]: any = pick([
        [10, 8, 7],
        [12, 8, 5],
        [9, 6, 10]
      ]);
      return [
        `On demande à 25 élèves leur saison préférée.${croise(['Été', 'Hiver', 'Autre'], [['Effectif', a, b, c]], 'Saison')}`,
        X('Calculer des fréquences, en écriture décimale.', (f?: any) => [`Été : ${f(a / 25)}`, `Hiver : ${f(b / 25)}`], `{${a}|25} = ${nf(a / 25)}`),
        N('Écrire la fréquence de « été » en pourcentage.', 4 * a, `${nf(a / 25)} = {${4 * a}|100}`),
        N('Calculer la somme des trois fréquences.', 1, `{${a} + ${b} + ${c}|25} = {25|25} = 1`)
      ];
    },
    () => {
      const n: any = pick([40, 80, 200]),
        t: any = pick([0.3, 0.4]);
      return [
        `Une enquête porte sur ${n} personnes. La fréquence de la réponse « train » est ${nf(t)}. Celle de la réponse « voiture » est 25 %. Les autres personnes prennent l'avion.`,
        X('Calculer les effectifs.', (f?: any) => [`Train : ${f(n * t)}`, `Voiture : ${f(n / 4)}`], `${nf(t)} × ${n} = ${n * t}`),
        N('Calculer la fréquence de la réponse « avion », en écriture décimale.', v4(0.75 - t), `1 − ${nf(t)} − 0,25 = ${nf(v4(0.75 - t))}`),
        C(
          'Quel calcul donne une fréquence ?',
          '{effectif de la valeur|effectif total}',
          ['{effectif total|effectif de la valeur}', 'effectif de la valeur × 100', 'effectif total − effectif de la valeur'],
          'La fréquence est une part du total.'
        )
      ];
    },
    () => {
      const a: any = pick([12, 15, 18]),
        b: any = pick([14, 18]),
        A: any = a / 0.3,
        B: any = b / 0.4,
        o: any = A > B;
      return [
        `Dans un club A de 30 membres, ${a} sont débutants. Dans un club B de 40 membres, ${b} sont débutants.`,
        X(
          'Calculer la fréquence des débutants, en pourcentage.',
          (f?: any) => [`Club A : ${f(Math.round(A))} %`, `Club B : ${f(v4(B))} %`],
          br(`{${a}|30} = ${nf(a / 30)}`, `{${b}|40} = ${nf(b / 40)}`)
        ),
        C(
          'Dans quel club la part de débutants est-elle la plus grande ?',
          o ? 'Le club A' : 'Le club B',
          [o ? 'Le club B' : 'Le club A', 'Les deux parts sont égales', 'On ne peut pas comparer des clubs de tailles différentes'],
          'On compare les fréquences, pas les effectifs.'
        ),
        X('On réunit les deux clubs.', (f?: any) => [`Nombre de débutants : ${f(a + b)}`, `Nombre de membres : ${f(70)}`], `${a} + ${b} = ${a + b}`),
        N(
          "Calculer la fréquence des débutants dans cet ensemble, en pourcentage. Arrondir à l'unité.",
          Math.round((a + b) / 0.7),
          `{${a + b}|70} ≈ ${nf(rnd((a + b) / 70, 3))}`
        )
      ];
    }
  );

  MN(
    'b_moy',
    () => {
      const m: any = R(9, 15);
      return [
        `Voici quatre notes :${D([m - 2, m + 3, m + 1, m - 2].join(' ; '))}`,
        X('Calculer la moyenne.', (f?: any) => [`Somme : ${f(4 * m)}`, `Moyenne : ${f(m)}`], `{${4 * m}|4} = ${m}`),
        N("Calculer l'étendue.", 5, `${m + 3} − ${m - 2} = 5`),
        C(
          'Une moyenne peut-elle être plus grande que toutes les valeurs de la série ?',
          'Non, elle est comprise entre la plus petite et la plus grande valeur',
          ['Oui, si la série est longue', 'Oui, si les valeurs sont égales', 'Non, elle est toujours égale à une valeur de la série'],
          'La moyenne correspond à un partage égal.'
        )
      ];
    },
    () => {
      const m: any = R(20, 30),
        n: any = R(4, 6);
      return [
        `Pendant ${n} jours, un commerce a accueilli en moyenne ${m} clients par jour.`,
        N('Calculer le nombre total de clients.', n * m, `${n} × ${m} = ${n * m}`),
        N(`Le jour suivant, il accueille ${m + n + 1} clients. Calculer la nouvelle moyenne.`, m + 1, `{${n * m} + ${m + n + 1}|${n + 1}} = ${m + 1}`),
        C(
          "On ajoute 5 à toutes les valeurs d'une série. Que devient la moyenne ?",
          'Elle augmente de 5',
          ['Elle ne change pas', 'Elle est multipliée par 5', `Elle augmente de ${5 * n}`],
          'Chaque valeur augmente de 5, donc le partage égal aussi.'
        )
      ];
    },
    () => {
      const a: any = R(10, 13),
        b: any = a + 3;
      return [
        `Dans une classe, 10 élèves du groupe 1 ont une moyenne de ${a} et 20 élèves du groupe 2 ont une moyenne de ${b}.`,
        X(
          'Calculer la somme des notes de chaque groupe.',
          (f?: any) => [`Groupe 1 : ${f(10 * a)}`, `Groupe 2 : ${f(20 * b)}`],
          "Somme = nombre d'élèves × moyenne"
        ),
        N('Calculer la moyenne de la classe.', a + 2, `{${10 * a} + ${20 * b}|30} = ${a + 2}`),
        C(
          `Pourquoi la moyenne n'est-elle pas ${nf((a + b) / 2)} ?`,
          "Les deux groupes n'ont pas le même nombre d'élèves",
          ['Il faut arrondir le résultat', 'Les notes sont sur 20', 'Le groupe 1 a une moyenne plus faible'],
          "Le groupe 2 compte deux fois plus d'élèves."
        ),
        N(
          'Un élève a une moyenne de 12 sur trois contrôles. Ses deux premières notes sont 10 et 11. Calculer la troisième.',
          15,
          '3 × 12 = 36 et 36 − 10 − 11 = 15'
        )
      ];
    }
  );

  MN(
    'b_med',
    () => {
      const O: any = [R(1, 3), R(4, 6), R(7, 9), R(10, 13), R(14, 18)];
      let L: any = shuffle(O);
      if (L.join() === O.join()) L = [...O].reverse();
      return [
        `Voici une série de cinq valeurs :${D(L.join(' ; '))}`,
        X(
          "Ranger les valeurs dans l'ordre croissant.",
          (f?: any) => [
            O.slice(0, 3)
              .map((v?: any) => f(v))
              .join(' ; ') + ' ;',
            O.slice(3)
              .map((v?: any) => f(v))
              .join(' ; ')
          ],
          'On commence par la plus petite valeur.'
        ),
        N('Donner la médiane.', O[2], "C'est la troisième valeur : il y en a deux avant et deux après."),
        N("Calculer l'étendue.", O[4] - O[0], `${O[4]} − ${O[0]} = ${O[4] - O[0]}`)
      ];
    },
    () => {
      const a: any = R(4, 8),
        O: any = [a, a + 2, a + 5, a + 7, a + 8, a + 14];
      return [
        `Voici les durées de six trajets, en minutes, dans l'ordre croissant :${D(O.join(' ; '))}`,
        N('Calculer la médiane, en minutes.', a + 6, `{${a + 5} + ${a + 7}|2} = ${a + 6}`),
        N('Calculer la moyenne, en minutes.', a + 6, `{${sum(O)}|6} = ${a + 6}`),
        X(
          'Le dernier trajet dure finalement 12 minutes de plus.',
          (f?: any) => [`Nouvelle médiane : ${f(a + 6)} min`, `Nouvelle moyenne : ${f(a + 8)} min`],
          'Le total augmente de 12, donc la moyenne augmente de {12|6} = 2.'
        ),
        C(
          'Que montre cette modification ?',
          'La moyenne a changé, mais pas la médiane',
          ['La médiane a changé, mais pas la moyenne', 'La moyenne et la médiane sont toujours égales', "La moyenne et la médiane n'ont pas changé"],
          'La médiane dépend seulement des valeurs du milieu.'
        )
      ];
    },
    () => {
      const s: any = R(17, 19) * 100;
      return [
        `Dans une petite entreprise, les cinq salaires mensuels sont, en euros :${D([s, s + 100, s + 200, s + 300, s + 1900].map((v?: any) => nf(v)).join(' ; '))}`,
        N('Donner le salaire médian, en euros.', s + 200, "C'est la troisième des cinq valeurs."),
        N('Calculer le salaire moyen, en euros.', s + 500, `{${nf(5 * s + 2500)}|5} = ${nf(s + 500)}`),
        C(
          'Que signifie le salaire médian ?',
          "Il y a autant de salaires avant lui qu'après lui dans la série rangée",
          ["C'est le salaire le plus fréquent", "C'est le salaire obtenu par un partage égal", "C'est la moitié du plus grand salaire"],
          'La médiane partage la série rangée en deux groupes de même effectif.'
        ),
        C(
          'Pourquoi le salaire moyen est-il plus grand que le salaire médian ?',
          'Un salaire est beaucoup plus élevé que les autres',
          ['La moyenne est toujours plus grande que la médiane', 'Il y a un nombre impair de salaires', "Les salaires sont rangés dans l'ordre croissant"],
          `Le salaire de ${nf(s + 1900)} € augmente la moyenne.`
        )
      ];
    }
  );

  MN(
    'b_evol',
    () => {
      const p: any = pick([40, 50, 80, 120]),
        t: any = pick([10, 20]),
        v: any = (p * t) / 100;
      return [
        `Un article coûte ${p} €. On étudie une évolution de ${t} % de son prix.`,
        N(`Calculer ${t} % de ${p} €, en euros.`, v, `${p} × {${t}|100} = ${v}`),
        X(
          'Calculer le nouveau prix dans chaque cas.',
          (f?: any) => [`Après une augmentation : ${f(p + v)} €`, `Après une réduction : ${f(p - v)} €`],
          'On ajoute ou on retire la variation.'
        ),
        C(
          `Par quel nombre multiplie-t-on un prix qui augmente de ${t} % ?`,
          nf(1 + t / 100),
          [nf(t / 100), nf(1 - t / 100), '' + (t + 1)],
          `100 % + ${t} % = ${100 + t} %`
        )
      ];
    },
    () => {
      const p: any = pick([60, 80, 200]),
        t: any = pick([15, 25, 30, 40]),
        q: any = (100 - t) / 100;
      return [
        `Une veste à ${p} € est vendue avec une réduction de ${t} %.`,
        X(
          'Trouver le nombre par lequel le prix est multiplié.',
          (f?: any) => [`100 % − ${t} % = ${f(100 - t)} %`, `Écriture décimale : ${f(q)}`],
          "C'est la part du prix qui reste à payer."
        ),
        N('Calculer le nouveau prix, en euros.', v4(p * q), `${p} × ${nf(q)} = ${nf(v4(p * q))}`),
        C(
          'Un prix est multiplié par 0,95. Quelle est son évolution ?',
          'Une réduction de 5 %',
          ['Une réduction de 95 %', 'Une augmentation de 5 %', 'Une réduction de 0,95 %'],
          '1 − 0,95 = 0,05 = 5 %'
        )
      ];
    },
    () => {
      const p: any = pick([100, 200, 400]),
        [a, b]: any = pick([
          [10, 20],
          [10, 30],
          [20, 20],
          [20, 30],
          [10, 10]
        ]),
        g: any = v4(((100 + a) * (100 - b)) / 10000),
        q: any = (p * (100 + a)) / 100;
      return [
        `Le prix d'un billet de ${p} € augmente de ${a} %, puis baisse de ${b} %.`,
        X(
          'Calculer les prix successifs.',
          (f?: any) => [`Après l'augmentation : ${f(q)} €`, `Après la baisse : ${f(v4(p * g))} €`],
          br(`${p} × ${nf(1 + a / 100)} = ${q}`, `${q} × ${nf(1 - b / 100)} = ${nf(v4(p * g))}`)
        ),
        N('Par quel nombre le prix de départ est-il multiplié en tout ?', g, `${nf(1 + a / 100)} × ${nf(1 - b / 100)} = ${nf(g)}`),
        N('Calculer la baisse totale, en pourcentage.', v4(100 - 100 * g), `1 − ${nf(g)} = ${nf(v4(1 - g))}`),
        N('Après une augmentation de 25 %, un abonnement coûte 50 €. Calculer son ancien prix, en euros.', 40, '{50|1,25} = 40')
      ];
    }
  );
}
