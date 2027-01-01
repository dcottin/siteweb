/* Contenu migré depuis Maths en série (src/plus2.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { PLUS } from './plus';
import { U, V, R, num, FR, qcm, pick, nf, rnd, money, poly, P } from './content';
import { tab, some, M, row } from './figures';
import { sum, nz, moySerie } from './brevet';
/* ===== Formes ajoutées aux notions qui posaient deux fois la même question dans une leçon ===== */
export const PL2: any = (id?: any, ...f: any[]) => {
  PLUS[id] = [...(PLUS[id] || []), ...f];
};
export const B_: any = '<span style="text-decoration:overline">B</span>',
  A_: any = '<span style="text-decoration:overline">A</span>',
  AB: any = '<span class="vec">AB</span>',
  su: any = (n?: any, x: any = 'u') => U(x, n),
  xx: any = V('x'),
  ff: any = V('f');
PL2(
  'vitesse',
  (l?: any) => {
    const v: any = R(3, 13) * 10,
      t: any = R(2, 7);
    return num(
      `Un train parcourt ${v * t} km à la vitesse de ${v} km/h. Quelle est la durée du trajet ?`,
      t,
      `Durée = ${FR('distance', 'vitesse')}<br>Durée = ${FR(v * t, v)} = ${t} h`,
      { unit: 'h' }
    );
  },
  (l?: any) => {
    const v: any = R(4, 12) * 10,
      t: any = R(2, 6);
    return qcm(
      `Un bus parcourt ${v * t} km en ${t} h. Quel calcul donne sa vitesse moyenne ?`,
      FR(v * t, t),
      [`${v * t} × ${t}`, FR(t, v * t), `${v * t} − ${t}`],
      `Vitesse = ${FR('distance', 'durée')} = ${FR(v * t, t)} = ${v} km/h`
    );
  },
  (l?: any) => {
    const [m, h]: any = pick([
      [30, 0.5],
      [15, 0.25],
      [45, 0.75],
      [90, 1.5],
      [150, 2.5],
      [75, 1.25],
      [105, 1.75],
      [135, 2.25]
    ]);
    return num(`Pour calculer une vitesse en km/h, la durée doit être en heures. Convertir ${m} min en heures.`, h, `${FR(m, 60)} = ${nf(h)} h`, { unit: 'h' });
  },
  (l?: any) => {
    const a: any = R(5, 9) * 10,
      t: any = R(2, 4),
      t2_: any = t + 1,
      b: any = a + pick([-10, -5, 5, 10]);
    return qcm(
      `Le car A parcourt ${a * t} km en ${t} h. Le car B parcourt ${b * t2_} km en ${t2_} h. Quel car a la plus grande vitesse moyenne ?`,
      a > b ? 'Le car A' : 'Le car B',
      ['Le car A', 'Le car B'],
      `Car A : ${FR(a * t, t)} = ${a} km/h<br>Car B : ${FR(b * t2_, t2_)} = ${b} km/h`
    );
  }
);
PL2(
  'moy_pond',
  (l?: any) => {
    const e: any = [R(2, 6), R(2, 6), R(2, 6)],
      v: any = [10, 12, 15];
    return num(
      `Calculer l'effectif total de cette série.${tab([
        ['Note', ...v],
        ['Effectif', ...e]
      ])}`,
      sum(e),
      `${e.join(' + ')} = ${sum(e)}`
    );
  },
  (l?: any) => {
    const a: any = R(2, 5),
      b: any = a + R(1, 4);
    return qcm(
      `${a} élèves ont eu 8 et ${b} élèves ont eu 14. Quel calcul donne la moyenne ?`,
      FR(`${a} × 8 + ${b} × 14`, a + b),
      [FR('8 + 14', 2), FR(`${a} × 8 + ${b} × 14`, 2), FR('8 + 14', a + b)],
      `On multiplie chaque note par son effectif, puis on divise par l'effectif total : ${a} + ${b} = ${a + b}.`
    );
  },
  (l?: any) => {
    const a: any = R(1, 4),
      b: any = R(1, 4),
      x: any = R(6, 12),
      y: any = x + (a + b) * R(1, 2),
      m: any = rnd((a * x + b * y) / (a + b), 4);
    return num(
      `Une note de ${x} a pour coefficient ${a}. Une note de ${y} a pour coefficient ${b}. Calculer la moyenne.`,
      m,
      `${a} × ${x} + ${b} × ${y} = ${a * x + b * y}<br>${a} + ${b} = ${a + b}<br>${FR(a * x + b * y, a + b)} = ${nf(m)}`
    );
  }
);
PL2(
  'coef_mult',
  (l?: any) => {
    const t: any = pick([5, 8, 10, 12, 15, 20, 25, 30, 40]);
    return qcm(
      `Un prix baisse de ${t} %. Par combien est-il multiplié ?`,
      nf(1 - t / 100),
      [nf(1 + t / 100), nf(t / 100), nf(-t / 100)],
      `1 − ${FR(t, 100)} = ${nf(1 - t / 100)}`
    );
  },
  (l?: any) => {
    const t: any = pick([4, 5, 10, 15, 20, 30, 60]),
      u: any = alea() < 0.5;
    return qcm(
      `Un prix est multiplié par ${nf(1 + (u ? t : -t) / 100)}. Quelle est son évolution ?`,
      `Une ${u ? 'hausse' : 'baisse'} de ${t} %`,
      [`Une ${u ? 'baisse' : 'hausse'} de ${t} %`, `Une ${u ? 'hausse' : 'baisse'} de ${100 - t} %`, `Une ${u ? 'baisse' : 'hausse'} de ${100 - t} %`],
      u
        ? `${nf(1 + t / 100)} − 1 = ${nf(t / 100)}, donc le prix augmente de ${t} %.`
        : `1 − ${nf(1 - t / 100)} = ${nf(t / 100)}, donc le prix diminue de ${t} %.`
    );
  },
  (l?: any) => {
    const p: any = R(2, 20) * 20,
      t: any = pick([10, 20, 25, 30, 50]),
      k: any = 1 - t / 100;
    return num(
      `Un manteau coûte ${p} €. Son prix baisse de ${t} %. Calculer le nouveau prix.`,
      rnd(p * k, 2),
      `1 − ${FR(t, 100)} = ${nf(k)}<br>${p} × ${nf(k)} = ${money(p * k)} €`,
      { unit: '€' }
    );
  }
);
PL2(
  'evolution',
  (l?: any) => {
    const a: any = pick([40, 50, 80, 200]),
      t: any = pick([10, 20, 25, 50]),
      b: any = rnd(a * (1 + t / 100), 2);
    return qcm(
      `Un prix passe de ${a} € à ${money(b)} €. Quel calcul donne le taux d'évolution ?`,
      FR(`${money(b)} − ${a}`, a),
      [FR(`${money(b)} − ${a}`, money(b)), FR(`${a} − ${money(b)}`, a), FR(money(b), a)],
      `On divise l'écart par la valeur de départ : ${FR(`${money(b)} − ${a}`, a)} = ${nf(t / 100)}, soit ${t} %.`
    );
  },
  (l?: any) => {
    const a: any = R(2, 9) * 100,
      k: any = R(1, 9) * 10 * pick([1, -1]),
      b: any = a + k;
    return num(`Un club passe de ${a} à ${b} adhérents. Calculer la variation du nombre d'adhérents (négative pour une baisse).`, k, `${b} − ${a} = ${nf(k)}`);
  },
  (l?: any) => {
    const a: any = pick([50, 100, 200, 300, 400]),
      t: any = pick([10, 20, 30, 50]),
      u: any = alea() < 0.5,
      b: any = rnd(a * (1 + (u ? t : -t) / 100));
    return qcm(
      `Une bibliothèque avait ${a} abonnés. Elle en a maintenant ${b}. Quelle est l'évolution ?`,
      `${u ? '+' : '−'}${t} %`,
      [`${u ? '−' : '+'}${t} %`, `${u ? '+' : '−'}${Math.abs(b - a) === t ? t + 5 : Math.abs(b - a)} %`, `${u ? '+' : '−'}${t * 2} %`],
      `${FR(`${b} − ${a}`, a)} = ${nf((b - a) / a)}, soit ${nf(((b - a) / a) * 100)} %.`
    );
  },
  (l?: any) => {
    const a: any = pick([200, 300, 400, 500]),
      t: any = pick([5, 10, 15, 20]),
      b: any = pick([2, 3, 4]) * 1000,
      e: any = pick([5, 10, 15, 20].filter((x?: any) => x !== t));
    return qcm(
      `Le magasin A passe de ${a} à ${rnd((a * (100 + t)) / 100)} clients. Le magasin B passe de ${nf(b)} à ${nf(rnd((b * (100 + e)) / 100))} clients. Quel magasin a la plus forte hausse en pourcentage ?`,
      t > e ? 'Le magasin A' : 'Le magasin B',
      ['Le magasin A', 'Le magasin B'],
      `Magasin A : ${FR((a * t) / 100, a)} = ${nf(t / 100)}, soit ${t} %<br>Magasin B : ${FR(nf((b * e) / 100), nf(b))} = ${nf(e / 100)}, soit ${e} %`
    );
  }
);
PL2(
  'affine_coef',
  (l?: any) => {
    const a: any = nz(-6, 6),
      b: any = nz(-8, 8);
    return num(
      `On considère la fonction affine ${ff}(${xx}) = ${poly([a, b])}. Quelle est son ordonnée à l'origine ?`,
      b,
      `L'ordonnée à l'origine est ${ff}(0) = ${nf(b)}.`
    );
  },
  (l?: any) => {
    const a: any = nz(-5, 5),
      b: any = nz(-8, 8);
    return qcm(
      `Une fonction affine a pour coefficient directeur ${nf(a)} et pour ordonnée à l'origine ${nf(b)}. Quelle est son expression ?`,
      `${ff}(${xx}) = ${poly([a, b])}`,
      [`${ff}(${xx}) = ${poly([b, a])}`, `${ff}(${xx}) = ${poly([a, -b])}`, `${ff}(${xx}) = ${poly([-a, b])}`],
      `${ff}(${xx}) = ${V('a')}${xx} + ${V('b')}, avec ${V('a')} = ${nf(a)} et ${V('b')} = ${nf(b)}.`
    );
  },
  (l?: any) => {
    const a: any = nz(-5, 6),
      b: any = R(1, 9),
      x: any = R(1, 4);
    return num(
      `Une fonction affine vérifie ${ff}(0) = ${b} et ${ff}(${x}) = ${nf(a * x + b)}. Calculer son coefficient directeur.`,
      a,
      `${V('a')} = ${FR(`${nf(a * x + b)} − ${b}`, `${x} − 0`)} = ${FR(nf(a * x), x)} = ${nf(a)}`
    );
  },
  (l?: any) => {
    const p: any = R(2, 9),
      b: any = R(3, 15);
    return qcm(
      `Une salle de sport demande ${b} € d'inscription, puis ${p} € par séance. Que représente le coefficient directeur de la fonction affine associée ?`,
      `Le prix d'une séance : ${p} €`,
      [`Le prix de l'inscription : ${b} €`, `Le prix d'une séance avec l'inscription : ${p + b} €`],
      `${ff}(${xx}) = ${p}${xx} + ${b}. Le coefficient directeur est ${p}, le prix d'une séance.`
    );
  }
);
PL2(
  'b_recprop',
  (l?: any) => {
    const k: any = R(2, 9),
      x: any = some([2, 3, 4, 5, 6, 8], 3).sort((a?: any, b?: any) => a - b),
      v: any = alea() < 0.5,
      y: any = x.map((t?: any) => t * k);
    if (!v) y[2] += pick([1, 2, 3]);
    return qcm(
      `Ce tableau est-il un tableau de proportionnalité ?${tab([
        ['Quantité', ...x],
        ['Prix (€)', ...y]
      ])}`,
      v ? 'Oui' : 'Non',
      ['Oui', 'Non'],
      x
        .map((t?: any, i?: any) => {
          const q: any = rnd(y[i] / t, 2);
          return `${FR(y[i], t)} ${q * t === y[i] ? '=' : '≈'} ${nf(q)}`;
        })
        .join('<br>') + `<br>Les quotients ${v ? 'sont tous égaux' : 'ne sont pas tous égaux'}.`
    );
  },
  (l?: any) => {
    const k: any = R(2, 9),
      a: any = R(2, 6),
      b: any = a + R(1, 5);
    return num(
      `Ce tableau est un tableau de proportionnalité. Calculer le coefficient qui permet de passer de la première ligne à la deuxième.${tab([
        ['Masse (kg)', a, b],
        ['Prix (€)', a * k, b * k]
      ])}`,
      k,
      `${FR(a * k, a)} = ${k} et ${FR(b * k, b)} = ${k}`
    );
  }
);
PL2(
  'tva',
  (l?: any) => {
    const p: any = R(2, 30) * 10;
    return num(`Un article coûte ${p} € HT. Le taux de TVA est 20 %. Calculer le montant de la TVA.`, p / 5, `${FR(20, 100)} × ${p} = ${p / 5} €`, {
      unit: '€'
    });
  },
  (l?: any) => {
    const t: any = pick([20, 10, 5.5]),
      p: any = R(3, 40) * 10;
    return qcm(
      `Le taux de TVA est ${nf(t)} %. Quel calcul donne le prix TTC d'un article à ${p} € HT ?`,
      `${p} × ${nf(1 + t / 100)}`,
      [`${p} × ${nf(t / 100)}`, `${p} + ${nf(1 + t / 100)}`, FR(p, nf(1 + t / 100))],
      `1 + ${FR(nf(t), 100)} = ${nf(1 + t / 100)}<br>Prix TTC = prix HT × ${nf(1 + t / 100)}`
    );
  },
  (l?: any) => {
    const p: any = R(2, 20) * 10,
      T: any = p * 1.2;
    return num(`Un article coûte ${p} € HT et ${money(T)} € TTC. Calculer le montant de la TVA.`, rnd(T - p, 2), `${money(T)} − ${p} = ${money(T - p)} €`, {
      unit: '€'
    });
  }
);
PL2(
  'suite_suiv',
  (l?: any) => {
    const a: any = R(5, 30),
      r: any = nz(-6, 9);
    return qcm(
      `Une suite arithmétique commence par ${a}, puis ${nf(a + r)}. Que faut-il faire pour passer d'un terme au suivant ?`,
      r > 0 ? `Ajouter ${r}` : `Soustraire ${-r}`,
      [r > 0 ? `Soustraire ${r}` : `Ajouter ${-r}`, `Multiplier par ${Math.abs(r) === 1 ? 2 : Math.abs(r)}`, `Ajouter ${a}`],
      `${nf(a + r)} − ${a} = ${nf(r)}`
    );
  },
  (l?: any) => {
    const a: any = R(10, 60),
      r: any = nz(-7, 9);
    return num(
      `Dans une suite arithmétique de raison ${nf(r)}, on a ${su(5)} = ${a}. Calculer ${su(4)}.`,
      a - r,
      `${su(5)} = ${su(4)} + ${V('r')}<br>${su(4)} = ${a} − ${P(r)} = ${nf(a - r)}`
    );
  },
  (l?: any) => {
    const a: any = R(10, 50),
      r: any = R(2, 12);
    return num(
      `Un élève lit ${a} pages la première semaine, puis, chaque semaine, ${r} pages de plus que la semaine précédente. Combien de pages lit cet élève la troisième semaine ?`,
      a + 2 * r,
      `${a} + ${r} = ${a + r}<br>${a + r} + ${r} = ${a + 2 * r}`,
      { unit: 'pages' }
    );
  }
);
PL2(
  'suite_raison',
  (l?: any) => {
    const a: any = R(2, 20),
      r: any = nz(-6, 9);
    return M(
      'Cette suite est arithmétique. Compléter.',
      (f?: any) => row(`Suite : ${[0, 1, 2, 3].map((i?: any) => nf(a + i * r)).join(' ; ')}`, `${nf(a + r)} − ${P(a)} = ${f(r)}`, `La raison est ${f(r)}.`),
      `${nf(a + r)} − ${P(a)} = ${nf(r)}`
    );
  },
  (l?: any) => {
    const r: any = nz(-9, 9);
    return qcm(
      `Une suite arithmétique a pour raison ${nf(r)}. Quel est son sens de variation ?`,
      r > 0 ? 'Croissante' : 'Décroissante',
      ['Croissante', 'Décroissante', 'Constante'],
      `La raison est ${r > 0 ? 'positive' : 'négative'}, donc la suite est ${r > 0 ? 'croissante' : 'décroissante'}.`
    );
  },
  (l?: any) => {
    const a: any = R(3, 40),
      r: any = R(2, 9);
    return num(
      `Une suite arithmétique vérifie ${su(4)} = ${a} et ${su(6)} = ${a + 2 * r}. Calculer sa raison.`,
      r,
      `De ${su(4)} à ${su(6)}, on ajoute 2 fois la raison.<br>${a + 2 * r} − ${a} = ${2 * r}<br>${V('r')} = ${FR(2 * r, 2)} = ${r}`
    );
  },
  (l?: any) => {
    const a: any = R(5, 40),
      r: any = R(2, 12);
    return qcm(
      `La première rangée d'un théâtre a ${a} sièges. Chaque rangée a ${r} sièges de plus que la précédente. On note ${su(V('n'))} le nombre de sièges de la rangée ${V('n')}. Quelle est la raison de cette suite ?`,
      `${r}`,
      [`${a}`, `${a + r}`, `−${r}`],
      `On ajoute ${r} sièges à chaque rangée, donc la raison est ${r}.`
    );
  }
);
PL2(
  'suite_somme',
  (l?: any) => {
    const a: any = R(2, 12),
      r: any = R(2, 6);
    return num(
      `Une suite arithmétique a pour termes ${[0, 1, 2, 3].map((i?: any) => a + i * r).join(' ; ')}. Calculer la somme de ces 4 termes.`,
      4 * a + 6 * r,
      `4 × ${FR(`${a} + ${a + 3 * r}`, 2)} = ${4 * a + 6 * r}`
    );
  },
  (l?: any) => {
    const a: any = R(2, 15),
      n: any = R(6, 25),
      b: any = a + (n - 1) * R(2, 5);
    return qcm(
      `Une suite arithmétique vérifie ${su(1)} = ${a} et ${su(n)} = ${b}. Quel calcul donne la somme des ${n} premiers termes ?`,
      `${n} × ${FR(`${a} + ${b}`, 2)}`,
      [`${n} × (${a} + ${b})`, `${n - 1} × ${FR(`${a} + ${b}`, 2)}`, `${n} × ${FR(`${b} − ${a}`, 2)}`],
      `Somme = nombre de termes × ${FR('premier terme + dernier terme', 2)}`
    );
  },
  (l?: any) => {
    const n: any = R(12, 60);
    return num(`Combien y a-t-il de termes dans la somme ${su(1)} + ${su(2)} + … + ${su(n)} ?`, n, `Les rangs vont de 1 à ${n}, donc il y a ${n} termes.`);
  }
);
PL2(
  'evol_succ',
  (l?: any) => {
    const a: any = pick([10, 20, 30, 50]),
      b: any = pick([10, 20, 40]);
    return qcm(
      `Un prix augmente de ${a} %, puis de ${b} %. Quel calcul donne le coefficient multiplicateur global ?`,
      `${nf(1 + a / 100)} × ${nf(1 + b / 100)}`,
      [`${nf(1 + a / 100)} + ${nf(1 + b / 100)}`, `${nf(a / 100)} × ${nf(b / 100)}`, `1 + ${nf(a / 100)} + ${nf(b / 100)}`],
      'Le coefficient global est le produit des coefficients multiplicateurs.'
    );
  },
  (l?: any) => {
    const p: any = R(2, 9) * 100,
      t: any = pick([10, 20, 50]);
    return num(
      `Un article à ${p} € augmente de ${t} %, puis baisse de ${t} %. Calculer le prix final.`,
      rnd(p * (1 + t / 100) * (1 - t / 100), 2),
      `${p} × ${nf(1 + t / 100)} = ${money(p * (1 + t / 100))} €<br>${money(p * (1 + t / 100))} × ${nf(1 - t / 100)} = ${money(p * (1 + t / 100) * (1 - t / 100))} €`,
      { unit: '€' }
    );
  },
  (l?: any) => {
    const k: any = pick([1.32, 1.21, 1.08, 0.72, 0.81, 0.96, 1.44, 0.88]),
      t: any = rnd((k - 1) * 100, 2);
    return num(
      `Après deux évolutions, le coefficient multiplicateur global est ${nf(k)}. Quel est le taux global en pourcentage (négatif pour une baisse) ?`,
      t,
      `${nf(k)} − 1 = ${nf(rnd(k - 1, 4))}, soit ${nf(t)} %.`,
      { unit: '%' }
    );
  }
);
PL2(
  'proba_union',
  (l?: any) => {
    const T: any = pick([20, 25, 50]),
      n: any = R(3, T - 4);
    return num(
      `Une urne contient ${T} boules, dont ${n} rouges. On tire une boule au hasard. Calculer la probabilité de ne pas tirer une boule rouge.`,
      rnd(1 - n / T, 2),
      `${T} − ${n} = ${T - n}<br>${FR(T - n, T)} = ${nf(1 - n / T)}`
    );
  },
  (l?: any) => {
    const a: any = R(2, 5) / 10,
      b: any = R(1, 4) / 10;
    return num(
      `Les événements A et B sont incompatibles. P(A) = ${nf(a)} et P(B) = ${nf(b)}. Calculer P(A ∪ B).`,
      rnd(a + b, 2),
      `Les événements sont incompatibles, donc P(A ∩ B) = 0.<br>${nf(a)} + ${nf(b)} = ${nf(a + b)}`
    );
  },
  (l?: any) => {
    const [e, g, b]: any = pick([
      ["« L'élève fait du sport et de la musique »", 'A ∩ B', 'A ∪ B'],
      ["« L'élève fait du sport ou de la musique »", 'A ∪ B', 'A ∩ B'],
      ["« L'élève ne fait pas de sport »", A_, 'A']
    ]);
    return qcm(
      `A est l'événement « l'élève fait du sport ». B est l'événement « l'élève fait de la musique ». Comment noter l'événement ${e} ?`,
      g,
      [b, g === A_ ? 'A ∩ B' : A_, B_],
      '« et » se note ∩, « ou » se note ∪, le contraire de A se note ' + A_ + '.'
    );
  }
);
PL2(
  'point_moyen',
  (l?: any) => {
    const y: any = moySerie(4, 5, 30);
    return num(`Les valeurs de ${V('y')} sont ${y.join(' ; ')}. Calculer l'ordonnée du point moyen G.`, sum(y) / 4, `${FR(y.join(' + '), 4)} = ${sum(y) / 4}`);
  },
  (l?: any) => {
    const x: any = moySerie(4, 1, 12),
      y: any = moySerie(4, 13, 40),
      a: any = sum(x) / 4,
      b: any = sum(y) / 4;
    return qcm(
      `La moyenne des ${xx} est ${a}. La moyenne des ${V('y')} est ${b}. Quelles sont les coordonnées du point moyen G ?`,
      `G(${a} ; ${b})`,
      [`G(${b} ; ${a})`, `G(${a + b} ; ${b})`, `G(${a} ; ${b - a})`],
      `L'abscisse de G est la moyenne des ${xx}, son ordonnée est la moyenne des ${V('y')}.`
    );
  },
  (l?: any) => {
    const m: any = R(4, 12),
      a: any = R(1, m),
      b: any = R(m, m + 5),
      c: any = 3 * m - a - b;
    return num(
      `Un nuage a trois points. L'abscisse du point moyen est ${m}. Deux points ont pour abscisses ${a} et ${b}. Calculer l'abscisse du troisième.`,
      c,
      `3 × ${m} = ${3 * m}<br>${3 * m} − ${a} − ${b} = ${nf(c)}`
    );
  }
);
PL2(
  'vecteurs',
  (l?: any) => {
    const x: any = R(-4, 4),
      y: any = R(-4, 4),
      a: any = nz(-5, 5),
      b: any = nz(-5, 5);
    return M(
      `On donne A(${nf(x)} ; ${nf(y)}). Le vecteur ${AB} a pour coordonnées (${nf(a)} ; ${nf(b)}). Calculer les coordonnées de B.`,
      (f?: any) => row(`B ( ${f(x + a, { w: 3 })} ; ${f(y + b, { w: 3 })} )`),
      `${nf(x)} + ${P(a)} = ${nf(x + a)}<br>${nf(y)} + ${P(b)} = ${nf(y + b)}`
    );
  },
  (l?: any) => {
    const a: any = nz(-5, 5),
      b: any = nz(-5, 5),
      k: any = pick([2, 3, -1, -2]);
    return M(
      `Le vecteur ${AB} a pour coordonnées (${nf(a)} ; ${nf(b)}). Calculer les coordonnées du vecteur ${nf(k)}${AB}.`.replace('−1<', '−<'),
      (f?: any) => row(`( ${f(k * a, { w: 3 })} ; ${f(k * b, { w: 3 })} )`),
      `${nf(k)} × ${P(a)} = ${nf(k * a)}<br>${nf(k)} × ${P(b)} = ${nf(k * b)}`
    );
  },
  (l?: any) => {
    const a: any = nz(-5, 5),
      b: any = nz(-5, 5),
      c: any = nz(-5, 5),
      d: any = nz(-5, 5);
    return M(
      `Deux vecteurs ont pour coordonnées (${nf(a)} ; ${nf(b)}) et (${nf(c)} ; ${nf(d)}). Calculer les coordonnées de leur somme.`,
      (f?: any) => row(`( ${f(a + c, { w: 3 })} ; ${f(b + d, { w: 3 })} )`),
      `${nf(a)} + ${P(c)} = ${nf(a + c)}<br>${nf(b)} + ${P(d)} = ${nf(b + d)}`
    );
  },
  (l?: any) => {
    const [a, b, n]: any = pick([
      [3, 4, 5],
      [6, 8, 10],
      [5, 12, 13],
      [8, 15, 17],
      [9, 12, 15]
    ]);
    return num(`Le vecteur ${AB} a pour coordonnées (${a} ; ${b}). Calculer sa norme.`, n, `√(${a}<sup>2</sup> + ${b}<sup>2</sup>) = √${a * a + b * b} = ${n}`);
  }
);
PL2(
  'geo_suiv',
  (l?: any) => {
    const a: any = R(2, 9),
      q: any = R(2, 5);
    return qcm(
      `Une suite géométrique commence par ${a}, puis ${a * q}. Que faut-il faire pour passer d'un terme au suivant ?`,
      `Multiplier par ${q}`,
      [`Ajouter ${a * q - a}`, `Multiplier par ${q + 1}`, `Diviser par ${q}`],
      `${FR(a * q, a)} = ${q}`
    );
  },
  (l?: any) => {
    const q: any = R(2, 5),
      a: any = R(2, 12);
    return num(
      `Dans une suite géométrique de raison ${q}, on a ${su(5)} = ${a * q}. Calculer ${su(4)}.`,
      a,
      `${su(5)} = ${su(4)} × ${q}<br>${su(4)} = ${FR(a * q, q)} = ${a}`
    );
  },
  (l?: any) => {
    const a: any = R(2, 9) * 100,
      t: any = pick([10, 20, 50]);
    return num(
      `Une vidéo a ${a} vues le premier jour. Chaque jour, le nombre de vues augmente de ${t} % par rapport au jour précédent. Calculer le nombre de vues le deuxième jour.`,
      rnd(a * (1 + t / 100), 2),
      `1 + ${FR(t, 100)} = ${nf(1 + t / 100)}<br>${a} × ${nf(1 + t / 100)} = ${nf(rnd(a * (1 + t / 100), 2))}`,
      { unit: 'vues' }
    );
  }
);
PL2(
  'geo_terme',
  (l?: any) => {
    const a: any = R(2, 9),
      q: any = R(2, 4);
    return num(
      `Une suite géométrique vérifie ${su(1)} = ${a} et ${su(2)} = ${a * q}. Calculer ${su(3)}.`,
      a * q * q,
      `Raison : ${FR(a * q, a)} = ${q}<br>${a * q} × ${q} = ${a * q * q}`
    );
  },
  (l?: any) => {
    const t: any = pick([2, 3, 4, 5, 8]),
      n: any = R(4, 10),
      p: any = pick([1000, 2000, 3000]);
    return qcm(
      `Un loyer annuel de ${nf(p)} € l'année 1 augmente de ${t} % par an. Quel calcul donne le loyer de l'année ${n} ?`,
      `${nf(p)} × ${nf(1 + t / 100)}<sup>${n - 1}</sup>`,
      [`${nf(p)} × ${nf(1 + t / 100)}<sup>${n}</sup>`, `${nf(p)} × ${nf(1 + t / 100)} × ${n - 1}`, `${nf(p)} × ${nf(t / 100)}<sup>${n - 1}</sup>`],
      `De l'année 1 à l'année ${n}, il y a ${n - 1} hausses. On multiplie ${n - 1} fois par ${nf(1 + t / 100)}.`
    );
  }
);
PL2(
  'logdec',
  (l?: any) => {
    const n: any = R(2, 9);
    return num(`Calculer log(10<sup>${n}</sup>) + log(10).`, n + 1, `log(10<sup>${n}</sup>) = ${n} et log(10) = 1<br>${n} + 1 = ${n + 1}`);
  },
  (l?: any) => {
    const a: any = R(2, 9),
      b: any = R(2, 9);
    return qcm(
      `À quoi est égal log(${a}) + log(${b}) ?`,
      `log(${a * b})`,
      [`log(${a + b})`.replace(`log(${a * b})`, `log(${a * b + 1})`), `log(${a}) × log(${b})`, `log(${FR(a, b)})`],
      `log(${a}) + log(${b}) = log(${a} × ${b}) = log(${a * b})`
    );
  },
  (l?: any) => {
    const n: any = R(1, 6),
      s: any = pick([1, -1]);
    return num(
      `Résoudre l'équation 10<sup>${xx}</sup> = ${nf(10 ** (s * n), undefined)}. Donner la valeur de ${xx}.`,
      s * n,
      `${nf(10 ** (s * n), undefined)} = 10<sup>${nf(s * n)}</sup>, donc ${xx} = ${nf(s * n)}.`
    );
  }
);
PL2(
  'arbre',
  (l?: any) => {
    const a: any = R(1, 9) / 10;
    return num(
      `Dans un arbre, une branche mène à A avec la probabilité ${nf(a)}. L'autre branche mène à ${A_}. Calculer sa probabilité.`,
      rnd(1 - a, 2),
      `La somme des probabilités des branches issues d'un même point est égale à 1.<br>1 − ${nf(a)} = ${nf(1 - a)}`
    );
  },
  (l?: any) => {
    const a: any = R(2, 8) / 10,
      b: any = R(1, 9) / 10;
    return qcm(
      `Dans un arbre, P(A) = ${nf(a)} et P<sub>A</sub>(B) = ${nf(b)}. Quel calcul donne P(A ∩ B) ?`,
      `${nf(a)} × ${nf(b)}`,
      [`${nf(a)} + ${nf(b)}`, FR(nf(b), nf(a)), `${nf(1 - a)} × ${nf(b)}`],
      'On multiplie les probabilités le long du chemin.'
    );
  },
  (l?: any) => {
    const a: any = R(1, 5) / 10,
      b: any = R(1, 4) / 10;
    return num(
      `Deux chemins mènent à B. On a P(A ∩ B) = ${nf(a)} et P(${A_} ∩ B) = ${nf(b)}. Calculer P(B).`,
      rnd(a + b, 2),
      `${nf(a)} + ${nf(b)} = ${nf(a + b)}`
    );
  }
);
PL2(
  'interets',
  (l?: any) => {
    const c: any = R(2, 30) * 100,
      t: any = R(1, 5);
    return num(
      `Un capital de ${nf(c)} € est placé à ${t} % par an. Calculer les intérêts de la première année.`,
      rnd((c * t) / 100, 2),
      `${nf(c)} × ${FR(t, 100)} = ${nf((c * t) / 100)} €`,
      { unit: '€' }
    );
  },
  (l?: any) => {
    const t: any = pick([1, 2, 3, 4, 5]),
      n: any = R(3, 9),
      c: any = R(1, 9) * 1000;
    return qcm(
      `Un capital de ${nf(c)} € est placé à ${t} % d'intérêts composés par an. Quel calcul donne le capital acquis après ${n} ans ?`,
      `${nf(c)} × ${nf(1 + t / 100)}<sup>${n}</sup>`,
      [`${nf(c)} × ${nf(1 + t / 100)} × ${n}`, `${nf(c)} × ${nf(t / 100)}<sup>${n}</sup>`, `${nf(c)} + ${n} × ${nf(1 + t / 100)}`],
      `Le capital est multiplié ${n} fois par ${nf(1 + t / 100)}.`
    );
  },
  (l?: any) => {
    const c: any = R(2, 20) * 500,
      i: any = R(3, 40) * 10;
    return num(
      `Un capital de ${nf(c)} € a rapporté ${i} € d'intérêts. Calculer la valeur acquise.`,
      c + i,
      `Valeur acquise = capital + intérêts<br>${nf(c)} + ${i} = ${nf(c + i)} €`,
      { unit: '€' }
    );
  }
);
PL2(
  'ajustement',
  (l?: any) => {
    const a: any = pick([2, 3, 4, 5]),
      b: any = R(2, 9) * 5,
      x: any = R(3, 12),
      v: any = alea() < 0.5,
      y: any = a * x + b + (v ? 0 : pick([-4, 3, 6]));
    return qcm(
      `La droite d'ajustement a pour équation ${V('y')} = ${a}${xx} + ${b}. Le point M(${x} ; ${y}) est-il sur cette droite ?`,
      v ? 'Oui' : 'Non',
      ['Oui', 'Non'],
      `${a} × ${x} + ${b} = ${a * x + b}<br>Ce résultat ${v ? 'est' : "n'est pas"} égal à l'ordonnée du point M.`
    );
  },
  (l?: any) => {
    const a: any = pick([2, 3, 5, 10, -2, -3]),
      b: any = R(4, 12) * 10;
    return num(
      `Une droite d'ajustement a pour équation ${V('y')} = ${poly([a, b])}. De combien varie ${V('y')} quand ${xx} augmente de 1 ?`,
      a,
      `Le coefficient directeur est ${nf(a)}, donc ${V('y')} varie de ${nf(a)}.`
    );
  },
  (l?: any) => {
    const a: any = pick([20, 30, 50]),
      b: any = R(1, 9) * 100,
      n: any = R(5, 9);
    return num(
      `Une boutique modélise ses ventes par ${V('y')} = ${a}${xx} + ${b}, où ${xx} est le numéro du mois. Combien de ventes ce modèle prévoit-il pour le mois ${n} ?`,
      a * n + b,
      `${a} × ${n} + ${b} = ${a * n + b}`,
      { unit: 'ventes' }
    );
  }
);
