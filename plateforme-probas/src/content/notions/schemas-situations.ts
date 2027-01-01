/**
 * Schémas des situations communes à toutes les classes : tronc commun du bac pro et collège.
 * Chaque schéma porte les données de l'énoncé et marque d'un « ? » ce que l'on cherche, sans donner la réponse.
 * NOTIONS : clé = notion ; SITUATIONS : clé = titre de la situation (séquences écrites section par section).
 */
import { SEQ } from '../../engine/registre';
import { estSituation } from '../../engine/blocks';
import { CL, GRIS, K, NUIT, BORD, accolade, angle, barre, boite, ci, cote, couper, figure, hTicket, legende, lignes, ln, mot, pastilles, poly, rang, rc, sauts, sect, ticket, vers } from '../../engine/schemas';
import { ic } from '../../engine/scenes';
import { SCHEMAS, barresTableau, chrono, couches, deplacement, disques, donnees, remises, type Donnees } from '../filieres/schemas';
import { ech, plan, trait } from '../filieres/figures';
import { METIERS } from '../filieres/metiers';

const vide = (n: string[] = []): Donnees => ({ ...donnees('', 'commerce', METIERS.commerce), n, v: n.map((t) => +t.replace(',', '.')) });
const coupure = (x: number, y: number) => `<path d="M${x - 5} ${y + 12} l6 -24 M${x + 3} ${y + 12} l6 -24" stroke="#fff" stroke-width="5"/><path d="M${x - 5} ${y + 13} l6 -26 M${x + 3} ${y + 13} l6 -26" stroke="${NUIT}" stroke-width="1.6"/>`;
const contour = (x: number, y: number, r: number, c: string, w = 2.6, d = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const pol = (x: number, y: number, r: number, d: number): [number, number] => [x + r * Math.cos((d * Math.PI) / 180), y - r * Math.sin((d * Math.PI) / 180)];
/** disque partagé en n parts, q parts colorées */
const disque = (x: number, y: number, r: number, n: number, q: number, c: number) => Array.from({ length: n }, (_, j) => sect(x, y, r, 90 - (j * 360) / n, 90 - ((j + 1) * 360) / n, j < q ? CL[c] : '#fff', 1, K[c])).join('');
/** batterie : niveau de charge, en parts ou sans graduation */
const batterie = (part: number, n: number, texte: string): string =>
  figure(116, mot(83, 16, 'batterie pleine') + rc(10, 28, 138, 56, CL[3], 1, 6, K[3]) + rc(148, 44, 9, 24, K[3], 1, 2, K[3]) + mot(79, 61, '20 heures', { z: 15 }) + mot(255, 16, 'maintenant') + rc(182, 28, 138, 56, '#fff', 1, 6, K[3]) + rc(183, 29, 136 * part, 54, CL[3], 1, 5, CL[3]) + rc(320, 44, 9, 24, K[3], 1, 2, K[3]) +
    Array.from({ length: n - 1 }, (_, k) => ln(182 + (138 * (k + 1)) / n, 29, 182 + (138 * (k + 1)) / n, 83, K[3], 2)).join('') + mot(182 + 69 * part, 61, texte, { z: 15, h: n > 1 }) + mot(251, 108, '? heures', { c: K[4], z: 16 }), 'Batterie pleine et batterie entamée');
/** mélange : verres de sirop et verres d'eau, puis nouvelle quantité de sirop */
const melange = (a: number, b: number, c: number, u: string, t1: string, t2: string): string => {
  const V = (x: number, y: number, n: number, col: number) => Array.from({ length: n }, (_, k) => poly([[x + k * 21, y], [x + 17 + k * 21, y], [x + 14 + k * 21, y + 26], [x + 3 + k * 21, y + 26]], CL[col], K[col], 1.8)).join('');
  const L = (y: number, t: string, n: number, eau: number | null) => mot(6, y, t, { a: 'start' }) + V(6, y + 10, n, 4) + mot(6, y + 54, `${n} ${u} de sirop`, { a: 'start', c: K[4], z: 12.5 }) + (eau ? V(178, y + 10, eau, 1) + mot(178, y + 54, `${eau} ${u} d’eau`, { a: 'start', c: K[1], z: 12.5 }) : boite(178, y + 8, 126, 30, '?', { f: '#FFF6D6', s: '#C99A1B', z: 16 }) + mot(178, y + 54, `? ${u} d’eau`, { a: 'start', c: K[1], z: 12.5 })) + mot(156, y + 29, '+', { z: 18 });
  return figure(158, L(16, t1, a, b) + L(94, t2, c, null), 'Même goût pour deux mélanges');
};
/** rectangle de largeur l, partagé en deux longueurs */
const deuxRect = (l: string, a: string, b: string, A: string, B: string): string =>
  figure(174, rc(50, 18, 170, 108, CL[1], 1, 0, K[1]) + rc(220, 18, 84, 108, CL[2], 1, 0, K[2]) + lignes(135, 72, couper(A, 16)) + lignes(262, 72, couper(B, 10)) + cote(40, 126, 40, 18, l, { a: 'end', dx: -5 }) + cote(50, 140, 220, 140, a, { dy: 18 }) + cote(220, 140, 304, 140, b, { dy: 18 }), 'Deux rectangles côte à côte');
/** groupes de tailles différentes, avec une partie colorée, à la même échelle */
const groupes = (L: [string, number, number][], lg: string): string => {
  const e = 328 / Math.max(...L.map(([, n]) => n));
  return figure(L.length * 64 + 24, L.map(([t, n, k], j) => mot(6, 16 + j * 64, t, { a: 'start' }) + barre(6, 24 + j * 64, n * e, [{ t: `${k}`, v: k, c: 2 }, { t: '', v: n - k, c: 5 }], 32)).join('') + mot(6, L.length * 64 + 14, `en orange : ${lg}`, { a: 'start', c: K[2], z: 12.5 }), L.map(([t]) => t).join(' ; '));
};
const grille = (x: number, n: number, k: number) => Array.from({ length: n }, (_, j) => ci(x + ((j % 10) + 0.5) * 15, 30 + (Math.floor(j / 10) + 0.5) * 15, 6, j < k ? K[4] : '#D5D2EA')).join('');
/** sac : boules de deux couleurs */
const sac = (x: number, t: string, a: number, b: number, plus = '') => {
  const p = pastilles(x + 12, 52, 128, a + b, [[2, a], [1, b]], 4);
  return mot(x + 76, 14, t, { z: 14 }) + `<path d="M${x + 42} 36 C${x + 6} 52 ${x} 84 ${x + 4} 136 Q${x + 6} 150 ${x + 22} 150 H${x + 130} Q${x + 146} 150 ${x + 148} 136 C${x + 152} 84 ${x + 146} 52 ${x + 110} 36 Z" fill="#F7F6FE" stroke="${BORD}" stroke-width="2.4"/>` + ln(x + 40, 36, x + 112, 36, GRIS, 4) + p.b + plus;
};

export const NOTIONS: Record<string, () => string> = {
  /* ---------- 6e ---------- */
  n_compdec: () => figure(170, [['Première personne', '3,7 m', 1], ['Seconde personne', '3,65 m', 2]].map(([t, l, c], k) => mot(6, 16 + k * 76, t as string, { a: 'start', c: K[c as number] }) + rc(20, 46 + k * 76, 300, 12, '#FFF0C2', 1, 2, '#E0B93B') + ln(20, 38 + k * 76, 20, 60 + k * 76, NUIT, 4) + coupure(170, 52 + k * 76) + cote(22, 38 + k * 76, 318, 38 + k * 76, l as string)).join('') + mot(170, 166, 'schéma sans échelle', { c: GRIS, z: 12 }), 'Deux sauts en longueur'),
  n_droite: () => {
    const x = 170, y = 132, A = (k: number) => 160 - (k * 140) / 5, [u, v] = pol(x, y, 74, A(3));
    return figure(160, `<circle cx="${x}" cy="${y}" r="112" fill="#fff"/><path d="M${pol(x, y, 104, 175).join(' ')} A104 104 0 0 1 ${pol(x, y, 104, 5).join(' ')}" fill="#F7F6FE" stroke="${BORD}" stroke-width="3"/>` + [0, 1, 2, 3, 4, 5].map((k) => { const [a, b] = pol(x, y, 104, A(k)), [c, d] = pol(x, y, k % 5 ? 92 : 84, A(k)); return ln(a, b, c, d, NUIT, k % 5 ? 2 : 4); }).join('') + [0, 5].map((k) => { const [a, b] = pol(x, y, 68, A(k)); return mot(a, b + 5, k ? '3' : '2', { z: 18 }); }).join('') + vers(x, y, u, v, K[4], 4) + ci(x, y, 8, NUIT) + mot(x, 156, 'pression : ? bars', { c: K[4], z: 14 }), 'Cadran entre 2 et 3 bars');
  },
  tables: () => figure(196, Array.from({ length: 56 }, (_, k) => rc(88 + (k % 8) * 26, 8 + Math.floor(k / 8) * 21, 18, 14, CL[1], 1, 4, K[1])).join('') + cote(76, 152, 76, 8, '7 rangées', { a: 'end', dx: -6 }) + cote(88, 164, 288, 164, '8 chaises par rangée', { dy: 19 }), '7 rangées de 8 chaises'),
  n_diveucl: () => { const p = pastilles(4, 20, 200, 29, [[2, 29]], 8); return figure(156, mot(104, 14, '29 chouquettes') + p.b + vers(212, 72, 240, 72) + poly([[252, 40], [326, 40], [320, 112], [258, 112]], '#FFF6D6', '#C99A1B') + ln(250, 40, 328, 40, '#C99A1B', 5) + lignes(289, 78, ['6 par', 'sachet']) + mot(170, 150, 'sachets complets : ?   reste : ?', { c: K[4], z: 14 }), '29 chouquettes à ranger par 6'); },
  frac_quant: () => batterie(0.75, 4, '{3|4}'),
  b_fraccomp: () => figure(186, mot(86, 16, 'première pizza') + disque(86, 92, 64, 8, 6, 2) + mot(86, 178, '6 parts mangées', { c: K[2] }) + mot(254, 16, 'seconde pizza') + disque(254, 92, 64, 4, 0, 1) + mot(254, 178, '? parts mangées', { c: K[1] }), 'Deux pizzas de même taille'),
  b_perim: () => { const r = 30, x = 44, y = 62, X = x + 2 * Math.PI * r; return figure(150, ln(8, y + r + 2, 332, y + r + 2, NUIT, 2.4) + contour(x, y, r, K[1], 5) + cote(x - r + 3, y, x + r - 3, y, '') + mot(x, 20, 'diamètre', { c: K[4], z: 12.5 }) + ci(x, y + r, 5, K[2]) + contour(X, y, r, K[1], 5, '6 6') + ci(X, y + r, 5, K[2]) + vers(x + r + 20, y, X - r - 14, y, GRIS) + cote(x, y + r + 20, X, y + r + 20, 'un tour de roue : combien de diamètres ?', { c: K[2], dy: 20, dx: 30 }), 'Roue qui fait un tour complet'); },
  n_cercle: () => figure(150, ci(86, 66, 54, CL[1]) + contour(86, 66, 54, K[4], 6) + cote(36, 66, 136, 66, '10 cm') + mot(86, 142, 'boîte vue de dessus', { c: GRIS, z: 12 }) + vers(152, 66, 178, 66) + rc(188, 60, 144, 12, K[4], 1, 2, K[4]) + coupure(260, 66) + cote(188, 90, 332, 90, 'ruban déroulé : ?', { dy: 19 }), 'Boîte ronde et ruban'),
  b_angles: () => { const [u, v] = pol(170, 120, 118, 140); return figure(158, rc(8, 114, 158, 12, K[5], 1, 1, K[5]) + ln(174, 120, 290, 120, GRIS, 3, '7 6') + ln(170, 120, u, v, K[1], 8) + angle(170, 120, 46, 0, 138, '140°') + angle(170, 120, 76, 142, 180, '?', K[4]) + ci(170, 120, 7, NUIT) + mot(60, 146, 'mur', { c: GRIS }) + mot(252, 142, 'porte fermée', { c: GRIS }) + mot(u + 26, v - 4, 'porte ouverte', { c: K[1], a: 'start' }), 'Porte vue de dessus, ouverte de 140°'); },
  n_symaxe: () => { const c = 22, x0 = 38, y0 = 12; return figure(206, rc(x0, y0 + 4 * c, 12 * c, 4 * c, CL[1], 1, 0, CL[1]) + Array.from({ length: 13 }, (_, k) => ln(x0 + k * c, y0, x0 + k * c, y0 + 8 * c, '#C9D6E6', 1)).join('') + Array.from({ length: 9 }, (_, k) => ln(x0, y0 + k * c, x0 + 12 * c, y0 + k * c, '#C9D6E6', 1)).join('') + ln(x0, y0 + 4 * c, x0 + 12 * c, y0 + 4 * c, K[1], 4) + ci(x0 + 5 * c, y0 + c, 8, '#FFD43B') + contour(x0 + 5 * c, y0 + c, 8, '#C99A1B', 2) + mot(x0 + 5 * c - 16, y0 + c + 6, 'L', { z: 17, h: true }) + cote(x0 + 6 * c, y0 + 4 * c, x0 + 6 * c, y0 + c, '3 carreaux') + mot(x0 + 9 * c, y0 + 4 * c - 7, 'surface de l’eau', { c: K[1], z: 12.5, h: true }) + mot(x0 + 9 * c, y0 + 6.5 * c, 'reflet : où ?', { c: K[4], z: 14 }), 'Lampe au-dessus de l’eau'); },
  propor: () => melange(2, 6, 3, 'verres', 'Première carafe', 'Seconde carafe'),
  b_graph: () => { const Y = (v: number) => 138 - (v - 45) * 7; return figure(172, [45, 50, 55, 60].map((v) => ln(60, Y(v), 300, Y(v), '#E3E1F2', 1.4) + mot(52, Y(v) + 5, `${v}`, { a: 'end' })).join('') + vers(60, 138, 60, 14) + ln(60, 138, 306, 138, NUIT, 2.4) + mot(70, 16, 'ventes', { a: 'start' }) + rc(100, Y(50), 60, 138 - Y(50), K[1], 1, 0, K[1]) + rc(210, Y(60), 60, 138 - Y(60), K[2], 1, 0, K[2]) + mot(130, 158, 'jeu A') + mot(240, 158, 'jeu B'), 'Graphique publié par le site'); },
  b_fracde: () => batterie(0.75, 1, '75 %'),
  n_hasard: () => figure(184, sac(6, 'Sac A', 1, 3) + sac(180, 'Sac B', 2, 0, mot(256, 124, '+ ? perdantes', { c: K[1], z: 13.5 })) + legende(40, 176, [[2, 'bille gagnante'], [1, 'bille perdante']], 150), 'Deux sacs de billes'),
  b_instr: () => { const A: [number, number] = [70, 148], B: [number, number] = [210, 148], C: [number, number] = [140, 27]; return figure(176, ln(...A, ...B, K[1], 4) + vers(150, 148, 156, 148, K[1], 4) + ln(...B, ...C, K[1], 2.4, '7 6') + ln(...C, ...A, K[1], 2.4, '7 6') + ln(B[0], B[1], 300, 148, GRIS, 2, '4 5') + angle(210, 148, 30, 120, 180, '60°', K[3]) + angle(210, 148, 40, 0, 120, '?', K[4]) + ic('robot', 192, 128, 36) + mot(120, 168, 'avancer') + mot(276, 168, 'tout droit', { c: GRIS, z: 12 }) + mot(252, 88, 'tourner', { a: 'start', c: K[4], z: 13 }), 'Robot au premier coin du triangle'); },

  /* ---------- 5e ---------- */
  b_compdec: () => figure(182, [['Oslo', '−7 °C'], ['Lille', '−3 °C']].map(([v, t], k) => boite(8, 22 + k * 76, 130, 56, [v, t], { f: CL[k + 1], s: K[k + 1], z: 15 })).join('') + `<rect x="222" y="6" width="22" height="150" rx="11" fill="#fff" stroke="${NUIT}" stroke-width="2.4"/>` + ci(233, 160, 15, K[4]) + Array.from({ length: 13 }, (_, k) => ln(244, 16 + k * 10.5, k % 5 === 2 ? 258 : 252, 16 + k * 10.5, NUIT, k % 5 === 2 ? 2.4 : 1.4)).join('') + [[2, '0'], [7, '−5'], [12, '−10']].map(([k, t]) => mot(264, 21 + +k * 10.5, t as string, { a: 'start', z: 14 })).join('') + lignes(184, 84, ['à', 'placer'], { c: K[4] }) + vers(160, 106, 214, 106, K[4]), 'Températures à placer sur un thermomètre'),
  rel_add: () => { const h = 24, y = (n: number) => 22 + (1 - n) * h; return figure(188, rc(90, y(1) - 12, 150, h * 7, '#fff', 1, 0, NUIT) + rc(90, y(-1) - 12, 150, h * 5, CL[5], 1, 0, NUIT) + [1, 0, -1, -2, -3, -4, -5].map((n) => ln(90, y(n) + 12, 240, y(n) + 12, GRIS, 1.4) + mot(80, y(n) + 5, `${n}`.replace('-', '−'), { a: 'end', z: 14 })).join('') + rc(150, y(-2) - 9, 34, 19, CL[2], 1, 3, K[2]) + mot(258, y(0) + 5, 'rue', { a: 'start', c: GRIS }) + ln(240, y(0) + 12, 330, y(0) + 12, NUIT, 2.4) + rc(150, y(-5) - 9, 34, 19, '#fff', 1, 3, K[2]).replace('stroke-width="2"', 'stroke-width="2" stroke-dasharray="4 3"') + vers(167, y(-2) + 12, 167, y(-5) - 11, K[4], 3) + mot(178, y(-3.5) + 5, 'déplacement : ?', { a: 'start', c: K[4], h: true }), 'Ascenseur et niveaux du bâtiment'); },
  frac_simpl: () => NOTIONS.b_fraccomp(),
  frac_add: () => { const V = (x: number, t: string, c: number) => poly([[x, 40], [x + 62, 40], [x + 52, 104], [x + 10, 104]], CL[c], K[c]) + mot(x + 31, 76, t, { z: 15 }); return figure(168, V(10, '{1|4} L', 1) + mot(84, 78, '+', { z: 20 }) + V(98, '{3|8} L', 2) + vers(172, 76, 206, 76) + `<path d="M246 12 h32 v22 q24 12 24 38 v72 q0 8 -8 8 h-64 q-8 0 -8 -8 v-72 q0 -26 24 -38 z" fill="#fff" stroke="${NUIT}" stroke-width="2.6"/>` + lignes(262, 96, ['bouteille', 'de 1 L'], { z: 13 }) + mot(106, 142, 'quantité versée en tout : ?', { c: K[4] }), 'Deux versements dans une bouteille'); },
  b_devfact: () => deuxRect('4 m', '_x m', '3 m', 'jardin', 'bande ajoutée'),
  n_parall: () => figure(178, ln(20, 44, 320, 44, K[1], 5) + ln(20, 146, 320, 124, K[2], 5) + ln(103.1, 166, 196.6, 4, GRIS, 7) + angle(173.5, 44, 30, 0, 60, '60°') + angle(122.3, 138.5, 34, 4, 60, '?', K[4]) + mot(320, 34, 'rail du haut', { a: 'end', c: K[1] }) + mot(320, 150, 'rail du bas, à orienter', { a: 'end', c: K[2] }) + mot(96, 92, 'traverse', { a: 'end', c: GRIS }), 'Deux rails coupés par une traverse'),
  b_transfo: () => { const F = (c: string, s: string, a: number) => `<g transform="rotate(${a} 170 92)">${poly([[196, 78], [196, 14], [244, 22], [228, 34], [244, 48], [202, 48], [202, 78]], c, s)}</g>`; return figure(190, F(CL[1], K[1], 0) + F('#E4E2F0', GRIS, 180) + `<path d="M${pol(170, 92, 58, 78).join(' ')} A58 58 0 0 0 ${pol(170, 92, 58, 150).join(' ')}" fill="none" stroke="${K[2]}" stroke-width="2.6" stroke-dasharray="6 5"/>` + vers(...pol(170, 92, 58, 144), ...pol(170, 92, 58, 154), K[2]) + mot(112, 34, '? °', { c: K[4], z: 16, a: 'end' }) + ci(170, 92, 5, NUIT) + mot(182, 108, 'O', { z: 16 }) + mot(256, 74, 'drapeau bleu', { c: K[1], a: 'start', z: 12 }) + mot(84, 124, 'drapeau gris', { c: GRIS, a: 'end', z: 12 }), 'Deux drapeaux et le point O'); },
  n_parallelo: () => { const u = 14, L = 8 * u, H = 5 * u, a = 32, dx = H * Math.sin((a * Math.PI) / 180), dy = H * Math.cos((a * Math.PI) / 180), y = 112, X = 184; return figure(152, poly([[50, y], [50 + L, y], [50 + L, y - H], [50, y - H]], CL[1], K[1], 4) + mot(50 + L / 2, y - H / 2 + 5, 'aire ?', { c: K[4] }) + cote(50, y + 14, 50 + L, y + 14, '8 dm', { dy: 18 }) + cote(40, y, 40, y - H, '5 dm', { a: 'end', dx: -4 }) + poly([[X, y], [X + L, y], [X + L + dx, y - dy], [X + dx, y - dy]], CL[2], K[2], 4) + mot(X + (L + dx) / 2, y - dy / 2 + 5, 'aire ?', { c: K[4] }) + vers(190, 30, 238, 30, K[2]) + mot(214, 20, 'on pousse', { c: K[2], z: 12 }), 'Cadre droit, puis cadre penché'); },
  volumes: () => couches(vide()),
  pourcent: () => figure(hTicket(2, true) + 4, ticket(2, 2, 162, 'Premier magasin', [['Sac', '60 €'], ['Promotion', '−15 €']], ['À payer', '? €']) + ticket(176, 2, 162, 'Second magasin', [['Sac', '60 €'], ['Promotion', '−20 %']], ['À payer', '? €']), 'Deux promotions sur un sac à 60 €'),
  moyenne: () => figure(178, [2, 4, 9].map((n, k) => Array.from({ length: n }, (_, j) => `<ellipse cx="${62 + k * 108}" cy="${138 - j * 13}" rx="30" ry="8" fill="#FFE8A3" stroke="#C99A1B" stroke-width="2"/>`).join('') + mot(62 + k * 108, 166, `${n} jetons`, { z: 14 })).join('') + ln(10, 148, 330, 148, NUIT, 2), 'Trois piles de jetons'),
  frequence: () => figure(206, mot(83, 16, 'Machine A : 50 pièces') + grille(8, 50, 6) + mot(257, 16, 'Machine B : 100 pièces') + grille(182, 100, 8) + ci(14, 197, 6, K[4]) + mot(25, 201, 'pièce défectueuse', { a: 'start', z: 12.5 }), 'Pièces défectueuses de deux machines'),
  probas: () => figure(184, sac(6, 'Sac A', 2, 2) + sac(180, 'Sac B', 5, 7) + legende(56, 176, [[2, 'boule orange'], [1, 'boule bleue']], 140), 'Deux sacs de boules'),

  /* ---------- 4e ---------- */
  n_fracmul: () => figure(150, mot(6, 16, 'tablette entière', { a: 'start' }) + [0, 1, 2].map((k) => rc(6 + k * 82, 26, 82, 46, '#E9CFB4', 1, 0, '#8A5A2B')).join('') + rc(252, 26, 82, 46, '#fff', 1, 0, '#8A5A2B').replace('stroke-width="2"', 'stroke-width="2" stroke-dasharray="6 5"') + mot(293, 53, 'déjà mangé', { c: GRIS, z: 12 }) + accolade(6, 252, 76, 'reste : {3|4} de la tablette', true) + mot(170, 138, 'on mange {2|3} de ce reste : ?', { c: K[4], z: 14 }), 'Tablette de chocolat entamée').replace('height="0"', ''),
  developper: () => deuxRect('5 m', '_x m', '2 m', 'première pièce', 'seconde pièce'),
  b_prop: () => figure(150, mot(6, 16, '8 affiches', { a: 'start', c: K[1], z: 14 }) + barre(6, 24, 131, [{ t: '12 mL d’encre', v: 1, c: 1 }], 36) + mot(6, 90, '? affiches', { a: 'start', c: K[4], z: 14 }) + barre(6, 98, 328, [{ t: '30 mL d’encre', v: 1, c: 4 }], 36), 'Encre utilisée et encre restante'),
  equations: () => figure(182, ln(60, 104, 280, 104, NUIT, 5) + poly([[170, 104], [150, 166], [190, 166]], '#DAD7EE', GRIS) + ln(110, 168, 230, 168, GRIS, 5) + ln(70, 104, 70, 92, NUIT, 3) + ln(270, 104, 270, 92, NUIT, 3) + rc(6, 84, 140, 8, GRIS, 1, 3, GRIS) + rc(212, 84, 116, 8, GRIS, 1, 3, GRIS) + [0, 1, 2].map((k) => boite(8 + k * 33, 54, 30, 29, '?', { f: '#FFE8A3', s: '#C99A1B', r: 3, z: 15 })).join('') + boite(109, 54, 36, 29, '2 kg', { f: CL[1], s: K[1], r: 3, z: 12 }) + boite(238, 44, 64, 39, '14 kg', { f: CL[1], s: K[1], r: 3, z: 15 }) + accolade(8, 104, 48, '3 boîtes identiques'), 'Balance en équilibre'),
  n_agr: () => disques(vide(['20', '6', '40', '18'])),
  n_ratio: () => melange(2, 5, 6, 'doses', 'Un verre réussi', 'La carafe'),
  mediane: () => figure(176, [10, 15, 20, 25, 30].map((v, k) => rc(6, 8 + k * 28, v * 5, 20, k === 4 ? CL[2] : CL[1], 1, 4, k === 4 ? K[2] : K[1]) + mot(12 + v * 5, 23 + k * 28, `${v} min`, { a: 'start' })).join('') + ln(214, 130, 268, 130, K[2], 2.4, '6 5') + vers(268, 130, 290, 130, K[2]) + mot(252, 118, 'déménagement', { c: K[2], z: 12 }) + mot(6, 168, 'une barre = le trajet d’une personne', { a: 'start', c: GRIS, z: 12 }), 'Temps de trajet de cinq personnes'),
  moy_pond: () => SCHEMAS.moy_pond(vide(['8', '5', '2', '1'])).replace('une colonne = une observation', 'une colonne = un avis ; une case = une étoile').replace('Toutes les valeurs relevées', 'Dix avis'),

  /* ---------- 3e ---------- */
  b_fgraph: () => figure(212, plan({ x1: 7, y1: 6, px: 1, py: 1, xn: 'durée (h)', yn: 'distance au refuge (km)', h: 208 }, (X, Y) => trait(X, Y, [[0, 1], [4, 5], [6, 1]])), 'Distance au refuge selon la durée'),
  affine_coef: () => figure(hTicket(1, true) + 4, [['1 km', '3 €'], ['2 km', '5 €'], ['3 km', '7 €']].map(([d, p], k) => ticket(4 + k * 113, 2, 106, `Facture ${k + 1}`, [[d, '']], ['Total', p])).join(''), 'Trois factures du livreur'),

  /* ---------- Première et Terminale ---------- */
  poly_image: () => figure(132, `<path d="M4 54 v-12 q0 -4 5 -5 l6 -1 l7 -12 h16 l8 12 q6 1 6 6 v12 z" fill="${K[1]}"/><path d="M19 35 l5 -8 h5 v8 z M32 35 v-8 h5 l5 8 z" fill="#fff"/>` + ci(15, 55, 6, NUIT) + ci(41, 55, 6, NUIT) + ln(4, 62, 336, 62, NUIT, 2.4) + rc(54, 68, 92, 26, CL[2], 1, 0, K[2]) + mot(100, 86, '3_x', { z: 15 }) + rc(146, 68, 184, 26, CL[4], 1, 0, K[4]) + mot(238, 86, '_x^{2}', { z: 15 }) + mot(100, 52, 'réaction', { c: K[2] }) + mot(238, 52, 'freinage', { c: K[4] }) + cote(54, 108, 330, 108, 'distance d’arrêt : _f(_x) mètres', { c: NUIT, dy: 19 }), 'Distance d’arrêt d’une voiture'),
  n_tangente: () => chrono(vide()),
  evol_succ: () => remises('100', '50', '20'),
  point_moyen: () => figure(262, plan({ x1: 9, y1: 9, px: 1, py: 1, xn: 'x', yn: 'y', h: 236 }, (X, Y) => [[1, 2], [3, 5], [5, 5], [7, 8]].map(([x, y]) => rc(X(x) - 8, Y(y) - 8, 16, 16, K[1], 1, 3)).join('')) + rc(50, 243, 14, 14, K[1], 1, 3) + mot(70, 255, 'magasin', { a: 'start' }) + mot(170, 255, '? : entrepôt à placer', { a: 'start', c: K[2] }), 'Plan avec quatre magasins'),
  ajustement: () => figure(220, plan({ x1: 7, y1: 80, px: 1, py: 10, xn: 'semaine', yn: 'ventes', h: 216 }, (X, Y) => [22, 28, 41, 49, 61].map((v, k) => ln(X(k + 1) - 5, Y(v) - 5, X(k + 1) + 5, Y(v) + 5, K[4], 2.6) + ln(X(k + 1) - 5, Y(v) + 5, X(k + 1) + 5, Y(v) - 5, K[4], 2.6)).join('') + ln(X(6), Y(0), X(6), Y(78), K[2], 2, '6 5') + mot(X(6) + 12, Y(40), '?', { c: K[2], z: 17, h: true })), 'Ventes de cinq semaines'),
  vecteurs: () => deplacement(vide()),
  derivee3: () => figure(216, plan({ x1: 2.5, y1: 8, px: 0.5, py: 1, xn: 'x', yn: 'y', h: 212 }, (X, Y) => trait(X, Y, ech((x) => x * x, 0, 2.5), K[1]) + trait(X, Y, ech((x) => x ** 3, 0, 2), K[4]) + mot(X(2.3), Y(3.7), '_x^{2}', { c: K[1], z: 17, h: true }) + mot(X(1.6), Y(6.4), '_x^{3}', { c: K[4], z: 17, h: true })), 'Courbes de x au carré et de x au cube')
};

const grandHuit = (): string => figure(182, `<rect x="4" y="4" width="332" height="172" rx="12" fill="#fff" stroke="${BORD}" stroke-width="2"/>` + [[128, 1], [212, 2]].map(([x, c]) => `<ellipse cx="${x}" cy="92" rx="92" ry="56" fill="${K[c]}" fill-opacity=".2" stroke="${K[c]}" stroke-width="2.4"/>`).join('') + mot(14, 26, 'grand huit : 120', { c: K[1], a: 'start', z: 14 }) + mot(326, 26, 'rivière : 90', { c: K[2], a: 'end', z: 14 }) + lignes(170, 92, ['les deux', '?'], { z: 14 }) + mot(170, 168, '200 visiteurs en tout', { c: GRIS }), 'Visiteurs du grand huit et de la rivière');
/** Automatismes du brevet qui partent de la même situation qu'une notion du collège. */
const COMME: Record<string, string> = { b_droite: 'n_droite', b_fraccalc: 'frac_add', b_equa: 'equations', b_volumes: 'volumes', b_proba: 'probas', b_freq: 'frequence', b_moy: 'moyenne', b_med: 'mediane', b_evol: 'pourcent' };
for (const [b, n] of Object.entries(COMME)) NOTIONS[b] = NOTIONS[n];

/** clé = titre ; le schéma reçoit l'énoncé (tableau compris) */
export const SITUATIONS: Record<string, (s: string) => string> = {
  'L\'application est-elle truquée ?': () => figure(108, mot(170, 16, 'les 20 questions posées') + pastilles(10, 24, 320, 20, [[2, 1]], 10).b.replace(/#D5D2EA/g, '#CFCBE8') + legende(40, 100, [[2, 'musique'], ['#CFCBE8', 'autre thème']], 130), 'Vingt questions, dont une de musique'),
  'Le visiteur du jour': (s) => barresTableau({ ...vide(), f: s }),
  'Un calcul surprenant': grandHuit,
  'Une conclusion trop rapide ?': () => groupes([['80 jeunes', 80, 60], ['120 adultes', 120, 60]], 'ont fait le grand huit'),
  'Peut-on faire confiance à l\'application ?': () => groupes([['60 jours de pluie', 60, 54], ['140 jours sans pluie', 140, 28]], 'pluie annoncée la veille'),
  'La date a-t-elle une influence ?': () => groupes([['100 jours pairs', 100, 30], ['50 jours d’hiver', 50, 25]], 'jours de pluie'),
  'La durée totale du programme': () => sauts({ v: ['15', '?', '…', '51'], r: ['séance 1', 'séance 2', '', 'séance 10'], op: '+ 4', total: 'durée totale des 10 séances : ? minutes' }, 'Durées des dix séances')
};

export function illustrerSituations(): void {
  for (const cle of ['seconde:7', 'premiere:3', 'terminale:3', 'premiere:0'])
    SEQ[cle].parties.forEach((p) => {
      const blocs = p.b;
      p.b = () => blocs().map((b) => {
        const d = estSituation(b) && !b.f ? SITUATIONS[b.t || ''] : undefined;
        return d && estSituation(b) ? { ...b, f: () => d(b.s) } : b;
      });
    });
}
