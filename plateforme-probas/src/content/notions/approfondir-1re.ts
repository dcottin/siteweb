/** Niveaux 2 et 3 : notions de première bac pro (certaines sont reprises en terminale). */
import { N, X, br } from '../runtime';
import { C } from './petits';
import { PLUS, PY } from './approfondir';
import { R, pick, shuffle } from '../../engine/random';
import { nf, rnd } from '../../engine/format';

const ap = (exact: number, arr: number): string => (Math.abs(exact - arr) < 1e-9 ? '=' : '≈');
/** « + 5 » ou « − 5 » */
const sg = (v: number): string => `${v < 0 ? '−' : '+'} ${nf(Math.abs(v))}`;

PLUS('poly_image', 2, () => {
  const a = pick([-2, -3, 2, 3]), b = R(2, 6), c = R(1, 9), x = -R(2, 4), y = a * x * x + b * x + c;
  return [
    `On donne le polynôme _f(_x) = ${nf(a)}_x^{2} + ${b}_x + ${c}. On veut calculer _f(${nf(x)}).`,
    X('Calculer chaque terme.', (f) => [`${nf(a)} × (${nf(x)})^{2} = ${f(a * x * x)}`, `${b} × (${nf(x)}) = ${f(b * x)}`], `(${nf(x)})^{2} = ${x * x}`),
    N(`En déduire _f(${nf(x)}).`, y, `${nf(a * x * x)} + (${nf(b * x)}) + ${c} = ${nf(y)}`),
    C('Une personne calcule d’abord le produit, puis le carré. Quelle est son erreur ?', 'Le carré porte seulement sur _x', ['Il faut additionner avant', 'Le carré d’un nombre négatif est négatif', 'Le terme constant est oublié'], 'Une puissance est prioritaire sur une multiplication.')
  ];
});
PLUS('poly_image', 2, () => {
  const s = R(2, 5), t = s + R(2, 4), b = -(s + t), c = s * t;
  return [
    `On donne le polynôme _f(_x) = _x^{2} ${sg(b)}_x ${sg(c)}.`,
    X('Calculer des images.', (f) => [`_f(0) = ${f(c)}`, `_f(${s}) = ${f(0)}`, `_f(${t}) = ${f(0)}`], `${s}^{2} ${sg(b)} × ${s} ${sg(c)} = 0`),
    C('Que représentent les points de la courbe d’abscisses ' + s + ' et ' + t + ' ?', 'Les points d’intersection avec l’axe des abscisses', ['Le sommet de la parabole', 'Les points d’intersection avec l’axe des ordonnées', 'Deux points de même abscisse'], 'Leur ordonnée est égale à 0.'),
    N('Trouver un autre nombre qui a la même image que 0.', s + t, `_f(${s + t}) = ${(s + t) ** 2} ${sg(b * (s + t))} ${sg(c)} = ${c}`)
  ];
});
PLUS('poly_image', 3, () => {
  const v = pick([10, 12, 14]), h = pick([1, 2]), t = R(1, 2), y = (q: number) => -5 * q * q + v * q + h;
  return [
    `Une balle est lancée vers le haut. Sa hauteur, en mètres, est _h(_t) = −5_t^{2} + ${v}_t + ${h}, où _t est le temps en secondes.`,
    N('Donner la hauteur de la balle au moment du lancer, en mètres.', h, `_h(0) = ${h}`),
    X('Calculer deux hauteurs.', (f) => [`_h(${t}) = ${f(y(t))}`, `_h(0,5) = ${f(y(0.5))}`], `−5 × ${t * t} + ${v} × ${t} + ${h} = ${nf(y(t))} et −5 × 0,25 + ${v} × 0,5 + ${h} = ${nf(y(0.5))}`),
    C('On trouve _h(3) ' + (y(3) < 0 ? '< 0' : '> 0') + '. Que peut-on en conclure ?', 'La balle a déjà touché le sol', ['La balle est au plus haut', 'La balle remonte', 'La balle est encore en l’air'], `_h(3) = ${nf(y(3))} : une hauteur négative n’a pas de sens ici.`)
  ];
});
PLUS('poly_image', 3, () => {
  const a = R(2, 4), x = R(2, 5), c = R(3, 9), y = a * x * x + c;
  return [
    `La courbe d’une fonction _f(_x) = _a_x^{2} + ${c} passe par le point (${x} ; ${y}). On cherche le nombre _a.`,
    X('Traduire l’information.', (f) => [`_a × ${f(x * x)} + ${c} = ${f(y)}`], `L’image de ${x} est ${y}.`),
    N('Calculer _a.', a, `{${y} − ${c}|${x * x}} = {${y - c}|${x * x}} = ${a}`),
    N(`Calculer _f(−${x + 1}).`, a * (x + 1) ** 2 + c, `${a} × ${(x + 1) ** 2} + ${c} = ${a * (x + 1) ** 2 + c}`),
    C('Quel est l’extremum de cette fonction ?', `Un minimum égal à ${c}`, [`Un maximum égal à ${c}`, 'Un minimum égal à 0', `Un minimum égal à ${a}`], `_a est positif et _x^{2} est toujours supérieur ou égal à 0.`)
  ];
});
PLUS('l_racines', 2, () => {
  const a = pick([2, 3, -2]), p = -R(1, 4), q = R(2, 6);
  return [
    `On donne _f(_x) = ${nf(a)}(_x + ${-p})(_x − ${q}).`,
    X('Donner les racines, de la plus petite à la plus grande.', (f) => [f(p), f(q)], `Un produit est nul quand un facteur est nul : _x + ${-p} = 0 ou _x − ${q} = 0.`),
    X('Étudier le signe de chaque partie pour _x = 0.', (f) => [`_f(0) = ${f(a * -p * -q)}`], `${nf(a)} × ${-p} × (−${q}) = ${nf(a * p * q)}`),
    C('Quel est le signe de _f(_x) entre les racines ?', a > 0 ? 'Négatif' : 'Positif', [a > 0 ? 'Positif' : 'Négatif', 'Nul', 'Il change au milieu'], '0 est entre les deux racines, et le signe ne change pas entre elles.')
  ];
});
PLUS('l_racines', 2, () => {
  const s = R(2, 5), p = R(1, 4), a = pick([1, 2]), c1 = a === 1 ? '' : a;
  return [
    `Une parabole coupe l’axe des abscisses pour _x = ${s} et _x = ${s + 2 * p}.`,
    N('Calculer l’abscisse du sommet.', s + p, `{${s} + ${s + 2 * p}|2} = ${s + p}`),
    C('Quelle fonction peut avoir cette courbe ?', `_f(_x) = ${c1}(_x − ${s})(_x − ${s + 2 * p})`, [`_f(_x) = ${c1}(_x + ${s})(_x + ${s + 2 * p})`, `_f(_x) = ${c1}(_x − ${s})(_x + ${s + 2 * p})`, `_f(_x) = ${c1}_x^{2} − ${s + 2 * p}`], `Ce produit est nul pour _x = ${s} et _x = ${s + 2 * p}.`),
    N('Calculer la valeur de cette fonction au sommet.', -a * p * p, `${a === 1 ? '' : a + ' × '}(${s + p} − ${s}) × (${s + p} − ${s + 2 * p}) = ${a === 1 ? '' : a + ' × '}${p} × (−${p}) = ${nf(-a * p * p)}`)
  ];
});
PLUS('l_racines', 3, () => {
  const p = R(2, 4), q = p + R(4, 7), m = (p + q) / 2;
  return [
    `Le bénéfice d’un atelier, en centaines d’euros, est _B(_x) = −_x^{2} + ${p + q}_x − ${p * q}, où _x est le nombre de tables fabriquées par semaine.`,
    X(`Contrôler que ${p} et ${q} sont des racines.`, (f) => [`−${p * p} + ${f((p + q) * p)} − ${p * q} = 0`, `−${q * q} + ${f((p + q) * q)} − ${p * q} = 0`], `${p + q} × ${p} = ${(p + q) * p} et ${p + q} × ${q} = ${(p + q) * q}`),
    C('Pour quelles quantités l’atelier fait-il un bénéfice positif ?', `Entre ${p} et ${q} tables`, [`Moins de ${p} tables`, `Plus de ${q} tables`, 'Pour toutes les quantités'], 'Le coefficient de _x^{2} est négatif : le polynôme est positif entre ses racines.'),
    N('Trouver la valeur de _x au sommet de la parabole.', m, `{${p} + ${q}|2} = ${nf(m)}`),
    N(`Calculer _B(${p + 1}), en centaines d’euros.`, q - p - 1, `−${(p + 1) ** 2} + ${(p + q) * (p + 1)} − ${p * q} = ${q - p - 1}`)
  ];
});
PLUS('l_racines', 3, () => {
  const p = R(1, 3), s = R(5, 8), q = s - p, a = 2;
  return [
    `On sait que ${p} est une racine de _f(_x) = ${a}_x^{2} − ${a * s}_x + ${a * p * q}. On cherche l’autre racine.`,
    X('Compléter la forme factorisée.', (f) => [`_f(_x) = ${f(a)}(_x − ${p})(_x − ${f(q)})`], `Le terme constant donne ${a} × ${p} × ${q} = ${a * p * q}.`),
    X(`Contrôler avec _x = ${q}.`, (f) => [`${a} × ${q * q} = ${f(a * q * q)}`, `${a * s} × ${q} = ${f(a * s * q)}`], `${a * q * q} − ${a * s * q} + ${a * p * q} = 0`),
    C('Quelles sont les solutions de _f(_x) > 0 ?', `Les nombres inférieurs à ${p} ou supérieurs à ${q}`, [`Les nombres compris entre ${p} et ${q}`, `Les nombres supérieurs à ${q} seulement`, `Les nombres inférieurs à ${p} seulement`], 'Le coefficient de _x^{2} est positif : le polynôme est positif à l’extérieur des racines.')
  ];
});
PLUS('l_fg', 2, () => {
  const a = R(1, 3), b = a + R(3, 5);
  return [
    br('Deux drones volent pendant 10 secondes. Leurs altitudes sont représentées par deux courbes, _f et _g.', `• Les courbes se coupent pour _t = ${a} et _t = ${b}.`, `• Pour _t = 0, _f(0) = 12 et _g(0) = 4.`),
    C('Quel drone est le plus haut au départ ?', 'Le drone _f', ['Le drone _g', 'Les deux sont à la même hauteur', 'On ne peut pas le savoir'], '12 est plus grand que 4.'),
    X('Donner les instants où les drones sont à la même altitude.', (f) => [f(a), f(b)], 'Ce sont les abscisses des points d’intersection. Écrire le plus petit en premier.'),
    N('Les courbes se traversent à chaque intersection. Calculer la durée pendant laquelle _g est plus haut que _f, en secondes.', b - a, `_g passe au-dessus de ${a} à ${b} : ${b} − ${a} = ${b - a}.`)
  ];
});
PLUS('l_fg', 2, () => {
  const k = R(2, 5);
  return [
    `On veut résoudre _x^{2} − ${k}_x = ${k} en traçant des courbes déjà connues.`,
    C('Quelle équation équivalente utilise la fonction carré ?', `_x^{2} = ${k}_x + ${k}`, [`_x^{2} = ${k}_x − ${k}`, `_x^{2} = −${k}_x + ${k}`, `_x^{2} = ${2 * k}_x`], `On ajoute ${k}_x aux deux membres.`),
    X('Calculer deux points de la droite à tracer.', (f) => [`Pour _x = 0 : ${f(k)}`, `Pour _x = 2 : ${f(3 * k)}`], `${k} × 2 + ${k} = ${3 * k}`),
    C('Combien de solutions voit-on sur le graphique ?', '2', ['0', '1', '3'], 'La droite coupe la parabole en deux points : pour _x = 0, elle est au-dessus de la courbe.')
  ];
});
PLUS('l_fg', 3, () => {
  const p = R(1, 3), q = p + R(2, 4);
  return [
    `On compare _f(_x) = _x^{2} + ${p * q} et _g(_x) = ${p + q}_x.`,
    X('Calculer l’écart _f(_x) − _g(_x) pour deux valeurs.', (f) => [`Pour _x = 0 : ${f(p * q)}`, `Pour _x = ${q} : ${f(0)}`], `${q * q} + ${p * q} − ${(p + q) * q} = 0`),
    X('Donner les solutions de _f(_x) = _g(_x), de la plus petite à la plus grande.', (f) => [f(p), f(q)], `Pour _x = ${p} : ${p * p} + ${p * q} = ${(p + q) * p}.`),
    C('Quelle est la position des courbes entre ces deux solutions ?', 'La courbe de _f est sous celle de _g', ['La courbe de _f est au-dessus de celle de _g', 'Les courbes sont confondues', 'Les courbes se croisent encore'], `L’écart est égal à (_x − ${p})(_x − ${q}), qui est négatif entre ${p} et ${q}.`)
  ];
});
PLUS('l_fg', 3, () => {
  const a = pick([20, 30]), b = pick([4, 5]), x = 10;
  const k = (a + b * x) / (x * x);
  return [
    `Le coût de fabrication de _x pièces est _C(_x) = ${a} + ${b}_x. Une autre méthode coûte _D(_x) = ${nf(k)}_x^{2}. Les coûts sont en euros.`,
    X('Calculer les coûts pour 10 pièces.', (f) => [`_C(10) = ${f(a + b * x)} €`, `_D(10) = ${f(a + b * x)} €`], `${a} + ${b} × 10 = ${a + 10 * b} et ${nf(k)} × 100 = ${nf(k * 100)}`),
    C('Quelle méthode choisir pour 6 pièces ?', 'La seconde', ['La première', 'Les deux coûtent le même prix', 'Aucune ne convient'], `_C(6) = ${a + 6 * b} et _D(6) = ${nf(rnd(k * 36, 2))}`),
    N('Calculer l’économie faite avec la première méthode pour 20 pièces, en euros.', rnd(k * 400 - a - 20 * b, 2), `${nf(k)} × 400 − (${a} + ${b} × 20) = ${nf(rnd(k * 400, 2))} − ${a + 20 * b} = ${nf(rnd(k * 400 - a - 20 * b, 2))}`)
  ];
});
PLUS('n_tangente', 2, () => {
  const a = R(1, 3), m = pick([-3, -2, 2, 3]), y = R(1, 6);
  return [
    `La tangente à une courbe au point d’abscisse ${a} passe par les points (${a} ; ${y}) et (${a + 2} ; ${y + 2 * m}).`,
    X('Calculer le coefficient directeur de la tangente.', (f) => [`{${f(y + 2 * m)} − ${y}|${a + 2} − ${a}} = ${f(m)}`], `Le numérateur vaut ${nf(2 * m)} et le dénominateur vaut 2.`),
    X('Donner deux informations sur la fonction.', (f) => [`_f(${a}) = ${f(y)}`, `_f′(${a}) = ${f(m)}`], 'Le nombre dérivé est le coefficient directeur de la tangente.'),
    C(`Que fait la fonction près du point d’abscisse ${a} ?`, m > 0 ? 'Elle augmente' : 'Elle diminue', [m > 0 ? 'Elle diminue' : 'Elle augmente', 'Elle est constante', 'Elle atteint un maximum'], `Le nombre dérivé ${nf(m)} est ${m > 0 ? 'positif' : 'négatif'}.`)
  ];
});
PLUS('n_tangente', 3, () => {
  const k = R(2, 4), d = k * 4;
  return [
    `Un scooter a parcouru _d(_t) = ${k}_t^{2} mètres, _t secondes après son départ. On veut connaître sa vitesse à l’instant _t = 2.`,
    N('Calculer la distance parcourue après 2 s, en mètres.', d, `${k} × 2^{2} = ${d}`),
    X('Calculer deux vitesses moyennes, en mètres par seconde.', (f) => [`Entre 2 s et 3 s : ${f(k * 9 - d)}`, `Entre 2 s et 2,1 s : ${f(rnd((k * 4.41 - d) / 0.1, 2))}`], `${9 * k} − ${d} = ${5 * k}, puis {${nf(rnd(k * 4.41, 2))} − ${d}|0,1} = ${nf(rnd(4.1 * k, 2))}`),
    C('De quel nombre ces vitesses se rapprochent-elles quand la durée diminue ?', `${4 * k}`, [`${5 * k}`, `${2 * k}`, '0'], `C’est le nombre dérivé _d′(2) = ${2 * k} × 2 = ${4 * k}.`)
  ];
});
PLUS('l_eqtan', 2, () => {
  const a = R(1, 4), m = pick([-3, -2, 2, 4]), y = R(2, 8), p = y - m * a;
  return [
    `Au point d’abscisse ${a}, une fonction vérifie _f(${a}) = ${y} et _f′(${a}) = ${nf(m)}.`,
    X('Remplacer dans la formule de la tangente.', (f) => [`_y = ${f(m)}(_x − ${f(a)}) + ${f(y)}`], '_y = _f′(_a)(_x − _a) + _f(_a)'),
    N('Calculer l’ordonnée à l’origine de la tangente.', p, `${nf(m)} × (−${a}) + ${y} = ${nf(p)}`),
    N(`Calculer l’ordonnée du point de la tangente d’abscisse ${a + 1}.`, y + m, `Quand _x augmente de 1, _y varie de ${nf(m)} : ${y} ${sg(m)} = ${nf(y + m)}.`)
  ];
});
PLUS('l_eqtan', 3, () => {
  const a = R(2, 4), b = R(1, 5), y = a * a + b * a, m = 2 * a + b;
  return [
    `On donne _f(_x) = _x^{2} + ${b}_x. On approche la courbe par sa tangente au point d’abscisse ${a}.`,
    X('Calculer les deux nombres utiles.', (f) => [`_f(${a}) = ${f(y)}`, `_f′(${a}) = ${f(m)}`], `_f′(_x) = 2_x + ${b}`),
    N('Calculer l’ordonnée à l’origine de la tangente.', -a * a, `${y} − ${m} × ${a} = ${nf(y - m * a)}`),
    X(`Comparer les valeurs pour _x = ${nf(a + 0.1)}.`, (f) => [`Tangente : ${f(rnd(y + 0.1 * m, 2))}`, `Fonction : ${f(rnd((a + 0.1) ** 2 + b * (a + 0.1), 2))}`], `${m} × ${nf(a + 0.1)} − ${a * a} = ${nf(rnd(y + 0.1 * m, 2))}`),
    C('Que montre cette comparaison ?', 'Près du point, la tangente donne une bonne valeur approchée', ['La tangente et la courbe sont confondues', 'La tangente est au-dessus de la courbe', 'Le calcul de la dérivée est faux'], 'L’écart est de 0,01.')
  ];
});
PLUS('derivee2', 2, () => {
  const a = R(2, 5), b = R(3, 9), c = R(1, 9);
  return [
    `Une personne dérive _f(_x) = ${a}_x^{2} − ${b}_x + ${c} et écrit _f′(_x) = ${2 * a}_x − ${b} + ${c}.`,
    C('Quelle est son erreur ?', `Elle a gardé le nombre ${c}`, ['Elle a oublié le carré', `Elle a mal dérivé ${a}_x^{2}`, 'Elle a changé un signe'], 'La dérivée d’un nombre constant est 0.'),
    X('Écrire la bonne dérivée.', (f) => [`_f′(_x) = ${f(2 * a)}_x + ${f(-b)}`], `La dérivée de ${a}_x^{2} est ${2 * a}_x et celle de −${b}_x est −${b}.`),
    N(`Calculer _f′(${b}).`, 2 * a * b - b, `${2 * a} × ${b} − ${b} = ${2 * a * b - b}`)
  ];
});
PLUS('derivee2', 3, () => {
  const a = R(2, 4), s = R(2, 5), c = R(1, 9);
  return [
    `On cherche une fonction _f(_x) = _a_x^{2} + _b_x + ${c} dont la dérivée est _f′(_x) = ${2 * a}_x − ${2 * a * s}.`,
    X('Trouver les coefficients.', (f) => [`_a = ${f(a)}`, `_b = ${f(-2 * a * s)}`], `2_a = ${2 * a} et _b = −${2 * a * s}`),
    N('Trouver l’abscisse du point où la tangente est horizontale.', s, `${2 * a}_x = ${2 * a * s}, donc _x = ${s}.`),
    N(`Calculer _f(${s}).`, c - a * s * s, `${a} × ${s * s} − ${2 * a * s} × ${s} + ${c} = ${nf(c - a * s * s)}`),
    N(`Trouver la valeur de _x pour laquelle le coefficient directeur de la tangente est ${2 * a}.`, s + 1, `${2 * a}_x − ${2 * a * s} = ${2 * a}, donc _x = ${s + 1}.`)
  ];
});
PLUS('l_signe', 2, () => {
  const a = pick([-3, -2, 2, 3]), s = R(1, 5);
  return [
    `La dérivée d’une fonction _f est _f′(_x) = ${nf(2 * a)}_x ${sg(-2 * a * s)}.`,
    N('Trouver la valeur de _x qui annule la dérivée.', s, `${nf(2 * a)} × ${s} ${sg(-2 * a * s)} = 0`),
    X('Calculer la dérivée de chaque côté.', (f) => [`_f′(0) = ${f(-2 * a * s)}`, `_f′(${s + 1}) = ${f(2 * a)}`], 'Le signe ne change qu’à la valeur qui annule la dérivée.'),
    C('Quel est le sens de variation de _f ?', a > 0 ? 'Décroissante, puis croissante' : 'Croissante, puis décroissante', [a > 0 ? 'Croissante, puis décroissante' : 'Décroissante, puis croissante', 'Toujours croissante', 'Toujours décroissante'], 'Une dérivée positive correspond à une fonction croissante.')
  ];
});
PLUS('l_signe', 3, () => {
  const s = R(3, 6), m = pick([20, 30]);
  return [
    `La fréquentation d’une piscine, en dizaines de personnes, est _f(_t) = −_t^{2} + ${2 * s}_t + ${m} pour _t entre 0 et 10. Le temps _t est en heures depuis l’ouverture.`,
    X('Calculer la dérivée.', (f) => [`_f′(_t) = ${f(-2)}_t + ${f(2 * s)}`], `La dérivée de −_t^{2} est −2_t et celle de ${2 * s}_t est ${2 * s}.`),
    C('Sur quel intervalle la fréquentation augmente-t-elle ?', `[0 ; ${s}]`, [`[${s} ; 10]`, '[0 ; 10]', `[0 ; ${2 * s}]`], `La dérivée est positive avant ${s}.`),
    N('Calculer le nombre de personnes au moment de la plus forte fréquentation.', 10 * (s * s + m), `_f(${s}) = −${s * s} + ${2 * s * s} + ${m} = ${s * s + m}, en dizaines.`),
    C('Que vaut la dérivée à cet instant ?', '0', ['Un nombre positif', 'Un nombre négatif', `${s}`], 'La tangente au sommet est horizontale.')
  ];
});
PLUS('l_inverse', 2, () => {
  const a = R(2, 5);
  return [
    br('On étudie la fonction inverse, _f(_x) = {1|_x}.'),
    X('Calculer des images.', (f) => [`_f(${a * 2}) = {${f(1)}|${f(a * 2)}}`, '_f(0,5) = ' + f(2), '_f(−4) = ' + f(-0.25)], '{1|0,5} = 2 et {1|−4} = −0,25'),
    X('Comparer deux inverses.', (f) => [`{1|${a}} ${f.s('>', ['<', '>'])} {1|${a + 1}}`, `{1|−${a}} ${f.s('<', ['<', '>'])} {1|−${a + 1}}`], 'La fonction inverse est décroissante sur chaque intervalle où elle est définie.'),
    C('Pour quel nombre cette fonction n’est-elle pas définie ?', '0', ['1', '−1', 'Elle est définie partout'], 'On ne peut pas diviser par 0.')
  ];
});
PLUS('l_inverse', 3, () => {
  const k = pick([120, 240, 360]), a = pick([2, 4]), b = a * 3;
  return [
    `Un car loué ${k} € est partagé entre _x voyageurs. Chacun paie _p(_x) = {${k}|_x} euros.`,
    X('Calculer le prix par personne.', (f) => [`Pour ${a * 5} voyageurs : ${f(k / (a * 5))} €`, `Pour ${b * 5} voyageurs : ${f(k / (b * 5))} €`], `{${k}|${a * 5}} = ${nf(k / (a * 5))} et {${k}|${b * 5}} = ${nf(k / (b * 5))}`),
    N('Trouver le nombre de voyageurs pour lequel chacun paie 8 €.', k / 8, `{${k}|8} = ${k / 8}`),
    C('On double le nombre de voyageurs. Que devient le prix par personne ?', 'Il est divisé par 2', ['Il double', 'Il baisse de 2 €', 'Il ne change pas'], `{${k}|2_x} est la moitié de {${k}|_x}.`),
    C('La dérivée de _p est-elle positive ou négative ?', 'Négative', ['Positive', 'Nulle', 'Cela dépend du nombre de voyageurs'], 'Le prix diminue quand le nombre de voyageurs augmente.')
  ];
});
PLUS('evol_succ', 2, () => {
  const a = pick([10, 20]), b = pick([20, 30]), g = rnd((1 - a / 100) * (1 - b / 100), 4);
  return [
    `En soldes, un prix baisse de ${a} %, puis encore de ${b} %. Une affiche annonce « −${a + b} % au total ».`,
    N('Calculer le coefficient multiplicateur global.', g, `${nf(1 - a / 100)} × ${nf(1 - b / 100)} = ${nf(g)}`),
    N('Calculer le vrai pourcentage de baisse.', rnd((1 - g) * 100, 2), `1 − ${nf(g)} = ${nf(rnd(1 - g, 4))}`),
    N('Calculer l’erreur de l’affiche pour un article à 200 €, en euros.', rnd(200 * (g - 1 + (a + b) / 100), 2), `200 × ${nf(g)} − 200 × ${nf(1 - (a + b) / 100)} = ${nf(rnd(200 * g, 2))} − ${nf(200 - 2 * (a + b))} = ${nf(rnd(200 * (g - 1 + (a + b) / 100), 2))}`)
  ];
});
PLUS('evol_succ', 3, () => {
  const a = pick([20, 25]), c = 1 + a / 100, b = pick([0.9, 1.1]), g = rnd(c * b, 4);
  return [
    `En deux ans, le chiffre d’affaires d’un garage est multiplié par ${nf(g)}. La première année, il a augmenté de ${a} %.`,
    N('Trouver le coefficient multiplicateur de la seconde année.', b, `{${nf(g)}|${nf(c)}} = ${nf(b)}`),
    N('En déduire l’évolution de la seconde année, en pourcentage.', rnd((b - 1) * 100, 0), `${nf(b)} − 1 = ${nf(rnd(b - 1, 2))}`),
    N('Le chiffre d’affaires final est de ' + nf(rnd(100000 * g, 0)) + ' €. Retrouver celui du départ, en euros.', 100000, `{${nf(rnd(100000 * g, 0))}|${nf(g)}} = 100 000`),
    N(`Calculer le coefficient qui ramènerait le chiffre d’affaires à sa valeur de départ. Arrondir au centième.`, rnd(1 / g, 2), `{1|${nf(g)}} ≈ ${nf(rnd(1 / g, 2))}`)
  ];
});
PLUS('l_couts', 2, () => {
  const f0 = pick([300, 600]), v = R(3, 6), p = v + pick([5, 6]), n = pick([100, 150, 200]);
  return [
    br('Un traiteur vend des plateaux.', `• Coûts fixes : ${f0} € par jour`, `• Coût variable : ${v} € par plateau`, `• Prix de vente : ${p} € par plateau`),
    X(`Calculer pour ${n} plateaux.`, (f) => [`Coût total : ${f(f0 + v * n)} €`, `Recette : ${f(p * n)} €`], `${f0} + ${v} × ${n} = ${nf(f0 + v * n)} et ${p} × ${n} = ${nf(p * n)}`),
    N('Calculer le résultat, en euros.', (p - v) * n - f0, `${nf(p * n)} − ${nf(f0 + v * n)} = ${nf((p - v) * n - f0)}`),
    N('Calculer le coût moyen d’un plateau, en euros. Arrondir au centime si besoin.', rnd(v + f0 / n, 2), `{${nf(f0 + v * n)}|${n}} = ${nf(rnd(v + f0 / n, 2))}`)
  ];
});
PLUS('l_couts', 3, () => {
  const p = pick([20, 30]), d = pick([2, 4]), F0 = pick([10, 20]), m = (p - d) / 2;
  return [
    `Pour _x centaines d’objets, le coût total est _C(_x) = _x^{2} + ${d}_x + ${F0} et la recette est _R(_x) = ${p}_x, en centaines d’euros.`,
    X('Écrire le résultat _B(_x) = _R(_x) − _C(_x).', (f) => [`_B(_x) = −_x^{2} + ${f(p - d)}_x + ${f(-F0)}`], `${p}_x − ${d}_x = ${p - d}_x`),
    N('Trouver la quantité _x qui annule la dérivée de _B.', m, `_B′(_x) = −2_x + ${p - d}, donc _x = {${p - d}|2} = ${m}.`),
    N('Calculer le résultat maximal, en euros.', 100 * (m * m - F0), `_B(${m}) = −${m * m} + ${(p - d) * m} − ${F0} = ${m * m - F0}, en centaines d’euros.`),
    C('Pourquoi ne faut-il pas produire le plus possible ?', 'Le coût finit par augmenter plus vite que la recette', ['La recette finit par diminuer', 'Le prix de vente change', 'Les coûts fixes augmentent'], 'Le coût contient un terme en _x^{2}.')
  ];
});
PLUS('point_moyen', 2, () => {
  const x = [1, 3, 5, 7], m = R(20, 30), y = [m - 6, m - 1, m + 2, m + 5];
  return [
    `Un nuage contient quatre points : (1 ; ${y[0]}), (3 ; ${y[1]}), (5 ; ${y[2]}) et (7 ; ${y[3]}).`,
    X('Calculer les coordonnées du point moyen G.', (f) => [`x̄ = ${f(4)}`, `ȳ = ${f(m)}`], `{1 + 3 + 5 + 7|4} = 4 et {${y.join(' + ')}|4} = ${m}`),
    N(`On ajoute le point (4 ; ${m}). Donner la nouvelle ordonnée du point moyen.`, m, 'Le point ajouté est le point moyen lui-même : la moyenne ne change pas.'),
    C('Le point moyen est-il toujours un point du nuage ?', 'Non, ses coordonnées sont des moyennes', ['Oui, c’est le point central du nuage', 'Oui, c’est le point le plus haut', 'Non, il est toujours sur un axe'], 'Ici, aucun des quatre points de départ n’a pour abscisse 4.')
  ];
});
PLUS('point_moyen', 3, () => {
  const a = R(2, 5), g = R(30, 40), y4 = R(38, 46), s = 4 * g - y4 - 2 * (g - 4);
  return [
    `Le point moyen de quatre points a pour coordonnées G(5 ; ${g}). Trois points sont connus : (2 ; ${g - 4}), (4 ; ${g - 4}) et (6 ; ${y4}).`,
    X('Calculer les sommes des coordonnées des quatre points.', (f) => [`Abscisses : ${f(20)}`, `Ordonnées : ${f(4 * g)}`], `4 × 5 = 20 et 4 × ${g} = ${4 * g}`),
    X('En déduire le quatrième point.', (f) => [`(${f(8)} ; ${f(s)})`], `20 − 2 − 4 − 6 = 8 et ${4 * g} − ${g - 4} − ${g - 4} − ${y4} = ${s}`),
    N(`Une droite d’ajustement passe par G et a pour pente ${a}. Calculer son ordonnée à l’origine.`, g - 5 * a, `${g} − ${a} × 5 = ${g - 5 * a}`)
  ];
});
PLUS('ajustement', 2, () => {
  const a = pick([1.5, 2.5, 4]), b = R(10, 30), x = pick([6, 8]), ob = a * x + b + pick([-2, 3]);
  return [
    `La droite d’ajustement d’un nuage a pour équation _y = ${nf(a)}_x + ${b}. Une mesure donne le point (${x} ; ${nf(ob)}).`,
    N(`Calculer la valeur prévue par la droite pour _x = ${x}.`, a * x + b, `${nf(a)} × ${x} + ${b} = ${nf(a * x + b)}`),
    N('Calculer l’écart entre la mesure et la prévision.', ob - a * x - b, `${nf(ob)} − ${nf(a * x + b)} = ${nf(ob - a * x - b)}`),
    C('Où se trouve ce point ?', ob > a * x + b ? 'Au-dessus de la droite' : 'En dessous de la droite', [ob > a * x + b ? 'En dessous de la droite' : 'Au-dessus de la droite', 'Sur la droite', 'Sur l’axe des ordonnées'], 'On compare les deux ordonnées pour la même abscisse.'),
    N('Calculer l’augmentation prévue de _y quand _x augmente de 10.', 10 * a, `${nf(a)} × 10 = ${nf(10 * a)}`)
  ];
});
PLUS('ajustement', 2, () => {
  const a = R(2, 6), b = R(5, 20);
  return [
    `Une droite d’ajustement passe par les points A(2 ; ${2 * a + b}) et B(10 ; ${10 * a + b}).`,
    X('Calculer le coefficient directeur.', (f) => [`{${f(10 * a + b)} − ${2 * a + b}|10 − 2} = ${f(a)}`], `{${8 * a}|8} = ${a}`),
    N('Calculer l’ordonnée à l’origine.', b, `${2 * a + b} − ${a} × 2 = ${b}`),
    N(`Trouver la valeur de _x pour laquelle la droite prévoit ${20 * a + b}.`, 20, `{${20 * a + b} − ${b}|${a}} = 20`)
  ];
});
PLUS('ajustement', 3, () => {
  const a = pick([-0.5, -0.8]), b = pick([40, 60]), x1 = 10, x2 = pick([100, 120]);
  return [
    `L’épaisseur d’un pneu, en dixièmes de millimètre, est ajustée par _y = ${nf(a)}_x + ${b}, où _x est la distance parcourue en milliers de kilomètres. Les mesures vont de 0 à 30 milliers de kilomètres.`,
    N(`Calculer la valeur prévue pour ${x1} milliers de kilomètres.`, a * x1 + b, `${nf(a)} × ${x1} + ${b} = ${nf(a * x1 + b)}`),
    C('Que signifie le coefficient directeur ?', `Le pneu perd ${nf(-a)} dixième de millimètre par millier de kilomètres`, [`Le pneu perd ${nf(-a)} % par millier de kilomètres`, `Le pneu neuf mesure ${nf(-a)} dixième de millimètre`, `Le pneu dure ${nf(-a)} millier de kilomètres`], 'Il donne la variation de _y quand _x augmente de 1.'),
    N(`Calculer la valeur prévue pour ${x2} milliers de kilomètres.`, a * x2 + b, `${nf(a)} × ${x2} + ${b} = ${nf(a * x2 + b)}`),
    C('Que penser de ce dernier résultat ?', 'Il est loin des mesures, donc le modèle n’est plus fiable', ['Il est exact, car la formule est juste', 'Il montre que les mesures sont fausses', 'Il faut changer l’unité de la distance'], 'Une extrapolation loin des données doit être faite avec prudence.')
  ];
});
PLUS('ajustement', 3, () => {
  const a1 = R(3, 5), b1 = R(20, 40), a2 = a1 + R(2, 3), n = R(6, 10), b2 = b1 - (a2 - a1) * n;
  return [
    br('Deux boutiques suivent leurs ventes selon le mois _x.', `• Boutique A : _y = ${a1}_x + ${b1}`, `• Boutique B : _y = ${a2}_x ${sg(b2)}`),
    X('Calculer les ventes prévues au mois 3.', (f) => [`Boutique A : ${f(3 * a1 + b1)}`, `Boutique B : ${f(3 * a2 + b2)}`], `${a1} × 3 + ${b1} = ${3 * a1 + b1} et ${a2} × 3 ${sg(b2)} = ${3 * a2 + b2}`),
    N('Trouver le mois où les deux prévisions sont égales.', n, `${a2 - a1}_x = ${b1 - b2}, donc _x = ${n}.`),
    C('Quelle boutique vend le plus après ce mois ?', 'La boutique B', ['La boutique A', 'Les ventes restent égales', 'On ne peut pas le prévoir'], 'Son coefficient directeur est le plus grand.')
  ];
});
PLUS('tab_ajust', 2, () => {
  const r = pick([0.97, 0.98, 0.99]), q = pick([0.35, 0.42]);
  return [
    br('Un tableur affiche deux ajustements affines.', `• Nuage A : R^{2} = ${nf(r)}`, `• Nuage B : R^{2} = ${nf(q)}`),
    C('Quel nuage est bien représenté par une droite ?', 'Le nuage A', ['Le nuage B', 'Les deux', 'Aucun des deux'], 'Plus R^{2} est proche de 1, mieux la droite convient.'),
    C('Dans le nuage A, les abscisses sont en A2:A9 et les ordonnées en B2:B9. Quelle formule donne la pente ?', '=PENTE(B2:B9;A2:A9)', ['=PENTE(A2:A9;B2:B9)', '=MOYENNE(B2:B9)', '=ORDONNEE.ORIGINE(B2:B9;A2:A9)'], 'On écrit d’abord la plage des ordonnées, puis celle des abscisses.'),
    N('Combien de points ce nuage contient-il ?', 8, 'De la ligne 2 à la ligne 9 : 9 − 2 + 1 = 8.')
  ];
});
PLUS('tab_ajust', 2, () => {
  const a = pick([2.4, 3.6]), b = pick([15, 18]), x = pick([10, 20]);
  return [
    `Dans une feuille de calcul, D1 contient la pente ${nf(a)} et D2 contient l’ordonnée à l’origine ${b}. La cellule A12 contient ${x}.`,
    C('Quelle formule, recopiable vers le bas, donne la valeur ajustée ?', '=$D$1*A12+$D$2', ['=D1*A12+D2', '=$D$1*$A$12+$D$2', '=$D$2*A12+$D$1'], 'La pente et l’ordonnée à l’origine restent fixes, l’abscisse change de ligne.'),
    N('Calculer la valeur affichée.', a * x + b, `${nf(a)} × ${x} + ${b} = ${nf(a * x + b)}`),
    N(`On recopie la formule en ligne 13, où A13 contient ${x + 5}. Calculer la valeur affichée.`, rnd(a * (x + 5) + b, 2), `${nf(a)} × ${x + 5} + ${b} = ${nf(rnd(a * (x + 5) + b, 2))}`)
  ];
});
PLUS('tab_ajust', 3, () => {
  const a = pick([-1.5, -2.5]), b = pick([80, 100]), y = 20;
  return [
    `Le tableur affiche _y = ${nf(a)}_x + ${b} et R^{2} = 0,96. _x est le prix d’un article, en euros, et _y est le nombre d’articles vendus par jour.`,
    N('Calculer le nombre de ventes prévu pour un prix de 12 €.', 12 * a + b, `${nf(a)} × 12 + ${b} = ${nf(12 * a + b)}`),
    N(`Calculer le prix pour lequel on prévoit ${y} ventes, en euros.`, rnd((y - b) / a, 2), `{${y} − ${b}|${nf(a)}} = ${nf((y - b) / a)}`),
    N('Calculer la recette prévue pour un prix de 12 €, en euros.', 12 * (12 * a + b), `12 × ${nf(12 * a + b)} = ${nf(12 * (12 * a + b))}`),
    C('Le coefficient de corrélation est-il positif ou négatif ?', 'Négatif, car la droite descend', ['Positif, car R^{2} est positif', 'Positif, car 0,96 est proche de 1', 'Nul, car les ventes baissent'], 'Il a le même signe que la pente.')
  ];
});
PLUS('tab_ajust', 3, () => {
  const r = pick([0.9, 0.8, 0.7]);
  return [
    `La fonction COEFFICIENT.CORRELATION renvoie −${nf(r)} pour un nuage de points.`,
    N('Calculer R^{2}.', rnd(r * r, 2), `(−${nf(r)})^{2} = ${nf(rnd(r * r, 2))}`),
    C('Comment varient les deux grandeurs ?', 'Quand l’une augmente, l’autre diminue', ['Elles augmentent ensemble', 'Elles sont proportionnelles', 'Elles ne sont pas liées'], 'Un coefficient négatif correspond à une droite qui descend.'),
    C('On retire un point très éloigné des autres. Que faut-il faire avant d’utiliser la nouvelle droite ?', 'Vérifier que ce point est une erreur de mesure', ['Rien, car R^{2} augmente', 'Retirer aussi un point proche', 'Inverser les deux plages'], 'Un point correct ne doit pas être supprimé pour améliorer le résultat.')
  ];
});
PLUS('py_fonc', 2, () => {
  const a = R(3, 8), b = R(2, 6);
  return [
    `Deux fonctions sont définies :${PY('def double(x):', '    return 2 * x', '', `def plus(x):`, `    return x + ${b}`)}`,
    X('Calculer des résultats.', (f) => [`double(${a}) : ${f(2 * a)}`, `plus(${a}) : ${f(a + b)}`], `2 × ${a} = ${2 * a} et ${a} + ${b} = ${a + b}`),
    X('Enchaîner les deux fonctions.', (f) => [`plus(double(${a})) : ${f(2 * a + b)}`, `double(plus(${a})) : ${f(2 * (a + b))}`], 'On calcule d’abord la fonction écrite à l’intérieur des parenthèses.'),
    N('Trouver x pour que plus(double(x)) renvoie ' + (20 + b) + '.', 10, `2_x + ${b} = ${20 + b}, donc _x = 10.`)
  ];
});
PLUS('py_fonc', 2, () => {
  const c = pick([10, 20]);
  return [
    `Un élève teste une fonction :${PY('def remise(prix, taux):', '    prix * (1 - taux / 100)', '', `print(remise(50, ${c}))`)}`,
    C('Le programme affiche « None ». Que manque-t-il ?', 'Le mot return', ['Le mot print dans la fonction', 'Un troisième paramètre', 'Des guillemets autour de prix'], 'Sans return, la fonction ne renvoie aucun résultat.'),
    N('Donner le nombre affiché après la correction.', 50 * (1 - c / 100), `50 × ${nf(1 - c / 100)} = ${nf(50 * (1 - c / 100))}`),
    C('Quel appel calcule une baisse de 30 % sur 80 € ?', 'remise(80, 30)', ['remise(30, 80)', 'remise(80, 0.3)', 'remise(80, 70)'], 'L’ordre des paramètres est le prix, puis le taux en pourcentage.')
  ];
});
PLUS('py_fonc', 3, () => {
  const a = R(2, 4), b = R(5, 9);
  return [
    `Une fonction calcule un prix de location :${PY('def prix(jours):', '    if jours <= 3:', `        return ${b} * jours`, '    else:', `        return ${3 * b} + ${a} * (jours - 3)`)}`,
    X('Calculer des résultats.', (f) => [`prix(2) : ${f(2 * b)}`, `prix(5) : ${f(3 * b + 2 * a)}`], `${b} × 2 = ${2 * b} et ${3 * b} + ${a} × 2 = ${3 * b + 2 * a}`),
    N('Calculer le prix du quatrième jour seul.', a, `prix(4) − prix(3) = ${3 * b + a} − ${3 * b} = ${a}`),
    N(`Trouver le nombre de jours dont le prix est ${3 * b + 7 * a}.`, 10, `{${3 * b + 7 * a} − ${3 * b}|${a}} = 7, et 3 + 7 = 10.`),
    C('Que calcule prix(3) + prix(3) ?', 'Le prix de deux locations de 3 jours', ['Le prix d’une location de 6 jours', 'Le prix d’une location de 9 jours', 'Une erreur'], `Une location de 6 jours coûte moins cher : ${3 * b} + ${a} × 3 = ${3 * b + 3 * a}.`)
  ];
});
PLUS('py_fonc', 3, () => {
  const k = R(2, 5), n = R(3, 5);
  let s = 0;
  for (let i = 1; i <= n; i++) s += k * i;
  return [
    `Une fonction utilise une boucle :${PY('def total(n):', '    s = 0', '    for i in range(1, n + 1):', `        s = s + ${k} * i`, '    return s')}`,
    X('Calculer des résultats.', (f) => [`total(1) : ${f(k)}`, `total(2) : ${f(3 * k)}`, `total(${n}) : ${f(s)}`], `total(${n}) : ${Array.from({ length: n }, (_, i) => k * (i + 1)).join(' + ')} = ${s}`),
    N(`Calculer total(${n + 1}) à partir du résultat précédent.`, s + k * (n + 1), `${s} + ${k} × ${n + 1} = ${s + k * (n + 1)}`),
    C('On décale la ligne « return s » pour la mettre dans la boucle. Que renvoie total(5) ?', `${k}`, [`${15 * k}`, `${5 * k}`, '0'], 'La fonction s’arrête au premier return, dès le premier tour.')
  ];
});
PLUS('l_listes', 2, () => {
  const L = shuffle([R(3, 6), R(8, 11), R(13, 16), R(18, 22)]);
  return [
    `On donne la liste :${PY(`L = [${L.join(', ')}]`)}`,
    X('Lire la liste.', (f) => [`L[0] : ${f(L[0])}`, `L[3] : ${f(L[3])}`, `len(L) : ${f(4)}`], 'Le premier élément a le rang 0.'),
    N('Après L.append(30), donner la valeur de len(L).', 5, 'append ajoute un élément à la fin.'),
    C('Quel appel provoque une erreur sur la liste de départ ?', 'L[4]', ['L[0]', 'L[3]', 'len(L)'], 'Les rangs vont de 0 à 3.')
  ];
});
PLUS('l_listes', 2, () => {
  const L = [R(2, 5), R(6, 9), R(2, 5)];
  const s = L[0] + L[1] + L[2];
  return [
    `Un programme parcourt une liste :${PY(`L = [${L.join(', ')}]`, 's = 0', 'for v in L:', '    s = s + v', 'print(s / len(L))')}`,
    N('Calculer la valeur finale de s.', s, `${L.join(' + ')} = ${s}`),
    C('Que calcule ce programme ?', 'La moyenne de la liste', ['La somme de la liste', 'La médiane de la liste', 'Le plus grand élément de la liste'], 'Il divise la somme par le nombre d’éléments.'),
    N('Calculer le nombre affiché. Arrondir au centième si besoin.', rnd(s / 3, 2), `{${s}|3} ${ap(s / 3, rnd(s / 3, 2))} ${nf(rnd(s / 3, 2))}`)
  ];
});
PLUS('l_listes', 3, () => {
  const L = shuffle([R(5, 9), R(12, 17), R(20, 26), R(30, 35)]), mx = Math.max(...L);
  const ch = L.slice(1).filter((v, i) => v > Math.max(...L.slice(0, i + 1))).length;
  return [
    `Un programme étudie une liste :${PY(`L = [${L.join(', ')}]`, 'm = L[0]', 'for v in L:', '    if v > m:', '        m = v', 'print(m)')}`,
    N('Donner le nombre affiché.', mx, 'La variable m garde la plus grande valeur rencontrée.'),
    N('Compter le nombre de fois où la ligne « m = v » est exécutée.', ch, 'Elle est exécutée à chaque fois qu’une valeur dépasse toutes les précédentes.'),
    C('Quel changement affiche le plus petit élément ?', 'Remplacer v > m par v < m', ['Remplacer L[0] par L[3]', 'Remplacer m = v par v = m', 'Remplacer print(m) par print(v)'], 'm doit changer quand on trouve une valeur plus petite.')
  ];
});
PLUS('l_listes', 3, () => {
  const a = pick([100, 200]), r = pick([30, 40]), L = [a];
  while (L[L.length - 1] >= r + 20) L.push(L[L.length - 1] - r);
  return [
    `Un programme enregistre le contenu d’un réservoir, en litres :${PY(`L = [${a}]`, `while L[-1] >= ${r + 20}:`, `    L.append(L[-1] - ${r})`, 'print(len(L))')}`,
    C('Que désigne L[-1] ?', 'Le dernier élément de la liste', ['Le premier élément de la liste', 'Le rang précédent', 'Un nombre négatif'], 'Le rang −1 part de la fin.'),
    X('Donner les éléments suivants.', (f) => [`L[1] : ${f(L[1])}`, `L[2] : ${f(L[2])}`], `On retire ${r} à chaque tour.`),
    N('Donner le dernier élément de la liste.', L[L.length - 1], `La boucle s’arrête dès que le dernier élément est inférieur à ${r + 20}. La liste est ${L.join(' ; ')}.`),
    N('Donner le nombre affiché.', L.length, 'On compte tous les éléments, le premier compris.')
  ];
});

// --- extremum d'un polynôme de degré 2, à partir de la dérivée
PLUS('extremum', 2, () => {
  const m = R(3, 7), c = R(2, 9), v = c - m * m;
  return [
    `On étudie la fonction _f(_x) = _x^{2} − ${2 * m}_x + ${c}. Sa dérivée est _f′(_x) = 2_x − ${2 * m}.`,
    N('Trouver la valeur de _x qui annule la dérivée.', m, `2 × ${m} − ${2 * m} = 0`),
    C('Quelle est la nature de l’extremum ?', 'Un minimum', ['Un maximum', 'On ne peut pas savoir'], 'La dérivée est négative avant cette valeur, puis positive : la fonction décroît, puis croît.'),
    N('Calculer cet extremum.', v, `${m * m} − ${2 * m * m} + ${c} = ${nf(v)}`)
  ];
});
PLUS('extremum', 3, () => {
  const l = pick([40, 60, 80]), d = l / 2, m = d / 2;
  return [
    `Avec ${l} m de clôture, on entoure un enclos rectangulaire. On note _x sa largeur, en mètres.`,
    X('Exprimer la longueur de l’enclos.', (f) => [`${f(d)} − _x`], `La longueur et la largeur ont pour somme {${l}|2} = ${d}.`),
    C('Quelle est la dérivée de l’aire _A(_x) = −_x^{2} + ' + d + '_x ?', `_A′(_x) = −2_x + ${d}`, [`_A′(_x) = −2_x`, `_A′(_x) = 2_x + ${d}`, `_A′(_x) = −_x + ${d}`], `La dérivée de −_x^{2} est −2_x et celle de ${d}_x est ${d}.`),
    N('Trouver la largeur qui donne la plus grande aire, en mètres.', m, `−2_x + ${d} = 0, donc _x = {${d}|2} = ${m}.`),
    N('Calculer cette aire maximale, en m².', m * m, `${m} × (${d} − ${m}) = ${m * m}`)
  ];
});
