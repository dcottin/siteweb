/**
 * Générateurs paramétriques de l'exerciseur : tirages illimités, contextualisés selon la filière.
 * Chaque générateur reçoit la difficulté (1 à 3) et le contexte de la filière, et renvoie une question
 * dont la réponse est calculée exactement (probabilités toujours entre 0 et 1, arrondis maîtrisés).
 */
import type { Niveau } from '../content/index';
import { arbre, num, qcm, multi, type Question } from '../engine/questions';
import { R, pick } from '../engine/random';
import { nf, rnd, egal } from '../engine/format';
import { croise } from '../content/probas/outils';
import { CONTEXTES, type CtxFiliere } from '../content/filieres/contextes';
import type { FiliereId } from '../data/filieres';

export type NiveauScolaire = Niveau;

export interface Generateur {
  id: string;
  niveau: NiveauScolaire;
  /** série et acquis de la séquence auxquels le générateur est rattaché */
  serie: string;
  acquis: number;
  titre: string;
  gen: (lv: number, c: CtxFiliere) => Question;
}

const v4 = (v: number) => rnd(v, 4);
const evt = (s: string) => `« ${s} »`;

const lotDe = (c: CtxFiliere) => {
  const N_ = pick(c.lot.totaux),
    a = R(Math.ceil(N_ * 0.1), Math.floor(N_ * 0.3)),
    b = R(Math.ceil(N_ * 0.15), Math.floor(N_ * 0.35));
  return { N_, a, b, z: N_ - a - b };
};

const croiseDe = (c: CtxFiliere) => {
  const t = pick(c.croise.totaux);
  for (;;) {
    const a = R(Math.round(t * 0.3), Math.round(t * 0.6)),
      b = R(Math.round(t * 0.3), Math.round(t * 0.6)),
      lo = Math.round(Math.max(a + b - t, 0) + t * 0.05),
      hi = Math.round(Math.min(a, b) * 0.8);
    if (lo <= hi) {
      const i = R(lo, hi);
      if (t - a - b + i >= 1) return { t, a, b, i };
    }
  }
};
const tableauCroise = (c: CtxFiliere, z: { t: number; a: number; b: number; i: number }) =>
  croise([c.croise.colonnes[0], c.croise.colonnes[1], 'Total'], [
    [c.croise.lignes[0], z.i, z.a - z.i, z.a],
    [c.croise.lignes[1], z.b - z.i, z.t - z.a - z.b + z.i, z.t - z.a],
    ['Total', z.b, z.t - z.b, z.t]
  ]);

const arbreDe = (c: CtxFiliere, indep = false) => {
  const A = c.arbre,
    pA = R(A.pA[0], A.pA[1]),
    qA = R(A.qA[0], A.qA[1]);
  let qnA = indep ? qA : R(A.qnA[0], A.qnA[1]);
  if (!indep && qnA === qA) qnA = qA + 1;
  return { pA: pA / 100, qA: qA / 100, qnA: qnA / 100, txt: `${A.intro} ${A.donnees(pA, qA, qnA)} On choisit un cas au hasard. On note A : « ${A.A} » et B : « ${A.B} ».` };
};

export const GENERATEURS: Generateur[] = [
  /* ---------------- Seconde ---------------- */
  {
    id: 'g2-proba',
    niveau: '2de',
    serie: 'sq2a',
    acquis: 1,
    titre: 'Calculer une probabilité (équiprobabilité)',
    gen: (lv, c) => {
      const { N_, a, b, z } = lotDe(c);
      if (lv === 1) return num(`${c.lot.phrase(N_, a, b)} Calculer la probabilité de l'événement ${evt(c.lot.evt[0])}.`, v4(a / N_), `{${a}|${N_}} = ${nf(a / N_)}`, { pct: true, hint: 'Nombre d\u2019issues favorables divisé par le nombre total d\u2019issues.' });
      if (lv === 2) return num(`${c.lot.phrase(N_, a, b)} Calculer la probabilité de l'événement ${evt(c.lot.evt[2])}.`, v4(z / N_), `${N_} − ${a} − ${b} = ${z}, puis {${z}|${N_}} = ${nf(z / N_)}`, { pct: true, hint: 'Calculer d\u2019abord le nombre d\u2019issues favorables.' });
      return num(`${c.lot.phrase(N_, a, b)} Calculer la probabilité de ne pas obtenir l'une des ${c.lot.noms[0]}. Donner le résultat en pourcentage.`, rnd((1 - a / N_) * 100, 2), `{${N_ - a}|${N_}} = ${nf(1 - a / N_)}, soit ${nf((1 - a / N_) * 100)} %`, { unit: '%', hint: 'Compter les issues qui ne sont pas dans cette catégorie.' });
    }
  },
  {
    id: 'g2-contraire',
    niveau: '2de',
    serie: 'sq2a',
    acquis: 2,
    titre: 'Utiliser l\u2019événement contraire',
    gen: (lv, c) => {
      const E = c.arbre;
      const p = lv === 1 ? R(1, 9) / 10 : lv === 2 ? R(5, 95) / 100 : R(5, 95);
      if (lv === 3) return num(`On sait que ${p} % des cas vérifient : ${evt(E.B)}. Calculer la probabilité de l'événement contraire, sous forme décimale.`, rnd(1 - p / 100, 2), `1 − ${nf(p / 100)} = ${nf(1 - p / 100)}`, { hint: 'Écrire le pourcentage sous forme décimale, puis utiliser P(¬A) = 1 − P(A).' });
      return num(`On note A l'événement ${evt(E.B)}. On sait que P(A) = ${nf(p)}. Calculer P(¬A).`, rnd(1 - p, 2), `P(¬A) = 1 − ${nf(p)} = ${nf(1 - p)}`, { hint: 'La somme de P(A) et de P(¬A) est égale à 1.' });
    }
  },
  {
    id: 'g2-frequence',
    niveau: '2de',
    serie: 'sq2b',
    acquis: 0,
    titre: 'Calculer une fréquence',
    gen: (lv, c) => {
      const E = c.essai,
        n = lv === 1 ? pick([20, 25, 50]) : pick([200, 250, 400, 500]),
        k = Math.max(1, Math.round(n * (E.p[0] + ((E.p[1] - E.p[0]) * R(0, 10)) / 10)));
      if (lv === 3) return num(`${E.phrase(n, k)} Calculer la fréquence observée, en pourcentage.`, rnd((k / n) * 100, 2), `{${k}|${n}} = ${nf(k / n)}, soit ${nf((k / n) * 100)} %`, { unit: '%', hint: 'Diviser, puis multiplier par 100.' });
      return num(`${E.phrase(n, k)} Calculer la fréquence observée, sous forme décimale.`, v4(k / n), `{${k}|${n}} = ${nf(k / n)}`, { hint: 'Diviser par la taille de l\u2019échantillon.' });
    }
  },
  {
    id: 'g2-prevoir',
    niveau: '2de',
    serie: 'sq2b',
    acquis: 2,
    titre: 'Estimer une probabilité et prévoir',
    gen: (lv, c) => {
      const E = c.essai,
        n = pick([1000, 2000, 5000]),
        k = Math.round((n * (E.p[0] + ((E.p[1] - E.p[0]) * R(0, 10)) / 10)) / 10) * 10,
        p = rnd(k / n, 2),
        m = pick([200, 300, 500]);
      if (lv === 1)
        return qcm(`${E.phrase(n, k)} Choisir la meilleure estimation de la probabilité de cet événement.`, `Environ ${nf(p)}`, ['Exactement 0,5', `Environ ${nf(rnd(1 - p, 2))}`, `Environ ${nf(rnd(p / 10, 3))}`], 'Sur un très grand échantillon, la fréquence est proche de la probabilité.');
      return num(`${E.phrase(n, k)} Calculer le nombre de cas à prévoir sur ${m} ${E.unite}, avec la probabilité estimée arrondie au centième.`, rnd(p * m, 2), `${nf(p)} × ${m} = ${nf(p * m)}`, { hint: 'Multiplier la probabilité estimée par le nombre de cas.' });
    }
  },
  {
    id: 'g2-denombrer',
    niveau: '2de',
    serie: 'sq2c',
    acquis: 0,
    titre: 'Dénombrer des choix successifs',
    gen: (lv, c) => {
      const Ch = c.choix,
        s = Ch.etapes.map((e) => e[1].length),
        plus = lv === 3 ? R(1, 3) : 0,
        L = lv === 1 ? s.slice(0, 2) : [s[0], s[1], s[2] + plus],
        prod = L.reduce((x, y) => x * y, 1),
        et = Ch.etapes.slice(0, L.length).map((e, k) => `${e[0]} parmi ${L[k]} possibilités`).join(', puis ');
      return num(`${Ch.intro} On choisit ${et}. Calculer le nombre de ${Ch.objet}.`, prod, `${L.join(' × ')} = ${prod}`, { hint: 'Chaque choix se combine avec tous les choix des autres étapes : multiplier.' });
    }
  },
  {
    id: 'g2-proba-denombrement',
    niveau: '2de',
    serie: 'sq2c',
    acquis: 1,
    titre: 'Calculer une probabilité en dénombrant',
    gen: (lv, c) => {
      const Ch = c.choix,
        s = Ch.etapes.map((e) => e[1].length),
        prod = s[0] * s[1] * s[2],
        intro = `${Ch.intro} Il faut choisir ${Ch.etapes.map((e) => `${e[0]} (${e[1].join(', ')})`).join(', puis ')}. Tous les choix sont faits au hasard.`;
      if (lv === 1) return num(`${intro} Calculer la probabilité d'obtenir exactement : ${Ch.etapes.map((e) => e[1][0]).join(', ')}. Donner une fraction ou un nombre décimal.`, v4(1 / prod), `Un seul choix convient sur ${prod} : {1|${prod}}.`, { round: 4, tol: 0.00005 });
      if (lv === 2) return num(`${intro} Calculer la probabilité que le premier choix soit « ${Ch.etapes[0][1][0]} ».`, v4((s[1] * s[2]) / prod), `{${s[1] * s[2]}|${prod}} = ${nf((s[1] * s[2]) / prod)}`, { tol: 0.00005 });
      return num(`${intro} Calculer la probabilité que le deuxième choix ne soit pas « ${Ch.etapes[1][1][0]} ».`, v4(1 - 1 / s[1]), `{${prod - s[0] * s[2]}|${prod}} = ${nf(1 - 1 / s[1])}`, { tol: 0.00005, round: 4 });
    }
  },
  /* ---------------- Première ---------------- */
  {
    id: 'g1-loi',
    niveau: '1re',
    serie: 'sq1a',
    acquis: 0,
    titre: 'Compléter une loi de probabilité',
    gen: (lv, c) => {
      let p: number[];
      do {
        p = [R(10, 40), R(10, 30), R(5, 25)];
      } while (100 - p[0] - p[1] - p[2] < 5);
      p = [...p, 100 - p[0] - p[1] - p[2]].map((v) => v / 100);
      const k = lv === 1 ? 3 : R(0, 3);
      const tab = croise(c.loi.issues, [['Probabilité', ...p.map((v, i) => (i === k ? '?' : nf(v)))]], c.loi.titre);
      if (lv === 3) return num(`${c.loi.intro}${tab}Calculer la probabilité de l'événement « ${c.loi.issues[k]} ou ${c.loi.issues[(k + 1) % 4]} ».`, rnd(p[k] + p[(k + 1) % 4], 2), `La probabilité manquante est ${nf(p[k])} ; ${nf(p[k])} + ${nf(p[(k + 1) % 4])} = ${nf(p[k] + p[(k + 1) % 4])}`, { hint: 'Trouver d\u2019abord la probabilité manquante.' });
      return num(`${c.loi.intro}${tab}Calculer la probabilité manquante.`, p[k], `1 − (${p.filter((_, i) => i !== k).map((v) => nf(v)).join(' + ')}) = ${nf(p[k])}`, { hint: 'La somme des probabilités d\u2019une loi est égale à 1.' });
    }
  },
  {
    id: 'g1-symboles',
    niveau: '1re',
    serie: 'sq1b',
    acquis: 0,
    titre: 'Traduire avec les symboles ∩ et ∪',
    gen: (lv, c) => {
      const A = c.croise.A,
        B = c.croise.B,
        [l1, l2] = c.croise.lignes,
        [c1, c2] = c.croise.colonnes.map((x) => x.charAt(0).toLowerCase() + x.slice(1));
      const L: [string, string][] = [
        ['A ∩ B', `${l1} et ${c1}`],
        ['A ∪ B', `${l1} ou ${c1}`],
        ['¬A ∩ B', `${l2} et ${c1}`],
        ['A ∩ ¬B', `${l1} et ${c2}`]
      ];
      const k = lv === 1 ? R(0, 1) : R(0, 3);
      return qcm(`On choisit ${c.croise.individu} au hasard. On note A : « ${A} » et B : « ${B} ». Choisir la phrase qui traduit l'événement ${L[k][0]}.`, L[k][1], L.filter((_, i) => i !== k).map((x) => x[1]), '« ∩ » se lit « et », « ∪ » se lit « ou », « ¬A » est le contraire de A.');
    }
  },
  {
    id: 'g1-reunion',
    niveau: '1re',
    serie: 'sq1b',
    acquis: 2,
    titre: 'Utiliser la formule de la réunion',
    gen: (lv, c) => {
      const z = croiseDe(c),
        pA = v4(z.a / z.t),
        pB = v4(z.b / z.t),
        pI = v4(z.i / z.t),
        pU = v4(pA + pB - pI);
      if (lv === 1) return num(`On sait que P(A) = ${nf(pA)}, P(B) = ${nf(pB)} et P(A ∩ B) = ${nf(pI)}. Calculer P(A ∪ B).`, pU, `${nf(pA)} + ${nf(pB)} − ${nf(pI)} = ${nf(pU)}`, { hint: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)' });
      if (lv === 2) return num(`${c.croise.intro(z.t)} On choisit ${c.croise.individu} au hasard. On note A : « ${c.croise.A} » et B : « ${c.croise.B} ».${tableauCroise(c, z)}Calculer P(A ∪ B).`, pU, br3(z, pA, pB, pI, pU), { hint: 'Lire P(A), P(B) et P(A ∩ B) dans le tableau.' });
      return num(`On sait que P(A ∪ B) = ${nf(pU)}, P(A) = ${nf(pA)} et P(B) = ${nf(pB)}. Calculer P(A ∩ B).`, pI, `P(A ∩ B) = ${nf(pA)} + ${nf(pB)} − ${nf(pU)} = ${nf(pI)}`, { hint: 'Utiliser la formule de la réunion à l\u2019envers.' });
    }
  },
  {
    id: 'g1-conditionnelle',
    niveau: '1re',
    serie: 'sq1c',
    acquis: 1,
    titre: 'Calculer une probabilité conditionnelle avec un tableau',
    gen: (lv, c) => {
      const z = croiseDe(c),
        intro = `${c.croise.intro(z.t)} On choisit ${c.croise.individu} au hasard. On note A : « ${c.croise.A} » et B : « ${c.croise.B} ».${tableauCroise(c, z)}`;
      if (lv === 1) return num(`${intro}Calculer P[A](B), arrondie au centième.`, rnd(z.i / z.a, 2), `{${z.i}|${z.a}} ${egal(z.i / z.a)} ${nf(rnd(z.i / z.a, 2))}`, { round: 2, hint: 'On reste dans la ligne A.' });
      if (lv === 2) return num(`${intro}Calculer P[B](A), arrondie au centième.`, rnd(z.i / z.b, 2), `{${z.i}|${z.b}} ${egal(z.i / z.b)} ${nf(rnd(z.i / z.b, 2))}`, { round: 2, hint: 'On reste dans la colonne B.' });
      const q = (z.b - z.i) / (z.t - z.a);
      return num(`${intro}Calculer P[¬A](B), arrondie au centième.`, rnd(q, 2), `{${z.b - z.i}|${z.t - z.a}} ${egal(q)} ${nf(rnd(q, 2))}`, { round: 2, hint: 'On reste dans la ligne ¬A.' });
    }
  },
  /* ---------------- Terminale ---------------- */
  {
    id: 'gT-arbre',
    niveau: 'Tle',
    serie: 'sqTa',
    acquis: 0,
    titre: 'Compléter un arbre pondéré',
    gen: (lv, c) => {
      const z = arbreDe(c),
        vals = [z.pA, rnd(1 - z.pA, 2), z.qA, rnd(1 - z.qA, 2), z.qnA, rnd(1 - z.qnA, 2)],
        blancs = lv === 1 ? [1, 3, 5] : lv === 2 ? [0, 1, 3, 5] : [0, 1, 2, 3, 4, 5];
      return arbre(
        `${z.txt} Compléter l'arbre pondéré.`,
        {
          n1: ['A', '¬A'],
          n2: ['B', '¬B', 'B', '¬B'],
          p1: [blancs.includes(0) ? null : nf(vals[0]), blancs.includes(1) ? null : nf(vals[1])],
          p2: [2, 3, 4, 5].map((k) => (blancs.includes(k) ? null : nf(vals[k]))) as [string | null, string | null, string | null, string | null]
        },
        blancs.map((k) => ({ a: vals[k] })),
        `Les branches issues d\u2019un même nœud ont une somme égale à 1 : ${nf(vals[0])} et ${nf(vals[1])}, ${nf(vals[2])} et ${nf(vals[3])}, ${nf(vals[4])} et ${nf(vals[5])}.`,
        { hint: 'Les pourcentages de l\u2019énoncé s\u2019écrivent sous forme décimale sur les branches.' }
      );
    }
  },
  {
    id: 'gT-chemin',
    niveau: 'Tle',
    serie: 'sqTa',
    acquis: 1,
    titre: 'Calculer la probabilité d\u2019un chemin',
    gen: (lv, c) => {
      const z = arbreDe(c);
      if (lv === 1) return num(`${z.txt} Calculer P(A ∩ B).`, v4(z.pA * z.qA), `${nf(z.pA)} × ${nf(z.qA)} = ${nf(z.pA * z.qA)}`, { hint: 'Multiplier les probabilités du chemin A puis B.' });
      if (lv === 2) return num(`${z.txt} Calculer P(¬A ∩ B).`, v4((1 - z.pA) * z.qnA), `${nf(1 - z.pA)} × ${nf(z.qnA)} = ${nf((1 - z.pA) * z.qnA)}`, { hint: 'Suivre le chemin ¬A puis B.' });
      return num(`${z.txt} Calculer P(¬A ∩ ¬B).`, v4((1 - z.pA) * (1 - z.qnA)), `${nf(1 - z.pA)} × ${nf(1 - z.qnA)} = ${nf((1 - z.pA) * (1 - z.qnA))}`, { hint: 'Calculer d\u2019abord les probabilités des branches contraires.' });
    }
  },
  {
    id: 'gT-totale',
    niveau: 'Tle',
    serie: 'sqTb',
    acquis: 1,
    titre: 'Calculer une probabilité totale',
    gen: (lv, c) => {
      const z = arbreDe(c),
        pB = v4(z.pA * z.qA + (1 - z.pA) * z.qnA);
      if (lv === 3) return num(`${z.txt} Calculer P(¬B).`, v4(1 - pB), `P(B) = ${nf(pB)}, donc P(¬B) = 1 − ${nf(pB)} = ${nf(1 - pB)}`, { hint: 'Calculer d\u2019abord P(B) avec les deux chemins qui y mènent.' });
      if (lv === 2) return num(`${z.txt} Calculer P(B).`, pB, `${nf(z.pA)} × ${nf(z.qA)} + ${nf(1 - z.pA)} × ${nf(z.qnA)} = ${nf(pB)}`, { hint: 'Deux chemins mènent à B.' });
      return multi(`${z.txt} Compléter le calcul de P(B).`, (f) => `<div class="lg">P(B) = P(A ∩ B) + P(¬A ∩ B)</div><div class="lg">P(B) = ${f(v4(z.pA * z.qA))} + ${f(v4((1 - z.pA) * z.qnA))} = ${f(pB)}</div>`, `${nf(z.pA * z.qA)} + ${nf((1 - z.pA) * z.qnA)} = ${nf(pB)}`, { hint: 'Calculer chaque chemin en multipliant.' });
    }
  },
  {
    id: 'gT-remonter',
    niveau: 'Tle',
    serie: 'sqTb',
    acquis: 2,
    titre: 'Remonter l\u2019arbre : P[B](A)',
    gen: (lv, c) => {
      const z = arbreDe(c),
        pI = v4(z.pA * z.qA),
        pB = v4(pI + (1 - z.pA) * z.qnA),
        r = pI / pB;
      return num(`${z.txt} ${lv === 1 ? `On donne P(B) = ${nf(pB)}. ` : ''}Calculer P[B](A), arrondie au centième.`, rnd(r, 2), `P[B](A) = {${nf(pI)}|${nf(pB)}} ${egal(r)} ${nf(rnd(r, 2))}`, { round: 2, hint: 'P[B](A) = {P(A ∩ B)|P(B)}' });
    }
  },
  {
    id: 'gT-indep',
    niveau: 'Tle',
    serie: 'sqTc',
    acquis: 0,
    titre: 'Reconnaître des événements indépendants',
    gen: (lv, c) => {
      const ind = R(0, 1) === 1,
        z = arbreDe(c, ind),
        pB = v4(z.pA * z.qA + (1 - z.pA) * z.qnA),
        I1 = 'A et B sont indépendants',
        I0 = 'A et B ne sont pas indépendants';
      if (lv === 1) return qcm(`On sait que P(B) = ${nf(pB)} et P[A](B) = ${nf(z.qA)}. Que peut-on conclure ?`, ind ? I1 : I0, [ind ? I0 : I1, 'A et B sont incompatibles'], ind ? 'P[A](B) = P(B).' : 'P[A](B) ≠ P(B).');
      return qcm(`${z.txt} Que peut-on conclure ?`, ind ? I1 : I0, [ind ? I0 : I1, 'A et B sont incompatibles', 'On ne peut pas conclure sans connaître P(¬B)'], ind ? `P[A](B) = P[¬A](B) = ${nf(z.qA)} : savoir que A est réalisé ne change pas la probabilité de B.` : `P[A](B) = ${nf(z.qA)} et P[¬A](B) = ${nf(z.qnA)} sont différentes.`);
    }
  },
  {
    id: 'gT-aumoins',
    niveau: 'Tle',
    serie: 'sqTc',
    acquis: 2,
    titre: 'Utiliser « au moins un »',
    gen: (lv, c) => {
      const [intro, E, F] = c.arbre.indep,
        p = R(5, 30) / 100,
        q = R(5, 30) / 100;
      if (lv === 1) return num(`${intro} On note E : « ${E} » et F : « ${F} », avec P(E) = ${nf(p)} et P(F) = ${nf(q)}. Calculer P(E ∩ F).`, v4(p * q), `${nf(p)} × ${nf(q)} = ${nf(p * q)}`, { hint: 'Événements indépendants : multiplier.' });
      return num(`${intro} On note E : « ${E} » et F : « ${F} », avec P(E) = ${nf(p)} et P(F) = ${nf(q)}. Calculer la probabilité qu'au moins un des deux événements se produise.`, v4(1 - (1 - p) * (1 - q)), `1 − ${nf(1 - p)} × ${nf(1 - q)} = ${nf(1 - (1 - p) * (1 - q))}`, { hint: '« Au moins un » est le contraire de « aucun ».' });
    }
  }
];

function br3(z: { a: number; b: number; i: number; t: number }, pA: number, pB: number, pI: number, pU: number): string {
  return `P(A) = {${z.a}|${z.t}} = ${nf(pA)} ; P(B) = {${z.b}|${z.t}} = ${nf(pB)} ; P(A ∩ B) = {${z.i}|${z.t}} = ${nf(pI)}<br>P(A ∪ B) = ${nf(pA)} + ${nf(pB)} − ${nf(pI)} = ${nf(pU)}`;
}

export const generateur = (id: string): Generateur | undefined => GENERATEURS.find((g) => g.id === id);
export const contexteDe = (f: FiliereId | string | undefined): CtxFiliere => CONTEXTES[(f as FiliereId) in CONTEXTES ? (f as FiliereId) : 'commun'];
