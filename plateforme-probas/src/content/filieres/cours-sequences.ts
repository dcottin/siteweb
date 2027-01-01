/**
 * Cours de filière des quatre séquences écrites section par section : la définition ne change pas,
 * mais son exemple reprend la situation de la filière. Clé = « série : section », puis titre de l'encadré.
 */
import type { BlocCours } from '../../engine/blocks';
import { nf, rnd } from '../../engine/format';
import { CL, fg, K, ln, rc, tt } from '../../engine/svg';
import type { FiliereId } from '../../data/filieres';
import { arbD, arbP, croise } from '../probas/outils';
import type { Metier } from './metiers';
import { CAS, CAS_ARBRE, CAS_LOI, OBJET, choix, combi, dessin, deux, devant, essais, groupes, legende, liste, loi, lot, modele, nomsGroupes, nuage, regulier, suivi } from './activites-sequences';
import { ech, par, plan, tab, trait } from './figures';

/** `s` : autre situation pour cet encadré ; `f: 'commune'` : garder la figure générale du cours */
export type ExempleCours = Omit<Partial<BlocCours>, 'f'> & { f?: string | 'commune'; s?: string };
export type CoursSection = (c: Metier, f: FiliereId) => Record<string, ExempleCours>;

const v4 = (v: number) => rnd(v, 4);
const eg = (v: number, d = 2) => `${Math.abs(v - rnd(v, d)) < 1e-9 ? '=' : '≈'} ${nf(rnd(v, d))}`;
const arcSvg = (x1: number, x2: number, y: number, h: number, c: string) => `<path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y - h * 2} ${x2} ${y}" fill="none" stroke="${c}" stroke-width="2.5"/>`;
const pointe = (x: number, y: number, c: string) => `<path d="M${x} ${y} l-7 -9 l11 -1 z" fill="${c}"/>`;

/** quatre termes et le nombre ajouté à chaque passage */
const sauts = (V: number[], r: number) =>
  fg(
    104,
    V.map((v, k) => {
      const x = 42 + k * 85;
      return rc(x - 29, 42, 58, 32, CL[1], 1, 8, K[1]) + tt(x, 64, nf(v), K[1], 17) + tt(x, 94, `rang ${k + 1}`, K[0], 12) + (k ? arcSvg(x - 78, x - 6, 38, 13, K[2]) + pointe(x - 6, 40, K[2]) + tt(x - 42, 18, `+ ${nf(r)}`, K[2], 14) : '');
    }).join(''),
    'On ajoute toujours le même nombre'
  );
/** les dix termes dans l'ordre ; un crochet par paire : premier et dernier, deuxième et avant-dernier… */
const paires = (V: number[]) => {
  const x = (k: number) => 20 + k * 33.3, C = [K[1], K[2], K[3], K[4], K[5]], h = (k: number) => 52 + (4 - k) * 19;
  return fg(
    158,
    V.map((v, k) => rc(x(k) - 15.5, 14, 31, 26, '#fff', 1, 6, C[Math.min(k, 9 - k)]) + tt(x(k), 32, nf(v), C[Math.min(k, 9 - k)], 12)).join('') +
      [0, 1, 2, 3, 4].map((k) => ln(x(k), 42, x(k), h(k), C[k], 2) + ln(x(9 - k), 42, x(9 - k), h(k), C[k], 2) + ln(x(k), h(k), x(9 - k), h(k), C[k], 2)).join('') +
      tt(170, 152, `5 paires, et chaque paire vaut ${nf(V[0] + V[9])}`, K[0], 14),
    `Cinq paires de termes : chaque paire vaut ${V[0] + V[9]}`
  );
};
/** deux ensembles qui se recoupent ; h = zones colorées (0 : A seul, 1 : commun, 2 : B seul) */
const venn = (v: (number | string)[], h: number[]) => {
  const L = 'M170 40 A60 60 0 0 1 170 132 A60 60 0 0 1 170 40', c = (k: number, i: number) => (h.includes(k) ? CL[i] : '#fff');
  return fg(
    172,
    `<rect x="16" y="6" width="308" height="160" rx="12" fill="#fff" stroke="${K[5]}" stroke-width="2.5"/><circle cx="131" cy="86" r="60" fill="${c(0, 1)}"/><circle cx="209" cy="86" r="60" fill="${c(2, 2)}"/><path d="${L}" fill="${c(1, 3)}"/>` +
      `<circle cx="131" cy="86" r="60" fill="none" stroke="${K[1]}" stroke-width="3"/><circle cx="209" cy="86" r="60" fill="none" stroke="${K[2]}" stroke-width="3"/>` +
      tt(62, 34, 'A', K[1], 20) + tt(278, 34, 'B', K[2], 20) + tt(108, 92, v[0], K[1], 17) + tt(170, 92, v[1], K[3], 17) + tt(232, 92, v[2], K[2], 17) + tt(300, 156, v[3], K[0], 16),
    'Diagramme des événements A et B'
  );
};
const separes = (a: number, b: number, reste: number) =>
  fg(
    150,
    `<rect x="16" y="6" width="308" height="138" rx="12" fill="#fff" stroke="${K[5]}" stroke-width="2.5"/><circle cx="96" cy="76" r="48" fill="${CL[1]}" stroke="${K[1]}" stroke-width="3"/><circle cx="222" cy="76" r="48" fill="${CL[2]}" stroke="${K[2]}" stroke-width="3"/>` +
      tt(38, 34, 'E', K[1], 20) + tt(282, 34, 'F', K[2], 20) + tt(96, 82, a, K[1], 18) + tt(222, 82, b, K[2], 18) + tt(298, 134, reste, K[0], 16),
    'Deux événements sans partie commune'
  );

export const COURS_SEQUENCES: Record<string, CoursSection> = {
  'ss1:0': (_c, f) => {
    const [, V] = liste(f);
    return {
      'Suite numérique': { f: tab([['Rang', [1, 2, 3, 4, 5]], ['Terme', V]]), lg: `Suite des relevés : le terme de rang 3 est ${V[2]}.` },
      "Écrire les termes d'une suite": { lg: `Suite des relevés : ${V.map((v, k) => `u~${k + 1} = ${v}`).join(' ; ')}.` }
    };
  },
  'ss1:1': (_c, f) => {
    const [, , a, b, u] = modele(f), A = a === 1 ? '' : `${a} × `, B = b ? ` + ${b}` : '';
    return { 'Formule explicite': { t2: `u~n = ${a === 1 ? '' : a}_n²${B}<br>u~6 = ${A}6²${B}<br>u~6 = ${A}36${B} = ${a * 36 + b}<br>Pour le numéro 6, il y a ${a * 36 + b} ${u}.` } };
  },
  'ss1:2': (_c, f) => {
    const [, V, yn, rang] = suivi(f), monte = V[4] > V[0], y1 = Math.ceil((Math.max(...V) + 4) / 10) * 10, [, s, a, b] = modele(f), B = b ? ` + ${b}` : '', A = a === 1 ? '' : a;
    return {
      'Sens de variation': { lg: `${V.join(' ; ')} : chaque terme est ${monte ? 'supérieur' : 'inférieur'} au précédent. La suite est ${monte ? 'croissante' : 'décroissante'}.` },
      'Représentation graphique': { f: nuage(V, yn, rang, 10, y1), lg: `Pour _n = 4, le terme est ${V[3]} : on place le point (4 ; ${V[3]}).` },
      'Suite et fonction': { s: `${s} La suite est définie par u~n = ${A}_n²${B}.`, lg: `La fonction _f définie par _f(_x) = ${A}_x²${B} est croissante pour _x ⩾ 1, donc la suite (u~n) est croissante.` }
    };
  },
  'ss2:0': (c) => {
    const z = regulier(c);
    return {
      'Suite arithmétique': { f: sauts([1, 2, 3, 4].map(z.V), z.d), lg: `Les valeurs forment une suite arithmétique de premier terme u~1 = ${z.u} et de raison _r = ${z.d}.` },
      'Reconnaître une suite arithmétique': { t2: `u~2 − u~1 = ${z.V(2)} − ${z.V(1)} = ${z.d}<br>u~3 − u~2 = ${z.V(3)} − ${z.V(2)} = ${z.d}<br>u~4 − u~3 = ${z.V(4)} − ${z.V(3)} = ${z.d}<br>Les différences sont égales : la suite est arithmétique, de raison ${z.d}.` }
    };
  },
  'ss2:1': (c) => {
    const z = regulier(c);
    return {
      "Terme de rang _n d'une suite arithmétique": { s: z.phrase, f: 'commune', t2: `u~20 = ${z.u} + (20 − 1) × ${z.d}<br>u~20 = ${z.u} + 19 × ${z.d}<br>u~20 = ${z.u} + ${19 * z.d} = ${z.V(20)}<br>Pour ${z.le} 20, la valeur est ${z.V(20)} ${z.uni}.` },
      'Raison calculée avec deux termes': { s: `Une suite arithmétique a pour premier terme u~1 = ${z.u}. Son sixième terme est u~6 = ${z.V(6)}.`, t2: `_r = {${z.V(6)} − ${z.u}|6 − 1}<br>_r = {${5 * z.d}|5} = ${z.d}` }
    };
  },
  'ss2:2': (c) => {
    const z = regulier(c), b = z.u - z.d;
    return {
      'Variation et représentation': { f: 'commune', lg: `Ici, _r = ${z.d}. La raison est positive : la suite est croissante.` },
      'Suite arithmétique et fonction affine': { lg: `u~n = ${z.u} + (_n − 1) × ${z.d} = ${z.d}_n ${b < 0 ? `− ${-b}` : `+ ${b}`}. On retrouve _r = ${z.d} et _b = ${z.u} − ${z.d} = ${b < 0 ? `−${-b}` : b}.` }
    };
  },
  'ss2:3': (c) => {
    const z = regulier(c), L = z.V(9) + Math.max(1, Math.floor(z.d / 2)), x = 1 + (L - z.u) / z.d;
    return { 'Trouver à partir de quel rang un seuil est dépassé': { t2: `${z.u} + (_x − 1) × ${z.d} = ${L}<br>_x − 1 = {${L - z.u}|${z.d}}, donc _x ${eg(x)}<br>Premier entier plus grand : 10<br>u~9 = ${z.V(9)} et u~10 = ${z.V(10)}<br>Le seuil ${L} est dépassé à partir ${z.r.le === 'la' ? 'de la' : 'du'} ${z.rang} 10.` } };
  },
  'ss3:0': (c) => {
    const z = regulier(c), T = z.u + z.V(10), V = Array.from({ length: 10 }, (_, k) => z.V(k + 1));
    return {
      'Somme des termes': { lg: `_S = ${V[0]} + ${V[1]} + ${V[2]} + … + ${V[9]}. Cette somme a 10 termes.` },
      "Somme des termes d'une suite arithmétique": { f: paires(V), lg: `_S = {10 × (${z.u} + ${V[9]})|2} = {${nf(10 * T)}|2} = ${nf(5 * T)} ${z.uni}` }
    };
  },

  'sq2a:0': (_c, f) => {
    const { n, a, L } = lot(f), w = OBJET(f);
    return {
      'Expérience aléatoire': { lg: `On prend ${w.un} au hasard : il y a ${n} issues, une par ${w.n}. L'univers Ω est l'ensemble des ${n} ${w.s}.` },
      Événement: { lg: `L'événement A « ${L.evt[0]} » est formé de ${a} issues : les ${a} ${L.noms[0]}.` }
    };
  },
  'sq2a:1': (_c, f) => {
    const { n, a, L } = lot(f);
    return { 'Cas où toutes les issues ont la même chance': { t2: `A : « ${L.evt[0]} »<br>P(A) = {${a}|${n}} = ${nf(a / n)}<br>L'événement A a ${nf(v4((a / n) * 100))} % de chances de se produire.` } };
  },
  'sq2a:2': (_c, f) => {
    const { n, a, b, L } = lot(f), w = OBJET(f), p = a / n;
    return {
      'Événement contraire': { lg: `¬A se produit quand on prend l'un${w.e} des ${n - a} autres ${w.s} : ${b} ${L.noms[1]} et ${n - a - b} ${L.noms[2]}.` },
      "Probabilité de l'événement contraire": { lg: `P(¬A) = 1 − P(A) = 1 − ${nf(p)} = ${nf(v4(1 - p))}` }
    };
  },
  'sq2b:0': (_c, f) => {
    const { p, k, G, E } = essais(f), F = G.map((g) => v4(g / 50));
    return {
      'Prévoir un nombre de résultats': { lg: `Sur 50 ${E.unite} : ${nf(p)} × 50 = ${k} en moyenne.` },
      Échantillon: { lg: `Le relevé 1 est un échantillon de taille 50. La fréquence est {${G[0]}|50} = ${nf(F[0])}.` },
      "Fluctuation d'échantillonnage": { lg: `Les cinq relevés donnent cinq fréquences : ${F.map((v) => nf(v)).join(' ; ')}.` },
      'Étendue des fréquences': { lg: `Étendue des cinq fréquences : ${nf(Math.max(...F))} − ${nf(Math.min(...F))} = ${nf(v4(Math.max(...F) - Math.min(...F)))}` }
    };
  },
  'sq2b:1': (_c, f) => {
    const { p, E } = essais(f), g = (n: number) => p + (p * 0.75 * Math.cos(n / 55) * 7) / Math.sqrt(n + 48), y1 = rnd(Math.ceil(p * 20) / 10, 1);
    return {
      'Stabilisation de la fréquence': {
        f: fg(210, plan({ x1: 2000, y1, px: 500, py: y1 / 4, xn: E.unite, yn: 'fréquence' }, (X, Y) => ln(X(0), Y(p), X(2000), Y(p), K[2], 2, '6 5') + trait(X, Y, ech(g, 1, 2000, 160), K[1], 2.5)), 'Fréquence obtenue selon le nombre d’observations'),
        lg: `La fréquence se stabilise autour de ${nf(p)}, la probabilité (ligne en pointillés).`
      }
    };
  },
  'sq2b:2': (_c, f) => {
    const { p, E } = essais(f), a = Math.max(1, Math.round(20 * p * 1.6)), b = Math.round(2000 * p * 1.6);
    return { 'Comparer une fréquence et une probabilité': { t2: `Probabilité : ${nf(p)}<br>Sur 20 ${E.unite} : {${a}|20} = ${nf(a / 20)}. L'échantillon est petit : l'écart peut être dû au hasard.<br>Sur 2 000 ${E.unite} : {${nf(b)}|2 000} = ${nf(v4(b / 2000))}. L'échantillon est très grand : l'écart est suspect.` } };
  },
  'sq2c:0': (_c, f) => {
    const { E, n } = choix(f), T = n[0] * n[1];
    return { 'Dénombrer avec un tableau à double entrée': { t2: `Nombre de cases : ${n[0]} × ${n[1]} = ${T}<br>Une seule case réunit « ${E[0].v[0]} » et « ${E[1].v[0]} ».<br>La probabilité de ce choix est {1|${T}}.` } };
  },
  'sq2c:1': (_c, f) => {
    const { E, n } = choix(f), T = n[0] * n[1] * n[2], k = n[1] * n[2];
    return {
      'Arbre de dénombrement': { f: `<div class="mots-devant">${devant(arbD(E.map((e) => () => e.l), { bon: (ch: string[]) => ch[0] === E[0].l[0] }))}</div><p>${legende(E).replace(/ (mm|mL)\b/g, '\u00a0$1')}</p>`, lg: `Les ${k} chemins orange commencent par le choix « ${E[0].v[0]} ».` },
      'Dénombrer avec un arbre': { t2: `Nombre total de chemins : ${n[0]} × ${n[1]} × ${n[2]} = ${T}<br>Chemins qui commencent par « ${E[0].v[0]} » : ${k}<br>La probabilité de ce premier choix est {${k}|${T}}.` }
    };
  },

  'sq1a:0': (_c, f) => {
    const { V, L } = loi(f), w = CAS_LOI(f);
    return {
      'Loi de probabilité': { f: croise(L.issues, [['Probabilité', ...V.map((v) => nf(v / 200))]], L.titre), lg: `Somme des probabilités : ${V.map((v) => nf(v / 200)).join(' + ')} = 1` },
      Équiprobabilité: { lg: `Les 200 ${w.s} ont la même chance d'être ${w.fem ? 'choisies' : 'choisis'} : la probabilité de chaque ${w.n} est {1|200} = 0,005.` }
    };
  },
  'sq1a:1': (_c, f) => {
    const { V } = loi(f);
    return { "Probabilité d'un événement": { lg: `P(E) = ${nf(V[2] / 200)} + ${nf(V[3] / 200)} = ${nf(v4((V[2] + V[3]) / 200))}` } };
  },
  'sq1a:2': (_c, f) => {
    const p = loi(f).V[0] / 200;
    return { "Probabilité de l'événement contraire": { lg: `P(¬E) = 1 − P(E) = 1 − ${nf(p)} = ${nf(v4(1 - p))}` } };
  },
  'sq1b:0': (_c, f) => {
    const { a, b, i, n, u, Z } = combi(f), w = CAS(f), V = [a - i, i, b - i, n - u], s = `${Z.intro(n)} On note A : « ${Z.A} » et B : « ${Z.B} ». ${a} ${w.s} réalisent A. ${b} ${w.s} réalisent B. ${i} ${w.s} réalisent à la fois A et B.`;
    return {
      Intersection: { s, f: venn(V, [1]), lg: `${i} ${w.s} réalisent A ∩ B : ${w.fem ? 'elles' : 'ils'} réalisent A et B à la fois.` },
      Réunion: { s, f: venn(V, [0, 1, 2]), lg: `${u} ${w.s} réalisent A ∪ B : ${a - i} + ${i} + ${b - i} = ${u}` }
    };
  },
  'sq1b:1': (_c, f) => {
    const { a, b, i, n, u } = combi(f);
    return { "Probabilité d'une réunion": { lg: `P(A ∪ B) = ${nf(a / n)} + ${nf(b / n)} − ${nf(i / n)} = ${nf(v4(u / n))}` } };
  },
  'sq1b:2': (_c, f) => {
    const { V } = loi(f);
    return { 'Événements incompatibles': { f: separes(V[0], V[1], V[2] + V[3]), lg: `E et F n'ont aucune partie commune : P(E ∪ F) = ${nf(V[0] / 200)} + ${nf(V[1] / 200)} = ${nf(v4((V[0] + V[1]) / 200))}` } };
  },
  'sq1c:0': (_c, f) => {
    const { g1, g2, k1, k2, t, Z } = groupes(f), [G1, G2, verbe, L1, L2, C1, C2] = nomsGroupes(f);
    return {
      'Fréquence conditionnelle': {
        s: `${Z.intro(200)} Premier groupe : ${g1} ${G1}. Second groupe : ${g2} ${G2}.`,
        f: croise([C1, C2, 'Total'], [[L1, k1, g1 - k1, g1], [L2, k2, g2 - k2, g2], ['Total', t, 200 - t, 200]], ''),
        lg: `Parmi les ${g1} ${G1}, ${k1} ${verbe}. La fréquence dans ce groupe est {${k1}|${g1}} = ${nf(k1 / g1)}.`
      }
    };
  },
  'sq1c:1': (_c, f) => {
    const { g1, k1 } = groupes(f);
    return {
      'Probabilité conditionnelle': { lg: `P[A](B) = {${k1}|${g1}} = ${nf(k1 / g1)} : quand on sait que A est réalisé, la probabilité de B est ${nf(k1 / g1)}.` },
      'Calculer une probabilité conditionnelle': { lg: `P[A](B) = {${nf(k1 / 200)}|${nf(g1 / 200)}} = ${nf(k1 / g1)}` }
    };
  },
  'sq1c:2': (_c, f) => {
    const { g1, k1, t } = groupes(f);
    return { "L'ordre compte": { lg: `P[A](B) = {${k1}|${g1}} = ${nf(k1 / g1)}, mais P[B](A) = {${k1}|${t}} ${eg(k1 / t)}.` } };
  },

  'sqTa:0': (_c, f) => {
    const z = deux(f), c = (x: number) => `${nf(x)} + ${nf(v4(1 - x))} = 1`;
    return {
      'Arbre pondéré': { f: dessin(z), lg: `La branche qui va de A à B porte P[A](B) = ${nf(z.qA)}.` },
      'Somme des branches': { f: dessin(z), lg: `${c(z.pA)} ; ${c(z.qA)} ; ${c(z.qn)}` }
    };
  },
  'sqTa:1': (_c, f) => {
    const z = deux(f);
    return { "Probabilité d'un chemin": { f: dessin(z, [0]), lg: `P(A ∩ B) = ${nf(z.pA)} × ${nf(z.qA)} = ${nf(v4(z.pA * z.qA))}` } };
  },
  'sqTb:0': (_c, f) => {
    const z = deux(f), a = v4(z.pA * z.qA), b = v4((1 - z.pA) * z.qn);
    return {
      'Probabilité totale': { f: dessin(z, [0, 2]), lg: `P(B) = ${nf(a)} + ${nf(b)} = ${nf(v4(a + b))}` },
      'Calculer avec un arbre': { t2: `Chemins qui mènent à B : A puis B, et ¬A puis B<br>${nf(z.pA)} × ${nf(z.qA)} = ${nf(a)}<br>${nf(v4(1 - z.pA))} × ${nf(z.qn)} = ${nf(b)}<br>P(B) = ${nf(a)} + ${nf(b)} = ${nf(v4(a + b))}` }
    };
  },
  'sqTb:1': (_c, f) => {
    const z = deux(f), a = v4(z.pA * z.qA), b = v4((1 - z.pA) * z.qn), t = v4(a + b), w = CAS_ARBRE(f);
    return { "Calculer P[B](A) quand l'arbre commence par A": { t2: `P(A ∩ B) = ${nf(z.pA)} × ${nf(z.qA)} = ${nf(a)}<br>P(B) = ${nf(a)} + ${nf(b)} = ${nf(t)}<br>P[B](A) = {${nf(a)}|${nf(t)}} ${eg(a / t)}<br>Parmi les ${w.s} qui réalisent B, environ ${nf(rnd((a / t) * 100, 0))} % réalisent A.` } };
  },
  'sqTc:0': (_c, f) => {
    const z = deux(f), p = v4(z.t / 1000);
    return {
      'Événements indépendants': { lg: `P[J](B) = ${nf(p)} et P(B) = ${nf(p)} : J et B sont indépendants. Mais P[A](B) = ${nf(z.qA)} : A et B ne sont pas indépendants.` },
      "Reconnaître l'indépendance": { lg: `P(J) × P(B) = 0,5 × ${nf(p)} = ${nf(v4(p / 2))} et P(J ∩ B) = {${z.t}|2 000} = ${nf(v4(z.t / 2000))} : J et B sont indépendants.` }
    };
  },
  'sqTc:1': (_c, f) => {
    const [p, q] = par(f, [[0.1, 0.2], [0.2, 0.1], [0.1, 0.1], [0.2, 0.3], [0.1, 0.3]]), no = v4((1 - p) * (1 - q)), n = (s: string) => `<tspan text-decoration="overline">${s}</tspan>`;
    const arbreEF = (g: number[]) => arbP(['E', n('E')], [nf(p), nf(1 - p)], ['F', n('F'), 'F', n('F')], [nf(q), nf(1 - q), nf(q), nf(1 - q)], { g });
    return {
      'Épreuves indépendantes': { f: arbreEF([0]), lg: `P(E ∩ F) = ${nf(p)} × ${nf(q)} = ${nf(v4(p * q))}` },
      'Calculer la probabilité de « au moins un »': { f: arbreEF([3]), t2: `Événement contraire : aucun des deux ne se produit.<br>P(¬E ∩ ¬F) = ${nf(1 - p)} × ${nf(1 - q)} = ${nf(no)}<br>P(« au moins un ») = 1 − ${nf(no)} = ${nf(v4(1 - no))}` }
    };
  },
  'sqTc:2': (_c, f) => {
    const a = par(f, [4, 3, 6, 2, 5]);
    return { 'Avec ou sans remise': { lg: `Avec remise : P[A](B) = {${a}|10} = ${nf(a / 10)}. Sans remise : P[A](B) = {${a - 1}|9} ${eg((a - 1) / 9)}.` } };
  }
};
