/* Contenu migré depuis Maths en série (src/content.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
/* ===== Banque d'exercices de « Maths en série » =====
   Chaque compétence a un générateur gen(niveau) avec niveau = 1, 2 ou 3.
   Il renvoie { q, kind:'num'|'qcm'|'frac', a, choices?, round?, unit?, expl, fig? }.
   Règles du projet : virgule décimale, signe ×, signe −, suites qui commencent à u1. */
export const R: any = (a?: any, b?: any) => a + Math.floor(alea() * (b - a + 1));
export const pick: any = (a?: any) => a[Math.floor(alea() * a.length)];
export const shuffle: any = (a?: any) => {
  a = a.slice();
  for (let i: any = a.length - 1; i > 0; i--) {
    const j: any = Math.floor(alea() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const rnd: any = (x?: any, d: any = 0) => {
  const k: any = 10 ** d;
  return Math.round((x + Math.sign(x) * 1e-12) * k) / k;
};
export const gcd: any = (a?: any, b?: any) => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
};
export function nf(x?: any, d?: any) {
  if (d !== undefined) x = rnd(x, d);
  else x = rnd(x, 6);
  const neg: any = x < 0;
  x = Math.abs(x);
  let [i, f]: any = (d !== undefined ? x.toFixed(d) : String(x)).split('.');
  if (String(x).includes('e')) {
    i = x.toFixed(0);
    f = '';
  }
  i = i.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
  return (neg ? '−' : '') + i + (f ? ',' + f : '');
}
export const P: any = (x?: any) => (x < 0 ? '(' + nf(x) + ')' : nf(x)); // nombre entre parenthèses s'il est négatif
export const V: any = (s?: any) => `<i class="v">${s}</i>`; // variable en italique
export const sup: any = (b?: any, e?: any) => `${b}<sup>${e}</sup>`;
export const FR: any = (a?: any, b?: any) => `<span class="frc"><span>${a}</span><span>${b}</span></span>`;
export const money: any = (x?: any) => (Number.isInteger(rnd(x, 2)) ? nf(x) : nf(x, 2));
export const eur: any = (x?: any, d: any = 2) => nf(x, Number.isInteger(rnd(x, 2)) && d === 2 ? 0 : d) + '\u00a0€';
export const U: any = (s?: any, i?: any) => `${V('u')}<sub>${i}</sub>`;
export const signed: any = (x?: any, first?: any) => (x < 0 ? (first ? '−' : ' − ') + nf(-x) : first ? nf(x) : ' + ' + nf(x));
// écriture de a·x^k sans 1 inutile
export function mono(a?: any, pw?: any, first?: any, xv: any = 'x') {
  if (a === 0) return '';
  const s: any = a < 0 ? (first ? '−' : ' − ') : first ? '' : ' + ';
  const c: any = Math.abs(a);
  const cs: any = c === 1 && pw > 0 ? '' : nf(c);
  const xs: any = pw === 0 ? '' : pw === 1 ? V(xv) : V(xv) + `<sup>${pw}</sup>`;
  return s + cs + xs;
}
export function poly(coefs?: any, xv: any = 'x') {
  // coefs du plus haut degré au plus bas
  const n: any = coefs.length - 1;
  let out: any = '',
    first: any = true;
  coefs.forEach((c?: any, k?: any) => {
    if (c !== 0) {
      out += mono(c, n - k, first, xv);
      first = false;
    }
  });
  return out || '0';
}
export const qcm: any = (q?: any, good?: any, bad?: any, expl?: any, extra: any = {}) => ({
  q,
  kind: 'qcm',
  a: good,
  choices: shuffle([good, ...bad.filter((b?: any, i?: any, t?: any) => b !== good && t.indexOf(b) === i)].slice(0, 4)),
  expl,
  ...extra
});
export const num: any = (q?: any, a?: any, expl?: any, extra: any = {}) => ({ q, kind: 'num', a, expl, ...extra });
export const ARR: any = { 0: "Arrondir à l'unité.", 1: 'Arrondir au dixième.', 2: 'Arrondir au centième.' };
export const PRENOMS: any = [
  'Inès',
  'Lucas',
  'Yanis',
  'Léa',
  'Nolan',
  'Jade',
  'Adam',
  'Sarah',
  'Enzo',
  'Lina',
  'Rayan',
  'Chloé',
  'Mathis',
  'Maëlys',
  'Ilyes',
  'Emma',
  'Kylian',
  'Aya'
];

/* ---------- Figures ---------- */
export function triFig({ a = 'AB', b = 'BC', c = 'AC', angle = null, names = ['A', 'B', 'C'] }: any) {
  // triangle rectangle en B : A en haut à gauche, B en bas à gauche, C en bas à droite
  const [A, B, C]: any = names;
  const ax: any = 80,
    ay: any = 22,
    bx: any = 80,
    by: any = 140,
    cx: any = 270,
    cy: any = 140;
  const ux: any = ax - cx,
    uy: any = ay - cy,
    L: any = Math.hypot(ux, uy),
    r: any = 34;
  const px: any = cx + (r * ux) / L,
    py: any = cy + (r * uy) / L;
  return `<svg viewBox="0 0 310 170" class="fig" role="img" aria-label="Triangle ${A}${B}${C} rectangle en ${B}">
  <polygon points="${ax},${ay} ${bx},${by} ${cx},${cy}" fill="#EEF0FF" stroke="#2B2A6B" stroke-width="2.5" stroke-linejoin="round"/>
  <polyline points="${bx},${by - 16} ${bx + 16},${by - 16} ${bx + 16},${by}" fill="none" stroke="#2B2A6B" stroke-width="2"/>
  ${angle !== null ? `<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${px.toFixed(1)} ${py.toFixed(1)}" fill="none" stroke="#E8590C" stroke-width="2.5"/>${angle ? `<text x="${cx - r - 6}" y="${cy - 8}" font-size="14" font-weight="700" fill="#E8590C" text-anchor="end">${angle}</text>` : ''}` : ''}
  <text x="${ax - 6}" y="${ay - 4}" font-size="16" font-weight="700" fill="#2B2A6B" text-anchor="end">${A}</text>
  <text x="${bx - 6}" y="${by + 18}" font-size="16" font-weight="700" fill="#2B2A6B" text-anchor="end">${B}</text>
  <text x="${cx + 4}" y="${cy + 18}" font-size="16" font-weight="700" fill="#2B2A6B">${C}</text>
  <text x="${ax - 8}" y="${(ay + by) / 2 + 5}" font-size="15" text-anchor="end" fill="#5B4BDB" font-weight="700">${a}</text>
  <text x="${(bx + cx) / 2}" y="${by + 20}" font-size="15" text-anchor="middle" fill="#5B4BDB" font-weight="700">${b}</text>
  <text x="${(ax + cx) / 2 + 8}" y="${(ay + cy) / 2 - 6}" font-size="15" text-anchor="start" fill="#5B4BDB" font-weight="700">${c}</text></svg>`;
}
export function tableHTML(rows?: any) {
  return `<table class="qt">${rows.map((r?: any, i?: any) => `<tr>${r.map((c?: any) => (i === 0 || false ? `<th>${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`).join('')}</table>`;
}
export function tableH(head?: any, rows?: any) {
  return `<table class="qt">${[head, ...rows].map((r?: any) => `<tr>${r.map((c?: any, j?: any) => (j === 0 ? `<th>${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`).join('')}</table>`;
}

/* =================== GÉNÉRATEURS =================== */
export const G: any = {};

/* ----- Calcul mental ----- */
G.tables = (l?: any) => {
  const lo: any = l === 1 ? 2 : 3,
    hi: any = l === 1 ? 5 : 9;
  const a: any = R(lo, hi),
    b: any = R(l === 1 ? 2 : 3, 9);
  if (l === 3 && alea() < 0.5) return num(`Calculer ${nf(a * b)} ÷ ${a}.`, b, `${a} × ${b} = ${a * b}, donc ${a * b} ÷ ${a} = ${b}.`);
  if (l === 3) return num(`Trouver le nombre manquant : … × ${a} = ${a * b}.`, b, `${b} × ${a} = ${a * b}.`);
  return num(`Calculer ${a} × ${b}.`, a * b, `${a} × ${b} = ${a * b}.`);
};
G.decimaux = (l?: any) => {
  if (l === 1) {
    const a: any = R(11, 89) / 10,
      b: any = R(11, 59) / 10;
    return num(`Calculer ${nf(a)} + ${nf(b)}.`, rnd(a + b, 1), `On ajoute les unités puis les dixièmes : ${nf(a)} + ${nf(b)} = ${nf(a + b, 1)}.`);
  }
  if (l === 2) {
    const t: any = R(0, 2);
    if (t === 0) {
      const a: any = R(30, 99) / 10,
        b: any = R(11, 29) / 10;
      return num(`Calculer ${nf(a)} − ${nf(b)}.`, rnd(a - b, 1), `${nf(a)} − ${nf(b)} = ${nf(a - b, 1)}.`);
    }
    const a: any = R(101, 999) / 100,
      k: any = pick([10, 100, 1000]);
    if (t === 1)
      return num(
        `Calculer ${nf(a)} × ${nf(k)}.`,
        rnd(a * k, 2),
        `Multiplier par ${nf(k)} décale la virgule de ${String(k).length - 1} rang${k > 10 ? 's' : ''} vers la droite : ${nf(a * k)}.`
      );
    const c: any = R(12, 950);
    return num(
      `Calculer ${nf(c)} ÷ ${nf(k)}.`,
      rnd(c / k, 4),
      `Diviser par ${nf(k)} décale la virgule de ${String(k).length - 1} rang${k > 10 ? 's' : ''} vers la gauche : ${nf(c / k)}.`
    );
  }
  const t: any = R(0, 2);
  if (t === 0) {
    const a: any = R(2, 9) / 10,
      b: any = R(3, 9);
    return num(`Calculer ${nf(a)} × ${b}.`, rnd(a * b, 1), `${a * 10} × ${b} = ${a * 10 * b}, puis on divise par 10 : ${nf(a * b)}.`);
  }
  if (t === 1) {
    const a: any = pick([2.5, 1.5, 0.5, 0.25, 0.75, 1.25]),
      b: any = pick([4, 8, 6, 12]);
    return num(`Calculer ${nf(a)} × ${b}.`, rnd(a * b, 2), `${nf(a)} × ${b} = ${nf(a * b)}.`);
  }
  const a: any = R(12, 48) / 10,
    b: any = R(12, 48) / 10,
    c: any = R(1, 9) / 10;
  return num(
    `Calculer ${nf(a)} + ${nf(b)} − ${nf(c)}.`,
    rnd(a + b - c, 1),
    `${nf(a)} + ${nf(b)} = ${nf(a + b, 1)}, puis ${nf(a + b, 1)} − ${nf(c)} = ${nf(a + b - c, 1)}.`
  );
};
G.priorites = (l?: any) => {
  if (l === 1) {
    const a: any = R(2, 20),
      b: any = R(2, 9),
      c: any = R(2, 9);
    return pick([
      () => num(`Calculer ${a} + ${b} × ${c}.`, a + b * c, `La multiplication est prioritaire : ${b} × ${c} = ${b * c}, puis ${a} + ${b * c} = ${a + b * c}.`),
      () =>
        num(
          `Calculer ${a + b * c + 5} − ${b} × ${c}.`,
          a + 5,
          `La multiplication est prioritaire : ${b} × ${c} = ${b * c}, puis ${a + b * c + 5} − ${b * c} = ${a + 5}.`
        )
    ])();
  }
  if (l === 2) {
    const a: any = R(2, 9),
      b: any = R(2, 9),
      c: any = R(2, 6),
      d: any = R(1, 9);
    return num(
      `Calculer (${a} + ${b}) × ${c} − ${d}.`,
      (a + b) * c - d,
      `On calcule d'abord la parenthèse : ${a} + ${b} = ${a + b}.<br>Puis la multiplication : ${a + b} × ${c} = ${(a + b) * c}.<br>Enfin ${(a + b) * c} − ${d} = ${(a + b) * c - d}.`
    );
  }
  const b: any = R(6, 12),
    c: any = R(1, 5),
    a: any = R(2, 5),
    e: any = R(2, 5),
    f: any = R(2, 6),
    d: any = e * f;
  return num(
    `Calculer ${a} × (${b} − ${c}) + ${d} ÷ ${e}.`,
    a * (b - c) + f,
    `Parenthèse : ${b} − ${c} = ${b - c}.<br>Multiplication et division : ${a} × ${b - c} = ${a * (b - c)} et ${d} ÷ ${e} = ${f}.<br>Addition : ${a * (b - c)} + ${f} = ${a * (b - c) + f}.`
  );
};

/* ----- Nombres relatifs ----- */
G.rel_add = (l?: any) => {
  if (l === 1) {
    const a: any = R(2, 15),
      b: any = R(2, 15);
    return num(`Calculer (−${a}) + ${b}.`, b - a, `On part de −${a} et on avance de ${b} : (−${a}) + ${b} = ${nf(b - a)}.`);
  }
  if (l === 2) {
    const a: any = R(2, 15),
      b: any = R(2, 15);
    return pick([
      () => num(`Calculer ${a} − (−${b}).`, a + b, `Soustraire −${b}, c'est ajouter ${b} : ${a} + ${b} = ${a + b}.`),
      () => num(`Calculer −${a} − ${b}.`, -a - b, `On recule de ${a}, puis encore de ${b} : −${a} − ${b} = −${a + b}.`),
      () => num(`Calculer ${a} − ${a + b}.`, -b, `${a} − ${a + b} = −${b}.`)
    ])();
  }
  const a: any = R(2, 12),
    b: any = R(2, 12),
    c: any = R(2, 12);
  return num(`Calculer −${a} + ${b} − (−${c}).`, -a + b + c, `−${a} + ${b} = ${nf(b - a)}, puis ${nf(b - a)} + ${c} = ${nf(b - a + c)}.`);
};
G.rel_mul = (l?: any) => {
  const a: any = R(2, 9),
    b: any = R(2, 9);
  if (l === 1)
    return pick([
      () => num(`Calculer (−${a}) × ${b}.`, -a * b, `Un nombre négatif multiplié par un nombre positif donne un résultat négatif : −${a * b}.`),
      () => num(`Calculer ${a} × (−${b}).`, -a * b, `Les signes sont différents, le produit est négatif : −${a * b}.`)
    ])();
  if (l === 2)
    return pick([
      () => num(`Calculer (−${a}) × (−${b}).`, a * b, `Deux nombres négatifs : le produit est positif, ${a * b}.`),
      () => num(`Calculer (−${a * b}) ÷ ${a}.`, -b, `Les signes sont différents, le quotient est négatif : −${b}.`),
      () => num(`Calculer (−${a * b}) ÷ (−${b}).`, a, `Les deux nombres sont négatifs, le quotient est positif : ${a}.`)
    ])();
  if (alea() < 0.5) {
    const c: any = R(2, 5);
    return num(`Calculer (−${a}) × ${c} × (−${b}).`, a * b * c, `Deux facteurs négatifs : le produit est positif. ${a} × ${c} × ${b} = ${a * b * c}.`);
  }
  const n: any = R(1, 4),
    s: any = n % 2 ? 'négatif' : 'positif';
  const f: any = Array.from({ length: 4 }, (_?: any, i?: any) => (i < n ? `(−${R(2, 9)})` : `${R(2, 9)}`));
  return qcm(
    `Quel est le signe du produit ${shuffle(f).join(' × ')} ?`,
    s,
    [s === 'positif' ? 'négatif' : 'positif', 'On ne peut pas savoir'],
    `Il y a ${n} facteur${n > 1 ? 's' : ''} négatif${n > 1 ? 's' : ''}. Un nombre ${n % 2 ? 'impair' : 'pair'} de facteurs négatifs donne un produit ${s}.`
  );
};

/* ----- Fractions ----- */
G.frac_simpl = (l?: any) => {
  const pr: any =
    l === 1
      ? [
          [1, 2],
          [1, 3],
          [2, 3],
          [3, 4],
          [2, 5],
          [1, 4]
        ]
      : [
          [3, 5],
          [5, 6],
          [4, 7],
          [3, 8],
          [7, 9],
          [5, 12],
          [7, 10]
        ];
  const [n, d]: any = pick(pr),
    k: any = l === 1 ? pick([2, 3, 4, 5]) : l === 2 ? pick([4, 6, 8, 9, 10]) : pick([12, 14, 15, 18, 21]);
  return {
    q: `Simplifier la fraction ${FR(n * k, d * k)} pour obtenir une fraction irréductible.`,
    kind: 'frac',
    a: [n, d],
    expl: `${n * k} = ${n} × ${k} et ${d * k} = ${d} × ${k}. On divise le numérateur et le dénominateur par ${k} : ${FR(n * k, d * k)} = ${FR(n, d)}.`
  };
};
G.frac_quant = (l?: any) => {
  const [n, d]: any = pick(
    l === 1
      ? [
          [1, 2],
          [1, 4],
          [3, 4],
          [1, 3]
        ]
      : [
          [2, 3],
          [3, 4],
          [2, 5],
          [3, 5],
          [5, 6],
          [3, 8],
          [7, 10]
        ]
  );
  const k: any = R(2, l === 1 ? 10 : 15),
    N: any = d * k;
  if (l === 3) {
    const ctx: any = pick([
      [`Dans un lycée de ${N * 10} élèves, ${FR(n, d)} des élèves mangent à la cantine. Combien d'élèves mangent à la cantine ?`, N * 10, 'élèves'],
      [`Un magasin a reçu ${N} cartons. ${FR(n, d)} des cartons sont déjà rangés. Combien de cartons sont rangés ?`, N, 'cartons'],
      [`Une cuve de ${N * 10} litres est remplie aux ${FR(n, d)}. Combien de litres contient-elle ?`, N * 10, 'L']
    ]);
    const [q, M]: any = ctx;
    return num(q, (M / d) * n, `${FR(n, d)} de ${M} : ${M} ÷ ${d} = ${M / d}` + (n > 1 ? `, puis ${M / d} × ${n} = ${(M / d) * n}.` : '.'));
  }
  return num(`Calculer ${FR(n, d)} de ${N}.`, (N / d) * n, `${N} ÷ ${d} = ${N / d}` + (n > 1 ? `, puis ${N / d} × ${n} = ${(N / d) * n}.` : '.'));
};
G.frac_add = (l?: any) => {
  let a: any, b: any, c: any, d: any;
  if (l === 1) {
    d = pick([5, 7, 9, 11]);
    b = d;
    a = R(1, d - 2);
    c = R(1, d - a - 1);
  } else if (l === 2) {
    b = pick([2, 3, 4, 5]);
    const k: any = pick([2, 3]);
    d = b * k;
    a = R(1, b - 1);
    c = R(1, d - 1);
  } else {
    [b, d] = pick([
      [2, 3],
      [3, 4],
      [2, 5],
      [4, 5],
      [3, 5],
      [4, 3],
      [5, 6],
      [3, 7]
    ]);
    a = R(1, b - 1);
    c = R(1, d - 1);
  }
  const op: any = l === 3 && alea() < 0.4 ? '−' : '+';
  if (op === '−' && a * d - c * b <= 0) {
    [a, b, c, d] = [c, d, a, b];
  }
  const den: any = (b * d) / gcd(b, d),
    na: any = (a * den) / b,
    nc: any = (c * den) / d,
    nr: any = op === '+' ? na + nc : na - nc,
    g: any = gcd(nr, den);
  const step: any =
    b === d
      ? `Même dénominateur : on ${op === '+' ? 'ajoute' : 'soustrait'} les numérateurs : ${FR(nr, den)}.`
      : `On écrit les deux fractions avec le dénominateur ${den} : ${FR(na, den)} ${op} ${FR(nc, den)} = ${FR(nr, den)}.`;
  return {
    q: `Calculer ${FR(a, b)} ${op} ${FR(c, d)}. Donner le résultat sous forme de fraction irréductible.`,
    kind: 'frac',
    a: [nr / g, den / g],
    expl: step + (g > 1 ? `<br>On simplifie par ${g} : ${FR(nr / g, den / g)}.` : '')
  };
};

/* ----- Puissances ----- */
G.puissances = (l?: any) => {
  if (l === 1) {
    const a: any = R(2, 15),
      e: any = a <= 3 ? R(2, 5) : a <= 5 ? pick([2, 3]) : 2;
    return num(`Calculer ${sup(a, e)}.`, a ** e, `${sup(a, e)} = ${Array(e).fill(a).join(' × ')} = ${a ** e}.`);
  }
  if (l === 2)
    return pick([
      () => {
        const n: any = R(2, 9);
        return num(`Écrire ${sup(10, n)} sous forme d'un nombre entier.`, 10 ** n, `${sup(10, n)} s'écrit avec un 1 suivi de ${n} zéros : ${nf(10 ** n)}.`);
      },
      () => {
        const a: any = R(2, 6),
          e: any = 3;
        return num(
          `Calculer ${sup('(−' + a + ')', e)}.`,
          -(a ** e),
          `(−${a}) × (−${a}) × (−${a}) = −${a ** e} : trois facteurs négatifs donnent un résultat négatif.`
        );
      },
      () => {
        const n: any = R(1, 5);
        return num(`Écrire ${sup(10, '−' + n)} sous forme décimale.`, 10 ** -n, `${sup(10, '−' + n)} = ${FR(1, sup(10, n))} = ${nf(10 ** -n)}.`);
      }
    ])();
  return pick([
    () => {
      const m: any = R(11, 99) / 10,
        n: any = R(3, 6);
      return num(
        `Écrire le nombre ${nf(m * 10 ** n)} en notation scientifique : ${nf(m)} × 10<sup>…</sup>. Donner l'exposant.`,
        n,
        `${nf(m * 10 ** n)} = ${nf(m)} × ${sup(10, n)} : on a décalé la virgule de ${n} rangs.`
      );
    },
    () => {
      const m: any = R(11, 99) / 10,
        n: any = R(2, 5);
      return num(
        `Écrire ${nf(m)} × ${sup(10, n)} sous forme décimale.`,
        rnd(m * 10 ** n, 4),
        `On décale la virgule de ${n} rangs vers la droite : ${nf(m * 10 ** n)}.`
      );
    },
    () => {
      const a: any = R(2, 5),
        b: any = R(2, 4);
      return num(
        `Écrire ${sup(10, a)} × ${sup(10, b)} sous la forme d'une puissance de 10. Donner l'exposant.`,
        a + b,
        `${sup(10, a)} × ${sup(10, b)} = ${sup(10, a + '+' + b)} = ${sup(10, a + b)}.`
      );
    }
  ])();
};

/* ----- Proportionnalité ----- */
G.propor = (l?: any) => {
  if (l === 1) {
    const p: any = R(2, 6),
      n: any = R(2, 4),
      k: any = R(2, 4);
    const [obj, u]: any = pick([
      ['cahiers', ''],
      ['stylos', ''],
      ['croissants', ''],
      ['cahiers de dessin', '']
    ]);
    return num(
      `${n} ${obj} coûtent ${eur(n * p)}. Quel est le prix de ${n * k} ${obj} ?`,
      n * k * p,
      `${n * k} ${obj}, c'est ${k} fois plus que ${n} ${obj}. Le prix est ${k} fois plus grand : ${n * p} × ${k} = ${n * k * p} €.`,
      { unit: '€' }
    );
  }
  if (l === 2) {
    const pu: any = pick([1.2, 1.5, 2.4, 0.8, 2.5, 3.2, 1.8]),
      a: any = R(3, 8),
      b: any = R(2, 12);
    const [obj, un]: any = pick([
      ['kg de pommes', 'kg'],
      ['m de tube', 'm'],
      ['L de peinture', 'L'],
      ['m de câble', 'm']
    ]);
    return num(
      `${a} ${obj} coûtent ${eur(a * pu)}. Quel est le prix de ${b} ${obj} ?`,
      rnd(b * pu, 2),
      `Prix pour 1 ${un} : ${nf(a * pu, 2)} ÷ ${a} = ${nf(pu, 2)} €.<br>Prix pour ${b} ${un} : ${b} × ${nf(pu, 2)} = ${nf(b * pu, 2)} €.`,
      { unit: '€' }
    );
  }
  const pers: any = pick([4, 6, 8]),
    g: any = pers * pick([20, 25, 30, 40, 50]),
    np: any = pick([2, 3, 5, 10, 12].filter((x?: any) => x !== pers));
  return num(
    `Une recette pour ${pers} personnes demande ${g} g de farine. Quelle masse de farine faut-il pour ${np} personnes ?`,
    rnd((g / pers) * np, 2),
    `Pour 1 personne : ${g} ÷ ${pers} = ${nf(g / pers)} g.<br>Pour ${np} personnes : ${nf(g / pers)} × ${np} = ${nf((g / pers) * np)} g.`,
    { unit: 'g' }
  );
};
G.pourcent = (l?: any) => {
  if (l === 1) {
    const t: any = pick([10, 25, 50, 20]),
      N: any = pick([20, 40, 60, 80, 120, 200, 360]);
    const h: any = (
      {
        10: "Prendre 10 %, c'est diviser par 10",
        25: "Prendre 25 %, c'est prendre le quart",
        50: "Prendre 50 %, c'est prendre la moitié",
        20: "Prendre 20 %, c'est diviser par 5"
      } as any
    )[t];
    return num(`Calculer ${t} % de ${N}.`, (N * t) / 100, `${h} : ${nf((N * t) / 100)}.`);
  }
  if (l === 2) {
    const t: any = pick([5, 15, 30, 35, 40, 60, 75, 12]),
      N: any = pick([40, 60, 80, 120, 150, 200, 250, 300]);
    return num(`Calculer ${t} % de ${N}.`, rnd((N * t) / 100, 2), `${t} % de ${N} = ${FR(t, 100)} × ${N} = ${nf((N * t) / 100)}.`);
  }
  const p: any = pick([40, 60, 80, 120, 150, 200, 250]),
    t: any = pick([10, 20, 25, 30, 15]),
    up: any = alea() < 0.4;
  const r: any = (p * t) / 100;
  return num(
    up
      ? `Un article coûte ${eur(p)}. Son prix augmente de ${t} %. Quel est son nouveau prix ?`
      : `Un article coûte ${eur(p)}. Il est soldé à −${t} %. Quel est son prix soldé ?`,
    rnd(up ? p + r : p - r, 2),
    `${up ? 'Augmentation' : 'Réduction'} : ${t} % de ${p} = ${nf(r)} €.<br>Nouveau prix : ${p} ${up ? '+' : '−'} ${nf(r)} = ${nf(up ? p + r : p - r)} €.`,
    { unit: '€' }
  );
};
G.vitesse = (l?: any) => {
  if (l === 1) {
    const v: any = R(3, 13) * 10,
      t: any = R(2, 8);
    return num(
      `Une voiture roule à ${v} km/h pendant ${t} h. Quelle distance parcourt-elle ?`,
      v * t,
      `Distance = vitesse × durée = ${v} × ${t} = ${v * t} km.`,
      { unit: 'km' }
    );
  }
  if (l === 2) {
    const v: any = R(6, 26) * 5,
      t: any = R(2, 6);
    return num(
      `Une voiture parcourt ${v * t} km en ${t} h. Quelle est sa vitesse moyenne en km/h ?`,
      v,
      `Vitesse = ${FR('distance', 'durée')} = ${v * t} ÷ ${t} = ${v} km/h.`,
      { unit: 'km/h' }
    );
  }
  const [m, f]: any = pick([
      [30, 0.5],
      [15, 0.25],
      [45, 0.75],
      [90, 1.5],
      [75, 1.25],
      [150, 2.5],
      [20, 1 / 3]
    ]),
    v: any = f === 1 / 3 ? R(1, 4) * 30 : R(2, 6) * 20;
  return num(
    `Une voiture roule à ${v} km/h pendant ${m} min. Quelle distance parcourt-elle ?`,
    rnd(v * f, 2),
    `${m} min = ${f === 1 / 3 ? FR(1, 3) : nf(f)} h.<br>Distance = ${v} × ${f === 1 / 3 ? FR(1, 3) : nf(f)} = ${nf(v * f)} km.`,
    { unit: 'km' }
  );
};
G.conversions = (l?: any) => {
  const T1: any = [
    ['m', 'cm', 100],
    ['m', 'mm', 1000],
    ['cm', 'mm', 10],
    ['km', 'm', 1000],
    ['kg', 'g', 1000]
  ];
  const T2: any = [
    ['L', 'mL', 1000],
    ['L', 'cL', 100],
    ['h', 'min', 60],
    ['min', 's', 60],
    ['t', 'kg', 1000]
  ];
  const T3: any = [
    ['m²', 'cm²', 10000],
    ['dm³', 'L', 1],
    ['m³', 'L', 1000],
    ['cm³', 'mL', 1],
    ['m²', 'dm²', 100]
  ];
  const [a, b, k]: any = pick(l === 1 ? T1 : l === 2 ? T2 : T3);
  const x: any = l === 1 ? pick([R(2, 9), R(11, 99) / 10]) : l === 2 ? pick([R(2, 9), pick([1.5, 2.5, 0.5, 0.25])]) : pick([R(2, 9), pick([1.5, 2.5, 0.5])]);
  if (alea() < 0.5 || k === 1)
    return num(`Convertir ${nf(x)} ${a} en ${b}.`, rnd(x * k, 4), `1 ${a} = ${nf(k)} ${b}, donc ${nf(x)} ${a} = ${nf(x)} × ${nf(k)} = ${nf(x * k)} ${b}.`, {
      unit: b
    });
  const y: any = rnd(x * k, 4);
  return num(`Convertir ${nf(y)} ${b} en ${a}.`, x, `1 ${a} = ${nf(k)} ${b}, donc ${nf(y)} ${b} = ${nf(y)} ÷ ${nf(k)} = ${nf(x)} ${a}.`, { unit: a });
};

/* ----- Calcul littéral et équations ----- */
G.substitution = (l?: any) => {
  if (l === 1) {
    const a: any = R(2, 9),
      b: any = R(1, 12),
      x: any = R(2, 9);
    return num(
      `Calculer 3${V('x')} + 5 pour ${V('x')} = ${x}.`.replace('3', a).replace('5', b),
      a * x + b,
      `${a} × ${x} + ${b} = ${a * x} + ${b} = ${a * x + b}.`
    );
  }
  if (l === 2)
    return pick([
      () => {
        const a: any = R(2, 6),
          b: any = R(1, 9),
          x: any = -R(1, 6);
        return num(`Calculer ${a}${V('x')} − ${b} pour ${V('x')} = ${nf(x)}.`, a * x - b, `${a} × (${nf(x)}) − ${b} = ${nf(a * x)} − ${b} = ${nf(a * x - b)}.`);
      },
      () => {
        const a: any = R(2, 4),
          b: any = R(1, 9),
          x: any = R(2, 5);
        return num(
          `Calculer ${a}${V('x')}<sup>2</sup> − ${b} pour ${V('x')} = ${x}.`,
          a * x * x - b,
          `${V('x')}<sup>2</sup> = ${x} × ${x} = ${x * x}.<br>${a} × ${x * x} − ${b} = ${a * x * x} − ${b} = ${nf(a * x * x - b)}.`
        );
      }
    ])();
  const x: any = R(-5, 6) || 2,
    y: any = R(2, 6),
    a: any = R(2, 5);
  return num(
    `Calculer ${a}${V('x')} + ${V('x')}${V('y')} pour ${V('x')} = ${nf(x)} et ${V('y')} = ${y}.`,
    a * x + x * y,
    `${a} × ${P(x)} + ${P(x)} × ${y} = ${nf(a * x)} + ${P(x * y)} = ${nf(a * x + x * y)}.`
  );
};
G.reduire = (l?: any) => {
  if (l === 1) {
    const a: any = R(2, 9),
      b: any = R(2, 9);
    const s: any = a + b;
    return qcm(
      `Réduire ${a}${V('x')} + ${b}${V('x')}.`,
      `${s}${V('x')}`,
      [`${a * b}${V('x')}`, `${s}${V('x')}<sup>2</sup>`, `${a * b}${V('x')}<sup>2</sup>`],
      `On ajoute les nombres de ${V('x')} : ${a} + ${b} = ${s}, donc ${s}${V('x')}.`
    );
  }
  if (l === 2) {
    const a: any = R(3, 9),
      b: any = R(1, 9),
      c: any = R(1, a - 1),
      d: any = R(1, 9);
    const g: any = poly([a - c, b + d]);
    return qcm(
      `Réduire ${a}${V('x')} + ${b} − ${c}${V('x')} + ${d}.`,
      g,
      [poly([a + c, b + d]), poly([a - c, b - d]), `${a - c + b + d}${V('x')}`],
      `Les ${V('x')} : ${a}${V('x')} − ${c}${V('x')} = ${mono(a - c, 1, true)}.<br>Les nombres : ${b} + ${d} = ${b + d}.<br>Résultat : ${g}.`
    );
  }
  const a: any = R(2, 6),
    b: any = R(1, 5),
    c: any = R(2, 7),
    d: any = R(1, 5);
  const g: any = poly([a + b, c - d, 0]);
  return qcm(
    `Réduire ${a}${V('x')}<sup>2</sup> + ${c}${V('x')} + ${b}${V('x')}<sup>2</sup> − ${d}${V('x')}.`,
    g,
    [poly([a + b + c - d, 0, 0]), poly([a + b, c + d, 0]), poly([a + c, b - d, 0])],
    `Les ${V('x')}<sup>2</sup> : ${a} + ${b} = ${a + b}.<br>Les ${V('x')} : ${c} − ${d} = ${nf(c - d)}.<br>Résultat : ${g}.`
  );
};
G.developper = (l?: any) => {
  if (l === 1) {
    const k: any = R(2, 9),
      a: any = R(1, 9);
    return qcm(
      `Développer ${k}(${V('x')} + ${a}).`,
      poly([k, k * a]),
      [poly([k, a]), poly([1, k * a]), poly([k + 1, k + a])],
      `${k} × ${V('x')} + ${k} × ${a} = ${poly([k, k * a])}.`
    );
  }
  if (l === 2) {
    const k: any = R(2, 7),
      a: any = R(1, 9),
      b: any = R(2, 5);
    return qcm(
      `Développer −${k}(${b}${V('x')} − ${a}).`,
      poly([-k * b, k * a]),
      [poly([-k * b, -k * a]), poly([k * b, -k * a]), poly([-k * b, a])],
      `−${k} × ${b}${V('x')} = −${k * b}${V('x')} et −${k} × (−${a}) = +${k * a}.<br>Résultat : ${poly([-k * b, k * a])}.`
    );
  }
  const a: any = R(1, 7),
    b: any = R(1, 7) * pick([1, -1]);
  const g: any = poly([1, a + b, a * b]);
  return qcm(
    `Développer et réduire (${V('x')} + ${a})(${V('x')}${signed(b)}).`,
    g,
    [poly([1, a * b]), poly([1, a + b, a + b]), poly([2, a + b, a * b])].filter((x?: any) => x !== g).concat(poly([1, a - b, -a * b])),
    `${V('x')} × ${V('x')} + ${V('x')} × ${P(b)} + ${a} × ${V('x')} + ${a} × ${P(b)} = ${V('x')}<sup>2</sup> ${signed(b).trim()}${V('x')} + ${a}${V('x')} ${signed(a * b).trim()}.<br>Résultat : ${g}.`
  );
};
G.equations = (l?: any) => {
  const x: any = l === 1 ? R(1, 12) : R(-9, 12) || 3;
  if (l === 1)
    return pick([
      () => {
        const a: any = R(2, 15);
        return num(
          `Résoudre l'équation ${V('x')} + ${a} = ${x + a}. Donner la valeur de ${V('x')}.`,
          x,
          `On soustrait ${a} aux deux membres : ${V('x')} = ${x + a} − ${a} = ${x}.`
        );
      },
      () => {
        const a: any = R(2, 9);
        return num(
          `Résoudre l'équation ${a}${V('x')} = ${a * x}. Donner la valeur de ${V('x')}.`,
          x,
          `On divise les deux membres par ${a} : ${V('x')} = ${a * x} ÷ ${a} = ${x}.`
        );
      }
    ])();
  if (l === 2) {
    const a: any = R(2, 9),
      b: any = R(-12, 12) || 4,
      c: any = a * x + b;
    return num(
      `Résoudre l'équation ${poly([a, b])} = ${nf(c)}. Donner la valeur de ${V('x')}.`,
      x,
      `${a}${V('x')} = ${nf(c)} ${b > 0 ? '−' : '+'} ${Math.abs(b)} = ${nf(c - b)}.<br>${V('x')} = ${nf(c - b)} ÷ ${a} = ${nf(x)}.`
    );
  }
  let a: any = R(2, 9),
    c: any = R(1, 8);
  if (a === c) a++;
  const b: any = R(-10, 10),
    d: any = (a - c) * x + b;
  return num(
    `Résoudre l'équation ${poly([a, b])} = ${poly([c, d])}. Donner la valeur de ${V('x')}.`,
    x,
    `On regroupe les ${V('x')} à gauche et les nombres à droite : ${a}${V('x')} − ${c}${V('x')} = ${nf(d)} − ${P(b)}.<br>${mono(a - c, 1, true)} = ${nf(d - b)}.<br>${V('x')} = ${nf(d - b)} ÷ ${P(a - c)} = ${nf(x)}.`
  );
};

/* ----- Géométrie ----- */
G.aires = (l?: any) => {
  if (l === 1) {
    const L: any = R(3, 15),
      w: any = R(2, L - 1);
    return alea() < 0.5
      ? num(
          `Un rectangle mesure ${L} cm de long et ${w} cm de large. Calculer son aire en cm².`,
          L * w,
          `Aire = longueur × largeur = ${L} × ${w} = ${L * w} cm².`,
          { unit: 'cm²' }
        )
      : num(
          `Un rectangle mesure ${L} cm de long et ${w} cm de large. Calculer son périmètre en cm.`,
          2 * (L + w),
          `Périmètre = 2 × (longueur + largeur) = 2 × (${L} + ${w}) = ${2 * (L + w)} cm.`,
          { unit: 'cm' }
        );
  }
  if (l === 2) {
    const b: any = R(4, 16),
      h: any = R(2, 12);
    return num(
      `Un triangle a une base de ${b} cm et une hauteur de ${h} cm. Calculer son aire en cm².`,
      (b * h) / 2,
      `Aire = ${FR('base × hauteur', 2)} = ${FR(b + ' × ' + h, 2)} = ${nf((b * h) / 2)} cm².`,
      { unit: 'cm²' }
    );
  }
  const r: any = R(2, 12);
  return alea() < 0.5
    ? num(
        `Calculer l'aire d'un disque de rayon ${r} cm, en cm². ${ARR[1]}`,
        rnd(Math.PI * r * r, 1),
        `Aire = π × ${V('r')}<sup>2</sup> = π × ${r}<sup>2</sup> ≈ ${nf(Math.PI * r * r, 1)} cm².`,
        { unit: 'cm²', round: 1 }
      )
    : num(
        `Calculer le périmètre d'un cercle de rayon ${r} cm, en cm. ${ARR[1]}`,
        rnd(2 * Math.PI * r, 1),
        `Périmètre = 2 × π × ${V('r')} = 2 × π × ${r} ≈ ${nf(2 * Math.PI * r, 1)} cm.`,
        { unit: 'cm', round: 1 }
      );
};
G.pythagore = (l?: any) => {
  const names: any = pick([
      ['A', 'B', 'C'],
      ['E', 'F', 'G'],
      ['R', 'S', 'T'],
      ['M', 'N', 'P']
    ]),
    [A, B, C]: any = names;
  if (l === 1 && alea() < 0.35)
    return qcm(
      `Le triangle ${A}${B}${C} est rectangle en ${B}. Quelle est son hypoténuse ?`,
      `[${A}${C}]`,
      [`[${A}${B}]`, `[${B}${C}]`],
      `L'hypoténuse est le côté opposé à l'angle droit, donc le côté qui ne passe pas par ${B} : [${A}${C}].`,
      { fig: triFig({ a: '', b: '', c: '', names }) }
    );
  if (l === 1) {
    const [p, q, r]: any = pick([
      [3, 4, 5],
      [6, 8, 10],
      [5, 12, 13],
      [9, 12, 15],
      [8, 15, 17]
    ]);
    return num(
      `Le triangle ${A}${B}${C} est rectangle en ${B} avec ${A}${B} = ${p} cm et ${B}${C} = ${q} cm. Calculer ${A}${C} en cm.`,
      r,
      `D'après le théorème de Pythagore : ${A}${C}<sup>2</sup> = ${A}${B}<sup>2</sup> + ${B}${C}<sup>2</sup> = ${p * p} + ${q * q} = ${r * r}.<br>${A}${C} = √${r * r} = ${r} cm.`,
      { unit: 'cm', fig: triFig({ a: p + ' cm', b: q + ' cm', c: '?', names }) }
    );
  }
  if (l === 2) {
    const p: any = R(3, 12),
      q: any = R(3, 14),
      c2: any = p * p + q * q;
    return num(
      `Le triangle ${A}${B}${C} est rectangle en ${B} avec ${A}${B} = ${p} cm et ${B}${C} = ${q} cm. Calculer ${A}${C} en cm. ${ARR[1]}`,
      rnd(Math.sqrt(c2), 1),
      `${A}${C}<sup>2</sup> = ${p}<sup>2</sup> + ${q}<sup>2</sup> = ${p * p} + ${q * q} = ${c2}.<br>${A}${C} = √${c2} ${Number.isInteger(Math.sqrt(c2)) ? '=' : '≈'} ${nf(rnd(Math.sqrt(c2), 1))} cm.`,
      { unit: 'cm', round: 1, fig: triFig({ a: p + ' cm', b: q + ' cm', c: '?', names }) }
    );
  }
  const q: any = R(3, 12),
    h: any = q + R(2, 8),
    d2: any = h * h - q * q;
  return num(
    `Le triangle ${A}${B}${C} est rectangle en ${B} avec ${A}${C} = ${h} cm et ${B}${C} = ${q} cm. Calculer ${A}${B} en cm. ${ARR[1]}`,
    rnd(Math.sqrt(d2), 1),
    `${A}${C}<sup>2</sup> = ${A}${B}<sup>2</sup> + ${B}${C}<sup>2</sup>, donc ${A}${B}<sup>2</sup> = ${A}${C}<sup>2</sup> − ${B}${C}<sup>2</sup> = ${h * h} − ${q * q} = ${d2}.<br>${A}${B} = √${d2} ${Number.isInteger(Math.sqrt(d2)) ? '=' : '≈'} ${nf(rnd(Math.sqrt(d2), 1))} cm.`,
    { unit: 'cm', round: 1, fig: triFig({ a: '?', b: q + ' cm', c: h + ' cm', names }) }
  );
};
G.volumes = (l?: any) => {
  if (l === 1) {
    const a: any = R(2, 10),
      b: any = R(2, 8),
      c: any = R(2, 6);
    return num(
      `Calculer le volume d'un pavé droit de ${a} cm sur ${b} cm sur ${c} cm, en cm³.`,
      a * b * c,
      `Volume = longueur × largeur × hauteur = ${a} × ${b} × ${c} = ${a * b * c} cm³.`,
      { unit: 'cm³' }
    );
  }
  if (l === 2) {
    const r: any = R(2, 10),
      h: any = R(3, 20);
    return num(
      `Calculer le volume d'un cylindre de rayon ${r} cm et de hauteur ${h} cm, en cm³. ${ARR[0]}`,
      rnd(Math.PI * r * r * h, 0),
      `Volume = π × ${V('r')}<sup>2</sup> × ${V('h')} = π × ${r}<sup>2</sup> × ${h} ≈ ${nf(Math.PI * r * r * h, 0)} cm³.`,
      { unit: 'cm³', round: 0 }
    );
  }
  const a: any = R(3, 12) * 10,
    b: any = R(2, 6) * 10,
    c: any = R(2, 5) * 10;
  return num(
    `Un aquarium a la forme d'un pavé droit de ${a} cm sur ${b} cm sur ${c} cm. Calculer son volume en litres.`,
    (a * b * c) / 1000,
    `Volume = ${a} × ${b} × ${c} = ${nf(a * b * c)} cm³.<br>1 L = 1 000 cm³, donc ${nf(a * b * c)} cm³ = ${nf((a * b * c) / 1000)} L.`,
    { unit: 'L' }
  );
};

/* ----- Statistiques et probabilités ----- */
export const serie: any = (n?: any, lo?: any, hi?: any) => Array.from({ length: n }, () => R(lo, hi));
export const liste: any = (s?: any) => s.map((x?: any) => nf(x)).join(' ; ');
G.moyenne = (l?: any) => {
  if (l === 1) {
    if (alea() < 0.35) {
      const s: any = serie(R(5, 7), 2, 19);
      return num(
        `Voici des notes : ${liste(s)}. Calculer l'étendue de cette série.`,
        Math.max(...s) - Math.min(...s),
        `Étendue = plus grande valeur − plus petite valeur = ${Math.max(...s)} − ${Math.min(...s)} = ${Math.max(...s) - Math.min(...s)}.`
      );
    }
    let s: any;
    do {
      s = serie(5, 4, 18);
    } while (s.reduce((a?: any, b?: any) => a + b) % 5);
    const S: any = s.reduce((a?: any, b?: any) => a + b);
    return num(
      `Voici les notes de ${pick(PRENOMS)} : ${liste(s)}. Calculer la moyenne de ces notes.`,
      S / 5,
      `Somme des notes : ${s.join(' + ')} = ${S}.<br>Moyenne = ${FR(S, 5)} = ${nf(S / 5)}.`
    );
  }
  if (l === 2) {
    const n: any = R(6, 8),
      s: any = serie(n, 5, 30),
      S: any = s.reduce((a?: any, b?: any) => a + b);
    return num(
      `Un magasin note le nombre de clients par heure : ${liste(s)}. Calculer le nombre moyen de clients par heure. ${ARR[1]}`,
      rnd(S / n, 1),
      `Somme : ${S}. Nombre de valeurs : ${n}.<br>Moyenne = ${FR(S, n)} ${Number.isInteger(rnd((S / n) * 10, 6)) ? '=' : '≈'} ${nf(rnd(S / n, 1))}.`,
      { round: 1 }
    );
  }
  const s: any = serie(3, 8, 16),
    m: any = R(11, 14),
    x: any = 4 * m - s.reduce((a?: any, b?: any) => a + b);
  if (x < 0 || x > 20) return G.moyenne(3);
  return num(
    `${pick(PRENOMS)} a obtenu ${liste(s)} à ses trois premiers contrôles. Quelle note faut-il obtenir au quatrième contrôle pour avoir exactement ${m} de moyenne ?`,
    x,
    `Pour ${m} de moyenne sur 4 notes, la somme doit être 4 × ${m} = ${4 * m}.<br>Somme actuelle : ${s.reduce((a?: any, b?: any) => a + b)}.<br>Note manquante : ${4 * m} − ${s.reduce((a?: any, b?: any) => a + b)} = ${x}.`
  );
};
G.mediane = (l?: any) => {
  const n: any = l === 1 ? pick([5, 7]) : l === 2 ? pick([6, 8]) : pick([9, 10, 11]);
  const s: any = serie(n, 1, 20),
    t: any = s.slice().sort((a?: any, b?: any) => a - b);
  const m: any = n % 2 ? t[(n - 1) / 2] : (t[n / 2 - 1] + t[n / 2]) / 2;
  const sorted: any = l === 1 ? t : s;
  const ex: any =
    n % 2
      ? `On range les valeurs : ${liste(t)}.<br>Il y a ${n} valeurs : on fait deux groupes de ${(n - 1) / 2} valeurs. La valeur du milieu est la ${(n + 1) / 2}<sup>e</sup> : ${t[(n - 1) / 2]}.`
      : `On range les valeurs : ${liste(t)}.<br>Il y a ${n} valeurs : on fait deux groupes de ${n / 2} valeurs. La médiane est entre la ${n / 2}<sup>e</sup> et la ${n / 2 + 1}<sup>e</sup> valeur : ${FR(t[n / 2 - 1] + ' + ' + t[n / 2], 2)} = ${nf(m)}.`;
  return num(
    `${l === 1 ? "Voici une série rangée dans l'ordre croissant" : 'Voici une série de valeurs'} : ${liste(sorted)}. Déterminer la médiane de cette série.`,
    m,
    ex
  );
};
G.probas = (l?: any) => {
  if (l === 1) {
    const r: any = R(1, 6),
      b: any = R(1, 6),
      v: any = R(0, 4),
      T: any = r + b + v,
      c: any = pick(['rouge', 'bleue']),
      k: any = c === 'rouge' ? r : b,
      g: any = gcd(k, T);
    return {
      q: `Une urne contient ${r} boule${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''}, ${b} bleue${b > 1 ? 's' : ''}${v ? ` et ${v} verte${v > 1 ? 's' : ''}` : ''}. On tire une boule au hasard. Quelle est la probabilité de tirer une boule ${c} ? Donner une fraction irréductible.`,
      kind: 'frac',
      a: [k / g, T / g],
      expl: `Il y a ${k} boule${k > 1 ? 's' : ''} ${c}${k > 1 ? 's' : ''} sur ${T} boules : ${FR(k, T)}${g > 1 ? ' = ' + FR(k / g, T / g) : ''}.`
    };
  }
  if (l === 2) {
    const N: any = pick([6, 6, 8, 10, 12, 20]),
      k: any = R(3, N - 1),
      ev: any = pick([
        ['un nombre pair', N / 2],
        ['un multiple de 3', Math.floor(N / 3)],
        [`un nombre supérieur ou égal à ${k}`, N - k + 1],
        [`le nombre ${k}`, 1],
        [`un nombre strictement inférieur à ${k}`, k - 1]
      ]),
      g: any = gcd(ev[1], N);
    return {
      q: `On lance un dé équilibré à ${N} faces, numérotées de 1 à ${N}. Quelle est la probabilité d'obtenir ${ev[0]} ? Donner une fraction irréductible.`,
      kind: 'frac',
      a: [ev[1] / g, N / g],
      expl: `Il y a ${ev[1]} issue${ev[1] > 1 ? 's' : ''} favorable${ev[1] > 1 ? 's' : ''} sur ${N} : ${FR(ev[1], N)}${g > 1 ? ' = ' + FR(ev[1] / g, N / g) : ''}.`
    };
  }
  const p: any = pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.6, 0.7]);
  const ctx: any = pick([
    ['il pleuve demain', "qu'il ne pleuve pas demain"],
    ['un ticket soit gagnant', 'que le ticket soit perdant'],
    ['un client paie par carte', "qu'il ne paie pas par carte"]
  ]);
  return num(
    `La probabilité qu'${ctx[0]} est ${nf(p)}. Quelle est la probabilité ${ctx[1]} ?`,
    rnd(1 - p, 2),
    `Ce sont deux événements contraires : 1 − ${nf(p)} = ${nf(1 - p)}.`
  );
};
G.fonctions = (l?: any) => {
  const a: any = l === 1 ? R(2, 6) : R(1, 6) * pick([1, -1]),
    b: any = R(-9, 9) || 3;
  if (l < 3) {
    const x: any = l === 1 ? R(1, 6) : R(-5, 5) || -2;
    return num(
      `On considère la fonction ${V('f')} définie par ${V('f')}(${V('x')}) = ${poly([a, b])}. Calculer l'image de ${nf(x)} par ${V('f')}.`,
      a * x + b,
      `${V('f')}(${nf(x)}) = ${nf(a)} × ${P(x)} ${signed(b).trim()} = ${nf(a * x)} ${signed(b).trim()} = ${nf(a * x + b)}.`
    );
  }
  const x: any = R(-6, 8),
    y: any = a * x + b;
  return num(
    `On considère la fonction ${V('f')} définie par ${V('f')}(${V('x')}) = ${poly([a, b])}. Déterminer le nombre qui a pour image ${nf(y)} par ${V('f')}.`,
    x,
    `On résout ${poly([a, b])} = ${nf(y)}.<br>${mono(a, 1, true)} = ${nf(y)} − ${P(b)} = ${nf(y - b)}.<br>${V('x')} = ${nf(y - b)} ÷ ${P(a)} = ${nf(x)}.`
  );
};

/* ----- Seconde : pourcentages et calculs commerciaux ----- */
G.coef_mult = (l?: any) => {
  let t: any = pick([2, 3, 5, 8, 10, 12, 15, 20, 25, 30, 40, 4.5, 2.5]);
  if (l === 2) t = pick([5, 10, 15, 20, 25, 30, 40]);
  const up: any = alea() < 0.5;
  if (l === 1)
    return num(
      `Quel est le coefficient multiplicateur associé à ${up ? 'une hausse' : 'une baisse'} de ${nf(t)} % ?`,
      rnd(up ? 1 + t / 100 : 1 - t / 100, 4),
      `${up ? 'Hausse' : 'Baisse'} de ${nf(t)} % : 1 ${up ? '+' : '−'} ${FR(nf(t), 100)} = 1 ${up ? '+' : '−'} ${nf(t / 100)} = ${nf(up ? 1 + t / 100 : 1 - t / 100)}.`
    );
  if (l === 2) {
    const p: any = pick([20, 45, 60, 80, 120, 150, 250, 400, 1200]);
    const c: any = up ? 1 + t / 100 : 1 - t / 100;
    return num(
      `Un prix de ${eur(p)} ${up ? 'augmente' : 'baisse'} de ${nf(t)} %. Calculer le nouveau prix à l'aide du coefficient multiplicateur.`,
      rnd(p * c, 2),
      `Coefficient multiplicateur : ${nf(c)}.<br>Nouveau prix : ${nf(p)} × ${nf(c)} = ${money(p * c)} €.`,
      { unit: '€' }
    );
  }
  const c: any = rnd(1 + (pick([1, -1]) * pick([R(1, 45), R(1, 45), 2.5, 3.5, 7.5])) / 100, 4);
  return qcm(
    `Un coefficient multiplicateur vaut ${nf(c)}. À quelle évolution correspond-il ?`,
    `${c > 1 ? 'une hausse' : 'une baisse'} de ${nf(Math.abs(c - 1) * 100, 1).replace(/,0$/, '')} %`,
    [
      `${c > 1 ? 'une baisse' : 'une hausse'} de ${nf(Math.abs(c - 1) * 100, 1).replace(/,0$/, '')} %`,
      `${c > 1 ? 'une hausse' : 'une baisse'} de ${nf(c * 100, 1).replace(/,0$/, '')} %`,
      `${c > 1 ? 'une hausse' : 'une baisse'} de ${nf(Math.abs(c - 1))} %`
    ],
    `${nf(c)} ${c > 1 ? '>' : '<'} 1 : c'est une ${c > 1 ? 'hausse' : 'baisse'}.<br>${nf(c)} − 1 = ${nf(c - 1)}, soit ${nf((c - 1) * 100, 1).replace(/,0$/, '')} %.`
  );
};
G.tva = (l?: any) => {
  const t: any = pick(l === 1 ? [20] : [20, 10, 5.5]),
    ht: any = pick(t === 5.5 ? [R(1, 25) * 20] : [R(2, 100) * 5]);
  if (l < 3)
    return num(
      `Un article coûte ${eur(ht)} hors taxes (HT). Le taux de TVA est ${nf(t)} %. Calculer son prix toutes taxes comprises (TTC).`,
      rnd(ht * (1 + t / 100), 2),
      `Montant de la TVA : ${nf(ht)} × ${nf(t / 100)} = ${money((ht * t) / 100)} €.<br>Prix TTC : ${nf(ht)} + ${money((ht * t) / 100)} = ${money(ht * (1 + t / 100))} €.<br>Autre méthode : ${nf(ht)} × ${nf(1 + t / 100)}.`,
      { unit: '€' }
    );
  const ttc: any = rnd(ht * (1 + t / 100), 2);
  return num(
    `Un article coûte ${eur(ttc)} TTC. Le taux de TVA est ${nf(t)} %. Calculer son prix hors taxes (HT).`,
    ht,
    `Prix TTC = prix HT × ${nf(1 + t / 100)}.<br>Prix HT = ${money(ttc)} ÷ ${nf(1 + t / 100)} = ${money(ht)} €.`,
    { unit: '€' }
  );
};
G.evolution = (l?: any) => {
  const a: any = pick([20, 40, 50, 80, 120, 200, 250, 400, 500]),
    t: any = l === 1 ? pick([10, 20, 25, 50, -10, -20, -50]) : pick([12, 15, 35, 8, -15, -30, -6, 4]);
  if (l < 3) {
    const b: any = rnd(a * (1 + t / 100), 2);
    return num(
      `Un prix passe de ${eur(a)} à ${eur(b)}. Calculer le taux d'évolution en pourcentage (négatif s'il s'agit d'une baisse).`,
      t,
      `Taux = ${FR("valeur d'arrivée − valeur de départ", 'valeur de départ')} = ${FR(money(b) + ' − ' + nf(a), nf(a))} = ${nf(t / 100)}, soit ${nf(t)} %.`,
      { unit: '%' }
    );
  }
  const b: any = a + R(1, 99) * pick([1, -1]);
  return num(
    `Le nombre de visiteurs d'un site passe de ${nf(a)} à ${nf(b)}. Calculer le taux d'évolution en pourcentage. ${ARR[1]}`,
    rnd(((b - a) / a) * 100, 1),
    `Taux = ${FR(nf(b) + ' − ' + nf(a), nf(a))} ≈ ${nf(rnd((b - a) / a, 4))}, soit environ ${nf(((b - a) / a) * 100, 1)} %.`,
    { unit: '%', round: 1 }
  );
};
G.affine_coef = (l?: any) => {
  const a: any = l === 1 ? R(1, 5) : R(-6, 6) || 2,
    b: any = R(-8, 8);
  if (l === 1)
    return qcm(
      `Pour la fonction ${V('f')}(${V('x')}) = ${poly([a, b])}, quel est le coefficient directeur ?`,
      nf(a),
      [nf(b), nf(a + b), nf(-a)],
      `Une fonction affine s'écrit ${V('f')}(${V('x')}) = ${V('a')}${V('x')} + ${V('b')}. Le coefficient directeur est le nombre devant ${V('x')} : ${nf(a)}.`
    );
  let x1: any = R(-4, 3);
  if (l === 3 && x1 === 0) x1 = 2;
  const x2: any = x1 + R(1, 5),
    y1: any = a * x1 + b,
    y2: any = a * x2 + b;
  if (l === 2)
    return num(
      `Une droite passe par les points A(${nf(x1)} ; ${nf(y1)}) et B(${nf(x2)} ; ${nf(y2)}). Calculer son coefficient directeur.`,
      a,
      `${V('a')} = ${FR(V('y') + '<sub>B</sub> − ' + V('y') + '<sub>A</sub>', V('x') + '<sub>B</sub> − ' + V('x') + '<sub>A</sub>')} = ${FR(nf(y2) + ' − ' + P(y1), nf(x2) + ' − ' + P(x1))} = ${FR(nf(y2 - y1), nf(x2 - x1))} = ${nf(a)}.`
    );
  return num(
    `Une fonction affine ${V('f')} a pour coefficient directeur ${nf(a)} et vérifie ${V('f')}(${nf(x1)}) = ${nf(y1)}. Calculer son ordonnée à l'origine ${V('b')}.`,
    b,
    `${V('f')}(${V('x')}) = ${nf(a)}${V('x')} + ${V('b')}, donc ${nf(a)} × ${P(x1)} + ${V('b')} = ${nf(y1)}.<br>${V('b')} = ${nf(y1)} − ${P(a * x1)} = ${nf(b)}.`
  );
};
G.fct_sens = (l?: any) => {
  const a: any = R(1, 6) * pick([1, -1]) * (l === 3 ? pick([0.5, 1.5, 1]) : 1),
    b: any = R(-9, 9) || 4;
  const s: any = a > 0 ? 'croissante' : 'décroissante';
  const expr: any = l === 3 ? `${nf(b)} ${a < 0 ? '−' : '+'} ${Math.abs(a) === 1 ? '' : nf(Math.abs(a))}${V('x')}` : poly([a, b]);
  return qcm(
    `La fonction ${V('f')} est définie par ${V('f')}(${V('x')}) = ${expr}. Comment varie-t-elle ?`,
    s,
    [a > 0 ? 'décroissante' : 'croissante', 'constante'],
    `${l === 3 ? `On peut écrire ${V('f')}(${V('x')}) = ${poly([a, 0])} ${b < 0 ? '−' : '+'} ${nf(Math.abs(b))}. ` : ''}Le coefficient directeur vaut ${nf(a)}. Il est ${a > 0 ? 'positif' : 'négatif'}, donc la fonction est ${s}.`
  );
};
G.moy_pond = (l?: any) => {
  const vals: any =
    l === 1
      ? [8, 10, 12, 14]
      : pick([
          [1, 2, 3, 4, 5],
          [0, 1, 2, 3, 4],
          [10, 12, 14, 16, 18]
        ]);
  const eff: any = vals.map(() => R(1, l === 1 ? 5 : 9)),
    N: any = eff.reduce((a?: any, b?: any) => a + b),
    S: any = vals.reduce((t?: any, v?: any, i?: any) => t + v * eff[i], 0);
  const lab: any =
    l === 1
      ? ['Note', 'Effectif']
      : pick([
          ["Nombre d'enfants", 'Nombre de familles'],
          ['Nombre de livres lus', "Nombre d'élèves"],
          ['Pointure', 'Nombre de paires']
        ]);
  const v2: any = lab[0] === 'Pointure' ? vals.map((v?: any) => v + 28) : vals;
  const S2: any = v2.reduce((t?: any, v?: any, i?: any) => t + v * eff[i], 0);
  return num(
    `Calculer la moyenne de cette série. ${ARR[1]}${tableH([lab[0], ...v2.map((v?: any) => nf(v))], [[lab[1], ...eff.map((v?: any) => nf(v))]])}`,
    rnd(S2 / N, 1),
    `Somme des valeurs : ${v2.map((v?: any, i?: any) => `${v} × ${eff[i]}`).join(' + ')} = ${S2}.<br>Effectif total : ${N}.<br>Moyenne = ${FR(S2, N)} ≈ ${nf(S2 / N, 1)}.`,
    { round: 1 }
  );
};
G.frequence = (l?: any) => {
  const N: any = pick([20, 25, 40, 50, 80, 200]),
    k: any = R(1, N - 1),
    w: any = pick(['viennent en bus', 'font du sport en club', 'déjeunent à la cantine', 'ont un animal']);
  if (l < 3)
    return num(
      `Sur ${N} élèves interrogés, ${k} ${w}. Calculer la fréquence des élèves qui ${w}, en pourcentage.`,
      rnd((k / N) * 100, 2),
      `Fréquence = ${FR(k, N)} = ${nf(k / N)}, soit ${nf((k / N) * 100)} %.`,
      { unit: '%' }
    );
  const N2: any = R(27, 33),
    k2: any = R(3, N2 - 3);
  return num(
    `Sur ${N2} pièces contrôlées, ${k2} sont défectueuses. Calculer la fréquence des pièces défectueuses, en pourcentage. ${ARR[1]}`,
    rnd((k2 / N2) * 100, 1),
    `Fréquence = ${FR(k2, N2)} ≈ ${nf(rnd(k2 / N2, 4))}, soit environ ${nf((k2 / N2) * 100, 1)} %.`,
    { unit: '%', round: 1 }
  );
};

/* ----- Première ----- */
G.suite_suiv = (l?: any) => {
  const u1: any = R(-5, 30),
    r: any = l === 1 ? R(2, 9) : R(1, 12) * pick([1, -1]) * (l === 3 ? pick([1, 0.5]) : 1);
  const t: any = [0, 1, 2, 3].map((i?: any) => rnd(u1 + i * r, 2));
  if (l === 3)
    return num(
      `Une suite arithmétique a pour termes ${U('u', 4)} = ${nf(u1 + 3 * r)} et ${U('u', 5)} = ${nf(u1 + 4 * r)}. Quelle est sa raison ${V('r')} ?`,
      r,
      `${V('r')} = ${U('u', 5)} − ${U('u', 4)} = ${nf(u1 + 4 * r)} − ${P(u1 + 3 * r)} = ${nf(r)}.`
    );
  return num(
    `Les premiers termes d'une suite arithmétique sont : ${t.map((x?: any) => nf(x)).join(' ; ')}. Quel est le terme suivant ?`,
    rnd(u1 + 4 * r, 2),
    `La raison est ${nf(t[1])} − ${P(t[0])} = ${nf(r)}. Le terme suivant est ${nf(t[3])} ${signed(r).trim()} = ${nf(u1 + 4 * r)}.`
  );
};
G.suite_terme = (l?: any) => {
  const u1: any = l === 1 ? R(1, 20) : R(-20, 200),
    r: any = l === 1 ? R(2, 9) : R(1, 25) * pick([1, -1]),
    n: any = l === 1 ? R(5, 12) : R(10, 60);
  if (l === 3) {
    // rangs et raisons réalistes
    const N_3: any = R(8, 20),
      r3: any = R(2, 9) * pick([1, -1]),
      a3: any = R(20, 30) * 10,
      sens: any = r3 > 0 ? 'plus' : 'moins',
      un3: any = U('u', V('n')),
      v: any = a3 + (N_3 - 1) * r3;
    const [ctx, unit]: any = pick([
      [
        `Une piscine accueille ${a3} personnes la semaine 1, puis, chaque semaine, ${Math.abs(r3)} personnes de ${sens} que la semaine précédente. On note ${un3} le nombre de personnes accueillies pendant la semaine ${V('n')}. Combien de personnes la piscine accueille-t-elle pendant la semaine ${N_3} ?`,
        'personnes'
      ],
      [
        `Une médiathèque prête ${a3} livres la semaine 1, puis, chaque semaine, ${Math.abs(r3)} livres de ${sens} que la semaine précédente. On note ${un3} le nombre de livres prêtés pendant la semaine ${V('n')}. Combien de livres prête-t-elle pendant la semaine ${N_3} ?`,
        'livres'
      ]
    ]);
    return num(
      ctx,
      v,
      `C'est une suite arithmétique de premier terme ${U('u', 1)} = ${a3} et de raison ${V('r')} = ${nf(r3)}.<br>${un3} = ${U('u', 1)} + (${V('n')} − 1) × ${V('r')}<br>${U('u', N_3)} = ${a3} + ${N_3 - 1} × ${P(r3)} = ${nf(v)}`,
      { unit }
    );
  }
  return num(
    `Une suite arithmétique a pour premier terme ${U('u', 1)} = ${nf(u1)} et pour raison ${V('r')} = ${nf(r)}. Calculer ${U('u', n)}.`,
    u1 + (n - 1) * r,
    `${U('u', V('n'))} = ${U('u', 1)} + (${V('n')} − 1) × ${V('r')}.<br>${U('u', n)} = ${nf(u1)} + (${n} − 1) × ${P(r)} = ${nf(u1)} + ${n - 1} × ${P(r)} = ${nf(u1 + (n - 1) * r)}.`
  );
};
G.suite_raison = (l?: any) => {
  const u1: any = R(-10, 50),
    r: any = R(1, 15) * (l === 1 ? 1 : pick([1, -1])),
    n: any = R(4, 20);
  if (l === 1)
    return num(
      `Une suite arithmétique a pour termes ${U('u', 1)} = ${nf(u1)} et ${U('u', 2)} = ${nf(u1 + r)}. Quelle est sa raison ?`,
      r,
      `${V('r')} = ${U('u', 2)} − ${U('u', 1)} = ${nf(u1 + r)} − ${P(u1)} = ${nf(r)}.`
    );
  if (l === 2)
    return num(
      `Une suite arithmétique vérifie ${U('u', 1)} = ${nf(u1)} et ${U('u', n)} = ${nf(u1 + (n - 1) * r)}. Calculer sa raison ${V('r')}.`,
      r,
      `${U('u', n)} = ${U('u', 1)} + ${n - 1} × ${V('r')}, donc ${n - 1}${V('r')} = ${nf(u1 + (n - 1) * r)} − ${P(u1)} = ${nf((n - 1) * r)}.<br>${V('r')} = ${FR(nf((n - 1) * r), n - 1)} = ${nf(r)}`
    );
  const N: any = R(8, 30),
    un: any = u1 + (N - 1) * r;
  return num(
    `Une suite arithmétique a pour premier terme ${U('u', 1)} = ${nf(u1)} et pour raison ${nf(r)}. Pour quel rang ${V('n')} a-t-on ${U('u', V('n'))} = ${nf(un)} ?`,
    N,
    `${nf(u1)} + (${V('n')} − 1) × ${P(r)} = ${nf(un)}.<br>(${V('n')} − 1) × ${P(r)} = ${nf(un - u1)}, donc ${V('n')} − 1 = ${nf((un - u1) / r)}.<br>${V('n')} = ${N}.`
  );
};
G.suite_somme = (l?: any) => {
  const u1: any = R(1, 20),
    r: any = R(1, 6),
    n: any = R(8, 30),
    un: any = u1 + (n - 1) * r,
    S: any = (n * (u1 + un)) / 2;
  if (l === 1) {
    const m: any = R(2, 60) * 5;
    return num(
      `Calculer la somme 1 + 2 + 3 + … + ${m}.`,
      (m * (m + 1)) / 2,
      `Il y a ${m} termes, le premier vaut 1 et le dernier ${m}.<br>S = ${FR(m + ' × (1 + ' + m + ')', 2)} = ${nf((m * (m + 1)) / 2)}.`
    );
  }
  if (l === 2)
    return num(
      `Une suite arithmétique vérifie ${U('u', 1)} = ${u1} et ${U('u', n)} = ${un}. Calculer la somme S = ${U('u', 1)} + ${U('u', 2)} + … + ${U('u', n)}.`,
      S,
      `S = nombre de termes × ${FR('premier terme + dernier terme', 2)} = ${n} × ${FR(u1 + ' + ' + un, 2)} = ${nf(S)}.`
    );
  const m3: any = R(6, 15),
    a3: any = R(2, 12) * 5,
    r3: any = R(1, 3) * 5,
    z3: any = a3 + (m3 - 1) * r3,
    S3: any = (m3 * (a3 + z3)) / 2; // épargne réaliste
  return num(
    `Une personne épargne ${a3} € le mois 1, puis, chaque mois, ${r3} € de plus que le mois précédent. Combien a-t-elle épargné en tout au bout de ${m3} mois ?`,
    S3,
    `Le mois ${m3}, elle épargne ${a3} + ${m3 - 1} × ${r3} = ${z3} €.<br>Total = ${m3} × ${FR(a3 + ' + ' + z3, 2)} = ${nf(S3)} €.`,
    { unit: '€' }
  );
};
G.poly_image = (l?: any) => {
  const a: any = R(1, 4) * pick([1, -1]),
    b: any = R(-6, 6),
    c: any = R(-9, 9),
    x: any = l === 1 ? R(1, 4) : R(-4, 4) || -1;
  const v: any = a * x * x + b * x + c;
  if (l === 3) {
    const x2: any = pick([0.5, 1.5, -0.5, 2.5]);
    const v2: any = a * x2 * x2 + b * x2 + c;
    return num(
      `Soit ${V('f')}(${V('x')}) = ${poly([a, b, c])}. Calculer ${V('f')}(${nf(x2)}).`,
      rnd(v2, 4),
      `${V('f')}(${nf(x2)}) = ${nf(a)} × ${P(x2)}<sup>2</sup> ${b ? signed(b).trim() + ' × ' + P(x2) : ''} ${c ? signed(c).trim() : ''} = ${nf(a * x2 * x2)} ${b ? signed(b * x2).trim() : ''} ${c ? signed(c).trim() : ''} = ${nf(v2)}.`
    );
  }
  return num(
    `Soit ${V('f')}(${V('x')}) = ${poly([a, b, c])}. Calculer ${V('f')}(${nf(x)}).`,
    v,
    `${V('f')}(${nf(x)}) = ${nf(a)} × ${P(x)}<sup>2</sup> ${b ? signed(b).trim() + ' × ' + P(x) : ''} ${c ? signed(c).trim() : ''} = ${nf(a * x * x)} ${b ? signed(b * x).trim() : ''} ${c ? signed(c).trim() : ''} = ${nf(v)}.`
  );
};
G.derivee2 = (l?: any) => {
  const a: any = R(1, 6) * pick([1, -1]),
    b: any = R(-9, 9) || 2,
    c: any = R(-9, 9);
  if (l === 1) {
    const k: any = R(2, 9) * pick([1, -1]);
    return qcm(
      `Quelle est la dérivée de ${V('f')}(${V('x')}) = ${poly([k, c])} ?`,
      `${V('f')}′(${V('x')}) = ${nf(k)}`,
      [`${V('f')}′(${V('x')}) = ${poly([k, 0])}`, `${V('f')}′(${V('x')}) = ${nf(c)}`, `${V('f')}′(${V('x')}) = ${nf(k + c)}`],
      `La dérivée de ${V('a')}${V('x')} + ${V('b')} est ${V('a')}. Ici ${V('f')}′(${V('x')}) = ${nf(k)}.`
    );
  }
  if (l === 2)
    return qcm(
      `Quelle est la dérivée de ${V('f')}(${V('x')}) = ${poly([a, b, c])} ?`,
      `${V('f')}′(${V('x')}) = ${poly([2 * a, b])}`,
      [
        `${V('f')}′(${V('x')}) = ${poly([a, b])}`,
        `${V('f')}′(${V('x')}) = ${poly([2 * a, b, c])}`,
        `${V('f')}′(${V('x')}) = ${poly([2 * a, 0])}`,
        `${V('f')}′(${V('x')}) = ${poly([2 * a, c])}`
      ],
      `La dérivée de ${V('a')}${V('x')}<sup>2</sup> est 2${V('a')}${V('x')}, celle de ${V('b')}${V('x')} est ${V('b')}, celle d'une constante est 0.<br>${V('f')}′(${V('x')}) = ${poly([2 * a, b])}.`
    );
  const x: any = R(-4, 4);
  return num(
    `Soit ${V('f')}(${V('x')}) = ${poly([a, b, c])}. Calculer le nombre dérivé ${V('f')}′(${nf(x)}).`,
    2 * a * x + b,
    `${V('f')}′(${V('x')}) = ${poly([2 * a, b])}.<br>${V('f')}′(${nf(x)}) = ${nf(2 * a)} × ${P(x)} ${signed(b).trim()} = ${nf(2 * a * x + b)}.`
  );
};
G.extremum = (l?: any) => {
  const a: any = R(1, 4) * pick([1, -1]),
    x0: any = R(-5, 5),
    b: any = -2 * a * x0,
    c: any = R(-9, 9),
    y0: any = a * x0 * x0 + b * x0 + c;
  if (l === 1)
    return qcm(
      `La fonction ${V('f')}(${V('x')}) = ${poly([a, b, c])} admet-elle un maximum ou un minimum ?`,
      a > 0 ? 'un minimum' : 'un maximum',
      [a > 0 ? 'un maximum' : 'un minimum', "ni l'un ni l'autre"],
      `Le coefficient de ${V('x')}<sup>2</sup> est ${nf(a)}, ${a > 0 ? 'positif : la parabole est tournée vers le haut, elle a un minimum' : 'négatif : la parabole est tournée vers le bas, elle a un maximum'}.`
    );
  if (l === 2)
    return num(
      `Soit ${V('f')}(${V('x')}) = ${poly([a, b, c])}. Pour quelle valeur de ${V('x')} la dérivée s'annule-t-elle ?`,
      x0,
      `${V('f')}′(${V('x')}) = ${poly([2 * a, b])}.<br>${poly([2 * a, b])} = 0 donne ${mono(2 * a, 1, true)} = ${nf(-b)}, donc ${V('x')} = ${nf(-b)} ÷ ${P(2 * a)} = ${nf(x0)}.`
    );
  return num(
    `Soit ${V('f')}(${V('x')}) = ${poly([a, b, c])}. Calculer la valeur ${a > 0 ? 'minimale' : 'maximale'} de ${V('f')}.`,
    y0,
    `${V('f')}′(${V('x')}) = ${poly([2 * a, b])} s'annule pour ${V('x')} = ${nf(x0)}.<br>${V('f')}(${nf(x0)}) = ${nf(a)} × ${P(x0)}<sup>2</sup> ${b ? signed(b).trim() + ' × ' + P(x0) : ''} ${c ? signed(c).trim() : ''} = ${nf(y0)}.`
  );
};
G.evol_succ = (l?: any) => {
  const t1: any = pick([10, 20, 5, 15, 30]) * (l === 1 ? 1 : pick([1, -1])),
    t2: any = pick([10, 20, 5, 25, 40]) * (l === 1 ? 1 : pick([1, -1]));
  const c: any = (1 + t1 / 100) * (1 + t2 / 100),
    T: any = rnd((c - 1) * 100, 2);
  const w: any = (t?: any) => `${t > 0 ? 'une hausse' : 'une baisse'} de ${Math.abs(t)} %`;
  if (l === 1)
    return num(
      `Un prix subit ${w(t1)}, puis ${w(t2)}. Calculer le coefficient multiplicateur global.`,
      rnd(c, 4),
      `${nf(1 + t1 / 100)} × ${nf(1 + t2 / 100)} = ${nf(c)}.`
    );
  return num(
    `Un prix subit ${w(t1)}, puis ${w(t2)}. Calculer le taux d'évolution global en pourcentage (négatif s'il s'agit d'une baisse).`,
    T,
    `Coefficient global : ${nf(1 + t1 / 100)} × ${nf(1 + t2 / 100)} = ${nf(c)}.<br>Taux global : ${nf(c)} − 1 = ${nf(c - 1)}, soit ${nf(T)} %.`,
    { unit: '%' }
  );
};
G.proba_union = (l?: any) => {
  const pa: any = R(3, 6) / 10,
    pb: any = R(3, 5) / 10,
    pab: any = R(1, Math.round(Math.min(pa, pb) * 10) - 1) / 10;
  if (l === 1) {
    const p: any = R(5, 95) / 100;
    return num(
      `P(A) = ${nf(p)}. Calculer P(${'A\u0305'}), la probabilité de l'événement contraire.`,
      rnd(1 - p, 2),
      `P(A\u0305) = 1 − P(A) = 1 − ${nf(p)} = ${nf(1 - p)}.`
    );
  }
  if (l === 2)
    return num(
      `P(A) = ${nf(pa)}, P(B) = ${nf(pb)} et P(A ∩ B) = ${nf(pab)}. Calculer P(A ∪ B).`,
      rnd(pa + pb - pab, 2),
      `P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${nf(pa)} + ${nf(pb)} − ${nf(pab)} = ${nf(pa + pb - pab)}.`
    );
  const pu: any = rnd(pa + pb - pab, 2);
  return num(
    `P(A) = ${nf(pa)}, P(B) = ${nf(pb)} et P(A ∪ B) = ${nf(pu)}. Calculer P(A ∩ B).`,
    pab,
    `P(A ∪ B) = P(A) + P(B) − P(A ∩ B), donc P(A ∩ B) = ${nf(pa)} + ${nf(pb)} − ${nf(pu)} = ${nf(pab)}.`
  );
};
G.trigo = (l?: any) => {
  const names: any = pick([
      ['A', 'B', 'C'],
      ['E', 'F', 'G'],
      ['R', 'S', 'T'],
      ['M', 'N', 'P'],
      ['K', 'L', 'M'],
      ['D', 'E', 'F']
    ]),
    [A, B, C]: any = names;
  const ang: any = R(20, 70),
    rad: any = (ang * Math.PI) / 180;
  if (l === 1) {
    // cos, sin ou tan de l'angle en C ou en A
    const enC: any = alea() < 0.5,
      S_: any = enC ? C : A,
      adj: any = enC ? B + C : A + B,
      opp: any = enC ? A + B : B + C,
      hyp: any = A + C;
    const [fn, hn, hd, n, d]: any = pick([
      ['cos', 'côté adjacent', 'hypoténuse', adj, hyp],
      ['sin', 'côté opposé', 'hypoténuse', opp, hyp],
      ['tan', 'côté opposé', 'côté adjacent', opp, adj]
    ]);
    return qcm(
      `Le triangle ${A}${B}${C} est rectangle en ${B}. Quelle formule donne ${fn}(<span class="ang">${enC ? A + C + B : B + A + C}</span>) ?`,
      FR(n, d),
      shuffle([FR(adj, hyp), FR(opp, hyp), FR(opp, adj), FR(d, n)].filter((x?: any) => x !== FR(n, d))).slice(0, 3),
      `Pour l'angle en ${S_} : côté adjacent = [${adj}], côté opposé = [${opp}], hypoténuse = [${hyp}].<br>${fn} = ${FR(hn, hd)} = ${FR(n, d)}.`,
      { fig: triFig({ a: '', b: '', c: '', angle: enC ? '' : null, names }) }
    );
  }
  const h: any = R(5, 20);
  if (l === 2)
    return num(
      `Le triangle ${A}${B}${C} est rectangle en ${B}, avec ${A}${C} = ${h} cm et l'angle <span class="ang">${A}${C}${B}</span> = ${ang}°. Calculer ${B}${C} en cm. ${ARR[1]}`,
      rnd(h * Math.cos(rad), 1),
      `cos(<span class="ang">${A}${C}${B}</span>) = ${FR(B + C, A + C)}, donc ${B}${C} = ${A}${C} × cos(${ang}°) = ${h} × cos(${ang}°) ≈ ${nf(h * Math.cos(rad), 1)} cm.`,
      { unit: 'cm', round: 1, fig: triFig({ a: '', b: '?', c: h + ' cm', angle: ang + '°', names }) }
    );
  const bc: any = R(4, 15),
    ab: any = R(3, 15),
    A2: any = (Math.atan(ab / bc) * 180) / Math.PI;
  return num(
    `Le triangle ${A}${B}${C} est rectangle en ${B}, avec ${A}${B} = ${ab} cm et ${B}${C} = ${bc} cm. Calculer l'angle <span class="ang">${A}${C}${B}</span> en degrés. ${ARR[0]}`,
    rnd(A2, 0),
    `tan(<span class="ang">${A}${C}${B}</span>) = ${FR('côté opposé', 'côté adjacent')} = ${FR(A + B, B + C)} = ${FR(ab, bc)}.<br>arctan(${ab} ÷ ${bc}) ≈ ${nf(A2, 0)}°.`,
    { unit: '°', round: 0, fig: triFig({ a: ab + ' cm', b: bc + ' cm', c: '', angle: '?', names }) }
  );
};
G.vecteurs = (l?: any) => {
  const xa: any = R(-5, 5),
    ya: any = R(-5, 5),
    dx: any = R(-6, 6) || 3,
    dy: any = R(-6, 6) || -2,
    xb: any = xa + dx,
    yb: any = ya + dy;
  if (l === 1)
    return num(
      `On donne A(${nf(xa)} ; ${nf(ya)}) et B(${nf(xb)} ; ${nf(yb)}). Calculer l'abscisse du vecteur <span class="vec">AB</span>.`,
      dx,
      `Abscisse de <span class="vec">AB</span> = ${V('x')}<sub>B</sub> − ${V('x')}<sub>A</sub> = ${nf(xb)} − ${P(xa)} = ${nf(dx)}.`
    );
  if (l === 2)
    return num(
      `On donne A(${nf(xa)} ; ${nf(ya)}) et B(${nf(xb)} ; ${nf(yb)}). Calculer l'ordonnée du vecteur <span class="vec">AB</span>.`,
      dy,
      `Ordonnée de <span class="vec">AB</span> = ${V('y')}<sub>B</sub> − ${V('y')}<sub>A</sub> = ${nf(yb)} − ${P(ya)} = ${nf(dy)}.`
    );
  const n: any = Math.sqrt(dx * dx + dy * dy);
  return num(
    `On donne A(${nf(xa)} ; ${nf(ya)}) et B(${nf(xb)} ; ${nf(yb)}). Calculer la longueur AB. ${ARR[1]}`,
    rnd(n, 1),
    `<span class="vec">AB</span>(${nf(dx)} ; ${nf(dy)}).<br>AB = √(${P(dx)}<sup>2</sup> + ${P(dy)}<sup>2</sup>) = √${dx * dx + dy * dy} ≈ ${nf(n, 1)}.`,
    { round: 1 }
  );
};
G.point_moyen = (l?: any) => {
  const n: any = l === 1 ? 4 : 5;
  let xs: any;
  if (l === 1) xs = [1, 2, 3, 4];
  else if (l === 2) {
    xs = [];
    let x: any = R(1, 4);
    for (let i: any = 0; i < n; i++) {
      xs.push(x);
      x += R(1, 4);
    }
  } else {
    const y0: any = R(2019, 2021);
    xs = [0, 1, 2, 3, 4].map((i?: any) => y0 + i);
  }
  const ys: any = xs.map(() => R(10, 60));
  const which: any = l === 3 ? 'y' : pick(['x', 'y']);
  const head: any = l === 3 ? ['Année', 'Ventes (milliers)'] : [V('x') + '<sub>i</sub>', V('y') + '<sub>i</sub>'];
  const t: any = `<table class="qt"><tr><th>${head[0]}</th>${xs.map((v?: any) => `<td>${v}</td>`).join('')}</tr><tr><th>${head[1]}</th>${ys.map((v?: any) => `<td>${v}</td>`).join('')}</tr></table>`;
  const arr0: any = which === 'x' ? xs : ys,
    v: any = arr0.reduce((a?: any, b?: any) => a + b) / n,
    exact: any = Number.isInteger(rnd(v * 10, 6));
  const nom: any = l === 3 ? 'des ventes' : which === 'x' ? 'des ' + V('x') + '<sub>i</sub>' : 'des ' + V('y') + '<sub>i</sub>';
  return num(
    `Calculer ${which === 'x' ? "l'abscisse" : "l'ordonnée"} du point moyen G de cette série.${exact ? '' : ' ' + ARR[1]}${t}`,
    rnd(v, 1),
    `${V(which)}<sub>G</sub> = moyenne ${nom} = ${FR(arr0.join(' + '), n)} = ${FR(
      arr0.reduce((a?: any, b?: any) => a + b),
      n
    )} ${exact ? '=' : '≈'} ${nf(rnd(v, 1))}.`,
    exact ? {} : { round: 1 }
  );
};

/* ----- Terminale ----- */
G.geo_suiv = (l?: any) => {
  const u1: any = pick([1, 2, 3, 5, 10, 100, 800]),
    q: any = l === 1 ? pick([2, 3, 10]) : pick([2, 3, 0.5, 1.5, 1.1, 0.8]);
  const t: any = [0, 1, 2].map((i?: any) => rnd(u1 * q ** i, 4));
  if (l === 3)
    return num(
      `Une suite géométrique a pour termes ${U('u', 3)} = ${nf(t[2])} et ${U('u', 4)} = ${nf(rnd(t[2] * q, 4))}. Calculer sa raison ${V('q')}.`,
      q,
      `${V('q')} = ${FR(U('u', 4), U('u', 3))} = ${FR(nf(rnd(t[2] * q, 4)), nf(t[2]))} = ${nf(q)}.`
    );
  return num(
    `Les premiers termes d'une suite géométrique sont : ${t.map((x?: any) => nf(x)).join(' ; ')}. Quel est le terme suivant ?`,
    rnd(u1 * q ** 3, 4),
    `La raison est ${FR(nf(t[1]), nf(t[0]))} = ${nf(q)}.<br>Terme suivant : ${nf(t[2])} × ${nf(q)} = ${nf(u1 * q ** 3)}.`
  );
};
G.geo_terme = (l?: any) => {
  if (l === 1) {
    const u1: any = pick([1, 2, 3, 5]),
      q: any = pick([2, 3]),
      n: any = R(4, 7);
    return num(
      `Une suite géométrique a pour premier terme ${U('u', 1)} = ${u1} et pour raison ${V('q')} = ${q}. Calculer ${U('u', n)}.`,
      u1 * q ** (n - 1),
      `${U('u', V('n'))} = ${U('u', 1)} × ${V('q')}<sup>${V('n')} − 1</sup>.<br>${U('u', n)} = ${u1} × ${q}<sup>${n - 1}</sup> = ${nf(u1 * q ** (n - 1))}.`
    );
  }
  if (l === 2) {
    const u1: any = pick([200, 500, 1000, 1500]),
      q: any = pick([1.02, 1.05, 0.9, 0.95, 1.1]),
      n: any = R(5, 12);
    return num(
      `Une suite géométrique a pour premier terme ${U('u', 1)} = ${nf(u1)} et pour raison ${V('q')} = ${nf(q)}. Calculer ${U('u', n)}. ${ARR[2]}`,
      rnd(u1 * q ** (n - 1), 2),
      `${U('u', n)} = ${nf(u1)} × ${nf(q)}<sup>${n - 1}</sup> ≈ ${nf(u1 * q ** (n - 1), 2)}.`,
      { round: 2 }
    );
  }
  const p: any = pick([1200, 2500, 5000, 800]),
    t: any = pick([2, 3, 4, 5, 10]),
    n: any = R(4, 10),
    q: any = 1 + (t / 100) * pick([1, -1]);
  const up: any = q > 1;
  return num(
    `Une ville compte ${nf(p * 10)} habitants l'année 1. Chaque année, sa population ${up ? 'augmente' : 'diminue'} de ${t} %. On note ${U('u', V('n'))} la population l'année ${V('n')}. Calculer la population l'année ${n}. ${ARR[0]}`,
    rnd(p * 10 * q ** (n - 1), 0),
    `${up ? 'Hausse' : 'Baisse'} de ${t} % : on multiplie par ${nf(q)} chaque année. C'est une suite géométrique de raison ${nf(q)}.<br>${U('u', n)} = ${nf(p * 10)} × ${nf(q)}<sup>${n - 1}</sup> ≈ ${nf(p * 10 * q ** (n - 1), 0)} habitants.`,
    { round: 0, unit: 'habitants' }
  );
};
G.geo_reco = (l?: any) => {
  const k: any = R(0, 2),
    u1: any = R(2, 9);
  let t: any, rep: any;
  if (k === 0) {
    const r: any = R(2, 7);
    t = [0, 1, 2, 3].map((i?: any) => u1 + i * r);
    rep = 'arithmétique';
  } else if (k === 1) {
    const q: any = l === 1 ? 2 : pick([2, 3, 0.5]);
    t = [0, 1, 2, 3].map((i?: any) => rnd(u1 * 4 * q ** i, 3));
    rep = 'géométrique';
  } else {
    t = [u1, u1 + 2, u1 + 5, u1 + 9];
    rep = 'ni arithmétique ni géométrique';
  }
  const ex: any =
    k === 0
      ? `On ajoute toujours ${nf(t[1] - t[0])} : la suite est arithmétique.`
      : k === 1
        ? `On multiplie toujours par ${nf(t[1] / t[0])} : la suite est géométrique.`
        : `Les écarts (2 ; 3 ; 4) ne sont pas constants et les quotients non plus : la suite n'est ni arithmétique ni géométrique.`;
  return qcm(
    `Les premiers termes d'une suite sont : ${t.map((x?: any) => nf(x)).join(' ; ')}. Cette suite semble…`,
    rep,
    ['arithmétique', 'géométrique', 'ni arithmétique ni géométrique'],
    ex
  );
};
G.expo = (l?: any) => {
  if (l === 1) {
    const q: any = alea() < 0.5 ? R(101, 300) / 100 : R(10, 99) / 100;
    return qcm(
      `La fonction ${V('f')}(${V('x')}) = ${nf(q)}<sup>${V('x')}</sup> est-elle croissante ou décroissante ?`,
      q > 1 ? 'croissante' : 'décroissante',
      [q > 1 ? 'décroissante' : 'croissante', 'constante'],
      `La base ${nf(q)} est ${q > 1 ? 'supérieure' : 'comprise entre 0 et'} ${q > 1 ? 'à 1' : '1'} : la fonction est ${q > 1 ? 'croissante' : 'décroissante'}.`
    );
  }
  const q: any = pick([1.05, 1.2, 0.9, 1.5, 0.8, 2]),
    x: any = l === 2 ? R(2, 6) : pick([0.5, 1.5, 2.5, 3.5]),
    k: any = l === 3 ? pick([100, 500, 2000]) : 1;
  const v: any = k * q ** x;
  return num(
    `Calculer ${k > 1 ? nf(k) + ' × ' : ''}${nf(q)}<sup>${nf(x)}</sup>. ${ARR[2]}`,
    rnd(v, 2),
    `${k > 1 ? nf(k) + ' × ' : ''}${nf(q)}<sup>${nf(x)}</sup> ≈ ${nf(v, 2)}.`,
    { round: 2 }
  );
};
G.logdec = (l?: any) => {
  if (l === 1) {
    const n: any = R(-5, 9);
    return num(
      `Calculer log(${n >= 0 ? nf(10 ** n) : nf(10 ** n)}).`,
      n,
      `${nf(10 ** n)} = ${sup(10, nf(n))}, et log(${sup(10, V('n'))}) = ${V('n')}. Donc log(${nf(10 ** n)}) = ${nf(n)}.`
    );
  }
  if (l === 2) {
    const a: any = pick([R(2, 99), R(11, 99) * 10, R(2, 9) / 10, R(11, 99) / 10]);
    return num(`Calculer log(${nf(a)}). ${ARR[2]}`, rnd(Math.log10(a), 2), `log(${nf(a)}) ≈ ${nf(Math.log10(a), 2)}.`, { round: 2 });
  }
  const q: any = pick([1.05, 1.1, 2, 1.2, 1.5]),
    a: any = pick([2, 3, 5, 10]);
  return num(
    `Résoudre l'équation ${nf(q)}<sup>${V('x')}</sup> = ${a}. ${ARR[2]}`,
    rnd(Math.log10(a) / Math.log10(q), 2),
    `${V('x')} = ${FR('log(' + a + ')', 'log(' + nf(q) + ')')} ≈ ${nf(Math.log10(a) / Math.log10(q), 2)}.`,
    { round: 2 }
  );
};
G.derivee3 = (l?: any) => {
  const a: any = R(1, 4) * pick([1, -1]),
    b: any = R(-6, 6),
    c: any = R(-9, 9),
    d: any = R(-9, 9);
  if (l === 1) {
    const k: any = R(2, 6) * pick([1, -1]);
    return qcm(
      `Quelle est la dérivée de ${V('f')}(${V('x')}) = ${poly([k, 0, 0, d])} ?`,
      `${V('f')}′(${V('x')}) = ${poly([3 * k, 0, 0])}`,
      [`${V('f')}′(${V('x')}) = ${poly([k, 0, 0])}`, `${V('f')}′(${V('x')}) = ${poly([3 * k, 0])}`, `${V('f')}′(${V('x')}) = ${poly([3 * k, 0, 0, d])}`],
      `La dérivée de ${V('x')}<sup>3</sup> est 3${V('x')}<sup>2</sup>, celle d'une constante est 0.<br>${V('f')}′(${V('x')}) = ${nf(k)} × 3${V('x')}<sup>2</sup> = ${poly([3 * k, 0, 0])}.`
    );
  }
  if (l === 2)
    return qcm(
      `Quelle est la dérivée de ${V('f')}(${V('x')}) = ${poly([a, b, c, d])} ?`,
      `${V('f')}′(${V('x')}) = ${poly([3 * a, 2 * b, c])}`,
      [
        `${V('f')}′(${V('x')}) = ${poly([3 * a, 2 * b, c, d])}`,
        `${V('f')}′(${V('x')}) = ${poly([a, b, c])}`,
        `${V('f')}′(${V('x')}) = ${poly([3 * a, b, c])}`,
        `${V('f')}′(${V('x')}) = ${poly([3 * a, 2 * b, 0])}`
      ],
      `(${V('x')}<sup>3</sup>)′ = 3${V('x')}<sup>2</sup> ; (${V('x')}<sup>2</sup>)′ = 2${V('x')} ; (${V('x')})′ = 1 ; une constante a pour dérivée 0.<br>${V('f')}′(${V('x')}) = ${poly([3 * a, 2 * b, c])}.`
    );
  const x: any = R(-3, 3);
  return num(
    `Soit ${V('f')}(${V('x')}) = ${poly([a, b, c, d])}. Calculer ${V('f')}′(${nf(x)}).`,
    3 * a * x * x + 2 * b * x + c,
    `${V('f')}′(${V('x')}) = ${poly([3 * a, 2 * b, c])}.<br>${V('f')}′(${nf(x)}) = ${nf(3 * a)} × ${P(x)}<sup>2</sup> ${2 * b ? signed(2 * b).trim() + ' × ' + P(x) : ''} ${c ? signed(c).trim() : ''} = ${nf(3 * a * x * x + 2 * b * x + c)}.`
  );
};
export function arbreFig(pa?: any, pba?: any, pbna?: any) {
  const f: any = (x?: any) => (x === null ? '?' : nf(x));
  return `<svg viewBox="0 0 300 170" class="fig" role="img" aria-label="Arbre pondéré">
  <g stroke="#2B2A6B" stroke-width="2" fill="none"><line x1="20" y1="85" x2="120" y2="40"/><line x1="20" y1="85" x2="120" y2="130"/>
  <line x1="140" y1="40" x2="240" y2="15"/><line x1="140" y1="40" x2="240" y2="62"/><line x1="140" y1="130" x2="240" y2="108"/><line x1="140" y1="130" x2="240" y2="155"/></g>
  <g font-size="15" font-weight="700" fill="#2B2A6B"><text x="122" y="45">A</text><text x="122" y="135">A\u0305</text><text x="244" y="20">B</text><text x="244" y="67">B\u0305</text><text x="244" y="113">B</text><text x="244" y="160">B\u0305</text></g>
  <g font-size="13" fill="#5B4BDB" font-weight="700"><text x="40" y="52">${f(pa)}</text><text x="40" y="128">${pa === null ? '' : nf(1 - pa)}</text>
  <text x="170" y="20">${f(pba)}</text><text x="170" y="65">${pba === null ? '' : nf(1 - pba)}</text><text x="170" y="111">${f(pbna)}</text><text x="170" y="157">${pbna === null ? '' : nf(1 - pbna)}</text></g></svg>`;
}
G.arbre = (l?: any) => {
  const pa: any = R(2, 8) / 10,
    pba: any = R(1, 9) / 10,
    pbna: any = R(1, 9) / 10;
  if (l === 1)
    return num(
      `D'après l'arbre, calculer P(A ∩ B).`,
      rnd(pa * pba, 4),
      `On multiplie les probabilités le long du chemin A puis B : ${nf(pa)} × ${nf(pba)} = ${nf(pa * pba)}.`,
      { fig: arbreFig(pa, pba, pbna) }
    );
  if (l === 2)
    return num(
      `D'après l'arbre, calculer P(B).`,
      rnd(pa * pba + (1 - pa) * pbna, 4),
      `Deux chemins mènent à B :<br>P(A ∩ B) = ${nf(pa)} × ${nf(pba)} = ${nf(pa * pba)} ;<br>P(A\u0305 ∩ B) = ${nf(1 - pa)} × ${nf(pbna)} = ${nf((1 - pa) * pbna)}.<br>P(B) = ${nf(pa * pba)} + ${nf((1 - pa) * pbna)} = ${nf(pa * pba + (1 - pa) * pbna)}.`,
      { fig: arbreFig(pa, pba, pbna) }
    );
  const pab: any = rnd(pa * pba, 4);
  return num(
    `On sait que P(A) = ${nf(pa)} et P(A ∩ B) = ${nf(pab)}. Calculer P<sub>A</sub>(B), la probabilité de B sachant A.`,
    pba,
    `P<sub>A</sub>(B) = ${FR('P(A ∩ B)', 'P(A)')} = ${FR(nf(pab), nf(pa))} = ${nf(pba)}.`
  );
};
G.interets = (l?: any) => {
  const C: any = pick([1000, 1500, 2000, 5000, 800, 3000]),
    t: any = pick([1, 1.5, 2, 2.5, 3, 4]),
    n: any = R(2, 10);
  if (l === 1)
    return num(
      `Un capital de ${eur(C)} est placé à ${nf(t)} % d'intérêts simples par an. Calculer les intérêts obtenus en ${n} ans.`,
      rnd(((C * t) / 100) * n, 2),
      `Intérêts d'une année : ${nf(C)} × ${nf(t / 100)} = ${money((C * t) / 100)} €.<br>Sur ${n} ans : ${money((C * t) / 100)} × ${n} = ${money(((C * t) / 100) * n)} €.`,
      { unit: '€' }
    );
  if (l === 2)
    return num(
      `Un capital de ${eur(C)} est placé à ${nf(t)} % d'intérêts composés par an. Calculer le capital acquis au bout de ${n} ans. ${ARR[2]}`,
      rnd(C * (1 + t / 100) ** n, 2),
      `Chaque année, le capital est multiplié par ${nf(1 + t / 100)}.<br>Capital acquis : ${nf(C)} × ${nf(1 + t / 100)}<sup>${n}</sup> ≈ ${nf(C * (1 + t / 100) ** n, 2)} €.`,
      { unit: '€', round: 2 }
    );
  const [m_, mot]: any = pick([
      [2, 'doublé'],
      [3, 'triplé'],
      [1.5, 'augmenté de moitié']
    ]),
    t3: any = R(2, 16) / 2,
    N: any = Math.ceil(Math.log(m_) / Math.log(1 + t3 / 100));
  return num(
    `Un capital est placé à ${nf(t3)} % d'intérêts composés par an. Au bout de combien d'années entières aura-t-il au moins ${mot} ?`,
    N,
    `On cherche le plus petit entier ${V('n')} tel que ${nf(1 + t3 / 100)}<sup>${V('n')}</sup> ≥ ${nf(m_)}.<br>${V('n')} ≥ ${FR('log(' + nf(m_) + ')', 'log(' + nf(1 + t3 / 100) + ')')} ≈ ${nf(Math.log(m_) / Math.log(1 + t3 / 100), 2)}, donc ${V('n')} = ${N} ans.`,
    { unit: 'ans' }
  );
};
G.ajustement = (l?: any) => {
  const a: any = pick([1.5, 2, 2.5, 3.2, -1.5, 4, 0.8]),
    b: any = pick([10, 12.5, 20, 35, 48]);
  const eq: any = `${V('y')} = ${nf(a)}${V('x')} + ${nf(b)}`;
  if (l < 3) {
    const x: any = l === 1 ? R(2, 10) : R(11, 30);
    return num(
      `Un ajustement affine d'une série donne la droite d'équation ${eq}. Estimer la valeur de ${V('y')} pour ${V('x')} = ${x}.`,
      rnd(a * x + b, 2),
      `${V('y')} = ${nf(a)} × ${x} + ${nf(b)} = ${nf(a * x + b)}.`
    );
  }
  const x: any = R(5, 25),
    y: any = rnd(a * x + b, 2);
  return num(
    `Un ajustement affine d'une série donne la droite d'équation ${eq}. Pour quelle valeur de ${V('x')} obtient-on ${V('y')} = ${nf(y)} ?`,
    x,
    `${nf(a)}${V('x')} + ${nf(b)} = ${nf(y)}.<br>${nf(a)}${V('x')} = ${nf(y - b)}.<br>${V('x')} = ${nf(y - b)} ÷ ${P(a)} = ${nf(x)}.`
  );
};

/* ----- Défi 1 minute (calcul mental mélangé) ----- */
G.defi = () =>
  pick([
    () => G.tables(R(1, 3)),
    () => G.decimaux(R(1, 2)),
    () => G.rel_add(R(1, 2)),
    () => G.rel_mul(1),
    () => G.pourcent(1),
    () => G.priorites(1),
    () => G.puissances(1)
  ])();

/* =================== PARCOURS =================== */
export const COURSES: any = {
  sixieme: {
    name: 'Sixième',
    short: '6e',
    color: '#7048E8',
    units: [
      {
        t: 'Nombres décimaux',
        ic: '🔢',
        s: [
          ['b_compdec', 'Comparer des décimaux'],
          ['b_droite', 'Droite graduée'],
          ['decimaux', 'Calculer avec des décimaux']
        ]
      },
      {
        t: 'Multiplier et partager',
        ic: '✖️',
        s: [
          ['tables', 'Tables de multiplication'],
          ['n_diveucl', 'Division euclidienne'],
          ['b_vocab', 'Double, moitié, successeur…']
        ]
      },
      {
        t: 'Fractions',
        ic: '🍕',
        s: [
          ['b_fracdec', 'Fractions simples et décimaux'],
          ['frac_quant', "Fraction d'une quantité"]
        ]
      },
      {
        t: 'Longueurs et durées',
        ic: '📏',
        s: [
          ['conversions', "Conversions d'unités"],
          ['b_perim', 'Périmètres'],
          ['n_cercle', "Longueur d'un cercle"],
          ['b_durees', 'Durées']
        ]
      },
      {
        t: 'Figures et solides',
        ic: '📐',
        s: [
          ['b_codage', "Codage d'une figure"],
          ['b_angles', 'Vocabulaire des angles'],
          ['n_symaxe', 'Symétrie axiale'],
          ['b_solides', 'Reconnaître des solides']
        ]
      },
      {
        t: 'Proportionnalité, données et hasard',
        ic: '🎲',
        s: [
          ['propor', 'Situations de proportionnalité'],
          ['b_graph', 'Tableaux et diagrammes'],
          ['n_hasard', 'Découvrir les probabilités']
        ]
      }
    ]
  },
  cinquieme: {
    name: 'Cinquième',
    short: '5e',
    color: '#1098AD',
    units: [
      {
        t: 'Enchaîner des opérations',
        ic: '⚡',
        s: [
          ['priorites', 'Priorités de calcul'],
          ['b_divis', 'Critères de divisibilité'],
          ['b_carres', 'Carrés de 1 à 12']
        ]
      },
      {
        t: 'Nombres relatifs et repérage',
        ic: '🌡️',
        s: [
          ['rel_add', 'Additionner des relatifs'],
          ['b_repere', 'Repère du plan']
        ]
      },
      {
        t: 'Fractions',
        ic: '🍕',
        s: [
          ['frac_simpl', 'Simplifier une fraction'],
          ['frac_add', 'Additionner des fractions'],
          ['b_ecritures', "Plusieurs écritures d'un nombre"]
        ]
      },
      {
        t: 'Calcul littéral et programmes',
        ic: '🔤',
        s: [
          ['substitution', 'Remplacer une lettre'],
          ['b_prog', 'Programmes de calcul'],
          ['b_instr', 'Déplacements et tracés']
        ]
      },
      {
        t: 'Angles, triangles et quadrilatères',
        ic: '📐',
        s: [
          ['b_somang', "Angles d'un triangle"],
          ['n_parall', 'Angles et droites parallèles'],
          ['n_parallelo', 'Parallélogrammes'],
          ['b_transfo', 'Symétries et translation']
        ]
      },
      {
        t: 'Aires et volumes',
        ic: '📦',
        s: [
          ['aires', 'Périmètres et aires'],
          ['volumes', 'Volumes'],
          ['b_convav', "Unités d'aire et de volume"]
        ]
      },
      {
        t: 'Proportionnalité',
        ic: '⚖️',
        s: [
          ['b_recprop', 'Reconnaître la proportionnalité'],
          ['pourcent', 'Pourcentages']
        ]
      },
      {
        t: 'Statistiques et probabilités',
        ic: '📊',
        s: [
          ['moyenne', 'Moyenne et étendue'],
          ['frequence', 'Fréquences'],
          ['probas', 'Probabilités']
        ]
      }
    ]
  },
  quatrieme: {
    name: 'Quatrième',
    short: '4e',
    color: '#E8590C',
    units: [
      {
        t: 'Nombres relatifs et fractions',
        ic: '➗',
        s: [
          ['rel_mul', 'Multiplier des relatifs'],
          ['n_fracmul', 'Multiplier et diviser des fractions']
        ]
      },
      {
        t: 'Puissances',
        ic: '🚀',
        s: [
          ['puissances', 'Puissances'],
          ['b_scien', 'Notation scientifique']
        ]
      },
      {
        t: 'Calcul littéral et équations',
        ic: '🔤',
        s: [
          ['reduire', 'Réduire une expression'],
          ['developper', 'Développer'],
          ['equations', 'Équations']
        ]
      },
      {
        t: 'Triangle rectangle',
        ic: '📐',
        s: [
          ['pythagore', 'Théorème de Pythagore'],
          ['b_cos', "Cosinus d'un angle"]
        ]
      },
      {
        t: 'Vitesses, ratios et volumes',
        ic: '⚖️',
        s: [
          ['vitesse', 'Vitesse, distance, durée'],
          ['n_ratio', 'Partager selon un ratio'],
          ['n_pyram', "Volume d'une pyramide et d'un cône"]
        ]
      },
      {
        t: 'Statistiques',
        ic: '📊',
        s: [
          ['mediane', 'Médiane'],
          ['moy_pond', "Moyenne d'un tableau"]
        ]
      }
    ]
  },
  troisieme: {
    name: 'Troisième',
    short: '3e',
    color: '#C2255C',
    units: [
      {
        t: 'Nombres premiers et évolutions',
        ic: '🔢',
        s: [
          ['n_premiers', 'Décomposer en facteurs premiers'],
          ['coef_mult', 'Coefficient multiplicateur'],
          ['evolution', "Taux d'évolution"]
        ]
      },
      {
        t: 'Calcul littéral et équations',
        ic: '🔤',
        s: [
          ['n_dbl', 'Double distributivité'],
          ['n_nul', 'Équation produit nul']
        ]
      },
      {
        t: 'Fonctions',
        ic: '📈',
        s: [
          ['b_fgraph', 'Lire une courbe'],
          ['fonctions', 'Image et antécédent'],
          ['n_lin', 'Fonctions linéaires'],
          ['affine_coef', 'Fonctions affines']
        ]
      },
      {
        t: 'Thalès, trigonométrie, agrandissement',
        ic: '📐',
        s: [
          ['b_thales', 'Théorème de Thalès'],
          ['trigo', 'Trigonométrie'],
          ['n_agr', 'Agrandir et réduire']
        ]
      },
      { t: 'Probabilités', ic: '🎲', s: [['n_deux', 'Expériences à deux épreuves']] }
    ]
  },
  seconde: {
    name: 'Seconde bac pro',
    short: '2de',
    color: '#0B8F6B',
    units: [
      {
        t: 'Automatismes',
        ic: '⚡',
        s: [
          ['priorites', 'Priorités de calcul'],
          ['frac_quant', "Fraction d'une quantité"],
          ['puissances', 'Puissances de 10'],
          ['conversions', "Conversions d'unités"]
        ]
      },
      {
        t: 'Proportionnalité et pourcentages',
        ic: '💶',
        s: [
          ['propor', 'Proportionnalité'],
          ['coef_mult', 'Coefficient multiplicateur'],
          ['tva', 'Prix HT et TTC'],
          ['evolution', "Taux d'évolution"]
        ]
      },
      {
        t: 'Équations et fonctions',
        ic: '📈',
        s: [
          ['equations', 'Équations du premier degré'],
          ['fonctions', 'Image et antécédent'],
          ['affine_coef', 'Fonctions affines'],
          ['fct_sens', 'Sens de variation']
        ]
      },
      {
        t: 'Statistiques et probabilités',
        ic: '📊',
        s: [
          ['moy_pond', "Moyenne d'un tableau"],
          ['mediane', 'Médiane'],
          ['frequence', 'Fréquences'],
          ['probas', 'Probabilités']
        ]
      },
      {
        t: 'Géométrie',
        ic: '📐',
        s: [
          ['pythagore', 'Théorème de Pythagore'],
          ['aires', 'Périmètres et aires'],
          ['volumes', 'Volumes']
        ]
      }
    ]
  },
  premiere: {
    name: 'Première bac pro',
    short: '1re',
    color: '#D9480F',
    units: [
      {
        t: 'Suites arithmétiques',
        ic: '🪜',
        s: [
          ['suite_suiv', 'Terme suivant et raison'],
          ['suite_terme', 'Calculer un terme'],
          ['suite_raison', 'Retrouver la raison ou le rang'],
          ['suite_somme', 'Somme de termes']
        ]
      },
      {
        t: 'Fonctions et dérivation',
        ic: '📈',
        s: [
          ['poly_image', 'Image par un polynôme'],
          ['derivee2', 'Dérivée'],
          ['extremum', 'Maximum et minimum']
        ]
      },
      {
        t: 'Calculs commerciaux',
        ic: '💶',
        s: [
          ['coef_mult', 'Coefficient multiplicateur'],
          ['evol_succ', 'Évolutions successives'],
          ['tva', 'Prix HT et TTC']
        ]
      },
      {
        t: 'Probabilités et statistiques',
        ic: '🎲',
        s: [
          ['proba_union', 'Calculs de probabilités'],
          ['point_moyen', 'Point moyen']
        ]
      },
      {
        t: 'Géométrie',
        ic: '📐',
        s: [
          ['trigo', 'Trigonométrie'],
          ['vecteurs', 'Vecteurs']
        ]
      }
    ]
  },
  terminale: {
    name: 'Terminale bac pro',
    short: 'Tle',
    color: '#C2255C',
    units: [
      {
        t: 'Suites géométriques',
        ic: '🌱',
        s: [
          ['geo_reco', 'Reconnaître une suite'],
          ['geo_suiv', 'Terme suivant et raison'],
          ['geo_terme', 'Calculer un terme']
        ]
      },
      {
        t: 'Exponentielles et logarithme',
        ic: '🚀',
        s: [
          ['expo', 'Fonctions exponentielles'],
          ['logdec', 'Logarithme décimal']
        ]
      },
      { t: 'Dérivation', ic: '📈', s: [['derivee3', "Dérivée d'un polynôme de degré 3"]] },
      {
        t: 'Probabilités et finances',
        ic: '🌳',
        s: [
          ['arbre', 'Arbres pondérés'],
          ['interets', 'Intérêts simples et composés'],
          ['ajustement', 'Ajustement affine']
        ]
      }
    ]
  }
};

// dans les corrections, un quotient s'écrit avec une barre de fraction
for (const id in G)
  if (!['tables', 'decimaux', 'priorites', 'rel_mul', 'defi'].includes(id)) {
    const g: any = G[id];
    G[id] = (l?: any) => {
      const q: any = g(l),
        fr_: any = (t?: any) => t.replace(/\(?(−?\d[\d\u202f,]*)\)? ÷ \(?(−?\d[\d\u202f,]*)\)?/g, (m?: any, a?: any, b?: any) => FR(a, b));
      q.expl = fr_(q.expl);
      q.q = fr_(q.q);
      return q;
    };
  }
