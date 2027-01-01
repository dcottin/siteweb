/** Niveaux 2 et 3 : notions introduites en troisième (certaines sont reprises au lycée). */
import { N, X, br } from '../runtime';
import { C } from './petits';
import { PLUS } from './approfondir';
import { R, pick } from '../../engine/random';
import { nf, rnd } from '../../engine/format';

const ap = (exact: number, arr: number): string => (Math.abs(exact - arr) < 1e-9 ? '=' : '≈');
const rad = Math.PI / 180;
const moins = (v: number): string => (v < 0 ? `− ${nf(-v)}` : `+ ${nf(v)}`);

PLUS('c_irred', 2, () => {
  const [a, b, g] = pick([[84, 126, 42], [72, 120, 24], [90, 150, 30], [60, 84, 12]]);
  return [
    `On veut partager ${a} crayons et ${b} gommes en lots identiques, sans reste.`,
    N('Calculer le nombre maximal de lots.', g, `C’est le plus grand diviseur commun : ${a} = ${g} × ${a / g} et ${b} = ${g} × ${b / g}.`),
    X('Donner la composition d’un lot.', (f) => [`Crayons : ${f(a / g)}`, `Gommes : ${f(b / g)}`], `{${a}|${g}} = ${a / g} et {${b}|${g}} = ${b / g}`),
    X(`En déduire la fraction irréductible égale à {${a}|${b}}.`, (f) => [f.fr(a / g, b / g)], `On simplifie par ${g}.`)
  ];
});
PLUS('c_irred', 3, () => {
  const n = R(7, 20) * 2;
  return [
    `On étudie la fraction {${n}|${n + 1}}, puis la fraction {${n}|${n + 2}}.`,
    N(`Un diviseur commun à ${n} et ${n + 1} divise aussi leur différence. Calculer cette différence.`, 1, `${n + 1} − ${n} = 1`),
    C('Que peut-on dire de la première fraction ?', 'Elle est irréductible', ['On peut la simplifier par 2', 'Elle est égale à 1', 'On ne peut rien dire'], 'Le seul diviseur commun est 1.'),
    X('Simplifier la seconde fraction par 2.', (f) => [f.fr(n / 2, n / 2 + 1)], `{${n}|2} = ${n / 2} et {${n + 2}|2} = ${n / 2 + 1}`)
  ];
});
PLUS('c_pneg', 2, () => {
  const a = R(2, 5), n = R(2, 3);
  return [
    `On étudie les puissances d’exposant négatif du nombre ${a}.`,
    X('Écrire sous forme de fraction.', (f) => [`${a}^{−1} = ${f.fr(1, a)}`, `${a}^{−${n}} = ${f.fr(1, a ** n)}`], `${a}^{−${n}} est l’inverse de ${a}^{${n}}.`),
    N(`Calculer ${a}^{${n}} × ${a}^{−${n}}.`, 1, 'Le produit d’un nombre par son inverse est égal à 1.'),
    C(`Quel est le signe de ${a}^{−${n}} ?`, 'Positif', ['Négatif', 'Nul', 'Il dépend de l’exposant'], 'Un exposant négatif donne un inverse, pas un nombre négatif.')
  ];
});
PLUS('c_pneg', 2, () => {
  const a = R(2, 9), n = R(3, 5);
  return [
    `Un capteur mesure une tension de ${a} × 10^{−${n}} V.`,
    N('Écrire cette tension en écriture décimale, en volts.', rnd(a / 10 ** n, n), `La virgule se déplace de ${n} rangs vers la gauche.`),
    N('L’écrire en millivolts. 1 V = 10^{3} mV.', rnd(a / 10 ** (n - 3), n), `${a} × 10^{−${n}} × 10^{3} = ${a} × 10^{${3 - n}}`),
    N('Un amplificateur multiplie la tension par 10^{4}. Calculer la tension de sortie, en volts.', rnd(a * 10 ** (4 - n), 2), `${a} × 10^{${4 - n}} = ${nf(rnd(a * 10 ** (4 - n), 2))}`)
  ];
});
PLUS('c_pneg', 3, () => {
  const a = pick([2, 4, 6]), m = R(3, 5), n = R(2, 4);
  return [
    `On considère A = {${3 * a} × 10^{−${m}}|${a} × 10^{${n}}}.`,
    X('Calculer A.', (f) => [`{${3 * a}|${a}} = ${f(3)}`, `Exposant de 10 : −${m} − ${n} = ${f(-m - n)}`], 'On divise les nombres, puis on soustrait les exposants.'),
    C('Par quel nombre faut-il multiplier A pour obtenir 3 ?', `10^{${m + n}}`, [`10^{−${m + n}}`, `10^{${m - n}}`, `10^{${m * n}}`], `10^{−${m + n}} × 10^{${m + n}} = 1`),
    C('Quel nombre est le plus petit ?', '9 × 10^{−6}', ['2 × 10^{−5}', '1 × 10^{−4}', '5 × 10^{−5}'], 'L’exposant le plus petit est −6.')
  ];
});
PLUS('c_pneg', 3, () => {
  const k = pick([2, 4, 5]);
  return [
    `Une goutte d’eau a un volume de 5 × 10^{−2} mL. Un robinet perd ${k} gouttes par seconde.`,
    N('Calculer le volume perdu en une seconde, en mL.', rnd(k * 0.05, 2), `${k} × 0,05 = ${nf(rnd(k * 0.05, 2))}`),
    N('Calculer le volume perdu en une heure, en mL.', rnd(k * 180, 2), `${nf(rnd(k * 0.05, 2))} × 3 600 = ${nf(k * 180)}`),
    N('Calculer le volume perdu en une journée, en litres.', rnd((k * 180 * 24) / 1000, 2), `{${nf(k * 180)} × 24|1 000} = ${nf(rnd((k * 180 * 24) / 1000, 2))}`),
    X('Écrire le volume d’une goutte en litres, avec une puissance de 10.', (f) => [`5 × 10^{_n}, avec _n = ${f(-5)}`], '5 × 10^{−2} × 10^{−3} = 5 × 10^{−5}')
  ];
});
PLUS('n_dbl', 2, () => {
  const a = R(2, 4), b = R(1, 6), c = R(2, 7);
  return [
    `On considère A = (${a}_x − ${b})(_x + ${c}).`,
    X('Calculer les quatre produits.', (f) => [`${f(a)}_x^{2} + ${f(a * c)}_x − ${f(b)}_x − ${f(b * c)}`], 'Chaque terme de la première parenthèse multiplie chaque terme de la seconde.'),
    X('Réduire.', (f) => [`A = ${a}_x^{2} + ${f(a * c - b)}_x − ${b * c}`], `${a * c} − ${b} = ${nf(a * c - b)}`),
    X('Contrôler avec _x = 1.', (f) => [`Forme factorisée : ${f((a - b) * (1 + c))}`, `Forme développée : ${f(a + a * c - b - b * c)}`], 'Les deux résultats doivent être égaux.')
  ];
});
PLUS('n_dbl', 2, () => {
  const a = R(3, 9);
  return [
    `On développe deux carrés : (_x + ${a})^{2} et (_x − ${a})^{2}.`,
    C(`Comment écrire (_x + ${a})^{2} pour utiliser la double distributivité ?`, `(_x + ${a})(_x + ${a})`, [`2(_x + ${a})`, `_x^{2} + ${a}^{2}`, `(_x + ${a}) + (_x + ${a})`], 'Le carré d’un nombre est le produit de ce nombre par lui-même.'),
    X('Développer et réduire.', (f) => [`(_x + ${a})^{2} = _x^{2} + ${f(2 * a)}_x + ${f(a * a)}`, `(_x − ${a})^{2} = _x^{2} − ${f(2 * a)}_x + ${f(a * a)}`], `${a}_x + ${a}_x = ${2 * a}_x et ${a} × ${a} = ${a * a}`),
    X('Calculer la différence des deux carrés.', (f) => [`${f(4 * a)}_x`], `${2 * a}_x − (−${2 * a}_x) = ${4 * a}_x`)
  ];
});
PLUS('n_dbl', 3, () => {
  const a = R(2, 5), b = R(3, 7), c = R(2, 6), x = R(2, 4);
  return [
    `On considère B = (_x + ${a})(_x + ${b}) − _x(_x + ${c}).`,
    X('Développer les deux produits.', (f) => [`(_x + ${a})(_x + ${b}) = _x^{2} + ${f(a + b)}_x + ${f(a * b)}`, `_x(_x + ${c}) = _x^{2} + ${f(c)}_x`], `${a} + ${b} = ${a + b} et ${a} × ${b} = ${a * b}`),
    X('Réduire B.', (f) => [`B = ${f(a + b - c)}_x + ${f(a * b)}`], 'Les termes en _x^{2} s’annulent.'),
    N(`Calculer B pour _x = ${x}.`, (a + b - c) * x + a * b, `${nf(a + b - c)} × ${x} + ${a * b} = ${nf((a + b - c) * x + a * b)}`)
  ];
});
PLUS('n_dbl', 3, () => {
  const n = R(7, 30);
  return [
    `On étudie le produit de deux nombres entiers qui se suivent de deux en deux, comme ${n} et ${n + 2}. On note _n le nombre placé entre les deux.`,
    X('Comparer avec cet exemple.', (f) => [`${n} × ${n + 2} = ${f(n * (n + 2))}`, `${n + 1}^{2} = ${f((n + 1) ** 2)}`], 'Les deux résultats diffèrent de 1.'),
    X('Développer et réduire (_n − 1)(_n + 1).', (f) => [`_n^{2} − ${f(1)}`], '_n^{2} + _n − _n − 1'),
    N('En déduire 99 × 101.', 9999, '100^{2} − 1 = 10 000 − 1'),
    C('Pourquoi un seul exemple ne suffit-il pas à prouver la règle ?', 'Il ne montre pas que la règle est vraie pour tous les nombres', ['L’exemple contient une erreur', 'Il faut toujours deux exemples', 'L’exemple utilise des nombres trop grands'], 'Le calcul avec la lettre _n vaut pour tous les nombres.')
  ];
});
PLUS('c_ident', 2, () => {
  const a = R(2, 5), b = R(3, 9);
  return [
    `On veut factoriser A = ${a * a}_x^{2} − ${b * b}.`,
    X('Reconnaître deux carrés.', (f) => [`${a * a}_x^{2} = (${f(a)}_x)^{2}`, `${b * b} = ${f(b)}^{2}`], `${a} × ${a} = ${a * a} et ${b} × ${b} = ${b * b}`),
    X('Factoriser A.', (f) => [`(${f(a)}_x + ${f(b)})(${a}_x − ${b})`], '_a^{2} − _b^{2} = (_a + _b)(_a − _b)'),
    C('Quelle expression ne peut pas être factorisée avec cette identité ?', `_x^{2} + ${b * b}`, [`_x^{2} − ${b * b}`, `${b * b} − _x^{2}`, '4_x^{2} − 1'], 'C’est une somme de deux carrés, et non une différence.')
  ];
});
PLUS('c_ident', 2, () => {
  const a = R(2, 6), b = R(2, 7), c = R(1, 5);
  return [
    `On considère B = (_x + ${a})(_x + ${b}) + (_x + ${a})(_x − ${c}).`,
    C('Quel est le facteur commun ?', `(_x + ${a})`, [`(_x + ${b})`, '_x', `(_x − ${c})`], 'Il apparaît dans les deux produits.'),
    X('Factoriser B, puis réduire la seconde parenthèse.', (f) => [`B = (_x + ${f(a)})(${f(2)}_x ${b - c < 0 ? '−' : '+'} ${f(Math.abs(b - c))})`], `_x + ${b} + _x − ${c} = 2_x ${moins(b - c)}`),
    N('Calculer B pour _x = 0 avec la forme factorisée.', a * (b - c), `${a} × ${b - c < 0 ? `(${nf(b - c)})` : b - c} = ${nf(a * (b - c))}`)
  ];
});
PLUS('c_ident', 3, () => {
  const a = R(2, 6), b = a + R(1, 4);
  return [
    `On considère C = (_x + ${b})^{2} − ${a * a}.`,
    X('Écrire C comme une différence de deux carrés.', (f) => [`(_x + ${b})^{2} − ${f(a)}^{2}`], `${a * a} = ${a}^{2}`),
    X('Factoriser C.', (f) => [`C = (_x + ${f(b + a)})(_x + ${f(b - a)})`], `${b} + ${a} = ${b + a} et ${b} − ${a} = ${b - a}`),
    X('Trouver les valeurs de _x qui annulent C, de la plus petite à la plus grande.', (f) => [f(-b - a), f(-b + a)], 'Un produit est nul quand l’un de ses facteurs est nul.')
  ];
});
PLUS('c_ident', 3, () => {
  const x = R(11, 19), h = pick([10, 20]);
  return [
    `Un cadre est formé d’un grand carré de ${x + 1} cm de côté, dans lequel on découpe un carré de ${x - 1} cm de côté.`,
    X('Écrire l’aire du cadre avec un produit.', (f) => [`(${x + 1} + ${x - 1}) × (${x + 1} − ${x - 1}) = ${f(2 * x)} × ${f(2)}`], 'On utilise _a^{2} − _b^{2} = (_a + _b)(_a − _b).'),
    N('Calculer cette aire, en cm².', 4 * x, `${2 * x} × 2 = ${4 * x}`),
    X('Le côté du grand carré est _x + 1 et celui du petit est _x − 1. Réduire l’aire du cadre.', (f) => [`${f(4)}_x`], '(2_x) × 2 = 4_x'),
    N(`Trouver _x pour obtenir une aire de ${4 * h} cm².`, h, `{${4 * h}|4} = ${h}`)
  ];
});
PLUS('n_nul', 2, () => {
  const a = R(2, 5), x = R(2, 6), b = R(2, 8);
  return [
    `On veut résoudre (${a}_x + ${a * x})(_x − ${b}) = 0.`,
    C('Quelle propriété faut-il utiliser ?', 'Un produit est nul si l’un des facteurs est nul', ['Un produit est nul si tous les facteurs sont nuls', 'Une somme est nulle si ses termes sont nuls', 'On peut développer pour supprimer les parenthèses'], 'Il suffit qu’un seul facteur soit égal à 0.'),
    X('Donner les solutions, de la plus petite à la plus grande.', (f) => [f(-x), f(b)], `${a}_x = −${a * x} donne _x = −${x}, et _x − ${b} = 0 donne _x = ${b}.`),
    N('Calculer le premier membre pour _x = 0.', -a * x * b, `${a * x} × (−${b}) = ${nf(-a * x * b)}`)
  ];
});
PLUS('n_nul', 2, () => {
  const a = R(3, 9), k = R(2, 4);
  return [
    `On veut résoudre ${k}_x^{2} = ${k * a * a}.`,
    X('Se ramener à une équation plus simple.', (f) => [`_x^{2} = ${f(a * a)}`], `On divise les deux membres par ${k}.`),
    X('Donner les solutions, de la plus petite à la plus grande.', (f) => [f(-a), f(a)], `${a}^{2} = ${a * a} et (−${a})^{2} = ${a * a}`),
    C('_x est la longueur d’un côté. Quelle solution faut-il garder ?', String(a), [nf(-a), 'Les deux', 'Aucune'], 'Une longueur est un nombre positif.')
  ];
});
PLUS('n_nul', 3, () => {
  const a = R(3, 7), b = a + R(2, 5);
  return [
    `Un nombre positif _x vérifie : son carré augmenté de ${b - a} fois ce nombre est égal à ${a * b}. On donne l’égalité _x^{2} + ${b - a}_x − ${a * b} = (_x + ${b})(_x − ${a}).`,
    C('Quelle équation traduit la situation ?', `_x^{2} + ${b - a}_x − ${a * b} = 0`, [`_x^{2} + ${b - a}_x + ${a * b} = 0`, `_x^{2} + ${b - a} = ${a * b}`, `2_x + ${b - a}_x = ${a * b}`], `On enlève ${a * b} aux deux membres de _x^{2} + ${b - a}_x = ${a * b}.`),
    X('Résoudre cette équation. Ranger les solutions de la plus petite à la plus grande.', (f) => [f(-b), f(a)], 'On utilise la forme factorisée.'),
    N('Donner le nombre cherché.', a, `${a}^{2} + ${b - a} × ${a} = ${a * a} + ${(b - a) * a} = ${a * b}`)
  ];
});
PLUS('n_nul', 3, () => {
  const a = R(2, 6), b = R(3, 8);
  return [
    `On veut résoudre (_x + ${a})(_x − ${b}) = 2(_x + ${a}).`,
    C('Pourquoi ne faut-il pas diviser les deux membres par _x + ' + a + ' ?', 'Ce nombre peut être nul', ['Ce nombre est négatif', 'Le résultat serait trop grand', 'Il contient une lettre et un nombre'], 'On perdrait une solution.'),
    X('Tout écrire dans le premier membre et factoriser.', (f) => [`(_x + ${a})(_x − ${f(b + 2)}) = 0`], `_x − ${b} − 2 = _x − ${b + 2}`),
    X('Donner les solutions, de la plus petite à la plus grande.', (f) => [f(-a), f(b + 2)], 'Chaque facteur donne une solution.')
  ];
});
PLUS('n_fonction', 2, () => {
  const a = R(2, 5), b = R(2, 7);
  return [
    br('Une machine transforme un nombre de la façon suivante :', `• elle l’élève au carré`, `• elle multiplie le résultat par ${a}`, `• elle soustrait ${b}`, 'On note _f la fonction associée.'),
    C('Quelle est l’expression de cette fonction ?', `_f(_x) = ${a}_x^{2} − ${b}`, [`_f(_x) = (${a}_x)^{2} − ${b}`, `_f(_x) = ${a}(_x^{2} − ${b})`, `_f(_x) = ${2 * a}_x − ${b}`], 'Le carré est calculé avant la multiplication.'),
    X('Calculer des images.', (f) => [`_f(3) = ${f(9 * a - b)}`, `_f(−3) = ${f(9 * a - b)}`], `${a} × 9 − ${b} = ${9 * a - b}`),
    C('Que montrent ces deux résultats ?', 'Un nombre peut avoir plusieurs antécédents', ['Un nombre peut avoir plusieurs images', 'La fonction est constante', 'L’image est toujours positive'], `${9 * a - b} a au moins deux antécédents : 3 et −3.`)
  ];
});
PLUS('n_fonction', 3, () => {
  const p = pick([10, 20]);
  return [
    `Une salle facture ${p} € par heure jusqu’à 3 heures, puis ${p / 2} € par heure supplémentaire. On note _P(_t) le prix payé pour _t heures.`,
    X('Calculer des prix.', (f) => [`_P(2) = ${f(2 * p)}`, `_P(3) = ${f(3 * p)}`, `_P(5) = ${f(4 * p)}`], `Pour 5 heures : 3 × ${p} + 2 × ${p / 2} = ${4 * p}.`),
    N(`Trouver l’antécédent de ${5 * p} par _P.`, 7, `${5 * p} − ${3 * p} = ${2 * p}, soit ${2 * p / (p / 2)} heures après les 3 premières.`),
    C('Que signifie _P(4) = ' + nf(3.5 * p) + ' ?', `Louer la salle 4 heures coûte ${nf(3.5 * p)} €`, [`Louer la salle ${nf(3.5 * p)} heures coûte 4 €`, `Chaque heure coûte ${nf(3.5 * p)} €`, 'La quatrième heure est gratuite'], 'Le nombre entre parenthèses est la durée, et l’image est le prix.')
  ];
});
PLUS('b_fgraph', 2, () => {
  const a = R(1, 3), b = a + 4, m = R(5, 8);
  return [
    br('La courbe d’une fonction _f définie de 0 à 8 a les propriétés suivantes :', `• elle passe par les points (0 ; 1), (${a} ; 4), (${a + 2} ; ${m}), (${b} ; 4) et (8 ; 0)`, `• elle monte jusqu’au point (${a + 2} ; ${m}), puis elle descend`),
    X('Donner les images.', (f) => [`_f(0) = ${f(1)}`, `_f(8) = ${f(0)}`], 'L’image est l’ordonnée du point.'),
    X('Donner les antécédents de 4, du plus petit au plus grand.', (f) => [f(a), f(b)], 'On cherche les points d’ordonnée 4.'),
    N(`Combien d’antécédents le nombre ${m} a-t-il ?`, 1, 'C’est la valeur maximale : elle est atteinte une seule fois.'),
    N(`Combien d’antécédents le nombre ${m + 1} a-t-il ?`, 0, `Aucune ordonnée ne dépasse ${m}.`)
  ];
});
PLUS('b_fgraph', 3, () => {
  const h = R(1, 3), d1 = pick([4, 6]), d2 = d1 * 2;
  return [
    br('Un graphique représente la distance d’un marcheur à son domicile, en kilomètres, selon le temps, en heures.', `• de 0 à 1 h : la distance passe de 0 à ${d1} km`, `• de 1 h à ${1 + h} h : la distance reste égale à ${d1} km`, `• de ${1 + h} h à ${3 + h} h : la distance passe de ${d1} km à 0 km`),
    N('Calculer la vitesse pendant la première heure, en km/h.', d1, `{${d1}|1} = ${d1}`),
    N('Calculer la vitesse au retour, en km/h.', d1 / 2, `{${d1}|2} = ${d1 / 2}`),
    N('Calculer la distance totale parcourue, en kilomètres.', d2, `${d1} à l’aller et ${d1} au retour.`),
    C('Que montre la partie horizontale du graphique ?', 'Le marcheur est arrêté', ['Le marcheur avance sur un chemin plat', 'Le marcheur est revenu chez lui', 'Le marcheur accélère'], 'La distance au domicile ne change pas pendant ce temps.')
  ];
});
PLUS('fonctions', 2, () => {
  const a = R(2, 5), b = R(3, 9), y = R(4, 9);
  return [
    `On considère la fonction _f définie par _f(_x) = −${a}_x + ${b}.`,
    X('Calculer des images.', (f) => [`_f(4) = ${f(-4 * a + b)}`, `_f(−2) = ${f(2 * a + b)}`], `−${a} × 4 + ${b} = ${nf(-4 * a + b)} et −${a} × (−2) + ${b} = ${2 * a + b}`),
    N(`Calculer l’antécédent de ${nf(b - a * y)}.`, y, `−${a}_x = ${nf(-a * y)}, donc _x = ${y}.`),
    C('Quel point appartient à la courbe de _f ?', `(1 ; ${b - a})`, [`(${b - a} ; 1)`, `(1 ; ${a + b})`, `(0 ; −${a})`], `_f(1) = −${a} + ${b} = ${nf(b - a)}`)
  ];
});
PLUS('fonctions', 2, () => {
  const a = R(2, 4), b = R(1, 6);
  return [
    `Deux fonctions sont définies par _f(_x) = ${a}_x + ${b} et _g(_x) = _x^{2} + ${b}.`,
    X('Calculer les images de 3.', (f) => [`_f(3) = ${f(3 * a + b)}`, `_g(3) = ${f(9 + b)}`], `${3 * a} + ${b} = ${3 * a + b} et 9 + ${b} = ${9 + b}`),
    X('Trouver les deux nombres qui ont la même image par _f et par _g, du plus petit au plus grand.', (f) => [f(0), f(a)], `_x^{2} = ${a}_x pour _x = 0 et pour _x = ${a}.`),
    N(`Calculer l’image commune de ${a}.`, a * a + b, `${a} × ${a} + ${b} = ${a * a + b}`)
  ];
});
PLUS('fonctions', 3, () => {
  const a = R(3, 7), b = R(2, 6), c = R(2, 4);
  return [
    br('Une fonction _f est de la forme _f(_x) = _a_x + _b.', `On sait que _f(0) = ${b} et _f(${c}) = ${a * c + b}.`),
    X('Trouver les deux nombres.', (f) => [`_b = ${f(b)}`, `_a = ${f(a)}`], `_f(0) = _b, puis ${c}_a = ${a * c + b} − ${b} = ${a * c}.`),
    N('Calculer _f(10).', 10 * a + b, `${a} × 10 + ${b} = ${10 * a + b}`),
    N(`Calculer _f(11) − _f(10).`, a, 'L’image augmente toujours du même nombre quand _x augmente de 1.')
  ];
});
PLUS('fonctions', 3, () => {
  const L = R(8, 12);
  return [
    `Un carré de côté _x cm est placé dans un rectangle de ${L} cm sur ${L + 3} cm. La fonction _f donne l’aire restante : _f(_x) = ${L * (L + 3)} − _x^{2}.`,
    X('Calculer des images.', (f) => [`_f(5) = ${f(L * (L + 3) - 25)}`, `_f(${L}) = ${f(3 * L)}`], `${L * (L + 3)} − 25 = ${L * (L + 3) - 25} et ${L * (L + 3)} − ${L * L} = ${3 * L}`),
    N(`Trouver l’antécédent positif de ${L * (L + 3) - 36}.`, 6, '_x^{2} = 36, et _x est positif.'),
    C('Quelle est la plus grande valeur possible de _x ?', `${L}`, [`${L + 3}`, `${L * (L + 3)}`, 'Il n’y en a pas'], 'Le carré doit tenir dans la largeur du rectangle.')
  ];
});
PLUS('n_lin', 2, () => {
  const t = pick([10, 20, 30]), x = pick([40, 60, 80]);
  return [
    `Le prix d’un abonnement augmente de ${t} %. On note _x l’ancien prix et _f(_x) le nouveau prix.`,
    X('Donner l’expression de la fonction.', (f) => [`_f(_x) = ${f(1 + t / 100)}_x`], `100 % + ${t} % = ${100 + t} %`),
    N(`Calculer _f(${x}).`, rnd(x * (1 + t / 100), 2), `${nf(1 + t / 100)} × ${x} = ${nf(rnd(x * (1 + t / 100), 2))}`),
    N(`Calculer l’antécédent de ${nf(rnd(50 * (1 + t / 100), 2))}.`, 50, `{${nf(rnd(50 * (1 + t / 100), 2))}|${nf(1 + t / 100)}} = 50`),
    C('Par quel point passent toutes les droites qui représentent une fonction linéaire ?', 'L’origine du repère', ['Le point (1 ; 1)', 'Le point (0 ; 1)', 'Le point (1 ; 0)'], 'L’image de 0 est toujours 0.')
  ];
});
PLUS('n_lin', 3, () => {
  const a = pick([1.5, 2.5, 3.5]), b = a + 1;
  return [
    `Deux droites passent par l’origine. La première passe par A(4 ; ${nf(4 * a)}) et la seconde par B(2 ; ${nf(2 * b)}).`,
    X('Calculer les coefficients des deux fonctions linéaires.', (f) => [`Première : ${f(a)}`, `Seconde : ${f(b)}`], `{${nf(4 * a)}|4} = ${nf(a)} et {${nf(2 * b)}|2} = ${nf(b)}`),
    C('Quelle droite monte le plus vite ?', 'La seconde', ['La première', 'Elles sont parallèles', 'On ne peut pas le savoir'], `${nf(b)} est plus grand que ${nf(a)}.`),
    N('Calculer l’écart entre les deux images de 10.', 10, `10 × ${nf(b)} − 10 × ${nf(a)} = 10`)
  ];
});
PLUS('affine_coef', 2, () => {
  const a = -R(2, 4), b = R(10, 16), x1 = R(1, 2), x2 = x1 + R(2, 3);
  return [
    `Une droite passe par A(${x1} ; ${a * x1 + b}) et B(${x2} ; ${a * x2 + b}).`,
    X('Trouver la fonction affine associée.', (f) => [`Coefficient directeur : ${f(a)}`, `Ordonnée à l’origine : ${f(b)}`], `{${a * x2 + b} − ${a * x1 + b}|${x2} − ${x1}} = ${nf(a)}, puis ${a * x1 + b} + ${-a * x1} = ${b}.`),
    C('Comment est cette droite ?', 'Elle descend', ['Elle monte', 'Elle est horizontale', 'Elle est verticale'], 'Son coefficient directeur est négatif.'),
    N('Calculer l’image de 10.', 10 * a + b, `${nf(a)} × 10 + ${b} = ${nf(10 * a + b)}`)
  ];
});
PLUS('affine_coef', 3, () => {
  const a = R(2, 4), b = R(20, 30), k = R(5, 9), c = a + 2, d = b - 2 * k;
  return [
    br('Deux salles de sport ont chacune un tarif mensuel.', `• Salle A : ${b} € d’abonnement, puis ${a} € par séance`, `• Salle B : ${d} € d’abonnement, puis ${c} € par séance`),
    X('Écrire le prix pour _x séances.', (f) => [`Salle A : ${f(a)}_x + ${f(b)}`, `Salle B : ${f(c)}_x + ${f(d)}`], 'L’abonnement ne dépend pas du nombre de séances.'),
    N('Trouver le nombre de séances pour lequel les prix sont égaux.', k, `${c}_x − ${a}_x = ${b} − ${d}, donc 2_x = ${2 * k}.`),
    C('Quelle salle choisir pour 15 séances ?', 'La salle A', ['La salle B', 'Les deux prix sont égaux'], `Au-delà de ${k} séances, la salle B coûte plus cher.`),
    N('Calculer alors l’économie, en euros.', 30 - 2 * k, `(${c} × 15 + ${d}) − (${a} × 15 + ${b}) = ${15 * c + d} − ${15 * a + b} = ${30 - 2 * k}`)
  ];
});
PLUS('thales_pap', 2, () => {
  const k = pick([1.5, 2, 2.5]), a = pick([4, 6]), b = pick([8, 10]), m = R(3, 6) * 2;
  return [
    `Les droites (BM) et (CN) se coupent en A, et (MN) est parallèle à (BC). Le point A est entre B et M. On donne AM = ${a} cm, AB = ${nf(a * k)} cm, AN = ${b} cm et BC = ${nf(m * k)} cm.`,
    X('Calculer AC et MN.', (f) => [`AC = ${f(b * k)} cm`, `MN = ${f(m)} cm`], `Le coefficient est {${nf(a * k)}|${a}} = ${nf(k)}.`),
    N('Calculer CN, en centimètres.', b * (1 + k), `A est entre C et N : ${nf(b * k)} + ${b} = ${nf(b * (1 + k))}.`),
    C('Quelle différence y a-t-il avec la configuration des triangles emboîtés ?', 'A est entre les points M et B', ['Les droites (MN) et (BC) ne sont plus parallèles', 'Il n’y a plus qu’un triangle', 'Les quotients ne sont plus égaux'], 'Les égalités de quotients restent les mêmes.')
  ];
});
PLUS('thales_pap', 2, () => {
  const k = pick([2, 3]), a = R(3, 6), s = a * (k + 1);
  return [
    `Deux segments [BM] et [CN] se coupent en A, avec (MN) parallèle à (BC). On donne BC = ${5 * k} cm, MN = 5 cm et BM = ${s} cm.`,
    N('Calculer le coefficient qui fait passer du triangle AMN au triangle ABC.', k, `{${5 * k}|5} = ${k}`),
    C('Comment exprimer BM à partir de AM ?', `BM = ${k + 1} × AM`, [`BM = ${k} × AM`, `BM = AM + ${k}`, `BM = ${k * k} × AM`], `AB = ${k} × AM, et BM = AB + AM.`),
    X('Calculer AM et AB.', (f) => [`AM = ${f(a)} cm`, `AB = ${f(a * k)} cm`], `{${s}|${k + 1}} = ${a} et ${k} × ${a} = ${a * k}`)
  ];
});
PLUS('thales_pap', 3, () => {
  const a = pick([20, 30]), k = R(3, 5), b = pick([15, 25]);
  return [
    br('Pour mesurer la largeur d’une rivière, on place des repères.', 'B est un arbre sur l’autre rive, et A est juste en face, au bord.', `On marche le long de la rive, de A jusqu’à C, sur ${a * k} m, puis de C jusqu’à D, sur ${a} m.`, `On s’éloigne ensuite de la rive, perpendiculairement, jusqu’à voir B et C alignés : on est en E, à ${b} m de D.`),
    C('Quelles droites sont parallèles ?', '(AB) et (DE)', ['(AD) et (BE)', '(AC) et (DE)', '(AB) et (CE)'], 'Elles sont toutes les deux perpendiculaires à la rive.'),
    N('Calculer le coefficient entre les triangles CDE et CAB.', k, `{CA|CD} = {${a * k}|${a}} = ${k}`),
    N('Calculer la largeur AB de la rivière, en mètres.', b * k, `${b} × ${k} = ${b * k}`)
  ];
});
PLUS('thales_pap', 3, () => {
  const a = R(2, 4), b = R(5, 8);
  return [
    `ABCD est un trapèze, avec (AB) parallèle à (CD). Ses diagonales se coupent en O. On donne AB = ${2 * b} cm, CD = ${b} cm et OA = ${2 * a} cm.`,
    X('Calculer le quotient et en déduire OC.', (f) => [`{CD|AB} = {${f(1)}|2}`, `OC = ${f(a)} cm`], `{${b}|${2 * b}} = {1|2} et {${2 * a}|2} = ${a}`),
    N('Calculer la diagonale AC, en centimètres.', 3 * a, `${2 * a} + ${a} = ${3 * a}`),
    N('Le triangle OCD a une aire de 7 cm². Calculer l’aire du triangle OAB, en cm².', 28, 'Les longueurs sont multipliées par 2, donc l’aire est multipliée par 4.')
  ];
});
PLUS('c_threc', 2, () => {
  const a = R(3, 6), b = R(4, 8), k = pick([1.5, 2, 2.5]);
  return [
    `Les points A, M, B sont alignés dans cet ordre, ainsi que A, N, C. On donne AM = ${a} cm, MB = ${nf(a * k - a)} cm, AN = ${b} cm et NC = ${nf(b * k - b)} cm.`,
    X('Calculer les longueurs utiles.', (f) => [`AB = ${f(a * k)} cm`, `AC = ${f(b * k)} cm`], 'M est entre A et B, et N est entre A et C.'),
    X('Comparer les quotients.', (f) => [`{AB|AM} = ${f(k)}`, `{AC|AN} = ${f(k)}`], `{${nf(a * k)}|${a}} = ${nf(k)} et {${nf(b * k)}|${b}} = ${nf(k)}`),
    C('Que peut-on conclure ?', '(MN) est parallèle à (BC)', ['(MN) est perpendiculaire à (BC)', '(MN) et (BC) se coupent', 'On ne peut rien conclure'], 'Les quotients sont égaux et les points sont alignés dans le même ordre : c’est la réciproque du théorème de Thalès.')
  ];
});
PLUS('c_threc', 2, () => {
  const a = R(3, 5), b = R(6, 9);
  return [
    br('Un élève étudie une figure où A, M, B et A, N, C sont alignés dans le même ordre.', `Il connaît AM = ${a} cm, AB = ${2 * a} cm, MN = ${b} cm et BC = ${2 * b} cm.`, 'Il affirme que les droites (MN) et (BC) sont parallèles.'),
    X('Calculer les deux quotients.', (f) => [`{AB|AM} = ${f(2)}`, `{BC|MN} = ${f(2)}`], `{${2 * a}|${a}} = 2 et {${2 * b}|${b}} = 2`),
    C('Pourquoi ne peut-on pas conclure ?', 'Il manque le quotient {AC|AN}', ['Les quotients sont trop grands', 'Il fallait additionner les longueurs', 'Les triangles ne sont pas rectangles'], 'La réciproque utilise les longueurs portées par les deux droites sécantes en A.'),
    N(`On sait aussi que AN = ${b + 1} cm. Calculer la longueur AC qui permettrait de conclure, en centimètres.`, 2 * (b + 1), `2 × ${b + 1} = ${2 * (b + 1)}`)
  ];
});
PLUS('c_threc', 3, () => {
  const a = pick([30, 40]), b = pick([50, 60]), e = pick([2, 3]);
  return [
    `Une table à repasser a deux pieds [BM] et [CN] qui se croisent en A. On mesure AM = ${a} cm, AB = ${2 * a} cm, AN = ${b} cm et AC = ${2 * b + e} cm. Le plateau est porté par (MN) et le sol par (BC).`,
    X('Calculer les produits en croix.', (f) => [`AM × AC = ${f(a * (2 * b + e))}`, `AN × AB = ${f(2 * a * b)}`], `${a} × ${2 * b + e} = ${nf(a * (2 * b + e))} et ${b} × ${2 * a} = ${nf(2 * a * b)}`),
    C('Que peut-on dire du plateau ?', 'Il n’est pas parallèle au sol', ['Il est parallèle au sol', 'Il est perpendiculaire au sol', 'Il manque une mesure'], 'Les produits en croix sont différents.'),
    N('Calculer la longueur AC à régler pour que le plateau soit horizontal, en centimètres.', 2 * b, `{${b} × ${2 * a}|${a}} = ${2 * b}`),
    N('De combien faut-il modifier cette longueur, en centimètres ?', e, `${2 * b + e} − ${2 * b} = ${e}`)
  ];
});
PLUS('c_threc', 3, () => {
  const a = R(2, 4), [p, q, h] = pick([[3, 4, 5], [6, 8, 10]]);
  return [
    `Un triangle ABC vérifie AB = ${p * a} cm, AC = ${q * a} cm et BC = ${h * a} cm. Le point M est sur [AB] avec AM = ${p} cm, et N est sur [AC] avec AN = ${q} cm.`,
    X('Calculer les quotients.', (f) => [`{AB|AM} = ${f(a)}`, `{AC|AN} = ${f(a)}`], `{${p * a}|${p}} = ${a} et {${q * a}|${q}} = ${a}`),
    N('Les droites (MN) et (BC) sont donc parallèles. Calculer MN, en centimètres.', h, `{${h * a}|${a}} = ${h}`),
    C('Quelle est la nature du triangle AMN ?', 'Rectangle en A', ['Rectangle en M', 'Isocèle en A', 'Équilatéral'], `${p}^{2} + ${q}^{2} = ${h * h} et ${h}^{2} = ${h * h}`)
  ];
});
PLUS('trigo', 2, () => {
  const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]);
  return [
    `Un triangle ABC est rectangle en A, avec AB = ${a} cm, AC = ${b} cm et BC = ${c} cm.`,
    X('Écrire les rapports pour l’angle B.', (f) => [`cos(B) = {${f(a)}|${c}}`, `sin(B) = {${f(b)}|${c}}`, `tan(B) = {${f(b)}|${f(a)}}`], '[AB] est adjacent à l’angle B, [AC] lui est opposé et [BC] est l’hypoténuse.'),
    C('À quel rapport de l’angle C le cosinus de l’angle B est-il égal ?', 'Son sinus', ['Son cosinus', 'Sa tangente', 'Aucun'], `sin(C) = {AB|BC} = {${a}|${c}}`),
    N('Calculer l’angle B, en degrés. Arrondir à l’unité.', Math.round(Math.acos(a / c) / rad), `On cherche l’angle dont le cosinus est {${a}|${c}}.`)
  ];
});
PLUS('trigo', 2, () => {
  const x = pick([32, 38, 55]), b = R(6, 12), t = rnd(b * Math.tan(x * rad), 1);
  return [
    `Un triangle rectangle a un angle aigu de ${x}°. Le côté adjacent à cet angle mesure ${b} cm. On cherche le côté opposé.`,
    C('Quel rapport faut-il utiliser ?', 'La tangente', ['Le sinus', 'Le cosinus', 'Le théorème de Pythagore seul'], 'La tangente relie le côté opposé et le côté adjacent.'),
    N('Calculer le côté opposé, en centimètres. Arrondir au dixième.', t, `${b} × tan(${x}°) ≈ ${nf(t)}`),
    N('Calculer l’aire du triangle, à partir du résultat arrondi, en cm². Arrondir au dixième.', rnd((b * t) / 2, 1), `{${b} × ${nf(t)}|2} ${ap((b * t) / 2, rnd((b * t) / 2, 1))} ${nf(rnd((b * t) / 2, 1))}`),
    C('Pour quel angle les deux côtés de l’angle droit sont-ils égaux ?', '45°', ['30°', '60°', '90°'], 'La tangente de 45° est égale à 1.')
  ];
});
PLUS('trigo', 3, () => {
  const c = pick([0.6, 0.8]), s = rnd(Math.sqrt(1 - c * c), 1), h = pick([10, 20, 25]);
  return [
    `Dans un triangle rectangle, un angle aigu a pour cosinus ${nf(c)}. L’hypoténuse mesure ${h} cm.`,
    N('Calculer le côté adjacent à cet angle, en centimètres.', c * h, `${nf(c)} × ${h} = ${nf(c * h)}`),
    N('Calculer le côté opposé avec le théorème de Pythagore, en centimètres.', s * h, `${h}^{2} − ${nf(c * h)}^{2} = ${h * h} − ${nf((c * h) ** 2)} = ${nf((s * h) ** 2)}`),
    X('En déduire deux rapports.', (f) => [`Sinus : ${f(s)}`, `Tangente, arrondie au centième : ${f(rnd(s / c, 2))}`], `{${nf(s * h)}|${h}} = ${nf(s)} et {${nf(s * h)}|${nf(c * h)}} ${ap(s / c, rnd(s / c, 2))} ${nf(rnd(s / c, 2))}`),
    N('Calculer la somme du carré du cosinus et du carré du sinus.', 1, `${nf(c)}^{2} + ${nf(s)}^{2} = ${nf(rnd(c * c, 2))} + ${nf(rnd(s * s, 2))} = 1`)
  ];
});
PLUS('trigo', 3, () => {
  const d = pick([40, 50, 60]), a = pick([35, 40]), b = pick([15, 20]);
  const h1 = rnd(d * Math.tan(a * rad), 1), h2 = rnd(d * Math.tan(b * rad), 1);
  return [
    `Depuis une fenêtre, on observe un immeuble situé à ${d} m. On voit son sommet avec un angle de ${a}° au-dessus de l’horizontale, et sa base avec un angle de ${b}° en dessous.`,
    N('Calculer la hauteur de l’immeuble au-dessus de la fenêtre, en mètres. Arrondir au dixième.', h1, `${d} × tan(${a}°) ≈ ${nf(h1)}`),
    N('Calculer la hauteur de la fenêtre au-dessus du sol, en mètres. Arrondir au dixième.', h2, `${d} × tan(${b}°) ≈ ${nf(h2)}`),
    N('En déduire la hauteur de l’immeuble, en mètres.', rnd(h1 + h2, 1), `${nf(h1)} + ${nf(h2)} = ${nf(rnd(h1 + h2, 1))}`)
  ];
});
PLUS('trigo_long', 2, () => {
  const h = pick([3, 4, 5]), x = pick([20, 25, 35]), L = rnd(h / Math.sin(x * rad), 1);
  return [
    `Un toboggan a une hauteur de ${h} m. Il fait un angle de ${x}° avec le sol.`,
    C('Quelle égalité relie la longueur _L du toboggan et sa hauteur ?', `sin(${x}°) = {${h}|_L}`, [`sin(${x}°) = {_L|${h}}`, `cos(${x}°) = {${h}|_L}`, `tan(${x}°) = {${h}|_L}`], 'La hauteur est le côté opposé à l’angle et le toboggan est l’hypoténuse.'),
    N('Calculer cette longueur, en mètres. Arrondir au dixième.', L, `{${h}|sin(${x}°)} ≈ ${nf(L)}`),
    C(`Une personne trouve ${nf(rnd(h * Math.sin(x * rad), 1))} m. Comment voir que ce résultat est faux ?`, 'Le toboggan serait plus court que sa hauteur', ['Le résultat n’est pas un entier', 'L’angle est plus petit que 45°', 'Le résultat est plus petit que 10'], 'L’hypoténuse est le plus long des trois côtés.')
  ];
});
PLUS('trigo_long', 2, () => {
  const c = R(6, 12), x = pick([50, 60, 70]), h = rnd(c * Math.sin(x * rad), 1), b = R(8, 14);
  return [
    `Dans un triangle ABC, AB = ${c} cm, BC = ${b} cm et l’angle B mesure ${x}°. On trace la hauteur [AH], avec H sur [BC].`,
    C('Dans quel triangle rectangle peut-on calculer AH ?', 'Le triangle ABH', ['Le triangle ABC', 'Aucun', 'Un triangle rectangle en A'], 'Il est rectangle en H, et on connaît son hypoténuse [AB] et l’angle B.'),
    N('Calculer AH, en centimètres. Arrondir au dixième.', h, `${c} × sin(${x}°) ≈ ${nf(h)}`),
    N('Calculer l’aire du triangle ABC, à partir du résultat arrondi, en cm². Arrondir à l’unité.', Math.round((b * h) / 2), `{${b} × ${nf(h)}|2} ${ap((b * h) / 2, Math.round((b * h) / 2))} ${Math.round((b * h) / 2)}`)
  ];
});
PLUS('trigo_long', 3, () => {
  const d = pick([20, 30]), a = 30, b = 45;
  const h = rnd(d / (1 / Math.tan(a * rad) - 1), 1);
  return [
    `Une personne voit le sommet d’une tour avec un angle de ${a}°. Elle avance de ${d} m vers la tour et voit le sommet avec un angle de ${b}°. On note _h la hauteur de la tour au-dessus des yeux, en mètres.`,
    C('Après avoir avancé, à quelle distance de la tour se trouve la personne ?', '_h mètres', ['2_h mètres', `${d} mètres`, `${d} − _h mètres`], 'tan(45°) = 1 : les deux côtés de l’angle droit sont égaux.'),
    X('Exprimer la distance de départ.', (f) => [`_h + ${f(d)} mètres`], `La personne a avancé de ${d} m.`),
    N(`On admet que _h = {${d}|1,732 − 1}. Calculer _h. Arrondir au dixième.`, h, `{${d}|0,732} ≈ ${nf(h)}. Le nombre 1,732 est une valeur approchée de l’inverse de tan(30°).`),
    N('Les yeux sont à 1,6 m du sol. En déduire la hauteur totale de la tour, en mètres.', rnd(h + 1.6, 1), `${nf(h)} + 1,6 = ${nf(rnd(h + 1.6, 1))}`)
  ];
});
PLUS('trigo_long', 3, () => {
  const n = pick([6, 8, 10]), r = 10, x = 180 / n, d = rnd(r * Math.sin(x * rad), 2);
  return [
    `Un polygone régulier à ${n} côtés est inscrit dans un cercle de ${r} cm de rayon. On joint le centre O à deux sommets voisins A et B. H est le milieu de [AB].`,
    N('Calculer l’angle AOB, en degrés.', 360 / n, `{360|${n}} = ${nf(360 / n)}`),
    N('Calculer l’angle AOH, en degrés.', x, 'La droite (OH) partage l’angle AOB en deux angles égaux.'),
    N('Calculer AH, en centimètres. Arrondir au centième.', d, `${r} × sin(${nf(x)}°) ${ap(r * Math.sin(x * rad), d)} ${nf(d)}`),
    N('Calculer le périmètre du polygone, à partir du résultat précédent, en centimètres. Arrondir au dixième.', rnd(2 * n * d, 1), `2 × ${nf(d)} × ${n} ${ap(2 * n * d, rnd(2 * n * d, 1))} ${nf(rnd(2 * n * d, 1))}`)
  ];
});
PLUS('trigo_angle', 2, () => {
  const p = pick([6, 8, 10, 12]), x = rnd(Math.atan(p / 100) / rad, 1);
  return [
    `Une route a une pente de ${p} % : elle monte de ${p} m pour 100 m parcourus à l’horizontale.`,
    X('Écrire la tangente de l’angle avec l’horizontale.', (f) => [`{${f(p)}|100} = ${f(p / 100)}`], 'C’est la hauteur, opposée à l’angle, divisée par la distance horizontale.'),
    N('Calculer cet angle, en degrés. Arrondir au dixième.', x, `L’angle dont la tangente est ${nf(p / 100)} mesure environ ${nf(x)}°.`),
    C('Une pente de 100 % correspond à quel angle ?', '45°', ['90°', '100°', '60°'], 'La tangente est égale à 1 : la hauteur est égale à la distance horizontale.')
  ];
});
PLUS('trigo_angle', 2, () => {
  const L = R(8, 12), l = R(4, 6), x = Math.round(Math.atan(l / L) / rad);
  return [
    `Un rectangle ABCD a une longueur AB = ${L} cm et une largeur BC = ${l} cm.`,
    C('Quel rapport donne directement l’angle BAC ?', `Sa tangente, {${l}|${L}}`, [`Son sinus, {${l}|${L}}`, `Son cosinus, {${l}|${L}}`, `Sa tangente, {${L}|${l}}`], 'On connaît le côté opposé [BC] et le côté adjacent [AB].'),
    N('Calculer l’angle BAC, en degrés. Arrondir à l’unité.', x, `L’angle dont la tangente est {${l}|${L}} mesure environ ${x}°.`),
    N('En déduire l’angle CAD, en degrés.', 90 - x, `90 − ${x} = ${90 - x}`),
    N('Calculer l’angle aigu formé par les deux diagonales, en degrés, à partir des angles arrondis.', 2 * x, `Dans le triangle isocèle formé au centre, l’angle au sommet mesure 180 − 2 × ${x}. L’angle voisin mesure 2 × ${x} = ${2 * x}.`)
  ];
});
PLUS('trigo_angle', 3, () => {
  const e = pick([4, 5, 6]), h = rnd(e - pick([0.2, 0.3]), 1);
  const b = rnd(Math.sqrt(e * e - h * h), 2);
  return [
    `Pour être stable, une échelle doit faire un angle compris entre 70° et 80° avec le sol. Une échelle de ${e} m atteint une hauteur de ${nf(h)} m.`,
    N('Calculer le sinus de l’angle avec le sol. Arrondir au centième.', rnd(h / e, 2), `{${nf(h)}|${e}} ${ap(h / e, rnd(h / e, 2))} ${nf(rnd(h / e, 2))}`),
    N('Calculer l’angle, en degrés. Arrondir à l’unité.', Math.round(Math.asin(h / e) / rad), `L’angle dont le sinus est {${nf(h)}|${e}} mesure environ ${Math.round(Math.asin(h / e) / rad)}°.`),
    N('Calculer la distance entre le pied de l’échelle et le mur, en mètres. Arrondir au centième.', b, `√(${e}^{2} − ${nf(h)}^{2}) ≈ ${nf(b)}`),
    C('L’échelle respecte-t-elle la consigne ?', Math.asin(h / e) / rad >= 70 && Math.asin(h / e) / rad <= 80 ? 'Oui, l’angle est dans l’intervalle' : Math.asin(h / e) / rad < 70 ? 'Non, l’échelle est trop inclinée vers le sol' : 'Non, l’échelle est trop verticale', ['Oui, l’angle est dans l’intervalle', 'Non, l’échelle est trop inclinée vers le sol', 'Non, l’échelle est trop verticale'].filter((z) => z !== (Math.asin(h / e) / rad >= 70 && Math.asin(h / e) / rad <= 80 ? 'Oui, l’angle est dans l’intervalle' : Math.asin(h / e) / rad < 70 ? 'Non, l’échelle est trop inclinée vers le sol' : 'Non, l’échelle est trop verticale')), 'On compare l’angle calculé à 70° et à 80°.')
  ];
});
PLUS('trigo_angle', 3, () => {
  const a = R(4, 6), b = a + R(2, 4), c = rnd(Math.sqrt(a * a + b * b), 1), x = Math.round(Math.atan(a / b) / rad);
  return [
    `Un bateau part d’un port. Il navigue ${b} km vers l’est, puis ${a} km vers le nord.`,
    N('Calculer la distance en ligne droite jusqu’au port, en kilomètres. Arrondir au dixième.', c, `√(${b}^{2} + ${a}^{2}) = √${a * a + b * b} ${ap(Math.sqrt(a * a + b * b), c)} ${nf(c)}`),
    N('Calculer l’angle entre la direction de l’est et la ligne droite qui va du port au bateau, en degrés. Arrondir à l’unité.', x, `L’angle dont la tangente est {${a}|${b}} mesure environ ${x}°.`),
    C('Le bateau aurait pu aller tout droit. Quelle distance aurait-il économisée, environ ?', `${nf(rnd(a + b - c, 1))} km`, [`${nf(rnd(c - b, 1))} km`, `${nf(rnd(c, 1))} km`, `${nf(rnd(c - a, 1))} km`], `${a} + ${b} − ${nf(c)} = ${nf(rnd(a + b - c, 1))}`)
  ];
});
PLUS('c_sembl', 2, () => {
  const a = R(40, 55), b = R(60, 75), k = pick([2, 3]), L = R(4, 7);
  return [
    br('Deux triangles ABC et DEF sont étudiés.', `• ABC : angle A de ${a}°, angle B de ${b}°`, `• DEF : angle D de ${a}°, angle F de ${180 - a - b}°`, `• AB = ${L} cm et DE = ${L * k} cm`),
    N('Calculer l’angle E, en degrés.', b, `180 − ${a} − ${180 - a - b} = ${b}`),
    C('Que peut-on conclure ?', 'Les triangles sont semblables', ['Les triangles sont égaux', 'Les triangles sont rectangles', 'On ne peut rien conclure'], 'Leurs angles sont égaux deux à deux, mais leurs côtés n’ont pas les mêmes longueurs.'),
    N('Calculer le coefficient d’agrandissement.', k, `{${L * k}|${L}} = ${k}`),
    N(`L’aire de ABC est 6 cm². Calculer l’aire de DEF, en cm².`, 6 * k * k, `6 × ${k}^{2} = ${6 * k * k}`)
  ];
});
PLUS('c_sembl', 2, () => {
  const k = pick([0.5, 1.5, 2.5]), s = [4, 6, 8];
  return [
    `Les côtés d’un triangle mesurent ${s.join(' cm, ')} cm. Un triangle semblable a un périmètre de ${nf(18 * k)} cm.`,
    N('Calculer le périmètre du premier triangle, en centimètres.', 18, '4 + 6 + 8 = 18'),
    N('Calculer le coefficient qui fait passer du premier triangle au second.', k, `{${nf(18 * k)}|18} = ${nf(k)}`),
    X('Calculer les côtés du second triangle, du plus petit au plus grand.', (f) => s.map((z) => `${f(z * k)} cm`), `On multiplie chaque côté par ${nf(k)}.`)
  ];
});
PLUS('c_sembl', 3, () => {
  const [p, q, h] = pick([[6, 8, 10], [9, 12, 15], [15, 20, 25]]), ah = (p * q) / h;
  return [
    `Un triangle ABC est rectangle en A, avec AB = ${p} cm, AC = ${q} cm et BC = ${h} cm. On trace la hauteur [AH].`,
    C('Pourquoi les triangles ABC et HBA sont-ils semblables ?', 'Ils ont un angle droit et l’angle B en commun', ['Ils ont un côté commun seulement', 'Ils ont la même aire', 'Ils ont deux côtés égaux'], 'Deux angles égaux suffisent, car la somme des angles est toujours 180°.'),
    X('Calculer le coefficient de réduction.', (f) => [`{AB|BC} = {${p}|${h}} = ${f(p / h)}`], 'On compare les deux hypoténuses.'),
    N('Calculer AH, en centimètres.', ah, `${q} × ${nf(p / h)} = ${nf(ah)}`),
    N('Calculer BH, en centimètres.', (p * p) / h, `${p} × ${nf(p / h)} = ${nf((p * p) / h)}`)
  ];
});
PLUS('c_sembl', 3, () => {
  const a = pick([10, 15]), t = a * 1.5;
  return [
    `Une feuille A4 mesure 21 cm sur 29,7 cm. Une affiche mesure ${nf(a * 2.1)} cm sur ${nf(t * 2)} cm.`,
    X('Calculer les quotients longueur sur largeur. Arrondir au centième.', (f) => [`Feuille A4 : ${f(rnd(29.7 / 21, 2))}`, `Affiche : ${f(rnd((t * 2) / (a * 2.1), 2))}`], `{29,7|21} ≈ 1,41 et {${nf(t * 2)}|${nf(a * 2.1)}} ≈ ${nf(rnd((t * 2) / (a * 2.1), 2))}`),
    C('L’affiche a-t-elle exactement la forme d’une feuille A4 ?', 'Non, car les quotients sont différents', ['Oui, car les deux sont des rectangles', 'Oui, car tous les rectangles sont semblables', 'Non, car l’affiche est plus grande'], 'Deux rectangles ont la même forme seulement si leurs côtés sont proportionnels.'),
    N('Calculer la longueur d’une affiche de 63 cm de large à la forme A4, en centimètres.', 89.1, 'Le coefficient est {63|21} = 3, et 29,7 × 3 = 89,1.')
  ];
});
PLUS('c_homo', 2, () => {
  const k = pick([2, 3]), d = R(3, 7), A = R(4, 9);
  return [
    `Une homothétie de centre O et de rapport −${k} transforme un triangle F en un triangle F′. Un point A de F vérifie OA = ${d} cm. L’aire de F est ${A} cm².`,
    X('Calculer des longueurs.', (f) => [`OA′ = ${f(k * d)} cm`, `AA′ = ${f((k + 1) * d)} cm`], 'Le rapport est négatif : O est entre A et A′.'),
    N('Calculer l’aire de F′, en cm².', A * k * k, `${A} × ${k}^{2} = ${A * k * k}`),
    C('À quelle transformation une homothétie de rapport −1 est-elle égale ?', 'Une symétrie centrale', ['Une translation', 'Une symétrie axiale', 'Elle ne change rien'], 'OA′ = OA, et O est le milieu de [AA′].')
  ];
});
PLUS('c_homo', 2, () => {
  const n = pick([5, 6, 8, 10]);
  return [
    `Une rosace est obtenue en répétant ${n} fois un pétale par rotation autour de son centre.`,
    N('Calculer l’angle entre deux pétales voisins, en degrés.', 360 / n, `{360|${n}} = ${360 / n}`),
    N('Calculer l’angle qui fait passer du premier au quatrième pétale, en degrés.', (3 * 360) / n, `Il y a 3 espaces : 3 × ${360 / n} = ${1080 / n}.`),
    C('Pourquoi tous les pétales ont-ils la même aire ?', 'Une rotation conserve les longueurs et les aires', ['Une rotation agrandit les figures', 'Le centre est le même', 'Ils forment un cercle'], 'L’image est superposable à la figure de départ.')
  ];
});
PLUS('c_homo', 3, () => {
  const a = R(1, 3), b = R(1, 4), k = pick([2, 3]);
  return [
    `Dans un repère, on considère le point A(${a} ; −${b}) et l’homothétie de centre O, l’origine, et de rapport ${k}.`,
    X('Donner l’image A′ de A.', (f) => [`A′ (${f(k * a)} ; ${f(-k * b)})`], `On multiplie les coordonnées par ${k}.`),
    X(`Donner l’image de A′ par l’homothétie de centre O et de rapport −{1|${k}}.`, (f) => [`(${f(-a)} ; ${f(b)})`], `On multiplie les coordonnées par −{1|${k}}.`),
    C('Quelle transformation fait passer directement de A à ce dernier point ?', 'La symétrie de centre O', ['La symétrie d’axe horizontal', 'Une translation', 'Une rotation de 90°'], 'Les deux coordonnées ont changé de signe.'),
    N(`Deux homothéties de rapports ${k} et 4 sont appliquées à la suite, avec le même centre. Donner le rapport total.`, 4 * k, `${k} × 4 = ${4 * k}`)
  ];
});
PLUS('c_homo', 3, () => {
  const L = pick([12, 18, 24]), k = pick([1.5, 2, 3]);
  return [
    `Un projecteur agrandit une image de ${L} mm de large. C’est une homothétie dont le centre est la lampe. L’image est à 10 cm de la lampe et l’écran est à ${nf(k)} m de la lampe.`,
    N('Calculer le rapport d’agrandissement.', k * 10, `${nf(k)} m = ${nf(k * 100)} cm et {${nf(k * 100)}|10} = ${nf(k * 10)}`),
    N('Calculer la largeur sur l’écran, en centimètres.', L * k, `${L} × ${nf(k * 10)} = ${nf(L * k * 10)} mm`),
    N('On veut une largeur deux fois plus grande. Calculer la distance entre la lampe et l’écran, en mètres.', 2 * k, 'La largeur est proportionnelle à la distance.'),
    C('Par combien l’aire de l’image sur l’écran est-elle alors multipliée ?', 'Par 4', ['Par 2', 'Par 8', 'Elle ne change pas'], '2^{2} = 4')
  ];
});
PLUS('c_boule', 2, () => {
  const d = pick([6, 12, 18]), r = d / 2;
  return [
    `Un objet a la forme d’une demi-boule de ${d} cm de diamètre.`,
    N('Donner le rayon, en centimètres.', r, `{${d}|2} = ${r}`),
    X('Calculer le volume exact de la demi-boule.', (f) => [`${f((2 * r ** 3) / 3)}π cm³`], `{1|2} × {4|3} × π × ${r}^{3}`),
    N('Calculer le volume arrondi à l’unité, en cm³.', Math.round((2 * Math.PI * r ** 3) / 3), `${(2 * r ** 3) / 3} × π ≈ ${Math.round((2 * Math.PI * r ** 3) / 3)}`),
    X('Calculer l’aire exacte de la partie arrondie.', (f) => [`${f(2 * r * r)}π cm²`], `{1|2} × 4 × π × ${r}^{2}`)
  ];
});
PLUS('c_boule', 2, () => {
  const r = pick([10, 15, 20]);
  return [
    `Un ballon sphérique de ${r} cm de rayon est recouvert de cuir.`,
    X('Calculer l’aire exacte du cuir.', (f) => [`${f(4 * r * r)}π cm²`], `4 × π × ${r}^{2}`),
    N('Calculer l’aire du cuir, arrondie à l’unité, en cm².', Math.round(4 * Math.PI * r * r), `${nf(4 * r * r)} × π ≈ ${nf(Math.round(4 * Math.PI * r * r))}`),
    N('Le rayon est doublé. Par combien l’aire est-elle multipliée ?', 4, '2^{2} = 4'),
    C('Quelle est la différence entre une boule et une sphère ?', 'La sphère est seulement la surface', ['La boule est plus petite', 'La sphère est pleine', 'Il n’y en a pas'], 'La boule contient aussi tous les points de l’intérieur.')
  ];
});
PLUS('c_boule', 3, () => {
  const r = pick([3, 6]), H = pick([2, 4]), Rc = r * 2;
  return [
    `Une boule de ${r} cm de rayon est plongée entièrement dans un récipient cylindrique de ${Rc} cm de rayon, qui contient de l’eau.`,
    X('Calculer le volume exact de la boule.', (f) => [`${f((4 * r ** 3) / 3)}π cm³`], `{4|3} × π × ${r}^{3}`),
    X('Calculer l’aire exacte de la base du cylindre.', (f) => [`${f(Rc * Rc)}π cm²`], `π × ${Rc}^{2}`),
    N('Calculer la montée du niveau de l’eau, en centimètres.', r / 3, `{${(4 * r ** 3) / 3}π|${Rc * Rc}π} = ${nf(r / 3)}`),
    N(`On plonge ensuite ${H} autres boules identiques. Calculer la montée totale, en centimètres.`, ((H + 1) * r) / 3, `${H + 1} × ${nf(r / 3)} = ${nf(((H + 1) * r) / 3)}`)
  ];
});
PLUS('c_boule', 3, () => {
  const r = pick([6, 9]), n = pick([8, 27]), k = Math.cbrt(n), q = r / (n === 8 ? 2 : 3);
  return [
    `Une boule de métal de ${r} cm de rayon est fondue pour fabriquer ${n} petites boules identiques.`,
    X('Calculer le volume exact de la grande boule.', (f) => [`${f((4 * r ** 3) / 3)}π cm³`], `{4|3} × π × ${r}^{3}`),
    N('Calculer le rayon d’une petite boule, en centimètres.', q, `Le volume est divisé par ${n}, donc le rayon est divisé par ${Math.round(k)} : {${r}|${Math.round(k)}} = ${nf(q)}.`),
    C('Comment l’aire totale des petites boules se compare-t-elle à celle de la grande ?', `Elle est ${Math.round(k)} fois plus grande`, ['Elle est égale', `Elle est ${Math.round(k)} fois plus petite`, `Elle est ${n} fois plus grande`], `Chaque aire est divisée par ${Math.round(k) ** 2}, mais il y a ${n} boules.`)
  ];
});
PLUS('l_sections', 2, () => {
  const a = R(4, 8), L = R(9, 14), d = R(2, 3);
  return [
    `Un pavé droit mesure ${L} cm de long, ${a} cm de large et ${a + 2} cm de haut. On le coupe par un plan perpendiculaire à sa longueur, à ${d} cm d’une extrémité.`,
    X('Donner les dimensions de la section.', (f) => [`${f(a)} cm sur ${f(a + 2)} cm`], 'La section est identique à la face parallèle au plan.'),
    X('Calculer les volumes des deux morceaux.', (f) => [`Petit morceau : ${f(a * (a + 2) * d)} cm³`, `Grand morceau : ${f(a * (a + 2) * (L - d))} cm³`], `L’aire de la section est ${a * (a + 2)} cm².`),
    C('À quelle distance faut-il couper pour obtenir deux volumes égaux ?', `${nf(L / 2)} cm`, [`${d + 1} cm`, `${L} cm`, `${a} cm`], `C’est la moitié de la longueur : {${L}|2} = ${nf(L / 2)}.`)
  ];
});
PLUS('l_sections', 2, () => {
  const r = pick([5, 10, 13]), d = ({ 5: 3, 10: 6, 13: 5 } as Record<number, number>)[r], h = pick([12, 20]), m = Math.sqrt(r * r - d * d);
  return [
    `Un cylindre a un rayon de ${r} cm et une hauteur de ${h} cm. On le coupe par un plan parallèle à son axe, à ${d} cm de celui-ci.`,
    C('Quelle est la nature de la section ?', 'Un rectangle', ['Un disque', 'Un triangle', 'Un trapèze'], 'Le plan est parallèle à l’axe du cylindre.'),
    N('Calculer la moitié de la largeur de la section, en centimètres.', m, `${r}^{2} − ${d}^{2} = ${m * m}, et √${m * m} = ${m}.`),
    N('Calculer l’aire de la section, en cm².', 2 * m * h, `2 × ${m} × ${h} = ${2 * m * h}`)
  ];
});
PLUS('l_sections', 3, () => {
  const c = pick([12, 18, 24]), h = pick([15, 30]), k = pick([3, 2]);
  const V = (c * c * h) / 3;
  return [
    `Une pyramide a une base carrée de ${c} cm de côté et une hauteur de ${h} cm. On la coupe par un plan parallèle à la base, à ${nf(h / k)} cm du sommet.`,
    N('Calculer le côté de la section, en centimètres.', c / k, `Le coefficient de réduction est {${nf(h / k)}|${h}} = {1|${k}}, et {${c}|${k}} = ${c / k}.`),
    N('Calculer le volume de la pyramide de départ, en cm³.', V, `{${c * c} × ${h}|3} = ${nf(V)}`),
    X('Trouver la fraction du volume occupée par la petite pyramide.', (f) => [`{1|${f(k ** 3)}}`], `{1|${k}} × {1|${k}} × {1|${k}} = {1|${k ** 3}}`),
    N('Calculer le volume du tronc de pyramide restant, en cm³. Arrondir à l’unité si besoin.', Math.round(V - V / k ** 3), `${nf(V)} × {${k ** 3 - 1}|${k ** 3}} ${ap(V - V / k ** 3, Math.round(V - V / k ** 3))} ${nf(Math.round(V - V / k ** 3))}`)
  ];
});
PLUS('l_sections', 3, () => {
  const [d, s, r] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
  return [
    `Une pastèque est assimilée à une boule. Une tranche plane, à ${d} cm du centre, a un rayon de ${s} cm.`,
    N('Calculer le rayon de la pastèque, en centimètres.', r, `${d}^{2} + ${s}^{2} = ${r * r}, et √${r * r} = ${r}.`),
    C('À quelle distance du centre la section est-elle réduite à un point ?', `${r} cm`, ['0 cm', `${s} cm`, `${d + s} cm`], 'Le plan touche alors la boule en un seul point : il est tangent.'),
    X('Comparer deux sections, par leur aire exacte.', (f) => [`Section étudiée : ${f(s * s)}π cm²`, `Section passant par le centre : ${f(r * r)}π cm²`], `π × ${s}^{2} et π × ${r}^{2}`)
  ];
});
PLUS('c_sphere', 2, () => {
  const a = R(2, 5) * 10, b = R(1, 4) * 10;
  return [
    `Une ville A est à la latitude ${a}° Nord et à la longitude ${b}° Ouest. Une ville B est à la latitude ${b}° Sud, sur le même méridien.`,
    C('Quelle coordonnée les deux villes ont-elles en commun ?', 'La longitude', ['La latitude', 'L’altitude', 'Aucune'], 'Tous les points d’un même demi-méridien ont la même longitude.'),
    N('Calculer l’angle entre les deux villes, vu du centre de la Terre, en degrés.', a + b, `L’équateur est entre les deux : ${a} + ${b} = ${a + b}.`),
    N('Calculer leur distance le long du méridien, en kilomètres. Un tour complet mesure 40 000 km. Arrondir à l’unité.', Math.round(((a + b) * 40000) / 360), `{${a + b}|360} × 40 000 ≈ ${nf(Math.round(((a + b) * 40000) / 360))}`)
  ];
});
PLUS('c_sphere', 2, () => {
  return [
    'On repère des lieux particuliers sur la Terre.',
    X('Donner des latitudes, en degrés.', (f) => [`L’équateur : ${f(0)}°`, `Le pôle Nord : ${f(90)}° Nord`], 'La latitude se mesure à partir de l’équateur.'),
    C('Quelle est la longitude du méridien de Greenwich ?', '0°', ['90°', '180°', '360°'], 'C’est le méridien de référence.'),
    C('Un point a pour coordonnées 20° Sud et 30° Est. Où se trouve-t-il ?', 'Sous l’équateur, à l’est de Greenwich', ['Au-dessus de l’équateur, à l’est de Greenwich', 'Sous l’équateur, à l’ouest de Greenwich', 'Sur l’équateur'], 'La latitude est au Sud et la longitude est à l’Est.')
  ];
});
PLUS('c_sphere', 3, () => {
  const l = pick([40, 50, 60]), r = Math.round(6371 * Math.cos(l * rad));
  return [
    `La Terre est assimilée à une sphère de 6 371 km de rayon. On étudie le parallèle de latitude ${l}° Nord. Son rayon est égal à 6 371 × cos(${l}°).`,
    N('Calculer ce rayon, en kilomètres. Arrondir à l’unité.', r, `6 371 × cos(${l}°) ≈ ${nf(r)}`),
    N('Calculer la longueur du parallèle, à partir du rayon arrondi, en kilomètres. Arrondir à l’unité.', Math.round(2 * Math.PI * r), `2 × π × ${nf(r)} ≈ ${nf(Math.round(2 * Math.PI * r))}`),
    C('Quel parallèle est le plus long ?', 'L’équateur', [`Celui de latitude ${l}°`, 'Celui de latitude 89°', 'Ils ont tous la même longueur'], 'Le cosinus est maximal pour une latitude de 0°.')
  ];
});
PLUS('c_sphere', 3, () => {
  const d = R(2, 6), h = R(8, 11);
  return [
    `Un avion part à ${h} h, heure locale, d’une ville de longitude 15° Est. Il arrive ${d} heures plus tard dans une ville de longitude ${15 + 15 * d}° Est. La Terre tourne de 15° par heure vers l’est.`,
    N('Calculer le décalage horaire théorique, en heures.', d, `{${15 * d}|15} = ${d}`),
    C('Dans quelle ville le soleil se lève-t-il en premier ?', 'La ville d’arrivée', ['La ville de départ', 'Dans les deux en même temps', 'Cela dépend du jour'], 'Elle est plus à l’est.'),
    N('Calculer l’heure locale d’arrivée, en heures.', h + 2 * d, `${h} + ${d} heures de vol + ${d} heures de décalage = ${h + 2 * d}`)
  ];
});
PLUS('l_classes', 2, () => {
  const e = [R(3, 6), R(8, 12), R(5, 9), R(2, 4)], n = e.reduce((a, b) => a + b, 0), b = [0, 10, 20, 30, 40];
  return [
    br('Un libraire note la durée de visite de ses clients, en minutes :', ...e.map((z, i) => `• [${b[i]} ; ${b[i + 1]}[ : ${z} clients`)),
    N('Calculer l’effectif total.', n, `${e.join(' + ')} = ${n}`),
    N('Calculer le nombre de clients restés au moins 20 minutes.', e[2] + e[3], `${e[2]} + ${e[3]} = ${e[2] + e[3]}`),
    C('Quelle est la classe modale ?', '[10 ; 20[', ['[0 ; 10[', '[20 ; 30[', '[30 ; 40['], 'C’est la classe qui a le plus grand effectif.'),
    C('Dans quelle classe range-t-on une visite de 30 minutes ?', '[30 ; 40[', ['[20 ; 30[', 'Dans les deux', 'Dans aucune'], 'Le nombre 30 est exclu de la classe [20 ; 30[.')
  ];
});
PLUS('l_classes', 2, () => {
  const a = R(3, 5), b = R(6, 9);
  const c = 20 - a - b, s = a * 155 + b * 165 + c * 175;
  return [
    br('On mesure la taille de 20 joueurs, en centimètres :', `• [150 ; 160[ : ${a}`, `• [160 ; 170[ : ${b}`, `• [170 ; 180[ : ${c}`),
    X('Donner les centres des classes extrêmes.', (f) => [`[150 ; 160[ : ${f(155)}`, `[170 ; 180[ : ${f(175)}`], 'Le centre est la moyenne des deux bornes.'),
    N('Calculer une estimation de la taille moyenne, en centimètres.', s / 20, `{${a} × 155 + ${b} × 165 + ${c} × 175|20} = {${nf(s)}|20} = ${nf(s / 20)}`),
    N('Calculer le pourcentage de joueurs qui mesurent moins de 170 cm.', (a + b) * 5, `{${a + b}|20} = ${nf((a + b) / 20)}`)
  ];
});
PLUS('l_classes', 3, () => {
  const k = pick([2, 3]);
  const e = [4 * k, 10 * k, 6 * k];
  return [
    br('Un histogramme représente les salaires d’une équipe.', `L’aire d’un carreau représente ${k} personnes.`, '• [1 400 ; 1 600[ : 4 carreaux', '• [1 600 ; 1 800[ : 10 carreaux', '• [1 800 ; 2 000[ : 6 carreaux'),
    X('Calculer les effectifs.', (f) => [`[1 400 ; 1 600[ : ${f(e[0])}`, `[1 600 ; 1 800[ : ${f(e[1])}`, `[1 800 ; 2 000[ : ${f(e[2])}`], `On multiplie le nombre de carreaux par ${k}.`),
    N('Calculer une estimation du salaire moyen, en euros.', (1500 * 4 + 1700 * 10 + 1900 * 6) / 20, '{4 × 1 500 + 10 × 1 700 + 6 × 1 900|20} = {34 400|20} = 1 720'),
    N('Chaque salaire augmente de 50 €. Calculer la nouvelle estimation, en euros.', 1770, '1 720 + 50 = 1 770'),
    C('Pourquoi les barres d’un histogramme sont-elles collées ?', 'Les classes se suivent sans interruption', ['Pour gagner de la place', 'Les effectifs sont proches', 'Les valeurs sont des mots'], 'La borne supérieure d’une classe est la borne inférieure de la suivante.')
  ];
});
PLUS('l_classes', 3, () => {
  const a = R(5, 8), b = R(10, 14);
  const x = 40 - a - b;
  return [
    br('Un relevé porte sur 40 trajets, en kilomètres :', `• [0 ; 5[ : ${a}`, `• [5 ; 10[ : ${b}`, '• [10 ; 20[ : le reste'),
    N('Calculer l’effectif de la dernière classe.', x, `40 − ${a} − ${b} = ${x}`),
    X('Calculer les effectifs cumulés croissants.', (f) => [`Moins de 5 km : ${f(a)}`, `Moins de 10 km : ${f(a + b)}`, `Moins de 20 km : ${f(40)}`], 'On ajoute les effectifs des classes précédentes.'),
    C('Dans quelle classe se trouve la médiane ?', a + b >= 21 ? '[5 ; 10[' : '[10 ; 20[', [a + b >= 21 ? '[10 ; 20[' : '[5 ; 10[', '[0 ; 5['], `Les valeurs de rangs 20 et 21 sont au milieu. Il y a ${a + b} trajets de moins de 10 km.`),
    C('La dernière classe est deux fois plus large. Que faut-il adapter sur l’histogramme ?', 'La hauteur de sa barre', ['La couleur de sa barre', 'Son effectif', 'Rien'], 'C’est l’aire de la barre qui est proportionnelle à l’effectif.')
  ];
});
PLUS('l_fluct', 2, () => {
  const k = R(44, 58), m = R(480, 515);
  return [
    br('On lance une pièce équilibrée.', `• 100 lancers : ${k} fois pile`, `• 1 000 lancers : ${m} fois pile`),
    X('Calculer les fréquences de « pile ».', (f) => [`100 lancers : ${f(k / 100)}`, `1 000 lancers : ${f(m / 1000)}`], `{${k}|100} = ${nf(k / 100)} et {${m}|1 000} = ${nf(m / 1000)}`),
    X('Calculer l’écart avec la probabilité 0,5.', (f) => [`100 lancers : ${f(rnd(Math.abs(k / 100 - 0.5), 3))}`, `1 000 lancers : ${f(rnd(Math.abs(m / 1000 - 0.5), 3))}`], 'On soustrait le plus petit nombre au plus grand.'),
    C('Que se passe-t-il en général quand on augmente le nombre de lancers ?', 'La fréquence se rapproche de la probabilité', ['La fréquence devient exactement égale à la probabilité', 'La fréquence augmente', 'La probabilité change'], 'On dit que les fréquences se stabilisent.')
  ];
});
PLUS('l_fluct', 2, () => {
  const p = pick([0.2, 0.3]), L = [rnd(p - 0.06, 2), rnd(p + 0.04, 2), rnd(p + 0.01, 2), rnd(p - 0.03, 2)];
  return [
    `Dans une population, ${p * 100} % des personnes portent des lunettes. On interroge quatre groupes de 50 personnes. Les fréquences obtenues sont ${L.map((z) => nf(z)).join(' ; ')}.`,
    N('Calculer le nombre de porteurs de lunettes attendu dans un groupe.', 50 * p, `50 × ${nf(p)} = ${nf(50 * p)}`),
    N('Calculer le nombre de porteurs de lunettes dans le premier groupe.', rnd(50 * L[0], 1), `50 × ${nf(L[0])} = ${nf(rnd(50 * L[0], 1))}`),
    N('Calculer la fréquence moyenne des quatre groupes.', rnd(L.reduce((a, b) => a + b, 0) / 4, 3), `{${L.map((z) => nf(z)).join(' + ')}|4} = ${nf(rnd(L.reduce((a, b) => a + b, 0) / 4, 3))}`),
    C('Comment appelle-t-on ces variations d’un groupe à l’autre ?', 'La fluctuation d’échantillonnage', ['La moyenne pondérée', 'La fréquence cumulée', 'L’erreur de calcul'], 'Elles sont dues au hasard du choix des personnes.')
  ];
});
PLUS('l_fluct', 3, () => {
  const n = pick([20, 50]), g = pick([0.5, 0.4]);
  return [
    br('Deux sacs contiennent des jetons gagnants et perdants. On tire un jeton, puis on le remet.', `• Sac A : ${n} tirages, ${n * 0.6} jetons gagnants`, `• Sac B : 2 000 tirages, ${nf(2000 * g)} jetons gagnants`),
    X('Calculer les fréquences de jetons gagnants.', (f) => [`Sac A : ${f(0.6)}`, `Sac B : ${f(g)}`], `{${n * 0.6}|${n}} = 0,6 et {${nf(2000 * g)}|2 000} = ${nf(g)}`),
    C('Pour quel sac la fréquence donne-t-elle la meilleure estimation de la probabilité ?', 'Le sac B', ['Le sac A', 'Les deux de la même façon', 'Aucun'], 'Le nombre de tirages est beaucoup plus grand.'),
    N('Le sac B contient 50 jetons. Estimer le nombre de jetons gagnants.', 50 * g, `50 × ${nf(g)} = ${nf(50 * g)}`)
  ];
});
PLUS('l_fluct', 3, () => {
  const f0 = pick([0.32, 0.36, 0.38]);
  return [
    `Un dé à six faces est lancé 500 fois. Le nombre 6 sort ${500 * f0} fois.`,
    N('Calculer la fréquence du 6.', f0, `{${500 * f0}|500} = ${nf(f0)}`),
    N('Calculer le nombre de 6 attendu pour un dé équilibré. Arrondir à l’unité.', 83, '{500|6} ≈ 83'),
    C('Que peut-on penser de ce dé ?', 'Il est probablement déséquilibré', ['Il est équilibré, car le hasard explique tout', 'Il est certainement équilibré', 'On aurait dû obtenir exactement 83 fois le 6'], 'L’écart est très grand pour un nombre élevé de lancers.'),
    C('Comment confirmer cette idée ?', 'Recommencer un grand nombre de lancers', ['Lancer le dé une seule fois', 'Changer la face observée', 'Calculer la moyenne des faces'], 'Une nouvelle série permet de voir si l’écart se répète.')
  ];
});
PLUS('n_deux', 2, () => {
  const a = R(2, 4), n = pick([4, 5]);
  return [
    br(`Une roue a ${n} secteurs égaux, dont ${a - 1} gagnant${a > 2 ? 's' : ''}.`, 'On la fait tourner deux fois de suite.'),
    N('Compter les issues possibles, en distinguant tous les secteurs.', n * n, `${n} × ${n} = ${n * n}`),
    X('Calculer des probabilités.', (f) => [`Gagner deux fois : {${f((a - 1) ** 2)}|${n * n}}`, `Ne jamais gagner : {${f((n - a + 1) ** 2)}|${n * n}}`], `${a - 1} × ${a - 1} = ${(a - 1) ** 2} et ${n - a + 1} × ${n - a + 1} = ${(n - a + 1) ** 2}`),
    X('En déduire la probabilité de gagner exactement une fois.', (f) => [`{${f(n * n - (a - 1) ** 2 - (n - a + 1) ** 2)}|${n * n}}`], 'Les trois événements couvrent toutes les issues : la somme de leurs probabilités est 1.')
  ];
});
PLUS('n_deux', 2, () => {
  const n = R(3, 5), m = R(2, 4);
  return [
    `Un code est formé d’une lettre choisie parmi ${n}, puis d’un chiffre de 1 à ${m}.`,
    N('Compter les codes possibles.', n * m, `${n} × ${m} = ${n * m}`),
    X('On choisit un code au hasard. Calculer la probabilité de trouver le bon.', (f) => [`{1|${f(n * m)}}`], 'Tous les codes ont la même probabilité.'),
    X('On connaît déjà la bonne lettre. Calculer la nouvelle probabilité.', (f) => [`{1|${f(m)}}`], `Il reste ${m} codes possibles.`),
    N('On ajoute un second chiffre de 1 à ' + m + '. Compter les nouveaux codes.', n * m * m, `${n * m} × ${m} = ${n * m * m}`)
  ];
});
PLUS('n_deux', 3, () => {
  const r = R(2, 3), b = R(2, 4), n = r + b;
  return [
    `Une boîte contient ${r} jetons rouges et ${b} jetons bleus. On tire un jeton, on ne le remet pas, puis on en tire un second.`,
    N('Compter les issues possibles.', n * (n - 1), `Il reste ${n - 1} jetons au second tirage : ${n} × ${n - 1} = ${n * (n - 1)}.`),
    X('Calculer la probabilité de tirer deux jetons rouges.', (f) => [`{${f(r * (r - 1))}|${f(n * (n - 1))}}`], `${r} × ${r - 1} = ${r * (r - 1)} issues favorables.`),
    X('Calculer la probabilité de tirer deux jetons de couleurs différentes.', (f) => [`{${f(2 * r * b)}|${n * (n - 1)}}`], `Rouge puis bleu : ${r} × ${b}. Bleu puis rouge : ${b} × ${r}. Le total est ${2 * r * b}.`),
    C('Pourquoi le résultat change-t-il si l’on remet le jeton ?', 'Le contenu de la boîte n’est plus le même au second tirage', ['Les couleurs changent', 'Le premier tirage devient impossible', 'Il y a toujours deux jetons de moins'], 'Avec remise, la boîte retrouve son contenu de départ.')
  ];
});
PLUS('n_deux', 3, () => {
  return [
    'On lance deux dés équilibrés à six faces. On calcule le produit des deux nombres.',
    N('Compter les issues possibles.', 36, '6 × 6 = 36'),
    X('Compter les issues favorables.', (f) => [`Produit égal à 12 : ${f(4)}`, `Produit impair : ${f(9)}`], '2 × 6, 3 × 4, 4 × 3 et 6 × 2 donnent 12. Un produit est impair si les deux nombres sont impairs : 3 × 3 = 9 issues.'),
    N('Calculer la probabilité d’obtenir un produit pair, en écriture décimale.', 0.75, '1 − {9|36} = 1 − 0,25 = 0,75'),
    C('Un jeu fait gagner si le produit est impair. Que peut-on en dire ?', 'Il est défavorable au joueur', ['Il est équitable', 'Il est favorable au joueur', 'On ne peut pas le savoir'], 'La probabilité de gagner est 0,25, donc plus petite que 0,5.')
  ];
});
PLUS('b_valeur', 2, () => {
  const a = R(2, 4), b = R(2, 6), x = R(2, 4);
  return [
    `On considère A = (${a}_x − ${b})^{2}.`,
    N(`Calculer A pour _x = ${x}.`, (a * x - b) ** 2, `${a} × ${x} − ${b} = ${nf(a * x - b)}, et son carré est ${(a * x - b) ** 2}.`),
    N(`Calculer A pour _x = −1.`, (a + b) ** 2, `−${a} − ${b} = −${a + b}, et (−${a + b})^{2} = ${(a + b) ** 2}`),
    C('Que peut-on dire de A pour toutes les valeurs de _x ?', 'A n’est jamais négatif', ['A est toujours positif et jamais nul', 'A a le même signe que _x', 'A est toujours pair'], 'Un carré est positif ou nul.')
  ];
});
PLUS('b_valeur', 2, () => {
  const t = R(2, 5);
  return [
    `La hauteur de chute d’un objet, en mètres, est donnée par _h = 5_t^{2}, où _t est la durée en secondes.`,
    X('Calculer des hauteurs.', (f) => [`_t = ${t} : ${f(5 * t * t)} m`, `_t = 0,5 : ${f(1.25)} m`], `5 × ${t * t} = ${5 * t * t} et 5 × 0,25 = 1,25`),
    N('Un objet tombe de 80 m. Calculer la durée de la chute, en secondes.', 4, '_t^{2} = {80|5} = 16, donc _t = 4.'),
    N(`La vitesse à l’arrivée est _v = 10_t, en mètres par seconde. La calculer pour cette chute de 80 m.`, 40, '10 × 4 = 40')
  ];
});
PLUS('b_valeur', 3, () => {
  const a = R(2, 5), b = R(1, 4);
  return [
    `On considère A = (_x + ${a})(_x − ${b}) et B = _x^{2} + ${a - b}_x − ${a * b}.`.replace(/\+ 0_x /, '').replace(/\+ -(\d+)_x/, '− $1_x'),
    X('Calculer A et B pour _x = 2.', (f) => [`A = ${f((2 + a) * (2 - b))}`, `B = ${f(4 + 2 * (a - b) - a * b)}`], `${2 + a} × ${2 - b < 0 ? `(${nf(2 - b)})` : 2 - b} = ${nf((2 + a) * (2 - b))}`),
    C('Ce calcul prouve-t-il que A et B sont toujours égales ?', 'Non, il faut développer A', ['Oui, car les deux résultats sont égaux', 'Oui, car 2 est un nombre pair', 'Non, car A et B sont toujours différentes'], 'Un seul exemple ne suffit pas à prouver une égalité.'),
    X('Trouver les valeurs de _x qui annulent A, de la plus petite à la plus grande.', (f) => [f(-a), f(b)], `_x + ${a} = 0 ou _x − ${b} = 0`)
  ];
});
PLUS('b_valeur', 3, () => {
  const x = pick([2, 4, 5]), y = R(2, 4);
  return [
    `On donne _x = ${x} et _y = −${y}.`,
    X('Calculer.', (f) => [`_x − _y = ${f(x + y)}`, `_x_y = ${f(-x * y)}`, `_x^{2} + _y^{2} = ${f(x * x + y * y)}`], `${x} − (−${y}) = ${x + y} ; ${x} × (−${y}) = −${x * y} ; ${x * x} + ${y * y} = ${x * x + y * y}`),
    N('Calculer (_x + _y)^{2}.', (x - y) ** 2, `(${x} − ${y})^{2} = ${nf(x - y)} × ${x - y < 0 ? `(${nf(x - y)})` : x - y} = ${(x - y) ** 2}`),
    C('Que montrent les deux derniers résultats ?', '(_x + _y)^{2} n’est pas égal à _x^{2} + _y^{2}', ['(_x + _y)^{2} est égal à _x^{2} + _y^{2}', '_x + _y est toujours positif', '_x_y est toujours positif'], 'Il manque le double produit 2_x_y.')
  ];
});
