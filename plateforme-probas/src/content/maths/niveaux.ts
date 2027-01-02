/* Contenu migré depuis Maths en série (src/niveaux.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { F, DEC, ECR, pr, FS, TIERS, sumd, N_, progBox, nz, REP, TR, TRI, rectF, disqF, triH, moySerie, sum, uniq, medEx, med, JR } from './brevet';
import {
  some,
  svg,
  ln,
  ORA,
  INK,
  VIO,
  sq,
  tx,
  check,
  M,
  row,
  order,
  tab,
  frac,
  vf,
  match,
  droite,
  place,
  repere,
  codeFig,
  croixFig,
  triAng,
  isoFig,
  pg,
  SOL,
  solFig,
  transFig,
  RAC,
  thalesFig,
  barres,
  camembert
} from './figures';
import { PRENOMS, nf, FR, pick, qcm, num, R, rnd, gcd, money, sup, shuffle, V, triFig, liste } from './content';
import { X_ } from './rappels';
/* ===== Trois vrais niveaux pour les automatismes du brevet =====
   1 = application directe, 2 = entraînement, 3 = problème en situation ou erreur à trouver.
   NIV[id][i] = niveau de la forme i de F[id] ; add() ajoute une forme avec son niveau. */
export const NIV: any = {};
export const niv: any = (id?: any, s?: any) => {
  NIV[id] = s.split('').map(Number);
  if (NIV[id].length !== F[id].length) throw new Error('niveaux ' + id + ' ' + F[id].length);
};
export const add: any = (id?: any, n?: any, ...fs: any[]) =>
  fs.forEach((f?: any) => {
    F[id].push(f);
    NIV[id].push(n);
  });
export const duo: any = () => some(PRENOMS, 2),
  pl: any = (n?: any, s?: any) => `${nf(n)} ${s}${n > 1 ? 's' : ''}`;
/* Personne [MN] et tour [BC], ombres terminées au même point A */
export const tourFig: any = svg(
  310,
  190,
  ln(20, 160, 290, 160) +
    ln(272, 160, 50, 30, ORA, 2) +
    ln(50, 160, 50, 30, INK, 5) +
    ln(194, 160, 194, 114.3, VIO, 4) +
    sq(50, 160, 13, -13) +
    sq(194, 160, 11, -11) +
    tx(50, 180, 'B', { s: 17 }) +
    tx(50, 20, 'C', { s: 17 }) +
    tx(194, 180, 'M', { s: 17 }) +
    tx(200, 104, 'N', { s: 17 }) +
    tx(276, 180, 'A', { s: 17 }),
  'Tour [BC], personne [MN] et leurs ombres',
  310
);
export const hm: any = (t?: any) => `${Math.floor(t / 60)}\u00a0h\u00a0${String(t % 60).padStart(2, '0')}`;

/* ---------- Nombres et calculs ---------- */
niv('b_fracdec', '111222');
add('b_fracdec', 1, () =>
  check(
    'Cocher les fractions égales à un nombre entier.',
    some(
      [
        [4, 2],
        [7, 1],
        [100, 100],
        [12, 3],
        [10, 5]
      ],
      3
    ).map((e?: any) => FR(...e)),
    some(
      [
        [5, 2],
        [3, 4],
        [7, 10],
        [1, 4]
      ],
      2
    ).map((e?: any) => FR(...e)),
    `Exemples : ${FR(4, 2)} = 2 ; ${FR(7, 1)} = 7 ; ${FR(100, 100)} = 1 ; ${FR(12, 3)} = 4 ; ${FR(10, 5)} = 2`
  )
);
add('b_fracdec', 2, () => {
  const [n, d]: any = pick([
      [7, 2],
      [9, 4],
      [5, 2],
      [13, 4],
      [17, 5],
      [23, 10],
      [11, 2]
    ]),
    k: any = Math.floor(n / d);
  return qcm(
    `Entre quels nombres entiers se trouve ${FR(n, d)} ?`,
    `entre ${k} et ${k + 1}`,
    [`entre ${k - 1} et ${k}`, `entre ${k + 1} et ${k + 2}`, `entre ${n - 1} et ${n + 1}`],
    `${FR(n, d)} = ${nf(n / d)}`
  );
});
add(
  'b_fracdec',
  3,
  () => {
    const [n, d]: any = pick([
        [3, 4],
        [1, 2],
        [5, 2],
        [1, 4],
        [3, 2]
      ]),
      o: any = pick(['de lait', "d'eau", "de jus d'orange"]);
    return num(
      `Une recette demande ${FR(n, d)} de litre ${o}. Le verre doseur affiche des nombres décimaux. Quelle valeur faut-il lire ?`,
      n / d,
      `${FR(n, d)} = ${nf(n / d)}`,
      { unit: 'L' }
    );
  },
  () => {
    const d: any = pick([2, 4, 5, 10]);
    let n: any;
    do n = R(3, 15);
    while (n % d === 0);
    return num(`Un ruban de ${n} m est coupé en ${d} morceaux de même longueur. Quelle est la longueur d'un morceau ?`, n / d, `${FR(n, d)} = ${nf(n / d)} m`, {
      unit: 'm'
    });
  },
  () => {
    const [a, b]: any = duo(),
      [n, d, x]: any = pick([
        [3, 4, 0.75],
        [1, 2, 0.5],
        [3, 2, 1.5],
        [5, 4, 1.25]
      ]),
      y: any = rnd(x + pick([-0.05, 0.1, -0.2]), 2);
    return qcm(
      `${a} a parcouru ${FR(n, d)} de kilomètre. ${b} a parcouru ${nf(y)} km. Qui a parcouru la plus grande distance ?`,
      x > y ? a : b,
      [a, b, 'Les distances sont égales.'],
      `${FR(n, d)} = ${nf(x)}<br>On compare ${nf(x)} et ${nf(y)}.`
    );
  },
  () => {
    const [n, d, x]: any = pick(DEC.slice(0, 5)),
      y: any = pick([0.25, 0.5, 1.2, 0.1]);
    return num(
      `Calculer ${FR(n, d)} + ${nf(y)}. Donner le résultat sous forme décimale.`,
      rnd(x + y, 2),
      `${FR(n, d)} = ${nf(x)}<br>${nf(x)} + ${nf(y)} = ${nf(x + y)}`
    );
  }
);

niv('b_ecritures', '231213');
add(
  'b_ecritures',
  1,
  () => {
    const [n, d]: any = pick([
      [R(11, 99), 100],
      [R(1, 9), 10],
      [R(1, 9), 100],
      [R(101, 250), 100]
    ]);
    return num(`Écrire ${FR(n, d)} sous forme décimale.`, n / d, `${FR(n, d)} = ${nf(n / d)}`);
  },
  () => {
    const n: any = R(12, 98);
    return qcm(
      `Quelle fraction est égale à ${nf(n / 100)} ?`,
      FR(n, 100),
      [FR(n, 10), FR(n, '1\u202f000'), FR(100, n)],
      `${nf(n / 100)} se lit « ${n} centièmes » : ${FR(n, 100)}`
    );
  }
);
add('b_ecritures', 2, () => {
  const [n, d, p]: any = (() => {
    let n: any, d: any;
    do {
      d = pick([2, 4, 5, 10, 20, 25, 50]);
      n = R(1, d - 1);
    } while (gcd(n, d) > 1);
    return [n, d, (n * 100) / d];
  })();
  return M(
    `Compléter pour écrire ${FR(n, d)} sous forme de pourcentage.`,
    (f?: any) => row(`${FR(n, d)} = ${FR(f(p, { w: 3 }), 100)}`, `${FR(n, d)} = ${f(p)} %`),
    `${FR(n, d)} = ${FR(`${n} × ${100 / d}`, `${d} × ${100 / d}`)} = ${FR(p, 100)} = ${p} %`
  );
});
add(
  'b_ecritures',
  3,
  () => {
    const s: any = some(
      [
        ['0,3', 0.3],
        ['35 %', 0.35],
        [FR(2, 5), 0.4],
        ['0,45', 0.45],
        [FR(1, 2), 0.5],
        ['60 %', 0.6],
        [FR(3, 4), 0.75],
        ['0,09', 0.09]
      ],
      4
    ).sort((a?: any, b?: any) => a[1] - b[1]);
    return order(
      'Ranger ces nombres du plus petit au plus grand.',
      s.map((e?: any) => e[0]),
      'On écrit tous les nombres sous forme décimale :<br>' + s.map((e?: any) => `${e[0] === nf(e[1]) ? '' : e[0] + ' = '}${nf(e[1])}`).join('<br>')
    );
  },
  () => {
    const [n, d, p]: any = pick([
        [3, 5, 60],
        [1, 4, 25],
        [4, 5, 80],
        [3, 4, 75],
        [2, 5, 40],
        [3, 10, 30]
      ]),
      c: any = pick([
        'des élèves du lycée mangent à la cantine',
        "des habitants d'un village trient leurs déchets",
        "des adhérents d'un club ont moins de 18 ans"
      ]);
    return num(
      `Dans une enquête, on lit : « ${FR(n, d)} ${c} ». Quel est le pourcentage correspondant ?`,
      p,
      `${FR(n, d)} = ${nf(n / d)} = ${FR(p, 100)} = ${p} %`,
      { unit: '%' }
    );
  },
  () => {
    const [x, t, n, d]: any = pick(ECR),
      w: any = pick([nf(x * 10) + ' %', FR(d, n), FR(t, 100)]);
    return qcm(
      `Trois de ces écritures désignent le nombre ${nf(x)}. Laquelle est fausse ?`,
      w,
      [FR(t * 10, 100), FR(n, d), nf(x * 100) + ' %'],
      `${nf(x)} = ${FR(t * 10, 100)} = ${FR(n, d)} = ${nf(x * 100)} %`
    );
  }
);

niv('b_compdec', '121212');
add('b_compdec', 1, () => {
  const e: any = R(1, 20),
    a: any = R(1, 9),
    b: any = R(1, 9),
    x: any = rnd(e + a / 10, 1),
    y: any = rnd(e + b / 100, 2);
  return qcm('Choisir la comparaison juste.', `${nf(x)} &gt; ${nf(y)}`, [`${nf(x)} &lt; ${nf(y)}`, `${nf(x)} = ${nf(y)}`], `${nf(x, 2)} &gt; ${nf(y, 2)}`);
});
add(
  'b_compdec',
  3,
  () => {
    const n: any = some(PRENOMS, 4),
      b: any = R(12, 14),
      t: any = some([0.08, 0.2, 0.35, 0.5, 0.09, 0.41], 4).map((x?: any) => rnd(b + x, 2)),
      s: any = n.map((x?: any, i?: any) => [x, t[i]]),
      o: any = s.slice().sort((p?: any, q?: any) => p[1] - q[1]);
    return order(
      `Voici les temps d'une course de 100 m.${tab([
        ['Élève', ...n],
        ['Temps (s)', ...t.map((x?: any) => nf(x))]
      ])}Ranger les élèves dans l'ordre d'arrivée.`,
      o.map((x?: any) => x[0]),
      `Le temps le plus petit gagne :<br>${o.map((x?: any) => nf(x[1], 2)).join(' &lt; ')}`
    );
  },
  () => {
    const a: any = -R(6, 14),
      b: any = -R(1, 5),
      c: any = R(1, 8),
      v: any = some(
        [
          ['Lille', a],
          ['Lyon', b],
          ['Nice', c]
        ],
        3
      );
    return qcm(
      `Températures relevées ce matin : ${v.map((x?: any) => `${x[0]} ${nf(x[1])} °C`).join(', ')}. Dans quelle ville fait-il le plus froid ?`,
      'Lille',
      ['Lyon', 'Nice'],
      `${nf(a)} &lt; ${nf(b)} &lt; ${c}`
    );
  },
  () => {
    const e: any = R(2, 9),
      a: any = rnd(e + 0.1 * R(1, 8), 1);
    return qcm(
      `${pr()} affirme : « ${nf(a + 0.05)} est plus grand que ${nf(a + 0.1)}, car il a plus de chiffres. » Que penser de cette phrase ?`,
      `Elle est fausse : ${nf(a + 0.1)} est plus grand.`,
      ['Elle est juste.', 'Elle est fausse : les deux nombres sont égaux.'],
      `Le nombre de chiffres ne compte pas.<br>${nf(a + 0.05, 2)} &lt; ${nf(a + 0.1, 2)}`
    );
  },
  () => {
    const lo: any = pick([24.8, 39.9, 11.95]),
      hi: any = rnd(lo + 0.4, 2),
      ok: any = [rnd(lo + 0.1, 2), rnd(lo + 0.25, 2)],
      ko: any = [rnd(lo - 0.06, 2), rnd(hi + 0.05, 2), rnd(hi + 0.3, 2)];
    return check(
      `Une pièce est acceptée si sa longueur est comprise entre ${nf(lo)} mm et ${nf(hi)} mm. Cocher les longueurs acceptées.`,
      ok.map((x?: any) => nf(x) + ' mm'),
      ko.map((x?: any) => nf(x) + ' mm'),
      ok.map((x?: any) => `${nf(lo, 2)} &lt; ${nf(x, 2)} &lt; ${nf(hi, 2)}`).join('<br>')
    );
  }
);

niv('b_calcdec', '1211223');
add('b_calcdec', 1, () => {
  const a: any = R(31, 99) / 10,
    b: any = R(11, 29) / 10;
  return num(`Calculer ${nf(a)} − ${nf(b)}.`, rnd(a - b, 1), `${nf(a)} − ${nf(b)} = ${nf(a - b)}`);
});
add(
  'b_calcdec',
  2,
  () => {
    const a: any = R(11, 39) / 10,
      b: any = R(41, 79) / 10;
    return num(
      `Calculer ${nf(a)} − ${nf(b)}.`,
      rnd(a - b, 1),
      `On soustrait un nombre plus grand, le résultat est négatif.<br>${nf(b)} − ${nf(a)} = ${nf(b - a)}<br>${nf(a)} − ${nf(b)} = ${nf(a - b)}`
    );
  },
  () => {
    const a: any = R(2, 9),
      b: any = R(2, 9);
    return M(
      'Calculer.',
      (f?: any) => row(`−${a} − ${b} = ${f(-a - b)}`, `−${a} − (−${b}) = ${f(b - a)}`, `−${a} × (−${b}) = ${f(a * b)}`),
      `−${a} − ${b} = −${a + b}<br>−${a} − (−${b}) = −${a} + ${b} = ${nf(b - a)}<br>Le produit de deux nombres négatifs est positif : ${a * b}`
    );
  }
);
add(
  'b_calcdec',
  3,
  () => {
    const n: any = R(2, 5),
      a: any = pick([1.2, 0.95, 1.5, 2.4]),
      c: any = pick([2.5, 3.2, 4.1]),
      T: any = rnd(n * a + c, 2),
      b: any = T > 10 ? 20 : 10;
    return M(
      `${pr()} achète ${n} cahiers à ${money(a)} € et un classeur à ${money(c)} €. Le paiement est fait avec un billet de ${b} €. Compléter.`,
      (f?: any) => row(`prix des cahiers : ${f(rnd(n * a, 2))} €`, `prix total : ${f(T)} €`, `monnaie rendue : ${f(rnd(b - T, 2))} €`),
      `${n} × ${money(a)} = ${money(n * a)} €<br>${money(n * a)} + ${money(c)} = ${money(T)} €<br>${b} − ${money(T)} = ${money(b - T)} €`
    );
  },
  () => {
    const a: any = R(20, 90),
      d: any = R(100, 180),
      c: any = R(10, 60);
    return num(
      `Un compte affiche ${a} €. On paie ${d} €, puis on dépose ${c} €. Quel est le nouveau solde ?`,
      a - d + c,
      `${a} − ${d} = ${nf(a - d)}<br>${nf(a - d)} + ${c} = ${nf(a - d + c)} €`,
      { unit: '€' }
    );
  },
  () => {
    const a: any = -R(3, 12),
      b: any = R(4, 15);
    return num(
      `La température est de ${nf(a)} °C la nuit et de ${b} °C le jour. Quel est l'écart entre ces deux températures ?`,
      b - a,
      `${b} − (${nf(a)}) = ${b} + ${-a} = ${b - a} °C`,
      { unit: '°C' }
    );
  }
);

niv('b_fraccomp', '111322');
add('b_fraccomp', 1, () => {
  const d: any = pick([5, 7, 8, 9]),
    [a, b]: any = some([1, 2, 3, 4, 6], 2);
  return qcm(
    `Quelle est la plus grande fraction ?`,
    FR(Math.max(a, b), d),
    [FR(Math.min(a, b), d), 'Elles sont égales.'],
    `Les dénominateurs sont égaux, on compare ${a} et ${b}.`
  );
});
add('b_fraccomp', 2, () => {
  const n: any = R(1, 5),
    s: any = some(
      [2, 3, 4, 5, 7, 9].filter((d?: any) => d !== n),
      3
    ).sort((a?: any, b?: any) => b - a);
  return order(
    "Ranger ces fractions dans l'ordre croissant.",
    s.map((d?: any) => FR(n, d)),
    `Les numérateurs sont égaux : plus le dénominateur est grand, plus la fraction est petite.`
  );
});
add(
  'b_fraccomp',
  3,
  () => {
    const [a, b]: any = duo(),
      [n, d, m, e]: any = pick([
        [2, 3, 5, 6],
        [3, 4, 5, 8],
        [1, 2, 3, 8],
        [2, 5, 3, 10],
        [1, 3, 4, 9]
      ]),
      k: any = e / d;
    return qcm(
      `${a} a lu ${FR(n, d)} d'un livre. ${b} a lu ${FR(m, e)} du même livre. Qui a lu le plus de pages ?`,
      n * k > m ? a : b,
      [a, b, 'On ne peut pas savoir.'],
      `${FR(n, d)} = ${FR(n * k, e)}<br>On compare ${n * k} et ${m}.`
    );
  },
  () => {
    const [n, d]: any = pick(FS.slice(0, 6)),
      k: any = R(2, 6) * (d < 4 ? 4 : 2);
    return frac(
      `Dans un groupe de ${d * k} élèves, ${n * k} font du sport. Quelle fraction du groupe fait du sport ? Donner une fraction irréductible.`,
      n,
      d,
      `${FR(n * k, d * k)} = ${FR(n, d)}`
    );
  },
  () => {
    const [n, d, w]: any = pick([
        [12, 18, [6, 12]],
        [15, 25, [5, 15]],
        [16, 24, [6, 14]],
        [20, 30, [10, 20]]
      ]),
      g: any = gcd(n, d);
    return qcm(
      `${pr()} simplifie ${FR(n, d)} en soustrayant le même nombre en haut et en bas, et trouve ${FR(...w)}. Quelle est la bonne réponse ?`,
      FR(n / g, d / g),
      [FR(...w), FR(d / g, n / g), 'Cette réponse est juste.'],
      `On divise en haut et en bas par le même nombre, ici ${g} :<br>${FR(n, d)} = ${FR(n / g, d / g)}`
    );
  }
);

niv('b_fraccalc', '122131');
add('b_fraccalc', 1, () => {
  const d: any = pick([5, 7, 9, 11]),
    a: any = R(3, d - 1),
    c: any = R(1, a - 1);
  return frac(`Calculer ${FR(a, d)} − ${FR(c, d)}.`, a - c, d, `${FR(a + ' − ' + c, d)} = ${FR(a - c, d)}`);
});
add('b_fraccalc', 2, () => {
  const [a, b]: any = pick([
      [1, 2],
      [2, 3],
      [3, 4],
      [2, 5]
    ]),
    [c, d]: any = pick([
      [3, 5],
      [5, 7],
      [1, 3],
      [7, 2]
    ]);
  return M(
    `Compléter pour diviser ${FR(a, b)} par ${FR(c, d)}.`,
    (f?: any) => row(`${FR(a, b)} × ${FR(f(d, { w: 3 }), f(c, { w: 3 }))} = ${FR(f(a * d, { w: 3 }), f(b * c, { w: 3 }))}`),
    `Diviser par ${FR(c, d)}, c'est multiplier par ${FR(d, c)} :<br>${FR(a, b)} × ${FR(d, c)} = ${FR(a * d, b * c)}`
  );
});
add(
  'b_fraccalc',
  3,
  () => {
    const [a, b, c, d]: any = pick([
        [1, 2, 1, 4],
        [1, 3, 1, 6],
        [2, 5, 3, 10],
        [1, 4, 3, 8],
        [1, 2, 1, 3]
      ]),
      D: any = (b * d) / gcd(b, d),
      s: any = (a * D) / b + (c * D) / d;
    return frac(
      `${pr()} dépense ${FR(a, b)} de son argent en sorties et ${FR(c, d)} en livres. Quelle fraction de son argent reste-t-il ?`,
      D - s,
      D,
      `${FR(a, b)} + ${FR(c, d)} = ${FR((a * D) / b, D)} + ${FR((c * D) / d, D)} = ${FR(s, D)}<br>1 − ${FR(s, D)} = ${FR(D - s, D)}${gcd(D - s, D) > 1 ? ' = ' + FR((D - s) / gcd(D - s, D), D / gcd(D - s, D)) : ''}`
    );
  },
  () => {
    const [n, d]: any = pick([
        [1, 4],
        [1, 5],
        [1, 3],
        [1, 2]
      ]),
      L: any = R(2, 6);
    return num(
      `Une bouteille contient ${L} L de jus. Un verre contient ${FR(n, d)} de litre. Combien de verres peut-on remplir ?`,
      L * d,
      `Dans 1 L, il y a ${d} verres.<br>${L} × ${d} = ${L * d}`,
      { unit: 'verres' }
    );
  },
  () => {
    const fr: any = () => {
        let n: any, d: any;
        do {
          d = R(2, 6);
          n = R(1, d - 1);
        } while (gcd(n, d) > 1);
        return [n, d];
      },
      [a, b]: any = fr(),
      [c, d]: any = fr();
    return frac(
      `Un jardin occupe ${FR(a, b)} d'un terrain. Les fleurs occupent ${FR(c, d)} du jardin. Quelle fraction du terrain est occupée par les fleurs ?`,
      a * c,
      b * d,
      `On prend ${FR(c, d)} de ${FR(a, b)} :<br>${FR(c, d)} × ${FR(a, b)} = ${FR(a * c, b * d)}${gcd(a * c, b * d) > 1 ? ' = ' + FR((a * c) / gcd(a * c, b * d), (b * d) / gcd(a * c, b * d)) : ''}`
    );
  }
);

niv('b_fracde', '112213');
add('b_fracde', 1, () => {
  const p: any = pick([10, 50, 1, 100]),
    N: any = R(2, 9) * 100;
  return qcm(
    `Quel calcul donne ${p} % de ${N} ?`,
    ({ 10: FR(N, 10), 50: FR(N, 2), 1: FR(N, 100), 100: `${N} × 1` } as any)[p],
    [FR(N, 10), FR(N, 2), FR(N, 100), `${N} × 1`],
    `${p} % = ${FR(p, 100)} = ${nf(p / 100)}`
  );
});
add('b_fracde', 2, () => {
  const [n, d]: any = pick([
      [2, 3],
      [3, 4],
      [3, 5],
      [4, 5],
      [5, 6]
    ]),
    k: any = R(3, 12);
  return M(
    `Compléter pour calculer ${FR(n, d)} de ${d * k}.`,
    (f?: any) => row(`${FR(d * k, d)} = ${f(k)}`, `${n} × ${f(k)} = ${f(n * k)}`),
    `${FR(1, d)} de ${d * k} : ${k}<br>${n} × ${k} = ${n * k}`
  );
});
add(
  'b_fracde',
  3,
  () => {
    const N: any = pick([400, 600, 800, 1200]),
      p: any = pick([25, 10, 50]),
      r: any = N * (1 - p / 100);
    return M(
      `Un lycée compte ${nf(N)} élèves. ${p} % viennent en bus. Compléter.`,
      (f?: any) => row(`élèves venant en bus : ${f((N * p) / 100)}`, `autres élèves : ${f(r)}`),
      `${p} % de ${nf(N)} : ${FR(nf(N), 100 / p)} = ${nf((N * p) / 100)}<br>${nf(N)} − ${nf((N * p) / 100)} = ${nf(r)}`
    );
  },
  () => {
    const [n, d]: any = pick([
        [1, 3],
        [1, 4],
        [2, 5],
        [3, 4]
      ]),
      k: any = R(4, 12),
      N: any = d * k;
    return num(
      `Un pot contient ${N} bonbons. On en mange ${FR(n, d)}. Combien de bonbons reste-t-il ?`,
      N - n * k,
      `${FR(n, d)} de ${N} : ${n * k}<br>${N} − ${n * k} = ${N - n * k}`,
      { unit: 'bonbons' }
    );
  },
  () => {
    const N: any = 20 * R(2, 50);
    return num(
      `Calculer 15 % de ${N}.`,
      (N * 15) / 100,
      `10 % de ${N} : ${N / 10}<br>5 % de ${N} : ${N / 20}<br>15 % de ${N} : ${N / 10} + ${N / 20} = ${(N * 15) / 100}`
    );
  },
  () => {
    const k: any = R(3, 15),
      [t, d]: any = pick(TIERS.slice(0, 4));
    return num(`${t[0].toUpperCase() + t.slice(1)} d'un nombre est ${k}. Quel est ce nombre ?`, k * d, `${d} × ${k} = ${k * d}`);
  }
);

niv('b_scien', '122123');
add(
  'b_scien',
  1,
  () => {
    const n: any = R(2, 6);
    return M(
      'Compléter.',
      (f?: any) => row(`10<sup>${n}</sup> = ${f(10 ** n, { w: 8 })}`, `10<sup>−2</sup> = ${f(0.01)}`),
      `${sup(10, n)} s'écrit 1 suivi de ${n} zéros : ${nf(10 ** n)}<br>${sup(10, '−2')} = ${nf(0.01)}`
    );
  },
  () => {
    const m: any = R(2, 9),
      n: any = R(3, 7);
    return qcm(
      `Quelle est la notation scientifique de ${nf(m * 10 ** n)} ?`,
      `${m} × ${sup(10, n)}`,
      [`${m} × ${sup(10, n + 1)}`, `${m} × ${sup(10, n - 1)}`, `${m * 10} × ${sup(10, n)}`],
      `${nf(m * 10 ** n)} = ${m} × ${nf(10 ** n)} = ${m} × ${sup(10, n)}`
    );
  }
);
add(
  'b_scien',
  3,
  () => {
    const T: any = [
        ['Mars', '2,3 × ' + sup(10, 8), 2.3e8],
        ['Vénus', '1,1 × ' + sup(10, 8), 1.1e8],
        ['Mercure', '5,8 × ' + sup(10, 7), 5.8e7],
        ['Jupiter', '7,8 × ' + sup(10, 8), 7.8e8],
        ['Neptune', '4,5 × ' + sup(10, 9), 4.5e9]
      ],
      s: any = some(T, 4).sort((a?: any, b?: any) => a[2] - b[2]);
    return order(
      `Voici la distance au Soleil de quelques planètes, en km : ${shuffle(s)
        .map((x?: any) => `${x[0]} ${x[1]}`)
        .join(' ; ')}. Ranger les planètes de la plus proche à la plus éloignée.`,
      s.map((x?: any) => x[0]),
      "On compare d'abord les exposants, puis les premiers nombres."
    );
  },
  () => {
    const m: any = R(11, 49) / 10,
      n: any = R(3, 6);
    return qcm(
      `${pr()} écrit : ${nf(m * 10 ** n)} = ${nf(m * 10)} × ${sup(10, n - 1)}. Est-ce une notation scientifique ?`,
      `Non, il faut écrire ${nf(m)} × ${sup(10, n)}.`,
      ["Oui, l'écriture est correcte.", `Non, il faut écrire ${nf(m / 10)} × ${sup(10, n + 1)}.`],
      'Le premier nombre doit être compris entre 1 et 10 (10 non compris).'
    );
  },
  () => {
    const [t, v, m, n]: any = pick([
      ["Un cheveu a une épaisseur d'environ 0,00008 m.", 8e-5, 8, 5],
      ['Une bactérie mesure environ 0,000002 m.', 2e-6, 2, 6],
      ["Une feuille de papier a une épaisseur d'environ 0,0001 m.", 1e-4, 1, 4],
      ['Un globule rouge mesure environ 0,000007 m.', 7e-6, 7, 6]
    ]);
    return M(
      `${t} Écrire cette longueur en notation scientifique.`,
      (f?: any) => row(`${f(m)} × 10<sup>${f(-n, { w: 3 })}</sup> m`),
      `La virgule se déplace de ${n} rangs vers la droite, l'exposant est −${n} : ${m} × ${sup(10, '−' + n)}`
    );
  }
);

niv('b_carres', '1112223');
add('b_carres', 2, () => {
  const a: any = pick([2, 3, 4, 5, 10]);
  return num(`Calculer ${sup(a, 3)}, le cube de ${a}.`, a ** 3, `${sup(a, 3)} = ${a} × ${a} × ${a} = ${nf(a ** 3)}`);
});
add(
  'b_carres',
  3,
  () => {
    const a: any = R(3, 12);
    return num(`Un carrelage carré est formé de ${a * a} carreaux identiques. Combien de carreaux y a-t-il sur un côté ?`, a, `${a} × ${a} = ${a * a}`, {
      unit: 'carreaux'
    });
  },
  () => {
    let n: any;
    do n = R(20, 140);
    while (Number.isInteger(Math.sqrt(n)));
    const k: any = Math.floor(Math.sqrt(n));
    return M(
      `Encadrer ${n} par deux carrés de nombres entiers qui se suivent.`,
      (f?: any) => row(`${f(k, { w: 3 })}<sup>2</sup> &lt; ${n} &lt; ${f(k + 1, { w: 3 })}<sup>2</sup>`),
      `${sup(k, 2)} = ${k * k}<br>${sup(k + 1, 2)} = ${(k + 1) ** 2}`
    );
  },
  () => {
    const [p, q, r]: any = pick([
        [3, 4, 5],
        [6, 8, 10]
      ]),
      a: any = R(7, 12),
      b: any = R(3, a - 2);
    return num(
      `Calculer ${sup(a, 2)} − ${sup(b, 2)}.`,
      a * a - b * b,
      `${sup(a, 2)} = ${a * a}<br>${sup(b, 2)} = ${b * b}<br>${a * a} − ${b * b} = ${a * a - b * b}`
    );
  },
  () => {
    const a: any = R(4, 11),
      p: any = pick([5, 10, 20]);
    return M(
      `Une terrasse carrée a un côté de ${a} m. Le revêtement coûte ${p} € le m². Compléter.`,
      (f?: any) => row(`aire : ${f(a * a)} m²`, `prix : ${f(a * a * p)} €`),
      `${sup(a, 2)} = ${a * a} m²<br>${a * a} × ${p} = ${nf(a * a * p)} €`
    );
  }
);

niv('b_divis', '12323');
add(
  'b_divis',
  1,
  () => {
    const v: any = alea() < 0.5,
      d: any = pick([2, 5]),
      n: any = d * R(20, 99) + (v ? 0 : 1);
    return vf(
      `Vrai ou faux ? ${n} est divisible par ${d}.`,
      v,
      d === 2
        ? `Le dernier chiffre est ${n % 10}. Un nombre divisible par 2 se termine par 0, 2, 4, 6 ou 8.`
        : `Le dernier chiffre est ${n % 10}. Un nombre divisible par 5 se termine par 0 ou 5.`
    );
  },
  () =>
    match(
      'Associer chaque diviseur à son critère.',
      [
        ['2', 'le dernier chiffre est pair'],
        ['5', 'le dernier chiffre est 0 ou 5'],
        ['3', 'la somme des chiffres est divisible par 3'],
        ['9', 'la somme des chiffres est divisible par 9']
      ],
      'Pour 2 et 5, on regarde le dernier chiffre. Pour 3 et 9, on calcule la somme des chiffres.'
    ),
  () => {
    const n: any = R(112, 989),
      s: any = sumd(n);
    return M(
      `Le nombre ${n} est-il divisible par 3 ?`,
      (f?: any) => row(`somme des chiffres : ${f(s)}`, `réponse : ${f.s(s % 3 ? 'non' : 'oui', ['oui', 'non'], 1)}`),
      `${String(n).split('').join(' + ')} = ${s}<br>${s} ${s % 3 ? "n'est pas" : 'est'} divisible par 3.`
    );
  }
);
add('b_divis', 2, () => {
  const n: any = 9 * R(15, 90),
    w: any = [];
  while (w.length < 3) {
    const m: any = 3 * R(40, 270);
    if (m % 9 && !w.includes(String(m))) w.push(String(m));
  }
  return qcm(
    'Un seul de ces nombres est divisible par 9. Lequel ?',
    String(n),
    w,
    `${String(n).split('').join(' + ')} = ${sumd(n)}<br>${sumd(n)} est divisible par 9.`
  );
});
add(
  'b_divis',
  3,
  () => {
    const g: any = R(4, 15),
      [m, n]: any = pick([
        [2, 3],
        [3, 4],
        [3, 5],
        [2, 5],
        [4, 5],
        [5, 6]
      ]),
      a: any = g * m,
      b: any = g * n;
    return num(
      `On prépare des sachets identiques avec ${a} chocolats et ${b} bonbons, sans reste. Quel est le plus grand nombre de sachets possible ?`,
      g,
      `On cherche le plus grand nombre qui divise ${a} et ${b}.<br>${a} = ${g} × ${a / g}<br>${b} = ${g} × ${b / g}`,
      { unit: 'sachets' }
    );
  },
  () => {
    const k: any = pick([6, 8, 12]),
      n: any = k * R(8, 20) + R(1, k - 1),
      q: any = Math.floor(n / k);
    return M(
      `Un fermier range ${n} œufs dans des boîtes de ${k}. Compléter.`,
      (f?: any) => row(`boîtes pleines : ${f(q)}`, `œufs restants : ${f(n - q * k)}`),
      `${k} × ${q} = ${k * q}<br>${n} − ${k * q} = ${n - k * q}`
    );
  }
);

niv('b_droite', '12132');
add('b_droite', 1, () => {
  const a: any = R(0, 20),
    j: any = pick([1, 2, 3, 4, 6, 7, 8, 9]),
    d: any = droite({ a, n: 10, step: 1, lab: [0, 5, 10], pts: [[j, 'A']] });
  return num("Lire l'abscisse du point A.", a + j, `Une graduation vaut 1. On part de ${a} et on avance de ${j} : ${a + j}`, { fig: d.html });
});
add('b_droite', 1, () => {
  const a: any = R(-6, -1),
    i: any = R(1, 9),
    d: any = droite({ a, n: 10, step: 1, lab: [0, -a, 10].filter((x?: any, k?: any, t?: any) => t.indexOf(x) === k) });
  return place(`Placer le point K d'abscisse ${nf(a + i)}.`, d, [a + i], 'Une graduation vaut 1. Les nombres négatifs sont à gauche de 0.');
});
add('b_droite', 2, () => {
  const st: any = pick([10, 20, 50, 100]),
    a: any = st * R(0, 6),
    j: any = pick([1, 3, 4, 6, 7, 9]),
    d: any = droite({ a, n: 10, step: st, lab: [0, 5, 10], pts: [[j, 'A']] });
  return M(
    "Lire l'abscisse du point A.",
    (f?: any) => row(`une graduation vaut : ${f(st)}`, `abscisse de A : ${f(a + j * st)}`),
    `De ${a} à ${nf(a + 5 * st)}, il y a 5 intervalles : ${FR(5 * st, 5)} = ${st}<br>${a} + ${j} × ${st} = ${nf(a + j * st)}`,
    { fig: d.html }
  );
});
add(
  'b_droite',
  3,
  () => {
    const a: any = R(2, 8),
      i: any = pick([2, 3, 4, 6, 7, 8]),
      j: any = i + (i > 5 ? -1 : 1),
      d: any = droite({
        a,
        n: 10,
        step: 0.1,
        lab: [0, 10],
        pts: [
          [i, 'A'],
          [j + (i > 5 ? -1 : 1), 'B']
        ]
      }),
      xa: any = rnd(a + i * 0.1, 1),
      jb: any = j + (i > 5 ? -1 : 1),
      xb: any = rnd(a + jb * 0.1, 1);
    return M(
      'Lire les abscisses, puis calculer la distance AB.',
      (f?: any) => row(`abscisse de A : ${f(xa)}`, `abscisse de B : ${f(xb)}`, `distance AB : ${f(rnd(Math.abs(xa - xb), 1))}`),
      `Une graduation vaut 0,1.<br>A : ${nf(xa)} ; B : ${nf(xb)}<br>${nf(Math.max(xa, xb))} − ${nf(Math.min(xa, xb))} = ${nf(Math.abs(xa - xb))}`,
      { fig: d.html }
    );
  },
  () => {
    const st: any = pick([2, 5]),
      a: any = -4 * st,
      j: any = pick([1, 2, 3, 6, 7, 9]),
      d: any = droite({ a, n: 10, step: st, lab: [0, 4], pts: [[j, 'T']] });
    return num(
      'Le thermomètre est représenté par cette droite graduée en °C. Quelle température indique le point T ?',
      a + j * st,
      `De ${nf(a)} à 0, il y a 4 intervalles : une graduation vaut ${st}.<br>Température : ${nf(a + j * st)} °C`,
      { unit: '°C', fig: d.html }
    );
  },
  () => {
    const [t, n]: any = pick([
        [1789, 'la Révolution française'],
        [1969, 'le premier pas sur la Lune'],
        [1944, 'le débarquement en Normandie'],
        [1882, "l'école obligatoire"]
      ]),
      k: any = Math.floor(t / 100) * 100,
      g: any = Math.floor((t - k) / 10);
    return qcm(
      `Sur cette frise, une graduation vaut 10 ans. Entre quelles graduations se place ${n}, en ${t} ?`,
      `entre ${k + 10 * g} et ${k + 10 * g + 10}`,
      [`entre ${k + 10 * g - 10} et ${k + 10 * g}`, `entre ${k + 10 * (g === 9 ? 7 : g + 1)} et ${k + 10 * (g === 9 ? 8 : g + 2)}`, `entre ${k} et ${k + 10}`],
      `${k + 10 * g} &lt; ${t} &lt; ${k + 10 * g + 10}`,
      { fig: droite({ a: k, n: 10, step: 10, lab: [0, 5, 10] }).html.replace(/\u202f/g, '') }
    );
  }
);

/* ---------- Calcul littéral et programmes ---------- */
niv('b_vocab', '112122');
add('b_vocab', 1, () => {
  const n: any = R(12, 99),
    k: any = pick([
      ['prédécesseur', -1],
      ['successeur', 1]
    ]);
  return num(`Quel est le ${k[0]} de ${n} ?`, n + k[1], `${n} ${k[1] > 0 ? '+' : '−'} 1 = ${n + k[1]}`);
});
add(
  'b_vocab',
  3,
  () => {
    const k: any = R(2, 9),
      T: any = [
        [`le double de ${N_}, augmenté de ${k}`, `2${N_} + ${k}`, [`2(${N_} + ${k})`, `${N_}<sup>2</sup> + ${k}`, `${k + 2}${N_}`]],
        [`le triple de la somme de ${N_} et de ${k}`, `3(${N_} + ${k})`, [`3${N_} + ${k}`, `${N_} + ${3 * k}`, `3 + ${N_} + ${k}`]],
        [`la moitié de ${N_}, diminuée de ${k}`, `${FR(N_, 2)} − ${k}`, [FR(N_ + ' − ' + k, 2), `2${N_} − ${k}`, `${N_} − ${2 * k}`]],
        [`le carré de ${N_}, augmenté de ${k}`, `${N_}<sup>2</sup> + ${k}`, [`2${N_} + ${k}`, `(${N_} + ${k})<sup>2</sup>`, `${k}${N_}<sup>2</sup>`]]
      ],
      t: any = pick(T);
    return qcm(`Quelle expression traduit : « ${t[0]} » ?`, t[1], t[2], `On suit la phrase dans l'ordre : ${t[1]}`);
  },
  () => {
    const n: any = R(5, 40),
      S: any = 3 * n + 3;
    return qcm(
      `La somme de trois nombres entiers qui se suivent est ${S}. Quels sont ces nombres ?`,
      `${n} ; ${n + 1} ; ${n + 2}`,
      [`${n - 1} ; ${n} ; ${n + 1}`, `${n + 1} ; ${n + 2} ; ${n + 3}`, `${n - 2} ; ${n} ; ${n + 2}`],
      `${n} + ${n + 1} + ${n + 2} = ${S}`
    );
  },
  () => {
    const [a, b]: any = duo(),
      x: any = R(6, 15),
      k: any = pick([
        ['le double', 2],
        ['le triple', 3]
      ]);
    return M(
      `${a} a ${x} billes. ${b} en a ${k[0]}. Compléter.`,
      (f?: any) => row(`billes de ${b} : ${f(k[1] * x)}`, `total : ${f((k[1] + 1) * x)}`),
      `${k[1]} × ${x} = ${k[1] * x}<br>${x} + ${k[1] * x} = ${(k[1] + 1) * x}`
    );
  },
  () => {
    const x: any = R(4, 20),
      b: any = R(2, 9);
    return num(
      `On ajoute ${b} au double d'un nombre et on trouve ${2 * x + b}. Quel est ce nombre ?`,
      x,
      `${2 * x + b} − ${b} = ${2 * x}<br>${FR(2 * x, 2)} = ${x}`
    );
  }
);

niv('b_simpl', '122213');
add('b_simpl', 1, () => {
  const a: any = R(2, 9),
    t: any = [
      [`${a} × ${X_}`, `${a}${X_}`, [`${X_}<sup>${a}</sup>`, `${a} + ${X_}`]],
      [`${X_} × ${X_}`, `${X_}<sup>2</sup>`, [`2${X_}`, `${X_} + 2`]],
      [`${X_} + ${X_} + ${X_}`, `3${X_}`, [`${X_}<sup>3</sup>`, `${X_} + 3`]]
    ],
    k: any = pick(t);
  return qcm(`Quelle est l'écriture simplifiée de ${k[0]} ?`, k[1], k[2], `${k[0]} = ${k[1]}`);
});
add('b_simpl', 1, () => {
  const a: any = R(3, 9),
    b: any = R(1, a - 1);
  return num(`Compléter le nombre manquant : ${a}${X_} − ${b === 1 ? '' : b}${X_} = …${X_}`, a - b, `${a} − ${b} = ${a - b}`);
});
add(
  'b_simpl',
  3,
  () => {
    const a: any = R(2, 5),
      b: any = R(2, 6),
      c: any = R(2, 5),
      d: any = R(2, 6);
    return M(
      `Réduire ${a}${X_}<sup>2</sup> + ${b}${X_} + ${c}${X_}<sup>2</sup> + ${d}${X_}.`,
      (f?: any) => row(`${f(a + c)}${X_}<sup>2</sup> + ${f(b + d)}${X_}`),
      `On regroupe les ${X_}<sup>2</sup> : ${a} + ${c} = ${a + c}<br>On regroupe les ${X_} : ${b} + ${d} = ${b + d}`
    );
  },
  () => {
    const a: any = R(2, 5),
      b: any = R(1, 6);
    return qcm(
      `Un triangle a deux côtés de longueur ${a}${X_} et un côté de longueur ${b === 1 ? 2 : b}. Quelle expression donne son périmètre ?`,
      `${2 * a}${X_} + ${b === 1 ? 2 : b}`,
      [`${2 * a + (b === 1 ? 2 : b)}${X_}`, `${a * a}${X_}<sup>2</sup> + ${b === 1 ? 2 : b}`, `${a}${X_} + ${b === 1 ? 2 : b}`],
      `${a}${X_} + ${a}${X_} + ${b === 1 ? 2 : b} = ${2 * a}${X_} + ${b === 1 ? 2 : b}`
    );
  },
  () => {
    const p: any = R(2, 5),
      q: any = R(2, 4),
      r: any = R(3, 12);
    return qcm(
      `Le matin, ${pr()} vend ${p}${X_} + ${r} gâteaux. L'après-midi, ${q}${X_} gâteaux sont vendus. Quelle expression donne le total de la journée ?`,
      `${p + q}${X_} + ${r}`,
      [`${p + q + r}${X_}`, `${p * q}${X_} + ${r}`, `${p + q}${X_}<sup>2</sup> + ${r}`],
      `${p}${X_} + ${r} + ${q}${X_} = ${p + q}${X_} + ${r}`
    );
  }
);

niv('b_valeur', '121232');
add('b_valeur', 1, () => {
  const a: any = R(3, 9),
    x: any = R(2, 9),
    b: any = R(1, 9);
  return qcm(
    `Que devient ${a}${X_} − ${b} quand on remplace ${X_} par ${x} ?`,
    `${a} × ${x} − ${b}`,
    [`${a}${x} − ${b}`, `${a} + ${x} − ${b}`, `${a} × (${x} − ${b})`],
    `${a}${X_} signifie ${a} × ${X_}.`
  );
});
add('b_valeur', 1, () => {
  const a: any = R(2, 5),
    b: any = R(1, 6),
    x: any = R(2, 7);
  return M(
    `Calculer ${a}(${X_} + ${b}) pour ${X_} = ${x}.`,
    (f?: any) => row(`${a} × (${f(x)} + ${b}) = ${a} × ${f(x + b)} = ${f(a * (x + b))}`),
    `${a} × (${x} + ${b}) = ${a} × ${x + b} = ${a * (x + b)}`
  );
});
add(
  'b_valeur',
  3,
  () => {
    const x: any = -R(2, 5),
      a: any = R(1, 9);
    return num(
      `Calculer ${X_}<sup>2</sup> + ${a} pour ${X_} = ${nf(x)}.`,
      x * x + a,
      `(${nf(x)})<sup>2</sup> = (${nf(x)}) × (${nf(x)}) = ${x * x}<br>${x * x} + ${a} = ${x * x + a}`
    );
  },
  () => {
    const x: any = R(2, 5),
      a: any = R(2, 4),
      b: any = R(1, 5);
    return M(
      `Calculer ${a}${X_}<sup>2</sup> − ${b === 1 ? '' : b}${X_} pour ${X_} = ${x}.`,
      (f?: any) => row(`${a} × ${f(x * x)} − ${b} × ${x} = ${f(a * x * x)} − ${f(b * x)}`, `Résultat : ${f(a * x * x - b * x)}`),
      `${sup(x, 2)} = ${x * x}<br>${a} × ${x * x} = ${a * x * x}<br>${b} × ${x} = ${b * x}<br>${a * x * x} − ${b * x} = ${a * x * x - b * x}`
    );
  },
  () => {
    const T: any = R(10, 35);
    return num(
      `Pour passer des degrés Celsius aux degrés Fahrenheit, on calcule 1,8${V('C')} + 32. Combien valent ${T * 5 > 100 ? 20 : T * 5 > 60 ? 15 : 10} °C en degrés Fahrenheit ?`,
      1.8 * (T * 5 > 100 ? 20 : T * 5 > 60 ? 15 : 10) + 32,
      `1,8 × ${T * 5 > 100 ? 20 : T * 5 > 60 ? 15 : 10} = ${T * 5 > 100 ? 36 : T * 5 > 60 ? 27 : 18}<br>${T * 5 > 100 ? 36 : T * 5 > 60 ? 27 : 18} + 32 = ${(T * 5 > 100 ? 36 : T * 5 > 60 ? 27 : 18) + 32}`,
      { unit: '°F' }
    );
  },
  () => {
    const v: any = R(3, 13) * 10;
    return num(
      `Sur route sèche, la distance de freinage d'une voiture est environ ${FR(`${V('v')}<sup>2</sup>`, 100)} mètres, quand ${V('v')} est la vitesse en km/h. Quelle est cette distance à ${v} km/h ?`,
      (v * v) / 100,
      `${sup(v, 2)} = ${nf(v * v)}<br>${FR(nf(v * v), 100)} = ${(v * v) / 100} m`,
      { unit: 'm' }
    );
  }
);
// la conversion Celsius est écrite plus simplement
F.b_valeur[F.b_valeur.length - 2] = () => {
  const T: any = R(1, 40);
  return num(
    `Pour passer des degrés Celsius aux degrés Fahrenheit, on calcule 1,8 × ${V('C')} + 32. Quelle température en degrés Fahrenheit correspond à ${T} °C ?`,
    rnd(1.8 * T + 32, 1),
    `1,8 × ${T} = ${nf(1.8 * T)}<br>${nf(1.8 * T)} + 32 = ${nf(1.8 * T + 32)}`,
    { unit: '°F' }
  );
};

niv('b_devfact', '122233');
add(
  'b_devfact',
  1,
  () => {
    const k: any = R(2, 9),
      a: any = R(2, 9);
    return M(
      `Développer ${k}(${X_} − ${a}).`,
      (f?: any) => row(`${k} × ${X_} − ${k} × ${f(a)} = ${f(k)}${X_} − ${f(k * a)}`),
      `${k} × ${X_} − ${k} × ${a} = ${k}${X_} − ${k * a}`
    );
  },
  () => {
    const k: any = R(2, 6),
      a: any = R(2, 9);
    return qcm(
      `Quelle est la forme développée de ${k}(${X_} + ${a}) ?`,
      `${k}${X_} + ${k * a}`,
      [`${k}${X_} + ${a}`, `${X_} + ${k * a}`, `${k + a}${X_}`],
      `${k} × ${X_} + ${k} × ${a} = ${k}${X_} + ${k * a}`
    );
  },
  () => {
    const k: any = R(2, 7),
      a: any = R(2, 9);
    return num(`Compléter le nombre manquant : ${k}(${X_} + ${a}) = ${k}${X_} + …`, k * a, `${k} × ${a} = ${k * a}`);
  }
);
add(
  'b_devfact',
  3,
  () => {
    const a: any = R(4, 12),
      k: any = R(2, 5);
    return qcm(
      `Un rectangle a pour largeur ${k} et pour longueur ${X_} + ${a}. Quelle expression développée donne son aire ?`,
      `${k}${X_} + ${k * a}`,
      [`${k}${X_} + ${a}`, `${2 * k}${X_} + ${2 * a}`, `${X_} + ${k * a}`],
      `Aire : ${k}(${X_} + ${a}) = ${k}${X_} + ${k * a}`
    );
  },
  () => {
    const a: any = pick([12, 15, 23, 34, 45]),
      k: any = pick([99, 101, 11, 9]),
      s: any = k > 50 ? 100 : 10;
    return M(
      `Calculer ${k} × ${a} à l'aide de la distributivité.`,
      (f?: any) => row(`${s} × ${a} ${k > s ? '+' : '−'} 1 × ${a} = ${f(s * a)} ${k > s ? '+' : '−'} ${f(a)}`, `Résultat : ${f(k * a)}`),
      `${k} = ${s} ${k > s ? '+' : '−'} 1<br>${nf(s * a)} ${k > s ? '+' : '−'} ${a} = ${nf(k * a)}`
    );
  }
);

niv('b_equa', '1122323');
add(
  'b_equa',
  1,
  () => {
    const a: any = R(2, 12),
      x: any = R(a + 1, 25);
    return num(`Résoudre l'équation ${X_} − ${a} = ${x - a}.`, x, `${X_} = ${x - a} + ${a}<br>${X_} = ${x}`, { pre: X_ + ' =' });
  },
  () => {
    const a: any = R(2, 9),
      x: any = R(2, 10);
    return qcm(
      `Pour résoudre ${a}${X_} = ${a * x}, quelle opération faut-il faire ?`,
      `diviser ${a * x} par ${a}`,
      [`soustraire ${a} à ${a * x}`, `multiplier ${a * x} par ${a}`, `ajouter ${a} à ${a * x}`],
      `${X_} = ${FR(a * x, a)} = ${x}`
    );
  }
);
add(
  'b_equa',
  3,
  () => {
    const e: any = R(5, 12),
      p: any = R(2, 6),
      n: any = R(3, 9),
      T: any = e + p * n;
    return M(
      `Une carte de piscine coûte ${e} €, puis chaque entrée coûte ${p} €. ${pr()} a payé ${T} € en tout. Trouver le nombre d'entrées ${X_}.`,
      (f?: any) => row(`équation : ${f(p)}${X_} + ${f(e)} = ${T}`, `${p}${X_} = ${f(p * n)}`, `${X_} = ${f(n)}`),
      `${p}${X_} + ${e} = ${T}<br>${T} − ${e} = ${p * n}<br>${FR(p * n, p)} = ${n}`
    );
  },
  () => {
    const w: any = R(3, 9),
      L: any = w + R(2, 6);
    return num(
      `Un rectangle a un périmètre de ${2 * (L + w)} cm et une longueur de ${L} cm. Quelle est sa largeur ?`,
      w,
      `2 × longueur : ${2 * L} cm<br>${2 * (L + w)} − ${2 * L} = ${2 * w}<br>${FR(2 * w, 2)} = ${w} cm`,
      { unit: 'cm' }
    );
  },
  () => {
    const a: any = pick([2, 4, 5]),
      x: any = pick([0.5, 1.5, 2.5, 3.5]),
      b: any = R(1, 9);
    return num(
      `Résoudre l'équation ${a}${X_} + ${b} = ${nf(a * x + b)}.`,
      x,
      `${a}${X_} = ${nf(a * x + b)} − ${b} = ${nf(a * x)}<br>${X_} = ${FR(nf(a * x), a)} = ${nf(x)}`,
      { pre: X_ + ' =' }
    );
  }
);

niv('b_prog', '13321');
add('b_prog', 1, () => {
  const a: any = R(2, 9),
    b: any = R(2, 5),
    n: any = R(2, 9);
  return num(
    `Appliquer ce programme au nombre ${n}.${progBox(['Choisir un nombre', `Ajouter ${a}`, `Multiplier le résultat par ${b}`])}`,
    (n + a) * b,
    `${n} + ${a} = ${n + a}<br>${n + a} × ${b} = ${(n + a) * b}`
  );
});
add('b_prog', 1, () => {
  const T: any = [
    ['Ajouter 5', `${X_} + 5`],
    ['Multiplier par 5', `5${X_}`],
    ['Soustraire 5', `${X_} − 5`],
    ['Calculer son carré', `${X_}<sup>2</sup>`]
  ];
  return match(`On part du nombre ${X_}. Associer chaque instruction à l'expression obtenue.`, T, T.map((t?: any) => `${t[0]} : ${t[1]}`).join('<br>'));
});
add(
  'b_prog',
  2,
  () => {
    const n: any = -R(1, 6),
      a: any = R(2, 5),
      b: any = R(3, 12);
    return M(
      `Appliquer ce programme au nombre ${nf(n)}.${progBox(['Choisir un nombre', `Multiplier par ${a}`, `Ajouter ${b}`])}`,
      (f?: any) => row(`${nf(n)} × ${a} = ${f(n * a)}`, `Résultat final : ${f(n * a + b)}`),
      `${nf(n)} × ${a} = ${nf(n * a)}<br>${nf(n * a)} + ${b} = ${nf(n * a + b)}`
    );
  },
  () => {
    const a: any = R(2, 6),
      b: any = R(2, 9);
    return qcm(
      `On choisit le nombre ${X_} au départ. Quelle expression obtient-on ?${progBox(['Choisir un nombre', `Multiplier par ${a}`, `Ajouter ${b}`])}`,
      `${a}${X_} + ${b}`,
      [`${a}(${X_} + ${b})`, `${a + b}${X_}`, `${X_} + ${a * b}`],
      `${X_} × ${a} = ${a}${X_}<br>On ajoute ${b} : ${a}${X_} + ${b}`
    );
  },
  () => {
    const s: any = pick([10, 20]),
      n: any = R(3, 15),
      r: any = n > s / 2;
    return qcm(
      `${`On exécute ce script avec ${X_} = ${n}. Que dit le lutin ?`}${progBox([`si ${X_} > ${s / 2} alors`, '&emsp;dire « grand »', 'sinon', '&emsp;dire « petit »'])}`,
      r ? '« grand »' : '« petit »',
      ['« grand »', '« petit »'],
      `${n} ${r ? '&gt;' : n === s / 2 ? '=' : '&lt;'} ${s / 2} : la condition est ${r ? 'vraie' : 'fausse'}.`
    );
  }
);
add('b_prog', 3, () => {
  const k: any = R(2, 5),
    n: any = R(2, 6),
    a: any = R(1, 9);
  return num(
    `Quelle est la valeur de ${V('s')} à la fin du script ?${progBox([`mettre ${V('s')} à ${a}`, `répéter ${n} fois :`, `&emsp;ajouter ${k} à ${V('s')}`])}`,
    a + n * k,
    `On ajoute ${n} fois ${k} : ${n} × ${k} = ${n * k}<br>${a} + ${n * k} = ${a + n * k}`
  );
});
add('b_prog', 3, () => {
  const a: any = R(2, 5),
    n: any = R(3, 9);
  return qcm(
    `${pr()} affirme : « Avec ce programme, on retrouve toujours le nombre de départ. »${progBox(['Choisir un nombre', `Ajouter ${a}`, 'Multiplier par 2', `Soustraire ${2 * a}`])}Que penser de cette phrase ?`,
    'Elle est fausse : on obtient le double du nombre.',
    ['Elle est juste.', `Elle est fausse : on obtient toujours ${2 * a}.`],
    `Avec ${X_} : 2(${X_} + ${a}) − ${2 * a} = 2${X_} + ${2 * a} − ${2 * a} = 2${X_}`
  );
});

niv('b_instr', '12132');
add('b_instr', 1, () => {
  const s: any = shuffle([
    ['avancer de 50 pas', 'tracer un segment'],
    ['tourner à droite de 90 degrés', 'changer de direction'],
    ['répéter 4 fois', 'recommencer les mêmes actions'],
    ["stylo en position d'écriture", 'commencer à dessiner']
  ]);
  return match('Associer chaque instruction à son effet.', s, s.map((x?: any) => x.join(' : ')).join('<br>'));
});
add('b_instr', 1, () => {
  const x: any = R(1, 4),
    y: any = R(1, 3),
    dx: any = R(1, 3),
    dy: any = R(1, 3),
    r: any = repere({ x0: 0, x1: 8, y0: 0, y1: 7, u: 26, pts: [[x, y, 'R']] });
  return place(
    `Un robot est au point R. Placer son point d'arrivée.${progBox([`avancer de ${dx} vers la droite`, `avancer de ${dy} vers le haut`])}`,
    r,
    [x + dx, y + dy],
    `Abscisse : ${x} + ${dx} = ${x + dx}<br>Ordonnée : ${y} + ${dy} = ${y + dy}`
  );
});
add('b_instr', 2, () => {
  const L: any = pick([60, 80, 100]),
    l: any = pick([30, 40, 50]);
  return M(
    `Compléter le script qui trace un rectangle de ${L} pas sur ${l} pas.`,
    (f?: any) =>
      progBox([
        `répéter ${f(2, { w: 3 })} fois :`,
        `&emsp;avancer de ${L} pas`,
        '&emsp;tourner à droite de 90 degrés',
        `&emsp;avancer de ${f(l, { w: 3 })} pas`,
        `&emsp;tourner à droite de ${f(90, { w: 3 })} degrés`
      ]),
    `Un rectangle a deux longueurs et deux largeurs : on répète 2 fois.`
  );
});
add(
  'b_instr',
  3,
  () => {
    const n: any = pick([3, 4, 5, 6]),
      c: any = pick([40, 50, 60]),
      k: any = pick([90, 60, 72, 120].filter((a?: any) => a !== 360 / n));
    return qcm(
      `${pr()} veut tracer un polygone régulier à ${n} côtés avec ce script, mais la figure ne se ferme pas.${progBox([`répéter ${n} fois :`, `&emsp;avancer de ${c} pas`, `&emsp;tourner à droite de ${k} degrés`])}Quelle correction faut-il faire ?`,
      `Écrire ${360 / n} à la place de ${k}.`,
      [`Écrire ${n + 1} à la place de ${n}.`, `Écrire ${2 * c} à la place de ${c}.`],
      `L'angle doit être ${FR(360, n)} = ${360 / n} degrés.`
    );
  },
  () => {
    const n: any = pick([4, 6, 5]),
      P_: any = n * pick([20, 30, 40, 50]);
    return num(
      `Ce script doit tracer une figure de périmètre ${P_} pas. Par quel nombre faut-il remplacer les pointillés ?${progBox([`répéter ${n} fois :`, '&emsp;avancer de … pas', `&emsp;tourner à droite de ${360 / n} degrés`])}`,
      P_ / n,
      `${FR(P_, n)} = ${P_ / n} pas`,
      { unit: 'pas' }
    );
  },
  () => {
    const a: any = R(3, 6),
      b: any = R(2, 5),
      n: any = R(2, 4),
      h: any = n * b + R(1, 9);
    return M(
      `Un drone part à ${h} m de hauteur. Donner sa position à la fin.${progBox([`répéter ${n} fois :`, `&emsp;avancer de ${a} m vers la droite`, `&emsp;descendre de ${b} m`])}`,
      (f?: any) => row(`déplacement vers la droite : ${f(n * a, { w: 3 })} m`, `hauteur : ${f(h - n * b, { w: 3 })} m`),
      `Vers la droite : ${n} × ${a} = ${n * a} m<br>Hauteur : ${h} − ${n} × ${b} = ${h - n * b} m`
    );
  }
);

/* ---------- Espace et géométrie ---------- */
niv('b_repere', '111222');
add('b_repere', 1, () => {
  const x: any = nz(-4, 4),
    y: any = nz(-3, 3),
    k: any = alea() < 0.5;
  return num(
    `Quelle est ${k ? "l'abscisse" : "l'ordonnée"} du point P ?`,
    k ? x : y,
    k ? `L'abscisse se lit sur l'axe horizontal : ${nf(x)}` : `L'ordonnée se lit sur l'axe vertical : ${nf(y)}`,
    { fig: repere({ ...REP, pts: [[x, y, 'P']] }).html }
  );
});
add(
  'b_repere',
  3,
  () => {
    const x: any = R(-4, 0),
      y: any = R(-3, 0),
      a: any = R(2, 4),
      b: any = R(2, 3),
      P1: any = [
        [x, y, 'A'],
        [x + a, y, 'B'],
        [x + a, y + b, 'C']
      ];
    return place(
      'Placer le point D pour que ABCD soit un rectangle.',
      repere({ ...REP, pts: P1 }),
      [x, y + b],
      `D a la même abscisse que A et la même ordonnée que C : D(${nf(x)} ; ${nf(y + b)}).`
    );
  },
  () => {
    const x: any = 2 * R(-2, 0),
      y: any = 2 * R(-1, 0),
      a: any = 2 * R(1, 2),
      b: any = 2;
    return M(
      'Lire les coordonnées de A et de B, puis celles du milieu I du segment [AB].',
      (f?: any) =>
        row(
          `A ( ${f(x, { w: 3 })} ; ${f(y, { w: 3 })} )`,
          `B ( ${f(x + a, { w: 3 })} ; ${f(y + b, { w: 3 })} )`,
          `I ( ${f(x + a / 2, { w: 3 })} ; ${f(y + b / 2, { w: 3 })} )`
        ),
      `A(${nf(x)} ; ${nf(y)}) et B(${nf(x + a)} ; ${nf(y + b)})<br>I est au milieu : I(${nf(x + a / 2)} ; ${nf(y + b / 2)})`,
      {
        fig: repere({
          ...REP,
          pts: [
            [x, y, 'A'],
            [x + a, y + b, 'B']
          ],
          lines: [
            {
              p: [
                [x, y],
                [x + a, y + b]
              ]
            }
          ]
        }).html
      }
    );
  },
  () => {
    const L: any = [
        ['L', 'le lycée'],
        ['G', 'la gare'],
        ['P', 'la piscine']
      ],
      pts: any = [
        [nz(-4, -1), nz(1, 3)],
        [nz(1, 4), nz(1, 3)],
        [nz(-3, 3), nz(-3, -1)]
      ],
      i: any = R(0, 2);
    return M(
      `Ce repère représente le plan d'une ville : L pour le lycée, G pour la gare, P pour la piscine. Donner les coordonnées ${['du lycée', 'de la gare', 'de la piscine'][i]}.`,
      (f?: any) => row(`${L[i][0]} ( ${f(pts[i][0], { w: 3 })} ; ${f(pts[i][1], { w: 3 })} )`),
      `Abscisse : ${nf(pts[i][0])}<br>Ordonnée : ${nf(pts[i][1])}`,
      { fig: repere({ ...REP, pts: pts.map((p?: any, k?: any) => [...p, L[k][0]]) }).html }
    );
  },
  () => {
    const x: any = nz(-3, 3),
      y: any = nz(-2, 2),
      a: any = nz(-2, 2),
      b: any = nz(-1, 1);
    return place(
      `Un pion est au point A. On le déplace de ${pl(Math.abs(a), 'carreau').replace('carreaus', 'carreaux')} vers la ${a > 0 ? 'droite' : 'gauche'} et de 1 carreau vers le ${b > 0 ? 'haut' : 'bas'}. Placer son point d'arrivée.`,
      repere({ ...REP, x0: -6, x1: 6, pts: [[x, y, 'A']] }),
      [x + a, y + b],
      `Le pion arrive au point (${nf(x + a)} ; ${nf(y + b)}).`
    );
  }
);

niv('b_codage', '111222');
add('b_codage', 1, () =>
  qcm(
    "Que signifie le petit carré dessiné dans un coin d'une figure ?",
    "L'angle est droit.",
    ['Les côtés sont égaux.', 'La figure est un carré.', 'Les droites sont parallèles.'],
    "Le petit carré est le codage de l'angle droit.",
    { fig: codeFig(pick(['rectangle_t', 'rectangle_q'])) }
  )
);
add(
  'b_codage',
  3,
  () => {
    const c: any = R(4, 12),
      k: any = pick(['carre', 'losange']);
    return num(
      `Un côté de cette figure mesure ${c} cm. Calculer le périmètre à l'aide du codage.`,
      4 * c,
      `Les quatre côtés portent le même codage : ils sont égaux.<br>4 × ${c} = ${4 * c} cm`,
      { unit: 'cm', fig: codeFig(k) }
    );
  },
  () => {
    const a: any = R(5, 12),
      b: any = R(3, 9),
      P_: any = 2 * a + b;
    return num(
      `Le périmètre de ce triangle est ${P_} cm. Les deux côtés codés mesurent ${a} cm chacun. Combien mesure le troisième côté ?`,
      b,
      `2 × ${a} = ${2 * a}<br>${P_} − ${2 * a} = ${b} cm`,
      { unit: 'cm', fig: codeFig('isocele') }
    );
  },
  () =>
    qcm(
      `${pr()} affirme : « Cette figure est un carré, car ses quatre côtés sont égaux. » Que penser de cette phrase ?`,
      "Elle est fausse : aucun angle droit n'est codé.",
      ['Elle est juste.', 'Elle est fausse : les côtés ne sont pas égaux.'],
      "Quatre côtés égaux donnent un losange. Il faut aussi un angle droit pour affirmer que c'est un carré.",
      { fig: codeFig('losange') }
    ),
  () => {
    const c: any = R(3, 9);
    return qcm(
      `Un point M est placé sur la médiatrice (d) de [AB]. On sait que MA = ${c} cm. Que peut-on dire de MB ?`,
      `MB = ${c} cm`,
      [`MB = ${2 * c} cm`, `MB = ${nf(c / 2)} cm`, 'On ne peut rien dire.'],
      'Tout point de la médiatrice est à la même distance de A et de B.',
      { fig: codeFig('mediatrice') }
    );
  }
);

niv('b_angles', '112212');
add('b_angles', 1, () =>
  check(
    "Cocher les mesures d'angles aigus.",
    some([15, 42, 60, 75, 89], 2).map((x?: any) => x + '°'),
    some([90, 100, 135, 180], 3).map((x?: any) => x + '°'),
    'Un angle aigu mesure moins de 90°.'
  )
);
add('b_angles', 2, () => {
  const a: any = R(30, 150);
  return qcm(
    `L'angle de ${a}° et l'angle b sont côte à côte et forment un angle plat. Comment appelle-t-on ces deux angles ?`,
    'des angles adjacents et supplémentaires',
    ['des angles opposés par le sommet', 'des angles droits', 'des angles nuls'],
    'Ils ont un côté commun (adjacents) et leur somme est 180° (supplémentaires).',
    { fig: croixFig(R(38, 55) + '°', 'b', '').replace(/>(\d+)°</, `>${a}°<`) }
  );
});
F.b_angles[F.b_angles.length - 1] = () => {
  const a: any = R(38, 58);
  return qcm(
    `L'angle de ${a}° et l'angle b forment ensemble un angle plat. Comment appelle-t-on ces deux angles ?`,
    'des angles adjacents et supplémentaires',
    ['des angles opposés par le sommet', 'des angles droits', 'des angles nuls'],
    'Ils ont un côté commun (adjacents) et leur somme est 180° (supplémentaires).',
    { fig: croixFig(a + '°', 'b', '') }
  );
};
add(
  'b_angles',
  3,
  () => {
    const h: any = R(1, 5);
    return M(
      `Il est ${h} h pile. Calculer l'angle entre les deux aiguilles d'une horloge.`,
      (f?: any) => row(`angle entre deux heures qui se suivent : ${f(30)} °`, `angle entre les aiguilles : ${f(30 * h)} °`),
      `Un tour complet mesure 360° pour 12 heures : ${FR(360, 12)} = 30°<br>${h} × 30 = ${30 * h}°`
    );
  },
  () => {
    const a: any = R(20, 70);
    return num(`Un angle droit est partagé en deux angles. L'un mesure ${a}°. Combien mesure l'autre ?`, 90 - a, `90 − ${a} = ${90 - a}°`, { unit: '°' });
  },
  () => {
    const a: any = R(38, 58);
    return qcm(
      `Sur cette figure, ${pr()} affirme que l'angle c mesure ${180 - a}°. Que penser de cette réponse ?`,
      `Elle est fausse : l'angle c mesure ${a}°.`,
      ['Elle est juste.', 'On ne peut pas savoir.'],
      'Les deux angles sont opposés par le sommet : ils sont égaux.',
      { fig: croixFig(a + '°', '', 'c') }
    );
  },
  () => {
    const n: any = pick([3, 4, 5, 6, 8, 9, 10, 12]);
    return num(
      `Une pizza ronde est partagée en ${n} parts égales. Quelle est la mesure de l'angle au centre de chaque part ?`,
      360 / n,
      `Un tour complet mesure 360°.<br>${FR(360, n)} = ${360 / n}°`,
      { unit: '°' }
    );
  }
);

niv('b_somang', '123221');
add('b_somang', 1, () => {
  const a: any = R(3, 8) * 10,
    b: any = R(3, 8) * 10;
  return qcm(
    `Un triangle a deux angles de ${a}° et ${b}°. Combien mesure le troisième angle ?`,
    `${180 - a - b}°`,
    [`${a + b}°`, `${360 - a - b}°`, `${190 - a - b}°`],
    `${a} + ${b} = ${a + b}<br>180 − ${a + b} = ${180 - a - b}°`,
    { fig: triAng([a + '°', b + '°', '?'], ['A', 'B', 'C']) }
  );
});
add('b_somang', 1, () => {
  const [n, w]: any = pick([
    ["d'un triangle", '180°'],
    ["d'un triangle rectangle", '180°'],
    ["d'un triangle isocèle", '180°']
  ]);
  return qcm(`Combien vaut la somme des angles ${n} ?`, w, ['90°', '360°', '100°'], "La somme des angles d'un triangle est toujours 180°.", {
    fig: triAng(['', '', ''], ['A', 'B', 'C'])
  });
});
add(
  'b_somang',
  3,
  () => {
    const c: any = 2 * R(15, 70),
      a: any = (180 - c) / 2;
    return num(
      `Un toit a la forme d'un triangle isocèle. L'angle au sommet C mesure ${c}°. Combien mesure l'angle en A ?`,
      a,
      `180 − ${c} = ${180 - c}<br>Les deux angles à la base sont égaux : ${FR(180 - c, 2)} = ${a}°`,
      { unit: '°', fig: isoFig('?') }
    );
  },
  () => {
    const a: any = R(35, 65),
      b: any = 90 - a,
      v: any = alea() < 0.5,
      B: any = v ? b : b + pick([5, -5, 8]);
    return qcm(
      `Un triangle a un angle de ${a}° et un angle de ${B}°. Est-il rectangle ?`,
      v ? 'Oui' : 'Non',
      ['Oui', 'Non'],
      `${a} + ${B} = ${a + B}<br>180 − ${a + B} = ${180 - a - B}°${v ? ' : le troisième angle est droit.' : '. Aucun angle ne mesure 90°.'}`,
      { fig: triAng([a + '°', B + '°', '?'], ['A', 'B', 'C']) }
    );
  },
  () => {
    const a: any = R(40, 70),
      b: any = R(40, 70);
    return M(
      "Les points A, B et D sont alignés. Calculer l'angle en C, puis l'angle situé en B entre [BC] et [BD].",
      (f?: any) => row(`angle en C : ${f(180 - a - b)} °`, `angle demandé : ${f(180 - b)} °`),
      `180 − ${a} − ${b} = ${180 - a - b}°<br>L'angle en B du triangle et l'angle demandé forment un angle plat : 180 − ${b} = ${180 - b}°`,
      {
        fig: svg(
          320,
          175,
          pg([
            [40, 140],
            [215, 140],
            [105, 28]
          ]) +
            ln(215, 140, 305, 140) +
            tx(28, 154, 'A', { s: 17 }) +
            tx(215, 162, 'B', { s: 17 }) +
            tx(105, 20, 'C', { s: 17 }) +
            tx(300, 162, 'D', { s: 17 }) +
            tx(70, 133, a + '°', { c: ORA, s: 14 }) +
            tx(172, 133, b + '°', { c: ORA, s: 14 }) +
            tx(232, 128, '?', { c: ORA, s: 15 }),
          'Triangle prolongé',
          320
        )
      }
    );
  }
);

niv('b_solides', '11222');
add('b_solides', 1, () => {
  const g: any = pick(Object.keys(SOL)),
    T: any = {
      cube: '6 faces carrées',
      pave: '6 faces rectangulaires',
      prisme: 'deux bases triangulaires parallèles',
      cylindre: 'deux bases en forme de disque',
      cone: 'une base en forme de disque et un sommet',
      pyramide: 'une base polygonale et des faces triangulaires'
    };
  return qcm(
    'Quelle description correspond à ce solide ?',
    T[g],
    some(
      Object.keys(T).filter((k?: any) => k !== g && !(g === 'cube' && k === 'pave')),
      3
    ).map((k?: any) => T[k]),
    `C'est ${SOL[g][0]} : ${T[g]}.`,
    { fig: solFig(g) }
  );
});
add('b_solides', 1, () => {
  const k: any = pick(['cube', 'pave', 'cylindre', 'cone', 'pyramide']),
    v: any = alea() < 0.5,
    w: any = v ? k : pick(Object.keys(SOL).filter((x?: any) => x !== k && !(k === 'cube' && x === 'pave')));
  return vf(`Vrai ou faux ? Ce solide est ${SOL[w][0]}.`, v, `C'est ${SOL[k][0]}.`, { fig: solFig(k) });
});
add(
  'b_solides',
  3,
  () => {
    const T: any = some(
      [
        ['une tente à toit triangulaire', 'un prisme droit'],
        ['un rouleau de papier essuie-tout', 'un cylindre'],
        ['un chapeau de fête pointu', 'un cône'],
        ['un carton de déménagement', 'un pavé droit'],
        ["le toit pointu d'une tour carrée", 'une pyramide']
      ],
      4
    );
    return match('Associer chaque objet au solide qui le modélise.', T, T.map((t?: any) => t.join(' : ')).join('<br>'));
  },
  () => {
    const a: any = R(3, 50);
    return num(
      `On fabrique un cube avec des tiges de métal. Chaque arête mesure ${a} cm. Quelle longueur totale de tige faut-il ?`,
      12 * a,
      `Un cube a 12 arêtes.<br>12 × ${a} = ${12 * a} cm`,
      { unit: 'cm', fig: solFig('cube') }
    );
  },
  () => {
    const T: any = [
      ['un cube', 'six carrés'],
      ['un cylindre', 'deux disques et un rectangle'],
      ['une pyramide à base carrée', 'un carré et quatre triangles'],
      ['un prisme droit à base triangulaire', 'deux triangles et trois rectangles']
    ];
    return match('Associer chaque solide à son patron.', T, T.map((t?: any) => t.join(' : ')).join('<br>'));
  },
  () => {
    const a: any = R(2, 12);
    return M(
      `On peint toutes les faces d'un cube d'arête ${a} cm. Calculer l'aire à peindre.`,
      (f?: any) => row(`aire d'une face : ${f(a * a)} cm²`, `aire totale : ${f(6 * a * a)} cm²`),
      `${a} × ${a} = ${a * a} cm²<br>Un cube a 6 faces : 6 × ${a * a} = ${6 * a * a} cm²`,
      { fig: solFig('cube') }
    );
  }
);

niv('b_transfo', '111232');
add('b_transfo', 1, () => {
  const v: any = alea() < 0.5,
    k: any = pick(Object.keys(TR)),
    n: any = { axiale: 'une symétrie axiale', centrale: 'une symétrie centrale', translation: 'une translation' },
    w: any = v ? k : pick(Object.keys(TR).filter((x?: any) => x !== k));
  return vf(`Vrai ou faux ? On passe de la figure 1 à la figure 2 par ${n[w]}.`, v, `C'est ${n[k]}. ${TR[k][1]}`, { fig: transFig(k) });
});
add('b_transfo', 2, () => {
  const x: any = R(-4, 1),
    y: any = R(-3, 0),
    a: any = R(1, 3),
    b: any = R(1, 3);
  return place(
    `Une translation déplace chaque point de ${a} vers la droite et de ${b} vers le haut. Placer l'image du point A.`,
    repere({ ...REP, pts: [[x, y, 'A']] }),
    [x + a, y + b],
    `L'image de A a pour coordonnées (${nf(x + a)} ; ${nf(y + b)}).`
  );
});
add(
  'b_transfo',
  3,
  () => {
    const T: any = some(
      [
        ["les deux ailes d'un papillon", 'symétrie axiale'],
        ['un ascenseur qui monte', 'translation'],
        ['la lettre S, identique après un demi-tour', 'symétrie centrale']
      ],
      3
    );
    return match('Associer chaque situation à une transformation.', T, T.map((t?: any) => t.join(' : ')).join('<br>'));
  },
  () => {
    const a: any = R(4, 9),
      b: any = R(3, 8);
    return M(
      `Un rectangle de ${a} cm sur ${b} cm a pour image un autre rectangle par une symétrie centrale. Compléter pour le rectangle image.`,
      (f?: any) => row(`périmètre : ${f(2 * (a + b))} cm`, `aire : ${f(a * b)} cm²`),
      `La symétrie conserve les longueurs et les aires.<br>2 × (${a} + ${b}) = ${2 * (a + b)} cm<br>${a} × ${b} = ${a * b} cm²`
    );
  },
  () => {
    const L: any = some(['A', 'H', 'M', 'T', 'V'], 2),
      b: any = some(['F', 'G', 'P', 'R'], 2);
    return check(
      'Cocher les lettres qui ont un axe de symétrie vertical.',
      L,
      b,
      'On imagine un pliage de haut en bas au milieu de la lettre : les deux moitiés doivent se superposer.'
    );
  }
);

niv('b_pyth', '1122133');
add('b_pyth', 1, () => {
  const [A, B, C]: any = pick(TRI);
  return qcm(
    "Quelle est l'hypoténuse de ce triangle rectangle ?",
    `[${A}${C}]`,
    [`[${A}${B}]`, `[${B}${C}]`],
    `L'hypoténuse est en face de l'angle droit : [${A}${C}].`,
    { fig: triFig({ a: '', b: '', c: '', names: [A, B, C] }) }
  );
});
add(
  'b_pyth',
  3,
  () => {
    const [p, q, r]: any = pick([
        [3, 4, 5],
        [4, 3, 5],
        [6, 8, 10],
        [5, 12, 13],
        [8, 15, 17],
        [15, 8, 17]
      ]),
      k: any = pick([0.5, 1]),
      n: any = (x?: any) => nf(x * k);
    return num(
      `Une échelle [AC] est posée contre un mur [AB] de ${n(p)} m. Son pied C est à ${n(q)} m du mur. Quelle est la longueur de l'échelle ?`,
      r * k,
      `AC<sup>2</sup> = ${nf(p * p * k * k)} + ${nf(q * q * k * k)} = ${nf(r * r * k * k)}<br>AC = ${RAC(nf(r * r * k * k))} = ${n(r)} m`,
      { unit: 'm', fig: triFig({ a: n(p) + ' m', b: n(q) + ' m', c: '?' }) }
    );
  },
  () => {
    const k: any = pick([2, 3, 4, 5, 6, 10]),
      [p, q, r]: any = pick([
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17]
      ]).map((x?: any) => x * k);
    return M(
      `Pour aller de A à C, on peut suivre le trottoir par B ou couper à travers le parc. Combien de mètres gagne-t-on en coupant ?`,
      (f?: any) => row(`trajet par B : ${f(p + q)} m`, `trajet direct AC : ${f(r)} m`, `distance gagnée : ${f(p + q - r)} m`),
      `${p} + ${q} = ${p + q} m<br>AC<sup>2</sup> = ${nf(p * p)} + ${nf(q * q)} = ${nf(r * r)}, donc AC = ${r} m<br>${p + q} − ${r} = ${p + q - r} m`,
      { fig: triFig({ a: p + ' m', b: q + ' m', c: '?' }) }
    );
  }
);

niv('b_thales', '122113');
add('b_thales', 1, () => {
  const s: any = ['AM', 'AN', 'MN'];
  return match(
    'Les droites (MN) et (BC) sont parallèles. Associer chaque côté du petit triangle au côté correspondant du grand triangle.',
    [
      ['[AM]', '[AB]'],
      ['[AN]', '[AC]'],
      ['[MN]', '[BC]']
    ],
    'M est sur [AB], N est sur [AC], et [MN] est parallèle à [BC].',
    { fig: thalesFig() }
  );
});
add('b_thales', 2, () => {
  const k: any = pick([2, 3, 5]),
    an: any = R(2, 6),
    mn: any = R(2, 6),
    am: any = R(2, 5);
  return M(
    `(MN) et (BC) sont parallèles. Compléter le tableau des longueurs, en cm.`,
    (f?: any) =>
      tab([
        ['Petit triangle', `AM = ${am}`, `AN = ${an}`, `MN = ${mn}`],
        ['Grand triangle', `AB = ${am * k}`, `AC = ${f(an * k, { w: 3 })}`, `BC = ${f(mn * k, { w: 3 })}`]
      ]),
    `${FR(am * k, am)} = ${k}<br>AC = ${an} × ${k} = ${an * k} cm<br>BC = ${mn} × ${k} = ${mn * k} cm`,
    { fig: thalesFig() }
  );
});
add(
  'b_thales',
  3,
  () => {
    const am: any = R(2, 5),
      k: any = pick([2, 3]),
      mn: any = R(3, 6);
    return qcm(
      `(MN) et (BC) sont parallèles. AM = ${am} cm, AB = ${am * k} cm et MN = ${mn} cm. ${pr()} trouve BC = ${mn - 1} cm. Que penser de ce résultat ?`,
      'Il est impossible : BC doit être plus grand que MN.',
      ['Il est juste.', 'Il est possible, mais il faut mesurer.'],
      `Le grand triangle est un agrandissement du petit : BC = ${mn} × ${k} = ${mn * k} cm`,
      { fig: thalesFig() }
    );
  },
  () => {
    const am: any = R(2, 4),
      k: any = pick([2, 3]),
      mn: any = R(2, 5);
    return num(
      `(MN) et (BC) sont parallèles. AM = ${am} cm, AB = ${am * k} cm et BC = ${mn * k} cm. Calculer MN.`,
      mn,
      `${FR('AM', 'AB')} = ${FR('MN', 'BC')}<br>MN = ${FR(`${am} × ${mn * k}`, am * k)} = ${mn} cm`,
      { unit: 'cm', fig: thalesFig() }
    );
  },
  () => {
    const h: any = pick([1.5, 1.6, 1.8]),
      k: any = R(4, 9),
      am: any = 2;
    return M(
      `Une personne [MN] de ${nf(h)} m et une tour [BC] sont verticales. Leurs ombres se terminent au même point A. AM = ${am} m et AB = ${am * k} m. Compléter.`,
      (f?: any) => row(`AB est ${f(k)} fois plus grand que AM.`, `hauteur de la tour : ${f(rnd(h * k, 2))} m`),
      `${FR(am * k, am)} = ${k}<br>${nf(h)} × ${k} = ${nf(h * k)} m`,
      { fig: tourFig }
    );
  }
);

niv('b_cos', '112321');
add('b_cos', 1, () => {
  const [A, B, C]: any = pick(TRI);
  return qcm(
    `Quelle égalité est vraie pour l'angle en ${C} ?`,
    `cos(${C}) = ${FR(B + C, A + C)}`,
    [`cos(${C}) = ${FR(A + B, A + C)}`, `cos(${C}) = ${FR(A + C, B + C)}`, `cos(${C}) = ${FR(A + B, B + C)}`],
    `cos = ${FR('côté adjacent', 'hypoténuse')}`,
    { fig: triFig({ a: '', b: '', c: '', angle: '', names: [A, B, C] }) }
  );
});
add('b_cos', 2, () => {
  const [A, B, C]: any = pick(TRI),
    h: any = R(2, 9) * 10,
    c: any = pick([0.5, 0.6, 0.8, 0.9]);
  return num(
    `Le triangle ${A}${B}${C} est rectangle en ${B}. On donne ${A}${C} = ${h} cm et cos(${C}) = ${nf(c)}. Calculer ${B}${C}.`,
    h * c,
    `cos(${C}) = ${FR(B + C, A + C)}<br>${B}${C} = ${h} × ${nf(c)} = ${nf(h * c)} cm`,
    { unit: 'cm', fig: triFig({ a: '', b: '?', c: h + ' cm', angle: '', names: [A, B, C] }) }
  );
});
add(
  'b_cos',
  3,
  () => {
    const L: any = R(6, 24) / 2;
    return num(
      `Une échelle [AC] de ${nf(L)} m forme un angle de 60° avec le sol. On donne cos(60°) = 0,5. À quelle distance du mur se trouve le pied C de l'échelle ?`,
      L / 2,
      `cos(60°) = ${FR('BC', 'AC')}<br>BC = ${nf(L)} × 0,5 = ${nf(L / 2)} m`,
      { unit: 'm', fig: triFig({ a: '', b: '?', c: nf(L) + ' m', angle: '60°' }) }
    );
  },
  () => {
    const h: any = R(5, 12),
      w: any = h + R(1, 4);
    return qcm(
      `L'hypoténuse [AC] mesure ${h} cm. Avec le cosinus, ${pr()} trouve BC = ${w} cm. Que penser de ce résultat ?`,
      "Il est impossible : BC doit être plus petit que l'hypoténuse.",
      ['Il est possible.', 'Il est impossible : BC doit être égal à AC.'],
      "L'hypoténuse est le plus long côté du triangle rectangle.",
      { fig: triFig({ a: '', b: '?', c: h + ' cm', angle: '' }) }
    );
  },
  () => {
    const b: any = R(2, 40);
    return num(`On donne BC = ${b} cm et cos(60°) = 0,5. Calculer AC.`, 2 * b, `cos(60°) = ${FR('BC', 'AC')}<br>AC = ${FR(b, '0,5')} = ${2 * b} cm`, {
      unit: 'cm',
      fig: triFig({ a: '', b: b + ' cm', c: '?', angle: '60°' })
    });
  }
);

/* ---------- Grandeurs et mesures ---------- */
niv('b_conv', '1212221');
add('b_conv', 1, () => {
  const x: any = R(2, 60);
  return M(
    'Compléter.',
    (f?: any) => row(`${x} L = ${f(10 * x)} dL`, `${x} dL = ${f(10 * x)} cL`, `${x} cL = ${f(10 * x)} mL`),
    `1 L = 10 dL ; 1 dL = 10 cL ; 1 cL = 10 mL`
  );
});
add('b_conv', 2, () => {
  const x: any = R(11, 95) / 10;
  return qcm(
    `Quelle longueur est égale à ${nf(x)} m ?`,
    `${nf(x * 100)} cm`,
    [`${nf(x * 10)} cm`, `${nf(x * 1000)} cm`, `${nf(x / 10)} cm`],
    `1 m = 100 cm<br>${nf(x)} × 100 = ${nf(x * 100)} cm`
  );
});
add(
  'b_conv',
  3,
  () => {
    const a: any = R(11, 19) / 10,
      n: any = R(3, 6),
      b: any = pick([25, 30, 35, 45]);
    return num(
      `Une planche mesure ${nf(a)} m. On coupe un morceau de ${b} cm. Quelle est la longueur restante, en cm ?`,
      rnd(a * 100) - b,
      `${nf(a)} m = ${nf(a * 100)} cm<br>${nf(a * 100)} − ${b} = ${nf(a * 100 - b)} cm`,
      { unit: 'cm' }
    );
  },
  () => {
    const n: any = R(12, 30),
      m: any = pick([250, 125, 150, 200]);
    return num(
      `Un carton contient ${n} paquets de ${m} g. Quelle est la masse du contenu, en kg ?`,
      (n * m) / 1000,
      `${n} × ${m} = ${nf(n * m)} g<br>${FR(nf(n * m), '1\u202f000')} = ${nf((n * m) / 1000)} kg`,
      { unit: 'kg' }
    );
  },
  () => {
    const L: any = pick([1.5, 2, 3, 0.75]),
      v: any = pick([15, 25]);
    return num(
      `Combien de verres de ${v} cL peut-on remplir avec ${nf(L)} L de jus ?`,
      (L * 100) / v,
      `${nf(L)} L = ${nf(L * 100)} cL<br>${FR(nf(L * 100), v)} = ${nf((L * 100) / v)}`,
      { unit: 'verres' }
    );
  },
  () => {
    const t: any = pick([
      [12, 400],
      [25, 200],
      [10, 400],
      [15, 200]
    ]);
    return num(
      `Un tour de piste mesure ${t[1]} m. ${pr()} fait ${t[0]} tours. Quelle distance a été parcourue, en km ?`,
      (t[0] * t[1]) / 1000,
      `${t[0]} × ${t[1]} = ${nf(t[0] * t[1])} m<br>${nf(t[0] * t[1])} m = ${nf((t[0] * t[1]) / 1000)} km`,
      { unit: 'km' }
    );
  }
);
{
  const f: any = F.b_conv[F.b_conv.length - 2];
  F.b_conv[F.b_conv.length - 2] = (l?: any) => {
    let q: any;
    do q = f(l);
    while (q.a % 1);
    return q;
  };
} // un nombre entier de verres

niv('b_convav', '121323');
add(
  'b_convav',
  1,
  () => {
    const [a, b, k]: any = pick([
      ['m²', 'dm²', 100],
      ['dm²', 'cm²', 100],
      ['cm²', 'mm²', 100]
    ]);
    return qcm(
      `Combien de ${b} y a-t-il dans 1 ${a} ?`,
      String(k),
      ['10', '1\u202f000', '10\u202f000'],
      `1 ${a} est un carré de 10 sur 10 : 10 × 10 = 100 ${b}`
    );
  },
  () => {
    const x: any = R(2, 60);
    return num(`Convertir ${x} dm³ en cm³.`, x * 1000, `1 dm³ = 1 000 cm³<br>${x} × 1 000 = ${nf(x * 1000)} cm³`, { unit: 'cm³' });
  }
);
add('b_convav', 2, () => {
  const x: any = R(2, 9),
    [a, b, k]: any = pick([
      ['cm²', 'm²', 1e4],
      ['mm²', 'cm²', 100],
      ['dm³', 'm³', 1000],
      ['cm³', 'dm³', 1000]
    ]);
  return num(`Convertir ${nf(x * k)} ${a} en ${b}.`, x, `${nf(k)} ${a} = 1 ${b}<br>${FR(nf(x * k), nf(k))} = ${x} ${b}`, { unit: b });
});
add(
  'b_convav',
  3,
  () => {
    const v: any = pick([1.5, 2, 2.5, 3]),
      s: any = pick([10, 5, 20]);
    return num(
      `Un récupérateur d'eau contient ${nf(v)} m³. Combien d'arrosoirs de ${s} L peut-on remplir ?`,
      (v * 1000) / s,
      `${nf(v)} m³ = ${nf(v * 1000)} L<br>${FR(nf(v * 1000), s)} = ${nf((v * 1000) / s)}`,
      { unit: 'arrosoirs' }
    );
  },
  () => {
    const L: any = R(3, 30);
    return num(
      `Un mur de ${L} m² est couvert avec des carreaux de 100 cm² chacun. Combien de carreaux faut-il ?`,
      L * 100,
      `1 m² = 10 000 cm²<br>${L} m² = ${nf(L * 1e4)} cm²<br>${FR(nf(L * 1e4), 100)} = ${L * 100}`,
      { unit: 'carreaux' }
    );
  }
);

niv('b_durees', '121211');
add('b_durees', 2, () => {
  const h: any = R(1, 4),
    m: any = pick([10, 20, 25, 40]),
    k: any = pick([45, 50, 55]);
  return M(
    `Calculer ${h} h ${m} min + ${k} min.`,
    (f?: any) => row(`${f(Math.floor((h * 60 + m + k) / 60), { w: 3 })} h ${f((m + k) % 60, { w: 3 })} min`),
    `${m} + ${k} = ${m + k} min${m + k >= 60 ? ` = 1 h ${m + k - 60} min` : ''}<br>Total : ${Math.floor((h * 60 + m + k) / 60)} h ${(m + k) % 60} min`
  );
});
add('b_durees', 2, () => {
  const s: any = shuffle([
    [45, '45 min'],
    [60, '1 h'],
    [90, '1,5 h'],
    [100, '100 min'],
    [120, '2 h'],
    [75, '1 h 15 min']
  ])
    .slice(0, 4)
    .sort((a?: any, b?: any) => a[0] - b[0]);
  return order(
    'Ranger ces durées de la plus courte à la plus longue.',
    s.map((x?: any) => x[1]),
    'On convertit tout en minutes :<br>' + s.map((x?: any) => `${x[1] === x[0] + ' min' ? '' : x[1] + ' = '}${x[0]} min`).join('<br>')
  );
});
add(
  'b_durees',
  3,
  () => {
    const a: any = R(7, 9) * 60 + pick([35, 40, 50, 55]),
      d: any = pick([75, 85, 100, 110]),
      b: any = a + d;
    return M(
      `Un train part à ${hm(a)} et arrive à ${hm(b)}. Calculer la durée du trajet.`,
      (f?: any) => row(`${f(Math.floor(d / 60), { w: 3 })} h ${f(d % 60, { w: 3 })} min`),
      `De ${hm(a)} à ${hm(a + 60)} : 1 h<br>De ${hm(a + 60)} à ${hm(b)} : ${d - 60} min`
    );
  },
  () => {
    const h: any = R(9, 17) * 60 + pick([10, 15, 30]),
      t: any = pick([25, 35, 50]),
      v: any = 15,
      st: any = h - t - v;
    return M(
      `Un rendez-vous est à ${hm(h)}. Le trajet dure ${t} min et on veut arriver ${v} min en avance. À quelle heure faut-il partir ?`,
      (f?: any) => row(`${f(Math.floor(st / 60), { w: 3 })} h ${f(st % 60, { w: 3 })}`),
      `${t} + ${v} = ${t + v} min<br>${hm(h)} − ${t + v} min = ${hm(st)}`
    );
  },
  () => {
    const n: any = R(4, 8),
      a: any = pick([30, 40, 45]),
      b: any = pick([15, 20]);
    return M(
      `Un entraînement comporte ${n} répétitions de ${a} s d'effort, suivies de ${b} s de repos. Calculer la durée totale.`,
      (f?: any) =>
        row(`durée en secondes : ${f(n * (a + b))} s`, `durée : ${f(Math.floor((n * (a + b)) / 60), { w: 3 })} min ${f((n * (a + b)) % 60, { w: 3 })} s`),
      `${a} + ${b} = ${a + b} s<br>${n} × ${a + b} = ${n * (a + b)} s<br>${n * (a + b)} = ${Math.floor((n * (a + b)) / 60)} × 60 + ${(n * (a + b)) % 60}`
    );
  },
  () => {
    const h: any = pick([1.5, 2.5, 3.5]),
      p: any = R(12, 16);
    return num(
      `${pr()} travaille ${Math.floor(h)} h 30 min et gagne ${p} € par heure. Combien d'argent a été gagné ?`,
      h * p,
      `${Math.floor(h)} h 30 min = ${nf(h)} h<br>${nf(h)} × ${p} = ${money(h * p)} €`,
      { unit: '€' }
    );
  }
);

niv('b_perim', '112222');
add(
  'b_perim',
  1,
  () => {
    const c: any = R(3, 15);
    return num(`Calculer le périmètre d'un carré de ${c} cm de côté.`, 4 * c, `4 × ${c} = ${4 * c} cm`, { unit: 'cm', fig: codeFig('carre') });
  },
  () => {
    const T: any = [
      ['carré', '4 × côté'],
      ['rectangle', '2 × (longueur + largeur)'],
      ['cercle', '2 × π × rayon']
    ];
    return match('Associer chaque figure à la formule de son périmètre.', T, T.map((t?: any) => t.join(' : ')).join('<br>'));
  }
);
add(
  'b_perim',
  3,
  () => {
    const L: any = R(20, 45),
      w: any = R(10, 18),
      p: any = R(5, 15),
      g: any = pick([2, 3]),
      P_: any = 2 * (L + w) - g;
    return M(
      `On clôture un terrain rectangulaire de ${L} m sur ${w} m, en laissant un portail de ${g} m. La clôture coûte ${p} € le mètre. Compléter.`,
      (f?: any) => row(`longueur de clôture : ${f(P_)} m`, `prix : ${f(P_ * p)} €`),
      `2 × (${L} + ${w}) = ${2 * (L + w)} m<br>${2 * (L + w)} − ${g} = ${P_} m<br>${P_} × ${p} = ${nf(P_ * p)} €`,
      { fig: rectF(L + ' m', w + ' m') }
    );
  },
  () => {
    const d: any = pick([40, 50, 60, 70]),
      n: any = pick([10, 20, 100]);
    return M(
      `Une roue de vélo a un diamètre de ${d} cm. On prend π ≈ 3. Calculer la distance parcourue en ${n} tours.`,
      (f?: any) => row(`un tour : ${f(3 * d)} cm`, `${n} tours : ${f((3 * d * n) / 100)} m`),
      `3 × ${d} = ${3 * d} cm<br>${n} × ${3 * d} = ${nf(3 * d * n)} cm = ${nf((3 * d * n) / 100)} m`,
      { fig: disqF(d + ' cm', true) }
    );
  },
  () => {
    const L: any = R(6, 12),
      w: any = R(2, 5),
      P_: any = 2 * (L + w);
    return num(
      `Un rectangle a un périmètre de ${P_} cm et une largeur de ${w} cm. Quelle est sa longueur ?`,
      L,
      `${FR(P_, 2)} = ${P_ / 2}<br>${P_ / 2} − ${w} = ${L} cm`,
      { unit: 'cm' }
    );
  },
  () => {
    const a: any = R(5, 9),
      b: any = R(5, 8),
      c: any = R(2, a - 2),
      d: any = R(2, b - 2);
    return num(
      'Calculer le périmètre de cette figure en forme de L.',
      2 * (a + b),
      `Les côtés manquants mesurent ${a - c} cm et ${b - d} cm.<br>${a} + ${b} + ${c} + ${d} + ${a - c} + ${b - d} = ${2 * (a + b)} cm`,
      {
        unit: 'cm',
        fig: svg(
          290,
          185,
          pg([
            [60, 25],
            [130, 25],
            [130, 90],
            [220, 90],
            [220, 155],
            [60, 155]
          ]) +
            [
              [60, 155],
              [60, 25],
              [130, 25],
              [220, 90],
              [220, 155]
            ]
              .map(([x, y]: any, i?: any) => sq(x, y, i < 2 ? 11 : -11, [1, 0, 0, 0, 1][i] ? -11 : 11))
              .join('') +
            tx(140, 176, a + ' cm') +
            tx(52, 95, b + ' cm', { a: 'end' }) +
            tx(95, 17, c + ' cm') +
            tx(228, 127, d + ' cm', { a: 'start' }),
          'Figure en L',
          290
        )
      }
    );
  }
);

niv('b_aires', '1121232');
add('b_aires', 1, () => {
  const c: any = R(3, 12);
  return num(`Calculer l'aire d'un carré de ${c} cm de côté.`, c * c, `${c} × ${c} = ${c * c} cm²`, { unit: 'cm²', fig: codeFig('carre') });
});
add(
  'b_aires',
  3,
  () => {
    const L: any = R(6, 12),
      w: any = R(4, 7),
      a: any = R(2, 3);
    return M(
      `Une pelouse rectangulaire de ${L} m sur ${w} m entoure un bassin carré de ${a} m de côté. Calculer l'aire de la pelouse.`,
      (f?: any) => row(`aire du rectangle : ${f(L * w)} m²`, `aire du bassin : ${f(a * a)} m²`, `aire de la pelouse : ${f(L * w - a * a)} m²`),
      `${L} × ${w} = ${L * w} m²<br>${a} × ${a} = ${a * a} m²<br>${L * w} − ${a * a} = ${L * w - a * a} m²`,
      {
        fig: svg(
          280,
          165,
          pg([
            [50, 25],
            [230, 25],
            [230, 125],
            [50, 125]
          ]) +
            pg(
              [
                [120, 52],
                [165, 52],
                [165, 97],
                [120, 97]
              ],
              '#C9CEFF'
            ) +
            tx(140, 148, L + ' m') +
            tx(44, 80, w + ' m', { a: 'end' }) +
            tx(142, 80, a + ' m', { s: 13 }),
          'Pelouse et bassin',
          280
        )
      }
    );
  },
  () => {
    const L: any = R(4, 9),
      h: any = pick([2.5, 2, 3]),
      r: any = pick([5, 10]),
      A: any = L * h,
      n: any = Math.ceil(A / r);
    return M(
      `On peint un mur de ${L} m de long et ${nf(h)} m de haut. Un pot couvre ${r} m². Compléter.`,
      (f?: any) => row(`aire du mur : ${f(A)} m²`, `nombre de pots à acheter : ${f(n)}`),
      `${L} × ${nf(h)} = ${nf(A)} m²<br>${FR(nf(A), r)} = ${nf(A / r)}<br>Il faut ${n === 1 ? 'un seul pot' : n + ' pots'}.`,
      { fig: rectF(L + ' m', nf(h) + ' m') }
    );
  },
  () => {
    const b: any = R(4, 10),
      h: any = 2 * R(2, 5),
      A: any = (b * h) / 2;
    return qcm(
      `${pr()} calcule l'aire de ce triangle et trouve ${b * h} cm². Quelle erreur a été commise ?`,
      'Il manque la division par 2.',
      ['Il fallait ajouter la base et la hauteur.', "Il n'y a pas d'erreur."],
      `${FR(b + ' × ' + h, 2)} = ${A} cm²`,
      { fig: triH(b + ' cm', h + ' cm') }
    );
  }
);

niv('b_volumes', '112213');
add('b_volumes', 1, () => {
  const a: any = R(2, 5),
    b: any = R(2, 4),
    c: any = R(2, 4);
  return num(
    `Une boîte est remplie de petits cubes de 1 cm³ : ${a} dans la longueur, ${b} dans la largeur et ${c} dans la hauteur. Combien y a-t-il de petits cubes ?`,
    a * b * c,
    `${a} × ${b} × ${c} = ${a * b * c}`,
    { unit: 'cubes', fig: solFig('pave') }
  );
});
add('b_volumes', 2, () => {
  const b: any = R(2, 6),
    h: any = 2 * R(1, 4),
    H_: any = R(4, 10);
  return M(
    `Un prisme droit a pour base un triangle de base ${b} cm et de hauteur ${h} cm. La hauteur du prisme est ${H_} cm. Calculer son volume.`,
    (f?: any) => row(`aire de la base : ${f((b * h) / 2)} cm²`, `volume : ${f(((b * h) / 2) * H_)} cm³`),
    `${FR(b + ' × ' + h, 2)} = ${(b * h) / 2} cm²<br>${(b * h) / 2} × ${H_} = ${((b * h) / 2) * H_} cm³`,
    { fig: solFig('prisme') }
  );
});
add(
  'b_volumes',
  3,
  () => {
    const L: any = R(4, 8),
      l: any = R(2, 4),
      h: any = pick([1.5, 1, 2]);
    return M(
      `Une piscine a la forme d'un pavé droit de ${L} m de long, ${l} m de large et ${nf(h)} m de profondeur. Calculer le volume d'eau.`,
      (f?: any) => row(`volume : ${f(L * l * h)} m³`, `volume : ${f(L * l * h * 1000, { w: 6 })} L`),
      `${L} × ${l} × ${nf(h)} = ${nf(L * l * h)} m³<br>1 m³ = 1 000 L, donc ${nf(L * l * h * 1000)} L`,
      { fig: solFig('pave') }
    );
  },
  () => {
    const r: any = R(2, 5),
      h: any = R(5, 12);
    return M(
      `Une boîte de conserve a un rayon de ${r} cm et une hauteur de ${h} cm. Calculer son volume avec π ≈ 3.`,
      (f?: any) => row(`aire de la base : ${f(3 * r * r)} cm²`, `volume : ${f(3 * r * r * h)} cm³`),
      `3 × ${r}<sup>2</sup> = 3 × ${r * r} = ${3 * r * r} cm²<br>${3 * r * r} × ${h} = ${nf(3 * r * r * h)} cm³`,
      { fig: solFig('cylindre') }
    );
  },
  () => {
    const a: any = R(2, 4);
    return qcm(
      `On double l'arête d'un cube de ${a} cm. Par combien son volume est-il multiplié ?`,
      '8',
      ['2', '4', '6'],
      `${a}<sup>3</sup> = ${a ** 3} cm³<br>${2 * a}<sup>3</sup> = ${(2 * a) ** 3} cm³<br>${FR((2 * a) ** 3, a ** 3)} = 8`,
      { fig: solFig('cube') }
    );
  }
);

/* ---------- Données et probabilités ---------- */
niv('b_proba', '1121232');
add('b_proba', 1, () => {
  const n: any = pick([6, 8, 10, 12]),
    k: any = R(1, n - 1);
  return qcm(
    `Une roue équilibrée a ${n} secteurs identiques, dont ${pl(k, 'gagnant')}. Quelle est la probabilité de gagner ?`,
    FR(k, n),
    [FR(n - k, n), FR(1, k + 1), FR(n, k)],
    `${k} secteur${k > 1 ? 's' : ''} sur ${n} : ${FR(k, n)}`
  );
});
add(
  'b_proba',
  3,
  () => {
    const a: any = R(3, 5),
      b: any = a + R(1, 4),
      T: any = 20,
      U_: any = 50,
      x: any = a * 2,
      y: any = b * 5;
    return qcm(
      `Dans l'urne A, ${x} boules sur ${T} sont gagnantes. Dans l'urne B, ${y} boules sur ${U_} sont gagnantes. Quelle urne faut-il choisir pour gagner ?`,
      x / T > y / U_ ? "l'urne A" : x / T < y / U_ ? "l'urne B" : 'les deux urnes se valent',
      ["l'urne A", "l'urne B", 'les deux urnes se valent'],
      `Urne A : ${FR(x, T)} = ${nf(x / T)}<br>Urne B : ${FR(y, U_)} = ${nf(y / U_)}`
    );
  },
  () => {
    const N: any = pick([100, 200, 400, 500, 1000]),
      p: any = pick([1, 2, 5, 10, 20, 25]),
      g: any = (N * p) / 100;
    return M(
      `Une tombola vend ${nf(N)} billets. Parmi eux, ${g === 1 ? 'un seul est gagnant' : `${g} sont gagnants`}. Compléter.`,
      (f?: any) => row(`probabilité de gagner : ${f(g / N)}`, `probabilité de perdre : ${f(1 - g / N)}`),
      `${FR(g, nf(N))} = ${nf(g / N)}<br>1 − ${nf(g / N)} = ${nf(1 - g / N)}`
    );
  },
  () => {
    const a: any = R(5, 9),
      b: any = R(3, 8),
      c: any = R(4, 9),
      d: any = R(2, 7),
      T: any = a + b + c + d;
    return frac(
      `On choisit au hasard un élève de cette classe.${tab([
        ['', 'Sport', 'Sans sport'],
        ['Filles', a, b],
        ['Garçons', c, d]
      ])}Quelle est la probabilité que cet élève fasse du sport ?`,
      a + c,
      T,
      `Élèves qui font du sport : ${a} + ${c} = ${a + c}<br>Effectif total : ${T}<br>Probabilité : ${FR(a + c, T)}`,
      { any: true }
    );
  }
);

niv('b_freq', '21223');
add(
  'b_freq',
  1,
  () => {
    const N: any = pick([10, 20, 25, 50]),
      k: any = R(1, N - 1);
    return qcm(
      `Dans un groupe de ${N} personnes, ${k} portent des lunettes. Quel calcul donne la fréquence des personnes qui portent des lunettes ?`,
      FR(k, N),
      [FR(N, k), FR(N - k, N), FR(k, 100)],
      "Fréquence = effectif divisé par l'effectif total."
    );
  },
  () => {
    const N: any = pick([10, 20, 50, 100]),
      k: any = (R(1, 9) * N) / 10;
    return num(`${k} élèves sur ${N} ont un animal. Calculer la fréquence, sous forme décimale.`, k / N, `${FR(k, N)} = ${nf(k / N)}`);
  },
  () => {
    const p: any = R(12, 88);
    return num(
      `Dans une enquête, ${p} % des personnes répondent « oui » et les autres « non ». Quel est le pourcentage de « non » ?`,
      100 - p,
      `100 − ${p} = ${100 - p} %`,
      { unit: '%' }
    );
  }
);
add(
  'b_freq',
  3,
  () => {
    const g: any = pick([12, 9, 15, 6]),
      p: any = pick([25, 50, 20]);
    return num(
      `Au handball, ${pr()} a marqué ${g} buts, soit ${p} % de ses tirs. Combien de tirs ont été faits ?`,
      (g * 100) / p,
      `${p} % correspond à ${g} buts.<br>100 %, c'est ${100 / p} fois plus : ${100 / p} × ${g} = ${(g * 100) / p}`,
      { unit: 'tirs' }
    );
  },
  () => {
    const N: any = pick([400, 600, 800]),
      a: any = pick([40, 45, 50]),
      b: any = pick([20, 25, 30]),
      c: any = 100 - a - b;
    return M(
      `Un lycée de ${N} élèves : ${a} % sont externes, ${b} % sont internes et les autres sont demi-pensionnaires. Compléter.`,
      (f?: any) => row(`pourcentage de demi-pensionnaires : ${f(c)} %`, `nombre de demi-pensionnaires : ${f((N * c) / 100)}`),
      `100 − ${a} − ${b} = ${c} %<br>${FR(c, 100)} × ${N} = ${(N * c) / 100}`
    );
  },
  () => {
    const N: any = pick([50, 200, 20]),
      k: any = N * pick([0.1, 0.2, 0.3]);
    return qcm(
      `Sur ${N} pièces contrôlées, ${k} ont un défaut. ${pr()} affirme que ${k} % des pièces ont un défaut. Que penser de cette phrase ?`,
      `Elle est fausse : le pourcentage est ${nf((k / N) * 100)} %.`,
      ['Elle est juste.', `Elle est fausse : le pourcentage est ${nf(100 - (k / N) * 100)} %.`],
      `${FR(k, N)} = ${nf(k / N)} = ${nf((k / N) * 100)} %`
    );
  }
);

niv('b_moy', '113221');
add('b_moy', 1, () => {
  const s: any = moySerie(3, 5, 18);
  return qcm(
    `Quel calcul donne la moyenne de ${liste(s)} ?`,
    FR(s.join(' + '), 3),
    [`${s.join(' + ')}`, FR(s.join(' + '), 2), FR(`${Math.max(...s)} − ${Math.min(...s)}`, 3)],
    'Moyenne = somme des valeurs divisée par le nombre de valeurs.'
  );
});
add('b_moy', 2, () => {
  const v: any = [1, 2, 3];
  let e: any;
  do e = v.map(() => R(1, 6));
  while (((e[0] + 2 * e[1] + 3 * e[2]) * 10) % (e[0] + e[1] + e[2]));
  const N: any = sum(e),
    S: any = e[0] + 2 * e[1] + 3 * e[2];
  return M(
    `Voici le nombre de frères et sœurs d'un groupe.${tab([
      ['Nombre', ...v],
      ['Effectif', ...e]
    ])}Calculer la moyenne.`,
    (f?: any) => row(`effectif total : ${f(N)}`, `somme : ${f(S)}`, `moyenne : ${f(rnd(S / N, 2))}`),
    `${e.join(' + ')} = ${N}<br>1 × ${e[0]} + 2 × ${e[1]} + 3 × ${e[2]} = ${S}<br>${FR(S, N)} = ${nf(S / N)}`
  );
});
add(
  'b_moy',
  3,
  () => {
    const n: any = R(3, 5),
      m: any = R(9, 13),
      x: any = m + (n + 1) * R(1, 2) > 20 ? m + n + 1 : m + (n + 1),
      M2: any = (n * m + x) / (n + 1);
    return M(
      `${pr()} a ${n} notes et ${m} de moyenne. La note suivante est ${x}. Calculer la nouvelle moyenne.`,
      (f?: any) => row(`somme des ${n} notes : ${f(n * m)}`, `nouvelle somme : ${f(n * m + x)}`, `nouvelle moyenne : ${f(M2)}`),
      `${n} × ${m} = ${n * m}<br>${n * m} + ${x} = ${n * m + x}<br>${FR(n * m + x, n + 1)} = ${M2}`
    );
  },
  () => {
    const s: any = [R(8, 12), R(8, 12), R(8, 12)],
      z: any = 60 - sum(s);
    return qcm(
      `Dans une équipe, les âges sont ${liste([...s, z])} ans. La moyenne est 15 ans. Pourquoi est-elle plus grande que trois des quatre âges ?`,
      `La valeur ${z} est beaucoup plus grande que les autres.`,
      ['Le calcul est faux.', 'La moyenne est toujours la plus grande valeur.'],
      `Une valeur très grande tire la moyenne vers le haut : ${FR([...s, z].join(' + '), 4)} = 15`
    );
  },
  () => {
    const k: any = R(3, 6),
      p: any = R(6, 12),
      j: any = R(4, 7);
    return num(
      `En ${j} jours, une boulangerie a vendu ${j * p * 10} croissants. Combien de croissants a-t-elle vendus par jour en moyenne ?`,
      p * 10,
      `${FR(j * p * 10, j)} = ${p * 10}`,
      { unit: 'croissants' }
    );
  }
);

niv('b_med', '121232');
add('b_med', 1, () => {
  const s: any = uniq(5, 1, 30).sort((a?: any, b?: any) => a - b);
  return qcm(
    `La série ${liste(s)} est déjà rangée. Quelle est sa médiane ?`,
    String(s[2]),
    [String(s[1]), String(s[3]), String(s[4] - s[0])].filter((x?: any) => x !== String(s[2])),
    medEx(s)
  );
});
add('b_med', 1, () => {
  const n: any = pick([5, 7, 9]);
  return num(
    `Une série rangée contient ${n} valeurs. À quel rang se trouve la médiane ?`,
    (n + 1) / 2,
    `Deux groupes de ${(n - 1) / 2} valeurs, une valeur reste au milieu : la ${(n + 1) / 2}<sup>e</sup>`
  );
});
add(
  'b_med',
  3,
  () => {
    const b: any = uniq(4, 1200, 1900).map((x?: any) => Math.round(x / 50) * 50);
    if (new Set(b).size < 4) return F.b_med[4](1);
    const s: any = shuffle([...b, 6000]),
      [m, t]: any = med(s);
    return M(
      `Voici les salaires, en euros, de 5 personnes d'une entreprise : ${s.map((x?: any) => nf(x)).join(' ; ')}. Compléter.`,
      (f?: any) => row(`salaire médian : ${f(m)} €`, `étendue : ${f(6000 - t[0])} €`),
      `Série rangée : ${t.map((x?: any) => nf(x)).join(' ; ')}<br>La valeur du milieu est ${nf(m)} €.<br>Étendue : 6 000 − ${nf(t[0])} = ${nf(6000 - t[0])} €`
    );
  },
  () => {
    const s: any = uniq(6, 5, 35).sort((a?: any, b?: any) => a - b),
      x: any = s.pop(),
      [m, t]: any = med(s);
    return M(
      `Les temps de trajet de 5 élèves sont ${liste(shuffle(s))} minutes. Un sixième élève met ${x} minutes. Calculer les deux médianes.`,
      (f?: any) => row(`médiane des 5 premiers temps : ${f(m)} min`, `médiane des 6 temps : ${f((s[2] + s[3]) / 2)} min`),
      `5 valeurs : ${liste(s)}, médiane ${m}<br>6 valeurs : ${liste([...s, x])}<br>${FR(s[2] + ' + ' + s[3], 2)} = ${nf((s[2] + s[3]) / 2)}`
    );
  },
  () => {
    const m: any = R(9, 14),
      n: any = pick([20, 24, 28, 30]);
    return num(
      `Dans une classe de ${n} élèves, la médiane des notes est ${m}. Au moins combien d'élèves ont ${m} ou plus ?`,
      n / 2,
      `Au moins la moitié des élèves ont une note supérieure ou égale à la médiane : ${FR(n, 2)} = ${n / 2}`,
      { unit: 'élèves' }
    );
  }
);

niv('b_graph', '11221');
add('b_graph', 1, () => {
  const v: any = uniq(5, 2, 9),
    i: any = R(0, 4),
    T: any = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'];
  return num(`Combien de repas ont été servis le ${T[i]} ?`, v[i] * 10, `La barre du ${T[i]} atteint ${v[i] * 10}.`, {
    unit: 'repas',
    fig: barres(
      JR,
      v.map((x?: any) => x * 10),
      'repas',
      'jour',
      10
    )
  });
});
add('b_graph', 2, () => {
  const v: any = uniq(5, 2, 9),
    [i, j]: any = some([0, 1, 2, 3, 4], 2),
    T: any = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'];
  return num(
    `Quelle est la différence entre le nombre de vélos loués le ${T[i]} et le ${T[j]} ?`,
    Math.abs(v[i] - v[j]),
    `${T[i]} : ${v[i]} ; ${T[j]} : ${v[j]}<br>${Math.max(v[i], v[j])} − ${Math.min(v[i], v[j])} = ${Math.abs(v[i] - v[j])}`,
    { unit: 'vélos', fig: barres(JR, v, 'vélos', 'jour') }
  );
});
add('b_graph', 2, () => {
  const p: any = pick([
    [50, 25, 25],
    [40, 35, 25],
    [50, 30, 20],
    [45, 30, 25]
  ]);
  return qcm(
    "Quelle phrase est vraie d'après le diagramme ?",
    p[0] === 50 ? 'La moitié des clients choisit la pizza.' : 'Moins de la moitié des clients choisit la pizza.',
    [
      p[0] === 50 ? 'Moins de la moitié des clients choisit la pizza.' : 'La moitié des clients choisit la pizza.',
      'Le même nombre de clients choisit chaque plat.',
      'La salade est le plat le plus choisi.'
    ],
    `Le secteur « Pizza » représente ${p[0]} %.`,
    { fig: camembert(p, ['Pizza (' + p[0] + ' %)', 'Pâtes (' + p[1] + ' %)', 'Salade (' + p[2] + ' %)']) }
  );
});
add(
  'b_graph',
  3,
  () => {
    const v: any = moySerie(5, 2, 9),
      S: any = sum(v);
    return M(
      "Un club note le nombre d'inscriptions chaque jour. Compléter à l'aide du diagramme.",
      (f?: any) => row(`nombre total d'inscriptions : ${f(S)}`, `moyenne par jour : ${f(S / 5)}`, `étendue : ${f(Math.max(...v) - Math.min(...v))}`),
      `${v.join(' + ')} = ${S}<br>${FR(S, 5)} = ${S / 5}<br>${Math.max(...v)} − ${Math.min(...v)} = ${Math.max(...v) - Math.min(...v)}`,
      { fig: barres(JR, v, 'inscriptions', 'jour') }
    );
  },
  () => {
    const a: any = R(3, 6),
      y: any = [a, a + 1, a + 3, a + 2, a + 4],
      x: any = [2, 4, 6, 8, 10];
    return M(
      "Ce graphique donne la masse d'un chiot en fonction de son âge. Compléter.",
      (f?: any) => row(`masse à 6 mois : ${f(y[2])} kg`, `masse prise entre 2 mois et 10 mois : ${f(4)} kg`),
      `À 6 mois, on lit ${y[2]} kg.<br>À 2 mois : ${y[0]} kg ; à 10 mois : ${y[4]} kg<br>${y[4]} − ${y[0]} = 4 kg`,
      {
        fig: repere({
          x0: 0,
          x1: 12,
          sx: 2,
          y0: 0,
          y1: 12,
          sy: 1,
          u: 22,
          xn: 'âge (mois)',
          yn: 'masse (kg)',
          mr: 72,
          lines: [{ p: x.map((t?: any, i?: any) => [t, [a, a + 1, a + 3, a + 3, a + 4][i]]) }]
        }).html
      }
    );
  },
  () => {
    const h: any = R(12, 18),
      f1: any = R(8, 14),
      t: any = R(4, 9),
      g: any = R(3, 8),
      T: any = h + f1 + t + g;
    return M(
      `Une association compte ses adhérents.${tab([
        ['', 'Moins de 18 ans', '18 ans ou plus'],
        ['Danse', h, f1],
        ['Théâtre', t, g]
      ])}Compléter.`,
      (f?: any) => row(`adhérents en danse : ${f(h + f1)}`, `adhérents de moins de 18 ans : ${f(h + t)}`, `total : ${f(T)}`),
      `${h} + ${f1} = ${h + f1}<br>${h} + ${t} = ${h + t}<br>${h + f1} + ${t + g} = ${T}`
    );
  },
  () => {
    const p: any = pick([
        [50, 30, 20],
        [40, 35, 25],
        [45, 30, 25]
      ]),
      N: any = pick([400, 800, 1200]),
      i: any = R(0, 2),
      n: any = ['le vélo', 'le bus', 'la voiture'];
    return num(
      `Ce diagramme donne le moyen de transport de ${nf(N)} habitants. Combien d'habitants utilisent ${n[i]} ?`,
      (N * p[i]) / 100,
      `${FR(p[i], 100)} × ${nf(N)} = ${nf((N * p[i]) / 100)}`,
      { unit: 'habitants', fig: camembert(p, [`Vélo (${p[0]} %)`, `Bus (${p[1]} %)`, `Voiture (${p[2]} %)`]) }
    );
  }
);

/* ---------- Proportionnalité et fonctions ---------- */
niv('b_recprop', '11222');
add('b_recprop', 1, () => {
  const p: any = pick([1.2, 1.5, 2, 0.9]),
    v: any = alea() < 0.5;
  return qcm(
    v
      ? `Un pain coûte ${money(p)} €. Le prix payé est-il proportionnel au nombre de pains ?`
      : `Un manège coûte ${money(p)} € le tour, avec le 4<sup>e</sup> tour gratuit. Le prix payé est-il proportionnel au nombre de tours ?`,
    v ? 'oui' : 'non',
    ['oui', 'non'],
    v ? `On multiplie toujours le nombre de pains par ${money(p)}.` : 'On paie le même prix pour 3 tours et pour 4 tours.'
  );
});
add('b_recprop', 1, () => {
  const a: any = R(2, 5),
    x: any = [2, 4, 5],
    k: any = R(0, 2);
  return num(
    `Ce tableau est un tableau de proportionnalité. Quel est le coefficient qui permet de passer de la première à la deuxième ligne ?${tab([
      ['Masse (kg)', ...x],
      ['Prix (€)', ...x.map((t?: any) => t * a)]
    ])}`,
    a,
    `${FR(2 * a, 2)} = ${a}`
  );
});
add(
  'b_recprop',
  3,
  () => {
    const t: any = [R(9, 11), 0],
      d: any = 5;
    return qcm(
      `${pr()} court 1 km en 5 minutes et 10 km en ${pick([55, 58, 60])} minutes. La durée est-elle proportionnelle à la distance ?`,
      'Non, car 10 km demandent plus de 10 fois 5 minutes.',
      ['Oui, car la durée augmente avec la distance.', 'Oui, car la vitesse reste la même.'],
      'À la même vitesse, 10 km demanderaient 10 × 5 = 50 minutes.'
    );
  },
  () => {
    const f0: any = R(3, 10) * 5,
      p: any = R(4, 12);
    return M(
      `Une salle de sport demande ${f0} € d'inscription, puis ${p} € par séance. Compléter.`,
      (f?: any) =>
        row(
          `prix de 5 séances : ${f(f0 + 5 * p)} €`,
          `prix de 10 séances : ${f(f0 + 10 * p)} €`,
          `Le prix ${f.s("n'est pas proportionnel", ['est proportionnel', "n'est pas proportionnel"], 1)} au nombre de séances.`
        ),
      `${f0} + 5 × ${p} = ${f0 + 5 * p} €<br>${f0} + 10 × ${p} = ${f0 + 10 * p} €<br>Le double de ${f0 + 5 * p} est ${2 * (f0 + 5 * p)}, et non ${f0 + 10 * p}.`
    );
  },
  () => {
    const a: any = R(2, 4),
      b: any = R(1, 3),
      v: any = alea() < 0.5,
      y: any = v ? 0 : 2;
    return qcm(
      "Ce graphique donne le prix d'une location en fonction de la durée. Le prix est-il proportionnel à la durée ?",
      v ? "Oui, la droite passe par l'origine." : "Non, la droite ne passe pas par l'origine.",
      [v ? "Non, la droite ne passe pas par l'origine." : "Oui, la droite passe par l'origine.", 'Oui, car le prix augmente.'],
      v ? "Une droite qui passe par l'origine traduit la proportionnalité." : 'On paie déjà 2 € au départ.',
      {
        fig: repere({
          x0: 0,
          x1: 6,
          y0: 0,
          y1: 8,
          u: 24,
          xn: 'durée (h)',
          yn: 'prix (€)',
          mr: 62,
          lines: [
            {
              p: [
                [0, y],
                [5, y + 5]
              ]
            }
          ]
        }).html
      }
    );
  },
  () => {
    const p: any = pick([3, 4, 5]),
      l: any = [
        [1, p],
        [3, 3 * p],
        [5, 5 * p],
        [10, 10 * p - 5]
      ];
    return qcm(
      `Un magasin affiche ces prix.${tab([
        ['Nombre de pots', ...l.map((x?: any) => x[0])],
        ['Prix (€)', ...l.map((x?: any) => x[1])]
      ])}Pour quel nombre de pots fait-il une réduction ?`,
      '10 pots',
      ['3 pots', '5 pots', "Il n'y a pas de réduction."],
      `10 × ${p} = ${10 * p} €, mais on paie ${10 * p - 5} €.`
    );
  }
);

niv('b_prop', '112223');
add('b_prop', 1, () => {
  const n: any = R(2, 6),
    p: any = R(2, 8);
  return num(`${n} billets de cinéma identiques coûtent ${n * p} €. Quel est le prix d'un billet ?`, p, `${FR(n * p, n)} = ${p} €`, { unit: '€' });
});
add('b_prop', 1, () => {
  const k: any = R(2, 6),
    a: any = R(2, 5),
    b: any = R(6, 9);
  return M(
    'Compléter ce tableau de proportionnalité.',
    (f?: any) =>
      tab([
        ['Nombre', 1, a, b],
        ['Prix (€)', k, f(k * a, { w: 3 }), f(k * b, { w: 3 })]
      ]),
    `${a} × ${k} = ${a * k}<br>${b} × ${k} = ${b * k}`
  );
});
add(
  'b_prop',
  3,
  () => {
    const c: any = pick([5, 6, 7]),
      d: any = pick([200, 300, 400, 250]),
      p: any = pick([1.8, 2]);
    return M(
      `Une voiture consomme ${c} L d'essence pour 100 km. L'essence coûte ${money(p)} € le litre. On parcourt ${d} km. Compléter.`,
      (f?: any) => row(`essence consommée : ${f((c * d) / 100)} L`, `prix : ${f(rnd(((c * d) / 100) * p, 2))} €`),
      `${nf(d / 100)} × ${c} = ${nf((c * d) / 100)} L<br>${nf((c * d) / 100)} × ${money(p)} = ${money(((c * d) / 100) * p)} €`
    );
  },
  () => {
    const a: any = [
        [3, 6.6],
        [2, 4.8],
        [4, 8.4]
      ],
      u1: any = pick([2, 2.2]),
      n1: any = R(2, 4),
      u2: any = rnd(u1 + pick([-0.2, 0.3]), 2),
      n2: any = n1 + 1;
    return qcm(
      `Le lot A contient ${n1} savons pour ${money(n1 * u1)} €. Le lot B contient ${n2} savons pour ${money(n2 * u2)} €. Quel lot est le plus avantageux ?`,
      u1 < u2 ? 'le lot A' : 'le lot B',
      ['le lot A', 'le lot B', 'les deux lots se valent'],
      `Prix d'un savon, lot A : ${FR(money(n1 * u1), n1)} = ${money(u1)} €<br>Prix d'un savon, lot B : ${FR(money(n2 * u2), n2)} = ${money(u2)} €`
    );
  },
  () => {
    const v: any = pick([12, 15, 18, 24]),
      t: any = pick([20, 40, 10, 30]),
      d: any = (v * t) / 60;
    return num(
      `${pr()} roule à vélo à ${v} km/h pendant ${t} minutes. Quelle distance a été parcourue ?`,
      d,
      `En 60 min : ${v} km<br>En 10 min : ${FR(v, 6)} = ${nf(v / 6)} km<br>En ${t} min : ${nf(d)} km`,
      { unit: 'km' }
    );
  }
);

niv('b_evol', '112233');
add('b_evol', 1, () => {
  const p: any = R(2, 9) * 10,
    t: any = pick([10, 50]);
  return qcm(
    `Un article coûte ${p} €. Son prix baisse de ${t} %. Quel est le montant de la réduction ?`,
    `${(p * t) / 100} €`,
    [`${t} €`, `${p - (p * t) / 100} €`, `${p + (p * t) / 100} €`],
    `${t} % de ${p} : ${(p * t) / 100} €`
  );
});
add('b_evol', 1, () => {
  const p: any = pick([100, 200, 300, 500]),
    t: any = pick([1, 5, 10, 20, 25]);
  return num(
    `Un prix de ${p} € augmente de ${t} %. Quel est le nouveau prix ?`,
    p + (p * t) / 100,
    `${FR(t, 100)} × ${p} = ${(p * t) / 100} €<br>${p} + ${(p * t) / 100} = ${p + (p * t) / 100} €`,
    { unit: '€' }
  );
});
add(
  'b_evol',
  3,
  () => {
    const a: any = pick([80, 100, 120]),
      t: any = pick([25, 30, 20]),
      b: any = a - pick([15, 22, 28]),
      A: any = a * (1 - t / 100);
    return qcm(
      `Les mêmes baskets coûtent ${a} € avec une remise de ${t} % dans le magasin A, et ${b} € sans remise dans le magasin B. Où faut-il acheter ?`,
      A < b ? 'dans le magasin A' : A > b ? 'dans le magasin B' : 'le prix est le même',
      ['dans le magasin A', 'dans le magasin B', 'le prix est le même'],
      `Remise : ${FR(t, 100)} × ${a} = ${(a * t) / 100} €<br>Magasin A : ${a} − ${(a * t) / 100} = ${A} €<br>Magasin B : ${b} €`
    );
  },
  () => {
    const N: any = pick([200, 400, 800, 1200]),
      t: any = pick([5, 10, 20]),
      n: any = N * (1 + t / 100);
    return M(
      `Une ville de ${nf(N * 10)} habitants voit sa population augmenter de ${t} %. Compléter.`,
      (f?: any) => row(`augmentation : ${f((N * t) / 10)} habitants`, `nouvelle population : ${f(n * 10, { w: 6 })}`),
      `${FR(t, 100)} × ${nf(N * 10)} = ${nf((N * t) / 10)}<br>${nf(N * 10)} + ${nf((N * t) / 10)} = ${nf(n * 10)}`
    );
  }
);

niv('b_fgraph', '11232');
export const tempF: any = (y?: any) =>
  repere({
    x0: 0,
    x1: 24,
    sx: 4,
    y0: 0,
    y1: 20,
    sy: 2,
    u: 26,
    xn: 'heure',
    yn: 'température (°C)',
    mr: 46,
    lines: [{ p: y.map((v?: any, i?: any) => [i * 4, v]) }]
  }).html;
export const tempY: any = () => {
  // toutes les 4 h : minimum à 4 h, maximum à 16 h
  for (;;) {
    const m: any = 2 * R(1, 3),
      a: any = m + 2 * R(2, 3),
      b: any = a + 2 * R(1, 3),
      c: any = b + 2 * R(1, 2),
      d: any = c - 2 * R(1, 2),
      e: any = d - 2 * R(1, 2),
      s: any = m + 2;
    if (c <= 18 && e > m && d > a) return [s, m, a, b, c, d, e];
  }
};
add('b_fgraph', 1, () => {
  const y: any = tempY(),
    i: any = R(1, 5);
  return num(
    `Ce graphique donne la température au cours d'une journée. Quelle est la température à ${4 * i} h ?`,
    y[i],
    `On part de ${4 * i} sur l'axe horizontal, on monte jusqu'à la courbe et on lit ${y[i]} °C.`,
    { unit: '°C', fig: tempF(y) }
  );
});
add('b_fgraph', 1, () => {
  const y: any = tempY();
  return M(
    "Ce graphique donne la température au cours d'une journée. Compléter.",
    (f?: any) => row(`température la plus haute : ${f(Math.max(...y))} °C`, `heure de cette température : ${f(16)} h`),
    `Le point le plus haut correspond à 16 h et à ${Math.max(...y)} °C.`,
    { fig: tempF(y) }
  );
});
add('b_fgraph', 2, () => {
  const y: any = tempY();
  return qcm(
    "Ce graphique donne la température au cours d'une journée. Pendant quelle période la température augmente-t-elle ?",
    'de 4 h à 16 h',
    ['de 0 h à 4 h', 'de 16 h à 24 h', 'de 0 h à 24 h'],
    'La courbe monte entre 4 h et 16 h.',
    { fig: tempF(y) }
  );
});
add(
  'b_fgraph',
  3,
  () => {
    const a: any = pick([2, 3]),
      b: any = pick([1, 2]),
      k: any = pick([2, 4]),
      n: any = k / (a - b);
    return n > 4
      ? F.b_fgraph[F.b_fgraph.length - 2](1)
      : M(
          `Le graphique donne le prix de deux loueurs de trottinettes, A et B, en fonction de la durée. Compléter.`,
          (f?: any) => row(`durée pour laquelle les prix sont égaux : ${f(n)} h`, `loueur le moins cher pour ${n + 1} h : ${f.s('B', ['A', 'B'], 1)}`),
          `Les droites se coupent quand la durée est ${n} h.<br>Après ${n} h, la droite B est en dessous de la droite A.`,
          {
            fig: repere({
              x0: 0,
              x1: 6,
              y0: 0,
              y1: 16,
              sy: 2,
              u: 26,
              xn: 'durée (h)',
              yn: 'prix (€)',
              mr: 62,
              lines: [
                {
                  p: [
                    [0, 0],
                    [5, 5 * a]
                  ],
                  n: 'A'
                },
                {
                  p: [
                    [0, k],
                    [5, k + 5 * b]
                  ],
                  n: 'B'
                }
              ]
            }).html
          }
        );
  },
  () => {
    const v: any = pick([10, 20]),
      a: any = pick([1, 2]),
      d: any = v * a;
    return M(
      'Le graphique donne la distance parcourue par un cycliste. Compléter.',
      (f?: any) => row(`distance parcourue : ${f(d)} km`, `durée : ${f(a)} h`, `vitesse : ${f(v)} km/h`),
      `${FR(d, a)} = ${v} km/h`,
      {
        fig: repere({
          x0: 0,
          x1: 4,
          y0: 0,
          y1: 50,
          sy: 10,
          u: 32,
          xn: 'temps (h)',
          yn: 'distance (km)',
          mr: 66,
          lines: [
            {
              p: [
                [0, 0],
                [a, d]
              ]
            }
          ]
        }).html
      }
    );
  },
  () => {
    const y: any = tempY(),
      T: any = Math.max(...y),
      m: any = Math.min(...y);
    return num(
      "Ce graphique donne la température au cours d'une journée. Calculer l'écart entre la température la plus haute et la plus basse.",
      T - m,
      `Température la plus haute : ${T} °C<br>Température la plus basse : ${m} °C<br>${T} − ${m} = ${T - m} °C`,
      { unit: '°C', fig: tempF(y) }
    );
  }
);

/* formes d'une compétence du brevet pour un niveau : celles du niveau, deux réponses d'élève à juger, puis le niveau voisin si besoin */
/* hasard rejoué à l'identique : sert à construire des leçons dont l'ordre ne change jamais */

export const KND: any = {};
export const kindOf: any = (id?: any, i?: any) => (KND[id + i] = KND[id + i] || graine(id + i, () => F[id][i](1).kind));
export function formsLv(id?: any, lv?: any) {
  const at: any = (n?: any) =>
      NIV[id]
        .map((v?: any, i?: any) => [v, i])
        .filter((x?: any) => x[0] === n)
        .map((x?: any) => ({ id, i: x[1] })),
    a: any = at(lv);
  if (lv > 1)
    a.push(
      ...a
        .filter((f?: any) => kindOf(id, f.i) === 'num')
        .slice(-2)
        .map((f?: any) => ({ ...f, fmt: 'juge' }))
    );
  return a.length >= 5 ? a : [...a, ...at(lv === 1 ? 2 : lv - 1).slice(0, 5 - a.length)];
}
