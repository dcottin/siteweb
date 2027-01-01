/* Contenu migré depuis Maths en série (src/col3.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { cz } from './texte';
import { Nq, Qq, Vq, Mq, s_, NN, Oq } from './lyc0';
import { rnd, nf, R, pick, eur, FR, shuffle, gcd, V } from './content';
import { ex, EX, H } from './exos';
import { NF_ } from './nouveau';
import { row, INK, svg, some, ln } from './figures';
import { pr, F } from './brevet';
import { D_ } from './cours';
import { tt, poly_, CL, K, ci } from './film';
import { PB } from './problemes';
/* ===== V11 : notions de 4e et de 3e ===== */
export const C3: any = {}; // dessins partagés avec les schémas
(() => {
  const VAR: any = (t?: any) => cz('_' + t);
  const N: any = Nq,
    Q: any = Qq,
    W: any = Vq,
    MM: any = Mq,
    s: any = s_,
    z2: any = (v?: any) => rnd(v, 2),
    z3: any = (v?: any) => rnd(v, 4),
    rac: any = (t?: any) => `√<span style="border-top:1.5px solid currentColor;padding:0 2px">${t}</span>`;
  const nd: any = (v?: any, k: any = 8) => {
    let [a, b = '']: any = Number(v).toFixed(k).replace(/0+$/, '').split('.');
    return b ? nf(+a) + ',' + b.replace(/(\d{3})(?=\d)/g, '$1\u202f') : nf(+a);
  };
  const pbk: any = (id?: any, t?: any, ic?: any, c?: any, f?: any, d?: any) => {
    ex(id, t, ic, c, f);
    EX[id].dif = d;
  };
  /* ---------- Racine carrée ---------- */
  NF_('c_racine', '1111222333', [
    () => {
      const a: any = R(2, 15);
      return N(`Calculer ${rac(a * a)}.`, a, `${a} est positif et ${a}² = ${a * a}.`);
    },
    () => {
      const a: any = R(2, 99);
      return N(`Calculer (${rac(a)})².`, a, `Par définition, le carré de ${rac(a)} est ${a}.`);
    },
    () => {
      const a: any = R(2, 11),
        n: any = a * a + R(1, 2 * a);
      return MM(
        `Encadrer ${rac(n)} entre deux nombres entiers qui se suivent.`,
        (f?: any) => row(`${f(a)} &lt; ${rac(n)} &lt; ${f(a + 1)}`),
        `${a}² = ${a * a} et ${a + 1}² = ${(a + 1) ** 2}. Le nombre ${n} est entre les deux.`
      );
    },
    () => {
      const a: any = R(3, 14);
      return N(`Un carré a une aire de ${a * a} cm². Combien mesure son côté ?`, a, `${rac(a * a)} = ${a} cm`, { unit: 'cm' });
    },
    () => {
      const a: any = R(2, 99),
        t: any = pick([a, a, -a]);
      return t < 0
        ? W(`Le nombre ${rac('−' + a)} existe.`, false, "Un carré n'est jamais négatif.")
        : (() => {
            const k: any = R(4, 12),
              v: any = alea() < 0.5;
            return W(`${rac(k * k)} = ${v ? k : nf((k * k) / 2)}`, v || k === 2, `${k}² = ${k * k}, donc ${rac(k * k)} = ${k}.`);
          })();
    },
    () => {
      let n: any;
      do n = R(5, 150);
      while (Number.isInteger(Math.sqrt(n)));
      return N(
        `La valeur affichée pour ${rac(n)} est ${nd(Math.floor(Math.sqrt(n) * 1e5) / 1e5, 5)}… L'arrondir au centième.`,
        rnd(Math.sqrt(n), 2),
        `On regarde le troisième chiffre après la virgule : ${rac(n)} ≈ ${nf(rnd(Math.sqrt(n), 2))}`
      );
    },
    () => {
      const n: any = R(2, 9),
        k: any = R(2, 12);
      return N(`Calculer (${k}${rac(n)})².`, k * k * n, `${k}² × (${rac(n)})² = ${k * k} × ${n} = ${k * k * n}`);
    },
    () => {
      const a: any = pick([
          [3, 4],
          [6, 8],
          [5, 12],
          [8, 15],
          [9, 12],
          [12, 16]
        ]),
        u: any = alea() < 0.5;
      return N(
        u ? `Calculer ${rac(`${a[0]}² + ${a[1]}²`)}.` : `Calculer ${rac(`${a[0] ** 2 + a[1] ** 2} − ${a[0] ** 2}`)}.`,
        u ? Math.hypot(...a) : a[1],
        u ? `${a[0] ** 2} + ${a[1] ** 2} = ${a[0] ** 2 + a[1] ** 2}<br>${rac(a[0] ** 2 + a[1] ** 2)} = ${Math.hypot(...a)}` : `${rac(a[1] ** 2)} = ${a[1]}`
      );
    },
    () => {
      let A: any;
      do A = R(12, 180);
      while (Number.isInteger(Math.sqrt(A)));
      return N(
        `Une parcelle carrée a une aire de ${A} m². Quelle est la longueur de son côté ? Arrondir au dixième.`,
        rnd(Math.sqrt(A), 1),
        `${rac(A)} ≈ ${nf(rnd(Math.sqrt(A), 1))} m`,
        { unit: 'm' }
      );
    },
    () => {
      const a: any = pick([
          [3, 4],
          [6, 8],
          [5, 12],
          [8, 15]
        ]),
        p: any = pr();
      return Q(
        `${p} écrit ${rac(`${a[0] ** 2} + ${a[1] ** 2}`)} = ${a[0]} + ${a[1]} = ${a[0] + a[1]}. Que faut-il répondre ?`,
        `C'est faux : on trouve ${Math.hypot(...a)}.`,
        ["C'est juste.", `C'est faux : on trouve ${a[0] * a[1]}.`],
        `On calcule d'abord la somme : ${rac(a[0] ** 2 + a[1] ** 2)} = ${Math.hypot(...a)}`
      );
    }
  ]);
  NN('c_racine', {
    p: () => {
      const a: any = R(3, 11),
        n: any = a * a + R(1, 2 * a);
      return [
        `Encadrer ${rac(n)} entre deux nombres entiers qui se suivent.`,
        [
          s(`[[${a}]]² = §`, `Combien vaut ${a}² ?`, a * a, `${a} × ${a}`),
          s(`[[${a + 1}]]² = §`, `Combien vaut ${a + 1}² ?`, (a + 1) ** 2, `${a + 1} × ${a + 1}`),
          s(`${a * a} < [[${n}]] < §`, "Compléter l'encadrement.", (a + 1) ** 2, `Le carré parfait juste après ${n}`),
          s(`§ < ${rac(n)} < ${a + 1}`, 'Quel est le plus petit des deux entiers ?', a, 'Prendre la racine carrée de chaque nombre.')
        ]
      ];
    },
    v: [`${rac(49)} = 7`, `(${rac(5)})² = 5`, `${rac(20)} est compris entre 4 et 5.`],
    f: [
      [`${rac(16)} = 8`, '4² = 16, donc la racine carrée est 4.'],
      [`${rac(9 + ' + ' + 16)} = 3 + 4`, `${rac(25)} = 5`],
      [`${rac('−4')} = −2`, "Un nombre négatif n'a pas de racine carrée."]
    ],
    r: [
      [rac(36), '6'],
      [rac(81), '9'],
      [`(${rac(7)})²`, '7'],
      [rac(100), '10']
    ],
    o: ['Chercher les carrés parfaits proches', 'Encadrer le nombre', 'Prendre les racines carrées', "Écrire l'encadrement"]
  });
  D_('c_racine', {
    l: "Le côté d'un carré d'aire 20 est " + rac(20) + '.',
    d: [
      "La *racine carrée* d'un nombre positif a est le nombre positif {{dont le carré est a}}. On la note " + rac('a') + '.',
      "Un *carré parfait* est {{le carré d'un entier}} : 1, 4, 9, 16, 25, 36…"
    ],
    r: [
      '(' + rac('a') + ')² = {{a, le nombre de départ}}',
      "Un nombre négatif {{n'a pas de racine carrée}}.",
      'Si a < b, alors ' + rac('a') + ' < ' + rac('b') + ' : on peut encadrer une racine carrée {{avec des carrés parfaits}}.'
    ],
    m: [
      'Chercher le carré parfait juste au-dessous et celui juste au-dessus.',
      'Prendre leurs racines carrées.',
      'Utiliser la touche √ pour une valeur approchée.'
    ],
    ex: ['Encadrer ' + rac(30) + ' entre deux entiers qui se suivent.', '25 < 30 < 36', '5 < ' + rac(30) + ' < 6']
  });
  /* ---------- Triangles égaux ---------- */
  const TRI: any = (a?: any, b?: any, C?: any, x?: any, y?: any, k?: any, rot?: any, fl?: any, c?: any) => {
    const p: any = [
      [0, 0],
      [a, 0],
      [b * Math.cos(C), -b * Math.sin(C)]
    ].map(([u, v]: any) => {
      const X: any = (fl ? -u : u) * k,
        Y: any = v * k;
      return [X * Math.cos(rot) - Y * Math.sin(rot), X * Math.sin(rot) + Y * Math.cos(rot)];
    });
    const mx: any = (Math.min(...p.map((z?: any) => z[0])) + Math.max(...p.map((z?: any) => z[0]))) / 2,
      my: any = (Math.min(...p.map((z?: any) => z[1])) + Math.max(...p.map((z?: any) => z[1]))) / 2;
    return p.map((z?: any) => [z[0] - mx + x, z[1] - my + y]);
  };
  const lab: any = (P?: any, n?: any, c?: any) => {
    const g: any = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
    return P.map((p?: any, i?: any) => {
      const dx: any = p[0] - g[0],
        dy: any = p[1] - g[1],
        l: any = Math.hypot(dx, dy);
      return tt(p[0] + (dx / l) * 13, p[1] + (dy / l) * 13 + 5, n[i], c, 14);
    }).join('');
  };
  const mid: any = (P?: any, i?: any, j?: any, t?: any, c: any = INK) => {
    const g: any = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3],
      m: any = [(P[i][0] + P[j][0]) / 2, (P[i][1] + P[j][1]) / 2],
      dx: any = m[0] - g[0],
      dy: any = m[1] - g[1],
      l: any = Math.hypot(dx, dy) || 1;
    return tt(m[0] + (dx / l) * 17, m[1] + (dy / l) * 12 + 5, t, c, 13);
  };
  const twoT: any = (o: any = {}) => {
    const P: any = TRI(6, 4.4, 1.05, 78, 78, 17, 0, false),
      k: any = o.k || 1,
      S: any = TRI(6, 4.4, 1.05, 224, 78, 17 * k, o.rot ?? 0.5, o.fl ?? true);
    const a: any = o.l || [],
      b: any = o.m || [];
    return svg(
      310,
      160,
      poly_(P, CL[1], K[1]) +
        poly_(S, CL[2], K[2]) +
        lab(P, 'BCA'.split(''), K[1]) +
        lab(S, 'EFD'.split(''), K[2]) +
        (a[0] ? mid(P, 0, 1, a[0]) : '') +
        (a[1] ? mid(P, 0, 2, a[1]) : '') +
        (a[2] ? mid(P, 1, 2, a[2]) : '') +
        (b[0] ? mid(S, 0, 1, b[0]) : '') +
        (b[1] ? mid(S, 0, 2, b[1]) : '') +
        (b[2] ? mid(S, 1, 2, b[2]) : ''),
      'Deux triangles ABC et DEF',
      310
    );
  };
  C3.twoT = twoT;
  C3.TRI = TRI;
  C3.lab = lab;
  C3.mid = mid;
  NF_('c_egaux', '1111222333', [
    () => {
      const a: any = R(4, 12),
        b: any = R(4, 12),
        i: any = R(0, 2),
        c: any = [
          ['BC', 'EF'],
          ['AB', 'DE'],
          ['AC', 'DF']
        ][i];
      return N(
        `Les triangles ABC et DEF sont égaux : A correspond à D, B à E et C à F. ${c[0]} = ${a} cm. Combien mesure ${c[1]} ?`,
        a,
        `[${c[0]}] et [${c[1]}] sont deux côtés qui se correspondent.`,
        { unit: 'cm' }
      );
    },
    () => {
      const a: any = R(25, 80),
        b: any = R(25, 80);
      return N(
        `Les triangles ABC et DEF sont égaux, avec A et D, B et E, C et F qui se correspondent. L'angle A mesure ${a}° et l'angle B mesure ${b}°. Combien mesure l'angle F ?`,
        180 - a - b,
        `L'angle F est égal à l'angle C.<br>180 − ${a} − ${b} = ${180 - a - b}°`,
        { unit: '°' }
      );
    },
    () => {
      const L: any = [
          ['Leurs trois côtés sont égaux deux à deux.', true],
          ['Leurs trois angles sont égaux deux à deux.', false],
          ["Deux côtés et l'angle entre ces côtés sont égaux.", true],
          ['Un côté et les deux angles à ses extrémités sont égaux.', true],
          ['Ils ont la même aire.', false],
          ['Ils ont le même périmètre.', false],
          ["Deux de leurs côtés sont égaux, et rien d'autre n'est connu.", false],
          ['Leurs côtés mesurent 5 cm, 7 cm et 8 cm.', true],
          ['Ils sont superposables.', true],
          ['Ils sont tous les deux isocèles.', false]
        ],
        t: any = pick(L);
      return Q(
        `On sait ceci de deux triangles : « ${t[0]} » Est-on sûr qu'ils sont égaux ?`,
        t[1] ? 'Oui' : 'Non',
        [t[1] ? 'Non' : 'Oui'],
        t[1] ? "C'est un des trois cas d'égalité." : 'Deux triangles différents peuvent avoir cette propriété.'
      );
    },
    () => {
      const a: any = R(5, 9),
        b: any = R(5, 9),
        c: any = R(5, 9),
        v: any = alea() < 0.5;
      return Q(
        `ABC a des côtés de ${a} cm, ${b} cm et ${c} cm. DEF a des côtés de ${c} cm, ${a} cm et ${v ? b : b + 1} cm. Ces triangles sont-ils égaux ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        v ? 'Les trois côtés sont égaux deux à deux.' : "Un côté n'a pas de côté égal dans l'autre triangle."
      );
    },
    () => {
      const a: any = R(5, 11),
        b: any = R(5, 11),
        g: any = R(30, 100),
        k: any = R(0, 2),
        T: any = [
          [`AB = DE = ${a} cm, AC = DF = ${b} cm, et les angles A et D mesurent ${g}°`, "deux côtés et l'angle entre eux"],
          [`BC = EF = ${a} cm, les angles B et E mesurent ${Math.min(g, 80)}°, les angles C et F mesurent 45°`, 'un côté et les deux angles à ses extrémités'],
          [`AB = DE = ${a} cm, AC = DF = ${b} cm et BC = EF = ${Math.max(a, b)} cm`, 'trois côtés']
        ];
      return Q(
        `On sait que ${T[k][0]}. Quel cas d'égalité utilise-t-on ?`,
        T[k][1],
        T.filter((_?: any, i?: any) => i !== k).map((t?: any) => t[1]),
        'Compter les côtés et les angles connus.'
      );
    },
    () => {
      const a: any = R(5, 9),
        b: any = R(5, 9),
        c: any = R(5, 9);
      return MM(
        'Ces deux triangles sont égaux. Compléter.',
        (f?: any) => row(`EF = ${f(a)} cm`, `DE = ${f(b)} cm`, `DF = ${f(c)} cm`),
        'A correspond à D, B à E et C à F.',
        { fig: twoT({ l: [`${a} cm`, `${b} cm`, `${c} cm`] }) }
      );
    },
    () => {
      const a: any = R(4, 9),
        b: any = R(4, 9),
        c: any = R(4, 9),
        h: any = R(3, 6);
      return N(
        `Deux triangles égaux ont chacun des côtés de ${a + 3} cm, ${b + 3} cm et ${c + 3} cm. Quelle est la somme de leurs périmètres ?`,
        2 * (a + b + c + 9),
        `Un périmètre : ${a + b + c + 9} cm<br>2 × ${a + b + c + 9} = ${2 * (a + b + c + 9)} cm`,
        { unit: 'cm' }
      );
    },
    () => {
      const a: any = R(5, 12),
        b: any = R(4, 9);
      return MM(
        `ABCD est un parallélogramme. La diagonale [AC] forme deux triangles ABC et CDA. AB = ${a} cm et BC = ${b} cm. Compléter.`,
        (f?: any) => row(`CD = ${f(a)} cm`, `DA = ${f(b)} cm`),
        'Les côtés opposés sont égaux. Les triangles ont aussi le côté [AC] en commun : ils sont égaux.'
      );
    },
    () => {
      const a: any = R(4, 9),
        b: any = R(4, 9),
        c: any = Math.max(a, b) + 1,
        k: any = alea() < 0.5;
      return Oq(
        `AB = DE = ${a} cm, AC = DF = ${b} cm et ${k ? `BC = EF = ${c} cm. L'angle A mesure 75°` : `les angles A et D mesurent 75°. BC = ${c} cm`}. Remettre dans l'ordre les étapes pour trouver ${k ? "l'angle D" : 'EF'}.`,
        [
          k ? 'Citer les trois égalités de côtés' : "Citer deux égalités de côtés et une égalité d'angles",
          "Nommer le cas d'égalité utilisé",
          'Conclure que les triangles sont égaux',
          k ? "En déduire que l'angle D est égal à l'angle A" : 'En déduire que EF est égal à BC'
        ],
        "On part de ce que l'on sait."
      );
    },
    () => {
      const p: any = pr(),
        a: any = R(40, 70),
        b: any = R(40, 65);
      return Q(
        `Deux triangles ont des angles de ${a}°, ${b}° et ${180 - a - b}°. ${p} affirme qu'ils sont égaux. Que faut-il répondre ?`,
        "On ne peut pas l'affirmer : l'un peut être plus grand que l'autre.",
        ["C'est juste : leurs angles sont égaux.", "C'est faux : ils ne sont jamais égaux."],
        'Avoir les mêmes angles ne suffit pas. Il faut au moins un côté.'
      );
    }
  ]);
  NN('c_egaux', {
    p: () => {
      const a: any = R(5, 9),
        b: any = R(5, 9),
        g: any = R(40, 80);
      return [
        `AB = DE = ${a} cm, AC = DF = ${b} cm, et les angles A et D mesurent ${g}°. BC = 7 cm. Trouver EF.`,
        [
          s('On connaît § côtés égaux', 'Combien de paires de côtés égaux connaît-on ?', 2, 'AB = DE et AC = DF'),
          s("L'angle connu est §", "Où se trouve l'angle A ?", ['entre ces deux côtés', "à l'opposé de ces côtés"], "L'angle A est formé par [AB] et [AC]."),
          s('Les triangles sont §', 'Que peut-on conclure ?', ['égaux', 'différents'], "C'est un des cas d'égalité."),
          s('EF = [[BC]] = § cm', 'Combien mesure EF ?', 7, '[EF] correspond à [BC].')
        ]
      ];
    },
    v: [
      'Deux triangles égaux ont la même aire.',
      'Deux triangles égaux sont superposables.',
      'Trois côtés égaux deux à deux suffisent pour affirmer que les triangles sont égaux.'
    ],
    f: [
      ['Trois angles égaux suffisent pour affirmer que les triangles sont égaux.', 'Les triangles ont la même forme, mais pas toujours la même taille.'],
      ['Deux triangles de même aire sont égaux.', 'Ils peuvent avoir des formes différentes.'],
      ["Si on retourne un triangle, il n'est plus égal au premier.", 'On peut le retourner pour le superposer.']
    ],
    r: [
      ['triangles égaux', 'superposables'],
      ['trois côtés égaux', "cas d'égalité"],
      ['trois angles égaux', 'même forme seulement'],
      ['côtés homologues', 'côtés qui se correspondent']
    ],
    o: ['Citer les trois égalités connues', "Nommer le cas d'égalité", 'Conclure', 'En déduire les autres égalités']
  });
  D_('c_egaux', {
    l: 'On retourne le triangle bleu : il se superpose au triangle orange.',
    d: [
      'Deux triangles sont *égaux* quand ils sont {{superposables}} : leurs côtés et leurs angles sont égaux deux à deux.',
      'Les côtés, les angles ou les sommets *homologues* sont {{ceux qui se correspondent}}.'
    ],
    r: [
      "Deux triangles sont égaux s'ils ont {{trois côtés égaux}} deux à deux.",
      "Ils sont égaux s'ils ont deux côtés égaux et {{l'angle entre ces côtés}} égal.",
      "Ils sont égaux s'ils ont un côté égal et {{les deux angles à ses extrémités}} égaux."
    ],
    m: [
      'Repérer trois égalités entre les deux triangles.',
      "Vérifier qu'elles correspondent à un cas d'égalité.",
      'En déduire les autres longueurs et les autres angles.'
    ],
    ex: [
      "AB = DE = 5 cm, BC = EF = 7 cm, AC = DF = 6 cm, et l'angle A mesure 78°. Quelle est la mesure de l'angle D ?",
      'Les trois côtés sont égaux deux à deux.',
      'Les triangles ABC et DEF sont égaux.',
      "L'angle D correspond à l'angle A : il mesure 78°."
    ]
  });
  /* ---------- Grandeurs composées ---------- */
  NF_('c_compo', '1111222333', [
    () => {
      const d: any = R(3, 25),
        t: any = R(2, 12);
      return N(`Un robinet remplit ${d * t} L en ${t} min. Quel est son débit, en L/min ?`, d, `{${d * t}|${t}} = ${d} L/min`, { unit: 'L/min' });
    },
    () => {
      const L: any = [
          ['km/h', 'une vitesse', 'grandeur quotient'],
          ['L/min', 'un débit', 'grandeur quotient'],
          ['g/cm³', 'une masse volumique', 'grandeur quotient'],
          ['kWh', 'une énergie', 'grandeur produit'],
          ['€/kg', 'un prix au kilogramme', 'grandeur quotient'],
          ['m²', 'une aire', 'grandeur produit'],
          ['habitants/km²', 'une densité de population', 'grandeur quotient']
        ],
        t: any = pick(L);
      return Q(
        `Quelle grandeur s'exprime en ${t[0]} ?`,
        t[1],
        some(
          L.filter((z?: any) => z !== t),
          2
        ).map((z?: any) => z[1]),
        `C'est une ${t[2]}.`
      );
    },
    () => {
      const [m, r]: any = pick([
          ['le fer', 7.8],
          ["l'aluminium", 2.7],
          ['le chêne', 0.7],
          ['le verre', 2.5],
          ['le plomb', 11.3],
          ['le cuivre', 8.9]
        ]),
        v: any = R(2, 20) * 10;
      return N(
        `La masse volumique ${m.startsWith('le') ? 'du ' + m.slice(3) : 'de ' + m} est ${nf(r)} g/cm³. Quelle est la masse d'un objet de ${v} cm³ ?`,
        z3(r * v),
        `${nf(r)} × ${v} = ${nf(z3(r * v))} g`,
        { unit: 'g' }
      );
    },
    () => {
      const P: any = pick([
          [0.1, 'une ampoule'],
          [2, 'un four'],
          [1.5, 'un radiateur'],
          [0.2, 'un téléviseur'],
          [2.5, 'un sèche-linge']
        ]),
        t: any = R(2, 10);
      return N(
        `${P[1][0].toUpperCase() + P[1].slice(1)} a une puissance de ${nf(P[0])} kW et fonctionne pendant ${t} h. Quelle énergie consomme-t-${P[1].startsWith('une') ? 'elle' : 'il'}, en kWh ?`,
        z3(P[0] * t),
        `${nf(P[0])} × ${t} = ${nf(z3(P[0] * t))} kWh`,
        { unit: 'kWh' }
      );
    },
    () => {
      const d: any = R(4, 20),
        t: any = R(3, 15);
      return N(
        `Un tuyau a un débit de ${d} L/min. Combien de temps faut-il, en minutes, pour remplir un bac de ${d * t} L ?`,
        t,
        `{${d * t}|${d}} = ${t} min`,
        { unit: 'min' }
      );
    },
    () => {
      const v: any = R(2, 9) * 10,
        r: any = pick([0.8, 2.5, 2.7, 7.8, 1.2]),
        m: any = z3(v * r);
      return N(
        `Un objet a une masse de ${nf(m)} g et un volume de ${v} cm³. Quelle est sa masse volumique, en g/cm³ ?`,
        r,
        `{${nf(m)}|${v}} = ${nf(r)} g/cm³`,
        { unit: 'g/cm³' }
      );
    },
    () => {
      const d: any = R(2, 20) * 3;
      return N(`Convertir ${d} L/min en L/h.`, d * 60, `1 h = 60 min, donc ${d} × 60 = ${d * 60} L/h.`, { unit: 'L/h' });
    },
    () => {
      const v: any = R(2, 30);
      return N(`Convertir ${v} m/s en km/h.`, z2(v * 3.6), `En 1 h : ${v} × 3 600 = ${nf(v * 3600)} m = ${nf(z2(v * 3.6))} km`, { unit: 'km/h' });
    },
    () => {
      const P: any = pick([1, 2, 1.5]),
        t: any = R(2, 5),
        j: any = pick([10, 20, 30]),
        p: any = pick([0.2, 0.25]);
      return MM(
        `Un radiateur de ${nf(P)} kW fonctionne ${t} h par jour pendant ${j} jours. 1 kWh coûte ${eur(p)}. Compléter.`,
        (f?: any) => row(`énergie : ${f(z2(P * t * j))} kWh`, `coût : ${f(z2(P * t * j * p))} €`),
        `${nf(P)} × ${t} × ${j} = ${nf(z2(P * t * j))} kWh<br>${nf(z2(P * t * j))} × ${nf(p)} = ${nf(z2(P * t * j * p))} €`
      );
    },
    () => {
      const p: any = pr(),
        d: any = R(6, 15),
        m: any = R(2, 5) * 10;
      return Q(
        `Un robinet a un débit de ${d} L/min. Pour ${m} s, ${p} calcule ${d} × ${m}. Quelle est l'erreur ?`,
        'Le temps doit être converti en minutes.',
        ['Il fallait diviser le débit par le temps.', "Il n'y a pas d'erreur."],
        `${m} s = {${m}|60} min, donc le volume est ${nf(rnd((d * m) / 60, 2))} L.`.replace(
          'volume est',
          Number.isInteger(rnd(((d * m) / 60) * 100, 6)) ? 'volume est' : 'volume est environ'
        )
      );
    }
  ]);
  NN('c_compo', {
    p: () => {
      const d: any = R(5, 20),
        t: any = R(3, 9),
        V: any = R(4, 9) * d;
      return [
        `Un robinet remplit ${d * t} L en ${t} min. En combien de temps remplit-il ${V} L ?`,
        [
          s('Débit = {volume|§}', 'Par quoi faut-il diviser le volume ?', ['temps', 'masse'], "L'unité est L/min."),
          s(`{[[${d * t}]]|[[${t}]]} = § L/min`, 'Quel est le débit ?', d, 'Diviser les litres par les minutes.'),
          s('Temps = {volume|§}', 'Comment calculer le temps ?', ['débit', 'temps'], 'Combien de fois le débit dans le volume ?'),
          s(`{[[${V}]]|[[${d}]]} = § min`, 'Quel est le temps ?', V / d, 'Effectuer la division.')
        ]
      ];
    },
    v: [
      "Un débit est le quotient d'un volume par un temps.",
      "Une énergie est le produit d'une puissance par un temps.",
      'Une vitesse est une grandeur quotient.'
    ],
    f: [
      ['1 m/s = 1 km/h', '1 m/s = 3,6 km/h'],
      ['Une masse volumique se mesure en grammes.', 'Elle se mesure en g/cm³ ou en kg/m³.'],
      ["L'unité kWh signifie kilowatts par heure.", "C'est un produit : kilowatts multipliés par heures."]
    ],
    r: [
      ['vitesse', '{distance|temps}'],
      ['débit', '{volume|temps}'],
      ['masse volumique', '{masse|volume}'],
      ['énergie', 'puissance × temps']
    ],
    o: ['Repérer les grandeurs connues', 'Vérifier les unités', 'Choisir la formule', "Calculer et écrire l'unité"]
  });
  D_('c_compo', {
    l: '12 L en 3 min : le débit est 4 L par minute.',
    d: [
      'Une *grandeur quotient* est obtenue {{en divisant deux grandeurs}}. Exemple : une vitesse, un débit.',
      'Une *grandeur produit* est obtenue {{en multipliant deux grandeurs}}. Exemple : une aire, une énergie.',
      "La *masse volumique* est la masse {{d'une unité de volume}}."
    ],
    r: [
      'Débit = {volume|temps}, par exemple {{en litres par minute}}.',
      'Masse volumique = {masse|volume}, par exemple {{en grammes par centimètre cube}}.',
      'Énergie = {{puissance multipliée par temps}}, en kilowattheures (kWh).'
    ],
    m: ["Lire l'unité : elle indique le calcul à faire.", 'Convertir les grandeurs si besoin.', "Calculer, puis écrire l'unité."],
    ex: [
      'Une pompe vide 240 L en 8 min. Quel est son débit, puis quel volume vide-t-elle en 20 min ?',
      'Débit : {240|8} = 30 L/min',
      'Volume : 30 × 20 = 600 L'
    ]
  });
  /* ---------- Événement contraire ---------- */
  const roue: any = (A?: any, o: any = {}) => {
    let a: any = -Math.PI / 2,
      g: any = '';
    A.forEach(([p, c, t]: any) => {
      const b: any = a + p * 2 * Math.PI,
        r: any = 62,
        P: any = (q?: any) => [80 + r * Math.cos(q), 76 + r * Math.sin(q)],
        u: any = P(a),
        v: any = P(b),
        m: any = (a + b) / 2;
      g +=
        `<path d="M80 76 L${u} A${r} ${r} 0 ${p > 0.5 ? 1 : 0} 1 ${v} Z" fill="${CL[c]}" stroke="${K[c]}" stroke-width="2.2"/>` +
        tt(80 + 38 * Math.cos(m), 81 + 38 * Math.sin(m), t, K[c], 14);
      a = b;
    });
    return svg(
      160,
      152,
      g +
        poly_(
          [
            [80, 4],
            [73, -4 + 0],
            [87, -4]
          ].map((p?: any) => [p[0], p[1] + 6]),
          INK,
          INK
        ),
      'Roue de loterie',
      190
    );
  };
  C3.roue = roue;
  const RO: any = () =>
    pick([
      [
        [0.5, 1, 'A'],
        [0.25, 2, 'B'],
        [0.25, 3, 'C']
      ],
      [
        [0.5, 2, 'A'],
        [0.3, 1, 'B'],
        [0.2, 3, 'C']
      ],
      [
        [0.25, 1, 'A'],
        [0.6, 2, 'B'],
        [0.15, 3, 'C']
      ],
      [
        [0.4, 3, 'A'],
        [0.4, 1, 'B'],
        [0.2, 2, 'C']
      ],
      [
        [0.7, 1, 'A'],
        [0.1, 2, 'B'],
        [0.2, 3, 'C']
      ]
    ]);
  NF_('c_contr', '1111222333', [
    () => {
      const p: any = R(1, 19) / 20;
      return N(`La probabilité d'un événement A est ${nf(p)}. Quelle est la probabilité de son contraire ?`, z2(1 - p), `1 − ${nf(p)} = ${nf(z2(1 - p))}`);
    },
    () => {
      const d: any = R(3, 15),
        n: any = R(1, d - 1);
      return MM(
        `La probabilité de gagner est {${n}|${d}}. Quelle est la probabilité de perdre ?`,
        (f?: any) => row(FR(f(d - n), d)),
        `1 − {${n}|${d}} = {${d}|${d}} − {${n}|${d}} = {${d - n}|${d}}`
      );
    },
    () => {
      const L: any = [
          ['Obtenir un nombre pair avec un dé', 'Obtenir un nombre impair', ['Obtenir 6', 'Obtenir un nombre plus grand que 3']],
          ['Obtenir au moins 5 avec un dé', 'Obtenir 1, 2, 3 ou 4', ['Obtenir 1', 'Obtenir 5 ou 6']],
          ['Tirer une boule rouge', "Tirer une boule qui n'est pas rouge", ['Tirer une boule bleue', 'Ne tirer aucune boule']],
          ['Gagner le match', 'Ne pas gagner le match', ['Perdre le match', 'Faire match nul']],
          ['Tous les élèves sont présents', 'Au moins un élève est absent', ['Tous les élèves sont absents', 'Un seul élève est absent']],
          ['Obtenir pile', 'Obtenir face', ['Lancer deux fois la pièce', 'Obtenir pile et face']],
          ["Le bus est à l'heure", "Le bus n'est pas à l'heure", ['Le bus est en panne', 'Le bus a une heure de retard']],
          ['Obtenir un 6 avec un dé', 'Obtenir 1, 2, 3, 4 ou 5', ['Obtenir 1', 'Obtenir un nombre impair']],
          ['Au moins une ampoule fonctionne', 'Aucune ampoule ne fonctionne', ['Une seule ampoule fonctionne', 'Toutes les ampoules fonctionnent']],
          ['Tirer un multiple de 5 parmi les nombres de 1 à 20', "Tirer un nombre qui n'est pas un multiple de 5", ['Tirer un multiple de 2', 'Tirer 5']]
        ],
        t: any = pick(L);
      return Q(`Quel est le contraire de l'événement « ${t[0]} » ?`, t[1], t[2], "Le contraire se réalise exactement quand l'événement ne se réalise pas.");
    },
    () => {
      const r: any = shuffle(RO()),
        i: any = R(0, 2),
        o: any = r.filter((_?: any, k?: any) => k !== i);
      return N(
        `Une roue s'arrête sur le secteur ${o[0][2]} avec la probabilité ${nf(o[0][0])} et sur le secteur ${o[1][2]} avec la probabilité ${nf(o[1][0])}. Quelle est la probabilité du dernier secteur, ${r[i][2]} ?`,
        r[i][0],
        `La somme des probabilités est 1 :<br>1 − ${nf(o[0][0])} − ${nf(o[1][0])} = ${nf(r[i][0])}`,
        { fig: roue(r) }
      );
    },
    () => {
      const t: any = pick([
        ['un dé à 6 faces bien équilibré', true],
        ['une pièce bien équilibrée', true],
        ['une roue avec un secteur plus grand que les autres', false],
        ['un sac avec 5 boules rouges et 1 boule bleue, en regardant la couleur', false],
        ['un dé truqué', false],
        ['une carte tirée au hasard dans un jeu, en regardant la carte précise', true],
        ["une punaise qui tombe pointe en l'air ou sur le côté", false],
        ['une roue partagée en 8 secteurs identiques', true]
      ]);
      return W(
        `Avec ${t[0]}, toutes les issues ont la même probabilité.`,
        t[1],
        t[1] ? "C'est une situation d'équiprobabilité." : "Certaines issues sont plus probables que d'autres."
      );
    },
    () => {
      const r: any = R(2, 6),
        b: any = R(2, 6),
        v: any = R(2, 6),
        T: any = r + b + v;
      return MM(
        `Un sac contient ${r} boules rouges, ${b} bleues et ${v} vertes. On tire une boule au hasard. Compléter.`,
        (f?: any) => row(`P(rouge) = ${FR(f(r), T)}`, `P(pas rouge) = ${FR(f(b + v), T)}`),
        `Il y a ${T} boules en tout. ${b} + ${v} = ${b + v} ne sont pas rouges.`
      );
    },
    () => {
      const p: any = R(5, 95);
      return N(
        `La météo annonce ${p} % de chances de pluie. Quelle est la probabilité, en pourcentage, qu'il ne pleuve pas ?`,
        100 - p,
        `100 − ${p} = ${100 - p} %`,
        { unit: '%' }
      );
    },
    () => {
      const p: any = pick([0.1, 0.2, 0.05, 0.3]),
        n: any = pick([200, 400, 500]);
      return MM(
        `À un jeu, la probabilité de gagner est ${nf(p)}. On joue ${n} parties. Compléter.`,
        (f?: any) => row(`probabilité de perdre : ${f(z2(1 - p))}`, `nombre de parties perdues attendu : ${f(z2((1 - p) * n))}`),
        `1 − ${nf(p)} = ${nf(z2(1 - p))}<br>${nf(z2(1 - p))} × ${n} = ${nf(z2((1 - p) * n))}`
      );
    },
    () => {
      const k: any = R(2, 9);
      return MM(
        `Un jeu a deux issues : gagner ou perdre. Perdre est ${k} fois plus probable que gagner. Quelle est la probabilité de gagner ?`,
        (f?: any) => row(FR(f(1), f(k + 1))),
        `On partage 1 en ${k + 1} parts égales : une part pour « gagner » et ${k} parts pour « perdre ».`
      );
    },
    () => {
      const p: any = pr(),
        a: any = pick([0.3, 0.4, 0.2]),
        b: any = pick([0.5, 0.3, 0.6]);
      return Q(
        `Une roue a trois secteurs A, B et C. ${p} annonce P(A) = ${nf(a)}, P(B) = ${nf(b)} et P(C) = ${nf(z2(1 - a - b + 0.1))}. Que faut-il répondre ?`,
        "C'est impossible : la somme dépasse 1.",
        ["C'est possible.", "C'est impossible : la somme est trop petite."],
        `${nf(a)} + ${nf(b)} + ${nf(z2(1 - a - b + 0.1))} = 1,1`
      );
    }
  ]);
  NN('c_contr', {
    p: () => {
      const r: any = R(2, 6),
        b: any = R(3, 9),
        T: any = r + b;
      return [
        `Un sac contient ${r} jetons gagnants et ${b} jetons perdants. Calculer la probabilité de perdre, à partir de celle de gagner.`,
        [
          s(`[[${r}]] + [[${b}]] = § jetons`, 'Combien y a-t-il de jetons en tout ?', T, 'Ajouter tous les jetons.'),
          s(`P(gagner) = {§|${T}}`, 'Combien y a-t-il de jetons gagnants ?', r, "Lire l'énoncé."),
          s('P(perdre) = § − P(gagner)', 'De quel nombre faut-il partir ?', 1, "C'est la somme de toutes les probabilités."),
          s(`P(perdre) = {§|${T}}`, 'Quel est le numérateur ?', b, `${T} − ${r}`)
        ]
      ];
    },
    v: [
      'La somme des probabilités de toutes les issues est 1.',
      'Si P(A) = 0,3, alors la probabilité du contraire est 0,7.',
      'Avec un dé équilibré, « pair » et « impair » sont contraires.'
    ],
    f: [
      ['Le contraire de « gagner » est toujours « perdre ».', "S'il existe un match nul, le contraire est « ne pas gagner »."],
      ['Une probabilité peut être égale à 1,2.', 'Une probabilité est comprise entre 0 et 1.'],
      ['Sur une roue, tous les secteurs ont toujours la même probabilité.', 'Un secteur plus grand est plus probable.']
    ],
    r: [
      ['issue', 'résultat possible'],
      ['événement contraire', 'se réalise quand A ne se réalise pas'],
      ['équiprobabilité', 'mêmes chances pour toutes les issues'],
      ['somme des probabilités', '1']
    ],
    o: ['Lister les issues', "Trouver la probabilité de l'événement", 'La soustraire à 1', 'Écrire la probabilité du contraire']
  });
  D_('c_contr', {
    l: 'La bande entière vaut 1 : gagner et ne pas gagner la partagent.',
    d: [
      "Une *issue* est {{un résultat possible}} d'une expérience aléatoire.",
      "L'*événement contraire* de A se réalise quand {{A ne se réalise pas}}. On le note Ā.",
      'Il y a *équiprobabilité* quand toutes les issues ont {{la même probabilité}}.'
    ],
    r: [
      'La somme des probabilités de toutes les issues est {{toujours égale à 1}}.',
      'P(Ā) = {{1 moins P(A)}}',
      'Une probabilité est comprise {{entre 0 et 1}}.'
    ],
    m: ['Chercher la probabilité la plus simple à calculer.', 'La soustraire à 1 pour obtenir celle du contraire.'],
    ex: [
      "Un sac contient 3 boules rouges et 9 boules d'autres couleurs. Quelle est la probabilité de ne pas tirer une boule rouge ?",
      'P(rouge) = {3|12} = {1|4}',
      'P(pas rouge) = 1 − {1|4} = {3|4}'
    ]
  });
  /* ---------- Repérage dans un pavé droit ---------- */
  const repP: any = (L?: any, l?: any, h?: any, o: any = {}) => {
    const u: any = Math.min(150 / L, 24),
      v: any = Math.min(80 / h, 22),
      w: any = Math.min(56 / l, 16),
      X: any = (x?: any, y?: any, z?: any) => [92 + x * u - y * w * 0.8, 98 - z * v + y * w * 0.62];
    const e: any = (a?: any, b?: any, d?: any, c: any = '#8A84B5') => ln(...X(...a), ...X(...b), c, d ? 1.4 : 1.8, d ? '4 4' : undefined);
    let g: any =
      e([L, 0, 0], [L, l, 0]) +
      e([0, l, 0], [L, l, 0]) +
      e([L, l, 0], [L, l, h]) +
      e([0, l, 0], [0, l, h]) +
      e([L, 0, 0], [L, 0, h]) +
      e([0, 0, h], [L, 0, h]) +
      e([0, 0, h], [0, l, h]) +
      e([L, 0, h], [L, l, h]) +
      e([0, l, h], [L, l, h]);
    const O: any = X(0, 0, 0),
      ax: any = (p?: any, c?: any, t?: any, dx?: any, dy?: any) => {
        const q: any = X(...p);
        return ln(...O, ...q, c, 3) + tt(q[0] + dx, q[1] + dy, t, c, 14);
      };
    g += ax([L + 0.7, 0, 0], K[1], 'x', 10, 5) + ax([0, l + 0.8, 0], K[2], 'y', -8, 10) + ax([0, 0, h + 0.7], K[3], 'z', 0, -6);
    for (let i: any = 1; i <= L; i++) g += tt(X(i, 0, 0)[0], X(i, 0, 0)[1] - 5, i, K[1], 10);
    for (let i: any = 1; i <= l; i++) g += tt(X(0, i, 0)[0] - 9, X(0, i, 0)[1] + 2, i, K[2], 10);
    for (let i: any = 1; i <= h; i++) g += tt(X(0, 0, i)[0] - 9, X(0, 0, i)[1] + 4, i, K[3], 10);
    (o.p || []).forEach(([x, y, z, t]: any) => {
      if (o.tr) g += ln(...O, ...X(x, 0, 0), K[1], 4.5) + ln(...X(x, 0, 0), ...X(x, y, 0), K[2], 3, '5 3') + ln(...X(x, y, 0), ...X(x, y, z), K[3], 3, '5 3');
      g += ci(...X(x, y, z), 5, K[4]) + tt(X(x, y, z)[0] + 12, X(x, y, z)[1] - 6, t, K[4], 15);
    });
    return svg(300, 176, g, 'Repère dans un pavé droit', 300);
  };
  C3.repP = repP;
  const SOM: any = (L?: any, l?: any, h?: any) => {
    const p: any = [
      [L, 0, 0],
      [L, l, 0],
      [0, l, 0],
      [0, 0, h],
      [L, 0, h],
      [L, l, h],
      [0, l, h]
    ];
    return p;
  };
  const co3: any = (p?: any) => `(${p.map((v?: any) => nf(v)).join(' ; ')})`;
  const DM3: any = () => {
    let a: any;
    do a = [R(3, 6), R(2, 4), R(2, 4)];
    while (new Set(a).size < 3);
    return a;
  };
  NF_('c_pave', '1111222333', [
    () => {
      const [L, l, h]: any = DM3(),
        p: any = pick(SOM(L, l, h));
      return MM(
        'Quelles sont les coordonnées du point M ?',
        (f?: any) => row(`( ${f(p[0])} ; ${f(p[1])} ; ${f(p[2])} )`),
        "On lit l'abscisse sur l'axe x, l'ordonnée sur l'axe y, puis l'altitude sur l'axe z.",
        { fig: repP(L, l, h, { p: [[...p, 'M']] }) }
      );
    },
    () => {
      const p: any = [R(1, 9), R(1, 9), R(1, 9)],
        i: any = R(0, 2);
      return N(
        `M a pour coordonnées ${co3(p)}. Quelle est son ${['abscisse', 'ordonnée', 'altitude'][i]} ?`,
        p[i],
        "Dans l'ordre : abscisse, ordonnée, altitude."
      );
    },
    () => {
      const [L, l, h]: any = DM3(),
        t: any = pick([
          ['sur la face du dessous', [R(1, L), R(1, l), 0], 'altitude'],
          ["sur l'axe des altitudes", [0, 0, R(1, h)], 'autre'],
          ["sur l'axe des abscisses", [R(1, L), 0, 0], 'autre']
        ]),
        P: any = R(1, 9),
        g: any = co3(t[1]);
      return Q(
        `Quel point est ${t[0]} ?`,
        g,
        [co3([R(1, L), R(1, l), R(1, h)]), co3([0, R(1, l), R(1, h)])],
        "Une coordonnée égale à 0 signifie que l'on n'avance pas dans cette direction."
      );
    },
    () => {
      const [L, l, h]: any = DM3(),
        S: any = shuffle(SOM(L, l, h));
      return Q(`Quel est le point M ?`, co3(S[0]), S.slice(1, 4).map(co3), "Lire les coordonnées dans l'ordre x, y, z.", {
        fig: repP(L, l, h, { p: [[...S[0], 'M']] })
      });
    },
    () => {
      const [L, l, h]: any = DM3();
      return MM(
        `Dans ce pavé droit, le repère a pour origine un sommet. Quelles sont les coordonnées du sommet opposé à l'origine ?`,
        (f?: any) => row(`( ${f(L)} ; ${f(l)} ; ${f(h)} )`),
        'On avance de toute la longueur, de toute la largeur et de toute la hauteur.',
        { fig: repP(L, l, h) }
      );
    },
    () => {
      const [L, l, h]: any = DM3(),
        i: any = R(0, 3),
        c: any = [
          [L, l],
          [L, h],
          [l, h]
        ][i % 3],
        f0: any = [
          [L / 2, l / 2, h],
          [L / 2, 0, h / 2],
          [L, l / 2, h / 2]
        ][i % 3],
        n: any = ['du dessus', 'située derrière, qui contient les axes x et z', 'de droite'][i % 3];
      return MM(
        `Le pavé droit mesure ${L} sur ${l} sur ${h}. Quelles sont les coordonnées du centre de la face ${n} ?`,
        (f?: any) => row(`( ${f(f0[0])} ; ${f(f0[1])} ; ${f(f0[2])} )`),
        "Le centre d'une face est à la moitié de chacune de ses deux dimensions.",
        { fig: repP(L, l, h) }
      );
    },
    () => {
      const p: any = [R(1, 5), R(1, 5), R(0, 4)],
        d: any = R(2, 5),
        i: any = R(0, 2),
        q: any = p.slice();
      q[i] += d;
      return MM(
        `Un drone est au point ${co3(p)}. ${['Il avance de ' + d + " dans le sens de l'axe x.", 'Il avance de ' + d + " dans le sens de l'axe y.", 'Il monte de ' + d + '.'][i]} Où arrive-t-il ?`,
        (f?: any) => row(`( ${f(q[0])} ; ${f(q[1])} ; ${f(q[2])} )`),
        `Une seule coordonnée change : ${p[i]} + ${d} = ${q[i]}.`
      );
    },
    () => {
      const [L, l, h]: any = DM3();
      return N(
        `Dans un repère, le sommet opposé à l'origine d'un pavé droit a pour coordonnées (${L * 2} ; ${l * 2} ; ${h * 2}), en cm. Quel est le volume du pavé ?`,
        8 * L * l * h,
        `${L * 2} × ${l * 2} × ${h * 2} = ${8 * L * l * h} cm³`,
        { unit: 'cm³' }
      );
    },
    () => {
      const a: any = pick([
          [3, 4],
          [6, 8],
          [5, 12],
          [8, 6],
          [4, 3]
        ]),
        z: any = R(1, 6);
      return N(
        `A est au point (0 ; 0 ; ${z}) et B au point (${a[0]} ; ${a[1]} ; ${z}). Quelle est la distance AB ?`,
        Math.hypot(...a),
        `A et B ont la même altitude. Avec Pythagore : ${a[0]}² + ${a[1]}² = ${a[0] ** 2 + a[1] ** 2} = ${Math.hypot(...a)}²`
      );
    },
    () => {
      let p: any;
      do p = [R(1, 6), R(1, 6), R(1, 6)];
      while (new Set(p).size < 3);
      return Q(
        `${pr()} part de l'origine, avance de ${p[0]} selon l'axe x, de ${p[1]} selon l'axe y, puis monte de ${p[2]}. La réponse donnée est ${co3([p[2], p[0], p[1]])}. Que faut-il répondre ?`,
        `C'est faux : le point est ${co3(p)}.`,
        ["C'est juste.", `C'est faux : le point est ${co3([p[1], p[0], p[2]])}.`],
        "L'ordre est toujours : abscisse, ordonnée, altitude."
      );
    }
  ]);
  NN('c_pave', {
    p: () => {
      const [L, l, h]: any = DM3();
      return [
        `Un pavé droit mesure ${L} sur ${l} sur ${h}. On part de l'origine et on rejoint le sommet opposé. Trouver ses coordonnées.`,
        [
          s(`Abscisse : §`, `On avance de toute la longueur, ${L}, selon l'axe x. Quelle est l'abscisse ?`, L, 'Première coordonnée'),
          s('Ordonnée : §', `On avance de toute la largeur, ${l}, selon l'axe y. Quelle est l'ordonnée ?`, l, 'Deuxième coordonnée'),
          s('Altitude : §', `On monte de toute la hauteur, ${h}. Quelle est l'altitude ?`, h, 'Troisième coordonnée'),
          s('Coordonnées : §', 'Quelles sont les coordonnées du sommet ?', [co3([L, l, h]), co3([h, l, L])], 'Abscisse, ordonnée, altitude')
        ]
      ];
    },
    v: [
      "Dans l'espace, un point est repéré par trois nombres.",
      'Un point de la face du dessous a une altitude égale à 0.',
      "L'origine du repère a pour coordonnées (0 ; 0 ; 0)."
    ],
    f: [
      ["Deux nombres suffisent pour repérer un point dans l'espace.", 'Il en faut trois : abscisse, ordonnée et altitude.'],
      ["La première coordonnée est l'altitude.", "L'altitude est la troisième coordonnée."],
      ['(2 ; 3 ; 4) et (4 ; 3 ; 2) sont le même point.', "L'ordre des coordonnées compte."]
    ],
    r: [
      ['première coordonnée', 'abscisse'],
      ['deuxième coordonnée', 'ordonnée'],
      ['troisième coordonnée', 'altitude'],
      ['(0 ; 0 ; 0)', 'origine']
    ],
    o: ["Partir de l'origine", "Avancer selon l'axe des abscisses", "Avancer selon l'axe des ordonnées", "Monter selon l'axe des altitudes"]
  });
  D_('c_pave', {
    l: 'Pour atteindre M : avancer selon x, puis selon y, puis monter.',
    d: [
      "Un *repère de l'espace* a une origine et {{trois axes gradués}}.",
      'Un point est repéré par trois *coordonnées* : {{abscisse, ordonnée et altitude}}, toujours dans cet ordre.',
      "L'*origine* est le point {{de coordonnées (0 ; 0 ; 0)}}."
    ],
    r: ['Un point de la face du dessous a {{une altitude nulle}}.', 'Si on se déplace selon un seul axe, {{une seule coordonnée}} change.'],
    m: ["Partir de l'origine.", "Avancer selon l'axe x, puis selon l'axe y.", "Monter ou descendre selon l'axe z."],
    ex: [
      "Un pavé droit mesure 5 sur 3 sur 2. Quelles sont les coordonnées du sommet opposé à l'origine ?",
      'On avance de 5, puis de 3, puis on monte de 2.',
      'Ses coordonnées sont (5 ; 3 ; 2).'
    ]
  });
  /* ---------- Fractions irréductibles ---------- */
  const PRM: any = [2, 3, 5, 7],
    decp: any = (n?: any) => {
      const o: any = [];
      for (let p: any = 2; n > 1; p++)
        while (n % p === 0) {
          o.push(p);
          n /= p;
        }
      return o;
    };
  const FI2: any = () => {
    let a: any, b: any;
    do {
      a = R(2, 11);
      b = R(3, 13);
    } while (gcd(a, b) !== 1 || a === b);
    const k: any = pick([4, 6, 8, 9, 10, 12, 14, 15, 18, 21]);
    return [a * k, b * k, a, b, k];
  };
  NF_('c_irred', '1111222333', [
    () => {
      const [n, d, a, b, k]: any = FI2();
      return MM(
        `On divise le numérateur et le dénominateur de {${n}|${d}} par ${k}. Compléter.`,
        (f?: any) => row(`${FR(n, d)} = ${FR(f(a), f(b))}`),
        `{${n}|${k}} = ${a} et {${d}|${k}} = ${b}`
      );
    },
    () => {
      let a: any, b: any;
      do {
        a = R(6, 40);
        b = R(6, 40);
      } while (a === b);
      const g: any = gcd(a, b),
        v: any = alea() < 0.5;
      if ((g === 1) !== v) return F.c_irred[1]();
      return W(
        `La fraction {${a}|${b}} est irréductible.`,
        g === 1,
        g === 1 ? `Le seul diviseur commun à ${a} et ${b} est 1.` : `${a} et ${b} sont divisibles par ${g}.`
      );
    },
    () => {
      const n: any = pick([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 50, 54, 60, 63, 72, 75, 84, 90]),
        p: any = decp(n);
      return Q(
        `Quelle est la décomposition de ${n} en produit de facteurs premiers ?`,
        p.join(' × '),
        [p.length > 2 ? `${p[0] * p[1]} × ${p.slice(2).join(' × ')}` : `1 × ${n}`, `2 × ${n / 2 === Math.floor(n / 2) ? n / 2 : n}`].filter(
          (t?: any) => t !== p.join(' × ')
        ),
        'Tous les facteurs doivent être des nombres premiers.'
      );
    },
    () => {
      let a: any, b: any;
      do {
        a = pick([12, 18, 24, 30, 36, 40, 42, 45, 48, 54, 60]);
        b = pick([12, 18, 24, 30, 36, 40, 42, 45, 48, 54, 60, 72]);
      } while (a === b);
      return N(
        `Quel est le plus grand diviseur commun à ${a} et ${b} ?`,
        gcd(a, b),
        `${a} = ${decp(a).join(' × ')}<br>${b} = ${decp(b).join(' × ')}<br>On multiplie les facteurs communs : ${gcd(a, b)}`
      );
    },
    () => {
      const [n, d, a, b]: any = FI2();
      return MM(
        `Rendre la fraction {${n}|${d}} irréductible.`,
        (f?: any) => row(`${FR(n, d)} = ${FR(f(a), f(b))}`),
        `Le plus grand diviseur commun à ${n} et ${d} est ${n / a}.`
      );
    },
    () => {
      const p: any = some([2, 3, 5, 7, 11], 3).sort((a?: any, b?: any) => a - b),
        a: any = p[0] * p[1] * pick([2, 3, 5]),
        b: any = p[0] * p[1] * p[2];
      const g: any = gcd(a, b);
      if (a === b || a / g === 1 || b / g === 1) return F.c_irred[5]();
      return MM(
        `${a} = ${decp(a).join(' × ')} et ${b} = ${decp(b).join(' × ')}. Compléter.`,
        (f?: any) => row(`plus grand diviseur commun : ${f(g)}`, `${FR(a, b)} = ${FR(f(a / g), f(b / g))}`),
        `On simplifie les facteurs communs : ${decp(g).join(' × ')} = ${g}`
      );
    },
    () => {
      const [n, d, a, b, k]: any = FI2(),
        q: any = PRM.filter((p?: any) => k % p === 0)[0];
      return Q(
        `Quelle est la forme irréductible de {${n}|${d}} ?`,
        `{${a}|${b}}`,
        [`{${n / q}|${d / q}}`, `{${b}|${a}}`, `{${a}|${b + 1}}`].filter((t?: any) => t !== `{${a}|${b}}`),
        `On divise par ${k} en haut et en bas.`
      );
    },
    () => {
      let a: any, b: any;
      do {
        a = pick([24, 30, 36, 40, 42, 48, 54, 60]);
        b = pick([36, 40, 45, 48, 60, 72, 84, 90]);
      } while (a === b || gcd(a, b) < 6 || gcd(a, b) === Math.min(a, b));
      const g: any = gcd(a, b);
      return MM(
        `On répartit ${a} biscuits et ${b} bonbons dans des sachets tous identiques, sans reste. On veut le plus de sachets possible. Compléter.`,
        (f?: any) => row(`nombre de sachets : ${f(g)}`, `biscuits par sachet : ${f(a / g)}`, `bonbons par sachet : ${f(b / g)}`),
        `Le plus grand diviseur commun à ${a} et ${b} est ${g}.`
      );
    },
    () => {
      let L: any, l: any;
      do {
        const g: any = pick([20, 25, 30, 40, 50, 60]);
        L = g * R(5, 9);
        l = g * R(3, 7);
      } while (L <= l);
      const g: any = gcd(L, l);
      return MM(
        `On recouvre un sol de ${L} cm sur ${l} cm avec des carreaux carrés entiers, les plus grands possible. Compléter.`,
        (f?: any) => row(`côté d'un carreau : ${f(g)} cm`, `nombre de carreaux : ${f(((L / g) * l) / g)}`),
        `{${L}|${g}} = ${L / g} et {${l}|${g}} = ${l / g}<br>${L / g} × ${l / g} = ${((L / g) * l) / g}`
      );
    },
    () => {
      const [n, d, a, b, k]: any = FI2(),
        p: any = pr(),
        q: any = PRM.filter((z?: any) => k % z === 0)[0];
      return Q(
        `${p} simplifie {${n}|${d}} et s'arrête à {${n / q}|${d / q}}. Cette fraction est-elle irréductible ?`,
        'Non, on peut encore la simplifier.',
        ['Oui, elle est irréductible.', "Non, elle n'est pas égale à la première."],
        `On trouve finalement {${a}|${b}}.`
      );
    }
  ]);
  NN('c_irred', {
    p: () => {
      const p: any = pick([2, 3]),
        q: any = pick([5, 7]),
        a: any = pick([2, 3]),
        b: any = pick([5, 7, 11].filter((z?: any) => z !== q)),
        n: any = p * q * a,
        d: any = p * q * b;
      return [
        `Rendre {${n}|${d}} irréductible à l'aide de facteurs premiers.`,
        [
          s(`${n} = ${p} × ${q} × §`, 'Quel est le facteur manquant ?', a, `{${n}|${p * q}}`),
          s(`${d} = ${p} × ${q} × §`, 'Quel est le facteur manquant ?', b, `{${d}|${p * q}}`),
          s(`Facteurs communs : ${p} et §`, "Quel est l'autre facteur commun ?", q, 'Comparer les deux décompositions.'),
          s(`{${n}|${d}} = §`, 'Quelle est la fraction irréductible ?', [`{${a}|${b}}`, `{${p}|${q}}`], 'Garder les facteurs qui ne sont pas communs.')
        ]
      ];
    },
    v: ['{3|7} est irréductible.', 'On ne change pas une fraction en divisant le haut et le bas par le même nombre.', '60 = 2 × 2 × 3 × 5'],
    f: [
      ['{15|21} est irréductible.', '15 et 21 sont divisibles par 3.'],
      ['30 = 5 × 6 est une décomposition en facteurs premiers.', "6 n'est pas premier : 30 = 2 × 3 × 5."],
      ['Pour simplifier, on soustrait le même nombre en haut et en bas.', 'On divise par le même nombre.']
    ],
    r: [
      ['{12|18}', '{2|3}'],
      ['{15|20}', '{3|4}'],
      ['{14|35}', '{2|5}'],
      ['{30|36}', '{5|6}']
    ],
    o: ['Décomposer le numérateur en facteurs premiers', 'Décomposer le dénominateur', 'Repérer les facteurs communs', 'Simplifier par ces facteurs']
  });
  D_('c_irred', {
    l: '{12|18} et {2|3} : la même quantité, avec moins de parts.',
    d: [
      'Une fraction est *irréductible* quand le seul diviseur commun à ses deux nombres est {{le nombre 1}}.',
      'Un *diviseur commun* à deux nombres est un nombre qui {{divise les deux}}.',
      'Un *nombre premier* a exactement deux diviseurs : {{1 et lui-même}}.'
    ],
    r: [
      'Une fraction ne change pas si on divise ses deux nombres {{par un même nombre}} différent de 0.',
      "Tout entier plus grand que 1 s'écrit comme un produit {{de facteurs premiers}}.",
      'En simplifiant par le {{plus grand diviseur commun}}, on obtient directement la fraction irréductible.'
    ],
    m: ['Décomposer les deux nombres en facteurs premiers.', 'Repérer les facteurs communs.', 'Simplifier par ces facteurs.'],
    ex: ['Rendre {60|84} irréductible.', '60 = 2 × 2 × 3 × 5', '84 = 2 × 2 × 3 × 7', 'Facteurs communs : 2 × 2 × 3 = 12', '{60|84} = {5|7}']
  });
  /* ---------- Puissances d'exposant négatif ---------- */
  const E_: any = (b?: any, n?: any) => `${b}^{${n < 0 ? '−' + -n : n}}`;
  NF_('c_pneg', '1111222333', [
    () => {
      const n: any = R(1, 6);
      return alea() < 0.5
        ? N(`Compléter l'exposant : ${nd(10 ** -n)} = 10^{…}`, -n, `Il y a ${n} chiffre${n > 1 ? 's' : ''} après la virgule : 10^{−${n}}.`)
        : N(`Écrire 10^{−${n}} sous forme décimale.`, rnd(10 ** -n, 7), `10^{−${n}} = {1|10^{${n}}} = ${nd(10 ** -n)}`);
    },
    () => {
      const b: any = pick([2, 3, 4, 5, 6, 7]),
        n: any = R(1, 3);
      return MM(`Écrire ${b}^{−${n}} sous forme d'une fraction.`, (f?: any) => row(FR(f(1), f(b ** n))), `${b}^{−${n}} = {1|${b}^{${n}}} = {1|${b ** n}}`);
    },
    () => {
      const a: any = R(2, 6),
        n: any = R(2, 6);
      return N(`Compléter l'exposant : 10^{${a}} × 10^{−${a + n}} = 10^{…}`, -n, `On ajoute les exposants : ${a} + (−${a + n}) = −${n}`);
    },
    () => {
      const b: any = R(2, 9),
        n: any = R(2, 4);
      return Q(
        `Quelle expression est égale à ${b}^{−${n}} ?`,
        `{1|${b}^{${n}}}`,
        [`−${b}^{${n}}`, `${b} × (−${n})`],
        'Un exposant négatif donne un inverse, pas un nombre négatif.'
      );
    },
    () => {
      const a: any = R(2, 5),
        m: any = R(2, 6),
        n: any = R(1, 4),
        b: any = pick([2, 3, 5, 7, 10]);
      return N(`Compléter l'exposant : {${b}^{${n}}|${b}^{${n + m}}} = ${b}^{…}`, -m, `On soustrait les exposants : ${n} − ${n + m} = −${m}`);
    },
    () => {
      const a: any = R(11, 98) / 10,
        n: any = R(2, 5);
      return N(
        `Écrire ${nf(a)} × 10^{−${n}} sous forme décimale.`,
        rnd(a * 10 ** -n, 8),
        `La virgule se décale de ${n} rang${n > 1 ? 's' : ''} vers la gauche : ${nd(rnd(a * 10 ** -n, 8))}`
      );
    },
    () => {
      const a: any = R(11, 98),
        n: any = R(3, 6);
      return MM(
        `Donner l'écriture scientifique de ${nd(rnd(a * 10 ** -(n + 1), 8))}.`,
        (f?: any) => row(`${f(a / 10)} × 10${f.s ? '' : ''}<sup>${f(-n)}</sup>`),
        `Le premier nombre est compris entre 1 et 10 : ${nf(a / 10)}. Puis on compte ${n} rangs.`
      );
    },
    () => {
      const L: any = [
          ['un cheveu', 0.00008, '8 × 10^{−5} m', ['8 × 10^{5} m', '8 × 10^{−4} m']],
          ['une bactérie', 0.000002, '2 × 10^{−6} m', ['2 × 10^{6} m', '2 × 10^{−5} m']],
          ['un virus', 0.0000001, '1 × 10^{−7} m', ['1 × 10^{−6} m', '1 × 10^{7} m']],
          ['un grain de sel', 0.0003, '3 × 10^{−4} m', ['3 × 10^{4} m', '3 × 10^{−3} m']],
          ['un globule rouge', 0.000007, '7 × 10^{−6} m', ['7 × 10^{−7} m', '7 × 10^{6} m']],
          ['un grain de pollen', 0.00003, '3 × 10^{−5} m', ['3 × 10^{−4} m', '3 × 10^{5} m']],
          ['un acarien', 0.0004, '4 × 10^{−4} m', ['4 × 10^{−3} m', '4 × 10^{4} m']],
          ['une fourmi', 0.005, '5 × 10^{−3} m', ['5 × 10^{−2} m', '5 × 10^{3} m']],
          ['une levure', 0.000006, '6 × 10^{−6} m', ['6 × 10^{−5} m', '6 × 10^{6} m']]
        ],
        t: any = pick(L);
      return Q(
        `La taille d'${t[0]} est environ ${nd(t[1])} m. Quelle est son écriture scientifique ?`,
        t[2],
        t[3],
        'On compte les rangs entre la virgule et le premier chiffre non nul.'
      );
    },
    () => {
      const a: any = R(2, 4),
        b: any = R(2, 4),
        m: any = R(2, 5),
        n: any = R(m + 1, m + 5);
      return MM(
        `Calculer ${a} × 10^{${m}} × ${b} × 10^{−${n}}. Donner le résultat avec une puissance de 10.`,
        (f?: any) => row(`${f(a * b)} × 10<sup>${f(m - n)}</sup>`),
        `${a} × ${b} = ${a * b}<br>${m} + (−${n}) = −${n - m}`
      );
    },
    () => {
      const b: any = R(2, 9),
        n: any = R(2, 3),
        p: any = pr();
      return Q(
        `${p} écrit ${b}^{−${n}} = −${b ** n}. Quelle est l'erreur ?`,
        "Un exposant négatif donne l'inverse, pas l'opposé.",
        ['Il fallait écrire ' + b * n + '.', "Il n'y a pas d'erreur."],
        `${b}^{−${n}} = {1|${b ** n}}`
      );
    }
  ]);
  NN('c_pneg', {
    p: () => {
      const b: any = pick([2, 3, 5]),
        n: any = R(2, 3);
      return [
        `Calculer ${b}^{−${n}}.`,
        [
          s("L'exposant est §", "Quel est le signe de l'exposant ?", ['négatif', 'positif'], 'Regarder le petit nombre en haut.'),
          s(`${b}^{−${n}} = {1|${b}^{§}}`, "Quel est l'exposant au dénominateur ?", n, "C'est l'opposé de l'exposant."),
          s(`[[${b}]]^{[[${n}]]} = §`, `Combien vaut ${b}^{${n}} ?`, b ** n, `${Array(n).fill(b).join(' × ')}`),
          s(`${b}^{−${n}} = §`, 'Quel est le résultat ?', [`{1|${b ** n}}`, `−${b ** n}`], "C'est l'inverse du nombre trouvé.")
        ]
      ];
    },
    v: ['10^{−2} = 0,01', '2^{−3} = {1|8}', "5^{−1} est l'inverse de 5."],
    f: [
      ['3^{−2} = −9', '3^{−2} = {1|9}'],
      ['10^{−3} = −1 000', '10^{−3} = 0,001'],
      ['Un nombre avec un exposant négatif est toujours négatif.', '2^{−1} = 0,5 est positif.']
    ],
    r: [
      ['10^{−1}', '0,1'],
      ['10^{−3}', '0,001'],
      ['2^{−2}', '{1|4}'],
      ['3^{0}', '1']
    ],
    o: ["Repérer l'exposant négatif", "Écrire l'inverse avec l'exposant positif", 'Calculer la puissance', 'Écrire la fraction ou le nombre décimal']
  });
  D_('c_pneg', {
    l: "Chaque fois que l'exposant baisse de 1, on divise par 10.",
    d: [
      "Pour un nombre a différent de 0 et un entier n, a^{−n} est {{l'inverse de a puissance n}} : a^{−n} = {1|a^{n}}.",
      "L'*écriture scientifique* d'un nombre est un produit : un nombre compris {{entre 1 et 10}} (10 exclu), multiplié par une puissance de 10."
    ],
    r: [
      '10^{−n} = 0,00…01, avec {{n chiffres après la virgule}}.',
      'a^{n} × a^{m} = a^{n + m} : on {{ajoute les exposants}}.',
      '{a^{n}|a^{m}} = a^{n − m} : on {{soustrait les exposants}}.',
      'a^{0} = {{1, par convention}}'
    ],
    m: ["Écrire l'inverse avec un exposant positif.", 'Calculer la puissance.', 'Donner le résultat en fraction ou en nombre décimal.'],
    ex: ['Calculer 4^{−2}, puis écrire 0,000 6 en écriture scientifique.', '4^{−2} = {1|4^{2}} = {1|16}', '0,000 6 = 6 × 10^{−4}']
  });
  /* ---------- Identité remarquable ---------- */
  const X2: any = V('x') + '²';
  NF_('c_ident', '1111222333', [
    () => {
      const a: any = R(2, 12);
      return Q(`Développer (_x + ${a})(_x − ${a}).`, `${X2} − ${a * a}`, [`${X2} + ${a * a}`, `${X2} − ${2 * a}`], `On utilise (a + b)(a − b) = a² − b².`);
    },
    () => {
      const a: any = R(2, 12);
      return Q(`Factoriser ${X2} − ${a * a}.`, `(_x + ${a})(_x − ${a})`, [`(_x − ${a})(_x − ${a})`, `_x(_x − ${a * a})`], `${a * a} = ${a}²`);
    },
    () => {
      const a: any = R(2, 15);
      return MM(`Compléter avec le même nombre.`, (f?: any) => row(`${X2} − ${a * a} = (${V('x')} + ${f(a)})(${V('x')} − ${f(a)})`), `${a * a} = ${a}²`);
    },
    () => {
      const k: any = R(2, 9),
        b: any = R(2, 9);
      return Q(
        `Factoriser ${k}_x + ${k * b}.`,
        `${k}(_x + ${b})`,
        [`${k}(_x + ${k * b})`, `${k * b}(_x + ${k})`],
        `${k * b} = ${k} × ${b} : le facteur commun est ${k}.`
      );
    },
    () => {
      const k: any = R(2, 9);
      return Q(`Factoriser ${X2} + ${k}_x.`, `_x(_x + ${k})`, [`_x(_x + ${k}_x)`, `${k}(_x + 1)`], 'Le facteur commun est _x.');
    },
    () => {
      const p: any = pick([2, 3, 4, 5]),
        a: any = R(2, 9);
      return Q(
        `Développer (${p}_x + ${a})(${p}_x − ${a}).`,
        `${p * p}${X2} − ${a * a}`,
        [`${p}${X2} − ${a * a}`, `${p * p}${X2} + ${a * a}`],
        `(${p}_x)² = ${p * p}${X2} et ${a}² = ${a * a}`
      );
    },
    () => {
      const n: any = pick([20, 30, 40, 50, 100]),
        a: any = R(1, 4);
      return MM(
        `Calculer ${n + a} × ${n - a} sans poser la multiplication.`,
        (f?: any) => row(`(${n} + ${a})(${n} − ${a}) = ${f(n)}² − ${f(a)}²`, `résultat : ${f(n * n - a * a)}`),
        `${nf(n * n)} − ${a * a} = ${nf(n * n - a * a)}`
      );
    },
    () => {
      const a: any = R(2, 12);
      return MM(
        `Résoudre l'équation ${X2} − ${a * a} = 0. Écrire la plus petite solution en premier.`,
        (f?: any) => row(`${V('x')} = ${f(-a)} ou ${V('x')} = ${f(a)}`),
        `(_x + ${a})(_x − ${a}) = 0<br>_x + ${a} = 0 ou _x − ${a} = 0`
      );
    },
    () => {
      const a: any = R(5, 30),
        d: any = R(1, 4),
        b: any = a - d;
      return N(`Calculer astucieusement ${a}² − ${b}².`, a * a - b * b, `(${a} + ${b})(${a} − ${b}) = ${a + b} × ${d} = ${a * a - b * b}`);
    },
    () => {
      const a: any = R(2, 9),
        p: any = pr();
      return Q(
        `${p} écrit ${X2} + ${a * a} = (_x + ${a})(_x − ${a}). Que faut-il répondre ?`,
        `C'est faux : le produit est égal à ${X2} − ${a * a}.`,
        ["C'est juste.", `C'est faux : le produit est égal à ${X2} + ${2 * a}.`],
        "L'identité donne une différence de deux carrés."
      );
    }
  ]);
  NN('c_ident', {
    p: () => {
      const a: any = R(3, 11);
      return [
        `Factoriser ${X2} − ${a * a}.`,
        [
          s(`${X2} est le carré de §`, 'De quoi est-ce le carré ?', ['_x', '2_x'], '_x × _x'),
          s(`${a * a} = §²`, `De quel nombre positif ${a * a} est-il le carré ?`, a, `${a} × ${a}`),
          s('On utilise a² − b² = (a + b)(a § b)', 'Quel est le signe manquant ?', ['−', '+'], 'Un facteur avec +, un facteur avec −'),
          s(`${X2} − ${a * a} = §`, 'Quelle est la forme factorisée ?', [`(_x + ${a})(_x − ${a})`, `(_x − ${a})(_x − ${a})`], 'Remplacer a et b.')
        ]
      ];
    },
    v: [`(_x + 5)(_x − 5) = ${X2} − 25`, '101 × 99 = 100² − 1', '3_x + 12 = 3(_x + 4)'],
    f: [
      [`(_x + 3)(_x − 3) = ${X2} + 9`, `C'est ${X2} − 9.`],
      [`${X2} − 16 = (_x − 8)(_x + 8)`, '16 = 4², donc on obtient (_x − 4)(_x + 4).'],
      ["Factoriser, c'est transformer un produit en somme.", "C'est transformer une somme en produit."]
    ],
    r: [
      [`${X2} − 9`, '(_x + 3)(_x − 3)'],
      [`${X2} − 36`, '(_x + 6)(_x − 6)'],
      ['6_x + 12', '6(_x + 2)'],
      [`${X2} + 6_x`, '_x(_x + 6)']
    ],
    o: ['Repérer une différence de deux carrés', 'Trouver les nombres élevés au carré', "Appliquer l'identité", 'Vérifier en développant']
  });
  D_('c_ident', {
    l: "On découpe et on déplace : l'aire a² − b² devient un rectangle.",
    d: [
      "*Développer*, c'est transformer {{un produit en somme}}.",
      "*Factoriser*, c'est transformer {{une somme en produit}}.",
      'Une *identité remarquable* est une égalité {{vraie pour tous les nombres}}, utile pour calculer vite.'
    ],
    r: ['(a + b)(a − b) = {{a² moins b²}}', 'k × a + k × b = {{k(a + b)}} : k est le facteur commun.'],
    m: ['Chercher un facteur commun.', 'Sinon, chercher une différence de deux carrés.', "Appliquer l'identité, puis vérifier en développant."],
    ex: [
      'Factoriser ' + X2 + ' − 49, puis calculer 52 × 48.',
      X2 + ' − 49 = ' + X2 + ' − 7² = (_x + 7)(_x − 7)',
      '52 × 48 = (50 + 2)(50 − 2)',
      '50² − 2² = 2 500 − 4 = 2 496'
    ]
  });
  /* ---------- Réciproque de Thalès ---------- */
  const thaF: any = (o: any = {}) => {
    const A: any = [150, 16],
      B: any = [40, 136],
      C: any = [262, 136],
      k: any = 0.55,
      pt: any = (P?: any, t?: any) => [A[0] + (P[0] - A[0]) * t, A[1] + (P[1] - A[1]) * t];
    if (o.pap) {
      const O: any = [150, 74],
        q: any = (P?: any, t?: any) => [O[0] + (P[0] - O[0]) * t, O[1] + (P[1] - O[1]) * t],
        b: any = [40, 132],
        c: any = [252, 132],
        M: any = q(b, -0.62),
        N_: any = q(c, -0.62);
      return svg(
        300,
        152,
        ln(...M, ...b, INK, 2.2) +
          ln(...N_, ...c, INK, 2.2) +
          ln(...b, ...c, K[1], 3) +
          ln(...N_, ...M, K[2], 3) +
          tt(150, 66, 'A', K[0], 15) +
          tt(30, 144, 'B', K[1], 15) +
          tt(264, 144, 'C', K[1], 15) +
          tt(M[0] + 13, M[1] + 2, 'M', K[2], 15) +
          tt(N_[0] - 13, N_[1] + 2, 'N', K[2], 15),
        'Configuration de Thalès en papillon',
        300
      );
    }
    const M: any = pt(B, k),
      N_: any = pt(C, k);
    return svg(
      300,
      156,
      ln(...A, ...B, INK, 2.2) +
        ln(...A, ...C, INK, 2.2) +
        ln(...B, ...C, K[1], 3) +
        ln(...M, ...N_, K[2], 3) +
        tt(150, 11, 'A', K[0], 15) +
        tt(28, 144, 'B', K[1], 15) +
        tt(275, 144, 'C', K[1], 15) +
        tt(M[0] - 13, M[1] + 2, 'M', K[2], 15) +
        tt(N_[0] + 13, N_[1] + 2, 'N', K[2], 15),
      'Triangle ABC avec M et N',
      300
    );
  };
  C3.thaF = thaF;
  const TR3: any = (v?: any) => {
    const [n, d]: any = pick([
        [1, 2],
        [2, 3],
        [3, 4],
        [2, 5],
        [3, 5],
        [4, 5]
      ]),
      a: any = d * R(2, 3),
      b: any = d * pick([4, 5].filter((k?: any) => k)),
      am: any = (a / d) * n,
      an: any = (b / d) * n + (v ? 0 : pick([1, 0.5]));
    return { n, d, a, b, am, an };
  };
  NF_('c_threc', '1111222333', [
    () => {
      const t: any = TR3(true);
      return MM(
        `AM = ${t.am}, AB = ${t.a}, AN = ${t.an} et AC = ${t.b}. Simplifier les deux quotients.`,
        (f?: any) => row(`${FR('AM', 'AB')} = ${FR(f(t.n), f(t.d))}`, `${FR('AN', 'AC')} = ${FR(f(t.n), f(t.d))}`),
        `{${t.am}|${t.a}} et {${t.an}|${t.b}} : on divise en haut et en bas par le même nombre.`,
        { fig: thaF() }
      );
    },
    () => {
      const v: any = alea() < 0.5,
        t: any = TR3(v);
      return Q(
        `AM = ${t.am}, AB = ${t.a}, AN = ${nf(t.an)} et AC = ${t.b}. Les droites (MN) et (BC) sont-elles parallèles ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        `{AM|AB} = {${t.n}|${t.d}} et {AN|AC} = {${nf(t.an)}|${t.b}}. Ces quotients sont ${v ? 'égaux' : 'différents'}.`,
        { fig: thaF() }
      );
    },
    () => {
      const L: any = [
          ['calculer une longueur, avec deux droites parallèles', 0],
          ['montrer que deux droites sont parallèles, avec quatre longueurs', 1],
          ["calculer un côté d'un triangle rectangle, avec les deux autres côtés", 2],
          ["vérifier qu'une étagère est parallèle au sol", 1],
          ["calculer la hauteur d'un arbre à l'aide d'un bâton parallèle au tronc", 0],
          ['prouver que deux planches fixées sur les mêmes montants sont parallèles', 1],
          ["calculer la longueur d'un segment parallèle à la base d'un triangle", 0],
          ["calculer la diagonale d'un rectangle", 2]
        ],
        t: any = pick(L),
        n: any = ['le théorème de Thalès', 'la réciproque du théorème de Thalès', 'le théorème de Pythagore'];
      return Q(
        `On veut ${t[0]}. Que faut-il utiliser ?`,
        n[t[1]],
        n.filter((_?: any, i?: any) => i !== t[1]),
        ['Le parallélisme est connu : on calcule une longueur.', 'Le parallélisme est la conclusion.', 'Le triangle est rectangle.'][t[1]]
      );
    },
    () => {
      const t: any = pick([
        ['AM', 'AB', 'AN', 'AC'],
        ['AN', 'AC', 'AM', 'AB'],
        ['AB', 'AM', 'AC', 'AN'],
        ['AC', 'AN', 'AB', 'AM']
      ]);
      return Q(
        `Dans cette figure, on calcule {${t[0]}|${t[1]}}. Avec quel quotient faut-il le comparer pour savoir si (MN) et (BC) sont parallèles ?`,
        `{${t[2]}|${t[3]}}`,
        [`{${t[3]}|${t[2]}}`, `{${t[2]}|${t[0]}}`],
        'On prend les longueurs dans le même ordre sur la seconde droite.',
        { fig: thaF({ pap: alea() < 0.5 }) }
      );
    },
    () => {
      const t: any = TR3(true);
      return N(
        `Où placer N sur [AC] pour que (MN) soit parallèle à (BC) ? AM = ${t.am} cm, AB = ${t.a} cm et AC = ${t.b} cm. Calculer AN.`,
        t.an,
        `{${t.am}|${t.a}} = {AN|${t.b}}<br>AN = {${t.am} × ${t.b}|${t.a}} = ${t.an} cm`,
        { unit: 'cm', fig: thaF() }
      );
    },
    () => {
      const k: any = pick([0.5, 0.4, 0.25, 0.6]),
        bc: any = R(4, 12) * 5,
        ab: any = R(3, 9) * 5;
      return N(
        `Les droites (MN) et (BC) sont parallèles. AB = ${ab}, AM = ${nf(z2(ab * k))} et BC = ${bc}. Calculer MN.`,
        z2(bc * k),
        `{MN|BC} = {AM|AB}<br>MN = {${nf(z2(ab * k))} × ${bc}|${ab}} = ${nf(z2(bc * k))}`,
        { fig: thaF({ pap: 1 }) }
      );
    },
    () => {
      const v: any = alea() < 0.5,
        t: any = TR3(v);
      return MM(
        `Comparer les produits en croix de {${t.am}|${t.a}} et {${nf(t.an)}|${t.b}}.`,
        (f?: any) => row(`${t.am} × ${t.b} = ${f(t.am * t.b)}`, `${t.a} × ${nf(t.an)} = ${f(t.a * t.an)}`),
        v ? 'Les produits sont égaux : les quotients aussi.' : 'Les produits sont différents : les quotients aussi.'
      );
    },
    () => {
      const t: any = TR3(true),
        o: any = pick(['une étagère', 'une rampe', 'une barre de renfort']);
      return Q(
        `On fixe ${o} [MN] sur deux montants [AB] et [AC]. AB = ${t.a * 10} cm, AM = ${t.am * 10} cm, AC = ${t.b * 10} cm et AN = ${t.an * 10} cm. Est-elle parallèle au sol (BC) ?`,
        'Oui, car les deux quotients sont égaux.',
        ['Non, car AM et AN sont différents.', 'On ne peut pas savoir.'],
        `{${t.am * 10}|${t.a * 10}} = {${t.an * 10}|${t.b * 10}} = {${t.n}|${t.d}}`
      );
    },
    () => {
      const t: any = TR3(true);
      return MM(
        `A, M, B sont alignés, ainsi que A, N, C. AM = ${t.am}, MB = ${t.a - t.am}, AN = ${t.an} et NC = ${t.b - t.an}. Compléter.`,
        (f?: any) => row(`AB = ${f(t.a)}`, `AC = ${f(t.b)}`, `${FR('AM', 'AB')} = ${FR(f(t.n), f(t.d))} (fraction irréductible)`),
        `AB = AM + MB et AC = AN + NC`,
        { fig: thaF() }
      );
    },
    () => {
      const t: any = TR3(true),
        p: any = pr();
      return Q(
        `${p} écrit : « {AM|MB} = {AN|AC}, donc les droites sont parallèles. » Quelle est l'erreur ?`,
        'Les quotients doivent être {AM|AB} et {AN|AC}.',
        ['Les quotients doivent être {AB|AN} et {AM|AC}.', "Il n'y a pas d'erreur."],
        'Les longueurs partent toutes du point A.',
        { fig: thaF() }
      );
    }
  ]);
  NN('c_threc', {
    p: () => {
      const v: any = alea() < 0.5,
        t: any = TR3(v);
      return [
        `A, M, B et A, N, C sont alignés dans le même ordre. AM = ${t.am}, AB = ${t.a}, AN = ${nf(t.an)}, AC = ${t.b}. Les droites (MN) et (BC) sont-elles parallèles ?`,
        [
          s(`[[${t.am}]] × [[${t.b}]] = §`, 'Calculer le premier produit en croix.', t.am * t.b, 'AM × AC'),
          s(`[[${t.a}]] × [[${nf(t.an)}]] = §`, 'Calculer le second produit en croix.', t.a * t.an, 'AB × AN'),
          s('{AM|AB} § {AN|AC}', 'Comparer les deux quotients.', v ? ['=', '≠'] : ['≠', '='], 'Les produits en croix sont-ils égaux ?'),
          s('(MN) et (BC) § parallèles', 'Conclure.', v ? ['sont', 'ne sont pas'] : ['ne sont pas', 'sont'], 'Quotients égaux : droites parallèles.')
        ]
      ];
    },
    v: [
      'Si {AM|AB} = {AN|AC}, avec des points alignés dans le même ordre, alors (MN) et (BC) sont parallèles.',
      'La réciproque de Thalès sert à montrer que des droites sont parallèles.',
      'Si les quotients sont différents, les droites ne sont pas parallèles.'
    ],
    f: [
      ['La réciproque de Thalès sert à calculer une longueur.', "C'est le théorème de Thalès qui sert à calculer une longueur."],
      ['Il suffit de comparer {AM|MB} et {AN|AC}.', 'Il faut comparer {AM|AB} et {AN|AC}.'],
      ['En papillon, on ne peut pas utiliser Thalès.', 'Le théorème et sa réciproque sont aussi valables en papillon.']
    ],
    r: [
      ['théorème de Thalès', 'calculer une longueur'],
      ['réciproque de Thalès', 'montrer un parallélisme'],
      ['théorème de Pythagore', 'triangle rectangle'],
      ['produits en croix', 'comparer deux quotients']
    ],
    o: ['Vérifier que les points sont alignés dans le même ordre', 'Calculer {AM|AB} et {AN|AC}', 'Comparer les deux quotients', 'Conclure sur le parallélisme']
  });
  D_('c_threc', {
    l: 'Les deux configurations de Thalès : triangles emboîtés et papillon.',
    d: [
      "La *réciproque* d'un théorème échange {{l'hypothèse et la conclusion}}.",
      'Dans la configuration *papillon*, le point A est {{entre les deux droites}} parallèles.'
    ],
    r: [
      '*Théorème de Thalès* : si (MN) et (BC) sont parallèles, alors {AM|AB} = {AN|AC} = {{MN sur BC}}.',
      '*Réciproque* : si A, M, B et A, N, C sont alignés dans le même ordre et si {{AM sur AB est égal à AN sur AC}}, alors (MN) et (BC) sont parallèles.',
      'Si les deux quotients sont différents, les droites {{ne sont pas parallèles}}.'
    ],
    m: ["Vérifier l'alignement et l'ordre des points.", 'Calculer séparément les deux quotients.', 'Les comparer, puis conclure.'],
    ex: [
      'AM = 4, AB = 6, AN = 6 et AC = 9. Les droites (MN) et (BC) sont-elles parallèles ?',
      '{AM|AB} = {4|6} = {2|3}',
      '{AN|AC} = {6|9} = {2|3}',
      'Les quotients sont égaux et les points sont alignés dans le même ordre.',
      'Donc (MN) et (BC) sont parallèles.'
    ]
  });
  /* ---------- Triangles semblables ---------- */
  const semF: any = (k?: any, l?: any, m?: any) => twoT({ k: 1, l, m, rot: 0, fl: false });
  const semT: any = (o: any = {}) => {
    const P: any = TRI(6, 4.4, 1.05, 66, 88, 12, 0, false),
      S: any = TRI(6, 4.4, 1.05, 214, 78, 21, 0, false),
      a: any = o.l || [],
      b: any = o.m || [];
    return svg(
      310,
      162,
      poly_(P, CL[1], K[1]) +
        poly_(S, CL[2], K[2]) +
        lab(P, 'BCA'.split(''), K[1]) +
        lab(S, 'EFD'.split(''), K[2]) +
        [0, 1, 2]
          .map((i?: any) => {
            const q: any = [
              [0, 1],
              [0, 2],
              [1, 2]
            ][i];
            return (a[i] ? mid(P, ...q, a[i]) : '') + (b[i] ? mid(S, ...q, b[i]) : '');
          })
          .join(''),
      'Deux triangles de même forme',
      310
    );
  };
  C3.semT = semT;
  const SM: any = () => {
    const k: any = pick([1.5, 2, 2.5, 3, 4]),
      a: any = R(3, 6) * 2,
      b: any = R(3, 6) * 2,
      c: any = pick([a, b, a + 2, b + 2].filter((v?: any) => v < a + b));
    return { k, a, b, c };
  };
  NF_('c_sembl', '1111222333', [
    () => {
      const a: any = R(30, 80),
        b: any = R(30, 80);
      return N(
        `ABC et DEF sont semblables, avec A et D, B et E, C et F qui se correspondent. L'angle A mesure ${a}°. Combien mesure l'angle D ?`,
        a,
        'Deux triangles semblables ont des angles égaux deux à deux.',
        { unit: '°' }
      );
    },
    () => {
      const { k, a }: any = SM();
      return N(
        `Deux triangles sont semblables. Un côté de ${a} cm correspond à un côté de ${nf(a * k)} cm. Quel est le coefficient d'agrandissement ?`,
        k,
        `{${nf(a * k)}|${a}} = ${nf(k)}`
      );
    },
    () => {
      const a: any = R(35, 75),
        b: any = R(35, 65),
        v: any = alea() < 0.5,
        c: any = 180 - a - b;
      return Q(
        `ABC a des angles de ${a}° et ${b}°. DEF a des angles de ${a}° et ${v ? c : c + 5}°. Ces triangles sont-ils semblables ?`,
        v || c + 5 === b ? 'Oui' : 'Non',
        [v || c + 5 === b ? 'Non' : 'Oui'],
        `Le troisième angle de ABC mesure ${c}°.`
      );
    },
    () => {
      const { k, a, b, c }: any = SM();
      return N(
        `Ces triangles sont semblables. Calculer DE.`,
        z2(b * k),
        `Coefficient : {${nf(a * k)}|${a}} = ${nf(k)}<br>DE = ${b} × ${nf(k)} = ${nf(z2(b * k))} cm`,
        { unit: 'cm', fig: semT({ l: [`${a} cm`, `${b} cm`], m: [`${nf(a * k)} cm`, '?'] }) }
      );
    },
    () => {
      const { k, a, b, c }: any = SM(),
        v: any = alea() < 0.5;
      return Q(
        `ABC a des côtés de ${a}, ${b} et ${c}. DEF a des côtés de ${nf(a * k)}, ${nf(b * k)} et ${nf(c * k + (v ? 0 : 1))}. Ces triangles sont-ils semblables ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        v ? `Tous les côtés sont multipliés par ${nf(k)}.` : 'Les longueurs ne sont pas proportionnelles.'
      );
    },
    () => {
      const { k, a, b, c }: any = SM();
      return MM(
        `Un triangle a des côtés de ${a} cm, ${b} cm et ${c} cm. On l'agrandit avec le coefficient ${nf(k)}. Calculer les nouvelles longueurs, dans le même ordre.`,
        (f?: any) => row(`${f(a * k)} cm ; ${f(b * k)} cm ; ${f(c * k)} cm`),
        `On multiplie chaque longueur par ${nf(k)}.`
      );
    },
    () => {
      const { k, a, b, c }: any = SM();
      return N(
        `Deux triangles sont semblables. Le grand a un côté de ${nf(a * k)} cm qui correspond à ${a} cm sur le petit. Un autre côté du grand mesure ${nf(b * k)} cm. Quel côté lui correspond sur le petit ?`,
        b,
        `Coefficient : {${nf(a * k)}|${a}} = ${nf(k)}<br>{${nf(b * k)}|${nf(k)}} = ${b} cm`,
        { unit: 'cm' }
      );
    },
    () => {
      const h: any = R(15, 19) / 10,
        o: any = R(2, 4),
        k: any = R(4, 9),
        t: any = pick(['un arbre', 'un lampadaire', 'un immeuble', 'une statue']);
      return N(
        `Une personne de ${nf(h)} m a une ombre de ${o} m. Au même moment, ${t} a une ombre de ${o * k} m. Quelle est sa hauteur ?`,
        z2(h * k),
        `Les triangles formés avec les ombres sont semblables.<br>{${o * k}|${o}} = ${k}<br>${nf(h)} × ${k} = ${nf(z2(h * k))} m`,
        { unit: 'm' }
      );
    },
    () => {
      const { k, a, b, c }: any = SM(),
        A: any = R(6, 20);
      return MM(
        `Un triangle a un périmètre de ${a + b + c} cm et une aire de ${A} cm². On l'agrandit avec le coefficient ${nf(k)}. Compléter.`,
        (f?: any) => row(`nouveau périmètre : ${f(z2((a + b + c) * k))} cm`, `nouvelle aire : ${f(z2(A * k * k))} cm²`),
        `Le périmètre est multiplié par ${nf(k)}.<br>L'aire est multipliée par ${nf(k)}² = ${nf(z2(k * k))}.`
      );
    },
    () => {
      const a: any = R(4, 9),
        p: any = pr();
      return Q(
        `Un triangle a des côtés de ${a} cm, ${a + 1} cm et ${a + 2} cm. ${p} ajoute 3 cm à chaque côté et affirme que le nouveau triangle est semblable au premier. Que faut-il répondre ?`,
        "C'est faux : il faut multiplier les côtés par un même nombre.",
        ["C'est juste.", "C'est faux : il faut ajouter 3° à chaque angle."],
        `{${a + 3}|${a}} et {${a + 5}|${a + 2}} sont différents.`
      );
    }
  ]);
  NN('c_sembl', {
    p: () => {
      const { k, a, b }: any = SM();
      return [
        `ABC et DEF sont semblables. BC = ${a} cm, EF = ${nf(a * k)} cm et AB = ${b} cm. Calculer DE.`,
        [
          s('[EF] correspond à §', 'Quel côté de ABC correspond à [EF] ?', ['[BC]', '[AB]'], 'B correspond à E et C à F.'),
          s(`{[[${nf(a * k)}]]|[[${a}]]} = §`, 'Quel est le coefficient ?', k, 'Grande longueur sur petite longueur'),
          s('[DE] correspond à §', 'Quel côté correspond à [DE] ?', ['[AB]', '[AC]'], 'A correspond à D et B à E.'),
          s(`DE = [[${b}]] × [[${nf(k)}]] = § cm`, 'Combien mesure DE ?', z2(b * k), 'Multiplier par le coefficient.')
        ]
      ];
    },
    v: [
      'Deux triangles qui ont deux angles égaux sont semblables.',
      'Les côtés de deux triangles semblables sont proportionnels.',
      'Deux triangles égaux sont aussi semblables.'
    ],
    f: [
      ['Deux triangles semblables ont toujours la même taille.', 'Ils ont la même forme, mais pas toujours la même taille.'],
      ['Quand on double les côtés, les angles doublent.', 'Les angles ne changent pas.'],
      ["Quand on double les côtés, l'aire double.", "L'aire est multipliée par 4."]
    ],
    r: [
      ['triangles semblables', 'mêmes angles'],
      ['triangles égaux', 'superposables'],
      ['coefficient plus grand que 1', 'agrandissement'],
      ['coefficient plus petit que 1', 'réduction']
    ],
    o: ['Montrer que les triangles sont semblables', 'Repérer les côtés qui se correspondent', 'Calculer le coefficient', 'Calculer la longueur cherchée']
  });
  D_('c_sembl', {
    l: 'Mêmes angles, côtés multipliés par le même nombre.',
    d: [
      'Deux triangles sont *semblables* quand leurs angles sont {{égaux deux à deux}}.',
      "Le *coefficient* d'agrandissement ou de réduction est le nombre qui {{multiplie toutes les longueurs}}."
    ],
    r: [
      'Il suffit de {{deux angles égaux}} pour affirmer que deux triangles sont semblables.',
      'Les côtés de deux triangles semblables sont {{proportionnels}}. Si les côtés sont proportionnels, alors les triangles sont semblables.',
      "Si les longueurs sont multipliées par k, l'aire est multipliée par {{k au carré}}."
    ],
    m: ['Montrer que les triangles ont deux angles égaux.', 'Associer les côtés qui se correspondent.', 'Calculer le coefficient, puis la longueur.'],
    ex: ['ABC et DEF sont semblables. AB = 4 cm, DE = 10 cm et BC = 6 cm. Calculer EF.', 'Coefficient : {10|4} = 2,5', 'EF = 6 × 2,5 = 15 cm']
  });
  /* ---------- Homothétie et rotation ---------- */
  const homF: any = (O?: any, P?: any, k?: any, o: any = {}) => {
    const u: any = 18,
      X: any = (p?: any) => [12 + p[0] * u, 174 - p[1] * u],
      I: any = P.map((p?: any) => [O[0] + k * (p[0] - O[0]), O[1] + k * (p[1] - O[1])]);
    let g: any = '';
    for (let i: any = 0; i <= 16; i++) g += ln(12 + i * u, 12, 12 + i * u, 174, '#D6D3EE', 1);
    for (let j: any = 0; j <= 9; j++) g += ln(12, 174 - j * u, 300, 174 - j * u, '#D6D3EE', 1);
    if (o.r)
      I.forEach((p?: any, i?: any) => {
        g += ln(...X(k < 0 ? P[i] : O), ...X(p), K[4], 1.6, '5 4');
      });
    g += poly_(P.map(X), CL[1], K[1]) + poly_(I.map(X), CL[2], K[2]) + ci(...X(O), 4.5, K[4]) + tt(X(O)[0] - 2, X(O)[1] + 17, 'O', K[4], 15);
    return svg(312, 186, g, 'Figure et son image sur quadrillage', 312);
  };
  C3.homF = homF;
  const HOF: any = () => {
    const k: any = pick([2, 3, 0.5, -1, -2]);
    return {
      k,
      ...(
        {
          2: {
            O: [1, 1],
            P: [
              [3, 2],
              [6, 2],
              [3, 4]
            ]
          },
          3: {
            O: [1, 1],
            P: [
              [2, 1],
              [5, 1],
              [2, 3]
            ]
          },
          0.5: {
            O: [1, 1],
            P: [
              [5, 1],
              [11, 1],
              [5, 7]
            ]
          },
          '-1': {
            O: [8, 4],
            P: [
              [3, 5],
              [6, 5],
              [3, 8]
            ]
          },
          '-2': {
            O: [11, 6],
            P: [
              [12, 7],
              [14, 7],
              [12, 9]
            ]
          }
        } as any
      )[k]
    };
  };
  NF_('c_homo', '1111222333', [
    () => {
      const h: any = HOF();
      return N(
        "La figure orange est l'image de la figure bleue par une homothétie de centre O. Quel est le rapport ?",
        h.k,
        h.k < 0
          ? `La figure passe de l'autre côté de O : le rapport est négatif. Les longueurs sont multipliées par ${nf(-h.k)}.`
          : `La figure reste du même côté de O. Les longueurs sont multipliées par ${nf(h.k)}.`,
        { fig: homF(h.O, h.P, h.k) }
      );
    },
    () => {
      const k: any = pick([2, 3, 0.5, 1.5, 2.5]),
        a: any = R(2, 12);
      return N(
        `Par une homothétie de rapport ${nf(k)}, un segment de ${a} cm a pour image un segment. Combien mesure-t-il ?`,
        z2(a * k),
        `${a} × ${nf(k)} = ${nf(z2(a * k))} cm`,
        { unit: 'cm' }
      );
    },
    () => {
      const L: any = [
          ['Une rotation conserve les longueurs.', true, 'La figure tourne sans se déformer.'],
          ['Une homothétie de rapport 2 conserve les longueurs.', false, 'Elle les multiplie par 2.'],
          ['Une homothétie conserve les angles.', true, 'La forme ne change pas.'],
          ['Une rotation de 180° est une symétrie centrale.', true, "C'est un demi-tour."],
          ["L'image d'une droite par une homothétie est une droite parallèle.", true, "C'est une propriété de l'homothétie."],
          ['Une rotation change les aires.', false, 'Les aires sont conservées.'],
          ["Avec un rapport négatif, l'image est du même côté de O.", false, "Elle est de l'autre côté de O."],
          ['Une homothétie de rapport 0,5 est une réduction.', true, 'Les longueurs sont divisées par 2.'],
          ['Une homothétie de rapport −3 est une réduction.', false, 'Les longueurs sont multipliées par 3.'],
          ["Le centre d'une rotation ne bouge pas.", true, 'Il est sa propre image.']
        ],
        t: any = pick(L);
      return W(...t);
    },
    () => {
      const a: any = pick([90, 60, 120, 45, 180, 72]),
        s_1: any = 360 / a;
      return N(
        `Une figure tourne de ${a}° autour d'un point. Combien de fois faut-il répéter cette rotation pour revenir à la position de départ ?`,
        a === 72 ? 5 : s_1,
        `{360|${a}} = ${s_1}`
      );
    },
    () => {
      const n: any = pick([3, 4, 5, 6, 8, 9, 10, 12]);
      return N(
        `Une rosace est formée de ${n} motifs identiques, répartis régulièrement autour de son centre. Quel est l'angle de la rotation qui passe d'un motif au suivant ?`,
        360 / n,
        `{360|${n}} = ${360 / n}°`,
        { unit: '°' }
      );
    },
    () => {
      const k: any = pick([2, 3, 4, 0.5, 1.5]),
        a: any = R(2, 9) * 4;
      return N(
        `Une figure a une aire de ${a} cm². Quelle est l'aire de son image par une homothétie de rapport ${nf(k)} ?`,
        z2(a * k * k),
        `L'aire est multipliée par ${nf(k)}² = ${nf(k * k)}.<br>${a} × ${nf(k * k)} = ${nf(z2(a * k * k))} cm²`,
        { unit: 'cm²' }
      );
    },
    () => {
      const k: any = pick([2, 3, -2, -3, 4]),
        a: any = R(2, 9);
      return MM(
        `M′ est l'image de M par l'homothétie de centre O et de rapport ${nf(k)}. OM = ${a} cm. Compléter.`,
        (f?: any) => row(`OM′ = ${f(Math.abs(k) * a)} cm`, `O est entre M et M′ : ${f.s(k < 0 ? 'vrai' : 'faux', ['vrai', 'faux'], 1)}`),
        k < 0 ? "Le rapport est négatif : M′ est de l'autre côté de O." : 'Le rapport est positif : M′ est du même côté que M.'
      );
    },
    () => {
      const k: any = pick([1.5, 2, 2.5, 3, 0.5]),
        a: any = R(3, 9) * 2;
      return N(
        `Une homothétie transforme un segment de ${a} cm en un segment de ${nf(a * k)} cm, du même côté du centre. Quel est son rapport ?`,
        k,
        `{${nf(a * k)}|${a}} = ${nf(k)}`
      );
    },
    () => {
      const L: any = R(4, 9),
        l: any = R(2, L - 1),
        k: any = R(2, 4);
      return MM(
        `Un rectangle mesure ${L} cm sur ${l} cm. On construit son image par une homothétie de rapport ${k}. Compléter.`,
        (f?: any) => row(`périmètre de l'image : ${f(2 * (L + l) * k)} cm`, `aire de l'image : ${f(L * l * k * k)} cm²`),
        `Image : ${L * k} cm sur ${l * k} cm<br>2 × (${L * k} + ${l * k}) = ${2 * (L + l) * k}<br>${L * k} × ${l * k} = ${L * l * k * k}`
      );
    },
    () => {
      const a: any = R(3, 9),
        p: any = pr(),
        k: any = R(2, 4);
      return Q(
        `Pour une homothétie de rapport −${k}, ${p} place M′ à ${k * a} cm de O, du même côté que M. OM = ${a} cm. Quelle est l'erreur ?`,
        "M′ doit être de l'autre côté de O.",
        [`M′ doit être à ${a + k} cm de O.`, "Il n'y a pas d'erreur."],
        "Un rapport négatif fait passer de l'autre côté du centre."
      );
    }
  ]);
  NN('c_homo', {
    p: () => {
      const k: any = pick([2, 3, -2, -3]),
        a: any = R(2, 6);
      return [
        `Construire M′, l'image de M par l'homothétie de centre O et de rapport ${nf(k)}, avec OM = ${a} cm.`,
        [
          s('M′ est sur la droite §', 'Sur quelle droite se trouve M′ ?', ['(OM)', 'perpendiculaire à (OM)'], 'O, M et M′ sont alignés.'),
          s('Le rapport est §', 'Quel est le signe du rapport ?', k > 0 ? ['positif', 'négatif'] : ['négatif', 'positif'], `Rapport : ${nf(k)}`),
          s(
            'M′ est § de O',
            'De quel côté de O est M′, par rapport à M ?',
            k > 0 ? ['du même côté', "de l'autre côté"] : ["de l'autre côté", 'du même côté'],
            'Positif : même côté. Négatif : autre côté.'
          ),
          s(`OM′ = [[${a}]] × [[${Math.abs(k)}]] = § cm`, 'À quelle distance de O est M′ ?', a * Math.abs(k), 'On multiplie la distance, toujours positive.')
        ]
      ];
    },
    v: [
      'Une rotation est définie par un centre, un angle et un sens.',
      'Une homothétie de rapport 3 multiplie les longueurs par 3.',
      'Une homothétie de rapport −1 est une symétrie centrale.'
    ],
    f: [
      ['Une homothétie de rapport 2 multiplie les aires par 2.', 'Elle les multiplie par 4.'],
      ['Une rotation de 360° retourne la figure.', 'La figure revient à sa place.'],
      ['Une homothétie de rapport −2 donne des longueurs négatives.', 'Les longueurs sont multipliées par 2.']
    ],
    r: [
      ['rotation', "tourner autour d'un point"],
      ['homothétie', "agrandir ou réduire à partir d'un point"],
      ['translation', 'glisser'],
      ['symétrie axiale', 'plier']
    ],
    o: ['Tracer la droite (OM)', 'Calculer la distance OM′', 'Choisir le côté selon le signe du rapport', 'Placer M′']
  });
  D_('c_homo', {
    l: 'Homothétie de rapport 2 : chaque point est deux fois plus loin de O.',
    d: [
      "Une *rotation* fait tourner une figure {{autour d'un point}}, le centre, d'un angle donné et dans un sens donné.",
      'Une *homothétie* de centre O et de rapport k agrandit ou réduit une figure {{à partir du point O}}.'
    ],
    r: [
      'Une rotation conserve {{les longueurs, les angles et les aires}}.',
      "Si k est positif, l'image est {{du même côté de O}} que la figure. Si k est négatif, elle est de l'autre côté.",
      'Une homothétie de rapport k multiplie les longueurs par k (sans son signe) et les aires par {{k au carré}}. Les angles {{ne changent pas}}.'
    ],
    m: [
      'Tracer la droite qui passe par O et le point.',
      'Multiplier la distance au centre par le rapport, sans son signe.',
      "Placer l'image du bon côté de O."
    ],
    ex: [
      "M′ est l'image de M par l'homothétie de centre O et de rapport −3, et OM = 2 cm. Où est M′ ?",
      "M′ est sur la droite (OM), de l'autre côté de O.",
      'OM′ = 3 × 2 = 6 cm'
    ]
  });
  /* ---------- Boule et sphère ---------- */
  const bouF: any = (o: any = {}) => {
    const x: any = 100,
      y: any = 78,
      r: any = 62;
    let g: any =
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${CL[1]}" stroke="${K[1]}" stroke-width="2.4"/><path d="M${x - r} ${y} A${r} ${r * 0.28} 0 0 0 ${x + r} ${y}" fill="none" stroke="${K[1]}" stroke-width="1.8"/><path d="M${x - r} ${y} A${r} ${r * 0.28} 0 0 1 ${x + r} ${y}" fill="none" stroke="${K[1]}" stroke-width="1.6" stroke-dasharray="5 4"/>` +
      ci(x, y, 3.5, K[4]) +
      tt(x - 11, y - 4, 'O', K[4], 14);
    if (o.r) g += ln(x, y, x + r, y, K[2], 3) + tt(x + 32, y - 7, o.r, K[2], 14);
    if (o.sec) {
      const h: any = 36,
        q: any = Math.sqrt(r * r - h * h);
      g +=
        `<ellipse cx="${x}" cy="${y - h}" rx="${q}" ry="${q * 0.28}" fill="${CL[2]}" stroke="${K[2]}" stroke-width="2.2"/>` +
        ln(x, y, x, y - h, K[4], 2.2, '4 3') +
        ln(x, y - h, x + q, y - h, K[2], 2.6) +
        ln(x, y, x + q, y - h, K[3], 2.4) +
        tt(x - 12, y - h + 4, 'H', K[2], 14) +
        tt(x + q + 13, y - h + 2, 'M', K[3], 14);
    }
    return svg(220, 156, g, 'Boule de centre O', 230);
  };
  C3.bouF = bouF;
  const VB: any = (r?: any) => (4 / 3) * Math.PI * r ** 3;
  NF_('c_boule', '1111222333', [
    () => {
      const L: any = [
          ['une balle de tennis, creuse', 'une sphère', 'Seule la surface compte.'],
          ['une bille de verre pleine', 'une boule', "L'intérieur est rempli."],
          ['une bulle de savon', 'une sphère', 'Seule la surface compte.'],
          ['une orange entière', 'une boule', "L'intérieur est rempli."],
          ['un ballon de baudruche', 'une sphère', 'Seule la surface compte.'],
          ['un boulet en acier', 'une boule', "L'intérieur est rempli."],
          ['une boule de pétanque pleine', 'une boule', "L'intérieur est rempli."],
          ['une boule de Noël creuse', 'une sphère', 'Seule la surface compte.'],
          ['une bille de plomb', 'une boule', "L'intérieur est rempli."],
          ["la peau d'un ballon de football", 'une sphère', 'Seule la surface compte.'],
          ['une boule de glace', 'une boule', "L'intérieur est rempli."]
        ],
        t: any = pick(L);
      return Q(`Quel objet mathématique modélise ${t[0]} ?`, t[1], [t[1] === 'une boule' ? 'une sphère' : 'une boule', 'un cylindre'], t[2]);
    },
    () => {
      const r: any = R(2, 9),
        v: any = alea() < 0.5,
        d: any = v ? pick([r, r - 1]) : r + R(1, 3);
      return Q(
        `Une boule a pour centre O et un rayon de ${r} cm. OM = ${d} cm. Le point M appartient-il à la boule ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        `La boule contient tous les points à ${r} cm ou moins de O.`
      );
    },
    () => {
      const r: any = R(2, 15),
        v: any = alea() < 0.5;
      return N(
        v ? `Une sphère a un diamètre de ${2 * r} cm. Quel est son rayon ?` : `Une sphère a un rayon de ${r} cm. Quel est son diamètre ?`,
        v ? r : 2 * r,
        'Le diamètre est le double du rayon.',
        { unit: 'cm' }
      );
    },
    () => {
      const r: any = R(2, 20);
      return MM(
        `Compléter la formule du volume d'une boule de rayon ${r} cm.`,
        (f?: any) => row(`V = ${FR(4, f(3))} × π × ${f(r)}<sup>${f(3)}</sup>`),
        'V = {4|3} × π × R³'
      );
    },
    () => {
      const r: any = R(2, 12);
      return N(`Calculer le volume d'une boule de rayon ${r} cm. Arrondir à l'unité.`, Math.round(VB(r)), `{4|3} × π × ${r}³ ≈ ${nf(Math.round(VB(r)))} cm³`, {
        unit: 'cm³',
        fig: bouF({ r: `${r} cm` })
      });
    },
    () => {
      const r: any = R(2, 12);
      return N(
        `Calculer l'aire d'une sphère de rayon ${r} cm. Arrondir à l'unité. Rappel : A = 4 × π × R²`,
        Math.round(4 * Math.PI * r * r),
        `4 × π × ${r}² ≈ ${nf(Math.round(4 * Math.PI * r * r))} cm²`,
        { unit: 'cm²', fig: bouF({ r: `${r} cm` }) }
      );
    },
    () => {
      const r: any = R(3, 12),
        v: any = R(0, 2),
        h: any = [0, r, R(1, r - 1)][v];
      return Q(
        `On coupe une sphère de rayon ${r} cm par un plan situé à ${h} cm de son centre. Quelle est la section ?`,
        ['un cercle de rayon ' + r + ' cm', 'un seul point', 'un cercle de rayon plus petit que ' + r + ' cm'][v],
        ['un cercle de rayon ' + r + ' cm', 'un seul point', 'un cercle de rayon plus petit que ' + r + ' cm'].filter((_?: any, i?: any) => i !== v),
        ["Le plan passe par le centre : c'est un grand cercle.", 'Le plan touche la sphère en un point.', 'Le plan ne passe pas par le centre.'][v]
      );
    },
    () => {
      const [h, q, r]: any = pick([
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
        [4, 3, 5],
        [8, 6, 10],
        [12, 5, 13],
        [9, 12, 15],
        [12, 9, 15],
        [12, 16, 20],
        [16, 12, 20],
        [7, 24, 25],
        [15, 8, 17],
        [8, 15, 17]
      ]);
      return MM(
        `Une boule de centre O a un rayon de ${r} cm. On la coupe à ${h} cm du centre : OH = ${h} cm et OM = ${r} cm. Calculer le rayon HM de la section.`,
        (f?: any) => row(`HM² = ${f(r * r)} − ${f(h * h)} = ${f(q * q)}`, `HM = ${f(q)} cm`),
        `Le triangle OHM est rectangle en H. HM² = ${r}² − ${h}² = ${q * q}`,
        { fig: bouF({ sec: 1 }) }
      );
    },
    () => {
      const k: any = pick([2, 3, 4, 5, 6, 10]);
      return MM(
        `On multiplie le rayon d'une boule par ${k}. Par combien sont multipliés l'aire de la sphère et le volume de la boule ?`,
        (f?: any) => row(`aire : × ${f(k * k)}`, `volume : × ${f(k ** 3)}`),
        `${k}² = ${k * k} et ${k}³ = ${k ** 3}`
      );
    },
    () => {
      const r: any = R(2, 9),
        p: any = pr();
      return Q(
        `Une boule a un diamètre de ${2 * r} cm. ${p} calcule {4|3} × π × ${2 * r}³. Quelle est l'erreur ?`,
        `Il faut utiliser le rayon, ${r} cm.`,
        ['Il faut écrire le diamètre au carré.', "Il n'y a pas d'erreur."],
        `V = {4|3} × π × ${r}³ ≈ ${nf(Math.round(VB(r)))} cm³`
      );
    }
  ]);
  NN('c_boule', {
    p: () => {
      const [h, q, r]: any = pick([
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13]
      ]);
      return [
        `On coupe une boule de rayon ${r} cm par un plan situé à ${h} cm de son centre O. Calculer le rayon HM de la section.`,
        [
          s('Le triangle OHM est rectangle en §', "Où est l'angle droit ?", ['H', 'O'], '(OH) est perpendiculaire au plan de coupe.'),
          s("L'hypoténuse [OM] mesure § cm", 'M est sur la sphère. Combien mesure OM ?', r, "C'est le rayon de la boule."),
          s(`HM² = [[${r}]]² − [[${h}]]² = §`, 'Combien vaut HM² ?', q * q, `${r * r} − ${h * h}`),
          s('HM = § cm', 'Quel est le rayon de la section ?', q, 'Prendre la racine carrée.')
        ]
      ];
    },
    v: ['La sphère est la surface de la boule.', "La section d'une boule par un plan est un disque.", "Le volume d'une boule est {4|3} × π × R³."],
    f: [
      ['Une sphère est pleine.', 'La boule est pleine. La sphère est seulement la surface.'],
      ['Si on double le rayon, le volume double.', 'Il est multiplié par 2³ = 8.'],
      ["Toutes les sections d'une boule ont le même rayon.", "Plus on s'éloigne du centre, plus le rayon est petit."]
    ],
    r: [
      ['sphère', 'surface'],
      ['boule', 'solide plein'],
      ['4 × π × R²', 'aire de la sphère'],
      ['{4|3} × π × R³', 'volume de la boule']
    ],
    o: ['Repérer le rayon', 'Choisir la formule', 'Remplacer R par sa valeur', 'Calculer et arrondir']
  });
  D_('c_boule', {
    l: "La section d'une boule est un disque de centre H.",
    d: [
      "La *sphère* de centre O et de rayon R est l'ensemble des points situés {{à la distance R}} de O.",
      "La *boule* est l'ensemble des points situés {{à une distance de O}} inférieure ou égale à R.",
      "Un *grand cercle* est un cercle de la sphère qui a {{le même centre qu'elle}}."
    ],
    r: [
      'Aire de la sphère = {{4 × π × rayon au carré}}',
      'Volume de la boule = {{quatre tiers × π × rayon au cube}}',
      "La section d'une sphère par un plan est {{un cercle}}. La section d'une boule est {{un disque}}.",
      'Si OH est la distance du centre au plan, le triangle OHM est {{rectangle en H}}.'
    ],
    m: ['Repérer le rayon, et non le diamètre.', 'Écrire la formule, puis remplacer.', 'Pour une section, utiliser le théorème de Pythagore.'],
    ex: [
      "Calculer le volume d'une boule de rayon 6 cm, puis le rayon de sa section à 3,6 cm du centre.",
      'V = {4|3} × π × 6³ ≈ 905 cm³',
      'HM² = 6² − 3,6² = 36 − 12,96 = 23,04',
      'HM = 4,8 cm'
    ]
  });
  /* ---------- Se repérer sur une sphère ---------- */
  const terF: any = (P: any = [], o: any = {}) => {
    const cx: any = 110,
      cy: any = 92,
      r: any = 76,
      t: any = 0.32,
      X: any = (la?: any, lo?: any) => {
        const a: any = (la * Math.PI) / 180,
          b: any = (lo * Math.PI) / 180,
          x: any = Math.cos(a) * Math.sin(b),
          y: any = Math.sin(a),
          z: any = Math.cos(a) * Math.cos(b);
        return [cx + r * x, cy - r * (y * Math.cos(t) - z * Math.sin(t)), y * Math.sin(t) + z * Math.cos(t)];
      };
    const path: any = (f?: any, n?: any, c?: any, w?: any) => {
      let d: any = '',
        pen: any = false;
      for (let i: any = 0; i <= n; i++) {
        const q: any = f(i / n);
        if (q[2] > -0.02) {
          d += (pen ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1);
          pen = true;
        } else pen = false;
      }
      return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
    };
    let g: any = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#EAF4FB" stroke="${K[1]}" stroke-width="2"/>`;
    for (let a: any = -60; a <= 60; a += 30) g += path((u?: any) => X(a, u * 360 - 180), 90, a === 0 ? K[2] : '#A9BFD6', a === 0 ? 2.8 : 1.2);
    for (let b: any = -90; b <= 90; b += 30) g += path((u?: any) => X(u * 180 - 90, b), 60, b === 0 ? K[3] : '#A9BFD6', b === 0 ? 2.8 : 1.2);
    if (!o.nu) {
      [30, 60].forEach((a?: any) => {
        const q: any = X(a, 90);
        g += tt(q[0] + 14, q[1], a + '°N', INK, 10.5);
      });
      [-30, 30, 60].forEach((b?: any) => {
        const q: any = X(0, b);
        g += tt(q[0] + 3, q[1] + 13, Math.abs(b) + '°' + (b < 0 ? 'O' : 'E'), INK, 10.5);
      });
    }
    P.forEach(([a, b, n]: any) => {
      const q: any = X(a, b);
      if (o.tr) g += path((u?: any) => X(0, b * u), 30, K[4], 4) + path((u?: any) => X(a * u, b), 30, K[1], 4);
      g += ci(q[0], q[1], 5.5, K[4]) + tt(q[0] + 11, q[1] - 7, n, K[4], 15);
    });
    return svg(250, 184, g + tt(214, 150, 'équateur', K[2], 11) + tt(cx, 180, 'méridien de Greenwich', K[3], 11), 'Globe terrestre', 260);
  };
  C3.terF = terF;
  const cg: any = (a?: any, b?: any) => `${Math.abs(a)}° ${a < 0 ? 'S' : 'N'} ; ${Math.abs(b)}° ${b < 0 ? 'O' : 'E'}`;
  const VIL: any = [
    ['Paris', 49, 2],
    ['New York', 41, -74],
    ['Sydney', -34, 151],
    ['Tokyo', 36, 140],
    ['Le Cap', -34, 18],
    ['Rio de Janeiro', -23, -43],
    ['Dakar', 15, -17],
    ['Moscou', 56, 38],
    ['Lima', -12, -77],
    ['Nairobi', -1, 37]
  ];
  NF_('c_sphere', '1111222333', [
    () => {
      const L: any = [
          ['La latitude se mesure à partir de', "l'équateur", ['du méridien de Greenwich', 'du pôle Sud']],
          ['La longitude se mesure à partir', 'du méridien de Greenwich', ["de l'équateur", 'du pôle Nord']],
          ["Un cercle parallèle à l'équateur s'appelle", 'un parallèle', ['un méridien', 'un pôle']],
          ["Un demi-cercle qui joint les deux pôles s'appelle", 'un méridien', ['un parallèle', 'un équateur']],
          ["L'équateur a une latitude de", '0°', ['90°', '180°']],
          ['Le pôle Nord a une latitude de', '90° Nord', ['0°', '180° Nord']],
          ['Le pôle Sud a une latitude de', '90° Sud', ['0°', '90° Nord']],
          ['Le méridien de Greenwich a une longitude de', '0°', ['90°', '180°']],
          ['La longitude est comprise entre', '0° et 180°', ['0° et 90°', '0° et 360°']],
          ['La latitude est comprise entre', '0° et 90°', ['0° et 180°', '0° et 360°']],
          ["Tous les points d'un même méridien ont", 'la même longitude', ['la même latitude', 'la même altitude']],
          ["Tous les points d'un même parallèle ont", 'la même latitude', ['la même longitude', 'la même altitude']]
        ],
        t: any = pick(L);
      return Q(`${t[0]}…`, t[1], t[2], 'Se rappeler les définitions du cours.');
    },
    () => {
      const a: any = pick([30, 60, 0, -30]),
        b: any = pick([-60, -30, 30, 60]),
        g: any = cg(a, b);
      return Q(
        'Quelles sont les coordonnées du point M ? Les lignes sont tracées tous les 30°.',
        g,
        [cg(-a || 30, b), cg(a, -b), cg(b, a || 60)].filter((t?: any) => t !== g),
        "La latitude se lit vers le nord ou le sud, la longitude vers l'est ou l'ouest.",
        { fig: terF([[a, b, 'M']]) }
      );
    },
    () => {
      const v: any = pick(VIL);
      return Q(
        `${v[0]} a pour coordonnées ${cg(v[1], v[2])}. Où se trouve cette ville ?`,
        `au ${v[1] < 0 ? 'sud' : 'nord'} de l'équateur et à l'${v[2] < 0 ? 'ouest' : 'est'} de Greenwich`,
        [
          `au ${v[1] < 0 ? 'nord' : 'sud'} de l'équateur et à l'${v[2] < 0 ? 'ouest' : 'est'} de Greenwich`,
          `au ${v[1] < 0 ? 'sud' : 'nord'} de l'équateur et à l'${v[2] < 0 ? 'est' : 'ouest'} de Greenwich`
        ],
        'La première coordonnée est la latitude, la seconde est la longitude.'
      );
    },
    () => {
      const a: any = R(10, 80),
        b: any = R(10, 170);
      return MM(
        `Un bateau est au point de latitude ${a}° Nord et de longitude ${b}° Ouest. Compléter ses coordonnées avec les lettres N, S, E ou O.`,
        (f?: any) => row(`${f(a)}° ${f.s('N', ['N', 'S', 'E', 'O'], 1)} ; ${f(b)}° ${f.s('O', ['N', 'S', 'E', 'O'], 1)}`),
        "Latitude d'abord, longitude ensuite."
      );
    },
    () => {
      const a: any = R(5, 40),
        b: any = R(5, 40);
      return N(
        `Deux villes sont sur le même méridien. L'une a une latitude de ${a}° Nord et l'autre de ${b}° Sud. Quel angle les sépare ?`,
        a + b,
        `Elles sont de part et d'autre de l'équateur : ${a} + ${b} = ${a + b}°`,
        { unit: '°' }
      );
    },
    () => {
      const a: any = R(30, 80),
        b: any = R(5, 25);
      return N(
        `Deux villes sont sur le même méridien. Leurs latitudes sont ${a}° Nord et ${b}° Nord. Quel angle les sépare ?`,
        a - b,
        `Elles sont du même côté de l'équateur : ${a} − ${b} = ${a - b}°`,
        { unit: '°' }
      );
    },
    () => {
      const h: any = R(1, 9);
      return N(`La Terre fait un tour de 360° en 24 h. De quel angle tourne-t-elle en ${h} h ?`, 15 * h, `En 1 h : {360|24} = 15°<br>${h} × 15 = ${15 * h}°`, {
        unit: '°'
      });
    },
    () => {
      const a: any = pick([9, 18, 27, 36, 45, 54, 63, 72, 81, 90]);
      return N(
        `Un méridien et son prolongement forment un tour de 40 000 km. Quelle distance sépare deux villes du même méridien écartées de ${a}° ?`,
        rnd((40000 * a) / 360, 2),
        `{${a}|360} × 40 000 = ${nf(rnd((40000 * a) / 360, 2))} km`,
        { unit: 'km' }
      );
    },
    () => {
      const a: any = R(3, 16) * 5;
      return N(
        `Le rayon de la Terre est environ 6 370 km. Le parallèle de latitude ${a}° a pour rayon 6 370 × cos(${a}°). Calculer ce rayon, arrondi à l'unité.`,
        Math.round(6370 * Math.cos((a * Math.PI) / 180)),
        `6 370 × cos(${a}°) ≈ ${nf(Math.round(6370 * Math.cos((a * Math.PI) / 180)))} km`,
        { unit: 'km' }
      );
    },
    () => {
      const v: any = pick(VIL),
        p: any = pr();
      return Q(
        `${v[0]} a pour coordonnées ${cg(v[1], v[2])}. ${p} dit que sa longitude est ${Math.abs(v[1])}°. Que faut-il répondre ?`,
        `C'est faux : ${Math.abs(v[1])}° est sa latitude.`,
        ["C'est juste.", `C'est faux : sa longitude est ${Math.abs(v[1]) + Math.abs(v[2])}°.`],
        `Sa longitude est ${Math.abs(v[2])}° ${v[2] < 0 ? 'Ouest' : 'Est'}.`
      );
    }
  ]);
  NN('c_sphere', {
    p: () => {
      const a: any = R(2, 8) * 10,
        b: any = R(1, 6) * 9 - 0,
        c: any = pick([18, 27, 36, 45]);
      return [
        `Deux villes sont sur le même méridien, aux latitudes ${c + 9}° Nord et ${9}° Nord. Le tour de la Terre mesure 40 000 km. Quelle distance les sépare ?`,
        [
          s("Elles sont § de l'équateur", "Sont-elles du même côté de l'équateur ?", ['du même côté', "de part et d'autre"], 'Les deux latitudes sont Nord.'),
          s(`[[${c + 9}]] − [[9]] = §°`, 'Quel angle les sépare ?', c, 'Soustraire les latitudes.'),
          s(`Part du tour : {[[${c}]]|§}`, 'Combien de degrés mesure un tour complet ?', 360, "C'est quatre angles droits."),
          s(`{[[${c}]]|[[360]]} × 40 000 = § km`, 'Quelle est la distance ?', (40000 * c) / 360, 'Multiplier la part par le tour complet.')
        ]
      ];
    },
    v: [
      "Tous les points de l'équateur ont une latitude de 0°.",
      'La longitude est comprise entre 0° et 180°, Est ou Ouest.',
      'Deux villes sur le même méridien ont la même longitude.'
    ],
    f: [
      ["La longitude mesure l'écart avec l'équateur.", "C'est la latitude."],
      ['Tous les parallèles ont la même longueur.', 'Ils sont de plus en plus courts vers les pôles.'],
      ['Une latitude peut être égale à 120°.', 'Elle est comprise entre 0° et 90°.']
    ],
    r: [
      ['latitude', 'Nord ou Sud'],
      ['longitude', 'Est ou Ouest'],
      ['équateur', 'latitude 0°'],
      ['Greenwich', 'longitude 0°']
    ],
    o: [
      "Repérer l'équateur et le méridien de Greenwich",
      'Lire la latitude, Nord ou Sud',
      'Lire la longitude, Est ou Ouest',
      "Écrire les deux coordonnées dans l'ordre"
    ]
  });
  D_('c_sphere', {
    l: 'Le point M a pour latitude 30° Nord et pour longitude 30° Est.',
    d: [
      "Un *parallèle* est un cercle de la sphère {{parallèle à l'équateur}}.",
      'Un *méridien* est un demi-cercle qui joint {{les deux pôles}}.',
      "La *latitude* est l'angle mesuré à partir de {{l'équateur}}, vers le Nord ou le Sud.",
      "La *longitude* est l'angle mesuré à partir {{du méridien de Greenwich}}, vers l'Est ou l'Ouest."
    ],
    r: [
      'La latitude est comprise {{entre 0° et 90°}}. La longitude est comprise entre 0° et 180°.',
      'On donne toujours {{la latitude en premier}}.',
      "Sur un même méridien, la distance est {{proportionnelle à l'angle}}."
    ],
    m: ['Lire la latitude sur les parallèles.', 'Lire la longitude sur les méridiens.', 'Préciser Nord ou Sud, puis Est ou Ouest.'],
    ex: [
      'Deux villes sont sur le même méridien, aux latitudes 45° Nord et 9° Nord. Quelle distance les sépare, si le tour de la Terre mesure 40 000 km ?',
      'Angle : 45 − 9 = 36°',
      '{36|360} × 40 000 = 4 000 km'
    ]
  });
  /* ---------- Problèmes de 4e ---------- */
  const c4: any = ['quatrieme'],
    c3: any = ['troisieme'];
  pbk(
    'x_terrain4',
    'Clôturer un terrain carré',
    '🌳',
    c4,
    () => {
      const a: any = R(12, 25),
        n: any = R(30, 95),
        p: any = R(6, 14);
      let A2: any;
      do A2 = R(150, 600);
      while (Number.isInteger(Math.sqrt(A2)));
      const c2: any = rnd(Math.sqrt(A2), 1),
        e: any = Math.floor(Math.sqrt(A2));
      return {
        intro: cz(`Un terrain carré a une aire de ${a * a} m². Un second terrain carré a une aire de ${A2} m².`),
        parts: [
          H(
            N('Quelle est la longueur du côté du premier terrain ?', a, `${rac(a * a)} = ${a} m`, { unit: 'm' }),
            'Quel nombre positif a pour carré cette aire ?'
          ),
          H(
            N(
              `Une clôture coûte ${p} € par mètre. Combien coûte la clôture du premier terrain ?`,
              4 * a * p,
              `4 × ${a} = ${4 * a} m<br>${4 * a} × ${p} = ${nf(4 * a * p)} €`,
              { unit: '€' }
            ),
            "Calculer d'abord le périmètre."
          ),
          H(
            MM(
              'Encadrer le côté du second terrain entre deux entiers qui se suivent.',
              (f?: any) => row(`${f(e)} &lt; ${rac(A2)} &lt; ${f(e + 1)}`),
              `${e}² = ${e * e} et ${e + 1}² = ${(e + 1) ** 2}`
            ),
            'Chercher deux carrés parfaits proches.'
          ),
          H(N('Quelle est la longueur de ce côté, arrondie au dixième ?', c2, `${rac(A2)} ≈ ${nf(c2)} m`, { unit: 'm' }), 'Utiliser la touche √.')
        ]
      };
    },
    2
  );
  pbk(
    'x_ponton',
    'Mesurer sans traverser',
    '🌉',
    c4,
    () => {
      const a: any = R(12, 30),
        b: any = R(12, 30),
        c: any = R(20, 38),
        g: any = R(50, 80);
      return {
        intro: cz(
          `Pour mesurer la largeur AB d'un étang, on place un point O sur la berge. On prolonge [AO] jusqu'à C avec OC = OA, et [BO] jusqu'à D avec OD = OB. On mesure OA = ${a} m, OB = ${b} m et CD = ${c} m.`
        ),
        parts: [
          H(
            MM('Compléter les longueurs.', (f?: any) => row(`OC = ${f(a)} m`, `OD = ${f(b)} m`), "Ces longueurs sont reportées à l'identique."),
            'Relire la construction.'
          ),
          H(
            Q(
              'Que peut-on dire des angles AOB et COD ?',
              'Ils sont égaux, car opposés par le sommet.',
              ['Ils sont différents.', 'Leur somme est 90°.'],
              'Les droites (AC) et (BD) se coupent en O.'
            ),
            'Regarder les deux droites qui se coupent en O.'
          ),
          H(
            Q(
              'Pourquoi les triangles AOB et COD sont-ils égaux ?',
              "Ils ont deux côtés égaux et l'angle entre ces côtés égal.",
              ['Ils ont trois angles égaux.', 'Ils ont la même aire.'],
              "C'est un cas d'égalité des triangles."
            ),
            'Compter les égalités connues.'
          ),
          H(
            N("Quelle est la largeur AB de l'étang ?", c, '[AB] correspond à [CD].', { unit: 'm' }),
            'Dans deux triangles égaux, les côtés qui se correspondent sont égaux.'
          )
        ]
      };
    },
    3
  );
  pbk(
    'x_piscine4',
    'Remplir une piscine',
    '🏊',
    c4,
    () => {
      const L: any = R(6, 9),
        l: any = R(3, 4),
        h: any = pick([1.2, 1.5]),
        V: any = z2(L * l * h),
        d: any = pick([15, 20, 25]),
        p: any = pick([4]);
      const t: any = (V * 1000) / d / 60;
      return {
        intro: cz(
          `Une piscine a la forme d'un pavé droit de ${L} m sur ${l} m, avec ${nf(h)} m d'eau. Le tuyau a un débit de ${d} L/min. 1 m³ d'eau coûte ${p} €.`
        ),
        parts: [
          H(N("Quel est le volume d'eau, en m³ ?", V, `${L} × ${l} × ${nf(h)} = ${nf(V)} m³`, { unit: 'm³' }), 'Longueur × largeur × hauteur'),
          H(N('Convertir ce volume en litres.', V * 1000, `1 m³ = 1 000 L, donc ${nf(V)} m³ = ${nf(V * 1000)} L.`, { unit: 'L' }), '1 m³ = 1 000 L'),
          H(
            N(
              "Combien d'heures faut-il pour remplir la piscine ? Arrondir à l'unité.",
              Math.round(t),
              `{${nf(V * 1000)}|${d}} ≈ ${nf(Math.round((V * 1000) / d))} min<br>{${nf(Math.round((V * 1000) / d))}|60} ≈ ${Math.round(t)} h`,
              { unit: 'h' }
            ),
            'Diviser le volume par le débit, puis convertir en heures.'
          ),
          H(N("Combien coûte l'eau ?", z2(V * p), `${nf(V)} × ${p} = ${nf(z2(V * p))} €`, { unit: '€' }), 'Volume en m³ × prix')
        ]
      };
    },
    2
  );
  pbk(
    'x_kermesse4',
    'Régler une roue de kermesse',
    '🎡',
    c4,
    () => {
      const a: any = pick([0.1, 0.15, 0.2]),
        b: any = pick([0.25, 0.3, 0.35]),
        n: any = pick([200, 400]),
        g: any = z2(1 - a - b);
      return {
        intro: cz(
          `Sur une roue, la probabilité de gagner une peluche est ${nf(a)} et celle de gagner un stylo est ${nf(b)}. Sinon, on perd. La roue est lancée ${n} fois.`
        ),
        parts: [
          H(N('Quelle est la probabilité de gagner un lot ?', z2(a + b), `${nf(a)} + ${nf(b)} = ${nf(z2(a + b))}`), 'Un lot : une peluche ou un stylo.'),
          H(N('Quelle est la probabilité de perdre ?', g, `1 − ${nf(z2(a + b))} = ${nf(g)}`), "C'est l'événement contraire."),
          H(N('Combien de peluches faut-il prévoir ?', z2(a * n), `${nf(a)} × ${n} = ${nf(z2(a * n))}`), 'Probabilité × nombre de parties'),
          H(
            N("Quel est l'angle du secteur « peluche » sur la roue ?", z2(a * 360), `${nf(a)} × 360 = ${nf(z2(a * 360))}°`, { unit: '°' }),
            "L'angle est proportionnel à la probabilité."
          )
        ]
      };
    },
    2
  );
  pbk(
    'x_entrepot4',
    'Guider un robot',
    '🤖',
    c4,
    () => {
      const L: any = R(7, 12),
        l: any = R(4, 6),
        h: any = R(3, 5),
        p: any = [R(1, L - 3), R(1, l - 2), 0],
        a: any = R(1, 3),
        z: any = R(1, h);
      return {
        intro: cz(
          `Un entrepôt a la forme d'un pavé droit de ${L} m sur ${l} m, avec une hauteur de ${h} m. L'origine du repère est un coin du sol. Un robot est au point (${p[0]} ; ${p[1]} ; 0).`
        ),
        parts: [
          H(Q('Où se trouve le robot ?', 'sur le sol', ['au plafond', "dans le coin d'origine"], 'Son altitude est 0.'), 'Regarder la troisième coordonnée.'),
          H(
            MM(
              `Il avance de ${a} m selon l'axe x, puis de 1 m selon l'axe y. Où arrive-t-il ?`,
              (f?: any) => row(`( ${f(p[0] + a)} ; ${f(p[1] + 1)} ; ${f(0)} )`),
              `${p[0]} + ${a} = ${p[0] + a}<br>${p[1]} + 1 = ${p[1] + 1}`
            ),
            "L'altitude ne change pas."
          ),
          H(
            MM(
              `Son bras attrape un carton situé à ${z} m juste au-dessus de lui. Quelles sont les coordonnées du carton ?`,
              (f?: any) => row(`( ${f(p[0] + a)} ; ${f(p[1] + 1)} ; ${f(z)} )`),
              "Seule l'altitude change."
            ),
            'Partir de la nouvelle position.'
          ),
          H(N("Quel est le volume de l'entrepôt ?", L * l * h, `${L} × ${l} × ${h} = ${L * l * h} m³`, { unit: 'm³' }), 'Longueur × largeur × hauteur')
        ]
      };
    },
    1
  );
  /* ---------- Problèmes de 3e ---------- */
  pbk(
    'x_fleuriste',
    'Composer des bouquets',
    '💐',
    c3,
    () => {
      const g: any = pick([12, 14, 15, 18]),
        [a, b]: any = pick([
          [5, 7],
          [4, 7],
          [5, 6],
          [3, 5],
          [4, 9]
        ]),
        p: any = pick([1.5, 2]),
        q: any = pick([1, 2.5]);
      const A: any = g * a,
        B: any = g * b;
      return {
        intro: cz(`Un fleuriste a ${A} roses et ${B} tulipes. Il veut composer le plus grand nombre possible de bouquets identiques, sans fleur restante.`),
        parts: [
          H(
            MM(
              'Décomposer les deux nombres en facteurs premiers. Quel est leur plus grand diviseur commun ?',
              (f?: any) => row(f(g)),
              `${A} = ${decp(A).join(' × ')}<br>${B} = ${decp(B).join(' × ')}<br>Facteurs communs : ${decp(g).join(' × ')} = ${g}`
            ),
            'Multiplier les facteurs communs.'
          ),
          H(
            MM("Quelle est la composition d'un bouquet ?", (f?: any) => row(`${f(a)} roses et ${f(b)} tulipes`), `{${A}|${g}} = ${a} et {${B}|${g}} = ${b}`),
            'Partager les fleurs entre les bouquets.'
          ),
          H(
            MM(
              'Quelle fraction irréductible des fleurs représentent les roses ?',
              (f?: any) => row(FR(f(a / gcd(a, a + b)), f((a + b) / gcd(a, a + b)))),
              `{${A}|${A + B}} = {${a}|${a + b}}`
            ),
            'Roses sur total des fleurs'
          ),
          H(
            N(
              `Une rose coûte ${eur(p)} et une tulipe ${eur(q)}. Quel est le prix d'un bouquet ?`,
              z2(a * p + b * q),
              `${a} × ${nf(p)} + ${b} × ${nf(q)} = ${nf(z2(a * p + b * q))} €`,
              { unit: '€' }
            ),
            'Utiliser la composition du bouquet.'
          )
        ]
      };
    },
    2
  );
  pbk(
    'x_microbe',
    'Observer au microscope',
    '🔬',
    c3,
    () => {
      const a: any = R(2, 9),
        n: any = 6,
        g: any = pick([400, 1000]),
        k: any = R(3, 5),
        h: any = R(2, 5);
      return {
        intro: cz(`Une bactérie mesure ${a} × 10^{−6} m de long. Un microscope grossit ${nf(g)} fois.`),
        parts: [
          H(
            N('Écrire cette longueur sous forme décimale, en m.', rnd(a * 1e-6, 9), `${a} × 0,000\u202f001 = ${nd(rnd(a * 1e-6, 9), 9)} m`, { unit: 'm' }),
            'La virgule se décale de 6 rangs vers la gauche.'
          ),
          H(
            N('1 mm = 10^{−3} m. Quelle est cette longueur en mm ?', rnd(a * 1e-3, 6), `${a} × 10^{−3} mm = ${nd(rnd(a * 1e-3, 6), 6)} mm`, { unit: 'mm' }),
            '10^{−6} m = 10^{−3} mm'
          ),
          H(
            N('Quelle longueur, en mm, voit-on dans le microscope ?', rnd(a * 1e-3 * g, 4), `${nd(a * 1e-3, 6)} × ${nf(g)} = ${nf(rnd(a * 1e-3 * g, 4))} mm`, {
              unit: 'mm'
            }),
            'Multiplier par le grossissement.'
          ),
          H(
            N(
              `Le nombre de bactéries double toutes les heures. Par combien est-il multiplié en ${h + 2} heures ?`,
              2 ** (h + 2),
              `2^{${h + 2}} = ${2 ** (h + 2)}`
            ),
            'Multiplier par 2 à chaque heure.'
          )
        ]
      };
    },
    2
  );
  pbk(
    'x_carrepel',
    'Découper une pelouse',
    '🌿',
    c3,
    () => {
      const a: any = R(3, 6),
        x: any = R(10, 15);
      return {
        intro: cz(`Dans une pelouse carrée de côté _x mètres, on creuse un bassin carré de ${a} m de côté.`),
        parts: [
          H(
            Q(
              "Quelle expression donne l'aire de la pelouse qui reste ?",
              `${X2} − ${a * a}`,
              [`${X2} − ${2 * a}`, `(_x − ${a})²`],
              `Aire de la pelouse : ${X2}. Aire du bassin : ${a}² = ${a * a}.`
            ),
            'Soustraire deux aires.'
          ),
          H(
            Q('Factoriser cette expression.', `(_x + ${a})(_x − ${a})`, [`(_x − ${a})(_x − ${a})`, `_x(_x − ${a * a})`], 'a² − b² = (a + b)(a − b)'),
            'Différence de deux carrés'
          ),
          H(
            N(`Calculer l'aire restante pour _x = ${x}.`, x * x - a * a, `(${x} + ${a})(${x} − ${a}) = ${x + a} × ${x - a} = ${x * x - a * a} m²`, {
              unit: 'm²'
            }),
            'Utiliser la forme factorisée.'
          ),
          H(
            MM(
              'Un rectangle a la même aire que la pelouse restante. Sa largeur est _x − ' + a + '. Quelle est sa longueur, pour _x = ' + x + ' ?',
              (f?: any) => row(`${f(x + a)} m`),
              `_x + ${a} = ${x + a}`
            ),
            "Regarder l'autre facteur."
          )
        ]
      };
    },
    3
  );
  pbk(
    'x_escabeau',
    'Fixer une tablette',
    '🪜',
    c3,
    () => {
      const [n, d]: any = pick([
          [2, 3],
          [3, 5],
          [3, 4]
        ]),
        a: any = d * R(20, 30),
        b: any = d * R(20, 30) + d * 2,
        e: any = R(3, 6),
        bc: any = d * R(15, 25);
      return {
        intro: cz(
          `Un escabeau a deux montants [AB] et [AC] qui se rejoignent en A. AB = ${a} cm et AC = ${b} cm. On fixe une tablette [MN], avec M sur [AB] et N sur [AC]. AM = ${(a * n) / d} cm et AN = ${(b * n) / d} cm.`
        ),
        parts: [
          H(
            MM('Calculer {AM|AB} sous forme irréductible.', (f?: any) => row(FR(f(n), f(d))), `{${(a * n) / d}|${a}} = {${n}|${d}}`),
            'Diviser en haut et en bas par le même nombre.'
          ),
          H(
            MM('Calculer {AN|AC} sous forme irréductible.', (f?: any) => row(FR(f(n), f(d))), `{${(b * n) / d}|${b}} = {${n}|${d}}`),
            'Même méthode.'
          ),
          H(
            Q(
              'La tablette est-elle parallèle au sol (BC) ?',
              "Oui, d'après la réciproque du théorème de Thalès",
              ["Oui, d'après le théorème de Pythagore", 'Non, car AM et AN sont différents'],
              'Les quotients sont égaux et les points sont alignés dans le même ordre.'
            ),
            'Comparer les deux quotients.'
          ),
          H(
            N(
              `BC = ${bc} cm. Quelle est la longueur de la tablette MN ?`,
              (bc * n) / d,
              `{MN|BC} = {${n}|${d}}<br>MN = ${bc} × {${n}|${d}} = ${(bc * n) / d} cm`,
              { unit: 'cm' }
            ),
            'Les droites sont parallèles : utiliser le théorème de Thalès.'
          )
        ]
      };
    },
    3
  );
  pbk(
    'x_ombre3',
    'Mesurer un monument',
    '🗼',
    c3,
    () => {
      const h: any = pick([1.5, 1.6, 1.8]),
        o: any = pick([1.2, 2, 2.4]),
        k: any = R(8, 20);
      return {
        intro: cz(
          `Pour mesurer la hauteur d'un monument, on compare deux ombres au même moment. Un bâton vertical de ${nf(h)} m a une ombre de ${nf(o)} m. L'ombre du monument mesure ${nf(z2(o * k))} m.`
        ),
        parts: [
          H(
            Q(
              'Pourquoi les deux triangles formés sont-ils semblables ?',
              'Ils ont un angle droit et le même angle avec les rayons du soleil.',
              ['Ils ont la même aire.', 'Ils ont trois côtés égaux.'],
              'Deux angles égaux suffisent.'
            ),
            'Les rayons du soleil sont parallèles.'
          ),
          H(N("Quel est le coefficient d'agrandissement ?", k, `{${nf(z2(o * k))}|${nf(o)}} = ${k}`), 'Grande ombre sur petite ombre'),
          H(N('Quelle est la hauteur du monument ?', z2(h * k), `${nf(h)} × ${k} = ${nf(z2(h * k))} m`, { unit: 'm' }), 'Multiplier la hauteur du bâton.'),
          H(
            N(
              `Plus tard, l'ombre du bâton mesure ${nf(z2(o / 2))} m. Quelle est alors l'ombre du monument ?`,
              z2((o * k) / 2),
              `${nf(z2(o / 2))} × ${k} = ${nf(z2((o * k) / 2))} m`,
              { unit: 'm' }
            ),
            'Le coefficient entre le bâton et le monument ne change pas.'
          )
        ]
      };
    },
    2
  );
  pbk(
    'x_logo3',
    'Agrandir un logo',
    '🎨',
    c3,
    () => {
      const L: any = R(4, 8),
        l: any = R(2, 4),
        k: any = pick([3, 5, 10]),
        n: any = pick([5, 6, 8]);
      return {
        intro: cz(
          `Un logo contient un rectangle de ${L} cm sur ${l} cm et une rosace de ${n} pétales identiques. Pour une affiche, on l'agrandit par une homothétie de rapport ${k}.`
        ),
        parts: [
          H(
            MM(
              "Quelles sont les dimensions du rectangle sur l'affiche ?",
              (f?: any) => row(`${f(L * k)} cm sur ${f(l * k)} cm`),
              `${L} × ${k} = ${L * k}<br>${l} × ${k} = ${l * k}`
            ),
            'Multiplier chaque longueur par le rapport.'
          ),
          H(N("Par combien l'aire du logo est-elle multipliée ?", k * k, `${k}² = ${k * k}`), 'Le rapport au carré'),
          H(
            N(
              `L'encre coûte 0,02 € pour le petit logo. Combien coûte-t-elle pour l'affiche ?`,
              z2(0.02 * k * k),
              `0,02 × ${k * k} = ${nf(z2(0.02 * k * k))} €`,
              { unit: '€' }
            ),
            "La quantité d'encre dépend de l'aire."
          ),
          H(
            N("Quel est l'angle de la rotation qui passe d'un pétale au suivant ?", 360 / n, `{360|${n}} = ${360 / n}°`, { unit: '°' }),
            'Partager un tour complet.'
          )
        ]
      };
    },
    2
  );
  pbk(
    'x_glaces',
    'Vendre des boules de glace',
    '🍨',
    c3,
    () => {
      const r: any = pick([2, 2.5, 3]),
        L: any = R(3, 6),
        v: any = VB(r),
        V1: any = Math.round(v),
        N1: any = Math.floor((L * 1000) / V1);
      return {
        intro: cz(`Une boule de glace a un rayon de ${nf(r)} cm. Un bac contient ${L} L de glace. On rappelle que 1 L = 1 000 cm³.`),
        parts: [
          H(N("Quel est le volume d'une boule ? Arrondir à l'unité.", V1, `{4|3} × π × ${nf(r)}³ ≈ ${V1} cm³`, { unit: 'cm³' }), 'V = {4|3} × π × R³'),
          H(N('Quel est le volume du bac, en cm³ ?', L * 1000, `${L} × 1 000 = ${nf(L * 1000)} cm³`, { unit: 'cm³' }), 'Convertir les litres.'),
          H(
            N(
              'Combien de boules entières peut-on servir avec un bac ? Utiliser le volume arrondi.',
              N1,
              `{${nf(L * 1000)}|${V1}} ≈ ${nf(rnd((L * 1000) / V1, 1))}, donc ${N1} boules entières.`
            ),
            'Diviser, puis garder la partie entière.'
          ),
          H(N(`Une cuillère a un rayon deux fois plus grand. Par combien le volume d'une boule est-il multiplié ?`, 8, '2³ = 8'), 'Le rapport au cube')
        ]
      };
    },
    2
  );
  pbk(
    'x_voilier',
    'Suivre un voilier',
    '⛵',
    c3,
    () => {
      const a: any = pick([9, 18, 27]),
        b: any = pick([9, 18, 27, 36]),
        lo: any = R(26, 30),
        v: any = pick([400, 500]);
      return {
        intro: cz(
          `Un voilier part du point ${a}° N ; ${lo}° O. Il navigue le long du même méridien jusqu'au point ${b}° S ; ${lo}° O. Le tour de la Terre mesure 40 000 km.`
        ),
        parts: [
          H(
            Q('Quelle coordonnée ne change pas ?', 'la longitude', ['la latitude', 'aucune'], "Tous les points d'un méridien ont la même longitude."),
            'Il reste sur le même méridien.'
          ),
          H(N('Quel angle parcourt-il ?', a + b, `Il traverse l'équateur : ${a} + ${b} = ${a + b}°`, { unit: '°' }), 'Il passe du Nord au Sud.'),
          H(
            N('Quelle distance parcourt-il, en km ?', (40000 * (a + b)) / 360, `{${a + b}|360} × 40 000 = ${nf((40000 * (a + b)) / 360)} km`, { unit: 'km' }),
            "La distance est proportionnelle à l'angle."
          ),
          H(
            N(
              `Il parcourt ${v} km par jour. Combien de jours dure le trajet ?`,
              (40000 * (a + b)) / 360 / v,
              `{${nf((40000 * (a + b)) / 360)}|${v}} = ${nf((40000 * (a + b)) / 360 / v)}`
            ),
            'Distance totale divisée par distance par jour'
          )
        ]
      };
    },
    2
  );
  Object.assign(PB, {
    c_racine: 'x_terrain4',
    c_egaux: 'x_ponton',
    c_compo: 'x_piscine4',
    c_contr: 'x_kermesse4',
    c_pave: 'x_entrepot4',
    c_irred: 'x_fleuriste',
    c_pneg: 'x_microbe',
    c_ident: 'x_carrepel',
    c_threc: 'x_escabeau',
    c_sembl: 'x_ombre3',
    c_homo: 'x_logo3',
    c_boule: 'x_glaces',
    c_sphere: 'x_voilier'
  });
})();
