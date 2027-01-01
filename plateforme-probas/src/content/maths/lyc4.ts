/* Contenu migré depuis Maths en série (src/lyc4.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { rnd, signed, pick, R, poly, P, mono, arbreFig, nf } from './content';
import { Nq, Qq, Vq, Mq, s_, PTSn, NN, figTV, figF, ptsF } from './lyc0';
import { NF_ } from './nouveau';
import { repere, row, tab, VIO, svg, ln } from './figures';
import { pr, nz } from './brevet';
import { D_ } from './cours';
import { ci, K, fle, tt } from './film';
import { cz } from './texte';
import { ex, H, EX } from './exos';
import { PB } from './problemes';
/* ===== V11 : notions de terminale ===== */
((nf0?: any) => {
  const nf: any = (v?: any, d?: any) => nf0(rnd(v, d === undefined ? 9 : d));
  const N: any = Nq,
    Q: any = Qq,
    W: any = Vq,
    MM: any = Mq,
    s: any = s_,
    sg: any = (b?: any) => signed(b),
    inf: any = '+∞',
    un: any = (k?: any) => `u~${k}`,
    PA: any = (a?: any, b?: any) => `P<sub>${a}</sub>(${b})`,
    r2: any = (v?: any) => rnd(v, 2),
    egal: any = (v?: any, d: any = 2) => (Math.abs(v - rnd(v, d)) < 1e-9 ? '=' : '≈'),
    EU: any = (v?: any) => nf(rnd(v, 2)) + ' €';
  /* ---------- Suites géométriques : variation, nuage, somme ---------- */
  const GS: any = () => {
    const q: any = pick([2, 3, 4, 5]),
      a: any = R(1, 6),
      n: any = q > 3 ? R(3, 4) : R(3, 6);
    return { q, a, n, u: PTSn(n, (k?: any) => a * q ** k), S: (a * (q ** n - 1)) / (q - 1) };
  };
  NF_('l_qsomme', '1111222223333', [
    () => {
      const q: any = pick([0.5, 0.7, 0.8, 0.92, 1.05, 1.2, 1.5, 2, 3]),
        a: any = R(2, 90) * 10;
      return Q(
        `Une suite géométrique a pour premier terme ${a} et pour raison ${nf(q)}. Quel est son sens de variation ?`,
        q > 1 ? 'croissante' : 'décroissante',
        [q > 1 ? 'décroissante' : 'croissante', 'constante'],
        `Les termes sont positifs et la raison est ${q > 1 ? 'supérieure à 1 : ils augmentent' : 'comprise entre 0 et 1 : ils diminuent'}.`
      );
    },
    () => {
      const z: any = GS();
      return N(
        `Calculer la somme des ${z.n} termes : ${z.u.map((v?: any) => nf(v)).join(' + ')}.`,
        z.S,
        `${z.u.map((v?: any) => nf(v)).join(' + ')} = ${nf(z.S)}`
      );
    },
    () => {
      const q: any = pick([2, 3, 0.5]),
        a: any = q === 0.5 ? pick([16, 32]) / 4 : 1,
        u: any = PTSn(q === 3 ? 3 : 4, (k?: any) => a * q ** k),
        mx: any = Math.max(...u);
      return N(
        'Le nuage de points représente une suite géométrique. Lire u~1 et u~2, puis calculer la raison.',
        q,
        `u~1 = ${nf(u[0])} et u~2 = ${nf(u[1])}<br>{${nf(u[1])}|${nf(u[0])}} = ${nf(q)}`,
        { fig: repere({ x0: 0, x1: 5, y0: 0, y1: mx + 1, u: 20, xn: 'n', yn: 'uₙ', pts: u.map((v?: any, k?: any) => [k + 1, v, '']) }).html }
      );
    },
    () => {
      const v: any = alea() < 0.5;
      return Q(
        `Les points d'un nuage ${v ? 'sont alignés' : 'suivent une courbe qui monte de plus en plus vite'}. Quel type de suite représentent-ils ?`,
        v ? 'une suite arithmétique' : 'une suite géométrique de raison supérieure à 1',
        v
          ? ['une suite géométrique de raison supérieure à 1', 'une suite géométrique de raison comprise entre 0 et 1']
          : ['une suite arithmétique', 'une suite géométrique de raison comprise entre 0 et 1'],
        v ? "L'écart entre deux termes est toujours le même." : "L'écart entre deux termes grandit à chaque rang."
      );
    },
    () => {
      const z: any = GS();
      return MM(
        `Suite géométrique : u~1 = ${z.a}, _q = ${z.q}. Calculer la somme des ${z.n} premiers termes.`,
        (f?: any) => row(`S = ${z.a} × {1 − ${z.q}^{${z.n}}|1 − ${z.q}} = ${z.a} × ${f.fr(1 - z.q ** z.n, 1 - z.q)}`, `S = ${f(z.S)}`),
        `${z.q}^{${z.n}} = ${nf(z.q ** z.n)}<br>S = ${z.a} × {${nf(1 - z.q ** z.n)}|${1 - z.q}} = ${nf(z.S)}`.replace(/-/g, '−')
      );
    },
    () => {
      const a: any = R(1, 9),
        q: any = pick([1.1, 1.2, 0.8, 0.9, 2]),
        n: any = R(5, 12);
      return Q(
        `Suite géométrique : u~1 = ${a}, _q = ${nf(q)}. Quelle formule donne la somme des ${n} premiers termes ?`,
        `${a} × {1 − ${nf(q)}^{${n}}|1 − ${nf(q)}}`,
        [`${a} × {1 − ${nf(q)}^{${n - 1}}|1 − ${nf(q)}}`, `${n} × {${a} + u~${n}|2}`],
        "L'exposant est le nombre de termes additionnés."
      );
    },
    () => {
      const a: any = R(10, 60) * 10,
        t: any = pick([5, 10, 20]),
        up: any = alea() < 0.5,
        q: any = up ? 1 + t / 100 : 1 - t / 100,
        S: any = (a * (1 - q ** 4)) / (1 - q);
      return N(
        `La première année, une boutique vend ${a} vélos. Chaque année, les ventes ${up ? 'augmentent' : 'baissent'} de ${t} %. Combien de vélos sont vendus en tout en 4 ans ? Arrondir à l'unité.`,
        Math.round(S),
        `S = ${a} × {1 − ${nf(q)}^{4}|1 − ${nf(q)}} ${egal(S, 0)} ${nf(Math.round(S))}`,
        { round: 0 }
      );
    },
    () => {
      const t: any = pick([2, 3, 5, 8, 10, 15, 20]),
        up: any = alea() < 0.5;
      return MM(
        `Une quantité ${up ? 'augmente' : 'baisse'} de ${t} % par an. On note u~n la quantité l'année _n. Compléter.`,
        (f?: any) =>
          row(`raison : _q = ${f(up ? 1 + t / 100 : 1 - t / 100)}`, `suite ${f.s(up ? 'croissante' : 'décroissante', ['croissante', 'décroissante'], 1)}`),
        `1 ${up ? '+' : '−'} {${t}|100} = ${nf(up ? 1 + t / 100 : 1 - t / 100)}`
      );
    },
    () => {
      const a: any = R(1, 5),
        q: any = pick([2, 3]),
        n: any = q === 2 ? R(4, 7) : R(3, 5);
      let S: any = 0,
        u: any = a,
        L: any = [];
      for (let k: any = 0; k < n; k++) {
        S += u;
        u *= q;
      }
      return N(
        `Qu'affiche ce programme ?<pre class="py">u&nbsp;=&nbsp;${a}<br>S&nbsp;=&nbsp;0<br>for&nbsp;k&nbsp;in&nbsp;range(${n}):<br>&nbsp;&nbsp;&nbsp;&nbsp;S&nbsp;=&nbsp;S&nbsp;+&nbsp;u<br>&nbsp;&nbsp;&nbsp;&nbsp;u&nbsp;=&nbsp;u&nbsp;*&nbsp;${q}<br>print(S)</pre>`.replace(
          '&nbsp;*&nbsp;',
          '&nbsp;&#42;&nbsp;'
        ),
        S,
        `Le programme additionne ${n} termes : ${PTSn(n, (k?: any) => a * q ** k).join(' + ')} = ${S}`
      );
    },
    () => {
      const a: any = pick([500, 1000, 2000]),
        t: any = pick([2, 3, 4]),
        n: any = R(3, 5),
        q: any = 1 + t / 100,
        S: any = (a * q * (1 - q ** n)) / (1 - q);
      return N(
        `Au début de chaque année, on place ${nf(a)} € à ${t} % d'intérêts composés. À la fin de la ${['', '', '', '3', '4', '5'][n]}<sup>e</sup> année, le capital est la somme de ${n} termes : premier terme ${nf(a * q)}, raison ${nf(q)}. Calculer ce capital. Arrondir au centime.`,
        r2(S),
        `S = ${nf(a * q)} × {1 − ${nf(q)}^{${n}}|1 − ${nf(q)}} ${egal(S)} ${EU(S)}`,
        { unit: '€', round: 2 }
      );
    },
    () => {
      const a: any = pick([1, 2, 5]),
        n: any = R(8, 12);
      return N(
        `Le premier jour, une personne reçoit ${a} centime${a > 1 ? 's' : ''}, puis, chaque jour, le double de la veille. Combien de centimes reçoit-elle en tout en ${n} jours ?`,
        a * (2 ** n - 1),
        `S = ${a} × {1 − 2^{${n}}|1 − 2} = ${a} × ${2 ** n - 1} = ${nf(a * (2 ** n - 1))}`
      );
    },
    () => {
      const d: any = pick([80, 100, 120, 160]),
        S: any = (d * (1 - 0.5 ** 4)) / 0.5;
      return N(
        `Une balle parcourt ${d} cm, puis, à chaque rebond, la moitié du trajet précédent. Quelle distance parcourt-elle en 4 trajets, en cm ?`,
        S,
        `${PTSn(4, (k?: any) => nf(d * 0.5 ** k)).join(' + ')} = ${nf(S)} cm`,
        { unit: 'cm' }
      );
    },
    () => {
      const a: any = R(2, 6),
        q: any = pick([2, 3]),
        n: any = R(4, 5),
        p: any = pr(),
        S: any = (a * (q ** n - 1)) / (q - 1);
      return Q(
        `Suite géométrique : u~1 = ${a}, _q = ${q}. Pour additionner ${n} termes, ${p} utilise la moyenne du premier et du dernier. Que faut-il répondre ?`,
        "C'est faux : cette méthode vaut pour une suite arithmétique.",
        ["C'est juste.", "C'est faux : il faut multiplier tous les termes."],
        `S = ${PTSn(n, (k?: any) => a * q ** k).join(' + ')} = ${S}`
      );
    }
  ]);
  NN('l_qsomme', {
    p: () => {
      const z: any = GS();
      return [
        `Une suite géométrique a pour premier terme ${z.a} et pour raison ${z.q}. Calculer la somme des ${z.n} premiers termes.`,
        [
          s('_q est §', 'Comment est la raison par rapport à 1 ?', ['supérieure à 1', 'inférieure à 1'], "La raison est donnée dans l'énoncé."),
          s(`${z.q}^{[[${z.n}]]} = §`, 'Combien vaut cette puissance ?', z.q ** z.n, "L'exposant est le nombre de termes."),
          s(
            `{1 − [[${z.q ** z.n}]]|1 − [[${z.q}]]} = §`,
            'Quel est ce quotient ?',
            (z.q ** z.n - 1) / (z.q - 1),
            'Le numérateur et le dénominateur sont négatifs : le quotient est positif.'
          ),
          s(`S = [[${z.a}]] × [[${(z.q ** z.n - 1) / (z.q - 1)}]] = §`, 'Quelle est la somme ?', z.S, 'Multiplier par le premier terme.')
        ]
      ];
    },
    v: [
      'Une suite géométrique de premier terme positif et de raison 1,05 est croissante.',
      'Une baisse de 10 % par an correspond à une raison de 0,9.',
      "Les points d'une suite géométrique suivent une courbe."
    ],
    f: [
      ['Une suite géométrique de premier terme 8 et de raison 0,5 est croissante.', 'La raison est comprise entre 0 et 1 : la suite est décroissante.'],
      ["Les points d'une suite géométrique de raison 2 sont alignés.", "L'écart grandit : les points suivent une courbe."],
      ['Une hausse de 20 % par an correspond à une raison de 20.', 'La raison est 1,2.']
    ],
    r: [
      ['_q = 1,2', 'hausse de 20 %'],
      ['_q = 0,8', 'baisse de 20 %'],
      ['_q = 2', 'le terme double'],
      ['_q = 0,5', 'le terme est divisé par 2']
    ],
    o: ['Repérer le premier terme et la raison', 'Compter le nombre de termes', 'Calculer la puissance', 'Appliquer la formule de la somme']
  });
  D_('l_qsomme', {
    l: 'Raison supérieure à 1 : les points montent de plus en plus vite.',
    d: [
      "Une suite *géométrique* est une suite où l'on multiplie toujours {{par la même raison}} _q pour passer au terme suivant.",
      'La *somme des _n premiers termes* est {{S = u~1 + u~2 + … + u~n}}.'
    ],
    r: [
      'Avec un premier terme positif, la suite est *croissante* si {{_q est supérieur à 1}}, *décroissante* si _q est compris entre 0 et 1.',
      'Une hausse de t % correspond à _q = {{1 + {t|100}}}. Une baisse correspond à _q = 1 − {t|100}.'.replace('{{1 + {t|100}}}', '1 + {t|100}') +
        ' Une évolution à taux fixe donne {{une suite géométrique}}.',
      "S = u~1 × {1 − _q^{_n}|1 − _q}, où _n est {{le nombre de termes}}. Cette formule peut être donnée dans l'énoncé."
    ],
    m: ['Repérer u~1, _q et le nombre de termes.', 'Calculer _q^{_n}.', 'Remplacer dans la formule et calculer.'],
    ex: [
      'u~1 = 5, _q = 2. Calculer la somme des 4 premiers termes.',
      'S = 5 × {1 − 2^{4}|1 − 2}',
      'S = 5 × {−15|−1} = 5 × 15 = 75',
      'Vérification : 5 + 10 + 20 + 40 = 75'
    ]
  });
  /* ---------- Équations et inéquations avec une puissance ou un logarithme ---------- */
  const lg: any = (v?: any) => Math.log10(v);
  NF_('l_expineq', '1111222223333', [
    () => {
      const n: any = R(2, 7),
        b: any = pick([
          [10, n],
          [2, n],
          [3, R(2, 5)],
          [5, R(2, 4)]
        ]);
      return N(`Résoudre l'équation ${b[0]}^{_x} = ${nf(b[0] ** b[1])}.`, b[1], `${b[0]}^{${b[1]}} = ${nf(b[0] ** b[1])}`);
    },
    () => {
      const n: any = R(-3, 5);
      return N(`Résoudre l'équation log(_x) = ${nf(n)}.`, n >= 0 ? 10 ** n : rnd(10 ** n, 4), `_x = 10^{${nf(n)}} = ${nf(10 ** n, 4)}`);
    },
    () => {
      const q: any = pick([1.5, 2, 3, 5, 7]),
        a: any = R(10, 90);
      return Q(
        `Quelle est la solution de l'équation ${nf(q)}^{_x} = ${a} ?`,
        `{log(${a})|log(${nf(q)})}`,
        [`{log(${nf(q)})|log(${a})}`, `{${a}|${nf(q)}}`, `log(${a}) − log(${nf(q)})`],
        `_x × log(${nf(q)}) = log(${a}), puis on divise.`
      );
    },
    () => {
      const q: any = pick([0.3, 0.5, 0.8, 0.95, 1.02, 1.5, 2, 6]);
      return Q(
        `Quel est le signe de log(${nf(q)}) ?`,
        q > 1 ? 'positif' : 'négatif',
        [q > 1 ? 'négatif' : 'positif', 'nul'],
        `log(1) = 0 et la fonction log est croissante. ${nf(q)} est ${q > 1 ? 'supérieur' : 'inférieur'} à 1.`
      );
    },
    () => {
      const q: any = pick([1.2, 1.5, 2, 3, 4, 6]),
        a: any = R(10, 99),
        x: any = lg(a) / lg(q);
      return N(`Résoudre ${nf(q)}^{_x} = ${a}. Arrondir au centième.`, r2(x), `_x = {log(${a})|log(${nf(q)})} ≈ ${nf(r2(x))}`, { round: 2 });
    },
    () => {
      const q: any = pick([1.2, 1.5, 2, 3, 4]),
        a: any = R(10, 99),
        x: any = r2(lg(a) / lg(q));
      return Q(
        `L'équation ${nf(q)}^{_x} = ${a} a pour solution environ ${nf(x)}. Résoudre l'inéquation ${nf(q)}^{_x} ≥ ${a}.`,
        `_x ≥ {log(${a})|log(${nf(q)})}`,
        [`_x ≤ {log(${a})|log(${nf(q)})}`],
        `La fonction exponentielle de base ${nf(q)} est croissante : l'ordre est conservé.`
      );
    },
    () => {
      const q: any = pick([0.2, 0.5, 0.6, 0.8, 0.9]),
        a: any = pick([0.1, 0.05, 0.3, 0.15].filter((z?: any) => z !== q));
      return Q(
        `Résoudre l'inéquation ${nf(q)}^{_x} ≤ ${nf(a)}.`,
        `_x ≥ {log(${nf(a)})|log(${nf(q)})}`,
        [`_x ≤ {log(${nf(a)})|log(${nf(q)})}`],
        `log(${nf(q)}) est négatif : l'inégalité change de sens quand on divise.`
      );
    },
    () => {
      const n: any = R(1, 4),
        s1: any = pick(['≥', '≤']);
      return Q(
        `Résoudre l'inéquation log(_x) ${s1} ${n}.`,
        s1 === '≥' ? `_x ≥ ${nf(10 ** n)}` : `0 &lt; _x ≤ ${nf(10 ** n)}`,
        s1 === '≥' ? [`_x ≤ ${nf(10 ** n)}`, `_x ≥ ${n * 10 === 10 ** n ? n : n * 10}`] : [`_x ≥ ${nf(10 ** n)}`, `_x ≤ ${n}`],
        `10^{${n}} = ${nf(10 ** n)}. La fonction log est croissante et n'existe que pour les nombres strictement positifs.`
      );
    },
    () => {
      const c: any = pick([2, 4, 5, 10, 20, 50]),
        q: any = pick([2, 3, 1.5, 1.2]),
        k: any = R(12, 90),
        b: any = c * k,
        x: any = lg(k) / lg(q);
      return MM(
        `Résoudre ${c} × ${nf(q)}^{_x} = ${nf(b)}. Arrondir la solution au centième.`,
        (f?: any) => row(`${nf(q)}^{_x} = ${f(k)}`, `_x ≈ ${f(r2(x), { round: 2 })}`),
        `{${nf(b)}|${c}} = ${k}<br>_x = {log(${k})|log(${nf(q)})} ≈ ${nf(r2(x))}`
      );
    },
    () => {
      let a: any, t: any, b: any, n: any;
      do {
        a = pick([500, 1000, 2000, 5000]);
        t = R(2, 6);
        b = a * pick([1.2, 1.3, 1.5, 2]);
        n = lg(b / a) / lg(1 + t / 100);
      } while (Math.abs(n - Math.round(n)) < 0.02);
      return MM(
        `Un capital de ${nf(a)} € est placé à ${t} % d'intérêts composés par an. Au bout de combien d'années dépasse-t-il ${nf(b)} € ?`,
        (f?: any) => row(`${nf(1 + t / 100)}^{_n} &gt; ${f(b / a)}`, `_n &gt; ${f(r2(n), { round: 2 })} environ`, `au bout de ${f(Math.ceil(n))} ans`),
        `{${nf(b)}|${nf(a)}} = ${nf(b / a)}<br>{log(${nf(b / a)})|log(${nf(1 + t / 100)})} ≈ ${nf(r2(n))}<br>Il faut un nombre entier d'années : ${Math.ceil(n)}.`
      );
    },
    () => {
      let t: any, k: any, n: any;
      do {
        t = pick([5, 10, 15, 20, 25]);
        k = pick([0.5, 0.4, 0.25, 0.1]);
        n = lg(k) / lg(1 - t / 100);
      } while (Math.abs(n - Math.round(n)) < 0.03);
      return N(
        `Une voiture perd ${t} % de sa valeur chaque année. Au bout de combien d'années entières vaut-elle moins de ${nf(k * 100)} % de son prix de départ ?`,
        Math.ceil(n),
        `${nf(1 - t / 100)}^{_n} &lt; ${nf(k)}<br>_n &gt; {log(${nf(k)})|log(${nf(1 - t / 100)})} ≈ ${nf(r2(n))}<br>Le premier nombre entier est ${Math.ceil(n)}.`,
        { unit: 'ans' }
      );
    },
    () => {
      let q: any, a: any, S: any, n: any;
      do {
        q = pick([1.1, 1.2, 1.5, 2]);
        a = R(2, 20) * 10;
        S = a * pick([4, 6, 9]);
        n = lg(S / a) / lg(q) + 1;
      } while (Math.abs(n - Math.round(n)) < 0.03);
      return N(
        `Une suite géométrique a pour premier terme ${a} et pour raison ${nf(q)}. À partir de quel rang les termes dépassent-ils ${nf(S)} ?`,
        Math.ceil(n),
        `${nf(q)}^{_n − 1} &gt; ${S / a}<br>_n − 1 &gt; {log(${S / a})|log(${nf(q)})} ≈ ${nf(r2(n - 1))}<br>Le premier rang est ${Math.ceil(n)}.`
      );
    },
    () => {
      const q: any = pick([0.5, 0.8, 0.9]),
        a: any = pick([0.1, 0.2, 0.05]),
        p: any = pr();
      return Q(
        `${p} résout ${nf(q)}^{_x} ≤ ${nf(a)} et écrit : _x ≤ {log(${nf(a)})|log(${nf(q)})}. Où est l'erreur ?`,
        `log(${nf(q)}) est négatif : il faut changer le sens de l'inégalité.`,
        ['Il fallait multiplier par le logarithme.', "Il n'y a pas d'erreur."],
        "Diviser par un nombre négatif inverse l'ordre."
      );
    }
  ]);
  NN('l_expineq', {
    p: () => {
      let a: any, t: any, k: any, n: any;
      do {
        a = pick([1000, 2000, 5000]);
        t = R(2, 6);
        k = pick([1.2, 1.5, 2]);
        n = lg(k) / lg(1 + t / 100);
      } while (Math.abs(n - Math.round(n)) < 0.02);
      return [
        `Un capital de ${nf(a)} € est placé à ${t} % par an. Trouver au bout de combien d'années il dépasse ${nf(a * k)} €.`,
        [
          s(
            `[[${nf(1 + t / 100)}]]^{_n} &gt; {${nf(a * k)}|${nf(a)}} = §`,
            'Combien vaut ce quotient ?',
            k,
            'On divise les deux membres par le capital de départ.'
          ),
          s(
            `_n × log([[${nf(1 + t / 100)}]]) &gt; log([[${nf(k)}]]), et log(${nf(1 + t / 100)}) est §`,
            'Quel est le signe de ce logarithme ?',
            ['positif', 'négatif'],
            'Comparer le nombre à 1.'
          ),
          s(
            "Quand on divise, le sens de l'inégalité §",
            "Que devient le sens de l'inégalité ?",
            ['ne change pas', 'change'],
            'On divise par un nombre positif.'
          ),
          s(
            `_n &gt; ${nf(r2(n))} environ, donc _n = §`,
            'Quel est le premier nombre entier qui convient ?',
            Math.ceil(n),
            'Prendre le nombre entier juste au-dessus.'
          )
        ]
      ];
    },
    v: ['log(_x) = 2 a pour solution 100.', "Le logarithme d'un nombre compris entre 0 et 1 est négatif.", 'La fonction logarithme décimal est croissante.'],
    f: [
      ['log(_x) = 3 a pour solution 30.', 'La solution est 10^{3} = 1 000.'],
      ["L'équation 10^{_x} = −5 a une solution.", "10^{_x} est toujours positif : il n'y a pas de solution."],
      ["L'inégalité garde toujours le même sens quand on divise par log(0,9).", 'log(0,9) est négatif : le sens change.']
    ],
    r: [
      ['10^{_x} = 1 000', '_x = 3'],
      ['log(_x) = 2', '_x = 100'],
      ['log(_x) = 0', '_x = 1'],
      ['10^{_x} = 0,1', '_x = −1']
    ],
    o: ['Isoler la puissance', 'Prendre le logarithme des deux membres', 'Regarder le signe du logarithme qui divise', 'Diviser et conclure']
  });
  D_('l_expineq', {
    l: "La courbe dépasse la hauteur a à partir de la solution de l'équation.",
    d: [
      "Résoudre _q^{_x} = _a, c'est trouver {{l'exposant qui donne _a}}.",
      "Le *logarithme décimal* d'un nombre positif est {{l'exposant à donner à 10}} pour obtenir ce nombre."
    ],
    r: [
      '_q^{_x} = _a a pour solution _x = {log(_a)|log(_q)}, avec _a et _q {{strictement positifs}} et _q différent de 1.',
      'log(_x) = _a a pour solution {{_x = 10^{_a}}}.',
      "Si _q est supérieur à 1, log(_q) est positif : l'inégalité {{garde son sens}}.",
      "Si _q est compris entre 0 et 1, log(_q) est négatif : l'inégalité {{change de sens}}."
    ],
    m: ['Isoler la puissance.', 'Prendre le logarithme des deux membres.', 'Diviser par log(_q), en changeant le sens si log(_q) est négatif.'],
    ex: ['Résoudre 0,8^{_x} ≤ 0,5.', '_x × log(0,8) ≤ log(0,5)', 'log(0,8) est négatif : on change le sens.', '_x ≥ {log(0,5)|log(0,8)}', '_x ≥ 3,11 environ']
  });
  /* ---------- Variations d'un polynôme de degré 3 ---------- */
  const D3: any = () => {
    const p: any = pick([
        [-1, 1],
        [-2, 2],
        [0, 2],
        [-2, 0],
        [-1, 3],
        [1, 3],
        [-3, 1],
        [-3, -1],
        [0, 4],
        [2, 4]
      ]),
      k: any = pick([1, 1, -1]),
      S: any = p[0] + p[1],
      P_: any = p[0] * p[1],
      c: any = R(-4, 6),
      b: any = ((-3 * S) / 2) * k,
      d: any = 3 * P_ * k,
      f: any = (x?: any) => k * x ** 3 + b * x * x + d * x + c;
    return { p, k, b, d, c, F: f, f: poly([k, b, d, c]), df: poly([3 * k, 2 * b, d]), y: p.map(f), S: k > 0 ? ['+', '−', '+'] : ['−', '+', '−'] };
  };
  const tv3: any = (z?: any) =>
    figTV(
      ['−∞', nf(z.p[0]), nf(z.p[1]), inf],
      [
        ['', z.k > 0 ? 0 : 1],
        [nf(z.y[0]), z.k > 0 ? 1 : 0],
        [nf(z.y[1]), z.k > 0 ? 0 : 1],
        ['', z.k > 0 ? 1 : 0]
      ],
      z.S
    );
  NF_('l_degre3', '1111222223333', [
    () => {
      const x: any = R(-5, 6),
        c: any = nz(-6, 9);
      return N(`Soit _f(_x) = _x^{3}${sg(c)}. Calculer _f(${nf(x)}).`, x ** 3 + c, `${P(x)}^{3} = ${nf(x ** 3)}<br>${nf(x ** 3)}${sg(c)} = ${nf(x ** 3 + c)}`);
    },
    () =>
      Q(
        'Quel est le sens de variation de la fonction cube ?',
        'croissante pour tous les nombres',
        ['décroissante, puis croissante', 'croissante, puis décroissante'],
        'Sa dérivée 3_x^{2} est toujours positive ou nulle.',
        { fig: figF({ x0: -3, x1: 3, y0: -6, y1: 6, u: 18 }, (x?: any) => x ** 3) }
      ),
    () => {
      const z: any = D3(),
        i: any = R(0, 2),
        I: any = [`]−∞ ; ${nf(z.p[0])}]`, `[${nf(z.p[0])} ; ${nf(z.p[1])}]`, `[${nf(z.p[1])} ; ${inf}[`][i],
        up: any = z.S[i] === '+';
      return Q(
        `D'après le tableau, comment varie _f sur ${I} ?`,
        up ? 'Elle est croissante.' : 'Elle est décroissante.',
        [up ? 'Elle est décroissante.' : 'Elle est croissante.'],
        `La dérivée est ${up ? 'positive' : 'négative'} sur cet intervalle.`,
        { fig: tv3(z) }
      );
    },
    () => {
      const z: any = D3(),
        m: any = alea() < 0.5,
        i: any = m === z.k > 0 ? 0 : 1;
      return MM(
        `Lire ${m ? 'le maximum' : 'le minimum'} local de _f dans le tableau.`,
        (f?: any) => row(`${m ? 'maximum' : 'minimum'} local : ${f(z.y[i])}`, `atteint pour _x = ${f(z.p[i])}`),
        `La fonction ${m ? 'monte puis descend' : 'descend puis monte'} en _x = ${nf(z.p[i])}.`,
        { fig: tv3(z) }
      );
    },
    () => {
      const z: any = D3(),
        [a, b]: any = [Math.min(...z.y), Math.max(...z.y)],
        n: any = pick([1, 2, 3]),
        c: any = n === 3 ? R(a + 1, b - 1) : n === 2 ? pick([a, b]) : pick([a - R(1, 6), b + R(1, 6)]);
      return N(
        `D'après le tableau, combien de solutions a l'équation _f(_x) = ${nf(c)} ?`,
        n,
        `${nf(c)} est ${n === 3 ? `compris entre ${nf(a)} et ${nf(b)} : chaque flèche passe une fois par cette valeur` : n === 2 ? 'un extremum local : il est atteint une fois à cet endroit et une fois sur une autre flèche' : 'en dehors des deux extremums locaux : une seule flèche passe par cette valeur'}.`,
        { fig: tv3(z) }
      );
    },
    () => {
      const z: any = D3();
      return MM(
        `On étudie _f(_x) = ${z.f}. Compléter la dérivée.`,
        (f?: any) => row(`_f′(_x) = ${f(3 * z.k)}_x^{2} ${2 * z.b < 0 ? '−' : '+'} ${f(Math.abs(2 * z.b))}_x ${z.d < 0 ? '−' : '+'} ${f(Math.abs(z.d))}`),
        `La dérivée de ${mono(z.k, 3, true)} est ${mono(3 * z.k, 2, true)}. ${z.b ? `Celle de ${mono(z.b, 2, true)} est ${poly([2 * z.b, 0])}.` : ''}`
      );
    },
    () => {
      const z: any = D3();
      return MM(
        `On a _f′(_x) = ${z.df}. Ses racines sont ${nf(z.p[0])} et ${nf(z.p[1])}. Compléter le signe de _f′(_x).`,
        (f?: any) =>
          row(
            `avant ${nf(z.p[0])} : ${f.s(z.S[0], ['+', '−'], 1)}`,
            `entre ${nf(z.p[0])} et ${nf(z.p[1])} : ${f.s(z.S[1], ['+', '−'], 1)}`,
            `après ${nf(z.p[1])} : ${f.s(z.S[2], ['+', '−'], 1)}`
          ),
        `Le coefficient de _x^{2} est ${nf(3 * z.k)} : _f′(_x) a ce signe à l'extérieur des racines.`
      );
    },
    () => {
      const z: any = D3(),
        i: any = R(0, 1);
      return N(
        `Soit _f(_x) = ${z.f}. La dérivée s'annule pour _x = ${nf(z.p[i])}. Calculer l'extremum local correspondant.`,
        z.y[i],
        `_f(${nf(z.p[i])}) = ${nf(z.y[i])}`
      );
    },
    () => {
      const z: any = D3(),
        g: any = [
          ['croissante', 'décroissante', 'croissante'],
          ['décroissante', 'croissante', 'décroissante']
        ];
      return Q(
        `_f′(_x) = ${z.df}. Ses racines sont ${nf(z.p[0])} et ${nf(z.p[1])}. Quelles sont les variations de _f ?`,
        g[z.k > 0 ? 0 : 1].join(', '),
        [g[z.k > 0 ? 1 : 0].join(', '), 'croissante pour tous les nombres'],
        `Le signe de _f′(_x) est ${z.S.join(', ')}.`
      );
    },
    () => {
      const k: any = R(1, 6);
      return Q(
        `Soit _f(_x) = _x^{3} + ${k}. La dérivée est nulle pour _x = 0. La fonction a-t-elle un extremum local à cet endroit ?`,
        'Non : la dérivée ne change pas de signe.',
        ['Oui : la dérivée est nulle.', `Oui : c'est un maximum égal à ${k}.`],
        '_f′(_x) = 3_x^{2} est positif avant et après 0 : la fonction continue de monter.'
      );
    },
    () => {
      const c: any = pick([6, 12, 18, 24]),
        x: any = c / 6;
      return MM(
        `On découpe des carrés de côté _x aux coins d'une plaque carrée de ${c} cm, puis on plie pour obtenir une boîte. Son volume est V(_x) = 4_x^{3} − ${4 * c}_x^{2} + ${c * c}_x. La dérivée s'annule pour _x = ${nf(x)} et _x = ${c / 2}. Compléter.`,
        (f?: any) => row(`volume maximal pour _x = ${f(x)} cm`, `volume : ${f(4 * x ** 3 - 4 * c * x * x + c * c * x)} cm³`),
        `Pour _x = ${c / 2}, il ne reste plus de fond : le volume est nul.<br>V(${x}) = ${nf(4 * x ** 3 - 4 * c * x * x + c * c * x)}`
      );
    },
    () => {
      const x: any = R(2, 5),
        a: any = R(4, 20),
        f: any = (v?: any) => v ** 3 + a * v,
        m: any = R(1, 8),
        c: any = f(x) + m;
      return MM(
        `L'équation _x^{3} + ${a}_x = ${c} a une seule solution. L'encadrer par deux nombres entiers consécutifs.`,
        (k?: any) => row(`${k(x)} &lt; _x &lt; ${k(x + 1)}`),
        `Pour _x = ${x}, on obtient ${f(x)}. Pour _x = ${x + 1}, on obtient ${f(x + 1)}.`
      );
    },
    () => {
      const z: any = D3(),
        p: any = pr(),
        [a, b]: any = [Math.min(...z.y), Math.max(...z.y)];
      return Q(
        `${p} dit que ${nf(b)} est la plus grande valeur que peut prendre _f. Que faut-il répondre ?`,
        "C'est faux : c'est seulement un maximum local.",
        ["C'est juste.", "C'est faux : c'est un minimum local."],
        `La flèche ${z.k > 0 ? 'de droite monte' : 'de gauche part de très haut'} : _f prend des valeurs plus grandes que ${nf(b)}.`,
        { fig: tv3(z) }
      );
    }
  ]);
  NN('l_degre3', {
    p: () => {
      let z: any;
      do z = D3();
      while (z.k < 0 || !z.b);
      return [
        `Étudier les variations de _f(_x) = ${z.f}.`,
        [
          s(
            `_f′(_x) = §_x^{2} ${2 * z.b < 0 ? '−' : '+'} ${Math.abs(2 * z.b)}_x${z.d ? sg(z.d) : ''}`,
            'Quel est le premier coefficient de la dérivée ?',
            3,
            'La dérivée de _x^{3} est 3_x^{2}.'
          ),
          s(
            `_f′(_x) = 0 pour _x = [[${nf(z.p[0])}]] et pour _x = §`,
            `L'une des racines est ${nf(z.p[0])}. Leur somme est ${nf(z.p[0] + z.p[1])}. Quelle est l'autre ?`,
            z.p[1],
            'On enlève la première racine à la somme.'
          ),
          s(
            `Entre [[${nf(z.p[0])}]] et [[${nf(z.p[1])}]], _f′(_x) est §`,
            'Quel est le signe entre les racines ?',
            ['négatif', 'positif'],
            'Le coefficient de _x^{2} est positif : le signe contraire est entre les racines.'
          ),
          s(
            `En [[${nf(z.p[0])}]], la fonction a §`,
            'Que se passe-t-il à cet endroit ?',
            ['un maximum local', 'un minimum local'],
            'La fonction monte, puis elle descend.'
          )
        ]
      ];
    },
    v: ['La fonction cube est croissante.', "Le cube d'un nombre négatif est négatif.", "La dérivée d'un polynôme de degré 3 est un polynôme de degré 2."],
    f: [
      ['Si la dérivée est nulle en un point, il y a toujours un extremum.', 'La dérivée doit aussi changer de signe.'],
      ['(−2)^{3} = 8', '(−2)^{3} = −8'],
      ['Une fonction de degré 3 a toujours deux extremums locaux.', "La fonction cube n'en a aucun."]
    ],
    r: [
      ['fonction cube', '_x^{3}'],
      ['dérivée de la fonction cube', '3_x^{2}'],
      ['_f′ passe de + à −', 'maximum local'],
      ['_f′ passe de − à +', 'minimum local']
    ],
    o: ['Calculer la dérivée', 'Trouver ses racines', 'Étudier son signe', 'Dresser le tableau de variations']
  });
  D_('l_degre3', {
    l: 'La courbe monte, descend, puis remonte : deux extremums locaux.',
    d: [
      'La *fonction cube* associe à chaque nombre _x {{son cube _x^{3}}}.',
      "Une *fonction polynôme de degré 3* s'écrit {{_f(_x) = a_x^{3} + b_x^{2} + c_x + d}}, avec a différent de 0.",
      "Un *extremum local* est un maximum ou un minimum {{autour d'un point}}, pas forcément sur toute la courbe."
    ],
    r: [
      'La fonction cube est {{croissante}}. Sa dérivée est 3_x^{2}.',
      "La dérivée d'un polynôme de degré 3 est {{de degré 2}} : son signe s'étudie avec ses racines.",
      "Il y a un extremum local quand la dérivée {{s'annule en changeant de signe}}.",
      'Dans un tableau, chaque flèche qui passe par la valeur c donne {{une solution}} de _f(_x) = c.'
    ],
    m: ['Calculer _f′(_x) et trouver ses racines.', 'Étudier le signe de _f′(_x).', 'Dresser le tableau et calculer les extremums locaux.'],
    ex: [
      'Étudier les variations de _f(_x) = _x^{3} − 12_x + 1.',
      '_f′(_x) = 3_x^{2} − 12',
      '_f′(_x) = 0 pour _x = −2 et _x = 2',
      '_f′(_x) est positif, négatif, puis positif.',
      'Maximum local : _f(−2) = 17. Minimum local : _f(2) = −15.'
    ]
  });
  /* ---------- Probabilités totales, indépendance ---------- */
  const AR: any = () => {
      const a: any = pick([0.2, 0.3, 0.4, 0.6, 0.7]),
        b: any = pick([0.1, 0.2, 0.5, 0.7, 0.9]),
        c: any = pick([0.1, 0.3, 0.4, 0.6, 0.8].filter((z?: any) => z !== b));
      return { a, b, c, x: rnd(a * b, 4), y: rnd((1 - a) * c, 4), T: rnd(a * b + (1 - a) * c, 4) };
    },
    nA: any = 'A\u0305',
    arb: any = (z?: any) => ({ fig: arbreFig(z.a, z.b, z.c) });
  NF_('l_indep', '1111222223333', [
    () => {
      const a: any = R(1, 9) / 10,
        b: any = R(1, 9) / 10;
      return N(
        `A et B sont indépendants. P(A) = ${nf(a)} et P(B) = ${nf(b)}. Calculer P(A ∩ B).`,
        rnd(a * b, 2),
        `P(A ∩ B) = P(A) × P(B) = ${nf(a)} × ${nf(b)} = ${nf(a * b)}`
      );
    },
    () => {
      const z: any = AR();
      return MM(
        "D'après l'arbre, calculer les probabilités des deux chemins qui mènent à B.",
        (f?: any) => row(`P(A ∩ B) = ${f(z.x)}`, `P(${nA} ∩ B) = ${f(z.y)}`),
        `${nf(z.a)} × ${nf(z.b)} = ${nf(z.x)}<br>${nf(1 - z.a)} × ${nf(z.c)} = ${nf(z.y)}`,
        arb(z)
      );
    },
    () => {
      const x: any = R(5, 40) / 100,
        y: any = R(5, 40) / 100;
      return N(
        `Deux chemins mènent à B. P(A ∩ B) = ${nf(x)} et P(${nA} ∩ B) = ${nf(y)}. Calculer P(B).`,
        rnd(x + y, 2),
        `P(B) = ${nf(x)} + ${nf(y)} = ${nf(x + y)}`
      );
    },
    () => {
      const t: any = pick([
        ['On lance deux fois le même dé.', 1],
        ['On lance une pièce, puis un dé.', 1],
        ['On tire une boule, on la remet, puis on tire une seconde boule.', 1],
        ['On tire une boule, on la garde, puis on tire une seconde boule.', 0],
        ['On choisit un élève, puis un autre élève de la même classe.', 0],
        ["On distribue deux cartes d'un même jeu.", 0]
      ]);
      return Q(
        `${t[0]} Le premier résultat change-t-il les probabilités du second ?`,
        t[1] ? 'Non : les épreuves sont indépendantes.' : 'Oui : les épreuves ne sont pas indépendantes.',
        [t[1] ? 'Oui : les épreuves ne sont pas indépendantes.' : 'Non : les épreuves sont indépendantes.'],
        t[1] ? 'La seconde épreuve se fait dans les mêmes conditions que la première.' : 'Après la première épreuve, il reste un élément de moins.'
      );
    },
    () => {
      const z: any = AR();
      return N(
        "D'après l'arbre, calculer P(B) avec la formule des probabilités totales.",
        z.T,
        `P(B) = ${nf(z.a)} × ${nf(z.b)} + ${nf(1 - z.a)} × ${nf(z.c)}<br>P(B) = ${nf(z.x)} + ${nf(z.y)} = ${nf(z.T)}`,
        arb(z)
      );
    },
    () => {
      const a: any = R(2, 8) / 10,
        b: any = R(2, 8) / 10,
        v: any = alea() < 0.5,
        c: any = v ? rnd(a * b, 2) : rnd(a * b + pick([0.02, -0.03, 0.05]), 2);
      return Q(
        `P(A) = ${nf(a)}, P(B) = ${nf(b)} et P(A ∩ B) = ${nf(c)}. Les événements A et B sont-ils indépendants ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        `P(A) × P(B) = ${nf(a * b)} ${v ? '= P(A ∩ B)' : `≠ ${nf(c)}`}`
      );
    },
    () => {
      const b: any = R(2, 8) / 10,
        a: any = R(2, 8) / 10;
      return N(
        `A et B sont indépendants. P(A) = ${nf(a)} et P(B) = ${nf(b)}. Combien vaut ${PA('A', 'B')} ?`,
        b,
        `Savoir que A est réalisé ne change pas la probabilité de B : ${PA('A', 'B')} = P(B) = ${nf(b)}.`
      );
    },
    () => {
      const p: any = pick([0.1, 0.2, 0.3, 0.4, 0.6, 0.9]),
        n: any = pick([2, 3]);
      return N(
        `Un tireur touche la cible avec une probabilité de ${nf(p)}. Ses tirs sont indépendants. Quelle est la probabilité de toucher ${n} fois de suite ?`,
        rnd(p ** n, 3),
        `${Array(n).fill(nf(p)).join(' × ')} = ${nf(p ** n, 3)}`
      );
    },
    () => {
      const n: any = pick([100, 200, 400]),
        a: any = pick([0.4, 0.5, 0.6]),
        b: any = pick([0.2, 0.3, 0.5]),
        v: any = alea() < 0.5,
        ab: any = n * a * b + (v ? 0 : n / 50),
        A: any = n * a,
        B: any = n * b;
      return Q(
        `Sur ${n} clients, ${A} ont une carte (A), ${B} achètent en ligne (B) et ${ab} font les deux. A et B sont-ils indépendants ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        `P(A) × P(B) = ${nf(a)} × ${nf(b)} = ${nf(a * b)}<br>P(A ∩ B) = {${ab}|${n}} = ${nf(ab / n)}`
      );
    },
    () => {
      const a: any = pick([0.6, 0.7, 0.8]),
        b: any = pick([0.02, 0.04, 0.05]),
        c: any = pick([0.01, 0.03, 0.1].filter((z?: any) => z !== b)),
        T: any = rnd(a * b + (1 - a) * c, 4);
      return MM(
        `La machine A fabrique ${nf(a * 100)} % des pièces, dont ${nf(b * 100)} % ont un défaut. La machine B fabrique le reste, dont ${nf(c * 100)} % ont un défaut. Compléter.`,
        (f?: any) =>
          row(`pièce de A avec un défaut : ${f(rnd(a * b, 4))}`, `pièce de B avec un défaut : ${f(rnd((1 - a) * c, 4))}`, `pièce avec un défaut : ${f(T)}`),
        `${nf(a)} × ${nf(b)} = ${nf(a * b, 4)}<br>${nf(1 - a)} × ${nf(c)} = ${nf((1 - a) * c, 4)}<br>${nf(a * b, 4)} + ${nf((1 - a) * c, 4)} = ${nf(T)}`
      );
    },
    () => {
      let z: any;
      do z = AR();
      while (Math.abs((z.x / z.T) * 100 - Math.round((z.x / z.T) * 100)) < 1e-9 && 0);
      const v: any = rnd(z.x / z.T, 2);
      return N(
        `P(A ∩ B) = ${nf(z.x)} et P(B) = ${nf(z.T)}. Calculer ${PA('B', 'A')}. Arrondir au centième si nécessaire.`,
        v,
        `${PA('B', 'A')} = {P(A ∩ B)|P(B)} = {${nf(z.x)}|${nf(z.T)}} ${egal(z.x / z.T)} ${nf(v)}`,
        { round: 2 }
      );
    },
    () => {
      const p: any = pick([0.1, 0.2, 0.3, 0.4, 0.5]);
      return MM(
        `Une alarme se déclenche avec une probabilité de ${nf(1 - p)}. On installe deux alarmes indépendantes. Compléter.`,
        (f?: any) => row(`aucune ne se déclenche : ${f(rnd(p * p, 2))}`, `au moins une se déclenche : ${f(rnd(1 - p * p, 2))}`),
        `${nf(p)} × ${nf(p)} = ${nf(p * p)}<br>1 − ${nf(p * p)} = ${nf(1 - p * p)}`
      );
    },
    () => {
      const z: any = AR(),
        p: any = pr();
      return Q(
        `${p} écrit : P(B) = ${nf(z.b)} + ${nf(z.c)}. Quelle est l'erreur ?`,
        "Il faut d'abord multiplier le long de chaque chemin.",
        ['Il faut multiplier les deux nombres.', "Il n'y a pas d'erreur."],
        `P(B) = ${nf(z.a)} × ${nf(z.b)} + ${nf(1 - z.a)} × ${nf(z.c)} = ${nf(z.T)}`,
        arb(z)
      );
    }
  ]);
  NN('l_indep', {
    p: () => {
      const z: any = AR();
      return [
        `Calculer P(B) avec l'arbre.${arbreFig(z.a, z.b, z.c)}`,
        [
          s(`P(A ∩ B) = [[${nf(z.a)}]] × [[${nf(z.b)}]] = §`, 'Quelle est la probabilité du chemin A, puis B ?', z.x, 'On multiplie le long du chemin.'),
          s(`P(${nA}) = 1 − [[${nf(z.a)}]] = §`, "Quelle est la probabilité de l'autre branche ?", rnd(1 - z.a, 2), 'La somme des branches est égale à 1.'),
          s(`P(${nA} ∩ B) = [[${nf(1 - z.a)}]] × [[${nf(z.c)}]] = §`, 'Quelle est la probabilité du second chemin ?', z.y, 'On multiplie le long du chemin.'),
          s(`P(B) = [[${nf(z.x)}]] + [[${nf(z.y)}]] = §`, 'Quelle est la probabilité de B ?', z.T, 'On additionne les deux chemins.')
        ]
      ];
    },
    v: [
      'Si A et B sont indépendants, P(A ∩ B) = P(A) × P(B).',
      'La formule des probabilités totales additionne des chemins.',
      'Deux lancers de dé sont indépendants.'
    ],
    f: [
      ['P(A ∩ B) est toujours égale à P(A) × P(B).', "C'est vrai seulement si A et B sont indépendants."],
      ['Deux tirages sans remise sont indépendants.', "Le premier tirage change le contenu de l'urne."],
      ['Pour calculer P(B), on additionne les probabilités de toutes les branches.', 'On additionne les probabilités des chemins qui mènent à B.']
    ],
    r: [
      ["le long d'un chemin", 'on multiplie'],
      ['plusieurs chemins', 'on additionne'],
      ['A et B indépendants', 'P(A ∩ B) = P(A) × P(B)'],
      ['au moins une fois', '1 − P(jamais)']
    ],
    o: ["Construire l'arbre", 'Repérer les chemins qui mènent à B', 'Multiplier le long de chaque chemin', 'Additionner les résultats']
  });
  D_('l_indep', {
    l: 'Deux chemins mènent à B : on ajoute leurs probabilités.',
    d: [
      "Deux événements sont *indépendants* quand la réalisation de l'un {{ne change pas}} la probabilité de l'autre.",
      'La *formule des probabilités totales* permet de calculer P(B) quand {{plusieurs chemins}} mènent à B.'
    ],
    r: [
      `P(B) = P(A ∩ B) + P(${nA} ∩ B) : on additionne {{les probabilités des chemins}} qui mènent à B.`,
      'Si A et B sont indépendants, P(A ∩ B) = {{P(A) × P(B)}}.',
      'Si P(A ∩ B) est différent de P(A) × P(B), les événements {{ne sont pas indépendants}}.',
      'Pour des épreuves indépendantes, on {{multiplie les probabilités}} des résultats.'
    ],
    m: [
      "Construire l'arbre pondéré.",
      'Multiplier le long de chaque chemin qui mène à B.',
      "Additionner. Pour l'indépendance, comparer P(A ∩ B) et P(A) × P(B)."
    ],
    ex: [
      'P(A) = 0,4 ; P<sub>A</sub>(B) = 0,5 ; P<sub>' + nA + '</sub>(B) = 0,2. Calculer P(B). A et B sont-ils indépendants ?',
      'P(B) = 0,4 × 0,5 + 0,6 × 0,2',
      'P(B) = 0,2 + 0,12 = 0,32',
      'P(A) × P(B) = 0,4 × 0,32 = 0,128',
      'P(A ∩ B) = 0,2 : A et B ne sont pas indépendants.'
    ]
  });
  /* ---------- Emprunts ---------- */
  const EM: any = () => {
    const n: any = pick([2, 4, 5]),
      C_: any = R(2, 10) * n * 200,
      t: any = pick([2, 3, 4, 5]);
    return { n, C: C_, t, A: C_ / n, I1: (C_ * t) / 100 };
  };
  NF_('l_emprunt', '1111222333', [
    () => {
      const C_: any = R(2, 40) * 500,
        t: any = pick([1, 2, 3, 4, 5]);
      return N(
        `On emprunte ${nf(C_)} € à ${t} % par an. Calculer les intérêts de la première année.`,
        (C_ * t) / 100,
        `${nf(C_)} × ${nf(t / 100)} = ${nf((C_ * t) / 100)} €`,
        { unit: '€' }
      );
    },
    () => {
      const z: any = EM();
      return N(
        `Un emprunt de ${nf(z.C)} € est remboursé en ${z.n} ans par amortissement constant. Calculer l'amortissement annuel.`,
        z.A,
        `{${nf(z.C)}|${z.n}} = ${nf(z.A)} €`,
        { unit: '€' }
      );
    },
    () => {
      const a: any = R(3, 30) * 50,
        i: any = R(5, 60) * 4;
      return N(
        `La première année, l'amortissement est de ${nf(a)} € et les intérêts sont de ${i} €. Calculer l'annuité.`,
        a + i,
        `${nf(a)} + ${i} = ${nf(a + i)} €`,
        { unit: '€' }
      );
    },
    () => {
      const m: any = R(80, 400),
        n: any = pick([12, 24, 36, 48]),
        C_: any = m * n - R(3, 40) * 10;
      return N(
        `On emprunte ${nf(C_)} € et on rembourse ${n} mensualités de ${m} €. Calculer le coût de l'emprunt.`,
        m * n - C_,
        `${n} × ${m} = ${nf(m * n)} €<br>${nf(m * n)} − ${nf(C_)} = ${m * n - C_} €`,
        { unit: '€' }
      );
    },
    () => {
      const z: any = EM(),
        C2: any = z.C - z.A,
        I2: any = (C2 * z.t) / 100;
      return MM(
        `Emprunt de ${nf(z.C)} € à ${z.t} %, amortissement constant sur ${z.n} ans. Compléter la deuxième ligne.`,
        (f?: any) =>
          tab([
            ['année', 'capital dû', 'intérêts', 'amort.', 'annuité'],
            [1, nf(z.C), nf(z.I1), nf(z.A), nf(z.A + z.I1)],
            [2, f(C2), f(I2), nf(z.A), f(rnd(z.A + I2, 2))]
          ]),
        `Capital dû : ${nf(z.C)} − ${nf(z.A)} = ${nf(C2)}<br>Intérêts : ${nf(C2)} × ${nf(z.t / 100)} = ${nf(I2)}<br>Annuité : ${nf(z.A)} + ${nf(I2)} = ${nf(z.A + I2)}`
      );
    },
    () => {
      const C_: any = R(2, 9) * 1000,
        t: any = pick([2, 3, 4, 5]),
        I: any = (C_ * t) / 100,
        A: any = Math.round(C_ / 5 + I) + R(0, 30);
      return MM(
        `Emprunt de ${nf(C_)} € à ${t} %, remboursé par annuités constantes de ${nf(A)} €. Compléter pour la première année.`,
        (f?: any) => row(`intérêts : ${f(I)} €`, `amortissement : ${f(A - I)} €`, `capital restant dû : ${f(C_ - A + I)} €`),
        `${nf(C_)} × ${nf(t / 100)} = ${nf(I)}<br>${nf(A)} − ${nf(I)} = ${nf(A - I)}<br>${nf(C_)} − ${nf(A - I)} = ${nf(C_ - A + I)}`
      );
    },
    () => {
      const z: any = EM(),
        S: any = PTSn(z.n, (k?: any) => ((z.C - k * z.A) * z.t) / 100).reduce((a?: any, b?: any) => a + b);
      return N(
        `Un emprunt de ${nf(z.C)} € à ${z.t} % est remboursé en ${z.n} ans, avec un amortissement constant de ${nf(z.A)} €. Calculer le total des intérêts.`,
        rnd(S, 2),
        `${PTSn(z.n, (k?: any) => nf(((z.C - k * z.A) * z.t) / 100)).join(' + ')} = ${nf(S)} €`,
        { unit: '€' }
      );
    },
    () => {
      const c: any = R(4, 12) * 1000,
        a: any = R(180, 260),
        b: any = R(95, 125),
        n1: any = 24,
        k: any = c + R(10, 40) * 12,
        m1: any = Math.ceil((c + 240) / 24),
        m2: any = Math.ceil((c + 960) / 48);
      return MM(
        `Pour emprunter ${nf(c)} €, une banque propose 24 mensualités de ${m1} € ou 48 mensualités de ${m2} €. Comparer les coûts.`,
        (f?: any) => row(`coût sur 24 mois : ${f(24 * m1 - c)} €`, `coût sur 48 mois : ${f(48 * m2 - c)} €`),
        `24 × ${m1} − ${nf(c)} = ${24 * m1 - c}<br>48 × ${m2} − ${nf(c)} = ${48 * m2 - c}<br>Une durée plus longue coûte plus cher.`
      );
    },
    () => {
      const z: any = EM(),
        k: any = R(1, z.n - 1);
      return N(
        `Un emprunt de ${nf(z.C)} € est remboursé en ${z.n} ans par amortissement constant. Quel capital reste-t-il à rembourser après ${k} an${k > 1 ? 's' : ''} ?`,
        z.C - k * z.A,
        `Amortissement annuel : {${nf(z.C)}|${z.n}} = ${nf(z.A)} €<br>${nf(z.C)} − ${k} × ${nf(z.A)} = ${nf(z.C - k * z.A)} €`,
        { unit: '€' }
      );
    },
    () => {
      const p: any = pr(),
        C_: any = R(2, 8) * 1000;
      return Q(
        `Un emprunt de ${nf(C_)} € à taux fixe est remboursé par amortissement constant. ${p} affirme que toutes les annuités sont égales. Que faut-il répondre ?`,
        "C'est faux : les intérêts diminuent, donc l'annuité diminue.",
        ["C'est juste.", "C'est faux : l'annuité augmente chaque année."],
        'Les intérêts sont calculés sur le capital restant dû, qui diminue.'
      );
    }
  ]);
  NN('l_emprunt', {
    p: () => {
      const z: any = EM(),
        C2: any = z.C - z.A,
        I2: any = (C2 * z.t) / 100;
      return [
        `Un emprunt de ${nf(z.C)} € à ${z.t} % par an est remboursé en ${z.n} ans par amortissement constant. Remplir la deuxième ligne du tableau.`,
        [
          s(
            `Amortissement : {[[${nf(z.C)}]]|[[${z.n}]]} = §`,
            'Quelle part du capital rembourse-t-on chaque année ?',
            z.A,
            'Partager le capital en parts égales.'
          ),
          s(
            `Capital dû l'année 2 : [[${nf(z.C)}]] − [[${nf(z.A)}]] = §`,
            'Quel capital reste-t-il à rembourser ?',
            C2,
            "Enlever l'amortissement de la première année."
          ),
          s(`Intérêts : [[${nf(C2)}]] × ${nf(z.t / 100)} = §`, "Quels sont les intérêts de l'année 2 ?", I2, 'Ils portent sur le capital restant dû.'),
          s(`Annuité : [[${nf(z.A)}]] + [[${nf(I2)}]] = §`, "Quelle somme paie-t-on l'année 2 ?", rnd(z.A + I2, 2), 'Amortissement + intérêts')
        ]
      ];
    },
    v: [
      "L'annuité est la somme de l'amortissement et des intérêts.",
      'Les intérêts portent sur le capital restant dû.',
      "Le coût d'un emprunt est la différence entre la somme remboursée et la somme empruntée."
    ],
    f: [
      ["L'amortissement contient les intérêts.", "L'amortissement est la part du capital remboursée."],
      ["Plus la durée est longue, moins l'emprunt coûte cher.", 'À taux égal, une durée plus longue augmente le total des intérêts.'],
      ["Le coût de l'emprunt est la somme empruntée.", "C'est ce que l'on paie en plus de la somme empruntée."]
    ],
    r: [
      ['amortissement', 'part du capital remboursée'],
      ['intérêts', 'capital restant dû × taux'],
      ['annuité', 'amortissement + intérêts'],
      ["coût de l'emprunt", 'total remboursé − capital emprunté']
    ],
    o: [
      'Lire le capital restant dû',
      'Calculer les intérêts',
      "Ajouter l'amortissement pour trouver l'annuité",
      "Enlever l'amortissement au capital restant dû"
    ]
  });
  D_('l_emprunt', {
    l: "L'amortissement reste le même, les intérêts diminuent.",
    d: [
      'Le *capital restant dû* est la somme {{encore à rembourser}}.',
      "L'*amortissement* est {{la part du capital}} remboursée pendant la période.",
      "L'*annuité* est {{la somme payée chaque année}}. Si on paie chaque mois, on parle de *mensualité*.",
      "Le *coût de l'emprunt* est {{ce que l'on paie en plus}} de la somme empruntée."
    ],
    r: [
      'Intérêts = {{capital restant dû × taux}}',
      'Annuité = {{amortissement + intérêts}}',
      "*Amortissement constant* : on rembourse chaque année la même part du capital, donc l'annuité {{diminue}}.",
      '*Annuités constantes* : on paie toujours la même somme, et la part du capital {{augmente chaque année}}.'
    ],
    m: [
      "Écrire le capital restant dû au début de l'année.",
      "Calculer les intérêts, puis l'annuité ou l'amortissement.",
      "Enlever l'amortissement au capital pour passer à la ligne suivante."
    ],
    ex: [
      'Emprunt de 4 000 € à 5 %, amortissement constant sur 4 ans. Calculer la première annuité.',
      'Amortissement : {4 000|4} = 1 000 €',
      "Intérêts de l'année 1 : 4 000 × 0,05 = 200 €",
      "Annuité de l'année 1 : 1 000 + 200 = 1 200 €",
      'Capital restant dû : 4 000 − 1 000 = 3 000 €'
    ]
  });
  /* ---------- Taux équivalent, taux moyen ---------- */
  NF_('l_taux', '1111222333', [
    () => {
      const t: any = pick([2.4, 3, 3.6, 4.8, 6, 7.2, 9, 12]);
      return N(`Un taux annuel est de ${nf(t)} %. Calculer le taux mensuel proportionnel, en %.`, rnd(t / 12, 2), `{${nf(t)}|12} = ${nf(t / 12)}`, {
        unit: '%'
      });
    },
    () => {
      const t: any = pick([1, 2, 3, 4, 5, 8]) / pick([1, 2, 10]);
      return N(
        `Un taux mensuel est de ${nf(t)} %. Par combien le capital est-il multiplié en un mois ?`,
        rnd(1 + t / 100, 4),
        `1 + {${nf(t)}|100} = ${nf(1 + t / 100, 4)}`
      );
    },
    () => {
      const t: any = pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.8, 1]);
      return Q(
        `Un placement rapporte ${nf(t)} % par mois, à intérêts composés. Par combien le capital est-il multiplié en un an ?`,
        `${nf(1 + t / 100, 4)}^{12}`,
        [`12 × ${nf(1 + t / 100, 4)}`, `${nf(1 + (12 * t) / 100, 4)}`],
        'On multiplie 12 fois de suite par le même nombre.'
      );
    },
    () => {
      const a: any = pick([1.21, 1.44, 1.69, 1.0609, 1.0404, 1.1025, 0.81, 0.64]);
      return N(`Calculer ${nf(a)}<sup>{1|2}</sup>, c'est-à-dire √${nf(a)}.`, rnd(Math.sqrt(a), 4), `${nf(Math.sqrt(a), 4)}^{2} = ${nf(a)}`);
    },
    () => {
      const t: any = pick([1, 2, 3, 4, 5, 6, 8, 10, 12]),
        m: any = (Math.pow(1 + t / 100, 1 / 12) - 1) * 100;
      return N(
        `Un taux annuel est de ${t} %. Calculer le taux mensuel équivalent, en %. Arrondir au centième.`,
        r2(m),
        `${nf(1 + t / 100)}<sup>{1|12}</sup> ≈ ${nf(rnd(1 + m / 100, 5), 5)}<br>Taux mensuel équivalent : environ ${nf(r2(m))} %`,
        { unit: '%', round: 2 }
      );
    },
    () => {
      const t: any = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5]),
        a: any = (Math.pow(1 + t / 100, 12) - 1) * 100;
      return N(
        `Un taux mensuel est de ${nf(t)} %. Calculer le taux annuel équivalent, en %. Arrondir au centième.`,
        r2(a),
        `${nf(1 + t / 100, 4)}^{12} ≈ ${nf(rnd(1 + a / 100, 4), 4)}<br>Taux annuel équivalent : environ ${nf(r2(a))} %`,
        { unit: '%', round: 2 }
      );
    },
    () => {
      const a: any = R(2, 20),
        b: any = R(2, 20),
        G: any = (1 + a / 100) * (1 + b / 100),
        m: any = (Math.sqrt(G) - 1) * 100;
      return MM(
        `Un prix augmente de ${a} %, puis de ${b} %. Trouver le taux moyen par période, en %. Arrondir au centième.`,
        (f?: any) => row(`coefficient global : ${f(rnd(G, 4))}`, `taux moyen : ${f(r2(m), { round: 2 })} %`),
        `${nf(1 + a / 100)} × ${nf(1 + b / 100)} = ${nf(G, 4)}<br>${nf(G, 4)}<sup>{1|2}</sup> ${egal(Math.sqrt(G), 4)} ${nf(rnd(Math.sqrt(G), 4), 4)}`
      );
    },
    () => {
      const n: any = pick([3, 4, 5]),
        t: any = pick([10, 20, 25, 30, 50, 60]),
        m: any = (Math.pow(1 + t / 100, 1 / n) - 1) * 100;
      return N(
        `En ${n} ans, la population d'une ville a augmenté de ${t} %. Calculer le taux annuel moyen, en %. Arrondir au centième.`,
        r2(m),
        `${nf(1 + t / 100)}<sup>{1|${n}}</sup> ≈ ${nf(rnd(1 + m / 100, 4), 4)}<br>Taux annuel moyen : environ ${nf(r2(m))} %`,
        { unit: '%', round: 2 }
      );
    },
    () => {
      const c: any = pick([1000, 2000, 5000]),
        t: any = pick([3, 6, 12]),
        A: any = c * (1 + t / 100),
        B: any = c * Math.pow(1 + t / 1200, 12);
      return MM(
        `On place ${nf(c)} € pendant un an, soit à ${t} % par an, soit à ${nf(t / 12)} % par mois composés. Compléter, au centime près.`,
        (f?: any) => row(`taux annuel : ${f(A)} €`, `taux mensuel : ${f(r2(B), { round: 2 })} €`),
        `${nf(c)} × ${nf(1 + t / 100)} = ${nf(A)}<br>${nf(c)} × ${nf(1 + t / 1200, 4)}^{12} ≈ ${nf(r2(B))}<br>Le taux proportionnel rapporte un peu plus que ${t} % par an.`
      );
    },
    () => {
      const a: any = pick([10, 20, 30, 50]),
        p: any = pr();
      return Q(
        `Un prix augmente de ${a} %, puis baisse de ${a} %. ${p} affirme que le taux moyen est 0 %. Que faut-il répondre ?`,
        `C'est faux : le coefficient global est ${nf((1 + a / 100) * (1 - a / 100))}.`,
        ["C'est juste.", "C'est faux : le prix a augmenté."],
        `${nf(1 + a / 100)} × ${nf(1 - a / 100)} = ${nf((1 + a / 100) * (1 - a / 100))} : le prix a baissé.`
      );
    }
  ]);
  NN('l_taux', {
    p: () => {
      const a: any = pick([2, 3, 4, 5, 6]),
        m: any = Math.pow(1 + a / 100, 1 / 12);
      return [
        `Trouver le taux mensuel équivalent à un taux annuel de ${a} %.`,
        [
          s(
            `Coefficient annuel : 1 + {[[${a}]]|100} = §`,
            'Par combien le capital est-il multiplié en un an ?',
            1 + a / 100,
            'Écrire le taux sous forme décimale, puis ajouter 1.'
          ),
          s(`(1 + _t)^{§} = [[${nf(1 + a / 100)}]]`, 'Combien de fois multiplie-t-on en un an ?', 12, 'Il y a une multiplication par mois.'),
          s(`1 + _t = [[${nf(1 + a / 100)}]]<sup>{1|§}</sup>`, "Quel est le dénominateur de l'exposant ?", 12, "L'exposant {1|12} défait l'exposant 12."),
          s(
            `1 + _t ≈ ${nf(rnd(m, 5), 5)}, donc le taux est environ § %`,
            'Quel est le taux mensuel, arrondi au centième ?',
            r2((m - 1) * 100),
            'Enlever 1, puis multiplier par 100.'
          )
        ]
      ];
    },
    v: [
      "Un an contient 12 périodes d'un mois.",
      'Le taux mensuel proportionnel est le taux annuel divisé par 12.',
      'Pour une hausse, le taux mensuel équivalent est un peu plus petit que le taux proportionnel.'
    ],
    f: [
      ['Un taux de 1 % par mois équivaut exactement à 12 % par an.', '1,01^{12} ≈ 1,1268 : il équivaut à environ 12,68 % par an.'],
      ['Le taux moyen de deux évolutions est la moyenne de leurs deux taux.', 'On utilise le coefficient global et un exposant {1|2}.'],
      ["Une hausse de 10 % suivie d'une baisse de 10 % redonne le prix de départ.", '1,1 × 0,9 = 0,99 : le prix baisse de 1 %.']
    ],
    r: [
      ['taux proportionnel', 'taux annuel divisé par 12'],
      ['taux équivalent', "même capital à la fin de l'année"],
      ['exposant {1|2}', 'racine carrée'],
      ['coefficient global', 'produit des coefficients']
    ],
    o: ['Calculer le coefficient multiplicateur global', 'Compter le nombre de périodes', 'Élever à la puissance {1|_n}', 'Enlever 1 et multiplier par 100']
  });
  D_('l_taux', {
    l: "Douze multiplications par mois donnent le même capital qu'une seule par an.",
    d: [
      'Deux taux sont *équivalents* quand ils donnent {{le même capital}} au bout du même temps.',
      'Le *taux moyen* de plusieurs évolutions est le taux unique qui, appliqué à chaque période, donne {{la même évolution globale}}.',
      'Le *taux mensuel proportionnel* est le taux annuel {{divisé par 12}}.'
    ],
    r: [
      'Taux annuel _T et taux mensuel équivalent _t : {{(1 + _t)^{12} = 1 + _T}}.',
      "1 + _t = (1 + _T)<sup>{1|12}</sup> : l'exposant {1|12} {{annule l'exposant 12}}.",
      'Taux moyen sur _n périodes : 1 + _t = (coefficient global)<sup>{1|_n}</sup>. Le coefficient global est {{le produit des coefficients}}.'
    ],
    m: [
      'Calculer le coefficient multiplicateur global.',
      "L'élever à la puissance {1|_n}, où _n est le nombre de périodes.",
      'Enlever 1, puis multiplier par 100.'
    ],
    ex: [
      'Un placement rapporte 6 % par an. Calculer le taux mensuel équivalent.',
      '(1 + _t)^{12} = 1,06',
      '1 + _t = 1,06<sup>{1|12}</sup> ≈ 1,00487',
      '_t ≈ 0,49 % par mois',
      'Taux proportionnel : {6|12} = 0,5 %'
    ]
  });
  /* ---------- Ajustement non affine ---------- */
  const NU: any = [
      ['une droite', (x?: any) => 0.8 * x + 0.7, 'affine'],
      ['une courbe exponentielle', (x?: any) => 0.5 * 1.65 ** x, 'exponentiel'],
      ['une parabole', (x?: any) => 6.3 - 0.55 * (x - 3.4) ** 2, 'de degré 2'],
      ['une hyperbole', (x?: any) => 6 / x, 'inverse']
    ],
    nuP: any = (x?: any, y?: any) => [34 + x * 21, 26 + (7 - y) * 21],
    nuF: any = (f?: any, c?: any) =>
      figF({ x0: 0, x1: 7, y0: 0, y1: 7, u: 21 }, ...(c ? [{ p: ptsF(f, 0.6, 6.8, 0, 7), c: VIO }] : [])).replace(
        '</svg>',
        PTSn(6, (k?: any) => k + 1)
          .filter((x?: any) => f(x) <= 7 && f(x) >= 0)
          .map((x?: any, k?: any) => ci(...nuP(x, f(x) + [0.12, -0.15, 0.1, -0.1, 0.14, -0.08][k]), 5, K[2]))
          .join('') + '</svg>'
      );

  NF_('l_modele', '1111222333', [
    () => {
      const [n, f, k]: any = pick(NU);
      return Q(
        'Quel type de courbe semble le mieux passer près des points ?',
        n,
        NU.map((z?: any) => z[0]).filter((z?: any) => z !== n),
        'Regarder la forme générale du nuage.',
        { fig: nuF(f) }
      );
    },
    () => {
      const a: any = R(2, 9),
        b: any = R(5, 40),
        x: any = R(3, 12);
      return N(
        `Un nuage est ajusté par la courbe d'équation _y = ${a}_x^{2} + ${b}. Estimer _y pour _x = ${x}.`,
        a * x * x + b,
        `${a} × ${x * x} + ${b} = ${a * x * x + b}`
      );
    },
    () => {
      const a: any = pick([12, 24, 48, 60, 120]),
        x: any = pick([2, 3, 4, 6]);
      return N(`Un nuage est ajusté par la courbe d'équation _y = {${a}|_x}. Estimer _y pour _x = ${x}.`, a / x, `{${a}|${x}} = ${a / x}`);
    },
    () => {
      const L: any = [
          [0.72, 0.98],
          [0.85, 0.994],
          [0.91, 0.76],
          [0.64, 0.93],
          [0.997, 0.88]
        ],
        [a, b]: any = pick(L);
      return Q(
        `Pour un ajustement affine, R^{2} = ${nf(a)}. Pour un ajustement exponentiel, R^{2} = ${nf(b, 3)}. Quel modèle choisir ?`.replace(nf(a), nf(a, 3)),
        b > a ? "l'ajustement exponentiel" : "l'ajustement affine",
        [b > a ? "l'ajustement affine" : "l'ajustement exponentiel"],
        `${nf(Math.max(a, b), 3)} est le plus proche de 1.`
      );
    },
    () => {
      const a: any = R(2, 20) * 10,
        q: any = pick([1.1, 1.2, 0.8, 0.9, 1.5]),
        x: any = R(2, 6),
        y: any = a * q ** x;
      return N(
        `Un nuage est ajusté par _y = ${a} × ${nf(q)}^{_x}. Estimer _y pour _x = ${x}. Arrondir au dixième.`,
        rnd(y, 1),
        `${a} × ${nf(q)}^{${x}} ${egal(y, 1)} ${nf(rnd(y, 1))}`,
        { round: 1 }
      );
    },
    () => {
      const a: any = R(2, 5),
        b: any = R(1, 9),
        x: any = R(2, 6);
      return MM(
        `On pose _z = _x^{2}. L'ajustement affine de _y en _z est _y = ${a}_z + ${b}. Estimer _y pour _x = ${x}.`,
        (f?: any) => row(`_z = ${f(x * x)}`, `_y = ${f(a * x * x + b)}`),
        `_z = ${x}^{2} = ${x * x}<br>_y = ${a} × ${x * x} + ${b} = ${a * x * x + b}`
      );
    },
    () => {
      const z: any = R(1, 4),
        x: any = R(2, 6);
      return N(
        `On pose _z = log(_y). L'ajustement donne _z = ${z} pour _x = ${x}. Quelle est la valeur de _y ?`,
        10 ** z,
        `log(_y) = ${z} donne _y = 10^{${z}} = ${nf(10 ** z)}.`
      );
    },
    () => {
      const a: any = R(5, 30) * 10,
        q: any = pick([1.2, 1.5, 1.3]),
        k: any = pick([3, 4, 6]),
        x: any = lg(k) / lg(q);
      return MM(
        `Le nombre d'abonnés est modélisé par _y = ${a} × ${nf(q)}^{_x}, où _x est le nombre de mois. Quand atteint-il ${nf(a * k)} ? Arrondir au dixième.`,
        (f?: any) => row(`${nf(q)}^{_x} = ${f(k)}`, `_x ≈ ${f(rnd(x, 1), { round: 1 })} mois`),
        `_x = {log(${k})|log(${nf(q)})} ≈ ${nf(rnd(x, 1))}`
      );
    },
    () => {
      const x1: any = 1,
        x2: any = R(6, 10),
        v: any = alea() < 0.5,
        x: any = v ? R(2, x2 - 1) : x2 + R(2, 9);
      return Q(
        `Les données vont de _x = 1 à _x = ${x2}. On utilise le modèle pour _x = ${x}. Comment s'appelle cette estimation ?`,
        v ? 'une interpolation' : 'une extrapolation',
        [v ? 'une extrapolation' : 'une interpolation'],
        `${x} est ${v ? 'entre deux valeurs connues' : 'en dehors des valeurs connues : le résultat est moins sûr'}.`
      );
    },
    () => {
      const p: any = pr(),
        [n, f, k]: any = pick(NU.slice(1));
      return Q(
        `${p} veut ajuster ce nuage par une droite. Que faut-il répondre ?`,
        "Ce choix n'est pas adapté : les points suivent une courbe.",
        ['Ce choix est adapté : les points sont alignés.', 'Ce choix est toujours le meilleur.'],
        `Le nuage a plutôt la forme d'${n}.`,
        { fig: nuF(f) }
      );
    }
  ]);
  NN('l_modele', {
    p: () => {
      const a: any = R(2, 5),
        b: any = R(1, 9),
        x: any = R(3, 6);
      return [
        `On pose _z = _x^{2}. L'ajustement affine de _y en _z donne _y = ${a}_z + ${b}, avec R^{2} = 0,99. Estimer _y pour _x = ${x}.`,
        [
          s("R^{2} = 0,99, donc l'ajustement est §", 'Que penser de cette valeur ?', ['fiable', 'peu fiable'], 'Comparer cette valeur à 1.'),
          s(`_z = [[${x}]]^{2} = §`, 'Combien vaut _z ?', x * x, 'Remplacer _x par sa valeur.'),
          s(`${a} × [[${x * x}]] = §`, 'Quel est ce produit ?', a * x * x, "Remplacer _z dans l'équation."),
          s(`_y = [[${a * x * x}]] + ${b} = §`, "Quelle est l'estimation ?", a * x * x + b, 'Terminer le calcul.')
        ]
      ];
    },
    v: [
      "Un nuage de points n'est pas toujours proche d'une droite.",
      "Plus R^{2} est proche de 1, plus l'ajustement est fiable.",
      'Un changement de variable peut ramener à un ajustement affine.'
    ],
    f: [
      ['Une valeur de R^{2} proche de 0 indique un bon ajustement.', 'Il faut une valeur proche de 1.'],
      ["Une extrapolation est aussi sûre qu'une interpolation.", 'En dehors des données, le modèle peut ne plus être valable.'],
      ['Si log(_y) = 2, alors _y = 20.', '_y = 10^{2} = 100']
    ],
    r: [
      ['points alignés', 'ajustement affine'],
      ['courbe qui monte de plus en plus vite', 'ajustement exponentiel'],
      ['courbe qui monte puis descend', 'ajustement par une parabole'],
      ['R^{2} proche de 1', 'ajustement fiable']
    ],
    o: ['Représenter le nuage de points', 'Choisir un modèle selon la forme', 'Contrôler la valeur de R^{2}', "Utiliser l'équation pour estimer"]
  });
  D_('l_modele', {
    l: 'La courbe suit mieux les points que la droite.',
    d: [
      "*Ajuster un nuage de points*, c'est trouver {{une courbe qui passe}} au plus près des points.",
      "L'*ajustement affine* utilise une droite. Les autres ajustements utilisent {{une courbe}} : exponentielle, parabole, hyperbole.",
      'Un *changement de variable* remplace une grandeur par une autre, par exemple _z = _x^{2}, {{pour obtenir des points}} presque alignés.'
    ],
    r: [
      'On choisit le modèle {{selon la forme}} du nuage.',
      "Le *coefficient de détermination* R^{2} mesure la qualité de l'ajustement : le meilleur est {{le plus proche de 1}}.",
      "Pour estimer une valeur, on {{remplace dans l'équation}} de la courbe."
    ],
    m: ['Représenter le nuage et observer sa forme.', 'Choisir le modèle et vérifier R^{2}.', "Utiliser l'équation pour calculer la valeur cherchée."],
    ex: ['On pose _z = _x^{2}. On obtient _y = 3_z + 5, avec R^{2} = 0,98. Estimer _y pour _x = 4.', '_z = 4^{2} = 16', '_y = 3 × 16 + 5 = 53']
  });
  /* ---------- Vecteurs de l'espace ---------- */
  const c3: any = (a?: any, b?: any, c?: any) => `(${nf(a)} ; ${nf(b)} ; ${nf(c)})`,
    R3: any = (m?: any) => PTSn(3, () => nz(-m, m)),
    T3: any = [
      [1, 2, 2, 3],
      [2, 3, 6, 7],
      [2, 1, 2, 3],
      [4, 4, 2, 6],
      [1, 4, 8, 9],
      [2, 6, 9, 11],
      [3, 6, 2, 7],
      [6, 6, 3, 9],
      [2, 4, 4, 6],
      [6, 2, 3, 7],
      [4, 8, 1, 9]
    ];
  const pav: any = (a?: any, b?: any, c?: any, o: any = {}) =>
    svg(
      280,
      190,
      (() => {
        const u: any = 26,
          X: any = (x?: any, y?: any, z?: any) => [86 + y * u - x * u * 0.5, 128 + x * u * 0.5 - z * u],
          P_: any = (...p: any[]) =>
            X(...p)
              .map((v?: any) => v.toFixed(1))
              .join(' '),
          l: any = (p?: any, q?: any, c_: any = K[5], w: any = 2, d?: any) => {
            const A: any = X(...p),
              B: any = X(...q);
            return ln(A[0], A[1], B[0], B[1], c_, w, d);
          };
        let s_: any =
          fle(...X(0, 0, 0), ...X(3.6, 0, 0), 1, K[0], 2) + fle(...X(0, 0, 0), ...X(0, 6.4, 0), 1, K[0], 2) + fle(...X(0, 0, 0), ...X(0, 0, 4.5), 1, K[0], 2);
        s_ +=
          tt(X(3.6, 0, 0)[0] - 11, X(3.6, 0, 0)[1] + 4, '_x', K[0], 15) +
          tt(X(0, 6.4, 0)[0] + 11, X(0, 6.4, 0)[1] + 5, '_y', K[0], 15) +
          tt(X(0, 0, 4.5)[0] - 13, X(0, 0, 4.5)[1] + 8, '_z', K[0], 15) +
          tt(X(0, 0, 0)[0] - 11, X(0, 0, 0)[1] - 5, 'O', K[0], 13);
        [
          [
            [a, 0, 0],
            [a, b, 0]
          ],
          [
            [a, b, 0],
            [0, b, 0]
          ],
          [
            [a, 0, c],
            [a, b, c]
          ],
          [
            [a, b, c],
            [0, b, c]
          ],
          [
            [a, 0, 0],
            [a, 0, c]
          ],
          [
            [a, b, 0],
            [a, b, c]
          ],
          [
            [0, b, 0],
            [0, b, c]
          ],
          [
            [0, 0, c],
            [a, 0, c]
          ],
          [
            [0, 0, c],
            [0, b, c]
          ]
        ].forEach(([p, q]: any) => (s_ += l(p, q, K[5], 1.7, '4 4')));
        for (let i: any = 1; i <= a; i++) s_ += ci(...X(i, 0, 0), 2.6, K[1]);
        for (let i: any = 1; i <= b; i++) s_ += ci(...X(0, i, 0), 2.6, K[2]);
        for (let i: any = 1; i <= c; i++) s_ += ci(...X(0, 0, i), 2.6, K[3]);
        s_ += o.v ? fle(...X(0, 0, 0), ...X(a, b, c), 1, K[4], 3.6) : '';
        return s_ + ci(...X(a, b, c), 5, K[4]) + tt(X(a, b, c)[0] + 13, X(a, b, c)[1] - 5, 'M', K[4], 16);
      })(),
      "Repère de l'espace",
      330
    );
  NF_('l_espace', '1111222223333', [
    () => {
      const a: any = R(1, 3),
        b: any = R(1, 5),
        c: any = R(1, 3);
      return MM(
        'Lire les coordonnées du point M.',
        (f?: any) => row(`M(${f(a)} ; ${f(b)} ; ${f(c)})`),
        `On avance de ${a} sur l'axe des _x, de ${b} sur l'axe des _y et de ${c} sur l'axe des _z.`,
        { fig: pav(a, b, c) }
      );
    },
    () => {
      const A: any = R3(5),
        v: any = R3(6),
        B: any = A.map((x?: any, i?: any) => x + v[i]);
      return MM(
        `A${c3(...A)} et B${c3(...B)}. Calculer les coordonnées du vecteur AB.`,
        (f?: any) => row(`(${f(v[0])} ; ${f(v[1])} ; ${f(v[2])})`),
        B.map((x?: any, i?: any) => `${nf(x)} − ${P(A[i])} = ${nf(v[i])}`).join('<br>')
      );
    },
    () => {
      const u: any = R3(6),
        v: any = R3(6);
      return MM(
        `_u a pour coordonnées ${c3(...u)} et _v a pour coordonnées ${c3(...v)}. Calculer _u + _v.`,
        (f?: any) => row(`(${f(u[0] + v[0])} ; ${f(u[1] + v[1])} ; ${f(u[2] + v[2])})`),
        'On additionne les coordonnées une par une.'
      );
    },
    () => {
      const u: any = R3(5),
        k: any = pick([2, 3, -2, -1, 4]);
      return MM(
        `_u a pour coordonnées ${c3(...u)}. Calculer les coordonnées de ${nf(k)} × _u.`,
        (f?: any) => row(`(${f(k * u[0])} ; ${f(k * u[1])} ; ${f(k * u[2])})`),
        `On multiplie chaque coordonnée par ${nf(k)}.`
      );
    },
    () => {
      const [a, b, c, n]: any = pick(T3),
        s1: any = () => pick([1, -1]),
        u: any = [a * s1(), b * s1(), c * s1()];
      return N(
        `Calculer la norme du vecteur de coordonnées ${c3(...u)}.`,
        n,
        `√(${u.map((v?: any) => P(v) + '^{2}').join(' + ')}) = √(${u.map((v?: any) => v * v).join(' + ')}) = √${n * n} = ${n}`
      );
    },
    () => {
      const u: any = R3(4),
        k: any = pick([2, 3, -2, -3]),
        v: any = alea() < 0.5,
        w: any = u.map((x?: any) => k * x);
      if (!v) w[R(0, 2)] += pick([1, -1]);
      return Q(
        `_u a pour coordonnées ${c3(...u)} et _v a pour coordonnées ${c3(...w)}. Sont-ils colinéaires ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        v ? `_v = ${nf(k)} × _u` : `Le nombre ${nf(k)} ne convient pas pour les trois coordonnées.`
      );
    },
    () => {
      const [a, b, c, n]: any = pick(T3),
        A: any = R3(4);
      return N(
        `A${c3(...A)} et B${c3(A[0] + a, A[1] + b, A[2] + c)}. Calculer la distance AB.`,
        n,
        `Vecteur AB : ${c3(a, b, c)}<br>AB = √(${a * a} + ${b * b} + ${c * c}) = √${n * n} = ${n}`
      );
    },
    () => {
      const u: any = R3(5),
        v: any = alea() < 0.5,
        w: any = v ? [...u] : [u[0], -u[1], u[2]];
      return W(
        `Les vecteurs de coordonnées ${c3(...u)} et ${c3(...w)} sont égaux.`,
        v,
        v ? 'Leurs trois coordonnées sont les mêmes.' : 'Leurs deuxièmes coordonnées sont différentes.'
      );
    },
    () => {
      const u: any = R3(4),
        v: any = R3(4),
        k: any = pick([2, 3]);
      return MM(
        `_u a pour coordonnées ${c3(...u)} et _v a pour coordonnées ${c3(...v)}. Calculer _u + ${k}_v.`,
        (f?: any) => row(`(${f(u[0] + k * v[0])} ; ${f(u[1] + k * v[1])} ; ${f(u[2] + k * v[2])})`),
        u.map((x?: any, i?: any) => `${nf(x)} + ${k} × ${P(v[i])} = ${nf(x + k * v[i])}`).join('<br>')
      );
    },
    () => {
      const [a, b, c, n]: any = pick(T3);
      return N(
        `Une pièce a pour longueur ${a} m, pour largeur ${b} m et pour hauteur ${c} m. Quelle est la distance entre deux coins opposés, l'un au sol et l'autre au plafond ?`,
        n,
        `√(${a * a} + ${b * b} + ${c * c}) = √${n * n} = ${n} m`,
        { unit: 'm' }
      );
    },
    () => {
      const A: any = R3(4),
        v: any = R3(3),
        k: any = pick([2, 3, -1]);
      return MM(
        `A${c3(...A)} et le vecteur AB a pour coordonnées ${c3(...v)}. Le vecteur AC est égal à ${nf(k)} × AB. Trouver les coordonnées de C.`,
        (f?: any) => row(`C(${f(A[0] + k * v[0])} ; ${f(A[1] + k * v[1])} ; ${f(A[2] + k * v[2])})`),
        A.map((x?: any, i?: any) => `${nf(x)} + ${P(k)} × ${P(v[i])} = ${nf(x + k * v[i])}`).join('<br>')
      );
    },
    () => {
      const u: any = PTSn(3, () => R(1, 6) * 10),
        v: any = PTSn(3, () => R(1, 6) * 10);
      return MM(
        `Un drone vole selon le vecteur ${c3(...u)}, puis selon le vecteur ${c3(...v)}, en mètres. Quel vecteur le ramène directement à son point de départ ?`,
        (f?: any) => row(`(${f(-u[0] - v[0])} ; ${f(-u[1] - v[1])} ; ${f(-u[2] - v[2])})`),
        `Somme des deux vecteurs : ${c3(...u.map((x?: any, i?: any) => x + v[i]))}<br>Le retour est le vecteur opposé.`
      );
    },
    () => {
      const [a, b, c, n]: any = pick(T3),
        p: any = pr();
      return Q(
        `${p} écrit que la norme du vecteur ${c3(a, b, c)} est ${a} + ${b} + ${c} = ${a + b + c}. Que faut-il répondre ?`,
        `C'est faux : la norme est √(${a * a} + ${b * b} + ${c * c}) = ${n}.`,
        ["C'est juste.", `C'est faux : la norme est ${a * a + b * b + c * c}.`],
        'On additionne les carrés, puis on prend la racine carrée.'
      );
    }
  ]);
  NN('l_espace', {
    p: () => {
      const [a, b, c, n]: any = pick(T3),
        A: any = R3(4),
        B: any = [A[0] + a, A[1] + b, A[2] + c];
      return [
        `A${c3(...A)} et B${c3(...B)}. Calculer la distance AB.`,
        [
          s(`Première coordonnée du vecteur AB : [[${nf(B[0])}]] − ${P(A[0])} = §`, 'Quelle est la première coordonnée ?', a, 'Arrivée − départ'),
          s(`Vecteur AB : ([[${a}]] ; ${b} ; §)`, `Quelle est la troisième coordonnée ? On calcule ${nf(B[2])} − ${P(A[2])}.`, c, 'Arrivée − départ'),
          s(`[[${a}]]^{2} + ${b}^{2} + [[${c}]]^{2} = §`, 'Quelle est la somme des carrés ?', n * n, 'Calculer chaque carré, puis additionner.'),
          s(`AB = √[[${n * n}]] = §`, 'Quelle est la distance ?', n, 'Prendre la racine carrée.')
        ]
      ];
    },
    v: ["Un point de l'espace a trois coordonnées.", 'Deux vecteurs égaux ont les mêmes coordonnées.', "La norme d'un vecteur est sa longueur."],
    f: [
      ['La norme est la somme des trois coordonnées.', "C'est la racine carrée de la somme des carrés."],
      ['Une norme peut être négative.', 'Une longueur est toujours positive ou nulle.'],
      ["Le vecteur AB s'obtient en faisant départ − arrivée.", 'On fait arrivée − départ.']
    ],
    r: [
      ['vecteur AB', 'coordonnées de B − coordonnées de A'],
      ['norme', 'longueur du vecteur'],
      ['vecteurs colinéaires', 'coordonnées proportionnelles'],
      ['somme de vecteurs', 'on additionne les coordonnées']
    ],
    o: ['Lire les coordonnées de A et de B', 'Calculer le vecteur AB', 'Additionner les carrés des coordonnées', 'Prendre la racine carrée']
  });
  D_('l_espace', {
    l: 'M se repère avec trois nombres : 2 sur _x, 4 sur _y, 3 sur _z.',
    d: [
      "Un *repère orthonormé de l'espace* a {{trois axes perpendiculaires}} et la même unité sur chacun.",
      'Un point ou un vecteur a {{trois coordonnées}}, notées (_x ; _y ; _z).',
      "La *norme* d'un vecteur est {{sa longueur}}."
    ],
    r: [
      'Le vecteur AB a pour coordonnées {{celles de B moins}} celles de A.',
      "Norme de _u : √(_x^{2} + _y^{2} + _z^{2}), c'est-à-dire {{la racine carrée}} de la somme des carrés.",
      'Pour ajouter deux vecteurs, on {{additionne leurs coordonnées}}. Pour multiplier un vecteur par un nombre, on multiplie ses trois coordonnées.',
      'Deux vecteurs sont *colinéaires* si leurs coordonnées {{sont proportionnelles}}.'
    ],
    m: ['Calculer les trois coordonnées du vecteur.', 'Élever chaque coordonnée au carré et additionner.', 'Prendre la racine carrée.'],
    ex: [
      'On donne A(1 ; 0 ; 2) et B(3 ; 3 ; 8). Calculer la distance AB.',
      'Vecteur AB : (3 − 1 ; 3 − 0 ; 8 − 2) = (2 ; 3 ; 6)',
      '2^{2} + 3^{2} + 6^{2} = 4 + 9 + 36 = 49',
      'AB = √49 = 7'
    ]
  });
  /* ---------- Équations trigonométriques et vecteur de Fresnel ---------- */
  const VR: any = { '0,5': 0.5, '−0,5': -0.5 };
  NF_('l_eqtrig', '1111222333', [
    () => {
      const [a, r, i]: any = pick([
        [0.5, 60, 1],
        [0, 90, 1],
        [1, 0, 1],
        [-0.5, 120, 1]
      ]);
      return N(
        `À l'aide de la touche cos^{−1}, on cherche un angle dont le cosinus est ${nf(a)}. Donner cet angle, entre 0° et 180°.`,
        r,
        `cos(${r}°) = ${nf(a)}`,
        { unit: '°' }
      );
    },
    () => {
      const a: any = pick([20, 30, 40, 50, 60, 70, 75, 80]);
      return N(
        `L'équation cos(_x) = cos(${a}°) a deux solutions entre −180° et 180°. L'une est ${a}°. Quelle est l'autre ?`,
        -a,
        "Les deux points du cercle ont la même abscisse : ils sont symétriques par rapport à l'axe horizontal.",
        { unit: '°' }
      );
    },
    () => {
      const a: any = pick([10, 20, 30, 40, 50, 60, 70, 75, 80]);
      return N(
        `L'équation sin(_x) = sin(${a}°) a deux solutions entre −180° et 180°. L'une est ${a}°. Quelle est l'autre ?`,
        180 - a,
        `Les deux points du cercle ont la même ordonnée : 180 − ${a} = ${180 - a}.`,
        { unit: '°' }
      );
    },
    () => {
      const a: any = pick([1.2, 1.5, 2, -1.3, -3, 0.4, -0.9, 0.75]),
        v: any = Math.abs(a) <= 1;
      return Q(
        `L'équation sin(_x) = ${nf(a)} a-t-elle des solutions ?`,
        v ? 'Oui' : 'Non',
        [v ? 'Non' : 'Oui'],
        `Un sinus est toujours compris entre −1 et 1. ${v ? `${nf(a)} convient.` : `${nf(a)} ne convient pas.`}`
      );
    },
    () => {
      const [c, r]: any = pick([
        ['cos(_x) = 0,5', ['−{π|3} et {π|3}', ['{π|3} et {2π|3}', '{π|6} et {5π|6}']]],
        ['sin(_x) = 0,5', ['{π|6} et {5π|6}', ['−{π|6} et {π|6}', '{π|3} et {2π|3}']]],
        ['cos(_x) = 0', ['−{π|2} et {π|2}', ['0 et π', '{π|4} et {3π|4}']]],
        ['cos(_x) = −0,5', ['−{2π|3} et {2π|3}', ['{π|3} et {2π|3}', '−{π|3} et {π|3}']]]
      ]);
      return Q(
        `Résoudre ${c} sur l'intervalle ]−π ; π].`,
        r[0],
        r[1],
        c[0] === 'c' ? 'Pour le cosinus, les solutions sont deux angles opposés.' : 'Pour le sinus, la somme des deux solutions est π.'
      );
    },
    () => {
      const a: any = R(5, 60) * 5,
        p: any = pick(['{π|6}', '{π|4}', '{π|3}', '{π|2}']);
      return MM(
        `Une tension est donnée par _u(_t) = ${a} × sin(ω_t + ${p}). Compléter la description de son vecteur de Fresnel.`,
        (f?: any) => row(`longueur : ${f(a)}`, `angle avec l'axe horizontal : ${f.s(cz(p), ['{π|6}', '{π|4}', '{π|3}', '{π|2}'].map(cz), 1)}`),
        "La longueur est la valeur maximale. L'angle est la phase à l'origine."
      );
    },
    () => {
      const a: any = R(2, 20) * 10;
      return N(`Une tension est donnée par _u(_t) = ${a} × sin(ω_t + {π|6}). Calculer _u(0).`, a / 2, `sin({π|6}) = 0,5<br>${a} × 0,5 = ${a / 2}`, {
        unit: 'V'
      });
    },
    () => {
      const [a, b, c]: any = pick([
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
        [9, 12, 15]
      ]);
      return N(
        `Deux tensions de même fréquence ont des vecteurs de Fresnel perpendiculaires, de longueurs ${a} et ${b}. Calculer la longueur de leur somme.`,
        c,
        `Le triangle est rectangle : √(${a}^{2} + ${b}^{2}) = √${c * c} = ${c}`
      );
    },
    () => {
      const a: any = pick([4, 6, 8, 10, 12, 20]);
      return MM(
        `Résoudre ${a} × sin(_x) = ${a / 2} pour _x compris entre 0° et 180°.`,
        (f?: any) => row(`sin(_x) = ${f(0.5)}`, `_x = ${f(30)}° ou _x = ${f(150)}°`),
        `{${a / 2}|${a}} = 0,5<br>sin(30°) = 0,5 et 180 − 30 = 150`
      );
    },
    () => {
      const p: any = pr(),
        a: any = pick([20, 40, 70]);
      return Q(
        `${p} affirme que cos(_x) = cos(${a}°) a pour seule solution ${a}° entre −180° et 180°. Que faut-il répondre ?`,
        `C'est faux : −${a}° est aussi une solution.`,
        ["C'est juste.", `C'est faux : ${180 - a}° est aussi une solution.`],
        'Deux points du cercle ont la même abscisse.'
      );
    }
  ]);
  NN('l_eqtrig', {
    p: () => {
      const a: any = pick([4, 6, 10, 12]);
      return [
        `Résoudre ${a} × cos(_x) = ${a / 2} pour _x compris entre −180° et 180°.`,
        [
          s(`cos(_x) = {${a / 2}|${a}} = §`, 'Que vaut le cosinus de _x ?', 0.5, `Diviser les deux membres par ${a}.`),
          s('Première solution : _x = §°', 'Quel angle entre 0° et 180° a ce cosinus ?', 60, 'Utiliser la touche cos^{−1}.'),
          s(
            "Les points du cercle ont la même abscisse : ils sont symétriques par rapport à l'axe §",
            "Quel est l'axe de symétrie ?",
            ['horizontal', 'vertical'],
            "Le cosinus se lit sur l'axe horizontal."
          ),
          s('Seconde solution : _x = §°', "Quelle est l'autre solution ?", -60, 'Les deux angles sont opposés.')
        ]
      ];
    },
    v: [
      'Un cosinus est toujours compris entre −1 et 1.',
      'Deux angles opposés ont le même cosinus.',
      'La longueur du vecteur de Fresnel est la valeur maximale de la grandeur.'
    ],
    f: [
      ["L'équation cos(_x) = 2 a deux solutions.", "Un cosinus ne dépasse jamais 1 : elle n'a pas de solution."],
      ['Deux angles opposés ont le même sinus.', 'Leurs sinus sont opposés.'],
      ['Le vecteur de Fresnel mesure la fréquence de la tension.', "Sa longueur est la valeur maximale, son angle est la phase à l'origine."]
    ],
    r: [
      ['cos(_x) = cos(a)', '_x = a ou _x = −a'],
      ['sin(_x) = sin(a)', '_x = a ou _x = 180° − a'],
      ['longueur du vecteur de Fresnel', 'valeur maximale'],
      ['angle du vecteur de Fresnel', "phase à l'origine"]
    ],
    o: ['Isoler le cosinus ou le sinus', "Vérifier qu'il est compris entre −1 et 1", 'Trouver un premier angle', "Trouver l'autre angle par symétrie"]
  });
  D_('l_eqtrig', {
    l: 'Même hauteur sur le cercle : deux angles ont le même sinus.',
    d: [
      "Une *équation trigonométrique* est une équation où l'inconnue est {{un angle}}.",
      "Une grandeur *sinusoïdale* s'écrit _a × sin(ω_t + φ). _a est {{sa valeur maximale}} et φ, qui se lit « phi », est {{sa phase à l'origine}}. ω, qui se lit « oméga », est liée à la fréquence.",
      "Le *vecteur de Fresnel* de cette grandeur a pour longueur {{la valeur maximale}} _a et fait un angle φ avec l'axe horizontal."
    ],
    r: [
      "cos(_x) = _a et sin(_x) = _a n'ont de solution que si _a est {{compris entre −1 et 1}}.",
      'Si cos(_x) = cos(α), les solutions entre −180° et 180° sont {{α et −α}}.',
      'Si sin(_x) = sin(α), avec α entre 0° et 180°, les solutions sont {{α et 180° − α}}.',
      'Pour ajouter deux tensions de même fréquence, on {{ajoute leurs vecteurs}} de Fresnel.'
    ],
    m: ['Isoler le cosinus ou le sinus.', 'Trouver un angle avec cos^{−1} ou sin^{−1}.', "Placer les deux points sur le cercle et lire l'autre angle."],
    ex: ['Résoudre 6 × sin(_x) = 3 entre 0° et 180°.', 'sin(_x) = {3|6} = 0,5', 'Premier angle : 30°', 'Second angle : 180 − 30 = 150°']
  });
  /* ---------- problèmes ---------- */
  ex('x_epargne_reg', 'Épargner chaque année', '🏦', ['terminale'], () => {
    const a: any = pick([500, 800, 1000, 1200]),
      t: any = pick([2, 3, 4]),
      q: any = 1 + t / 100,
      S: any = (a * (1 - q ** 5)) / (1 - q);
    return {
      intro: cz(
        `Une personne verse ${nf(a)} € sur un compte la première année. Chaque année, elle augmente son versement de ${t} %. u~n est le versement de l'année _n.`
      ),
      parts: [
        H(
          Mq('Calculer les deux premiers termes.', (f?: any) => row(`u~1 = ${f(a)}`, `u~2 = ${f(a * q)}`), `${nf(a)} × ${nf(q)} = ${nf(a * q)}`),
          'Le premier versement est donné.'
        ),
        H(
          Mq(
            'Donner la nature de la suite.',
            (f?: any) => row(`suite ${f.s('géométrique', ['arithmétique', 'géométrique'], 1)}`, `raison : ${f(q)}`),
            `On multiplie chaque année par 1 + {${t}|100} = ${nf(q)}.`
          ),
          "Augmenter de t %, c'est multiplier par un nombre."
        ),
        H(
          Nq(
            'Calculer le versement de la 5<sup>e</sup> année. Arrondir au centime.',
            r2(a * q ** 4),
            `u~5 = ${nf(a)} × ${nf(q)}^{4} ${egal(a * q ** 4)} ${EU(a * q ** 4)}`,
            { unit: '€', round: 2 }
          ),
          'On multiplie 4 fois par la raison.'
        ),
        H(
          Nq('Calculer la somme versée en 5 ans. Arrondir au centime.', r2(S), `S = ${nf(a)} × {1 − ${nf(q)}^{5}|1 − ${nf(q)}} ${egal(S)} ${EU(S)}`, {
            unit: '€',
            round: 2
          }),
          'Formule : premier terme × (1 − raison puissance 5), divisé par (1 − raison).'
        )
      ]
    };
  });
  ex('x_duree', 'Trouver une durée de placement', '⏱️', ['terminale'], () => {
    let c: any, t: any, k: any, n: any;
    do {
      c = pick([1000, 2000, 3000, 5000]);
      t = pick([2, 3, 4, 5]);
      k = pick([1.2, 1.3, 1.4, 1.5]);
      n = lg(k) / lg(1 + t / 100);
    } while (Math.abs(n - Math.round(n)) < 0.03);
    const q: any = 1 + t / 100,
      m: any = Math.ceil(n);
    return {
      intro: cz(`Un capital de ${nf(c)} € est placé à ${t} % par an, à intérêts composés. L'objectif est de dépasser ${nf(c * k)} €.`),
      parts: [
        H(Nq("Calculer le capital au bout d'un an.", c * q, `${nf(c)} × ${nf(q)} = ${nf(c * q)} €`, { unit: '€' }), 'Multiplier par 1 + le taux.'),
        H(
          Qq(
            'Quelle inéquation faut-il résoudre ?',
            `${nf(q)}^{_n} &gt; ${nf(k)}`,
            [`${nf(q)} × _n &gt; ${nf(k)}`, `${nf(q)}^{_n} &lt; ${nf(k)}`],
            `${nf(c)} × ${nf(q)}^{_n} &gt; ${nf(c * k)}, puis on divise par ${nf(c)}.`
          ),
          'Diviser les deux membres par le capital de départ.'
        ),
        H(
          Nq(`Calculer {log(${nf(k)})|log(${nf(q)})}. Arrondir au centième.`, r2(n), `{log(${nf(k)})|log(${nf(q)})} ≈ ${nf(r2(n))}`, { round: 2 }),
          'Diviser les deux logarithmes.'
        ),
        H(
          Nq("Au bout de combien d'années entières l'objectif est-il dépassé ?", m, `Le premier nombre entier supérieur à ${nf(r2(n))} est ${m}.`, {
            unit: 'ans'
          }),
          'Prendre le nombre entier juste au-dessus.'
        ),
        H(
          Nq(`Calculer le capital au bout de ${m} ans. Arrondir au centime.`, r2(c * q ** m), `${nf(c)} × ${nf(q)}^{${m}} ≈ ${EU(c * q ** m)}`, {
            unit: '€',
            round: 2
          }),
          "Vérifier que le résultat dépasse l'objectif."
        )
      ]
    };
  });
  ex('x_boite_pliee', 'Fabriquer la plus grande boîte', '📦', ['terminale'], () => {
    const c: any = pick([12, 18, 24, 30]),
      x: any = c / 6,
      V_: any = (v?: any) => 4 * v ** 3 - 4 * c * v * v + c * c * v;
    return {
      intro: cz(
        `Dans une plaque carrée de ${c} cm de côté, on découpe un carré de côté _x à chaque coin. On plie les bords pour obtenir une boîte sans couvercle. Son volume est V(_x) = 4_x^{3} − ${4 * c}_x^{2} + ${c * c}_x, pour _x entre 0 et ${c / 2}.`
      ),
      parts: [
        H(Nq('Calculer V(1).', V_(1), `4 − ${4 * c} + ${c * c} = ${V_(1)} cm³`, { unit: 'cm³' }), 'Remplacer x par 1.'),
        H(
          Mq(
            'Calculer la dérivée.',
            (f?: any) => row(`V′(_x) = ${f(12)}_x^{2} − ${f(8 * c)}_x + ${f(c * c)}`),
            `La dérivée de 4_x^{3} est 12_x^{2}. Celle de ${4 * c}_x^{2} est ${8 * c}_x.`
          ),
          'Dériver chaque terme.'
        ),
        H(
          Nq(
            `La dérivée s'annule pour deux valeurs : ${c / 2} et une autre. Leur produit est {${c * c}|12}. Trouver l'autre valeur.`,
            x,
            `{${c * c}|12} = ${nf((c * c) / 12)}<br>{${nf((c * c) / 12)}|${c / 2}} = ${x}`
          ),
          'Diviser le produit par la racine connue.'
        ),
        H(
          Qq(
            `Comment varie le volume entre 0 et ${c / 2} ?`,
            'Il augmente, puis il diminue.',
            ['Il diminue, puis il augmente.', 'Il augmente toujours.'],
            `V′(_x) est positif avant ${x}, puis négatif.`
          ),
          "La dérivée est positive à l'extérieur des racines."
        ),
        H(Nq('Calculer le volume maximal.', V_(x), `V(${x}) = ${V_(x)} cm³`, { unit: 'cm³' }), "Calculer l'image de la valeur trouvée.")
      ]
    };
  });
  ex('x_controle_qualite', 'Contrôler deux machines', '🏭', ['terminale'], () => {
    const a: any = pick([0.6, 0.7, 0.8]),
      b: any = pick([0.02, 0.05]),
      c: any = pick([0.04, 0.1]),
      T: any = rnd(a * b + (1 - a) * c, 4),
      v: any = rnd((a * b) / T, 2);
    return {
      intro: cz(
        `La machine 1 fabrique ${nf(a * 100)} % des pièces d'un atelier. Parmi elles, ${nf(b * 100)} % ont un défaut. La machine 2 fabrique les autres pièces, dont ${nf(c * 100)} % ont un défaut. A : « la pièce vient de la machine 1 », B : « la pièce a un défaut ».`
      ),
      fig: arbreFig(a, b, c),
      parts: [
        H(Nq('Calculer P(A ∩ B).', rnd(a * b, 4), `${nf(a)} × ${nf(b)} = ${nf(a * b, 4)}`), 'Multiplier le long du chemin.'),
        H(Nq('Calculer P(A\u0305 ∩ B).', rnd((1 - a) * c, 4), `${nf(1 - a)} × ${nf(c)} = ${nf((1 - a) * c, 4)}`), "Suivre l'autre chemin qui mène à B."),
        H(Nq('Calculer P(B).', T, `${nf(a * b, 4)} + ${nf((1 - a) * c, 4)} = ${nf(T)}`), 'Additionner les deux chemins.'),
        H(
          Qq('Les événements A et B sont-ils indépendants ?', 'Non', ['Oui'], `P<sub>A</sub>(B) = ${nf(b)} est différent de P(B) = ${nf(T)}.`),
          'Comparer la probabilité de B avec et sans condition.'
        ),
        H(
          Nq(
            "Une pièce a un défaut. Quelle est la probabilité qu'elle vienne de la machine 1 ? Arrondir au centième.",
            v,
            `{${nf(a * b, 4)}|${nf(T)}} ${egal((a * b) / T)} ${nf(v)}`,
            { round: 2 }
          ),
          'Diviser P(A ∩ B) par P(B).'
        )
      ]
    };
  });
  ex('x_credit', 'Financer un scooter', '🛵', ['terminale'], () => {
    const C_: any = pick([2400, 3600, 4800, 6000]),
      t: any = pick([3, 4, 5]),
      n: any = 4,
      A: any = C_ / n,
      I: any = PTSn(n, (k?: any) => ((C_ - k * A) * t) / 100),
      S: any = I.reduce((a?: any, b?: any) => a + b);
    return {
      intro: cz(`Pour acheter un scooter, on emprunte ${nf(C_)} € à ${t} % par an. L'emprunt est remboursé en 4 ans par amortissement constant.`),
      parts: [
        H(Nq("Calculer l'amortissement annuel.", A, `{${nf(C_)}|4} = ${nf(A)} €`, { unit: '€' }), 'Partager le capital en 4 parts égales.'),
        H(
          Mq(
            'Compléter les deux premières lignes du tableau.',
            (f?: any) =>
              tab([
                ['année', 'capital dû', 'intérêts', 'annuité'],
                [1, nf(C_), f(I[0]), f(rnd(A + I[0], 2))],
                [2, f(C_ - A), f(I[1]), f(rnd(A + I[1], 2))]
              ]),
            `${nf(C_)} × ${nf(t / 100)} = ${nf(I[0])}<br>${nf(C_)} − ${nf(A)} = ${nf(C_ - A)}<br>${nf(C_ - A)} × ${nf(t / 100)} = ${nf(I[1])}`
          ),
          'Les intérêts portent sur le capital restant dû.'
        ),
        H(
          Nq('Calculer le total des intérêts sur 4 ans.', rnd(S, 2), `${I.map((v?: any) => nf(v)).join(' + ')} = ${nf(S)} €`, { unit: '€' }),
          'Calculer les intérêts de chaque année, puis les additionner.'
        ),
        H(Nq('Quelle somme totale est remboursée ?', rnd(C_ + S, 2), `${nf(C_)} + ${nf(S)} = ${nf(C_ + S)} €`, { unit: '€' }), "Capital + coût de l'emprunt")
      ]
    };
  });
  ex('x_taux_moyen', 'Suivre un prix sur plusieurs années', '📈', ['terminale'], () => {
    const a: any = R(3, 9),
      b: any = R(2, 8),
      c: any = R(1, 6),
      p: any = pick([200, 400, 500]),
      G: any = (1 + a / 100) * (1 + b / 100) * (1 + c / 100),
      m: any = (Math.cbrt(G) - 1) * 100;
    return {
      intro: cz(`Le prix d'un abonnement annuel est de ${p} €. Il augmente de ${a} % la première année, de ${b} % la deuxième et de ${c} % la troisième.`),
      parts: [
        H(
          Nq(
            'Calculer le coefficient multiplicateur global. Arrondir au dix-millième.',
            rnd(G, 4),
            `${nf(1 + a / 100)} × ${nf(1 + b / 100)} × ${nf(1 + c / 100)} ${egal(G, 4)} ${nf(rnd(G, 4), 4)}`,
            { round: 4 }
          ),
          'Multiplier les trois coefficients.'
        ),
        H(
          Nq(
            'Calculer le prix après trois ans. Arrondir au centime.',
            r2(p * G),
            `${p} × ${nf(1 + a / 100)} × ${nf(1 + b / 100)} × ${nf(1 + c / 100)} ${egal(p * G)} ${EU(p * G)}`,
            { unit: '€', round: 2 }
          ),
          'Utiliser les trois coefficients.'
        ),
        H(
          Qq(
            'Quel calcul donne 1 + le taux annuel moyen ?',
            '(coefficient global)<sup>{1|3}</sup>',
            ['{coefficient global|3}', '(coefficient global)^{3}'],
            "Il y a trois périodes : l'exposant est {1|3}."
          ),
          'Le même coefficient est utilisé trois fois.'
        ),
        H(
          Nq(
            'Calculer le taux annuel moyen, en %. Arrondir au centième.',
            r2(m),
            `${nf(rnd(G, 4), 4)}<sup>{1|3}</sup> ≈ ${nf(rnd(Math.cbrt(G), 4), 4)}<br>Taux moyen : environ ${nf(r2(m))} %`,
            { unit: '%', round: 2 }
          ),
          'Enlever 1, puis multiplier par 100.'
        )
      ]
    };
  });
  ex('x_refroidir', 'Prévoir un refroidissement', '☕', ['terminale'], () => {
    const a: any = pick([60, 64, 70]),
      q: any = pick([0.9, 0.92, 0.95]),
      x: any = 10,
      y: any = a * q ** x,
      k: any = a / 4,
      n: any = lg(0.25) / lg(q);
    return {
      intro: cz(
        `On mesure l'écart entre la température d'une boisson et celle de la pièce. Le nuage est ajusté par _y = ${a} × ${nf(q)}^{_x}, où _x est le temps en minutes et _y l'écart en °C. L'ajustement donne R^{2} = 0,996. La droite donne R^{2} = 0,91.`
      ),
      parts: [
        H(
          Qq('Quel ajustement est le meilleur ?', "l'ajustement exponentiel", ["l'ajustement affine"], '0,996 est plus proche de 1 que 0,91.'),
          'Comparer les deux valeurs de R².'
        ),
        H(
          Nq("Quel est l'écart de température au départ ?", a, `Pour _x = 0 : ${a} × ${nf(q)}^{0} = ${a} × 1 = ${a} °C`, { unit: '°C' }),
          'Un nombre à la puissance 0 est égal à 1.'
        ),
        H(
          Nq("Estimer l'écart au bout de 10 minutes. Arrondir au dixième.", rnd(y, 1), `${a} × ${nf(q)}^{10} ≈ ${nf(rnd(y, 1))} °C`, { unit: '°C', round: 1 }),
          'Remplacer x par 10.'
        ),
        H(
          Nq(
            `Au bout de combien de minutes l'écart est-il de ${nf(k)} °C ? Arrondir au dixième.`,
            rnd(n, 1),
            `${nf(q)}^{_x} = {${nf(k)}|${a}} = 0,25<br>_x = {log(0,25)|log(${nf(q)})} ≈ ${nf(rnd(n, 1))} min`,
            { unit: 'min', round: 1 }
          ),
          'Isoler la puissance, puis utiliser le logarithme.'
        )
      ]
    };
  });
  ex('x_drone3d', 'Piloter un drone', '🛸', ['terminale'], () => {
    const [a, b, c, n]: any = pick(T3),
      k: any = 10,
      A: any = PTSn(3, () => R(0, 5) * 10),
      B: any = [A[0] + k * a, A[1] + k * b, A[2] + k * c];
    return {
      intro: cz(`Un drone va en ligne droite du point A${c3(...A)} au point B${c3(...B)}. L'unité est le mètre.`),
      parts: [
        H(
          Mq(
            'Calculer les coordonnées du vecteur AB.',
            (f?: any) => row(`(${f(k * a)} ; ${f(k * b)} ; ${f(k * c)})`),
            B.map((x?: any, i?: any) => `${x} − ${A[i]} = ${x - A[i]}`).join('<br>')
          ),
          'Arrivée − départ'
        ),
        H(
          Nq('Calculer la distance AB.', k * n, `√(${nf((k * a) ** 2)} + ${nf((k * b) ** 2)} + ${nf((k * c) ** 2)}) = √${nf((k * n) ** 2)} = ${k * n} m`, {
            unit: 'm'
          }),
          'Racine carrée de la somme des carrés.'
        ),
        H(Nq(`Le drone vole à ${n} m/s. Combien de secondes dure le trajet ?`, k, `{${k * n}|${n}} = ${k} s`, { unit: 's' }), 'Distance divisée par vitesse.'),
        H(
          Mq(
            'Il continue dans la même direction et parcourt encore la moitié du vecteur AB. Donner sa position finale.',
            (f?: any) => row(`(${B.map((x?: any, i?: any) => f(x + (x - A[i]) / 2)).join(' ; ')})`),
            B.map((x?: any, i?: any) => `${x} + ${(x - A[i]) / 2} = ${x + (x - A[i]) / 2}`).join('<br>')
          ),
          'Ajouter à B la moitié des coordonnées du vecteur AB.'
        )
      ]
    };
  });
  ex('x_tension', 'Étudier une tension alternative', '🔌', ['terminale'], () => {
    const a: any = R(2, 12) * 2;
    return {
      intro: cz(`Une tension est donnée par _u(_t) = ${a} × sin(ω_t + {π|6}), en volts. L'angle _x = ω_t + {π|6} augmente avec le temps.`),
      parts: [
        H(
          Nq('Quelle est la valeur maximale de la tension ?', a, 'Le sinus vaut au plus 1.', { unit: 'V' }),
          'Chercher la plus grande valeur possible du sinus.'
        ),
        H(Nq("Calculer la tension à l'instant _t = 0.", a / 2, `sin({π|6}) = 0,5<br>${a} × 0,5 = ${a / 2} V`, { unit: 'V' }), 'Remplacer t par 0.'),
        H(
          Mq('Décrire le vecteur de Fresnel.', (f?: any) => row(`longueur : ${f(a)}`, `angle : ${f(30)}°`), '{π|6} radians correspondent à 30°.'),
          "Convertir la phase à l'origine en degrés."
        ),
        H(
          Mq(
            `La tension vaut ${a / 2} V pour deux angles _x entre 0° et 180°. Les donner.`,
            (f?: any) => row(`${f(30)}° et ${f(150)}°`),
            'sin(_x) = 0,5<br>180 − 30 = 150'
          ),
          'Résoudre sin(x) = 0,5.'
        )
      ]
    };
  });
  Object.assign(PB, {
    l_qsomme: 'x_epargne_reg',
    l_expineq: 'x_duree',
    l_degre3: 'x_boite_pliee',
    l_indep: 'x_controle_qualite',
    l_emprunt: 'x_credit',
    l_taux: 'x_taux_moyen',
    l_modele: 'x_refroidir',
    l_espace: 'x_drone3d',
    l_eqtrig: 'x_tension'
  });
  Object.entries({
    x_epargne_reg: 2,
    x_duree: 3,
    x_boite_pliee: 3,
    x_controle_qualite: 2,
    x_credit: 2,
    x_taux_moyen: 2,
    x_refroidir: 3,
    x_drone3d: 2,
    x_tension: 2
  }).forEach(([k, v]: any) => {
    EX[k].dif = v;
  });
})(nf);
