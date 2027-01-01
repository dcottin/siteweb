/**
 * Schéma des situations de métier des exercices, des séances « Ma filière » et des problèmes.
 * Les nombres sont lus dans l'énoncé tiré au sort : le schéma suit donc chaque nouveau tirage.
 * Les situations absentes de la table ont déjà un tableau, un graphique ou un programme, ou portent sur une fonction
 * dont la courbe donnerait la réponse.
 */
import {
  CL, GRIS, K, NUIT, accolade, barre, boite, cercle, ci, cote, cylindre, etapesSchema, figure, hTicket, lignes, ln, mot, pave, pile, prix, rang, rc, sauts, ticket, vers
} from '../../engine/schemas';
import type { FiliereId } from '../../data/filieres';
import { SCHEMAS, axe, cible, deux, donnees, grad, repereM, service, valeur, type Donnees, type Schema } from './schemas';
import { ech, plan, trait } from './figures';
import type { Metier } from './metiers';
import type { Theme } from './outils';
import * as S from './themes-seconde';
import * as P from './themes-premiere';
import * as T from './themes-terminale';

const NB = '(\\d[\\d\\u202f]*(?:,\\d+)?)';
/** groupes d'une expression où # désigne un nombre ; message clair si l'énoncé a changé */
const lire = (z: Donnees, r: string): string[] => {
  const m = z.s.match(new RegExp(r.replace(/#/g, NB)));
  if (!m) throw new Error(`Schéma : « ${r} » absent de « ${z.s.slice(0, 120)} »`);
  return m.slice(1);
};
const tous = (z: Donnees, r: string): string[][] => [...z.s.matchAll(new RegExp(r.replace(/#/g, NB), 'g'))].map((m) => m.slice(1));
const court = (t: string) => t.split(/ (?:de|d’|en|à) /)[0].split(' d’')[0];
const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const rangDe = (z: Donnees): string => (/premier jour|le jour|veille/.test(z.s) ? 'jour' : /première année|l’année/.test(z.s) ? 'année' : /premier mois/.test(z.s) ? 'mois' : 'semaine');

const progression = (fin: (z: Donnees) => { total?: string } = () => ({})): Schema => (z) => {
  const r = rangDe(z), [a, b] = lire(z, '#\\D+?premi\\D+?#');
  return sauts({ v: [a, '?', '?', '…'], r: [`${r} 1`, `${r} 2`, `${r} 3`, ''], op: `+ ${b}`, ...fin(z) }, 'Progression régulière');
};
type Etapes = Parameters<typeof etapesSchema>[0];
/** hausse en pourcentage d'une année à l'autre */
const hausse = (z: Donnees, titre?: string): Etapes => {
  const [d, p] = lire(z, '# \\D+? la première (année|semaine)'), [t] = lire(z, 'augmente de # %');
  return { titre, v: [d, '?', '?', '…'], r: [`${p} 1`, `${p} 2`, `${p} 3`, ''], op: `+ ${t} %` };
};
const baisse = (z: Donnees, titre?: string): Etapes => {
  const [d, t] = lire(z, '(?:acheté\\S*|coûte) # €\\D+?# %');
  return { titre, v: [`${d} €`, '?', '?', '…'], r: ['achat', '1 an', '2 ans', ''], op: `− ${t} %` };
};
const deuxSituations: Schema = (z) => deux(hausse(z, 'Première situation'), baisse(z, 'Deuxième situation'), 'Deux évolutions');
/** prix de départ, puis évolutions successives */
const evolutions = (y: number, nom: string, p: string, ops: string[]): string => {
  const n = ops.length + 1, l = n === 2 ? 100 : 78, pas = (336 - l) / (n - 1);
  return (nom ? mot(4, y + 14, nom, { a: 'start' }) : '') + Array.from({ length: n }, (_, k) => prix(2 + k * pas, y + 26, l, k ? '? €' : `${p} €`, k ? { f: '#FFF6D6' } : {}) + (k ? vers(2 + (k - 1) * pas + l + 4, y + 41, 2 + k * pas - 3, y + 41, K[2]) + mot(2 + (k - 1) * pas + l + (pas - l) / 2, y + (n === 2 ? 34 : 20), ops[k - 1], { c: K[2], z: n === 2 ? 14 : 12.5 }) : '')).join('');
};
const signe = (t: string) => (/baisse|diminue|perd/.test(t) ? '−' : '+');
/** pavé droit et cylindre de l'énoncé, dessinés côte à côte */
const solides: Schema = (z) => {
  const [L, l, h] = lire(z, 'longueur # \\S+, de largeur # \\S+ et de hauteur #'), [d, H] = lire(z, 'diamètre # \\S+ et de hauteur #'), u = lire(z, 'longueur # (\\S+?),')[1], c = lire(z, 'longueur # (\\S+?),.*?diamètre # (\\S+)')[3];
  const e = Math.min(96 / valeur(L), 90 / valeur(h)), pr = Math.min(60, valeur(l) * e), lo = valeur(L) * e, ha = Math.max(20, valeur(h) * e), f = Math.min(62 / valeur(d), 104 / valeur(H)), r = Math.max(13, Math.min(31, (valeur(d) * f) / 2)), hc = Math.max(20, valeur(H) * f);
  return figure(192, pave(8, 158, lo, ha, pr, { t: [`${L} ${u}`, `${l} ${u}`, `${h} ${u}`] }) + cylindre(248, 158, r, hc, [`${d} ${c}`, `${H} ${c}`]), 'Pavé droit et cylindre');
};
const points = (z: Donnees): [string, number, number][] => [...z.s.matchAll(/\b([ABC])\((−?\d+(?:,\d+)?) ; (−?\d+(?:,\d+)?)\)/g)].map((m) => [m[1], +m[2].replace('−', '-').replace(',', '.'), +m[3].replace('−', '-').replace(',', '.')]);
const repere = (Q: [string, number, number][], fleche: boolean): string => {
  const xs = Q.map((q) => q[1]), ys = Q.map((q) => q[2]), x0 = Math.min(0, ...xs) - 1, y0 = Math.min(0, ...ys) - 1;
  let x1 = Math.max(3, ...xs) + 1; const y1 = Math.max(3, ...ys) + 1;
  x1 = Math.max(x1, x0 + Math.ceil((y1 - y0) * 1.15));
  return repereM({ x0, x1, y0, y1, ...(x1 - x0 > 10 ? { lab: 2 } : {}) }, (X, Y) => (fleche ? vers(X(xs[0]), Y(ys[0]), X(xs[1]), Y(ys[1]), K[1], 3) : '') + Q.map(([n, x, y], k) => ci(X(x), Y(y), 5.5, K[k === 1 ? 2 : 4]) + mot(X(x) + ((fleche && !k) || x < 0 ? -12 : 12), Y(y) + (fleche && !k && y ? 16 : -8), n, { c: K[k === 1 ? 2 : 4], z: 16, h: true })).join('')).replace('Repère gradué en mètres', 'Points placés dans un repère');
};
/** repère de l'espace : deux points avec leurs traits de rappel */
const espace: Schema = (z) => {
  const Q = [...z.s.matchAll(/\b([AB])\((−?\d+) ; (−?\d+) ; (−?\d+)\)/g)].map((m) => [m[1], ...m.slice(2).map((t) => +t.replace('−', '-'))] as [string, number, number, number]);
  const mx = Math.max(...Q.map((q) => q[1])), my = Math.max(...Q.map((q) => q[2])), mh = Math.max(...Q.map((q) => q[3])), ex = 64 / mx, ey = 170 / my, eh = 116 / mh, O = [104, 146], f = (x: number, y: number, h: number): [number, number] => [O[0] + y * ey - x * ex, O[1] - h * eh + x * ex * 0.62];
  const axeV = (q: [number, number], t: string, dx: number, dy: number) => vers(O[0], O[1], q[0], q[1]) + mot(q[0] + dx, q[1] + dy, t, { z: 16 });
  return figure(214, axeV(f(mx * 1.3, 0, 0), '_x', -10, 4) + axeV([O[0] + 214, O[1]], '_y', 8, 16) + axeV([O[0], 12], '_z', -14, 8) + Q.map(([n, x, y, h], k) => { const p = f(x, y, h), b = f(x, y, 0), a = f(x, 0, 0), c = K[k ? 2 : 4]; return ln(a[0], a[1], b[0], b[1], GRIS, 1.5, '5 4') + ln(b[0], b[1], ...f(0, y, 0), GRIS, 1.5, '5 4') + ln(b[0], b[1], p[0], p[1], c, 1.8, '5 4') + cible(p[0], p[1], c) + mot(p[0] + 15, p[1] + 1, n, { c, z: 16, h: true }); }).join(''), 'Points A et B dans l’espace');
};
const relevesBarres: Schema = (z) => {
  const L = lire(z, '\\[([^\\]]+)\\]')[0].split(',').map((t) => t.trim()), m = Math.max(...L.map(valeur)), p = 334 / L.length;
  return figure(146, L.map((t, k) => { const h = (valeur(t) / m) * 90; return rc(16 + k * p, 116 - h, p - 24, h, K[1], 1, 4) + mot(4 + (k + 0.5) * p, 110 - h, t) + mot(4 + (k + 0.5) * p, 134, `relevé ${k + 1}`, { z: 12, c: GRIS }); }).join('') + ln(4, 116, 336, 116, NUIT, 2), 'Cinq relevés');
};

const DEUX_LOTS = (z: Donnees) => tous(z, 'commande de # (.+?) et # (.+?) coûte # €');

export const EXOS = new Map<Theme, Schema>([
  /* ---------- Seconde ---------- */
  [S.panier, (z) => { const [n, a, p, m, b, q] = lire(z, 'commande # (.+?) à # € pièce et # (.+?) à # €'), [l] = lire(z, 'livraison coûte # €'); return figure(hTicket(3, true) + 2, ticket(40, 2, 260, 'Commande', [[`${n} ${court(a)} à ${p} €`, '? €'], [`${m} ${court(b)} à ${q} €`, '? €'], ['Livraison', `${l} €`]], ['Total à payer', '? €']), 'Commande à calculer'); }],
  [S.fractions, (z) => { const [n, a] = lire(z, 'stock de # (.+?)\\.'), F = [...z.s.matchAll(/\{(\d+)\|(\d+)\}/g)].map((m) => [m[0], +m[1] / +m[2]] as [string, number]), l = 328, x1 = 6 + l * F[0][1], x2 = x1 + l * F[1][1]; return figure(132, accolade(6, 334, 30, `${n} ${court(a)} en stock`) + rc(6, 34, l * F[0][1], 44, CL[1], 1, 0, K[1]) + rc(x1, 34, x2 - x1, 44, CL[2], 1, 0, K[2]) + rc(x2, 34, 334 - x2, 44, '#fff', 1, 0, K[5]) + mot((6 + x1) / 2, 60, F[0][0], { z: 14 }) + mot((x1 + x2) / 2, 60, F[1][0], { z: 14 }) + (334 - x2 > 20 ? mot((x2 + 334) / 2, 62, '?', { z: 15, c: K[4] }) : '') + ci(14, 102, 6, K[1]) + mot(26, 106, 'première commande', { a: 'start', z: 12.5 }) + ci(178, 102, 6, K[2]) + mot(190, 106, 'deuxième commande', { a: 'start', z: 12.5 }) + mot(6, 127, 'en blanc : ce qui reste', { a: 'start', z: 12.5, c: GRIS }), 'Stock partagé'); }],
  [S.proportion, (z) => { const [n, a, q, u] = lire(z, 'Pour \\S+ # (.+?), il faut # (\\S+)'), p = Math.min(30, 320 / valeur(n)); return figure(p + 60, mot(6, 16, `${n} ${court(a)}`, { a: 'start' }) + rang(6, 24, valeur(n), p, 1) + accolade(6, 4 + valeur(n) * p, 28 + p, `${q} ${u}`, true, K[2]), 'Quantité nécessaire'); }],
  [S.coef, (z) => { const L = tous(z, '(Le prix d[^.]*?), fixé à # €, (\\S+) de # %'); return figure(158, L.map(([t, p, s, v], k) => evolutions(2 + k * 76, maj(t.replace(/^Le prix (de |d’)/, '').replace(/ (de|d’)(?= ?(visite|fixation)).*$/, '')), p, [`${signe(s)} ${v} %`])).join(''), 'Deux évolutions de prix'); }],
  [S.taux, (z) => { const L = tous(z, '([A-ZÉ][a-zéû]+) : # '), m = Math.max(...L.map(([, v]) => valeur(v))); return figure(176, L.map(([t, v], k) => { const h = (valeur(v) / m) * 84; return rc(24 + k * 110, 142 - h, 70, h, K[1], 1, 4) + mot(59 + k * 110, 142 - h + 18, v, { c: '#fff', z: 14 }) + mot(59 + k * 110, 162, t) + (k ? vers(59 + (k - 1) * 110 + 8, 38, 59 + k * 110 - 8, 38, K[2]) + mot(59 + (k - 0.5) * 110, 28, '? %', { c: K[2], z: 15 }) : ''); }).join('') + ln(6, 142, 334, 142, NUIT, 2), 'Relevés de trois mois'); }],
  [S.tva, (z) => { const [p] = lire(z, 'hors taxes de # €'), [t] = lire(z, 'TVA est de # %'); return figure(hTicket(2, true) + 2, ticket(50, 2, 240, 'Facture', [['Prix hors taxes', `${p} €`], [`TVA : ${t} %`, '? €']], ['Prix toutes taxes', '? €']), 'Facture avec TVA'); }],
  [S.marge, (z) => { const [n, , a] = lire(z, 'lot de # (.+?) à # € pièce'), [v] = lire(z, 'au prix de # €'), [f] = lire(z, 'lot sont de # €'); return figure(140, mot(6, 14, 'pour un article', { a: 'start', c: GRIS }) + barre(6, 22, 328, [{ t: `achat : ${a} €`, v: 3, c: 1 }, { t: 'marge : ? €', v: 1.4, c: 2 }], 40) + accolade(6, 334, 66, `prix de vente : ${v} €`, true, K[4]) + mot(170, 120, `${n} articles ; livraison du lot : ${f} €`) + mot(170, 138, 'schéma sans échelle', { c: GRIS, z: 12 }), 'Achat et revente d’un article'); }],
  [S.intsimp, (z) => { const [c, t, m] = lire(z, 'place # € .*?taux annuel de # %, pendant # mois'); return sauts({ v: [`${c} €`, '? €'], r: ['départ', `après ${m} mois`], op: '+ intérêts', note: `Taux annuel : ${t} %` }, 'Placement à intérêts simples'); }],
  [S.equation, service],
  [S.inequation, (z) => service(z)],
  [S.systeme, (z) => figure(hTicket(2, true) + 2, DEUX_LOTS(z).map(([n, a, m, b, t], k) => ticket(4 + k * 170, 2, 162, k ? 'Deuxième commande' : 'Première commande', [[`${n} ${court(a)}`, k || !a ? '' : ''], [`${m} ${court(b)}`, '']], ['Total', `${t} €`])).join(''), 'Deux commandes')],
  [S.fonction, service],
  [S.affineT, (z) => figure(hTicket(1, true) + 2, tous(z, 'Pour # ([^,.]+?), le prix est de # €').map(([n, u, p], k) => ticket(4 + k * 170, 2, 162, `Facture ${k + 1}`, [[`${n} ${u}`, '']], ['Total', `${p} €`])).join(''), 'Deux factures')],
  [S.quartiles, (z) => { const V = lire(z, 'série rangée : ([^.]+)\\.')[0].split(' ; ').map(valeur), u = (z.s.match(/\(en ([^)]+)\)/) || ['', ''])[1]; return axe([{ v: V, c: 1 }], grad(V), ({ min: 'minutes', '€': 'euros' } as Record<string, string>)[u] ?? u); }],
  [S.volumeT, solides],
  [S.pyboucle, progression()],

  /* ---------- Première ---------- */
  [P.suiteT, (z) => { const L = tous(z, '(Première|Deuxième) série : ([\\d ;,]+)\\.'), r = rangDe(z); return pile(L.map(([t, v], k) => { const V = v.split(' ; '); return etapesSchema({ titre: `${t} série`, v: V, r: V.map((_, j) => `${r === 'semaine' ? 'sem.' : r} ${j + 1}`), op: '+ ?', c: k ? 3 : 1 }); }), 'Deux séries de relevés', 10); }],
  [P.arith, progression()],
  [P.somme, progression((z) => ({ total: `somme des ${lire(z, 'des # premiers termes')[0]} premiers termes : S = ?` }))],
  [P.tangente, (z) => {
    const [c2, b] = lire(z, '_f\\(_x\\) = (\\d*)_x(?:²|\\^\\{2\\}) \\+ (\\d*)_x'), k = +(c2 || 1), B = +(b || 1), a = +lire(z, 'd’abscisse #')[0], [x, y] = [+lire(z, 'B\\(# ;')[0], +lire(z, 'B\\(\\d+ ; #')[0]], f = (t: number) => k * t * t + B * t, m = (y - f(a)) / (x - a), x1 = a + 2, y1 = Math.ceil((f(x1) + 1) / 10) * 10;
    return figure(226, plan({ x1, y1, px: 1, py: y1 > 60 ? 20 : 10, xn: 'x', yn: 'y', h: 222 }, (X, Y) => trait(X, Y, ech(f, 0, Math.min(x1, (-B + Math.sqrt(B * B + 4 * k * y1)) / (2 * k)))) + ln(X(Math.max(0, a - f(a) / m)), Y(Math.max(0, f(a) - a * m)), X(x1 - 0.4), Y(f(a) + m * (x1 - 0.4 - a)), K[2], 2.6) + ci(X(a), Y(f(a)), 5.5, K[4]) + ci(X(x), Y(y), 5.5, K[2]) + mot(X(a) - 13, Y(f(a)) - 6, 'A', { c: K[4], z: 16, h: true }) + mot(X(x) + 13, Y(y) + 14, 'B', { c: K[2], z: 16, h: true })), 'Courbe et tangente au point A');
  }],
  [P.extremum, (z) => { const [b] = lire(z, 'bordure de # m'); return figure(176, rc(80, 14, 180, 104, CL[3], 1, 0, K[2]).replace('stroke-width="2"', 'stroke-width="5"') + mot(170, 71, 'zone à couvrir') + cote(66, 118, 66, 14, '_x m', { a: 'end', dx: -6 }) + cote(80, 132, 260, 132, 'longueur : ?', { dy: 19 }) + mot(170, 172, `en orange : ${b} m de bordure en tout`, { c: K[2] }), 'Zone rectangulaire entourée d’une bordure'); }],
  [P.evolsucc, (z) => { const [p] = lire(z, 'de # € au départ'), E = tous(z, '(augmente|baisse) de # %'); return figure(66, evolutions(-4, '', p, E.map(([s, v]) => `${signe(s)} ${v} %`)), 'Deux évolutions successives'); }],
  [P.couts, (z) => { const [c, v] = lire(z, 'coûte # € et il est vendu # €'), [f] = lire(z, 'fixes du mois sont de # €'); return figure(hTicket(2, true) + 2, ticket(2, 2, 164, 'Coût du mois', [['Coûts fixes', `${f} €`], ['Par lot', `${c} €`]], ['Total', '?']) + ticket(174, 2, 164, 'Recette du mois', [['Par lot', `${v} €`], ['', '']], ['Total', '?']), 'Coût et recette'); }],
  [P.tabajust, (z) => { const [a, b] = lire(z, 'tableur : (.+?) dans la colonne A, (.+?) dans la colonne B'), C = [[6, 30], [36, 148], [184, 148]]; return figure(132, C.map(([x, l], k) => rc(x, 4, l, 22, CL[5], 1, 0, K[5]) + mot(x + l / 2, 20, ['', 'A', 'B'][k])).join('') + [0, 1, 2].map((r) => C.map(([x, l], k) => rc(x, 26 + (r ? 38 + (r - 1) * 26 : 0), l, r ? 26 : 38, k ? '#fff' : CL[5], 1, 0, K[5]) + (k ? (r ? '' : lignes(x + l / 2, 45, a && (k === 1 ? a : b).length > 20 ? [(k === 1 ? a : b).replace(/ \(.*/, ''), ((k === 1 ? a : b).match(/\(.*/) || [''])[0]].filter(Boolean) : [k === 1 ? a : b], { z: 12 })) : mot(x + l / 2, r ? 44 + 12 + (r - 1) * 26 + 26 : 50, `${r + 1}`, { c: GRIS }))).join('')).join('') + [110, 258].map((x) => mot(x, 82, '…', { z: 18, c: GRIS }) + mot(x, 108, '…', { z: 18, c: GRIS })).join(''), 'Début de la feuille de calcul'); }],
  [P.vecteursT, (z) => repere(points(z).slice(0, 2), true)],
  [P.sections, solides],
  [P.agrandir, (z) => { const [L, l, h] = lire(z, 'longueur # \\S+, de largeur # \\S+ et de hauteur #'), u = lire(z, 'longueur # (\\S+?),')[1], [k] = lire(z, 'multipliant toutes les longueurs par #'), q = valeur(k), G = Math.max(1, q), larg = (valeur(L) + 0.64 * valeur(l)) * G, e = Math.min(112 / larg, 84 / (valeur(h) * G)), D = (x: number, m: number, t?: [string, string, string]) => pave(x, 150, valeur(L) * e * m, valeur(h) * e * m, valeur(l) * e * m * 0.75, t ? { t } : { f: 2 }); return figure(184, D(6, 1, [`${L} ${u}`, `${l} ${u}`, `${h} ${u}`]) + D(206, q) + vers(158, 100, 196, 100, K[2]) + mot(176, 90, `× ${k}`, { c: K[2], z: 15 }) + mot(262, 174, 'deuxième modèle', { c: K[2] }), 'Pavé droit et modèle agrandi'); }],
  [P.pyfonc, service],
  [P.pyliste, relevesBarres],

  /* ---------- Terminale ---------- */
  [T.geoReco, deuxSituations],
  [T.geoTerme, deuxSituations],
  [T.geoSomme, (z) => sauts({ ...hausse(z), total: `somme des ${lire(z, 'des # premiers termes')[0]} premiers termes : S = ?` }, 'Évolution et somme')],
  [T.expoT, (z) => sauts(baisse(z), 'Perte de valeur')],
  [T.expineq, deuxSituations],
  [T.extremum3, (z) => SCHEMAS.l_degre3(z)],
  [T.interetsT, (z) => { const [c, t] = lire(z, 'place # € .*?taux annuel de # %'); return sauts({ v: [`${c} €`, '?', '?', '…'], r: ['départ', '1 an', '2 ans', ''], op: `+ ${t} %` }, 'Placement à intérêts composés'); }],
  [T.tauxequiv, (z) => { const [a] = lire(z, 'taux annuel de # %'), [b] = lire(z, 'de # % la première année'), [c] = lire(z, 'de # % la deuxième année'); return deux({ titre: 'Premier placement', v: ['départ', '?'], r: ['', '1 an'], op: `+ ${a} %` }, { titre: 'Deuxième placement', v: ['départ', '?', '?'], r: ['', '1 an', '2 ans'], op: [`+ ${b} %`, `+ ${c} %`] }, 'Deux placements'); }],
  [T.emprunt, (z) => { const [s, n, m] = lire(z, 'emprunte # €, remboursés en # mensualités constantes de # €'), c = { f: CL[2], s: K[2], z: 12.5 }; return figure(154, boite(6, 4, 328, 34, [`somme empruntée : ${s} €`], { f: CL[1], s: K[1], z: 14 }) + mot(170, 58, 'remboursée avec', { c: GRIS, z: 12 }) + [0, 1, 2].map((k) => boite(6 + k * 78, 68, 72, 34, [`${m} €`], c) + mot(42 + k * 78, 118, `mois ${k + 1}`, { z: 12, c: GRIS })).join('') + mot(250, 90, '…', { z: 18 }) + boite(262, 68, 72, 34, [`${m} €`], c) + mot(298, 118, `mois ${n}`, { z: 12, c: GRIS }) + mot(170, 146, 'chaque mois : intérêts + capital remboursé'), 'Emprunt et mensualités'); }],
  [T.colin, (z) => repere(points(z), false)],
  [T.espace, espace],
  [T.angles, (z) => { const d = +lire(z, 'mesure \\{π\\|(\\d)\\}')[0]; return cercle(180 / d, { t: `{π|${d}}`, R: '1' }).replace('Cercle de rayon 1 m', 'Cercle trigonométrique'); }],
  [T.eqtrig, () => cercle(50, { t: '_x', R: '1', proj: ['cos(_x)', 'sin(_x)'] }).replace('Cercle de rayon 1 m', 'Cercle trigonométrique')],
  [T.pyseuil, (z) => sauts({ ...hausse(z), seuil: `Premier rang où la quantité dépasse ${lire(z, 'dépasse #')[0]} : ?` }, 'Évolution jusqu’à un seuil')]
]);

export const schemaExercice = (t: Theme, i: string, f: FiliereId, c: Metier): string | undefined => { const d = EXOS.get(t); return d ? d(donnees(i, f, c)) : undefined; };
