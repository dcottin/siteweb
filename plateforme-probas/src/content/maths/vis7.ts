/* Contenu migré depuis Maths en série (src/vis7.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { st_, bx_, VIS, cerc_ } from './vis1';
import { ln, INK } from './figures';
import { K, rc, CL, tt, mix, op, fle, ci, poly_ } from './film';
import { PTSn } from './lyc0';
import { pick, R, nf, rnd } from './content';
import { C3 } from './col3';
/* ===== V11 : schémas, animations et activités ajoutés en 3e ===== */
(() => {
  const st: any = st_,
    bx: any = bx_,
    inl: any = (s?: any) => s.replace(/<svg[^>]*>|<\/svg>/g, '');
  const lien: any = (A?: any, B?: any, p?: any, c?: any, w: any = 5) => ln(...A, A[0] + (B[0] - A[0]) * p, A[1] + (B[1] - A[1]) * p, K[c], w),
    inter: any = (A?: any, B?: any, t?: any) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
  /* fraction irréductible */
  const jet: any = (x?: any, y?: any, v?: any, c?: any, o: any = 1) => rc(x, y, 34, 30, CL[c], o, 7, K[c]) + tt(x + 17, y + 21, v, K[c], 17, o);
  const FA: any = [
    [36, 60, [2, 2, 3, 3], [2, 2, 3, 5], 3, 12],
    [30, 42, [2, 3, 5], [2, 3, 7], 2, 6],
    [28, 70, [2, 7, 2], [2, 7, 5], 2, 14],
    [45, 75, [3, 5, 3], [3, 5, 5], 2, 15],
    [40, 100, [2, 2, 5, 2], [2, 2, 5, 5], 3, 20],
    [24, 84, [2, 2, 3, 2], [2, 2, 3, 7], 3, 12]
  ];
  const fac: any = (F?: any, p?: any) => {
    const [n, d, A, B, m]: any = F,
      bar: any = 90 + A.length * 44;
    return (
      tt(48, 40, n, K[0], 20) +
      tt(48, 96, d, K[0], 20) +
      tt(82, 40, '=', K[0], 18) +
      tt(82, 96, '=', K[0], 18) +
      [A, B]
        .map((L?: any, j?: any) =>
          L.map((v?: any, k?: any) => jet(100 + k * 44, 20 + j * 56, v, k < m ? (p(1) ? 4 : 1) : p(2) ? 3 : 1, k < m && p(2) ? mix(1, 0.25, p(2)) : 1)).join('')
        )
        .join('') +
      (p(1) ? PTSn(m, (k?: any) => ln(117 + k * 44, 50, 117 + k * 44, 76, K[4], 2.5 * p(1), '4 3')).join('') : '')
    );
  };
  VIS('c_irred', {
    sc: () => [122, fac(FA[0], (k?: any) => (k < 2 ? 1 : 0)) + tt(300, 58, 'facteurs', K[4], 13) + tt(300, 76, 'communs', K[4], 13)],
    fi: () => {
      const F: any = pick(FA),
        [n, d, A, B, m, g]: any = F,
        a: any = n / g,
        b: any = d / g;
      return {
        h: 122,
        d: (p?: any) => (p(0) ? op(Math.max(0.15, p(0)), fac(F, p)) : ''),
        s: [
          [
            `${n} = ${A.slice()
              .sort((x?: any, y?: any) => x - y)
              .join(' × ')} et ${d} = ${B.slice()
              .sort((x?: any, y?: any) => x - y)
              .join(' × ')}`,
            `On décompose les deux nombres en <1:facteurs premiers>.`
          ],
          [`[g:${A.slice(0, m).join(' × ')}:4] = [h:${g}:4]`, `On repère les <4:facteurs communs>. Leur produit est ${g}.`],
          [`{${n}|${d}} = {[a:${a}:3] × [g:${g}:4]|[b:${b}:3] × [h:${g}:4]}`, `On divise en haut et en bas par <4:${g}>.`],
          [`{${n}|${d}} = {[a:${a}:3]|[b:${b}:3]}`, `Il ne reste <3:aucun facteur commun> : la fraction est irréductible.`]
        ]
      };
    },
    im: [
      100,
      () =>
        bx(14, 16, 104, 62, '48 crayons', 1, 15) +
        bx(130, 16, 104, 62, '36 gommes', 2, 15) +
        fle(242, 47, 270, 47, 1, K[5]) +
        rc(280, 20, 44, 54, '#fff', 1, 6, K[3]) +
        tt(302, 54, '?', K[3], 22)
    ],
    act: {
      t: 'Des sachets identiques',
      s: 'Une association a 48 crayons et 36 gommes. Elle veut préparer des sachets tous identiques, sans aucun objet restant.',
      q: 'Quel est le plus grand nombre de sachets possible ?',
      av: ['12', '6', '36'],
      m: {
        c: 'Trouver le plus grand nombre de sachets sans objet restant.',
        s: [['Nombre de sachets', 2, 20, 1, 5]],
        h: 132,
        d: (v?: any) => {
          const a: any = 48 % v,
            b: any = 36 % v;
          return (
            bx(20, 10, 140, 50, `${Math.floor(48 / v)} crayon${48 / v >= 2 ? 's' : ''}|par sachet`, 1, 15) +
            bx(180, 10, 140, 50, `${Math.floor(36 / v)} gomme${36 / v >= 2 ? 's' : ''}|par sachet`, 2, 15) +
            tt(90, 84, a ? `reste ${a}` : 'reste 0', a ? K[4] : K[3], 15) +
            tt(250, 84, b ? `reste ${b}` : 'reste 0', b ? K[4] : K[3], 15) +
            PTSn(a, (k?: any) => rc(90 - a * 3.5 + k * 7, 94, 4, 24, K[1], 1, 1)).join('') +
            PTSn(b, (k?: any) => rc(250 - b * 3.5 + k * 7, 100, 5, 10, K[2], 1, 1)).join('')
          );
        },
        b: (v?: any) => `<3:${v} sachets> : il reste ${48 % v} crayon${48 % v > 1 ? 's' : ''} et ${36 % v} gomme${36 % v > 1 ? 's' : ''}`,
        ok: (v?: any) => v === 12,
        non: 'Il reste des objets, ou bien on peut faire plus de sachets.',
        oui: '12 divise 48 et 36. Aucun nombre plus grand ne divise les deux.'
      },
      e: [
        st('{[[48]]|[[12]]} = § crayons', 'Combien y a-t-il de crayons par sachet ?', 4, '12 × ? = 48', 12),
        st('{[[36]]|[[12]]} = § gommes', 'Combien y a-t-il de gommes par sachet ?', 3, '12 × ? = 36', 12),
        st('{48|36} = {4|§}', 'Quel est le dénominateur de la fraction simplifiée ?', 3, 'On divise en haut et en bas par 12.', 12),
        st('Le seul diviseur commun à 4 et 3 est §', 'Quel est ce nombre ?', 1, 'Chercher un nombre qui divise 4 et 3.')
      ],
      c: "Le nombre 12 est le plus grand diviseur commun à 48 et 36. En divisant par 12, on obtient une fraction que l'on ne peut plus simplifier."
    },
    ap: {
      o: [
        'Nombre de sachets',
        'Nombre de crayons par sachet',
        [2, 4, 6, 12],
        (v?: any) => 48 / v,
        'Pourquoi ne peut-on pas faire 8 sachets ?',
        ['8 ne divise pas 36', '8 ne divise pas 48', '8 est trop petit']
      ],
      k: 'Une fraction est irréductible quand {{le seul diviseur commun}} au numérateur et au dénominateur est 1. On divise par {{le plus grand diviseur commun}}.',
      t: ['Quel est le plus grand diviseur commun à 20 et 30 ?', 10, '20 = 2 × 10 et 30 = 3 × 10']
    }
  });
  /* exposants négatifs */
  const D10: any = ['1 000', '100', '10', '1', '0,1', '0,01', '0,001'],
    OBJ: any = ['1 km', '1 hm', '1 dam', '1 m', '1 dm', '1 cm', '1 mm'],
    ech10: any = (e?: any, o: any = {}) =>
      PTSn(7, (k?: any) => {
        const n: any = 3 - k,
          x: any = 8 + k * 46.5,
          s: any = n === e,
          c: any = s ? 2 : n < 0 ? 4 : n > 0 ? 1 : 0;
        return (
          rc(x, 40, 43, 34, CL[c], 1, 5, K[c]) +
          tt(x + 21.5, 62, D10[k], K[c], k === 6 || k === 0 ? 12 : 14) +
          `<text x="${x + 18}" y="96" text-anchor="middle" font-size="15" font-weight="800" fill="${K[c]}">10<tspan font-size="11" dy="-6">${n < 0 ? '−' + -n : n}</tspan></text>` +
          (o.u ? tt(x + 21.5, 122, OBJ[k], K[c], 12.5) : '')
        );
      }).join('');
  VIS('c_pneg', {
    sc: () => [
      112,
      ech10(9) +
        PTSn(6, (k?: any) => `<path d="M${32 + k * 46.5} 36 q22 -20 42 0" fill="none" stroke="${K[2]}" stroke-width="2"/>`).join('') +
        tt(170, 18, 'à chaque pas : diviser par 10', K[2], 13)
    ],
    fi: () => {
      const n: any = R(2, 3);
      return {
        h: 106,
        d: (p?: any) => {
          const q: any = p(0) + p(1) * n,
            x: any = 8 + (2 + q) * 46.5 + 21;
          return ech10(p(2) ? -n : 9) + (p(3) ? '' : `<path d="M${x - 7} 22 h14 l-7 12 z" fill="${K[2]}"/>`);
        },
        s: [
          [`10^{1} = 10 ; 10^{0} = [a:1:1]`, `Quand l'exposant diminue de 1, on <2:divise par 10>. On arrive à 1.`],
          [`10^{−1} = {1|10} = [b:0,1:4]`, `On continue de la même façon : l'exposant devient <4:négatif>, le nombre reste <0:positif>.`],
          [`10^{−${n}} = {1|10^{[n:${n}:4]}}`, `Un exposant négatif donne l'<4:inverse> de la puissance.`],
          [`10^{−${n}} = {1|${10 ** n}} = [r:${nf(10 ** -n)}:3]`, `L'exposant <4:−${n}> correspond à ${n} chiffres après la virgule.`]
        ]
      };
    },
    im: [
      90,
      () =>
        ln(20, 50, 320, 50, INK, 3) +
        ln(20, 40, 20, 60, INK, 3) +
        ln(320, 40, 320, 60, INK, 3) +
        tt(170, 38, '1 m', K[0], 16) +
        rc(20, 64, 3, 14, K[2]) +
        tt(28, 77, '1 cm : quelle puissance de 10 ?', K[2], 14, 1, 'start')
    ],
    act: {
      t: 'Descendre sous le mètre',
      s: "On écrit les longueurs en mètres avec des puissances de 10. Un kilomètre s'écrit 10³ m. On cherche comment écrire un centimètre.",
      q: 'Quelle écriture peut convenir pour 1 cm = 0,01 m ?',
      av: ['10^{−2} m', '10² m', '−10² m'],
      m: {
        c: "Placer l'exposant qui correspond à 1 cm.",
        s: [['Exposant', -3, 3, 1, 1]],
        h: 132,
        d: (v?: any) => ech10(v, { u: 1 }),
        b: (v?: any) => `10^{${v < 0 ? '−' + -v : v}} m = <2:${v < 0 ? nf(10 ** v) : nf(10 ** v)} m>`,
        ok: (v?: any) => v === -2,
        non: 'Cet exposant ne donne pas 0,01 m.',
        oui: "En descendant de deux pas sous 1, on obtient 0,01. L'exposant est −2."
      },
      e: [
        st('10^{0} = §', 'Combien vaut 10 exposant 0 ?', 1, "C'est 10 divisé par 10.", 0),
        st('10^{−1} = {1|§}', 'Quel est le dénominateur ?', 10, '0,1 = un dixième', -1),
        st('10^{−2} = {1|§}', 'Quel est le dénominateur ?', 100, 'On divise encore par 10.', -2),
        st("1 mm = 10^{…} m avec l'exposant §", 'Quel est cet exposant ?', -3, '1 mm = 0,001 m', -3)
      ],
      c: 'En divisant par 10 à chaque pas, on dépasse 1 et on obtient 0,1, puis 0,01. Les exposants deviennent négatifs, mais les nombres restent positifs.'
    },
    ap: {
      o: [
        'Exposant',
        'Longueur en mètres',
        [-3, -1, 0, 2],
        (v?: any) => rnd(10 ** v, 4),
        "Quand l'exposant diminue de 1, que devient la longueur ?",
        ['Elle est divisée par 10', 'Elle diminue de 10', 'Elle devient négative']
      ],
      k: "Un exposant négatif donne {{l'inverse de la puissance}}. Le nombre obtenu est {{plus petit que 1}}, mais il reste positif.",
      t: ['Écrire 10^{−4} sous forme décimale.', 0.0001, 'Il y a 4 chiffres après la virgule.']
    }
  });
  /* identité remarquable et factorisation */
  const dec2: any = (a?: any, b?: any, u?: any, t?: any, x?: any, y?: any) => {
    const A: any = a * u,
      B: any = b * u,
      C: any = A - B,
      m: any = (P?: any, dx?: any, dy?: any) => P.map((q?: any) => [q[0] + dx, q[1] + dy]);
    return (
      rc(x, y + B, A, C, CL[1], 1, 0, K[1]) +
      `<g transform="translate(${(x + mix(0, A, t)).toFixed(1)} ${(y + mix(0, B, t)).toFixed(1)})">${t < 0.02 ? rc(0, 0, C, B, CL[2], 1, 0, K[2]) : `<g transform="translate(${(t * B).toFixed(1)} 0) rotate(${(90 * t).toFixed(1)})">${rc(0, 0, C, B, CL[2], 1, 0, K[2])}</g>`}</g>` +
      `<rect x="${x + C}" y="${y}" width="${B}" height="${B}" fill="none" stroke="${K[5]}" stroke-width="1.5" stroke-dasharray="4 3" opacity="${1 - t}"/>`
    );
  };
  VIS('c_ident', {
    sc: () => [
      150,
      dec2(5, 2, 20, 0, 24, 24) +
        tt(74, 142, 'a² − b²', K[0], 15) +
        tt(105, 16, 'b', K[5], 14) +
        tt(14, 98, 'a', K[1], 14) +
        fle(134, 84, 164, 84, 1, K[5]) +
        dec2(5, 2, 20, 1, 178, 24) +
        tt(248, 142, '(a + b)(a − b)', K[0], 15) +
        tt(228, 58, 'a', K[1], 14) +
        tt(298, 58, 'b', K[2], 14)
    ],
    fi: () => {
      const a: any = R(5, 8),
        b: any = R(2, 3),
        u: any = 100 / a;
      return {
        h: 126,
        d: (p?: any) =>
          (p(1) ? '' : rc(60, 14, 100, 100, CL[1], 1, 0, K[1]) + (p(0) > 0.5 ? rc(60 + (a - b) * u, 14, b * u, b * u, '#fff', 1, 0, K[4]) : '')) +
          (p(1) ? dec2(a, b, u, p(2), 60, 14) : '') +
          (p(3) ? tt(60 + ((a + b) * u) / 2, 14 + b * u - 6, `${a} + ${b}`, K[3], 14, p(3)) : ''),
        s: [
          [`[a:${a}²:1] − [b:${b}²:4]`, `On part d'un carré de côté <1:${a}> et on enlève un carré de côté <4:${b}>.`],
          [`${a * a} − ${b * b} = [r:${a * a - b * b}:3]`, `On coupe la figure restante en deux rectangles. L'aire ne change pas.`],
          [`hauteur : ${a} − ${b} = ${a - b}`, `On fait <2:tourner> la partie orange et on la colle à droite.`],
          [
            `${a}² − ${b}² = ([c:${a} + ${b}:3])(${a} − ${b}) = ${a + b} × ${a - b}`,
            `On obtient un rectangle de longueur <3:${a} + ${b}>. C'est l'identité a² − b² = (a + b)(a − b).`
          ]
        ]
      };
    },
    im: [
      112,
      () =>
        rc(40, 14, 80, 80, CL[1], 1, 0, K[1]) +
        tt(80, 60, '10 × 10', K[1], 15) +
        fle(134, 54, 174, 54, 1, K[5]) +
        rc(196, 26, 104, 56, CL[2], 1, 0, K[2]) +
        tt(248, 60, 'échange ?', K[2], 15)
    ],
    act: {
      t: 'Un échange de terrains',
      s: "Une personne possède un terrain carré de 10 m de côté. On lui propose un terrain rectangulaire : une dimension augmente de 3 m, l'autre diminue de 3 m.",
      q: 'Les deux terrains ont-ils la même aire ?',
      av: ['Non, le nouveau est plus petit', 'Oui', 'Non, le nouveau est plus grand'],
      m: {
        c: 'Régler la modification pour perdre exactement 9 m².',
        s: [['Modification', 0, 6, 1, 1, 'm']],
        h: 148,
        d: (v?: any) => {
          const u: any = 11;
          return (
            `<rect x="70" y="18" width="110" height="110" fill="none" stroke="${K[1]}" stroke-width="2.5" stroke-dasharray="6 4"/>` +
            rc(70, 18 + v * u, (10 + v) * u, (10 - v) * u, CL[2], 1, 0, K[2]) +
            tt(70 + ((10 + v) * u) / 2, 144, `${10 + v} m`, K[2], 14) +
            tt(78 + (10 + v) * u, 80 + v * 5, `${10 - v} m`, K[2], 14, 1, 'start')
          );
        },
        b: (v?: any) => `Aire du rectangle : <2:${100 - v * v} m²>. Perte : <4:${v * v} m²>`,
        ok: (v?: any) => v === 3,
        non: "La perte n'est pas de 9 m².",
        oui: "Avec une modification de 3 m, le terrain perd 9 m², c'est-à-dire 3²."
      },
      e: [
        st('[[10]]² = § m²', "Quelle est l'aire du carré ?", 100, '10 × 10', 0),
        st('(10 + 3)(10 − 3) = 13 × 7 = § m²', "Quelle est l'aire du rectangle ?", 91, '13 × 7', 3),
        st('100 − 91 = §²', 'De quel nombre positif la perte est-elle le carré ?', 3, 'La perte est de 9 m².', 3),
        st('(10 + 4)(10 − 4) = 100 − §', 'Quelle est la perte pour une modification de 4 m ?', 16, 'La perte est le carré de la modification.', 4)
      ],
      c: "Quand on ajoute et qu'on enlève le même nombre b aux côtés d'un carré de côté a, l'aire perd b² : (a + b)(a − b) = a² − b²."
    },
    ap: {
      o: [
        'Modification (m)',
        'Aire du rectangle (m²)',
        [1, 2, 5, 6],
        (v?: any) => 100 - v * v,
        'Que se passe-t-il quand la modification augmente ?',
        ["L'aire diminue", "L'aire augmente", "L'aire reste la même"]
      ],
      k: "Le produit (a + b)(a − b) est égal à {{a² − b²}}. Écrire une somme sous forme de produit s'appelle {{factoriser}}.",
      t: ['Calculer 21 × 19 avec cette identité.', 399, '20² − 1² = 400 − 1']
    }
  });
  /* réciproque de Thalès */
  const TB: any = [
      [170, 26],
      [50, 142],
      [300, 142]
    ],
    thB: any = (m?: any, n?: any, o: any = {}) => {
      const [A, B, C]: any = TB,
        M: any = inter(A, B, m),
        N: any = inter(A, C, n),
        v: any = o.v ?? K[2];
      return (
        ln(...A, ...B, INK, 2.6) +
        ln(...A, ...C, INK, 2.6) +
        ln(...B, ...C, K[1], 4) +
        ln(...M, ...N, v, 4) +
        tt(170, 15, 'A', K[0], 15) +
        tt(38, 148, 'B', K[1], 15) +
        tt(314, 148, 'C', K[1], 15) +
        tt(M[0] - 14, M[1] + 2, 'M', v, 15) +
        tt(N[0] + 14, N[1] + 2, 'N', v, 15)
      );
    };
  VIS('c_threc', {
    sc: () => {
      const f: any = (O?: any, k?: any) => {
        const B: any = [O[0] - 58, O[1] + 66],
          C: any = [O[0] + 62, O[1] + 66],
          M: any = inter(O, B, k),
          N: any = inter(O, C, k);
        return (
          ln(...(k < 0 ? M : O), ...B, INK, 2.2) +
          ln(...(k < 0 ? N : O), ...C, INK, 2.2) +
          ln(...B, ...C, K[1], 3.5) +
          ln(...M, ...N, K[2], 3.5) +
          tt(O[0] + (k < 0 ? 14 : 0), O[1] + (k < 0 ? 5 : -8), 'A', K[0], 14) +
          tt(B[0] - 8, B[1] + 14, 'B', K[1], 14) +
          tt(C[0] + 8, C[1] + 14, 'C', K[1], 14) +
          tt(M[0] + (k < 0 ? 12 : -12), M[1] + 1, 'M', K[2], 14) +
          tt(N[0] + (k < 0 ? -12 : 12), N[1] + 1, 'N', K[2], 14)
        );
      };
      return [150, f([84, 40], 0.55) + f([252, 58], -0.6) + tt(84, 146, 'emboîtés', K[0], 13) + tt(252, 146, 'papillon', K[0], 13)];
    },
    fi: () => {
      const [n, d]: any = pick([
          [1, 2],
          [2, 3],
          [3, 4],
          [3, 5]
        ]),
        a: any = d * 2,
        b: any = d * 3,
        am: any = n * 2,
        an: any = n * 3,
        t: any = n / d;
      return {
        h: 156,
        d: (p?: any) => {
          const [A, B, C]: any = TB,
            M: any = inter(A, B, t),
            N: any = inter(A, C, t);
          return (
            thB(t, t, { v: p(3) ? K[3] : K[2] }) +
            (p(1) ? lien(A, B, p(1), 1, 3) + lien(A, M, p(1), 2, 6) : '') +
            (p(2) ? lien(A, C, p(2), 1, 3) + lien(A, N, p(2), 2, 6) : '') +
            (p(0)
              ? [
                  [A, 0],
                  [M, 2],
                  [B, 1],
                  [N, 2],
                  [C, 1]
                ]
                  .map(([P, c]: any) => ci(...P, 5 * p(0), K[c]))
                  .join('')
              : '')
          );
        },
        s: [
          ['A, M, B et A, N, C', 'On vérifie que les points sont alignés <0:dans le même ordre> sur les deux droites.'],
          [`{[a:AM:2]|[b:AB:1]} = {${am}|${a}} = [q:{${n}|${d}}:3]`, `Sur la première droite, on compare <2:AM> à <1:AB>.`],
          [`{[a:AN:2]|[b:AC:1]} = {${an}|${b}} = [q:{${n}|${d}}:3]`, `Sur la seconde droite, on compare <2:AN> à <1:AC>.`],
          ['{AM|AB} = {AN|AC}, donc (MN) // (BC)', "Les quotients sont égaux : d'après la <3:réciproque de Thalès>, les droites sont parallèles."]
        ]
      };
    },
    im: [
      112,
      () =>
        ln(110, 10, 50, 100, INK, 4) +
        ln(130, 10, 200, 100, INK, 4) +
        ln(86, 54, 164, 54, K[2], 5) +
        ln(20, 102, 320, 102, K[1], 4) +
        tt(262, 58, 'horizontale ?', K[2], 15)
    ],
    act: {
      t: 'Fixer une tablette bien droite',
      s: 'Un escabeau a deux montants, [AB] de 100 cm et [AC] de 120 cm. On fixe une tablette [MN]. Le point M est à 40 cm de A. Le sol est représenté par (BC).',
      q: 'Où faut-il fixer N pour que la tablette soit parallèle au sol ?',
      av: ['À 48 cm de A', 'À 40 cm de A', 'À 60 cm de A'],
      m: {
        c: 'Déplacer le point N pour que la tablette soit parallèle au sol.',
        s: [['Longueur AN', 24, 96, 4, 80, 'cm']],
        h: 156,
        d: (v?: any) => thB(0.4, v / 120, { v: v === 48 ? K[3] : K[2] }),
        b: (v?: any) => `{AM|AB} = 0,4 et {AN|AC} = {${v}|120} ${(v * 1000) % 120 ? '≈' : '='} <2:${nf(rnd(v / 120, 2))}>`,
        ok: (v?: any) => v === 48,
        non: 'La tablette penche encore.',
        oui: 'À 48 cm, la tablette est parallèle au sol. Les deux quotients sont égaux.'
      },
      e: [
        st('{AM|AB} = {[[40]]|[[100]]} = §', 'Quel est ce quotient, en écriture décimale ?', 0.4, '40 centièmes', 48),
        st('{AN|AC} = {[[48]]|[[120]]} = §', 'Quel est ce quotient, en écriture décimale ?', 0.4, '48 divisé par 120', 48),
        st('Les deux quotients sont §', 'Comparer les résultats.', ['égaux', 'différents'], 'Regarder les deux calculs précédents.', 48),
        st('Si AN = 60 cm, {AN|AC} = §', 'Quel serait ce quotient ?', 0.5, '60 est la moitié de 120.', 60)
      ],
      c: 'La tablette est parallèle au sol quand elle coupe les deux montants dans la même proportion : {AM|AB} = {AN|AC}.'
    },
    ap: {
      o: [
        'Longueur AN (cm)',
        'Quotient de AN par AC',
        [24, 36, 48, 72],
        (v?: any) => rnd(v / 120, 2),
        'Pour quelle valeur la tablette est-elle parallèle au sol ?',
        ['Quand le quotient vaut 0,4', 'Quand AN = AM', 'Quand le quotient vaut 1']
      ],
      k: 'Si les points sont alignés dans le même ordre et si {{les deux quotients sont égaux}}, alors les droites {{sont parallèles}}.',
      t: ['AB = 50, AC = 70 et AM = 10. Combien doit mesurer AN pour que (MN) et (BC) soient parallèles ?', 14, '{10|50} = 0,2 et 0,2 × 70 = 14']
    }
  });
  /* triangles semblables : côtés a (gauche), b (droite) sur une base c */
  const tr3: any = (a?: any, b?: any, c?: any, x?: any, y?: any, u?: any) => {
      const q: any = (a * a + c * c - b * b) / (2 * c),
        h: any = Math.sqrt(Math.max(0, a * a - q * q));
      return [
        [x, y],
        [x + c * u, y],
        [x + q * u, y - h * u]
      ];
    },
    angA: any = (a?: any, b?: any, c?: any) => Math.round((Math.acos((a * a + c * c - b * b) / (2 * a * c)) * 180) / Math.PI);
  const etq: any = (P?: any, i?: any, j?: any, t?: any, c?: any, d: any = 12) => {
    const g: any = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3],
      m: any = inter(P[i], P[j], 0.5),
      l: any = Math.hypot(m[0] - g[0], m[1] - g[1]);
    return tt(m[0] + ((m[0] - g[0]) / l) * d, m[1] + ((m[1] - g[1]) / l) * d + 5, t, K[c], 14);
  };
  const secA: any = (P?: any, i?: any, c?: any, r: any = 16) => {
    const [A, B, C]: any = [P[i], P[(i + 1) % 3], P[(i + 2) % 3]],
      f: any = (Q?: any) => {
        const l: any = Math.hypot(Q[0] - A[0], Q[1] - A[1]);
        return [A[0] + ((Q[0] - A[0]) * r) / l, A[1] + ((Q[1] - A[1]) * r) / l];
      },
      a: any = f(B),
      b: any = f(C);
    return `<path d="M${A} L${a} Q${[a[0] + b[0] - A[0], a[1] + b[1] - A[1]].map((z?: any, k?: any) => mix((a[k] + b[k]) / 2, z, 0.45))} ${b} Z" fill="${K[c]}" opacity=".75"/>`;
  };
  VIS('c_sembl', {
    sc: () => {
      const P: any = tr3(4, 5, 6, 22, 104, 14),
        S: any = tr3(4, 5, 6, 156, 124, 24.5);
      return [
        150,
        poly_(P, CL[1], K[1]) +
          poly_(S, CL[2], K[2]) +
          [0, 1, 2].map((i?: any) => secA(P, i, [3, 4, 0][i], 13) + secA(S, i, [3, 4, 0][i])).join('') +
          fle(112, 60, 160, 60, 1, K[5]) +
          tt(134, 48, '× 1,75', K[5], 14) +
          tt(64, 128, 'mêmes angles', K[0], 13)
      ];
    },
    fi: () => {
      const k: any = pick([1.5, 2]),
        a: any = 4,
        b: any = 5,
        c: any = 6,
        P: any = tr3(a, b, c, 44, 112, 13),
        S: any = tr3(a, b, c, 164, 122, 13 * k);
      return {
        h: 146,
        d: (p?: any) =>
          poly_(P, CL[1], K[1]) +
          poly_(S, CL[2], K[2]) +
          (p(0) ? op(p(0), secA(P, 0, 3, 13) + secA(S, 0, 3) + secA(P, 1, 4, 13) + secA(S, 1, 4)) : '') +
          (p(1)
            ? lien(P[0], P[1], p(1), 1, 5) + lien(S[0], S[1], p(1), 2, 5) + op(p(1), etq(P, 0, 1, '6 cm', 1, 14) + etq(S, 0, 1, `${nf(6 * k)} cm`, 2, 14))
            : '') +
          (p(2) ? etq(P, 0, 2, '4 cm', 1, 20) : '') +
          (p(2) && !p(3) ? etq(S, 0, 2, '?', 2) : '') +
          (p(3) ? lien(S[0], S[2], p(3), 3, 5) + etq(S, 0, 2, `${nf(4 * k)} cm`, 3, 26) : ''),
        s: [
          ['deux angles égaux', 'Les <3:angles verts> sont égaux, les <4:angles roses> aussi. Les triangles sont donc semblables.'],
          [`[a:6 cm:1] correspond à [b:${nf(6 * k)} cm:2]`, 'On associe les côtés placés entre les mêmes angles.'],
          [`{[b:${nf(6 * k)}:2]|[a:6:1]} = [k:${nf(k)}:4]`, `Le coefficient d'agrandissement est <4:${nf(k)}>.`],
          [`4 × [k:${nf(k)}:4] = [r:${nf(4 * k)}:3] cm`, `On multiplie chaque longueur par le même nombre. Les angles ne changent pas.`]
        ]
      };
    },
    im: [
      112,
      () => {
        const P: any = tr3(4, 5, 6, 26, 86, 14),
          S: any = tr3(4, 5, 6, 176, 88, 20);
        return (
          poly_(P, CL[1], K[1]) +
          poly_(S, '#fff', K[5]) +
          fle(118, 60, 166, 60, 1, K[5]) +
          etq(P, 0, 2, '4', 1) +
          etq(P, 0, 1, '6', 1) +
          etq(S, 0, 2, '6', 2) +
          etq(S, 0, 1, '?', 2, 13)
        );
      }
    ],
    act: {
      t: 'Agrandir une pièce de puzzle',
      s: 'Une pièce de puzzle triangulaire a des côtés de 4 cm, 5 cm et 6 cm. On fabrique la même pièce en plus grand. Le côté de 4 cm doit mesurer 6 cm.',
      q: 'Combien doit mesurer le côté de 6 cm sur la grande pièce ?',
      av: ['9 cm', '8 cm', '12 cm'],
      m: {
        c: 'Deux côtés de la grande pièce mesurent 6 cm et 7,5 cm. Régler le troisième côté pour que les deux pièces aient les mêmes angles.',
        s: [['Troisième côté', 6, 12, 0.5, 8, 'cm']],
        h: 134,
        d: (v?: any) => {
          const P: any = tr3(4, 5, 6, 14, 114, 13),
            S: any = tr3(6, 7.5, v, 128, 114, 13);
          return (
            poly_(P, CL[1], K[1]) +
            poly_(S, CL[2], v === 9 ? K[3] : K[2]) +
            secA(P, 0, 4) +
            secA(S, 0, 4) +
            tt(53, 130, '6 cm', K[1], 13) +
            tt(128 + v * 6.5, 130, `${nf(v)} cm`, K[2], 13)
          );
        },
        b: (v?: any) => `Angle rose : <1:${angA(4, 5, 6)}°> sur la petite, <2:${angA(6, 7.5, v)}°> sur la grande`,
        ok: (v?: any) => v === 9,
        non: 'Les angles sont différents : la pièce est déformée.',
        oui: 'Avec 9 cm, les angles sont les mêmes. La pièce a gardé sa forme.'
      },
      e: [
        st('{[[6]]|[[4]]} = §', 'Par quel nombre le côté de 4 cm a-t-il été multiplié ?', 1.5, '4 × ? = 6', 9),
        st('[[5]] × [[1,5]] = § cm', 'Combien mesure le deuxième côté ?', 7.5, '5 + la moitié de 5', 9),
        st('[[6]] × [[1,5]] = § cm', 'Combien mesure le troisième côté ?', 9, '6 + la moitié de 6', 9),
        st('En ajoutant 2 cm partout, on obtiendrait § cm au lieu de 9 cm', 'Quelle longueur aurait-on pour le côté de 6 cm ?', 8, '6 + 2', 8)
      ],
      c: 'Pour agrandir sans déformer, on multiplie toutes les longueurs par le même nombre. Ajouter une même longueur change les angles.'
    },
    ap: {
      o: [
        'Troisième côté (cm)',
        'Angle rose de la grande pièce (°)',
        [7, 8, 9, 11],
        (v?: any) => angA(6, 7.5, v),
        'Pour quelle longueur les deux pièces ont-elles la même forme ?',
        ['9 cm', '8 cm', '11 cm']
      ],
      k: 'Deux triangles semblables ont {{les mêmes angles}}. Leurs côtés sont {{proportionnels}}.',
      t: ["Un triangle a un côté de 8 cm. On l'agrandit avec le coefficient 2,5. Combien mesure ce côté ?", 20, '8 × 2,5']
    }
  });
  /* homothétie */
  const hoP: any = [
      [2, 1],
      [4, 1],
      [2, 3]
    ],
    hoX: any = (O?: any, u?: any, q?: any) => [O[0] + q[0] * u, O[1] - q[1] * u],
    hoG: any = (O?: any, u?: any, k?: any, o: any = {}) => {
      const P: any = hoP.map((q?: any) => hoX(O, u, q)),
        I: any = hoP.map((q?: any) => hoX(O, u, [q[0] * k, q[1] * k]));
      return (
        (o.r === 0 ? '' : I.map((q?: any, i?: any) => ln(...(k < 0 ? P[i] : O), ...(k < 1 && k >= 0 ? P[i] : q), K[4], 1.6, '5 4')).join('')) +
        poly_(P, CL[1], K[1]) +
        (k ? poly_(I, CL[2], K[2], 0.85) : '') +
        ci(...O, 5, K[4]) +
        tt(O[0] - 4, O[1] + 18, 'O', K[4], 15)
      );
    };
  VIS('c_homo', {
    sc: () => [
      156,
      hoG([28, 118], 17, 2) +
        tt(110, 146, 'homothétie de rapport 2', K[0], 13) +
        (() => {
          const O: any = [262, 70],
            P: any = [
              [14, 8],
              [44, 8],
              [14, 34]
            ],
            t: any = (a?: any) =>
              P.map(([x, y]: any) => {
                const r: any = (a * Math.PI) / 180;
                return [O[0] + x * Math.cos(r) + y * Math.sin(r), O[1] - y * Math.cos(r) + x * Math.sin(r)];
              });
          return (
            poly_(t(0), CL[1], K[1]) +
            poly_(t(-90), CL[2], K[2]) +
            poly_(t(-90), 'none', K[2]) +
            ci(...O, 5, K[4]) +
            tt(O[0] + 2, O[1] + 20, 'O', K[4], 15) +
            tt(262, 146, 'rotation de 90°', K[0], 13)
          );
        })()
    ],
    fi: () => {
      const O: any = [40, 132],
        u: any = 19;
      return {
        h: 158,
        d: (p?: any) => {
          const P: any = hoP.map((q?: any) => hoX(O, u, q)),
            I: any = hoP.map((q?: any) => hoX(O, u, [2 * q[0], 2 * q[1]]));
          return (
            poly_(P, CL[1], K[1]) +
            P.map((q?: any, i?: any) => {
              const e: any = inter(O, I[i], 1.08);
              return ln(...O, ...inter(O, e, p(0)), K[4], 1.8, '5 4');
            }).join('') +
            (p(1) ? lien(O, P[1], 1, 1, 4) + lien(P[1], I[1], p(1), 2, 4) + I.map((q?: any) => ci(...q, 6 * p(1, 0.6), K[2])).join('') : '') +
            (p(2) ? poly_(I, CL[2], K[2], p(2) * 0.85) + poly_(P, CL[1], K[1]) : '') +
            (p(3) ? tt(P[0][0] + 16, P[0][1] + 17, '2', K[1], 14, p(3)) + tt((I[0][0] + I[1][0]) / 2, I[0][1] + 22, '4', K[2], 15, p(3)) : '') +
            ci(...O, 5, K[4]) +
            tt(O[0] - 6, O[1] + 18, 'O', K[4], 15)
          );
        },
        s: [
          ['centre O, rapport 2', 'On trace les droites qui passent par le <4:centre O> et par chaque sommet.'],
          ['OM′ = [k:2:2] × OM', 'On place chaque image <2:deux fois plus loin> de O que le point de départ.'],
          ['', "On relie les images. La figure orange est l'<2:image> de la figure bleue."],
          ['longueurs × [k:2:2] ; aires × [m:4:3]', "Les longueurs sont doublées, l'aire est multipliée par <3:2² = 4>. Les angles ne changent pas."]
        ]
      };
    },
    im: [110, () => hoG([60, 88], 11, 1, { r: 0 }) + tt(154, 66, 'logo', K[1], 15) + fle(182, 60, 226, 60, 1, K[5]) + tt(270, 68, '× 2 ?', K[2], 22)],
    act: {
      t: "Agrandir un logo à partir d'un point",
      s: 'Pour agrandir un logo à la main, on choisit un point O. On relie O à chaque sommet, puis on place un nouveau sommet deux fois plus loin de O sur la même droite.',
      q: 'Comment est le nouveau logo ?',
      av: ['Deux fois plus grand, de même forme', 'De la même taille, mais déplacé', 'Déformé'],
      m: {
        c: "Trouver le rapport qui donne un logo deux fois plus grand, de l'autre côté de O.",
        s: [['Rapport', -2, 2.5, 0.5, 1]],
        h: 190,
        d: (v?: any) => hoG([165, 104], 13, v),
        b: (v?: any) => (v ? `Rapport <2:${nf(v)}> : le côté de 2 cm mesure <3:${nf(2 * Math.abs(v))} cm>` : 'Rapport <2:0> : tous les points arrivent en O'),
        ok: (v?: any) => v === -2,
        non: "Le logo n'a pas la bonne taille, ou il est du mauvais côté de O.",
        oui: "Avec le rapport −2, le logo passe de l'autre côté de O et ses longueurs sont doublées."
      },
      e: [
        st('Rapport 2 : [[2]] × [[2]] = § cm', "Combien mesure le côté de 2 cm après l'agrandissement ?", 4, 'Multiplier par le rapport.', 2),
        st('Avec le rapport 0,5, le logo est §', 'Comment est le logo ?', ['réduit', 'agrandi'], 'Observer la figure.', 0.5),
        st('Avec un rapport négatif, le logo est § de O', "De quel côté se trouve l'image ?", ["de l'autre côté", 'du même côté'], 'Observer la figure.', -1),
        st("Rapport 2 : l'aire est multipliée par §", "Par combien l'aire du triangle est-elle multipliée ?", 4, '2 × 2', 2)
      ],
      c: "Cette transformation s'appelle une homothétie de centre O. Le rapport indique la taille de l'image et le côté où elle se trouve."
    },
    ap: {
      o: [
        'Rapport',
        "Longueur de l'image d'un côté de 2 cm",
        [-2, -0.5, 1.5, 2.5],
        (v?: any) => 2 * Math.abs(v),
        'Que donne le rapport 1 ?',
        ['La même figure', 'Une figure plus grande', 'Un seul point']
      ],
      k: "Une homothétie agrandit ou réduit une figure {{à partir d'un point}}. Si le rapport est négatif, l'image est {{de l'autre côté du centre}}.",
      t: ["Par une homothétie de rapport 3, combien mesure l'image d'un segment de 2,5 cm ?", 7.5, '3 × 2,5']
    }
  });
  /* boule et sphère */
  const cub: any = (x?: any, y?: any, c?: any, k?: any, f: any = 1) => {
      const e: any = c * 0.3,
        w: any = c * f;
      return (
        rc(x, y, w, c, CL[k], 1, 0, K[k]) +
        `<path d="M${x} ${y} l${e} ${-e} h${w} l${-e} ${e} Z M${x + w} ${y} l${e} ${-e} v${c} l${-e} ${e} Z" fill="${CL[k]}" stroke="${K[k]}" stroke-width="1.6"/>`
      );
    },
    bal3: any = (x?: any, y?: any, r?: any, c: any = 1) =>
      cerc_(x, y, r, K[c], 2.4, CL[c]) +
      `<path d="M${x - r} ${y} A${r} ${r * 0.28} 0 0 0 ${x + r} ${y}" fill="none" stroke="${K[c]}" stroke-width="1.6"/><path d="M${x - r} ${y} A${r} ${r * 0.28} 0 0 1 ${x + r} ${y}" fill="none" stroke="${K[c]}" stroke-width="1.4" stroke-dasharray="4 4"/>`;
  const cyl3: any = (x?: any, y?: any, r?: any, h?: any, n?: any, c: any = 1) => {
    const e: any = r * 0.24,
      Y: any = y + h - h * n;
    return `<path d="M${x - r} ${Y} V${y + h} A${r} ${e} 0 0 0 ${x + r} ${y + h} V${Y} A${r} ${e} 0 0 0 ${x - r} ${Y} Z" fill="${CL[c]}" stroke="none"/><ellipse cx="${x}" cy="${Y}" rx="${r}" ry="${e}" fill="${CL[c]}" stroke="${K[c]}" stroke-width="2"/><path d="M${x - r} ${y} V${y + h} A${r} ${e} 0 0 0 ${x + r} ${y + h} V${y}" fill="none" stroke="${INK}" stroke-width="2.2"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${e}" fill="none" stroke="${INK}" stroke-width="2.2"/>`;
  };
  VIS('c_boule', {
    sc: () => [
      160,
      inl(C3.bouF({ sec: 1 })) +
        tt(262, 40, 'section :', K[2], 14) +
        tt(262, 58, 'un disque', K[2], 14) +
        tt(262, 92, 'OM = rayon', K[3], 14) +
        tt(262, 110, 'de la boule', K[3], 14)
    ],
    fi: () => {
      const r: any = R(2, 9),
        v: any = (4 / 3) * Math.PI * r ** 3;
      return {
        h: 128,
        d: (p?: any) =>
          bal3(70, 68, 48) +
          ci(70, 68, 4, K[4]) +
          (p(0) ? ln(70, 68, 70 + 48 * p(0), 68, K[2], 4) + tt(94, 60, `${r} cm`, K[2], 14, p(0)) : '') +
          (p(1) ? op(p(1), cub(146, 52, 32, 2)) : '') +
          (p(2)
            ? op(p(2), PTSn(3, (k?: any) => cub(186 + k * 40, 52, 32, 2)).join('') + cub(306, 52, 32, 2, 0.19) + tt(228, 112, 'environ 4,19 cubes', K[2], 14))
            : ''),
        s: [
          [`R = [r:${r}:2] cm`, `On repère le <2:rayon>. Attention à ne pas prendre le diamètre.`],
          [`R³ = [r:${r}:2]³ = [c:${nf(r ** 3)}:4]`, `On calcule le volume d'un <2:cube> dont le côté est égal au rayon.`],
          [`V = {4|3} × π × R³`, `La boule a le volume d'environ <2:4,19 cubes>, car {4|3} × π ≈ 4,19.`],
          [`V = {4|3} × π × [c:${nf(r ** 3)}:4] ≈ [v:${nf(Math.round(v))}:3] cm³`, `On garde la valeur exacte de π et on arrondit <3:à la fin>.`]
        ]
      };
    },
    im: [
      116,
      () => cyl3(90, 20, 42, 76, 0) + bal3(90, 60, 38, 2) + tt(238, 52, 'Quelle part de la boîte', K[0], 14) + tt(238, 72, 'la balle occupe-t-elle ?', K[0], 14)
    ],
    act: {
      t: 'Une balle dans une boîte',
      s: 'Une boule de 6 cm de rayon entre exactement dans une boîte en forme de cylindre. La boîte a le même diamètre et la même hauteur que la boule, soit 12 cm.',
      q: 'Quelle part du volume de la boîte la boule occupe-t-elle ?',
      av: ['Les deux tiers', 'La moitié', 'Les trois quarts'],
      m: {
        c: "Verser dans la boîte vide un volume d'eau égal à celui de la boule, environ 905 cm³.",
        s: [["Hauteur d'eau", 0, 12, 1, 3, 'cm']],
        h: 142,
        d: (v?: any) =>
          cyl3(110, 20, 50, 102, v / 12) + tt(178, 122 - v * 8.5, `${v} cm`, K[1], 15, 1, 'start') + bal3(276, 74, 46, 2) + tt(276, 138, '905 cm³', K[2], 14),
        b: (v?: any) => `Volume d'eau ${v ? '≈' : '='} <1:${nf(Math.round(Math.PI * 36 * v))} cm³>`,
        ok: (v?: any) => v === 8,
        non: "Le volume d'eau n'est pas égal à celui de la boule.",
        oui: "Il faut 8 cm d'eau sur une hauteur de 12 cm."
      },
      e: [
        st('Volume de la boîte : π × 6² × 12 ≈ § cm³', "Quel est le volume du cylindre, arrondi à l'unité ?", 1357, 'π × rayon² × hauteur', 12),
        st('{[[8]]|[[12]]} = {2|§}', 'Quel est le dénominateur de la fraction simplifiée ?', 3, 'Diviser en haut et en bas par 4.', 8),
        st('Volume de la boule : π × 6² × § cm', "Quelle hauteur d'eau a le même volume que la boule ?", 8, 'Lire la hauteur trouvée.', 8),
        st('{4|3} × 6 = §', 'Combien vaut ce produit ?', 8, 'La hauteur 8 est donc égale à {4|3} × R.', 8)
      ],
      c: "La boule occupe les deux tiers du cylindre. Son volume est π × R² × {4|3} × R, c'est-à-dire {4|3} × π × R³."
    },
    ap: {
      o: [
        "Hauteur d'eau (cm)",
        "Volume d'eau (cm³), arrondi à l'unité",
        [2, 4, 8, 12],
        (v?: any) => Math.round(Math.PI * 36 * v),
        "Quelle hauteur d'eau correspond au volume de la boule ?",
        ['8 cm', '6 cm', '12 cm']
      ],
      k: "Le volume d'une boule de rayon R est {{4 tiers × π × R³}}. La section d'une sphère par un plan est {{un cercle}}.",
      t: [
        'Une boule entre exactement dans un cylindre de 300 cm³, de même diamètre et de même hauteur. Quel est son volume, en cm³ ?',
        200,
        'Les deux tiers de 300'
      ]
    }
  });
  /* repérage sur la sphère */
  const LA: any = (a?: any) => (a ? `${Math.abs(a)}° ${a > 0 ? 'Nord' : 'Sud'}` : '0°'),
    LO: any = (a?: any) => (a ? `${Math.abs(a)}° ${a > 0 ? 'Est' : 'Ouest'}` : '0°'),
    ter: any = (P?: any, o?: any) => `<g transform="translate(44 0)">${inl(C3.terF(P, o))}</g>`;
  VIS('c_sphere', {
    sc: () => [186, ter([[30, 30, 'M']], { tr: 1 }) + tt(286, 40, 'latitude', K[1], 14) + tt(286, 60, 'longitude', K[4], 14)],
    fi: () => {
      const la: any = pick([30, 60]),
        lo: any = pick([-30, 30, 60]);
      return {
        h: 188,
        d: (p?: any) => (p(1) || !p(0) ? ter([[la * p(2) || 0.01, lo * p(1) || 0.01, p(3) ? 'M' : '']], { tr: 1 }) : ter([])),
        s: [
          ['[e:équateur:2] et [g:méridien de Greenwich:3]', "On repère les deux lignes de départ : l'<2:équateur> et le <3:méridien de Greenwich>."],
          [`longitude : [b:${LO(lo)}:4]`, `On se déplace le long de l'équateur, vers ${lo > 0 ? "l'est" : "l'ouest"}, jusqu'au méridien du point.`],
          [`latitude : [a:${LA(la)}:1]`, "On remonte le long de ce méridien, vers le nord, jusqu'au point."],
          [`M([a:${LA(la)}:1] ; [b:${LO(lo)}:4])`, 'On écrit toujours la <1:latitude> en premier, puis la <4:longitude>.']
        ]
      };
    },
    im: [
      108,
      () =>
        `<path d="M60 74 h84 l-14 22 h-56 Z" fill="${CL[2]}" stroke="${K[2]}" stroke-width="2.5"/><path d="M100 70 V18 L136 66 Z" fill="#fff" stroke="${K[0]}" stroke-width="2"/>` +
        ln(20, 98, 320, 98, K[1], 3) +
        tt(236, 46, '« Nous sommes à', K[0], 14) +
        tt(236, 66, '30° Nord… »', K[0], 14)
    ],
    act: {
      t: 'Un message incomplet',
      s: "Un voilier traverse l'océan Atlantique. Les secours reçoivent un message coupé : « Nous sommes à 30° Nord et… ». Ils cherchent le voilier sur un globe.",
      q: 'Cette information suffit-elle pour trouver le voilier ?',
      av: ['Non, il peut être sur tout un cercle', "Oui, il n'y a qu'un seul point", 'Non, elle ne sert à rien'],
      m: {
        c: 'Le message complet arrive : 30° Nord et 30° Ouest. Une longitude Ouest est notée avec un signe moins. Placer le voilier.',
        s: [
          ['Latitude', -60, 60, 15, 0, '°'],
          ['Longitude', -60, 60, 15, 15, '°']
        ],
        h: 188,
        d: (a?: any, b?: any) => ter([[a || 0.01, b || 0.01, 'V']], { tr: 1 }),
        b: (a?: any, b?: any) =>
          `Latitude <1:${LA(a)}>, longitude <4:${LO(b)}>. Distance à l'équateur ≈ <3:${nf(111 * Math.abs(a))} km>`.replace('≈ <3:0 km>', '= <3:0 km>'),
        ok: (a?: any, b?: any) => a === 30 && b === -30,
        non: "Le voilier n'est pas à la position annoncée.",
        oui: "Avec la latitude et la longitude, il ne reste qu'un seul point possible."
      },
      e: [
        st("Sur l'équateur, la latitude est de § degrés", "Quelle est la latitude d'un point de l'équateur ?", 0, "C'est la ligne de départ.", [0, 0]),
        st('Le nombre 30° Nord indique la §', "Comment s'appelle ce nombre ?", ['latitude', 'longitude'], 'On se déplace vers le nord.', [30, 0]),
        st('Le nombre 30° Ouest indique la §', "Comment s'appelle ce nombre ?", ['longitude', 'latitude'], 'On tourne autour du globe.', [30, -30]),
        st(
          'Un degré de latitude représente environ 111 km. [[30]] × [[111]] = § km',
          "À quelle distance de l'équateur le voilier se trouve-t-il ?",
          3330,
          '30 × 111',
          [30, -30]
        )
      ],
      c: "Un point du globe est repéré par deux angles : la latitude, à partir de l'équateur, et la longitude, à partir du méridien de Greenwich."
    },
    ap: {
      o: [
        'Latitude Nord (degrés)',
        "Distance à l'équateur (km), en comptant 111 km par degré",
        [
          [15, [15, -30]],
          [30, [30, -30]],
          [45, [45, -30]],
          [60, [60, -30]]
        ],
        (v?: any) => 111 * v,
        'Le voilier reste sur le même parallèle. Que devient sa latitude ?',
        ['Elle ne change pas', 'Elle augmente', 'Elle devient nulle']
      ],
      k: "La latitude se mesure {{à partir de l'équateur}}. La longitude se mesure {{à partir du méridien}} de Greenwich.",
      t: ["Combien de degrés de latitude séparent l'équateur du pôle Nord ?", 90, "C'est un angle droit."]
    }
  });
})();
