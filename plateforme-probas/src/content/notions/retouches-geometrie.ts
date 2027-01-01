/** Thalès, réciproque, trigonométrie et Pythagore : activités classiques, figures à l'échelle et énoncés des théorèmes. */
import { C, N, SIT, X, type Bloc, type BlocQuestion } from '../../engine/blocks';
import { nf, rnd } from '../../engine/format';
import { ci, fg, INK, K, ln, rc, sect, tt, VIO } from '../../engine/svg';
import type { Manip } from '../../engine/questions';
import { cm, coin, emboite, rectangle, sur } from './triangle';
import type { Retouche } from './retouches';

type P = [number, number];
const M_ = (q: string, m: Manip, ok: (x: number, y: number) => boolean, a: number[], non: string, expl: string): BlocQuestion => ({ q: { q, kind: 'manip', m, ok, a, non, expl }, a: [] });
/** tableau à compléter : en-têtes, valeurs données, lignes de réponses */
const T_ = (f: (v: number) => string, l1: string, V: number[], L: [string, (x: number) => number][]): string =>
  `<div class="tw"><table class="qt"><tr><th>${l1}</th>${V.map((v) => `<td>${nf(v)}</td>`).join('')}</tr>${L.map(([t, g]) => `<tr><th>${t}</th>${V.map((v) => `<td>${f(rnd(g(v), 2))}</td>`).join('')}</tr>`).join('')}</table></div>`;

/* ---------- Thalès ---------- */
const parallele: Manip = {
  h: 176,
  s: [{ nom: 'Longueur AM', min: 1, max: 9, pas: 1, depart: 3, unite: 'cm' }],
  d: (v) => emboite(v / 10, { AM: nf(v), AN: nf(rnd(0.8 * v, 1)), MN: nf(rnd(1.2 * v, 1)), BC: '12' }),
  b: (v) => `AM = <b class="c2">${cm(v)}</b> ; AN = <b class="c2">${cm(rnd(0.8 * v, 1))}</b> ; MN = <b class="c2">${cm(rnd(1.2 * v, 1))}</b>`
};
const classiqueThales = (): Bloc[] => [
  SIT('ABC est un triangle avec AB = 10 cm, AC = 8 cm et BC = 12 cm. Le point M se déplace sur le côté [AB]. Par M, on trace la parallèle à (BC). Elle coupe le côté [AC] en N.', {
    t: 'Une parallèle dans un triangle',
    f: () => fg(176, emboite(0.4, { BC: '12 cm' }), 'Triangle ABC coupé par la droite (MN), parallèle à (BC)'),
    pb: 'Quel lien y a-t-il entre les longueurs du petit triangle AMN et celles du grand triangle ABC ?',
    rep: 'Les trois quotients {AM|AB}, {AN|AC} et {MN|BC} sont égaux.',
    classique: true
  }),
  M_('Déplacer le point M pour que le segment [MN] mesure 6 cm.', parallele, (v) => v === 5, [5], 'Le segment [MN] ne mesure pas 6 cm.', 'Quand M est au milieu de [AB], AM = 5 cm et MN = 6 cm.'),
  X('Déplacer le point M, puis relever les longueurs.', (f) => [T_(f, 'AM (cm)', [2, 5, 8], [['AN (cm)', (v) => 0.8 * v], ['MN (cm)', (v) => 1.2 * v]])], 'AM = 2 cm : AN = 1,6 cm et MN = 2,4 cm<br>AM = 5 cm : AN = 4 cm et MN = 6 cm<br>AM = 8 cm : AN = 6,4 cm et MN = 9,6 cm', 'Placer le curseur sur chaque valeur de AM, puis lire les longueurs écrites sous la figure.', { manip: parallele }),
  X('Pour AM = 5 cm, calculer les trois quotients.', (f) => [`{AM|AB} = {5|10} = ${f(0.5)}`, `{AN|AC} = {4|8} = ${f(0.5)}`, `{MN|BC} = {6|12} = ${f(0.5)}`], '{5|10} = {4|8} = {6|12} = 0,5', 'Donner les résultats en écriture décimale.'),
  C('On place maintenant M à 8 cm de A. Que peut-on dire des trois nouveaux quotients ?', 'Ils changent, mais ils restent égaux entre eux', ['Ils valent encore 0,5', 'Seul le quotient {MN|BC} change', 'Ils sont tous les trois différents'], '{8|10} = {6,4|8} = {9,6|12} = 0,8', 'Calculer les trois quotients avec les longueurs du tableau.'),
  X('On place M à 3 cm de A. Prévoir les deux autres longueurs par le calcul.', (f) => ['{AM|AB} = {3|10} = 0,3', `AN = 8 × 0,3 = ${f(2.4)} cm`, `MN = 12 × 0,3 = ${f(3.6)} cm`], 'AN = 2,4 cm et MN = 3,6 cm. La figure réglée sur 3 cm le confirme.', 'Chaque côté du grand triangle est multiplié par 0,3.')
];
/** soleil, bâton [MN] et arbre [BC] : A est le bout commun des deux ombres. Échelle 20 pixels pour 1 m. */
const ombres = (h: number, muet = false): string => {
  const u = 20, x = 292, y = 178, X_ = (d: number) => x - d * u, Y = (v: number) => y - v * u, o = 1.5 * h;
  const t = Math.min(1.16, 170 / (h * u));
  return (
    ln(6, y, 334, y, K[5], 3) + ln(x, y, X_(o * t), Y(h * t), '#F08C00', 2.5, '7 5') +
    ln(X_(o), y, X_(o), Y(h), '#8D5A2B', 7) + ci(X_(o), Y(h) + 9, 15, K[3], 0.55) + ci(X_(o), Y(h), 4, K[3]) +
    ln(X_(3), y, X_(3), Y(2), K[2], 6) + ci(x, y, 5, INK) +
    tt(x + 2, y + 18, 'A', INK, 15) + tt(X_(3) + 2, y + 18, 'M', K[2], 15) + tt(X_(3) + 2, Y(2) - 9, 'N', K[2], 15) + tt(X_(3) + 8, Y(0.45), '2 m', K[2], 13, 1, 'start') +
    tt(X_(o), y + 18, 'B', K[3], 15) + tt(X_(o) + 20, Y(h) + 2, 'C', K[3], 15, 1, 'start') +
    ln(x, y + 26, X_(3), y + 26, K[2], 3) + tt(X_(1.5), y + 42, '3 m', K[2], 13) + ln(x, y + 48, X_(o), y + 48, K[3], 3) + tt(X_(o / 2), y + 64, `${nf(o)} m`, K[3], 14) +
    tt(X_(o) - 12, Y(h / 2) + 5, muet ? '?' : `${nf(h)} m`, K[3], 14, 1, 'end')
  );
};
/** A(28 ; 96), B(0 ; 0), C(100 ; 0) en cm : AB = 100, AC = 120, BC = 100 */
const escabeau = (an: number): string => {
  const e = 1.35, f = (x: number, y: number): P => [96 + x * e, 152 - y * e], A = f(28, 96), B = f(0, 0), C_ = f(100, 0), M = sur(A, B, 0.4), N_ = sur(A, C_, an / 120);
  const c = an === 48 ? K[3] : K[2];
  return (
    ln(20, 153, 320, 153, K[5], 3) + ln(...A, ...B, K[1], 5) + ln(...A, ...C_, K[1], 5) + ln(...M, ...N_, c, 6) + ci(...M, 5, INK) + ci(...N_, 5, INK) + ci(...A, 5, INK) +
    tt(A[0], A[1] - 9, 'A', INK, 15) + tt(B[0] - 4, 171, 'B', K[1], 15) + tt(C_[0] + 4, 171, 'C', K[1], 15) + tt(M[0] - 14, M[1] + 4, 'M', c, 15) + tt(N_[0] + 14, N_[1], 'N', c, 15) +
    tt(282, 148, 'sol', K[5], 13)
  );
};

/* ---------- trigonométrie ---------- */
const A37 = (Math.atan(0.75) * 180) / Math.PI;
const agrandir: Manip = {
  h: 176,
  s: [{ nom: 'Hypoténuse AC', min: 4, max: 15, pas: 1, depart: 5, unite: 'cm' }],
  d: (v) => rectangle(A37, { AB: cm(rnd(0.6 * v, 1)), BC: cm(rnd(0.8 * v, 1)), AC: cm(v), c: '' }, { l: v * 14, x: 80, y: 148 }),
  b: (v) => `AC = <b class="c4">${cm(v)}</b> ; AB = <b class="c2">${cm(rnd(0.6 * v, 1))}</b> ; BC = <b class="c1">${cm(rnd(0.8 * v, 1))}</b>. L'angle en C ne change pas.`
};
const incliner: Manip = {
  h: 200,
  s: [{ nom: 'Angle en C', min: 10, max: 70, pas: 5, depart: 60, unite: '°' }],
  d: (v) => rectangle(v, { AB: cm(rnd(10 * Math.sin((v * Math.PI) / 180), 1)), AC: '10 cm' }, { l: 165, x: 80, y: 180 }) + (v >= 25 ? tt(80 + 165 * Math.cos((v * Math.PI) / 180) + 24, 172, `${v}°`, VIO, 13, 1, 'start') : ''),
  b: (v) => `Angle en C : ${v}°. AB ${v === 30 ? '=' : '≈'} <b class="c2">${cm(rnd(10 * Math.sin((v * Math.PI) / 180), 1))}</b>`
};
const classiqueTrigo = (): Bloc[] => [
  SIT('ABC est un triangle rectangle en B. On agrandit ce triangle sans changer l’angle en C.', {
    t: 'Des triangles rectangles, un même angle',
    f: () => fg(176, rectangle(A37, { AC: '5 cm', AB: '3 cm', BC: '4 cm' }, { l: 150, x: 100, y: 146 }), 'Triangle ABC rectangle en B'),
    pb: 'Les longueurs des côtés changent. Qu’est-ce qui ne change pas ?',
    rep: 'Le quotient de deux côtés ne change pas.',
    classique: true
  }),
  M_('Agrandir le triangle pour que l’hypoténuse [AC] mesure 15 cm.', agrandir, (v) => v === 15, [15], 'L’hypoténuse ne mesure pas 15 cm.', 'AC = 15 cm, AB = 9 cm et BC = 12 cm.'),
  X('Relever les longueurs des trois triangles.', (f) => [T_(f, 'AC (cm)', [5, 10, 15], [['AB (cm)', (v) => 0.6 * v], ['BC (cm)', (v) => 0.8 * v]])], 'AC = 5 cm : AB = 3 cm et BC = 4 cm<br>AC = 10 cm : AB = 6 cm et BC = 8 cm<br>AC = 15 cm : AB = 9 cm et BC = 12 cm', 'Placer le curseur sur chaque valeur de AC, puis lire les longueurs.', { manip: agrandir }),
  X('Calculer le quotient {AB|AC} dans les trois triangles.', (f) => [`{3|5} = ${f(0.6)}`, `{6|10} = ${f(0.6)}`, `{9|15} = ${f(0.6)}`], 'Le quotient {AB|AC} est égal à 0,6 dans les trois triangles.', 'Donner les résultats en écriture décimale.'),
  N('Un quatrième triangle a le même angle en C. Son hypoténuse mesure 20 cm. Calculer AB, en cm.', 12, '20 × 0,6 = 12 cm', 'Le quotient {AB|AC} est encore égal à 0,6.'),
  M_('L’hypoténuse mesure maintenant 10 cm. Régler l’angle en C pour que le quotient {AB|AC} soit égal à 0,5.', incliner, (v) => v === 30, [30], 'Le quotient {AB|AC} n’est pas égal à 0,5. AB doit être la moitié de AC.', 'Pour un angle de 30°, AB = 5 cm et {5|10} = 0,5.'),
  C('De quoi dépend le quotient {AB|AC} ?', 'De la mesure de l’angle en C', ['De la longueur de l’hypoténuse', 'De la longueur du côté [BC]', 'De la taille du triangle'], 'Agrandir le triangle ne change pas le quotient. Changer l’angle le change.', 'Comparer ce qui s’est passé avec les deux figures.')
];
/** rampe de longueur v (m), angle de 30°, quai à 2,5 m */
const rampe = (v: number): string => {
  const u = 48, x = 20, y = 150, c = v * u * Math.cos(Math.PI / 6), s = (v * u) / 2;
  return (
    ln(6, y, 334, y, K[5], 3) + ln(6, y - 2.5 * u, 334, y - 2.5 * u, K[3], 2.5, '7 5') + tt(10, y - 2.5 * u - 6, 'niveau du quai : 2,5 m', K[3], 13, 1, 'start') +
    sect(x, y, 36, 0, 30, VIO, 0.5) + ln(x, y, x + c, y - s, K[4], 6) + ln(x + c, y, x + c, y - s, K[2], 5) + coin([x + c, y], -11, -11) +
    tt(x + 54, y - 8, '30°', VIO, 13) + tt(x + c + 8, y - s / 2 + 5, `${nf(rnd(v / 2, 2))} m`, K[2], 14, 1, 'start') + (v >= 2 ? tt(x + c / 2 - 8, y - s / 2 - 9, `${nf(v)} m`, K[4], 14, 1, 'end') : '')
  );
};

/* ---------- Pythagore ---------- */
const baguettes = (): string => {
  const x = 120, y = 138, u = 28;
  return fg(168, rc(x - 5, y - 3 * u, 10, 3 * u + 5, '#E8A55A', 1, 3, '#8D5A2B') + rc(x - 5, y - 5, 4 * u + 5, 10, '#E8A55A', 1, 3, '#8D5A2B') + ln(x, y - 3 * u, x + 4 * u, y, K[4], 3.5, '8 4') + tt(x - 14, y - 1.5 * u + 5, '3 cm', K[1], 14, 1, 'end') + tt(x + 2 * u, y + 22, '4 cm', K[1], 14) + tt(x + 2 * u + 12, y - 1.5 * u - 8, 'élastique : ?', K[4], 14, 1, 'start'), 'Deux baguettes de 3 cm et 4 cm reliées par un élastique');
};
const pyth: Retouche = {
  im: baguettes,
  r: ['*Théorème de Pythagore* : si un triangle est rectangle, alors le carré de l’hypoténuse est égal à {{la somme des carrés}} des deux autres côtés.', 'Si le triangle ABC est rectangle en B, alors {{AC² = AB² + BC²}}.']
};


export const GEOMETRIE: Record<string, Retouche> = {
  b_thales: {
    classique: classiqueThales,
    s: 'Au soleil, un bâton vertical [MN] de 2 m a une ombre de 3 m. Au même moment, l’ombre d’un arbre [BC] mesure 9 m. On place le bâton pour que les bouts des deux ombres soient au même point A.',
    q: 'Quelle est la hauteur de l’arbre ?',
    av: ['6 m', '8 m', '9 m'],
    im: () => fg(246, ombres(6, true), 'Un bâton et un arbre au soleil, avec leurs ombres'),
    m: {
      c: 'Régler la hauteur de l’arbre pour que son ombre mesure 9 m.',
      s: [['Hauteur de l’arbre', 3, 8, 1, 4, 'm']],
      h: 246,
      d: (v: number) => ombres(v),
      b: (v: number) => `Arbre : <3:${v} m>. Ombre : <3:${nf(1.5 * v)} m>`,
      ok: (v: number) => v === 6,
      non: 'L’ombre de l’arbre ne mesure pas 9 m.',
      oui: 'Un arbre de 6 m a une ombre de 9 m.'
    },
    e: [
      { l: 'Les droites (MN) et (BC) sont parallèles, car le bâton et l’arbre sont §', q: 'Pourquoi les droites (MN) et (BC) sont-elles parallèles ?', a: ['tous les deux verticaux', 'de la même hauteur', 'éclairés par le même soleil'], h: 'Penser à leur position par rapport au sol.' },
      { l: '{AM|AB} = {[[3]]|[[9]]} et {MN|BC} = {[[2]]|[[6]]} : ces deux quotients sont égaux à {1|§}', q: 'Simplifier les deux quotients.', a: 3, h: 'Diviser le numérateur et le dénominateur par le même nombre.' },
      { l: 'Ombre de l’immeuble : [[30]] m = [[3]] m × §', q: 'Au même moment, un immeuble a une ombre de 30 m. Par combien l’ombre du bâton est-elle multipliée ?', a: 10, h: 'Comparer 3 m et 30 m.' },
      { l: 'Hauteur de l’immeuble : [[2]] m × [[10]] = § m', q: 'Calculer la hauteur de l’immeuble.', a: 20, h: 'Les hauteurs sont multipliées par le même nombre que les ombres.' }
    ],
    o: [[4, 6, 8], 'Quand la hauteur de l’arbre double, que devient son ombre ?', ['Elle double aussi', 'Elle augmente de 2 m', 'Elle ne change pas']],
    d: ['Dans le triangle ABC, M est un point du côté [AB] et N est un point du côté [AC].', 'Quand les droites (MN) et (BC) sont parallèles, les triangles AMN et ABC ont {{la même forme}}.'],
    r: ['*Théorème de Thalès* : si les droites (MN) et (BC) sont {{parallèles}}, alors les trois quotients sont {{égaux}} :', '=> {AM|AB} = {AN|AC} = {MN|BC}', 'Les longueurs du petit triangle AMN sont {{au numérateur}}. Celles du grand triangle ABC sont {{au dénominateur}}.'],
    me: ['Vérifier que les droites (MN) et (BC) sont parallèles.', 'Écrire l’égalité des trois quotients, en partant du sommet commun A.', 'Garder le quotient connu et celui qui contient la longueur cherchée.', 'Calculer la longueur avec un produit en croix.'],
    ex: ['Les droites (MN) et (BC) sont parallèles. AM = 3 cm, AB = 9 cm et MN = 4 cm. Calculer BC.', '{AM|AB} = {MN|BC}, donc {3|9} = {4|BC}', 'BC = {4 × 9|3}', 'BC = 12 cm'],
    ap: ['Les droites (MN) et (BC) sont parallèles. AM = 4 cm, AB = 10 cm et BC = 15 cm. Calculer MN, en cm.', 6, 'MN = {4 × 15|10} = 6 cm'],
    apf: () => fg(176, emboite(0.4, { AM: '4', BC: '15' }), 'Triangle ABC coupé par la droite (MN)'),
    lg: 'Le petit triangle AMN et le grand triangle ABC ont la même forme.'
  },
  c_threc: {
    s: 'Un escabeau a deux montants : [AB] mesure 100 cm et [AC] mesure 120 cm. On fixe une tablette [MN] entre les deux. Le point M est à 40 cm de A. Le sol est représenté par la droite (BC).',
    im: () => fg(178, escabeau(84), 'Un escabeau ABC et une tablette [MN]'),
    m: {
      h: 178,
      d: (v: number) => escabeau(v),
      b: (v: number) => `AM = 40 cm ; AN = <2:${v} cm>`
    },
    e: [
      { l: '{AM|AB} = {[[40]]|[[100]]} = §', q: 'Calculer ce quotient, en écriture décimale.', a: 0.4, h: '40 centièmes' },
      { l: '{AN|AC} = {[[48]]|[[120]]} = §', q: 'La tablette est parallèle au sol pour AN = 48 cm. Calculer le second quotient.', a: 0.4, h: 'Diviser 48 par 120.' },
      { l: 'Si AN = 60 cm, alors {AN|AC} = {[[60]]|[[120]]} = §', q: 'Calculer le second quotient quand N est à 60 cm de A.', a: 0.5, h: '60 est la moitié de 120.' },
      { l: 'Pour que la tablette soit parallèle au sol, il faut que §', q: 'Comment savoir, par le calcul, que la tablette est parallèle au sol ?', a: ['{AM|AB} et {AN|AC} soient égaux', 'AM et AN soient égaux', '{AM|AB} et {AN|AC} soient égaux à 1'], h: 'Comparer les quotients pour 48 cm, puis pour 60 cm.' }
    ],
    tab: false,
    d: ['La *réciproque* d’un théorème s’obtient en échangeant {{l’hypothèse et la conclusion}}.', 'Le théorème de Thalès sert à calculer une longueur. Sa réciproque sert à {{démontrer que deux droites sont parallèles}}.'],
    r: ['*Réciproque du théorème de Thalès* : les droites (BM) et (CN) se coupent en A.', 'Si les points A, M, B et A, N, C sont alignés {{dans le même ordre}} et si {AM|AB} = {AN|AC}, alors les droites (MN) et (BC) sont {{parallèles}}.', 'Si les deux quotients sont différents, alors les droites (MN) et (BC) {{ne sont pas parallèles}}.']
  },
  trigo: {
    classique: classiqueTrigo,
    s: 'Une rampe de 2 m fait un angle de 30° avec le sol. Elle monte de 1 m. On veut une rampe plus longue, avec le même angle, pour atteindre un quai de 2,5 m de haut.',
    im: () => fg(160, rampe(2), 'Une rampe de 2 m qui monte de 1 m'),
    m: {
      c: 'Allonger la rampe jusqu’au niveau du quai.',
      h: 160,
      d: (v: number) => rampe(v)
    },
    e: [
      { l: '{hauteur|longueur de la rampe} = {[[1]]|[[2]]} = §', q: 'Calculer ce quotient pour la première rampe.', a: 0.5, h: 'Elle monte de 1 m pour 2 m de long.' },
      { l: 'hauteur = [[7]] × 0,5 = § m', q: 'L’angle reste égal à 30°. Calculer la hauteur atteinte par une rampe de 7 m.', a: 3.5, h: 'Le quotient est le même pour toutes les rampes inclinées de 30°.' },
      { l: 'longueur × 0,5 = [[4]], donc longueur = § m', q: 'Calculer la longueur d’une rampe inclinée de 30° qui monte de 4 m.', a: 8, h: 'La hauteur est la moitié de la longueur.' }
    ],
    tab: false,
    d: ['Dans un triangle rectangle, *l’hypoténuse* est le côté {{en face de l’angle droit}}.', 'Le *côté opposé* à un angle aigu est {{en face de cet angle}}.', 'Le *côté adjacent* est le côté de l’angle droit qui {{touche cet angle}}.'],
    r: ['Le *cosinus* d’un angle aigu est le quotient {{côté adjacent sur hypoténuse}}.', '=> cos = {côté adjacent|hypoténuse}', 'Le *sinus* d’un angle aigu est le quotient {{côté opposé sur hypoténuse}}.', '=> sin = {côté opposé|hypoténuse}', 'La *tangente* d’un angle aigu est le quotient {{côté opposé sur côté adjacent}}.', '=> tan = {côté opposé|côté adjacent}', 'Ces trois nombres ne dépendent que {{de la mesure de l’angle}}.'],
    ap: ['ABC est un triangle rectangle en B. AC = 9 cm et l’angle en C mesure 30°. Calculer AB, en cm, avec sin(30°) = 0,5.', 4.5, 'AB = 9 × 0,5 = 4,5 cm'],
    apf: () => fg(150, rectangle(30, { AC: '9 cm', AB: '?', c: '30°' }, { l: 200, y: 124 }), 'Triangle ABC rectangle en B')
  },
  pythagore: pyth,
  b_pyth: pyth
};
