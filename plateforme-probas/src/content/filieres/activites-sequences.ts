/**
 * Activités de filière des quatre séquences écrites section par section : suites de Première et probabilités.
 * Clé = « série de la partie : numéro de section ». Aucun arbre pondéré avant la Terminale.
 */
import { Y, type BlocQuestion } from '../../engine/blocks';
import { arbre, type ArbreSpec } from '../../engine/questions';
import { nf, rnd } from '../../engine/format';
import { ci, fg, K, ln, tt } from '../../engine/svg';
import type { FiliereId } from '../../data/filieres';
import { arbD, arbP, croise } from '../probas/outils';
import { CONTEXTES } from './contextes';
import type { Metier } from './metiers';
import { etapes, lotObjets } from '../../engine/scenes';
import { C, N, X, enU, maj, signe, de } from './outils';
import { ech, fig, M, G, objet, par, plan, S, tab, trait, type Activite } from './figures';

const v4 = (v: number) => rnd(v, 4);
const que = (s: string) => (/^[aeiouyéèêh]/i.test(s) ? `qu’${s}` : `que ${s}`);
/** nom de ce que l'on étudie : singulier, pluriel, avec un article, accord */
export const mot = (f: FiliereId, L: [string, 0 | 1][]) => {
  const [n, fem] = par(f, L), s = /s$/.test(n) ? n : `${n}s`, v = /^[aeiouéèh]/.test(n);
  return { n, s, un: `${fem ? 'une' : 'un'} ${n}`, le: v ? `l’${n}` : `${fem ? 'la' : 'le'} ${n}`, des: v ? `d’${s}` : `de ${s}`, e: fem ? 'e' : '', fem: !!fem };
};
export const OBJET = (f: FiliereId) => mot(f, [['vis', 1], ['coque', 1], ['facture', 1], ['bac', 0], ['boîte', 1]]);
export const CAS_LOI = (f: FiliereId) => mot(f, [['pièce', 1], ['client', 0], ['dossier', 0], ['séjour', 0], ['visite', 1]]);
export const CAS = (f: FiliereId) => mot(f, [['intervention', 1], ['client', 0], ['commande', 1], ['client', 0], ['personne', 1]]);
export const CAS_ARBRE = (f: FiliereId) => mot(f, [['bride', 1], ['client', 0], ['facture', 1], ['client', 0], ['agent', 0]]);
export { de };
const som = (V: number[]) => V.reduce((a, b) => a + b, 0);

/* ---------- suites de Première ---------- */
export const liste = (f: FiliereId) =>
  par<[string, number[], string]>(f, [
    ['Un contrôleur note chaque jour le nombre de pièces mises au rebut', [12, 9, 16, 7, 9], 'pièces'],
    ['Un magasin note chaque jour le nombre d’articles rapportés par les clients', [5, 8, 3, 11, 8], 'articles'],
    ['Un standard téléphonique note chaque jour le nombre d’appels restés sans réponse', [14, 6, 10, 21, 6], 'appels'],
    ['Un restaurant note chaque jour le nombre de tables réservées', [18, 11, 15, 26, 18], 'tables'],
    ['Une infirmière note chaque jour le nombre de pansements refaits', [7, 13, 10, 7, 15], 'pansements']
  ]);
/** n² multiplié par a, plus b */
export const modele = (f: FiliereId) =>
  par<[string, string, number, number, string]>(f, [
    ['Des tôles perforées', 'Un atelier propose des tôles perforées de plusieurs modèles. Le modèle _n a _n rangées de _n trous, plus 4 trous de fixation.', 1, 4, 'trous'],
    ['Des présentoirs carrés', 'Un magasin empile des boîtes pour ses vitrines. Le présentoir _n est formé de 3 couches. Chaque couche a _n rangées de _n boîtes.', 3, 0, 'boîtes'],
    ['Des tableaux de suivi', 'Un service crée des tableaux de plusieurs tailles. Le tableau _n a _n lignes de _n cases, plus 2 cases pour le titre et la date.', 1, 2, 'cases'],
    ['Des plateaux de petits fours', 'Un traiteur propose des plateaux de plusieurs tailles. Le plateau _n a _n rangées de _n petits fours, plus 5 sauces.', 1, 5, 'éléments'],
    ['Des tapis en dalles', 'Une crèche assemble des tapis en dalles de mousse. La commande _n comprend 2 tapis. Chaque tapis a _n rangées de _n dalles.', 2, 0, 'dalles']
  ]);
export const suivi = (f: FiliereId) =>
  par<[string, number[], string, string]>(f, [
    ['Une bobine de fil de soudure est utilisée chaque jour. On note la longueur restante au début de chaque jour, en mètres.', [50, 44, 35, 28, 16], 'longueur (m)', 'jour'],
    ['Un nouveau produit arrive en magasin. On note le nombre de ventes de chaque semaine.', [12, 15, 21, 30, 42], 'ventes', 'semaine'],
    ['Un service traite une pile de dossiers. On note le nombre de dossiers restants au début de chaque jour.', [60, 48, 39, 31, 26], 'dossiers', 'jour'],
    ['Une pâte lève. On note son volume au début de chaque heure, en décilitres.', [20, 26, 35, 38, 50], 'volume (dL)', 'heure'],
    ['Un patient réapprend à monter des marches. On note le nombre de marches montées à chaque séance.', [5, 9, 14, 22, 27], 'marches', 'séance']
  ]);
/** progression régulière : mêmes nombres dans toute la séquence */
export const regulier = (c: Metier) => {
  const r = c.rythme, u = Math.round((r.u1[0] + r.u1[1]) / 2), d = Math.round((r.r[0] + r.r[1]) / 2);
  return { u, d, r, phrase: r.phrase(u, d), V: (n: number) => u + (n - 1) * d, rang: r.rang, uni: r.u, le: `${r.le} ${r.rang}` };
};
/** dessine les textes d'un schéma après ses traits */
export const devant = (svg: string) => {
  const T = svg.match(/<text[\s\S]*?<\/text>/g) || [];
  return svg.replace(/<text[\s\S]*?<\/text>/g, '').replace('</svg>', `${T.join('')}</svg>`);
};
export const nuage = (V: number[], yn: string, xn: string, pas: number, y1: number) =>
  fig({ x1: V.length + 1, y1, px: 1, py: pas, xn, yn }, (X_, Y_) => V.map((v, k) => ci(X_(k + 1), Y_(v), 5, K[1])).join(''));
/** n rangées de n éléments, répétées a fois, puis b éléments à part : tout ce qui est compté est dessiné */
const points = (n: number, a = 1, b = 0) => {
  const g = a > 1 ? 12 : 0, e = Math.min(24, 146 / n, (316 - g * (a - 1)) / (a * n)), l = n * e, x0 = (340 - (a * l + (a - 1) * g + (b ? 34 : 0))) / 2, y0 = 12 + (146 - l) / 2;
  const grille = (j: number) => Array.from({ length: n * n }, (_, k) => ci(x0 + j * (l + g) + ((k % n) + 0.5) * e, y0 + (Math.floor(k / n) + 0.5) * e, e * 0.3, K[1])).join('');
  return Array.from({ length: a }, (_, j) => grille(j)).join('') + Array.from({ length: b }, (_, k) => ci(x0 + l + 26, 85 + (k - (b - 1) / 2) * 20, 6, K[2])).join('');
};

/* ---------- probabilités ---------- */
/** lot de N objets en trois catégories */
export const lot = (f: FiliereId) => {
  const [n, a, b] = par(f, [[20, 5, 8], [25, 10, 9], [40, 24, 6], [20, 9, 7], [50, 15, 25]]);
  return { n, a, b, z: n - a - b, L: CONTEXTES[f].lot };
};
/** cinq groupes de 50 observations */
export const essais = (f: FiliereId) => {
  const p = par(f, [0.1, 0.2, 0.4, 0.14, 0.3]), k = Math.round(50 * p), G = [k - 3, k + 1, k, k - 1, k + 3];
  return { p, k, G, E: CONTEXTES[f].essai };
};
export const loi = (f: FiliereId) => ({ V: par(f, [[150, 30, 12, 8], [110, 50, 16, 24], [80, 60, 40, 20], [90, 70, 24, 16], [50, 84, 46, 20]]), L: CONTEXTES[f].loi });
export const combi = (f: FiliereId) => {
  const [a, b, i] = par(f, [[120, 110, 70], [140, 90, 60], [130, 150, 100], [80, 70, 30], [110, 120, 50]]);
  return { a, b, i, n: 200, u: a + b - i, Z: CONTEXTES[f].croise };
};
export const groupes = (f: FiliereId) => {
  const [g1, k1, k2] = par(f, [[80, 48, 54], [50, 35, 60], [60, 48, 91], [40, 30, 80], [80, 60, 72]]);
  return { g1, g2: 200 - g1, k1, k2, t: k1 + k2, Z: CONTEXTES[f].croise };
};
/** deux groupes de tailles différentes : noms, ce que l'on compte, titres des lignes et des colonnes */
export const nomsGroupes = (f: FiliereId) =>
  par<[string, string, string, string, string, string, string]>(f, [
    ['pannes électriques', 'pannes mécaniques', 'sont réparées en moins d’une heure', 'Électrique', 'Mécanique', 'Moins de 1 h', '1 h ou plus'],
    ['clients avec un compte', 'clients sans compte', 'ont acheté en promotion', 'Compte', 'Sans compte', 'Promotion', 'Plein tarif'],
    ['commandes en ligne', 'commandes par téléphone', 'sont livrées à temps', 'En ligne', 'Téléphone', 'À temps', 'En retard'],
    ['clients avec dîner', 'clients sans dîner', 'sont en séjour d’affaires', 'Dîner', 'Sans dîner', 'Affaires', 'Loisirs'],
    ['personnes de moins de 65 ans', 'personnes de 65 ans ou plus', 'reçoivent le vaccin contre la grippe', 'Moins de 65 ans', '65 ans ou plus', 'Grippe', 'Autre']
  ]);
export const deux = (f: FiliereId) => {
  const [pA, qA, qn] = par(f, [[60, 5, 10], [60, 25, 10], [70, 4, 10], [60, 50, 30], [70, 5, 20]]), A = pA * 10, i = (A * qA) / 100, j = ((1000 - A) * qn) / 100;
  return { pA: pA / 100, qA: qA / 100, qn: qn / 100, A, i, j, t: i + j, Z: CONTEXTES[f].arbre, phrase: CONTEXTES[f].arbre.donnees(pA, qA, qn) };
};
const AB = (z: ReturnType<typeof deux>) => `On note A : « ${z.Z.A} » et B : « ${z.Z.B} ».`;
const NOMS = { n1: ['A', '¬A'] as [string, string], n2: ['B', '¬B', 'B', '¬B'] as [string, string, string, string] };
export const dessin = (z: ReturnType<typeof deux>, g: number[] = []) => {
  const nb = '<tspan text-decoration="overline">B</tspan>', na = '<tspan text-decoration="overline">A</tspan>';
  return arbP(['A', na], [nf(z.pA), nf(v4(1 - z.pA))], ['B', nb, 'B', nb], [nf(z.qA), nf(v4(1 - z.qA)), nf(z.qn), nf(v4(1 - z.qn))], { g });
};
/** une lettre (ou un texte très court) par choix d'une étape */
const lettres = (T: string[]): string[] => {
  const seul = (L: string[]) => new Set(L).size === L.length;
  if (T.every((t) => t.length <= 2)) return T;
  const a = T.map((t) => t[0].toUpperCase()), b = T.map((t) => t.split(' ').pop()![0].toUpperCase()), c = T.map((t) => t.split(' ')[0]);
  return seul(a) ? a : seul(b) ? b : c;
};
export const choix = (f: FiliereId) => {
  const z = CONTEXTES[f].choix, E = z.etapes.map(([t, v]) => ({ t, v, l: lettres(v) }));
  return { z, E, n: E.map((e) => e.v.length) };
};
export const legende = (E: { v: string[]; l: string[] }[]) => E.map((e) => e.v.map((t, k) => (e.l[k] === t ? t : `${e.l[k]} : ${t}`)).join(', ')).join(' ; ');

export const SEQUENCES: Record<string, Activite> = {
  /* ===== Suites ===== */
  'ss1:0': (_c, f) => {
    const [s, V, u] = liste(f), m = Math.max(...V), j = V.indexOf(m) + 1;
    return {
      t: 'Un relevé jour après jour', s: `${s}.`,
      f: tab([['Jour', [1, 2, 3, 4, 5]], ['Nombre', V]]),
      q: [
        X('Lire le relevé, puis compléter.', (h) => [`Le nombre noté le jour 2 est ${h(V[1])}.`, `Le nombre ${m} est noté le jour ${h(j)}.`], `Le jour 2, on lit ${V[1]}. Le nombre ${m} est écrit sous le jour ${j}.`, 'Chercher la bonne colonne du tableau.'),
        X('Écrire les cinq nombres dans l’ordre des jours.', (h) => [V.map((v) => h(v)).join(' ; ')], V.join(' ; '), 'Recopier la ligne du bas, de gauche à droite.'),
        C('On range maintenant ces cinq nombres du plus petit au plus grand. Que ne peut-on plus savoir ?', `Le nombre ${/^a/.test(u) ? 'd’' : 'de '}${u} de chaque jour`, [`Le plus grand nombre ${/^a/.test(u) ? 'd’' : 'de '}${u}`, 'Le nombre de jours du relevé', `Le total des ${u}`], 'C’est la place du nombre qui indique le jour. Dans un autre ordre, on ne sait plus quel nombre va avec quel jour.', 'Regarder si la liste rangée permet encore de répondre.'),
        C(`Pourquoi le nombre ${V.find((v, k) => V.indexOf(v) !== k)} est-il écrit deux fois ?`, 'Il a été noté deux jours différents', ['Il a été recopié par erreur', 'C’est le nombre le plus important', 'C’est la moyenne de la liste'], 'La liste contient un nombre par jour : 5 nombres pour 5 jours, même si deux nombres sont égaux.', 'Lire les jours écrits au-dessus de ce nombre.')
      ]
    };
  },
  'ss1:1': (_c, f) => {
    const [t, s, a, b, u] = modele(f), V = (n: number) => a * n * n + b, A = a === 1 ? '' : `${a} × `, B = b ? ` + ${b}` : '', nom = par(f, ['modèle', 'présentoir', 'tableau', 'plateau', 'commande']), le = f === 'sanitaire' ? 'la' : 'le', cal = (n: number) => `${A}${n}²${B}`;
    return {
      t, s,
      q: [
        M(`Trouver ${le} ${nom} qui contient ${V(6)} ${u} en tout.`, [S(`${maj(nom)} _n`, 1, 8, 1, 2)], { h: 170, d: (n) => points(n, a, b), b: (n) => `${a === 1 ? '' : `${a} fois `}${n} rangées de ${n}${b ? `, plus ${b}` : ''} : <b>${V(n)} ${u}</b>` }, (n) => n === 6, `${cal(6)} = ${V(6)}`, 'Le total n’est pas le bon.'),
        X(`Calculer le nombre total ${de(u)} pour _n = 1, _n = 2 et _n = 3.`, (h) => [1, 2, 3].map((n) => `${maj(nom)} ${n} : ${cal(n)} = ${h(V(n))}`), [1, 2, 3].map((n) => `${cal(n)} = ${V(n)}`).join('<br>'), 'Calculer le carré en premier.'),
        C(`On note u~n le nombre total ${de(u)} pour ${le} ${nom} _n. Quelle égalité convient ?`, `u~n = ${a === 1 ? '' : a}_n²${B}`, [`u~n = ${a * 2}_n${B}`, `u~n = _n${B || ' + 3'}`, `u~n = ${a === 1 ? '' : a}_n² + ${b + 1}`], `Pour _n = 3 : ${cal(3)} = ${V(3)}`, 'Tester chaque égalité pour _n = 1, _n = 2 et _n = 3.'),
        N(`Calculer le nombre total ${de(u)} pour ${le} ${nom} 10.`, V(10), `${cal(10)} = ${V(10)}`, 'Remplacer _n par 10.')
      ]
    };
  },
  'ss1:2': (_c, f) => {
    const [s, V, yn, rang] = suivi(f), monte = V[4] > V[0], y1 = Math.ceil((Math.max(...V) + 4) / 10) * 10, w = monte ? 'augmentent' : 'diminuent';
    return {
      t: 'Un relevé en image', s,
      f: tab([[maj(rang), [1, 2, 3, 4, 5]], ['Valeur', V]]),
      q: [
        M(`Placer à la bonne hauteur le point qui manque, pour _n = 3.`, [S('Hauteur', 0, y1, 1, 0)], { h: 210, d: (h) => plan({ x1: 6, y1, px: 1, py: 10, xn: rang, yn }, (X_, Y_) => V.map((v, k) => (k === 2 ? '' : ci(X_(k + 1), Y_(v), 5, K[1]))).join('') + ln(X_(3), Y_(0), X_(3), Y_(h), K[2], 2, '5 4') + ci(X_(3), Y_(h), 7, K[2])), b: (h) => `Point (3 ; <b>${h}</b>)` }, (h) => h === V[2], `Pour _n = 3, le tableau donne ${V[2]}.`, 'Lire la valeur dans le tableau.'),
        X('Comparer chaque valeur à la précédente.', (h) => [1, 2, 3, 4].map((k) => `${V[k]} ${h.s(V[k] > V[k - 1] ? 'est plus grand que' : 'est plus petit que', ['est plus grand que', 'est plus petit que', 'est égal à'])} ${V[k - 1]}`), `Toutes les valeurs ${w}.`, 'Comparer les nombres deux par deux.'),
        C('Pourquoi ne relie-t-on pas les points ?', `Il n’existe pas de ${rang} numéro 2,5`, ['Les points ne sont pas alignés', 'Il n’y a pas assez de points', 'Les valeurs sont trop éloignées'], 'Les numéros sont des nombres entiers. Entre deux numéros, il n’y a pas de valeur.', 'Chercher ce que représenterait un point placé entre 2 et 3.'),
        C('Que peut-on dire de ce graphique, de gauche à droite ?', monte ? 'Les points montent' : 'Les points descendent', [monte ? 'Les points descendent' : 'Les points montent', 'Les points restent à la même hauteur', 'Les points montent, puis descendent'], `Les valeurs ${w}.`, 'Suivre les points de gauche à droite.')
      ]
    };
  },
  'ss2:0': (c) => {
    const z = regulier(c);
    return {
      t: 'Une progression régulière',
      s: `${z.phrase} On note u~n ${z.r.nom}${enU(z.uni)} pour ${z.le} _n.`,
      q: [
        M(`Avancer jusqu’à obtenir ${z.V(6)} ${z.uni}.`, [G(S(maj(z.rang), 1, 8, 1, 1), 'Revenir en arrière', `Avancer d’${z.r.le === 'la' ? 'une' : 'un'} ${z.rang}`)], objet(etapes({ nom: maj(z.rang), de: 1, a: 8, V: z.V, u: z.uni, seuil: { v: z.V(6), t: `${z.V(6)} ${z.uni}` } })), (x) => x === 6, `On a ajouté 5 fois ${z.d} : ${z.u} + 5 × ${z.d} = ${z.V(6)}`, 'La valeur affichée n’est pas la bonne.'),
        X('Calculer les trois valeurs suivantes.', (h) => [`u~1 = ${z.u}`, `u~2 = ${h(z.V(2))}`, `u~3 = ${h(z.V(3))}`, `u~4 = ${h(z.V(4))}`], `On ajoute ${z.d} à chaque fois.`, 'Partir de la première valeur.'),
        N(`De combien la valeur augmente-t-elle entre ${z.le} 8 et ${z.le} 9 ?`, z.d, 'L’augmentation est la même à chaque étape.', 'Il n’est pas nécessaire de calculer les deux valeurs.'),
        C('Comment écrire la règle avec les notations des suites ?', `u~[_n + 1] = u~n + ${z.d}`, [`u~[_n + 1] = u~n + ${z.u}`, `u~n = u~[_n + 1] + ${z.d}`, `u~[_n + 1] = ${z.d} × u~n`], `Pour obtenir le terme suivant, on ajoute ${z.d}.`, 'Le terme qui suit u~n est u~[_n + 1].')
      ]
    };
  },
  'ss2:1': (c) => {
    const z = regulier(c), a = z.u + 5, d = z.d + 2;
    return {
      t: `Aller directement à ${z.le} 10`.replace('à le ', 'au '),
      s: `${z.phrase} On veut connaître la valeur pour ${z.le} 10, sans calculer toutes les autres.`,
      q: [
        N(`Combien de fois ajoute-t-on ${z.d} entre ${z.le} 1 et ${z.le} 4 ?`, 3, 'De 1 à 2, de 2 à 3 et de 3 à 4 : 3 fois.', 'Compter les passages : de 1 à 2, puis de 2 à 3…'),
        X(`Calculer la valeur pour ${z.le} 10.`, (h) => [`On ajoute ${z.d} exactement ${h(9)} fois.`, `u~10 = ${z.u} + ${h(9)} × ${z.d} = ${h(z.V(10))}`], `${z.u} + 9 × ${z.d} = ${z.u} + ${9 * z.d} = ${z.V(10)}`, 'De 1 à 10, compter les passages : il y en a un de moins que 10.'),
        X(`Une autre progression régulière commence à ${a}. Sa sixième valeur est ${a + 5 * d}. Retrouver le nombre ajouté à chaque fois.`, (h) => [`Écart total : ${h(5 * d)}`, `Nombre de passages : ${h(5)}`, `Nombre ajouté : ${h(d)}`], `${a + 5 * d} − ${a} = ${5 * d}, puis {${5 * d}|5} = ${d}`, 'Diviser l’écart total par le nombre de passages.')
      ]
    };
  },
  'ss2:2': (c) => {
    const z = regulier(c), b = z.u - z.d, V = [1, 2, 3, 4, 5].map(z.V), pas = [5, 10, 20, 50].find((p) => z.V(6) / p <= 9)!, y1 = Math.ceil(z.V(6) / pas) * pas, w = z.V(5), e = z.d;
    return {
      t: 'Les points de la progression',
      s: `${z.phrase} Le graphique montre les cinq premières valeurs.`,
      f: nuage(V, `valeur${enU(z.uni)}`, z.rang, pas, y1),
      q: [
        X('Observer le graphique, puis compléter.', (h) => [`Les points sont ${h.s('alignés', ['alignés', 'sur une courbe', 'placés au hasard'])}.`, `D'un point au suivant, on monte de ${h(z.d)}.`], `On ajoute toujours ${z.d} : les points sont sur une même droite.`, 'Comparer la hauteur de deux points voisins.'),
        X(`Une autre progression donne ${w} ; ${w - e} ; ${w - 2 * e} ; ${w - 3 * e}. Compléter.`, (h) => [`Le nombre ajouté à chaque fois est ${h(-e)}.`, `Les valeurs ${h.s('diminuent', ['augmentent', 'diminuent', 'restent égales'])}.`], `${w - e} − ${w} = −${e}. Ajouter un nombre négatif fait diminuer la valeur.`, 'Soustraire la première valeur à la deuxième.'),
        X(`Pour ${z.le} _n, la valeur est u~n = ${z.u} + (_n − 1) × ${z.d}. Développer, puis réduire.`, (h) => [`u~n = ${h(z.d)}_n + ${h(b)}`], `${z.u} + ${z.d}_n − ${z.d} = ${z.d}_n ${signe(b)}`, `Multiplier _n et −1 par ${z.d}.`)
      ]
    };
  },
  'ss2:3': (c) => {
    const z = regulier(c), L = z.V(9) + Math.max(1, Math.floor(z.d / 2)), sol = 1 + (L - z.u) / z.d;
    return {
      t: 'Prévoir quand agir',
      s: `${z.phrase} Une décision sera prise dès que la valeur dépassera ${L}.`,
      q: [
        M(`Trouver ${z.r.le === 'la' ? 'la première' : 'le premier'} ${z.rang} où la valeur dépasse ${L} ${z.uni}.`, [G(S(maj(z.rang), 1, 12, 1, 1), 'Revenir en arrière', `Avancer d’${z.r.le === 'la' ? 'une' : 'un'} ${z.rang}`)], objet(etapes({ nom: maj(z.rang), de: 1, a: 12, V: z.V, u: z.uni, seuil: { v: L, t: `${L} ${z.uni}` } })), (x) => x === 10, `u~9 = ${z.V(9)} et u~10 = ${z.V(10)}`, 'Chercher la première colonne plus haute que la ligne en pointillés.'),
        X(`Retrouver ce résultat en résolvant l'équation ${z.u} + (_x − 1) × ${z.d} = ${L}. Arrondir au centième si besoin.`, (h) => [`(_x − 1) × ${z.d} = ${h(L - z.u)}`, `_x ${Math.abs(sol - rnd(sol, 2)) < 1e-9 ? '=' : '≈'} ${h(rnd(sol, 2), { tol: 0.011 })}`], `${L} − ${z.u} = ${L - z.u}, puis _x = 1 + {${L - z.u}|${z.d}} ${Math.abs(sol - rnd(sol, 2)) < 1e-9 ? '=' : '≈'} ${nf(rnd(sol, 2))}`, `Soustraire ${z.u}, puis diviser par ${z.d} et ajouter 1.`),
        C('Comment utiliser cette solution, qui n’est pas un nombre entier ?', 'Prendre le premier nombre entier plus grand', ['Prendre le nombre entier plus petit', 'Garder le nombre décimal', 'Multiplier la solution par 2'], `Pour ${z.le} 9, la valeur est ${z.V(9)} : c'est encore trop peu. Pour ${z.le} 10, elle est ${z.V(10)}.`, `Il n’existe pas de ${z.rang} numéro 9,5.`)
      ]
    };
  },
  'ss3:0': (c) => {
    const z = regulier(c), T = z.u + z.V(10), q4 = som([1, 2, 3, 4].map(z.V));
    return {
      t: 'Un total plus rapide à calculer',
      s: `${z.phrase} Pour ${z.le} 10, la valeur est ${z.V(10)}. On cherche le total des 10 premières valeurs.`,
      f: tab([[maj(z.rang), [1, 2, 3, 4, 5]], ['Valeur', [1, 2, 3, 4, 5].map(z.V)], [maj(z.rang), [6, 7, 8, 9, 10]], ['Valeur', [6, 7, 8, 9, 10].map(z.V)]]),
      q: [
        N('Commencer par calculer le total des 4 premières valeurs.', q4, `${[1, 2, 3, 4].map(z.V).join(' + ')} = ${q4}`, 'Lire les quatre premières valeurs du tableau.'),
        X('Associer les valeurs deux par deux : la première et la dernière, puis la deuxième et l’avant-dernière.', (h) => [`${z.V(1)} + ${z.V(10)} = ${h(T)}`, `${z.V(2)} + ${z.V(9)} = ${h(T)}`, `${z.V(3)} + ${z.V(8)} = ${h(T)}`], `Chaque paire donne ${T}.`, 'Additionner les deux valeurs de chaque paire.'),
        X('En déduire le total des 10 valeurs.', (h) => [`Nombre de paires : ${h(5)}`, `Total : ${h(5)} × ${T} = ${h(5 * T)}`], `{10|2} = 5, puis 5 × ${T} = ${nf(5 * T)}`, 'Avec 10 valeurs, compter le nombre de paires.')
      ]
    };
  },
  'ss3:1': (c) => {
    const z = regulier(c);
    return {
      t: 'Une valeur ou un total ?',
      s: `${z.phrase} On étudie les 10 premières valeurs.`,
      q: [
        Y('Relier chaque demande au calcul qui permet d’y répondre.', [[`La valeur pour ${z.le} 10 seulement`, `${z.u} + 9 × ${z.d}`], ['Le total des 10 premières valeurs', `{10 × (${z.u} + ${z.V(10)})|2}`], [`L’écart entre ${z.le} 1 et ${z.le} 10`, `9 × ${z.d}`]], `Pour ${z.le} 10, la valeur est ${z.V(10)}. Le total est ${nf(5 * (z.u + z.V(10)))}. L'écart est ${9 * z.d}.`, `Chercher si la demande porte sur ${z.r.le === 'la' ? 'une seule' : 'un seul'} ${z.rang} ou sur plusieurs.`),
        M(`Avancer jusqu’à ce que le total depuis le début atteigne ${som([1, 2, 3, 4, 5].map(z.V))} ${z.uni}.`, [G(S(maj(z.rang), 1, 7, 1, 1), 'Revenir en arrière', `Avancer d’${z.r.le === 'la' ? 'une' : 'un'} ${z.rang}`)], objet(etapes({ nom: maj(z.rang), de: 1, a: 7, V: z.V, u: z.uni, cumul: true, seuil: { v: som([1, 2, 3, 4, 5].map(z.V)), t: '' } })), (x) => x === 5, `${[1, 2, 3, 4, 5].map(z.V).join(' + ')} = ${som([1, 2, 3, 4, 5].map(z.V))}`, 'Le total affiché n’est pas le bon.')
      ]
    };
  },

  /* ===== Probabilités, Seconde ===== */
  'sq2a:0': (_c, f) => {
    const { n, a, b, z, L } = lot(f), w = OBJET(f);
    return {
      t: 'Prendre sans regarder', s: L.phrase(n, a, b),
      q: [
        N(`Calculer le nombre de ${L.noms[2]}.`, z, `${n} − ${a} − ${b} = ${z}`, 'Retirer du total les deux catégories connues.'),
        C(`Avant de prendre ${w.le}, que sait-on du résultat ?`, 'On connaît les trois résultats possibles, mais pas celui que l’on va obtenir', ['On connaît déjà le résultat', 'On ne connaît aucun des résultats possibles', `On obtiendra forcément ${/^bacs/.test(L.noms[0]) ? "l'un" : "l'une"} des ${L.noms[a > b ? 0 : 1]}`], `Le contenu est connu, mais ${w.le} est ${w.fem ? 'prise' : 'pris'} au hasard.`, 'Distinguer ce que l’on sait avant et après.'),
        Y('Relier chaque phrase à ce que l’on peut en dire.', [[`On obtient ${w.un}`, 'C’est sûr'], [maj(L.evt[0]), 'C’est possible, mais pas sûr'], [`On obtient deux ${w.s} à la fois`, 'C’est impossible']], `On prend ${w.fem ? 'une seule' : 'un seul'} ${w.n}, au hasard.`, `Imaginer toutes les façons de prendre ${w.un}.`),
        C(`On remet ${w.le} à sa place, puis on recommence. Que peut-on dire du second résultat ?`, 'Il peut être identique au premier ou différent', ['Il est forcément identique au premier', 'Il est forcément différent du premier', 'Il a moins de chances d’être identique au premier'], 'Après la remise, le lot est le même qu’au départ. Le hasard n’a pas de mémoire.', 'Comparer le contenu du lot avant chaque tirage.')
      ]
    };
  },
  'sq2a:1': (_c, f) => {
    const { n, a, b, z, L } = lot(f), m = Math.max(a, b, z), i = [a, b, z].indexOf(m), w = Math.floor(n / 2) === n / 2 ? n / 2 : n / 5, o = OBJET(f);
    return {
      t: 'Mesurer ses chances', s: `${L.phrase(n, a, b)} Chaque ${o.n} a la même chance d’être ${o.fem ? 'prise' : 'pris'}.`,
      q: [
        C('Quelle catégorie a le plus de chances de sortir ?', maj(L.noms[i]), [...L.noms.filter((_, k) => k !== i).map(maj), 'Les trois catégories ont la même chance'], `Il y a ${a} ${L.noms[0]}, ${b} ${L.noms[1]} et ${z} ${L.noms[2]}.`, 'Comparer les trois nombres.'),
        X(`Mesurer les chances d'obtenir ${/^bacs/.test(L.noms[0]) ? "l'un" : "l'une"} des ${L.noms[0]}.`, (h) => [`${L.noms[0].charAt(0).toUpperCase() + L.noms[0].slice(1)} : ${h(a)} sur ${h(n)}`, `{${a}|${n}} = ${h(v4(a / n))}`], `{${a}|${n}} = ${nf(a / n)}, soit ${nf(v4(a / n) * 100)} %`, 'Diviser le nombre d’objets qui conviennent par le nombre total.'),
        M(`Sans changer le total de ${n}, régler le nombre de ${L.noms[0]} pour avoir ${w === n / 2 ? '1 chance sur 2' : '1 chance sur 5'} d’en prendre ${o.fem ? 'une' : 'un'} au hasard.`, [G(S(maj(L.noms[0]), 0, n, 1, a), `En retirer ${o.fem ? 'une' : 'un'}`, `En ajouter ${o.fem ? 'une' : 'un'}`)], objet(lotObjets(n)), (x) => x === w, `{${w}|${n}} = ${nf(w / n)}`, w === n / 2 ? 'Chercher la moitié du total.' : 'Chercher un cinquième du total.')
      ]
    };
  },
  'sq2a:2': (_c, f) => {
    const { n, a, b, L } = lot(f), w = OBJET(f);
    return {
      t: 'Et si cela ne se produit pas ?', s: `${L.phrase(n, a, b)} On note A l’événement « ${L.evt[0]} ».`,
      q: [
        X('Compter, puis compléter.', (h) => [`${maj(w.s)} qui réalisent A : ${h(a)}`, `${maj(w.s)} qui ne réalisent pas A : ${h(n - a)}`], `${n} − ${a} = ${n - a}`, `Retirer du total les ${w.s} qui réalisent A.`),
        X('Calculer les deux probabilités sous forme décimale.', (h) => [`A se produit : ${h(v4(a / n))}`, `A ne se produit pas : ${h(v4(1 - a / n))}`], `{${a}|${n}} = ${nf(a / n)} et {${n - a}|${n}} = ${nf(1 - a / n)}`, `Diviser chaque nombre par ${n}.`),
        N('Additionner ces deux probabilités.', 1, `${nf(a / n)} + ${nf(1 - a / n)} = 1`, 'Utiliser les deux résultats précédents.')
      ]
    };
  },
  'sq2b:0': (_c, f) => {
    const { p, k, G, E } = essais(f), F = G.map((g) => v4(g / 50));
    return {
      t: 'Cinq relevés, cinq résultats',
      s: `La probabilité ${que(E.evt)} est estimée à ${nf(p)}. On fait cinq relevés dans les mêmes conditions. Chaque relevé porte sur 50 ${E.unite}.`,
      f: croise([E.compte], G.map((g, i) => [`Relevé ${i + 1}`, g]), ''),
      q: [
        C(`Que signifie une probabilité de ${nf(p)} ?`, `Cela se produit en moyenne ${nf(v4(p * 100))} fois sur 100`, [`Cela se produit exactement ${nf(v4(p * 100))} fois sur 100`, `Cela se produit en moyenne ${nf(v4(p * 1000))} fois sur 100`, 'Cela ne se produit jamais'], `${nf(p)} = {${nf(v4(p * 100))}|100}. C'est une moyenne, pas une certitude.`, 'Écrire la probabilité avec un dénominateur égal à 100.'),
        N(`Combien ${de(E.compte.toLowerCase())} peut-on attendre en moyenne sur 50 ${E.unite} ?`, k, `${nf(p)} × 50 = ${k}`, 'Multiplier la probabilité par le nombre d’observations.'),
        X('Calculer la fréquence de chaque relevé.', (h) => F.map((v, i) => `Relevé ${i + 1} : ${h(v)}`), G.map((g, i) => `{${g}|50} = ${nf(F[i])}`).join('<br>'), 'Diviser chaque nombre par 50.'),
        C('Les conditions sont les mêmes pour les cinq relevés. Que remarque-t-on ?', 'Les fréquences changent, à cause du hasard', ['Les fréquences sont toutes égales', `Les fréquences sont toutes plus grandes que ${nf(p)}`, 'Les fréquences augmentent à chaque relevé'], 'Le hasard donne des résultats différents, même quand rien ne change.', 'Comparer les cinq fréquences.'),
        N('Calculer l’écart entre la plus grande et la plus petite fréquence.', v4(F[4] - F[0]), `${nf(F[4])} − ${nf(F[0])} = ${nf(F[4] - F[0])}`, 'Soustraire la plus petite fréquence à la plus grande.')
      ]
    };
  },
  'sq2b:1': (_c, f) => {
    const { p, E } = essais(f), g = (n: number) => p + (p * 0.75 * Math.cos(n / 55) * 7) / Math.sqrt(n + 48), y1 = rnd(Math.ceil(p * 20) / 10, 1);
    return {
      t: 'De plus en plus d’observations',
      s: `On simule un très grand nombre ${de(E.unite)} avec un ordinateur, pour la même probabilité de ${nf(p)}. Le graphique donne la fréquence obtenue depuis le début.`,
      q: [
        M(`Augmenter le nombre d'observations jusqu'à 2 000.`, [S(maj(E.unite), 100, 2000, 100, 100)], { h: 210, d: (n) => plan({ x1: 2000, y1, px: 500, py: y1 / 4, xn: E.unite, yn: 'fréquence' }, (X_, Y_) => ln(X_(0), Y_(p), X_(2000), Y_(p), K[2], 2, '6 5') + trait(X_, Y_, ech(g, 1, n, 160), K[1], 2.5)), b: (n) => `Après <b>${nf(n)}</b> observations : fréquence <b>${nf(rnd(g(n), 3))}</b>` }, (n) => n === 2000, 'La courbe reste maintenant très près de la ligne en pointillés.', 'Continuer jusqu’à 2 000.'),
        C('Comment la courbe évolue-t-elle quand le nombre d’observations augmente ?', `Elle se rapproche de ${nf(p)} et varie de moins en moins`, ['Elle augmente sans s’arrêter', 'Elle se rapproche de 0', 'Elle varie de plus en plus'], 'Au début, la courbe bouge beaucoup. Ensuite, elle reste proche de la ligne en pointillés.', 'Comparer le début et la fin de la courbe.'),
        C('On ne connaît pas une probabilité. Quel relevé donne la meilleure idée de sa valeur ?', `Un relevé de 5 000 ${E.unite}`, [`Un relevé de 50 ${E.unite}`, `Un relevé de 500 ${E.unite}`, 'Le relevé qui donne la plus grande fréquence'], 'Plus le relevé est grand, moins la fréquence varie.', 'Utiliser la réponse précédente.')
      ]
    };
  },
  'sq2b:2': (_c, f) => {
    const { p, E } = essais(f), a = Math.max(1, Math.round(20 * p * 1.6)), b = Math.round(2000 * p * 1.6);
    return {
      t: 'Faut-il s’inquiéter ?',
      s: `La probabilité ${que(E.evt)} est normalement de ${nf(p)}. Un premier relevé de 20 ${E.unite} donne ${a} ${E.compte.toLowerCase()}. Un second relevé de 2 000 ${E.unite} donne ${nf(b)} ${E.compte.toLowerCase()}.`,
      q: [
        X('Calculer les deux fréquences.', (h) => [`Premier relevé : ${h(v4(a / 20))}`, `Second relevé : ${h(v4(b / 2000))}`], `{${a}|20} = ${nf(a / 20)} et {${nf(b)}|2 000} = ${nf(v4(b / 2000))}`, `Diviser par le nombre ${de(E.unite)} du relevé.`),
        C('Que peut-on dire du premier relevé ?', 'Il ne prouve rien, car 20 observations, c’est trop peu', ['Il prouve que quelque chose a changé', `Il est faux, car la fréquence devrait être exactement ${nf(p)}`, 'Il prouve que la probabilité a diminué'], 'Avec peu d’observations, un écart important peut venir du hasard.', 'Penser au début de la courbe, qui bouge beaucoup.'),
        C('Que peut-on dire du second relevé ?', 'L’écart est suspect : il faut chercher une cause', ['L’écart vient forcément du hasard', 'L’écart est normal, car 2 000 est un grand nombre', 'On ne peut rien dire sans un troisième relevé'], `Avec 2 000 observations, la fréquence devrait être très proche de ${nf(p)}.`, 'Penser à la fin de la courbe, qui varie très peu.')
      ]
    };
  },
  'sq2c:0': (_c, f) => {
    const { z, E, n } = choix(f), T = n[0] * n[1];
    return {
      t: 'Compter toutes les possibilités',
      s: `${z.intro} Il faut choisir ${E[0].t} (${E[0].v.join(', ')}) et ${E[1].t} (${E[1].v.join(', ')}). Un client indécis laisse le logiciel choisir au hasard. Toutes les possibilités ont la même chance.`.replace('Un client indécis laisse le logiciel choisir', f === 'gestion' || f === 'sanitaire' ? 'Pour tester le logiciel, on le laisse choisir' : 'Un client indécis laisse le logiciel choisir'),
      f: croise(E[1].l, E[0].l.map((a) => [a, ...E[1].l.map((b) => `${a} ; ${b}`)]), ''),
      q: [
        X('Compter les possibilités à l’aide du tableau.', (h) => [`Nombre de lignes de résultats : ${h(n[0])}`, `Nombre de colonnes de résultats : ${h(n[1])}`, `Nombre total de possibilités : ${h(T)}`], `${n[0]} × ${n[1]} = ${T}`, 'Chaque case représente une possibilité.'),
        N(`Combien de possibilités contiennent le choix « ${E[1].v[0]} » ?`, n[0], `Il y en a une par ligne : ${n[0]}.`, 'Repérer la bonne colonne.'),
        X(`Calculer la probabilité d'obtenir « ${E[0].v[0]} » et « ${E[1].v[0]} ».`, (h) => [`{${h(1)}|${h(T)}}`], `Une seule case convient, sur ${T} cases.`, 'Compter les cases qui conviennent, puis toutes les cases.')
      ]
    };
  },
  'sq2c:1': (_c, f) => {
    const { z, E, n } = choix(f), T = n[0] * n[1] * n[2];
    return {
      t: 'Un choix de plus',
      s: `${z.intro} Il y a maintenant trois choix : ${E.map((e) => `${e.t} (${e.v.join(', ')})`).join(' ; ')}. Le choix est fait au hasard et toutes les possibilités ont la même chance.`,
      // les mots longs passent devant les branches, avec un contour blanc
      f: `<div class="mots-devant">${devant(arbD(E.map((e) => () => e.l)))}</div>` + `<p>${legende(E).replace(/ (mm|mL)\b/g, '\u00a0$1')}</p>`,
      q: [
        C('Pourquoi le tableau précédent ne suffit-il plus ?', 'Il a seulement deux entrées, et il y a trois choix', ['Il y a trop de lignes', 'Les possibilités n’ont plus la même chance', 'Il faudrait écrire des nombres décimaux'], 'Un choix se place en ligne, un autre en colonne. Il ne reste pas de place pour le troisième.', 'Compter les choix à faire.'),
        X('Suivre le schéma de gauche à droite, puis compter.', (h) => [`Branches au départ : ${h(n[0])}`, `Branches après chaque premier choix : ${h(n[1])}`, `Trajets complets : ${h(T)}`], `${n[0]} × ${n[1]} × ${n[2]} = ${T}`, 'Chaque trajet complet, de gauche à droite, donne une possibilité.'),
        X(`Calculer la probabilité que le premier choix soit « ${E[0].v[0]} ».`, (h) => [`Trajets qui conviennent : ${h(n[1] * n[2])}`, `Probabilité : {${h(n[1] * n[2])}|${h(T)}}`], `${n[1]} × ${n[2]} = ${n[1] * n[2]} trajets commencent par ce choix, sur ${T}.`, 'Compter les trajets qui partent de la première branche.')
      ]
    };
  },

  /* ===== Probabilités, Première ===== */
  'sq1a:0': (_c, f) => {
    const { V, L } = loi(f), w = CAS_LOI(f);
    return {
      t: 'Quatre résultats possibles', s: `${L.intro} On étudie 200 ${w.s}. On choisit ${w.un} au hasard.`,
      f: croise(L.issues, [['Nombre', ...V]], L.titre),
      q: [
        X('Calculer la probabilité de chaque résultat.', (h) => L.issues.map((t, k) => `${t} : ${h(v4(V[k] / 200))}`), V.map((v) => `{${v}|200} = ${nf(v / 200)}`).join('<br>'), 'Diviser chaque nombre par 200.'),
        C('Ces quatre résultats ont-ils la même chance ?', `Ils n’ont pas la même chance, car les nombres ${w.des} sont différents`, ['Ils ont la même chance, car il y a quatre colonnes', 'Ils ont la même chance, car le choix est fait au hasard', 'On ne peut pas comparer leurs chances'], 'Plus un résultat est fréquent, plus sa probabilité est grande.', 'Comparer les quatre probabilités.'),
        N('Additionner les quatre probabilités.', 1, `${V.map((v) => nf(v / 200)).join(' + ')} = 1`, `Chaque ${w.n} est dans une seule colonne.`),
        N(`Les ${w.s} sont numéroté${w.e}s de 1 à 200. Calculer la probabilité de choisir ${w.le} numéro 1.`, 0.005, `Il y a 200 ${w.s}, avec la même chance : {1|200} = 0,005`, `Chaque ${w.n} a une chance sur 200 d’être ${w.fem ? 'choisie' : 'choisi'}.`)
      ]
    };
  },
  'sq1a:1': (_c, f) => {
    const { V, L } = loi(f), a = V[2] + V[3], w = CAS_LOI(f), I = L.issues.map((t) => t.toLowerCase());
    return {
      t: 'Regrouper deux résultats', s: `${L.intro} On choisit ${w.un} au hasard parmi 200. On note E l’événement « le résultat est : ${I[2]} ou ${I[3]} ».`,
      f: croise(L.issues, [['Nombre', ...V], ['Probabilité', ...V.map((v) => nf(v / 200))]], L.titre),
      q: [
        N(`Combien ${w.des} réalisent l’événement E ?`, a, `${V[2]} + ${V[3]} = ${a}`, 'Lire les deux dernières colonnes.'),
        X('Calculer P(E) de deux façons.', (h) => [`Avec les nombres ${w.des} : {${h(a)}|200} = ${h(v4(a / 200))}`, `Avec les probabilités : ${h(v4(V[2] / 200))} + ${h(v4(V[3] / 200))} = ${h(v4(a / 200))}`], `{${a}|200} = ${nf(a / 200)} et ${nf(V[2] / 200)} + ${nf(V[3] / 200)} = ${nf(v4(a / 200))}`, 'Les deux calculs donnent le même résultat.'),
        N(`Calculer la probabilité de l’événement « le résultat est : ${I[0]}, ${I[1]} ou ${I[2]} ».`, v4(1 - V[3] / 200), `${nf(V[0] / 200)} + ${nf(V[1] / 200)} + ${nf(V[2] / 200)} = ${nf(v4(1 - V[3] / 200))}`, 'Additionner trois probabilités.')
      ]
    };
  },
  'sq1a:2': (_c, f) => {
    const { V, L } = loi(f), p = V[0] / 200, w = CAS_LOI(f);
    return {
      t: 'Tout sauf le premier', s: `${L.intro} On choisit ${w.un} au hasard parmi 200. On note E l’événement « le résultat est : ${L.issues[0].toLowerCase()} ».`,
      f: croise(L.issues, [['Probabilité', ...V.map((v) => nf(v / 200))]], L.titre),
      q: [
        N('Calculer la probabilité que E ne se produise pas, en additionnant trois probabilités.', v4(1 - p), `${nf(V[1] / 200)} + ${nf(V[2] / 200)} + ${nf(V[3] / 200)} = ${nf(v4(1 - p))}`, 'Additionner les probabilités des trois autres résultats.'),
        X('Comparer avec la probabilité de E.', (h) => [`P(E) = ${h(v4(p))}`, `${nf(p)} + ${nf(v4(1 - p))} = ${h(1)}`], 'E se produit, ou bien E ne se produit pas : la somme est égale à 1.', 'Lire P(E) dans le tableau.'),
        C('Quel calcul plus court donne la probabilité que E ne se produise pas ?', `1 − ${nf(p)}`, [`1 + ${nf(p)}`, `${nf(p)} − 1`, `1 − ${nf(v4(1 - p))}`], `1 − ${nf(p)} = ${nf(v4(1 - p))}`, 'Utiliser la somme des deux probabilités.')
      ]
    };
  },
  'sq1b:0': (_c, f) => {
    const { a, b, i, n, u, Z } = combi(f), w = CAS(f);
    return {
      t: 'Un total trop rapide',
      s: `${Z.intro(n)} On note A : « ${Z.A} » et B : « ${Z.B} ». ${a} ${w.s} réalisent A. ${b} ${w.s} réalisent B. ${i} ${w.s} réalisent à la fois A et B. Pour compter ${w.fem ? 'celles' : 'ceux'} qui réalisent au moins un des deux événements, une personne calcule ${a} + ${b}.`,
      q: [
        N('Effectuer le calcul de cette personne.', a + b, `${a} + ${b} = ${a + b}`, 'Additionner les deux nombres.'),
        C('D’où vient son erreur ?', `Les ${i} ${w.s} qui réalisent A et B sont compté${w.e}s deux fois`, [`Les ${i} ${w.s} qui réalisent A et B sont oublié${w.e}s`, `Les ${w.s} qui ne réalisent ni A ni B sont compté${w.e}s`, 'Elle devait multiplier les deux nombres'], `Ces ${i} ${w.s} sont à la fois dans les ${a} et dans les ${b}.`, `Chercher où sont les ${i} ${w.s} en commun.`),
        X('Compléter le tableau.', (h) => [croise(['B', '¬B', 'Total'], [['A', h(i), h(a - i), a], ['¬A', h(b - i), h(n - u), n - a], ['Total', b, n - b, n]], '')], `A et ¬B : ${a} − ${i} = ${a - i}<br>¬A et B : ${b} − ${i} = ${b - i}<br>¬A et ¬B : ${n - a} − ${b - i} = ${n - u}`, 'Commencer par la case où A et B sont réalisés.'),
        N(`Combien ${w.des} réalisent au moins un des deux événements ?`, u, `${i} + ${a - i} + ${b - i} = ${u}`, 'Additionner trois cases du tableau.')
      ]
    };
  },
  'sq1b:1': (_c, f) => {
    const { a, b, i, n, u, Z } = combi(f), w = CAS(f);
    return {
      t: 'Le même calcul avec des probabilités',
      s: `${Z.intro(n)} On choisit ${w.un} au hasard. On note A : « ${Z.A} » et B : « ${Z.B} ».`,
      f: croise(['B', '¬B', 'Total'], [['A', i, a - i, a], ['¬A', b - i, n - u, n - a], ['Total', b, n - b, n]], ''),
      q: [
        X('Calculer ces trois probabilités à l’aide du tableau.', (h) => [`P(A) = ${h(v4(a / n))}`, `P(B) = ${h(v4(b / n))}`, `P(A ∩ B) = ${h(v4(i / n))}`], `{${a}|${n}} = ${nf(a / n)} ; {${b}|${n}} = ${nf(b / n)} ; {${i}|${n}} = ${nf(i / n)}`, `Diviser chaque nombre par ${n}.`),
        X(`Calculer P(A ∪ B) en comptant les ${w.s} qui réalisent A ou B.`, (h) => [`Nombre ${w.des} : ${h(u)}`, `P(A ∪ B) = ${h(v4(u / n))}`], `${i} + ${a - i} + ${b - i} = ${u}, puis {${u}|${n}} = ${nf(u / n)}`, 'Additionner les trois cases où A ou B est réalisé.'),
        C('Quel calcul relie ces quatre probabilités ?', `${nf(a / n)} + ${nf(b / n)} − ${nf(i / n)}`, [`${nf(a / n)} + ${nf(b / n)}`, `${nf(a / n)} + ${nf(b / n)} + ${nf(i / n)}`, `${nf(a / n)} × ${nf(b / n)}`], `${nf(a / n)} + ${nf(b / n)} − ${nf(i / n)} = ${nf(u / n)} : on retire une fois la partie comptée deux fois.`, 'Chercher le calcul qui donne P(A ∪ B).')
      ]
    };
  },
  'sq1b:2': (_c, f) => {
    const { V, L } = loi(f), w = CAS_LOI(f);
    return {
      t: 'Jamais les deux à la fois', s: `${L.intro} On choisit ${w.un} au hasard parmi 200. E : « le résultat est : ${L.issues[0].toLowerCase()} ». F : « le résultat est : ${L.issues[1].toLowerCase()} ».`,
      f: croise(L.issues, [['Nombre', ...V]], L.titre),
      q: [
        C('Que peut-on dire des événements E et F ?', 'Ils ne peuvent pas se produire en même temps', ['Ils se produisent toujours en même temps', 'L’un des deux se produit toujours', 'Ils ont forcément la même probabilité'], `Chaque ${w.n} est dans une seule colonne du tableau.`, `Chercher ${w.un} qui serait dans les deux colonnes.`),
        N('Quelle est la probabilité de E ∩ F ?', 0, `${w.fem ? 'Aucune' : 'Aucun'} ${w.n} ne réalise E et F à la fois.`, `Compter les ${w.s} qui réalisent à la fois E et F.`),
        N('Calculer la probabilité de E ∪ F.', v4((V[0] + V[1]) / 200), `${nf(V[0] / 200)} + ${nf(V[1] / 200)} = ${nf(v4((V[0] + V[1]) / 200))}`, 'Il n’y a pas de partie commune à retirer.')
      ]
    };
  },
  'sq1c:0': (_c, f) => {
    const { g1, g2, k1, k2, t, Z } = groupes(f), w = CAS(f);
    const [G1, G2, verbe, L1, L2, C1, C2] = nomsGroupes(f);
    return {
      t: 'Comparer deux groupes de tailles différentes',
      s: `${Z.intro(200)} Premier groupe : ${g1} ${G1}. ${k1} d’entre ${w.fem ? 'elles' : 'eux'} ${verbe}. Second groupe : ${g2} ${G2}. ${k2} d’entre ${w.fem ? 'elles' : 'eux'} ${verbe}. Une personne conclut : « ${k2} est plus grand que ${k1}, donc c’est plus fréquent dans le second groupe. »`,
      q: [
        X('Compléter le tableau.', (h) => [croise([C1, C2, 'Total'], [[L1, h(k1), h(g1 - k1), g1], [L2, h(k2), h(g2 - k2), g2], ['Total', h(t), h(200 - t), 200]], '')], `${g1} − ${k1} = ${g1 - k1} et ${g2} − ${k2} = ${g2 - k2}<br>${k1} + ${k2} = ${t}`, 'Placer d’abord les deux nombres de l’énoncé dans la première colonne.'),
        X('Dans chaque groupe, calculer la fréquence qui correspond à la première colonne.', (h) => [`${L1} : {${k1}|${g1}} = ${h(v4(k1 / g1))}`, `${L2} : {${k2}|${g2}} = ${h(v4(k2 / g2))}`], `{${k1}|${g1}} = ${nf(k1 / g1)} et {${k2}|${g2}} = ${nf(k2 / g2)}`, 'Diviser par la taille du groupe, et non par 200.'),
        C('Que peut-on répondre à cette personne ?', `C’est plus fréquent dans le premier groupe, qui est pourtant plus petit`, ['Elle a raison : il suffit de comparer les deux nombres', 'C’est aussi fréquent dans les deux groupes', 'On ne peut pas comparer deux groupes de tailles différentes'], `${nf(k1 / g1)} est plus grand que ${nf(k2 / g2)}.`, 'Comparer les deux fréquences.')
      ]
    };
  },
  'sq1c:1': (_c, f) => {
    const { g1, g2, k1, k2, t, Z } = groupes(f), w = CAS(f);
    return {
      t: 'Une information de plus',
      s: `${Z.intro(200)} On choisit ${w.un} au hasard. On note A : « ${Z.A} » et B : « ${Z.B} ». On apprend que A est réalisé.`,
      f: croise(['B', '¬B', 'Total'], [['A', k1, g1 - k1, g1], ['¬A', k2, g2 - k2, g2], ['Total', t, 200 - t, 200]], ''),
      q: [
        N(`Parmi combien ${w.des} faut-il chercher maintenant ?`, g1, `A est réalisé : on regarde seulement la première ligne, avec ${g1} ${w.s}.`, 'Repérer la ligne qui correspond à l’information reçue.'),
        N('Calculer la probabilité que B soit aussi réalisé.', v4(k1 / g1), `{${k1}|${g1}} = ${nf(k1 / g1)}`, `Diviser par le nombre ${w.des} qui réalisent A.`),
        X('Retrouver ce résultat avec les probabilités.', (h) => [`P(A ∩ B) = ${h(v4(k1 / 200))}`, `P(A) = ${h(v4(g1 / 200))}`, `{${nf(k1 / 200)}|${nf(g1 / 200)}} = ${h(v4(k1 / g1))}`], `{${k1}|200} = ${nf(k1 / 200)} et {${g1}|200} = ${nf(g1 / 200)}. Le quotient est ${nf(k1 / g1)}.`, 'Calculer les deux probabilités à partir du tableau, puis les diviser.')
      ]
    };
  },
  'sq1c:2': (_c, f) => {
    const { g1, g2, k1, k2, t, Z } = groupes(f), p = k1 / t, e = Math.abs(p - rnd(p, 2)) < 1e-9 ? '=' : '≈', w = CAS(f);
    return {
      t: 'Dans quel sens lire le tableau ?',
      s: `${Z.intro(200)} On note A : « ${Z.A} » et B : « ${Z.B} ». On choisit ${w.un} au hasard.`,
      f: croise(['B', '¬B', 'Total'], [['A', k1, g1 - k1, g1], ['¬A', k2, g2 - k2, g2], ['Total', t, 200 - t, 200]], ''),
      q: [
        X('Repérer le groupe étudié, puis calculer P[A](B).', (h) => [`On sait que ${h.s('A', ['A', 'B', 'A ∩ B'])} est réalisé : ${h(g1)} ${w.s}.`, `P[A](B) = ${h(v4(k1 / g1))}`], `{${k1}|${g1}} = ${nf(k1 / g1)}`, 'L’événement écrit en petit est celui que l’on connaît.'),
        X('Faire la même chose pour P[B](A). Arrondir au centième si besoin.', (h) => [`On sait que ${h.s('B', ['A', 'B', 'A ∩ B'])} est réalisé : ${h(t)} ${w.s}.`, `P[B](A) ${e} ${h(rnd(p, 2), { tol: 0.006 })}`], `{${k1}|${t}} ${e} ${nf(rnd(p, 2))}`, 'Lire le total de la colonne B.'),
        C('Pourquoi les deux résultats sont-ils différents ?', 'On ne divise pas par le même nombre', [`On ne compte pas les mêmes ${w.s} en commun`, 'L’un des deux calculs est faux', 'A et B ne se produisent jamais ensemble'], `Les ${k1} ${w.s} en commun sont les mêmes, mais on divise par ${g1} ou par ${t}.`, 'Comparer les deux fractions.')
      ]
    };
  },

  /* ===== Probabilités, Terminale ===== */
  'sqTa:0': (_c, f) => {
    const z = deux(f), w = CAS_ARBRE(f), { A, i, j, t } = z, spec: ArbreSpec = { ...NOMS, p1: [nf(z.pA), null], p2: [nf(z.qA), null, nf(z.qn), null] };
    const branches: BlocQuestion = {
      q: arbre('Trouver les trois probabilités manquantes.', spec, [{ a: v4(1 - z.pA) }, { a: v4(1 - z.qA) }, { a: v4(1 - z.qn) }], `1 − ${nf(z.pA)} = ${nf(v4(1 - z.pA))}<br>1 − ${nf(z.qA)} = ${nf(v4(1 - z.qA))}<br>1 − ${nf(z.qn)} = ${nf(v4(1 - z.qn))}`),
      a: ['Deux branches qui partent du même point représentent un événement et son contraire.']
    };
    return {
      t: 'Du tableau au schéma', s: `${z.Z.intro} ${z.phrase} On étudie 1 000 ${w.s}. ${AB(z)}`,
      q: [
        X('Compléter le tableau croisé.', (h) => [croise(['B', '¬B', 'Total'], [['A', h(i), h(A - i), A], ['¬A', h(j), h(1000 - A - j), 1000 - A], ['Total', h(t), h(1000 - t), nf(1000)]], '')], `${A} × ${nf(z.qA)} = ${i}<br>${1000 - A} × ${nf(z.qn)} = ${j}<br>${i} + ${j} = ${t}`, 'Calculer d’abord chaque pourcentage de la ligne correspondante.'),
        X(`On choisit ${w.un} au hasard. Calculer ces probabilités.`, (h) => [`P(A) = ${h(z.pA)}`, `P[A](B) = ${h(z.qA)}`, `P[¬A](B) = ${h(z.qn)}`], `{${A}|1 000} = ${nf(z.pA)} ; {${i}|${A}} = ${nf(z.qA)} ; {${j}|${1000 - A}} = ${nf(z.qn)}`, 'Pour une probabilité sachant A, diviser par le total de la ligne A.'),
        branches
      ]
    };
  },
  'sqTa:1': (_c, f) => {
    const z = deux(f), p = v4(z.pA * z.qA), w = CAS_ARBRE(f);
    return {
      t: 'Suivre un trajet', s: `${z.Z.intro} ${z.phrase} ${AB(z)} Sur 1 000 ${w.s}, ${z.i} réalisent à la fois A et B.`,
      f: dessin(z, [0]),
      q: [
        N(`Calculer P(A ∩ B) à partir des nombres ${w.des}.`, p, `{${z.i}|1 000} = ${nf(p)}`, `Diviser par le nombre total ${w.des}.`),
        C('Le trajet orange passe par A, puis par B. Quelle opération donne le même résultat ?', `${nf(z.pA)} × ${nf(z.qA)}`, [`${nf(z.pA)} + ${nf(z.qA)}`, `${nf(z.pA)} − ${nf(z.qA)}`, `${nf(z.pA)} × ${nf(z.qn)}`], `${nf(z.pA)} × ${nf(z.qA)} = ${nf(p)}`, 'Tester chaque opération avec les nombres du trajet orange.'),
        N('Utiliser la même opération pour le trajet qui passe par ¬A, puis par B.', v4((1 - z.pA) * z.qn), `${nf(v4(1 - z.pA))} × ${nf(z.qn)} = ${nf(v4((1 - z.pA) * z.qn))}`, 'Lire les deux nombres écrits le long de ce trajet.')
      ]
    };
  },
  'sqTb:0': (_c, f) => {
    const z = deux(f), a = v4(z.pA * z.qA), b = v4((1 - z.pA) * z.qn), w = CAS_ARBRE(f);
    return {
      t: 'Deux trajets pour un même résultat', s: `${z.Z.intro} ${z.phrase} ${AB(z)} On choisit ${w.un} au hasard, sans savoir si A est réalisé. On cherche la probabilité de B.`,
      f: dessin(z),
      q: [
        C('Quels trajets se terminent par B ?', 'A puis B, et ¬A puis B', ['A puis B seulement', '¬A puis B seulement', 'A puis ¬B, et ¬A puis ¬B'], 'B peut se produire après A ou après ¬A.', 'Regarder l’extrémité des quatre trajets.'),
        X('Calculer la probabilité de chacun de ces trajets.', (h) => [`P(A ∩ B) = ${h(a)}`, `P(¬A ∩ B) = ${h(b)}`], `${nf(z.pA)} × ${nf(z.qA)} = ${nf(a)}<br>${nf(v4(1 - z.pA))} × ${nf(z.qn)} = ${nf(b)}`, 'Multiplier les probabilités le long de chaque trajet.'),
        X(`Calculer P(B), puis vérifier : sur 1 000 ${w.s}, ${z.t} réalisent B.`, (h) => [`P(B) = ${h(v4(a + b))}`, `{${z.t}|1 000} = ${h(v4(z.t / 1000))}`], `${nf(a)} + ${nf(b)} = ${nf(v4(a + b))}`, 'Additionner les deux probabilités obtenues.')
      ]
    };
  },
  'sqTb:1': (_c, f) => {
    const z = deux(f), a = v4(z.pA * z.qA), t = v4(z.t / 1000), r = a / t, e = Math.abs(r - rnd(r, 2)) < 1e-9 ? '=' : '≈', w = CAS_ARBRE(f), pr = nf(rnd(r * 100, 0));
    return {
      t: 'Remonter à l’origine', s: `${z.Z.intro} ${z.phrase} ${AB(z)} On constate que B est réalisé. On cherche alors la probabilité de A.`,
      f: dessin(z),
      q: [
        C('Quelle probabilité cherche-t-on ?', 'P[B](A)', ['P[A](B)', 'P(A ∩ B)', 'P(A)'], 'On sait que B est réalisé : B s’écrit en petit.', 'Repérer l’événement que l’on connaît.'),
        X('Calculer les deux probabilités utiles.', (h) => [`P(A ∩ B) = ${h(a)}`, `P(B) = ${h(t)}`], `${nf(z.pA)} × ${nf(z.qA)} = ${nf(a)}<br>${nf(a)} + ${nf(v4(t - a))} = ${nf(t)}`, 'Utiliser les trajets qui mènent à B.'),
        N('Calculer la probabilité cherchée. Arrondir au centième si besoin.', rnd(r, 2), `{${nf(a)}|${nf(t)}} ${e} ${nf(rnd(r, 2))}`, 'Diviser P(A ∩ B) par P(B).', { tol: 0.006 }),
        C('Que signifie ce résultat ?', `Parmi les ${w.s} qui réalisent B, environ ${pr} % réalisent A`, [`Parmi les ${w.s} qui réalisent A, environ ${pr} % réalisent B`, `Parmi tous les ${w.s}, environ ${pr} % réalisent A et B`.replace('tous les', w.fem ? 'toutes les' : 'tous les'), `Parmi tous les ${w.s}, environ ${pr} % réalisent A`.replace('tous les', w.fem ? 'toutes les' : 'tous les')], `Le groupe étudié est celui des ${w.s} qui réalisent B.`, 'Chercher par quel nombre on a divisé.')
      ]
    };
  },
  'sqTc:0': (_c, f) => {
    const z = deux(f), t = z.t * 2, h2 = z.t, a = z.A * 2, p = v4(z.t / 1000), w = CAS_ARBRE(f);
    return {
      t: 'Une information utile ou inutile ?',
      s: `${z.Z.intro} On étudie 2 000 ${w.s}, et on note la date. ${AB(z)} On note J : « la date est un jour pair ». On se demande si A et J ont une influence sur B.`,
      f: croise(['B', 'Total'], [['J', h2, nf(1000)], ['A', z.i * 2, nf(a)], ['Total', t, nf(2000)]], ''),
      q: [
        X('Calculer la probabilité de B dans chaque groupe.', (h) => [`Au total : P(B) = ${h(p)}`, `Un jour pair : P[J](B) = ${h(v4(h2 / 1000))}`, `Quand A est réalisé : P[A](B) = ${h(z.qA)}`], `{${t}|2 000} = ${nf(p)} ; {${h2}|1 000} = ${nf(v4(h2 / 1000))} ; {${z.i * 2}|${nf(a)}} = ${nf(z.qA)}`, 'Diviser par le total de la ligne.'),
        C('Comparer les trois résultats. Que peut-on dire de A et de J ?', 'A change la probabilité de B, mais J ne la change pas', ['J change la probabilité de B, mais A ne la change pas', 'A et J changent tous les deux la probabilité de B', 'Ni A ni J ne change la probabilité de B'], `P[A](B) = ${nf(z.qA)} est différent de ${nf(p)}. Le jour pair ne change rien.`, 'Comparer chaque résultat à P(B).'),
        X('Comparer P(J ∩ B) et le produit P(J) × P(B).', (h) => [`P(J ∩ B) = {${h2}|2 000} = ${h(v4(h2 / 2000))}`, `P(J) × P(B) = 0,5 × ${nf(p)} = ${h(v4(0.5 * p))}`], `Les deux nombres sont égaux à ${nf(v4(h2 / 2000))}.`, 'P(J) est égal à {1 000|2 000}.')
      ]
    };
  },
  'sqTc:1': (_c, f) => {
    const [s, E, F_] = CONTEXTES[f].arbre.indep, [p, q] = par(f, [[0.1, 0.2], [0.2, 0.1], [0.1, 0.1], [0.2, 0.3], [0.1, 0.3]]), pe = v4(p * q), no = v4((1 - p) * (1 - q)), ne = '<tspan text-decoration="overline">E</tspan>', nF = '<tspan text-decoration="overline">F</tspan>';
    return {
      t: 'Deux événements sans influence', s: `${s} On note E : « ${E} », de probabilité ${nf(p)}, et F : « ${F_} », de probabilité ${nf(q)}.`,
      f: arbP(['E', ne], [nf(p), nf(1 - p)], ['F', nF, 'F', nF], [nf(q), nf(1 - q), nf(q), nf(1 - q)]),
      q: [
        C('Pourquoi les branches de F portent-elles les mêmes nombres après E et après ¬E ?', 'Le premier événement n’a pas d’influence sur le second', ['Les deux événements ont la même probabilité', 'Les deux événements se produisent en même temps', 'Le schéma a toujours cette forme'], 'Les deux événements sont indépendants.', 'Relire la première phrase de la situation.'),
        X('Calculer ces probabilités à l’aide de l’arbre.', (h) => [`P(E ∩ F) = ${h(pe)}`, `P(¬E ∩ ¬F) = ${h(no)}`], `${nf(p)} × ${nf(q)} = ${nf(pe)}<br>${nf(1 - p)} × ${nf(1 - q)} = ${nf(no)}`, 'Multiplier les probabilités le long de chaque chemin.'),
        N('Calculer la probabilité qu’au moins un des deux événements se produise.', v4(1 - no), `1 − ${nf(no)} = ${nf(v4(1 - no))}`, 'Le contraire de « au moins un » est « aucun ».')
      ]
    };
  },
  'sqTc:2': (_c, f) => {
    const L = CONTEXTES[f].lot, a = par(f, [4, 3, 6, 2, 5]), b = 10 - a, w = OBJET(f), prem = w.fem ? 'première' : 'premier';
    return {
      t: 'Remettre ou ne pas remettre', s: `Il reste 10 ${w.s} : ${a} ${L.noms[0]} et ${b} ${L.noms[1]}. On prend ${w.un} au hasard, puis ${w.fem ? 'une seconde' : 'un second'}. On note A : « au premier tirage, ${L.evt[0]} » et B : « au second tirage, ${L.evt[0]} ».`,
      q: [
        N(`Premier cas : on remet ${w.fem ? 'la' : 'le'} ${prem} ${w.n} à sa place. Calculer P[A](B).`, a / 10, `Il y a de nouveau 10 ${w.s} : {${a}|10} = ${nf(a / 10)}`, `Compter les ${w.s} au moment du second tirage.`),
        X(`Second cas : A est réalisé et on garde ${w.fem ? 'la' : 'le'} ${prem} ${w.n}. Calculer P[A](B).`, (h) => [`${maj(w.s)} ${w.fem ? 'restantes' : 'restants'} : ${h(9)}`, `${maj(L.noms[0])} ${w.fem ? 'restantes' : 'restants'} : ${h(a - 1)}`, `P[A](B) = {${h(a - 1)}|${h(9)}}`], `10 − 1 = 9 et ${a} − 1 = ${a - 1}`, `Il manque ${w.un}.`),
        C('Dans quel cas le premier tirage a-t-il une influence sur le second ?', `Quand on garde ${w.fem ? 'la' : 'le'} ${prem} ${w.n}`, [`Quand on remet ${w.fem ? 'la' : 'le'} ${prem} ${w.n}`, 'Dans les deux cas', 'Dans aucun des deux cas'], 'Sans remise, le contenu change après le premier tirage.', 'Comparer ce qui reste avant le second tirage.')
      ]
    };
  }
};
void fg;
void tt;
