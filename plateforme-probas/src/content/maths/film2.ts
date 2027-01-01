/* Contenu migré depuis Maths en série (src/film2.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { nf, rnd, pick, R, shuffle } from './content';
import { rc, K, tt, ci, FI, seg, arc, op, rep_, trace, mix, fle, lisse, CL, arc2, poly_ } from './film';
import { ln, VIO, INK } from './figures';
import { PTS } from './film1';
/* ===== Explications animées : lycée ===== */
(() => {
  const un: any = '_u<sub>_n</sub>',
    U1: any = '_u<sub>1</sub>',
    Uk: any = (k?: any) => `_u<sub>${k}</sub>`,
    eu: any = (v?: any) => nf(rnd(v, 2)) + ' €';
  /* barre de valeur : une bande de longueur proportionnelle */
  const bande: any = (y?: any, v?: any, max?: any, c?: any, o?: any, lab?: any, x: any = 20, W: any = 290, h: any = 34) =>
    rc(x, y, (v / max) * W, h, K[c], o, 5) + tt(x + ((v / max) * W) / 2, y + h / 2 + 6, lab, '#fff', 16, o);
  const nuage: any = [
    [1, 2],
    [3, 5],
    [5, 5],
    [7, 8]
  ];
  /* tangente qui glisse sur une courbe */
  const tang: any = (r?: any, f?: any, df?: any, x?: any, c?: any, L: any = 1.1) => {
    const m: any = df(x),
      k: any = L / Math.sqrt(1 + m * m * 0.3);
    return ln(r.X(x - k), r.Y(f(x) - m * k), r.X(x + k), r.Y(f(x) + m * k), c, 4) + ci(r.X(x), r.Y(f(x)), 6, c);
  };
  const courbe: any = (r?: any, f?: any, a?: any, b?: any, n: any = 60) =>
    Array.from({ length: n + 1 }, (_?: any, k?: any) => {
      const x: any = a + ((b - a) * k) / n;
      return [r.X(x), r.Y(f(x))];
    });
  Object.assign(FI, {
    coef_mult: () => {
      const P: any = pick([100, 200, 300]),
        t: any = pick([10, 20, 30, 40]),
        e: any = (P * t) / 100;
      return {
        h: 120,
        d: (p?: any) =>
          bande(34, P, P * 1.5, 1, p(0), P + ' €') +
          rc(20 + 193.3 + 0 * p(1), 34, ((193.3 * t) / 100) * p(1), 34, K[2]) +
          tt(20 + 193.3 + (193.3 * t) / 200, 24, `+ ${t} %`, K[2], 15, p(1, 0.5)) +
          tt(20 + 96, 24, '100 %', K[1], 15, p(0)) +
          seg(20, 84, 20 + 193.3 * (1 + t / 100), 84, p(2), K[3], 4) +
          tt(20 + 97 * (1 + t / 100), 106, `${100 + t} %`, K[3], 17, p(2, 0.5)),
        s: [
          [`[P:${P}:1]`, `Le prix de départ, <1:${P} €>, représente 100 %.`],
          [`[P:${P}:1] + [e:${e}:2]`, `La hausse de <2:${t} %> s'ajoute au bout de la bande.`],
          [
            `[a:1:1] + [b:${nf(t / 100)}:2] = [c:${nf(1 + t / 100)}:3←a,b]`,
            `En tout : <1:100 %> + <2:${t} %> = <3:${100 + t} %>, c'est-à-dire <3:${nf(1 + t / 100)}>.`
          ],
          [
            `[P:${P}:1] × [c:${nf(1 + t / 100)}:3] = [z:${P + e}:3←P,c]`,
            `Un seul calcul suffit : on multiplie par <3:${nf(1 + t / 100)}>. Pour une baisse, on ferait <1:1> − <4:${nf(t / 100)}>.`
          ]
        ]
      };
    },
    tva: () => {
      const H: any = pick([100, 200, 50, 150]),
        T: any = H * 0.2;
      return {
        h: 130,
        d: (p?: any) =>
          rc(18, 40, 104, 46, K[1], p(0), 10) +
          tt(70, 60, 'HT', '#fff', 13, p(0)) +
          tt(70, 79, H + ' €', '#fff', 17, p(0)) +
          rc(218, 40, 104, 46, K[3], p(1), 10) +
          tt(270, 60, 'TTC', '#fff', 13, p(1)) +
          tt(270, 79, H + T + ' €', '#fff', 17, p(1)) +
          arc(80, 260, 36, 12, p(1), K[2], '× 1,2') +
          arc(260, 80, 92, -12, p(3), K[4]) +
          tt(170, 124, ': 1,2', K[4], 16, p(3, 0.5)) +
          tt(170, 68, `+ ${T} €`, K[2], 15, p(2)),
        s: [
          [`HT = [h:${H}:1]`, `Le prix hors taxes est <1:${H} €>. La TVA est de 20 %.`],
          [`[h:${H}:1] × [c:1,2:2] = [t:${H + T}:3←h,c]`, `On ajoute 20 % : on multiplie par <2:1,2>. Le prix TTC est <3:${H + T} €>.`],
          [`TVA = [t:${H + T}:3] − [h:${H}:1] = [v:${T}:2←t,h]`, `L'écart entre les deux prix est la TVA : <2:${T} €>.`],
          [`{[t:${H + T}:3]|[c:1,2:4]} = [h:${H}:1←t]`, "Pour revenir au prix HT, on fait l'opération contraire : on <4:divise par 1,2>."],
          ['TTC − 20 % : [w:non:4]', 'Attention : enlever 20 % au prix TTC ne redonne pas le prix HT.']
        ]
      };
    },
    evolution: () => {
      const [d, a]: any = pick([
          [50, 60],
          [80, 100],
          [200, 230],
          [40, 50]
        ]),
        e: any = a - d,
        t: any = e / d,
        w: any = 230;
      return {
        h: 140,
        d: (p?: any) =>
          rc(20, 16, w, 32, K[1], p(0), 5) +
          tt(20 + w / 2, 38, `départ : ${d} €`, '#fff', 15, p(0)) +
          rc(20, 60, w, 32, K[1], 0.35 * p(0, 0.3), 5) +
          tt(20 + w / 2, 82, `arrivée : ${a} €`, K[0], 15, p(0, 0.3)) +
          rc(20 + w, 60, w * t, 32, K[2], p(1), 5) +
          tt(20 + w + (w * t) / 2, 54, '+ ' + e, K[2], 15, p(1)) +
          (p(2)
            ? op(
                p(2),
                PTS(Math.floor(1 / t + 0.01), (k?: any) => (p(2) > k * t * 0.8 ? rc(20 + k * w * t, 104, w * t, 24, K[2], 0.75, 0) : ''))
              )
            : ''),
        s: [
          [`[d:${d}:1] → [a:${a}]`, `Le prix passe de <1:${d} €> à ${a} €.`],
          [`[a:${a}] − [d:${d}:1] = [e:${e}:2←a,d]`, `L'écart est de <2:${e} €>.`],
          [`{[e:${e}:2]|[d:${d}:1]}`, `On compare l'écart au <1:prix de départ>${Number.isInteger(1 / t) ? ` : il y rentre ${1 / t} fois` : ''}.`],
          [`{[e:${e}:2]|[d:${d}:1]} = [t:${nf(t)}:3←e,d]`, 'On divise toujours par la valeur de départ.'],
          [`[t:${nf(t)}:3] × 100 = [z:${nf(rnd(t * 100))} %:3←t]`, `Le taux d'évolution est <3:+ ${nf(rnd(t * 100))} %>.`]
        ]
      };
    },
    affine_coef: () => {
      const a: any = R(1, 2),
        b: any = R(1, 2),
        r: any = rep_({ x0: 0, x1: 4, y0: 0, y1: 9, ux: 58, uy: 18, l: 40, h: 22 }),
        f: any = (x?: any) => a * x + b,
        xm: any = Math.min(4, (9 - b) / a);
      return {
        h: 214,
        d: (p?: any) =>
          r.g +
          trace(
            [
              [r.X(0), r.Y(b)],
              [r.X(xm), r.Y(f(xm))]
            ].flatMap((q?: any, k?: any, A?: any) =>
              k ? Array.from({ length: 20 }, (_?: any, j?: any) => [mix(A[0][0], q[0], (j + 1) / 20), mix(A[0][1], q[1], (j + 1) / 20)]) : [q]
            ),
            p(0),
            VIO
          ) +
          ci(r.X(0), r.Y(b), 8 * p(1), K[2]) +
          tt(r.X(0) - 24, r.Y(b) + 6, b, K[2], 20, p(1)) +
          [0, 1, 2]
            .map((k?: any) => {
              const q: any = p(2, k * 0.3, k * 0.3 + 0.4);
              return (
                fle(r.X(k), r.Y(f(k)), r.X(k + 1), r.Y(f(k)), lisse(q * 2), K[1]) +
                fle(r.X(k + 1), r.Y(f(k)), r.X(k + 1), r.Y(f(k + 1)), lisse(q * 2 - 1), K[4]) +
                tt(r.X(k + 1) + 6, r.Y(f(k) + a / 2) + 5, '+ ' + a, K[4], 14, lisse(q * 2 - 1), 'start') +
                tt(r.X(k + 0.55), r.Y(f(k)) + 15, k ? '' : '+ 1', K[1], 13, lisse(q * 2))
              );
            })
            .join(''),
        s: [
          ['_f(_x) = [a:?:4]_x + [b:?:2]', 'On lit deux nombres sur la droite.'],
          [`_f(_x) = [a:?:4]_x + [b:${b}:2]`, `La droite coupe l'axe vertical en <2:${b}> : c'est l'ordonnée à l'origine.`],
          [`_f(_x) = [a:${a}:4]_x + [b:${b}:2]`, `Quand on avance de <1:1>, on monte de <4:${a}>, à chaque fois : c'est le coefficient directeur.`],
          [`_f(_x) = [a:${a > 1 ? a : ''}_x:4] + [b:${b}:2]`, `La fonction s'écrit _f(_x) = ${a > 1 ? a : ''}_x + ${b}.`]
        ]
      };
    },
    fct_sens: () => {
      const A: any = rep_({ x0: 0, x1: 4, y0: 0, y1: 5, u: 28, l: 28, h: 24 }),
        B: any = rep_({ x0: 0, x1: 4, y0: 0, y1: 5, u: 28, l: 196, h: 24 }),
        f: any = (x?: any) => x + 0.8,
        g: any = (x?: any) => -x + 4.5,
        bon: any = (r?: any, h?: any, q?: any, c?: any) => ci(r.X(4 * q), r.Y(h(4 * q)) - 9, 8, c);
      return {
        h: 200,
        d: (p?: any) =>
          A.g +
          op(p(1, 0, 0.1), B.g) +
          seg(A.X(0), A.Y(f(0)), A.X(4), A.Y(f(4)), 1, K[3], 4) +
          bon(A, f, p(0), K[3]) +
          op(p(1, 0, 0.1), seg(B.X(0), B.Y(g(0)), B.X(4), B.Y(g(4)), 1, K[4], 4) + bon(B, g, p(1), K[4])),
        s: [
          ['_f(_x) = [a:+ 1:3]_x + 0,8', 'On suit la droite de gauche à droite : la bille <3:monte>. La fonction est croissante.'],
          ['_g(_x) = [a:− 1:4]_x + 4,5', 'Ici, la bille <4:descend>. La fonction est décroissante.'],
          ['[a:+:3] ↗ &nbsp; [b:−:4] ↘', 'On regarde seulement le signe devant _x : <3:positif>, elle monte ; <4:négatif>, elle descend.']
        ]
      };
    },
    moy_pond: () => {
      const v: any = [8, 12, 15],
        n: any = [R(2, 3), R(3, 4), R(1, 2)],
        c: any = [1, 2, 4],
        N: any = n[0] + n[1] + n[2],
        P: any = v.map((x?: any, k?: any) => x * n[k]),
        T: any = P[0] + P[1] + P[2];
      return {
        h: 170,
        d: (p?: any) =>
          v
            .map((x?: any, k?: any) => {
              const X: any = 60 + k * 105;
              return (
                PTS(
                  n[k],
                  (j?: any) =>
                    rc(X - 22, 104 - j * 28, 44, 25, K[c[k]], p(0, k * 0.2 + j * 0.05, k * 0.2 + j * 0.05 + 0.3), 6) +
                    tt(X, 122 - j * 28, x, '#fff', 16, p(0, k * 0.2 + j * 0.05, k * 0.2 + j * 0.05 + 0.3))
                ) + tt(X, 154, `${n[k]} × ${x} = ${P[k]}`, K[c[k]], 15, p(1, k * 0.3, k * 0.3 + 0.3))
              );
            })
            .join(''),
        s: [
          ['', `<1:${n[0]} notes de 8>, <2:${n[1]} notes de 12> et <4:${n[2]} note${n[2] > 1 ? 's' : ''} de 15>. Chaque jeton est une note.`],
          [`[a:${P[0]}:1] ; [b:${P[1]}:2] ; [c:${P[2]}:4]`, "Au lieu d'ajouter les jetons un par un, on multiplie : effectif × valeur."],
          [`[a:${P[0]}:1] + [b:${P[1]}:2] + [c:${P[2]}:4] = [t:${T}←a,b,c]`, `Le total des points est ${T}.`],
          [`${n.join(' + ')} = [n:${N}]`, `Il y a ${N} notes en tout, et non 3.`],
          [
            `{[t:${T}]|[n:${N}]} ${Math.abs((T / N) * 10 - Math.round((T / N) * 10)) < 1e-9 ? '=' : '≈'} [z:${nf(rnd(T / N, 1))}:3←t,n]`,
            'On divise le total des points par le nombre de notes.'
          ]
        ]
      };
    },
    frequence: () => {
      const N: any = 20,
        a: any = pick([5, 8, 12, 15]),
        o: any = shuffle(Array.from({ length: N }, (_?: any, k?: any) => k));
      return {
        h: 150,
        d: (p?: any) => {
          let s: any = '';
          o.forEach((q?: any, k?: any) => {
            const on: any = q < a,
              g: any = p(1);
            s += ci(
              mix(50 + (k % 10) * 26, 50 + (q % 10) * 26, g),
              mix(30 + Math.floor(k / 10) * 28, 30 + Math.floor(q / 10) * 28, g),
              10 * p(0, k * 0.03, k * 0.03 + 0.3),
              K[on ? 2 : 5],
              on ? 1 : 0.5
            );
          });
          return (
            s +
            rc(38, 92, 258, 26, CL[5], p(2), 5) +
            rc(38, 92, ((258 * a) / N) * p(2, 0.2), 26, K[2]) +
            tt(38 + (129 * a) / N, 111, a * 5 + ' %', '#fff', 15, p(3)) +
            tt(38, 136, '0 %', K[5], 12, p(2)) +
            tt(296, 136, '100 %', K[5], 12, p(2))
          );
        },
        s: [
          [`[n:${N}] personnes`, `Un groupe de ${N} personnes. Certaines viennent <2:en bus>.`],
          [`[a:${a}:2] sur [n:${N}]`, `On les regroupe : <2:${a}> personnes viennent en bus. C'est l'effectif.`],
          [`{[a:${a}:2]|[n:${N}]} = [f:${nf(a / N)}:3←a,n]`, `On compare au groupe entier : <2:effectif> divisé par effectif total.`],
          [`[f:${nf(a / N)}:3] × 100 = [z:${a * 5} %:3←f]`, `La fréquence est <3:${nf(a / N)}>, soit <3:${a * 5} %>.`]
        ]
      };
    },
    suite_suiv: () => {
      const a: any = R(3, 6),
        r: any = R(2, 4),
        u: any = [0, 1, 2, 3].map((k?: any) => a + k * r),
        s_: any = 118 / u[3];
      return {
        h: 175,
        d: (p?: any) =>
          u
            .map((v?: any, k?: any) => {
              const q: any = k < 2 ? 1 : k === 2 ? 1 : p(3),
                X: any = 44 + k * 72,
                o: any = k === 3 ? p(3) : p(0, k * 0.25, k * 0.25 + 0.4);
              return (
                rc(X, 148 - a * s_, 44, a * s_, K[1], o, 3) +
                PTS(k, (j?: any) => rc(X, 148 - (a + (j + 1) * r) * s_, 44, r * s_, K[2], o * (p(1) > 0 || k === 3 ? 1 : 0.55), 3)) +
                tt(X + 22, 166, v, k === 3 ? K[3] : K[0], 16, o) +
                (k
                  ? arc2(
                      X - 46,
                      148 - (v - r) * s_ - 4,
                      X + 18,
                      148 - v * s_ - 4,
                      15,
                      k === 3 ? p(3) : p(1, (k - 1) * 0.4, (k - 1) * 0.4 + 0.5),
                      K[4],
                      '+ ' + r,
                      14
                    )
                  : '')
              );
            })
            .join('') + ln(30, 149, 316, 149),
        s: [
          [`[a:${u[0]}] ; [b:${u[1]}] ; [c:${u[2]}] ; …`, 'Chaque colonne est un terme de la suite.'],
          [`[a:${u[0]}] ; [b:${u[1]}] ; [c:${u[2]}] ; …`, `D'une colonne à la suivante, on ajoute toujours <4:${r}>.`],
          [`_r = [b:${u[1]}] − [a:${u[0]}] = [r:${r}:4←a,b]`, `Ce nombre s'appelle la <4:raison> : _r = ${r}. La suite est arithmétique.`],
          [`[c:${u[2]}] + [r:${r}:4] = [z:${u[3]}:3←c,r]`, `Pour le terme suivant, on ajoute encore la raison : <3:${u[3]}>.`]
        ]
      };
    },
    suite_terme: () => {
      const a: any = R(3, 9),
        r: any = R(2, 6),
        N: any = 5,
        X: any = (k?: any) => 34 + k * 68,
        z: any = a + (N - 1) * r;
      return {
        h: 130,
        d: (p?: any) =>
          ln(20, 82, 326, 82) +
          PTS(
            N,
            (k?: any) =>
              ci(X(k), 82, k ? 8 : 10, k === N - 1 ? K[3] : k ? VIO : K[1], k ? p(1, (k - 1) * 0.23, (k - 1) * 0.23 + 0.3) : 1) +
              `<text x="${X(k)}" y="108" font-size="15" font-weight="800" text-anchor="middle" fill="${k === N - 1 ? K[3] : k ? K[0] : K[1]}"><tspan font-family="STIX Two Text,serif" font-style="italic">u</tspan><tspan dy="4" font-size="10">${k + 1}</tspan></text>`
          ) +
          PTS(N - 1, (k?: any) => arc(X(k), X(k + 1), 72, 24, p(1, k * 0.23, k * 0.23 + 0.3), K[2], '+ ' + r)) +
          tt(X(0), 127, a, K[1], 15) +
          tt(X(N - 1), 127, z, K[3], 15, p(3)),
        s: [
          [`${U1} = [a:${a}:1] ; _r = [r:${r}:2]`, `On part de ${U1} = <1:${a}>. On veut ${Uk(N)}.`],
          [`de ${U1} à ${Uk(N)} : [n:${N - 1}:4] sauts`, `On compte les sauts : <4:${N - 1}>, un de moins que le rang ${N}.`],
          [`${Uk(N)} = [a:${a}:1] + [n:${N - 1}:4] × [r:${r}:2]`, `On ajoute <4:${N - 1}> fois <2:${r}> d'un seul coup.`],
          [`${Uk(N)} = [a:${a}:1] + [m:${(N - 1) * r}:2←n,r] = [z:${z}:3←a]`, `${Uk(N)} = <3:${z}>.`],
          [`${un} = [a:${U1}:1] + [n:(_n − 1):4] × [r:_r:2]`, 'La même idée marche pour tous les rangs.']
        ]
      };
    },
    suite_raison: () => {
      const a: any = R(2, 9),
        r: any = R(2, 6),
        N: any = 5,
        z: any = a + 4 * r,
        Y: any = (v?: any) => 140 - ((v - a) / (z - a)) * 100,
        X: any = (k?: any) => 44 + k * 60;
      return {
        h: 168,
        d: (p?: any) =>
          ln(24, 140, 320, 140, '#C9C6EA') +
          [0, 4]
            .map(
              (k?: any) =>
                ci(X(k), Y(a + k * r), 9 * p(0, k * 0.1), K[k ? 3 : 1]) +
                tt(X(k), 162, `_u^`, '#fff', 1) +
                tt(X(k), 162, 'rang ' + (k + 1), K[k ? 3 : 1], 13) +
                tt(X(k) + (k ? 0 : 0), Y(a + k * r) - 15, a + k * r, K[k ? 3 : 1], 17, p(0))
            )
            .join('') +
          fle(X(4) + 18, 140, X(4) + 18, Y(z), p(1), K[4]) +
          tt(X(4) + 24, 96, '+ ' + (z - a), K[4], 14, p(1, 0.5), 'start') +
          PTS(4, (k?: any) => {
            const q: any = p(2, k * 0.2, k * 0.2 + 0.4);
            return (
              seg(X(k), Y(a + k * r), X(k + 1), Y(a + k * r), lisse(q * 2), K[5], 2.5) +
              seg(X(k + 1), Y(a + k * r), X(k + 1), Y(a + (k + 1) * r), lisse(q * 2 - 1), K[2], 5) +
              tt(X(k + 1) - 12, Y(a + (k + 0.5) * r) + 5, r, K[2], 15, p(3))
            );
          }),
        s: [
          [`${U1} = [a:${a}:1] ; ${Uk(5)} = [z:${z}:3]`, 'On connaît deux termes et on cherche la raison.'],
          [`[z:${z}:3] − [a:${a}:1] = [e:${z - a}:4←z,a]`, `L'écart total est <4:${z - a}>.`],
          [`5 − 1 = [n:4:2]`, 'Du rang 1 au rang 5, il y a <2:4 marches>.'],
          [`_r = {[e:${z - a}:4]|[n:4:2]} = [r:${r}:2←e,n]`, `Les marches sont égales : chacune vaut <2:${r}>. C'est la raison.`]
        ]
      };
    },
    suite_somme: () => {
      const n: any = 10,
        X: any = (k?: any) => 22 + (k - 1) * 33,
        col: any = [1, 2, 3, 4, 0];
      return {
        h: 170,
        d: (p?: any) =>
          PTS(n, (k?: any) => tt(X(k + 1), 158, k + 1, p(1) > 0 ? K[col[Math.min(k, 9 - k)]] : K[0], 18, p(0, k * 0.06, k * 0.06 + 0.3))) +
          PTS(5, (k?: any) => {
            const q: any = p(1, k * 0.17, k * 0.17 + 0.3);
            return arc(X(k + 1), X(10 - k), 138, 114 - k * 24, q, K[col[k]]) + tt(170.5, 138 - (114 - k * 24) - 4, 11, K[col[k]], 14, lisse(q * 2 - 1));
          }),
        s: [
          ['1 + 2 + 3 + … + 10', 'On veut ajouter ces 10 nombres sans tout calculer.'],
          ['[a:1:1] + [b:10:1] = [p:11:1←a,b]', 'On relie le premier et le dernier, puis les suivants : chaque paire vaut 11.'],
          ['{10|2} = [n:5:4]', '10 nombres font <4:5 paires>.'],
          ['[n:5:4] × [p:11:1] = [z:55:3←n,p]', 'La somme vaut 5 × 11 = <3:55>.'],
          [`_S = nombre de termes × {[a:premier:1] + [b:dernier:1]|2}`, 'La formule reprend exactement la méthode des paires.']
        ]
      };
    },
    poly_image: () => {
      const a: any = R(2, 3),
        b: any = R(2, 5),
        c: any = R(1, 9),
        v: any = -R(2, 3),
        z: any = a * v * v + b * v + c;
      return {
        h: 74,
        d: (p?: any) =>
          [
            ['x²', p(1) ? nf(v * v) : '', 1],
            ['x', nf(v), 2],
            ['', c, 4]
          ]
            .map((_?: any, k?: any) => {
              const cx: any = 62 + k * 108,
                L: any = [`${a} × ${v * v} = ${a * v * v}`, `${b} × (${nf(v)}) = ${nf(b * v)}`, c + ''][k];
              return (
                rc(cx - 52, 16, 104, 42, CL[[1, 2, 4][k]], 1, 10, K[[1, 2, 4][k]]) +
                tt(cx, 43, [`${a}_x^2`, `${b}_x`, c][k], K[[1, 2, 4][k]], 18, k < 2 ? 1 - p(k + 2, 0, 0.4) : 1) +
                (k < 2 ? tt(cx, 43, L, K[[1, 2][k]], 15, p(k + 2, 0.4)) : '')
              );
            })
            .join(''),
        s: [
          [`_f(_x) = ${a}[x:_x:4]^{2} + ${b}[y:_x:4] + ${c}`, `On calcule l'image de <4:${nf(v)}>. Il y a trois morceaux à calculer.`],
          [`_f(${nf(v)}) = ${a} × [x:(${nf(v)}):4]^{2} + ${b} × [y:(${nf(v)}):4] + ${c}`, `On remplace chaque _x par <4:(${nf(v)})>, avec des parenthèses.`],
          [
            `_f(${nf(v)}) = [p:${a * v * v}:1←x] + ${b} × [y:(${nf(v)}):4] + ${c}`,
            `Le carré d'abord : (${nf(v)}) × (${nf(v)}) = <1:${v * v}>, puis ${a} × ${v * v} = <1:${a * v * v}>.`
          ],
          [`_f(${nf(v)}) = [p:${a * v * v}:1] [q:− ${-b * v}:2←y] + [c:${c}:4]`, `Deuxième morceau : ${b} × (${nf(v)}) = <2:${nf(b * v)}>.`],
          [`_f(${nf(v)}) = [z:${nf(z)}:3←p,q,c]`, `On réunit les trois morceaux : <3:${nf(z)}>.`]
        ]
      };
    },
    derivee2: () => {
      const r: any = rep_({ x0: -2, x1: 3, y0: 0, y1: 9, ux: 50, uy: 18, l: 46, h: 22 }),
        f: any = (x?: any) => x * x,
        pt: any = [1, 2, -1];
      return {
        h: 214,
        d: (p?: any, i?: any) => {
          const x: any = i < 1 ? -2 + 4.5 * p(0) : i === 1 ? mix(2.5, 1, p(1)) : i === 2 ? mix(1, 2, p(2)) : i === 3 ? mix(2, -1, p(3)) : -1,
            m: any = 2 * x,
            c: any = K[m > 0.05 ? 3 : m < -0.05 ? 4 : 0];
          return (
            r.g +
            trace(courbe(r, f, -2, 3), 1, VIO, 3) +
            tang(r, f, (z?: any) => 2 * z, x, c) +
            rc(28, 24, 108, 30, '#fff', 1, 8, c) +
            tt(82, 44, `pente : ${nf(rnd(m, 1))}`, c, 15)
          );
        },
        s: [
          ['_f(_x) = _x^{2}', "La droite qui touche la courbe s'appelle la tangente. Sa pente change quand le point avance."],
          ['_x = [x:1:1] → pente [m:2:3]', "Au point d'abscisse 1, la pente est <3:2>."],
          ['_x = [x:2:1] → pente [m:4:3]', "Au point d'abscisse 2, la pente est <3:4>."],
          ['_x = [x:−1:1] → pente [m:−2:4]', "Au point d'abscisse −1, la courbe descend : la pente est <4:−2>."],
          ['_f′(_x) = [d:2:2] × [x:_x:1]', 'La pente est toujours le <2:double> de _x. La dérivée de _x^{2} est 2_x.']
        ]
      };
    },
    extremum: () => {
      const r: any = rep_({ x0: 0, x1: 6, y0: 0, y1: 9, ux: 44, uy: 17, l: 34, h: 22 }),
        f: any = (x?: any) => -x * x + 6 * x;
      return {
        h: 206,
        d: (p?: any, i?: any) => {
          const x: any = i === 0 ? 0.3 + 2.2 * p(0) : i === 1 ? mix(2.5, 3, p(1)) : i === 2 ? mix(3, 5.6, p(2)) : 3,
            m: any = 6 - 2 * x,
            c: any = K[m > 0.05 ? 3 : m < -0.05 ? 4 : 2];
          return (
            r.g +
            trace(courbe(r, f, 0, 3), 1, p(0) ? K[3] : VIO, 4) +
            trace(courbe(r, f, 3, 6), 1, p(2) > 0.3 ? K[4] : VIO, 4) +
            tang(r, f, (z?: any) => 6 - 2 * z, x, c, 0.9) +
            tt(80, 92, '+', K[3], 34, p(0, 0.5)) +
            tt(268, 92, '−', K[4], 34, p(2, 0.5)) +
            tt(r.X(3) + 14, r.Y(9) + 26, '0', K[2], 22, p(1, 0.6)) +
            (p(3) ? `<g>${seg(r.X(3), r.Y(9), r.X(3), r.Y(0), p(3), K[2], 3, '6 5')}</g>` : '')
          );
        },
        s: [
          ['_f′(_x) > 0', 'La courbe monte : la pente est <3:positive>.'],
          ['_f′(_x) = [z:0:2]', 'Au sommet, la tangente est horizontale : la pente vaut <2:0>.'],
          ['_f′(_x) < 0', 'Ensuite la courbe descend : la pente est <4:négative>.'],
          ['_f′(_x) = −2_x + 6 = [z:0:2] → _x = [x:3:3←z]', 'Pour trouver le sommet par le calcul, on cherche où la dérivée est nulle.'],
          ['_f([x:3:3]) = −9 + 18 = [y:9:3←x]', 'Le maximum est <3:9>, atteint pour _x = <3:3>.']
        ]
      };
    },
    evol_succ: () => {
      const h: any = (v?: any) => v * 0.95;
      return {
        h: 170,
        d: (p?: any) =>
          ln(20, 146, 320, 146) +
          rc(40, 146 - h(100), 54, h(100), K[1], p(0), 4) +
          tt(67, 164, '100 €', K[1], 15, p(0)) +
          rc(142, 146 - h(100), 54, h(100), K[1], 0.4 * p(1), 4) +
          rc(142, 146 - h(110), 54, h(10), K[3], p(1, 0.3), 2) +
          tt(169, 164, '110 €', K[0], 15, p(1)) +
          rc(244, 146 - h(110), 54, h(11), K[4], 0.5 * p(2, 0.3), 2) +
          rc(244, 146 - h(99), 54, h(99), K[1], 0.7 * p(2), 4) +
          tt(271, 164, '99 €', K[2], 15, p(2, 0.4)) +
          arc(72, 164, 34, 10, p(1), K[3], '× 1,1', 14) +
          arc(174, 266, 34, 10, p(2), K[4], '× 0,9', 14) +
          seg(30, 146 - h(100), 310, 146 - h(100), p(3), K[2], 2, '6 5'),
        s: [
          ['[a:100:1] €', 'Un prix de 100 € augmente de 10 %, puis baisse de 10 %.'],
          ['[a:100:1] × [h:1,1:3] = [b:110←a,h]', 'La hausse de <3:10 %> se calcule sur 100 € : <3:+ 10 €>.'],
          ['[b:110] × [k:0,9:4] = [c:99:2←b,k]', 'La baisse de <4:10 %> se calcule sur 110 € : <4:− 11 €>.'],
          ['[c:99:2] < 100', 'On ne revient pas au prix de départ.'],
          ['[h:1,1:3] × [k:0,9:4] = [z:0,99:2←h,k]', 'On multiplie les coefficients : 0,99 = 1 − 0,01, soit une baisse de <2:1 %>.']
        ]
      };
    },
    proba_union: () => ({
      h: 160,
      d: (p?: any) =>
        ci(130, 80, 62, K[1], 0.55 * p(0)) +
        ci(210, 80, 62, K[2], 0.55 * p(1)) +
        (p(2)
          ? `<path d="M170 32.6 A62 62 0 0 1 170 127.4 A62 62 0 0 1 170 32.6" fill="${p(3) > 0.5 ? 'none' : K[4]}" opacity="${p(2)}" stroke="${K[4]}" stroke-width="3"/>`
          : '') +
        tt(102, 86, '8', '#fff', 22, p(0)) +
        tt(170, 86, '4', p(2) && p(3) < 0.5 ? '#fff' : K[4], 22, p(0)) +
        tt(238, 86, '6', '#fff', 22, p(1)) +
        tt(66, 30, 'A', K[1], 20, p(0)) +
        tt(276, 30, 'B', K[2], 20, p(1)) +
        (p(3)
          ? `<path d="M170 32.6 A62 62 0 1 0 170 127.4 A62 62 0 1 0 170 32.6" fill="none" stroke="${K[3]}" stroke-width="5" stroke-dasharray="${620 * p(3)} 620"/>`
          : ''),
      s: [
        ['A : 8 + 4 = [a:12:1]', 'Dans un groupe de 30 personnes, <1:12> font du foot.'],
        ['[a:12:1] + [b:10:2]', '<2:10> personnes font du basket.'],
        ['[a:12:1] + [b:10:2] − [c:4:4]', 'Les <4:4> personnes qui font les deux ont été comptées deux fois. On les enlève une fois.'],
        ['[a:12:1] + [b:10:2] − [c:4:4] = [z:18:3←a,b,c]', '<3:18> personnes font au moins un des deux sports.'],
        ['P(A ∪ B) = [a:P(A):1] + [b:P(B):2] − [c:P(A ∩ B):4]', 'La formule des probabilités suit la même idée.']
      ]
    }),
    point_moyen: () => {
      const r: any = rep_({ x0: 0, x1: 8, y0: 0, y1: 9, ux: 34, uy: 18, l: 34, h: 22 });
      return {
        h: 214,
        d: (p?: any) =>
          r.g +
          nuage
            .map(
              ([x, y]: any, k?: any) =>
                ci(r.X(x), r.Y(y), 7 * p(0, k * 0.15, k * 0.15 + 0.3), VIO) +
                ci(r.X(x), mix(r.Y(y), r.Y(0), p(1, 0, 0.5)), 5, K[1], p(1, 0, 0.1)) +
                (p(1) > 0.5 ? ci(mix(r.X(x), r.X(4), p(1, 0.6)), r.Y(0), 5, K[1]) : '') +
                ci(mix(r.X(x), r.X(0), p(2, 0, 0.5)), mix(r.Y(y), r.Y(5), p(2, 0.6)), 5, K[2], p(2, 0, 0.1))
            )
            .join('') +
          seg(r.X(4), r.Y(0), r.X(4), r.Y(5), p(3), K[1], 3, '6 5') +
          seg(r.X(0), r.Y(5), r.X(4), r.Y(5), p(3), K[2], 3, '6 5') +
          ci(r.X(4), r.Y(5), 10 * p(3, 0.6), K[3]) +
          tt(r.X(4) + 18, r.Y(5) + 20, 'G', K[3], 20, p(3, 0.6)),
        s: [
          ['', 'Un nuage de 4 points. On cherche son centre.'],
          ['{1 + 3 + 5 + 7|4} = [x:4:1]', "On fait descendre les points sur l'axe horizontal, puis on calcule la moyenne des <1:abscisses>."],
          ['{2 + 5 + 5 + 8|4} = [y:5:2]', "On envoie les points sur l'axe vertical : moyenne des <2:ordonnées>."],
          ['G([x:4:1] ; [y:5:2])', 'Les deux moyennes donnent le <3:point moyen G>.']
        ]
      };
    },
    trigo: () => {
      const A: any = [70, 26],
        B: any = [70, 146],
        C: any = [262, 146];
      return {
        h: 180,
        d: (p?: any) =>
          poly_([A, B, C], '#F7F6FF', INK) +
          `<path d="M70 132 h14 v14" fill="none" stroke="${INK}" stroke-width="2.5"/>` +
          `<path d="M226 146 A36 36 0 0 1 ${262 - 36 * Math.cos(0.559)} ${146 - 36 * Math.sin(0.559)}" fill="none" stroke="${VIO}" stroke-width="4"/>` +
          tt(212, 138, 'α', VIO, 18) +
          seg(...A, ...C, p(0), K[4], 7) +
          seg(...B, ...C, p(1), K[1], 7) +
          seg(...B, ...A, p(2), K[2], 7) +
          tt(190, 72, 'hypoténuse', K[4], 15, p(0, 0.5)) +
          tt(166, 168, 'adjacent', K[1], 15, p(1, 0.5)) +
          tt(62, 90, 'opposé', K[2], 15, p(2, 0.5), 'end') +
          tt(58, 20, 'A', K[0], 15) +
          tt(56, 160, 'B', K[0], 15) +
          tt(278, 152, 'C', K[0], 15),
        s: [
          ['', "Le côté en face de l'angle droit est l'<4:hypoténuse> : c'est le plus long."],
          ['', "On se place à l'angle α. Le côté qui le touche est le côté <1:adjacent>."],
          ['', 'Le côté en face de α est le côté <2:opposé>.'],
          ['cos α = {[a:adj:1]|[h:hyp:4]}', 'Le cosinus relie le bleu et le rose.'],
          ['sin α = {[o:opp:2]|[h:hyp:4]}', "Le sinus relie l'orange et le rose."],
          ['tan α = {[o:opp:2]|[a:adj:1]}', "La tangente relie l'orange et le bleu. On choisit la formule selon les deux côtés utiles."]
        ]
      };
    },
    vecteurs: () => {
      const xa: any = R(1, 2),
        ya: any = R(1, 2),
        dx: any = R(3, 5),
        dy: any = R(2, 4),
        r: any = rep_({ x0: 0, x1: 8, y0: 0, y1: 7, u: 24, ux: 34, l: 34, h: 22 }),
        P: any = (x?: any, y?: any) => [r.X(x), r.Y(y)],
        xb: any = xa + dx,
        yb: any = ya + dy;
      return {
        h: 214,
        d: (p?: any) =>
          r.g +
          ci(...P(xa, ya), 7, VIO) +
          ci(...P(xb, yb), 7, VIO) +
          tt(r.X(xa) - 12, r.Y(ya) - 6, 'A', VIO, 17) +
          tt(r.X(xb) + 13, r.Y(yb) - 6, 'B', VIO, 17) +
          fle(...P(xa, ya), ...P(xb, ya), p(1), K[1], 5) +
          fle(...P(xb, ya), ...P(xb, yb), p(2), K[2], 5) +
          tt(r.X(xa + dx / 2), r.Y(ya) + 19, '+ ' + dx, K[1], 16, p(1, 0.5)) +
          tt(r.X(xb) + 8, r.Y(ya + dy / 2) + 5, '+ ' + dy, K[2], 16, p(2, 0.5), 'start') +
          fle(...P(xa, ya), ...P(xb, yb), p(3), K[3], 5),
        s: [
          [`A(${xa} ; ${ya}) et B(${xb} ; ${yb})`, 'Un vecteur décrit le déplacement de A vers B.'],
          [`${xb} − ${xa} = [x:${dx}:1]`, `Horizontalement, on avance de <1:${dx}>.`],
          [`${yb} − ${ya} = [y:${dy}:2]`, `Verticalement, on monte de <2:${dy}>.`],
          [`<span class="vec">AB</span> ([x:${dx}:1] ; [y:${dy}:2])`, 'Les deux déplacements donnent les coordonnées : toujours <3:arrivée − départ>.']
        ]
      };
    },
    geo_reco: () => {
      const u: any = [2, 4, 6, 8],
        v: any = [2, 4, 8, 16],
        X: any = (k?: any) => 40 + k * 84;
      return {
        h: 150,
        d: (p?: any) =>
          u
            .map(
              (n?: any, k?: any) =>
                tt(X(k), 52, n, K[1], 24, p(0, k * 0.15, k * 0.15 + 0.3)) +
                tt(X(k), 126, v[k], K[2], 24, p(0, 0.2 + k * 0.15, 0.5 + k * 0.15)) +
                (k
                  ? arc(X(k - 1) + 8, X(k) - 8, 30, 8, p(1, (k - 1) * 0.25, (k - 1) * 0.25 + 0.4), K[1], '+ 2', 15) +
                    arc(X(k - 1) + 8, X(k) - 8, 103, 8, p(2, (k - 1) * 0.25, (k - 1) * 0.25 + 0.4), K[2], '× 2', 15)
                  : '')
            )
            .join(''),
        s: [
          ['', 'Deux suites commencent de la même façon. Sont-elles de même nature ?'],
          ['4 − 2 = [r:2:1] ; 6 − 4 = [s:2:1]', 'Première suite : on ajoute toujours <1:2>. Elle est <1:arithmétique>.'],
          ['{4|2} = [q:2:2] ; {8|4} = [t:2:2]', 'Deuxième suite : on multiplie toujours par <2:2>. Elle est <2:géométrique>.'],
          ['écarts → [r:+:1] &nbsp; quotients → [q:×:2]', 'On teste les écarts, puis les quotients : ceux qui sont égaux donnent la nature.']
        ]
      };
    },
    geo_suiv: () => {
      const T: any = [1, 2, 4, 8, 16],
        X: any = (k?: any) => 26 + k * 72;
      return {
        h: 160,
        d: (p?: any) =>
          T.map((n?: any, k?: any) => {
            const o: any = k < 3 ? p(0, k * 0.25, k * 0.25 + 0.4) : k === 3 ? p(2) : p(3),
              c: any = Math.ceil(Math.sqrt(n)),
              g: any = k >= 3 ? (k === 3 ? p(2) : p(3)) : 1;
            return (
              PTS(n, (j?: any) =>
                ci(
                  X(k) + ((j % c) - (c - 1) / 2) * 13,
                  88 + (Math.floor(j / c) - (Math.ceil(n / c) - 1) / 2) * 13,
                  5.6 * (j < n / 2 ? 1 : lisse(g * 2 - 1)),
                  j < n / 2 || k < 1 ? K[1] : K[2],
                  o
                )
              ) +
              tt(X(k), 142, n, k > 2 ? K[3] : K[0], 17, o) +
              (k ? arc(X(k - 1), X(k), 48, 12, k < 3 ? p(1, (k - 1) * 0.4, (k - 1) * 0.4 + 0.5) : o, K[4], '× 2', 14) : '')
            );
          }).join(''),
        s: [
          ['1 ; 2 ; 4 ; …', 'Chaque groupe est un terme de la suite.'],
          ['{2|1} = [q:2:4] ; {4|2} = [r:2:4]', "On divise un terme par le précédent : le quotient est toujours <4:2>. C'est la raison _q."],
          ['4 × [q:2:4] = [z:8:3←q]', 'Le terme suivant est le double : <3:8>.'],
          ['8 × [q:2:4] = [z:16:3←q]', 'On multiplie encore par la raison : <3:16>.']
        ]
      };
    },
    geo_terme: () => {
      const a: any = R(2, 5),
        q: any = 2,
        X: any = (k?: any) => 34 + k * 68,
        z: any = a * 16;
      return {
        h: 130,
        d: (p?: any) =>
          ln(20, 82, 326, 82) +
          PTS(
            5,
            (k?: any) =>
              ci(X(k), 82, k ? 8 : 10, k === 4 ? K[3] : k ? VIO : K[1], k ? p(1, (k - 1) * 0.23, (k - 1) * 0.23 + 0.3) : 1) +
              tt(X(k), 110, 'rang ' + (k + 1), k === 4 ? K[3] : K[0], 12)
          ) +
          PTS(4, (k?: any) => arc(X(k), X(k + 1), 72, 24, p(1, k * 0.23, k * 0.23 + 0.3), K[2], '× ' + q)) +
          tt(X(0), 127, a, K[1], 15) +
          tt(X(4), 127, z, K[3], 15, p(3)),
        s: [
          [`${U1} = [a:${a}:1] ; _q = [q:2:2]`, `On part de <1:${a}>. On veut le 5e terme.`],
          ['[n:4:4] multiplications', 'Du rang 1 au rang 5, on multiplie <4:4 fois>, un de moins que le rang.'],
          [`${Uk(5)} = [a:${a}:1] × [q:2:2]^{[n:4:4]}`, "Multiplier 4 fois par 2, c'est multiplier par 2^{4}."],
          [`${Uk(5)} = [a:${a}:1] × [m:16:2←q,n] = [z:${z}:3←a]`, `2^{4} = 16, puis ${a} × 16 = <3:${z}>.`],
          [`${un} = [a:${U1}:1] × [q:_q:2]^{[n:_n − 1:4]}`, 'La même idée marche pour tous les rangs.']
        ]
      };
    },
    expo: () => {
      const r: any = rep_({ x0: -2, x1: 3, y0: 0, y1: 8, ux: 50, uy: 20, l: 46, h: 22 }),
        f: any = (x?: any) => 2 ** x,
        g: any = (x?: any) => 0.5 ** x,
        pts: any = (h?: any, q?: any, c?: any, L?: any) => L.map((x?: any, k?: any) => ci(r.X(x), r.Y(h(x)), 6.5 * lisse(q * L.length - k), c)).join('');
      return {
        h: 214,
        d: (p?: any) =>
          r.g +
          pts(f, p(0), K[3], [0, 1, 2, 3]) +
          trace(courbe(r, f, -2, 3), p(1), K[3]) +
          pts(g, p(2, 0, 0.5), K[4], [-2, -1, 0, 1, 2, 3]) +
          trace(courbe(r, g, -2, 3), p(2, 0.3), K[4]) +
          ci(r.X(0), r.Y(1), 9 * p(3), K[2]) +
          tt(r.X(2) - 8, r.Y(5), '2^x', '#fff', 1),
        s: [
          ['[a:2:3]^{_x} : 1 ; 2 ; 4 ; 8', 'On calcule 2^{0}, 2^{1}, 2^{2} et 2^{3} : on <3:double> à chaque pas.'],
          ['base [a:2:3] > 1', 'La base est plus grande que 1 : la courbe <3:monte>, de plus en plus vite.'],
          ['base [b:0,5:4] < 1', 'Avec 0,5, on prend la <4:moitié> à chaque pas : la courbe <4:descend>.'],
          ['[a:2:3]^{0} = [z:1:2] et [b:0,5:4]^{0} = [w:1:2]', "Les deux courbes passent par le même point : l'image de 0 est toujours <2:1>."]
        ]
      };
    },
    logdec: () => {
      const X: any = (k?: any) => 40 + k * 86,
        T: any = ['1', '10', '100', '1 000'];
      return {
        h: 122,
        d: (p?: any) =>
          T.map(
            (t?: any, k?: any) =>
              rc(X(k) - 34, 14, 68, 34, CL[1], p(0, k * 0.2, k * 0.2 + 0.3), 8, K[1]) +
              tt(X(k), 37, t, K[1], 16, p(0, k * 0.2, k * 0.2 + 0.3)) +
              fle(X(k), 52, X(k), 78, p(1, k * 0.2, k * 0.2 + 0.3), K[4]) +
              ci(X(k), 96, 16 * p(1, k * 0.2, k * 0.2 + 0.3), K[2]) +
              tt(X(k), 102, k, '#fff', 17, p(1, k * 0.2 + 0.2, k * 0.2 + 0.4)) +
              (k ? arc(X(k - 1) + 10, X(k) - 10, 10, 1, 0, K[0]) : '')
          ).join('') + tt(4, 70, '', K[0]),
        s: [
          ['10^{[n:3:2]} = [a:1 000:1]', 'Voici des puissances de 10.'],
          ['log([a:1 000:1]) = [n:3:2]', "Le logarithme donne l'<2:exposant> : combien de fois multiplie-t-on par 10 ?"],
          ['5^{[x:_x:4]} = 200', "Pour résoudre cette équation, l'inconnue est coincée en exposant."],
          ['log(5^{[x:_x:4]}) = log(200)', 'On prend le logarithme des deux côtés.'],
          ['[x:_x:4] × log(5) = log(200)', "L'exposant <4:_x> descend devant le logarithme."],
          ['[x:_x:4] = {log(200)|log(5)} ≈ [z:3,29:3]', 'On divise par log(5) : _x ≈ <3:3,29>.']
        ]
      };
    },
    derivee3: () => {
      const r: any = rep_({ x0: -2, x1: 2, y0: -8, y1: 8, sy: 2, ux: 56, uy: 20, l: 56, h: 22 }),
        f: any = (x?: any) => x ** 3;
      return {
        h: 206,
        d: (p?: any, i?: any, t?: any) => {
          const x: any = i < 1 ? -1.8 + 3.6 * p(0) : 1.8 - 3.2 * p(3) * (i === 3 ? 1 : i > 3 ? 1 : 0),
            m: any = 3 * x * x;
          return r.g + trace(courbe(r, f, -2, 2), 1, VIO, 3) + tang(r, f, (z?: any) => 3 * z * z, x, K[m > 0.1 ? 3 : 2], 0.7);
        },
        s: [
          ['_f(_x) = _x^{3}', 'La tangente suit la courbe : sa pente change à chaque instant.'],
          ['([x:_x:1]^{[n:3:2]})′ = ?', "Pour calculer la dérivée, on regarde l'<2:exposant>."],
          ['([x:_x:1]^{3})′ = [n:3:2][x:_x:1]^{[m:2:4←n]}', "L'exposant <2:3> passe devant, et il reste un exposant de moins : <4:2>."],
          ['[k:4:3]_x^{3} → [k2:4:3←k] × 3_x^{2} = [z:12_x^{2}:3]', 'Un nombre placé devant reste en facteur.'],
          ['(_x^{3} + 5_x + 7)′ = [a:3_x^{2}:1] + [b:5:2] + [c:0:4]', 'On dérive chaque terme : 5_x donne <2:5> et 7 donne <4:0>.']
        ]
      };
    },
    arbre: () => {
      const L: any = (x1?: any, y1?: any, x2?: any, y2?: any, q?: any, c?: any, lab?: any, dy?: any) =>
          seg(x1, y1, x2, y2, q, c, 4) +
          (q > 0.5 ? rc((x1 + x2) / 2 - 17, (y1 + y2) / 2 - 11 + dy, 34, 21, '#fff', 1, 5) + tt((x1 + x2) / 2, (y1 + y2) / 2 + 5 + dy, lab, c, 14) : ''),
        N: any = (x?: any, y?: any, t?: any, c?: any, o?: any) => ci(x, y, 15, c, o) + tt(x, y + 5, t, '#fff', 15, o);
      return {
        h: 196,
        d: (p?: any) => {
          const c1: any = p(2) ? K[1] : INK,
            c2: any = p(3) ? K[2] : INK;
          return (
            L(24, 98, 132, 48, p(0), c1, '0,4', 0) +
            L(24, 98, 132, 148, p(0), c2, '0,6', 0) +
            L(146, 48, 252, 22, p(1), c1, '0,5', 0) +
            L(146, 48, 252, 72, p(1), '#B9B6CF', '0,5', 0) +
            L(146, 148, 252, 122, p(1), c2, '0,2', 0) +
            L(146, 148, 252, 172, p(1), '#B9B6CF', '0,8', 0) +
            N(140, 48, 'A', c1, p(0, 0.6)) +
            ci(140, 148, 15, c2, p(0, 0.6)) +
            tt(140, 153, 'A', '#fff', 15, p(0, 0.6)) +
            op(p(0, 0.6), ln(134, 139, 146, 139, '#fff', 1.8)) +
            N(262, 22, 'B', c1, p(1, 0.6)) +
            N(262, 122, 'B', c2, p(1, 0.6)) +
            ci(262, 72, 11, '#B9B6CF', p(1, 0.6)) +
            ci(262, 172, 11, '#B9B6CF', p(1, 0.6)) +
            tt(284, 28, '0,20', K[1], 16, p(2, 0.6), 'start') +
            tt(284, 128, '0,12', K[2], 16, p(3, 0.6), 'start')
          );
        },
        s: [
          ['0,4 + 0,6 = 1', 'Les branches qui partent du même point ont pour somme 1.'],
          ['', 'De chaque point partent de nouvelles branches, avec leurs probabilités.'],
          ['[a:0,4:1] × [b:0,5:1] = [p:0,20:1←a,b]', 'Le long du chemin <1:bleu>, on multiplie.'],
          ['[c:0,6:2] × [d:0,2:2] = [q:0,12:2←c,d]', 'Un second chemin mène à B, en <2:orange>. On multiplie aussi.'],
          ['P(B) = [p:0,20:1] + [q:0,12:2] = [z:0,32:3←p,q]', 'On ajoute les chemins qui mènent à B : P(B) = <3:0,32>.']
        ]
      };
    },
    interets: () => {
      const C_: any = [1000, 1100, 1210, 1331],
        h: any = (v?: any) => 88 + (v - 1000) * 0.12;
      return {
        h: 180,
        d: (p?: any) =>
          ln(16, 152, 326, 152) +
          C_.map((c?: any, k?: any) => {
            const X: any = 28 + k * 76,
              q: any = k ? p(k === 3 ? 2 : k - 1 ? 1 : 0, k === 3 ? 0 : 0) : 1,
              o: any = k === 0 ? 1 : k === 1 ? p(0) : k === 2 ? p(1) : p(2);
            return (
              rc(X, 152 - h(k ? C_[k - 1] : c), 50, h(k ? C_[k - 1] : c), K[1], o, 3) +
              (k
                ? rc(X, 152 - h(c), 50, h(c) - h(C_[k - 1]), K[2], lisse(o * 2 - 1), 2) +
                  tt(X + 25, 152 - h(c) - 7, '+ ' + (c - C_[k - 1]), K[2], 14, lisse(o * 2 - 1))
                : '') +
              tt(X + 25, 170, nf(c), K[0], 14, o)
            );
          }).join(''),
        s: [
          ['[a:1 000:1] × 10 % = [i:100:2]', '1 000 € à 10 % par an. La première année rapporte <2:100 €>, ajoutés au capital.'],
          ['[a:1 100:1] × 10 % = [i:110:2]', 'La deuxième année, on calcule sur 1 100 € : <2:110 €>.'],
          ['[a:1 210:1] × 10 % = [i:121:2]', 'Les intérêts grandissent chaque année : <2:121 €>.'],
          ['1 000 × [q:1,1:4] × [r:1,1:4] × [s:1,1:4]', 'Chaque année, le capital est multiplié par <4:1,1>.'],
          ['1 000 × [q:1,1:4]^{[n:3:2]} = [z:1 331:3←q,n]', "Après <2:3 ans> : <3:1 331 €>. C'est une suite géométrique."]
        ]
      };
    },
    ajustement: () => {
      const r: any = rep_({ x0: 0, x1: 7, y0: 0, y1: 80, sy: 10, ux: 38, uy: 20, l: 38, h: 22 }),
        P: any = [
          [1, 22],
          [2, 28],
          [3, 41],
          [4, 49],
          [5, 61]
        ],
        D: any = (a?: any, m?: any) => ln(r.X(0), r.Y(m - 3 * a), r.X(6.8), r.Y(m + 3.8 * a), K[3], 4);
      return {
        h: 212,
        d: (p?: any, i?: any, t?: any) =>
          r.g +
          P.map(([x, y]: any, k?: any) => ci(r.X(x), r.Y(y), 6.5 * p(0, k * 0.15, k * 0.15 + 0.3), VIO)).join('') +
          (p(1) ? D(10 + (i === 1 ? 9 * Math.cos(t * 9) * (1 - t) : 0), 40) : '') +
          seg(r.X(6), r.Y(0), r.X(6), r.Y(70), p(2, 0, 0.5), K[2], 3.5, '7 5') +
          seg(r.X(6), r.Y(70), r.X(0), r.Y(70), p(2, 0.5), K[4], 3.5, '7 5') +
          ci(r.X(6), r.Y(70), 7 * p(2, 0.4), K[2]),
        s: [
          ['', 'Les points sont presque alignés.'],
          ['_y = 10_x + 10', 'On cherche la droite qui passe au plus près de tous les points.'],
          ['_x = [x:6:2] → _y ≈ [y:70:4]', "Pour prévoir, on part de <2:6>, on monte jusqu'à la droite et on lit <4:70>."],
          ['_y = 10 × [x:6:2] + 10 = [y:70:4←x]', "Le calcul avec l'équation donne la même estimation."]
        ]
      };
    }
  });
})();
