/**
 * Scènes à manipuler (largeur 340) : on agit sur des objets — ajouter un article, peser un colis, passer au jour suivant —
 * et le résultat se met à jour. Un élément `data-r="0:+1"` change le réglage n° 0 d'un pas quand on le touche ;
 * `data-r="0:=4"` le place sur 4. Les mêmes actions existent en boutons sous la figure.
 */
import { nf, rnd } from './format';
import { ICONES } from './icones';
import { PERSO } from './icones-metier';
import { ci, K, CL, ln, rc, tt, VIO } from './svg';
import type { Manip } from './questions';

type Dessin = Pick<Manip, 'h' | 'd' | 'b'>;
const LILAS = '#EFEDFD', BORD = '#D9D5F3', NUIT = '#22204A', VERT = '#0B8F6B';
const s_ = (n: number) => (n > 1 ? 's' : '');

/** pictogramme : identifiant, position du coin haut gauche, côté */
export const ic = (n: string, x: number, y: number, c: number): string => {
  const b = PERSO[n] || ICONES[n];
  if (!b) throw new Error(`Pictogramme absent : ${n}`);
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(c / 32).toFixed(3)})">${b}</g>`;
};
/** élément que l'on peut toucher */
export const touche = (r: string, b: string, c = ''): string => `<g class="tap ${c}" data-r="${r}">${b}</g>`;
const cadre = (x: number, y: number, l: number, h: number, f = '#fff', s: string = BORD, r = 12) => `<rect x="${x}" y="${y}" width="${l}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="2"/>`;
const contour = (b: string) => `<g style="paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round">${b}</g>`;
const mont = (v: number, u: string) => `${u === '€' && Math.abs(v - Math.round(v)) > 0.004 ? v.toFixed(2).replace('.', ',') : nf(rnd(v, 2))}${u ? '\u00a0' + u : ''}`;
/** texte réduit pour tenir dans une largeur */
const tenir = (t: string, l: number, z: number) => Math.min(z, (l / Math.max(1, t.length)) * 1.75);

/** n objets rangés dans un cadre prévu pour `max` */
function ranger(n: number, max: number, x: number, y: number, l: number, h: number, objet: (x: number, y: number, c: number, k: number) => string, cmax = 44): string {
  let col = 1, cote = 0;
  for (let c = 1; c <= max; c++) {
    const z = Math.min(l / c, h / Math.ceil(max / c));
    if (z > cote + 0.01) (cote = z), (col = c);
  }
  const z = Math.min(cote, cmax), pas = l / col, ph = Math.min(h / Math.ceil(max / col), z * 1.25);
  return Array.from({ length: n }, (_, k) => objet(x + (k % col) * pas + (pas - z) / 2, y + Math.floor(k / col) * ph + (ph - z) / 2, z, k)).join('');
}

export interface Caisse { t: string; v: (n: number) => number; u?: string }
/**
 * Étagère à gauche, panier à droite, montant en bas. Toucher l'article de l'étagère l'ajoute, toucher un article du panier le retire.
 */
export function panier(o: { ic: string; prix: (n: number) => string; max: number; lignes?: (n: number) => string[]; caisses: Caisse[]; lieu?: string; vide?: string }): Dessin {
  return {
    h: 204,
    d: (n) => {
      const et = touche('0:+1', cadre(4, 4, 94, 126, '#fff', VIO) + ic(o.ic, 26, 12, 50) + `<rect x="14" y="66" width="74" height="24" rx="8" fill="#FFE8A3"/>` + tt(51, 83, o.prix(n), NUIT, tenir(o.prix(n), 62, 14)) + `<rect x="12" y="98" width="78" height="25" rx="12" fill="${VIO}"/>` + tt(51, 115, 'Ajouter', '#fff', 13));
      const zone = cadre(108, 4, 228, 126, LILAS) + tt(118, 21, o.lieu || 'Commande', '#5E5C80', 11.5, 1, 'start');
      const dedans = n ? ranger(n, o.max, 114, 28, 216, 98, (x, y, c, k) => touche('0:-1', ic(o.ic, x + 1, y + 1, c - 2), k === n - 1 ? 'neuf' : '')) : tt(222, 82, o.vide || 'Rien pour l’instant', '#5E5C80', 13, 1);
      const L = o.lignes?.(n) || [];
      const nb = o.caisses.length, l = (332 - (nb - 1) * 8) / nb;
      const ec = o.caisses
        .map((c, k) => {
          const x = 4 + k * (l + 8), m = mont(c.v(n), c.u ?? '€'), seule = nb === 1;
          return `<rect x="${x}" y="138" width="${l}" height="62" rx="12" fill="${NUIT}"/>` + (seule && L.length ? L.map((t, i) => tt(x + 14, 161 + i * 20, t, '#CFCBFF', 13, 1, 'start')).join('') + tt(x + l - 14, 178, m, '#7CF2C4', 27, 1, 'end') : tt(x + l / 2, 158, c.t, '#CFCBFF', 13) + tt(x + l / 2, 188, m, '#7CF2C4', 25));
        })
        .join('');
      return et + zone + dedans + ec;
    }
  };
}

/**
 * Colonnes qui apparaissent étape après étape : le passé reste visible, l'avenir est caché.
 * `W` : seconde série ; `cumul` : pile du total à droite.
 */
export function etapes(o: { nom: string; de: number; a: number; V: (n: number) => number; W?: (n: number) => number; noms?: [string, string]; u: string; seuil?: { v: number; t: string }; cumul?: boolean; d?: number }): Dessin {
  const nb = o.a - o.de + 1, x0 = 10, l = (o.cumul ? 248 : 320) / nb, bas = 176, haut = 34;
  const ns = Array.from({ length: nb }, (_, k) => o.de + k);
  const tot = (n: number) => ns.filter((k) => k <= n).reduce((s, k) => s + o.V(k), 0);
  const max = Math.max(...ns.map(o.V), ...(o.W ? ns.map(o.W) : []), o.seuil && !o.cumul ? o.seuil.v : 0);
  const H = (v: number, m = max) => (v / m) * (bas - haut);
  const ec = (v: number) => nf(rnd(v, o.d ?? 2));
  return {
    h: 214,
    d: (n) => {
      let b = '', tx = '';
      ns.forEach((k, i) => {
        const x = x0 + i * l, vu = k <= n, der = k === n;
        if (!vu) {
          b += touche(`0:=${k}`, `<rect x="${(x + 3).toFixed(1)}" y="${bas - 34}" width="${(l - 6).toFixed(1)}" height="34" rx="6" fill="#F7F6FE" stroke="${BORD}" stroke-width="1.5" stroke-dasharray="4 4"/>` + tt(x + l / 2, bas - 11, '?', '#8A86B8', 15));
        } else {
          const S = o.W ? [o.V(k), o.W(k)] : [o.V(k)], w = (l - 6) / S.length;
          S.forEach((v, j) => {
            b += `<g class="${der ? 'monte' : ''}">${rc(x + 3 + j * w, bas - H(v), w, H(v), o.W ? [K[1], K[2]][j] : der ? K[2] : K[1], der || !o.W ? 1 : 0.55, 5)}</g>`;
            const t = ec(v), place = t.length * 7 < w + 4;
            if (der && (o.W || !place)) return;
            if (place) tx += tt(x + 3 + (j + 0.5) * w, bas - H(v) - 5, t, NUIT, der ? 13 : 11.5);
          });
          if (der && !o.W && ec(o.V(k)).length * 7 >= l - 2) tx += tt(Math.min(340 - ec(o.V(k)).length * 4, Math.max(ec(o.V(k)).length * 4, x + l / 2)), bas - H(o.V(k)) - 5, ec(o.V(k)), NUIT, 13);
        }
        b += tt(x + l / 2, bas + 16, k, der ? K[2] : NUIT, der ? 14 : 12);
      });
      b += ln(6, bas, o.cumul ? 262 : 334, bas, NUIT, 2) + tt(o.cumul ? 134 : 170, 209, o.nom, '#5E5C80', 12.5);
      if (o.cumul) {
        const T = tot(o.a), x = 276;
        let y = bas;
        ns.filter((k) => k <= n).forEach((k) => {
          const h = H(o.V(k), T);
          y -= h;
          b += `<g class="${k === n ? 'monte' : ''}">${rc(x, y, 54, h, k === n ? K[2] : K[1], 1, 3)}</g>`;
        });
        b += ln(268, bas, 338, bas, NUIT, 2) + tt(303, bas + 16, 'Total', NUIT, 13);
        tx += tt(303, y - 5, ec(tot(n)), NUIT, 14);
        if (o.seuil) b += ln(266, bas - H(o.seuil.v, T), 338, bas - H(o.seuil.v, T), K[4], 2, '6 4');
      } else if (o.seuil) {
        const y = bas - H(o.seuil.v), g = o.V(o.de) < o.V(o.a);
        b += ln(6, y, 334, y, K[4], 2, '6 4');
        tx += tt(g ? 8 : 334, y - 6, o.seuil.t, K[4], 12.5, 1, g ? 'start' : 'end');
      }
      return b + contour(tx);
    },
    b: (n) =>
      o.W
        ? `${o.nom} ${n}. <span class="c1">${o.noms![0]} : <b>${mont(rnd(o.V(n), o.d ?? 2), o.u)}</b></span><br><span class="c2">${o.noms![1]} : <b>${mont(rnd(o.W(n), o.d ?? 2), o.u)}</b></span>`
        : `${o.nom} ${n} : <b>${mont(rnd(o.V(n), o.d ?? 2), o.u)}</b>${o.cumul ? `<br>Total depuis le début : <b>${mont(tot(n), o.u)}</b>` : ''}`
  };
}

/** Étiquette de prix : le prix est fait de morceaux posés bout à bout, avec une graduation régulière. */
export function etiquette(o: { ic: string; L: (...v: number[]) => { t: string; v: number; c: number }[]; max: number; grad: number; cible?: number; fond?: { t: string; v: number }; n: number; titre?: string }): Dessin {
  const X = (v: number) => 10 + (Math.min(v, o.max) / o.max) * 320, y0 = o.fond ? 118 : 96;
  return {
    h: y0 + 46 + o.n * 21,
    d: (...v) => {
      const L = o.L(...v).filter((z) => z.v > 0), T = L.reduce((a, z) => a + z.v, 0), m = mont(T, '€');
      let b = ic(o.ic, 14, 6, 62) + `<path d="M76 30 Q104 14 128 32" fill="none" stroke="#8A86B8" stroke-width="2"/><path d="M126 34 L144 12 H326 a8 8 0 0 1 8 8 V50 a8 8 0 0 1 -8 8 H144 Z" fill="#FFE8A3" stroke="#E0B93B" stroke-width="2"/>` + ci(144, 35, 4.5, '#fff') + tt(238, 30, o.titre || 'Prix', '#6B5A12', 12.5) + tt(238, 52, m, NUIT, 22);
      if (o.fond) b += rc(10, 76, X(o.fond.v) - 10, 22, '#C9C6DD', 1, 4) + contour(tt(16, 92, `${o.fond.t} : ${mont(o.fond.v, '€')}`, NUIT, 12.5, 1, 'start'));
      let x = 0;
      L.forEach((z) => {
        b += rc(X(x), y0, X(x + z.v) - X(x), 32, K[z.c], 1, 3);
        for (let g = Math.ceil((x + 1e-9) / o.grad) * o.grad; g < x + z.v - 1e-9; g += o.grad) b += ln(X(g), y0 + 2, X(g), y0 + 30, 'rgba(255,255,255,.55)', 1);
        x += z.v;
      });
      if (o.cible) b += ln(X(o.cible), y0 - 8, X(o.cible), y0 + 38, K[4], 2.5, '5 4') + contour(tt(Math.min(312, X(o.cible)), y0 - 11, mont(o.cible, '€'), K[4], 13));
      o.L(...v).forEach((z, i) => (b += rc(12, y0 + 44 + i * 21, 14, 14, K[z.c], 1, 3) + tt(34, y0 + 56 + i * 21, `${z.t} : ${mont(z.v, '€')}`, NUIT, 13, 1, 'start')));
      return b;
    }
  };
}

/** Balance à deux plateaux : n objets identiques et un emballage à gauche, la masse totale à droite. */
export function balance(o: { ic: string; n: number; e: number; T: number; u: string }): Dessin {
  return {
    h: 196,
    d: (m) => {
      const e = o.n * m + o.e - o.T, a = Math.max(-0.2, Math.min(0.2, (e / o.T) * 0.35)), px = 170, py = 42, L = 92;
      const g = [px - L * Math.cos(a), py + L * Math.sin(a)], d = [px + L * Math.cos(a), py - L * Math.sin(a)];
      const plat = ([x, y]: number[], corps: string) => ln(x, y, x - 50, y + 84, '#8A86B8', 1.5) + ln(x, y, x + 50, y + 84, '#8A86B8', 1.5) + `<path d="M${x - 62} ${y + 84} h124 q-8 16 -24 16 h-76 q-16 0 -24 -16 z" fill="${VIO}"/>` + corps;
      const pas = 92 / (o.n + 1), c = Math.min(27, pas + 4);
      const gauche = Array.from({ length: o.n }, (_, k) => ic(o.ic, g[0] - 48 + k * pas, g[1] + 83 - c, c)).join('') + ic('package', g[0] - 48 + o.n * pas, g[1] + 83 - c, c);
      const poids = `<path d="M${d[0] - 26} ${d[1] + 83} l7 -32 h38 l7 32 z" fill="${NUIT}"/>` + ci(d[0], d[1] + 46, 7, NUIT) + ci(d[0], d[1] + 46, 3, '#fff') + tt(d[0], d[1] + 75, `${nf(o.T)} ${o.u}`, '#fff', 12);
      return `<path d="M${px - 5} ${py} h10 l4 120 h-18 z" fill="#8A86B8"/>` + rc(px - 46, 160, 92, 11, '#8A86B8', 1, 5) + ln(g[0], g[1], d[0], d[1], NUIT, 6) + ci(px, py, 8, Math.abs(e) < 1e-9 ? VERT : K[2]) + plat(g, gauche) + plat(d, poids) + tt(px, 190, Math.abs(e) < 1e-9 ? 'Équilibre' : e > 0 ? 'Trop lourd à gauche' : 'Trop léger à gauche', Math.abs(e) < 1e-9 ? VERT : K[2], 14);
    },
    b: (m) => `Un article : <b>${m} ${o.u}</b><br>Plateau de gauche : <b>${nf(o.n * m + o.e)} ${o.u}</b>`
  };
}

/** Même dose dans chaque case : modèle en haut, nouvelle demande en bas. */
export function doses(o: { a: number; qa: number; b: number; u: string; X: string }): Dessin {
  const l = 32, h = 30, rang = Math.ceil(o.b / 10), k = o.qa / o.a;
  const pot = (x: number, y: number, p: number, c: string) => `<rect x="${x + 2}" y="${y}" width="${l - 5}" height="${h}" rx="4" fill="#fff" stroke="#8A86B8" stroke-width="1.6"/>` + rc(x + 3, y + h - 1 - Math.min(1, p) * (h - 2), l - 7, Math.min(1, p) * (h - 2), c, 0.9, 2) + ln(x + 2, y + h * 0.4, x + l - 3, y + h * 0.4, K[4], 1.5, '3 2');
  return {
    h: 76 + rang * 36,
    d: (x) => {
      const p = (q: number) => (q / k) * 0.6;
      return tt(10, 15, `Modèle : ${o.a} ${o.X}, ${mont(o.qa, o.u)}`, NUIT, 13, 1, 'start') + Array.from({ length: o.a }, (_, i) => pot(10 + i * l, 22, p(k), K[1])).join('') + tt(10, 72, `Demande : ${o.b} ${o.X}, ${mont(x, o.u)}`, NUIT, 13, 1, 'start') + Array.from({ length: o.b }, (_, i) => pot(10 + (i % 10) * l, 80 + Math.floor(i / 10) * 36, p(x / o.b), K[2])).join('');
    },
    b: (x) => (Math.abs(x / o.b - k) < 1e-9 ? 'Chaque case est remplie comme le modèle.' : x / o.b > k ? 'Chaque case reçoit trop.' : 'Chaque case ne reçoit pas assez.')
  };
}

/** Valeurs posées sur une règle : la moyenne est le point d'équilibre. */
export function equilibre(o: { a: number; b: number; n: number; lib: string }): Dessin {
  const X = (v: number) => 30 + v * 56, sol = 128;
  const pile = (v: number, n: number, c: string, r?: string) => Array.from({ length: n }, (_, k) => { const g = rc(X(v) + (k % 2 ? 1 : -23), sol - 17 - Math.floor(k / 2) * 17, 22, 16, c, 1, 4) + tt(X(v) + (k % 2 ? 12 : -12), sol - 5 - Math.floor(k / 2) * 17, v, '#fff', 12); return r ? touche(r, g, k === n - 1 ? 'neuf' : '') : g; }).join('');
  return {
    h: 190,
    d: (x) => {
      const m = (o.n * o.a + x * o.b) / (o.n + x);
      return pile(o.a, o.n, K[1]) + pile(o.b, x, K[2], '0:-1') + ln(12, sol + 2, 328, sol + 2, NUIT, 4) + [0, 1, 2, 3, 4, 5].map((v) => ln(X(v), sol + 2, X(v), sol + 9, NUIT, 2) + tt(X(v), sol + 24, v, NUIT, 13)).join('') + `<path class="glisse" d="M${X(m)} ${sol + 28} l-11 18 h22 z" fill="${VERT}"/>` + tt(Math.max(56, X(m)), sol + 60, `moyenne ${Math.abs(m - rnd(m, 2)) < 1e-9 ? '=' : '≈'} ${nf(rnd(m, 2))}`, VERT, 13.5);
    },
    b: (x) => `${o.n} fois la valeur ${o.a} et <b>${x} fois</b> la valeur ${o.b}`
  };
}

/** Relevé de n observations prolongé jusqu'à m, groupe après groupe. */
export function groupes(o: { a: number; n: number; m: number }): Dessin {
  const col = o.n % 25 === 0 ? 25 : 20, p = 320 / col, lig = o.m / col, y0 = 24;
  return {
    h: y0 + lig * p + 8,
    d: (x) => {
      let b = tt(10, 14, `Chaque cadre : ${o.n} cas`, NUIT, 12.5, 1, 'start');
      for (let g = 0; g < o.m / o.n; g++) {
        const nb = Math.min(o.n, o.m - g * o.n), deja = g * o.a, coul = Math.max(0, Math.min((o.a * nb) / o.n, x - deja)), y = y0 + ((g * o.n) / col) * p;
        b += `<rect x="9" y="${y}" width="322" height="${(nb / col) * p - 1.5}" rx="6" fill="${g ? '#fff' : LILAS}" stroke="${g ? BORD : VIO}" stroke-width="1.6"/>`;
        for (let k = 0; k < nb; k++) b += ci(10 + ((k % col) + 0.5) * p, y + (Math.floor(k / col) + 0.5) * p, p * 0.34, k < coul ? (g ? K[2] : K[4]) : '#DAD7EE');
      }
      return b;
    },
    b: (x) => `Cas colorés : <b>${x}</b> sur ${o.m}`
  };
}

/** Carré de côté x et bande de largeur b. */
export const tuiles = (b: number, mots: [string, string], u: string): Dessin => ({
  h: 196,
  d: (x) => {
    const p = Math.min(17, 318 / (10 + b)), y0 = 180;
    const pav = (i0: number, n: number, c: string) => Array.from({ length: n * x }, (_, k) => rc(12 + (i0 + (k % n)) * p, y0 - (Math.floor(k / n) + 1) * p, p, p, c, 1, 2)).join('');
    return pav(0, x, K[1]) + pav(x, b, K[2]) + touche('0:+1', `<rect x="12" y="2" width="326" height="192" fill="transparent"/>`) + tt(12 + (x * p) / 2, 193, '_x', NUIT, 14) + tt(12 + (x + b / 2) * p, 193, b, K[2], 13);
  },
  b: (x) => `<span class="c1">${mots[0]} : <b>${x * x}</b></span> ; <span class="c2">${mots[1]} : <b>${b * x}</b></span><br>Total : <b>${x * x + b * x} ${u}</b>`
});

/** Une quantité A partagée entre x récipients identiques. */
export const partage = (A: number, u: string, un: string): Dessin => ({
  h: 170,
  d: (x) => {
    const l = Math.min(70, 320 / x), d = (340 - l * x) / 2;
    return tt(170, 16, `À partager : ${mont(A, u)}`, NUIT, 13.5) + Array.from({ length: x }, (_, k) => touche(k === x - 1 ? '0:-1' : '0:+1', `<rect x="${d + k * l + 3}" y="28" width="${l - 6}" height="116" rx="7" fill="#fff" stroke="#8A86B8" stroke-width="2"/>` + rc(d + k * l + 4, 143 - 114 / x, l - 8, 114 / x, K[1], 1, 5), k === x - 1 ? 'neuf' : '')).join('') + tt(170, 163, `${x} part${s_(x)} égale${s_(x)}`, '#5E5C80', 13);
  },
  b: (x) => `${un} : <b>${mont(A / x, u)}</b>`
});

/** Deux piles d'argent : ce qui est dépensé, ce qui est reçu. */
export const deuxPiles = (o: { ic: string; D: (n: number) => number; R: (n: number) => number; max: number }): Dessin => ({
  h: 196,
  d: (n) => {
    const m = Math.max(o.D(o.max), o.R(o.max)), H = (v: number) => (v / m) * 128, pas = 128 / 16, y0 = 160;
    const pile = (x: number, v: number, c: string, f: string) => { let b = ''; for (let y = 0; y < H(v) - 0.5; y += pas) { const h = Math.min(pas, H(v) - y); b += `<rect x="${x}" y="${y0 - y - h}" width="66" height="${Math.max(1, h - 1)}" rx="${Math.min(4, h / 2)}" fill="${c}" stroke="${f}" stroke-width="1"/>`; } return b; };
    const d = o.D(n), r = o.R(n), e = r - d;
    return touche('0:+1', cadre(4, 26, 84, 118, '#fff', VIO) + ic(o.ic, 20, 34, 52) + tt(46, 108, n, NUIT, 22) + tt(46, 130, `vendu${s_(n)}`, '#5E5C80', 12.5)) + pile(112, d, '#FFB38A', K[2]) + pile(190, r, '#9BE3B4', K[3]) + ln(100, y0 + 1, 268, y0 + 1, NUIT, 2) + tt(145, 178, 'Dépensé', K[2], 12.5) + tt(145, 192, mont(d, '€'), K[2], 13) + tt(223, 178, 'Reçu', K[3], 12.5) + tt(223, 192, mont(r, '€'), K[3], 13) + (e ? ln(266, y0 - H(d), 266, y0 - H(r), K[4], 3) + tt(302, 76, e < 0 ? 'Il manque' : 'Il reste', K[4], 12.5) + tt(302, 96, mont(Math.abs(e), '€'), K[4], 15) : '');
  }
});

/** Valeurs rangées derrière des volets numérotés. */
export const volets = (V: number[], nom: string, u: string): Dessin => ({
  h: 116,
  d: (x) => tt(170, 14, `Toucher un numéro de ${nom}`, '#5E5C80', 12.5) + V.map((v, k) => touche(`0:=${k + 1}`, cadre(5 + k * 55.5, 24, 50, 62, k + 1 === x ? '#FFF6D6' : VIO, k + 1 === x ? '#E0B93B' : VIO, 9) + tt(30 + k * 55.5, 62, k + 1 === x ? v : '?', k + 1 === x ? NUIT : '#fff', k + 1 === x ? 18 : 20) + tt(30 + k * 55.5, 106, k + 1, k + 1 === x ? K[2] : NUIT, 15))).join(''),
  b: (x) => `Numéro <b>${x}</b> : ${mont(V[x - 1], u)}`
});

/** Graduation entre deux puissances de 10 : le curseur avance de 0,1. */
export const niveaux = (a: number, T: number): Dessin => ({
  h: 150,
  d: (e) => {
    const X = (v: number) => 30 + (v - a) * 280, v = rnd(10 ** e, 0);
    return `<rect x="70" y="6" width="200" height="46" rx="12" fill="${NUIT}"/>` + tt(170, 38, `${Math.abs(v - 10 ** e) < 1e-9 ? '=' : '≈'} ${nf(v)}`, '#7CF2C4', 24) + ln(30, 92, 310, 92, NUIT, 4) + Array.from({ length: 11 }, (_, k) => touche(`0:=${rnd(a + k / 10, 1)}`, `<rect x="${X(a + k / 10) - 13}" y="66" width="26" height="50" fill="transparent"/>` + ln(X(a + k / 10), 84, X(a + k / 10), 100, NUIT, k % 10 ? 2 : 4))).join('') + tt(30, 120, `niveau ${a}`, NUIT, 12.5) + tt(304, 120, `niveau ${a + 1}`, NUIT, 12.5) + tt(30, 138, nf(10 ** a), K[1], 13) + tt(304, 138, nf(10 ** (a + 1)), K[1], 13) + ci(X(e), 92, 11, K[2]) + tt(170, 138, `à atteindre : ${nf(T)}`, K[4], 13);
  },
  b: (e) => `Niveau <b>${nf(e)}</b>`
});

/** Lot de n objets : toucher un objet règle le nombre d'objets colorés. */
export const lotObjets = (n: number): Dessin => ({
  h: 158,
  d: (x) => cadre(4, 4, 332, 150, LILAS, BORD, 20) + ranger(n, n, 14, 12, 312, 134, (X, Y, c, k) => touche(`0:=${k + 1 === x ? k : k + 1}`, ci(X + c / 2, Y + c / 2, c * 0.4, k < x ? K[2] : '#fff') + `<circle cx="${(X + c / 2).toFixed(1)}" cy="${(Y + c / 2).toFixed(1)}" r="${(c * 0.4).toFixed(1)}" fill="none" stroke="${k < x ? K[2] : '#8A86B8'}" stroke-width="2"/>`), 40),
  b: (x) => `Objets qui conviennent : <b>${x}</b> sur ${n}`
});

/** Plaque dont on coupe les coins, puis boîte obtenue (côté x, plaque de côté a). */
export const plaque = (a: number, x: number): string => {
  const k = 84 / a, X = 20, Y = 8, c = x * k, f = (a - 2 * x) * k;
  const coins = [[0, 0], [84 - c, 0], [0, 84 - c], [84 - c, 84 - c]].map(([u, v]) => rc(X + u, Y + v, c, c, CL[2], 1, 0, K[2])).join('');
  const bx = 226, by = 78, L = f * 0.95, h = c * 1.1, o = L * 0.38;
  return rc(X, Y, 84, 84, CL[1], 1, 0, K[1]) + coins + `<path d="M122 50 h48" stroke="${NUIT}" stroke-width="3"/><path d="M180 50 l-12 -7 v14 z" fill="${NUIT}"/>` + (f > 0.5 ? `<path d="M${bx} ${by} h${L} l${o} ${-o} v${-h} l${-o} ${o} h${-L} z" fill="${K[1]}" opacity=".85"/><path d="M${bx} ${by - h} l${o} ${-o} h${L} l${-o} ${o} z" fill="#fff" stroke="${K[1]}" stroke-width="2"/>` : tt(260, 56, 'plus de fond', K[4], 13));
};

/* ---------- vignettes ---------- */
const lignesDe = (t: string, n: number): string[] => {
  const L: string[] = [];
  t.replace(/ ([€?]|%)/g, '\u00a0$1').split(' ').forEach((m) => (L.length && (L[L.length - 1] + ' ' + m).length <= n ? (L[L.length - 1] += ' ' + m) : L.push(m)));
  return L;
};
/**
 * Image d'une situation : de un à quatre objets légendés, reliés par « > » (donne), « + » (avec) ou « / » (ou).
 * Exemple : « jeans|Articles > laptop|Logiciel > receipt|Prix ».
 */
export function vignette(t: string): string {
  const P = t.split(/ ([>+/]) /), obj = P.filter((_, i) => i % 2 === 0).map((z) => z.split('|')), sg = P.filter((_, i) => i % 2);
  const n = obj.length, l = 340 / n, c = n > 3 ? 50 : 60, car = Math.floor(l / 7.6);
  const LG = obj.map(([, s]) => lignesDe(s, car)), h = 84 + Math.max(...LG.map((z) => z.length)) * 16;
  const b = obj.map(([k], i) => { const x = l * (i + 0.5); return ci(x, 42, c / 2 + 9, LILAS) + ic(k, x - c / 2, 42 - c / 2, c) + LG[i].map((s, j) => tt(x, 92 + j * 16, s, NUIT, 13)).join(''); }).join('');
  const r = sg.map((s, i) => { const x = l * (i + 1); return s === '>' ? `<path d="M${x - 9} 42 h10" stroke="${VIO}" stroke-width="4" stroke-linecap="round"/><path d="M${x + 11} 42 l-12 -8 v16 z" fill="${VIO}"/>` : tt(x, s === '/' ? 47 : 51, s === '/' ? 'ou' : '+', VIO, s === '/' ? 15 : 26); }).join('');
  return `<svg viewBox="0 0 340 ${h}" class="fig vignette" style="max-width:420px" role="img" aria-label="${obj.map((z) => z[1]).join(', ')}">${b}${r}</svg>`;
}
