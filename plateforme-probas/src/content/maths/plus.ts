/* Contenu migré depuis Maths en série (src/plus.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { V, U, R, num, pick, qcm, FR, nf, rnd, money, poly, triFig, P, shuffle } from './content';
import { check, some, M, row, tab, repere, match } from './figures';
import { nz, sum, moySerie, TRI, REP } from './brevet';
/* ===== Formes supplémentaires pour les parcours lycée ===== */
export const fx: any = (n: any = 'f') => `${V(n)}(${V('x')})`,
  un: any = (i?: any) => U('u', i);
export const PLUS: any = {
  tables: [
    (l?: any) => {
      const a: any = R(6, 9),
        b: any = R(6, 9);
      return num(`Compléter le facteur manquant : ${a} × … = ${a * b}`, b, `${a} × ${b} = ${a * b}`);
    },
    (l?: any) => {
      const n: any = pick([24, 36, 48, 40, 30, 42]),
        g: any = [];
      for (let i: any = 2; i <= 10; i++) for (let j: any = i; j <= 10; j++) if (i * j === n) g.push(`${i} × ${j}`);
      const b: any = ['5 × 7', '4 × 7', '3 × 9', '8 × 8', '6 × 9'].filter((x?: any) => {
        const [p, q]: any = x.split(' × ');
        return p * q !== n;
      });
      return check(`Cocher les produits égaux à ${n}.`, g.slice(0, 3), some(b, 2), g.map((x?: any) => `${x} = ${n}`).join('<br>'));
    }
  ],
  priorites: [
    (l?: any) => {
      const a: any = R(2, 9),
        b: any = R(2, 6),
        c: any = R(2, 6),
        d: any = R(2, 9);
      return qcm(
        `Dans le calcul ${d} + ${a} × (${b} + ${c}), quelle opération faut-il faire en premier ?`,
        `${b} + ${c}`,
        [`${d} + ${a}`, `${a} × ${b}`],
        'On commence toujours par la parenthèse.'
      );
    }
  ],
  rel_mul: [
    (l?: any) => {
      const a: any = R(2, 9),
        b: any = R(2, 9),
        c: any = R(2, 5);
      return M(
        'Calculer.',
        (f?: any) => row(`−${a} × ${b} = ${f(-a * b)}`, `−${a} × (−${b}) = ${f(a * b)}`, `${FR('−' + b * c, c)} = ${f(-b)}`),
        `Signes contraires : −${a * b}<br>Même signe : ${a * b}<br>Signes contraires : −${b}`
      );
    }
  ],
  vitesse: [
    (l?: any) => {
      const v: any = pick([50, 80, 100, 60]),
        t: any = [1, 2, 3, 0.5];
      return M(
        `Une voiture roule à vitesse constante. Compléter le tableau.`,
        (f?: any) =>
          tab([
            ['Durée (h)', ...t.map((x?: any) => nf(x))],
            ['Distance (km)', v, ...t.slice(1).map((x?: any) => f(v * x, { w: 3 }))]
          ]),
        t
          .slice(1)
          .map((x?: any) => `${v} × ${nf(x)} = ${nf(v * x)} km`)
          .join('<br>')
      );
    }
  ],
  coef_mult: [
    (l?: any) => {
      const s: any = some([5, 10, 15, 20, 30, 40], 2),
        u: any = some([5, 10, 25, 30, 50], 2);
      return M(
        'Compléter les coefficients multiplicateurs.',
        (f?: any) =>
          row(...s.map((t?: any) => `hausse de ${t} % : × ${f(rnd(1 + t / 100, 2))}`), ...u.map((t?: any) => `baisse de ${t} % : × ${f(rnd(1 - t / 100, 2))}`)),
        [...s.map((t?: any) => `1 + ${FR(t, 100)} = ${nf(1 + t / 100)}`), ...u.map((t?: any) => `1 − ${FR(t, 100)} = ${nf(1 - t / 100)}`)].join('<br>')
      );
    }
  ],
  tva: [
    (l?: any) => {
      const p: any = pick([50, 80, 150, 200, 300]),
        q: any = pick([20, 40, 60]);
      return M(
        'Compléter le tableau. La TVA est de 20 %.',
        (f?: any) =>
          tab([
            ['Prix HT (€)', p, f(q, { w: 3 })],
            ['TVA (€)', f(p / 5, { w: 3 }), f(q / 5, { w: 3 })],
            ['Prix TTC (€)', f(p * 1.2, { w: 3 }), rnd(q * 1.2, 2)]
          ]),
        `${FR(20, 100)} × ${p} = ${p / 5} €<br>${p} + ${p / 5} = ${p + p / 5} €<br>${FR(nf(q * 1.2), '1,2')} = ${q} €<br>${nf(q * 1.2)} − ${q} = ${q / 5} €`
      );
    }
  ],
  evolution: [
    (l?: any) => {
      const a: any = pick([50, 80, 200, 400]),
        t: any = pick([10, 25, 50]),
        up: any = alea() < 0.5,
        b: any = rnd(up ? a * (1 + t / 100) : a * (1 - t / 100), 2),
        e: any = rnd(Math.abs(b - a), 2);
      return M(
        `Un prix passe de ${a} € à ${money(b)} €. Compléter.`,
        (f?: any) =>
          row(
            `C'est une ${f.s(up ? 'hausse' : 'baisse', ['hausse', 'baisse'], 1)} de ${f(e)} €.`,
            `${FR(f(e, { w: 3 }), f(a, { w: 3 }))} = ${f(t / 100)} = ${f(t)} %`
          ),
        `Écart : ${money(e)} €<br>${FR(money(e), a)} = ${nf(t / 100)} = ${t} %`
      );
    }
  ],
  affine_coef: [
    (l?: any) => {
      const a: any = pick([1, 2, -1]),
        b: any = R(-1, 2),
        p: any = [-3, 3].map((t?: any) => [t, a * t + b]).map(([t, v]: any) => (v > 5 ? [(5 - b) / a, 5] : v < -4 ? [(-4 - b) / a, -4] : [t, v]));
      return M(
        `La droite représente une fonction affine ${fx()} = ${V('a')}${V('x')} + ${V('b')}. Lire ${V('a')} et ${V('b')}.`,
        (f?: any) => row(`${V('a')} = ${f(a)}`, `${V('b')} = ${f(b)}`),
        `La droite coupe l'axe des ordonnées en ${nf(b)}, donc ${V('b')} = ${nf(b)}.<br>Quand on avance de 1, on ${a > 0 ? 'monte' : 'descend'} de ${Math.abs(a)}, donc ${V('a')} = ${nf(a)}.`,
        { fig: repere({ x0: -4, x1: 4, y0: -5, y1: 6, u: 24, lines: [{ p }] }).html }
      );
    }
  ],
  fct_sens: [
    (l?: any) => {
      const mk: any = (s?: any) => `${fx()} = ${poly([s * R(2, 6), nz(-9, 9)])}`,
        up: any = alea() < 0.5;
      return check(
        `Cocher les fonctions ${up ? 'croissantes' : 'décroissantes'}.`,
        [mk(up ? 1 : -1), mk(up ? 1 : -1)].filter((x?: any, i?: any, t?: any) => t.indexOf(x) === i),
        [mk(up ? -1 : 1), mk(up ? -1 : 1)].filter((x?: any, i?: any, t?: any) => t.indexOf(x) === i),
        `Le coefficient directeur doit être ${up ? 'positif' : 'négatif'}.`
      );
    },
    (l?: any) => {
      const up: any = alea() < 0.5;
      return qcm(
        'Quel est le sens de variation de la fonction représentée ?',
        up ? 'croissante' : 'décroissante',
        ['croissante', 'décroissante', 'constante'],
        up ? 'La droite monte quand on avance de gauche à droite.' : 'La droite descend quand on avance de gauche à droite.',
        {
          fig: repere({
            x0: -4,
            x1: 4,
            y0: -4,
            y1: 4,
            u: 24,
            lines: [
              {
                p: up
                  ? [
                      [-3, -R(1, 3)],
                      [3, R(1, 3)]
                    ]
                  : [
                      [-3, R(1, 3)],
                      [3, -R(1, 3)]
                    ]
              }
            ]
          }).html
        }
      );
    }
  ],
  moy_pond: [
    (l?: any) => {
      let e: any, m: any;
      const v: any = [1, 2, 3, 4];
      do {
        e = v.map(() => R(1, 6));
        m = v.reduce((s?: any, x?: any, i?: any) => s + x * e[i], 0) / sum(e);
      } while ((m * 10) % 1);
      return M(
        `On a compté le nombre d'enfants par famille.${tab([
          ['Enfants', ...v],
          ['Familles', ...e]
        ])}Compléter.`,
        (f?: any) => row(`nombre de familles : ${f(sum(e))}`, `nombre total d'enfants : ${f(rnd(m * sum(e)))}`, `moyenne : ${f(m)}`),
        `${e.join(' + ')} = ${sum(e)}<br>${v.map((x?: any, i?: any) => `${e[i]} × ${x}`).join(' + ')} = ${nf(m * sum(e))}<br>${FR(nf(m * sum(e)), sum(e))} = ${nf(m)}`
      );
    }
  ],
  suite_suiv: [
    (l?: any) => {
      const a: any = R(2, 20),
        r: any = nz(-5, 9);
      return M(
        'Compléter les termes de cette suite arithmétique.',
        (f?: any) =>
          row(
            [a, a + r, a + 2 * r, a + 3 * r, a + 4 * r].map((x?: any, i?: any) => (i === 0 || i === 1 ? nf(x) : f(x, { w: 3 }))).join(' ; '),
            `raison : ${f(r)}`
          ),
        `Raison : ${a + r} − ${a} = ${nf(r)}`.replace('-', '−')
      );
    }
  ],
  suite_terme: [
    (l?: any) => {
      const a: any = R(3, 30),
        r: any = R(2, 9),
        n: any = R(8, 25);
      return M(
        `Une suite arithmétique a pour premier terme ${un(1)} = ${a} et pour raison ${V('r')} = ${r}. Compléter le calcul de ${un(n)}.`,
        (f?: any) => row(`${un(n)} = ${f(a)} + (${f(n)} − 1) × ${f(r)}`, `${un(n)} = ${f(a + (n - 1) * r)}`),
        `${un(n)} = ${a} + (${n} − 1) × ${r} = ${a} + ${(n - 1) * r} = ${a + (n - 1) * r}`
      );
    },
    (l?: any) => {
      const a: any = R(3, 30),
        r: any = R(2, 9),
        n: any = V('n');
      return qcm(
        `Une suite arithmétique a pour premier terme ${un(1)} = ${a} et pour raison ${V('r')} = ${r}. Quelle est l'expression de ${un(n)} ?`,
        `${a} + (${n} − 1) × ${r}`,
        [`${a} + ${n} × ${r}`, `${r} + (${n} − 1) × ${a}`, `${a} × ${r}<sup>${n} − 1</sup>`],
        `${un(n)} = ${un(1)} + (${n} − 1) × ${V('r')}`
      );
    },
    (l?: any) => {
      const v: any = [1, 2, 3, 4, 5],
        a: any = R(1, 3),
        r: any = pick([0.5, 1]),
        p: any = v.map((i?: any) => [i, a + (i - 1) * r, '']);
      return M(
        `Le graphique représente les premiers termes d'une suite arithmétique. Lire ${un(1)} et la raison.`,
        (f?: any) => row(`${un(1)} = ${f(a)}`, `${V('r')} = ${f(r)}`),
        `Le point d'abscisse 1 a pour ordonnée ${a}.<br>On monte de ${nf(r)} à chaque rang.`,
        { fig: repere({ x0: 0, x1: 6, y0: 0, y1: 8, u: 24, xn: 'n', yn: 'terme', pts: p }).html }
      );
    }
  ],
  suite_somme: [
    (l?: any) => {
      const a: any = R(2, 15),
        r: any = R(2, 6),
        n: any = pick([10, 12, 20]),
        b: any = a + (n - 1) * r;
      return M(
        `Une suite arithmétique a pour premier terme ${a}. Son ${n}<sup>e</sup> terme est ${b}. Compléter le calcul de la somme de ces ${n} termes.`,
        (f?: any) => row(`${f(n)} × ${FR(f(a, { w: 3 }) + ' + ' + f(b, { w: 3 }), 2)} = ${f((n * (a + b)) / 2)}`),
        `${n} × ${FR(a + ' + ' + b, 2)} = ${nf((n * (a + b)) / 2)}`,
        { swap: [[1, 2]] }
      );
    }
  ],
  poly_image: [
    (l?: any) => {
      const a: any = pick([1, 2, -1]),
        b: any = nz(-3, 3),
        c: any = R(-4, 5),
        v: any = [-1, 0, 1, 2];
      return M(
        `Compléter le tableau de valeurs de ${fx()} = ${poly([a, b, c])}.`,
        (f?: any) =>
          tab([
            [V('x'), ...v.map((x?: any) => nf(x))],
            [fx(), ...v.map((x?: any) => f(a * x * x + b * x + c, { w: 3 }))]
          ]),
        v.map((x?: any) => `${V('f')}(${nf(x)}) = ${nf(a * x * x + b * x + c)}`).join('<br>')
      );
    }
  ],
  derivee2: [
    (l?: any) => {
      const a: any = nz(-5, 6),
        b: any = nz(-9, 9),
        c: any = R(1, 9);
      return M(
        `Compléter la dérivée de ${fx()} = ${poly([a, b, c])}.`,
        (f?: any) => row(`${V('f')}′(${V('x')}) = ${f(2 * a)} ${V('x')} + ${f(b)}`),
        `${V('f')}′(${V('x')}) = ${poly([2 * a, b])}`
      );
    }
  ],
  extremum: [
    (l?: any) => {
      const m: any = R(1, 5),
        c: any = R(1, 9),
        a: any = pick([1, 2]);
      return M(
        `On étudie ${fx()} = ${poly([a, -2 * a * m, c])}. Compléter.`,
        (f?: any) =>
          row(
            `${V('f')}′(${V('x')}) = ${f(2 * a)} ${V('x')} − ${f(2 * a * m)}`,
            `La dérivée s'annule pour ${V('x')} = ${f(m)}.`,
            `C'est un ${f.s('minimum', ['minimum', 'maximum'], 1)}.`
          ),
        `${V('f')}′(${V('x')}) = ${poly([2 * a, -2 * a * m])}<br>${V('x')} = ${FR(2 * a * m, 2 * a)} = ${m}<br>Le nombre devant ${V('x')}<sup>2</sup> est positif : c'est un minimum.`
      );
    }
  ],
  evol_succ: [
    (l?: any) => {
      const a: any = pick([10, 20, 50]),
        b: any = pick([10, 20, 30]);
      return M(
        `Une hausse de ${a} % est suivie d'une baisse de ${b} %. Compléter.`,
        (f?: any) => row(`coefficients : ${f(1 + a / 100)} et ${f(1 - b / 100)}`, `coefficient global : ${f(rnd((1 + a / 100) * (1 - b / 100), 4))}`),
        `1 + ${FR(a, 100)} = ${nf(1 + a / 100)}<br>1 − ${FR(b, 100)} = ${nf(1 - b / 100)}<br>${nf(1 + a / 100)} × ${nf(1 - b / 100)} = ${nf((1 + a / 100) * (1 - b / 100))}`
      );
    }
  ],
  proba_union: [
    (l?: any) => {
      const i: any = R(2, 8),
        a: any = i + R(3, 9),
        b: any = i + R(3, 9),
        T: any = a + b - i + R(3, 10);
      return M(
        `Dans un groupe de ${T} élèves, ${a} font du sport (S), ${b} font de la musique (M) et ${i} font les deux. On choisit un élève au hasard. Compléter.`,
        (f?: any) => row(`élèves qui font du sport ou de la musique : ${f(a + b - i)}`, `P(S ∪ M) = ${FR(f(a + b - i, { w: 3 }), f(T, { w: 3 }))}`),
        `${a} + ${b} − ${i} = ${a + b - i}<br>P(S ∪ M) = ${FR(a + b - i, T)}`
      );
    }
  ],
  point_moyen: [
    (l?: any) => {
      const x: any = [1, 2, 3, 6],
        y: any = moySerie(4, 5, 30);
      return M(
        `Compléter les coordonnées du point moyen G.${tab([
          [V('x'), ...x],
          [V('y'), ...y]
        ])}`,
        (f?: any) => row(`G ( ${f(3, { w: 3 })} ; ${f(sum(y) / 4, { w: 3 })} )`),
        `Moyenne des ${V('x')} : ${FR(12, 4)} = 3<br>Moyenne des ${V('y')} : ${FR(sum(y), 4)} = ${sum(y) / 4}`
      );
    }
  ],
  trigo: [
    (l?: any) => {
      const [A, B, D]: any = pick(TRI),
        o: any = [A + B, B + D, A + D];
      return M(
        `Compléter les trois formules pour l'angle en ${D}.`,
        (f?: any) =>
          row(
            `cos(${D}) = ${FR(f.s(o[1], o, 1), f.s(o[2], o, 1))}`,
            `sin(${D}) = ${FR(f.s(o[0], o, 1), f.s(o[2], o, 1))}`,
            `tan(${D}) = ${FR(f.s(o[0], o, 1), f.s(o[1], o, 1))}`
          ),
        `Hypoténuse : ${o[2]} ; côté opposé : ${o[0]} ; côté adjacent : ${o[1]}`,
        { fig: triFig({ a: '', b: '', c: '', angle: '', names: [A, B, D] }) }
      );
    },
    (l?: any) => {
      const k: any = pick([
        ["le côté opposé et l'hypoténuse", 'sin'],
        ["le côté adjacent et l'hypoténuse", 'cos'],
        ['le côté opposé et le côté adjacent', 'tan']
      ]);
      return qcm(
        `Quelle formule relie l'angle avec ${k[0]} ?`,
        k[1],
        ['sin', 'cos', 'tan'].filter((x?: any) => x !== k[1]),
        `cos : adjacent et hypoténuse<br>sin : opposé et hypoténuse<br>tan : opposé et adjacent`
      );
    }
  ],
  vecteurs: [
    (l?: any) => {
      const a: any = nz(-4, 1),
        b: any = nz(-3, 1),
        u: any = R(1, 3),
        v: any = R(1, 2);
      return M(
        'Lire les coordonnées des points A et B, puis calculer celles du vecteur <span class="vec">AB</span>.',
        (f?: any) =>
          row(
            `A ( ${f(a, { w: 3 })} ; ${f(b, { w: 3 })} )`,
            `B ( ${f(a + u, { w: 3 })} ; ${f(b + v, { w: 3 })} )`,
            `<span class="vec">AB</span> ( ${f(u, { w: 3 })} ; ${f(v, { w: 3 })} )`
          ),
        `A(${nf(a)} ; ${nf(b)}) et B(${nf(a + u)} ; ${nf(b + v)})<br>${nf(a + u)} − ${P(a)} = ${u}<br>${nf(b + v)} − ${P(b)} = ${v}`,
        {
          fig: repere({
            ...REP,
            pts: [
              [a, b, 'A'],
              [a + u, b + v, 'B']
            ]
          }).html
        }
      );
    }
  ],
  geo_reco: [
    (l?: any) => {
      const a: any = R(2, 5),
        q: any = R(2, 3),
        r: any = R(2, 6);
      return match(
        'Associer chaque suite à sa nature.',
        [
          [[a, a * q, a * q * q, a * q ** 3].join(' ; '), `géométrique de raison ${q}`],
          [[a, a + r, a + 2 * r, a + 3 * r].join(' ; '), `arithmétique de raison ${r}`],
          ['1 ; 4 ; 9 ; 16', "ni l'une ni l'autre"]
        ],
        `On multiplie toujours par ${q} : géométrique.<br>On ajoute toujours ${r} : arithmétique.<br>1 ; 4 ; 9 ; 16 : ni l'une ni l'autre.`
      );
    },
    (l?: any) => {
      const a: any = R(2, 6),
        q: any = R(2, 4);
      return M(
        `On étudie la suite ${a} ; ${a * q} ; ${a * q * q}. Calculer les quotients pour reconnaître sa nature.`,
        (f?: any) =>
          row(`${FR(a * q, a)} = ${f(q)}`, `${FR(a * q * q, a * q)} = ${f(q)}`, `La suite semble ${f.s('géométrique', ['arithmétique', 'géométrique'], 1)}.`),
        `Les quotients sont égaux à ${q} : la suite semble géométrique.`
      );
    }
  ],
  geo_suiv: [
    (l?: any) => {
      const a: any = R(2, 6),
        q: any = pick([2, 3, 10]);
      return M(
        'Compléter les termes de cette suite géométrique.',
        (f?: any) => row([0, 1, 2, 3, 4].map((i?: any) => (i < 2 ? nf(a * q ** i) : f(a * q ** i, { w: 5 }))).join(' ; '), `raison : ${f(q)}`),
        `Raison : ${FR(a * q, a)} = ${q}<br>On multiplie par ${q} à chaque fois.`
      );
    }
  ],
  geo_terme: [
    (l?: any) => {
      const a: any = R(2, 9),
        q: any = pick([2, 3]),
        n: any = R(3, 5);
      return M(
        `Une suite géométrique a pour premier terme ${un(1)} = ${a} et pour raison ${V('q')} = ${q}. Compléter le calcul de ${un(n)}.`,
        (f?: any) => row(`${un(n)} = ${f(a)} × ${f(q)}<sup>${f(n - 1, { w: 2 })}</sup>`, `${un(n)} = ${f(a * q ** (n - 1))}`),
        `${un(n)} = ${a} × ${q}<sup>${n - 1}</sup> = ${nf(a * q ** (n - 1))}`
      );
    },
    (l?: any) => {
      const a: any = R(2, 9),
        q: any = R(2, 5),
        n: any = V('n');
      return qcm(
        `Une suite géométrique a pour premier terme ${un(1)} = ${a} et pour raison ${V('q')} = ${q}. Quelle est l'expression de ${un(n)} ?`,
        `${a} × ${q}<sup>${n} − 1</sup>`,
        [`${a} × ${q}<sup>${n}</sup>`, `${a} + (${n} − 1) × ${q}`, `${q} × ${a}<sup>${n} − 1</sup>`],
        `${un(n)} = ${un(1)} × ${V('q')}<sup>${n} − 1</sup>`
      );
    }
  ],
  expo: [
    (l?: any) => {
      const g: any = some(['1,05', '1,3', '2', '5'], 2),
        b: any = some(['0,9', '0,5', '0,2', '0,75'], 2),
        up: any = alea() < 0.5,
        w: any = (x?: any) => `${fx()} = ${x}<sup>${V('x')}</sup>`;
      return check(
        `Cocher les fonctions ${up ? 'croissantes' : 'décroissantes'}.`,
        (up ? g : b).map(w),
        (up ? b : g).map(w),
        'Une fonction exponentielle est croissante si sa base est supérieure à 1, décroissante si sa base est comprise entre 0 et 1.'
      );
    },
    (l?: any) => {
      const q: any = pick([2, 3]);
      return M(
        `Compléter le tableau de valeurs de ${fx()} = ${q}<sup>${V('x')}</sup>.`,
        (f?: any) =>
          tab([
            [V('x'), 0, 1, 2, 3],
            [fx(), ...[0, 1, 2, 3].map((x?: any) => f(q ** x, { w: 3 }))]
          ]),
        [0, 1, 2, 3].map((x?: any) => `${q}<sup>${x}</sup> = ${q ** x}`).join('<br>')
      );
    }
  ],
  logdec: [
    (l?: any) => {
      const s: any = shuffle([
        ['log(1)', '0'],
        ['log(10)', '1'],
        ['log(1\u202f000)', '3'],
        ['log(0,1)', '−1'],
        ['log(100)', '2']
      ]).slice(0, 4);
      return match('Associer chaque logarithme à sa valeur.', s, s.map((x?: any) => x.join(' = ')).join('<br>'));
    },
    (l?: any) => {
      const q: any = pick([2, 3, 5]),
        a: any = pick([7, 20, 50]);
      return qcm(
        `Quelle est la solution exacte de l'équation ${q}<sup>${V('x')}</sup> = ${a} ?`,
        FR(`log(${a})`, `log(${q})`),
        [FR(`log(${q})`, `log(${a})`), `log(${a}) − log(${q})`, FR(a, q)],
        `${V('x')} × log(${q}) = log(${a})<br>${V('x')} = ${FR(`log(${a})`, `log(${q})`)}`
      );
    }
  ],
  derivee3: [
    (l?: any) => {
      const a: any = nz(-3, 4),
        b: any = nz(-5, 5),
        c: any = nz(-9, 9);
      return M(
        `Compléter la dérivée de ${fx()} = ${poly([a, b, c, R(1, 9)])}.`,
        (f?: any) => row(`${V('f')}′(${V('x')}) = ${f(3 * a)} ${V('x')}<sup>2</sup> + ${f(2 * b)} ${V('x')} + ${f(c)}`),
        `${V('f')}′(${V('x')}) = ${poly([3 * a, 2 * b, c])}`
      );
    }
  ],
  arbre: [
    (l?: any) => {
      const a: any = pick([0.2, 0.3, 0.4, 0.6]),
        b: any = pick([0.1, 0.5, 0.7, 0.9]);
      return M(
        `Dans un arbre, P(A) = ${nf(a)} et P<sub>A</sub>(B) = ${nf(b)}. Compléter les probabilités manquantes.`,
        (f?: any) =>
          row(
            `P(<span style="text-decoration:overline">A</span>) = ${f(rnd(1 - a, 2))}`,
            `P<sub>A</sub>(<span style="text-decoration:overline">B</span>) = ${f(rnd(1 - b, 2))}`,
            `P(A ∩ B) = ${f(rnd(a * b, 4))}`
          ),
        `1 − ${nf(a)} = ${nf(1 - a)}<br>1 − ${nf(b)} = ${nf(1 - b)}<br>${nf(a)} × ${nf(b)} = ${nf(a * b)}`
      );
    }
  ],
  interets: [
    (l?: any) => {
      const c: any = pick([1000, 2000, 5000]),
        t: any = pick([2, 3, 5, 10]);
      return M(
        `${nf(c)} € sont placés à ${t} % d'intérêts composés par an. Compléter le tableau.`,
        (f?: any) =>
          tab([
            ['Années écoulées', 0, 1, 2],
            ['Capital (€)', nf(c), f(c * (1 + t / 100), { w: 6 }), f(rnd(c * (1 + t / 100) ** 2, 2), { w: 6 })]
          ]),
        `${nf(c)} × ${nf(1 + t / 100)} = ${money(c * (1 + t / 100))} €<br>${money(c * (1 + t / 100))} × ${nf(1 + t / 100)} = ${money(c * (1 + t / 100) ** 2)} €`
      );
    }
  ],
  ajustement: [
    (l?: any) => {
      const a: any = pick([2, 3, 5]),
        b: any = 5 * R(1, 6);
      return M(
        `La droite d'ajustement a pour équation ${V('y')} = ${a}${V('x')} + ${b}. Compléter le tableau.`,
        (f?: any) =>
          tab([
            [V('x'), 0, 10, f(20, { w: 3 })],
            [V('y'), f(b, { w: 3 }), f(10 * a + b, { w: 3 }), 20 * a + b]
          ]),
        `${a} × 0 + ${b} = ${b}<br>${a} × 10 + ${b} = ${10 * a + b}<br>${FR(20 * a + b + ' − ' + b, a)} = 20`
      );
    }
  ]
};
