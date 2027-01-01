/** Situations de filière des chapitres de Terminale. */
import { R, pick } from '../../engine/random';
import { nf, rnd } from '../../engine/format';
import { repere } from '../../engine/svg';
import { py } from '../notions/nouvelles';
import { N, QC, X, affine, eur, maj, ou, pc, signe, tableauQ, type Theme } from './outils';
import type { Metier } from './metiers';

const D1 = (v: number, d = 2) => rnd(v, d);

/* ---------- suites géométriques ---------- */
const geo = (c: Metier) => {
  const g = c.croissance, v = pick(g.v), t = pick(g.t), q = D1(1 + t / 100, 4), u = (n: number) => v * q ** (n - 1);
  return { g, v, t, q, u, i: `${g.phrase(nf(v), pc(t))} On note u~n ${g.nom} ${g.pendant} _n.` };
};
export const geoReco: Theme = (c) => {
  const { g, v, t, q, u, i } = geo(c), b = c.baisse, w = pick(b.v), s = pick(b.t);
  return {
    i: `${i}<br>Deuxième situation : ${b.phrase(nf(w), pc(s)).replace(/^./, (z) => z.toLowerCase())}`,
    q: [
      N(`Calculer le nombre par lequel on multiplie chaque terme de la suite (u~n) pour obtenir le suivant.`, q, `1 + {${t}|100} = ${nf(q)}. C’est la raison de la suite géométrique.`, 'Une augmentation en pourcentage correspond à une multiplication.'),
      N('Calculer u~2.', D1(u(2)), `${nf(v)} × ${nf(q)} = ${nf(D1(u(2)))}`, 'Multiplier le premier terme par la raison.'),
      QC('Quelle relation lie deux termes consécutifs de la suite (u~n) ?', `u~[_n + 1] = ${nf(q)} × u~n`, [`u~[_n + 1] = u~n + ${nf(q)}`, `u~[_n + 1] = u~n + ${t}`, `u~[_n + 1] = ${nf(t / 100)} × u~n`], 'Pour passer d’un terme au suivant, on multiplie toujours par la raison.', 'Chercher l’opération répétée.'),
      N(`Calculer le coefficient multiplicateur de la baisse annuelle décrite dans la deuxième situation.`, D1(1 - s / 100, 4), `1 − {${s}|100} = ${nf(1 - s / 100)}. C’est une raison comprise entre 0 et 1.`, 'Pour une baisse, soustraire le taux à 1.'),
      X(`Deuxième situation : calculer ${b.nom} après un an, puis après deux ans.`, (f) => [`Après un an : ${f(D1(w * (1 - s / 100)))} €`, `Après deux ans : ${f(D1(w * (1 - s / 100) ** 2))} €`], `${nf(w)} × ${nf(1 - s / 100)} = ${nf(w * (1 - s / 100))}<br>${nf(w * (1 - s / 100))} × ${nf(1 - s / 100)} = ${nf(w * (1 - s / 100) ** 2)}`, 'Multiplier deux fois par le même coefficient.')
    ]
  };
  void g;
};
export const geoTerme: Theme = (c) => {
  const { g, v, q, u, i } = geo(c), n = R(5, 8), b = c.baisse, w = pick(b.v), s = pick(b.t), k = D1(1 - s / 100, 4), m = R(3, 6);
  return {
    i: `${i}<br>Deuxième situation : ${b.phrase(nf(w), pc(s)).replace(/^./, (z) => z.toLowerCase())}`,
    q: [
      QC('Quelle est l’expression de u~n en fonction de _n ?', `u~n = ${nf(v)} × ${nf(q)}^{_n − 1}`, [`u~n = ${nf(v)} × ${nf(q)}^{_n}`, `u~n = ${nf(v)} + (_n − 1) × ${nf(q)}`, `u~n = ${nf(q)} × ${nf(v)}^{_n − 1}`], 'Pour une suite géométrique : u~n = u~1 × _q^{_n − 1}.', 'Le premier terme a pour rang 1 : il n’est multiplié aucune fois.'),
      N(`Calculer ${g.nom} ${g.pendant} ${n}. Arrondir à l’unité.`, D1(u(n), 0), `u~${n} = ${nf(v)} × ${nf(q)}^{${n - 1}} ${ou(u(n), 0)}`, `Entre le rang 1 et le rang ${n}, on multiplie ${n - 1} fois par la raison.`, { unit: g.u, round: 0 }),
      N(`Calculer ${b.nom} au bout de ${m} ans. Arrondir à l’unité.`, D1(w * k ** m, 0), `${nf(w)} × ${nf(k)}^{${m}} ${ou(w * k ** m, 0)}`, `Multiplier ${m} fois par le coefficient de la baisse.`, { unit: '€', round: 0 }),
      QC('Comment varient les deux quantités ?', 'La première augmente, car sa raison est supérieure à 1, et la deuxième diminue, car sa raison est comprise entre 0 et 1', ['Les deux augmentent, car leurs raisons sont positives', 'La première diminue et la deuxième augmente', 'Les deux diminuent, car on applique des pourcentages'], `Les raisons sont ${nf(q)} et ${nf(k)}.`, 'Comparer chaque raison à 1.'),
      N(`À partir de quel rang u~n dépasse-t-il ${nf(D1(u(n) * 1.001, 0) + 1)} ?`, n + 1, `u~${n} ${ou(u(n), 0)} et u~${n + 1} ${ou(u(n + 1), 0)}. Le premier rang qui convient est ${n + 1}.`, 'Calculer les termes un par un, au tableur par exemple, jusqu’à dépasser la valeur.')
    ]
  };
};
export const geoSomme: Theme = (c) => {
  const { g, v, q, u, i } = geo(c), n = pick([5, 6, 8]), S = (k: number) => (v * (1 - q ** k)) / (1 - q);
  let seuil = 1;
  const V = 2 * v;
  while (u(seuil) <= V) seuil++;
  return {
    i: `${i} On note S la somme des ${n} premiers termes.`,
    q: [
      QC('Quelle formule donne la somme S ?', `${nf(v)} × {1 − ${nf(q)}^{${n}}|1 − ${nf(q)}}`, [`${nf(v)} × {1 − ${nf(q)}^{${n - 1}}|1 − ${nf(q)}}`, `${n} × ${nf(v)} × ${nf(q)}`, `{${n} × (${nf(v)} + ${nf(q)})|2}`], `S = u~1 × {1 − _q^{_n}|1 − _q}, avec ${n} termes.`, 'L’exposant est le nombre de termes de la somme.'),
      N(`Calculer S, arrondie à l’unité.`, D1(S(n), 0), `${nf(v)} × {1 − ${nf(q)}^{${n}}|1 − ${nf(q)}} ${ou(S(n), 0)}`, 'Calculer d’abord la puissance, puis la fraction.', { round: 0 }),
      QC('Que représente S dans cette situation ?', `Le total sur les ${n} premiers relevés`, [`La quantité au rang ${n}`, 'L’augmentation moyenne', 'La raison de la suite'], 'Une somme de termes donne un total cumulé.', 'Distinguer un terme et une somme de termes.'),
      N(`Déterminer le premier rang pour lequel u~n dépasse le double de la quantité de départ.`, seuil, `u~${seuil - 1} ${ou(u(seuil - 1), 0)} et u~${seuil} ${ou(u(seuil), 0)}. Le double de ${nf(v)} est ${nf(V)}.`, 'Calculer les termes successifs jusqu’à dépasser la valeur cherchée.'),
      N(`Calculer la somme des termes du rang ${n + 1} au rang ${n + 3}. Arrondir à l’unité.`, D1(S(n + 3) - S(n), 0), `Somme des ${n + 3} premiers termes − somme des ${n} premiers termes ${ou(S(n + 3) - S(n), 0)}`, 'Soustraire deux sommes, ou additionner les trois termes.', { round: 0 })
    ]
  };
  void g;
};

/* ---------- exponentielles et logarithme ---------- */
export const expoT: Theme = (c) => {
  const b = c.baisse, w = pick(b.v), s = pick(b.t), q = D1(1 - s / 100, 4), x = pick([1.5, 2.5, 3.5]), f = (z: number) => w * q ** z, g = c.croissance, t = pick(g.t);
  return {
    i: `${b.phrase(nf(w), pc(s))} La fonction _f définie sur [0 ; 10] par _f(_x) = ${nf(w)} × ${nf(q)}^{_x} donne ${b.nom}, en euros, au bout de _x années.`,
    q: [
      N('Calculer _f(0).', w, `${nf(q)}^{0} = 1, donc _f(0) = ${nf(w)}. C’est la valeur de départ.`, 'Un nombre non nul à la puissance 0 est égal à 1.', { unit: '€' }),
      N(`Calculer _f(${nf(x)}), arrondi à l’unité.`, D1(f(x), 0), `${nf(w)} × ${nf(q)}^{${nf(x)}} ${ou(f(x), 0)}`, `La durée en années est l’exposant : ${nf(x)}.`, { unit: '€', round: 0 }),
      QC('Quel est le sens de variation de _f ?', `décroissante, car ${nf(q)} est compris entre 0 et 1`, [`croissante, car ${nf(w)} est positif`, `croissante, car ${nf(q)} est positif`, `décroissante, car ${nf(w)} est supérieur à 1`], `La fonction _x ↦ ${nf(q)}^{_x} est décroissante et ${nf(w)} est positif.`, `Comparer ${nf(q)} à 1.`),
      N(`Le taux mensuel équivalent correspond à l’exposant {1|12}. Calculer ${nf(q)}<sup>{1|12}</sup>, arrondi à 0,0001 près.`, D1(q ** (1 / 12), 4), `${nf(q)}<sup>{1|12}</sup> ${ou(q ** (1 / 12), 4)}`, 'Saisir l’exposant 1/12 entre parenthèses.', { round: 4 }),
      QC(`Une quantité augmente de ${t} % par an. Quelle fonction modélise cette évolution à partir de 100 ?`, `_g(_x) = 100 × ${nf(1 + t / 100)}^{_x}`, [`_g(_x) = 100 × ${nf(t / 100)}^{_x}`, `_g(_x) = 100 + ${nf(1 + t / 100)}_x`, `_g(_x) = ${nf(1 + t / 100)} × 100^{_x}`], 'La base de l’exponentielle est le coefficient multiplicateur annuel.', 'Chercher le coefficient multiplicateur.')
    ]
  };
};
export const logT: Theme = (c) => {
  const a = pick([2, 3, 4, 5, 7]), n = R(3, 6), A = a * 10 ** n, e = -c.infime.e, k = pick([2, 3]), h = D1(Math.log10(a), 2);
  return {
    i: `${maj(c.infime.t.charAt(0).toLowerCase() + c.infime.t.slice(1))} ${a} × 10^{${c.infime.e}} ${c.infime.u}. Pour comparer des quantités très différentes, on utilise le logarithme décimal. On donne log(${a}) ≈ ${nf(h)}.`,
    q: [
      N(`Calculer log(10^{${n}}).`, n, `log(10^{${n}}) = ${n}`, 'Le logarithme décimal donne l’exposant de la puissance de 10.'),
      N(`Calculer log(${nf(A)}) à partir de la valeur donnée, arrondi au centième.`, D1(h + n, 2), `log(${a} × 10^{${n}}) = log(${a}) + ${n} ≈ ${nf(h)} + ${n} = ${nf(h + n)}`, 'log(_a × _b) = log(_a) + log(_b)', { round: 2 }),
      N(`Calculer log(${a} × 10^{${c.infime.e}}) à partir de la valeur donnée, arrondi au centième.`, D1(h - e, 2), `${nf(h)} − ${e} = ${nf(h - e)}`, `log(10^{${c.infime.e}}) = ${nf(c.infime.e)}`, { round: 2 }),
      QC(`Quelle expression est égale à log(${a}^{${k}}) ?`, `${k} × log(${a})`, [`log(${a}) + ${k}`, `log(${a}) × log(${k})`, `log(${a * k})`], `log(_a^{_n}) = _n × log(_a). Ici, le résultat est proche de ${nf(D1(k * Math.log10(a), 2))}.`, 'Une puissance est un produit répété.'),
      N(`Résoudre log(_x) = ${n - 1}.`, 10 ** (n - 1), `_x = 10^{${n - 1}} = ${nf(10 ** (n - 1))}`, 'La fonction _x ↦ 10^{_x} annule l’effet du logarithme décimal.')
    ]
  };
};
export const expineq: Theme = (c) => {
  const g = c.croissance, v = pick(g.v), t = pick(g.t), q = D1(1 + t / 100, 4), k = pick([2, 3]), X0 = Math.log10(k) / Math.log10(q), b = c.baisse, w = pick(b.v), s = pick(b.t), r = D1(1 - s / 100, 4), X1 = Math.log10(0.5) / Math.log10(r);
  return {
    i: `${g.phrase(nf(v), pc(t))} Après _x ${g.rang}s, la quantité est ${nf(v)} × ${nf(q)}^{_x}.<br>${b.phrase(nf(w), pc(s))} Après _x ${b.apres}, la valeur est ${nf(w)} × ${nf(r)}^{_x}.`,
    q: [
      QC(`Quelle équation traduit la question « Quand la quantité est-elle multipliée par ${k} ? »`, `${nf(q)}^{_x} = ${k}`, [`${nf(q)}_x = ${k}`, `_x^{${nf(q)}} = ${k}`, `${nf(q)}^{_x} = ${nf(k * v)}`], `${nf(v)} × ${nf(q)}^{_x} = ${nf(k * v)} équivaut à ${nf(q)}^{_x} = ${k}.`, `Diviser les deux membres par ${nf(v)}.`),
      N(`Résoudre ${nf(q)}^{_x} = ${k}. Arrondir au dixième.`, D1(X0, 1), `_x = {log(${k})|log(${nf(q)})} ${ou(X0, 1)}`, 'Appliquer le logarithme aux deux membres : log(_a^{_x}) = _x × log(_a).', { round: 1 }),
      N(`Après combien de ${g.rang}s entières la quantité dépasse-t-elle ${k} fois la quantité de départ ?`, Math.ceil(X0), `_x > {log(${k})|log(${nf(q)})} ${ou(X0, 1)} : le premier entier qui convient est ${Math.ceil(X0)}.`, 'Résoudre l’inéquation, puis prendre le premier entier qui convient.'),
      N(`Deuxième situation : résoudre ${nf(r)}^{_x} = 0,5. Arrondir au dixième.`, D1(X1, 1), `_x = {log(0,5)|log(${nf(r)})} ${ou(X1, 1)}`, 'Appliquer le logarithme aux deux membres.', { round: 1 }),
      QC(`Pourquoi l’inéquation ${nf(r)}^{_x} < 0,5 devient-elle _x > {log(0,5)|log(${nf(r)})} ?`, `log(${nf(r)}) est négatif, donc diviser change le sens de l’inégalité`, ['log(0,5) est positif, donc diviser change le sens de l’inégalité', 'Le logarithme change toujours le sens de l’inégalité', 'Une puissance change le sens de l’inégalité'], `Le logarithme d’un nombre compris entre 0 et 1 est négatif : log(${nf(r)}) ≈ ${nf(D1(Math.log10(r), 3))}.`, `Chercher le signe de log(${nf(r)}).`)
    ]
  };
};

/* ---------- dérivation, degré 3 ---------- */
const cub = (a: number, b: number, k: number, d: number) => {
  const t = (v: number, x: string, tete = false) => (v === 0 ? '' : (tete ? (v < 0 ? '−' : '') : v < 0 ? ' − ' : ' + ') + (Math.abs(v) === 1 && x ? '' : nf(Math.abs(v))) + x);
  return t(a, '_x³', true) + t(b, '_x²') + t(k, '_x') + t(d, '');
};
const benef3 = () => {
  const p = R(1, 3), q = p + 2 * R(1, 2), d = R(2, 15) + p ** 3 - (3 * (p + q) * p * p) / 2 + 3 * p * q * p;
  // f' = −3(x − p)(x − q) ; (p + q) pair pour des coefficients entiers
  const f = (x: number) => -(x ** 3) + (3 * (p + q) * x * x) / 2 - 3 * p * q * x + d, der = (x: number) => -3 * x * x + 3 * (p + q) * x - 3 * p * q;
  return { p, q, d, f, der, ex: cub(-1, (3 * (p + q)) / 2, -3 * p * q, d), ed: cub(0, -3, 3 * (p + q), -3 * p * q).replace(/^ − /, '−').replace(/^ \+ /, '') };
};
const intro3 = (c: Metier, ex: string, M: number) => `${c.vendeur} étudie son activité pendant une période de ${M} semaines. Le bénéfice, en centaines d’euros, est modélisé par la fonction _f définie sur [0 ; ${M}] par _f(_x) = ${ex}, où _x est le temps en semaines.`;
export const deriv3: Theme = (c) => {
  const z = benef3(), M = z.q + 2, x = R(1, M - 1), x2 = z.q + 1;
  return {
    i: intro3(c, z.ex, M),
    q: [
      N(`Calculer _f(${x}).`, z.f(x), `_f(${x}) = −${x}³ + ${(3 * (z.p + z.q)) / 2} × ${x}² − ${3 * z.p * z.q} × ${x} + ${z.d} = ${nf(z.f(x))}`, 'Calculer d’abord le cube et le carré.'),
      QC('Quelle est la dérivée de la fonction _x ↦ _x³ ?', '_x ↦ 3_x²', ['_x ↦ 3_x', '_x ↦ _x²', '_x ↦ 2_x³'], 'La dérivée de _x³ est 3_x².', 'L’exposant passe devant et diminue de 1.'),
      X('Compléter l’expression de la fonction dérivée.', (g) => [`_f′(_x) = ${g(-3)}_x² + ${g(3 * (z.p + z.q))}_x + ${g(-3 * z.p * z.q)}`], `_f′(_x) = ${z.ed}`, 'Dériver chaque terme séparément.'),
      N(`Calculer _f′(${x2}).`, z.der(x2), `_f′(${x2}) = ${z.ed.replace(/_x²/, ` × ${x2}²`).replace(/_x/, ` × ${x2}`)} = ${nf(z.der(x2))}`, 'Calculer d’abord l’expression de la dérivée.'),
      QC(`Que montre le signe de _f′(${x2}) ?`, `Après ${x2} semaines, le bénéfice diminue`, [`Après ${x2} semaines, le bénéfice augmente`, `Après ${x2} semaines, le bénéfice est nul`, `Après ${x2} semaines, le bénéfice est maximal`], `_f′(${x2}) = ${nf(z.der(x2))} est négatif : la fonction est décroissante autour de ${x2}.`, 'Une dérivée négative correspond à une fonction décroissante.')
    ]
  };
};
export const varia3: Theme = (c) => {
  const z = benef3(), M = z.q + 2;
  return {
    i: `${intro3(c, z.ex, M)} Sa dérivée est _f′(_x) = ${z.ed}.`,
    q: [
      N(`Calculer _f′(${z.p}).`, 0, `−3 × ${z.p ** 2} + ${3 * (z.p + z.q)} × ${z.p} − ${3 * z.p * z.q} = 0`, `Remplacer _x par ${z.p} dans l’expression de la dérivée.`),
      X('Résoudre _f′(_x) = 0.', (g) => [`Plus petite solution : ${g(z.p)}`, `Plus grande solution : ${g(z.q)}`], `_f′(_x) = −3(_x − ${z.p})(_x − ${z.q}), qui s’annule en ${z.p} et en ${z.q}.`, 'Chercher les racines du polynôme de degré 2.'),
      QC('Sur quel intervalle la fonction _f est-elle croissante ?', `[${z.p} ; ${z.q}]`, [`[0 ; ${z.p}]`, `[${z.q} ; ${M}]`, `[0 ; ${M}]`], `Le coefficient de _x² dans _f′ est négatif : _f′ est positive entre ses racines.`, 'Chercher où la dérivée est positive.'),
      X('Compléter les images utiles pour le tableau de variations.', (g) => [`_f(0) = ${g(z.f(0))}`, `_f(${z.p}) = ${g(z.f(z.p))}`, `_f(${z.q}) = ${g(z.f(z.q))}`], `_f(0) = ${nf(z.f(0))} ; _f(${z.p}) = ${nf(z.f(z.p))} ; _f(${z.q}) = ${nf(z.f(z.q))}`, 'Remplacer _x dans l’expression de _f, et non de _f′.'),
      QC(`Que se passe-t-il pour _x = ${z.q} ?`, 'La courbe passe par un maximum local', ['La courbe passe par un minimum local', 'La courbe coupe l’axe des abscisses', 'La courbe commence à monter'], `_f′ s’annule en passant de + à − : la fonction cesse d’augmenter, puis diminue.`, `Regarder le signe de la dérivée avant et après ${z.q}.`)
    ]
  };
};
export const extremum3: Theme = (c) => {
  const k = pick([1, 2, 3]), a = 6 * k, s = a / 6, V = (x: number) => x * (a - 2 * x) ** 2;
  return {
    i: `${c.lieu} veut fabriquer une boîte sans couvercle à partir d’une feuille carrée de ${a} dm de côté. On découpe un carré de côté _x dans chaque coin, puis on plie les bords. Le volume de la boîte, en décimètres cubes, est _V(_x) = ${cub(4, -4 * a, a * a, 0)}, pour _x dans [0 ; ${a / 2}].`,
    q: [
      N(`Calculer le côté du fond de la boîte pour _x = 0,5.`, a - 1, `${a} − 2 × 0,5 = ${a - 1}`, 'On retire deux fois _x au côté de la feuille.', { unit: 'dm' }),
      N(`Calculer le volume de la boîte pour _x = 0,5.`, D1(V(0.5), 3), `0,5 × ${a - 1}² = ${nf(V(0.5))}`, 'Volume = hauteur × aire du fond.', { unit: 'dm³' }),
      X('Compléter l’expression de la dérivée.', (g) => [`_V′(_x) = ${g(12)}_x² − ${g(8 * a)}_x + ${g(a * a)}`], `3 × 4 = 12 ; 2 × ${4 * a} = ${8 * a} ; la dérivée de ${a * a}_x est ${a * a}.`, 'Dériver chaque terme séparément.'),
      N(`La dérivée s’annule pour _x = ${nf(s)} et pour _x = ${a / 2}. Calculer le volume maximal de la boîte.`, D1(V(s), 3), `Pour _x = ${a / 2}, le volume est nul. Pour _x = ${nf(s)}, on obtient ${nf(s)} × ${nf(a - 2 * s)}² = ${nf(V(s))}`, 'Comparer les volumes pour les deux valeurs.', { unit: 'dm³' }),
      QC(`Pourquoi _V′ est-elle positive sur [0 ; ${nf(s)}[ ?`, 'Le volume augmente sur cet intervalle', ['Le volume est positif sur cet intervalle', 'Le volume diminue sur cet intervalle', 'Le volume est constant sur cet intervalle'], 'Le signe de la dérivée donne le sens de variation, et non le signe de la fonction.', 'Relier le signe de la dérivée au sens de variation.')
    ]
  };
};

/* ---------- ajustements non affines ---------- */
export const modele: Theme = (c) => {
  const g = c.croissance, v = pick(g.v), t = pick(g.t), q = D1(1 + t / 100, 2), X0 = [1, 2, 3, 4, 5, 6], Y = X0.map((x) => Math.round(v * q ** x * (1 + R(-1, 1) / 100))), n = R(8, 10);
  const r1 = D1(0.9 + R(10, 45) / 1000, 3), r2 = D1(0.985 + R(0, 12) / 1000, 3), y1 = [50, 100, 200, 500, 1000, 2000, 5000, 10000].find((p) => Y[5] / p <= 8)!;
  return {
    i: `${g.phrase(nf(v), 'un pourcentage presque constant')} On relève ${g.nom} (_y) pour plusieurs valeurs de _x.${tableauQ([['_x', X0], ['_y', Y]])}Modèle affine : R² = ${nf(r1)}. Modèle exponentiel _y = ${nf(v)} × ${nf(q)}^{_x} : R² = ${nf(r2)}.`.replace('une augmentation de un pourcentage', 'une augmentation d’un pourcentage').replace('augmente de un pourcentage', 'augmente d’un pourcentage'),
    f: repere({ x0: 0, x1: 7, y0: 0, y1: 9 * y1, sx: 1, sy: y1, u: 25, pts: X0.map((x, k) => [x, Y[k], '']), ml: 52 }).html,
    q: [
      QC('Quel modèle est le mieux adapté au nuage de points ?', `Le modèle exponentiel, car son R² est le plus proche de 1`, ['Le modèle affine, car son R² est le plus petit', 'Le modèle affine, car son équation est plus simple', 'Aucun modèle, car aucun R² n’est égal à 1'], `${nf(r2)} est plus proche de 1 que ${nf(r1)}.`, 'Plus R² est proche de 1, meilleur est l’ajustement.'),
      N(`Calculer avec le modèle exponentiel la valeur prévue pour _x = ${n}. Arrondir à l’unité.`, D1(v * q ** n, 0), `${nf(v)} × ${nf(q)}^{${n}} ${ou(v * q ** n, 0)}`, 'Remplacer _x par la valeur donnée dans l’exposant.', { round: 0 }),
      N('Calculer l’augmentation en pourcentage donnée par le modèle exponentiel à chaque étape.', t, `${nf(q)} − 1 = ${nf(t / 100)}, soit ${t} %`, 'Le nombre élevé à la puissance _x est un coefficient multiplicateur.', { unit: '%' }),
      X('Calculer l’écart entre la valeur relevée et la valeur du modèle exponentiel pour _x = 6. Arrondir à l’unité.', (f) => [`Valeur du modèle : ${f(D1(v * q ** 6, 0))}`, `Écart : ${f(Y[5])} − ${f(D1(v * q ** 6, 0))} = ${f(Y[5] - D1(v * q ** 6, 0))}`], `${nf(v)} × ${nf(q)}^{6} ${ou(v * q ** 6, 0)}`, 'Lire la valeur relevée dans la dernière colonne du tableau.'),
      N(`Déterminer le plus petit entier _x pour lequel le modèle exponentiel dépasse ${nf(4 * v)}.`, Math.floor(Math.log(4) / Math.log(q)) + 1, `${nf(q)}^{_x} > 4<br>_x > {log(4)|log(${nf(q)})} ${ou(Math.log(4) / Math.log(q), 2)}`, 'Résoudre l’inéquation avec le logarithme décimal.')
    ]
  };
};

/* ---------- calculs financiers ---------- */
export const interetsT: Theme = (c) => {
  const C0 = R(4, 20) * 1000, t = pick([2, 2.5, 3, 4]), q = D1(1 + t / 100, 4), n = R(3, 8), V = C0 * q ** n, m = n + 2;
  return {
    i: `Pour ${c.projet}, un responsable ${c.du} place ${nf(C0)} € à intérêts composés, au taux annuel de ${nf(t)} %. Les intérêts de chaque année sont ajoutés au capital.`,
    q: [
      N('Calculer la valeur acquise au bout d’un an.', D1(C0 * q), `${nf(C0)} × ${nf(q)} = ${nf(C0 * q)}`, 'Multiplier le capital par 1 + taux.', { unit: '€' }),
      N(`Calculer la valeur acquise au bout de ${n} ans, arrondie au centième.`, D1(V), `${nf(C0)} × ${nf(q)}^{${n}} ${ou(V)}`, `Multiplier ${n} fois par le même coefficient.`, { unit: '€', round: 2 }),
      X(`Calculer la valeur acquise au bout de ${m} ans, puis le total des intérêts. Arrondir au centième.`, (f) => [`Valeur acquise : ${f(D1(C0 * q ** m), { tol: 0.005 })} €`, `Intérêts : ${f(D1(C0 * q ** m - C0), { tol: 0.005 })} €`], `${nf(C0)} × ${nf(q)}^{${m}} ${ou(C0 * q ** m)}<br>Intérêts : ${nf(D1(C0 * q ** m))} − ${nf(C0)} = ${nf(D1(C0 * q ** m - C0))}`, 'Intérêts = valeur acquise − capital placé.'),
      QC('Pourquoi les intérêts composés augmentent-ils chaque année ?', 'Ils sont calculés sur un capital qui contient déjà les intérêts précédents', ['Le taux augmente chaque année', 'Le capital placé est doublé chaque année', 'Les intérêts sont versés deux fois par an'], 'Chaque année, le taux s’applique à un capital plus grand.', 'Chercher sur quel montant le taux s’applique.'),
      N(`Calculer le capital à placer au même taux pour obtenir ${nf(C0 * 2)} € dans ${n} ans. Arrondir au centième.`, D1((2 * C0) / q ** n), `{${nf(2 * C0)}|${nf(q)}^{${n}}} ${ou((2 * C0) / q ** n)}`, 'Diviser la valeur acquise par le coefficient de capitalisation.', { unit: '€', round: 2 })
    ]
  };
};
export const tauxequiv: Theme = (c) => {
  const t = pick([3, 4, 6, 12]), m = ((1 + t / 100) ** (1 / 12) - 1) * 100, [a, b] = pick([[2, 6], [10, 20], [5, 15], [4, 10]]), g = (1 + a / 100) * (1 + b / 100), M = (Math.sqrt(g) - 1) * 100;
  return {
    i: `${c.lieu} compare des placements. Le premier a un taux annuel de ${t} %. Pour le deuxième, le capital augmente de ${a} % la première année, puis de ${b} % la deuxième année.`,
    q: [
      N('Calculer le taux mensuel proportionnel au taux annuel du premier placement, en pourcentage. Arrondir au centième si besoin.', D1(t / 12, 2), `{${t}|12} ${ou(t / 12, 2)}`, 'Diviser le taux annuel par 12.', { unit: '%', round: 2 }),
      N('Calculer le taux mensuel équivalent au taux annuel du premier placement, en pourcentage. Arrondir au millième.', D1(m, 3), `${nf(1 + t / 100)}<sup>{1|12}</sup> − 1 ${ou(m / 100, 5)}, soit environ ${nf(D1(m, 3))} %`, 'Chercher le coefficient qui, appliqué 12 fois, donne le coefficient annuel.', { unit: '%', round: 3 }),
      N('Calculer le coefficient multiplicateur global du deuxième placement sur deux ans.', D1(g, 4), `${nf(1 + a / 100)} × ${nf(1 + b / 100)} = ${nf(g)}`, 'Multiplier les deux coefficients.'),
      N('Calculer le taux annuel moyen du deuxième placement, en pourcentage. Arrondir au centième.', D1(M, 2), `√${nf(D1(g, 4))} ${ou(Math.sqrt(g), 4)}, soit environ ${nf(D1(M, 2))} %`, 'Le coefficient moyen, appliqué deux fois, donne le coefficient global.', { unit: '%', round: 2 }),
      QC(`Pourquoi le taux moyen du deuxième placement n’est-il pas exactement {${a} + ${b}|2} % ?`, 'Les évolutions successives se multiplient et ne s’additionnent pas', ['Les deux années n’ont pas la même durée', 'Il fallait diviser par 12', 'Le capital ne change pas la deuxième année'], `{${a} + ${b}|2} = ${nf((a + b) / 2)}, alors que le taux moyen est d’environ ${nf(D1(M, 2))} %.`, 'Réfléchir à l’opération qui combine deux évolutions.')
    ]
  };
};
export const emprunt: Theme = (c) => {
  const A = R(3, 12) * 1000, T = pick([3, 3.6, 4.8, 6]), i = T / 1200, n = pick([12, 24, 36]), M = D1((A * i) / (1 - (1 + i) ** -n)), I1 = D1(A * i), P1 = D1(M - I1), R1 = D1(A - P1), I2 = D1(R1 * i);
  return {
    i: `Pour ${c.projet}, un responsable ${c.du} emprunte ${nf(A)} €, remboursés en ${n} mensualités constantes de ${eur(M)}. Le taux mensuel est de ${nf(D1(T / 12, 4))} %. Chaque mensualité contient des intérêts et une part de capital remboursé.`,
    q: [
      N('Calculer les intérêts de la première mensualité, arrondis au centième.', I1, `${nf(A)} × {${nf(D1(T / 12, 4))}|100} ${ou(A * i)}`, 'Appliquer le taux mensuel au capital restant dû.', { unit: '€', round: 2 }),
      N('Calculer la part de capital remboursée par la première mensualité, arrondie au centième.', P1, `Intérêts : ${nf(I1)} €<br>${nf(M)} − ${nf(I1)} = ${nf(P1)}`, 'Mensualité = intérêts + capital remboursé.', { unit: '€', round: 2 }),
      X('Compléter la première ligne du tableau d’amortissement, en euros.', (f) => [tableauQ([['Capital dû', [nf(A)]], ['Intérêts', [f(I1)]], ['Capital remboursé', [f(P1)]], ['Capital restant', [f(R1)]]])], `${nf(I1)} ; ${nf(P1)} ; ${nf(A)} − ${nf(P1)} = ${nf(R1)}`, 'Calculer dans l’ordre : intérêts, capital remboursé, capital restant.'),
      N('Calculer les intérêts de la deuxième mensualité, arrondis au centième.', I2, `Capital restant dû : ${nf(R1)} €<br>${nf(R1)} × {${nf(D1(T / 12, 4))}|100} ${ou(R1 * i)}`, 'Le taux s’applique maintenant au capital restant après la première mensualité.', { unit: '€', round: 2, tol: 0.011 }),
      N('Calculer le coût total de l’emprunt, c’est-à-dire la somme des intérêts payés.', D1(n * M - A), `${n} × ${nf(M)} − ${nf(A)} = ${nf(D1(n * M - A))}`, 'Soustraire la somme empruntée au total des mensualités.', { unit: '€' })
    ]
  };
};

/* ---------- vecteurs ---------- */
const P = (z: number[]) => `(${z.map((v) => nf(v)).join(' ; ')})`;
const V = (s: string) => `<span class="vec">${s}</span>`;
export const colin: Theme = (c) => {
  const A = [R(-3, 2), R(-3, 2)], u = pick([[1, 2], [2, 1], [3, 1], [1, 3], [2, 3], [3, 2]]), k = R(2, 3), m = k + R(1, 2), B = [A[0] + k * u[0], A[1] + k * u[1]], C = [A[0] + m * u[0], A[1] + m * u[1]], x = R(2, 6) * u[0];
  return {
    i: `${c.trajet.phrase} ${maj(c.trajet.mobile)} passe par les points A${P(A)}, B${P(B)} et C${P(C)}.`,
    q: [
      X(`Calculer les coordonnées de ${V('AB')}.`, (f) => [`(${f(k * u[0])} ; ${f(k * u[1])})`], `${nf(B[0])} − (${nf(A[0])}) = ${k * u[0]}<br>${nf(B[1])} − (${nf(A[1])}) = ${k * u[1]}`, 'Coordonnées de l’arrivée − coordonnées du départ.'),
      X(`Calculer les coordonnées de ${V('AC')}.`, (f) => [`(${f(m * u[0])} ; ${f(m * u[1])})`], `${nf(C[0])} − (${nf(A[0])}) = ${m * u[0]}<br>${nf(C[1])} − (${nf(A[1])}) = ${m * u[1]}`, 'Coordonnées de l’arrivée − coordonnées du départ.'),
      N(`Calculer le déterminant de ${V('AB')} et ${V('AC')}.`, 0, `${k * u[0]} × ${m * u[1]} − ${k * u[1]} × ${m * u[0]} = 0`, 'Pour (_x ; _y) et (_x′ ; _y′), calculer _x_y′ − _y_x′.'),
      QC('Que peut-on conclure sur les points A, B et C ?', `Ils sont alignés, car ${V('AB')} et ${V('AC')} sont colinéaires`, [`Ils sont alignés, car ${V('AB')} et ${V('AC')} ont la même norme`, `Ils ne sont pas alignés, car ${V('AB')} et ${V('AC')} sont différents`, `Ils forment un triangle rectangle, car le déterminant est nul`], `Les deux vecteurs ont des coordonnées proportionnelles et le point A en commun.`, 'Utiliser les coordonnées des deux vecteurs.'),
      N(`Le vecteur (${x} ; _t) est colinéaire à ${V('AB')}. Calculer _t.`, (x * u[1]) / u[0], `{${x} × ${k * u[1]}|${k * u[0]}} = ${nf((x * u[1]) / u[0])}`, 'Les coordonnées de deux vecteurs colinéaires sont proportionnelles.')
    ]
  };
};
export const espace: Theme = (c) => {
  const A = [R(0, 3), R(0, 3), R(0, 2)], [a, b, e, n] = pick([[1, 2, 2, 3], [2, 3, 6, 7], [2, 4, 4, 6], [4, 4, 7, 9], [2, 1, 2, 3], [6, 2, 3, 7]]), B = [A[0] + a, A[1] + b, A[2] + e], w = [R(-2, 2), R(1, 3), R(-1, 0)], k = R(2, 3);
  return {
    i: `${c.trajet.phrase} La troisième coordonnée donne la hauteur. ${maj(c.trajet.mobile)} va du point A${P(A)} au point B${P(B)}, puis se déplace du vecteur ${V('w')}${P(w)} jusqu’au point C.`,
    q: [
      X(`Calculer les coordonnées de ${V('AB')}.`, (f) => [`(${f(a)} ; ${f(b)} ; ${f(e)})`], `${B[0]} − ${A[0]} = ${a} ; ${B[1]} − ${A[1]} = ${b} ; ${B[2]} − ${A[2]} = ${e}`, 'Coordonnées de l’arrivée − coordonnées du départ.'),
      N(`Calculer la norme de ${V('AB')}.`, n, `√(${a}² + ${b}² + ${e}²) = √${n * n} = ${n}`, 'Norme = √(_x² + _y² + _z²).', { unit: 'm' }),
      X('Calculer les coordonnées du point C.', (f) => [`(${f(B[0] + w[0])} ; ${f(B[1] + w[1])} ; ${f(B[2] + w[2])})`], `${B[0]} + (${nf(w[0])}) = ${nf(B[0] + w[0])} ; ${B[1]} + ${w[1]} = ${B[1] + w[1]} ; ${B[2]} + (${nf(w[2])}) = ${nf(B[2] + w[2])}`, 'Ajouter les coordonnées du vecteur à celles du point B.'),
      QC(`Lequel de ces vecteurs est colinéaire à ${V('AB')} ?`, P([k * a, k * b, k * e]), [P([k * a, k * b, k * e + 1]), P([a + k, b + k, e + k]), P([-k * a, k * b, k * e])], `On multiplie chaque coordonnée par ${k}.`, 'Les trois coordonnées doivent être multipliées par le même nombre.'),
      N('Calculer la distance AC, arrondie au centième.', D1(Math.hypot(a + w[0], b + w[1], e + w[2])), `${V('AC')} a pour coordonnées ${P([a + w[0], b + w[1], e + w[2]])}.<br>AC ${ou(Math.hypot(a + w[0], b + w[1], e + w[2]))}`, `Calculer d’abord ${V('AC')} = ${V('AB')} + ${V('w')}.`, { unit: 'm', round: 2 })
    ]
  };
};

/* ---------- trigonométrie ---------- */
const PIS: Record<number, string> = { 30: '{π|6}', 45: '{π|4}', 60: '{π|3}', 120: '{2π|3}', 135: '{3π|4}', 150: '{5π|6}', 210: '{7π|6}', 225: '{5π|4}', 240: '{4π|3}' };
const COS: Record<number, string> = { 30: '{√3|2}', 45: '{√2|2}', 60: '{1|2}' };
const SIN: Record<number, string> = { 30: '{1|2}', 45: '{√2|2}', 60: '{√3|2}' };
export const angles: Theme = (c) => {
  const a = pick([30, 45, 60]), o = a === 30 ? 60 : 30, cv = D1(Math.cos((a * Math.PI) / 180), 2), sv = D1(Math.sin((a * Math.PI) / 180), 2);
  return {
    i: `${c.roue} Dans la position de départ, l’angle mesure ${PIS[a]} radians : M a pour coordonnées (${COS[a]} ; ${SIN[a]}), soit environ (${nf(cv)} ; ${nf(sv)}).`,
    q: [
      N(`Convertir ${PIS[a]} radians en degrés.`, a, `π radians = 180°, donc ${PIS[a]} = ${a}°`, 'Remplacer π par 180°.', { unit: '°' }),
      QC(`L’objet tourne du même angle dans l’autre sens. Quel est le cosinus de −${PIS[a]} ?`, COS[a], [`−${COS[a]}`, a === 45 ? '{1|2}' : SIN[a], `−${a === 45 ? '{1|2}' : SIN[a]}`], 'Les deux points sont symétriques par rapport à l’axe horizontal : ils ont la même abscisse.', 'Comparer les abscisses des deux points.'),
      X(`Calculer les coordonnées approchées du point associé à π − ${PIS[a]}.`, (f) => [`cosinus : ${f(-cv)}`, `sinus : ${f(sv)}`], 'Les deux points sont symétriques par rapport à l’axe vertical : même ordonnée, abscisses opposées.', 'Placer les deux points sur le cercle.'),
      X(`Calculer les coordonnées approchées du point associé à π + ${PIS[a]}.`, (f) => [`cosinus : ${f(-cv)}`, `sinus : ${f(-sv)}`], 'Les deux points sont symétriques par rapport au centre O.', 'Ajouter π revient à faire un demi-tour.'),
      QC(`Quelle expression est égale à sin(${PIS[a]}) ?`, `cos({π|2} − ${PIS[a]})`, [`cos(π − ${PIS[a]})`, `cos({π|2} + ${PIS[a]})`, `sin(π + ${PIS[a]})`], `{π|2} − ${PIS[a]} correspond à ${90 - a}° : son cosinus est égal au sinus de ${a}°.`, 'Le sinus d’un angle est le cosinus de son complémentaire.')
    ]
  };
  void o;
};
export const eqtrig: Theme = (c) => {
  const a = pick([30, 45, 60]), t = R(2, 7) / 10, d = (Math.acos(t) * 180) / Math.PI;
  return {
    i: `${c.roue} L’abscisse de M est cos(_x) et son ordonnée est sin(_x), où _x est la mesure de l’angle sur ]−π ; π].`,
    q: [
      QC(`Quelle est une solution de l’équation cos(_x) = ${COS[a]} ?`, PIS[a], [PIS[180 - a], PIS[a === 30 ? 60 : 30], PIS[180 + a]], `cos(${PIS[a]}) = ${COS[a]}`, 'Chercher dans les valeurs remarquables.'),
      QC(`Quelle est l’autre solution de cos(_x) = ${COS[a]} sur ]−π ; π] ?`, `−${PIS[a]}`, [PIS[180 - a], `−${PIS[180 - a]}`, 'π'], 'Deux angles opposés ont le même cosinus.', 'Chercher l’autre point du cercle qui a la même abscisse.'),
      QC(`Quelles sont les solutions de sin(_x) = ${SIN[a]} sur ]−π ; π] ?`, `${PIS[a]} et ${PIS[180 - a]}`, [`${PIS[a]} et −${PIS[a]}`, `${PIS[180 - a]} et −${PIS[a]}`, `−${PIS[a]} et −${PIS[180 - a]}`], `Les angles ${PIS[a]} et π − ${PIS[a]} ont le même sinus.`, 'Deux points du cercle ont la même ordonnée.'),
      N(`Résoudre cos(_x) = ${nf(t)} pour un angle compris entre 0° et 180°. Arrondir au degré.`, D1(d, 0), `_x = arccos(${nf(t)}) ${ou(d, 0)}°`, 'Utiliser la touche cos⁻¹ (ou arccos).', { unit: '°', round: 0 }),
      N(`Combien de solutions l’équation cos(_x) = 1,${R(1, 5)} possède-t-elle ?`, 0, 'L’abscisse d’un point du cercle trigonométrique est toujours comprise entre −1 et 1.', 'Le rayon du cercle est égal à 1.')
    ]
  };
};

/* ---------- Python : seuil ---------- */
export const pyseuil: Theme = (c) => {
  const g = c.croissance, v = pick(g.v), t = pick(g.t), q = D1(1 + t / 100, 2), S = D1(v * pick([1.5, 2]), 0);
  let n = 1, u = v;
  while (u <= S) {
    u *= q;
    n++;
  }
  return {
    i: `${g.phrase(nf(v), pc(t))} Ce programme cherche le premier rang pour lequel la quantité dépasse ${nf(S)}.${py('n = 1', `u = ${v}`, `while u <= ${S}:`, `    u = u * ${String(q)}`, '    n = n + 1', 'print(n)')}`,
    q: [
      N('Donner la valeur de u après un tour de boucle.', D1(v * q, 2), `${nf(v)} × ${nf(q)} = ${nf(v * q)}`, 'Exécuter une seule fois les deux lignes décalées.'),
      N('Donner la valeur de n après trois tours de boucle.', 4, 'n commence à 1 et augmente de 1 à chaque tour : 1 + 3 = 4.', 'Regarder la valeur de départ de n.'),
      N('Donner le nombre affiché par le programme.', n, `La boucle s’arrête dès que u dépasse ${nf(S)} : au rang ${n}, u ${ou(u, 0)}.`, 'Calculer les valeurs successives de u jusqu’à dépasser le seuil.'),
      QC('Quand la boucle while s’arrête-t-elle ?', `Dès que u est strictement supérieur à ${nf(S)}`, [`Dès que u est égal à ${nf(S)}`, `Après ${nf(S)} tours`, 'Dès que n est égal à u'], 'La boucle continue tant que la condition est vraie.', 'Traduire le mot anglais « while » par « tant que ».'),
      QC(`Quelle ligne faut-il modifier pour une augmentation de ${t + 5} % ?`, `u = u &#42; ${String(D1(1 + (t + 5) / 100, 2))}`, [`u = u &#42; ${String(D1((t + 5) / 100, 2))}`, `u = u + ${t + 5}`, `n = n + ${t + 5}`], `Le coefficient multiplicateur est 1 + {${t + 5}|100} = ${nf(1 + (t + 5) / 100)}.`, 'Chercher le coefficient multiplicateur de la nouvelle augmentation.')
    ]
  };
};
void affine;
void signe;
