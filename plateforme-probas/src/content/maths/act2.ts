/* Contenu migré depuis Maths en série (src/act2.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { ACT, st } from './act1';
import { dro, rc, CL, K, tt, ci, fle, sect, trace, rep_, poly_ } from './film';
import { ln, INK, VIO } from './figures';
import { nf, rnd } from './content';
import { PTS } from './film1';
import { PLUR } from './texte';
/* ===== Activités d'introduction : automatismes du brevet ===== */
Object.assign(ACT, {
  b_fracdec: {
    t: 'Lire une jauge',
    s: "La jauge d'un réservoir est graduée de 0 à 1 avec des nombres décimaux. Le réservoir est rempli aux {3|4}.",
    q: 'Quel nombre décimal faut-il lire ?',
    av: ['0,75', '3,4', '0,34'],
    m: {
      c: 'Remplir le réservoir aux {3|4}.',
      s: [['Niveau', 0, 1, 0.05, 0.3]],
      h: 116,
      d: (v?: any) => {
        const D: any = dro(0, 1, 0.1, 76, 24, 304);
        return (
          D.g +
          rc(24, 26, 280, 40, CL[5], 1, 4) +
          rc(24, 26, 280 * v, 40, K[1], 1, 4) +
          [1, 2, 3].map((k?: any) => ln(24 + k * 70, 14, 24 + k * 70, 66, K[2], 2.5, '5 4')).join('')
        );
      },
      b: (v?: any) => `Niveau : <1:${nf(rnd(v, 2))}>`,
      ok: (v?: any) => Math.abs(v - 0.75) < 0.001,
      non: 'Les traits orange partagent le réservoir en 4 parts égales.',
      oui: 'Trois parts sur quatre : le niveau est à 0,75.'
    },
    e: [
      st(
        'Une part : {1|[[4]]} = §',
        'Quel nombre décimal vaut un quart ?',
        0.25,
        'Une part va de 0 au premier trait orange. Ce trait est au milieu entre 0 et 0,5, donc entre 0,2 et 0,3.'
      ),
      st(
        'Trois parts : [[3]] × [[0,25]] = §',
        'Quel nombre décimal vaut trois quarts ?',
        0.75,
        'Trois parts vont de 0 au troisième trait orange : 0,25 + 0,25 + 0,25.'
      ),
      st('{2|5} = 2 × [[0,2]] = §', 'Quel nombre décimal vaut deux cinquièmes ?', 0.4, 'Un cinquième vaut 0,2.')
    ],
    c: "Une fraction est un quotient : {3|4}, c'est 3 divisé par 4. On ne remplace jamais la barre par une virgule."
  },
  b_ecritures: {
    t: 'Trois annonces à comparer',
    s: 'Trois associations comptent leurs membres de moins de 18 ans. La première annonce « 1 membre sur 5 », la deuxième « 25 % », la troisième « une part de 0,3 ».',
    q: 'Laquelle a la plus grande part de jeunes ?',
    av: ['La troisième', 'La première', 'La deuxième'],
    m: {
      c: 'Colorier autant de cases que « 1 sur 5 ».',
      s: [['Cases coloriées', 0, 40, 1, 5]],
      h: 152,
      d: (v?: any) => PTS(100, (k?: any) => rc(98 + Math.floor(k / 10) * 14.4, 4 + (k % 10) * 14.4, 14.4, 14.4, k < v ? K[2] : CL[1], 1, 1)),
      b: (v?: any) => `<2:${v} cases> sur 100, soit ${v} %`,
      ok: (v?: any) => v === 20,
      non: "1 sur 5, c'est une colonne sur 5. Le carré a 10 colonnes.",
      oui: "1 sur 5, c'est 20 sur 100."
    },
    e: [
      st('Première : {1|5} = {§|[[100]]}', 'Combien de membres cela fait-il sur 100 ?', 20, 'Compter les cases coloriées.'),
      st('Troisième : 0,3 = {30|100} = § %', 'Quel pourcentage correspond à 0,3 ?', 30, '0,3 = 0,30'),
      st(
        '[[20 %]], [[25 %]] et [[30 %]] : la plus grande part est §',
        'Quelle association a la plus grande part de jeunes ?',
        ['la troisième', 'la première', 'la deuxième'],
        'Les trois parts sont maintenant écrites de la même façon.'
      )
    ],
    c: 'Une fraction, un nombre décimal et un pourcentage peuvent désigner le même nombre. Pour comparer, on choisit une seule écriture.'
  },
  b_compdec: {
    t: 'Le saut le plus long',
    s: "Au saut en longueur, une personne saute 3,7 m. Une autre saute 3,65 m et déclare : « 65 est plus grand que 7, donc j'ai gagné. »",
    q: 'Quel est le saut le plus long ?',
    av: ['3,7 m', '3,65 m', 'Ils sont égaux'],
    m: {
      c: 'Placer le saut de 3,65 m sur le mètre.',
      s: [['Second saut', 3.5, 3.8, 0.01, 3.5, 'm']],
      h: 108,
      d: (v?: any) => {
        const D: any = dro(3.5, 3.8, 0.1, 66, 30, 300, 0.01);
        return D.g + ln(D.X(3.7), 26, D.X(3.7), 66, K[1], 3) + tt(D.X(3.7), 20, '3,7', K[1], 16) + ci(D.X(v), 66, 8, K[2]);
      },
      b: (v?: any) => `Second saut : <2:${nf(rnd(v, 2))} m>`,
      ok: (v?: any) => Math.abs(v - 3.65) < 0.001,
      non: '3,65 est au milieu entre 3,6 et 3,7.',
      oui: 'Le point orange est avant 3,7.'
    },
    e: [
      st('3,7 = 3,7[[§]]', 'Quel chiffre peut-on ajouter à la fin sans changer le nombre ?', 0, "7 dixièmes, c'est 70 centièmes."),
      st(
        '[[70]] centièmes et [[65]] centièmes : 3,7 est §',
        'Comparer 3,7 et 3,65.',
        ['plus grand que 3,65', 'plus petit que 3,65'],
        '70 est plus grand que 65.'
      ),
      st(
        'Entre 3,65 et 3,7, on peut écrire §',
        'Quel nombre se trouve entre les deux ?',
        ['3,68', '3,6', '3,75'],
        'Il faut plus de 65 centièmes et moins de 70.'
      )
    ],
    c: 'On compare les chiffres de même rang, de gauche à droite. Le nombre de chiffres après la virgule ne décide de rien.'
  },
  b_scien: {
    t: 'Écrire une distance géante',
    s: 'La Terre est à environ 150 000 000 km du Soleil. On veut écrire ce nombre sans aligner tous les zéros, sous la forme 1,5 × 10^{?}.',
    q: 'Quel exposant faut-il choisir ?',
    av: ['8', '7', '9'],
    m: {
      c: "Choisir l'exposant pour retrouver 150 000 000.",
      s: [['Exposant', 0, 10, 1, 2]],
      h: 84,
      d: (v?: any) => {
        const t: any = v === 0 ? '1,5' : '15' + '0'.repeat(v - 1),
          n: any = t.length,
          w: any = Math.min(30, 320 / n),
          x: any = 170 - (n * w) / 2;
        return (
          [...t]
            .map(
              (q?: any, k?: any) =>
                (q === ',' ? '' : rc(x + k * w, 18, w - 1, 38, k < 1 ? CL[1] : k <= v ? CL[2] : CL[5], 1, 4)) +
                tt(x + k * w + w / 2, 45, q, K[k < 1 ? 1 : 2], 20)
            )
            .join('') + tt(170, 78, `${v} rangs après le premier chiffre`, K[2], 13)
        );
      },
      b: (v?: any) => `1,5 × 10^{${v}} = <3:${nf(1.5 * 10 ** v)}>`,
      ok: (v?: any) => v === 8,
      non: "Ce n'est pas 150 000 000.",
      oui: 'Il y a 8 chiffres après le 1.'
    },
    e: [
      st('150 000 000 = 1,5 × 10^{§}', "Quel est l'exposant ?", 8, 'La virgule avance de 8 rangs.'),
      st('3 000 000 = [[3]] × 10^{§}', 'Écrire 3 millions de la même façon.', 6, 'Compter les chiffres après le 3.'),
      st('0,002 = [[2]] × 10^{§}', "Pour un nombre plus petit que 1, quel est l'exposant ?", -3, "Il faut diviser 2 par 1 000. L'exposant est négatif.")
    ],
    c: "L'écriture scientifique est le produit d'un nombre compris entre 1 et 10 (10 exclu) et d'une puissance de 10. L'exposant indique la taille du nombre."
  },
  b_carres: {
    t: 'Une terrasse carrée',
    s: 'On construit des terrasses carrées avec des dalles identiques. Une terrasse de 4 dalles de côté demande 16 dalles.',
    q: "Si l'on double le côté, par combien le nombre de dalles est-il multiplié ?",
    av: ['Par 4', 'Par 2', 'Par 8'],
    m: {
      c: 'Doubler le côté de la terrasse de 4 dalles.',
      s: [['Côté', 1, 10, 1, 4]],
      h: 166,
      d: (v?: any) =>
        PTS(v * v, (k?: any) => {
          const l: any = Math.floor(k / v),
            c: any = k % v;
          return rc(90 + c * 16, 3 + l * 16, 16, 16, K[l < 4 && c < 4 ? 1 : 2], 1, 1);
        }),
      b: (v?: any) => `Côté : <1:${PLUR(v, 'dalle')}>. En tout : <3:${PLUR(v * v, 'dalle')}>`,
      ok: (v?: any) => v === 8,
      non: 'Le double de 4 dalles de côté.',
      oui: 'La terrasse bleue de départ rentre 4 fois dans la nouvelle.'
    },
    e: [
      st('8^{2} = [[8]] × [[8]] = §', 'Combien de dalles faut-il pour un côté de 8 dalles ?', 64, '8 rangées de 8 dalles.'),
      st('{64|[[16]]} = §', 'Par combien le nombre de dalles est-il multiplié ?', 4, 'Compter les blocs de 16 dalles.'),
      st('§ × § = 49', "Quel est le côté d'une terrasse carrée de 49 dalles ?", 7, 'Quel nombre multiplié par lui-même donne 49 ?')
    ],
    c: "Le carré d'un nombre est ce nombre multiplié par lui-même. Il ne faut pas le confondre avec le double."
  },
  b_divis: {
    t: 'Ranger sans rien laisser',
    s: 'On range 54 photos dans un album. Chaque page doit contenir le même nombre de photos, sans aucun reste.',
    q: 'Peut-on mettre 3 photos par page ?',
    av: ['Oui', 'Non', 'On ne peut pas savoir'],
    m: {
      c: 'Trouver un nombre de photos par page, supérieur à 3, qui ne laisse aucun reste.',
      s: [['Photos par page', 2, 10, 1, 4]],
      h: 156,
      d: (v?: any) => {
        const pl: any = Math.floor(54 / v),
          r: any = 54 % v;
        return (
          PTS(54, (k?: any) => {
            const pg: any = Math.floor(k / v),
              c: any = k % v,
              re: any = pg >= pl;
            const nb: any = Math.ceil(pl / (v < 4 ? 3 : v < 6 ? 2 : 1)),
              col: any = Math.floor(pg / nb);
            return re ? rc(14 + c * 13, 138, 12, 12, K[4], 1, 2) : rc(14 + col * (v * 13 + 12) + c * 13, 4 + (pg % nb) * 14, 12, 12, K[1], 1, 2);
          }) + (r ? tt(24 + r * 13, 149, 'reste', K[4], 13, 1, 'start') : '')
        );
      },
      b: (v?: any) => `${Math.floor(54 / v)} pages complètes, reste : <4:${54 % v}>`,
      ok: (v?: any) => v > 3 && 54 % v === 0,
      non: 'Il reste des photos, ou bien la page contient moins de 4 photos.',
      oui: 'Aucun reste : ce nombre est un diviseur de 54.'
    },
    e: [
      st('Somme des chiffres de 54 : [[5]] + [[4]] = §', 'Combien vaut la somme des chiffres ?', 9, 'On ajoute 5 et 4.'),
      st(
        '9 est dans la table de 3, donc 54 est §',
        'Que peut-on dire de 54 sans poser de division ?',
        ['divisible par 3', 'non divisible par 3'],
        'Le critère porte sur la somme des chiffres.'
      ),
      st('54 = 3 × §', 'Combien de pages faut-il avec 3 photos par page ?', 18, '3 × 10 = 30 et 3 × 8 = 24.')
    ],
    c: 'Un nombre est divisible par un autre quand le partage tombe juste. Les critères de divisibilité permettent de le savoir sans poser la division.'
  },
  b_droite: {
    t: 'Lire entre deux graduations',
    s: "Sur un manomètre, l'intervalle entre 2 et 3 bars est partagé en 5 parties égales. L'aiguille est sur le 3^{e} petit trait après 2.",
    q: 'Quelle pression faut-il lire ?',
    av: ['2,6 bars', '2,3 bars', '2,03 bars'],
    m: {
      c: 'Placer le repère sur le 3^{e} petit trait après 2.',
      s: [['Pression', 2, 3, 0.1, 2.3, 'bars']],
      h: 84,
      d: (v?: any) => {
        const D: any = dro(2, 3, 1, 46, 30, 300, 0.2);
        return D.g + fle(D.X(v), 8, D.X(v), 44, 1, K[4], 4);
      },
      b: (v?: any) => `Pression : <4:${nf(rnd(v, 1))} bars>`,
      ok: (v?: any) => Math.abs(v - 2.6) < 0.001,
      non: 'Compter les traits à partir de 2, sans compter le trait 2.',
      oui: 'Le 3e petit trait correspond à 2,6, et non à 2,3.'
    },
    e: [
      st('Un intervalle : {1|[[5]]} = §', 'Combien vaut un petit intervalle ?', 0.2, 'On partage 1 en 5 parties égales.'),
      st('2 + [[3]] × [[0,2]] = §', 'Retrouver la pression par le calcul.', 2.6, '3 intervalles après 2.'),
      st('Entre 10 et 20, partagé en 4 : un intervalle vaut §', 'Combien vaut un intervalle sur cette autre graduation ?', 2.5, '{10|4}')
    ],
    c: "On calcule d'abord la valeur d'un intervalle, puis on compte les intervalles à partir d'un nombre connu."
  },
  b_vocab: {
    t: 'Deux devinettes presque pareilles',
    s: 'On choisit un nombre _n. Devinette A : « Calculer le double de _n, puis ajouter 3. » Devinette B : « Ajouter 3 à _n, puis doubler le tout. »',
    q: 'Les deux devinettes donnent-elles le même résultat ?',
    av: ['Non', 'Oui'],
    m: {
      c: 'Trouver le nombre pour lequel la devinette A donne 13.',
      s: [['Valeur de n', 0, 7, 1, 0]],
      h: 120,
      d: (v?: any) => {
        const L_: any = (y?: any, t?: any, g?: any, l?: any) => tt(18, y + 22, t, K[0], 17) + g + tt(326, y + 22, '= ' + l, K[3], 17, 1, 'end');
        const bl: any = (x?: any, y?: any, m?: any, c?: any) => PTS(m, (k?: any) => ci(x + k * 11, y + 16, 4.6, c));
        return (
          L_(10, 'A', bl(42, 0, v, K[1]) + bl(42, 14, v, K[1]) + bl(48 + v * 11 + 8, 7, 3, K[2]), 2 * v + 3) +
          L_(66, 'B', bl(42, 56, v, K[1]) + bl(48 + v * 11 + 8, 56, 3, K[2]) + bl(42, 70, v, K[1]) + bl(48 + v * 11 + 8, 70, 3, K[2]), 2 * (v + 3))
        );
      },
      b: (v?: any) => `<1:_n = ${v}>. A : ${2 * v + 3}. B : ${2 * v + 6}`,
      ok: (v?: any) => v === 5,
      non: 'La devinette A ne donne pas 13.',
      oui: 'Avec le même nombre, B donne toujours 3 de plus que A.'
    },
    e: [
      st('Devinette A : §', 'Quelle expression traduit la devinette A ?', ['2_n + 3', '2(_n + 3)', '5_n'], 'On double seulement _n.'),
      st(
        'Devinette B : §',
        'Quelle expression traduit la devinette B ?',
        ['2(_n + 3)', '2_n + 3', '_n + 6'],
        'On double toute la somme : il faut des parenthèses.'
      ),
      st('2 × ([[10]] + 3) = §', 'Que donne la devinette B avec _n = 10 ?', 26, '10 + 3 = 13, puis on double.')
    ],
    c: "L'ordre des opérations dans la phrase décide de l'expression. Les parenthèses montrent ce que l'on calcule en premier."
  },
  b_prog: {
    t: 'Retrouver le nombre de départ',
    s: 'Une personne pense à un nombre. Elle le multiplie par 4, puis elle ajoute 6. Elle annonce 38.',
    q: 'Pour retrouver son nombre, par quoi faut-il commencer ?',
    av: ['Enlever 6', 'Diviser par 4', 'Multiplier par 4'],
    m: {
      c: 'Chercher le nombre de départ qui donne 38.',
      s: [['Nombre de départ', 0, 12, 1, 2]],
      h: 80,
      d: (v?: any) =>
        [
          [34, v, 1],
          [170, 4 * v, 0],
          [306, 4 * v + 6, 3]
        ]
          .map(([x, n, c]: any) => ci(x, 40, 25, K[c]) + tt(x, 47, n, '#fff', 19))
          .join('') +
        fle(62, 40, 142, 40, 1, K[1]) +
        fle(198, 40, 278, 40, 1, K[2]) +
        tt(102, 30, '× 4', K[1], 16) +
        tt(238, 30, '+ 6', K[2], 16),
      b: (v?: any) => `Résultat : <3:${4 * v + 6}>`,
      ok: (v?: any) => v === 8,
      non: "Le résultat n'est pas 38.",
      oui: "C'est trouvé, mais avec des essais. En partant de la fin, il suffit de deux calculs."
    },
    e: [
      st("Avant d'ajouter 6 : [[38]] − [[6]] = §", "Quel nombre avait-on avant d'ajouter 6 ?", 32, "La dernière opération s'annule en premier."),
      st('Avant de multiplier par 4 : {[[32]]|[[4]]} = §', 'Quel était le nombre de départ ?', 8, 'Le contraire de « multiplier par 4 ».'),
      st('Avec le même programme, on annonce 50. Le nombre de départ est §', 'Retrouver cet autre nombre de départ.', 11, '50 − 6 = 44, puis on divise par 4.')
    ],
    c: "Pour remonter un programme de calcul, on part de la fin et on fait les opérations contraires, dans l'ordre inverse."
  },
  b_instr: {
    t: 'Le robot dessinateur',
    s: 'Un robot répète 3 fois : « avancer, puis tourner ». Il doit dessiner un triangle équilatéral, dont tous les angles mesurent 60°.',
    q: 'De quel angle le robot doit-il tourner à chaque coin ?',
    av: ['120°', '60°', '90°'],
    m: {
      c: "Régler l'angle pour que le triangle se ferme.",
      s: [['Angle', 30, 150, 15, 60, '°']],
      h: 178,
      d: (v?: any) => {
        let x: any = 0,
          y: any = 0,
          a: any = 0;
        const P: any = [[0, 0]];
        for (let k: any = 0; k < 3; k++) {
          x += 84 * Math.cos(a);
          y -= 84 * Math.sin(a);
          P.push([x, y]);
          a += (v * Math.PI) / 180;
        }
        const X: any = P.map((p?: any) => p[0]),
          Y: any = P.map((p?: any) => p[1]),
          ox: any = 170 - (Math.min(...X) + Math.max(...X)) / 2,
          oy: any = 92 - (Math.min(...Y) + Math.max(...Y)) / 2,
          Q: any = P.map((p?: any) => [p[0] + ox, p[1] + oy]);
        return (
          ln(Q[1][0], Q[1][1], Q[1][0] + 40, Q[1][1], K[5], 2, '5 4') +
          sect(Q[1][0], Q[1][1], 24, 0, v, K[2], 0.7) +
          trace(Q, 1, K[1], 5) +
          ci(Q[0][0], Q[0][1], 7, K[3]) +
          ci(Q[3][0], Q[3][1], 5, K[4])
        );
      },
      b: (v?: any) => `Le robot tourne de <2:${v}°>`,
      ok: (v?: any) => v === 120,
      non: "Le point rose d'arrivée n'est pas revenu sur le point vert de départ.",
      oui: "Le robot ne tourne pas de 60°, mais de l'angle placé à l'extérieur du triangle."
    },
    e: [
      st('60 + [[120]] = §', "Combien valent ensemble l'angle du triangle et l'angle du robot ?", 180, 'Ils forment un angle plat.'),
      st('3 virages : [[3]] × [[120]] = §°', 'De combien le robot a-t-il tourné en tout ?', 360, 'Il a fait un tour complet.'),
      st(
        'Hexagone régulier, 6 virages : {[[360]]|[[6]]} = §°',
        'De quel angle tourner pour dessiner un hexagone régulier ?',
        60,
        'On partage le tour complet en 6.'
      )
    ],
    c: 'Une boucle évite de réécrire les mêmes instructions. Pour tracer un polygone régulier, on partage le tour complet de 360° entre les virages.'
  },
  b_repere: {
    t: 'Retrouver une balise',
    s: 'Un drone part du point O. Il doit rejoindre une balise placée au point de coordonnées (−3 ; 2).',
    q: 'Quel est le premier déplacement à faire ?',
    av: ['3 carreaux vers la gauche', '3 carreaux vers le bas', '2 carreaux vers la droite'],
    m: {
      c: 'Placer le drone au point (−3 ; 2).',
      s: [
        ['Horizontal', -5, 5, 1, 0],
        ['Vertical', -3, 4, 1, 0]
      ],
      h: 186,
      d: (v?: any, w?: any) => {
        const r: any = rep_({ x0: -5, x1: 5, y0: -3, y1: 4, u: 21, l: 60, h: 20 });
        return (
          r.g +
          (v ? fle(r.X(0), r.Y(0), r.X(v), r.Y(0), 1, K[1], 4) : '') +
          (w ? fle(r.X(v), r.Y(0), r.X(v), r.Y(w), 1, K[2], 4) : '') +
          ci(r.X(v), r.Y(w), 6, K[3]) +
          tt(r.X(0) - 10, r.Y(0) - 7, 'O', K[0], 13)
        );
      },
      b: (v?: any, w?: any) => {
        const h: any = v ? `<1:${Math.abs(v)} vers la ${v < 0 ? 'gauche' : 'droite'}>` : "0 à l'horizontale",
          u: any = w ? `<2:${Math.abs(w)} vers le ${w < 0 ? 'bas' : 'haut'}>` : '0 à la verticale';
        return `${h}, ${u}`;
      },
      ok: (v?: any, w?: any) => v === -3 && w === 2,
      non: 'Le premier nombre donne le déplacement horizontal. Le signe − indique la gauche.',
      oui: 'Le drone est sur la balise.'
    },
    e: [
      st(
        "Le premier nombre, −3, s'appelle §",
        'Quel est le nom de la première coordonnée ?',
        ["l'abscisse", "l'ordonnée", "l'origine"],
        "On la lit sur l'axe horizontal."
      ),
      st(
        'Un point placé à 4 carreaux à droite de O et 1 carreau en dessous a pour coordonnées ([[4]] ; §)',
        'Quelle est son ordonnée ?',
        -1,
        "En dessous de l'axe horizontal, le nombre est négatif."
      ),
      st('Les points (−3 ; 2) et (2 ; −3) sont §', 'Que peut-on dire de ces deux points ?', ['différents', 'confondus'], "L'ordre des coordonnées compte.")
    ],
    c: "Les coordonnées se lisent dans l'ordre (abscisse ; ordonnée) : d'abord le déplacement horizontal, puis le déplacement vertical."
  },
  b_codage: {
    t: "Se fier à l'œil ?",
    s: "Un triangle dessiné à main levée semble avoir deux côtés de même longueur. Aucun code n'est écrit sur la figure.",
    q: 'Peut-on affirmer que ce triangle est isocèle ?',
    av: ['Non, il manque une information', 'Oui, cela se voit'],
    m: {
      c: 'Placer le sommet A pour que les côtés AB et AC aient la même longueur.',
      s: [['Position de A', 0, 8, 0.5, 3.5]],
      h: 146,
      d: (v?: any) => {
        const u: any = 22,
          x: any = 82,
          y: any = 122,
          A: any = [x + v * u, y - 4.5 * u],
          B: any = [x, y],
          C: any = [x + 8 * u, y],
          o: any = v === 4,
          m: any = (P?: any, Q?: any) => {
            const X: any = (P[0] + Q[0]) / 2,
              Y: any = (P[1] + Q[1]) / 2,
              a: any = Math.atan2(Q[1] - P[1], Q[0] - P[0]) + Math.PI / 2;
            return ln(X - 8 * Math.cos(a), Y - 8 * Math.sin(a), X + 8 * Math.cos(a), Y + 8 * Math.sin(a), K[2], 4);
          };
        return poly_([A, B, C], CL[1]) + (o ? m(A, B) + m(A, C) : '') + tt(A[0], A[1] - 8, 'A') + tt(B[0] - 12, y + 14, 'B') + tt(C[0] + 12, y + 14, 'C');
      },
      b: (v?: any) => `AB = <1:${nf(rnd(Math.hypot(v, 4.5), 2))}> et AC = <2:${nf(rnd(Math.hypot(8 - v, 4.5), 2))}>`,
      ok: (v?: any) => v === 4,
      non: 'Les deux longueurs sont différentes, même si elles se ressemblent.',
      oui: "Les deux longueurs sont égales. On l'indique avec le même petit trait."
    },
    e: [
      st(
        'Deux côtés avec [[le même trait]] : ils sont §',
        'Que signifie le même petit trait sur deux côtés ?',
        ['de même longueur', 'parallèles', 'perpendiculaires'],
        "C'est le code apparu sur la figure."
      ),
      st(
        'Un triangle avec deux côtés de même longueur est §',
        'Quel est le nom de ce triangle ?',
        ['isocèle', 'rectangle', 'équilatéral'],
        'Il suffit de deux côtés égaux.'
      ),
      st(
        'Un [[petit carré]] dans un angle indique §',
        'Que signifie ce code ?',
        ['un angle droit', 'un angle de 45°', 'deux côtés égaux'],
        "Il ressemble au coin d'une équerre."
      )
    ],
    c: "On ne conclut jamais à l'œil. Les codes de la figure donnent les informations sûres : longueurs égales, angles droits."
  },
  b_angles: {
    t: 'Une porte et son mur',
    s: "Vue de dessus, une porte fermée est dans le prolongement du mur. On l'ouvre, puis on mesure l'angle d'ouverture. Quand elle est ouverte à fond, elle touche l'autre mur : elle a tourné de 180°.",
    q: 'La porte est ouverte de 140°. De combien peut-elle encore tourner ?',
    av: ['40°', '50°', '220°'],
    m: {
      c: 'Ouvrir la porte de 140°.',
      s: [['Ouverture', 0, 180, 10, 30, '°']],
      h: 158,
      d: (v?: any) => {
        const t: any = (v * Math.PI) / 180;
        return (
          ln(40, 130, 170, 130, K[5], 7) +
          ln(170, 130, 300, 130, K[5], 2, '6 5') +
          sect(170, 130, 46, 0, v, K[1], 0.6) +
          sect(170, 130, 34, v, 180, K[2], 0.6) +
          ln(170, 130, 170 + 112 * Math.cos(t), 130 - 112 * Math.sin(t), INK, 6) +
          ci(170, 130, 6, INK) +
          tt(80, 151, 'mur', K[5], 13)
        );
      },
      b: (v?: any) => `<1:Ouverture : ${v}°>, angle ${v === 0 ? 'nul' : v < 90 ? 'aigu' : v === 90 ? 'droit' : v < 180 ? 'obtus' : 'plat'}`,
      ok: (v?: any) => v === 140,
      non: "L'ouverture n'est pas de 140°.",
      oui: "Le secteur orange montre l'angle qui reste jusqu'au mur."
    },
    e: [
      st('[[180]] − [[140]] = §°', "Quel angle reste-t-il jusqu'au mur ?", 40, 'Les deux angles forment un angle plat.'),
      st(
        "140° est compris entre 90° et 180° : l'angle est §",
        'Quel est le nom de cet angle ?',
        ['obtus', 'aigu', 'plat'],
        "Il est plus grand qu'un angle droit."
      ),
      st("Deux droites se croisent et forment un angle de 65°. L'angle voisin mesure §°", "Combien mesure l'angle voisin ?", 115, '180 − 65')
    ],
    c: 'On nomme un angle en le comparant à 90° et à 180°. Deux angles voisins qui forment une ligne droite ont pour somme 180°.'
  },
  b_somang: {
    t: 'Déformer un triangle',
    s: "Le sommet d'un triangle se déplace. Les trois angles changent tous.",
    q: 'Que devient la somme des trois angles ?',
    av: ['Elle ne change pas', 'Elle augmente si le triangle est plus grand', 'Elle dépend de la forme'],
    m: {
      c: 'Déplacer le sommet pour obtenir un angle droit à gauche.',
      s: [['Position du sommet', 0, 8, 1, 5]],
      h: 156,
      d: (v?: any) => {
        const u: any = 24,
          x: any = 74,
          y: any = 128,
          H: any = 4.5 * u,
          a: any = v ? (Math.atan2(4.5, v) * 180) / Math.PI : 90,
          b: any = v < 8 ? (Math.atan2(4.5, 8 - v) * 180) / Math.PI : 90,
          S_: any = [x + v * u, y - H];
        return (
          poly_([[x, y], [x + 8 * u, y], S_], '#fff') +
          sect(x, y, 26, 0, a, K[1], 0.8) +
          sect(x + 8 * u, y, 26, 180 - b, 180, K[2], 0.8) +
          sect(S_[0], S_[1], 26, 180 + a, 360 - b, K[4], 0.8)
        );
      },
      b: (v?: any) => {
        const a: any = v ? Math.round((Math.atan2(4.5, v) * 180) / Math.PI) : 90,
          b: any = v < 8 ? Math.round((Math.atan2(4.5, 8 - v) * 180) / Math.PI) : 90;
        return `Angles : <1:${a}°>, <2:${b}°> et <4:${180 - a - b}°>`;
      },
      ok: (v?: any) => v === 0,
      non: "L'angle bleu ne mesure pas 90°.",
      oui: "L'angle bleu mesure 90°. Il reste à ajouter les trois angles."
    },
    e: [
      st('[[90]] + [[29]] + [[61]] = §°', 'Quelle est la somme des trois angles ?', 180, 'Ce sont les trois angles de la figure.'),
      st('Avec un autre triangle : 70 + 60 + 50 = §°', 'Quelle est la somme pour cet autre triangle ?', 180, 'Comparer avec le résultat précédent.'),
      st('40 + 75 + [[§]] = 180', 'Deux angles mesurent 40° et 75°. Combien mesure le troisième ?', 65, '180 − 115')
    ],
    c: 'Dans tous les triangles, la somme des trois angles est de 180°. Deux angles suffisent donc pour trouver le troisième.'
  },
  b_solides: {
    t: 'Construire une boîte avec des pailles',
    s: "On fabrique le squelette d'une boîte à chaussures : une paille pour chaque arête, une boule de pâte pour chaque coin.",
    q: 'Combien de pailles faut-il préparer ?',
    av: ['12', '8', '6'],
    m: {
      c: 'Poser les pailles une par une pour terminer la boîte.',
      s: [['Pailles', 0, 14, 1, 3]],
      h: 150,
      d: (v?: any) => {
        const P: any = [
            [80, 128],
            [210, 128],
            [210, 58],
            [80, 58],
            [130, 92],
            [260, 92],
            [260, 22],
            [130, 22]
          ],
          A: any = [
            [0, 1, 1],
            [1, 2, 4],
            [2, 3, 1],
            [3, 0, 4],
            [4, 5, 1],
            [5, 6, 4],
            [6, 7, 1],
            [7, 4, 4],
            [0, 4, 2],
            [1, 5, 2],
            [2, 6, 2],
            [3, 7, 2]
          ];
        return (
          A.slice(0, v)
            .map(([a, b, c]: any) => ln(P[a][0], P[a][1], P[b][0], P[b][1], K[c], 5, a === 4 || b === 4 ? '7 5' : ''))
            .join('') +
          (v > 0 ? P.map((p?: any, k?: any) => (A.slice(0, v).some((a?: any) => a[0] === k || a[1] === k) ? ci(p[0], p[1], 7, INK) : '')).join('') : '') +
          PTS(Math.max(0, v - 12), (k?: any) => ln(290, 60 + k * 16, 330, 60 + k * 16, K[5], 5))
        );
      },
      b: (v?: any) => `Pailles utilisées : <1:${v}>`,
      ok: (v?: any) => v === 12,
      non: "La boîte n'est pas terminée, ou bien il reste des pailles à côté.",
      oui: 'Le squelette est complet avec 12 pailles.'
    },
    e: [
      st(
        '3 couleurs de pailles, § de chaque couleur',
        'Combien y a-t-il de pailles de chaque couleur ?',
        4,
        'Une couleur pour chaque direction : compter les pailles bleues.'
      ),
      st('Boules de pâte : 4 en bas et [[4]] en haut, soit §', 'Combien de sommets la boîte a-t-elle ?', 8, 'Une boule par sommet.'),
      st('Cartons pour fermer la boîte : §', 'Combien de faces faut-il pour fermer la boîte ?', 6, 'Dessus, dessous, devant, derrière et les deux côtés.')
    ],
    c: 'On décrit un solide par ses faces, ses arêtes et ses sommets. Un pavé droit a 6 faces, 12 arêtes et 8 sommets.'
  },
  b_transfo: {
    t: 'Superposer deux drapeaux',
    s: 'Un drapeau bleu et un drapeau gris ont la même taille. On veut placer le bleu exactement sur le gris en le faisant tourner autour du point O.',
    q: 'De quel angle faut-il le faire tourner ?',
    av: ['180°, un demi-tour', '90°, un quart de tour', '360°, un tour complet'],
    m: {
      c: "Faire tourner le drapeau bleu jusqu'à le superposer au gris.",
      s: [['Rotation', 0, 360, 30, 0, '°']],
      h: 184,
      d: (v?: any) => {
        const F: any = (c?: any, s?: any, a?: any) =>
          `<g transform="rotate(${a} 170 92)">${poly_(
            [
              [196, 78],
              [196, 14],
              [244, 22],
              [228, 34],
              [244, 48],
              [202, 48],
              [202, 78]
            ],
            c,
            s
          )}</g>`;
        return F('#D9D7E8', K[5], 180) + F(K[1], K[0], v) + ci(170, 92, 6, K[4]) + tt(170, 116, 'O', K[4], 14);
      },
      b: (v?: any) => `Le drapeau a tourné de <1:${v}°>`,
      ok: (v?: any) => v === 180,
      non: 'Les deux drapeaux ne sont pas superposés.',
      oui: 'Un demi-tour autour de O suffit.'
    },
    e: [
      st(
        "Un demi-tour autour d'un point est une §",
        'Quel est le nom de cette transformation ?',
        ['symétrie centrale', 'symétrie axiale', 'translation'],
        'Le point O est le centre.'
      ),
      st(
        'Faire glisser une figure sans la tourner est une §',
        'Quel est le nom de ce déplacement ?',
        ['translation', 'symétrie axiale', 'symétrie centrale'],
        'La figure suit une flèche.'
      ),
      st(
        "Plier la feuille le long d'une droite donne une §",
        'Quel est le nom de cette transformation ?',
        ['symétrie axiale', 'translation', 'symétrie centrale'],
        "La droite est l'axe."
      ),
      st('Dans les trois cas, les longueurs §', 'Que deviennent les longueurs ?', ['ne changent pas', 'sont doublées'], 'Les deux drapeaux se superposent.')
    ],
    c: 'On reconnaît une transformation au mouvement : glisser, plier ou faire un demi-tour. Ces trois mouvements conservent les longueurs et les angles.'
  },
  b_thales: {
    t: 'Mesurer un arbre avec son ombre',
    s: "Au soleil, un bâton vertical de 2 m a une ombre de 3 m. Au même moment, l'ombre d'un arbre mesure 9 m.",
    q: "Quelle est la hauteur de l'arbre ?",
    av: ['6 m', '8 m', '9 m'],
    m: {
      c: "Régler la hauteur de l'arbre pour que le rayon de soleil touche à la fois les deux sommets.",
      s: [["Hauteur de l'arbre", 2, 8, 1, 3, 'm']],
      h: 184,
      d: (v?: any) => {
        const u: any = 17,
          x: any = 292,
          y: any = 158,
          X: any = (d?: any) => x - d * u,
          Y: any = (h?: any) => y - h * u;
        return (
          ln(10, y, 330, y, K[5], 3) +
          ln(X(0), Y(0), X(13.5), Y(9), '#F08C00', 2.5, '7 5') +
          ln(X(3), y, X(3), Y(2), K[2], 6) +
          ln(X(9), y, X(9), Y(v), K[3], 9) +
          ci(X(9), Y(v), 11, K[3], 0.75) +
          ci(X(0), y, 5, INK) +
          tt(X(3) - 12, Y(0.8), '2', K[2], 15) +
          tt(X(1.5), y + 18, '3 m', K[2], 13) +
          tt(X(6), y + 18, '9 m en tout', K[3], 13)
        );
      },
      b: (v?: any) => `Arbre : <3:${v} m>`,
      ok: (v?: any) => v === 6,
      non: "Le sommet de l'arbre n'est pas sur le rayon de soleil.",
      oui: "Le bâton et l'arbre forment deux triangles de même forme."
    },
    e: [
      st('Ombres : [[3]] × § = [[9]]', "Par combien l'ombre du bâton est-elle multipliée ?", 3, 'De 3 m à 9 m.'),
      st('Hauteurs : [[2]] × [[3]] = § m', "Quelle est la hauteur de l'arbre ?", 6, 'Toutes les longueurs sont multipliées par le même nombre.'),
      st(
        'Un immeuble a une ombre de 30 m au même moment. Sa hauteur est de § m',
        "Quelle est la hauteur de l'immeuble ?",
        20,
        "30 m, c'est 10 fois l'ombre du bâton."
      )
    ],
    c: "Le bâton et l'arbre sont parallèles : les longueurs des deux triangles sont proportionnelles. C'est la propriété de Thalès."
  },
  b_cos: {
    t: 'Placer une échelle',
    s: 'Pour être stable, une échelle doit faire un angle de 60° avec le sol. Avec une échelle de 2 m, le pied se trouve à 1 m du mur.',
    q: 'Avec une échelle deux fois plus longue et le même angle, où se trouve le pied ?',
    av: ['Deux fois plus loin du mur', 'À la même distance du mur', '2 m plus loin'],
    m: {
      c: "Allonger l'échelle pour que son pied soit à 2 m du mur.",
      s: [["Longueur de l'échelle", 1, 6, 1, 2, 'm']],
      h: 176,
      d: (v?: any) => {
        const u: any = 26,
          x: any = 90,
          y: any = 152,
          c: any = (v / 2) * u,
          s: any = ((v * Math.sqrt(3)) / 2) * u;
        return (
          ln(x, 8, x, y, K[5], 6) +
          ln(x, y, 320, y, K[5], 3) +
          ln(x, y - s, x + c, y, K[4], 6) +
          ln(x, y, x + c, y, K[1], 6) +
          sect(x + c, y, 20, 120, 180, VIO, 0.7) +
          tt(x + c + 14, y - 10, '60°', VIO, 14, 1, 'start') +
          tt(x + c / 2, y + 19, nf(v / 2) + ' m', K[1], 14)
        );
      },
      b: (v?: any) => `<4:Échelle : ${v} m>. <1:Pied : ${nf(v / 2)} m>`,
      ok: (v?: any) => v === 4,
      non: "Le pied n'est pas à 2 m du mur.",
      oui: "L'échelle de 4 m a son pied à 2 m du mur."
    },
    e: [
      st('Première échelle : {[[1]]|[[2]]} = §', "Diviser la distance du pied au mur par la longueur de l'échelle.", 0.5, "1 m pour 2 m d'échelle."),
      st('Seconde échelle : {[[2]]|[[4]]} = §', 'Faire le même calcul pour la seconde échelle.', 0.5, "2 m pour 4 m d'échelle."),
      st(
        'Échelle de 7 m : 7 × [[0,5]] = § m',
        "À quelle distance du mur placer le pied d'une échelle de 7 m ?",
        3.5,
        'Le quotient reste le même pour un angle de 60°.'
      )
    ],
    c: "Pour un angle donné, le quotient « côté adjacent sur hypoténuse » est toujours le même. Ce nombre est le cosinus de l'angle : cos 60° = 0,5."
  },
  b_convav: {
    t: 'Recouvrir un carré',
    s: 'Un carré de 1 dm de côté doit être recouvert de petits carreaux de 1 cm de côté.',
    q: 'Combien de carreaux faut-il pour 1 dm² ?',
    av: ['100', '10', '1 000'],
    m: {
      c: "Poser les rangées jusqu'à recouvrir tout le carré.",
      s: [['Rangées', 0, 10, 1, 1]],
      h: 164,
      d: (v?: any) =>
        rc(98, 6, 150, 150, '#fff', 1, 0, INK) +
        PTS(v * 10, (k?: any) => rc(98 + (k % 10) * 15, 141 - Math.floor(k / 10) * 15, 15, 15, K[k < 10 ? 2 : 1], 1, 1)) +
        tt(76, 86, '1 dm', K[0], 14),
      b: (v?: any) => `<1:${PLUR(v, 'rangée')}> de 10 carreaux`,
      ok: (v?: any) => v === 10,
      non: "Le carré n'est pas entièrement recouvert.",
      oui: 'Le carré est recouvert avec 10 rangées de 10 carreaux.'
    },
    e: [
      st('1 dm² = [[10]] × [[10]] = § cm²', 'Combien y a-t-il de carreaux en tout ?', 100, '10 rangées de 10.'),
      st(
        '1 m² = [[100]] × [[100]] = § cm²',
        'Combien de carreaux faut-il pour un carré de 1 m de côté ?',
        10000,
        '1 m = 100 cm : 100 rangées de 100 carreaux.'
      ),
      st(
        '1 dm³ = [[10]] × [[10]] × [[10]] = § cm³',
        'Combien de cubes de 1 cm de côté remplissent un cube de 1 dm de côté ?',
        1000,
        'Il faut 10 couches de 100 cubes.'
      )
    ],
    c: 'Pour les aires, on multiplie deux fois par le rapport des longueurs. Pour les volumes, on multiplie trois fois. Un cube de 1 dm³ contient 1 litre.'
  },
  b_durees: {
    t: 'La durée du film',
    s: 'Un film commence à 14 h 40 et se termine à 16 h 25.',
    q: 'Combien de temps dure le film ?',
    av: ['1 h 45 min', '2 h 15 min', '1 h 85 min'],
    m: {
      c: "Avancer dans le temps jusqu'à la fin du film.",
      s: [['Minutes écoulées', 0, 120, 5, 0, 'min']],
      h: 112,
      d: (v?: any) => {
        const X: any = (m?: any) => 20 + m * 2.4;
        return (
          ln(12, 66, 326, 66, INK, 3) +
          [
            [0, '14 h 40'],
            [20, '15 h'],
            [80, '16 h']
          ]
            .map(([m, l]: any) => ln(X(m), 58, X(m), 74, INK, 3) + tt(X(m) + (m ? 0 : 6), 94, l, K[0], 13))
            .join('') +
          ln(X(0), 66, X(Math.min(v, 20)), 66, K[1], 8) +
          (v > 20 ? ln(X(20), 66, X(Math.min(v, 80)), 66, K[2], 8) : '') +
          (v > 80 ? ln(X(80), 66, X(v), 66, K[4], 8) : '') +
          ci(X(v), 66, 9, K[3]) +
          tt(Math.max(36, Math.min(X(v), 300)), 42, `${Math.floor((880 + v) / 60)} h ${String((880 + v) % 60).padStart(2, '0')}`, K[3], 17)
        );
      },
      b: (v?: any) => `Temps écoulé : <3:${v} min>`,
      ok: (v?: any) => v === 105,
      non: "Il n'est pas 16 h 25.",
      oui: 'Le film a duré 105 minutes.'
    },
    e: [
      st('De 14 h 40 à 15 h : § min', "Combien de minutes y a-t-il jusqu'à 15 h ?", 20, 'Une heure compte 60 minutes.'),
      st('De 15 h à 16 h 25 : 1 h et § min', 'Combien de minutes faut-il ajouter à 1 heure ?', 25, 'De 16 h à 16 h 25.'),
      st('[[20 min]] + [[1 h]] + [[25 min]] = 1 h § min', 'Quelle est la durée totale ?', 45, '20 + 25'),
      st('0,5 h = § min', 'Combien de minutes y a-t-il dans 0,5 heure ?', 30, "C'est la moitié de 60 minutes.")
    ],
    c: 'Une heure compte 60 minutes, et non 100. Pour calculer une durée, on passe par les heures entières.'
  },
  b_perim: {
    t: 'Dérouler une roue',
    s: 'On marque un point sur une roue, puis on la fait rouler. Quand elle a fait exactement un tour, on compare la distance parcourue avec le diamètre.',
    q: 'Combien de fois le diamètre rentre-t-il dans un tour de roue ?',
    av: ['Un peu plus de 3 fois', 'Exactement 2 fois', 'Exactement 4 fois'],
    m: {
      c: "Faire rouler la roue exactement d'un tour.",
      s: [['Rotation', 0, 450, 15, 0, '°']],
      h: 144,
      d: (v?: any) => {
        const r: any = 28,
          x0: any = 44,
          cx: any = x0 + (v / 360) * 2 * Math.PI * r,
          a: any = ((90 + v) * Math.PI) / 180;
        return (
          ln(10, 96, 332, 96, K[5], 3) +
          ln(x0, 96, cx, 96, K[1], 6) +
          ci(cx, 96 - r, r, CL[1]) +
          `<circle cx="${cx}" cy="${96 - r}" r="${r}" fill="none" stroke="${K[1]}" stroke-width="4"/>` +
          ln(cx, 96 - r, cx + r * Math.cos(a), 96 - r + r * Math.sin(a), K[4], 4) +
          ci(cx + r * Math.cos(a), 96 - r + r * Math.sin(a), 5, K[4]) +
          PTS(3, (k?: any) => rc(x0 + k * 2 * r, 106, 2 * r, 16, K[2], 1, 3) + tt(x0 + (2 * k + 1) * r, 119, 'diamètre', '#fff', 11)) +
          ln(x0 + 2 * Math.PI * r, 88, x0 + 2 * Math.PI * r, 132, K[3], 2.5, '4 3')
        );
      },
      b: (v?: any) => `La roue a tourné de <1:${v}°>`,
      ok: (v?: any) => v === 360,
      non: "Un tour complet, c'est 360°.",
      oui: 'Après un tour, la distance dépasse un peu 3 diamètres.'
    },
    e: [
      st(
        "Le nombre qui multiplie le diamètre est environ 3,14. Il s'appelle §",
        'Quel est le nom de ce nombre ?',
        ['π', 'le rayon', '360'],
        "C'est le même nombre pour tous les cercles."
      ),
      st('Roue de 10 cm de diamètre : 3,14 × [[10]] ≈ § cm', 'Quelle distance parcourt cette roue en un tour ?', 31.4, 'π × diamètre'),
      st(
        'Rectangle de 12 m sur 5 m : 2 × ([[12]] + [[5]]) = § m',
        'Pour un rectangle, quel est le tour complet ?',
        34,
        'Il y a deux longueurs et deux largeurs.'
      )
    ],
    c: "Le périmètre est la longueur du contour. Celui d'un cercle est π × diamètre, avec π ≈ 3,14."
  },
  b_graph: {
    t: 'Un graphique qui trompe',
    s: 'Un site affirme : « Le jeu B se vend trois fois plus que le jeu A. » Son graphique montre une barre trois fois plus haute.',
    q: 'Les ventes de B sont-elles vraiment trois fois plus grandes ?',
    av: ['Non', 'Oui'],
    m: {
      c: "Modifier le début de l'axe pour obtenir un graphique honnête.",
      s: [["L'axe commence à", 0, 45, 5, 45]],
      h: 166,
      d: (v?: any) => {
        const H: any = 118,
          y: any = 134,
          k: any = H / (60 - v + 4),
          g: any = v < 40 ? 10 : 5;
        let o: any = '';
        for (let n: any = v; n <= 60; n += v % 10 && g === 10 && n === v ? 5 : g)
          o += ln(66, y - (n - v) * k, 300, y - (n - v) * k, '#DEDCF2', 1.5) + tt(58, y - (n - v) * k + 5, n, K[5], 12, 1, 'end');
        return (
          o +
          rc(100, y - (50 - v) * k, 60, (50 - v) * k, K[1], 1, 0) +
          rc(206, y - (60 - v) * k, 60, (60 - v) * k, K[2], 1, 0) +
          ln(66, 10, 66, y, INK, 2) +
          ln(60, y, 304, y, INK, 2) +
          tt(130, 154, 'Jeu A', K[1], 14) +
          tt(236, 154, 'Jeu B', K[2], 14)
        );
      },
      b: (v?: any) => `L'axe des ventes commence à <4:${v}>`,
      ok: (v?: any) => v === 0,
      non: "L'axe ne commence pas à 0 : les hauteurs ne montrent pas les vraies valeurs.",
      oui: "Quand l'axe commence à 0, les deux barres sont presque de la même hauteur."
    },
    e: [
      st('Jeu A : § ventes', 'Combien de ventes lit-on pour le jeu A ?', 50, "Suivre le haut de la barre bleue jusqu'à l'axe."),
      st('Jeu B : [[60]] ventes. Écart : 60 − [[50]] = §', 'Combien de ventes de plus le jeu B a-t-il ?', 10, 'On compare les deux valeurs lues.'),
      st('Trois fois plus que A, ce serait 3 × [[50]] = § ventes', 'Combien de ventes B aurait-il si le site disait vrai ?', 150, '3 × 50')
    ],
    c: "Avant de lire un graphique, on regarde les axes : titre, unités, début de la graduation. La hauteur d'une barre se lit sur l'axe, pas à l'œil."
  },
  b_recprop: {
    t: 'Imprimer des photos',
    s: 'Boutique A : 1 photo coûte 2 €, 3 photos coûtent 6 €. Boutique B : 1 photo coûte 3 €, 3 photos coûtent 7 €.',
    q: 'Dans quelle boutique le prix double-t-il quand on double le nombre de photos ?',
    av: ['Dans la boutique A', 'Dans la boutique B', 'Dans les deux'],
    m: {
      c: 'Doubler la commande de 3 photos, puis comparer les prix.',
      s: [['Nombre de photos', 1, 6, 1, 3]],
      h: 172,
      d: (v?: any) => {
        const r: any = rep_({ x0: 0, x1: 6, y0: 0, y1: 14, sy: 2, ux: 40, uy: 19, l: 44, h: 18, xn: '', yn: '€' });
        return (
          r.g +
          PTS(
            6,
            (k?: any) =>
              ci(r.X(k + 1), r.Y(2 * (k + 1)), k + 1 === v ? 8 : 4, K[1], k + 1 <= v ? 1 : 0.25) +
              ci(r.X(k + 1), r.Y(2 * (k + 1) + 1), k + 1 === v ? 8 : 4, K[2], k + 1 <= v ? 1 : 0.25)
          )
        );
      },
      b: (v?: any) => `${PLUR(v, 'photo')} : A <1:${2 * v} €>, B <2:${2 * v + 1} €>`,
      ok: (v?: any) => v === 6,
      non: 'Le double de 3 photos.',
      oui: 'Dans la boutique A, le prix passe de 6 € à 12 €. Dans la boutique B, il passe de 7 € à 13 €.'
    },
    e: [
      st('Boutique B : le double de [[7]] € est § €', 'Quel serait le prix de 6 photos si le prix doublait ?', 14, '2 × 7'),
      st('Boutique A : {2|1} = {6|3} = {12|6} = §', "Quel est le prix d'une photo dans chaque cas ?", 2, 'Les trois quotients sont égaux.'),
      st('Boutique B : {3|1} et {7|3} sont §', 'Que peut-on dire de ces deux quotients ?', ['différents', 'égaux'], '{7|3} ≈ 2,33'),
      st(
        'Le prix est proportionnel au nombre de photos §',
        'Dans quelle boutique y a-t-il proportionnalité ?',
        ['dans la boutique A', 'dans la boutique B'],
        'Il faut toujours le même quotient.'
      )
    ],
    c: "Il y a proportionnalité quand on passe d'une grandeur à l'autre en multipliant toujours par le même nombre. Les points sont alors alignés avec l'origine."
  },
  b_fgraph: {
    t: 'Une randonnée aller-retour',
    s: "La courbe donne la distance qui sépare un groupe de son refuge, selon la durée de marche. Le groupe s'éloigne, puis revient.",
    q: 'Combien de fois le groupe se trouve-t-il à 3 km du refuge ?',
    av: ['Deux fois', 'Une seule fois', 'Jamais'],
    m: {
      c: 'Trouver le moment du retour où le groupe est à 3 km du refuge.',
      s: [['Durée', 0, 6, 0.5, 0, 'h']],
      h: 180,
      d: (v?: any) => {
        const r: any = rep_({ x0: 0, x1: 6, y0: 0, y1: 6, ux: 38, uy: 22, l: 50, h: 20, xn: 'h', yn: 'km' }),
          f: any = (t?: any) => (t <= 4 ? 1 + t : 5 - 2 * (t - 4));
        return (
          r.g +
          trace(
            [
              [0, 1],
              [4, 5],
              [6, 1]
            ].map(([a, b]: any) => [r.X(a), r.Y(b)]),
            1,
            VIO
          ) +
          ln(r.X(v), r.Y(0), r.X(v), r.Y(f(v)), K[1], 3, '5 4') +
          ln(r.X(0), r.Y(f(v)), r.X(v), r.Y(f(v)), K[2], 3, '5 4') +
          ci(r.X(v), r.Y(f(v)), 8, K[3])
        );
      },
      b: (v?: any) => `Après <1:${nf(v)} h> : <2:${nf(v <= 4 ? 1 + v : 13 - 2 * v)} km>`,
      ok: (v?: any) => v === 5,
      non: 'On cherche 3 km, pendant la descente de la courbe.',
      oui: 'Au retour, le groupe est à 3 km du refuge après 5 h.'
    },
    e: [
      st('Après [[4 h]], le groupe est à § km', "Quelle est l'image de 4 ?", 5, "On part de 4 sur l'axe horizontal."),
      st(
        "À l'aller, le groupe est à [[3 km]] après § h",
        "Après combien d'heures est-il à 3 km, à l'aller ?",
        2,
        "On part de 3 sur l'axe vertical et on rejoint la courbe."
      ),
      st('Les nombres [[2]] et [[5]] sont §', 'Que sont 2 et 5 pour le nombre 3 ?', ['ses antécédents', 'ses images'], 'Ils ont tous les deux 3 pour image.')
    ],
    c: "Pour lire une image, on part de l'axe horizontal. Pour lire un antécédent, on part de l'axe vertical. Un nombre peut avoir plusieurs antécédents."
  }
});
