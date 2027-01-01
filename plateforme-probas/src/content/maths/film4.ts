/* Contenu migré depuis Maths en série (src/film4.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { tt, FI, ci, mix, K, op, rc, seg, CL, poly_, sect, rep_, trace } from './film';
import { ln, INK, sq } from './figures';
import { pick, R, nf, rnd } from './content';
import { PLUR } from './texte';
import { FXN } from './nouveau';
export const fsv: any = (x?: any, y?: any, a?: any, b?: any, c?: any, z: any = 12, o: any = 1) =>
  tt(x, y - z * 0.35, a, c, z, o) + tt(x, y + z * 0.85, b, c, z, o) + (o > 0.01 ? ln(x - z * 0.5, y, x + z * 0.5, y, c, 1.5) : ''); // vraie fraction dans un dessin
/* ===== Explications animées : notions des parcours 6e à 3e ===== */
(() => {
  const rad: any = Math.PI / 180,
    pol: any = (x?: any, y?: any, r?: any, a?: any) => [x + r * Math.cos(a * rad), y - r * Math.sin(a * rad)];
  const PTS: any = (n?: any, f?: any) => Array.from({ length: n }, (_?: any, k?: any) => f(k)).join('');
  Object.assign(FI, {
    n_diveucl: () => {
      const b: any = pick([4, 5, 6]),
        q: any = R(3, 4),
        r: any = R(1, b - 1),
        a: any = b * q + r,
        w: any = 15;
      return {
        h: 156,
        ms: 3000,
        d: (p?: any) =>
          PTS(a, (k?: any) => {
            const g: any = Math.floor(k / b),
              c: any = k % b,
              z: any = p(1, (k / a) * 0.75, (k / a) * 0.75 + 0.25),
              x0: any = 26 + (k % 14) * 21,
              y0: any = 24 + Math.floor(k / 14) * 22,
              L: any = g < q,
              x1: any = L ? 70 + c * 22 : 250 + c * 20,
              y1: any = L ? 26 + g * 30 : 110;
            return ci(mix(x0, x1, z), mix(y0, y1, z), 8, z < 0.5 ? K[1] : L ? K[1] : K[4]);
          }) +
          PTS(q, (g?: any) =>
            op(
              p(1, 0.6),
              `<rect x="56" y="${12 + g * 30}" width="${b * 22 + 6}" height="28" rx="14" fill="none" stroke="${K[1]}" stroke-width="2"/>` +
                tt(36, 31 + g * 30, g + 1, K[2], 15)
            )
          ) +
          tt(250 + (r - 1) * 10, 138, 'reste', K[4], 14, p(2)),
        s: [
          [`[a:${a}] jetons, groupes de [b:${b}:1]`, `On veut partager ${a} jetons en groupes de <1:${b}>.`],
          [`[b:${b}:1] × [q:${q}:2] = [m:${b * q}←b,q]`, `On forme autant de groupes complets que possible : <2:${q} groupes>.`],
          [`[a:${a}] − [m:${b * q}] = [r:${r}:4←a,m]`, `Il reste <4:${PLUR(r, 'jeton')}>. C'est moins que ${b} : on ne peut plus faire de groupe.`],
          [`[a:${a}] = [b:${b}:1] × [q:${q}:2] + [r:${r}:4]`, 'nombre = <1:diviseur> × <2:quotient> + <4:reste>']
        ]
      };
    },
    n_cercle: () => {
      const d: any = R(2, 9),
        U: any = 62,
        r: any = U / 2;
      return {
        h: 150,
        ms: 3600,
        d: (p?: any, i?: any) => {
          const g: any = p(1),
            L: any = Math.PI * U,
            X: any = 46 + g * L,
            D: any = [46, 108, 170, 232];
          let s: any = ln(20, 98, 324, 98, INK, 2.5);
          s +=
            PTS(
              3,
              (k?: any) => rc(D[k], 106, U, 14, K[2], p(2, k / 3, k / 3 + 0.33), 2) + tt(D[k] + U / 2, 137, 'diamètre', K[2], 12, p(2, k / 3, k / 3 + 0.33))
            ) +
            rc(232, 106, L - 186, 14, K[4], p(2, 0.9), 2) +
            seg(46, 98, 46 + L * g, 98, 1, K[1], 6);
          const c: any = [X, 98 - r];
          return (
            s +
            `<circle cx="${c[0].toFixed(1)}" cy="${c[1]}" r="${r}" fill="${CL[1]}" stroke="${K[1]}" stroke-width="3.5"/>` +
            (() => {
              const [x, y]: any = pol(c[0], c[1], r, -90 - g * 360);
              const [x2, y2]: any = pol(c[0], c[1], r, 90 - g * 360);
              return ln(+x.toFixed(1), +y.toFixed(1), +x2.toFixed(1), +y2.toFixed(1), K[2], 3) + ci(x, y, 5, K[4]);
            })()
          );
        },
        s: [
          ['', 'Un cercle et son <2:diamètre>. Le point rose touche le sol.'],
          ['', 'Le cercle fait un tour complet. La <1:ligne bleue> a la même longueur que le cercle.'],
          ['tour ≈ [p:3,14:4] × [d:diamètre:2]', "On reporte le <2:diamètre> : il rentre 3 fois, et il reste un <4:petit morceau>. Ce nombre s'appelle π."],
          [
            `3,14 × [d:${d}:2] = [z:${nf(rnd(d * 3.14, 2))}:3←d]`,
            `Avec un diamètre de <2:${d} cm>, la longueur du cercle est environ <3:${nf(rnd(d * 3.14, 2))} cm>.`
          ]
        ]
      };
    },
    n_symaxe: () => {
      const F_: any = [
          [150, 40],
          [84, 30],
          [62, 92],
          [110, 74],
          [150, 122]
        ],
        X: any = 170;
      return {
        h: 158,
        ms: 3000,
        d: (p?: any, i?: any) => {
          const g: any = p(1),
            sc: any = Math.cos(g * Math.PI),
            M_: any = (P_?: any) => [X + (P_[0] - X) * sc, P_[1]],
            d1: any = X - 62;
          return (
            poly_(F_, CL[1], K[1]) +
            (g > 0.02 ? poly_(F_.map(M_), g > 0.5 ? CL[2] : CL[1], g > 0.5 ? K[2] : K[1], 0.9) : '') +
            ln(X, 8, X, 146, K[4], 3) +
            tt(X + 14, 20, '(d)', K[4], 14) +
            ci(62, 92, 5, K[1]) +
            tt(50, 90, 'A', K[1], 16) +
            (g === 1 ? ci(278, 92, 5, K[2]) + tt(291, 90, 'B', K[2], 16) : '') +
            seg(62, 92, X, 92, p(2, 0, 0.4), K[1], 3) +
            seg(X, 92, 278, 92, p(2, 0.4, 0.8), K[2], 3) +
            (p(2) > 0.9 ? sq(X, 92, 10, -10) : '') +
            tt(116, 109, '3 cm', K[1], 14, p(3)) +
            tt(224, 109, '3 cm', K[2], 14, p(3))
          );
        },
        s: [
          ['', 'Une figure bleue et une droite <4:(d)>. On veut son symétrique.'],
          ['', "On fait tourner la figure autour de <4:(d)>, comme une page que l'on plie."],
          ['(d) ⟂ (AB)', 'Le segment qui relie A à son symétrique B coupe <4:(d)> à angle droit.'],
          ['[a:3:1] + [b:3:2] = [z:6 cm:3←a,b]', 'Les deux distances à <4:(d)> sont égales : AB = <3:6 cm>. Longueurs et angles sont conservés.']
        ]
      };
    },
    n_hasard: () => {
      const a: any = R(1, 3),
        b: any = R(3, 5),
        n: any = a + b;
      return {
        h: 150,
        d: (p?: any) => {
          const X: any = (k?: any) => 170 - n * 17 + 17 + k * 34;
          return (
            PTS(n, (k?: any) => ci(X(k), 34, 14, K[k < a ? 4 : 1], k < a ? 1 : 1 - 0.65 * p(2))) +
            PTS(n, (k?: any) => tt(X(k), 66, k + 1, K[5], 13, p(1, (k / n) * 0.8, (k / n) * 0.8 + 0.2))) +
            op(p(3), ln(40, 112, 300, 112, INK, 3) + ln(40, 104, 40, 120) + ln(300, 104, 300, 120) + tt(40, 138, '0', K[0], 14) + tt(300, 138, '1', K[0], 14)) +
            ci(40 + ((260 * a) / n) * p(3, 0.3), 112, 8 * p(3, 0.2), K[3]) +
            fsv(40 + (260 * a) / n, 88, a, n, K[3], 13, p(3, 0.8))
          );
        },
        s: [
          [`[a:${a}:4] et [b:${b}:1]`, `Un sac contient <4:${PLUR(a, 'jeton rouge', 'jetons rouges')}> et <1:${b} jetons bleus>.`],
          [`[n:${n}] cas possibles`, 'Chaque jeton peut être tiré, avec la même chance. On les compte tous.'],
          [`[a:${a}:4] favorable${a > 1 ? 's' : ''} sur [n:${n}]`, 'On garde seulement ceux qui conviennent : les <4:rouges>.'],
          [`{[a:${a}:4]|[n:${n}]}`, `La probabilité se place entre 0 (impossible) et 1 (certain) : <3:{${a}|${n}}>.`]
        ]
      };
    },
    n_parall: () => {
      const P_: any = [190, 50],
        Q: any = [142, 126],
        th: any = Math.atan2(76, 48) / rad,
        deg: any = Math.round(th);
      return {
        h: 176,
        ms: 2800,
        d: (p?: any, i?: any) => {
          const g: any = p(1),
            h: any = p(2),
            o: any = [mix(P_[0], Q[0], g), mix(P_[1], Q[1], g)];
          return (
            ln(20, 50, 320, 50) +
            ln(20, 126, 320, 126) +
            ln(112, 173.5, 214, 12) +
            tt(306, 42, '(d₁)', K[0], 13) +
            tt(306, 118, '(d₂)', K[0], 13) +
            sect(P_[0], P_[1], 28, 180, 180 + th, K[1], 0.85) +
            tt(P_[0] - 40, P_[1] + 24, deg + '°', K[1], 14) +
            (g > 0 ? sect(o[0], o[1], 28, 180, 180 + th, K[1], g === 1 && h > 0.98 ? 0.25 : 0.55) : '') +
            (h > 0 ? sect(Q[0], Q[1], 28, 180 + 180 * h, 180 + th + 180 * h, K[2], 0.85) : '') +
            tt(Q[0] + 48, Q[1] - 14, deg + '°', K[2], 14, p(3))
          );
        },
        s: [
          [`[a:${deg}°:1]`, 'Deux droites parallèles et une sécante. On connaît <1:un angle>.'],
          [
            `[a:${deg}°:1] = [b:${deg}°:1]`,
            "Comme les droites sont parallèles, l'angle glisse le long de la sécante sans changer. Ces deux angles sont <1:correspondants>."
          ],
          [`[b:${deg}°:1] = [c:?:2]`, "On fait un demi-tour autour du point du bas : c'est l'angle <2:opposé par le sommet>. Il est encore égal."],
          [`[a:${deg}°:1] = [c:${deg}°:3←a]`, "L'angle bleu du haut et l'<2:angle orange> du bas sont <2:alternes internes> : ils sont égaux."]
        ]
      };
    },
    n_parallelo: () => {
      const b: any = R(6, 9),
        h: any = R(3, 5),
        u: any = 21,
        X: any = 58,
        Y: any = 24,
        H: any = h * u,
        W: any = b * u,
        e: any = 42;
      return {
        h: 150,
        ms: 2800,
        d: (p?: any) => {
          const g: any = p(1);
          return (
            poly_(
              [
                [X + e, Y],
                [X + W + e, Y],
                [X + W, Y + H],
                [X, Y + H]
              ],
              CL[1],
              'none'
            ) +
            (g > 0.02
              ? poly_(
                  [
                    [X + e, Y],
                    [X, Y + H],
                    [X + e, Y + H]
                  ],
                  '#fff',
                  '#fff',
                  1,
                  3
                )
              : '') +
            poly_(
              [
                [X + e + W * g, Y],
                [X + W * g, Y + H],
                [X + e + W * g, Y + H]
              ],
              g > 0 ? CL[2] : CL[1],
              g > 0 ? K[2] : K[1],
              1,
              g > 0 ? 2.5 : 0.5
            ) +
            (g === 0
              ? poly_(
                  [
                    [X, Y + H],
                    [X + W, Y + H],
                    [X + W + e, Y],
                    [X + e, Y]
                  ],
                  'none',
                  K[1]
                )
              : g === 1
                ? poly_(
                    [
                      [X + e, Y],
                      [X + e + W, Y],
                      [X + e + W, Y + H],
                      [X + e, Y + H]
                    ],
                    'none',
                    K[3],
                    1,
                    3.5
                  )
                : '') +
            seg(X + e, Y, X + e, Y + H, 1, K[4], 3) +
            tt(X + e + 13, Y + H / 2 + 5, h, K[4], 16) +
            tt(X + W / 2 + e * g, Y + H + 18, b, K[1], 16)
          );
        },
        s: [
          [`base [b:${b}:1], hauteur [h:${h}:4]`, "La <4:hauteur> est perpendiculaire à la <1:base>. Ce n'est pas le côté penché."],
          ['', 'On coupe le <2:triangle> de gauche et on le recolle à droite.'],
          [`[b:${b}:1] × [h:${h}:4] = [z:${b * h}:3←b,h]`, `On obtient un <3:rectangle> de même aire : <1:base> × <4:hauteur>, soit <3:${b * h} cm²>.`]
        ]
      };
    },
    n_fracmul: () => {
      const [a, b, c, d]: any = pick([
          [2, 3, 3, 4],
          [1, 2, 3, 5],
          [3, 4, 2, 3],
          [2, 5, 1, 3]
        ]),
        S: any = 130,
        X: any = 105,
        Y: any = 10;
      return {
        h: 152,
        d: (p?: any) =>
          rc(X, Y, S, S, CL[5], 1, 2, K[5]) +
          PTS(b, (k?: any) => rc(X + (k * S) / b, Y, S / b, S, K[1], k < a ? 0.45 * p(0, k / b, (k + 1) / b) : 0, 0)) +
          PTS(b - 1, (k?: any) => ln(X + ((k + 1) * S) / b, Y, X + ((k + 1) * S) / b, Y + S, K[1], 2)) +
          PTS(a, (k?: any) =>
            PTS(d, (l?: any) => (l < c ? rc(X + (k * S) / b, Y + S - ((l + 1) * S) / d, S / b, S / d, K[3], 0.85 * p(1, l / d, (l + 1) / d), 0) : ''))
          ) +
          PTS(d - 1, (l?: any) => seg(X, Y + ((l + 1) * S) / d, X + S, Y + ((l + 1) * S) / d, p(1, 0, 0.5), K[2], 2)) +
          tt(X + S / 2, 151, '', K[1]),
        s: [
          [`{[a:${a}:1]|[b:${b}:1]}`, `On colorie <1:{${a}|${b}}> d'un carré.`],
          [`{[c:${c}:2]|[d:${d}:2]} de {[a:${a}:1]|[b:${b}:1]}`, `On coupe dans l'autre sens et on prend <2:{${c}|${d}}> de la partie bleue.`],
          [
            `{[c:${c}:2]|[d:${d}:2]} × {[a:${a}:1]|[b:${b}:1]} = {[n:${a * c}:3←c,a]|[m:${b * d}←d,b]}`,
            `En vert : <3:${a * c} cases> sur ${b * d}. On multiplie en haut et en bas.`
          ],
          [
            '2 × [t:3:2] = [z:6:3←t]',
            "Diviser 2 par {1|3} : dans 2, il y a <3:6 fois> un tiers. Diviser par une fraction, c'est multiplier par son <2:inverse>."
          ]
        ]
      };
    },
    n_pyram: () => {
      const B: any = 3 * R(3, 9),
        h: any = R(2, 7),
        X: any = 60,
        Y: any = 34,
        W: any = 92,
        H: any = 84,
        e: any = 30;
      return {
        h: 160,
        d: (p?: any) => {
          const nv: any = p(1, 0, 0.3) + p(2, 0, 0.5) + p(2, 0.5, 1),
            y: any = Y + H - H * (nv / 3);
          const f: any = op(
            nv > 0 ? 1 : 0,
            poly_(
              [
                [X, Y + H],
                [X + W, Y + H],
                [X + W, y],
                [X, y]
              ],
              CL[1],
              'none'
            ) +
              poly_(
                [
                  [X + W, Y + H],
                  [X + W + e, Y + H - 20],
                  [X + W + e, y - 20],
                  [X + W, y]
                ],
                '#A5D8FF',
                'none'
              ) +
              poly_(
                [
                  [X, y],
                  [X + W, y],
                  [X + W + e, y - 20],
                  [X + e, y - 20]
                ],
                '#74C0FC',
                'none'
              )
          );
          const P_: any = (x?: any, c?: any, o?: any) =>
            poly_(
              [
                [x, Y + H],
                [x + 60, Y + H],
                [x + 40, Y + H - 78]
              ],
              CL[c],
              K[c],
              o
            ) +
            poly_(
              [
                [x + 60, Y + H],
                [x + 80, Y + H - 16],
                [x + 40, Y + H - 78]
              ],
              CL[c],
              K[c],
              o
            );
          return (
            f +
            poly_(
              [
                [X, Y],
                [X + W, Y],
                [X + W, Y + H],
                [X, Y + H]
              ],
              'none'
            ) +
            poly_(
              [
                [X, Y],
                [X + e, Y - 20],
                [X + W + e, Y - 20],
                [X + W, Y]
              ],
              'none'
            ) +
            poly_(
              [
                [X + W, Y],
                [X + W + e, Y - 20],
                [X + W + e, Y + H - 20],
                [X + W, Y + H]
              ],
              'none'
            ) +
            P_(222, 2, 1) +
            tt(262, Y + H + 22, nv > 2.98 ? '3 fois' : nv > 1.98 ? '2 fois' : nv > 0.98 ? '1 fois' : 'pyramide', K[2], 15) +
            tt(X + W / 2 + 10, Y + H + 22, 'pavé droit', K[0], 14)
          );
        },
        s: [
          ['', 'Une <2:pyramide> et un pavé droit de même base et de même hauteur.'],
          ['', "On remplit la <2:pyramide> d'eau et on la vide dans le pavé droit : un tiers est plein."],
          ['pavé droit = [t:3:2] pyramides', 'Il faut la vider <2:3 fois> pour remplir le pavé droit.'],
          [
            `{[B:${B}:1] × [h:${h}:4]|[t:3:2]} = [z:${(B * h) / 3}:3←B,h]`,
            `Avec une <1:base de ${B} cm²> et une <4:hauteur de ${h} cm>, le volume est <3:${(B * h) / 3} cm³>.`
          ]
        ]
      };
    },
    n_ratio: () => {
      const [a, b]: any = pick([
          [2, 3],
          [1, 4],
          [3, 5],
          [2, 5],
          [1, 2]
        ]),
        n: any = a + b,
        k: any = R(3, 9),
        T: any = n * k,
        W: any = 288 / n;
      return {
        h: 124,
        d: (p?: any) =>
          rc(26, 14, 288, 40, CL[5], 1 - p(1), 5, K[5]) +
          tt(170, 41, T + ' €', K[0], 19, 1 - p(1, 0, 0.4)) +
          PTS(n, (j?: any) => {
            const g: any = p(3),
              x: any = 26 + j * W + (j < a ? -8 : 8) * g;
            return (
              rc(x, 14 + (j < a ? 0 : 0), W, 40, K[j < a ? 1 : 2], p(1, (j / n) * 0.7, (j / n) * 0.7 + 0.3), 4) +
              tt(x + W / 2, 41, k, '#fff', 17, p(2, (j / n) * 0.7, (j / n) * 0.7 + 0.3))
            );
          }) +
          tt(26 + (a * W) / 2 - 8, 84, a * k + ' €', K[1], 20, p(3, 0.5)) +
          tt(26 + a * W + (b * W) / 2 + 8, 84, b * k + ' €', K[2], 20, p(3, 0.5)),
        s: [
          [`[T:${T}] €, ratio [a:${a}:1] : [b:${b}:2]`, `On partage ${T} € selon le ratio <1:${a}> : <2:${b}>.`],
          [`[a:${a}:1] + [b:${b}:2] = [n:${n}←a,b] parts`, `On coupe la somme en ${n} parts égales : <1:${a}> bleues, <2:${b}> orange.`],
          [`{[T:${T}]|[n:${n}]} = [k:${k}:3←T,n]`, `Chaque part vaut <3:${k} €>.`],
          [`[a:${a}:1] × ${k} = [u:${a * k}:1←a] et [b:${b}:2] × ${k} = [v:${b * k}:2←b]`, `Les deux personnes reçoivent <1:${a * k} €> et <2:${b * k} €>.`]
        ]
      };
    },
    n_premiers: () => {
      const [n, l]: any = pick([
        [60, [2, 2, 3, 5]],
        [84, [2, 2, 3, 7]],
        [90, [2, 3, 3, 5]],
        [126, [2, 3, 3, 7]]
      ]);
      let r: any = n;
      const Q: any = [n];
      l.forEach((f?: any) => {
        r /= f;
        Q.push(r);
      });
      const X: any = (k?: any) => 60 + k * 62,
        Y: any = (k?: any) => 24 + k * 38;
      return {
        h: 168,
        d: (p?: any, i?: any) => {
          let s: any = '';
          for (let k: any = 0; k < 3; k++) {
            const g: any = p(k + 1),
              x: any = X(k),
              y: any = Y(k);
            s +=
              op(
                g,
                ln(x, y + 12, x - 26, y + 34, K[5], 2.5) +
                  ln(x, y + 12, x + 48, y + 34, K[5], 2.5) +
                  ci(x - 28, y + 44, 15, K[3]) +
                  tt(x - 28, y + 50, l[k], '#fff', 16)
              ) +
              (k === 2 ? op(g, ci(X(3), Y(3) + 6, 15, K[3]) + tt(X(3), Y(3) + 12, l[3], '#fff', 16)) : op(g, tt(X(k + 1), Y(k + 1) + 8, Q[k + 1], K[1], 18)));
          }
          return tt(X(0), Y(0) + 6, n, K[1], 20) + s;
        },
        s: [
          [`[n:${n}:1]`, `On veut écrire <1:${n}> comme un produit de nombres premiers.`],
          [`${n} = [a:${l[0]}:3] × [q:${Q[1]}:1]`, `${n} est divisible par <3:${l[0]}>. On garde ce nombre premier.`],
          [`${n} = [a:${l[0]}:3] × [b:${l[1]}:3←q] × [q2:${Q[2]}:1←q]`, `On recommence avec ${Q[1]} : il est divisible par <3:${l[1]}>.`],
          [
            `${n} = [a:${l[0]}:3] × [b:${l[1]}:3] × [c:${l[2]}:3←q2] × [e:${l[3]}:3←q2]`,
            `${Q[2]} = <3:${l[2]}> × <3:${l[3]}>. Tous les facteurs sont premiers : c'est terminé.`
          ]
        ]
      };
    },
    n_dbl: () => {
      const a: any = R(2, 4),
        b: any = R(2, 5),
        S: any = 74,
        A: any = 26 + a * 4,
        B: any = 26 + b * 6,
        X: any = 96,
        Y: any = 22;
      return {
        h: 164,
        d: (p?: any) => {
          const Z: any = (x?: any, y?: any, w?: any, h?: any, c?: any, t?: any, o?: any) =>
            op(o, rc(x, y, w, h, CL[c], 1, 2, K[c]) + tt(x + w / 2, y + h / 2 + 6, t, K[c], 16));
          return (
            Z(X, Y, S, S, 1, '_x^2', 0.25 + 0.75 * p(1, 0, 0.5)) +
            Z(X + S, Y, B, S, 2, b + '_x', 0.25 + 0.75 * p(1, 0.5, 1)) +
            Z(X, Y + S, S, A, 2, a + '_x', 0.25 + 0.75 * p(2, 0, 0.5)) +
            Z(X + S, Y + S, B, A, 4, a * b, 0.25 + 0.75 * p(2, 0.5, 1)) +
            tt(X + S / 2, 15, '_x', K[1], 16) +
            tt(X + S + B / 2, 15, b, K[2], 16) +
            tt(X - 14, Y + S / 2 + 5, '_x', K[1], 16) +
            tt(X - 14, Y + S + A / 2 + 5, a, K[2], 16)
          );
        },
        s: [
          [`([x:_x:1] + ${a})([y:_x:1] + ${b})`, `C'est l'aire d'un grand rectangle : _x + ${a} d'un côté, _x + ${b} de l'autre.`],
          [`[u:_x^{2}:1] + [v:${b}_x:2] + …`, `On multiplie _x par chaque terme : <1:_x × _x>, puis <2:_x × ${b}>.`],
          [`[u:_x^{2}:1] + [v:${b}_x:2] + [w:${a}_x:2] + [t:${a * b}:4]`, `On multiplie ${a} par chaque terme : <2:${a} × _x>, puis <4:${a} × ${b}>.`],
          [`[u:_x^{2}:1] + [s:${a + b}_x:3←v,w] + [t:${a * b}:4]`, `Les deux rectangles orange se regroupent : ${b}_x + ${a}_x = <3:${a + b}_x>.`]
        ]
      };
    },
    n_nul: () => {
      const a: any = R(1, 4),
        b: any = R(1, 3);
      return {
        h: 170,
        d: (p?: any, i?: any, t?: any) => {
          const r: any = rep_({ x0: -4, x1: 5, y0: -5, y1: 4, ux: 25, uy: 14, l: 46, h: 16, ly: 2 }),
            g: any = (f?: any, u?: any) => {
              const P_: any = [];
              for (let k: any = 0; k <= 60; k++) {
                const x: any = -4 + (9 * k) / 60,
                  y: any = f(x);
                if (y <= 4 && y >= -5) P_.push([r.X(x), r.Y(y)]);
              }
              return P_;
            };
          return (
            r.g +
            trace(
              g((x?: any) => x - a),
              p(1),
              K[1]
            ) +
            trace(
              g((x?: any) => x + b),
              p(2),
              K[2]
            ) +
            ci(r.X(a), r.Y(0), 7 * p(1, 0.7), K[1]) +
            ci(r.X(-b), r.Y(0), 7 * p(2, 0.7), K[2]) +
            op(
              p(3),
              `<circle cx="${r.X(a)}" cy="${r.Y(0)}" r="11" fill="none" stroke="${K[3]}" stroke-width="3"/><circle cx="${r.X(-b)}" cy="${r.Y(0)}" r="11" fill="none" stroke="${K[3]}" stroke-width="3"/>`
            )
          );
        },
        s: [
          [`([u:_x − ${a}:1])([v:_x + ${b}:2]) = 0`, "Un produit est nul dès que <1:l'un> ou <2:l'autre> des facteurs est nul."],
          [`[u:_x − ${a}:1] = 0 : [s:_x = ${a}:1←u]`, `La droite <1:_y = _x − ${a}> coupe l'axe horizontal en <1:${a}> : le premier facteur vaut 0.`],
          [`[v:_x + ${b}:2] = 0 : [t:_x = −${b}:2←v]`, `La droite <2:_y = _x + ${b}> coupe l'axe horizontal en <2:−${b}> : le second facteur vaut 0.`],
          [`[t:−${b}:3] et [s:${a}:3]`, `L'équation a deux solutions : <3:−${b}> et <3:${a}>.`]
        ]
      };
    },
    n_lin: () => {
      const a: any = pick([2, 3]),
        x1: any = 1,
        x2: any = a === 2 ? 4 : 3;
      return {
        h: 212,
        d: (p?: any, i?: any) => {
          const r: any = rep_({ x0: 0, x1: 5, y0: 0, y1: 9, ux: 36, uy: 19, l: 66, h: 18 }),
            M_: any = 9 / a;
          return (
            r.g +
            PTS(
              x2,
              (k?: any) =>
                ci(r.X(k + 1), r.Y(a * (k + 1)), 5.5 * p(1, (k / x2) * 0.8, (k / x2) * 0.8 + 0.2), K[2]) +
                op(
                  p(1, (k / x2) * 0.8, (k / x2) * 0.8 + 0.2),
                  ln(r.X(k), r.Y(a * k), r.X(k + 1), r.Y(a * k), K[1], 2.5) +
                    ln(r.X(k + 1), r.Y(a * k), r.X(k + 1), r.Y(a * (k + 1)), K[2], 3) +
                    tt(r.X(k + 1) + 15, r.Y(a * (k + 0.5)) + 5, '+' + a, K[2], 13)
                )
            ) +
            seg(r.X(0), r.Y(0), r.X(M_), r.Y(9), p(2), K[3], 3.5) +
            ci(r.X(0), r.Y(0), 6 * p(2), K[4])
          );
        },
        s: [
          [`${FXN}(_x) = [a:${a}:2]_x`, `Le prix de _x kg de fruits à <2:${a} €> le kilogramme.`],
          [`+1 kg : [a:+ ${a}:2] €`, `Chaque fois que l'on avance de <1:1>, on monte de <2:${a}>. Ce nombre est le coefficient.`],
          [`${FXN}(0) = 0`, "Les points sont alignés avec <4:l'origine> : c'est une situation de proportionnalité."],
          [`${FXN}(${x2}) = [a:${a}:2] × [x:${x2}:1] = [z:${a * x2}:3←a,x]`, `Pour trouver une image, on multiplie par le coefficient : <3:${a * x2}>.`]
        ]
      };
    },
    n_agr: () => {
      const k: any = pick([2, 3]),
        u: any = k === 2 ? 36 : 25;
      return {
        h: 164,
        ms: 2800,
        d: (p?: any, i?: any) => {
          const cu: any = (x?: any, y?: any, s?: any, c?: any, o: any = 1) => {
            const e: any = s * 0.4;
            return (
              poly_(
                [
                  [x, y],
                  [x + s, y],
                  [x + s, y + s],
                  [x, y + s]
                ],
                CL[c],
                K[c],
                o,
                1.6
              ) +
              poly_(
                [
                  [x, y],
                  [x + e, y - e],
                  [x + s + e, y - e],
                  [x + s, y]
                ],
                CL[c],
                K[c],
                o,
                1.6
              ) +
              poly_(
                [
                  [x + s, y],
                  [x + s + e, y - e],
                  [x + s + e, y + s - e],
                  [x + s, y + s]
                ],
                CL[c],
                K[c],
                o,
                1.6
              )
            );
          };
          let s: any = cu(30, 100, u, 1);
          const X: any = 140,
            Y: any = 144 - k * u,
            e: any = u * 0.4;
          for (let z: any = k - 1; z >= 0; z--)
            for (let l: any = k - 1; l >= 0; l--)
              for (let c: any = 0; c < k; c++) {
                const o: any = z === 0 && l === k - 1 ? p(1, c / k, (c + 1) / k) : z === 0 ? p(2, 0, 0.8) : p(3, (z - 1) / k, z / k + 0.2);
                s += o > 0.01 ? cu(X + c * u + z * e, Y + l * u - z * e, u, z === 0 && l === k - 1 ? 1 : z === 0 ? 2 : 4, o) : '';
              }
          return s + tt(30 + u / 2, 158, '1', K[1], 14) + tt(X + (k * u) / 2, 160, `× ${k}`, K[1], 15, p(1));
        },
        s: [
          [`coefficient [k:${k}:1]`, 'On agrandit ce petit cube.'],
          [`longueur : × [k:${k}:1]`, `L'arête est <1:${k} fois> plus longue : ${k} cubes alignés.`],
          [`aire : × [k:${k}:1] × ${k} = [z:${k * k}:2←k]`, `Une face contient ${k} rangées de ${k} : l'aire est multipliée par <2:${k * k}>.`],
          [`volume : × ${k} × ${k} × ${k} = [z:${k ** 3}:4]`, `Il y a ${k} couches comme celle-ci : le volume est multiplié par <4:${k ** 3}>.`]
        ]
      };
    },
    n_deux: () => ({
      h: 190,
      d: (p?: any) => {
        const N: any = [
            [40, 95],
            [140, 48],
            [140, 142],
            [250, 24],
            [250, 72],
            [250, 118],
            [250, 166]
          ],
          B: any = (a?: any, b?: any, q?: any, c?: any, w?: any) => seg(N[a][0] + 16, N[a][1], N[b][0] - 16, N[b][1], q, c, w),
          nd: any = (k?: any, t?: any, o?: any, c: any = 0) => op(o, ci(N[k][0], N[k][1], 15, c ? K[c] : K[1]) + tt(N[k][0], N[k][1] + 6, t, '#fff', 15)),
          h: any = p(3),
          pr_: any = (x?: any, y?: any, o?: any, c?: any) => fsv(x, y - 6, 1, 2, c, 12, o);
        return (
          ci(N[0][0], N[0][1], 8, INK) +
          B(0, 1, p(0), h ? K[3] : K[1], h ? 5 : 3) +
          B(0, 2, p(0), K[1], 3) +
          nd(1, 'P', p(0, 0.6), h ? 3 : 0) +
          nd(2, 'F', p(0, 0.6)) +
          B(1, 3, p(1), h ? K[3] : K[1], h ? 5 : 3) +
          B(1, 4, p(1), K[1], 3) +
          B(2, 5, p(1), K[1], 3) +
          B(2, 6, p(1), K[1], 3) +
          nd(3, 'P', p(1, 0.6), h ? 3 : 0) +
          nd(4, 'F', p(1, 0.6)) +
          nd(5, 'P', p(1, 0.6)) +
          nd(6, 'F', p(1, 0.6)) +
          pr_(82, 60, p(2), h ? K[3] : K[2]) +
          pr_(82, 138, p(2), K[2]) +
          pr_(192, 26, p(2), h ? K[3] : K[2]) +
          pr_(196, 74, p(2), K[2]) +
          pr_(192, 120, p(2), K[2]) +
          pr_(192, 168, p(2), K[2]) +
          ['PP', 'PF', 'FP', 'FF'].map((t?: any, k?: any) => tt(300, N[k + 3][1] + 6, t, k || !h ? K[0] : K[3], 17, p(1, 0.7))).join('')
        );
      },
      s: [
        ['1^{er} lancer', 'On lance une pièce : pile (P) ou face (F).'],
        ['4 résultats', 'On la relance. Chaque branche se divise encore en deux.'],
        ['[a:{1|2}:2] sur chaque branche', 'La pièce est équilibrée : on écrit <2:un demi> sur chaque branche.'],
        ['[a:{1|2}:3] × [b:{1|2}:3] = [z:{1|4}:3←a,b]', 'Pour « deux fois pile », on suit le <3:chemin vert> et on multiplie : un quart.']
      ]
    })
  });
})();
