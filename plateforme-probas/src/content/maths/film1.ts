/* Contenu migré depuis Maths en série (src/film1.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { FI, ci, K, tt, rc, CL, seg, mix, dro, op, arc, fle, poly_ } from './film';
import { R, pick, nf, FR, shuffle } from './content';
import { VIO, ln, INK } from './figures';
/* ===== Explications animées : collège ===== */
export const PTS: any = (n?: any, f?: any) => Array.from({ length: n }, (_?: any, k?: any) => f(k)).join('');
Object.assign(FI, {
  tables: () => {
    const a: any = R(6, 9),
      b: any = pick([7, 8, 9]),
      r: any = b - 5;
    const Y: any = (l?: any) => 18 + l * 17;
    return {
      h: 178,
      d: (p?: any) => {
        const g: any = p(1) * 26;
        return (
          PTS(a * b, (k?: any) => {
            const l: any = Math.floor(k / b),
              c: any = k % b,
              dr: any = c >= 5;
            return ci(78 + c * 19 + (dr ? g : 0), Y(l), 7 * p(0, (k / a / b) * 0.8, (k / a / b) * 0.8 + 0.2), p(1) > 0.5 ? K[dr ? 2 : 1] : VIO);
          }) +
          tt(78 + 38, Y(a) + 8, a * 5, K[1], 17, p(2)) +
          tt(78 + 5 * 19 + g + (r - 1) * 9.5, Y(a) + 8, a * r, K[2], 17, p(3))
        );
      },
      s: [
        [`[a:${a}] × [b:${b}] = ?`, `On range des points en ${a} lignes de ${b}. Combien y en a-t-il ?`],
        [`[a:${a}] × ([c:5:1←b] + [d:${r}:2←b])`, `On coupe chaque ligne : ${b}, c'est <1:5> et encore <2:${r}>.`],
        [`[p:${a * 5}:1←a,c] + [a:${a}] × [d:${r}:2]`, `La partie bleue est facile : ${a} × 5 = <1:${a * 5}>.`],
        [`[p:${a * 5}:1] + [q:${a * r}:2←a,d]`, `La partie orange : ${a} × ${r} = <2:${a * r}>.`],
        [`${a} × ${b} = [z:${a * b}:3←p,q]`, `On réunit les deux parties : <3:${a * b}> points.`]
      ]
    };
  },
  decimaux: () => {
    const cx: any = [110, 175, 230],
      T_: any = (r?: any, c?: any, v?: any, col?: any, o?: any, dy: any = 0) => tt(cx[c], 62 + r * 38 + dy, v, col, 27, o);
    return {
      h: 178,
      d: (p?: any) =>
        ['unités', 'dixièmes', 'centièmes']
          .map((n?: any, c?: any) => rc(cx[c] - 28 + (c ? 0 : 0), 8, 56, 150, CL[[1, 2, 4][c]], 0.75, 8) + tt(cx[c], 24, n, K[[1, 2, 4][c]], 11.5))
          .join('') +
        T_(0, 0, 3, K[1], p(0), -30 * (1 - p(0))) +
        T_(0, 1, 6, K[2], p(0, 0.2), -30 * (1 - p(0, 0.2))) +
        T_(1, 0, 1, K[1], p(1), -30 * (1 - p(1))) +
        T_(1, 1, 7, K[2], p(1, 0.2), -30 * (1 - p(1, 0.2))) +
        T_(1, 2, 5, K[4], p(1, 0.4), -30 * (1 - p(1, 0.4))) +
        tt(143, 62, ',', K[0], 30, p(0)) +
        tt(143, 100, ',', K[0], 30, p(1)) +
        T_(0, 2, 0, K[4], p(2)) +
        tt(70, 100, '+', K[0], 24, p(1)) +
        seg(78, 112, 262, 112, p(3)) +
        T_(2, 2, 5, K[3], p(3, 0.4), -20 * (1 - p(3, 0.4))) +
        T_(2, 1, 3, K[3], p(4, 0.1, 0.5)) +
        tt(mix(cx[1], cx[0], p(4, 0.5)), mix(130, 40, p(4, 0.5)), '1', K[4], 15, p(4, 0.3, 0.6)) +
        T_(2, 0, 5, K[3], p(5)) +
        tt(143, 138, ',', K[3], 30, p(5)),
      s: [
        ['[a:3,6:1] + [b:1,75:2]', "Chaque chiffre a sa colonne. On place d'abord 3,6."],
        ['[a:3,6:1] + [b:1,75:2]', "On place 1,75 dessous. Les virgules sont l'une sous l'autre."],
        ['[a:3,6][o:0:4] + [b:1,75]', "3,6 n'a pas de centièmes : on écrit <4:0>. Le nombre ne change pas."],
        ['[a:3,60] + [b:1,75]', 'Centièmes : 0 + 5 = <3:5>.'],
        ['[a:3,60] + [b:1,75]', 'Dixièmes : 6 + 7 = 13. On écrit <3:3> et on avance <4:1> vers les unités.'],
        ['[a:3,60] + [b:1,75] = [z:5,35:3←a,b]', 'Unités : 1 + 3 + 1 = <3:5>. Le résultat est 5,35.']
      ]
    };
  },
  priorites: () => {
    const a: any = R(3, 6),
      b: any = R(2, 3),
      c: any = R(4, 6);
    return {
      h: 150,
      d: (p?: any) =>
        PTS(a, (k?: any) => ci(mix(40, 28, p(3)) + (k % 2) * 20, 40 + Math.floor(k / 2) * 20, 8 * p(0, k * 0.08, k * 0.08 + 0.3), K[1])) +
        PTS(b * c, (k?: any) => ci(120 + (k % c) * 24, 40 + Math.floor(k / c) * 26, 8 * p(0, 0.3 + k * 0.03, 0.6 + k * 0.03), K[2])) +
        (p(1) > 0
          ? `<rect x="104" y="22" width="${c * 24 + 8}" height="${b * 26 + 8}" rx="12" fill="none" stroke="${K[2]}" stroke-width="3" stroke-dasharray="${900 * p(1)} 900"/>`
          : '') +
        tt(108 + c * 12, 50 + b * 26, b * c, K[2], 20, p(2)) +
        tt(50, 130, a, K[1], 20, p(3)),
      s: [
        [`[a:${a}:1] + [b:${b}:2] × [c:${c}:2]`, `Il y a <1:${a}> points seuls, puis <2:${b} rangées de ${c}>.`],
        [`[a:${a}:1] + [b:${b}:2] [m:×:4] [c:${c}:2]`, `La multiplication forme un bloc. On calcule ce bloc en premier.`],
        [`[a:${a}:1] + [p:${b * c}:2←b,c]`, `Le bloc orange vaut ${b} × ${c} = <2:${b * c}>.`],
        [`[z:${a + b * c}:3←a,p]`, `On ajoute les ${a} points bleus : ${a} + ${b * c} = <3:${a + b * c}>.`],
        [
          `[u:(${a} + ${b}):4] × ${c} = [w:${(a + b) * c}:4]`,
          `Attention : commencer par l'addition donnerait <4:${(a + b) * c}>. Ce ne serait pas le bon nombre de points.`
        ]
      ]
    };
  },
  rel_add: () => {
    const s: any = -R(2, 5),
      a: any = R(3, 7),
      m: any = s + a,
      b: any = R(2, 4),
      e: any = m - b,
      D: any = dro(-6, 6, 1, 110);
    return {
      h: 145,
      d: (p?: any) =>
        D.g +
        ci(D.X(s), 110, 7 * p(0), K[1]) +
        op(1 - 0.8 * p(3, 0, 0.3), arc(D.X(s), D.X(m), 104, 38, p(1), K[3], `+ ${a}`)) +
        arc(D.X(m), D.X(e), 104, 26, p(3), K[4], `− ${b}`) +
        ci(D.X(p(3) > 0.9 ? e : m), 110, 7 * Math.max(p(1, 0.8), 0), K[2]) +
        tt(170, 20, p(2) > 0.5 && p(3) < 0.1 ? 'ajouter un négatif = reculer' : '', K[4], 14, p(2)),
      s: [
        [`[s:${nf(s)}:1] + ${a}`, `On se place sur <1:${nf(s)}>.`],
        [`[s:${nf(s)}:1] + [a:${a}:3] = [m:${nf(m)}:2←s,a]`, `Ajouter un nombre positif, c'est avancer vers la droite de <3:${a}>.`],
        [`[m:${nf(m)}:2] + [b:(−${b}):4]`, `Et maintenant, comment ajouter <4:−${b}> ?`],
        [`[m:${nf(m)}:2] [b:− ${b}:4] = [e:${nf(e)}:3←m,b]`, `Ajouter un nombre négatif, c'est reculer. On arrive sur <3:${nf(e)}>.`]
      ]
    };
  },
  rel_mul: () => {
    const a: any = R(2, 3),
      b: any = R(2, 4),
      P: any = a * b,
      D: any = dro(-12, 12, 3, 105, 20, 314, 1);
    return {
      h: 145,
      d: (p?: any) =>
        D.g +
        op(
          1 - 0.75 * p(1, 0, 0.3),
          PTS(a, (k?: any) => arc(D.X(-b * k), D.X(-b * (k + 1)), 100, 24, p(0, k / a, (k + 1) / a), K[4], p(1) ? '' : '− ' + b, 13))
        ) +
        fle(170, 60, D.X(-P), 60, p(1), K[4], 5) +
        (p(2) > 0 ? `<g transform="rotate(${-180 * p(2)} ${D.X(0)} 60)">${fle(D.X(0), 60, D.X(-P), 60, 1, K[3], 5)}</g>` : '') +
        tt(D.X(-P), 48, '−' + P, K[4], 17, p(1, 0.5)) +
        tt(D.X(P), 48, '+' + P, K[3], 17, p(2, 0.7)),
      s: [
        [`[a:${a}:1] × [b:(−${b}):4]`, `${a} fois −${b} : on recule ${a} fois de <4:${b}>.`],
        [`[a:${a}:1] × [b:(−${b}):4] = [z:−${P}:4←a,b]`, `On arrive sur <4:−${P}>. Signes contraires : le produit est négatif.`],
        [`[a:(−${a}):4] × [b:(−${b}):4] = [z:+${P}:3←a,b]`, `Le second signe − fait faire demi-tour à la flèche : <3:+${P}>.`],
        ['(+) × (−) = [n:−:4]<br>(−) × (−) = [q:+:3]', 'Signes contraires : <4:négatif>. Même signe : <3:positif>.']
      ]
    };
  },
  frac_simpl: () => {
    const [a, b, k]: any = pick([
        [3, 4, 2],
        [2, 3, 3],
        [2, 5, 2],
        [3, 5, 2]
      ]),
      n: any = b * k,
      w: any = 300 / n;
    return {
      h: 120,
      d: (p?: any) =>
        PTS(n, (q?: any) => rc(20 + q * w, 30, w, 50, q < a * k * p(0) ? K[1] : CL[5], 1, 0)) +
        PTS(n - 1, (q?: any) => ((q + 1) % k ? seg(20 + (q + 1) * w, 30, 20 + (q + 1) * w, 80, 1, q + 1 < a * k ? K[1] : CL[5], 3 * p(2)) : '')) +
        PTS(b, (q?: any) =>
          p(1) > 0
            ? `<path d="M${22 + q * w * k} 90 q${(w * k) / 2 - 2} 14 ${w * k - 4} 0" fill="none" stroke="${K[2]}" stroke-width="3" opacity="${p(1)}"/>`
            : ''
        ),
      s: [
        [`{[a:${a * k}:1]|[b:${n}]}`, `La bande est coupée en ${n} parts égales. On en colorie <1:${a * k}>.`],
        [`{[a:${a * k}:1]|[b:${n}]}`, `On regroupe les parts par <2:${k}>. ${a * k} et ${n} sont dans la table de ${k}.`],
        [`{[a:${a * k}:1]|[b:${n}]} = {[a2:${a}:1←a]|[b2:${b}:2←b]}`, `Il reste <1:${a}> grandes parts coloriées sur <2:${b}>.`],
        [`{${a * k}|${n}} = {[a2:${a}:3]|[b2:${b}:3]}`, "La partie coloriée n'a pas changé : les deux fractions sont égales."]
      ]
    };
  },
  frac_quant: () => {
    const [a, b]: any = pick([
        [2, 5],
        [3, 4],
        [2, 3],
        [3, 5]
      ]),
      q: any = R(3, 4),
      N: any = b * q,
      gx: any = 300 / b;
    return {
      h: 130,
      d: (p?: any) =>
        PTS(b, (g?: any) => rc(20 + g * gx, 14, gx - 6, 76, g < a && p(2) > g / a ? CL[1] : CL[5], p(1), 10, g < a && p(2) > g / a ? K[1] : '#fff')) +
        PTS(N, (k?: any) => {
          const g: any = Math.floor(k / q),
            r: any = k % q;
          return ci(
            mix(28 + k * (290 / N), 20 + g * gx + gx / 2 - 3 + (r % 2 ? 12 : -12), p(1)),
            mix(50, 36 + Math.floor(r / 2) * 30, p(1)),
            7.5 * p(0, (k / N) * 0.7, (k / N) * 0.7 + 0.3),
            g < a && p(2) > g / a ? K[1] : VIO
          );
        }) +
        PTS(b, (g?: any) => tt(17 + g * gx + gx / 2, 112, q, g < a && p(2) > 0.5 ? K[1] : K[2], 17, p(1, 0.6))),
      s: [
        [`{[a:${a}:1]|[b:${b}:2]} de [n:${N}]`, `Voici ${N} jetons. On veut en prendre les ${FR(a, b)}.`],
        [`{[n:${N}]|[b:${b}:2]} = [q:${q}:2←n,b]`, `Le dénominateur <2:${b}> partage les jetons en ${b} groupes égaux de <2:${q}>.`],
        [`[a:${a}:1] × [q:${q}:2]`, `Le numérateur <1:${a}> dit combien de groupes on prend.`],
        [`[a:${a}:1] × [q:${q}:2] = [z:${a * q}:3←a,q]`, `On a pris <3:${a * q}> jetons.`]
      ]
    };
  },
  frac_add: () => {
    const c: any = pick([1, 3]),
      w: any = 36;
    return {
      h: 150,
      d: (p?: any) =>
        PTS(4, (k?: any) => rc(26 + k * 72, 12, 72, 38, k ? CL[5] : K[1], p(0), 0)) +
        PTS(8, (k?: any) => rc(26 + k * w, 62, w, 38, k < c ? K[2] : CL[5], p(0, 0.4), 0)) +
        PTS(4, (k?: any) => seg(26 + k * 72 + 36, 12, 26 + k * 72 + 36, 50, p(1), '#fff', 3)) +
        PTS(8, (k?: any) => rc(26 + k * w, 112, w, 34, CL[5], p(2), 0)) +
        PTS(2, (k?: any) => rc(26 + k * w, mix(12, 112, p(2)), w, mix(38, 34, p(2)), K[1], p(2) > 0 ? 1 : 0, 0)) +
        PTS(c, (k?: any) => rc(26 + (k + 2 * p(2)) * w, mix(62, 112, p(2)), w, mix(38, 34, p(2)), K[2], p(2) > 0 ? 1 : 0, 0)),
      s: [
        [`{[a:1:1]|[b:4]} + {[c:${c}:2]|[d:8]}`, "Les parts n'ont pas la même taille : on ne peut pas encore les compter ensemble."],
        [`{[a:2:1]|[b:8:4]} + {[c:${c}:2]|[d:8]}`, "On coupe chaque quart en 2 : <1:un quart, c'est deux huitièmes>."],
        [`{[z:${2 + c}:3←a,c]|[y:8←b,d]}`, `Les parts ont la même taille. On les met bout à bout : 2 + ${c} = <3:${2 + c}> huitièmes.`],
        [`{1|4} + {${c}|8} = {[z:${2 + c}:3]|8}`, 'Le dénominateur donne la taille des parts : il ne change pas.']
      ]
    };
  },
  puissances: () => {
    const X: any = (n?: any, k?: any) => 170 + ((k - (2 ** n - 1) / 2) * 300) / 2 ** n,
      Y: any = (n?: any) => 20 + n * 40,
      C_: any = [0, 1, 2, 3];
    return {
      h: 162,
      d: (p?: any) =>
        [0, 1, 2].map((n?: any) => PTS(2 ** (n + 1), (k?: any) => seg(X(n, k >> 1), Y(n), X(n + 1, k), Y(n + 1), p(n), '#C9C6EA', 2.5))).join('') +
        [0, 1, 2, 3].map((n?: any) => PTS(2 ** n, (k?: any) => ci(X(n, k), Y(n), 10 * (n ? p(n - 1, 0.6) : 1), K[C_[n]]))).join(''),
      s: [
        ['[a:2:1]', 'Une branche se partage en <1:2>.'],
        ['[a:2:1] × [b:2:2] = [r:4←a,b]', 'Chacune se partage encore en 2 : 2 × 2 = <2:4>.'],
        ['[a:2:1] × [b:2:2] × [c:2:3] = [r:8←a,b,c]', 'Encore une fois : 2 × 2 × 2 = <3:8>.'],
        ['[z:2]^{[e:3:4←a,b,c]} = [r:8]', "On écrit 2 une seule fois. L'exposant <4:3> compte les facteurs."],
        ['2^{3} = 8, et non [w:6:4]', "Attention : 2^{3} n'est pas 2 × 3."]
      ]
    };
  },
  propor: () => {
    const a: any = R(3, 5),
      u: any = R(2, 4),
      b: any = a + R(2, 4),
      cx: any = [70, 170, 270];
    return {
      h: 170,
      d: (p?: any) =>
        tt(14, 66, 'kg', K[1], 15) +
        tt(14, 116, '€', K[2], 15) +
        [a, 1, b]
          .map((v?: any, k?: any) => {
            const o: any = k === 1 ? p(1) : k === 2 ? p(2) : p(0);
            return (
              rc(cx[k] - 34, 42, 78, 36, CL[1], o, 8) +
              rc(cx[k] - 34, 92, 78, 36, CL[2], o, 8) +
              tt(cx[k] + 5, 67, v, K[1], 20, o) +
              tt(cx[k] + 5, 117, k === 0 ? a * u : k === 1 ? u : b * u, k === 2 ? K[3] : K[2], 20, k === 0 ? o : k === 1 ? p(1, 0.6) : p(3, 0.6))
            );
          })
          .join('') +
        arc(75, 175, 38, 16, p(1), K[4], ':  ' + a) +
        arc(175, 275, 38, 16, p(2), VIO, '× ' + b) +
        arc(75, 175, 134, -16, p(1, 0.2), K[4]) +
        arc(175, 275, 134, -16, p(3), VIO, ''),
      s: [
        [`[a:${a}:1] kg coûtent [p:${a * u}:2] €`, `${a} kg de fruits coûtent <2:${a * u} €>. On cherche le prix de ${b} kg.`],
        [`{[p:${a * u}:2]|[a:${a}:1]} = [u:${u}:2←p,a]`, `On passe par 1 kg : on divise les deux lignes par <4:${a}>. 1 kg coûte <2:${u} €>.`],
        [`[u:${u}:2] × [b:${b}:1]`, `De 1 kg à ${b} kg, on multiplie par ${b}.`],
        [`[u:${u}:2] × [b:${b}:1] = [z:${b * u}:3←u,b]`, `On fait la même chose sur la ligne des prix : <3:${b * u} €>.`]
      ]
    };
  },
  pourcent: () => {
    const P: any = pick([200, 80, 150, 60]),
      r: any = pick([2, 3, 4]),
      w: any = 30;
    return {
      h: 120,
      d: (p?: any) =>
        PTS(10, (k?: any) =>
          rc(
            20 + k * w + (k >= 10 - r ? p(2) * 0 : 0),
            30 + (k >= 10 - r ? p(3) * 46 : 0),
            w,
            40,
            k >= 10 - r && p(2) > 0.3 ? K[4] : K[1],
            k >= 10 - r ? 1 - 0.45 * p(3) : 1,
            0
          )
        ) +
        op(1 - p(1), rc(20, 30, 300, 40, K[1], 1, 0) + tt(170, 56, P + ' €', '#fff', 18)) +
        PTS(10, (k?: any) => tt(35 + k * w, 55 + (k >= 10 - r ? p(3) * 46 : 0), nf(P / 10), '#fff', 13, p(1, 0.5))) +
        tt(170, 20, '100 %', K[0], 14, 1 - p(3)) +
        tt(20 + ((10 - r) * w) / 2, 20, (10 - r) * 10 + ' %', K[1], 15, p(3)),
      s: [
        [`[p:${P}:1] €`, `La bande entière représente le prix : <1:${P} €>, c'est 100 %.`],
        [`10 % de [p:${P}:1] = [d:${nf(P / 10)}:1←p]`, `On la coupe en 10 parts. Une part, c'est 10 %, soit <1:${nf(P / 10)} €>.`],
        [`[r:${r}:4] × [d:${nf(P / 10)}:1] = [e:${nf((P * r) / 10)}:4←r,d]`, `Une réduction de ${r * 10} %, c'est <4:${r} parts> : <4:${nf((P * r) / 10)} €>.`],
        [
          `[p:${P}:1] − [e:${nf((P * r) / 10)}:4] = [z:${nf(P - (P * r) / 10)}:3←p,e]`,
          `On enlève ces parts. Il reste ${100 - r * 10} % du prix : <3:${nf(P - (P * r) / 10)} €>.`
        ],
        [
          `[p:${P}:1] × [c:${nf(1 - r / 10)}:2] = [z:${nf(P - (P * r) / 10)}:3]`,
          `Plus rapide : garder ${100 - r * 10} %, c'est multiplier par <2:${nf(1 - r / 10)}>.`
        ]
      ]
    };
  },
  vitesse: () => {
    const v: any = pick([60, 80, 100]),
      X: any = (h?: any) => 24 + h * 110;
    return {
      h: 140,
      d: (p?: any) => {
        const h: any = p(0) + p(1) + 0.5 * p(2);
        return (
          rc(10, 84, 324, 26, '#5C5A78', 1, 6) +
          PTS(8, (k?: any) => rc(20 + k * 40, 95, 20, 4, '#fff', 0.8, 2)) +
          [0, 1, 2].map((k?: any) => ln(X(k), 112, X(k), 122) + tt(X(k), 137, k + ' h', K[0], 13)).join('') +
          arc(X(0), X(1), 74, 24, p(0), K[1], v + ' km') +
          arc(X(1), X(2), 74, 24, p(1), K[1], v + ' km') +
          arc(X(2), X(2.5), 74, 18, p(2), K[2], v / 2 + ' km', 14) +
          `<g transform="translate(${X(h)} 84)"><rect x="-17" y="-9" width="34" height="15" rx="5" fill="${K[4]}"/><rect x="-9" y="-17" width="18" height="10" rx="4" fill="${K[4]}"/><circle cx="-9" cy="7" r="5" fill="#222"/><circle cx="9" cy="7" r="5" fill="#222"/></g>`
        );
      },
      s: [
        [`[v:${v}:1] km en 1 h`, `À ${v} km/h, la voiture parcourt <1:${v} km> en 1 heure.`],
        [`2 × [v:${v}:1] = [d:${2 * v}:1←v]`, `Une heure de plus, encore ${v} km : <1:${2 * v} km> en 2 h.`],
        [`[d:${2 * v}:1] + [m:${v / 2}:2] = [z:${2.5 * v}:3←d,m]`, `30 min, c'est une demi-heure : la moitié de ${v}, soit <2:${v / 2} km>.`],
        [`[v:${v}:1] × [t:2,5:2] = [z:${2.5 * v}:3←v,t]`, `En une seule fois : vitesse × durée. 2 h 30 min s'écrit <2:2,5 h>.`]
      ]
    };
  },
  conversions: () => {
    const [n, dec]: any = pick([
        [3, 5],
        [4, 2],
        [7, 8]
      ]),
      u: any = ['km', 'hm', 'dam', 'm'],
      X: any = (k?: any) => 62 + k * 72;
    return {
      h: 130,
      d: (p?: any) =>
        u
          .map(
            (q?: any, k?: any) =>
              rc(X(k) - 34, 12, 68, 100, (k === 0 && p(0) > 0) || (k === 3 && p(2) > 0.5) ? CL[k ? 3 : 1] : CL[5], 1, 6) +
              tt(X(k), 32, q, k === 3 && p(2) > 0.5 ? K[3] : k === 0 ? K[1] : K[0], 15)
          )
          .join('') +
        tt(X(0), 84, n, K[1], 32, p(0), 'middle') +
        tt(X(1), 84, dec, K[1], 32, p(0, 0.3)) +
        tt(X(2), 84, 0, K[2], 32, p(1)) +
        tt(X(3), 84, 0, K[2], 32, p(1, 0.4)) +
        tt(mix(X(0), X(3), p(2)) + (p(2) >= 1 ? 27 : 32), 88 - 26 * Math.sin(Math.PI * 3 * p(2)) ** 2, ',', K[4], 38, p(0) * (1 - p(3))),
      s: [
        [`[a:${n},${dec}:1] km`, `On place <1:${n},${dec} km> : le chiffre des unités va dans la colonne km.`],
        [`[a:${n},${dec}:1] km`, "On complète les colonnes vides par des <2:0>, jusqu'aux mètres."],
        [`[a:${n},${dec}:1] km = … m`, "La <4:virgule> avance de 3 colonnes, de km jusqu'à m."],
        [`[a:${n},${dec}:1] km = [z:${n} ${dec}00:3←a] m`, `On lit <3:${n} ${dec}00 m>. C'est ${n},${dec} × 1 000.`]
      ]
    };
  },
  substitution: () => {
    const a: any = R(2, 5),
      b: any = R(1, 9),
      v: any = R(2, 6);
    return {
      h: 110,
      d: (p?: any) =>
        PTS(a, (k?: any) => {
          const x: any = 24 + k * 44;
          return (
            rc(x, 40, 38, 38, CL[1], 1, 7, K[1]) +
            tt(x + 19, 65, '_x', K[1], 20, 1 - p(1)) +
            tt(x + 19, 65 - 40 * (1 - p(1, k * 0.1, 0.5 + k * 0.1)), v, K[1], 20, p(1, k * 0.1, 0.5 + k * 0.1))
          );
        }) +
        rc(34 + a * 44, 40, 38, 38, CL[2], 1, 7, K[2]) +
        tt(53 + a * 44, 65, b, K[2], 20) +
        tt(24 + a * 22, 100, a * v, K[1], 18, p(2)),
      s: [
        [`[a:${a}] [m:×:4] [x:_x:1] + [b:${b}:2]`, `${a}_x, c'est ${a} boîtes <1:_x>. Le signe × est caché entre ${a} et _x.`],
        [`[a:${a}] × [v:${v}:1←x] + [b:${b}:2]`, `On sait que _x = ${v}. Chaque boîte _x reçoit le nombre <1:${v}>.`],
        [`[p:${a * v}:1←a,v] + [b:${b}:2]`, `On calcule la multiplication d'abord : ${a} × ${v} = <1:${a * v}>.`],
        [`[z:${a * v + b}:3←p,b]`, `On ajoute <2:${b}> : le résultat est <3:${a * v + b}>.`]
      ]
    };
  },
  reduire: () => {
    const a: any = R(2, 3),
      b: any = R(1, 3),
      c: any = R(1, 2),
      d: any = R(1, 3);
    return {
      h: 130,
      d: (p?: any) => {
        const g: any = p(1),
          P: any = (x?: any, y?: any, x2?: any, y2?: any, u?: any) =>
            u
              ? rc(mix(x, x2, g), mix(y, y2, g), 46, 26, K[1], 1, 6) + tt(mix(x, x2, g) + 23, mix(y, y2, g) + 19, '_x', '#fff', 17)
              : rc(mix(x, x2, g), mix(y, y2, g), 24, 26, K[2], 1, 6) + tt(mix(x, x2, g) + 12, mix(y, y2, g) + 18, 1, '#fff', 14);
        let s: any = '',
          x: any = 14;
        const G: any = [
          [a, 1, 0],
          [b, 0, 0],
          [c, 1, a],
          [d, 0, b]
        ];
        G.forEach(([n, u, st]: any, r?: any) => {
          const y: any = r < 2 ? 14 : 60;
          if (r === 2) x = 14;
          for (let k: any = 0; k < n; k++) {
            s += P(x, y, u ? 20 + (st + k) * 50 : 20 + (st + k) * 28, u ? 20 : 66, u);
            x += u ? 50 : 28;
          }
          x += 16;
        });
        return s + tt(20 + (a + c) * 50 + 14, 40, `${a + c}_x`, K[1], 19, p(2), 'start') + tt(20 + (b + d) * 28 + 14, 86, b + d, K[2], 19, p(3), 'start');
      },
      s: [
        [`[a:${a}_x:1] + [b:${b}:2] + [c:${c > 1 ? c : ''}_x:1] + [d:${d}:2]`, 'Deux sortes de pièces : les <1:_x> et les <2:nombres>.'],
        [`[a:${a}_x:1] + [c:${c > 1 ? c : ''}_x:1] + [b:${b}:2] + [d:${d}:2]`, 'On range les pièces par sorte.'],
        [`[p:${a + c}_x:1←a,c] + [b:${b}:2] + [d:${d}:2]`, `On compte les <1:_x> : ${a} + ${c} = <1:${a + c}>.`],
        [`[p:${a + c}_x:1] + [q:${b + d}:2←b,d]`, `On compte les <2:nombres> : ${b} + ${d} = <2:${b + d}>.`],
        [`[p:${a + c}_x:3] + [q:${b + d}:3]`, "On s'arrête là : une pièce bleue et une pièce orange ne se mélangent pas."]
      ]
    };
  },
  developper: () => {
    const k: any = R(3, 5),
      b: any = R(2, 4),
      W: any = 150,
      w: any = b * 24,
      h: any = k * 20;
    return {
      h: 166,
      d: (p?: any) => {
        const g: any = 22 * p(1);
        return (
          rc(50, 24, W, h, K[1], p(0), 3) +
          rc(50 + W + g, 24, w, h, K[2], p(0), 3) +
          tt(36, 28 + h / 2, k, K[4], 20) +
          tt(50 + W / 2, 18, '_x', K[1], 18) +
          tt(50 + W + g + w / 2, 18, b, K[2], 18) +
          tt(50 + W / 2, 31 + h / 2, `${k}_x`, '#fff', 22, p(2, 0.4)) +
          tt(50 + W + g + w / 2, 31 + h / 2, k * b, '#fff', 22, p(3, 0.4)) +
          arc(40, 50 + W / 2, 24 + h + 12, -10, p(2, 0, 0.5), K[4]) +
          arc(40, 50 + W + g + w / 2, 24 + h + 12, -16, p(3, 0, 0.5), K[4])
        );
      },
      s: [
        [`[k:${k}:4]([x:_x:1] + [b:${b}:2])`, `C'est l'aire d'un rectangle de largeur <4:${k}> et de longueur <1:_x> + <2:${b}>.`],
        [`[k:${k}:4]([x:_x:1] + [b:${b}:2])`, 'On sépare le rectangle en deux morceaux.'],
        [`[p:${k}_x:1←k,x] + [k:${k}:4] × [b:${b}:2]`, `<4:${k}> multiplie d'abord <1:_x> : aire bleue <1:${k}_x>.`],
        [`[p:${k}_x:1] + [q:${k * b}:2←k,b]`, `<4:${k}> multiplie aussi <2:${b}> : aire orange <2:${k * b}>.`],
        [`${k}(_x + ${b}) = [p:${k}_x:3] + [q:${k * b}:3]`, 'Les deux aires ensemble donnent la forme développée.']
      ]
    };
  },
  equations: () => {
    const a: any = R(2, 3),
      v: any = R(2, 5),
      b: any = R(1, 4),
      r: any = a * v + b;
    return {
      h: 172,
      d: (p?: any, i?: any, t?: any) => {
        const tr: any = i === 1 ? Math.sin(Math.min(1, t * 1.0) * Math.PI) * 5 : 0,
          B: any = (cx?: any, c?: any) => {
            let y: any = 118 + (cx < 170 ? -tr : tr);
            return `<g transform="translate(0 ${(y - 118).toFixed(1)})">${ln(cx, 118, cx, 118)}<path d="M${cx - 62} 118 q62 26 124 0 z" fill="#C9C6EA" stroke="${INK}" stroke-width="2"/>${c}</g>`;
          };
        let L: any = '',
          D_: any = '';
        for (let k: any = 0; k < a; k++)
          L += rc(34 + k * 34 - p(2) * 0, 84, 30, 30, CL[1], k ? 1 - 0.75 * p(3) : 1, 6, K[1]) + tt(49 + k * 34, 105, '_x', K[1], 18, k ? 1 - 0.75 * p(3) : 1);
        for (let k: any = 0; k < b; k++) L += ci(46 + a * 34 + (k % 2) * 17, 106 - Math.floor(k / 2) * 17 - 60 * p(1), 7.5, K[2], 1 - p(1, 0.5));
        for (let k: any = 0; k < r; k++) {
          const e: any = k >= a * v,
            g: any = Math.floor(k / v),
            q: any = k % v,
            c: any = k % 6,
            l: any = Math.floor(k / 6);
          const x0: any = 200 + c * 17,
            y0: any = 107 - l * 17;
          D_ += ci(
            e ? x0 : mix(x0, 192 + g * 38 + (q % 2) * 16, p(2)),
            e ? y0 - 60 * p(1) : mix(y0, 107 - Math.floor(q / 2) * 17, p(2)),
            7.5,
            e ? K[2] : p(2) > 0.5 && g === 0 ? K[3] : VIO,
            e ? 1 - p(1, 0.5) : g ? 1 - 0.75 * p(3) : 1
          );
        }
        return (
          ln(170, 140, 170, 165, INK, 5) +
          ln(140, 167, 200, 167, INK, 5) +
          `<line x1="84" y1="${134 - tr}" x2="256" y2="${134 + tr}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` +
          B(84, L) +
          B(246, D_)
        );
      },
      s: [
        [
          `[a:${a}_x:1] [b:+ ${b}:2] = [r:${r}]`,
          `À gauche : ${a} boîtes <1:_x> et <2:${b} bille${b > 1 ? 's' : ''}>. À droite : ${r} billes. La balance est en équilibre.`
        ],
        [`[a:${a}_x:1] = [r2:${r - b}←r,b]`, `On enlève <2:${b} bille${b > 1 ? 's' : ''}> de chaque côté : l'équilibre est conservé.`],
        [`[a:${a}_x:1] = [r2:${a * v}]`, `On partage les ${a * v} billes en ${a} groupes égaux, un par boîte.`],
        [`[x:_x:1←a] = {[r2:${a * v}]|${a}} = [z:${v}:3←r2]`, `Une boîte contient <3:${v}> billes : _x = ${v}.`]
      ]
    };
  },
  aires: () => {
    const b: any = 160,
      h: any = 100,
      x: any = 90,
      y: any = 16;
    return {
      h: 150,
      d: (p?: any) => {
        const a: any = 180 * p(1);
        return (
          poly_(
            [
              [x, y + h],
              [x + b, y + h],
              [x, y]
            ],
            CL[2],
            K[2],
            p(0)
          ) +
          (p(1) > 0
            ? `<g transform="rotate(${a} ${x + b / 2} ${y + h / 2})">${poly_(
                [
                  [x, y + h],
                  [x + b, y + h],
                  [x, y]
                ],
                CL[1],
                K[1],
                0.85
              )}</g>`
            : '') +
          (p(1) > 0.05
            ? poly_(
                [
                  [x, y + h],
                  [x + b, y + h],
                  [x, y]
                ],
                CL[2],
                K[2]
              )
            : '') +
          tt(x + b / 2, y + h + 21, '8 cm', K[1], 16) +
          tt(x - 8, y + h / 2 + 5, '5 cm', K[4], 16, 1, 'end') +
          (p(3) > 0
            ? op(
                p(3),
                poly_(
                  [
                    [x, y + h],
                    [x + b, y + h],
                    [x, y]
                  ],
                  K[3],
                  K[3]
                ) + tt(x + 48, y + 76, '20 cm²', '#fff', 17)
              )
            : '')
        );
      },
      s: [
        ['aire = ?', "On cherche l'aire du <2:triangle orange>."],
        ['aire = ?', "On fabrique une <1:copie> et on la tourne d'un demi-tour. Les deux forment un rectangle."],
        ['[b:8:1] × [h:5:4] = [r:40←b,h]', 'Aire du rectangle : <1:base> × <4:hauteur> = 40 cm².'],
        ['{[b:8:1] × [h:5:4]|2} = [z:20:3←b,h]', 'Le triangle est la moitié du rectangle : <3:20 cm²>.']
      ]
    };
  },
  pythagore: () => {
    const u: any = 17,
      bx: any = 150,
      by: any = 118,
      cs: any = [];
    for (let k: any = 0; k < 25; k++) cs.push(k);
    const nx: any = 4 / 5,
      ny: any = 3 / 5;
    return {
      h: 236,
      ms: 3000,
      d: (p?: any) => {
        const Ax: any = bx,
          Ay: any = by - 3 * u,
          Cx: any = bx + 4 * u,
          Cy: any = by; // triangle rectangle en (bx,by)
        const ex: any = [(Cx - Ax) / 5, (Cy - Ay) / 5],
          ey: any = [ex[1], -ex[0]],
          ang: any = (Math.atan2(Cy - Ay, Cx - Ax) * 180) / Math.PI;
        let s: any = '';
        for (let k: any = 0; k < 25; k++) {
          const bl: any = k < 9,
            r: any = bl ? k : k - 9,
            sx: any = bl ? bx - 3 * u + (r % 3) * u : bx + (r % 4) * u,
            sy: any = bl ? by - 3 * u + Math.floor(r / 3) * u : by + Math.floor(r / 4) * u,
            i: any = k % 5,
            j: any = Math.floor(k / 5),
            tx_: any = Ax + ex[0] * i + ey[0] * (j + 1),
            ty: any = Ay + ex[1] * i + ey[1] * (j + 1),
            q: any = p(3, k * 0.024, 0.4 + k * 0.024),
            o: any = bl ? p(1, r * 0.06, r * 0.06 + 0.3) : p(2, r * 0.04, r * 0.04 + 0.3);
          if (o > 0.01)
            s += `<rect width="${u - 1}" height="${u - 1}" fill="${K[bl ? 1 : 2]}" opacity="${o.toFixed(2)}" stroke="#fff" transform="translate(${mix(sx, tx_, q).toFixed(1)} ${mix(sy, ty, q).toFixed(1)}) rotate(${(ang * q).toFixed(1)})"/>`;
        }
        const f: any = (x?: any, y?: any, w?: any) =>
          `<rect x="${x}" y="${y}" width="${w}" height="${w}" fill="none" stroke="#B9B6CF" stroke-dasharray="4 4"/>`;
        return (
          op(p(1), f(bx - 3 * u, by - 3 * u, 3 * u)) +
          op(p(2), f(bx, by, 4 * u)) +
          s +
          poly_(
            [
              [Ax, Ay],
              [bx, by],
              [Cx, Cy]
            ],
            '#fff',
            INK,
            1,
            3
          ) +
          `<path d="M${bx} ${by - 9} h9 v9" fill="none" stroke="${INK}" stroke-width="2"/>` +
          tt(bx + 25, by - 14, '', K[0]) +
          tt(bx - 3 * u - 16, by - 20, '9', K[1], 20, p(1, 0.6)) +
          tt(bx + 4 * u + 20, by + 42, '16', K[2], 20, p(2, 0.6)) +
          tt(Cx + 62, Ay - 28, '25', K[3], 22, p(3, 0.8))
        );
      },
      s: [
        ['côtés : [a:3:1], [b:4:2] et [c:?:3]', "Un triangle rectangle. Les côtés de l'angle droit mesurent <1:3> et <2:4>."],
        ['[a:3:1]^{2} = [p:9:1←a]', 'On construit un carré sur le côté de 3 : <1:9 petits carrés>.'],
        ['[p:9:1] et [b:4:2]^{2} = [q:16:2←b]', 'On construit un carré sur le côté de 4 : <2:16 petits carrés>.'],
        ['[p:9:1] + [q:16:2] = [r:25:3←p,q]', 'Les 25 petits carrés remplissent exactement le carré du <3:grand côté>.'],
        ['[c:_c:3]^{2} = 25, donc _c = √25 = [z:5:3←c]', 'Le grand côté mesure <3:5>, car 5 × 5 = 25.']
      ]
    };
  },
  volumes: () => {
    const a: any = 4,
      b: any = 3,
      H: any = 3,
      u: any = 26,
      P: any = (x?: any, y?: any, z?: any) => [100 + x * u + y * 13, 150 - z * u - y * 11],
      cube: any = (x?: any, y?: any, z?: any, c?: any, o?: any) => {
        const A: any = (i?: any, j?: any, k?: any) => P(x + i, y + j, z + k);
        return (
          poly_([A(0, 0, 0), A(1, 0, 0), A(1, 0, 1), A(0, 0, 1)], CL[c], K[c], o, 1.6) +
          poly_([A(0, 0, 1), A(1, 0, 1), A(1, 1, 1), A(0, 1, 1)], '#fff', K[c], o, 1.6) +
          poly_([A(1, 0, 0), A(1, 1, 0), A(1, 1, 1), A(1, 0, 1)], K[c], K[c], o, 1.6)
        );
      };
    return {
      h: 178,
      d: (p?: any) => {
        let s: any = '';
        for (let z: any = 0; z < H; z++)
          for (let y: any = b - 1; y >= 0; y--)
            for (let x: any = 0; x < a; x++) {
              const n: any = (b - 1 - y) * a + x,
                o: any =
                  z === 0
                    ? y === 0
                      ? p(0, x * 0.2, x * 0.2 + 0.3)
                      : p(1, (y - 1) * 0.3 + x * 0.08, (y - 1) * 0.3 + x * 0.08 + 0.3)
                    : p(2, (z - 1) * 0.4 + n * 0.02, (z - 1) * 0.4 + n * 0.02 + 0.3);
              if (o > 0.01) s += cube(x, y, z + (1 - o) * 0.8, z === 0 ? 1 : z === 1 ? 2 : 4, o);
            }
        return s + tt(60, 146, '1re', K[1], 14, p(1)) + tt(60, 120, '2e', K[2], 14, p(2, 0.3)) + tt(60, 94, '3e', K[4], 14, p(2, 0.8));
      },
      s: [
        ['[a:4:1] cubes', 'Une rangée : <1:4 cubes> de 1 cm de côté.'],
        ['[a:4:1] × [b:3:1] = [c:12:1←a,b]', "3 rangées couvrent le fond : <1:12 cubes>. C'est l'aire de la base."],
        ['[c:12:1] × [h:3:4]', "On empile <4:3 couches> identiques : c'est la hauteur."],
        ['[c:12:1] × [h:3:4] = [z:36:3←c,h] cm³', 'Volume = aire de la base × hauteur = <3:36 cm³>.']
      ]
    };
  },
  moyenne: () => {
    const V_: any = pick([
        [2, 5, 8],
        [3, 4, 8],
        [1, 6, 8]
      ]),
      m: any = (V_[0] + V_[1] + V_[2]) / 3,
      u: any = 14;
    return {
      h: 150,
      d: (p?: any) => {
        let s: any = ln(50, 132, 290, 132);
        const all: any = [];
        V_.forEach((v?: any, c?: any) => {
          for (let k: any = 0; k < v; k++) all.push([c, k]);
        });
        const lib: any = [];
        V_.forEach((v?: any, c?: any) => {
          for (let k: any = v; k < m; k++) lib.push([c, k]);
        });
        let q: any = 0;
        all.forEach(([c, k]: any) => {
          let C2: any = c,
            K2: any = k;
          if (k >= m) [C2, K2] = lib[q++];
          const g: any = p(2, 0.1, 1);
          s += rc(
            mix(80 + c * 75, 80 + C2 * 75, g),
            mix(118 - k * u, 118 - K2 * u, g) - (k >= m ? 40 * Math.sin(Math.PI * g) : 0),
            44,
            u,
            K[[1, 2, 4][c]],
            p(0, c * 0.2 + k * 0.03, c * 0.2 + k * 0.03 + 0.3),
            3
          );
        });
        return (
          s +
          V_.map((v?: any, c?: any) => tt(102 + c * 75, 148, p(2) > 0.9 ? m : v, p(2) > 0.9 ? K[3] : K[[1, 2, 4][c]], 15)).join('') +
          seg(56, 132 - m * u, 286, 132 - m * u, p(3), K[3], 3, '7 6')
        );
      },
      s: [
        [`[a:${V_[0]}:1] ; [b:${V_[1]}:2] ; [c:${V_[2]}:4]`, "Trois personnes n'ont pas la même quantité."],
        [`[a:${V_[0]}:1] + [b:${V_[1]}:2] + [c:${V_[2]}:4] = [s:${3 * m}←a,b,c]`, `On met tout en commun : <0:${3 * m}>.`],
        [`{[s:${3 * m}]|3} = [z:${m}:3←s]`, 'On partage en parts égales : les blocs en trop comblent les trous.'],
        [`moyenne = [z:${m}:3]`, `La moyenne est le niveau obtenu quand tout le monde a la même part : <3:${m}>.`]
      ]
    };
  },
  mediane: () => {
    let v: any;
    do v = Array.from({ length: 7 }, () => R(3, 19));
    while (new Set(v).size < 7);
    const o: any = v.slice().sort((a?: any, b?: any) => a - b),
      X: any = (k?: any) => 14 + k * 45;
    return {
      h: 110,
      d: (p?: any) =>
        v
          .map((q?: any, k?: any) => {
            const r: any = o.indexOf(q),
              g: any = p(1),
              dy: any = -30 * Math.sin(Math.PI * g) * (r > k ? 1 : r < k ? -1 : 0),
              e: any = Math.min(r, 6 - r),
              f: any = e < 3 ? p(2, e * 0.3, e * 0.3 + 0.3) : 0,
              m: any = r === 3;
            const x: any = mix(X(k), X(r), g),
              y: any = 36 + dy;
            return (
              rc(x, y, 40, 44, m && p(3) > 0.2 ? K[3] : f > 0.5 ? (r < 3 ? K[1] : K[2]) : CL[5], p(0, k * 0.1, k * 0.1 + 0.3) * (1 - 0.55 * f), 9, INK) +
              tt(x + 20, y + 29, q, (m && p(3) > 0.2) || f > 0.5 ? '#fff' : K[0], 18, p(0, k * 0.1, k * 0.1 + 0.3))
            );
          })
          .join('') +
        tt(81, 102, '3 valeurs', K[1], 14, p(3)) +
        tt(261, 102, '3 valeurs', K[2], 14, p(3)),
      s: [
        ['', 'Une série de 7 valeurs dans le désordre.'],
        ['', "D'abord, on range les valeurs de la plus petite à la plus grande."],
        ['', 'On écarte une valeur de chaque côté, puis on recommence.'],
        [`médiane = [z:${o[3]}:3]`, `Il reste la valeur du milieu : <3:${o[3]}>. Il y a autant de valeurs <1:avant> que <2:après>.`]
      ]
    };
  },
  probas: () => {
    const a: any = R(2, 3),
      b: any = R(3, 5),
      n: any = a + b,
      B: any = Array.from({ length: n }, (_?: any, k?: any) => k),
      P0: any = shuffle(B);
    return {
      h: 170,
      d: (p?: any) =>
        op(1 - p(1, 0, 0.5), `<path d="M100 40 q70 -22 140 0 l16 92 q-86 36 -172 0 z" fill="#F0EEFF" stroke="${INK}" stroke-width="3"/>`) +
        seg(170 - n * 14, 92, 170 + n * 14, 92, p(2), INK, 3.5) +
        B.map((k?: any) => {
          const r: any = k < a,
            q: any = P0[k],
            sx: any = 122 + (q % 4) * 32,
            sy: any = 76 + Math.floor(q / 4) * 36,
            g: any = p(1),
            lx: any = 170 + (k - (n - 1) / 2) * 27;
          return (
            ci(mix(sx, lx, g), mix(sy, 122, g), 12, K[r ? 2 : 1]) +
            (r ? ci(mix(lx, 170 + (k - (a - 1) / 2) * 27, p(2)), mix(122, 66, p(2)), 12, K[2], p(2, 0, 0.1)) : '')
          );
        }).join(''),
      s: [
        ['', `Un sac contient <2:${a} boules orange> et <1:${b} boules bleues>. On en tire une au hasard.`],
        [`{?|[n:${n}]}`, `On compte toutes les boules : ${n} cas possibles. Ce nombre va en bas.`],
        [`{[a:${a}:2]|[n:${n}]}`, `On compte les boules <2:orange> : ${a} cas favorables. Ce nombre va en haut.`],
        [`P(orange) = {[a:${a}:3]|[n:${n}:3]}`, `On a <3:${a} chances sur ${n}> d'obtenir une boule orange.`]
      ]
    };
  },
  fonctions: () => {
    const a: any = R(2, 5),
      b: any = R(1, 6),
      v: any = R(2, 6),
      r: any = a * v + b;
    return {
      h: 118,
      d: (p?: any) => {
        const x: any = mix(20, 320, 0);
        return (
          rc(74, 34, 82, 54, CL[1], 1, 12, K[1]) +
          rc(186, 34, 82, 54, CL[2], 1, 12, K[2]) +
          tt(115, 68, '× ' + a, K[1], 21) +
          tt(227, 68, '+ ' + b, K[2], 21) +
          fle(4, 61, 72, 61, 1, '#C9C6EA') +
          fle(158, 61, 184, 61, 1, '#C9C6EA') +
          fle(270, 61, 334, 61, 1, '#C9C6EA') +
          [
            [p(1), 0, 34, v, K[4]],
            [p(2), 34, 171, a * v, K[1]],
            [p(3), 171, 304, r, K[3]]
          ]
            .map(([q, s, e, t, c]: any, k?: any, T?: any) => {
              const o: any = q > 0 && !(T[k + 1] && T[k + 1][0] > 0.5) ? 1 : 0;
              return op(o, ci(mix(s, e, q), 61 - 0, 17, c) + tt(mix(s, e, q), 67, q > 0.5 || !k ? t : T[k - 1][3], '#fff', 16));
            })
            .join('')
        );
      },
      s: [
        [`_f([x:_x:4]) = [a:${a}:1][y:_x:4] + [b:${b}:2]`, `La fonction _f est une machine : elle multiplie par <1:${a}>, puis elle ajoute <2:${b}>.`],
        [`_f([x:${v}:4←x]) = [a:${a}:1] × [y:${v}:4←x,y] + [b:${b}:2]`, `On cherche l'image de <4:${v}>. On met <4:${v}> à la place de chaque _x.`],
        [`_f(${v}) = [p:${a * v}:1←a,y] + [b:${b}:2]`, `D'abord la multiplication : ${a} × ${v} = <1:${a * v}>.`],
        [`_f(${v}) = [z:${r}:3←p,b]`, `Puis l'addition : ${a * v} + ${b} = <3:${r}>.`],
        [`_f([x:${v}:4]) = [z:${r}:3]`, `<3:${r}> est l'image de <4:${v}>. <4:${v}> est un antécédent de <3:${r}>.`]
      ]
    };
  }
});
