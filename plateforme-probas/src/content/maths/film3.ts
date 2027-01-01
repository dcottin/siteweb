/* Contenu migré depuis Maths en série (src/film3.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { FI, rc, K, tt, CL, dro, seg, ci, arc, mix, tete, sect, rep_, fle, op, poly_ } from './film';
import { pick, R, nf, rnd, FR } from './content';
import { PTS } from './film1';
import { ln, INK, VIO } from './figures';
/* ===== Explications animées : automatismes du brevet ===== */
(() => {
  const PAIR: any = {
    b_calcdec: 'decimaux',
    b_fraccomp: 'frac_simpl',
    b_fraccalc: 'frac_add',
    b_fracde: 'frac_quant',
    b_simpl: 'reduire',
    b_valeur: 'substitution',
    b_devfact: 'developper',
    b_equa: 'equations',
    b_pyth: 'pythagore',
    b_conv: 'conversions',
    b_aires: 'aires',
    b_volumes: 'volumes',
    b_proba: 'probas',
    b_freq: 'frequence',
    b_moy: 'moyenne',
    b_med: 'mediane',
    b_prop: 'propor',
    b_evol: 'pourcent'
  };
  for (const k in PAIR) FI[k] = FI[PAIR[k]];
  const rad: any = Math.PI / 180,
    pol: any = (x?: any, y?: any, r?: any, a?: any) => [x + r * Math.cos(a * rad), y - r * Math.sin(a * rad)];
  Object.assign(FI, {
    b_fracdec: () => {
      const b: any = pick([4, 5]),
        a: any = b === 4 ? 3 : R(2, 4),
        u: any = 1 / b;
      return {
        h: 120,
        d: (p?: any) =>
          rc(20, 30, 300, 42, K[1], 1 - p(1, 0, 0.4), 4) +
          tt(170, 57, '1', '#fff', 20, 1 - p(1, 0, 0.4)) +
          PTS(
            b,
            (k?: any) =>
              rc(20 + (k * 300) / b, 30, 300 / b, 42, k < a && p(2) > k / a ? K[2] : K[1], p(1), 4) +
              tt(20 + ((k + 0.5) * 300) / b, 57, nf(u), '#fff', 15, p(1, 0.5))
          ) +
          PTS(
            b + 1,
            (k?: any) =>
              ln(20 + (k * 300) / b, 78, 20 + (k * 300) / b, 86, INK, 2) +
              tt(20 + (k * 300) / b, 103, nf(rnd(k * u, 2)), k === a && p(2) > 0.8 ? K[2] : K[0], 14, p(1, 0.5))
          ),
        s: [
          [`{[a:${a}:2]|[b:${b}:1]}`, `La bande entière vaut 1. On veut en prendre les ${FR(a, b)}.`],
          [`{1|[b:${b}:1]} = [u:${nf(u)}:1←b]`, `On partage 1 en ${b} : chaque part vaut <1:${nf(u)}>.`],
          [`[a:${a}:2] × [u:${nf(u)}:1] = [z:${nf(a * u)}:3←a,u]`, `On prend <2:${a} parts>.`],
          [`{${a}|${b}} = [z:${nf(a * u)}:3]`, 'La fraction et le nombre décimal désignent le même endroit sur la bande.']
        ]
      };
    },
    b_ecritures: () => {
      const [a, b]: any = pick([
          [3, 5],
          [1, 4],
          [7, 10],
          [2, 5]
        ]),
        n: any = (a * 100) / b;
      return {
        h: 176,
        d: (p?: any) => {
          const S: any = 14.6;
          let s: any = '';
          for (let k: any = 0; k < 100; k++) {
            const c: any = Math.floor(k / 10),
              l: any = k % 10,
              r: any = b === 4 ? c * 10 + l < n : k < n;
            s += rc(97 + c * S, 14 + l * S, S, S, r && p(0) > k / 110 ? K[2] : CL[1], 1, 0, p(1) > 0.3 ? '#fff' : r && p(0) > k / 110 ? K[2] : CL[1]);
          }
          return s;
        },
        s: [
          [`{[a:${a}:2]|[b:${b}]}`, `On colorie les ${FR(a, b)} d'un grand carré.`],
          [`{[a:${a}:2]|[b:${b}]} = {[n:${n}:2←a]|[c:100←b]}`, `On coupe le carré en 100 petites cases : <2:${n}> sont coloriées.`],
          [`{[n:${n}:2]|[c:100]} = [z:${n} %:3←n,c]`, `« Pour cent » veut dire « sur 100 » : <3:${n} %>.`],
          [`[z:${n} %:3] = [d:${nf(n / 100)}:1←z]`, `${n} centièmes s'écrivent aussi <1:${nf(n / 100)}>.`]
        ]
      };
    },
    b_compdec: () => {
      const D: any = dro(3, 4, 1, 60, 26, 312),
        G: any = (p?: any) => {
          const X: any = (v?: any) => 26 + (v - 3) * 286;
          let s: any = '';
          for (let k: any = 1; k < 10; k++)
            s += seg(X(3 + k / 10), 52, X(3 + k / 10), 68, p(1), INK, 2) + tt(X(3 + k / 10), 84, nf(rnd(3 + k / 10, 1)), K[0], 11, p(1));
          return (
            s +
            ci(X(3.7), 60, 7 * p(2), K[1]) +
            tt(X(3.7) + 4, 40, '3,7', K[1], 17, p(2)) +
            ci(X(3.65), 60, 7 * p(3), K[2]) +
            tt(X(3.65) - 14, 112, '3,65', K[2], 17, p(3))
          );
        };
      return {
        h: 124,
        d: (p?: any) => D.g + G(p),
        s: [
          ['[a:3,7:1] et [b:3,65:2]', 'Lequel est le plus grand ? Les deux commencent par 3.'],
          ['[a:3,7:1] et [b:3,65:2]', "On coupe l'intervalle de 3 à 4 en dixièmes."],
          ['[a:3,7:1][o:0:4] et [b:3,65:2]', "<1:3,7>, c'est 3 et 7 dixièmes : 3,7<4:0>."],
          ['3,[c:70:1] > 3,[d:65:2]', '<2:3,65> tombe entre 3,6 et 3,7. On compare <1:70> et <2:65> centièmes.'],
          ['3,7 > 3,65 mais −3,7 < −3,65', "Avec des nombres négatifs, l'ordre s'inverse."]
        ]
      };
    },
    b_scien: () => {
      const [a, b]: any = [R(2, 9), R(1, 9)],
        n: any = 4,
        X: any = (k?: any) => 70 + k * 44;
      return {
        h: 120,
        d: (p?: any) =>
          [a, b, 0, 0, 0].map((c?: any, k?: any) => rc(X(k) - 19, 44, 38, 44, k ? CL[5] : CL[1], 1, 6) + tt(X(k), 75, c, k < 2 ? K[1] : K[0], 27)).join('') +
          PTS(n, (k?: any) => arc(X(n - k) + 22, X(n - k - 1) + 22, 40, 16, p(1, k / n, (k + 1) / n), K[2], String(k + 1), 14)) +
          tt(mix(X(4), X(0), p(1)) + 22, 88, ',', K[4], 38),
        s: [
          [`[N:${a}${b} 000:1]`, 'La <4:virgule> est cachée à la fin du nombre entier.'],
          [`[N:${a},${b}:1] × …`, "On la déplace jusqu'à garder un seul chiffre non nul devant elle. On compte les <2:rangs>."],
          [`[N:${a},${b}:1] × 10^{[e:4:2]}`, `Elle a avancé de <2:4 rangs> : l'exposant est <2:4>.`],
          [`0,000${a}${b} = ${a},${b} × 10^{[e:−4:4]}`, "Pour un nombre plus petit que 1, on compte dans l'autre sens : l'exposant est <4:négatif>."]
        ]
      };
    },
    b_carres: () => {
      const n: any = R(5, 8),
        u: any = 17;
      return {
        h: 166,
        d: (p?: any) => {
          let s: any = '';
          for (let l: any = 0; l < n; l++)
            for (let c: any = 0; c < n; c++) {
              const m: any = Math.max(l, c);
              s += rc(170 - (n * u) / 2 + c * u, 14 + l * u, u, u, K[m % 2 ? 2 : 1], p(0, (m / n) * 0.8, (m / n) * 0.8 + 0.2), 1);
            }
          return (
            s + tt(170, 14 + n * u + 14 > 164 ? 164 : 14 + n * u + 14, n, K[1], 14, p(1)) + tt(170 - (n * u) / 2 - 14, 18 + (n * u) / 2, n, K[1], 16, p(1))
          );
        },
        s: [
          ['1 ; 4 ; 9 ; 16 ; 25…', 'On agrandit un carré, rangée après rangée.'],
          [`[a:${n}:1] × [b:${n}:1]`, `Ce carré a <1:${n}> rangées de <1:${n}> cases.`],
          [`[a:${n}:1]^{2} = [z:${n * n}:3←a,b]`, `${n} au carré vaut <3:${n * n}>.`],
          [`${n}^{2} n'est pas [w:${n} × 2:4]`, `Attention : ${n} × 2 = ${n * 2}, ce serait seulement deux rangées.`]
        ]
      };
    },
    b_divis: () => {
      const a: any = pick([234, 135, 471, 528, 315]),
        c: any = String(a).split('').map(Number),
        S_: any = c[0] + c[1] + c[2],
        u: any = c[2];
      return {
        h: 116,
        d: (p?: any) =>
          c
            .map((v?: any, k?: any) => {
              const X: any = 110 + k * 60;
              return (
                rc(X - 24, 14, 48, 50, k === 2 && p(1) ? CL[2] : CL[5], 1, 8, k === 2 && p(1) ? K[2] : '#fff') +
                tt(X, 49, v, k === 2 && p(1) ? K[2] : K[0], 30) +
                (p(2)
                  ? ci(mix(X, 170, p(2)), mix(39, 92, p(2)), 15, K[1], p(2) < 1 ? 1 : 0) +
                    tt(mix(X, 170, p(2)), mix(45, 98, p(2)), v, '#fff', 16, p(2) < 1 ? 1 : 0)
                  : '')
              );
            })
            .join('') +
          ci(170, 92, 18 * (p(2) >= 1 ? 1 : 0), K[1]) +
          tt(170, 98, S_, '#fff', 17, p(2) >= 1 ? 1 : 0),
        s: [
          [`[n:${a}]`, `Par quels nombres peut-on diviser ${a} sans reste ?`],
          [
            `${String(a).slice(0, 2)}[u:${u}:2]`,
            `Pour 2 et 5, on regarde le <2:dernier chiffre>. ${u % 2 ? `${u} est impair : ${a} n'est pas divisible par 2` : `${u} est pair : ${a} est divisible par 2`}${u % 5 ? '.' : ', mais il est divisible par 5.'}`
          ],
          [`${c.join(' + ')} = [s:${S_}:1]`, `Pour 3 et 9, on ajoute tous les chiffres : <1:${S_}>.`],
          [
            `[s:${S_}:1] = 3 × [q:${S_ / 3}:3←s]`,
            `${S_} est dans la table de 3 : ${a} est divisible par 3. ${S_ % 9 ? `${S_} n'est pas dans la table de 9 : ${a} n'est pas divisible par 9.` : `${S_} est aussi dans la table de 9 : ${a} est divisible par 9.`}`
          ]
        ]
      };
    },
    b_droite: () => {
      const a: any = R(1, 6),
        n: any = pick([4, 5]),
        i: any = n - 1,
        X: any = (k?: any) => 40 + (k * 260) / n,
        st: any = 1 / n;
      return {
        h: 124,
        d: (p?: any) =>
          ln(20, 70, 320, 70) +
          tete(328, 70, 0, INK) +
          PTS(n + 1, (k?: any) => ln(X(k), k % n ? 63 : 58, X(k), k % n ? 77 : 82, INK, k % n ? 2 : 3)) +
          tt(X(0), 100, a, K[0], 16) +
          tt(X(n), 100, a + 1, K[0], 16) +
          ci(X(i), 70, 8, K[3]) +
          tt(X(i), 118, 'M', K[3], 18) +
          PTS(n, (k?: any) => arc(X(k), X(k + 1), 54, 16, p(1, (k / n) * 0.8, (k / n) * 0.8 + 0.3) * (1 - p(2, 0, 0.1)), K[2], String(k + 1), 14)) +
          PTS(i, (k?: any) => arc(X(k), X(k + 1), 54, 16, p(3, (k / i) * 0.8, (k / i) * 0.8 + 0.3), K[1], '+ ' + nf(st), 13)),
        s: [
          ['M = ?', `M est entre ${a} et ${a + 1}.`],
          [`[n:${n}:2] intervalles`, `On compte les <2:intervalles> entre ${a} et ${a + 1}, pas les traits : il y en a <2:${n}>.`],
          [`{1|[n:${n}:2]} = [u:${nf(st)}:1←n]`, `Chaque intervalle vaut <1:${nf(st)}>.`],
          [
            `${a} + ${i} × [u:${nf(st)}:1] = [z:${nf(rnd(a + i * st, 2))}:3←u]`,
            `On part de ${a} et on avance de ${i} intervalles : <3:${nf(rnd(a + i * st, 2))}>.`
          ]
        ]
      };
    },
    b_vocab: () => {
      const k: any = R(2, 9);
      return {
        h: 100,
        d: (p?: any) =>
          rc(20, 34, 52, 40, CL[1], 1, 8, K[1]) +
          tt(46, 60, '_n', K[1], 22) +
          rc(20 + 60 * p(1), 34, 52, 40, CL[1], p(1), 8, K[1]) +
          tt(46 + 60 * p(1), 60, '_n', K[1], 22, p(1)) +
          PTS(k, (j?: any) => ci(160 + (j % 5) * 22, 44 + Math.floor(j / 5) * 22, 9 * p(2, (j / k) * 0.7, (j / k) * 0.7 + 0.3), K[2])),
        s: [
          ['« un nombre » → [n:_n:1]', "On traduit chaque mot. Un nombre inconnu s'écrit <1:_n>."],
          ['« le double de _n » → [n:2_n:1]', "Le <1:double>, c'est deux fois le nombre : 2_n."],
          [`« augmenté de ${k} » → [n:2_n:1] [k:+ ${k}:2]`, `<2:Augmenté> de ${k} : on ajoute ${k}.`],
          [`« le double de la somme » → [d:2:1]([s:_n + ${k}:2])`, "Attention à l'ordre : ici on fait la <2:somme> d'abord. Il faut des parenthèses."]
        ]
      };
    },
    b_prog: () => {
      const a: any = R(2, 5),
        b: any = R(2, 9),
        v: any = R(2, 6),
        r: any = a * v + b;
      return {
        h: 150,
        d: (p?: any) => {
          const bx: any = (x?: any, t?: any, c?: any, o?: any) => rc(x, 50, 66, 44, CL[c], o, 10, K[c]) + tt(x + 33, 78, t, K[c], 19, o),
            B: any = (x?: any, t?: any, c?: any, o?: any) => ci(x, 72, 19, c, o) + tt(x, 78, t, '#fff', 16, o);
          return (
            bx(68, '× ' + a, 1, 1) +
            bx(206, '+ ' + b, 2, 1) +
            B(28, p(3, 0.6) ? v : '?', K[3], 1) +
            B(170, a * v, VIO, p(2, 0.6)) +
            B(312, r, K[4], 1) +
            arc(34, 164, 44, 18, p(0, 0, 0.5), '#B9B6CF') +
            arc(176, 306, 44, 18, p(0, 0.5), '#B9B6CF') +
            arc(306, 176, 100, -18, p(2), K[2]) +
            tt(241, 138, '− ' + b, K[2], 16, p(2, 0.3)) +
            arc(164, 34, 100, -18, p(3), K[1]) +
            tt(100, 138, ': ' + a, K[1], 16, p(3, 0.3))
          );
        },
        s: [
          [`? [a:× ${a}:1] [b:+ ${b}:2] = [r:${r}:4]`, `Un nombre passe dans deux machines. On trouve <4:${r}>. Quel était le nombre ?`],
          [`[a:× ${a}:1] ↔ [c:diviser par ${a}:1←a]<br>[b:+ ${b}:2] ↔ [d:enlever ${b}:2←b]`, 'Pour remonter, on utilise les opérations contraires.'],
          [`[r:${r}:4] − [b:${b}:2] = [m:${a * v}←r,b]`, `On commence par la dernière étape : on enlève <2:${b}>.`],
          [`{[m:${a * v}]|[a:${a}:1]} = [z:${v}:3←m,a]`, `Puis on divise par <1:${a}> : le nombre de départ est <3:${v}>.`]
        ]
      };
    },
    b_instr: () => {
      const n: any = pick([3, 4, 5, 6]),
        A: any = 360 / n,
        L: any = n === 3 ? 110 : n === 4 ? 100 : n === 5 ? 78 : 64;
      const P: any = [[0, 0]];
      let x: any = 0,
        y: any = 0;
      for (let k: any = 0; k < n; k++) {
        x += L * Math.cos(k * A * rad);
        y -= L * Math.sin(k * A * rad);
        P.push([x, y]);
      }
      const mx: any = (Math.min(...P.map((q?: any) => q[0])) + Math.max(...P.map((q?: any) => q[0]))) / 2,
        my: any = (Math.min(...P.map((q?: any) => q[1])) + Math.max(...P.map((q?: any) => q[1]))) / 2;
      P.forEach((q?: any) => {
        q[0] += 170 - mx;
        q[1] += 82 - my;
      });
      return {
        h: 164,
        ms: 3200,
        d: (p?: any) => {
          const tot: any = p(0) / n + (p(1) / n) * 0 + (p(2) * (n - 1)) / n,
            pos: any = tot * n,
            k: any = Math.min(n - 1, Math.floor(pos + 1e-9)),
            f: any = pos - k;
          let s: any = '';
          for (let j: any = 0; j < k; j++) s += ln(...P[j], ...P[j + 1], K[1], 5);
          const u: any = Math.min(1, f / 0.7),
            X: any = mix(P[k][0], P[k + 1][0], u),
            Y: any = mix(P[k][1], P[k + 1][1], u);
          s += ln(...P[k], X, Y, K[1], 5);
          const t: any = p(0) >= 1 && !p(2) ? p(1) : f > 0.7 ? (f - 0.7) / 0.3 : 0,
            base: any = p(0) >= 1 && !p(2) ? 0 : k * A,
            an: any = p(0) >= 1 && !p(1) ? 0 : base + A * t;
          if (p(1) && !p(2))
            s +=
              sect(...P[1], 32, 0, A * p(1), K[2], 0.5) +
              tt(P[1][0] + 40, P[1][1] - 18, nf(A) + '°', K[2], 17, p(1, 0.5), 'start') +
              ln(P[1][0], P[1][1], P[1][0] + 44, P[1][1], '#B9B6CF', 2, '5 5');
          const q: any = p(0) >= 1 && !p(2) ? P[1] : [X, Y];
          return (
            s +
            `<g transform="translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${(-an).toFixed(1)})"><path d="M14 0 L-9 -10 L-9 10 Z" fill="${K[4]}" stroke="#fff" stroke-width="2"/></g>`
          );
        },
        s: [
          ['avancer de [c:50:1]', 'Le lutin <1:avance> : il trace un premier côté.'],
          [`avancer de [c:50:1] ; tourner de [t:${nf(A)}°:2]`, `Puis il <2:tourne> sur place, de ${nf(A)}°.`],
          [`répéter [n:${n}:4] fois : avancer de [c:50:1], tourner de [t:${nf(A)}°:2]`, `La boucle répète ces deux instructions <4:${n} fois>.`],
          [`{360|[n:${n}:4]} = [t:${nf(A)}°:2←n]`, `Un tour complet fait 360° : on le partage entre les ${n} coins.`]
        ]
      };
    },
    b_repere: () => {
      const a: any = R(2, 4),
        b: any = R(1, 3),
        sg: any = pick([1, -1]),
        r: any = rep_({ x0: -5, x1: 5, y0: -3, y1: 4, u: 26, l: 30, h: 22 }),
        xa: any = a * sg;
      return {
        h: 222,
        d: (p?: any) =>
          r.g +
          ci(r.X(xa), r.Y(b), 7, VIO) +
          tt(r.X(xa) + 14, r.Y(b) - 7, 'M', VIO, 18) +
          fle(r.X(0), r.Y(0), r.X(xa), r.Y(0), p(1), K[1], 5) +
          fle(r.X(xa), r.Y(0), r.X(xa), r.Y(b) + 9, p(2), K[2], 5) +
          ci(r.X(xa), r.Y(b), 9 * p(3), K[3]),
        s: [
          ['M(? ; ?)', "On part toujours de l'origine, le croisement des axes."],
          [`M([x:${nf(xa)}:1] ; ?)`, `On se déplace d'abord <1:horizontalement> : ${a} carreaux vers la ${sg > 0 ? 'droite' : 'gauche'}, donc <1:${nf(xa)}>.`],
          [`M([x:${nf(xa)}:1] ; [y:${b}:2])`, `Puis <2:verticalement> : on monte de <2:${b}>.`],
          [`M([x:${nf(xa)}:1] ; [y:${b}:2])`, '<1:Abscisse> en premier, <2:ordonnée> en second.']
        ]
      };
    },
    b_codage: () => {
      const A: any = [170, 20],
        B: any = [90, 146],
        C: any = [250, 146],
        M: any = [170, 146];
      const tr: any = (x?: any, y?: any, a?: any, o?: any) => op(o, `<g transform="translate(${x} ${y}) rotate(${a})">${ln(0, -8, 0, 8, K[2], 4)}</g>`);
      return {
        h: 170,
        d: (p?: any, i?: any, t?: any) => {
          const q: any = i === 2 ? Math.sin(Math.PI * t) : 0,
            cx: any = mix(C[0], B[0], q);
          return (
            poly_([A, B, M], CL[1], K[0]) +
            poly_([A, [cx, C[1]], M], CL[1], K[0], q ? 0.85 : 1) +
            tr(130, 83, 32, p(0)) +
            tr((A[0] + cx) / 2, 83, q > 0.5 ? 32 : -32, p(0)) +
            (p(1) ? op(p(1), `<path d="M170 132 h14 v14" fill="none" stroke="${K[4]}" stroke-width="3.5"/>`) : '') +
            seg(...A, ...M, p(1), K[4], 3, '6 5') +
            tt(170, 14, 'A', K[0], 15) +
            tt(76, 156, 'B', K[0], 15) +
            tt(cx + 13, 156, 'C', K[0], 15)
          );
        },
        s: [
          ['AB = AC', 'Les deux côtés portent <2:le même trait> : ils ont la même longueur.'],
          ['', 'Le <4:petit carré> indique un angle droit.'],
          ['', 'On plie le triangle le long du trait rose : les deux moitiés se superposent.'],
          ['[z:triangle isocèle:3]', "Les codes suffisent pour conclure : le triangle est <3:isocèle>. On ne se fie pas à l'œil."]
        ]
      };
    },
    b_angles: () => {
      const O: any = [170, 128];
      return {
        h: 176,
        d: (p?: any, i?: any) => {
          const a: any = i === 0 ? 50 * p(0) : i === 1 ? mix(50, 90, p(1)) : i === 2 ? mix(90, 180, p(2)) : 50,
            c: any = a < 89.5 ? 1 : a < 90.5 ? 3 : a < 179.5 ? 2 : 4;
          let s: any = '';
          if (i < 3)
            s =
              sect(...O, 52, 0, a, K[c], 0.5) +
              ln(...O, 290, 128, INK, 4) +
              ln(...O, ...pol(...O, 118, a), INK, 4) +
              tt(...pol(O[0], O[1] - 2, 80, a / 2), Math.round(a) + '°', K[c], 18);
          else {
            const C: any = [170, 92],
              d1: any = pol(...C, 130, 40),
              d2: any = pol(...C, 130, 220),
              e1: any = pol(...C, 130, 0),
              e2: any = pol(...C, 130, 180);
            s =
              sect(...C, 46, 0, 40, K[1], 0.6) +
              sect(...C, 46, 180, 180 + 40 * p(3), K[1], 0.6) +
              sect(...C, 30, 40, 40 + 140 * p(4), K[2], 0.5) +
              ln(...d1, ...d2, INK, 4) +
              ln(...e1, ...e2, INK, 4) +
              tt(236, 80, '40°', K[1], 17) +
              tt(104, 116, '40°', K[1], 17, p(3, 0.6)) +
              tt(152, 48, '140°', K[2], 17, p(4, 0.6));
          }
          return s;
        },
        s: [
          ['0° < angle < 90°', "L'angle s'ouvre. Plus petit que 90°, il est <1:aigu>."],
          ['angle = 90°', "À 90°, l'angle est <3:droit>."],
          ['90° < angle < 180°', 'Entre 90° et 180°, il est <2:obtus>. À 180°, il est <4:plat>.'],
          ['[a:40°:1] = [b:40°:1←a]', 'Quand deux droites se croisent, les angles <1:opposés> sont égaux.'],
          ['180° − [a:40°:1] = [z:140°:2←a]', "L'angle <2:voisin> complète l'angle plat."]
        ]
      };
    },
    b_somang: () => {
      const A: any = [60, 116],
        B: any = [280, 116],
        C: any = [130, 20];
      const ang: any = (P?: any, Q?: any, R_?: any) => {
        let a: any = Math.atan2(P[1] - Q[1], Q[0] - P[0]) / rad,
          b: any = Math.atan2(P[1] - R_[1], R_[0] - P[0]) / rad;
        if (a < 0) a += 360;
        if (b < 0) b += 360;
        return [Math.min(a, b), Math.max(a, b)];
      };
      const a: any = ang(A, B, C),
        b: any = ang(B, C, A).map((v?: any) => v),
        c0: any = ang(C, A, B),
        wA: any = 54,
        wB: any = 33,
        O: any = [170, 186];
      const wa: any = Math.atan2(96, 70) / rad,
        wb: any = Math.atan2(96, 150) / rad,
        wc: any = 180 - wa - wb;
      return {
        h: 206,
        d: (p?: any) => {
          const g: any = p(1),
            S_: any = (P?: any, s0?: any, w?: any, t0?: any, c?: any) =>
              sect(mix(P[0], O[0], g), mix(P[1], O[1], g), 36, s0 + (t0 - s0) * g, s0 + (t0 - s0) * g + w, K[c], 0.85);
          return (
            poly_([A, B, C], '#F7F6FF', INK) +
            S_(A, 0, wa, 0, 1) +
            S_(B, 180 - wb, wb, 180 - wb, 2) +
            S_(C, 180 + wa, wc, wa, 4) +
            seg(110, 186, 230, 186, p(1, 0.5), INK, 3) +
            tt(240, 184, '180°', K[3], 18, p(2), 'start') +
            tt(44, 130, Math.round(wa) + '°', K[1], 15, p(0)) +
            tt(298, 130, Math.round(wb) + '°', K[2], 15, p(0)) +
            tt(126, 14, Math.round(wc) + '°', K[4], 15, p(0))
          );
        },
        s: [
          ['[a:54°:1] ; [b:33°:2] ; [c:93°:4]', 'Un triangle a trois angles.'],
          ['', 'On découpe les trois coins et on les pose côte à côte.'],
          ['[a:54°:1] + [b:33°:2] + [c:93°:4] = [z:180°:3←a,b,c]', 'Ils forment toujours un angle plat : <3:180°>.'],
          ['180° − ([a:54°:1] + [b:33°:2]) = [c:93°:4←a,b]', 'Quand on connaît deux angles, on trouve le <4:troisième>.']
        ]
      };
    },
    b_solides: () => {
      const P: any = (x?: any, y?: any, z?: any) => [92 + x * 120 + y * 50, 142 - z * 80 - y * 38],
        F_: any = (L?: any, c?: any, o?: any) =>
          poly_(
            L.map((q?: any) => P(...q)),
            CL[c],
            K[c],
            o
          );
      return {
        h: 176,
        d: (p?: any) => {
          const V8: any = [
              [0, 0, 0],
              [1, 0, 0],
              [1, 0, 1],
              [0, 0, 1],
              [0, 1, 0],
              [1, 1, 0],
              [1, 1, 1],
              [0, 1, 1]
            ],
            E12: any = [
              [0, 1],
              [1, 2],
              [2, 3],
              [3, 0],
              [4, 5],
              [5, 6],
              [6, 7],
              [7, 4],
              [0, 4],
              [1, 5],
              [2, 6],
              [3, 7]
            ],
            cach: any = (e?: any) => e.includes(4);
          return (
            op(
              1 - 0.7 * p(1, 0, 0.2),
              F_(
                [
                  [0, 0, 0],
                  [1, 0, 0],
                  [1, 0, 1],
                  [0, 0, 1]
                ],
                1,
                p(0)
              ) +
                F_(
                  [
                    [0, 0, 1],
                    [1, 0, 1],
                    [1, 1, 1],
                    [0, 1, 1]
                  ],
                  2,
                  p(0, 0.3)
                ) +
                F_(
                  [
                    [1, 0, 0],
                    [1, 1, 0],
                    [1, 1, 1],
                    [1, 0, 1]
                  ],
                  4,
                  p(0, 0.6)
                )
            ) +
            E12.map((e?: any, k?: any) => {
              const a: any = P(...V8[e[0]]),
                b: any = P(...V8[e[1]]);
              return p(0) ? seg(...a, ...b, p(1, k * 0.07, k * 0.07 + 0.2), K[2], 4, cach(e) ? '6 6' : '') : '';
            }).join('') +
            V8.map((v?: any, k?: any) => {
              const q: any = P(...v),
                o: any = p(2, k * 0.1, k * 0.1 + 0.25);
              return ci(...q, 9 * o, K[3]) + tt(q[0], q[1] + 4, k + 1, '#fff', 11, o);
            }).join('')
          );
        },
        s: [
          ['[f:6:1] faces', 'On voit trois faces : devant, dessus, à droite. Chacune a une face opposée : <1:6 faces>.'],
          ['[a:12:2] arêtes', 'Les <2:arêtes> sont les traits. Celles qui sont cachées sont en pointillés : il y en a <2:12>.'],
          ['[s:8:3] sommets', 'Les <3:sommets> sont les coins : il y en a <3:8>.'],
          ['[z:pavé droit:3]', "Toutes les faces sont des rectangles : c'est un <3:pavé droit>."]
        ]
      };
    },
    b_transfo: () => {
      const F0: any = 'M0 0 V-62 H34 L22 -47 L34 -32 H4 V0 Z',
        D: any = (tr?: any, c?: any, o: any = 1) => `<g transform="${tr}" opacity="${o}"><path d="${F0}" fill="${K[c]}" stroke="${INK}" stroke-width="2"/></g>`;
      return {
        h: 160,
        d: (p?: any, i?: any) => {
          if (i === 0) return D('translate(50 130)', 1) + D(`translate(${50 + 190 * p(0)} ${130 - 30 * p(0)})`, 2, 0.85) + fle(50, 144, 240, 114, p(0), K[4]);
          if (i === 1)
            return (
              D('translate(90 120)', 1) +
              D(`translate(${170 + 80 * -Math.cos(Math.PI * p(1))} 120) scale(${Math.cos(Math.PI * p(1)) || 0.01} 1)`, 2, 0.85) +
              ln(170, 14, 170, 150, K[4], 3.5, '8 6')
            );
          const g: any = i === 2 ? p(2) : 1;
          return D('translate(100 74)', 1) + D(`rotate(${180 * g} 170 82) translate(100 74)`, 2, 0.85) + ci(170, 82, 6, K[4]) + tt(170, 106, 'O', K[4], 15);
        },
        s: [
          ['[z:translation:3]', 'La figure <2:glisse> le long de la flèche, sans tourner.'],
          ['[z:symétrie axiale:3]', 'On <2:plie> la feuille le long de la droite rose : la figure se retourne.'],
          ['[z:symétrie centrale:3]', 'La figure fait un <2:demi-tour> autour du point O.'],
          ['longueurs et angles [z:conservés:3]', 'Dans les trois cas, la figure garde la même taille et la même forme.']
        ]
      };
    },
    b_thales: () => {
      const k: any = pick([2, 3]),
        am: any = R(2, 3),
        an: any = R(3, 4),
        mn: any = R(2, 4),
        A: any = [170, 14],
        B: any = [60, 156],
        C: any = [262, 156],
        M: any = [mix(A[0], B[0], 1 / k), mix(A[1], B[1], 1 / k)],
        N: any = [mix(A[0], C[0], 1 / k), mix(A[1], C[1], 1 / k)];
      return {
        h: 184,
        d: (p?: any) => {
          const g: any = p(1),
            z: any = 1 / k + (1 - 1 / k) * g,
            m: any = [mix(A[0], B[0], z), mix(A[1], B[1], z)],
            n: any = [mix(A[0], C[0], z), mix(A[1], C[1], z)];
          return (
            poly_([A, B, C], CL[1], K[1]) +
            poly_([A, m, n], CL[2], K[2], g < 1 ? 0.85 : 0.0) +
            (g < 1 ? '' : poly_([A, M, N], CL[2], K[2], 0.9)) +
            tt(A[0] + 14, 16, 'A', K[0], 15) +
            tt(M[0] - 14, M[1] + 2, 'M', K[2], 15) +
            tt(N[0] + 14, N[1] + 2, 'N', K[2], 15) +
            tt(46, 164, 'B', K[1], 15) +
            tt(277, 164, 'C', K[1], 15) +
            tt((M[0] + N[0]) / 2, M[1] - 7, mn, K[2], 16) +
            tt(160, 176, p(3) > 0.5 ? mn * k : '?', p(3) > 0.5 ? K[3] : K[1], 18) +
            tt((A[0] + M[0]) / 2 - 12, (A[1] + M[1]) / 2 + 2, am, K[2], 16)
          );
        },
        s: [
          ['(MN) // (BC)', 'Le <2:petit triangle> et le <1:grand triangle> ont la même forme, car les droites sont parallèles.'],
          [`AM = [a:${am}:2] ; AB = [b:${am * k}:1]`, "On agrandit le petit triangle jusqu'à recouvrir le grand."],
          [`{[b:${am * k}:1]|[a:${am}:2]} = [k:${k}:4←a,b]`, `Toutes les longueurs sont multipliées par le même nombre : <4:${k}>.`],
          [`BC = [m:${mn}:2] × [k:${k}:4] = [z:${mn * k}:3←m,k]`, `MN = <2:${mn}>, donc BC = <3:${mn * k}>.`],
          [
            '{[a:AM:2]|[b:AB:1]} = {[c:AN:2]|[d:AC:1]} = {[e:MN:2]|[f:BC:1]}',
            'En haut le <2:petit triangle>, en bas le <1:grand>, toujours dans le même ordre.'
          ]
        ]
      };
    },
    b_cos: () => {
      const C: any = [290, 150],
        al: any = 53.13,
        T_: any = (L?: any, o?: any) => {
          const B: any = [C[0] - L * 0.6, C[1]],
            A: any = [B[0], C[1] - L * 0.8];
          return poly_([A, B, C], CL[5], INK, o) + seg(...A, ...C, 1, K[4], 6) + seg(...B, ...C, 1, K[1], 6);
        };
      return {
        h: 178,
        d: (p?: any, i?: any) => {
          const L: any = i < 2 ? 150 : i === 2 ? 150 - 80 * Math.sin(Math.PI * p(2)) : 150,
            B: any = [C[0] - L * 0.6, C[1]],
            A: any = [B[0], C[1] - L * 0.8];
          return (
            poly_([A, B, C], '#F7F6FF', INK) +
            `<path d="M${B[0]} ${C[1] - 12} h12 v12" fill="none" stroke="${INK}" stroke-width="2"/>` +
            sect(...C, 32, 180 - al, 180, VIO, 0.5) +
            seg(...A, ...C, p(0), K[4], 6) +
            seg(...B, ...C, p(1), K[1], 6) +
            tt((A[0] + C[0]) / 2 + 14, (A[1] + C[1]) / 2 - 4, 'hypoténuse', K[4], 14, p(0, 0.5), 'start').replace('>hypoténuse', '>hyp.') +
            tt((B[0] + C[0]) / 2, C[1] + 20, 'adjacent', K[1], 14, p(1, 0.5)) +
            (i >= 2
              ? rc(24, 50, 130, 58, '#fff', 1, 10, K[3]) +
                tt(89, 74, `adj. : ${nf(rnd(L * 0.04, 1))} cm`, K[1], 14) +
                tt(89, 96, `hyp. : ${nf(rnd(L / 15, 1))} cm`, K[4], 14)
              : '')
          );
        },
        s: [
          ['', "En face de l'angle droit : l'<4:hypoténuse>."],
          ['', "Le côté qui touche l'angle violet : le côté <1:adjacent>."],
          ['{[a:adjacent:1]|[h:hypoténuse:4]}', "On change la taille du triangle sans changer l'angle : le rapport reste le même."],
          ['cos α = {[a:6:1]|[h:10:4]} = [z:0,6:3←a,h]', "Ce rapport est le <3:cosinus> de l'angle."],
          ['adjacent = [h:hypoténuse:4] × [z:cos α:3]', 'Il permet de calculer une longueur.']
        ]
      };
    },
    b_convav: () => ({
      h: 176,
      d: (p?: any) => {
        let s: any = '';
        for (let l: any = 0; l < 10; l++)
          for (let c: any = 0; c < 10; c++)
            s += rc(
              30 + c * 13.6,
              24 + l * 13.6,
              13.6,
              13.6,
              l === 0 ? K[2] : K[1],
              l === 0 ? p(0, c * 0.08, c * 0.08 + 0.2) : p(1, l * 0.08, l * 0.08 + 0.2),
              0
            );
        const cu: any = (o?: any, c?: any) => {
          const X: any = 200,
            Y: any = 150,
            S: any = 74,
            d: any = 30;
          return (
            poly_(
              [
                [X, Y],
                [X + S, Y],
                [X + S, Y - S],
                [X, Y - S]
              ],
              CL[c],
              K[c],
              o
            ) +
            poly_(
              [
                [X, Y - S],
                [X + S, Y - S],
                [X + S + d, Y - S - d * 0.7],
                [X + d, Y - S - d * 0.7]
              ],
              '#fff',
              K[c],
              o
            ) +
            poly_(
              [
                [X + S, Y],
                [X + S + d, Y - d * 0.7],
                [X + S + d, Y - S - d * 0.7],
                [X + S, Y - S]
              ],
              K[c],
              K[c],
              o
            )
          );
        };
        return (
          s +
          `<rect x="30" y="24" width="136" height="136" fill="none" stroke="${INK}" stroke-width="3"/>` +
          tt(98, 17, '1 dm = 10 cm', K[0], 13) +
          cu(p(2), 4) +
          tt(237, 118, '1 dm³', K[4], 16, p(2)) +
          tt(250, 170, '= 1 L', K[3], 17, p(3))
        );
      },
      s: [
        ['1 dm = [a:10:2] cm', 'Un carré de 1 dm de côté. Une rangée contient <2:10 carreaux> de 1 cm².'],
        ['1 dm² = [a:10:2] × [b:10:1] = [z:100:3←a,b] cm²', 'Il y a 10 rangées : <3:100 carreaux>. Pour une aire, on multiplie <1:deux fois> par 10.'],
        ['1 dm³ = 10 × 10 × 10 = [z:1 000:3] cm³', 'Pour un volume, on multiplie <4:trois fois> par 10.'],
        ['1 dm³ = [z:1 L:3]', 'Un cube de 1 dm de côté contient exactement <3:1 litre>.']
      ]
    }),
    b_durees: () => {
      const X: any = (m?: any) => 26 + (m - 40) * 2.55;
      return {
        h: 134,
        d: (p?: any) =>
          ln(16, 88, 328, 88) +
          [
            [40, '14 h 40'],
            [60, '15 h'],
            [120, '16 h']
          ]
            .map(([m, t]: any) => ln(X(m), 80, X(m), 96, INK, 3) + tt(X(m), 114, t, K[0], 13))
            .join('') +
          arc(X(40), X(60), 76, 18, p(0), K[1], '20 min', 13) +
          arc(X(60), X(120), 76, 34, p(1), K[2], '1 h', 15) +
          arc(X(120), X(145), 76, 18, p(2), K[4], '25 min', 13) +
          ci(X(145), 88, 7 * p(2, 0.8), K[3]) +
          tt(X(145), 130, '16 h 25', K[3], 14, p(2, 0.8)),
        s: [
          ['14 h 40 [a:+ 20 min:1] = 15 h', "Un film commence à 14 h 40. On va d'abord jusqu'à l'heure entière : <1:20 min>."],
          ['15 h [b:+ 1 h:2] = 16 h', "On avance d'une heure entière."],
          ['16 h [c:+ 25 min:4] = [z:16 h 25:3]', 'On ajoute les 25 minutes qui restent.'],
          ['[a:20 min:1] + [b:1 h:2] + [c:25 min:4] = [d:1 h 45 min:3←a,b,c]', 'La durée totale est <3:1 h 45 min>.'],
          ['0,25 h = 0,25 × 60 = [z:15:3] min', "Attention : 0,25 h n'est pas 25 min. On multiplie par 60."]
        ]
      };
    },
    b_perim: () => {
      const r: any = 30,
        D: any = 60,
        x0: any = 40;
      return {
        h: 160,
        ms: 3000,
        d: (p?: any) => {
          const g: any = p(1),
            cx: any = x0 + g * Math.PI * D,
            cy: any = 100 - r;
          return (
            ln(20, 100, 330, 100, '#C9C6EA', 2) +
            seg(x0, 100, x0 + Math.PI * D, 100, g, K[1], 6) +
            ci(cx, cy, r, CL[1]) +
            `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${K[1]}" stroke-width="5"/>` +
            `<g transform="rotate(${(g * 360).toFixed(1)} ${cx} ${cy})">${ln(cx, cy - r, cx, cy + r, K[2], 4)}</g>` +
            PTS(
              3,
              (k?: any) =>
                rc(x0 + k * D, 112, D, 16, K[2], p(2, k * 0.25, k * 0.25 + 0.3), 3) +
                tt(x0 + (k + 0.5) * D, 125, 'd', '#fff', 13, p(2, k * 0.25, k * 0.25 + 0.3))
            ) +
            rc(x0 + 3 * D, 112, 0.14159 * D, 16, K[4], p(2, 0.8), 1) +
            tt(x0 + 3 * D + 5, 146, '0,14…', K[4], 13, p(2, 0.8))
          );
        },
        s: [
          ['diamètre [d:_d:2]', 'Un cercle et son <2:diamètre>. Quelle est la longueur du tour ?'],
          ['', 'On fait rouler le cercle : il déroule son <1:tour complet>.'],
          ['tour = [a:3,14…:4] × [d:_d:2]', 'Le diamètre y rentre <2:3 fois>, et il reste un <4:petit morceau>.'],
          ['périmètre = [p:π:4] × [d:_d:2]', "Ce nombre, toujours le même, s'appelle <4:π>."]
        ]
      };
    },
    b_graph: () => {
      const v: any = [8, 3, 6, 5],
        n: any = ['Bus', 'Vélo', 'Pied', 'Auto'],
        c: any = [1, 2, 4, 0],
        u: any = 13;
      return {
        h: 172,
        d: (p?: any, i?: any) => {
          const X: any = (k?: any) => 62 + k * 66;
          let s: any = '';
          for (let k: any = 0; k <= 9; k++)
            s += ln(40, 142 - k * u, 310, 142 - k * u, '#DEDCF2', 1) + (k % 2 ? '' : tt(34, 146 - k * u, k, K[5], 11.5, 1, 'end'));
          v.forEach((a?: any, k?: any) => {
            const g: any = p(0, k * 0.15, k * 0.15 + 0.5);
            s +=
              rc(X(k), 142 - a * u * g, 38, a * u * g, K[c[k]], 1, 3) +
              tt(X(k) + 19, 160, n[k], K[0], 13) +
              tt(X(k) + 19, 136 - a * u, a, K[c[k]], 16, p(2, k * 0.2, k * 0.2 + 0.3));
          });
          return s + seg(X(0), 142 - 8 * u, 40, 142 - 8 * u, p(1), K[1], 3.5, '6 5') + tt(24, 146 - 8 * u, '8', K[1], 18, 0);
        },
        s: [
          ['', "Chaque barre représente une réponse. Sa hauteur donne l'effectif."],
          ['Bus : [a:8:1]', "Du haut de la barre, on va jusqu'à l'axe vertical et on lit <1:8>."],
          ['[a:8:1] + [b:3:2] + [c:6:4] + [d:5] = [z:22:3←a,b,c,d]', "En ajoutant toutes les hauteurs, on trouve l'effectif total : <3:22>."],
          ['{[a:8:1]|[z:22:3]}', 'On peut alors comparer une barre au total.']
        ]
      };
    },
    b_recprop: () => {
      const r: any = rep_({ x0: 0, x1: 5, y0: 0, y1: 11, ux: 50, uy: 15, l: 36, h: 22, ly: 2 }),
        a: any = [
          [1, 2],
          [2, 4],
          [3, 6],
          [5, 10]
        ],
        b: any = [
          [1, 4],
          [2, 5],
          [3, 6],
          [5, 8]
        ];
      const dr: any = (p?: any, A?: any, B?: any, c?: any) => seg(r.X(A[0]), r.Y(A[1]), r.X(B[0]), r.Y(B[1]), p, c, 4);
      return {
        h: 214,
        d: (p?: any) =>
          r.g +
          a.map((q?: any, k?: any) => ci(r.X(q[0]), r.Y(q[1]), 7 * p(0, k * 0.15, k * 0.15 + 0.3), K[3])).join('') +
          dr(p(1), [0, 0], [5, 10], K[3]) +
          ci(r.X(0), r.Y(0), 9 * p(1, 0.6), K[3]) +
          op(
            p(2, 0, 0.1),
            b.map((q?: any, k?: any) => ci(r.X(q[0]), r.Y(q[1]), 7 * p(2, k * 0.1, k * 0.1 + 0.3), K[4])).join('') +
              dr(p(2, 0.5), [0, 3], [5, 8], K[4]) +
              ci(r.X(0), r.Y(3), 9 * p(2, 0.8), K[4])
          ),
        s: [
          ['{2|1} = {4|2} = {6|3} = {10|5} = [k:2:3]', 'Dans le premier tableau, tous les quotients valent <3:2>.'],
          ['_y = [k:2:3] × _x', "Les points sont alignés avec <3:l'origine> : il y a proportionnalité."],
          ['_y = _x + [b:3:4]', "Ici, la droite part de <4:3>, pas de l'origine : il n'y a pas proportionnalité."],
          ['droite + [o:origine:3]', "Il faut les deux : une droite, et le passage par l'origine."]
        ]
      };
    },
    b_fgraph: () => {
      const r: any = rep_({ x0: 0, x1: 6, y0: 0, y1: 6, ux: 44, uy: 26, l: 34, h: 22 }),
        P: any = [
          [0, 1],
          [2, 3],
          [4, 5],
          [6, 2]
        ],
        L: any = P.map((q?: any) => [r.X(q[0]), r.Y(q[1])]);
      return {
        h: 208,
        d: (p?: any) =>
          r.g +
          `<polyline points="${L.map((q?: any) => q.join(',')).join(' ')}" fill="none" stroke="${VIO}" stroke-width="3.5" stroke-linejoin="round"/>` +
          op(
            1 - p(2, 0, 0.2),
            ci(r.X(2), r.Y(0), 7 * p(0), K[1]) + fle(r.X(2), r.Y(0), r.X(2), r.Y(3), p(0, 0.2), K[1], 4) + fle(r.X(2), r.Y(3), r.X(0), r.Y(3), p(1), K[3], 4)
          ) +
          ci(r.X(0), r.Y(5), 7 * p(2), K[2]) +
          fle(r.X(0), r.Y(5), r.X(4), r.Y(5), p(2, 0.2), K[2], 4) +
          fle(r.X(4), r.Y(5), r.X(4), r.Y(0), p(3), K[4], 4),
        s: [
          ['image de [a:2:1]', "On part de <1:2> sur l'axe horizontal et on monte jusqu'à la courbe."],
          ['_f([a:2:1]) = [b:3:3]', "On va ensuite jusqu'à l'axe vertical : l'image de 2 est <3:3>."],
          ['antécédent de [c:5:2]', "Pour un antécédent, on part de l'axe <2:vertical>."],
          ['_f([d:4:4]) = [c:5:2]', 'On rejoint la courbe, puis on descend : <4:4> est un antécédent de 5.']
        ]
      };
    }
  });
})();
