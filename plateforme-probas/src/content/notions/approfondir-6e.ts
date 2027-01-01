/** Niveaux 2 et 3 : nombres, mesures et géométrie de sixième (repris dans les classes suivantes). */
import { N, X, br } from '../runtime';
import { C } from './petits';
import { PLUS } from './approfondir';
import { R, pick, shuffle } from '../../engine/random';
import { nf, rnd } from '../../engine/format';

/* ---------- nombres décimaux ---------- */
PLUS('n_compdec', 2, () => {
  const u = R(3, 8), a = R(2, 8);
  const L = [rnd(u + a / 10, 3), rnd(u + a / 100, 3), rnd(u + a / 10 + 0.05, 3), rnd(u + (a + 1) / 10, 3)];
  return [
    `Une balance affiche quatre masses, en kilogrammes : ${shuffle(L).map((x) => nf(x)).join(' ; ')}.`,
    X('Donner la plus petite et la plus grande masse.', (f) => [`Plus petite : ${f(L[1])} kg`, `Plus grande : ${f(L[3])} kg`], `On compare les unités, puis les dixièmes, puis les centièmes : ${nf(L[1])} a 0 dixième.`),
    N('Donner le nombre de centièmes de kilogramme dans la plus petite masse.', u * 100 + a, `${u} unités valent ${u * 100} centièmes, et ${u * 100} + ${a} = ${u * 100 + a}.`),
    C(`Quel nombre peut-on placer entre ${nf(L[0])} et ${nf(L[2])} ?`, nf(rnd(L[0] + 0.03, 3)), [nf(rnd(L[0] - 0.03, 3)), nf(rnd(L[2] + 0.02, 3)), nf(rnd(L[1] + 0.03, 3))], `On écrit ${nf(L[0])} avec un zéro au rang des centièmes, puis on cherche entre les deux nombres.`)
  ];
});
PLUS('n_compdec', 3, () => {
  const u = R(12, 48), d = R(2, 4), c = d * 2;
  return [
    br('On cherche un nombre décimal avec trois chiffres après la virgule.', `Il est compris entre ${u} et ${u + 1}.`, `Son chiffre des dixièmes est ${d}.`, 'Son chiffre des centièmes est le double de celui des dixièmes.', 'Son chiffre des millièmes est 0.'),
    N('Trouver ce nombre.', rnd(u + d / 10 + c / 100, 3), `Le chiffre des centièmes est 2 × ${d} = ${c}.`),
    X('Décomposer ce nombre.', (f) => [`${nf(rnd(u + d / 10 + c / 100, 3))} = ${u} + {${f(d * 10 + c)}|100}`], `${d} dixièmes et ${c} centièmes font ${d * 10 + c} centièmes.`),
    N('On ajoute 5 millièmes à ce nombre. Donner le résultat.', rnd(u + d / 10 + c / 100 + 0.005, 3), 'Seul le chiffre des millièmes change : il devient 5.'),
    C('Pourquoi peut-on supprimer le zéro des millièmes sans changer le nombre ?', 'Il n’y a aucun millième', ['Le zéro ne compte jamais dans un nombre', 'Le nombre est arrondi', 'Un nombre a toujours deux décimales'], 'Un zéro placé à la fin de la partie décimale n’ajoute rien.')
  ];
});
PLUS('n_droite', 2, () => {
  const a = R(2, 7), n = pick([4, 5]), k = R(1, n - 1), v = rnd(1 / n, 2);
  return [
    `Sur une droite graduée, l’espace entre ${a} et ${a + 1} est partagé en ${n} intervalles égaux.`,
    N('Calculer la valeur d’un intervalle, en écriture décimale.', v, `{1|${n}} = ${nf(v)}`),
    N(`Calculer l’abscisse du point situé ${k} intervalle${k > 1 ? 's' : ''} après ${a}.`, rnd(a + k * v, 2), `${a} + ${k} × ${nf(v)} = ${nf(rnd(a + k * v, 2))}`),
    C(`Un point a pour abscisse ${nf(rnd(a + 1 + v, 2))}. Où se trouve-t-il ?`, `Un intervalle après ${a + 1}`, [`Un intervalle après ${a}`, `Un intervalle avant ${a + 1}`, `${n} intervalles après ${a + 1}`], `${a + 1} + ${nf(v)} = ${nf(rnd(a + 1 + v, 2))}`)
  ];
});
PLUS('n_droite', 3, () => {
  const a = R(1, 6), p = pick([0.2, 0.25, 0.5]), n = pick([4, 6, 8]);
  return [
    br('Une droite est graduée régulièrement, mais deux abscisses seulement sont écrites.', `Le point A a pour abscisse ${a}.`, `Le point B a pour abscisse ${nf(a + n * p)}.`, `Il y a ${n} intervalles entre A et B.`),
    X('Calculer la valeur d’un intervalle.', (f) => [`Écart entre A et B : ${f(rnd(n * p, 2))}`, `Valeur d’un intervalle : ${f(p)}`], `{${nf(n * p)}|${n}} = ${nf(p)}`),
    N('Calculer l’abscisse du milieu du segment [AB].', rnd(a + (n / 2) * p, 3), `Le milieu est à ${n / 2} intervalles de A : ${a} + ${n / 2} × ${nf(p)} = ${nf(rnd(a + (n / 2) * p, 3))}.`),
    N('Le point D est trois intervalles après B. Calculer son abscisse.', rnd(a + (n + 3) * p, 3), `${nf(a + n * p)} + 3 × ${nf(p)} = ${nf(rnd(a + (n + 3) * p, 3))}`)
  ];
});
PLUS('c_arrond', 2, () => {
  const u = R(3, 9), c = pick([46, 47, 48, 53, 54]), x = rnd(u + c / 100, 2), d1 = rnd(Math.round(x * 10) / 10, 1);
  return [
    `Une règle graduée donne une longueur de ${nf(x)} cm.`,
    X('Encadrer cette longueur au dixième.', (f) => [`${f(rnd(Math.floor(x * 10) / 10, 1))} < ${nf(x)} < ${f(rnd(Math.floor(x * 10) / 10 + 0.1, 1))}`], 'On garde le chiffre des dixièmes, puis on ajoute un dixième.'),
    N('Arrondir cette longueur au dixième.', d1, `Le chiffre des centièmes est ${c % 10} : ${nf(x)} est plus proche de ${nf(d1)}.`),
    N('Arrondir cette longueur à l’unité.', Math.round(x), `On regarde le chiffre des dixièmes, ${Math.floor(c / 10)}.`),
    C('Quel nombre a le même arrondi à l’unité ?', nf(rnd(Math.round(x) + 0.3, 1)), [nf(rnd(Math.round(x) + 0.6, 1)), nf(rnd(Math.round(x) - 0.7, 1)), nf(rnd(Math.round(x) + 1.2, 1))], `Les nombres de ${nf(Math.round(x) - 0.5)} inclus à ${nf(Math.round(x) + 0.5)} exclu s’arrondissent à ${Math.round(x)}.`)
  ];
});
PLUS('c_arrond', 2, () => {
  const n = R(3, 6), p = R(3, 8), e = pick([0.95, 0.9]), pr = rnd(p + e, 2), t = rnd(n * pr, 2);
  return [
    `Une personne achète ${n} magazines à ${nf(pr)} € l’un. Elle veut vérifier de tête que 50 € suffisent.`,
    N('Arrondir le prix d’un magazine à l’unité, en euros.', p + 1, `${nf(pr)} est très proche de ${p + 1}.`),
    N('Calculer un ordre de grandeur de la dépense, en euros.', n * (p + 1), `${n} × ${p + 1} = ${n * (p + 1)}`),
    C('Comment se situe la dépense exacte ?', `Un peu moins de ${n * (p + 1)} €`, [`Un peu plus de ${n * (p + 1)} €`, `Exactement ${n * (p + 1)} €`, `Environ ${n * p} €`], `Chaque prix a été arrondi au-dessus : ${n} × ${nf(pr)} = ${nf(t)}.`)
  ];
});
PLUS('c_arrond', 3, () => {
  const n = R(4, 9);
  return [
    `L’arrondi à l’unité d’un nombre décimal est ${n}. Ce nombre a un seul chiffre après la virgule.`,
    X('Trouver les nombres possibles les plus éloignés.', (f) => [`Le plus petit : ${f(rnd(n - 0.5, 1))}`, `Le plus grand : ${f(rnd(n + 0.4, 1))}`], `${nf(n - 0.5)} s’arrondit à ${n}, mais ${nf(n + 0.5)} s’arrondit à ${n + 1}.`),
    N('Compter tous les nombres possibles.', 10, `On compte de dixième en dixième, de ${nf(n - 0.5)} à ${nf(n + 0.4)}.`),
    C(`Un autre nombre, avec deux chiffres après la virgule, s’arrondit aussi à ${n}. Lequel ?`, nf(rnd(n + 0.49, 2)), [nf(rnd(n + 0.51, 2)), nf(rnd(n - 0.51, 2)), nf(rnd(n + 1.02, 2))], `${nf(rnd(n + 0.49, 2))} est plus petit que ${nf(n + 0.5)}.`)
  ];
});
PLUS('c_arrond', 3, () => {
  const a = pick([3, 6, 7, 9]), T = pick([10, 20, 40, 50].filter((z) => (z * 100) % a)), e = T / a, c = Math.round(e * 100) / 100;
  return [
    `${a} personnes se partagent une dépense de ${T} €. Le quotient de ${T} par ${a} est environ ${nf(Math.floor(e * 10000) / 10000)}.`,
    N('Arrondir ce quotient au centime.', c, 'Le centime est le centième d’euro : on regarde le chiffre des millièmes.'),
    N(`Calculer la somme réunie si chaque personne paie ce montant, en euros.`, rnd(a * c, 2), `${a} × ${nf(c)} = ${nf(rnd(a * c, 2))}`),
    C(`Que peut-on dire de cette somme ?`, a * c > T ? 'Elle dépasse un peu la dépense' : 'Elle est un peu trop petite', [a * c > T ? 'Elle est un peu trop petite' : 'Elle dépasse un peu la dépense', 'Elle est exactement égale à la dépense', 'Elle est deux fois trop grande'], 'Un arrondi n’est pas une valeur exacte : l’écart se retrouve dans le total.')
  ];
});
PLUS('decimaux', 2, () => {
  const a = R(21, 48) / 10, b = R(12, 19) / 10, k = R(3, 6);
  return [
    `Une ficelle mesure ${nf(a * k + b)} m. On y coupe ${k} morceaux de ${nf(a)} m.`,
    N('Calculer la longueur totale des morceaux, en mètres.', rnd(a * k, 2), `${k} × ${nf(a)} = ${nf(rnd(a * k, 2))}`),
    N('Calculer la longueur qui reste, en mètres.', rnd(b, 2), `${nf(rnd(a * k + b, 2))} − ${nf(rnd(a * k, 2))} = ${nf(b)}`),
    C('Peut-on couper un morceau de plus, de la même longueur ?', `Non, car ${nf(b)} est plus petit que ${nf(a)}`, [`Oui, car ${nf(b)} est plus grand que 1`, 'Oui, car il reste de la ficelle', `Non, car ${nf(b)} n’est pas un nombre entier`], 'On compare la longueur qui reste à celle d’un morceau.')
  ];
});
PLUS('decimaux', 3, () => {
  const p = pick([2.4, 3.2, 4.8, 5.6]), q = pick([1.5, 2.5, 3.5]), b = pick([20, 50]);
  const t = rnd(p * q, 2);
  return [
    `Des cerises coûtent ${nf(p)} € le kilogramme. Une personne en achète ${nf(q)} kg et paie avec un billet de ${b} €.`,
    X('Calculer le prix des cerises.', (f) => [`${Math.round(p * 10)} × ${Math.round(q * 10)} = ${f(Math.round(p * q * 100))}`, `${nf(p)} × ${nf(q)} = ${f(t)}`], 'Chaque facteur a été multiplié par 10 : le produit des entiers est 100 fois trop grand.'),
    N('Calculer la monnaie rendue, en euros.', rnd(b - t, 2), `${b} − ${nf(t)} = ${nf(rnd(b - t, 2))}`),
    N('Calculer le prix de 500 g de ces cerises, en euros.', rnd(p / 2, 2), `500 g est la moitié de 1 kg : ${nf(p)} × 0,5 = ${nf(rnd(p / 2, 2))}.`),
    C('Sans poser d’opération, comment voir que 0,9 kg coûte moins cher que 1 kg ?', 'On multiplie le prix par un nombre plus petit que 1', ['On multiplie le prix par un nombre décimal', 'On enlève 0,9 € au prix', 'On divise le prix par 9'], 'Multiplier par un nombre plus petit que 1 donne un résultat plus petit.')
  ];
});
PLUS('c_dixieme', 2, () => {
  const n = R(12, 98) * 10;
  return [
    `Un compteur électronique envoie ${n} signaux. Chaque signal dure 0,01 seconde.`,
    N('Calculer la durée totale, en secondes.', n / 100, `${n} × 0,01 = ${nf(n / 100)}`),
    N('Chaque signal dure maintenant 0,001 seconde. Calculer la nouvelle durée totale, en secondes.', n / 1000, `${n} × 0,001 = ${nf(n / 1000)}`),
    C('Par quel nombre la durée totale a-t-elle été multipliée ?', '0,1', ['10', '0,01', '0,001'], `${nf(n / 100)} × 0,1 = ${nf(n / 1000)}`)
  ];
});
PLUS('c_dixieme', 3, () => {
  const a = R(3, 9), b = R(3, 9);
  return [
    `On sait que ${a} × ${b} = ${a * b}. On veut en déduire d’autres produits sans poser d’opération.`,
    X('Calculer ces produits.', (f) => [`${nf(a / 10)} × ${b} = ${f(rnd((a * b) / 10, 4))}`, `${nf(a / 10)} × ${nf(b / 10)} = ${f(rnd((a * b) / 100, 4))}`, `${nf(a / 100)} × ${nf(b / 10)} = ${f(rnd((a * b) / 1000, 4))}`], 'Chaque facteur divisé par 10 divise aussi le produit par 10.'),
    X('Trouver le facteur manquant.', (f) => [`${f(a / 10)} × ${b * 100} = ${nf(a * b * 10)}`], `${nf(a / 10)} × ${b * 100} = ${a} × ${b * 10} = ${nf(a * b * 10)}`),
    C('Quelle multiplication annule l’effet de « × 0,01 » ?', '× 100', ['× 0,1', '× 10', '× 0,01'], 'Multiplier par 0,01 divise par 100 : il faut ensuite multiplier par 100.')
  ];
});

/* ---------- opérations ---------- */
PLUS('tables', 2, () => {
  const a = R(6, 9), b = R(6, 9);
  return [
    `On connaît le produit ${a} × ${b} = ${a * b}.`,
    X('En déduire les produits voisins.', (f) => [`${a} × ${b + 1} = ${f(a * b + a)}`, `${a} × ${b - 1} = ${f(a * b - a)}`], `On ajoute ou on enlève une fois ${a}.`),
    N(`Calculer ${a} × ${b * 2}.`, 2 * a * b, `${b * 2} est le double de ${b} : 2 × ${a * b} = ${2 * a * b}.`),
    N(`Calculer ${a * 10} × ${b}.`, a * b * 10, `${a} × ${b} × 10 = ${a * b * 10}`)
  ];
});
PLUS('tables', 2, () => {
  const p = pick([24, 36, 48]), L = ({ 24: [[3, 8], [4, 6]], 36: [[4, 9], [6, 6]], 48: [[6, 8], [4, 12]] } as Record<number, number[][]>)[p];
  return [
    `Une classe range ${p} chaises en rangées complètes, toutes de la même longueur.`,
    X('Trouver deux rangements possibles.', (f) => L.map(([x, y]) => `${x} rangées de ${f(y)} chaises`), L.map(([x, y]) => `${x} × ${y} = ${p}`).join(' et ')),
    C('Quel nombre de rangées est impossible ?', '5', L.map(([x]) => String(x)).concat('2'), `${p} n’est pas dans la table de 5.`),
    N(`On ajoute une rangée de ${L[0][1]} chaises à ${L[0][0]} rangées de ${L[0][1]}. Calculer le nouveau nombre de chaises.`, p + L[0][1], `${p} + ${L[0][1]} = ${p + L[0][1]}`)
  ];
});
PLUS('tables', 3, () => {
  const a = R(6, 9), b = pick([12, 15, 25]), c = R(3, 5);
  return [
    `Une salle de sport commande ${c} cartons. Chaque carton contient ${a} boîtes de ${b} balles.`,
    N('Calculer le nombre de balles dans un carton.', a * b, `${a} × ${b} = ${a * 10} ${b === 12 ? `+ ${a * 2}` : b === 15 ? `+ ${a * 5}` : `+ ${a * 15}`} = ${a * b}`),
    N('Calculer le nombre total de balles.', a * b * c, `${c} × ${a * b} = ${a * b * c}`),
    C('Quel calcul donne aussi ce total ?', `(${c} × ${a}) × ${b}`, [`(${c} + ${a}) × ${b}`, `${c} × ${a} + ${b}`, `${c} × (${a} + ${b})`], 'Dans une multiplication, on peut regrouper les facteurs autrement.'),
    N(`Le club distribue les balles à ${c * a} groupes, en parts égales. Calculer la part d’un groupe.`, b, `{${a * b * c}|${c * a}} = ${b}`)
  ];
});
PLUS('tables', 3, () => {
  const x = R(6, 9), y = R(3, 5);
  return [
    `Deux nombres entiers ont pour produit ${x * y} et pour somme ${x + y}.`,
    X('Trouver ces deux nombres.', (f) => [`Le plus petit : ${f(y)}`, `Le plus grand : ${f(x)}`], `On cherche dans les tables les produits égaux à ${x * y}, puis on vérifie la somme : ${y} + ${x} = ${x + y}.`),
    N('On double chacun des deux nombres. Calculer le nouveau produit.', 4 * x * y, `${2 * y} × ${2 * x} = ${4 * x * y}`),
    C('Par combien le produit a-t-il été multiplié ?', 'Par 4', ['Par 2', 'Par 8', 'Par 3'], 'Chaque facteur est multiplié par 2, et 2 × 2 = 4.')
  ];
});
PLUS('n_diveucl', 2, () => {
  const b = R(6, 9), q = R(7, 12), r = R(1, b - 2);
  return [
    `On écrit l’égalité ${b * q + r} = ${b} × ${q} + ${r}.`,
    C('Que donne cette égalité ?', `La division euclidienne par ${b}`, [`La division euclidienne par ${r}`, 'Aucune division euclidienne', `La division de ${q} par ${b}`], `Le reste ${r} est plus petit que ${b}.`),
    X(`En déduire la division euclidienne de ${b * q + r + 1} par ${b}.`, (f) => [`Quotient : ${f(q)}`, `Reste : ${f(r + 1)}`], `Le nombre augmente de 1, et ${r + 1} est encore plus petit que ${b}.`),
    N(`Trouver le plus grand nombre plus petit que ${b * q + r} et divisible par ${b}.`, b * q, `On enlève le reste : ${b * q + r} − ${r} = ${b * q}.`)
  ];
});
PLUS('n_diveucl', 2, () => {
  const l = R(6, 9), n = R(95, 180), q = Math.floor(n / l), r = n % l;
  return [
    `Un album contient ${l} photos par page. Une personne possède ${n} photos.`,
    X('Effectuer la division euclidienne.', (f) => [`${n} = ${l} × ${f(q)} + ${f(r)}`], `${l} × ${q} = ${l * q} et ${n} − ${l * q} = ${r}`),
    N('Calculer le nombre de pages utilisées, même si la dernière n’est pas pleine.', r ? q + 1 : q, r ? `Il reste ${r} photo${r > 1 ? 's' : ''} : il faut une page de plus.` : 'Il ne reste aucune photo.'),
    N('Calculer le nombre de places vides sur la dernière page.', r ? l - r : 0, r ? `${l} − ${r} = ${l - r}` : 'La dernière page est pleine.')
  ];
});
PLUS('n_diveucl', 3, () => {
  const d = pick([7, 8, 9]), q = R(6, 11);
  return [
    `Dans une division euclidienne, le diviseur est ${d} et le quotient est ${q}. Le reste est caché par une tache.`,
    X('Trouver les restes possibles.', (f) => [`Le plus petit : ${f(0)}`, `Le plus grand : ${f(d - 1)}`], `Le reste est toujours plus petit que ${d}.`),
    X('Trouver les dividendes possibles.', (f) => [`Le plus petit : ${f(d * q)}`, `Le plus grand : ${f(d * q + d - 1)}`], `${d} × ${q} = ${d * q} et ${d * q} + ${d - 1} = ${d * q + d - 1}`),
    N('Compter les dividendes possibles.', d, `Il y a autant de dividendes que de restes : de 0 à ${d - 1}.`)
  ];
});
PLUS('n_diveucl', 3, () => {
  const h = R(3, 6), m = R(8, 52), t = h * 60 + m, e = pick([25, 35, 40]), n = Math.floor(t / e);
  return [
    `Une personne enregistre des vidéos de ${e} minutes, les unes après les autres, pendant ${t} minutes.`,
    X('Écrire la durée totale en heures et minutes.', (f) => [`${t} min = ${f(h)} h ${f(m)} min`], `${t} = 60 × ${h} + ${m}`),
    N('Calculer le nombre de vidéos complètes.', n, `${e} × ${n} = ${e * n} et ${e} × ${n + 1} = ${e * (n + 1)}`),
    N('Calculer la durée restante, en minutes.', t - e * n, `${t} − ${e * n} = ${t - e * n}`),
    N('Calculer la durée à ajouter pour terminer une vidéo de plus, en minutes.', e - (t - e * n), `${e} − ${t - e * n} = ${e - (t - e * n)}`)
  ];
});
PLUS('b_vocab', 2, () => {
  const n = R(6, 12) * 2;
  return [
    `On part du nombre ${n}.`,
    X('Calculer.', (f) => [`La moitié du nombre : ${f(n / 2)}`, `Le triple de cette moitié : ${f((3 * n) / 2)}`], `{${n}|2} = ${n / 2} et 3 × ${n / 2} = ${(3 * n) / 2}`),
    N('Calculer la différence entre le double du nombre et sa moitié.', 2 * n - n / 2, `${2 * n} − ${n / 2} = ${2 * n - n / 2}`),
    C('Quel calcul traduit « le double de la somme de 5 et de 3 » ?', '2 × (5 + 3)', ['2 × 5 + 3', '5 + 3 × 2', '2 + 5 + 3'], 'On calcule d’abord la somme : il faut des parenthèses.')
  ];
});
PLUS('b_vocab', 2, () => {
  const a = R(7, 15), b = R(2, 5), c = R(2, 6);
  return [
    `On étudie le calcul ${a} + ${b} × ${c}.`,
    C('Comment nommer ce calcul ?', `La somme de ${a} et du produit de ${b} par ${c}`, [`Le produit de la somme de ${a} et ${b} par ${c}`, `La somme de ${a}, ${b} et ${c}`, `Le produit de ${a} par ${b}, augmenté de ${c}`], 'La dernière opération effectuée est l’addition : le calcul est une somme.'),
    X('Calculer.', (f) => [`Le produit : ${f(b * c)}`, `La somme : ${f(a + b * c)}`], `${b} × ${c} = ${b * c} et ${a} + ${b * c} = ${a + b * c}`),
    N(`Calculer le produit de la somme de ${a} et ${b} par ${c}.`, (a + b) * c, `(${a} + ${b}) × ${c} = ${a + b} × ${c} = ${(a + b) * c}`)
  ];
});
PLUS('b_vocab', 3, () => {
  const x = R(6, 14), d = R(2, 6);
  return [
    br('On cherche deux nombres.', `Leur somme est ${2 * x + d}.`, `Leur différence est ${d}.`),
    N('On enlève la différence à la somme. Calculer le résultat.', 2 * x, `${2 * x + d} − ${d} = ${2 * x}`),
    C('Que représente ce résultat ?', 'Le double du plus petit nombre', ['Le plus grand nombre', 'Le produit des deux nombres', 'La moitié du plus petit nombre'], 'Sans la différence, les deux nombres deviennent égaux au plus petit.'),
    X('Trouver les deux nombres.', (f) => [`Le plus petit : ${f(x)}`, `Le plus grand : ${f(x + d)}`], `{${2 * x}|2} = ${x} et ${x} + ${d} = ${x + d}`)
  ];
});
PLUS('b_vocab', 3, () => {
  const n = R(4, 9), a = R(3, 8);
  return [
    `Le triple d’un nombre, augmenté de ${a}, est égal à ${3 * n + a}.`,
    N('Calculer le triple de ce nombre.', 3 * n, `${3 * n + a} − ${a} = ${3 * n}`),
    N('Calculer ce nombre.', n, `{${3 * n}|3} = ${n}`),
    N('Calculer le carré du successeur de ce nombre.', (n + 1) * (n + 1), `${n + 1} × ${n + 1} = ${(n + 1) * (n + 1)}`),
    C('Quel nombre est toujours un multiple de 2 ?', 'Le double d’un entier', ['Le triple d’un entier', 'Le successeur d’un entier', 'Le carré d’un entier'], 'Le double d’un entier est le produit de 2 par cet entier.')
  ];
});

/* ---------- fractions ---------- */
PLUS('b_fracdec', 2, () => {
  const a = pick([7, 9, 11, 13]), e = Math.floor(a / 4), r = a - 4 * e;
  return [
    `On étudie la fraction {${a}|4}.`,
    X('L’écrire avec un nombre entier.', (f) => [`{${a}|4} = ${f(e)} + {${f(r)}|4}`], `${a} = 4 × ${e} + ${r}`),
    N('Donner son écriture décimale.', a / 4, `${e} + ${nf(r / 4)} = ${nf(a / 4)}`),
    C('Quelle fraction lui est égale ?', `{${a * 25}|100}`, [`{${a}|100}`, `{${a * 10}|100}`, `{4|${a}}`], `On multiplie le numérateur et le dénominateur par 25 : ${nf(a * 25)} centièmes.`)
  ];
});
PLUS('b_fracdec', 3, () => {
  const L: [number, number][] = [[3, 2], [5, 4], [7, 5], [13, 10]], k = R(0, 3), [n, d] = L[k];
  return [
    'Quatre coureurs ont parcouru, en kilomètres : {3|2} ; {5|4} ; {7|5} ; {13|10}.',
    X('Écrire chaque distance en écriture décimale.', (f) => L.map(([a, b]) => `{${a}|${b}} = ${f(a / b)}`), 'On divise le numérateur par le dénominateur.'),
    C('Quelle est la plus petite distance ?', '{5|4}', ['{3|2}', '{7|5}', '{13|10}'], '1,25 est plus petit que 1,3, que 1,4 et que 1,5.'),
    N(`Le coureur qui a parcouru {${n}|${d}} km refait la même distance. Calculer le total, en kilomètres.`, (2 * n) / d, `2 × ${nf(n / d)} = ${nf((2 * n) / d)}`)
  ];
});
PLUS('c_quot', 2, () => {
  const d = pick([3, 6, 7]), e = R(2, 4), n = d * e + R(1, d - 1);
  return [
    `On partage ${n} litres d’eau entre ${d} plantes, en parts égales.`,
    X('Écrire la part d’une plante, en litres, avec une fraction.', (f) => [`{${f(n)}|${f(d)}}`], `La part est le quotient de ${n} par ${d}.`),
    X('Encadrer cette part par deux entiers qui se suivent.', (f) => [`${f(e)} < {${n}|${d}} < ${f(e + 1)}`], `${d} × ${e} = ${d * e} et ${d} × ${e + 1} = ${d * (e + 1)}`),
    N(`Calculer ${d} × {${n}|${d}}.`, n, 'Le quotient multiplié par le diviseur redonne le nombre partagé.')
  ];
});
PLUS('c_quot', 3, () => {
  const p = pick([4, 5, 8]), t = pick([3, 6, 7].filter((z) => z !== p)), k = pick([2, 3]);
  return [
    `${p} groupes identiques se partagent ${t} pizzas. Ailleurs, ${p * k} groupes identiques se partagent ${t * k} pizzas.`,
    X('Écrire la part d’un groupe dans chaque cas.', (f) => [`Premier cas : {${f(t)}|${p}}`, `Second cas : {${f(t * k)}|${p * k}}`], 'On divise le nombre de pizzas par le nombre de groupes.'),
    C('Comment comparer ces deux parts ?', 'Elles sont égales', ['La première est plus grande', 'La seconde est plus grande', 'On ne peut pas les comparer'], `Le nombre de pizzas et le nombre de groupes sont multipliés par ${k}.`),
    N('Écrire la part d’un groupe en écriture décimale.', t / p, `{${t}|${p}} = ${nf(t / p)}`),
    N(`Calculer le nombre de pizzas pour ${p * 10} groupes, avec la même part.`, t * 10, `${p * 10} × ${nf(t / p)} = ${t * 10}`)
  ];
});
PLUS('frac_quant', 2, () => {
  const u = R(6, 14), d = pick([5, 8]), n = pick([3, 2].filter((z) => z < d)), T = u * d;
  return [
    `Un parcours mesure ${T} km. Une équipe en a déjà fait les {${n}|${d}}.`,
    X('Calculer la distance parcourue.', (f) => [`{1|${d}} du parcours : ${f(u)} km`, `{${n}|${d}} du parcours : ${f(u * n)} km`], `{${T}|${d}} = ${u} et ${n} × ${u} = ${n * u}`),
    X('Écrire la fraction du parcours qui reste.', (f) => [`{${f(d - n)}|${d}}`], `${d} − ${n} = ${d - n}`),
    N('Calculer la distance qui reste, en kilomètres.', T - u * n, `${T} − ${u * n} = ${T - u * n}`)
  ];
});
PLUS('frac_quant', 2, () => {
  const T = pick([60, 120, 240]);
  return [
    `Une bouteille contient ${T} cL d’eau. On compare plusieurs parts.`,
    X('Calculer ces parts, en cL.', (f) => [`{2|3} de ${T} : ${f((2 * T) / 3)}`, `{3|4} de ${T} : ${f((3 * T) / 4)}`, `{7|10} de ${T} : ${f((7 * T) / 10)}`], `Le tiers est ${T / 3}, le quart est ${T / 4} et le dixième est ${T / 10}.`),
    C('Quelle est la plus grande part ?', '{3|4}', ['{2|3}', '{7|10}'], `{3|4} de ${T} vaut ${(3 * T) / 4} cL.`),
    N('Calculer l’écart entre la plus grande et la plus petite part, en cL.', T / 12, `${(3 * T) / 4} − ${(2 * T) / 3} = ${T / 12}`)
  ];
});
PLUS('frac_quant', 3, () => {
  const u = R(7, 15), d = pick([4, 5]), n = d - 1;
  return [
    `Les {${n}|${d}} d’un réservoir représentent ${u * n} litres.`,
    N(`Calculer {1|${d}} du réservoir, en litres.`, u, `{${u * n}|${n}} = ${u}`),
    N('Calculer la contenance du réservoir, en litres.', u * d, `${d} × ${u} = ${u * d}`),
    C('Pourquoi ne faut-il pas multiplier directement par la fraction ?', `${u * n} L est déjà une partie du réservoir`, ['La fraction est plus petite que 1', 'Les litres ne se multiplient pas', 'Il manque le dénominateur'], 'On cherche le tout à partir d’une partie : on raisonne à l’envers.'),
    N('Calculer la moitié du réservoir, en litres.', (u * d) / 2, `{${u * d}|2} = ${nf((u * d) / 2)}`)
  ];
});
PLUS('frac_quant', 3, () => {
  const u = R(4, 9), T = u * 20;
  return [
    `Un groupe de ${T} personnes visite un musée. Les {2|5} sont des enfants. Parmi les enfants, {3|4} ont moins de 10 ans.`,
    N('Calculer le nombre d’enfants.', 8 * u, `{${T}|5} = ${4 * u} et 2 × ${4 * u} = ${8 * u}`),
    N('Calculer le nombre d’enfants de moins de 10 ans.', 6 * u, `{${8 * u}|4} = ${2 * u} et 3 × ${2 * u} = ${6 * u}`),
    X('Écrire la part des enfants de moins de 10 ans dans le groupe.', (f) => [`{${6 * u}|${T}} = {${f(3)}|10}`], `On divise le numérateur et le dénominateur par ${2 * u}.`),
    N('Calculer le nombre de personnes qui ont 10 ans ou plus.', T - 6 * u, `${T} − ${6 * u} = ${T - 6 * u}`)
  ];
});
PLUS('b_fraccomp', 2, () => {
  const d = pick([3, 4, 5]), n = d - 1, k = R(2, 4);
  return [
    `On veut comparer {${n}|${d}} et {${n * k - 1}|${d * k}}.`,
    X('Écrire la première fraction avec le dénominateur de la seconde.', (f) => [`{${n}|${d}} = {${f(n * k)}|${d * k}}`], `On multiplie le numérateur et le dénominateur par ${k}.`),
    C('Quelle est la plus grande fraction ?', `{${n}|${d}}`, [`{${n * k - 1}|${d * k}}`, 'Elles sont égales', 'On ne peut pas les comparer'], `${n * k} est plus grand que ${n * k - 1}, avec le même dénominateur.`),
    X('Calculer l’écart entre les deux fractions.', (f) => [`{${n * k}|${d * k}} − {${n * k - 1}|${d * k}} = {${f(1)}|${d * k}}`], 'On soustrait les numérateurs.')
  ];
});
PLUS('b_fraccomp', 3, () => {
  const a = R(7, 9), b = R(4, 6);
  return [
    `Une première équipe marque ${a} buts en 12 tirs. Une seconde équipe marque ${b} buts en 8 tirs.`,
    X('Écrire les deux fractions de tirs réussis avec le dénominateur 24.', (f) => [`{${a}|12} = {${f(2 * a)}|24}`, `{${b}|8} = {${f(3 * b)}|24}`], 'On multiplie par 2 pour la première, par 3 pour la seconde.'),
    C('Quelle équipe a la plus grande part de tirs réussis ?', 2 * a > 3 * b ? 'La première' : 2 * a < 3 * b ? 'La seconde' : 'Les deux parts sont égales', ['La première', 'La seconde', 'Les deux parts sont égales'].filter((z) => z !== (2 * a > 3 * b ? 'La première' : 2 * a < 3 * b ? 'La seconde' : 'Les deux parts sont égales')), `On compare ${2 * a} et ${3 * b}.`),
    C('Pourquoi ne suffit-il pas de comparer le nombre de buts ?', 'Les équipes n’ont pas fait le même nombre de tirs', ['Les buts ne sont pas des nombres entiers', 'Il faut additionner les tirs', 'Le nombre de buts est toujours trompeur'], 'Une part se compare seulement par rapport à son total.')
  ];
});
PLUS('c_frac6', 2, () => {
  const d = pick([5, 7, 9]), a = R(1, 2), b = R(2, d - a - 1);
  return [
    `Le matin, une personne lit {${a}|${d}} d’un livre. Le soir, elle en lit {${b}|${d}}.`,
    X('Calculer la fraction du livre déjà lue.', (f) => [`{${a}|${d}} + {${b}|${d}} = {${f(a + b)}|${f(d)}}`], 'Le dénominateur ne change pas : on ajoute les numérateurs.'),
    X('Calculer la fraction du livre qui reste à lire.', (f) => [`{${d}|${d}} − {${a + b}|${d}} = {${f(d - a - b)}|${d}}`], `Le livre entier est {${d}|${d}}.`),
    N(`Le livre a ${d * 20} pages. Calculer le nombre de pages déjà lues.`, (a + b) * 20, `{1|${d}} du livre fait 20 pages : ${a + b} × 20 = ${(a + b) * 20}.`)
  ];
});
PLUS('c_frac6', 3, () => {
  const k = R(3, 5);
  return [
    `Une recette demande {1|2} L de lait et {1|4} L de crème. On prépare ${k} fois la recette.`,
    X('Calculer la quantité de liquide pour une recette.', (f) => [`{1|2} = {${f(2)}|4}`, `{2|4} + {1|4} = {${f(3)}|4}`], 'On écrit les deux fractions avec le même dénominateur.'),
    X(`Calculer la quantité de liquide pour ${k} recettes.`, (f) => [`${k} × {3|4} = {${f(3 * k)}|4}`], `${k} × 3 = ${3 * k}`),
    N('Donner cette quantité en écriture décimale, en litres.', (3 * k) / 4, `${k} × 0,75 = ${nf((3 * k) / 4)}`),
    C('Une personne écrit {1|2} + {1|4} = {2|6}. Quelle est son erreur ?', 'Elle ajoute les dénominateurs', ['Elle oublie de simplifier', 'Elle multiplie les numérateurs', 'Elle a inversé les deux fractions'], '{2|6} est plus petit que {1|2} : ce résultat est impossible.')
  ];
});

/* ---------- mesures ---------- */
PLUS('conversions', 2, () => {
  const p = pick([0.25, 0.4, 0.75]), n = R(4, 8);
  return [
    `On remplit ${n} gourdes de ${nf(p)} L avec l’eau d’un bidon de 10 L.`,
    N('Convertir la contenance d’une gourde en centilitres.', p * 100, `${nf(p)} × 100 = ${nf(p * 100)}`),
    N('Calculer la quantité d’eau utilisée, en litres.', rnd(n * p, 2), `${n} × ${nf(p)} = ${nf(rnd(n * p, 2))}`),
    N('Calculer la quantité d’eau qui reste, en centilitres.', rnd(1000 - n * p * 100, 2), `1 000 − ${nf(n * p * 100)} = ${nf(1000 - n * p * 100)}`)
  ];
});
PLUS('conversions', 3, () => {
  const e = pick([0.5, 0.2, 0.1]), m = R(3, 6);
  return [
    `Une pile de feuilles mesure ${m} cm de haut. Une feuille a une épaisseur de ${nf(e)} mm.`,
    N('Convertir la hauteur de la pile en millimètres.', m * 10, `${m} × 10 = ${m * 10}`),
    N('Calculer le nombre de feuilles de la pile.', rnd((m * 10) / e, 2), `${nf(rnd((m * 10) / e, 2))} × ${nf(e)} = ${m * 10}`),
    C('Une personne calcule directement avec les centimètres et les millimètres. Que se passe-t-il ?', 'Son résultat est 10 fois trop petit', ['Son résultat est juste', 'Son résultat est 10 fois trop grand', 'Son résultat est 100 fois trop petit'], `1 cm = 10 mm : il manque un facteur 10.`),
    N('Calculer la hauteur de 1 000 feuilles, en centimètres.', e * 100, `1 000 × ${nf(e)} = ${nf(e * 1000)} mm, soit ${nf(e * 100)} cm.`)
  ];
});
PLUS('b_perim', 2, () => {
  const c = R(5, 9), L = c + R(2, 5), l = 2 * c - L;
  return [
    `Un carré de ${c} cm de côté et un rectangle ont le même périmètre. La longueur du rectangle est ${L} cm.`,
    N('Calculer le périmètre du carré, en centimètres.', 4 * c, `4 × ${c} = ${4 * c}`),
    N('Calculer la somme de la longueur et de la largeur du rectangle, en centimètres.', 2 * c, `C’est la moitié du périmètre : {${4 * c}|2} = ${2 * c}.`),
    N('Calculer la largeur du rectangle, en centimètres.', l, `${2 * c} − ${L} = ${l}`)
  ];
});
PLUS('b_perim', 3, () => {
  const L = R(8, 12) * 10, l = R(4, 6) * 10, p = pick([5, 10]);
  const P = 2 * (L + l);
  return [
    `On plante un arbre tous les ${p} m autour d’un terrain rectangulaire de ${L} m sur ${l} m, avec un arbre à chaque coin.`,
    N('Calculer le périmètre du terrain, en mètres.', P, `2 × (${L} + ${l}) = ${P}`),
    N('Calculer le nombre d’arbres.', P / p, `Sur un contour fermé, il y a autant d’arbres que d’intervalles : {${P}|${p}} = ${P / p}.`),
    N(`Le long d’une allée droite de ${L} m, on plante aussi un arbre tous les ${p} m, avec un arbre à chaque extrémité. Calculer le nombre d’arbres.`, L / p + 1, `Il y a {${L}|${p}} = ${L / p} intervalles, et un arbre de plus que d’intervalles.`),
    C('Pourquoi le calcul est-il différent pour l’allée ?', 'L’allée a un début et une fin, le contour est fermé', ['L’allée est plus courte', 'L’allée n’a pas de périmètre', 'Les arbres sont plus espacés'], 'Sur une ligne ouverte, il y a un arbre de plus que d’intervalles.')
  ];
});
PLUS('c_aire6', 2, () => {
  const a = R(7, 12), b = R(5, 8), c = R(2, 3), d = R(2, 3);
  return [
    `Dans un rectangle de ${a} cm sur ${b} cm, on découpe un petit rectangle de ${c} cm sur ${d} cm, à un coin. On obtient une figure en forme de L.`,
    N('Calculer l’aire de la figure, en cm².', a * b - c * d, `${a} × ${b} − ${c} × ${d} = ${a * b} − ${c * d} = ${a * b - c * d}`),
    N('Calculer le périmètre de la figure, en cm.', 2 * (a + b), 'Le contour a la même longueur que celui du grand rectangle : les deux nouveaux côtés remplacent ceux du coin.'),
    C('Que se passe-t-il quand on découpe le coin ?', 'L’aire diminue et le périmètre ne change pas', ['L’aire et le périmètre diminuent', 'L’aire ne change pas et le périmètre diminue', 'L’aire diminue et le périmètre augmente'], 'L’aire et le périmètre ne varient pas toujours dans le même sens.')
  ];
});
PLUS('c_aire6', 2, () => {
  const a = R(3, 6) * 2, b = R(5, 9);
  return [
    `Un triangle rectangle a deux côtés perpendiculaires de ${a} cm et ${b} cm.`,
    N('Calculer l’aire du rectangle qui a ces deux dimensions, en cm².', a * b, `${a} × ${b} = ${a * b}`),
    N('Calculer l’aire du triangle rectangle, en cm².', (a * b) / 2, `Le triangle est la moitié du rectangle : {${a * b}|2} = ${(a * b) / 2}.`),
    N(`Un autre triangle rectangle a la même aire et un côté perpendiculaire de ${a / 2} cm. Calculer l’autre côté perpendiculaire, en cm.`, 2 * b, `${a / 2} × ${2 * b} = ${a * b}, et la moitié de ${a * b} est ${(a * b) / 2}.`)
  ];
});
PLUS('c_aire6', 3, () => {
  const c = pick([20, 25, 50]), nx = R(8, 14), ny = R(6, 10);
  return [
    `Un sol rectangulaire de ${nf((nx * c) / 100)} m sur ${nf((ny * c) / 100)} m est recouvert de dalles carrées de ${c} cm de côté.`,
    X('Calculer le nombre de dalles sur chaque côté.', (f) => [`Sur la longueur : ${f(nx)}`, `Sur la largeur : ${f(ny)}`], `${nf((nx * c) / 100)} m = ${nx * c} cm et {${nx * c}|${c}} = ${nx}. On procède de la même façon pour la largeur.`),
    N('Calculer le nombre total de dalles.', nx * ny, `${nx} × ${ny} = ${nx * ny}`),
    N('Calculer l’aire du sol, en m².', rnd((nx * ny * c * c) / 10000, 4), `${nf((nx * c) / 100)} × ${nf((ny * c) / 100)} = ${nf(rnd((nx * ny * c * c) / 10000, 4))}`),
    C('On double la longueur et la largeur du sol. Que devient le nombre de dalles ?', 'Il est multiplié par 4', ['Il est multiplié par 2', 'Il est multiplié par 8', 'Il augmente de 2'], '2 × 2 = 4')
  ];
});
PLUS('c_aire6', 3, () => {
  const p = pick([24, 28, 32]), m = p / 4;
  return [
    `Avec ${p} m de grillage, on veut entourer un enclos rectangulaire.`,
    X('Calculer la largeur et l’aire pour une longueur choisie.', (f) => [`Longueur ${m + 2} m : largeur ${f(m - 2)} m, aire ${f((m + 2) * (m - 2))} m²`, `Longueur ${m + 1} m : largeur ${f(m - 1)} m, aire ${f((m + 1) * (m - 1))} m²`], `La longueur et la largeur ont pour somme {${p}|2} = ${p / 2}.`),
    N('On choisit un enclos carré. Calculer son aire, en m².', m * m, `Le côté mesure {${p}|4} = ${m} m, et ${m} × ${m} = ${m * m}.`),
    C('Quelle forme donne la plus grande aire parmi les trois ?', 'Le carré', ['Le rectangle le plus long', 'Le rectangle intermédiaire', 'Les trois aires sont égales'], 'Les trois enclos ont le même périmètre, mais pas la même aire.')
  ];
});
PLUS('n_cercle', 2, () => {
  const r = pick([5, 10, 20]);
  return [
    `Deux cercles ont le même centre. Le petit a un rayon de ${r} cm et le grand un rayon de ${2 * r} cm. On prend 3,14 pour π.`,
    X('Calculer la longueur de chaque cercle.', (f) => [`Petit cercle : ${f(rnd(6.28 * r, 2))} cm`, `Grand cercle : ${f(rnd(12.56 * r, 2))} cm`], `3,14 × ${2 * r} = ${nf(rnd(6.28 * r, 2))} et 3,14 × ${4 * r} = ${nf(rnd(12.56 * r, 2))}`),
    N('Un point du grand cercle et le centre sont alignés avec un point du petit cercle, du même côté du centre. Calculer la distance entre les deux points, en cm.', r, `${2 * r} − ${r} = ${r}`),
    C('Le rayon est doublé. Que devient la longueur du cercle ?', 'Elle est doublée', ['Elle est multipliée par 4', 'Elle augmente de 2 cm', 'Elle est multipliée par 3,14'], 'La longueur est proportionnelle au diamètre.')
  ];
});
PLUS('n_cercle', 3, () => {
  const d = pick([40, 50, 60]), k = pick([100, 200]);
  return [
    `Une trottinette a des roues de ${d / 10} cm de rayon. On prend 3,14 pour π.`,
    N('Calculer la distance parcourue en un tour de roue, en centimètres.', rnd((3.14 * d) / 5, 2), `Le diamètre est ${d / 5} cm : 3,14 × ${d / 5} = ${nf(rnd((3.14 * d) / 5, 2))}.`),
    N(`Calculer la distance parcourue en ${k} tours, en mètres.`, rnd((3.14 * d * k) / 500, 2), `${nf(rnd((3.14 * d) / 5, 2))} × ${k} = ${nf(rnd((3.14 * d * k) / 5, 2))} cm, soit ${nf(rnd((3.14 * d * k) / 500, 2))} m.`),
    C('Une roue deux fois plus grande parcourt la même distance. Combien de tours fait-elle ?', 'Deux fois moins', ['Deux fois plus', 'Autant', 'Quatre fois moins'], 'Chaque tour est deux fois plus long.')
  ];
});
PLUS('b_durees', 2, () => {
  const h = R(8, 10), m = pick([35, 40, 50]), d = pick([45, 50, 55]), p = 10, f1 = h * 60 + m + d, f2 = f1 + p;
  return [
    `Un cours commence à ${h} h ${m}. Il dure ${d} minutes. Il est suivi d’une pause de ${p} minutes.`,
    X('Calculer l’heure de fin du cours.', (f) => [`${f(Math.floor(f1 / 60))} h ${f(f1 % 60)}`], `${m} + ${d} = ${m + d} minutes, soit 1 h et ${m + d - 60} min.`),
    X('Calculer l’heure de fin de la pause.', (f) => [`${f(Math.floor(f2 / 60))} h ${f(f2 % 60)}`], 'On ajoute 10 minutes à l’heure de fin du cours.'),
    N('Calculer la durée totale de 4 cours identiques, sans les pauses, en minutes.', 4 * d, `4 × ${d} = ${4 * d}`)
  ];
});
PLUS('b_durees', 3, () => {
  const t = pick([12, 15, 18]), n = pick([3, 4, 5]), s = n * 60;
  return [
    `Une machine fabrique une pièce toutes les ${t} secondes. Elle fonctionne pendant ${n} minutes, puis pendant 1 h 30 min.`,
    N(`Calculer le nombre de pièces fabriquées en ${n} minutes.`, Math.floor(s / t), `${n} min = ${s} s. ${t} × ${Math.floor(s / t)} = ${t * Math.floor(s / t)}.`),
    X('Convertir 1 h 30 min.', (f) => [`En minutes : ${f(90)}`, `En secondes : ${f(5400)}`, `En heures, en écriture décimale : ${f(1.5)}`], '90 × 60 = 5 400 et {90|60} = 1,5'),
    N('Calculer le nombre de pièces fabriquées en 1 h 30 min.', 5400 / t, `{5 400|${t}} = ${5400 / t}`),
    C('Quelle durée est égale à 2,2 h ?', '2 h 12 min', ['2 h 20 min', '2 h 2 min', '2 h 22 min'], '0,2 × 60 = 12')
  ];
});

/* ---------- figures ---------- */
PLUS('b_codage', 2, () => {
  const a = R(4, 8), b = a + R(1, 4);
  return [
    br('Un quadrilatère ABCD porte deux codages.', 'Les côtés [AB] et [AD] ont le même codage.', 'Les côtés [CB] et [CD] ont un autre codage.', `On donne AB = ${a} cm et CB = ${b} cm.`),
    X('Donner les longueurs des autres côtés.', (f) => [`AD = ${f(a)} cm`, `CD = ${f(b)} cm`], 'Un même codage indique des longueurs égales.'),
    N('Calculer le périmètre du quadrilatère, en centimètres.', 2 * (a + b), `2 × ${a} + 2 × ${b} = ${2 * (a + b)}`),
    C('Ce quadrilatère est-il un losange ?', 'Non, ses quatre côtés ne sont pas égaux', ['Oui, il a deux paires de côtés égaux', 'Oui, car il a deux codages', 'Non, car il n’a pas d’angle droit'], `${a} cm et ${b} cm sont des longueurs différentes.`)
  ];
});
PLUS('b_codage', 3, () => {
  const a = R(5, 9);
  return [
    br('Un carré ABCD et un triangle équilatéral ABE ont le côté [AB] en commun.', 'Le triangle est à l’extérieur du carré.', `On donne AB = ${a} cm.`),
    X('Donner des longueurs.', (f) => [`BC = ${f(a)} cm`, `BE = ${f(a)} cm`], 'Tous les côtés du carré et du triangle sont égaux à AB.'),
    C('Quelle est la nature du triangle BCE ?', 'Isocèle en B', ['Équilatéral', 'Rectangle en B', 'Isocèle en C'], 'BC et BE sont égaux à AB, donc égaux entre eux.'),
    N('Calculer le périmètre de la figure AEBCD, en centimètres.', 5 * a, `Le côté [AB] est à l’intérieur : il reste 5 côtés de ${a} cm.`),
    N('Calculer la mesure de l’angle CBE, en degrés.', 150, 'L’angle du carré mesure 90° et celui du triangle 60° : 90 + 60 = 150.')
  ];
});
PLUS('b_angles', 2, () => {
  const a = R(24, 38);
  return [
    `Une demi-droite partage un angle droit en deux angles. Le premier mesure ${a}°.`,
    N('Calculer la mesure du second angle, en degrés.', 90 - a, `90 − ${a} = ${90 - a}`),
    C('Comment comparer le second angle au double du premier ?', 2 * a > 90 - a ? 'Il est plus petit' : 2 * a < 90 - a ? 'Il est plus grand' : 'Il est égal', ['Il est plus petit', 'Il est plus grand', 'Il est égal'].filter((z) => z !== (2 * a > 90 - a ? 'Il est plus petit' : 2 * a < 90 - a ? 'Il est plus grand' : 'Il est égal')), `Le double de ${a} est ${2 * a}.`),
    N('On cherche le partage où l’un des angles est exactement le double de l’autre. Calculer le plus petit angle, en degrés.', 30, 'Il y a 3 parts égales dans l’angle droit : {90|3} = 30.')
  ];
});
PLUS('b_angles', 3, () => {
  const h = pick([3, 4, 5]);
  return [
    'On étudie les aiguilles d’une horloge. La petite aiguille fait un tour en 12 heures.',
    N('Calculer l’angle parcouru par la petite aiguille en une heure, en degrés.', 30, '{360|12} = 30'),
    N('Calculer l’angle parcouru par la petite aiguille en 30 minutes, en degrés.', 15, '{30|2} = 15'),
    N(`À ${h} h 30, la grande aiguille est sur le 6. Calculer l’angle entre les deux aiguilles, en degrés.`, (6 - h) * 30 - 15, `De ${h} à 6, il y a ${(6 - h) * 30}°. La petite aiguille a déjà avancé de 15° : ${(6 - h) * 30} − 15 = ${(6 - h) * 30 - 15}.`),
    C('Quelle est la nature de cet angle ?', (6 - h) * 30 - 15 === 90 ? 'Droit' : 'Aigu', ['Obtus', 'Plat', 'Droit'], `${(6 - h) * 30 - 15}° est plus petit que 90°.`)
  ];
});
PLUS('n_symaxe', 2, () => {
  const a = R(3, 7), b = a + R(1, 3), c = b + R(1, 2);
  return [
    `Un triangle a des côtés de ${a} cm, ${b} cm et ${c} cm. On construit son symétrique par rapport à la droite qui porte le côté de ${b} cm.`,
    N('Donner le périmètre du triangle symétrique, en centimètres.', a + b + c, `La symétrie conserve les longueurs : ${a} + ${b} + ${c} = ${a + b + c}.`),
    N('Calculer le périmètre de la figure formée par les deux triangles réunis, en centimètres.', 2 * (a + c), `Le côté de ${b} cm est à l’intérieur : 2 × (${a} + ${c}) = ${2 * (a + c)}.`),
    C('Quel est le symétrique d’un point placé sur l’axe ?', 'Le point lui-même', ['Le milieu de l’axe', 'Un point de l’autre côté', 'Il n’en a pas'], 'Sa distance à l’axe est nulle.')
  ];
});
PLUS('n_symaxe', 3, () => {
  const d = R(3, 6), e = d + R(2, 5);
  return [
    br(`Un point A est à ${d} cm d’une droite (d). Un point B est à ${e} cm de (d), du même côté.`, 'A′ et B′ sont leurs symétriques par rapport à (d).'),
    X('Calculer.', (f) => [`AA′ = ${f(2 * d)} cm`, `BB′ = ${f(2 * e)} cm`], `2 × ${d} = ${2 * d} et 2 × ${e} = ${2 * e}`),
    C('Que peut-on dire des droites (AA′) et (BB′) ?', 'Elles sont parallèles', ['Elles sont perpendiculaires', 'Elles se coupent sur (d)', 'Elles sont confondues'], 'Elles sont toutes les deux perpendiculaires à (d). A et B peuvent être placés n’importe où, mais pas sur la même perpendiculaire.'),
    C('Où se coupent les droites (AB) et (A′B′) ?', 'Sur la droite (d)', ['Au milieu de [AB]', 'Nulle part', 'Au milieu de [AA′]'], 'Elles sont symétriques : leur point commun est son propre symétrique, il est donc sur l’axe.')
  ];
});
PLUS('c_media', 2, () => {
  const a = R(3, 6) * 2, b = a + R(1, 4);
  return [
    `Un point M vérifie MA = MB = ${b} cm, avec AB = ${a} cm. Un point N vérifie NA = ${a} cm et NB = ${a} cm.`,
    C('Que peut-on dire de la droite (MN) ?', 'C’est la médiatrice de [AB]', ['Elle est parallèle à (AB)', 'C’est la bissectrice de l’angle MAB', 'Elle passe par A'], 'M et N sont chacun à la même distance de A et de B.'),
    N('La droite (MN) coupe [AB] en I. Calculer AI, en centimètres.', a / 2, `I est le milieu de [AB] : {${a}|2} = ${a / 2}.`),
    C('Quelle est la nature du triangle ABN ?', 'Équilatéral', ['Rectangle en N', 'Isocèle, mais pas équilatéral', 'Quelconque'], `Ses trois côtés mesurent ${a} cm.`)
  ];
});
PLUS('c_media', 3, () => {
  const x = R(28, 42) * 2;
  return [
    `Deux droites se coupent. L’un des angles formés mesure ${x}°. On trace la bissectrice de cet angle, puis celle de l’angle voisin.`,
    N('Calculer la mesure de l’angle voisin, en degrés.', 180 - x, `180 − ${x} = ${180 - x}`),
    X('Calculer la moitié de chaque angle.', (f) => [`Premier angle : ${f(x / 2)}°`, `Angle voisin : ${f((180 - x) / 2)}°`], 'Une bissectrice partage un angle en deux angles égaux.'),
    N('Calculer l’angle entre les deux bissectrices, en degrés.', 90, `${x / 2} + ${(180 - x) / 2} = 90`),
    C('On recommence avec un autre angle de départ. Que devient l’angle entre les bissectrices ?', 'Il mesure toujours 90°', ['Il change avec l’angle de départ', 'Il mesure toujours 45°', 'Il est égal à l’angle de départ'], 'C’est toujours la moitié d’un angle plat.')
  ];
});
PLUS('c_tri6', 2, () => {
  const a = R(35, 70);
  return [
    `Un triangle ABC est isocèle en A. Son angle B mesure ${a}°.`,
    N('Donner la mesure de l’angle C, en degrés.', a, 'Les deux angles à la base sont égaux.'),
    N('Calculer la mesure de l’angle A, en degrés.', 180 - 2 * a, `180 − 2 × ${a} = ${180 - 2 * a}`),
    C('Pour quelle mesure de l’angle B le triangle serait-il aussi rectangle en A ?', '45°', ['60°', '90°', '30°'], 'Il resterait 90° pour les deux angles de la base, soit 45° chacun.')
  ];
});
PLUS('c_tri6', 2, () => {
  const p = pick([26, 30, 34]), b = pick([6, 8, 10]);
  return [
    `Un triangle isocèle a un périmètre de ${p} cm. Sa base mesure ${b} cm.`,
    N('Calculer la somme des deux côtés égaux, en centimètres.', p - b, `${p} − ${b} = ${p - b}`),
    N('Calculer la longueur de chaque côté égal, en centimètres.', (p - b) / 2, `{${p - b}|2} = ${(p - b) / 2}`),
    N('Calculer le côté d’un triangle équilatéral de périmètre 36 cm, en centimètres.', 12, '{36|3} = 12')
  ];
});
PLUS('c_tri6', 3, () => {
  const a = pick([40, 50, 70, 80]);
  const b = (180 - a) / 2, c = 180 - 2 * a;
  return [
    `Un triangle isocèle a un angle de ${a}°. On ne sait pas s’il s’agit de l’angle au sommet principal ou d’un angle à la base.`,
    X(`Premier cas : l’angle de ${a}° est au sommet principal. Calculer les deux autres angles.`, (f) => [`Chaque angle à la base : ${f(b)}°`], `{180 − ${a}|2} = ${b}`),
    X(`Second cas : l’angle de ${a}° est à la base. Calculer les deux autres angles.`, (f) => [`Autre angle à la base : ${f(a)}°`, `Angle au sommet principal : ${f(c)}°`], `180 − 2 × ${a} = ${c}`),
    C('Pour quel angle donné n’y a-t-il qu’un seul cas possible ?', '100°', ['40°', '50°', '70°'], 'Deux angles à la base de 100° auraient déjà une somme de 200°.')
  ];
});
PLUS('c_tri6', 3, () => {
  const a = R(20, 40);
  return [
    br(`Un triangle ABC est rectangle en A et son angle B mesure ${a}°.`, 'Un point D est placé sur [BC], de façon que DA = DB.'),
    N('Calculer l’angle C du triangle ABC, en degrés.', 90 - a, `90 − ${a} = ${90 - a}`),
    N('Calculer l’angle BAD, en degrés.', a, 'Le triangle DAB est isocèle en D : ses angles en A et en B sont égaux.'),
    N('Calculer l’angle DAC, en degrés.', 90 - a, `90 − ${a} = ${90 - a}`),
    C('Quelle est la nature du triangle DAC ?', 'Isocèle en D', ['Équilatéral', 'Rectangle en D', 'Isocèle en A'], `Il a deux angles de ${90 - a}°, en A et en C.`)
  ];
});
PLUS('b_solides', 2, () => {
  const n = pick([5, 6, 8]), nom = ({ 5: 'un pentagone', 6: 'un hexagone', 8: 'un octogone' } as Record<number, string>)[n];
  return [
    `Un prisme droit a pour base ${nom}, c’est-à-dire une figure à ${n} côtés.`,
    X('Compter les éléments de ce prisme.', (f) => [`Faces latérales : ${f(n)}`, `Faces en tout : ${f(n + 2)}`, `Sommets : ${f(2 * n)}`], 'Il y a une face latérale par côté de la base, et deux bases.'),
    N('Calculer le nombre d’arêtes.', 3 * n, `${n} arêtes sur chaque base et ${n} arêtes latérales : 3 × ${n} = ${3 * n}.`),
    C('Quelle est la forme d’une face latérale ?', 'Un rectangle', ['Un triangle', 'Un disque', nom[0].toUpperCase() + nom.slice(1)], 'Dans un prisme droit, les faces latérales sont des rectangles.')
  ];
});
PLUS('b_solides', 2, () => {
  const a = R(3, 6), h = R(7, 10);
  return [
    `On fabrique la carcasse d’une lampe en forme de pavé droit, avec du fil de fer. Sa base est un carré de ${a} dm de côté et sa hauteur est ${h} dm.`,
    X('Compter les arêtes.', (f) => [`Arêtes de ${a} dm : ${f(8)}`, `Arêtes de ${h} dm : ${f(4)}`], 'Il y a 4 arêtes sur chaque base et 4 arêtes verticales.'),
    N('Calculer la longueur de fil nécessaire, en décimètres.', 8 * a + 4 * h, `8 × ${a} + 4 × ${h} = ${8 * a + 4 * h}`),
    N('On recouvre de papier les quatre faces verticales. Calculer l’aire de papier, en dm².', 4 * a * h, `4 × ${a} × ${h} = ${4 * a * h}`)
  ];
});
PLUS('b_solides', 3, () => {
  const n = R(4, 8);
  return [
    `Une pyramide a pour base une figure à ${n} côtés.`,
    X('Compter ses éléments.', (f) => [`Faces : ${f(n + 1)}`, `Arêtes : ${f(2 * n)}`, `Sommets : ${f(n + 1)}`], `${n} faces triangulaires et une base ; ${n} arêtes sur la base et ${n} qui montent ; ${n} sommets sur la base et un en haut.`),
    N('Calculer faces + sommets − arêtes.', 2, `${n + 1} + ${n + 1} − ${2 * n} = 2`),
    N('Une autre pyramide a 20 arêtes. Calculer le nombre de côtés de sa base.', 10, 'Il y a deux fois plus d’arêtes que de côtés : {20|2} = 10.'),
    C('Quel solide a 6 faces, 12 arêtes et 8 sommets ?', 'Un pavé droit', ['Une pyramide à base carrée', 'Un prisme à base triangulaire', 'Un cylindre'], 'Le cube est un cas particulier de pavé droit.')
  ];
});
PLUS('b_solides', 3, () => {
  const a = R(3, 6);
  return [
    `On assemble deux cubes identiques de ${a} cm d’arête, en collant une face contre une face.`,
    X('Donner les dimensions du pavé obtenu.', (f) => [`Longueur : ${f(2 * a)} cm`, `Largeur : ${f(a)} cm`, `Hauteur : ${f(a)} cm`], 'Une seule dimension est doublée.'),
    N('Compter les faces carrées visibles des deux cubes.', 10, 'Chaque cube a 6 faces, et 2 faces sont cachées : 12 − 2 = 10.'),
    N('Calculer l’aire totale du pavé obtenu, en cm².', 10 * a * a, `10 × ${a} × ${a} = ${10 * a * a}`),
    C('Comment cette aire se compare-t-elle au total des deux cubes séparés ?', 'Elle est plus petite', ['Elle est égale', 'Elle est plus grande', 'Elle est deux fois plus grande'], `Les deux cubes séparés ont une aire de ${12 * a * a} cm².`)
  ];
});
PLUS('c_cubes', 2, () => {
  const a = R(4, 6), b = R(3, 4), h = R(3, 5);
  return [
    `Une boîte mesure ${a} cm sur ${b} cm sur ${h} cm. On la remplit avec des cubes de 1 cm d’arête.`,
    N('Calculer le nombre de cubes qui tiennent dans la boîte.', a * b * h, `${a} × ${b} × ${h} = ${a * b * h}`),
    N('La boîte est remplie jusqu’à l’avant-dernier étage. Calculer le nombre de cubes déjà posés.', a * b * (h - 1), `${a} × ${b} × ${h - 1} = ${a * b * (h - 1)}`),
    C('On double seulement la hauteur de la boîte. Que devient son volume ?', 'Il est doublé', ['Il est multiplié par 8', 'Il est multiplié par 4', 'Il augmente de 2 cm³'], 'Il y a deux fois plus d’étages identiques.')
  ];
});
PLUS('c_cubes', 2, () => {
  const n = R(3, 5);
  return [
    `Un escalier est construit avec des cubes identiques. La première marche est formée de 1 cube, la deuxième d’une pile de 2 cubes, et ainsi de suite jusqu’à la marche ${n}.`,
    N('Calculer le nombre de cubes de l’escalier.', (n * (n + 1)) / 2, `${Array.from({ length: n }, (_, i) => i + 1).join(' + ')} = ${(n * (n + 1)) / 2}`),
    N('L’escalier est élargi : il fait maintenant 4 cubes de large. Calculer le nouveau nombre de cubes.', 2 * n * (n + 1), `4 × ${(n * (n + 1)) / 2} = ${2 * n * (n + 1)}`),
    N('On ajoute une marche à l’escalier élargi. Calculer le nombre de cubes à ajouter.', 4 * (n + 1), `La marche ${n + 1} compte ${n + 1} cubes en hauteur et 4 en largeur.`)
  ];
});
PLUS('c_cubes', 3, () => {
  return [
    'Un grand cube de 3 cm d’arête est formé de petits cubes de 1 cm. On peint l’extérieur du grand cube, puis on sépare les petits cubes.',
    N('Calculer le nombre de petits cubes.', 27, '3 × 3 × 3 = 27'),
    N('Compter les petits cubes qui ont trois faces peintes.', 8, 'Ce sont les cubes placés aux 8 coins.'),
    N('Compter les petits cubes sans aucune face peinte.', 1, 'Un seul cube est entouré de tous les côtés : celui du centre.'),
    N('Compter les petits cubes qui ont une seule face peinte.', 6, 'Un cube au centre de chacune des 6 faces.')
  ];
});
PLUS('c_cubes', 3, () => {
  const a = pick([20, 30, 40]), c = pick([5, 10]);
  return [
    `Un carton cubique de ${a} cm d’arête doit être rempli de petites boîtes cubiques de ${c} cm d’arête.`,
    N('Calculer le nombre de boîtes le long d’une arête.', a / c, `{${a}|${c}} = ${a / c}`),
    N('Calculer le nombre de boîtes dans le carton.', (a / c) ** 3, `${a / c} × ${a / c} × ${a / c} = ${(a / c) ** 3}`),
    N('Calculer le volume du carton, en cm³.', a ** 3, `${a} × ${a} × ${a} = ${nf(a ** 3)}`),
    C(`Une personne répond ${a / c} boîtes pour tout le carton. Quelle est son erreur ?`, 'Elle compte une seule dimension', ['Elle compte deux fois chaque boîte', 'Elle confond aire et périmètre', 'Elle oublie une boîte'], 'Il faut tenir compte de la longueur, de la largeur et de la hauteur.')
  ];
});
PLUS('b_convav', 2, () => {
  const a = R(4, 9), b = pick([20, 25, 50]);
  return [
    `Une feuille d’autocollants mesure ${a} dm². Chaque autocollant a une aire de ${b} cm².`,
    N('Convertir l’aire de la feuille en cm².', a * 100, `1 dm² = 100 cm², et ${a} × 100 = ${a * 100}.`),
    N('Calculer le nombre d’autocollants, sans perte.', (a * 100) / b, `{${a * 100}|${b}} = ${(a * 100) / b}`),
    N('Calculer l’aire de 200 feuilles, en m².', a * 2, `200 × ${a} = ${200 * a} dm², et 100 dm² = 1 m².`)
  ];
});
PLUS('b_convav', 2, () => {
  const v = pick([250, 500, 750]), n = pick([12, 16, 20]);
  return [
    `Un flacon contient ${v} cm³ de peinture. On ouvre ${n} flacons.`,
    N('Donner la contenance d’un flacon en mL.', v, '1 cm³ = 1 mL'),
    X('Calculer le volume total.', (f) => [`En cm³ : ${f(v * n)}`, `En litres : ${f((v * n) / 1000)}`], `${n} × ${v} = ${nf(n * v)}, et 1 000 cm³ = 1 L.`),
    C('Quel récipient peut recevoir toute cette peinture, sans place perdue inutile ?', `Un seau de ${Math.ceil((v * n) / 1000) + 1} L`, [`Un seau de ${Math.max(1, Math.floor((v * n) / 1000) - 1)} L`, 'Une cuve de 1 m³', 'Un verre de 20 cL'], `Il faut un peu plus que ${nf((v * n) / 1000)} L, et 1 m³ = 1 000 L.`)
  ];
});
PLUS('b_convav', 3, () => {
  const S = pick([50, 80, 120]), h = pick([5, 10, 12]);
  return [
    `Il tombe ${h} mm de pluie sur un toit plat de ${S} m².`,
    N('Convertir la hauteur de pluie en mètres.', h / 1000, `1 m = 1 000 mm, et {${h}|1 000} = ${nf(h / 1000)}.`),
    N('Calculer le volume d’eau tombé sur le toit, en m³.', rnd((S * h) / 1000, 3), `${S} × ${nf(h / 1000)} = ${nf(rnd((S * h) / 1000, 3))}`),
    N('Convertir ce volume en litres.', S * h, `1 m³ = 1 000 L, et ${nf(rnd((S * h) / 1000, 3))} × 1 000 = ${S * h}.`),
    C('Combien de litres d’eau reçoit 1 m² pour 1 mm de pluie ?', '1 L', ['10 L', '0,1 L', '1 000 L'], `{${S * h}|${S} × ${h}} = 1`)
  ];
});
PLUS('b_convav', 3, () => {
  const c = pick([2, 5]);
  return [
    `On remplit un cube de ${c} dm d’arête avec de petits cubes de ${c} cm d’arête.`,
    X('Calculer le volume de chaque cube dans la même unité.', (f) => [`Grand cube : ${f(c ** 3 * 1000)} cm³`, `Petit cube : ${f(c ** 3)} cm³`], `${c} dm = ${c * 10} cm.`),
    N('Calculer le nombre de petits cubes nécessaires.', 1000, `{${nf(c ** 3 * 1000)}|${c ** 3}} = 1 000`),
    C('L’arête est 10 fois plus grande. Par combien le volume est-il multiplié ?', 'Par 1 000', ['Par 10', 'Par 100', 'Par 30'], '10 × 10 × 10 = 1 000'),
    N('Donner la contenance du grand cube, en litres.', c ** 3, '1 dm³ = 1 L')
  ];
});

/* ---------- proportionnalité, données, hasard ---------- */
PLUS('propor', 2, () => {
  const u = pick([1.5, 2.5, 3.5]), a = pick([2, 4]), b = a + 1;
  return [
    `${a} kg de tomates coûtent ${nf(a * u)} €. Le prix est proportionnel à la masse.`,
    N('Calculer le prix de 1 kg, en euros.', u, `{${nf(a * u)}|${a}} = ${nf(u)}`),
    X('Calculer le prix de deux autres masses.', (f) => [`${b} kg : ${f(b * u)} €`, `10 kg : ${f(10 * u)} €`], `On multiplie chaque masse par ${nf(u)}.`),
    N(`Calculer la masse achetée avec ${nf(6 * u)} €, en kilogrammes.`, 6, `{${nf(6 * u)}|${nf(u)}} = 6`)
  ];
});
PLUS('propor', 2, () => {
  const p = R(4, 7), q = p + R(2, 3);
  return [
    br('Deux tarifs existent pour un parking.', `Tarif A : ${p} € pour 2 heures et ${2 * p} € pour 4 heures.`, `Tarif B : ${q} € pour 2 heures et ${q + 4} € pour 4 heures.`),
    C('Quel tarif peut être proportionnel à la durée ?', 'Le tarif A seulement', ['Le tarif B seulement', 'Les deux tarifs', 'Aucun des deux'], `Quand la durée double, le tarif A double : 2 × ${p} = ${2 * p}. Le tarif B ne double pas.`),
    N('Calculer le prix de 6 heures avec le tarif A, s’il reste proportionnel, en euros.', 3 * p, `3 × ${p} = ${3 * p}`),
    N('Calculer le prix de 1 heure avec le tarif A, en euros.', p / 2, `{${p}|2} = ${nf(p / 2)}`)
  ];
});
PLUS('propor', 3, () => {
  const n = 4, c = pick([6, 8, 10]), f0 = pick([200, 300]), q = pick([6, 10]);
  return [
    br(`Une recette pour ${n} personnes demande :`, `• ${f0} g de farine`, `• ${c} cL de lait`, '• 2 œufs'),
    X(`Calculer les quantités pour ${q} personnes.`, (f) => [`Farine : ${f((f0 * q) / n)} g`, `Lait : ${f((c * q) / n)} cL`, `Œufs : ${f((2 * q) / n)}`], `On multiplie chaque quantité par {${q}|${n}} = ${nf(q / n)}.`),
    N('On dispose de 1 kg de farine. Calculer le nombre maximal de personnes, avec la farine seulement.', Math.floor((1000 * n) / f0), `Une personne demande ${f0 / n} g, et ${Math.floor((1000 * n) / f0)} × ${f0 / n} = ${Math.floor((1000 * n) / f0) * (f0 / n)}.`),
    C('Le temps de cuisson est de 30 minutes pour un gâteau. Que peut-on dire pour deux gâteaux cuits ensemble ?', 'Il n’est pas proportionnel au nombre de gâteaux', ['Il est doublé', 'Il est divisé par 2', 'Il est proportionnel à la farine'], 'Les deux gâteaux cuisent en même temps.')
  ];
});
PLUS('propor', 3, () => {
  const a = pick([3, 4, 6]), pa = a * 2, b = pick([5, 8, 10]), pb = rnd(b * 1.9, 2);
  return [
    br('Deux magasins vendent le même stylo par lots.', `Magasin A : ${a} stylos pour ${nf(pa)} €.`, `Magasin B : ${b} stylos pour ${nf(pb)} €.`),
    X('Calculer le prix d’un stylo dans chaque magasin.', (f) => [`Magasin A : ${f(2)} €`, `Magasin B : ${f(1.9)} €`], `{${pa}|${a}} = 2 et {${nf(pb)}|${b}} = 1,9`),
    N(`Calculer l’économie réalisée sur ${a * b} stylos en choisissant le magasin B, en euros.`, rnd(a * b * 0.1, 2), `${a * b} × 0,1 = ${nf(rnd(a * b * 0.1, 2))}`),
    C('Quelle grandeur permet de comparer les deux offres ?', 'Le prix d’un stylo', ['Le prix d’un lot', 'Le nombre de stylos d’un lot', 'La somme des deux prix'], 'Les lots ne contiennent pas le même nombre de stylos.')
  ];
});
PLUS('c_echelle', 2, () => {
  const e = pick([100, 200]), a = R(4, 8), b = R(3, 5);
  return [
    `Sur un plan à l’échelle {1|${e}}, une chambre est un rectangle de ${a} cm sur ${b} cm.`,
    X('Calculer les dimensions réelles de la chambre.', (f) => [`Longueur : ${f((a * e) / 100)} m`, `Largeur : ${f((b * e) / 100)} m`], `${a} × ${e} = ${a * e} cm et ${b} × ${e} = ${b * e} cm`),
    N('Calculer l’aire réelle, en m².', (a * b * e * e) / 10000, `${nf((a * e) / 100)} × ${nf((b * e) / 100)} = ${nf((a * b * e * e) / 10000)}`),
    N('Un lit mesure 2 m de long. Calculer sa longueur sur le plan, en cm.', 200 / e, `{200|${e}} = ${nf(200 / e)}`)
  ];
});
PLUS('c_echelle', 3, () => {
  const L = pick([4, 6, 8]), p = pick([2, 4]);
  const e = (L * 100) / p;
  return [
    `Un mur réel de ${L} m est représenté par un trait de ${p} cm.`,
    X('Calculer l’échelle du plan.', (f) => [`${L} m = ${f(L * 100)} cm`, `Échelle : {1|${f(e)}}`], `{${L * 100}|${p}} = ${e}`),
    N('Sur ce plan, une porte mesure 0,5 cm. Calculer sa largeur réelle, en cm.', e / 2, `0,5 × ${e} = ${nf(e / 2)}`),
    C('Un autre plan est à l’échelle {1|50}. Sur quel plan le mur est-il dessiné le plus grand ?', e === 50 ? 'Les deux dessins ont la même taille' : 'Sur le plan à l’échelle {1|50}', [e === 50 ? 'Sur le plan à l’échelle {1|50}' : 'Les deux dessins ont la même taille', `Sur le plan à l’échelle {1|${e === 50 ? 200 : e}}`, 'On ne peut pas le savoir'], `{1|50} est plus grand que {1|${e === 50 ? 200 : e}} : les longueurs sont moins réduites.`),
    N('Calculer la longueur du mur sur un plan à l’échelle {1|50}, en cm.', (L * 100) / 50, `{${L * 100}|50} = ${(L * 100) / 50}`)
  ];
});
PLUS('b_graph', 2, () => {
  const V = [R(12, 18), R(20, 28), R(8, 11), R(15, 24)], J = ['lundi', 'mardi', 'jeudi', 'vendredi'], s = V.reduce((a, b) => a + b, 0);
  return [
    br('Un accueil note le nombre de visiteurs pendant quatre jours.', ...J.map((j, i) => `• ${j} : ${V[i]}`)),
    N('Calculer le nombre total de visiteurs.', s, `${V.join(' + ')} = ${s}`),
    C('Quel jour y a-t-il eu le moins de visiteurs ?', 'jeudi', ['lundi', 'mardi', 'vendredi'], `${V[2]} est le plus petit des quatre nombres.`),
    N('Dans un diagramme en barres, 1 cm représente 4 visiteurs. Calculer la hauteur de la barre du lundi, en cm.', V[0] / 4, `{${V[0]}|4} = ${nf(V[0] / 4)}`)
  ];
});
PLUS('b_graph', 3, () => {
  const a = R(10, 15), b = R(8, 14), c = R(9, 16), d = R(7, 12), n = a + b + c + d;
  return [
    `Un collège interroge ${n} élèves sur leur repas de midi. ${a + b} sont des filles et ${a} d’entre elles mangent à la cantine. En tout, ${a + c} élèves mangent à la cantine.`,
    N('Calculer le nombre de filles qui ne mangent pas à la cantine.', b, `${a + b} − ${a} = ${b}`),
    X('Calculer le nombre de garçons.', (f) => [`À la cantine : ${f(c)}`, `En tout : ${f(c + d)}`], `${a + c} − ${a} = ${c} et ${n} − ${a + b} = ${c + d}`),
    N('Calculer le nombre de garçons qui ne mangent pas à la cantine.', d, `${c + d} − ${c} = ${d}`),
    C('Quelle présentation convient le mieux pour ces données ?', 'Un tableau à double entrée', ['Un graphique en courbe', 'Une droite graduée', 'Une liste de prénoms'], 'Il y a deux critères : fille ou garçon, cantine ou non.')
  ];
});
PLUS('b_fracde', 2, () => {
  const p = pick([40, 60, 80, 120]);
  return [
    `Un pantalon coûte ${p} €. Un magasin le propose avec une réduction de 25 %.`,
    N('Calculer la réduction, en euros.', p / 4, `25 % est le quart : {${p}|4} = ${p / 4}.`),
    N('Calculer le nouveau prix, en euros.', p - p / 4, `${p} − ${p / 4} = ${p - p / 4}`),
    C('Quelle fraction du prix de départ paie-t-on ?', '{3|4}', ['{1|4}', '{1|2}', '{2|3}'], 'On enlève un quart : il reste trois quarts.')
  ];
});
PLUS('b_fracde', 3, () => {
  const u = R(6, 14), T = u * 20;
  return [
    `Un sondage interroge ${T} personnes. 45 % préfèrent la mer, 30 % la montagne et les autres la campagne.`,
    N('Calculer le pourcentage de personnes qui préfèrent la campagne.', 25, '100 − 45 − 30 = 25'),
    X('Calculer le nombre de personnes pour chaque réponse.', (f) => [`Mer : ${f(9 * u)}`, `Montagne : ${f(6 * u)}`, `Campagne : ${f(5 * u)}`], `10 % de ${T} font ${2 * u}, et 5 % font ${u}.`),
    N('Parmi les personnes qui préfèrent la montagne, la moitié y vont en hiver. Calculer le pourcentage de toutes les personnes que cela représente.', 15, 'La moitié de 30 % est 15 %.')
  ];
});
PLUS('n_hasard', 2, () => {
  const r = R(2, 4), b = R(3, 5), v = 10 - r - b;
  return [
    `Un sac opaque contient 10 boules : ${r} rouges, ${b} bleues et ${v} vertes. On tire une boule au hasard.`,
    X('Donner la probabilité de tirer chaque couleur.', (f) => [`Rouge : {${f(r)}|10}`, `Bleue : {${f(b)}|10}`, `Verte : {${f(v)}|10}`], 'On compte les boules de chaque couleur sur les 10 boules.'),
    N('Calculer la somme de ces trois probabilités.', 1, `{${r} + ${b} + ${v}|10} = 1`),
    X('Donner la probabilité de tirer une boule qui n’est pas rouge.', (f) => [`{${f(10 - r)}|10}`], `${b} + ${v} = ${10 - r} boules ne sont pas rouges.`)
  ];
});
PLUS('n_hasard', 2, () => {
  const k = R(2, 5);
  return [
    'On lance un dé équilibré à six faces, numérotées de 1 à 6.',
    X('Donner des probabilités.', (f) => [`Obtenir un nombre pair : {${f(3)}|6}`, `Obtenir un nombre plus grand que ${k} : {${f(6 - k)}|6}`], `Les nombres pairs sont 2, 4 et 6. ${6 - k} nombre${6 - k > 1 ? 's sont plus grands' : ' est plus grand'} que ${k}.`),
    C('Quel événement est certain ?', 'Obtenir un nombre plus petit que 7', ['Obtenir 6', 'Obtenir un nombre pair', 'Obtenir un nombre plus grand que 6'], 'Toutes les faces portent un nombre de 1 à 6.'),
    C('Quel événement est impossible ?', 'Obtenir un multiple de 7', ['Obtenir un multiple de 3', 'Obtenir 1', 'Obtenir un nombre impair'], 'Aucune face ne porte un multiple de 7.')
  ];
});
PLUS('n_hasard', 3, () => {
  const g = R(2, 3);
  return [
    `Une roue a 20 secteurs identiques. ${2 * g} secteurs font gagner un livre et ${g} font gagner un vélo. Les autres sont perdants.`,
    X('Donner la probabilité de gagner quelque chose.', (f) => [`{${f(3 * g)}|20}`, `En pourcentage : ${f(15 * g)} %`], `${2 * g} + ${g} = ${3 * g}, et chaque secteur représente 5 %.`),
    N('Calculer le nombre de secteurs à transformer en secteurs gagnants pour avoir une chance sur deux de gagner.', 10 - 3 * g, `Il faut 10 secteurs gagnants : 10 − ${3 * g} = ${10 - 3 * g}.`),
    C('Une personne a perdu dix fois de suite. Que peut-on dire de la partie suivante ?', 'La probabilité de gagner n’a pas changé', ['Elle va gagner', 'Elle a plus de chances de gagner', 'Elle a moins de chances de gagner'], 'La roue ne garde pas la mémoire des parties précédentes.')
  ];
});
PLUS('n_hasard', 3, () => {
  const a = R(2, 3);
  return [
    br('Deux sacs contiennent des jetons.', `Sac A : ${a} jetons gagnants et ${5 - a} perdants.`, `Sac B : ${2 * a + 1} jetons gagnants et ${9 - 2 * a} perdants.`),
    X('Écrire la probabilité de gagner avec le même dénominateur.', (f) => [`Sac A : {${a}|5} = {${f(2 * a)}|10}`, `Sac B : {${f(2 * a + 1)}|10}`], 'Le sac B contient 10 jetons en tout.'),
    C('Quel sac faut-il choisir ?', 'Le sac B', ['Le sac A', 'L’un ou l’autre, les chances sont égales'], `${2 * a + 1} est plus grand que ${2 * a}.`),
    C('On verse tous les jetons dans un seul sac. Quelle est la probabilité de gagner ?', `{${3 * a + 1}|15}`, [`{${3 * a + 1}|10}`, `{${2 * a + 1}|15}`, `{${4 * a + 1}|20}`], `Il y a ${a} + ${2 * a + 1} = ${3 * a + 1} jetons gagnants sur 15.`)
  ];
});

/* ---------- motifs et programmes ---------- */
PLUS('c_motif', 2, () => {
  const d = pick([3, 4, 5]), a = R(1, 3);
  return [
    `Une suite de motifs est faite avec des carreaux. Le motif 1 en compte ${d + a}, le motif 2 en compte ${2 * d + a} et le motif 3 en compte ${3 * d + a}.`,
    N('Calculer le nombre de carreaux ajoutés à chaque motif.', d, `${2 * d + a} − ${d + a} = ${d}`),
    X('Écrire le nombre de carreaux du motif 7.', (f) => [`7 × ${f(d)} + ${f(a)} = ${f(7 * d + a)}`], `Chaque motif compte ${d} fois son numéro, plus ${a}.`),
    N('Calculer l’écart entre le motif 12 et le motif 7.', 5 * d, `Il y a 5 étapes : 5 × ${d} = ${5 * d}.`)
  ];
});
PLUS('c_motif', 2, () => {
  return [
    'Le motif 1 est un carré de 1 jeton. Le motif 2 est un carré de 2 jetons sur 2. Le motif 3 est un carré de 3 jetons sur 3.',
    X('Calculer le nombre de jetons.', (f) => [`Motif 3 : ${f(9)}`, `Motif 4 : ${f(16)}`, `Motif 5 : ${f(25)}`], 'On multiplie le numéro du motif par lui-même.'),
    X('Calculer le nombre de jetons ajoutés.', (f) => [`Du motif 3 au motif 4 : ${f(7)}`, `Du motif 4 au motif 5 : ${f(9)}`], '16 − 9 = 7 et 25 − 16 = 9'),
    C('Ajoute-t-on toujours le même nombre de jetons ?', 'Non, on en ajoute 2 de plus à chaque fois', ['Oui, toujours 7 jetons', 'Non, on en ajoute 1 de plus à chaque fois', 'Oui, car les motifs sont des carrés'], 'On ajoute 3, puis 5, puis 7, puis 9 jetons.')
  ];
});
PLUS('c_motif', 3, () => {
  const a = R(4, 7), b = a + 1, k = R(8, 12);
  return [
    br('Deux suites de motifs sont faites avec des allumettes.', `Suite A : ${a} allumettes par étape, plus ${k} au départ.`, `Suite B : ${b} allumettes par étape, plus 1 au départ.`),
    X('Calculer le nombre d’allumettes du motif 5.', (f) => [`Suite A : ${f(5 * a + k)}`, `Suite B : ${f(5 * b + 1)}`], `5 × ${a} + ${k} = ${5 * a + k} et 5 × ${b} + 1 = ${5 * b + 1}`),
    N('À chaque étape, la suite B rattrape 1 allumette. Trouver le numéro du motif où les deux suites sont égales.', k - 1, `Au départ, l’écart est ${k} − 1 = ${k - 1}.`),
    N('Calculer le nombre d’allumettes de ce motif.', (k - 1) * a + k, `${k - 1} × ${a} + ${k} = ${(k - 1) * a + k}`)
  ];
});
PLUS('c_motif', 3, () => {
  const n = R(5, 9), c = R(3, 6), s = R(2, 5);
  return [
    `${n} cahiers identiques et un stylo coûtent ${n * c + s} €. ${n + 2} cahiers et un stylo coûtent ${(n + 2) * c + s} €.`,
    N('Calculer le prix de 2 cahiers, en euros.', 2 * c, `${(n + 2) * c + s} − ${n * c + s} = ${2 * c}`),
    N('Calculer le prix d’un cahier, en euros.', c, `{${2 * c}|2} = ${c}`),
    N('Calculer le prix du stylo, en euros.', s, `${n * c + s} − ${n} × ${c} = ${s}`)
  ];
});
PLUS('b_instr', 2, () => {
  const n = pick([5, 6, 8]), l = pick([30, 40, 50]);
  return [
    br('Un robot exécute ce programme :', `Répéter ${n} fois :`, `— avancer de ${l} pas`, '— tourner à droite de … degrés', 'Il doit tracer une figure fermée à côtés égaux.'),
    N('Calculer l’angle à écrire à la place des pointillés.', 360 / n, `Le robot fait un tour complet : {360|${n}} = ${360 / n}.`),
    N('Calculer la longueur totale du tracé, en pas.', n * l, `${n} × ${l} = ${n * l}`),
    N(`On veut un tracé de ${n * 2 * l} pas, avec la même forme. Calculer la nouvelle longueur d’un côté, en pas.`, 2 * l, `{${n * 2 * l}|${n}} = ${2 * l}`)
  ];
});
PLUS('b_instr', 2, () => {
  const a = R(3, 6), b = R(2, 4);
  return [
    br('Un robot est sur un quadrillage, au point (1 ; 1). Il regarde vers la droite.', `Il avance de ${a} cases.`, 'Il tourne à gauche de 90 degrés.', `Il avance de ${b} cases.`),
    X('Donner sa position après le premier déplacement.', (f) => [`(${f(1 + a)} ; ${f(1)})`], `1 + ${a} = ${1 + a}`),
    X('Donner sa position finale.', (f) => [`(${f(1 + a)} ; ${f(1 + b)})`], 'Après le virage, le robot monte.'),
    C('Dans quelle direction regarde-t-il à la fin ?', 'Vers le haut', ['Vers le bas', 'Vers la droite', 'Vers la gauche'], 'Il regardait vers la droite, puis il a tourné à gauche d’un quart de tour.')
  ];
});
PLUS('b_instr', 3, () => {
  const n = R(4, 6), l = pick([10, 20]), h = l;
  return [
    br('Un robot dessine un escalier :', `Répéter ${n} fois :`, `— avancer de ${l} pas`, '— tourner à gauche de 90 degrés', `— avancer de ${h} pas`, '— tourner à droite de 90 degrés'),
    X('Calculer le déplacement total.', (f) => [`Vers la droite : ${f(n * l)} pas`, `Vers le haut : ${f(n * h)} pas`], `${n} × ${l} = ${n * l} et ${n} × ${h} = ${n * h}`),
    N('Calculer la longueur du trait dessiné, en pas.', n * (l + h), `${n} × (${l} + ${h}) = ${n * (l + h)}`),
    C('On oublie la dernière ligne du programme. Que dessine le robot ?', 'Un carré', ['Le même escalier', 'Un escalier qui descend', 'Une ligne droite'], `Il tourne toujours à gauche, d’un quart de tour, et parcourt ${2 * l} pas entre deux virages.`)
  ];
});
PLUS('b_instr', 3, () => {
  const c = pick([20, 30]), n = pick([3, 4]), e = 10;
  return [
    br('Un programme trace des carrés en file :', `Répéter ${n} fois :`, `— tracer un carré de ${c} pas de côté`, '— lever le stylo', `— avancer de ${c + e} pas`, '— baisser le stylo'),
    N('Calculer l’espace entre deux carrés, en pas.', e, `${c + e} − ${c} = ${e}`),
    N('Calculer la longueur de trait tracée, en pas.', 4 * c * n, `${n} × 4 × ${c} = ${4 * c * n}`),
    N('Calculer la largeur totale du dessin, en pas.', n * c + (n - 1) * e, `${n} carrés et ${n - 1} espaces : ${n} × ${c} + ${n - 1} × ${e} = ${n * c + (n - 1) * e}`),
    C('Pourquoi faut-il lever le stylo ?', 'Pour se déplacer sans tracer', ['Pour changer de couleur', 'Pour tourner', 'Pour finir le carré'], 'Sinon, un trait relierait les carrés.')
  ];
});
PLUS('b_prog', 2, () => {
  const a = R(2, 4), b = R(3, 8), n = R(4, 9);
  return [
    br('Voici un programme de calcul :', '• Choisir un nombre', `• Ajouter ${b}`, `• Multiplier le résultat par ${a}`),
    X(`Appliquer le programme au nombre ${n}.`, (f) => [`${n} + ${b} = ${f(n + b)}`, `${n + b} × ${a} = ${f((n + b) * a)}`], 'On suit les étapes dans l’ordre.'),
    C('Quel calcul écrit en une seule ligne convient ?', `(${n} + ${b}) × ${a}`, [`${n} + ${b} × ${a}`, `${n} × ${a} + ${b}`, `${n} + (${b} × ${a})`], 'Les parenthèses montrent que l’addition est faite en premier.'),
    N('Calculer l’écart entre les résultats obtenus avec deux nombres qui se suivent.', a, `Le résultat de l’addition augmente de 1, et il est multiplié par ${a}.`)
  ];
});
PLUS('b_prog', 2, () => {
  const a = R(3, 5), n = R(4, 8);
  return [
    br('Voici un programme :', 'Mettre total à 0', `Répéter ${a} fois : ajouter ${n} à total`, 'Ajouter 1 à total'),
    X('Suivre la valeur de total.', (f) => [`Après le premier tour : ${f(n)}`, `Après le deuxième tour : ${f(2 * n)}`, `À la fin : ${f(a * n + 1)}`], `${a} × ${n} + 1 = ${a * n + 1}`),
    C('Quelle opération la répétition remplace-t-elle ?', `${a} × ${n}`, [`${a} + ${n}`, `${n} − ${a}`, `${n} × ${n}`], `Ajouter ${a} fois le nombre ${n}, c’est multiplier.`),
    N(`On veut obtenir ${10 * n + 1} à la fin. Calculer le nombre de répétitions.`, 10, `${10 * n + 1} − 1 = ${10 * n} et {${10 * n}|${n}} = 10`)
  ];
});
PLUS('b_prog', 3, () => {
  const a = R(2, 4), b = R(3, 7), n = R(5, 9);
  const r = n * a + b;
  return [
    br('Un programme de calcul a une étape cachée :', '• Choisir un nombre', '• Multiplier par …', `• Ajouter ${b}`, `Avec le nombre ${n}, on obtient ${r}.`),
    N(`Calculer le nombre obtenu avant d’ajouter ${b}.`, n * a, `${r} − ${b} = ${n * a}`),
    N('Trouver le nombre caché.', a, `{${n * a}|${n}} = ${a}`),
    N('Calculer le résultat du programme pour le nombre 20.', 20 * a + b, `20 × ${a} + ${b} = ${20 * a + b}`),
    N(`Trouver le nombre de départ qui donne ${12 * a + b}.`, 12, `${12 * a + b} − ${b} = ${12 * a} et {${12 * a}|${a}} = 12`)
  ];
});
PLUS('b_prog', 3, () => {
  const k = R(3, 6);
  return [
    br('Voici un programme de calcul :', '• Choisir un nombre', `• Ajouter ${k}`, '• Multiplier par 2', `• Soustraire ${2 * k}`),
    X('Appliquer le programme à deux nombres.', (f) => [`Avec 5 : ${f(10)}`, `Avec 12 : ${f(24)}`], `(5 + ${k}) × 2 − ${2 * k} = 10 et (12 + ${k}) × 2 − ${2 * k} = 24`),
    C('Que fait ce programme ?', 'Il donne le double du nombre choisi', ['Il redonne le nombre choisi', `Il ajoute ${k} au nombre choisi`, 'Il donne toujours un multiple de 5'], `On ajoute 2 fois ${k}, puis on l’enlève.`),
    N('Trouver le nombre choisi si le résultat est 50.', 25, '{50|2} = 25')
  ];
});

// --- programmes de calcul, 6e seulement : davantage de matière pour le niveau 3
PLUS('b_prog@sixieme', 3, () => {
  const a = R(3, 6), b = R(4, 9);
  return [
    br('Deux programmes de calcul partent du même nombre.', `Programme 1 : ajouter ${b}, puis multiplier par ${a}.`, `Programme 2 : multiplier par ${a}, puis ajouter ${b}.`),
    X('Appliquer les deux programmes au nombre 10.', (f) => [`Programme 1 : ${f((10 + b) * a)}`, `Programme 2 : ${f(10 * a + b)}`], `(10 + ${b}) × ${a} = ${(10 + b) * a} et 10 × ${a} + ${b} = ${10 * a + b}`),
    N('Calculer l’écart entre les deux résultats.', (a - 1) * b, `${(10 + b) * a} − ${10 * a + b} = ${(a - 1) * b}`),
    C('Pourquoi les résultats sont-ils différents ?', `Le nombre ${b} est multiplié seulement dans le premier programme`, ['Le nombre de départ n’est pas le même', 'Le second programme contient une opération de plus', 'L’ordre des étapes ne change jamais le résultat'], `Dans le programme 1, on multiplie par ${a} une somme qui contient déjà ${b}.`)
  ];
});
PLUS('b_prog@sixieme', 3, () => {
  const n = R(4, 6), p = R(3, 7), d = R(20, 30);
  return [
    br('Voici un programme :', `Mettre reste à ${d + n * p}`, `Répéter ${n} fois : enlever ${p} à reste`, 'Afficher reste'),
    X('Suivre la valeur de reste.', (f) => [`Après le premier tour : ${f(d + n * p - p)}`, `Après le deuxième tour : ${f(d + n * p - 2 * p)}`], `On enlève ${p} à chaque tour, à partir de ${d + n * p}.`),
    N('Calculer le nombre affiché.', d, `${d + n * p} − ${n} × ${p} = ${d}`),
    N(`On veut afficher ${d + p}. Calculer le nombre de répétitions à écrire.`, n - 1, `Il faut enlever ${(n - 1) * p} en tout : {${(n - 1) * p}|${p}} = ${n - 1}.`),
    C('Que calcule ce programme ?', `${d + n * p} − ${n} × ${p}`, [`${d + n * p} − ${n} − ${p}`, `(${d + n * p} − ${n}) × ${p}`, `${n} × ${p} − ${n}`], `Enlever ${n} fois le nombre ${p}, c’est enlever le produit ${n} × ${p}.`)
  ];
});
