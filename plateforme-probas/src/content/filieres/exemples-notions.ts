/**
 * Exemple rédigé de chaque méthode du cours, au lycée : une situation par filière (industrie, commerce, gestion,
 * hôtellerie-restauration, sanitaire et social). La première ligne est l'énoncé, les suivantes sont la correction.
 * Les notions absentes gardent l'exemple du tronc commun : ce sont des calculs seuls, sans situation.
 */
import { nf, rnd } from '../../engine/format';
import type { FiliereId } from '../../data/filieres';
import { eur } from './outils';
import { par } from './figures';
import { py } from '../notions/nouvelles';

type Redige = (f: FiliereId) => string[];
const v = (x: number) => nf(rnd(x, 4));
/** = si la valeur arrondie est exacte, ≈ sinon */
const eg = (x: number, d = 2) => `${Math.abs(x - rnd(x, d)) < 1e-9 ? '=' : '≈'} ${nf(rnd(x, d))}`;
const sg = (x: number) => (x < 0 ? `− ${v(-x)}` : `+ ${v(x)}`);
const et = (L: number[]) => (L.length < 2 ? L.join('') : `${L.slice(0, -1).join(', ')} et ${L[L.length - 1]}`);
const som = (L: number[]) => L.reduce((a, b) => a + b, 0);
/** a_x + b, sans coefficient 1 */
const aff = (a: number, b: number) => `${v(a)}_x${b ? ` ${sg(b)}` : ''}`;
const poly = (a: number, b: number, c: number) => `${a === 1 ? '' : a === -1 ? '−' : a < 0 ? `−${-a}` : a}_x^{2} ${sg(b)}_x ${sg(c)}`;
const neg = (x: number) => (x < 0 ? `−${v(-x)}` : v(x));

/** coût fixe et coût par unité : énoncé, prix unitaire, part fixe, total, unité, lettre */
const FORFAITS: [string, number, number, number, string][] = [
  ['Un réparateur facture 30 € de déplacement, puis 45 € par heure. La facture est de 165 €. Trouver le nombre d’heures _x.', 45, 30, 165, 'heures'],
  ['Une boutique en ligne vend des tasses à 12 € l’une, plus 6 € de livraison. Le total est de 66 €. Trouver le nombre de tasses _x.', 12, 6, 66, 'tasses'],
  ['Un logiciel coûte 20 € par mois, plus 5 € par utilisateur. La facture du mois est de 75 €. Trouver le nombre d’utilisateurs _x.', 5, 20, 75, 'utilisateurs'],
  ['Une salle de réception coûte 200 €, plus 25 € par convive. Le total est de 1 200 €. Trouver le nombre de convives _x.', 25, 200, 1200, 'convives'],
  ['Un cabinet demande 15 € de dossier, puis 18 € par séance. Le total est de 105 €. Trouver le nombre de séances _x.', 18, 15, 105, 'séances']
];
/** modèles du second degré : énoncé, a, b, c, valeur de x à calculer, unité de f, nom de x */
const PARABOLES: [string, number, number, number, number, string, string][] = [
  ['Le bénéfice d’un atelier qui fabrique _x pièces est _f(_x) = §, en €.', -1, 20, -36, 8, '€', 'pièces'],
  ['Le bénéfice d’un magasin qui vend _x sacs est _f(_x) = §, en €.', -2, 40, -50, 5, '€', 'sacs'],
  ['Le coût moyen d’un dossier, quand un service en traite _x par heure, est _f(_x) = §, en €.', 1, -6, 20, 4, '€', 'dossiers'],
  ['Le bénéfice d’un restaurant qui sert _x menus est _f(_x) = §, en €.', -1, 30, -100, 10, '€', 'menus'],
  ['Le temps d’attente dans un cabinet ouvert depuis _x heures est _f(_x) = §, en minutes.', 1, -8, 50, 3, 'minutes', 'heures']
];
const DROITES: [string, number, number, number, number, string][] = [
  ['L’usure _y d’un outil, en micromètres, est estimée à partir de sa durée d’utilisation _x, en heures.', 3, 10, 20, 0.99, 'micromètres'],
  ['Le nombre de ventes _y est estimé à partir du nombre de visiteurs _x.', 0.2, 5, 100, 0.97, 'ventes'],
  ['La durée de traitement _y, en minutes, est estimée à partir du nombre de dossiers _x.', 12, 10, 5, 0.98, 'minutes'],
  ['Le nombre de boissons vendues _y est estimé à partir de la température _x, en °C.', 4, -40, 30, 0.96, 'boissons'],
  ['La durée d’une visite _y, en minutes, est estimée à partir du nombre de soins _x.', 8, 10, 4, 0.98, 'minutes']
];
const SECOND = (f: FiliereId) => {
  const [s, a, b, c, x, u, n] = par(f, PARABOLES);
  return { s: s.replace('§', poly(a, b, c)), a, b, c, x, u, n, F: (t: number) => a * t * t + b * t + c };
};

/** courbe qui monte puis descend : situation, départ, sommet, arrivée, hauteur lue et ses deux abscisses */
const COURBE = (f: FiliereId) =>
  par<[string, [number, number], [number, number], [number, number], number, number, number]>(f, [
    ['_f(_x) est la température d’un four, en °C, après _x heures.', [0, 20], [3, 500], [8, 60], 300, 2, 5],
    ['_f(_x) est le nombre de clients d’un magasin à _x heures.', [9, 10], [17, 80], [20, 15], 50, 13, 19],
    ['_f(_x) est le nombre d’appels reçus par un standard à _x heures.', [8, 5], [11, 40], [18, 10], 30, 10, 14],
    ['_f(_x) est le nombre de clients d’un restaurant à _x heures.', [11, 10], [13, 90], [15, 5], 60, 12, 14],
    ['_f(_x) est la température d’un patient, en °C, _x heures après son arrivée.', [0, 37], [6, 39.5], [24, 37.2], 38, 2, 16]
  ]);
const VEC = (n: string) => `<span class="vec">${n}</span>`;

export const EXEMPLES_NOTIONS: Record<string, Redige> = {
  /* ---------- Seconde : calculs ---------- */
  conversions: (f) => {
    const [s, x, u, k, w] = par<[string, number, string, number, string]>(f, [
      ['Une tôle mesure 1,25 m de long. Convertir cette longueur en mm.', 1.25, 'm', 1000, 'mm'],
      ['Un ruban mesure 3,5 m. Convertir cette longueur en cm.', 3.5, 'm', 100, 'cm'],
      ['Un lot de dossiers pèse 2,4 kg. Convertir cette masse en g.', 2.4, 'kg', 1000, 'g'],
      ['Une recette demande 0,75 L de lait. Convertir ce volume en cL.', 0.75, 'L', 100, 'cL'],
      ['Un flacon contient 0,25 L de solution. Convertir ce volume en mL.', 0.25, 'L', 1000, 'mL']
    ]);
    return [s, `On sait que 1 ${u} = ${nf(k)} ${w}.`, `${v(x)} × ${nf(k)} = ${v(x * k)}`, `Donc ${v(x)} ${u} = ${v(x * k)} ${w}.`];
  },
  frac_quant: (f) => {
    const [s, a, b, N, w] = par<[string, number, number, number, string]>(f, [
      ['Un atelier fabrique 60 pièces. Les {3|4} des pièces sont contrôlées. Calculer leur nombre.', 3, 4, 60, 'pièces sont contrôlées'],
      ['Un rayon contient 200 articles. Les {2|5} des articles sont en promotion. Calculer leur nombre.', 2, 5, 200, 'articles sont en promotion'],
      ['Un service a envoyé 250 factures. Les {3|10} des factures sont payées. Calculer leur nombre.', 3, 10, 250, 'factures sont payées'],
      ['Un restaurant reçoit 90 clients. Les {2|3} des clients prennent un dessert. Calculer leur nombre.', 2, 3, 90, 'clients prennent un dessert'],
      ['Une résidence accueille 240 personnes. Les {3|8} des résidents ont plus de 90 ans. Calculer leur nombre.', 3, 8, 240, 'résidents ont plus de 90 ans']
    ]);
    return [s, `Une part : {${N}|${b}} = ${N / b}`, `${a} parts : ${a} × ${N / b} = ${(a * N) / b}`, `Donc ${(a * N) / b} ${w}.`];
  },
  propor: (f) => {
    const [s, n, T, m, u, un, w] = par<[string, number, number, number, string, string, string]>(f, [
      ['12 boulons identiques pèsent 600 g. Calculer la masse de 20 boulons.', 12, 600, 20, 'g', 'un boulon', '20 boulons pèsent §.'],
      ['5 bougies identiques coûtent 20 €. Calculer le prix de 8 bougies.', 5, 20, 8, '€', 'une bougie', '8 bougies coûtent §.'],
      ['Une imprimante sort 60 pages en 3 minutes. Calculer le nombre de pages imprimées en 10 minutes.', 3, 60, 10, 'pages', 'une minute', 'En 10 minutes, l’imprimante sort §.'],
      ['Il faut 600 g de légumes pour 4 personnes. Calculer la masse nécessaire pour 30 personnes.', 4, 600, 30, 'g', 'une personne', 'Il faut § de légumes pour 30 personnes.'],
      ['Une perfusion écoule 250 mL en 2 heures. Calculer le volume écoulé en 5 heures.', 2, 250, 5, 'mL', 'une heure', 'En 5 heures, la perfusion écoule §.']
    ]);
    return [s, `Pour ${un} : {${T}|${n}} = ${v(T / n)} ${u}`, `${m} × ${v(T / n)} = ${v((m * T) / n)}`, w.replace('§', `${nf((m * T) / n)} ${u}`)];
  },
  coef_mult: (f) => {
    const [s, V, t, u, w] = par<[string, number, number, string, string]>(f, [
      ['Une machine consomme 80 kWh par jour. Après un réglage, sa consommation baisse de 15 %. Calculer la nouvelle consommation.', 80, -15, 'kWh', 'La nouvelle consommation est de'],
      ['Un sac est vendu 60 €. Son prix baisse de 20 %. Calculer le nouveau prix.', 60, -20, '€', 'Le nouveau prix est de'],
      ['Le loyer d’un bureau est de 900 €. Il augmente de 2 %. Calculer le nouveau loyer.', 900, 2, '€', 'Le nouveau loyer est de'],
      ['Un menu coûte 25 €. Son prix augmente de 4 %. Calculer le nouveau prix.', 25, 4, '€', 'Le nouveau prix est de'],
      ['Une résidence accueille 120 personnes. Ce nombre augmente de 5 %. Calculer le nouveau nombre de résidents.', 120, 5, 'résidents', 'La résidence accueille maintenant']
    ]), c = 1 + t / 100;
    return [s, `Coefficient : 1 ${t < 0 ? '−' : '+'} {${Math.abs(t)}|100} = ${v(c)}`, `${V} × ${v(c)} = ${v(V * c)}`, `${w} ${v(V * c)} ${u}.`];
  },
  evolution: (f) => {
    const [s, A, B] = par<[string, number, number]>(f, [
      ['Le nombre de pièces refusées passe de 50 à 40 par semaine. Calculer le taux d’évolution.', 50, 40],
      ['Le nombre de ventes passe de 80 à 100 par jour. Calculer le taux d’évolution.', 80, 100],
      ['Le délai de paiement des clients passe de 40 à 30 jours. Calculer le taux d’évolution.', 40, 30],
      ['Le nombre de couverts passe de 120 à 150 par jour. Calculer le taux d’évolution.', 120, 150],
      ['Le nombre de visites à domicile passe de 60 à 72 par semaine. Calculer le taux d’évolution.', 60, 72]
    ]), d = B - A, t = d / A;
    return [s, `Taux d’évolution = {valeur finale − valeur initiale|valeur initiale}`, `{${B} − ${A}|${A}} = {${neg(d)}|${A}} = ${neg(t)}`, `C’est une ${d < 0 ? 'baisse' : 'hausse'} de ${v(Math.abs(t) * 100)} %.`];
  },
  tva: (f) => {
    const [s, H, t] = par<[string, number, number]>(f, [
      ['Une perceuse coûte 150 € HT. La TVA est de 20 %. Calculer le prix TTC.', 150, 20],
      ['Une robe coûte 40 € HT. La TVA est de 20 %. Calculer le prix TTC.', 40, 20],
      ['Un fauteuil de bureau coûte 90 € HT. La TVA est de 20 %. Calculer le prix TTC.', 90, 20],
      ['Un repas servi au restaurant coûte 30 € HT. La TVA est de 10 %. Calculer le prix TTC.', 30, 10],
      ['Un fauteuil roulant coûte 400 € HT. La TVA est de 5,5 %. Calculer le prix TTC.', 400, 5.5]
    ]), T = (H * t) / 100;
    return [s, `TVA : {${v(t)}|100} × ${H} = ${v(T)} €`, `Prix TTC : ${H} + ${v(T)} = ${v(H + T)}`, `Le prix TTC est de ${v(H + T)} €.`];
  },
  l_prix: (f) => {
    const [o, B, r] = par<[string, number, number]>(f, [
      ['Un atelier commande des disques à meuler', 500, 10],
      ['Un magasin commande des vêtements', 800, 25],
      ['Un service commande des fournitures de bureau', 300, 20],
      ['Un restaurant commande de la vaisselle', 600, 5],
      ['Une résidence commande du linge de lit', 400, 15]
    ]), R = (B * r) / 100, N = B - R, T = N * 0.2;
    return [`${o}. Montant brut : ${B} €, remise : ${r} %, TVA : 20 %. Calculer le net à payer.`, `Remise : ${B} × ${v(r / 100)} = ${v(R)} €`, `Net HT : ${B} − ${v(R)} = ${v(N)} €`, `TVA : ${v(N)} × 0,2 = ${v(T)} €`, `Net à payer : ${v(N)} + ${v(T)} = ${v(N + T)}`, `Le net à payer est de ${v(N + T)} €.`];
  },
  l_intsimp: (f) => {
    const [q, C, t, m] = par<[string, number, number, number]>(f, [
      ['Un atelier', 6000, 3, 4],
      ['Un magasin', 2400, 2, 6],
      ['Une entreprise', 9000, 4, 3],
      ['Un restaurant', 3600, 3, 5],
      ['Une association d’aide à domicile', 1500, 4, 6]
    ]), A = (C * t) / 100, I = (A * m) / 12;
    return [`${q} place ${nf(C)} € pendant ${m} mois, à ${t} % par an. Calculer les intérêts simples et la valeur acquise.`, `Intérêts = ${nf(C)} × ${v(t / 100)} × {${m}|12}`, `Intérêts = ${v(A)} × {${m}|12} = ${v(I)}`, `Valeur acquise = ${nf(C)} + ${v(I)} = ${v(C + I)}`, `Les intérêts sont de ${v(I)} € et la valeur acquise est de ${v(C + I)} €.`];
  },
  equations: (f) => {
    const [s, a, b, c, u] = par(f, FORFAITS);
    return [s, `Équation : ${aff(a, b)} = ${nf(c)}`, `On soustrait ${b} : ${a}_x = ${nf(c - b)}`, `On divise par ${a} : _x = {${nf(c - b)}|${a}} = ${(c - b) / a}`, `Le nombre ${/^[aeiouh]/.test(u) ? 'd’' : 'de '}${u} est ${(c - b) / a}.`];
  },
  l_ineq: (f) => {
    const [s, a, b, c, u] = par<[string, number, number, number, string]>(f, [
      ['Un chariot vide pèse 40 kg. Une caisse pèse 16 kg. Le chariot chargé ne doit pas dépasser 200 kg. Combien de caisses _x peut-on charger au plus ?', 16, 40, 200, 'caisses'],
      ['Un présentoir vide pèse 8 kg. Une boîte pèse 3 kg. Le présentoir chargé ne doit pas dépasser 50 kg. Combien de boîtes _x peut-on poser au plus ?', 3, 8, 50, 'boîtes'],
      ['Un carton vide pèse 1 kg. Un classeur pèse 2,5 kg. Le carton plein ne doit pas dépasser 16 kg. Combien de classeurs _x peut-on ranger au plus ?', 2.5, 1, 16, 'classeurs'],
      ['Un plateau vide pèse 2 kg. Une assiette pèse 0,5 kg. Le plateau chargé ne doit pas dépasser 7 kg. Combien d’assiettes _x peut-on porter au plus ?', 0.5, 2, 7, 'assiettes'],
      ['Un chariot de soins vide pèse 25 kg. Un pack de matériel pèse 6 kg. Le chariot chargé ne doit pas dépasser 85 kg. Combien de packs _x peut-on charger au plus ?', 6, 25, 85, 'packs']
    ]);
    return [s, `Masse totale, en kg : ${aff(a, b)}. Elle ne dépasse pas ${c}.`, `${aff(a, b)} ≤ ${c}`, `${v(a)}_x ≤ ${c - b}`, `_x ≤ {${c - b}|${v(a)}}, donc _x ≤ ${v((c - b) / a)}.`, `Le nombre maximal est de ${v((c - b) / a)} ${u}.`];
  },
  l_syst: (f) => {
    const [o, a, b, c, n] = par<[string, number, number, number, string]>(f, [
      ['Deux tarifs de location d’une nacelle, selon le nombre de jours _x', 30, 40, 40, 'jours'],
      ['Deux tarifs de livraison, selon le nombre de colis _x', 5, 30, 8, 'colis'],
      ['Deux tarifs d’un logiciel, selon le nombre d’utilisateurs _x', 2, 12, 5, 'utilisateurs'],
      ['Deux tarifs d’un traiteur, selon le nombre de convives _x', 18, 120, 22, 'convives'],
      ['Deux tarifs de transport, selon le nombre de kilomètres _x', 2, 15, 3, 'kilomètres']
    ]), x = b / (c - a);
    return [`${o} : _y = ${aff(a, b)} et _y = ${c}_x. Pour quelle valeur de _x les deux prix _y sont-ils égaux ?`, `Les deux prix sont égaux : ${c}_x = ${aff(a, b)}`, `${c - a === 1 ? '' : c - a}_x = ${b}`, ...(c - a === 1 ? [] : [`_x = {${b}|${c - a}} = ${x}`]), `_y = ${c} × ${x} = ${c * x}`, `Pour ${x} ${n}, les deux tarifs donnent ${c * x} €.`];
  },
  interv2: (f) => {
    const [s, u, a, b, x] = par<[string, string, number, number, string]>(f, [
      ['La pression _x d’un compresseur, en bars, est correcte si 6 ≤ _x ≤ 8. Une alarme se déclenche si _x > 8.', 'bars', 6, 8, 'L’alarme se déclenche'],
      ['Un point relais accepte un colis si sa masse _x, en kilogrammes, vérifie 0,1 ≤ _x ≤ 20. Le colis est refusé si _x > 20.', 'kg', 0.1, 20, 'Le colis est refusé'],
      ['Une note de frais de montant _x, en euros, est remboursée sans accord si 1 ≤ _x ≤ 150. Un accord est nécessaire si _x > 150.', '€', 1, 150, 'Un accord est nécessaire'],
      ['La température _x d’une cave à vin, en °C, est correcte si 10 ≤ _x ≤ 14. Un voyant s’allume si _x > 14.', '°C', 10, 14, 'Le voyant s’allume'],
      ['Chez un adulte au repos, le pouls _x, en battements par minute, est courant si 60 ≤ _x ≤ 100. Il est rapide si _x > 100.', 'battements par minute', 60, 100, 'Le pouls est rapide']
    ]);
    void u;
    return [`${s} Écrire les deux intervalles.`, `Pour ${v(a)} ≤ _x ≤ ${b}, les deux bornes sont comprises : _x ∈ [${v(a)} ; ${b}].`, `Pour _x > ${b}, la borne ${b} n’est pas comprise, et il n’y a pas de borne supérieure : _x ∈ ]${b} ; +∞[.`, `${x} dans l’intervalle ]${b} ; +∞[.`];
  },
  appart2: (f) => {
    const [s, a, b, x, y, w] = par<[string, number, number, number, number, string]>(f, [
      ['La température d’une pièce qui chauffe est _f(_x) = 12_x + 20, en °C, après _x minutes. Un capteur affiche 85 °C après 5 minutes.', 12, 20, 5, 85, 'La mesure du capteur'],
      ['Le prix de _x mètres de ruban est _f(_x) = 2_x + 3, en euros. Un ticket indique 15 € pour 6 mètres.', 2, 3, 6, 15, 'Le ticket'],
      ['Le prix de _x exemplaires d’un rapport est _f(_x) = 4_x + 10, en euros. Une facture indique 44 € pour 8 exemplaires.', 4, 10, 8, 44, 'La facture'],
      ['Le prix d’un buffet pour _x convives est _f(_x) = 15_x + 40, en euros. Un devis indique 190 € pour 10 convives.', 15, 40, 10, 190, 'Le devis'],
      ['Le volume d’une perfusion, en mL, est _f(_x) = −60_x + 500 après _x heures. Un relevé indique 320 mL après 3 heures.', -60, 500, 3, 320, 'Le relevé']
    ]), r = a * x + b, ok = r === y;
    return [`${s} Le point A(${x} ; ${y}) est-il sur la courbe de _f ?`, `L’abscisse de A est ${x} et son ordonnée est ${y}.`, `_f(${x}) = ${v(a)} × ${x} + ${b} = ${r}`, ok ? `L’ordonnée de A est égale à _f(${x}).` : `${y} est différent de ${r}.`, `Le point A ${ok ? 'est' : 'n’est pas'} sur la courbe de _f. ${w} ${ok ? 'suit la règle' : 'ne suit pas la règle'}.`];
  },
  kf2: (f) => {
    const [s, a, b, c, m, k, w] = par<[string, number, number, number, number, number, string]>(f, [
      ['Le profil d’une pièce est donné par une fonction _f, en millimètres. On grave la pièce en creux : _g(_x) = −3 × _f(_x).', 0, 2, 6, 5, -3, 'Le fond du creux est à −15 mm.'],
      ['Le nombre de clients d’un magasin est donné par une fonction _f. Un jour de soldes : _g(_x) = 2 × _f(_x).', 0, 5, 9, 40, 2, 'Il y a au maximum 80 clients.'],
      ['Le nombre de courriels reçus est donné par une fonction _f. Pendant une campagne : _g(_x) = 1,5 × _f(_x).', 0, 3, 8, 60, 1.5, 'Il y a au maximum 90 courriels.'],
      ['Le nombre de plats servis est donné par une fonction _f. Quand la terrasse est ouverte : _g(_x) = 2 × _f(_x).', 0, 2, 4, 35, 2, 'On sert au maximum 70 plats.'],
      ['La concentration d’un médicament, en mg/L, est donnée par une fonction _f. Avec une dose doublée : _g(_x) = 2 × _f(_x).', 0, 2, 8, 6, 2, 'La concentration maximale est de 12 mg/L.']
    ]), n = k < 0;
    return [`${s} La fonction _f est croissante sur [${a} ; ${b}], puis décroissante sur [${b} ; ${c}]. Son maximum est ${m}. Donner les variations et l’extremum de _g.`, `${v(k)} est strictement ${n ? 'négatif : les variations sont inversées' : 'positif : les variations ne changent pas'}.`, `_g est ${n ? 'décroissante' : 'croissante'} sur [${a} ; ${b}], puis ${n ? 'croissante' : 'décroissante'} sur [${b} ; ${c}].`, `${v(k)} × ${m} = ${v(k * m)}`, `Le ${n ? 'minimum' : 'maximum'} de _g est ${v(k * m)}. ${w}`];
  },
  affine2: (f) => {
    const [s, x, y, X_, Y_, w] = par<[string, number, number, number, number, string]>(f, [
      ['Une pompe remplit une cuve à vitesse constante. Le volume, en litres, est une fonction affine du temps, en minutes : _f(1) = 15 et _f(4) = 45.', 1, 15, 4, 45, 'La pompe débite § L par minute.'],
      ['Le prix d’une commande, en euros, est une fonction affine du nombre d’articles : _f(3) = 20 et _f(7) = 40.', 3, 20, 7, 40, 'Un article coûte § €.'],
      ['Le prix d’une formation, en euros, est une fonction affine du nombre d’heures : _f(2) = 50 et _f(5) = 110.', 2, 50, 5, 110, 'Une heure coûte § €.'],
      ['Le prix d’un repas de groupe, en euros, est une fonction affine du nombre de couverts : _f(10) = 250 et _f(30) = 650.', 10, 250, 30, 650, 'Un couvert coûte § €.'],
      ['Le prix d’un transport, en euros, est une fonction affine du nombre de kilomètres : _f(2) = 14 et _f(10) = 30.', 2, 14, 10, 30, 'Un kilomètre coûte § €.']
    ]), a = (Y_ - y) / (X_ - x), b = y - a * x;
    return [`${s} Trouver l’expression de _f.`, `La droite passe par A(${x} ; ${y}) et B(${X_} ; ${Y_}).`, `_a = {${Y_} − ${y}|${X_} − ${x}} = {${Y_ - y}|${X_ - x}} = ${v(a)}`, `Avec le point A : ${y} = ${v(a)} × ${x} + _b, donc _b = ${v(b)}.`, `Vérification avec B : ${v(a)} × ${X_} + ${v(b)} = ${Y_}`, `L’expression est _f(_x) = ${aff(a, b)}. ${w.replace('§', v(a))}`];
  },
  syst2: (f) => {
    const [o, a, b, c, n] = par<[string, number, number, number, string]>(f, [
      ['Deux tarifs de location d’une nacelle sont donnés en fonction du nombre de jours _x', 30, 40, 40, 'jours'],
      ['Deux tarifs de livraison sont donnés en fonction du nombre de colis _x', 5, 30, 8, 'colis'],
      ['Deux tarifs d’un logiciel sont donnés en fonction du nombre d’utilisateurs _x', 2, 12, 5, 'utilisateurs'],
      ['Deux tarifs d’un traiteur sont donnés en fonction du nombre de convives _x', 18, 120, 22, 'convives'],
      ['Deux tarifs de transport sont donnés en fonction du nombre de kilomètres _x', 2, 15, 3, 'kilomètres']
    ]), x = b / (c - a);
    return [`${o} : _y = ${aff(a, b)} et _y = ${c}_x. Résoudre ce système avec un graphique.`, 'Chaque équation est de la forme _y = _a_x + _b : on trace deux droites.', `Les deux droites tracées se coupent au point (${x} ; ${c * x}).`, `Vérification : ${a} × ${x} + ${b} = ${c * x} et ${c} × ${x} = ${c * x}`, `La solution est le couple (${x} ; ${c * x}) : pour ${x} ${n}, les deux tarifs donnent ${c * x} €.`];
  },
  boucle2: (f) => {
    const [o, s, a] = par<[string, number, number]>(f, [
      ['Ce programme calcule un stock de pièces après 3 livraisons.', 10, 4],
      ['Ce programme calcule le nombre d’articles vendus après 3 heures.', 20, 6],
      ['Ce programme calcule le nombre de dossiers classés après 3 jours.', 12, 5],
      ['Ce programme calcule le nombre de couverts servis après 3 services.', 30, 10],
      ['Ce programme calcule le nombre de visites faites après 3 jours.', 5, 3]
    ]);
    return [`${o} Donner le nombre affiché.${py(`s = ${s}`, 'for i in range(3):', `    s = s + ${a}`, 'print(s)')}`, `Départ : s = ${s}`, 'La boucle fait 3 tours.', ...[1, 2, 3].map((k) => `Tour ${k} : s = ${s + (k - 1) * a} + ${a} = ${s + k * a}`), `Le programme affiche ${s + 3 * a}.`];
  },
  seuil2: (f) => {
    const [o, u, q, L] = par<[string, number, number, number]>(f, [
      ['L’aire d’une tache de rouille, en cm², double chaque semaine.', 15, 2, 100],
      ['Le nombre de vues d’une publicité triple chaque jour.', 20, 3, 500],
      ['Le nombre de postes touchés par une panne triple chaque heure.', 5, 3, 100],
      ['La masse d’un levain, en grammes, double chaque jour.', 50, 2, 300],
      ['Le nombre de bactéries d’une culture double chaque heure.', 10, 2, 70]
    ]), T = [u]; while (T[T.length - 1] < L) T.push(T[T.length - 1] * q);
    return [`${o} Donner le nombre affiché par ce programme.${py(`u = ${u}`, 'n = 0', `while u < ${L}:`, `    u = u * ${q}`, '    n = n + 1', 'print(n)')}`, `Départ : u = ${u} et n = 0`, ...T.slice(1).map((x, k) => `Tour ${k + 1} : u = ${T[k]} × ${q} = ${x} et n = ${k + 1}`), `${T[T.length - 1]} n’est plus inférieur à ${L} : la boucle s’arrête.`, `Le programme affiche ${T.length - 1}.`];
  },
  /* ---------- Seconde : fonctions ---------- */
  n_fonction: (f) => {
    const [o, a, b, x, u] = par<[string, number, number, number, string]>(f, [
      ['à un nombre d’heures de réparation le prix à payer : 40 € par heure, plus 25 € de déplacement', 40, 25, 3, 'heures'],
      ['à un nombre d’articles le prix à payer : 6 € par article, plus 4 € de livraison', 6, 4, 3, 'articles'],
      ['à un nombre de pages le prix d’un rapport : 0,10 € par page, plus 2 € de reliure', 0.1, 2, 30, 'pages'],
      ['à un nombre de convives le prix d’un repas de groupe : 20 € par convive, plus 50 € de salle', 20, 50, 10, 'convives'],
      ['à un nombre de séances le prix à payer : 15 € par séance, plus 10 € de dossier', 15, 10, 4, 'séances']
    ]);
    return [`Une fonction _f associe ${o}. Écrire l’image de ${x} avec la notation _f(_x).`, `Pour ${x} ${u} : ${x} × ${v(a)} = ${v(x * a)}`, `On ajoute la part fixe : ${v(x * a)} + ${b} = ${v(x * a + b)}`, `L’image de ${x} est ${v(x * a + b)} : on écrit _f(${x}) = ${v(x * a + b)}.`];
  },
  b_fgraph: (f) => {
    const [o, l, x, X_, Y_] = par(f, [
      ['la température d’un four selon le temps', 'la température au bout de 3 minutes', '3', 'du temps', 'la température'],
      ['le prix d’un tissu selon sa longueur', 'le prix de 3 mètres', '3', 'de la longueur', 'le prix'],
      ['le coût d’une impression selon le nombre de pages', 'le coût de 300 pages', '300', 'du nombre de pages', 'le coût'],
      ['la température d’un plat selon la durée de refroidissement', 'la température au bout de 10 minutes', '10', 'de la durée', 'la température'],
      ['la température d’un patient selon l’heure', 'la température à 8 heures', '8', 'de l’heure', 'la température']
    ]);
    return [`Un graphique donne ${o}. Comment lire ${l} ?`, `On part de ${x} sur l’axe horizontal, celui ${X_}.`, 'On rejoint la courbe.', `On lit ${Y_} sur l’axe vertical.`];
  },
  fonctions: (f) => {
    const [s, a, b, x, u, w] = par<[string, number, number, number, string, string]>(f, [
      ['La masse, en kg, d’un bac qui contient _x pièces est _f(_x) = 2_x + 5. Calculer la masse du bac avec 12 pièces.', 2, 5, 12, 'kg', 'Le bac avec 12 pièces pèse'],
      ['Le prix, en €, de _x mètres de tissu livrés est _f(_x) = 8_x + 3. Calculer le prix de 5 mètres.', 8, 3, 5, '€', 'Les 5 mètres de tissu coûtent'],
      ['Le coût, en €, de _x envois est _f(_x) = 4_x + 10. Calculer le coût de 6 envois.', 4, 10, 6, '€', 'Les 6 envois coûtent'],
      ['La durée de cuisson, en minutes, d’un rôti de _x kg est _f(_x) = 30_x + 15. Calculer la durée pour 2 kg.', 30, 15, 2, 'minutes', 'Un rôti de 2 kg cuit pendant'],
      ['Le prix, en €, d’un transport de _x km est _f(_x) = 2_x + 20. Calculer le prix pour 15 km.', 2, 20, 15, '€', 'Le transport de 15 km coûte']
    ]);
    return [s, `On remplace _x par ${x}.`, `_f(${x}) = ${a} × ${x} + ${b}`, `_f(${x}) = ${a * x} + ${b} = ${a * x + b}`, `${w} ${a * x + b} ${u}.`];
  },
  affine_coef: (f) => {
    const [s, x, y, X_, Y_, c] = par<[string, number, number, number, number, string]>(f, [
      ['Une pompe remplit une cuve à vitesse constante. La cuve contient 15 L après 1 minute et 45 L après 4 minutes.', 1, 15, 4, 45, 'Le volume augmente de § L par minute.'],
      ['Le prix d’une commande suit une fonction affine. 3 articles coûtent 20 € et 7 articles coûtent 40 €.', 3, 20, 7, 40, 'Chaque article ajoute § €.'],
      ['Le prix d’une formation suit une fonction affine. 2 heures coûtent 50 € et 5 heures coûtent 110 €.', 2, 50, 5, 110, 'Chaque heure ajoute § €.'],
      ['Le prix d’un repas de groupe suit une fonction affine. 10 couverts coûtent 250 € et 30 couverts coûtent 650 €.', 10, 250, 30, 650, 'Chaque couvert ajoute § €.'],
      ['Le prix d’un transport suit une fonction affine. 2 km coûtent 14 € et 10 km coûtent 30 €.', 2, 14, 10, 30, 'Chaque kilomètre ajoute § €.']
    ]), a = (Y_ - y) / (X_ - x);
    return [`${s} Calculer le coefficient directeur.`, 'Coefficient directeur = {variation de _y|variation de _x}', `_a = {${Y_} − ${y}|${X_} − ${x}}`, `_a = {${Y_ - y}|${X_ - x}} = ${v(a)}`, c.replace('§', v(a))];
  },
  /* ---------- Seconde : statistiques ---------- */
  frequence: (f) => {
    const [s, N, n, w] = par<[string, number, number, string]>(f, [
      ['Sur 50 pièces contrôlées, 4 sont défectueuses. Calculer la fréquence des pièces défectueuses.', 50, 4, 'des pièces sont défectueuses'],
      ['Sur 80 clients, 20 paient en espèces. Calculer la fréquence des paiements en espèces.', 80, 20, 'des clients paient en espèces'],
      ['Sur 40 appels, 6 concernent une facture. Calculer la fréquence de ces appels.', 40, 6, 'des appels concernent une facture'],
      ['Sur 60 clients, 12 prennent le plat végétarien. Calculer la fréquence de ce choix.', 60, 12, 'des clients prennent le plat végétarien'],
      ['Sur 25 résidents, 9 portent un appareil auditif. Calculer la fréquence de ces résidents.', 25, 9, 'des résidents portent un appareil auditif']
    ]);
    return [s, `Fréquence = {effectif|effectif total}`, `{${n}|${N}} = ${v(n / N)} = ${v((100 * n) / N)} %`, `${v((100 * n) / N)} % ${w}.`];
  },
  l_classes: (f) => {
    const [o, V] = par<[string, number[]]>(f, [
      ['Durées d’usinage, en minutes', [5, 12, 20, 18, 7, 14]],
      ['Montants des achats, en €', [8, 15, 22, 13, 27, 11]],
      ['Durées des appels, en minutes', [3, 9, 12, 7, 25, 16]],
      ['Temps d’attente des clients, en minutes', [14, 6, 18, 11, 23, 17]],
      ['Durées des visites, en minutes', [12, 25, 19, 28, 8, 21]]
    ]), K = [0, 10, 20].map((a) => ({ a, L: V.filter((x) => x >= a && x < a + 10) })), M = K.reduce((m, k) => (k.L.length > m.L.length ? k : m));
    return [`${o} : ${V.join(' ; ')}. Regrouper ces valeurs en classes d’amplitude 10.`, ...K.map((k) => `Classe [${k.a} ; ${k.a + 10}[ : ${et(k.L)}, effectif ${k.L.length}.`), `La classe modale est [${M.a} ; ${M.a + 10}[.`];
  },
  moy_pond: (f) => {
    const [s, n, x, m, y, u, w] = par<[string, number, number, number, number, string, string]>(f, [
      ['3 pièces pèsent 10 kg et 2 pièces pèsent 15 kg. Calculer la masse moyenne d’une pièce.', 3, 10, 2, 15, 'kg', 'Une pièce pèse en moyenne'],
      ['6 articles coûtent 5 € et 4 articles coûtent 10 €. Calculer le prix moyen d’un article.', 6, 5, 4, 10, '€', 'Un article coûte en moyenne'],
      ['4 réunions durent 30 minutes et 1 réunion dure 80 minutes. Calculer la durée moyenne d’une réunion.', 4, 30, 1, 80, 'minutes', 'Une réunion dure en moyenne'],
      ['8 tables ont 2 couverts et 4 tables ont 5 couverts. Calculer le nombre moyen de couverts par table.', 8, 2, 4, 5, 'couverts', 'Une table a en moyenne'],
      ['7 soins durent 10 minutes et 3 soins durent 20 minutes. Calculer la durée moyenne d’un soin.', 7, 10, 3, 20, 'minutes', 'Un soin dure en moyenne']
    ]), S = n * x + m * y;
    return [s, `Effectif total : ${n} + ${m} = ${n + m}`, `Somme des valeurs : ${n} × ${x} + ${m} × ${y} = ${S}`, `Moyenne : {${S}|${n + m}} = ${v(S / (n + m))}`, `${w} ${v(S / (n + m))} ${u}.`];
  },
  mediane: (f) => {
    const [o, V] = par<[string, number[]]>(f, [
      ['Durées d’arrêt d’une machine, en minutes', [9, 3, 12, 5, 7]],
      ['Nombre de ventes par jour', [14, 8, 21, 11, 17]],
      ['Délais de paiement, en jours', [30, 12, 45, 20, 25]],
      ['Nombre de couverts par service', [42, 35, 58, 40, 51]],
      ['Rythmes cardiaques, en battements par minute', [72, 65, 80, 68, 75]]
    ]), T = [...V].sort((a, b) => a - b);
    return [`${o} : ${V.join(' ; ')}. Déterminer la médiane.`, `Série rangée : ${T.join(' ; ')}`, `Deux groupes de 2 valeurs : ${T[0]} ; ${T[1]} et ${T[3]} ; ${T[4]}.`, `La valeur du milieu est ${T[2]} : c’est la médiane.`];
  },
  l_quart: (f) => {
    const [o, V] = par<[string, number[]]>(f, [
      ['Durées de fabrication, en minutes', [3, 5, 6, 8, 10, 11, 14, 15]],
      ['Nombre de ventes par jour', [12, 14, 15, 18, 20, 23, 25, 30]],
      ['Nombre d’appels par heure', [5, 8, 9, 11, 13, 16, 18, 20]],
      ['Montants des additions, en €', [15, 18, 20, 24, 26, 30, 32, 40]],
      ['Âges des résidents, en années', [70, 74, 78, 80, 84, 86, 90, 95]]
    ]);
    return [`${o} : ${V.join(' ; ')}. Déterminer les quartiles et la médiane.`, `{8|4} = 2 : Q<sub>1</sub> est la 2^{e} valeur, ${V[1]}.`, `{3|4} × 8 = 6 : Q<sub>3</sub> est la 6^{e} valeur, ${V[5]}.`, `Médiane : {${V[3]} + ${V[4]}|2} = ${v((V[3] + V[4]) / 2)}`, `Écart interquartile : ${V[5]} − ${V[1]} = ${V[5] - V[1]}`];
  },
  l_ecart: (f) => {
    const [o, m, a, b, c] = par<[string, string, number, number, string]>(f, [
      ['deux machines', '50 mm', 0.2, 1.5, 'la machine A fabrique des pièces plus régulières'],
      ['deux magasins', '50 ventes par jour', 4, 15, 'les ventes du magasin A sont plus régulières'],
      ['deux équipes', '8 jours de délai', 1, 3, 'les délais de l’équipe A sont plus réguliers'],
      ['deux fours', '180 °C', 1, 6, 'la température du four A est plus stable'],
      ['deux services', '20 minutes d’attente', 3, 9, 'l’attente est plus régulière dans le service A']
    ]);
    return [`Comparer ${o}. A : moyenne ${m}, écart type ${v(a)}. B : moyenne ${m}, écart type ${v(b)}.`, 'Les moyennes sont égales.', `L’écart type de A est le plus petit : ${v(a)} &lt; ${v(b)}.`, `Donc ${c}.`];
  },
  /* ---------- Seconde et Première : géométrie ---------- */
  pythagore: (f) => {
    const RECT = 'Les angles d’un rectangle sont droits : la diagonale et deux côtés forment un triangle rectangle.';
    const [s, a, b, c, u, j, w] = par<[string, number, number, number, string, string, string]>(f, [
      ['Un renfort relie les bouts de deux barres perpendiculaires de 30 cm et 40 cm. Calculer la longueur _d du renfort.', 30, 40, 50, 'cm', 'Les deux barres sont perpendiculaires : elles forment avec le renfort un triangle rectangle.', 'Le renfort'],
      ['Une affiche rectangulaire mesure 60 cm sur 80 cm. Calculer la longueur _d de sa diagonale.', 60, 80, 100, 'cm', RECT, 'La diagonale'],
      ['Un écran rectangulaire mesure 48 cm de large et 36 cm de haut. Calculer la longueur _d de sa diagonale.', 48, 36, 60, 'cm', RECT, 'La diagonale'],
      ['Une table rectangulaire mesure 120 cm sur 90 cm. Calculer la longueur _d de sa diagonale.', 120, 90, 150, 'cm', RECT, 'La diagonale'],
      ['Un tapis de rééducation rectangulaire mesure 160 cm sur 120 cm. Calculer la longueur _d de sa diagonale.', 160, 120, 200, 'cm', RECT, 'La diagonale']
    ]);
    return [s, j, `L’hypoténuse de ce triangle est _d.`, `D’après le théorème de Pythagore : _d^{2} = ${a}^{2} + ${b}^{2}`, `_d^{2} = ${nf(a * a)} + ${nf(b * b)} = ${nf(c * c)}`, `_d = √${nf(c * c)} = ${c}`, `${w} mesure ${c} ${u}.`];
  },
  l_pythrec: (f) => {
    const [o, a, b, c, u] = par<[string, number, number, number, string]>(f, [
      ['un cadre en acier', 60, 80, 100, 'cm'],
      ['une étagère', 90, 120, 150, 'cm'],
      ['un plateau de bureau', 80, 150, 170, 'cm'],
      ['une terrasse de restaurant', 6, 8, 10, 'm'],
      ['une chambre', 3, 4, 5, 'm']
    ]);
    return [`On mesure deux côtés d’${o} : ${a} ${u} et ${b} ${u}. La diagonale mesure ${c} ${u}. L’angle entre ces deux côtés est-il droit ?`, `La diagonale est le plus long côté du triangle : ${c}^{2} = ${nf(c * c)}`, `${a}^{2} + ${b}^{2} = ${nf(a * a)} + ${nf(b * b)} = ${nf(a * a + b * b)}`, `Donc ${c}^{2} = ${a}^{2} + ${b}^{2}.`, 'D’après la réciproque du théorème de Pythagore, le triangle est rectangle.', 'L’angle entre ces deux côtés est droit.'];
  },
  n_agr: (f) => {
    const [o, V, k, u] = par<[string, number, number, string]>(f, [
      ['Une cuve', 5, 2, 'L'],
      ['Un flacon de parfum', 30, 2, 'mL'],
      ['Un carton', 4, 3, 'dm³'],
      ['Un moule', 0.5, 2, 'L'],
      ['Une boîte de matériel', 250, 2, 'cm³']
    ]);
    return [`${o} a un volume de ${v(V)} ${u}. On fabrique le même objet avec des longueurs ${k} fois plus grandes. Calculer le nouveau volume.`, `Les longueurs sont multipliées par ${k}, donc le volume est multiplié par ${k}^{3}.`, `${k}^{3} = ${k ** 3}`, `${v(V)} × ${k ** 3} = ${v(V * k ** 3)}`, `Le nouveau volume est de ${v(V * k ** 3)} ${u}.`];
  },
  aires: (f) => {
    const [o, b, h] = par<[string, number, number]>(f, [
      ['un renfort triangulaire découpé dans une tôle', 8, 5],
      ['un fanion triangulaire', 30, 40],
      ['une face triangulaire d’un porte-nom', 12, 10],
      ['une serviette pliée en triangle', 40, 20],
      ['un bandage triangulaire', 120, 60]
    ]);
    return [`Calculer l’aire d’${o}, de base ${b} cm et de hauteur ${h} cm.`, 'Aire d’un triangle = {base × hauteur|2}', `{${b} × ${h}|2} = {${nf(b * h)}|2} = ${nf((b * h) / 2)}`, `L’aire est de ${nf((b * h) / 2)} cm².`];
  },
  b_solides: (f) => par(f, [
    ['Décrire une barre d’acier ronde.', 'Elle a deux bases en forme de disque.', 'C’est un cylindre.'],
    ['Décrire une boîte à chaussures.', 'Elle a six faces rectangulaires.', 'C’est un pavé droit.'],
    ['Décrire une ramette de papier.', 'Elle a six faces rectangulaires.', 'C’est un pavé droit.'],
    ['Décrire un cornet de glace vide.', 'Il a une base en forme de disque et un sommet.', 'C’est un cône.'],
    ['Décrire un rouleau de bande.', 'Il a deux bases en forme de disque.', 'C’est un cylindre.']
  ]),
  volumes: (f) => {
    const [o, a, b, h] = par<[string, number, number, number]>(f, [
      ['un bac à pièces', 50, 30, 20],
      ['un carton de livraison', 40, 30, 20],
      ['une boîte d’archives', 35, 25, 10],
      ['un bac de cuisine', 50, 32, 10],
      ['une boîte à médicaments', 20, 10, 3]
    ]);
    return [`Calculer le volume d’${o} de ${a} cm sur ${b} cm sur ${h} cm.`, 'Volume d’un pavé droit = aire de la base × hauteur', `Aire de la base : ${a} × ${b} = ${nf(a * b)} cm²`, `${nf(a * b)} × ${h} = ${nf(a * b * h)}`, `Le volume est de ${nf(a * b * h)} cm³.`];
  },
  l_sections: (f) => {
    const [o, r, h] = par<[string, number, number]>(f, [
      ['Une barre d’acier ronde', 4, 10],
      ['Une bougie cylindrique', 3, 12],
      ['Un tube d’envoi', 5, 40],
      ['Un fromage cylindrique', 6, 5],
      ['Un rouleau de mousse', 7, 30]
    ]);
    return [`${o} a pour rayon ${r} cm et pour hauteur ${h} cm. Décrire sa section par un plan qui contient son axe et calculer l’aire de cette section.`, 'Le plan contient l’axe : la section est un rectangle.', `Largeur : 2 × ${r} = ${2 * r} cm. Hauteur : ${h} cm.`, `Aire : ${2 * r} × ${h} = ${2 * r * h}`, `La section est un rectangle de ${2 * r * h} cm².`];
  },
  trigo: (f) => {
    const [s, L, u, o, j, w] = par<[string, number, string, string, string, string]>(f, [
      ['Une échelle de 4 m est posée contre un mur. Elle fait un angle de 60° avec le sol horizontal. Le mur est vertical.', 4, 'm', 'la distance _d entre le mur et le pied de l’échelle', 'Le mur est perpendiculaire au sol : l’échelle, le mur et le sol forment un triangle rectangle.', 'Le pied de l’échelle est à § du mur.'],
      ['Le montant incliné d’un présentoir mesure 120 cm. Il fait un angle de 60° avec le sol. Son sommet est soutenu par un pied vertical.', 120, 'cm', 'la longueur _d entre le bas du montant et le pied', 'Le pied est perpendiculaire au sol : le montant, le pied et le sol forment un triangle rectangle.', 'Le bas du montant est à § du pied.'],
      ['Un câble de 6 m est tendu entre le sol et un mur. Il fait un angle de 60° avec le sol horizontal. Le mur est vertical.', 6, 'm', 'la distance _d entre le mur et l’attache au sol', 'Le mur est perpendiculaire au sol : le câble, le mur et le sol forment un triangle rectangle.', 'L’attache est à § du mur.'],
      ['La corde d’une tonnelle mesure 2 m. Elle part du haut d’un poteau vertical. Elle fait un angle de 60° avec le sol horizontal.', 2, 'm', 'la distance _d entre le poteau et l’attache au sol', 'Le poteau est perpendiculaire au sol : la corde, le poteau et le sol forment un triangle rectangle.', 'L’attache est à § du poteau.'],
      ['Le dossier d’un lit médicalisé mesure 80 cm. Il est relevé de 60° par rapport au sommier horizontal. Un pied vertical soutient le haut du dossier.', 80, 'cm', 'la distance _d entre le bas du dossier et le pied', 'Le pied est perpendiculaire au sommier : le dossier, le pied et le sommier forment un triangle rectangle.', 'Le pied est à § du bas du dossier.']
    ]);
    return [`${s} Calculer ${o}.`, j, `L’hypoténuse mesure ${L} ${u}. Le côté _d est adjacent à l’angle de 60°.`, 'cos(60°) = {côté adjacent|hypoténuse}', `cos(60°) = {_d|${L}}`, `_d = ${L} × cos(60°) = ${L / 2}`, w.replace('§', `${L / 2} ${u}`)];
  },
  /* ---------- algorithmique ---------- */
  py_si: (f) => {
    const [n, x, o, c, a, b] = par(f, [
      ['temperature', '85', '≥', '80', '« alarme »', '« normal »'],
      ['total', '60', '≥', '50', '« livraison offerte »', '« livraison payante »'],
      ['retard', '12', '≥', '10', '« relance »', '« attendre »'],
      ['frigo', '6', '>', '4', '« trop chaud »', '« correct »'],
      ['pouls', '110', '>', '100', '« rapide »', '« normal »']
    ]);
    return [`${n} = ${x}. Si ${n} ${o.replace('>', '&gt;')} ${c}, le programme affiche ${a}, sinon il affiche ${b}. Qu’affiche-t-il ?`, `${x} ${o.replace('>', '&gt;')} ${c} : la condition est vraie.`, `Le programme affiche ${a}.`];
  },
  l_python: (f) => {
    const [o, s, a] = par<[string, number, number]>(f, [
      ['Un stock de pièces est égal à s = 10', 10, 4],
      ['Le nombre d’articles vendus est égal à s = 20', 20, 6],
      ['Le nombre de dossiers classés est égal à s = 12', 12, 5],
      ['Le nombre de couverts servis est égal à s = 30', 30, 10],
      ['Le nombre de visites faites est égal à s = 5', 5, 3]
    ]);
    return [`${o}. Une boucle de 3 tours fait s = s + ${a}. Quelle est la valeur finale de s ?`, ...[1, 2, 3].map((k) => `Tour ${k} : s = ${s + (k - 1) * a} + ${a} = ${s + k * a}`), `La valeur finale de s est ${s + 3 * a}.`];
  },
  py_fonc: (f) => {
    const [n, a, b, x, o] = par<[string, number, number, number, string]>(f, [
      ['devis', 45, 30, 3, 'd’une réparation de n heures'],
      ['prix', 4, 15, 6, 'd’une commande de n articles'],
      ['cout', 2, 12, 10, 'd’un envoi de n courriers'],
      ['repas', 18, 50, 10, 'd’un repas de n convives'],
      ['trajet', 2, 20, 15, 'd’un transport de n kilomètres']
    ]);
    return [`La fonction ${n}(n) renvoie le prix ${o} : ${a} × n + ${b}. Calculer ${n}(${x}).`, `Le paramètre n vaut ${x}.`, `${a} × ${x} + ${b} = ${a * x} + ${b}`, `${n}(${x}) = ${a * x + b}`, `Le prix est de ${a * x + b} €.`];
  },
  l_listes: (f) => {
    const [o, s, a, L] = par<[string, number, number, number]>(f, [
      ['Un atelier a fabriqué S = 50 pièces', 50, 15, 80],
      ['Une caisse contient S = 100 €', 100, 40, 180],
      ['Un service a traité S = 20 dossiers', 20, 12, 44],
      ['Une cuisine a préparé S = 30 plats', 30, 10, 50],
      ['Une collecte a réuni S = 60 dons', 60, 25, 110]
    ]), T = [s]; while (T[T.length - 1] < L) T.push(T[T.length - 1] + a);
    return [`${o}. Tant que S &lt; ${L}, S augmente de ${a}. Combien de tours la boucle fait-elle ?`, ...T.slice(1).map((x, k) => `Tour ${k + 1} : S = ${T[k]} + ${a} = ${x}`), `${T[T.length - 1]} n’est pas inférieur à ${L} : la boucle s’arrête.`, `La boucle fait ${T.length - 1} tours.`];
  },
  py_seuil: (f) => {
    const [o, u, q, L] = par<[string, number, number, number]>(f, [
      ['L’aire d’une tache de rouille est u = 15 cm²', 15, 2, 100],
      ['Une vidéo de promotion a u = 20 vues', 20, 3, 500],
      ['Un virus informatique touche u = 5 postes', 5, 3, 100],
      ['Un levain pèse u = 50 g', 50, 2, 300],
      ['Une culture contient u = 10 bactéries', 10, 2, 70]
    ]), T = [u]; while (T[T.length - 1] < L) T.push(T[T.length - 1] * q);
    return [`${o}, et n = 1. Tant que u &lt; ${L}, on multiplie u par ${q} et on ajoute 1 à n. Quel rang obtient-on ?`, T.slice(1).map((x, k) => `rang ${k + 2} : ${x}`).join(' ; ').replace(/^r/, 'R'), `${T[T.length - 1]} n’est plus inférieur à ${L} : la boucle s’arrête.`, `Le premier rang qui convient est ${T.length}.`];
  },
  /* ---------- Première ---------- */
  poly_image: (f) => {
    const z = SECOND(f), { a, b, c, x } = z;
    return [`${z.s} Calculer _f(${x}).`, `On remplace _x par ${x}.`, `_f(${x}) = ${a === 1 ? '' : a === -1 ? '−' : `${neg(a)} × `}${x}^{2} ${b < 0 ? '−' : '+'} ${Math.abs(b)} × ${x} ${sg(c)}`, `_f(${x}) = ${neg(a * x * x)} ${sg(b * x)} ${sg(c)} = ${neg(z.F(x))}`, `${z.s.match(/^(.*?)(?=,? quand| qui | dans un cabinet| d’un (?:atelier|magasin|restaurant))/)?.[1] ?? 'Le résultat'} est alors de ${neg(z.F(x))} ${z.u}.`];
  },
  extremum: (f) => {
    const z = SECOND(f), { a, b, c } = z, x = -b / (2 * a), m = a > 0 ? 'minimum' : 'maximum';
    return [`${z.s} Trouver l’extremum de _f.`, `Dérivée : _f′(_x) = ${neg(2 * a)}_x ${sg(b)}`, `_f′(_x) = 0 pour _x = {${neg(-b)}|${neg(2 * a)}} = ${v(x)}`, `_f(${v(x)}) = ${neg(a * x * x)} ${sg(b * x)} ${sg(c)} = ${neg(z.F(x))}`, `_f′(_x) est ${a > 0 ? 'négatif' : 'positif'} avant ${v(x)} et ${a > 0 ? 'positif' : 'négatif'} après ${v(x)}, donc c’est un ${m}.`, `Le ${m} est de ${v(z.F(x))} ${z.u}. Il est atteint pour ${v(x)} ${z.n}.`];
  },
  evol_succ: (f) => {
    const [o, s, t] = par<[string, number, number]>(f, [
      ['La production d’un atelier', 20, -10],
      ['Le prix d’un manteau', -20, -10],
      ['Le montant d’un loyer', 5, 10],
      ['La fréquentation d’un restaurant', 30, -20],
      ['Le nombre de visites d’un service', -10, 20]
    ]), p = (k: number) => (k > 0 ? `augmente de ${k} %` : `baisse de ${-k} %`), a = 1 + s / 100, b = 1 + t / 100, g = rnd(a * b - 1, 4);
    return [`${o} ${p(s)}, puis ${p(t)}. Calculer le taux global.`, `Coefficients multiplicateurs : ${v(a)} et ${v(b)}`, `Coefficient global : ${v(a)} × ${v(b)} = ${v(a * b)}`, `Taux global : ${v(a * b)} − 1 = ${neg(g)}`, `Au total, c’est une ${g > 0 ? 'hausse' : 'baisse'} de ${v(Math.abs(g) * 100)} %.`];
  },
  l_couts: (f) => {
    const [o, F, c, p, n, le] = par<[string, number, number, number, string, string]>(f, [
      ['Un atelier fabrique des supports.', 300, 5, 11, 'supports', 'l’atelier'],
      ['Une boutique vend des sacs.', 200, 8, 12, 'sacs', 'la boutique'],
      ['Une entreprise vend des agendas.', 450, 6, 15, 'agendas', 'l’entreprise'],
      ['Un restaurant vend un menu.', 600, 7, 19, 'menus', 'le restaurant'],
      ['Une association vend des trousses de secours.', 240, 4, 10, 'trousses', 'l’association']
    ]), q = F / (p - c);
    return [`${o} Coûts fixes : ${F} €. Coût variable : ${c} € par unité. Prix de vente : ${p} €. Trouver le seuil de rentabilité.`, `On note _q la quantité vendue. Coût total : ${c}_q + ${F}. Recette : ${p}_q.`, `Au seuil de rentabilité, la recette est égale au coût : ${p}_q = ${c}_q + ${F}`, `${p - c}_q = ${F}, donc _q = {${F}|${p - c}} = ${q}`, `Le seuil de rentabilité est de ${q} ${n}.`, `À partir de ${q + 1} ${n}, ${le} fait un bénéfice.`];
  },
  point_moyen: (f) => {
    const [o, X_, Y_] = par<[string, number[], number[]]>(f, [
      ['_x est la durée d’utilisation d’un outil, en heures. _y est son usure, en micromètres.', [10, 20, 30], [38, 75, 97]],
      ['_x est le nombre de visiteurs. _y est le nombre de ventes.', [50, 100, 150], [14, 26, 35]],
      ['_x est le nombre de dossiers. _y est la durée de traitement, en minutes.', [2, 5, 8], [34, 72, 104]],
      ['_x est la température, en °C. _y est le nombre de boissons vendues.', [20, 25, 30], [42, 58, 80]],
      ['_x est le nombre de soins. _y est la durée de la visite, en minutes.', [1, 3, 5], [19, 33, 50]]
    ]);
    return [`${o} Relevés _x : ${X_.join(' ; ')}. Relevés _y : ${Y_.join(' ; ')}. Déterminer le point moyen G.`, `Moyenne des _x : {${som(X_)}|3} = ${v(som(X_) / 3)}`, `Moyenne des _y : {${som(Y_)}|3} = ${v(som(Y_) / 3)}`, `Le point moyen est G(${v(som(X_) / 3)} ; ${v(som(Y_) / 3)}).`];
  },
  ajustement: (f) => {
    const [o, a, b, x, , u] = par(f, DROITES);
    return [`${o} La droite d’ajustement a pour équation _y = ${aff(a, b)}. Estimer _y pour _x = ${x}.`, `On remplace _x par ${x} : _y = ${v(a)} × ${x} ${sg(b)}`, `_y = ${v(a * x)} ${sg(b)} = ${v(a * x + b)}`, `On peut prévoir environ ${v(a * x + b)} ${u}.`];
  },
  tab_ajust: (f) => {
    const [o, a, b, x, r, u] = par(f, DROITES);
    return [`${o} Le tableur affiche PENTE = ${v(a)} ; ORDONNEE.ORIGINE = ${neg(b)} ; R^{2} = ${v(r)}. Estimer _y pour _x = ${x}.`, `L’équation de la droite est _y = ${aff(a, b)}.`, `R^{2} est proche de 1 : l’ajustement est fiable.`, `${v(a)} × ${x} ${sg(b)} = ${v(a * x + b)}, soit environ ${v(a * x + b)} ${u}.`];
  },
  /* ---------- Terminale ---------- */
  n_suite: (f) => {
    const [o, p, r, V] = par<[string, string, string, number[]]>(f, [
      ['Un atelier fabrique 40 pièces le 1^{er} jour, 46 le 2^{e} et 55 le 3^{e}.', 'le nombre de pièces fabriquées le jour _n', 'du jour', [40, 46, 55]],
      ['Un magasin reçoit 30 clients le 1^{er} jour, 42 le 2^{e} et 37 le 3^{e}.', 'le nombre de clients le jour _n', 'du jour', [30, 42, 37]],
      ['Un service reçoit 25 courriers la 1^{re} semaine, 31 la 2^{e} et 28 la 3^{e}.', 'le nombre de courriers la semaine _n', 'de la semaine', [25, 31, 28]],
      ['Un restaurant sert 50 repas le 1^{er} jour, 64 le 2^{e} et 72 le 3^{e}.', 'le nombre de repas servis le jour _n', 'du jour', [50, 64, 72]],
      ['Un patient marche 100 m à la 1^{re} séance, 130 m à la 2^{e} et 150 m à la 3^{e}.', 'la distance parcourue à la séance _n, en mètres', 'de la séance', [100, 130, 150]]
    ]);
    return [`${o} On note u~n ${p}. Donner u~1 et u~3.`, `Le rang est le numéro ${r}.`, `Rang 1 : u~1 = ${V[0]}`, `Rang 3 : u~3 = ${V[2]}`];
  },
  geo_reco: (f) => {
    const [o, V] = par<[string, number[]]>(f, [
      ['Production d’un atelier, année après année', [100, 110, 121]],
      ['Nombre d’abonnés d’une boutique, mois après mois', [200, 400, 800]],
      ['Nombre de fichiers touchés par un virus, heure après heure', [50, 150, 450]],
      ['Volume d’une pâte qui lève, en cL, heure après heure', [40, 60, 90]],
      ['Nombre de bactéries, heure après heure', [10, 20, 40]]
    ]), q = V[1] / V[0];
    return [`${o} : ${V.join(' ; ')}. Cette suite semble-t-elle géométrique ?`, `On calcule les quotients de deux termes qui se suivent.`, `{${V[1]}|${V[0]}} = ${v(q)}`, `{${V[2]}|${V[1]}} = ${v(q)}`, `Les quotients sont égaux : la suite semble géométrique, de raison _q = ${v(q)}.`];
  },
  geo_suiv: (f) => {
    const [o, V, u] = par<[string, number[], string]>(f, [
      ['Quantité de polluant dans un bain, après chaque filtration, en g/L', [80, 40, 20], 'g/L'],
      ['Prix d’un article à déstocker, semaine après semaine, en €', [160, 80, 40], '€'],
      ['Nombre de postes touchés par un virus, heure après heure', [5, 15, 45], 'postes'],
      ['Concentration d’un sirop après chaque dilution, en g/L', [320, 160, 80], 'g/L'],
      ['Quantité de médicament dans le sang, toutes les 4 heures, en mg', [400, 200, 100], 'mg']
    ]), q = V[1] / V[0];
    return [`${o} : ${V.join(' ; ')}. La suite est géométrique. Calculer le terme suivant.`, `Raison : _q = {${V[1]}|${V[0]}} = ${v(q)}`, `Terme suivant : ${V[2]} × ${v(q)} = ${v(V[2] * q)}`, `Le terme suivant est ${v(V[2] * q)} ${u}.`];
  },
  geo_terme: (f) => {
    const [o, a, q, n, r, u] = par<[string, number, number, number, string, string]>(f, [
      ['Une tache de rouille mesure 3 cm² la première semaine. Son aire double chaque semaine.', 3, 2, 5, 'la semaine', 'cm²'],
      ['Une offre est partagée 4 fois le premier jour. Le nombre de partages triple chaque jour.', 4, 3, 4, 'le jour', 'partages'],
      ['Un virus touche 2 fichiers la première heure. Ce nombre triple chaque heure.', 2, 3, 5, 'l’heure', 'fichiers'],
      ['Un levain pèse 50 g le premier jour. Sa masse double chaque jour.', 50, 2, 4, 'le jour', 'g'],
      ['Une culture contient 10 bactéries la première heure. Ce nombre double chaque heure.', 10, 2, 6, 'l’heure', 'bactéries']
    ]);
    return [`${o} Calculer la valeur pour ${r} ${n}.`, `On multiplie toujours par ${q} : la suite est géométrique, avec u~1 = ${a} et _q = ${q}.`, 'Formule : u~n = u~1 × _q<sup>_n − 1</sup>', `u~${n} = ${a} × ${q}^{${n - 1}} = ${a} × ${q ** (n - 1)} = ${nf(a * q ** (n - 1))}`, `Pour ${r} ${n}, la valeur est ${nf(a * q ** (n - 1))} ${u}.`];
  },
  l_qsomme: (f) => {
    const [o, a, q, u] = par<[string, number, number, string]>(f, [
      ['Un atelier livre 5 lots le premier mois. Chaque mois, ce nombre est multiplié par 2.', 5, 2, 'lots'],
      ['Une boutique vend 4 articles le premier jour. Chaque jour, ce nombre est multiplié par 3.', 4, 3, 'articles'],
      ['Un service numérise 2 dossiers le premier jour. Chaque jour, ce nombre est multiplié par 3.', 2, 3, 'dossiers'],
      ['Un traiteur reçoit 10 commandes le premier mois. Chaque mois, ce nombre est multiplié par 2.', 10, 2, 'commandes'],
      ['Une association aide 3 familles le premier mois. Chaque mois, ce nombre est multiplié par 2.', 3, 2, 'familles']
    ]), T = [0, 1, 2, 3].map((k) => a * q ** k);
    return [`${o} Calculer le total des 4 premières valeurs.`, `La suite est géométrique, avec u~1 = ${a} et _q = ${q}.`, `_S = ${a} × {1 − ${q}^{4}|1 − ${q}}`, `_S = ${a} × {−${q ** 4 - 1}|−${q - 1}} = ${a} × ${(q ** 4 - 1) / (q - 1)} = ${som(T)}`, `Vérification : ${T.join(' + ')} = ${som(T)}`, `Le total est de ${som(T)} ${u}.`];
  },
  expo: (f) => {
    const [o, q] = par<[string, number]>(f, [
      ['Un modèle décrit une pièce qui refroidit', 0.7],
      ['Un modèle décrit des ventes en ligne', 1.2],
      ['Un modèle décrit la valeur d’un ordinateur', 0.8],
      ['Un modèle décrit une pâte qui lève', 1.5],
      ['Un modèle décrit un médicament éliminé par le corps', 0.6]
    ]);
    return [`${o} avec la fonction _f(_x) = ${v(q)}^{_x}. Donner son sens de variation.`, q > 1 ? `${v(q)} est supérieur à 1.` : `${v(q)} est compris entre 0 et 1.`, `Donc la fonction _f est ${q > 1 ? 'croissante' : 'décroissante'}.`];
  },
  logdec: (f) => {
    const [o, q, b, u] = par<[string, number, number, string]>(f, [
      ['La production d’un atelier est multipliée par 1,1 chaque année. Au bout de combien d’années aura-t-elle doublé ?', 1.1, 2, 'année'],
      ['Le nombre d’abonnés d’une boutique est multiplié par 1,2 chaque mois. Au bout de combien de mois aura-t-il triplé ?', 1.2, 3, 'mois'],
      ['La valeur d’un ordinateur est multipliée par 0,8 chaque année. Au bout de combien d’années vaudra-t-il la moitié de son prix ?', 0.8, 0.5, 'année'],
      ['Le nombre de levures est multiplié par 2 chaque heure. Au bout de combien d’heures sera-t-il multiplié par 10 ?', 2, 10, 'heure'],
      ['Toutes les 4 heures, il reste la moitié d’un médicament. Au bout de combien de périodes de 4 heures en restera-t-il un dixième ?', 0.5, 0.1, 'période']
    ]), x = Math.log10(b) / Math.log10(q);
    return [o, `Équation : ${v(q)}^{_x} = ${v(b)}`, `On applique la fonction log : _x × log(${v(q)}) = log(${v(b)})`, `_x = {log(${v(b)})|log(${v(q)})}`, `_x ${eg(x)}`, `Ce sera fait au cours de la ${Math.ceil(x)}^{e} ${u}.`.replace(/de la (\d+\^\{e\}) mois/, 'du $1 mois')];
  },
  l_expineq: (f) => {
    const [o, q, b, w] = par<[string, number, number, string]>(f, [
      ['Chaque heure, l’écart de température d’une pièce est multiplié par 0,9. Quand reste-t-il au plus 50 % de l’écart de départ ?', 0.9, 0.5, 'heures'],
      ['Chaque semaine, le stock d’un article est multiplié par 0,8. Quand reste-t-il au plus 50 % du stock ?', 0.8, 0.5, 'semaines'],
      ['Chaque année, la valeur d’un véhicule est multipliée par 0,75. Quand vaut-il au plus 30 % de son prix ?', 0.75, 0.3, 'ans'],
      ['À chaque rinçage, la quantité de produit qui reste est multipliée par 0,7. Quand reste-t-il au plus 20 % du produit ?', 0.7, 0.2, 'rinçages'],
      ['Chaque heure, la quantité d’un médicament est multipliée par 0,6. Quand reste-t-il au plus 10 % de la dose ?', 0.6, 0.1, 'heures']
    ]);
    return [o, `On cherche _x tel que ${v(q)}^{_x} ≤ ${v(b)}.`, `La fonction log est croissante : _x × log(${v(q)}) ≤ log(${v(b)})`, `On divise par log(${v(q)}), qui est négatif : le sens de l’inégalité change.`, `_x ≥ {log(${v(b)})|log(${v(q)})}`, `{log(${v(b)})|log(${v(q)})} ≈ ${nf(rnd(Math.log10(b) / Math.log10(q), 2))}`, `C’est le cas à partir de ${Math.ceil(Math.log10(b) / Math.log10(q))} ${w}.`];
  },
  interets: (f) => {
    const [o, C, t] = par<[string, number, number]>(f, [
      ['Un atelier', 5000, 2],
      ['Un magasin', 500, 2],
      ['Une entreprise', 8000, 3],
      ['Un restaurant', 2000, 2.5],
      ['Une association', 1000, 4]
    ]), q = 1 + t / 100, e = eur;
    return [`${o} place ${nf(C)} € à ${v(t)} % d’intérêts composés par an. Calculer le capital au bout de 2 ans.`, `Coefficient : 1 + {${v(t)}|100} = ${v(q)}`, `Après 1 an : ${nf(C)} × ${v(q)} = ${e(C * q)}`, `Après 2 ans : ${nf(rnd(C * q, 2))} × ${v(q)} = ${e(C * q * q)}`, `Au bout de 2 ans, le capital est de ${e(C * q * q)}.`];
  },
  l_taux: (f) => {
    const [o, t] = par<[string, number]>(f, [
      ['Le placement d’un atelier', 6],
      ['Le placement d’un magasin', 3],
      ['Le placement d’une entreprise', 4.8],
      ['Le placement d’un restaurant', 3.6],
      ['Le placement d’une association', 2.4]
    ]), q = 1 + t / 100, m = q ** (1 / 12);
    return [`${o} rapporte ${v(t)} % par an. Calculer le taux mensuel équivalent _t.`, `12 mois au taux mensuel _t donnent le même résultat qu’un an : (1 + _t)^{12} = ${v(q)}`, `1 + _t = ${v(q)}<sup>{1|12}</sup> ≈ ${nf(rnd(m, 5))}`, `_t ≈ ${nf(rnd(m - 1, 5))}`, `Le taux mensuel équivalent est d’environ ${nf(rnd((m - 1) * 100, 3))} %.`];
  },
  l_emprunt: (f) => {
    const [o, C, t, n] = par<[string, number, number, number]>(f, [
      ['Un atelier emprunte pour acheter une machine', 20000, 4, 5],
      ['Un magasin emprunte pour changer sa vitrine', 6000, 3, 4],
      ['Une entreprise emprunte pour équiper ses bureaux', 4000, 5, 4],
      ['Un restaurant emprunte pour acheter un four', 15000, 4, 5],
      ['Une résidence emprunte pour acheter des lits médicalisés', 9000, 2, 3]
    ]), A = C / n, I = (C * t) / 100;
    return [`${o} : ${nf(C)} € à ${t} % par an, avec un amortissement constant sur ${n} ans. Calculer la première annuité, puis le capital restant dû.`, `Amortissement : {${nf(C)}|${n}} = ${nf(A)} €`, `Intérêts de l’année 1 : ${nf(C)} × ${v(t / 100)} = ${nf(I)} €`, `Annuité de l’année 1 : ${nf(A)} + ${nf(I)} = ${nf(A + I)} €`, `Capital restant dû : ${nf(C)} − ${nf(A)} = ${nf(C - A)} €`, `La première annuité est de ${nf(A + I)} €. Il reste ensuite ${nf(C - A)} € à rembourser.`];
  },
  /* ---------- notions générales : puissances, courbes, dérivation, vecteurs, cercle ---------- */
  puissances: (f) => {
    const [s, a, n, w] = par<[string, number, number, string]>(f, [
      ['Une plaque est coupée en 2, puis chaque morceau est encore coupé en 2. On fait 5 découpes de ce type. Calculer le nombre de morceaux, 2^{5}.', 2, 5, 'On obtient § morceaux.'],
      ['Un sac existe en 4 couleurs, 4 tailles et 4 tissus. Calculer le nombre de modèles différents, 4^{3}.', 4, 3, 'Il existe § modèles différents.'],
      ['Un code de dossier est formé de 4 chiffres, de 0 à 9. Calculer le nombre de codes possibles, 10^{4}.', 10, 4, 'Il existe § codes possibles.'],
      ['Un menu propose 3 entrées, 3 plats, 3 desserts et 3 boissons. Calculer le nombre de repas différents, 3^{4}.', 3, 4, 'Il existe § repas différents.'],
      ['Toutes les heures, chaque bactérie se divise en 2. Il y a une bactérie au départ. Calculer le nombre de bactéries après 6 heures, 2^{6}.', 2, 6, 'Après 6 heures, il y a § bactéries.']
    ]);
    return [s, `${a}^{${n}} = ${Array(n).fill(a).join(' × ')}`, `${a}^{${n}} = ${v(a ** n)}`, w.replace('§', v(a ** n))];
  },
  l_varia: (f) => {
    const [s, [a, b], [c, d], [e, g]] = COURBE(f);
    return [
      `${s} La courbe monte du point (${v(a)} ; ${v(b)}) au point (${v(c)} ; ${v(d)}), puis descend jusqu’au point (${v(e)} ; ${v(g)}). Décrire les variations de _f.`,
      `_f est croissante sur [${v(a)} ; ${v(c)}].`, `_f est décroissante sur [${v(c)} ; ${v(e)}].`, `Le maximum est ${v(d)}. Il est atteint pour _x = ${v(c)}.`
    ];
  },
  l_resg: (f) => {
    const [s, , , , y, p, q] = COURBE(f);
    return [
      `${s} La droite d’équation _y = ${v(y)} coupe la courbe aux points (${v(p)} ; ${v(y)}) et (${v(q)} ; ${v(y)}). Entre ces points, la courbe est au-dessus de la droite. Résoudre _f(_x) = ${v(y)}, puis _f(_x) > ${v(y)}.`,
      `L’équation _f(_x) = ${v(y)} a deux solutions : ${v(p)} et ${v(q)}.`, `Les solutions de _f(_x) > ${v(y)} sont les nombres de l’intervalle ]${v(p)} ; ${v(q)}[.`
    ];
  },
  py_var: (f) => {
    const [s, n, a, m, k, b] = par<[string, string, number, string, number, number]>(f, [
      ['Un programme calcule le prix d’une réparation.', 'heures', 3, 'prix', 45, 30],
      ['Un programme calcule le prix d’une commande.', 'articles', 4, 'prix', 12, 6],
      ['Un programme calcule la durée d’un classement, en minutes.', 'dossiers', 5, 'duree', 8, 10],
      ['Un programme calcule la masse de farine d’une commande, en grammes.', 'pains', 6, 'masse', 250, 100],
      ['Un programme calcule la durée d’une tournée, en minutes.', 'visites', 4, 'duree', 25, 15]
    ]);
    return [`${s} ${n} = ${a}, puis ${m} = ${n} × ${k}, puis ${m} = ${m} + ${b}. Quelle est la valeur finale de ${m} ?`, `Ligne 1 : ${n} = ${a}`, `Ligne 2 : ${m} = ${a} × ${k} = ${v(a * k)}`, `Ligne 3 : ${m} = ${v(a * k)} + ${b} = ${v(a * k + b)}`, `La valeur finale de ${m} est ${v(a * k + b)}.`];
  },
  l_racines: (f) => {
    const [s, a, p, q] = par<[string, number, number, number]>(f, [
      ['Le bénéfice d’un atelier qui fabrique _x pièces est', -1, 2, 18],
      ['Le bénéfice d’un magasin qui vend _x montres est', -2, 5, 15],
      ['Le gain d’un service qui imprime _x brochures par heure est', -1, 4, 10],
      ['Le bénéfice d’un traiteur qui livre _x plateaux est', -1, 10, 30],
      ['Le bénéfice d’un cabinet qui assure _x séances par jour est', -1, 5, 12]
    ]), b = -a * (p + q), c = a * p * q;
    const calc = (x: number) => `_f(${x}) = ${neg(a * x * x)} ${sg(b * x)} ${sg(c)} = 0`;
    return [`${s} _f(_x) = ${poly(a, b, c)}, en €. Les racines de _f sont ${p} et ${q}. Donner la forme factorisée de _f et son signe.`, `Vérification : ${calc(p)}`, calc(q), `_f(_x) = ${a === -1 ? '−' : neg(a)}(_x − ${p})(_x − ${q})`, `_a = ${neg(a)} est négatif : _f(_x) est positif entre ${p} et ${q}, négatif ailleurs.`];
  },
  l_fg: (f) => {
    const [s, p, y, q, z] = par<[string, number, number, number, number]>(f, [
      ['Un atelier fabrique _x supports. La courbe de _f donne le coût et la droite de _g donne la recette, en €.', 10, 200, 40, 800],
      ['Un magasin vend _x ceintures. La courbe de _f donne le coût et la droite de _g donne la recette, en €.', 20, 300, 60, 900],
      ['Un service vend _x dossiers reliés. La courbe de _f donne le coût et la droite de _g donne la recette, en €.', 5, 150, 25, 750],
      ['Un restaurant sert _x menus. La courbe de _f donne le coût et la droite de _g donne la recette, en €.', 30, 360, 90, 1080],
      ['Un centre organise _x séances de gymnastique. La courbe de _f donne le coût et la droite de _g donne la recette, en €.', 8, 200, 20, 500]
    ]);
    return [`${s} Elles se coupent aux points (${p} ; ${v(y)}) et (${q} ; ${v(z)}). Entre ces points, la courbe de _f est au-dessous. Résoudre _f(_x) = _g(_x), puis _f(_x) ≤ _g(_x).`, `_f(_x) = _g(_x) a pour solutions ${p} et ${q}.`, `_f(_x) ≤ _g(_x) a pour solutions les nombres de [${p} ; ${q}].`, `Entre ${p} et ${q}, le coût ne dépasse pas la recette.`];
  },
  n_tangente: (f) => {
    const [s, a, [x, y], [X, Y], u] = par<[string, number, [number, number], [number, number], string]>(f, [
      ['_f(_x) est la distance parcourue par un chariot après _x secondes, en mètres.', 2, [1, 3], [3, 11], 'La vitesse du chariot à cet instant est 4 m/s.'],
      ['_f(_x) est le nombre total de ventes après _x jours.', 4, [2, 50], [6, 130], 'Les ventes augmentent alors de 20 par jour.'],
      ['_f(_x) est le nombre total de courriers triés après _x heures.', 2, [1, 10], [4, 55], 'Le rythme est alors de 15 courriers par heure.'],
      ['_f(_x) est la température d’un plat sorti du four depuis _x minutes, en °C.', 4, [2, 60], [6, 40], 'Le plat refroidit alors de 5 °C par minute.'],
      ['_f(_x) est la quantité de médicament dans le sang après _x heures, en mg/L.', 3, [1, 8], [5, 2], 'La quantité baisse alors de 1,5 mg/L par heure.']
    ]);
    return [`${s} La tangente au point d’abscisse ${a} passe par A(${x} ; ${y}) et B(${X} ; ${Y}). Déterminer _f′(${a}).`, `Écart vertical : ${Y} − ${y} = ${neg(Y - y)}`, `Écart horizontal : ${X} − ${x} = ${X - x}`, `_f′(${a}) = {${neg(Y - y)}|${X - x}} = ${neg((Y - y) / (X - x))}`, u];
  },
  l_eqtan: (f) => {
    const [s, k, a] = par<[string, number, number]>(f, [
      ['Le bord d’une tôle cintrée suit la courbe de _f(_x) = _x^{2} + 3. Une règle posée contre le bord suit la tangente au point d’abscisse 2.', 3, 2],
      ['Le logo d’une enseigne suit la courbe de _f(_x) = _x^{2} + 1. Un trait du logo suit la tangente au point d’abscisse 3.', 1, 3],
      ['Un logiciel trace la courbe des dépenses, _f(_x) = _x^{2} + 5. Il prévoit la suite avec la tangente au point d’abscisse 4.', 5, 4],
      ['Le bord d’un plat de service suit la courbe de _f(_x) = _x^{2} + 2. Une spatule posée contre le bord suit la tangente au point d’abscisse 1.', 2, 1],
      ['Une semelle moulée suit la courbe de _f(_x) = _x^{2} + 4. Une cale posée contre la semelle suit la tangente au point d’abscisse 3.', 4, 3]
    ]), F = a * a + k, m = 2 * a;
    return [`${s} Écrire l’équation de cette tangente.`, `L’équation est de la forme _y = _f′(${a})_x + _p.`, `_f(${a}) = ${a * a} + ${k} = ${F}`, `_f′(_x) = 2_x, donc _f′(${a}) = ${m}`, `Ordonnée à l’origine : _p = ${F} − ${m} × ${a} = ${neg(F - m * a)}`, `La tangente a pour équation _y = ${m}_x ${sg(F - m * a)}.`];
  },
  derivee2: (f) => {
    const { s, a, b } = SECOND(f);
    return [`${s} Calculer _f′(_x).`, `${a === 1 || a === -1 ? '' : `${neg(a)} × 2_x = ${neg(2 * a)}_x`}${a === 1 ? 'La dérivée de _x^{2} est 2_x.' : a === -1 ? 'La dérivée de −_x^{2} est −2_x.' : ''}`, `La dérivée de ${neg(b)}_x est ${neg(b)}. Celle d’une constante est 0.`, `Donc _f′(_x) = ${aff(2 * a, b).replace(/^-/, '−')}.`];
  },
  l_signe: (f) => {
    const { s, a, b, F, u } = SECOND(f), z = -b / (2 * a), d = aff(2 * a, b).replace(/^-/, '−');
    return [`${s} Étudier les variations de _f.`, `_f′(_x) = ${d}`, `${d} = 0 donne _x = ${v(z)}.`, `_f′(_x) est ${a > 0 ? 'négatif' : 'positif'} avant ${v(z)} et ${a > 0 ? 'positif' : 'négatif'} après ${v(z)}.`, `Donc _f est ${a > 0 ? 'décroissante, puis croissante' : 'croissante, puis décroissante'}.`, `Son ${a > 0 ? 'minimum' : 'maximum'} est _f(${v(z)}) = ${v(F(z))} ${u}.`];
  },
  l_cercle: (f) => {
    const [s, a, r] = par<[string, number, string]>(f, [
      ['Un bras de robot de 1 m a tourné de 60°.', 60, '{π|3}'],
      ['Un présentoir tournant de 1 m de rayon a tourné de 30°.', 30, '{π|6}'],
      ['Sur un cadran de rayon 1, l’aiguille fait un angle de 45° avec l’horizontale.', 45, '{π|4}'],
      ['Un plateau tournant de 1 m de rayon a tourné de 120°.', 120, '{2π|3}'],
      ['Le bras d’un appareil de rééducation mesure 1 m. Il a tourné de 150°.', 150, '{5π|6}']
    ]), c = Math.cos((a * Math.PI) / 180), i = Math.sin((a * Math.PI) / 180), e = (x: number) => `${Math.abs(x - rnd(x, 2)) < 1e-9 ? '=' : '≈'} ${neg(rnd(x, 2))}`, n = (x: number) => (x < 0 ? `(${neg(rnd(x, 2))})` : v(rnd(x, 2)));
    return [`${s} Convertir cet angle en radians, puis donner son cosinus et son sinus.`, `{${a}|180} × π = ${r}`, `Cosinus : cos(${r}) ${e(c)}`, `Sinus : sin(${r}) ${e(i)}`, `Vérification : ${n(c)}^{2} + ${n(i)}^{2} ≈ 1`];
  },
  l_angass: (f) => {
    const [s, fn, r, p, w] = par<[string, 'cos' | 'sin', string, string, string]>(f, [
      ['Un bras de robot de 1 m a tourné de {5π|6}. Sa position horizontale est cos({5π|6}).', 'cos', '{5π|6}', '{π|6}', '{√3|2}'],
      ['Une enseigne tournante de 1 m de rayon a tourné de {5π|6}. La hauteur de son bord est sin({5π|6}).', 'sin', '{5π|6}', '{π|6}', '{1|2}'],
      ['Sur un diagramme circulaire de rayon 1, un trait fait un angle de {2π|3}. Son bout a pour abscisse cos({2π|3}).', 'cos', '{2π|3}', '{π|3}', '{1|2}'],
      ['Une pale de ventilateur de cuisine mesure 1 m. Elle a tourné de {2π|3}. La hauteur de son bout est sin({2π|3}).', 'sin', '{2π|3}', '{π|3}', '{√3|2}'],
      ['Le bras d’un appareil de rééducation mesure 1 m. Il a tourné de {3π|4}. Sa position horizontale est cos({3π|4}).', 'cos', '{3π|4}', '{π|4}', '{√2|2}']
    ]), m = fn === 'cos' ? '−' : '';
    return [`${s} Donner sa valeur exacte.`, `${r} = π − ${p}`, `${fn}(π − ${p}) = ${m}${fn}(${p})`, `${fn}(${r}) = ${m}${w}`];
  },
  vecteurs: (f) => {
    const [s, x, y, X, Y] = par<[string, number, number, number, number]>(f, [
      ['Un pont roulant déplace une charge du point A(1 ; 2) au point B(7 ; 4).', 1, 2, 7, 4],
      ['Sur le plan d’un magasin, un chariot va de A(2 ; 1) à B(5 ; 9).', 2, 1, 5, 9],
      ['Sur une page à l’écran, on fait glisser une image de A(3 ; 8) à B(10 ; 2).', 3, 8, 10, 2],
      ['Sur le plan d’une salle, un serveur va de A(1 ; 6) à B(9 ; 3).', 1, 6, 9, 3],
      ['Sur le plan d’un hôpital, un brancard va de A(8 ; 1) à B(2 ; 5).', 8, 1, 2, 5]
    ]);
    return [`${s} Calculer les coordonnées du vecteur ${VEC('AB')}.`, `On soustrait les coordonnées de A à celles de B.`, `Abscisse : ${X} − ${x} = ${neg(X - x)}`, `Ordonnée : ${Y} − ${y} = ${neg(Y - y)}`, `Donc ${VEC('AB')}(${neg(X - x)} ; ${neg(Y - y)}).`];
  },
  l_colin: (f) => {
    const [s, a, b, k] = par<[string, number, number, number]>(f, [
      ['Deux bras d’une machine déplacent des pièces selon les vecteurs', 2, -3, -3],
      ['Dans un entrepôt, deux chariots se déplacent selon les vecteurs', 3, 1, 4],
      ['Dans un document, deux flèches suivent les vecteurs', 4, -2, -2],
      ['Dans une salle, deux serveurs se déplacent selon les vecteurs', 1, 5, 3],
      ['Dans un couloir, deux fauteuils roulants se déplacent selon les vecteurs', 5, 2, -2]
    ]);
    return [`${s} ${VEC('_u')}(${neg(a)} ; ${neg(b)}) et ${VEC('_v')}(${neg(a * k)} ; ${neg(b * k)}). Ces vecteurs sont-ils colinéaires ?`, `{${neg(a * k)}|${neg(a)}} = ${neg(k)} et {${neg(b * k)}|${neg(b)}} = ${neg(k)}`, `Les quotients sont égaux, donc ${VEC('_v')} = ${neg(k)} × ${VEC('_u')}.`, `Les vecteurs sont colinéaires, ${k > 0 ? 'de même sens' : 'de sens contraires'}.`];
  },
  derivee3: (f) => {
    const [s, a, b, c] = par<[string, number, number, number]>(f, [
      ['Le volume d’un bac fabriqué dans une tôle carrée est _f(_x) = §, en cm^{3}.', 4, -80, 400],
      ['Le nombre de ventes _x jours après une publicité est estimé par _f(_x) = §.', -1, 12, 5],
      ['Le coût du traitement de _x dizaines de dossiers est _f(_x) = §, en €.', 2, -1, 4],
      ['Le bénéfice d’un traiteur pour _x dizaines de buffets est _f(_x) = §, en €.', -2, 15, 6],
      ['La quantité de médicament dans le sang après _x heures est estimée par _f(_x) = §, en mg/L.', 1, -12, 36]
    ]), t = (x: number, r: string) => `${x === 1 ? '' : x === -1 ? '−' : neg(x)}${r}`, p = (x: number, r: string) => `${x < 0 ? '−' : '+'} ${Math.abs(x) === 1 ? '' : v(Math.abs(x))}${r}`;
    return [`${s.replace('§', `${t(a, '_x^{3}')} ${p(b, '_x^{2}')} ${p(c, '_x')}`)} Calculer _f′(_x).`, `${neg(a)} × 3_x^{2} = ${neg(3 * a)}_x^{2}`, `${neg(b)} × 2_x = ${neg(2 * b)}_x`, `Donc _f′(_x) = ${neg(3 * a)}_x^{2} ${p(2 * b, '_x')} ${sg(c)}.`];
  },
  l_degre3: (f) => {
    const [s, p, q, d, u] = par<[string, number, number, number, string]>(f, [
      ['La température d’une cuve, _x heures après sa mise en service, est', 2, 6, 40, '°C'],
      ['Le nombre de clients dans un magasin, _x heures après l’ouverture, est', 2, 4, 30, 'clients'],
      ['Le nombre d’appels reçus par heure, _x heures après l’ouverture, est', 1, 5, 60, 'appels'],
      ['Le nombre de clients dans un restaurant, _x heures après l’ouverture, est', 1, 3, 20, 'clients'],
      ['Le nombre de personnes dans une salle d’attente, _x heures après l’ouverture, est', 2, 4, 5, 'personnes']
    ]), b = -1.5 * (p + q), c = 3 * p * q, F = (x: number) => x ** 3 + b * x * x + c * x + d;
    return [`${s} _f(_x) = _x^{3} ${sg(b)}_x^{2} ${sg(c)}_x ${sg(d)}. Étudier les variations de _f.`, `_f′(_x) = 3_x^{2} ${sg(2 * b)}_x ${sg(c)}`, `_f′(_x) = 0 pour _x = ${p} et _x = ${q}`, `_f′(_x) est positif avant ${p}, négatif entre ${p} et ${q}, positif après ${q}.`, 'Donc _f est croissante, puis décroissante, puis croissante.', `Maximum local : _f(${p}) = ${v(F(p))} ${u}`, `Minimum local : _f(${q}) = ${v(F(q))} ${u}`];
  },
  l_modele: (f) => {
    const [s, a, b, r, x, u] = par<[string, number, number, number, number, string]>(f, [
      ['La distance de freinage _y d’un chariot, en m, dépend de sa vitesse _x, en m/s.', 0.5, 1, 0.99, 4, 'm'],
      ['Le prix _y d’une affiche carrée, en €, dépend de son côté _x, en dm.', 0.3, 2, 0.98, 10, '€'],
      ['La durée _y d’une réunion, en minutes, dépend du nombre de participants _x.', 0.5, 20, 0.97, 8, 'minutes'],
      ['Le prix _y d’une pizza, en €, dépend de son rayon _x, en cm.', 0.04, 3, 0.99, 15, '€'],
      ['Le prix _y d’un pansement carré, en centimes, dépend de son côté _x, en cm.', 0.6, 10, 0.98, 5, 'centimes']
    ]);
    return [`${s} On pose _z = _x^{2}. On obtient _y = ${v(a)}_z + ${v(b)}, avec R^{2} = ${v(r)}. Estimer _y pour _x = ${x}.`, 'R^{2} est proche de 1 : le modèle convient.', `_z = ${x}^{2} = ${x * x}`, `_y = ${v(a)} × ${x * x} + ${v(b)} = ${v(a * x * x + b)}`, `On peut prévoir environ ${v(a * x * x + b)} ${u}.`];
  },
  l_espace: (f) => {
    const [s, A, D, u] = par<[string, number[], number[], string]>(f, [
      ['Un pont roulant déplace une charge de A à B, en mètres.', [1, 0, 2], [2, 3, 6], 'm'],
      ['Dans un entrepôt, un drone va de A à B pour compter les stocks, en mètres.', [2, 1, 0], [4, 4, 7], 'm'],
      ['Un câble de réseau relie deux bureaux A et B, en mètres.', [0, 3, 1], [1, 2, 2], 'm'],
      ['Une gaine d’aération va en ligne droite de la cuisine A à la salle B, en mètres.', [1, 2, 0], [2, 4, 4], 'm'],
      ['Un drone livre des prélèvements du laboratoire A à l’hôpital B, en centaines de mètres.', [1, 1, 0], [2, 6, 9], 'centaines de mètres']
    ]), B = A.map((x, k) => x + D[k]), c = (L: number[]) => `(${L.join(' ; ')})`, n = som(D.map((x) => x * x));
    return [`${s} A${c(A)} et B${c(B)}. Calculer la distance AB.`, `${VEC('AB')} : (${A.map((x, k) => `${B[k]} − ${x}`).join(' ; ')}) = ${c(D)}`, `AB² = ${D.map((x) => `${x}^{2}`).join(' + ')} = ${D.map((x) => x * x).join(' + ')} = ${n}`, `AB = √${n} = ${Math.sqrt(n)}`, `La distance AB est de ${Math.sqrt(n)} ${u}.`];
  },
  l_eqtrig: (f) => {
    const [s, k, m] = par<[string, number, number]>(f, [
      ['Un godet est fixé au bout d’un bras de 6 m. Sa hauteur est 6 × sin(_x), en m. Trouver les angles, entre 0° et 180°, pour lesquels elle vaut 3 m.', 6, 3],
      ['Une enseigne tournante a un rayon de 2 m. La hauteur de son bord est 2 × sin(_x), en m. Trouver les angles, entre 0° et 180°, pour lesquels elle vaut 1 m.', 2, 1],
      ['L’aiguille d’une horloge de bureau mesure 10 cm. La hauteur de sa pointe au-dessus du centre est 10 × sin(_x), en cm. Trouver les angles, entre 0° et 180°, pour lesquels elle vaut 8 cm.', 10, 8],
      ['Une pale de ventilateur de cuisine mesure 50 cm. La hauteur de son bout est 50 × sin(_x), en cm. Trouver les angles, entre 0° et 180°, pour lesquels elle vaut 30 cm.', 50, 30],
      ['La pédale d’un vélo de rééducation est à 20 cm de l’axe. Sa hauteur est 20 × sin(_x), en cm. Trouver les angles, entre 0° et 180°, pour lesquels elle vaut 18 cm.', 20, 18]
    ]), a = (Math.asin(m / k) * 180) / Math.PI, e = Math.abs(a - Math.round(a)) < 1e-9 ? '=' : '≈', r = Math.round(a);
    return [s, `${k} × sin(_x) = ${m}`, `sin(_x) = {${m}|${k}} = ${v(m / k)}`, `Premier angle : sin^{−1}(${v(m / k)}) ${e} ${r}°`, `Second angle : 180° − ${r}° = ${180 - r}°`, `Les deux angles sont ${e === '=' ? '' : 'environ '}${r}° et ${180 - r}°.`];
  }
};

