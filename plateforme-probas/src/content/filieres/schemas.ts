/**
 * Schéma de chaque situation d'activité, pour les cinq filières. Les nombres sont lus dans l'énoncé :
 * un schéma ne peut donc ni contredire la situation, ni montrer une valeur qui n'y figure pas (voir tests/schemas.test.ts).
 * Clé = section de l'activité (notion, ou partie:numéro pour les suites et les probabilités).
 */
import { ic } from '../../engine/scenes';
import {
  K, CL, NUIT, GRIS, BORD, accolade, angle, barre, boite, cercle, ci, cote, couper, droit, etapesSchema, figure, hTicket, legende, lignes, ln, mot, mur,
  pastilles, pave, pile, poly, prix, proportion, rang, rc, sauts, sect, sol, tarifs, ticket, vers
} from '../../engine/schemas';
import type { FiliereId } from '../../data/filieres';
import type { Metier } from './metiers';
import { ech, plan, trait } from './figures';

const F: FiliereId[] = ['industrie', 'commerce', 'gestion', 'hotellerie', 'sanitaire'];
/** article a, article b : dessin et nom */
const ARTICLES = [
  { a: ['trappe', 'Trappe'], b: ['equerre', 'Équerre'] }, { a: ['jeans', 'Pantalon'], b: ['ceinture', 'Ceinture'] }, { a: ['fauteuil', 'Fauteuil'], b: ['classeur', 'Classeur'] },
  { a: ['nappe', 'Nappe'], b: ['wine-glass', 'Verre'] }, { a: ['tensiometre', 'Tensiomètre'], b: ['boite-gants', 'Boîte de gants'] }
];

/** ce qu'un schéma reçoit : énoncé, nombres écrits dans l'énoncé (texte et valeur), filière */
export interface Donnees { s: string; n: string[]; v: number[]; i: number; c: Metier; f?: string }
export type Schema = (z: Donnees) => string;

const NOMBRE = /\d{1,3}(?:[\u202f\u00a0 ]\d{3}(?!\d))+(?:,\d+)?|\d+(?:,\d+)?/g;
export const nombres = (s: string): string[] => s.replace(/<[^>]+>/g, ' ').replace(/&[#\w]+;/g, ' ').match(NOMBRE) || [];
export const valeur = (t: string): number => +t.replace(/[\u202f\u00a0 ]/g, '').replace(',', '.');
export const donnees = (s: string, f: FiliereId, c: Metier, fig?: string): Donnees => {
  s = s.replace(/&nbsp;|\u00a0/g, ' ').replace(/&#8239;|&#x202f;/gi, '\u202f').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f').replace(/[\u202f]%/g, ' %');
  const n = nombres(s);
  return { s, n, v: n.map(valeur), i: Math.max(0, F.indexOf(f)), c, f: fig };
};
const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** lignes d'un tableau déjà affiché : [intitulé, valeurs] */
const lignesTab = (f = ''): [string, string[]][] => [...f.matchAll(/<tr>(.*?)<\/tr>/g)].map((m) => [...m[1].matchAll(/<t[hd][^>]*>(.*?)<\/t[hd]>/g)].map((q) => q[1].replace(/<[^>]+>/g, ''))).map(([t = '', ...v]) => [t, v]);

/* ---------- schémas communs à plusieurs sections ---------- */
const RANGS = ['jour', 'semaine', 'semaine', 'semaine', 'jour'];
/** progression régulière : « + r » d'un rang au suivant, à partir de la première valeur */
const progression = (fin?: (z: Donnees) => { v?: string[]; r?: string[]; seuil?: string; total?: string; note?: string }): Schema => (z) => {
  const r = RANGS[z.i], g = fin?.(z) ?? {};
  return sauts({ v: g.v ?? [z.n[0], '?', '?', '…'], r: g.r ?? [`${r} 1`, `${r} 2`, `${r} 3`, ''], op: `+ ${z.n[1]}`, seuil: g.seuil, total: g.total, note: g.note }, 'Progression régulière');
};
export const service: Schema = (z) => {
  /* « coûte F € …, puis V € par … » */
  const [f, v] = z.n, u = z.c.service.u;
  return tarifs([{ t: maj(z.c.service.un), fixe: [`${f} €`, z.v[0]], un: [`${v} €`, z.v[1]] }], `case grise : ${z.c.service.fixe.replace(/^(de |d’)/, '')} ; une case bleue : ${z.c.service.par}`.replace(/une case bleue : par (.*)/, `case bleue : 1 ${u.replace(/s$/, '').replace(/s (d)/, ' $1')}`), 3);
};
const factures: Schema = (z) => {
  const u = (z.s.match(/€ pour (une? [^,0-9]+?),/) || ['', 'une unité'])[1], p = (z.s.match(/€ pour 2 (\S+)/) || ['', 'unités'])[1];
  const m = [...z.s.matchAll(/(\d[\d\u202f,]*) € pour/g)].map((q) => q[1]);
  return figure(hTicket(1, true) + 4, m.slice(0, 3).map((t, k) => ticket(4 + k * 113, 2, 106, `Facture ${k + 1}`, [[k ? `${k + 1} ${p}` : u.replace(/^une? /, '1 '), '']], ['Total', `${t} €`])).join(''), 'Trois factures');
};
const pourcent = (z: Donnees) => (z.s.match(/(\d+(?:,\d+)?) %/) || ['', '?'])[1];
const facture: Schema = (z) => {
  const t = (z.s.match(/facture de (\S+) €/) || ['', '?'])[1];
  return figure(hTicket(2, true) + 2, ticket(50, 2, 240, 'Facture reçue', [['Prix sans taxe', '? €'], [`TVA : ${pourcent(z)} % du prix sans taxe`, '? €']], ['À payer, taxe comprise', `${t} €`]), 'Facture avec TVA');
};
const interetsSimples: Schema = (z) => {
  const [d, t] = z.n, but = z.n[z.n.length - 1];
  return sauts({ v: [`${d} €`, '?', '?', '…', `${but} €`], r: ['départ', '1 an', '2 ans', '', '? ans'], op: ['+ gain', '+ gain', '+ gain', '+ gain'], note: `Un gain = ${t} % de ${d} €, chaque année` }, 'Somme placée, année après année');
};
/** augmentation de tous les prix : ancien prix, puis ancien prix et hausse */
const coefficient: Schema = (z) => {
  const t = pourcent(z), A = ARTICLES[z.i], v = valeur(t), l = 200;
  return figure(196, ic(A.b[0], 4, 4, 34) + ic(A.a[0], 44, 4, 34) + mot(88, 26, 'Tous les prix du catalogue', { a: 'start', c: GRIS }) + mot(6, 62, 'Ancien prix', { a: 'start' }) + barre(6, 70, l, [{ t: '100 % du prix', v: 100, c: 1 }]) + mot(6, 126, 'Nouveau prix', { a: 'start' }) +
    barre(6, 134, l * (1 + v / 100), [{ t: '100 % du prix', v: 100, c: 1 }, { t: `+ ${t} %`, v, c: 2 }]) + vers(292, 87, 292, 148, K[2]) + mot(300, 122, '× ?', { a: 'start', c: K[2], z: 16 }), 'Ancien prix et nouveau prix');
};
/** boîte remplie par une couche de cubes : 5 dans la longueur, 3 dans la largeur */
export const couches: Schema = () => {
  const c = 30, u = c * 0.55, v = c * 0.42, x = 52, y = 150;
  let b = '';
  for (let j = 2; j >= 0; j--) for (let i = 0; i < 5; i++) {
    const X = x + i * c + j * u, Y = y - j * v;
    b += poly([[X, Y], [X + c, Y], [X + c, Y - c], [X, Y - c]], CL[1], K[1], 1.6) + poly([[X, Y - c], [X + c, Y - c], [X + c + u, Y - c - v], [X + u, Y - c - v]], '#fff', K[1], 1.6) + poly([[X + c, Y], [X + c + u, Y - v], [X + c + u, Y - c - v], [X + c, Y - c]], CL[1], K[1], 1.6);
  }
  const L = 5 * c, P = 3 * u, Q = 3 * v, h = 96;
  b += [[x, y - h, x + L, y - h], [x + L, y - h, x + L + P, y - h - Q], [x, y - h, x + P, y - h - Q], [x + P, y - h - Q, x + L + P, y - h - Q], [x, y - c, x, y - h], [x + L, y - c, x + L, y - h], [x + L + P, y - Q - c, x + L + P, y - h - Q], [x + P, y - Q - c, x + P, y - h - Q]].map(([p, q, r, s]) => ln(p, q, r, s, NUIT, 1.8, '6 4')).join('');
  return figure(196, b + cote(x, y + 10, x + L, y + 10, '5 cubes', { dy: 18 }) + cote(x + L + 8, y + 6, x + L + P + 8, y - Q + 6, '3 rangées', { a: 'start', dx: 8, dy: 12 }) + cote(x - 10, y, x - 10, y - c, '1 cm', { a: 'end', dx: -7 }) + mot(x + L + P + 8, y - h - Q + 50, 'hauteur ?', { a: 'start', c: K[4] }), 'Boîte remplie par couches de cubes');
};
/** deux disques à la même échelle, avec leur diamètre et leur prix */
export const disques: Schema = (z) => {
  const [d, p, D, q] = [z.n[0], z.n[1], z.n[2], z.n[3]];
  return figure(206, ci(74, 112, 38, CL[1]) + `<circle cx="74" cy="112" r="38" fill="none" stroke="${K[1]}" stroke-width="2.6"/>` + `<circle cx="232" cy="88" r="76" fill="${CL[2]}" stroke="${K[2]}" stroke-width="2.6"/>` + cote(36, 112, 112, 112, `${d} cm`) + cote(156, 88, 308, 88, `${D} cm`) + prix(34, 172, 84, `${p} €`) + prix(190, 172, 84, `${q} €`), 'Deux disques et leurs prix');
};
const carton = (x: number, y: number, t: string, l = 52, a = 0) => `<g transform="rotate(${a} ${x + l / 2} ${y + 18})">${boite(x, y, l, 36, t, { f: '#FFF6D6', s: '#E0B93B', z: 15, r: 3 })}</g>`;

/* ---------- géométrie des métiers ---------- */
/** rectangle et sa diagonale */
const cadre = (h: string, b: string, nom: string, d: string): string =>
  figure(214, rc(62, 24, 216, 150, '#fff', 1, 0, NUIT) + ln(62, 174, 278, 24, K[2], 5) + droit(62, 24, 0, 270) + droit(278, 174, 180, 90) + cote(50, 174, 50, 24, h, { a: 'end', dx: -6 }) + cote(62, 188, 278, 188, b, { dy: 18 }) + mot(158, 88, `${nom} : ?`, { c: K[2], h: true, z: 14, a: 'end' }), d);
const LONGUEUR: Schema[] = [
  (z) => cadre(`${z.n[0]} cm`, `${z.n[1]} cm`, 'traverse', 'Cadre et traverse'),
  (z) => figure(214, mur(72, 10, 200) + rc(72, 30, 200, 12, CL[1], 1, 0, K[1]) + ln(74, 182, 268, 44, K[2], 5) + droit(72, 42, 0, 270) + cote(58, 182, 58, 42, `${z.n[0]} cm`, { a: 'end', dx: -4 }) + cote(72, 20, 272, 20, `${z.n[1]} cm`) + mot(190, 130, 'support : ?', { a: 'start', c: K[2] }) + mot(300, 41, 'étagère', { c: K[1], z: 12 }), 'Étagère, mur et support'),
  (z) => cadre(`${z.n[0]} cm`, `${z.n[1]} cm`, 'barre', 'Dos de l’étagère et barre'),
  (z) => figure(224, mur(52, 10, 190) + sol(52, 330, 190) + ln(292, 190, 292, 128, NUIT, 4) + ln(52, 24, 292, 128, K[2], 5) + ln(52, 128, 292, 128, GRIS, 1.6, '5 4') + droit(52, 128, 0, 90) + cote(64, 126, 64, 34, `${z.n[0]} m`) + cote(52, 206, 292, 206, `${z.n[1]} m`, { dy: 16 }) + mot(196, 72, 'toile : ?', { a: 'start', c: K[2] }), 'Mur, auvent et terrasse'),
  (z) => cadre(`${z.n[0]} cm`, `${z.n[1]} cm`, 'bande', 'Tapis et bande')
];
/** objet dont on cherche la hauteur : bord droit du dessin en x = 0, pied en y = 0, sommet en y = −h */
const HAUT = [
  (h: number) => poly([[-20, 0], [-14, -h], [0, -h], [6, 0]], CL[2], K[2]) + ln(-15, -h + 14, 1, -h + 14, K[2], 3),
  (h: number) => rc(-44, -h, 44, h, CL[1], 1, 0, K[1]) + rc(-44, -h, 44, 18, K[1], 1, 0, K[1]) + mot(-22, -h + 13, 'MODE', { c: '#fff', z: 11 }) + rc(-30, -30, 16, 30, '#fff', 1, 0, K[1]),
  (h: number) => ln(0, 0, 0, -h, NUIT, 4) + poly([[0, -h], [-32, -h + 10], [0, -h + 20]], CL[1], K[1]),
  (h: number) => rc(-44, -h, 44, h, CL[2], 1, 0, K[2]) + [0, 1, 2, 3].flatMap((k) => [0, 1].map((j) => rc(-36 + j * 18, -h + 10 + (k * (h - 14)) / 4, 10, 12, '#fff', 1, 0, K[2]))).join(''),
  (h: number) => poly([[-50, 0], [-50, -h * 0.55], [0, -h], [0, 0]], CL[3], K[3]) + rc(-34, -26, 14, 26, '#fff', 1, 0, K[3])
];
const OMBRE: Schema = (z) => {
  const [b, o, O] = [z.v[0], z.v[1], z.v[2]], H = (O * b) / o, e = Math.min(11, 130 / H, 222 / (O + o)), y = 168, x = 36, X = 320 - O * e;
  return figure(206, ci(24, 24, 13, '#FFD43B') + sol(6, 334, y) + `<g transform="translate(${X.toFixed(1)} ${y})">${HAUT[z.i](H * e)}</g>` + ln(X - 46, y - H * e - 46 * (b / o), X + O * e, y, '#E8A100', 2.4, '6 4') +
    ln(x - 24, y - b * e - 24 * (b / o), x + o * e, y, '#E8A100', 2.4, '6 4') + ln(x, y, x, y - b * e, NUIT, 5) + mot(x - 6, y - b * e * 0.5 + 9, `${z.n[0]} m`, { a: 'end', h: true }) + cote(x, y + 14, x + o * e, y + 14, `${z.n[1]} m`, { dy: 18 }) + cote(X, y + 14, X + O * e, y + 14, `${z.n[2]} m`, { dy: 18 }) + mot(X + 10, y - H * e + 4, 'hauteur ?', { a: 'start', c: K[4], h: true }), 'Bâton, ombre et hauteur à trouver');
};
const COUPES = ['tôle', 'tissu', 'carton', 'pâte d’amande', 'gaze'], PIECES = ['gousset', 'fanion', 'chevalet', 'décor', 'compresse'];

/** carré de côté x et bande ajoutée */
const AIRE: Schema[] = [
  (z) => figure(196, rc(40, 24, 140, 140, CL[1], 1, 0, K[1]) + rc(180, 24, 62, 140, CL[2], 1, 0, K[2]) + mot(110, 98, 'carré') + mot(211, 98, 'bande') + cote(40, 176, 180, 176, '_x dm', { dy: 17 }) + cote(180, 176, 242, 176, `${z.n[0]} dm`, { dy: 17 }) + cote(30, 164, 30, 24, '_x', { a: 'end', dx: -6 }), 'Tôle carrée et bande soudée'),
  (z) => figure(226, rc(90, 8, 140, 140, CL[1], 1, 0, K[1]) + rc(90, 148, 140, 44, CL[2], 1, 0, K[2]) + mot(160, 82, 'affiche') + mot(160, 175, 'bandeau de prix') + cote(80, 148, 80, 8, '_x dm', { a: 'end', dx: -6 }) + cote(80, 192, 80, 148, `${z.n[0]} dm`, { a: 'end', dx: -6 }) + cote(90, 203, 230, 203, '_x dm', { dy: 18 }), 'Affiche et bandeau de prix'),
  (z) => { const a = +z.n[0]; return figure(178, rang(40, 20, 25, 24, 1, 5) + rang(162, 20, 5 * a, 24, 2, a) + cote(40, 150, 158, 150, '_x colonnes', { dy: 17 }) + cote(162, 150, 162 + a * 24 - 2, 150, `${a} colonnes`, { dy: 17 }) + cote(30, 138, 30, 20, '_x', { a: 'end', dx: -6 }), 'Tableau agrandi'); },
  (z) => { const a = +z.n[0]; const R = (y: number, n: number, c: number) => Array.from({ length: n * 6 }, (_, k) => ci(110 + (k % 6) * 20, y + Math.floor(k / 6) * 20, 7.5, K[c])).join(''); return figure(266, mot(160, 14, 'buffet vu de dessus', { c: GRIS }) + R(34, 6, 1) + R(160, a, 2) + cote(92, 144, 92, 26, '_x rangées', { a: 'end', dx: -6 }) + cote(92, 168 + (a - 1) * 20, 92, 152, `${a} rangées`, { a: 'end', dx: -6 }) + mot(230, 92, '_x verrines', { a: 'start', c: K[4] }) + mot(230, 108, 'par rangée', { a: 'start', c: K[4] }), 'Verrines en carré et rangées ajoutées'); },
  (z) => figure(196, rc(70, 24, 140, 140, CL[1], 1, 0, K[1]) + rc(210, 24, 34, 140, CL[2], 1, 0, K[2]) + mot(140, 98, 'salle') + mot(254, 98, 'couloir', { a: 'start', c: K[2] }) + cote(70, 176, 210, 176, '_x m', { dy: 17 }) + cote(210, 176, 244, 176, `${(z.s.match(/couloir de (\d+)/) || ['', '1'])[1]} m`, { dy: 17 }) + cote(60, 164, 60, 24, '_x m', { a: 'end', dx: -6 }), 'Salle et couloir')
];
/** trois zones : perte, gain, perte ; les limites sont à trouver */
const zones: Schema = (z) => {
  const nom = ['nombre de supports', 'prix de vente', 'nombre de groupes', 'nombre de menus', 'nombre d’ateliers'][z.i], [a, b] = z.i === 1 ? ['prix trop bas', 'prix trop élevé'] : ['trop peu', 'trop'];
  return figure(122, mot(54, 14, a, { c: GRIS }) + mot(286, 14, b, { c: GRIS }) + boite(6, 24, 96, 38, 'perte', { f: CL[4], s: K[4] }) + boite(102, 24, 136, 38, 'gain', { f: CL[3], s: K[3], z: 15 }) + boite(238, 24, 96, 38, 'perte', { f: CL[4], s: K[4] }) + vers(4, 84, 336, 84) + ln(102, 62, 102, 90, NUIT, 2, '4 3') + ln(238, 62, 238, 90, NUIT, 2, '4 3') + mot(102, 106, '?', { c: K[2], z: 16 }) + mot(238, 106, '?', { c: K[2], z: 16 }) + mot(170, 106, `_x : ${nom}`, { z: nom.length > 16 ? 11 : 12 }), 'Zones de perte et de gain');
};
/** mêmes unités, deux sommes à comparer */
const depenseRecette = (x: string, d: string, r: string): string =>
  figure(150, boite(3, 42, 106, 66, x, { f: '#F7F6FE' }) + vers(111, 64, 142, 36) + vers(111, 86, 142, 114) + boite(144, 8, 190, 50, ['Dépense', d], { f: CL[2], s: K[2], z: 14 }) + boite(144, 92, 190, 50, ['Somme reçue', r], { f: CL[3], s: K[3], z: 14 }) + cote(240, 60, 240, 90, 'écart ?', { c: NUIT }), 'Dépense et somme reçue');
/** positions d'un mobile toutes les secondes : distance = temps au carré */
const MOBILES = ['robot', 'motor-scooter', 'robot', 'locomotive', 'motorized-wheelchair'];
export const chrono: Schema = (z) => {
  const X = (d: number) => 30 + d * 31, y = 78;
  let b = vers(20, y, 334, y);
  [0, 1, 2, 3].forEach((t) => { const x = X(t * t); b += ln(x, y - 6, x, y + 6, K[1], 3) + mot(x, y + 22, `${t} s`, { c: K[1] }); });
  for (let d = 0; d <= 9; d++) b += ln(X(d), y, X(d), y + 4, GRIS, 1.2);
  return figure(126, b + ic(MOBILES[z.i], X(4) - 20, y - 50, 40) + mot(X(4) + 26, y - 34, 'vitesse ?', { a: 'start', c: K[4], z: 14 }) + cote(X(0), y + 36, X(1), y + 36, '') + mot(X(1) + 8, y + 40, 'une graduation : 1 m', { a: 'start', c: GRIS, z: 12 }), 'Positions du mobile chaque seconde');
};
const PROFIL = ['tôle', 'vague', 'courbe des coûts', 'moule', 'semelle'];
/** zone contre un mur : deux côtés x et un côté L − 2x */
const contreMur = (t: string, nom: string): string => figure(182, `<g>${[...Array(20)].map((_, k) => ln(16 + k * 16, 26, 26 + k * 16, 16, GRIS, 1.2)).join('')}</g>` + ln(10, 26, 330, 26, NUIT, 3) + mot(300, 44, 'mur', { c: GRIS }) + rc(80, 27, 170, 92, CL[3], 1, 0, CL[3]) + ln(80, 27, 80, 119, K[2], 5) + ln(250, 27, 250, 119, K[2], 5) + ln(80, 119, 250, 119, K[2], 5) + lignes(165, 72, couper(nom, 16)) + mot(70, 78, '_x', { a: 'end', c: K[4], z: 15 }) + mot(260, 78, '_x', { a: 'start', c: K[4], z: 15 }) + mot(165, 140, t, { c: K[4], z: 15 }) + mot(165, 168, 'en orange : barrière à poser', { c: K[2] }), 'Zone rectangulaire contre un mur');
/** produit de deux quantités vu comme l'aire d'un rectangle */
const produit = (a: string, b: string, aire: string): string => figure(178, rc(112, 16, 190, 118, CL[3], 1, 0, K[3]) + lignes(207, 75, couper(aire, 22), { z: 14 }) + cote(112, 146, 302, 146, a, { dy: 19 }) + lignes(54, 75, couper(b, 13), { c: K[4] }) + cote(100, 134, 100, 16, ''), aire);
const MAXI: Schema[] = [
  () => contreMur('16 − 2_x', 'zone de sécurité'),
  () => produit('_x écharpes vendues', '24 − 2_x euros gagnés par écharpe', 'bénéfice = aire du rectangle'),
  () => produit('_x dossiers par heure', 'note de qualité : 20 − 2_x', 'score = aire du rectangle'),
  () => contreMur('28 − 2_x', 'terrasse').replace('barrière à poser', 'jardinières').replace('>mur<', '>façade<'),
  () => figure(190, plan({ x1: 6, y1: 3, px: 1, py: 1, xn: 'temps (h)', yn: 'quantité (mg)', h: 186 }, (X, Y) => ci(X(0), Y(0), 6, K[1]) + ci(X(6), Y(0), 6, K[1]) + `<path d="M${X(0)} ${Y(0)} Q${X(3)} ${Y(3)} ${X(6)} ${Y(0)}" fill="none" stroke="${K[1]}" stroke-width="2.4" stroke-dasharray="6 5"/>` + mot(X(3), Y(1.5) + 24, 'quantité maximale ?', { c: K[4], h: true })).replace(/<text x="38\.0"[^>]*>[^]*?<\/text>/g, ''), 'Quantité de médicament au cours du temps')
];
/** quantité totale partagée en x parts égales */
const partage = (tot: string, quoi: string, part: string): string => {
  const l = 54;
  return figure(146, barre(6, 24, 328, [{ t: tot, v: 1, c: 1 }]) + mot(6, 16, 'À partager', { a: 'start', c: GRIS }) + vers(170, 62, 170, 84) + [0, 1, 2, 3].map((k) => boite(6 + k * (l + 6), 88, l, 30, '?', { f: '#FFF6D6', s: '#C99A1B' })).join('') + mot(256, 108, '…', { z: 20 }) + boite(280, 88, l, 30, '?', { f: '#FFF6D6', s: '#C99A1B' }) + mot(6, 138, `_x ${quoi}`, { a: 'start', c: K[4] }) + mot(334, 138, part, { a: 'end' }), `${tot} à partager`);
};
/** prix, puis deux remises successives */
export const remises = (p: string, a: string, b: string): string =>
  figure(128, prix(2, 46, 84, `${p} €`) + vers(90, 61, 126, 61, K[2]) + mot(107, 50, `−${a} %`, { c: K[2] }) + prix(130, 46, 76, '? €', { f: '#FFF6D6' }) + vers(210, 61, 246, 61, K[2]) + mot(228, 50, `−${b} %`, { c: K[2] }) + prix(250, 46, 84, '? €', { f: '#FFF6D6' }) + mot(50, 32, 'prix de départ', { c: GRIS, z: 12 }) + mot(292, 32, 'prix final', { c: GRIS, z: 12 }) + `<path d="M44 84 Q170 126 288 88" fill="none" stroke="${K[4]}" stroke-width="2.2"/>` + vers(284, 89.5, 292, 84, K[4]) + mot(168, 122, 'remise unique : −? %', { c: K[4], h: true }), 'Deux remises à la suite');
const COUTS: [string, string][] = [['réglage de la machine', 'équerre'], ['emplacement', 'ceinture'], ['création du modèle', 'agenda'], ['location de la crêpière', 'crêpe'], ['mise en page', 'livre']];
const couts: Schema = (z) => figure(hTicket(2, true) + 18, ticket(2, 2, 164, 'Dépense', [[maj(COUTS[z.i][0]), `${z.n[0]} €`], [`Par ${COUTS[z.i][1]}`, `${z.n[1]} €`]], ['Total', '?']) + ticket(174, 2, 164, 'Somme reçue', [[`Par ${COUTS[z.i][1]}`, `${z.n[2]} €`], ['', '']], ['Total', '?']), 'Dépense et somme reçue');

/** plan gradué avec des points nommés */
const LIEUX = ['poste', 'boutique', 'bureau', 'table', 'chambre'];
const PLAN4: [number, number][][] = [[[1, 1], [2, 5], [6, 4], [7, 6]], [[1, 6], [3, 2], [4, 7], [8, 5]], [[0, 3], [2, 7], [5, 4], [5, 2]], [[2, 2], [4, 8], [6, 3], [8, 7]], [[1, 7], [3, 5], [7, 8], [5, 4]]];
const plan4: Schema = (z) => figure(262, plan({ x1: 9, y1: 9, px: 1, py: 1, xn: 'x', yn: 'y', h: 236 }, (X, Y) => PLAN4[z.i].map(([x, y]) => rc(X(x) - 8, Y(y) - 8, 16, 16, K[1], 1, 3)).join('')) + rc(60, 243, 14, 14, K[1], 1, 3) + mot(80, 255, LIEUX[z.i], { a: 'start' }) + mot(190, 255, '? : centre à placer', { a: 'start', c: K[2] }), 'Plan avec quatre emplacements');
/** nuage de points du tableau déjà donné */
const nuage: Schema = (z) => {
  const T = lignesTab(z.f), xs = T[0][1].map(valeur), ys = T[1][1].map(valeur);
  const pas = (m: number, k: number) => { const r = m / k, p = 10 ** Math.floor(Math.log10(r)); return [1, 2, 5, 10].map((q) => q * p).find((q) => q >= r)!; };
  const mx = Math.max(...xs), my = Math.max(...ys), mn = Math.min(...ys), px = pas(mx * 1.08, 7), base = mn > 0.6 * my ? Math.floor(mn / pas(my - mn, 3)) * pas(my - mn, 3) - pas(my - mn, 3) : 0, py = pas((my - base) * 1.1, 6);
  const noms = [...z.s.matchAll(/: ([^:]+?) et ([^.:]+)\./g)][0], x1 = Math.ceil((mx * 1.02) / px + 0.001) * px, y1 = Math.ceil((my - base) / py + 0.001) * py + base;
  const b = plan({ x0: 0, x1, y0: base, y1, px, py, xn: noms ? noms[1] : /x|_/.test(T[0][0]) ? 'x' : T[0][0], yn: noms ? noms[2] : /^(y|Valeur)$/.test(T[1][0]) ? ['usure (0,01 mm)', 'ventes', 'ramettes', 'inscrits', 'distance (cm)'][z.i] : T[1][0], h: 226 }, (X, Y) => xs.map((x, k) => ln(X(x) - 5, Y(ys[k]) - 5, X(x) + 5, Y(ys[k]) + 5, K[4], 2.6) + ln(X(x) - 5, Y(ys[k]) + 5, X(x) + 5, Y(ys[k]) - 5, K[4], 2.6)).join(''));
  return figure(228, b, 'Nuage de points');
};
const NOMS_RAMPE = ['convoyeur', 'tapis roulant', 'monte-documents', 'glissière', 'barre'], NOMS_HAUT = ['plateforme', 'étage', 'mezzanine', 'quai', 'palier'];
const rampe: Schema = (z) => {
  const H = (z.s.match(/à (\d+(?:,\d+)?) m de haut/) || ['', '?'])[1], e = Math.min(44, 132 / valeur(H)), y = 172, x = 14, h = valeur(H) * e, X = x + h * Math.sqrt(3), u = 2 * e * Math.cos(Math.PI / 6);
  return figure(206, sol(x, 334, y) + ln(x, y, X, y - h, K[2], 3, '8 6') + ln(x, y, x + u, y - e, NUIT, 6) + ln(x + u, y - e, x + u, y, GRIS, 1.6, '4 4') + droit(x + u, y, 90, 180, 8) + poly([[X, y], [X, y - h], [334, y - h], [334, y]], CL[1], K[1]) + angle(x, y, u * 0.5, 0, 30, '') + mot(x + u * 0.5 + 4, y - 5, '30°', { a: 'start', c: K[2], h: true, z: 11.5 }) +
    mot(x + u / 2 - 8, y - e / 2 - 10, '2 m', { h: true, a: 'end' }) + mot(x + u + 5, y - e / 2 + 9, '1 m', { a: 'start', h: true, z: 12 }) + mot((x + X) / 2 + 2, y - h * 0.55 - 22, 'longueur ?', { a: 'end', c: K[2], h: true }) + cote(X + 9, y, X + 9, y - h, `${H} m`) + mot((X + 334) / 2, y - h - 7, NOMS_HAUT[z.i], { c: K[1], z: 12 }) + mot(x, 200, `${NOMS_RAMPE[z.i]} actuel : trait plein`.replace('glissière actuel', 'glissière actuelle').replace('barre actuel', 'barre actuelle'), { a: 'start', c: GRIS, z: 12 }), 'Rampe à prolonger avec le même angle');
};
/** repère gradué en mètres, points nommés */
export const repereM = (o: { x0?: number; y0?: number; x1: number; y1: number; h?: number; lab?: number }, corps: Parameters<typeof plan>[1]): string => {
  const h = o.h ?? 46 + ((o.y1 - (o.y0 ?? 0)) * 270) / (o.x1 - (o.x0 ?? 0)) + 20;
  return figure(h, plan({ ...o, px: 1, py: 1, xn: 'x', yn: 'y', h }, corps), 'Repère gradué en mètres');
};
export const cible = (x: number, y: number, c: string) => ci(x, y, 9, c) + ci(x, y, 6, '#fff') + ci(x, y, 3, c);
export const deplacement: Schema = () => repereM({ x1: 8, y1: 6 }, (X, Y) => ln(X(2), Y(1), X(6), Y(1), K[3], 2.2, '6 5') + ln(X(6), Y(1), X(6), Y(4), K[4], 2.2, '6 5') + mot(X(4), Y(1) + 18, '?', { c: K[3], h: true, z: 16 }) + mot(X(6) + 12, Y(2.5) + 5, '?', { c: K[4], h: true, z: 16 }) + ci(X(2), Y(1), 6, K[1]) + cible(X(6), Y(4), K[2]) + mot(X(2) - 12, Y(1) - 8, 'A', { c: K[1], h: true, z: 16 }) + mot(X(6) + 14, Y(4) - 8, 'B', { c: K[2], h: true, z: 16 }));
const touche: Schema = () => repereM({ x1: 8, y1: 5 }, (X, Y) => vers(X(1), Y(1), X(3), Y(2), K[1], 3) + ln(X(1), Y(1), X(3), Y(1), GRIS, 1.6, '4 4') + ln(X(3), Y(1), X(3), Y(2), GRIS, 1.6, '4 4') + mot(X(2), Y(1) + 17, '2', { h: true }) + mot(X(3) + 11, Y(1.5) + 5, '1', { h: true }) + mot(X(1.8) - 6, Y(1.6) - 8, '_u', { c: K[1], h: true, z: 17 }) + mot(X(5.4), Y(3.6), 'k × _u : plus loin', { h: true }) + mot(X(5.4), Y(3.1), 'dans la même direction', { h: true, z: 12 }));
/** avancée, décalage, hauteur */
const espace: Schema = (z) => {
  const O = [96, 150], px = (x: number, y: number, h: number): [number, number] => [O[0] + y * 34 - x * 22, O[1] - h * 26 + x * 14], [p, a, b] = [px(2, 5, 4), px(2, 0, 0), px(2, 5, 0)];
  const nom = ['charge', 'drone', 'bras', 'robot', 'patient'][z.i];
  const f = (q: [number, number], t: string, dx: number, dy: number) => vers(O[0], O[1], q[0], q[1]) + mot(q[0] + dx, q[1] + dy, t, { h: true });
  return figure(216, f(px(4, 0, 0), 'avancée _x', 62, 2) + f([O[0] + 228, O[1]], 'décalage _y', -36, -8) + f([O[0], 16], 'hauteur _z', 44, 6) + ln(a[0], a[1], b[0], b[1], GRIS, 1.6, '5 4') + ln(b[0], b[1], p[0], p[1], GRIS, 1.6, '5 4') + cible(p[0], p[1], K[2]) + mot(p[0] - 12, p[1] - 6, `${nom} : cible`, { c: K[2], h: true, a: 'end' }) + mot(a[0] - 10, a[1] + 2, '2 m', { a: 'end', c: K[4], h: true }) + mot((a[0] + b[0]) / 2, a[1] + 18, '? m', { c: K[4], h: true }) + mot(b[0] + 9, (b[1] + p[1]) / 2, '? m', { a: 'start', c: K[4], h: true }), 'Position dans l’espace');
};
const cone: Schema = () => {
  const x = 34, X = 284, y = 84, r = 62, m = 170, k = (r * (m - x)) / (X - x);
  return figure(192, poly([[x, y], [X, y - r], [X, y + r]], CL[2], K[2]) + `<ellipse cx="${X}" cy="${y}" rx="16" ry="${r}" fill="#fff" stroke="${K[2]}" stroke-width="2.4"/>` + `<ellipse cx="${m}" cy="${y}" rx="9" ry="${k.toFixed(1)}" fill="none" stroke="${K[4]}" stroke-width="2.4" stroke-dasharray="5 4"/>` + ln(m, y - k - 14, m, y + k + 14, K[4], 2, '5 4') + mot(m, 14, 'coupe', { c: K[4] }) + ln(X, y, X, y - r, NUIT, 2) + mot(X + 20, y - 24, '5 cm', { a: 'start' }) + cote(x, 158, X, 158, '10 cm', { dy: 18 }) + cote(x, y + k + 20, m, y + k + 20, '?', { dy: 17 }), 'Cône coupé parallèlement à sa base');
};
/** quantité multipliée à chaque étape */
const fois = (op: (z: Donnees) => string, r: string[], u: string[], seuil?: (z: Donnees) => string): Schema => (z) =>
  sauts({ v: [z.n[0], '?', '?', '?', '…'], r: [1, 2, 3, 4].map((k) => `${r[z.i]} ${k}`).concat(''), op: op(z), note: `Nombres en ${u[z.i]}`, seuil: seuil?.(z) }, 'Quantité multipliée à chaque étape');
const UN = { terme: ['semaine', 'jour', 'heure', 'jour', 'heure'], termeU: ['cm²', 'partages', 'fichiers', 'grammes', 'bactéries'], somme: ['jour', 'heure', 'semaine', 'mois', 'jour'], sommeU: ['pièces', 'commandes', 'demandes', 'réservations', 'inscriptions'], seuil: ['jour', 'jour', 'jour', 'mois', 'jour'], seuilU: ['mL', 'vues', 'demandes', 'avis', 'moustiques'] };
const fact = (z: Donnees) => `× ${/triple/.test(z.s) ? 3 : 2}`;
const but = (z: Donnees) => z.n[z.n.length - 1];
/** deux évolutions à comparer, l'une sous l'autre */
export const deux = (A: Parameters<typeof etapesSchema>[0], B: Parameters<typeof etapesSchema>[0], l: string): string => pile([etapesSchema(A), etapesSchema({ c: 3, ...B })], l, 10);

/* ---------- probabilités ---------- */
const CAT = [['zinguées', 'inox', 'laiton'], ['noires', 'transparentes', 'rouges'], ['virement', 'chèque', 'non réglées'], ['légumes', 'viande', 'poisson'], ['taille S', 'taille M', 'taille L']];
const CONTENANT = ['vis', 'coques', 'factures', 'bacs', 'boîtes'];
const lotBarre: Schema = (z) => {
  const [N, a, b] = z.v, [p, q, r] = CAT[z.i];
  return figure(132, accolade(6, 334, 30, `${N} ${CONTENANT[z.i]} en tout`) + barre(6, 34, 328, [{ t: `${a}`, v: 1, c: 1 }, { t: `${b}`, v: 1, c: 2 }, { t: '?', v: 1, c: 3, vide: true }], 40) + [p, q, r].map((t, k) => mot(6 + 328 * (k + 0.5) / 3, 94, t, { c: K[k + 1] })).join('') + mot(170, 122, 'schéma sans échelle', { c: GRIS, z: 12 }), 'Composition du lot');
};
const lotObjets: Schema = (z) => {
  const [N, a, b] = z.v, p = pastilles(14, 14, 312, N, [[1, a], [2, b], [3, N - a - b]]);
  return figure(p.h + 54, `<rect x="4" y="4" width="332" height="${p.h + 20}" rx="14" fill="#F7F6FE" stroke="${BORD}" stroke-width="2"/>` + p.b + legende(10, p.h + 44, CAT[z.i].map((t, k) => [k + 1, t]), 112), 'Lot d’objets de trois catégories');
};
/** prévision : p × 100 cas colorés sur 100 */
const surCent: Schema = (z) => {
  const t = z.s.match(/0,\d+/)![0], k = Math.round(valeur(t) * 100), p = pastilles(10, 26, 320, 100, [[2, k]]), nom = ['soudure défectueuse', 'bon utilisé', 'appel pour un rendez-vous', 'réservation annulée', 'jour avec une absence'][z.i];
  return figure(p.h + 58, mot(170, 14, `Ce que dit la probabilité ${t}, sur 100 cas`) + p.b + legende(66, p.h + 50, [[2, nom]], 260), `Probabilité ${t}`);
};
const cinqReleves: Schema = (z) => {
  const T = lignesTab(z.f).filter(([, v]) => v.length === 1).map(([a, v]) => [a, v[0]] as [string, string]), L = T.length ? T : lignesTab(z.f).map(([a, v]) => [a, v[v.length - 1]] as [string, string]);
  const R = L.filter(([a]) => /\d/.test(a)).slice(0, 5);
  return figure(R.length * 26 + 30, R.map(([a, v], k) => mot(4, 20 + k * 26, a, { a: 'start', z: 12 }) + Array.from({ length: 50 }, (_, j) => rc(74 + j * 5.2, 8 + k * 26, 4.8, 16, j < +v ? K[2] : '#DAD7EE', 1, 1, '#fff').replace('stroke-width="2"', 'stroke-width=".6"')).join('')).join('') + mot(204, R.length * 26 + 20, 'une case = un cas observé', { c: GRIS, z: 12 }), 'Cinq relevés de 50 cas');
};
const deuxReleves: Schema = (z) => {
  const [, n1, k1, n2, k2] = [0, ...z.v.slice(1)], T = (y: number, k: number, n: number, a: string, b: string, t: string) => mot(6, y, `${t} : ${b}`, { a: 'start' }) + barre(6, y + 8, 328, [{ t: a, v: k, c: 2 }, { t: '', v: n - k, c: 5 }], 30);
  return figure(128, T(16, k1, n1, z.n[2], z.n[1], 'Premier relevé') + T(80, k2, n2, z.n[4], z.n[3], 'Second relevé'), 'Deux relevés');
};
export const barresTableau: Schema = (z) => {
  const T = lignesTab(z.f), noms = T.find(([, v]) => v.some((t) => /[a-z]/i.test(t))), N = T.find(([, v]) => v.length > 1 && v.every((t) => /^[\d,\s\u202f]+$/.test(t)));
  if (!N || !noms) return '';
  const v = N[1].map(valeur), m = Math.max(...v), y = 120, p = 334 / v.length;
  return figure(162, v.map((q, k) => rc(4 + k * p + 12, y - (q / m) * 96, p - 24, (q / m) * 96, K[(k % 4) + 1], 1, 3) + mot(4 + (k + 0.5) * p, y - (q / m) * 96 - 5, N[1][k]) + lignes(4 + (k + 0.5) * p, y + 18, couper(noms[1][k], Math.floor(p / 7)), { z: 11.5 })).join('') + ln(4, y, 336, y, NUIT, 2), 'Diagramme en barres du relevé');
};
/** diagramme de Venn : A, B et leur partie commune */
const venn: Schema = (z) => {
  const [a, b, c] = [...z.s.matchAll(/(\d+) \S+ réalisent/g)].map((m) => m[1]), N = z.n[0], y = 88;
  return figure(178, `<rect x="4" y="4" width="332" height="164" rx="12" fill="#fff" stroke="${BORD}" stroke-width="2"/><ellipse cx="128" cy="${y}" rx="92" ry="56" fill="${K[1]}" opacity=".22"/><ellipse cx="212" cy="${y}" rx="92" ry="56" fill="${K[2]}" opacity=".22"/><ellipse cx="128" cy="${y}" rx="92" ry="56" fill="none" stroke="${K[1]}" stroke-width="2.4"/><ellipse cx="212" cy="${y}" rx="92" ry="56" fill="none" stroke="${K[2]}" stroke-width="2.4"/>` + mot(66, 24, `A : ${a}`, { c: K[1], z: 15 }) + mot(274, 24, `B : ${b}`, { c: K[2], z: 15 }) + mot(170, y + 5, `${c}`, { z: 17 }) + mot(170, y + 23, 'A et B', { z: 12 }) + mot(76, y + 5, '?', { c: K[1], z: 17 }) + mot(264, y + 5, '?', { c: K[2], z: 17 }) + mot(170, 162, `${N} en tout`, { c: GRIS }), 'Deux événements et leur partie commune');
};
const deuxGroupes: Schema = (z) => {
  const [a, b] = [...z.s.matchAll(/groupe : (\d+)/g)].map((m) => +m[1]), [ka, kb] = [...z.s.matchAll(/(\d+) d’entre/g)].map((m) => +m[1]), [A, B] = [(z.s.match(/Premier groupe : (\d+ [^.]+)\./) || ['', ''])[1], (z.s.match(/Second groupe : (\d+ [^.]+)\./) || ['', ''])[1]];
  const e = 328 / Math.max(a, b);
  return figure(138, mot(6, 16, A, { a: 'start' }) + barre(6, 24, a * e, [{ t: `${ka}`, v: ka, c: 2 }, { t: '', v: a - ka, c: 5 }], 32) + mot(6, 78, B, { a: 'start' }) + barre(6, 86, b * e, [{ t: `${kb}`, v: kb, c: 2 }, { t: '', v: b - kb, c: 5 }], 32) + mot(6, 134, `en orange : ${['moins d’une heure', 'achat en promotion', 'livraison à temps', 'séjour d’affaires', 'vaccin contre la grippe'][z.i]}`, { a: 'start', c: K[2], z: 12 }), 'Deux groupes de tailles différentes');
};
/** grand groupe partagé selon A, puis selon B dans chaque partie */
const NIV2 = [['M1', 'M2', 'défaut'], ['domicile', 'point relais', 'avis'], ['numériques', 'papier', 'erreur'], ['réservation', 'autres', 'dessert'], ['vaccinés', 'autres', 'grippe']];
const partages: Schema = (z) => {
  const P = [...z.s.matchAll(/(\d+(?:,\d+)?) %/g)].map((m) => m[1]), N = (z.s.match(/On étudie ([\d\u202f]+ \S+)\./) || ['', ''])[1], [a, , d] = NIV2[z.i], x = 6, l = 328, w = (valeur(P[0]) / 100) * l, [pa, pb] = [valeur(P[1]), valeur(P[2])];
  const s = (X: number, W: number, p: number, t: string) => rc(X, 96, W, 34, '#fff', 1, 0, BORD) + rc(X, 96, Math.max(5, (W * p) / 100), 34, K[2], 1, 0, K[2]) + mot(X + Math.max(5, (W * p) / 100) + 5, 118, `${t} %`, { a: 'start', c: K[2] });
  return figure(166, barre(x, 4, l, [{ t: N, v: 1, c: 5 }], 32) + barre(x, 50, l, [{ t: `${a} : ${P[0]} %`, v: w, c: 1 }, { t: `${NIV2[z.i][1]} : ? %`, v: l - w, c: 3 }], 34) + s(x, w, pa, P[1]) + s(x + w, l - w, pb, P[2]) + mot(x, 156, `en orange : ${d}`, { a: 'start', c: K[2] }), 'Partage du groupe étudié');
};
const choixPossibles = (L: [string, string[]][]): string => {
  const p = 340 / L.length, m = Math.max(...L.map(([, v]) => v.length));
  return figure(30 + m * 38, L.map(([t, v], k) => mot(p * (k + 0.5), 16, t, { z: 14 }) + v.map((q, j) => boite(p * k + 10, 26 + j * 38, p - 20, 30, q, { f: CL[k + 1], s: K[k + 1] })).join('')).join(''), 'Choix possibles');
};
const CHOIX2: [string, string[]][][] = [
  [['Matière', ['acier', 'inox', 'aluminium']], ['Épaisseur', ['2 mm', '3 mm']]], [['Parfum', ['fleuri', 'boisé', 'fruité']], ['Taille', ['30 mL', '50 mL']]],
  [['Enveloppe', ['blanche', 'kraft']], ['Envoi', ['lettre verte', 'suivie', 'recommandé']]], [['Entrée', ['salade', 'velouté']], ['Plat', ['poisson', 'volaille', 'végétarien']]], [['Atelier', ['chant', 'peinture', 'jardinage']], ['Moment', ['matin', 'après-midi']]]
];
const sac2: Schema = (z) => {
  const a = z.v[1], N = z.v[0], noms = [...z.s.matchAll(/: (\d+) (\S+ [^.]+?) et (\d+) ([^.]+)\./g)][0], P = (x: number) => pastilles(x + 8, 40, 124, N, [[1, a], [2, N - a]], 5);
  const S = (x: number, t: string, q: string) => mot(x + 70, 14, t) + `<rect x="${x}" y="26" width="140" height="${P(x).h + 26}" rx="14" fill="#F7F6FE" stroke="${BORD}" stroke-width="2"/>` + q;
  return figure(162, S(4, 'premier tirage', P(4).b) + vers(152, 62, 190, 62) + S(196, 'second tirage', mot(266, 76, 'contenu : ?', { z: 14, c: K[4] })) + legende(8, 132, [[1, noms?.[2] ?? 'A']], 330) + legende(8, 154, [[2, noms?.[4] ?? 'autre']], 330), 'Deux tirages à la suite');
};
/** relevé jour après jour : barres du tableau ; une valeur masquée si besoin */
const barresRang = (cache?: number): Schema => (z) => {
  const T = lignesTab(z.f), v = T[1][1].map(valeur), m = Math.max(...v), p = 66, y = 126;
  return figure(168, v.map((q, k) => (cache === k ? boite(12 + k * p, y - 44, 46, 44, '?', { f: '#FFF6D6', s: '#C99A1B', d: '5 4' }) : rc(12 + k * p, y - (q / m) * 90, 46, (q / m) * 90, K[1], 1, 4) + mot(35 + k * p, y - (q / m) * 90 - 6, T[1][1][k])) + mot(35 + k * p, y + 17, T[0][1][k])).join('') + ln(4, y, 336, y, NUIT, 2) + mot(170, y + 36, T[0][0].toLowerCase(), { c: GRIS }), 'Relevé en barres');
};
/** modèles 1, 2, 3 d'un motif carré */
const MOTIFS: { nom: string; d: (x: number, y: number, n: number) => string }[] = [
  { nom: 'modèle', d: (x, y, n) => { const t = 40 + n * 16, o = (104 - t) / 2; return rc(x + o, y + 104 - t, t, t, CL[5], 1, 4, GRIS) + [[9, 9], [t - 9, 9], [9, t - 9], [t - 9, t - 9]].map(([u, v]) => ci(x + o + u, y + 104 - t + v, 4, K[2])).join('') + Array.from({ length: n * n }, (_, k) => ci(x + 52 + ((k % n) - (n - 1) / 2) * 16, y + 104 - t / 2 + (Math.floor(k / n) - (n - 1) / 2) * 16, 5, NUIT)).join(''); } },
  { nom: 'présentoir', d: (x, y, n) => { let b = ''; const c = 20, u = 9, v = 7, X = x + 52 - (n * (c + u)) / 2; for (let h = 0; h < 3; h++) for (let j = n - 1; j >= 0; j--) for (let i = 0; i < n; i++) { const p = X + i * c + j * u, q = y + 102 - h * c - j * v; b += poly([[p, q], [p + c, q], [p + c, q - c], [p, q - c]], CL[2], K[2], 1.3) + poly([[p, q - c], [p + c, q - c], [p + c + u, q - c - v], [p + u, q - c - v]], '#fff', K[2], 1.3) + poly([[p + c, q], [p + c + u, q - v], [p + c + u, q - c - v], [p + c, q - c]], CL[2], K[2], 1.3); } return b; } },
  { nom: 'tableau', d: (x, y, n) => { const c = 22, X = x + 52 - (n * c) / 2, Y = y + 104 - n * c; return rc(x + 6, Y - 20, 44, 16, CL[2], 1, 2, K[2]) + rc(x + 54, Y - 20, 44, 16, CL[2], 1, 2, K[2]) + rang(X, Y, n * n, c, 1, n); } },
  { nom: 'plateau', d: (x, y, n) => { const t = 26 + n * 18; return rc(x + 52 - t / 2, y + 84 - t, t, t, CL[5], 1, 8, GRIS) + Array.from({ length: n * n }, (_, k) => ci(x + 52 + ((k % n) - (n - 1) / 2) * 18, y + 84 - t / 2 + (Math.floor(k / n) - (n - 1) / 2) * 18, 6.5, K[2])).join('') + [0, 1, 2, 3, 4].map((k) => ci(x + 20 + k * 16, y + 97, 6, K[4])).join(''); } },
  { nom: 'commande', d: (x, y, n) => { const c = 14; return rang(x + 24 - (n * c) / 2, y + 104 - n * c, n * n, c, 1, n) + rang(x + 80 - (n * c) / 2, y + 104 - n * c, n * n, c, 3, n); } }
];
const motifs: Schema = (z) => { const M = MOTIFS[z.i]; return figure(136, [1, 2, 3].map((n) => M.d(4 + (n - 1) * 114, 2, n) + mot(56 + (n - 1) * 114, 128, `${M.nom} ${n}`)).join(''), 'Trois premiers modèles'); };
/** valeurs posées sur un axe gradué */
export const axe = (L: { v: number[]; t?: string; c?: number }[], pas: number, u = '', extra = ''): string => {
  const T = L.flatMap((z) => z.v), a0 = Math.floor(+(Math.min(...T) / pas - 0.4).toFixed(6)) * pas, a = Math.min(...T) >= 0 ? Math.max(0, a0) : a0, b = Math.ceil(+(Math.max(...T) / pas + 0.4).toFixed(6)) * pas, X = (v: number) => 24 + ((v - a) / (b - a)) * 284, ec = (v: number) => String(+v.toFixed(3)).replace('.', ',');
  let y = 6, s = '';
  L.forEach((z, k) => {
    const H = Math.max(...z.v.map((v) => z.v.filter((w) => w === v).length)) * 13 + 8 + (z.t ? 16 : 0), base = y + H, vus: Record<number, number> = {};
    if (z.t) s += mot(6, y + 12, z.t, { a: 'start', c: K[z.c ?? k + 1] });
    z.v.forEach((v) => { vus[v] = (vus[v] ?? 0) + 1; s += ci(X(v), base + 6 - vus[v] * 13, 5.5, K[z.c ?? k + 1]); });
    y = base + 8;
    s += ln(16, y - 1, 322, y - 1, GRIS, 1.2);
  });
  s += vers(14, y + 4, 332, y + 4);
  const nbg = Math.round((b - a) / pas), saut = Math.ceil(nbg / 8);
  for (let k = 0; k <= nbg; k++) s += ln(X(a + k * pas), y, X(a + k * pas), y + 8, NUIT, 1.6) + (k % saut ? '' : mot(X(a + k * pas), y + 23, ec(a + k * pas), { z: 12 }));
  return figure(y + (u ? 42 : 30), s + (u ? mot(330, y + 38, u, { a: 'end', c: GRIS, z: 12 }) : '') + extra, 'Valeurs sur un axe gradué');
};
export const grad = (v: number[]): number => { const e = (Math.max(...v) - Math.min(...v)) / 6, p = 10 ** Math.floor(Math.log10(e)); return [1, 2, 5, 10].map((k) => k * p).find((k) => k >= e * 0.99)!; };
const nomSerie = (z: Donnees) => `${z.c.serie.u === '€' ? 'euros' : 'minutes'}`;
const serie20 = (z: Donnees) => [0.1, 0.3, 0.5, 0.6, 0.8, 1.05, 1.15, 1.2, 1.3, 1.45, 1.5, 1.6, 1.7, 1.8, 1.95, 2.1, 2.25, 2.4, 2.6, 2.9].map((t) => z.c.serie.debut + t * z.c.serie.w);

/** capacité d'un récipient et fraction restante : les parts égales sont tracées, aucune n'est coloriée */
const OBJETS_CAP = ['batterie', 'palette', 'ramette', 'bidon', 'flacon'];
const capacite: Schema = (z) => {
  const plein = (z.s.match(/(\d[\d\u202f]* (?:mL|L|\p{L}+))/u) || ['', '?'])[1], fr = z.s.match(/\{(\d+)\|(\d+)\}/)!, d = +fr[2];
  const R = (x: number, vide: boolean) => rc(x + 30, 30, 36, 12, CL[5], 1, 2, GRIS) + rc(x, 40, 96, 120, vide ? '#fff' : CL[1], 1, 6, K[1]);
  return figure(206, mot(68, 18, `${OBJETS_CAP[z.i]} pleine`.replace(/(bidon|flacon) pleine/, '$1 plein')) + R(20, false) + lignes(68, 100, couper(plein, 11), { z: 15 }) + vers(126, 100, 184, 100) + mot(244, 18, `${d} parts égales`) + R(196, true) + Array.from({ length: d - 1 }, (_, k) => ln(197, 40 + ((k + 1) * 120) / d, 291, 40 + ((k + 1) * 120) / d, K[1], 1.4, '4 4')).join('') + mot(68, 186, 'au départ', { c: GRIS }) + mot(244, 186, `reste {${fr[1]}|${fr[2]}} : ?`, { c: K[4] }), 'Récipient plein et reste');
};
const PAREIL = ['plaque', 'rouleau', 'planche', 'tarte', 'bande'];
const memeQuantite: Schema = (z) => {
  const [a, k, b] = z.v;
  if (z.i === 3) {
    const D = (x: number, n: number, q: number, c: number) => Array.from({ length: n }, (_, j) => sect(x, 82, 62, 90 - (j * 360) / n, 90 - ((j + 1) * 360) / n, j < q ? CL[c] : '#fff', 1, K[c])).join('');
    return figure(178, mot(84, 14, 'première tarte') + D(84, a, k, 1) + mot(84, 168, `${k} parts utilisées`, { c: K[1] }) + mot(254, 14, 'seconde tarte') + D(254, b, 0, 2) + mot(254, 168, '? parts', { c: K[2] }), 'Deux tartes de même taille');
  }
  const B = (y: number, n: number, q: number, c: number) => Array.from({ length: n }, (_, j) => rc(6 + (j * 328) / n, y, 328 / n, 36, j < q ? CL[c] : '#fff', 1, 0, K[c])).join(''), e = /^(rouleau)$/.test(PAREIL[z.i]);
  return figure(158, mot(6, 16, `${e ? 'premier' : 'première'} ${PAREIL[z.i]} : ${k} parts utilisées`, { a: 'start', c: K[1] }) + B(24, a, k, 1) + mot(6, 92, `${e ? 'second' : 'seconde'} ${PAREIL[z.i]} : ? parts`, { a: 'start', c: K[2] }) + B(100, b, 0, 2), 'Deux objets de même taille');
};
const reunir: Schema = (z) => {
  const [p, q] = [...z.s.matchAll(/\{(\d+)\|(\d+)\}/g)].map((m) => [m[0], +m[1] / +m[2]] as [string, number]), h = z.i === 2, l = 328;
  return figure(146, mot(6, 16, h ? '1 heure' : '1 litre', { a: 'start' }) + rc(6, 24, l, 22, '#fff', 1, 0, NUIT) + mot(6, 72, 'quantités réunies', { a: 'start' }) + rc(6, 80, l * p[1], 40, CL[1], 1, 0, K[1]) + rc(6 + l * p[1], 80, l * q[1], 40, CL[2], 1, 0, K[2]) + mot(6 + (l * p[1]) / 2, 104, p[0], { z: 14 }) + mot(6 + l * (p[1] + q[1] / 2), 104, q[0], { z: 14 }) + ln(6 + l * (p[1] + q[1]), 76, 6 + l * (p[1] + q[1]), 128, K[4], 2.4) + mot(6 + l * (p[1] + q[1]), 142, '?', { c: K[4], z: 16 }), 'Deux quantités mises bout à bout');
};
/** premières étapes d'une multiplication répétée, dessinées objet par objet */
const multiplier: Schema = (z) => {
  const q = /en 3|3 (?:clients|autres)/.test(z.s) ? 3 : 2, T = [['plaque', '1re découpe', '2e découpe'], ['', 'jour 1', 'jour 2'], ['feuille', '1re coupe', '2e coupe'], ['pâte', '1er pliage', '2e pliage'], ['départ', '1re division', '2e division']][z.i];
  const P = (k: number, x: number): string => {
    if (z.i === 1) return k ? Array.from({ length: q ** k }, (_, j) => ci(x + 50 + (k === 2 ? 30 : 0), 14 + ((j + 0.5) * 100) / q ** k, k === 2 ? 5 : 7, K[k])).join('') : '';
    if (z.i === 4) return Array.from({ length: q ** k }, (_, j) => ci(x + 50 + ((j % 2) - (k ? 0.5 : 0)) * 34, 66 + (k === 2 ? Math.floor(j / 2) - 0.5 : 0) * 34, 12, K[3])).join('');
    if (z.i === 3) return Array.from({ length: q ** k }, (_, j) => rc(x + 50 - 90 / q ** k / 2 - (k ? 8 : 0), 66 - ((q ** k) / 2 - j) * 9, k ? (k === 1 ? 62 : 44) : 92, 8, CL[2], 1, 2, K[2])).join('').replace(/x="[\d.]+"/g, `x="${(x + 50 - [46, 31, 22][k]).toFixed(1)}"`);
    return k === 0 ? rc(x + 10, 26, 80, 80, CL[1], 1, 0, K[1]) : k === 1 ? [0, 1].map((j) => rc(x + 8 + j * 44, 26, 38, 80, CL[1], 1, 0, K[1])).join('') : [0, 1, 2, 3].map((j) => rc(x + 8 + (j % 2) * 44, 26 + Math.floor(j / 2) * 43, 38, 37, CL[1], 1, 0, K[1])).join('');
  };
  if (z.i === 1) {
    let b = mot(40, 146, 'offre') + mot(150, 146, 'jour 1') + mot(277, 146, 'jour 2') + boite(10, 48, 60, 34, 'magasin', { z: 12 });
    for (let j = 0; j < 3; j++) { const y = 20 + j * 45; b += vers(72, 65, 140, y, GRIS, 1.6); for (let m = 0; m < 3; m++) b += vers(158, y, 270, y - 14 + m * 14, GRIS, 1.2) + ci(277, y - 14 + m * 14, 5.5, K[2]); b += ci(150, y, 8, K[1]); }
    return figure(154, b, 'Une offre partagée de client en client');
  }
  return figure(140, [0, 1, 2].map((k) => P(k, k * 118) + mot(k * 118 + 50, 132, T[k], { z: 12.5 }) + (k ? vers(k * 118 - 14, 66, k * 118 + 4, 66) : '')).join(''), 'Premières étapes');
};
const SOLS = ['zone de stockage', 'espace de présentation', 'salle d’archives', 'terrasse', 'salle de rééducation'];

export const SCHEMAS: Record<string, Schema> = {
  /* ---------- Seconde ---------- */
  priorites: (z) => {
    const [q, p, d] = z.v, A = ARTICLES[z.i].b;
    return figure(150, mot(6, 14, 'Commande', { a: 'start', c: GRIS }) + Array.from({ length: q }, (_, k) => boite(6 + k * 45, 22, 41, 78, '', {}) + ic(A[0], 10 + k * 45, 28, 32) + mot(26.5 + k * 45, 90, `${p} €`, { z: 14 })).join('') + mot(238, 66, '+', { z: 20 }) + mot(292, 14, 'Livraison', { c: GRIS }) + boite(252, 22, 82, 78, '', { f: '#FFF6D6', s: '#E0B93B' }) + ic('delivery-truck', 272, 26, 42) + mot(293, 90, `${d} €`, { z: 14 }) + mot(170, 134, 'Total à payer : ? €', { c: K[4], z: 15 }), 'Articles commandés et livraison');
  },
  conversions: (z) => {
    const o = maj((z.s.match(/^(.*?) mesure/) || ['', 'Objet'])[1]), l = (z.s.match(/rentrer dans (.*?) de \d/) || ['', 'espace'])[1], coupe = (x: number, y: number) => `<path d="M${x - 5} ${y + 12} l6 -24 M${x + 3} ${y + 12} l6 -24" stroke="#fff" stroke-width="5"/><path d="M${x - 5} ${y + 13} l6 -26 M${x + 3} ${y + 13} l6 -26" stroke="${NUIT}" stroke-width="1.6"/>`;
    return figure(184, mot(170, 14, o) + cote(30, 32, 310, 32, `${z.n[0]} m`, { dy: -5 }).replace(/y="27\.0"/, 'y="29.0"') + rc(30, 42, 280, 20, CL[1], 1, 4, K[1]) + coupe(170, 52) + mot(170, 92, maj(l)) + `<path d="M30 102 V146 H310 V102" fill="#FFF6D6" stroke="${NUIT}" stroke-width="3"/>` + coupe(170, 146) + cote(34, 128, 306, 128, `${z.n[1]} cm`) + mot(170, 180, 'schéma sans échelle', { c: GRIS, z: 12 }), 'Objet et rangement');
  },
  frac_quant: capacite,
  frac_simpl: memeQuantite,
  frac_add: reunir,
  puissances: multiplier,
  propor: (z) => { const m = z.s.match(/Pour \S+ (\d+) (.*?), il faut (\d+(?:,\d+)?) (\S+)/)!; return proportion(+m[1], `${m[3]} ${m[4]}`, z.v[z.v.length - 1], m[2].split(' ')[0]); },
  coef_mult: coefficient,
  evolution: (z) => {
    const A = ARTICLES[z.i], L = (y: number, a: string[], p: string, q: string) => ic(a[0], 4, y, 44) + mot(4, y + 60, a[1], { z: 11.5, a: 'start' }) + prix(78, y + 8, 84, `${p} €`) + vers(170, y + 23, 232, y + 23, K[2]) + mot(200, y + 14, '+ ? %', { c: K[2] }) + prix(242, y + 8, 92, `${q} €`);
    return figure(150, L(2, A.b, z.n[0], z.n[1]) + L(78, A.a, z.n[2], z.n[3]), 'Deux hausses de prix').replace(/>Boîte de gants</, '>Gants<');
  },
  tva: facture,
  l_prix: (z) => {
    const [a, t, p] = z.n;
    return figure(154, accolade(6, 236, 32, 'prix hors taxes : ? €') + rc(6, 36, 130, 40, CL[1], 1, 0, K[1]) + lignes(71, 56, ['achat', `${a} €`]) + rc(136, 36, 100, 40, CL[2], 1, 0, K[2]) + lignes(186, 56, ['marge', '? €']) + rc(236, 36, 98, 40, CL[3], 1, 0, K[3]) + lignes(285, 56, ['TVA', `${t} %`]) + accolade(6, 334, 82, `prix affiché : ${p} €`, true, K[4]) + mot(170, 142, 'schéma sans échelle', { c: GRIS, z: 12 }), 'Construction du prix affiché');
  },
  l_intsimp: interetsSimples,
  developper: (z) => {
    const [l, a] = z.n;
    return figure(176, rc(50, 20, 170, 108, CL[1], 1, 0, K[1]) + rc(220, 20, 74, 108, CL[2], 1, 0, K[2]) + lignes(135, 74, ['local actuel']) + lignes(257, 74, ['partie', 'ajoutée'], { z: 12 }) + cote(40, 128, 40, 20, `${l} m`, { a: 'end', dx: -5 }) + cote(50, 142, 220, 142, '_x m', { dy: 18 }) + cote(220, 142, 294, 142, `${a} m`, { dy: 18 }), 'Local agrandi');
  },
  equations: (z) => {
    const A = ARTICLES[z.i].b;
    return figure(190, `<path d="M70 20 H270 V112 H70 Z" fill="#FFF3DC" stroke="#C99A1B" stroke-width="2.6"/>` + [0, 1, 2, 3].map((k) => ic(A[0], 80 + k * 46, 30, 40) + mot(100 + k * 46, 88, '_x g', { z: 14 })).join('') + mot(170, 106, `emballage vide : ${z.n[1]} g`, { z: 12 }) + rc(54, 114, 232, 10, GRIS, 1, 4) + poly([[84, 124], [256, 124], [276, 178], [64, 178]], '#DAD7EE', GRIS) + rc(116, 134, 108, 32, NUIT, 1, 6) + mot(170, 156, `${z.n[2]} g`, { c: '#7CF2C4', z: 18 }), 'Colis posé sur une balance');
  },
  l_ineq: (z) => tarifs([{ t: 'Sans abonnement', un: [`${z.n[0]} €`, z.v[0]] }, { t: 'Avec un abonnement', fixe: [`${z.n[1]} €`, z.v[1]], un: [`${z.n[2]} €`, z.v[2]] }], `une case de couleur : 1 ${unite(z)} ; case grise : abonnement`),
  l_syst: (z) => { const [a, b, c, d] = z.n; return tarifs([{ t: 'Offre A', fixe: [`${a} €`, z.v[0]], un: [`${b} €`, z.v[1]] }, { t: 'Offre B', fixe: [`${c} €`, z.v[2]], un: [`${d} €`, z.v[3]] }], `une case de couleur : 1 ${unite(z)} ; case grise : somme fixe`); },
  n_fonction: (z) => {
    const A = ARTICLES[z.i].b;
    return figure(140, [0, 1, 2].map((k) => ic(A[0], 6 + k * 24, 36, 40)).join('') + mot(50, 96, 'nombre', { z: 12.5 }) + mot(50, 112, 'd’articles', { z: 12.5 }) + vers(102, 58, 126, 58) + rc(130, 6, 108, 104, NUIT, 1, 10) + rc(138, 24, 92, 78, '#fff', 1, 4) + mot(184, 19, 'logiciel', { c: '#fff', z: 11.5 }) + mot(184, 46, 'articles', { c: GRIS, z: 12 }) + boite(150, 52, 68, 20, '…', { r: 4, z: 13 }) + mot(184, 92, 'calcul du prix', { z: 12 }) + vers(242, 58, 264, 58) + prix(266, 43, 72, '? €') + mot(302, 96, 'prix affiché', { z: 12.5 }), 'Du nombre d’articles au prix');
  },
  fonctions: factures,
  affine_coef: factures,
  l_resg: (z) => { const c = z.c.courbe, u = c.pas, g = (x: number) => (5 - (x - 3) ** 2 / 2) * u; return figure(210, plan({ x1: 6, y1: 6 * u, px: 1, py: u, xn: 'heures', yn: c.y }, (X, Y) => trait(X, Y, ech(g, 0, 6))), 'Courbe du relevé'); },
  fct_sens: (z) => figure(190, poly([[92, 30], [92, 160], [248, 160], [248, 30]], '#fff', NUIT, 3) + rc(94, 74, 152, 85, CL[1], 1, 0, CL[1]) + ln(94, 74, 246, 74, K[1], 3) + mot(170, 118, `${z.n[0]} L`, { z: 20 }) + mot(170, 138, 'au départ', { z: 12 }) + ln(92, 30, 92, 161, NUIT, 3) + ln(248, 30, 248, 161, NUIT, 3) + ln(92, 160, 248, 160, NUIT, 3) + vers(120, 8, 120, 62, K[3], 4) + mot(112, 24, 'remplir ?', { a: 'end', c: K[3] }) + vers(250, 146, 300, 146, K[4], 4) + mot(262, 136, 'vider ?', { a: 'start', c: K[4] }) + mot(262, 166, '_a litres', { a: 'start', z: 12 }) + mot(262, 180, 'par minute', { a: 'start', z: 12 }), 'Récipient à remplir ou à vider'),
  l_carre: (z) => { const c = z.v[1], p = Math.min(26, 96 / c), D = c * 2 * p; return figure(D + 46, rc(70, 8, D, D, '#fff', 1, 0, K[2]).replace('stroke-width="2"', 'stroke-width="2.4" stroke-dasharray="7 5"') + rang(70, 8 + D - c * p, c * c, p, 1, c) + cote(70, D + 20, 70 + c * p, D + 20, `${c} m`, { dy: 18 }) + lignes(70 + D + 8, D / 2, ['côté', 'doublé'], { a: 'start', c: K[2] }) + mot(60, D - c * p / 2 + 12, '1 m²', { a: 'end', z: 12 }), SOLS[z.i]); },
  frequence: (z) => {
    const [a, N, b, M] = z.v, m = [...z.s.matchAll(/(?:La|Le|L’)\s?(\S+ [AB]) compte \d+ (.*?) sur/g)], G = (x: number, n: number, k: number) => { const q = Math.min(15, 150 / 10); return Array.from({ length: n }, (_, j) => ci(x + ((j % 10) + 0.5) * q, 30 + (Math.floor(j / 10) + 0.5) * q, 6, j < k ? K[4] : '#D5D2EA')).join(''); };
    return figure(206, mot(83, 16, `${maj(m[0]?.[1] ?? 'A')} : ${N}`) + G(8, N, a) + mot(257, 16, `${maj(m[1]?.[1] ?? 'B')} : ${M}`) + G(182, M, b) + ci(14, 197, 6, K[4]) + mot(25, 201, m[0]?.[2] ?? '', { a: 'start', z: 12.5 }), 'Deux relevés de tailles différentes');
  },
  l_classes: (z) => axe([{ v: serie20(z), c: 1 }], grad(serie20(z)), `${z.c.serie.ind}, en ${nomSerie(z)}`),
  moy_pond: (z) => {
    const [n, a, m, b] = z.v, p = 330 / (n + m), y = Math.max(120, Math.max(a, b) * 24 + 8), V = [...Array(n).fill(a), ...Array(m).fill(b)] as number[];
    return figure(y + 40, V.map((v, k) => (v ? Array.from({ length: v }, (_, j) => rc(6 + k * p + 2, y - (j + 1) * 24, p - 5, 22, v === a ? CL[1] : CL[2], 1, 3, v === a ? K[1] : K[2])).join('') : '') + mot(6 + (k + 0.5) * p, y + 18, `${v}`, { c: v === a ? K[1] : K[2], z: 15 })).join('') + ln(4, y + 1, 336, y + 1, NUIT, 2) + mot(170, y + 34, 'une colonne = une observation', { c: GRIS, z: 12 }), 'Toutes les valeurs relevées');
  },
  mediane: (z) => {
    const k = z.v.length - 1, D = [...z.s.matchAll(/(\d+)/g)].map((m) => +m[1]), d = D.indexOf(5), V = D.slice(d + 1, d + 6), N = z.v[k], X = (v: number) => 20 + (v / N) * 286;
    return figure(140, vers(14, 84, 334, 84) + V.map((v, j) => ci(X(v), 84, 7, j === 4 ? '#fff' : K[1]) + `<circle cx="${X(v)}" cy="84" r="7" fill="none" stroke="${K[1]}" stroke-width="2.4"/>` + mot(X(v), j % 2 ? 112 : 68, `${v}`, { c: K[1] })).join('') + `<path d="M${X(V[4])} 52 Q${(X(V[4]) + X(N)) / 2} 12 ${X(N) - 3} 68" fill="none" stroke="${K[2]}" stroke-width="2.4" stroke-dasharray="6 4"/>` + vers(X(N) - 4, 64, X(N), 74, K[2]) + ci(X(N), 84, 7, K[2]) + mot(X(N), 112, `${N}`, { c: K[2] }) + mot(170, 134, `dernière valeur remplacée, en ${nomSerie(z)}`, { z: 12, c: GRIS }), 'Dernière valeur remplacée');
  },
  l_quart: (z) => { const V = lignesTab(z.f).filter(([t]) => /Valeur/.test(t)).flatMap(([, v]) => v.map(valeur)); return axe([{ v: V, c: 1 }], grad(V), nomSerie(z)); },
  l_ecart: (z) => { const T = lignesTab(z.f), L = T.map(([t, v], k) => ({ t, v: v.map(valeur), c: k + 1 })); return axe(L, grad(L[1].v), z.s.match(/moyenne : \S+ ([^.]+)\./)?.[1] ?? ''); },
  pythagore: (z) => LONGUEUR[z.i](z),
  l_pythrec: (z) => figure(212, ln(56, 180, 320, 180, K[1], 9) + ln(56, 184, 56, 14, K[1], 9) + ci(56, 36, 7, K[4]) + ci(248, 180, 7, K[4]) + ln(56, 36, 248, 180, K[4], 2.4, '7 5') + cote(36, 176, 36, 36, '3 m', { a: 'end', dx: -5 }) + cote(60, 196, 248, 196, '4 m', { dy: 15 }) + mot(164, 100, 'distance ?', { a: 'start', c: K[4] }) + angle(56, 180, 30, 0, 90, '') + mot(92, 154, 'angle droit ?', { a: 'start', c: K[2], h: true, z: 12 }) + mot(300, 168, ['cadre', 'vitrine', 'cloison', 'buffet', 'barrière'][z.i], { c: K[1], z: 12 }), 'Coin à contrôler avec un mètre'),
  b_thales: OMBRE,
  n_agr: disques,
  aires: (z) => figure(206, rc(66, 30, 208, 130, CL[5], 1, 0, BORD) + mot(300, 100, COUPES[z.i], { c: GRIS, z: 12 }) + poly([[66, 160], [274, 160], [132, 30]], CL[2], K[2]) + ln(20, 30, 328, 30, K[1], 2, '7 5') + ln(132, 30, 132, 160, K[4], 2, '5 4') + droit(132, 160, 0, 90) + mot(140, 118, '5 cm', { a: 'start', c: K[4], h: true }) + cote(66, 174, 274, 174, '8 cm', { dy: 18 }) + vers(146, 18, 190, 18, K[1]) + vers(118, 18, 74, 18, K[1]) + mot(198, 22, 'sommet mobile', { a: 'start', c: K[1], z: 12 }) + mot(196, 146, PIECES[z.i], { z: 12 }), 'Triangle découpé dans un rectangle').replace(/>pâte d’amande</, '>amande<'),
  b_solides: (z) => figure(194, pave(50, 164, 170, 84, 84, { f: 1 }) + ln(50, 164, 220, 164, K[2], 5) + ci(220, 80, 8, K[4]) + vers(150, 188, 150, 168, K[2]) + mot(158, 190, 'bord : une tige', { a: 'start', c: K[2] }) + vers(262, 24, 226, 70, K[4]) + mot(334, 16, 'coin : une boule', { a: 'end', c: K[4] }) + mot(135, 126, ['bac', 'carton', 'archives', 'bac', 'bac'][z.i]), 'Bords et coins d’une boîte'),
  volumes: couches,
  py_var: (z) => { const A = ARTICLES[z.i].b; return figure(122, [0, 1, 2].map((k) => ic(A[0], 8 + k * 58, 6, 36) + prix(4 + k * 58, 46, 54, `${z.n[0]} €`, { h: 24, z: 12 })).join('') + mot(190, 44, '…', { z: 24 }) + accolade(6, 200, 76, 'n articles', true) + vers(212, 44, 242, 44) + boite(246, 18, 90, 54, ['le programme', 'affiche : ?'], { f: '#FFF6D6', s: '#C99A1B', z: 12.5 }), 'Articles et prix à payer'); },
  py_si: (z) => { const [a, s, b] = z.n; return figure(118, boite(6, 12, 162, 40, [`${a} € l’article`], { f: CL[1], s: K[1], z: 15 }) + boite(176, 12, 158, 40, [`${b} € l’article`], { f: CL[2], s: K[2], z: 15 }) + vers(4, 74, 336, 74) + [1, 2, 3].map((k) => ln(20 + k * 22 - 22, 69, 20 + k * 22 - 22, 79, NUIT, 2) + mot(20 + k * 22 - 22, 94, `${k}`)).join('') + mot(112, 92, '…', { z: 18 }) + ln(188, 66, 188, 82, K[2], 4) + mot(188, 98, s, { c: K[2], z: 15 }) + mot(258, 92, '…', { z: 18 }) + mot(170, 114, 'nombre d’articles', { c: GRIS, z: 12 }), 'Prix selon la quantité'); },
  l_python: progression(() => ({ note: 'Une flèche = une répétition de la même ligne', r: undefined })),

  /* ---------- Première ---------- */
  poly_image: (z) => AIRE[z.i](z),
  l_racines: zones,
  l_fg: (z) => { const m = z.s.match(/Pour (_x [^,]+?), /), [, d, r] = z.s.match(/_f\(_x\) = (.*?) et _g\(_x\) = (.*?)\./) || ['', '', '']; return depenseRecette(m?.[1] ?? '_x', `_f(_x) = ${d}`, `_g(_x) = ${r}`); },
  n_tangente: chrono,
  l_eqtan: () => figure(236, plan({ x0: -2, x1: 3, y0: -1, y1: 4, px: 1, py: 1, xn: 'x', yn: 'y', h: 232 }, (X, Y) => [0.8, 1.6, 2.6].map((m) => ln(X(1), Y(1), X(1 + Math.min(1.9, 2.8 / m)), Y(1 + m * Math.min(1.9, 2.8 / m)), K[2], 2, '6 5')).join('') + trait(X, Y, ech((x) => x * x, -2, 1)) + ci(X(1), Y(1), 6, K[4]) + mot(X(1) + 12, Y(1) + 18, 'A', { c: K[4], h: true, z: 16 }) + mot(X(-0.95), Y(3.4), 'partie courbe', { c: K[1], h: true }) + mot(X(2.4), Y(3.7), 'quelle droite ?', { c: K[2], h: true, z: 12.5 })), 'Forme courbe à prolonger par une droite'),
  derivee2: (z) => figure(216, plan({ x0: -3, x1: 3, y0: 0, y1: 9, px: 1, py: 1, xn: 'x', yn: 'y', h: 212 }, (X, Y) => trait(X, Y, ech((x) => x * x, -2.9, 2.9)) + ln(X(0.1), Y(-0.15), X(2.6), Y(2.35), K[2], 5) + ci(X(0.5), Y(0.25), 5, K[4]) + mot(X(1.6), Y(0.55), 'règle', { c: K[2], h: true }) + mot(X(-1.35), Y(7.4), PROFIL[z.i], { c: K[1], h: true, z: 12 })), 'Profil courbe et règle posée'),
  l_signe: (z) => { const X = (x: number) => 40 + x * 65, Y = (y: number) => 176 - y * 30, g = (x: number) => (x - 2) ** 2 + 1, a = 0.7, p = 2 * (a - 2); return figure(216, vers(24, Y(0), 330, Y(0)) + trait(X, Y, ech(g, 0, 4), K[1], 5) + ln(X(a - 0.75), Y(g(a) - 0.75 * p), X(a + 0.75), Y(g(a) + 0.75 * p), K[2], 5) + ci(X(a), Y(g(a)), 6, K[4]) + [0, 4].map((v) => ln(X(v), Y(0) - 4, X(v), Y(0) + 4, NUIT, 2) + mot(X(v), Y(0) + 20, `${v}`)).join('') + mot(330, Y(0) + 20, '_x', { a: 'end' }) + mot(X(a) + 26, Y(g(a)) - 4, 'règle', { a: 'start', c: K[2] }) + mot(X(3) - 8, Y(2.9), ['gouttière', 'présentoir', 'support', 'plat', 'assise'][z.i], { a: 'end', c: K[1] }) + mot(170, 210, 'vue de côté', { c: GRIS, z: 12 }), 'Profil en creux et règle'); },
  extremum: (z) => MAXI[z.i](z),
  l_inverse: (z) => partage(['24 m de câble', `${z.n[0]} €`, '120 dossiers', '12 L de soupe', `${z.n[0]} mL de solution`][z.i], ['morceaux', 'personnes', 'personnes', 'récipients', 'heures'][z.i], ['une part : ? m', 'une part : ? €', 'une part : ? dossiers', 'une part : ? L', 'par heure : ? mL'][z.i]),
  evol_succ: (z) => { const P = [...z.s.matchAll(/(\d+) %/g)].map((m) => m[1]); return remises((z.s.match(/(\d[\d\u202f]*) €/) || ['', '?'])[1], P[0], P[1]); },
  l_couts: couts,
  point_moyen: plan4,
  ajustement: nuage,
  tab_ajust: nuage,
  trigo: rampe,
  l_cercle: (z) => cercle(55, { deco: (['rayons', 'rayons', 'horloge', 'pales', undefined] as const)[z.i], t: 'angle', hauteur: 'hauteur' }),
  l_angass: () => cercle(35, { t: '35°', proj: ['0,82 m', '0,57 m'], autres: [[145, '?'], [215, '?'], [325, '?']] }),
  vecteurs: deplacement,
  l_colin: touche,
  l_sections: cone,
  py_fonc: service,
  l_listes: (z) => { const [a, r, s] = [z.n[0], z.n[1], z.n[2]], k = ['passage', 'jour', 'dossier', 'minute', 'jour'][z.i], v = z.i === 4 ? [z.n[0], z.n[1], z.n[2]] : [a, r, s]; return sauts({ v: [v[0], '?', '?', '…'], op: `+ ${v[1]}`, r: ['départ', `1 ${k}`, `2 ${k}s`, ''].map((t, j) => (z.i === 4 ? [`jour 1`, `jour 2`, `jour 3`, ''][j] : t)), seuil: `Arrêt dès que la valeur atteint au moins ${v[2]}` }, 'Valeurs successives'); },

  /* ---------- Terminale ---------- */
  n_suite: (z) => figure(146, z.n.slice(0, 6).map((t, k) => carton(18 + (k % 3) * 112, 8 + Math.floor(k / 3) * 66, t, 72, [-5, 4, -3, 6, -4, 3][k])).join('') + mot(170, 140, 'numéro de chaque relevé : ?', { c: K[4] }), 'Valeurs sans numéro'),
  geo_reco: (z) => { const [, d, a, b] = [0, z.n[1], z.n[2], z.n[3]]; return deux({ titre: 'Scénario A', v: [d, '?', '?', '…'], r: ['année 1', 'année 2', 'année 3', ''], op: `+ ${a}` }, { titre: 'Scénario B', v: [d, '?', '?', '…'], r: ['année 1', 'année 2', 'année 3', ''], op: `+ ${b} %` }, 'Deux scénarios'); },
  geo_suiv: (z) => {
    const q = /par 3/.test(z.s) ? 3 : 2, d = (z.s.match(/(\d+) (g\/L|g|€|dossiers|mg)/) || ['', '?', ''])[1], u = ['g/L', '€', 'dossiers', 'g/L', 'mg'][z.i], e = ['filtration', 'semaine', 'mois', 'dilution', '4 heures'][z.i], y = 142;
    return figure(190, [0, 1, 2, 3].map((k) => { const h = 104 / q ** k, x = 14 + k * 84; return rc(x, y - 104, 56, 104, '#fff', 1, 4, BORD) + rc(x, y - h, 56, h, CL[1], 1, 2, K[1]) + mot(x + 28, y + 18, k ? '?' : d, { z: 15, c: k ? K[4] : NUIT }) + (k ? vers(x - 24, y - 52, x - 5, y - 52, K[2]) : ''); }).join('') + mot(170, 18, `à chaque étape : divisé par ${q}`, { c: K[2] }) + mot(170, 184, `quantité en ${u} ; une étape = ${/^4/.test(e) ? e : `1 ${e}`}`, { z: 12, c: GRIS }), 'Quantité divisée à chaque étape').replace('en €', 'en euros');
  },
  geo_terme: fois(fact, UN.terme, UN.termeU, (z) => `Seuil à dépasser : ${but(z)}`),
  l_qsomme: (z) => sauts({ v: [z.n[0], '?', '?', '?', '…'], r: [1, 2, 3, 4].map((k) => `${UN.somme[z.i]} ${k}`).concat(''), op: fact(z), total: `total depuis le début : ? ${UN.sommeU[z.i]}` }, 'Quantités successives et total'),
  expo: (z) => { const r = ['an', 'mois', 'an', 'saison', 'semaine'][z.i]; return sauts({ v: ['départ', '?', '?', '…', '?'], r: ['', `1 ${r}`, `2 ${/s$/.test(r) ? r : r + 's'}`, '', `_x ${/s$/.test(r) ? r : r + 's'}`], op: '× _q', note: 'En tout : départ × _q^{_x}' }, 'Multiplication répétée par q'); },
  logdec: (z) => { const v = (z.s.match(/(\d[\d\u202f]*) (?:vues\.|fiches\.|bactéries par gramme\.|virus par millilitre\.)|sensibilité de (\d+)/) || []), t = v[1] || v[2] || z.n[z.n.length - 1], X = (k: number) => 28 + k * 70; return figure(128, boite(110, 4, 120, 34, `niveau de ${t} : ?`, { f: '#FFF6D6', s: '#C99A1B', z: 13 }) + vers(8, 78, 336, 78) + [0, 1, 2, 3, 4].map((k) => ln(X(k), 72, X(k), 84, NUIT, 2.4) + mot(X(k), 64, `${k}`, { c: K[1], z: 15 }) + mot(X(k), 104, `10^{${k}}`, { z: 15 })).join('') + mot(6, 50, 'niveau', { a: 'start', c: K[1], z: 12 }) + mot(170, 124, 'à chaque niveau : × 10', { c: K[2] }), 'Échelle des niveaux'); },
  l_expineq: (z) => { const [d, t] = z.n; return sauts({ v: [d, '?', '?', '…', '?'], r: ['départ', '1 an', '2 ans', '', '_x ans'], op: `+ ${t} %`, seuil: `Seuil à dépasser : ${but(z)}` }, 'Augmentation répétée'); },
  derivee3: () => figure(176, [[16, 24], [80, 46], [190, 72]].map(([x, c], k) => pave(x, 140, c, c, c, { f: 1 }) + mot(x + c / 2, 158, '_x', { c: K[4], z: 16 }) + (k === 2 ? mot(x + c + 36, 130, '_x', { c: K[4], z: 16 }) + mot(x - 9, 110, '_x', { c: K[4], z: 16 }) : '')).join('') + mot(170, 174, 'le côté grandit : que devient le volume ?', { c: GRIS, z: 12 }), 'Cubes de côté x'),
  l_degre3: (z) => {
    const [, a, uc] = z.s.match(/de (\d+) ([cd]m) de côté/) || ['', '?', 'cm'], c = 30;
    return figure(190, rc(36, 12, 140, 140, CL[1], 1, 0, K[1]) + [[36, 12], [176 - c, 12], [36, 152 - c], [176 - c, 152 - c]].map(([x, y]) => rc(x, y, c, c, '#fff', 1, 0, K[4])).join('') + [[36 + c, 12 + c, 176 - c, 12 + c], [36 + c, 152 - c, 176 - c, 152 - c], [36 + c, 12 + c, 36 + c, 152 - c], [176 - c, 12 + c, 176 - c, 152 - c]].map(([p, q, r, s]) => ln(p, q, r, s, NUIT, 1.8, '5 4')).join('') + mot(36 + c / 2, 12 + c / 2 + 5, '_x', { c: K[4], z: 15 }) + cote(36, 164, 176, 164, `${a} ${uc}`, { dy: 18 }) + lignes(106, 82, ['fond'], { z: 12 }) + vers(186, 84, 210, 84) + pave(218, 120, 78, 28, 44, { f: 1 }) + mot(210, 110, '_x', { a: 'end', c: K[4], z: 15 }) + mot(272, 148, 'volume ?', { c: K[4] }), 'Plaque à plier en boîte');
  },
  l_modele: (z) => nuage({ ...z, s: `: ${['années', 'mois', 'années', 'heures', 'heures'][z.i]} et ${['heures d’arrêt', 'commandes (centaines)', 'archives (To)', 'volume (litres)', 'bactéries (milliers)'][z.i]}.` }),
  interets: (z) => { const d = z.n[0], t = pourcent(z), g = (z.s.match(/Placement A : (\d[\d\u202f]*)/) || ['', '?'])[1]; return deux({ titre: 'Placement A', v: [`${d} €`, '?', '?', '…'], r: ['départ', '1 an', '2 ans', ''], op: `+ ${g} €` }, { titre: 'Placement B', v: [`${d} €`, '?', '?', '…'], r: ['départ', '1 an', '2 ans', ''], op: `+ ${t} %`, seuil: `Somme visée : plus de ${but(z)} €` }, 'Deux placements'); },
  l_taux: (z) => { const [a, b] = [...z.s.matchAll(/(\d+(?:,\d+)?) %/g)].map((m) => m[1]), d = (z.s.match(/placer (\d[\d\u202f]*)/) || ['', '?'])[1]; return deux({ titre: 'Banque A', v: [`${d} €`, '?', '?', '…', '?'], r: ['départ', '1 mois', '2 mois', '', '12 mois'], op: `+ ${a} %` }, { titre: 'Banque B', v: [`${d} €`, '?'], r: ['départ', '12 mois'], op: `+ ${b} %` }, 'Deux banques'); },
  l_emprunt: (z) => { const [S, , r] = z.n, n = Math.round(z.v[0] / z.v[2]); return figure(156, mot(6, 16, `Somme empruntée : ${S} €`, { a: 'start' }) + barre(6, 24, 328, Array.from({ length: n }, () => ({ t: `${r} €`, v: 1, c: 1 }))) + Array.from({ length: n }, (_, k) => mot(6 + (328 * (k + 0.5)) / n, 76, `année ${k + 1}`, { c: K[1], z: 12 }) + mot(6 + (328 * (k + 0.5)) / n, 96, '+', { z: 15 }) + boite(6 + (328 * k) / n + 8, 102, 328 / n - 16, 28, '? €', { f: CL[2], s: K[2] })).join('') + mot(170, 150, `en orange : intérêts, ${z.n[1]} % de la somme encore due`, { c: K[2], z: 12 }), 'Remboursement année par année'); },
  l_espace: espace,
  l_eqtrig: () => figure(206, vers(30, 150, 322, 150) + `<path d="M50 150 A120 120 0 0 1 290 150" fill="none" stroke="${BORD}" stroke-width="2" stroke-dasharray="6 5"/>` + ln(170, 150, 230, 46, NUIT, 7) + mot(188, 92, '1 m', { a: 'end', h: true }) + angle(170, 150, 30, 0, 60, '60°') + ln(230, 46, 230, 150, K[3], 2, '5 4') + ci(170, 150, 6, NUIT) + ci(230, 46, 7, K[4]) + cote(170, 166, 230, 166, '0,5 m', { c: K[3], dy: 18 }) + mot(320, 170, 'capteur', { a: 'end', c: GRIS, z: 12 }) + mot(14, 40, 'autre angle ?', { c: K[2], a: 'start' }), 'Bras tournant et position horizontale'),
  py_seuil: fois(fact, UN.seuil, UN.seuilU, (z) => `Arrêt dès que la valeur atteint au moins ${but(z)}`),

  /* ---------- suites de Première ---------- */
  'ss1:0': barresRang(),
  'ss1:1': motifs,
  'ss1:2': barresRang(2),
  'ss2:0': progression((z) => ({ v: [`u~1 = ${z.n[0]}`, 'u~2 = ?', 'u~3 = ?', '…'] })),
  'ss2:1': progression((z) => ({ v: [z.n[0], '?', '?', '…', '?'], r: [1, 2, 3].map((k) => `${RANGS[z.i]} ${k}`).concat('', `${RANGS[z.i]} 10`) })),
  'ss2:3': progression((z) => ({ seuil: `Décision dès que la valeur dépasse ${but(z)}` })),
  'ss3:0': progression((z) => ({ v: [z.n[0], '…', but({ ...z, n: z.n.filter((t) => t !== '10') })], r: [`${RANGS[z.i]} 1`, '', `${RANGS[z.i]} 10`], total: 'total des 10 premières valeurs : ?' })),
  'ss3:1': progression((z) => ({ v: [z.n[0], '?', '?', '…', '?'], r: [1, 2, 3].map((k) => `${RANGS[z.i]} ${k}`).concat('', `${RANGS[z.i]} 10`) })),

  /* ---------- probabilités ---------- */
  'sq2a:0': lotBarre, 'sq2a:1': lotObjets, 'sq2a:2': lotObjets,
  'sq2b:0': cinqReleves, 'sq2b:1': surCent, 'sq2b:2': deuxReleves,
  'sq2c:0': (z) => choixPossibles(CHOIX2[z.i]),
  'sq1a:0': barresTableau, 'sq1a:1': barresTableau, 'sq1a:2': barresTableau, 'sq1b:2': barresTableau,
  'sq1b:0': venn, 'sq1c:0': deuxGroupes,
  'sqTa:0': partages,
  'sqTc:2': sac2
};
function unite(z: Donnees): string {
  return (z.s.match(/€ par ([^.,:]+?) ?[.,:]/) || ['', 'unité'])[1];
}
/** tableaux croisés et arbres déjà dessinés : ils jouent eux-mêmes le rôle de schéma */
export const DEJA = ['b_fgraph', 'l_varia', 'ss2:2', 'sq2c:1', 'sq1b:1', 'sq1c:1', 'sq1c:2', 'sqTa:1', 'sqTb:0', 'sqTb:1', 'sqTc:0', 'sqTc:1'];

/** schéma d'une situation d'activité ; chaîne vide quand le tableau ou l'arbre déjà présent suffit */
export const schemaDe = (cle: string, f: FiliereId, c: Metier, s: string, fig?: string): string => SCHEMAS[cle]?.(donnees(s, f, c, fig)) ?? '';
