/* Contenu migré depuis Maths en série (src/situations.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { ex, puces, H, EX } from './exos';
import { pick, nf, num, FR, qcm, gcd, money, rnd, R, liste, triFig, sup, U, V } from './content';
import { pr, rectF, uniq, sum, med, medEx, REP } from './brevet';
import { M, row, frac, cite, repere, RAC, solFig, svg, pg, ORA, INK, tx } from './figures';
import { hm } from './niveaux';
import { X_ } from './rappels';
/* ===== Exercices en situation (deuxième série) et difficulté de tous les exercices ===== */
ex('x_soldes', 'Profiter des soldes', '🛍️', ['brevet', 'college'], () => {
  const a: any = pick([40, 60, 80]),
    b: any = pick([20, 30, 50]),
    t: any = pick([10, 20, 50]),
    u: any = pick([10, 20, 30].filter((x?: any) => x !== t)),
    ra: any = (a * t) / 100,
    rb: any = (b * u) / 100,
    T: any = a - ra + b - rb,
    B: any = T + pick([-6, 5, 8]),
    who: any = pr();
  return {
    intro: `${who} profite des soldes avec un budget de ${nf(B)} €.${puces(`Veste : ${a} €, remise de ${t} %.`, `Tee-shirt : ${b} €, remise de ${u} %.`)}`,
    parts: [
      H(num('Calculer le montant de la remise sur la veste.', ra, `${FR(t, 100)} × ${a} = ${nf(ra)} €`, { unit: '€' }), `Calculer ${t} % de ${a}.`),
      H(
        num('Calculer le prix de la veste après la remise.', a - ra, `${a} − ${nf(ra)} = ${nf(a - ra)} €`, { unit: '€' }),
        'Soustraire la remise du prix de départ.'
      ),
      H(
        M(
          'Faire les mêmes calculs pour le tee-shirt.',
          (f?: any) => row(`remise : ${f(rb)} €`, `prix après la remise : ${f(b - rb)} €`),
          `${FR(u, 100)} × ${b} = ${nf(rb)} €<br>${b} − ${nf(rb)} = ${nf(b - rb)} €`
        ),
        `Calculer ${u} % de ${b}, puis soustraire.`
      ),
      H(num('Calculer le prix total à payer.', T, `${nf(a - ra)} + ${nf(b - rb)} = ${nf(T)} €`, { unit: '€' }), 'Ajouter les deux prix après remise.'),
      H(
        qcm('Le budget est-il suffisant ?', B >= T ? 'Oui' : 'Non', ['Oui', 'Non'], `${nf(B)} ${B >= T ? '&gt;' : '&lt;'} ${nf(T)}`),
        'Comparer le total avec le budget.'
      )
    ]
  };
});
ex('x_jardin', 'Partager un jardin', '🥕', ['brevet', 'college'], () => {
  const S: any = pick([60, 120, 180, 240]),
    [n, d, m, e]: any = pick([
      [1, 2, 1, 3],
      [1, 3, 1, 4],
      [1, 2, 1, 4],
      [2, 5, 1, 2],
      [1, 4, 5, 12]
    ]),
    D: any = (d * e) / gcd(d, e),
    s: any = (n * D) / d + (m * D) / e,
    a1: any = (S * n) / d,
    a2: any = (S * m) / e;
  return {
    intro: `Un jardin partagé a une aire de ${S} m².${puces(`${FR(n, d)} du jardin est réservé aux légumes.`, `${FR(m, e)} du jardin est réservé aux fruits.`, 'Le reste est une pelouse.')}`,
    parts: [
      H(
        M(
          "Calculer l'aire de chaque partie cultivée.",
          (f?: any) => row(`légumes : ${f(a1)} m²`, `fruits : ${f(a2)} m²`),
          `${FR(n, d)} × ${S} = ${a1} m²<br>${FR(m, e)} × ${S} = ${a2} m²`
        ),
        `Pour les légumes, diviser ${S} par ${d}${n > 1 ? `, puis multiplier par ${n}` : ''}.`
      ),
      H(
        M(
          'Compléter pour trouver la fraction cultivée du jardin.',
          (f?: any) => row(`${FR(n, d)} + ${FR(m, e)} = ${FR(f((n * D) / d, { w: 3 }), D)} + ${FR(f((m * D) / e, { w: 3 }), D)} = ${FR(f(s, { w: 3 }), D)}`),
          `${FR(n, d)} = ${FR((n * D) / d, D)}<br>${FR(m, e)} = ${FR((m * D) / e, D)}<br>${(n * D) / d} + ${(m * D) / e} = ${s}`
        ),
        `Écrire les deux fractions avec le dénominateur ${D}.`
      ),
      H(frac('Quelle fraction du jardin est occupée par la pelouse ?', D - s, D, `1 − ${FR(s, D)} = ${FR(D - s, D)}`), 'Le jardin entier correspond à 1.'),
      H(
        num("Calculer l'aire de la pelouse.", S - a1 - a2, `${S} − ${a1} − ${a2} = ${S - a1 - a2} m²`, { unit: 'm²' }),
        "Soustraire les deux aires cultivées de l'aire totale."
      )
    ]
  };
});
ex('x_sortie', 'Organiser une sortie scolaire', '🚌', ['brevet', 'college', 'seconde'], () => {
  const n: any = pick([30, 40, 50]),
    d: any = pick([100, 120, 150, 200]),
    k: any = pick([2, 3]),
    f0: any = pick([150, 200, 250]),
    B: any = f0 + k * d,
    A: any = B + pick([-40, 50, 60]),
    m: any = Math.min(A, B),
    e: any = pick([5, 6, 8]),
    h: any = 60 * pick([8, 9]) + pick([15, 30, 45]),
    v: any = pick([60, 80, 50].filter((x?: any) => Number.isInteger((d / x) * 4))),
    t: any = (d / v) * 60;
  return {
    intro: `Un lycée organise une sortie en car pour ${n} élèves. La distance totale, aller et retour, est de ${2 * d} km.${puces(`Compagnie A : ${nf(A)} € tout compris.`, `Compagnie B : ${f0} € de réservation, puis ${money(k / 2)} € par kilomètre.`, `Entrée du musée : ${e} € par élève.`)}`,
    parts: [
      H(
        num('Calculer le prix demandé par la compagnie B.', B, `${nf(k / 2)} × ${2 * d} = ${nf(k * d)} €<br>${f0} + ${nf(k * d)} = ${nf(B)} €`, { unit: '€' }),
        `Calculer d'abord le prix des ${2 * d} km.`
      ),
      H(
        qcm(
          'Quelle compagnie est la moins chère ?',
          A < B ? 'la compagnie A' : 'la compagnie B',
          ['la compagnie A', 'la compagnie B'],
          `A : ${nf(A)} € ; B : ${nf(B)} €`
        ),
        'Comparer les deux prix.'
      ),
      H(
        M(
          'Calculer le coût total de la sortie avec la compagnie la moins chère.',
          (f?: any) => row(`entrées du musée : ${f(n * e)} €`, `coût total : ${f(m + n * e)} €`),
          `${n} × ${e} = ${n * e} €<br>${nf(m)} + ${n * e} = ${nf(m + n * e)} €`
        ),
        "Multiplier le prix d'une entrée par le nombre d'élèves."
      ),
      H(
        num('Calculer le prix à payer par élève.', rnd((m + n * e) / n, 2), `${FR(nf(m + n * e), n)} = ${money((m + n * e) / n)} €`, { unit: '€' }),
        "Diviser le coût total par le nombre d'élèves."
      ),
      H(
        M(
          `Le car part à ${hm(h)} et roule à ${v} km/h en moyenne. Quelle est l'heure d'arrivée au musée ?`,
          (f?: any) => row(`durée du trajet aller : ${f(t)} min`, `arrivée : ${f(Math.floor((h + t) / 60), { w: 3 })} h ${f((h + t) % 60, { w: 3 })}`),
          `Aller : ${d} km<br>${FR(d, v)} = ${nf(d / v)} h, soit ${t} min<br>Arrivée : ${hm(h + t)}`
        ),
        "L'aller correspond à la moitié de la distance totale."
      )
    ]
  };
});
{
  const f: any = EX.x_sortie.make;
  EX.x_sortie.make = () => {
    let e: any;
    do e = f();
    while (
      ((e.parts[3].a * 100) % 1 > 1e-6 && (e.parts[3].a * 100) % 1 < 1 - 1e-6) ||
      !/= /.test(e.parts[3].expl) ||
      Math.abs(e.parts[3].a * e.parts[2].fields[0].a - Math.round(e.parts[3].a * e.parts[2].fields[0].a * 100) / 100) > 1e-9
    );
    return e;
  };
}
ex('x_chambre', 'Repeindre une chambre', '🖌️', ['brevet', 'college', 'seconde'], () => {
  const L: any = pick([4, 5, 6]),
    l: any = pick([3, 4]),
    h: any = 2.5,
    P_: any = 2 * (L + l),
    A: any = P_ * h,
    o: any = pick([3, 4, 5]),
    S: any = A - o,
    c: any = pick([8, 10, 12]),
    n: any = Math.ceil((2 * S) / c),
    p: any = R(18, 35);
  return {
    intro: `On repeint les quatre murs d'une chambre rectangulaire.${puces(`longueur : ${L} m ; largeur : ${l} m`, 'hauteur des murs : 2,5 m', `porte et fenêtre : ${o} m² à ne pas peindre`, `un pot de peinture couvre ${c} m² et coûte ${p} €`)}`,
    fig: rectF(L + ' m', l + ' m'),
    parts: [
      H(num('Calculer le périmètre du sol de la chambre.', P_, `2 × (${L} + ${l}) = ${P_} m`, { unit: 'm' }), 'Périmètre = 2 × (longueur + largeur).'),
      H(
        M(
          "Calculer l'aire des quatre murs, puis l'aire à peindre.",
          (f?: any) => row(`aire des murs : ${f(A)} m²`, `aire à peindre : ${f(S)} m²`),
          `${P_} × 2,5 = ${nf(A)} m²<br>${nf(A)} − ${o} = ${nf(S)} m²`
        ),
        'Multiplier le périmètre par la hauteur, puis enlever la porte et la fenêtre.'
      ),
      H(
        num('On applique deux couches. Quelle aire faut-il couvrir au total ?', 2 * S, `2 × ${nf(S)} = ${nf(2 * S)} m²`, { unit: 'm²' }),
        "Deux couches : l'aire compte deux fois."
      ),
      H(
        num(
          'Combien de pots faut-il acheter ?',
          n,
          `${FR(nf(2 * S), c)} ${Number.isInteger(((2 * S) / c) * 100) ? '=' : '≈'} ${nf((2 * S) / c, Number.isInteger(((2 * S) / c) * 100) ? undefined : 2)}<br>Il faut ${n} pots.`
        ),
        'On ne peut acheter que des pots entiers.'
      ),
      H(num('Calculer le prix de la peinture.', n * p, `${n} × ${p} = ${n * p} €`, { unit: '€' }), "Multiplier le nombre de pots par le prix d'un pot.")
    ]
  };
});
ex('x_eau', "Économiser l'eau", '🚿', ['brevet', 'college'], () => {
  const q: any = pick([10, 12, 15]),
    t: any = pick([8, 9, 10]),
    s: any = pick([4, 5]),
    j: any = q * t,
    k: any = q * s,
    an: any = ((j - k) * 365) / 1000,
    p: any = 4,
    who: any = pr();
  return {
    intro: `${who} prend une douche par jour.${puces(`Débit de la douche : ${q} L par minute.`, `Durée actuelle : ${t} minutes.`, `Durée souhaitée : ${s} minutes.`, `Prix de l'eau : ${p} € par m³.`)}`,
    parts: [
      H(
        M(
          "Calculer la quantité d'eau utilisée pour une douche.",
          (f?: any) => row(`douche actuelle : ${f(j)} L`, `douche plus courte : ${f(k)} L`),
          `${t} × ${q} = ${j} L<br>${s} × ${q} = ${k} L`
        ),
        'Multiplier la durée par le débit.'
      ),
      H(num("Calculer le volume d'eau économisé chaque jour.", j - k, `${j} − ${k} = ${j - k} L`, { unit: 'L' }), 'Faire la différence des deux volumes.'),
      H(
        num("Calculer le volume d'eau économisé en 365 jours.", (j - k) * 365, `365 × ${j - k} = ${nf((j - k) * 365)} L`, { unit: 'L' }),
        "Multiplier l'économie d'un jour par 365."
      ),
      H(num('Convertir ce volume en m³.', rnd(an, 3), `${FR(nf((j - k) * 365), '1\u202f000')} = ${nf(an)} m³`, { unit: 'm³' }), '1 m³ = 1 000 L'),
      H(
        num("Calculer l'argent économisé en un an.", rnd(an * p, 2), `${nf(an)} × ${p} = ${money(an * p)} €`, { unit: '€' }),
        "Multiplier le volume en m³ par le prix d'un m³."
      )
    ]
  };
});
ex('x_sport', 'Analyser une course', '🏃', ['brevet', 'college', 'seconde'], () => {
  let s: any;
  do s = uniq(5, 48, 72);
  while (sum(s) % 5);
  const [m, t]: any = med(s),
    S: any = sum(s),
    M_: any = S / 5,
    who: any = pr(),
    rec: any = t[0],
    b: any = rec - 2;
  return {
    intro: `${who} court cinq fois 300 m et note ses temps en secondes.${cite(liste(s))}`,
    parts: [
      H(
        num('Quel est le meilleur temps ?', rec, `Le meilleur temps est le plus petit : ${rec} s`, { unit: 's' }),
        'Dans une course, le meilleur temps est le plus petit.'
      ),
      H(
        M(
          'Calculer le temps moyen.',
          (f?: any) => row(`somme des temps : ${f(S)} s`, `temps moyen : ${f(M_)} s`),
          `${s.join(' + ')} = ${S}<br>${FR(S, 5)} = ${M_} s`
        ),
        'Ajouter les cinq temps, puis diviser par 5.'
      ),
      H(num('Déterminer le temps médian.', m, medEx(t), { unit: 's' }), 'Ranger les temps, puis chercher la valeur du milieu.'),
      H(num('Calculer la distance totale parcourue, en km.', 1.5, '5 × 300 = 1 500 m = 1,5 km', { unit: 'km' }), 'Multiplier 300 par 5, puis convertir en km.'),
      H(
        qcm(
          `Un sixième temps de ${b} s est ajouté. Que devient la moyenne ?`,
          'Elle diminue.',
          ['Elle augmente.', 'Elle ne change pas.'],
          `${b} s est plus petit que la moyenne, qui est de ${M_} s : la moyenne diminue.`
        ),
        'Comparer le nouveau temps à la moyenne.'
      )
    ]
  };
});
ex('x_ville', 'Se repérer sur un plan', '🗺️', ['brevet', 'college'], () => {
  const [a, b, c]: any = pick([
      [3, 4, 5],
      [4, 3, 5]
    ]),
    x: any = R(-4, 4 - a),
    y: any = R(-3, 3 - b),
    e: any = 100;
  return {
    intro: `Le plan d'un quartier est placé dans un repère. Un carreau représente ${e} m.${puces('L : le lycée', 'G : la gare', 'M : la mairie')}`,
    fig: repere({
      ...REP,
      pts: [
        [x, y, 'L'],
        [x + a, y, 'G'],
        [x + a, y + b, 'M']
      ]
    }).html,
    parts: [
      H(
        M(
          'Lire les coordonnées des trois lieux.',
          (f?: any) =>
            row(
              `L ( ${f(x, { w: 3 })} ; ${f(y, { w: 3 })} )`,
              `G ( ${f(x + a, { w: 3 })} ; ${f(y, { w: 3 })} )`,
              `M ( ${f(x + a, { w: 3 })} ; ${f(y + b, { w: 3 })} )`
            ),
          `L(${nf(x)} ; ${nf(y)})<br>G(${nf(x + a)} ; ${nf(y)})<br>M(${nf(x + a)} ; ${nf(y + b)})`
        ),
        "Lire d'abord l'abscisse, puis l'ordonnée."
      ),
      H(
        M(
          'Calculer les distances réelles.',
          (f?: any) => row(`LG = ${f(a * e)} m`, `GM = ${f(b * e)} m`),
          `LG : ${a} carreaux, donc ${a} × ${e} = ${a * e} m<br>GM : ${b} carreaux, donc ${b} × ${e} = ${b * e} m`
        ),
        `Compter les carreaux, puis multiplier par ${e}.`
      ),
      H(
        qcm(
          'Quelle est la nature du triangle LGM ?',
          'rectangle en G',
          ['rectangle en L', 'équilatéral', 'isocèle en M'],
          "(LG) est horizontale et (GM) est verticale : l'angle en G est droit."
        ),
        'Suivre les lignes du quadrillage.'
      ),
      H(
        M(
          'Calculer la distance directe LM.',
          (f?: any) => row(`LM<sup>2</sup> = ${f(a * a * e * e, { w: 7 })} + ${f(b * b * e * e, { w: 7 })}`, `LM = ${f(c * e)} m`),
          `LM<sup>2</sup> = ${nf(a * a * e * e)} + ${nf(b * b * e * e)} = ${nf(c * c * e * e)}<br>LM = ${RAC(nf(c * c * e * e))} = ${c * e} m`,
          { swap: [[0, 1]] }
        ),
        'Utiliser le théorème de Pythagore dans le triangle LGM.'
      ),
      H(
        num(
          'Combien de mètres gagne-t-on en allant directement de L à M, sans passer par G ?',
          (a + b - c) * e,
          `${a * e} + ${b * e} = ${(a + b) * e} m<br>${(a + b) * e} − ${c * e} = ${(a + b - c) * e} m`,
          { unit: 'm' }
        ),
        'Comparer LG + GM avec LM.'
      )
    ]
  };
});
ex('x_echelle', 'Placer une échelle en sécurité', '🧗', ['brevet', 'college', 'seconde'], () => {
  const [p, q, r]: any = pick([
      [4, 3, 5],
      [2.4, 0.7, 2.5],
      [4.8, 1.4, 5],
      [6, 2.5, 6.5],
      [2.4, 1, 2.6],
      [3.6, 1.5, 3.9],
      [3.2, 2.4, 4],
      [4.8, 3.6, 6],
      [7.2, 2.1, 7.5],
      [7.2, 3, 7.8]
    ]),
    H_: any = rnd(p + pick([-0.4, -0.3, -0.2, 0.2, 0.3, 0.5]), 2),
    cs: any = q / r,
    lim: any = 0.35;
  return {
    intro: `Une échelle [AC] est posée contre un mur vertical [AB].${puces(`longueur de l'échelle : AC = ${nf(r)} m`, `distance du pied au mur : BC = ${nf(q)} m`)}`,
    fig: triFig({ a: '?', b: nf(q) + ' m', c: nf(r) + ' m', angle: '' }),
    parts: [
      H(
        qcm(
          'Quelle égalité permet de calculer AB ?',
          'AB<sup>2</sup> = AC<sup>2</sup> − BC<sup>2</sup>',
          ['AB<sup>2</sup> = AC<sup>2</sup> + BC<sup>2</sup>', 'AB = AC − BC'],
          'Le triangle est rectangle en B : AC<sup>2</sup> = AB<sup>2</sup> + BC<sup>2</sup>'
        ),
        "L'hypoténuse est [AC]."
      ),
      H(
        M(
          "Calculer la hauteur AB atteinte par l'échelle.",
          (f?: any) => row(`AB<sup>2</sup> = ${f(rnd(r * r, 4))} − ${f(rnd(q * q, 4))}`, `AB<sup>2</sup> = ${f(rnd(p * p, 4))}`, `AB = ${f(p)} m`),
          `AB<sup>2</sup> = ${nf(r * r)} − ${nf(q * q)} = ${nf(p * p)}<br>AB = ${RAC(nf(p * p))} = ${nf(p)} m`
        ),
        `Calculer ${nf(r)} × ${nf(r)}, puis ${nf(q)} × ${nf(q)}.`
      ),
      H(
        qcm(
          `L'échelle doit atteindre une fenêtre située à ${nf(H_)} m du sol. Est-elle assez haute ?`,
          p >= H_ ? 'Oui' : 'Non',
          ['Oui', 'Non'],
          `${nf(p)} ${p >= H_ ? '&gt;' : '&lt;'} ${nf(H_)}`
        ),
        'Comparer AB avec la hauteur de la fenêtre.'
      ),
      H(
        num(
          'Calculer cos(C). Arrondir au centième.',
          rnd(cs, 2),
          `cos(C) = ${FR('BC', 'AC')} = ${FR(nf(q), nf(r))} ${Math.abs(cs - rnd(cs, 2)) < 1e-9 ? '=' : '≈'} ${nf(cs, 2)}`,
          { round: 2 }
        ),
        'cos = côté adjacent divisé par hypoténuse.'
      ),
      H(
        qcm(
          "L'échelle est stable si cos(C) est compris entre 0,2 et 0,35. Est-elle stable ?",
          cs >= 0.2 && cs <= 0.35 ? 'Oui' : 'Non',
          ['Oui', 'Non'],
          `cos(C) vaut environ ${nf(cs, 2)}.`
        ),
        'Utiliser le résultat de la question précédente.'
      )
    ]
  };
});
ex('x_piscine', 'Remplir une piscine', '🏊', ['brevet', 'college', 'seconde'], () => {
  const L: any = pick([5, 6, 8, 10]),
    l: any = pick([3, 4, 5]),
    h: any = pick([1.2, 1.5]),
    v: any = rnd(L * l * h, 2),
    q: any = pick([2, 3]),
    t: any = v / q;
  if ((t * 60) % 1 > 1e-6 && (t * 60) % 1 < 1 - 1e-6) return EX.x_piscine.make();
  const mn: any = Math.round(t * 60),
    p: any = pick([3, 4]);
  return {
    intro: `Une piscine a la forme d'un pavé droit.${puces(`longueur : ${L} m`, `largeur : ${l} m`, `profondeur de l'eau : ${nf(h)} m`, `débit de la pompe : ${q} m³ par heure`, `prix de l'eau : ${p} € par m³`)}`,
    fig: solFig('pave'),
    parts: [
      H(num("Calculer le volume d'eau de la piscine.", v, `${L} × ${l} × ${nf(h)} = ${nf(v)} m³`, { unit: 'm³' }), 'Volume = longueur × largeur × hauteur.'),
      H(num('Convertir ce volume en litres.', v * 1000, `${nf(v)} × 1 000 = ${nf(v * 1000)} L`, { unit: 'L' }), '1 m³ = 1 000 L'),
      H(
        M('Calculer la durée du remplissage.', (f?: any) => row(`${FR(f(v), f(q, { w: 3 }))} = ${f(rnd(t, 3))} h`), `${FR(nf(v), q)} = ${nf(t)} h`),
        'Diviser le volume par le débit.'
      ),
      H(
        M(
          'Écrire cette durée en heures et minutes.',
          (f?: any) => row(`${f(Math.floor(mn / 60), { w: 3 })} h ${f(mn % 60, { w: 3 })} min`),
          `${nf(t)} h = ${Math.floor(mn / 60)} h + ${nf(t % 1)} h<br>${nf(t % 1)} × 60 = ${mn % 60} min`
        ),
        'Multiplier la partie décimale par 60.'
      ),
      H(
        num("Calculer le prix de l'eau.", rnd(v * p, 2), `${nf(v)} × ${p} = ${money(v * p)} €`, { unit: '€' }),
        "Multiplier le volume en m³ par le prix d'un m³."
      )
    ]
  };
});
ex('x_photos', 'Stocker des photos', '📸', ['brevet', 'college'], () => {
  const G_: any = pick([16, 32, 64]),
    m: any = pick([4, 5, 8]),
    n: any = pick([200, 400, 500]),
    tot: any = n * m;
  return {
    intro: `Une carte mémoire a une capacité de ${G_} Go.${puces('1 Go = 1 000 Mo', '1 Mo = 1 000 000 octets', `une photo occupe ${m} Mo`)}`,
    parts: [
      H(num('Convertir la capacité de la carte en Mo.', G_ * 1000, `${G_} × 1 000 = ${nf(G_ * 1000)} Mo`, { unit: 'Mo' }), 'Multiplier par 1 000.'),
      H(
        num('Combien de photos peut-on enregistrer sur cette carte ?', (G_ * 1000) / m, `${FR(nf(G_ * 1000), m)} = ${nf((G_ * 1000) / m)}`, { unit: 'photos' }),
        "Diviser la capacité par la taille d'une photo."
      ),
      H(
        M(
          `On enregistre ${n} photos. Quelle place occupent-elles ?`,
          (f?: any) => row(`en Mo : ${f(tot)}`, `en Go : ${f(tot / 1000)}`),
          `${n} × ${m} = ${nf(tot)} Mo<br>${FR(nf(tot), '1\u202f000')} = ${nf(tot / 1000)} Go`
        ),
        "Multiplier le nombre de photos par la taille d'une photo."
      ),
      H(
        num(
          'Quel pourcentage de la carte est alors utilisé ? Arrondir au dixième.',
          rnd(tot / G_ / 10, 1),
          `${FR(nf(tot), nf(G_ * 1000))} ${rnd(tot / G_ / 1000, 4) === tot / G_ / 1000 ? '=' : '≈'} ${nf(tot / G_ / 1000, undefined)}<br>Pourcentage ${rnd(tot / G_ / 10, 1) === rnd(tot / G_ / 10, 6) ? '=' : '≈'} ${nf(rnd(tot / G_ / 10, 1))} %`,
          { unit: '%', round: 1 }
        ),
        'Diviser la place occupée par la capacité, dans la même unité.'
      ),
      H(
        M(
          "Écrire la taille d'une photo, en octets, en notation scientifique.",
          (f?: any) => row(`${f(m)} × 10<sup>${f(6, { w: 2 })}</sup> octets`),
          `${m} Mo = ${nf(m * 1e6)} octets = ${m} × ${sup(10, 6)} octets`
        ),
        '1 000 000 = 10<sup>6</sup>'
      )
    ]
  };
});

/* ---------- Seconde ---------- */
ex('x_marge', 'Fixer un prix de vente', '🏪', ['seconde'], () => {
  const a: any = pick([20, 40, 50, 80]),
    m: any = pick([1.4, 1.5, 1.8, 2]),
    ht: any = rnd(a * m, 2),
    ttc: any = rnd(ht * 1.2, 2),
    s: any = pick([10, 20]),
    so: any = rnd(ttc * (1 - s / 100), 2),
    n: any = R(6, 15);
  return {
    intro: `Un commerce achète un blouson et fixe son prix de vente.${puces(`prix d'achat HT : ${a} €`, `prix de vente HT = prix d'achat HT × ${nf(m)}`, 'TVA : 20 %')}`,
    parts: [
      H(num('Calculer le prix de vente HT.', ht, `${a} × ${nf(m)} = ${money(ht)} €`, { unit: '€' }), `Multiplier le prix d'achat par ${nf(m)}.`),
      H(
        num(
          "Calculer la marge, c'est-à-dire la différence entre le prix de vente HT et le prix d'achat HT.",
          ht - a,
          `${money(ht)} − ${a} = ${money(ht - a)} €`,
          { unit: '€' }
        ),
        "Soustraire le prix d'achat."
      ),
      H(
        num('Calculer le prix de vente TTC.', ttc, `${money(ht)} × 1,2 = ${money(ttc)} €`, { unit: '€' }),
        'Une TVA de 20 % correspond à une multiplication par 1,2.'
      ),
      H(
        num(`Pendant les soldes, le prix TTC baisse de ${s} %. Calculer le prix soldé.`, so, `${money(ttc)} × ${nf(1 - s / 100)} = ${money(so)} €`, {
          unit: '€'
        }),
        `Multiplier par 1 − ${FR(s, 100)}.`
      ),
      H(
        num(
          `Avant les soldes, ${n} blousons ont été vendus. Calculer la marge totale.`,
          rnd(n * (ht - a), 2),
          `${n} × ${money(ht - a)} = ${money(n * (ht - a))} €`,
          { unit: '€' }
        ),
        "Multiplier la marge d'un blouson par le nombre de blousons."
      )
    ]
  };
});
ex('x_tole', 'Découper une tôle', '🔩', ['seconde'], () => {
  const c: any = R(6, 40) * 50,
    r: any = c / 2,
    A: any = c * c,
    D: any = rnd(Math.PI * r * r),
    ch: any = A - D,
    pc: any = rnd((ch / A) * 100, 1);
  return {
    intro: `Un disque est découpé dans une tôle carrée. Le disque touche les quatre bords.${puces(`côté de la tôle : ${c} mm`)}`,
    fig: svg(
      220,
      200,
      pg([
        [40, 15],
        [190, 15],
        [190, 165],
        [40, 165]
      ]) +
        `<circle cx="115" cy="90" r="75" fill="#C9CEFF" stroke="${ORA}" stroke-width="2.4"/><circle cx="115" cy="90" r="3" fill="${INK}"/>` +
        tx(115, 188, c + ' mm'),
      'Disque dans un carré',
      240
    ),
    parts: [
      H(num("Calculer l'aire de la tôle carrée.", A, `${c} × ${c} = ${nf(A)} mm²`, { unit: 'mm²' }), "Aire d'un carré = côté × côté."),
      H(num('Quel est le rayon du disque ?', r, `${FR(c, 2)} = ${r} mm`, { unit: 'mm' }), 'Le diamètre du disque est égal au côté du carré.'),
      H(
        num("Calculer l'aire du disque. Arrondir à l'unité.", D, `π × ${r}<sup>2</sup> ≈ ${nf(D)} mm²`, { unit: 'mm²', round: 0 }),
        'Aire = π × rayon<sup>2</sup>.'
      ),
      H(
        num("Calculer l'aire de la chute, c'est-à-dire de la tôle perdue.", ch, `${nf(A)} − ${nf(D)} = ${nf(ch)} mm²`, { unit: 'mm²', round: 0 }),
        "Soustraire l'aire du disque de l'aire du carré."
      ),
      H(
        num('Quel pourcentage de la tôle est perdu ? Arrondir au dixième.', pc, `${FR(nf(ch), nf(A))} × 100 ≈ ${nf(pc, 1)} %`, { unit: '%', round: 1 }),
        "Diviser l'aire de la chute par l'aire de la tôle, puis multiplier par 100."
      )
    ]
  };
});

/* ---------- Première ---------- */
ex('x_portail', 'Percer une traverse de portail', '🚪', ['premiere'], () => {
  const a: any = pick([60, 80, 90]),
    r: any = pick([110, 120, 130]),
    n: any = pick([10, 12, 15]),
    t: any = a + (n - 1) * r,
    L: any = t + a,
    k: any = R(4, 8);
  return {
    intro: `On perce une traverse de portail pour fixer des barreaux.${puces(`Le 1<sup>er</sup> trou est à ${a} mm du bord gauche.`, `Chaque trou est à ${r} mm du précédent.`, `Il y a ${n} trous.`)}On note ${U('u', V('n'))} la distance, en mm, entre le bord gauche et le trou numéro ${V('n')}.`,
    parts: [
      H(
        M(
          'Calculer les premiers termes.',
          (f?: any) => row(`${U('u', 1)} = ${f(a)}`, `${U('u', 2)} = ${f(a + r)}`, `${U('u', 3)} = ${f(a + 2 * r)}`),
          `${U('u', 1)} = ${a}<br>${a} + ${r} = ${a + r}<br>${a + r} + ${r} = ${a + 2 * r}`
        ),
        `Ajouter ${r} à chaque fois.`
      ),
      H(
        M(
          'Compléter la phrase.',
          (f?: any) => row(`La suite est ${f.s('arithmétique', ['arithmétique', 'géométrique'])} de raison ${f(r)}.`),
          'On ajoute toujours le même nombre : la suite est arithmétique.'
        ),
        "Regarder comment on passe d'un trou au suivant."
      ),
      H(
        M(
          `Compléter l'expression de ${U('u', V('n'))}.`,
          (f?: any) => row(`${U('u', V('n'))} = ${f(a)} + (${V('n')} − 1) × ${f(r)}`),
          `${U('u', V('n'))} = ${U('u', 1)} + (${V('n')} − 1) × ${V('r')} = ${a} + (${V('n')} − 1) × ${r}`
        ),
        `Utiliser ${U('u', 1)} et la raison.`
      ),
      H(
        num('À quelle distance du bord gauche se trouve le dernier trou ?', t, `${U('u', n)} = ${a} + ${n - 1} × ${r} = ${nf(t)} mm`, { unit: 'mm' }),
        `Calculer ${U('u', n)}.`
      ),
      H(
        num(`Le dernier trou est à ${a} mm du bord droit. Quelle est la longueur de la traverse ?`, L, `${nf(t)} + ${a} = ${nf(L)} mm`, { unit: 'mm' }),
        'Ajouter la distance entre le dernier trou et le bord droit.'
      )
    ]
  };
});
export const IX: any = '<tspan font-family="STIX Two Text, STIX Two Math, Cambria Math, serif" font-style="italic">x</tspan>';
ex('x_gouttiere', 'Plier une gouttière', '📐', ['premiere'], () => {
  const L: any = 8 * R(20, 75),
    x0: any = L / 4,
    m: any = (L * L) / 8,
    x1: any = pick([10, 20, 30]);
  return {
    intro: `On plie une tôle de ${L} mm de large pour former une gouttière à section rectangulaire. On relève deux bords de hauteur ${X_}, en mm. L'aire de la section, en mm², est ${V('A')}(${X_}) = −2${X_}<sup>2</sup> + ${L}${X_}, pour ${X_} compris entre 0 et ${L / 2}.`,
    fig: svg(
      280,
      150,
      `<path d="M70 30 V115 H210 V30" fill="#EEF0FF" stroke="${INK}" stroke-width="3.4"/>` + tx(56, 78, IX) + tx(224, 78, IX) + tx(140, 137, `${L} − 2${IX}`),
      'Section de la gouttière',
      280
    ),
    parts: [
      H(
        num(
          `Calculer ${V('A')}(${x1}).`,
          -2 * x1 * x1 + L * x1,
          `−2 × ${x1}<sup>2</sup> + ${L} × ${x1} = −${2 * x1 * x1} + ${nf(L * x1)} = ${nf(-2 * x1 * x1 + L * x1)}`
        ),
        `Remplacer ${X_} par ${x1}.`
      ),
      H(
        M(`Compléter la dérivée de ${V('A')}.`, (f?: any) => row(`${V('A')}′(${X_}) = ${f(-4)} ${X_} + ${f(L)}`), `${V('A')}′(${X_}) = −4${X_} + ${L}`),
        `La dérivée de ${X_}<sup>2</sup> est 2${X_}.`
      ),
      H(num(`Pour quelle valeur de ${X_} la dérivée est-elle nulle ?`, x0, `−4${X_} + ${L} = 0<br>${X_} = ${FR(L, 4)} = ${x0}`), 'Résoudre une équation.'),
      H(
        M(
          'Compléter les variations.',
          (f?: any) =>
            row(
              `de 0 à ${x0}, ${V('A')} est ${f.s('croissante', ['croissante', 'décroissante'], 1)} ;`,
              `de ${x0} à ${L / 2}, ${V('A')} est ${f.s('décroissante', ['croissante', 'décroissante'], 1)}.`
            ),
          `La dérivée est positive avant ${x0}, puis négative.`
        ),
        'Chercher le signe de la dérivée avant et après cette valeur.'
      ),
      H(
        M(
          'Donner les dimensions de la gouttière qui a la plus grande section.',
          (f?: any) => row(`hauteur des bords : ${f(x0)} mm`, `largeur du fond : ${f(L / 2)} mm`, `aire de la section : ${f(m)} mm²`),
          `Hauteur : ${x0} mm<br>Fond : ${L} − 2 × ${x0} = ${L / 2} mm<br>${x0} × ${L / 2} = ${nf(m)} mm²`
        ),
        'Utiliser la valeur qui annule la dérivée.'
      )
    ]
  };
});

/* ---------- Terminale ---------- */
ex('x_ventes', 'Prévoir des ventes', '📊', ['terminale'], () => {
  const a: any = pick([5, 8, 10, 12]),
    b: any = pick([40, 60, 100]),
    n: any = pick([10, 12]),
    y: any = a * n + b,
    k: any = R(14, 20),
    g: any = a * k + b,
    u: any = pick([25, 30, 40]);
  return {
    intro: `Une boutique en ligne étudie ses ventes. ${X_} est le numéro du mois et ${V('y')} est le nombre de commandes.${puces(`La droite d'ajustement du nuage de points a pour équation ${V('y')} = ${a}${X_} + ${b}.`, `Le coefficient de détermination est ${V('R')}<sup>2</sup> = 0,98.`, `Une commande rapporte ${u} € en moyenne.`)}`,
    parts: [
      H(
        qcm(
          'Que peut-on dire de cet ajustement ?',
          `Il est pertinent, car ${V('R')}<sup>2</sup> est proche de 1.`,
          [`Il n'est pas pertinent, car ${V('R')}<sup>2</sup> est inférieur à 1.`, `Il est pertinent, car ${V('R')}<sup>2</sup> est proche de 0.`],
          `Plus ${V('R')}<sup>2</sup> est proche de 1, plus les points sont proches de la droite.`
        ),
        `Comparer ${V('R')}<sup>2</sup> à 1.`
      ),
      H(num(`Estimer le nombre de commandes du mois ${n}.`, y, `${a} × ${n} + ${b} = ${y}`, { unit: 'commandes' }), `Remplacer ${X_} par ${n}.`),
      H(
        num("De combien de commandes les ventes augmentent-elles chaque mois, d'après ce modèle ?", a, `Le coefficient directeur de la droite est ${a}.`, {
          unit: 'commandes'
        }),
        'Regarder le coefficient directeur.'
      ),
      H(
        M(
          `À partir de quel mois peut-on prévoir ${g} commandes ?`,
          (f?: any) => row(`${a}${X_} + ${b} = ${f(g)}`, `${a}${X_} = ${f(g - b)}`, `${X_} = ${f(k)}`),
          `${g} − ${b} = ${g - b}<br>${FR(g - b, a)} = ${k}`
        ),
        `Résoudre une équation avec ${V('y')} = ${g}.`
      ),
      H(
        num(`Estimer le chiffre d'affaires du mois ${n}.`, y * u, `${y} × ${u} = ${nf(y * u)} €`, { unit: '€' }),
        'Multiplier le nombre de commandes estimé par le montant moyen.'
      )
    ]
  };
});
ex('x_refroid', "Suivre le refroidissement d'une pièce", '🔥', ['terminale'], () => {
  const T: any = pick([600, 700, 800, 900]),
    q: any = pick([0.9, 0.92, 0.95]),
    k: any = pick([5, 10]),
    v: any = T * q ** k,
    s: any = pick([100, 200]),
    t: any = Math.log(s / T) / Math.log(q);
  return {
    intro: `Après soudage, une pièce métallique refroidit. Sa température en °C, au bout de ${V('t')} minutes, est modélisée par ${V('f')}(${V('t')}) = ${T} × ${nf(q)}<sup>${V('t')}</sup>, tant que la pièce est plus chaude que l'atelier.`,
    parts: [
      H(
        num('Quelle est la température de la pièce au départ ?', T, `${V('f')}(0) = ${T} × ${nf(q)}<sup>0</sup> = ${T} °C`, { unit: '°C' }),
        `Remplacer ${V('t')} par 0.`
      ),
      H(
        num(`Calculer la température au bout de ${k} minutes. Arrondir à l'unité.`, rnd(v), `${T} × ${nf(q)}<sup>${k}</sup> ≈ ${nf(v, 0)} °C`, {
          unit: '°C',
          round: 0
        }),
        `Calculer d'abord ${nf(q)}<sup>${k}</sup>.`
      ),
      H(
        qcm(
          'Quel est le sens de variation de la fonction ?',
          'décroissante',
          ['croissante', 'constante'],
          `${nf(q)} est compris entre 0 et 1 : la fonction est décroissante.`
        ),
        `Comparer ${nf(q)} à 1.`
      ),
      H(
        num('De quel pourcentage la température baisse-t-elle chaque minute ?', rnd((1 - q) * 100), `1 − ${nf(q)} = ${nf(1 - q)} = ${nf((1 - q) * 100, 0)} %`, {
          unit: '%'
        }),
        'Le coefficient multiplicateur est 1 − le taux.'
      ),
      H(
        num(
          `Au bout de combien de minutes la température est-elle égale à ${s} °C ? Arrondir au dixième.`,
          rnd(t, 1),
          `${nf(q)}<sup>${V('t')}</sup> = ${FR(s, T)}<br>${V('t')} = ${FR(`log(${FR(s, T)})`, `log(${nf(q)})`)} ≈ ${nf(t, 1)} min`,
          { unit: 'min', round: 1 }
        ),
        `Résoudre ${T} × ${nf(q)}<sup>${V('t')}</sup> = ${s} avec le logarithme.`
      )
    ]
  };
});

/* difficulté : 1 = facile, 2 = moyen, 3 = difficile */
export const DIF: any = {
  1: 'x_soldes x_diag x_recette x_facture x_scratch x_roue x_taxi x_suite x_evols x_portail x_place x_ventes',
  3: 'x_echelle x_piscine x_thales x_terrain x_sortie x_ville x_cuve x_tole x_benef x_gouttiere x_expo x_refroid x_deg3'
};
for (const id in EX) EX[id].dif = 2;
for (const n in DIF)
  DIF[n].split(' ').forEach((id?: any) => {
    EX[id].dif = +n;
  });
