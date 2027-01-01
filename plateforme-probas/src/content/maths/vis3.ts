/* Contenu migré depuis Maths en série (src/vis3.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { st_, bx_, cf_, pt_, VIS } from './vis1';
import { PTSn, tvar } from './lyc0';
import { op, rc, K, tt, rep_, trace, ci, mix, seg, fle, CL, poly_, arc } from './film';
import { ln, INK, VIO } from './figures';
import { nf, rnd, arbreFig } from './content';
/* ===== V11 : schémas, animations et activités des notions de terminale ===== */
(() => {
  const st: any = st_,
    bx: any = bx_,
    cf: any = cf_,
    pt: any = pt_;
  /* somme d'une suite géométrique */
  const dbl: any = (n?: any, o: any = {}) => {
    const N_: any = o.N || 5,
      w: any = 270 / N_,
      u: any = o.u || 6.6;
    return (
      PTSn(N_, (k?: any) => {
        const e: any = 2 ** k,
          on: any = k < n,
          x: any = 24 + k * (w + 6);
        return (
          op(
            on ? 1 : 0.14,
            PTSn(e, (j?: any) =>
              rc(x + (((j % 2) * w) / 2) * (e > 1 ? 1 : 0), 128 - (Math.floor(j / 2) + 1) * u * 2, e > 1 ? w / 2 : w, u * 2, K[1], 1, 2)
            ).join('')
          ) +
          tt(x + w / 2, 146, `jour ${k + 1}`, K[on ? 0 : 5], 12) +
          (on ? tt(x + w / 2, 122 - Math.ceil(e / 2) * u * 2, e, K[1], 14) : '')
        );
      }).join('') + ln(16, 129, 328, 129, INK, 2.5)
    );
  };
  VIS('l_qsomme', {
    sc: () => {
      const r: any = rep_({ x0: 0, x1: 6, y0: 0, y1: 32, sy: 4, ux: 44, uy: 17, l: 50, h: 20, ly: 2, xn: '_n', yn: '' });
      return [
        184,
        r.g +
          trace(
            cf(r, (x?: any) => 2 ** (x - 1), 1, 5.95),
            1,
            K[5],
            2
          ) +
          PTSn(5, (k?: any) => ci(r.X(k + 1), r.Y(2 ** k), 7, K[1])).join('') +
          tt(r.X(2.4), r.Y(24), '_q = 2 : croissante', K[1], 14) +
          tt(r.X(2.4), r.Y(19), 'écart de plus en plus grand', K[2], 13)
      ];
    },
    fi: () => ({
      h: 184,
      d: (p?: any) =>
        dbl(p(0) ? Math.ceil(5 * p(0)) : 0) +
        (p(1)
          ? `<path d="M24 152 v8 H${mix(24, 318, p(1)).toFixed(1)} v-8" fill="none" stroke="${K[3]}" stroke-width="3"/>` +
            tt(170, 174, 'somme des 5 termes', K[3], 13, p(1))
          : ''),
      s: [
        ['1 ; 2 ; 4 ; 8 ; 16', 'On multiplie toujours par 2 : la suite est <1:géométrique> de raison 2. Elle est croissante.'],
        ['S = 1 + 2 + 4 + 8 + 16', 'On cherche la <3:somme> des 5 premiers termes.'],
        ['S = 1 × {1 − 2^{5}|1 − 2}', "Une formule évite de tout additionner. L'exposant 5 est le <2:nombre de termes>."],
        ['S = {1 − 32|−1} = {−31|−1} = [z:31:3]', 'On retrouve bien 1 + 2 + 4 + 8 + 16 = <3:31>.']
      ]
    }),
    im: [100, () => bx(20, 20, 130, 60, 'offre A|5 € par jour', 2, 16) + bx(190, 20, 130, 60, 'offre B|1 €, puis le|double chaque jour', 1, 14)],
    act: {
      t: 'Un salaire qui double',
      s: 'Pour ranger une salle, on propose deux paiements. Offre A : 5 € chaque jour. Offre B : 1 € le premier jour, puis, chaque jour, le double de la veille.',
      q: 'Pour 3 jours de travail, quelle offre rapporte le plus ?',
      av: ["L'offre A", "L'offre B", 'Elles rapportent la même somme'],
      m: {
        c: "Trouver le nombre de jours à partir duquel l'offre B a rapporté 31 € en tout.",
        s: [['Nombre de jours', 1, 5, 1, 2]],
        h: 154,
        d: (v?: any) => dbl(v),
        b: (v?: any) => `Offre A : <2:${5 * v} €> ; offre B : <1:${2 ** v - 1} €>`,
        ok: (v?: any) => v === 5,
        non: "L'offre B n'a pas encore rapporté 31 €.",
        oui: "En 5 jours, l'offre B rapporte 1 + 2 + 4 + 8 + 16 = 31 €. L'offre A ne rapporte que 25 €."
      },
      e: [
        st('Jour 4 : [[4]] × 2 = § €', "Combien gagne-t-on le jour 4 avec l'offre B ?", 8, 'Le double du jour 3', 4),
        st('En 4 jours : 1 + 2 + 4 + [[8]] = § €', 'Combien gagne-t-on en tout ?', 15, 'Additionner les 4 jours.', 4),
        st('Cette somme est égale à [[2]]^{4} − 1. Pour 5 jours : [[2]]^{5} − 1 = §', 'Calculer cette somme.', 31, '2^{5} = 32', 5),
        st('Pour 10 jours : [[2]]^{10} − 1 = §', 'Combien gagne-t-on en 10 jours ?', 1023, '2^{10} = 1 024')
      ],
      c: "Les gains de l'offre B forment une suite géométrique. Une formule donne la somme de ses premiers termes sans les additionner un par un."
    },
    ap: {
      o: [
        'Nombre de jours',
        "Total de l'offre B (€)",
        [1, 2, 3, 5],
        (v?: any) => 2 ** v - 1,
        "Comment les gains de l'offre B évoluent-ils ?",
        ['Ils augmentent de plus en plus vite', 'Ils augmentent toujours de 2 €', 'Ils diminuent']
      ],
      k: 'Une suite géométrique de premier terme positif est croissante si {{la raison est supérieure}} à 1. La somme de ses termes se calcule {{avec une formule}}.',
      t: ['Une suite géométrique a pour premier terme 3 et pour raison 2. Quelle est la somme des 4 premiers termes ?', 45, '3 + 6 + 12 + 24']
    }
  });
  /* exposant inconnu */
  const cap: any = (n?: any) => 1000 * 1.1 ** n,
    rX: any = (o: any = {}) => rep_({ x0: 0, x1: 10, y0: 0, y1: 2500, sy: 500, ux: 27, uy: 28, l: 58, h: 20, xn: '_n', yn: '€', ...o });
  VIS('l_expineq', {
    sc: () => {
      const r: any = rX({ uy: 25 });
      return [
        190,
        r.g +
          trace(cf(r, cap, 0, 9.6), 1, K[1], 4) +
          ln(r.X(0), r.Y(2000), r.X(10), r.Y(2000), K[4], 3) +
          ln(r.X(7.27), r.Y(2000), r.X(7.27), r.Y(0), K[3], 2.5, '5 4') +
          ln(r.X(7.27), r.Y(0), r.X(10), r.Y(0), K[3], 7) +
          ci(r.X(7.27), r.Y(2000), 7, K[3]) +
          tt(r.X(2.6), r.Y(2110), '1 000 × 1,1^_n ≥ 2 000'.replace('^_n', 'ⁿ'), K[4], 13) +
          tt(r.X(8.6), 186, '_n ≥ 7,27', K[3], 13)
      ];
    },
    fi: () => {
      const r: any = rX({ uy: 24 });
      return {
        h: 160,
        d: (p?: any) =>
          r.g +
          trace(cf(r, cap, 0, 9.6), p(0), K[1], 4) +
          seg(r.X(0), r.Y(2000), r.X(10), r.Y(2000), p(0, 0.5), K[4], 3) +
          (p(2) ? ci(r.X(7.27), r.Y(2000), 8 * p(2), K[3]) + seg(r.X(7.27), r.Y(2000), r.X(7.27), r.Y(0), p(2, 0.4), K[3], 3, '6 4') : '') +
          (p(3) ? ln(r.X(7.27), r.Y(0), mix(r.X(7.27), r.X(10), p(3)), r.Y(0), K[3], 7) + ci(r.X(8), r.Y(cap(8)), 8, K[2], p(3)) : ''),
        s: [
          ['1 000 × 1,1^{_n} > [s:2 000:4]', 'Un capital de 1 000 € augmente de 10 % par an. Quand dépasse-t-il <4:2 000 €> ?'],
          ['1,1^{_n} > [d:2:4←s]', 'On divise par 1 000 pour <1:isoler la puissance>.'],
          ['_n > {log(2)|log(1,1)} ≈ [z:7,27:3]', "Le <3:logarithme> fait descendre l'exposant. log(1,1) est positif : le sens ne change pas."],
          ['_n = [z:8:2]', "Il faut un nombre entier d'années : le capital a doublé au bout de <2:8 ans>."]
        ]
      };
    },
    im: [
      92,
      () =>
        bx(8, 18, 104, 54, "aujourd'hui|1 000 €", 1, 15) +
        fle(118, 45, 222, 45, 1, K[5]) +
        tt(170, 36, '+ 10 % par an', K[2], 11) +
        bx(228, 18, 104, 54, 'dans _n années|2 000 €', 4, 14)
    ],
    act: {
      t: 'Doubler son argent',
      s: "Un placement très risqué promet 10 % d'intérêts composés par an. Une personne place 1 000 € et espère doubler cette somme.",
      q: 'Faudra-t-il 10 ans pour doubler la somme ?',
      av: ['Non, moins de 10 ans', 'Oui, car 10 × 10 % = 100 %', 'Non, plus de 10 ans'],
      m: {
        c: 'Trouver la première année où le capital dépasse 2 000 €.',
        s: [['Durée', 0, 10, 1, 1, 'ans']],
        h: 186,
        d: (v?: any) => {
          const r: any = rX();
          return (
            r.g +
            PTSn(11, (k?: any) => {
              const y: any = r.Y(Math.min(2500, cap(k)));
              return k <= v ? rc(r.X(k) - 9, y, 18, r.Y(0) - y, K[cap(k) > 2000 ? 3 : 1], k === v ? 1 : 0.5, 2) : '';
            }).join('') +
            ln(r.X(0), r.Y(2000), r.X(10), r.Y(2000), K[4], 3)
          );
        },
        b: (v?: any) => `Après <2:${v} an${v > 1 ? 's' : ''}> : <1:${v > 3 ? 'environ ' : ''}${nf(rnd(cap(v)))} €>`,
        ok: (v?: any) => v === 8,
        non: "Ce n'est pas la première année où le capital dépasse 2 000 €.",
        oui: "Après 7 ans, il manque encore un peu d'argent. Après 8 ans, le capital a plus que doublé."
      },
      e: [
        st('Après 1 an : [[1 000]] × 1,1 = § €', 'Quel est le capital ?', 1100, "Augmenter de 10 %, c'est multiplier par 1,1.", 1),
        st('Après 2 ans : [[1 100]] × 1,1 = § €', 'Quel est le capital ?', 1210, 'On multiplie encore par 1,1.', 2),
        st('On cherche _n tel que 1,1^{_n} > §', 'Par combien le capital doit-il être multiplié ?', 2, '{2 000|1 000}'),
        st('{log(2)|log(1,1)} ≈ 7,27, donc il faut § ans', "Quel nombre entier d'années faut-il ?", 8, 'Prendre le nombre entier juste au-dessus.', 8)
      ],
      c: "Quand l'inconnue est en exposant, on utilise le logarithme. Pour une durée, on arrondit ensuite au nombre entier supérieur."
    },
    ap: {
      o: [
        'Durée (années)',
        'Capital (€)',
        [0, 1, 2, 3],
        (v?: any) => rnd(cap(v), 2),
        'Le capital augmente-t-il toujours de la même somme ?',
        ['Non, de plus en plus', 'Oui, de 100 € par an', 'Non, de moins en moins']
      ],
      k: "Pour trouver un exposant, on utilise {{le logarithme décimal}}. Si log(_q) est négatif, l'inégalité {{change de sens}}.",
      t: ['Combien vaut _x si 10^{_x} = 10 000 ?', 4, '10 000 contient 4 zéros.']
    }
  });
  /* degré 3 : boîte */
  const V3: any = (x?: any) => 4 * x ** 3 - 48 * x * x + 144 * x,
    rO: any = (o: any = {}) => rep_({ x0: 0, x1: 6, y0: 0, y1: 140, sy: 20, ux: 30, uy: 19, l: 144, h: 20, yn: '', ...o }),
    patron: any = (x?: any) => {
      const u: any = 9.4,
        S: any = 12 * u,
        X: any = 12,
        Y: any = 40,
        c: any = x * u;
      return (
        rc(X, Y, S, S, CL[1], 1, 0, K[1]) +
        [
          [0, 0],
          [S - c, 0],
          [0, S - c],
          [S - c, S - c]
        ]
          .map(([a, b]: any) =>
            c > 0.5 ? `<rect x="${X + a}" y="${Y + b}" width="${c}" height="${c}" fill="#fff" stroke="${K[4]}" stroke-width="2" stroke-dasharray="4 3"/>` : ''
          )
          .join('') +
        (S - 2 * c > 1 ? `<rect x="${X + c}" y="${Y + c}" width="${S - 2 * c}" height="${S - 2 * c}" fill="${CL[2]}" stroke="${K[2]}" stroke-width="2"/>` : '')
      );
    };
  const g3: any = (x?: any) => x ** 3 / 1 - 3 * x;
  VIS('l_degre3', {
    sc: () => {
      const r: any = rep_({ x0: -3, x1: 3, y0: -4, y1: 4, ux: 40, uy: 13, l: 60, h: 16, ly: 2 }),
        f: any = (a?: any, b?: any, c?: any) => trace(cf(r, g3, a, b), 1, K[c], 4);
      return [
        288,
        r.g +
          f(-2.19, -1, 3) +
          f(-1, 1, 4) +
          f(1, 2.19, 3) +
          ci(r.X(-1), r.Y(2), 7, K[2]) +
          ci(r.X(1), r.Y(-2), 7, K[2]) +
          tt(r.X(-1), r.Y(2) - 11, 'maximum local', K[2], 12) +
          tt(r.X(1.2), r.Y(-2) + 20, 'minimum local', K[2], 12) +
          tvar(
            ['−∞', '−1', '1', '+∞'],
            [
              ['', 0],
              ['2', 1],
              ['−2', 0],
              ['', 1]
            ],
            ['+', '−', '+'],
            { x: 14, y: 150 }
          )
      ];
    },
    fi: () => {
      const r: any = rep_({ x0: -3, x1: 3, y0: -4, y1: 4, ux: 40, uy: 13, l: 60, h: 16, ly: 2 });
      return {
        h: 286,
        d: (p?: any) => {
          const q: any = p(3);
          return (
            r.g +
            trace(cf(r, g3, -2.19, 2.19), p(0), p(2) ? K[5] : VIO, 3.5) +
            (p(2)
              ? trace(cf(r, g3, -2.19, -1), p(2, 0, 0.35), K[3], 5) +
                trace(cf(r, g3, -1, 1), p(2, 0.35, 0.7), K[4], 5) +
                trace(cf(r, g3, 1, 2.19), p(2, 0.7), K[3], 5)
              : '') +
            (p(1)
              ? [
                  [-1, 2],
                  [1, -2]
                ]
                  .map(([x, y]: any) => ln(r.X(x - 0.7), r.Y(y), r.X(x + 0.7), r.Y(y), K[2], 3.5) + ci(r.X(x), r.Y(y), 7 * p(1), K[2]))
                  .join('')
              : '') +
            (q
              ? tvar(
                  ['−∞', '−1', '1', '+∞'],
                  [
                    ['', 0],
                    ['2', 1],
                    ['−2', 0],
                    ['', 1]
                  ],
                  ['+', '−', '+'],
                  { x: 14, y: 146, p: q }
                )
              : '')
          );
        },
        s: [
          ['_f(_x) = _x^{3} − 3_x', "La courbe d'un polynôme de degré 3 peut monter, descendre, puis remonter."],
          ['_f′(_x) = 3_x^{2} − 3 = 0 pour −1 et 1', 'La dérivée est de degré 2. Quand elle est nulle, la <2:tangente est horizontale>.'],
          ['', 'La dérivée est <3:positive>, puis <4:négative>, puis <3:positive> : la courbe monte, descend, remonte.'],
          ['', 'Le tableau montre un <2:maximum local> égal à 2 et un <2:minimum local> égal à −2.']
        ]
      };
    },
    im: [
      118,
      () => {
        const z: any = patron(2);
        return (
          op(1, `<g transform="translate(10 -30)">${z}</g>`) +
          fle(150, 66, 186, 66, 1, K[5]) +
          poly_(
            [
              [206, 66],
              [290, 66],
              [316, 44],
              [232, 44]
            ],
            '#fff',
            K[1]
          ) +
          poly_(
            [
              [206, 66],
              [290, 66],
              [290, 98],
              [206, 98]
            ],
            CL[2],
            K[1]
          ) +
          poly_(
            [
              [290, 66],
              [316, 44],
              [316, 76],
              [290, 98]
            ],
            CL[1],
            K[1]
          )
        );
      }
    ],
    act: {
      t: 'La plus grande boîte',
      s: 'Avec une plaque carrée de 12 cm de côté, on fabrique une boîte sans couvercle. On découpe un carré à chaque coin, puis on plie les bords.',
      q: 'Pour obtenir le plus grand volume, faut-il découper les plus grands carrés possibles ?',
      av: ['Non', 'Oui', 'La taille des carrés ne change rien'],
      m: {
        c: 'Régler le côté des carrés pour obtenir le plus grand volume.',
        s: [['Côté des carrés', 0, 6, 0.5, 0.5, 'cm']],
        h: 186,
        d: (v?: any) => {
          const r: any = rO();
          return `<g transform="translate(-6 14) scale(.86)">${patron(v)}</g>` + r.g + trace(cf(r, V3, 0, 6), 1, K[1], 3.5) + ci(r.X(v), r.Y(V3(v)), 7, K[2]);
        },
        b: (v?: any) => `Côté <4:${nf(v)} cm> : volume <2:${nf(rnd(V3(v), 1))} cm³>`,
        ok: (v?: any) => v === 2,
        non: 'Il existe un volume plus grand.',
        oui: 'Le volume maximal est 128 cm³, pour des carrés de 2 cm. Au-delà, le fond devient trop petit.'
      },
      e: [
        st('Pour 1 cm, le fond mesure 12 − 2 × [[1]] = § cm de côté', 'Quel est le côté du fond ?', 10, 'On enlève deux carrés sur chaque côté.', 1),
        st('Volume : [[10]] × [[10]] × [[1]] = § cm³', 'Quel est le volume de la boîte ?', 100, 'Aire du fond × hauteur', 1),
        st('Entre 0 et 2 cm, le volume §', 'Que fait le volume ?', ['augmente', 'diminue'], 'Suivre la courbe.', 1.5),
        st('Au sommet de la courbe, la dérivée V′([[2]]) vaut §', 'Quelle est la pente de la tangente au sommet ?', 0, 'La tangente est horizontale.', 2)
      ],
      c: "Le volume est une fonction de degré 3. Pour trouver son maximum, on cherche où sa dérivée s'annule en changeant de signe."
    },
    ap: {
      o: [
        'Côté des carrés (cm)',
        'Volume (cm³)',
        [1, 2, 3, 6],
        (v?: any) => V3(v),
        'Pourquoi le volume est-il nul pour 6 cm ?',
        ['Il ne reste plus de fond', 'La boîte est trop haute', 'La plaque est trop petite pour être coupée']
      ],
      k: "La dérivée d'un polynôme de degré 3 est {{de degré 2}}. Un extremum local existe quand la dérivée {{change de signe}}.",
      t: [
        'La dérivée de _f est nulle en 2 et en 5. Elle passe de + à − en 2. Pour quelle valeur de _x y a-t-il un maximum local ?',
        2,
        'La fonction monte, puis descend.'
      ]
    }
  });
  /* probabilités totales et indépendance */
  const mos: any = (v?: any, o: any = {}) => {
    const W: any = 180,
      H: any = 130,
      x: any = 24,
      y: any = 24,
      a: any = 0.4,
      p: any = o.p ?? [1, 1, 1],
      wa: any = W * a;
    return (
      rc(x, y, wa, H, CL[1], 1, 0, K[1]) +
      rc(x + wa, y, W - wa, H, CL[0], 1, 0, K[5]) +
      rc(x, y + H * (1 - v), wa, H * v * p[0], K[2], 0.85, 0) +
      rc(x + wa, y + H * 0.7, W - wa, H * 0.3 * p[1], K[2], 0.5, 0) +
      tt(x + wa / 2, y - 7, 'A : 0,4', K[1], 13) +
      tt(x + wa + (W - wa) / 2, y - 7, 'pas A : 0,6', K[0], 13)
    );
  };
  VIS('l_indep', {
    sc: () => [168, arbreFig(0.4, 0.5, 0.2).replace(/^[\s\S]*?<svg[^>]*>|<\/svg>[\s\S]*$/g, '')],
    fi: () => ({
      h: 182,
      d: (p?: any) =>
        mos(0.5, { p: [p(1), p(2)] }) +
        tt(262, 60, 'surface totale : 1', K[0], 13) +
        op(p(1), tt(60, 128, '0,2', '#fff', 16)) +
        op(p(2), tt(150, 142, '0,12', K[0], 15)) +
        op(p(3), tt(268, 112, 'P(B) = 0,32', K[2], 16)) +
        tt(262, 82, 'orange : B', K[2], 13, p(1)),
      s: [
        ['P(A) = [a:0,4:1]', "On représente les probabilités par un carré d'aire 1. A occupe <1:40 %> de la largeur."],
        ['P(A ∩ B) = [a:0,4:1] × 0,5 = [x:0,2:2]', 'Dans la partie A, B occupe la moitié de la hauteur. On <2:multiplie>.'],
        ['P(A\u0305 ∩ B) = 0,6 × 0,2 = [y:0,12:2]', "Dans l'autre partie, B occupe 20 % de la hauteur."],
        ['P(B) = [x:0,2:2] + [y:0,12:2] = [z:0,32:3]', "On <3:additionne> les deux morceaux : c'est la formule des probabilités totales."]
      ]
    }),
    im: [100, () => bx(16, 18, 140, 64, 'matin de pluie|40 % des jours', 1, 15) + bx(184, 18, 140, 64, 'bus en retard|?', 2, 16)],
    act: {
      t: 'La pluie retarde-t-elle le bus ?',
      s: 'Dans une ville, il pleut 40 % des matins. Les matins sans pluie, le bus est en retard avec une probabilité de 0,3. On veut savoir si la pluie change quelque chose. A : « il pleut ». B : « le bus est en retard ».',
      q: 'Si la pluie ne changeait rien, quelle serait la probabilité de retard un matin de pluie ?',
      av: ['0,3', '0,4', '0'],
      m: {
        c: 'Régler la probabilité de retard un matin de pluie pour que la pluie ne change rien.',
        s: [['Retard un matin de pluie', 0, 1, 0.1, 0.8]],
        h: 162,
        d: (v?: any) =>
          mos(v) +
          ln(24, 24 + 130 * (1 - v), 96, 24 + 130 * (1 - v), K[2], 3) +
          ln(96, 115, 204, 115, K[2], 3) +
          tt(268, 70, 'orange :', K[2], 14) +
          tt(268, 88, 'bus en retard', K[2], 14),
        b: (v?: any) => `Avec pluie : <2:${nf(v)}> ; sans pluie : <2:0,3>`,
        ok: (v?: any) => v === 0.3,
        non: 'Les deux hauteurs orange sont différentes : la pluie change la probabilité de retard.',
        oui: "Les deux hauteurs sont égales : savoir qu'il pleut n'apprend rien sur le retard. Les événements sont indépendants."
      },
      e: [
        st('Avec 0,8 : P(A ∩ B) = [[0,4]] × [[0,8]] = §', 'Quelle est la probabilité de « pluie et retard » ?', 0.32, 'Multiplier les deux probabilités.', 0.8),
        st('Sans pluie : [[0,6]] × [[0,3]] = §', 'Quelle est la probabilité de « pas de pluie et retard » ?', 0.18, 'Multiplier les deux probabilités.', 0.8),
        st('P(B) = [[0,32]] + [[0,18]] = §', 'Quelle est la probabilité de retard ?', 0.5, 'Additionner les deux cas.', 0.8),
        st(
          'P(A) × P(B) = [[0,4]] × [[0,5]] = 0,2, et P(A ∩ B) = [[0,32]]. Les événements § indépendants',
          'Comparer les deux nombres.',
          ['ne sont pas', 'sont'],
          'Pour des événements indépendants, ces deux nombres sont égaux.',
          0.8
        )
      ],
      c: "Deux événements sont indépendants quand la réalisation de l'un ne change pas la probabilité de l'autre. On a alors P(A ∩ B) = P(A) × P(B)."
    },
    ap: {
      o: [
        'Retard un matin de pluie',
        'P(B), tous matins confondus',
        [0.1, 0.3, 0.5, 1],
        (v?: any) => rnd(0.4 * v + 0.18, 2),
        'Pour quelle valeur trouve-t-on P(B) égale à 0,3 ?',
        ['Pour 0,3', 'Pour 0,5', 'Pour 0,1']
      ],
      k: 'Quand plusieurs chemins mènent à B, on {{additionne leurs probabilités}}. Si A et B sont indépendants, P(A ∩ B) est {{le produit}} de P(A) et P(B).',
      t: ['A et B sont indépendants, P(A) = 0,5 et P(B) = 0,6. Combien vaut P(A ∩ B) ?', 0.3, '0,5 × 0,6']
    }
  });
  /* emprunts */
  const emp: any = (n?: any, o: any = {}) =>
    PTSn(4, (k?: any) => {
      const x: any = 34 + k * 74,
        I: any = 200 - 50 * k,
        on: any = k < n,
        u: any = 0.085,
        y: any = 140;
      return (
        op(
          on ? 1 : 0.15,
          rc(x, y - 1000 * u, 50, 1000 * u, K[1], 1, 3) +
            rc(x, y - (1000 + I) * u - 2, 50, I * u, K[2], 1, 2) +
            tt(x + 25, y - 40, '1 000', '#fff', 14) +
            tt(x + 25, y - (1000 + I) * u - 8, `+ ${I}`, K[2], 14)
        ) + tt(x + 25, 158, `année ${k + 1}`, K[on ? 0 : 5], 12)
      );
    }).join('') + ln(22, 141, 326, 141, INK, 2.5);
  VIS('l_emprunt', {
    sc: () => [180, emp(4) + tt(96, 176, 'bleu : amortissement', K[1], 13) + tt(250, 176, 'orange : intérêts', K[2], 13)],
    fi: () => ({
      h: 166,
      d: (p?: any) =>
        p(3)
          ? emp(1 + Math.round(3 * p(3)))
          : emp(p(1) || p(2) ? 1 : 0) + (p(0) && !p(1) ? op(p(0), bx(90, 50, 160, 56, 'capital emprunté|4 000 €', 1, 16)) : ''),
      s: [
        ['capital : [c:4 000 €:1]', 'On emprunte 4 000 € à 5 % par an, remboursés en 4 ans.'],
        ['{[c:4 000:1]|4} = [a:1 000 €:1]', "Chaque année, on rembourse la même part du capital : c'est l'<1:amortissement>."],
        ['4 000 × 0,05 = [i:200 €:2]', 'On paie aussi des <2:intérêts>, calculés sur le capital restant dû. Annuité : 1 000 + 200 = 1 200 €.'],
        ['200 + 150 + 100 + 50 = [z:500 €:4]', "Le capital restant dû diminue, donc les intérêts aussi. Leur total est le <4:coût de l'emprunt>."]
      ]
    }),
    im: [
      92,
      () =>
        bx(8, 18, 92, 56, 'banque', 1, 15) +
        fle(106, 38, 226, 38, 1, K[1]) +
        fle(226, 58, 106, 58, 1, K[2]) +
        tt(166, 28, '4 000 €', K[1], 13) +
        tt(166, 78, 'plus de 4 000 €', K[2], 12) +
        bx(232, 18, 100, 56, 'emprunteur', 0, 15)
    ],
    act: {
      t: 'Combien coûte un emprunt ?',
      s: 'Une personne emprunte 4 000 € à 5 % par an pour acheter une moto. Elle rembourse 1 000 € du capital chaque année, plus les intérêts calculés sur la somme encore due.',
      q: 'Va-t-elle payer la même somme chaque année ?',
      av: ['Non, elle paiera de moins en moins', 'Oui, toujours 1 200 €', 'Non, elle paiera de plus en plus'],
      m: {
        c: "Trouver l'année où les intérêts sont de 100 €.",
        s: [['Année', 1, 4, 1, 1]],
        h: 166,
        d: (v?: any) => emp(v),
        b: (v?: any) => `Capital dû : ${nf(5000 - 1000 * v)} € ; intérêts : <2:${250 - 50 * v} €>`,
        ok: (v?: any) => v === 3,
        non: 'Cette année-là, les intérêts ne sont pas de 100 €.',
        oui: "L'année 3, il reste 2 000 € à rembourser. Les intérêts sont 2 000 × 0,05 = 100 €."
      },
      e: [
        st('Année 1 : [[4 000]] × 0,05 = § €', 'Quels sont les intérêts la première année ?', 200, 'Prendre 5 % du capital dû.', 1),
        st("Capital dû l'année 2 : [[4 000]] − [[1 000]] = § €", 'Quelle somme reste-t-il à rembourser ?', 3000, "Enlever la part remboursée l'année 1.", 2),
        st("Annuité de l'année 2 : [[1 000]] + [[150]] = § €", "Combien paie-t-on l'année 2 ?", 1150, 'Amortissement + intérêts', 2),
        st("Coût de l'emprunt : 200 + 150 + 100 + 50 = § €", "Combien l'emprunt coûte-t-il en tout ?", 500, 'Additionner tous les intérêts.', 4)
      ],
      c: "Chaque annuité contient une part du capital, l'amortissement, et des intérêts. Le coût de l'emprunt est le total des intérêts."
    },
    ap: {
      o: [
        'Année',
        'Annuité (€)',
        [1, 2, 3, 4],
        (v?: any) => 1250 - 50 * v,
        "Pourquoi l'annuité diminue-t-elle ?",
        ['Les intérêts diminuent', "L'amortissement diminue", 'Le taux diminue']
      ],
      k: "L'annuité est la somme de {{l'amortissement et des intérêts}}. Les intérêts sont calculés {{sur le capital restant dû}}.",
      t: ["On rembourse 24 mensualités de 110 € pour un emprunt de 2 500 €. Quel est le coût de l'emprunt, en euros ?", 140, '24 × 110 − 2 500']
    }
  });
  /* taux équivalents */
  const mois: any = (n?: any, o: any = {}) => {
    const u: any = 5.6,
      Y: any = (v?: any) => 128 - (v - 1000) * 0.78;
    let s: any = ln(24, 128, 326, 128, INK, 2.5);
    for (let k: any = 1; k <= 12; k++) {
      const x: any = 26 + (k - 1) * 24.6,
        on: any = k <= n,
        h: any = (1000 * 1.01 ** k - 1000) * 0.78;
      s +=
        rc(x, 128 - 10 * k * 0.78, 20, 10 * k * 0.78, K[1], on ? 1 : 0.14, 1) +
        (on ? rc(x, 128 - h, 20, h - 10 * k * 0.78, K[2], 1, 0) : '') +
        tt(x + 10, 144, k, K[k === n ? 2 : 5], 11);
    }
    return (
      s +
      tt(300, 160, 'mois', K[5], 12) +
      ln(24, 128 - 120 * 0.78, 326, 128 - 120 * 0.78, K[4], 2, '6 4') +
      tt(28, 128 - 120 * 0.78 - 6, '+ 12 %', K[4], 12, 1, 'start')
    );
  };
  VIS('l_taux', {
    sc: () => [
      112,
      bx(12, 38, 74, 36, '1 000 €', 1, 15) +
        bx(254, 38, 80, 36, '1 060 €', 3, 15) +
        arc(50, 294, 36, 14, 1, K[2], '× 1,06 en un an', 13) +
        PTSn(4, (k?: any) => arc(90 + k * 40, 128 + k * 40, 78, -10, 1, K[1])).join('') +
        tt(170, 58, '…', K[1], 18) +
        tt(170, 106, '× 1,00487 douze fois (environ)', K[1], 13)
    ],
    fi: () => ({
      h: 166,
      d: (p?: any) => mois(p(1) ? Math.max(1, Math.round(12 * p(1))) : 1) + op(p(2), rc(296, 24, 28, 122, K[3], 0.2, 4, K[3])),
      s: [
        ['1 000 × 1,01 = [a:1 010 €:1]', 'Un placement rapporte 1 % par mois. Après un mois, le capital est multiplié par <1:1,01>.'],
        ['1 000 × 1,01^{12} ≈ [b:1 126,83 €:2]', "On multiplie 12 fois de suite. Les <2:intérêts des intérêts> s'ajoutent chaque mois."],
        ['1,01^{12} ≈ [c:1,1268:3]', "En un an, le capital augmente d'environ <3:12,68 %>, et non de 12 %."],
        ['(1 + _t)^{12} = 1 + _T', 'Le taux mensuel _t et le taux annuel _T sont <3:équivalents> quand ils donnent le même capital après un an.']
      ]
    }),
    im: [92, () => bx(16, 20, 138, 54, 'banque A|1 % par mois', 1, 16) + bx(186, 20, 138, 54, 'banque B|12 % par an', 4, 16)],
    act: {
      t: 'Un pour cent par mois',
      s: 'Une banque A propose un placement à 1 % par mois, à intérêts composés. Une banque B propose 12 % par an. Une personne veut placer 1 000 € pendant un an.',
      q: 'Les deux placements rapportent-ils la même somme ?',
      av: ['Non, la banque A rapporte un peu plus', 'Oui, car 12 × 1 = 12', 'Non, la banque B rapporte un peu plus'],
      m: {
        c: "Avancer jusqu'à la fin de l'année dans la banque A.",
        s: [['Durée', 1, 12, 1, 3, 'mois']],
        h: 166,
        d: (v?: any) => mois(v),
        b: (v?: any) => `Banque A après <1:${v} mois> : <2:${v > 2 ? 'environ ' : ''}${nf(rnd(1000 * 1.01 ** v, 2))} €>`,
        ok: (v?: any) => v === 12,
        non: "L'année n'est pas terminée.",
        oui: 'La banque A donne environ 1 126,83 €, la banque B 1 120 €. Les parties orange sont les intérêts des intérêts.'
      },
      e: [
        st('Banque B : [[1 000]] × 1,12 = § €', 'Quel est le capital après un an ?', 1120, 'Augmenter de 12 %', 12),
        st('Banque A, après 2 mois : [[1 000]] × 1,01 × 1,01 = § €', 'Quel est le capital après 2 mois ?', 1020.1, '1 010 × 1,01', 2),
        st('Banque A, après un an : on multiplie § fois par 1,01', 'Combien y a-t-il de mois dans un an ?', 12, 'Une fois par mois', 12),
        st(
          '1,01^{12} ≈ 1,1268 : le taux annuel équivalent est environ § %',
          'Quel pourcentage correspond à ce coefficient ?',
          12.68,
          'Enlever 1, puis multiplier par 100.',
          12
        )
      ],
      c: "Un taux de 1 % par mois n'équivaut pas à 12 % par an, car les intérêts rapportent à leur tour. On compare les capitaux après la même durée."
    },
    ap: {
      o: [
        'Durée (mois)',
        'Capital dans la banque A (€)',
        [1, 2, 3, 6],
        (v?: any) => rnd(1000 * 1.01 ** v, 2),
        'Que fait-on chaque mois ?',
        ['On multiplie par 1,01', 'On ajoute 1 €', 'On multiplie par 1,12']
      ],
      k: "Deux taux sont équivalents quand ils donnent {{le même capital}} après la même durée. Pour passer d'un an à un mois, on utilise {{l'exposant {1|12}}}.".replace(
        "{{l'exposant {1|12}}}",
        '{{un exposant fractionnaire}} : {1|12}'
      ),
      t: ['Un prix est multiplié par 1,21 en 2 ans. Quel est le taux annuel moyen, en % ?', 10, '1,1 × 1,1 = 1,21']
    }
  });
  /* ajustement non affine */
  const NUA: any = [
      [1, 0.9],
      [2, 1.3],
      [3, 2.35],
      [4, 3.6],
      [5, 6.2]
    ],
    rM: any = (o: any = {}) => rep_({ x0: 0, x1: 6, y0: 0, y1: 8, ux: 44, uy: 19, l: 46, h: 20, ly: 2, ...o }),
    mo: any = (q?: any) => (x?: any) => 0.5 * q ** x,
    nua: any = (r?: any, k: any = 2, p: any = 1) =>
      NUA.map(([x, y]: any, i?: any) => ci(r.X(x), r.Y(y), 6.5 * (p === 1 ? 1 : Math.max(0, Math.min(1, p * 5 - i))), K[k])).join('');
  VIS('l_modele', {
    sc: () => {
      const r: any = rM({ uy: 17 });
      return [
        184,
        r.g +
          ln(r.X(0.75), r.Y(0), r.X(6), r.Y(6.75), K[5], 3, '7 5') +
          trace(cf(r, mo(1.65), 0, 5.5), 1, K[3], 4) +
          nua(r) +
          tt(r.X(2), r.Y(6.6), 'courbe : R^2 = 0,99', K[3], 14) +
          tt(r.X(2), r.Y(5.4), 'droite : R^2 = 0,92', K[5], 14)
      ];
    },
    fi: () => {
      const r: any = rM({ uy: 17 });
      return {
        h: 178,
        d: (p?: any) =>
          r.g +
          nua(r, 2, p(0)) +
          op(p(1) * (1 - 0.6 * p(2)), ln(r.X(0.75), r.Y(0), r.X(6), r.Y(6.75), K[5], 3, '7 5')) +
          trace(cf(r, mo(1.65), 0, 5.5), p(2), K[3], 4) +
          (p(3)
            ? seg(r.X(5.4), r.Y(0), r.X(5.4), r.Y(mo(1.65)(5.4)), p(3, 0, 0.5), K[1], 3, '6 4') +
              seg(r.X(5.4), r.Y(mo(1.65)(5.4)), r.X(0), r.Y(mo(1.65)(5.4)), p(3, 0.5), K[1], 3, '6 4')
            : ''),
        s: [
          ['', 'On représente les données par un <2:nuage de points>. Les points montent de plus en plus vite.'],
          ['R² = [a:0,92:0]', 'Une <1:droite> passe assez loin de certains points.'],
          ['R² = [b:0,99:3]', 'Une <3:courbe exponentielle> suit mieux le nuage : R² est plus proche de 1.'],
          ['', "Avec l'équation de la courbe, on peut <1:estimer> une valeur inconnue."]
        ]
      };
    },
    im: [92, () => bx(26, 16, 128, 60, 'une droite', 0, 16) + tt(170, 52, '?', K[0], 22) + bx(186, 16, 128, 60, 'une courbe', 3, 16)],
    act: {
      t: 'Prévoir le nombre de vues',
      s: 'Une vidéo devient populaire. Chaque jour, on note son nombre de vues, en milliers. On cherche une courbe qui passe près des points pour prévoir la suite.',
      q: 'Une droite est-elle le meilleur choix pour ce nuage de points ?',
      av: ['Non, les points suivent une courbe', 'Oui, une droite convient toujours', 'Aucune courbe ne peut convenir'],
      m: {
        c: 'Régler le nombre _q pour que la courbe _y = 0,5 × _q^{_x} passe au plus près des points.',
        s: [['Nombre q', 1, 2, 0.05, 1.2]],
        h: 192,
        d: (v?: any) => {
          const r: any = rM(),
            f: any = mo(v),
            xm: any = v > 1.02 ? Math.min(6, Math.log(16) / Math.log(v)) : 6;
          return (
            r.g + trace(cf(r, f, 0, xm), 1, K[3], 4) + NUA.map(([x, y]: any) => ln(r.X(x), r.Y(y), r.X(x), r.Y(Math.min(8, f(x))), K[4], 2.5)).join('') + nua(r)
          );
        },
        b: (v?: any) =>
          `_q = <3:${nf(v)}> ; écart total : <4:${nf(
            rnd(
              NUA.reduce((a: any, [x, y]: any) => a + Math.abs(y - mo(v)(x)), 0),
              1
            )
          )}>`,
        ok: (v?: any) => Math.abs(v - 1.65) < 0.01,
        non: "On peut encore réduire l'écart entre la courbe et les points.",
        oui: "Avec 1,65, la courbe passe tout près de tous les points. C'est un ajustement exponentiel."
      },
      e: [
        st('Pour _x = 0 : 0,5 × [[1,65]]^{0} = §', 'Que donne la formule au départ ?', 0.5, 'Un nombre à la puissance 0 est égal à 1.', 1.65),
        st('Chaque jour, le nombre de vues est multiplié par §', 'Quel nombre du modèle donne cette évolution ?', 1.65, 'Regarder la valeur de _q.', 1.65),
        st(
          'Un autre modèle a R² = 0,92, celui-ci a R² = 0,99. Le meilleur est §',
          'Quel modèle choisir ?',
          ['celui-ci', "l'autre"],
          'Le meilleur R² est le plus proche de 1.',
          1.65
        ),
        st(
          'Le nuage va de 1 à 5 jours. Prévoir le jour 8 est une §',
          "Comment s'appelle cette estimation ?",
          ['extrapolation', 'interpolation'],
          'Le jour 8 est en dehors des données.',
          1.65
        )
      ],
      c: 'On choisit un modèle selon la forme du nuage : droite, parabole, exponentielle… Plus R² est proche de 1, plus le modèle est fiable.'
    },
    ap: {
      o: [
        'Nombre _q',
        'Hauteur de la courbe pour _x = 2',
        [1, 1.4, 1.6, 2],
        (v?: any) => rnd(0.5 * v * v, 2),
        'Quand _q augmente, que devient la courbe ?',
        ['Elle monte plus vite', 'Elle descend', 'Elle ne change pas']
      ],
      k: 'On choisit le modèle {{selon la forme}} du nuage. Le meilleur ajustement a un R² {{proche de 1}}.',
      t: ["On utilise le modèle _y = 2_x² + 3. Quelle est l'estimation pour _x = 5 ?", 53, '2 × 25 + 3']
    }
  });
  /* espace */
  const E3: any = (x?: any, y?: any, z?: any, o: any = {}) => {
    const u: any = 25,
      P_: any = (a?: any, b?: any, c?: any) => [100 + b * u - a * u * 0.55, 128 + a * u * 0.5 - c * u],
      L: any = (p?: any, q?: any, c?: any, w: any = 2, d: any = '') => ln(...P_(...p), ...P_(...q), c, w, d),
      n: any = o.n ?? 3;
    return (
      fle(...P_(0, 0, 0), ...P_(3.4, 0, 0), 1, K[1], 2.4) +
      fle(...P_(0, 0, 0), ...P_(0, 8.4, 0), 1, K[2], 2.4) +
      fle(...P_(0, 0, 0), ...P_(0, 0, 4.7), 1, K[3], 2.4) +
      tt(P_(3.4, 0, 0)[0] - 10, P_(3.4, 0, 0)[1] + 6, '_x', K[1], 16) +
      tt(P_(0, 8.4, 0)[0] + 10, P_(0, 8.4, 0)[1] + 5, '_y', K[2], 16) +
      tt(P_(0, 0, 4.7)[0] - 12, P_(0, 0, 4.7)[1] + 8, '_z', K[3], 16) +
      PTSn(8, (k?: any) => ci(...P_(0, k + 1, 0), 2.4, K[2])).join('') +
      PTSn(4, (k?: any) => ci(...P_(0, 0, k + 1), 2.4, K[3])).join('') +
      PTSn(3, (k?: any) => ci(...P_(k + 1, 0, 0), 2.4, K[1])).join('') +
      (o.but
        ? ci(...P_(...o.but), 10, '#FFD8A8') +
          `<circle cx="${P_(...o.but)[0]}" cy="${P_(...o.but)[1]}" r="10" fill="none" stroke="${K[4]}" stroke-width="2.5"/>`
        : '') +
      (n > 0 ? L([0, 0, 0], [x * Math.min(1, n), 0, 0], K[1], 5) : '') +
      (n > 1 ? L([x, 0, 0], [x, y * Math.min(1, n - 1), 0], K[2], 5) : '') +
      (n > 2 ? L([x, y, 0], [x, y, z * Math.min(1, n - 2)], K[3], 5) + ci(...P_(x, y, z * Math.min(1, n - 2)), 6, K[4]) : '') +
      (o.v ? fle(...P_(0, 0, 0), ...P_(x, y, z), o.v, K[4], 3.6) : '')
    );
  };
  VIS('l_espace', {
    sc: () => [180, E3(2, 4, 3) + tt(196, 60, 'M(2 ; 4 ; 3)', K[4], 15) + tt(210, 170, '2 sur _x, 4 sur _y, 3 sur _z', K[0], 13)],
    fi: () => ({
      h: 176,
      d: (p?: any) => E3(2, 3, 6 / 2, { n: p(0) * 3, v: p(2) }) + (p(0) >= 1 ? tt(190, 58, 'M', K[4], 17) : ''),
      s: [
        ['M([a:2:1] ; [b:3:2] ; [c:3:3])', 'Pour aller de O à M, on avance de <1:2> sur _x, de <2:3> sur _y et de <3:3> sur _z.'],
        ['vecteur OM : ([a:2:1] ; [b:3:2] ; [c:3:3])', 'Le vecteur OM a les mêmes coordonnées que M : on fait arrivée moins départ.'],
        ['[a:2:1]² + [b:3:2]² + [c:3:3]² = 4 + 9 + 9 = [s:22:4]', 'Pour sa <4:longueur>, on additionne les carrés des trois coordonnées.'],
        ['OM = √[s:22:4] ≈ [z:4,69:4]', 'La <4:norme> du vecteur est la racine carrée de cette somme.']
      ]
    }),
    im: [
      112,
      () =>
        ln(20, 98, 320, 98, INK, 3) +
        `<ellipse cx="236" cy="36" rx="34" ry="8" fill="${CL[1]}" stroke="${K[1]}" stroke-width="2.5"/>` +
        ci(208, 28, 9, K[5]) +
        ci(264, 28, 9, K[5]) +
        ln(236, 44, 236, 96, K[5], 2, '5 4') +
        bx(30, 62, 70, 36, 'départ', 0, 14) +
        tt(150, 40, 'position ?', K[4], 15)
    ],
    act: {
      t: 'Où est le drone ?',
      s: "Un drone décolle du point O. Une application affiche sa position avec trois nombres : l'avancée _x, le décalage _y et la hauteur _z, en mètres. Ici, l'avancée est fixée à 2 m.",
      q: "Deux nombres suffisent-ils pour connaître la position du drone dans l'air ?",
      av: ['Non, il en faut trois', 'Oui, comme sur une carte', 'Non, il en faut quatre'],
      m: {
        c: 'Amener le drone sur la cible.',
        s: [
          ['Décalage y', 0, 7, 1, 1, 'm'],
          ['Hauteur z', 0, 4, 1, 1, 'm']
        ],
        h: 176,
        d: (y?: any, z?: any) => E3(2, y, z, { but: [2, 5, 4] }),
        b: (y?: any, z?: any) => `M(<1:2> ; <2:${y}> ; <3:${z}>) : 2² + ${y}² + ${z}² = <4:${4 + y * y + z * z}>`,
        ok: (y?: any, z?: any) => y === 5 && z === 4,
        non: "Le drone n'est pas sur la cible.",
        oui: "La cible est au point (2 ; 5 ; 4). Trois coordonnées repèrent un point de l'espace."
      },
      e: [
        st('Coordonnées de la cible : (2 ; 5 ; §)', 'Quelle est la hauteur de la cible ?', 4, 'Lire la troisième coordonnée.', [5, 4]),
        st('Somme des carrés : [[2]]² + [[5]]² + [[4]]² = §', 'Calculer cette somme.', 45, '4 + 25 + 16', [5, 4]),
        st(
          'Pour M(2 ; 4 ; 4), la somme des carrés est 36. La distance OM est √36 = § m',
          'Quelle est la distance ?',
          6,
          'Quel nombre positif a pour carré 36 ?',
          [4, 4]
        ),
        st('Du point (2 ; 1 ; 1) au point (2 ; 5 ; 4), le vecteur est (0 ; 4 ; §)', 'Quelle est la troisième coordonnée ?', 3, 'Arrivée − départ', [5, 4])
      ],
      c: "Dans l'espace, un point a trois coordonnées. La longueur d'un vecteur est la racine carrée de la somme des carrés de ses coordonnées."
    },
    ap: {
      o: [
        'Hauteur _z, pour _x = 2 et _y = 4',
        'Somme des carrés des coordonnées',
        [
          [1, [4, 1]],
          [2, [4, 2]],
          [3, [4, 3]],
          [4, [4, 4]]
        ],
        (v?: any) => 20 + v * v,
        'Pour quelle hauteur la distance OM est-elle égale à 6 m ?',
        ['4 m, car √36 = 6', '3 m, car √29 = 6', '1 m, car √21 = 6']
      ],
      k: "Un point de l'espace est repéré par {{trois coordonnées}}. La norme d'un vecteur est {{sa longueur}}.",
      t: ['Quelle est la norme du vecteur de coordonnées (2 ; 3 ; 6) ?', 7, '4 + 9 + 36 = 49']
    }
  });
  /* équations trigonométriques */
  const ceq: any = (a?: any, o: any = {}) => {
    const cx: any = 106,
      cy: any = 98,
      r: any = 76,
      t: any = (a * Math.PI) / 180,
      x: any = cx + r * Math.cos(t),
      y: any = cy - r * Math.sin(t),
      v: any = o.niv;
    return (
      ln(cx - r - 14, cy, cx + r + 16, cy) +
      ln(cx, cy + r + 10, cx, cy - r - 12) +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="2.2"/>` +
      (v !== undefined ? ln(cx + r * v, cy - r - 4, cx + r * v, cy + r + 4, K[2], 2.5, '6 4') : '') +
      (a
        ? trace(
            PTSn(41, (k?: any) => {
              const u: any = (t * k) / 40;
              return [cx + 24 * Math.cos(u), cy - 24 * Math.sin(u)];
            }),
            1,
            VIO,
            3
          )
        : '') +
      ln(cx, cy, x, y, VIO, 3) +
      ci(x, y, 7, VIO)
    );
  };
  VIS('l_eqtrig', {
    sc: () => [
      200,
      `<g>${ln(20, 98, 200, 98)}${ln(106, 186, 106, 12)}<circle cx="106" cy="98" r="76" fill="none" stroke="${INK}" stroke-width="2.2"/>${ln(24, 60, 188, 60, K[2], 2.5, '6 4')}${[
        30, 150
      ]
        .map((a?: any) => {
          const x: any = 106 + 76 * Math.cos((a * Math.PI) / 180),
            y: any = 98 - 76 * Math.sin((a * Math.PI) / 180);
          return ln(106, 98, x, y, VIO, 3) + ci(x, y, 7, K[3]);
        })
        .join('')}</g>` +
        tt(262, 54, 'sin(_x) = 0,5', K[2], 15) +
        tt(262, 82, 'deux solutions :', K[0], 14) +
        tt(262, 102, '30° et 150°', K[3], 15)
    ],
    fi: () => ({
      h: 194,
      d: (p?: any) => {
        const c: any = 106,
          C_: any = 98,
          r: any = 76,
          q: any = (a?: any, o?: any) => {
            const x: any = c + r * Math.cos((a * Math.PI) / 180),
              y: any = C_ - r * Math.sin((a * Math.PI) / 180);
            return op(o, ln(c, C_, x, y, VIO, 3) + ci(x, y, 7, K[3]));
          };
        return (
          ln(16, C_, 198, C_) +
          ln(c, 184, c, 10) +
          `<circle cx="${c}" cy="${C_}" r="${r}" fill="none" stroke="${INK}" stroke-width="2.2"/>` +
          seg(c + r / 2, 14, c + r / 2, 182, p(1), K[2], 3, '6 4') +
          q(60, p(2)) +
          q(-60, p(3)) +
          op(p(2), tt(168, 30, '60°', K[3], 15)) +
          op(p(3), tt(168, 178, '−60°', K[3], 15)) +
          op(p(1), tt(268, 100, 'abscisse 0,5', K[2], 14))
        );
      },
      s: [
        ['6 × cos(_x) = 3', 'On cherche les angles entre −180° et 180° qui vérifient cette équation.'],
        ['cos(_x) = {3|6} = [c:0,5:2]', "On isole le cosinus. Il faut les points du cercle d'<2:abscisse 0,5>."],
        ['_x = [a:60°:3]', 'La touche cos<sup>−1</sup> donne un <3:premier angle>.'],
        ['_x = [a:60°:3] ou _x = [b:−60°:3]', "Un second point a la même abscisse. Il est <3:symétrique> par rapport à l'axe horizontal."]
      ]
    }),
    im: [
      116,
      () => {
        const L: any = PTSn(81, (k?: any) => [24 + k * 3.7, 58 - 38 * Math.sin((k * Math.PI) / 20)]);
        return ln(20, 58, 328, 58, INK, 2) + trace(L, 1, K[1], 4) + ln(20, 39, 328, 39, K[2], 2.5, '6 4') + tt(170, 112, 'tension au cours du temps', K[1], 13);
      }
    ],
    act: {
      t: 'Deux angles pour une même valeur',
      s: "Un bras mécanique de longueur 1 m tourne autour d'un axe. Un capteur mesure seulement sa position horizontale. Pour l'angle 60°, le capteur affiche 0,5 m.",
      q: "Si le capteur affiche 0,5 m, est-on sûr que l'angle est 60° ?",
      av: ['Non, un autre angle est possible', 'Oui, un seul angle convient', 'Non, tous les angles sont possibles'],
      m: {
        c: "Trouver l'autre angle pour lequel le capteur affiche 0,5 m.",
        s: [['Angle', -180, 180, 15, 60, '°']],
        h: 194,
        d: (v?: any) => ceq(v, { niv: 0.5 }) + tt(264, 84, 'position', K[2], 15) + tt(264, 106, nf(rnd(Math.cos((v * Math.PI) / 180), 2)) + ' m', K[2], 18),
        b: (v?: any) =>
          `cos(<1:${nf(v)}°>) ${Number.isInteger(rnd(2 * Math.cos((v * Math.PI) / 180), 6)) ? '=' : '≈'} <2:${nf(rnd(Math.cos((v * Math.PI) / 180), 2))}>`,
        ok: (v?: any) => v === -60,
        non: "Ce n'est pas l'autre angle cherché.",
        oui: 'À −60°, le bras a la même position horizontale. Les deux points sont symétriques.'
      },
      e: [
        st('cos(60°) = [[0,5]] et cos(−60°) = §', 'Combien vaut le cosinus de −60° ?', 0.5, 'Lire la valeur du capteur.', -60),
        st("Pour l'angle 0°, le capteur affiche § m", 'Quelle est la position la plus à droite ?', 1, 'Le bras mesure 1 m.', 0),
        st(
          'Si le capteur affichait 1,2 m, il y aurait § solution',
          'Le bras mesure 1 m. Combien y aurait-il de solutions ?',
          0,
          'Un cosinus ne dépasse jamais 1.'
        ),
        st("Pour cos(_x) = cos(45°), l'autre solution est §°", "Quel est l'autre angle ?", -45, 'Les deux angles sont opposés.', -45)
      ],
      c: 'Une équation comme cos(_x) = 0,5 a deux solutions entre −180° et 180° : deux angles opposés. On les trouve par symétrie sur le cercle.'
    },
    ap: {
      o: [
        'Angle (°)',
        'Position horizontale (m)',
        [0, 60, 90, 180],
        (v?: any) => rnd(Math.cos((v * Math.PI) / 180), 2) || 0,
        'Pour quel angle le bras est-il vertical ?',
        ['90°', '0°', '180°']
      ],
      k: 'Deux angles opposés ont {{le même cosinus}}. Deux angles dont la somme est 180° ont {{le même sinus}}.',
      t: ["Entre 0° et 180°, sin(_x) = sin(40°) a deux solutions : 40° et une autre. Quelle est l'autre, en degrés ?", 140, '180 − 40']
    }
  });
})();
