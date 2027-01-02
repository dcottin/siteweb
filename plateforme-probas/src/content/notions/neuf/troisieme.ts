/** Troisième : fractions irréductibles, expériences à deux épreuves (tableau à double entrée), boucle « répéter jusqu'à ». */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { R, pick } from '../../../engine/random';
import { nf } from '../../../engine/format';
import { X, N } from '../../runtime';
import { ex as probleme, H } from '../../maths/exos';
import { C } from '../petits';
import { row } from '../../maths/figures';
import { F, NIV } from '../../maths/index';
import { PREN, P_, q_, tabl } from './outils';
import { decliner, notion, st, s_, Nq, Qq, Mq, Oq } from '../ecrire';
import { boite, figure, mot, vers, CL, GRIS, K, ln, rc } from '../../../engine/schemas';

const met = (v: string, x: string | number) => `mettre ${v} à ${x}`;
const aj = (v: string, x: string | number) => `ajouter ${x} à ${v}`;

/* ------------------------------ Fractions irréductibles ------------------------------ */
decliner('irred3', {
  de: 'c_irred', titre: 'Fractions irréductibles',
  niveaux: '1233',
  formes: [
    () => { const p = pick([29, 31, 37, 41, 43, 47, 53, 59]), a = pick([51, 57, 87, 91]), b = pick([33, 39, 69, 77]); return Qq('Lequel de ces nombres est premier ?', String(p), [String(a), String(b), String(pick([25, 35, 65]))], `${p} a exactement deux diviseurs : 1 et ${p}.<br>${a} = ${a === 91 ? '7 × 13' : `3 × ${a / 3}`} et ${b} = ${b === 77 ? '7 × 11' : `3 × ${b / 3}`}`); },
    () => F.n_premiers[3](),
    () => F.n_premiers[6](),
    () => { const [a, b] = pick([[12, 18], [15, 20], [16, 24], [18, 30], [20, 24]]), g = (x: number, y: number): number => (y ? g(y, x % y) : x), m = (a * b) / g(a, b); return Mq(`Deux roues dentées ont ${a} et ${b} dents. Elles tournent ensemble. On cherche le nombre de tours de chaque roue avant de retrouver la position de départ.`, (f: any) => row(`nombre de dents passées : ${f(m)}`, `tours de la roue de ${a} dents : ${f(m / a)}`, `tours de la roue de ${b} dents : ${f(m / b)}`), `On cherche le plus petit multiple commun à ${a} et ${b} : ${m}.<br>${q_(m, a)} = ${m / a} et ${q_(m, b)} = ${m / b}`); }
  ]
});

/* ------------------------------ Expériences à deux épreuves ------------------------------ */
const cases = (L: string[], M: string[], f: (a: string, b: string) => string, o: (a: string, b: string) => boolean = () => false): string => {
  const w = Math.min(64, 250 / (M.length + 1)), x0 = (340 - w * (M.length + 1)) / 2, h = 30;
  return M.map((m, j) => rc(x0 + w * (j + 1), 6, w, h, CL[1], 1, 0, K[1]) + mot(x0 + w * (j + 1.5), 26, m, { z: 14, h: true })).join('') + L.map((l, i) => rc(x0, 6 + h * (i + 1), w, h, CL[1], 1, 0, K[1]) + mot(x0 + w / 2, 26 + h * (i + 1), l, { z: 14, h: true }) + M.map((m, j) => rc(x0 + w * (j + 1), 6 + h * (i + 1), w, h, o(l, m) ? CL[3] : '#fff', 1, 0, K[1]) + mot(x0 + w * (j + 1.5), 26 + h * (i + 1), f(l, m), { z: 14 })).join('')).join('');
};
decliner('deux3', {
  de: 'n_deux', titre: 'Expériences à deux épreuves', sans: [2, 3], sansFilm: true,
  but: ['Compter tous les résultats possibles sans en oublier.', 'Un tableau à double entrée montre tous les résultats de deux épreuves. Il suffit ensuite de compter les cases.'],
  niveaux: '1123',
  formes: [
    () => { const a = pick([2, 3]), b = pick([3, 4]); return Nq(`Une première roue a ${a} secteurs. Une seconde roue a ${b} secteurs. Un tableau à double entrée montre tous les résultats. Combien de cases le tableau contient-il ?`, a * b, `${a} lignes et ${b} colonnes : ${a} × ${b} = ${a * b} cases`); },
    () => { const t = tabl([['', 'rouge', 'bleu', 'vert'], ['rouge', 'RR', 'RB', 'RV'], ['bleu', 'BR', 'BB', 'BV']]); return Qq(`On tire un jeton dans deux sacs. Le tableau montre tous les résultats possibles. Combien de résultats donnent deux jetons de la même couleur ?${t}`, '2', ['1', '3', '6'], 'Les cases RR et BB conviennent.'); },
    () => { const k = R(1, 3), i = R(1, 3); return Mq(`On lance deux dés équilibrés à trois faces. Le tableau donne la somme des deux nombres. Le compléter.`, (f: any) => tabl([['+', 1, 2, 3], ...[1, 2, 3].map((l) => [l, ...[1, 2, 3].map((c) => ((l === i && c === k) || (l === 3 && c === 3) || (l === 1 && c === 1) ? f(l + c) : l + c))])]), 'Dans chaque case, on ajoute le nombre de la ligne et celui de la colonne.'); },
    () => { const s = R(3, 5), n = [0, 0, 1, 2, 3, 4, 3, 2, 1][s]; return Mq(`On lance deux dés équilibrés à quatre faces. On s’intéresse à la somme des deux nombres. Calculer la probabilité d’obtenir ${s}.${tabl([['+', 1, 2, 3, 4], ...[1, 2, 3, 4].map((l) => [l, ...[1, 2, 3, 4].map((c) => l + c)])])}`, (f: any) => row(`résultats possibles : ${f(16)}`, `résultats favorables : ${f(n)}`, `probabilité : {${f(n)}|${f(16)}}`), `Le tableau contient 4 × 4 = 16 cases. Le nombre ${s} apparaît ${n} fois.`); }
  ],
  cours: {
    td: 'Expérience à deux épreuves', l: 'Chaque case du tableau est un résultat possible.',
    d: ['Une *expérience à deux épreuves* est formée de {{deux expériences à la suite}} : lancer deux fois une pièce, par exemple.', 'Un *tableau à double entrée* montre {{tous les résultats possibles}} : une ligne pour chaque résultat de la première épreuve, une colonne pour chaque résultat de la seconde.', 'L’ordre compte : (pile ; face) et (face ; pile) sont {{deux résultats différents}}.'],
    r: ['Si tous les résultats ont la même chance, alors la probabilité d’un événement est égale à :', '=> {nombre de résultats favorables|nombre total de résultats}', 'Le nombre total de résultats est égal au {{nombre de lignes}} multiplié par le nombre de colonnes.'],
    me: ['Construire le tableau à double entrée.', 'Compter toutes les cases.', 'Compter les cases favorables.', 'Écrire la fraction, puis la simplifier si possible.'],
    ex: ['On lance deux fois une pièce équilibrée. Calculer la probabilité d’obtenir une fois « pile » et une fois « face ».', 'La pièce est équilibrée : tous les résultats ont la même chance.', 'Le tableau a 2 lignes et 2 colonnes : il y a 4 résultats possibles.', 'Deux cases conviennent : PF et FP.', 'La probabilité est {2|4} = {1|2}.'],
    sc: () => [102, cases(['P', 'F'], ['P', 'F'], (a, b) => a + b, (a, b) => a !== b)]
  }
});

/* ------------------------------ Répéter jusqu'à ------------------------------ */
const jusqua = (c: string, L: string[]) => [`répéter jusqu’à ${c} :`, ...L.map((l) => '»' + l)];
/** nombre de tours et valeur finale quand on ajoute b à a jusqu'à dépasser s */
const tours = (a: number, b: number, s: number): [number, number] => { let x = a, n = 0; while (!(x > s)) { x += b; n++; } return [n, x]; };
notion('jusqua3', {
  titre: 'Répéter jusqu’à',
  but: ['Trouver le moment où une économie dépasse le prix d’un objet, sans connaître d’avance le nombre de tours.', 'La boucle « répéter jusqu’à » teste une condition avant chaque tour. Elle s’arrête dès que la condition est vraie.'],
  niveaux: '11111222233333',
  formes: [
    () => { const b = R(3, 9), a = R(2, 10), s = a + b * R(2, 4) + R(1, b - 1), [, x] = tours(a, b, s); return Nq(`Quelle est la valeur de « total » à la fin du programme ?${P_([met('total', a), ...jusqua(`total > ${s}`, [aj('total', b)])])}`, x, `On ajoute ${b} tant que le total ne dépasse pas ${s} : ${Array.from({ length: (x - a) / b + 1 }, (_, k) => a + b * k).join(', ')}`); },
    () => { const s = R(20, 60); return Qq(`Quand la boucle « répéter jusqu’à x > ${s} » s’arrête-t-elle ?`, `Dès que x est plus grand que ${s}`, [`Après ${s} tours`, `Dès que x est plus petit que ${s}`, 'Après un seul tour'], `La condition d’arrêt est « x > ${s} ».`); },
    () => { const b = R(3, 9), a = R(2, 10), s = a + b * R(2, 4) + R(1, b - 1), [n] = tours(a, b, s); return Nq(`Combien de tours cette boucle fait-elle ?${P_([met('x', a), ...jusqua(`x > ${s}`, [aj('x', b)])])}`, n, `Valeurs de x : ${Array.from({ length: n + 1 }, (_, k) => a + b * k).join(', ')}. Il y a ${n} tours.`); },
    () => { const n = R(4, 12), s = pick([50, 100, 200]); return Qq(`On connaît d’avance le nombre de répétitions : ${n}. Quelle boucle faut-il choisir ?`, `répéter ${n} fois`, [`répéter jusqu’à x > ${s}`, `si x > ${s} alors`, `répéter jusqu’à x = ${s}`], 'Quand le nombre de tours est connu, on utilise « répéter … fois ».'); },
    () => { const s = pick([30, 40, 50]), b = pick([4, 6, 7]); return Mq('Suivre la valeur de « x » et dire si la boucle s’arrête.', (f: any) => `${P_([met('x', s - b - 2), ...jusqua(`x > ${s}`, [aj('x', b)])])}${row(`après le tour 1 : ${f(s - 2)}`, `la boucle ${f.s('continue', ['continue', 's’arrête'])}`, `après le tour 2 : ${f(s + b - 2)}`, `la boucle ${f.s('s’arrête', ['continue', 's’arrête'])}`)}`, `${s - 2} ne dépasse pas ${s}, mais ${s + b - 2} > ${s}.`); },
    () => { const p = pick([2, 3]), s = pick([50, 100, 200]); let x = 1, n = 0; const L = [1]; while (!(x > s)) { x *= p; n++; L.push(x); } return Mq(`Ce programme cherche la première puissance de ${p} qui dépasse ${s}. Donner les valeurs affichées.`, (f: any) => `${P_([met('x', 1), met('n', 0), ...jusqua(`x > ${s}`, [met('x', `x × ${p}`), aj('n', 1)]), 'dire x', 'dire n'])}${row(`x = ${f(x)}`, `n = ${f(n)}`)}`, `Valeurs de x : ${L.join(', ')}. Donc ${p}^{${n}} = ${x}.`); },
    () => { const c = pick([180, 240, 320]), d = pick([30, 45, 50]), e = pick([20, 25, 40]), [n] = tours(d, e, c - 1); return Nq(`Une élève possède ${d} €. Elle économise ${e} € par mois pour acheter un vélo à ${c} €. Après combien de mois la boucle s’arrête-t-elle ?${P_([met('somme', d), met('mois', 0), ...jusqua(`somme > ${c - 1}`, [aj('somme', e), aj('mois', 1)]), 'dire mois'])}`, n, `Il manque ${c - d} €. ${n - 1} mois donnent ${d + (n - 1) * e} €, et ${n} mois donnent ${d + n * e} €.`); },
    () => { const b = R(5, 9), s = R(50, 90); return Qq(`Ce programme doit donner le nombre de tours. Quelle instruction manque-t-il dans la boucle ?${P_([met('x', 0), met('n', 0), ...jusqua(`x > ${s}`, [aj('x', b), '…']), 'dire n'])}`, aj('n', 1), [met('n', 0), aj('n', b), met('n', 'x')], 'La variable n compte les tours : elle augmente de 1 à chaque tour.'); },
    () => { const n = pick([5, 6, 8, 9]); return Mq('Un lutin trace un polygone régulier. La boucle s’arrête quand il a fait un tour complet.', (f: any) => `${P_([met('angle', 0), ...jusqua('angle = 360', ['avancer de 40 pas', `tourner de ${360 / n} degrés`, aj('angle', 360 / n)])])}${row(`nombre de tours de boucle : ${f(n)}`, `longueur du tracé : ${f(40 * n)} pas`)}`, `${q_(360, 360 / n)} = ${n} côtés, et ${n} × 40 = ${40 * n}`); },
    () => { const b = R(3, 7); return Qq(`${pick(PREN)} lance ce programme, et il ne s’arrête jamais. Pourquoi ?${P_([met('x', 10), ...jusqua('x < 0', [aj('x', b)])])}`, 'La valeur de x augmente : elle ne devient jamais négative', ['La boucle a besoin d’un nombre de tours', `Il fallait écrire « ajouter ${b + 1} à x »`, 'La valeur de départ est trop petite'], `Il faut par exemple écrire « ajouter −${b} à x ».`); },
    () => { const a = pick([500, 800, 1000]), t = pick([2, 4]); let x = a, n = 0; while (!(x < 100)) { x /= t; n++; } return Nq(`On coupe un ruban de ${nf(a)} cm en ${t} parts égales. On garde une seule part, puis on recommence. Combien de coupes faut-il pour obtenir moins de 100 cm ?${P_([met('longueur', nf(a)), met('coupes', 0), ...jusqua('longueur < 100', [met('longueur', `longueur × ${nf(1 / t)}`), aj('coupes', 1)]), 'dire coupes'])}`, n, `Longueurs successives : ${Array.from({ length: n + 1 }, (_, k) => nf(a / t ** k)).join(' ; ')}`); },
    () => { const n = R(20, 60), q = R(3, 7), r = n % q; return Mq(`Ce programme enlève ${q} plusieurs fois. Donner les valeurs affichées.`, (f: any) => `${P_([met('x', n), met('k', 0), ...jusqua(`x < ${q}`, [aj('x', `−${q}`), aj('k', 1)]), 'dire k', 'dire x'])}${row(`k = ${f(Math.floor(n / q))}`, `x = ${f(r)}`)}`, `C’est la division euclidienne de ${n} par ${q} : ${n} = ${q} × ${Math.floor(n / q)} + ${r}`); },
    () => { const b = R(4, 8), s = R(40, 70); return Qq(`Un programme doit afficher le premier multiple de ${b} plus grand que ${s}. Quelle condition d’arrêt faut-il écrire ?${P_([met('x', 0), 'répéter jusqu’à … :', `»${aj('x', b)}`, 'dire x'])}`, `x > ${s}`, [`x < ${s}`, `x = ${s}`, `x > ${b}`], `La boucle doit s’arrêter dès que x dépasse ${s}.`); },
    () => Oq('Ranger les instructions d’un jeu où l’on cherche un nombre secret.', ['mettre secret à un nombre choisi au hasard', 'demander un premier nombre', 'répéter jusqu’à réponse = secret :', 'dire « perdu » et demander un autre nombre', 'dire « gagné »'], 'La boucle continue jusqu’à la bonne réponse. Le message « gagné » vient après la boucle.')
  ],
  act: {
    t: 'Le bon moment pour acheter', s: 'Une console coûte 250 €. Une élève possède 40 €. Elle économise 30 € chaque mois. Un programme cherche le premier mois où la somme dépasse 250 €.', q: 'Quelle boucle faut-il utiliser quand on ne connaît pas le nombre de tours ?', av: ['répéter jusqu’à somme > 250', 'répéter 250 fois', 'répéter 30 fois'],
    m: { c: 'Avancer mois par mois et s’arrêter dès que la somme dépasse 250 €.', s: [['Mois', 0, 10, 1, 2]], h: 158, d: (v: number) => { const y = (x: number) => 136 - x * 0.34, c = 40 + 30 * v; return ln(30, 136, 330, 136, K[5], 2) + ln(30, y(250), 330, y(250), K[2], 2, '6 5') + mot(34, y(250) - 6, 'prix : 250 €', { a: 'start', c: K[2], z: 13 }) + Array.from({ length: v + 1 }, (_, k) => rc(36 + k * 26, y(40 + 30 * k), 18, 136 - y(40 + 30 * k), 40 + 30 * k > 250 ? K[3] : K[1])).join('') + mot(170, 154, `mois ${v} : somme = ${c} €`, { z: 14 }); }, b: (v: number) => `${v} mois`, ok: (v: number) => v === 8, non: 'Ce n’est pas le premier mois où la somme dépasse 250 €.', oui: '40 + 7 × 30 = 250 € ne dépasse pas 250 €. Il faut 8 mois : 280 €.' },
    e: [st('Après 1 mois : 40 + 30 = § €', 'Calculer la somme après un mois.', 70, 'Ajouter 30 une fois.'), st('Après 7 mois : somme = 250. La condition « somme > 250 » est §', 'Tester la condition d’arrêt après 7 mois.', ['fausse', 'vraie'], '250 n’est pas plus grand que 250.'), st('La boucle s’arrête après § mois', 'Après combien de mois la boucle s’arrête-t-elle ?', 8, 'Chercher le premier mois où la condition est vraie.')]
  },
  schema: () => figure(96, boite(8, 28, 76, 40, '40 €', { f: CL[1], z: 15 }) + vers(88, 48, 112, 48) + boite(116, 28, 112, 40, '+ 30 € par mois', { f: CL[3], z: 13 }) + vers(232, 48, 256, 48) + boite(260, 28, 72, 40, '> 250 €', { z: 14 }) + mot(172, 88, 'premier mois : ?', { c: K[2] }), 'Une somme qui augmente jusqu’à dépasser 250 €'),
  cours: {
    td: 'Boucle « répéter jusqu’à »', l: 'La condition est testée avant chaque tour.',
    d: ['La boucle « répéter jusqu’à » répète des instructions {{jusqu’à ce qu’une condition soit vraie}}.', 'Un *compteur* est une variable qui {{augmente de 1}} à chaque tour. Il donne le nombre de tours.'],
    tp: 'Choisir la bonne boucle', r: ['Si le nombre de tours est connu, on utilise {{« répéter … fois »}}.', 'Si le nombre de tours n’est pas connu, on utilise {{« répéter jusqu’à »}}.', 'Une instruction de la boucle doit {{modifier la variable testée}}. Sinon, le programme ne s’arrête jamais.'],
    tm: 'Suivre une boucle « répéter jusqu’à »', m: ['Noter la valeur de départ de chaque variable.', 'Tester la condition : si elle est vraie, la boucle s’arrête.', 'Sinon, faire un tour et noter les nouvelles valeurs.', 'Recommencer le test.'],
    ex: ['Un programme met _x à 5, puis répète « ajouter 6 à _x » jusqu’à _x > 20. Calculer la valeur finale de _x.', 'Départ : _x = 5, et 5 > 20 est faux.', 'Tour 1 : 5 + 6 = 11, et 11 > 20 est faux.', 'Tour 2 : 11 + 6 = 17, et 17 > 20 est faux.', 'Tour 3 : 17 + 6 = 23, et 23 > 20 est vrai.', 'La boucle s’arrête. À la fin, _x vaut 23.'],
    sc: () => [126, boite(110, 6, 120, 32, 'condition vraie ?', { f: CL[3], z: 13 }) + vers(232, 22, 268, 22) + boite(272, 6, 60, 32, 'suite', { z: 14 }) + mot(250, 14, 'oui', { z: 12, c: GRIS }) + vers(170, 40, 170, 78) + mot(186, 64, 'non', { z: 12, c: GRIS, a: 'start' }) + boite(90, 80, 160, 34, 'un tour de boucle', { f: CL[1], z: 14 }) + ln(88, 97, 40, 97, K[5], 2) + ln(40, 97, 40, 22, K[5], 2) + vers(40, 22, 106, 22)]
  },
  guide: () => { const a = R(4, 9), b = R(5, 8), n = 3, s = a + b * n - R(1, b - 1); return [`Trouver la valeur finale de « x ».${P_([met('x', a), ...jusqua(`x > ${s}`, [aj('x', b)])])}`, [s_(`après le tour 1 : ${a} + ${b} = §`, 'Calculer la valeur de x après le premier tour.', a + b, `Ajouter ${b}.`), s_(`après le tour 2 : §`, 'Calculer la valeur de x après le deuxième tour.', a + 2 * b, `Ajouter encore ${b}.`), s_(`après le tour 3 : §`, 'Calculer la valeur de x après le troisième tour.', a + 3 * b, `Ajouter encore ${b}.`), s_(`${a + 3 * b} > ${s} est vrai : la boucle §`, 'Que fait la boucle après ce tour ?', ['s’arrête', 'continue'], 'La boucle s’arrête quand la condition est vraie.')]]; },
  etapes: ['Noter la valeur de départ', 'Tester la condition d’arrêt', 'Faire un tour et noter la nouvelle valeur', 'Arrêter dès que la condition est vraie'],
  paires: [['répéter 10 fois', 'nombre de tours connu'], ['répéter jusqu’à', 'nombre de tours inconnu'], ['ajouter 1 à n', 'compter les tours'], ['condition d’arrêt', 'test fait avant chaque tour']],
  vrai: ['Une boucle « répéter jusqu’à » peut ne jamais s’arrêter.', 'Un compteur augmente de 1 à chaque tour.', 'Si la condition est vraie dès le départ, la boucle ne fait aucun tour.'],
  faux: [['« répéter jusqu’à x > 10 » fait toujours 10 tours.', 'Le nombre de tours dépend de la valeur de départ et de ce qui est ajouté.'], ['La boucle « répéter jusqu’à » s’arrête quand la condition est fausse.', 'Elle s’arrête quand la condition est vraie.'], ['Avec x = 20, la condition « x > 20 » est vraie.', '20 n’est pas plus grand que 20.']],
  app: ['Un programme met _x à 12, puis répète « ajouter 10 à _x » jusqu’à _x > 50. Calculer la valeur finale de _x.', 52, 'Écrire les valeurs de x l’une après l’autre, et tester la condition à chaque fois.', 'Valeurs de _x : 12, 22, 32, 42, 52<br>52 > 50 est vrai : la boucle s’arrête.<br>La valeur finale est 52.'],
  petits: [
    () => { const a = R(3, 8), b = R(5, 9), s = a + 3 * b - 2; return [`On exécute ce programme.${P_([met('x', a), met('n', 0), ...jusqua(`x > ${s}`, [aj('x', b), aj('n', 1)]), 'dire x', 'dire n'])}`, X('Suivre la variable x.', (f) => [`tour 1 : ${f(a + b)}`, `tour 2 : ${f(a + 2 * b)}`, `tour 3 : ${f(a + 3 * b)}`], `On ajoute ${b} à chaque tour.`), N('Donner la valeur finale de n.', 3, `${a + 2 * b} ne dépasse pas ${s}, mais ${a + 3 * b} > ${s} : il y a 3 tours.`), C('À quoi sert la variable n ?', 'à compter les tours', ['à arrêter la boucle', `à ajouter ${b} à x`, 'à donner la valeur de départ'], 'Elle augmente de 1 à chaque tour.')]; },
    [
      () => { const v = pick([600, 800, 900]), f = pick([40, 60, 70]), s = 200, n = Math.floor((v - s) / f) + 1; return [`Une citerne contient ${v} L d’eau. On utilise ${f} L par jour. Une alarme se déclenche quand le volume est inférieur à ${s} L.${P_([met('volume', v), met('jours', 0), ...jusqua(`volume < ${s}`, [aj('volume', `−${f}`), aj('jours', 1)]), 'dire jours'])}`, N('Calculer le volume après 3 jours, en litres.', v - 3 * f, `${v} − 3 × ${f} = ${v - 3 * f}`), N('Calculer le nombre affiché.', n, `${n - 1} jours laissent ${v - (n - 1) * f} L. ${n} jours laissent ${v - n * f} L, ce qui est inférieur à ${s} L.`), C('On remplit la citerne deux fois plus au départ. Que devient le nombre de jours ?', 'Il fait plus que doubler', ['Il double exactement', 'Il ne change pas', 'Il est divisé par 2'], `Le volume utilisable passe de ${v - s} L à ${2 * v - s} L : il fait plus que doubler.`)]; },
      () => { const n = pick([5, 6, 8]), c = R(3, 6) * 10; return [`Un lutin trace une figure.${P_([met('angle', 0), ...jusqua('angle = 360', [`avancer de ${c} pas`, `tourner de ${360 / n} degrés`, aj('angle', 360 / n)])])}`, N('Calculer le nombre de tours de boucle.', n, `${q_(360, 360 / n)} = ${n}`), N('Calculer la longueur du tracé, en pas.', n * c, `${n} × ${c} = ${n * c}`), C('Quelle boucle trace la même figure ?', `répéter ${n} fois`, ['répéter 360 fois', `répéter ${360 / n} fois`, `répéter ${c} fois`], `La figure a ${n} côtés.`)]; }
    ],
    [
      () => { const a = pick([20, 30]), b = pick([12, 14]), c = pick([8, 9]), d = a + 30; let n = 0, x = d, y = 0; while (!(y > x)) { x += c; y += b; n++; } return [`Deux élèves économisent. Le premier possède ${d} € et ajoute ${c} € par semaine. Le second commence à 0 € et ajoute ${b} € par semaine.${P_([met('A', d), met('B', 0), met('n', 0), ...jusqua('B > A', [aj('A', c), aj('B', b), aj('n', 1)]), 'dire n'])}`, X('Calculer les deux sommes après 5 semaines.', (f) => [`A = ${f(d + 5 * c)} €`, `B = ${f(5 * b)} €`], `${d} + 5 × ${c} = ${d + 5 * c} et 5 × ${b} = ${5 * b}`), C('Quelle inéquation traduit la condition d’arrêt après n semaines ?', `${b}_n > ${d} + ${c}_n`, [`${b}_n < ${d} + ${c}_n`, `${c}_n > ${d} + ${b}_n`, `${b} > ${d} + ${c}_n`], 'La somme B doit être plus grande que la somme A.'), N('Calculer le nombre affiché.', n, `L’écart diminue de ${b - c} € par semaine. Il faut le premier entier plus grand que ${q_(d, b - c)} : ${n}.`)]; },
      () => { const n = pick([12, 18, 20, 28]), D = Array.from({ length: n }, (_, k) => k + 1).filter((k) => n % k === 0); return [`Ce programme étudie les diviseurs de ${n}.${P_([met('k', 1), met('c', 0), ...jusqua(`k > ${n}`, [`si le reste de ${n} divisé par k est 0 alors`, '»' + aj('c', 1), aj('k', 1)]), 'dire c'])}`, N('Combien de tours la boucle fait-elle ?', n, `La variable k prend les valeurs de 1 à ${n}.`), N('Quel nombre le programme affiche-t-il ?', D.length, `Diviseurs de ${n} : ${D.join(', ')}`), C(`On remplace ${n} par un nombre premier. Quel nombre est affiché ?`, '2', ['1', '0', 'le nombre premier'], 'Un nombre premier a exactement deux diviseurs : 1 et lui-même.')]; }
    ]
  ],
  pb: 'x_reserve3'
});

probleme('x_reserve3', 'Programmer l’arrosage d’un jardin', '💧', ['college'], () => {
  const v = pick([900, 1000, 1200]), j = pick([70, 80, 90]), s = 300, n = Math.floor((v - s) / j) + 1, r = v - n * j, p = pick([10, 20]), j2 = j - p, n2 = Math.floor((v - s) / j2) + 1;
  return {
    intro: `Une cuve contient ${nf(v)} L d’eau de pluie. L’arrosage utilise ${j} L par jour. Une alerte s’affiche dès que le volume est inférieur à ${s} L.${P_([met('volume', nf(v)), met('jours', 0), ...jusqua(`volume < ${s}`, [aj('volume', `−${j}`), aj('jours', 1)]), 'dire jours'])}`,
    parts: [
      H(Mq('Calculer le volume d’eau après chacun des deux premiers jours.', (f: any) => row(`après 1 jour : ${f(v - j)} L`, `après 2 jours : ${f(v - 2 * j)} L`), `${nf(v)} − ${j} = ${nf(v - j)}<br>${nf(v - j)} − ${j} = ${nf(v - 2 * j)}`), `Chaque jour, le volume diminue de ${j} L.`),
      H(Qq('Quelle expression donne le volume d’eau après <i class="v">x</i> jours ?', `${nf(v)} − ${j}<i class="v">x</i>`, [`${nf(v)} + ${j}<i class="v">x</i>`, `${nf(v - j)}<i class="v">x</i>`, `${j} − ${nf(v)}<i class="v">x</i>`], `On enlève ${j} L par jour, donc ${j}<i class="v">x</i> litres en <i class="v">x</i> jours.`), 'Chercher ce que l’on enlève en 2 jours, puis en 3 jours.'),
      H(Nq('Calculer le nombre de jours affiché par le programme.', n, `${n - 1} jours laissent ${nf(v - (n - 1) * j)} L. ${n} jours laissent ${nf(r)} L, et ${nf(r)} < ${s}.`), 'Calculer les volumes successifs et tester la condition après chaque jour.'),
      H(Nq(`Le jardinier veut utiliser ${p} L de moins chaque jour. Calculer le nouveau nombre de jours affiché.`, n2, `L’arrosage utilise alors ${j2} L par jour.<br>${n2 - 1} jours laissent ${nf(v - (n2 - 1) * j2)} L. ${n2} jours laissent ${nf(v - n2 * j2)} L, et ${nf(v - n2 * j2)} < ${s}.`), `Remplacer ${j} par ${j2} dans le programme.`),
      H(Qq(`Une erreur est commise : l’instruction « ${aj('volume', `−${j}`)} » est placée après la boucle. Que se passe-t-il ?`, 'Le programme ne s’arrête jamais', ['Le programme affiche 0', 'L’alerte s’affiche un jour plus tôt', 'Le résultat ne change pas'], `Le volume reste égal à ${nf(v)} L dans la boucle : la condition « volume < ${s} » n’est jamais vraie.`), 'Chercher comment la variable « volume » change pendant la boucle.')
    ]
  };
});

/* ------------------------------ Thalès : questions d'application directe (niveau 1) ------------------------------ */
const NOMS: [string, string, string, string, string][] = [['A', 'B', 'C', 'M', 'N'], ['R', 'S', 'T', 'E', 'F'], ['O', 'K', 'L', 'I', 'J'], ['D', 'E', 'F', 'G', 'H']];
const seg = (...L: string[]): string[] => L;
for (const id of ['b_thales', 'thales4', 'thales_pap']) {
  const pap = id === 'thales_pap';
  const conf = ([a, b, c, m, n]: string[]) => (pap ? `Les droites (${b}${m}) et (${c}${n}) se coupent en ${a}. Les droites (${b}${c}) et (${m}${n}) sont parallèles.` : `Dans le triangle ${a}${b}${c}, ${m} est sur [${a}${b}] et ${n} est sur [${a}${c}]. Les droites (${m}${n}) et (${b}${c}) sont parallèles.`);
  const plus: (() => any)[] = [
    () => { const z = pick(NOMS), [a, b, c, m, n] = z; return Mq(`${conf(z)} Compléter l’égalité des quotients.`, (f: any) => `{${a + m}|${a + b}} = {${a + n}|${f.s(a + c, seg(a + c, m + n, b + c))}} = {${f.s(m + n, seg(m + n, a + c, a + b))}|${b + c}}`, `Les côtés du triangle ${a}${m}${n} sont au numérateur. Les côtés du triangle ${a}${b}${c} sont au dénominateur.`); },
    () => { const z = pick(NOMS), [a, b, c, m, n] = z, k = pick([2, 3, 4, 5]), x = R(2, 6); return Nq(`${conf(z)} Les longueurs du triangle ${a}${b}${c} sont ${k} fois plus grandes que celles du triangle ${a}${m}${n}. On donne ${a + n} = ${x} cm. Calculer ${a + c}, en centimètres.`, k * x, `[${a + n}] et [${a + c}] sont deux côtés correspondants : ${x} × ${k} = ${k * x}`); },
    () => { const z = pick(NOMS), [a, b, , m] = z, k = pick([2, 4, 5]), x = R(2, 6); return Nq(`${conf(z)} On donne ${a + m} = ${x} cm et ${a + b} = ${k * x} cm. Calculer le quotient ${q_(a + m, a + b)} sous forme décimale.`, 1 / k, `${q_(x, k * x)} = {1|${k}} = ${nf(1 / k)}`); }
  ];
  plus.slice(id === 'thales4' ? 1 : 0).forEach((g) => { F[id].push(g); NIV[id].push(1); });
}

/* ------------------------------ Une question d'application directe de plus ------------------------------ */
F.c_egaux.push(() => { const [a, b, c] = pick([['A', 'B', 'C'], ['R', 'S', 'T'], ['K', 'L', 'M']]), L = [R(4, 6), R(7, 9), R(10, 12)]; return Mq(`Les triangles ${a}${b}${c} et DEF sont égaux. ${a} correspond à D, ${b} à E et ${c} à F. On donne ${a + b} = ${L[0]} cm, ${b + c} = ${L[1]} cm et ${a + c} = ${L[2]} cm. Compléter.`, (f: any) => row(`DE = ${f(L[0])} cm`, `EF = ${f(L[1])} cm`, `DF = ${f(L[2])} cm`), `Dans des triangles égaux, deux côtés qui se correspondent ont la même longueur : ${a + b} = DE, ${b + c} = EF et ${a + c} = DF.`); });
NIV.c_egaux.push(1);
F.n_parall.push(() => { const a = R(35, 80), x = pick(['alternes internes', 'correspondants']); return Mq(`Deux droites parallèles sont coupées par une sécante. Un angle mesure ${a}°. Compléter.`, (f: any) => row(`angle ${x === 'correspondants' ? 'correspondant' : 'alterne interne'} à cet angle : ${f(a)}°`, `angle opposé par le sommet à cet angle : ${f(a)}°`, `angle qui forme un angle plat avec lui : ${f(180 - a)}°`), `Les droites sont parallèles : deux angles ${x} sont égaux. Deux angles opposés par le sommet sont égaux.<br>180 − ${a} = ${180 - a}`); });
NIV.n_parall.push(1);
F.b_divis.push(() => { const a = pick([3, 5, 9]), b = R(13, 37); return Mq(`Le nombre ${a * b} est divisible par ${a}. Compléter.`, (f: any) => row(`${a * b} = ${a} × ${f(b)}`, `${q_(a * b, a)} = ${f(b)}`), `On divise ${a * b} par ${a} : ${q_(a * b, a)} = ${b}.`); });
NIV.b_divis.push(1);
