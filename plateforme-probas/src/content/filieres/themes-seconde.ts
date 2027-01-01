/** Situations de filière des chapitres de Seconde (certaines servent aussi en Première). */
import { R, pick, shuffle } from '../../engine/random';
import { nf, rnd } from '../../engine/format';
import { fg, fle, ln, repere, tt, K } from '../../engine/svg';
import { py } from '../notions/nouvelles';
import { C, DEC, enU, N, QC, X, affine, eur, maj, ou, pc, tableauQ, type Theme } from './outils';

const triangleThales = (): string =>
  fg(
    150,
    ln(170, 20, 50, 130, K[0], 2.5) + ln(170, 20, 290, 130, K[0], 2.5) + ln(50, 130, 290, 130, K[1], 3) + ln(105, 79.6, 235, 79.6, K[2], 3) +
      tt(170, 14, 'A') + tt(40, 144, 'B') + tt(302, 144, 'C') + tt(93, 78, 'M', K[2]) + tt(248, 78, 'N', K[2]),
    'Triangle ABC coupé par le segment [MN] parallèle à [BC]'
  );
export const rectangle = (h: string, b: string, hyp: string): string =>
  fg(150, ln(70, 20, 70, 130, K[1], 3) + ln(70, 130, 280, 130, K[3], 3) + ln(70, 20, 280, 130, K[2], 3) + `<path d="M70 116 h14 v14" fill="none" stroke="${K[0]}" stroke-width="2"/>` +
    tt(40, 80, h, K[1]) + tt(175, 148, b, K[3]) + tt(195, 66, hyp, K[2]), 'Triangle rectangle');

/* ---------- calculs ---------- */
export const panier: Theme = (c) => {
  const n = R(3, 9), m = R(4, 12), p = R(...c.a.prix), q = R(...c.b.prix), l = R(5, 15), g = Math.round(R(...c.a.g) / 10) * 10, r = R(2, Math.min(5, c.a.prix[0] - 1));
  return {
    i: `${c.lieu} commande ${n} ${c.a.des} à ${p} € pièce et ${m} ${c.b.des} à ${q} € pièce. La livraison coûte ${l} €.`,
    q: [
      N(`Calculer le prix des ${c.a.des}.`, n * p, `${n} × ${p} = ${n * p}`, 'Multiplier le nombre d’articles par le prix d’un article.', { unit: '€' }),
      X('Compléter le calcul du montant total de la commande.', (f) => [`${n} × ${p} + ${m} × ${q} + ${l} = ${f(n * p)} + ${f(m * q)} + ${l}`, `Total : ${f(n * p + m * q + l)} €`], `Les multiplications d’abord : ${n * p} et ${m * q}.<br>${n * p} + ${m * q} + ${l} = ${n * p + m * q + l}`, 'Effectuer les deux multiplications avant les additions.'),
      N(`La masse d’un article de la première ligne est de ${g} g. Calculer la masse des ${n} ${c.a.des}, en kilogrammes.`, rnd((n * g) / 1000, 3), `${n} × ${g} = ${nf(n * g)} g<br>${nf(n * g)} g = ${nf((n * g) / 1000)} kg`, 'Calculer la masse en grammes, puis convertir : 1 kg = 1 000 g.', { unit: 'kg' }),
      N(`Le fournisseur accorde une remise de ${r} € par article sur les ${c.a.des}. Calculer le nouveau prix des ${n} ${c.a.des}.`, n * (p - r), `${n} × (${p} − ${r}) = ${n} × ${p - r} = ${n * (p - r)}`, 'Calculer d’abord le nouveau prix d’un article, entre parenthèses.', { unit: '€' }),
      QC('Quelle écriture donne le montant total de la commande ?', `${n} × ${p} + ${m} × ${q} + ${l}`, [`(${n} + ${m}) × (${p} + ${q}) + ${l}`, `${n} × ${p} + ${m} × (${q} + ${l})`, `(${n} × ${p} + ${m}) × ${q} + ${l}`], 'Chaque quantité multiplie son propre prix. La livraison est payée une seule fois.', 'Repérer ce qui est payé une seule fois.')
    ]
  };
};

export const fractions: Theme = (c) => {
  const k = pick([2, 3, 5]), T = 24 * k;
  const [a, b] = pick([[3, 8], [5, 12], [1, 4], [5, 8]]), [d, e] = pick([[1, 3], [1, 6]]);
  const r = (T * a) / b, s = (T * d) / e;
  const num = (24 * a) / b + (24 * d) / e;
  return {
    i: `${c.lieu} possède un stock de ${T} ${c.a.des}. Une première commande demande {${a}|${b}} du stock. Une deuxième commande demande {${d}|${e}} du stock.`,
    q: [
      N(`Calculer le nombre de ${c.a.des} de la première commande.`, r, `{${a}|${b}} × ${T} = {${a * T}|${b}} = ${r}`, `Diviser ${T} par ${b}, puis multiplier par ${a}.`),
      N(`Calculer le nombre de ${c.a.des} de la deuxième commande.`, s, `{${d}|${e}} × ${T} = ${s}`, `Diviser ${T} par ${e}.`),
      X('Calculer la fraction du stock demandée par les deux commandes réunies.', (f) => [`{${a}|${b}} + {${d}|${e}} = {${f((24 * a) / b)}|24} + {${f((24 * d) / e)}|24} = {${f(num)}|24}`], `{${a}|${b}} = {${(24 * a) / b}|24} et {${d}|${e}} = {${(24 * d) / e}|24}, donc la somme est {${num}|24}.`, 'Mettre les deux fractions au dénominateur 24.'),
      N(`Calculer le nombre de ${c.a.des} qui restent après les deux commandes.`, T - r - s, `${T} − ${r} − ${s} = ${T - r - s}`, 'Calculer les deux quantités demandées, puis les retirer du stock.'),
      QC('Quelle fraction du stock reste-t-il après les deux commandes ?', `{${24 - num}|24}`, [`{${num}|24}`, `{${24 - num}|${b + e}}`, `{${a + d}|${b + e}}`], `Le stock entier est {24|24} : {24|24} − {${num}|24} = {${24 - num}|24}.`, 'Le stock entier correspond à une fraction égale à 1.')
    ]
  };
};

export const puissances: Theme = (c) => {
  const a = pick([2, 4, 5, 6, 8]), e = c.infime.e, n = pick([100, 1000, 10000]), z = Math.round(Math.log10(n)), A = pick([1.5, 2.5, 4.2, 6.4, 7.5]), E = c.enorme.e;
  return {
    i: `${c.infime.t} ${a} × 10^{${e}} ${c.infime.u}. ${c.enorme.t} ${nf(A)} × 10^{${E}} ${c.enorme.u}.`,
    q: [
      N(`Écrire ${a} × 10^{${e}} sous forme décimale.`, rnd(a * 10 ** e, 9), `${a} × 10^{${e}} = ${(a * 10 ** e).toFixed(-e).replace('.', ',')}`, `L’exposant −${-e} décale la virgule de ${-e} rangs vers la gauche.`, { unit: c.infime.u, tol: 1e-10 }),
      N(`Écrire ${nf(A)} × 10^{${E}} sous forme décimale.`, A * 10 ** E, `${nf(A)} × 10^{${E}} = ${nf(A * 10 ** E)}`, `L’exposant ${E} décale la virgule de ${E} rangs vers la droite.`, { unit: c.enorme.u }),
      X(`Calculer la longueur obtenue avec ${nf(n)} ${c.infime.n}.`, (f) => [`10^{${z}} × ${a} × 10^{${e}} = ${a} × 10`.concat(`<sup>${f(z + e, { w: 2 })}</sup> ${c.infime.u}`)], `On ajoute les exposants : ${z} + (${nf(e)}) = ${nf(z + e)}.`, `${nf(n)} = 10^{${z}}. Pour multiplier des puissances de 10, ajouter les exposants.`),
      QC(`Quelle est l’écriture scientifique de ${nf(A * 10 ** (E + 1))} ?`, `${nf(A)} × 10^{${E + 1}}`, [`${nf(A * 10)} × 10^{${E}}`, `${nf(A)} × 10^{${E}}`, `${nf(A / 10)} × 10^{${E + 2}}`], 'Le premier facteur est compris entre 1 et 10 (10 exclu).', 'Le premier facteur a un seul chiffre non nul avant la virgule.'),
      X('Écrire la moitié de la grande quantité en notation scientifique.', (f) => { const h = A / 2 >= 1 ? A / 2 : A * 5, x = A / 2 >= 1 ? E : E - 1; return [`{${nf(A)} × 10^{${E}}|2} = ${f(h)} × 10<sup>${f(x, { w: 2 })}</sup>`]; }, `${nf(A)} : 2 = ${nf(A / 2)}${A / 2 >= 1 ? '' : `, et ${nf(A / 2)} × 10^{${E}} = ${nf(A * 5)} × 10^{${E - 1}}`}`, 'Diviser le premier facteur par 2, puis vérifier qu’il est compris entre 1 et 10.')
    ]
  };
};

/* ---------- proportionnalité, pourcentages, prix ---------- */
export const proportion: Theme = (c) => {
  const k = pick(c.recette.k), a = pick([10, 20]), b = pick([30, 50]), d = pick([70, 80, 90]), y = (x: number) => rnd(k * x, 2), r = c.recette;
  return {
    i: `${r.verbe} ${a} ${r.X}, il faut ${nf(y(a))} ${r.Y}. Les deux quantités sont proportionnelles.`,
    q: [
      N(`Calculer la quantité nécessaire pour une seule unité, en ${r.u}.`, k, `{${nf(y(a))}|${a}} = ${nf(k)}`, `Diviser la quantité totale par ${a}.`, { unit: r.u }),
      N(`Calculer la quantité nécessaire pour ${b} ${r.X}.`, y(b), `{${nf(y(a))} × ${b}|${a}} = ${nf(y(b))}`, 'Utiliser un tableau de proportionnalité ou passer par une unité.', { unit: r.u }),
      N(`On dispose de ${nf(y(d))} ${r.Y}. Calculer le nombre de ${r.X} que l’on peut réaliser.`, d, `{${nf(y(d))} × ${a}|${nf(y(a))}} = ${d}`, 'La quantité connue est maintenant celle de la deuxième ligne du tableau.'),
      X('Compléter le tableau de proportionnalité.', (f) => [tableauQ([[maj(r.X), [a, b, f(d)]], [`Quantité (${r.u})`, [y(a), f(y(b)), y(d)]]])], `Le coefficient est ${nf(k)}.<br>${b} × ${nf(k)} = ${nf(y(b))} et {${nf(y(d))}|${nf(k)}} = ${d}.`, 'Chercher le nombre qui fait passer de la première ligne à la deuxième.'),
      QC(`Une personne calcule la quantité pour ${b} ${r.X} en ajoutant ${b - a} à ${nf(y(a))}. Quelle est son erreur ?`, 'Il faut multiplier par un même nombre, et non ajouter un même nombre', [`Il fallait ajouter ${b} à ${nf(y(a))}`, `Il fallait diviser ${nf(y(a))} par ${b - a}`, `Il fallait multiplier ${nf(y(a))} par ${b - a}`], `De ${a} à ${b}, on multiplie par ${nf(b / a)}. La quantité est donc aussi multipliée par ${nf(b / a)}.`, 'Une situation de proportionnalité se traduit par une multiplication.')
    ]
  };
};

export const coef: Theme = (c) => {
  const p = R(...c.a.prix) * 2, t = pick([4, 5, 10, 15]), s = pick([20, 25, 30, 40]), u = pick([12, 18, 35, 8]);
  return {
    i: `${c.lieu} suit le prix de deux articles. Le prix d’${c.a.un}, fixé à ${p} €, augmente de ${t} %. Le prix d’un lot de ${c.b.des}, fixé à ${2 * p} €, baisse de ${s} %.`,
    q: [
      N(`Calculer le coefficient multiplicateur associé à une hausse de ${t} %.`, rnd(1 + t / 100, 4), `1 + {${t}|100} = ${nf(1 + t / 100)}`, 'Ajouter le taux, écrit sous forme décimale, à 1.'),
      N(`Calculer le nouveau prix de l’article qui augmente.`, rnd(p * (1 + t / 100), 2), `${p} × ${nf(1 + t / 100)} = ${nf(p * (1 + t / 100))}`, 'Multiplier le prix de départ par le coefficient multiplicateur.', { unit: '€' }),
      X('Calculer le nouveau prix du lot qui baisse.', (f) => [`Coefficient multiplicateur : ${f(rnd(1 - s / 100, 2))}`, `Nouveau prix : ${f(rnd(2 * p * (1 - s / 100), 2))} €`], `1 − {${s}|100} = ${nf(1 - s / 100)}<br>${2 * p} × ${nf(1 - s / 100)} = ${nf(2 * p * (1 - s / 100))}`, 'Pour une baisse, soustraire le taux à 1.'),
      QC(`Un prix est multiplié par ${nf(1 - u / 100)}. Quelle est son évolution ?`, `une baisse de ${u} %`, [`une baisse de ${100 - u} %`, `une hausse de ${u} %`, `une hausse de ${100 - u} %`], `${nf(1 - u / 100)} − 1 = −${nf(u / 100)}, soit une baisse de ${u} %.`, 'Comparer le coefficient à 1, puis calculer l’écart.'),
      N(`Après une hausse de ${t} %, un autre article coûte ${nf(rnd(100 * (1 + t / 100), 2))} €. Calculer son prix avant la hausse.`, 100, `{${nf(100 * (1 + t / 100))}|${nf(1 + t / 100)}} = 100`, 'Diviser par le coefficient multiplicateur pour revenir au prix de départ.', { unit: '€' })
    ]
  };
};

export const taux: Theme = (c) => {
  const b = pick([200, 400, 500, 800].filter((z) => z >= c.suivi.v[0] / 2)), t = pick([5, 10, 15, 20, 25]), s = pick([10, 20, 30]), v1 = rnd(b * (1 + t / 100)), v2 = rnd(v1 * (1 - s / 100), 2);
  const v2e = Math.round(v2), tx2 = ((v2e - v1) / v1) * 100;
  return {
    i: `${c.suivi.de} est suivi chaque mois. Janvier : ${nf(b)} ${c.suivi.u}. Février : ${nf(v1)} ${c.suivi.u}. Mars : ${nf(v2e)} ${c.suivi.u}.`.replace(/^(La [^.]*) est suivi /, '$1 est suivie '),
    q: [
      N('Calculer l’augmentation entre janvier et février, en nombre.', v1 - b, `${nf(v1)} − ${nf(b)} = ${nf(v1 - b)}`, 'Calculer : valeur finale − valeur initiale.'),
      X('Calculer le taux d’évolution entre janvier et février.', (f) => [`{${nf(v1)} − ${nf(b)}|${f(b)}} = ${f(t / 100)}, soit ${f(t)} %`], `{${nf(v1 - b)}|${nf(b)}} = ${nf(t / 100)} = ${t} %`, 'Diviser l’écart par la valeur initiale.'),
      N('Calculer le taux d’évolution entre février et mars, en pourcentage, arrondi au dixième. Une baisse s’écrit avec le signe −.', rnd(tx2, 1), `{${nf(v2e)} − ${nf(v1)}|${nf(v1)}} × 100 ${ou(tx2, 1)}`, 'La valeur initiale est maintenant celle de février.', { unit: '%', round: 1 }),
      N(`Calculer le nombre de ${c.suivi.u} à prévoir en avril si la quantité de mars augmente de 10 %. Arrondir à l’unité.`, rnd(v2e * 1.1), `${nf(v2e)} × 1,1 ${ou(v2e * 1.1, 0)}`, 'Une hausse de 10 % correspond à une multiplication par 1,1.', { round: 0 }),
      QC(`Une personne calcule {${nf(v1)} − ${nf(b)}|${nf(v1)}} pour trouver le taux entre janvier et février. Comment corriger son calcul ?`, `Diviser par ${nf(b)}, la valeur de départ`, [`Diviser par ${nf(v1 - b)}, l’écart`, `Diviser par ${nf(v1 + b)}, le total`, 'Diviser par 100'], 'Un taux d’évolution se calcule toujours par rapport à la valeur de départ.', 'Chercher la valeur de référence.')
    ]
  };
};

export const tva: Theme = (c) => {
  const h = R(...c.a.prix) * 10, t = pick([5.5, 10, 20]), T = rnd((h * t) / 100, 2), n = R(3, 8), pb = R(...c.b.prix) * 10;
  return {
    i: `${c.lieu} achète ${n} ${c.a.des} pour un prix hors taxes de ${nf(h)} €. Le taux de TVA est de ${nf(t)} %.`,
    q: [
      N('Calculer le montant de la TVA.', T, `${nf(h)} × {${nf(t)}|100} = ${nf(T)}`, `La TVA est égale à ${nf(t)} % du prix hors taxes.`, { unit: '€' }),
      N('Calculer le prix toutes taxes comprises.', rnd(h + T, 2), `${nf(h)} + ${nf(T)} = ${nf(h + T)}`, 'Ajouter la TVA au prix hors taxes.', { unit: '€' }),
      N('Calculer le coefficient multiplicateur qui permet de passer du prix hors taxes au prix toutes taxes comprises.', rnd(1 + t / 100, 4), `1 + {${nf(t)}|100} = ${nf(1 + t / 100)}`, 'C’est le coefficient d’une augmentation au taux de TVA.'),
      N(`Un lot de ${c.b.des} coûte ${nf(rnd(pb * (1 + t / 100), 2))} € toutes taxes comprises, au même taux de TVA. Calculer son prix hors taxes.`, pb, `{${nf(rnd(pb * (1 + t / 100), 2))}|${nf(1 + t / 100)}} = ${pb}`, 'Diviser le prix TTC par le coefficient multiplicateur.', { unit: '€' }),
      QC(`Une personne retire ${nf(t)} % au prix TTC pour retrouver le prix hors taxes. Quelle est son erreur ?`, `Les ${nf(t)} % ont été calculés sur le prix hors taxes, et non sur le prix TTC`, [`Il faut retirer ${nf(2 * t)} %`, `Il faut ajouter ${nf(t)} % au prix TTC`, 'Il faut multiplier le prix TTC par 100'], `On divise le prix TTC par ${nf(1 + t / 100)}.`, 'Chercher sur quel prix la TVA est calculée.')
    ]
  };
};

export const marge: Theme = (c) => {
  const A = R(...c.a.prix), k = pick([1.25, 1.4, 1.5, 1.6, 2]), V = rnd(A * k, 2), M = rnd(V - A, 2), n = R(12, 40), f = pick([80, 120, 150]);
  return {
    i: `${c.vendeur} achète un lot de ${n} ${c.a.des} à ${A} € pièce, puis revend chaque article au prix de ${eur(V)}. Les frais de livraison du lot sont de ${f} €.`,
    q: [
      N('Calculer la marge réalisée sur un article.', M, `${nf(V)} − ${A} = ${nf(M)}`, 'Marge = prix de vente − prix d’achat.', { unit: '€' }),
      N('Calculer le coefficient qui permet de passer du prix d’achat au prix de vente.', k, `{${nf(V)}|${A}} = ${nf(k)}`, 'Diviser le prix de vente par le prix d’achat.'),
      N('Calculer le taux de marge, en pourcentage du prix d’achat.', rnd((k - 1) * 100, 2), `{${nf(M)}|${A}} × 100 = ${nf((k - 1) * 100)}`, 'Diviser la marge par le prix d’achat.', { unit: '%' }),
      X('Calculer le coût d’achat du lot, livraison comprise.', (g) => [`${n} × ${A} + ${g(f)} = ${g(n * A + f)} €`], `${n} × ${A} = ${nf(n * A)}<br>${nf(n * A)} + ${f} = ${nf(n * A + f)}`, 'Ajouter les frais de livraison au prix payé pour tout le lot.'),
      N('Le lot entier est vendu. Calculer le bénéfice, frais de livraison déduits.', rnd(n * M - f, 2), `${n} × ${nf(M)} − ${f} = ${nf(n * M - f)}`, 'Calculer la marge totale, puis retirer les frais de livraison.', { unit: '€' })
    ]
  };
};

export const intsimp: Theme = (c) => {
  const C0 = R(4, 30) * 500, t = pick([2, 3, 4, 5, 6]), m = pick([3, 4, 6, 8, 9]), A = (C0 * t) / 100, I = rnd((A * m) / 12, 2), M2 = pick([2, 5, 10].filter((z) => z !== m));
  return {
    i: `Pour ${c.projet}, un responsable ${c.du} place ${nf(C0)} € à intérêts simples, au taux annuel de ${t} %, pendant ${m} mois.`,
    q: [
      N('Calculer les intérêts pour une année entière.', A, `${nf(C0)} × {${t}|100} = ${nf(A)}`, 'Calculer le pourcentage du capital placé.', { unit: '€' }),
      N(`Calculer les intérêts obtenus au bout de ${m} mois.`, I, `${nf(A)} × {${m}|12} ${ou((A * m) / 12)}`, `${m} mois représentent {${m}|12} de l’année.`, { unit: '€', round: 2 }),
      X('Calculer la valeur acquise, c’est-à-dire le capital augmenté des intérêts.', (f) => [`Intérêts : ${f(I)} €`, `Valeur acquise : ${f(rnd(C0 + I, 2))} €`], `${nf(C0)} + ${nf(I)} = ${nf(C0 + I)}`, 'Calculer d’abord les intérêts pour la durée du placement.'),
      N(`Le même capital rapporte ${nf(rnd((A * M2) / 12, 2))} € d’intérêts, au même taux. Calculer la durée de ce placement, en mois. Arrondir à l’unité.`, M2, `{${nf(rnd((A * M2) / 12, 2))} × 12|${nf(A)}} ${ou((rnd((A * M2) / 12, 2) * 12) / A, 0)}`, `Un mois rapporte {${nf(A)}|12} €.`, { unit: 'mois', round: 0 }),
      N(`Un autre capital, placé un an à ${t} %, rapporte ${nf(t * 90)} €. Calculer ce capital.`, 9000, `{${nf(t * 90)} × 100|${t}} = ${nf(9000)}`, 'Le taux et les intérêts sont connus : chercher le capital.', { unit: '€' })
    ]
  };
};

/* ---------- équations ---------- */
export const equation: Theme = (c) => {
  const s = c.service, f = R(...s.f), v = R(...s.v), n = R(3, 12), d = R(2, 9), v2 = v + R(1, 2), f2 = f - d * (v2 - v) > 0 ? f - d * (v2 - v) : 0, F = f2 === 0 ? d * (v2 - v) : f;
  return {
    i: `${s.un} coûte ${F} € ${s.fixe}, puis ${v} € ${s.par}. On note _x ${s.x}.`,
    q: [
      N(`Calculer le prix à payer pour ${n} ${s.u}.`, F + n * v, `${F} + ${n} × ${v} = ${F + n * v}`, 'Ajouter la part fixe et la part qui dépend de la quantité.', { unit: '€' }),
      QC('Quelle expression donne le prix à payer, en euros ?', affine(v, F), [affine(F, v), `${F + v}_x`, `${v}(_x + ${F})`], `On paie ${v} € pour chaque unité et ${F} € une seule fois.`, 'La part fixe n’est pas multipliée par _x.'),
      X(`Le prix payé est de ${F + d * v} €. Résoudre l’équation.`, (g) => [`${affine(v, F)} = ${F + d * v}`, `${v}_x = ${g(d * v)}`, `_x = ${g(d)}`], `${F + d * v} − ${F} = ${d * v}<br>{${d * v}|${v}} = ${d}`, `Retirer ${F} aux deux membres, puis diviser par ${v}.`),
      N(`Le montant à payer est de ${F + (n + 2) * v} €. Calculer _x.`, n + 2, `${v}_x = ${F + (n + 2) * v} − ${F} = ${(n + 2) * v}<br>_x = {${(n + 2) * v}|${v}} = ${n + 2}`, 'Écrire l’équation, puis isoler _x.'),
      N(`${maj(s.autre)} demande ${v2} € ${s.par}${f2 === 0 ? ', sans part fixe' : `, avec une part fixe de ${f2} €`}. Calculer la valeur de _x pour laquelle les deux prix sont égaux.`, d, `${affine(v, F)} = ${affine(v2, f2)}<br>${F}${f2 ? ` − ${f2}` : ''} = ${terme2(v2 - v)}<br>_x = ${d}`, 'Écrire que les deux expressions sont égales, puis regrouper les termes en _x.')
    ]
  };
};
const terme2 = (k: number): string => (k === 1 ? '_x' : `${k}_x`);

export const inequation: Theme = (c) => {
  const s = c.service, f = R(...s.f), v = R(...s.v), n = R(5, 15), B = f + n * v, r = R(1, Math.max(1, v - 1)), n2 = R(3, 8);
  return {
    i: `${s.un} coûte ${f} € ${s.fixe}, puis ${v} € ${s.par}. Le budget disponible est de ${B + r} €. On note _x ${s.x}.`,
    q: [
      QC('Quelle inéquation traduit le fait de ne pas dépasser le budget ?', `${affine(v, f)} ⩽ ${B + r}`, [`${affine(v, f)} ⩾ ${B + r}`, `${affine(f, v)} ⩽ ${B + r}`, `${v}_x ⩽ ${B + r + f}`], 'Le prix à payer doit être inférieur ou égal au budget.', '« Ne pas dépasser » signifie « être inférieur ou égal à ».'),
      X(`Résoudre ${affine(v, f)} ⩽ ${B}.`, (g) => [`${v}_x ⩽ ${g(B - f)}`, `_x ⩽ ${g(n)}`], `${B} − ${f} = ${B - f}<br>{${B - f}|${v}} = ${n}. Le sens ne change pas, car ${v} est positif.`, `Retirer ${f}, puis diviser par ${v}, un nombre positif.`),
      N(`Calculer le plus grand nombre entier de ${s.u} possible avec ce budget.`, n, `{${B + r} − ${f}|${v}} = {${B + r - f}|${v}} ${ou((B + r - f) / v)}<br>Le plus grand entier qui convient est ${n}.`, 'Résoudre l’inéquation, puis garder la partie entière.'),
      QC(`Résoudre −${v}_x ⩽ −${v * n2}.`, `_x ⩾ ${n2}`, [`_x ⩽ ${n2}`, `_x ⩾ −${n2}`, `_x ⩽ −${n2}`], `On divise par −${v}, un nombre négatif : le sens de l’inégalité change.`, 'Diviser par un nombre négatif change le sens de l’inégalité.'),
      N(`Le budget augmente de ${2 * v} €. Calculer le nouveau nombre entier maximal de ${s.u}.`, n + 2, `{${B + r + 2 * v} − ${f}|${v}} ${ou((B + r + 2 * v - f) / v)}, donc ${n + 2} au maximum.`, 'Recommencer le calcul avec le nouveau budget.')
    ]
  };
};

export const systeme: Theme = (c) => {
  const x = R(...c.a.prix), y = R(...c.b.prix), a = R(2, 4), b = R(2, 5), d = a, e = b + R(1, 3), S = a * x + b * y, T = d * x + e * y;
  return {
    i: `Une première commande de ${a} ${c.a.des} et ${b} ${c.b.des} coûte ${S} €. Une deuxième commande de ${d} ${c.a.des} et ${e} ${c.b.des} coûte ${T} €. On note _x le prix d’un article de la première sorte et _y le prix d’un article de la deuxième sorte.`,
    q: [
      QC('Quelle équation traduit la première commande ?', `${a}_x + ${b}_y = ${S}`, [`${b}_x + ${a}_y = ${S}`, `${a + b}(_x + _y) = ${S}`, `_x + _y = ${S}`], 'Chaque quantité multiplie le prix correspondant.', 'Traduire chaque quantité, puis additionner.'),
      N('Les deux commandes contiennent le même nombre d’articles de la première sorte. Calculer la différence entre les deux montants.', T - S, `${T} − ${S} = ${T - S}`, 'Soustraire le plus petit montant au plus grand.', { unit: '€' }),
      N('Calculer _y, le prix d’un article de la deuxième sorte.', y, `La différence vient de ${e - b} article${e - b > 1 ? 's' : ''} de la deuxième sorte :<br>{${T - S}|${e - b}} = ${y}`, 'Soustraire les deux équations pour faire disparaître _x.', { unit: '€' }),
      X('Calculer les deux prix.', (f) => [`_y = ${f(y)} €`, `_x = ${f(x)} €`], `_y = {${T} − ${S}|${e - b}} = ${y}<br>${a}_x = ${S} − ${b} × ${y} = ${S - b * y}, donc _x = ${x}`, 'Trouver d’abord _y par soustraction, puis le remplacer dans une équation.'),
      N(`Calculer le prix d’une commande de 3 ${c.a.des} et 2 ${c.b.des}.`, 3 * x + 2 * y, `_x = ${x} et _y = ${y}<br>3 × ${x} + 2 × ${y} = ${3 * x + 2 * y}`, 'Résoudre d’abord le système.', { unit: '€' })
    ]
  };
};

/* ---------- fonctions ---------- */
export const fonction: Theme = (c) => {
  const s = c.service, f = R(...s.f), v = R(...s.v), n = R(4, 15), m = R(5, 12);
  return {
    i: `${s.un} coûte ${f} € ${s.fixe}, puis ${v} € ${s.par}. La fonction _f définie par _f(_x) = ${affine(v, f)} donne le prix à payer, en euros, pour _x ${s.u}.`,
    q: [
      N(`Calculer _f(${n}).`, v * n + f, `_f(${n}) = ${v} × ${n} + ${f} = ${v * n + f}`, `Remplacer _x par ${n}.`),
      QC(`Que signifie l’égalité _f(${m}) = ${v * m + f} ?`, `Pour ${m} ${s.u}, le prix est de ${v * m + f} €`, [`Pour ${v * m + f} ${s.u}, le prix est de ${m} €`, `Le prix augmente de ${v * m + f} € ${s.par}`, `La part fixe est de ${m} €`], `${m} est le nombre de départ et ${v * m + f} est son image.`, 'Le nombre entre parenthèses est une valeur de _x.'),
      N(`Calculer l’antécédent de ${v * m + f} par la fonction _f.`, m, `${affine(v, f)} = ${v * m + f}<br>${v}_x = ${v * m}<br>_x = ${m}`, 'Chercher la valeur de _x dont l’image est connue.'),
      X('Compléter le tableau de valeurs.', (g) => [tableauQ([['_x', [0, 5, 10, 20]], ['_f(_x)', [f, g(5 * v + f), g(10 * v + f), g(20 * v + f)]]])], `_f(5) = ${5 * v + f} ; _f(10) = ${10 * v + f} ; _f(20) = ${20 * v + f}`, 'Remplacer _x par chaque valeur de la première ligne.'),
      N(`Calculer _f(${n + 1}) − _f(${n}).`, v, `${v * (n + 1) + f} − ${v * n + f} = ${v}<br>C’est le prix d’une unité de plus.`, 'Calculer les deux images, puis leur différence.')
    ]
  };
};

export const lecture: Theme = (c) => {
  const k = c.courbe, x = [0, 4, 8, 12, 16, 20, 24];
  const top = R(5, 7), d0 = R(1, 2), bas = R(0, d0 - 1 < 0 ? 0 : d0 - 1), tM = pick([8, 12, 16]), i = x.indexOf(tM);
  const niv = x.map((_, j) => (j <= i ? d0 + Math.round(((top - d0) * j) / i) : top - Math.round(((top - bas) * (j - i)) / (x.length - 1 - i))));
  const V = niv.map((z) => rnd(z * k.pas, 2));
  const fig = repere({ x0: 0, x1: 24, y0: 0, y1: 8 * k.pas, sx: 2, sy: k.pas, u: 24, xn: 'heure', yn: k.y, lx: 2, lines: [{ p: x.map((a, j) => [a, V[j]] as [number, number]) }], ml: 42 });
  const j = pick([1, 2, 4, 5].filter((z) => z !== i));
  const cible = V[j], sol = (() => { let L: number[] = []; for (let z = 0; z < x.length - 1; z++) { const [a, b] = [V[z], V[z + 1]]; if (a === cible) L.push(x[z]); else if ((a - cible) * (b - cible) < 0) L.push(x[z] + (4 * (cible - a)) / (b - a)); } if (V[6] === cible) L.push(24); return (L = [...new Set(L)]); })();
  return {
    i: `Le graphique donne ${k.de} pendant une journée.`,
    f: fig.html,
    q: [
      N(`Lire la valeur à ${x[j]} h.`, V[j], `La courbe passe par le point (${x[j]} ; ${nf(V[j])}).`, `Partir de ${x[j]} sur l’axe horizontal, monter jusqu’à la courbe, puis lire sur l’axe vertical.`, { unit: k.u }),
      X('Lire le maximum et l’heure à laquelle il est atteint.', (f) => [`Maximum : ${f(Math.max(...V))} ${k.u}`, `Il est atteint à ${f(tM)} h.`], `Le point le plus haut a pour coordonnées (${tM} ; ${nf(Math.max(...V))}).`, 'Chercher le point le plus haut de la courbe.'),
      QC('Sur quel intervalle la grandeur augmente-t-elle ?', `[0 ; ${tM}]`, [`[${tM} ; 24]`, '[0 ; 24]', `[${nf(V[0])} ; ${nf(Math.max(...V))}]`], `La courbe monte de 0 h à ${tM} h, puis elle descend.`, 'Un intervalle de variation se lit sur l’axe horizontal.'),
      N(`Combien de fois dans la journée la valeur ${nf(cible)} ${k.u} est-elle atteinte ?`, sol.length, `La droite horizontale de hauteur ${nf(cible)} coupe la courbe ${sol.length} fois : vers ${sol.map((z) => nf(rnd(z, 1)) + ' h').join(' et ')}.`, `Imaginer une droite horizontale à la hauteur ${nf(cible)}.`),
      N('Calculer l’écart entre la plus grande et la plus petite valeur de la journée.', rnd(Math.max(...V) - Math.min(...V), 2), `${nf(Math.max(...V))} − ${nf(Math.min(...V))} = ${nf(Math.max(...V) - Math.min(...V))}`, 'Lire le point le plus haut et le point le plus bas.', { unit: k.u })
    ]
  };
};

export const affineT: Theme = (c) => {
  const s = c.service, f = R(...s.f), v = R(...s.v), a = R(2, 5), b = a + R(2, 5), m = R(8, 15);
  return {
    i: `Le prix ${/^Une? /.test(s.un) ? 'd’' : 'de '}${s.un.charAt(0).toLowerCase() + s.un.slice(1)} est une fonction affine du nombre _x de ${s.u}. Pour ${a} ${s.u}, le prix est de ${f + a * v} €. Pour ${b} ${s.u}, le prix est de ${f + b * v} €.`,
    q: [
      X('Calculer le coefficient directeur de la fonction affine.', (g) => [`_a = {${f + b * v} − ${f + a * v}|${b} − ${a}} = {${g(v * (b - a))}|${g(b - a)}} = ${g(v)}`], `{${v * (b - a)}|${b - a}} = ${v}`, 'Diviser l’écart entre les prix par l’écart entre les valeurs de _x.'),
      N('Calculer le prix d’une unité supplémentaire.', v, `{${f + b * v} − ${f + a * v}|${b} − ${a}} = ${v}`, 'C’est le coefficient directeur de la fonction affine.', { unit: '€' }),
      N('Calculer l’ordonnée à l’origine, c’est-à-dire la part fixe du prix.', f, `${f + a * v} − ${a} × ${v} = ${f}`, 'Calculer d’abord le coefficient directeur, puis retirer la part qui dépend de _x.', { unit: '€' }),
      QC('Quelle est l’expression de la fonction affine ?', `_f(_x) = ${affine(v, f)}`, [`_f(_x) = ${affine(f, v)}`, `_f(_x) = ${affine(v, -f)}`, `_f(_x) = ${affine(-v, f)}`], `Le coefficient directeur est ${v} et l’ordonnée à l’origine est ${f}.`, 'Une fonction affine s’écrit _f(_x) = _a_x + _b.'),
      N(`Calculer le prix pour ${m} ${s.u}.`, f + m * v, `_f(${m}) = ${v} × ${m} + ${f} = ${f + m * v}`, 'Déterminer d’abord l’expression de la fonction.', { unit: '€' })
    ]
  };
};

/* ---------- statistiques ---------- */
export const classes: Theme = (c) => {
  const s = c.serie, N_ = pick([40, 50, 80, 100]), P = shuffle([[20, 35, 30, 15], [10, 25, 40, 25], [15, 30, 35, 20]])[0], n = P.map((p) => (p * N_) / 100);
  const ok = n.every(Number.isInteger) ? n : P.map((p) => p), T = ok.reduce((a, b) => a + b, 0), B = [0, 1, 2, 3, 4].map((k) => s.debut + k * s.w), lib = [0, 1, 2, 3].map((k) => `[${B[k]} ; ${B[k + 1]}[`);
  const i = R(0, 3), mod = ok.indexOf(Math.max(...ok));
  return {
    i: `Une enquête porte sur ${s.de} (en ${s.u}). Les résultats sont regroupés en classes.${tableauQ([['Classe', lib], [`Nombre de ${s.ind}`, ok]])}`,
    q: [
      N(`Calculer l’effectif total, c’est-à-dire le nombre de ${s.ind} étudiés.`, T, `${ok.join(' + ')} = ${T}`, 'Additionner tous les effectifs.'),
      N(`Calculer la fréquence de la classe ${lib[i]}, en pourcentage.`, rnd((ok[i] / T) * 100, 2), `{${ok[i]}|${T}} × 100 = ${nf((ok[i] / T) * 100)}`, 'Diviser l’effectif de la classe par l’effectif total.', { unit: '%' }),
      N(`Calculer le centre de la classe ${lib[i]}.`, B[i] + s.w / 2, `{${B[i]} + ${B[i + 1]}|2} = ${nf(B[i] + s.w / 2)}`, 'Calculer le milieu de l’intervalle.', { unit: s.u }),
      N(`Calculer le nombre de ${s.ind} pour lesquels la valeur est supérieure ou égale à ${B[2]} ${s.u}.`, ok[2] + ok[3], `${ok[2]} + ${ok[3]} = ${ok[2] + ok[3]}`, `Ajouter les effectifs des classes qui commencent à ${B[2]} ou après.`),
      QC('Sur l’histogramme, quelle classe a le rectangle le plus haut ?', lib[mod], lib.filter((_, k) => k !== mod), `Les classes ont la même amplitude : la hauteur est proportionnelle à l’effectif. Le plus grand effectif est ${ok[mod]}.`, 'Toutes les classes ont la même amplitude.')
    ]
  };
};

export const moyenneT: Theme = (c) => {
  const s = c.petits, v = [0, 1, 2, 3, 4].map((k) => s.min + k), n = pick([[4, 7, 9, 6, 4], [3, 8, 10, 5, 4], [6, 8, 7, 5, 4], [5, 6, 10, 7, 2], [2, 6, 12, 8, 2]]), T = 30, S = v.reduce((a, x, k) => a + x * n[k], 0), M = S / T;
  const L = v.flatMap((x, k) => Array<number>(n[k]).fill(x)), med = (L[14] + L[15]) / 2, sup = n[3] + n[4];
  return {
    i: `${s.phrase} Voici les résultats.${tableauQ([[s.nom, v], [`Effectif (${s.ind})`, n]])}`,
    q: [
      N('Calculer l’étendue de la série.', v[4] - v[0], `${v[4]} − ${v[0]} = ${v[4] - v[0]}`, 'Calculer : plus grande valeur − plus petite valeur.'),
      N('Calculer l’effectif total.', T, `${n.join(' + ')} = ${T}`, 'Additionner les effectifs.'),
      X('Calculer la moyenne de la série, arrondie au dixième.', (f) => [`Somme de toutes les valeurs : ${f(S)}`, `Moyenne : ${f(rnd(M, 1))}`], `${v.map((x, k) => `${x} × ${n[k]}`).join(' + ')} = ${S}<br>{${S}|${T}} ${ou(M, 1)}`, 'Multiplier chaque valeur par son effectif, puis diviser la somme par l’effectif total.'),
      N('Déterminer la médiane de la série.', med, `L’effectif total est ${T} : la médiane est la moyenne des 15<sup>e</sup> et 16<sup>e</sup> valeurs rangées, soit ${nf(med)}.`, 'Cumuler les effectifs pour trouver les deux valeurs centrales.'),
      N(`Calculer le pourcentage de ${s.ind} pour lesquels la valeur est supérieure ou égale à ${v[3]}. Arrondir à l’unité.`, rnd((sup / T) * 100), `{${n[3]} + ${n[4]}|${T}} × 100 ${ou((sup / T) * 100, 0)}`, 'Ajouter les deux derniers effectifs, puis diviser par l’effectif total.', { unit: '%', round: 0 })
    ]
  };
};

export const quartiles: Theme = (c) => {
  const s = c.serie, a = s.debut + s.w;
  const L = Array.from({ length: 12 }, () => a + R(0, 2 * s.w + 3)).sort((x, y) => x - y), d = c.duo;
  const e1 = pick([0.2, 0.4, 0.5]), e2 = rnd(e1 * pick([2, 3]), 1), inv = pick([true, false]), med = (L[5] + L[6]) / 2;
  return {
    i: `On relève ${s.de} (en ${s.u}) pour 12 ${s.ind}. Voici la série rangée : ${L.join(' ; ')}.<br>${d.phrase} La moyenne est la même : ${d.m} ${d.u}. Écart type, ${d.A.toLowerCase().replace(/ a$/, ' A')} : ${nf(inv ? e2 : e1)} ${d.u}. Écart type, ${d.B.toLowerCase().replace(/ b$/, ' B')} : ${nf(inv ? e1 : e2)} ${d.u}.`,
    q: [
      N('Déterminer la médiane de la série des 12 valeurs.', med, `{${L[5]} + ${L[6]}|2} = ${nf(med)}`, 'Calculer la moyenne des 6<sup>e</sup> et 7<sup>e</sup> valeurs.', { unit: s.u }),
      N('Déterminer le premier quartile Q<sub>1</sub>.', L[2], `{12|4} = 3 : Q<sub>1</sub> est la 3<sup>e</sup> valeur, ${L[2]}.`, 'Au moins un quart des valeurs sont inférieures ou égales à Q<sub>1</sub>.', { unit: s.u }),
      X('Déterminer le troisième quartile, puis l’écart interquartile.', (f) => [`Q<sub>3</sub> = ${f(L[8])} ${s.u}`, `Q<sub>3</sub> − Q<sub>1</sub> = ${f(L[8] - L[2])} ${s.u}`], `{3 × 12|4} = 9 : Q<sub>3</sub> est la 9<sup>e</sup> valeur, ${L[8]}.<br>${L[8]} − ${L[2]} = ${L[8] - L[2]}`, 'Q<sub>3</sub> est la 9<sup>e</sup> valeur de la série rangée.'),
      QC('Sur une boîte à moustaches, quelles valeurs limitent la boîte ?', 'Q<sub>1</sub> et Q<sub>3</sub>', ['le minimum et le maximum', 'le minimum et la médiane', 'la moyenne et la médiane'], 'La boîte va de Q<sub>1</sub> à Q<sub>3</sub>. Le trait dans la boîte est la médiane.', 'La boîte contient la moitié centrale des valeurs.'),
      C('Que montre la comparaison des deux écarts types ?', `Les mesures « ${inv ? d.B : d.A} » sont plus proches de la moyenne`, [`Les mesures « ${inv ? d.A : d.B} » sont plus proches de la moyenne`, `Les mesures « ${inv ? d.A : d.B} » ont une moyenne plus élevée`, 'Les deux séries sont aussi régulières'], 'Plus l’écart type est petit, plus les valeurs sont proches de la moyenne.', 'L’écart type mesure la dispersion autour de la moyenne.')
    ]
  };
};

/* ---------- géométrie ---------- */
const TRIPLETS: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
export const pythagoreT: Theme = (c) => {
  const d = c.droit, [a, b, h] = pick(TRIPLETS), e = d.e, [p, q, r] = pick(TRIPLETS).map((z) => z * 10), faux = r + pick([2, 3, 4]), x = R(4, 9) * e, y = R(10, 16) * e, z = Math.sqrt(x * x + y * y);
  return {
    i: `${d.phrase} On note _h la ${d.h} et _b la ${d.b}. Premier cas : _h = ${a * e} ${d.u} et _b = ${b * e} ${d.u}.<br>${c.equerre} Mesures relevées : ${p} cm, ${q} cm et ${r} cm.`.replace(/la écart/, 'l’écart'),
    f: rectangle('_h', '_b', '?'),
    q: [
      X(`Calculer le carré de la ${d.hyp}.`, (f) => [`${a * e}² + ${b * e}² = ${f((a * e) ** 2)} + ${f((b * e) ** 2)} = ${f((h * e) ** 2)}`], `Le triangle est rectangle : on additionne les carrés des deux côtés de l’angle droit.`, 'Utiliser le théorème de Pythagore.'),
      N(`Calculer la ${d.hyp}.`, h * e, `√(${nf((a * e) ** 2)} + ${nf((b * e) ** 2)}) = √${nf((h * e) ** 2)} = ${h * e}`, 'Calculer le carré de l’hypoténuse, puis sa racine carrée.', { unit: d.u }),
      N(`Deuxième cas : la ${d.hyp} est de ${h * e} ${d.u} et _h = ${a * e} ${d.u}. Calculer _b.`, b * e, `${h * e}² − ${a * e}² = ${nf((b * e) ** 2)}<br>√${nf((b * e) ** 2)} = ${b * e}`, 'Le côté cherché est un côté de l’angle droit : soustraire les carrés.', { unit: d.u }),
      QC('Que prouvent les trois mesures relevées ?', `L’angle est droit, car ${p}² + ${q}² = ${r}²`, [`L’angle n’est pas droit, car ${p} + ${q} ≠ ${r}`, `L’angle est droit, car ${p} + ${q} > ${r}`, `L’angle n’est pas droit, car ${p}² + ${r}² ≠ ${q}²`], `${nf(p * p)} + ${nf(q * q)} = ${nf(r * r)} et ${r}² = ${nf(r * r)}. La réciproque du théorème de Pythagore s’applique. Avec ${faux} cm, l’angle ne serait pas droit.`, 'Comparer le carré du plus grand côté et la somme des carrés des deux autres.'),
      N(`Troisième cas : _h = ${x} ${d.u} et _b = ${y} ${d.u}. Calculer la ${d.hyp}, arrondie au dixième.`, rnd(z, 1), `√(${nf(x * x)} + ${nf(y * y)}) = √${nf(x * x + y * y)} ${ou(z, 1)}`, 'Garder la valeur exacte jusqu’à la dernière étape, puis arrondir.', { unit: d.u, round: 1 })
    ]
  };
};

export const thalesT: Theme = (c) => {
  const k = pick([0.25, 0.4, 0.5, 0.6, 0.75]), AB = R(3, 8) * 20, AC = R(3, 8) * 20, BC = R(3, 8) * 20, ech = pick([20, 50, 100]), pl = R(4, 12);
  return {
    i: `${c.support} M est sur [AB] et N est sur [AC]. AB = ${AB} cm ; AC = ${AC} cm ; BC = ${BC} cm ; AM = ${nf(AB * k)} cm.`,
    f: triangleThales(),
    q: [
      N('Calculer le coefficient de réduction qui fait passer du triangle ABC au triangle AMN.', k, `{AM|AB} = {${nf(AB * k)}|${AB}} = ${nf(k)}`, 'Diviser une longueur du petit triangle par la longueur correspondante du grand.'),
      N('Calculer la longueur MN.', BC * k, `MN = ${BC} × {${nf(AB * k)}|${AB}} = ${nf(BC * k)}`, 'Écrire l’égalité des rapports {AM|AB} = {MN|BC}.', { unit: 'cm' }),
      N('Calculer la longueur AN.', AC * k, `AN = ${AC} × {${nf(AB * k)}|${AB}} = ${nf(AC * k)}`, 'Écrire l’égalité des rapports {AM|AB} = {AN|AC}.', { unit: 'cm' }),
      X('Calculer les deux longueurs, puis le périmètre du triangle AMN.', (f) => [`AN = ${f(AC * k)} cm et MN = ${f(BC * k)} cm`, `Périmètre : ${f(rnd((AB + AC + BC) * k, 2))} cm`], `${nf(AB * k)} + ${nf(AC * k)} + ${nf(BC * k)} = ${nf((AB + AC + BC) * k)}`, 'Multiplier chaque longueur du grand triangle par le coefficient de réduction.'),
      N(`Sur ${c.plan}, à l’échelle {1|${ech}}, une longueur mesure ${pl} cm. Calculer la longueur réelle, en mètres.`, rnd((pl * ech) / 100, 2), `${pl} × ${ech} = ${nf(pl * ech)} cm = ${nf((pl * ech) / 100)} m`, 'Multiplier par le dénominateur de l’échelle, puis convertir.', { unit: 'm' })
    ]
  };
};

export const volumeT: Theme = (c) => {
  const P = c.pave, Y = c.cylindre, L = R(...P.L), l = R(...P.l), h = R(...P.h), D = 2 * R(Math.ceil(Y.d[0] / 2), Math.floor(Y.d[1] / 2)), H = R(...Y.h), V = L * l * h, W = Math.PI * (D / 2) ** 2 * H;
  return {
    i: `${P.t} de longueur ${L} cm, de largeur ${l} cm et de hauteur ${h} cm.<br>${Y.t} de diamètre ${D} cm et de hauteur ${H} cm.`,
    q: [
      N('Calculer le volume du pavé droit.', V, `${L} × ${l} × ${h} = ${nf(V)}`, 'Multiplier les trois dimensions.', { unit: 'cm³' }),
      N('Calculer le rayon du cylindre.', D / 2, `{${D}|2} = ${D / 2}`, 'Le rayon est la moitié du diamètre.', { unit: 'cm' }),
      N('Calculer l’aire du disque de base du cylindre. Arrondir à l’unité.', rnd(Math.PI * (D / 2) ** 2), `π × ${D / 2}² ${ou(Math.PI * (D / 2) ** 2, 0)}`, 'Aire d’un disque : π × rayon².', { unit: 'cm²', round: 0 }),
      N('Calculer le volume du cylindre, en litres. Arrondir au dixième.', rnd(W / 1000, 1), `π × ${D / 2}² × ${H} ≈ ${nf(rnd(W))} cm³<br>1 L = 1 000 cm³, donc le volume est d’environ ${nf(rnd(W / 1000, 1))} L.`, 'Calculer l’aire de la base × la hauteur, puis convertir : 1 L = 1 000 cm³.', { unit: 'L', round: 1 }),
      N('Calculer l’aire totale des six faces du pavé droit.', 2 * (L * l + L * h + l * h), `2 × (${L} × ${l} + ${L} × ${h} + ${l} × ${h}) = ${nf(2 * (L * l + L * h + l * h))}`, 'Les faces sont égales deux à deux.', { unit: 'cm²' })
    ]
  };
};

/* ---------- algorithmique ---------- */
export const pyvar: Theme = (c) => {
  const p = R(...c.a.prix), n = R(3, 9), l = R(5, 15), q = n + R(1, 4);
  return {
    i: `${c.lieu} utilise ce programme Python pour calculer le montant d’une commande.${py(`prix = ${p}`, `quantite = ${n}`, `montant = prix * quantite`, `montant = montant + ${l}`, 'print(montant)')}`,
    q: [
      N('Donner la valeur de la variable montant après la troisième ligne.', p * n, `${p} × ${n} = ${p * n}`, 'Le signe &#42; représente la multiplication.'),
      N('Donner le nombre affiché par le programme.', p * n + l, `${p} × ${n} = ${p * n}<br>${p * n} + ${l} = ${p * n + l}`, 'Exécuter les lignes dans l’ordre et noter la valeur de chaque variable.'),
      QC(`Que représente le nombre ${l} dans ce programme ?`, 'Un montant ajouté une seule fois à la commande', ['Le prix d’un article', 'Le nombre d’articles', 'Un pourcentage de remise'], `La ligne montant = montant + ${l} ajoute ${l} au montant déjà calculé.`, 'Regarder à quel moment ce nombre est utilisé.'),
      N(`La deuxième ligne devient quantite = ${q}. Donner le nombre affiché.`, p * q + l, `${p} × ${q} + ${l} = ${p * q + l}`, 'Recommencer l’exécution avec la nouvelle valeur.'),
      QC('Quelle ligne faut-il ajouter avant l’affichage pour réduire le montant de 10 % ?', 'montant = montant &#42; 0.9', ['montant = montant &#42; 0.1', 'montant = montant - 10', 'montant = montant &#42; 1.1'], 'Une baisse de 10 % correspond à une multiplication par 0,9. En Python, la virgule s’écrit avec un point.', 'Chercher le coefficient multiplicateur d’une baisse de 10 %.')
    ]
  };
};

export const pysi: Theme = (c) => {
  const g = c.regle, v = g.s + R(1, 9) * (g.s / 10), w = g.s - R(1, 5) * (g.s / 10);
  return {
    i: `${g.phrase(g.s, g.r)} Ce programme calcule le montant final.${py(`${g.nom} = float(input())`, `if ${g.nom} >= ${g.s}:`, `    ${g.nom} = ${g.nom} - ${g.r}`, `print(${g.nom})`)}`,
    q: [
      N(`La valeur saisie est ${nf(v)}. Donner le nombre affiché.`, v - g.r, `${nf(v)} ⩾ ${g.s} : la condition est vraie.<br>${nf(v)} − ${g.r} = ${nf(v - g.r)}`, 'Tester d’abord la condition.'),
      N(`La valeur saisie est ${nf(w)}. Donner le nombre affiché.`, w, `${nf(w)} < ${g.s} : la condition est fausse, la valeur ne change pas.`, 'Quand la condition est fausse, la ligne décalée n’est pas exécutée.'),
      N(`La valeur saisie est ${g.s}. Donner le nombre affiché.`, g.s - g.r, `>= signifie « supérieur ou égal » : la condition est vraie pour ${g.s}.<br>${g.s} − ${g.r} = ${g.s - g.r}`, 'Relire la signification du signe >=.'),
      N(`Le nombre affiché est ${g.s + 2 * g.r}. Donner la valeur saisie.`, g.s + 3 * g.r, `${g.s + 2 * g.r} + ${g.r} = ${g.s + 3 * g.r}, et cette valeur vérifie bien la condition.`, 'Remonter le programme : la réduction a été retirée.'),
      QC('Quelle condition appliquerait la réduction seulement au-dessus du seuil, sans l’égalité ?', `if ${g.nom} > ${g.s}:`, [`if ${g.nom} < ${g.s}:`, `if ${g.nom} == ${g.s}:`, `if ${g.nom} != ${g.s}:`], 'Le signe > signifie « strictement supérieur ».', 'Chercher le signe de la comparaison stricte.')
    ]
  };
};

export const pyboucle: Theme = (c, lv) => {
  const r = c.rythme, u = R(...r.u1), d = R(...r.r), n = pick([4, 5, 6]) + (lv === 3 ? 2 : 0);
  return {
    i: `${r.phrase(u, d)} Ce programme calcule ${r.nom}${enU(r.u)}.${py(`valeur = ${u}`, `for k in range(${n}):`, `    valeur = valeur + ${d}`, 'print(valeur)')}`,
    q: [
      N('Combien de fois la ligne décalée est-elle exécutée ?', n, `range(${n}) fait prendre à k les valeurs de 0 à ${n - 1}, soit ${n} tours.`, 'Le nombre entre parenthèses donne le nombre de tours.'),
      N('Donner la valeur de la variable après deux tours de boucle.', u + 2 * d, `${u} + ${d} + ${d} = ${u + 2 * d}`, 'Ajouter le même nombre à chaque tour.'),
      N('Donner le nombre affiché par le programme.', u + n * d, `${u} + ${n} × ${d} = ${u + n * d}`, 'La boucle ajoute le même nombre à chaque tour.'),
      QC(`À quel rang correspond le nombre affiché ?`, `${r.rang} ${n + 1}`, [`${r.rang} ${n}`, `${r.rang} ${n - 1}`, `${r.rang} ${n + 2}`], `Le départ correspond ${r.le === 'le' ? 'au' : 'à la'} ${r.rang} 1. Après ${n} tours, on arrive ${r.le === 'le' ? 'au' : 'à la'} ${r.rang} ${n + 1}.`, `La valeur de départ est celle ${r.le === 'le' ? 'du' : 'de la'} ${r.rang} 1.`),
      N(`Quel nombre faut-il écrire dans range( ) pour obtenir ${r.nom} ${r.le} ${r.rang} 12 ?`, 11, `Il y a 11 passages entre ${r.le} ${r.rang} 1 et ${r.le} ${r.rang} 12.`, 'Compter le nombre d’augmentations.')
    ]
  };
};
void DEC;
void pc;
void fle;
