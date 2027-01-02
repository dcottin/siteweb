/** Niveaux 2 et 3 : notions introduites en quatrième (certaines sont reprises au lycée). */
import { N, X, br } from '../runtime';
import { C } from './petits';
import { PLUS } from './approfondir';
import { R, pick, shuffle } from '../../engine/random';
import { nf, rnd } from '../../engine/format';

const ap = (exact: number, arr: number): string => (Math.abs(exact - arr) < 1e-9 ? '=' : '≈');
const rad = Math.PI / 180;

PLUS('rel_mul', 2, () => {
  const a = R(3, 7), b = R(2, 5), c = R(2, 6);
  return [
    `On étudie l’expression A = −${a} × (${c} − ${c + b}).`,
    N('Calculer la parenthèse.', -b, `${c} − ${c + b} = −${b}`),
    N('Calculer A.', a * b, `−${a} × (−${b}) = ${a * b}`),
    C('On enlève les parenthèses sans rien changer d’autre. Que devient le résultat ?', nf(-a * c - c - b), [nf(a * b), nf(-a * c + c + b), nf(-a * b)], `−${a} × ${c} − ${c + b} = −${a * c} − ${c + b} = ${nf(-a * c - c - b)}`)
  ];
});
PLUS('rel_mul', 2, () => {
  const a = R(3, 9), b = R(4, 9);
  return [
    'On complète des égalités avec des nombres relatifs.',
    X('Trouver les facteurs manquants.', (f) => [`−${a} × ${f(-b)} = ${a * b}`, `${f(-a)} × ${b} = −${a * b}`], 'Un produit positif a deux facteurs de même signe. Un produit négatif a deux facteurs de signes contraires.'),
    N(`Calculer le quotient {−${a * b}|−${b}}.`, a, 'Le quotient de deux nombres négatifs est positif.'),
    C('Quel produit est négatif ?', '(−1) × (−2) × (−3)', ['(−1) × (−2) × 3', '(−4) × (−5)', '(−1) × 2 × (−3)'], 'Il contient un nombre impair de facteurs négatifs.')
  ];
});
PLUS('rel_mul', 3, () => {
  const n = R(12, 16), b = R(6, 9), m = 20 - b - 2;
  return [
    br('Un questionnaire de 20 questions est noté ainsi :', '• bonne réponse : +3 points', '• mauvaise réponse : −2 points', '• sans réponse : 0 point', `Une élève donne ${b} bonnes réponses et laisse 2 questions sans réponse.`),
    N('Calculer le nombre de mauvaises réponses.', m, `20 − ${b} − 2 = ${m}`),
    N('Calculer le total des points.', 3 * b - 2 * m, `${b} × 3 + ${m} × (−2) = ${3 * b} − ${2 * m} = ${nf(3 * b - 2 * m)}`),
    N('Calculer le plus petit total possible au questionnaire.', -40, '20 × (−2) = −40'),
    N(`Un élève répond à toutes les questions, dont ${n} justes. Calculer son total.`, 3 * n - 2 * (20 - n), `${n} × 3 + ${20 - n} × (−2) = ${3 * n} − ${40 - 2 * n} = ${5 * n - 40}`)
  ];
});
PLUS('rel_mul', 3, () => {
  const x = R(2, 5), a = R(2, 4), b = R(3, 7);
  return [
    `On considère B = ${a}_x^{2} − ${b}_x.`,
    N(`Calculer B pour _x = −${x}.`, a * x * x + b * x, `${a} × (−${x})^{2} − ${b} × (−${x}) = ${a * x * x} + ${b * x} = ${a * x * x + b * x}`),
    N('Calculer B pour _x = −1.', a + b, `${a} × 1 + ${b} = ${a + b}`),
    C(`Une personne écrit (−${x})^{2} = −${x * x}. Quelle est son erreur ?`, 'Le produit de deux nombres négatifs est positif', ['Il fallait multiplier par 2', 'Le carré d’un nombre est nul', 'Il fallait enlever les parenthèses'], `(−${x}) × (−${x}) = ${x * x}`),
    C('Que peut-on dire de B quand _x est négatif ?', 'B est toujours positif', ['B est toujours négatif', 'B est toujours nul', 'Le signe de B dépend de _x'], `${a}_x^{2} est positif, et −${b}_x l’est aussi quand _x est négatif.`)
  ];
});
PLUS('n_premiers', 2, () => {
  const [a, b] = pick([[2, 1], [3, 1], [2, 2]]), N1 = 2 ** a * 3 ** b * 5;
  return [
    `On donne la décomposition d’un nombre : A = 2^{${a}} × 3${b > 1 ? `^{${b}}` : ''} × 5.`,
    N('Calculer A.', N1, `${2 ** a} × ${3 ** b} × 5 = ${N1}`),
    C('Quel nombre est un diviseur de A ?', '15', ['7', '25', '14'], '15 = 3 × 5, et ces deux facteurs sont dans la décomposition.'),
    N('Calculer le quotient de A par 10.', N1 / 10, `On enlève un facteur 2 et le facteur 5 : ${2 ** (a - 1)} × ${3 ** b} = ${N1 / 10}.`),
    N('Par quel nombre faut-il multiplier A pour que tous les facteurs 5 soient au carré ?', 5, `Il manque un seul facteur 5.`)
  ];
});
PLUS('n_premiers', 2, () => {
  const p = pick([91, 87, 51, 119]), d = ({ 91: [7, 13], 87: [3, 29], 51: [3, 17], 119: [7, 17] } as Record<number, number[]>)[p];
  return [
    `On veut savoir si ${p} est un nombre premier.`,
    X(`Décomposer ${p}.`, (f) => [`${p} = ${f(d[0])} × ${f(d[1])}`], 'On essaie les divisions par 2, 3, 5, 7…'),
    C('Que peut-on conclure ?', `${p} n’est pas premier`, [`${p} est premier, car il est impair`, `${p} est premier, car il n’est pas divisible par 5`, `${p} n’est pas premier, car il est grand`], `Il a un autre diviseur que 1 et lui-même : ${d[0]}.`),
    N(`Trouver le plus petit nombre premier plus grand que 50.`, 53, '51 = 3 × 17 et 52 = 2 × 26. 53 n’est divisible ni par 2, ni par 3, ni par 5, ni par 7.')
  ];
});
PLUS('n_premiers', 3, () => {
  const [a, b, m] = pick([[6, 8, 24], [12, 18, 36], [10, 15, 30], [8, 12, 24]]);
  return [
    `Deux feux clignotent ensemble à midi. Le premier clignote toutes les ${a} secondes, le second toutes les ${b} secondes.`,
    C('Que faut-il chercher pour connaître leur prochain clignotement commun ?', 'Le plus petit multiple commun', ['Le plus grand diviseur commun', 'La somme des deux durées', 'Le produit des deux durées dans tous les cas'], 'Les instants de clignotement sont les multiples de chaque durée.'),
    N('Calculer le nombre de secondes avant ce clignotement commun.', m, `${m} = ${a} × ${m / a} = ${b} × ${m / b}`),
    N('Calculer le nombre de clignotements communs en 1 heure, sans compter celui de midi.', 3600 / m, `{3 600|${m}} = ${3600 / m}`)
  ];
});
PLUS('n_premiers', 3, () => {
  const [L, l, c] = pick([[420, 300, 60], [360, 280, 40], [450, 330, 30]]);
  return [
    `On recouvre un sol de ${L} cm sur ${l} cm avec des carreaux carrés identiques, les plus grands possible, sans découpe.`,
    C('Que doit vérifier le côté du carreau ?', `Il divise ${L} et ${l}`, [`Il est un multiple de ${L} et de ${l}`, `Il divise seulement ${L}`, 'Il est un nombre premier'], 'Il faut un nombre entier de carreaux sur chaque côté.'),
    N('Calculer le côté du carreau, en centimètres.', c, `${L} = ${c} × ${L / c} et ${l} = ${c} × ${l / c}. C’est le plus grand diviseur commun.`),
    N('Calculer le nombre de carreaux.', (L / c) * (l / c), `${L / c} × ${l / c} = ${(L / c) * (l / c)}`)
  ];
});
PLUS('n_fracmul', 2, () => {
  const a = pick([2, 4]), n = pick([12, 15, 18]);
  return [
    `Une corde de ${n} m est coupée en morceaux de {${a}|5} de mètre… puis on recommence avec des morceaux deux fois plus courts.`.replace('… puis', ', puis'),
    C('Quel calcul donne le nombre de morceaux la première fois ?', `${n} × {5|${a}}`, [`${n} × {${a}|5}`, `{${a}|5} × {1|${n}}`, `${n} − {${a}|5}`], 'Diviser par une fraction, c’est multiplier par son inverse.'),
    N('Calculer la partie entière de ce nombre de morceaux.', Math.floor((5 * n) / a), `{${5 * n}|${a}} = ${nf((5 * n) / a)}`),
    X('Calculer la longueur d’un morceau la seconde fois, en mètre.', (f) => [f.fr(a / 2, 5)], `{${a}|5} × {1|2} = {${a / 2}|5}`)
  ];
});
PLUS('n_fracmul', 2, () => {
  const a = R(2, 5), b = R(3, 7), c = pick([2, 3]), d = pick([5, 7, 11]);
  return [
    `On calcule des produits et des quotients avec les fractions {${a}|${d}} et {${c}|${b * c}}.`,
    X('Simplifier la seconde fraction.', (f) => [f.fr(1, b)], `On divise le numérateur et le dénominateur par ${c}.`),
    X('Calculer le produit.', (f) => [`{${a}|${d}} × {1|${b}} = {${f(a)}|${f(d * b)}}`], 'On multiplie les numérateurs entre eux et les dénominateurs entre eux.'),
    X('Calculer le quotient de la première par la seconde.', (f) => [`{${a}|${d}} × ${f(b)} = {${f(a * b)}|${d}}`], `L’inverse de {1|${b}} est ${b}.`)
  ];
});
PLUS('n_fracmul', 3, () => {
  const V = pick([60, 120, 180]);
  return [
    `Un fermier vend les {2|5} de sa récolte le matin, puis les {2|3} de ce qui reste l’après-midi. Il lui reste ${V / 5} kg.`,
    X('Calculer la fraction restante après le matin.', (f) => [`1 − {2|5} = {${f(3)}|5}`], '5 − 2 = 3'),
    X('Calculer la fraction de la récolte vendue l’après-midi.', (f) => [`{2|3} × {3|5} = {${f(2)}|5}`], '{6|15} = {2|5}'),
    X('Calculer la fraction qui reste à la fin.', (f) => [`{${f(1)}|5}`], '{3|5} − {2|5} = {1|5}'),
    N('Calculer la masse totale de la récolte, en kilogrammes.', V, `5 × ${V / 5} = ${V}`)
  ];
});
PLUS('n_fracmul', 3, () => {
  const a = R(2, 4), b = R(5, 7);
  return [
    `On étudie le calcul A = {1|2} + {${a}|3} × {3|${b}}.`,
    C('Quelle opération faut-il faire en premier ?', 'La multiplication', ['L’addition', 'La mise au même dénominateur des trois fractions', 'L’ordre ne compte pas'], 'La multiplication est prioritaire.'),
    X('Calculer et simplifier le produit.', (f) => [f.fr(a, b)], 'On simplifie par 3.'),
    X('Terminer le calcul.', (f) => [`{${b}|${2 * b}} + {${2 * a}|${2 * b}} = {${f(b + 2 * a)}|${f(2 * b)}}`], `On écrit les deux fractions avec le dénominateur ${2 * b}.`)
  ];
});
PLUS('b_carres', 2, () => {
  const a = R(4, 9), b = R(2, 3);
  return [
    `On compare des carrés et des cubes.`,
    X('Calculer.', (f) => [`${a}^{2} = ${f(a * a)}`, `${b}^{3} = ${f(b ** 3)}`, `(−${b})^{3} = ${f(-(b ** 3))}`], 'Le cube d’un nombre négatif est négatif.'),
    C('Quelle égalité est vraie ?', `(2 × ${a})^{2} = 4 × ${a}^{2}`, [`(2 × ${a})^{2} = 2 × ${a}^{2}`, `(2 + ${a})^{2} = 4 + ${a}^{2}`, `2 × ${a}^{2} = 4 × ${a}`], `Les deux membres sont égaux à ${4 * a * a}.`),
    N(`Trouver le nombre positif dont le carré est ${(a + 3) ** 2}.`, a + 3, `${a + 3} × ${a + 3} = ${(a + 3) ** 2}`)
  ];
});
PLUS('b_carres', 2, () => {
  const a = R(3, 6);
  return [
    `Un carré a un côté de ${a} cm et un cube a une arête de ${a} cm.`,
    X('Calculer.', (f) => [`Aire du carré : ${f(a * a)} cm²`, `Volume du cube : ${f(a ** 3)} cm³`], `${a} × ${a} = ${a * a} et ${a} × ${a} × ${a} = ${a ** 3}`),
    N('Calculer l’aire totale des faces du cube, en cm².', 6 * a * a, `6 × ${a * a} = ${6 * a * a}`),
    C('On double l’arête du cube. Par combien son volume est-il multiplié ?', '8', ['2', '4', '6'], '2^{3} = 8')
  ];
});
PLUS('b_carres', 3, () => {
  const n = R(4, 9);
  return [
    `On observe les différences entre deux carrés qui se suivent.`,
    X('Calculer.', (f) => [`${n + 1}^{2} − ${n}^{2} = ${f(2 * n + 1)}`, `${n + 2}^{2} − ${n + 1}^{2} = ${f(2 * n + 3)}`], `${(n + 1) ** 2} − ${n * n} = ${2 * n + 1} et ${(n + 2) ** 2} − ${(n + 1) ** 2} = ${2 * n + 3}`),
    C('Comment obtient-on directement chaque différence ?', 'En additionnant les deux nombres', ['En doublant le plus grand nombre', 'En multipliant les deux nombres', 'En ajoutant 2 au plus petit nombre'], `${n + 1} + ${n} = ${2 * n + 1}`),
    N('En déduire 51^{2}, en partant de 50^{2} = 2 500.', 2601, '2 500 + 50 + 51 = 2 601')
  ];
});
PLUS('b_carres', 3, () => {
  const A = pick([20, 30, 45, 60]), e = Math.floor(Math.sqrt(A));
  return [
    `Un carré a une aire de ${A} cm². On cherche la longueur de son côté.`,
    X('Encadrer le côté par deux entiers qui se suivent.', (f) => [`${f(e)} < côté < ${f(e + 1)}`], `${e}^{2} = ${e * e} et ${e + 1}^{2} = ${(e + 1) ** 2}`),
    N(`Calculer le carré de ${nf(e + 0.5)}.`, rnd((e + 0.5) ** 2, 2), `${nf(e + 0.5)} × ${nf(e + 0.5)} = ${nf(rnd((e + 0.5) ** 2, 2))}`),
    C('Où se trouve le côté ?', (e + 0.5) ** 2 > A ? `Entre ${e} et ${nf(e + 0.5)}` : `Entre ${nf(e + 0.5)} et ${e + 1}`, [(e + 0.5) ** 2 > A ? `Entre ${nf(e + 0.5)} et ${e + 1}` : `Entre ${e} et ${nf(e + 0.5)}`, `Exactement au milieu, à ${nf(e + 0.5)}`, `À ${nf(A / 4)}`], `On compare ${nf(rnd((e + 0.5) ** 2, 2))} et ${A}.`)
  ];
});
PLUS('puissances', 2, () => {
  const a = pick([2, 3, 5]), m = R(3, 6), n = R(2, 4);
  return [
    `On considère A = ${a}^{${m}} × ${a}^{${n}} et B = {${a}^{${m}}|${a}^{${n}}}.`,
    X(`Écrire A et B sous la forme d’une seule puissance de ${a}. Donner les exposants.`, (f) => [`Exposant de A : ${f(m + n)}`, `Exposant de B : ${f(m - n)}`], 'On ajoute les exposants pour un produit, on les soustrait pour un quotient.'),
    N(`Calculer ${a}^{2} + ${a}^{3}.`, a ** 2 + a ** 3, `${a ** 2} + ${a ** 3} = ${a ** 2 + a ** 3}`),
    C(`Pourquoi ${a}^{2} + ${a}^{3} n’est-il pas égal à ${a}^{5} ?`, 'La règle des exposants concerne seulement les produits', ['Les exposants sont différents', `${a} est un nombre premier`, 'Il fallait multiplier les exposants'], `${a}^{5} = ${a ** 5}`)
  ];
});
PLUS('puissances', 2, () => {
  const k = R(3, 6);
  return [
    `Une feuille de papier a une épaisseur de 0,1 mm. On la plie en deux ${k} fois de suite.`,
    N('Calculer le nombre d’épaisseurs après ces pliages.', 2 ** k, `2^{${k}} = ${2 ** k}`),
    N('Calculer l’épaisseur obtenue, en millimètres.', rnd((2 ** k) / 10, 1), `${2 ** k} × 0,1 = ${nf(rnd((2 ** k) / 10, 1))}`),
    N('Trouver le nombre total de pliages nécessaire pour obtenir 128 épaisseurs.', 7, '2^{7} = 128'),
    N('Écrire 0,1 comme une puissance de 10. Donner l’exposant.', -1, '10^{−1} = {1|10} = 0,1')
  ];
});
PLUS('puissances', 3, () => {
  const n = R(3, 5);
  return [
    `Une chaîne de messages commence avec une personne. Chaque personne prévient 4 autres personnes à l’étape suivante.`,
    X('Calculer le nombre de personnes prévenues.', (f) => [`À l’étape 1 : ${f(4)}`, `À l’étape ${n} : ${f(4 ** n)}`], `4^{${n}} = ${4 ** n}`),
    N(`Par quel nombre faut-il multiplier le résultat de l’étape ${n} pour obtenir celui de l’étape ${n + 2} ?`, 16, '4 × 4 = 16'),
    C('Quelle puissance de 2 est égale à 4^{6} ?', '2^{12}', ['2^{8}', '2^{10}', '2^{6}'], '4 = 2^{2}, donc 4^{6} = 2^{12}.')
  ];
});
PLUS('puissances', 3, () => {
  const a = R(2, 9), b = R(2, 5), m = R(4, 7), n = R(2, 3);
  return [
    `On considère C = ${a} × 10^{${m}} × ${b} × 10^{−${n}}.`,
    X('Regrouper les facteurs.', (f) => [`${a} × ${b} = ${f(a * b)}`, `10^{${m}} × 10^{−${n}} = 10^{_n}, avec _n = ${f(m - n)}`], `${m} + (−${n}) = ${m - n}`),
    N('Calculer C.', a * b * 10 ** (m - n), `${a * b} × 10^{${m - n}} = ${nf(a * b * 10 ** (m - n))}`),
    N(`Trouver l’exposant _n tel que 10^{${m}} × 10^{_n} = 1.`, -m, '10^{0} = 1, donc les exposants sont opposés.')
  ];
});
PLUS('b_scien', 2, () => {
  const a = pick([2, 3, 4]), b = pick([2, 3]), m = R(4, 7), n = R(2, 3);
  return [
    `Une usine produit ${a} × 10^{${m}} grains par minute. Elle fonctionne ${b} × 10^{${n}} minutes par semaine.`,
    X('Calculer la production d’une semaine.', (f) => [`${f(a * b)} × 10^{_n}, avec _n = ${f(m + n)}`], `${a} × ${b} = ${a * b}, et on ajoute les exposants.`),
    C(a * b >= 10 ? 'Quelle est la notation scientifique de ce nombre ?' : 'Ce résultat est-il en notation scientifique ?', a * b >= 10 ? `${nf((a * b) / 10)} × 10^{${m + n + 1}}` : `Oui, car ${a * b} est compris entre 1 et 10`, a * b >= 10 ? [`${nf((a * b) / 10)} × 10^{${m + n}}`, `${a * b} × 10^{${m + n}}`, `${nf((a * b) / 10)} × 10^{${m + n - 1}}`] : ['Non, car il faut une virgule', 'Non, car l’exposant est trop grand', 'Oui, car il y a une puissance de 2'], 'Le premier facteur doit être compris entre 1 et 10, 10 exclu.'),
    N(`Écrire ${nf(a * 10 ** 4)} en notation scientifique. Donner l’exposant.`, 4, `${nf(a * 10 ** 4)} = ${a} × 10^{4}`)
  ];
});
PLUS('b_scien', 2, () => {
  const a = R(12, 98) / 10, b = R(11, 99) / 10, n = R(3, 5);
  return [
    `On donne trois nombres : A = ${nf(a)} × 10^{−${n}}, B = ${nf(b)} × 10^{−${n + 1}} et C = ${nf(a)} × 10^{−${n - 1}}.`,
    C('Quel est le plus grand ?', 'C', ['A', 'B', 'Ils sont égaux'], `L’exposant le plus grand est −${n - 1}.`),
    X('Calculer le quotient de C par A.', (f) => [f(10)], 'L’exposant augmente de 1.'),
    N('Écrire A en écriture décimale.', rnd(a / 10 ** n, n + 1), `La virgule se déplace de ${n} rangs vers la gauche.`)
  ];
});
PLUS('b_scien', 3, () => {
  const e = pick([4, 5, 8]), n = pick([2, 5]);
  return [
    `Une feuille d’or a une épaisseur de ${e} × 10^{−8} m. Un cheveu a un diamètre de 8 × 10^{−5} m.`,
    N('Calculer le nombre de feuilles d’or à empiler pour atteindre le diamètre du cheveu.', 8000 / e, `{8 × 10^{−5}|${e} × 10^{−8}} = {8|${e}} × 10^{3} = ${nf(8000 / e)}`),
    X(`Calculer l’épaisseur de ${n} × 10^{6} feuilles, en mètres.`, (f) => [f(rnd((e * n) / 100, 4))], `${e} × ${n} × 10^{−2} = ${nf(rnd((e * n) / 100, 4))}`),
    C('Quelle écriture du diamètre du cheveu est en millimètres ?', '0,08 mm', ['0,8 mm', '0,008 mm', '8 mm'], '8 × 10^{−5} × 10^{3} = 8 × 10^{−2}')
  ];
});
PLUS('b_scien', 3, () => {
  const a = pick([6, 7, 8]), b = pick([3, 4, 5]);
  return [
    `Une personne additionne ${a} × 10^{5} et ${b} × 10^{4}. Elle écrit ${a + b} × 10^{9}.`,
    X('Écrire les deux nombres sans puissance.', (f) => [f(a * 1e5), f(b * 1e4)], 'L’exposant donne le nombre de rangs.'),
    N('Calculer la somme.', a * 1e5 + b * 1e4, `${nf(a * 1e5)} + ${nf(b * 1e4)} = ${nf(a * 1e5 + b * 1e4)}`),
    X('L’écrire en notation scientifique.', (f) => [`${f(rnd(a + b / 10, 1))} × 10^{_n}, avec _n = ${f(5)}`], `${nf(a * 1e5 + b * 1e4)} = ${nf(rnd(a + b / 10, 1))} × 10^{5}`),
    C('Quelle est l’erreur de cette personne ?', 'Elle a ajouté les exposants dans une addition', ['Elle a oublié de multiplier', 'Elle a inversé les deux nombres', 'Elle a pris un exposant négatif'], 'Les exposants s’ajoutent seulement dans un produit.')
  ];
});
PLUS('developper', 2, () => {
  const a = R(3, 6), b = R(2, 9), c = R(7, 12), x = R(2, 5);
  return [
    `On considère A = ${c} − ${a}(_x − ${b}).`,
    X('Développer et réduire A.', (f) => [`A = ${f(-a)}_x + ${f(c + a * b)}`], `${c} − ${a}_x + ${a * b} = −${a}_x + ${c + a * b}`),
    N(`Calculer A pour _x = ${x}.`, c - a * (x - b), `−${a * x} + ${c + a * b} = ${nf(c - a * (x - b))}`),
    C(`Pourquoi obtient-on +${a * b} et non −${a * b} ?`, 'Le produit de deux nombres négatifs est positif', ['On change toujours le dernier signe', `${b} est un nombre positif`, 'On additionne à la fin'], `−${a} × (−${b}) = ${a * b}`)
  ];
});
PLUS('developper', 3, () => {
  const a = R(2, 5), b = R(2, 6), L = R(8, 12);
  return [
    `Un rectangle de largeur _x et de longueur _x + ${L} est privé d’un rectangle de largeur _x et de longueur ${a}.`,
    C('Quelle expression donne l’aire restante ?', `_x(_x + ${L}) − ${a}_x`, [`_x(_x + ${L}) − ${a}`, `(_x + ${L}) − ${a}_x`, `_x(_x + ${L} + ${a})`], 'On soustrait l’aire du rectangle enlevé.'),
    X('Développer et réduire cette expression.', (f) => [`_x^{2} + ${f(L - a)}_x`], `_x^{2} + ${L}_x − ${a}_x`),
    N(`Calculer l’aire restante pour _x = ${b}.`, b * b + (L - a) * b, `${b * b} + ${(L - a) * b} = ${b * b + (L - a) * b}`)
  ];
});
PLUS('b_prop', 2, () => {
  const v = pick([12, 15, 18]), n = pick([4, 6]);
  return [
    `Une imprimante sort ${v * 2} pages en ${n} minutes. Le nombre de pages est proportionnel à la durée.`,
    X('Calculer par produit en croix.', (f) => [`Pages en 10 minutes : ${f((v * 20) / n)}`, `Durée pour ${v * 5} pages : ${f((5 * n) / 2)} min`], `{${v * 2} × 10|${n}} = ${(v * 20) / n} et {${v * 5} × ${n}|${v * 2}} = ${(5 * n) / 2}`),
    N('Calculer le nombre de pages imprimées en 1 heure.', (v * 120) / n, `{${v * 2} × 60|${n}} = ${(v * 120) / n}`),
    C('Deux imprimantes identiques impriment ensemble. Que devient la durée pour un même document ?', 'Elle est divisée par 2', ['Elle est multipliée par 2', 'Elle ne change pas', 'Elle diminue de 2 minutes'], 'Chaque imprimante fait la moitié du document.')
  ];
});
PLUS('b_prop', 3, () => {
  const n = pick([4, 6]), j = pick([6, 9, 12]);
  return [
    `${n} ouvriers mettent ${j} jours pour peindre un bâtiment. Ils travaillent tous au même rythme.`,
    N('Calculer le nombre de journées de travail d’un seul ouvrier, pour tout le bâtiment.', n * j, `${n} × ${j} = ${n * j}`),
    N(`Calculer la durée avec ${n / 2} ouvriers, en jours.`, 2 * j, `{${n * j}|${n / 2}} = ${2 * j}`),
    C('La durée est-elle proportionnelle au nombre d’ouvriers ?', 'Non, car elle diminue quand ce nombre augmente', ['Oui, car on multiplie des nombres', 'Oui, car le rythme est le même', 'Non, car les jours sont des nombres entiers'], 'Avec deux fois moins d’ouvriers, la durée double.'),
    N('Calculer le nombre d’ouvriers nécessaire pour finir en 3 jours.', (n * j) / 3, `{${n * j}|3} = ${(n * j) / 3}`)
  ];
});
PLUS('equations', 2, () => {
  const a = R(3, 5), b = R(2, 6), x = R(2, 7), c = pick([1, 2]), d = a * (x + b) - c * x;
  return [
    `On veut résoudre l’équation ${a}(_x + ${b}) = ${c === 1 ? '' : c}_x + ${d}.`,
    X('Développer le premier membre.', (f) => [`${f(a)}_x + ${f(a * b)}`], `${a} × ${b} = ${a * b}`),
    X('Terminer la résolution.', (f) => [`${f(a - c)}_x = ${f(d - a * b)}`, `_x = ${f(x)}`], `On enlève ${c === 1 ? '' : c}_x et ${a * b} aux deux membres, puis on divise par ${a - c}.`),
    N('Calculer la valeur commune des deux membres pour cette solution.', a * (x + b), `${a} × ${x + b} = ${a * (x + b)}`)
  ];
});
PLUS('equations', 3, () => {
  const x = R(8, 14), k = R(3, 6), m = 2 * k;
  const age = 3 * x;
  return [
    `Une mère a trois fois l’âge de sa fille. Dans ${m} ans, elle aura ${age + m} ans et sa fille aura ${x + m} ans. On note _x l’âge actuel de la fille.`,
    X('Écrire les âges actuels.', (f) => [`Fille : ${f(x)} ans`, `Mère : ${f(age)} ans`], `${x + m} − ${m} = ${x} et 3 × ${x} = ${age}`),
    C('On cherche dans combien d’années _t la mère aura le double de l’âge de sa fille. Quelle équation convient ?', `${age} + _t = 2(${x} + _t)`, [`${age} + _t = 2 × ${x} + _t`, `2(${age} + _t) = ${x} + _t`, `${age} = 2(${x} + _t)`], 'Les deux âges augmentent de _t années.'),
    N('Résoudre cette équation.', x, `${age} + _t = ${2 * x} + 2_t, donc _t = ${age} − ${2 * x} = ${x}.`)
  ];
});
PLUS('c_racine', 2, () => {
  const a = R(5, 12), n = a * a;
  return [
    `Une table carrée a une aire de ${n} dm².`,
    N('Calculer son côté, en décimètres.', a, `√${n} = ${a}`),
    N('Calculer la longueur de la bordure, en décimètres.', 4 * a, `4 × ${a} = ${4 * a}`),
    N(`Une autre table carrée a une aire 4 fois plus grande. Calculer son côté, en décimètres.`, 2 * a, `√${4 * n} = ${2 * a}`),
    C('Quel nombre est un entier ?', '√169', ['√160', '√200', '√90'], '13 × 13 = 169')
  ];
});
PLUS('c_racine', 3, () => {
  const a = pick([2, 3, 5]), k = pick([3, 4, 6]);
  return [
    `On étudie le nombre √${k * k * a}.`,
    N(`Calculer (√${k * k * a})^{2}.`, k * k * a, 'Élever au carré annule la racine carrée.'),
    N(`Calculer (${k} × √${a})^{2}.`, k * k * a, `${k}^{2} × ${a} = ${k * k} × ${a} = ${k * k * a}`),
    C('Que peut-on en déduire ?', `√${k * k * a} = ${k} × √${a}`, [`√${k * k * a} = ${k * k} × √${a}`, `√${k * k * a} = ${k} + √${a}`, `√${k * k * a} = ${nf((k * k * a) / 2)}`], 'Ce sont deux nombres positifs qui ont le même carré.'),
    N('Donner une valeur approchée de ce nombre, au dixième.', rnd(Math.sqrt(k * k * a), 1), `${nf(rnd(Math.sqrt(k * k * a), 1))} × ${nf(rnd(Math.sqrt(k * k * a), 1))} ≈ ${nf(rnd(rnd(Math.sqrt(k * k * a), 1) ** 2, 1))}`)
  ];
});
const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]];
PLUS('pythagore', 2, () => {
  const [a, b, c] = pick(TRI);
  return [
    `Un losange a des diagonales de ${2 * a} cm et ${2 * b} cm. Elles se coupent en leur milieu, à angle droit.`,
    X('Donner les côtés de l’angle droit d’un des quatre triangles, du plus petit au plus grand.', (f) => [`${f(a)} cm`, `${f(b)} cm`], `{${2 * a}|2} = ${a} et {${2 * b}|2} = ${b}`),
    N('Calculer le côté du losange, en centimètres.', c, `${a}^{2} + ${b}^{2} = ${a * a} + ${b * b} = ${c * c}, et √${c * c} = ${c}.`),
    N('Calculer le périmètre du losange, en centimètres.', 4 * c, `4 × ${c} = ${4 * c}`)
  ];
});
PLUS('pythagore', 3, () => {
  const h = pick([12, 24]), [a, b] = h === 12 ? [5, 9] : [7, 10], p = h === 12 ? 13 : 25, q = h === 12 ? 15 : 26;
  return [
    `Dans un triangle ABC, la hauteur [AH] mesure ${h} cm. Le point H est sur [BC]. On donne AB = ${p} cm et AC = ${q} cm.`,
    X('Calculer les deux parties du côté [BC].', (f) => [`BH = ${f(a)} cm`, `HC = ${f(b)} cm`], `${p}^{2} − ${h}^{2} = ${a * a} et ${q}^{2} − ${h}^{2} = ${b * b}`),
    N('Calculer BC, en centimètres.', a + b, `H est entre B et C : ${a} + ${b} = ${a + b}.`),
    N('Calculer l’aire du triangle ABC, en cm².', ((a + b) * h) / 2, `{${a + b} × ${h}|2} = ${((a + b) * h) / 2}`),
    C('Le triangle ABC est-il rectangle en A ?', `Non, car ${p}² + ${q}² n’est pas égal à ${a + b}²`, ['Oui, car il a une hauteur', `Oui, car ${p} + ${q} est plus grand que ${a + b}`, 'On ne peut pas le savoir'], `${p * p} + ${q * q} = ${p * p + q * q} et ${a + b}^{2} = ${(a + b) ** 2}`)
  ];
});
PLUS('l_pythrec', 2, () => {
  const [a, b, c] = pick(TRI), k = pick([0.1, 0.5]);
  const A = rnd(a * k, 1), B = rnd(b * k, 1), D = rnd(c * k, 1);
  return [
    `Un triangle a des côtés de ${nf(A)} m, ${nf(B)} m et ${nf(D)} m.`,
    C('Quel côté doit être seul dans la comparaison des carrés ?', `${nf(D)} m`, [`${nf(A)} m`, `${nf(B)} m`, 'N’importe lequel'], 'On compare toujours le carré du plus grand côté à la somme des carrés des deux autres.'),
    X('Calculer.', (f) => [`${nf(D)}^{2} = ${f(rnd(D * D, 2))}`, `${nf(A)}^{2} + ${nf(B)}^{2} = ${f(rnd(D * D, 2))}`], `${nf(rnd(A * A, 2))} + ${nf(rnd(B * B, 2))} = ${nf(rnd(D * D, 2))}`),
    C('Quelle propriété permet de conclure ?', 'La réciproque du théorème de Pythagore', ['Le théorème de Pythagore', 'L’inégalité triangulaire', 'La somme des angles'], 'L’égalité est vraie : elle prouve que le triangle est rectangle.')
  ];
});
PLUS('l_pythrec', 2, () => {
  const [a, b, c] = pick(TRI.slice(0, 4));
  return [
    `ABCD est un parallélogramme avec AB = ${b} cm, BC = ${a} cm et AC = ${c} cm.`,
    X('Comparer les carrés dans le triangle ABC.', (f) => [`AC^{2} = ${f(c * c)}`, `AB^{2} + BC^{2} = ${f(a * a + b * b)}`], `${b * b} + ${a * a} = ${c * c}`),
    C('Que peut-on dire de ABCD ?', 'C’est un rectangle', ['C’est un losange', 'C’est un carré', 'C’est un parallélogramme quelconque'], 'Un parallélogramme qui a un angle droit est un rectangle.'),
    N('Calculer BD, en centimètres.', c, 'Les diagonales d’un rectangle ont la même longueur.'),
    N('Calculer l’aire de ABCD, en cm².', a * b, `${b} × ${a} = ${a * b}`)
  ];
});
PLUS('l_pythrec', 3, () => {
  const [a, b, c] = pick([[6, 8, 10], [9, 12, 15], [5, 12, 13]]), e = pick([1, 2]);
  return [
    `Un triangle a deux côtés de ${a} cm et ${b} cm. On choisit la longueur du troisième côté, qui est le plus grand.`,
    N('Calculer la longueur qui rend le triangle rectangle, en centimètres.', c, `${a * a} + ${b * b} = ${c * c}, et √${c * c} = ${c}.`),
    X(`On prend ${c + e} cm. Comparer les carrés.`, (f) => [`${c + e}^{2} = ${f((c + e) ** 2)}`, `${a}^{2} + ${b}^{2} = ${f(c * c)}`], `${a * a} + ${b * b} = ${c * c}`),
    C('Comment est alors l’angle opposé au plus grand côté ?', 'Obtus', ['Aigu', 'Droit', 'Plat'], 'Le plus grand côté est plus long que dans le cas de l’angle droit : l’angle s’est ouvert.'),
    C('Quelle longueur est impossible pour le troisième côté ?', `${a + b + 1} cm`, [`${c + 1} cm`, `${c} cm`, `${b + 1} cm`], `Un côté est toujours plus petit que la somme des deux autres, ${a + b} cm.`)
  ];
});
PLUS('l_pythrec', 3, () => {
  const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), d = pick([2, 3]);
  return [
    br(`ABCD est un quadrilatère avec AB = ${a * d} cm, BC = ${b * d} cm et AC = ${c * d} cm.`, `Le triangle ACD est rectangle en A, avec AD = ${a * d} cm.`),
    X('Étudier le triangle ABC.', (f) => [`AC^{2} = ${f((c * d) ** 2)}`, `AB^{2} + BC^{2} = ${f((a * d) ** 2 + (b * d) ** 2)}`, `Le triangle est rectangle en ${f.s('B', ['A', 'B', 'C'])}.`], 'L’angle droit est opposé au plus grand côté.'),
    N('Calculer l’aire du quadrilatère, en cm².', (a * b * d * d) / 2 + (a * c * d * d) / 2, `{${a * d} × ${b * d}|2} + {${a * d} × ${c * d}|2} = ${(a * b * d * d) / 2} + ${nf((a * c * d * d) / 2)} = ${nf((a * b * d * d) / 2 + (a * c * d * d) / 2)}`),
    C('Quelle égalité est vraie dans le triangle ACD ?', 'CD² = AC² + AD²', ['AC² = CD² + AD²', 'AD² = AC² + CD²', 'CD = AC + AD'], 'Le triangle ACD est rectangle en A : l’hypoténuse est [CD].')
  ];
});
PLUS('b_cos', 2, () => {
  const a = R(4, 8), h = R(10, 14), ang = Math.round(Math.acos(a / h) / rad);
  return [
    `Un triangle DEF est rectangle en E. On donne DE = ${a} cm et DF = ${h} cm.`,
    X('Écrire le cosinus de l’angle D.', (f) => [`cos(D) = {${f(a)}|${f(h)}}`], 'C’est le côté adjacent à D sur l’hypoténuse.'),
    N('Calculer l’angle D, en degrés. Arrondir à l’unité.', ang, `On cherche l’angle dont le cosinus est {${a}|${h}} ≈ ${nf(rnd(a / h, 3))}.`),
    N('En déduire l’angle F, en degrés, à partir du résultat arrondi.', 90 - ang, `90 − ${ang} = ${90 - ang}`),
    C('Entre quels nombres se trouve toujours le cosinus d’un angle aigu ?', 'Entre 0 et 1', ['Entre 0 et 90', 'Entre 1 et 2', 'Entre −1 et 0'], 'Le côté adjacent est plus court que l’hypoténuse.')
  ];
});
PLUS('b_cos', 2, () => {
  const d = R(5, 12), x = pick([25, 35, 50, 55]), h = d / Math.cos(x * rad), H = rnd(h, 1);
  return [
    `Un câble est tendu entre le sommet d’un mât et le sol. Il touche le sol à ${d} m du pied du mât et fait un angle de ${x}° avec le sol.`,
    C('Que représente le câble dans le triangle rectangle ?', 'L’hypoténuse', ['Le côté adjacent à l’angle', 'Le côté opposé à l’angle', 'La hauteur'], 'Il est opposé à l’angle droit formé par le mât et le sol.'),
    N('Calculer la longueur du câble, en mètres. Arrondir au dixième.', H, `{${d}|cos(${x}°)} ≈ ${nf(H)}`),
    C('Comment vérifier rapidement ce résultat ?', `La longueur doit dépasser ${d} m`, [`La longueur doit être plus petite que ${d} m`, `La longueur doit être égale à ${x} m`, 'La longueur doit être un nombre entier'], 'L’hypoténuse est le plus grand côté.')
  ];
});
PLUS('b_cos', 3, () => {
  const h = pick([10, 20]), x = pick([30, 40, 50]), b = rnd(h * Math.cos(x * rad), 1), t = rnd(Math.sqrt(h * h - b * b), 1);
  return [
    `Un triangle ABC est isocèle en A, avec AB = AC = ${h} cm. Ses angles à la base mesurent ${x}°. La hauteur [AH] coupe [BC] en H.`,
    N('Calculer BH, en centimètres. Arrondir au dixième.', b, `${h} × cos(${x}°) ≈ ${nf(b)}`),
    N('Calculer BC, à partir du résultat arrondi, en centimètres.', rnd(2 * b, 1), `Dans un triangle isocèle, H est le milieu de [BC] : 2 × ${nf(b)} = ${nf(rnd(2 * b, 1))}.`),
    N('Calculer AH avec le théorème de Pythagore, à partir du résultat arrondi. Arrondir au dixième.', t, `${h}^{2} − ${nf(b)}^{2} = ${h * h} − ${nf(rnd(b * b, 2))} = ${nf(rnd(h * h - b * b, 2))}, et sa racine carrée est environ ${nf(t)}.`)
  ];
});
PLUS('b_cos', 3, () => {
  const p = pick([400, 600, 800]), x = pick([10, 15, 20]), d = Math.round(p * Math.cos(x * rad));
  return [
    `Un sentier rectiligne de ${p} m monte avec un angle de ${x}° par rapport à l’horizontale. Sur une carte à l’échelle {1|10 000}, on voit seulement la distance horizontale.`,
    N('Calculer la distance horizontale, en mètres. Arrondir à l’unité.', d, `${p} × cos(${x}°) ≈ ${d}`),
    N('Calculer la longueur du trait sur la carte, en centimètres. Arrondir au dixième.', rnd(d / 100, 1), `1 cm représente 10 000 cm, soit 100 m : {${d}|100} ≈ ${nf(rnd(d / 100, 1))}.`),
    N('Calculer l’écart entre la longueur du sentier et la distance horizontale, en mètres.', p - d, `${p} − ${d} = ${p - d}`),
    C('Que devient cet écart si la pente est plus forte ?', 'Il augmente', ['Il diminue', 'Il ne change pas', 'Il devient nul'], 'Quand l’angle augmente, son cosinus diminue.')
  ];
});
PLUS('c_egaux', 2, () => {
  const a = R(4, 6), b = R(7, 9), c = R(5, 8);
  return [
    br('On compare trois triangles.', `• ABC : AB = ${a} cm, BC = ${b} cm, AC = ${c + 1} cm`, `• DEF : DE = ${b} cm, EF = ${c + 1} cm, DF = ${a} cm`, '• GHI : mêmes angles que ABC, mais GH est deux fois plus long que AB'),
    C('Quel triangle est égal à ABC ?', 'DEF seulement', ['GHI seulement', 'DEF et GHI', 'Aucun'], 'Les trois côtés de DEF ont les mêmes longueurs que ceux de ABC.'),
    X('Trouver le sommet de DEF qui correspond à B.', (f) => [f.s('D', ['D', 'E', 'F'])], `B est commun aux côtés de ${a} cm et ${b} cm. Dans DEF, c’est D.`),
    N('Calculer le périmètre du triangle GHI, en centimètres.', 2 * (a + b + c + 1), `Ses côtés sont deux fois plus longs : 2 × ${a + b + c + 1} = ${2 * (a + b + c + 1)}.`)
  ];
});
PLUS('c_egaux', 3, () => {
  const x = R(35, 55), a = R(5, 9);
  return [
    br('ABC est un triangle isocèle en A. M est le milieu de [BC].', `On donne BC = ${2 * a} cm et l’angle B mesure ${x}°.`),
    X('Comparer les triangles ABM et ACM.', (f) => [`AB = ${f.s('AC', ['AC', 'AM', 'BC'])}`, `BM = ${f(a)} cm`, `CM = ${f(a)} cm`], 'M est le milieu de [BC] et le triangle est isocèle en A.'),
    C('Pourquoi ces deux triangles sont-ils égaux ?', 'Leurs trois côtés ont les mêmes longueurs', ['Ils ont seulement les mêmes angles', 'Ils ont le même périmètre', 'Ils ont un angle droit'], 'Le côté [AM] est commun aux deux triangles.'),
    N('Calculer l’angle AMB, en degrés.', 90, 'Les angles AMB et AMC sont égaux et leur somme est 180°.'),
    N('Calculer l’angle BAM, en degrés.', 90 - x, `180 − 90 − ${x} = ${90 - x}`)
  ];
});
PLUS('b_thales', 2, () => {
  const a = R(2, 4), k = pick([2, 2.5, 3]), m = R(3, 6) * 2, n = R(4, 8);
  return [
    `Dans un triangle ABC, M est sur [AB], N est sur [AC] et (MN) est parallèle à (BC). On donne AM = ${a} cm, AB = ${nf(a * k)} cm, MN = ${m} cm et AC = ${nf(n * k)} cm.`,
    X('Calculer le coefficient de réduction.', (f) => [`{AM|AB} = {${f(a)}|${f(a * k)}}`], 'On divise une longueur du petit triangle par la longueur correspondante du grand.'),
    X('Calculer les longueurs manquantes.', (f) => [`BC = ${f(m * k)} cm`, `AN = ${f(n)} cm`], `${m} × ${nf(k)} = ${nf(m * k)} et {${nf(n * k)}|${nf(k)}} = ${n}`),
    N('Calculer NC, en centimètres.', n * k - n, `${nf(n * k)} − ${n} = ${nf(n * k - n)}`)
  ];
});
PLUS('b_thales', 2, () => {
  const a = R(3, 6), b = R(2, 5), c = R(6, 10), t = rnd((c * (a + b)) / a, 1), ex = (c * (a + b)) / a;
  return [
    `Dans un triangle ABC, M est sur [AB] et N est sur [AC], avec (MN) parallèle à (BC). On donne AM = ${a} cm, MB = ${b} cm et MN = ${c} cm.`,
    N('Calculer AB, en centimètres.', a + b, `M est entre A et B : ${a} + ${b} = ${a + b}.`),
    C('Quelle égalité faut-il utiliser ?', '{AM|AB} = {MN|BC}', ['{AM|MB} = {MN|BC}', '{AB|AM} = {MN|BC}', '{MB|AB} = {MN|BC}'], 'Les longueurs partent toutes du sommet A, et le petit triangle est toujours au numérateur.'),
    N('Calculer BC, en centimètres. Arrondir au dixième si besoin.', t, `{${c} × ${a + b}|${a}} ${ap(ex, t)} ${nf(t)}`)
  ];
});
PLUS('b_thales', 3, () => {
  const h = pick([1.5, 1.6, 1.8]), d = pick([2, 3]), k = R(4, 7);
  return [
    `Une personne de ${nf(h)} m se place devant un lampadaire. Son ombre mesure ${d} m. Elle est à ${d * (k - 1)} m du pied du lampadaire. Le sol est horizontal.`,
    N('Calculer la distance entre le pied du lampadaire et l’extrémité de l’ombre, en mètres.', d * k, `${d * (k - 1)} + ${d} = ${d * k}`),
    N('Calculer la hauteur du lampadaire, en mètres.', rnd(h * k, 2), `Le coefficient est {${d * k}|${d}} = ${k}, et ${nf(h)} × ${k} = ${nf(rnd(h * k, 2))}.`),
    C('La personne s’approche du lampadaire. Que devient son ombre ?', 'Elle raccourcit', ['Elle s’allonge', 'Elle ne change pas', 'Elle double'], 'Le rayon de lumière devient plus vertical.'),
    C('Quelle hypothèse permet d’utiliser le théorème de Thalès ?', 'La personne et le lampadaire sont parallèles', ['L’ombre est plus longue que la personne', 'Le sol mesure plus de 5 m', 'Le lampadaire est plus haut que la personne'], 'Ils sont tous les deux perpendiculaires au sol.')
  ];
});
PLUS('b_thales', 3, () => {
  const a = R(3, 5), k = pick([3, 4]), A = pick([12, 20, 30]);
  return [
    `Dans un triangle ABC, M est sur [AB] et N est sur [AC], avec (MN) parallèle à (BC). On donne AB = ${a * k} cm et AM = ${a} cm. L’aire du triangle AMN est ${A} cm².`,
    N('Par quel nombre les longueurs sont-elles multipliées du petit au grand triangle ?', k, `{${a * k}|${a}} = ${k}`),
    N('Par quel nombre l’aire est-elle multipliée ?', k * k, `${k}^{2} = ${k * k}`),
    N('Calculer l’aire du triangle ABC, en cm².', A * k * k, `${A} × ${k * k} = ${A * k * k}`),
    N('Calculer l’aire du quadrilatère BMNC, en cm².', A * (k * k - 1), `${A * k * k} − ${A} = ${A * (k * k - 1)}`)
  ];
});
PLUS('n_agr', 2, () => {
  const k = pick([2, 3, 5]), P = R(8, 15), A = R(4, 9);
  return [
    `Une figure a un périmètre de ${P} cm et une aire de ${A} cm². On l’agrandit avec le coefficient ${k}.`,
    X('Calculer les nouvelles mesures.', (f) => [`Périmètre : ${f(k * P)} cm`, `Aire : ${f(k * k * A)} cm²`], `On multiplie le périmètre par ${k} et l’aire par ${k}^{2} = ${k * k}.`),
    X('On veut revenir à la figure de départ. Donner le coefficient.', (f) => [f.fr(1, k)], 'C’est l’inverse du coefficient d’agrandissement.'),
    C('Qu’est-ce qui ne change pas dans un agrandissement ?', 'Les angles', ['Les longueurs', 'Les aires', 'Les périmètres'], 'La forme est conservée.')
  ];
});
PLUS('n_agr', 2, () => {
  const e = pick([20, 50]), L = R(2, 4) * e / 10;
  return [
    `Une voiture miniature est à l’échelle {1|${e}}. La vraie voiture mesure ${nf(L)} m de long et son réservoir contient 40 L.`,
    N('Calculer la longueur de la miniature, en centimètres.', rnd((L * 100) / e, 1), `{${nf(L * 100)}|${e}} = ${nf(rnd((L * 100) / e, 1))}`),
    N('Le pare-brise de la miniature a une aire de 4 cm². Calculer l’aire réelle, en m².', (4 * e * e) / 10000, `4 × ${e}^{2} = ${nf(4 * e * e)} cm²`),
    N('Calculer le volume d’un réservoir à l’échelle de la miniature, en cm³.', 40000 / e ** 3, `40 L = 40 000 cm³ et {40 000|${e}^{3}} = ${nf(40000 / e ** 3)}`)
  ];
});
PLUS('n_agr', 3, () => {
  const k = pick([1.2, 1.5, 1.1]);
  return [
    `Un fabricant augmente toutes les dimensions d’une boîte en multipliant par ${nf(k)}.`,
    X('Calculer les coefficients.', (f) => [`Pour l’aire : ${f(rnd(k * k, 3))}`, `Pour le volume : ${f(rnd(k ** 3, 3))}`], `${nf(k)}^{2} = ${nf(rnd(k * k, 3))} et ${nf(k)}^{3} = ${nf(rnd(k ** 3, 3))}`),
    N('Calculer l’augmentation du volume, en pourcentage.', rnd((k ** 3 - 1) * 100, 1), `${nf(rnd(k ** 3, 3))} − 1 = ${nf(rnd(k ** 3 - 1, 3))}`),
    C('Le carton est payé selon sa surface et le contenu selon son volume. Quelle dépense augmente le plus vite ?', 'Celle du contenu', ['Celle du carton', 'Les deux augmentent autant', 'Aucune n’augmente'], 'Le coefficient du volume est plus grand que celui de l’aire.')
  ];
});
PLUS('n_agr', 3, () => {
  const k = pick([2, 3, 4]), v = R(5, 12);
  return [
    `Deux récipients ont la même forme. Le petit contient ${v} cL et le grand ${v * k ** 3} cL. Le petit a une hauteur de 10 cm.`,
    N('Par quel nombre le volume est-il multiplié ?', k ** 3, `{${v * k ** 3}|${v}} = ${k ** 3}`),
    N('En déduire le coefficient d’agrandissement des longueurs.', k, `${k}^{3} = ${k ** 3}`),
    N('Calculer la hauteur du grand récipient, en centimètres.', 10 * k, `10 × ${k} = ${10 * k}`),
    N('Il faut 2 g de vernis pour recouvrir le petit. Calculer la masse pour le grand, en grammes.', 2 * k * k, `L’aire est multipliée par ${k}^{2} = ${k * k} : 2 × ${k * k} = ${2 * k * k}.`)
  ];
});
PLUS('vitesse', 2, () => {
  const v = pick([60, 80, 90]), d = pick([30, 45, 120]), t = (d / v) * 60;
  return [
    `Un train roule à ${v} km/h. Il doit parcourir ${d} km et part à 8 h 30.`,
    N('Calculer la durée du trajet, en minutes.', t, `{${d}|${v}} × 60 = ${nf(t)}`),
    X('Donner l’heure d’arrivée.', (f) => [`${f(Math.floor((510 + t) / 60))} h ${f((510 + t) % 60)}`], `On ajoute ${nf(t)} minutes à 8 h 30.`),
    N('Il doit finalement arriver 10 minutes plus tôt. Calculer la durée disponible, en minutes.', t - 10, `${nf(t)} − 10 = ${nf(t - 10)}`)
  ];
});
PLUS('vitesse', 3, () => {
  const a = pick([60, 80]), b = pick([40, 50]), D = (a + b) * pick([2, 3]);
  return [
    `Deux véhicules partent en même temps de deux villes distantes de ${D} km, l’un vers l’autre. Ils roulent à ${a} km/h et ${b} km/h.`,
    N('Calculer la distance gagnée en une heure sur l’écart entre eux, en kilomètres.', a + b, `${a} + ${b} = ${a + b}`),
    N('Calculer la durée avant leur rencontre, en heures.', D / (a + b), `{${D}|${a + b}} = ${D / (a + b)}`),
    N('Calculer la distance parcourue par le plus rapide, en kilomètres.', (a * D) / (a + b), `${a} × ${D / (a + b)} = ${(a * D) / (a + b)}`),
    N(`Convertir ${a} km/h en m/s. Arrondir au dixième.`, rnd(a / 3.6, 1), `{${a}|3,6} ≈ ${nf(rnd(a / 3.6, 1))}`)
  ];
});
PLUS('c_compo', 2, () => {
  const q = pick([12, 15, 18]), m = pick([5, 10]);
  return [
    `Un robinet a un débit de ${q} L/min. Une douche dure ${m} minutes.`,
    N('Calculer le volume d’eau utilisé, en litres.', q * m, `${q} × ${m} = ${q * m}`),
    N('Convertir le débit en litres par heure.', q * 60, `${q} × 60 = ${q * 60}`),
    N('1 m³ d’eau coûte 4 €. Calculer le coût de la douche, en euros.', rnd((q * m * 4) / 1000, 3), `{${q * m}|1 000} × 4 = ${nf(rnd((q * m * 4) / 1000, 3))}`),
    C('De quel type de grandeur s’agit-il pour un débit ?', 'Une grandeur quotient', ['Une grandeur produit', 'Une longueur', 'Une durée'], 'On divise un volume par une durée.')
  ];
});
PLUS('c_compo', 3, () => {
  const V = pick([20, 50, 80]), ro = pick([2.7, 0.8, 7.9]), nom = ro === 2.7 ? 'en aluminium' : ro === 0.8 ? 'en bois de chêne' : 'en fer';
  return [
    `Une pièce ${nom} a une masse volumique de ${nf(ro)} g/cm³. Son volume est ${V} cm³.`,
    N('Calculer sa masse, en grammes.', rnd(V * ro, 1), `${V} × ${nf(ro)} = ${nf(rnd(V * ro, 1))}`),
    C('L’eau a une masse volumique de 1 g/cm³. Que fait la pièce dans l’eau ?', ro < 1 ? 'Elle flotte' : 'Elle coule', [ro < 1 ? 'Elle coule' : 'Elle flotte', 'Elle reste immobile au milieu dans tous les cas'], `On compare ${nf(ro)} et 1.`),
    N('Exprimer cette masse volumique en kg/m³.', ro * 1000, `1 g/cm³ = 1 000 kg/m³ : ${nf(ro)} × 1 000 = ${nf(ro * 1000)}.`),
    N('Calculer la masse d’un cube du même matériau de 10 cm d’arête, en kilogrammes.', ro, `Son volume est 1 000 cm³, et sa masse ${nf(ro * 1000)} g.`)
  ];
});
PLUS('n_ratio', 2, () => {
  const [a, b] = pick([[2, 3], [3, 5], [1, 4], [3, 7]]), u = R(6, 15);
  return [
    `Deux personnes se partagent ${(a + b) * u} € dans le ratio ${a} : ${b}.`,
    N('Calculer la valeur d’une part, en euros.', u, `{${(a + b) * u}|${a} + ${b}} = ${u}`),
    X('Calculer les deux sommes.', (f) => [`Première personne : ${f(a * u)} €`, `Seconde personne : ${f(b * u)} €`], `${a} × ${u} = ${a * u} et ${b} × ${u} = ${b * u}`),
    X('Écrire la fraction du total reçue par la première personne.', (f) => [f.fr(a, a + b)], `Elle reçoit ${a} parts sur ${a + b}.`),
    C('Quel ratio est égal à celui de l’énoncé ?', `${2 * a} : ${2 * b}`, [`${a + 1} : ${b + 1}`, `${b} : ${a}`, `${a} : ${a + b}`], 'On multiplie les deux nombres par 2.')
  ];
});
PLUS('n_ratio', 2, () => {
  const u = R(8, 15);
  return [
    `Dans un club, le nombre de filles et le nombre de garçons sont dans le ratio 4 : 3. Il y a ${u} filles de plus que de garçons.`,
    N('À combien de parts correspond cet écart ?', 1, '4 − 3 = 1'),
    X('Calculer les effectifs.', (f) => [`Filles : ${f(4 * u)}`, `Garçons : ${f(3 * u)}`], `Une part correspond à ${u} personnes.`),
    N('Calculer l’effectif total du club.', 7 * u, `4 × ${u} + 3 × ${u} = ${7 * u}`)
  ];
});
PLUS('n_ratio', 3, () => {
  const u = pick([50, 75, 100]);
  return [
    `Un béton est fait de ciment, de sable et de gravier dans le ratio 2 : 3 : 5. On dispose de ${4 * u} kg de ciment et de ${5 * u} kg de sable.`,
    X('Calculer la valeur d’une part selon chaque matière.', (f) => [`Avec le ciment : ${f(2 * u)} kg`, `Avec le sable : ${f(rnd((5 * u) / 3, 1))} kg, arrondi au dixième`], `{${4 * u}|2} = ${2 * u} et {${5 * u}|3} ≈ ${nf(rnd((5 * u) / 3, 1))}`),
    C('Quelle matière limite la quantité de béton ?', 'Le sable', ['Le ciment', 'Le gravier', 'Aucune'], 'C’est elle qui donne la plus petite valeur d’une part.'),
    N(`On choisit des parts de ${u} kg. Calculer la masse totale de béton, en kilogrammes.`, 10 * u, `2 + 3 + 5 = 10 parts, et 10 × ${u} = ${10 * u}.`),
    N('Calculer le pourcentage de gravier dans le béton.', 50, '{5|10} = 50 %')
  ];
});
PLUS('n_ratio', 3, () => {
  const k = R(3, 7);
  return [
    br('Trois nombres _a, _b et _c vérifient :', '• _a et _b sont dans le ratio 2 : 3', '• _b et _c sont dans le ratio 6 : 5', `• _b = ${6 * k}`),
    N('Calculer _a.', 4 * k, `{${6 * k}|3} = ${2 * k} et 2 × ${2 * k} = ${4 * k}`),
    N('Calculer _c.', 5 * k, `{${6 * k}|6} = ${k} et 5 × ${k} = ${5 * k}`),
    C('Dans quel ratio sont les trois nombres _a, _b et _c ?', '4 : 6 : 5', ['2 : 3 : 5', '2 : 6 : 5', '4 : 3 : 5'], 'On écrit 2 : 3 sous la forme 4 : 6 pour que _b soit le même.')
  ];
});
PLUS('n_pyram', 2, () => {
  const a = R(3, 6), h = R(3, 5) * 3, V = (a * a * h) / 3;
  return [
    `Un cube et une pyramide ont la même base carrée de ${a} cm de côté. La hauteur de la pyramide est ${h} cm.`,
    X('Calculer les volumes.', (f) => [`Cube : ${f(a ** 3)} cm³`, `Pyramide : ${f(V)} cm³`], `${a}^{3} = ${a ** 3} et {${a * a} × ${h}|3} = ${V}`),
    N('Calculer la hauteur que devrait avoir la pyramide pour avoir le même volume que le cube, en centimètres.', 3 * a, `Elle doit être trois fois plus haute que le cube : 3 × ${a} = ${3 * a}.`),
    C(`Une personne trouve ${3 * V} cm³ pour la pyramide. Quelle est son erreur ?`, 'Elle a oublié de diviser par 3', ['Elle a oublié la hauteur', 'Elle a pris le périmètre de la base', 'Elle a divisé deux fois par 3'], `${a * a} × ${h} = ${3 * V}`)
  ];
});
PLUS('n_pyram', 2, () => {
  const r = pick([3, 6]);
  const H = r === 6 ? 8 : 4, G = r === 6 ? 10 : 5;
  return [
    `Un cône a un rayon de ${r} cm. La distance entre son sommet et un point du bord de la base est ${G} cm.`,
    N('Calculer la hauteur du cône avec le théorème de Pythagore, en centimètres.', H, `${G}^{2} − ${r}^{2} = ${G * G - r * r}, et √${H * H} = ${H}.`),
    X('Calculer le volume exact.', (f) => [`${f((r * r * H) / 3)}π cm³`], `{1|3} × π × ${r}^{2} × ${H}`),
    N('Arrondir ce volume à l’unité, en cm³.', Math.round((Math.PI * r * r * H) / 3), `${(r * r * H) / 3} × π ≈ ${Math.round((Math.PI * r * r * H) / 3)}`)
  ];
});
PLUS('n_pyram', 3, () => {
  const r = pick([3, 6]), h = pick([10, 15]), q = pick([2, 3]);
  const v = (r * r * h) / 3;
  return [
    `Un sablier est formé de deux cônes identiques de rayon ${r} cm et de hauteur ${h} cm. Le sable remplit un cône et s’écoule à raison de ${q} cm³ par seconde.`,
    X('Calculer le volume exact d’un cône.', (f) => [`${f(v)}π cm³`], `{1|3} × π × ${r}^{2} × ${h}`),
    N('Arrondir ce volume à l’unité, en cm³.', Math.round(Math.PI * v), `${v} × π ≈ ${Math.round(Math.PI * v)}`),
    N('Calculer la durée d’écoulement, en secondes, à partir du résultat arrondi. Arrondir à l’unité.', Math.round(Math.round(Math.PI * v) / q), `{${Math.round(Math.PI * v)}|${q}} ${ap(Math.round(Math.PI * v) / q, Math.round(Math.round(Math.PI * v) / q))} ${Math.round(Math.round(Math.PI * v) / q)}`),
    C('À mi-hauteur, quelle part du cône est remplie par le sable restant ?', '{1|8}', ['{1|2}', '{1|4}', '{1|3}'], 'Le petit cône est une réduction de coefficient {1|2}, et {1|2} × {1|2} × {1|2} = {1|8}.')
  ];
});
PLUS('n_pyram', 3, () => {
  const a = pick([6, 9, 12]), h = R(4, 8);
  return [
    `Une pyramide a un volume de ${(a * a * h) / 3} cm³ et une base carrée de ${a} cm de côté.`,
    N('Calculer l’aire de la base, en cm².', a * a, `${a} × ${a} = ${a * a}`),
    N('Calculer la hauteur, en centimètres.', h, `{3 × ${(a * a * h) / 3}|${a * a}} = ${h}`),
    N('On double le côté de la base sans changer la hauteur. Calculer le nouveau volume, en cm³.', (4 * a * a * h) / 3, `L’aire de la base est multipliée par 4 : 4 × ${(a * a * h) / 3} = ${(4 * a * a * h) / 3}.`)
  ];
});
PLUS('c_pave', 2, () => {
  const a = R(4, 7), b = R(2, 5), c = R(3, 6);
  return [
    `Un pavé droit est placé dans un repère de l’espace. Un sommet est l’origine O et ses dimensions sont ${a} (abscisses), ${b} (ordonnées) et ${c} (altitudes).`,
    X('Donner les coordonnées du sommet situé juste au-dessus de O.', (f) => [`(${f(0)} ; ${f(0)} ; ${f(c)})`], 'On monte sans se déplacer horizontalement.'),
    X('Donner les coordonnées du sommet opposé à O.', (f) => [`(${f(a)} ; ${f(b)} ; ${f(c)})`], 'On se déplace dans les trois directions.'),
    N(`Compter les sommets dont l’altitude est ${c}.`, 4, 'Ce sont les sommets de la face supérieure.'),
    N('Calculer le volume du pavé, en unités de volume.', a * b * c, `${a} × ${b} × ${c} = ${a * b * c}`)
  ];
});
PLUS('c_pave', 2, () => {
  const x = R(2, 5), y = R(2, 5), z = R(2, 5);
  return [
    `Dans un repère de l’espace, un drone est au point A(${x} ; ${y} ; ${z}). L’unité est le mètre.`,
    X('Donner la position du point situé au sol, juste sous le drone.', (f) => [`(${f(x)} ; ${f(y)} ; ${f(0)})`], 'Au sol, l’altitude est nulle.'),
    X(`Le drone vole jusqu’au point (${x} ; ${y + 4} ; ${z + 3}). Décrire ses déplacements.`, (f) => [`Ordonnée : +${f(4)} m`, `Altitude : +${f(3)} m`], 'L’abscisse ne change pas.'),
    N('Calculer la distance parcourue en ligne droite, en mètres.', 5, '4^{2} + 3^{2} = 25, et √25 = 5.')
  ];
});
PLUS('c_pave', 3, () => {
  const [a, b, d] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), h = R(3, 9);
  const D = rnd(Math.sqrt(d * d + h * h), 1);
  return [
    `Un pavé droit a un sommet à l’origine O et le sommet opposé en S(${a} ; ${b} ; ${h}). H est le point de la base situé sous S.`,
    X('Donner les coordonnées de H.', (f) => [`(${f(a)} ; ${f(b)} ; ${f(0)})`], 'H a la même abscisse et la même ordonnée que S.'),
    N('Calculer OH, en unités.', d, `${a}^{2} + ${b}^{2} = ${d * d}, et √${d * d} = ${d}.`),
    N('Calculer OS, en unités. Arrondir au dixième si besoin.', D, `${d}^{2} + ${h}^{2} = ${d * d + h * h}, et √${d * d + h * h} ${ap(Math.sqrt(d * d + h * h), D)} ${nf(D)}.`),
    C('Pourquoi peut-on utiliser le théorème de Pythagore dans le triangle OHS ?', 'L’arête [HS] est perpendiculaire à la base', ['O est l’origine du repère', 'OH est un nombre entier', 'Les trois dimensions sont différentes'], '(HS) est perpendiculaire à toutes les droites de la base qui passent par H.')
  ];
});
PLUS('c_pave', 3, () => {
  const n = R(3, 5);
  return [
    `Un cube de ${n} unités de côté a un sommet à l’origine et ses arêtes sur les axes du repère. On le remplit de petits cubes de côté 1.`,
    N('Calculer le nombre de petits cubes.', n ** 3, `${n}^{3} = ${n ** 3}`),
    X('Donner les coordonnées du centre du grand cube.', (f) => [`(${f(n / 2)} ; ${f(n / 2)} ; ${f(n / 2)})`], `{${n}|2} = ${nf(n / 2)}`),
    C(`Où se trouve le point (${n} ; 1 ; 1) ?`, 'Sur une face du grand cube', ['À l’intérieur du grand cube', 'Sur une arête du grand cube', 'À l’extérieur du grand cube'], `Une seule coordonnée est égale à ${n}, et les deux autres sont comprises entre 0 et ${n}.`)
  ];
});
PLUS('mediane', 2, () => {
  const b = R(8, 12), L = [b - 5, b - 2, b, b + 3, b + 4, b + 9, b + 15];
  return [
    `Une série compte sept valeurs : ${shuffle(L).join(' ; ')}.`,
    N('Calculer la médiane.', b + 3, `La série rangée est ${L.join(' ; ')}. La quatrième valeur partage la série en deux.`),
    N(`La valeur ${b + 15} était une erreur : il fallait écrire ${b + 5}. Calculer la nouvelle médiane.`, b + 3, 'La quatrième valeur de la série rangée n’a pas changé.'),
    N(`On ajoute la valeur ${b + 1} à la série. Calculer la nouvelle médiane.`, b + 2, `Il y a huit valeurs : les deux du milieu sont ${b + 1} et ${b + 3}, et leur moyenne est ${b + 2}.`)
  ];
});
PLUS('mediane', 2, () => {
  const e = [R(3, 5), R(5, 8), R(6, 9), R(2, 4)];
  if (2 * (e[0] + e[1]) === e[0] + e[1] + e[2] + e[3]) e[2] += 2;
  const n = e.reduce((x, y) => x + y, 0), m = Math.ceil(n / 2);
  const c = [e[0], e[0] + e[1], e[0] + e[1] + e[2], n], rang = (k: number): number => c.findIndex((z) => z >= k);
  const med = n % 2 ? rang(m) : (rang(n / 2) + rang(n / 2 + 1)) / 2;
  return [
    br(`On demande à ${n} familles leur nombre de vélos :`, ...e.map((z, k) => `• ${k} vélo${k > 1 ? 's' : ''} : ${z} familles`)),
    X('Calculer les effectifs cumulés croissants.', (f) => c.map((z, k) => `Jusqu’à ${k} vélo${k > 1 ? 's' : ''} : ${f(z)}`), 'On ajoute les effectifs, de gauche à droite.'),
    N('Trouver le nombre médian de vélos.', med, n % 2 ? `La médiane est la valeur de rang ${m}.` : `On prend la moyenne des valeurs de rangs ${n / 2} et ${n / 2 + 1}.`),
    C('Que signifie cette médiane ?', `Au moins la moitié des familles ont ${nf(med)} vélo${med >= 2 ? 's' : ''} ou moins`, ['Chaque famille possède ce nombre de vélos', 'C’est le nombre de vélos le plus fréquent dans tous les cas', 'La moitié des vélos appartient à une famille'], 'La médiane partage la série rangée en deux parties.')
  ];
});
PLUS('mediane', 3, () => {
  const m = R(10, 14), a = m - R(3, 5), b = m + R(4, 8);
  return [
    br('On cherche une série de cinq nombres rangés dans l’ordre croissant.', `Le plus petit est ${a} et le plus grand est ${b}.`, `La médiane est ${m}.`, `Le deuxième nombre est ${m - 1}.`, `La moyenne est ${m + 1}.`),
    N('Calculer la somme des cinq nombres.', 5 * (m + 1), `5 × ${m + 1} = ${5 * (m + 1)}`),
    N('Trouver le quatrième nombre.', 5 * (m + 1) - a - b - 2 * m + 1, `${5 * (m + 1)} − ${a} − ${m - 1} − ${m} − ${b} = ${5 * (m + 1) - a - b - 2 * m + 1}`),
    C('On augmente seulement le plus grand nombre. Quel indicateur change ?', 'La moyenne, mais pas la médiane', ['La médiane, mais pas la moyenne', 'Les deux', 'Aucun des deux'], 'La valeur du milieu reste la même, mais la somme augmente.')
  ];
});
PLUS('mediane', 3, () => {
  const a = R(9, 11), L = [a, a, a + 1, a + 1, a + 2], M = [a - 7, a - 2, a + 1, a + 5, a + 8];
  return [
    br('Deux joueurs comparent leurs points sur cinq matchs.', `Joueur A : ${shuffle(L).join(' ; ')}`, `Joueur B : ${shuffle(M).join(' ; ')}`),
    X('Calculer les médianes.', (f) => [`Joueur A : ${f(a + 1)}`, `Joueur B : ${f(a + 1)}`], 'On range chaque série, puis on prend la troisième valeur.'),
    X('Calculer les étendues.', (f) => [`Joueur A : ${f(2)}`, `Joueur B : ${f(15)}`], `${a + 2} − ${a} = 2 et ${a + 8} − ${a - 7} = 15`),
    C('Quel joueur choisir si l’on veut un résultat régulier ?', 'Le joueur A, car son étendue est plus petite', ['Le joueur B, car son étendue est plus grande', 'Le joueur B, car il a la meilleure médiane', 'L’un ou l’autre, car les médianes sont égales'], 'Une petite étendue montre des résultats proches les uns des autres.')
  ];
});
PLUS('mediane', 3, () => {
  const a = R(4, 7) * 5, L = [a, a + 5, a + 5, a + 10, a + 15, a + 20], g = a + 20 + 6 * pick([10, 15, 20]), S = L.reduce((x, y) => x + y, 0), S2 = S - (a + 20) + g;
  return [
    br('Six artisans indiquent leur tarif horaire, en euros :', shuffle(L).join(' ; ')),
    N('Calculer la médiane des tarifs, en euros.', a + 7.5, `La série rangée est ${L.join(' ; ')}. On prend la moyenne des deux valeurs du milieu : {${a + 5} + ${a + 10}|2} = ${nf(a + 7.5)}`),
    N(`L’artisan le plus cher passe à ${g} € de l’heure. De combien d’euros la moyenne augmente-t-elle ?`, (g - a - 20) / 6, `La somme augmente de ${g} − ${a + 20} = ${g - a - 20} €. On partage entre six tarifs : {${g - a - 20}|6} = ${(g - a - 20) / 6}`),
    C('Un client cherche le tarif habituel de ces six artisans. Quel indicateur choisir après ce changement ?', 'La médiane, car le tarif très élevé ne la change pas', ['La moyenne, car elle tient compte du tarif très élevé', 'Le plus grand tarif, car il est le plus récent', 'La somme des tarifs, car elle utilise toutes les valeurs'], `La médiane reste égale à ${nf(a + 7.5)} €. La moyenne passe de ${nf(S / 6, 2)} € à ${nf(S2 / 6, 2)} €.`)
  ];
});
PLUS('moy_pond', 2, () => {
  const a = R(2, 5), b = R(4, 8), c = 20 - a - b, x = [1, 2, 3];
  const T = a + 2 * b + 3 * c;
  return [
    br('Vingt familles indiquent leur nombre d’enfants :', `• 1 enfant : ${a} familles`, `• 2 enfants : ${b} familles`, `• 3 enfants : ${c} familles`),
    N('Calculer le nombre total d’enfants.', T, `${a} × ${x[0]} + ${b} × ${x[1]} + ${c} × ${x[2]} = ${T}`),
    N('Calculer le nombre moyen d’enfants par famille.', T / 20, `{${T}|20} = ${nf(T / 20)}`),
    C('Une personne calcule {1 + 2 + 3|3}. Quelle est son erreur ?', 'Elle oublie le nombre de familles de chaque ligne', ['Elle oublie une valeur', 'Elle aurait dû multiplier par 3', 'Elle a inversé le numérateur et le dénominateur'], 'Chaque valeur compte autant de fois que son effectif.')
  ];
});
PLUS('moy_pond', 2, () => {
  const a = R(8, 12), b = R(13, 16), m = (a * 2 + b * 3) / 5;
  return [
    `Un élève a deux notes : ${a} avec le coefficient 2 et ${b} avec le coefficient 3.`,
    N('Calculer sa moyenne.', m, `{2 × ${a} + 3 × ${b}|5} = {${2 * a + 3 * b}|5} = ${nf(m)}`),
    N('On échange les deux coefficients. Calculer la nouvelle moyenne.', (3 * a + 2 * b) / 5, `{3 × ${a} + 2 × ${b}|5} = ${nf((3 * a + 2 * b) / 5)}`),
    C('Pourquoi la moyenne a-t-elle baissé ?', 'La note la plus basse compte davantage', ['Il y a moins de notes', 'La somme des coefficients a changé', 'La note la plus haute a changé'], 'Le coefficient 3 est maintenant sur la note la plus basse.')
  ];
});
PLUS('moy_pond', 3, () => {
  const a = R(9, 12), v = a + R(1, 2), x = 5 * v - 3 * a;
  return [
    `Une élève a une moyenne de ${a} avec des notes dont la somme des coefficients est 3. Le prochain contrôle a le coefficient 2. Elle veut atteindre une moyenne de ${v}.`,
    N('Calculer le total de points déjà obtenu.', 3 * a, `3 × ${a} = ${3 * a}`),
    N('Calculer le total de points nécessaire.', 5 * v, `La somme des coefficients sera 5 : 5 × ${v} = ${5 * v}.`),
    N('Calculer la note à obtenir.', x / 2, `{${5 * v} − ${3 * a}|2} = ${nf(x / 2)}`),
    N(`Elle obtient 20. Calculer sa nouvelle moyenne.`, (3 * a + 40) / 5, `{${3 * a} + 40|5} = ${nf((3 * a + 40) / 5)}`)
  ];
});
PLUS('moy_pond', 3, () => {
  const p = pick([10, 20, 30]), a = R(3, 5), b = a + 5, m = a + (5 * p) / 100;
  return [
    br('Un magasin vend deux sortes de thé.', `• ${100 - p} % des sachets coûtent ${a} €`, `• ${p} % des sachets coûtent ${b} €`),
    N('Calculer le prix moyen d’un sachet vendu, en euros.', m, `${nf((100 - p) / 100)} × ${a} + ${nf(p / 100)} × ${b} = ${nf(m)}`),
    N('Calculer la recette pour 200 sachets vendus, en euros.', 200 * m, `200 × ${nf(m)} = ${nf(200 * m)}`),
    N('Trouver la part de sachets chers pour que le prix moyen soit exactement au milieu des deux prix, en pourcentage.', 50, 'Il faut autant de sachets de chaque sorte.')
  ];
});
PLUS('c_contr', 2, () => {
  const v = R(3, 6), n = pick([20, 25]), b = R(4, 8);
  return [
    `Une urne contient ${n} boules : ${v} vertes, ${b} bleues et des rouges. On tire une boule au hasard. On note V l’événement « la boule est verte ».`,
    C('Quel est l’événement contraire de V ?', '« La boule n’est pas verte »', ['« La boule est rouge »', '« La boule est bleue »', '« La boule est rouge et bleue »'], 'Le contraire se réalise quand V ne se réalise pas.'),
    X('Calculer les probabilités, en écriture décimale.', (f) => [`P(V) = ${f(v / n)}`, `P(¬V) = ${f(1 - v / n)}`], `{${v}|${n}} = ${nf(v / n)} et 1 − ${nf(v / n)} = ${nf(1 - v / n)}`),
    N('Calculer la probabilité de tirer une boule rouge, en écriture décimale.', (n - v - b) / n, `{${n} − ${v} − ${b}|${n}} = ${nf((n - v - b) / n)}`)
  ];
});
PLUS('c_contr', 2, () => {
  const p = pick([0.7, 0.85, 0.6]), n = pick([40, 200]);
  return [
    `Un tireur réussit son tir avec une probabilité de ${nf(p)}.`,
    N('Calculer la probabilité qu’il manque son tir.', rnd(1 - p, 2), `1 − ${nf(p)} = ${nf(rnd(1 - p, 2))}`),
    N(`Calculer le nombre de tirs manqués attendu sur ${n} tirs.`, rnd((1 - p) * n, 2), `${nf(rnd(1 - p, 2))} × ${n} = ${nf(rnd((1 - p) * n, 2))}`),
    C('Quels événements sont contraires pour trois tirs ?', '« Aucun tir réussi » et « au moins un tir réussi »', ['« Aucun tir réussi » et « trois tirs réussis »', '« Un tir réussi » et « deux tirs réussis »', '« Un tir réussi » et « un tir manqué »'], 'L’un des deux se réalise toujours, et jamais les deux à la fois.')
  ];
});
PLUS('c_contr', 3, () => {
  return [
    'On lance deux fois une pièce équilibrée. Les issues sont PP, PF, FP et FF. On note A l’événement « obtenir au moins une fois pile ».',
    C('Quelle issue réalise l’événement contraire de A ?', 'FF', ['PP', 'PF', 'FP'], 'C’est la seule issue sans aucun pile.'),
    X('Calculer les probabilités, en écriture décimale.', (f) => [`P(¬A) = ${f(0.25)}`, `P(A) = ${f(0.75)}`], '{1|4} = 0,25 et 1 − 0,25 = 0,75'),
    N('On lance maintenant la pièce trois fois. Compter les issues.', 8, '2 × 2 × 2 = 8'),
    X('Calculer la probabilité d’obtenir au moins une fois pile en trois lancers.', (f) => [`{${f(7)}|8}`], 'Une seule issue sur 8 ne contient aucun pile.')
  ];
});
PLUS('c_contr', 3, () => {
  const p = pick([0.1, 0.15, 0.2]);
  return [
    br('Une roue a trois résultats possibles.', `• La probabilité de gagner un gros lot est ${nf(p)}.`, '• La probabilité de gagner un petit lot est le double.', '• Sinon, on perd.'),
    N('Calculer la probabilité de gagner un petit lot.', 2 * p, `2 × ${nf(p)} = ${nf(2 * p)}`),
    N('Calculer la probabilité de perdre.', rnd(1 - 3 * p, 2), `1 − ${nf(p)} − ${nf(2 * p)} = ${nf(rnd(1 - 3 * p, 2))}`),
    N('Calculer la probabilité de ne pas gagner le gros lot.', rnd(1 - p, 2), `1 − ${nf(p)} = ${nf(rnd(1 - p, 2))}`),
    N('On joue 60 fois. Calculer le nombre de lots attendu, gros et petits.', rnd(180 * p, 1), `60 × ${nf(rnd(3 * p, 2))} = ${nf(rnd(180 * p, 1))}`)
  ];
});
