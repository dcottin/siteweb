/* Contenu migré depuis Maths en série (src/vis1.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { rc, CL, K, tt, ci, FI, dro, mix, op, rep_, trace, seg, fle, poly_ } from './film';
import { PTSn, tvar, boite } from './lyc0';
import { SC } from './schemas';
import { ACT } from './act1';
import { AP } from './actplus';
import { ln, INK, VIO } from './figures';
import { R, nf, rnd } from './content';
/* ===== V11 : schémas, animations et activités des notions de seconde ===== */
export const st_: any = (l?: any, q?: any, a?: any, h?: any, v?: any) => ({ l, q, a, h, ...(v !== undefined ? { v: [].concat(v) } : {}) });
export const bx_: any = (x?: any, y?: any, w?: any, h?: any, t?: any, c: any = 0, z: any = 14) =>
  rc(x, y, w, h, CL[c], 1, 9, K[c]) +
  t
    .split('|')
    .map((l?: any, i?: any, a?: any) => tt(x + w / 2, y + h / 2 + 5 + (i - (a.length - 1) / 2) * (z + 4), l, K[c], z))
    .join('');
export const cf_: any = (r?: any, f?: any, a?: any, b?: any, n: any = 80) =>
  PTSn(n + 1, (k?: any) => {
    const x: any = a + ((b - a) * k) / n;
    return [r.X(x), r.Y(f(x))];
  });
export const pt_: any = (r?: any, x?: any, y?: any, c?: any, t: any = '', dx: any = 14, dy: any = -8, o: any = 1) =>
  ci(r.X(x), r.Y(y), 6, K[c], o) + (t ? tt(r.X(x) + dx, r.Y(y) + dy, t, K[c], 14, o) : '');
export const cro: any = (x?: any, y?: any, d?: any, c: any = K[3]) =>
  `<path d="M${x + 7 * d} ${y - 12} H${x} V${y + 12} H${x + 7 * d}" fill="none" stroke="${c}" stroke-width="3.5"/>`; // crochet : d = 1 ouvert vers la droite
export const cerc_: any = (x?: any, y?: any, r?: any, c?: any, w: any = 3, f: any = 'none') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
export const VIS: any = (id?: any, o?: any) => {
  SC[id] = o.sc;
  FI[id] = o.fi;
  const A: any = o.act;
  if (o.im) {
    A.ih = o.im[0];
    A.im = o.im[1];
  }
  ACT[id] = A;
  AP[id] = o.ap;
};
(() => {
  const st: any = st_,
    bx: any = bx_,
    cf: any = cf_,
    pt: any = pt_;
  /* inéquations */
  const cine: any = (v?: any) => {
    const u: any = 2.3,
      a: any = 9 * v,
      b: any = 24 + 5 * v;
    return (
      tt(14, 22, 'Sans carte', K[2], 14, 1, 'start') +
      PTSn(v, (k?: any) => rc(14 + k * 9 * u, 30, 9 * u, 30, K[2], 1, 3)).join('') +
      tt(20 + a * u, 51, a + ' €', K[2], 15, 1, 'start') +
      tt(14, 86, 'Avec la carte', K[1], 14, 1, 'start') +
      rc(14, 94, 24 * u, 30, K[5], 1, 3) +
      tt(14 + 12 * u, 114, 'carte', '#fff', 12) +
      PTSn(v, (k?: any) => rc(14 + (24 + k * 5) * u, 94, 5 * u, 30, K[1], 1, 3)).join('') +
      tt(20 + b * u, 115, b + ' €', K[1], 15, 1, 'start')
    );
  };
  VIS('l_ineq', {
    sc: () => {
      const D: any = dro(-2, 6, 1, 56, 26, 312);
      return [
        112,
        D.g +
          ln(D.X(2), 56, 316, 56, K[3], 7) +
          cro(D.X(2), 56, -1) +
          tt(D.X(2), 34, '2 exclu', K[4], 13) +
          tt(D.X(4.4), 38, 'solutions', K[3], 15) +
          tt(170, 104, '_x > 2 : intervalle ]2 ; +∞[', K[3], 15)
      ];
    },
    fi: () => {
      const a: any = R(2, 5),
        k: any = R(1, 5),
        b: any = R(1, 9),
        c: any = a * k + b,
        D: any = dro(-1, 8, 1, 62, 26, 306);
      return {
        h: 104,
        d: (p?: any) =>
          D.g +
          (p(3) ? ln(D.X(k), 62, mix(D.X(k), 314, p(3)), 62, K[3], 7) + cro(D.X(k), 62, -1) + tt(D.X(k) + 60, 38, 'solutions', K[3], 15, p(3)) : '') +
          op(p(2), ci(D.X(k), 62, p(3) ? 0 : 7, K[2]) + tt(D.X(k), 102, k, K[2], 1)),
        s: [
          [`[a:${a}_x:1] + [b:${b}:4] > [c:${c}:2]`, `Une inéquation se résout presque comme une équation. On veut isoler <1:_x>.`],
          [`[a:${a}_x:1] > [d:${c - b}:2←c,b]`, `On enlève <4:${b}> dans les deux membres : ${c} − ${b} = ${c - b}.`],
          [`_x > [k:${k}:3←d]`, `On divise par <1:${a}>, un nombre <3:positif> : le sens de l'inégalité ne change pas.`],
          [`_x > [k:${k}:3]`, `Toutes les valeurs supérieures à ${k} conviennent. Le crochet est tourné vers l'extérieur : ${k} n'est pas une solution.`]
        ]
      };
    },
    im: [112, () => bx(16, 14, 146, 84, 'Sans carte|9 €|par séance', 2, 16) + bx(178, 14, 146, 84, 'Avec la carte|24 € au départ|+ 5 € par séance', 1, 15)],
    act: {
      t: 'Carte de cinéma',
      s: "Au cinéma, une séance coûte 9 €. Avec une carte d'abonnement à 24 €, chaque séance ne coûte plus que 5 €.",
      q: 'La carte est-elle avantageuse pour 4 séances ?',
      av: ['Non', 'Oui', 'Les deux prix sont égaux'],
      m: {
        c: 'Trouver le plus petit nombre de séances pour lequel la carte est moins chère.',
        s: [['Nombre de séances', 1, 12, 1, 2]],
        h: 136,
        d: cine,
        b: (v?: any) => `<2:${9 * v} €> sans carte ; <1:${24 + 5 * v} €> avec la carte`,
        ok: (v?: any) => v === 7,
        non: "Ce n'est pas le plus petit nombre de séances qui convient.",
        oui: 'À partir de 7 séances, la barre bleue est plus courte. Il y a donc plusieurs solutions : 7, 8, 9…'
      },
      e: [
        st('Sans carte, 6 séances : [[9]] × [[6]] = § €', 'Combien paie-t-on sans carte ?', 54, "Prix d'une séance × nombre de séances", 6),
        st('Avec la carte, 6 séances : [[24]] + [[5]] × [[6]] = § €', 'Combien paie-t-on avec la carte ?', 54, 'La multiplication est prioritaire.', 6),
        st('On veut 24 + 5_x < 9_x. En enlevant 5_x : 24 < §_x', 'Quel nombre multiplie _x ?', 4, '9_x − 5_x'),
        st('[[24]] < [[4]]_x, donc _x > §', 'Quelle valeur faut-il dépasser ?', 6, 'Diviser les deux membres par 4.', 7)
      ],
      c: 'Une inéquation compare deux quantités. Elle a souvent une infinité de solutions : ici, tous les nombres supérieurs à 6.'
    },
    ap: {
      o: [
        'Nombre de séances',
        'Prix avec la carte (€)',
        [2, 5, 8, 10],
        (v?: any) => 24 + 5 * v,
        'Dans quel cas la carte est-elle avantageuse ?',
        ['À partir de 7 séances', 'Toujours', "Jusqu'à 6 séances"]
      ],
      k: 'Une inéquation compare {{deux quantités}}. Ses solutions sont {{tous les nombres}} qui la rendent vraie.',
      t: [
        "Un forfait coûte 10 €, puis 2 € par entrée. Sans forfait, une entrée coûte 4 €. À partir de combien d'entrées le forfait est-il moins cher ?",
        6,
        '10 + 2_x < 4_x donne _x > 5'
      ]
    }
  });
  /* tableau de variations */
  const alt: any = (x?: any) => 3 - 2 * Math.cos(((x - 1) * Math.PI) / 3),
    rA: any = () => rep_({ x0: 0, x1: 6, y0: 0, y1: 6, ux: 42, uy: 20, l: 60, h: 20 });
  VIS('l_varia', {
    sc: () => {
      const r: any = rep_({ x0: 0, x1: 6, y0: 0, y1: 6, ux: 38, uy: 13, l: 80, h: 18, ly: 2 }),
        c: any = (a?: any, b?: any, k?: any) => trace(cf(r, alt, a, b), 1, K[k], 4);
      return [
        246,
        r.g +
          c(0, 1, 4) +
          c(1, 4, 3) +
          c(4, 6, 4) +
          pt(r, 1, 1, 2) +
          pt(r, 4, 5, 2) +
          tvar(
            [0, 1, 4, 6],
            [
              [2, 1],
              [1, 0],
              [5, 1],
              [2, 0]
            ],
            null,
            { x: 14, y: 132 }
          )
      ];
    },
    fi: () => {
      const r: any = rep_({ x0: 0, x1: 6, y0: 0, y1: 6, ux: 38, uy: 14, l: 80, h: 18, ly: 2 });
      return {
        h: 252,
        d: (p?: any) => {
          const q: any = (p(0) * 1) / 6 + (p(1) * 3) / 6 + (p(2) * 2) / 6,
            s1: any = p(0) / 3 + p(1) / 3 + p(2) / 3;
          return (
            r.g +
            trace(cf(r, alt, 0, 1), p(0), K[4], 4) +
            trace(cf(r, alt, 1, 4), p(1), K[3], 4) +
            trace(cf(r, alt, 4, 6), p(2), K[4], 4) +
            ci(r.X(6 * q), r.Y(alt(6 * q)), 7, K[2], p(3) ? 0 : 1) +
            pt(r, 1, 1, 1, '1', 0, -10, p(3)) +
            pt(r, 4, 5, 2, '5', 0, -10, p(3)) +
            tvar(
              [0, 1, 4, 6],
              [
                [2, 1],
                [1, 0],
                [5, 1],
                [2, 0]
              ],
              null,
              { x: 14, y: 138, p: s1 }
            )
          );
        },
        s: [
          ['', 'On suit la courbe de gauche à droite. Elle <4:descend> : la fonction est <4:décroissante>, la flèche descend.'],
          ['', 'Entre 1 et 4, elle <3:monte> : la fonction est <3:croissante>, la flèche monte.'],
          ['', 'Après 4, elle <4:descend> de nouveau.'],
          [
            'minimum : [a:1:1] ; maximum : [b:5:2]',
            'Au bout des flèches, on écrit les images. La plus petite est le <1:minimum>, la plus grande le <2:maximum>.'
          ]
        ]
      };
    },
    im: [
      104,
      () =>
        `<path d="M10 96 Q60 100 92 92 Q150 78 196 26 Q220 4 246 28 Q286 70 330 82 L330 100 L10 100 Z" fill="${CL[3]}" stroke="${K[3]}" stroke-width="3"/>` +
        tt(36, 84, 'départ', K[0], 13) +
        tt(304, 50, 'arrivée', K[0], 13)
    ],
    act: {
      t: 'Le profil de la randonnée',
      s: "Une application affiche l'altitude d'un chemin de 6 km. Avant de partir, on veut résumer ce graphique en quelques mots : où le chemin monte, où il descend.",
      q: "Combien de fois le chemin change-t-il de sens, de la montée à la descente ou l'inverse ?",
      av: ['2 fois', '1 fois', '3 fois'],
      m: {
        c: "Avancer jusqu'au point le plus haut du chemin.",
        s: [['Distance', 0, 6, 1, 1, 'km']],
        h: 166,
        d: (v?: any) => {
          const r: any = rA();
          return (
            r.g +
            trace(cf(r, alt, 0, 6), 1, K[5], 3) +
            (v ? trace(cf(r, alt, 0, v), 1, K[1], 5) : '') +
            ln(r.X(v), r.Y(0), r.X(v), r.Y(alt(v)), K[2], 2.5, '5 4') +
            ci(r.X(v), r.Y(alt(v)), 8, K[2]) +
            tt(28, 60, '× 100 m', K[5], 11)
          );
        },
        b: (v?: any) => `Au km <2:${v}>, l'altitude est de <1:${nf(rnd(100 * alt(v)))} m>`,
        ok: (v?: any) => v === 4,
        non: 'Il existe un point plus haut sur le chemin.',
        oui: 'Le sommet est au km 4. Avant, le chemin monte. Après, il descend.'
      },
      e: [
        st("L'altitude la plus basse est atteinte au km §", 'Où est le point le plus bas ?', 1, 'Chercher le creux de la courbe.', 1),
        st("Entre le km [[1]] et le km [[4]], l'altitude §", "Que fait l'altitude ?", ['augmente', 'diminue'], 'Suivre la courbe de gauche à droite.', 2),
        st("L'altitude maximale est de § m", "Quelle est l'altitude au sommet ?", 500, 'Lire la valeur affichée au km 4.', 4),
        st(
          'Après le km [[4]], la fonction est §',
          'Comment appelle-t-on une fonction qui descend ?',
          ['décroissante', 'croissante'],
          'Les valeurs diminuent.',
          5
        )
      ],
      c: 'Un tableau de variations résume une courbe avec des flèches. Au bout des flèches, on écrit les valeurs les plus hautes et les plus basses.'
    },
    ap: {
      o: [
        'Distance (km)',
        'Altitude (m)',
        [0, 2, 3, 5],
        (v?: any) => rnd(100 * alt(v)),
        "Entre le km 2 et le km 3, comment varie l'altitude ?",
        ['Elle augmente', 'Elle diminue', 'Elle ne change pas']
      ],
      k: 'Une fonction croissante a une courbe {{qui monte}}. Une fonction décroissante a une courbe {{qui descend}}.',
      t: ['Une fonction augmente de 2 à 9, puis diminue de 9 à 4. Quel est son maximum ?', 9, 'La plus grande valeur atteinte']
    }
  });
  /* résolution graphique */
  const hb: any = (x?: any) => (x * (6 - x)) / 2,
    rB: any = (o: any = {}) => rep_({ x0: 0, x1: 6, y0: 0, y1: 5, ux: 42, uy: 26, l: 46, h: 22, ...o }),
    niv: any = (r?: any, c?: any, o: any = 1) => {
      const L: any = c < 4.5 ? [3 - Math.sqrt(9 - 2 * c), 3 + Math.sqrt(9 - 2 * c)] : c === 4.5 ? [3] : [];
      return op(o, ln(r.X(0), r.Y(c), r.X(6), r.Y(c), K[2], 3)) + L.map((x?: any) => ci(r.X(x), r.Y(c), 7, K[3], o)).join('');
    },
    sol: any = (c?: any) => (c > 4.5 ? [] : c === 4.5 ? [3] : [3 - Math.sqrt(9 - 2 * c), 3 + Math.sqrt(9 - 2 * c)]);
  VIS('l_resg', {
    sc: () => {
      const r: any = rB({ uy: 22 }),
        f: any = (x?: any) => hb(x) * 0.8;
      return [
        168,
        r.g +
          trace(
            cf(r, (x?: any) => x * (6 - x) * 0.4, 0, 6),
            1,
            K[1],
            4
          ) +
          ln(r.X(0), r.Y(2), r.X(6), r.Y(2), K[2], 3) +
          [1, 5].map((x?: any) => ln(r.X(x), r.Y(2), r.X(x), r.Y(0), K[3], 3, '5 4') + ci(r.X(x), r.Y(2), 6, K[3])).join('') +
          tt(r.X(3), r.Y(2) - 7, '_y = 2', K[2], 14) +
          tt(r.X(3), 164, 'solutions : 1 et 5', K[3], 14)
      ];
    },
    fi: () => {
      const r: any = rB({ uy: 24 });
      return {
        h: 180,
        d: (p?: any) =>
          r.g +
          trace(cf(r, hb, 0, 6), p(0), K[1], 4) +
          seg(r.X(0), r.Y(2.5), r.X(6), r.Y(2.5), p(1), K[2], 3.5) +
          [1, 5]
            .map(
              (x?: any, k?: any) =>
                ci(r.X(x), r.Y(2.5), 8 * p(1, 0.6), K[3]) + seg(r.X(x), r.Y(2.5), r.X(x), r.Y(0), p(2, k * 0.4, k * 0.4 + 0.5), K[3], 3, '6 4')
            )
            .join('') +
          op(p(3), trace(cf(r, hb, 1, 5), 1, K[4], 7) + ln(r.X(1), r.Y(0), r.X(5), r.Y(0), K[4], 6)),
        s: [
          ['_f(_x) = [c:2,5:2]', "On cherche les nombres dont l'image est 2,5. On regarde la <1:courbe de _f>."],
          ['_f(_x) = [c:2,5:2]', 'On trace la <2:droite horizontale> à la hauteur 2,5. On marque les <3:points communs>.'],
          ['_x = [a:1:3] ou _x = [b:5:3]', "On descend sur l'axe horizontal. Les <3:abscisses> sont les solutions de l'équation."],
          ['_f(_x) ≥ 2,5 : [i:de 1 à 5:4]', "Entre ces deux nombres, la courbe est <4:au-dessus de la droite>. Ce sont les solutions de l'inéquation."]
        ]
      };
    },
    im: [
      110,
      () =>
        `<path d="M30 96 Q170 -66 310 96" fill="none" stroke="${K[5]}" stroke-width="3" stroke-dasharray="7 6"/>` +
        ln(10, 98, 330, 98, INK, 3) +
        ci(104, 36, 14, K[2]) +
        ln(100, 24, 108, 48, '#fff', 2) +
        ln(92, 34, 116, 38, '#fff', 2)
    ],
    act: {
      t: 'À quel moment ?',
      s: "Un ballon est lancé en l'air. Le graphique donne sa hauteur, en mètres, pendant les 6 secondes du vol. Une photo montre le ballon à une hauteur de 2,5 m.",
      q: 'Peut-on savoir à quel moment la photo a été prise ?',
      av: ['Il y a deux moments possibles', 'Oui, un seul moment est possible', "Non, ce n'est jamais possible"],
      m: {
        c: 'Placer la droite horizontale à la hauteur indiquée par la photo.',
        s: [['Hauteur', 0, 5, 0.5, 1, 'm']],
        h: 188,
        d: (v?: any) => {
          const r: any = rB();
          return (
            r.g +
            trace(cf(r, hb, 0, 6), 1, K[1], 4) +
            niv(r, v) +
            sol(v)
              .map((x?: any) => ln(r.X(x), r.Y(v), r.X(x), r.Y(0), K[3], 2.5, '5 4'))
              .join('')
          );
        },
        b: (v?: any) => {
          const L: any = sol(v).map((x?: any) => rnd(x, 1));
          return L.length ? `Hauteur <2:${nf(v)} m> à <3:${L.map((x?: any) => nf(x)).join(' s et ')} s>` : `La hauteur <2:${nf(v)} m> n'est jamais atteinte`;
        },
        ok: (v?: any) => v === 2.5,
        non: "La droite n'est pas à la hauteur de la photo.",
        oui: 'La droite coupe la courbe en deux points : le ballon passe deux fois à cette hauteur.'
      },
      e: [
        st('Premier passage à 2,5 m : _x = § s', 'À quel moment, pendant la montée ?', 1, "Descendre du premier point commun vers l'axe horizontal.", 2.5),
        st('Second passage à 2,5 m : _x = § s', 'À quel moment, pendant la descente ?', 5, 'Descendre du second point commun.', 2.5),
        st("L'équation _f(_x) = [[2,5]] a § solutions", 'Combien y a-t-il de solutions ?', 2, 'Compter les points communs.', 2.5),
        st(
          "L'équation _f(_x) = [[5]] a § solution",
          'La droite est placée à la hauteur 5. Combien y a-t-il de solutions ?',
          0,
          'La droite passe au-dessus de la courbe.',
          5
        )
      ],
      c: 'Pour résoudre _f(_x) = c, on trace une droite horizontale. Les solutions sont les abscisses des points communs avec la courbe.'
    },
    ap: {
      o: [
        'Hauteur (m)',
        'Nombre de moments où le ballon est à cette hauteur',
        [2.5, 4, 4.5, 5],
        (v?: any) => (v < 4.5 ? 2 : v === 4.5 ? 1 : 0),
        'Que se passe-t-il pour une hauteur de 4,5 m ?',
        ["Le ballon l'atteint une seule fois", "Le ballon l'atteint deux fois", "Le ballon ne l'atteint jamais"]
      ],
      k: 'Les solutions de _f(_x) = c sont {{les abscisses des points}} où la courbe a pour hauteur c. Il peut y avoir {{plusieurs solutions}}.',
      t: ["Une courbe et une droite horizontale ont 3 points communs. Combien de solutions a l'équation ?", 3, 'Une solution par point commun']
    }
  });
  /* fonction carré */
  const rC: any = (o: any = {}) => rep_({ x0: -3, x1: 3, y0: 0, y1: 9, ux: 42, uy: 17, l: 44, h: 22, ...o }),
    q2: any = (x?: any) => x * x;
  VIS('l_carre', {
    sc: () => {
      const r: any = rC();
      return [
        204,
        r.g +
          trace(cf(r, q2, -3, 0), 1, K[4], 4) +
          trace(cf(r, q2, 0, 3), 1, K[3], 4) +
          ln(r.X(-2), r.Y(4), r.X(2), r.Y(4), K[2], 2.5, '6 4') +
          pt(r, -2, 4, 2) +
          pt(r, 2, 4, 2) +
          tt(r.X(-1.3), r.Y(7.4), 'descend', K[4], 13) +
          tt(r.X(1.3), r.Y(7.4), 'monte', K[3], 13)
      ];
    },
    fi: () => {
      const r: any = rC();
      return {
        h: 206,
        d: (p?: any) =>
          r.g +
          PTSn(7, (k?: any) => ci(r.X(k - 3), r.Y((k - 3) ** 2), 6 * p(0, k * 0.1, k * 0.1 + 0.3), K[1])).join('') +
          trace(cf(r, q2, -3, 3), p(1), VIO, 4) +
          (p(2)
            ? ln(r.X(-2), r.Y(4), mix(r.X(-2), r.X(2), p(2)), r.Y(4), K[2], 3, '6 4') + ci(r.X(-2), r.Y(4), 8, K[2]) + ci(r.X(2), r.Y(4), 8, K[2], p(2, 0.8))
            : '') +
          (p(3) ? trace(cf(r, q2, -3, 0), p(3, 0, 0.5), K[4], 6) + trace(cf(r, q2, 0, 3), p(3, 0.5), K[3], 6) + ci(r.X(0), r.Y(0), 7, K[2], p(3)) : ''),
        s: [
          ['(−3)^{2} = [a:9:1] ; (−2)^{2} = [b:4:1] ; (−1)^{2} = [c:1:1]', 'On calcule le carré de chaque nombre, puis on place les points.'],
          ['_f(_x) = _x^{2}', "On relie les points par une courbe : c'est une <1:parabole>."],
          ['(−2)^{2} = [a:4:2] et 2^{2} = [b:4:2]', "Deux nombres opposés ont le <2:même carré>. L'axe vertical est un <2:axe de symétrie>."],
          ['', "La courbe <4:descend> jusqu'à 0, puis elle <3:monte>. Le <2:minimum> est 0."]
        ]
      };
    },
    im: [
      104,
      () =>
        rc(60, 34, 36, 36, CL[1], 1, 2, K[1]) +
        tt(78, 92, 'terrasse actuelle', K[1], 13) +
        fle(134, 54, 190, 54, 1, K[5]) +
        rc(216, 8, 72, 72, CL[2], 1, 2, K[2]) +
        tt(252, 98, 'terrasse agrandie', K[2], 13)
    ],
    act: {
      t: 'Agrandir une terrasse',
      s: 'Une terrasse carrée est recouverte de dalles de 1 m de côté. Son côté mesure 2 m. On veut doubler le côté de la terrasse.',
      q: 'Par combien faut-il multiplier le nombre de dalles ?',
      av: ['Par 4', 'Par 2', 'Par 8'],
      m: {
        c: 'Régler le côté sur le double de 2 m et observer le nombre de dalles.',
        s: [['Côté', 1, 6, 1, 2, 'm']],
        h: 158,
        d: (v?: any) => {
          const u: any = 23,
            x: any = 170 - (v * u) / 2;
          return PTSn(v * v, (k?: any) => rc(x + (k % v) * u, 8 + Math.floor(k / v) * u, u, u, k % v < 2 && k < 2 * v ? K[1] : CL[2], 1, 2, K[5])).join('');
        },
        b: (v?: any) => `Côté <1:${v} m> : <2:${v * v} dalles>`,
        ok: (v?: any) => v === 4,
        non: "Ce côté n'est pas le double de 2 m.",
        oui: 'Avec un côté de 4 m, il faut 16 dalles au lieu de 4. Le nombre de dalles est multiplié par 4.'
      },
      e: [
        st('Côté de 3 m : [[3]]^{2} = § dalles', 'Combien faut-il de dalles ?', 9, '3 rangées de 3 dalles', 3),
        st('Côté de 5 m : [[5]]^{2} = § dalles', 'Combien faut-il de dalles ?', 25, '5 rangées de 5 dalles', 5),
        st(
          "Le tableau de cette fonction n'est pas proportionnel : {[[4]]|2} = 2 et {[[25]]|5} = §",
          'Quel est ce quotient ?',
          5,
          'Dans une situation de proportionnalité, tous les quotients seraient égaux.',
          5
        ),
        st('(−3)^{2} = §', 'Combien vaut le carré de −3 ?', 9, '(−3) × (−3)')
      ],
      c: "La fonction carré associe à chaque nombre son carré. Elle n'est pas proportionnelle : doubler le nombre multiplie son carré par 4."
    },
    ap: {
      o: [
        'Côté (m)',
        'Nombre de dalles',
        [1, 2, 3, 5],
        (v?: any) => v * v,
        'Que fait-on pour passer du côté au nombre de dalles ?',
        ['On multiplie le côté par lui-même', 'On multiplie le côté par 2', 'On ajoute toujours le même nombre']
      ],
      k: 'La fonction carré associe à chaque nombre {{son carré}}. Deux nombres opposés ont {{le même carré}}.',
      t: ['Quel nombre positif a pour carré 49 ?', 7, '7 × 7']
    }
  });
  /* systèmes */
  const rS: any = (o: any = {}) => rep_({ x0: 0, x1: 5, y0: 0, y1: 14, sy: 2, ux: 50, uy: 24, l: 44, h: 22, ...o }),
    dA: any = (x?: any) => 4 + 2 * x,
    dB: any = (x?: any) => 1 + 3 * x,
    lgn: any = (r?: any, f?: any, c?: any, a: any = 0, b: any = 5, p: any = 1) => seg(r.X(a), r.Y(f(a)), r.X(b), r.Y(f(b)), p, K[c], 4);
  VIS('l_syst', {
    sc: () => {
      const r: any = rS({ y1: 14, uy: 20, xn: '_x' });
      return [
        186,
        r.g +
          lgn(r, dA, 1) +
          lgn(r, dB, 2, 0, 4.33) +
          ln(r.X(3), r.Y(10), r.X(3), r.Y(0), K[3], 2.5, '5 4') +
          ln(r.X(3), r.Y(10), r.X(0), r.Y(10), K[3], 2.5, '5 4') +
          ci(r.X(3), r.Y(10), 7, K[3]) +
          tt(r.X(3) - 34, r.Y(10) - 10, '(3 ; 10)', K[3], 14)
      ];
    },
    fi: () => {
      const r: any = rS({ uy: 22 });
      return {
        h: 200,
        d: (p?: any) =>
          r.g +
          lgn(r, dA, 1, 0, 5, p(0, 0, 0.5)) +
          lgn(r, dB, 2, 0, 4.33, p(0, 0.5)) +
          (p(1) ? ci(r.X(3), r.Y(10), 9 * p(1), K[3]) : '') +
          seg(r.X(3), r.Y(10), r.X(3), r.Y(0), p(2), K[3], 3, '6 4') +
          seg(r.X(3), r.Y(10), r.X(0), r.Y(10), p(3), K[3], 3, '6 4'),
        s: [
          ['_y = [a:2_x + 4:1] et _y = [b:3_x + 1:2]', 'Un système contient deux équations. Chacune est représentée par une droite.'],
          ['[a:2_x + 4:1] = [b:3_x + 1:2]', 'On cherche le <3:point commun> : pour lui, les deux valeurs de _y sont égales.'],
          ['4 − 1 = 3_x − 2_x, donc _x = [x:3:3]', "On résout l'équation : _x = <3:3>."],
          ['_y = 2 × [x:3:3] + 4 = [y:10:3]', 'On remplace _x par 3. La solution du système est le couple <3:(3 ; 10)>.']
        ]
      };
    },
    im: [100, () => bx(16, 10, 146, 80, 'Offre A|4 € au départ|+ 2 € par heure', 1, 15) + bx(178, 10, 146, 80, 'Offre B|1 € au départ|+ 3 € par heure', 2, 15)],
    act: {
      t: 'Louer une trottinette',
      s: "Deux sociétés louent des trottinettes. L'offre A coûte 4 € au départ, puis 2 € par heure. L'offre B coûte 1 € au départ, puis 3 € par heure.",
      q: "L'offre B est-elle toujours la moins chère ?",
      av: ['Non, cela dépend de la durée', 'Oui, car elle coûte 1 € au départ', "Non, l'offre A est toujours moins chère"],
      m: {
        c: 'Trouver la durée pour laquelle les deux offres ont le même prix.',
        s: [['Durée', 0, 4, 1, 1, 'h']],
        h: 212,
        d: (v?: any) => {
          const r: any = rS();
          return (
            r.g +
            lgn(r, dA, 1) +
            lgn(r, dB, 2, 0, 4.33) +
            ln(r.X(v), r.Y(0), r.X(v), r.Y(14), K[5], 2, '5 4') +
            ci(r.X(v), r.Y(dA(v)), 7, K[1]) +
            ci(r.X(v), r.Y(dB(v)), v === 3 ? 7 : 7, K[v === 3 ? 3 : 2]) +
            tt(r.X(4.6), r.Y(11.2), 'A', K[1], 16) +
            tt(r.X(3.85), r.Y(13.4), 'B', K[2], 16)
          );
        },
        b: (v?: any) => `Offre A : <1:${dA(v)} €> ; offre B : <2:${dB(v)} €>`,
        ok: (v?: any) => v === 3,
        non: 'Les deux prix sont différents.',
        oui: 'Pour 3 h, les deux offres coûtent 10 €. Les deux droites se coupent en ce point.'
      },
      e: [
        st('Offre A : _y = 2_x + §', 'Quel est le prix au départ ?', 4, 'Le prix payé même pour 0 h.', 0),
        st('Offre B : _y = §_x + 1', "Quel est le prix d'une heure ?", 3, 'Le prix ajouté pour chaque heure.', 1),
        st('Les prix sont égaux quand _x = §', 'Pour quelle durée ?', 3, "Regarder l'abscisse du point commun.", 3),
        st("Pour 4 h, l'offre la moins chère est l'offre §", 'Quelle offre choisir ?', ['A', 'B'], 'La droite la plus basse donne le prix le plus petit.', 4)
      ],
      c: "Résoudre un système, c'est trouver le couple (_x ; _y) qui vérifie les deux équations. C'est le point commun aux deux droites."
    },
    ap: {
      o: [
        'Durée (h)',
        'Écart entre les deux prix (€)',
        [0, 1, 2, 3],
        (v?: any) => Math.abs(dA(v) - dB(v)),
        "Que devient l'écart entre les deux prix ?",
        ['Il diminue de 1 € par heure', 'Il augmente de 1 € par heure', 'Il ne change pas']
      ],
      k: "La solution d'un système vérifie {{les deux équations}} à la fois. Sur le graphique, c'est {{le point commun}} aux deux droites.",
      t: ["Les droites _y = _x + 6 et _y = 3_x se coupent. Quelle est l'abscisse du point commun ?", 3, '3_x = _x + 6']
    }
  });
  /* classes et histogramme */
  const TJ: any = [4, 6, 7, 8, 9, 12, 12, 12, 13, 15, 15, 16, 17, 18, 19, 21, 22, 24, 26, 28],
    cls: any = (w?: any) => PTSn(Math.ceil(30 / w), (k?: any) => TJ.filter((v?: any) => v >= k * w && v < (k + 1) * w).length),
    his: any = (w?: any, o: any = {}) => {
      const E: any = cls(w),
        L: any = (270 * w) / 30,
        u: any = o.u || (w > 10 ? 6 : 10.5),
        y0: any = 142;
      return (
        PTSn(E.length, (k?: any) => {
          const x: any = 40 + k * L,
            l: any = Math.min(L, 310 - x);
          return (
            rc(x, y0 - E[k] * u * (o.p ?? 1), l, E[k] * u * (o.p ?? 1), K[k === o.hi ? 2 : 1], 0.85, 1) +
            tt(x + l / 2, y0 - E[k] * u - 5, E[k], K[k === o.hi ? 2 : 1], 13, o.p === undefined ? 1 : o.p)
          );
        }).join('') +
        ln(34, y0, 322, y0, INK, 2.5) +
        PTSn(7, (k?: any) => tt(40 + k * 45, y0 + 17, k * 5, K[0], 12)).join('') +
        tt(300, y0 + 32, 'minutes', K[5], 12)
      );
    };
  VIS('l_classes', {
    sc: () => [178, his(10, { hi: 1 }) + tt(175, 18, 'classe [10 ; 20[ : 10 élèves', K[2], 14)],
    fi: () => ({
      h: 180,
      d: (p?: any) =>
        (p(0) && !p(2)
          ? TJ.map((v?: any, k?: any) =>
              ci(40 + v * 9, 134 - TJ.slice(0, k).filter((z?: any) => z === v).length * 13, 5, K[2], p(0, k * 0.03, k * 0.03 + 0.3) * (1 - 0))
            ).join('')
          : '') +
        (p(1) ? [0, 10, 20, 30].map((v?: any) => ln(40 + v * 9, 142, 40 + v * 9, 142 - 118 * p(1), K[4], 2.5, '6 4')).join('') : '') +
        (p(2)
          ? his(10, { p: p(2), hi: p(3) ? 1 : -1 })
          : ln(34, 142, 322, 142, INK, 2.5) + PTSn(7, (k?: any) => tt(40 + k * 45, 159, k * 5, K[0], 12)).join('')),
      s: [
        ['20 temps de trajet', "Chaque <2:point> est le temps de trajet d'un élève. Il y a beaucoup de valeurs différentes."],
        [
          '[0 ; 10[ ; [10 ; 20[ ; [20 ; 30['.replace(/\[/g, '&#91;').replace(/\]/g, '&#93;'),
          'On regroupe les valeurs en <4:classes> de même largeur. La borne de droite est exclue.'
        ],
        ['5 + 10 + 5 = 20', "On compte les élèves de chaque classe. La <1:hauteur> du rectangle est l'<1:effectif>."],
        ['', "La classe la plus nombreuse est <2:de 10 à 20 minutes> : c'est la classe modale."]
      ]
    }),
    im: [
      84,
      () =>
        tt(170, 30, TJ.filter((_?: any, k?: any) => k % 2).join(' ; '), K[0], 15) +
        tt(170, 56, TJ.filter((_?: any, k?: any) => !(k % 2)).join(' ; '), K[0], 15) +
        tt(170, 80, 'temps de trajet en minutes', K[5], 13)
    ],
    act: {
      t: 'Trop de valeurs',
      s: "Une classe de 20 élèves note son temps de trajet jusqu'au lycée, en minutes. Presque toutes les valeurs sont différentes.",
      q: 'Un diagramme avec une barre par valeur serait-il facile à lire ?',
      av: ['Non, il y aurait trop de barres', "Oui, c'est toujours le meilleur choix", 'On ne peut pas dessiner ces valeurs'],
      m: {
        c: 'Regrouper les temps pour obtenir exactement 3 groupes de même largeur.',
        s: [['Largeur des groupes', 5, 30, 5, 5, 'min']],
        h: 182,
        d: (v?: any) => his(v),
        b: (v?: any) => `Groupes de <1:${v} min> : <2:${Math.ceil(30 / v)} groupe${30 / v > 1 ? 's' : ''}>`,
        ok: (v?: any) => v === 10,
        non: "Il n'y a pas 3 groupes de même largeur.",
        oui: 'Avec des groupes de 10 minutes, on voit tout de suite la répartition des élèves.'
      },
      e: [
        st('Entre 0 et 10 min, 10 exclu : § élèves', "Combien d'élèves sont dans le premier groupe ?", 5, 'Lire le nombre au-dessus du premier rectangle.', 10),
        st(
          'Entre 10 et 20 min, 20 exclu : § élèves',
          "Combien d'élèves sont dans le deuxième groupe ?",
          10,
          'Lire le nombre au-dessus du deuxième rectangle.',
          10
        ),
        st('Le centre du groupe de 10 à 20 est §', 'Quel nombre est au milieu ?', 15, '{10 + 20|2}', 10),
        st(
          'Un temps de 10 minutes exactement est dans le groupe §',
          'Dans quel groupe le compte-t-on ?',
          ['de 10 à 20', 'de 0 à 10'],
          'La borne de droite est exclue.',
          10
        )
      ],
      c: "Quand il y a beaucoup de valeurs, on les regroupe en classes. L'histogramme montre l'effectif de chaque classe."
    },
    ap: {
      o: [
        'Largeur des groupes (min)',
        'Nombre de groupes',
        [5, 10, 15, 30],
        (v?: any) => 30 / v,
        'Quand les groupes sont plus larges, que devient leur nombre ?',
        ['Il diminue', 'Il augmente', 'Il ne change pas']
      ],
      k: "Une classe regroupe {{toutes les valeurs}} comprises entre deux nombres. On compte ensuite {{l'effectif de chaque}} classe.",
      t: ["Des valeurs vont de 0 à 50. On veut 5 classes de même largeur. Quelle est la largeur d'une classe ?", 10, '{50|5}']
    }
  });
  /* quartiles */
  const NQ: any = [5, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19];
  const rang: any = (y?: any, n?: any, c: any = 1, o: any = 1) =>
    NQ.map((v?: any, k?: any) => rc(16 + k * 26, y, 24, 28, k < n ? K[c] : CL[0], o, 4, K[5]) + tt(28 + k * 26, y + 20, v, k < n ? '#fff' : K[0], 14, o)).join(
      ''
    );
  VIS('l_quart', {
    sc: () => {
      const D: any = dro(4, 20, 2, 92, 24, 306);
      return [
        132,
        boite(D, 62, [5, 8, 11.5, 14, 19]) +
          D.g +
          [
            [5, 'min'],
            [8, 'Q1'],
            [11.5, 'Me'],
            [14, 'Q3'],
            [19, 'max']
          ]
            .map(([v, t]: any) => tt(D.X(v), 34, t, K[v === 11.5 ? 2 : 1], 14))
            .join('') +
          tt(170, 14, '25 %   |   25 %   |   25 %   |   25 %', K[5], 12)
      ];
    },
    fi: () => {
      const D: any = dro(4, 20, 2, 128, 24, 306);
      return {
        h: 160,
        d: (p?: any) =>
          op(1, rang(10, 0)) +
          (p(1)
            ? [3, 6, 9].map((k?: any, i?: any) => ln(15 + k * 26, 4, 15 + k * 26, 4 + 42 * p(1, i * 0.25, i * 0.25 + 0.4), K[i === 1 ? 2 : 4], 3.5)).join('')
            : '') +
          (p(2)
            ? D.g +
              [
                [8, 2, 'Q1', 1],
                [11.5, 5.5, 'Me', 2],
                [14, 8, 'Q3', 1]
              ]
                .map(
                  ([v, k, t, c]: any, i?: any) =>
                    fle(28 + k * 26, 42, D.X(v), 82, p(2, i * 0.2, i * 0.2 + 0.4) * (p(3) ? 0 : 1), K[c], 2.5) +
                    tt(D.X(v), 100, t, K[c], 14, p(2, i * 0.2 + 0.3, i * 0.2 + 0.5) * (p(3) ? 0 : 1))
                )
                .join('')
            : '') +
          (p(3) ? boite(D, 92, [5, 8, 11.5, 14, 19], 1, 28, p(3)) : ''),
        s: [
          ['12 notes rangées', "On range les notes dans l'ordre croissant."],
          ['12 = 3 + 3 + 3 + 3', 'On partage la série en <4:quatre groupes> de même effectif : 3 notes par groupe.'],
          [
            'Q<sub>1</sub> = [a:8:1] ; Me = [m:11,5:2] ; Q<sub>3</sub> = [c:14:1]',
            'Q<sub>1</sub> est la 3<sup>e</sup> note, Q<sub>3</sub> est la 9<sup>e</sup> note. La <2:médiane> partage la série en deux moitiés.'
          ],
          ['', 'La <1:boîte à moustaches> va du minimum au maximum. La boîte contient la <1:moitié centrale> des notes.']
        ]
      };
    },
    im: [70, () => rang(20, 0)],
    act: {
      t: 'Le premier quart',
      s: "Douze élèves ont reçu leur note, rangées ici dans l'ordre croissant. On veut aider le quart de la classe qui a les notes les plus basses.",
      q: "Jusqu'à quelle note faut-il aider les élèves ?",
      av: ["Jusqu'à 8", "Jusqu'à 5", "Jusqu'à 10"],
      m: {
        c: 'Colorier exactement un quart des notes, en partant de la plus petite.',
        s: [['Notes coloriées', 1, 12, 1, 6]],
        h: 84,
        d: (v?: any) => rang(24, v) + ln(15 + v * 26, 14, 15 + v * 26, 62, K[2], 4),
        b: (v?: any) =>
          `<1:${v}> note${v > 1 ? 's' : ''} sur 12, soit environ <2:${nf(rnd((v / 12) * 100))} %>`.replace(/environ <2:(25|50|75|100) %>/, '<2:$1 %>'),
        ok: (v?: any) => v === 3,
        non: 'Un quart correspond à 25 % des notes.',
        oui: "Trois notes sur douze, c'est un quart. La dernière note coloriée est 8 : c'est le premier quartile."
      },
      e: [
        st('Un quart de 12 : {[[12]]|4} = §', 'Combien de notes représentent un quart ?', 3, 'Partager 12 en 4.', 3),
        st("La 3^{e} note est §. C'est le premier quartile Q<sub>1</sub>.", 'Quelle est la 3^{e} note ?', 8, 'Lire la dernière case coloriée.', 3),
        st('Trois quarts de 12 : 3 × [[3]] = § notes', 'Combien de notes représentent trois quarts ?', 9, 'Multiplier un quart par 3.', 9),
        st("La 9^{e} note est §. C'est le troisième quartile Q<sub>3</sub>.", 'Quelle est la 9^{e} note ?', 14, 'Lire la dernière case coloriée.', 9)
      ],
      c: 'Les quartiles partagent une série rangée en quatre groupes de même effectif. Entre Q<sub>1</sub> et Q<sub>3</sub> se trouve la moitié centrale des valeurs.'
    },
    ap: {
      o: [
        'Notes coloriées',
        'Part de la série (%)',
        [3, 6, 9, 12],
        (v?: any) => (v / 12) * 100,
        'À combien de notes correspondent 75 % de la série ?',
        ['9 notes', '3 notes', '6 notes']
      ],
      k: 'Au moins 25 % des valeurs sont {{inférieures ou égales}} à Q<sub>1</sub>. Au moins {{75 % des valeurs}} sont inférieures ou égales à Q<sub>3</sub>.',
      t: ['Une série rangée contient 20 valeurs. Quel est le rang du premier quartile ?', 5, '{20|4}']
    }
  });
  /* étendue et écart type */
  const pts5: any = (D?: any, y?: any, e?: any, c?: any, o: any = 1) => [-2, -1, 0, 1, 2].map((k?: any) => ci(D.X(50 + k * e), y, 7, K[c], o * 0.85)).join('');
  VIS('l_ecart', {
    sc: () => {
      const D: any = dro(40, 60, 5, 112, 26, 306);
      return [
        146,
        D.g +
          pts5(D, 38, 1, 1) +
          pts5(D, 80, 4, 2) +
          ln(D.X(50), 14, D.X(50), 112, K[3], 2.5, '6 4') +
          tt(D.X(50) + 50, 18, 'moyenne : 50', K[3], 13) +
          tt(48, 43, 'série A', K[1], 14) +
          tt(D.X(54.5), 64, 'série B', K[2], 14)
      ];
    },
    fi: () => {
      const D: any = dro(40, 60, 5, 118, 26, 306);
      return {
        h: 150,
        d: (p?: any) =>
          D.g +
          pts5(D, 40, 1, 1, p(0)) +
          pts5(D, 84, 4, 2, p(0)) +
          op(p(1), ln(D.X(50), 12, D.X(50), 118, K[3], 3, '6 4')) +
          (p(2)
            ? [
                [24, 1, 1],
                [68, 4, 2]
              ]
                .map(
                  ([y, e, c]: any) =>
                    ln(D.X(50 - 2 * e), y, mix(D.X(50 - 2 * e), D.X(50 + 2 * e), p(2)), y, K[c], 5) +
                    tt(D.X(50 + 2 * e) + 14, y + 5, 4 * e, K[c], 15, p(2, 0.7))
                )
                .join('')
            : '') +
          (p(3) ? [-2, -1, 1, 2].map((k?: any) => fle(D.X(50), 84, D.X(50 + 4 * k), 84, p(3), K[4], 2.5)).join('') : ''),
        s: [
          ['', 'Deux machines doivent couper des tiges de 50 mm. On mesure cinq tiges de <1:A> et cinq tiges de <2:B>.'],
          ['moyenne de A = moyenne de B = [m:50:3]', 'Les deux séries ont la <3:même moyenne>. Elle ne suffit pas pour les comparer.'],
          ['étendue de A : [a:4:1] ; étendue de B : [b:16:2]', "L'<2:étendue> est l'écart entre la plus grande et la plus petite valeur."],
          [
            'σ<sub>A</sub> ≈ [a:1,4:1] ; σ<sub>B</sub> ≈ [b:5,7:2]',
            "L'<4:écart type> tient compte de tous les écarts à la moyenne. Plus il est petit, plus la machine est régulière."
          ]
        ]
      };
    },
    im: [
      92,
      () =>
        [
          [44, 'Machine A', 1],
          [212, 'Machine B', 2]
        ]
          .map(
            ([x, t, c]: any) =>
              bx(x - 20, 8, 124, 34, t, c, 15) +
              PTSn(3, (k?: any) => rc(x - 14, 54 + k * 12, 100 + (c === 2 ? [-14, 12, 2][k] : [-2, 3, 0][k]), 8, K[c], 1, 3)).join('')
          )
          .join('')
    ],
    act: {
      t: 'Quelle machine choisir ?',
      s: 'Deux machines coupent des tiges de 50 mm. On mesure cinq tiges de chaque machine. Pour les deux, la longueur moyenne est exactement 50 mm.',
      q: 'Les deux machines travaillent-elles aussi bien ?',
      av: ['Pas forcément, il faut regarder les écarts', 'Oui, car elles ont la même moyenne', 'Non, une moyenne est toujours fausse'],
      m: {
        c: 'Régler la machine B pour que ses mesures soient aussi serrées que celles de la machine A.',
        s: [['Réglage de la machine B', 1, 5, 1, 4]],
        h: 156,
        d: (v?: any) => {
          const D: any = dro(40, 60, 5, 122, 26, 306);
          return (
            D.g +
            pts5(D, 42, 1, 1) +
            pts5(D, 90, v, 2) +
            tt(44, 26, 'A', K[1], 16) +
            tt(44, 74, 'B', K[2], 16) +
            ln(D.X(50), 12, D.X(50), 122, K[3], 2.5, '6 4') +
            ln(D.X(50 - 2 * v), 70, D.X(50 + 2 * v), 70, K[2], 3)
          );
        },
        b: (v?: any) => `Moyenne de B : <3:50 mm> ; étendue de B : <2:${4 * v} mm>`,
        ok: (v?: any) => v === 1,
        non: 'Les mesures de B sont plus étalées que celles de A.',
        oui: "La moyenne n'a jamais changé. Seul l'étalement des mesures a changé : c'est la dispersion."
      },
      e: [
        st('Machine A : de 48 à 52 mm. Étendue : [[52]] − [[48]] = § mm', "Quelle est l'étendue de A ?", 4, 'Plus grande valeur − plus petite valeur', 1),
        st(
          'Machine B au départ : de 42 à 58 mm. Étendue : [[58]] − [[42]] = § mm',
          "Quelle est l'étendue de B ?",
          16,
          'Plus grande valeur − plus petite valeur',
          4
        ),
        st('La machine la plus régulière est la machine §', 'Quelle machine a les mesures les plus serrées ?', ['A', 'B'], 'Comparer les deux étendues.', 4),
        st(
          "L'écart type mesure § des valeurs autour de la moyenne",
          "Que mesure l'écart type ?",
          ["l'étalement", 'le nombre'],
          'Il est petit quand les valeurs sont proches de la moyenne.',
          4
        )
      ],
      c: "Deux séries de même moyenne peuvent être très différentes. L'étendue et l'écart type mesurent leur dispersion."
    },
    ap: {
      o: [
        'Réglage de la machine B',
        'Étendue (mm)',
        [1, 2, 3, 5],
        (v?: any) => 4 * v,
        "Quand les mesures sont plus étalées, que devient l'étendue ?",
        ['Elle augmente', 'Elle diminue', 'Elle reste égale à 50']
      ],
      k: "La dispersion indique si les valeurs sont {{proches de la moyenne}} ou non. Plus l'écart type est petit, plus la série {{est régulière}}.",
      t: ['Des températures vont de 7 °C à 19 °C. Quelle est leur étendue, en °C ?', 12, '19 − 7']
    }
  });
  /* fluctuation */
  const FQ: any = (n?: any) => rnd(0.5 + (0.2 * Math.cos((n - 10) / 10.08)) / (n / 10), 2),
    rF: any = (o: any = {}) => rep_({ x0: 0, x1: 200, y0: 0, y1: 1, sx: 20, sy: 0.1, ux: 26, uy: 15, l: 44, h: 22, lx: 2, ly: 5, xn: '_n', yn: '_f', ...o }),
    frq: any = (r?: any, n?: any, p: any = 1) =>
      trace(
        PTSn(Math.round(n / 5) - 1, (k?: any) => [r.X(10 + k * 5), r.Y(FQ(10 + k * 5))]),
        p,
        K[1],
        3
      );
  VIS('l_fluct', {
    sc: () => {
      const r: any = rF();
      return [
        214,
        r.g +
          ln(r.X(0), r.Y(0.5), r.X(200), r.Y(0.5), K[3], 3, '7 5') +
          frq(r, 200) +
          tt(r.X(150), r.Y(0.5) - 14, 'probabilité 0,5', K[3], 14) +
          tt(r.X(110), 208, 'fréquence de « pile »', K[1], 13)
      ];
    },
    fi: () => {
      const r: any = rF();
      return {
        h: 200,
        d: (p?: any) => {
          const n: any = 10 + 20 * p(0) + 170 * p(1);
          return (
            r.g +
            frq(r, n) +
            ci(r.X(n), r.Y(FQ(n)), 6, K[2]) +
            seg(r.X(0), r.Y(0.5), r.X(200), r.Y(0.5), p(2), K[3], 3.5, '7 5') +
            op(p(3), rc(r.X(120), r.Y(0.6), r.X(200) - r.X(120), r.Y(0.4) - r.Y(0.6), K[3], 0.25, 4, K[3]))
          );
        },
        s: [
          [
            '_f = {nombre de piles|nombre de lancers}',
            'On lance une pièce et on calcule la <1:fréquence> de « pile » après chaque lancer. Au début, elle change beaucoup.'
          ],
          ['', 'On continue les lancers. La courbe <1:bouge de moins en moins>.'],
          ['P(pile) = [p:0,5:3]', 'La fréquence se rapproche de la <3:probabilité> 0,5.'],
          ['', 'Avec un <3:grand échantillon>, la fréquence reste dans une bande étroite autour de la probabilité.']
        ]
      };
    },
    im: [
      92,
      () =>
        PTSn(
          10,
          (k?: any) =>
            ci(36 + k * 30, 42, 13, k === 2 || k === 6 || k === 9 ? K[5] : '#F0B429') +
            tt(36 + k * 30, 47, k === 2 || k === 6 || k === 9 ? 'F' : 'P', '#fff', 13)
        ).join('') + tt(170, 82, '7 « pile » en 10 lancers', K[0], 14)
    ],
    act: {
      t: 'Une pièce truquée ?',
      s: 'On lance une pièce 10 fois et on obtient 7 fois « pile ». Une personne affirme que la pièce est truquée.',
      q: "Ces 10 lancers suffisent-ils pour l'affirmer ?",
      av: ['Non, il faut beaucoup plus de lancers', 'Oui, on devait obtenir exactement 5 « pile »', 'Oui, 7 est trop loin de 5'],
      m: {
        c: "Augmenter le nombre de lancers jusqu'à ce que la courbe reste très proche de 0,5.",
        s: [['Nombre de lancers', 10, 200, 10, 10]],
        h: 200,
        d: (v?: any) => {
          const r: any = rF();
          return r.g + ln(r.X(0), r.Y(0.5), r.X(200), r.Y(0.5), K[3], 2.5, '7 5') + frq(r, v) + ci(r.X(v), r.Y(FQ(v)), 7, K[2]);
        },
        b: (v?: any) => `<1:${v} lancers> : fréquence de « pile » <2:${nf(FQ(v))}>`,
        ok: (v?: any) => v >= 150,
        non: 'La courbe monte et descend encore beaucoup.',
        oui: 'Après 150 lancers, la fréquence reste tout près de 0,5. La pièce semble équilibrée.'
      },
      e: [
        st(
          '7 « pile » en 10 lancers : {[[7]]|[[10]]} = §',
          'Quelle est la fréquence de « pile » ?',
          0.7,
          'Diviser le nombre de « pile » par le nombre de lancers.',
          10
        ),
        st('102 « pile » en 200 lancers : {[[102]]|[[200]]} = §', 'Quelle est la fréquence de « pile » ?', 0.51, 'Diviser les deux nombres par 2.', 200),
        st('Pour une pièce équilibrée, P(pile) = §', 'Quelle est la probabilité de « pile » ?', 0.5, 'Une chance sur deux'),
        st(
          'Quand le nombre de lancers augmente, la fréquence § de la probabilité',
          'Que fait la fréquence ?',
          ['se rapproche', "s'éloigne"],
          'Comparer 0,7 et 0,51.',
          200
        )
      ],
      c: "La fréquence change d'un échantillon à l'autre : c'est la fluctuation. Quand la taille augmente, elle se rapproche de la probabilité."
    },
    ap: {
      o: [
        'Nombre de lancers',
        'Fréquence de « pile »',
        [10, 40, 100, 200],
        (v?: any) => FQ(v),
        'Pour quel nombre de lancers la fréquence est-elle la plus proche de 0,5 ?',
        ['200 lancers', '10 lancers', '40 lancers']
      ],
      k: "Une fréquence est {{calculée après l'expérience}}. Une probabilité est {{la valeur attendue}} pour un très grand nombre d'essais.",
      t: ['Un dé est lancé 60 fois. On obtient 12 fois le nombre 6. Quelle est la fréquence du 6 ?', 0.2, '{12|60}']
    }
  });
  /* prix */
  const barre: any = (m?: any, o: any = {}) => {
    const u: any = 3,
      x: any = 26,
      P_: any = 40 + m,
      T: any = P_ * 0.2,
      q: any = o.p ?? [1, 1, 1];
    return (
      rc(x, 40, 40 * u * q[0], 44, K[1], 1, 4) +
      tt(x + 20 * u, 67, '40 €', '#fff', 14, q[0]) +
      rc(x + 40 * u, 40, m * u * q[1], 44, K[2], 1, 4) +
      (m > 7 ? tt(x + (40 + m / 2) * u, 67, nf(m) + ' €', '#fff', 14, q[1]) : '') +
      rc(x + P_ * u, 40, T * u * q[2], 44, K[4], 1, 4) +
      (T > 7 ? tt(x + (P_ + T / 2) * u, 67, nf(T) + ' €', '#fff', 13, q[2]) : '') +
      tt(x + 20 * u, 32, 'achat', K[1], 13, q[0]) +
      (m > 7 ? tt(x + (40 + m / 2) * u, 32, 'marge', K[2], 13, q[1]) : '') +
      tt(x + P_ * u + 8, 32, 'TVA', K[4], 13, q[2], 'start')
    );
  };
  VIS('l_prix', {
    sc: () => [
      142,
      barre(20) +
        `<path d="M26 92 v8 H206 v-8" fill="none" stroke="${K[0]}" stroke-width="2.5"/>` +
        tt(116, 116, 'prix de vente HT : 60 €', K[0], 14) +
        `<path d="M26 120 v8 H242 v-8" fill="none" stroke="${K[3]}" stroke-width="2.5"/>` +
        tt(284, 132, 'TTC : 72 €', K[3], 14)
    ],
    fi: () => ({
      h: 120,
      d: (p?: any) =>
        barre(20, { p: [p(0), p(1), p(2)] }) +
        op(p(3), `<path d="M26 92 v8 H242 v-8" fill="none" stroke="${K[3]}" stroke-width="3"/>` + tt(134, 116, 'prix payé par le client', K[3], 14)),
      s: [
        ["coût d'achat : [a:40 €:1]", 'Le magasin achète un casque <1:40 €>.'],
        ['[a:40:1] + [m:20:2] = [h:60 €:0]', 'Il ajoute sa <2:marge>. On obtient le prix de vente <1:hors taxes>.'],
        ['[h:60:0] × 0,20 = [t:12 €:4]', "La <4:TVA> à 20 % est calculée sur le prix hors taxes. Elle est reversée à l'État."],
        ['[h:60:0] + [t:12:4] = [z:72 €:3]', 'Le client paie le prix <3:toutes taxes comprises>.']
      ]
    }),
    im: [
      100,
      () =>
        bx(16, 28, 96, 44, 'achat|40 €', 1, 15) +
        fle(116, 50, 148, 50, 1, K[5]) +
        bx(152, 28, 66, 44, 'magasin', 0, 14) +
        fle(222, 50, 254, 50, 1, K[5]) +
        bx(258, 28, 70, 44, 'client|? €', 3, 15)
    ],
    act: {
      t: "D'où vient le prix affiché ?",
      s: 'Un magasin achète un casque 40 €. Il ajoute sa marge, puis une TVA de 20 % calculée sur le prix hors taxes. Il veut afficher un prix de 60 €.',
      q: 'La marge du magasin est-elle de 20 € ?',
      av: ['Non, elle est plus petite', 'Oui, car 60 − 40 = 20', 'Non, elle est plus grande'],
      m: {
        c: 'Régler la marge pour que le prix affiché soit de 60 €.',
        s: [['Marge', 0, 40, 5, 20, '€']],
        h: 100,
        d: (v?: any) => barre(v),
        b: (v?: any) => `Prix HT : ${nf(40 + v)} € ; prix affiché : <3:${nf(rnd((40 + v) * 1.2, 2))} €>`,
        ok: (v?: any) => v === 10,
        non: "Le prix affiché n'est pas de 60 €.",
        oui: "La marge est de 10 €. Les 10 € restants sont la TVA, reversée à l'État."
      },
      e: [
        st('Prix hors taxes : [[40]] + [[10]] = § €', 'Quel est le prix hors taxes ?', 50, "Coût d'achat + marge", 10),
        st('TVA : [[50]] × 0,20 = § €', 'Quel est le montant de la TVA ?', 10, '20 % du prix hors taxes', 10),
        st('Prix affiché : [[50]] + [[10]] = § €', 'Quel est le prix toutes taxes comprises ?', 60, 'Prix hors taxes + TVA', 10),
        st('Taux de marge : {[[10]]|[[40]]} × 100 = § %', 'Quel est le taux de marge ?', 25, "La marge est comparée au coût d'achat.", 10)
      ],
      c: "Le prix payé par le client contient le coût d'achat, la marge du magasin et la TVA. La TVA se calcule sur le prix hors taxes."
    },
    ap: {
      o: [
        'Marge (€)',
        'Prix affiché (€)',
        [5, 10, 20, 35],
        (v?: any) => rnd((40 + v) * 1.2, 2),
        'Quand la marge augmente de 10 €, de combien augmente le prix affiché ?',
        ['De 12 €', 'De 10 €', 'De 20 €']
      ],
      k: "Prix de vente hors taxes = {{coût d'achat + marge}}. La TVA est ensuite {{ajoutée à ce prix}}.",
      t: ['Un sac est acheté 30 € et vendu 45 € hors taxes. Quelle est la marge, en euros ?', 15, '45 − 30']
    }
  });
  /* intérêts simples */
  const plac: any = (n?: any, o: any = {}) =>
    PTSn(9, (k?: any) => {
      const x: any = 26 + k * 34,
        on: any = k <= n;
      return (
        rc(x, 60, 24, 84, K[1], on ? 1 : 0.18, 2) +
        (on ? PTSn(k, (j?: any) => rc(x, 60 - (j + 1) * 5.6, 24, 5.6, K[2], 1, 0)).join('') : '') +
        tt(x + 12, 160, k, K[k === n ? 2 : 5], 13)
      );
    }).join('') +
    ln(18, 145, 330, 145, INK, 2.5) +
    tt(300, 174, 'années', K[5], 12);
  VIS('l_intsimp', {
    sc: () => [178, plac(8) + tt(96, 14, 'intérêts : + 30 € par an', K[2], 14) + bx(66, 86, 208, 30, 'capital de départ : 1 000 €', 1, 14)],
    fi: () => ({
      h: 178,
      d: (p?: any) => plac(p(3) ? 3 + Math.round(2 * p(3)) : p(2) ? 1 + Math.round(2 * p(2)) : p(1) > 0.4 ? 1 : 0),
      s: [
        ['[c:1 000 €:1]', 'On place un <1:capital> de 1 000 € à 3 % par an, à intérêts simples.'],
        ['[c:1 000:1] × 0,03 = [i:30 €:2]', "Au bout d'un an, on gagne <2:30 €> d'intérêts."],
        ['3 × [i:30:2] = [j:90 €:2]', 'Chaque année, on ajoute la <2:même somme>, calculée sur le capital de départ.'],
        ['[c:1 000:1] + 5 × [i:30:2] = [z:1 150 €:3]', 'Après 5 ans, la <3:valeur acquise> est le capital plus tous les intérêts.']
      ]
    }),
    im: [
      92,
      () =>
        bx(20, 20, 116, 50, 'capital|1 000 €', 1, 16) +
        fle(142, 45, 200, 45, 1, K[5]) +
        tt(171, 36, '3 % par an', K[2], 13) +
        bx(206, 20, 116, 50, 'dans _n années|? €', 3, 15)
    ],
    act: {
      t: 'Faire grandir une épargne',
      s: 'Une personne place 1 000 € à 3 % par an. Les intérêts sont toujours calculés sur les 1 000 € du départ. Elle voudrait obtenir 1 150 €.',
      q: 'Combien rapporte ce placement chaque année ?',
      av: ['30 €', '3 €', '300 €'],
      m: {
        c: "Trouver au bout de combien d'années l'épargne atteint 1 150 €.",
        s: [['Durée', 0, 8, 1, 1, 'ans']],
        h: 180,
        d: (v?: any) => plac(v),
        b: (v?: any) => `<1:1 000 €> + <2:${30 * v} €> = <3:${nf(1000 + 30 * v)} €>`,
        ok: (v?: any) => v === 5,
        non: "La somme n'est pas de 1 150 €.",
        oui: 'Chaque année ajoute la même somme : 30 €. Il faut 5 ans pour gagner 150 €.'
      },
      e: [
        st("Intérêts d'une année : [[1 000]] × 0,03 = § €", 'Combien gagne-t-on en un an ?', 30, '3 % de 1 000 €', 1),
        st('Intérêts de 4 ans : [[4]] × [[30]] = § €', 'Combien gagne-t-on en 4 ans ?', 120, 'La même somme est ajoutée chaque année.', 4),
        st('Valeur acquise après 4 ans : [[1 000]] + [[120]] = § €', 'De quelle somme dispose-t-on ?', 1120, 'Capital + intérêts', 4),
        st("Pour 6 mois, on compte {6|12} d'année : [[30]] × {6|12} = § €", 'Combien gagne-t-on en 6 mois ?', 15, "La moitié d'une année")
      ],
      c: 'Avec des intérêts simples, on ajoute chaque année la même somme. Les intérêts sont proportionnels à la durée.'
    },
    ap: {
      o: [
        'Durée (années)',
        'Valeur acquise (€)',
        [0, 2, 4, 8],
        (v?: any) => 1000 + 30 * v,
        "Que fait-on pour passer d'une année à la suivante ?",
        ['On ajoute 30 €', 'On multiplie par 3', 'On ajoute 1 000 €']
      ],
      k: 'Les intérêts simples sont calculés {{sur le capital de départ}}. La valeur acquise est {{le capital plus les intérêts}}.',
      t: ['On place 500 € à 2 % par an, à intérêts simples. Quels sont les intérêts après 3 ans, en euros ?', 30, '500 × 0,02 × 3']
    }
  });
  /* réciproque de Pythagore */
  const tr3: any = (c?: any, o: any = {}) => {
    const u: any = 30,
      g: any = Math.acos((9 + 16 - c * c) / 24),
      B: any = [90, 150],
      A: any = [90 + 4 * u, 150],
      C_: any = [90 + 3 * u * Math.cos(g), 150 - 3 * u * Math.sin(g)],
      d: any = Math.abs(c - 5) < 0.01;
    return (
      poly_([B, A, C_], CL[d ? 3 : 0], K[d ? 3 : 0]) +
      (d ? `<path d="M${B[0] + 14} ${B[1]} v-14 h-14" fill="none" stroke="${K[4]}" stroke-width="3"/>` : '') +
      tt(B[0] + 2 * u, 170, 4, K[2], 17) +
      tt((B[0] + C_[0]) / 2 - 14, (B[1] + C_[1]) / 2 + 4, 3, K[1], 17) +
      tt((A[0] + C_[0]) / 2 + 18, (A[1] + C_[1]) / 2 - 4, nf(c), K[4], 17)
    );
  };
  VIS('l_pythrec', {
    sc: () => [
      178,
      tr3(5) +
        tt(262, 40, '3^2 + 4^2 = 25', K[0], 15) +
        tt(262, 62, '5^2 = 25', K[4], 15) +
        tt(262, 90, 'égalité', K[3], 15) +
        tt(262, 108, 'triangle rectangle', K[3], 13)
    ],
    fi: () => ({
      h: 180,
      d: (p?: any) =>
        tr3(5).replace(p(3) ? '#' : /<path[^>]*stroke="#C2255C"[^>]*\/>/, p(3) ? '#' : '') +
        op(p(1), tt(262, 40, '3^2 + 4^2 = 25', K[1], 16)) +
        op(p(2), tt(262, 68, '5^2 = 25', K[4], 16)),
      s: [
        ['3 ; 4 ; [c:5:4]', 'On connaît les trois longueurs. La plus grande est <4:5>.'],
        ['3^{2} + 4^{2} = 9 + 16 = [a:25:1]', "D'un côté, on calcule la somme des carrés des <1:deux petits côtés>."],
        ['[c:5:4]^{2} = [b:25:4]', "De l'autre, on calcule le carré du <4:plus grand côté>."],
        ['[a:25:1] = [b:25:4]', "Les deux résultats sont égaux : le triangle est <3:rectangle>. L'angle droit est en face du plus grand côté."]
      ]
    }),
    im: [
      100,
      () =>
        `<path d="M60 14 V86 H190" fill="none" stroke="${K[0]}" stroke-width="9"/>` +
        tt(38, 54, '3 m', K[1], 15) +
        tt(126, 78, '4 m', K[2], 15) +
        ln(60, 14, 190, 86, K[4], 3, '7 5') +
        tt(262, 48, "l'angle est-il", K[0], 14) +
        tt(262, 66, 'vraiment droit ?', K[0], 14)
    ],
    act: {
      t: 'Vérifier un angle sans équerre',
      s: "Deux murs se rejoignent dans un coin. Avec un mètre, on marque un point à 3 m du coin sur un mur, et un point à 4 m sur l'autre. On mesure ensuite la distance entre ces deux points.",
      q: "Peut-on savoir si l'angle est droit avec un simple mètre ?",
      av: ['Oui, avec la troisième longueur', 'Non, il faut une équerre', "Non, il faut mesurer l'angle"],
      m: {
        c: 'Régler la distance entre les deux points pour obtenir un angle droit.',
        s: [['Distance', 3, 6.5, 0.5, 4, 'm']],
        h: 180,
        d: (v?: any) => tr3(v),
        b: (v?: any) => {
          const g: any = rnd((Math.acos((25 - v * v) / 24) * 180) / Math.PI);
          return `Distance <4:${nf(v)} m> : angle ${v === 5 ? 'de' : "d'environ"} <3:${g}°>`;
        },
        ok: (v?: any) => v === 5,
        non: "L'angle n'est pas droit.",
        oui: "Avec 5 m, l'angle mesure 90°. C'est la seule distance qui convient."
      },
      e: [
        st('[[3]]^{2} + [[4]]^{2} = 9 + 16 = §', 'Quelle est la somme des carrés ?', 25, 'Additionner les deux carrés.', 5),
        st('Avec 5 m : [[5]]^{2} = §', 'Quel est le carré de 5 ?', 25, '5 × 5', 5),
        st('Avec 4,5 m : [[4,5]]^{2} = §', 'Quel est le carré de 4,5 ?', 20.25, '4,5 × 4,5', 4.5),
        st("Avec 4,5 m, l'angle § droit", '20,25 est différent de 25. Que peut-on dire ?', ["n'est pas", 'est'], "L'égalité n'est pas vérifiée.", 4.5)
      ],
      c: "Si le carré du plus grand côté est égal à la somme des carrés des deux autres, le triangle est rectangle. Sinon, il ne l'est pas."
    },
    ap: {
      o: ['Distance (m)', 'Carré de la distance', [3, 4, 5, 6], (v?: any) => v * v, 'Pour quelle distance trouve-t-on 3^{2} + 4^{2} ?', ['5 m', '4 m', '6 m']],
      k: "On compare {{le carré du plus grand}} côté et la somme des carrés des deux autres. S'ils sont égaux, {{le triangle est rectangle}}.",
      t: [
        'Un triangle a deux petits côtés de 6 cm et 8 cm. Quelle longueur doit avoir le troisième côté pour que le triangle soit rectangle, en cm ?',
        10,
        '36 + 64 = 100'
      ]
    }
  });
  /* Python */
  const code: any = (L?: any, on: any = -1, x: any = 14, y: any = 12, w: any = 176) =>
      rc(x, y, w, 14 + L.length * 24, '#F4F3FF', 1, 8, K[5]) +
      L.map(
        (l?: any, k?: any) =>
          (k === on ? rc(x + 4, y + 6 + k * 24, w - 8, 23, '#FFE8A3', 1, 4) : '') +
          `<text x="${x + 12 + l.match(/^ */)[0].length * 8.4}" y="${y + 23 + k * 24}" font-size="14" font-weight="700" font-family="ui-monospace,Menlo,Consolas,monospace" fill="${K[0]}">${l.trim()}</text>`
      ).join(''),
    PY: any = ['S = 10', 'for k in range(4):', '    S = S + 5', 'print(S)'],
    caz: any = (S?: any, y: any = 40, c: any = 3) => bx(224, y, 90, 54, `S|${S}`, c, 17);
  VIS('l_python', {
    sc: () => [
      126,
      code(PY) +
        fle(204, 72, 190, 72, 1, K[4]) +
        tt(210, 68, 'répété', K[4], 14, 1, 'start') +
        tt(210, 85, '4 fois', K[4], 14, 1, 'start') +
        tt(210, 30, 'S reçoit 10', K[1], 14, 1, 'start') +
        tt(210, 112, 'affiche 30', K[3], 14, 1, 'start')
    ],
    fi: () => ({
      h: 126,
      d: (p?: any) => {
        const n: any = p(2) ? Math.min(4, 1 + Math.round(3 * p(2))) : p(1) > 0.5 ? 1 : 0;
        return (
          code(PY, p(3) ? 3 : p(1) ? 2 : 0) +
          caz(10 + 5 * n, 30, p(3) ? 3 : 1) +
          (p(1) && !p(3) ? tt(269, 106, `tour ${Math.max(1, n)} sur 4`, K[4], 14) : '') +
          (p(3) ? tt(269, 106, 'affichage : 30', K[3], 14) : '')
        );
      },
      s: [
        ['S = [a:10:1]', 'Le signe « = » range une valeur dans une <1:variable>. S contient maintenant 10.'],
        ['[a:10:1] + 5 = [b:15:1]', 'La <4:boucle> « for » répète la ligne décalée. Au premier tour, S passe de 10 à 15.'],
        ['10 ; 15 ; 20 ; 25 ; [z:30:1]', '« range(4) » demande <4:4 tours>. S augmente de 5 à chaque tour.'],
        ['S = [z:30:3]', 'La boucle est finie. « print » <3:affiche> la valeur de S.']
      ]
    }),
    im: [96, () => bx(24, 16, 120, 62, 'tirelire|10 €', 1, 17) + fle(152, 47, 196, 47, 1, K[5]) + bx(202, 16, 118, 62, '+ 5 €|chaque semaine', 2, 15)],
    act: {
      t: 'La tirelire automatique',
      s: "Une tirelire contient 10 €. Chaque semaine, on ajoute 5 €. Un programme fait ce calcul : il répète la même ligne autant de fois qu'il y a de semaines.",
      q: 'Combien de fois faut-il répéter la ligne pour obtenir 30 € ?',
      av: ['4 fois', '6 fois', '3 fois'],
      m: {
        c: 'Régler le nombre de tours de la boucle pour que le programme affiche 30.',
        s: [['Nombre de tours', 0, 8, 1, 1]],
        h: 126,
        d: (v?: any) => code(['S = 10', `for k in range(${v}):`, '    S = S + 5', 'print(S)'], 1) + caz(10 + 5 * v, 34, 1),
        b: (v?: any) => `<4:${v} tour${v > 1 ? 's' : ''}> : le programme affiche <3:${10 + 5 * v}>`,
        ok: (v?: any) => v === 4,
        non: "Le programme n'affiche pas 30.",
        oui: 'Avec 4 tours, on ajoute 4 fois 5 € aux 10 € du départ.'
      },
      e: [
        st('Au départ, S = §', 'Quelle valeur la première ligne donne-t-elle à S ?', 10, 'Lire la première ligne du programme.', 0),
        st('Après 1 tour : S = [[10]] + 5 = §', 'Que contient S après le premier tour ?', 15, 'La ligne ajoute 5 à S.', 1),
        st('Après 2 tours : S = [[15]] + 5 = §', 'Que contient S après le deuxième tour ?', 20, 'On repart de la nouvelle valeur de S.', 2),
        st(
          'La ligne répétée est la ligne §',
          'Comment reconnaît-on la ligne répétée ?',
          ['décalée vers la droite', 'la plus longue'],
          'Regarder le début des lignes.',
          4
        )
      ],
      c: "Une variable garde une valeur en mémoire. Une boucle répète les lignes décalées, autant de fois qu'on le demande."
    },
    ap: {
      o: [
        'Nombre de tours',
        'Valeur affichée',
        [1, 2, 3, 5],
        (v?: any) => 10 + 5 * v,
        'Que fait chaque tour de boucle ?',
        ['Il ajoute 5 à S', 'Il multiplie S par 5', 'Il remet S à 10']
      ],
      k: 'Une variable {{garde une valeur}} en mémoire. Une boucle {{répète les lignes}} décalées.',
      t: ['Au départ, S = 2. Une boucle de 6 tours ajoute 3 à chaque tour. Combien vaut S à la fin ?', 20, '2 + 6 × 3']
    }
  });
})();
