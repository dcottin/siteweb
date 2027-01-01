/* Contenu migré depuis Maths en série (src/lyc1.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { Nq, Qq, Vq, Mq, s_, NN, figF, figTV } from './lyc0';
import { signed, poly, R, pick, nf, rnd, P, mono } from './content';
import { NF_ } from './nouveau';
import { row, tab, ORA } from './figures';
import { pr, F, nz } from './brevet';
import { D_ } from './cours';
import { ex, H, EX } from './exos';
import { cz } from './texte';
import { PB } from './problemes';
/* ===== V11 : notions de seconde ===== */
(() => {
  const N: any = Nq,
    Q: any = Qq,
    W: any = Vq,
    MM: any = Mq,
    s: any = s_,
    inf: any = '+∞',
    sg: any = (b?: any) => signed(b),
    ax: any = (a?: any, b: any = 0) => poly([a, b]);
  /* ---------- Inéquations ---------- */
  NF_('l_ineq', '1111222223333', [
    () => {
      const a: any = R(2, 6),
        b: any = R(1, 9),
        k: any = R(2, 9),
        v: any = alea() < 0.5,
        x: any = v ? k + R(1, 4) : k - R(1, 2);
      return W(
        `${x} est une solution de l'inéquation ${ax(a, b)} &gt; ${a * k + b}.`,
        v,
        `${a} × ${x} + ${b} = ${a * x + b}. Ce résultat est ${v ? 'plus grand' : 'plus petit'} que ${a * k + b}.`
      );
    },
    () => {
      const b: any = R(2, 15),
        k: any = R(2, 20),
        g: any = pick(['&gt;', '&lt;', '≥', '≤']);
      return Q(
        `Résoudre l'inéquation _x + ${b} ${g} ${k + b}.`,
        `_x ${g} ${k}`,
        [`_x ${g} ${k + 2 * b}`, `_x ${({ '&gt;': '&lt;', '&lt;': '&gt;', '≥': '≤', '≤': '≥' } as any)[g]} ${k}`],
        `On enlève ${b} dans les deux membres : _x ${g} ${k + b} − ${b}, donc _x ${g} ${k}.`
      );
    },
    () => {
      const a: any = R(2, 9),
        k: any = R(2, 12);
      return MM(
        `Résoudre l'inéquation ${ax(a)} ≤ ${a * k}.`,
        (f?: any) => row(`_x ${f.s('≤', ['≤', '≥'], 1)} ${f(k)}`),
        `On divise les deux membres par ${a}, qui est positif : le sens ne change pas. _x ≤ {${a * k}|${a}}, donc _x ≤ ${k}.`
      );
    },
    () => {
      const k: any = R(-4, 12),
        [g, i, z]: any = pick([
          ['&gt;', `]${nf(k)} ; ${inf}[`, `[${nf(k)} ; ${inf}[`],
          ['≥', `[${nf(k)} ; ${inf}[`, `]${nf(k)} ; ${inf}[`],
          ['&lt;', `]−∞ ; ${nf(k)}[`, `]−∞ ; ${nf(k)}]`],
          ['≤', `]−∞ ; ${nf(k)}]`, `]−∞ ; ${nf(k)}[`]
        ]),
        h: any = i.includes(inf) ? `]−∞ ; ${nf(k)}[` : `]${nf(k)} ; ${inf}[`;
      return Q(
        `Quel intervalle correspond à _x ${g} ${nf(k)} ?`,
        i,
        [z, h],
        `${/[≥≤]/.test(g) ? `${nf(k)} fait partie des solutions : le crochet est tourné vers ${nf(k)}` : `${nf(k)} ne fait pas partie des solutions : le crochet tourne le dos à ${nf(k)}`}.`
      );
    },
    () => {
      const a: any = R(2, 7),
        b: any = R(1, 12),
        k: any = R(2, 9);
      return MM(
        `Résoudre l'inéquation ${ax(a, b)} &gt; ${a * k + b}.`,
        (f?: any) => row(`${ax(a)} &gt; ${f(a * k)}`, `_x &gt; ${f(k)}`),
        `${a * k + b} − ${b} = ${a * k}<br>{${a * k}|${a}} = ${k}`
      );
    },
    () => {
      const a: any = R(2, 7),
        k: any = R(2, 9);
      return Q(
        `Résoudre l'inéquation ${ax(-a)} &lt; ${a * k}.`,
        `_x &gt; −${k}`,
        [`_x &lt; −${k}`, `_x &gt; ${k}`],
        `On divise par −${a}, qui est négatif : le sens de l'inégalité change.<br>_x &gt; {${a * k}|−${a}}, donc _x &gt; −${k}.`
      );
    },
    () => {
      const c: any = R(2, 5),
        a: any = c + R(1, 4),
        k: any = R(2, 9),
        b: any = R(1, 9),
        d: any = (a - c) * k + b;
      return MM(
        `Résoudre l'inéquation ${ax(a, b)} ≥ ${ax(c, d)}.`,
        (f?: any) => row(`${ax(a - c)} ≥ ${f(d - b)}`, `_x ≥ ${f(k)}`),
        `On regroupe les _x à gauche et les nombres à droite.<br>${a}_x − ${c}_x = ${ax(a - c)} et ${d} − ${b} = ${d - b}<br>_x ≥ ${k}`
      );
    },
    () => {
      const a: any = R(3, 9),
        b: any = R(4, 15),
        k: any = R(4, 12),
        g: any = pick(['un forfait de ' + b + ' €, puis ' + a + ' € par heure', 'une entrée à ' + b + ' €, puis ' + a + ' € par activité']);
      return Q(
        `On paie ${g}. Le budget est de ${a * k + b} €. Quelle inéquation traduit la situation ?`,
        `${ax(a, b)} ≤ ${a * k + b}`,
        [`${ax(a, b)} ≥ ${a * k + b}`, `${ax(b, a)} ≤ ${a * k + b}`],
        `Le prix est ${ax(a, b)}. Il ne doit pas dépasser ${a * k + b}.`
      );
    },
    () => {
      const a: any = R(2, 6),
        k: any = R(3, 9),
        r: any = R(1, a - 1),
        b: any = R(2, 9);
      return N(
        `Quel est le plus grand nombre entier solution de ${ax(a, b)} ≤ ${a * k + r + b} ?`,
        k,
        `${ax(a)} ≤ ${a * k + r}<br>_x ≤ {${a * k + r}|${a}} ${Number.isInteger(((a * k + r) / a) * 100) ? '=' : '≈'} ${nf(rnd((a * k + r) / a, 2))}<br>Le plus grand entier est ${k}.`
      );
    },
    () => {
      const a: any = R(6, 9),
        c: any = R(3, 5),
        k: any = R(4, 9),
        F_: any = (a - c) * k;
      return N(
        `Sans carte, une séance coûte ${a} €. Avec une carte à ${F_} €, elle coûte ${c} €. À partir de combien de séances la carte est-elle moins chère ?`,
        k + 1,
        `${ax(a)} &gt; ${ax(c, F_)}<br>${ax(a - c)} &gt; ${F_}<br>_x &gt; ${k}<br>Il faut au moins ${k + 1} séances.`,
        { unit: 'séances' }
      );
    },
    () => {
      const a: any = R(2, 5),
        b: any = R(3, 12),
        k: any = R(2, 6);
      return MM(
        `Résoudre l'inéquation ${ax(-a, b)} ≥ ${nf(b + a * k)}.`,
        (f?: any) => row(`${ax(-a)} ≥ ${f(a * k)}`, `_x ${f.s('≤', ['≤', '≥'], 1)} ${f(-k)}`),
        `${nf(b + a * k)} − ${b} = ${a * k}<br>On divise par −${a} : le sens change. _x ≤ −${k}`
      );
    },
    () => {
      const a: any = R(2, 5),
        k: any = R(2, 6),
        q: any = pr();
      return Q(
        `${q} résout ${ax(-a)} &gt; ${a * k} et trouve _x &gt; −${k}. Quelle erreur a été commise ?`,
        "Le sens de l'inégalité devait changer.",
        ['Il fallait multiplier au lieu de diviser.', "Il n'y a pas d'erreur."],
        `On divise par le nombre négatif −${a} : _x &lt; −${k}.`
      );
    },
    () => {
      const c: any = R(40, 90),
        m: any = R(6, 12) * 10,
        k0: any = R(5, 12),
        M_: any = Math.ceil((c + m * k0) / 50) * 50,
        k: any = Math.floor((M_ - c) / m);
      return N(
        `Un ascenseur supporte au plus ${M_} kg. Une personne de ${c} kg monte avec des colis de ${m} kg chacun. Combien de colis peut-on charger au maximum ?`,
        k,
        `${ax(m, c)} ≤ ${M_}<br>${ax(m)} ≤ ${M_ - c}<br>Le plus grand nombre entier possible est ${k}, car ${m} × ${k} = ${m * k} et ${m} × ${k + 1} = ${m * (k + 1)}.`,
        { unit: 'colis' }
      );
    }
  ]);
  NN('l_ineq', {
    p: () => {
      const a: any = R(2, 5),
        b: any = R(2, 9),
        k: any = R(3, 8);
      return [
        `Résoudre l'inéquation ${ax(a, b)} ≤ ${a * k + b}.`,
        [
          s(
            `${ax(a)} ≤ [[${a * k + b}]] − [[${b}]] = §`,
            `Quel nombre obtient-on quand on enlève ${b} dans les deux membres ?`,
            a * k,
            'On veut garder seulement les _x à gauche.'
          ),
          s(
            `On divise par [[${a}]] : le sens de l'inégalité §`,
            'Le diviseur est positif. Que fait le sens ?',
            ['ne change pas', 'change'],
            'Le sens change seulement avec un nombre négatif.'
          ),
          s(`_x ≤ {[[${a * k}]]|[[${a}]]} = §`, 'Quel est le résultat de la division ?', k, `Chercher le nombre qui, multiplié par ${a}, donne ${a * k}.`),
          s(
            `Les solutions sont les nombres de l'intervalle §`,
            'Quel intervalle correspond ?',
            [`]−∞ ; ${k}]`, `[${k} ; ${inf}[`],
            'On garde les nombres plus petits que la borne.'
          )
        ]
      ];
    },
    v: [
      'Une inéquation peut avoir une infinité de solutions.',
      'On peut ajouter un même nombre aux deux membres sans changer le sens.',
      "Quand on divise par un nombre négatif, le sens de l'inégalité change."
    ],
    f: [
      ["L'inéquation 2_x &gt; 6 a une seule solution : 3.", 'Tous les nombres plus grands que 3 sont solutions.'],
      ["L'intervalle ]4 ; +∞[ contient le nombre 4.", 'Le crochet tourne le dos à 4 : 4 est exclu.'],
      ['Si −2_x &gt; 10, alors _x &gt; −5.', 'On divise par −2 : _x &lt; −5.']
    ],
    r: [
      ['_x &gt; 3', ']3 ; +∞['],
      ['_x ≥ 3', '[3 ; +∞['],
      ['_x &lt; 3', ']−∞ ; 3['],
      ['_x ≤ 3', ']−∞ ; 3]']
    ],
    o: ['Regrouper les _x dans un membre', "Regrouper les nombres dans l'autre membre", 'Diviser par le coefficient de _x', "Écrire l'intervalle des solutions"]
  });
  D_('l_ineq', {
    l: 'Les solutions de _x &gt; 2 forment un intervalle sur la droite graduée.',
    d: [
      'Une *inéquation* est une inégalité qui contient {{une inconnue}}, comme 2_x + 1 &gt; 5.',
      "Une *solution* est une valeur de l'inconnue qui {{rend l'inégalité vraie}}.",
      "Un *intervalle* est l'ensemble de {{tous les nombres compris}} entre deux bornes. Le symbole +∞ (plus l'infini) signifie qu'il n'y a pas de fin."
    ],
    r: [
      'On peut ajouter ou soustraire {{un même nombre}} aux deux membres.',
      'On peut multiplier ou diviser par un nombre positif : le sens {{ne change pas}}.',
      "Si l'on multiplie ou divise par un nombre négatif, le sens de l'inégalité {{change}}.",
      'Un crochet tourné {{vers le nombre}} indique que ce nombre est une solution.'
    ],
    m: [
      "Regrouper les _x dans un membre et les nombres dans l'autre.",
      'Diviser par le coefficient de _x, en regardant son signe.',
      'Écrire les solutions avec un intervalle.'
    ],
    ex: ['Résoudre 3_x + 4 ≤ 19.', '3_x ≤ 19 − 4', '3_x ≤ 15', '_x ≤ {15|3}, donc _x ≤ 5.', "Les solutions sont les nombres de l'intervalle ]−∞ ; 5]."]
  });
  /* ---------- Variations lues sur une courbe ---------- */
  // courbe par morceaux : points (x, y) reliés en douceur
  const doux: any = (P_?: any) => {
    const L: any = [];
    for (let i: any = 0; i < P_.length - 1; i++) {
      const [a, b]: any = P_[i],
        [c, d]: any = P_[i + 1];
      for (let k: any = i ? 1 : 0; k <= 16; k++) {
        const t: any = k / 16,
          z: any = (1 - Math.cos(Math.PI * t)) / 2;
        L.push([rnd(a + (c - a) * t, 3), rnd(b + (d - b) * z, 3)]);
      }
    }
    return L;
  };
  const bosse: any = () => {
    const up: any = alea() < 0.5,
      x: any = [R(-3, -2), R(-1, 0), R(2, 3), R(4, 5)],
      h: any = R(3, 5),
      b: any = R(-2, 0),
      m: any = R(b + 1, h - 1),
      n: any = R(b + 1, h - 1);
    return { x, y: up ? [m, h, b, n] : [m, b, h, n], up };
  };
  const figB: any = (c?: any) => figF({ x0: -3, x1: 5, y0: -3, y1: 6 }, doux(c.x.map((v?: any, i?: any) => [v, c.y[i]]))),
    tvB: any = (c?: any, S?: any) =>
      figTV(
        c.x.map((v?: any) => nf(v)),
        c.y.map((v?: any, i?: any) => [nf(v), (c.up ? [0, 1, 0, 1] : [1, 0, 1, 0])[i]]),
        S
      );
  const I_: any = (a?: any, b?: any) => `[${nf(a)} ; ${nf(b)}]`;
  NF_('l_varia', '111122222333', [
    () => {
      const c: any = bosse(),
        i: any = R(0, 2),
        cr: any = c.y[i + 1] > c.y[i];
      return Q(
        `La fonction _f est définie sur ${I_(c.x[0], c.x[3])}. Quel est son sens de variation sur ${I_(c.x[i], c.x[i + 1])} ?`,
        cr ? 'croissante' : 'décroissante',
        [cr ? 'décroissante' : 'croissante', 'constante'],
        `De gauche à droite, la courbe ${cr ? 'monte' : 'descend'}.`,
        { fig: figB(c) }
      );
    },
    () => {
      const c: any = bosse();
      return N('Lire le maximum de la fonction _f.', Math.max(...c.y), `Le point le plus haut a pour ordonnée ${nf(Math.max(...c.y))}.`, { fig: figB(c) });
    },
    () => {
      const c: any = bosse();
      return N('Lire le minimum de la fonction _f.', Math.min(...c.y), `Le point le plus bas a pour ordonnée ${nf(Math.min(...c.y))}.`, { fig: figB(c) });
    },
    () => {
      const c: any = bosse(),
        i: any = R(0, 2),
        cr: any = c.y[i + 1] > c.y[i];
      return Q(
        `D'après le tableau, que fait _f sur ${I_(c.x[i], c.x[i + 1])} ?`,
        cr ? 'Elle est croissante.' : 'Elle est décroissante.',
        [cr ? 'Elle est décroissante.' : 'Elle est croissante.', 'Elle est constante.'],
        `La flèche ${cr ? 'monte' : 'descend'}.`,
        { fig: tvB(c) }
      );
    },
    () => {
      const c: any = bosse(),
        m: any = Math.max(...c.y);
      return N(
        `Pour quelle valeur de _x la fonction _f atteint-elle son maximum ?`,
        c.x[c.y.indexOf(m)],
        `Le point le plus haut a pour coordonnées (${nf(c.x[c.y.indexOf(m)])} ; ${nf(m)}). La valeur de _x se lit sur l'axe horizontal.`,
        { fig: figB(c) }
      );
    },
    () => {
      const c: any = bosse(),
        m: any = Math.min(...c.y);
      return N(
        "D'après le tableau, pour quelle valeur de _x la fonction _f atteint-elle son minimum ?",
        c.x[c.y.indexOf(m)],
        `La plus petite valeur de _f(_x) est ${nf(m)}. Elle est écrite sous _x = ${nf(c.x[c.y.indexOf(m)])}.`,
        { fig: tvB(c) }
      );
    },
    () => {
      const c: any = bosse(),
        mot: any = (i?: any) => (c.y[i + 1] > c.y[i] ? 'croissante' : 'décroissante');
      return MM(
        'Décrire les variations de _f.',
        (f?: any) => row(...[0, 1, 2].map((i?: any) => `Sur ${I_(c.x[i], c.x[i + 1])} : ${f.s(mot(i), ['croissante', 'décroissante'], 1)}`)),
        [0, 1, 2].map((i?: any) => `Sur ${I_(c.x[i], c.x[i + 1])}, la courbe ${mot(i) === 'croissante' ? 'monte' : 'descend'}.`).join('<br>'),
        { fig: figB(c) }
      );
    },
    () => {
      const c: any = bosse();
      return MM(
        'Compléter la dernière ligne du tableau de variations de _f avec les valeurs lues sur la courbe.',
        (f?: any) =>
          tab([
            ['_x', ...c.x.map((v?: any) => nf(v))],
            ['_f(_x)', ...c.y.map((v?: any) => f(v))]
          ]),
        c.x.map((v?: any, i?: any) => `_f(${nf(v)}) = ${nf(c.y[i])}`).join('<br>'),
        { fig: figB(c) }
      );
    },
    () => {
      const c: any = bosse(),
        z: any = { ...c, y: [c.y[3], c.y[2], c.y[1], c.y[0]], up: !c.up };
      return Q(
        'Quel tableau correspond à la courbe : le tableau 1 ou le tableau 2 ?' + '<div>Tableau 1</div>' + tvB(c) + '<div>Tableau 2</div>' + tvB(z),
        'le tableau 1',
        ['le tableau 2'],
        `La courbe commence par ${c.up ? 'monter' : 'descendre'} : la première flèche ${c.up ? 'monte' : 'descend'}.`,
        { fig: figB(c) }
      );
    },
    () => {
      const c: any = bosse(),
        i: any = R(0, 2),
        a: any = c.x[i],
        b: any = c.x[i + 1];
      if (b - a < 2) return F.l_varia[9]();
      const u: any = a + (b - a) / 3,
        v: any = a + (2 * (b - a)) / 3,
        cr: any = c.y[i + 1] > c.y[i];
      return Q(
        `Les nombres _a et _b appartiennent à ${I_(a, b)}, avec _a &lt; _b. Que peut-on dire de _f(_a) et _f(_b) ?`,
        cr ? '_f(_a) &lt; _f(_b)' : '_f(_a) &gt; _f(_b)',
        [cr ? '_f(_a) &gt; _f(_b)' : '_f(_a) &lt; _f(_b)', '_f(_a) = _f(_b)'],
        `Sur cet intervalle, _f est ${cr ? "croissante : l'ordre est conservé" : "décroissante : l'ordre est inversé"}.`,
        { fig: tvB(c) }
      );
    },
    () => {
      const h: any = R(12, 15),
        m: any = R(18, 27),
        n: any = R(6, 12);
      return MM(
        `La température d'une journée augmente de 6 h à ${h} h, passant de ${n} °C à ${m} °C. Elle diminue ensuite jusqu'à ${n + 2} °C à 22 h. Compléter le tableau.`,
        (f?: any) =>
          tab([
            ['heure', '6', f(h), '22'],
            ['température', f(n), f(m), f(n + 2)]
          ]),
        `Le maximum, ${m} °C, est atteint à ${h} h.`
      );
    },
    () => {
      const c: any = bosse(),
        m: any = Math.max(...c.y),
        v: any = alea() < 0.5,
        k: any = v ? m + R(1, 3) : m;
      return W(
        `Sur ${I_(c.x[0], c.x[3])}, l'équation _f(_x) = ${k} n'a aucune solution.`,
        v,
        v ? `Le maximum de _f est ${nf(m)} : _f(_x) ne peut pas atteindre ${k}.` : `_f(_x) = ${k} pour _x = ${nf(c.x[c.y.indexOf(m)])}.`,
        { fig: tvB(c) }
      );
    }
  ]);
  NN('l_varia', {
    p: () => {
      const c: any = bosse(),
        M_: any = Math.max(...c.y),
        i: any = c.y.indexOf(M_),
        cr: any = c.y[1] > c.y[0];
      return [
        `Voici le tableau de variations d'une fonction _f. Décrire _f et trouver son maximum.${tvB(c)}`,
        [
          s(
            `La fonction _f est étudiée sur § `,
            "Quel est l'intervalle d'étude ?",
            [I_(c.x[0], c.x[3]), I_(Math.min(...c.y), M_)],
            'Lire la première et la dernière valeur de la ligne des _x.'
          ),
          s(
            `Sur [[${I_(c.x[0], c.x[1])}]], la flèche ${cr ? 'monte' : 'descend'} : _f est §`,
            'Quel est le sens de variation ?',
            cr ? ['croissante', 'décroissante'] : ['décroissante', 'croissante'],
            'Une flèche qui monte montre une fonction croissante.'
          ),
          s('La plus grande valeur de _f(_x) est §', 'Quel est le maximum ?', M_, 'Comparer les nombres de la dernière ligne.'),
          s(`Il est atteint pour _x = §`, 'Quelle valeur de _x est écrite au-dessus du maximum ?', c.x[i], 'Lire la ligne des _x.')
        ]
      ];
    },
    v: [
      "Le maximum se lit sur l'axe des ordonnées.",
      'Dans un tableau de variations, une flèche qui descend montre une fonction décroissante.',
      'Une fonction peut être croissante, puis décroissante.'
    ],
    f: [
      ["Le maximum d'une fonction se lit sur l'axe des abscisses.", "C'est une valeur de _f(_x) : elle se lit sur l'axe des ordonnées."],
      ['La première ligne du tableau de variations donne les images.', 'La première ligne donne les valeurs de _x.'],
      ['Si _f est décroissante, alors _f(1) &lt; _f(2).', '_f diminue : _f(1) &gt; _f(2).']
    ],
    r: [
      ['la courbe monte', 'fonction croissante'],
      ['la courbe descend', 'fonction décroissante'],
      ['point le plus haut', 'maximum'],
      ['point le plus bas', 'minimum']
    ],
    o: [
      "Repérer l'intervalle d'étude",
      'Suivre la courbe de gauche à droite',
      'Noter les _x où la courbe change de sens',
      'Tracer les flèches et écrire les valeurs de _f(_x)'
    ]
  });
  D_('l_varia', {
    l: 'La courbe et son tableau de variations.',
    d: [
      'Une fonction est *croissante* sur un intervalle quand sa courbe {{monte de gauche à droite}}. Elle est *décroissante* quand sa courbe descend.',
      'Le *maximum* est {{la plus grande valeur}} de _f(_x). Le *minimum* est la plus petite.',
      'Un *tableau de variations* résume {{le sens de variation}} de la fonction avec des flèches.'
    ],
    r: [
      'La première ligne du tableau contient {{les valeurs de _x}} où la courbe change de sens.',
      'Une flèche {{qui monte}} indique une fonction croissante.',
      'Au bout des flèches, on écrit {{les valeurs de _f(_x)}}.',
      "Le maximum et le minimum se lisent {{sur l'axe des ordonnées}}."
    ],
    m: [
      'Suivre la courbe de gauche à droite.',
      'Repérer les points où elle change de sens.',
      'Écrire leurs abscisses en haut et leurs ordonnées au bout des flèches.'
    ],
    ex: [
      "La courbe monte de (−2 ; 1) à (1 ; 5), puis descend jusqu'à (4 ; 0). Décrire les variations de _f.",
      '_f est croissante sur [−2 ; 1].',
      '_f est décroissante sur [1 ; 4].',
      'Le maximum est 5. Il est atteint pour _x = 1.'
    ]
  });
  /* ---------- Résolution graphique f(x) = c ---------- */
  const para: any = () => {
    const h: any = R(0, 2),
      a: any = R(1, 2),
      up: any = alea() < 0.5,
      b: any = up ? R(-2, -1) : R(4, 5),
      g: any = (x?: any) => (up ? (x - h) ** 2 + b : -((x - h) ** 2) + b);
    return { h, a, up, b, g, c: g(h + a), x1: h - a, x2: h + a };
  };
  const figC: any = (z?: any, c?: any, o: any = {}) =>
    figF(
      { x0: -3, x1: 5, y0: -3, y1: 6 },
      z.g,
      ...(c === undefined
        ? []
        : [
            {
              p: [
                [-3, c],
                [5, c]
              ],
              c: ORA,
              n: `y = ${nf(c)}`
            }
          ])
    );
  NF_('l_resg', '11112222333', [
    () => {
      const z: any = para();
      return MM(
        `Résoudre graphiquement l'équation _f(_x) = ${nf(z.c)}. Donner les solutions, de la plus petite à la plus grande.`,
        (f?: any) => row(`_x = ${f(z.x1)} ou _x = ${f(z.x2)}`),
        `La droite d'équation _y = ${nf(z.c)} coupe la courbe en deux points d'abscisses ${nf(z.x1)} et ${nf(z.x2)}.`,
        { fig: figC(z, z.c) }
      );
    },
    () => {
      const z: any = para(),
        k: any = pick([
          [z.c, 2],
          [z.b, 1],
          [z.up ? z.b - 1 : z.b + 1, 0]
        ]);
      return N(
        `Combien de solutions l'équation _f(_x) = ${nf(k[0])} a-t-elle sur [−3 ; 5] ?`,
        k[1],
        `La droite d'équation _y = ${nf(k[0])} et la courbe ont ${['zéro point commun', 'un seul point commun', 'deux points communs'][k[1]]}.`,
        { fig: figC(z) }
      );
    },
    () => {
      const c: any = nz(-2, 5);
      return Q(
        `Quelle droite faut-il tracer pour résoudre _f(_x) = ${nf(c)} ?`,
        `la droite horizontale qui passe par ${nf(c)} sur l'axe des ordonnées`,
        [`la droite verticale qui passe par ${nf(c)} sur l'axe des abscisses`, "l'axe des ordonnées"],
        `On cherche les points de la courbe dont l'ordonnée est ${nf(c)}.`
      );
    },
    () => {
      const a: any = R(-2, 3),
        z: any = para(),
        y: any = z.g(a);
      if (y < -3 || y > 6) return F.l_resg[3]();
      const v: any = alea() < 0.5,
        w: any = v ? y : y + pick([-1, 1]);
      return W(`Le point de coordonnées (${nf(a)} ; ${nf(w)}) appartient à la courbe de _f.`, v, `Pour _x = ${nf(a)}, on lit _f(${nf(a)}) = ${nf(y)}.`, {
        fig: figC(z)
      });
    },
    () => {
      const z: any = para(),
        inn: any = z.up;
      return Q(
        `Résoudre graphiquement l'inéquation _f(_x) &lt; ${nf(z.c)} sur [−3 ; 5].`,
        inn ? `]${nf(z.x1)} ; ${nf(z.x2)}[` : `[−3 ; ${nf(z.x1)}[ ∪ ]${nf(z.x2)} ; 5]`,
        [inn ? `[−3 ; ${nf(z.x1)}[ ∪ ]${nf(z.x2)} ; 5]` : `]${nf(z.x1)} ; ${nf(z.x2)}[`, `]−3 ; ${nf(z.c)}[`],
        `On garde les abscisses des points de la courbe situés au-dessous de la droite. Le symbole ∪ se lit « union » : il réunit deux intervalles.`,
        { fig: figC(z, z.c) }
      );
    },
    () => {
      const z: any = para(),
        inn: any = !z.up;
      return Q(
        `Résoudre graphiquement l'inéquation _f(_x) &gt; ${nf(z.c)} sur [−3 ; 5].`,
        inn ? `]${nf(z.x1)} ; ${nf(z.x2)}[` : `[−3 ; ${nf(z.x1)}[ ∪ ]${nf(z.x2)} ; 5]`,
        [inn ? `[−3 ; ${nf(z.x1)}[ ∪ ]${nf(z.x2)} ; 5]` : `]${nf(z.x1)} ; ${nf(z.x2)}[`, `[${nf(z.x1)} ; ${nf(z.x2)}]`],
        'On garde les abscisses des points de la courbe situés au-dessus de la droite.',
        { fig: figC(z, z.c) }
      );
    },
    () => {
      const a: any = pick([1, 2, 0.5]),
        b: any = R(-1, 2),
        k: any = R(1, 3),
        c: any = a * k + b;
      return N(
        `La droite représente une fonction affine _f. Résoudre graphiquement _f(_x) = ${nf(c)}.`,
        k,
        `Le point de la droite d'ordonnée ${nf(c)} a pour abscisse ${k}.`,
        { fig: figF({}, (x?: any) => a * x + b) }
      );
    },
    () => {
      const z: any = para();
      return MM(
        'Compléter la phrase.',
        (f?: any) =>
          row(
            `Les solutions de _f(_x) = ${nf(z.c)} sont les ${f.s('abscisses', ['abscisses', 'ordonnées'])} des points de la courbe qui ont pour ${f.s('ordonnée', ['abscisse', 'ordonnée'])} ${nf(z.c)}.`
          ),
        "La valeur de _f(_x) se lit sur l'axe vertical, les solutions sur l'axe horizontal."
      );
    },
    () => {
      const h: any = R(2, 3),
        H_: any = pick([5, 6]),
        g: any = (x?: any) => -((x - h) ** 2) + H_,
        c: any = H_ - 1;
      return N(
        `Un ballon est lancé. Sa hauteur, en mètres, est donnée en fonction du temps _x, en secondes. Pendant combien de secondes le ballon est-il à plus de ${c} m ?`,
        2,
        `La courbe est au-dessus de ${c} entre _x = ${h - 1} et _x = ${h + 1}.<br>${h + 1} − ${h - 1} = 2`,
        { unit: 's', fig: figF({ x0: 0, x1: 6, y0: 0, y1: 7, xn: 's', yn: 'm' }, g) }
      );
    },
    () => {
      const p: any = R(1, 2),
        b: any = R(1, 2),
        k: any = R(3, 4) - (p === 2 ? 2 : 0),
        c: any = p * k + b;
      return N(
        `La courbe donne le prix d'un trajet, en dizaines d'euros, en fonction de la distance, en dizaines de kilomètres. Quelle distance, en km, peut-on parcourir pour ${c * 10} € ?`,
        k * 10,
        `${c * 10} € correspond à l'ordonnée ${c}. L'abscisse du point est ${k}, donc ${k * 10} km.`,
        { unit: 'km', fig: figF({ x0: 0, x1: 6, y0: 0, y1: 7 }, (x?: any) => p * x + b) }
      );
    },
    () => {
      const z: any = para(),
        q: any = pr();
      return Q(
        `Pour résoudre _f(_x) = ${nf(z.c)}, ${q} lit l'ordonnée du point d'abscisse ${nf(z.c)}. Que faut-il répondre ?`,
        `C'est faux : cette lecture donne _f(${nf(z.c)}).`,
        ["C'est juste.", "C'est faux : cette lecture donne le maximum."],
        `Il faut partir de ${nf(z.c)} sur l'axe des ordonnées, puis lire les abscisses.`
      );
    }
  ]);
  NN('l_resg', {
    p: () => {
      const z: any = para();
      return [
        `Résoudre graphiquement l'équation _f(_x) = ${nf(z.c)}.${figC(z)}`,
        [
          s(`On trace la droite d'équation _y = §`, 'Quelle droite horizontale faut-il tracer ?', z.c, "C'est la valeur que doit prendre _f(_x)."),
          s('La droite coupe la courbe en § points', 'Combien y a-t-il de points communs ?', 2, 'Suivre la droite de gauche à droite.'),
          s('Première solution : _x = §', "Quelle est l'abscisse du premier point ?", z.x1, "Descendre ou monter jusqu'à l'axe horizontal."),
          s('Seconde solution : _x = §', "Quelle est l'abscisse du second point ?", z.x2, "La lecture se fait sur l'axe horizontal.")
        ]
      ];
    },
    v: [
      "Les solutions de _f(_x) = 3 se lisent sur l'axe des abscisses.",
      "Une équation _f(_x) = c peut n'avoir aucune solution.",
      'Pour résoudre _f(_x) &gt; 2, on cherche les points de la courbe situés au-dessus de la droite _y = 2.'
    ],
    f: [
      ["Les solutions de _f(_x) = 3 se lisent sur l'axe des ordonnées.", "On part de 3 sur l'axe des ordonnées, puis on lit les abscisses."],
      ["L'équation _f(_x) = c a toujours une seule solution.", 'Il peut y en avoir zéro, une ou plusieurs.'],
      ['_f(3) et les solutions de _f(_x) = 3 sont la même chose.', '_f(3) est une image. Les solutions sont des antécédents de 3.']
    ],
    r: [
      ['_f(_x) = c', 'points sur la droite _y = c'],
      ['_f(_x) &gt; c', 'points au-dessus de la droite'],
      ['_f(_x) &lt; c', 'points au-dessous de la droite'],
      ['aucun point commun', 'aucune solution']
    ],
    o: ['Tracer la droite horizontale _y = c', 'Repérer les points communs avec la courbe', 'Lire les abscisses de ces points', 'Écrire les solutions']
  });
  D_('l_resg', {
    l: 'Les solutions de _f(_x) = 2 sont les abscisses des points communs.',
    d: [
      "*Résoudre graphiquement* _f(_x) = c, c'est trouver sur la courbe {{les antécédents de c}}.",
      "La *droite d'équation* _y = c est {{la droite horizontale}} qui coupe l'axe des ordonnées en c."
    ],
    r: [
      'Les solutions de _f(_x) = c sont {{les abscisses des points}} communs à la courbe et à la droite.',
      'Pour _f(_x) &gt; c, on garde les abscisses des points situés {{au-dessus de la droite}}.',
      'Pour _f(_x) &lt; c, on garde les abscisses des points situés {{au-dessous de la droite}}.',
      'Un point (a ; b) appartient à la courbe si {{_f(a) = b}}.'
    ],
    m: ["Tracer la droite horizontale d'équation _y = c.", 'Repérer les points communs avec la courbe.', 'Lire leurs abscisses, puis écrire les solutions.'],
    ex: [
      "La droite d'équation _y = 2 coupe la courbe aux points (−1 ; 2) et (3 ; 2). Résoudre _f(_x) = 2, puis _f(_x) &lt; 2.",
      "L'équation _f(_x) = 2 a deux solutions : −1 et 3.",
      'Entre ces points, la courbe est au-dessous de la droite.',
      "Les solutions de _f(_x) &lt; 2 sont les nombres de l'intervalle ]−1 ; 3[."
    ]
  });
  /* ---------- Fonction carré ---------- */
  const X2: any = '_x^{2}';
  NF_('l_carre', '111122222333', [
    () => {
      const v: any = nz(-9, 9);
      return N(`Soit _f(_x) = ${X2}. Calculer _f(${nf(v)}).`, v * v, `${P(v)}^{2} = ${P(v)} × ${P(v)} = ${v * v}`);
    },
    () => {
      const v: any = R(2, 9),
        w: any = alea() < 0.5;
      return W(`Pour _f(_x) = ${X2}, ${w ? `_f(−${v}) = _f(${v})` : `_f(−${v}) = −${v * v}`}.`, w, `(−${v})^{2} = (−${v}) × (−${v}) = ${v * v}`);
    },
    () => {
      const v: any = R(2, 11);
      return MM(
        `Résoudre l'équation ${X2} = ${v * v}. Donner la solution négative, puis la solution positive.`,
        (f?: any) => row(`_x = ${f(-v)} ou _x = ${f(v)}`),
        `(−${v})^{2} = ${v * v} et ${v}^{2} = ${v * v}`
      );
    },
    () =>
      Q(
        `Quel est le nom de la courbe représentative de _f(_x) = ${X2} ?`,
        'une parabole',
        ['une droite', 'un cercle', 'une hyperbole'],
        "La courbe a un sommet, à l'origine, et l'axe des ordonnées comme axe de symétrie.",
        { fig: figF({ x0: -3, x1: 3, y0: 0, y1: 9, u: 18 }, (x?: any) => x * x) }
      ),
    () => {
      const [i, m]: any = pick([
        [']−∞ ; 0]', 'décroissante'],
        ['[0 ; +∞[', 'croissante']
      ]);
      return Q(
        `Quel est le sens de variation de la fonction carré sur ${i} ?`,
        m,
        [m === 'croissante' ? 'décroissante' : 'croissante', 'constante'],
        'La fonction carré est décroissante avant 0 et croissante après 0.'
      );
    },
    () => {
      const k: any = nz(-5, 6),
        v: any = R(1, 5) * pick([1, -1]);
      return N(
        `Soit _f(_x) = ${mono(k, 2, true)}. Calculer _f(${nf(v)}).`,
        k * v * v,
        `On calcule d'abord le carré.<br>${nf(k)} × ${P(v)}^{2} = ${nf(k)} × ${v * v} = ${nf(k * v * v)}`
      );
    },
    () => {
      const b: any = nz(-6, 8),
        v: any = R(-5, 5);
      return N(`Soit _g(_x) = ${X2}${sg(b)}. Calculer _g(${nf(v)}).`, v * v + b, `${P(v)}^{2}${sg(b)} = ${v * v}${sg(b)} = ${nf(v * v + b)}`);
    },
    () => {
      const b: any = nz(-5, 6);
      return Q(
        `Comment obtient-on la courbe de _g(_x) = ${X2}${sg(b)} à partir de celle de ${X2} ?`,
        `en la déplaçant de ${Math.abs(b)} vers le ${b > 0 ? 'haut' : 'bas'}`,
        [`en la déplaçant de ${Math.abs(b)} vers le ${b > 0 ? 'bas' : 'haut'}`, 'en la rendant plus étroite'],
        `Toutes les images ${b > 0 ? 'augmentent' : 'diminuent'} de ${Math.abs(b)}.`
      );
    },
    () => {
      const k: any = nz(-4, 5);
      return Q(
        `La parabole de _f(_x) = ${mono(k, 2, true)} est-elle tournée vers le haut ou vers le bas ?`,
        k > 0 ? 'vers le haut' : 'vers le bas',
        [k > 0 ? 'vers le bas' : 'vers le haut'],
        `Le nombre qui multiplie ${X2} est ${k > 0 ? 'positif' : 'négatif'}.`
      );
    },
    () => {
      const b: any = R(-2, 2),
        k: any = pick([1, -1]);
      return Q(
        'Quelle fonction est représentée ?',
        `_f(_x) = ${k < 0 ? '−' : ''}${X2}${b ? sg(b) : ''}`,
        [`_f(_x) = ${k > 0 ? '−' : ''}${X2}${b ? sg(b) : ''}`, `_f(_x) = ${k < 0 ? '−' : ''}${X2}${sg(b + (k > 0 ? 2 : -2) || 1)}`],
        `La parabole est tournée vers le ${k > 0 ? 'haut' : 'bas'} et son sommet a pour ordonnée ${nf(b)}.`,
        { fig: figF({ x0: -3, x1: 3, y0: -5, y1: 5, u: 20 }, (x?: any) => k * x * x + b) }
      );
    },
    () => {
      const c: any = R(4, 12),
        h: any = pick([1, 2, 3]);
      return MM(
        `Une dalle carrée a un côté de _x mètres. On ajoute une allée de ${h} m^{2}. L'aire totale est _g(_x). Compléter.`,
        (f?: any) => row(`_g(_x) = _x^{${f(2)}} + ${f(h)}`, `_g(${c}) = ${f(c * c + h)}`),
        `L'aire d'un carré de côté _x est ${X2}.<br>${c}^{2} + ${h} = ${c * c + h}`
      );
    },
    () => {
      const a: any = R(2, 6),
        b: any = a + R(1, 3),
        q: any = pr();
      return Q(
        `${q} affirme : « −${b} est plus petit que −${a}, donc (−${b})^{2} est plus petit que (−${a})^{2}. » Que faut-il répondre ?`,
        `C'est faux : (−${b})^{2} = ${b * b} et (−${a})^{2} = ${a * a}.`,
        ["C'est juste.", "C'est faux : les deux carrés sont égaux."],
        "Sur les nombres négatifs, la fonction carré est décroissante : l'ordre est inversé."
      );
    }
  ]);
  NN('l_carre', {
    p: () => {
      const k: any = R(2, 4),
        v: any = R(2, 5),
        b: any = R(1, 9);
      return [
        `Soit _f(_x) = ${k}${X2} + ${b}. Calculer _f(−${v}).`,
        [
          s(
            `_f([[−${v}]]) = ${k} × ([[−${v}]])^{2} + ${b} : on commence par §`,
            'Quel calcul est prioritaire ?',
            ['le carré', 'la multiplication', "l'addition"],
            'La puissance se calcule en premier.'
          ),
          s(`([[−${v}]])^{2} = (−${v}) × (−${v}) = §`, 'Quel est le carré ?', v * v, 'Le produit de deux nombres négatifs est positif.'),
          s(`${k} × [[${v * v}]] = §`, 'Quel est le produit ?', k * v * v, 'On multiplie maintenant.'),
          s(`[[${k * v * v}]] + ${b} = §`, 'Quel est le résultat final ?', k * v * v + b, "Il reste l'addition.")
        ]
      ];
    },
    v: [
      "Le carré d'un nombre n'est jamais négatif.",
      'La courbe de la fonction carré est une parabole.',
      'La courbe de _x^{2} + 3 est celle de _x^{2} déplacée de 3 vers le haut.'
    ],
    f: [
      ['(−4)^{2} = −16', '(−4) × (−4) = 16'],
      ["L'équation _x^{2} = 9 a une seule solution.", 'Elle en a deux : 3 et −3.'],
      ['La fonction carré est croissante partout.', 'Elle est décroissante avant 0.']
    ],
    r: [
      ['_x^{2}', 'sommet (0 ; 0)'],
      ['_x^{2} + 3', 'sommet (0 ; 3)'],
      ['_x^{2} − 3', 'sommet (0 ; −3)'],
      ['−_x^{2}', 'parabole tournée vers le bas']
    ],
    o: ['Remplacer _x par sa valeur, avec des parenthèses', 'Calculer le carré', 'Multiplier par le coefficient', 'Ajouter le dernier nombre']
  });
  D_('l_carre', {
    l: "La parabole d'équation _y = _x^{2} : l'axe vertical est un axe de symétrie.",
    d: [
      'La *fonction carré* est la fonction qui associe à chaque nombre _x {{son carré _x^{2}}}.',
      "Sa courbe est une *parabole*. Le point le plus bas, ici l'origine, est {{le sommet}} de la parabole."
    ],
    r: [
      'Deux nombres opposés ont {{le même carré}} : (−3)^{2} = 3^{2} = 9.',
      'La fonction carré est décroissante sur ]−∞ ; 0] et {{croissante sur [0 ; +∞[}}.',
      'La courbe de _x^{2} + k est celle de _x^{2} {{déplacée verticalement}} de k.',
      'La courbe de k_x^{2} est tournée vers le haut si {{k est positif}}, vers le bas si k est négatif.'
    ],
    m: ['Remplacer _x par sa valeur, entre parenthèses si elle est négative.', 'Calculer le carré en premier.', 'Multiplier, puis ajouter.'],
    ex: ['Soit _f(_x) = 2_x^{2} − 5. Calculer _f(−3).', '_f(−3) = 2 × (−3)^{2} − 5', '_f(−3) = 2 × 9 − 5', '_f(−3) = 18 − 5', '_f(−3) = 13']
  });
  /* ---------- Droites parallèles et systèmes ---------- */
  NF_('l_syst', '1111222223333', [
    () => {
      const a: any = nz(-4, 5),
        v: any = alea() < 0.5,
        c: any = v ? a : a + pick([-1, 1, 2]) || a + 3,
        b: any = R(1, 6),
        d: any = b + R(1, 5);
      return Q(
        `Les droites d'équations _y = ${ax(a, b)} et _y = ${ax(c, d) || d} sont-elles parallèles ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        v ? `Elles ont le même coefficient directeur : ${nf(a)}.` : `Leurs coefficients directeurs sont différents : ${nf(a)} et ${nf(c)}.`
      );
    },
    () => {
      const x: any = R(-1, 3),
        y: any = R(-1, 4),
        a: any = pick([1, 2]),
        c: any = pick([-1, -2]),
        b: any = y - a * x,
        d: any = y - c * x;
      return MM(
        'Lire les coordonnées du point commun aux deux droites.',
        (f?: any) => row(`(${f(x)} ; ${f(y)})`),
        `Le point d'intersection a pour abscisse ${nf(x)} et pour ordonnée ${nf(y)}.`,
        {
          fig: figF(
            {},
            (t?: any) => a * t + b,
            (t?: any) => c * t + d
          )
        }
      );
    },
    () => {
      const x: any = R(1, 5),
        y: any = R(1, 6),
        a: any = R(2, 4),
        b: any = R(1, 3),
        v: any = alea() < 0.5,
        c: any = a * x + y,
        d: any = b * x - y + (v ? 0 : R(1, 3));
      return W(
        `Le couple (${x} ; ${y}) est solution du système : ${a === 1 ? '' : a}_x + _y = ${c} et ${b === 1 ? '' : b}_x − _y = ${nf(d)}.`,
        v,
        `${a} × ${x} + ${y} = ${c}<br>${b} × ${x} − ${y} = ${nf(b * x - y)}<br>${v ? 'Les deux égalités sont vérifiées.' : "La seconde égalité n'est pas vérifiée."}`
      );
    },
    () => {
      const a: any = R(2, 5),
        b: any = R(1, 6),
        v: any = alea() < 0.5,
        x: any = R(1, 5),
        y: any = a * x + b + (v ? 0 : R(1, 3));
      return Q(
        `Le point (${x} ; ${y}) appartient-il à la droite d'équation _y = ${ax(a, b)} ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        `${a} × ${x} + ${b} = ${a * x + b}. ${v ? "C'est bien l'ordonnée du point." : `L'ordonnée du point est ${y}.`}`
      );
    },
    () => {
      const a: any = nz(-3, 4),
        b: any = R(-5, 6),
        x: any = R(1, 3),
        k: any = R(1, 3),
        y: any = a * x + b,
        z: any = a * (x + k) + b;
      return MM(
        `Une droite passe par A(${x} ; ${nf(y)}) et B(${x + k} ; ${nf(z)}). Trouver son équation _y = a_x + b.`,
        (f?: any) => row(`a = ${f(a)}`, `b = ${f(b)}`),
        `a = {${nf(z)} − ${P(y)}|${x + k} − ${x}} = {${nf(z - y)}|${k}} = ${nf(a)}<br>b = ${nf(y)} − ${P(a)} × ${x} = ${nf(b)}`
      );
    },
    () => {
      const x: any = R(1, 6),
        a: any = R(3, 5),
        c: any = R(1, a - 1),
        b: any = R(1, 6),
        y: any = a * x + b,
        d: any = y - c * x;
      return MM(
        `Résoudre le système : _y = ${ax(a, b)} et _y = ${ax(c, d)}.`,
        (f?: any) => row(`${ax(a, b)} = ${ax(c, d)}`, `_x = ${f(x)}`, `_y = ${f(y)}`),
        `${ax(a - c)} = ${d - b}, donc _x = ${x}.<br>_y = ${a} × ${x} + ${b} = ${y}`
      );
    },
    () => {
      const a: any = R(1, 4),
        b: any = R(1, 5),
        d: any = b + R(1, 4);
      return N(
        `Combien de solutions a le système _y = ${ax(a, b)} et _y = ${ax(a, d)} ?`,
        0,
        "Les deux droites ont le même coefficient directeur et des ordonnées à l'origine différentes : elles sont parallèles et ne se coupent pas."
      );
    },
    () => {
      const a: any = nz(-4, 5),
        b: any = R(1, 9),
        c: any = R(1, 9);
      return N(
        `Une droite est parallèle à la droite d'équation _y = ${ax(a, b)}. Quel est son coefficient directeur ?`,
        a,
        `Deux droites parallèles ont le même coefficient directeur : ${nf(a)}.`
      );
    },
    () => {
      const x: any = R(2, 5),
        y: any = R(1, 4),
        n: any = R(2, 3),
        m: any = R(1, 2),
        S1: any = n * x + y,
        S2: any = m * x + y;
      return MM(
        `Un menu avec ${n} sandwichs et 1 boisson coûte ${S1} €. Avec ${m} sandwich${m > 1 ? 's' : ''} et 1 boisson, il coûte ${S2} €. Trouver les deux prix.`,
        (f?: any) => row(`sandwich : ${f(x)} €`, `boisson : ${f(y)} €`),
        `La différence, ${n - m || 1} sandwich${n - m > 1 ? 's' : ''}, coûte ${S1} − ${S2} = ${S1 - S2} €.<br>Un sandwich coûte ${x} €, puis ${S2} − ${m * x} = ${y} € pour la boisson.`
      );
    },
    () => {
      const x: any = R(3, 8),
        a: any = R(4, 7),
        c: any = R(1, a - 2),
        b: any = R(5, 20),
        d: any = b + (a - c) * x;
      return N(
        `Un magasin de location A demande ${b} € puis ${a} € par jour. Le magasin B demande ${d} € puis ${c} € par jour. Pour combien de jours les prix sont-ils égaux ?`,
        x,
        `${ax(a, b)} = ${ax(c, d)}<br>${ax(a - c)} = ${d - b}<br>_x = ${x}`,
        { unit: 'jours' }
      );
    },
    () => {
      const x: any = R(12, 30),
        y: any = R(5, 11),
        T_: any = x + y;
      return MM(
        `Une salle contient ${T_} tables. Il y a ${x - y} tables de 2 de plus que de tables de 4. Combien y a-t-il de tables de chaque sorte ?`,
        (f?: any) => row(`tables de 2 : ${f(x)}`, `tables de 4 : ${f(y)}`),
        `_x + _y = ${T_} et _x − _y = ${x - y}<br>On ajoute les deux égalités : 2_x = ${2 * x}, donc _x = ${x}.<br>_y = ${T_} − ${x} = ${y}`
      );
    },
    () => {
      const a: any = R(2, 4),
        b: any = R(1, 5),
        x: any = R(2, 6);
      return N(
        `Les droites _y = ${ax(a, b)} et _y = ${a * x + b} se coupent en un point. Quelle est l'abscisse de ce point ?`,
        x,
        `${ax(a, b)} = ${a * x + b}<br>${ax(a)} = ${a * x}<br>_x = ${x}`
      );
    },
    () => {
      const q: any = pr(),
        a: any = R(2, 5),
        b: any = R(1, 6);
      return Q(
        `${q} affirme que les droites _y = ${ax(a, b)} et _y = ${ax(-a, b)} sont parallèles. Que faut-il répondre ?`,
        `C'est faux : elles se coupent au point (0 ; ${b}).`,
        ["C'est juste : elles ont la même ordonnée à l'origine.", "C'est juste : elles ont le même coefficient directeur."],
        `Les coefficients directeurs, ${a} et −${a}, sont différents. Pour _x = 0, les deux droites donnent _y = ${b}.`
      );
    }
  ]);
  NN('l_syst', {
    p: () => {
      const x: any = R(2, 6),
        a: any = R(3, 5),
        c: any = R(1, 2),
        b: any = R(1, 6),
        y: any = a * x + b,
        d: any = y - c * x;
      return [
        `Résoudre le système : _y = ${ax(a, b)} et _y = ${ax(c, d)}.`,
        [
          s(
            `Les deux expressions de _y sont égales : [[${ax(a, b)}]] § [[${ax(c, d)}]]`,
            'Quel signe faut-il écrire ?',
            ['=', '&gt;', '+'],
            'Au point commun, les ordonnées sont les mêmes.'
          ),
          s(`${ax(a - c)} = [[${d}]] − [[${b}]] = §`, 'Quel nombre obtient-on à droite ?', d - b, 'On regroupe les _x à gauche et les nombres à droite.'),
          s(`_x = {[[${d - b}]]|[[${a - c}]]} = §`, 'Quelle est la valeur de _x ?', x, 'On divise par le coefficient de _x.'),
          s(`_y = ${a} × [[${x}]] + ${b} = §`, 'Quelle est la valeur de _y ?', y, 'On remplace _x dans une des deux équations.')
        ]
      ];
    },
    v: [
      'Deux droites parallèles ont le même coefficient directeur.',
      "La solution d'un système vérifie les deux équations.",
      'Deux droites sécantes ont un seul point commun.'
    ],
    f: [
      ["Deux droites qui ont la même ordonnée à l'origine sont parallèles.", "C'est le coefficient directeur qui doit être le même."],
      ['Un couple qui vérifie une seule des deux équations est solution du système.', 'Il doit vérifier les deux équations.'],
      ['Un système a toujours une solution.', "Si les droites sont parallèles, il n'y a pas de point commun."]
    ],
    r: [
      ['même coefficient directeur', 'droites parallèles'],
      ['coefficients différents', 'droites sécantes'],
      ['point commun', 'solution du système'],
      ['aucun point commun', 'aucune solution']
    ],
    o: [
      "Écrire l'égalité des deux expressions de _y",
      "Résoudre l'équation pour trouver _x",
      "Calculer _y avec l'une des équations",
      "Vérifier avec l'autre équation"
    ]
  });
  D_('l_syst', {
    l: 'La solution du système est le point commun aux deux droites.',
    d: [
      'Une droite a pour *équation* _y = a_x + b : un point est sur la droite quand {{ses coordonnées vérifient}} cette égalité.',
      'Deux droites sont *sécantes* quand elles {{se coupent en un point}}.',
      'Un *système* de deux équations est formé de deux égalités que {{_x et _y vérifient}} en même temps.'
    ],
    r: [
      'Deux droites sont parallèles quand elles ont {{le même coefficient directeur}}.',
      'La solution du système est donnée par {{les coordonnées du point commun}} aux deux droites.',
      "Si les droites sont parallèles et distinctes, le système {{n'a pas de solution}}.",
      "Pour trouver l'équation d'une droite passant par deux points, on calcule d'abord {{le coefficient directeur}}, puis b."
    ],
    m: ['Écrire que les deux expressions de _y sont égales.', "Résoudre l'équation obtenue pour trouver _x.", 'Remplacer _x pour calculer _y, puis vérifier.'],
    ex: [
      'Résoudre le système _y = 3_x + 1 et _y = _x + 7.',
      '3_x + 1 = _x + 7',
      '2_x = 6',
      '_x = 3',
      '_y = 3 × 3 + 1 = 10',
      'Le couple (3 ; 10) est la solution.'
    ]
  });
  /* ---------- problèmes ---------- */
  ex('x_carte_salle', "Choisir une carte d'abonnement", '🎟️', ['seconde'], () => {
    const a: any = R(8, 11),
      c: any = R(4, 6),
      k: any = R(5, 9),
      T_: any = (a - c) * k,
      B: any = R(12, 16);
    return {
      intro: cz(
        `Une salle d'escalade propose deux tarifs. Tarif A : ${a} € par séance. Tarif B : une carte à ${T_} €, puis ${c} € par séance. _x est le nombre de séances.`
      ),
      parts: [
        H(
          Mq(
            'Écrire le prix payé avec chaque tarif.',
            (f?: any) => row(`Tarif A : ${f(a)}_x`, `Tarif B : ${f(c)}_x + ${f(T_)}`),
            'Le tarif B a une partie fixe : la carte.'
          ),
          'Repérer ce qui se répète à chaque séance et ce qui se paie une seule fois.'
        ),
        H(
          Qq(
            'Quelle inéquation traduit « le tarif B est moins cher » ?',
            `${c}_x + ${T_} &lt; ${a}_x`,
            [`${c}_x + ${T_} &gt; ${a}_x`, `${c}_x + ${T_} = ${a}_x`],
            'Le prix du tarif B doit être plus petit que celui du tarif A.'
          ),
          'Moins cher veut dire plus petit.'
        ),
        H(
          Mq(
            "Résoudre l'inéquation.",
            (f?: any) => row(`${T_} &lt; ${f(a - c)}_x`, `_x &gt; ${f(k)}`),
            `${a}_x − ${c}_x = ${a - c}_x<br>{${T_}|${a - c}} = ${k}`
          ),
          'Regrouper les termes en x du même côté.'
        ),
        H(
          Nq('À partir de combien de séances le tarif B est-il moins cher ?', k + 1, `Pour ${k} séances, les prix sont égaux. Il faut une séance de plus.`, {
            unit: 'séances'
          }),
          'Le nombre de séances est un entier.'
        ),
        H(
          Nq(
            `Combien économise-t-on avec le tarif B pour ${B} séances ?`,
            a * B - c * B - T_,
            `Tarif A : ${a} × ${B} = ${a * B} €<br>Tarif B : ${c} × ${B} + ${T_} = ${c * B + T_} €<br>${a * B} − ${c * B + T_} = ${a * B - c * B - T_} €`,
            { unit: '€' }
          ),
          'Calculer les deux prix, puis leur écart.'
        )
      ]
    };
  });
  ex('x_temperature', "Lire la température d'un four", '🌡️', ['seconde'], () => {
    const h: any = R(2, 3),
      m: any = pick([5, 6]),
      g: any = (x?: any) =>
        x <= h ? 1 + ((m - 1) * (1 - Math.cos((Math.PI * x) / h))) / 2 : m - ((m - 1) * (1 - Math.cos((Math.PI * (x - h)) / (6 - h)))) / 2,
      fig: any = figF({ x0: 0, x1: 6, y0: 0, y1: 7, u: 26, xn: 'h', yn: '× 100 °C' }, g);
    return {
      intro: cz('Un four chauffe, puis refroidit. La courbe donne sa température, en centaines de degrés, en fonction du temps _x, en heures.') + fig,
      parts: [
        H(
          Nq('Quelle est la température au départ, en °C ?', 100, 'Pour _x = 0, on lit 1, donc 100 °C.', { unit: '°C' }),
          "Lire l'ordonnée du premier point. Un carreau vaut 100 °C."
        ),
        H(
          Mq(
            'Compléter le tableau de variations, en centaines de degrés.',
            (f?: any) =>
              tab([
                ['_x', '0', f(h), '6'],
                ['_f(_x)', '1', f(m), f(1)]
              ]),
            `La courbe monte jusqu'au point (${h} ; ${m}), puis descend.`
          ),
          'Repérer le point le plus haut.'
        ),
        H(
          Nq('Quelle est la température maximale, en °C ?', m * 100, `Le maximum lu est ${m}, donc ${m * 100} °C.`, { unit: '°C' }),
          "Regarder l'ordonnée du point le plus haut."
        ),
        H(
          Qq('Sur quel intervalle le four refroidit-il ?', `[${h} ; 6]`, [`[0 ; ${h}]`, '[0 ; 6]'], 'Le four refroidit quand la courbe descend.'),
          'Refroidir veut dire que la température diminue.'
        ),
        H(
          Nq(
            `Combien de solutions l'équation _f(_x) = ${m - 1} a-t-elle ?`,
            2,
            `La droite _y = ${m - 1} coupe la courbe deux fois : pendant la montée, puis pendant la descente.`
          ),
          'Imaginer la droite horizontale.'
        )
      ]
    };
  });
  ex('x_locations', 'Comparer deux loueurs', '🚐', ['seconde'], () => {
    const x: any = R(4, 8),
      a: any = pick([0.5, 0.6, 0.8]),
      c: any = pick([0.2, 0.3]),
      k: any = x * 50,
      b: any = R(3, 6) * 10,
      d: any = rnd(b + (a - c) * k, 2);
    return {
      intro: cz(
        `Pour louer une camionnette, le loueur A demande ${b} € puis ${nf(a)} € par kilomètre. Le loueur B demande ${nf(d)} € puis ${nf(c)} € par kilomètre. _x est la distance en kilomètres.`
      ),
      parts: [
        H(
          Mq(
            'Écrire les deux équations.',
            (f?: any) => row(`A : _y = ${f(a)}_x + ${f(b)}`, `B : _y = ${f(c)}_x + ${f(d)}`),
            "Le prix au kilomètre est le coefficient directeur, la somme de départ est l'ordonnée à l'origine."
          ),
          'Le prix au kilomètre multiplie la distance.'
        ),
        H(
          Qq(
            'Les deux droites sont-elles parallèles ?',
            'Non, leurs coefficients directeurs sont différents.',
            ['Oui, ce sont deux droites.', 'Oui, leurs coefficients directeurs sont égaux.'],
            `${nf(a)} et ${nf(c)} sont différents.`
          ),
          'Comparer les coefficients directeurs.'
        ),
        H(
          Nq(
            'Pour quelle distance les deux prix sont-ils égaux ?',
            k,
            `${nf(a)}_x + ${b} = ${nf(c)}_x + ${nf(d)}<br>${nf(rnd(a - c, 2))}_x = ${nf(rnd(d - b, 2))}<br>_x = ${k}`,
            { unit: 'km' }
          ),
          'Écrire que les deux expressions sont égales.'
        ),
        H(
          Nq('Quel est alors le prix payé ?', rnd(a * k + b, 2), `${nf(a)} × ${k} + ${b} = ${nf(rnd(a * k + b, 2))} €`, { unit: '€' }),
          "Remplacer x dans l'une des équations."
        ),
        H(
          Qq(
            `On prévoit un trajet de ${k + 100} km. Quel loueur choisir ?`,
            'le loueur B',
            ['le loueur A', 'Les prix sont égaux.'],
            'Le loueur B demande moins pour chaque kilomètre : il est moins cher pour les longs trajets.'
          ),
          'Après le point commun, regarder quel prix augmente le moins vite.'
        )
      ]
    };
  });
  ex('x_arrosage', "Régler un jet d'eau", '⛲', ['seconde'], () => {
    const h: any = R(4, 9),
      v: any = R(1, Math.floor(Math.sqrt(h)));
    return {
      intro: cz(`Un jet d'eau suit une parabole. À la distance _x du centre, en mètres, sa hauteur est _f(_x) = −_x^{2} + ${h}, en mètres.`),
      parts: [
        H(Nq('Quelle est la hauteur du jet au centre ?', h, `_f(0) = −0^{2} + ${h} = ${h}`, { unit: 'm' }), 'Au centre, la distance est égale à 0.'),
        H(
          Qq('Comment est tournée la parabole ?', 'vers le bas', ['vers le haut'], 'Le carré est multiplié par −1, qui est négatif.'),
          'Regarder le signe devant le carré.'
        ),
        H(
          Nq(`Calculer la hauteur du jet à ${v} m du centre.`, h - v * v, `_f(${v}) = −${v}^{2} + ${h} = −${v * v} + ${h} = ${h - v * v}`, { unit: 'm' }),
          "Calculer d'abord le carré."
        ),
        H(
          Nq(
            `La hauteur est la même à ${v} m de l'autre côté. Calculer _f(−${v}).`,
            h - v * v,
            `(−${v})^{2} = ${v * v}<br>_f(−${v}) = −${v * v} + ${h} = ${h - v * v}`,
            { unit: 'm' }
          ),
          "Le carré d'un nombre négatif est positif."
        )
      ]
    };
  });
  Object.assign(PB, { l_ineq: 'x_carte_salle', l_varia: 'x_temperature', l_resg: 'x_temperature', l_carre: 'x_arrosage', l_syst: 'x_locations' });
  EX.x_carte_salle.dif = 2;
  EX.x_temperature.dif = 1;
  EX.x_locations.dif = 3;
  EX.x_arrosage.dif = 1;
})();
