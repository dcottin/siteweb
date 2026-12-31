/* Contenu migré depuis Maths en série (src/probas0.js) par scripts/migrer-sources.mjs. Textes pédagogiques inchangés. */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { nf, rnd, T, K, fg, tt, rc, ci, ln, SEQX, F, NIV, G, NO, EX, ex, pick } from '../runtime';
/* =================== PROBABILITÉS : outils communs aux trois séquences (2de, 1re, Tle) =================== */
export const v4 = (v?: any) => rnd(v, 4),
  pc_ = (v?: any) => nf(rnd(v * 100, 4)) + ' %',
  an_ = (v?: any, d: any = 2) => rnd(v, d),
  eg = (v?: any, d: any = 2) => (Math.abs(v - rnd(v, d)) < 1e-9 ? '=' : '≈');
export const barS = (l?: any) => `<tspan text-decoration="overline">${l}</tspan>`; // événement contraire dans une figure
/* tableau croisé : L = lignes [titre, ...valeurs], C_ = titres des colonnes */
export const croise = (C_?: any, L?: any, coin: any = '') =>
  `<div class="tw"><table class="qt"><tr><th>${coin}</th>${C_.map((c?: any) => `<th>${c}</th>`).join('')}</tr>${L.map(([t, ...v]: any) => `<tr><th>${t}</th>${v.map((z?: any) => `<td>${z}</td>`).join('')}</tr>`).join('')}</table></div>`;
/* bande partagée en parts proportionnelles */
export const bande = (P_?: any, t?: any) => {
  let x = 10;
  return fg(
    74,
    P_.map(([l, v, c]: any, k?: any) => {
      const w = 320 * v,
        s = rc(x, 8, w, 34, K[c], 1, 3) + (w > 26 ? tt(x + w / 2, 30, nf(v), '#fff', 14) : '') + tt(x + w / 2, 61, l, K[c], 12.5);
      x += w;
      return s;
    }).join(''),
    t
  );
};
/* arbre pondéré : n1 = 2 noms, p1 = 2 probabilités, n2 = 4 noms, p2 = 4 probabilités, o = { g: chemins colorés, fin: textes au bout } */
export const arbP = (n1?: any, p1?: any, n2?: any, p2?: any, o: any = {}) => {
  const y1: any[] = [52, 150],
    y2: any[] = [26, 78, 124, 176],
    g = o.g || [],
    c1 = (k?: any) => (g.some((z?: any) => z >> 1 === k) ? K[2] : K[5]),
    c2 = (k?: any) => (g.includes(k) ? K[2] : K[5]),
    et = (x?: any, y?: any, t?: any, c?: any) => {
      const w = String(t).replace(/<[^>]+>/g, '').length * 8 + 10;
      return rc(x - w / 2, y - 11, w, 22, '#fff', 1, 5, '#fff') + tt(x, y + 5, t, t === '?' ? K[4] : c === K[5] ? K[0] : c, 15);
    };
  return fg(
    200,
    [0, 1].map((k?: any) => ln(26, 101, 106, y1[k], c1(k), g.some((z?: any) => z >> 1 === k) ? 4 : 2.6)).join('') +
      [0, 1, 2, 3].map((k?: any) => ln(134, y1[k >> 1], 222, y2[k], c2(k), g.includes(k) ? 4 : 2.6)).join('') +
      ci(24, 101, 5, K[0]) +
      [0, 1].map((k?: any) => tt(120, y1[k] + 6, n1[k], K[1], 18) + et(66, (101 + y1[k]) / 2 + (k ? 3 : -3), p1[k], c1(k))).join('') +
      [0, 1, 2, 3]
        .map(
          (k?: any) =>
            tt(236, y2[k] + 6, n2[k], K[1], 18) +
            et(180, (y1[k >> 1] + y2[k]) / 2, p2[k], c2(k)) +
            (o.fin && o.fin[k] ? tt(262, y2[k] + 6, o.fin[k], c2(k) === K[5] ? K[0] : K[2], 14, 1, 'start') : '')
        )
        .join(''),
    o.t || 'Arbre pondéré'
  ).replace('<svg', '<svg data-arbre="pondere"');
};
/* arbre de dénombrement : N = liste des étiquettes à chaque étape (fonction du chemin déjà fait) */
export const arbD = (N?: any, o: any = {}) => {
  const M_ = N.length,
    F_: any[] = [];
  const rec = (ch?: any, d?: any) => {
    if (d === M_) {
      F_.push(ch);
      return;
    }
    N[d](ch).forEach((z?: any) => rec([...ch, z], d + 1));
  };
  rec([], 0);
  const n = F_.length,
    h = Math.max(20, 190 / n),
    H_ = n * h + 14,
    dx = (o.fin ? 250 : 290) / M_,
    Y = new Map(),
    cle = (c?: any) => c.join('|'),
    y = (c?: any) => {
      const L_ = F_.map((f?: any, k?: any) => [f, k]).filter(([f]: any) => c.every((z?: any, i?: any) => f[i] === z));
      return 7 + h * (L_.reduce((a: any, [, k]: any) => a + k, 0) / L_.length + 0.5);
    };
  let s = '';
  const vus = new Set();
  F_.forEach((f?: any, k?: any) => {
    const bon = o.bon && o.bon(f);
    for (let d = 1; d <= M_; d++) {
      const c = f.slice(0, d),
        q = cle(c);
      if (vus.has(q)) continue;
      vus.add(q);
      const fav = o.bon && F_.some((g?: any) => c.every((z?: any, i?: any) => g[i] === z) && o.bon(g));
      s +=
        ln(18 + (d - 1) * dx + (d > 1 ? 11 : 0), y(c.slice(0, -1)), 18 + d * dx - 11, y(c), fav ? K[2] : K[5], fav ? 3 : 2) +
        tt(18 + d * dx, y(c) + 5, c[d - 1], K[1], 15);
    }
    if (o.fin) s += tt(18 + M_ * dx + 16, y(f) + 5, o.fin(f), bon ? K[2] : K[0], 13, 1, 'start');
  });
  return fg(H_, ci(18, y([]), 4.5, K[0]) + s, o.t || 'Arbre de dénombrement');
};
/* séries d'exercices propres à une séquence : SEQX[id] = { t } ; niveaux n1, n2, n3 = listes de questions (mêmes outils que le cours) */
export const serie = (id?: any, t?: any, n1?: any, n2?: any, n3?: any, cours?: any) => {
  SEQX[id] = { t };
  F[id] = [...n1, ...n2, ...n3].map((g?: any) => () => g().q);
  NIV[id] = [...n1.map(() => 1), ...n2.map(() => 2), ...n3.map(() => 3)];
  G[id] = () => pick(F[id])();
  NO[id] = { v: cours.v.map(T), f: cours.f.map((z?: any) => z.map(T)), r: cours.r.map((z?: any) => z.map(T)), o: cours.o.map(T) };
};
export const pbSq = (id?: any, t?: any, ic?: any, c?: any, dif?: any, f?: any) => {
  ex(id, t, ic, [c], () => {
    const z = f();
    return {
      intro: T(z[0]),
      parts: z.slice(1).map((p?: any) => {
        p.q.hint = p.a.join(' ');
        return p.q;
      })
    };
  });
  EX[id].dif = dif;
};
export const oN = (f?: any, bon?: any, mots?: any) => {
  const b = (z?: any) => String(z).replace(/¬([A-Z])/g, '$1\u0305');
  return f.s(b(bon), mots.map(b), 1);
};
