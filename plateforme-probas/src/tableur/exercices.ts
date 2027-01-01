/**
 * Exercices tableur : des données sont chargées dans le tableur intégré, l'élève écrit les formules
 * (NB.SI, NB.SI.ENS, MAX, MIN…) et reporte les résultats. Contextualisés selon la filière.
 * Ce fichier ne dépend pas du moteur HyperFormula : les réponses sont calculées directement.
 */
import { de } from '../content/filieres/outils';
import { multi, num, type Question } from '../engine/questions';
import { R, alea, pick } from '../engine/random';
import { nf, rnd } from '../engine/format';
import { contexteDe } from '../exerciseur/generateurs';
import type { NiveauScolaire } from '../exerciseur/generateurs';
import type { FiliereId } from '../data/filieres';
import { METIERS } from '../content/filieres/metiers';

export interface ExoTableur {
  id: string;
  niveau: NiveauScolaire;
  titre: string;
  /** compétence rattachée (série:acquis) pour la maîtrise */
  competence: string;
  gen: (lv: number, filiere: FiliereId | string) => Question;
}

type Feuille = (string | number)[][];
const metier = (f: string) => METIERS[f as FiliereId] || METIERS.commun;
const c2 = { w: 6, tol: 0.005 };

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
  },
  {
    id: 't2-facture',
    niveau: '2de',
    titre: 'Compléter une facture : hors taxes, TVA, toutes taxes comprises',
    competence: '2de-k5-p1:0',
    gen: (lv, filiere) => {
      const c = metier(filiere), t = pick([5.5, 10, 20]), n = lv + 2;
      const L = Array.from({ length: n }, (_, k) => [k % 2 ? c.b.des : c.a.des, R(2, 12), k % 2 ? R(...c.b.prix) : R(...c.a.prix)] as [string, number, number]);
      const ht = L.reduce((s, l) => s + l[1] * l[2], 0), feuille: Feuille = [['Article', 'Quantité', 'Prix unitaire HT (€)', 'Montant HT (€)'], ...L.map((l, k) => [`${l[0]}, modèle ${k + 1}`, l[1], l[2]])];
      return multi(
        `Le tableur contient une facture de ${n} lignes. Le taux de TVA est de ${nf(t)} %. Calculer le montant hors taxes de chaque ligne dans la colonne D, puis compléter. Arrondir au centième.`,
        (f) => [`Total hors taxes : ${f(ht, c2)} €`, `Montant de la TVA : ${f(rnd((ht * t) / 100, 2), c2)} €`, `Total toutes taxes comprises : ${f(rnd(ht * (1 + t / 100), 2), c2)} €`].join('<br>'),
        `En D2 : =B2*C2, recopié vers le bas.<br>Total hors taxes : =SOMME(D2:D${n + 1}) donne ${nf(ht)}.<br>TVA : ${nf(ht)} × {${nf(t)}|100} ${ht * t % 1 === 0 ? '=' : '≈'} ${nf(rnd((ht * t) / 100, 2))}.`.replace(/ ≈ /, rnd((ht * t) / 100, 6) === rnd((ht * t) / 100, 2) ? ' = ' : ' ≈ '),
        { feuille, hint: 'Écrire la formule dans la première ligne, puis la recopier vers le bas.' }
      );
    }
  },
  {
    id: 't2-serie',
    niveau: '2de',
    titre: 'Calculer les indicateurs d\u2019une série statistique',
    competence: '2de-k3-p3:1',
    gen: (lv, filiere) => {
      const s = metier(filiere).serie, n = 20 * lv + 20, L = Array.from({ length: n }, () => s.debut + R(1, 2 * s.w) + R(0, 2 * s.w)), T = L.slice().sort((a, b) => a - b), m = L.reduce((a, b) => a + b, 0) / n;
      const e = Math.sqrt(L.reduce((a, b) => a + (b - m) ** 2, 0) / n), med = (T[n / 2 - 1] + T[n / 2]) / 2, pl = `B2:B${n + 1}`;
      return multi(
        `Le tableur donne ${s.de} (en ${s.u}) pour ${n} ${s.ind}. Calculer les indicateurs de la série. Arrondir au centième.`,
        (f) => [`Moyenne : ${f(rnd(m, 2), c2)}`, `Médiane : ${f(med, c2)}`, `Étendue : ${f(T[n - 1] - T[0], c2)}`, `Écart type : ${f(rnd(e, 2), c2)}`].join('<br>'),
        `=MOYENNE(${pl}) donne environ ${nf(rnd(m, 2))}.<br>=MEDIANE(${pl}) donne ${nf(med)}.<br>=MAX(${pl})-MIN(${pl}) donne ${T[n - 1] - T[0]}.<br>=ECARTYPE.PEARSON(${pl}) donne environ ${nf(rnd(e, 2))}.`,
        { feuille: [['Numéro', `Valeur (${s.u})`], ...L.map((x, i) => [i + 1, x])], hint: 'Fonctions utiles : MOYENNE, MEDIANE, MAX, MIN, ECARTYPE.PEARSON.' }
      );
    }
  },
  {
    id: 't2-effectifs',
    niveau: '2de',
    titre: 'Construire un tableau d\u2019effectifs et de fréquences',
    competence: '2de-k3-p1:0',
    gen: (lv, filiere) => {
      const p = metier(filiere).petits, n = [40, 50, 80][lv - 1] || 50, L = Array.from({ length: n }, () => p.min + Math.min(R(0, 4), R(0, 4) + R(0, 1))), v = [0, 1, 2, 3, 4].map((k) => p.min + k), e = v.map((x) => compte(L, (z) => z === x));
      const a = R(0, 2), b = R(3, 4);
      return multi(
        `${p.phrase} Les ${n} relevés sont dans la colonne B du tableur. Compléter le tableau d\u2019effectifs des colonnes D à F, puis répondre.`,
        (f) => [`Effectif de la valeur ${v[a]} : ${f(e[a], { w: 4 })}`, `Effectif de la valeur ${v[b]} : ${f(e[b], { w: 4 })}`, `Fréquence de la valeur ${v[a]}, en pourcentage : ${f(rnd((e[a] / n) * 100, 2), c2)} %`].join('<br>'),
        `En E2 : =NB.SI($B$2:$B$${n + 1};D2), recopié vers le bas.<br>En F2 : =E2/${n}.<br>Effectifs : ${e.join(' ; ')}.`,
        { feuille: [['Relevé', p.nom, '', 'Valeur', 'Effectif', 'Fréquence'], ...L.map((x, i) => (i < 5 ? [i + 1, x, '', v[i]] : [i + 1, x]))], hint: 'Les signes $ gardent la même plage pendant la recopie.' }
      );
    }
  },
  {
    id: 't1-suite',
    niveau: '1re',
    titre: 'Calculer les termes et la somme d\u2019une suite arithmétique',
    competence: 'ss2:0',
    gen: (lv, filiere) => {
      const r = metier(filiere).rythme, u = R(...r.u1), d = R(...r.r), n = [12, 20, 30][lv - 1] || 20, t = u + (n - 1) * d, S = (n * (u + t)) / 2, s = u + (n + 5) * d - 1;
      return multi(
        `${r.phrase(u, d)} Calculer dans le tableur ${r.nom} pour les ${n} premiers rangs, puis compléter.`,
        (f) => [`Terme de rang ${n} : ${f(t, { w: 6 })}`, `Somme des ${n} premiers termes : ${f(S, { w: 7 })}`, `Premier rang pour lequel la valeur dépasse ${nf(s)} : ${f(n + 6, { w: 4 })}`].join('<br>'),
        `En B3 : =B2+$D$2, recopié vers le bas.<br>u~${n} = ${nf(t)}.<br>=SOMME(B2:B${n + 1}) donne ${nf(S)}.<br>On prolonge la recopie : u~${n + 6} = ${nf(u + (n + 5) * d)}.`,
        { feuille: [['Rang n', 'Terme', '', 'Raison'], [1, u, '', d], [2]], hint: 'La raison est dans la cellule D2 : utiliser $D$2 dans la formule.' }
      );
    }
  },
  {
    id: 't1-resultat',
    niveau: '1re',
    titre: 'Étudier un coût, une recette et un résultat',
    competence: '1re-k2-p2:1',
    gen: (lv, filiere) => {
      const c = metier(filiere), v = R(...c.b.prix), p = v + R(4, 8), k = R(3, 9), F = (p - v) * k * 10 - R(1, 5), q = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((x) => x * 10), x = 10 * R(5, 6 + 2 * lv);
      return multi(
        `${c.vendeur} vend des lots ${de(c.b.des)}. Les coûts fixes sont de ${F} €. Chaque lot coûte ${v} € et il est vendu ${p} €. Compléter le tableau dans le tableur, puis répondre.`,
        (f) => [`Coût total pour ${x} lots : ${f(v * x + F, { w: 6 })} €`, `Recette pour ${x} lots : ${f(p * x, { w: 6 })} €`, `Plus petite quantité du tableau pour laquelle le résultat est positif : ${f(k * 10, { w: 4 })}`].join('<br>'),
        `En B2 : =${v}*A2+${F}.<br>En C2 : =${p}*A2.<br>En D2 : =C2-B2, puis recopier vers le bas.<br>Le résultat devient positif à partir de ${k * 10} lots.`,
        { feuille: [['Quantité', 'Coût total (€)', 'Recette (€)', 'Résultat (€)'], ...q.map((z) => [z])], hint: 'Résultat = recette − coût total.' }
      );
    }
  },
  ...(['1re', 'Tle'] as const).map(
    (niveau): ExoTableur => ({
      id: niveau === '1re' ? 't1-ajustement' : 'tT-ajustement',
      niveau,
      titre: 'Déterminer une droite d\u2019ajustement et prévoir',
      competence: niveau === '1re' ? '1re-k6-p3:0' : 'tle-k4-p2:0',
      gen: (lv, filiere) => {
        const z = metier(filiere).nuage, X = [...z.X, ...z.X.slice(0, lv).map((x) => x + 0.5)].sort((a, b) => a - b), Y = X.map((x) => rnd(z.m * x + z.p + R(-10, 10) * (z.d / 10), 1)), n = X.length;
        const mx = X.reduce((a, b) => a + b, 0) / n, my = Y.reduce((a, b) => a + b, 0) / n, sxy = X.reduce((s, x, k) => s + (x - mx) * (Y[k] - my), 0), sxx = X.reduce((s, x) => s + (x - mx) ** 2, 0), syy = Y.reduce((s, y) => s + (y - my) ** 2, 0);
        const a = sxy / sxx, b = my - a * mx, r2 = (sxy * sxy) / (sxx * syy), x = Math.max(...X) + R(1, 4), px = `A2:A${n + 1}`, py = `B2:B${n + 1}`;
        return multi(
          `Le tableur contient deux séries : ${z.x.toLowerCase()} (_x) et ${z.y.toLowerCase()} (_y). Créer le nuage de points, puis déterminer la droite d\u2019ajustement. Arrondir au centième.`,
          (f) => [`Coefficient directeur : ${f(rnd(a, 2), c2)}`, `Ordonnée à l\u2019origine : ${f(rnd(b, 2), c2)}`, `Coefficient de détermination R² : ${f(rnd(r2, 2), c2)}`, `Valeur prévue pour _x = ${nf(x)} : ${f(rnd(a * x + b, 2), c2)}`].join('<br>'),
          `=PENTE(${py};${px}) donne environ ${nf(rnd(a, 2))}.<br>=ORDONNEE.ORIGINE(${py};${px}) donne environ ${nf(rnd(b, 2))}.<br>=COEFFICIENT.CORRELATION(${px};${py})^2 donne environ ${nf(rnd(r2, 2))}.<br>=PREVISION.LINEAIRE(${String(x).replace('.', ',')};${py};${px}) donne environ ${nf(rnd(a * x + b, 2))}.`,
          { feuille: [[z.x, z.y], ...X.map((v, k) => [v, Y[k]])], hint: 'PENTE et ORDONNEE.ORIGINE demandent d\u2019abord les valeurs de _y, puis celles de _x.' }
        );
      }
    })
  ),
  {
    id: 'tT-geometrique',
    niveau: 'Tle',
    titre: 'Calculer les termes d\u2019une suite géométrique, leur somme et un seuil',
    competence: 'tle-k0-p2:1',
    gen: (lv, filiere) => {
      const g = metier(filiere).croissance, v = pick(g.v), t = pick(g.t), q = rnd(1 + t / 100, 4), n = [6, 8, 10][lv - 1] || 8, u = (k: number) => v * q ** (k - 1), S = Array.from({ length: n }, (_, k) => u(k + 1)).reduce((a, b) => a + b, 0), s = 2 * v;
      let k = 1;
      while (u(k) <= s) k++;
      return multi(
        `${g.phrase(nf(v), `${t}\u00a0%`)} Le coefficient multiplicateur est dans la cellule C1. Calculer les termes de la suite dans la colonne B, puis compléter. Arrondir à l\u2019unité.`,
        (f) => [`Terme de rang ${n} : ${f(rnd(u(n)), { w: 7, tol: 0.5 })}`, `Somme des ${n} premiers termes : ${f(rnd(S), { w: 8, tol: 0.5 })}`, `Premier rang pour lequel la valeur dépasse ${nf(s)} : ${f(k, { w: 4 })}`].join('<br>'),
        `En B3 : =B2*$C$1, recopié vers le bas.<br>Terme de rang ${n} : environ ${nf(rnd(u(n)))}.<br>=SOMME(B2:B${n + 1}) donne environ ${nf(rnd(S))}.<br>Au rang ${k}, la valeur est d\u2019environ ${nf(rnd(u(k)))}.`,
        { feuille: [['Rang n', 'Terme', q], [1, v], [2]], hint: 'Les signes $ de $C$1 gardent la même cellule pendant la recopie.' }
      );
    }
  },
  {
    id: 'tT-composes',
    niveau: 'Tle',
    titre: 'Suivre un placement à intérêts composés',
    competence: 'tle-k5-p1:0',
    gen: (lv, filiere) => {
      const c = metier(filiere), C0 = R(3, 15) * 1000, t = pick([2, 2.5, 3, 4]), n = [5, 8, 12][lv - 1] || 8, q = 1 + t / 100, V = C0 * q ** n, s = Math.ceil((C0 * 1.25) / 100) * 100;
      let k = 0;
      while (C0 * q ** k < s) k++;
      return multi(
        `Pour ${c.projet}, on place ${nf(C0)} € à intérêts composés au taux annuel de ${nf(t)} %. Le taux est dans la cellule C1. Calculer la valeur acquise année par année, puis compléter.`,
        (f) => [`Valeur acquise après ${n} ans, arrondie au centième : ${f(rnd(V, 2), { w: 8, tol: 0.005 })} €`, `Total des intérêts après ${n} ans, arrondi au centième : ${f(rnd(V - C0, 2), { w: 7, tol: 0.005 })} €`, `Nombre d\u2019années entières pour atteindre au moins ${nf(s)} € : ${f(k, { w: 3 })}`].join('<br>'),
        `En B3 : =B2*(1+$C$1), recopié vers le bas.<br>Après ${n} ans : environ ${nf(rnd(V, 2))} €.<br>Après ${k} ans : environ ${nf(rnd(C0 * q ** k, 2))} €.`,
        { feuille: [['Année', 'Valeur acquise (€)', rnd(t / 100, 4)], [0, C0], [1]], hint: 'Chaque année, multiplier la valeur par 1 + taux.' }
      );
    }
  },
  {
    id: 'tT-amortissement',
    niveau: 'Tle',
    titre: 'Construire un tableau d\u2019amortissement d\u2019emprunt',
    competence: 'tle-k5-p3:0',
    gen: (lv, filiere) => {
      const c = metier(filiere), A = R(3, 12) * 1000, i = pick([0.25, 0.3, 0.4, 0.5]) / 100, n = [12, 24, 36][lv - 1] || 24, M = rnd((A * i) / (1 - (1 + i) ** -n), 2), m = [3, 6, 12][lv - 1] || 6;
      let D = A, I = 0;
      for (let k = 1; k < m; k++) D = D - (M - D * i);
      I = D * i;
      return multi(
        `Pour ${c.projet}, on emprunte ${nf(A)} €, remboursés en ${n} mensualités de ${nf(M, 2)} €, au taux mensuel de ${nf(i * 100)} %. Construire le tableau d\u2019amortissement dans le tableur, sans arrondir, puis compléter. Arrondir les réponses au centième.`,
        (f) => [`Capital restant dû au début du mois ${m} : ${f(rnd(D, 2), { w: 8, tol: 0.011 })} €`, `Intérêts du mois ${m} : ${f(rnd(I, 2), { w: 6, tol: 0.011 })} €`, `Capital remboursé le mois ${m} : ${f(rnd(M - I, 2), { w: 7, tol: 0.011 })} €`].join('<br>'),
        `En C2 : =B2*$G$1 (intérêts).<br>En D2 : =$G$2-C2 (capital remboursé).<br>En B3 : =B2-D2 (capital restant dû).<br>On recopie les trois formules vers le bas jusqu\u2019au mois ${m}.`,
        { feuille: [['Mois', 'Capital dû (€)', 'Intérêts (€)', 'Capital remboursé (€)', '', 'Taux mensuel', i], [1, A, '', '', '', 'Mensualité (€)', M], [2], [3], [4], [5], [6], [7], [8], [9], [10], [11], [12]], hint: 'Mensualité = intérêts + capital remboursé. Le capital dû diminue du capital remboursé.' }
      );
    }
  }
];

export const exoTableur = (id: string) => EXOS_TABLEUR.find((e) => e.id === id);
