/**
 * Exercices tableur : des données sont chargées dans le tableur intégré, l'élève écrit les formules
 * (NB.SI, NB.SI.ENS, MAX, MIN…) et reporte les résultats. Contextualisés selon la filière.
 * Ce fichier ne dépend pas du moteur HyperFormula : les réponses sont calculées directement.
 */
import { multi, num, type Question } from '../engine/questions';
import { R, alea, pick } from '../engine/random';
import { nf, rnd } from '../engine/format';
import { contexteDe } from '../exerciseur/generateurs';
import type { NiveauScolaire } from '../exerciseur/generateurs';
import type { FiliereId } from '../data/filieres';

export interface ExoTableur {
  id: string;
  niveau: NiveauScolaire;
  titre: string;
  /** compétence rattachée (série:acquis) pour la maîtrise */
  competence: string;
  gen: (lv: number, filiere: FiliereId | string) => Question;
}

const compte = <T,>(L: T[], f: (x: T) => boolean) => L.filter(f).length;

export const EXOS_TABLEUR: ExoTableur[] = [
  {
    id: 't2-simulation',
    niveau: '2de',
    titre: 'Simuler des lancers de dé et calculer une fréquence',
    competence: 'sq2b:0',
    gen: (lv) => {
      const n = lv === 1 ? 50 : lv === 2 ? 100 : 200;
      const face = R(1, 6);
      const L = Array.from({ length: n }, () => 1 + Math.floor(alea() * 6));
      const k = compte(L, (x) => x === face);
      const feuille: (string | number)[][] = [['Lancer', 'Résultat'], ...L.map((x, i) => [i + 1, x])];
      return multi(
        `Les résultats de ${n} lancers d'un dé à 6 faces sont dans les colonnes A et B du tableur. Utiliser le tableur pour compléter.`,
        (f) =>
          [
            `Nombre de lancers où le dé affiche ${face} : ${f(k, { w: 4 })}`,
            `Fréquence de la face ${face}, arrondie au centième : ${f(rnd(k / n, 2), { w: 5 })}`
          ].join('<br>'),
        `En D2 : =NB.SI(B2:B${n + 1};${face}) donne ${k}.<br>Fréquence : {${k}|${n}} ≈ ${nf(rnd(k / n, 2))}.`,
        { feuille, hint: 'La fonction NB.SI compte les cellules d\u2019une plage égales à une valeur.' }
      );
    }
  },
  {
    id: 't2-fluctuation',
    niveau: '2de',
    titre: 'Mesurer la fluctuation de plusieurs échantillons',
    competence: 'sq2b:1',
    gen: (lv, filiere) => {
      const c = contexteDe(filiere).essai;
      const p = R(Math.round(c.p[0] * 100), Math.round(c.p[1] * 100)) / 100;
      const n = lv === 1 ? 50 : 100;
      const ne = lv === 3 ? 12 : 8;
      const K = Array.from({ length: ne }, () => Array.from({ length: n }, () => (alea() < p ? 1 : 0)).reduce<number>((s, x) => s + x, 0));
      const fr = K.map((k) => k / n);
      const et = Math.max(...fr) - Math.min(...fr);
      const feuille: (string | number)[][] = [['Échantillon', c.compte], ...K.map((k, i) => [i + 1, k])];
      return multi(
        `${c.groupes} ${n} ${c.unite}. Le nombre de fois où ${c.evt} pour chacun des ${ne} échantillons est dans la colonne B du tableur.`,
        (f) =>
          [
            `Plus grande fréquence : ${f(Math.max(...fr), { w: 5 })}`,
            `Plus petite fréquence : ${f(Math.min(...fr), { w: 5 })}`,
            `Étendue des fréquences : ${f(rnd(et, 4), { w: 5 })}`
          ].join('<br>'),
        `En C2 : =B2/${n}, recopié vers le bas.<br>=MAX(C2:C${ne + 1}) = ${nf(Math.max(...fr))} et =MIN(C2:C${ne + 1}) = ${nf(Math.min(...fr))}.<br>Étendue : ${nf(Math.max(...fr))} − ${nf(Math.min(...fr))} = ${nf(rnd(et, 4))}.`,
        { feuille, hint: 'Calculer d\u2019abord la fréquence de chaque échantillon dans la colonne C.' }
      );
    }
  },
  {
    id: 't1-croise',
    niveau: '1re',
    titre: 'Construire un tableau croisé à partir d\u2019une liste',
    competence: 'sq1b:1',
    gen: (lv, filiere) => {
      const c = contexteDe(filiere).croise;
      const N_ = lv === 1 ? 40 : lv === 2 ? 60 : 80;
      const pA = R(30, 60) / 100,
        pB = R(30, 60) / 100;
      const L = Array.from({ length: N_ }, () => [alea() < pA ? c.lignes[0] : c.lignes[1], alea() < pB ? c.colonnes[0] : c.colonnes[1]]);
      const nAB = compte(L, (x) => x[0] === c.lignes[0] && x[1] === c.colonnes[0]);
      const nA = compte(L, (x) => x[0] === c.lignes[0]);
      const nB = compte(L, (x) => x[1] === c.colonnes[0]);
      const feuille: (string | number)[][] = [['Numéro', 'Caractère 1', 'Caractère 2'], ...L.map((x, i) => [i + 1, x[0], x[1]])];
      const P = rnd(nAB / N_, 4);
      return multi(
        `${c.intro(N_)} Les réponses sont dans les colonnes B et C du tableur. On choisit au hasard ${c.individu}. On note A : « ${c.A} » et B : « ${c.B} ».`,
        (f) =>
          [
            `Effectif de A : ${f(nA, { w: 4 })}`,
            `Effectif de B : ${f(nB, { w: 4 })}`,
            `Effectif de A ∩ B : ${f(nAB, { w: 4 })}`,
            `P(A ∩ B), arrondie au centième : ${f(rnd(nAB / N_, 2), { w: 5 })}`
          ].join('<br>'),
        `=NB.SI(B2:B${N_ + 1};"${c.lignes[0]}") = ${nA} ; =NB.SI(C2:C${N_ + 1};"${c.colonnes[0]}") = ${nB}.<br>=NB.SI.ENS(B2:B${N_ + 1};"${c.lignes[0]}";C2:C${N_ + 1};"${c.colonnes[0]}") = ${nAB}.<br>P(A ∩ B) = {${nAB}|${N_}} ${P === rnd(nAB / N_, 2) ? '=' : '≈'} ${nf(rnd(nAB / N_, 2))}.`,
        { feuille, hint: 'NB.SI.ENS compte les lignes qui vérifient deux conditions à la fois.' }
      );
    }
  },
  {
    id: 'tT-conditionnelle',
    niveau: 'Tle',
    titre: 'Estimer une probabilité conditionnelle à partir de données',
    competence: 'sqTb:2',
    gen: (lv, filiere) => {
      const c = contexteDe(filiere).arbre;
      const N_ = lv === 1 ? 50 : lv === 2 ? 80 : 120;
      const pA = R(c.pA[0], c.pA[1]) / 100,
        qA = R(c.qA[0], c.qA[1]) / 100,
        qnA = R(c.qnA[0], c.qnA[1]) / 100;
      let L: [string, string][] = [];
      for (let t = 0; t < 50; t++) {
        L = Array.from({ length: N_ }, () => {
          const a = alea() < pA;
          return [a ? 'A' : 'non A', alea() < (a ? qA : qnA) ? 'B' : 'non B'] as [string, string];
        });
        if (compte(L, (x) => x[1] === 'B') > 0 && compte(L, (x) => x[0] === 'A') > 0) break;
      }
      const nA = compte(L, (x) => x[0] === 'A');
      const nB = compte(L, (x) => x[1] === 'B');
      const nAB = compte(L, (x) => x[0] === 'A' && x[1] === 'B');
      const feuille: (string | number)[][] = [['Numéro', 'Étape 1', 'Étape 2'], ...L.map((x, i) => [i + 1, x[0], x[1]])];
      return multi(
        `${c.intro} Pour ${N_} personnes, la colonne B indique A si ${c.A}, et la colonne C indique B si ${c.B}.`,
        (f) =>
          [
            `Nombre de personnes pour lesquelles B est réalisé : ${f(nB, { w: 4 })}`,
            `Parmi elles, nombre de personnes pour lesquelles A est réalisé : ${f(nAB, { w: 4 })}`,
            `Fréquence de A parmi les personnes pour lesquelles B est réalisé, arrondie au centième : ${f(rnd(nAB / nB, 2), { w: 5 })}`
          ].join('<br>'),
        `=NB.SI(C2:C${N_ + 1};"B") = ${nB} ; =NB.SI.ENS(B2:B${N_ + 1};"A";C2:C${N_ + 1};"B") = ${nAB}.<br>Fréquence : {${nAB}|${nB}} ≈ ${nf(rnd(nAB / nB, 2))}, une estimation de P[B](A).<br>Pour information, A est réalisé ${nA} fois sur ${N_}.`,
        { feuille, hint: 'On ne garde que les lignes où B est réalisé : c\u2019est le « sachant que ».' }
      );
    }
  },
  {
    id: 'tT-repetition',
    niveau: 'Tle',
    titre: 'Simuler la répétition de deux épreuves indépendantes',
    competence: 'sqTc:1',
    gen: (lv) => {
      const n = lv === 1 ? 100 : 200;
      const L = Array.from({ length: n }, () => [alea() < 0.5 ? 'Pile' : 'Face', 1 + Math.floor(alea() * 6)] as [string, number]);
      const face = pick(['Pile', 'Face']);
      const v = R(1, 6);
      const k = compte(L, (x) => x[0] === face && x[1] === v);
      return num(
        `Les colonnes B et C du tableur donnent ${n} simulations : on lance une pièce, puis un dé à 6 faces. Calculer la fréquence des simulations où l'on obtient ${face} puis ${v}, arrondie au centième.`,
        rnd(k / n, 2),
        `=NB.SI.ENS(B2:B${n + 1};"${face}";C2:C${n + 1};${v}) = ${k}, puis {${k}|${n}} ≈ ${nf(rnd(k / n, 2))}.<br>La probabilité théorique est {1|2} × {1|6} = {1|12} ≈ 0,08.`,
        { feuille: [['Numéro', 'Pièce', 'Dé'], ...L.map((x, i) => [i + 1, x[0], x[1]])], round: 2, hint: 'Compter les lignes qui vérifient les deux conditions.' }
      );
    }
  }
];

export const exoTableur = (id: string) => EXOS_TABLEUR.find((e) => e.id === id);
