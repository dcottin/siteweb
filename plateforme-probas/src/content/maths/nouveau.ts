/* Contenu migré depuis Maths en série (src/nouveau.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { svg, ORA, tx, ln, pg, VIO, sq, M, row, vf, transFig, some, match, frac, order, solFig, SOL, tab, repere } from './figures';
import { sect } from './film';
import { F, pr, nz } from './brevet';
import { niv, duo } from './niveaux';
import { G, pick, V, R, num, qcm, nf, FR, rnd, gcd, poly, P, mono } from './content';
import { C } from './rappels';
import { NO } from './pas1';
/* ===== Notions ajoutées pour les parcours 6e, 5e, 4e et 3e =====
   Pour chaque notion : questions F (avec niveaux), cours C, contenu NO (pas à pas, vrai ou faux, à relier, méthode). */
export const PI: any = 3.14,
  PIT: any = ' Prendre 3,14 comme valeur approchée de π.';
export const parFig: any = (l?: any) => {
  // deux droites parallèles coupées par une sécante ; l : [point, position, texte, couleur]
  const Q: any = [120, 124],
    P_: any = [159.3, 56],
    S: any = [
      [0, 60],
      [60, 180],
      [180, 240],
      [240, 360]
    ],
    D: any = [
      [42, 30],
      [30, 120],
      [44, 210],
      [32, 300]
    ];
  return svg(
    300,
    180,
    l
      .map(([p, k, t, c]: any) => {
        const [x, y]: any = p === 'P' ? P_ : Q,
          [r, a]: any = D[k];
        return (
          sect(x, y, 23, ...S[k], c || ORA, 0.75) +
          (t ? tx(x + (r + 6) * Math.cos((a * Math.PI) / 180), y - r * Math.sin((a * Math.PI) / 180) + 5, t, { s: 14, c: c || ORA }) : '')
        );
      })
      .join('') +
      ln(20, 56, 280, 56) +
      ln(20, 124, 280, 124) +
      ln(94, 169, 185, 11.6) +
      tx(270, 48, '(d₁)', { s: 13 }) +
      tx(270, 116, '(d₂)', { s: 13 }),
    'Deux droites coupées par une sécante',
    300
  );
};
export const paraFig: any = (o: any = {}) => {
  const A: any = [70, 128],
    B: any = [210, 128],
    C_: any = [255, 40],
    D: any = [115, 40],
    O: any = [162.5, 84];
  return svg(
    320,
    165,
    pg([A, B, C_, D]) +
      (o.diag ? ln(...A, ...C_, VIO, 2) + ln(...B, ...D, VIO, 2) + tx(O[0], O[1] - 9, 'O', { s: 15 }) : '') +
      (o.h ? ln(115, 40, 115, 128, ORA, 2, '5 4') + sq(115, 128, 11, -11) + tx(122, 92, o.h, { s: 14, c: ORA, a: 'start' }) : '') +
      tx(58, 142, 'A') +
      tx(218, 146, 'B') +
      tx(266, 38, 'C') +
      tx(104, 36, 'D') +
      (o.ab ? tx(140, 147, o.ab, { s: 14, c: VIO }) : '') +
      (o.bc ? tx(243, 92, o.bc, { s: 14, c: VIO, a: 'start' }) : '') +
      (o.a ? tx(92, 121, o.a, { s: 14, c: ORA, a: 'start' }) : ''),
    'Parallélogramme ABCD',
    320
  );
};
export const symFig: any = (d?: any, o?: any) => {
  const u: any = 20,
    x0: any = 7 * u;
  let b: any = '';
  for (let i: any = 0; i <= 14; i++) b += ln(i * u, 0, i * u, 120, '#E4E2F3', 1);
  for (let j: any = 0; j <= 6; j++) b += ln(0, j * u, 280, j * u, '#E4E2F3', 1);
  return svg(
    280,
    120,
    b +
      ln(x0, 0, x0, 120, ORA, 3) +
      tx(x0 + 14, 15, '(d)', { c: ORA, s: 14 }) +
      `<circle cx="${x0 - d * u}" cy="${o * u}" r="5" fill="${VIO}"/>` +
      tx(x0 - d * u - 10, o * u - 7, 'A'),
    'Point A et axe de symétrie (d)',
    300
  );
};
export const NF_: any = (id?: any, n?: any, l?: any) => {
  F[id] = l;
  niv(id, n);
  G[id] = (lv?: any) => pick(F[id])(lv);
};
export const XV: any = V('x');

/* ---------- 6e ---------- */
NF_('n_diveucl', '1112223333', [
  (l?: any) => {
    const b: any = R(3, 9),
      q: any = R(4, 12),
      r: any = R(1, b - 1),
      a: any = b * q + r;
    return M(
      `Effectuer la division euclidienne de ${a} par ${b}.`,
      (f?: any) => row(`quotient : ${f(q)}`, `reste : ${f(r)}`),
      `${b} × ${q} = ${b * q}<br>${a} − ${b * q} = ${r}<br>${a} = ${b} × ${q} + ${r}`
    );
  },
  (l?: any) => {
    const b: any = R(3, 9),
      q: any = R(3, 11),
      r: any = R(1, b - 1);
    return num(`Calculer le nombre égal à ${b} × ${q} + ${r}.`, b * q + r, `${b} × ${q} = ${b * q}<br>${b * q} + ${r} = ${b * q + r}`);
  },
  (l?: any) => {
    const b: any = R(4, 9),
      g: any = R(1, b - 1);
    return qcm(
      `On divise un nombre par ${b}. Quel reste est possible ?`,
      String(g),
      [String(b), String(b + 1), String(b + R(2, 5))],
      `Le reste est toujours plus petit que ${b}.`
    );
  },
  (l?: any) => {
    const b: any = R(6, 12),
      q: any = R(11, 25),
      r: any = R(1, b - 1),
      a: any = b * q + r;
    return M(
      `Compléter l'égalité de la division de ${a} par ${b}.`,
      (f?: any) => row(`${a} = ${b} × ${f(q)} + ${f(r)}`),
      `${b} × ${q} = ${b * q}<br>${a} − ${b * q} = ${r}`
    );
  },
  (l?: any) => {
    const b: any = R(4, 9),
      q: any = R(5, 12),
      r: any = R(1, b - 2),
      a: any = b * q + r;
    return qcm(
      `Quelle égalité correspond à la division euclidienne de ${a} par ${b} ?`,
      `${a} = ${b} × ${q} + ${r}`,
      [`${a} = ${b} × ${q - 1} + ${r + b}`, `${a} = ${b} × ${q + 1} − ${b - r}`],
      `Le reste doit être plus petit que ${b} : ${r} &lt; ${b}.`
    );
  },
  (l?: any) => {
    const b: any = R(6, 9),
      q: any = R(6, 15),
      a: any = b * q;
    return num(
      `Dans une division euclidienne, le diviseur est ${b}, le quotient est ${q} et le reste est ${b - 2}. Quel est le nombre divisé ?`,
      a + b - 2,
      `${b} × ${q} = ${a}<br>${a} + ${b - 2} = ${a + b - 2}`
    );
  },
  (l?: any) => {
    const b: any = pick([6, 12]),
      q: any = R(8, 20),
      r: any = R(1, b - 1),
      a: any = b * q + r;
    return num(
      `On range ${a} œufs dans des boîtes de ${b}. Combien de boîtes faut-il pour ranger tous les œufs ?`,
      q + 1,
      `${a} = ${b} × ${q} + ${r}<br>${q} boîtes sont pleines. Il reste ${r} ${r > 1 ? 'œufs' : 'œuf'} : il faut une boîte de plus.`
    );
  },
  (l?: any) => {
    const b: any = R(3, 8),
      q: any = R(6, 14),
      r: any = R(1, b - 1),
      a: any = b * q + r;
    return M(
      `${b} enfants se partagent ${a} images. Chacun en reçoit le même nombre. Compléter.`,
      (f?: any) => row(`images par enfant : ${f(q)}`, `images qui restent : ${f(r)}`),
      `${a} = ${b} × ${q} + ${r}`
    );
  },
  (l?: any) => {
    const h: any = R(1, 2),
      m: any = R(5, 59),
      t: any = 60 * h + m;
    return M(`Un film dure ${t} minutes. Convertir cette durée en heures et minutes.`, (f?: any) => row(`${f(h)} h ${f(m)} min`), `${t} = 60 × ${h} + ${m}`);
  },
  (l?: any) => {
    const J: any = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'],
      i: any = R(0, 6),
      n: any = R(15, 80),
      r: any = n % 7;
    return r
      ? qcm(
          `Aujourd'hui, c'est ${J[i]}. Quel jour sera-t-on dans ${n} jours ?`,
          J[(i + r) % 7],
          [J[(i + r + 1) % 7], J[(i + r + 6) % 7], J[i]],
          `${n} = 7 × ${Math.floor(n / 7)} + ${r}<br>On avance de ${r} ${r > 1 ? 'jours' : 'jour'} après ${J[i]}.`
        )
      : F.n_diveucl[9](l);
  }
]);
NF_('n_cercle', '1112222333', [
  (l?: any) => {
    const r: any = R(2, 15);
    return num(`Un cercle a un rayon de ${r} cm. Quel est son diamètre ?`, 2 * r, `2 × ${r} = ${2 * r} cm`, { unit: 'cm' });
  },
  (l?: any) => {
    const r: any = R(2, 30) / 2;
    return num(`Un cercle a un diamètre de ${nf(2 * r)} cm. Quel est son rayon ?`, r, `${FR(nf(2 * r), 2)} = ${nf(r)} cm`, { unit: 'cm' });
  },
  (l?: any) => {
    const d: any = pick([1, 2, 3, 5, 10, 20, 100]);
    return num(`Calculer la longueur d'un cercle de diamètre ${d} cm.${PIT}`, rnd(d * PI, 2), `π × ${d} ≈ 3,14 × ${d}<br>Longueur ≈ ${nf(d * PI)} cm`, {
      unit: 'cm'
    });
  },
  (l?: any) => {
    const r: any = pick([2, 3, 4, 5, 10, 50]);
    return M(
      `Un cercle a un rayon de ${r} cm.${PIT} Compléter.`,
      (f?: any) => row(`diamètre : ${f(2 * r)} cm`, `longueur du cercle : ${f(rnd(2 * r * PI, 2), { w: 6 })} cm`),
      `2 × ${r} = ${2 * r} cm<br>3,14 × ${2 * r} = ${nf(2 * r * PI)} cm`
    );
  },
  (l?: any) => {
    const r: any = R(3, 9),
      d: any = R(1, r - 1),
      e: any = pick([-1, 0, 1]),
      v: any = r + e * d;
    return qcm(
      `Un cercle de centre O a un rayon de ${r} cm. Le point M vérifie OM = ${v} cm. Où se trouve M ?`,
      e < 0 ? "à l'intérieur du cercle" : e ? "à l'extérieur du cercle" : 'sur le cercle',
      ["à l'intérieur du cercle", "à l'extérieur du cercle", 'sur le cercle'],
      `On compare OM et le rayon : ${v} ${e < 0 ? '&lt;' : e ? '&gt;' : '='} ${r}`
    );
  },
  (l?: any) => {
    const r: any = R(2, 9);
    return qcm(
      `Quelle formule donne la longueur d'un cercle de rayon ${r} cm ?`,
      `2 × π × ${r}`,
      [`π × ${r}`, `${r} × ${r}`, `2 + π + ${r}`],
      `Le diamètre vaut 2 × ${r}. On le multiplie par π.`
    );
  },
  (l?: any) => {
    const d: any = pick([2, 3, 4, 5, 10]);
    return num(`Un cercle a une longueur de ${nf(d * PI)} cm. Quel est son diamètre ?${PIT}`, d, `${FR(nf(d * PI), '3,14')} = ${d} cm`, { unit: 'cm' });
  },
  (l?: any) => {
    const d: any = pick([50, 60, 70]),
      n: any = pick([10, 100]);
    return num(
      `Une roue de vélo a un diamètre de ${d} cm. Quelle distance parcourt-elle en ${n} tours ?${PIT} Donner le résultat en mètres.`,
      rnd((d * PI * n) / 100, 2),
      `Un tour : 3,14 × ${d} = ${nf(d * PI)} cm<br>${n} tours : ${nf(d * PI * n)} cm = ${nf((d * PI * n) / 100)} m`,
      { unit: 'm' }
    );
  },
  (l?: any) => {
    const d: any = pick([10, 20, 30, 40]);
    return num(
      `On pose une bordure autour d'un bassin rond de ${d} m de diamètre. Elle coûte 10 € le mètre. Quel est le prix ?${PIT}`,
      rnd(d * PI * 10),
      `3,14 × ${d} = ${nf(d * PI)} m<br>${nf(d * PI)} × 10 = ${nf(d * PI * 10)} €`,
      { unit: '€' }
    );
  },
  (l?: any) => {
    const r: any = pick([5, 10, 20]),
      L: any = R(3, 9) * 10;
    return num(
      `Une piste est formée de deux lignes droites de ${L} m et de deux demi-cercles de rayon ${r} m. Quelle est la longueur d'un tour ?${PIT}`,
      rnd(2 * L + 2 * r * PI, 1),
      `Lignes droites : 2 × ${L} = ${2 * L} m<br>Deux demi-cercles forment un cercle : 3,14 × ${2 * r} = ${nf(2 * r * PI)} m<br>${2 * L} + ${nf(2 * r * PI)} = ${nf(2 * L + 2 * r * PI)} m`,
      { unit: 'm' }
    );
  }
]);
export const AXES: any = [
  ['un carré', 4],
  ['un rectangle', 2],
  ['un triangle équilatéral', 3],
  ['un losange', 2],
  ['un triangle isocèle', 1]
];
NF_('n_symaxe', '1111222333', [
  (l?: any) => {
    const d: any = R(2, 6),
      o: any = R(2, 5);
    return num(
      'Le point B est le symétrique du point A par rapport à la droite (d). À combien de carreaux de la droite (d) se trouve-t-il ?',
      d,
      `A est à ${d} carreaux de (d). B est à la même distance, de l'autre côté.`,
      { fig: symFig(d, o) }
    );
  },
  (l?: any) => {
    const d: any = R(2, 6),
      o: any = R(2, 5);
    return num(
      'Le point B est le symétrique du point A par rapport à la droite (d). Combien de carreaux y a-t-il entre A et B ?',
      2 * d,
      `${d} carreaux jusqu'à la droite, puis encore ${d} carreaux : 2 × ${d} = ${2 * d}`,
      { fig: symFig(d, o) }
    );
  },
  (l?: any) => {
    const c: any = R(3, 15);
    return num(`Un segment mesure ${c} cm. Combien mesure son symétrique par rapport à une droite ?`, c, 'La symétrie axiale conserve les longueurs.', {
      unit: 'cm'
    });
  },
  (l?: any) => {
    const v: any = alea() < 0.5;
    return vf(
      'Vrai ou faux ? Les figures 1 et 2 sont symétriques par rapport à une droite.',
      v,
      v ? 'En pliant le long de la droite (d), les deux figures se superposent.' : 'La figure 2 est la figure 1 qui a glissé. Aucun pliage ne les superpose.',
      { fig: transFig(v ? 'axiale' : 'translation') }
    );
  },
  (l?: any) => {
    const [n, k]: any = pick(AXES);
    return num(`Combien d'axes de symétrie possède ${n} ?`, k, `${n[0].toUpperCase() + n.slice(1)} possède ${k} ${k > 1 ? 'axes' : 'axe'} de symétrie.`);
  },
  (l?: any) => {
    const s: any = some(
      AXES.filter((a?: any) => a[0] !== 'un losange'),
      3
    );
    return match(
      "Associer chaque figure à son nombre d'axes de symétrie.",
      s.map((a?: any) => [a[0], String(a[1])]),
      s.map((a?: any) => `${a[0]} : ${a[1]}`).join('<br>')
    );
  },
  (l?: any) => {
    const a: any = R(20, 160);
    return num(`Un angle mesure ${a}°. Combien mesure son symétrique par rapport à une droite ?`, a, 'La symétrie axiale conserve les angles.', { unit: '°' });
  },
  (l?: any) => {
    const d: any = R(3, 14) / 2;
    return num(
      `Les points A et B sont symétriques par rapport à une droite (d). On mesure AB = ${nf(2 * d)} cm. Quelle est la distance de A à la droite (d) ?`,
      d,
      `(d) passe par le milieu de [AB].<br>${FR(nf(2 * d), 2)} = ${nf(d)} cm`,
      { unit: 'cm' }
    );
  },
  (l?: any) => {
    const a: any = R(4, 9),
      b: any = R(2, 3);
    return M(
      `Un rectangle de ${a} cm sur ${b} cm est transformé par une symétrie axiale. Compléter pour la figure obtenue.`,
      (f?: any) => row(`périmètre : ${f(2 * (a + b))} cm`, `aire : ${f(a * b)} cm²`),
      `Les longueurs sont conservées.<br>2 × (${a} + ${b}) = ${2 * (a + b)} cm<br>${a} × ${b} = ${a * b} cm²`
    );
  },
  (l?: any) => {
    const n: any = R(3, 9),
      m: any = n + R(3, 9);
    return num(
      `On plie une feuille en deux et on découpe un demi-papillon. Le bord découpé mesure ${m} cm et le bord posé sur le pli mesure ${n} cm. Quel est le périmètre du papillon déplié ?`,
      2 * m,
      `Le pli est l'axe de symétrie : il est à l'intérieur du papillon.<br>2 × ${m} = ${2 * m} cm`,
      { unit: 'cm' }
    );
  }
]);
NF_('n_hasard', '1111222333', [
  (l?: any) => {
    const a: any = R(1, 7),
      b: any = R(2, 8);
    return a === b
      ? F.n_hasard[0](l)
      : frac(
          `Un sac contient ${a + b} jetons identiques au toucher : ${a} ${a > 1 ? 'rouges' : 'rouge'} et ${b} bleus. On tire un jeton au hasard. Quelle est la probabilité d'obtenir un jeton rouge ?`,
          a,
          a + b,
          `${a} ${a > 1 ? 'jetons rouges' : 'jeton rouge'} sur ${a + b} : ${FR(a, a + b)}`
        );
  },
  (l?: any) => {
    const [e, g]: any = pick([
      ['obtenir 7 avec un dé à six faces', 'impossible'],
      ['obtenir un nombre plus petit que 10 avec un dé à six faces', 'certain'],
      ['obtenir pile en lançant une pièce', 'possible, mais pas certain'],
      ['obtenir 6 avec un dé à six faces', 'possible, mais pas certain'],
      ['tirer un jeton vert dans un sac qui ne contient que des jetons bleus', 'impossible']
    ]);
    return qcm(
      `Que peut-on dire de l'événement « ${e} » ?`,
      g,
      ['impossible', 'certain', 'possible, mais pas certain'],
      g === 'impossible'
        ? "Cet événement n'arrive jamais : sa probabilité est 0."
        : g === 'certain'
          ? 'Cet événement arrive toujours : sa probabilité est 1.'
          : 'Cet événement peut arriver ou non.'
    );
  },
  (l?: any) => {
    const n: any = R(3, 12);
    return qcm(
      `Comment traduire « une chance sur ${n} » par une probabilité ?`,
      FR(1, n),
      [FR(n, 1), FR(1, n + 1), FR(n - 1, n)],
      `Un cas favorable sur ${n} cas possibles.`
    );
  },
  (l?: any) => {
    const k: any = R(1, 6);
    return frac(`On lance un dé équilibré à six faces. Quelle est la probabilité d'obtenir ${k} ?`, 1, 6, 'Une face favorable sur 6 faces possibles.');
  },
  (l?: any) => {
    const [n, d]: any = pick([
        [1, 2],
        [1, 4],
        [3, 4],
        [1, 5],
        [2, 5],
        [3, 10],
        [7, 10]
      ]),
      p: any = (100 * n) / d;
    return num(`La probabilité de gagner à un jeu est ${FR(n, d)}. Écrire cette probabilité en pourcentage.`, p, `${FR(n, d)} = ${FR(p, 100)} = ${p} %`, {
      unit: '%'
    });
  },
  (l?: any) => {
    const s: any = [R(5, 15), R(25, 45), R(60, 75), R(85, 95)];
    return order(
      'Ranger ces probabilités de la moins grande à la plus grande.',
      [nf(s[0] / 100), s[1] + ' %', nf(s[2] / 100), s[3] + ' %'],
      `En pourcentage : ${s.map((x?: any) => x + ' %').join(' &lt; ')}`
    );
  },
  (l?: any) => {
    const n: any = pick([8, 10, 12]),
      a: any = R(2, n - 3);
    return M(
      `Une roue est partagée en ${n} secteurs égaux, dont ${a} sont gagnants. Compléter.`,
      (f?: any) => row(`secteurs perdants : ${f(n - a)}`, `probabilité de perdre : ${FR(f(n - a, { w: 3 }), n)}`),
      `${n} − ${a} = ${n - a}`
    );
  },
  (l?: any) => {
    const a: any = R(1, 3),
      n: any = R(4, 6),
      b: any = R(4, 6),
      m: any = R(9, 12),
      p: any = a / n,
      q: any = b / m;
    return Math.abs(p - q) < 0.02
      ? F.n_hasard[7](l)
      : qcm(
          `Le sac A contient ${a} ${a > 1 ? 'jetons gagnants' : 'jeton gagnant'} sur ${n}. Le sac B contient ${b} jetons gagnants sur ${m}. Quel sac faut-il choisir pour avoir le plus de chances de gagner ?`,
          p > q ? 'le sac A' : 'le sac B',
          ['le sac A', 'le sac B'],
          `Sac A : ${FR(a, n)} ≈ ${nf(p, 2)}<br>Sac B : ${FR(b, m)} ≈ ${nf(q, 2)}`
        );
  },
  (l?: any) => {
    const f_: any = R(3, 6);
    return qcm(
      `Une pièce équilibrée est tombée ${f_} fois de suite sur pile. Que peut-on dire du prochain lancer ?`,
      'Pile et face ont la même probabilité.',
      ['Face est plus probable.', 'Pile est plus probable.'],
      "La pièce n'a pas de mémoire : chaque lancer est indépendant des précédents."
    );
  },
  (l?: any) => {
    const p: any = pick([10, 20, 25, 50]),
      n: any = pick([40, 60, 80, 200]);
    return num(
      `À une tombola, la probabilité de gagner est de ${p} %. On vend ${n} billets. Combien de billets sont gagnants ?`,
      (p * n) / 100,
      `${FR(p, 100)} × ${n} = ${(p * n) / 100}`
    );
  }
]);

/* ---------- 5e ---------- */
export const opA: any = (p?: any, k?: any, a?: any, t?: any) => [p, k, t === undefined ? a + '°' : t, t === '?' ? VIO : ORA];
NF_('n_parall', '1111222333', [
  (l?: any) => {
    const c: any = alea() < 0.5;
    return qcm(
      'Quel est le nom des deux angles marqués ?',
      c ? 'angles correspondants' : 'angles alternes internes',
      ['angles correspondants', 'angles alternes internes', 'angles opposés par le sommet'],
      c ? 'Ils ont la même position par rapport à chaque droite.' : "Ils sont entre les deux droites, de part et d'autre de la sécante.",
      {
        fig: parFig(
          c
            ? [
                ['P', 0, ''],
                ['Q', 0, '']
              ]
            : [
                ['P', 2, ''],
                ['Q', 0, '']
              ]
        )
      }
    );
  },
  (l?: any) => {
    const a: any = R(50, 70);
    return num(
      "Les droites (d₁) et (d₂) sont parallèles. Combien mesure l'angle marqué « ? » ?",
      a,
      `Les deux angles sont alternes internes et les droites sont parallèles : ils sont égaux, ${a}°.`,
      { unit: '°', fig: parFig([opA('P', 2, a), opA('Q', 0, a, '?')]) }
    );
  },
  (l?: any) => {
    const a: any = R(50, 70);
    return num(
      "Les droites (d₁) et (d₂) sont parallèles. Quelle est la mesure de l'angle marqué « ? » ?",
      a,
      `Les deux angles sont correspondants et les droites sont parallèles : ils sont égaux, ${a}°.`,
      { unit: '°', fig: parFig([opA('P', 0, a), opA('Q', 0, a, '?')]) }
    );
  },
  (l?: any) => {
    const a: any = R(50, 70),
      v: any = alea() < 0.5,
      b: any = v ? a : a + pick([-3, 2, 4]);
    return qcm(
      `Deux angles correspondants mesurent ${a}° et ${b}°. Les droites (d₁) et (d₂) sont-elles parallèles ?`,
      v ? 'oui' : 'non',
      ['oui', 'non'],
      v
        ? 'Les angles correspondants sont égaux : les droites sont parallèles.'
        : 'Les angles correspondants ne sont pas égaux : les droites ne sont pas parallèles.'
    );
  },
  (l?: any) => {
    const a: any = R(50, 70);
    return num(
      "Les droites (d₁) et (d₂) sont parallèles. Calculer l'angle marqué « ? ».",
      180 - a,
      `Les angles correspondants sont égaux : l'angle aigu en bas mesure ${a}°.<br>Avec l'angle cherché, il forme un angle plat : 180 − ${a} = ${180 - a}°`,
      { unit: '°', fig: parFig([opA('P', 0, a), opA('Q', 1, a, '?')]) }
    );
  },
  (l?: any) => {
    const a: any = R(50, 70);
    return M(
      'Les droites (d₁) et (d₂) sont parallèles. Compléter.',
      (f?: any) => row(`angle alterne interne : ${f(a)}°`, `angle opposé par le sommet : ${f(a)}°`),
      'Tous ces angles sont égaux.',
      { fig: parFig([opA('P', 2, a), ['Q', 0, '', VIO], ['P', 0, '', '#8E8BB0']]) }
    );
  },
  (l?: any) => {
    const a: any = R(110, 130);
    return num(
      "Les droites (d₁) et (d₂) sont parallèles. Combien mesure l'angle « ? » ?",
      a,
      `Ces angles sont alternes internes et les droites sont parallèles : ils sont égaux, ${a}°.`,
      { unit: '°', fig: parFig([opA('P', 3, a), opA('Q', 1, a, '?')]) }
    );
  },
  (l?: any) => {
    const a: any = R(35, 70);
    return num(
      `Une échelle est posée contre un mur. Elle fait un angle de ${a}° avec le sol. Une étagère fixée au mur est parallèle au sol. Quel angle aigu l'échelle fait-elle avec l'étagère ?`,
      a,
      `Le sol et l'étagère sont parallèles, l'échelle est la sécante. Les angles correspondants sont égaux : ${a}°.`,
      { unit: '°' }
    );
  },
  (l?: any) => {
    const a: any = R(40, 70),
      b: any = R(40, 70);
    return num(
      `Dans un triangle ABC, la droite (d) passe par A et est parallèle à (BC). Elle forme avec [AB] un angle de ${a}° et avec [AC] un angle de ${b}°. Calculer l'angle en A du triangle.`,
      180 - a - b,
      `Les trois angles en A forment un angle plat.<br>180 − ${a} − ${b} = ${180 - a - b}°`,
      { unit: '°' }
    );
  },
  (l?: any) => {
    const a: any = R(50, 70),
      n: any = pr();
    return qcm(
      `${n} affirme : « Ces deux angles alternes internes mesurent ${a}° et ${a + 1}°. C'est presque pareil, donc les droites sont parallèles. » Que faut-il répondre ?`,
      "C'est faux : les angles doivent être égaux.",
      ["C'est vrai : 1° d'écart ne compte pas.", 'On ne peut rien dire avec des angles alternes internes.'],
      `${a} et ${a + 1} sont différents : les droites finissent par se couper.`
    );
  }
]);
NF_('n_parallelo', '1111222333', [
  (l?: any) => {
    const a: any = R(5, 12),
      b: any = R(2, 4);
    return M(
      'ABCD est un parallélogramme. Compléter les longueurs.',
      (f?: any) => row(`DC = ${f(a)} cm`, `AD = ${f(b)} cm`),
      "Les côtés opposés d'un parallélogramme ont la même longueur.",
      { fig: paraFig({ ab: a + ' cm', bc: b + ' cm' }) }
    );
  },
  (l?: any) => {
    const a: any = R(5, 12),
      b: any = R(2, 4);
    return num('ABCD est un parallélogramme. Calculer son périmètre.', 2 * (a + b), `2 × (${a} + ${b}) = ${2 * (a + b)} cm`, {
      unit: 'cm',
      fig: paraFig({ ab: a + ' cm', bc: b + ' cm' })
    });
  },
  (l?: any) => {
    const d: any = R(4, 15);
    return num(
      `Les diagonales du parallélogramme ABCD se coupent en O. AC = ${d} cm. Calculer AO.`,
      d / 2,
      `Les diagonales se coupent en leur milieu.<br>${FR(d, 2)} = ${nf(d / 2)} cm`,
      { unit: 'cm', fig: paraFig({ diag: 1 }) }
    );
  },
  (l?: any) => {
    const a: any = R(5, 14),
      h: any = R(2, 9);
    return num(`Un parallélogramme a une base de ${a} cm et une hauteur de ${h} cm. Calculer son aire.`, a * h, `base × hauteur = ${a} × ${h} = ${a * h} cm²`, {
      unit: 'cm²'
    });
  },
  (l?: any) => {
    const a: any = R(55, 68);
    return M(
      'ABCD est un parallélogramme. Compléter les angles.',
      (f?: any) => row(`angle en C : ${f(a)}°`, `angle en B : ${f(180 - a)}°`),
      `Les angles opposés sont égaux : ${a}°.<br>Deux angles consécutifs ont pour somme 180° : 180 − ${a} = ${180 - a}°`,
      { fig: paraFig({ a: a + '°' }) }
    );
  },
  (l?: any) => {
    const [c, g]: any = pick([
      ['des diagonales de même longueur', 'un rectangle'],
      ['des diagonales perpendiculaires', 'un losange'],
      ['un angle droit', 'un rectangle'],
      ['deux côtés consécutifs de même longueur', 'un losange'],
      ['des diagonales perpendiculaires et de même longueur', 'un carré']
    ]);
    return qcm(`Un parallélogramme a ${c}. Quelle est sa nature ?`, g, ['un rectangle', 'un losange', 'un carré'], `Un parallélogramme avec ${c} est ${g}.`);
  },
  (l?: any) => {
    const a: any = R(6, 12),
      b: any = R(3, 5),
      h: any = b - 1;
    return num("Calculer l'aire du parallélogramme ABCD.", a * h, `La hauteur est perpendiculaire à la base : ${h} cm.<br>${a} × ${h} = ${a * h} cm²`, {
      unit: 'cm²',
      fig: paraFig({ ab: a + ' cm', bc: b + ' cm', h: h + ' cm' })
    });
  },
  (l?: any) => {
    const h: any = R(3, 9),
      b: any = R(5, 12);
    return num(`Un parallélogramme a une aire de ${b * h} cm² et une base de ${b} cm. Quelle est la hauteur correspondante ?`, h, `${FR(b * h, b)} = ${h} cm`, {
      unit: 'cm'
    });
  },
  (l?: any) => {
    const a: any = R(3, 8),
      b: any = R(9, 14),
      v: any = alea() < 0.5,
      c: any = v ? a : a + 1;
    return qcm(
      `Les diagonales [AC] et [BD] d'un quadrilatère se coupent en O. OA = OC = ${b} cm, OB = ${a} cm et OD = ${c} cm. ABCD est-il un parallélogramme ?`,
      v ? 'oui' : 'non',
      ['oui', 'non'],
      v ? 'O est le milieu des deux diagonales : ABCD est un parallélogramme.' : `OB et OD sont différents : O n'est pas le milieu de [BD].`
    );
  },
  (l?: any) => {
    const b: any = R(12, 30),
      h: any = R(5, 9),
      p: any = pick([2, 3, 4]);
    return num(
      `Une allée a la forme d'un parallélogramme de base ${b} m et de hauteur ${h} m. Le gravier coûte ${p} € par mètre carré. Quel est le prix du gravier ?`,
      b * h * p,
      `Aire : ${b} × ${h} = ${b * h} m²<br>${b * h} × ${p} = ${nf(b * h * p)} €`,
      { unit: '€' }
    );
  }
]);

/* ---------- 4e ---------- */
export const fq: any = (a?: any, b?: any, c?: any, d?: any) => {
  const g: any = gcd(a * c, b * d);
  return FR(a * c, b * d) + (g > 1 ? ' = ' + ((b * d) / g === 1 ? (a * c) / g : FR((a * c) / g, (b * d) / g)) : '');
};
export const irr: any = () => {
  let a: any, b: any;
  do {
    a = R(1, 9);
    b = R(2, 9);
  } while (gcd(a, b) > 1);
  return [a, b];
};
NF_('n_fracmul', '1111222333', [
  (l?: any) => {
    const [a, b]: any = irr(),
      [c, d]: any = irr();
    return frac(`Calculer ${FR(a, b)} × ${FR(c, d)}.`, a * c, b * d, `${FR(a + ' × ' + c, b + ' × ' + d)} = ${fq(a, b, c, d)}`);
  },
  (l?: any) => {
    const [a, b]: any = irr(),
      n: any = R(2, 9);
    return frac(`Calculer ${n} × ${FR(a, b)}.`, n * a, b, `${FR(n + ' × ' + a, b)} = ${fq(n, 1, a, b)}`);
  },
  (l?: any) => {
    const [a, b]: any = irr();
    return a < 2
      ? F.n_fracmul[2](l)
      : qcm(
          `Quel est l'inverse de ${FR(a, b)} ?`,
          FR(b, a),
          [FR(-a, b).replace('-', '−'), FR(a, b), FR(b - a, b).replace('-', '−')],
          `${FR(a, b)} × ${FR(b, a)} = 1`
        );
  },
  (l?: any) => {
    const n: any = R(2, 12);
    return qcm(`Quel est l'inverse de ${n} ?`, FR(1, n), ['−' + n, FR(n, 1), nf(n / 10)], `${n} × ${FR(1, n)} = 1`);
  },
  (l?: any) => {
    const [a, b]: any = irr(),
      [c, d]: any = irr();
    return M(
      `Compléter pour calculer le quotient de ${FR(a, b)} par ${FR(c, d)}.`,
      (f?: any) => row(`${FR(a, b)} × ${f.fr(d, c)}`, `= ${f.fr(a * d, b * c)}`),
      `Diviser par ${FR(c, d)}, c'est multiplier par son inverse ${FR(d, c)}.<br>${FR(a, b)} × ${FR(d, c)} = ${FR(a * d, b * c)}`
    );
  },
  (l?: any) => {
    const [a, b]: any = irr(),
      n: any = R(2, 6);
    return frac(`Diviser ${FR(a, b)} par ${n}.`, a, b * n, `${FR(a, b)} × ${FR(1, n)} = ${fq(a, b, 1, n)}`);
  },
  (l?: any) => {
    const [a, b]: any = irr(),
      [c, d]: any = irr();
    return frac(
      `Calculer −${FR(a, b)} × ${FR(c, d)}.`,
      -a * c,
      b * d,
      `Le produit d'un nombre négatif par un nombre positif est négatif.<br>${FR(a + ' × ' + c, b + ' × ' + d)} = ${fq(a, b, c, d)}<br>Le résultat est −${fq(a, b, c, d).split(' = ').pop()}.`
    );
  },
  (l?: any) => {
    const b: any = pick([3, 4, 5]),
      a: any = R(1, b - 1),
      d: any = pick([2, 3, 4]),
      c: any = 1,
      w: any = pick([
        ['Des légumes occupent', "d'un jardin", 'Les tomates occupent', 'de cette partie', 'du jardin'],
        ['Les livres occupent', "d'une étagère", 'Les romans occupent', 'de cette partie', "de l'étagère"]
      ]);
    return frac(
      `${w[0]} ${FR(a, b)} ${w[1]}. ${w[2]} ${FR(c, d)} ${w[3]}. Quelle fraction ${w[4]} cela représente-t-il ?`,
      a * c,
      b * d,
      `« ${FR(c, d)} de » se traduit par une multiplication.<br>${FR(c, d)} × ${FR(a, b)} = ${fq(c, d, a, b)}`
    );
  },
  (l?: any) => {
    const d: any = pick([4, 5, 8]),
      n: any = R(2, 6);
    return num(
      `Combien de verres de ${FR(1, d)} de litre peut-on remplir avec ${n} litres de jus ?`,
      n * d,
      `Diviser par ${FR(1, d)}, c'est multiplier par ${d}.<br>${n} × ${d} = ${n * d}`
    );
  },
  (l?: any) => {
    const [a, b]: any = irr(),
      c: any = R(2, 5),
      d: any = pick([2, 3]);
    return frac(
      `Calculer ${FR(1, d)} + ${FR(a, b)} × ${c}.`,
      b + a * c * d,
      d * b,
      `La multiplication est prioritaire : ${FR(a, b)} × ${c} = ${FR(a * c, b)}<br>${FR(1, d)} + ${FR(a * c, b)} = ${FR(b, b * d)} + ${FR(a * c * d, b * d)} = ${FR(b + a * c * d, b * d)}`
    );
  }
]);
NF_('n_pyram', '1112222333', [
  (l?: any) => {
    const b: any = 3 * R(3, 15),
      h: any = R(2, 9);
    return num(
      `Une pyramide a une base d'aire ${b} cm² et une hauteur de ${h} cm. Calculer son volume.`,
      (b * h) / 3,
      `${FR(`${b} × ${h}`, 3)} = ${FR(b * h, 3)} = ${(b * h) / 3} cm³`,
      { unit: 'cm³', fig: solFig('pyramide') }
    );
  },
  (l?: any) => {
    const v: any = 3 * R(10, 90);
    return num(
      `Un prisme a un volume de ${v} cm³. Une pyramide a la même base et la même hauteur. Quel est son volume ?`,
      v / 3,
      `Le volume de la pyramide est le tiers : ${FR(v, 3)} = ${v / 3} cm³`,
      { unit: 'cm³' }
    );
  },
  (l?: any) => {
    const k: any = pick(['pyramide', 'cone']);
    return qcm(
      'Quel est le nom de ce solide ?',
      SOL[k][0],
      ['un cône', 'une pyramide', 'un cylindre', 'un prisme droit'],
      k === 'cone' ? 'Sa base est un disque et il a un sommet.' : 'Sa base est un polygone et ses faces latérales sont des triangles.',
      { fig: solFig(k) }
    );
  },
  (l?: any) => {
    const c: any = R(2, 9),
      h: any = 3 * R(2, 5);
    return M(
      `Une pyramide a une base carrée de côté ${c} cm et une hauteur de ${h} cm. Compléter.`,
      (f?: any) => row(`aire de la base : ${f(c * c)} cm²`, `volume : ${f((c * c * h) / 3)} cm³`),
      `${c} × ${c} = ${c * c} cm²<br>${FR(`${c * c} × ${h}`, 3)} = ${(c * c * h) / 3} cm³`
    );
  },
  (l?: any) => {
    const r: any = pick([1, 2, 3, 5, 10]),
      h: any = 3 * R(1, 4);
    return num(
      `Un cône a une base de rayon ${r} cm et une hauteur de ${h} cm. Calculer son volume.${PIT}`,
      rnd((PI * r * r * h) / 3, 2),
      `Aire de la base : 3,14 × ${r}<sup>2</sup> = ${nf(PI * r * r)} cm²<br>Volume : ${FR(`${nf(PI * r * r)} × ${h}`, 3)} = ${nf((PI * r * r * h) / 3)} cm³`,
      { unit: 'cm³', fig: solFig('cone') }
    );
  },
  (l?: any) => {
    const n: any = pick([
      [3, 'triangle'],
      [4, 'carré'],
      [5, 'pentagone'],
      [6, 'hexagone']
    ]);
    return M(
      `La base d'une pyramide est un ${n[1]}. Compléter.`,
      (f?: any) => row(`nombre de faces : ${f(n[0] + 1)}`, `nombre d'arêtes : ${f(2 * n[0])}`, `nombre de sommets : ${f(n[0] + 1)}`),
      `${n[0]} faces latérales et la base<br>${n[0]} arêtes sur la base et ${n[0]} arêtes vers le sommet<br>${n[0]} sommets sur la base et le sommet principal`
    );
  },
  (l?: any) => {
    const b: any = R(4, 12),
      h: any = 3 * R(2, 6);
    return qcm(
      `Quel calcul donne le volume d'une pyramide de base ${b} cm² et de hauteur ${h} cm ?`,
      FR(`${b} × ${h}`, 3),
      [`${b} × ${h}`, FR(`${b} + ${h}`, 3), FR(`${b} × ${h}`, 2)],
      "On multiplie l'aire de la base par la hauteur, puis on divise par 3."
    );
  },
  (l?: any) => {
    const b: any = 3 * R(3, 12),
      h: any = R(2, 8);
    return num(
      `Une pyramide a un volume de ${(b * h) / 3} cm³ et une base d'aire ${b} cm². Quelle est sa hauteur ?`,
      h,
      `3 × ${(b * h) / 3} = ${b * h}<br>${FR(b * h, b)} = ${h} cm`,
      { unit: 'cm' }
    );
  },
  (l?: any) => {
    const c: any = pick([3, 6, 9]),
      h: any = R(1, 3),
      H_: any = pick([1, 2, 4]),
      V1: any = c * c * h,
      V2: any = (c * c * H_) / 3;
    return num(
      `Une tente a une base carrée de ${c} m de côté. Ses murs verticaux mesurent ${h} m et son toit est une pyramide de ${H_} m de hauteur. Quel est son volume total ?`,
      V1 + V2,
      `Partie basse : ${c} × ${c} × ${h} = ${V1} m³<br>Toit : ${FR(`${c * c} × ${H_}`, 3)} = ${V2} m³<br>${V1} + ${V2} = ${V1 + V2} m³`,
      { unit: 'm³' }
    );
  },
  (l?: any) => {
    const r: any = pick([2, 3, 5]),
      h: any = 3 * R(2, 5),
      n: any = R(3, 8),
      v: any = rnd((PI * r * r * h) / 3, 2);
    return num(
      `Un gobelet en forme de cône a un rayon de ${r} cm et une hauteur de ${h} cm. Quel volume d'eau faut-il pour remplir ${n} gobelets ?${PIT}`,
      rnd(v * n, 2),
      `Un gobelet : ${FR(`3,14 × ${r * r} × ${h}`, 3)} = ${nf(v)} cm³<br>${nf(v)} × ${n} = ${nf(v * n)} cm³`,
      { unit: 'cm³' }
    );
  }
]);
export const rat: any = () => {
  let a: any, b: any;
  do {
    a = R(1, 5);
    b = R(2, 7);
  } while (a >= b || gcd(a, b) > 1);
  return [a, b];
};
NF_('n_ratio', '1111222333', [
  (l?: any) => {
    const [a, b]: any = rat(),
      k: any = R(2, 9),
      s: any = (a + b) * k;
    return M(
      `Partager ${s} € selon le ratio ${a} : ${b}.`,
      (f?: any) => row(`première part : ${f(a * k)} €`, `seconde part : ${f(b * k)} €`),
      `${a} + ${b} = ${a + b} parts<br>${FR(s, a + b)} = ${k} € pour une part<br>${a} × ${k} = ${a * k} € et ${b} × ${k} = ${b * k} €`
    );
  },
  (l?: any) => {
    const [a, b]: any = rat(),
      k: any = R(2, 9);
    return qcm(
      `Quel ratio est égal au ratio ${a * k} : ${b * k} ?`,
      `${a} : ${b}`,
      [`${b} : ${a}`, `${a} : ${a + b}`, `${a + 1} : ${b + 1}`],
      `On divise les deux nombres par ${k}.`
    );
  },
  (l?: any) => {
    const [a, b]: any = rat(),
      k: any = R(2, 8);
    return num(
      `Deux quantités sont dans le ratio ${a} : ${b}. La première vaut ${a * k}. Combien vaut la seconde ?`,
      b * k,
      `${FR(a * k, a)} = ${k}<br>${b} × ${k} = ${b * k}`
    );
  },
  (l?: any) => {
    const [a, b]: any = rat();
    return num(`On partage une somme selon le ratio ${a} : ${b}. Combien y a-t-il de parts égales en tout ?`, a + b, `${a} + ${b} = ${a + b}`);
  },
  (l?: any) => {
    const [a, b]: any = rat();
    return frac(
      `Un groupe est formé de filles et de garçons dans le ratio ${a} : ${b}. Quelle fraction du groupe les filles représentent-elles ?`,
      a,
      a + b,
      `${a} ${a > 1 ? 'parts' : 'part'} sur ${a + b} : ${FR(a, a + b)}`
    );
  },
  (l?: any) => {
    const [a, b]: any = rat(),
      k: any = R(2, 6),
      v: any = alea() < 0.5,
      B: any = v ? b * k : b * k + 1;
    return qcm(
      `Les nombres ${a * k} et ${B} sont-ils dans le ratio ${a} : ${b} ?`,
      v ? 'oui' : 'non',
      ['oui', 'non'],
      `${FR(a * k, a)} = ${k} et ${b} × ${k} = ${b * k}`
    );
  },
  (l?: any) => {
    const a: any = 1,
      b: any = 2,
      c: any = R(3, 5),
      k: any = R(3, 12),
      s: any = (a + b + c) * k;
    return M(
      `Partager ${s} g de mélange selon le ratio ${a} : ${b} : ${c}.`,
      (f?: any) => row(`${f(a * k)} g`, `${f(b * k)} g`, `${f(c * k)} g`),
      `${a} + ${b} + ${c} = ${a + b + c} parts<br>${FR(s, a + b + c)} = ${k} g pour une part`
    );
  },
  (l?: any) => {
    const [a, b]: any = rat(),
      k: any = R(2, 9) * 10;
    return num(
      `Un cocktail contient du sirop et de l'eau dans le ratio ${a} : ${b}. On verse ${a * k} mL de sirop. Quel volume de boisson obtient-on en tout ?`,
      (a + b) * k,
      `Une part : ${FR(a * k, a)} = ${k} mL<br>${a + b} parts : ${a + b} × ${k} = ${nf((a + b) * k)} mL`,
      { unit: 'mL' }
    );
  },
  (l?: any) => {
    const [a, b]: any = rat(),
      k: any = R(3, 12),
      [n, m]: any = duo();
    return num(
      `${n} et ${m} se partagent des timbres selon le ratio ${a} : ${b}. ${m} en reçoit ${(b - a) * k} de plus que ${n}. Combien y a-t-il de timbres dans la part de ${m} ?`,
      b * k,
      `L'écart est de ${b} − ${a} = ${b - a} ${b - a > 1 ? 'parts' : 'part'}.<br>Une part : ${FR((b - a) * k, b - a)} = ${k}<br>${b} × ${k} = ${b * k}`
    );
  },
  (l?: any) => {
    const w: any = pick([
        [16, 9],
        [4, 3],
        [3, 2]
      ]),
      k: any = pick([40, 60, 80, 120]);
    return num(
      `Un écran a une largeur et une hauteur dans le ratio ${w[0]} : ${w[1]}. Sa largeur est de ${nf(w[0] * k)} pixels. Quelle est sa hauteur ?`,
      w[1] * k,
      `${FR(nf(w[0] * k), w[0])} = ${k}<br>${w[1]} × ${k} = ${nf(w[1] * k)} pixels`,
      { unit: 'pixels' }
    );
  }
]);

/* ---------- 3e ---------- */
export const PRM: any = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47],
  NPR: any = [9, 15, 21, 27, 33, 35, 39, 49, 51, 57];
export const decF: any = (n?: any) => {
    const l: any = [];
    for (let p: any = 2; n > 1; p++)
      while (n % p === 0) {
        l.push(p);
        n /= p;
      }
    return l;
  },
  decT: any = (n?: any) => decF(n).join(' × ');
NF_('n_premiers', '1111222333', [
  (l?: any) => {
    const p: any = pick(PRM.slice(3));
    return qcm('Lequel de ces nombres est premier ?', String(p), some(NPR, 3).map(String), `${p} a exactement deux diviseurs : 1 et ${p}.`);
  },
  (l?: any) => {
    const s: any = alea() < 0.5,
      n: any = s ? pick(PRM.slice(4)) : pick(NPR),
      d: any = s ? 0 : decF(n)[0];
    return vf(`Vrai ou faux ? ${n} est un nombre premier.`, s, s ? `Aucun nombre autre que 1 et ${n} ne divise ${n}.` : `${n} = ${d} × ${n / d}`);
  },
  (l?: any) => {
    const a: any = pick([2, 3]),
      b: any = pick([5, 7, 11]),
      c: any = pick([2, 3]);
    return num(`Quel nombre a pour décomposition ${a} × ${c} × ${b} ?`, a * b * c, `${a} × ${c} = ${a * c}<br>${a * c} × ${b} = ${a * b * c}`);
  },
  (l?: any) => {
    const n: any = pick([12, 18, 20, 28, 45, 50, 63, 75]);
    return qcm(
      `Quelle est la décomposition de ${n} en produit de facteurs premiers ?`,
      decT(n),
      [`${decF(n)[0]} × ${n / decF(n)[0]}`, `1 × ${n}`, `${decF(n)[0]} × ${decT(n)}`],
      `Tous les facteurs doivent être premiers : ${n} = ${decT(n)}`
    );
  },
  (l?: any) => {
    const p: any = R(2, 3),
      q: any = R(1, 2),
      r: any = pick([5, 7]),
      n: any = 2 ** p * 3 ** q * r;
    return M(
      `Compléter la décomposition de ${n} en facteurs premiers.`,
      (f?: any) => row(`${n} = 2<sup>${f(p, { w: 2 })}</sup> × 3<sup>${f(q, { w: 2 })}</sup> × ${f(r)}`),
      `${n} = ${decT(n)}`
    );
  },
  (l?: any) => {
    const k: any = pick([6, 10, 14, 15, 21]),
      [a, b]: any = irr();
    return a === 1
      ? F.n_premiers[5](l)
      : frac(
          `Rendre irréductible la fraction ${FR(a * k, b * k)}.`,
          a,
          b,
          `${a * k} = ${decT(a * k)}<br>${b * k} = ${decT(b * k)}<br>On simplifie par ${k} : ${FR(a, b)}`
        );
  },
  (l?: any) => {
    const k: any = pick([4, 6, 8, 9, 10, 12]),
      [a, b]: any = pick([
        [2, 3],
        [3, 4],
        [3, 5],
        [4, 5],
        [5, 7]
      ]);
    return num(
      `Quel est le plus grand diviseur commun à ${a * k} et ${b * k} ?`,
      k,
      `${a * k} = ${decT(a * k)}<br>${b * k} = ${decT(b * k)}<br>Facteurs communs : ${decT(k)} = ${k}`
    );
  },
  (l?: any) => {
    const k: any = pick([6, 8, 9, 12, 14]),
      [a, b]: any = pick([
        [3, 5],
        [4, 7],
        [5, 6],
        [3, 8],
        [5, 9]
      ]);
    return M(
      `On prépare des sachets identiques avec ${a * k} bonbons et ${b * k} chocolats, sans rien laisser. On veut le plus grand nombre de sachets possible. Compléter.`,
      (f?: any) => row(`nombre de sachets : ${f(k)}`, `bonbons par sachet : ${f(a)}`, `chocolats par sachet : ${f(b)}`),
      `${a * k} = ${decT(a * k)}<br>${b * k} = ${decT(b * k)}<br>Plus grand diviseur commun : ${k}`
    );
  },
  (l?: any) => {
    const [a, b, m]: any = pick([
      [6, 8, 24],
      [9, 12, 36],
      [10, 15, 30],
      [8, 12, 24],
      [12, 15, 60],
      [6, 10, 30]
    ]);
    return num(
      `Un bus part toutes les ${a} minutes et un tramway toutes les ${b} minutes. Ils viennent de partir ensemble. Dans combien de minutes partiront-ils de nouveau ensemble ?`,
      m,
      `On cherche le plus petit multiple commun à ${a} et ${b}.<br>${m} = ${a} × ${m / a} et ${m} = ${b} × ${m / b}`,
      { unit: 'min' }
    );
  },
  (l?: any) => {
    const n: any = pick([51, 57, 87, 91, 119]),
      d: any = decF(n)[0],
      p: any = pr();
    return qcm(
      `${p} affirme que ${n} est premier, car il n'est divisible ni par 2 ni par 5. Que faut-il répondre ?`,
      `C'est faux : ${n} est divisible par ${d}.`,
      ["C'est vrai : tester 2 et 5 suffit.", `C'est faux : ${n} est divisible par ${d === 3 ? 7 : 3}.`],
      `${n} = ${d} × ${n / d}`
    );
  }
]);
export const t2: any = (a?: any, b?: any, c?: any) => poly([a, b, c]),
  pa: any = (k?: any) => `(${XV}${k < 0 ? ' − ' + -k : ' + ' + k})`;
NF_('n_dbl', '1111222333', [
  (l?: any) => {
    const a: any = R(1, 9),
      b: any = R(1, 9);
    return a === b
      ? F.n_dbl[0](l)
      : M(
          `Compléter le développement de ${pa(a)}${pa(b)}.`,
          (f?: any) => row(`${XV}<sup>2</sup> + ${f(b)}${XV} + ${f(a)}${XV} + ${f(a * b)}`, `= ${XV}<sup>2</sup> + ${f(a + b)}${XV} + ${f(a * b)}`),
          `${XV} × ${XV} = ${XV}<sup>2</sup><br>${XV} × ${b} = ${b}${XV}<br>${a} × ${XV} = ${a}${XV}<br>${a} × ${b} = ${a * b}`
        );
  },
  (l?: any) => {
    const a: any = R(2, 9),
      b: any = R(2, 9);
    return a === b
      ? F.n_dbl[1](l)
      : qcm(
          `Développer et réduire ${pa(a)}${pa(b)}.`,
          t2(1, a + b, a * b),
          [t2(1, 0, a * b), t2(1, a * b, a + b), t2(2, a + b, a * b)],
          `${XV}<sup>2</sup> + ${b}${XV} + ${a}${XV} + ${a * b} = ${t2(1, a + b, a * b)}`
        );
  },
  (l?: any) => {
    const a: any = R(2, 12);
    return qcm(
      `Développer ${pa(a)}${pa(-a)}.`,
      t2(1, 0, -a * a),
      [t2(1, 0, a * a), t2(1, 2 * a, -a * a), t2(1, 0, -2 * a)],
      `(a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup><br>${XV}<sup>2</sup> − ${a}<sup>2</sup> = ${t2(1, 0, -a * a)}`
    );
  },
  (l?: any) => {
    const m: any = R(2, 4),
      n: any = R(2, 5);
    return num(
      `On développe le produit d'une somme de ${m} termes par une somme de ${n} termes. Combien de produits faut-il calculer ?`,
      m * n,
      `Chaque terme de la première somme est multiplié par chaque terme de la seconde : ${m} × ${n} = ${m * n}`
    );
  },
  (l?: any) => {
    const a: any = R(2, 9),
      b: any = -R(1, 9);
    return a === -b
      ? F.n_dbl[4](l)
      : qcm(
          `Développer et réduire ${pa(a)}${pa(b)}.`,
          t2(1, a + b, a * b),
          [t2(1, a - b, a * b), t2(1, a + b, -a * b), t2(1, -a - b, a * b)],
          `${XV}<sup>2</sup> − ${-b}${XV} + ${a}${XV} − ${-a * b} = ${t2(1, a + b, a * b)}`
        );
  },
  (l?: any) => {
    const a: any = R(2, 12);
    return qcm(
      `Factoriser ${t2(1, 0, -a * a)}.`,
      `${pa(a)}${pa(-a)}`,
      [`${pa(-a)}<sup>2</sup>`, `${pa(a)}<sup>2</sup>`, `${XV}${pa(-a * a)}`],
      `${a * a} = ${a}<sup>2</sup><br>a<sup>2</sup> − b<sup>2</sup> = (a + b)(a − b)`
    );
  },
  (l?: any) => {
    const k: any = R(2, 4),
      a: any = R(1, 6),
      b: any = R(1, 6);
    return qcm(
      `Développer et réduire (${k}${XV} + ${a})${pa(b)}.`,
      t2(k, k * b + a, a * b),
      [t2(k, a + b, a * b), t2(k, k * b, a * b), t2(1, k * b + a, a * b)],
      `${k}${XV} × ${XV} = ${k}${XV}<sup>2</sup><br>${k}${XV} × ${b} = ${k * b}${XV}<br>${a} × ${XV} = ${a}${XV}<br>${a} × ${b} = ${a * b}`
    );
  },
  (l?: any) => {
    const n: any = pick([20, 30, 40, 50]),
      d: any = R(1, 3);
    return M(
      `Calculer ${n + d} × ${n - d} en utilisant une identité remarquable.`,
      (f?: any) => row(`${n}<sup>2</sup> − ${f(d)}<sup>2</sup>`, `= ${f(n * n - d * d)}`),
      `(${n} + ${d})(${n} − ${d}) = ${n}<sup>2</sup> − ${d}<sup>2</sup> = ${nf(n * n)} − ${d * d} = ${nf(n * n - d * d)}`
    );
  },
  (l?: any) => {
    const a: any = R(2, 8),
      b: any = R(2, 8);
    return a === b
      ? F.n_dbl[8](l)
      : qcm(
          `Un rectangle a pour longueur ${XV} + ${Math.max(a, b)} et pour largeur ${XV} + ${Math.min(a, b)}. Quelle expression donne son aire ?`,
          t2(1, a + b, a * b),
          [t2(1, 0, a * b), `4${XV} + ${2 * (a + b)}`, `2${XV} + ${a + b}`],
          `On développe ${pa(Math.max(a, b))}${pa(Math.min(a, b))} : ${t2(1, a + b, a * b)}`
        );
  },
  (l?: any) => {
    const a: any = R(2, 9),
      p: any = pr();
    return qcm(
      `${p} écrit : ${pa(a)}<sup>2</sup> = ${t2(1, 0, a * a)}. Que faut-il répondre ?`,
      `C'est faux : il manque ${2 * a}${XV}.`,
      ["C'est juste.", `C'est faux : il manque ${a}${XV}.`],
      `${pa(a)}${pa(a)} = ${t2(1, 2 * a, a * a)}`
    );
  }
]);
NF_('n_nul', '1111222333', [
  (l?: any) => {
    const a: any = R(1, 9),
      b: any = R(1, 9);
    return a === b
      ? F.n_nul[0](l)
      : M(
          `Résoudre l'équation ${pa(-a)}${pa(-b)} = 0. Donner les solutions, la plus petite d'abord.`,
          (f?: any) => row(`${XV} = ${f(Math.min(a, b))} ou ${XV} = ${f(Math.max(a, b))}`),
          `${XV} − ${a} = 0 donne ${XV} = ${a}.<br>${XV} − ${b} = 0 donne ${XV} = ${b}.`
        );
  },
  (l?: any) => {
    const a: any = R(1, 9),
      b: any = R(1, 9);
    return qcm(
      `Quelles sont les solutions de l'équation ${pa(a)}${pa(-b)} = 0 ?`,
      `−${a} et ${b}`,
      [`${a} et ${b}`, `${a} et −${b}`, `−${a} et −${b}`].filter((z?: any) => z !== `−${a} et ${b}`),
      `${XV} + ${a} = 0 donne ${XV} = −${a}.<br>${XV} − ${b} = 0 donne ${XV} = ${b}.`
    );
  },
  (l?: any) => {
    const a: any = R(2, 9);
    return qcm(
      `Le produit de deux nombres est égal à 0. L'un des deux vaut ${a}. Que peut-on dire de l'autre ?`,
      'il est égal à 0',
      [`il est égal à −${a}`, 'il est égal à 1', 'on ne peut rien dire'],
      `${a} × 0 = 0`
    );
  },
  (l?: any) => {
    const a: any = R(2, 9);
    return M(
      `Résoudre l'équation ${XV}${pa(-a)} = 0. Donner les solutions, la plus petite d'abord.`,
      (f?: any) => row(`${XV} = ${f(0)} ou ${XV} = ${f(a)}`),
      `${XV} = 0<br>${XV} − ${a} = 0 donne ${XV} = ${a}.`
    );
  },
  (l?: any) => {
    const k: any = R(2, 5),
      a: any = R(1, 6),
      b: any = R(1, 9);
    return M(
      `Résoudre l'équation (${k}${XV} − ${k * a})${pa(b)} = 0. Donner la solution négative, puis la solution positive.`,
      (f?: any) => row(`${XV} = ${f(-b)} ou ${XV} = ${f(a)}`),
      `${k}${XV} − ${k * a} = 0 donne ${XV} = ${FR(k * a, k)} = ${a}.<br>${XV} + ${b} = 0 donne ${XV} = −${b}.`
    );
  },
  (l?: any) => {
    const a: any = R(2, 12);
    return M(
      `Résoudre l'équation ${XV}<sup>2</sup> = ${a * a}. Donner la solution négative, puis la solution positive.`,
      (f?: any) => row(`${XV} = ${f(-a)} ou ${XV} = ${f(a)}`),
      `${a}<sup>2</sup> = ${a * a} et (−${a})<sup>2</sup> = ${a * a}`
    );
  },
  (l?: any) => {
    const a: any = R(2, 9),
      b: any = R(2, 9),
      v: any = alea() < 0.5,
      x: any = v ? a : a + 1;
    return x === b
      ? F.n_nul[6](l)
      : qcm(
          `Le nombre ${x} est-il solution de l'équation ${pa(-a)}${pa(-b)} = 0 ?`,
          v ? 'oui' : 'non',
          ['oui', 'non'],
          `On remplace ${XV} par ${x} : ${P(x - a)} × ${P(x - b)} = ${nf((x - a) * (x - b))}`
        );
  },
  (l?: any) => {
    const a: any = R(2, 10);
    return M(
      `Résoudre l'équation ${t2(1, 0, -a * a)} = 0 en factorisant. Donner la solution négative, puis la solution positive.`,
      (f?: any) => row(`${XV} = ${f(-a)} ou ${XV} = ${f(a)}`),
      `${t2(1, 0, -a * a)} = ${pa(a)}${pa(-a)}<br>${XV} + ${a} = 0 donne ${XV} = −${a}.<br>${XV} − ${a} = 0 donne ${XV} = ${a}.`
    );
  },
  (l?: any) => {
    const a: any = R(3, 15);
    return num(
      `Un carré a une aire de ${a * a} cm². On note ${XV} la longueur de son côté, donc ${XV}<sup>2</sup> = ${a * a}. Quelle est la longueur du côté ?`,
      a,
      `L'équation a deux solutions, −${a} et ${a}. Une longueur est positive : ${a} cm.`,
      { unit: 'cm' }
    );
  },
  (l?: any) => {
    const t: any = R(3, 9),
      k: any = 5;
    return num(
      `La hauteur d'un ballon, en mètres, est donnée par ${k}${V('t')}(${t} − ${V('t')}), où ${V('t')} est le temps en secondes. Après combien de secondes le ballon retombe-t-il au sol ?`,
      t,
      `On résout ${k}${V('t')}(${t} − ${V('t')}) = 0.<br>${V('t')} = 0 correspond au départ.<br>${t} − ${V('t')} = 0 donne ${V('t')} = ${t}.`,
      { unit: 's' }
    );
  }
]);
export const FXN: any = V('f');
NF_('n_lin', '1111222333', [
  (l?: any) => {
    const a: any = nz(-9, 9),
      x: any = R(2, 9);
    return Math.abs(a) < 2
      ? F.n_lin[0](l)
      : num(
          `${FXN} est la fonction linéaire définie par ${FXN}(${XV}) = ${mono(a, 1, true)}. Calculer ${FXN}(${x}).`,
          a * x,
          `${FXN}(${x}) = ${nf(a)} × ${x} = ${nf(a * x)}`
        );
  },
  (l?: any) => {
    const a: any = R(2, 9),
      b: any = R(1, 9),
      g: any = `${FXN}(${XV}) = ${a}${XV}`;
    return qcm(
      'Laquelle de ces fonctions est linéaire ?',
      g,
      [`${FXN}(${XV}) = ${a}${XV} + ${b}`, `${FXN}(${XV}) = ${a}${XV}<sup>2</sup>`, `${FXN}(${XV}) = ${b + 1} − ${XV}`],
      `Une fonction linéaire s'écrit ${FXN}(${XV}) = a${XV}.`
    );
  },
  (l?: any) => {
    const a: any = R(2, 9),
      x: any = R(2, 9);
    return num(
      `${FXN} est la fonction linéaire définie par ${FXN}(${XV}) = ${a}${XV}. Quel est l'antécédent de ${a * x} ?`,
      x,
      `${a}${XV} = ${a * x}<br>${XV} = ${FR(a * x, a)} = ${x}`
    );
  },
  (l?: any) => {
    const a: any = R(2, 5);
    return qcm(
      `Quelle est l'allure de la représentation graphique de la fonction ${FXN}(${XV}) = ${a}${XV} ?`,
      "une droite qui passe par l'origine",
      ["une droite qui ne passe pas par l'origine", 'une courbe', 'une droite horizontale'],
      `${FXN}(0) = ${a} × 0 = 0 : la droite passe par l'origine.`
    );
  },
  (l?: any) => {
    const a: any = nz(-6, 6),
      x: any = R(2, 6);
    return Math.abs(a) < 2
      ? F.n_lin[4](l)
      : num(`${FXN} est une fonction linéaire et ${FXN}(${x}) = ${nf(a * x)}. Quel est son coefficient ?`, a, `${FR(nf(a * x), x)} = ${nf(a)}`);
  },
  (l?: any) => {
    const a: any = R(2, 6),
      x: any = [1, 2, R(4, 6), 10],
      i: any = R(1, 3);
    return M(
      `Compléter le tableau de la fonction ${FXN}(${XV}) = ${a}${XV}.`,
      (f?: any) =>
        tab([
          [XV, ...x.map(String)],
          [`${FXN}(${XV})`, ...x.map((v?: any, k?: any) => (k === 0 ? String(a) : f(a * v, { w: 3 })))]
        ]),
      `On multiplie chaque nombre par ${a}.`
    );
  },
  (l?: any) => {
    const a: any = pick([1, 2, 3]),
      x: any = R(1, a === 3 ? 2 : 3);
    return num('La droite représente une fonction linéaire. Quel est son coefficient ?', a, `La droite passe par le point de coordonnées (1 ; ${a}).`, {
      fig: repere({
        x0: 0,
        x1: 5,
        y0: 0,
        y1: 7,
        u: 24,
        xn: 'x',
        yn: 'y',
        lines: [
          {
            p: [
              [0, 0],
              [a === 1 ? 5 : a === 2 ? 3 : 2, a === 1 ? 5 : 6]
            ]
          }
        ]
      }).html
    });
  },
  (l?: any) => {
    const p: any = pick([5, 10, 20, 25, 30]),
      h: any = alea() < 0.5,
      k: any = rnd(1 + (h ? p : -p) / 100, 2);
    return qcm(
      `Un prix ${h ? 'augmente' : 'baisse'} de ${p} %. Quelle fonction donne le nouveau prix en fonction de l'ancien prix ${XV} ?`,
      `${FXN}(${XV}) = ${nf(k)}${XV}`,
      [`${FXN}(${XV}) = ${nf(p / 100)}${XV}`, `${FXN}(${XV}) = ${XV} ${h ? '+' : '−'} ${p}`, `${FXN}(${XV}) = ${nf(rnd(2 - k, 2))}${XV}`],
      `1 ${h ? '+' : '−'} ${FR(p, 100)} = ${nf(k)}`
    );
  },
  (l?: any) => {
    const p: any = pick([1.5, 2.5, 3.2, 4.5]),
      q: any = pick([2, 4, 6, 10]);
    return M(
      `Des pommes coûtent ${nf(p)} € le kilogramme. ${FXN}(${XV}) est le prix de ${XV} kg. Compléter.`,
      (f?: any) => row(`${FXN}(${XV}) = ${f(p)}${XV}`, `${FXN}(${q}) = ${f(rnd(p * q, 2))}`),
      `${nf(p)} × ${q} = ${nf(p * q)} €`
    );
  },
  (l?: any) => {
    const a: any = R(2, 6),
      b: any = R(2, 5),
      c: any = b + R(1, 4),
      v: any = alea() < 0.5,
      y: any = v ? a * c : a * c + 1;
    return qcm(
      `Une fonction ${FXN} vérifie ${FXN}(${b}) = ${a * b} et ${FXN}(${c}) = ${y}. Peut-elle être linéaire ?`,
      v ? 'oui' : 'non',
      ['oui', 'non'],
      `${FR(a * b, b)} = ${a} et ${FR(y, c)} ${v ? '=' : '≠'} ${a}`
    );
  }
]);
NF_('n_agr', '1111222333', [
  (l?: any) => {
    const k: any = R(2, 5),
      a: any = R(2, 12);
    return num(
      `On agrandit une figure avec le coefficient ${k}. Un côté mesure ${a} cm. Combien mesure-t-il sur la figure agrandie ?`,
      a * k,
      `${a} × ${k} = ${a * k} cm`,
      { unit: 'cm' }
    );
  },
  (l?: any) => {
    const k: any = pick([0.5, 0.25, 0.1, 0.2]),
      a: any = 20 * R(1, 6);
    return num(
      `On réduit une figure avec le coefficient ${nf(k)}. Un côté mesure ${a} cm. Combien mesure-t-il sur la figure réduite ?`,
      rnd(a * k, 2),
      `${a} × ${nf(k)} = ${nf(a * k)} cm`,
      { unit: 'cm' }
    );
  },
  (l?: any) => {
    const a: any = R(2, 9),
      k: any = pick([2, 3, 4, 1.5, 2.5]);
    return num(`Un côté de ${a} cm devient un côté de ${nf(a * k)} cm. Quel est le coefficient d'agrandissement ?`, k, `${FR(nf(a * k), a)} = ${nf(k)}`);
  },
  (l?: any) => {
    const a: any = R(25, 85);
    return num(
      `On agrandit un triangle avec le coefficient ${R(2, 4)}. Un de ses angles mesure ${a}°. Combien mesure cet angle après l'agrandissement ?`,
      a,
      'Un agrandissement conserve les angles.',
      { unit: '°' }
    );
  },
  (l?: any) => {
    const k: any = R(2, 5),
      A: any = R(3, 12);
    return num(
      `On agrandit une figure avec le coefficient ${k}. Son aire était de ${A} cm². Quelle est la nouvelle aire ?`,
      A * k * k,
      `Les aires sont multipliées par ${k}<sup>2</sup> = ${k * k}.<br>${A} × ${k * k} = ${A * k * k} cm²`,
      { unit: 'cm²' }
    );
  },
  (l?: any) => {
    const k: any = R(2, 4),
      A: any = R(2, 9);
    return num(
      `On agrandit un solide avec le coefficient ${k}. Son volume était de ${A} cm³. Quel est le nouveau volume ?`,
      A * k ** 3,
      `Les volumes sont multipliés par ${k}<sup>3</sup> = ${k ** 3}.<br>${A} × ${k ** 3} = ${A * k ** 3} cm³`,
      { unit: 'cm³' }
    );
  },
  (l?: any) => {
    const k: any = R(2, 6);
    return match(
      `On agrandit un solide avec le coefficient ${k}. Associer chaque grandeur au nombre qui la multiplie.`,
      [
        ['les longueurs', String(k)],
        ['les aires', String(k * k)],
        ['les volumes', nf(k ** 3)]
      ],
      `Longueurs : ${k}<br>Aires : ${k}<sup>2</sup> = ${k * k}<br>Volumes : ${k}<sup>3</sup> = ${nf(k ** 3)}`
    );
  },
  (l?: any) => {
    const e: any = pick([
        [100, 1],
        [200, 2],
        [50, 0.5],
        [500, 5]
      ]),
      c: any = R(3, 15);
    return num(
      `Sur un plan à l'échelle ${FR(1, e[0])}, un mur mesure ${c} cm. Quelle est sa longueur réelle, en mètres ?`,
      rnd(c * e[1], 2),
      `${c} × ${e[0]} = ${nf(c * e[0])} cm = ${nf(c * e[1])} m`,
      { unit: 'm' }
    );
  },
  (l?: any) => {
    const k: any = pick([2, 3, 4]),
      p: any = R(2, 6);
    return num(
      `Une affiche demande ${p} mL d'encre. On l'agrandit avec le coefficient ${k}. Quelle quantité d'encre faut-il pour la nouvelle affiche ?`,
      p * k * k,
      `L'encre recouvre une aire : on multiplie par ${k}<sup>2</sup> = ${k * k}.<br>${p} × ${k * k} = ${p * k * k} mL`,
      { unit: 'mL' }
    );
  },
  (l?: any) => {
    const k: any = pick([2, 3]),
      v: any = pick([10, 20, 30, 50]),
      p: any = pr();
    return qcm(
      `Une bouteille contient ${v} cL. ${p} affirme qu'une bouteille de même forme, ${k} fois plus haute, contient ${v * k} cL. Que faut-il répondre ?`,
      `C'est faux : elle contient ${nf(v * k ** 3)} cL.`,
      ["C'est juste.", `C'est faux : elle contient ${nf(v * k * k)} cL.`],
      `Un volume est multiplié par ${k}<sup>3</sup> = ${k ** 3}.`
    );
  }
]);
NF_('n_deux', '1111222333', [
  (l?: any) => {
    const [a, n, b, m]: any = pick([
      ['une pièce', 2, 'un dé à six faces', 6],
      ['une pièce', 2, 'un dé à quatre faces', 4],
      ['un dé à six faces', 6, 'un dé à quatre faces', 4],
      ['un dé à six faces', 6, 'un dé à dix faces', 10],
      ['une pièce', 2, 'un dé à dix faces', 10]
    ]);
    return num(
      `On lance ${a}, puis ${b}. Combien de résultats différents sont possibles ?`,
      n * m,
      `${n} résultats pour le premier lancer, ${m} pour le second : ${n} × ${m} = ${n * m}`
    );
  },
  (l?: any) => {
    const a: any = R(2, 5),
      b: any = R(2, 6);
    return num(
      `On choisit au hasard un dessert parmi ${a}, puis une boisson parmi ${b}. Combien de choix différents sont possibles ?`,
      a * b,
      `${a} × ${b} = ${a * b}`
    );
  },
  (l?: any) => {
    const [n, d]: any = pick([
      [1, 4],
      [2, 5],
      [3, 8],
      [1, 6],
      [3, 10],
      [5, 12]
    ]);
    return frac(
      `La probabilité d'un événement est ${FR(n, d)}. Quelle est la probabilité de l'événement contraire ?`,
      d - n,
      d,
      `1 − ${FR(n, d)} = ${FR(d - n, d)}`
    );
  },
  (l?: any) => {
    const p: any = R(5, 95) / 100;
    return num(`La probabilité de pluie demain est ${nf(p)}. Quelle est la probabilité qu'il ne pleuve pas ?`, rnd(1 - p, 2), `1 − ${nf(p)} = ${nf(1 - p)}`);
  },
  (l?: any) => {
    const [t, k, e]: any = pick([
      ['deux fois pile', 1, '(pile ; pile)'],
      ['une fois pile et une fois face', 2, '(pile ; face) et (face ; pile)'],
      ['au moins une fois pile', 3, 'tous les résultats sauf (face ; face)']
    ]);
    return frac(
      `On lance deux fois une pièce équilibrée. Quelle est la probabilité d'obtenir ${t} ?`,
      k,
      4,
      `4 résultats possibles.<br>Résultats favorables : ${e}<br>Probabilité : ${FR(k, 4)}`
    );
  },
  (l?: any) => {
    const a: any = R(1, 4),
      b: any = R(2, 5),
      c: any = R(1, 3),
      d: any = R(2, 4),
      n: any = a + b,
      m: any = c + d;
    return M(
      `Un premier sac contient ${a} ${a > 1 ? 'boules rouges' : 'boule rouge'} et ${b} boules bleues. Un second sac contient ${c} ${c > 1 ? 'boules rouges' : 'boule rouge'} et ${d} boules bleues. On tire une boule dans chaque sac. Compléter pour obtenir deux boules rouges.`,
      (f?: any) =>
        row(
          `tirages possibles : ${n} × ${m} = ${f(n * m)}`,
          `tirages favorables : ${a} × ${c} = ${f(a * c)}`,
          `probabilité : ${FR(f(a * c, { w: 3 }), f(n * m, { w: 3 }))}`
        ),
      `Chaque boule du premier sac peut être suivie de chaque boule du second : ${n} × ${m} = ${n * m} tirages possibles.<br>Chaque boule rouge du premier sac peut être suivie de chaque boule rouge du second : ${a} × ${c} = ${a * c} ${a * c > 1 ? 'tirages favorables' : 'tirage favorable'}.`
    );
  },
  (l?: any) => {
    const s: any = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
      k: any = 6 - Math.abs(s - 7);
    return frac(
      `On lance deux dés équilibrés à six faces. Quelle est la probabilité que la somme soit égale à ${s} ?`,
      k,
      36,
      `6 × 6 = 36 résultats possibles.<br>${k} ${k > 1 ? 'résultats donnent' : 'résultat donne'} la somme ${s}.`
    );
  },
  (l?: any) => {
    const s: any = pick([2, 3, 4, 5, 6, 7, 8]),
      k: any = 4 - Math.abs(s - 5);
    return frac(
      `On lance deux dés équilibrés à quatre faces, numérotées de 1 à 4. Quelle est la probabilité que la somme soit égale à ${s} ?`,
      k,
      16,
      `4 × 4 = 16 résultats possibles.<br>${k} ${k > 1 ? 'résultats donnent' : 'résultat donne'} la somme ${s}.`
    );
  },
  (l?: any) => {
    const n: any = pick([3, 4, 5, 6]);
    return M(
      `Un cadenas a un code de deux chiffres. Chaque chiffre va de 1 à ${n}. On compose un code au hasard. Compléter.`,
      (f?: any) =>
        row(`codes possibles : ${f(n * n)}`, `codes avec deux chiffres identiques : ${f(n)}`, `codes avec deux chiffres différents : ${f(n * n - n)}`),
      `${n} × ${n} = ${n * n} codes possibles<br>Chiffres identiques : 11, 22… jusqu'à ${n}${n}, soit ${n} codes<br>${n * n} − ${n} = ${n * n - n}`
    );
  },
  (l?: any) => {
    const p: any = pr(),
      t: any = pick([2, 3, 4, 5, 6, 8, 9, 10, 11, 12]),
      k: any = 6 - Math.abs(t - 7);
    return qcm(
      `${p} lance deux dés équilibrés à six faces et affirme : « La somme ${t} est aussi probable que la somme 7. » Que faut-il répondre ?`,
      "C'est faux : la somme 7 est plus probable.",
      ["C'est juste.", `C'est faux : la somme ${t} est plus probable.`],
      `Sur 36 résultats, 6 donnent la somme 7 et ${k} ${k > 1 ? 'donnent' : 'donne'} la somme ${t}.`
    );
  }
]);

/* ---------- Cours ---------- */
Object.assign(C, {
  n_diveucl: {
    r: [
      'Dans une division euclidienne, le nombre divisé est égal à {{diviseur × quotient + reste}}.',
      'Le reste est toujours {{plus petit que le diviseur}}.',
      'Quand le reste est {{égal à zéro}}, le nombre est un multiple du diviseur.'
    ],
    ex: ['Diviser 47 par 6.', '6 × 7 = 42', '47 − 42 = 5', '47 = 6 × 7 + 5']
  },
  n_cercle: {
    r: [
      "Tous les points d'un cercle sont {{à la même distance}} du centre. Cette distance est le rayon.",
      'Le diamètre est {{le double du rayon}}.',
      "La longueur d'un cercle est égale à {{π × diamètre}}, avec π ≈ 3,14."
    ],
    ex: ["Calculer la longueur d'un cercle de rayon 5 cm.", 'Diamètre : 2 × 5 = 10 cm', '3,14 × 10 = 31,4', 'Longueur ≈ 31,4 cm']
  },
  n_symaxe: {
    r: [
      'Deux figures sont symétriques par rapport à une droite si elles se superposent {{en pliant le long}} de cette droite.',
      "L'axe de symétrie coupe le segment qui relie un point à son symétrique {{en son milieu}} et à angle droit.",
      'La symétrie axiale conserve {{les longueurs et les angles}}.'
    ],
    ex: ['A est à 3 cm de la droite (d). B est son symétrique. Calculer AB.', "B est à 3 cm de la droite (d), de l'autre côté.", '3 + 3 = 6', 'AB = 6 cm']
  },
  n_hasard: {
    r: [
      'Une probabilité est un nombre compris {{entre 0 et 1}}.',
      `Quand toutes les issues ont la même chance, la probabilité est ${FR('nombre de cas favorables', 'nombre de cas possibles')}, c'est-à-dire {{les cas favorables sur le total}}.`,
      'Un événement impossible a pour probabilité 0. Un événement certain a {{pour probabilité 1}}.'
    ],
    ex: [
      'Un sac contient 2 jetons rouges et 6 jetons bleus. Calculer la probabilité de tirer un rouge.',
      '2 + 6 = 8 jetons',
      `2 jetons rouges sur 8 : ${FR(2, 8)}`,
      `${FR(2, 8)} = ${FR(1, 4)}, soit une chance sur quatre`
    ]
  },
  n_parall: {
    r: [
      "Deux angles {{alternes internes}} sont entre les deux droites, de part et d'autre de la sécante.",
      'Deux angles {{correspondants}} ont la même position par rapport à chaque droite.',
      'Si les droites sont parallèles, ces angles {{sont égaux}}. Si ces angles sont égaux, les droites {{sont parallèles}}.'
    ],
    ex: [
      'Les droites sont parallèles. Un angle mesure 65°. Calculer son angle alterne interne.',
      'Les droites sont parallèles.',
      'Les angles alternes internes sont donc égaux.',
      "L'angle cherché mesure 65°."
    ]
  },
  n_parallelo: {
    r: [
      'Un parallélogramme a ses côtés opposés parallèles et {{de même longueur}}.',
      'Ses diagonales se coupent {{en leur milieu}}, et ses angles opposés sont égaux.',
      'Son aire est égale à {{base × hauteur}}. La hauteur est perpendiculaire à la base.'
    ],
    ex: ['Un parallélogramme a une base de 8 cm et une hauteur de 5 cm. Calculer son aire.', 'Aire = base × hauteur', '8 × 5 = 40', 'Aire = 40 cm²']
  },
  n_fracmul: {
    r: [
      'Pour multiplier deux fractions, on multiplie {{les numérateurs entre eux}} et les dénominateurs entre eux.',
      `L'inverse de ${FR('a', 'b')} est ${FR('b', 'a')} : leur produit {{est égal à 1}}.`,
      "Diviser par une fraction, c'est {{multiplier par son inverse}}."
    ],
    ex: [
      `Diviser ${FR(2, 3)} par ${FR(5, 7)}.`,
      `L'inverse de ${FR(5, 7)} est ${FR(7, 5)}.`,
      `${FR(2, 3)} × ${FR(7, 5)} = ${FR('2 × 7', '3 × 5')}`,
      `${FR(14, 15)}`
    ]
  },
  n_pyram: {
    r: [
      "Une pyramide a une base qui est {{un polygone}} et des faces latérales triangulaires. La base d'un cône est un disque.",
      `Le volume d'une pyramide ou d'un cône est ${FR('aire de la base × hauteur', 3)}.`,
      "C'est {{le tiers}} du volume du prisme ou du cylindre de même base et de même hauteur."
    ],
    ex: ["Une pyramide a une base d'aire 12 cm² et une hauteur de 5 cm. Calculer son volume.", '12 × 5 = 60', `${FR(60, 3)} = 20`, 'Volume = 20 cm³']
  },
  n_ratio: {
    r: [
      "Partager selon le ratio 2 : 3, c'est donner {{2 parts à l'un}} et 3 parts à l'autre.",
      "On calcule d'abord {{le nombre total de parts}}, puis la valeur d'une part.",
      'Un ratio ne change pas quand on multiplie {{les deux nombres}} par un même nombre.'
    ],
    ex: ['Partager 40 € selon le ratio 3 : 5.', '3 + 5 = 8 parts', `${FR(40, 8)} = 5 € pour une part`, '3 × 5 = 15 € et 5 × 5 = 25 €']
  },
  n_premiers: {
    r: [
      "Un nombre premier a {{exactement deux diviseurs}} : 1 et lui-même. Le nombre 1 n'est pas premier.",
      "Tout nombre entier plus grand que 1 s'écrit comme {{un produit de nombres premiers}}.",
      'Pour rendre une fraction irréductible, on simplifie par {{tous les facteurs communs}}.'
    ],
    ex: [`Rendre irréductible ${FR(60, 84)}.`, '60 = 2 × 2 × 3 × 5', '84 = 2 × 2 × 3 × 7', `On simplifie par 2 × 2 × 3 = 12 : ${FR(5, 7)}`]
  },
  n_dbl: {
    r: [
      'Double distributivité : (a + b)(c + d) = {{ac + ad + bc + bd}}.',
      'Identité remarquable : (a + b)(a − b) = {{a<sup>2</sup> − b<sup>2</sup>}}.',
      'On termine en réduisant {{les termes en}} ' + XV + '.'
    ],
    ex: [`Développer (${XV} + 3)(${XV} + 5).`, `${XV}<sup>2</sup> + 5${XV} + 3${XV} + 15`, `5${XV} + 3${XV} = 8${XV}`, `${XV}<sup>2</sup> + 8${XV} + 15`]
  },
  n_nul: {
    r: [
      'Un produit est nul quand {{au moins un des facteurs}} est nul.',
      'Pour résoudre une équation produit nul, on résout {{une équation par facteur}}.',
      `L'équation ${XV}<sup>2</sup> = a, avec a positif, a deux solutions {{opposées}}.`
    ],
    ex: [`Résoudre (${XV} − 4)(${XV} + 2) = 0.`, `${XV} − 4 = 0 ou ${XV} + 2 = 0`, `${XV} = 4 ou ${XV} = −2`, 'Les solutions sont −2 et 4.']
  },
  n_lin: {
    r: [
      `Une fonction linéaire s'écrit {{${FXN}(${XV}) = a${XV}}}. Le nombre a est son coefficient.`,
      'Elle traduit une situation de {{proportionnalité}}.',
      "Sa représentation graphique est une droite qui passe {{par l'origine du repère}}."
    ],
    ex: [`${FXN} est linéaire et ${FXN}(4) = 12. Calculer ${FXN}(7).`, `Coefficient : ${FR(12, 4)} = 3`, `${FXN}(${XV}) = 3${XV}`, `${FXN}(7) = 3 × 7 = 21`]
  },
  n_agr: {
    r: [
      'Un agrandissement ou une réduction de coefficient k multiplie {{toutes les longueurs}} par k et conserve les angles.',
      'Les aires sont multipliées {{par k<sup>2</sup>}}.',
      'Les volumes sont multipliés {{par k<sup>3</sup>}}.'
    ],
    ex: [
      'Un cube de volume 5 cm³ est agrandi avec le coefficient 2. Calculer son nouveau volume.',
      '2<sup>3</sup> = 8',
      '5 × 8 = 40',
      'Nouveau volume : 40 cm³'
    ]
  },
  n_deux: {
    r: [
      'Pour une expérience à deux épreuves, on compte les résultats avec {{un arbre ou un tableau}}.',
      'Quand tous les résultats ont la même chance, on compte {{les résultats favorables}}, puis on divise par le nombre total de résultats.',
      "La probabilité de l'événement contraire est égale à {{1 moins la probabilité}} de l'événement."
    ],
    ex: [
      "On lance deux fois une pièce. Calculer la probabilité d'obtenir deux fois pile.",
      'Résultats possibles : PP, PF, FP et FF, soit 4 résultats',
      'Résultat favorable : PP, soit 1 résultat',
      `Probabilité : ${FR(1, 4)}`
    ]
  }
});

/* ---------- Pas à pas, vrai ou faux, à relier, méthode ---------- */
(() => {
  const s: any = (l?: any, q?: any, a?: any, h?: any) => ({ l, q, a, h }),
    x: any = XV;
  Object.assign(NO, {
    n_diveucl: {
      p: () => {
        const b: any = R(4, 9),
          q: any = R(4, 9),
          r: any = R(1, b - 1),
          a: any = b * q + r;
        return [
          `Effectuer la division euclidienne de ${a} par ${b}.`,
          [
            s(
              `[[${b}]] × § est juste en dessous de [[${a}]]`,
              `Combien de fois ${b} dans ${a} ?`,
              q,
              `${b} × ${q} = ${b * q} et ${b} × ${q + 1} = ${b * q + b}`
            ),
            s(`[[${b}]] × [[${q}]] = §`, 'Combien a-t-on déjà partagé ?', b * q, 'On multiplie le diviseur par le quotient.'),
            s(`[[${a}]] − [[${b * q}]] = §`, 'Que reste-t-il ?', r, 'On soustrait ce qui est déjà partagé.'),
            s(`${r} § ${b}`, 'Comparer le reste et le diviseur.', ['est plus petit que', 'est plus grand que'], 'Sinon, on pourrait encore partager.')
          ]
        ];
      },
      v: ['Le reste est toujours plus petit que le diviseur.', '30 est un multiple de 6.', '25 = 4 × 6 + 1'],
      f: [
        ['Dans une division par 5, le reste peut être 6.', 'Le reste est plus petit que 5.'],
        ['17 = 5 × 2 + 7 est la division euclidienne de 17 par 5.', '7 est plus grand que 5 : 17 = 5 × 3 + 2'],
        ['Un reste égal à 0 est impossible.', 'Le reste est 0 quand le partage tombe juste.']
      ],
      r: [
        ['diviseur', 'nombre par lequel on divise'],
        ['quotient', 'nombre de parts complètes'],
        ['reste', "ce que l'on ne peut plus partager"],
        ['multiple', 'nombre dont la division tombe juste']
      ],
      o: [
        'Chercher combien de fois le diviseur est contenu dans le nombre',
        'Multiplier le quotient par le diviseur',
        'Soustraire pour trouver le reste',
        'Vérifier que le reste est plus petit que le diviseur'
      ]
    },
    n_cercle: {
      p: () => {
        const r: any = R(2, 9);
        return [
          `Calculer la longueur d'un cercle de rayon ${r} cm.${PIT}`,
          [
            s(`2 × [[${r}]] = § cm`, 'Quel est le diamètre ?', 2 * r, 'Le diamètre est le double du rayon.'),
            s(`Longueur = π × §`, 'Par quoi multiplie-t-on π ?', ['le diamètre', 'le rayon', "l'aire"], 'Le tour vaut un peu plus de 3 diamètres.'),
            s(`3,14 × [[${2 * r}]] = § cm`, 'Quelle est la longueur du cercle ?', rnd(2 * r * PI, 2), 'On remplace π par 3,14.')
          ]
        ];
      },
      v: [
        'Le diamètre est le double du rayon.',
        "La longueur d'un cercle est un peu plus de 3 fois son diamètre.",
        "Tous les rayons d'un cercle ont la même longueur."
      ],
      f: [
        ['Le rayon est plus grand que le diamètre.', 'Le rayon est la moitié du diamètre.'],
        ["La longueur d'un cercle de rayon 5 cm est π × 5.", 'On utilise le diamètre : π × 10.'],
        ['Le nombre π est exactement égal à 3,14.', '3,14 est une valeur approchée de π.']
      ],
      r: [
        ['rayon', 'du centre à un point du cercle'],
        ['diamètre', "d'un point à l'autre en passant par le centre"],
        ['corde', 'segment entre deux points du cercle'],
        ['disque', 'cercle et tout son intérieur']
      ],
      o: ['Repérer le rayon ou le diamètre', 'Calculer le diamètre si besoin', 'Multiplier le diamètre par 3,14', "Écrire le résultat avec l'unité de longueur"]
    },
    n_symaxe: {
      p: () => {
        const d: any = R(2, 6);
        return [
          `Placer le symétrique B du point A par rapport à la droite (d).${symFig(d, 3)}`,
          [
            s(
              'On trace, à partir de A, une droite § à (d)',
              'Quelle est la direction du tracé ?',
              ['perpendiculaire', 'parallèle'],
              'On va vers la droite (d) par le chemin le plus court.'
            ),
            s('De A à (d), on compte § carreaux', 'Quelle est la distance de A à la droite (d) ?', d, "Compter les carreaux à l'horizontale."),
            s(
              `De l'autre côté de (d), on compte encore [[§]] carreaux`,
              'À quelle distance de (d) place-t-on B ?',
              d,
              'La distance est la même des deux côtés.'
            ),
            s(`AB = [[${d}]] + [[${d}]] = § carreaux`, 'Quelle est la distance entre A et B ?', 2 * d, 'La droite (d) passe par le milieu de [AB].')
          ]
        ];
      },
      v: ['Un carré a 4 axes de symétrie.', 'La symétrie axiale conserve les longueurs.', "Un point placé sur l'axe est son propre symétrique."],
      f: [
        ['Un rectangle a toujours 4 axes de symétrie.', 'Un rectangle non carré en a 2. Ses diagonales ne sont pas des axes.'],
        ["Le symétrique d'une figure est plus petit.", 'Les longueurs sont conservées.'],
        ['Un parallélogramme quelconque a un axe de symétrie.', 'Aucun pliage ne superpose ses deux moitiés.']
      ],
      r: [
        ['carré', '4 axes'],
        ['rectangle', '2 axes'],
        ['triangle équilatéral', '3 axes'],
        ['triangle isocèle', '1 axe']
      ],
      o: [
        "Tracer la perpendiculaire à l'axe qui passe par le point",
        "Mesurer la distance du point à l'axe",
        "Reporter cette distance de l'autre côté",
        'Nommer le point obtenu'
      ]
    },
    n_hasard: {
      p: () => {
        const a: any = R(1, 5),
          b: any = R(2, 6),
          n: any = a + b;
        return [
          `Un sac contient ${a} ${a > 1 ? 'jetons rouges' : 'jeton rouge'} et ${b} jetons bleus. Calculer la probabilité de tirer un jeton rouge.`,
          [
            s(`[[${a}]] + [[${b}]] = §`, 'Combien y a-t-il de cas possibles ?', n, 'On compte tous les jetons.'),
            s('Cas favorables : §', 'Combien de jetons conviennent ?', a, 'Ce sont les jetons rouges.'),
            s(`Probabilité : ${FR(`[[${a}]]`, '§')}`, 'Quel est le dénominateur ?', n, 'Le nombre total de jetons.')
          ]
        ];
      },
      v: [
        'Une probabilité est comprise entre 0 et 1.',
        'Un événement certain a pour probabilité 1.',
        'Obtenir pile avec une pièce équilibrée a pour probabilité 0,5.'
      ],
      f: [
        ['Une probabilité peut être égale à 1,2.', 'Une probabilité ne dépasse jamais 1.'],
        ['Après trois piles de suite, face est plus probable.', "La pièce n'a pas de mémoire."],
        ['Avec 1 jeton rouge et 3 bleus, la probabilité du rouge est un tiers.', `Il y a 4 jetons en tout : ${FR(1, 4)}`]
      ],
      r: [
        ['impossible', '0'],
        ['une chance sur deux', '50 %'],
        ['une chance sur quatre', '0,25'],
        ['certain', '1']
      ],
      o: ['Compter tous les cas possibles', 'Compter les cas favorables', 'Écrire la fraction', 'Simplifier la fraction si possible']
    },
    n_parall: {
      p: () => {
        const a: any = R(50, 70);
        return [
          `Les droites (d₁) et (d₂) sont parallèles. Calculer l'angle marqué « ? ».${parFig([opA('P', 2, a), opA('Q', 1, a, '?')])}`,
          [
            s(
              `L'angle de [[${a}°]] et l'angle aigu placé en bas, entre les droites, sont §`,
              'Quel est le nom de ces deux angles ?',
              ['alternes internes', 'correspondants'],
              "Ils sont entre les droites, de part et d'autre de la sécante."
            ),
            s('Les droites sont parallèles, donc cet angle aigu mesure §°', 'Combien mesure-t-il ?', a, 'Les angles alternes internes sont égaux.'),
            s(`180 − [[${a}]] = §°`, "Combien mesure l'angle cherché ?", 180 - a, 'Les deux angles du bas forment un angle plat.')
          ]
        ];
      },
      v: [
        'Des angles correspondants égaux prouvent que les droites sont parallèles.',
        'Des angles opposés par le sommet sont toujours égaux.',
        'Des angles alternes internes sont entre les deux droites.'
      ],
      f: [
        ['Des angles alternes internes sont toujours égaux.', 'Ils sont égaux seulement si les droites sont parallèles.'],
        ["Des angles correspondants sont du même côté d'une même droite.", 'Ils se trouvent à deux sommets différents.'],
        ['Deux droites perpendiculaires à une même droite se coupent.', 'Elles sont parallèles : les angles correspondants mesurent 90°.']
      ],
      r: [
        ['alternes internes', "entre les droites, de part et d'autre de la sécante"],
        ['correspondants', 'même position par rapport à chaque droite'],
        ['opposés par le sommet', 'face à face au même point'],
        ['supplémentaires', 'leur somme est 180°']
      ],
      o: ['Repérer les deux droites et la sécante', 'Nommer les deux angles', 'Vérifier que les droites sont parallèles', 'Conclure que les angles sont égaux']
    },
    n_parallelo: {
      p: () => {
        const a: any = R(6, 12),
          b: any = R(3, 5),
          h: any = b - 1;
        return [
          `Calculer le périmètre et l'aire du parallélogramme ABCD.${paraFig({ ab: a + ' cm', bc: b + ' cm', h: h + ' cm' })}`,
          [
            s('DC = § cm', 'Quelle est la longueur du côté opposé à [AB] ?', a, 'Les côtés opposés ont la même longueur.'),
            s(`Périmètre : 2 × ([[${a}]] + [[${b}]]) = § cm`, 'Quel est le périmètre ?', 2 * (a + b), 'On ajoute les deux côtés, puis on double.'),
            s(
              "Pour l'aire, on multiplie la base par §",
              'Quelle longueur utilise-t-on ?',
              ['la hauteur', 'le côté [BC]'],
              'Elle doit être perpendiculaire à la base.'
            ),
            s(`Aire : [[${a}]] × [[${h}]] = § cm²`, "Quelle est l'aire ?", a * h, 'base × hauteur')
          ]
        ];
      },
      v: [
        "Les diagonales d'un parallélogramme se coupent en leur milieu.",
        'Un rectangle est un parallélogramme.',
        "Les angles opposés d'un parallélogramme sont égaux."
      ],
      f: [
        ["L'aire d'un parallélogramme est le produit de deux côtés.", 'On multiplie la base par la hauteur.'],
        ['Un parallélogramme a toujours un angle droit.', "Avec un angle droit, c'est un rectangle."],
        ["Les diagonales d'un parallélogramme ont toujours la même longueur.", "C'est vrai seulement pour les rectangles."]
      ],
      r: [
        ['rectangle', 'diagonales de même longueur'],
        ['losange', 'diagonales perpendiculaires'],
        ['carré', 'diagonales perpendiculaires et de même longueur'],
        ['trapèze', 'seulement deux côtés parallèles']
      ],
      o: null
    },
    n_fracmul: {
      p: () => {
        const [a, b]: any = irr(),
          [c, d]: any = irr();
        return [
          `Diviser ${FR(a, b)} par ${FR(c, d)}.`,
          [
            s(`L'inverse de ${FR(`[[${c}]]`, `[[${d}]]`)} est ${FR('§', c)}`, "Quel est le numérateur de l'inverse ?", d, 'On échange le haut et le bas.'),
            s(`${FR(a, b)} § ${FR(d, c)}`, 'Par quelle opération remplace-t-on la division ?', ['×', '+', '−'], "On multiplie par l'inverse."),
            s(`Numérateur : [[${a}]] × [[${d}]] = §`, 'Quel est le numérateur du résultat ?', a * d, 'On multiplie les numérateurs.'),
            s(`Dénominateur : [[${b}]] × [[${c}]] = §`, 'Quel est le dénominateur du résultat ?', b * c, 'On multiplie les dénominateurs.')
          ]
        ];
      },
      v: [
        `L'inverse de 4 est ${FR(1, 4)}.`,
        `Prendre la moitié de ${FR(3, 5)}, c'est multiplier par ${FR(1, 2)}.`,
        'Pour multiplier deux fractions, un dénominateur commun est inutile.'
      ],
      f: [
        [`L'inverse de ${FR(2, 3)} est −${FR(2, 3)}.`, `C'est l'opposé. L'inverse est ${FR(3, 2)}.`],
        ['Multiplier par une fraction donne toujours un résultat plus grand.', `10 × ${FR(1, 2)} = 5`],
        [`${FR(1, 2)} × ${FR(1, 3)} = ${FR(2, 5)}`, `On multiplie en haut et en bas : ${FR(1, 6)}`]
      ],
      r: [
        [FR(2, 5), `inverse : ${FR(5, 2)}`],
        [FR(1, 7), 'inverse : 7'],
        ['0,5', 'inverse : 2'],
        ['10', 'inverse : 0,1']
      ],
      o: [
        "Écrire l'inverse de la fraction par laquelle on divise",
        'Remplacer la division par une multiplication',
        'Multiplier les numérateurs et les dénominateurs',
        'Simplifier le résultat'
      ]
    },
    n_pyram: {
      p: () => {
        const c: any = R(2, 9),
          h: any = 3 * R(2, 6);
        return [
          `Une pyramide a une base carrée de côté ${c} cm et une hauteur de ${h} cm. Calculer son volume.`,
          [
            s(`Aire de la base : [[${c}]] × [[${c}]] = § cm²`, "Quelle est l'aire de la base ?", c * c, 'La base est un carré.'),
            s(
              `[[${c * c}]] × [[${h}]] = §`,
              'Quel serait le volume du pavé droit de même base et de même hauteur ?',
              c * c * h,
              "On multiplie l'aire de la base par la hauteur."
            ),
            s(`${FR(`[[${nf(c * c * h)}]]`, 3)} = § cm³`, 'Quel est le volume de la pyramide ?', (c * c * h) / 3, 'La pyramide occupe le tiers du pavé droit.')
          ]
        ];
      },
      v: [
        "Le volume d'une pyramide est le tiers de celui du prisme de même base et de même hauteur.",
        "La base d'un cône est un disque.",
        'Une pyramide à base carrée a 5 faces.'
      ],
      f: [
        ["Le volume d'une pyramide est la moitié de celui du prisme.", "C'est le tiers."],
        ['Un cône a plusieurs faces planes.', 'Sa seule face plane est le disque de base.'],
        ["La hauteur d'une pyramide est toujours une arête.", 'Elle va du sommet à la base, perpendiculairement à la base.']
      ],
      r: [
        ['cône', 'un disque et un sommet'],
        ['pyramide', 'un polygone et un sommet'],
        ['cylindre', 'deux disques'],
        ['prisme droit', 'deux polygones superposables']
      ],
      o: ["Calculer l'aire de la base", 'Multiplier par la hauteur', 'Diviser par 3', "Écrire le résultat avec l'unité de volume"]
    },
    n_ratio: {
      p: () => {
        const [a, b]: any = rat(),
          k: any = R(3, 9),
          t: any = (a + b) * k;
        return [
          `Partager ${t} € selon le ratio ${a} : ${b}.`,
          [
            s(`[[${a}]] + [[${b}]] = § parts`, 'Combien y a-t-il de parts en tout ?', a + b, 'On ajoute les deux nombres du ratio.'),
            s(`${FR(`[[${t}]]`, `[[${a + b}]]`)} = § €`, 'Combien vaut une part ?', k, 'On partage la somme en parts égales.'),
            s(`[[${a}]] × [[${k}]] = § €`, 'Combien vaut la première part du partage ?', a * k, "On multiplie par la valeur d'une part."),
            s(`[[${b}]] × [[${k}]] = § €`, 'Combien vaut la seconde ?', b * k, "On multiplie par la valeur d'une part.")
          ]
        ];
      },
      v: ['Les ratios 2 : 3 et 4 : 6 sont égaux.', 'Dans le ratio 1 : 4, il y a 5 parts en tout.', 'Le ratio 1 : 1 correspond à un partage en deux moitiés.'],
      f: [
        ['Les ratios 2 : 3 et 3 : 2 sont égaux.', "L'ordre compte."],
        ['Dans le ratio 1 : 3, le premier reçoit un tiers du total.', `Il y a 4 parts : il reçoit ${FR(1, 4)}.`],
        ['Ajouter 1 aux deux nombres ne change pas un ratio.', '1 : 2 et 2 : 3 sont différents.']
      ],
      r: [
        ['2 : 3', '10 : 15'],
        ['1 : 4', '5 : 20'],
        ['3 : 1', '12 : 4'],
        ['5 : 2', '25 : 10']
      ],
      o: [
        'Ajouter les nombres du ratio',
        "Calculer la valeur d'une part",
        'Multiplier pour trouver chaque part du partage',
        'Vérifier que la somme redonne le total'
      ]
    },
    n_premiers: {
      p: () => {
        const p: any = pick([2, 3, 5]),
          q: any = pick([3, 5, 7]),
          n: any = 4 * p * q;
        return [
          `Décomposer ${n} en produit de facteurs premiers.`,
          [
            s(`[[${n}]] = 2 × §`, 'Quel est le nombre manquant ?', n / 2, `${n} est pair.`),
            s(`[[${n / 2}]] = 2 × §`, 'Quel est le nombre manquant ?', n / 4, `${n / 2} est encore pair.`),
            s(`[[${n / 4}]] = [[${Math.min(p, q)}]] × §`, 'Quel est le nombre manquant ?', Math.max(p, q), 'Penser aux tables.'),
            s(
              `${n} = 2 × 2 × ${Math.min(p, q)} × ${Math.max(p, q)} : tous ces facteurs sont §`,
              "Pourquoi peut-on s'arrêter ?",
              ['premiers', 'pairs', 'impairs'],
              'On ne peut plus les décomposer.'
            )
          ]
        ];
      },
      v: ['2 est un nombre premier.', '29 est un nombre premier.', "1 n'est pas un nombre premier."],
      f: [
        ['Tous les nombres impairs sont premiers.', '9 = 3 × 3'],
        ['51 est un nombre premier.', '51 = 3 × 17'],
        ['12 = 3 × 4 est une décomposition en facteurs premiers.', "4 n'est pas premier : 12 = 2 × 2 × 3"]
      ],
      r: [
        ['12', '2 × 2 × 3'],
        ['18', '2 × 3 × 3'],
        ['20', '2 × 2 × 5'],
        ['30', '2 × 3 × 5']
      ],
      o: [
        'Diviser par le plus petit nombre premier possible',
        'Recommencer avec le quotient obtenu',
        "S'arrêter quand le quotient vaut 1",
        'Écrire le produit de tous les diviseurs utilisés'
      ]
    },
    n_dbl: {
      p: () => {
        const a: any = R(2, 6),
          b: any = R(2, 6);
        return [
          `Développer et réduire ${pa(a)}${pa(b)}.`,
          [
            s(`[[${x}]] × [[${x}]] = §`, 'Quel est le premier produit ?', [`${x}<sup>2</sup>`, `2${x}`], 'Un nombre multiplié par lui-même'),
            s(`[[${x}]] × [[${b}]] = §${x}`, 'Quel est le deuxième produit ?', b, 'On garde la lettre.'),
            s(`[[${a}]] × [[${x}]] = §${x}`, 'Quel est le troisième produit ?', a, 'On garde la lettre.'),
            s(`[[${a}]] × [[${b}]] = §`, 'Quel est le quatrième produit ?', a * b, 'On multiplie les deux nombres.'),
            s(`[[${b}${x}]] + [[${a}${x}]] = §${x}`, 'Combien obtient-on en réduisant ?', a + b, 'On ajoute les termes semblables.')
          ]
        ];
      },
      v: [
        `(${x} + 1)(${x} + 2) = ${x}<sup>2</sup> + 3${x} + 2`,
        `(${x} + 5)(${x} − 5) = ${x}<sup>2</sup> − 25`,
        'Un produit de deux sommes de deux termes donne quatre produits.'
      ],
      f: [
        [`(${x} + 3)<sup>2</sup> = ${x}<sup>2</sup> + 9`, `Il manque 6${x}.`],
        [`(${x} + 2)(${x} + 4) = ${x}<sup>2</sup> + 8`, `Il manque 6${x}.`],
        [`${x}<sup>2</sup> − 9 = (${x} − 3)(${x} − 3)`, `${x}<sup>2</sup> − 9 = (${x} + 3)(${x} − 3)`]
      ],
      r: [
        [`(${x} + 1)(${x} + 4)`, `${x}<sup>2</sup> + 5${x} + 4`],
        [`(${x} + 2)(${x} + 2)`, `${x}<sup>2</sup> + 4${x} + 4`],
        [`(${x} + 2)(${x} − 2)`, `${x}<sup>2</sup> − 4`],
        [`(${x} − 1)(${x} + 4)`, `${x}<sup>2</sup> + 3${x} − 4`]
      ],
      o: [
        "Multiplier le premier terme par chaque terme de l'autre parenthèse",
        "Multiplier le second terme par chaque terme de l'autre parenthèse",
        'Ajouter les quatre produits',
        'Réduire les termes semblables'
      ]
    },
    n_nul: {
      p: () => {
        const a: any = R(2, 9),
          b: any = R(2, 9);
        return [
          `Résoudre l'équation ${pa(-a)}${pa(b)} = 0.`,
          [
            s('Un produit est nul quand § est nul', 'Quelle est la condition ?', ['au moins un facteur', 'chaque facteur'], "Il suffit d'un seul zéro."),
            s(`[[${x} − ${a}]] = 0 : ${x} = §`, 'Quelle est la première solution ?', a, `On ajoute ${a} des deux côtés.`),
            s(`[[${x} + ${b}]] = 0 : ${x} = §`, 'Quelle est la seconde solution ?', -b, `On enlève ${b} des deux côtés.`)
          ]
        ];
      },
      v: [`3 est une solution de (${x} − 3)(${x} + 1) = 0.`, `${x}<sup>2</sup> = 16 a deux solutions.`, 'Si a × b = 0, alors a = 0 ou b = 0.'],
      f: [
        [`(${x} − 2)(${x} − 5) = 0 a une seule solution.`, 'Elle en a deux : 2 et 5.'],
        [`${x}<sup>2</sup> = 9 a pour seule solution 3.`, '−3 est aussi une solution.'],
        [`Les solutions de (${x} + 4)(${x} − 1) = 0 sont 4 et −1.`, 'Ce sont −4 et 1.']
      ],
      r: [
        [`${x} − 7 = 0`, `${x} = 7`],
        [`${x} + 7 = 0`, `${x} = −7`],
        [`2${x} − 7 = 0`, `${x} = 3,5`],
        [`7${x} = 0`, `${x} = 0`]
      ],
      o: ["Vérifier que l'équation est un produit égal à 0", "Écrire que l'un des facteurs est nul", 'Résoudre les deux équations', 'Donner les deux solutions']
    },
    n_lin: {
      p: () => {
        const a: any = R(2, 9),
          u: any = R(2, 6),
          w: any = u + R(1, 5);
        return [
          `${FXN} est une fonction linéaire et ${FXN}(${u}) = ${a * u}. Calculer ${FXN}(${w}).`,
          [
            s(
              `Une fonction linéaire s'écrit ${FXN}(${x}) = §`,
              "Quelle est la forme d'une fonction linéaire ?",
              [`a${x}`, `a${x} + b`, `a${x}<sup>2</sup>`],
              'Elle traduit la proportionnalité.'
            ),
            s(`${FR(`[[${a * u}]]`, `[[${u}]]`)} = §`, 'Quel est le coefficient ?', a, "On divise l'image par le nombre de départ."),
            s(`${FXN}(${w}) = [[${a}]] × [[${w}]] = §`, "Quelle est l'image cherchée ?", a * w, 'On multiplie par le coefficient.')
          ]
        ];
      },
      v: [
        `${FXN}(${x}) = −2${x} est une fonction linéaire.`,
        "L'image de 0 par une fonction linéaire est 0.",
        'Une fonction linéaire traduit une situation de proportionnalité.'
      ],
      f: [
        [`${FXN}(${x}) = 3${x} + 1 est une fonction linéaire.`, "Elle est affine. L'image de 0 est 1."],
        ["La droite d'une fonction linéaire peut éviter l'origine.", "Elle passe toujours par l'origine."],
        [`Si ${FXN}(${x}) = 4${x}, l'antécédent de 8 est 32.`, `4${x} = 8 donne ${x} = 2.`]
      ],
      r: [
        ['augmenter de 20 %', `${FXN}(${x}) = 1,2${x}`],
        ['diminuer de 20 %', `${FXN}(${x}) = 0,8${x}`],
        ['doubler', `${FXN}(${x}) = 2${x}`],
        ['prendre la moitié', `${FXN}(${x}) = 0,5${x}`]
      ],
      o: ['Diviser une image par son antécédent', "Écrire l'expression de la fonction", `Remplacer ${x} par le nombre donné`, 'Effectuer la multiplication']
    },
    n_agr: {
      p: () => {
        const k: any = R(2, 4),
          a: any = R(2, 9),
          v: any = R(2, 9);
        return [
          `Une boîte a une arête de ${a} cm et un volume de ${v * 10} cm³. On l'agrandit avec le coefficient ${k}. Calculer la nouvelle arête et le nouveau volume.`,
          [
            s(`[[${a}]] × [[${k}]] = § cm`, 'Combien mesure la nouvelle arête ?', a * k, 'Une longueur est multipliée par le coefficient.'),
            s(
              'Un volume est multiplié par §',
              'Par quoi multiplie-t-on un volume ?',
              ['le cube du coefficient', 'le coefficient', 'le carré du coefficient'],
              'On agrandit dans trois directions.'
            ),
            s(`[[${k}]]<sup>3</sup> = §`, 'Combien vaut ce cube ?', k ** 3, `${k} × ${k} × ${k}`),
            s(`[[${v * 10}]] × [[${k ** 3}]] = § cm³`, 'Quel est le nouveau volume ?', v * 10 * k ** 3, "On multiplie l'ancien volume.")
          ]
        ];
      },
      v: [
        'Un agrandissement conserve les angles.',
        'Avec le coefficient 3, les aires sont multipliées par 9.',
        'Un coefficient plus petit que 1 donne une réduction.'
      ],
      f: [
        ["Doubler les dimensions double l'aire.", "L'aire est multipliée par 4."],
        ['Avec le coefficient 2, un angle de 30° devient un angle de 60°.', 'Les angles ne changent pas.'],
        ['Avec le coefficient 10, un volume est multiplié par 100.', '10<sup>3</sup> = 1 000']
      ],
      r: [
        ['longueur, coefficient 5', '× 5'],
        ['aire, coefficient 5', '× 25'],
        ['volume, coefficient 5', '× 125'],
        ['angle, coefficient 5', '× 1']
      ],
      o: [
        'Trouver le coefficient',
        'Repérer la grandeur : longueur, aire ou volume',
        'Calculer le coefficient, son carré ou son cube',
        'Multiplier la grandeur de départ'
      ]
    },
    n_deux: {
      p: () => {
        const a: any = R(1, 3),
          n: any = 4,
          c: any = R(1, 4),
          m: any = 5;
        return [
          `Un premier sac contient ${a} ${a > 1 ? 'boules rouges' : 'boule rouge'} sur ${n}, un second en contient ${c} sur ${m}. On tire une boule dans chaque sac. Calculer la probabilité d'obtenir deux boules rouges.`,
          [
            s(
              `[[${n}]] × [[${m}]] = § tirages possibles`,
              'Chaque boule du premier sac peut être suivie de chaque boule du second. Combien de tirages sont possibles ?',
              n * m,
              'Multiplier le nombre de boules du premier sac par celui du second.'
            ),
            s(
              `[[${a}]] × [[${c}]] = § ${a * c > 1 ? 'tirages favorables' : 'tirage favorable'}`,
              'Combien de tirages donnent deux boules rouges ?',
              a * c,
              'Chaque boule rouge du premier sac peut être suivie de chaque boule rouge du second.'
            ),
            s(`Probabilité : ${FR(`[[${a * c}]]`, '§')}`, 'Quel est le dénominateur de la probabilité ?', n * m, "C'est le nombre de tirages possibles.")
          ]
        ];
      },
      v: [
        'Avec deux pièces, il y a 4 résultats possibles.',
        'Un événement et son contraire ont des probabilités de somme 1.',
        'Avec deux dés, il y a 36 résultats possibles.'
      ],
      f: [
        ['Avec deux pièces, il y a 3 résultats de même probabilité.', '(pile ; face) et (face ; pile) sont deux résultats différents.'],
        ['Avec deux dés, toutes les sommes ont la même probabilité.', "7 s'obtient de 6 façons, 2 d'une seule façon."],
        ['Avec une pièce et un dé à six faces, il y a 8 résultats possibles.', 'Chaque côté de la pièce peut être suivi de 6 nombres : 2 × 6 = 12.']
      ],
      r: [
        ['deux fois pile', FR(1, 4)],
        ['au moins une fois pile', FR(3, 4)],
        ['une fois pile et une fois face', FR(1, 2)],
        ['deux fois 6 avec un dé', FR(1, 36)]
      ],
      o: [
        "Dessiner l'arbre ou le tableau des deux épreuves",
        'Compter tous les résultats possibles',
        'Compter les résultats favorables',
        'Écrire la fraction : résultats favorables sur résultats possibles'
      ]
    }
  });
})();
