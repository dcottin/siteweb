/* Contenu migré depuis Maths en série (src/vis9.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { st_, bx_, VIS } from './vis1';
import { rc, K, tt, CL, fle, op, ci, seg } from './film';
import { PTSn } from './lyc0';
import { rnd, nf } from './content';
import { ln, INK } from './figures';
/* ===== V11 : listes et boucle while, angles associés ===== */
(() => {
  const st: any = st_,
    bx: any = bx_;
  const es: any = (t?: any) => t.replace(/</g, '&lt;');
  const code: any = (L?: any, on: any = -1, x: any = 10, y: any = 8, w: any = 164) =>
    rc(x, y, w, 14 + L.length * 24, '#F4F3FF', 1, 8, K[5]) +
    L.map(
      (l?: any, k?: any) =>
        (k === on ? rc(x + 4, y + 6 + k * 24, w - 8, 23, '#FFE8A3', 1, 4) : '') +
        `<text x="${x + 12 + l.match(/^ */)[0].length * 8.4}" y="${y + 23 + k * 24}" font-size="14" font-weight="700" font-family="ui-monospace,Menlo,Consolas,monospace" fill="${K[0]}">${es(l.trim())}</text>`
    ).join('');
  const PY: any = ['S = 40', 'L = [40]', 'while S < 100:', '    S = S + 15', '    L.append(S)'],
    val: any = (k?: any) => 40 + 15 * k;
  const lis: any = (n?: any, y?: any, c: any = 1) =>
    tt(20, y + 24, 'L', K[0], 16) +
    PTSn(
      n + 1,
      (k?: any) =>
        rc(36 + k * 42, y, 40, 34, k === n ? CL[2] : CL[c], 1, 6, k === n ? K[2] : K[c]) +
        tt(56 + k * 42, y + 23, val(k), k === n ? K[2] : K[c], 15) +
        tt(56 + k * 42, y + 50, k, K[5], 12)
    ).join('');
  VIS('l_listes', {
    sc: () => [
      152,
      tt(170, 20, 'L = [12, 15, 9, 20]', K[0], 16) +
        [12, 15, 9, 20]
          .map(
            (v?: any, k?: any) => rc(62 + k * 54, 34, 52, 40, CL[1], 1, 7, K[1]) + tt(88 + k * 54, 60, v, K[1], 17) + tt(88 + k * 54, 92, `L[${k}]`, K[5], 13)
          )
          .join('') +
        tt(170, 118, 'len(L) = 4 : la liste contient 4 éléments', K[3], 14) +
        tt(170, 142, 'Le premier rang est 0.', K[2], 14)
    ],
    fi: () => ({
      h: 206,
      d: (p?: any) => {
        const n: any = p(3) ? 4 : p(2) ? Math.min(4, 1 + Math.round(3 * p(2))) : p(1) > 0.5 ? 1 : 0;
        return (
          code(PY, p(3) ? 2 : p(2) ? 4 : p(1) ? 3 : 1) +
          bx(200, 20, 120, 46, `S = ${val(n)}`, 1, 17) +
          bx(200, 76, 120, 46, p(3) ? '100 &lt; 100|faux' : `${val(n)} &lt; 100|${val(n) < 100 ? 'vrai' : 'faux'}`, val(n) < 100 ? 3 : 4, 14) +
          lis(n, 150)
        );
      },
      s: [
        ['L = [[a:40:1]]', 'Au départ, la <1:liste> L contient une seule valeur. Son rang est 0.'],
        ['[a:40:1] + 15 = [b:55:2]', '40 est inférieur à 100 : la condition est <3:vraie>. On ajoute 15, puis « append » place <2:55> à la fin de la liste.'],
        ['40 ; 55 ; 70 ; 85 ; [z:100:2]', 'La boucle « while » recommence <3:tant que> S est inférieur à 100. La liste garde toutes les valeurs.'],
        ['', "100 n'est pas inférieur à 100 : la condition est <4:fausse> et la boucle s'arrête. Elle a fait 4 tours."]
      ]
    }),
    im: [
      92,
      () => bx(14, 16, 116, 58, 'cagnotte|40 €', 1, 16) + fle(138, 45, 176, 45, 1, K[5]) + bx(184, 16, 142, 58, '+ 15 € par semaine|objectif : 100 €', 2, 13)
    ],
    act: {
      t: 'La cagnotte du club',
      s: "Un club a 40 € dans sa cagnotte. Chaque semaine, il ajoute 15 €. Il veut s'arrêter dès que la cagnotte atteint 100 €. Un programme garde tous les montants dans une liste.",
      q: "Peut-on demander à l'ordinateur de s'arrêter au bon moment sans compter les semaines soi-même ?",
      av: ['Oui, avec une condition', 'Non, il faut donner le nombre de semaines', "Non, il ne s'arrête jamais"],
      m: {
        c: "Trouver le nombre de tours après lequel la boucle s'arrête.",
        s: [['Nombre de tours', 0, 6, 1, 1]],
        h: 206,
        d: (v?: any) =>
          code(PY, 2) +
          bx(200, 20, 120, 46, `S = ${val(v)}`, 1, 17) +
          bx(200, 76, 120, 46, `${val(v)} &lt; 100|${val(v) < 100 ? 'vrai' : 'faux'}`, val(v) < 100 ? 3 : 4, 14) +
          lis(v, 150),
        b: (v?: any) => `<4:${v} tour${v > 1 ? 's' : ''}> : S vaut <1:${val(v)}>`,
        ok: (v?: any) => v === 4,
        non: "Ce n'est pas le premier moment où S atteint 100.",
        oui: "Après 4 tours, S vaut 100. La condition devient fausse et la boucle s'arrête toute seule."
      },
      e: [
        st('Tour 1 : S = [[40]] + 15 = §', 'Que vaut S après le premier tour ?', 55, 'La ligne décalée ajoute 15.', 1),
        st('Après 1 tour, la liste L contient § valeurs', 'Combien y a-t-il de cases dans la liste ?', 2, 'Compter les cases de la figure.', 1),
        st(
          'Après 3 tours, S = [[85]]. La boucle §',
          '85 est-il inférieur à 100 ?',
          ['continue', "s'arrête"],
          'La boucle continue tant que la condition est vraie.',
          3
        ),
        st('Dans la liste, la valeur 70 a pour rang §', 'Quel nombre est écrit sous la case 70 ?', 2, 'Le premier rang est 0.', 4)
      ],
      c: 'Une boucle while répète des lignes tant que sa condition est vraie. Une liste garde toutes les valeurs, et chacune a un rang, à partir de 0.'
    },
    ap: {
      o: [
        'Nombre de tours',
        'Valeur de S',
        [0, 1, 2, 4],
        val,
        'Que devient la liste L à chaque tour ?',
        ['Elle gagne une valeur', 'Elle perd une valeur', 'Elle ne change pas']
      ],
      k: "Une boucle while répète des lignes {{tant que la condition}} est vraie. L'instruction append ajoute une valeur {{à la fin de la liste}}.",
      t: ['Au départ, S = 20. Tant que S est inférieur à 60, on ajoute 10. Combien de tours la boucle fait-elle ?', 4, '30 ; 40 ; 50 ; 60']
    }
  });
  /* angles associés */
  const cx: any = 104,
    cy: any = 100,
    R_: any = 74,
    xy: any = (a?: any) => [cx + R_ * Math.cos((a * Math.PI) / 180), cy - R_ * Math.sin((a * Math.PI) / 180)],
    ce: any = (a?: any) => rnd(Math.cos((a * Math.PI) / 180), 2),
    se: any = (a?: any) => rnd(Math.sin((a * Math.PI) / 180), 2);
  const fd: any = () =>
    ln(cx - R_ - 18, cy, cx + R_ + 18, cy) +
    ln(cx, cy + R_ + 16, cx, cy - R_ - 16) +
    `<circle cx="${cx}" cy="${cy}" r="${R_}" fill="none" stroke="${INK}" stroke-width="2.2"/>`;
  const pt: any = (a?: any, n?: any, c?: any, p: any = 1, o: any = 0.3) => {
    if (p < 0.02) return '';
    const [x, y]: any = xy(a);
    return op(p, ln(cx, cy, x, y, c, 3) + ci(x, y, 7, c) + tt(cx + (x - cx) * (n.length > 2 ? 1.5 : 1.24), cy + (y - cy) * 1.24 + 5, n, c, 15));
  };
  const jo: any = (a?: any, b?: any, p?: any) => {
    const A: any = xy(a),
      B: any = xy(b);
    return seg(A[0], A[1], B[0], B[1], p, K[5], 2, '5 4');
  };
  const fr: any = (x?: any, y?: any, n?: any, d?: any, c?: any) => tt(x, y - 5, n, c, 14) + ln(x - 13, y, x + 13, y, c, 1.8) + tt(x, y + 15, d, c, 14);
  VIS('l_angass', {
    sc: () => [
      330,
      `<g transform="translate(66 4)">` +
        fd() +
        jo(35, 145, 1) +
        jo(35, -35, 1) +
        jo(-35, 215, 1) +
        jo(145, 215, 1) +
        pt(35, '_x', K[1]) +
        pt(145, 'π − _x', K[2]) +
        pt(215, 'π + _x', K[4]) +
        pt(-35, '−_x', K[3]) +
        '</g>' +
        PTSn(4, (i?: any) => ln(12, 206 + [0, 40, 80, 120][i], 328, 206 + [0, 40, 80, 120][i], K[5], 1.4)).join('') +
        tt(38, 232, 'angle', K[0], 14) +
        tt(38, 272, 'cos', K[1], 15) +
        tt(38, 312, 'sin', K[2], 15) +
        tt(94, 231, '0', K[0], 15) +
        [6, 4, 3, 2].map((d?: any, k?: any) => fr(150 + k * 50, 226, 'π', d, K[0])).join('') +
        tt(94, 271, '1', K[1], 15) +
        fr(150, 266, '√3', 2, K[1]) +
        fr(200, 266, '√2', 2, K[1]) +
        fr(250, 266, '1', 2, K[1]) +
        tt(300, 271, '0', K[1], 15) +
        tt(94, 311, '0', K[2], 15) +
        fr(150, 306, '1', 2, K[2]) +
        fr(200, 306, '√2', 2, K[2]) +
        fr(250, 306, '√3', 2, K[2]) +
        tt(300, 311, '1', K[2], 15)
    ],
    fi: () => ({
      h: 200,
      d: (p?: any) =>
        fd() +
        jo(35, -35, p(1)) +
        jo(35, 145, p(2)) +
        (p(3) ? seg(...xy(35), ...xy(215), p(3), K[5], 2, '5 4') : '') +
        pt(35, 'M', K[1], p(0)) +
        pt(-35, 'N', K[3], p(1)) +
        pt(145, 'P', K[2], p(2)) +
        pt(215, 'Q', K[4], p(3)) +
        tt(268, 40, 'M (0,82 ; 0,57)', K[1], 14, p(0)) +
        tt(268, 76, 'N (0,82 ; −0,57)', K[3], 14, p(1)) +
        tt(268, 112, 'P (−0,82 ; 0,57)', K[2], 14, p(2)) +
        tt(268, 148, 'Q (−0,82 ; −0,57)', K[4], 14, p(3)),
      s: [
        ['cos(35°) ≈ 0,82 ; sin(35°) ≈ 0,57', 'Le point <1:M> est associé à 35°. On connaît ses coordonnées.'],
        [
          'cos(−35°) ≈ [c:0,82:3] ; sin(−35°) ≈ [s:−0,57:3]',
          "Le point <3:N> est le symétrique de M par rapport à l'axe horizontal. Seul le sinus change de signe."
        ],
        ['180° − 35° = [z:145°:2]', "Le point <2:P> est le symétrique de M par rapport à l'axe vertical. Seul le cosinus change de signe."],
        ['180° + 35° = [z:215°:4]', "Le point <4:Q> est à l'opposé de M par rapport au centre. Le cosinus et le sinus changent de signe."]
      ]
    }),
    im: [
      150,
      () =>
        `<g transform="translate(74 -22)">` +
        `<circle cx="${cx}" cy="${cy}" r="66" fill="none" stroke="${INK}" stroke-width="4"/>` +
        [35, 145, 215, 325]
          .map((a?: any) => {
            const t: any = (a * Math.PI) / 180;
            return (
              ln(cx, cy, cx + 66 * Math.cos(t), cy - 66 * Math.sin(t), K[5], 2) +
              ci(cx + 66 * Math.cos(t), cy - 66 * Math.sin(t), 9, a === 35 ? K[2] : '#FFD43B')
            );
          })
          .join('') +
        '</g>'
    ],
    act: {
      t: 'Placer quatre lampes',
      s: "Un décor de scène a la forme d'un cercle de rayon 1 m. On veut y fixer quatre lampes, placées de façon symétrique. La première est à 35° : elle est à 0,82 m à droite du centre et à 0,57 m au-dessus, environ.",
      q: 'Faut-il refaire tous les calculs pour placer les trois autres lampes ?',
      av: ['Non, les symétries suffisent', 'Oui, pour chaque lampe', 'Oui, pour deux lampes'],
      m: {
        c: "Trouver l'angle de la lampe qui est à la même hauteur que la première, de l'autre côté.",
        s: [['Angle', 5, 355, 5, 60, '°']],
        h: 200,
        d: (v?: any) =>
          fd() +
          jo(35, v, v === 145 || v === 325 ? 1 : 0) +
          pt(35, 'M', K[1]) +
          (v === 35 ? '' : pt(v, 'N', K[2])) +
          tt(268, 76, `abscisse : ${nf(ce(v))}`, K[2], 14) +
          tt(268, 104, `ordonnée : ${nf(se(v))}`, K[2], 14),
        b: (v?: any) => `Angle <2:${v}°> : abscisse <2:${nf(ce(v))}>, ordonnée <2:${nf(se(v))}>`,
        ok: (v?: any) => v === 145,
        non: "La lampe N n'est pas à la même hauteur que M, de l'autre côté.",
        oui: "145 = 180 − 35. Les deux lampes sont symétriques par rapport à l'axe vertical."
      },
      e: [
        st(
          "L'abscisse de la lampe à 145° est environ §",
          'La première lampe a pour abscisse 0,82. Quelle est celle de la lampe à 145° ?',
          -0.82,
          'Elle est à gauche du centre : le nombre est négatif.',
          145
        ),
        st("L'ordonnée de la lampe à 145° est environ §", 'Quelle est son ordonnée ?', 0.57, 'Les deux lampes sont à la même hauteur.', 145),
        st('[[180]] + [[35]] = § degrés', "Quel angle correspond à la lampe située à l'opposé de la première ?", 215, 'On ajoute un demi-tour.', 215),
        st(
          'Pour la lampe à 215°, les deux coordonnées §',
          'Comparer avec la première lampe.',
          ['changent de signe', 'ne changent pas'],
          'Elle est à gauche et au-dessous du centre.',
          215
        )
      ],
      c: 'Une seule position suffit. Les symétries par rapport aux deux axes et au centre donnent les cosinus et les sinus des angles associés.'
    },
    ap: {
      o: [
        'Angle (°)',
        'Abscisse de la lampe',
        [35, 145, 215, 325],
        ce,
        'Quelles lampes ont la même abscisse que la première ?',
        ['Celle à 325°', 'Celle à 145°', 'Celle à 215°']
      ],
      k: 'Deux angles supplémentaires ont {{le même sinus}} et des cosinus {{opposés}}.',
      t: ['On donne sin(20°) ≈ 0,34. Combien vaut environ sin(160°) ?', 0.34, '160 = 180 − 20']
    }
  });
})();
