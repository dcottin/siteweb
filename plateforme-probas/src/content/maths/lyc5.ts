/* Contenu migré depuis Maths en série (src/lyc5.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { Nq, Qq, Vq, Mq, s_, PTSn, Aq, NN } from './lyc0';
import { NF_ } from './nouveau';
import { R, pick, rnd, nf, poly } from './content';
import { some, tab, svg, ln, INK, ORA, VIO, tx, row } from './figures';
import { pr, nz, F } from './brevet';
import { D_ } from './cours';
import { ex, H, EX } from './exos';
import { cz } from './texte';
import { PB } from './problemes';
import { PL2 } from './plus2';
import { NIV } from './niveaux';
import { C } from './rappels';
/* ===== V11 : derniers points du programme de lycée (listes et boucle while, angles associés, compléments) ===== */
(() => {
  const N: any = Nq,
    Q: any = Qq,
    W: any = Vq,
    MM: any = Mq,
    s: any = s_,
    r3: any = (t?: any) => `√${t}`;
  const py: any = (...l: any[]) =>
      `<pre class="py">${l.map((z?: any) => z.replace(/</g, '&lt;').replace(/\*/g, '&#42;').replace(/ /g, '&nbsp;')).join('<br>')}</pre>`,
    li: any = (L?: any) => `[${L.join(', ')}]`;
  /* ---------- Listes et boucle while ---------- */
  NF_('l_listes', '11112222333', [
    () => {
      const L: any = PTSn(R(4, 7), () => R(3, 19));
      return N(
        `Qu'affiche ce programme ?${py(`L = ${li(L)}`, 'print(len(L))')}`,
        L.length,
        `len(L) donne le nombre d'éléments de la liste. Il y en a ${L.length}.`
      );
    },
    () => {
      const L: any = some([3, 5, 7, 8, 11, 12, 14, 16, 19], 3),
        v: any = pick([4, 6, 9, 10, 15]);
      return Q(
        `Que contient la liste L à la fin du programme ?${py(`L = ${li(L)}`, `L.append(${v})`)}`,
        li([...L, v]),
        [li([v, ...L]), li(L.map((z?: any, k?: any) => (k ? z : v))), li(L.map((z?: any) => z + v))],
        `append ajoute un élément à la fin de la liste.`
      );
    },
    () => {
      const L: any = some([3, 5, 7, 8, 11, 12, 14, 16, 19], 4),
        i: any = R(1, 2),
        v: any = pick([20, 25, 30]);
      return Q(
        `Que contient la liste L à la fin du programme ?${py(`L = ${li(L)}`, `L[${i}] = ${v}`)}`,
        li(L.map((z?: any, k?: any) => (k === i ? v : z))),
        [li(L.map((z?: any, k?: any) => (k === i - 1 ? v : z))), li([...L, v]), li(L.map((z?: any, k?: any) => (k === i ? z + v : z)))],
        `Les rangs commencent à 0. L[${i}] est le ${i + 1}<sup>e</sup> élément : il est remplacé par ${v}.`
      );
    },
    () =>
      Aq(
        'Associer chaque écriture à son rôle.',
        some(
          [
            ['len(L)', "nombre d'éléments de L"],
            ['L.append(5)', 'ajouter 5 à la fin de L'],
            ['L[0]', 'premier élément de L'],
            ['L.remove(5)', 'supprimer le nombre 5 de L'],
            ['L = []', 'créer une liste vide'],
            ['L[-1]', 'dernier élément de L']
          ],
          4
        ),
        'Les rangs commencent à 0, et append ajoute à la fin.'
      ),
    () => {
      const L: any = PTSn(R(3, 5), () => R(2, 12));
      return N(
        `Qu'affiche ce programme ?${py(`L = ${li(L)}`, 's = 0', 'for x in L:', '    s = s + x', 'print(s)')}`,
        L.reduce((a?: any, b?: any) => a + b),
        `La boucle parcourt la liste et ajoute chaque nombre à s : ${L.join(' + ')} = ${L.reduce((a?: any, b?: any) => a + b)}`
      );
    },
    () => {
      const a: any = R(2, 5),
        b: any = R(1, 9),
        n: any = R(3, 4),
        f: any = PTSn(n, (k?: any) => a * k + b);
      return Q(
        `Quelle liste ce programme crée-t-il ?${py(`L = [${a} * k + ${b} for k in range(${n})]`)}`,
        li(f),
        [li(PTSn(n, (k?: any) => a * (k + 1) + b)), li(PTSn(n + 1, (k?: any) => a * k + b)), li(PTSn(n, (k?: any) => a * k))],
        `k prend les valeurs ${PTSn(n, (k?: any) => k).join(', ')}. Pour k = 0, on obtient ${b}.`
      );
    },
    () => {
      const u: any = R(2, 6) * 10,
        a: any = pick([10, 15, 20]),
        t: any = R(3, 5),
        m: any = u + a * t - R(0, a - 1);
      return N(
        `Qu'affiche ce programme ?${py(`S = ${u}`, 'n = 0', `while S < ${m}:`, `    S = S + ${a}`, '    n = n + 1', 'print(n)')}`,
        t,
        `S prend les valeurs ${PTSn(t + 1, (k?: any) => u + a * k).join(' ; ')}. La boucle s'arrête quand S n'est plus inférieur à ${m}, après ${t} tours.`
      );
    },
    () => {
      const c: any = pick([48, 80, 96, 120, 160, 200, 240, 320, 400]);
      return MM(
        `Suivre la valeur de c après chaque tour de boucle.${py(`c = ${c}`, `while c > ${c / 8}:`, '    c = c / 2')}`,
        (f?: any) =>
          tab([
            ['tour', 1, 2, 3],
            ['c', f(c / 2), f(c / 4), f(c / 8)]
          ]),
        `On divise par 2 à chaque tour. La boucle s'arrête quand c vaut ${c / 8}, car ${c / 8} n'est pas supérieur à ${c / 8}.`
      );
    },
    () => {
      const m: any = pick([10, 12, 15]),
        L: any = PTSn(6, () => R(5, 20)),
        n: any = L.filter((z?: any) => z >= m).length;
      return N(
        `La liste T contient les températures de six jours. Qu'affiche ce programme ?${py(`T = ${li(L)}`, 'c = 0', 'for x in T:', `    if x >= ${m}:`, '        c = c + 1', 'print(c)')}`,
        n,
        `Le programme compte les températures supérieures ou égales à ${m} : il y en a ${n}.`
      );
    },
    () => {
      const u: any = R(2, 9),
        q: any = pick([2, 3]),
        n: any = R(3, 4),
        f: any = PTSn(n, (k?: any) => u * q ** k);
      return Q(
        `Quelle liste termes(${n}) renvoie-t-elle ?${py('def termes(n):', '    L = []', `    u = ${u}`, '    for k in range(n):', '        L.append(u)', `        u = u * ${q}`, '    return L')}`,
        li(f),
        [li(f.map((z?: any) => z * q)), li(PTSn(n + 1, (k?: any) => u * q ** k)), li(PTSn(n, (k?: any) => u + q * k))],
        `Le premier élément ajouté est ${u}. Ensuite, on multiplie par ${q} à chaque tour.`
      );
    },
    () => {
      const u: any = R(1, 9) * 10,
        q: any = pr(),
        v: any = pick([['S = S + 5', 'S']]);
      return Q(
        `${q} veut savoir quand S dépasse ${u + 60}.${py(`S = ${u}`, 'n = 0', `while S < ${u + 60}:`, '    n = n + 1', 'print(n)')}Pourquoi le programme ne s'arrête-t-il jamais ?`,
        'La valeur de S ne change pas dans la boucle.',
        ['La variable n doit commencer à 1.', "Il manque l'instruction print dans la boucle."],
        `S vaut toujours ${u}, donc la condition reste vraie. Il faut modifier S à chaque tour.`
      );
    }
  ]);
  NN('l_listes', {
    p: () => {
      const u: any = R(2, 6) * 10,
        a: any = pick([10, 20]),
        m: any = u + 3 * a - pick([0, 5]);
      return [
        `Combien de tours la boucle fait-elle ?${py(`S = ${u}`, `while S < ${m}:`, `    S = S + ${a}`)}`,
        [
          s(`La boucle continue tant que S est § à ${m}`, 'Quelle est la condition ?', ['inférieur', 'supérieur'], 'Lire le signe après S.'),
          s(`Tour 1 : S = [[${u}]] + [[${a}]] = §`, 'Que vaut S après le premier tour ?', u + a, 'Exécuter la ligne décalée.'),
          s(`Tour 2 : S = [[${u + a}]] + [[${a}]] = §`, 'Que vaut S après le deuxième tour ?', u + 2 * a, 'Repartir de la nouvelle valeur.'),
          s(`Tour 3 : S = [[${u + 3 * a}]]. La boucle s'arrête après § tours`, 'Combien de tours y a-t-il eu ?', 3, `${u + 3 * a} n'est pas inférieur à ${m}.`)
        ]
      ];
    },
    v: [
      'Une liste contient plusieurs valeurs, rangées dans un ordre.',
      "len(L) donne le nombre d'éléments de la liste L.",
      "Une boucle while s'arrête quand sa condition devient fausse."
    ],
    f: [
      ['L.append(5) remplace le premier élément par 5.', 'append ajoute 5 à la fin de la liste.'],
      ["On connaît toujours à l'avance le nombre de tours d'une boucle while.", 'Il dépend de la condition.'],
      ['Une liste ne peut plus être modifiée.', 'On peut ajouter, remplacer ou supprimer des éléments.']
    ],
    r: [
      ['for x in L', 'parcourir une liste'],
      ['while', "répéter tant qu'une condition est vraie"],
      ['append', 'ajouter à la fin'],
      ['len', 'compter les éléments']
    ],
    o: ['Écrire les valeurs de départ', 'Tester la condition', 'Exécuter les lignes décalées', 'Revenir tester la condition']
  });
  D_('l_listes', {
    l: 'Une liste range plusieurs valeurs. Une boucle while répète tant que la condition est vraie.',
    d: [
      'Une *liste* est une variable qui contient {{plusieurs valeurs rangées}} dans un ordre. Exemple : L = [12, 15, 9].',
      "Le *rang* d'un élément est {{sa position dans la liste}}. Le premier rang est 0.",
      "Une *boucle while* répète des instructions {{tant qu'une condition est vraie}}."
    ],
    r: [
      "L[0] est {{le premier élément}} et len(L) est {{le nombre d'éléments}} de L.",
      'L.append(5) ajoute 5 {{à la fin de la liste}}. L.remove(5) supprime le premier 5 trouvé.',
      "« for x in L » permet de {{parcourir la liste}} : x prend chaque valeur, l'une après l'autre.",
      '[2 &#42; k for k in range(4)] crée la liste {{[0, 2, 4, 6]}}.',
      "Dans une boucle while, une ligne doit {{changer la valeur testée}}, sinon la boucle ne s'arrête jamais."
    ],
    m: [
      'Écrire la valeur de départ de chaque variable.',
      'Tester la condition avant chaque tour.',
      'Noter les nouvelles valeurs après chaque tour.',
      "S'arrêter dès que la condition est fausse."
    ],
    ex: [
      'S = 50. Tant que S < 80, S augmente de 15. Combien de tours la boucle fait-elle ?'.replace('<', '&lt;'),
      'Tour 1 : S = 50 + 15 = 65',
      'Tour 2 : S = 65 + 15 = 80',
      "80 n'est pas inférieur à 80 : la boucle s'arrête.",
      'La boucle fait 2 tours.'
    ]
  });
  /* ---------- Angles associés ---------- */
  const VR: any = [
      ['0', '1', '0', 0],
      ['{π|6}', `{${r3(3)}|2}`, '{1|2}', 30],
      ['{π|4}', `{${r3(2)}|2}`, `{${r3(2)}|2}`, 45],
      ['{π|3}', '{1|2}', `{${r3(3)}|2}`, 60],
      ['{π|2}', '0', '1', 90]
    ],
    TV: any = VR.slice(1, 4);
  const CS: any = () => {
    const a: any = pick([10, 15, 20, 25, 35, 40, 50, 55, 65, 70, 75, 80]),
      t: any = (a * Math.PI) / 180;
    return { a, c: rnd(Math.cos(t), 2), s: rnd(Math.sin(t), 2) };
  };
  const cer4: any = (P?: any, o: any = {}) =>
    svg(
      240,
      224,
      (() => {
        const cx: any = 114,
          cy: any = 112,
          r: any = 80;
        let b: any = ln(10, cy, 220, cy) + ln(cx, 214, cx, 10) + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
        const q: any = (a?: any) => [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)];
        if (P.length > 1) {
          const [A, B]: any = [q(P[0][0]), q(P[1][0])];
          b += ln(A[0].toFixed(1), A[1].toFixed(1), B[0].toFixed(1), B[1].toFixed(1), ORA, 2, '5 4');
        }
        P.forEach(([a, n, c = VIO]: any) => {
          const [x, y]: any = q(a);
          b +=
            ln(cx, cy, x.toFixed(1), y.toFixed(1), c, 3) +
            `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${c}"/>` +
            tx((cx + (x - cx) * 1.2).toFixed(1), (cy + (y - cy) * 1.17 + 5).toFixed(1), n, { c });
        });
        return b;
      })(),
      'Points symétriques sur le cercle trigonométrique',
      260
    );
  const cou: any = () => {
    const X: any = (v?: any) => 20 + v * 40,
      Y: any = (v?: any) => 62 - 44 * v,
      P: any = (f?: any) => PTSn(81, (k?: any) => `${X((k / 80) * 7).toFixed(1)},${Y(f((k / 80) * 7)).toFixed(1)}`).join(' ');
    return svg(
      316,
      128,
      ln(10, 62, 306, 62) +
        ln(20, 120, 20, 6) +
        `<polyline points="${P(Math.sin)}" fill="none" stroke="${VIO}" stroke-width="3.4"/><polyline points="${P(Math.cos)}" fill="none" stroke="${ORA}" stroke-width="3.4"/>` +
        tx(X(1.95), 14, 'sinus', { c: VIO, s: 14 }) +
        tx(X(5.35), 14, 'cosinus', { c: ORA, s: 14 }) +
        ln(X(Math.PI / 2), 58, X(Math.PI / 2), 66) +
        tx(X(Math.PI / 2) - 2, 82, 'π/2', { s: 13 }) +
        ln(X(Math.PI), 58, X(Math.PI), 66) +
        tx(X(Math.PI) + 8, 54, 'π', { s: 13 }),
      'Courbes des fonctions sinus et cosinus',
      360
    );
  };
  NF_('l_angass', '1111122223333', [
    () => {
      const z: any = CS();
      return N(
        `On donne cos(${z.a}°) ≈ ${nf(z.c)}. Donner une valeur approchée de cos(−${z.a}°).`,
        z.c,
        `Les points associés à ${z.a}° et à −${z.a}° ont la même abscisse : cos(−_x) = cos(_x).`,
        {
          fig: cer4([
            [z.a, 'M'],
            [-z.a, 'N', '#1C7ED6']
          ])
        }
      );
    },
    () => {
      const z: any = CS();
      return N(
        `On donne sin(${z.a}°) ≈ ${nf(z.s)}. Donner une valeur approchée de sin(−${z.a}°).`,
        -z.s,
        `Les ordonnées des points associés à ${z.a}° et à −${z.a}° sont opposées : sin(−_x) = −sin(_x).`,
        {
          fig: cer4([
            [z.a, 'M'],
            [-z.a, 'N', '#1C7ED6']
          ])
        }
      );
    },
    () => {
      const z: any = pick(TV),
        k: any = alea() < 0.5,
        v: any = k ? z[1] : z[2];
      return Q(
        `Quelle est la valeur exacte de ${k ? 'cos' : 'sin'}(${z[0]}) ?`,
        v,
        ['{1|2}', `{${r3(2)}|2}`, `{${r3(3)}|2}`, '1'].filter((t?: any) => t !== v),
        `${z[0]} correspond à ${z[3]}°. On obtient ${k ? 'cos' : 'sin'}(${z[0]}) = ${v}.`
      );
    },
    () => {
      const k: any = alea() < 0.5;
      return Aq(
        `Associer chaque angle à son ${k ? 'cosinus' : 'sinus'}.`,
        some(VR, 4).map((z?: any) => [z[0], z[k ? 1 : 2]]),
        k ? 'Entre 0 et {π|2}, le cosinus diminue de 1 à 0.' : 'Entre 0 et {π|2}, le sinus augmente de 0 à 1.'
      );
    },
    () => {
      const a: any = pick([20, 30, 40, 50, 60, 70, 110, 130, 150]),
        t: any = pick([['supplémentaire', 180], ...(a < 90 ? [['complémentaire', 90]] : [])]);
      return N(
        `Quel est l'angle ${t[0]} d'un angle de ${a}° ?`,
        t[1] - a,
        `La somme de deux angles ${t[0]}s est égale à ${t[1]}° : ${t[1]} − ${a} = ${t[1] - a}`,
        { unit: '°' }
      );
    },
    () => {
      const z: any = CS();
      return MM(
        `On donne cos(${z.a}°) ≈ ${nf(z.c)} et sin(${z.a}°) ≈ ${nf(z.s)}. Compléter pour l'angle ${180 - z.a}°.`,
        (f?: any) => row(`cos(${180 - z.a}°) ≈ ${f(-z.c)}`, `sin(${180 - z.a}°) ≈ ${f(z.s)}`),
        `${180 - z.a} = 180 − ${z.a}. Les deux points sont symétriques par rapport à l'axe vertical : abscisses opposées, même ordonnée.`,
        {
          fig: cer4([
            [z.a, 'M'],
            [180 - z.a, 'N', '#1C7ED6']
          ])
        }
      );
    },
    () => {
      const z: any = CS();
      return MM(
        `On donne cos(${z.a}°) ≈ ${nf(z.c)} et sin(${z.a}°) ≈ ${nf(z.s)}. Compléter pour l'angle ${180 + z.a}°.`,
        (f?: any) => row(`cos(${180 + z.a}°) ≈ ${f(-z.c)}`, `sin(${180 + z.a}°) ≈ ${f(-z.s)}`),
        `${180 + z.a} = 180 + ${z.a}. Les deux points sont opposés par rapport au centre : les deux coordonnées changent de signe.`,
        {
          fig: cer4([
            [z.a, 'M'],
            [180 + z.a, 'N', '#1C7ED6']
          ])
        }
      );
    },
    () => {
      const z: any = CS(),
        k: any = alea() < 0.5;
      return N(
        `On donne cos(${z.a}°) ≈ ${nf(z.c)} et sin(${z.a}°) ≈ ${nf(z.s)}. Donner une valeur approchée de ${k ? 'cos' : 'sin'}(${90 - z.a}°).`,
        k ? z.s : z.c,
        `${90 - z.a}° et ${z.a}° sont complémentaires : on échange le cosinus et le sinus.`
      );
    },
    () => {
      const t: any = pick([
        ['cos(π − _x) = −cos(_x)', 1],
        ['sin(π − _x) = sin(_x)', 1],
        ['cos(π + _x) = cos(_x)', 0],
        ['sin(π + _x) = −sin(_x)', 1],
        ['sin(−_x) = sin(_x)', 0],
        ['cos(−_x) = cos(_x)', 1],
        ['sin(π − _x) = −sin(_x)', 0],
        ['cos({π|2} − _x) = sin(_x)', 1]
      ]);
      return W(`Pour tout nombre _x, ${t[0]}.`, !!t[1], 'Placer les deux points sur le cercle et comparer leurs abscisses ou leurs ordonnées.');
    },
    () => {
      const [d, ref, t, S]: any = pick([
          ['{2π|3}', '{π|3}', 'π − ', 1],
          ['{3π|4}', '{π|4}', 'π − ', 1],
          ['{5π|6}', '{π|6}', 'π − ', 1],
          ['{7π|6}', '{π|6}', 'π + ', -1],
          ['{5π|4}', '{π|4}', 'π + ', -1],
          ['{4π|3}', '{π|3}', 'π + ', -1]
        ]),
        k: any = alea() < 0.5,
        z: any = TV.find((u?: any) => u[0] === ref)!,
        v: any = z[k ? 1 : 2],
        sg: any = k ? -1 : S,
        g: any = (sg < 0 ? '−' : '') + v,
        o: any = z[k ? 2 : 1];
      return Q(
        `Quelle est la valeur exacte de ${k ? 'cos' : 'sin'}(${d}) ?`,
        g,
        [(sg < 0 ? '' : '−') + v, ...(o !== v ? [o, '−' + o] : [`{1|2}`, '−{1|2}'])],
        `${d} = ${t}${ref} et ${k ? 'cos' : 'sin'}(${ref}) = ${v}. ${sg < 0 ? 'Le signe change.' : 'Le signe ne change pas.'}`
      );
    },
    () => {
      const a: any = pick([15, 20, 25, 35, 40, 50, 55, 65, 70, 75]);
      return N(
        `Le point M est associé à l'angle ${a}°. Le point N a la même ordonnée. Quel angle, entre 90° et 180°, est associé au point N ?`,
        180 - a,
        `Les points sont symétriques par rapport à l'axe vertical : 180 − ${a} = ${180 - a}`,
        {
          unit: '°',
          fig: cer4([
            [a, 'M'],
            [180 - a, 'N', '#1C7ED6']
          ])
        }
      );
    },
    () => {
      const k: any = alea() < 0.5;
      return Q(
        k ? 'On connaît la courbe de la fonction sinus. Comment obtenir celle de la fonction cosinus ?' : 'Quelle égalité relie les deux courbes ?',
        k ? 'En la déplaçant de {π|2} vers la gauche' : 'cos(_x) = sin(_x + {π|2})',
        k ? ['En la déplaçant de {π|2} vers la droite', 'En la déplaçant de 1 vers le haut'] : ['cos(_x) = sin(_x) + {π|2}', 'cos(_x) = −sin(_x)'],
        'cos(_x) = sin(_x + {π|2}) : le maximum du sinus est en {π|2}, celui du cosinus est en 0.',
        { fig: cou() }
      );
    },
    () => {
      const z: any = CS(),
        q: any = pr();
      return Q(
        `${q} écrit : « cos(${180 - z.a}°) = cos(${z.a}°), car les deux angles sont supplémentaires. » Que faut-il répondre ?`,
        "C'est faux : les deux cosinus sont opposés.",
        ["C'est juste.", "C'est faux : il faut échanger le cosinus et le sinus."],
        "Les deux points sont de part et d'autre de l'axe vertical. Ce sont les sinus qui sont égaux."
      );
    }
  ]);
  NN('l_angass', {
    p: () => {
      const z: any = CS();
      return [
        `On donne cos(${z.a}°) ≈ ${nf(z.c)} et sin(${z.a}°) ≈ ${nf(z.s)}. En déduire le cosinus et le sinus de ${180 - z.a}°.${cer4([
          [z.a, 'M'],
          [180 - z.a, 'N', '#1C7ED6']
        ])}`,
        [
          s(`${180 - z.a} = § − [[${z.a}]]`, 'De quel angle part-on ?', 180, 'Un demi-tour'),
          s("M et N sont symétriques par rapport à l'axe §", "Quel est l'axe de symétrie ?", ['vertical', 'horizontal'], 'Observer le segment en pointillés.'),
          s(`cos(${180 - z.a}°) ≈ §`, `L'abscisse de M est ${nf(z.c)}. Quelle est celle de N ?`, -z.c, 'Les abscisses sont opposées.'),
          s(`sin(${180 - z.a}°) ≈ §`, `L'ordonnée de M est ${nf(z.s)}. Quelle est celle de N ?`, z.s, 'Les deux points sont à la même hauteur.')
        ]
      ];
    },
    v: ['Deux angles supplémentaires ont le même sinus.', 'Deux angles opposés ont le même cosinus.', 'cos({π|3}) = {1|2}'],
    f: [
      ['Deux angles supplémentaires ont le même cosinus.', 'Leurs cosinus sont opposés.'],
      ['sin(−_x) = sin(_x)', 'sin(−_x) = −sin(_x)'],
      ['sin({π|6}) = sin({π|3})', 'sin({π|6}) = {1|2}, mais sin({π|3}) est environ égal à 0,87.']
    ],
    r: [
      ['π − _x', "symétrie par rapport à l'axe vertical"],
      ['−_x', "symétrie par rapport à l'axe horizontal"],
      ['π + _x', 'symétrie par rapport au centre'],
      ['{π|2} − _x', 'échange du cosinus et du sinus']
    ],
    o: [
      "Placer le point M associé à l'angle connu",
      'Placer le point associé au nouvel angle',
      'Repérer la symétrie',
      'En déduire les coordonnées et leur signe'
    ]
  });
  D_('l_angass', {
    l: 'Une seule position connue donne les trois autres par symétrie.',
    d: [
      'Deux angles sont *opposés* quand {{leur somme est égale}} à 0 : _x et −_x.',
      'Deux angles sont *supplémentaires* quand {{leur somme est égale}} à π, soit 180°.',
      'Deux angles sont *complémentaires* quand leur somme est égale à {π|2}, {{soit 90 degrés}}.'
    ],
    r: [
      'cos(−_x) = cos(_x) et sin(−_x) = {{−sin(_x)}}',
      'cos(π − _x) = {{−cos(_x)}} et sin(π − _x) = sin(_x)',
      'cos(π + _x) = −cos(_x) et sin(π + _x) = {{−sin(_x)}}',
      "Pour l'angle {π|2} − _x, on {{échange le cosinus}} et le sinus.",
      "sin({π|6}) = {1|2} ; sin({π|4}) = {√2|2} ; sin({π|3}) = {√3|2}. Pour le cosinus, {{l'ordre est inversé}}.",
      'La courbe du cosinus est celle du sinus {{déplacée vers la gauche}} de {π|2}.'
    ],
    m: [
      'Écrire le nouvel angle avec un angle connu, par exemple 150° = 180° − 30°.',
      'Placer les deux points sur le cercle.',
      'Repérer la symétrie et en déduire les signes.'
    ],
    ex: ['Donner la valeur exacte de cos({5π|6}).', '{5π|6} = π − {π|6}', 'cos(π − {π|6}) = −cos({π|6})', 'cos({5π|6}) = −{√3|2}']
  });
  /* ---------- problèmes ---------- */
  ex('x_releves', 'Analyser des relevés', '🌡️', ['premiere', 'terminale'], () => {
    const m: any = pick([19, 20, 21]);
    let L: any;
    do L = PTSn(5, () => R(15, 26));
    while (
      L.reduce((a?: any, b?: any) => a + b) % 5 ||
      new Set(L).size < 4 ||
      L.filter((z?: any) => z > m).length < 1 ||
      L.filter((z?: any) => z > m).length > 4
    );
    const S: any = L.reduce((a?: any, b?: any) => a + b),
      n: any = L.filter((z?: any) => z > m).length,
      t0: any = L[4],
      k: any = R(2, 4),
      lim: any = t0 + 2 * k;
    return {
      intro: cz(`Un capteur enregistre la température d'une salle, en degrés, chaque heure. Les relevés sont dans la liste T.${py(`T = ${li(L)}`)}`),
      parts: [
        H(
          MM('Compléter.', (f?: any) => row(`T[0] = ${f(L[0])}`, `len(T) = ${f(5)}`), "T[0] est le premier élément. len(T) est le nombre d'éléments."),
          'Les rangs commencent à 0.'
        ),
        H(
          N(
            `Qu'affiche ce programme ?${py('s = 0', 'for x in T:', '    s = s + x', 'print(s / len(T))')}`,
            S / 5,
            `{${L.join(' + ')}|5} = {${S}|5} = ${S / 5}. Le programme affiche la moyenne.`,
            { unit: '°C' }
          ),
          'La boucle additionne toutes les températures.'
        ),
        H(
          N(
            `Le chauffage s'arrête au-dessus de ${m} °C. Combien de relevés dépassent ${m} °C ?`,
            n,
            `On compte les valeurs supérieures à ${m} : ${L.filter((z?: any) => z > m).join(' ; ')}.`
          ),
          'Parcourir la liste, une valeur à la fois.'
        ),
        H(
          Q(
            'Quelle condition faut-il écrire dans la boucle pour compter ces relevés ?',
            `if x > ${m}:`,
            [`if x &lt; ${m}:`, `while x > ${m}:`],
            'Le mot if teste chaque valeur. Le signe > signifie « supérieur à ».'
          ),
          'Il faut tester chaque valeur une seule fois.'
        ),
        H(
          N(
            `Après le dernier relevé, la température augmente de 2 °C par heure. Qu'affiche ce programme ?${py(`t = ${t0}`, 'h = 0', `while t < ${lim}:`, '    t = t + 2', '    h = h + 1', 'print(h)')}`,
            k,
            `t prend les valeurs ${PTSn(k + 1, (i?: any) => t0 + 2 * i).join(' ; ')}. Il faut ${k} heures.`,
            { unit: 'h' }
          ),
          'Écrire les valeurs de t, tour après tour.'
        )
      ]
    };
  });
  EX.x_releves.dif = 2;
  ex('x_cabines', 'Quatre cabines sur une roue', '🎠', ['premiere', 'terminale'], () => {
    const z: any = CS(),
      r: any = pick([10, 20]),
      h: any = r + pick([2, 5]),
      y: any = rnd(r * z.s, 1);
    return {
      intro:
        cz(
          `Le centre d'une roue est à ${h} m du sol et son rayon est de ${r} m. La hauteur d'une cabine associée à l'angle _x est ${h} + ${r} × sin(_x). La cabine A est associée à l'angle ${z.a}°. On donne sin(${z.a}°) ≈ ${nf(z.s)}.`
        ) +
        cer4([
          [z.a, 'A'],
          [180 - z.a, 'B', '#1C7ED6']
        ]),
      parts: [
        H(
          N('Calculer la hauteur de la cabine A, en mètres.', h + y, `${h} + ${r} × ${nf(z.s)} = ${nf(h + y)}`, { unit: 'm' }),
          'Remplacer sin(_x) par sa valeur.'.replace('_x', 'x')
        ),
        H(
          N(
            "La cabine B est à la même hauteur que A, de l'autre côté de la roue. Quel angle, entre 90° et 180°, lui est associé ?",
            180 - z.a,
            `Les deux angles sont supplémentaires : 180 − ${z.a} = ${180 - z.a}`,
            { unit: '°' }
          ),
          "Les deux cabines sont symétriques par rapport à l'axe vertical."
        ),
        H(
          N(
            `La cabine C est associée à l'angle ${180 + z.a}°. Donner une valeur approchée de sin(${180 + z.a}°).`,
            -z.s,
            `sin(180° + ${z.a}°) = −sin(${z.a}°) ≈ −${nf(z.s)}`
          ),
          "C est à l'opposé de A par rapport au centre."
        ),
        H(
          N('Calculer la hauteur de la cabine C, en mètres.', rnd(h - y, 1), `${h} + ${r} × (−${nf(z.s)}) = ${nf(rnd(h - y, 1))}`, { unit: 'm' }),
          'Utiliser la valeur trouvée à la question précédente.'
        ),
        H(
          Q(
            `Une cabine D est associée à l'angle −${z.a}°. À quelle hauteur est-elle ?`,
            'À la même hauteur que C',
            ['À la même hauteur que A', 'À la hauteur du centre'],
            `sin(−${z.a}°) = −sin(${z.a}°) : on trouve le même sinus que pour C.`
          ),
          'Placer D sur le cercle.'
        )
      ]
    };
  });
  EX.x_cabines.dif = 2;
  Object.assign(PB, { l_listes: 'x_releves', l_angass: 'x_cabines' });
  /* ---------- compléments à des notions existantes ---------- */
  PL2('affine_coef', (l?: any) => {
    const a: any = nz(-5, 6),
      b: any = nz(-8, 8),
      v: any = alea() < 0.5,
      c: any = v ? a : a + pick([-1, 1, 2]) || a + 3;
    return Q(
      `Les droites d'équations _y = ${poly([a, b])} et _y = ${poly([c, b + pick([2, 3, 5])])} sont-elles parallèles ?`,
      v ? 'Oui' : 'Non',
      ['Oui', 'Non'],
      `Leurs coefficients directeurs sont ${nf(a)} et ${nf(c)} : ils sont ${v ? 'égaux' : 'différents'}.`
    );
  });
  PL2('fct_sens', (l?: any) => {
    const u: any = R(-3, 1),
      w: any = u + R(2, 5),
      c: any = alea() < 0.5,
      k: any = nz(-6, 6);
    const m: any = k === 1 || k === -1 ? 2 * k : k,
      g: any = c === m > 0;
    return Q(
      `La fonction _f est ${c ? 'croissante' : 'décroissante'} sur [${nf(u)} ; ${w}]. Quel est le sens de variation de la fonction _g définie par _g(_x) = ${nf(m)} × _f(_x) sur cet intervalle ?`,
      g ? 'croissante' : 'décroissante',
      [g ? 'décroissante' : 'croissante', 'constante'],
      `On multiplie par un nombre ${m > 0 ? 'positif : le sens de variation ne change pas' : 'négatif : le sens de variation est inversé'}.`
    );
  });
  const aF: any = (id?: any, n?: any, f?: any) => {
    F[id].push(f);
    NIV[id].push(n);
  };
  PL2('ajustement', (l?: any) => {
    const t: any = [
      'Dans une ville, les ventes de glaces et le nombre de coups de soleil augmentent ensemble',
      'Manger des glaces provoque des coups de soleil.',
      'Le soleil peut expliquer les deux augmentations.'
    ];
    return W(
      `Un ajustement affine donne R^{2} = ${nf(R(90, 98) / 100)}. ${t[0]}. On peut en conclure : « ${t[1]} »`,
      false,
      `Un nuage bien aligné ne prouve pas qu'une grandeur est la cause de l'autre. ${t[2]}`
    );
  });
  aF('l_racines', 2, () => {
    const a: any = R(-4, 2),
      d: any = R(1, 4),
      b: any = a + 2 * d;
    return N(
      `Une parabole coupe l'axe des abscisses en ${nf(a)} et en ${nf(b)}. Quelle est l'abscisse de son sommet ?`,
      a + d,
      `L'axe de symétrie passe au milieu des deux racines : {${nf(a)} + ${b < 0 ? `(${nf(b)})` : nf(b)}|2} = ${nf(a + d)}`
    );
  });
  const aj: any = (id?: any, t?: any) => {
    C[id].r = C[id].r.concat(cz(t));
  };
  aj('affine_coef', 'Deux droites sont *parallèles* quand elles ont {{le même coefficient directeur}}.');
  aj('fct_sens', 'Quand on multiplie une fonction par un nombre positif, son sens de variation {{ne change pas}}. Par un nombre négatif, il {{est inversé}}.');
  aj('ajustement', "Un ajustement fiable ne prouve pas que l'une des grandeurs est {{la cause de l'autre}}.");
  aj('l_racines', 'La parabole a un axe de symétrie vertical. Il passe par le sommet, {{au milieu des deux racines}}.');
  aj('l_python', "« while » répète des lignes {{tant qu'une condition}} est vraie.");
  aj(
    'l_python',
    'Une variable peut contenir un *entier* (12), un nombre à virgule ou *flottant* (3.5), {{une chaîne de caractères}} ("Léa") ou un *booléen* : True ou False.'
  );
  aF('l_python', 1, () => {
    const t: any = pick([
      ['15', 'un entier'],
      ['2.75', 'un flottant'],
      ['"Bonjour"', 'une chaîne de caractères'],
      ['True', 'un booléen'],
      ['"12"', 'une chaîne de caractères'],
      ['-8', 'un entier'],
      ['False', 'un booléen'],
      ['0.5', 'un flottant']
    ]);
    return Q(
      `Quel est le type de la variable a ?${py(`a = ${t[0]}`)}`,
      t[1],
      ['un entier', 'un flottant', 'une chaîne de caractères', 'un booléen'].filter((z?: any) => z !== t[1]),
      'Entier : sans point. Flottant : avec un point. Chaîne : entre guillemets. Booléen : True ou False.'
    );
  });
  aF('l_python', 2, () => {
    const a: any = R(1, 9),
      k: any = R(3, 8),
      t: any = R(2, 4),
      m: any = a + k * t - R(0, k - 1);
    return N(
      `Qu'affiche ce programme ?${py(`x = ${a}`, `while x < ${m}:`, `    x = x + ${k}`, 'print(x)')}`,
      a + k * t,
      `x prend les valeurs ${PTSn(t + 1, (i?: any) => a + k * i).join(' ; ')}. La boucle s'arrête quand x n'est plus inférieur à ${m}.`
    );
  });
})();
