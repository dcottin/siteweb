/** Niveaux 2 et 3 : automatismes du brevet (contextes neutres). */
import { N, X, br } from '../runtime';
import { C } from './petits';
import { PLUS } from './approfondir';
import { R, pick, shuffle } from '../../engine/random';
import { nf, rnd } from '../../engine/format';

const ap = (exact: number, arr: number): string => (Math.abs(exact - arr) < 1e-9 ? '=' : '≈');

PLUS('b_calcdec', 2, () => {
  const a = R(3, 8), b = R(9, 14), c = R(2, 5);
  return [
    `À 7 h, la température est de −${a} °C. Elle augmente de ${b} °C jusqu’à midi, puis baisse de ${c} °C par heure pendant 3 heures.`,
    N('Calculer la température à midi, en degrés Celsius.', b - a, `−${a} + ${b} = ${b - a}`),
    N('Calculer la température à 15 h, en degrés Celsius.', b - a - 3 * c, `${b - a} − 3 × ${c} = ${nf(b - a - 3 * c)}`),
    N('Calculer l’écart entre la température à midi et celle de 7 h, en degrés.', b, `${b - a} − (−${a}) = ${b}`)
  ];
});
PLUS('b_calcdec', 3, () => {
  const a = R(3, 6), b = R(2, 5), x = R(2, 4);
  return [
    `Un programme de calcul : choisir un nombre, le multiplier par −${a}, puis ajouter ${b}.`,
    X('Appliquer le programme.', (f) => [`Avec ${x} : ${f(-a * x + b)}`, `Avec −${x} : ${f(a * x + b)}`, `Avec 0,5 : ${f(-a * 0.5 + b)}`], `−${a} × ${x} + ${b} = ${nf(-a * x + b)} et −${a} × (−${x}) + ${b} = ${a * x + b}`),
    N(`Le résultat est ${b - 10 * a}. Retrouver le nombre choisi.`, 10, `{${b - 10 * a} − ${b}|−${a}} = {−${10 * a}|−${a}} = 10`),
    C('Pour quels nombres de départ le résultat est-il plus grand que ' + b + ' ?', 'Les nombres négatifs', ['Les nombres positifs', 'Tous les nombres', 'Aucun nombre'], `Il faut que le produit par −${a} soit positif.`)
  ];
});
PLUS('b_fraccalc', 2, () => {
  const d = pick([5, 7, 9]), a = R(2, d - 2), n = pick([2, 3]);
  return [
    `On considère la fraction {${a}|${d}}.`,
    X('Calculer un multiple et une somme.', (f) => [`${n} × {${a}|${d}} = {${f(n * a)}|${d}}`, `{${a}|${d}} + 1 = {${f(a + d)}|${d}}`], `1 = {${d}|${d}}`),
    X('Calculer un produit.', (f) => [`{${a}|${d}} × {2|3} = {${f(2 * a)}|${f(3 * d)}}`], 'On multiplie les numérateurs entre eux et les dénominateurs entre eux.'),
    C('Quelle fraction est égale à ' + `{${a}|${d}} ?`, `{${4 * a}|${4 * d}}`, [`{${a + 4}|${d + 4}}`, `{${4 * a}|${d}}`, `{${a}|${4 * d}}`], 'On multiplie le numérateur et le dénominateur par le même nombre.')
  ];
});
PLUS('b_fraccalc', 3, () => {
  const t = pick([240, 360, 480]);
  return [
    `Une salle de ${t} places est remplie aux {3|4}. Parmi les spectateurs, {2|5} ont moins de 18 ans.`,
    N('Calculer le nombre de spectateurs.', (3 * t) / 4, `{3|4} × ${t} = ${(3 * t) / 4}`),
    N('Calculer le nombre de spectateurs de moins de 18 ans.', (3 * t) / 10, `{2|5} × ${(3 * t) / 4} = ${(3 * t) / 10}`),
    X('Écrire la part des moins de 18 ans dans le nombre total de places, en fraction simplifiée.', (f) => [`{2|5} × {3|4} = {${f(3)}|${f(10)}}`], '{6|20} se simplifie par 2.'),
    N('Calculer le nombre de places vides.', t / 4, `${t} − ${(3 * t) / 4} = ${t / 4}`)
  ];
});
PLUS('b_droite', 2, () => {
  const a = R(1, 4), b = R(2, 5);
  return [
    `Sur une droite graduée, le point A a pour abscisse −${a} et le point B a pour abscisse ${b}.`,
    N('Calculer la distance AB, en unités.', a + b, `${b} − (−${a}) = ${a + b}`),
    N('Calculer l’abscisse du milieu du segment [AB].', (b - a) / 2, `{−${a} + ${b}|2} = ${nf((b - a) / 2)}`),
    N('Le point C est à 10 unités à gauche de B. Donner son abscisse.', b - 10, `${b} − 10 = ${nf(b - 10)}`)
  ];
});
PLUS('b_droite', 3, () => {
  const a = R(2, 6), s = pick([0.2, 0.25, 0.5]), n = R(3, 7);
  return [
    `Sur une droite graduée, une graduation vaut ${nf(s)}. Le point A a pour abscisse ${a}.`,
    N(`Le point B est ${n} graduations à droite de A. Donner son abscisse.`, rnd(a + n * s, 2), `${a} + ${n} × ${nf(s)} = ${nf(rnd(a + n * s, 2))}`),
    N('Calculer le nombre de graduations entre A et le point d’abscisse ' + (a + 3) + '.', 3 / s, `{3|${nf(s)}} = ${nf(3 / s)}`),
    X('Écrire la valeur d’une graduation avec une fraction de numérateur 1.', (f) => [`${nf(s)} = {1|${f(1 / s)}}`], `{1|${1 / s}} = ${nf(s)}`),
    N('Un point a la même distance à 0 que A, de l’autre côté. Donner son abscisse.', -a, 'C’est le nombre opposé.')
  ];
});
PLUS('b_simpl', 2, () => {
  const a = R(2, 5), b = R(2, 7), c = R(1, 4);
  return [
    `On considère B = ${a}(_x + ${b}) − ${c}_x.`,
    X('Développer, puis réduire.', (f) => [`B = ${a}_x + ${f(a * b)} − ${c}_x`, `B = ${f(a - c)}_x + ${f(a * b)}`], `${a} × ${b} = ${a * b} et ${a} − ${c} = ${nf(a - c)}`),
    N('Calculer B pour _x = 0.', a * b, `Il reste ${a * b}.`),
    C('Une personne écrit ' + `${a}(_x + ${b}) = ${a}_x + ${b}. Quelle est son erreur ?`, `Elle n’a pas multiplié ${b} par ${a}`, [`Elle n’a pas multiplié _x par ${a}`, 'Elle a changé un signe', 'Elle a additionné les deux termes'], 'Le facteur multiplie chaque terme de la parenthèse.')
  ];
});
PLUS('b_simpl', 3, () => {
  const a = R(3, 6);
  return [
    `Un programme de calcul : choisir un nombre _x, ajouter ${a}, multiplier par 2, puis soustraire ${2 * a}.`,
    X('Écrire le résultat avec _x.', (f) => [`2(_x + ${a}) − ${2 * a} = ${f(2)}_x`], `2_x + ${2 * a} − ${2 * a} = 2_x`),
    C('Que fait toujours ce programme ?', 'Il double le nombre choisi', ['Il redonne le nombre choisi', `Il ajoute ${a} au nombre choisi`, 'Il donne toujours un nombre pair'], 'Le résultat réduit est 2_x. Il n’est pas toujours pair : avec 0,5, on obtient 1.'),
    N('Le résultat est 17. Retrouver le nombre choisi.', 8.5, '{17|2} = 8,5')
  ];
});
PLUS('b_equa', 2, () => {
  const a = R(3, 6), x = R(2, 7), b = R(2, 5);
  return [
    `On veut résoudre ${a}(_x + ${b}) = ${a * (x + b)}.`,
    X('Développer et isoler _x.', (f) => [`${a}_x + ${f(a * b)} = ${a * (x + b)}`, `${a}_x = ${f(a * x)}`, `_x = ${f(x)}`], `${a * (x + b)} − ${a * b} = ${a * x}`),
    N(`On divise d’abord les deux membres par ${a}. Donner la valeur de _x + ${b}.`, x + b, `{${a * (x + b)}|${a}} = ${x + b}`),
    C('Comment vérifier la solution ?', 'Remplacer _x par la valeur trouvée dans l’équation de départ', ['Refaire le développement', 'Remplacer _x par 0', 'Comparer avec le membre de droite'], `${a} × (${x} + ${b}) = ${a * (x + b)}`)
  ];
});
PLUS('b_equa', 3, () => {
  const x = R(6, 12), d = R(2, 4), t = 3 * x + d;
  return [
    `Trois amis se partagent ${t + d} billes. Le deuxième en a ${d} de plus que le premier. Le troisième en a autant que le deuxième. On note _x le nombre de billes du premier.`,
    X('Exprimer le nombre total de billes.', (f) => [`${f(3)}_x + ${f(2 * d)}`], `_x + (_x + ${d}) + (_x + ${d})`),
    N('Trouver le nombre de billes du premier.', x, `3_x = ${t + d} − ${2 * d} = ${3 * x}, donc _x = ${x}.`),
    N('Calculer le nombre de billes du troisième.', x + d, `${x} + ${d} = ${x + d}`)
  ];
});
PLUS('b_pyth', 2, () => {
  const a = R(4, 8), b = R(3, 7);
  return [
    `Un rectangle a une longueur de ${a + 3} cm et une largeur de ${b} cm.`,
    C('Quel calcul donne le carré de la longueur de sa diagonale ?', `${a + 3}^{2} + ${b}^{2}`, [`${a + 3}^{2} − ${b}^{2}`, `(${a + 3} + ${b})^{2}`, `2 × ${a + 3} + 2 × ${b}`], 'La diagonale est l’hypoténuse d’un triangle rectangle.'),
    N('Calculer la longueur de la diagonale, en centimètres. Arrondir au dixième.', rnd(Math.hypot(a + 3, b), 1), `${a + 3}^{2} + ${b}^{2} = ${(a + 3) ** 2 + b * b}`),
    C('Comment contrôler rapidement ce résultat ?', 'La diagonale est plus longue que chaque côté', ['La diagonale est égale à la somme des côtés', 'La diagonale est plus courte que la longueur', 'La diagonale est un nombre entier'], 'L’hypoténuse est le plus grand côté d’un triangle rectangle.')
  ];
});
PLUS('b_pyth', 3, () => {
  const k = R(1, 3), h = 12 * k, d = 5 * k, g = 9 * k;
  return [
    `Un mât vertical de ${h} m est tenu par deux câbles fixés à son sommet. Ils sont attachés au sol à ${d} m et à ${g} m du pied du mât.`,
    X('Calculer la longueur de chaque câble.', (f) => [`Premier câble : ${f(13 * k)} m`, `Second câble : ${f(15 * k)} m`], `${h}^{2} + ${d}^{2} = ${169 * k * k} et ${h}^{2} + ${g}^{2} = ${225 * k * k}`),
    N('Calculer la longueur totale de câble, en mètres.', 28 * k, `${13 * k} + ${15 * k} = ${28 * k}`),
    N(`Un troisième câble de ${20 * k} m est attaché au sommet. Calculer la distance entre son attache au sol et le pied du mât, en mètres.`, 16 * k, `${20 * k}^{2} − ${h}^{2} = ${400 * k * k} − ${144 * k * k} = ${256 * k * k}, et ${16 * k}^{2} = ${256 * k * k}.`)
  ];
});
PLUS('b_conv', 2, () => {
  const l = pick([2.4, 3.6, 4.8]), p = pick([30, 40]);
  return [
    `Une planche de ${nf(l)} m est découpée en morceaux de ${p} cm.`,
    N('Convertir la longueur de la planche, en centimètres.', rnd(l * 100, 0), `${nf(l)} × 100 = ${rnd(l * 100, 0)}`),
    N('Calculer le nombre de morceaux.', rnd((l * 100) / p, 0), `{${rnd(l * 100, 0)}|${p}} = ${rnd((l * 100) / p, 0)}`),
    N('Chaque trait de scie enlève 2 mm. Calculer la perte pour 5 traits, en centimètres.', 1, '5 × 2 mm = 10 mm = 1 cm')
  ];
});
PLUS('b_conv', 3, () => {
  const g = pick([5, 10]), h = pick([6, 12]);
  return [
    `Un robinet qui fuit perd ${g} gouttes par minute. Une goutte contient 0,05 mL.`,
    N('Calculer le volume perdu en une heure, en millilitres.', g * 3, `${g} × 60 × 0,05 = ${g * 3}`),
    N(`Calculer le volume perdu en ${h} heures, en centilitres.`, (g * 3 * h) / 10, `${h} × ${g * 3} = ${g * 3 * h} mL, soit ${nf((g * 3 * h) / 10)} cL.`),
    N('Calculer le volume perdu en 100 jours, en litres.', g * 7.2, `${g * 3} × 24 × 100 = ${nf(g * 7200)} mL, soit ${nf(g * 7.2)} L.`),
    N('Donner la masse de cette eau, en kilogrammes. Un litre d’eau pèse 1 kg.', g * 7.2, `${nf(g * 7.2)} L d’eau pèsent ${nf(g * 7.2)} kg.`)
  ];
});
PLUS('b_aires', 2, () => {
  const L = R(8, 12), l = R(5, 7), a = R(2, 4);
  return [
    `Dans un jardin rectangulaire de ${L} m sur ${l} m, on creuse un bassin carré de ${a} m de côté.`,
    N('Calculer l’aire du jardin, en mètres carrés.', L * l, `${L} × ${l} = ${L * l}`),
    N('Calculer l’aire qui reste autour du bassin, en mètres carrés.', L * l - a * a, `${L * l} − ${a} × ${a} = ${L * l - a * a}`),
    N('Un sac de graines couvre 10 m². Calculer le nombre de sacs à acheter pour la partie restante.', Math.ceil((L * l - a * a) / 10), `{${L * l - a * a}|10} = ${nf((L * l - a * a) / 10)}. On arrondit au nombre entier supérieur si besoin.`)
  ];
});
PLUS('b_aires', 3, () => {
  const c = pick([10, 20]), r = c / 2;
  return [
    `Une piste est formée d’un carré de ${c} m de côté et de deux demi-disques, placés sur deux côtés opposés du carré.`,
    N('Donner le rayon des demi-disques, en mètres.', r, `{${c}|2} = ${r}`),
    N('Calculer l’aire de la piste, en mètres carrés. Arrondir à l’unité.', Math.round(c * c + Math.PI * r * r), `${c}^{2} + π × ${r}^{2} ≈ ${Math.round(c * c + Math.PI * r * r)}`),
    N('Calculer le périmètre de la piste, en mètres. Arrondir à l’unité.', Math.round(2 * c + Math.PI * c), `2 × ${c} + π × ${c} ≈ ${Math.round(2 * c + Math.PI * c)}`),
    C('Toutes les longueurs sont doublées. Que devient l’aire ?', 'Elle est multipliée par 4', ['Elle est multipliée par 2', 'Elle est multipliée par 8', 'Elle augmente de 2 m²'], 'Une aire est multipliée par le carré du coefficient.')
  ];
});
PLUS('b_volumes', 2, () => {
  const a = R(2, 4), b = R(5, 8), h = R(3, 6);
  return [
    `Un prisme droit a pour base un triangle rectangle. Les côtés de l’angle droit mesurent ${2 * a} cm et ${b} cm. La hauteur du prisme est de ${h} cm.`,
    N('Calculer l’aire de la base, en centimètres carrés.', a * b, `{${2 * a} × ${b}|2} = ${a * b}`),
    N('Calculer le volume du prisme, en centimètres cubes.', a * b * h, `${a * b} × ${h} = ${a * b * h}`),
    N('Calculer le volume du pavé droit qui a les mêmes dimensions, en centimètres cubes.', 2 * a * b * h, `${2 * a} × ${b} × ${h} = ${2 * a * b * h}`)
  ];
});
PLUS('b_volumes', 3, () => {
  const r = pick([3, 6]), h = pick([5, 10]);
  return [
    `Un verre en forme de cône et un pot en forme de cylindre ont le même rayon, ${r} cm, et la même hauteur, ${h} cm.`,
    X('Calculer les volumes exacts.', (f) => [`Cylindre : ${f(r * r * h)}π cm³`, `Cône : ${f((r * r * h) / 3)}π cm³`], `${r}^{2} × ${h} = ${r * r * h} et {${r * r * h}|3} = ${(r * r * h) / 3}`),
    N('Calculer le nombre de verres pleins nécessaires pour remplir le pot.', 3, 'Le volume du cône est le tiers de celui du cylindre.'),
    N('Calculer le volume du pot, en centimètres cubes. Arrondir à l’unité.', Math.round(r * r * h * Math.PI), `${r * r * h} × π ≈ ${nf(Math.round(r * r * h * Math.PI))}`),
    N('Le rayon du pot est doublé. Par quel nombre son volume est-il multiplié ?', 4, 'Le rayon est au carré dans la formule : 2^{2} = 4.')
  ];
});
PLUS('b_proba', 2, () => {
  const r = R(3, 5), v = R(6, 8), b = 20 - r - v;
  return [
    `Un sac contient ${r} jetons rouges, ${v} jetons verts et ${b} jetons bleus. On tire un jeton au hasard.`,
    X('Donner deux probabilités.', (f) => [`Rouge : {${f(r)}|20}`, `Bleu : {${f(b)}|20}`], `${r} + ${v} + ${b} = 20 jetons`),
    N('Calculer la probabilité de ne pas tirer un jeton vert, en écriture décimale.', rnd(1 - v / 20, 2), `1 − {${v}|20} = ${nf(rnd(1 - v / 20, 2))}`),
    N('Combien de jetons rouges faut-il ajouter pour avoir autant de jetons rouges que de jetons des autres couleurs ?', 20 - 2 * r, `${v} + ${b} = ${v + b} et ${v + b} − ${r} = ${20 - 2 * r}`)
  ];
});
PLUS('b_proba', 3, () => {
  const n = pick([50, 200]), f0 = pick([0.3, 0.4]);
  return [
    `Une roue a 5 secteurs identiques : 2 jaunes et 3 violets. On la fait tourner ${n} fois. Le jaune sort ${n * f0} fois.`,
    X('Comparer la probabilité et la fréquence du jaune.', (f) => [`Probabilité : ${f(0.4)}`, `Fréquence : ${f(f0)}`], `{2|5} = 0,4 et {${n * f0}|${n}} = ${nf(f0)}`),
    N('Calculer le nombre moyen de violets attendu pour 1 000 tours.', 600, '{3|5} × 1 000 = 600'),
    C('Que devrait-on observer avec beaucoup plus de tours ?', 'La fréquence du jaune sera proche de 0,4', ['La fréquence du jaune sera exactement 0,4', 'Le jaune sortira à un tour sur deux', 'La probabilité du jaune augmentera'], 'La fréquence se rapproche de la probabilité, mais elle varie toujours un peu.')
  ];
});
PLUS('b_freq', 2, () => {
  const t = pick([40, 50]), a = t * 0.3, b = t * 0.5;
  return [
    `Dans un groupe de ${t} personnes, ${a} jouent d’un instrument, ${b} chantent et les autres dansent. Chaque personne a une seule activité.`,
    X('Calculer les fréquences, en pourcentage.', (f) => [`Instrument : ${f(30)} %`, `Chant : ${f(50)} %`], `{${a}|${t}} = 0,3 et {${b}|${t}} = 0,5`),
    N('Calculer la fréquence de la danse, en pourcentage.', 20, '100 − 30 − 50 = 20'),
    N('Dans un diagramme circulaire, calculer l’angle du secteur « danse », en degrés.', 72, '0,2 × 360 = 72')
  ];
});
PLUS('b_freq', 3, () => {
  const t = pick([20, 30]), a = t * 0.4, n = pick([10, 20]);
  return [
    `Dans un groupe de ${t} personnes, ${a} portent des lunettes. Un second groupe de ${n} personnes arrive.`,
    N('Calculer la fréquence des personnes à lunettes dans le premier groupe, en pourcentage.', 40, `{${a}|${t}} = 0,4`),
    N(`La fréquence reste la même dans l’ensemble réuni. Calculer le nombre de personnes à lunettes du second groupe.`, 0.4 * n, `0,4 × ${t + n} − ${a} = ${0.4 * n}`),
    N(`Personne ne porte de lunettes dans le second groupe. Calculer la nouvelle fréquence, en pourcentage. Arrondir à l’unité.`, Math.round((100 * a) / (t + n)), `{${a}|${t + n}} ${ap(a / (t + n), rnd(a / (t + n), 2))} ${nf(rnd(a / (t + n), 2))}`)
  ];
});
PLUS('b_moy', 2, () => {
  const a = R(8, 12), b = R(13, 16);
  return [
    `Des notes ont un coefficient : ${a} avec le coefficient 1, et ${b} avec le coefficient 3.`,
    N('Calculer la somme des notes, en tenant compte des coefficients.', a + 3 * b, `${a} × 1 + ${b} × 3 = ${a + 3 * b}`),
    N('Calculer la moyenne.', (a + 3 * b) / 4, `{${a + 3 * b}|4} = ${nf((a + 3 * b) / 4)}`),
    C('De quelle note la moyenne est-elle la plus proche ?', `${b}`, [`${a}`, 'Elle est à égale distance des deux'], 'La note de coefficient 3 compte davantage.')
  ];
});
PLUS('b_moy', 3, () => {
  const m = R(10, 13), n = 4, v = m + n + 1;
  return [
    `Après ${n} contrôles, la moyenne d’un élève est ${m}. Il veut savoir comment elle peut évoluer.`,
    N('Calculer le total des points obtenus.', n * m, `${n} × ${m} = ${n * m}`),
    N(`Il obtient ${v} au cinquième contrôle. Calculer sa nouvelle moyenne.`, m + 1, `{${n * m} + ${v}|5} = ${m + 1}`),
    N(`Quelle note fallait-il pour garder une moyenne de ${m} ?`, m, 'Une note égale à la moyenne ne la change pas.'),
    N(`Quelle note minimale faut-il ensuite, au sixième contrôle, pour ne pas descendre sous ${m} ?`, 6 * m - n * m - v, `6 × ${m} − ${n * m + v} = ${6 * m - n * m - v}`)
  ];
});
PLUS('b_med', 2, () => {
  const s = [R(1, 3), R(4, 6), R(7, 9), R(10, 12), R(13, 15), R(16, 18), R(19, 25)];
  return [
    `Une série compte sept valeurs : ${shuffle(s).join(' ; ')}.`,
    N('Calculer le rang de la médiane dans la série rangée.', 4, '{7 + 1|2} = 4 : il y a trois valeurs avant et trois valeurs après.'),
    N('Donner la médiane.', s[3], `Dans l’ordre croissant : ${s.join(' ; ')}.`),
    N('Calculer l’étendue.', s[6] - s[0], `${s[6]} − ${s[0]} = ${s[6] - s[0]}`)
  ];
});
PLUS('b_med', 3, () => {
  const a = R(3, 5);
  return [
    br('Un tableau donne le nombre de livres lus par 21 élèves.', `• ${a} livres : 6 élèves`, `• ${a + 1} livres : 7 élèves`, `• ${a + 3} livres : 8 élèves`),
    N('Calculer le rang de la médiane.', 11, '{21 + 1|2} = 11'),
    N('Donner la médiane.', a + 1, `Les 6 premières valeurs sont ${a}, puis les 7 suivantes sont ${a + 1}. La 11^{e} valeur est ${a + 1}.`),
    N('Calculer le nombre total de livres lus.', 6 * a + 7 * (a + 1) + 8 * (a + 3), `6 × ${a} + 7 × ${a + 1} + 8 × ${a + 3} = ${6 * a + 7 * (a + 1) + 8 * (a + 3)}`),
    C('Une personne répond que la médiane est la valeur du milieu dans la liste ' + `${a} ; ${a + 1} ; ${a + 3}. Que faut-il en penser ?`, 'La réponse est juste, mais il faut tenir compte des effectifs', ['La méthode est toujours juste', 'La réponse est fausse', 'Il faut prendre la valeur la plus fréquente'], 'Avec d’autres effectifs, la médiane pourrait être une autre valeur.')
  ];
});
PLUS('b_evol', 2, () => {
  const p = pick([40, 60, 80]), t = pick([15, 25, 30]);
  return [
    `Un jeu coûte ${p} €. Une boutique fait une remise de ${t} %.`,
    N('Calculer la remise, en euros.', rnd((p * t) / 100, 2), `${p} × ${nf(t / 100)} = ${nf(rnd((p * t) / 100, 2))}`),
    N('Calculer le prix après la remise, en euros.', rnd(p * (1 - t / 100), 2), `${p} − ${nf(rnd((p * t) / 100, 2))} = ${nf(rnd(p * (1 - t / 100), 2))}`),
    N('Par quel nombre faut-il multiplier un prix pour appliquer directement cette remise ?', rnd(1 - t / 100, 2), `1 − ${nf(t / 100)} = ${nf(rnd(1 - t / 100, 2))}`)
  ];
});
PLUS('b_evol', 3, () => {
  const p = pick([200, 400]), t = pick([10, 20]), b = rnd(p * (1 + t / 100), 2), e = rnd(b * (1 - t / 100), 2);
  return [
    `Le nombre d’adhérents d’une association, ${p}, augmente de ${t} %, puis baisse de ${t} % l’année suivante.`,
    X('Calculer le nombre d’adhérents.', (f) => [`Après la hausse : ${f(b)}`, `Après la baisse : ${f(e)}`], `${p} × ${nf(1 + t / 100)} = ${b} et ${b} × ${nf(1 - t / 100)} = ${nf(e)}`),
    N('Calculer la perte par rapport au nombre de départ.', p - e, `${p} − ${nf(e)} = ${nf(p - e)}`),
    C('Pourquoi ne retrouve-t-on pas le nombre de départ ?', 'La baisse porte sur un nombre plus grand que la hausse', ['La baisse porte sur un nombre plus petit que la hausse', 'Une année compte plus que l’autre', 'Les pourcentages sont arrondis'], `${t} % de ${b} est plus grand que ${t} % de ${p}.`)
  ];
});
