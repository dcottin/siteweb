/**
 * Déclinaisons par filière : mêmes compétences que le tronc commun, situations du métier.
 * Pour chaque niveau : des petits exercices (un par partie et par niveau de difficulté) ajoutés aux séries,
 * une séance d'approfondissement contextualisée et un problème métier.
 * Règles : définir avant d'utiliser, pas de oui/non, la réponse n'est jamais dans l'énoncé, « = » ou « ≈ ».
 */
import { de } from './outils';
import { C, D, H, N, SIT, X, br, type Bloc, type BlocQuestion } from '../../engine/blocks';
import { arbre } from '../../engine/questions';
import { R, pick, avecGraine } from '../../engine/random';
import { nf, rnd, egal } from '../../engine/format';
import type { MiniExo } from '../../engine/registre';
import type { FieldFn } from '../../engine/questions';
import { croise } from '../probas/outils';
import type { CtxFiliere } from './contextes';

const v4 = (v: number) => rnd(v, 4);
const fq = (f: FieldFn, a: number, b: number) => `{${f(a)}|${f(b)}}`;
const que = (s: string) => (/^[aeiouyéèêh]/i.test(s) ? `qu\u2019${s}` : `que ${s}`);
const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const Q = (b: BlocQuestion): BlocQuestion => b;
const distincts = (n: number, a: number, b: number): number[] => {
  const L: number[] = [];
  while (L.length < n) {
    const k = R(a, b);
    if (!L.includes(k)) L.push(k);
  }
  return L;
};

/* =============================== SECONDE =============================== */

const lot2 = (c: CtxFiliere) => {
  const N_ = pick(c.lot.totaux);
  const a = R(Math.ceil(N_ * 0.1), Math.floor(N_ * 0.3));
  const b = R(Math.ceil(N_ * 0.15), Math.floor(N_ * 0.35));
  return { N_, a, b, z: N_ - a - b };
};

export const mini2de = (c: CtxFiliere, partie: number, lv: number): MiniExo => {
  const L = c.lot;
  if (partie === 0) {
    const { N_, a, b, z } = lot2(c);
    const i = L.phrase(N_, a, b);
    if (lv === 1)
      return {
        i,
        q: [
          X(`Calculer le nombre ${de(L.noms[2])}.`, (f) => [`${N_} − ${a} − ${b} = ${f(z)}`], `${N_} − ${a} − ${b} = ${z}`, ['Enlever du total les deux catégories connues.']),
          X(`On note A l'événement « ${L.evt[0]} ». Calculer P(A).`, (f) => [`P(A) = ${fq(f, a, N_)} = ${f(v4(a / N_))}`], `P(A) = {${a}|${N_}} = ${nf(a / N_)}`, [
            'Placer le nombre d\u2019issues favorables en haut, le nombre total en bas.'
          ]),
          N(`On note B l'événement « ${L.evt[2]} ». Calculer P(B), sous forme décimale.`, v4(z / N_), `P(B) = {${z}|${N_}} = ${nf(z / N_)}`, [
            'Utiliser le nombre trouvé à la première question.'
          ])
        ]
      };
    if (lv === 2)
      return {
        i,
        q: [
          N(`Calculer la probabilité de l'événement « ${L.evt[1]} », sous forme décimale.`, v4(b / N_), `{${b}|${N_}} = ${nf(b / N_)}`, ['Diviser par le nombre total.']),
          X(
            `On note A l'événement « ${L.evt[0]} ». Calculer la probabilité de l'événement contraire ¬A.`,
            (f) => [`P(¬A) = 1 − ${f(v4(a / N_))} = ${f(v4(1 - a / N_))}`],
            `P(A) = {${a}|${N_}} = ${nf(a / N_)}, donc P(¬A) = 1 − ${nf(a / N_)} = ${nf(1 - a / N_)}`,
            ['Calculer d\u2019abord P(A).', 'La somme de P(A) et de P(¬A) est égale à 1.']
          ),
          X(
            `Calculer la probabilité de ne pas obtenir l'une des ${L.noms[2]}.`,
            (f) => [`Issues favorables : ${a} + ${b} = ${f(a + b)}`, `P = ${fq(f, a + b, N_)} = ${f(v4((a + b) / N_))}`],
            br(`${a} + ${b} = ${a + b}`, `{${a + b}|${N_}} = ${nf((a + b) / N_)}`),
            ['Compter les objets des deux autres catégories.']
          )
        ]
      };
    const vise = N_ / 2;
    return {
      i,
      q: [
        X(
          `Une personne affirme : « La probabilité de l'événement « ${L.evt[2]} » est égale à {${z}|${N_ - z}}. » Corriger son calcul.`,
          (f) => [`P = ${fq(f, z, N_)} = ${f(v4(z / N_))}`],
          `Le dénominateur est le nombre total d\u2019issues, ${N_}, et non le nombre des autres issues.`,
          ['Le nombre du bas est toujours le nombre total d\u2019issues.']
        ),
        N(
          `On veut que la probabilité de l'événement « ${L.evt[0]} » soit égale à 0,5, sans changer le nombre total. Combien de ${L.noms[2]} faut-il remplacer par des ${L.noms[0]} ?`,
          vise - a,
          br(`Il faut {${N_}|2} = ${nf(vise)} ${L.noms[0]}.`, `${nf(vise)} − ${a} = ${nf(vise - a)}`),
          ['Calculer d\u2019abord le nombre d\u2019objets nécessaires pour une probabilité de 0,5.']
        ),
        C(
          `On fait le tirage 100 fois, en remettant l'objet à chaque fois. Que peut-on prévoir pour l'événement « ${L.evt[1]} » ?`,
          `Il se produira environ ${nf(rnd((b / N_) * 100))} fois`,
          [`Il se produira exactement ${nf(rnd((b / N_) * 100))} fois`, `Il se produira environ ${b} fois`, 'On ne peut rien prévoir'],
          `${nf(b / N_)} × 100 = ${nf((b / N_) * 100)}. C\u2019est une moyenne : le hasard peut donner un peu plus ou un peu moins.`,
          ['Multiplier la probabilité par le nombre d\u2019essais.']
        )
      ]
    };
  }
  if (partie === 1) {
    const E = c.essai;
    if (lv === 1) {
      const n = pick([500, 1000, 2000]),
        k = Math.round((n * (E.p[0] + (E.p[1] - E.p[0]) * R(0, 10) / 10)) / 5) * 5;
      return {
        i: E.phrase(n, k),
        q: [
          X('Calculer la fréquence observée.', (f) => [`${fq(f, k, n)} = ${f(v4(k / n))}`], `{${k}|${nf(n)}} = ${nf(k / n)}`, ['Diviser par la taille de l\u2019échantillon.']),
          C(`Quelle est la meilleure estimation de la probabilité ${que(E.evt)} ?`, `Environ ${nf(rnd(k / n, 2))}`, ['0,5, car il y a deux issues', `Environ ${nf(rnd(1 - k / n, 2))}`, `Environ ${nf(rnd(k / n / 10, 3))}`], 'L\u2019échantillon est grand : la fréquence est proche de la probabilité.', [
            'Penser à la stabilisation des fréquences.'
          ]),
          N(`Avec cette estimation arrondie au centième, combien de cas faut-il prévoir sur 300 ${E.unite} ?`, rnd(rnd(k / n, 2) * 300), `${nf(rnd(k / n, 2))} × 300 = ${nf(rnd(k / n, 2) * 300)}`, [
            'Multiplier la probabilité estimée par 300.'
          ])
        ]
      };
    }
    const m = 50,
      L = distincts(4, Math.max(1, Math.round(m * E.p[0] * 0.6)), Math.round(m * E.p[1] * 1.4)),
      Fr = L.map((k) => v4(k / m)),
      M_ = Math.max(...Fr),
      mi = Math.min(...Fr),
      tot = L.reduce((s, k) => s + k, 0);
    const i = `${E.groupes} ${m} ${E.unite}.${croise(['1', '2', '3', '4'], [[E.compte, ...L]], 'Échantillon')}`;
    if (lv === 2)
      return {
        i,
        q: [
          X('Calculer la fréquence de chaque échantillon.', (f) => [croise(['1', '2', '3', '4'], [['Fréquence', ...Fr.map((v) => f(v))]], 'Échantillon')], br(...L.map((k, j) => `Échantillon ${j + 1} : {${k}|${m}} = ${nf(Fr[j])}`)), [
            `Diviser chaque nombre par ${m}.`
          ]),
          X('Calculer l\u2019étendue des fréquences.', (f) => [`${f(M_)} − ${f(mi)} = ${f(v4(M_ - mi))}`], `${nf(M_)} − ${nf(mi)} = ${nf(M_ - mi)}`, [
            'Soustraire la plus petite fréquence de la plus grande.'
          ]),
          C('Comment expliquer que les fréquences ne sont pas égales ?', 'Par la fluctuation d\u2019échantillonnage, due au hasard', ['Par une erreur de calcul', 'Par une probabilité qui change chaque jour', 'Par le nombre d\u2019échantillons, qui est pair'], 'D\u2019un échantillon à l\u2019autre, la fréquence varie, même dans les mêmes conditions.', [
            'Relire la définition de la fluctuation.'
          ])
        ]
      };
    return {
      i,
      q: [
        X('Regrouper les quatre échantillons, puis calculer la fréquence obtenue.', (f) => [`Total : ${f(tot)} sur ${f(4 * m)}`, `Fréquence : ${f(v4(tot / (4 * m)))}`], br(`${L.join(' + ')} = ${tot}`, `{${tot}|${4 * m}} = ${nf(tot / (4 * m))}`), [
          'Additionner les quatre nombres, puis diviser par la taille totale.'
        ]),
        C('Quelle fréquence donne la meilleure estimation de la probabilité ?', 'Celle des quatre échantillons regroupés', ['Celle de l\u2019échantillon 1', 'La plus grande des quatre', 'La plus petite des quatre'], 'Plus l\u2019échantillon est grand, plus la fréquence est proche de la probabilité.', [
          'Comparer la taille des échantillons.'
        ]),
        X(
          `Un responsable lit une fréquence de ${nf(M_)} sur un seul échantillon et conclut que la situation s'aggrave. Compléter la réponse.`,
          (f) => [`Avec ${f(m)} ${E.unite} seulement, un écart peut être dû ${f.s('au hasard', ['au hasard', 'à une erreur'], 1)}.`],
          'Un petit échantillon donne des fréquences dispersées.',
          ['Penser à la taille de l\u2019échantillon.']
        )
      ]
    };
  }
  const Ch = c.choix,
    s = Ch.etapes.map((e) => e[1].length),
    prod = s[0] * s[1] * s[2];
  const intro = `${Ch.intro} Il faut choisir ${Ch.etapes.map((e) => `${e[0]} (${e[1].join(', ')})`).join(', puis ')}. Tous les choix sont faits au hasard.`;
  if (lv === 1)
    return {
      i: intro,
      q: [
        X(`Calculer le nombre ${de(Ch.objet)}.`, (f) => [`${f(s[0])} × ${f(s[1])} × ${f(s[2])} = ${f(prod)}`], `${s[0]} × ${s[1]} × ${s[2]} = ${prod}`, ['Multiplier le nombre de choix de chaque étape.']),
        X(`Calculer la probabilité d'obtenir exactement : ${Ch.etapes.map((e) => e[1][0]).join(', ')}.`, (f) => [`P = ${fq(f, 1, prod)}`], `Un seul choix convient sur ${prod}.`, ['Compter les chemins de l\u2019arbre qui conviennent.']),
        N(`Combien de chemins de l'arbre commencent par « ${Ch.etapes[0][1][0]} » ?`, s[1] * s[2], `${s[1]} × ${s[2]} = ${s[1] * s[2]}`, ['La première étape est fixée : compter les choix des deux autres étapes.'])
      ]
    };
  if (lv === 2)
    return {
      i: intro,
      q: [
        N(`Calculer la probabilité que le choix de l'étape « ${Ch.etapes[0][0]} » soit « ${Ch.etapes[0][1][0]} », sous forme décimale.`, v4((s[1] * s[2]) / prod), `{${s[1] * s[2]}|${prod}} = ${nf((s[1] * s[2]) / prod)}`, [
          'Compter les chemins qui commencent ainsi, puis diviser par le total.'
        ]),
        X(
          `Calculer la probabilité que le choix « ${Ch.etapes[1][0]} » ne soit pas « ${Ch.etapes[1][1][0]} ».`,
          (f) => [`Chemins favorables : ${f(prod - s[0] * s[2])}`, `P = ${fq(f, prod - s[0] * s[2], prod)}`],
          br(`Chemins avec « ${Ch.etapes[1][1][0]} » : ${s[0]} × ${s[2]} = ${s[0] * s[2]}`, `${prod} − ${s[0] * s[2]} = ${prod - s[0] * s[2]}`),
          ['Compter d\u2019abord les chemins qui contiennent ce choix.']
        ),
        C('Quel outil présente toutes les issues de cette expérience à trois étapes ?', 'Un arbre de choix', ['Un tableau à double entrée', 'Un diagramme en barres', 'Un repère'], 'Un tableau à double entrée ne convient que pour deux étapes.', [
          'Compter le nombre d\u2019étapes.'
        ])
      ]
    };
  const cible = prod * 2 + R(1, 5);
  const besoin = Math.ceil(cible / (s[0] * s[1]));
  return {
    i: intro,
    q: [
      N(`On ajoute un choix à l'étape « ${Ch.etapes[1][0]} ». Combien y a-t-il maintenant ${de(Ch.objet)} ?`, s[0] * (s[1] + 1) * s[2], `${s[0]} × ${s[1] + 1} × ${s[2]} = ${s[0] * (s[1] + 1) * s[2]}`, [
        'Une étape a un choix de plus : refaire le produit.'
      ]),
      N(
        `Sans changer les deux premières étapes, combien faut-il proposer de choix au minimum à l'étape « ${Ch.etapes[2][0]} » pour dépasser ${cible} ${Ch.objet} ?`,
        besoin + (s[0] * s[1] * besoin === cible ? 1 : 0),
        `${s[0]} × ${s[1]} = ${s[0] * s[1]}. Il faut ${s[0] * s[1]} × n > ${cible}, donc n = ${besoin + (s[0] * s[1] * besoin === cible ? 1 : 0)}.`,
        ['Essayer des valeurs entières croissantes.']
      ),
      X(
        `Une personne affirme : « Avec ${s[0]}, ${s[1]} et ${s[2]} choix, il y a ${s[0] + s[1] + s[2]} ${Ch.objet}. » Corriger.`,
        (f) => [`Il faut ${f.s('multiplier', ['additionner', 'multiplier'], 1)} : il y a ${f(prod)} ${Ch.objet}.`],
        `Chaque choix d\u2019une étape se combine avec tous les choix des autres étapes : ${s[0]} × ${s[1]} × ${s[2]} = ${prod}.`,
        ['Penser aux branches de l\u2019arbre.']
      )
    ]
  };
};

/* =============================== PREMIÈRE =============================== */

const loi1 = () => {
  for (;;) {
    const p = [R(10, 40), R(10, 30), R(5, 25)];
    const z = 100 - p[0] - p[1] - p[2];
    const L = [...p, z];
    const M_ = Math.max(...L);
    if (z >= 5 && L.filter((v) => v === M_).length === 1) return L.map((v) => v / 100);
  }
};
const tableau1 = (c: CtxFiliere) => {
  const t = pick(c.croise.totaux);
  for (;;) {
    const a = R(Math.round(t * 0.3), Math.round(t * 0.6)),
      b = R(Math.round(t * 0.3), Math.round(t * 0.6)),
      lo = Math.round(Math.max(a + b - t, 0) + t * 0.05),
      hi = Math.round(Math.min(a, b) * 0.8);
    if (lo > hi) continue;
    const i = R(lo, hi);
    if (t - a - b + i >= 1 && i !== a - i) return { t, a, b, i };
  }
};
const tab = (c: CtxFiliere, z: { t: number; a: number; b: number; i: number }, f?: FieldFn, cache: number[] = []) => {
  const v = [z.i, z.a - z.i, z.a, z.b - z.i, z.t - z.a - z.b + z.i, z.t - z.a, z.b, z.t - z.b, z.t];
  const w = v.map((x, k) => (f && cache.includes(k) ? f(x) : nf(x)));
  return croise([c.croise.colonnes[0], c.croise.colonnes[1], 'Total'], [
    [c.croise.lignes[0], w[0], w[1], w[2]],
    [c.croise.lignes[1], w[3], w[4], w[5]],
    ['Total', w[6], w[7], w[8]]
  ]);
};

export const mini1re = (c: CtxFiliere, partie: number, lv: number): MiniExo => {
  if (partie === 0) {
    const p = loi1(),
      Lo = c.loi;
    const loiT = (cache: boolean) => croise(Lo.issues, [['Probabilité', ...p.map((v, k) => (k === 3 && cache ? '?' : nf(v)))]], Lo.titre);
    if (lv === 1)
      return {
        i: `${Lo.intro} Le tableau donne la loi de probabilité.${loiT(true)}`,
        q: [
          N(`Calculer la probabilité de l'issue « ${Lo.issues[3]} ».`, p[3], `1 − (${nf(p[0])} + ${nf(p[1])} + ${nf(p[2])}) = ${nf(p[3])}`, ['La somme des probabilités de toutes les issues est 1.']),
          N(`Calculer la probabilité de l'événement « ${Lo.issues[0]} ou ${Lo.issues[1]} ».`, rnd(p[0] + p[1], 2), `${nf(p[0])} + ${nf(p[1])} = ${nf(p[0] + p[1])}`, ['Les deux issues ne peuvent pas se produire en même temps : additionner.']),
          X(`Calculer la probabilité de ne pas obtenir « ${Lo.issues[2]} ».`, (f) => [`1 − ${f(p[2])} = ${f(rnd(1 - p[2], 2))}`], `1 − ${nf(p[2])} = ${nf(1 - p[2])}`, ['Utiliser l\u2019événement contraire.'])
        ]
      };
    if (lv === 2) {
      const n = pick([200, 400, 500]);
      return {
        i: `${Lo.intro} Le tableau donne la loi de probabilité.${loiT(false)}`,
        q: [
          N(`Sur ${n} cas, combien de fois peut-on prévoir l'issue « ${Lo.issues[0]} » ?`, rnd(p[0] * n), `${nf(p[0])} × ${n} = ${nf(p[0] * n)}`, ['Multiplier la probabilité par le nombre de cas.']),
          X(`Exprimer en pourcentage la probabilité de l'événement « ${Lo.issues[2]} ou ${Lo.issues[3]} ».`, (f) => [`${f(rnd(p[2] + p[3], 2))}, soit ${f(rnd((p[2] + p[3]) * 100))} %`], `${nf(p[2])} + ${nf(p[3])} = ${nf(p[2] + p[3])}, soit ${nf((p[2] + p[3]) * 100)} %`, [
            'Additionner, puis multiplier par 100.'
          ]),
          C('Quelle issue est la plus probable ?', Lo.issues[p.indexOf(Math.max(...p))], Lo.issues.filter((_, k) => k !== p.indexOf(Math.max(...p))), 'On compare les quatre probabilités du tableau.', ['Chercher la plus grande probabilité.'])
        ]
      };
    }
    const err = rnd(p[3] + 0.1, 2);
    const faux = [p[0], p[1], p[2], err];
    return {
      i: `${Lo.intro} Une personne propose cette loi de probabilité.${croise(Lo.issues, [['Probabilité', ...faux.map((v) => nf(v))]], Lo.titre)}`,
      q: [
        X('Calculer la somme des probabilités proposées.', (f) => [`Somme = ${f(rnd(p[0] + p[1] + p[2] + err, 2))}`], `${faux.map((v) => nf(v)).join(' + ')} = ${nf(p[0] + p[1] + p[2] + err)}`, ['Additionner les quatre nombres.']),
        C('Que peut-on dire de ce tableau ?', 'Ce n\u2019est pas une loi de probabilité : la somme n\u2019est pas égale à 1', ['C\u2019est une loi de probabilité', 'Ce n\u2019est pas une loi de probabilité : une probabilité est négative', 'C\u2019est une loi de probabilité car les nombres sont entre 0 et 1'], 'Dans une loi de probabilité, la somme des probabilités est toujours 1.', [
          'Comparer la somme à 1.'
        ]),
        N(`Les trois premières probabilités sont justes. Corriger la probabilité de l'issue « ${Lo.issues[3]} ».`, p[3], `1 − ${nf(rnd(p[0] + p[1] + p[2], 2))} = ${nf(p[3])}`, ['Utiliser les trois premières probabilités.'])
      ]
    };
  }
  const z = tableau1(c),
    Cr = c.croise,
    intro = Cr.intro(z.t) + ' On choisit ' + Cr.individu + ' au hasard. On note A : « ' + Cr.A + ' » et B : « ' + Cr.B + ' ».';
  const pA = v4(z.a / z.t),
    pB = v4(z.b / z.t),
    pI = v4(z.i / z.t),
    pU = v4((z.a + z.b - z.i) / z.t);
  if (partie === 1) {
    if (lv === 1)
      return {
        i: intro,
        q: [
          X('Compléter le tableau.', (f) => [tab(c, z, f, [1, 4, 6, 8])], 'Chaque total est la somme des cases de sa ligne ou de sa colonne.', ['Commencer par une ligne où il ne manque qu\u2019une case.']),
          X('Décrire par une phrase l\u2019événement A ∩ B, puis calculer sa probabilité.', (f) => [`A ∩ B : ${f.s(`${Cr.A} et ${Cr.B}`, [`${Cr.A} et ${Cr.B}`, `${Cr.A} ou ${Cr.B}`], 1)}`, `P(A ∩ B) = ${fq(f, z.i, z.t)}`], `La case au croisement de la ligne A et de la colonne B contient ${z.i}.`, [
            '« ∩ » se lit « et ».'
          ]),
          N('Calculer P(A), sous forme décimale.', pA, `{${z.a}|${z.t}} = ${nf(pA)}`, ['Lire le total de la ligne A.'])
        ]
      };
    if (lv === 2)
      return {
        i: intro + tab(c, z),
        q: [
          X('Calculer les probabilités, sous forme décimale.', (f) => [`P(A) = ${f(pA)}`, `P(B) = ${f(pB)}`, `P(A ∩ B) = ${f(pI)}`], br(`{${z.a}|${z.t}} = ${nf(pA)}`, `{${z.b}|${z.t}} = ${nf(pB)}`, `{${z.i}|${z.t}} = ${nf(pI)}`), [
            'Diviser chaque effectif par l\u2019effectif total.'
          ]),
          X('Calculer P(A ∪ B) avec la formule.', (f) => [`P(A ∪ B) = ${f(pA)} + ${f(pB)} − ${f(pI)} = ${f(pU)}`], `${nf(pA)} + ${nf(pB)} − ${nf(pI)} = ${nf(pU)}`, ['P(A ∪ B) = P(A) + P(B) − P(A ∩ B)']),
          C('Que signifie l\u2019événement A ∪ B ?', `${maj(Cr.A)} ou ${Cr.B}, ou les deux`, [`${maj(Cr.A)} et ${Cr.B} en même temps`, `Ni ${Cr.A}, ni ${Cr.B}`, `${maj(Cr.A)} mais pas ${Cr.B}`], '« ∪ » se lit « ou » : au moins un des deux événements se produit.', [
            'Penser à la réunion des deux groupes.'
          ])
        ]
      };
    return {
      i: intro + tab(c, z),
      q: [
        X('Calculer le nombre de personnes ou de cas qui réalisent A ∪ B, puis P(A ∪ B).', (f) => [`${z.a} + ${z.b} − ${z.i} = ${f(z.a + z.b - z.i)}`, `P(A ∪ B) = ${f(pU)}`], br(`${z.a} + ${z.b} − ${z.i} = ${z.a + z.b - z.i}`, `{${z.a + z.b - z.i}|${z.t}} = ${nf(pU)}`), [
          'Les cas de A ∩ B sont dans A et dans B : ne pas les compter deux fois.'
        ]),
        C(`Une personne calcule P(A ∪ B) = ${nf(pA)} + ${nf(pB)} = ${nf(v4(pA + pB))}. Quelle est son erreur ?`, 'Elle a compté deux fois les cas de A ∩ B', ['Elle aurait dû multiplier', 'Elle a oublié l\u2019événement contraire', 'Il n\u2019y a pas d\u2019erreur'], `Il faut retirer P(A ∩ B) = ${nf(pI)}.`, [
          'Relire la formule de la réunion.'
        ]),
        X('Calculer P(¬A ∩ ¬B).', (f) => [`P(¬A ∩ ¬B) = 1 − ${f(pU)} = ${f(v4(1 - pU))}`], `¬A ∩ ¬B est le contraire de A ∪ B : 1 − ${nf(pU)} = ${nf(1 - pU)}`, [
          'Ni A ni B : c\u2019est le contraire de « A ou B ».'
        ])
      ]
    };
  }
  const qA = z.i / z.a,
    qN = (z.b - z.i) / (z.t - z.a);
  if (lv === 1)
    return {
      i: intro + tab(c, z),
      q: [
        X(`Parmi les cas où ${Cr.A}, calculer la proportion de cas où ${Cr.B}.`, (f) => [`P[A](B) = ${fq(f, z.i, z.a)}`], `On reste dans la ligne A : {${z.i}|${z.a}}.`, ['Le dénominateur est l\u2019effectif de A, pas l\u2019effectif total.']),
        N(`Calculer P[A](B), arrondie au centième.`, rnd(qA, 2), `{${z.i}|${z.a}} ${egal(qA)} ${nf(rnd(qA, 2))}`, ['Diviser, puis arrondir au centième.'], { round: 2 }),
        C('Que signifie P[A](B) ?', `La probabilité ${que(Cr.B)}, sachant ${que(Cr.A)}`, [`La probabilité ${que(Cr.A)}, sachant ${que(Cr.B)}`, `La probabilité ${que(Cr.A)} et ${que(Cr.B)}`, `La probabilité ${que(Cr.A)} ou ${que(Cr.B)}`], 'L\u2019événement placé en indice est celui que l\u2019on sait réalisé.', [
          'Lire « P de B sachant A ».'
        ])
      ]
    };
  if (lv === 2)
    return {
      i: intro + tab(c, z),
      q: [
        X('Calculer les deux probabilités conditionnelles, arrondies au centième.', (f) => [`P[A](B) ${egal(qA)} ${f(rnd(qA, 2))}`, `P[¬A](B) ${egal(qN)} ${f(rnd(qN, 2))}`], br(`{${z.i}|${z.a}} ${egal(qA)} ${nf(rnd(qA, 2))}`, `{${z.b - z.i}|${z.t - z.a}} ${egal(qN)} ${nf(rnd(qN, 2))}`), [
          'Pour P[¬A](B), rester dans la ligne ¬A.'
        ]),
        C(
          `Dans quel groupe est-il le plus probable ${que(Cr.B)} ?`,
          qA > qN ? c.croise.lignes[0] : c.croise.lignes[1],
          [qA > qN ? c.croise.lignes[1] : c.croise.lignes[0], 'Dans les deux groupes de la même façon', 'On ne peut pas comparer'],
          'On compare les deux probabilités conditionnelles calculées.',
          ['Comparer P[A](B) et P[¬A](B).']
        ),
        N('Calculer P(B), arrondie au centième.', rnd(z.b / z.t, 2), `{${z.b}|${z.t}} ${egal(z.b / z.t)} ${nf(rnd(z.b / z.t, 2))}`, ['Ici, on ne sait rien : utiliser l\u2019effectif total.'], { round: 2 })
      ]
    };
  const qB = z.i / z.b;
  return {
    i: intro + tab(c, z),
    q: [
      N(`Parmi les cas où ${Cr.B}, calculer la probabilité ${que(Cr.A)}. Arrondir au centième.`, rnd(qB, 2), `P[B](A) = {${z.i}|${z.b}} ${egal(qB)} ${nf(rnd(qB, 2))}`, ['On reste dans la colonne B.'], { round: 2 }),
      X(
        `Une personne écrit : « P[A](B) = {${z.i}|${z.t}} ». Corriger.`,
        (f) => [`P[A](B) = ${fq(f, z.i, z.a)}`],
        `{${z.i}|${z.t}} est P(A ∩ B). Sachant A, on divise par l\u2019effectif de A : ${z.a}.`,
        ['Dans une probabilité sachant A, le dénominateur est l\u2019effectif de A.']
      ),
      C('Quelle égalité est toujours vraie ?', 'P(A ∩ B) = P(A) × P[A](B)', ['P[A](B) = P[B](A)', 'P(A ∩ B) = P(A) + P(B)', 'P[A](B) = P(B)'], `${nf(pA)} × {${z.i}|${z.a}} = {${z.i}|${z.t}}`, [
        'Tester chaque égalité avec les nombres du tableau.'
      ])
    ]
  };
};

/* =============================== TERMINALE =============================== */

const arbreT = (c: CtxFiliere, indep = false) => {
  const A = c.arbre,
    pA = R(A.pA[0], A.pA[1]),
    qA = R(A.qA[0], A.qA[1]),
    qnA = indep ? qA : (() => {
      let v = R(A.qnA[0], A.qnA[1]);
      if (v === qA) v++;
      return v;
    })();
  return { pA: pA / 100, qA: qA / 100, qnA: qnA / 100, txt: `${A.intro} ${A.donnees(pA, qA, qnA)} On choisit un cas au hasard. On note A : « ${A.A} » et B : « ${A.B} ».` };
};

export const miniTle = (c: CtxFiliere, partie: number, lv: number): MiniExo => {
  const z = arbreT(c, partie === 2 && lv !== 2 ? R(0, 1) === 1 : false),
    pI = v4(z.pA * z.qA),
    pNI = v4((1 - z.pA) * z.qnA),
    pB = v4(pI + pNI);
  const nA = rnd(1 - z.pA, 2),
    nqA = rnd(1 - z.qA, 2),
    nqN = rnd(1 - z.qnA, 2);
  const spec = (blancs: number[]) => ({
    n1: ['A', '¬A'] as [string, string],
    n2: ['B', '¬B', 'B', '¬B'] as [string, string, string, string],
    p1: [blancs.includes(0) ? null : nf(z.pA), blancs.includes(1) ? null : nf(nA)] as [string | null, string | null],
    p2: [z.qA, nqA, z.qnA, nqN].map((v, k) => (blancs.includes(k + 2) ? null : nf(v))) as [string | null, string | null, string | null, string | null]
  });
  const vals = [z.pA, nA, z.qA, nqA, z.qnA, nqN];
  const arbreQ = (q: string, blancs: number[]): BlocQuestion => ({
    q: arbre(q, spec(blancs), blancs.map((k) => ({ a: vals[k] })), br(`Au premier niveau : ${nf(z.pA)} et 1 − ${nf(z.pA)} = ${nf(nA)}.`, `Après A : ${nf(z.qA)} et ${nf(nqA)}. Après ¬A : ${nf(z.qnA)} et ${nf(nqN)}.`)),
    a: ['La somme des probabilités des branches issues d\u2019un même nœud est égale à 1.']
  });
  if (partie === 0) {
    if (lv === 1)
      return {
        i: z.txt,
        q: [
          arbreQ('Compléter l\u2019arbre pondéré.', [1, 3, 5]),
          X('Calculer P(A ∩ B).', (f) => [`P(A ∩ B) = ${f(z.pA)} × ${f(z.qA)} = ${f(pI)}`], `On multiplie les probabilités du chemin A → B : ${nf(z.pA)} × ${nf(z.qA)} = ${nf(pI)}`, ['Suivre le chemin qui passe par A puis par B.']),
          C('Que représente le nombre écrit sur la branche qui va de A à B ?', 'P[A](B)', ['P(B)', 'P(A ∩ B)', 'P[B](A)'], 'Sur le second niveau, on écrit des probabilités conditionnelles.', ['On sait déjà que A est réalisé.'])
        ]
      };
    if (lv === 2)
      return {
        i: z.txt,
        q: [
          arbreQ('Compléter l\u2019arbre pondéré à partir des données.', [0, 1, 2, 3, 4, 5]),
          X('Calculer P(¬A ∩ B).', (f) => [`P(¬A ∩ B) = ${f(nA)} × ${f(z.qnA)} = ${f(pNI)}`], `${nf(nA)} × ${nf(z.qnA)} = ${nf(pNI)}`, ['Suivre le chemin ¬A → B.']),
          N('Calculer P(A ∩ ¬B).', v4(z.pA * nqA), `${nf(z.pA)} × ${nf(nqA)} = ${nf(z.pA * nqA)}`, ['Suivre le chemin A → ¬B.'])
        ]
      };
    return {
      i: z.txt,
      q: [
        arbreQ('Compléter l\u2019arbre pondéré.', [0, 1, 2, 3, 4, 5]),
        X('Calculer la probabilité de chaque chemin, puis leur somme.', (f) => [`${f(pI)} + ${f(v4(z.pA * nqA))} + ${f(pNI)} + ${f(v4(nA * nqN))} = ${f(1)}`], br(`${nf(pI)} + ${nf(z.pA * nqA)} + ${nf(pNI)} + ${nf(nA * nqN)} = 1`), [
          'Chaque chemin est un produit de deux probabilités.'
        ]),
        C(`Une personne écrit : « P(A ∩ B) = ${nf(z.pA)} + ${nf(z.qA)} ». Quelle est son erreur ?`, 'Il faut multiplier les probabilités le long d\u2019un chemin', ['Il faut soustraire', 'Il faut prendre la plus grande', 'Il n\u2019y a pas d\u2019erreur'], `P(A ∩ B) = ${nf(z.pA)} × ${nf(z.qA)} = ${nf(pI)}`, [
          'Relire la règle des chemins.'
        ])
      ]
    };
  }
  if (partie === 1) {
    if (lv === 1)
      return {
        i: z.txt,
        q: [
          arbreQ('Compléter l\u2019arbre pondéré.', [1, 3, 5]),
          X('Calculer P(B) avec la formule des probabilités totales.', (f) => [`P(B) = ${f(z.pA)} × ${f(z.qA)} + ${f(nA)} × ${f(z.qnA)}`, `P(B) = ${f(pI)} + ${f(pNI)} = ${f(pB)}`], br(`${nf(z.pA)} × ${nf(z.qA)} = ${nf(pI)}`, `${nf(nA)} × ${nf(z.qnA)} = ${nf(pNI)}`, `${nf(pI)} + ${nf(pNI)} = ${nf(pB)}`), [
            'Deux chemins mènent à B : additionner leurs probabilités.'
          ]),
          N('Calculer P(¬B).', v4(1 - pB), `1 − ${nf(pB)} = ${nf(1 - pB)}`, ['Utiliser l\u2019événement contraire.'])
        ]
      };
    if (lv === 2) {
      const n = pick([500, 1000, 2000]);
      return {
        i: z.txt,
        q: [
          N('Calculer P(B).', pB, br(`P(B) = P(A ∩ B) + P(¬A ∩ B)`, `= ${nf(pI)} + ${nf(pNI)} = ${nf(pB)}`), ['Additionner les deux chemins qui mènent à B.']),
          N(`Sur ${nf(n)} cas, combien de fois peut-on prévoir l'événement B ?`, rnd(pB * n, 2), `${nf(pB)} × ${nf(n)} = ${nf(pB * n)}`, ['Multiplier la probabilité par le nombre de cas.']),
          C('Pourquoi additionne-t-on les deux chemins ?', 'Car B se produit soit avec A, soit avec ¬A, et jamais les deux', ['Car A et B sont indépendants', 'Car A et B sont contraires', 'Car il faut toujours additionner les branches'], 'A ∩ B et ¬A ∩ B sont incompatibles et forment B.', [
            'Penser aux deux façons d\u2019obtenir B.'
          ])
        ]
      };
    }
    const qB = pI / pB;
    return {
      i: z.txt,
      q: [
        N('Calculer P(B).', pB, `${nf(pI)} + ${nf(pNI)} = ${nf(pB)}`, ['Utiliser la formule des probabilités totales.']),
        N('On sait que B est réalisé. Calculer la probabilité que A soit réalisé, arrondie au centième.', rnd(qB, 2), `P[B](A) = {P(A ∩ B)|P(B)} = {${nf(pI)}|${nf(pB)}} ${egal(qB)} ${nf(rnd(qB, 2))}`, [
          'P[B](A) = {P(A ∩ B)|P(B)}'
        ], { round: 2 }),
        C('Que représente la probabilité calculée à la question précédente ?', `La part des cas où ${c.arbre.A}, parmi les cas où ${c.arbre.B}`, [`La part des cas où ${c.arbre.B}, parmi les cas où ${c.arbre.A}`, `La part des cas où ${c.arbre.A} et ${c.arbre.B}`, `La part des cas où ${c.arbre.B}`], 'L\u2019événement en indice est celui que l\u2019on sait réalisé : ici B.', [
          'Lire « P de A sachant B ».'
        ])
      ]
    };
  }
  const ind = z.qA === z.qnA;
  const I1 = 'A et B sont indépendants : savoir que A est réalisé ne change pas la probabilité de B';
  const I0 = 'A et B ne sont pas indépendants : savoir que A est réalisé change la probabilité de B';
  if (lv === 1)
    return {
      i: z.txt,
      q: [
        N('Calculer P(B).', pB, `${nf(pI)} + ${nf(pNI)} = ${nf(pB)}`, ['Utiliser la formule des probabilités totales.']),
        X('Comparer P[A](B) et P(B).', (f) => [`P[A](B) = ${f(z.qA)} et P(B) = ${f(pB)}`], `P[A](B) se lit sur la branche A → B.`, ['Lire P[A](B) sur l\u2019arbre.']),
        C('Que peut-on conclure ?', ind ? I1 : I0, [ind ? I0 : I1, 'A et B sont incompatibles'], ind ? `P[A](B) = P(B) = ${nf(pB)}.` : `${nf(z.qA)} ≠ ${nf(pB)}.`, ['Deux événements sont indépendants quand P[A](B) = P(B).'])
      ]
    };
  if (lv === 2)
    return {
      i: z.txt,
      q: [
        X('Calculer les deux nombres à comparer.', (f) => [`P(A ∩ B) = ${f(pI)}`, `P(A) × P(B) = ${f(z.pA)} × ${f(pB)} = ${f(v4(z.pA * pB))}`], br(`${nf(z.pA)} × ${nf(z.qA)} = ${nf(pI)}`, `${nf(z.pA)} × ${nf(pB)} = ${nf(z.pA * pB)}`), [
          'Calculer d\u2019abord P(B).'
        ]),
        C('Que peut-on conclure ?', I0, [I1, 'A et B sont incompatibles'], `${nf(pI)} ≠ ${nf(z.pA * pB)}.`, ['Comparer P(A ∩ B) et P(A) × P(B).']),
        N('Calculer P[A](B) − P[¬A](B), en points de probabilité.', rnd(z.qA - z.qnA, 2), `${nf(z.qA)} − ${nf(z.qnA)} = ${nf(z.qA - z.qnA)}`, ['Lire les deux branches qui mènent à B.'])
      ]
    };
  const pa = R(2, 8) / 10,
    pb = R(2, 8) / 10,
    [intro, E, F] = c.arbre.indep;
  return {
    i: `${intro} On note E : « ${E} » et F : « ${F} ». On sait que P(E) = ${nf(pa)} et P(F) = ${nf(pb)}.`,
    q: [
      N('Calculer P(E ∩ F).', v4(pa * pb), `P(E) × P(F) = ${nf(pa)} × ${nf(pb)} = ${nf(pa * pb)}`, ['Pour des événements indépendants, P(E ∩ F) = P(E) × P(F).']),
      X('Calculer la probabilité qu\u2019aucun des deux événements ne se produise.', (f) => [`P(¬E ∩ ¬F) = ${f(rnd(1 - pa, 2))} × ${f(rnd(1 - pb, 2))} = ${f(v4((1 - pa) * (1 - pb)))}`], `¬E et ¬F sont aussi indépendants : ${nf(1 - pa)} × ${nf(1 - pb)} = ${nf((1 - pa) * (1 - pb))}`, [
        'Calculer d\u2019abord P(¬E) et P(¬F).'
      ]),
      N('Calculer la probabilité qu\u2019au moins un des deux événements se produise.', v4(1 - (1 - pa) * (1 - pb)), `1 − ${nf((1 - pa) * (1 - pb))} = ${nf(1 - (1 - pa) * (1 - pb))}`, ['« Au moins un » est le contraire de « aucun ».'])
    ]
  };
};

/* =============================== SÉANCES ET PROBLÈMES =============================== */

const TITRES: Record<string, string[]> = {
  '2de': ['Probabilité d\u2019un événement', 'Fluctuation et estimation', 'Dénombrer pour calculer'],
  '1re': ['Loi de probabilité', 'Intersection et réunion', 'Probabilité conditionnelle'],
  Tle: ['Arbre pondéré', 'Probabilités totales', 'Indépendance']
};
const RETENIR: Record<string, [string, string[]][]> = {
  '2de': [
    ['Probabilité en situation d\u2019équiprobabilité', ['P(A) est le quotient du {{nombre d\u2019issues favorables}} par le {{nombre total d\u2019issues}}.', 'P(¬A) = {{1 − P(A)}}.']],
    ['Estimer une probabilité', ['Sur un {{très grand échantillon}}, la fréquence observée est proche de la probabilité.']],
    ['Dénombrer', ['Pour des choix successifs, le nombre d\u2019issues est le {{produit}} des nombres de choix.']]
  ],
  '1re': [
    ['Loi de probabilité', ['La somme des probabilités de toutes les issues est égale à {{1}}.']],
    ['Réunion', ['P(A ∪ B) = {{P(A) + P(B) − P(A ∩ B)}}.']],
    ['Probabilité conditionnelle', ['P[A](B) est la proportion de B {{à l\u2019intérieur du groupe A}}.']]
  ],
  Tle: [
    ['Probabilité d\u2019un chemin', ['On {{multiplie}} les probabilités écrites sur les branches du chemin.']],
    ['Probabilités totales', ['P(B) = {{P(A ∩ B) + P(¬A ∩ B)}}.']],
    ['Indépendance', ['A et B sont indépendants quand {{P(A ∩ B) = P(A) × P(B)}}.']]
  ]
};

export const miniDe = (niv: '2de' | '1re' | 'Tle') => (niv === '2de' ? mini2de : niv === '1re' ? mini1re : miniTle);

/** Séance d'approfondissement : trois sections, chacune avec une situation du métier, ses questions et un rappel du cours. */
export function seanceFiliere(c: CtxFiliere, niv: '2de' | '1re' | 'Tle', theme: string): Bloc[] {
  const m = miniDe(niv);
  const B: Bloc[] = [];
  [0, 1, 2].forEach((k) => {
    const e1 = m(c, k, 2),
      e2 = m(c, k, 3);
    B.push(
      H(`${k + 1}. ${TITRES[niv][k]}`),
      ...(k === 0 ? [SIT(e1.i, { t: theme })] : [SIT(e1.i)]),
      ...e1.q,
      D('rem', RETENIR[niv][k][0], RETENIR[niv][k][1]),
      SIT(e2.i, { t: 'Pour aller plus loin' }),
      ...e2.q.map((b) => ({ ...b, ap: 1 }))
    );
  });
  return B;
}

/** Problème métier : une seule situation, cinq à six questions qui mobilisent toute la séquence. */
export function problemeFiliere(c: CtxFiliere, niv: '2de' | '1re' | 'Tle'): { intro: string; parts: BlocQuestion[] } {
  // les deux parties sont tirées avec la même graine : elles portent sur la même situation
  const g = R(1, 2 ** 30);
  const deux = (f: () => MiniExo, h: () => MiniExo) => [avecGraine(g, f), avecGraine(g, h)];
  if (niv === '2de') {
    const [a, b] = deux(() => mini2de(c, 0, 1), () => mini2de(c, 0, 3));
    return { intro: a.i, parts: [...a.q, ...b.q.slice(1)].map(Q) };
  }
  if (niv === '1re') {
    const [a, b] = deux(() => mini1re(c, 1, 1), () => mini1re(c, 2, 1));
    return { intro: a.i, parts: [...a.q.slice(0, 2), ...b.q.slice(0, 2)].map(Q) };
  }
  const [a, b] = deux(() => miniTle(c, 1, 1), () => miniTle(c, 1, 3));
  return { intro: a.i, parts: [...a.q, ...b.q.slice(1)].map(Q) };
}
