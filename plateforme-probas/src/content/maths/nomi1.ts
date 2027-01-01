/* Contenu migré depuis Maths en série (src/nomi1.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea } from '../../engine/random';
import { X, br, N } from '../runtime';
import { oN, v4, eg, croise } from '../probas/outils';
import { MN, C } from '../notions/petits';
import { nf, shuffle, R, pick, rnd } from './content';
import { sum } from './brevet';
/* =================== TERMINALE : petits exercices à plusieurs questions, par notion et par niveau =================== */
{
  const f2: any = (f?: any, a?: any, b?: any) => `{${f(a)}|${f(b)}}`,
    pp: any = (v?: any) => (v < 0 ? `(${nf(v)})` : nf(v)),
    sg: any = (v?: any) => (v < 0 ? `− ${nf(-v)}` : `+ ${nf(v)}`),
    D: any = (t?: any) => `<div class="don">${t}</div>`,
    suiv: any = (a?: any, g?: any, n?: any) => Array.from({ length: n }, (_?: any, k?: any) => g(a, k));
  const SV_: any = ['croissante', 'décroissante', 'constante'];

  MN(
    'n_suite',
    () => {
      const L: any = shuffle([R(12, 19), R(21, 29), R(31, 39), R(41, 49), R(51, 59)]);
      return [
        `Une salle note le nombre d'entrées de chaque jour. Voici les cinq premiers résultats, dans l'ordre :${D(L.join(' ; '))}On note u~n le nombre d'entrées du jour _n.`,
        X(
          'Donner la valeur de chaque terme.',
          (f?: any) => [`u~1 = ${f(L[0])}`, `u~3 = ${f(L[2])}`, `u~5 = ${f(L[4])}`],
          'Le petit nombre écrit en bas est le rang du terme.'
        ),
        X(`Trouver le rang du terme égal à ${L[3]}.`, (f?: any) => [`Ce terme est u~n avec _n = ${f(4)}.`], `${L[3]} est le 4^{e} nombre de la liste.`),
        X('Calculer la différence entre les deux premiers termes.', (f?: any) => [`u~2 − u~1 = ${f(L[1] - L[0])}`], `${L[1]} − ${L[0]} = ${nf(L[1] - L[0])}`)
      ];
    },
    () => {
      const a: any = R(3, 8),
        b: any = R(2, 15);
      return [
        `Une suite est définie pour tout rang _n par la formule :${D(`u~n = ${a}_n + ${b}`)}`,
        X(
          'Calculer les trois premiers termes.',
          (f?: any) => [`u~1 = ${f(a + b)}`, `u~2 = ${f(2 * a + b)}`, `u~3 = ${f(3 * a + b)}`],
          br(`${a} × 1 + ${b} = ${a + b}`, `${a} × 2 + ${b} = ${2 * a + b}`, `${a} × 3 + ${b} = ${3 * a + b}`)
        ),
        N('Calculer u~[20].', 20 * a + b, `${a} × 20 + ${b} = ${20 * a + b}`),
        X(
          `Trouver le rang du terme égal à ${12 * a + b}.`,
          (f?: any) => [`${a}_n = ${f(12 * a)}`, `_n = ${f(12)}`],
          `${12 * a + b} − ${b} = ${12 * a} et {${12 * a}|${a}} = 12`
        ),
        C(
          'Que représente _n dans cette formule ?',
          'Le rang du terme',
          ['La valeur du terme', 'Le premier terme', 'Le nombre total de termes'],
          '_n indique la position du terme dans la suite.'
        )
      ];
    },
    () => {
      const p: any = pick([2, 3]),
        c: any = R(1, 4);
      return [
        `On construit des carrés avec des jetons. Le motif _n est un carré de _n rangées de _n jetons, auquel on ajoute ${c * 4} jetons autour. On note u~n le nombre de jetons du motif _n.`,
        X(
          'Calculer le nombre de jetons des motifs 1, 2 et 3.',
          (f?: any) => [`u~1 = ${f(1 + 4 * c)}`, `u~2 = ${f(4 + 4 * c)}`, `u~3 = ${f(9 + 4 * c)}`],
          br(`1 × 1 + ${4 * c} = ${1 + 4 * c}`, `2 × 2 + ${4 * c} = ${4 + 4 * c}`, `3 × 3 + ${4 * c} = ${9 + 4 * c}`)
        ),
        C(
          'Quelle formule donne u~n ?',
          `_n^{2} + ${4 * c}`,
          [`2_n + ${4 * c}`, `${4 * c}_n + 1`, `_n^{2} × ${4 * c}`],
          'Un carré de _n rangées de _n jetons contient _n^{2} jetons.'
        ),
        N('Calculer le nombre de jetons du motif 10.', 100 + 4 * c, `10^{2} + ${4 * c} = ${100 + 4 * c}`),
        X(
          `Une personne a ${64 + 4 * c} jetons. Trouver le motif qu'elle peut construire avec tous les jetons.`,
          (f?: any) => [`_n^{2} = ${f(64)}`, `_n = ${f(8)}`],
          `${64 + 4 * c} − ${4 * c} = 64 et 8^{2} = 64`
        )
      ];
    }
  );

  MN(
    'geo_reco',
    () => {
      const a: any = R(2, 6),
        q: any = pick([2, 3]),
        r: any = R(3, 9),
        b: any = R(5, 20);
      return [
        `Voici les premiers termes de deux suites :${D(`(u~n) : ${suiv(a, (x?: any, k?: any) => x * q ** k, 4).join(' ; ')}<br>(v~n) : ${suiv(b, (x?: any, k?: any) => x + r * k, 4).join(' ; ')}`)}`,
        X(
          'Calculer les quotients de la suite (u~n).',
          (f?: any) => [`{u~2|u~1} = ${f(q)}`, `{u~3|u~2} = ${f(q)}`, `{u~4|u~3} = ${f(q)}`],
          `Chaque terme est égal au précédent multiplié par ${q}.`
        ),
        X(
          'Calculer les différences de la suite (v~n).',
          (f?: any) => [`v~2 − v~1 = ${f(r)}`, `v~3 − v~2 = ${f(r)}`, `v~4 − v~3 = ${f(r)}`],
          `On ajoute ${r} à chaque étape.`
        ),
        X(
          'Donner la nature de chaque suite.',
          (f?: any) => [
            `(u~n) semble ${oN(f, 'géométrique', ['arithmétique', 'géométrique'])}, de raison ${f(q)}.`,
            `(v~n) semble ${oN(f, 'arithmétique', ['arithmétique', 'géométrique'])}, de raison ${f(r)}.`
          ],
          'Quotients égaux : suite géométrique. Différences égales : suite arithmétique.'
        )
      ];
    },
    () => {
      const t: any = pick([5, 10, 20]),
        P: any = pick([200, 400, 800]),
        e: any = R(3, 9) * 5;
      return [
        `Deux salles de sport augmentent leur tarif annuel. La salle A demande ${P} € la première année, puis ${t} % de plus chaque année. La salle B demande ${P} € la première année, puis ${e} € de plus chaque année.`,
        X(
          'Calculer les tarifs de la deuxième année.',
          (f?: any) => [`Salle A : ${f(P * (1 + t / 100))} €`, `Salle B : ${f(P + e)} €`],
          br(`${P} × ${nf(1 + t / 100)} = ${nf(P * (1 + t / 100))}`, `${P} + ${e} = ${P + e}`)
        ),
        X(
          'Donner la nature de chaque suite de tarifs.',
          (f?: any) => [
            `Salle A : suite ${oN(f, 'géométrique', ['arithmétique', 'géométrique'])}`,
            `Salle B : suite ${oN(f, 'arithmétique', ['arithmétique', 'géométrique'])}`
          ],
          'Un même pourcentage donne une multiplication. Un même montant donne une addition.'
        ),
        X(
          'Donner la raison de chaque suite.',
          (f?: any) => [`Salle A : _q = ${f(1 + t / 100)}`, `Salle B : _r = ${f(e)}`],
          `Augmenter de ${t} %, c'est multiplier par ${nf(1 + t / 100)}.`
        )
      ];
    },
    () => {
      const a: any = R(2, 5) * 4,
        w: any = pick([
          [1, 2, 4, 8],
          [1, 1.5, 2.25, 3.375]
        ]),
        L: any = [a, a * 1.5, a * 2.25],
        M_: any = [a, a * 1.5, a * 2];
      return [
        `On connaît les trois premiers termes de deux suites :${D(`(u~n) : ${L.map((z?: any) => nf(z)).join(' ; ')}<br>(v~n) : ${M_.map((z?: any) => nf(z)).join(' ; ')}`)}`,
        X(
          'Calculer les quotients et les différences utiles.',
          (f?: any) => [`{u~2|u~1} = ${f(1.5)} et {u~3|u~2} = ${f(1.5)}`, `v~2 − v~1 = ${f(a / 2)} et v~3 − v~2 = ${f(a / 2)}`],
          'On teste les quotients pour (u~n) et les différences pour (v~n).'
        ),
        C(
          'Les deux suites ont les mêmes deux premiers termes. Que faut-il en conclure ?',
          'Deux termes ne suffisent pas pour reconnaître une suite',
          ['Les deux suites sont identiques', 'Les deux suites sont géométriques', "Il y a une erreur dans l'énoncé"],
          'Il faut vérifier plusieurs termes, ou connaître la règle de construction.'
        ),
        X(
          'Calculer le quatrième terme de chaque suite, si la même règle continue.',
          (f?: any) => [`u~4 = ${f(a * 3.375)}`, `v~4 = ${f(a * 2.5)}`],
          br(`${nf(a * 2.25)} × 1,5 = ${nf(a * 3.375)}`, `${nf(a * 2)} + ${nf(a / 2)} = ${nf(a * 2.5)}`)
        )
      ];
    }
  );

  MN(
    'geo_suiv',
    () => {
      const a: any = R(3, 9),
        q: any = R(2, 4);
      return [
        `La suite (u~n) est géométrique, de premier terme u~1 = ${a} et de raison _q = ${q}.`,
        X(
          'Calculer les trois termes suivants.',
          (f?: any) => [`u~2 = ${f(a * q)}`, `u~3 = ${f(a * q * q)}`, `u~4 = ${f(a * q ** 3)}`],
          suiv(a, (x?: any, k?: any) => `${a * q ** k} × ${q} = ${a * q ** (k + 1)}`, 3).join('<br>')
        ),
        X(
          'Donner le sens de variation de la suite.',
          (f?: any) => [`La raison est supérieure à ${f(1)}.`, `La suite est ${oN(f, 'croissante', SV_)}.`],
          'Les termes sont positifs et _q est supérieur à 1.'
        ),
        C(
          'Quelle relation est vérifiée par cette suite ?',
          `u~[_n + 1] = u~n × ${q}`,
          [`u~[_n + 1] = u~n + ${q}`, `u~n = u~[_n + 1] × ${q}`, `u~[_n + 1] = ${a} × ${q}`],
          'On multiplie chaque terme par la raison pour obtenir le suivant.'
        )
      ];
    },
    () => {
      const p: any = pick([10, 20, 25, 50]),
        q: any = 1 - p / 100,
        a: any = pick([800, 1600, 4000]);
      return [
        `Un appareil vaut ${nf(a)} € à l'achat, au début de l'année 1. Il perd ${p} % de sa valeur chaque année. On note u~n sa valeur, en euros, au début de l'année _n.`,
        X('Trouver la raison de la suite.', (f?: any) => [`_q = 1 − {${f(p)}|100} = ${f(q)}`], `Diminuer de ${p} %, c'est multiplier par ${nf(q)}.`),
        X(
          'Calculer la valeur au début des années 2 et 3.',
          (f?: any) => [`u~2 = ${f(a * q)}`, `u~3 = ${f(v4(a * q * q))}`],
          br(`${nf(a)} × ${nf(q)} = ${nf(a * q)}`, `${nf(a * q)} × ${nf(q)} = ${nf(v4(a * q * q))}`)
        ),
        X(
          "Calculer la perte pendant l'année 2.",
          (f?: any) => [`u~2 − u~3 = ${f(v4(a * q * (1 - q)))} €`],
          `${nf(a * q)} − ${nf(v4(a * q * q))} = ${nf(v4(a * q * (1 - q)))}`
        ),
        C(
          "Pourquoi la perte en euros n'est-elle pas la même chaque année ?",
          "Le pourcentage s'applique à une valeur de plus en plus petite",
          ['Le pourcentage change chaque année', 'La suite est arithmétique', 'La raison augmente'],
          'Le taux est constant, mais la valeur de départ diminue.'
        )
      ];
    },
    () => {
      const q: any = pick([1.2, 1.5, 2]),
        a: any = pick([1000, 2000, 4000]);
      return [
        `Une chaîne de vidéos gagne des abonnés. Le nombre d'abonnés forme une suite géométrique. On compte ${nf(a * q)} abonnés à la fin du mois 2 et ${nf(v4(a * q * q))} à la fin du mois 3.`,
        X('Calculer la raison.', (f?: any) => [`_q = {u~3|u~2} = ${f(q)}`], `{${nf(v4(a * q * q))}|${nf(a * q)}} = ${nf(q)}`),
        X(
          "Écrire l'évolution en pourcentage.",
          (f?: any) => [`Chaque mois, le nombre d'abonnés augmente de ${f(v4((q - 1) * 100))} %.`],
          `${nf(q)} − 1 = ${nf(v4(q - 1))}`
        ),
        X(
          "Trouver le nombre d'abonnés à la fin du mois 1.",
          (f?: any) => [`u~1 = {${f(a * q)}|${f(q)}} = ${f(a)}`],
          'Pour revenir au terme précédent, on divise par la raison.'
        ),
        N("Calculer le nombre d'abonnés à la fin du mois 4.", v4(a * q ** 3), `${nf(v4(a * q * q))} × ${nf(q)} = ${nf(v4(a * q ** 3))}`)
      ];
    }
  );

  MN(
    'geo_terme',
    () => {
      const a: any = R(2, 6),
        q: any = pick([2, 3]),
        n: any = R(5, 6);
      return [
        `La suite (u~n) est géométrique, de premier terme u~1 = ${a} et de raison _q = ${q}.`,
        X('Écrire la formule du terme de rang _n.', (f?: any) => [`u~n = ${f(a)} × ${f(q)}^{_n − 1}`], 'u~n = u~1 × _q^{_n − 1}'),
        X(
          `Calculer u~[${n}].`,
          (f?: any) => [`Exposant : ${n} − 1 = ${f(n - 1)}`, `${q}^{${n - 1}} = ${f(q ** (n - 1))}`, `u~[${n}] = ${f(a * q ** (n - 1))}`],
          `${a} × ${q ** (n - 1)} = ${a * q ** (n - 1)}`
        ),
        X(
          'Calculer le terme suivant de deux façons.',
          (f?: any) => [`Avec la formule : ${a} × ${q}^{${n}} = ${f(a * q ** n)}`, `Avec le terme précédent : ${a * q ** (n - 1)} × ${q} = ${f(a * q ** n)}`],
          'Les deux méthodes donnent le même résultat.'
        )
      ];
    },
    () => {
      const t: any = pick([2, 3, 5]),
        a: any = pick([1000, 2000, 5000]),
        q: any = 1 + t / 100;
      return [
        `Une ville compte ${nf(a)} habitants la première année. Sa population augmente de ${t} % par an. On note u~n le nombre d'habitants de l'année _n.`,
        X('Trouver le premier terme et la raison.', (f?: any) => [`u~1 = ${f(a)}`, `_q = ${f(q)}`], `Augmenter de ${t} %, c'est multiplier par ${nf(q)}.`),
        C(
          "Quelle formule donne la population de l'année 8 ?",
          `${nf(a)} × ${nf(q)}^{7}`,
          [`${nf(a)} × ${nf(q)}^{8}`, `${nf(a)} + 7 × ${nf(q)}`, `${nf(a)} × ${nf(q)} × 7`],
          "L'exposant est _n − 1 = 7."
        ),
        N("Calculer la population de l'année 8. Arrondir à l'unité.", Math.round(a * q ** 7), `${nf(a)} × ${nf(q)}^{7} ≈ ${nf(Math.round(a * q ** 7))}`),
        N(
          "Calculer l'augmentation totale entre l'année 1 et l'année 8, à l'aide du résultat arrondi.",
          Math.round(a * q ** 7) - a,
          `${nf(Math.round(a * q ** 7))} − ${nf(a)} = ${nf(Math.round(a * q ** 7) - a)}`
        )
      ];
    },
    () => {
      const q: any = pick([0.8, 0.9]),
        a: any = pick([500, 1000]),
        n: any = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].find((k?: any) => a * q ** (k - 1) < a / 2)!;
      return [
        `Un médicament s'élimine dans le sang. La première heure, on mesure ${nf(a)} mg. Chaque heure, la quantité diminue de ${Math.round((1 - q) * 100)} %. On note u~n la quantité, en mg, à l'heure _n.`,
        X('Écrire la formule du terme de rang _n.', (f?: any) => [`u~n = ${f(a)} × ${f(q)}^{_n − 1}`], `Le coefficient multiplicateur est ${nf(q)}.`),
        X(
          "Calculer les quantités suivantes, arrondies à l'unité.",
          (f?: any) => [`u~[${n - 1}] ≈ ${f(Math.round(a * q ** (n - 2)))}`, `u~[${n}] ≈ ${f(Math.round(a * q ** (n - 1)))}`],
          br(`${nf(a)} × ${nf(q)}^{${n - 2}} ≈ ${Math.round(a * q ** (n - 2))}`, `${nf(a)} × ${nf(q)}^{${n - 1}} ≈ ${Math.round(a * q ** (n - 1))}`)
        ),
        X(
          'Trouver la première heure où il reste moins de la moitié de la quantité du départ.',
          (f?: any) => [`La moitié de la quantité est ${f(a / 2)} mg.`, `C'est l'heure ${f(n)}.`],
          `À l'heure ${n - 1}, la quantité dépasse encore ${a / 2} mg. À l'heure ${n}, elle est inférieure.`
        )
      ];
    }
  );

  MN(
    'l_qsomme',
    () => {
      const a: any = R(2, 6),
        q: any = pick([2, 3]),
        S4: any = (a * (q ** 4 - 1)) / (q - 1);
      return [
        `La suite (u~n) est géométrique, de premier terme u~1 = ${a} et de raison _q = ${q}. On note _S la somme des quatre premiers termes.`,
        X(
          'Calculer les quatre premiers termes.',
          (f?: any) => [`u~1 = ${f(a)}`, `u~2 = ${f(a * q)}`, `u~3 = ${f(a * q * q)}`, `u~4 = ${f(a * q ** 3)}`],
          `On multiplie par ${q} à chaque étape.`
        ),
        N('Calculer _S en additionnant ces termes.', S4, `${a} + ${a * q} + ${a * q * q} + ${a * q ** 3} = ${S4}`),
        X(
          'Retrouver _S avec la formule.',
          (f?: any) => [`${q}^{4} = ${f(q ** 4)}`, `_S = ${a} × {1 − ${q}^{4}|1 − ${q}} = ${f(S4)}`],
          `${a} × {1 − ${q ** 4}|1 − ${q}} = ${a} × ${nf((q ** 4 - 1) / (q - 1))} = ${S4}`
        )
      ];
    },
    () => {
      const t: any = pick([5, 10]),
        q: any = 1 + t / 100,
        a: any = pick([100, 200, 500]),
        n: any = 6,
        S: any = rnd((a * (q ** n - 1)) / (q - 1), 2);
      return [
        `Une personne épargne ${a} € le premier mois. Chaque mois, elle épargne ${t} % de plus que le mois précédent. On note u~n la somme épargnée le mois _n.`,
        X(
          'Trouver la raison et le sens de variation.',
          (f?: any) => [`_q = ${f(q)}`, `La suite est ${oN(f, 'croissante', SV_)}.`],
          `${nf(q)} est supérieur à 1 et le premier terme est positif.`
        ),
        N('Calculer la somme épargnée le mois 3.', v4(a * q * q), `${a} × ${nf(q)}^{2} = ${nf(v4(a * q * q))}`),
        C(
          'Quel calcul donne le total épargné en 6 mois ?',
          `${a} × {1 − ${nf(q)}^{6}|1 − ${nf(q)}}`,
          [`${a} × ${nf(q)}^{6}`, `6 × ${a} × ${nf(q)}`, `${a} × {1 − ${nf(q)}|1 − ${nf(q)}^{6}}`],
          "C'est la somme des 6 premiers termes."
        ),
        N('Calculer ce total. Arrondir au centime.', S, `Le total est d'environ ${nf(S)} €.`)
      ];
    },
    () => {
      const L0: any = pick([
          [20, 0.5],
          [40, 0.5],
          [100, 0.8]
        ]),
        a: any = L0[0],
        q: any = L0[1],
        n: any = 5,
        S: any = v4((a * (1 - q ** n)) / (1 - q)),
        lim: any = Math.round(a / (1 - q));
      return [
        `Une machine creuse un puits. Elle creuse ${a} m la première journée. La roche est de plus en plus dure : chaque jour, elle creuse ${Math.round((1 - q) * 100)} % de moins que la veille.`,
        X(
          'Calculer les profondeurs creusées les jours 2 et 3.',
          (f?: any) => [`Jour 2 : ${f(v4(a * q))} m`, `Jour 3 : ${f(v4(a * q * q))} m`],
          br(`${a} × ${nf(q)} = ${nf(v4(a * q))}`, `${nf(v4(a * q))} × ${nf(q)} = ${nf(v4(a * q * q))}`)
        ),
        N(
          'Calculer la profondeur totale au bout de 5 jours. Arrondir au centième.',
          rnd(S, 2),
          `${a} × {1 − ${nf(q)}^{5}|1 − ${nf(q)}} ${eg(rnd(S, 2) === S ? 0.5 : 1 / 3)} ${nf(rnd(S, 2))}`
        ),
        X(
          'Calculer la profondeur totale au bout de 20 jours, arrondie au mètre.',
          (f?: any) => [`Profondeur ≈ ${f(Math.round((a * (1 - q ** 20)) / (1 - q)))} m`],
          `${nf(q)}^{20} est presque nul : le total se rapproche de {${a}|1 − ${nf(q)}} = ${lim}.`
        ),
        C(
          `La machine atteindra-t-elle ${lim + 20} m ?`,
          `Non, car le total ne dépasse jamais ${lim} m`,
          ['Oui, au bout de 30 jours', 'Oui, car elle creuse chaque jour', 'Non, car la suite des profondeurs du jour est croissante'],
          'La quantité ajoutée chaque jour devient de plus en plus petite.'
        )
      ];
    }
  );

  MN(
    'expo',
    () => {
      const q: any = pick([2, 3]);
      return [
        `On considère la fonction _f définie par _f(_x) = ${q}^{_x}.`,
        X(
          'Calculer les images.',
          (f?: any) => [`_f(0) = ${f(1)}`, `_f(1) = ${f(q)}`, `_f(3) = ${f(q ** 3)}`],
          br(`${q}^{0} = 1`, `${q}^{1} = ${q}`, `${q}^{3} = ${q ** 3}`)
        ),
        X(
          'Simplifier avec les propriétés des puissances.',
          (f?: any) => [`${q}^{2} × ${q}^{3} = ${q}^{${f(5)}}`, `(${q}^{2})^{3} = ${q}^{${f(6)}}`],
          "On additionne les exposants d'un produit. On les multiplie pour une puissance de puissance."
        ),
        X(
          'Donner le sens de variation de _f.',
          (f?: any) => [`La fonction _f est ${oN(f, 'croissante', SV_)}, car ${q} est supérieur à ${f(1)}.`],
          'Une base supérieure à 1 donne une fonction croissante.'
        )
      ];
    },
    () => {
      const q: any = pick([0.5, 0.8]),
        a: any = pick([100, 200]);
      return [
        `La température d'un four, en degrés au-dessus de la température de la pièce, est donnée par _f(_x) = ${a} × ${nf(q)}^{_x}, où _x est le temps en heures après l'arrêt du four.`,
        X(
          'Calculer la température à différents moments.',
          (f?: any) => [`_f(0) = ${f(a)}`, `_f(1) = ${f(a * q)}`, `_f(2) = ${f(v4(a * q * q))}`],
          br(`${a} × 1 = ${a}`, `${a} × ${nf(q)} = ${nf(a * q)}`, `${a} × ${nf(v4(q * q))} = ${nf(v4(a * q * q))}`)
        ),
        N('Calculer _f(1,5). Arrondir au dixième.', rnd(a * q ** 1.5, 1), `${a} × ${nf(q)}^{1,5} ≈ ${nf(rnd(a * q ** 1.5, 1))}`),
        X(
          'Donner le sens de variation de _f.',
          (f?: any) => [`La fonction est ${oN(f, 'décroissante', SV_)}, car la base est comprise entre 0 et ${f(1)}.`],
          'Le four refroidit.'
        ),
        C(
          'Que peut-on dire de _f(_x) quand _x devient très grand ?',
          '_f(_x) se rapproche de 0 en restant positif',
          ['_f(_x) devient négatif', '_f(_x) est égal à 1', '_f(_x) augmente'],
          "Une puissance d'un nombre positif est toujours strictement positive."
        )
      ];
    },
    () => {
      const a: any = pick([500, 800]),
        q: any = pick([1.5, 2]),
        b: any = 4000;
      return [
        `Deux cultures de bactéries se développent. La culture A compte _f(_t) = ${a} × ${nf(q)}^{_t} bactéries et la culture B compte _g(_t) = ${nf(b)} × 0,5^{_t} bactéries, où _t est le temps en heures.`.replace(
          /_t/g,
          '_x'
        ),
        X('Calculer les effectifs au départ.', (f?: any) => [`_f(0) = ${f(a)}`, `_g(0) = ${f(b)}`], 'Tout nombre positif à la puissance 0 donne 1.'),
        X(
          'Calculer les effectifs après 2 heures.',
          (f?: any) => [`_f(2) = ${f(a * q * q)}`, `_g(2) = ${f(b / 4)}`],
          br(`${a} × ${nf(q * q)} = ${nf(a * q * q)}`, `${nf(b)} × 0,25 = ${nf(b / 4)}`)
        ),
        X(
          'Comparer les deux cultures après 2 heures.',
          (f?: any) => [
            `La culture ${oN(f, a * q * q > b / 4 ? 'A' : 'B', ['A', 'B'])} est la plus nombreuse.`,
            `L'écart est de ${f(Math.abs(a * q * q - b / 4))} bactéries.`
          ],
          `On compare ${nf(a * q * q)} et ${nf(b / 4)}.`
        ),
        X(
          "Donner l'évolution de chaque culture par heure, en pourcentage.",
          (f?: any) => [`Culture A : hausse de ${f((q - 1) * 100)} %`, `Culture B : baisse de ${f(50)} %`],
          br(`${nf(q)} − 1 = ${nf(q - 1)}`, '1 − 0,5 = 0,5')
        )
      ];
    }
  );

  MN(
    'logdec',
    () => {
      const n: any = R(3, 6),
        m: any = R(2, 5);
      return [
        'On utilise la définition et les propriétés du logarithme décimal.',
        X(
          'Donner la valeur exacte.',
          (f?: any) => [`log(${nf(10 ** n)}) = ${f(n)}`, `log(1) = ${f(0)}`, `log(10^{−${m}}) = ${f(-m)}`],
          "Le logarithme décimal donne l'exposant de 10."
        ),
        X('Trouver le nombre _a.', (f?: any) => [`log(_a) = 2, donc _a = ${f(100)}`, `log(_a) = −1, donc _a = ${f(0.1)}`], '_a = 10^{log(_a)}'),
        X('Transformer le produit en somme.', (f?: any) => [`log(100 × ${nf(10 ** m)}) = ${f(2)} + ${f(m)} = ${f(2 + m)}`], 'log(_a × _b) = log(_a) + log(_b)')
      ];
    },
    () => {
      const q: any = pick([2, 3, 5]),
        k: any = pick([20, 50, 80]);
      return [
        `On veut résoudre l'équation ${q}^{_x} = ${k}.`,
        X(
          'Encadrer la solution par deux entiers.',
          (f?: any) => {
            const e: any = Math.floor(Math.log(k) / Math.log(q));
            return [`${q}^{${e}} = ${f(q ** e)} et ${q}^{${e + 1}} = ${f(q ** (e + 1))}`, `La solution est comprise entre ${f(e)} et ${f(e + 1)}.`];
          },
          `${k} est compris entre ces deux puissances de ${q}.`
        ),
        C(
          'Quelle est la valeur exacte de la solution ?',
          `{log(${k})|log(${q})}`,
          [`{log(${q})|log(${k})}`, `log({${k}|${q}})`, `log(${k}) − log(${q})`],
          `log(${q}^{_x}) = _x × log(${q}), puis on divise par log(${q}).`
        ),
        N(
          'Donner une valeur approchée de la solution, au centième.',
          rnd(Math.log(k) / Math.log(q), 2),
          `{log(${k})|log(${q})} ≈ ${nf(rnd(Math.log(k) / Math.log(q), 2))}`
        )
      ];
    },
    () => {
      const k: any = R(3, 5);
      return [
        `En sonorisation, le niveau sonore, en décibels (dB), est donné par _L = 10 × log(_x), où _x compare l'intensité du son à celle du plus petit son audible.`,
        X(
          'Calculer le niveau sonore dans chaque cas.',
          (f?: any) => [`Pour _x = 10^{${k}} : _L = ${f(10 * k)} dB`, `Pour _x = 10^{${k + 1}} : _L = ${f(10 * k + 10)} dB`],
          br(`10 × ${k} = ${10 * k}`, `10 × ${k + 1} = ${10 * k + 10}`)
        ),
        X(
          "Décrire l'effet d'une intensité multipliée par 10.",
          (f?: any) => [`Le niveau sonore augmente de ${f(10)} dB.`],
          'log(10_x) = 1 + log(_x), puis on multiplie par 10.'
        ),
        X('Un concert atteint 100 dB. Trouver _x.', (f?: any) => [`log(_x) = ${f(10)}`, `_x = 10^{${f(10)}}`], '{100|10} = 10'),
        N("L'intensité est multipliée par 2. Calculer l'augmentation du niveau sonore, en dB, arrondie à l'unité.", 3, '10 × log(2) ≈ 3')
      ];
    }
  );

  MN(
    'l_expineq',
    () => {
      const q: any = pick([2, 3]),
        n: any = R(3, 5);
      return [
        'On cherche un exposant.',
        X(
          'Résoudre les équations.',
          (f?: any) => [`${q}^{_x} = ${q ** n} : _x = ${f(n)}`, `log(_x) = 3 : _x = ${f(1000)}`],
          br(`${q}^{${n}} = ${q ** n}`, '10^{3} = 1 000')
        ),
        X(
          'Résoudre une équation avec un coefficient.',
          (f?: any) => [`4 × ${q}^{_x} = ${4 * q ** n}, donc ${q}^{_x} = ${f(q ** n)}`, `_x = ${f(n)}`],
          `On divise d'abord par 4.`
        ),
        X(
          "Résoudre l'inéquation.",
          (f?: any) => [`${q}^{_x} ⩾ ${q ** n} pour _x ${oN(f, '≥', ['≥', '≤'])} ${f(n)}`],
          `La base ${q} est supérieure à 1 : le sens de l'inégalité ne change pas.`
        )
      ];
    },
    () => {
      const q: any = pick([1.05, 1.1, 1.2]),
        t: any = Math.round((q - 1) * 100),
        n: any = Math.ceil(Math.log(2) / Math.log(q));
      return [
        `Le chiffre d'affaires d'une entreprise augmente de ${t} % par an. On cherche au bout de combien d'années entières il aura au moins doublé.`,
        C(
          'Quelle inéquation faut-il résoudre ?',
          `${nf(q)}^{_n} ⩾ 2`,
          [`${nf(q)} × _n ⩾ 2`, `2^{_n} ⩾ ${nf(q)}`, `_n^{2} ⩾ ${nf(q)}`],
          `Après _n années, on a multiplié _n fois par ${nf(q)}.`
        ),
        X(
          'Résoudre avec le logarithme. Arrondir au centième.',
          (f?: any) => [`_n ⩾ {log(2)|log(${nf(q)})}`, `_n ⩾ ${f(rnd(Math.log(2) / Math.log(q), 2))} environ`],
          `log(${nf(q)}) est positif : le sens ne change pas.`
        ),
        N("Donner le nombre d'années entières.", n, `On prend le premier entier supérieur à ${nf(rnd(Math.log(2) / Math.log(q), 2))}.`),
        X(
          'Vérifier, avec des résultats arrondis au centième.',
          (f?: any) => [`${nf(q)}^{${n - 1}} ≈ ${f(rnd(q ** (n - 1), 2))}`, `${nf(q)}^{${n}} ≈ ${f(rnd(q ** n, 2))}`],
          'Le premier résultat est inférieur à 2, le second est supérieur à 2.'
        )
      ];
    },
    () => {
      const q: any = pick([0.9, 0.8, 0.7]),
        p: any = Math.round((1 - q) * 100),
        l: any = pick([0.5, 0.1]),
        x: any = Math.log(l) / Math.log(q),
        n: any = Math.ceil(x);
      return [
        `Une vitre teintée laisse passer ${100 - p} % de la lumière. On superpose _n vitres identiques. On veut laisser passer moins de ${Math.round(l * 100)} % de la lumière.`,
        C(
          'Quelle inéquation traduit cette condition ?',
          `${nf(q)}^{_n} &lt; ${nf(l)}`,
          [`${nf(q)}^{_n} &gt; ${nf(l)}`, `${nf(q)} × _n &lt; ${nf(l)}`, `${nf(v4(1 - q))}^{_n} &lt; ${nf(l)}`],
          `Chaque vitre multiplie la lumière par ${nf(q)}.`
        ),
        X(
          "Prévoir le sens de l'inégalité.",
          (f?: any) => [
            `log(${nf(q)}) est ${oN(f, 'négatif', ['positif', 'négatif'])}.`,
            `Quand on divise par ce nombre, le sens ${oN(f, 'change', ['change', 'ne change pas'])}.`
          ],
          "Le logarithme d'un nombre compris entre 0 et 1 est négatif."
        ),
        N(`Calculer {log(${nf(l)})|log(${nf(q)})}. Arrondir au centième.`, rnd(x, 2), `Le quotient est environ égal à ${nf(rnd(x, 2))}.`),
        N('Donner le plus petit nombre de vitres.', n, `_n doit être supérieur à ${nf(rnd(x, 2))} : le premier entier est ${n}.`)
      ];
    }
  );

  const deg3: any = () => [R(1, 3), pick([-4, -3, -2, 2, 3, 5]), pick([-6, -5, -2, 3, 4, 7]), R(1, 9)];
  MN(
    'derivee3',
    () => {
      const [a, b, c, d]: any = deg3();
      return [
        `On considère la fonction _f définie par _f(_x) = ${a}_x^{3} ${sg(b)}_x^{2} ${sg(c)}_x + ${d}.`,
        X(
          'Dériver chaque terme.',
          (f?: any) => [
            `La dérivée de ${a}_x^{3} est ${f(3 * a)}_x^{2}.`,
            `La dérivée de ${nf(b)}_x^{2} est ${f(2 * b)}_x.`,
            `La dérivée de ${nf(c)}_x est ${f(c)}.`,
            `La dérivée de ${d} est ${f(0)}.`
          ],
          'La dérivée de _x^{3} est 3_x^{2}. La dérivée de _x^{2} est 2_x.'
        ),
        C(
          "Donner l'expression de _f′(_x).",
          `${3 * a}_x^{2} ${sg(2 * b)}_x ${sg(c)}`,
          [`${3 * a}_x^{2} ${sg(2 * b)}_x ${sg(c)}_x`, `${a}_x^{2} ${sg(b)}_x ${sg(c)}`, `${3 * a}_x^{3} ${sg(2 * b)}_x^{2} ${sg(c)}_x`],
          'On additionne les dérivées des termes.'
        ),
        X(
          'Calculer deux nombres dérivés.',
          (f?: any) => [`_f′(0) = ${f(c)}`, `_f′(1) = ${f(3 * a + 2 * b + c)}`],
          `${3 * a} ${sg(2 * b)} ${sg(c)} = ${nf(3 * a + 2 * b + c)}`
        )
      ];
    },
    () => {
      const [a, b, c, d]: any = deg3(),
        x: any = pick([-1, 2]);
      return [
        `Une étudiante dérive la fonction _f(_x) = ${a}_x^{3} ${sg(b)}_x^{2} ${sg(c)}_x + ${d} et écrit :${D(`_f′(_x) = ${3 * a}_x^{2} ${sg(2 * b)}_x ${sg(c)} + ${d}`)}`,
        C(
          'Quelle erreur a-t-elle faite ?',
          `La dérivée de la constante ${d} est 0`,
          [`La dérivée de ${a}_x^{3} est ${a}_x^{2}`, `La dérivée de ${nf(b)}_x^{2} est ${nf(b)}_x`, "Elle n'a pas fait d'erreur"],
          'Une constante ne varie pas : sa dérivée est nulle.'
        ),
        X(
          `Calculer _f′(${nf(x)}) avec l'expression corrigée.`,
          (f?: any) => [
            `${3 * a} × ${pp(x)}^{2} = ${f(3 * a * x * x)}`,
            `${nf(2 * b)} × ${pp(x)} = ${f(2 * b * x)}`,
            `_f′(${nf(x)}) = ${f(3 * a * x * x + 2 * b * x + c)}`
          ],
          `${nf(3 * a * x * x)} ${sg(2 * b * x)} ${sg(c)} = ${nf(3 * a * x * x + 2 * b * x + c)}`
        ),
        N(
          `Calculer _f(${nf(x)}).`,
          a * x ** 3 + b * x * x + c * x + d,
          `${nf(a * x ** 3)} ${sg(b * x * x)} ${sg(c * x)} + ${d} = ${nf(a * x ** 3 + b * x * x + c * x + d)}`
        )
      ];
    },
    () => {
      const b: any = R(2, 5),
        c: any = R(4, 12);
      return [
        `Une fusée miniature à deux moteurs s'élève. Son altitude, en mètres, est _h(_x) = _x^{3} − ${3 * b}_x^{2} + ${3 * b * b + c}_x, où _x est le temps en secondes. La vitesse est donnée par la dérivée _h′(_x).`,
        X(
          "Compléter l'expression de la vitesse.",
          (f?: any) => [`_h′(_x) = ${f(3)}_x^{2} − ${f(6 * b)}_x + ${f(3 * b * b + c)}`],
          `Les dérivées sont 3_x^{2}, −${6 * b}_x et ${3 * b * b + c}.`
        ),
        X(
          'Calculer la vitesse à deux instants.',
          (f?: any) => [`_h′(0) = ${f(3 * b * b + c)} m/s`, `_h′(${b}) = ${f(c)} m/s`],
          `3 × ${b * b} − ${6 * b} × ${b} + ${3 * b * b + c} = ${c}`
        ),
        N(
          `Calculer l'altitude à l'instant ${b} s.`,
          b ** 3 - 3 * b ** 3 + (3 * b * b + c) * b,
          `${b ** 3} − ${3 * b ** 3} + ${(3 * b * b + c) * b} = ${b ** 3 + c * b}`
        ),
        X(
          'Comparer la vitesse au départ et à cet instant.',
          (f?: any) => [`La vitesse a ${oN(f, 'diminué', ['augmenté', 'diminué'])} de ${f(3 * b * b)} m/s.`],
          `${3 * b * b + c} − ${c} = ${3 * b * b}`
        )
      ];
    }
  );

  MN(
    'l_degre3',
    () => {
      const k: any = R(1, 4),
        d: any = R(0, 9),
        F_: any = (x?: any) => x ** 3 - 3 * k * k * x + d;
      return [
        `On considère la fonction _f définie par _f(_x) = _x^{3} − ${3 * k * k}_x + ${d}. Sa dérivée est _f′(_x) = 3(_x − ${k})(_x + ${k}).`,
        X(
          'Trouver les racines de la dérivée.',
          (f?: any) => [`La plus petite racine est ${f(-k)}.`, `La plus grande racine est ${f(k)}.`],
          "Un produit est nul quand l'un de ses facteurs est nul."
        ),
        X(
          'Donner le signe de _f′(0) et le sens de variation correspondant.',
          (f?: any) => [`_f′(0) = ${f(-3 * k * k)}`, `Entre les deux racines, _f est ${oN(f, 'décroissante', SV_)}.`],
          'Une dérivée négative correspond à une fonction décroissante.'
        ),
        X(
          'Calculer les extremums locaux.',
          (f?: any) => [`_f(−${k}) = ${f(F_(-k))}`, `_f(${k}) = ${f(F_(k))}`],
          br(`−${k ** 3} + ${3 * k ** 3} + ${d} = ${F_(-k)}`, `${k ** 3} − ${3 * k ** 3} + ${d} = ${nf(F_(k))}`)
        )
      ];
    },
    () => {
      const p: any = R(1, 3),
        q: any = p + 2 * R(1, 2),
        F_: any = (x?: any) => x ** 3 - 1.5 * (p + q) * x * x + 3 * p * q * x;
      return [
        `La fonction _f est définie sur [0 ; ${q + 2}] par _f(_x) = _x^{3} − ${nf(1.5 * (p + q))}_x^{2} + ${3 * p * q}_x. On admet que _f′(_x) = 3(_x − ${p})(_x − ${q}).`,
        X(
          'Compléter les variations.',
          (f?: any) => [
            `De 0 à ${f(p)}, _f est ${oN(f, 'croissante', SV_)}.`,
            `De ${p} à ${f(q)}, _f est ${oN(f, 'décroissante', SV_)}.`,
            `De ${q} à ${q + 2}, _f est ${oN(f, 'croissante', SV_)}.`
          ],
          "La dérivée est positive à l'extérieur des racines et négative entre elles."
        ),
        X(
          'Calculer les valeurs aux racines de la dérivée.',
          (f?: any) => [`_f(${p}) = ${f(F_(p))}`, `_f(${q}) = ${f(F_(q))}`],
          'On remplace _x par chaque racine.'
        ),
        C(
          `Que représente _f(${p}) ?`,
          'Un maximum local',
          ['Un minimum local', 'Une racine de _f', "Le coefficient directeur d'une tangente"],
          'La fonction augmente avant cette valeur, puis elle diminue.'
        )
      ];
    },
    () => {
      const s: any = pick([12, 18, 24]),
        m: any = s / 6,
        V_: any = (x?: any) => x * (s - 2 * x) ** 2;
      return [
        `Une boîte sans couvercle est fabriquée avec un carré de carton de ${s} cm de côté. On découpe un carré de côté _x cm dans chaque coin, puis on plie. Le volume, en cm³, est V(_x) = _x(${s} − 2_x)^{2}, avec _x compris entre 0 et ${s / 2}.`,
        X(
          'Calculer le volume pour deux découpes.',
          (f?: any) => [`V(1) = ${f(V_(1))}`, `V(${m + 1}) = ${f(V_(m + 1))}`],
          br(`1 × ${s - 2}^{2} = ${V_(1)}`, `${m + 1} × ${s - 2 * m - 2}^{2} = ${V_(m + 1)}`)
        ),
        X(
          `La dérivée est V′(_x) = 12(_x − ${m})(_x − ${s / 2}). Trouver ses racines.`,
          (f?: any) => [`Plus petite racine : ${f(m)}`, `Plus grande racine : ${f(s / 2)}`],
          'On cherche les valeurs qui annulent un facteur.'
        ),
        X(
          'Trouver la découpe qui donne le plus grand volume.',
          (f?: any) => [`_x = ${f(m)} cm`, `Volume maximal : ${f(V_(m))} cm³`],
          `La fonction est croissante jusqu'à ${m}, puis décroissante. V(${m}) = ${m} × ${s - 2 * m}^{2} = ${nf(V_(m))}`
        ),
        C(
          `Pourquoi la valeur ${s / 2} ne convient-elle pas ?`,
          'Le volume est nul',
          ['Le volume est négatif', 'Le volume est maximal', 'La boîte est trop haute pour le carton'],
          `Pour _x = ${s / 2}, il ne reste pas de fond : ${s} − 2 × ${s / 2} = 0.`
        )
      ];
    }
  );

  MN(
    'point_moyen',
    () => {
      const x: any = [2, 4, 6, 8],
        m: any = R(10, 20),
        y: any = shuffle([-3, -1, 1, 3]).map((z?: any) => m + z);
      return [
        `Une série statistique à deux variables est donnée par ce tableau.${croise(x, [['_y', ...y]], '_x')}`,
        X(
          'Calculer les sommes.',
          (f?: any) => [`Somme des _x : ${f(20)}`, `Somme des _y : ${f(4 * m)}`],
          br(x.join(' + ') + ' = 20', y.join(' + ') + ' = ' + 4 * m)
        ),
        X('Calculer les coordonnées du point moyen G.', (f?: any) => [`Abscisse : ${f(5)}`, `Ordonnée : ${f(m)}`], br('{20|4} = 5', `{${4 * m}|4} = ${m}`)),
        C(
          'Le point moyen appartient-il toujours au nuage ?',
          'Non, car ses coordonnées sont des moyennes',
          ["Oui, c'est le point du milieu du tableau", "Oui, c'est toujours le dernier point", 'Non, car il est toujours en dehors du repère'],
          'G est le centre du nuage. Il ne correspond pas forcément à un individu.'
        )
      ];
    },
    () => {
      const x: any = [10, 12, 15, 18, 20],
        m: any = R(20, 40),
        e: any = shuffle([-6, -2, 0, 3, 5]),
        y: any = e.map((z?: any) => m + z);
      return [
        `Un glacier note la température _x, en °C, et le nombre _y de glaces vendues.${croise(x, [['_y', ...y]], '_x')}`,
        X('Calculer les coordonnées de G.', (f?: any) => [`Moyenne des _x : ${f(15)}`, `Moyenne des _y : ${f(m)}`], br(`{75|5} = 15`, `{${5 * m}|5} = ${m}`)),
        X(
          `Une sixième journée donne le point (21 ; ${m + 12}). Calculer le nouveau point moyen.`,
          (f?: any) => [`Moyenne des _x : ${f(16)}`, `Moyenne des _y : ${f(m + 2)}`],
          br('{75 + 21|6} = {96|6} = 16', `{${5 * m} + ${m + 12}|6} = {${6 * m + 12}|6} = ${m + 2}`)
        ),
        C(
          "Comment le point moyen s'est-il déplacé ?",
          'Vers la droite et vers le haut',
          ['Vers la gauche et vers le haut', 'Vers la droite et vers le bas', "Il n'a pas bougé"],
          'Les deux moyennes ont augmenté.'
        )
      ];
    },
    () => {
      const m: any = R(12, 20),
        y: any = [m - 5, m - 2, m + 1, null],
        n: any = 4,
        w: any = 4 * m - (3 * m - 6),
        xm: any = 25;
      return [
        `Le point moyen d'une série de 4 points est G(${xm} ; ${m}). Un nombre a été effacé dans le tableau.${croise([10, 20, 30, 40], [['_y', m - 5, m - 2, m + 1, '?']], '_x')}`,
        X("Vérifier l'abscisse de G.", (f?: any) => [`{10 + 20 + 30 + 40|4} = ${f(25)}`], '{100|4} = 25'),
        X('Trouver la somme de toutes les ordonnées.', (f?: any) => [`4 × ${m} = ${f(4 * m)}`], "La somme est égale à la moyenne multipliée par l'effectif."),
        X(
          'Trouver le nombre effacé.',
          (f?: any) => [`Somme des trois ordonnées connues : ${f(3 * m - 6)}`, `Nombre effacé : ${f(w)}`],
          `${4 * m} − ${3 * m - 6} = ${w}`
        ),
        X(
          'Une droite passe par G et par le premier point du tableau. Calculer son coefficient directeur.',
          (f?: any) => [`_a = {${m} − ${m - 5}|25 − 10} = {${f(5)}|${f(15)}}`],
          'On divise la différence des ordonnées par la différence des abscisses. Cette fraction est égale à {1|3}.'
        )
      ];
    }
  );

  MN(
    'ajustement',
    () => {
      const a: any = R(2, 6),
        b: any = R(5, 20),
        k: any = R(3, 8);
      return [
        `Une droite d'ajustement a pour équation _y = ${a}_x + ${b}.`,
        X(
          "Lire l'équation.",
          (f?: any) => [`Coefficient directeur : ${f(a)}`, `Ordonnée à l'origine : ${f(b)}`],
          "Dans _y = _a_x + _b, _a est le coefficient directeur et _b l'ordonnée à l'origine."
        ),
        N(`Estimer _y pour _x = ${k}.`, a * k + b, `${a} × ${k} + ${b} = ${a * k + b}`),
        X(
          `Estimer _x pour _y = ${a * 10 + b}.`,
          (f?: any) => [`${a}_x = ${f(10 * a)}`, `_x = ${f(10)}`],
          `${a * 10 + b} − ${b} = ${10 * a} et {${10 * a}|${a}} = 10`
        )
      ];
    },
    () => {
      const a: any = R(2, 5),
        b: any = R(10, 30),
        x: any = [1, 2, 3, 4, 5];
      return [
        `Le tableau donne le nombre d'adhérents d'un club, de l'année 1 à l'année 5.${croise(x, [['Adhérents', ...x.map((v?: any, k?: any) => a * v + b + [1, -1, 0, -1, 1][k])]], 'Année')}La méthode des moindres carrés donne la droite _y = ${a}_x + ${b}.`,
        N(
          "Calculer l'ordonnée du point moyen G, d'abscisse 3.",
          3 * a + b,
          `La somme des effectifs est ${15 * a + 5 * b} et {${15 * a + 5 * b}|5} = ${3 * a + b}`
        ),
        X(
          'Vérifier que G est sur la droite.',
          (f?: any) => [`${a} × 3 + ${b} = ${f(3 * a + b)}`],
          'La droite des moindres carrés passe toujours par le point moyen.'
        ),
        X(
          "Estimer le nombre d'adhérents de l'année 8.",
          (f?: any) => [`_y = ${f(8 * a + b)}`, `Cette estimation est une ${oN(f, 'extrapolation', ['interpolation', 'extrapolation'])}.`],
          `${a} × 8 + ${b} = ${8 * a + b}. L'année 8 est en dehors des années connues.`
        ),
        X(`Trouver l'année où le modèle donne ${10 * a + b} adhérents.`, (f?: any) => [`_x = ${f(10)}`], `${a}_x = ${10 * a}, donc _x = 10`)
      ];
    },
    () => {
      const a: any = -R(2, 4),
        b: any = R(8, 12) * 10;
      return [
        `Un commerçant étudie le prix _x d'un article, en euros, et le nombre _y d'articles vendus par jour. Entre 5 € et 20 €, l'ajustement affine donne _y = ${nf(a)}_x + ${b}.`,
        X(
          'Interpréter le coefficient directeur.',
          (f?: any) => [`Quand le prix augmente de 1 €, les ventes ${oN(f, 'diminuent', ['augmentent', 'diminuent'])} de ${f(-a)} articles.`],
          'Le coefficient directeur donne la variation de _y quand _x augmente de 1.'
        ),
        X(
          'Estimer les ventes pour deux prix.',
          (f?: any) => [`Pour 10 € : ${f(10 * a + b)} articles`, `Pour 15 € : ${f(15 * a + b)} articles`],
          br(`${nf(a)} × 10 + ${b} = ${10 * a + b}`, `${nf(a)} × 15 + ${b} = ${15 * a + b}`)
        ),
        X(
          'Calculer la recette pour ces deux prix.',
          (f?: any) => [`Pour 10 € : ${f(10 * (10 * a + b))} €`, `Pour 15 € : ${f(15 * (15 * a + b))} €`],
          "Recette = prix × nombre d'articles vendus"
        ),
        C(
          'Le modèle donne des ventes négatives pour un prix de 100 €. Que faut-il en conclure ?',
          "Le modèle n'est valable que près des valeurs observées",
          ['Les clients rapportent des articles', "L'équation est fausse pour tous les prix", 'Il faut utiliser un prix négatif'],
          "Une extrapolation très éloignée des données n'a pas de sens."
        )
      ];
    }
  );

  MN(
    'l_modele',
    () => {
      const a: any = R(2, 5),
        b: any = R(1, 9);
      return [
        `Un ajustement donne le modèle _y = ${a}_x^{2} + ${b}.`,
        X(
          'Calculer les valeurs données par le modèle.',
          (f?: any) => [`Pour _x = 2 : _y = ${f(4 * a + b)}`, `Pour _x = 5 : _y = ${f(25 * a + b)}`],
          br(`${a} × 4 + ${b} = ${4 * a + b}`, `${a} × 25 + ${b} = ${25 * a + b}`)
        ),
        C(
          'Quelle est la forme de la courbe du modèle ?',
          'Une parabole',
          ['Une droite', 'Une hyperbole', 'Un cercle'],
          'Le modèle est un polynôme de degré 2.'
        ),
        X(
          'On pose _z = _x^{2}. Écrire le modèle avec _z.',
          (f?: any) => [`_y = ${f(a)}_z + ${f(b)}`, `Pour _x = 3 : _z = ${f(9)}`],
          'Avec ce changement de variable, les points (_z ; _y) sont presque alignés.'
        )
      ];
    },
    () => {
      const q: any = pick([1.2, 1.5]),
        a: any = pick([100, 200]);
      return [
        `Le nombre de téléchargements d'un jeu est modélisé par _y = ${a} × ${nf(q)}^{_x}, où _x est le numéro de la semaine. Le coefficient de détermination est R^{2} = 0,99. Un ajustement affine donne R^{2} = 0,87.`,
        C(
          'Quel modèle faut-il choisir ?',
          'Le modèle exponentiel, car son R^{2} est plus proche de 1',
          ['Le modèle affine, car il est plus simple', 'Le modèle affine, car son R^{2} est plus petit', "Aucun, car R^{2} n'est pas égal à 1"],
          'Plus R^{2} est proche de 1, plus la courbe est proche des points.'
        ),
        X(
          'Calculer les téléchargements des semaines 1 et 2.',
          (f?: any) => [`Semaine 1 : ${f(a * q)}`, `Semaine 2 : ${f(v4(a * q * q))}`],
          br(`${a} × ${nf(q)} = ${nf(a * q)}`, `${a} × ${nf(v4(q * q))} = ${nf(v4(a * q * q))}`)
        ),
        X(
          "Donner l'évolution d'une semaine à la suivante.",
          (f?: any) => [`Hausse de ${f(Math.round((q - 1) * 100))} % par semaine`],
          `Le coefficient multiplicateur est ${nf(q)}.`
        ),
        N("Estimer les téléchargements de la semaine 6. Arrondir à l'unité.", Math.round(a * q ** 6), `${a} × ${nf(q)}^{6} ≈ ${nf(Math.round(a * q ** 6))}`)
      ];
    },
    () => {
      const c: any = pick([240, 360, 480]),
        x: any = [2, 4, 6, 8];
      return [
        `On mesure la durée d'un trajet selon la vitesse. On pense à un modèle de la forme _y = {_k|_x}.${croise(
          x.map((z?: any) => z * 10),
          [['Durée (min)', ...x.map((v?: any) => c / v)]],
          'Vitesse (km/h)'
        )}`,
        X(
          'Calculer le produit vitesse × durée pour deux colonnes.',
          (f?: any) => [`20 × ${c / 2} = ${f(10 * c)}`, `80 × ${nf(c / 8)} = ${f(10 * c)}`],
          'Le produit est constant : la durée est inversement proportionnelle à la vitesse.'
        ),
        X('Trouver la valeur de _k.', (f?: any) => [`_k = ${f(10 * c)}`], '_k est égal au produit _x × _y.'),
        N('Estimer la durée pour une vitesse de 50 km/h.', v4((10 * c) / 50), `{${nf(10 * c)}|50} = ${nf((10 * c) / 50)}`),
        C(
          'Pourquoi un ajustement affine ne convient-il pas ici ?',
          'Les points suivent une courbe et la durée ne devient jamais nulle',
          ['Il y a seulement quatre points', 'La durée augmente avec la vitesse', "Le point moyen n'existe pas"],
          'Une droite décroissante finirait par donner des durées négatives.'
        )
      ];
    }
  );

  MN(
    'interets',
    () => {
      const c: any = pick([1000, 2000, 4000]),
        t: any = pick([2, 3, 5]),
        n: any = 3;
      return [
        `Une personne place ${nf(c)} € au taux annuel de ${t} %. Les intérêts sont simples.`,
        X(
          'Calculer les intérêts.',
          (f?: any) => [`Intérêts d'un an : ${f((c * t) / 100)} €`, `Intérêts de 3 ans : ${f((3 * c * t) / 100)} €`],
          br(`${nf(c)} × ${nf(t / 100)} = ${nf((c * t) / 100)}`, `3 × ${nf((c * t) / 100)} = ${nf((3 * c * t) / 100)}`)
        ),
        N('Calculer le capital disponible après 3 ans, en euros.', c + (3 * c * t) / 100, `${nf(c)} + ${nf((3 * c * t) / 100)} = ${nf(c + (3 * c * t) / 100)}`),
        C(
          'Quelle suite forment les capitaux disponibles chaque année ?',
          `Une suite arithmétique de raison ${nf((c * t) / 100)}`,
          [`Une suite géométrique de raison ${nf(1 + t / 100)}`, `Une suite arithmétique de raison ${t}`, `Une suite géométrique de raison ${t}`],
          'On ajoute les mêmes intérêts chaque année.'
        )
      ];
    },
    () => {
      const c: any = pick([1000, 2000, 5000]),
        t: any = pick([4, 5, 10]),
        q: any = 1 + t / 100;
      return [
        `Une personne place ${nf(c)} € pendant 2 ans au taux annuel de ${t} %. Elle compare des intérêts simples et des intérêts composés.`,
        N(
          'Avec des intérêts simples, calculer le capital final.',
          c * (1 + (2 * t) / 100),
          `${nf(c)} + 2 × ${nf((c * t) / 100)} = ${nf(c * (1 + (2 * t) / 100))}`
        ),
        X(
          'Avec des intérêts composés, calculer le capital de chaque année.',
          (f?: any) => [`Après 1 an : ${f(c * q)} €`, `Après 2 ans : ${f(v4(c * q * q))} €`],
          br(`${nf(c)} × ${nf(q)} = ${nf(c * q)}`, `${nf(c * q)} × ${nf(q)} = ${nf(v4(c * q * q))}`)
        ),
        N(
          'Calculer la différence entre les deux placements.',
          v4(c * q * q - c * (1 + (2 * t) / 100)),
          `${nf(v4(c * q * q))} − ${nf(c * (1 + (2 * t) / 100))} = ${nf(v4(c * q * q - c * (1 + (2 * t) / 100)))}`
        ),
        C(
          "D'où vient cette différence ?",
          'Les intérêts de la première année rapportent aussi des intérêts',
          ['Le taux augmente la deuxième année', 'Le capital de départ est différent', 'Les intérêts simples sont payés deux fois'],
          "C'est le principe des intérêts composés."
        )
      ];
    },
    () => {
      const c: any = pick([3000, 6000]),
        t: any = pick([3, 4]),
        q: any = 1 + t / 100,
        n: any = Math.ceil(Math.log(1.25) / Math.log(q));
      return [
        `Une personne place ${nf(c)} € à intérêts composés, au taux annuel de ${t} %. Elle veut obtenir au moins ${nf(c * 1.25)} €.`,
        C(
          'Quelle formule donne le capital après _n années ?',
          `${nf(c)} × ${nf(q)}^{_n}`,
          [`${nf(c)} + ${nf(q)} × _n`, `${nf(c)} × ${nf(q)} × _n`, `${nf(c)} × ${nf(t / 100)}^{_n}`],
          `Chaque année, le capital est multiplié par ${nf(q)}.`
        ),
        X(
          'Trouver le coefficient multiplicateur nécessaire.',
          (f?: any) => [`{${nf(c * 1.25)}|${nf(c)}} = ${f(1.25)}`],
          'On divise le capital voulu par le capital de départ.'
        ),
        X(
          'Calculer deux puissances, arrondies au millième.',
          (f?: any) => [`${nf(q)}^{${n - 1}} ≈ ${f(rnd(q ** (n - 1), 3))}`, `${nf(q)}^{${n}} ≈ ${f(rnd(q ** n, 3))}`],
          'On cherche la première puissance supérieure à 1,25.'
        ),
        N('Trouver la durée du placement, en années entières.', n, `La puissance dépasse 1,25 à partir de _n = ${n}.`)
      ];
    }
  );

  MN(
    'l_taux',
    () => {
      const t: any = pick([3, 6, 12]),
        a: any = pick([10, 20]),
        b: any = pick([10, 20]);
      return [
        `Un crédit a un taux annuel de ${t} %. Un placement a augmenté de ${a} % une année, puis de ${b} % l'année suivante.`,
        N('Calculer le taux mensuel proportionnel du crédit, en pourcentage.', t / 12, `{${t}|12} = ${nf(t / 12)}`),
        X(
          'Calculer le coefficient global du placement.',
          (f?: any) => [`${f(1 + a / 100)} × ${f(1 + b / 100)} = ${f(v4((1 + a / 100) * (1 + b / 100)))}`],
          'On multiplie les coefficients multiplicateurs.'
        ),
        N(
          'En déduire le taux global du placement, en pourcentage.',
          v4(((1 + a / 100) * (1 + b / 100) - 1) * 100),
          `${nf(v4((1 + a / 100) * (1 + b / 100)))} − 1 = ${nf(v4((1 + a / 100) * (1 + b / 100) - 1))}`
        )
      ];
    },
    () => {
      const T_: any = pick([5, 8, 10]),
        t: any = rnd(((1 + T_ / 100) ** (1 / 12) - 1) * 100, 3);
      return [
        `Un placement à intérêts composés a un taux annuel de ${T_} %. On cherche le taux mensuel équivalent _t.`,
        C(
          'Quelle égalité faut-il écrire ?',
          `(1 + _t)^{12} = ${nf(1 + T_ / 100)}`,
          [`12_t = ${nf(1 + T_ / 100)}`, `(1 + _t)^{12} = ${nf(T_ / 100)}`, `1 + 12_t = ${nf(T_ / 100)}`],
          'Douze hausses mensuelles donnent la hausse annuelle.'
        ),
        N(
          `Calculer ${nf(1 + T_ / 100)}<sup>{1|12}</sup>. Arrondir au cent-millième.`,
          rnd((1 + T_ / 100) ** (1 / 12), 5),
          `${nf(1 + T_ / 100)}<sup>{1|12}</sup> ≈ ${nf(rnd((1 + T_ / 100) ** (1 / 12), 5))}`
        ),
        N('En déduire le taux mensuel équivalent, en pourcentage. Arrondir au millième.', t, `On enlève 1, puis on multiplie par 100 : environ ${nf(t)} %.`),
        X(
          'Comparer avec le taux mensuel proportionnel, arrondi au millième.',
          (f?: any) => [
            `{${T_}|12} ≈ ${f(rnd(T_ / 12, 3))} %`,
            `Le taux proportionnel est ${oN(f, 'plus grand', ['plus grand', 'plus petit'])} que le taux équivalent.`
          ],
          'Les intérêts composés rapportent davantage : il faut un taux mensuel un peu plus petit pour obtenir le même résultat.'
        )
      ];
    },
    () => {
      const [a, b]: any = pick([
          [44, 0],
          [21, 0],
          [69, 0],
          [60, -10],
          [80, -20],
          [50, -4]
        ]),
        G_: any = v4((1 + a / 100) * (1 + b / 100)),
        m: any = Math.round((Math.sqrt(G_) - 1) * 100);
      return [
        `Le prix d'un matériel ${b === 0 ? `augmente de ${a} % la première année, puis reste stable la deuxième année` : `augmente de ${a} % la première année, puis baisse de ${-b} % la deuxième année`}. On cherche le taux annuel moyen.`,
        X(
          'Calculer le coefficient global.',
          (f?: any) => [`${f(1 + a / 100)} × ${f(1 + b / 100)} = ${f(G_)}`],
          'Le coefficient global est le produit des coefficients.'
        ),
        X(
          'Trouver le coefficient moyen _m, tel que _m × _m soit égal au coefficient global.',
          (f?: any) => [`_m = √${nf(G_)} = ${f(1 + m / 100)}`],
          `${nf(1 + m / 100)}^{2} = ${nf(G_)}`
        ),
        N('En déduire le taux annuel moyen, en pourcentage.', m, `${nf(1 + m / 100)} − 1 = ${nf(m / 100)}`),
        C(
          `Une personne répond ${nf((a + b) / 2)} %. Quelle est son erreur ?`,
          'Elle a fait la moyenne des deux pourcentages',
          ['Elle a multiplié les coefficients', 'Elle a oublié la première année', 'Elle a calculé le taux mensuel'],
          'Les deux évolutions ne portent pas sur la même valeur de départ.'
        )
      ];
    }
  );

  MN(
    'l_emprunt',
    () => {
      const c: any = pick([4000, 8000, 12000]),
        t: any = pick([3, 4, 5]),
        n: any = 4,
        A: any = c / n,
        i1: any = (c * t) / 100;
      return [
        `Une personne emprunte ${nf(c)} € sur 4 ans au taux annuel de ${t} %. L'amortissement est constant.`,
        N("Calculer l'amortissement de chaque année.", A, `{${nf(c)}|4} = ${nf(A)}`),
        X(
          'Calculer la première annuité.',
          (f?: any) => [`Intérêts : ${f(i1)} €`, `Annuité : ${f(A + i1)} €`],
          br(`${nf(c)} × ${nf(t / 100)} = ${nf(i1)}`, `${nf(A)} + ${nf(i1)} = ${nf(A + i1)}`)
        ),
        N('Calculer le capital restant dû après la première annuité.', c - A, `${nf(c)} − ${nf(A)} = ${nf(c - A)} : seul l'amortissement diminue la dette.`)
      ];
    },
    () => {
      const c: any = pick([3000, 6000, 9000]),
        t: any = pick([2, 4, 5]),
        A: any = c / 3,
        I: any = [c, 2 * A, A].map((z?: any) => (z * t) / 100);
      return [
        `Un emprunt de ${nf(c)} € est remboursé en 3 ans, avec un amortissement constant. Le taux annuel est de ${t} %.`,
        X(
          "Compléter le tableau d'amortissement (en euros).",
          (f?: any) => [
            croise(
              [1, 2, 3],
              [
                ['Capital dû', nf(c), f(2 * A), f(A)],
                ['Intérêts', f(I[0]), f(I[1]), f(I[2])],
                ['Amort.', nf(A), nf(A), nf(A)],
                ['Annuité', f(A + I[0]), f(A + I[1]), f(A + I[2])]
              ],
              'Année'
            )
          ],
          `Intérêts = capital restant dû × ${nf(t / 100)} ; annuité = amortissement + intérêts`
        ),
        N("Calculer le coût de l'emprunt.", I[0] + I[1] + I[2], `${I.map((z?: any) => nf(z)).join(' + ')} = ${nf(I[0] + I[1] + I[2])}`),
        C(
          'Pourquoi les annuités diminuent-elles ?',
          'Les intérêts sont calculés sur une dette de plus en plus petite',
          ["L'amortissement diminue chaque année", 'Le taux diminue chaque année', 'La banque offre une remise'],
          "L'amortissement est constant et le capital restant dû diminue."
        )
      ];
    },
    () => {
      const c: any = pick([10000, 12000]),
        n: any = 60,
        m: any = c / 50,
        m2: any = c === 12000 ? 280 : 235,
        n2: any = 48,
        mx: any = c === 12000 ? 260 : 220;
      return [
        `Une banque propose deux offres pour un emprunt de ${nf(c)} €.${D(`Offre 1 : ${n} mensualités de ${nf(m)} €<br>Offre 2 : ${n2} mensualités de ${nf(m2)} €`)}`,
        X(
          'Calculer la somme totale remboursée.',
          (f?: any) => [`Offre 1 : ${f(n * m)} €`, `Offre 2 : ${f(n2 * m2)} €`],
          br(`${n} × ${nf(m)} = ${nf(n * m)}`, `${n2} × ${nf(m2)} = ${nf(n2 * m2)}`)
        ),
        X(
          'Calculer le coût de chaque emprunt.',
          (f?: any) => [`Offre 1 : ${f(n * m - c)} €`, `Offre 2 : ${f(n2 * m2 - c)} €`],
          'Coût = somme remboursée − somme empruntée'
        ),
        X(
          'Comparer les offres.',
          (f?: any) => [
            `L'offre la moins chère est l'offre ${oN(f, n * m < n2 * m2 ? '1' : '2', ['1', '2'])}.`,
            `L'économie est de ${f(Math.abs(n * m - n2 * m2))} €.`
          ],
          'On compare les deux coûts.'
        ),
        X(
          `Une personne peut payer ${mx} € par mois au maximum. Choisir l'offre possible.`,
          (f?: any) => [`Mensualité de l'offre 1 : ${f(m)} €`, `Offre possible : ${oN(f, 'offre 1', ['offre 1', 'offre 2', 'les deux', 'aucune'])}`],
          `On compare chaque mensualité avec ${mx} €.`
        )
      ];
    }
  );

  MN(
    'vecteurs',
    () => {
      const a: any = R(-3, 2),
        b: any = R(-3, 2),
        u: any = pick([3, 6]),
        v: any = pick([4, 8]) * (u === 3 ? 1 : 1),
        k: any = u === 3 ? (v === 4 ? 5 : Math.sqrt(73)) : v === 8 ? 10 : Math.sqrt(52);
      return [
        `Dans un repère orthonormé, on place A(${nf(a)} ; ${nf(b)}) et B(${nf(a + u)} ; ${nf(b + v)}).`,
        X(
          'Calculer les coordonnées du vecteur AB.',
          (f?: any) => [
            `_x~B − _x~A = `.replace(/~[AB]/g, (z?: any) => `<sub>${z[1]}</sub>`) + f(u),
            `_y~B − _y~A = `.replace(/~[AB]/g, (z?: any) => `<sub>${z[1]}</sub>`) + f(v)
          ],
          br(`${nf(a + u)} − ${pp(a)} = ${u}`, `${nf(b + v)} − ${pp(b)} = ${v}`)
        ),
        N(
          'Calculer la norme du vecteur AB. Arrondir au dixième si besoin.',
          rnd(k, 1),
          `√(${u}^{2} + ${v}^{2}) = √${u * u + v * v} ${k % 1 ? '≈' : '='} ${nf(rnd(k, 1))}`
        ),
        X(
          'Donner les coordonnées du vecteur BA.',
          (f?: any) => [`Première coordonnée : ${f(-u)}`, `Deuxième coordonnée : ${f(-v)}`],
          "Le vecteur BA est l'opposé du vecteur AB."
        )
      ];
    },
    () => {
      const [a, b, c, d]: any = [R(-3, 5), R(-3, 5), R(1, 6), R(-5, -1)],
        k: any = R(2, 4);
      return [
        `On donne les vecteurs _u(${nf(a)} ; ${nf(b)}) et _v(${c} ; ${nf(d)}).`,
        X(
          'Calculer les coordonnées de la somme _u + _v.',
          (f?: any) => [`Première coordonnée : ${f(a + c)}`, `Deuxième coordonnée : ${f(b + d)}`],
          br(`${nf(a)} + ${c} = ${nf(a + c)}`, `${nf(b)} + ${pp(d)} = ${nf(b + d)}`)
        ),
        X(
          `Calculer les coordonnées de ${k}_v.`,
          (f?: any) => [`Première coordonnée : ${f(k * c)}`, `Deuxième coordonnée : ${f(k * d)}`],
          br(`${k} × ${c} = ${k * c}`, `${k} × ${pp(d)} = ${nf(k * d)}`)
        ),
        X(
          `Le point A a pour coordonnées (2 ; 3). Trouver le point B tel que le vecteur AB soit égal à _v.`,
          (f?: any) => [`Abscisse de B : ${f(2 + c)}`, `Ordonnée de B : ${f(3 + d)}`],
          br(`2 + ${c} = ${2 + c}`, `3 + ${pp(d)} = ${nf(3 + d)}`)
        )
      ];
    },
    () => {
      const [e, n, h]: any = pick([
          [300, 400, 500],
          [600, 800, 1000],
          [500, 1200, 1300]
        ]),
        w: any = R(1, 3) * 100;
      return [
        `Un robot se déplace dans un entrepôt. Il part du point O(0 ; 0). Il fait un premier déplacement de vecteur _u(${e} ; ${w}), puis un second de vecteur _v(0 ; ${n - w}). Les distances sont en centimètres.`,
        X("Trouver le point d'arrivée.", (f?: any) => [`Abscisse : ${f(e)}`, `Ordonnée : ${f(n)}`], `On additionne les coordonnées : ${w} + ${n - w} = ${n}`),
        N("Calculer la distance en ligne droite entre le départ et l'arrivée, en cm.", h, `√(${e}^{2} + ${n}^{2}) = √${nf(h * h)} = ${nf(h)}`),
        X(
          'Trouver le vecteur qui ramène directement le robot au départ.',
          (f?: any) => [`Première coordonnée : ${f(-e)}`, `Deuxième coordonnée : ${f(-n)}`],
          "C'est l'opposé du vecteur du déplacement total."
        ),
        N('Le robot avance à 50 cm par seconde. Calculer la durée du retour direct, en secondes.', h / 50, `{${nf(h)}|50} = ${h / 50}`)
      ];
    }
  );

  MN(
    'l_colin',
    () => {
      const a: any = R(1, 4),
        b: any = pick([-3, -2, 2, 5]),
        k: any = R(2, 4);
      return [
        `On donne les vecteurs _u(${a} ; ${nf(b)}) et _v(${k * a} ; ${nf(k * b)}).`,
        X(
          'Trouver le nombre qui permet de passer de _u à _v.',
          (f?: any) => [`${a} × ${f(k)} = ${k * a}`, `${nf(b)} × ${f(k)} = ${nf(k * b)}`],
          `Le même nombre ${k} convient pour les deux coordonnées.`
        ),
        X(
          'Donner la nature de ces vecteurs.',
          (f?: any) => [`_v = ${f(k)}_u`, `Les vecteurs sont ${oN(f, 'colinéaires', ['égaux', 'opposés', 'colinéaires'])}.`],
          'Leurs coordonnées sont proportionnelles.'
        ),
        X(
          'Donner les coordonnées du vecteur opposé à _u.',
          (f?: any) => [`Première coordonnée : ${f(-a)}`, `Deuxième coordonnée : ${f(-b)}`],
          'On change le signe des deux coordonnées.'
        )
      ];
    },
    () => {
      const a: any = R(2, 5),
        b: any = R(3, 7),
        k: any = pick([2, 3]),
        o: any = alea() < 0.5,
        c: any = k * a,
        d: any = k * b + (o ? 0 : 1);
      return [
        `On donne les vecteurs _u(${a} ; ${b}) et _v(${c} ; ${d}). On veut savoir s'ils sont colinéaires.`,
        X(
          'Calculer les produits en croix.',
          (f?: any) => [`${a} × ${d} = ${f(a * d)}`, `${b} × ${c} = ${f(b * c)}`],
          'On multiplie en croix les coordonnées des deux vecteurs.'
        ),
        X(
          'Conclure avec ces produits.',
          (f?: any) => [`Les vecteurs ${oN(f, o ? 'sont' : 'ne sont pas', ['sont', 'ne sont pas'])} colinéaires.`],
          o ? 'Les produits en croix sont égaux.' : 'Les produits en croix sont différents.'
        ),
        X(
          `Trouver _y pour que le vecteur _w(${5 * a} ; _y) soit colinéaire à _u.`,
          (f?: any) => [`${5 * a} = ${f(5)} × ${a}`, `_y = ${f(5 * b)}`],
          `On multiplie ${b} par le même nombre : 5 × ${b} = ${5 * b}`
        )
      ];
    },
    () => {
      const u: any = R(1, 3),
        v: any = R(1, 3),
        k: any = 3,
        a: any = R(-2, 2),
        b: any = R(-2, 2),
        o: any = alea() < 0.5,
        C_: any = [a + k * u, b + k * v + (o ? 0 : 1)];
      return [
        `Trois balises sont repérées par A(${nf(a)} ; ${nf(b)}), B(${nf(a + u)} ; ${nf(b + v)}) et C(${nf(C_[0])} ; ${nf(C_[1])}). On veut savoir si elles sont alignées.`,
        X(
          'Calculer les coordonnées du vecteur AB.',
          (f?: any) => [`Première coordonnée : ${f(u)}`, `Deuxième coordonnée : ${f(v)}`],
          'Coordonnées de B moins coordonnées de A'
        ),
        X(
          'Calculer les coordonnées du vecteur AC.',
          (f?: any) => [`Première coordonnée : ${f(3 * u)}`, `Deuxième coordonnée : ${f(C_[1] - b)}`],
          'Coordonnées de C moins coordonnées de A'
        ),
        X(
          'Comparer les produits en croix.',
          (f?: any) => [`${u} × ${C_[1] - b} = ${f(u * (C_[1] - b))}`, `${v} × ${3 * u} = ${f(3 * u * v)}`],
          'Les vecteurs AB et AC sont colinéaires si ces produits sont égaux.'
        ),
        X(
          'Conclure sur les balises.',
          (f?: any) => [`Les trois balises ${oN(f, o ? 'sont' : 'ne sont pas', ['sont', 'ne sont pas'])} alignées.`],
          o ? 'Les vecteurs AB et AC sont colinéaires et partent du même point A.' : 'Les vecteurs AB et AC ne sont pas colinéaires.'
        )
      ];
    }
  );

  MN(
    'l_espace',
    () => {
      const [a, b, c, n]: any = pick([
          [1, 2, 2, 3],
          [2, 3, 6, 7],
          [4, 4, 7, 9],
          [2, 4, 4, 6]
        ]),
        A: any = [R(-2, 3), R(-2, 3), R(0, 3)];
      return [
        `Dans un repère orthonormé de l'espace, on donne A(${A.map((z?: any) => nf(z)).join(' ; ')}) et B(${[A[0] + a, A[1] + b, A[2] + c].map((z?: any) => nf(z)).join(' ; ')}).`,
        X(
          'Calculer les trois coordonnées du vecteur AB.',
          (f?: any) => [`${nf(A[0] + a)} − ${pp(A[0])} = ${f(a)}`, `${nf(A[1] + b)} − ${pp(A[1])} = ${f(b)}`, `${nf(A[2] + c)} − ${pp(A[2])} = ${f(c)}`],
          'Coordonnées de B moins coordonnées de A'
        ),
        X('Calculer la norme du vecteur AB.', (f?: any) => [`${a}^{2} + ${b}^{2} + ${c}^{2} = ${f(n * n)}`, `Norme : ${f(n)}`], `√${n * n} = ${n}`),
        X('Donner les coordonnées du vecteur 2AB.', (f?: any) => [`(${f(2 * a)} ; ${f(2 * b)} ; ${f(2 * c)})`], 'On multiplie les trois coordonnées par 2.')
      ];
    },
    () => {
      const u: any = [R(1, 5), R(-4, 4), R(1, 5)],
        v: any = [R(-4, 4), R(1, 5), R(-4, 2)],
        k: any = R(2, 3);
      return [
        `On donne les vecteurs _u(${u.map((z?: any) => nf(z)).join(' ; ')}) et _v(${v.map((z?: any) => nf(z)).join(' ; ')}).`,
        X('Calculer _u + _v.', (f?: any) => [`(${u.map((z?: any, i?: any) => f(z + v[i])).join(' ; ')})`], 'On additionne les coordonnées de même rang.'),
        X(`Calculer ${k}_u.`, (f?: any) => [`(${u.map((z?: any) => f(k * z)).join(' ; ')})`], `On multiplie chaque coordonnée par ${k}.`),
        X(
          `Vérifier si le vecteur _w(${u.map((z?: any) => nf(-2 * z)).join(' ; ')}) est colinéaire à _u.`,
          (f?: any) => [`_w = ${f(-2)}_u`, `Les vecteurs ${oN(f, 'sont', ['sont', 'ne sont pas'])} colinéaires.`],
          'Chaque coordonnée est multipliée par le même nombre, −2.'
        )
      ];
    },
    () => {
      const [l, p, h, d]: any = pick([
        [6, 6, 3, 9],
        [4, 4, 2, 6],
        [8, 4, 1, 9],
        [12, 4, 3, 13]
      ]);
      return [
        `Une pièce a la forme d'un pavé droit. L'origine O du repère est un coin du sol. La pièce mesure ${l} m sur l'axe des _x, ${p} m sur l'axe des _y et ${h} m sur l'axe des _z. Le point S est le coin du plafond opposé à O.`,
        X('Donner les coordonnées de S.', (f?: any) => [`S(${f(l)} ; ${f(p)} ; ${f(h)})`], 'S est au bout des trois dimensions de la pièce.'),
        N('Calculer la longueur OS, en mètres.', d, `√(${l}^{2} + ${p}^{2} + ${h}^{2}) = √${d * d} = ${d}`),
        X(
          'Une lampe L est au milieu du segment [OS]. Donner ses coordonnées.',
          (f?: any) => [`L(${f(l / 2)} ; ${f(p / 2)} ; ${f(h / 2)})`],
          'Le vecteur OL est la moitié du vecteur OS.'
        ),
        N('Calculer la distance entre la lampe et le coin O, en mètres.', d / 2, `{${d}|2} = ${nf(d / 2)}`)
      ];
    }
  );

  const ANG: any = [
    [30, '{π|6}', 0.866, 0.5],
    [45, '{π|4}', 0.707, 0.707],
    [60, '{π|3}', 0.5, 0.866],
    [90, '{π|2}', 0, 1]
  ];
  MN(
    'l_cercle',
    () => {
      const [g, r]: any = pick(ANG);
      return [
        'On travaille avec des angles en degrés et en radians.',
        X('Compléter les conversions de base.', (f?: any) => [`180° = ${f(1)}π radians`, `360° = ${f(2)}π radians`], 'Un tour complet mesure 2π radians.'),
        X(
          `Convertir ${g}° en radians.`,
          (f?: any) => [`${g}° = {π|${f(180 / g)}} radians`],
          `{180|${g}} = ${180 / g}, donc ${g}° est égal à π divisé par ${180 / g}.`
        ),
        X(
          'Donner les coordonnées de deux points du cercle.',
          (f?: any) => [`Pour l'angle 0 : cos(0) = ${f(1)} et sin(0) = ${f(0)}`, "Pour l'angle π : " + `cos(π) = ${f(-1)} et sin(π) = ${f(0)}`],
          "Le cosinus est l'abscisse du point et le sinus est son ordonnée."
        )
      ];
    },
    () => {
      const k: any = pick([
          [2, 3],
          [3, 4],
          [5, 6],
          [7, 6]
        ]),
        d: any = (180 * k[0]) / k[1];
      return [
        `Un point M du cercle trigonométrique est associé à l'angle {${k[0]}π|${k[1]}}.`,
        N('Convertir cet angle en degrés.', d, `{${k[0]} × 180|${k[1]}} = ${d}`),
        X(
          'Donner le signe des coordonnées de M.',
          (f?: any) => [
            `cos(_x) est ${oN(f, 'négatif', ['positif', 'négatif'])}.`,
            `sin(_x) est ${oN(f, d < 180 ? 'positif' : 'négatif', ['positif', 'négatif'])}.`
          ],
          `L'angle mesure ${d}° : M est à gauche de l'axe vertical, ${d < 180 ? 'au-dessus' : 'au-dessous'} de l'axe horizontal.`
        ),
        X(
          'Donner les valeurs, arrondies au centième.',
          (f?: any) => [`cos(_x) ≈ ${f(rnd(Math.cos((d * Math.PI) / 180), 2))}`, `sin(_x) ≈ ${f(rnd(Math.sin((d * Math.PI) / 180), 2))}`],
          `On utilise l'angle ${d}°.`
        ),
        C(
          'Quelle égalité est vraie pour tous les angles ?',
          'cos^{2}(_x) + sin^{2}(_x) = 1',
          ['cos(_x) + sin(_x) = 1', 'cos(_x) = sin(_x)', 'cos^{2}(_x) − sin^{2}(_x) = 1'],
          "Le point M est à la distance 1 de l'origine : on applique le théorème de Pythagore."
        )
      ];
    },
    () => {
      const h: any = R(3, 6) * 10,
        r: any = h - 5,
        a: any = pick([30, 90, 150]),
        y: any = h + r * Math.sin((a * Math.PI) / 180);
      return [
        `Une grande roue a un rayon de ${r} m et son centre est à ${h} m du sol. La position d'une nacelle est repérée par un angle _x, mesuré depuis l'horizontale. Sa hauteur est _h = ${h} + ${r} × sin(_x).`,
        X(
          'Calculer les hauteurs extrêmes.',
          (f?: any) => [`Hauteur maximale : ${f(h + r)} m`, `Hauteur minimale : ${f(h - r)} m`],
          'Le sinus est compris entre −1 et 1.'
        ),
        N(`Calculer la hauteur pour un angle de ${a}°.`, v4(rnd(y, 2)), `${h} + ${r} × ${a === 90 ? 1 : '0,5'} = ${nf(rnd(y, 2))}`),
        X(
          "La nacelle parcourt un quart de tour. Donner l'angle correspondant.",
          (f?: any) => [`En degrés : ${f(90)}°`, `En radians : {π|${f(2)}}`],
          'Un tour complet mesure 360°, soit 2π radians.'
        ),
        N(
          "Calculer la longueur de l'arc parcouru pendant ce quart de tour, en mètres. Arrondir au dixième.",
          rnd((r * Math.PI) / 2, 1),
          `${r} × {π|2} ≈ ${nf(rnd((r * Math.PI) / 2, 1))}`
        )
      ];
    }
  );

  MN(
    'l_angass',
    () => {
      const c: any = pick([0.6, 0.8, 0.28]),
        s: any = v4(Math.sqrt(1 - c * c));
      return [
        `Un angle aigu _x vérifie cos(_x) = ${nf(c)} et sin(_x) = ${nf(s)}.`,
        X(
          "Donner les valeurs pour l'angle opposé −_x.",
          (f?: any) => [`cos(−_x) = ${f(c)}`, `sin(−_x) = ${f(-s)}`],
          'Le cosinus ne change pas. Le sinus change de signe.'
        ),
        X(
          "Donner les valeurs pour l'angle π − _x.",
          (f?: any) => [`cos(π − _x) = ${f(-c)}`, `sin(π − _x) = ${f(s)}`],
          'Le sinus ne change pas. Le cosinus change de signe.'
        ),
        X("Donner les valeurs pour l'angle π + _x.", (f?: any) => [`cos(π + _x) = ${f(-c)}`, `sin(π + _x) = ${f(-s)}`], 'Les deux valeurs changent de signe.')
      ];
    },
    () => {
      const [g, r, c, s]: any = pick([
          [30, '{π|6}', '{√3|2}', '{1|2}'],
          [60, '{π|3}', '{1|2}', '{√3|2}']
        ]),
        Vv: any = ['{1|2}', '{√3|2}', '−{1|2}', '−{√3|2}'];
      return [
        `On connaît les valeurs remarquables cos(${r}) = ${c} et sin(${r}) = ${s}.`,
        N(`Calculer, en degrés, l'angle supplémentaire de ${g}°.`, 180 - g, `180 − ${g} = ${180 - g}`),
        C(
          `Donner la valeur de cos(${180 - g}°).`,
          '−' + c,
          Vv.filter((z?: any) => z !== '−' + c),
          `cos(π − _x) = −cos(_x)`
        ),
        C(
          `Donner la valeur de sin(−${g}°).`,
          '−' + s,
          Vv.filter((z?: any) => z !== '−' + s),
          'sin(−_x) = −sin(_x)'
        ),
        X(
          "Trouver l'angle complémentaire.",
          (f?: any) => [`90° − ${g}° = ${f(90 - g)}°`, `cos(${90 - g}°) est égal à ${oN(f, `sin(${g}°)`, [`cos(${g}°)`, `sin(${g}°)`])}.`],
          'Pour deux angles complémentaires, on échange le cosinus et le sinus.'
        )
      ];
    },
    () => {
      const a: any = pick([20, 25, 35, 40]),
        k: any = (v?: any) => rnd(v, 2),
        co: any = Math.cos((a * Math.PI) / 180),
        si: any = Math.sin((a * Math.PI) / 180);
      return [
        `Une aiguille de longueur 1 tourne autour de l'origine d'un repère. Pour un angle de ${a}°, sa pointe a pour coordonnées, arrondies au centième, (${nf(k(co))} ; ${nf(k(si))}).`,
        X(
          "L'aiguille passe à l'angle symétrique par rapport à l'axe vertical.",
          (f?: any) => [`Nouvel angle : ${f(180 - a)}°`, `Coordonnées : (${f(-k(co))} ; ${f(k(si))})`],
          `180 − ${a} = ${180 - a}. L'abscisse change de signe.`
        ),
        X(
          "Depuis la position de départ, l'aiguille fait un demi-tour.",
          (f?: any) => [`Nouvel angle : ${f(180 + a)}°`, `Coordonnées : (${f(-k(co))} ; ${f(-k(si))})`],
          `180 + ${a} = ${180 + a}. Les deux coordonnées changent de signe.`
        ),
        X(
          "Depuis la position de départ, l'aiguille fait un tour complet.",
          (f?: any) => [`Nouvel angle : ${f(360 + a)}°`, `Coordonnées : (${f(k(co))} ; ${f(k(si))})`],
          'Après un tour complet, la pointe revient au même endroit.'
        )
      ];
    }
  );

  MN(
    'l_eqtrig',
    () => {
      const [g, v, t]: any = pick([
        [60, 0.5, 'cos'],
        [30, 0.5, 'sin'],
        [90, 1, 'sin'],
        [90, 0, 'cos']
      ]);
      return [
        `On cherche les angles _x compris entre 0° et 180° qui vérifient ${t}(_x) = ${nf(v)}.`,
        N('Trouver le plus petit angle solution, en degrés.', g, `${t}(${g}°) = ${nf(v)}`),
        t === 'sin' && g === 30
          ? N("Trouver l'autre solution entre 0° et 180°.", 150, 'sin(180° − _x) = sin(_x), donc 180 − 30 = 150')
          : C('Combien y a-t-il de solutions entre 0° et 180° ?', '1', ['0', '2', '3'], 'Sur le demi-cercle supérieur, un seul point convient.'),
        C(
          `Que peut-on dire de l'équation ${t}(_x) = 2 ?`,
          "Elle n'a pas de solution",
          ['Elle a une solution', 'Elle a deux solutions', 'Sa solution est 2 radians'],
          'Le cosinus et le sinus sont toujours compris entre −1 et 1.'
        )
      ];
    },
    () => {
      const a: any = pick([0.2, 0.35, 0.6, 0.75]),
        x: any = rnd((Math.acos(a) * 180) / Math.PI, 1),
        y: any = rnd((Math.asin(a) * 180) / Math.PI, 1);
      return [
        `On veut résoudre deux équations, avec des angles compris entre −180° et 180°.${D(`cos(_x) = ${nf(a)} et sin(_x) = ${nf(a)}`)}`,
        N(`Trouver l'angle compris entre 0° et 180° tel que cos(_x) = ${nf(a)}. Arrondir au dixième.`, x, `_x ≈ ${nf(x)}°`),
        N("Donner l'autre solution de cette équation, avec le même arrondi.", -x, 'cos(−_x) = cos(_x) : les deux solutions sont opposées.'),
        X(
          `Résoudre sin(_x) = ${nf(a)}. Arrondir au dixième.`,
          (f?: any) => [`Première solution : ${f(y)}°`, `Deuxième solution : ${f(v4(180 - y))}°`],
          `sin(180° − _x) = sin(_x), donc 180 − ${nf(y)} = ${nf(v4(180 - y))}`
        )
      ];
    },
    () => {
      const U: any = pick([10, 12, 20]),
        p: any = pick([30, 90]);
      return [
        `Une tension électrique est donnée par _u(_t) = ${U} × sin(ω_t + φ), en volts. Sa phase à l'origine φ est égale à ${p}°.`.replace(
          /_t/g,
          '<i class="v">t</i>'
        ),
        N('Donner la valeur maximale de la tension.', U, 'La valeur maximale est le nombre qui multiplie le sinus.'),
        N("Calculer la tension à l'instant 0.", p === 30 ? U / 2 : U, `${U} × sin(${p}°) = ${U} × ${p === 30 ? '0,5' : '1'} = ${nf(p === 30 ? U / 2 : U)}`),
        X(
          'Décrire le vecteur de Fresnel de cette tension.',
          (f?: any) => [`Longueur : ${f(U)}`, `Angle avec l'axe horizontal : ${f(p)}°`],
          "La longueur est la valeur maximale et l'angle est la phase à l'origine."
        ),
        X(
          `Trouver le plus petit angle positif pour lequel la tension est égale à ${U / 2} V.`,
          (f?: any) => [`sin(_x) = ${f(0.5)}`, `_x = ${f(30)}°`],
          `{${U / 2}|${U}} = 0,5 et sin(30°) = 0,5`
        )
      ];
    }
  );

  const PY: any = (...l: any[]) =>
    `<pre class="py">${l.map((z?: any) => z.replace(/</g, '&lt;').replace(/\*/g, '&#42;').replace(/ /g, '&nbsp;')).join('<br>')}</pre>`;
  MN(
    'l_python',
    () => {
      const a: any = R(3, 9),
        b: any = R(2, 6);
      return [
        `Voici un programme :${PY(`a = ${a}`, `b = ${b}`, 'c = a * b', 'a = c - 5', 'print(a)')}`,
        X(
          'Suivre les valeurs des variables.',
          (f?: any) => [`Après la troisième ligne, c contient ${f(a * b)}.`, `Après la quatrième ligne, a contient ${f(a * b - 5)}.`],
          br(`${a} × ${b} = ${a * b}`, `${a * b} − 5 = ${a * b - 5}`)
        ),
        N('Donner le nombre affiché.', a * b - 5, 'La dernière ligne affiche la nouvelle valeur de a.'),
        C(`Que contient encore la variable b à la fin ?`, String(b), [String(a), String(a * b), '0'], 'Aucune instruction ne modifie b après son affectation.')
      ];
    },
    () => {
      const n: any = R(4, 6),
        k: any = R(3, 8),
        d: any = R(5, 20);
      return [
        `Voici un programme :${PY(`s = ${d}`, `for i in range(${n}):`, `    s = s + ${k}`, 'print(s)')}`,
        N('Donner le nombre de tours de la boucle.', n, `range(${n}) produit ${n} valeurs.`),
        X(
          'Donner la première et la dernière valeur de i.',
          (f?: any) => [`Première valeur : ${f(0)}`, `Dernière valeur : ${f(n - 1)}`],
          `i prend les valeurs de 0 à ${n - 1}.`
        ),
        X('Suivre la variable s.', (f?: any) => [`Après le premier tour : ${f(d + k)}`, `À la fin : ${f(d + n * k)}`], `${d} + ${n} × ${k} = ${d + n * k}`),
        C(
          'Quelle suite de nombres le programme construit-il ?',
          `Une suite arithmétique de raison ${k}`,
          [`Une suite arithmétique de raison ${n}`, `Une suite géométrique de raison ${k}`, 'Une suite constante'],
          `On ajoute ${k} à chaque tour.`
        )
      ];
    },
    () => {
      const s: any = pick([50, 100]),
        p: any = R(6, 9),
        r: any = pick([10, 20]),
        n1: any = Math.floor(s / p) - 1,
        n2: any = Math.ceil(s / p) + 3;
      return [
        `Un magasin calcule le prix d'une commande :${PY('def prix(n):', `    p = ${p} * n`, `    if p >= ${s}:`, `        p = p * ${(1 - r / 100).toFixed(1)}`, '    return p')}`,
        N(`Calculer le résultat de prix(${n1}).`, p * n1, `${p} × ${n1} = ${p * n1}, qui est inférieur à ${s} : il n'y a pas de remise.`),
        X(
          `Calculer le résultat de prix(${n2}).`,
          (f?: any) => [`Avant la remise : ${f(p * n2)}`, `Après la remise : ${f(v4(p * n2 * (1 - r / 100)))}`],
          `${p * n2} × ${nf(1 - r / 100)} = ${nf(v4(p * n2 * (1 - r / 100)))}`
        ),
        N('Donner le taux de la remise, en pourcentage.', r, `Multiplier par ${nf(1 - r / 100)}, c'est diminuer de ${r} %.`),
        N(
          "Trouver le plus petit nombre d'articles qui donne droit à la remise.",
          Math.ceil(s / p),
          `${p} × ${Math.ceil(s / p) - 1} = ${p * (Math.ceil(s / p) - 1)} et ${p} × ${Math.ceil(s / p)} = ${p * Math.ceil(s / p)}`
        )
      ];
    }
  );

  MN(
    'l_listes',
    () => {
      const L: any = [R(10, 19), R(20, 29), R(30, 39), R(40, 49)],
        v: any = R(50, 59),
        L2: any = shuffle(L);
      return [
        `On donne la liste :${PY(`L = [${L2.join(', ')}]`)}`,
        X(
          'Lire la liste.',
          (f?: any) => [`L[0] vaut ${f(L2[0])}.`, `L[2] vaut ${f(L2[2])}.`, `len(L) vaut ${f(4)}.`],
          "Le premier rang est 0. La fonction len donne le nombre d'éléments."
        ),
        X(
          `On exécute l'instruction L.append(${v}).`,
          (f?: any) => [`Nouvelle valeur de len(L) : ${f(5)}`, `L[4] vaut ${f(v)}.`],
          'append ajoute un élément à la fin de la liste.'
        ),
        N(`Donner le rang de l'élément ${L2[1]}.`, 1, "C'est le deuxième élément, donc son rang est 1.")
      ];
    },
    () => {
      const a: any = R(2, 5) * 100,
        k: any = pick([50, 80, 90]),
        n: any = [...Array(20).keys()].find((z?: any) => a + z * k > 1000)!;
      return [
        `Voici un programme :${PY(`c = ${a}`, 'n = 0', 'while c <= 1000:', `    c = c + ${k}`, '    n = n + 1', 'print(n)')}`,
        X(
          'Suivre les deux premiers tours.',
          (f?: any) => [`Après le tour 1 : c = ${f(a + k)}`, `Après le tour 2 : c = ${f(a + 2 * k)}`],
          `On ajoute ${k} à chaque tour.`
        ),
        C(
          "Quand la boucle s'arrête-t-elle ?",
          'Dès que c est strictement supérieur à 1 000',
          ['Dès que c est égal à 1 000', 'Après 1 000 tours', 'Quand n est égal à c'],
          'La boucle continue tant que c est inférieur ou égal à 1 000.'
        ),
        X(
          'Trouver le nombre affiché.',
          (f?: any) => [`Dernière valeur de c : ${f(a + n * k)}`, `Nombre affiché : ${f(n)}`],
          `${a} + ${n - 1} × ${k} = ${a + (n - 1) * k} ne dépasse pas 1 000. ${a} + ${n} × ${k} = ${nf(a + n * k)} dépasse 1 000.`
        )
      ];
    },
    () => {
      const L: any = shuffle([R(5, 8), R(9, 11), R(12, 14), R(15, 17), R(18, 20)]),
        m: any = 10,
        ok: any = L.filter((z?: any) => z >= m),
        s: any = sum(ok);
      return [
        `Un professeur utilise ce programme avec une liste de notes :${PY(`L = [${L.join(', ')}]`, 's = 0', 'n = 0', 'for x in L:', `    if x >= ${m}:`, '        s = s + x', '        n = n + 1', 'print(n, s / n)')}`,
        X(
          'Trouver les notes comptées par le programme.',
          (f?: any) => [`Nombre de notes comptées : ${f(ok.length)}`, `Somme de ces notes : ${f(s)}`],
          `Notes supérieures ou égales à 10 : ${ok.join(' ; ')}`
        ),
        N(
          'Calculer le deuxième nombre affiché. Arrondir au centième si besoin.',
          rnd(s / ok.length, 2),
          `{${s}|${ok.length}} ${eg(s / ok.length)} ${nf(rnd(s / ok.length, 2))}`
        ),
        C(
          'Que représente ce deuxième nombre ?',
          'La moyenne des notes supérieures ou égales à 10',
          ['La moyenne de toutes les notes', 'La médiane des notes', 'La plus grande note'],
          'Le programme divise la somme des notes choisies par leur nombre.'
        ),
        X(
          'Modifier le programme pour calculer la moyenne de toutes les notes.',
          (f?: any) => [`Nouvelle valeur de n : ${f(5)}`, `Nouvelle valeur de s : ${f(sum(L))}`],
          'Il suffit de supprimer la condition : toutes les notes sont alors comptées.'
        )
      ];
    }
  );
}
