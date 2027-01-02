/* Contenu migré depuis Maths en série (src/brevet.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { pick, PRENOMS, R, num, FR, nf, qcm, rnd, shuffle, money, gcd, sup, V, poly, triFig, serie, liste, COURSES, G } from './content';
import {
  some,
  match,
  M,
  row,
  order,
  lines,
  check,
  vf,
  frac,
  droite,
  place,
  tab,
  repere,
  CODE,
  codeFig,
  svg,
  tx,
  angFig,
  croixFig,
  triAng,
  isoFig,
  SOL,
  solFig,
  transFig,
  RAC,
  thalesFig,
  pg,
  sq,
  INK,
  ln,
  ORA,
  barres,
  camembert
} from './figures';
/* ===== Parcours Brevet : 42 automatismes de la liste officielle (octobre 2025) =====
   F[id] = liste de formes de questions ; chaque forme reçoit le niveau (1 à 3). */
export const F: any = {};
export const DEC: any = [
  [1, 2, 0.5],
  [1, 4, 0.25],
  [3, 4, 0.75],
  [3, 2, 1.5],
  [5, 2, 2.5],
  [1, 10, 0.1],
  [7, 10, 0.7],
  [4, 2, 2],
  [7, 1, 7],
  [100, 100, 1],
  [1, 5, 0.2],
  [2, 5, 0.4]
];
export const pr: any = () => pick(PRENOMS);
export const nz: any = (a?: any, b?: any) => {
  let x: any;
  do x = R(a, b);
  while (!x);
  return x;
};

/* ---------- Nombres ---------- */
F.b_fracdec = [
  (l?: any) => {
    const [n, d, x]: any = pick(DEC);
    return num(`Écrire ${FR(n, d)} sous forme décimale.`, x, `${FR(n, d)} = ${nf(x)}`);
  },
  (l?: any) => {
    const [n, d, x]: any = pick(DEC.slice(0, 7));
    return qcm(
      `Quelle fraction est égale à ${nf(x)} ?`,
      FR(n, d),
      some(
        DEC.slice(0, 7).filter((e?: any) => e[2] !== x),
        3
      ).map((e?: any) => FR(e[0], e[1])),
      `${FR(n, d)} = ${nf(x)}`
    );
  },
  (l?: any) => {
    const s: any = some(DEC, 4);
    return match(
      'Associer chaque fraction à son écriture décimale.',
      s.map((e?: any) => [FR(e[0], e[1]), nf(e[2])]),
      s.map((e?: any) => `${FR(e[0], e[1])} = ${nf(e[2])}`).join('<br>')
    );
  },
  (l?: any) => {
    const s: any = some(DEC, 3);
    return M(
      'Compléter les égalités.',
      (f?: any) => row(...s.map((e?: any) => `${FR(e[0], e[1])} = ${f(e[2])}`)),
      s.map((e?: any) => `${FR(e[0], e[1])} = ${nf(e[2])}`).join('<br>')
    );
  },
  (l?: any) => {
    const s: any = some(DEC.slice(0, 8), 4).sort((a?: any, b?: any) => a[2] - b[2]);
    return order(
      'Ranger ces fractions de la plus petite à la plus grande.',
      s.map((e?: any) => FR(e[0], e[1])),
      'On passe par les écritures décimales :<br>' + s.map((e?: any) => `${FR(e[0], e[1])} = ${nf(e[2])}`).join('<br>')
    );
  },
  (l?: any) => {
    const [n, d, x]: any = pick([
        [1, 2, 1.2],
        [1, 4, 1.4],
        [3, 4, 3.4],
        [5, 2, 5.2],
        [1, 10, 1.1]
      ]),
      v: any = n / d;
    return qcm(
      `${pr()} écrit : ${FR(n, d)} = ${nf(x)}. Quelle est la bonne écriture décimale de ${FR(n, d)} ?`,
      nf(v),
      [nf(x), nf(d / n), nf(v * 10)],
      `La barre de fraction est une division : ${FR(n, d)} = ${nf(v)}`
    );
  }
];
export const ECR: any = [
  [0.2, 2, 1, 5],
  [0.4, 4, 2, 5],
  [1.6, 16, 8, 5],
  [1.8, 18, 9, 5],
  [2.2, 22, 11, 5],
  [2.4, 24, 12, 5],
  [3.5, 35, 7, 2],
  [1.2, 12, 6, 5],
  [1.5, 15, 3, 2],
  [0.6, 6, 3, 5],
  [0.8, 8, 4, 5],
  [1.4, 14, 7, 5],
  [0.5, 5, 1, 2],
  [2.5, 25, 5, 2]
];
F.b_ecritures = [
  (l?: any) => {
    const [x, t, n, d]: any = pick(ECR);
    return M(
      `Compléter les différentes écritures de ${nf(x)}.`,
      (f?: any) => row(`${nf(x)} = ${FR(f(t, { w: 3 }), 10)}`, `${nf(x)} = ${FR(f(t * 10, { w: 4 }), 100)}`, `${nf(x)} = ${f(rnd(x * 100))} %`),
      lines(`${nf(x)} = ${FR(t, 10)}`, `${nf(x)} = ${FR(t * 10, 100)}`, `${nf(x)} = ${nf(x * 100)} %`)
    );
  },
  (l?: any) => {
    const [x, t, n, d]: any = pick(ECR),
      y: any = ECR.find((e?: any) => e[0] !== x)!;
    return check(
      `Cocher toutes les écritures égales à ${nf(x)}.`,
      [FR(t, 10), FR(n, d), nf(x * 100) + ' %'],
      [FR(y[2], y[3]) === FR(n, d) ? FR(1, 3) : FR(d, n), nf(x * 10) + ' %', FR(10, t)].filter(
        (c?: any, i?: any, a?: any) => c !== FR(n, d) && a.indexOf(c) === i
      ),
      `${nf(x)} = ${FR(t, 10)} = ${FR(n, d)} = ${nf(x * 100)} %`
    );
  },
  (l?: any) => {
    const p: any = pick([5, 12, 25, 40, 75, 3, 110, 150]);
    return M(
      'Compléter.',
      (f?: any) => row(`${p} % = ${FR(f(p, { w: 4 }), 100)}`, `${p} % = ${f(p / 100)} en écriture décimale`),
      `${p} % = ${FR(p, 100)} = ${nf(p / 100)}`
    );
  },
  (l?: any) => {
    const e: any = R(1, 4),
      [n, d, x]: any = pick([
        [1, 5, 0.2],
        [1, 2, 0.5],
        [1, 4, 0.25],
        [3, 4, 0.75]
      ]);
    return num(`Écrire ${e} + ${FR(n, d)} sous forme décimale.`, e + x, `${FR(n, d)} = ${nf(x)}<br>${e} + ${nf(x)} = ${nf(e + x)}`);
  },
  (l?: any) => {
    const s: any = some(
      [
        [0.05, 5],
        [0.5, 50],
        [1.2, 120],
        [0.25, 25],
        [0.03, 3],
        [0.3, 30],
        [1.5, 150]
      ],
      4
    );
    return match(
      'Associer chaque nombre au pourcentage qui lui est égal.',
      s.map((e?: any) => [nf(e[0]), e[1] + ' %']),
      s.map((e?: any) => `${nf(e[0])} = ${FR(e[1], 100)} = ${e[1]} %`).join('<br>')
    );
  },
  (l?: any) => {
    const [n, d, x, i]: any = pick([
      [6, 5, 0.2, 1],
      [7, 4, 0.75, 1],
      [5, 2, 0.5, 2],
      [9, 4, 0.25, 2],
      [7, 2, 0.5, 3]
    ]);
    return M(
      'Compléter la décomposition.',
      (f?: any) => row(`${FR(n, d)} = ${f(i)} + ${FR(f(n - i * d, { w: 3 }), d)}`),
      `${FR(n, d)} = ${FR(i * d, d)} + ${FR(n - i * d, d)} = ${i} + ${FR(n - i * d, d)}`
    );
  }
];
F.b_compdec = [
  (l?: any) => {
    const e: any = R(1, 9),
      s: any = shuffle([rnd(e + 0.5, 2), rnd(e + 0.05, 2), rnd(e + 0.45, 2), rnd(e + 0.54, 2)]).sort((a?: any, b?: any) => a - b);
    return order(
      "Ranger ces nombres dans l'ordre croissant.",
      s.map((x?: any) => nf(x)),
      `On écrit deux chiffres après la virgule pour comparer :<br>${s.map((x?: any) => nf(x, 2)).join(' &lt; ')}`
    );
  },
  (l?: any) => {
    const s: any = [...new Set([-R(6, 9) - 0.5, -R(2, 5) - 0.2, -R(0, 1) - 0.7, R(1, 4) + 0.3])].sort((a?: any, b?: any) => a - b);
    return order(
      'Ranger ces températures de la plus froide à la plus chaude.',
      s.map((x?: any) => nf(x) + ' °C'),
      `Plus un nombre négatif est loin de 0, plus il est petit :<br>${s.map((x?: any) => nf(x)).join(' &lt; ')}`
    );
  },
  (l?: any) => {
    const e: any = R(2, 9),
      a: any = rnd(e + 0.8, 1),
      b: any = rnd(e + R(11, 75) / 100, 2);
    return qcm(
      `Quel est le plus grand nombre ?`,
      nf(a),
      [nf(b), nf(rnd(e + 0.08, 2)), nf(rnd(e + 0.099, 3))],
      `On écrit le même nombre de chiffres après la virgule : ${nf(a, 2)} &gt; ${nf(b, 2)}`
    );
  },
  (l?: any) => {
    const a: any = R(2, 9),
      b: any = a + R(1, 5),
      v: any = alea() < 0.5;
    return vf(
      `Vrai ou faux ? ${v ? `−${b} < −${a}` : `−${a} < −${b}`}`.replace('<', '&lt;'),
      v,
      `Sur une droite graduée, −${b} est à gauche de −${a}, donc −${b} &lt; −${a}.`
    );
  },
  (l?: any) => {
    const a: any = R(1, 8),
      d: any = R(1, 8),
      x: any = rnd(a + d / 10, 1);
    return M(
      'Compléter avec le nombre qui a un seul chiffre après la virgule.',
      (f?: any) => row(`${nf(x)} &lt; ${f(rnd(x + 0.1, 1))} &lt; ${nf(rnd(x + 0.2, 1))}`),
      `Entre ${nf(x)} et ${nf(x + 0.2)}, il y a ${nf(x + 0.1)}.`
    );
  },
  (l?: any) => {
    const pairs: any = [0, 1, 2].map(() => {
      const e: any = nz(-6, 8),
        a: any = rnd(e + R(1, 9) / 10, 1);
      let b: any;
      do b = rnd(e + R(11, 98) / 100, 2);
      while (b === a);
      return [a, b];
    });
    return M(
      'Choisir le bon signe entre les deux nombres.',
      (f?: any) => row(...pairs.map(([a, b]: any) => `${nf(a)} ${f.s(a < b ? '<' : '>', ['<', '>'], 1)} ${nf(b)}`)),
      pairs.map(([a, b]: any) => `${nf(a, 2)} ${a < b ? '&lt;' : '&gt;'} ${nf(b, 2)}`).join('<br>')
    );
  }
];
F.b_calcdec = [
  (l?: any) => {
    const a: any = R(11, 89) / 10,
      b: any = R(11, 59) / 10;
    return num(`Calculer ${nf(a)} + ${nf(b)}.`, rnd(a + b, 1), `${nf(a)} + ${nf(b)} = ${nf(a + b)}`);
  },
  (l?: any) => {
    const a: any = R(2, 9) + 0.5,
      b: any = pick([10, 20, 50]);
    return num(`Un client paie ${money(a)} € avec un billet de ${b} €. Combien lui rend-on ?`, b - a, `${b} − ${money(a)} = ${money(b - a)} €`, { unit: '€' });
  },
  (l?: any) => {
    const a: any = R(2, 12),
      b: any = R(2, 12),
      c: any = R(2, 9),
      d: any = R(2, 9);
    return M(
      'Calculer.',
      (f?: any) => row(`−${a} + ${b} = ${f(b - a)}`, `${a} − ${a + c} = ${f(-c)}`, `−${c} × ${d} = ${f(-c * d)}`),
      lines(`−${a} + ${b} = ${nf(b - a)}`, `${a} − ${a + c} = −${c}`, `−${c} × ${d} = −${c * d}`)
    );
  },
  (l?: any) => {
    const m: any = -R(1, 8),
      n: any = R(2, 9);
    return num(
      `Le matin, il fait ${nf(m)} °C. La température monte de ${n} °C. Quelle est la nouvelle température ?`,
      m + n,
      `${nf(m)} + ${n} = ${nf(m + n)} °C`,
      { unit: '°C' }
    );
  },
  (l?: any) => {
    const a: any = R(2, 9),
      b: any = R(2, 9);
    return qcm(
      `Quel est le résultat de ${nf(a / 10)} × ${nf(b / 10)} ?`,
      nf((a * b) / 100),
      [nf((a * b) / 10), nf(a * b), nf((a + b) / 10)].filter((x?: any) => x !== nf((a * b) / 100)),
      `${a} × ${b} = ${a * b}<br>On multiplie des dixièmes par des dixièmes, on obtient des centièmes : ${nf((a * b) / 100)}`
    );
  },
  (l?: any) => {
    const s: any = some(
      [
        [1.5, 4, 6],
        [2.5, 4, 10],
        [0.5, 18, 9],
        [0.25, 8, 2],
        [1.2, 10, 12],
        [0.1, 70, 7],
        [0.75, 4, 3]
      ],
      4
    );
    return match(
      'Associer chaque calcul à son résultat.',
      s.map((e?: any) => [`${nf(e[0])} × ${e[1]}`, nf(e[2])]),
      s.map((e?: any) => `${nf(e[0])} × ${e[1]} = ${nf(e[2])}`).join('<br>')
    );
  },
  (l?: any) => {
    const a: any = R(2, 9),
      b: any = R(2, 6),
      c: any = R(2, 6);
    return qcm(
      `${pr()} calcule ${a} + ${b} × ${c} et trouve ${(a + b) * c}. Quelle erreur a été commise ?`,
      "L'addition a été faite avant la multiplication.",
      ['La multiplication est fausse.', "Il n'y a pas d'erreur."],
      `La multiplication est prioritaire :<br>${b} × ${c} = ${b * c}<br>${a} + ${b * c} = ${a + b * c}`
    );
  }
];
export const FS: any = [
  [1, 2],
  [1, 3],
  [2, 3],
  [3, 4],
  [2, 5],
  [3, 5],
  [5, 6],
  [4, 7]
];
F.b_fraccomp = [
  (l?: any) => {
    const [n, d]: any = pick(FS),
      k: any = R(2, l === 1 ? 5 : 10);
    return frac(
      `Simplifier la fraction ${FR(n * k, d * k)} pour obtenir une fraction irréductible.`,
      n,
      d,
      `On divise le numérateur et le dénominateur par ${k} :<br>${FR(n * k, d * k)} = ${FR(n + ' × ' + k, d + ' × ' + k)} = ${FR(n, d)}`
    );
  },
  (l?: any) => {
    const [n, d]: any = pick(FS),
      k: any = R(2, 9);
    return M(
      'Compléter pour que les deux fractions soient égales.',
      (f?: any) => row(`${FR(n, d)} = ${FR(f(n * k, { w: 3 }), d * k)}`),
      `${d} × ${k} = ${d * k}, donc on multiplie aussi ${n} par ${k} : ${n} × ${k} = ${n * k}.`
    );
  },
  (l?: any) => {
    const d: any = pick([5, 7, 8, 9, 11]),
      s: any = some([1, 2, 3, 4, 6, 10, 12], 4).sort((a?: any, b?: any) => a - b);
    return order(
      "Ranger ces fractions dans l'ordre croissant.",
      s.map((n?: any) => FR(n, d)),
      `Les dénominateurs sont égaux, on compare les numérateurs :<br>${s.join(' &lt; ')}`
    );
  },
  (l?: any) => {
    const [n, d]: any = pick([
        [1, 2],
        [1, 3],
        [3, 4],
        [2, 5],
        [5, 6]
      ]),
      k: any = pick([2, 3]),
      up: any = alea() < 0.5,
      m: any = n * k + (up ? 1 : -1);
    return M(
      'Choisir le bon signe.',
      (f?: any) => row(`${FR(n, d)} ${f.s(up ? '<' : '>', ['<', '>'], 1)} ${FR(m, d * k)}`),
      `${FR(n, d)} = ${FR(n * k, d * k)}<br>On compare ${n * k} et ${m}.`
    );
  },
  (l?: any) => {
    const s: any = [
      [7, 5],
      [3, 8],
      [9, 9],
      [11, 4],
      [2, 3],
      [6, 7],
      [5, 5]
    ];
    const k: any = pick([
      ['plus grandes que 1', (a?: any) => a[0] > a[1], 'Une fraction est plus grande que 1 quand son numérateur est plus grand que son dénominateur.'],
      ['plus petites que 1', (a?: any) => a[0] < a[1], 'Une fraction est plus petite que 1 quand son numérateur est plus petit que son dénominateur.']
    ]);
    return check(
      `Cocher les fractions ${k[0]}.`,
      s.filter(k[1]).map((a?: any) => FR(...a)),
      some(
        s.filter((a?: any) => !k[1](a)),
        3
      ).map((a?: any) => FR(...a)),
      k[2]
    );
  },
  (l?: any) => {
    const [n, d]: any = pick(FS),
      ks: any = some([2, 3, 4, 5, 10], 2);
    return check(
      `Cocher les fractions égales à ${FR(n, d)}.`,
      ks.map((k?: any) => FR(n * k, d * k)),
      [FR(n + 2, d + 2), FR(d * 2, n * 2), FR(n * 2, d * 3)],
      ks.map((k?: any) => `${FR(n * k, d * k)} = ${FR(n, d)} (on simplifie par ${k})`).join('<br>')
    );
  }
];
F.b_fraccalc = [
  (l?: any) => {
    const d: any = pick([5, 7, 9, 11]),
      a: any = R(1, d - 2),
      c: any = R(1, d - a - 1);
    return frac(
      `Calculer ${FR(a, d)} + ${FR(c, d)}. Simplifier le résultat si possible.`,
      a + c,
      d,
      `Les dénominateurs sont égaux : ${FR(a + ' + ' + c, d)} = ${FR(a + c, d)}`
    );
  },
  (l?: any) => {
    const b: any = pick([2, 3, 4, 5]),
      k: any = pick([2, 3]),
      a: any = R(1, b - 1),
      c: any = R(1, b * k - 1),
      D: any = b * k;
    return M(
      'Compléter le calcul.',
      (f?: any) =>
        row(`${FR(a, b)} + ${FR(c, D)} = ${FR(f(a * k, { w: 3 }), D)} + ${FR(c, D)}`, `${FR(a, b)} + ${FR(c, D)} = ${FR(f(a * k + c, { w: 3 }), D)}`),
      `${FR(a, b)} = ${FR(a * k, D)}<br>${FR(a * k, D)} + ${FR(c, D)} = ${FR(a * k + c, D)}`
    );
  },
  (l?: any) => {
    const [a, b]: any = pick([
        [2, 3],
        [3, 4],
        [1, 5],
        [5, 2],
        [4, 7]
      ]),
      [c, d]: any = pick([
        [5, 7],
        [1, 2],
        [3, 5],
        [7, 3]
      ]),
      g: any = gcd(a * c, b * d);
    return frac(
      `Calculer ${FR(a, b)} × ${FR(c, d)}. Donner une fraction irréductible.`,
      a * c,
      b * d,
      lines(
        `On multiplie les numérateurs entre eux et les dénominateurs entre eux :`,
        `${FR(a + ' × ' + c, b + ' × ' + d)} = ${FR(a * c, b * d)}`,
        g > 1 && `On simplifie par ${g} : ${FR((a * c) / g, (b * d) / g)}`
      )
    );
  },
  (l?: any) => {
    const d: any = pick([3, 4, 5, 8]),
      n: any = R(1, d - 1);
    return frac(
      `${pr()} a mangé ${FR(n, d)} d'une pizza. Quelle fraction de la pizza reste-t-il ?`,
      d - n,
      d,
      `1 − ${FR(n, d)} = ${FR(d, d)} − ${FR(n, d)} = ${FR(d - n, d)}`
    );
  },
  (l?: any) => {
    const b: any = R(2, 5),
      d: any = b + R(1, 3);
    return qcm(
      `${pr()} écrit : ${FR(1, b)} + ${FR(1, d)} = ${FR(2, b + d)}. Que penser de ce calcul ?`,
      "Il est faux : il faut d'abord le même dénominateur.",
      ['Il est juste.', 'Il est faux : il faut multiplier les numérateurs.'],
      `${FR(1, b)} + ${FR(1, d)} = ${FR(d, b * d)} + ${FR(b, b * d)} = ${FR(b + d, b * d)}`
    );
  },
  (l?: any) => {
    const n: any = R(2, 7),
      d: any = pick([3, 5, 7, 9].filter((x?: any) => gcd(x, n) === 1)),
      k: any = R(2, 6);
    return frac(`Calculer ${k} × ${FR(n, d)}. Donner une fraction irréductible.`, k * n, d, `${k} × ${FR(n, d)} = ${FR(k + ' × ' + n, d)} = ${FR(k * n, d)}`);
  }
];
export const TIERS: any = [
  ['la moitié', 2],
  ['le tiers', 3],
  ['le quart', 4],
  ['le cinquième', 5],
  ['le dixième', 10]
];
F.b_fracde = [
  (l?: any) => {
    const [t, d]: any = pick(TIERS),
      k: any = R(2, 12);
    return num(`Calculer ${t} de ${d * k}.`, k, `Prendre ${t}, c'est diviser par ${d} : ${FR(d * k, d)} = ${k}`);
  },
  (l?: any) => {
    const p: any = pick([
        [50, 2, 'la moitié'],
        [25, 4, 'le quart'],
        [10, 10, 'le dixième'],
        [1, 100, 'le centième']
      ]),
      N: any = p[1] === 100 ? R(2, 9) * 100 : p[1] * R(3, 20);
    return num(`Calculer ${p[0]} % de ${N}.`, N / p[1], `${p[0]} %, c'est ${p[2]} : ${FR(N, p[1])} = ${N / p[1]}`);
  },
  (l?: any) => {
    const N: any = R(1, 40) * 20;
    return M(
      `Compléter pour le nombre ${N}.`,
      (f?: any) =>
        row(
          `100 % de ${N} : ${f(N)}`,
          `50 % de ${N} : ${f(N / 2)}`,
          `25 % de ${N} : ${f(N / 4)}`,
          `10 % de ${N} : ${f(N / 10)}`,
          `1 % de ${N} : ${f(N / 100)}`
        ),
      lines(`100 % : ${N}`, `50 % (la moitié) : ${N / 2}`, `25 % (le quart) : ${N / 4}`, `10 % (le dixième) : ${N / 10}`, `1 % (le centième) : ${nf(N / 100)}`)
    );
  },
  (l?: any) => {
    const [n, d]: any = pick([
        [2, 3],
        [3, 4],
        [2, 5],
        [3, 5]
      ]),
      k: any = R(3, 9),
      N: any = d * k;
    return num(
      `Un car contient ${N} places. Les ${FR(n, d)} des places sont occupées. Combien de places sont occupées ?`,
      n * k,
      `${FR(1, d)} de ${N} : ${FR(N, d)} = ${k}<br>${FR(n, d)} de ${N} : ${n} × ${k} = ${n * k}`,
      { unit: 'places' }
    );
  },
  (l?: any) => {
    const N: any = 12 * R(1, 15);
    return match(
      `Associer chaque calcul à son résultat.`,
      [
        [`la moitié de ${N}`, `${N / 2}`],
        [`le tiers de ${N}`, `${N / 3}`],
        [`le quart de ${N}`, `${N / 4}`],
        [`le double de ${N}`, `${N * 2}`]
      ],
      lines(`Moitié : ${FR(N, 2)} = ${N / 2}`, `Tiers : ${FR(N, 3)} = ${N / 3}`, `Quart : ${FR(N, 4)} = ${N / 4}`, `Double : 2 × ${N} = ${N * 2}`)
    );
  },
  (l?: any) => {
    const N: any = 10 * R(3, 50),
      k: any = pick([2, 3, 4, 6, 7, 8]);
    return M(
      `Compléter pour trouver ${k * 10} % de ${N}.`,
      (f?: any) => row(`10 % de ${N} : ${f(N / 10)}`, `${k * 10} % de ${N} : ${k} × ${f(N / 10)} = ${f((k * N) / 10)}`),
      `10 % de ${N} : ${N / 10}<br>${k * 10} % de ${N} : ${k} × ${N / 10} = ${(k * N) / 10}`
    );
  }
];
F.b_scien = [
  (l?: any) => {
    const m: any = R(11, 99) / 10,
      n: any = R(3, 7);
    return M(
      `Écrire ${nf(m * 10 ** n)} en notation scientifique.`,
      (f?: any) => row(`${nf(m * 10 ** n)} = ${f(m)} × 10<sup>${f(n, { w: 2 })}</sup>`),
      `La virgule se place après le premier chiffre non nul : ${nf(m)}<br>On l'a déplacée de ${n} rangs : ${nf(m * 10 ** n)} = ${nf(m)} × ${sup(10, n)}`
    );
  },
  (l?: any) => {
    const m: any = R(11, 99) / 10,
      n: any = R(2, 4);
    return M(
      `Écrire ${nf(m * 10 ** -n)} en notation scientifique.`,
      (f?: any) => row(`${nf(m * 10 ** -n)} = ${f(m)} × 10<sup>${f(-n, { w: 3 })}</sup>`),
      `Le nombre est plus petit que 1, l'exposant est négatif.<br>${nf(m * 10 ** -n)} = ${nf(m)} × ${sup(10, '−' + n)}`
    );
  },
  (l?: any) => {
    const m: any = R(12, 98) / 10,
      n: any = R(3, 6);
    return check(
      'Cocher les nombres écrits en notation scientifique.',
      [`${nf(m)} × ${sup(10, n)}`, `${R(1, 9)} × ${sup(10, '−' + R(2, 5))}`],
      [`${nf(m * 10)} × ${sup(10, n - 1)}`, `${nf(m / 10)} × ${sup(10, n + 1)}`],
      'En notation scientifique, le premier nombre est compris entre 1 et 10 (10 non compris).'
    );
  },
  (l?: any) => {
    const m: any = R(11, 99) / 10,
      n: any = R(2, 5);
    return num(
      `Écrire ${nf(m)} × ${sup(10, n)} sous forme décimale.`,
      rnd(m * 10 ** n),
      `On déplace la virgule de ${n} rangs vers la droite : ${nf(m * 10 ** n)}`
    );
  },
  (l?: any) => {
    const s: any = shuffle([
      [`3,2 × ${sup(10, 4)}`, '32\u202f000'],
      [`3,2 × ${sup(10, 2)}`, '320'],
      [`3,2 × ${sup(10, '−1')}`, '0,32'],
      [`3,2 × ${sup(10, '−3')}`, '0,0032']
    ]);
    return match('Associer les écritures égales.', s, s.map((a?: any) => a.join(' = ')).join('<br>'));
  },
  (l?: any) => {
    const [t, v, m, n]: any = pick([
      ["La distance entre la Terre et la Lune est d'environ 384\u202f000 km.", 384000, 3.84, 5],
      ["La population de la France est d'environ 68\u202f000\u202f000 d'habitants.", 68e6, 6.8, 7],
      ["La vitesse de la lumière est d'environ 300\u202f000 km/s.", 3e5, 3, 5]
    ]);
    return qcm(
      `${t} Quelle est la notation scientifique de ce nombre ?`,
      `${nf(m)} × ${sup(10, n)}`,
      [`${nf(m)} × ${sup(10, n + 1)}`, `${nf(m * 10)} × ${sup(10, n - 1)}`, `${nf(m)} × ${sup(10, '−' + n)}`],
      `${nf(v)} = ${nf(m)} × ${sup(10, n)}`
    );
  }
];
F.b_carres = [
  (l?: any) => {
    const a: any = R(2, 12);
    return num(`Calculer ${sup(a, 2)}.`, a * a, `${sup(a, 2)} = ${a} × ${a} = ${a * a}`);
  },
  (l?: any) => {
    const a: any = R(3, 12);
    return num(`Quel nombre positif a pour carré ${a * a} ?`, a, `${a} × ${a} = ${a * a}`);
  },
  (l?: any) => {
    const s: any = some([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 4);
    return match(
      'Associer chaque carré à sa valeur.',
      s.map((a?: any) => [sup(a, 2), String(a * a)]),
      s.map((a?: any) => `${sup(a, 2)} = ${a} × ${a} = ${a * a}`).join('<br>')
    );
  },
  (l?: any) =>
    check(
      "Cocher les nombres qui sont le carré d'un nombre entier.",
      some([4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144], 3).map(String),
      some([12, 20, 40, 50, 72, 90, 110], 3).map(String),
      'Carrés à connaître : 1 ; 4 ; 9 ; 16 ; 25 ; 36 ; 49 ; 64 ; 81 ; 100 ; 121 ; 144.'
    ),
  (l?: any) => {
    const a: any = R(3, 12);
    return qcm(
      `${pr()} écrit : ${sup(a, 2)} = ${2 * a}. Quelle est la bonne valeur ?`,
      String(a * a),
      [String(2 * a), String(a * a + a), String(a + 2)],
      `Le carré n'est pas le double : ${sup(a, 2)} = ${a} × ${a} = ${a * a}`
    );
  },
  (l?: any) => {
    const a: any = R(3, 11);
    return num(`Un carré a une aire de ${a * a} cm². Quelle est la longueur de son côté ?`, a, `${a} × ${a} = ${a * a}, donc le côté mesure ${a} cm.`, {
      unit: 'cm'
    });
  },
  (l?: any) => {
    const a: any = R(4, 7),
      b: any = R(2, a - 1);
    return M(
      'Calculer.',
      (f?: any) => row(`${sup(a, 2)} + ${sup(b, 2)} = ${f(a * a)} + ${f(b * b)} = ${f(a * a + b * b)}`),
      `${sup(a, 2)} = ${a * a}<br>${sup(b, 2)} = ${b * b}<br>${a * a} + ${b * b} = ${a * a + b * b}`
    );
  }
];
export const sumd: any = (n?: any) =>
  String(n)
    .split('')
    .reduce((a?: any, b?: any) => a + +b, 0);
F.b_divis = [
  (l?: any) => {
    const d: any = pick([2, 3, 5, 9]);
    const g: any = [],
      b: any = [];
    while (g.length < 2 || b.length < 3) {
      const n: any = R(31, 999);
      if (g.includes(String(n)) || b.includes(String(n))) continue;
      if (n % d === 0 && g.length < 2) g.push(String(n));
      else if (n % d && b.length < 3) b.push(String(n));
    }
    return check(
      `Cocher les nombres divisibles par ${d}.`,
      g,
      b,
      (
        {
          2: 'Un nombre divisible par 2 se termine par 0, 2, 4, 6 ou 8.',
          5: 'Un nombre divisible par 5 se termine par 0 ou 5.',
          3: 'La somme des chiffres doit être divisible par 3.',
          9: 'La somme des chiffres doit être divisible par 9.'
        } as any
      )[d] +
        '<br>' +
        (d === 3 || d === 9 ? g.map((n?: any) => `${n} : ${n.split('').join(' + ')} = ${sumd(n)}`).join('<br>') : `Réponses : ${g.join(' et ')}.`)
    );
  },
  (l?: any) => {
    const n: any = R(101, 999),
      yn: any = (d?: any) => (n % d ? 'non' : 'oui');
    return M(
      `Le nombre ${n} est-il divisible par 2, 3, 5 et 9 ?`,
      (f?: any) => row(...[2, 3, 5, 9].map((d?: any) => `par ${d} : ${f.s(yn(d), ['oui', 'non'], 1)}`)),
      `Dernier chiffre : ${n % 10}<br>Somme des chiffres : ${String(n).split('').join(' + ')} = ${sumd(n)}<br>` +
        [2, 3, 5, 9].map((d?: any) => `par ${d} : ${yn(d)}`).join(' ; ')
    );
  },
  (l?: any) => {
    const a: any = R(1, 8),
      b: any = R(0, 9),
      d: any = 9,
      s: any = a + b,
      c: any = (9 - (s % 9)) % 9;
    return s % 9 === 0
      ? F.b_divis[2](l)
      : M(
          `Trouver le chiffre qui rend ce nombre divisible par ${d}.`,
          (f?: any) => row(`${a} ${b} ${f(c, { w: 2 })}`),
          `${a} + ${b} = ${s}<br>${s} + ${c} = ${s + c}, qui est divisible par 9.`
        );
  },
  (l?: any) => {
    const n: any = R(12, 40),
      k: any = pick([3, 5]),
      v: any = n % k === 0;
    return vf(
      `Vrai ou faux ? ${n} élèves peuvent former des équipes de ${k} sans que personne ne reste seul.`,
      v,
      v ? `${n} = ${k} × ${n / k}` : `${n} n'est pas divisible par ${k} : ${n} = ${k} × ${Math.floor(n / k)} + ${n % k}`
    );
  },
  (l?: any) => {
    const k: any = pick([
        [2, 5, 'à la fois par 2 et par 5', 10],
        [3, 5, 'à la fois par 3 et par 5', 15],
        [2, 3, 'à la fois par 2 et par 3', 6]
      ]),
      n: any = k[3] * R(5, 30),
      bad: any = [];
    while (bad.length < 3) {
      const m: any = R(30, 400);
      if (m % k[3] && (m % k[0] === 0 || m % k[1] === 0) && !bad.includes(String(m))) bad.push(String(m));
    }
    return qcm(`Quel nombre est divisible ${k[2]} ?`, String(n), bad, `${n} = ${k[0]} × ${n / k[0]}<br>${n} = ${k[1]} × ${n / k[1]}`);
  }
];
F.b_droite = [
  (l?: any) => {
    const [st, n]: any = pick([
        [0.1, 10],
        [0.2, 10],
        [0.5, 8],
        [0.25, 8]
      ]),
      a: any = R(0, 5),
      i: any = R(1, n - 1),
      lab: any = [0, Math.round(1 / st), n].filter((x?: any, k?: any, t?: any) => x <= n && t.indexOf(x) === k),
      j: any = lab.includes(i) ? i + 1 : i,
      d: any = droite({ a, n, step: st, lab, pts: [[j, 'A']] });
    return num(
      "Lire l'abscisse du point A.",
      rnd(a + j * st, 2),
      `Entre ${nf(a)} et ${nf(a + 1)}, il y a ${1 / st} intervalles, donc une graduation vaut ${nf(st)}.<br>Abscisse de A : ${nf(a + j * st)}`,
      { fig: d.html }
    );
  },
  (l?: any) => {
    const st: any = pick([1, 2, 5]),
      n: any = 10,
      i: any = R(1, 9),
      a: any = -st * R(3, 6),
      z: any = -a / st,
      lab: any = [0, z, 10].filter((x?: any, k?: any, t?: any) => t.indexOf(x) === k),
      j: any = lab.includes(i) ? i - 1 || 2 : i,
      d: any = droite({ a, n, step: st, lab, pts: [[j, 'B']] });
    return num("Lire l'abscisse du point B.", a + j * st, `Une graduation vaut ${st}.<br>Abscisse de B : ${nf(a + j * st)}`, { fig: d.html });
  },
  (l?: any) => {
    const st: any = pick([0.1, 0.2, 0.5]),
      n: any = 10,
      a: any = R(-1, 4),
      i: any = R(1, 9),
      d: any = droite({ a, n, step: st, lab: [0, Math.round(1 / st)].filter((x?: any) => x <= n) });
    return place(`Placer le point M d'abscisse ${nf(a + i * st)}.`, d, [rnd(a + i * st, 3)], `Une graduation vaut ${nf(st)}.`);
  },
  (l?: any) => {
    const d: any = pick([2, 3, 4, 5]),
      i: any = R(1, 2 * d - 1),
      j: any = i === d ? i + 1 : i,
      D: any = droite({ a: 0, n: 2 * d, step: 1 / d, lab: [0, d, 2 * d], pts: [[j, 'C']] });
    return frac(
      "Lire l'abscisse du point C sous la forme d'une fraction irréductible.",
      j,
      d,
      `L'unité est partagée en ${d} parts égales, une graduation vaut ${FR(1, d)}.<br>Abscisse de C : ${FR(j, d)}${gcd(j, d) > 1 ? ' = ' + FR(j / gcd(j, d), d / gcd(j, d)) : ''}`,
      { fig: D.html }
    );
  },
  (l?: any) => {
    const d: any = pick([4, 5]),
      i: any = R(1, 2 * d - 1),
      D: any = droite({ a: 0, n: 2 * d, step: 1 / d, lab: [0, d, 2 * d] });
    return place(
      `Placer le point E d'abscisse ${FR(i, d)}.`,
      D,
      [rnd(i / d, 3)],
      `L'unité est partagée en ${d} parts égales : on compte ${i} graduation${i > 1 ? 's' : ''} à partir de 0.`
    );
  }
];

/* ---------- Calcul littéral et programmes ---------- */
export const N_: any = V('n');
F.b_vocab = [
  (l?: any) => {
    const n: any = R(5, 40) * 2;
    return M(
      `Compléter pour le nombre ${n}.`,
      (f?: any) => row(`son double : ${f(2 * n)}`, `sa moitié : ${f(n / 2)}`, `son prédécesseur : ${f(n - 1)}`, `son successeur : ${f(n + 1)}`),
      lines(`Double : 2 × ${n} = ${2 * n}`, `Moitié : ${FR(n, 2)} = ${n / 2}`, `Prédécesseur : ${n} − 1 = ${n - 1}`, `Successeur : ${n} + 1 = ${n + 1}`)
    );
  },
  (l?: any) =>
    match(
      `${N_} désigne un nombre entier. Associer chaque phrase à son expression.`,
      some(
        [
          ['le double de n', `2${N_}`],
          ['le triple de n', `3${N_}`],
          ['la moitié de n', FR(N_, 2)],
          ['le carré de n', `${N_}<sup>2</sup>`],
          ['le successeur de n', `${N_} + 1`],
          ['le prédécesseur de n', `${N_} − 1`]
        ],
        4
      ).map((p?: any) => [p[0].replace(/ n$/, ' ' + N_), p[1]]),
      lines(`Double : 2${N_} ; triple : 3${N_} ; moitié : ${FR(N_, 2)}`, `Carré : ${N_}<sup>2</sup> ; successeur : ${N_} + 1 ; prédécesseur : ${N_} − 1`)
    ),
  (l?: any) => {
    const T: any = [
        ['le double', `2${N_}`],
        ['le carré', `${N_}<sup>2</sup>`],
        ['le successeur', `${N_} + 1`],
        ['la moitié', FR(N_, 2)],
        ['le triple', `3${N_}`]
      ],
      k: any = pick(T);
    return qcm(
      `Le nombre ${N_} est un entier. Quelle expression désigne ${k[0]} de ${N_} ?`,
      k[1],
      some(
        T.filter((x?: any) => x !== k),
        3
      ).map((x?: any) => x[1]),
      T.map((x?: any) => `${x[0]} : ${x[1]}`).join('<br>')
    );
  },
  (l?: any) => {
    const a: any = R(4, 12);
    return M(
      `Compléter pour le nombre ${a}.`,
      (f?: any) => row(`son double : ${f(2 * a)}`, `son carré : ${f(a * a)}`, `son triple : ${f(3 * a)}`),
      `Double : 2 × ${a} = ${2 * a}<br>Carré : ${a} × ${a} = ${a * a}<br>Triple : 3 × ${a} = ${3 * a}`
    );
  },
  (l?: any) => {
    const x: any = R(4, 30);
    return num(`Le double d'un nombre est ${2 * x}. Quel est ce nombre ?`, x, `${FR(2 * x, 2)} = ${x}`);
  },
  (l?: any) => {
    const a: any = R(3, 20);
    return qcm(
      `${pr()} a ${a} ans. Quelle expression donne le double de son âge, augmenté de 5 ?`,
      `2 × ${a} + 5`,
      [`2 × (${a} + 5)`, `${a}<sup>2</sup> + 5`, `${a} + 2 + 5`],
      `Double : 2 × ${a}<br>Augmenté de 5 : 2 × ${a} + 5`
    );
  }
];
F.b_simpl = [
  (l?: any) => {
    const a: any = R(2, 9),
      b: any = R(2, 9),
      k: any = pick(['x', 'y', 'a']);
    return M(
      'Compléter.',
      (f?: any) => row(`${a}${V(k)} + ${b}${V(k)} = ${f(a + b)}${V(k)}`, `${a + b}${V(k)} − ${b}${V(k)} = ${f(a)}${V(k)}`),
      `On compte les ${V(k)} : ${a} + ${b} = ${a + b}<br>${a + b} − ${b} = ${a}`
    );
  },
  (l?: any) => {
    const a: any = R(3, 9),
      b: any = R(1, 9),
      c: any = R(1, a - 1),
      d: any = R(1, 9);
    return M(
      `Réduire ${a}${V('x')} + ${b} − ${c}${V('x')} + ${d}.`,
      (f?: any) => row(`${a}${V('x')} − ${c}${V('x')} = ${f(a - c)}${V('x')}`, `${b} + ${d} = ${f(b + d)}`, `Résultat : ${f(a - c)}${V('x')} + ${f(b + d)}`),
      `On regroupe les ${V('x')} ensemble et les nombres ensemble : ${poly([a - c, b + d])}`
    );
  },
  (l?: any) => {
    const a: any = R(3, 9),
      b: any = R(2, 9);
    return match(
      'Associer chaque expression à sa forme simplifiée.',
      [
        [`${a} × ${V('x')}`, `${a}${V('x')}`],
        [`${V('x')} × ${V('x')}`, `${V('x')}<sup>2</sup>`],
        [`${V('x')} + ${V('x')}`, `2${V('x')}`],
        [`${b} × ${a} × ${V('x')}`, `${a * b}${V('x')}`]
      ].filter((p?: any, i?: any, t?: any) => t.findIndex((q?: any) => q[1] === p[1]) === i),
      lines(
        `${a} × ${V('x')} = ${a}${V('x')}`,
        `${V('x')} × ${V('x')} = ${V('x')}<sup>2</sup>`,
        `${V('x')} + ${V('x')} = 2${V('x')}`,
        `${b} × ${a} × ${V('x')} = ${a * b}${V('x')}`
      )
    );
  },
  (l?: any) => {
    const a: any = R(2, 8),
      b: any = R(2, 9);
    return qcm(
      `${pr()} écrit : ${a}${V('x')} + ${b} = ${a + b}${V('x')}. Que penser de cette égalité ?`,
      `Elle est fausse : on ne peut pas réduire ${a}${V('x')} + ${b}.`,
      ['Elle est juste.', `Elle est fausse : le résultat est ${a * b}${V('x')}.`],
      `${a}${V('x')} et ${b} ne sont pas de la même famille : on n'ajoute pas des ${V('x')} et des nombres seuls.`
    );
  },
  (l?: any) => {
    const a: any = R(2, 6),
      b: any = R(2, 9);
    return num(
      `Compléter le nombre manquant : ${a}${V('x')} × ${b} = …${V('x')}`,
      a * b,
      `${a} × ${b} = ${a * b}, donc ${a}${V('x')} × ${b} = ${a * b}${V('x')}`
    );
  },
  (l?: any) => {
    const a: any = R(2, 7),
      b: any = a + R(1, 5);
    return qcm(
      `Un rectangle a pour longueur ${b}${V('x')} et pour largeur ${a}${V('x')}. Quelle expression donne son périmètre ?`,
      `${2 * (a + b)}${V('x')}`,
      [`${a + b}${V('x')}`, `${a * b}${V('x')}<sup>2</sup>`, `${2 * b + a}${V('x')}`],
      `2 × (${b}${V('x')} + ${a}${V('x')}) = 2 × ${a + b}${V('x')} = ${2 * (a + b)}${V('x')}`
    );
  }
];
F.b_valeur = [
  (l?: any) => {
    const a: any = R(2, 9),
      b: any = R(1, 12),
      x: any = R(2, 9);
    return M(
      `Calculer ${a}${V('x')} + ${b} pour ${V('x')} = ${x}.`,
      (f?: any) => row(`${a} × ${f(x)} + ${b} = ${f(a * x)} + ${b} = ${f(a * x + b)}`),
      `${a} × ${x} + ${b} = ${a * x} + ${b} = ${a * x + b}`
    );
  },
  (l?: any) => {
    const x: any = -R(1, 6),
      a: any = R(2, 6),
      b: any = R(1, 9);
    return num(`Calculer ${a}${V('x')} + ${b} pour ${V('x')} = ${nf(x)}.`, a * x + b, `${a} × (${nf(x)}) + ${b} = ${nf(a * x)} + ${b} = ${nf(a * x + b)}`);
  },
  (l?: any) => {
    const x: any = R(2, 6),
      b: any = R(1, 9);
    return num(`Calculer ${V('x')}<sup>2</sup> + ${b} pour ${V('x')} = ${x}.`, x * x + b, `${sup(x, 2)} + ${b} = ${x * x} + ${b} = ${x * x + b}`);
  },
  (l?: any) => {
    const a: any = R(2, 5),
      b: any = R(1, 8);
    return M(
      `Compléter le tableau de valeurs de l'expression ${a}${V('x')} − ${b}.`,
      (f?: any) =>
        tab([
          [V('x'), 1, 2, 5, 10],
          [`${a}${V('x')} − ${b}`, f(a - b, { w: 3 }), f(2 * a - b, { w: 3 }), f(5 * a - b, { w: 3 }), f(10 * a - b, { w: 3 })]
        ]),
      [1, 2, 5, 10].map((x?: any) => `${a} × ${x} − ${b} = ${nf(a * x - b)}`).join('<br>')
    );
  },
  (l?: any) => {
    const x: any = R(3, 10),
      k: any = R(2, 5);
    return qcm(
      `Combien vaut ${k}${V('x')}<sup>2</sup> pour ${V('x')} = ${x} ?`,
      String(k * x * x),
      [String(k * k * x * x), String(2 * k * x), String(k * x + 2)],
      `Le carré ne porte que sur ${V('x')} :<br>${sup(x, 2)} = ${x * x}<br>${k} × ${x * x} = ${k * x * x}`
    );
  },
  (l?: any) => {
    const p: any = R(3, 8),
      k: any = R(5, 15),
      n: any = R(2, 9);
    return num(
      `Une salle de jeux fait payer ${k} € l'entrée, puis ${p} € par partie. Le prix en euros de ${V('n')} parties est ${p}${V('n')} + ${k}. Combien coûtent ${n} parties ?`,
      p * n + k,
      `${p} × ${n} + ${k} = ${p * n} + ${k} = ${p * n + k} €`,
      { unit: '€' }
    );
  }
];
F.b_devfact = [
  (l?: any) => {
    const k: any = R(2, 9),
      a: any = R(1, 9);
    return M(
      `Développer ${k}(${V('x')} + ${a}).`,
      (f?: any) => row(`${k} × ${V('x')} + ${k} × ${f(a)} = ${f(k)}${V('x')} + ${f(k * a)}`),
      `${k} × ${V('x')} + ${k} × ${a} = ${k}${V('x')} + ${k * a}`
    );
  },
  (l?: any) => {
    const k: any = R(2, 9),
      a: any = R(2, 9);
    return M(
      `Factoriser ${k}${V('x')} + ${k * a}.`,
      (f?: any) => row(`${k} × ${V('x')} + ${k} × ${f(a)} = ${f(k)}(${V('x')} + ${f(a)})`),
      `Le facteur commun est ${k} :<br>${k}${V('x')} + ${k * a} = ${k} × ${V('x')} + ${k} × ${a} = ${k}(${V('x')} + ${a})`
    );
  },
  (l?: any) => {
    const k: any = R(2, 6),
      a: any = R(2, 9);
    return match(
      'Associer chaque expression factorisée à sa forme développée.',
      [
        [`${k}(${V('x')} + ${a})`, `${k}${V('x')} + ${k * a}`],
        [`${k}(${V('x')} − ${a})`, `${k}${V('x')} − ${k * a}`],
        [`${V('x')}(${V('x')} + ${a})`, `${V('x')}<sup>2</sup> + ${a}${V('x')}`],
        [`${k}(2${V('x')} + ${a})`, `${2 * k}${V('x')} + ${k * a}`]
      ],
      `On multiplie chaque terme de la parenthèse par le facteur placé devant.`
    );
  },
  (l?: any) => {
    const k: any = R(2, 7),
      a: any = R(2, 9);
    return qcm(
      `${pr()} développe ${k}(${V('x')} + ${a}) et trouve ${k}${V('x')} + ${a}. Quel est le bon résultat ?`,
      `${k}${V('x')} + ${k * a}`,
      [`${k}${V('x')} + ${a}`, `${k * a}${V('x')}`, `${k}${V('x')} + ${k + a}`],
      `Le nombre ${k} multiplie aussi ${a} : ${k} × ${a} = ${k * a}`
    );
  },
  (l?: any) => {
    const k: any = pick([7, 8, 6, 9]),
      a: any = R(3, 9);
    return num(
      `Calculer astucieusement ${k} × ${a} + ${10 - k} × ${a}.`,
      10 * a,
      `${a} est un facteur commun :<br>(${k} + ${10 - k}) × ${a} = 10 × ${a} = ${10 * a}`
    );
  },
  (l?: any) => {
    const k: any = R(2, 6),
      a: any = R(2, 8);
    return qcm(
      `Quelle est la forme factorisée de ${k}${V('x')} − ${k * a} ?`,
      `${k}(${V('x')} − ${a})`,
      [`${k}(${V('x')} − ${k * a})`, `${V('x')}(${k} − ${a})`, `${k}(${V('x')} + ${a})`],
      `${k}${V('x')} − ${k * a} = ${k} × ${V('x')} − ${k} × ${a} = ${k}(${V('x')} − ${a})`
    );
  }
];
F.b_equa = [
  (l?: any) => {
    const a: any = R(2, 15),
      x: any = R(1, 15);
    return num(`Résoudre l'équation ${V('x')} + ${a} = ${x + a}.`, x, `${V('x')} = ${x + a} − ${a}<br>${V('x')} = ${x}`, { pre: V('x') + ' =' });
  },
  (l?: any) => {
    const a: any = R(2, 9),
      x: any = R(2, 12);
    return num(`Résoudre l'équation ${a}${V('x')} = ${a * x}.`, x, `${V('x')} = ${FR(a * x, a)}<br>${V('x')} = ${x}`, { pre: V('x') + ' =' });
  },
  (l?: any) => {
    const a: any = R(2, 9),
      b: any = R(1, 12),
      x: any = R(1, 9),
      c: any = a * x + b;
    return M(
      `Résoudre l'équation ${a}${V('x')} + ${b} = ${c}.`,
      (f?: any) => row(`${a}${V('x')} = ${c} − ${f(b)}`, `${a}${V('x')} = ${f(a * x)}`, `${V('x')} = ${f(x)}`),
      `${a}${V('x')} = ${c} − ${b}<br>${a}${V('x')} = ${a * x}<br>${V('x')} = ${FR(a * x, a)} = ${x}`
    );
  },
  (l?: any) => {
    const a: any = R(2, 6),
      b: any = R(1, 9),
      x: any = R(2, 8),
      v: any = alea() < 0.5,
      t: any = v ? x : x + 1;
    return vf(
      `Vrai ou faux ? Le nombre ${t} est solution de l'équation ${a}${V('x')} − ${b} = ${nf(a * x - b)}.`,
      v,
      `On remplace ${V('x')} par ${t} : ${a} × ${t} − ${b} = ${nf(a * t - b)}<br>${v ? "L'égalité est vérifiée." : `On devrait trouver ${nf(a * x - b)}.`}`
    );
  },
  (l?: any) => {
    const p: any = R(2, 6),
      k: any = R(3, 12),
      n: any = R(3, 9);
    return qcm(
      `${pr()} achète ${V('x')} stylos à ${p} € et un cahier à ${k} €. Le total est de ${p * n + k} €. Quelle équation traduit cette situation ?`,
      `${p}${V('x')} + ${k} = ${p * n + k}`,
      [`${k}${V('x')} + ${p} = ${p * n + k}`, `${p + k}${V('x')} = ${p * n + k}`, `${p}${V('x')} = ${p * n + k} + ${k}`],
      `Prix des stylos : ${p}${V('x')}<br>Prix total : ${p}${V('x')} + ${k}`
    );
  },
  (l?: any) => {
    const s: any = some(
      [
        [`${V('x')} + 5 = 12`, 7],
        [`3${V('x')} = 12`, 4],
        [`${V('x')} − 4 = 6`, 10],
        [`2${V('x')} + 1 = 7`, 3],
        [`5${V('x')} = −10`, -2],
        [`${V('x')} + 8 = 3`, -5]
      ],
      4
    );
    return match(
      'Associer chaque équation à sa solution.',
      s.map((e?: any) => [e[0], nf(e[1])]),
      s.map((e?: any) => `${e[0]} donne ${V('x')} = ${nf(e[1])}`).join('<br>')
    );
  },
  (l?: any) => {
    const x: any = -R(1, 8),
      a: any = R(2, 5),
      b: any = R(1, 9);
    return num(
      `Résoudre l'équation ${a}${V('x')} + ${b} = ${nf(a * x + b)}.`,
      x,
      `${a}${V('x')} = ${nf(a * x + b)} − ${b}<br>${a}${V('x')} = ${nf(a * x)}<br>${V('x')} = ${nf(x)}`,
      { pre: V('x') + ' =' }
    );
  }
];
export const progBox: any = (s?: any) => `<div class="prog">${s.map((x?: any) => `<div>${x}</div>`).join('')}</div>`;
F.b_prog = [
  (l?: any) => {
    const a: any = R(2, 6),
      b: any = R(1, 9),
      n: any = R(2, 9);
    return M(
      `Appliquer ce programme au nombre ${n}.${progBox(['Choisir un nombre', `Multiplier par ${a}`, `Ajouter ${b}`])}`,
      (f?: any) => row(`${n} × ${a} = ${f(n * a)}`, `Résultat final : ${f(n * a + b)}`),
      `${n} × ${a} = ${n * a}<br>${n * a} + ${b} = ${n * a + b}`
    );
  },
  (l?: any) => {
    const a: any = R(2, 5),
      b: any = R(1, 9);
    return qcm(
      `On choisit le nombre ${V('x')} au départ. Quelle expression obtient-on ?${progBox(['Choisir un nombre', `Ajouter ${b}`, `Multiplier le résultat par ${a}`])}`,
      `${a}(${V('x')} + ${b})`,
      [`${a}${V('x')} + ${b}`, `${V('x')} + ${a * b}`, `${V('x')} + ${a + b}`],
      `Après l'addition : ${V('x')} + ${b}<br>On multiplie toute la somme : ${a}(${V('x')} + ${b})`
    );
  },
  (l?: any) => {
    const a: any = R(2, 6),
      b: any = R(1, 9),
      n: any = R(2, 9);
    return num(
      `Le résultat obtenu est ${nf(n * a - b)}. Quel nombre a été choisi au départ ?${progBox(['Choisir un nombre', `Multiplier par ${a}`, `Soustraire ${b}`])}`,
      n,
      `On remonte le programme :<br>${nf(n * a - b)} + ${b} = ${n * a}<br>${FR(n * a, a)} = ${n}`
    );
  },
  (l?: any) => {
    const n: any = R(2, 7),
      b: any = R(1, 6);
    return num(
      `Appliquer ce programme au nombre ${n}.${progBox(['Choisir un nombre', 'Calculer son carré', `Soustraire ${b}`])}`,
      n * n - b,
      `${sup(n, 2)} = ${n * n}<br>${n * n} − ${b} = ${nf(n * n - b)}`
    );
  },
  (l?: any) => {
    const n: any = R(2, 6),
      a: any = R(2, 5),
      b: any = R(2, 9);
    return M(
      `Un script contient ces instructions. Donner la valeur de la variable ${V('x')} après chaque étape.${progBox([`mettre ${V('x')} à ${n}`, `mettre ${V('x')} à ${V('x')} × ${a}`, `ajouter ${b} à ${V('x')}`])}`,
      (f?: any) => row(`Après la 1<sup>re</sup> instruction : ${f(n)}`, `Après la 2<sup>e</sup> : ${f(n * a)}`, `Après la 3<sup>e</sup> : ${f(n * a + b)}`),
      `${n}<br>${n} × ${a} = ${n * a}<br>${n * a} + ${b} = ${n * a + b}`
    );
  }
];
F.b_instr = [
  (l?: any) => {
    const [t, n, a]: any = pick([
        ['un carré', 4, 90],
        ['un triangle équilatéral', 3, 120],
        ['un hexagone régulier', 6, 60]
      ]),
      c: any = pick([50, 80, 100]);
    return qcm(
      `Quelle figure ce script trace-t-il ?${progBox([`répéter ${n} fois :`, `&emsp;avancer de ${c} pas`, `&emsp;tourner à droite de ${a} degrés`])}`,
      t,
      ['un carré', 'un triangle équilatéral', 'un hexagone régulier', 'un cercle'].filter((x?: any) => x !== t),
      `Le script trace ${n} côtés de même longueur, avec le même angle à chaque fois.`
    );
  },
  (l?: any) => {
    const n: any = R(4, 6),
      c: any = pick([20, 30, 50]);
    return num(
      `Quelle est la longueur totale du tracé, en pas ?${progBox([`répéter ${n} fois :`, `&emsp;avancer de ${c} pas`, `&emsp;tourner de ${360 / n} degrés`])}`,
      n * c,
      `${n} × ${c} = ${n * c} pas`,
      { unit: 'pas' }
    );
  },
  (l?: any) => {
    const a: any = R(2, 5),
      b: any = R(1, 4),
      c: any = R(1, a - 1 || 1);
    return M(
      `Un robot part de la case (0 ; 0). Chaque déplacement est d'une case. Donner ses coordonnées à la fin.${progBox([`aller ${a} fois à droite`, `aller ${b} fois vers le haut`, `aller ${c} fois à gauche`])}`,
      (f?: any) => row(`( ${f(a - c, { w: 3 })} ; ${f(b, { w: 3 })} )`),
      `Abscisse : ${a} − ${c} = ${a - c}<br>Ordonnée : ${b}`
    );
  },
  (l?: any) => {
    const [n, a, t]: any = pick([
      [4, 90, 'carré'],
      [3, 120, 'triangle équilatéral'],
      [6, 60, 'hexagone régulier'],
      [5, 72, 'pentagone régulier']
    ]);
    return M(
      `Compléter le script pour tracer un ${t}.`,
      (f?: any) => progBox([`répéter ${f(n, { w: 3 })} fois :`, '&emsp;avancer de 50 pas', `&emsp;tourner à droite de ${f(a, { w: 4 })} degrés`]),
      `Il y a ${n} côtés.<br>Angle de rotation : ${FR(360, n)} = ${a}°`
    );
  },
  (l?: any) => {
    const T: any = ['Tracer un segment [AB].', 'Placer le milieu I de [AB].', 'Tracer la perpendiculaire à [AB] passant par I.'];
    return qcm(
      `Quelle droite obtient-on en suivant ces instructions ?${progBox(T)}`,
      'la médiatrice de [AB]',
      ['une parallèle à [AB]', 'une diagonale', "la bissectrice d'un angle"],
      'La droite perpendiculaire à un segment en son milieu est sa médiatrice.'
    );
  }
];

/* ---------- Espace et géométrie ---------- */
export const REP: any = { x0: -5, x1: 5, y0: -4, y1: 4 };
F.b_repere = [
  (l?: any) => {
    const x: any = nz(-4, 4),
      y: any = nz(-3, 3);
    return M(
      'Lire les coordonnées du point A.',
      (f?: any) => row(`A ( ${f(x, { w: 3 })} ; ${f(y, { w: 3 })} )`),
      `On lit d'abord l'abscisse sur l'axe horizontal : ${nf(x)}<br>On lit ensuite l'ordonnée sur l'axe vertical : ${nf(y)}`,
      { fig: repere({ ...REP, pts: [[x, y, 'A']] }).html }
    );
  },
  (l?: any) => {
    const x: any = nz(-4, 4),
      y: any = nz(-3, 3);
    return place(
      `Placer le point B(${nf(x)} ; ${nf(y)}).`,
      repere(REP),
      [x, y],
      `On se déplace de ${nf(Math.abs(x))} vers la ${x > 0 ? 'droite' : 'gauche'}, puis de ${nf(Math.abs(y))} vers le ${y > 0 ? 'haut' : 'bas'}.`
    );
  },
  (l?: any) => {
    let x: any, y: any;
    do {
      x = nz(-4, 4);
      y = nz(-3, 3);
    } while (Math.abs(x) === Math.abs(y));
    return qcm(
      'Quelles sont les coordonnées du point C ?',
      `(${nf(x)} ; ${nf(y)})`,
      [`(${nf(y)} ; ${nf(x)})`, `(${nf(-x)} ; ${nf(y)})`, `(${nf(x)} ; ${nf(-y)})`],
      `L'abscisse se lit en premier : ${nf(x)}. L'ordonnée se lit en second : ${nf(y)}.`,
      { fig: repere({ ...REP, pts: [[x, y, 'C']] }).html }
    );
  },
  (l?: any) => {
    const y: any = nz(-3, 3),
      z: any = alea() < 0.5;
    return place(
      `Placer le point D(${z ? '0' : nf(y)} ; ${z ? nf(y) : '0'}).`,
      repere(REP),
      z ? [0, y] : [y, 0],
      z ? "L'abscisse est 0 : le point est sur l'axe vertical." : "L'ordonnée est 0 : le point est sur l'axe horizontal."
    );
  },
  (l?: any) => {
    const P1: any = [
        [-3, 2],
        [2, 3],
        [3, -2],
        [-2, -3]
      ].map((p?: any) => p.map((v?: any) => v + (alea() < 0.3 ? Math.sign(v) * -1 : 0))),
      n: any = ['E', 'F', 'G', 'H'];
    return match(
      'Associer chaque point à ses coordonnées.',
      P1.map((p?: any, i?: any) => [n[i], `(${nf(p[0])} ; ${nf(p[1])})`]),
      P1.map((p?: any, i?: any) => `${n[i]}(${nf(p[0])} ; ${nf(p[1])})`).join('<br>'),
      { fig: repere({ ...REP, pts: P1.map((p?: any, i?: any) => [...p, n[i]]) }).html }
    );
  },
  (l?: any) => {
    const a: any = nz(-3, 2),
      b: any = nz(-2, 2),
      s: any = pick([1, 2]);
    return M(
      `Lire les coordonnées des deux points.`,
      (f?: any) => row(`K ( ${f(a, { w: 3 })} ; ${f(b, { w: 3 })} )`, `L ( ${f(a + s, { w: 3 })} ; ${f(b - 1, { w: 3 })} )`),
      `K(${nf(a)} ; ${nf(b)})<br>L(${nf(a + s)} ; ${nf(b - 1)})`,
      {
        fig: repere({
          ...REP,
          pts: [
            [a, b, 'K'],
            [a + s, b - 1, 'L']
          ]
        }).html
      }
    );
  }
];
F.b_codage = [
  (l?: any) => {
    const k: any = pick(Object.keys(CODE)),
      g: any = CODE[k];
    return qcm(
      'Que représente cette figure codée ?',
      g[0],
      some(
        Object.values(CODE)
          .map((x?: any) => x[0])
          .filter((x?: any) => x !== g[0]),
        3
      ),
      g[2],
      { fig: codeFig(k) }
    );
  },
  (l?: any) => {
    const k: any = pick(['isocele', 'equilateral', 'rectangle_t']),
      g: any = CODE[k];
    return qcm(
      'Quelle est la nature de ce triangle ?',
      g[0].replace('un triangle ', ''),
      ['isocèle', 'équilatéral', 'rectangle', 'quelconque'].filter((x?: any) => !g[0].endsWith(x)),
      g[2],
      { fig: codeFig(k) }
    );
  },
  (l?: any) => {
    const k: any = pick(['carre', 'losange', 'rectangle_q']),
      g: any = CODE[k];
    return qcm(
      'Quelle est la nature de ce quadrilatère ?',
      g[0],
      ['un carré', 'un losange', 'un rectangle', 'un trapèze'].filter((x?: any) => x !== g[0]),
      g[2],
      { fig: codeFig(k) }
    );
  },
  (l?: any) => {
    const T: any = [
      ['quatre côtés égaux et un angle droit', 'carré'],
      ['quatre côtés égaux seulement', 'losange'],
      ['trois angles droits', 'rectangle'],
      ['deux côtés égaux seulement', 'triangle isocèle']
    ];
    return match('Associer chaque codage à la figure.', T, T.map((t?: any) => `${t[0]} : ${t[1]}`).join('<br>'));
  },
  (l?: any) => {
    const c: any = R(4, 12);
    return num(
      `Le côté [EF] de ce triangle mesure ${c} cm. Quel est le périmètre du triangle EFG ?`,
      3 * c,
      `Les trois côtés portent le même codage, le triangle est équilatéral.<br>3 × ${c} = ${3 * c} cm`,
      {
        unit: 'cm',
        fig: svg(
          280,
          170,
          CODE.equilateral[1]() + tx(58, 160, 'E', { s: 17 }) + tx(222, 160, 'F', { s: 17 }) + tx(140, 16, 'G', { s: 17 }),
          'Triangle codé',
          280
        )
      }
    );
  },
  (l?: any) => {
    const c: any = R(3, 9);
    return num(
      `La droite (d) est la médiatrice de [AB] et AB = ${2 * c} cm. À quelle distance du point A se trouve le milieu de [AB] ?`,
      c,
      `La médiatrice passe par le milieu du segment :<br>${FR(2 * c, 2)} = ${c} cm`,
      { unit: 'cm', fig: codeFig('mediatrice') }
    );
  }
];
F.b_angles = [
  (l?: any) => {
    const a: any = pick([R(20, 80), 90, R(100, 165), 180]),
      n: any = a < 90 ? 'aigu' : a === 90 ? 'droit' : a < 180 ? 'obtus' : 'plat';
    return qcm(
      `Un angle mesure ${a}°. Comment appelle-t-on cet angle ?`,
      `un angle ${n}`,
      ['aigu', 'droit', 'obtus', 'plat'].filter((x?: any) => x !== n).map((x?: any) => 'un angle ' + x),
      'Aigu : moins de 90° ; droit : 90° ; obtus : entre 90° et 180° ; plat : 180°.'
    );
  },
  (l?: any) => {
    const a: any = pick([40, 60, 90, 120, 150]),
      n: any = a < 90 ? 'aigu' : a === 90 ? 'droit' : 'obtus';
    return qcm(
      "Quelle est la nature de l'angle codé ?",
      n,
      ['aigu', 'droit', 'obtus', 'plat'].filter((x?: any) => x !== n),
      n === 'droit'
        ? 'Le petit carré indique un angle droit.'
        : n === 'aigu'
          ? "L'angle est plus petit qu'un angle droit."
          : "L'angle est plus grand qu'un angle droit.",
      { fig: angFig(a) }
    );
  },
  (l?: any) => {
    const a: any = R(35, 60);
    return M(
      'Les deux droites sont sécantes. Compléter les mesures des angles b et c.',
      (f?: any) => row(`angle b : ${f(180 - a)} °`, `angle c : ${f(a)} °`),
      `Les angles de ${a}° et b forment un angle plat : 180 − ${a} = ${180 - a}°<br>c et l'angle de ${a}° sont opposés par le sommet, ils sont égaux : ${a}°`,
      { fig: croixFig(a + '°', 'b', 'c') }
    );
  },
  (l?: any) => {
    const a: any = R(20, 160);
    return num(
      `Deux angles sont supplémentaires. L'un mesure ${a}°. Combien mesure l'autre ?`,
      180 - a,
      `La somme de deux angles supplémentaires est 180° : 180 − ${a} = ${180 - a}°`,
      { unit: '°' }
    );
  },
  (l?: any) =>
    match(
      'Associer chaque angle à sa mesure.',
      [
        ['angle nul', '0°'],
        ['angle droit', '90°'],
        ['angle plat', '180°'],
        ['angle obtus', `${R(100, 170)}°`]
      ],
      'Nul : 0° ; droit : 90° ; plat : 180° ; obtus : entre 90° et 180°.'
    ),
  (l?: any) =>
    qcm(
      'Comment appelle-t-on les angles 1 et 2 ?',
      'des angles opposés par le sommet',
      ['des angles adjacents', 'des angles supplémentaires', 'des angles droits'],
      "Ils ont le même sommet et leurs côtés sont dans le prolongement l'un de l'autre.",
      { fig: croixFig('1', '', '2') }
    )
];
F.b_somang = [
  (l?: any) => {
    const a: any = R(30, 80),
      b: any = R(30, 80);
    return num(
      "Calculer la mesure de l'angle en C.",
      180 - a - b,
      `La somme des angles d'un triangle est 180°.<br>${a} + ${b} = ${a + b}<br>180 − ${a + b} = ${180 - a - b}°`,
      { unit: '°', fig: triAng([a + '°', b + '°', '?'], ['A', 'B', 'C']) }
    );
  },
  (l?: any) => {
    const a: any = R(20, 70);
    return num(
      `Un triangle rectangle a un angle de ${a}°. Combien mesure son troisième angle ?`,
      90 - a,
      `L'angle droit mesure 90°.<br>90 + ${a} = ${90 + a}<br>180 − ${90 + a} = ${90 - a}°`,
      { unit: '°', fig: triFig({ a: '', b: '', c: '', angle: a + '°', names: ['A', 'B', 'C'] }) }
    );
  },
  (l?: any) => {
    const a: any = R(30, 75);
    return M(
      `Le triangle ABC est isocèle en C. L'angle en A mesure ${a}°. Compléter.`,
      (f?: any) => row(`angle en B : ${f(a)} °`, `angle en C : ${f(180 - 2 * a)} °`),
      `Dans un triangle isocèle, les angles à la base sont égaux : ${a}°<br>180 − 2 × ${a} = ${180 - 2 * a}°`,
      { fig: isoFig(a + '°') }
    );
  },
  (l?: any) => {
    const a: any = R(30, 80),
      b: any = R(30, 80),
      v: any = alea() < 0.5,
      c: any = 180 - a - b + (v ? 0 : pick([10, -10, 20]));
    return vf(
      `Vrai ou faux ? Un triangle peut avoir des angles de ${a}°, ${b}° et ${c}°.`,
      v,
      `${a} + ${b} + ${c} = ${a + b + c}<br>${v ? 'La somme est bien 180°.' : 'La somme devrait être 180°.'}`
    );
  },
  (l?: any) => num("Combien mesure chaque angle d'un triangle équilatéral ?", 60, `Les trois angles sont égaux : ${FR(180, 3)} = 60°`, { unit: '°' }),
  (l?: any) => {
    const a: any = R(35, 75),
      b: any = R(35, 75);
    return M(
      'Compléter la rédaction.',
      (f?: any) => row(`${a} + ${b} = ${f(a + b)}`, `180 − ${f(a + b)} = ${f(180 - a - b)}`, `L'angle en E mesure ${f(180 - a - b)} °.`),
      `${a} + ${b} = ${a + b}<br>180 − ${a + b} = ${180 - a - b}°`,
      { fig: triAng([a + '°', b + '°', '?'], ['D', 'F', 'E']) }
    );
  }
];
F.b_solides = [
  (l?: any) => {
    const k: any = pick(Object.keys(SOL)),
      g: any = SOL[k][0];
    return qcm(
      'Quel est le nom de ce solide ?',
      g,
      some(
        Object.values(SOL)
          .map((x?: any) => x[0])
          .filter((x?: any) => x !== g),
        3
      ),
      `C'est ${g}.`,
      { fig: solFig(k) }
    );
  },
  (l?: any) => {
    const T: any = some(
      [
        ['une boîte de conserve', 'cylindre'],
        ['un dé à jouer', 'cube'],
        ['une boîte à chaussures', 'pavé droit'],
        ['un cornet de glace', 'cône'],
        ['la pyramide du Louvre', 'pyramide']
      ],
      4
    );
    return match('Associer chaque objet au solide qui lui ressemble.', T, T.map((t?: any) => `${t[0]} : ${t[1]}`).join('<br>'));
  },
  (l?: any) => {
    const T: any = [
        ['un pavé droit', 6, 12, 8],
        ['un cube', 6, 12, 8],
        ['un prisme droit à base triangulaire', 5, 9, 6],
        ['une pyramide à base carrée', 5, 8, 5]
      ],
      t: any = pick(T);
    return M(
      `Compléter pour ${t[0]}.`,
      (f?: any) => row(`nombre de faces : ${f(t[1])}`, `nombre d'arêtes : ${f(t[2])}`, `nombre de sommets : ${f(t[3])}`),
      `Faces : ${t[1]}<br>Arêtes : ${t[2]}<br>Sommets : ${t[3]}`,
      {
        fig: solFig(
          ({ 'un pavé droit': 'pave', 'un cube': 'cube', 'un prisme droit à base triangulaire': 'prisme', 'une pyramide à base carrée': 'pyramide' } as any)[
            t[0]
          ]
        )
      }
    );
  },
  (l?: any) =>
    qcm(
      'Quel solide a deux bases en forme de disque ?',
      'un cylindre',
      ['un cône', 'une pyramide', 'un prisme droit'],
      "Le cylindre a deux bases en forme de disque, le cône n'en a qu'une."
    ),
  (l?: any) =>
    check(
      'Cocher les solides dont toutes les faces sont planes.',
      ['un cube', 'un prisme droit', 'une pyramide'],
      ['un cylindre', 'un cône'],
      'Le cylindre et le cône ont une surface courbe.'
    )
];
export const TR: any = {
  axiale: ["la symétrie d'axe (d)", 'La figure est retournée comme par un pliage le long de la droite (d).'],
  centrale: ['la symétrie de centre O', 'La figure a fait un demi-tour autour du point O.'],
  translation: ['une translation', 'La figure a glissé, sans tourner ni se retourner.']
};
F.b_transfo = [
  (l?: any) => {
    const k: any = pick(Object.keys(TR));
    return qcm(
      'Quelle transformation fait passer de la figure 1 à la figure 2 ?',
      TR[k][0].replace(" d'axe (d)", ' axiale').replace(' de centre O', ' centrale'),
      ['la symétrie axiale', 'la symétrie centrale', 'une translation'].filter(
        (x?: any) => x !== TR[k][0].replace(" d'axe (d)", ' axiale').replace(' de centre O', ' centrale')
      ),
      TR[k][1],
      { fig: transFig(k) }
    );
  },
  (l?: any) => {
    const T: any = [
      ['un pliage', 'symétrie axiale'],
      ['un demi-tour', 'symétrie centrale'],
      ['un glissement', 'translation']
    ];
    return match('Associer chaque mouvement à la transformation.', T, T.map((t?: any) => `${t[0]} : ${t[1]}`).join('<br>'));
  },
  (l?: any) => {
    const a: any = R(3, 12),
      t: any = pick(['une symétrie axiale', 'une symétrie centrale', 'une translation']);
    return num(
      `Un segment mesure ${a} cm. On construit son image par ${t}. Quelle est la longueur de l'image ?`,
      a,
      'Les symétries et les translations conservent les longueurs.',
      { unit: 'cm' }
    );
  },
  (l?: any) =>
    check(
      'Cocher tout ce qui est conservé par une symétrie centrale.',
      ['les longueurs', 'les angles', 'les aires'],
      ['la position de la figure'],
      'Une symétrie conserve les longueurs, les angles et les aires. La figure change de position.'
    ),
  (l?: any) => {
    const x: any = nz(-4, 4),
      y: any = nz(-3, 3),
      k: any = pick([0, 1, 2]),
      a: any = [
        [x, -y],
        [-x, y],
        [-x, -y]
      ][k];
    return place(
      `Placer l'image du point A par la symétrie ${["dont l'axe est l'axe des abscisses", "dont l'axe est l'axe des ordonnées", "de centre O, l'origine du repère"][k]}.`,
      repere({ ...REP, pts: [[x, y, 'A']] }),
      a,
      `A(${nf(x)} ; ${nf(y)}) a pour image le point de coordonnées (${nf(a[0])} ; ${nf(a[1])}).`
    );
  },
  (l?: any) => {
    const a: any = R(30, 150),
      v: any = alea() < 0.5;
    return vf(
      `Vrai ou faux ? L'image d'un angle de ${a}° par une symétrie axiale est un angle de ${v ? a : 180 - a === a ? a + 10 : 180 - a}°.`,
      v,
      `La symétrie axiale conserve les angles : l'image mesure ${a}°.`
    );
  }
];
export const TRI: any = [
    ['A', 'B', 'C'],
    ['E', 'F', 'G'],
    ['R', 'S', 'T'],
    ['M', 'N', 'P']
  ],
  TP: any = [
    [3, 4, 5],
    [6, 8, 10],
    [5, 12, 13],
    [9, 12, 15],
    [12, 16, 20],
    [8, 15, 17],
    [15, 20, 25]
  ];
export const q2: any = (s?: any) => `${s}<sup>2</sup>`;
F.b_pyth = [
  (l?: any) => {
    const [A, B, C]: any = pick(TRI);
    return M(
      `Compléter l'égalité de Pythagore dans ce triangle.`,
      (f?: any) => row(`${q2(A + C)} = ${f.s(q2T(A + B), [A + B, B + C, A + C].map(q2T))} + ${f.s(q2T(B + C), [A + B, B + C, A + C].map(q2T))}`),
      `L'hypoténuse est [${A}${C}], elle est en face de l'angle droit :<br>${q2(A + C)} = ${q2(A + B)} + ${q2(B + C)}`,
      { fig: triFig({ a: '', b: '', c: '', names: [A, B, C] }), swap: [[0, 1]] }
    );
  },
  (l?: any) => {
    const [A, B, C]: any = pick(TRI),
      g: any = `${q2(A + C)} = ${q2(A + B)} + ${q2(B + C)}`;
    return qcm(
      `Le triangle ${A}${B}${C} est rectangle en ${B}. Quelle égalité est vraie ?`,
      g,
      [`${q2(A + B)} = ${q2(A + C)} + ${q2(B + C)}`, `${q2(B + C)} = ${q2(A + B)} + ${q2(A + C)}`, `${A}${C} = ${A}${B} + ${B}${C}`],
      `L'hypoténuse est [${A}${C}], donc ${g}.`
    );
  },
  (l?: any) => {
    const [A, B, C]: any = pick(TRI),
      [p, q, r]: any = pick(TP);
    return M(
      `Le triangle ${A}${B}${C} est rectangle en ${B}. Compléter pour calculer ${A}${C}.`,
      (f?: any) => row(`${q2(A + C)} = ${q2(p)} + ${q2(q)}`, `${q2(A + C)} = ${f(p * p)} + ${f(q * q)}`, `${q2(A + C)} = ${f(r * r)}`, `${A}${C} = ${f(r)} cm`),
      `${q2(A + C)} = ${p * p} + ${q * q} = ${r * r}<br>${A}${C} = ${RAC(r * r)} = ${r} cm`,
      { fig: triFig({ a: p + ' cm', b: q + ' cm', c: '?', names: [A, B, C] }) }
    );
  },
  (l?: any) => {
    const [A, B, C]: any = pick(TRI),
      [p, q, r]: any = pick(TP);
    return M(
      `Le triangle ${A}${B}${C} est rectangle en ${B}. Compléter pour calculer ${A}${B}.`,
      (f?: any) => row(`${q2(A + B)} = ${q2(r)} − ${q2(q)}`, `${q2(A + B)} = ${f(r * r)} − ${f(q * q)}`, `${q2(A + B)} = ${f(p * p)}`, `${A}${B} = ${f(p)} cm`),
      `${q2(A + B)} = ${r * r} − ${q * q} = ${p * p}<br>${A}${B} = ${RAC(p * p)} = ${p} cm`,
      { fig: triFig({ a: '?', b: q + ' cm', c: r + ' cm', names: [A, B, C] }) }
    );
  },
  (l?: any) =>
    qcm(
      'Dans quel cas peut-on utiliser le théorème de Pythagore pour calculer une longueur ?',
      'Le triangle est rectangle et on connaît deux côtés.',
      ['Le triangle est isocèle et on connaît un côté.', 'On connaît les trois angles du triangle.', 'Deux droites sont parallèles.'],
      'Il faut un triangle rectangle et deux longueurs connues.'
    ),
  (l?: any) => {
    const [p, q, r]: any = pick(TP);
    return qcm(
      `Un triangle rectangle a une hypoténuse de ${r} cm. ${pr()} trouve ${r + R(2, 6)} cm pour un autre côté. Que penser de ce résultat ?`,
      "Il est impossible : l'hypoténuse est le plus long côté.",
      ['Il est possible.', 'Il faut mesurer pour savoir.'],
      "Dans un triangle rectangle, l'hypoténuse est toujours le côté le plus long."
    );
  },
  (l?: any) => {
    const [p, q, r]: any = pick(TP),
      v: any = alea() < 0.5,
      s: any = v ? r : r + 1;
    return M(
      `Un triangle a pour côtés ${p} cm, ${q} cm et ${s} cm. Est-il rectangle ?`,
      (f?: any) =>
        row(
          `${q2(s)} = ${f(s * s)}`,
          `${q2(p)} + ${q2(q)} = ${f(p * p + q * q)}`,
          `Le triangle ${f.s(v ? 'est rectangle' : "n'est pas rectangle", ['est rectangle', "n'est pas rectangle"], 1)}.`
        ),
      `${q2(s)} = ${s * s}<br>${q2(p)} + ${q2(q)} = ${p * p + q * q}<br>${v ? 'Les deux résultats sont égaux : le triangle est rectangle.' : "Les deux résultats sont différents : le triangle n'est pas rectangle."}`
    );
  }
];
export function q2T(s?: any) {
  return s + '²';
}
F.b_thales = [
  (l?: any) =>
    M(
      "Les droites (MN) et (BC) sont parallèles. Compléter l'égalité de Thalès.",
      (f?: any) => row(`${FR('AM', f.s('AB', ['AB', 'MB', 'AC']))} = ${FR('AN', f.s('AC', ['AC', 'NC', 'AB']))} = ${FR('MN', f.s('BC', ['BC', 'AB', 'AC']))}`),
      `Petit triangle au numérateur, grand triangle au dénominateur :<br>${FR('AM', 'AB')} = ${FR('AN', 'AC')} = ${FR('MN', 'BC')}`,
      { fig: thalesFig() }
    ),
  (l?: any) => {
    const k: any = pick([2, 3, 4]),
      am: any = R(2, 5),
      mn: any = R(2, 6);
    return M(
      `(MN) et (BC) sont parallèles. AM = ${am} cm, AB = ${am * k} cm et MN = ${mn} cm. Compléter pour calculer BC.`,
      (f?: any) =>
        row(`${FR(am, am * k)} = ${FR(f(mn, { w: 3 }), 'BC')}`, `Le grand triangle est ${f(k)} fois plus grand que le petit.`, `BC = ${f(mn * k)} cm`),
      `${FR('AM', 'AB')} = ${FR('MN', 'BC')} = ${FR(am, am * k)}<br>${FR(am * k, am)} = ${k}<br>BC = ${mn} × ${k} = ${mn * k} cm`,
      { fig: thalesFig() }
    );
  },
  (l?: any) => {
    const am: any = R(2, 4),
      ab: any = am * pick([2, 3]),
      an: any = R(2, 6);
    return num(
      `(MN) et (BC) sont parallèles. AM = ${am} cm, AB = ${ab} cm et AN = ${an} cm. Calculer AC.`,
      (an * ab) / am,
      `${FR('AM', 'AB')} = ${FR('AN', 'AC')}<br>AC = ${FR(ab + ' × ' + an, am)} = ${(an * ab) / am} cm`,
      { unit: 'cm', fig: thalesFig() }
    );
  },
  (l?: any) =>
    qcm(
      "Dans la figure, quelle condition permet d'utiliser le théorème de Thalès ?",
      'Les droites (MN) et (BC) sont parallèles.',
      ['Le triangle ABC est rectangle.', 'Les longueurs AM et AN sont égales.', 'Les droites (AB) et (AC) sont parallèles.'],
      'Il faut deux droites parallèles coupées par deux droites sécantes en A.',
      { fig: thalesFig() }
    ),
  (l?: any) => {
    const g: any = `${FR('AM', 'AB')} = ${FR('MN', 'BC')}`;
    return qcm(
      'Les droites (MN) et (BC) sont parallèles. Quelle égalité est vraie ?',
      g,
      [`${FR('AM', 'MB')} = ${FR('MN', 'BC')}`, `${FR('AM', 'AB')} = ${FR('BC', 'MN')}`, `${FR('AM', 'AC')} = ${FR('AN', 'AB')}`],
      'On compare les côtés du petit triangle AMN avec ceux du grand triangle ABC, dans le même ordre.',
      { fig: thalesFig() }
    );
  },
  (l?: any) => {
    const h: any = pick([1.5, 1.6, 1.8, 2]),
      k: any = R(3, 6),
      o: any = 2;
    return num(
      `Un bâton de ${nf(h)} m a une ombre de ${o} m. Au même moment, un arbre a une ombre de ${o * k} m. Quelle est la hauteur de l'arbre ?`,
      rnd(h * k, 2),
      `L'ombre de l'arbre est ${k} fois plus grande : ${FR(o * k, o)} = ${k}<br>${nf(h)} × ${k} = ${nf(h * k)} m`,
      { unit: 'm' }
    );
  }
];
F.b_cos = [
  (l?: any) => {
    const [A, B, C]: any = pick(TRI);
    return M(
      `Compléter l'égalité pour l'angle en ${C}.`,
      (f?: any) => row(`cos(${C}) = ${FR(f.s(B + C, [A + B, B + C, A + C]), f.s(A + C, [A + B, B + C, A + C]))}`),
      `cos = ${FR('côté adjacent', 'hypoténuse')}<br>cos(${C}) = ${FR(B + C, A + C)}`,
      { fig: triFig({ a: '', b: '', c: '', angle: '', names: [A, B, C] }) }
    );
  },
  (l?: any) => {
    const [A, B, C]: any = pick(TRI);
    return qcm(
      `Quel est le côté adjacent à l'angle en ${C} ?`,
      `[${B}${C}]`,
      [`[${A}${B}]`, `[${A}${C}]`],
      `Le côté adjacent touche l'angle et l'angle droit : [${B}${C}]. L'hypoténuse est [${A}${C}].`,
      { fig: triFig({ a: '', b: '', c: '', angle: '', names: [A, B, C] }) }
    );
  },
  (l?: any) => {
    const [A, B, C]: any = pick(TRI),
      h: any = pick([10, 5, 20]),
      c: any = pick([0.2, 0.4, 0.6, 0.8]);
    return num(
      `Le triangle ${A}${B}${C} est rectangle en ${B}, avec ${B}${C} = ${nf(h * c)} cm et ${A}${C} = ${h} cm. Donner la valeur décimale de cos(${C}).`,
      c,
      `cos(${C}) = ${FR(B + C, A + C)} = ${FR(nf(h * c), h)} = ${nf(c)}`,
      { fig: triFig({ a: '', b: nf(h * c) + ' cm', c: h + ' cm', angle: '', names: [A, B, C] }) }
    );
  },
  (l?: any) => {
    const [A, B, C]: any = pick(TRI),
      h: any = R(3, 12) * 2;
    return M(
      `Le triangle ${A}${B}${C} est rectangle en ${B}, avec ${A}${C} = ${h} cm et un angle de 60° en ${C}. On donne cos(60°) = 0,5. Calculer ${B}${C}.`,
      (f?: any) => row(`${B}${C} = ${f(h)} × ${f(0.5)}`, `${B}${C} = ${f(h / 2)} cm`),
      `cos(60°) = ${FR(B + C, A + C)}<br>${B}${C} = ${h} × 0,5 = ${h / 2} cm`,
      { fig: triFig({ a: '', b: '?', c: h + ' cm', angle: '60°', names: [A, B, C] }), swap: [[0, 1]] }
    );
  },
  (l?: any) =>
    vf(
      `Vrai ou faux ? Le cosinus d'un angle aigu peut être égal à ${pick(['1,5', '2', '1,2'])}.`,
      false,
      "L'hypoténuse est le plus long côté, donc le cosinus d'un angle aigu est toujours compris entre 0 et 1."
    ),
  (l?: any) =>
    qcm(
      "Dans quel triangle peut-on utiliser le cosinus d'un angle aigu ?",
      'un triangle rectangle',
      ['un triangle quelconque', 'un triangle équilatéral'],
      "La formule du cosinus utilise l'hypoténuse : le triangle doit être rectangle."
    )
];

/* ---------- Grandeurs et mesures ---------- */
F.b_conv = [
  (l?: any) => {
    const [a, b, k]: any = pick([
        ['m', 'cm', 100],
        ['km', 'm', 1000],
        ['cm', 'mm', 10],
        ['kg', 'g', 1000],
        ['L', 'cL', 100],
        ['L', 'mL', 1000]
      ]),
      x: any = pick([R(2, 9), R(11, 95) / 10]);
    return num(`Convertir ${nf(x)} ${a} en ${b}.`, rnd(x * k), `1 ${a} = ${nf(k)} ${b}<br>${nf(x)} × ${nf(k)} = ${nf(x * k)} ${b}`, { unit: b });
  },
  (l?: any) => {
    const [a, b, k]: any = pick([
        ['cm', 'm', 100],
        ['m', 'km', 1000],
        ['mm', 'cm', 10],
        ['g', 'kg', 1000],
        ['cL', 'L', 100],
        ['mL', 'L', 1000]
      ]),
      x: any = pick([R(2, 9), R(11, 95) / 10]);
    return num(`Convertir ${nf(x * k)} ${a} en ${b}.`, x, `${nf(k)} ${a} = 1 ${b}<br>${FR(nf(x * k), nf(k))} = ${nf(x)} ${b}`, { unit: b });
  },
  (l?: any) => {
    const s: any = shuffle([
      ['1 km', '1\u202f000 m'],
      ['1 m', '100 cm'],
      ['1 cm', '10 mm'],
      ['1 dm', '0,1 m']
    ]);
    return match('Associer les longueurs égales.', s, s.map((x?: any) => x.join(' = ')).join('<br>'));
  },
  (l?: any) => {
    const a: any = R(11, 29) / 10;
    return M(
      'Compléter.',
      (f?: any) => row(`${nf(a)} m = ${f(rnd(a * 100))} cm`, `${nf(a)} kg = ${f(rnd(a * 1000))} g`, `${nf(a)} L = ${f(rnd(a * 100))} cL`),
      lines(`${nf(a)} m = ${nf(a * 100)} cm`, `${nf(a)} kg = ${nf(a * 1000)} g`, `${nf(a)} L = ${nf(a * 100)} cL`)
    );
  },
  (l?: any) => {
    const s: any = [
      [250, '250 cm'],
      [4, '4 cm'],
      [25, '2,5 dm'],
      [1500, '15 m']
    ].sort((a?: any, b?: any) => a[0] - b[0]);
    return order(
      'Ranger ces longueurs de la plus petite à la plus grande.',
      s.map((x?: any) => x[1]),
      'On convertit tout en cm :<br>' + s.map((x?: any) => `${x[1]} = ${nf(x[0])} cm`).join('<br>')
    );
  },
  (l?: any) => {
    const n: any = R(3, 8),
      v: any = pick([25, 50, 20]);
    return num(
      `On remplit ${n} verres de ${v} cL. Quelle quantité de jus faut-il, en litres ?`,
      (n * v) / 100,
      `${n} × ${v} = ${n * v} cL<br>${n * v} cL = ${nf((n * v) / 100)} L`,
      { unit: 'L' }
    );
  },
  (l?: any) => {
    const T: any = [
        ["la hauteur d'une porte", '2 m', ['2 cm', '2 km', '20 m']],
        ["la masse d'une pomme", '150 g', ['150 kg', '15 mg', '1,5 t']],
        ["la contenance d'une canette", '33 cL', ['33 L', '33 mL', '3 L']],
        ["l'épaisseur d'un cahier", '8 mm', ['8 cm', '8 dm', '8 m']],
        ["la longueur d'un stylo", '14 cm', ['14 mm', '14 dm', '1,4 m']],
        ["la masse d'une voiture", '1,2 t', ['1,2 kg', '120 kg', '120 g']],
        ["la contenance d'un seau", '10 L', ['10 mL', '10 cL', '1 cL']],
        ["la hauteur d'un immeuble de 5 étages", '15 m', ['15 cm', '150 m', '1,5 m']],
        ["la masse d'un paquet de sucre", '1 kg', ['1 g', '100 kg', '10 g']],
        ['la distance entre deux villes', '40 km', ['40 m', '400 m', '40 dm']]
      ],
      t: any = pick(T);
    return qcm(`Quelle est la mesure la plus plausible pour ${t[0]} ?`, t[1], t[2], `Ordre de grandeur : ${t[1]}`);
  }
];
F.b_convav = [
  (l?: any) => {
    const [a, b, k]: any = pick([
        ['m²', 'cm²', 1e4],
        ['m²', 'dm²', 100],
        ['cm²', 'mm²', 100],
        ['km²', 'm²', 1e6]
      ]),
      x: any = pick([R(2, 9), R(1, 6) + 0.5]);
    return num(`Convertir ${nf(x)} ${a} en ${b}.`, x * k, `1 ${a} = ${nf(k)} ${b}<br>${nf(x)} × ${nf(k)} = ${nf(x * k)} ${b}`, { unit: b });
  },
  (l?: any) => {
    const x: any = pick([R(2, 9), R(1, 6) + 0.5]);
    return M(
      'Compléter.',
      (f?: any) => row(`${nf(x)} dm<sup>3</sup> = ${f(x)} L`, `${nf(x)} m<sup>3</sup> = ${f(x * 1000)} L`),
      `1 dm³ = 1 L<br>1 m³ = 1 000 L`
    );
  },
  (l?: any) => {
    const s: any = shuffle([
      ['1 m²', '10\u202f000 cm²'],
      ['1 dm²', '100 cm²'],
      ['1 dm³', '1 L'],
      ['1 m³', '1\u202f000 L']
    ]);
    return match('Associer les mesures égales.', s, s.map((x?: any) => x.join(' = ')).join('<br>'));
  },
  (l?: any) => {
    const x: any = R(2, 9);
    return qcm(
      `${pr()} écrit : ${x} m² = ${x * 100} cm². Quelle est la bonne conversion ?`,
      `${nf(x * 1e4)} cm²`,
      [`${x * 100} cm²`, `${nf(x * 1000)} cm²`, `${x * 10} cm²`],
      `1 m² est un carré de 100 cm de côté : 100 × 100 = 10 000 cm²<br>${x} × 10 000 = ${nf(x * 1e4)} cm²`
    );
  },
  (l?: any) => {
    const v: any = R(2, 60) * 1000;
    return num(`Une cuve contient ${nf(v)} L d'eau. Quel est ce volume en m³ ?`, v / 1000, `1 000 L = 1 m³<br>${FR(nf(v), '1\u202f000')} = ${v / 1000} m³`, {
      unit: 'm³'
    });
  },
  (l?: any) => {
    const v: any = R(12, 90) * 100;
    return num(
      `Un aquarium a un volume de ${nf(v)} cm³. Combien de litres d'eau peut-il contenir ?`,
      v / 1000,
      `1 L = 1 dm³ = 1 000 cm³<br>${FR(nf(v), '1\u202f000')} = ${nf(v / 1000)} L`,
      { unit: 'L' }
    );
  }
];
F.b_durees = [
  (l?: any) => {
    const h: any = R(1, 3),
      m: any = pick([10, 15, 20, 35, 40, 50]);
    return num(`Convertir ${h} h ${m} min en minutes.`, h * 60 + m, `${h} × 60 = ${h * 60}<br>${h * 60} + ${m} = ${h * 60 + m} min`, { unit: 'min' });
  },
  (l?: any) => {
    let t: any;
    do t = R(13, 60) * 5;
    while (t % 60 === 0);
    return M(
      `Convertir ${t} min en heures et minutes.`,
      (f?: any) => row(`${t} min = ${f(Math.floor(t / 60), { w: 3 })} h ${f(t % 60, { w: 3 })} min`),
      `${t} = ${Math.floor(t / 60)} × 60 + ${t % 60}`
    );
  },
  (l?: any) => {
    const s: any = some(
      [
        ['0,5 h', '30 min'],
        ['0,25 h', '15 min'],
        ['1,5 h', '90 min'],
        ['0,75 h', '45 min'],
        ['0,1 h', '6 min'],
        ['1,25 h', '75 min']
      ],
      4
    );
    return match('Associer les durées égales.', s, s.map((x?: any) => x.join(' = ')).join('<br>'));
  },
  (l?: any) => {
    const h: any = R(8, 17),
      m: any = pick([20, 35, 45, 50]),
      d: any = pick([25, 30, 40, 50]),
      t: any = h * 60 + m + d;
    return M(
      `Un film commence à ${h} h ${m} et dure 1 h ${d} min. À quelle heure se termine-t-il ?`,
      (f?: any) => row(`${f(Math.floor((t + 60) / 60), { w: 3 })} h ${f(t % 60, { w: 3 })}`),
      `${h} h ${m} + 1 h = ${h + 1} h ${m}<br>On ajoute ${d} min : ${Math.floor((t + 60) / 60)} h ${String(t % 60).padStart(2, '0')}`
    );
  },
  (l?: any) => {
    const h: any = R(1, 12),
      [z, ...m]: any = pick([
        [0.5, 30, 50, '05'],
        [0.25, 15, 25, 40],
        [0.75, 45, 75, 25],
        [0.1, '06', 10, 1],
        [0.2, 12, 20, '02'],
        [0.4, 24, 40, '04']
      ]),
      T: any = [h + z, ...m.map((x?: any) => `${h} h ${x} min`)];
    return qcm(`À quelle durée correspond ${nf(T[0])} h ?`, T[1], [T[2], T[3]], `${nf(z)} h = ${nf(z)} × 60 min = ${nf(z * 60)} min`);
  },
  (l?: any) => {
    const x: any = R(2, 5);
    return M(
      'Compléter.',
      (f?: any) => row(`${x} jours = ${f(24 * x)} h`, `${x} min = ${f(60 * x)} s`, `${x} h = ${f(60 * x)} min`),
      `1 jour = 24 h ; 1 h = 60 min ; 1 min = 60 s`
    );
  }
];
export const rectF: any = (L?: any, w?: any) =>
  svg(
    280,
    160,
    pg([
      [50, 25],
      [230, 25],
      [230, 120],
      [50, 120]
    ]) +
      sq(50, 120, 13, -13) +
      sq(50, 25, 13, 13) +
      sq(230, 120, -13, -13) +
      tx(140, 143, L) +
      tx(44, 77, w, { a: 'end' }),
    'Rectangle',
    280
  );
export const disqF: any = (t?: any, diam?: any) =>
  svg(
    220,
    160,
    `<circle cx="110" cy="80" r="66" fill="#EEF0FF" stroke="${INK}" stroke-width="2.4"/>` +
      (diam ? ln(44, 80, 176, 80, ORA) : ln(110, 80, 176, 80, ORA)) +
      `<circle cx="110" cy="80" r="3" fill="${INK}"/>` +
      tx(diam ? 110 : 143, 72, t, { c: ORA }),
    'Disque',
    220
  );
export const triH: any = (b?: any, h?: any) =>
  svg(
    280,
    165,
    pg([
      [40, 130],
      [240, 130],
      [165, 25]
    ]) +
      ln(165, 25, 165, 130, ORA, 2.2, '6 5') +
      sq(165, 130, 12, -12) +
      tx(140, 152, b) +
      tx(158, 90, h, { c: ORA, a: 'end' }),
    'Triangle',
    280
  );
F.b_perim = [
  (l?: any) => {
    const L: any = R(5, 12),
      w: any = R(2, L - 1);
    return num('Calculer le périmètre de ce rectangle.', 2 * (L + w), `2 × (${L} + ${w}) = 2 × ${L + w} = ${2 * (L + w)} cm`, {
      unit: 'cm',
      fig: rectF(L + ' cm', w + ' cm')
    });
  },
  (l?: any) => {
    const a: any = R(3, 6),
      b: any = R(3, 6),
      c: any = R(2, 5),
      d: any = R(2, 4),
      e: any = R(3, 6);
    return num('Calculer le périmètre de ce polygone.', a + b + c + d + e, `${a} + ${b} + ${c} + ${d} + ${e} = ${a + b + c + d + e} cm`, {
      unit: 'cm',
      fig: svg(
        290,
        175,
        pg([
          [60, 140],
          [220, 140],
          [245, 65],
          [150, 22],
          [40, 70]
        ]) +
          tx(140, 162, a + ' cm') +
          tx(243, 112, b + ' cm', { a: 'start' }) +
          tx(210, 36, c + ' cm', { a: 'start' }) +
          tx(80, 38, d + ' cm') +
          tx(40, 114, e + ' cm', { a: 'end' }),
        'Polygone',
        300
      )
    });
  },
  (l?: any) => {
    const r: any = R(2, 10);
    return qcm(
      `Un cercle a un rayon de ${r} cm. Quel calcul donne son périmètre ?`,
      `2 × π × ${r}`,
      [`π × ${r}<sup>2</sup>`, `π × ${r}`, `2 × ${r}`],
      `Périmètre d'un cercle = 2 × π × rayon`,
      { fig: disqF(r + ' cm') }
    );
  },
  (l?: any) => {
    const d: any = R(2, 9);
    return M(
      'Donner la valeur exacte du périmètre de ce cercle, puis une valeur approchée avec π ≈ 3.',
      (f?: any) => row(`valeur exacte : ${f(d)} π cm`, `valeur approchée : ${f(3 * d)} cm`),
      `Périmètre = π × diamètre = ${d}π cm<br>3 × ${d} = ${3 * d} cm`,
      { fig: disqF(d + ' cm', true) }
    );
  },
  (l?: any) => {
    const p: any = R(3, 12) * 4;
    return num(`Un carré a un périmètre de ${p} cm. Quelle est la longueur de son côté ?`, p / 4, `${FR(p, 4)} = ${p / 4} cm`, { unit: 'cm' });
  },
  (l?: any) => {
    const L: any = R(20, 60),
      w: any = R(10, 20);
    return num(
      `On pose une clôture tout autour d'un jardin rectangulaire de ${L} m sur ${w} m. Quelle longueur de clôture faut-il ?`,
      2 * (L + w),
      `2 × (${L} + ${w}) = ${2 * (L + w)} m`,
      { unit: 'm' }
    );
  }
];
F.b_aires = [
  (l?: any) => {
    const L: any = R(5, 12),
      w: any = R(2, 9);
    return num("Calculer l'aire de ce rectangle.", L * w, `${L} × ${w} = ${L * w} cm²`, { unit: 'cm²', fig: rectF(L + ' cm', w + ' cm') });
  },
  (l?: any) => {
    const b: any = R(4, 12),
      h: any = R(2, 5) * 2;
    return M(
      "Calculer l'aire de ce triangle.",
      (f?: any) => row(`${FR(f(b, { w: 3 }) + ' × ' + f(h, { w: 3 }), 2)} = ${f((b * h) / 2)} cm²`),
      `${FR('base × hauteur', 2)} = ${FR(b + ' × ' + h, 2)} = ${(b * h) / 2} cm²`,
      { fig: triH(b + ' cm', h + ' cm'), swap: [[0, 1]] }
    );
  },
  (l?: any) => {
    const r: any = R(2, 9);
    return qcm(
      "Quelle est l'aire exacte de ce disque ?",
      `${r * r}π cm²`,
      [`${2 * r}π cm²`, `${r}π cm²`, `${4 * r * r}π cm²`].filter((x?: any) => x !== `${r * r}π cm²`),
      `Aire = π × rayon<sup>2</sup> = π × ${sup(r, 2)} = ${r * r}π cm²`,
      { fig: disqF(r + ' cm') }
    );
  },
  (l?: any) =>
    match(
      'Associer chaque figure à la formule de son aire.',
      [
        ['rectangle', 'longueur × largeur'],
        ['triangle', FR('base × hauteur', 2)],
        ['disque', 'π × rayon<sup>2</sup>'],
        ['carré', 'côté × côté']
      ],
      `Rectangle : longueur × largeur<br>Triangle : ${FR('base × hauteur', 2)}<br>Disque : π × rayon<sup>2</sup>`
    ),
  (l?: any) => {
    const w: any = R(3, 8),
      L: any = w + R(2, 6);
    return num(`Un rectangle a une aire de ${L * w} cm² et une largeur de ${w} cm. Quelle est sa longueur ?`, L, `${FR(L * w, w)} = ${L} cm`, { unit: 'cm' });
  },
  (l?: any) => {
    const L: any = R(4, 8),
      w: any = R(3, 5),
      p: any = pick([10, 20, 15]);
    return num(
      `Le sol d'une chambre mesure ${L} m sur ${w} m. Le parquet coûte ${p} € le m². Quel est le prix du parquet pour toute la chambre ?`,
      L * w * p,
      `Aire : ${L} × ${w} = ${L * w} m²<br>Prix : ${L * w} × ${p} = ${L * w * p} €`,
      { unit: '€' }
    );
  },
  (l?: any) => {
    const L: any = R(5, 9),
      w: any = R(2, 4);
    return M(
      'Compléter pour ce rectangle.',
      (f?: any) => row(`périmètre : ${f(2 * (L + w))} cm`, `aire : ${f(L * w)} cm²`),
      `Périmètre : 2 × (${L} + ${w}) = ${2 * (L + w)} cm<br>Aire : ${L} × ${w} = ${L * w} cm²`,
      { fig: rectF(L + ' cm', w + ' cm') }
    );
  }
];
F.b_volumes = [
  (l?: any) => {
    const a: any = R(3, 10),
      b: any = R(2, 5),
      c: any = R(2, 5);
    return num(
      `Calculer le volume d'un pavé droit de ${a} cm de long, ${b} cm de large et ${c} cm de haut.`,
      a * b * c,
      `${a} × ${b} × ${c} = ${a * b * c} cm³`,
      { unit: 'cm³', fig: solFig('pave') }
    );
  },
  (l?: any) => {
    const a: any = R(2, 12);
    return num(`Calculer le volume d'un cube de ${a} cm d'arête.`, a ** 3, `${a} × ${a} × ${a} = ${a ** 3} cm³`, { unit: 'cm³', fig: solFig('cube') });
  },
  (l?: any) => {
    const B: any = R(4, 20),
      h: any = R(3, 10);
    return num(
      `Un prisme droit a une base d'aire ${B} cm² et une hauteur de ${h} cm. Calculer son volume.`,
      B * h,
      `aire de la base × hauteur = ${B} × ${h} = ${B * h} cm³`,
      { unit: 'cm³', fig: solFig('prisme') }
    );
  },
  (l?: any) => {
    const r: any = R(2, 6),
      h: any = R(3, 10);
    return M(
      `Un cylindre a un rayon de ${r} cm et une hauteur de ${h} cm. Donner la valeur exacte de son volume.`,
      (f?: any) => row(`π × ${sup(f(r, { w: 3 }), 2)} × ${f(h, { w: 3 })} = ${f(r * r * h)} π cm³`),
      `π × ${sup(r, 2)} × ${h} = π × ${r * r} × ${h} = ${r * r * h}π cm³`,
      { fig: solFig('cylindre') }
    );
  },
  (l?: any) =>
    match(
      'Associer chaque solide à la formule de son volume.',
      [
        ['cube', `côté<sup>3</sup>`],
        ['pavé droit', 'longueur × largeur × hauteur'],
        ['prisme droit', 'aire de la base × hauteur'],
        ['cylindre', 'π × rayon<sup>2</sup> × hauteur']
      ],
      'Pour les solides droits, le volume est toujours : aire de la base × hauteur.'
    ),
  (l?: any) => {
    const a: any = R(2, 5),
      b: any = R(2, 4),
      h: any = R(2, 6);
    return num(
      `Une boîte a une base de ${a} cm sur ${b} cm. Son volume est de ${a * b * h} cm³. Quelle est sa hauteur ?`,
      h,
      `Aire de la base : ${a} × ${b} = ${a * b} cm²<br>Hauteur : ${FR(a * b * h, a * b)} = ${h} cm`,
      { unit: 'cm' }
    );
  }
];

/* ---------- Données et probabilités ---------- */
F.b_proba = [
  (l?: any) => {
    const r: any = R(1, 6),
      b: any = R(1, 6),
      v: any = R(1, 5),
      T: any = r + b + v;
    return frac(
      `Un sac contient ${r} jeton${r > 1 ? 's' : ''} rouge${r > 1 ? 's' : ''}, ${b} jeton${b > 1 ? 's' : ''} bleu${b > 1 ? 's' : ''} et ${v} jeton${v > 1 ? 's' : ''} vert${v > 1 ? 's' : ''}. On tire un jeton au hasard. Quelle est la probabilité de tirer un jeton rouge ?`,
      r,
      T,
      `Nombre total de jetons : ${T}<br>Probabilité : ${FR(r, T)}${gcd(r, T) > 1 ? ' = ' + FR(r / gcd(r, T), T / gcd(r, T)) : ''}`,
      { any: true }
    );
  },
  (l?: any) => {
    const [t, k]: any = pick([
      ['un nombre pair', 3],
      ['un 5', 1],
      ['un nombre inférieur à 3', 2],
      ['un multiple de 3', 2],
      ['un nombre supérieur à 2', 4]
    ]);
    return frac(
      `On lance un dé équilibré à 6 faces. Quelle est la probabilité d'obtenir ${t} ?`,
      k,
      6,
      `${k} face${k > 1 ? 's' : ''} sur 6 convien${k > 1 ? 'nent' : 't'} : ${FR(k, 6)}`,
      { any: true }
    );
  },
  (l?: any) => {
    const p: any = pick([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.35, 0.15]);
    return num(`La probabilité de gagner à un jeu est ${nf(p)}. Quelle est la probabilité de perdre ?`, 1 - p, `1 − ${nf(p)} = ${nf(1 - p)}`);
  },
  (l?: any) =>
    check(
      'Cocher les nombres qui peuvent être une probabilité.',
      ['0', '0,4', FR(3, 4)],
      ['1,2', '−0,5', FR(5, 3)],
      'Une probabilité est toujours comprise entre 0 et 1.'
    ),
  (l?: any) =>
    match(
      'Associer chaque événement, obtenu en lançant un dé équilibré à 6 faces, à sa probabilité.',
      [
        ['obtenir 7', '0'],
        ['obtenir un nombre inférieur à 10', '1'],
        ['obtenir un nombre pair', FR(1, 2)],
        ['obtenir 4', FR(1, 6)]
      ],
      `Obtenir 7 est impossible : 0<br>Obtenir un nombre inférieur à 10 est certain : 1<br>Nombre pair : ${FR(3, 6)} = ${FR(1, 2)}<br>Obtenir 4 : ${FR(1, 6)}`
    ),
  (l?: any) => {
    const a: any = R(1, 3),
      b: any = a + R(1, 3),
      T: any = a + b + R(1, 6);
    return qcm(
      `Un sac contient ${T} boules : ${a} rouge${a > 1 ? 's' : ''}, ${b} bleue${b > 1 ? 's' : ''} et des vertes. Quelle couleur a la plus grande probabilité d'être tirée ?`,
      T - a - b > b ? 'vert' : T - a - b === b ? 'bleu et vert, à égalité' : 'bleu',
      ['rouge', 'bleu', 'vert', 'bleu et vert, à égalité'],
      `Nombre de boules vertes : ${T} − ${a} − ${b} = ${T - a - b}<br>On compare ${a}, ${b} et ${T - a - b}.`
    );
  },
  (l?: any) => {
    const k: any = pick([
      [4, 'un as', 32],
      [8, 'un cœur', 32],
      [16, 'une carte rouge', 32]
    ]);
    return frac(
      `On tire une carte au hasard dans un jeu de 32 cartes. Quelle est la probabilité de tirer ${k[1]} ?`,
      k[0],
      32,
      `Il y a ${k[0]} cartes qui conviennent sur 32 : ${FR(k[0], 32)} = ${FR(k[0] / gcd(k[0], 32), 32 / gcd(k[0], 32))}`,
      { any: true }
    );
  }
];
F.b_freq = [
  (l?: any) => {
    const N: any = pick([20, 25, 50, 10, 40, 200]),
      k: any = Math.round(N * pick([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8]));
    return M(
      `Sur ${N} élèves interrogés, ${k} viennent à pied. Calculer la fréquence des élèves qui viennent à pied.`,
      (f?: any) => row(`${f.fr(k, N)} = ${f(k / N)} = ${f((k / N) * 100)} %`),
      `${FR(k, N)} = ${nf(k / N)} = ${nf((k / N) * 100)} %`
    );
  },
  (l?: any) => {
    const N: any = pick([100, 50, 20, 10]),
      k: any = R(1, N - 1);
    return qcm(
      `Sur ${N} billets, ${k === 1 ? 'un seul est gagnant' : `${k} sont gagnants`}. Quelle est la fréquence des billets gagnants ?`,
      `${nf((k / N) * 100)} %`,
      [`${nf(k)} %`, `${nf(100 - (k / N) * 100)} %`, `${nf(N / k, 1)} %`].filter((x?: any) => x !== `${nf((k / N) * 100)} %`),
      `${FR(k, N)} = ${nf(k / N)} = ${nf((k / N) * 100)} %`
    );
  },
  (l?: any) => {
    const N: any = pick([200, 40, 60, 120]),
      p: any = pick([25, 50, 10, 20]);
    return num(
      `Un club compte ${N} adhérents. Parmi eux, ${p} % ont moins de 18 ans. Combien d'adhérents ont moins de 18 ans ?`,
      (N * p) / 100,
      `${FR(p, 100)} × ${N} = ${(N * p) / 100}`,
      { unit: 'adhérents' }
    );
  },
  (l?: any) => {
    const a: any = R(2, 8),
      b: any = R(2, 8),
      c: any = 20 - a - b;
    return M(
      'Compléter le tableau.',
      (f?: any) =>
        tab([
          ['Sport', 'Foot', 'Danse', 'Judo', 'Total'],
          ['Effectif', a, b, c, f(20, { w: 3 })],
          ['Fréquence (%)', f(a * 5, { w: 3 }), f(b * 5, { w: 3 }), f(c * 5, { w: 3 }), 100]
        ]),
      `Effectif total : ${a} + ${b} + ${c} = 20<br>Foot : ${FR(a, 20)} = ${a * 5} %<br>Danse : ${FR(b, 20)} = ${b * 5} %<br>Judo : ${FR(c, 20)} = ${c * 5} %`
    );
  },
  (l?: any) => {
    const a: any = pick([
        [12, 24],
        [5, 20],
        [9, 30],
        [6, 15]
      ]),
      b: any = pick([
        [7, 10],
        [3, 4],
        [4, 5]
      ]);
    return qcm(
      `Dans la classe A, ${a[0]} élèves sur ${a[1]} font du sport. Dans la classe B, ce sont ${b[0] * 6} élèves sur ${b[1] * 6}. Dans quelle classe la fréquence des sportifs est-elle la plus grande ?`,
      'la classe B',
      ['la classe A', 'les deux fréquences sont égales'],
      `Classe A : ${FR(a[0], a[1])} = ${nf(a[0] / a[1])}<br>Classe B : ${FR(b[0] * 6, b[1] * 6)} = ${nf(b[0] / b[1])}`
    );
  }
];
export const moySerie: any = (n?: any, lo?: any, hi?: any) => {
  let s: any;
  do s = serie(n, lo, hi);
  while (s.reduce((a?: any, b?: any) => a + b) % n || new Set(s).size < 3);
  return s;
};
export const sum: any = (s?: any) => s.reduce((a?: any, b?: any) => a + b, 0);
export const CTX: any = [
  ['Nombre de messages envoyés chaque jour', 2, 20],
  ['Nombre de buts marqués par match', 0, 6],
  ['Températures relevées, en °C', 4, 24],
  ['Temps de trajet, en minutes', 5, 30],
  ['Nombre de pas, en milliers', 3, 14]
];
F.b_moy = [
  (l?: any) => {
    const n: any = pick([4, 5]),
      c: any = pick(CTX),
      s: any = moySerie(n, c[1], c[2]),
      S: any = sum(s);
    return M(
      `${c[0]} : ${liste(s)}. Calculer la moyenne.`,
      (f?: any) => row(`somme des valeurs : ${f(S)}`, `nombre de valeurs : ${f(n)}`, `moyenne : ${f(S / n)}`),
      `${s.join(' + ')} = ${S}<br>${FR(S, n)} = ${S / n}`
    );
  },
  (l?: any) => {
    const s: any = moySerie(4, 2, 18);
    return num(`Calculer la moyenne de la série : ${liste(s)}.`, sum(s) / 4, `${FR(s.join(' + '), 4)} = ${FR(sum(s), 4)} = ${sum(s) / 4}`);
  },
  (l?: any) => {
    const m: any = R(10, 15),
      s: any = [m - R(1, 4), m + R(1, 3), m],
      x: any = 4 * m - sum(s);
    return num(
      `${pr()} a obtenu ${liste(s)}. Quelle note faut-il obtenir au prochain contrôle pour avoir ${m} de moyenne ?`,
      x,
      `Somme nécessaire : 4 × ${m} = ${4 * m}<br>Somme actuelle : ${sum(s)}<br>${4 * m} − ${sum(s)} = ${x}`
    );
  },
  (l?: any) => {
    const m: any = R(8, 14),
      n: any = R(5, 9);
    return num(`La moyenne de ${n} nombres est ${m}. Quelle est la somme de ces nombres ?`, n * m, `${n} × ${m} = ${n * m}`);
  },
  (l?: any) => {
    const s: any = moySerie(5, 2, 12),
      m: any = sum(s) / 5;
    return qcm(
      `Une équipe a marqué ${liste(s)} points lors de 5 matchs. Que signifie la moyenne, égale à ${m} ?`,
      `Avec le même total et des scores tous égaux, l'équipe aurait marqué ${m} points par match.`,
      [`L'équipe a marqué ${m} points à chaque match.`, `La moitié des scores est inférieure à ${m}.`],
      'La moyenne correspond à un partage égal du total.'
    );
  },
  (l?: any) => {
    const a: any = R(6, 14),
      b: any = a + 2 * R(1, 3);
    return num(`Quelle est la moyenne de ${a} et ${b} ?`, (a + b) / 2, `${FR(a + ' + ' + b, 2)} = ${(a + b) / 2}`);
  }
];
export const medEx: any = (t?: any) => {
  const n: any = t.length;
  return n % 2
    ? `Série rangée : ${liste(t)}<br>Deux groupes de ${(n - 1) / 2} valeurs, une valeur reste au milieu : ${t[(n - 1) / 2]}`
    : `Série rangée : ${liste(t)}<br>Deux groupes de ${n / 2} valeurs. On calcule la moyenne des deux valeurs du milieu :<br>${FR(t[n / 2 - 1] + ' + ' + t[n / 2], 2)} = ${nf((t[n / 2 - 1] + t[n / 2]) / 2)}`;
};
export const med: any = (s?: any) => {
  const t: any = s.slice().sort((a?: any, b?: any) => a - b),
    n: any = t.length;
  return [n % 2 ? t[(n - 1) / 2] : (t[n / 2 - 1] + t[n / 2]) / 2, t];
};
export const uniq: any = (n?: any, lo?: any, hi?: any) => {
  const s: any = new Set();
  while (s.size < n) s.add(R(lo, hi));
  return [...s];
};
F.b_med = [
  (l?: any) => {
    const s: any = serie(pick([5, 7]), 1, 20),
      [m, t]: any = med(s);
    return num(`Déterminer la médiane de la série : ${liste(s)}.`, m, medEx(t));
  },
  (l?: any) => {
    const s: any = serie(pick([4, 6]), 1, 20),
      [m, t]: any = med(s);
    return num(`Déterminer la médiane de la série : ${liste(s)}.`, m, medEx(t));
  },
  (l?: any) => {
    const s: any = uniq(5, 2, 30),
      [m, t]: any = med(s);
    return order("Ranger cette série dans l'ordre croissant. La médiane sera la valeur du milieu.", t.map(String), medEx(t));
  },
  (l?: any) => {
    const s: any = uniq(7, 5, 40),
      [m, t]: any = med(s);
    return M(
      `Temps de trajet de 7 élèves, en minutes : ${liste(s)}. Compléter.`,
      (f?: any) => row(`plus petite valeur : ${f(t[0])}`, `plus grande valeur : ${f(t[6])}`, `médiane : ${f(m)}`, `étendue : ${f(t[6] - t[0])}`),
      medEx(t) + `<br>Étendue : ${t[6]} − ${t[0]} = ${t[6] - t[0]}`
    );
  },
  (l?: any) => {
    const m: any = R(20, 60);
    return qcm(
      `La médiane des temps d'écran d'un groupe est ${m} minutes. Quelle phrase est vraie ?`,
      `Au moins la moitié du groupe passe ${m} minutes ou moins devant l'écran.`,
      [`Tout le groupe passe ${m} minutes devant l'écran.`, `Le temps le plus long est ${m} minutes.`],
      'La médiane partage la série rangée en deux groupes de même effectif.'
    );
  },
  (l?: any) => {
    const s: any = uniq(5, 3, 15),
      [m, t]: any = med(s),
      i: any = s.indexOf(t[2]),
      w: any = s[2];
    return w === m
      ? F.b_med[5](l)
      : qcm(
          `Pour la série ${liste(s)}, ${pr()} répond que la médiane est ${w}. Quelle erreur a été commise ?`,
          "La série n'a pas été rangée.",
          ['La moyenne a été calculée à la place.', "Il n'y a pas d'erreur."],
          medEx(t)
        );
  }
];
export const JR: any = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];
F.b_graph = [
  (l?: any) => {
    const v: any = uniq(5, 2, 9),
      i: any = R(0, 4),
      T: any = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'];
    return M(
      'Lire le diagramme.',
      (f?: any) => row(`nombre de livres empruntés le ${T[i]} : ${f(v[i])}`, `nombre total de livres empruntés : ${f(sum(v))}`),
      `${T[i]} : ${v[i]}<br>${v.join(' + ')} = ${sum(v)}`,
      { fig: barres(JR, v, 'livres', 'jour') }
    );
  },
  (l?: any) => {
    const v: any = uniq(5, 2, 9),
      T: any = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'],
      i: any = v.indexOf(Math.max(...v));
    return qcm(
      'Quel jour a-t-on vendu le plus de croissants ?',
      T[i],
      some(
        T.filter((x?: any, k?: any) => k !== i),
        3
      ),
      `La barre la plus haute est celle du ${T[i]}.`,
      {
        fig: barres(
          JR,
          v.map((x?: any) => x * 10),
          'croissants',
          'jour',
          10
        )
      }
    );
  },
  (l?: any) => {
    const p: any = pick([
        [50, 25, 25],
        [40, 35, 25],
        [50, 30, 20],
        [45, 30, 25]
      ]),
      N: any = 200;
    return M(
      `On a interrogé ${N} jeunes sur leur activité préférée. ${p[0]} % ont choisi le sport. Compléter.`,
      (f?: any) => row(`nombre de jeunes ayant choisi le sport : ${f((N * p[0]) / 100)}`, `pourcentage de jeunes ayant choisi le cinéma : ${f(p[2])} %`),
      `${FR(p[0], 100)} × ${N} = ${(N * p[0]) / 100}<br>100 − ${p[0]} − ${p[1]} = ${p[2]} %`,
      { fig: camembert(p, [`Sport (${p[0]} %)`, `Musique (${p[1]} %)`, 'Cinéma']) }
    );
  },
  (l?: any) => {
    const a: any = R(5, 12),
      b: any = R(5, 12),
      c: any = R(5, 12),
      d: any = R(5, 12);
    return M(
      'Compléter le tableau.',
      (f?: any) =>
        tab([
          ['', 'Interne', 'Externe', 'Total'],
          ['Filles', a, f(b, { w: 3 }), a + b],
          ['Garçons', f(c, { w: 3 }), d, c + d],
          ['Total', a + c, f(b + d, { w: 3 }), f(a + b + c + d, { w: 3 })]
        ]),
      `Filles externes : ${a + b} − ${a} = ${b}<br>Garçons internes : ${c + d} − ${d} = ${c}<br>Total des externes : ${b} + ${d} = ${b + d}<br>Total : ${a + b} + ${c + d} = ${a + b + c + d}`
    );
  },
  (l?: any) => {
    const v: any = [R(4, 8), R(8, 12), R(12, 16), R(10, 14), R(5, 9)];
    const h: any = [8, 10, 12, 14, 16],
      i: any = R(0, 4);
    return num(
      `Quelle température faisait-il à ${h[i]} h ?`,
      v[i],
      `On part de ${h[i]} sur l'axe horizontal, on rejoint la courbe, puis on lit ${v[i]} sur l'axe vertical.`,
      {
        unit: '°C',
        fig: repere({
          x0: 6,
          x1: 18,
          y0: 0,
          y1: 18,
          sx: 2,
          sy: 2,
          u: 26,
          xn: 'heure',
          yn: 'température (°C)',
          mr: 44,
          lines: [{ p: h.map((x?: any, k?: any) => [x, v[k]]) }]
        }).html
      }
    );
  }
];

/* ---------- Proportionnalité et fonctions ---------- */
F.b_recprop = [
  (l?: any) => {
    const a: any = R(2, 6),
      v: any = alea() < 0.5,
      x: any = [2, 3, 5],
      y: any = x.map((t?: any) => t * a);
    if (!v) y[2] += pick([1, -1, 2]);
    return qcm(
      `Ce tableau est-il un tableau de proportionnalité ?${tab([
        ['Quantité', ...x],
        ['Prix (€)', ...y]
      ])}`,
      v ? 'oui' : 'non',
      ['oui', 'non'],
      x
        .map((t?: any, i?: any) => `${FR(y[i], t)} = ${Number.isInteger(y[i] / t) ? '' : '≈ '}${nf(y[i] / t, Number.isInteger(y[i] / t) ? 0 : 2)}`)
        .join('<br>')
        .replace(/= ≈/g, '≈') + (v ? '<br>Tous les quotients sont égaux.' : '<br>Les quotients ne sont pas tous égaux.')
    );
  },
  (l?: any) =>
    check(
      'Cocher les situations de proportionnalité.',
      some(
        [
          "le prix de l'essence et le nombre de litres achetés",
          "le périmètre d'un carré et la longueur de son côté",
          'le prix payé et le nombre de baguettes à 1,10 €'
        ],
        2
      ),
      some(["la taille d'une personne et son âge", 'un abonnement de 10 € plus 2 € par séance', "l'aire d'un carré et la longueur de son côté"], 2),
      "Deux grandeurs sont proportionnelles quand on passe de l'une à l'autre en multipliant toujours par le même nombre."
    ),
  (l?: any) => {
    const v: any = alea() < 0.5,
      b: any = v ? 0 : 2,
      a: any = pick([1, 0.5, 2]);
    return qcm(
      'Ce graphique représente-t-il une situation de proportionnalité ?',
      v ? 'oui' : 'non',
      ['oui', 'non'],
      v ? "Les points sont alignés avec l'origine du repère." : "La droite ne passe pas par l'origine du repère.",
      {
        fig: repere({
          x0: 0,
          x1: 7,
          y0: 0,
          y1: 7,
          u: 26,
          xn: 'x',
          yn: 'y',
          lines: [
            {
              p: [
                [0, b],
                [a === 2 ? 2 : 4, b + a * (a === 2 ? 2 : 4)]
              ]
            }
          ]
        }).html
      }
    );
  },
  (l?: any) => {
    const p: any = R(2, 5),
      n: any = R(2, 4);
    return qcm(
      `${n} tickets coûtent ${n * p} € et ${n * 2} tickets coûtent ${n * 2 * p - 1} €. Le prix est-il proportionnel au nombre de tickets ?`,
      `Non, car le prix de ${n * 2} tickets n'est pas le double du prix de ${n} tickets.`,
      ['Oui, car le prix augmente avec le nombre de tickets.', `Oui, car ${n * 2} est le double de ${n}.`],
      `Pour ${n * 2} tickets, le double de ${n}, on devrait payer 2 × ${n * p} = ${2 * n * p} €.`
    );
  },
  (l?: any) => {
    const k: any = R(2, 8),
      x: any = uniq(3, 2, 9);
    return M(
      `Compléter ce tableau de proportionnalité, puis donner le coefficient.${''}`,
      (f?: any) =>
        tab([
          ['Longueur (m)', ...x],
          ['Prix (€)', x[0] * k, f(x[1] * k, { w: 3 }), f(x[2] * k, { w: 3 })]
        ]) + row(`coefficient : ${f(k)}`),
      `${FR(x[0] * k, x[0])} = ${k}<br>${x[1]} × ${k} = ${x[1] * k}<br>${x[2]} × ${k} = ${x[2] * k}`
    );
  }
];
F.b_prop = [
  (l?: any) => {
    const n: any = R(2, 5),
      p: any = R(2, 6),
      k: any = R(2, 4),
      o: any = pick(['places de cinéma', 'sandwichs', 'tours de manège', 'cahiers']);
    return num(
      `${n} ${o} coûtent ${n * p} €. Combien coûtent ${n * k} ${o} ?`,
      n * k * p,
      `${n * k}, c'est ${k} fois ${n}.<br>${k} × ${n * p} = ${n * k * p} €`,
      { unit: '€' }
    );
  },
  (l?: any) => {
    const n: any = R(2, 5),
      m: any = R(6, 9),
      p: any = pick([1.5, 2, 2.5, 3, 4]);
    return M(
      `${n} kg de fruits coûtent ${money(n * p)} €. Compléter pour trouver le prix de ${m} kg.`,
      (f?: any) => row(`prix de 1 kg : ${f(p)} €`, `prix de ${m} kg : ${f(m * p)} €`),
      `${FR(money(n * p), n)} = ${money(p)} €<br>${m} × ${money(p)} = ${money(m * p)} €`
    );
  },
  (l?: any) => {
    const p: any = R(2, 6),
      a: any = R(2, 4),
      b: any = a + R(1, 4);
    return M(
      `${a} articles coûtent ${a * p} € et ${b} articles coûtent ${b * p} €. Trouver le prix de ${a + b} articles sans calculer le prix d'un seul article.`,
      (f?: any) => row(`${a * p} + ${f(b * p)} = ${f((a + b) * p)} €`),
      `${a} + ${b} = ${a + b} articles<br>${a * p} + ${b * p} = ${(a + b) * p} €`
    );
  },
  (l?: any) => {
    const c: any = pick([30, 40, 50, 60, 80]),
      t: any = pick([
        [30, 2],
        [15, 4],
        [20, 3],
        [10, 6]
      ]),
      ok: any = c % t[1] === 0 ? c : (c * t[1]) / gcd(c, t[1]);
    return ok > 130
      ? F.b_prop[3](l)
      : num(
          `Un train roule à ${ok} km/h. Quelle distance parcourt-il en ${t[0]} minutes ?`,
          ok / t[1],
          `En 60 min : ${ok} km<br>${t[0]} min, c'est ${t[1]} fois moins : ${FR(ok, t[1])} = ${ok / t[1]} km`,
          { unit: 'km' }
        );
  },
  (l?: any) => {
    const per: any = pick([4, 6]),
      g: any = per * pick([20, 25, 30, 50]),
      oe: any = per / 2,
      n: any = per * pick([1.5, 2, 3]);
    return M(
      `Une recette pour ${per} personnes. Compléter pour ${n} personnes.`,
      (f?: any) =>
        tab([
          ['Personnes', per, n],
          ['Farine (g)', g, f((g / per) * n, { w: 4 })],
          ['Œufs', oe, f((oe / per) * n, { w: 3 })]
        ]),
      `${FR(n, per)} = ${nf(n / per)}<br>${g} × ${nf(n / per)} = ${nf((g * n) / per)} g<br>${oe} × ${nf(n / per)} = ${nf((oe * n) / per)}`
    );
  },
  (l?: any) => {
    const e: any = pick([100, 200, 500, 1000]),
      d: any = R(2, 9);
    return num(
      `Sur un plan à l'échelle ${FR(1, nf(e))}, une longueur mesure ${d} cm. Quelle est la longueur réelle, en mètres ?`,
      (d * e) / 100,
      `${d} × ${nf(e)} = ${nf(d * e)} cm<br>${nf(d * e)} cm = ${nf((d * e) / 100)} m`,
      { unit: 'm' }
    );
  }
];
F.b_evol = [
  (l?: any) => {
    const p: any = pick([40, 60, 80, 120, 200]),
      t: any = pick([10, 20, 25, 50]);
    return M(
      `Un blouson à ${p} € est soldé à −${t} %. Compléter.`,
      (f?: any) => row(`réduction : ${f((p * t) / 100)} €`, `nouveau prix : ${f(p - (p * t) / 100)} €`),
      `${FR(t, 100)} × ${p} = ${(p * t) / 100} €<br>${p} − ${(p * t) / 100} = ${p - (p * t) / 100} €`
    );
  },
  (l?: any) => {
    const p: any = pick([50, 80, 200, 300, 400]),
      t: any = pick([5, 10, 20]);
    return num(
      `Un loyer de ${p + 200} € augmente de ${t} %. Quel est le nouveau loyer ?`,
      rnd((p + 200) * (1 + t / 100), 2),
      `Augmentation : ${FR(t, 100)} × ${p + 200} = ${money(((p + 200) * t) / 100)} €<br>${p + 200} + ${money(((p + 200) * t) / 100)} = ${money((p + 200) * (1 + t / 100))} €`,
      { unit: '€' }
    );
  },
  (l?: any) => {
    const t: any = pick([10, 20, 30, 5, 25]),
      up: any = alea() < 0.5,
      c: any = up ? 1 + t / 100 : 1 - t / 100;
    return qcm(
      `Par quel nombre faut-il multiplier un prix pour ${up ? "l'augmenter" : 'le diminuer'} de ${t} % ?`,
      nf(c),
      [nf(t / 100), nf(up ? 1 - t / 100 : 1 + t / 100), nf(up ? t : 1 + t)],
      `${up ? '1 + ' : '1 − '}${FR(t, 100)} = ${nf(c)}`
    );
  },
  (l?: any) => {
    const s: any = some(
      [
        ['augmenter de 10 %', '× 1,1'],
        ['diminuer de 10 %', '× 0,9'],
        ['augmenter de 50 %', '× 1,5'],
        ['diminuer de 25 %', '× 0,75'],
        ['diminuer de 50 %', '× 0,5'],
        ['augmenter de 5 %', '× 1,05']
      ],
      4
    );
    return match('Associer chaque évolution à la multiplication qui lui correspond.', s, s.map((x?: any) => x.join(' : ')).join('<br>'));
  },
  (l?: any) => {
    const p: any = pick([50, 80, 100, 200]),
      t: any = pick([10, 20, 25]),
      n: any = p * (1 - t / 100);
    return num(
      `Un article passe de ${p} € à ${money(n)} €. Quel est le pourcentage de réduction ?`,
      t,
      `Réduction : ${p} − ${money(n)} = ${money(p - n)} €<br>${FR(money(p - n), p)} = ${nf(t / 100)} = ${t} %`,
      { unit: '%' }
    );
  },
  (l?: any) => {
    const P: any = pick([100, 200, 300, 400, 500]),
      t: any = pick([10, 20, 50]),
      h: any = P * (1 + t / 100),
      z: any = rnd(h * (1 - t / 100), 2);
    return qcm(
      `Un prix de ${P} € augmente de ${t} %, puis baisse de ${t} %. Quel est le prix final ?`,
      `${nf(z)} €`,
      [`${P} €`, `${nf(2 * P - z)} €`, `${nf(h)} €`],
      `${P} × ${nf(1 + t / 100)} = ${nf(h)} €<br>${nf(h)} × ${nf(1 - t / 100)} = ${nf(z)} €<br>La baisse porte sur un prix plus grand que ${P} €.`
    );
  }
];
F.b_fgraph = [
  (l?: any) => {
    const a: any = pick([1, 2, 0.5]),
      x: any = a === 0.5 ? 2 * R(1, 3) : a === 2 ? R(1, 3) : R(1, 5);
    return M(
      'Lire le graphique, qui donne le prix à payer en fonction de la masse achetée.',
      (f?: any) => row(`prix pour ${x} kg : ${f(a * x * 2)} €`, `masse achetée pour ${nf(a * 2 * 2)} € : ${f(2)} kg`),
      `On lit ${nf(a * x * 2)} € en face de ${x} kg.<br>On lit 2 kg en face de ${nf(a * 4)} €.`,
      {
        fig: repere({
          x0: 0,
          x1: 7,
          y0: 0,
          y1: 14,
          sy: 2,
          u: 26,
          xn: 'masse (kg)',
          yn: 'prix (€)',
          mr: 64,
          lines: [{ p: [[0, 0], a === 2 ? [3, 12] : [6, 12 * a]] }]
        }).html
      }
    );
  },
  (l?: any) => {
    const pts: any = [
        [0, 0],
        [1, 2],
        [2, 4],
        [3, 4],
        [5, 0]
      ],
      k: any = R(0, 2);
    return [
      () =>
        num(
          "Le graphique représente la distance entre un cycliste et sa maison. Pendant combien d'heures le cycliste s'est-il arrêté ?",
          1,
          "La distance ne change pas entre 2 h et 3 h : l'arrêt dure 1 h.",
          { unit: 'h', fig: vfig(pts) }
        ),
      () =>
        num(
          'Le graphique représente la distance entre un cycliste et sa maison. Quelle est la plus grande distance atteinte ?',
          40,
          'Le point le plus haut correspond à 40 km.',
          { unit: 'km', fig: vfig(pts) }
        ),
      () =>
        num(
          'Le graphique représente la distance entre un cycliste et sa maison. À quelle distance se trouve le cycliste après 1 h ?',
          20,
          'En face de 1 h, on lit 20 km.',
          { unit: 'km', fig: vfig(pts) }
        )
    ][k]();
  },
  (l?: any) => {
    const y: any = [R(1, 3), R(4, 6), R(1, 3), R(-2, -1), 2],
      i: any = R(0, 3),
      xs: any = [-3, -1, 1, 3, 4];
    return num(
      `La courbe représente une fonction ${V('f')}. Lire l'image de ${nf(xs[i])}.`,
      y[i],
      `On part de ${nf(xs[i])} sur l'axe des abscisses, on rejoint la courbe et on lit ${nf(y[i])} sur l'axe des ordonnées.`,
      { fig: repere({ x0: -4, x1: 5, y0: -3, y1: 7, u: 24, lines: [{ p: xs.map((x?: any, k?: any) => [x, y[k]]) }] }).html }
    );
  },
  (l?: any) => {
    const a: any = pick([1, 2, -1]),
      b: any = R(-1, 2),
      x: any = R(-1, 1),
      y: any = a * x + b;
    const lim: any = [-3, 3].map((t?: any) => [t, a * t + b]).map(([t, v]: any) => (v > 5 ? [(5 - b) / a, 5] : v < -4 ? [(-4 - b) / a, -4] : [t, v]));
    return num(
      `La droite représente une fonction ${V('f')}. Lire l'antécédent de ${nf(y)}.`,
      x,
      `On part de ${nf(y)} sur l'axe des ordonnées, on rejoint la droite et on lit ${nf(x)} sur l'axe des abscisses.`,
      { fig: repere({ x0: -4, x1: 4, y0: -5, y1: 6, u: 24, lines: [{ p: lim }] }).html }
    );
  },
  (l?: any) => {
    const p: any = R(2, 4),
      e: any = R(1, 3),
      k: any = [
        [0, 0],
        [p, 6],
        [p + e, 6]
      ];
    return M(
      "Un robinet remplit un seau. Compléter à l'aide du graphique.",
      (f?: any) => row(`volume d'eau à la fin : ${f(6)} L`, `durée du remplissage : ${f(p)} min`),
      `Le volume maximal lu est 6 L.<br>Il est atteint au bout de ${p} min, ensuite le volume ne change plus.`,
      { fig: repere({ x0: 0, x1: 8, y0: 0, y1: 8, u: 24, xn: 'temps (min)', yn: 'volume (L)', mr: 66, lines: [{ p: k }] }).html }
    );
  }
];
export function vfig(p?: any) {
  return repere({
    x0: 0,
    x1: 6,
    y0: 0,
    y1: 50,
    sy: 10,
    u: 30,
    xn: 'temps (h)',
    yn: 'distance (km)',
    mr: 56,
    lines: [{ p: p.map(([x, y]: any) => [x, y * 10]) }]
  }).html;
}

/* Parcours */
COURSES.brevet = {
  name: 'Brevet',
  short: 'Brevet',
  color: '#1C7ED6',
  units: [
    {
      t: 'Nombres et calculs',
      ic: '🔢',
      s: [
        ['b_fracdec', 'Fractions simples et décimaux'],
        ['b_ecritures', "Plusieurs écritures d'un nombre"],
        ['b_compdec', 'Comparer des décimaux'],
        ['b_calcdec', 'Calculer avec des décimaux et des négatifs'],
        ['b_fraccomp', 'Simplifier et comparer des fractions'],
        ['b_fraccalc', 'Calculer avec des fractions'],
        ['b_fracde', "Fraction et pourcentage d'un nombre"],
        ['b_scien', 'Notation scientifique'],
        ['b_carres', 'Carrés de 1 à 12'],
        ['b_divis', 'Critères de divisibilité'],
        ['b_droite', 'Droite graduée']
      ]
    },
    {
      t: 'Calcul littéral et programmes',
      ic: '🔤',
      s: [
        ['b_vocab', 'Double, moitié, successeur…'],
        ['b_simpl', 'Simplifier une expression'],
        ['b_valeur', "Valeur d'une expression"],
        ['b_devfact', 'Développer et factoriser'],
        ['b_equa', 'Équations'],
        ['b_prog', 'Programmes de calcul'],
        ['b_instr', 'Déplacements et tracés']
      ]
    },
    {
      t: 'Espace et géométrie',
      ic: '📐',
      s: [
        ['b_repere', 'Repère du plan'],
        ['b_codage', "Codage d'une figure"],
        ['b_angles', 'Vocabulaire des angles'],
        ['b_somang', "Angles d'un triangle"],
        ['b_solides', 'Reconnaître des solides'],
        ['b_transfo', 'Symétries et translation'],
        ['b_pyth', 'Théorème de Pythagore'],
        ['b_thales', 'Théorème de Thalès'],
        ['b_cos', "Cosinus d'un angle"]
      ]
    },
    {
      t: 'Grandeurs et mesures',
      ic: '📏',
      s: [
        ['b_conv', 'Longueurs, masses, contenances'],
        ['b_convav', "Unités d'aire et de volume"],
        ['b_durees', 'Durées'],
        ['b_perim', 'Périmètres'],
        ['b_aires', 'Aires'],
        ['b_volumes', 'Volumes']
      ]
    },
    {
      t: 'Données et probabilités',
      ic: '📊',
      s: [
        ['b_proba', 'Probabilités simples'],
        ['b_freq', 'Fréquences'],
        ['b_moy', 'Moyenne'],
        ['b_med', 'Médiane'],
        ['b_graph', 'Tableaux et diagrammes']
      ]
    },
    {
      t: 'Proportionnalité et fonctions',
      ic: '⚖️',
      s: [
        ['b_recprop', 'Reconnaître la proportionnalité'],
        ['b_prop', 'Utiliser la proportionnalité'],
        ['b_evol', 'Augmenter ou réduire en %'],
        ['b_fgraph', 'Lire une courbe']
      ]
    }
  ]
};
// compétences des autres parcours qui profitent aussi des nouvelles formes de questions
export const EXTRA: any = {
  decimaux: 'b_calcdec',
  rel_add: 'b_calcdec',
  frac_simpl: 'b_fraccomp',
  frac_quant: 'b_fracde',
  frac_add: 'b_fraccalc',
  puissances: 'b_scien',
  propor: 'b_prop',
  pourcent: 'b_evol',
  conversions: 'b_conv',
  substitution: 'b_valeur',
  reduire: 'b_simpl',
  developper: 'b_devfact',
  equations: 'b_equa',
  aires: 'b_aires',
  pythagore: 'b_pyth',
  volumes: 'b_volumes',
  moyenne: 'b_moy',
  mediane: 'b_med',
  probas: 'b_proba',
  fonctions: 'b_fgraph',
  frequence: 'b_freq'
};
for (const id in F) G[id] = (l?: any) => pick(F[id])(l);
