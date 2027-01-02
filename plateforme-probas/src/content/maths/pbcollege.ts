/* Contenu migré depuis Maths en série (src/pbcollege.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { V, pick, FR, num, R, nf, rnd, qcm, gcd, poly } from './content';
import { ex, H, EX } from './exos';
import { M, row, droite, cite, frac } from './figures';
import { PIT, PI, symFig, parFig, opA, paraFig, fq, rat, decF, decT, FXN } from './nouveau';
import { sum } from './brevet';
import { PB } from './problemes';
/* ===== Problèmes pour les parcours 6e, 5e, 4e et 3e ===== */
(() => {
  const P6: any = ['sixieme'],
    x: any = V('x');
  /* 6e */
  ex('x_gouter', 'Préparer un goûter', '🍰', P6, () => {
    const n: any = pick([12, 24, 36]),
      L: any = pick([2, 3, 4]),
      c: any = n / 4,
      t: any = n / 3,
      r: any = n - c - t;
    return {
      intro: `Pour un goûter, on prépare ${n} crêpes et ${L} litres de jus. ${FR(1, 4)} des crêpes sont au sucre, ${FR(1, 3)} au chocolat et les autres à la confiture.`,
      parts: [
        H(num('Combien de crêpes sont au sucre ?', c, `${FR(n, 4)} = ${c}`), "Prendre un quart, c'est partager en 4."),
        H(num('Combien de crêpes sont au chocolat ?', t, `${FR(n, 3)} = ${t}`), "Prendre un tiers, c'est partager en 3."),
        H(num('Combien de crêpes sont à la confiture ?', r, `${n} − ${c} − ${t} = ${r}`), 'Enlever les crêpes au sucre et au chocolat.'),
        H(num(`Écrire ${FR(1, 4)} de litre sous forme décimale.`, 0.25, `${FR(1, 4)} = 0,25`, { unit: 'L' }), 'La moitié de 0,5'),
        H(
          num(
            `Un verre contient ${FR(1, 4)} de litre. Combien de verres peut-on remplir avec les ${L} litres de jus ?`,
            4 * L,
            `4 verres par litre : 4 × ${L} = ${4 * L}`
          ),
          'Combien de quarts y a-t-il dans un litre ?'
        )
      ]
    };
  });
  ex('x_matinee', 'Organiser une matinée au cinéma', '🎬', P6, () => {
    const h: any = pick([9, 10]),
      m: any = pick([10, 15, 20]),
      d: any = pick([95, 105, 110]),
      p: any = pick([10, 15]),
      f: any = 60 * h + m + p + d,
      hd: any = Math.floor(d / 60);
    return {
      intro: `Une séance commence à ${h} h ${m}. Il y a d'abord ${p} minutes de publicité, puis le film, qui dure ${d} minutes.`,
      parts: [
        H(
          M('Convertir la durée du film.', (f_?: any) => row(`${d} min = ${f_(hd)} h ${f_(d % 60)} min`), `${d} = 60 × ${hd} + ${d % 60}`),
          'Une heure vaut 60 minutes.'
        ),
        H(
          M('À quelle heure le film commence-t-il ?', (f_?: any) => row(`${f_(h)} h ${f_(m + p)}`), `${m} + ${p} = ${m + p}`),
          'Ajouter la durée de la publicité.'
        ),
        H(
          M(
            'À quelle heure le film se termine-t-il ?',
            (f_?: any) => row(`${f_(Math.floor(f / 60))} h ${f_(f % 60)}`),
            `${h} h ${m + p} + ${hd} h ${d % 60} min = ${Math.floor(f / 60)} h ${String(f % 60).padStart(2, '0')}`
          ),
          "Ajouter d'abord les heures, puis les minutes."
        ),
        H(num('Combien de minutes la séance dure-t-elle en tout ?', p + d, `${p} + ${d} = ${p + d} min`, { unit: 'min' }), 'Publicité et film')
      ]
    };
  });
  ex('x_piste', 'Aménager un terrain de jeux', '🛝', P6, () => {
    const L: any = R(12, 20),
      l: any = R(6, 10),
      d: any = pick([2, 3, 4, 5]),
      g: any = pick([10, 20]);
    return {
      intro: `Un terrain rectangulaire mesure ${L} m sur ${l} m. Un bac à sable rond de ${d} m de diamètre est placé au milieu. On clôture le terrain et on borde le bac à sable.`,
      parts: [
        H(
          num('Calculer le périmètre du terrain.', 2 * (L + l), `2 × (${L} + ${l}) = ${2 * (L + l)} m`, { unit: 'm' }),
          'Ajouter la longueur et la largeur, puis doubler.'
        ),
        H(
          num(`La clôture coûte ${g} € le mètre. Calculer son prix.`, 2 * (L + l) * g, `${2 * (L + l)} × ${g} = ${nf(2 * (L + l) * g)} €`, { unit: '€' }),
          "Multiplier le périmètre par le prix d'un mètre."
        ),
        H(
          num(`Calculer la longueur de la bordure du bac à sable.${PIT}`, rnd(d * PI, 2), `3,14 × ${d} = ${nf(d * PI)} m`, { unit: 'm' }),
          "Longueur d'un cercle : π × diamètre"
        ),
        H(
          num(
            'La bordure se vend par mètre entier. Combien de mètres faut-il acheter ?',
            Math.ceil(d * PI),
            `${nf(d * PI)} m : il faut ${Math.ceil(d * PI)} m.`,
            { unit: 'm' }
          ),
          'Arrondir au mètre supérieur.'
        )
      ]
    };
  });
  ex('x_masque', 'Découper un masque', '🎭', P6, () => {
    const d: any = R(2, 5),
      o: any = R(2, 4),
      a: any = R(4, 9),
      g: any = R(30, 70);
    return {
      intro:
        "On dessine la moitié d'un masque, puis on la complète par symétrie par rapport à la droite (d). Le point A est le centre de l'œil gauche. Un carreau correspond à 1 cm.",
      fig: symFig(d, o),
      parts: [
        H(
          num("À quelle distance de la droite (d) se trouve le centre de l'œil droit ?", d, `A est à ${d} cm de (d). L'autre œil est à la même distance.`, {
            unit: 'cm'
          }),
          "La distance à l'axe est conservée."
        ),
        H(
          num('Quelle est la distance entre les centres des deux yeux ?', 2 * d, `${d} + ${d} = ${2 * d} cm`, { unit: 'cm' }),
          "Ajouter les deux distances à l'axe."
        ),
        H(
          num(`Le bord gauche du masque mesure ${a} cm. Combien mesure le bord droit ?`, a, 'La symétrie conserve les longueurs.', { unit: 'cm' }),
          'Penser au pliage.'
        ),
        H(
          num(`Le coin gauche forme un angle de ${g}°. Quel angle forme le coin droit ?`, g, 'La symétrie conserve les angles.', { unit: '°' }),
          'Penser au pliage.'
        ),
        H(
          qcm(
            "Sur la figure, on ajoute un petit carré à l'endroit où le segment qui relie les deux yeux coupe (d). Que signifie ce code ?",
            'Les droites sont perpendiculaires.',
            ['Les longueurs sont égales.', 'Les droites sont parallèles.'],
            'Un petit carré indique un angle droit.'
          ),
          "Ce code ressemble au coin d'une équerre."
        )
      ]
    };
  });
  ex('x_enigme', 'Traduire une énigme', '🔍', P6, () => {
    const n: any = 2 * R(3, 12),
      a: any = R(2, 9);
    return {
      intro: `Un cadenas s'ouvre avec un code. Le nombre de départ est ${n}.`,
      parts: [
        H(num('Premier nombre du code : calculer le double du nombre de départ.', 2 * n, `2 × ${n} = ${2 * n}`), 'Le double : deux fois'),
        H(num('Deuxième nombre du code : calculer la moitié du nombre de départ.', n / 2, `${FR(n, 2)} = ${n / 2}`), 'La moitié : partager en 2'),
        H(
          num('Troisième nombre du code : donner le successeur du nombre de départ.', n + 1, `${n} + 1 = ${n + 1}`),
          'Le successeur est le nombre entier juste après.'
        ),
        H(
          num(
            `Dernier nombre du code : calculer la somme du triple du nombre de départ et de ${a}.`,
            3 * n + a,
            `3 × ${n} = ${3 * n}<br>${3 * n} + ${a} = ${3 * n + a}`
          ),
          "Calculer d'abord le triple."
        )
      ]
    };
  });
  ex('x_regle', 'Lire un thermomètre de cuisine', '🌡️', P6, () => {
    const a: any = pick([20, 30, 40]),
      k: any = R(1, 4),
      j: any = R(6, 9),
      d: any = droite({
        a,
        n: 10,
        step: 2,
        lab: [0, 5, 10],
        pts: [
          [k, 'A'],
          [j, 'B']
        ]
      });
    return {
      intro:
        "Cette graduation est celle d'un thermomètre de cuisine, en degrés Celsius. Le point A est la température au début de la cuisson, le point B celle de la fin.",
      fig: d.html,
      parts: [
        H(
          num("Combien vaut l'intervalle entre deux traits ?", 2, `Il y a 5 intervalles entre ${a} et ${a + 10} : ${FR(10, 5)} = 2`, { unit: '°C' }),
          'Compter les intervalles entre deux nombres écrits.'
        ),
        H(num('Lire la température au point A.', a + 2 * k, `${a} + ${k} × 2 = ${a + 2 * k} °C`, { unit: '°C' }), 'Partir du nombre écrit à gauche.'),
        H(num('Lire la température au point B.', a + 2 * j, `${a} + ${j} × 2 = ${a + 2 * j} °C`, { unit: '°C' }), 'Partir du nombre écrit juste avant B.'),
        H(
          num('De combien de degrés la température a-t-elle augmenté ?', 2 * (j - k), `${a + 2 * j} − ${a + 2 * k} = ${2 * (j - k)} °C`, { unit: '°C' }),
          'Soustraire les deux températures.'
        )
      ]
    };
  });
  ex('x_car', 'Réserver des cars', '🚌', P6, () => {
    const b: any = pick([48, 50, 52]),
      q: any = R(2, 4),
      r: any = R(5, 40),
      n: any = b * q + r,
      p: any = pick([200, 300, 400]);
    return {
      intro: `${n} personnes partent en voyage. Chaque car contient ${b} places et coûte ${p} €.`,
      parts: [
        H(
          M(
            `Compléter la division euclidienne de ${n} par ${b}.`,
            (f?: any) => row(`${n} = ${b} × ${f(q)} + ${f(r)}`),
            `${b} × ${q} = ${b * q}<br>${n} − ${b * q} = ${r}`
          ),
          `Chercher combien de fois ${b} est contenu dans ${n}.`
        ),
        H(
          num('Combien de cars faut-il réserver ?', q + 1, `${q} cars sont pleins et il reste ${r} personnes : il faut ${q + 1} cars.`),
          'Personne ne doit rester sur le trottoir.'
        ),
        H(num('Combien de places restent libres dans le dernier car ?', b - r, `${b} − ${r} = ${b - r}`), 'Le dernier car contient les personnes restantes.'),
        H(num('Calculer le prix total.', (q + 1) * p, `${q + 1} × ${p} = ${nf((q + 1) * p)} €`, { unit: '€' }), 'Compter tous les cars réservés.')
      ]
    };
  });
  /* 5e */
  ex('x_pas', 'Suivre son nombre de pas', '👟', ['cinquieme'], () => {
    let s: any;
    do s = Array.from({ length: 5 }, () => R(40, 95) * 100);
    while (sum(s) % 500 || new Set(s).size < 5);
    const m: any = sum(s) / 5,
      t: any = 8000,
      n: any = s.filter((v?: any) => v > m).length,
      d: any = m + pick([600, 1200, 300]);
    return {
      intro: `Une montre connectée a compté les pas de cinq journées :${cite(s.map((v?: any) => nf(v)).join(' ; '))}`,
      parts: [
        H(num('Calculer le nombre total de pas.', sum(s), `${s.map((v?: any) => nf(v)).join(' + ')} = ${nf(sum(s))}`), 'Ajouter les cinq valeurs.'),
        H(num('Calculer le nombre moyen de pas par jour.', m, `${FR(nf(sum(s)), 5)} = ${nf(m)}`), 'Diviser le total par le nombre de jours.'),
        H(num('Combien de journées sont au-dessus de cette moyenne ?', n, `On compare chaque valeur à ${nf(m)}.`), 'Comparer chaque valeur à la moyenne.'),
        H(
          num(
            `Le sixième jour, la montre compte ${nf(d)} pas. Calculer la nouvelle moyenne.`,
            (sum(s) + d) / 6,
            `${nf(sum(s))} + ${nf(d)} = ${nf(sum(s) + d)}<br>${FR(nf(sum(s) + d), 6)} = ${nf((sum(s) + d) / 6)}`
          ),
          'Il y a maintenant 6 valeurs.'
        )
      ]
    };
  });
  ex('x_etagere', 'Poser une étagère', '🪚', ['cinquieme'], () => {
    const a: any = R(50, 70);
    return {
      intro: `Une barre oblique soutient deux étagères, représentées par les droites (d₁) et (d₂). L'étagère du haut fait un angle de ${a}° avec la barre.`,
      fig: parFig([opA('P', 2, a), opA('Q', 0, a, '?')]),
      parts: [
        H(
          qcm(
            'Quel est le nom des deux angles marqués ?',
            'angles alternes internes',
            ['angles correspondants', 'angles opposés par le sommet'],
            "Ils sont entre les deux droites, de part et d'autre de la sécante."
          ),
          'Regarder leur position par rapport aux deux droites.'
        ),
        H(
          num(
            "On veut que les étagères soient parallèles. Combien doit mesurer l'angle marqué « ? » ?",
            a,
            `Les angles alternes internes doivent être égaux : ${a}°.`,
            { unit: '°' }
          ),
          'Utiliser la propriété des droites parallèles.'
        ),
        H(
          num("Combien mesure alors l'autre angle, de l'autre côté de la barre, au-dessus de l'étagère du bas ?", 180 - a, `180 − ${a} = ${180 - a}°`, {
            unit: '°'
          }),
          'Les deux angles forment un angle plat.'
        ),
        H(
          qcm(`Après la pose, on mesure ${a - 2}° en bas. Les étagères sont-elles parallèles ?`, 'non', ['oui', 'non'], `${a - 2} et ${a} sont différents.`),
          'Comparer les deux angles.'
        )
      ]
    };
  });
  ex('x_parking', 'Tracer une place de parking', '🅿️', ['cinquieme'], () => {
    const b: any = pick([5, 6]),
      h: any = pick([2.5, 3]),
      c: any = rnd(h + 0.5, 1),
      n: any = R(8, 15),
      A: any = rnd(b * h, 2);
    return {
      intro: `Une place de parking en biais a la forme du parallélogramme ABCD : AB = ${b} m, BC = ${nf(c)} m, et la hauteur relative à [AB] mesure ${nf(h)} m.`,
      fig: paraFig({ ab: b + ' m', bc: nf(c) + ' m', h: nf(h) + ' m' }),
      parts: [
        H(
          M('Compléter les longueurs des deux autres côtés.', (f?: any) => row(`DC = ${f(b)} m`, `AD = ${f(c)} m`), 'Les côtés opposés ont la même longueur.'),
          'Chercher le côté opposé.'
        ),
        H(
          num(
            'Quelle longueur de bande blanche faut-il pour faire le tour de la place ?',
            rnd(2 * (b + c), 2),
            `2 × (${b} + ${nf(c)}) = ${nf(2 * (b + c))} m`,
            { unit: 'm' }
          ),
          "C'est le périmètre."
        ),
        H(num("Calculer l'aire de la place.", A, `${b} × ${nf(h)} = ${nf(A)} m²`, { unit: 'm²' }), 'base × hauteur'),
        H(
          num(`Le parking compte ${n} places identiques. Calculer l'aire totale à goudronner.`, rnd(A * n, 2), `${nf(A)} × ${n} = ${nf(A * n)} m²`, {
            unit: 'm²'
          }),
          "Multiplier l'aire d'une place."
        )
      ]
    };
  });
  /* 4e */
  ex('x_verger', 'Partager un verger', '🍎', ['quatrieme'], () => {
    const [a, b, c, d]: any = pick([
        [2, 3, 3, 4],
        [3, 4, 2, 5],
        [3, 5, 2, 3],
        [4, 5, 1, 2]
      ]),
      T: any = b * d * pick([20, 30, 40]),
      g: any = gcd(a * c, b * d);
    return {
      intro: `Un verger compte ${T} arbres. Les pommiers représentent ${FR(a, b)} des arbres. ${FR(c, d)} des pommiers donnent des pommes rouges.`,
      parts: [
        H(
          frac('Quelle fraction des arbres du verger donne des pommes rouges ?', a * c, b * d, `${FR(c, d)} × ${FR(a, b)} = ${fq(c, d, a, b)}`),
          "Prendre une fraction d'une fraction : multiplier."
        ),
        H(num('Combien y a-t-il de pommiers ?', (T * a) / b, `${FR(a, b)} × ${T} = ${(T * a) / b}`), "Prendre une fraction du nombre total d'arbres."),
        H(
          num("Combien d'arbres donnent des pommes rouges ?", (T * a * c) / b / d, `${FR(c, d)} × ${(T * a) / b} = ${(T * a * c) / b / d}`),
          'Partir du nombre de pommiers.'
        ),
        H(
          num(
            `On récolte 60 kg de pommes rouges. Combien de sachets de ${FR(3, 4)} de kilogramme peut-on remplir ?`,
            80,
            `60 × ${FR(4, 3)} = ${FR(240, 3)} = 80`
          ),
          "Diviser par une fraction, c'est multiplier par son inverse."
        )
      ]
    };
  });
  ex('x_serre', 'Construire une serre', '⛺', ['quatrieme'], () => {
    const c: any = pick([3, 6]),
      h: any = pick([2, 3]),
      t: any = pick([1, 2]),
      B: any = c * c,
      V1: any = B * h,
      V2: any = (B * t) / 3;
    return {
      intro: `Une serre a une base carrée de ${c} m de côté. Ses murs sont verticaux et mesurent ${h} m de haut. Son toit est une pyramide de ${t} m de hauteur.`,
      parts: [
        H(num("Calculer l'aire du sol.", B, `${c} × ${c} = ${B} m²`, { unit: 'm²' }), 'Le sol est un carré.'),
        H(num('Calculer le volume de la partie basse.', V1, `${B} × ${h} = ${V1} m³`, { unit: 'm³' }), "C'est un pavé droit."),
        H(
          num('Calculer le volume du toit.', V2, `${FR(`${B} × ${t}`, 3)} = ${V2} m³`, { unit: 'm³' }),
          'Diviser par 3 le volume du pavé de même base et de même hauteur.'
        ),
        H(num('Calculer le volume total.', V1 + V2, `${V1} + ${V2} = ${V1 + V2} m³`, { unit: 'm³' }), 'Ajouter les deux volumes.')
      ]
    };
  });
  ex('x_peinture', 'Mélanger des peintures', '🎨', ['quatrieme'], () => {
    const [a, b]: any = rat(),
      k: any = pick([2, 3, 4]),
      T: any = (a + b) * k,
      m: any = R(2, 4);
    return {
      intro: `Pour obtenir un vert, on mélange du bleu et du jaune selon le ratio ${a} : ${b}. On veut ${T} litres de vert.`,
      parts: [
        H(num('Combien de parts le mélange contient-il ?', a + b, `${a} + ${b} = ${a + b}`), 'Ajouter les deux nombres du ratio.'),
        H(num("Quel est le volume d'une part, en litres ?", k, `${FR(T, a + b)} = ${k} L`, { unit: 'L' }), 'Partager le volume total.'),
        H(
          M(
            'Calculer les volumes nécessaires.',
            (f?: any) => row(`bleu : ${f(a * k)} L`, `jaune : ${f(b * k)} L`),
            `${a} × ${k} = ${a * k} L<br>${b} × ${k} = ${b * k} L`
          ),
          "Multiplier par le volume d'une part."
        ),
        H(
          num(
            `Il ne reste que ${a * m} L de bleu et beaucoup de jaune. Quel volume de vert peut-on préparer au maximum ?`,
            (a + b) * m,
            `Une part : ${FR(a * m, a)} = ${m} L<br>${a + b} × ${m} = ${(a + b) * m} L`,
            { unit: 'L' }
          ),
          "Calculer d'abord le volume d'une part de bleu."
        )
      ]
    };
  });
  /* 3e */
  ex('x_bouquets', 'Composer des bouquets', '💐', ['troisieme'], () => {
    const [k, a, b]: any = pick([
        [12, 5, 7],
        [14, 5, 9],
        [15, 4, 7],
        [18, 5, 7],
        [21, 4, 5]
      ]),
      A: any = a * k,
      B: any = b * k,
      p: any = pick([8, 9, 12]);
    return {
      intro: `Un fleuriste a ${A} roses et ${B} tulipes. Il veut composer le plus grand nombre possible de bouquets identiques, en utilisant toutes les fleurs.`,
      parts: [
        H(
          num(`Décomposer ${A} en facteurs premiers. Quel est son plus grand facteur premier ?`, Math.max(...decF(A)), `${A} = ${decT(A)}`),
          'Diviser par 2, puis par 3, puis par 5…'
        ),
        H(
          num(`Décomposer ${B} en facteurs premiers. Quel est son plus grand facteur premier ?`, Math.max(...decF(B)), `${B} = ${decT(B)}`),
          "Diviser par les nombres premiers, dans l'ordre."
        ),
        H(
          num('Combien de bouquets peut-il composer ?', k, `Facteurs communs : ${decT(k)} = ${k}`),
          'Multiplier tous les facteurs communs aux deux décompositions.'
        ),
        H(
          M("Donner la composition d'un bouquet.", (f?: any) => row(`roses : ${f(a)}`, `tulipes : ${f(b)}`), `${FR(A, k)} = ${a}<br>${FR(B, k)} = ${b}`),
          'Partager les fleurs entre les bouquets.'
        ),
        H(num(`Un bouquet est vendu ${p} €. Calculer la recette.`, p * k, `${k} × ${p} = ${p * k} €`, { unit: '€' }), 'Multiplier par le nombre de bouquets.')
      ]
    };
  });
  ex('x_extension', 'Agrandir une pièce carrée', '🏗️', ['troisieme'], () => {
    const a: any = R(2, 5),
      b: any = R(1, a - 1),
      v: any = R(4, 8);
    return {
      intro: `Une pièce carrée a un côté de ${x} mètres. On l'agrandit de ${a} m dans un sens et de ${b} m dans l'autre.`,
      parts: [
        H(
          qcm(
            "Quelle expression donne l'aire de la nouvelle pièce ?",
            `(${x} + ${a})(${x} + ${b})`,
            [`${x}<sup>2</sup> + ${a * b}`, `(${x} + ${a + b})<sup>2</sup>`],
            'longueur × largeur'
          ),
          'Écrire la nouvelle longueur, puis la nouvelle largeur.'
        ),
        H(
          M(
            'Développer et réduire cette expression.',
            (f?: any) => row(`${x}<sup>2</sup> + ${f(a + b)}${x} + ${f(a * b)}`),
            `${x}<sup>2</sup> + ${b === 1 ? '' : b}${x} + ${a}${x} + ${a * b} = ${poly([1, a + b, a * b])}`
          ),
          'Calculer quatre produits.'
        ),
        H(
          num(
            `Calculer la nouvelle aire pour ${x} = ${v}.`,
            (v + a) * (v + b),
            `(${v} + ${a}) × (${v} + ${b}) = ${v + a} × ${v + b} = ${(v + a) * (v + b)} m²`,
            { unit: 'm²' }
          ),
          `Remplacer ${x} par ${v}.`
        ),
        H(
          num(
            `De combien l'aire a-t-elle augmenté pour ${x} = ${v} ?`,
            (a + b) * v + a * b,
            `Ancienne aire : ${v}<sup>2</sup> = ${v * v} m²<br>${(v + a) * (v + b)} − ${v * v} = ${(a + b) * v + a * b} m²`,
            { unit: 'm²' }
          ),
          "Soustraire l'aire du carré de départ."
        )
      ]
    };
  });
  ex('x_ballon', "Étudier la trajectoire d'un ballon", '⚽', ['troisieme'], () => {
    const d: any = 2 * R(5, 12),
      t: any = V('d');
    return {
      intro: `Un ballon est frappé au sol. À une distance horizontale ${x}, en mètres, sa hauteur est donnée par ${nf(0.1)}${x}(${d} − ${x}).`,
      parts: [
        H(
          num('Calculer la hauteur du ballon à 2 m du départ.', rnd(0.2 * (d - 2), 2), `0,1 × 2 × (${d} − 2) = 0,2 × ${d - 2} = ${nf(0.2 * (d - 2))} m`, {
            unit: 'm'
          }),
          `Remplacer ${x} par 2.`
        ),
        H(
          M(
            "Le ballon est au sol quand sa hauteur est nulle. Résoudre l'équation produit nul.",
            (f?: any) => row(`${x} = ${f(0)} ou ${x} = ${f(d)}`),
            `0,1${x} = 0 donne ${x} = 0.<br>${d} − ${x} = 0 donne ${x} = ${d}.`
          ),
          "Un produit est nul quand l'un des facteurs est nul."
        ),
        H(
          num('À quelle distance du départ le ballon retombe-t-il ?', d, 'La solution 0 correspond au départ.', { unit: 'm' }),
          'Choisir la solution qui convient.'
        ),
        H(
          num(
            'Le ballon est au plus haut au milieu de son trajet. Calculer cette hauteur.',
            rnd((0.1 * d * d) / 4, 2),
            `Milieu : ${FR(d, 2)} = ${d / 2} m<br>0,1 × ${d / 2} × ${d / 2} = ${nf((0.1 * d * d) / 4)} m`,
            { unit: 'm' }
          ),
          `Remplacer ${x} par la moitié de la distance totale.`
        )
      ]
    };
  });
  ex('x_carburant', 'Prévoir un budget carburant', '⛽', ['troisieme'], () => {
    const c: any = pick([5, 6, 8]),
      p: any = pick([1.5, 1.8, 2]),
      k: any = rnd(c * p, 1),
      D: any = pick([200, 300, 400, 500]),
      B: any = 10 * k;
    return {
      intro: `Une voiture consomme ${c} litres pour 100 km. Un litre de carburant coûte ${nf(p)} €. ${FXN}(${x}) est le prix du carburant, en euros, pour ${x} centaines de kilomètres.`,
      parts: [
        H(
          num('Calculer le prix du carburant pour 100 km.', k, `${c} × ${nf(p)} = ${nf(k)} €`, { unit: '€' }),
          "Multiplier le nombre de litres par le prix d'un litre."
        ),
        H(
          M(
            "Compléter l'expression de la fonction.",
            (f?: any) => row(`${FXN}(${x}) = ${f(k)}${x}`),
            `Le prix est proportionnel à la distance. Le coefficient est ${nf(k)}.`
          ),
          "C'est une fonction linéaire."
        ),
        H(
          num(`Calculer le prix pour ${D} km.`, rnd((k * D) / 100, 2), `${D} km : ${x} = ${D / 100}<br>${nf(k)} × ${D / 100} = ${nf((k * D) / 100)} €`, {
            unit: '€'
          }),
          `Attention, ${x} compte les centaines de kilomètres.`
        ),
        H(
          num(
            `Quelle distance, en kilomètres, peut-on parcourir avec ${nf(B)} € ?`,
            1000,
            `${nf(k)}${x} = ${nf(B)} donne ${x} = 10, soit 10 × 100 = 1 000 km.`,
            { unit: 'km' }
          ),
          "Chercher l'antécédent, puis convertir."
        )
      ]
    };
  });
  ex('x_maquette', 'Passer de la maquette à la réalité', '🚗', ['troisieme'], () => {
    const k: any = pick([10, 20]),
      L: any = R(15, 24),
      A: any = R(3, 9),
      v: any = pick([2, 3, 4, 5]);
    return {
      intro: `La maquette d'une caravane est à l'échelle ${FR(1, k)}. Elle mesure ${L} cm de long. Une vitre a une aire de ${A} cm² et le réservoir d'eau contient ${v} cm³.`,
      parts: [
        H(
          num('Calculer la longueur réelle, en mètres.', rnd((L * k) / 100, 2), `${L} × ${k} = ${L * k} cm = ${nf((L * k) / 100)} m`, { unit: 'm' }),
          `La réalité est ${k} fois plus grande.`
        ),
        H(num('Par combien faut-il multiplier une aire de la maquette ?', k * k, `${k}<sup>2</sup> = ${k * k}`), 'Utiliser le carré du coefficient.'),
        H(
          num("Calculer l'aire réelle de la vitre, en cm².", A * k * k, `${A} × ${k * k} = ${nf(A * k * k)} cm²`, { unit: 'cm²' }),
          "Multiplier l'aire de la maquette."
        ),
        H(
          num(
            'Calculer le volume réel du réservoir, en litres.',
            (v * k ** 3) / 1000,
            `${v} × ${k}<sup>3</sup> = ${v} × ${nf(k ** 3)} = ${nf(v * k ** 3)} cm³<br>1 L = 1 000 cm³ : ${(v * k ** 3) / 1000} L`,
            { unit: 'L' }
          ),
          'Utiliser le cube du coefficient, puis convertir.'
        )
      ]
    };
  });
  ex('x_loterie', 'Étudier un jeu à deux épreuves', '🎪', ['troisieme'], () => {
    const a: any = R(1, 3),
      n: any = pick([4, 5]),
      c: any = 1,
      m: any = pick([2, 3, 4]),
      N: any = n * m * pick([5, 10]);
    return {
      intro: `Pour gagner le gros lot, il faut obtenir un secteur vert sur une roue de ${n} secteurs égaux, dont ${a} ${a > 1 ? 'sont verts' : 'est vert'}, puis tirer la clé qui ouvre la vitrine parmi ${m} clés.`,
      parts: [
        H(
          num("Un résultat est formé d'un secteur et d'une clé. Combien de résultats sont possibles ?", n * m, `${n} × ${m} = ${n * m}`),
          'Chaque secteur peut être suivi de chaque clé.'
        ),
        H(
          frac(
            'Calculer la probabilité de gagner le gros lot.',
            a,
            n * m,
            `${a} ${a > 1 ? 'secteurs verts' : 'secteur vert'} et une seule bonne clé : ${a} ${a > 1 ? 'résultats favorables' : 'résultat favorable'} sur ${n * m}`
          ),
          "Compter les résultats formés d'un secteur vert et de la bonne clé."
        ),
        H(
          frac('Calculer la probabilité de ne pas gagner le gros lot.', n * m - a, n * m, `1 − ${FR(a, n * m)} = ${FR(n * m - a, n * m)}`),
          "C'est l'événement contraire."
        ),
        H(
          num(`On compte ${N} joueurs. Combien de gros lots peut-on prévoir ?`, (N * a) / (n * m), `${FR(a, n * m)} × ${N} = ${(N * a) / (n * m)}`),
          'Multiplier le nombre de personnes par la probabilité.'
        )
      ]
    };
  });
  'x_enigme x_gouter x_regle x_car x_etagere x_pas'.split(' ').forEach((i?: any) => {
    EX[i].dif = 1;
  });
  'x_matinee x_piste x_masque x_parking x_verger x_serre x_peinture x_bouquets x_extension x_carburant x_loterie'.split(' ').forEach((i?: any) => {
    EX[i].dif = 2;
  });
  'x_ballon x_maquette'.split(' ').forEach((i?: any) => {
    EX[i].dif = 3;
  });
  Object.entries({ x_evols: 'troisieme', x_visites: 'troisieme', x_taxi: 'troisieme', x_rampe: 'troisieme', x_notes: 'quatrieme' }).forEach(([i, c]: any) =>
    EX[i].courses.push(c)
  );
  const plus: any = {
    b_fracdec: 'x_gouter',
    frac_quant: 'x_gouter',
    b_durees: 'x_matinee',
    b_perim: 'x_piste',
    n_cercle: 'x_piste',
    n_symaxe: 'x_masque',
    b_codage: 'x_masque',
    b_vocab: 'x_enigme',
    b_droite: 'x_regle',
    n_diveucl: 'x_car x_lots',
    n_hasard: 'x_roue',
    moyenne: 'x_pas',
    n_parall: 'x_etagere',
    n_parallelo: 'x_parking',
    n_fracmul: 'x_verger',
    n_pyram: 'x_serre',
    n_ratio: 'x_peinture',
    n_premiers: 'x_bouquets',
    n_dbl: 'x_extension',
    n_nul: 'x_ballon',
    n_lin: 'x_carburant',
    n_agr: 'x_maquette',
    n_deux: 'x_loterie'
  };
  for (const k in plus) PB[k] = (PB[k] ? PB[k] + ' ' : '') + plus[k];
})();
