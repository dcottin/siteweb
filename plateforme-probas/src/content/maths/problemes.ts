/* Contenu migré depuis Maths en série (src/problemes.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { ex, H, puces, EX } from './exos';
import { some, tab, order, M, row, frac, vf, droite, isoFig, croixFig, solFig, repere, place, RAC } from './figures';
import { PRENOMS, R, rnd, nf, qcm, num, pick, gcd, FR, V, U, P, COURSES } from './content';
import { duo, tempY, tempF } from './niveaux';
import { X_ } from './rappels';
import { de_ } from './texte';
import { rectF, REP, sum } from './brevet';
import { IX } from './situations';
/* ===== Problèmes : une situation par notion, et leur place dans les chapitres ===== */
ex('x_releve', 'Comparer des performances', '🏅', ['brevet', 'college'], () => {
  const n: any = some(PRENOMS, 4),
    b: any = R(3, 5),
    d: any = some([0.08, 0.2, 0.35, 0.5, 0.09, 0.41, 0.3, 0.14], 4),
    t: any = d.map((x?: any) => rnd(b + x, 2)),
    o: any = n.map((x?: any, i?: any) => [x, t[i]]).sort((p?: any, q?: any) => q[1] - p[1]),
    s: any = rnd(b + 0.25, 2),
    k: any = t.filter((x?: any) => x > s).length;
  return {
    intro: `Quatre élèves notent la longueur de leur meilleur saut.${tab([
      ['Élève', ...n],
      ['Saut (m)', ...t.map((x?: any) => nf(x))]
    ])}`,
    parts: [
      H(
        qcm(
          'Qui a réalisé le saut le plus long ?',
          o[0][0],
          n,
          `On écrit deux chiffres après la virgule :<br>${o.map((x?: any) => nf(x[1], 2)).join(' &gt; ')}`
        ),
        'Écrire tous les nombres avec deux chiffres après la virgule.'
      ),
      H(
        order(
          'Ranger les élèves du saut le plus long au saut le plus court.',
          o.map((x?: any) => x[0]),
          o.map((x?: any) => nf(x[1], 2)).join(' &gt; ')
        ),
        "Comparer d'abord les dixièmes, puis les centièmes."
      ),
      H(
        num(
          "Calculer l'écart entre le meilleur saut et le moins bon.",
          rnd(o[0][1] - o[3][1], 2),
          `${nf(o[0][1], 2)} − ${nf(o[3][1], 2)} = ${nf(o[0][1] - o[3][1])} m`,
          { unit: 'm' }
        ),
        'Soustraire le plus petit nombre du plus grand.'
      ),
      H(
        num(`Il faut dépasser ${nf(s)} m pour être en finale. Combien d'élèves sont en finale ?`, k, `Sauts supérieurs à ${nf(s)} m : ${k}`),
        `Comparer chaque saut à ${nf(s, 2)}.`
      )
    ]
  };
});
ex('x_sondage', 'Exploiter un sondage', '🗳️', ['brevet', 'college'], () => {
  const N: any = pick([200, 400, 600, 800]),
    [a, b]: any = pick([
      [1, 4],
      [1, 5],
      [2, 5],
      [3, 10]
    ]),
    p: any = pick([15, 35, 45].filter((x?: any) => x !== (a * 100) / b)),
    pa: any = (a * 100) / b,
    r: any = 100 - pa - p,
    g: any = gcd(p, 100);
  return {
    intro: `Un sondage porte sur le transport de ${N} personnes.${puces(`${FR(a, b)} des personnes viennent à pied.`, `${nf(p / 100)} est la fréquence des personnes qui viennent en bus.`, 'Les autres personnes viennent en voiture.')}`,
    parts: [
      H(
        M(
          'Écrire chaque proportion en pourcentage.',
          (f?: any) => row(`à pied : ${f(pa)} %`, `en bus : ${f(p)} %`),
          `${FR(a, b)} = ${FR(pa, 100)} = ${pa} %<br>${nf(p / 100)} = ${FR(p, 100)} = ${p} %`
        ),
        'Écrire chaque nombre avec le dénominateur 100.'
      ),
      H(
        qcm(
          'Quel moyen de transport est le plus utilisé entre la marche et le bus ?',
          pa > p ? 'la marche' : 'le bus',
          ['la marche', 'le bus'],
          `Marche : ${pa} % ; bus : ${p} %`
        ),
        'Comparer les deux pourcentages.'
      ),
      H(
        frac("Écrire la proportion de personnes qui viennent en bus sous forme d'une fraction irréductible.", p, 100, `${FR(p, 100)} = ${FR(p / g, 100 / g)}`),
        `Diviser le numérateur et le dénominateur de ${FR(p, 100)} par ${g}.`
      ),
      H(num('Quel est le pourcentage de personnes qui viennent en voiture ?', r, `100 − ${pa} − ${p} = ${r} %`, { unit: '%' }), 'Le total est égal à 100 %.'),
      H(
        num('Combien de personnes viennent en bus ?', (N * p) / 100, `${FR(p, 100)} × ${N} = ${(N * p) / 100}`, { unit: 'personnes' }),
        "Multiplier l'effectif total par la proportion."
      )
    ]
  };
});
ex('x_carrelage', 'Carreler une terrasse', '🟦', ['brevet', 'college'], () => {
  const c: any = R(5, 12),
    s: any = pick([20, 25, 40, 50]),
    p: any = R(2, 6),
    e: any = 2 * c + 1;
  return {
    intro: `Une terrasse carrée est recouverte de carreaux carrés identiques.${puces(`${c} carreaux sur chaque côté`, `côté d'un carreau : ${s} cm`, `prix d'un carreau : ${p} €`)}`,
    parts: [
      H(
        M('Calculer le nombre total de carreaux.', (f?: any) => row(`${c}<sup>2</sup> = ${f(c * c)}`), `${c}<sup>2</sup> = ${c} × ${c} = ${c * c}`),
        `${c}<sup>2</sup> signifie ${c} × ${c}.`
      ),
      H(
        num('Calculer le prix total des carreaux.', c * c * p, `${c * c} × ${p} = ${c * c * p} €`, { unit: '€' }),
        "Multiplier le nombre de carreaux par le prix d'un carreau."
      ),
      H(
        num(
          'Calculer la longueur du côté de la terrasse, en mètres.',
          rnd((c * s) / 100, 2),
          `${c} × ${s} = ${c * s} cm<br>${FR(c * s, 100)} = ${nf((c * s) / 100)} m`,
          { unit: 'm' }
        ),
        'Calculer en centimètres, puis convertir : 1 m = 100 cm.'
      ),
      H(
        num(
          'On ajoute un carreau sur chaque côté pour obtenir un carré plus grand. Combien de carreaux faut-il en plus ?',
          e,
          `${c + 1}<sup>2</sup> = ${(c + 1) ** 2}<br>${(c + 1) ** 2} − ${c * c} = ${e}`,
          { unit: 'carreaux' }
        ),
        `Calculer ${c + 1}<sup>2</sup>, puis comparer avec ${c}<sup>2</sup>.`
      )
    ]
  };
});
ex('x_lots', 'Préparer des lots', '🎁', ['brevet', 'college'], () => {
  const g: any = pick([6, 8, 9, 10, 12, 15]),
    [m, n]: any = pick([
      [3, 4],
      [3, 5],
      [4, 5],
      [2, 3],
      [2, 5]
    ]),
    a: any = g * m,
    b: any = g * n,
    d: any = a % 5 ? 5 : 7,
    v: any = R(2, 5);
  return {
    intro: `Une association prépare des lots identiques pour une tombola. Tous les objets doivent être utilisés.${puces(`${a} stylos`, `${b} carnets`)}`,
    parts: [
      H(
        vf(
          `Vrai ou faux ? On peut répartir les ${a} stylos en ${d} lots identiques.`,
          a % d === 0,
          `${a} = ${d} × ${Math.floor(a / d)}${a % d ? ' + ' + (a % d) : ''}<br>${a} ${a % d ? "n'est pas" : 'est'} divisible par ${d}.`
        ),
        `Chercher si ${a} est dans la table de ${d}.`
      ),
      H(
        num(
          'Quel est le plus grand nombre de lots possible ?',
          g,
          `On cherche le plus grand nombre qui divise ${a} et ${b}.<br>${a} = ${g} × ${m}<br>${b} = ${g} × ${n}`,
          { unit: 'lots' }
        ),
        `Écrire la liste des diviseurs de ${a}, puis chercher le plus grand qui divise aussi ${b}.`
      ),
      H(
        M("Donner la composition d'un lot.", (f?: any) => row(`stylos : ${f(m)}`, `carnets : ${f(n)}`), `${FR(a, g)} = ${m}<br>${FR(b, g)} = ${n}`),
        'Diviser chaque quantité par le nombre de lots.'
      ),
      H(
        num(`Chaque lot est vendu ${v} €. Calculer la recette totale.`, g * v, `${g} × ${v} = ${g * v} €`, { unit: '€' }),
        "Multiplier le nombre de lots par le prix d'un lot."
      )
    ]
  };
});
ex('x_meteo', 'Suivre des températures', '🌡️', ['brevet', 'college'], () => {
  let a: any, b: any, h: any, soir: any;
  do {
    a = -R(2, 8);
    b = R(1, 8);
    h = R(5, 10);
    soir = b - h;
  } while (soir === a || soir >= 0);
  return {
    intro: `On relève la température dans une station de ski. Sur cette droite graduée en °C, M est la température du matin et D celle de midi.`,
    fig: droite({
      a: -10,
      n: 20,
      step: 1,
      lab: [0, 5, 10, 15, 20],
      pts: [
        [a + 10, 'M'],
        [b + 10, 'D']
      ]
    }).html,
    parts: [
      H(
        M(
          'Lire les deux températures.',
          (f?: any) => row(`matin : ${f(a, { w: 3 })} °C`, `midi : ${f(b, { w: 3 })} °C`),
          `Une graduation vaut 1 °C.<br>Matin : ${nf(a)} °C ; midi : ${b} °C`
        ),
        'Entre deux nombres écrits, il y a 5 intervalles pour 5 °C.'
      ),
      H(
        num('De combien de degrés la température a-t-elle augmenté entre le matin et midi ?', b - a, `${b} − (${nf(a)}) = ${b} + ${-a} = ${b - a} °C`, {
          unit: '°C'
        }),
        'Compter les graduations entre M et D.'
      ),
      H(
        num(`Le soir, la température est inférieure de ${h} °C à celle de midi. Calculer cette température.`, soir, `${b} − ${h} = ${nf(soir)} °C`, {
          unit: '°C'
        }),
        `Partir de ${b} et reculer de ${h} graduations.`
      ),
      H(
        qcm(
          'À quel moment fait-il le plus froid ?',
          a < soir ? 'le matin' : 'le soir',
          ['le matin', 'à midi', 'le soir'],
          `Matin : ${nf(a)} °C ; midi : ${b} °C ; soir : ${nf(soir)} °C`
        ),
        'La température la plus basse est la plus à gauche sur la droite graduée.'
      )
    ]
  };
});
ex('x_ages', 'Retrouver des âges', '🎂', ['brevet', 'college'], () => {
  const [p, q]: any = duo(),
    x: any = R(8, 16),
    d: any = R(2, 6),
    S: any = 4 * x + d;
  return {
    intro: `Une énigme porte sur trois âges. On note ${X_} l'âge ${de_(p)}.${puces(`L'âge ${de_(q)} est le double de l'âge ${de_(p)}.`, `Leur cousine a ${d} ans de plus que ${p}.`, `La somme des trois âges est ${S} ans.`)}`,
    parts: [
      H(
        qcm(
          `Quelle expression donne l'âge de ${q} ?`,
          `2${X_}`,
          [`${X_} + 2`, `${X_}<sup>2</sup>`, FR(X_, 2)],
          `Le double de ${X_} est 2 × ${X_}, soit 2${X_}.`
        ),
        "Prendre le double, c'est multiplier par 2."
      ),
      H(
        qcm("Quelle expression donne l'âge de la cousine ?", `${X_} + ${d}`, [`${d}${X_}`, `${X_} − ${d}`], `« ${d} ans de plus » : on ajoute ${d}.`),
        "Avoir des années de plus, c'est une addition."
      ),
      H(
        M(
          'Compléter pour écrire la somme des trois âges sous forme réduite.',
          (f?: any) => row(`${X_} + 2${X_} + ${X_} + ${d} = ${f(4)} ${X_} + ${f(d)}`),
          `1 + 2 + 1 = 4<br>La somme est 4${X_} + ${d}.`
        ),
        `Compter les ${X_}.`
      ),
      H(
        M(
          `Résoudre l'équation pour trouver l'âge de ${p}.`,
          (f?: any) => row(`4${X_} + ${d} = ${S}`, `4${X_} = ${f(4 * x)}`, `${X_} = ${f(x)}`),
          `${S} − ${d} = ${4 * x}<br>${FR(4 * x, 4)} = ${x}`
        ),
        `Soustraire d'abord ${d}.`
      ),
      H(num(`Quel est l'âge de ${q} ?`, 2 * x, `2 × ${x} = ${2 * x} ans`, { unit: 'ans' }), `Utiliser l'expression de la première question.`)
    ]
  };
});
ex('x_enclos', 'Dimensionner un enclos', '🐑', ['brevet', 'college'], () => {
  const d: any = R(2, 9),
    x: any = R(4, 15),
    t: any = R(3, 10),
    P_: any = 4 * x + 2 * d;
  return {
    intro: `Un enclos rectangulaire a pour largeur ${X_} mètres. Sa longueur mesure ${d} mètres de plus que sa largeur.`,
    fig: rectF('?', IX + ' m'),
    parts: [
      H(
        qcm(
          "Quelle expression donne la longueur de l'enclos ?",
          `${X_} + ${d}`,
          [`${d}${X_}`, `${X_} − ${d}`, `2${X_}`],
          `« ${d} mètres de plus » : on ajoute ${d}.`
        ),
        "Avoir des mètres de plus, c'est une addition."
      ),
      H(
        M(
          "Compléter l'expression réduite du périmètre.",
          (f?: any) => row(`${X_} + ${X_} + ${d} + ${X_} + ${X_} + ${d} = ${f(4)} ${X_} + ${f(2 * d)}`),
          `Les ${X_} : ${X_} + ${X_} + ${X_} + ${X_} = 4${X_}<br>Les nombres : ${d} + ${d} = ${2 * d}`
        ),
        `Regrouper les ${X_} entre eux et les nombres entre eux.`
      ),
      H(
        num(`Calculer le périmètre pour une largeur de ${t} m.`, 4 * t + 2 * d, `4 × ${t} + ${2 * d} = ${4 * t + 2 * d} m`, { unit: 'm' }),
        `Remplacer ${X_} par ${t} dans l'expression du périmètre.`
      ),
      H(
        M(
          `On dispose de ${P_} m de grillage. Trouver la largeur de l'enclos.`,
          (f?: any) => row(`4${X_} + ${2 * d} = ${f(P_)}`, `4${X_} = ${f(4 * x)}`, `${X_} = ${f(x)}`),
          `${P_} − ${2 * d} = ${4 * x}<br>${FR(4 * x, 4)} = ${x} m`
        ),
        'Le périmètre est égal à la longueur de grillage.'
      )
    ]
  };
});
ex('x_toit', "Étudier la charpente d'un toit", '🏠', ['brevet', 'college'], () => {
  const a: any = R(48, 58),
    c: any = 180 - 2 * a,
    L: any = R(8, 16) / 2,
    b: any = rnd(2 * L * Math.cos((a * Math.PI) / 180), 1);
  return {
    intro: `Le triangle ABC représente la façade d'un toit.${puces(`L'angle en A mesure ${a}°.`, `CA = ${nf(L)} m`, `AB = ${nf(b)} m`)}`,
    fig: isoFig(a + '°'),
    parts: [
      H(
        qcm(
          'Que signifie le codage des côtés [CA] et [CB] ?',
          'Ils ont la même longueur.',
          ['Ils sont perpendiculaires.', 'Ils sont parallèles.'],
          'Le même codage indique des longueurs égales.'
        ),
        'Le même petit trait est dessiné sur les deux côtés.'
      ),
      H(
        qcm(
          'Quelle est la nature du triangle ABC ?',
          'isocèle en C',
          ['isocèle en A', 'équilatéral', 'rectangle en C'],
          'Les côtés [CA] et [CB] ont la même longueur : ABC est isocèle en C.'
        ),
        'Deux côtés ont la même longueur.'
      ),
      H(
        M(
          'Calculer les deux autres angles.',
          (f?: any) => row(`angle en B : ${f(a)}°`, `angle en C : ${f(c)}°`),
          `Les angles à la base sont égaux : ${a}°<br>180 − ${a} − ${a} = ${c}°`
        ),
        'Les deux angles à la base sont égaux et la somme des trois angles est 180°.'
      ),
      H(
        num('Calculer le périmètre du triangle ABC.', rnd(2 * L + b, 1), `2 × ${nf(L)} + ${nf(b)} = ${nf(2 * L + b)} m`, { unit: 'm' }),
        'Utiliser le codage pour trouver CB.'
      )
    ]
  };
});
ex('x_rues', 'Mesurer des angles entre deux rues', '🛣️', ['brevet', 'college'], () => {
  const a: any = R(38, 58);
  return {
    intro: `Deux rues droites se croisent. L'une forme avec l'autre un angle de ${a}°.`,
    fig: croixFig(a + '°', 'b', 'c'),
    parts: [
      H(
        qcm(`Quelle est la nature de l'angle de ${a}° ?`, 'aigu', ['obtus', 'droit', 'plat'], `${a}° est inférieur à 90° : l'angle est aigu.`),
        'Comparer cet angle à 90°.'
      ),
      H(
        qcm(
          `Comment appelle-t-on l'angle c et l'angle de ${a}° ?`,
          'des angles opposés par le sommet',
          ['des angles supplémentaires', 'des angles droits'],
          "Ils ont le même sommet et leurs côtés sont dans le prolongement l'un de l'autre."
        ),
        'Ces deux angles se font face.'
      ),
      H(
        M(
          'Calculer les angles b et c.',
          (f?: any) => row(`angle b : ${f(180 - a)}°`, `angle c : ${f(a)}°`),
          `L'angle b et l'angle de ${a}° forment un angle plat : 180 − ${a} = ${180 - a}°<br>L'angle c est opposé par le sommet : ${a}°`
        ),
        'Un angle plat mesure 180°.'
      ),
      H(
        num('Quelle est la somme des quatre angles formés par les deux rues ?', 360, `2 × ${a} + 2 × ${180 - a} = 360°`, { unit: '°' }),
        'Ces quatre angles forment un tour complet.'
      )
    ]
  };
});
ex('x_boite', 'Fabriquer une boîte', '📦', ['brevet', 'college'], () => {
  const L: any = R(8, 15) * 2,
    l: any = R(4, 7) * 2,
    h: any = R(2, 9),
    A: any = 2 * (L * l + L * h + l * h);
  return {
    intro: `Une boîte a cette forme.${puces(`longueur : ${L} cm`, `largeur : ${l} cm`, `hauteur : ${h} cm`)}`,
    fig: solFig('pave'),
    parts: [
      H(
        qcm(
          'Quel est le nom de ce solide ?',
          'un pavé droit',
          ['un cube', 'une pyramide', 'un cylindre'],
          "Ses 6 faces sont des rectangles : c'est un pavé droit."
        ),
        'Toutes ses faces sont des rectangles.'
      ),
      H(
        M(
          'Compter les éléments de ce solide.',
          (f?: any) => row(`faces : ${f(6)}`, `arêtes : ${f(12)}`, `sommets : ${f(8)}`),
          'Un pavé droit a 6 faces, 12 arêtes et 8 sommets.'
        ),
        "Compter aussi les éléments cachés à l'arrière."
      ),
      H(
        num(
          'On colle un ruban sur toutes les arêtes. Calculer la longueur de ruban.',
          4 * (L + l + h),
          `Chaque dimension apparaît sur 4 arêtes :<br>4 × (${L} + ${l} + ${h}) = ${4 * (L + l + h)} cm`,
          { unit: 'cm' }
        ),
        'Il y a 4 longueurs, 4 largeurs et 4 hauteurs.'
      ),
      H(
        num(
          "Calculer l'aire totale de carton des six faces.",
          A,
          `${L} × ${l} = ${L * l} cm²<br>${L} × ${h} = ${L * h} cm²<br>${l} × ${h} = ${l * h} cm²<br>2 × (${L * l} + ${L * h} + ${l * h}) = ${nf(A)} cm²`,
          { unit: 'cm²' }
        ),
        'Les faces sont identiques deux par deux.'
      )
    ]
  };
});
ex('x_motif', 'Construire une frise', '🎨', ['brevet', 'college'], () => {
  const x: any = R(-4, -3),
    y: any = R(1, 2),
    a: any = R(2, 3),
    b: any = pick([0, 1]),
    x2: any = x + a,
    y2: any = y + b,
    x3: any = x + 2 * a,
    y3: any = y + 2 * b;
  return {
    intro:
      'Une artiste dessine une frise dans un repère. Le point A est le centre du premier motif et le point B est le centre du deuxième. Les motifs sont obtenus en répétant la même transformation.',
    fig: repere({
      ...REP,
      pts: [
        [x, y, 'A'],
        [x2, y2, 'B']
      ]
    }).html,
    parts: [
      H(
        qcm(
          'Le motif glisse sans tourner ni se retourner. Quelle est cette transformation ?',
          'une translation',
          ['une symétrie axiale', 'une symétrie centrale'],
          'Un glissement correspond à une translation.'
        ),
        'Penser au mouvement : pliage, demi-tour ou glissement.'
      ),
      H(
        M(
          'Décrire le déplacement de A vers B.',
          (f?: any) => row(`vers la droite : ${f(a)}`, `vers le haut : ${f(b)}`),
          `On lit A(${nf(x)} ; ${y}) et B(${nf(x2)} ; ${y2}).<br>On avance de ${a} et on monte de ${b}.`
        ),
        'Compter les carreaux entre A et B.'
      ),
      H(
        place(
          'Placer le centre du troisième motif.',
          repere({
            ...REP,
            pts: [
              [x, y, 'A'],
              [x2, y2, 'B']
            ]
          }),
          [x3, y3],
          `On applique la même translation à partir de B : (${nf(x3)} ; ${y3})`
        ),
        'Refaire le même déplacement à partir de B.'
      ),
      H(
        M(
          "Le point A′ est le symétrique de A par rapport à l'axe des ordonnées. Donner les coordonnées de A′.",
          (f?: any) => row(`A′ ( ${f(-x, { w: 3 })} ; ${f(y, { w: 3 })} )`),
          `A′ est à la même hauteur que A, de l'autre côté de l'axe vertical : A′(${-x} ; ${y})`
        ),
        "Imaginer un pliage le long de l'axe vertical."
      )
    ]
  };
});
ex('x_compte', 'Gérer un compte bancaire', '💳', ['brevet', 'college'], () => {
  const s: any = R(20, 60),
    d: any = s + R(5, 40),
    ab: any = R(6, 15),
    n: any = R(2, 4),
    s1: any = s - d,
    s2: any = s1 - n * ab;
  return {
    intro: `Voici les opérations d'un compte bancaire.${puces(`Solde de départ : ${s} €`, `Achat : ${d} €`, `Abonnement : ${ab} € retirés chaque mois`)}`,
    parts: [
      H(num("Calculer le solde après l'achat.", s1, `${s} − ${d} = ${nf(s1)} €`, { unit: '€' }), 'Le résultat est négatif : le compte est à découvert.'),
      H(
        M(
          `Calculer l'effet de l'abonnement en ${n} mois.`,
          (f?: any) => row(`${n} × (−${ab}) = ${f(-n * ab)} €`),
          `Le produit d'un nombre positif par un nombre négatif est négatif : ${n} × (−${ab}) = −${n * ab} €`
        ),
        'Penser au signe du produit.'
      ),
      H(
        num(`Calculer le solde après l'achat et ces ${n} mois d'abonnement.`, s2, `${nf(s1)} − ${n * ab} = ${nf(s2)} €`, { unit: '€' }),
        'Ajouter deux nombres négatifs donne un nombre négatif.'
      ),
      H(
        num('Quelle somme faut-il déposer pour revenir à un solde de 0 € ?', -s2, `L'opposé de ${nf(s2)} est ${-s2} :<br>${nf(s2)} + ${-s2} = 0`, {
          unit: '€'
        }),
        "Chercher l'opposé du solde."
      )
    ]
  };
});
ex('x_ticket', 'Prévoir une sortie au cinéma', '🍿', ['college', 'seconde'], () => {
  const n: any = R(3, 7),
    p: any = R(6, 9),
    q: any = R(3, 5),
    r: any = R(5, 10),
    T: any = n * (p + q),
    F_: any = T - r,
    B: any = Math.ceil((F_ + 1) / 50) * 50;
  return {
    intro: `Un groupe de ${n} personnes va au cinéma.${puces(`une place : ${p} €`, `un pop-corn : ${q} €`, `un bon de réduction de ${r} € pour tout le groupe`)}Chaque personne prend une place et un pop-corn.`,
    parts: [
      H(
        qcm(
          'Quel calcul donne le prix à payer pour tout le groupe ?',
          `${n} × (${p} + ${q}) − ${r}`,
          [`${n} × ${p} + ${q} − ${r}`, `${n} × (${p} + ${q} − ${r})`],
          `Prix pour une personne : ${p} + ${q}<br>On multiplie par ${n}, puis on enlève ${r} une seule fois.`
        ),
        "Le bon de réduction ne compte qu'une fois."
      ),
      H(
        M(
          'Effectuer ce calcul étape par étape.',
          (f?: any) => row(`${n} × (${p} + ${q}) − ${r} = ${n} × ${f(p + q)} − ${r}`, `= ${f(T)} − ${r}`, `= ${f(F_)}`),
          `${p} + ${q} = ${p + q}<br>${n} × ${p + q} = ${T}<br>${T} − ${r} = ${F_} €`
        ),
        'Commencer par la parenthèse, puis la multiplication.'
      ),
      H(num(`Le groupe donne ${B} €. Calculer la monnaie rendue.`, B - F_, `${B} − ${F_} = ${B - F_} €`, { unit: '€' }), 'Soustraire le prix payé.')
    ]
  };
});
ex('x_visites', "Suivre la fréquentation d'un site", '📱', ['seconde'], () => {
  let a: any, t1: any, t2: any;
  do {
    a = pick([400, 500, 800, 1000, 2000]);
    t1 = pick([10, 20, 25, 30, 40]);
    t2 = pick([5, 10, 20, 25, 30]);
  } while ((a * (100 + t1) * (100 - t2)) % 10000 || (100 + t1) * (100 - t2) === 10000);
  const b: any = (a * (100 + t1)) / 100,
    c: any = rnd((b * (100 - t2)) / 100, 4),
    g: any = rnd(((c - a) / a) * 100, 4);
  return {
    intro: `Un magasin compte les visites de son site.${tab([
      ['Mois', 'janvier', 'février', 'mars'],
      ['Visites', nf(a), nf(b), nf(c)]
    ])}`,
    parts: [
      H(
        M(
          "Calculer le taux d'évolution entre janvier et février.",
          (f?: any) => row(`${FR(`${nf(b)} − ${nf(a)}`, nf(a))} = ${f(t1 / 100)}`, `soit ${f(t1)} %`),
          `${FR(nf(b - a), nf(a))} = ${nf(t1 / 100)} = ${t1} %`
        ),
        'Diviser la variation par la valeur de départ.'
      ),
      H(
        num(
          "Calculer le taux d'évolution entre février et mars. Le résultat est négatif s'il s'agit d'une baisse.",
          -t2,
          `${FR(`${nf(c)} − ${nf(b)}`, nf(b))} = −${nf(t2 / 100)} = −${t2} %`,
          { unit: '%' }
        ),
        'La valeur de départ est celle de février.'
      ),
      H(
        num(
          "Calculer le taux d'évolution entre janvier et mars. Le résultat est négatif s'il s'agit d'une baisse.",
          g,
          `${FR(`${nf(c)} − ${nf(a)}`, nf(a))} = ${nf(g / 100)} = ${nf(g)} %`,
          { unit: '%' }
        ),
        'La valeur de départ est celle de janvier.'
      ),
      H(
        vf(
          `Vrai ou faux ? Le taux entre janvier et mars est égal à ${t1} − ${t2} = ${nf(t1 - t2)} %.`,
          false,
          `Le taux est ${nf(g)} %. On ne peut pas ajouter ni soustraire des pourcentages calculés sur des valeurs différentes.`
        ),
        'Comparer avec la réponse précédente.'
      )
    ]
  };
});
ex('x_sens', 'Analyser une courbe de température', '❄️', ['seconde'], () => {
  const y: any = tempY(),
    m: any = Math.min(...y),
    T: any = Math.max(...y),
    z: any = y[2];
  return {
    intro: `Un capteur enregistre la température d'un local. On note ${V('f')}(${X_}) la température, en °C, à l'heure ${X_}.`,
    fig: tempF(y),
    parts: [
      H(
        M(
          'Lire deux images.',
          (f?: any) => row(`${V('f')}(0) = ${f(y[0])}`, `${V('f')}(12) = ${f(y[3])}`),
          `${V('f')}(0) = ${y[0]} et ${V('f')}(12) = ${y[3]}`
        ),
        `Partir de la valeur de ${X_} sur l'axe horizontal.`
      ),
      H(
        M(
          'Compléter les variations de la fonction.',
          (f?: any) =>
            row(
              `de 0 à 4, ${V('f')} est ${f.s('décroissante', ['croissante', 'décroissante'], 1)} ;`,
              `de 4 à 16, ${V('f')} est ${f.s('croissante', ['croissante', 'décroissante'], 1)} ;`,
              `de 16 à 24, ${V('f')} est ${f.s('décroissante', ['croissante', 'décroissante'], 1)}.`
            ),
          'La courbe descend, monte, puis descend.'
        ),
        'Une fonction est croissante quand sa courbe monte.'
      ),
      H(
        M(
          'Donner le minimum et le maximum.',
          (f?: any) => row(`minimum : ${f(m)} °C`, `maximum : ${f(T)} °C`),
          `Le point le plus bas est à ${m} °C et le point le plus haut à ${T} °C.`
        ),
        'Chercher le point le plus bas et le point le plus haut.'
      ),
      H(
        num(
          `Combien d'antécédents ${z} a-t-il ?`,
          y[6] <= z ? 2 : 1,
          `La droite horizontale à la hauteur ${z} coupe la courbe ${y[6] <= z ? 'deux fois' : 'une fois'}.`
        ),
        `Tracer mentalement une droite horizontale à la hauteur ${z}.`
      )
    ]
  };
});
ex('x_loyer', 'Retrouver une augmentation régulière', '🏘️', ['premiere'], () => {
  const r: any = R(4, 15),
    k: any = R(6, 10),
    u1: any = R(80, 140) * 5,
    m: any = pick([4, 5, 6]),
    n: any = R(m + 4, m + 9),
    A: any = u1 + (k - 1) * r;
  return {
    intro: `Le loyer d'un appartement augmente chaque année du même montant. On note ${U('u', V('n'))} le loyer, en euros, de l'année ${V('n')}.${puces(`${U('u', 1)} = ${u1}`, `${U('u', k)} = ${A}`)}`,
    parts: [
      H(
        qcm(
          `La suite (${U('u', V('n'))}) est-elle arithmétique ?`,
          'Oui, car on ajoute le même montant chaque année',
          ['Non, car le loyer change chaque année', 'Oui, car le loyer est un nombre entier'],
          "On passe d'un terme au suivant en ajoutant toujours le même nombre : la suite est arithmétique."
        ),
        "Relire la définition d'une suite arithmétique."
      ),
      H(
        M(
          'Calculer la raison de la suite.',
          (f?: any) => row(`${U('u', k)} = ${U('u', 1)} + ${f(k - 1)} × ${V('r')}`, `${k - 1}${V('r')} = ${f(A - u1)}`, `${V('r')} = ${f(r)}`),
          `${A} − ${u1} = ${A - u1}<br>${FR(A - u1, k - 1)} = ${r}`
        ),
        `De ${U('u', 1)} à ${U('u', k)}, on ajoute la raison ${k - 1} fois.`
      ),
      H(
        num(`Calculer le loyer de l'année ${n}.`, u1 + (n - 1) * r, `${U('u', n)} = ${u1} + ${n - 1} × ${r} = ${nf(u1 + (n - 1) * r)} €`, { unit: '€' }),
        `Utiliser ${U('u', V('n'))} = ${U('u', 1)} + (${V('n')} − 1) × ${V('r')}.`
      ),
      H(
        num(
          `Pour quelle valeur de ${V('n')} le loyer est-il égal à ${nf(u1 + 20 * r)} € ?`,
          21,
          `${nf(u1 + 20 * r)} − ${u1} = ${20 * r}<br>${FR(20 * r, r)} = 20, donc ${V('n')} − 1 = 20<br>${V('n')} = 21`
        ),
        `Chercher combien de fois on ajoute la raison à partir de ${U('u', 1)}.`
      )
    ]
  };
});
ex('x_club', "Étudier les adhérents d'un club", '🤸', ['premiere'], () => {
  const i: any = R(2, 8) * 5,
    a: any = i + R(4, 12) * 5,
    b: any = i + R(3, 10) * 5,
    u: any = a + b - i,
    N: any = 200,
    A: any = V('A'),
    B: any = V('B');
  return {
    intro: `Un club compte ${N} adhérents.${puces(`${a} adhérents pratiquent la musculation.`, `${b} adhérents pratiquent la natation.`, `${i} adhérents pratiquent les deux.`)}On choisit un adhérent au hasard. On note ${A} l'événement « musculation » et ${B} l'événement « natation ».`,
    parts: [
      H(
        M(
          'Calculer les probabilités.',
          (f?: any) => row(`${V('P')}(${A}) = ${f(a / N)}`, `${V('P')}(${B}) = ${f(b / N)}`),
          `${FR(a, N)} = ${nf(a / N)}<br>${FR(b, N)} = ${nf(b / N)}`
        ),
        `Diviser chaque effectif par ${N}.`
      ),
      H(num(`Calculer ${V('P')}(${A} ∩ ${B}).`, i / N, `${FR(i, N)} = ${nf(i / N)}`), `${A} ∩ ${B} signifie « musculation et natation ».`),
      H(
        num(
          `Calculer ${V('P')}(${A} ∪ ${B}).`,
          u / N,
          `${V('P')}(${A}) + ${V('P')}(${B}) − ${V('P')}(${A} ∩ ${B})<br>= ${nf(a / N)} + ${nf(b / N)} − ${nf(i / N)}<br>= ${nf(u / N)}`
        ),
        "Ajouter les deux probabilités, puis soustraire celle de l'intersection."
      ),
      H(
        num('Calculer la probabilité que cet adhérent ne pratique aucune des deux activités.', rnd(1 - u / N, 4), `1 − ${nf(u / N)} = ${nf(1 - u / N)}`),
        `C'est l'événement contraire de ${A} ∪ ${B}.`
      )
    ]
  };
});
ex('x_nuage', 'Résumer un nuage de points', '✳️', ['premiere'], () => {
  const a: any = R(2, 5),
    b: any = R(6, 14),
    e: any = pick([
      [1, -1, 0, -1, 1],
      [-1, 1, 1, -1, 0],
      [0, 1, -2, 1, 0]
    ]),
    xs: any = [2, 4, 6, 8, 10],
    ys: any = xs.map((x?: any, i?: any) => a * x + b + e[i]),
    S: any = sum(ys),
    yg: any = S / 5,
    xp: any = 12;
  return {
    intro: `Une boutique relève son budget de publicité ${X_}, en centaines d'euros, et le nombre ${V('y')} de clients par heure.${tab([
      [X_, ...xs],
      [V('y'), ...ys]
    ])}`,
    parts: [
      H(num(`Calculer l'abscisse du point moyen G.`, 6, `${FR(xs.join(' + '), 5)} = ${FR(30, 5)} = 6`), `Calculer la moyenne des valeurs de ${X_}.`),
      H(
        M(
          "Calculer l'ordonnée du point moyen G.",
          (f?: any) => row(`somme : ${f(S)}`, `moyenne : ${f(yg)}`),
          `${ys.join(' + ')} = ${S}<br>${FR(S, 5)} = ${nf(yg)}`
        ),
        `Calculer la moyenne des valeurs de ${V('y')}.`
      ),
      H(
        vf(`Vrai ou faux ? La droite d'équation ${V('y')} = ${a}${X_} + ${b} passe par G.`, true, `${a} × 6 + ${b} = ${a * 6 + b}, c'est l'ordonnée de G.`),
        `Remplacer ${X_} par l'abscisse de G.`
      ),
      H(
        num(`Cette droite sert d'ajustement. Estimer le nombre de clients par heure pour ${X_} = ${xp}.`, a * xp + b, `${a} × ${xp} + ${b} = ${a * xp + b}`, {
          unit: 'clients'
        }),
        `Remplacer ${X_} par ${xp} dans l'équation de la droite.`
      )
    ]
  };
});
ex('x_drone', 'Programmer un drone', '🛸', ['premiere'], () => {
  const [p, q, h]: any = pick([
      [3, 4, 5],
      [4, 3, 5],
      [6, 8, 10],
      [8, 6, 10],
      [5, 12, 13]
    ]),
    xa: any = R(-4, 3),
    ya: any = R(-4, 3),
    s: any = pick([1, -1]),
    dx: any = p,
    dy: any = s * q,
    xb: any = xa + dx,
    yb: any = ya + dy,
    cx: any = -R(1, 5),
    cy: any = R(1, 6),
    AB: any = '<span class="vec">AB</span>',
    BC: any = '<span class="vec">BC</span>',
    AC: any = '<span class="vec">AC</span>';
  return {
    intro: `Un drone vole au-dessus d'un terrain muni d'un repère orthonormé. L'unité est le mètre.${puces(`Départ : A(${nf(xa)} ; ${nf(ya)})`, `Étape : B(${nf(xb)} ; ${nf(yb)})`)}`,
    parts: [
      H(
        M(
          `Calculer les coordonnées du vecteur ${AB}.`,
          (f?: any) => row(`${AB} ( ${f(dx, { w: 3 })} ; ${f(dy, { w: 3 })} )`),
          `${nf(xb)} − ${P(xa)} = ${nf(dx)}<br>${nf(yb)} − ${P(ya)} = ${nf(dy)}`
        ),
        'Soustraire les coordonnées de A à celles de B.'
      ),
      H(
        num('Calculer la distance AB.', h, `AB = ${RAC(`${dx}<sup>2</sup> + ${P(dy)}<sup>2</sup>`)}<br>AB = ${RAC(h * h)} = ${h} m`, { unit: 'm' }),
        'Utiliser les carrés des deux coordonnées du vecteur.'
      ),
      H(
        M(
          `Le drone suit ensuite le vecteur ${BC}(${nf(cx)} ; ${cy}). Calculer les coordonnées de C.`,
          (f?: any) => row(`C ( ${f(xb + cx, { w: 3 })} ; ${f(yb + cy, { w: 3 })} )`),
          `${nf(xb)} + (${nf(cx)}) = ${nf(xb + cx)}<br>${nf(yb)} + ${cy} = ${nf(yb + cy)}`
        ),
        'Ajouter les coordonnées du vecteur à celles de B.'
      ),
      H(
        M(
          `Calculer les coordonnées du vecteur ${AC} = ${AB} + ${BC}.`,
          (f?: any) => row(`${AC} ( ${f(dx + cx, { w: 3 })} ; ${f(dy + cy, { w: 3 })} )`),
          `${dx} + (${nf(cx)}) = ${nf(dx + cx)}<br>${nf(dy)} + ${cy} = ${nf(dy + cy)}`
        ),
        'Ajouter les coordonnées des deux vecteurs.'
      )
    ]
  };
});
ex('x_rebond', "Étudier les rebonds d'une balle", '🎾', ['terminale'], () => {
  const [u1, q]: any = pick([
      [200, 0.5],
      [160, 0.5],
      [240, 0.5],
      [250, 0.6],
      [125, 0.8],
      [250, 0.8],
      [100, 0.7],
      [200, 0.7],
      [500, 0.6],
      [100, 0.9]
    ]),
    t: any = [0, 1, 2, 3].map((i?: any) => rnd(u1 * q ** i, 4)),
    n: any = R(6, 9),
    v: any = u1 * q ** (n - 1);
  return {
    intro: `On mesure la hauteur, en cm, des rebonds successifs d'une balle. On note ${U('u', V('n'))} la hauteur du rebond numéro ${V('n')}.${tab([
      ['Rebond', 1, 2, 3],
      ['Hauteur (cm)', ...t.slice(0, 3).map((x?: any) => nf(x))]
    ])}`,
    parts: [
      H(
        M(
          'Calculer les quotients de deux hauteurs successives.',
          (f?: any) => row(`${FR(nf(t[1]), nf(t[0]))} = ${f(q)}`, `${FR(nf(t[2]), nf(t[1]))} = ${f(q)}`),
          `Les deux quotients sont égaux à ${nf(q)}.`
        ),
        'Diviser chaque hauteur par la précédente.'
      ),
      H(
        M(
          'Compléter la phrase.',
          (f?: any) =>
            row(
              `Ces termes sont ceux d'une suite ${f.s('géométrique', ['arithmétique', 'géométrique'], 1)} de raison ${f(q)} environ.`.replace(' environ', '')
            ),
          `On multiplie toujours par ${nf(q)} : la suite est géométrique de raison ${nf(q)}.`
        ),
        "On passe d'un terme au suivant avec la même multiplication."
      ),
      H(
        num('On admet que ce modèle reste valable. Calculer la hauteur du rebond suivant.', t[3], `${nf(t[2])} × ${nf(q)} = ${nf(t[3])} cm`, { unit: 'cm' }),
        'Multiplier la dernière hauteur par la raison.'
      ),
      H(
        num(
          `Calculer la hauteur du rebond numéro ${n}. Arrondir au dixième.`,
          rnd(v, 1),
          `${U('u', n)} = ${u1} × ${nf(q)}<sup>${n - 1}</sup> ≈ ${nf(v, 1)} cm`,
          { unit: 'cm', round: 1 }
        ),
        `Utiliser ${U('u', V('n'))} = ${U('u', 1)} × ${V('q')}<sup>${V('n')} − 1</sup>.`
      )
    ]
  };
});
'x_releve x_compte x_carrelage x_lots x_motif x_boite x_ages x_enclos x_toit x_meteo x_sondage x_visites x_sens x_loyer x_club x_nuage x_drone x_rebond'
  .split(' ')
  .forEach((id?: any) => {
    EX[id].dif = 2;
  });
'x_ticket x_rues x_releve x_compte x_carrelage x_meteo'.split(' ').forEach((id?: any) => {
  EX[id].dif = 1;
});

/* Exercices utiles dans un autre niveau */
Object.entries({ x_jardin: 'seconde', x_photos: 'seconde', x_recette: 'seconde', x_marge: 'premiere', x_devis: 'premiere' }).forEach(([id, c]: any) => {
  if (!EX[id].courses.includes(c)) EX[id].courses.push(c);
});

/* Problèmes de chaque notion : le premier exercice cité sert de référence */
export const PB: any = {
  b_fracdec: 'x_jardin x_sondage',
  b_ecritures: 'x_sondage',
  b_compdec: 'x_releve',
  b_calcdec: 'x_compte x_facture',
  b_fraccomp: 'x_sondage',
  b_fraccalc: 'x_jardin',
  b_fracde: 'x_soldes x_jardin',
  b_scien: 'x_photos',
  b_carres: 'x_carrelage',
  b_divis: 'x_lots',
  b_droite: 'x_meteo',
  b_vocab: 'x_ages',
  b_simpl: 'x_enclos',
  b_valeur: 'x_enclos x_tarifs',
  b_devfact: 'x_prog',
  b_equa: 'x_ages x_enclos',
  b_prog: 'x_prog x_tableur',
  b_instr: 'x_scratch',
  b_repere: 'x_ville x_motif',
  b_codage: 'x_toit',
  b_angles: 'x_rues',
  b_somang: 'x_toit',
  b_solides: 'x_boite',
  b_transfo: 'x_motif',
  b_pyth: 'x_pyth x_ville x_echelle',
  b_thales: 'x_thales',
  b_cos: 'x_echelle',
  b_conv: 'x_eau',
  b_convav: 'x_aqua x_piscine',
  b_durees: 'x_trajet x_sortie',
  b_perim: 'x_enclos x_terrain',
  b_aires: 'x_chambre x_terrain',
  b_volumes: 'x_aqua x_piscine',
  b_proba: 'x_roue',
  b_freq: 'x_diag x_sondage',
  b_moy: 'x_stats x_sport',
  b_med: 'x_sport x_stats',
  b_graph: 'x_diag',
  b_recprop: 'x_tarifs',
  b_prop: 'x_recette',
  b_evol: 'x_soldes x_facture',
  b_fgraph: 'x_trajet x_tarifs',
  tables: 'x_carrelage x_lots',
  decimaux: 'x_releve x_facture',
  priorites: 'x_ticket',
  rel_add: 'x_compte x_meteo',
  rel_mul: 'x_compte',
  frac_simpl: 'x_sondage',
  frac_quant: 'x_jardin',
  frac_add: 'x_jardin',
  puissances: 'x_carrelage x_photos',
  propor: 'x_recette',
  pourcent: 'x_soldes',
  vitesse: 'x_trajet x_sortie',
  conversions: 'x_eau x_cuve',
  substitution: 'x_enclos x_prog',
  reduire: 'x_enclos',
  developper: 'x_prog',
  equations: 'x_ages x_enclos x_taxi',
  aires: 'x_chambre x_terrain x_tole',
  pythagore: 'x_pyth x_echelle',
  volumes: 'x_aqua x_piscine x_cuve',
  moyenne: 'x_stats x_sport',
  mediane: 'x_sport x_stats x_notes',
  probas: 'x_roue',
  fonctions: 'x_tarifs x_taxi',
  coef_mult: 'x_evols x_devis x_marge',
  tva: 'x_facture x_marge x_devis',
  evolution: 'x_visites',
  affine_coef: 'x_taxi',
  fct_sens: 'x_sens',
  moy_pond: 'x_notes',
  frequence: 'x_diag',
  suite_suiv: 'x_portail x_suite',
  suite_terme: 'x_portail x_loyer',
  suite_raison: 'x_loyer',
  suite_somme: 'x_suite',
  poly_image: 'x_benef',
  derivee2: 'x_gouttiere x_benef',
  extremum: 'x_benef x_gouttiere',
  evol_succ: 'x_evols',
  proba_union: 'x_club',
  point_moyen: 'x_nuage',
  trigo: 'x_rampe',
  vecteurs: 'x_drone',
  geo_reco: 'x_rebond',
  geo_suiv: 'x_rebond',
  geo_terme: 'x_place x_rebond',
  expo: 'x_expo x_refroid',
  logdec: 'x_expo x_refroid',
  derivee3: 'x_deg3',
  arbre: 'x_arbre',
  interets: 'x_place',
  ajustement: 'x_ventes'
};
export const COLL: any = ['sixieme', 'cinquieme', 'quatrieme', 'troisieme'];
export const HORSN: any = {
  sixieme: 'x_enclos x_toit x_ages x_jardin x_sondage x_facture x_trajet x_sortie x_motif x_meteo x_terrain x_chambre x_tableur',
  cinquieme: 'x_ville x_terrain x_prog x_stats x_sport x_thales x_pyth',
  quatrieme: '',
  troisieme: ''
}; // problèmes qui demandent une notion vue plus tard
export const niveauEx: any = (x?: any, c?: any) =>
  EX[x].courses.includes(c) ||
  (COLL.includes(c) && (EX[x].courses.includes('college') || EX[x].courses.includes('brevet')) && !HORSN[c].split(' ').includes(x));
export const pbOf: any = (id?: any, c?: any) =>
  [...new Set((PB[id] || '').split(' '))].filter((x?: any) => EX[x] && niveauEx(x, c)).sort((a?: any, b?: any) => EX[a].dif - EX[b].dif);
/* Chapitre d'un exercice : celui de la première notion qui le cite */
export const exChap: any = (x?: any, c?: any) => COURSES[c].units.findIndex((u?: any) => u.s.some(([id]: any) => pbOf(id, c).includes(x)));
