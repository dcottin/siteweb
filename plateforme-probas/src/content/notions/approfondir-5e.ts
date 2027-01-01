/** Niveaux 2 et 3 : notions introduites en cinquième (certaines sont reprises jusqu’en première). */
import { N, X, br } from '../runtime';
import { C } from './petits';
import { PLUS } from './approfondir';
import { R, pick, shuffle } from '../../engine/random';
import { nf, rnd } from '../../engine/format';

const s = (v: number): string => (v < 0 ? `(${nf(v)})` : nf(v));
const pgcd = (a: number, b: number): number => (b ? pgcd(b, a % b) : a);

PLUS('priorites', 2, () => {
  const a = R(4, 9), b = R(2, 5), c = R(2, 6), d = R(2, 4);
  return [
    `On étudie le calcul A = ${a} + ${b} × (${c} + ${d}).`,
    C('Quelle opération faut-il effectuer en premier ?', `${c} + ${d}`, [`${a} + ${b}`, `${b} × ${c}`, `${a} + ${b} × ${c}`], 'Les parenthèses sont prioritaires.'),
    N('Calculer A.', a + b * (c + d), `${a} + ${b} × ${c + d} = ${a} + ${b * (c + d)} = ${a + b * (c + d)}`),
    N('On supprime les parenthèses. Calculer le nouveau résultat.', a + b * c + d, `${a} + ${b} × ${c} + ${d} = ${a} + ${b * c} + ${d} = ${a + b * c + d}`),
    N('Calculer l’écart entre les deux résultats.', (b - 1) * d, `${a + b * (c + d)} − ${a + b * c + d} = ${(b - 1) * d}`)
  ];
});
PLUS('priorites', 2, () => {
  const n = R(3, 6), p = R(4, 8), r = R(2, 3), b = pick([50, 100]);
  return [
    `Une personne achète ${n} billets à ${p} €. Elle obtient une réduction de ${r} € par billet. Elle paie avec ${b} €.`,
    C('Quel calcul donne la monnaie rendue ?', `${b} − ${n} × (${p} − ${r})`, [`${b} − ${n} × ${p} − ${r}`, `(${b} − ${n}) × (${p} − ${r})`, `${b} − (${n} × ${p} − ${r})`], 'La réduction s’applique à chaque billet, avant la multiplication.'),
    N('Calculer la monnaie rendue, en euros.', b - n * (p - r), `${b} − ${n} × ${p - r} = ${b} − ${n * (p - r)} = ${b - n * (p - r)}`),
    N('La réduction est finalement accordée une seule fois pour tout l’achat. Calculer la monnaie rendue, en euros.', b - (n * p - r), `${b} − (${n * p} − ${r}) = ${b} − ${n * p - r} = ${b - n * p + r}`)
  ];
});
PLUS('priorites', 3, () => {
  const a = R(3, 6), b = R(2, 5), c = R(2, 4);
  return [
    `On dispose des nombres ${a}, ${b}, ${c} et 10, dans cet ordre : ${a} × ${b} + ${c} × 10.`,
    N('Calculer cette expression sans parenthèses.', a * b + c * 10, `${a * b} + ${c * 10} = ${a * b + c * 10}`),
    N(`Calculer ${a} × (${b} + ${c}) × 10.`, a * (b + c) * 10, `${a} × ${b + c} × 10 = ${a * (b + c) * 10}`),
    C(`Où faut-il placer les parenthèses pour obtenir ${(a * b + c) * 10} ?`, `(${a} × ${b} + ${c}) × 10`, [`${a} × (${b} + ${c} × 10)`, `${a} × ${b} + (${c} × 10)`, `(${a} × ${b}) + ${c} × 10`], `(${a * b} + ${c}) × 10 = ${a * b + c} × 10 = ${(a * b + c) * 10}`)
  ];
});
PLUS('priorites', 3, () => {
  const q = R(4, 8), d = R(2, 4), e = R(1, 3), n = q * (d + e), k = R(2, 5);
  return [
    `On étudie l’expression B = {${n}|${d} + ${e}} + ${k} × ${k}.`,
    X('Calculer B étape par étape.', (f) => [`Dénominateur : ${f(d + e)}`, `Quotient : ${f(q)}`, `B = ${f(q + k * k)}`], `{${n}|${d + e}} = ${q}, puis ${q} + ${k * k} = ${q + k * k}.`),
    C('Comment écrire ce quotient en ligne, sans changer sa valeur ?', `${n} : (${d} + ${e})`, [`${n} : ${d} + ${e}`, `(${n} : ${d}) + ${e}`, `${n} : ${d} : ${e}`], 'Le trait de fraction joue le rôle de parenthèses.'),
    N(`Calculer {${n} + ${d + e}|${d + e}}.`, q + 1, `{${n + d + e}|${d + e}} = ${q + 1}`)
  ];
});
PLUS('b_divis', 2, () => {
  const k = R(12, 30) * 6;
  return [
    `On étudie le nombre ${k}.`,
    N('Calculer la somme de ses chiffres.', String(k).split('').reduce((z, c) => z + +c, 0), `${String(k).split('').join(' + ')} = ${String(k).split('').reduce((z, c) => z + +c, 0)}`),
    C('Pourquoi ce nombre est-il divisible par 6 ?', 'Il est divisible par 2 et par 3', ['Son dernier chiffre est divisible par 3', 'Il est pair', 'La somme de ses chiffres est paire'], 'Un nombre divisible à la fois par 2 et par 3 est divisible par 6.'),
    N('Trouver le multiple de 6 suivant.', k + 6, `${k} + 6 = ${k + 6}`)
  ];
});
PLUS('b_divis', 3, () => {
  const a = R(3, 8), L = [...Array(10).keys()].filter((z) => (a + 4 + z) % 3 === 0);
  return [
    `Dans le nombre « ${a} 4 ■ », le chiffre des unités est caché. Ce nombre est divisible par 3.`,
    X('Trouver les chiffres possibles.', (f) => [`Le plus petit : ${f(L[0])}`, `Le plus grand : ${f(L[L.length - 1])}`], `${a} + 4 = ${a + 4}. La somme des trois chiffres doit être un multiple de 3.`),
    N('Compter les chiffres possibles.', L.length, `Les chiffres possibles sont ${L.join(' ; ')}.`),
    C('Le nombre est aussi divisible par 2 et par 5. Quel est alors le chiffre caché, sans tenir compte de la divisibilité par 3 ?', '0', ['5', '2', '8'], 'Un nombre divisible par 2 et par 5 se termine par 0.')
  ];
});
PLUS('c_divdec', 2, () => {
  const d = pick([0.4, 0.6, 0.8]), q = R(12, 25), n = rnd(d * q, 2);
  return [
    `Un ruban de ${nf(n)} m est coupé en morceaux de ${nf(d)} m.`,
    X('Transformer le quotient.', (f) => [`{${nf(n)}|${nf(d)}} = {${f(rnd(n * 10, 1))}|${f(d * 10)}}`], 'On multiplie le numérateur et le dénominateur par 10.'),
    N('Calculer le nombre de morceaux.', q, `{${nf(n * 10)}|${nf(d * 10)}} = ${q}`),
    N('Les morceaux mesurent maintenant 10 fois moins. Calculer leur nombre.', q * 10, 'Le diviseur est 10 fois plus petit : le quotient est 10 fois plus grand.')
  ];
});
PLUS('c_divdec', 2, () => {
  const q = R(6, 14), d = pick([0.25, 0.75, 1.25]);
  return [
    `On cherche le nombre qui complète l’égalité ${nf(d)} × … = ${nf(d * q)}.`,
    C('Quel quotient donne ce nombre ?', `{${nf(d * q)}|${nf(d)}}`, [`{${nf(d)}|${nf(d * q)}}`, `{${nf(d * q)}|${nf(d * 100)}}`, `{${nf(d * q * 10)}|${nf(d)}}`], 'On divise le produit par le facteur connu.'),
    N('Trouver le plus petit nombre, parmi 10, 100 et 1 000, qui transforme le dénominateur en nombre entier quand on le multiplie.', 100, `${nf(d)} × 100 = ${nf(d * 100)}`),
    N('Calculer le nombre cherché.', q, `{${nf(d * q * 100)}|${nf(d * 100)}} = ${q}`)
  ];
});
PLUS('c_divdec', 3, () => {
  const p = pick([2.4, 3.6, 4.8]), d = pick([0.3, 0.6]), e = pick([0.2, 0.4]);
  return [
    `Un atelier dispose de ${nf(p * 10)} kg de pâte. La moitié sert à faire des pains de ${nf(d)} kg et l’autre moitié des pains de ${nf(e)} kg.`,
    N('Calculer la masse de pâte pour chaque sorte de pain, en kilogrammes.', p * 5, `{${nf(p * 10)}|2} = ${nf(p * 5)}`),
    X('Calculer le nombre de pains.', (f) => [`Pains de ${nf(d)} kg : ${f(rnd((p * 5) / d, 2))}`, `Pains de ${nf(e)} kg : ${f(rnd((p * 5) / e, 2))}`], `{${nf(p * 50)}|${nf(d * 10)}} = ${nf(rnd((p * 5) / d, 2))} et {${nf(p * 50)}|${nf(e * 10)}} = ${nf(rnd((p * 5) / e, 2))}`),
    C('On veut aussi faire des petits pains de 0,2 kg. Comment calculer rapidement leur nombre ?', 'Multiplier la masse de pâte par 5', ['Diviser la masse de pâte par 5', 'Multiplier la masse de pâte par 2', 'Diviser la masse de pâte par 2'], 'Il y a 5 fois 0,2 kg dans 1 kg : diviser par 0,2, c’est multiplier par 5.')
  ];
});
PLUS('c_divdec', 3, () => {
  const v = pick([1.5, 2.5]), t = pick([0.5, 1.5]), w = pick([0.25, 0.75]);
  const d = rnd(v * 6, 2);
  return [
    `Une personne marche ${nf(d)} km en ${nf(d / (v * 2))} heures. Elle avance toujours à la même vitesse.`,
    N('Calculer la distance parcourue en 1 heure, en kilomètres.', v * 2, `{${nf(d)}|${nf(d / (v * 2))}} = ${nf(v * 2)}`),
    N(`Calculer la distance parcourue en ${nf(t)} heure${t >= 2 ? 's' : ''}, en kilomètres.`, rnd(v * 2 * t, 2), `${nf(v * 2)} × ${nf(t)} = ${nf(rnd(v * 2 * t, 2))}`),
    N(`Calculer la durée nécessaire pour parcourir ${nf(rnd(v * 2 * w, 3))} km, en heure.`, w, `{${nf(rnd(v * 2 * w, 3))}|${nf(v * 2)}} = ${nf(w)}`),
    C(`Combien de minutes dure ${nf(w)} heure ?`, `${nf(w * 60)} min`, [`${nf(w * 100)} min`, `${nf(w * 10)} min`, `${w * 60 + 5} min`], `${nf(w)} × 60 = ${w * 60}`)
  ];
});
PLUS('b_compdec', 2, () => {
  const a = R(2, 6);
  return [
    `On cherche les nombres entiers compris entre −${a},5 et ${a - 1},2.`,
    X('Donner le plus petit et le plus grand.', (f) => [`Le plus petit : ${f(-a)}`, `Le plus grand : ${f(a - 1)}`], `−${a} est plus grand que −${a},5, et ${a - 1} est plus petit que ${a - 1},2.`),
    N('Compter ces nombres entiers.', 2 * a, `Il y a ${a} nombres négatifs, le zéro et ${a - 1} nombre${a > 2 ? 's positifs' : ' positif'}.`),
    C('Quel nombre est le plus proche de zéro ?', '−0,09', ['−0,9', '0,1', '−0,19'], 'On compare les distances à zéro : 0,09 est la plus petite.')
  ];
});
PLUS('b_compdec', 3, () => {
  const a = R(1, 4), L = [-a - 0.5, -a - 0.05, -a + 0.3, a - 0.6];
  return [
    `Un profil de plongée donne quatre altitudes, en mètres : ${shuffle(L).map((x) => nf(rnd(x, 2))).join(' ; ')}. Le niveau de la mer est l’altitude 0.`,
    N('Donner l’altitude la plus basse, en mètres.', rnd(L[0], 2), 'Le nombre négatif le plus éloigné de zéro est le plus petit.'),
    N('Donner l’altitude négative la plus proche de la surface, en mètres.', rnd(L[2], 2), 'On cherche le nombre négatif le plus proche de zéro.'),
    C(`Quelle altitude est comprise entre ${nf(rnd(L[1], 2))} et ${nf(rnd(L[2], 2))} ?`, nf(-a), [nf(rnd(-a - 0.1, 2)), nf(rnd(-a - 0.2, 2)), nf(rnd(-a + 0.5, 2))], `${nf(rnd(L[1], 2))} < ${-a < 0 ? '−' + a : a} < ${nf(rnd(L[2], 2))}`),
    N('Calculer la distance entre l’altitude la plus basse et la surface, en mètres.', rnd(-L[0], 2), 'C’est la distance à zéro.')
  ];
});
PLUS('rel_add', 2, () => {
  const a = R(3, 9), b = R(10, 18), c = R(2, 8);
  return [
    `On étudie le calcul A = −${a} + ${b} − ${c} + ${a}.`,
    C('Quel regroupement rend le calcul plus rapide ?', `−${a} et ${a}, car ce sont des opposés`, [`${b} et ${a}, car ils sont positifs`, `−${a} et ${b}, car ils sont au début`, `${c} et ${a}, car ils sont à la fin`], `La somme de −${a} et de ${a} est nulle.`),
    N('Calculer A.', b - c, `${b} − ${c} = ${b - c}`),
    N(`Trouver le nombre à ajouter à A pour obtenir −1.`, -1 - b + c, `−1 − ${b - c} = −${b - c + 1}`)
  ];
});
PLUS('rel_add', 2, () => {
  const a = R(4, 9), b = a + R(3, 9);
  return [
    `Un point A a pour abscisse −${b} et un point B a pour abscisse −${a} sur une droite graduée.`,
    N('Calculer la distance AB.', b - a, `−${a} − (−${b}) = −${a} + ${b} = ${b - a}`),
    N('Le point C a pour abscisse 5. Calculer la distance BC.', 5 + a, `5 − (−${a}) = 5 + ${a} = ${5 + a}`),
    C('Comment calcule-t-on toujours la distance entre deux points d’une droite graduée ?', 'La plus grande abscisse moins la plus petite', ['La somme des deux abscisses', 'La plus petite abscisse moins la plus grande', 'La somme des distances à zéro'], 'Une distance est toujours positive.')
  ];
});
PLUS('rel_add', 3, () => {
  const a = R(3, 8), b = R(2, 7), c = R(9, 15);
  return [
    `On complète l’égalité ${a} − … = ${c}.`,
    N('Trouver le nombre manquant.', a - c, `${a} − (−${c - a}) = ${a} + ${c - a} = ${c}`),
    N(`Trouver le nombre qui complète … + ${c} = −${b}.`, -b - c, `−${b} − ${c} = −${b + c}`),
    C('Quel calcul a un résultat positif ?', `−${b} − (−${c})`, [`−${b} − ${c}`, `${b} − ${c}`, `−${c} + ${b}`], `−${b} + ${c} = ${c - b}`),
    N(`Calculer ${b} − (${a} − ${c}).`, b - a + c, `${b} − (−${c - a}) = ${b} + ${c - a} = ${b + c - a}`)
  ];
});
PLUS('rel_add', 3, () => {
  const d = R(8, 15) * 10, a = R(13, 18) * 10, b = R(3, 7) * 10;
  return [
    br(`Un compte bancaire affiche ${d} €.`, `On retire ${a} €.`, `Puis on dépose ${b} €.`, 'La banque prélève enfin 8 € de frais.'),
    N('Calculer le solde après le retrait, en euros.', d - a, `${d} − ${a} = −${a - d}`),
    N('Calculer le solde final, en euros.', d - a + b - 8, `${nf(d - a)} + ${b} − 8 = ${nf(d - a + b - 8)}`),
    N('Calculer la somme à déposer pour atteindre 100 €, en euros.', 100 - (d - a + b - 8), `100 − ${s(d - a + b - 8)} = ${100 - (d - a + b - 8)}`),
    C('Quel dépôt aurait évité d’être à découvert juste après le retrait ?', `${a - d} € avant le retrait`, [`${a - d - 10} € avant le retrait`, `${a - d} € après le retrait`, '8 € avant le retrait'], `Il manquait ${a - d} €.`)
  ];
});
PLUS('b_repere', 2, () => {
  const a = R(1, 4), b = R(1, 4);
  return [
    br(`Dans un repère, A a pour coordonnées (−${a} ; ${b}).`, 'B a la même abscisse que A et une ordonnée opposée.', 'C a la même ordonnée que A et une abscisse opposée.'),
    X('Donner les coordonnées de B et de C.', (f) => [`B (${f(-a)} ; ${f(-b)})`, `C (${f(a)} ; ${f(b)})`], 'On change un seul signe à chaque fois.'),
    X('Calculer des distances, en unités.', (f) => [`AB = ${f(2 * b)}`, `AC = ${f(2 * a)}`], `${b} − (−${b}) = ${2 * b} et ${a} − (−${a}) = ${2 * a}`),
    C('Sur quel axe se trouve le milieu du segment [AC] ?', 'L’axe des ordonnées', ['L’axe des abscisses', 'Aucun des deux axes', 'Les deux axes'], 'Les abscisses de A et de C sont opposées : celle du milieu est 0.')
  ];
});
PLUS('b_repere', 2, () => {
  const x = R(2, 5), y = R(2, 5);
  return [
    'Les axes d’un repère partagent le plan en quatre zones.',
    C('Quel point est situé à gauche de l’axe des ordonnées et au-dessus de l’axe des abscisses ?', `(−${x} ; ${y})`, [`(${x} ; −${y})`, `(−${x} ; −${y})`, `(${x} ; ${y})`], 'À gauche, l’abscisse est négative. Au-dessus, l’ordonnée est positive.'),
    X('Donner les coordonnées du point situé sur l’axe des abscisses, 4 unités à gauche de l’origine.', (f) => [`(${f(-4)} ; ${f(0)})`], 'Sur l’axe des abscisses, l’ordonnée est nulle.'),
    X(`Partir du point (${x} ; −${y}), puis monter de ${y + 1} unités et aller de ${x + 2} unités vers la gauche. Donner l’arrivée.`, (f) => [`(${f(-2)} ; ${f(1)})`], `${x} − ${x + 2} = −2 et −${y} + ${y + 1} = 1`)
  ];
});
PLUS('b_repere', 3, () => {
  const a = R(1, 3), h = R(3, 5), b = a + R(3, 5);
  return [
    `Dans un repère, on place A(−${a} ; −1), B(${b} ; −1) et C(${b - 1} ; ${h}).`,
    N('Calculer AB, en unités.', a + b, `${b} − (−${a}) = ${a + b}`),
    N('Calculer la hauteur du triangle ABC qui passe par C, en unités.', h + 1, `[AB] est horizontal : ${h} − (−1) = ${h + 1}.`),
    N('Calculer l’aire du triangle ABC, en unités d’aire.', ((a + b) * (h + 1)) / 2, `{${a + b} × ${h + 1}|2} = ${nf(((a + b) * (h + 1)) / 2)}`),
    C('On déplace C horizontalement. Que devient l’aire du triangle ?', 'Elle ne change pas', ['Elle augmente', 'Elle diminue', 'Elle est doublée'], 'La base et la hauteur gardent les mêmes longueurs.')
  ];
});
PLUS('b_repere', 3, () => {
  const a = R(1, 3), b = R(1, 3), d = R(2, 4), e = R(1, 2);
  return [
    `ABCD est un parallélogramme, avec A(−${a} ; −${b}), B(${a} ; −${b}) et C(${a + e} ; ${d}).`,
    X('Décrire le déplacement de B à C.', (f) => [`${f(e)} vers la droite, puis ${f(d + b)} vers le haut`], `${a + e} − ${a} = ${e} et ${d} − (−${b}) = ${d + b}`),
    X('En déduire les coordonnées de D.', (f) => [`D (${f(e - a)} ; ${f(d)})`], 'On fait le même déplacement à partir de A.'),
    X('Calculer les coordonnées du milieu de [AC].', (f) => [`(${f(e / 2)} ; ${f((d - b) / 2)})`], `{−${a} + ${a + e}|2} = ${nf(e / 2)} et {−${b} + ${d}|2} = ${nf((d - b) / 2)}`)
  ];
});
PLUS('frac_simpl', 2, () => {
  const a = pick([2, 3, 5]), b = pick([7, 8, 9].filter((z) => z % a)), k = pick([6, 12]);
  return [
    `On veut simplifier la fraction {${a * k}|${b * k}}.`,
    X('La simplifier une première fois par 2.', (f) => [`{${f((a * k) / 2)}|${f((b * k) / 2)}}`], 'On divise le numérateur et le dénominateur par 2.'),
    X('Continuer jusqu’à la fraction irréductible.', (f) => [f.fr(a, b)], `On peut encore diviser par ${k / 2}.`),
    N('Par quel nombre aurait-on pu simplifier en une seule étape ?', k, `{${a * k}|${k}} = ${a} et {${b * k}|${k}} = ${b}`)
  ];
});
PLUS('frac_simpl', 2, () => {
  const h = pick([10, 15, 20, 45]), g = pgcd(h, 60);
  return [
    `Une séance dure 1 heure. Les ${h} premières minutes sont consacrées aux échauffements.`,
    X('Écrire la fraction de la séance consacrée aux échauffements, puis la simplifier.', (f) => [`{${f(h)}|60} = {${f(h / g)}|${60 / g}}`], `On divise le numérateur et le dénominateur par ${g}.`),
    X('Écrire la fraction irréductible du temps restant.', (f) => [f.fr((60 - h) / g, 60 / g)], `60 − ${h} = ${60 - h} minutes, puis on simplifie par ${g}.`),
    C('Quelle fraction d’heure représentent 36 minutes ?', '{3|5}', ['{36|100}', '{2|3}', '{3|6}'], '{36|60} = {3|5}, en divisant par 12.')
  ];
});
PLUS('frac_simpl', 3, () => {
  const n = pick([3, 5, 7]), d = pick([8, 10, 11].filter((z) => pgcd(z, n) === 1)), k = R(4, 7);
  return [
    `Une fraction est égale à {${n}|${d}}. La somme de son numérateur et de son dénominateur est ${(n + d) * k}.`,
    N('Calculer la somme du numérateur et du dénominateur de la fraction irréductible.', n + d, `${n} + ${d} = ${n + d}`),
    N('Par quel nombre cette somme a-t-elle été multipliée ?', k, `{${(n + d) * k}|${n + d}} = ${k}`),
    X('Trouver la fraction cherchée.', (f) => [`{${f(n * k)}|${f(d * k)}}`], `On multiplie le numérateur et le dénominateur par ${k}.`),
    C('Pourquoi ne peut-on pas ajouter le même nombre en haut et en bas ?', 'Cela change la valeur de la fraction', ['Cela donne un nombre décimal', 'Le dénominateur devient trop grand', 'Le numérateur doit rester fixe'], 'Seules la multiplication et la division gardent des fractions égales.')
  ];
});
PLUS('frac_simpl', 3, () => {
  const x = R(3, 9), d = pick([12, 15, 20]), n = pick([5, 7]), m = pick([2, 3]);
  return [
    `On cherche le nombre qui rend les fractions {${n}|${d}} et {…|${d * m}} égales, puis on les compare à {1|2}.`,
    N('Trouver le numérateur manquant.', n * m, `Le dénominateur est multiplié par ${m} : ${n} × ${m} = ${n * m}.`),
    C(`Comment comparer {${n}|${d}} et {1|2} ?`, 2 * n < d ? `{${n}|${d}} est plus petit` : `{${n}|${d}} est plus grand`, [2 * n < d ? `{${n}|${d}} est plus grand` : `{${n}|${d}} est plus petit`, 'Elles sont égales', 'Il manque une information'], `La moitié de ${d} est ${nf(d / 2)}, et le numérateur est ${n}.`),
    X(`Simplifier {${6 * x}|${10 * x}}.`, (f) => [f.fr(3, 5)], `On divise le numérateur et le dénominateur par ${2 * x}.`)
  ];
});
PLUS('frac_add', 2, () => {
  const a = R(1, 3), b = pick([1, 3, 5]);
  return [
    `Une barrique est remplie aux {${a}|4}. On y ajoute {${b}|8} de sa contenance.`,
    X('Écrire la première fraction avec le dénominateur 8.', (f) => [`{${a}|4} = {${f(2 * a)}|8}`], 'On multiplie le numérateur et le dénominateur par 2.'),
    X('Calculer la somme.', (f) => [`{${f(2 * a + b)}|8}`], `${2 * a} + ${b} = ${2 * a + b}`),
    C('Que peut-on conclure ?', 2 * a + b > 8 ? 'La barrique déborde' : 'La barrique ne déborde pas', [2 * a + b > 8 ? 'La barrique ne déborde pas' : 'La barrique déborde', 'Il faut connaître la contenance pour conclure'], `On compare ${2 * a + b} huitièmes à 8 huitièmes.`)
  ];
});
PLUS('frac_add', 2, () => {
  const d = pick([5, 7, 9]), n = R(2, 4), k = R(2, 3);
  return [
    `On étudie le calcul B = ${k} − {${n}|${d}}.`,
    X(`Écrire ${k} sous forme de fraction.`, (f) => [`${k} = {${f(k * d)}|${d}}`], `${k} × ${d} = ${k * d}`),
    X('Calculer B.', (f) => [`{${f(k * d - n)}|${d}}`], `${k * d} − ${n} = ${k * d - n}`),
    X('Écrire B avec un entier et une fraction plus petite que 1.', (f) => [`B = ${f(k - 1)} + {${f(d - n)}|${d}}`], `${k * d - n} = ${d} × ${k - 1} + ${d - n}`)
  ];
});
PLUS('frac_add', 3, () => {
  const a = pick([2, 3]), T = pick([240, 360, 480]);
  return [
    `Un parcours de ${T} km est fait en trois étapes. La première représente {1|${a}} du parcours, la deuxième {1|4} et la troisième le reste.`,
    X('Calculer la fraction des deux premières étapes.', (f) => [`{1|${a}} + {1|4} = {${f(12 / a + 3)}|12}`], `{1|${a}} = {${12 / a}|12} et {1|4} = {3|12}`),
    X('Calculer la fraction de la troisième étape.', (f) => [`{${f(9 - 12 / a)}|12}`], `12 − ${12 / a + 3} = ${9 - 12 / a}`),
    N('Calculer la longueur de la troisième étape, en kilomètres.', (T * (9 - 12 / a)) / 12, `{${T}|12} = ${T / 12} et ${9 - 12 / a} × ${T / 12} = ${(T * (9 - 12 / a)) / 12}`),
    C('Comment contrôler les trois fractions ?', 'Leur somme doit être égale à 1', ['Leur produit doit être égal à 1', 'Elles doivent être égales', 'Leur somme doit être égale à 12'], 'Les trois étapes forment tout le parcours.')
  ];
});
PLUS('frac_add', 3, () => {
  const b = R(2, 5), d = pick([6, 9, 12]);
  return [
    `On complète l’égalité {${b}|3} + … = ${b}.`,
    X(`Écrire ${b} avec le dénominateur 3.`, (f) => [`{${f(3 * b)}|3}`], `3 × ${b} = ${3 * b}`),
    X('Trouver la fraction manquante.', (f) => [`{${f(2 * b)}|3}`], `${3 * b} − ${b} = ${2 * b}`),
    X(`Écrire cette fraction avec le dénominateur ${d}.`, (f) => [`{${f((2 * b * d) / 3)}|${d}}`], `On multiplie le numérateur et le dénominateur par ${d / 3}.`),
    C(`Une personne répond 0, car elle calcule ${b} − ${b}. Quelle est son erreur ?`, 'Elle a soustrait le numérateur à l’entier', ['Elle a oublié de simplifier', 'Elle a inversé la fraction', 'Elle a ajouté au lieu de soustraire'], `L’entier ${b} vaut ${3 * b} tiers, et non ${b} tiers.`)
  ];
});
PLUS('b_ecritures', 2, () => {
  const n = pick([7, 9, 11, 13]), d = pick([20, 25, 50]);
  return [
    `Un questionnaire compte ${d} questions. Une élève en réussit ${n}.`,
    X('Écrire la part de réussite avec le dénominateur 100.', (f) => [`{${n}|${d}} = {${f((n * 100) / d)}|100}`], `On multiplie le numérateur et le dénominateur par ${100 / d}.`),
    X('En déduire deux autres écritures.', (f) => [`Écriture décimale : ${f(n / d)}`, `Pourcentage : ${f((n * 100) / d)} %`], `{${(n * 100) / d}|100} = ${nf(n / d)}`),
    N('Calculer le nombre de réussites qu’il faudrait pour obtenir 60 %.', 0.6 * d, `0,6 × ${d} = ${nf(0.6 * d)}`)
  ];
});
PLUS('b_ecritures', 2, () => {
  const a = R(1, 3), q = pick([1, 3]);
  return [
    `Un sac pèse ${a} kg et {${q}|4} de kilogramme.`,
    X('Écrire cette masse.', (f) => [`En écriture décimale : ${f(a + q / 4)} kg`, `En grammes : ${f(1000 * a + 250 * q)} g`, `En une seule fraction : {${f(4 * a + q)}|4} kg`], `{${q}|4} = ${nf(q / 4)} et ${a} = {${4 * a}|4}`),
    N('Deux sacs identiques sont posés sur une balance. Calculer la masse affichée, en kilogrammes.', 2 * a + q / 2, `2 × ${nf(a + q / 4)} = ${nf(2 * a + q / 2)}`),
    C(`Quelle écriture est aussi égale à ${nf(a + q / 4)} ?`, `${100 * a + 25 * q} %`, [`${nf(a + q / 4)} %`, `{${4 * a + q}|100}`, `${10 * a + q} %`], `${nf(a + q / 4)} × 100 = ${100 * a + 25 * q}`)
  ];
});
PLUS('b_ecritures', 3, () => {
  const p = pick([12, 15, 35]);
  return [
    br('Quatre villes donnent la part de trajets faits à vélo.', `• A : ${p} %`, `• B : {1|${p === 35 ? 4 : 8}}`, `• C : ${nf(p / 100 + 0.02)}`, '• D : {1|5}'),
    X('Écrire les quatre parts en écriture décimale.', (f) => [`A : ${f(p / 100)}`, `B : ${f(p === 35 ? 0.25 : 0.125)}`, `C : ${f(rnd(p / 100 + 0.02, 2))}`, `D : ${f(0.2)}`], 'On écrit chaque nombre sous la même forme pour comparer.'),
    C('Quelle ville a la plus grande part de trajets à vélo ?', p === 35 ? 'C' : 'D', p === 35 ? ['A', 'B', 'D'] : ['A', 'B', 'C'], p === 35 ? '0,37 est le plus grand des quatre nombres.' : '0,2 est le plus grand des quatre nombres.'),
    N('Calculer l’écart entre les villes C et A, en points de pourcentage.', 2, `${p + 2} − ${p} = 2`)
  ];
});
PLUS('b_ecritures', 3, () => {
  const d = pick([3, 6, 7]);
  return [
    `On cherche différentes écritures de la fraction {1|${d}}.`,
    N('Donner sa valeur arrondie au centième.', rnd(1 / d, 2), 'On divise 1 par le dénominateur, puis on regarde le chiffre des millièmes.'),
    C('Cette valeur arrondie est-elle égale à la fraction ?', 'Non, la division ne s’arrête jamais', ['Oui, car on a gardé deux décimales', 'Oui, car la fraction est petite', 'Non, car une fraction est toujours plus grande'], `${d} × ${nf(rnd(1 / d, 2))} = ${nf(rnd(d * rnd(1 / d, 2), 2))}, et non 1.`),
    C('Quelle fraction a une écriture décimale exacte ?', '{3|8}', ['{2|3}', '{5|7}', '{4|9}'], '{3|8} = 0,375'),
    X('Encadrer la fraction par deux pourcentages entiers qui se suivent.', (f) => [`${f(Math.floor(100 / d))} % < {1|${d}} < ${f(Math.floor(100 / d) + 1)} %`], `On divise 100 par ${d}.`)
  ];
});
PLUS('substitution', 2, () => {
  const a = R(2, 5), b = R(2, 9), x = R(2, 6);
  return [
    `On donne les expressions A = ${a}_x + ${b} et B = ${a}(_x + ${b}).`,
    X(`Calculer A et B pour _x = ${x}.`, (f) => [`A = ${f(a * x + b)}`, `B = ${f(a * (x + b))}`], `${a} × ${x} + ${b} = ${a * x + b} et ${a} × ${x + b} = ${a * (x + b)}`),
    N('Calculer B − A pour cette valeur.', (a - 1) * b, `${a * (x + b)} − ${a * x + b} = ${(a - 1) * b}`),
    N('Calculer B − A pour _x = 0.', (a - 1) * b, `${a * b} − ${b} = ${(a - 1) * b}`)
  ];
});
PLUS('substitution', 2, () => {
  const L = R(6, 12), l = R(2, 5);
  return [
    'Le périmètre d’un rectangle de longueur _L et de largeur _l est donné par P = 2_L + 2_l. Son aire est donnée par A = _L × _l.',
    X(`Calculer P et A pour _L = ${L} et _l = ${l}.`, (f) => [`P = ${f(2 * L + 2 * l)}`, `A = ${f(L * l)}`], `2 × ${L} + 2 × ${l} = ${2 * L + 2 * l} et ${L} × ${l} = ${L * l}`),
    N(`Calculer P pour un carré de côté ${l}.`, 4 * l, `_L = _l = ${l} : 2 × ${l} + 2 × ${l} = ${4 * l}`),
    C('Quelle expression donne aussi le périmètre ?', '2(_L + _l)', ['2_L + _l', '2_L × 2_l', '4(_L + _l)'], 'On additionne la longueur et la largeur, puis on double.')
  ];
});
PLUS('substitution', 3, () => {
  const a = R(2, 4), b = R(1, 5), x = R(3, 6);
  return [
    `On affirme : « ${a}_x + ${b} est toujours égal à ${a + b}_x ».`,
    X(`Tester avec _x = 1.`, (f) => [`${a} × 1 + ${b} = ${f(a + b)}`, `${a + b} × 1 = ${f(a + b)}`], 'Les deux résultats sont égaux.'),
    X(`Tester avec _x = ${x}.`, (f) => [`${a} × ${x} + ${b} = ${f(a * x + b)}`, `${a + b} × ${x} = ${f((a + b) * x)}`], 'Les deux résultats sont différents.'),
    C('Que peut-on conclure ?', 'L’affirmation est fausse : un seul contre-exemple suffit', ['L’affirmation est vraie, car elle marche pour 1', 'On ne peut rien conclure avec deux essais', 'L’affirmation est vraie pour les petits nombres'], 'Une égalité vraie pour une valeur ne l’est pas toujours pour les autres.')
  ];
});
PLUS('substitution', 3, () => {
  const a = R(3, 6), b = R(4, 9), x = R(4, 8);
  return [
    `On cherche la valeur de _x pour laquelle ${a}_x + ${b} = ${a * x + b}.`,
    X('Essayer deux valeurs.', (f) => [`_x = ${x - 1} : ${f(a * (x - 1) + b)}`, `_x = ${x + 1} : ${f(a * (x + 1) + b)}`], `${a} × ${x - 1} + ${b} = ${a * (x - 1) + b} et ${a} × ${x + 1} + ${b} = ${a * (x + 1) + b}`),
    N('En déduire la valeur de _x.', x, `${a * x + b} est au milieu des deux résultats : ${a} × ${x} + ${b} = ${a * x + b}.`),
    N(`Calculer _x^{2} − ${a} pour cette valeur.`, x * x - a, `${x} × ${x} − ${a} = ${x * x - a}`)
  ];
});
PLUS('reduire', 2, () => {
  const a = R(3, 8), b = R(2, 5), c = R(2, 6);
  return [
    `Une personne pense à un nombre _x. Elle le multiplie par ${a}, ajoute ${c}, puis ajoute encore ${b} fois le nombre de départ.`,
    C('Quelle expression traduit ce calcul ?', `${a}_x + ${c} + ${b}_x`, [`${a}_x × ${c} + ${b}_x`, `${a}_x + ${c} + ${b}`, `${a}(_x + ${c}) + ${b}`], 'On traduit les étapes dans l’ordre.'),
    X('Réduire cette expression.', (f) => [`${f(a + b)}_x + ${f(c)}`], `${a}_x + ${b}_x = ${a + b}_x`),
    N('Calculer le résultat pour _x = 10.', 10 * (a + b) + c, `${a + b} × 10 + ${c} = ${10 * (a + b) + c}`)
  ];
});
PLUS('reduire', 2, () => {
  const a = R(4, 8), b = R(2, a - 1), c = R(6, 12), d = R(2, 5);
  return [
    `On considère B = ${a}_x + ${c} − ${b}_x − ${d}.`,
    X('Réduire B.', (f) => [`B = ${f(a - b)}_x + ${f(c - d)}`], `${a}_x − ${b}_x = ${a - b}_x et ${c} − ${d} = ${c - d}`),
    X('Calculer B pour _x = 3 avec les deux écritures.', (f) => [`Écriture de départ : ${f(a * 3 + c - b * 3 - d)}`, `Écriture réduite : ${f((a - b) * 3 + c - d)}`], 'Les deux résultats doivent être égaux.'),
    C('À quoi sert ce contrôle ?', 'À repérer une erreur de réduction', ['À prouver que B est positif', 'À trouver la valeur de _x', 'À supprimer les lettres'], 'Deux écritures d’une même expression donnent toujours le même résultat.')
  ];
});
PLUS('reduire', 3, () => {
  const a = R(3, 6), b = R(2, 4), c = R(5, 9);
  return [
    `Une salle rectangulaire a pour longueur ${a}_x + ${c} et pour largeur ${b}_x, en mètres.`,
    X('Écrire le demi-périmètre sous forme réduite.', (f) => [`${f(a + b)}_x + ${f(c)}`], `${a}_x + ${c} + ${b}_x = ${a + b}_x + ${c}`),
    X('Écrire le périmètre sous forme réduite.', (f) => [`${f(2 * a + 2 * b)}_x + ${f(2 * c)}`], 'On double chaque terme du demi-périmètre.'),
    N('Calculer la longueur de la salle pour _x = 2, en mètres.', 2 * a + c, `${a} × 2 + ${c} = ${2 * a + c}`),
    N(`Le périmètre mesure ${(2 * a + 2 * b) * 4 + 2 * c} m. Calculer _x.`, 4, `${(2 * a + 2 * b) * 4 + 2 * c} − ${2 * c} = ${(2 * a + 2 * b) * 4} et {${(2 * a + 2 * b) * 4}|${2 * a + 2 * b}} = 4`)
  ];
});
PLUS('reduire', 3, () => {
  const n = R(3, 8);
  return [
    `On ajoute trois nombres entiers qui se suivent. Le premier est noté _n.`,
    X('Écrire les deux autres nombres.', (f) => [`_n + ${f(1)}`, `_n + ${f(2)}`], 'Chaque nombre dépasse le précédent de 1.'),
    X('Réduire la somme des trois nombres.', (f) => [`${f(3)}_n + ${f(3)}`], '_n + _n + 1 + _n + 2 = 3_n + 3'),
    C('Que peut-on dire de cette somme ?', 'C’est le triple du nombre du milieu', ['C’est toujours un nombre pair', 'C’est le triple du premier nombre', 'C’est le double du dernier nombre'], '3_n + 3 = 3(_n + 1)'),
    N(`La somme est ${3 * (n * 7 + 1)}. Trouver le premier nombre.`, n * 7, `Le nombre du milieu est {${3 * (n * 7 + 1)}|3} = ${n * 7 + 1}.`)
  ];
});
PLUS('b_devfact', 2, () => {
  const k = R(3, 7), a = R(2, 9), b = R(2, 5);
  return [
    `On considère l’expression A = ${k}(${b}_x + ${a}).`,
    X('Développer A.', (f) => [`A = ${f(k * b)}_x + ${f(k * a)}`], `${k} × ${b}_x = ${k * b}_x et ${k} × ${a} = ${k * a}`),
    C('Une personne oublie de multiplier le second terme. Quel résultat faux obtient-elle ?', `${k * b}_x + ${a}`, [`${k * b}_x + ${k + a}`, `${k + b}_x + ${k * a}`, `${b}_x + ${k * a}`], 'Le facteur doit multiplier chaque terme de la parenthèse.'),
    N('Calculer A pour _x = 2.', k * (2 * b + a), `${k} × ${2 * b + a} = ${k * (2 * b + a)}`)
  ];
});
PLUS('b_devfact', 2, () => {
  const k = pick([2, 3, 5]), a = R(2, 6), b = pick([1, 3, 5, 7].filter((z) => pgcd(z, a) === 1));
  return [
    `On veut factoriser B = ${k * a}_x + ${k * b}.`,
    N(`Trouver le plus grand facteur commun à ${k * a} et ${k * b}.`, k, `${k * a} = ${k} × ${a} et ${k * b} = ${k} × ${b}`),
    X('Factoriser B.', (f) => [`B = ${f(k)}(${f(a)}_x + ${f(b)})`], 'On place le facteur commun devant la parenthèse.'),
    C('Comment vérifier une factorisation ?', 'En développant le résultat', ['En remplaçant _x par 0 seulement', 'En réduisant la parenthèse', 'En multipliant par le facteur commun'], 'Développer et factoriser sont deux opérations inverses.')
  ];
});
PLUS('b_devfact', 3, () => {
  const k = R(2, 5), a = R(2, 6), b = R(2, 4), c = R(1, 6);
  return [
    `On considère C = ${k}(_x + ${a}) + ${b}(_x + ${c}).`,
    X('Développer et réduire C.', (f) => [`C = ${f(k + b)}_x + ${f(k * a + b * c)}`], `${k}_x + ${k * a} + ${b}_x + ${b * c}`),
    N('Calculer C pour _x = 0.', k * a + b * c, 'Il reste le terme sans _x.'),
    N(`Trouver la valeur de _x pour laquelle C = ${(k + b) * 6 + k * a + b * c}.`, 6, `${k + b}_x = ${(k + b) * 6}, donc _x = 6.`)
  ];
});
PLUS('b_devfact', 3, () => {
  const a = R(3, 9), k = R(2, 6);
  return [
    br('Voici un programme de calcul :', '• Choisir un nombre _x', `• Ajouter ${a}`, `• Multiplier par ${k}`, `• Soustraire ${k} fois le nombre choisi`),
    C('Quelle expression traduit ce programme ?', `${k}(_x + ${a}) − ${k}_x`, [`${k}_x + ${a} − ${k}_x`, `${k}(_x + ${a}) − ${k}`, `_x + ${a} × ${k} − ${k}_x`], 'L’addition est faite avant la multiplication : il faut des parenthèses.'),
    N('Développer et réduire cette expression. Donner le résultat.', k * a, `${k}_x + ${k * a} − ${k}_x = ${k * a}`),
    C('Que montre ce calcul ?', 'Le résultat ne dépend pas du nombre choisi', ['Le résultat est toujours 0', 'Le résultat est le double du nombre choisi', 'Le programme ne marche pas avec 0'], 'Les termes en _x s’annulent.')
  ];
});
PLUS('c_eq5', 2, () => {
  const a = R(3, 7), b = R(4, 15), x = R(3, 9);
  return [
    `${a} ballons identiques et une pompe à ${b} € coûtent ${a * x + b} €. On note _x le prix d’un ballon, en euros.`,
    C('Quelle équation traduit la situation ?', `${a}_x + ${b} = ${a * x + b}`, [`${a + b}_x = ${a * x + b}`, `${a}(_x + ${b}) = ${a * x + b}`, `${a}_x = ${a * x + b} + ${b}`], 'Le prix des ballons dépend de _x, pas celui de la pompe.'),
    X('Résoudre l’équation.', (f) => [`${a}_x = ${f(a * x)}`, `_x = ${f(x)}`], `${a * x + b} − ${b} = ${a * x} et {${a * x}|${a}} = ${x}`),
    N('Calculer le prix de 10 ballons sans la pompe, en euros.', 10 * x, `10 × ${x} = ${10 * x}`)
  ];
});
PLUS('c_eq5', 2, () => {
  const a = R(2, 6), b = R(3, 9), x = R(4, 9);
  return [
    `On veut résoudre ${a}_x − ${b} = ${a * x - b}.`,
    C('Quelle opération fait-on d’abord sur les deux membres ?', `Ajouter ${b}`, [`Soustraire ${b}`, `Diviser par ${a}`, `Multiplier par ${a}`], `On veut isoler ${a}_x.`),
    X('Résoudre l’équation.', (f) => [`${a}_x = ${f(a * x)}`, `_x = ${f(x)}`], `${a * x - b} + ${b} = ${a * x} et {${a * x}|${a}} = ${x}`),
    N(`Le nombre 1 n’est pas solution. Calculer le premier membre pour _x = 1.`, a - b, `${a} × 1 − ${b} = ${nf(a - b)}`)
  ];
});
PLUS('c_eq5', 3, () => {
  const d = R(3, 8), x = R(6, 14);
  return [
    `Dans un triangle isocèle, chacun des deux côtés égaux mesure _x cm. La base mesure ${d} cm de moins qu’un côté égal. Le périmètre est ${3 * x - d} cm.`,
    X('Écrire le périmètre en fonction de _x.', (f) => [`${f(3)}_x − ${f(d)}`], `_x + _x + _x − ${d} = 3_x − ${d}`),
    N('Calculer _x.', x, `3_x = ${3 * x - d} + ${d} = ${3 * x}, donc _x = ${x}.`),
    N('Calculer la longueur de la base, en centimètres.', x - d, `${x} − ${d} = ${x - d}`),
    C('Comment contrôler ces résultats ?', `En calculant ${x} + ${x} + ${x - d}`, [`En calculant ${x} + ${x - d}`, `En calculant 3 × ${x}`, `En calculant ${x} × ${x - d}`], `La somme des trois côtés est ${3 * x - d}.`)
  ];
});
PLUS('c_eq5', 3, () => {
  const x = R(7, 15), e = R(4, 9);
  return [
    `Deux personnes se partagent ${3 * x + e} €. La seconde reçoit le double de la première, plus ${e} €. On note _x la part de la première.`,
    C('Quelle équation traduit la situation ?', `3_x + ${e} = ${3 * x + e}`, [`2_x + ${e} = ${3 * x + e}`, `3_x = ${3 * x + e} + ${e}`, `2(_x + ${e}) = ${3 * x + e}`], `_x + 2_x + ${e} = 3_x + ${e}`),
    X('Calculer les deux parts.', (f) => [`Première personne : ${f(x)} €`, `Seconde personne : ${f(2 * x + e)} €`], `3_x = ${3 * x}, donc _x = ${x}. Puis 2 × ${x} + ${e} = ${2 * x + e}.`),
    N('Calculer la somme que la seconde doit donner pour que les parts soient égales, en euros.', (x + e) / 2, `L’écart est ${x + e} €. On en donne la moitié.`)
  ];
});
PLUS('n_parall', 2, () => {
  const a = R(48, 78);
  return [
    `Deux droites parallèles sont coupées par une sécante. Un des huit angles formés mesure ${a}°.`,
    N('Donner la mesure de l’angle correspondant, en degrés.', a, 'Les droites sont parallèles : les angles correspondants sont égaux.'),
    N('Calculer la mesure d’un angle voisin, sur la même sécante, en degrés.', 180 - a, `180 − ${a} = ${180 - a}`),
    N(`Compter les angles de ${a}° parmi les huit angles.`, 4, 'Il y en a deux à chaque point d’intersection.')
  ];
});
PLUS('n_parall', 2, () => {
  const a = R(35, 60), b = R(61, 85);
  return [
    br('Deux droites (d) et (e) sont coupées par deux sécantes différentes.', `Avec la première sécante, deux angles alternes internes mesurent ${a}° et ${a}°.`, `Avec la seconde sécante, un angle formé avec (d) mesure ${b}°.`),
    C('Que peut-on dire des droites (d) et (e) ?', 'Elles sont parallèles', ['Elles sont perpendiculaires', 'Elles se coupent', 'On ne peut rien dire'], 'Deux angles alternes internes égaux prouvent que les droites sont parallèles.'),
    N('Calculer l’angle alterne interne formé avec (e) par la seconde sécante, en degrés.', b, 'Les droites sont parallèles : les angles alternes internes sont égaux.'),
    N('Les deux sécantes et la droite (e) forment un triangle. Deux de ses angles ont les mesures données. Calculer le troisième, en degrés.', 180 - a - b, `180 − ${a} − ${b} = ${180 - a - b}`)
  ];
});
PLUS('n_parall', 3, () => {
  const a = R(40, 65), b = R(25, 38);
  return [
    br('Deux droites (d) et (e) sont parallèles. Un point P est placé entre elles.', `Un segment relie P à un point de (d) et fait un angle de ${a}° avec (d).`, `Un autre segment relie P à un point de (e) et fait un angle de ${b}° avec (e), du même côté.`, 'On trace par P la parallèle à (d).'),
    C('Que peut-on dire de cette parallèle et de la droite (e) ?', 'Elles sont parallèles', ['Elles sont sécantes', 'Elles sont perpendiculaires', 'On ne peut rien dire'], 'Deux droites parallèles à une même droite sont parallèles entre elles.'),
    X('Donner les deux angles formés au point P avec cette parallèle.', (f) => [`Avec le premier segment : ${f(a)}°`, `Avec le second segment : ${f(b)}°`], 'Ce sont des angles alternes internes.'),
    N('Calculer l’angle entre les deux segments, en degrés.', a + b, `${a} + ${b} = ${a + b}`)
  ];
});
PLUS('n_parall', 3, () => {
  const a = R(50, 75);
  return [
    `ABCD est un trapèze : les droites (AB) et (CD) sont parallèles. L’angle DAB mesure ${a}° et l’angle ABC mesure ${a + 10}°.`,
    N('Calculer l’angle ADC, en degrés.', 180 - a, `Les deux angles le long de [AD] ont pour somme 180° : 180 − ${a} = ${180 - a}.`),
    N('Calculer l’angle BCD, en degrés.', 170 - a, `180 − ${a + 10} = ${170 - a}`),
    N('Calculer la somme des quatre angles du trapèze, en degrés.', 360, `${a} + ${a + 10} + ${170 - a} + ${180 - a} = 360`),
    C('Pour quelles mesures des angles en A et en B le trapèze serait-il un rectangle ?', '90° et 90°', ['60° et 120°', '45° et 45°', '80° et 100°'], 'Les quatre angles seraient alors droits.')
  ];
});
PLUS('b_somang', 2, () => {
  const x = R(25, 40);
  return [
    `Dans un triangle, un angle mesure ${x}° et un autre mesure le double.`,
    N('Calculer la mesure du deuxième angle, en degrés.', 2 * x, `2 × ${x} = ${2 * x}`),
    N('Calculer la mesure du troisième angle, en degrés.', 180 - 3 * x, `180 − ${x} − ${2 * x} = ${180 - 3 * x}`),
    N('Pour quelle mesure du plus petit angle le troisième serait-il droit ? Donner la réponse en degrés.', 30, 'Il resterait 90° pour 3 parts égales : {90|3} = 30.')
  ];
});
PLUS('b_somang', 2, () => {
  const a = R(35, 50), b = R(55, 75);
  return [
    `Un triangle ABC a un angle A de ${a}° et un angle B de ${b}°. On prolonge le côté [BC] au-delà de C jusqu’à un point D.`,
    N('Calculer l’angle ACB, en degrés.', 180 - a - b, `180 − ${a} − ${b} = ${180 - a - b}`),
    N('Calculer l’angle ACD, en degrés.', a + b, `B, C et D sont alignés : 180 − ${180 - a - b} = ${a + b}.`),
    C('Que remarque-t-on ?', 'L’angle ACD est la somme des angles A et B', ['L’angle ACD est le double de l’angle A', 'L’angle ACD est égal à l’angle ACB', 'L’angle ACD est toujours droit'], `${a} + ${b} = ${a + b}`)
  ];
});
PLUS('b_somang', 3, () => {
  const k = pick([[1, 2, 3], [2, 3, 4], [1, 4, 4], [2, 3, 5]]), t = k[0] + k[1] + k[2], u = 180 / t;
  return [
    `Les angles d’un triangle sont proportionnels à ${k[0]}, ${k[1]} et ${k[2]}.`,
    N('Calculer la valeur d’une part, en degrés.', u, `Il y a ${t} parts en tout : {180|${t}} = ${u}.`),
    X('Calculer les trois angles.', (f) => k.map((z, i) => `${['Premier', 'Deuxième', 'Troisième'][i]} angle : ${f(z * u)}°`), `On multiplie chaque nombre de parts par ${u}.`),
    C('Quelle est la nature de ce triangle ?', k[2] * u === 90 ? 'Rectangle' : k[1] === k[2] ? 'Isocèle' : 'Quelconque', ['Rectangle', 'Isocèle', 'Quelconque', 'Équilatéral'].filter((z) => z !== (k[2] * u === 90 ? 'Rectangle' : k[1] === k[2] ? 'Isocèle' : 'Quelconque')), 'On regarde si un angle est droit ou si deux angles sont égaux.')
  ];
});
PLUS('b_somang', 3, () => {
  const a = R(20, 35) * 2;
  return [
    `ABC est un triangle isocèle en A, avec un angle A de ${a}°. La bissectrice de l’angle B coupe [AC] en D.`,
    N('Calculer l’angle ABC, en degrés.', 90 - a / 2, `{180 − ${a}|2} = ${90 - a / 2}`),
    N('Calculer l’angle DBC, en degrés.', 45 - a / 4, `{${90 - a / 2}|2} = ${nf(45 - a / 4)}`),
    N('Calculer l’angle BDC, en degrés.', 180 - (90 - a / 2) - (45 - a / 4), `180 − ${90 - a / 2} − ${nf(45 - a / 4)} = ${nf(45 + (3 * a) / 4)}`)
  ];
});
PLUS('c_ineg', 2, () => {
  const a = R(4, 7), b = a + R(2, 4);
  return [
    `Un triangle a deux côtés de ${a} cm et ${b} cm. Le troisième côté est un nombre entier de centimètres.`,
    X('Trouver les valeurs extrêmes du troisième côté.', (f) => [`La plus petite : ${f(b - a + 1)} cm`, `La plus grande : ${f(a + b - 1)} cm`], `Il doit être plus grand que ${b} − ${a} = ${b - a} et plus petit que ${a} + ${b} = ${a + b}.`),
    N('Compter les valeurs possibles.', 2 * a - 1, `De ${b - a + 1} à ${a + b - 1}, il y a ${2 * a - 1} nombres entiers.`),
    C('Le triangle est isocèle. Quelle longueur peut avoir le troisième côté ?', `${a} cm ou ${b} cm`, [`${a + b} cm`, `${b - a} cm`, 'Aucune'], 'Il doit être égal à l’un des deux autres côtés, et les deux cas sont possibles.')
  ];
});
PLUS('c_ineg', 2, () => {
  const A = pick([24, 30, 36]), b = pick([6, 12]);
  return [
    `Un triangle a une aire de ${A} cm². L’un de ses côtés mesure ${b} cm.`,
    N('Calculer l’aire du rectangle qui aurait ce côté et la même hauteur, en cm².', 2 * A, `L’aire du triangle est la moitié de celle du rectangle : 2 × ${A} = ${2 * A}.`),
    N('Calculer la hauteur relative à ce côté, en centimètres.', (2 * A) / b, `{${2 * A}|${b}} = ${(2 * A) / b}`),
    C('On trace une médiane de ce triangle. Que peut-on dire des deux triangles obtenus ?', 'Ils ont la même aire', ['Ils sont isocèles', 'Ils ont le même périmètre', 'Ils sont rectangles'], 'Ils ont des bases égales et la même hauteur.')
  ];
});
PLUS('c_ineg', 3, () => {
  const p = pick([12, 15, 18]);
  return [
    `Avec une ficelle de ${p} cm, on veut former un triangle dont les côtés sont des nombres entiers de centimètres.`,
    N('Donner la plus grande longueur possible pour un côté, en centimètres.', p % 2 ? (p - 1) / 2 : p / 2 - 1, `Un côté doit être plus court que la somme des deux autres, donc plus court que ${nf(p / 2)} cm.`),
    N('Le triangle est équilatéral. Calculer la longueur d’un côté, en centimètres.', p / 3, `{${p}|3} = ${p / 3}`),
    C('Quels côtés sont impossibles ?', `2 cm, ${p / 3 - 1} cm et ${p - 2 - p / 3 + 1} cm`, [`${p / 3} cm, ${p / 3 - 1} cm et ${p / 3 + 1} cm`, `${p / 3} cm, ${p / 3} cm et ${p / 3} cm`], `2 + ${p / 3 - 1} = ${p / 3 + 1}, et c’est plus petit que ${p - 1 - p / 3}.`)
  ];
});
PLUS('c_ineg', 3, () => {
  const a = pick([6, 8, 10]), h = R(4, 7), b = pick([8, 10, 12].filter((z) => z !== a && z > h));
  return [
    `Un triangle ABC a un côté [BC] de ${a} cm et une hauteur issue de A de ${h} cm. Le côté [AC] mesure ${b} cm.`,
    N('Calculer l’aire du triangle, en cm².', (a * h) / 2, `{${a} × ${h}|2} = ${(a * h) / 2}`),
    N('Calculer la hauteur issue de B, en centimètres. Arrondir au dixième si besoin.', rnd((a * h) / b, 1), `L’aire ne change pas : {2 × ${(a * h) / 2}|${b}} ${rnd((a * h) / b, 1) === (a * h) / b ? '=' : '≈'} ${nf(rnd((a * h) / b, 1))}`),
    C('Quelle hauteur est la plus courte dans un triangle ?', 'Celle qui est relative au plus grand côté', ['Celle qui est relative au plus petit côté', 'Elles sont toujours égales', 'Celle qui part du plus grand angle aigu'], 'L’aire est la même : plus le côté est grand, plus la hauteur est petite.')
  ];
});
PLUS('c_symc', 2, () => {
  const a = R(1, 5), b = R(1, 5), m = R(1, 3);
  return [
    `Dans un repère, A a pour coordonnées (${a} ; −${b}). On utilise d’abord la symétrie de centre O, l’origine.`,
    X('Donner les coordonnées du symétrique A′ de A.', (f) => [`A′ (${f(-a)} ; ${f(b)})`], 'Les deux coordonnées changent de signe.'),
    X(`Le symétrique de A par rapport au point I(${a + m} ; −${b}) est B. Donner les coordonnées de B.`, (f) => [`B (${f(a + 2 * m)} ; ${f(-b)})`], `I est le milieu de [AB] : on avance encore de ${m}.`),
    C('Que peut-on dire des segments [AB] et de son symétrique par rapport à O ?', 'Ils sont parallèles et de même longueur', ['Ils sont perpendiculaires', 'Ils se coupent en O', 'Le second est deux fois plus long'], 'La symétrie centrale conserve les longueurs et transforme une droite en une droite parallèle.')
  ];
});
PLUS('c_symc', 3, () => {
  const a = R(4, 8), b = R(5, 9), x = R(40, 70);
  return [
    br(`Un triangle ABC vérifie AB = ${a} cm, AC = ${b} cm et un angle A de ${x}°.`, 'I est le milieu de [BC]. D est le symétrique de A par rapport à I.'),
    X('Donner les longueurs de la figure.', (f) => [`CD = ${f(a)} cm`, `BD = ${f(b)} cm`], 'B et C sont symétriques par rapport à I, comme A et D.'),
    C('Quelle est la nature du quadrilatère ABDC ?', 'Un parallélogramme', ['Un losange', 'Un rectangle', 'Un trapèze seulement'], 'Ses diagonales [AD] et [BC] se coupent en leur milieu I.'),
    N('Calculer l’angle ABD, en degrés.', 180 - x, `Deux angles voisins d’un parallélogramme ont pour somme 180° : 180 − ${x} = ${180 - x}.`)
  ];
});
PLUS('b_transfo', 2, () => {
  const a = R(2, 5), b = R(1, 4), x = R(1, 3), y = R(1, 3);
  return [
    `Une translation transforme A(${x} ; ${y}) en A′(${x + a} ; ${y - b}).`,
    X('Décrire cette translation.', (f) => [`${f(a)} vers la droite, puis ${f(b)} vers le bas`], `${x + a} − ${x} = ${a} et l’ordonnée diminue de ${b}.`),
    X('Donner l’image du point B(0 ; 4).', (f) => [`(${f(a)} ; ${f(4 - b)})`], 'On applique le même déplacement.'),
    X('Quel point a pour image l’origine O ?', (f) => [`(${f(-a)} ; ${f(b)})`], 'On fait le déplacement inverse à partir de (0 ; 0).')
  ];
});
PLUS('b_transfo', 3, () => {
  const d = R(3, 6);
  return [
    br(`Deux droites parallèles (d) et (e) sont distantes de ${d} cm.`, 'On construit le symétrique F′ d’une figure F par rapport à (d), puis le symétrique F″ de F′ par rapport à (e).'),
    C('Quelle transformation fait passer directement de F à F″ ?', 'Une translation', ['Une symétrie axiale', 'Une symétrie centrale', 'Aucune'], 'La figure est retournée deux fois : elle retrouve son sens de départ.'),
    N('Calculer la distance entre un point de F et son image dans F″, en centimètres.', 2 * d, `Le déplacement est le double de la distance entre les droites : 2 × ${d} = ${2 * d}.`),
    C('Les deux droites sont maintenant perpendiculaires. Quelle transformation obtient-on ?', 'Une symétrie centrale', ['Une translation', 'Une symétrie axiale', 'La figure ne bouge pas'], 'La figure a fait un demi-tour autour du point commun aux deux droites.')
  ];
});
PLUS('n_parallelo', 2, () => {
  const a = R(50, 75), x = R(5, 9), p = 2 * (x + x + 3);
  return [
    `Un parallélogramme ABCD a un périmètre de ${p} cm. Le côté [AB] mesure ${x + 3} cm et l’angle A mesure ${a}°.`,
    N('Calculer BC, en centimètres.', x, `{${p}|2} = ${p / 2} et ${p / 2} − ${x + 3} = ${x}`),
    X('Calculer les autres angles.', (f) => [`Angle B : ${f(180 - a)}°`, `Angle C : ${f(a)}°`], `180 − ${a} = ${180 - a}, et les angles opposés sont égaux.`),
    C('Pour quelle mesure de l’angle A serait-ce un rectangle ?', '90°', ['45°', '60°', '180°'], 'Les quatre angles seraient droits.')
  ];
});
PLUS('n_parallelo', 2, () => {
  const b = R(6, 10), h = R(3, 5);
  return [
    `Un parallélogramme a une base de ${b} cm et une hauteur correspondante de ${h} cm. L’autre côté mesure ${nf(h + 2)} cm.`,
    N('Calculer son aire, en cm².', b * h, `${b} × ${h} = ${b * h}`),
    N('Calculer la hauteur relative à l’autre côté, en centimètres. Arrondir au dixième si besoin.', rnd((b * h) / (h + 2), 1), `{${b * h}|${h + 2}} ${rnd((b * h) / (h + 2), 1) === (b * h) / (h + 2) ? '=' : '≈'} ${nf(rnd((b * h) / (h + 2), 1))}`),
    N('Une diagonale partage le parallélogramme en deux triangles. Calculer l’aire de chacun, en cm².', (b * h) / 2, `Les deux triangles sont superposables : {${b * h}|2} = ${nf((b * h) / 2)}.`)
  ];
});
PLUS('n_parallelo', 3, () => {
  const a = R(4, 8), b = R(3, 6), c = R(5, 9);
  return [
    `ABCD est un parallélogramme de centre O. On donne OA = ${a} cm, BD = ${2 * b} cm et AB = ${c} cm.`,
    X('Calculer des longueurs.', (f) => [`AC = ${f(2 * a)} cm`, `OB = ${f(b)} cm`], 'O est le milieu de chaque diagonale.'),
    N('Calculer le périmètre du triangle OCD, en centimètres.', a + b + c, `OC + OD + CD = ${a} + ${b} + ${c} = ${a + b + c}`),
    C('Pourquoi les triangles OAB et OCD sont-ils superposables ?', 'Ils sont symétriques par rapport à O', ['Ils ont un côté commun', 'Ils sont isocèles', 'Ils sont rectangles'], 'O est le centre de symétrie du parallélogramme.'),
    C('Quelle condition ferait de ABCD un rectangle ?', 'OA = OB', ['OA = OC', 'OB = OD', 'AB = CD'], 'Les diagonales auraient alors la même longueur. Les autres égalités sont toujours vraies.')
  ];
});
PLUS('n_parallelo', 3, () => {
  const a = R(4, 7), b = R(6, 9), h = R(3, 5);
  return [
    `Un terrain a la forme d’un trapèze. On le complète avec un trapèze identique, retourné, pour former un parallélogramme. Les côtés parallèles du trapèze mesurent ${a} m et ${b} m, et sa hauteur est ${h} m.`,
    N('Calculer la base du parallélogramme, en mètres.', a + b, `${a} + ${b} = ${a + b}`),
    N('Calculer l’aire du parallélogramme, en m².', (a + b) * h, `${a + b} × ${h} = ${(a + b) * h}`),
    N('En déduire l’aire du trapèze, en m².', ((a + b) * h) / 2, `{${(a + b) * h}|2} = ${nf(((a + b) * h) / 2)}`)
  ];
});
PLUS('c_quadpart', 2, () => {
  const a = R(5, 9), x = R(25, 40);
  return [
    `ABCD est un losange de côté ${a} cm. L’angle BAC, entre un côté et la diagonale [AC], mesure ${x}°.`,
    N('Calculer le périmètre du losange, en centimètres.', 4 * a, `4 × ${a} = ${4 * a}`),
    N('Calculer l’angle BAD, en degrés.', 2 * x, `La diagonale est une bissectrice : 2 × ${x} = ${2 * x}.`),
    N('Calculer l’angle ABC, en degrés.', 180 - 2 * x, `Deux angles voisins ont pour somme 180° : 180 − ${2 * x} = ${180 - 2 * x}.`)
  ];
});
PLUS('c_quadpart', 2, () => {
  const d = R(4, 9) * 2, x = R(50, 70);
  return [
    `ABCD est un rectangle de centre O. La diagonale [AC] mesure ${d} cm et l’angle AOB mesure ${x}°.`,
    N('Calculer OB, en centimètres.', d / 2, `Les diagonales d’un rectangle ont la même longueur et le même milieu : {${d}|2} = ${d / 2}.`),
    C('Quelle est la nature du triangle AOB ?', 'Isocèle en O', ['Équilatéral', 'Rectangle en O', 'Isocèle en A'], 'OA = OB'),
    N('Calculer l’angle OAB, en degrés.', (180 - x) / 2, `{180 − ${x}|2} = ${nf((180 - x) / 2)}`),
    C('Pour quelle mesure de l’angle AOB le rectangle est-il un carré ?', '90°', ['60°', '45°', '120°'], 'Les diagonales d’un carré sont perpendiculaires.')
  ];
});
PLUS('c_quadpart', 3, () => {
  const a = R(4, 7);
  return [
    `Un parallélogramme a deux côtés consécutifs qui mesurent ${a}_x − 3 et ${a - 2}_x + 5, en centimètres.`,
    C('Quelle condition fait de ce parallélogramme un losange ?', 'Ces deux côtés ont la même longueur', ['Ces deux côtés sont perpendiculaires', 'Les deux diagonales ont la même longueur', 'La somme des deux côtés est 180'], 'Un parallélogramme qui a deux côtés consécutifs égaux est un losange.'),
    X('Tester _x = 4.', (f) => [`Premier côté : ${f(4 * a - 3)} cm`, `Second côté : ${f(4 * (a - 2) + 5)} cm`], `${a} × 4 − 3 = ${4 * a - 3} et ${a - 2} × 4 + 5 = ${4 * (a - 2) + 5}`),
    N('Calculer alors le périmètre du losange, en centimètres.', 4 * (4 * a - 3), `4 × ${4 * a - 3} = ${4 * (4 * a - 3)}`)
  ];
});
PLUS('c_quadpart', 3, () => {
  const a = R(6, 12);
  return [
    br('On joint les milieux des quatre côtés consécutifs d’un rectangle.', `Les diagonales du rectangle mesurent ${2 * a} cm.`, `Chaque côté du nouveau quadrilatère mesure la moitié d’une diagonale.`),
    N('Calculer la longueur de chaque côté du nouveau quadrilatère, en centimètres.', a, `{${2 * a}|2} = ${a}`),
    C('Quelle est la nature du nouveau quadrilatère ?', 'Un losange', ['Un rectangle', 'Un carré dans tous les cas', 'Un trapèze'], 'Ses quatre côtés ont la même longueur.'),
    N('Calculer son périmètre, en centimètres.', 4 * a, `4 × ${a} = ${4 * a}`),
    C('À partir de quel rectangle obtient-on un carré ?', 'Un carré', ['Un rectangle deux fois plus long que large', 'Un rectangle de périmètre 40 cm', 'Aucun'], 'Les angles du nouveau quadrilatère sont droits seulement si les demi-côtés sont égaux.')
  ];
});
PLUS('aires', 2, () => {
  const L = R(8, 14), l = R(5, 7), b = pick([2, 4]), h = R(2, 4);
  return [
    `Une façade est un rectangle de ${L} m sur ${l} m, surmonté d’un triangle de même base et de hauteur ${h} m. Elle contient une ouverture de ${b} m².`,
    X('Calculer les aires.', (f) => [`Rectangle : ${f(L * l)} m²`, `Triangle : ${f((L * h) / 2)} m²`], `${L} × ${l} = ${L * l} et {${L} × ${h}|2} = ${nf((L * h) / 2)}`),
    N('Calculer l’aire à peindre, en m².', L * l + (L * h) / 2 - b, `${L * l} + ${nf((L * h) / 2)} − ${b} = ${nf(L * l + (L * h) / 2 - b)}`),
    N('Un pot couvre 15 m². Calculer le nombre de pots à acheter.', Math.ceil((L * l + (L * h) / 2 - b) / 15), 'On divise l’aire par 15, puis on arrondit à l’entier supérieur.')
  ];
});
PLUS('aires', 2, () => {
  const r = pick([2, 3, 5]), L = R(8, 12) + 2 * r;
  return [
    `Une table est formée d’un rectangle de ${L} dm sur ${2 * r} dm et de deux demi-disques de rayon ${r} dm, placés aux extrémités. On prend 3,14 pour π.`,
    N('Calculer l’aire du rectangle, en dm².', 2 * r * L, `${L} × ${2 * r} = ${2 * r * L}`),
    N('Calculer l’aire totale des deux demi-disques, en dm².', rnd(3.14 * r * r, 2), `Ils forment un disque entier : 3,14 × ${r} × ${r} = ${nf(rnd(3.14 * r * r, 2))}.`),
    N('Calculer le périmètre de la table, en dm.', rnd(2 * L + 6.28 * r, 2), `2 × ${L} + 3,14 × ${2 * r} = ${2 * L} + ${nf(rnd(6.28 * r, 2))} = ${nf(rnd(2 * L + 6.28 * r, 2))}`)
  ];
});
PLUS('aires', 3, () => {
  const R1 = pick([5, 10]), e = pick([1, 2]), R2 = R1 + e;
  return [
    `Une allée circulaire de ${e} m de large entoure un bassin de ${R1} m de rayon. On prend 3,14 pour π.`,
    N('Calculer le rayon du grand disque, en mètres.', R2, `${R1} + ${e} = ${R2}`),
    N('Calculer l’aire de l’allée, en m².', rnd(3.14 * (R2 * R2 - R1 * R1), 2), `3,14 × ${R2} × ${R2} − 3,14 × ${R1} × ${R1} = ${nf(rnd(3.14 * R2 * R2, 2))} − ${nf(rnd(3.14 * R1 * R1, 2))} = ${nf(rnd(3.14 * (R2 * R2 - R1 * R1), 2))}`),
    C(`Une personne calcule l’aire d’un disque de rayon ${e} m. Quelle est son erreur ?`, 'Elle soustrait les rayons avant de calculer les aires', ['Elle confond aire et périmètre', 'Elle oublie le nombre π', 'Elle utilise le diamètre'], 'Il faut soustraire les aires, et non les rayons.'),
    N('Calculer la longueur du bord extérieur, en mètres.', rnd(6.28 * R2, 2), `2 × 3,14 × ${R2} = ${nf(rnd(6.28 * R2, 2))}`)
  ];
});
PLUS('aires', 3, () => {
  const c = pick([4, 6, 8]), k = pick([1.5, 2, 3]);
  return [
    `Une photo carrée de ${c} cm de côté est agrandie : chaque longueur est multipliée par ${nf(k)}.`,
    X('Calculer les mesures de la photo agrandie.', (f) => [`Côté : ${f(c * k)} cm`, `Périmètre : ${f(4 * c * k)} cm`, `Aire : ${f(c * c * k * k)} cm²`], `${c} × ${nf(k)} = ${nf(c * k)}`),
    N('Par quel nombre l’aire a-t-elle été multipliée ?', k * k, `{${nf(c * c * k * k)}|${c * c}} = ${nf(k * k)}`),
    N(`L’encre pour la petite photo coûte 0,20 €. Calculer le coût de l’encre pour la grande, en euros.`, rnd(0.2 * k * k, 2), `L’encre dépend de l’aire : 0,2 × ${nf(k * k)} = ${nf(rnd(0.2 * k * k, 2))}.`)
  ];
});
PLUS('c_patron', 2, () => {
  const a = R(4, 7), b = R(3, a - 1), h = R(8, 12);
  return [
    `Une boîte en carton est un pavé droit de ${a} cm sur ${b} cm, et de ${h} cm de haut. On dessine son patron.`,
    X('Calculer l’aire des faces.', (f) => [`Les deux bases : ${f(2 * a * b)} cm²`, `Les quatre faces latérales : ${f(2 * (a + b) * h)} cm²`], `2 × ${a} × ${b} = ${2 * a * b} et ${2 * (a + b)} × ${h} = ${2 * (a + b) * h}`),
    N('Calculer l’aire totale de carton, en cm².', 2 * a * b + 2 * (a + b) * h, `${2 * a * b} + ${2 * (a + b) * h} = ${2 * a * b + 2 * (a + b) * h}`),
    N('La boîte n’a finalement pas de couvercle. Calculer la nouvelle aire, en cm².', a * b + 2 * (a + b) * h, `On enlève une base de ${a * b} cm².`)
  ];
});
PLUS('c_patron', 2, () => {
  const L = pick([31.4, 62.8, 94.2]), h = R(10, 20), r = L / 6.28;
  return [
    `Une feuille rectangulaire de ${nf(L)} cm sur ${h} cm est enroulée pour former un cylindre de ${h} cm de haut. On prend 3,14 pour π.`,
    N('Calculer le diamètre du cylindre, en centimètres.', 2 * r, `La longueur de la feuille fait le tour de la base : {${nf(L)}|3,14} = ${nf(2 * r)}.`),
    N('Calculer le rayon de la base, en centimètres.', r, `{${nf(2 * r)}|2} = ${nf(r)}`),
    N('Calculer l’aire d’un disque pour fermer le cylindre, en cm².', rnd(3.14 * r * r, 2), `3,14 × ${nf(r)} × ${nf(r)} = ${nf(rnd(3.14 * r * r, 2))}`)
  ];
});
PLUS('c_patron', 3, () => {
  const c = pick([10, 12, 15]), h = pick([20, 25, 30]);
  return [
    `Un emballage est un prisme droit de ${h} cm de haut. Sa base est un triangle équilatéral de ${c} cm de côté.`,
    X('Décrire les faces latérales.', (f) => [`Nombre : ${f(3)}`, `Dimensions de chacune : ${f(c)} cm sur ${f(h)} cm`], 'Il y a une face latérale par côté de la base.'),
    N('Calculer l’aire latérale, en cm².', 3 * c * h, `3 × ${c} × ${h} = ${3 * c * h}`),
    N('On colle du ruban sur toutes les arêtes. Calculer la longueur de ruban, en centimètres.', 6 * c + 3 * h, `6 arêtes de ${c} cm et 3 arêtes de ${h} cm : ${6 * c} + ${3 * h} = ${6 * c + 3 * h}.`),
    C('Sur un patron, combien de côtés d’une base triangulaire sont collés à un rectangle ?', 'Un seul', ['Deux', 'Les trois', 'Aucun'], 'Les deux autres côtés viennent se placer quand on plie.')
  ];
});
PLUS('c_patron', 3, () => {
  const a = R(3, 6);
  return [
    `On dispose d’un carton de ${4 * a} cm sur ${3 * a} cm. On y dessine le patron d’un cube de ${a} cm d’arête, en forme de croix.`,
    N('Calculer l’aire du patron, en cm².', 6 * a * a, `6 × ${a} × ${a} = ${6 * a * a}`),
    N('Calculer l’aire des chutes, en cm².', 6 * a * a, `${4 * a} × ${3 * a} − ${6 * a * a} = ${12 * a * a} − ${6 * a * a} = ${6 * a * a}`),
    C('Quelle part du carton est perdue ?', 'La moitié', ['Le quart', 'Le tiers', 'Les deux tiers'], `{${6 * a * a}|${12 * a * a}} = {1|2}`),
    N('Compter les côtés de carrés qu’il reste à coller après pliage.', 7, 'Un cube a 12 arêtes, et 5 sont déjà des plis du patron : 12 − 5 = 7.')
  ];
});
PLUS('volumes', 2, () => {
  const r = pick([5, 10]), h = pick([12, 20]), d = pick([2, 3]);
  return [
    `Un vase cylindrique a un rayon intérieur de ${r} cm et une hauteur de ${h} cm. Il est rempli jusqu’à ${d} cm du bord. On prend 3,14 pour π.`,
    N('Calculer la hauteur d’eau, en centimètres.', h - d, `${h} − ${d} = ${h - d}`),
    N('Calculer le volume d’eau, en cm³.', rnd(3.14 * r * r * (h - d), 2), `3,14 × ${r} × ${r} × ${h - d} = ${nf(rnd(3.14 * r * r * (h - d), 2))}`),
    N('Convertir ce volume en litres. Arrondir au dixième.', rnd((3.14 * r * r * (h - d)) / 1000, 1), '1 L = 1 000 cm³')
  ];
});
PLUS('volumes', 3, () => {
  const L = pick([20, 25, 40]), l = pick([10, 20]), m = pick([2, 3]), v = L * l * m;
  return [
    `Une cuve en forme de pavé droit a une base de ${L} cm sur ${l} cm. On y plonge une pierre : le niveau de l’eau monte de ${m} cm.`,
    C('Que mesure la quantité d’eau déplacée ?', 'Le volume de la pierre', ['La masse de la pierre', 'L’aire de la pierre', 'La hauteur de la pierre'], 'La pierre prend la place de l’eau.'),
    N('Calculer le volume de la pierre, en cm³.', v, `${L} × ${l} × ${m} = ${v}`),
    N('La pierre a une masse de 2,5 g par cm³. Calculer sa masse, en kilogrammes.', rnd((v * 2.5) / 1000, 3), `${v} × 2,5 = ${nf(v * 2.5)} g`),
    N(`On ajoute 1 litre d’eau. Calculer la montée du niveau, en centimètres.`, 1000 / (L * l), `1 L = 1 000 cm³ et {1 000|${L} × ${l}} = ${nf(1000 / (L * l))}`)
  ];
});
PLUS('b_recprop', 2, () => {
  const a = R(3, 6), k = pick([1.5, 2.5, 4]);
  return [
    `Un tableau donne des masses et des prix : ${a} kg pour ${nf(a * k)} €, ${2 * a} kg pour ${nf(2 * a * k)} € et 10 kg pour ${nf(10 * k - 2)} €.`,
    X('Calculer le prix d’un kilogramme pour deux colonnes.', (f) => [`${2 * a} kg : ${f(k)} €`, `10 kg : ${f(rnd(k - 0.2, 2))} €`], `{${nf(2 * a * k)}|${2 * a}} = ${nf(k)} et {${nf(10 * k - 2)}|10} = ${nf(rnd(k - 0.2, 2))}`),
    C('Que peut-on conclure ?', 'Le prix n’est pas proportionnel à la masse', ['Le prix est proportionnel à la masse', 'Il manque une colonne pour conclure', 'Le prix diminue quand la masse augmente'], 'Une seule colonne avec un autre quotient suffit.'),
    N('Calculer le prix de 10 kg s’il y avait proportionnalité, en euros.', 10 * k, `10 × ${nf(k)} = ${nf(10 * k)}`)
  ];
});
PLUS('b_recprop', 2, () => {
  const a = R(2, 4), b = R(3, 7);
  return [
    br('Deux programmes de calcul sont proposés.', `Programme 1 : multiplier par ${a + 1}.`, `Programme 2 : multiplier par ${a}, puis ajouter ${b}.`),
    X('Appliquer le programme 2.', (f) => [`À 1 : ${f(a + b)}`, `À 2 : ${f(2 * a + b)}`], `${a} + ${b} = ${a + b} et 2 × ${a} + ${b} = ${2 * a + b}`),
    C('Quel programme donne des résultats proportionnels aux nombres choisis ?', 'Le programme 1 seulement', ['Le programme 2 seulement', 'Les deux programmes', 'Aucun des deux'], `Avec le programme 2, le double de 1 ne donne pas le double de ${a + b}.`),
    N('Pour quel nombre de départ les deux programmes donnent-ils le même résultat ?', b, `Il faut compenser les ${b} ajoutés : ${a + 1} × ${b} = ${(a + 1) * b} et ${a} × ${b} + ${b} = ${(a + 1) * b}.`)
  ];
});
PLUS('b_recprop', 3, () => {
  const p = R(3, 6);
  return [
    br('Sur un graphique, trois droites représentent le prix selon le nombre d’articles.', `• Droite 1 : elle passe par (0 ; 0) et (4 ; ${4 * p}).`, `• Droite 2 : elle passe par (0 ; 5) et (4 ; ${4 * p + 5}).`, `• Droite 3 : elle passe par (2 ; ${2 * p + 2}) et (4 ; ${4 * p + 4}).`),
    C('Quelle droite ne traduit pas une situation de proportionnalité ?', 'La droite 2', ['La droite 1', 'La droite 3', 'Aucune'], 'Elle ne passe pas par l’origine : 0 article coûterait 5 €.'),
    X('Calculer le prix d’un article pour les deux autres droites.', (f) => [`Droite 1 : ${f(p)} €`, `Droite 3 : ${f(p + 1)} €`], `{${4 * p}|4} = ${p} et {${4 * p + 4}|4} = ${p + 1}`),
    N('Calculer le prix de 10 articles avec la droite 2, en euros.', 10 * p + 5, `Chaque article coûte ${p} €, plus 5 € au départ : 10 × ${p} + 5 = ${10 * p + 5}.`)
  ];
});
PLUS('b_recprop', 3, () => {
  const u = pick([5, 6, 8]);
  return [
    `Une voiture consomme ${u} L d’essence pour 100 km. On suppose que la consommation est proportionnelle à la distance.`,
    X('Calculer des consommations.', (f) => [`Pour 350 km : ${f(3.5 * u)} L`, `Pour 20 km : ${f(u / 5)} L`], `3,5 × ${u} = ${nf(3.5 * u)} et 0,2 × ${u} = ${nf(u / 5)}`),
    N(`Le réservoir contient 40 L. Calculer la distance possible, en kilomètres. Arrondir à l’unité si besoin.`, Math.round(4000 / u), `{40|${u}} × 100 ${4000 % u ? '≈' : '='} ${Math.round(4000 / u)}`),
    C('Pourquoi cette proportionnalité est-elle seulement un modèle ?', 'La consommation dépend aussi de la vitesse et du trafic', ['L’essence est un liquide', 'La distance n’est pas un nombre entier', 'Le réservoir a une contenance fixe'], 'En ville ou sur autoroute, la consommation réelle change.')
  ];
});
PLUS('pourcent', 2, () => {
  const t = pick([20, 25, 40]), n = pick([200, 400, 600]);
  return [
    `Dans un cinéma de ${n} places, ${(n * t) / 100} places sont occupées. Une heure plus tard, ${(n * (t + 30)) / 100} places sont occupées.`,
    X('Calculer le taux d’occupation, en pourcentage.', (f) => [`Au début : ${f(t)} %`, `Une heure plus tard : ${f(t + 30)} %`], `{${(n * t) / 100}|${n}} = {${t}|100}`),
    N('Calculer le nombre de personnes arrivées.', (n * 30) / 100, `${(n * (t + 30)) / 100} − ${(n * t) / 100} = ${(n * 30) / 100}`),
    N('Calculer le nombre de places à occuper encore pour atteindre 90 %.', (n * (60 - t)) / 100, `0,9 × ${n} = ${0.9 * n} et ${0.9 * n} − ${(n * (t + 30)) / 100} = ${(n * (60 - t)) / 100}`)
  ];
});
PLUS('pourcent', 3, () => {
  const t = pick([10, 20, 40, 60]), x = pick([150, 250, 350]);
  return [
    `Dans un collège, ${t} % des élèves viennent à pied, soit ${(x * t) / 100} élèves.`,
    N('Calculer le nombre d’élèves correspondant à 1 %.', x / 100, `{${nf((x * t) / 100)}|${t}} = ${nf(x / 100)}`),
    N('Calculer le nombre total d’élèves.', x, `100 × ${nf(x / 100)} = ${x}`),
    N(`Parmi les élèves qui viennent à pied, 20 % habitent à plus d’un kilomètre. Calculer leur part dans le collège, en pourcentage.`, t / 5, `20 % de ${t} % : 0,2 × ${t} = ${nf(t / 5)}.`),
    C(`Une personne calcule ${t} % de ${(x * t) / 100} pour trouver le total. Quelle est son erreur ?`, 'Elle prend une partie pour le tout', ['Elle oublie le signe %', 'Elle aurait dû ajouter les nombres', 'Elle arrondit trop tôt'], `${nf((x * t) / 100)} est déjà le résultat du pourcentage.`)
  ];
});
PLUS('c_depend', 2, () => {
  const a = R(4, 8), b = R(10, 20);
  return [
    `Une réserve contient ${b} L d’eau. Un robinet y verse ${a} L par minute. On note _t la durée en minutes et _V le volume en litres.`,
    C('Quelle formule convient ?', `_V = ${a}_t + ${b}`, [`_V = ${b}_t + ${a}`, `_V = ${a + b}_t`, `_V = ${b} − ${a}_t`], `On ajoute ${a} L à chaque minute, à partir de ${b} L.`),
    X('Calculer le volume.', (f) => [`Après 3 minutes : ${f(3 * a + b)} L`, `Après 30 secondes : ${f(a / 2 + b)} L`], '30 secondes sont égales à 0,5 minute.'),
    N(`La réserve peut contenir ${12 * a + b} L. Calculer la durée de remplissage, en minutes.`, 12, `${12 * a + b} − ${b} = ${12 * a} et {${12 * a}|${a}} = 12`)
  ];
});
PLUS('c_depend', 2, () => {
  const p = pick([20, 24, 30]);
  return [
    `Un rectangle a un périmètre de ${p} cm. On note _x sa largeur, en centimètres, et on étudie son aire.`,
    N('Calculer la somme de la longueur et de la largeur, en centimètres.', p / 2, `{${p}|2} = ${p / 2}`),
    X('Calculer l’aire pour deux largeurs.', (f) => [`_x = 2 : ${f(2 * (p / 2 - 2))} cm²`, `_x = 4 : ${f(4 * (p / 2 - 4))} cm²`], `La longueur est ${p / 2} − _x.`),
    C('L’aire est-elle proportionnelle à la largeur ?', 'Non, car l’aire ne double pas quand la largeur double', ['Oui, car elle augmente avec la largeur', 'Oui, car le périmètre est fixe', 'Non, car l’aire diminue toujours'], `Le double de ${2 * (p / 2 - 2)} est ${4 * (p / 2 - 2)}, et non ${4 * (p / 2 - 4)}.`)
  ];
});
PLUS('c_depend', 3, () => {
  const a = R(2, 4), b = R(12, 20), c = a + 2;
  return [
    br('Deux plantes sont mesurées chaque semaine. On note _n le nombre de semaines.', `Plante A : hauteur = ${a}_n + ${b}, en cm.`, `Plante B : hauteur = ${c}_n + ${b - 8}, en cm.`),
    X('Calculer les hauteurs après 2 semaines.', (f) => [`Plante A : ${f(2 * a + b)} cm`, `Plante B : ${f(2 * c + b - 8)} cm`], `2 × ${a} + ${b} = ${2 * a + b} et 2 × ${c} + ${b - 8} = ${2 * c + b - 8}`),
    N('Au départ, l’écart est de 8 cm. Calculer le nombre de centimètres rattrapés chaque semaine par la plante B.', 2, `${c} − ${a} = 2`),
    N('Trouver le nombre de semaines au bout duquel les hauteurs sont égales.', 4, '{8|2} = 4'),
    N('Calculer cette hauteur commune, en centimètres.', 4 * a + b, `4 × ${a} + ${b} = ${4 * a + b}`)
  ];
});
PLUS('c_depend', 3, () => {
  const k = pick([2, 3, 4]);
  return [
    br('Le tableau d’une expérience donne :', `• pour _x = 1, _y = ${k}`, `• pour _x = 2, _y = ${4 * k}`, `• pour _x = 3, _y = ${9 * k}`),
    C('Quelle formule convient pour les trois valeurs ?', `_y = ${k}_x^{2}`, [`_y = ${k}_x`, `_y = ${3 * k}_x − ${2 * k}`, `_y = _x^{2} + ${k - 1}`], `${k} × 1 = ${k} ; ${k} × 4 = ${4 * k} ; ${k} × 9 = ${9 * k}`),
    N('Calculer _y pour _x = 5.', 25 * k, `${k} × 25 = ${25 * k}`),
    N(`Trouver le nombre positif _x pour lequel _y = ${100 * k}.`, 10, `_x^{2} = 100, donc _x = 10.`),
    C('Quand _x est multiplié par 2, que devient _y ?', 'Il est multiplié par 4', ['Il est multiplié par 2', 'Il augmente de 2', 'Il est multiplié par 8'], `De _x = 1 à _x = 2, _y passe de ${k} à ${4 * k}.`)
  ];
});
PLUS('moyenne', 2, () => {
  const n = R(4, 6), m = R(11, 14), x = m + n + 1;
  return [
    `La moyenne de ${n} nombres est ${m}. On ajoute le nombre ${x} à la série.`,
    N(`Calculer la somme des ${n} premiers nombres.`, n * m, `${n} × ${m} = ${n * m}`),
    N('Calculer la nouvelle moyenne.', (n * m + x) / (n + 1), `{${n * m} + ${x}|${n + 1}} = {${n * m + x}|${n + 1}} = ${m + 1}`),
    C('Quel nombre aurait laissé la moyenne inchangée ?', String(m), [String(x), '0', String(n)], 'Ajouter une valeur égale à la moyenne ne la modifie pas.')
  ];
});
PLUS('moyenne', 2, () => {
  const L = [R(5, 9), R(10, 14), R(15, 19), R(20, 24)], t = L.reduce((p, c) => p + c, 0), k = pick([2, 3]);
  return [
    `Une série compte quatre valeurs : ${L.join(' ; ')}.`,
    N('Calculer la moyenne.', t / 4, `{${L.join(' + ')}|4} = {${t}|4} = ${nf(t / 4)}`),
    X(`On ajoute ${k} à chaque valeur. Calculer les nouveaux indicateurs.`, (f) => [`Moyenne : ${f(t / 4 + k)}`, `Étendue : ${f(L[3] - L[0])}`], 'La moyenne augmente autant que chaque valeur. L’étendue ne change pas.'),
    N('On double chaque valeur de la série de départ. Calculer la nouvelle étendue.', 2 * (L[3] - L[0]), `2 × ${L[3] - L[0]} = ${2 * (L[3] - L[0])}`)
  ];
});
PLUS('moyenne', 3, () => {
  const m = R(11, 14), e = pick([6, 8, 10]), a = m - R(2, 3), b = a + e, c = 3 * m - a - b;
  return [
    br('On cherche trois nombres.', `Leur moyenne est ${m}.`, `Leur étendue est ${e}.`, `Le plus petit est ${a}.`),
    N('Trouver le plus grand nombre.', b, `${a} + ${e} = ${b}`),
    N('Calculer la somme des trois nombres.', 3 * m, `3 × ${m} = ${3 * m}`),
    N('En déduire le troisième nombre.', c, `${3 * m} − ${a} − ${b} = ${c}`),
    C('Deux séries ont la même moyenne. Que peut-on dire de leurs étendues ?', 'Elles peuvent être très différentes', ['Elles sont égales', 'La plus grande série a la plus grande étendue', 'Elles sont plus petites que la moyenne'], 'La moyenne et l’étendue donnent deux informations différentes.')
  ];
});
PLUS('moyenne', 3, () => {
  const a = R(10, 13), b = a + 4, n = 10, p = 30;
  return [
    `Dans une classe, ${n} élèves ont une moyenne de ${a} et ${p} autres élèves ont une moyenne de ${b}.`,
    X('Calculer la somme des notes de chaque groupe.', (f) => [`Premier groupe : ${f(n * a)}`, `Second groupe : ${f(p * b)}`], `${n} × ${a} = ${n * a} et ${p} × ${b} = ${p * b}`),
    N('Calculer la moyenne de tous les élèves.', (n * a + p * b) / (n + p), `{${n * a + p * b}|${n + p}} = ${(n * a + p * b) / (n + p)}`),
    C(`Pourquoi cette moyenne est-elle plus proche de ${b} ?`, 'Le second groupe compte plus d’élèves', [`${b} est le plus grand nombre`, 'Le premier groupe a moins bien réussi', 'La moyenne est toujours arrondie vers le haut'], 'Le groupe le plus nombreux a le plus de poids.')
  ];
});
PLUS('frequence', 2, () => {
  const n = pick([50, 80, 200]), f1 = pick([0.15, 0.25]), f2 = pick([0.4, 0.45]);
  return [
    `Une enquête porte sur ${n} personnes. La réponse A a une fréquence de ${nf(f1)} et la réponse B une fréquence de ${nf(f2)}. Les autres ont choisi C.`,
    N('Calculer la fréquence de la réponse C.', rnd(1 - f1 - f2, 2), `1 − ${nf(f1)} − ${nf(f2)} = ${nf(rnd(1 - f1 - f2, 2))}`),
    N('Calculer la fréquence de la réponse « A ou B », en pourcentage.', rnd((f1 + f2) * 100, 0), `${nf(f1)} + ${nf(f2)} = ${nf(rnd(f1 + f2, 2))}`),
    C('Une fréquence de 1,2 est annoncée pour une réponse. Que peut-on en dire ?', 'C’est impossible', ['C’est la réponse la plus choisie', 'Elle correspond à 12 %', 'Elle correspond à 120 personnes'], 'Une fréquence est comprise entre 0 et 1.')
  ];
});
PLUS('frequence', 3, () => {
  const e = pick([12, 18, 24]), f0 = pick([0.15, 0.3, 0.4, 0.6]), ok = Math.round(e / f0);
  return [
    `Dans une série, une valeur a un effectif de ${e} et une fréquence de ${nf(f0)}.`,
    N('Calculer l’effectif total.', ok, `{${e}|${nf(f0)}} = ${ok}`),
    N('Une autre valeur a une fréquence de 5 %. Calculer son effectif.', ok * 0.05, `0,05 × ${ok} = ${nf(ok * 0.05)}`),
    C('On double tous les effectifs. Que deviennent les fréquences ?', 'Elles ne changent pas', ['Elles doublent', 'Elles sont divisées par 2', 'Leur somme devient 2'], 'L’effectif de chaque valeur et l’effectif total sont multipliés par le même nombre.')
  ];
});
PLUS('c_circ', 2, () => {
  const a = pick([72, 108, 144]), n = pick([50, 100, 200]);
  return [
    `Dans un diagramme circulaire, un secteur a un angle de ${a}°. L’enquête porte sur ${n} personnes.`,
    N('Calculer la fréquence correspondante, en pourcentage.', (a / 360) * 100, `{${a}|360} = ${nf(a / 360)}`),
    N('Calculer l’effectif de ce secteur.', (a * n) / 360, `${nf(a / 360)} × ${n} = ${(a * n) / 360}`),
    N('Un second secteur représente deux fois moins de personnes. Calculer son angle, en degrés.', a / 2, 'L’angle est proportionnel à l’effectif.')
  ];
});
PLUS('c_circ', 2, () => {
  const a = R(4, 7), b = R(6, 9), c = 20 - a - b;
  return [
    `Un club compte 20 membres : ${a} débutants, ${b} confirmés et ${c} experts.`,
    N('Calculer l’angle qui représente un membre, en degrés.', 18, '{360|20} = 18'),
    X('Calculer les angles du diagramme.', (f) => [`Débutants : ${f(18 * a)}°`, `Confirmés : ${f(18 * b)}°`, `Experts : ${f(18 * c)}°`], 'On multiplie chaque effectif par 18.'),
    N('Le diagramme est remplacé par un demi-disque. Calculer l’angle pour les débutants, en degrés.', 9 * a, `{180|20} = 9 et 9 × ${a} = ${9 * a}`)
  ];
});
PLUS('c_circ', 3, () => {
  const p = pick([10, 20]), q = pick([25, 35]);
  return [
    br('Un diagramme circulaire présente l’occupation d’un terrain.', `• Bâtiments : ${p} %`, `• Parking : ${q} %`, '• Pelouse : le reste', 'L’aire du parking est connue : ' + `${q * 20} m².`),
    N('Calculer l’aire totale du terrain, en m².', 2000, `${q} % correspondent à ${q * 20} m², donc 1 % correspond à 20 m².`),
    X('Calculer les données de la pelouse.', (f) => [`Pourcentage : ${f(100 - p - q)} %`, `Aire : ${f((100 - p - q) * 20)} m²`, `Angle : ${f((100 - p - q) * 3.6)}°`], `100 − ${p} − ${q} = ${100 - p - q}`),
    C('Quel reproche peut-on faire à un diagramme circulaire avec 15 secteurs ?', 'Les secteurs deviennent difficiles à comparer', ['La somme dépasse 360°', 'Les pourcentages sont faux', 'Il faut connaître l’aire du disque'], 'Un diagramme en barres est alors plus lisible.')
  ];
});
PLUS('c_circ', 3, () => {
  const x = R(30, 50);
  return [
    `Un diagramme circulaire a trois secteurs. Le deuxième angle est le double du premier. Le troisième mesure ${360 - 3 * x}°.`,
    N('Calculer la somme des deux premiers angles, en degrés.', 3 * x, `360 − ${360 - 3 * x} = ${3 * x}`),
    X('Calculer ces deux angles.', (f) => [`Premier angle : ${f(x)}°`, `Deuxième angle : ${f(2 * x)}°`], `{${3 * x}|3} = ${x}`),
    N('L’effectif total est 720. Calculer l’effectif du premier secteur.', 2 * x, `Chaque degré représente {720|360} = 2 personnes : 2 × ${x} = ${2 * x}.`)
  ];
});
PLUS('probas', 2, () => {
  const n = pick([20, 30]), a = n === 20 ? 5 : 6;
  return [
    `Un sac contient ${n} jetons numérotés de 1 à ${n}. On tire un jeton au hasard.`,
    X('Calculer des probabilités.', (f) => [`Obtenir un multiple de 5 : {${f(n / 5)}|${n}}`, `Obtenir un nombre inférieur ou égal à ${a} : {${f(a)}|${n}}`], `Il y a ${n / 5} multiples de 5.`),
    C('Quel événement a une probabilité de {1|2} ?', 'Obtenir un nombre pair', ['Obtenir un nombre supérieur à 2', 'Obtenir 1 ou 2', 'Obtenir un multiple de 3'], `Il y a ${n / 2} nombres pairs sur ${n}.`),
    N('Calculer la probabilité de ne pas obtenir un multiple de 5, en écriture décimale.', 0.8, `1 − 0,2 = 0,8`)
  ];
});
PLUS('probas', 2, () => {
  const a = R(1, 4), k = pick([10, 20]);
  return [
    `La probabilité qu’une ampoule soit défectueuse est ${nf(a / 100)}. Un carton contient ${k * 10} ampoules.`,
    N('Calculer la probabilité qu’une ampoule fonctionne.', 1 - a / 100, `1 − ${nf(a / 100)} = ${nf(1 - a / 100)}`),
    N('Calculer le nombre d’ampoules défectueuses attendu dans le carton.', (a * k) / 10, `${nf(a / 100)} × ${k * 10} = ${nf((a * k) / 10)}`),
    C('Le carton contient en réalité une ampoule défectueuse de plus. Que peut-on en penser ?', 'C’est un écart normal dû au hasard', ['La probabilité est forcément fausse', 'Les ampoules suivantes fonctionneront toutes', 'Il manque une ampoule dans le carton'], 'Le nombre attendu est une moyenne, pas une certitude.')
  ];
});
PLUS('probas', 3, () => {
  const r = R(3, 5), b = R(6, 9), x = b - r;
  return [
    `Une urne contient ${r} boules rouges et ${b} boules bleues. On veut modifier l’urne sans retirer de boule.`,
    X('Donner la probabilité de tirer une boule rouge au départ.', (f) => [`{${f(r)}|${f(r + b)}}`], `${r} + ${b} = ${r + b}`),
    N('Calculer le nombre de boules rouges à ajouter pour que la probabilité soit {1|2}.', x, `Il faut autant de rouges que de bleues : ${b} − ${r} = ${x}.`),
    N(`On ajoute plutôt des boules vertes jusqu’à avoir 20 boules. Calculer la probabilité de tirer une rouge.`, r / 20, `{${r}|20} = ${nf(r / 20)}`),
    C('Que devient la probabilité de tirer une rouge quand on ajoute des vertes ?', 'Elle diminue', ['Elle ne change pas', 'Elle augmente', 'Elle devient nulle'], 'Le nombre de rouges est le même, mais le total augmente.')
  ];
});
PLUS('probas', 3, () => {
  const n = pick([3, 4]), m = pick([2, 5]);
  return [
    `Un menu propose ${n} plats et ${m} desserts. Une personne choisit un plat et un dessert au hasard.`,
    N('Compter les menus possibles.', n * m, `${n} × ${m} = ${n * m}`),
    X('Calculer la probabilité d’obtenir un menu précis.', (f) => [`{1|${f(n * m)}}`], 'Tous les menus ont la même probabilité.'),
    X('Un seul dessert contient du chocolat. Calculer la probabilité d’avoir un dessert au chocolat.', (f) => [f.fr(1, m)], `{${n}|${n * m}} = {1|${m}}`),
    N('On ajoute un plat. Calculer le nombre de menus supplémentaires.', m, `Le nouveau plat se combine avec chacun des ${m} desserts.`)
  ];
});

// --- suites de motifs, 5e seulement : la formule s'écrit avec une lettre
PLUS('c_motif@cinquieme', 3, () => {
  const a = R(3, 6), b = R(2, 7), n = R(20, 40);
  return [
    `Une frise est faite avec des bâtonnets. Le motif 1 en compte ${a + b}, le motif 2 en compte ${2 * a + b} et le motif 3 en compte ${3 * a + b}.`,
    X('Écrire le nombre de bâtonnets du motif _n.', (f) => [`${f(a)} × _n + ${f(b)}`], `On ajoute ${a} bâtonnets à chaque motif, et ${a + b} − ${a} = ${b}.`),
    N(`Calculer le nombre de bâtonnets du motif ${n}.`, a * n + b, `${a} × ${n} + ${b} = ${a * n + b}`),
    N(`Un motif compte ${15 * a + b} bâtonnets. Trouver son numéro.`, 15, `${15 * a + b} − ${b} = ${15 * a} et {${15 * a}|${a}} = 15`),
    C('Pourquoi le nombre de bâtonnets n’est-il pas proportionnel au numéro du motif ?', `On compte ${b} bâtonnets en plus des groupes de ${a}`, ['Le nombre de bâtonnets augmente à chaque motif', 'Les motifs sont trop grands', `On ajoute toujours ${a} bâtonnets`], `Le motif 2 ne compte pas deux fois plus de bâtonnets que le motif 1 : 2 × ${a + b} = ${2 * (a + b)}, et non ${2 * a + b}.`)
  ];
});
