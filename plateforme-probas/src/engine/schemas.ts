/**
 * Schémas des situations (largeur 340) : un schéma montre les données de l'énoncé — longueurs cotées, quantités,
 * prix, étapes — et marque d'un « ? » ce que l'on cherche. Il ne donne jamais la réponse.
 */
import { CL, K, ci, fg, ln, rc, sect } from './svg';

export const NUIT = '#22204A', GRIS = '#5E5C80', LILAS = '#EFEDFD', BORD = '#B9B4E0';
const nb = (v: number) => v.toFixed(1);

/* ---------- textes ---------- */
const largeur = (s: string, z: number) => s.replace(/[_^{}]/g, '').length * z * 0.56;
/** taille réduite pour tenir dans une largeur, jamais sous 11 */
export const taille = (s: string, l: number, z = 13): number => Math.max(11, Math.min(z, (l / Math.max(1, largeur(s, 1))) * 0.98));
const riche = (s: string) =>
  s
    .replace(/_([a-zA-Z])/g, '<tspan font-family="STIX Two Text,Times New Roman,serif" font-style="italic" font-weight="600" font-size="1.1em">$1</tspan>')
    .replace(/~(\d+|n)/g, '<tspan dy=".3em" font-size=".72em">$1</tspan><tspan dy="-.22em" font-size=".72em">\u200b</tspan>')
    .replace(/\^\{([^}]+)\}/g, '<tspan dy="-.42em" font-size=".72em">$1</tspan><tspan dy=".3em">\u200b</tspan>');
/** texte sur fond quelconque : `{a|b}` en vraie fraction, `_x` en italique, `q^{x}` en exposant, `u~1` en indice */
export function mot(x: number, y: number, s: string, o: { z?: number; c?: string; a?: 'start' | 'middle' | 'end'; h?: boolean } = {}): string {
  const z = o.z ?? 13, c = o.c ?? NUIT, a = o.a ?? 'middle';
  const halo = o.h ? ' style="paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round"' : '';
  const un = (X: number, Y: number, t: string, an: string, Z = z) => `<text x="${nb(X)}" y="${nb(Y)}" font-size="${nb(Z)}" font-weight="700" fill="${c}" text-anchor="${an}"${halo}>${riche(t)}</text>`;
  if (!/\{[^{}|]+\|/.test(s)) return un(x, y, s, a);
  const P = s.split(/(\{[^{}|]+\|[^{}]+\})/).filter(Boolean), W = P.map((p) => (p[0] === '{' ? Math.max(...p.slice(1, -1).split('|').map((q) => largeur(q, z))) + 5 : largeur(p, z) + (/^ | $/.test(p) ? 2 : 0)));
  const T = W.reduce((u, v) => u + v, 0);
  let X = a === 'start' ? x : a === 'end' ? x - T : x - T / 2, b = '';
  P.forEach((p, k) => {
    if (p[0] === '{') {
      const [n, d] = p.slice(1, -1).split('|');
      b += un(X + W[k] / 2, y - z * 0.48, n, 'middle') + ln(X + 1, y - z * 0.32, X + W[k] - 1, y - z * 0.32, c, 1.5) + un(X + W[k] / 2, y + z * 0.68, d, 'middle');
    } else b += un(X + W[k] / 2, y, p.trim(), 'middle');
    X += W[k];
  });
  return b;
}
export const couper = (t: string, n: number): string[] => {
  const L: string[] = [];
  t.replace(/ ([€?:;]|%)/g, '\u00a0$1').replace(/(\d) (?=\S)/g, '$1\u00a0').split(' ').forEach((m) => (L.length && (L[L.length - 1] + ' ' + m).length <= n ? (L[L.length - 1] += ' ' + m) : L.push(m)));
  return L;
};
/** lignes centrées autour de y */
export const lignes = (x: number, y: number, L: string[], o: Parameters<typeof mot>[3] & { pas?: number } = {}): string => {
  const p = o.pas ?? (o.z ?? 13) * 1.25;
  return L.map((t, k) => mot(x, y + (o.z ?? 13) * 0.35 + (k - (L.length - 1) / 2) * p, t, o)).join('');
};
/** boîte avec du texte centré */
export const boite = (x: number, y: number, l: number, h: number, t: string | string[], o: { f?: string; s?: string; z?: number; c?: string; r?: number; d?: string } = {}): string => {
  const L = Array.isArray(t) ? t : couper(t, Math.floor((l - 6) / ((o.z ?? 13) * 0.56))), z = Math.min(...L.map((s) => taille(s, l - 6, o.z ?? 13)));
  return `<rect x="${nb(x)}" y="${nb(y)}" width="${nb(l)}" height="${nb(h)}" rx="${o.r ?? 8}" fill="${o.f ?? '#fff'}" stroke="${o.s ?? BORD}" stroke-width="2"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>` + lignes(x + l / 2, y + h / 2, L, { z, c: o.c });
};

/* ---------- traits ---------- */
const pointe = (x: number, y: number, a: number, c: string, t = 8) => `<path d="M0 0 l${-t} ${-t * 0.5} v${t} z" fill="${c}" transform="translate(${nb(x)} ${nb(y)}) rotate(${nb((a * 180) / Math.PI)})"/>`;
/** flèche dont la pointe touche l'arrivée */
export const vers = (x1: number, y1: number, x2: number, y2: number, c: string = NUIT, w = 2.4): string => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return ln(+nb(x1), +nb(y1), +nb(x2 - 6 * Math.cos(a)), +nb(y2 - 6 * Math.sin(a)), c, w) + pointe(x2, y2, a, c, 9);
};
/** cote : double flèche et mesure. `dx`, `dy` : décalage du texte par rapport au milieu */
export const cote = (x1: number, y1: number, x2: number, y2: number, t: string, o: { c?: string; dx?: number; dy?: number; a?: 'start' | 'middle' | 'end'; z?: number } = {}): string => {
  const c = o.c ?? K[4], a = Math.atan2(y2 - y1, x2 - x1), v = Math.abs(x2 - x1) < 4;
  return ln(+nb(x1), +nb(y1), +nb(x2), +nb(y2), c, 1.6) + pointe(x2, y2, a, c) + pointe(x1, y1, a + Math.PI, c) +
    mot((x1 + x2) / 2 + (o.dx ?? (v ? 7 : 0)), (y1 + y2) / 2 + (o.dy ?? (v ? 5 : -6)), t, { c, z: o.z ?? 13, a: o.a ?? (v ? 'start' : 'middle'), h: true });
};
/** accolade horizontale ; au-dessus (pointe vers le haut) ou au-dessous */
export const accolade = (x1: number, x2: number, y: number, t: string, dessous = false, c: string = NUIT): string => {
  const s = dessous ? 1 : -1, m = (x1 + x2) / 2, q = Math.min(6, (x2 - x1) / 4), z = taille(t, 320, 13), L = (t.length * z * 0.56) / 2;
  return `<path d="M${nb(x1)} ${y} q0 ${s * 6} ${q} ${s * 6} H${nb(m - q)} q${q} 0 ${q} ${s * 6} q0 ${-s * 6} ${q} ${-s * 6} H${nb(x2 - q)} q${q} 0 ${q} ${-s * 6}" fill="none" stroke="${c}" stroke-width="1.8"/>` +
    mot(Math.max(L + 2, Math.min(338 - L, m)), y + (dessous ? 26 : -16), t, { z, c });
};
/** codage de l'angle droit au point (x ; y), côtés vers (u ; v) et (p ; q) */
export const droit = (x: number, y: number, a: number, b: number, c = 11): string => {
  const r = (t: number) => [Math.cos((t * Math.PI) / 180) * c, -Math.sin((t * Math.PI) / 180) * c], [p, q] = [r(a), r(b)];
  return `<path d="M${nb(x + p[0])} ${nb(y + p[1])} L${nb(x + p[0] + q[0])} ${nb(y + p[1] + q[1])} L${nb(x + q[0])} ${nb(y + q[1])}" fill="none" stroke="${K[4]}" stroke-width="2"/>`;
};
/** arc d'angle de a à b (degrés) et sa mesure */
export const angle = (x: number, y: number, r: number, a: number, b: number, t = '', c: string = K[2]): string => {
  const p = (d: number, R = r) => [x + R * Math.cos((d * Math.PI) / 180), y - R * Math.sin((d * Math.PI) / 180)], m = p((a + b) / 2, r + 15), [s, e] = [p(a), p(b)];
  return `<path d="M${nb(s[0])} ${nb(s[1])} A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 0 ${nb(e[0])} ${nb(e[1])}" fill="none" stroke="${c}" stroke-width="2.4"/>` + (t ? mot(m[0], m[1] + 5, t, { c, h: true }) : '');
};
export const poly = (P: [number, number][], f = 'none', s: string = NUIT, w = 2.4, d = ''): string => `<polygon points="${P.map((p) => p.map(nb).join(',')).join(' ')}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
export const sol = (x1: number, x2: number, y: number): string => {
  let b = ln(x1, y, x2, y, NUIT, 2.4);
  for (let x = x1 + 8; x <= x2; x += 12) b += ln(x, y + 1.5, x - 6, y + 8, GRIS, 1.2);
  return b;
};
export const mur = (x: number, y1: number, y2: number, gauche = true): string => {
  let b = ln(x, y1, x, y2, NUIT, 2.4);
  for (let y = y1 + 8; y <= y2; y += 12) b += ln(x, y, x + (gauche ? -7 : 7), y - 6, GRIS, 1.2);
  return b;
};
export const figure = (h: number, b: string, l: string): string => fg(h, b, l).replace('class="fig"', 'class="fig schema"');

/* ---------- papiers et étiquettes ---------- */
/** étiquette de prix */
export const prix = (x: number, y: number, l: number, t: string, o: { f?: string; h?: number; z?: number } = {}): string => {
  const h = o.h ?? 30, f = o.f ?? '#FFE8A3';
  return `<path d="M${x} ${y + h / 2} l10 ${-h / 2} h${l - 14} a4 4 0 0 1 4 4 v${h - 8} a4 4 0 0 1 -4 4 h${-(l - 14)} z" fill="${f}" stroke="#C99A1B" stroke-width="1.8"/>` + ci(x + 11, y + h / 2, 2.6, '#fff') + mot(x + 9 + l / 2, y + h / 2 + 5, t, { z: taille(t, l - 22, o.z ?? 14) });
};
/** ticket ou facture : lignes « intitulé … montant », puis total */
export const ticket = (x: number, y: number, l: number, titre: string, L: [string, string][], total?: [string, string], pas = 21): string => {
  const h = 30 + L.length * pas + (total ? 30 : 4);
  let d = `M${x} ${y} h${l} v${h} `;
  const n = Math.round(l / 10), p = l / n;
  for (let k = 0; k < n; k++) d += `l${nb(-p / 2)} 6 l${nb(-p / 2)} -6 `;
  const paire = ([a, b]: [string, string], Y: number, z = 13, c = NUIT) => {
    const t = taille(a + '  ' + b, l - 16, z);
    return mot(x + 8, Y, a, { a: 'start', z: t, c }) + mot(x + l - 8, Y, b, { a: 'end', z: t, c });
  };
  return `<path d="${d}z" fill="#fff" stroke="${BORD}" stroke-width="2"/>` + mot(x + l / 2, y + 18, titre, { z: taille(titre, l - 12, 13), c: GRIS }) + ln(x + 8, y + 25, x + l - 8, y + 25, BORD, 1.5) +
    L.map((t, k) => paire(t, y + 43 + k * pas)).join('') + (total ? ln(x + 8, y + 32 + L.length * pas, x + l - 8, y + 32 + L.length * pas, NUIT, 1.6) + paire(total, y + 50 + L.length * pas, 14, K[4]) : '');
};
export const hTicket = (n: number, total: boolean, pas = 21): number => 30 + n * pas + (total ? 30 : 4) + 8;

/* ---------- modèles en barres ---------- */
export interface Part { t: string; v: number; c?: number; vide?: boolean; d?: boolean }
/** barre partagée : chaque part a une longueur proportionnelle à sa valeur */
export const barre = (x: number, y: number, l: number, P: Part[], h = 34): string => {
  const T = P.reduce((s, p) => s + p.v, 0);
  let X = x, b = '', dehors = '';
  P.forEach((p, k) => {
    const w = (p.v / T) * l, c = p.c ?? (k % 4) + 1, L = [p.t], z = taille(p.t, w - 4, 13), ok = largeur(p.t, z) <= w - 2;
    b += `<rect x="${nb(X)}" y="${y}" width="${nb(w)}" height="${h}" fill="${p.vide ? '#fff' : CL[c]}" stroke="${K[c]}" stroke-width="2"${p.d ? ' stroke-dasharray="5 4"' : ''}/>`;
    if (ok) b += lignes(X + w / 2, y + h / 2, L, { z });
    else if (p.t) dehors += ln(X + w / 2, y + h, X + w / 2, y + h + 6, K[c], 1.6) + mot(Math.min(338 - largeur(p.t, 12) / 2, Math.max(largeur(p.t, 12) / 2 + 2, X + w / 2)), y + h + 18, p.t, { z: 12 });
    X += w;
  });
  return b + dehors;
};
/** objets en ligne (carrés), pour une quantité à compter */
export const rang = (x: number, y: number, n: number, pas: number, c: number, col = n): string => Array.from({ length: n }, (_, k) => rc(x + (k % col) * pas, y + Math.floor(k / col) * pas, pas - 2, pas - 2, CL[c], 1, 3, K[c])).join('');

/** Deux quantités proportionnelles : a objets demandent qa, b objets demandent « ? ». */
export function proportion(a: number, qa: string, b: number, X: string, quoi = '?'): string {
  const m = Math.max(a, b), p = Math.min(22, 330 / m);
  const L = (y: number, n: number, q: string, c: number) => mot(6, y, `${n} ${X}`, { a: 'start' }) + rang(6, y + 7, n, p, c) + accolade(6, 6 + n * p - 2, y + 11 + p, q, true, c === 1 ? K[1] : K[4]);
  return figure(2 * (48 + p) + 34, L(16, a, qa, 1) + L(76 + p, b, quoi, 2), `${a} ${X} : ${qa} ; ${b} ${X} : ${quoi}`);
}

/** Étapes successives : une valeur par case, l'opération sur chaque flèche. « … » : étapes non dessinées. */
export function etapesSchema(o: { v: string[]; r?: string[]; op: string | string[]; note?: string; total?: string; seuil?: string; titre?: string; c?: number }): { h: number; b: string } {
  const n = o.v.length, p = 336 / n, l = Math.min(64, p - 10), y = 46 + (o.titre ? 20 : 0), c = o.c ?? 1;
  const X = (k: number) => 2 + p * (k + 0.5), op = (k: number) => (Array.isArray(o.op) ? o.op[k] ?? '' : o.op);
  let b = o.titre ? mot(4, 15, o.titre, { a: 'start', z: taille(o.titre, 332, 13) }) : '';
  o.v.forEach((v, k) => {
    const last = k === n - 1;
    b += v === '…' ? mot(X(k), y + 24, '…', { z: 22 }) : boite(X(k) - l / 2, y, l, 36, [v], { f: v === '?' ? '#FFF6D6' : CL[c], s: v === '?' ? '#C99A1B' : K[c], z: 15 });
    if (o.r?.[k]) b += mot(X(k), y + 53, o.r[k], { z: taille(o.r[k], p - 2, 12), c: GRIS });
    if (!last) {
      const a = X(k) + 7, e = X(k + 1) - 7, t = op(k);
      b += `<path d="M${nb(a)} ${y - 3} Q${nb((a + e) / 2)} ${y - 27} ${nb(e - 3)} ${y - 6}" fill="none" stroke="${K[2]}" stroke-width="2.2"/>` + pointe(e, y - 2, 0.95, K[2]) + (t ? mot((a + e) / 2, y - 21, t, { z: taille(t, p - 4, 13), c: K[2] }) : '');
    }
  });
  let h = y + (o.r ? 60 : 42);
  if (o.total) (b += accolade(X(0) - l / 2, X(n - 1) + l / 2, h, o.total, true)), (h += 32);
  for (const t of [o.note, o.seuil && `⚑ ${o.seuil}`]) if (t) couper(t, 46).forEach((s) => ((b += mot(170, h + 14, s.replace('⚑ ', ''), { c: t[0] === '⚑' ? K[4] : NUIT })), (h += 18)));
  return { h: h + 4, b };
}
export const sauts = (o: Parameters<typeof etapesSchema>[0], l = 'Étapes de la situation'): string => { const z = etapesSchema(o); return figure(z.h, z.b, l); };
/** plusieurs dessins l'un sous l'autre */
export const pile = (L: { h: number; b: string }[], l: string, e = 8): string => {
  let y = 0;
  const b = L.map((z) => { const g = `<g transform="translate(0 ${y})">${z.b}</g>`; y += z.h + e; return g; }).join('');
  return figure(y, b, l);
};

/** Tarifs comparés : une case fixe, puis une case par unité. Chaque case est proportionnelle au prix. */
export function tarifs(L: { t: string; fixe?: [string, number]; un: [string, number] }[], unite: string, n = 3): string {
  const m = Math.max(...L.map((z) => (z.fixe?.[1] ?? 0) + n * z.un[1])), l = 290;
  let y = 4, b = '';
  L.forEach((z, k) => {
    b += mot(6, y + 13, z.t, { a: 'start', z: taille(z.t, 330, 13) });
    const P: Part[] = [...(z.fixe && z.fixe[1] ? [{ t: z.fixe[0], v: z.fixe[1], c: 5 }] : []), ...Array.from({ length: n }, () => ({ t: z.un[0], v: z.un[1], c: k + 1 }))];
    const T = P.reduce((s, p) => s + p.v, 0), w = Math.max(190, (T / m) * l);
    /* une petite somme garde une case lisible */
    const min = (46 / w) * T, Q = P.map((p) => ({ ...p, v: Math.max(p.v, min) })), S = Q.reduce((s, p) => s + p.v, 0);
    b += barre(6, y + 20, w, Q.map((p) => ({ ...p, v: (p.v / S) * T })), 32) + mot(6 + w + 14, y + 42, '…', { z: 20 });
    y += 62;
  });
  return figure(y + 16, b + mot(170, y + 10, unite, { c: GRIS, z: taille(unite, 330, 12.5) }), L.map((z) => z.t).join(' ; '));
}

/* ---------- lots d'objets ---------- */
/** n objets ronds rangés ; les catégories se suivent */
export const pastilles = (x: number, y: number, l: number, n: number, C: [number, number][], col?: number): { h: number; b: string } => {
  const c = col ?? (n <= 10 ? n : n <= 20 ? 10 : n <= 50 ? 10 : 20), p = Math.min(26, l / c), x0 = x + (l - p * c) / 2;
  const coul = C.flatMap(([k, q]) => Array.from({ length: q }, () => k));
  return { h: Math.ceil(n / c) * p, b: Array.from({ length: n }, (_, k) => ci(x0 + ((k % c) + 0.5) * p, y + (Math.floor(k / c) + 0.5) * p, p * 0.4, K[coul[k]] ?? '#D5D2EA')).join('') };
};
/** légende : pastille de couleur et nom */
export const legende = (x: number, y: number, L: [number | string, string][], pas: number): string => L.map(([c, t], k) => ci(x + 6 + k * pas, y - 4, 6, typeof c === 'number' ? K[c] : c) + mot(x + 17 + k * pas, y, t, { a: 'start', z: taille(t, pas - 20, 12.5) })).join('');

/* ---------- solides ---------- */
/** pavé droit vu en perspective cavalière : coin avant gauche en bas (x ; y) */
export function pave(x: number, y: number, L: number, h: number, p: number, o: { f?: number; t?: [string, string, string]; cache?: boolean } = {}): string {
  const u = p * 0.7, v = p * 0.5, c = o.f ?? 1, t = o.t;
  return poly([[x, y], [x + L, y], [x + L, y - h], [x, y - h]], CL[c], K[c]) + poly([[x, y - h], [x + L, y - h], [x + L + u, y - h - v], [x + u, y - h - v]], '#fff', K[c]) + poly([[x + L, y], [x + L + u, y - v], [x + L + u, y - h - v], [x + L, y - h]], CL[c], K[c]) +
    (o.cache ? [[x, y, x + u, y - v], [x + u, y - v, x + L + u, y - v], [x + u, y - v, x + u, y - h - v]].map(([a, b, d, e]) => ln(a, b, d, e, K[c], 1.5, '5 4')).join('') : '') +
    (t?.[0] ? cote(x, y + 9, x + L, y + 9, t[0], { dy: 17 }) : '') + (t?.[1] ? cote(x + L + 7, y + 5, x + L + u + 7, y - v + 5, t[1], { dx: 8, dy: 12, a: 'start' }) : '') + (t?.[2] ? cote(x + L + u + 9, y - v - 3, x + L + u + 9, y - h - v, t[2]) : '');
}
export const cylindre = (x: number, y: number, r: number, h: number, t?: [string, string], c = 2): string => {
  const e = r * 0.28;
  return `<path d="M${x - r} ${y - h} V${y} A${r} ${nb(e)} 0 0 0 ${x + r} ${y} V${y - h}" fill="${CL[c]}" stroke="${K[c]}" stroke-width="2.4"/><ellipse cx="${x}" cy="${y - h}" rx="${r}" ry="${nb(e)}" fill="#fff" stroke="${K[c]}" stroke-width="2.4"/>` +
    (t?.[0] ? cote(x - r, y - h - e - 7, x + r, y - h - e - 7, t[0]) : '') + (t?.[1] ? cote(x + r + 9, y, x + r + 9, y - h, t[1]) : '');
};

/* ---------- cercle ---------- */
/** cercle de rayon 1 m avec le point M à l'angle a */
export function cercle(a: number, o: { t?: string; deco?: 'rayons' | 'horloge' | 'pales' | 'trous'; autres?: [number, string][]; proj?: [string, string]; M?: string; R?: string; hauteur?: string } = {}): string {
  const X = 150, Y = 112, R = 86, p = (d: number, r = R) => [X + r * Math.cos((d * Math.PI) / 180), Y - r * Math.sin((d * Math.PI) / 180)], [mx, my] = p(a);
  let b = `<circle cx="${X}" cy="${Y}" r="${R}" fill="#fff" stroke="${K[1]}" stroke-width="3"/>`;
  if (o.deco === 'rayons') for (let d = 0; d < 360; d += 45) b += ln(X, Y, +nb(p(d)[0]), +nb(p(d)[1]), '#D5D2EA', 2);
  if (o.deco === 'horloge') for (let d = 0; d < 360; d += 30) b += ln(+nb(p(d, R - 9)[0]), +nb(p(d, R - 9)[1]), +nb(p(d)[0]), +nb(p(d)[1]), GRIS, d % 90 ? 1.6 : 3);
  if (o.deco === 'pales') for (let d = 0; d < 360; d += 30) b += ln(+nb(p(d, R - 4)[0]), +nb(p(d, R - 4)[1]), +nb(p(d, R + 9)[0]), +nb(p(d, R + 9)[1]), '#8A86B8', 5);
  b += ln(X - R - 12, Y, X + R + 12, Y, GRIS, 1.5, '5 4') + ln(X, Y - R - 12, X, Y + R + 12, GRIS, 1.5, '5 4');
  for (const [d, t] of o.autres ?? []) { const [x, y] = p(d), [u, v] = p(d, R + 16); b += ci(x, y, 6, K[2]) + mot(u, v + 5, t, { c: K[2], z: 15 }); }
  b += ln(X, Y, +nb(mx), +nb(my), NUIT, 3) + mot((X + mx) / 2 - 10, (Y + my) / 2 - 8, o.R ?? '1 m', { h: true, a: 'end' });
  if (o.proj) b += ln(+nb(mx), +nb(my), +nb(mx), Y, K[3], 2.2, '5 4') + cote(X, Y + 14, mx, Y + 14, o.proj[0], { c: K[3], dy: 17 }) + (o.proj[1] ? mot(mx + 7, (Y + my) / 2 + 5, o.proj[1], { c: K[4], a: 'start', h: true }) + ln(+nb(mx), +nb(my), +nb(mx), Y, K[4], 2.4) : '');
  if (o.hauteur) b += cote(X + R + 24, Y, X + R + 24, my, o.hauteur, { c: K[4] }) + ln(+nb(mx), +nb(my), X + R + 28, +nb(my), K[4], 1.4, '4 4');
  const [u, v] = p(a, R + 16);
  return figure(226, b + angle(X, Y, 28, 0, a, o.t ?? '') + ci(mx, my, 7, K[4]) + ci(X, Y, 3.5, NUIT) + mot(X - 9, Y + 17, 'O', { z: 14 }) + mot(u, v + 4, o.M ?? 'M', { c: K[4], z: (o.M?.length ?? 1) > 2 ? 13 : 16, a: (o.M?.length ?? 1) > 2 ? 'start' : 'middle' }), 'Cercle de rayon 1 m et point M');
}
export { CL, K, ci, ln, rc, sect };
