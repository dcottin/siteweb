/* Contenu migré depuis Maths en série (src/vis8.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { st_, bx_, VIS } from './vis1';
import { rep_, rc, K, CL, ci, fle, tt, seg } from './film';
import { PTSn } from './lyc0';
import { pick, R } from './content';
import { ln } from './figures';
/* ===== V11 : relier deux grandeurs ===== */
(() => {
  const st: any = st_,
    bx: any = bx_,
    rG: any = (o: any = {}) => rep_({ x0: 0, x1: 5, y0: 0, y1: 14, sy: 2, ux: 40, uy: 20, l: 60, h: 22, xn: '_t', yn: '_P', ...o });
  const bou: any = (t?: any) => {
    const h: any = 20 - 2 * t,
      r: any = rep_({ x0: 0, x1: 10, y0: 0, y1: 20, sx: 2, sy: 4, ux: 17, uy: 20, l: 132, h: 20, xn: '_t', yn: '_H' });
    return (
      rc(26, 150, 64, 8, K[5], 1, 3) +
      rc(46, 150 - h * 6, 24, h * 6, CL[2], 1, 3, K[2]) +
      (h ? `<path d="M58 ${150 - h * 6 - 22} q9 12 0 20 q-9 -8 0 -20 Z" fill="${K[4]}"/>` : '') +
      r.g +
      PTSn(t + 1, (k?: any) => ci(r.X(k), r.Y(20 - 2 * k), k === t ? 6 : 4, k === t ? K[2] : K[1])).join('')
    );
  };
  VIS('c_depend', {
    sc: () => {
      const r: any = rep_({ x0: 0, x1: 4, y0: 0, y1: 14, sy: 4, ux: 24, uy: 24, l: 218, h: 16, xn: '_t', yn: '_P' });
      return [
        130,
        bx(8, 46, 84, 34, '_P = 2 + 3_t', 1, 14) +
          fle(96, 63, 112, 63, 1, K[5]) +
          PTSn(
            4,
            (k?: any) =>
              rc(116 + k * 19, 42, 19, 22, CL[0], 1, 0, K[5]) +
              rc(116 + k * 19, 64, 19, 22, CL[2], 1, 0, K[2]) +
              tt(125.5 + k * 19, 58, k, K[0], 12) +
              tt(125.5 + k * 19, 80, 2 + 3 * k, K[2], 12)
          ).join('') +
          r.g +
          PTSn(4, (k?: any) => ci(r.X(k), r.Y(2 + 3 * k), 4.5, K[3])).join('') +
          tt(50, 104, 'formule', K[1], 12) +
          tt(154, 104, 'tableau', K[2], 12)
      ];
    },
    fi: () => {
      const b: any = pick([1, 2, 3, 4]),
        a: any = 2,
        k: any = R(2, 4),
        r: any = rG();
      return {
        h: 186,
        d: (p?: any) =>
          r.g +
          (p(1) ? ln(r.X(k), r.Y(0), r.X(k), r.Y((b + a * k) * p(1)), K[4], 3, '5 4') : '') +
          (p(2) ? PTSn(6, (i?: any) => ci(r.X(i), r.Y(b + a * i), 6 * p(2, i / 7, (i + 1) / 7), K[1])).join('') : '') +
          (p(1) ? ci(r.X(k), r.Y(b + a * k), 7 * p(1), K[3]) : '') +
          (p(3) ? seg(r.X(0), r.Y(b), r.X(5), r.Y(b + 5 * a), p(3), K[1], 3) : ''),
        s: [
          [`_P = [b:${b}:2] + [a:${a}:1] × _t`, `Un parking coûte <2:${b} €>, puis <1:${a} €> par heure. La formule donne le prix en fonction de la durée.`],
          [
            `_P = [b:${b}:2] + [a:${a}:1] × [t:${k}:4] = [r:${b + a * k}:3]`,
            `Pour <4:${k} heures>, on remplace _t par ${k}. On place le point de hauteur <3:${b + a * k}>.`
          ],
          [`_t : 0 ; 1 ; 2 ; 3 ; 4 ; 5`, "On calcule d'autres valeurs pour remplir un tableau, puis on place les <1:points>."],
          ['', "Les points sont alignés. La droite ne passe pas par l'origine : le prix n'est pas proportionnel à la durée."]
        ]
      };
    },
    im: [
      104,
      () =>
        rc(60, 90, 64, 8, K[5], 1, 3) +
        rc(80, 22, 24, 68, CL[2], 1, 3, K[2]) +
        `<path d="M92 2 q9 11 0 18 q-9 -7 0 -18 Z" fill="${K[4]}"/>` +
        tt(222, 46, '20 cm au départ', K[2], 14) +
        tt(222, 70, '2 cm de moins par heure', K[0], 14)
    ],
    act: {
      t: 'Combien de temps dure la bougie ?',
      s: "Une bougie mesure 20 cm. Une fois allumée, elle perd 2 cm par heure. On l'allume au début d'une panne d'électricité et on veut prévoir sa hauteur.",
      q: "Que peut-on calculer si l'on connaît la durée d'allumage ?",
      av: ['La hauteur exacte de la bougie', 'Seulement une hauteur approximative', 'Rien du tout'],
      m: {
        c: "Avancer le temps jusqu'à ce que la bougie mesure 8 cm.",
        s: [['Durée', 0, 10, 1, 1, 'h']],
        h: 168,
        d: bou,
        b: (v?: any) => `Après <1:${v} h>, la hauteur est de <2:${20 - 2 * v} cm>`,
        ok: (v?: any) => v === 6,
        non: 'La bougie ne mesure pas 8 cm.',
        oui: 'Après 6 h, la bougie a perdu 12 cm. Il reste 8 cm.'
      },
      e: [
        st('En 6 h, la bougie perd [[2]] × [[6]] = § cm', 'Combien de centimètres la bougie perd-elle en 6 heures ?', 12, '2 cm par heure', 6),
        st('Hauteur après 4 h : [[20]] − [[2]] × [[4]] = § cm', 'Quelle est la hauteur après 4 heures ?', 12, 'La multiplication est prioritaire.', 4),
        st('_H = 20 − § × _t', 'On note _t la durée et _H la hauteur. Quel nombre multiplie _t ?', 2, 'La bougie perd 2 cm par heure.', 4),
        st(
          'La bougie est entièrement brûlée après § h',
          "Après combien d'heures la hauteur est-elle nulle ?",
          10,
          'Observer le graphique ou résoudre 2 × ? = 20.',
          9
        )
      ],
      c: "La hauteur dépend de la durée. La formule _H = 20 − 2 × _t permet de la calculer pour n'importe quelle durée, jusqu'à 10 heures."
    },
    ap: {
      o: [
        'Durée (h)',
        'Hauteur de la bougie (cm)',
        [1, 3, 5, 8],
        (v?: any) => 20 - 2 * v,
        'Quand la durée augmente de 1 heure, que devient la hauteur ?',
        ['Elle diminue de 2 cm', 'Elle est divisée par 2', 'Elle ne change pas']
      ],
      k: "Exprimer une grandeur en fonction d'une autre, c'est donner {{un moyen de la calculer}}. On peut utiliser une formule, un tableau de valeurs ou {{un graphique}}.",
      t: ['Un bassin contient 50 L et se vide de 4 L par minute. Quel volume reste-t-il après 10 minutes, en L ?', 10, '50 − 4 × 10']
    }
  });
})();
