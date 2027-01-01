/** Situations de filière des chapitres de Première (certaines servent aussi en Terminale). */
import { R, pick } from '../../engine/random';
import { nf, rnd } from '../../engine/format';
import { ci, fg, fle, K, ln, repere, tt } from '../../engine/svg';
import { py } from '../notions/nouvelles';
import { rectangle } from './themes-seconde';
import { C, enU, N, QC, X, affine, eur, maj, ou, pc, signe, tableauQ, trinome, type Theme, de } from './outils';
import type { Metier } from './metiers';

/* ---------- suites ---------- */
export const suiteT: Theme = (c) => {
  const r = c.rythme, u = R(...r.u1), d = R(...r.r), L = [0, 1, 2, 3, 4].map((k) => u + k * d), n = R(3, 5), e = R(2, 6);
  const P = L.map((z, k) => (k < 2 ? z : z + (k - 1) * e));
  return {
    i: `On relève ${r.nom}${enU(r.u)} pour chaque ${r.rang}. Première série : ${L.join(' ; ')}. Deuxième série : ${P.join(' ; ')}. On note u~n la valeur de la première série ${r.rang === 'année' ? 'l’année' : `${r.le} ${r.rang}`} _n et v~n la valeur de la deuxième série.`,
    q: [
      N(`Donner la valeur de u~${n}.`, L[n - 1], `u~${n} est le ${n}<sup>e</sup> terme de la première série : ${L[n - 1]}.`, 'Le nombre écrit en bas est le rang : le premier terme a pour rang 1.'),
      QC(`Que signifie l’égalité u~2 = ${L[1]} ?`, `${maj(r.le)} ${r.rang} 2, la valeur relevée est ${L[1]} ${r.u}`, [`${maj(r.le)} ${r.rang} ${L[1]}, la valeur relevée est 2 ${r.u}`, `La valeur augmente de ${L[1]} ${r.u} en 2 relevés`, `La valeur est multipliée par 2`], 'Le rang est 2 et le terme est la valeur relevée.', 'Distinguer le rang et le terme.'),
      N('Calculer u~6 si la première série continue de la même façon.', u + 5 * d, `Chaque terme est égal au précédent plus ${d} :<br>${L[4]} + ${d} = ${u + 5 * d}`, 'Chercher comment on passe d’un terme au suivant.'),
      X('Calculer les écarts entre les termes consécutifs de la deuxième série.', (f) => [`v~2 − v~1 = ${f(P[1] - P[0])}`, `v~3 − v~2 = ${f(P[2] - P[1])}`, `v~4 − v~3 = ${f(P[3] - P[2])}`], `${P[1]} − ${P[0]} = ${P[1] - P[0]} ; ${P[2]} − ${P[1]} = ${P[2] - P[1]} ; ${P[3]} − ${P[2]} = ${P[3] - P[2]}`, 'Soustraire un terme au suivant.'),
      QC('Laquelle des deux séries est une suite arithmétique ?', 'Seulement la première, car l’écart entre deux termes consécutifs est constant', ['Seulement la deuxième, car ses termes augmentent plus vite', 'Les deux, car leurs termes augmentent', 'Aucune des deux'], `Dans la première série, on ajoute toujours ${d}. Dans la deuxième, l’écart change.`, 'Calculer les écarts entre les termes consécutifs de chaque série.')
    ]
  };
};

export const arith: Theme = (c) => {
  const r = c.rythme, u = R(...r.u1), d = R(...r.r), n = R(8, 15), m = R(16, 24), t = (k: number) => u + (k - 1) * d, l = (k: number | string) => `${r.le} ${r.rang} ${k}`;
  return {
    i: `${r.phrase(u, d)} On note u~n ${r.nom}${enU(r.u)} ${l('_n')}.`,
    q: [
      X('Donner le premier terme et la raison de cette suite arithmétique.', (f) => [`u~1 = ${f(u)}`, `_r = ${f(d)}`], `La valeur de départ est ${u}, puis on ajoute ${d} à chaque étape.`, 'La raison est le nombre ajouté pour passer d’un terme au suivant.'),
      QC('Quelle est l’expression de u~n en fonction de _n ?', `u~n = ${u} + (_n − 1) × ${d}`, [`u~n = ${u} + _n × ${d}`, `u~n = ${d} + (_n − 1) × ${u}`, `u~n = ${u} × ${d}^{_n − 1}`], 'Pour une suite arithmétique : u~n = u~1 + (_n − 1) × _r.', 'Pour atteindre le rang _n, on ajoute la raison _n − 1 fois.'),
      N(`Calculer ${r.nom} ${l(n)}.`, t(n), `u~${n} = ${u} + ${n - 1} × ${d} = ${t(n)}`, `Entre le rang 1 et le rang ${n}, on ajoute la raison ${n - 1} fois.`, { unit: r.u }),
      N(`La valeur relevée est de ${t(m)} ${r.u}. Calculer le rang correspondant.`, m, `${u} + (_n − 1) × ${d} = ${t(m)}<br>_n − 1 = {${t(m) - u}|${d}} = ${m - 1}<br>_n = ${m}`, 'Écrire l’équation u~n = valeur, puis isoler _n.'),
      N(`À partir de quel rang la valeur dépasse-t-elle ${t(m) + 1} ${r.u} ?`, m + 1, `u~${m} = ${t(m)} et u~${m + 1} = ${t(m + 1)}. Le premier rang qui convient est ${m + 1}.`, 'Résoudre u~n > valeur, puis prendre le premier entier qui convient.')
    ]
  };
};

export const somme: Theme = (c) => {
  const r = c.rythme, u = R(...r.u1), d = R(...r.r), n = pick([8, 10, 12]), t = (k: number) => u + (k - 1) * d, S = (n * (u + t(n))) / 2, m = n + 4, p = n + 2;
  return {
    i: `${r.phrase(u, d)} On note u~n ${r.nom}${enU(r.u)} ${r.le} ${r.rang} _n, et S la somme des ${n} premiers termes.`,
    q: [
      N(`Calculer u~${n}.`, t(n), `${u} + ${n - 1} × ${d} = ${t(n)}`, `Ajouter la raison ${n - 1} fois au premier terme.`),
      X(`Calculer la somme S = u~1 + u~2 + … + u~${n}.`, (f) => [`S = {${f(n)} × (${u} + ${f(t(n))})|2}`, `S = ${f(S)}`], `{${n} × (${u} + ${t(n)})|2} = {${nf(n * (u + t(n)))}|2} = ${nf(S)}`, 'Somme = {nombre de termes × (premier terme + dernier terme)|2}.'),
      QC('Que représente la somme S dans cette situation ?', `Le total relevé sur les ${n} premiers rangs`, [`La valeur relevée au rang ${n}`, 'L’augmentation entre deux rangs', `La moyenne des ${n} valeurs`], 'Une somme de termes donne un total cumulé.', 'Distinguer un terme et une somme de termes.'),
      N(`Calculer la somme des ${m} premiers termes.`, (m * (u + t(m))) / 2, `u~${m} = ${t(m)}<br>{${m} × (${u} + ${t(m)})|2} = ${nf((m * (u + t(m))) / 2)}`, 'Calculer d’abord le dernier terme de la somme.'),
      N(`Calculer la somme des termes du rang ${n + 1} au rang ${m}.`, (m * (u + t(m))) / 2 - S, `Somme des ${m} premiers termes : ${nf((m * (u + t(m))) / 2)}.<br>Somme des ${n} premiers termes : ${nf(S)}.<br>Différence : ${nf((m * (u + t(m))) / 2 - S)}.`, `Soustraire la somme des ${n} premiers termes à celle des ${m} premiers termes.`)
    ]
  };
  void p;
};

/* ---------- fonctions, dérivation ---------- */
const benef = () => {
  const r1 = R(2, 4), r2 = r1 + 2 * R(4, 7), a = pick([1, 2]), s = (r1 + r2) / 2;
  const f = (x: number) => -a * (x - r1) * (x - r2);
  return { r1, r2, a, s, f, ex: trinome(-a, a * (r1 + r2), -a * r1 * r2) };
};
const introB = (c: Metier, ex: string, r2: number) => `${c.vendeur} vend des lots ${de(c.a.des)}. Le bénéfice journalier, en euros, pour _x lots vendus est modélisé par la fonction _f définie sur [0 ; ${r2 + 4}] par _f(_x) = ${ex}.`;

export const poly: Theme = (c) => {
  const { r1, r2, a, s, f, ex } = benef(), x = R(r1 + 1, s - 1);
  return {
    i: introB(c, ex, r2),
    q: [
      N(`Calculer _f(${x}).`, f(x), `_f(${x}) = ${terme0(-a)}${x}² + ${a * (r1 + r2)} × ${x} − ${a * r1 * r2} = ${nf(f(x))}`, `Remplacer _x par ${x} et calculer d’abord le carré.`),
      N('Calculer _f(0).', f(0), `_f(0) = −${a * r1 * r2}. Sans aucune vente, le résultat est une perte.`, 'Remplacer _x par 0.'),
      QC(`Quelle est l’allure de la courbe de _f ?`, 'Une parabole tournée vers le bas', ['Une parabole tournée vers le haut', 'Une droite qui descend', 'Une droite qui monte'], `Le coefficient de _x² est −${a}, un nombre négatif.`, 'Regarder le signe du coefficient de _x².'),
      X('Calculer les deux images, puis comparer.', (g) => [`_f(${s - 1}) = ${g(f(s - 1))}`, `_f(${s + 1}) = ${g(f(s + 1))}`], `Les deux images sont égales à ${nf(f(s - 1))} : la droite d’équation _x = ${s} est l’axe de symétrie de la parabole.`, 'Remplacer _x, puis respecter les priorités.'),
      N('Calculer l’abscisse du sommet de la parabole.', s, `−{_b|2_a} = {${a * (r1 + r2)}|${2 * a}} = ${s}`, 'Pour _a_x² + _b_x + _c, l’abscisse du sommet est −{_b|2_a}.')
    ]
  };
};
const terme0 = (a: number): string => (a === -1 ? '−' : `${nf(a)} × `);

export const racines: Theme = (c) => {
  const { r1, r2, a, s, f, ex } = benef();
  return {
    i: introB(c, ex, r2),
    q: [
      N(`Calculer _f(${r1}).`, 0, `_f(${r1}) = ${terme0(-a)}${r1}² + ${a * (r1 + r2)} × ${r1} − ${a * r1 * r2} = 0<br>${r1} est une racine de _f.`, `Remplacer _x par ${r1}.`),
      X(`Résoudre _f(_x) = 0 à partir de la forme factorisée _f(_x) = −${a === 1 ? '' : a}(_x − ${r1})(_x − ${r2}).`, (g) => [`Plus petite solution : ${g(r1)}`, `Plus grande solution : ${g(r2)}`], `Un produit est nul quand l’un de ses facteurs est nul : _x = ${r1} ou _x = ${r2}.`, 'Résoudre _x − … = 0 pour chaque facteur.'),
      QC('Sur quel intervalle le bénéfice est-il positif ?', `[${r1} ; ${r2}]`, [`[0 ; ${r1}]`, `[${r2} ; ${r2 + 4}]`, `[0 ; ${r2}]`], `Le coefficient de _x² est négatif : _f est positive entre ses racines ${r1} et ${r2}.`, 'La parabole est tournée vers le bas.'),
      N('Calculer le nombre de lots qui donne le bénéfice maximal.', s, `{${r1} + ${r2}|2} = ${s}`, 'Le sommet se trouve au milieu des deux racines.'),
      N('Calculer le bénéfice maximal.', f(s), `_f(${s}) = ${terme0(-a)}(${s} − ${r1}) × (${s} − ${r2}) = ${nf(f(s))}`, 'Calculer l’image de l’abscisse du sommet.', { unit: '€' })
    ]
  };
};

export const comparer: Theme = (c) => {
  const v = R(...c.b.prix) + 3, x0 = R(3, 6) * 2, m = pick([2, 3]), f = x0 * m, p = v + m;
  const g = repere({ x0: 0, x1: 16, y0: 0, y1: p * 16, sx: 2, sy: p * 2, u: 26, xn: '_x', yn: 'euros', lx: 1, lines: [{ p: [[0, f], [16, v * 16 + f]], n: 'coût' }, { p: [[0, 0], [16, p * 16]], n: 'recette' }], ml: 46 });
  const n = x0 + 3;
  return {
    i: `${c.vendeur} vend _x lots ${de(c.b.des)} par jour. Le coût, en euros, est _f(_x) = ${affine(v, f)}. La recette, en euros, est _g(_x) = ${p}_x.`,
    f: g.html.replace(/>_x</, '><tspan font-style="italic">x</tspan><'),
    q: [
      N(`Calculer le coût pour ${n} lots.`, v * n + f, `_f(${n}) = ${v} × ${n} + ${f} = ${v * n + f}`, 'Remplacer _x dans l’expression du coût.', { unit: '€' }),
      X(`Calculer le coût, la recette et le résultat pour ${n} lots.`, (h) => [`_f(${n}) = ${h(v * n + f)} et _g(${n}) = ${h(p * n)}`, `Résultat : ${h(p * n - v * n - f)} €`], `${p * n} − ${v * n + f} = ${p * n - v * n - f}`, 'Résultat = recette − coût.'),
      N('Calculer le nombre de lots pour lequel la recette est égale au coût.', x0, `${p}_x = ${affine(v, f)}<br>${m}_x = ${f}<br>_x = ${x0}`, 'Résoudre _g(_x) = _f(_x).'),
      QC('Pour quelles valeurs de _x l’inégalité _g(_x) > _f(_x) est-elle vraie ?', `_x > ${x0}`, [`_x < ${x0}`, `_x > ${f}`, `_x < ${f}`], `Après le point d’intersection, la droite de la recette est au-dessus de celle du coût.`, 'Repérer sur le graphique la droite la plus haute.'),
      QC('Comment interpréter l’inégalité _g(_x) > _f(_x) ?', 'La vente rapporte de l’argent', ['La vente fait perdre de l’argent', 'Le nombre de lots augmente', 'Le prix d’un lot augmente'], 'La recette est plus grande que le coût : le résultat est positif.', 'Comparer la recette et le coût.')
    ]
  };
};

export const tangente: Theme = (c) => {
  const a = R(2, 5), k = pick([1, 2]), b = R(1, 6), f = (x: number) => k * x * x + b * x, d = 2 * k * a + b, y = f(a);
  return {
    i: `Pour étudier ${c.suivi.de.charAt(0).toLowerCase() + c.suivi.de.slice(1)}, on modélise l’augmentation depuis le départ par la fonction _f définie sur [0 ; 10] par _f(_x) = ${trinome(k, b, 0)}, où _x est le nombre de mois. La tangente à la courbe au point A d’abscisse ${a} passe aussi par le point B(${a + 1} ; ${y + d}).`,
    q: [
      N('Calculer l’ordonnée du point A.', y, `_f(${a}) = ${k === 1 ? '' : k + ' × '}${a}² + ${b} × ${a} = ${y}`, 'Le point A est sur la courbe : calculer l’image de son abscisse.'),
      N(`Calculer le coefficient directeur de la tangente au point A.`, d, `{${y + d} − ${y}|${a + 1} − ${a}} = ${d}`, 'Utiliser les points A et B de la tangente.'),
      QC(`Que représente le nombre dérivé _f′(${a}) ?`, `Le coefficient directeur de la tangente au point d’abscisse ${a}`, [`L’ordonnée du point d’abscisse ${a}`, `L’ordonnée à l’origine de la tangente`, `La plus grande valeur de la fonction`], `Ici, _f′(${a}) = ${d}.`, 'Le nombre dérivé décrit la pente de la courbe en un point.'),
      X('Déterminer l’équation de la tangente au point A.', (g) => [`_y = ${g(d)}_x + ${g(y - d * a, { w: 4 })}`], `_y = ${d}(_x − ${a}) + ${y} = ${affine(d, y - d * a)}`, 'L’ordonnée à l’origine est égale à l’ordonnée de A − coefficient directeur × abscisse de A.'),
      N(`Calculer avec la tangente une valeur approchée de _f(${nf(a + 0.1)}).`, rnd(y + d * 0.1, 2), `${y} + ${d} × 0,1 = ${nf(y + d * 0.1)}<br>La valeur exacte est _f(${nf(a + 0.1)}) = ${nf(f(a + 0.1))}.`, 'Près du point A, la tangente est presque confondue avec la courbe.')
    ]
  };
};

export const derivee: Theme = (c) => {
  const a = pick([1, 2, 3]), s = R(3, 8), p = R(10, 60), b = -2 * a * s, x = s + R(1, 4), f = (z: number) => a * z * z + b * z + p + a * s * s;
  const k = p + a * s * s;
  return {
    i: `${c.lieu} étudie son coût de fonctionnement. Pour _x dizaines de commandes, le coût, en dizaines d’euros, est _f(_x) = ${trinome(a, b, k)} sur l’intervalle [0 ; ${s + 6}].`,
    q: [
      QC('Quelle est la fonction dérivée de _f ?', `_f′(_x) = ${affine(2 * a, b)}`, [`_f′(_x) = ${affine(a, b)}`, `_f′(_x) = ${affine(2 * a, k)}`, `_f′(_x) = ${trinome(2 * a, b, 0)}`], `La dérivée de _x² est 2_x, celle de _x est 1 et celle d’une constante est 0.`, 'Dériver chaque terme séparément.'),
      N(`Calculer _f′(${x}).`, 2 * a * x + b, `_f′(${x}) = ${2 * a} × ${x} ${signe(b)} = ${nf(2 * a * x + b)}`, 'Calculer d’abord l’expression de la dérivée.'),
      N('Résoudre _f′(_x) = 0.', s, `${affine(2 * a, b)} = 0<br>_x = {${-b}|${2 * a}} = ${s}`, 'La dérivée est une fonction affine : isoler _x.'),
      QC(`Quel est le sens de variation de _f sur [0 ; ${s}] ?`, 'décroissante, car _f′ est négative', ['croissante, car _f′ est positive', 'croissante, car _f′ est négative', 'décroissante, car _f′ est positive'], `Pour _x < ${s}, ${affine(2 * a, b)} est négatif.`, 'Calculer _f′(0) pour trouver le signe de la dérivée.'),
      X('Déterminer le nombre de dizaines de commandes pour lequel le coût est minimal, puis ce coût.', (g) => [`_x = ${g(s)}`, `_f(${s}) = ${g(f(s))} dizaines d’euros`], `_f′ s’annule en ${s} en passant de − à + : c’est un minimum.<br>_f(${s}) = ${p}`, 'Le minimum est atteint quand la dérivée s’annule.')
    ]
  };
};

export const extremum: Theme = (c) => {
  const s = R(4, 9), a = pick([1, 2, 5]), P = 4 * s, f = (x: number) => a * x * (2 * s - x);
  return {
    i: `${c.lieu} dispose d’une bordure de ${P} m pour délimiter une zone rectangulaire. On note _x la largeur de la zone, en mètres. Le prix du revêtement de sol est de ${a} € par mètre carré. Le montant à payer est _f(_x) = ${trinome(-a, 2 * s * a, 0)}, pour _x dans [0 ; ${2 * s}].`,
    q: [
      N(`La largeur est de 2 m. Calculer la longueur de la zone.`, 2 * s - 2, `Largeur + longueur = {${P}|2} = ${2 * s}<br>${2 * s} − 2 = ${2 * s - 2}`, 'Le demi-périmètre est la somme de la largeur et de la longueur.', { unit: 'm' }),
      X('Calculer la dérivée de _f.', (g) => [`_f′(_x) = ${g(-2 * a)}_x + ${g(2 * s * a)}`], `La dérivée de −${a === 1 ? '' : a}_x² est −${2 * a}_x et celle de ${2 * s * a}_x est ${2 * s * a}.`, 'Dériver chaque terme séparément.'),
      N('Calculer la valeur de _x pour laquelle _f′(_x) = 0.', s, `−${2 * a}_x + ${2 * s * a} = 0<br>_x = ${s}`, 'Résoudre l’équation du premier degré.'),
      N('Calculer le montant maximal à prévoir pour le revêtement.', f(s), `_f(${s}) = ${a} × ${s} × ${s} = ${f(s)}`, 'Le maximum est atteint quand la dérivée s’annule.', { unit: '€' }),
      QC('Quelle est la forme de la zone d’aire maximale ?', `un carré de côté ${s} m`, [`un rectangle de ${s - 1} m sur ${s + 1} m`, `un carré de côté ${2 * s} m`, `un rectangle de ${s} m sur ${2 * s} m`], `La largeur est ${s} m et la longueur est ${2 * s} − ${s} = ${s} m.`, 'Calculer la longueur qui correspond à la largeur trouvée.')
    ]
  };
};

/* ---------- commerce et finance ---------- */
export const evolsucc: Theme = (c) => {
  const p = R(...c.a.prix) * 10, [t, s] = pick([[10, 20], [20, 10], [25, 20], [20, 25], [5, 20], [30, 10], [50, 20]]), g = rnd((1 + t / 100) * (1 - s / 100), 4), T = rnd((g - 1) * 100, 2);
  return {
    i: `${c.lieu} suit le prix d’un lot ${de(c.a.des)}. Ce prix, de ${p} € au départ, augmente de ${t} %, puis baisse de ${s} %.`,
    q: [
      N(`Calculer le prix après la hausse de ${t} %.`, rnd(p * (1 + t / 100), 2), `${p} × ${nf(1 + t / 100)} = ${nf(p * (1 + t / 100))}`, 'Multiplier par le coefficient de la hausse.', { unit: '€' }),
      X('Calculer le coefficient multiplicateur global.', (f) => [`${f(1 + t / 100)} × ${f(1 - s / 100)} = ${f(g)}`], `${nf(1 + t / 100)} × ${nf(1 - s / 100)} = ${nf(g)}`, 'Multiplier les deux coefficients successifs.'),
      N('Calculer le taux d’évolution global, en pourcentage. Une baisse s’écrit avec le signe −.', T, `${nf(g)} − 1 = ${nf(g - 1)}, soit ${nf(T)} %`, 'Taux global = coefficient global − 1.', { unit: '%' }),
      QC(`Une personne affirme que le prix a évolué de ${t - s > 0 ? '+' : '−'}${Math.abs(t - s)} %. Quelle est son erreur ?`, 'Les deux pourcentages ne s’appliquent pas au même prix', ['Il fallait ajouter les deux pourcentages', 'Il fallait diviser les deux pourcentages', 'Il fallait appliquer la baisse en premier'], `La baisse s’applique au prix déjà augmenté. Le taux global est de ${nf(T)} %.`, 'Chercher sur quel prix la baisse est calculée.'),
      N(`Calculer le taux d’évolution qui ramènerait le prix final au prix de départ, en pourcentage. Arrondir au dixième.`, rnd((1 / g - 1) * 100, 1), `{1|${nf(g)}} − 1 ${ou(1 / g - 1, 4)}, soit environ ${nf(rnd((1 / g - 1) * 100, 1))} %`, 'Le coefficient réciproque est l’inverse du coefficient global.', { unit: '%', round: 1 })
    ]
  };
};

export const couts: Theme = (c) => {
  const v = R(...c.b.prix), p = v + R(4, 9), n = R(15, 30) * 10, k = R(4, 9), F = (p - v) * k * 20, q = k * 20;
  return {
    i: `${c.vendeur} vend des lots ${de(c.b.des)}. Chaque lot lui coûte ${v} € et il est vendu ${p} €. Les coûts fixes du mois sont de ${nf(F)} €.`,
    q: [
      N(`Calculer la recette pour ${n} lots vendus.`, p * n, `${p} × ${n} = ${nf(p * n)}`, 'Recette = prix de vente × quantité vendue.', { unit: '€' }),
      N(`Calculer le coût total pour ${n} lots.`, v * n + F, `${v} × ${n} + ${nf(F)} = ${nf(v * n + F)}`, 'Ajouter les coûts fixes aux coûts qui dépendent de la quantité.', { unit: '€' }),
      X(`Calculer le résultat du mois pour ${n} lots.`, (f) => [`${f(p * n)} − ${f(v * n + F)} = ${f((p - v) * n - F)} €`], `Recette : ${nf(p * n)} €. Coût total : ${nf(v * n + F)} €.`, 'Résultat = recette − coût total. Un résultat négatif est une perte.'),
      N('Calculer le nombre de lots à vendre pour que la recette soit égale au coût total.', q, `${p}_x = ${v}_x + ${nf(F)}<br>${p - v}_x = ${nf(F)}<br>_x = ${q}`, 'Écrire l’égalité entre la recette et le coût total.'),
      N(`Calculer le coût moyen d’un lot pour ${n} lots, arrondi au centième.`, rnd(v + F / n, 2), `{${nf(v * n + F)}|${n}} ${ou(v + F / n)}`, 'Diviser le coût total par la quantité.', { unit: '€', round: 2 })
    ]
  };
};

/* ---------- statistique à deux variables ---------- */
const nuage = (c: Metier) => {
  const z = c.nuage, Y = z.X.map((x) => rnd(z.m * x + z.p + R(-z.d, z.d), 1)), n = Y.length;
  const mx = z.X.reduce((a, b) => a + b, 0) / n, my = Y.reduce((a, b) => a + b, 0) / n;
  const sxy = z.X.reduce((s, x, k) => s + (x - mx) * (Y[k] - my), 0), sxx = z.X.reduce((s, x) => s + (x - mx) ** 2, 0), syy = Y.reduce((s, y) => s + (y - my) ** 2, 0);
  const a = sxy / sxx, b = my - a * mx;
  return { ...z, Y, n, mx, my, a, b, r2: (sxy * sxy) / (sxx * syy) };
};
const figNuage = (z: ReturnType<typeof nuage>, droite: boolean): string => {
  const M = Math.max(...z.Y) * 1.1, sy = [0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500].find((p) => M / p <= 9)!, xm = Math.max(...z.X), sx = [1, 2, 5, 10, 20].find((p) => xm / p <= 9)!;
  const x1 = (Math.floor(xm / sx) + 1) * sx, y1 = Math.ceil(M / sy) * sy;
  return repere({ x0: 0, x1, y0: 0, y1, sx, sy, u: 26, xn: 'x', yn: 'y', pts: z.X.map((x, k) => [x, z.Y[k], '']), lines: droite ? [{ p: [[0, z.b], [x1, Math.min(y1, z.a * x1 + z.b)]] }] : [], ml: 44 }).html;
};
const donneesNuage = (z: ReturnType<typeof nuage>) => tableauQ([[`${z.x} : _x`, z.X], [`${z.y} : _y`, z.Y]]);

export const pointmoyen: Theme = (c) => {
  const z = nuage(c), n = R(1, z.n - 2);
  return {
    i: `On cherche s’il existe un lien entre deux grandeurs. Voici les relevés.${donneesNuage(z)}`,
    f: figNuage(z, false),
    q: [
      N(`Lire dans le tableau la valeur de _y pour _x = ${z.X[n]}.`, z.Y[n], `Sur la ligne ${z.X[n]}, on lit ${nf(z.Y[n])}.`, 'Chercher la bonne ligne du tableau.'),
      N('Calculer la moyenne des valeurs de _x, arrondie au centième.', rnd(z.mx, 2), `{${z.X.join(' + ')}|${z.n}} ${ou(z.mx)}`, 'Additionner les valeurs de _x, puis diviser par leur nombre.', { round: 2 }),
      X('Calculer les coordonnées du point moyen G, arrondies au centième.', (f) => [`_x<sub>G</sub> = ${f(rnd(z.mx, 2), { tol: 0.005 })}`, `_y<sub>G</sub> = ${f(rnd(z.my, 2), { tol: 0.005 })}`], `_x<sub>G</sub> ${ou(z.mx)} et _y<sub>G</sub> ${ou(z.my)}`, 'Les coordonnées de G sont les moyennes des deux lignes du tableau.'),
      QC('Comment décrire le nuage de points ?', 'Les points sont presque alignés : un ajustement affine est adapté', ['Les points sont dispersés sans ordre : aucun ajustement n’est adapté', 'Les points forment un cercle', 'Les points sont tous à la même hauteur'], 'Le nuage a une forme allongée, proche d’une droite qui monte.', 'Observer la forme générale du nuage.'),
      QC('Comment évoluent les deux grandeurs ?', 'Quand la première augmente, la deuxième augmente aussi', ['Quand la première augmente, la deuxième diminue', 'La deuxième ne change pas', 'Les deux grandeurs diminuent'], 'Le nuage monte de la gauche vers la droite.', 'Lire le nuage de la gauche vers la droite.')
    ]
  };
};

const coeffs = (z: ReturnType<typeof nuage>) => ({ a: rnd(z.a, 2), b: rnd(z.b, 1) });
export const ajust: Theme = (c) => {
  const z = nuage(c), { a, b } = coeffs(z), x = Math.max(...z.X) + pick([2, 4]), xi = (z.X[1] + z.X[2]) / 2, Y = rnd(a * (x + 2) + b, 2);
  return {
    i: `On cherche s’il existe un lien entre deux grandeurs. Voici les relevés.${donneesNuage(z)}La droite d’ajustement a pour équation _y = ${affine(a, b)}. Le coefficient de détermination est R² ≈ ${nf(rnd(z.r2, 3))}.`,
    f: figNuage(z, true),
    q: [
      N(`Calculer avec la droite d’ajustement une estimation de _y pour _x = ${nf(xi)}. Arrondir au dixième.`, rnd(a * xi + b, 1), `${nf(a)} × ${nf(xi)} ${signe(b)} ${ou(a * xi + b, 1)}`, 'Remplacer _x dans l’équation de la droite.', { round: 1 }),
      N(`Estimer avec cette droite ${c.nuage.prevoir} pour _x = ${x}. Arrondir au dixième.`, rnd(a * x + b, 1), `${nf(a)} × ${x} ${signe(b)} ${ou(a * x + b, 1)}`, 'Remplacer _x dans l’équation de la droite.', { unit: c.nuage.uy, round: 1 }),
      QC(`Comment nomme-t-on une estimation pour _x = ${x} ?`, 'une extrapolation, car la valeur est en dehors des données', ['une interpolation, car la valeur est entre les données', 'un point moyen', 'un coefficient directeur'], `Les données vont de ${z.X[0]} à ${z.X[z.n - 1]} : ${x} est en dehors.`, 'Comparer la valeur de _x aux valeurs du tableau.'),
      QC('Que montre la valeur de R² ?', 'L’ajustement est de bonne qualité, car R² est proche de 1', ['L’ajustement est mauvais, car R² est inférieur à 1', `La droite passe par ${nf(rnd(z.r2 * 100))} % des points`, 'Le coefficient directeur est presque égal à 1'], 'R² est compris entre 0 et 1. Plus il est proche de 1, plus la droite est proche des points.', 'R² mesure la qualité de l’ajustement.'),
      N(`Calculer la valeur de _x pour laquelle la droite donne _y = ${nf(Y)}. Arrondir à l’unité.`, x + 2, `_x = {${nf(Y)} ${signe(-b)}|${nf(a)}} ${ou((Y - b) / a, 0)}`, 'Résoudre l’équation du premier degré.', { round: 0 })
    ]
  };
};

export const tabajust: Theme = (c) => {
  const z = nuage(c), f = z.n + 1, feuille: (string | number)[][] = [[c.nuage.x, c.nuage.y], ...z.X.map((x, k) => [x, z.Y[k]])], x = Math.max(...z.X) + 2, px = `A2:A${f}`, py_ = `B2:B${f}`;
  const r = Math.sqrt(z.r2);
  return {
    i: `Les données sont dans le tableur : ${c.nuage.x.toLowerCase()} dans la colonne A, ${c.nuage.y.toLowerCase()} dans la colonne B, à partir de la ligne 2.`,
    q: [
      X('Calculer dans le tableur les coordonnées du point moyen, arrondies au centième.', (g) => [`Moyenne de _x : ${g(rnd(z.mx, 2), { tol: 0.005 })}`, `Moyenne de _y : ${g(rnd(z.my, 2), { tol: 0.005 })}`], `=MOYENNE(${px}) et =MOYENNE(${py_})`, 'Utiliser la fonction MOYENNE sur chaque colonne.', { feuille }),
      X('Déterminer dans le tableur l’équation de la droite d’ajustement. Arrondir les deux nombres au centième.', (g) => [`Coefficient directeur : ${g(rnd(z.a, 2), { tol: 0.005 })}`, `Ordonnée à l’origine : ${g(rnd(z.b, 2), { tol: 0.005 })}`], `=PENTE(${py_};${px}) et =ORDONNEE.ORIGINE(${py_};${px})`, 'Les fonctions PENTE et ORDONNEE.ORIGINE demandent d’abord les valeurs de _y, puis celles de _x.', { feuille }),
      N('Calculer dans le tableur le coefficient de détermination R², arrondi au millième.', rnd(z.r2, 3), `=COEFFICIENT.CORRELATION(${px};${py_})^2 ${ou(z.r2, 3)}`, 'R² est le carré du coefficient de corrélation.', { feuille, round: 3 }),
      N(`Calculer dans le tableur la valeur prévue pour _x = ${x}, arrondie au dixième.`, rnd(z.a * x + z.b, 1), `=PREVISION.LINEAIRE(${x};${py_};${px}) ${ou(z.a * x + z.b, 1)}`, 'PREVISION.LINEAIRE demande la valeur de _x, puis les _y connus, puis les _x connus.', { feuille, round: 1, unit: c.nuage.uy }),
      QC('Quelle formule donne le coefficient directeur de la droite d’ajustement ?', `=PENTE(${py_};${px})`, [`=PENTE(${px};${py_})`, `=ORDONNEE.ORIGINE(${py_};${px})`, `=COEFFICIENT.CORRELATION(${py_};${px})`], 'Les valeurs de _y (colonne B) sont données en premier.', 'Vérifier l’ordre des deux plages.')
    ]
  };
  void r;
};

/* ---------- trigonométrie et vecteurs ---------- */
export const trigoT: Theme = (c) => {
  const d = c.droit, [a, b, h] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), e = d.e, A = (Math.atan(a / b) * 180) / Math.PI, t = pick([25, 35, 40, 50]), L = R(5, 12) * e, s = (x: number) => (x * Math.PI) / 180;
  return {
    i: `${d.phrase} On note α l’angle opposé au côté « ${d.h} ». Premier cas : ${d.h} ${a * e} ${d.u}, ${d.b} ${b * e} ${d.u}, ${d.hyp} ${h * e} ${d.u}.`,
    f: rectangle(`${a * e}`, `${b * e}`, `${h * e}`).replace('</svg>', tt(246, 124, 'α', K[4]) + '</svg>'),
    q: [
      X('Écrire la tangente de l’angle α sous forme de fraction.', (f) => [`tan(α) = {${f(a * e)}|${f(b * e)}}`], `Côté opposé : ${a * e}. Côté adjacent : ${b * e}.`, 'tan(α) = {côté opposé|côté adjacent}'),
      N('Calculer la mesure de l’angle α, arrondie au degré.', rnd(A), `tan(α) = {${a * e}|${b * e}}, donc α ${ou(A, 0)}°`, 'Utiliser la touche tan⁻¹ (ou arctan).', { unit: '°', round: 0 }),
      QC('Quel rapport est égal à cos(α) ?', `{${b * e}|${h * e}}`, [`{${a * e}|${h * e}}`, `{${a * e}|${b * e}}`, `{${h * e}|${b * e}}`], 'cos(α) = {côté adjacent|hypoténuse}', 'L’hypoténuse est le côté opposé à l’angle droit.'),
      N(`Deuxième cas : ${d.hyp} ${L} ${d.u} et α = ${t}°. Calculer la ${d.h}, arrondie au dixième.`.replace('la écart', 'l’écart'), rnd(L * Math.sin(s(t)), 1), `${L} × sin(${t}°) ${ou(L * Math.sin(s(t)), 1)}`, 'Le côté cherché est opposé à l’angle et l’hypoténuse est connue.', { unit: d.u, round: 1 }),
      N(`Troisième cas : ${d.b} ${L} ${d.u} et α = ${t}°. Calculer la ${d.hyp}, arrondie au dixième.`, rnd(L / Math.cos(s(t)), 1), `{${L}|cos(${t}°)} ${ou(L / Math.cos(s(t)), 1)}`, 'Le côté adjacent est connu et l’hypoténuse est cherchée : utiliser le cosinus.', { unit: d.u, round: 1 })
    ]
  };
};

const cercle = (a: number, nom = 'M'): string => {
  const r = 66, x = 120 + r * Math.cos((a * Math.PI) / 180), y = 90 - r * Math.sin((a * Math.PI) / 180);
  return fg(
    182,
    `<circle cx="120" cy="90" r="${r}" fill="none" stroke="${K[0]}" stroke-width="2.4"/>` + fle(36, 90, 212, 90, 1, K[0], 2) + fle(120, 172, 120, 10, 1, K[0], 2) + ln(120, 90, x, y, K[1], 3) + ci(x, y, 4.5, K[2]) +
      tt(110, 104, 'O') + tt(196, 106, 'I') + tt(108, 22, 'J') + tt(x + (x < 120 ? -14 : 14), y + (y < 90 ? -5 : 15), nom, K[2]),
    'Cercle trigonométrique'
  );
};
const REM: Record<number, [string, string, number, number]> = { 30: ['{√3|2}', '{1|2}', 0.87, 0.5], 45: ['{√2|2}', '{√2|2}', 0.71, 0.71], 60: ['{1|2}', '{√3|2}', 0.5, 0.87] };
const PI_: Record<number, string> = { 30: '{π|6}', 45: '{π|4}', 60: '{π|3}', 90: '{π|2}', 120: '{2π|3}', 135: '{3π|4}', 150: '{5π|6}', 180: 'π' };
export const cercleT: Theme = (c) => {
  const a = pick([30, 45, 60]), b = pick([120, 135, 150]), t = R(2, 7) * 10 + pick([2, 5, 8]), s = (x: number) => (x * Math.PI) / 180, n = R(2, 5);
  return {
    i: `${c.roue} L’angle entre [OI] et [OM] est repéré dans le sens inverse des aiguilles d’une montre. Position 1 : ${a}°. Position 2 : ${b}°. Position 3 : ${t}°.`,
    f: cercle(a),
    q: [
      QC(`Quelle est la mesure en radians de l’angle de ${a}° ?`, PI_[a], [PI_[a === 30 ? 60 : 30], PI_[a === 45 ? 90 : 45], `{${a}|180}`], `${a}° = {${a} × π|180} = ${PI_[a]}`, '180° correspondent à π radians.'),
      QC(`Quelle est la valeur exacte du cosinus de l’angle de ${a}° ?`, REM[a][0], [a === 45 ? '{1|2}' : REM[a][1], a === 45 ? '{√3|2}' : '{√2|2}', '1'], `cos(${a}°) = ${REM[a][0]}`, 'Le cosinus est l’abscisse du point M.'),
      X('Calculer les coordonnées de M dans la position 3, arrondies au centième.', (f) => [`cos(${t}°) ≈ ${f(rnd(Math.cos(s(t)), 2))}`, `sin(${t}°) ≈ ${f(rnd(Math.sin(s(t)), 2))}`], 'L’abscisse de M est le cosinus et son ordonnée est le sinus.', 'L’abscisse de M est le cosinus de l’angle.'),
      QC(`Dans la position 2, quel est le signe du cosinus et du sinus ?`, 'cosinus négatif, sinus positif', ['cosinus positif, sinus positif', 'cosinus positif, sinus négatif', 'cosinus négatif, sinus négatif'], `Entre 90° et 180°, le point M est en haut à gauche du cercle.`, 'Placer le point sur le cercle, puis lire ses coordonnées.'),
      N(`À partir de la position 1, l’objet fait ${n} tours complets dans le même sens. Calculer la mesure totale de l’angle parcouru depuis I, en degrés.`, a + 360 * n, `${a} + ${n} × 360 = ${nf(a + 360 * n)}. Le point M revient à la même position.`, 'Un tour complet mesure 360°.', { unit: '°' })
    ]
  };
};

export const vecteursT: Theme = (c) => {
  const A = [R(-4, 2), R(-3, 2)], [p, q, h] = pick([[3, 4, 5], [6, 8, 10], [4, 3, 5], [8, 6, 10], [5, 12, 13]]), B = [A[0] + p, A[1] + q], k = R(2, 4), w = [R(-3, 3), R(1, 5)];
  const P = (z: number[]) => `(${nf(z[0])} ; ${nf(z[1])})`, m = c.trajet.mobile;
  return {
    i: `${c.trajet.phrase} ${maj(m)} va du point A${P(A)} au point B${P(B)}, puis effectue un déplacement de vecteur <span class="vec">w</span>${P(w)} jusqu’au point C.`,
    q: [
      X('Calculer les coordonnées du vecteur <span class="vec">AB</span>.', (f) => [`_x<sub>B</sub> − _x<sub>A</sub> = ${f(p)}`, `_y<sub>B</sub> − _y<sub>A</sub> = ${f(q)}`], `${nf(B[0])} − (${nf(A[0])}) = ${p}<br>${nf(B[1])} − (${nf(A[1])}) = ${q}`, 'Soustraire les coordonnées du départ à celles de l’arrivée.'),
      N('Calculer la norme du vecteur <span class="vec">AB</span>, c’est-à-dire la distance parcourue entre A et B.', h, `√(${p}² + ${q}²) = √${p * p + q * q} = ${h}`, 'Norme = √(_x² + _y²).', { unit: 'm' }),
      X('Calculer les coordonnées du point C.', (f) => [`_x<sub>C</sub> = ${f(B[0] + w[0])}`, `_y<sub>C</sub> = ${f(B[1] + w[1])}`], `${nf(B[0])} + (${nf(w[0])}) = ${nf(B[0] + w[0])}<br>${nf(B[1])} + (${nf(w[1])}) = ${nf(B[1] + w[1])}`, 'Ajouter les coordonnées du vecteur à celles du point B.'),
      QC(`Lequel de ces vecteurs est colinéaire à <span class="vec">AB</span> ?`, `(${k * p} ; ${k * q})`, [`(${k * p} ; ${k * q + 1})`, `(${p + k} ; ${q + k})`, `(${k * q} ; ${-k * p})`.replace('-', '−')], `(${k * p} ; ${k * q}) = ${k} × (${p} ; ${q})`, 'Deux vecteurs colinéaires ont des coordonnées proportionnelles.'),
      X('Calculer les coordonnées du vecteur <span class="vec">AC</span>, le déplacement total.', (f) => [`(${f(p + w[0])} ; ${f(q + w[1])})`], `${p} + (${nf(w[0])}) = ${nf(p + w[0])}<br>${q} + ${w[1]} = ${q + w[1]}`, 'Relation de Chasles : ajouter les coordonnées des deux vecteurs.')
    ]
  };
};

/* ---------- espace ---------- */
export const sections: Theme = (c) => {
  const P = c.pave, Y = c.cylindre, L = R(...P.L), l = R(...P.l), h = R(...P.h), D = 2 * R(Math.ceil(Y.d[0] / 2), Math.floor(Y.d[1] / 2)), H = R(...Y.h);
  return {
    i: `${P.t} de longueur ${L} cm, de largeur ${l} cm et de hauteur ${h} cm.<br>${Y.t} de diamètre ${D} cm et de hauteur ${H} cm. On coupe chaque solide par un plan.`,
    q: [
      QC('Quelle est la section du cylindre par un plan parallèle à sa base ?', 'un disque', ['un rectangle', 'un triangle', 'un ovale'], `La section a les mêmes dimensions que la base : un disque de diamètre ${D} cm.`, 'Imaginer une tranche horizontale.'),
      N('Le plan de coupe contient l’axe du cylindre. Calculer l’aire de la section.', D * H, `La section est un rectangle de ${D} cm sur ${H} cm : ${D} × ${H} = ${nf(D * H)}`, 'La section est un rectangle : sa largeur est le diamètre.', { unit: 'cm²' }),
      N('Le plan de coupe du pavé est parallèle à la base. Calculer l’aire de la section.', L * l, `${L} × ${l} = ${nf(L * l)}`, 'La section a les mêmes dimensions que la base.', { unit: 'cm²' }),
      N('Calculer la longueur de la diagonale de la base du pavé, arrondie au dixième.', rnd(Math.hypot(L, l), 1), `√(${L}² + ${l}²) = √${nf(L * L + l * l)} ${ou(Math.hypot(L, l), 1)}`, 'Utiliser le théorème de Pythagore dans la base.', { unit: 'cm', round: 1 }),
      N('Le plan de coupe du pavé est vertical et contient une diagonale de la base. Calculer l’aire de la section, arrondie à l’unité.', rnd(Math.hypot(L, l) * h), `Diagonale ≈ ${nf(rnd(Math.hypot(L, l), 2))} cm<br>√${nf(L * L + l * l)} × ${h} ${ou(Math.hypot(L, l) * h, 0)}`, 'La section est un rectangle : une diagonale de la base × la hauteur.', { unit: 'cm²', round: 0 })
    ]
  };
};

export const agrandir: Theme = (c) => {
  const P = c.pave, k = pick([0.5, 2, 1.5, 3]), L = 2 * R(Math.ceil(P.L[0] / 2), Math.floor(P.L[1] / 2)), l = 2 * R(Math.ceil(P.l[0] / 2), Math.floor(P.l[1] / 2)), h = 2 * R(Math.ceil(P.h[0] / 2), Math.floor(P.h[1] / 2)), V = L * l * h;
  return {
    i: `${P.t} de longueur ${L} cm, de largeur ${l} cm et de hauteur ${h} cm. Un deuxième modèle est obtenu en multipliant toutes les longueurs par ${nf(k)}.`,
    q: [
      N('Calculer la longueur du deuxième modèle.', L * k, `${L} × ${nf(k)} = ${nf(L * k)}`, 'Multiplier par le rapport.', { unit: 'cm' }),
      N('Par quel nombre l’aire de la base est-elle multipliée ?', k * k, `${nf(k)}² = ${nf(k * k)}`, 'Les aires sont multipliées par le carré du rapport.'),
      N('Par quel nombre le volume est-il multiplié ?', k ** 3, `${nf(k)}³ = ${nf(k ** 3)}`, 'Les volumes sont multipliés par le cube du rapport.'),
      N('Calculer le volume du deuxième modèle.', rnd(V * k ** 3, 2), `${L} × ${l} × ${h} = ${nf(V)}<br>${nf(V)} × ${nf(k ** 3)} = ${nf(V * k ** 3)}`, 'Calculer le volume du premier modèle, puis le multiplier par le cube du rapport.', { unit: 'cm³' }),
      QC(`Une personne affirme que le volume est multiplié par ${nf(k)}, comme les longueurs. Comment corriger ?`, `Le volume est multiplié par ${nf(k)} × ${nf(k)} × ${nf(k)}`, [`Le volume est multiplié par 3 × ${nf(k)}`, `Le volume est multiplié par ${nf(k)} × ${nf(k)}`, 'Le volume ne change pas'], 'Les trois dimensions sont multipliées par le même nombre.', 'Compter les dimensions multipliées.')
    ]
  };
};

/* ---------- Python ---------- */
export const pyfonc: Theme = (c) => {
  const s = c.service, f = R(...s.f), v = R(...s.v), n = R(3, 10), m = R(11, 20);
  return {
    i: `${s.un} coûte ${f} € ${s.fixe}, puis ${v} € ${s.par}. Cette fonction Python calcule le prix à payer pour x ${s.u}.${py('def prix(x):', `    p = ${v} * x + ${f}`, '    return p')}`,
    q: [
      N(`Donner la valeur renvoyée par prix(${n}).`, v * n + f, `${v} × ${n} + ${f} = ${v * n + f}`, `Remplacer x par ${n} dans le calcul.`),
      QC('Quel est le rôle de la ligne « return p » ?', 'Renvoyer le résultat calculé par la fonction', ['Afficher le nom de la fonction', 'Recommencer le calcul', 'Demander une valeur au clavier'], 'La valeur renvoyée peut ensuite être affichée ou utilisée dans un autre calcul.', 'Traduire le mot anglais « return ».'),
      N(`Donner le résultat de prix(${n + 2}) - prix(${n}).`, 2 * v, `${v * (n + 2) + f} − ${v * n + f} = ${2 * v}`, 'Calculer les deux valeurs renvoyées, puis leur différence.'),
      N(`La fonction renvoie ${v * m + f}. Donner la valeur de x.`, m, `${v}_x + ${f} = ${v * m + f}<br>_x = ${m}`, 'Résoudre l’équation du premier degré.'),
      QC(`La part fixe devient ${f + 5} €. Quelle ligne faut-il modifier ?`, `p = ${v} &#42; x + ${f + 5}`, [`p = ${v + 5} &#42; x + ${f}`, `p = ${f + 5} &#42; x + ${v}`, `p = ${v} &#42; (x + ${f + 5})`], 'La part fixe est ajoutée une seule fois.', 'Repérer la part fixe dans la formule.')
    ]
  };
};

export const pyliste: Theme = (c) => {
  const r = c.rythme, L = Array.from({ length: 5 }, () => R(r.u1[0], r.u1[1] + 4 * r.r[1])), s = L.reduce((a, b) => a + b, 0), k = R(1, 3), sE = Math.round(s / 5) + 1, q = L.filter((z) => z > sE).length;
  return {
    i: `On relève ${r.nom}${enU(r.u)} pendant cinq relevés. Les valeurs sont rangées dans une liste Python.${py(`valeurs = [${L.join(', ')}]`, 'total = 0', 'for v in valeurs:', '    total = total + v', 'print(total)')}`,
    q: [
      N(`Donner la valeur de valeurs[${k}].`, L[k], `La numérotation commence à 0 : valeurs[0] = ${L[0]}, donc valeurs[${k}] = ${L[k]}.`, 'En Python, le premier élément d’une liste a le numéro 0.'),
      N('Donner la valeur de len(valeurs).', 5, 'La fonction len donne le nombre d’éléments de la liste.', 'Compter les éléments de la liste.'),
      N('Donner le nombre affiché par le programme.', s, `${L.join(' + ')} = ${s}`, 'La boucle ajoute tous les éléments de la liste.'),
      QC('Quelle instruction affiche la moyenne des valeurs ?', 'print(total / len(valeurs))', ['print(total &#42; len(valeurs))', 'print(total - len(valeurs))', 'print(len(valeurs) / total)'], `La moyenne est la somme divisée par le nombre d’éléments : ${nf(s / 5)}.`, 'Rappeler la définition de la moyenne.'),
      N(`On remplace la ligne décalée par : if v > ${sE}: total = total + 1. Donner le nombre affiché.`, q, `Le programme compte les valeurs strictement supérieures à ${sE} : il y en a ${q}.`, 'Le programme ajoute 1 à chaque fois que la condition est vraie.')
    ]
  };
};
void C;
void eur;
void pc;
