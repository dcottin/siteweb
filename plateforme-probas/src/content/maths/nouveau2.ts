/* Contenu migré depuis Maths en série (src/nouveau2.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { V, R, pick, rnd, qcm, nf, num, PRENOMS, FR, P } from './content';
import { tab, repere, vf, M, row, some, match, order } from './figures';
import { F, pr, nz } from './brevet';
import { NF_ } from './nouveau';
import { NO } from './pas1';
import { plain } from './texte';
import { NIV } from './niveaux';
import { PB } from './problemes';
import { ex, H, EX } from './exos';
/* ===== Notions de départ : comparer des décimaux (6e), suite, fonction, nombre dérivé ===== */
(() => {
  const s: any = (l?: any, q?: any, a?: any, h?: any) => ({ l, q, a, h }),
    x: any = V('x'),
    f_: any = V('f'),
    n_: any = V('n'),
    U_: any = (k?: any) => `${V('u')}<sub>${k}</sub>`,
    FP: any = f_ + '′';
  const liste: any = () => {
    let u: any;
    do {
      u = [R(3, 30)];
      while (u.length < 6) u.push(u[u.length - 1] + pick([-3, -2, 1, 2, 4, 5, 7, 9]));
    } while (u.some((v?: any) => v < 1) || new Set(u).size < 6 || u.some((v?: any, k?: any) => v === k + 1));
    return u;
  };
  const tabU: any = (u?: any, f?: any) =>
    tab([
      ['rang ' + n_, ...u.map((_?: any, k?: any) => String(k + 1))],
      ['terme ' + U_(n_), ...u.map((v?: any, k?: any) => (f ? f(v, k) : String(v)))]
    ]);
  const CTX: any = [
    ['le nombre de livres prêtés pendant la semaine', 'livres', 'semaine'],
    ['le nombre de messages reçus pendant la journée', 'messages', 'journée'],
    ['le nombre de points marqués pendant le match', 'points', 'match'],
    ["le nombre de visiteurs d'un musée pendant l'heure", 'visiteurs', 'heure']
  ];
  const nuageU: any = (u?: any) => repere({ x0: 0, x1: 7, y0: 0, y1: 10, u: 21, xn: 'n', yn: 'uₙ', pts: u.map((v?: any, k?: any) => [k + 1, v, '']) });
  /* ---------- comparer des décimaux ---------- */
  const B: any = F.b_compdec;
  NF_('n_compdec', '11112222333', [
    (l?: any) => {
      const e: any = R(1, 20),
        a: any = R(1, 9),
        b: any = R(1, 9),
        X: any = rnd(e + a / 10, 1),
        y: any = rnd(e + b / 100, 2);
      return qcm('Choisir la comparaison juste.', `${nf(X)} &gt; ${nf(y)}`, [`${nf(X)} &lt; ${nf(y)}`, `${nf(X)} = ${nf(y)}`], `${nf(X, 2)} &gt; ${nf(y, 2)}`);
    },
    (l?: any) => {
      const N: any = [R(1, 98), R(1, 9), R(1, 9), R(1, 9)],
        k: any = R(1, 3),
        v: any = rnd(N[0] + N[1] / 10 + N[2] / 100 + N[3] / 1000, 3);
      return num(
        `Quel est le chiffre des ${['', 'dixièmes', 'centièmes', 'millièmes'][k]} du nombre ${nf(v)} ?`,
        N[k],
        `Après la virgule : ${N[1]} dixièmes, ${N[2]} centièmes, ${N[3]} millièmes`.replace(/\b1 (\S+)s\b/g, '1 $1')
      );
    },
    B[2],
    (l?: any) => {
      const e: any = R(1, 30),
        a: any = R(1, 9),
        v: any = alea() < 0.5;
      return vf(
        `Vrai ou faux ? ${nf(rnd(e + a / 10, 1))} = ${v ? `${e},${a}0` : `${e},0${a}`}`,
        v,
        v ? 'Un zéro ajouté à la fin de la partie décimale ne change pas le nombre.' : `${e},${a} contient ${a} dixièmes, ${e},0${a} contient ${a} centièmes.`
      );
    },
    B[0],
    B[4],
    (l?: any) => {
      const p: any = [0, 1, 2].map(() => {
        const e: any = R(1, 15),
          a: any = rnd(e + R(1, 9) / 10, 1);
        let b: any;
        do b = rnd(e + R(11, 98) / 100, 2);
        while (b === a);
        return [a, b];
      });
      return M(
        'Choisir le bon signe entre les deux nombres.',
        (f?: any) => row(...p.map(([a, b]: any) => `${nf(a)} ${f.s(a < b ? '<' : '>', ['<', '>'], 1)} ${nf(b)}`)),
        p.map(([a, b]: any) => `${nf(a, 2)} ${a < b ? '&lt;' : '&gt;'} ${nf(b, 2)}`).join('<br>')
      );
    },
    (l?: any) => {
      const e: any = R(1, 40),
        d: any = rnd(e + R(1, 9) / 10 + R(1, 9) / 100, 2);
      return M('Encadrer par deux nombres entiers qui se suivent.', (f?: any) => row(`${f(e)} &lt; ${nf(d)} &lt; ${f(e + 1)}`), `La partie entière est ${e}.`);
    },
    (l?: any) => {
      const p: any = some(PRENOMS, 3),
        t: any = some([5, 9, 12, 18, 21, 30, 36, 40, 47], 3).map((k?: any) => rnd(12 + k / 100, 2)),
        m: any = Math.min(...t),
        i: any = t.indexOf(m);
      return qcm(
        `Temps d'une course : ${p.map((q?: any, k?: any) => `${q}, ${nf(t[k])} s`).join(' ; ')}. Qui a gagné la course ?`,
        p[i],
        p.filter((_?: any, k?: any) => k !== i),
        `Le temps le plus court gagne : ${nf(m)} s`
      );
    },
    (l?: any) => {
      const e: any = R(1, 9),
        a: any = R(1, 8),
        q: any = pr();
      return qcm(
        `${q} affirme que ${e},${a}5 est plus grand que ${e},${a + 1}, car 2 chiffres font un plus grand nombre qu'un seul. Que faut-il répondre ?`,
        `C'est faux : ${e},${a + 1} = ${e},${a + 1}0, qui est plus grand.`,
        ["C'est juste.", "C'est faux : les deux nombres sont égaux."],
        `${e},${a + 1}0 &gt; ${e},${a}5`
      );
    },
    (l?: any) => {
      const e: any = R(2, 9),
        a: any = R(1, 8),
        z: any = R(1, 9);
      return num(
        `Quel nombre a pour partie entière ${e}, ${a} dixièmes et ${z} millièmes, sans aucun centième ?`,
        rnd(e + a / 10 + z / 1000, 3),
        `${e},${a}0${z}`
      );
    }
  ]);
  NO.n_compdec = {
    p: () => {
      const e: any = R(1, 12),
        a: any = R(3, 9),
        b: any = pick([...Array(80).keys()].map((k?: any) => k + 11).filter((v?: any) => v % 10 && v !== a * 10)),
        g: any = a * 10 > b;
      return [
        `Comparer ${e},${a} et ${e},${b}.`,
        [
          s(
            `Parties entières : [[${e}]] et [[${e}]]. Elles sont §`,
            'Comparer les parties entières.',
            ['égales', 'différentes'],
            'Lire les nombres avant la virgule.'
          ),
          s(`${e},${a} = ${e},${a}[[§]]`, 'Quel chiffre peut-on ajouter à la fin sans changer le nombre ?', 0, 'On veut autant de chiffres après la virgule.'),
          s(
            `[[${a}0]] centièmes et [[${b}]] centièmes : le plus grand est §`,
            'Quel est le plus grand nombre de centièmes ?',
            Math.max(a * 10, b),
            'On compare deux entiers.'
          ),
          s(
            `${e},${a} § ${e},${b}`,
            'Quel signe complète la comparaison ?',
            g ? ['&gt;', '&lt;'] : ['&lt;', '&gt;'],
            'La pointe du signe montre le plus petit.'
          )
        ]
      ];
    },
    v: ['4,5 est égal à 4,50.', '0,3 est plus grand que 0,25.', "Entre 1,2 et 1,3, il existe d'autres nombres décimaux."],
    f: [
      ['2,15 est plus grand que 2,7.', '2,15 &lt; 2,70'],
      ['3,4 et 3,04 sont égaux.', '4 dixièmes et 4 centièmes sont différents.'],
      ['Le nombre qui a le plus de chiffres est toujours le plus grand.', '1,234 &lt; 5']
    ],
    r: [
      ['partie entière', 'avant la virgule'],
      ['dixièmes', '1er chiffre après la virgule'],
      ['centièmes', '2e chiffre après la virgule'],
      ['millièmes', '3e chiffre après la virgule']
    ],
    o: ['Comparer les parties entières', 'Écrire autant de chiffres après la virgule', 'Comparer les parties décimales', 'Écrire le signe']
  };
  /* ---------- droite graduée sans nombre négatif (6e) ---------- */
  {
    const pos: any = (i?: any) => (l?: any) => {
        let q: any;
        for (let k: any = 0; k < 200; k++) {
          q = F.b_droite[i](l);
          if (!/−/.test(plain(String(q.q)) + (q.fig || '') + (q.expl || '').replace(/\d+ − \d+/g, ''))) return q;
        }
        return q;
      },
      ok: any = F.b_droite
        .map((_?: any, i?: any) => i)
        .filter((i?: any) => {
          for (let k: any = 0; k < 60; k++) if (!/−/.test(JSON.stringify(F.b_droite[i](1)).replace(/\d+ − \d+/g, ''))) return true;
          return false;
        });
    const nv: any = ok.map((i?: any) => NIV.b_droite[i]).join('');
    NF_('n_droite', nv, ok.map(pos));
    NO.n_droite = {
      ...NO.b_droite,
      p: () => {
        let z: any;
        do z = NO.b_droite.p();
        while (/−/.test(z[0]));
        return z;
      },
      v: [NO.b_droite.v[0], NO.b_droite.v[1], 'Deux graduations voisines sont toujours séparées par le même intervalle.'],
      f: [NO.b_droite.f[0], ['Sur une droite graduée, 2,1 est à droite de 2,8.', '2,1 &lt; 2,8 : il est à gauche.'], NO.b_droite.f[2]]
    };
    PB.n_droite = 'x_regle';
  }
  /* ---------- suite ---------- */
  NF_('n_suite', '1111122222333', [
    (l?: any) => {
      const u: any = liste(),
        k: any = R(2, 6);
      return num(
        `Voici les premiers termes d'une suite : ${u.join(' ; ')}. Quelle est la valeur de ${U_(k)} ?`,
        u[k - 1],
        `${U_(k)} est le terme de rang ${k} : le ${k}<sup>e</sup> nombre de la liste, ${u[k - 1]}.`
      );
    },
    (l?: any) => {
      const u: any = liste(),
        k: any = R(2, 6);
      return num(
        `Voici les premiers termes d'une suite : ${u.join(' ; ')}. Quel est le rang du terme ${u[k - 1]} ?`,
        k,
        `${u[k - 1]} est le ${k}<sup>e</sup> nombre de la liste.`
      );
    },
    (l?: any) => {
      const k: any = R(3, 12),
        v: any = R(20, 90);
      return qcm(
        `Dans l'écriture ${U_(k)} = ${v}, que représente le nombre ${k} ?`,
        'le rang',
        ['le terme', 'le premier terme'],
        `${k} est le rang et ${v} est le terme.`
      );
    },
    (l?: any) => {
      const u: any = liste(),
        t: any = some([2, 3, 4, 5], 2);
      return M(
        'Compléter le tableau avec les termes de la suite.',
        (f?: any) =>
          `<div class="lg">Liste : ${u.slice(0, 5).join(' ; ')}</div>` +
          tabU(u.slice(0, 5), (v?: any, k?: any) => (t.includes(k + 1) ? f(v, { w: 3 }) : String(v))),
        "On lit les nombres de la liste dans l'ordre."
      );
    },
    (l?: any) => {
      const k: any = R(3, 15);
      return qcm(
        `Quel terme vient juste après ${U_(k)} ?`,
        U_(k + 1),
        [U_(k - 1), `${U_(k)} + 1`],
        `Le rang augmente de 1 : après ${U_(k)} vient ${U_(k + 1)}.`
      );
    },
    (l?: any) => {
      const c: any = pick(CTX),
        k: any = R(2, 6),
        v: any = R(12, 95);
      return qcm(
        `${U_(n_)} est ${c[0]} numéro ${n_}. Que signifie l'égalité ${U_(k)} = ${v} ?`,
        `${v} ${c[1]} pendant ${c[2] === 'match' ? 'le' : c[2] === 'heure' ? "l'" : 'la'}${c[2] === 'heure' ? '' : ' '}${c[2]} ${k}`,
        [
          `${k} ${c[1]} pendant ${c[2] === 'match' ? 'le' : c[2] === 'heure' ? "l'" : 'la'}${c[2] === 'heure' ? '' : ' '}${c[2]} ${v}`,
          `${v} ${c[1]} en ${k} ${c[2]}s`
        ],
        `Le rang ${k} est le numéro, ${v} est la valeur.`
      );
    },
    (l?: any) => {
      const a: any = R(2, 5),
        b: any = R(1, 9),
        k: any = R(2, 9);
      return num(
        `Une suite est définie par ${U_(n_)} = ${a} × ${n_} + ${b}. Calculer ${U_(k)}.`,
        a * k + b,
        `On remplace ${n_} par ${k} : ${a} × ${k} + ${b} = ${a * k + b}`
      );
    },
    (l?: any) => {
      const a: any = R(2, 9),
        b: any = R(2, 7);
      return M(
        `Chaque terme est égal au précédent augmenté de ${b}. Le premier terme est ${a}. Compléter.`,
        (f?: any) => row(`${U_(1)} = ${f(a)}`, `${U_(2)} = ${f(a + b)}`, `${U_(3)} = ${f(a + 2 * b)}`),
        `${a} ; ${a} + ${b} = ${a + b} ; ${a + b} + ${b} = ${a + 2 * b}`
      );
    },
    (l?: any) => {
      const a: any = R(2, 6);
      return M(
        `Le premier terme est ${a}. Chaque terme est le double du précédent. Compléter.`,
        (f?: any) => row(`${U_(2)} = ${f(2 * a)}`, `${U_(3)} = ${f(4 * a)}`, `${U_(4)} = ${f(8 * a)}`),
        `${a} ; ${2 * a} ; ${4 * a} ; ${8 * a}`
      );
    },
    (l?: any) => {
      const u: any = [R(2, 9), R(1, 9), R(2, 9), R(1, 9), R(2, 9), R(1, 9)],
        k: any = R(2, 6);
      return num(
        `Le nuage de points représente une suite. Lire la valeur de ${U_(k)}.`,
        u[k - 1],
        `Au-dessus du rang ${k}, le point a pour ordonnée ${u[k - 1]}.`,
        { fig: nuageU(u).html }
      );
    },
    (l?: any) => {
      const b: any = R(1, 4),
        k: any = R(3, 8);
      return num(
        `Une suite est définie par ${U_(n_)} = ${n_}<sup>2</sup> + ${b}. Calculer ${U_(k)}.`,
        k * k + b,
        `${k}<sup>2</sup> + ${b} = ${k * k} + ${b} = ${k * k + b}`
      );
    },
    (l?: any) => {
      const a: any = R(3, 6),
        b: any = R(1, 9),
        k: any = R(6, 20);
      return num(
        `Une suite est définie par ${U_(n_)} = ${a} × ${n_} + ${b}. Quel est le rang du terme égal à ${a * k + b} ?`,
        k,
        `${a} × ${n_} + ${b} = ${a * k + b}<br>${a} × ${n_} = ${a * k}<br>${n_} = ${k}`
      );
    },
    (l?: any) => {
      const k: any = R(3, 6),
        m: any = R(1, 3),
        q: any = pr();
      return qcm(
        `Le motif numéro ${n_} a ${n_} rangées de ${n_} carreaux, plus ${m} ${m > 1 ? 'carreaux isolés' : 'carreau isolé'}. ${U_(n_)} est le nombre de carreaux du motif numéro ${n_}. ${q} affirme : « ${U_(k)} = ${2 * k + m}. » Que faut-il répondre ?`,
        `C'est faux : ${U_(k)} = ${k * k + m}.`,
        ["C'est juste.", `C'est faux : ${U_(k)} = ${k + m}.`],
        `${k} rangées de ${k} : ${k} × ${k} + ${m} = ${k * k + m}`
      );
    }
  ]);
  NO.n_suite = {
    p: () => {
      const u: any = liste().slice(0, 5),
        k: any = R(3, 5);
      return [
        `Une suite commence par ${u.join(' ; ')}. Lire ${U_(1)}, puis ${U_(k)}, et trouver le rang de ${u[1]}.`,
        [
          s(`${U_(1)} est le [[premier]] nombre de la liste : ${U_(1)} = §`, 'Quel est le premier terme ?', u[0], 'La numérotation commence à 1.'),
          s(`Dans ${U_(k)}, le nombre [[${k}]] est §`, "Comment s'appelle ce nombre ?", ['le rang', 'le terme'], 'Il donne la place dans la liste.'),
          s(`${U_(k)} = §`, `Quel est le nombre placé au rang ${k} ?`, u[k - 1], 'Compter les nombres de la liste à partir du premier.'),
          s(`[[${u[1]}]] = ${U_('§')}`, `Quel est le rang de ${u[1]} ?`, 2, 'Chercher sa place dans la liste.')
        ]
      ];
    },
    v: ['Le rang est toujours un nombre entier.', `${U_(1)} est le premier terme.`, "Deux termes d'une suite peuvent être égaux."],
    f: [
      [`${U_(5)} est toujours égal à 5.`, "5 est le rang. Le terme peut être n'importe quel nombre."],
      ['Dans une suite, les nombres sont toujours rangés du plus petit au plus grand.', "8 ; 3 ; 10 est aussi le début d'une suite."],
      [`${U_(4)} est le terme placé juste avant ${U_(3)}.`, `${U_(4)} est placé juste après ${U_(3)}.`]
    ],
    r: [
      ['terme', 'nombre de la liste'],
      ['rang', 'numéro dans la liste'],
      [U_(1), 'premier terme'],
      [U_(`${n_} + 1`), `terme placé juste après ${U_(n_)}`]
    ],
    o: ['Écrire la liste des termes', 'Numéroter à partir de 1', 'Chercher le rang demandé', 'Lire le terme à ce rang']
  };
  /* ---------- fonction ---------- */
  const FX: any = (v?: any) => `${f_}(${v})`;
  NF_('n_fonction', '11111222223333', [
    (l?: any) => {
      const a: any = R(2, 9),
        b: any = R(10, 40);
      return qcm(
        `${FX(a)} = ${b}. Quelle phrase est juste ?`,
        `${b} est l'image de ${a}.`,
        [`${a} est l'image de ${b}.`, `${b} est un antécédent de ${a}.`],
        `Le nombre de départ est ${a}, le résultat est ${b}.`
      );
    },
    (l?: any) => {
      const a: any = R(2, 9),
        b: any = R(10, 40);
      return M('Compléter avec la bonne écriture.', (f?: any) => row(`L'image de ${a} est ${b} :`, `${f_}(${f(a)}) = ${f(b)}`), `${FX(a)} = ${b}`);
    },
    (l?: any) => {
      const a: any = R(2, 9),
        b: any = R(10, 40);
      return qcm(
        `${FX(a)} = ${b}. Que représente ${a} ?`,
        `un antécédent de ${b}`,
        [`l'image de ${b}`, 'le nom de la fonction'],
        `${a} est le nombre de départ : c'est un antécédent de ${b}.`
      );
    },
    (l?: any) => {
      const m: any = R(2, 5),
        b: any = R(1, 9),
        k: any = R(2, 9);
      return num(`La fonction ${f_} multiplie par ${m}, puis ajoute ${b}. Calculer ${FX(k)}.`, m * k + b, `${m} × ${k} + ${b} = ${m * k + b}`);
    },
    (l?: any) => {
      const X: any = [0, 1, 2, 3, 4],
        y: any = some([1, 2, 3, 5, 6, 7, 8, 9], 5),
        k: any = R(1, 4);
      return num(
        `Le tableau donne des valeurs de la fonction ${f_}. Quelle est l'image de ${k} ?${tab([
          [x, ...X.map(String)],
          [FX(x), ...y.map(String)]
        ])}`,
        y[k],
        `Sous ${k}, on lit ${y[k]}.`
      );
    },
    (l?: any) => {
      const X: any = [5, 6, 7, 8, 9],
        y: any = some([1, 2, 3, 4, 10, 11, 12], 5),
        k: any = R(0, 4);
      return num(
        `Le tableau donne des valeurs de la fonction ${f_}. Donner un antécédent de ${y[k]}.${tab([
          [x, ...X.map(String)],
          [FX(x), ...y.map(String)]
        ])}`,
        X[k],
        `${FX(X[k])} = ${y[k]}`
      );
    },
    (l?: any) => {
      const m: any = R(2, 6),
        b: any = R(1, 9);
      return qcm(
        `La fonction ${f_} multiplie un nombre par ${m}, puis ajoute ${b}. Quelle est sa formule ?`,
        `${FX(x)} = ${m}${x} + ${b}`,
        [`${FX(x)} = ${b}${x} + ${m}`, `${FX(x)} = ${m}(${x} + ${b})`],
        `On multiplie ${x} par ${m}, puis on ajoute ${b}.`
      );
    },
    (l?: any) => {
      const a: any = R(1, 6),
        b: any = R(7, 12);
      return qcm(
        `${FX(a)} = ${b}. Quel point appartient à la courbe représentative de ${f_} ?`,
        `(${a} ; ${b})`,
        [`(${b} ; ${a})`, `(${a} ; 0)`],
        `Un point de la courbe a pour coordonnées (${x} ; ${FX(x)}).`
      );
    },
    (l?: any) => {
      const m: any = R(2, 5),
        t: any = R(2, 8),
        k: any = R(2, 6),
        g: any = pick(['le prix, en euros, de ' + x + ' heures de location', 'le prix, en euros, de ' + x + ' tickets avec la carte']);
      return M(
        `${FX(x)} est ${g}. ${FX(k)} = ${m * k + t}. Compléter.`,
        (f?: any) => row(`Pour ${f(k)} ${g.includes('heures') ? 'heures' : 'tickets'}, on paie ${f(m * k + t)} €.`),
        `${k} est la quantité, ${m * k + t} est le prix.`
      );
    },
    (l?: any) => {
      const y: any = some([2, 3, 5, 7, 8], 2),
        a: any = [y[0], y[1], y[0], y[1], y[0]];
      return num(
        `Combien d'antécédents de ${y[0]} peut-on lire dans ce tableau ?${tab([
          [x, '1', '2', '3', '4', '5'],
          [FX(x), ...a.map(String)]
        ])}`,
        3,
        `${FX(1)} = ${FX(3)} = ${FX(5)} = ${y[0]} : 1, 3 et 5 sont des antécédents.`
      );
    },
    (l?: any) => {
      const v: any = alea() < 0.5,
        a: any = R(2, 6),
        b: any = R(7, 9),
        c: any = R(1, 5);
      return vf(
        `Vrai ou faux ? ${v ? `Une fonction peut vérifier ${FX(a)} = ${b} et ${FX(b)} = ${b}.` : `Une fonction peut vérifier ${FX(a)} = ${b} et ${FX(a)} = ${c}.`}`,
        v,
        v ? 'Deux nombres différents peuvent avoir la même image.' : `Le nombre ${a} aurait deux images : c'est impossible.`
      );
    },
    (l?: any) => {
      const m: any = R(2, 6),
        b: any = R(1, 9),
        k: any = R(2, 9);
      return num(
        `La fonction ${f_} multiplie par ${m}, puis ajoute ${b}. Quel nombre a pour image ${m * k + b} ?`,
        k,
        `On remonte : ${m * k + b} − ${b} = ${m * k}, puis ${FR(m * k, m)} = ${k}`
      );
    },
    (l?: any) => {
      const c: any = R(3, 9);
      return M(
        `${FX(x)} est le périmètre d'un carré de côté ${x} cm. Compléter.`,
        (f?: any) => row(`${FX(x)} = ${f(4)}${x}`, `${FX(c)} = ${f(4 * c)}`),
        `Un carré a 4 côtés : ${FX(x)} = 4${x} et 4 × ${c} = ${4 * c}`
      );
    },
    (l?: any) => {
      const q: any = pr(),
        a: any = R(3, 9);
      return qcm(
        `${q} écrit : « ${f_}(${a}) = ${f_} × ${a}. » Que faut-il répondre ?`,
        `C'est faux : ${FX(a)} est l'image de ${a}.`,
        ["C'est juste.", `C'est faux : ${FX(a)} est un antécédent de ${a}.`],
        `${f_} est le nom de la fonction, pas un nombre.`
      );
    }
  ]);
  NO.n_fonction = {
    p: () => {
      const m: any = R(2, 5),
        b: any = R(1, 9),
        k: any = R(3, 8),
        z: any = m * k + b;
      return [
        `La fonction ${f_} multiplie un nombre par ${m}, puis ajoute ${b}. Écrire sa formule et calculer l'image de ${k}.`,
        [
          s(`On multiplie [[${x}]] par ${m} : §${x}`, `Quel nombre se place devant ${x} ?`, m, "C'est le premier calcul de la fonction."),
          s(`${FX(x)} = [[${m}${x}]] + §`, 'Quel nombre complète la formule ?', b, "C'est le second calcul de la fonction."),
          s(`${FX(`[[${k}]]`)} = ${m} × [[${k}]] + ${b} = §`, `Quelle est l'image de ${k} ?`, z, 'La multiplication est prioritaire.'),
          s(
            `[[${k}]] est § de [[${z}]]`,
            'Comment appelle-t-on le nombre de départ ?',
            ['un antécédent', "l'image", 'la variable'],
            "Le résultat s'appelle l'image."
          )
        ]
      ];
    },
    v: [
      'Un nombre a une seule image par une fonction.',
      'Deux nombres différents peuvent avoir la même image.',
      `${FX(2)} = 9 signifie que 9 est l'image de 2.`
    ],
    f: [
      ['Un nombre peut avoir deux images par la même fonction.', 'Une fonction donne un seul résultat pour chaque nombre.'],
      [`${FX(3)} signifie ${f_} × 3.`, `${FX(3)} se lit « ${f_} de 3 » : c'est l'image de 3.`],
      [`Si ${FX(4)} = 10, alors 10 est un antécédent de 4.`, '4 est un antécédent de 10.']
    ],
    r: [
      [f_, 'nom de la fonction'],
      [x, 'nombre de départ'],
      [FX(x), 'image'],
      ['courbe', `points de coordonnées (${x} ; ${FX(x)})`]
    ],
    o: ['Repérer le nombre de départ', "Appliquer les calculs de la fonction dans l'ordre", 'Écrire le résultat', `Conclure avec l'écriture ${FX(x)}`]
  };
  /* ---------- tangente et nombre dérivé ---------- */
  const tanFig: any = (a?: any, m?: any) =>
    repere({
      x0: -3,
      x1: 5,
      y0: -3,
      y1: 6,
      u: 21,
      xn: 'x',
      yn: 'y',
      pts: [[a[0], a[1], 'A']],
      lines: [
        {
          p: (() => {
            const g: any = (X?: any) => a[1] + m * (X - a[0]),
              p: any = [];
            for (let X: any = -3; X <= 5; X += 0.05) {
              const y: any = g(X);
              if (y >= -3 && y <= 6) p.push([rnd(X, 2), rnd(y, 3)]);
            }
            return [p[0], p[p.length - 1]];
          })()
        }
      ]
    }).html;
  NF_('n_tangente', '11111222223333', [
    (l?: any) => {
      const a: any = R(1, 6),
        m: any = nz(-6, 8);
      return num(
        `La tangente à la courbe de ${f_} au point d'abscisse ${a} a pour coefficient directeur ${nf(m)}. Combien vaut ${FP}(${a}) ?`,
        m,
        `${FP}(${a}) est le coefficient directeur de cette tangente : ${nf(m)}.`
      );
    },
    (l?: any) => {
      const a: any = R(1, 6),
        m: any = R(2, 9);
      return qcm(
        `${FP}(${a}) = ${m}. Que représente le nombre ${m} ?`,
        'le coefficient directeur de la tangente',
        ["l'image de " + a, "l'abscisse du point"],
        `${FP}(${a}) est la pente de la tangente au point d'abscisse ${a}.`
      );
    },
    (l?: any) => {
      const m: any = pick([0, R(1, 8), -R(1, 8)]),
        a: any = R(1, 5),
        t: any = { 1: 'elle monte', 0: 'elle est horizontale', '-1': 'elle descend' };
      return qcm(
        `${FP}(${a}) = ${nf(m)}. Comment est la tangente au point d'abscisse ${a} ?`,
        t[Math.sign(m)],
        Object.values(t).filter((z?: any) => z !== t[Math.sign(m)]),
        m ? `La pente est ${m > 0 ? 'positive' : 'négative'}.` : 'La pente est nulle.'
      );
    },
    (l?: any) => {
      const m: any = nz(-2, 3),
        a: any = [R(0, 2), R(0, 2)];
      return num(
        `La droite est la tangente à la courbe de ${f_} au point A. Lire sa pente.`,
        m,
        `Quand ${x} augmente de 1, la droite ${m > 0 ? 'monte' : 'descend'} de ${Math.abs(m)}.`,
        { fig: tanFig(a, m) }
      );
    },
    (l?: any) => {
      const a: any = R(1, 5),
        y: any = R(1, 9),
        m: any = nz(-5, 7);
      return m === y
        ? F.n_tangente[4](l)
        : match(
            "Associer chaque écriture à ce qu'elle représente.",
            [
              [`${FX(a)} = ${y}`, 'ordonnée du point de la courbe'],
              [`${FP}(${a}) = ${nf(m)}`, 'pente de la tangente'],
              [String(a), 'abscisse du point']
            ],
            `${FX(a)} donne la hauteur du point, ${FP}(${a}) la pente de la tangente.`
          );
    },
    (l?: any) => {
      const a: any = R(0, 4),
        k: any = R(1, 4),
        m: any = nz(-4, 5),
        y: any = R(0, 9);
      return num(
        `Une tangente passe par A(${a} ; ${y}) et B(${a + k} ; ${nf(y + m * k)}). Calculer son coefficient directeur.`,
        m,
        `${FR(`${nf(y + m * k)} − ${y}`, `${a + k} − ${a}`)} = ${FR(nf(m * k), k)} = ${nf(m)}`
      );
    },
    (l?: any) => {
      const m: any = nz(-2, 3),
        a: any = [R(0, 2), R(0, 2)];
      return M(
        `La droite est la tangente à la courbe de ${f_} au point A. Compléter.`,
        (f?: any) => row(`${f_}(${f(a[0])}) = ${f(a[1])}`, `${FP}(${a[0]}) = ${f(m)}`),
        `A a pour coordonnées (${a[0]} ; ${a[1]}). La pente de la droite est ${nf(m)}.`,
        { fig: tanFig(a, m) }
      );
    },
    (l?: any) => {
      const p: any = [
          [1, 'augmente'],
          [-1, 'diminue']
        ],
        [g, w]: any = pick(p),
        a: any = R(1, 6),
        m: any = g * R(1, 9);
      return qcm(
        `${FP}(${a}) = ${nf(m)}. Près de ${x} = ${a}, que fait ${FX(x)} quand ${x} augmente ?`,
        `${FX(x)} ${w}`,
        [`${FX(x)} ${g > 0 ? 'diminue' : 'augmente'}`, `${FX(x)} reste constant`],
        `La tangente ${g > 0 ? 'monte' : 'descend'}, et la courbe a la même direction.`
      );
    },
    (l?: any) => {
      const v: any = some([-4, -2, -1, 0, 1, 3, 5], 3);
      return order(
        'Ranger ces pentes, de la tangente qui descend le plus à celle qui monte le plus.',
        [...v].sort((a?: any, b?: any) => a - b).map((z?: any) => nf(z)),
        [...v]
          .sort((a?: any, b?: any) => a - b)
          .map((z?: any) => nf(z))
          .join(' &lt; ')
      );
    },
    (l?: any) => {
      const k: any = R(1, 5),
        v: any = alea() < 0.5;
      return vf(
        `Vrai ou faux ? ${v ? `Pour ${FX(x)} = ${x}<sup>2</sup>, la pente de la tangente change selon le point.` : `Pour ${FX(x)} = ${x}<sup>2</sup>, la pente de la tangente est la même en ${x} = ${k} et en ${x} = ${k + 1}.`}`,
        v,
        'La courbe monte de plus en plus vite : la pente change en chaque point.'
      );
    },
    (l?: any) => {
      const a: any = R(1, 4),
        y: any = R(1, 6),
        m: any = nz(-3, 4),
        k: any = R(1, 3);
      return num(
        `La tangente au point A(${a} ; ${y}) a pour coefficient directeur ${nf(m)}. Quelle est l'ordonnée du point de cette tangente d'abscisse ${a + k} ?`,
        y + m * k,
        `On avance de ${k} : ${y} + ${k} × ${P(m)} = ${nf(y + m * k)}`
      );
    },
    (l?: any) => {
      const v: any = R(6, 25),
        t: any = R(2, 9);
      return qcm(
        `${FX('t')} est la distance parcourue, en mètres, après t secondes. ${FP}(${t}) = ${v}. Que peut-on dire ?`,
        `À ${t} s, la vitesse est de ${v} m/s.`,
        [`À ${t} s, la distance est de ${v} m.`, `Le trajet dure ${v} s.`],
        'La pente de la courbe des distances est la vitesse à cet instant.'
      );
    },
    (l?: any) => {
      const q: any = pr(),
        a: any = R(2, 5),
        y: any = a * a,
        m: any = 2 * a;
      return a === 2
        ? F.n_tangente[12](l)
        : qcm(
            `Pour ${FX(x)} = ${x}<sup>2</sup>, la tangente au point (${a} ; ${y}) a pour pente ${m}. ${q} écrit ${FP}(${a}) = ${y}. Que faut-il répondre ?`,
            `C'est faux : ${FP}(${a}) = ${m}.`,
            ["C'est juste.", `C'est faux : ${FP}(${a}) = ${a}.`],
            `${y} est l'image de ${a}. Le nombre dérivé est la pente, ${m}.`
          );
    },
    (l?: any) => {
      const m: any = R(2, 5),
        k: any = R(2, 4),
        a: any = R(1, 3),
        y: any = R(1, 5);
      return num(
        `Une tangente passe par A(${a} ; ${y}) et ${FP}(${a}) = ${m}. De combien monte-t-elle quand ${x} augmente de ${k} ?`,
        m * k,
        `${k} × ${m} = ${m * k}`
      );
    }
  ]);
  NO.n_tangente = {
    p: () => {
      const a: any = R(1, 3),
        k: any = R(2, 3),
        m: any = nz(-3, 4),
        y: any = R(4, 9);
      return [
        `La tangente à la courbe de ${f_} au point d'abscisse ${a} passe par A(${a} ; ${y}) et B(${a + k} ; ${nf(y + m * k)}). Déterminer ${FP}(${a}).`,
        [
          s(
            `${FP}(${a}) est § de la tangente`,
            'Que faut-il calculer ?',
            ['le coefficient directeur', "l'ordonnée à l'origine", 'la longueur'],
            'Le nombre dérivé est une pente.'
          ),
          s(`Écart vertical : [[${nf(y + m * k)}]] − [[${y}]] = §`, "Quel est l'écart entre les ordonnées ?", m * k, 'Ordonnée de B − ordonnée de A'),
          s(`Écart horizontal : [[${a + k}]] − [[${a}]] = §`, "Quel est l'écart entre les abscisses ?", k, 'Abscisse de B − abscisse de A'),
          s(`${FP}(${a}) = ${FR(`[[${nf(m * k)}]]`, `[[${k}]]`)} = §`, 'Quelle est la pente ?', m, "On divise l'écart vertical par l'écart horizontal.")
        ]
      ];
    },
    v: [
      'Une tangente horizontale a une pente égale à 0.',
      'Le nombre dérivé peut être négatif.',
      `${FP}(2) est la pente de la tangente au point d'abscisse 2.`
    ],
    f: [
      [`${FP}(3) et ${FX(3)} désignent le même nombre.`, `${FX(3)} est l'image, ${FP}(3) est la pente de la tangente.`],
      ["La pente est la même en tous les points d'une parabole.", 'La pente change en chaque point.'],
      ['Quand la tangente descend, le nombre dérivé est positif.', 'Il est négatif.']
    ],
    r: [
      [`${FP}(a) &gt; 0`, 'la tangente monte'],
      [`${FP}(a) &lt; 0`, 'la tangente descend'],
      [`${FP}(a) = 0`, 'la tangente est horizontale'],
      [FX('a'), 'ordonnée du point']
    ],
    o: ['Repérer deux points de la tangente', "Calculer l'écart vertical", "Calculer l'écart horizontal", 'Diviser le premier écart par le second']
  };
  /* ---------- problèmes ---------- */
  ex('x_motifs', 'Décrire une suite de motifs', '🧱', ['premiere', 'terminale'], () => {
    const m: any = pick([2, 3, 4]),
      b: any = R(1, 5),
      k: any = pick([10, 15, 20]),
      t: any = m * (k + 5) + b;
    return {
      intro: `On construit une suite de motifs avec des carreaux. Le motif numéro ${n_} contient ${m} rangées de ${n_} carreaux, plus ${b} ${b > 1 ? 'carreaux isolés' : 'carreau isolé'}. ${U_(n_)} est le nombre de carreaux du motif numéro ${n_}.`,
      parts: [
        H(
          M(
            'Calculer les trois premiers termes.',
            (f?: any) => row(`${U_(1)} = ${f(m + b)}`, `${U_(2)} = ${f(2 * m + b)}`, `${U_(3)} = ${f(3 * m + b)}`),
            `${m} × 1 + ${b} = ${m + b}<br>${m} × 2 + ${b} = ${2 * m + b}<br>${m} × 3 + ${b} = ${3 * m + b}`
          ),
          'Multiplier le nombre de rangées par le numéro du motif, puis ajouter les carreaux isolés.'
        ),
        H(
          qcm(
            `Que représente le nombre 3 dans ${U_(3)} ?`,
            'le numéro du motif',
            ['le nombre de carreaux', 'le nombre de rangées'],
            '3 est le rang, donc le numéro du motif.'
          ),
          "Relire la définition de la suite dans l'énoncé."
        ),
        H(
          M(`Compléter l'expression de ${U_(n_)}.`, (f?: any) => row(`${U_(n_)} = ${f(m)} × ${n_} + ${f(b)}`), `${m} rangées de ${n_} carreaux, plus ${b}`),
          'Refaire le même calcul avec la lettre.'
        ),
        H(num(`Combien de carreaux contient le motif numéro ${k} ?`, m * k + b, `${m} × ${k} + ${b} = ${m * k + b}`), `Remplacer ${n_} par ${k}.`),
        H(
          num(`Un motif contient ${t} carreaux. Quel est son numéro ?`, k + 5, `${m} × ${n_} + ${b} = ${t}<br>${m} × ${n_} = ${t - b}<br>${n_} = ${k + 5}`),
          'Enlever les carreaux isolés, puis diviser.'
        )
      ]
    };
  });
  ex('x_location', 'Comprendre un tarif de location', '🛴', ['troisieme', 'seconde'], () => {
    const p: any = R(2, 5),
      b: any = R(3, 9),
      k: any = R(3, 6),
      z: any = R(7, 12);
    return {
      intro: `La location d'une trottinette coûte ${b} € de départ, puis ${p} € par heure. ${FX(x)} est le prix, en euros, de ${x} heures de location.`,
      parts: [
        H(num(`Calculer ${FX(k)}.`, p * k + b, `${p} × ${k} + ${b} = ${p * k + b}`), `${FX(k)} est le prix de ${k} heures.`),
        H(
          qcm(
            `Que représente ${k} dans ${FX(k)} = ${p * k + b} ?`,
            `la durée, en heures`,
            ['le prix, en euros', "le prix d'une heure"],
            "La variable est le nombre d'heures."
          ),
          "C'est le nombre de départ."
        ),
        H(
          M('Compléter la formule de la fonction.', (f?: any) => row(`${FX(x)} = ${f(p)}${x} + ${f(b)}`), `${p} € par heure et ${b} € de départ`),
          "Remplacer le nombre d'heures par la lettre."
        ),
        H(
          num(`Une personne paie ${p * z + b} €. Combien d'heures a duré la location ?`, z, `${p * z + b} − ${b} = ${p * z}<br>${FR(p * z, p)} = ${z}`, {
            unit: 'h'
          }),
          `C'est l'antécédent de ${p * z + b}. Enlever d'abord le prix de départ.`
        )
      ]
    };
  });
  ex('x_piste_ski', "Étudier la pente d'une piste", '⛷️', ['premiere'], () => {
    const k: any = pick([2, 4, 5]),
      a: any = R(1, 4),
      h: any = k * R(2, 5),
      d: any = 10 * k;
    return {
      intro: `Le profil d'une piste de ski est la courbe d'une fonction ${f_}. En un point A, une planche posée sur la neige suit la tangente à la courbe. Elle descend de ${h} m quand on avance de ${d} m à l'horizontale.`,
      parts: [
        H(
          qcm('Quel est le signe de la pente en A ?', 'négatif', ['positif', 'nul'], 'La planche descend : la pente est négative.'),
          'La tangente monte-t-elle ou descend-elle ?'
        ),
        H(
          num('Calculer la pente de la tangente en A.', rnd(-h / d, 2), `${FR(`−${h}`, d)} = −${nf(h / d)}`),
          "Diviser l'écart vertical, avec son signe, par l'écart horizontal."
        ),
        H(
          num('Écrire cette pente en pourcentage, sans le signe.', rnd((100 * h) / d, 2), `${nf(h / d)} = ${nf((100 * h) / d)} %`, { unit: '%' }),
          'Multiplier par 100.'
        ),
        H(
          num(`En bas de la piste, la neige est horizontale. Quel est le nombre dérivé en ce point ?`, 0, 'Une tangente horizontale a une pente égale à 0.'),
          'La tangente ne monte pas et ne descend pas.'
        )
      ]
    };
  });
  EX.x_motifs.dif = 2;
  EX.x_location.dif = 1;
  EX.x_piste_ski.dif = 2;
  Object.assign(PB, { n_suite: 'x_motifs', n_fonction: 'x_location', n_tangente: 'x_piste_ski', n_compdec: 'x_regle' });
})();
