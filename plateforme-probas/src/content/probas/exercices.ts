/* Contenu migré depuis Maths en série (src/probas_ex.js) par scripts/migrer-sources.mjs. Textes pédagogiques inchangés. */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { R, alea, nf, rnd, X, N, C, Y, br, SEQX, fmtMi, pick, shuffle } from '../runtime';
import { v4, barS, croise, arbP, arbD, oN } from './outils';
export function chargerExercices(): void {
  /* =================== PROBABILITÉS : acquis et petits exercices à plusieurs questions =================== */
  /* acq(série, acquis, acquis de chaque question (−1 : question retirée), petits exercices par niveau) */
  const acq = (id?: any, ac?: any, ai?: any, mi?: any) => Object.assign(SEQX[id], { ac, ai, mi: fmtMi(mi) });
  {
    const q_ = (f?: any, a?: any, b?: any) => `{${f(a)}|${f(b)}}`,
      dn = (t?: any) => `<div class="don">${t}</div>`,
      ou = (f?: any, b?: any, o?: any) => oN(f, b, o),
      seq_ = (n?: any, g?: any) => Array.from({ length: n }, (_?: any, k?: any) => k + 1).filter(g),
      S1 = (x?: any, m?: any) => (x > 1 ? m + 's' : m);
    const sommes = (n?: any) =>
      croise(
        seq_(n, () => true),
        seq_(n, () => true).map((a?: any) => [a, ...seq_(n, () => true).map((b?: any) => a + b)]),
        '+'
      );
    /* = si la valeur au centième est exacte, ≈ sinon */
    const env = (v?: any) => (Math.abs(v - rnd(v, 2)) < 1e-9 ? '=' : '≈');
    const arb4 = (a?: any, b?: any, c?: any, o: any = {}) =>
      arbP(
        ['A', barS('A')],
        o.q1 ? ['?', '?'] : [nf(a), nf(v4(1 - a))],
        ['B', barS('B'), 'B', barS('B')],
        o.q2 ? ['?', '?', '?', '?'] : [nf(b), nf(v4(1 - b)), nf(c), nf(v4(1 - c))],
        o
      );

    /* ---------- Seconde ---------- */
    acq(
      'sq2a',
      ['Reconnaître une issue ou un événement', 'Calculer une probabilité', "Utiliser l'événement contraire"],
      [0, 1, 1, 2, 0, 1, 1, 1, 2, 0, 1, 1, 2, 1, 1],
      {
        1: [
          [
            0,
            () => {
              const n = pick([8, 10, 12]),
                k = R(3, 5),
                A = seq_(n, (z?: any) => z % 2 === 0),
                B_ = seq_(n, (z?: any) => z <= k);
              return {
                i: `On tire au hasard un jeton dans un sac. Les jetons sont numérotés de 1 à ${n} et ont tous la même taille.<br>A : « obtenir un nombre pair »<br>B : « obtenir un nombre inférieur ou égal à ${k} »`,
                q: [
                  X(
                    "Décrire l'expérience.",
                    (f?: any) => [`Nombre d'issues : ${f(n)}`, `La plus petite issue est ${f(1)} et la plus grande est ${f(n)}.`],
                    `Chaque numéro de 1 à ${n} est une issue.`
                  ),
                  X(
                    'Compter les issues de chaque événement.',
                    (f?: any) => [`A est formé de ${f(A.length)} issues.`, `B est formé de ${f(k)} issues.`],
                    br(`A : ${A.join(' ; ')}`, `B : ${B_.join(' ; ')}`)
                  ),
                  X(
                    'Calculer les probabilités.',
                    (f?: any) => [`P(A) = ${q_(f, A.length, n)}`, `P(B) = ${q_(f, k, n)}`],
                    "On divise le nombre d'issues favorables par le nombre total d'issues."
                  ),
                  C(
                    'Lequel de ces événements est impossible ?',
                    `« Obtenir le nombre ${n + 1} »`,
                    [`« Obtenir le nombre ${n} »`, '« Obtenir un nombre impair »', `« Obtenir un nombre inférieur à ${n + 1} »`],
                    `Aucun jeton ne porte le numéro ${n + 1}.`
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const t = 20,
                a = R(4, 7),
                b = R(3, 6),
                c = t - a - b,
                [s, x, y, z] = pick([
                  ['Une corbeille contient 20 fruits', 'pommes', 'poires', 'oranges'],
                  ['Une boîte contient 20 stylos', 'bleus', 'noirs', 'rouges'],
                  ['Un tiroir contient 20 chaussettes', 'noires', 'blanches', 'grises']
                ]),
                un = s.includes('chaussettes') ? 'une chaussette' : s.includes('stylos') ? 'un stylo' : 'un fruit';
              return {
                i: `${s} : ${a} ${x}, ${b} ${y} et des ${z}. On prend ${un} au hasard.`,
                q: [
                  X(
                    "Trouver l'effectif manquant.",
                    (f?: any) => [
                      `Nombre ${/^o/.test(z) ? "d'" : 'de '}${s.includes('fruits') ? z : 'chaussettes stylos'.split(' ').find((m?: any) => s.includes(m)) + ' ' + z} : ${f(c)}`
                    ],
                    `20 − ${a} − ${b} = ${c}`
                  ),
                  X(
                    'Calculer la probabilité de chaque type, sous forme de fraction.',
                    (f?: any) => [
                      `P(« ${x.slice(0, -1)} ») = ${q_(f, a, t)}`,
                      `P(« ${y.slice(0, -1)} ») = ${q_(f, b, t)}`,
                      `P(« ${z.slice(0, -1)} ») = ${q_(f, c, t)}`
                    ],
                    'Le dénominateur est le nombre total : 20.'
                  ),
                  X(
                    'Écrire ces probabilités sous forme décimale.',
                    (f?: any) => [`{${a}|20} = ${f(a / t)}`, `{${b}|20} = ${f(b / t)}`, `{${c}|20} = ${f(c / t)}`],
                    'On divise le numérateur par 20.'
                  ),
                  X(
                    'Vérifier le résultat.',
                    (f?: any) => [`Somme des trois probabilités : ${f(1)}`],
                    'La somme des probabilités de toutes les issues est toujours égale à 1.'
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const n = pick([20, 25]),
                a = R(4, 9);
              return {
                i: `Une station de vélos en libre-service contient ${n} vélos. ${a} vélos sont électriques. Une personne prend un vélo au hasard. On note E : « le vélo est électrique ».`,
                q: [
                  N('Calculer P(E), sous forme décimale.', a / n, `{${a}|${n}} = ${nf(a / n)}`),
                  C(
                    'Que signifie ¬E ?',
                    "« Le vélo n'est pas électrique »",
                    ['« Le vélo est en panne »', "« Il n'y a plus de vélo »", '« Tous les vélos sont électriques »'],
                    "L'événement contraire se produit quand E ne se produit pas."
                  ),
                  X(
                    'Calculer P(¬E) avec la formule.',
                    (f?: any) => [`P(¬E) = 1 − ${f(a / n)} = ${f(1 - a / n)}`],
                    `1 − ${nf(a / n)} = ${nf(v4(1 - a / n))}`
                  ),
                  X(
                    'Vérifier en comptant les vélos.',
                    (f?: any) => [`Nombre de vélos non électriques : ${f(n - a)}`, `P(¬E) = ${q_(f, n - a, n)}`],
                    `${n} − ${a} = ${n - a} et {${n - a}|${n}} = ${nf(v4(1 - a / n))}`
                  )
                ]
              };
            }
          ]
        ],
        2: [
          [
            1,
            () => {
              const a = R(12, 20),
                b = R(8, 14),
                c = R(9, 15),
                d = 60 - a - b - c;
              return {
                i: `Une médiathèque prête 60 films. Le tableau donne leur répartition.${croise(
                  ['Comédie', 'Aventure'],
                  [
                    ['Moins de 2 heures', a, b],
                    ['2 heures ou plus', c, d]
                  ]
                )}On choisit un film au hasard.`,
                q: [
                  X(
                    'Calculer les totaux.',
                    (f?: any) => [`Nombre de comédies : ${f(a + c)}`, `Nombre de films de moins de 2 heures : ${f(a + b)}`],
                    br(`${a} + ${c} = ${a + c}`, `${a} + ${b} = ${a + b}`)
                  ),
                  X(
                    'Calculer la probabilité de choisir une comédie.',
                    (f?: any) => [`P = ${q_(f, a + c, 60)}`],
                    'On lit toute la colonne « Comédie ».'
                  ),
                  X(
                    'Calculer la probabilité de choisir une comédie de moins de 2 heures.',
                    (f?: any) => [`P = ${q_(f, a, 60)}`],
                    'Une seule case convient : celle du croisement.'
                  ),
                  X(
                    'Calculer la probabilité que le film ne soit pas une comédie.',
                    (f?: any) => [`P = ${q_(f, 60 - a - c, 60)}`],
                    `60 − ${a + c} = ${60 - a - c} films d'aventure`
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const n = pick([12, 20]),
                m3 = seq_(n, (z?: any) => z % 3 === 0),
                g = seq_(n, (z?: any) => z > n - 5),
                p2 = seq_(n, (z?: any) => z % 2 === 0);
              return {
                i: `Une roue de loterie a ${n} secteurs de même taille, numérotés de 1 à ${n}.<br>A : « obtenir un multiple de 3 »<br>B : « obtenir un nombre strictement supérieur à ${n - 5} »`,
                q: [
                  X(
                    'Calculer P(A).',
                    (f?: any) => [`Nombre d'issues favorables : ${f(m3.length)}`, `P(A) = ${q_(f, m3.length, n)}`],
                    `Multiples de 3 : ${m3.join(' ; ')}`
                  ),
                  X(
                    'Calculer P(B).',
                    (f?: any) => [`Nombre d'issues favorables : ${f(5)}`, `P(B) = ${q_(f, 5, n)}`],
                    `Issues favorables : ${g.join(' ; ')}`
                  ),
                  X(
                    'Calculer P(¬A).',
                    (f?: any) => [`P(¬A) = ${q_(f, n - m3.length, n)}`],
                    `${n} − ${m3.length} = ${n - m3.length} secteurs ne réalisent pas A.`
                  ),
                  X(
                    "Comparer A avec l'événement « obtenir un nombre pair ».",
                    (f?: any) => [
                      `Nombre de secteurs pairs : ${f(p2.length)}`,
                      `L'événement le plus probable est ${ou(f, '« nombre pair »', ['A', '« nombre pair »'])}.`
                    ],
                    `${p2.length} &gt; ${m3.length}`
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const a = R(15, 35),
                b = R(20, 40),
                n = 200;
              return {
                i: `Un magasin vérifie ${n} casques audio. ${a} casques ont une rayure et ${b} casques ont un défaut de son. Aucun casque n'a les deux défauts. On prend un casque au hasard.`,
                q: [
                  X(
                    'Calculer deux probabilités, sous forme décimale.',
                    (f?: any) => [`P(« rayure ») = ${f(a / n)}`, `P(« défaut de son ») = ${f(b / n)}`],
                    br(`{${a}|${n}} = ${nf(a / n)}`, `{${b}|${n}} = ${nf(b / n)}`)
                  ),
                  X(
                    'Compter les casques sans défaut.',
                    (f?: any) => [`Nombre de casques avec un défaut : ${f(a + b)}`, `Nombre de casques sans défaut : ${f(n - a - b)}`],
                    br(`${a} + ${b} = ${a + b}`, `${n} − ${a + b} = ${n - a - b}`)
                  ),
                  N(
                    'Calculer la probabilité que le casque soit sans défaut, sous forme décimale.',
                    v4((n - a - b) / n),
                    `{${n - a - b}|${n}} = ${nf(v4((n - a - b) / n))}`
                  ),
                  X(
                    "Vérifier avec l'événement contraire.",
                    (f?: any) => [`P(« au moins un défaut ») = ${f(v4((a + b) / n))}`, `1 − ${f(v4((a + b) / n))} = ${f(v4((n - a - b) / n))}`],
                    '« Sans défaut » est le contraire de « au moins un défaut ».'
                  )
                ]
              };
            }
          ]
        ],
        3: [
          [
            1,
            () => {
              const p = pick([0.2, 0.25, 0.3, 0.4]),
                t = pick([40, 60, 80]),
                v = v4(p * t),
                k = R(1, 3) * 2;
              return {
                i: `Un distributeur contient ${t} balles rebondissantes. La probabilité d'obtenir une balle verte est ${nf(p)}. Les autres balles sont jaunes ou bleues. Il y a ${k} balles jaunes de plus que de balles vertes.`,
                q: [
                  X(
                    'Trouver le nombre de balles vertes.',
                    (f?: any) => [`${f(p)} × ${f(t)} = ${f(v)}`],
                    `Le nombre de balles vertes est le produit de la probabilité par le nombre total.`
                  ),
                  X(
                    'Trouver le nombre de balles jaunes et de balles bleues.',
                    (f?: any) => [`Balles jaunes : ${f(v + k)}`, `Balles bleues : ${f(t - 2 * v - k)}`],
                    br(`${v} + ${k} = ${v + k}`, `${t} − ${v} − ${v + k} = ${t - 2 * v - k}`)
                  ),
                  X(
                    "Calculer la probabilité d'obtenir une balle qui n'est pas verte.",
                    (f?: any) => [`1 − ${f(p)} = ${f(v4(1 - p))}`],
                    "C'est l'événement contraire."
                  ),
                  X(
                    "Une personne achète la première balle : elle est verte. Une deuxième personne achète une balle. Calculer la probabilité qu'elle soit verte.",
                    (f?: any) => [`Balles vertes restantes : ${f(v - 1)}`, `Balles restantes : ${f(t - 1)}`, `P = ${q_(f, v - 1, t - 1)}`],
                    'Une balle verte est sortie : les deux nombres diminuent de 1.'
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const g1 = R(3, 6),
                n2 = 50,
                g2 = R(16, 20) - g1 + 1;
              return {
                i: `Deux jeux proposent des tickets à gratter.${dn(`Jeu 1 : ${g1} tickets gagnants sur 20<br>Jeu 2 : ${g2} tickets gagnants sur 50`)}On achète un ticket au hasard.`,
                q: [
                  X(
                    'Calculer la probabilité de gagner à chaque jeu.',
                    (f?: any) => [`Jeu 1 : ${f(g1 / 20)}`, `Jeu 2 : ${f(g2 / n2)}`],
                    br(`{${g1}|20} = ${nf(g1 / 20)}`, `{${g2}|50} = ${nf(g2 / 50)}`)
                  ),
                  X(
                    'Comparer les deux jeux.',
                    (f?: any) => [
                      `Le jeu ${ou(f, g1 / 20 > g2 / 50 ? '1' : g1 / 20 < g2 / 50 ? '2' : 'aucun', ['1', '2', 'aucun'])} donne plus de chances de gagner que l'autre.`
                    ],
                    g1 / 20 === g2 / 50
                      ? 'Les deux probabilités sont égales.'
                      : `${nf(Math.max(g1 / 20, g2 / 50))} &gt; ${nf(Math.min(g1 / 20, g2 / 50))}`
                  ),
                  X(
                    'Calculer la probabilité de perdre à chaque jeu.',
                    (f?: any) => [`Jeu 1 : ${f(v4(1 - g1 / 20))}`, `Jeu 2 : ${f(v4(1 - g2 / 50))}`],
                    'P(« perdre ») = 1 − P(« gagner »)'
                  ),
                  X(
                    "L'organisateur du jeu 2 veut une probabilité de gagner égale à 0,5, toujours avec 50 tickets.",
                    (f?: any) => [
                      `Nombre de tickets gagnants nécessaires : ${f(25)}`,
                      `Tickets gagnants à ajouter à la place de tickets perdants : ${f(25 - g2)}`
                    ],
                    br('0,5 × 50 = 25', `25 − ${g2} = ${25 - g2}`)
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const a = pick([0.15, 0.2, 0.25]),
                b = pick([0.3, 0.35, 0.4]),
                n = pick([200, 400]),
                c = v4(1 - a - b);
              return {
                i: `Un sondage étudie le petit-déjeuner des ${n} élèves d'un lycée. On choisit un élève au hasard. La probabilité qu'il ne mange rien est ${nf(a)}. La probabilité qu'il prenne seulement une boisson est ${nf(b)}. Les autres élèves prennent un petit-déjeuner complet.`,
                q: [
                  N("Calculer la probabilité que l'élève prenne un petit-déjeuner complet.", c, `1 − ${nf(a)} − ${nf(b)} = ${nf(c)}`),
                  X(
                    "Calculer le nombre d'élèves de chaque catégorie.",
                    (f?: any) => [`Rien : ${f(v4(a * n))}`, `Une boisson : ${f(v4(b * n))}`, `Petit-déjeuner complet : ${f(v4(c * n))}`],
                    br(`${nf(a)} × ${n} = ${nf(v4(a * n))}`, `${nf(b)} × ${n} = ${nf(v4(b * n))}`, `${nf(c)} × ${n} = ${nf(v4(c * n))}`)
                  ),
                  X(
                    "Calculer la probabilité que l'élève prenne quelque chose.",
                    (f?: any) => [`1 − ${f(a)} = ${f(v4(1 - a))}`],
                    '« Prendre quelque chose » est le contraire de « ne rien manger ».'
                  ),
                  C(
                    'Un élève affirme : « Il y a trois catégories, donc chaque probabilité est {1|3}. » Que faut-il lui répondre ?',
                    "Les catégories n'ont pas la même chance d'être obtenues",
                    ['Il a raison, car il y a trois catégories', 'La probabilité est toujours {1|2}', 'Il fallait multiplier par 3'],
                    'La règle « 1 sur 3 » est valable seulement quand les trois issues ont la même chance.'
                  )
                ]
              };
            }
          ]
        ]
      }
    );
    acq(
      'sq2b',
      ['Calculer et comparer des fréquences', 'Comprendre la fluctuation', 'Estimer ou prévoir'],
      [0, 2, 0, -1, 1, 2, 2, 1, 0, 1, 2, 1, 1, 1, 2],
      {
        1: [
          [
            0,
            () => {
              const L = shuffle([R(4, 7), R(8, 9), 10, R(11, 12), R(13, 16)]),
                M = Math.max(...L),
                m = Math.min(...L);
              return {
                i: `Cinq groupes lancent chacun 20 fois une pièce équilibrée et comptent les « pile ».${croise([1, 2, 3, 4, 5], [['« Pile »', ...L]], 'Groupe')}`,
                q: [
                  X(
                    'Calculer la fréquence de « pile » pour chaque groupe.',
                    (f?: any) => [croise([1, 2, 3, 4, 5], [['Fréquence', ...L.map((v?: any) => f(v / 20))]], 'Groupe')],
                    L.map((v?: any) => `{${v}|20} = ${nf(v / 20)}`).join('<br>')
                  ),
                  X(
                    "Calculer l'étendue des fréquences.",
                    (f?: any) => [`Plus grande fréquence : ${f(M / 20)}`, `Plus petite fréquence : ${f(m / 20)}`, `Étendue : ${f(v4((M - m) / 20))}`],
                    `${nf(M / 20)} − ${nf(m / 20)} = ${nf(v4((M - m) / 20))}`
                  ),
                  C(
                    "Pourquoi les groupes n'ont-ils pas tous le même résultat ?",
                    "À cause de la fluctuation d'échantillonnage",
                    [
                      'Parce que les pièces sont truquées',
                      'Parce que certains groupes ont mal compté',
                      'Parce que la probabilité change à chaque lancer'
                    ],
                    "La fréquence varie d'un échantillon à l'autre à cause du hasard."
                  ),
                  N("Donner la probabilité d'obtenir « pile », sous forme décimale.", 0.5, 'La pièce est équilibrée : {1|2} = 0,5')
                ]
              };
            }
          ],
          [
            2,
            () => {
              const n = 10,
                k = pick([1, 2, 3, 4]),
                p = k / 10,
                N_ = pick([50, 100, 200]);
              return {
                i: `Une roue a 10 secteurs de même taille. ${k === 1 ? 'Un secteur est gagnant' : k + ' secteurs sont gagnants'}. On la fait tourner ${N_} fois.`,
                q: [
                  N('Calculer la probabilité de gagner, sous forme décimale.', p, `{${k}|10} = ${nf(p)}`),
                  X(
                    'Prévoir le nombre moyen de victoires pour 10 tours.',
                    (f?: any) => [`${f(p)} × 10 = ${f(k)}`],
                    'On multiplie la probabilité par le nombre de tours.'
                  ),
                  X(
                    `Prévoir le nombre moyen de victoires pour ${N_} tours.`,
                    (f?: any) => [`${f(p)} × ${f(N_)} = ${f(v4(p * N_))}`],
                    `Le résultat réel sera proche de ${nf(v4(p * N_))}, mais pas forcément égal.`
                  ),
                  X(
                    `On obtient en réalité ${v4(p * N_) + 3} victoires. Calculer la fréquence observée.`,
                    (f?: any) => [`{${f(v4(p * N_) + 3)}|${f(N_)}} = ${f(v4((p * N_ + 3) / N_))}`],
                    `Cette fréquence est proche de ${nf(p)}.`
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const p = pick([0.3, 0.4, 0.6]),
                L = [p + pick([-0.2, 0.2]), p + pick([-0.06, 0.06]), p + pick([-0.01, 0.01])].map(v4);
              return {
                i: `Un programme simule une expérience. La probabilité de l'événement A est ${nf(p)}. Le tableau donne la fréquence de A.${croise(['10', '100', '10 000'], [['Fréquence', ...L.map((v?: any) => nf(v))]], "Nombre d'essais")}`,
                q: [
                  X(
                    "Calculer l'écart entre chaque fréquence et la probabilité.",
                    (f?: any) => [croise(['10', '100', '10 000'], [['Écart', ...L.map((v?: any) => f(v4(Math.abs(v - p))))]], "Nombre d'essais")],
                    L.map((v?: any) => `Entre ${nf(v)} et ${nf(p)} : ${nf(v4(Math.abs(v - p)))}`).join('<br>')
                  ),
                  X(
                    "Décrire l'évolution de l'écart.",
                    (f?: any) => [`Quand le nombre d'essais augmente, l'écart ${ou(f, 'diminue', ['augmente', 'diminue', 'reste le même'])}.`],
                    'La fréquence se rapproche de la probabilité.'
                  ),
                  C(
                    'Autour de quel nombre la fréquence se stabilise-t-elle ?',
                    nf(p),
                    [nf(v4(1 - p)), '0,5', '1'],
                    "La fréquence se stabilise autour de la probabilité de l'événement."
                  )
                ]
              };
            }
          ]
        ],
        2: [
          [
            2,
            () => {
              const n = pick([500, 1000]),
                a = R(30, 45) / 100,
                b = R(20, 30) / 100,
                A = v4(a * n),
                B_ = v4(b * n),
                c = v4(1 - a - b);
              return {
                i: `Un bouchon en plastique lancé en l'air peut retomber de trois façons : à l'endroit, à l'envers ou sur le côté. Sur ${nf(n)} lancers, il retombe ${A} fois à l'endroit et ${B_} fois sur le côté.`,
                q: [
                  X(
                    "Calculer le nombre de lancers où il retombe à l'envers.",
                    (f?: any) => [`${nf(n)} − ${A} − ${B_} = ${f(n - A - B_)}`],
                    'Les trois effectifs ont pour somme le nombre total de lancers.'
                  ),
                  X(
                    'Calculer les trois fréquences.',
                    (f?: any) => [`À l'endroit : ${f(a)}`, `Sur le côté : ${f(b)}`, `À l'envers : ${f(c)}`],
                    br(`{${A}|${nf(n)}} = ${nf(a)}`, `{${B_}|${nf(n)}} = ${nf(b)}`, `{${n - A - B_}|${nf(n)}} = ${nf(c)}`)
                  ),
                  X(
                    "Estimer la probabilité que le bouchon ne retombe pas à l'endroit.",
                    (f?: any) => [`1 − ${f(a)} = ${f(v4(1 - a))}`],
                    "On utilise la fréquence comme estimation, puis l'événement contraire."
                  ),
                  N(
                    "Prévoir le nombre de fois où il retombera à l'endroit, pour 2 000 lancers.",
                    v4(a * 2000),
                    `${nf(a)} × 2 000 = ${nf(v4(a * 2000))}`
                  ),
                  C(
                    'Pourquoi ne peut-on pas utiliser la valeur {1|3} pour chaque issue ?',
                    "Les trois issues n'ont pas la même chance",
                    ['Il y a trop de lancers', 'Le bouchon est truqué', 'La somme ne serait pas égale à 1'],
                    'Les fréquences observées sont très différentes de {1|3}.'
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const p = 0.4,
                a: any[] = [R(20, 28), R(48, 56)],
                b: any[] = [R(37, 39), R(41, 43)];
              return {
                i: `On étudie une expérience de probabilité 0,4. Deux séries d'échantillons ont été simulées.${dn(`Série A : les fréquences vont de ${nf(a[0] / 100)} à ${nf(a[1] / 100)}<br>Série B : les fréquences vont de ${nf(b[0] / 100)} à ${nf(b[1] / 100)}`)}Une série utilise des échantillons de taille 30, l'autre des échantillons de taille 3 000.`,
                q: [
                  X(
                    "Calculer l'étendue de chaque série.",
                    (f?: any) => [`Série A : ${f(v4((a[1] - a[0]) / 100))}`, `Série B : ${f(v4((b[1] - b[0]) / 100))}`],
                    br(
                      `${nf(a[1] / 100)} − ${nf(a[0] / 100)} = ${nf((a[1] - a[0]) / 100)}`,
                      `${nf(b[1] / 100)} − ${nf(b[0] / 100)} = ${nf((b[1] - b[0]) / 100)}`
                    )
                  ),
                  X(
                    'Retrouver la taille des échantillons.',
                    (f?: any) => [
                      `Série A : ${ou(f, 'taille 30', ['taille 30', 'taille 3 000'])}`,
                      `Série B : ${ou(f, 'taille 3 000', ['taille 30', 'taille 3 000'])}`
                    ],
                    'Les fréquences les plus dispersées viennent des plus petits échantillons.'
                  ),
                  X(
                    'Prévoir le nombre moyen de succès dans un échantillon de chaque taille.',
                    (f?: any) => [`Taille 30 : ${f(12)}`, `Taille 3 000 : ${f(1200)}`],
                    br('0,4 × 30 = 12', '0,4 × 3 000 = 1 200')
                  ),
                  C(
                    "Quelle série permet le mieux d'estimer la probabilité ?",
                    'La série B, car ses fréquences sont proches les unes des autres',
                    [
                      'La série A, car ses fréquences sont plus variées',
                      'La série A, car ses échantillons sont plus petits',
                      'Aucune, car les fréquences changent'
                    ],
                    'Un grand échantillon donne une fréquence plus proche de la probabilité.'
                  )
                ]
              };
            }
          ],
          [
            0,
            () => {
              const A = R(12, 18),
                B_ = R(50, 70);
              return {
                i: `Deux ateliers fabriquent des lampes. L'atelier 1 trouve ${A} lampes défectueuses sur 250. L'atelier 2 trouve ${B_} lampes défectueuses sur 1 000.`,
                q: [
                  X(
                    'Calculer la fréquence de lampes défectueuses dans chaque atelier.',
                    (f?: any) => [`Atelier 1 : ${f(A / 250)}`, `Atelier 2 : ${f(B_ / 1000)}`],
                    br(`{${A}|250} = ${nf(A / 250)}`, `{${B_}|1000} = ${nf(B_ / 1000)}`)
                  ),
                  X(
                    'Écrire ces fréquences en pourcentage.',
                    (f?: any) => [`Atelier 1 : ${f(v4(A / 2.5))} %`, `Atelier 2 : ${f(v4(B_ / 10))} %`],
                    'On multiplie la fréquence par 100.'
                  ),
                  X(
                    'Calculer la fréquence pour les deux ateliers réunis.',
                    (f?: any) => [`Lampes défectueuses : ${f(A + B_)}`, `Lampes contrôlées : ${f(1250)}`, `Fréquence : ${f(v4((A + B_) / 1250))}`],
                    `{${A + B_}|1250} = ${nf(v4((A + B_) / 1250))}`
                  ),
                  C(
                    "Quelle fréquence estime le mieux la probabilité qu'une lampe soit défectueuse, tous ateliers réunis ?",
                    'Celle des deux ateliers réunis',
                    ["Celle de l'atelier 1", 'La plus petite des deux', 'La plus grande des deux'],
                    "C'est celle du plus grand échantillon, qui représente les deux ateliers."
                  )
                ]
              };
            }
          ]
        ],
        3: [
          [
            2,
            () => {
              const p = R(2, 6),
                n = 20,
                q = (p / 20) * 2,
                N_ = 2000,
                k = v4(q * N_) + pick([-1, 1]) * R(4, 15);
              return {
                i: `Un bocal opaque contient 20 billes, rouges ou blanches. On tire une bille, on note sa couleur, puis on la remet. On recommence 2 000 fois et on obtient ${k} billes rouges.`,
                q: [
                  X(
                    "Calculer la fréquence, puis l'arrondir au dixième.",
                    (f?: any) => [`{${f(k)}|2000} = ${f(k / N_)}`, `Arrondi au dixième : ${f(p / 10)}`],
                    `${nf(k / N_)} est proche de ${nf(p / 10)}.`
                  ),
                  X(
                    'Estimer le contenu du bocal.',
                    (f?: any) => [`Billes rouges : ${f(p / 10)} × 20 = ${f(2 * p)}`, `Billes blanches : ${f(20 - 2 * p)}`],
                    `20 − ${2 * p} = ${20 - 2 * p}`
                  ),
                  C(
                    'Pourquoi fallait-il remettre la bille après chaque tirage ?',
                    'Pour que la probabilité reste la même à chaque tirage',
                    ['Pour obtenir plus de billes rouges', 'Pour finir plus vite', 'Pour ne pas perdre de billes'],
                    'Le contenu du bocal ne change pas : on répète bien la même expérience.'
                  ),
                  C(
                    "Avec seulement 10 tirages, l'estimation serait-elle aussi fiable ?",
                    'Non, car les fréquences varient beaucoup avec un petit échantillon',
                    ['Oui, car le bocal est le même', 'Oui, car on remet la bille', 'Non, car il faut exactement 20 tirages'],
                    "Plus l'échantillon est petit, plus la fluctuation est grande."
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const v = alea() < 0.5,
                k = v ? R(480, 494) : R(400, 420),
                n = 2000;
              return {
                i: `Un site affirme : « 1 visiteur sur 4 gagne un bon d'achat ». Une personne fait 20 visites et gagne 2 fois. Une association étudie ensuite ${nf(n)} visites et compte ${k} visites gagnantes.`,
                q: [
                  N('Écrire la probabilité annoncée sous forme décimale.', 0.25, '{1|4} = 0,25'),
                  X(
                    'Prévoir le nombre moyen de visites gagnantes.',
                    (f?: any) => [`Pour 20 visites : ${f(5)}`, `Pour 2 000 visites : ${f(500)}`],
                    br('0,25 × 20 = 5', '0,25 × 2 000 = 500')
                  ),
                  X(
                    'Calculer les fréquences observées.',
                    (f?: any) => [`Pour 20 visites : ${f(0.1)}`, `Pour 2 000 visites : ${f(k / n)}`],
                    br('{2|20} = 0,1', `{${k}|2000} = ${nf(k / n)}`)
                  ),
                  C(
                    'Que peut conclure la personne avec ses 20 visites ?',
                    "Elle ne peut pas conclure : l'échantillon est trop petit",
                    ['Le site ment, car 0,1 est différent de 0,25', 'Le site dit vrai, car elle a gagné', 'La probabilité est 0,1'],
                    'Avec 20 visites, un écart important peut être dû au hasard.'
                  ),
                  X(
                    "Conclure avec les résultats de l'association.",
                    (f?: any) => [`L'annonce du site est ${ou(f, v ? 'crédible' : 'peu crédible', ['crédible', 'peu crédible'])}.`],
                    v
                      ? `La fréquence ${nf(k / n)} est très proche de 0,25.`
                      : `La fréquence ${nf(k / n)} est nettement inférieure à 0,25, alors que l'échantillon est très grand.`
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const a = R(11, 19),
                T_: any[] = [50, 200, 1000],
                K_: any[] = [a, R(58, 64), R(296, 304)];
              return {
                i: `Un joueur de basket note ses paniers à trois points au fil de la saison.${croise(
                  T_.map((z?: any) => nf(z)),
                  [['Paniers réussis', ...K_]],
                  'Tirs effectués'
                )}`,
                q: [
                  X(
                    'Calculer la fréquence de réussite à chaque étape.',
                    (f?: any) => [
                      croise(
                        T_.map((z?: any) => nf(z)),
                        [['Fréquence', ...K_.map((v?: any, i?: any) => f(v4(v / T_[i])))]],
                        'Tirs effectués'
                      )
                    ],
                    K_.map((v?: any, i?: any) => `{${v}|${T_[i]}} = ${nf(v4(v / T_[i]))}`).join('<br>')
                  ),
                  X(
                    'Estimer sa probabilité de réussir un tir, arrondie au dixième.',
                    (f?: any) => [`P ≈ ${f(0.3)}`],
                    'On choisit le plus grand échantillon : 1 000 tirs.'
                  ),
                  X(
                    'Prévoir ses résultats pour 40 tirs.',
                    (f?: any) => [`Tirs réussis : ${f(12)}`, `Tirs manqués : ${f(28)}`],
                    br('0,3 × 40 = 12', '40 − 12 = 28')
                  ),
                  X(
                    'Prévoir le nombre de points marqués avec ces 40 tirs.',
                    (f?: any) => [`${f(12)} × 3 = ${f(36)}`],
                    'Chaque tir réussi rapporte 3 points.'
                  )
                ]
              };
            }
          ]
        ]
      }
    );
    acq('sq2c', ['Dénombrer les issues', 'Calculer une probabilité en dénombrant'], [0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1], {
      1: [
        [
          0,
          () => {
            const [t, A, B_] = pick([
                ['Un menu propose une entrée, puis un plat', ['salade', 'soupe'], ['pâtes', 'riz', 'poisson']],
                ['Une boutique vend des sacs : on choisit une couleur, puis une taille', ['vert', 'gris'], ['petit', 'moyen', 'grand']],
                ['Un club propose un sport, puis un jour', ['judo', 'tennis'], ['lundi', 'mardi', 'jeudi']]
              ]),
              i = pick([0, 1]);
            return {
              i: `${t}.${croise(
                B_,
                A.map((a?: any, k?: any) => [a, ...B_.map((_?: any, j?: any) => k * 3 + j + 1)])
              )}Les cases du tableau numérotent les choix possibles. On fait un choix au hasard.`,
              q: [
                X('Compter les issues.', (f?: any) => [`${f(2)} × ${f(3)} = ${f(6)} issues`], '2 lignes et 3 colonnes'),
                X(
                  `Compter les issues qui contiennent « ${A[i]} ».`,
                  (f?: any) => [`Nombre d'issues : ${f(3)}`],
                  `Toute la ligne « ${A[i]} » convient.`
                ),
                X(`Calculer la probabilité d'obtenir « ${A[i]} ».`, (f?: any) => [`P = ${q_(f, 3, 6)} = ${f(0.5)}`], '3 issues favorables sur 6'),
                X(
                  `Calculer la probabilité d'obtenir « ${B_[1]} ».`,
                  (f?: any) => [`P = ${q_(f, 2, 6)}`],
                  `La colonne « ${B_[1]} » contient 2 cases.`
                ),
                X(`Calculer la probabilité d'obtenir « ${A[i]} » et « ${B_[1]} ».`, (f?: any) => [`P = ${q_(f, 1, 6)}`], 'Une seule case convient.')
              ]
            };
          }
        ],
        [
          0,
          () => {
            const c = pick([
              ['bleu', 'B', 'rouge', 'R'],
              ['vert', 'V', 'noir', 'N']
            ]);
            return {
              i: `Un sac contient un jeton ${c[0]} (${c[1]}) et un jeton ${c[2]} (${c[3]}). On tire un jeton, on note sa couleur, puis on le remet. On recommence une deuxième fois.`,
              f: arbD([() => [c[1], c[3]], () => [c[1], c[3]]], { fin: (f?: any) => f.join(' ') }),
              q: [
                X("Compter les chemins de l'arbre.", (f?: any) => [`Nombre de chemins : ${f(4)}`], '2 × 2 = 4'),
                X(
                  'Compter les chemins favorables.',
                  (f?: any) => [`Deux fois ${c[1]} : ${f(1)} chemin`, `Deux couleurs différentes : ${f(2)} chemins`],
                  `Le chemin ${c[1]} ${c[1]}, puis les chemins ${c[1]} ${c[3]} et ${c[3]} ${c[1]}`
                ),
                X(
                  'Calculer les probabilités, sous forme décimale.',
                  (f?: any) => [`P(« deux fois ${c[1]} ») = ${f(0.25)}`, `P(« deux couleurs différentes ») = ${f(0.5)}`],
                  br('{1|4} = 0,25', '{2|4} = 0,5')
                ),
                X(
                  "Calculer la probabilité d'obtenir deux fois la même couleur.",
                  (f?: any) => [`1 − ${f(0.5)} = ${f(0.5)}`],
                  "C'est l'événement contraire de « deux couleurs différentes »."
                )
              ]
            };
          }
        ],
        [
          1,
          () => {
            const n = pick([3, 4]);
            return {
              i: `Deux personnes tirent chacune un numéro de 1 à ${n}, au hasard. Le tableau donne la somme des deux numéros.${sommes(n)}`,
              q: [
                X('Compter les cases du tableau.', (f?: any) => [`${f(n)} × ${f(n)} = ${f(n * n)}`], `Il y a ${n} lignes et ${n} colonnes.`),
                X(
                  'Lire le tableau.',
                  (f?: any) => [`La plus petite somme est ${f(2)}.`, `La plus grande somme est ${f(2 * n)}.`],
                  `1 + 1 = 2 et ${n} + ${n} = ${2 * n}`
                ),
                X(
                  `Calculer la probabilité d'obtenir la somme ${n + 1}.`,
                  (f?: any) => [`Nombre de cases favorables : ${f(n)}`, `P = ${q_(f, n, n * n)}`],
                  `La somme ${n + 1} apparaît ${n} fois.`
                ),
                X(
                  "Calculer la probabilité d'obtenir la somme 3.",
                  (f?: any) => [`Nombre de cases favorables : ${f(2)}`, `P = ${q_(f, 2, n * n)}`],
                  '1 + 2 et 2 + 1'
                )
              ]
            };
          }
        ]
      ],
      2: [
        [
          1,
          () => ({
            i: `On lance deux dés équilibrés à 6 faces, un bleu et un rouge. On additionne les deux résultats.${sommes(6)}`,
            q: [
              (() => {
                const s = R(5, 9),
                  k = Math.min(s - 1, 13 - s);
                return X(
                  `Calculer la probabilité d'obtenir la somme ${s}.`,
                  (f?: any) => [`Nombre de cases favorables : ${f(k)}`, `P = ${q_(f, k, 36)}`],
                  `La somme ${s} apparaît ${k} fois sur 36.`
                );
              })(),
              X(
                'Trouver la somme la plus probable.',
                (f?: any) => [`C'est la somme ${f(7)}.`, `Sa probabilité est ${q_(f, 6, 36)}.`],
                "La somme 7 apparaît 6 fois : c'est la diagonale du tableau."
              ),
              (() => {
                const m = R(9, 11),
                  k: any = [0, 10, 6, 3][m - 8];
                return X(
                  `Calculer la probabilité d'obtenir une somme supérieure ou égale à ${m}.`,
                  (f?: any) => [`Nombre de cases favorables : ${f(k)}`, `P = ${q_(f, k, 36)}`],
                  `On compte toutes les cases où la somme est au moins ${m} : il y en a ${k}.`
                );
              })(),
              X(
                "Calculer la probabilité d'obtenir un double (deux fois le même nombre).",
                (f?: any) => [`Nombre de cases favorables : ${f(6)}`, `P = {${f(6)}|36} = {1|${f(6)}}`],
                'Les doubles sont (1 ; 1), (2 ; 2), (3 ; 3), (4 ; 4), (5 ; 5) et (6 ; 6).'
              )
            ]
          })
        ],
        [
          1,
          () => ({
            i: 'Une plante donne une fleur blanche (B) ou violette (V), avec la même chance. On sème trois graines.',
            f: arbD([() => ['B', 'V'], () => ['B', 'V'], () => ['B', 'V']]),
            q: [
              X('Compter les chemins.', (f?: any) => [`${f(2)} × ${f(2)} × ${f(2)} = ${f(8)}`], 'Chaque graine a deux issues.'),
              (() => {
                const k = pick([1, 2]);
                return X(
                  `Calculer la probabilité d'obtenir exactement ${k} ${S1(k, 'fleur')} ${S1(k, 'blanche')}.`,
                  (f?: any) => [`Nombre de chemins favorables : ${f(3)}`, `P = ${f(0.375)}`],
                  br(k === 1 ? 'B V V, V B V et V V B' : 'B B V, B V B et V B B', '{3|8} = 0,375')
                );
              })(),
              X(
                "Calculer la probabilité d'obtenir trois fleurs de la même couleur.",
                (f?: any) => [`Nombre de chemins favorables : ${f(2)}`, `P = ${f(0.25)}`],
                br('B B B et V V V', '{2|8} = 0,25')
              ),
              X(
                "Calculer la probabilité d'obtenir au moins une fleur blanche.",
                (f?: any) => [`Nombre de chemins sans fleur blanche : ${f(1)}`, `P = 1 − ${f(0.125)} = ${f(0.875)}`],
                br('Seul le chemin V V V ne contient pas B.', '{1|8} = 0,125 et 1 − 0,125 = 0,875')
              )
            ]
          })
        ],
        [
          0,
          () => {
            const n = R(4, 6),
              b = R(3, 5);
            return {
              i: `Une classe élit deux élèves différents parmi ${n} candidats : d'abord un délégué, puis un suppléant. Elle choisit aussi une destination de sortie parmi ${b}. On suppose que tous les choix ont la même chance.`,
              q: [
                X(
                  'Compter les façons de choisir les deux élèves.',
                  (f?: any) => [`${f(n)} × ${f(n - 1)} = ${f(n * (n - 1))}`],
                  `Le délégué ne peut pas être suppléant : il reste ${n - 1} choix.`
                ),
                X(
                  'Compter les choix complets : les deux élèves et la destination.',
                  (f?: any) => [`${f(n * (n - 1))} × ${f(b)} = ${f(n * (n - 1) * b)}`],
                  `Pour chaque choix d'élèves, il y a ${b} destinations.`
                ),
                X(
                  "Un candidat s'appelle Sacha. Calculer la probabilité que Sacha soit délégué.",
                  (f?: any) => [`Nombre de choix d'élèves favorables : ${f(n - 1)}`, `P = ${q_(f, n - 1, n * (n - 1))}`],
                  `Sacha est délégué, puis il reste ${n - 1} choix pour le suppléant.`
                ),
                X(
                  'Simplifier cette probabilité.',
                  (f?: any) => [`P = {1|${f(n)}}`],
                  `On divise le numérateur et le dénominateur par ${n - 1}. Sacha est un candidat parmi ${n}.`
                )
              ]
            };
          }
        ]
      ],
      3: [
        [
          1,
          () => {
            const a = R(3, 4),
              x = a - 1,
              b = 5,
              y = R(2, 3),
              n = a * b;
            return {
              i: `Une personne passe deux portiques. Au premier, elle choisit au hasard une file parmi ${a}, dont ${x} sont rapides. Au second, elle choisit au hasard une file parmi ${b}, dont ${y} sont rapides.`,
              q: [
                X(
                  'Compter les parcours possibles.',
                  (f?: any) => [`${f(a)} × ${f(b)} = ${f(n)}`],
                  'On multiplie le nombre de files de chaque portique.'
                ),
                X(
                  'Calculer la probabilité de choisir deux files rapides.',
                  (f?: any) => [`Parcours favorables : ${f(x)} × ${f(y)} = ${f(x * y)}`, `P = ${q_(f, x * y, n)}`],
                  `Il y a ${x} choix rapides au premier portique et ${y} au second.`
                ),
                X(
                  'Calculer la probabilité de ne choisir aucune file rapide.',
                  (f?: any) => [`Parcours favorables : ${f(1)} × ${f(b - y)} = ${f(b - y)}`, `P = ${q_(f, b - y, n)}`],
                  `Il y a 1 file lente au premier portique et ${b - y} au second.`
                ),
                X(
                  'Calculer la probabilité de choisir exactement une file rapide.',
                  (f?: any) => [
                    `Parcours favorables : ${f(n)} − ${f(x * y)} − ${f(b - y)} = ${f(n - x * y - b + y)}`,
                    `P = ${q_(f, n - x * y - b + y, n)}`
                  ],
                  'On enlève les parcours avec deux files rapides et ceux sans file rapide.'
                )
              ]
            };
          }
        ],
        [
          1,
          () => {
            const k = pick([3, 4]),
              n = 10 ** k;
            return {
              i: `Un cadenas s'ouvre avec un code de ${k} chiffres, de 0 à 9. Un même chiffre peut être utilisé plusieurs fois. Une personne a oublié son code et essaie au hasard.`,
              q: [
                X('Compter les codes possibles.', (f?: any) => [`Nombre de codes : ${f(n)}`], `${Array(k).fill(10).join(' × ')} = ${nf(n)}`),
                X(
                  'Calculer la probabilité de trouver le code au premier essai.',
                  (f?: any) => [`P = {1|${f(n)}} = ${f(1 / n)}`],
                  'Un seul code convient.'
                ),
                X(
                  'La personne se souvient du premier chiffre. Reprendre les calculs.',
                  (f?: any) => [`Nombre de codes à essayer : ${f(n / 10)}`, `P = ${f(10 / n)}`],
                  `Il reste ${k - 1} chiffres à choisir : ${Array(k - 1)
                    .fill(10)
                    .join(' × ')} = ${nf(n / 10)}`
                ),
                X(
                  'La personne sait aussi que tous les chiffres sont différents. Compter les codes qui restent.',
                  (f?: any) => [`${k === 3 ? `${f(9)} × ${f(8)}` : `${f(9)} × ${f(8)} × ${f(7)}`} = ${f(k === 3 ? 72 : 504)}`],
                  'Le premier chiffre est connu : il reste 9 choix pour le suivant, puis un choix de moins à chaque fois.'
                )
              ]
            };
          }
        ],
        [
          1,
          () => {
            const r = R(2, 3),
              n = 5;
            return {
              i: `Une boîte contient 5 biscuits : ${r} au chocolat et ${5 - r} nature. On prend un biscuit, on le mange, puis on en prend un autre. On imagine que les biscuits sont numérotés de 1 à 5.`,
              q: [
                X('Compter les issues.', (f?: any) => [`${f(5)} × ${f(4)} = ${f(20)}`], "Après le premier biscuit, il n'en reste que 4."),
                X(
                  "Calculer la probabilité d'obtenir deux biscuits au chocolat.",
                  (f?: any) => [`Issues favorables : ${f(r)} × ${f(r - 1)} = ${f(r * (r - 1))}`, `P = ${f((r * (r - 1)) / 20)}`],
                  `{${r * (r - 1)}|20} = ${nf((r * (r - 1)) / 20)}`
                ),
                X(
                  "Calculer la probabilité d'obtenir deux biscuits nature.",
                  (f?: any) => [`Issues favorables : ${f(5 - r)} × ${f(4 - r)} = ${f((5 - r) * (4 - r))}`, `P = ${f(((5 - r) * (4 - r)) / 20)}`],
                  `{${(5 - r) * (4 - r)}|20} = ${nf(((5 - r) * (4 - r)) / 20)}`
                ),
                X(
                  "Calculer la probabilité d'obtenir un biscuit de chaque sorte.",
                  (f?: any) => [`P = 1 − ${f((r * (r - 1)) / 20)} − ${f(((5 - r) * (4 - r)) / 20)} = ${f(v4(1 - 0.4))}`],
                  `1 − ${nf((r * (r - 1)) / 20)} − ${nf(((5 - r) * (4 - r)) / 20)} = 0,6`
                )
              ]
            };
          }
        ]
      ]
    });

    /* ---------- Première ---------- */
    const lois = () =>
      pick([
        [0.1, 0.3, 0.4, 0.2],
        [0.25, 0.35, 0.3, 0.1],
        [0.15, 0.45, 0.25, 0.15],
        [0.2, 0.25, 0.4, 0.15]
      ]);
    acq(
      'sq1a',
      ['Utiliser une loi de probabilité', 'Additionner des probabilités', "Utiliser l'événement contraire"],
      [0, 0, 2, 1, -1, 1, 0, 0, 2, 0, 2, 0, 1, 2, 0],
      {
        1: [
          [
            0,
            () => {
              const L = lois(),
                n = 200,
                E = L.map((p?: any) => v4(p * n));
              return {
                i: `Une bibliothèque étudie l'âge de ses ${n} abonnés. On tire un abonné au hasard.${croise(['Enfant', 'Adolescent', 'Adulte', 'Senior'], [['Effectif', ...E]], 'Catégorie')}`,
                q: [
                  X(
                    'Écrire la loi de probabilité.',
                    (f?: any) => [croise(['Enfant', 'Adolescent', 'Adulte', 'Senior'], [['Probabilité', ...L.map((p?: any) => f(p))]], 'Catégorie')],
                    E.map((v?: any, i?: any) => `{${v}|${n}} = ${nf(L[i])}`).join('<br>')
                  ),
                  X('Vérifier la loi.', (f?: any) => [`Somme des probabilités : ${f(1)}`], L.map((p?: any) => nf(p)).join(' + ') + ' = 1'),
                  X(
                    "Calculer la probabilité que l'abonné soit un adulte ou un senior.",
                    (f?: any) => [`${f(L[2])} + ${f(L[3])} = ${f(v4(L[2] + L[3]))}`],
                    'On additionne les probabilités des issues qui conviennent.'
                  ),
                  X(
                    "Calculer la probabilité que l'abonné ne soit pas un enfant.",
                    (f?: any) => [`1 − ${f(L[0])} = ${f(v4(1 - L[0]))}`],
                    "C'est l'événement contraire de « enfant »."
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const a = R(2, 3),
                b = R(1, 2),
                c = 8 - a - b;
              return {
                i: `Une roue a 8 secteurs de même taille : ${a} rouges, ${b} ${S1(b, 'vert')} et ${c} blancs.`,
                q: [
                  N(
                    "Calculer la probabilité d'obtenir un secteur précis, sous forme décimale.",
                    0.125,
                    '{1|8} = 0,125 : les 8 secteurs ont la même chance.'
                  ),
                  X(
                    'Calculer la probabilité de chaque couleur.',
                    (f?: any) => [croise(['Rouge', 'Vert', 'Blanc'], [['Probabilité', f(a / 8), f(b / 8), f(c / 8)]], 'Couleur')],
                    br(`${a} × 0,125 = ${nf(a / 8)}`, `${b} × 0,125 = ${nf(b / 8)}`, `${c} × 0,125 = ${nf(c / 8)}`)
                  ),
                  N("Calculer la probabilité d'obtenir rouge ou vert.", (a + b) / 8, `${nf(a / 8)} + ${nf(b / 8)} = ${nf((a + b) / 8)}`),
                  C(
                    'Les trois couleurs ont-elles la même probabilité ?',
                    "Non, car elles n'occupent pas le même nombre de secteurs",
                    ['Oui, car les secteurs ont la même taille', 'Oui, car il y a trois couleurs', 'Non, car la roue est truquée'],
                    'Il y a équiprobabilité pour les secteurs, mais pas pour les couleurs.'
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const p = pick([0.35, 0.4, 0.45]),
                q = pick([0.15, 0.2, 0.25]),
                r = v4(1 - p - q);
              return {
                i: `Un bus peut arriver en avance, à l'heure ou en retard. La probabilité qu'il soit à l'heure est ${nf(p)}. La probabilité qu'il soit en avance est ${nf(q)}. On note R : « le bus est en retard ».`,
                q: [
                  C(
                    'Que signifie ¬R ?',
                    "« Le bus est en avance ou à l'heure »",
                    ['« Le bus est en avance »', "« Le bus est à l'heure »", '« Le bus ne passe pas »'],
                    'Le contraire de « en retard » regroupe les deux autres issues.'
                  ),
                  N('Calculer P(¬R).', v4(p + q), `${nf(p)} + ${nf(q)} = ${nf(v4(p + q))}`),
                  N('Calculer P(R).', r, `1 − ${nf(v4(p + q))} = ${nf(r)}`),
                  X(
                    'Prévoir le nombre de retards pour 20 trajets.',
                    (f?: any) => [`${f(r)} × 20 = ${f(v4(r * 20))}`],
                    'On multiplie la probabilité par le nombre de trajets.'
                  )
                ]
              };
            }
          ]
        ],
        2: [
          [
            1,
            () => {
              const L = lois(),
                T_: any[] = [0, 1, 2, 3];
              return {
                i: `Une boutique en ligne note le nombre d'articles par commande.${croise([1, 2, 3, '4 ou plus'], [['Probabilité', nf(L[0]), nf(L[1]), '?', nf(L[3])]], 'Articles')}`,
                q: [
                  X(
                    'Trouver la probabilité manquante.',
                    (f?: any) => [`1 − ${f(v4(L[0] + L[1] + L[3]))} = ${f(L[2])}`],
                    `${nf(L[0])} + ${nf(L[1])} + ${nf(L[3])} = ${nf(v4(L[0] + L[1] + L[3]))}`
                  ),
                  N(
                    "Calculer la probabilité qu'une commande contienne au plus 2 articles.",
                    v4(L[0] + L[1]),
                    `« Au plus 2 » signifie 1 ou 2 : ${nf(L[0])} + ${nf(L[1])} = ${nf(v4(L[0] + L[1]))}`
                  ),
                  N(
                    "Calculer la probabilité qu'une commande contienne au moins 2 articles.",
                    v4(1 - L[0]),
                    `C'est le contraire de « 1 seul article » : 1 − ${nf(L[0])} = ${nf(v4(1 - L[0]))}`
                  ),
                  X(
                    'La boutique reçoit 400 commandes. Prévoir les quantités.',
                    (f?: any) => [`Commandes de 1 article : ${f(v4(400 * L[0]))}`, `Commandes de 2 articles : ${f(v4(400 * L[1]))}`],
                    br(`${nf(L[0])} × 400 = ${v4(400 * L[0])}`, `${nf(L[1])} × 400 = ${v4(400 * L[1])}`)
                  )
                ]
              };
            }
          ],
          [
            0,
            () => {
              const x = pick([0.1, 0.15, 0.2]),
                m = pick([[2, 1 - 3 * x]]),
                r = v4(1 - 3 * x);
              return {
                i: `Un jeu en ligne donne une récompense : or, argent ou bronze. La probabilité d'obtenir l'or est ${nf(x)}. La probabilité d'obtenir l'argent est le double de celle de l'or.`,
                q: [
                  N("Calculer la probabilité d'obtenir l'argent.", v4(2 * x), `2 × ${nf(x)} = ${nf(v4(2 * x))}`),
                  N("Calculer la probabilité d'obtenir le bronze.", r, `1 − ${nf(x)} − ${nf(v4(2 * x))} = ${nf(r)}`),
                  N("Calculer la probabilité d'obtenir l'or ou l'argent.", v4(3 * x), `${nf(x)} + ${nf(v4(2 * x))} = ${nf(v4(3 * x))}`),
                  X(
                    'Un joueur ouvre 60 récompenses. Prévoir le résultat.',
                    (f?: any) => [`Or : ${f(v4(60 * x))}`, `Argent : ${f(v4(120 * x))}`, `Bronze : ${f(v4(60 * r))}`],
                    'On multiplie chaque probabilité par 60.'
                  ),
                  C(
                    'Quelle phrase est correcte ?',
                    'Le joueur obtiendra environ ces quantités',
                    [
                      'Le joueur obtiendra exactement ces quantités',
                      "Le joueur obtiendra autant d'or que de bronze",
                      'Le joueur ne peut rien prévoir'
                    ],
                    'La prévision est une moyenne. Le hasard fait varier le résultat.'
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const a = R(3, 6),
                b = R(3, 6),
                c = 20 - a - b;
              return {
                i: `Dans un groupe de 20 touristes, ${a} parlent espagnol, ${b} parlent allemand et ${c} parlent anglais. Chaque touriste parle une seule de ces langues. On en choisit un au hasard. On note A : « le touriste parle anglais ».`,
                q: [
                  X(
                    'Écrire la loi de probabilité.',
                    (f?: any) => [croise(['Espagnol', 'Allemand', 'Anglais'], [['Probabilité', f(a / 20), f(b / 20), f(c / 20)]], 'Langue')],
                    'On divise chaque effectif par 20.'
                  ),
                  X(
                    'Calculer P(¬A) de deux façons.',
                    (f?: any) => [
                      `Par addition : ${f(a / 20)} + ${f(b / 20)} = ${f(v4((a + b) / 20))}`,
                      `Par le contraire : 1 − ${f(c / 20)} = ${f(v4(1 - c / 20))}`
                    ],
                    'Les deux méthodes donnent le même résultat.'
                  ),
                  X(
                    'Cinq touristes qui parlent anglais rejoignent le groupe. Calculer la nouvelle probabilité de A.',
                    (f?: any) => [`P(A) = ${q_(f, c + 5, 25)} = ${f(v4((c + 5) / 25))}`],
                    `${c} + 5 = ${c + 5} et 20 + 5 = 25`
                  )
                ]
              };
            }
          ]
        ],
        3: [
          [
            0,
            () => {
              const p = pick([0.25, 0.4, 0.1]),
                q = v4((1 - p) / 5);
              return {
                i: `Un dé à 6 faces est truqué. La probabilité d'obtenir la face 1 est ${nf(p)}. Les cinq autres faces ont toutes la même probabilité.`,
                q: [
                  X(
                    'Calculer la probabilité de chacune des autres faces.',
                    (f?: any) => [`Probabilité de ne pas obtenir 1 : ${f(v4(1 - p))}`, `Probabilité de chaque autre face : ${f(q)}`],
                    `{${nf(v4(1 - p))}|5} = ${nf(q)}`
                  ),
                  N(
                    "Calculer la probabilité d'obtenir un nombre pair.",
                    v4(3 * q),
                    `Les faces 2, 4 et 6 conviennent : 3 × ${nf(q)} = ${nf(v4(3 * q))}`
                  ),
                  N(
                    "Calculer la probabilité d'obtenir un nombre impair.",
                    v4(p + 2 * q),
                    `Les faces 1, 3 et 5 conviennent : ${nf(p)} + ${nf(q)} + ${nf(q)} = ${nf(v4(p + 2 * q))}`
                  ),
                  X(
                    'Vérifier, puis comparer avec un dé équilibré.',
                    (f?: any) => [`P(« pair ») + P(« impair ») = ${f(1)}`, `Avec un dé équilibré, P(« pair ») = ${f(0.5)}.`],
                    '« Impair » est le contraire de « pair ». Avec un dé équilibré : {3|6} = 0,5'
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const L = pick([
                  [0.5, 0.3, 0.15, 0.05],
                  [0.4, 0.35, 0.2, 0.05],
                  [0.45, 0.3, 0.15, 0.1]
                ]),
                n = 600;
              return {
                i: `Un service d'aide note la durée d'attente au téléphone.${croise(['Moins de 2 min', '2 à 5 min', '5 à 10 min', '10 min ou plus'], [['Probabilité', ...L.map((z?: any) => nf(z))]], 'Attente')}Le service reçoit ${n} appels par semaine.`,
                q: [
                  N("Calculer la probabilité d'attendre moins de 5 minutes.", v4(L[0] + L[1]), `${nf(L[0])} + ${nf(L[1])} = ${nf(v4(L[0] + L[1]))}`),
                  N("Calculer la probabilité d'attendre 5 minutes ou plus.", v4(L[2] + L[3]), `1 − ${nf(v4(L[0] + L[1]))} = ${nf(v4(L[2] + L[3]))}`),
                  N(
                    "Prévoir le nombre d'appels par semaine avec une attente de 10 minutes ou plus.",
                    v4(n * L[3]),
                    `${nf(L[3])} × ${n} = ${nf(v4(n * L[3]))}`
                  ),
                  X(
                    'Le service veut que 90 % des appels attendent moins de 5 minutes. Comparer avec la situation actuelle.',
                    (f?: any) => [
                      `Proportion actuelle : ${f(v4(100 * (L[0] + L[1])))} %`,
                      `Il manque ${f(v4(90 - 100 * (L[0] + L[1])))} points de pourcentage.`
                    ],
                    `90 − ${nf(v4(100 * (L[0] + L[1])))} = ${nf(v4(90 - 100 * (L[0] + L[1])))}`
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const g = pick([0.05, 0.1]),
                m = pick([0.2, 0.25]),
                z = v4(1 - g - m),
                c = g > 0.05 ? 4 : 3,
                G_ = 20,
                M = 5,
                n = 100,
                R_ = c * n,
                V = v4(n * (g * G_ + m * M));
              return {
                i: `Une fête d'école organise un jeu. Une partie coûte ${c} €. La probabilité de gagner ${G_} € est ${nf(g)}. La probabilité de gagner ${M} € est ${nf(m)}. Sinon, on ne gagne rien. Il y a ${n} parties dans la journée.`,
                q: [
                  N('Calculer la probabilité de ne rien gagner.', z, `1 − ${nf(g)} − ${nf(m)} = ${nf(z)}`),
                  X(
                    'Prévoir le nombre de gains de chaque sorte.',
                    (f?: any) => [`Gains de ${G_} € : ${f(v4(g * n))}`, `Gains de ${M} € : ${f(v4(m * n))}`],
                    br(`${nf(g)} × ${n} = ${nf(v4(g * n))}`, `${nf(m)} × ${n} = ${nf(v4(m * n))}`)
                  ),
                  X(
                    "Calculer l'argent reçu et l'argent versé par l'école, en moyenne.",
                    (f?: any) => [`Argent reçu : ${f(R_)} €`, `Argent versé aux gagnants : ${f(V)} €`],
                    br(`${n} × ${c} = ${R_}`, `${nf(v4(g * n))} × ${G_} + ${nf(v4(m * n))} × ${M} = ${V}`)
                  ),
                  X(
                    "Calculer le bénéfice de l'école, en moyenne.",
                    (f?: any) => [`${f(R_)} − ${f(V)} = ${f(R_ - V)} €`],
                    'Bénéfice = argent reçu − argent versé'
                  )
                ]
              };
            }
          ]
        ]
      }
    );
    const vtab = (E?: any, F_?: any, a?: any, b?: any, c?: any, d?: any, cache: any = []) => {
      const v: any[] = [
        [a, b, a + b],
        [c, d, c + d],
        [a + c, b + d, a + b + c + d]
      ];
      return croise(
        [F_, '¬' + F_, 'Total'].map((z?: any) => z),
        [
          [E, ...v[0]],
          ['¬' + E, ...v[1]],
          ['Total', ...v[2]]
        ]
      );
    };
    acq(
      'sq1b',
      ['Traduire avec les symboles ∩ et ∪', 'Utiliser un tableau ou un schéma', 'Utiliser la formule de la réunion'],
      [0, 1, 1, 2, -1, 2, 1, 2, 2, 0, 2, 0, 1, 1, 2],
      {
        1: [
          [
            1,
            () => {
              const n = 100,
                a = R(20, 30),
                b = R(12, 22),
                c = R(15, 25),
                d = n - a - b - c;
              return {
                i: `Un club de loisirs interroge ses 100 membres. C : « le membre fait de la cuisine » ; D : « le membre fait du dessin ».${vtab('C', 'D', a, b, c, d)}On choisit un membre au hasard.`,
                q: [
                  Y(
                    'Associer chaque notation à sa signification.',
                    [
                      ['C ∩ D', 'Cuisine et dessin'],
                      ['C ∪ D', 'Cuisine ou dessin, ou les deux'],
                      ['¬C', 'Pas de cuisine'],
                      ['¬C ∩ ¬D', 'Ni cuisine ni dessin']
                    ],
                    'Le symbole ∩ se lit « inter » (et). Le symbole ∪ se lit « union » (ou).'
                  ),
                  X(
                    'Lire le tableau.',
                    (f?: any) => [
                      `Nombre de membres dans C ∩ D : ${f(a)}`,
                      `Nombre de membres dans C : ${f(a + b)}`,
                      `Nombre de membres dans D : ${f(a + c)}`
                    ],
                    'C ∩ D est la case du croisement. C et D se lisent dans les totaux.'
                  ),
                  X(
                    'Calculer les probabilités, sous forme décimale.',
                    (f?: any) => [`P(C ∩ D) = ${f(a / n)}`, `P(C) = ${f((a + b) / n)}`, `P(D) = ${f((a + c) / n)}`],
                    'On divise chaque effectif par 100.'
                  ),
                  X(
                    'Compter les membres de C ∪ D.',
                    (f?: any) => [`${a} + ${f(b)} + ${f(c)} = ${f(a + b + c)}`],
                    'On ajoute les trois cases qui réalisent C ou D.'
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const p = R(25, 40) / 100,
                q = R(20, 35) / 100,
                r = R(5, 15) / 100,
                z = v4(p + q - r);
              return {
                i: `Une boulangerie étudie ses clients. A : « le client achète du pain » ; B : « le client achète un gâteau ».${dn(`P(A) = ${nf(p)} ; P(B) = ${nf(q)} ; P(A ∩ B) = ${nf(r)}`)}`,
                q: [
                  C(
                    'Que représente P(A ∩ B) ?',
                    'La probabilité que le client achète du pain et un gâteau',
                    [
                      'La probabilité que le client achète du pain ou un gâteau',
                      "La probabilité que le client n'achète rien",
                      'La probabilité que le client achète seulement du pain'
                    ],
                    'Le symbole ∩ signifie que les deux événements se produisent.'
                  ),
                  X(
                    'Appliquer la formule de la réunion.',
                    (f?: any) => [`P(A ∪ B) = ${f(p)} + ${f(q)} − ${f(r)}`, `P(A ∪ B) = ${f(z)}`],
                    'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)'
                  ),
                  X(
                    "Calculer la probabilité que le client n'achète ni pain ni gâteau.",
                    (f?: any) => [`1 − ${f(z)} = ${f(v4(1 - z))}`],
                    "C'est l'événement contraire de A ∪ B."
                  ),
                  X(
                    'Calculer la probabilité que le client achète seulement du pain.',
                    (f?: any) => [`${f(p)} − ${f(r)} = ${f(v4(p - r))}`],
                    'On enlève de A les clients qui achètent aussi un gâteau.'
                  )
                ]
              };
            }
          ],
          [
            0,
            () => {
              const k0 = pick([4, 5]);
              return {
                i: `On tire au hasard un jeton parmi 12 jetons numérotés de 1 à 12.<br>A : « obtenir un nombre pair »<br>B : « obtenir un nombre inférieur ou égal à ${k0} »`,
                q: [
                  X(
                    'Compter les issues.',
                    (f?: any) => [`A contient ${f(6)} issues.`, `B contient ${f(k0)} issues.`],
                    br('A : 2 ; 4 ; 6 ; 8 ; 10 ; 12', `B : ${seq_(k0, () => true).join(' ; ')}`)
                  ),
                  X(
                    'Trouver les issues de A ∩ B, de la plus petite à la plus grande.',
                    (f?: any) => [`A ∩ B contient ${f(2)} et ${f(4)}.`],
                    `Il faut un nombre pair, inférieur ou égal à ${k0}.`
                  ),
                  X(
                    'Compter les issues de A ∪ B.',
                    (f?: any) => [`${f(6)} + ${f(k0)} − ${f(2)} = ${f(k0 + 4)}`],
                    `A ∪ B : ${seq_(12, (z?: any) => z <= k0 || z % 2 === 0).join(' ; ')}`
                  ),
                  (() => {
                    const k = pick([7, 9, 11]);
                    return C(
                      `On obtient le jeton ${k}. Quel événement est réalisé ?`,
                      '¬A ∩ ¬B',
                      ['A ∩ B', 'A ∪ B', 'B'],
                      `${k} est impair et il est supérieur à ${k0} : ni A ni B n'est réalisé.`
                    );
                  })()
                ]
              };
            }
          ]
        ],
        2: [
          [
            1,
            () => {
              const n = 200,
                C_ = R(8, 12) * 10,
                D = R(6, 9) * 10,
                I = R(3, 5) * 10,
                u = C_ + D - I;
              return {
                i: `Un cinéma interroge ${n} spectateurs. ${C_} ont acheté du pop-corn (C). ${D} ont acheté une boisson (D). ${I} ont acheté les deux.`,
                q: [
                  X(
                    'Compléter le tableau.',
                    (f?: any) => [
                      croise(
                        ['D', '¬D', 'Total'],
                        [
                          ['C', I, f(C_ - I), C_],
                          ['¬C', f(D - I), f(n - u), f(n - C_)],
                          ['Total', D, f(n - D), n]
                        ]
                      )
                    ],
                    'On complète chaque ligne et chaque colonne par soustraction.'
                  ),
                  X(
                    'Calculer P(C ∪ D).',
                    (f?: any) => [`Nombre de spectateurs : ${f(u)}`, `P(C ∪ D) = ${f(u / n)}`],
                    `${C_} + ${D} − ${I} = ${u} et {${u}|${n}} = ${nf(u / n)}`
                  ),
                  X(
                    "Calculer la probabilité qu'un spectateur n'ait rien acheté.",
                    (f?: any) => [`P(¬C ∩ ¬D) = ${f(v4((n - u) / n))}`],
                    `{${n - u}|${n}} = ${nf(v4((n - u) / n))}`
                  ),
                  X(
                    "Calculer la probabilité qu'un spectateur ait acheté une seule des deux choses.",
                    (f?: any) => [`Nombre de spectateurs : ${f(C_ + D - 2 * I)}`, `P = ${f(v4((C_ + D - 2 * I) / n))}`],
                    `${C_ - I} + ${D - I} = ${C_ + D - 2 * I}`
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const p = pick([0.3, 0.35, 0.4]),
                q = pick([0.2, 0.25]),
                n = 80;
              return {
                i: `Une personne commande un seul dessert. A : « elle choisit une glace » et B : « elle choisit une tarte ». On sait que P(A) = ${nf(p)} et P(B) = ${nf(q)}.`,
                q: [
                  X(
                    'Donner la probabilité de A ∩ B.',
                    (f?: any) => [`P(A ∩ B) = ${f(0)}`, `A et B sont ${ou(f, 'incompatibles', ['incompatibles', 'contraires'])}.`],
                    "La personne ne commande qu'un dessert : A et B ne peuvent pas se produire ensemble. Ils ne sont pas contraires, car elle peut choisir un autre dessert."
                  ),
                  X(
                    'Calculer P(A ∪ B).',
                    (f?: any) => [`${f(p)} + ${f(q)} = ${f(v4(p + q))}`],
                    'Pour des événements incompatibles, on additionne simplement.'
                  ),
                  N("Calculer la probabilité qu'elle choisisse un autre dessert.", v4(1 - p - q), `1 − ${nf(v4(p + q))} = ${nf(v4(1 - p - q))}`),
                  X(
                    `Le restaurant attend ${n} clients. Prévoir les commandes.`,
                    (f?: any) => [`Glaces : ${f(v4(p * n))}`, `Tartes : ${f(v4(q * n))}`],
                    br(`${nf(p)} × ${n} = ${v4(p * n)}`, `${nf(q)} × ${n} = ${v4(q * n)}`)
                  )
                ]
              };
            }
          ],
          [
            0,
            () => {
              const n = 20,
                k = pick([4, 5]),
                A = seq_(n, (z?: any) => z % k === 0),
                B_ = seq_(n, (z?: any) => z > 12),
                I = A.filter((z?: any) => z > 12);
              return {
                i: `On choisit au hasard un nombre entier de 1 à 20.<br>A : « le nombre est un multiple de ${k} »<br>B : « le nombre est strictement supérieur à 12 »`,
                q: [
                  X(
                    'Calculer P(A) et P(B), sous forme décimale.',
                    (f?: any) => [`P(A) = ${f(A.length / n)}`, `P(B) = ${f(0.4)}`],
                    br(`A : ${A.join(' ; ')}`, `B : ${B_.join(' ; ')}`)
                  ),
                  X(
                    'Calculer P(A ∩ B).',
                    (f?: any) => [`Nombre d'issues : ${f(I.length)}`, `P(A ∩ B) = ${f(I.length / n)}`],
                    `A ∩ B : ${I.join(' ; ')}`
                  ),
                  N(
                    'Calculer P(A ∪ B).',
                    v4((A.length + 8 - I.length) / n),
                    `${nf(A.length / n)} + 0,4 − ${nf(I.length / n)} = ${nf(v4((A.length + 8 - I.length) / n))}`
                  ),
                  C(
                    "Quelle phrase décrit l'événement A ∩ ¬B ?",
                    `Le nombre est un multiple de ${k}, inférieur ou égal à 12`,
                    [
                      `Le nombre est un multiple de ${k}, supérieur à 12`,
                      `Le nombre n'est pas un multiple de ${k}`,
                      'Le nombre est inférieur ou égal à 12'
                    ],
                    "A est réalisé et B n'est pas réalisé."
                  )
                ]
              };
            }
          ]
        ],
        3: [
          [
            2,
            () => {
              const p = R(45, 60) / 100,
                q = R(30, 45) / 100,
                r = R(12, 22) / 100,
                u = v4(p + q - r);
              return {
                i: `Dans une ville, on interroge les habitants sur leurs déplacements. V : « la personne utilise un vélo » ; T : « la personne utilise le tramway ».${dn(`P(V) = ${nf(p)} ; P(T) = ${nf(q)} ; P(V ∪ T) = ${nf(u)}`)}`,
                q: [
                  X(
                    'Calculer P(V ∩ T).',
                    (f?: any) => [`P(V) + P(T) = ${f(v4(p + q))}`, `P(V ∩ T) = ${f(v4(p + q))} − ${f(u)} = ${f(r)}`],
                    'La partie commune est comptée deux fois dans P(V) + P(T).'
                  ),
                  N('Calculer la probabilité que la personne utilise seulement le vélo.', v4(p - r), `${nf(p)} − ${nf(r)} = ${nf(v4(p - r))}`),
                  N("Calculer la probabilité que la personne n'utilise ni l'un ni l'autre.", v4(1 - u), `1 − ${nf(u)} = ${nf(v4(1 - u))}`),
                  N(
                    'La ville compte 10 000 habitants. Prévoir le nombre de personnes qui utilisent les deux.',
                    v4(r * 10000),
                    `${nf(r)} × 10 000 = ${nf(v4(r * 10000))}`
                  ),
                  C(
                    'V et T sont-ils incompatibles ?',
                    `Non, car P(V ∩ T) = ${nf(r)} n'est pas nul`,
                    ['Oui, car leurs probabilités sont différentes', 'Oui, car P(V ∪ T) est inférieur à 1', 'Non, car P(V) est supérieur à P(T)'],
                    'Deux événements sont incompatibles quand la probabilité de leur intersection est 0.'
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const n = 150,
                a = R(20, 30) * 2,
                I = R(10, 18),
                b = R(35, 50),
                u = a + b - I;
              return {
                i: `Une entreprise de ${n} salariés propose deux formations. ${a} salariés suivent la formation « langues » (L). ${n - u} salariés ne suivent aucune formation. ${I} salariés suivent les deux formations. On note S : « suivre la formation secourisme ».`,
                q: [
                  X(
                    'Trouver le nombre de salariés qui suivent au moins une formation.',
                    (f?: any) => [`${n} − ${f(n - u)} = ${f(u)}`],
                    'On enlève ceux qui ne suivent aucune formation.'
                  ),
                  X(
                    'Trouver le nombre de salariés qui suivent la formation « secourisme ».',
                    (f?: any) => [`Secourisme seulement : ${f(u)} − ${f(a)} = ${f(b - I)}`, `Secourisme en tout : ${f(b)}`],
                    `${u} − ${a} = ${b - I} et ${b - I} + ${I} = ${b}`
                  ),
                  X(
                    'Écrire les probabilités sous forme de fraction.',
                    (f?: any) => [`P(L ∩ S) = ${q_(f, I, n)}`, `P(L ∪ S) = ${q_(f, u, n)}`],
                    'On divise chaque effectif par 150.'
                  ),
                  X(
                    'Calculer le nombre de salariés qui suivent exactement une formation.',
                    (f?: any) => [`${f(u)} − ${f(I)} = ${f(u - I)}`],
                    'On enlève de L ∪ S les salariés qui suivent les deux.'
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const x = pick([0.2, 0.3, 0.25]),
                y = pick([0.4, 0.5]),
                w = v4(x + y),
                k = v4(1 - w);
              return {
                i: `Un feu clignotant affiche une seule couleur à la fois. A : « le feu est rouge » ; B : « le feu est bleu ». On sait que P(A) = ${nf(x)} et P(A ∪ B) = ${nf(w)}.`,
                q: [
                  X(
                    'Trouver P(A ∩ B), puis P(B).',
                    (f?: any) => [`P(A ∩ B) = ${f(0)}`, `P(B) = ${f(w)} − ${f(x)} = ${f(y)}`],
                    'Les événements sont incompatibles : P(A ∪ B) = P(A) + P(B)'
                  ),
                  N('Calculer P(¬A).', v4(1 - x), `1 − ${nf(x)} = ${nf(v4(1 - x))}`),
                  N('Calculer la probabilité que le feu ne soit ni rouge ni bleu.', k, `1 − ${nf(w)} = ${nf(k)}`),
                  C(
                    `Un élève écrit P(¬A) = P(B). Quelle est son erreur ?`,
                    'Il oublie que le feu peut avoir une autre couleur',
                    ['Il a oublié la formule de la réunion', 'P(¬A) est toujours égal à P(A)', 'Les événements A et B sont contraires'],
                    `¬A contient B, mais aussi les autres couleurs : ${nf(v4(1 - x))} = ${nf(y)} + ${nf(k)}.`
                  )
                ]
              };
            }
          ]
        ]
      }
    );
    acq(
      'sq1c',
      ['Comprendre « sachant que »', 'Calculer avec un tableau', 'Calculer avec la formule'],
      [1, 0, 1, 2, 0, 1, 1, 2, 1, 0, 2, 1, 1, 0, 2],
      {
        1: [
          [
            1,
            () => {
              const A = pick([40, 50]),
                a = v4(A * pick([0.6, 0.7, 0.8])),
                B_ = 100 - A,
                c = v4(B_ * pick([0.2, 0.3, 0.4, 0.5]));
              return {
                i: `Une salle de sport compte 100 adhérents. M : « l'adhérent vient le matin » ; N : « l'adhérent nage ».${vtab('M', 'N', a, A - a, c, B_ - c)}On choisit un adhérent au hasard.`,
                q: [
                  X(
                    'Repérer le groupe étudié pour calculer P[M](N).',
                    (f?: any) => [`On étudie seulement les ${f(A)} adhérents qui viennent le matin.`, `Parmi eux, ${f(a)} nagent.`],
                    "M est l'événement connu : on lit seulement la ligne M."
                  ),
                  X('Calculer P[M](N).', (f?: any) => [`P[M](N) = ${q_(f, a, A)} = ${f(v4(a / A))}`], `{${a}|${A}} = ${nf(v4(a / A))}`),
                  X(
                    'Calculer P[¬M](N).',
                    (f?: any) => [`P[¬M](N) = ${q_(f, c, B_)} = ${f(v4(c / B_))}`],
                    `On lit la ligne ¬M : {${c}|${B_}} = ${nf(v4(c / B_))}`
                  ),
                  X(
                    'Comparer les deux groupes.',
                    (f?: any) => [
                      `La natation est plus fréquente chez les adhérents qui viennent ${ou(f, 'le matin', ['le matin', 'à un autre moment'])}.`
                    ],
                    `${nf(v4(a / A))} &gt; ${nf(v4(c / B_))}`
                  )
                ]
              };
            }
          ],
          [
            0,
            () => {
              const p = pick([60, 70, 80]),
                q = pick([20, 30, 40]);
              return {
                i: `Une enquête porte sur les livres numériques. J : « la personne a moins de 25 ans » ; L : « la personne lit des livres numériques ».${dn(`Parmi les moins de 25 ans, ${p} % lisent des livres numériques.<br>Parmi les autres, ${q} % en lisent.`)}`,
                q: [
                  X(
                    'Traduire les deux phrases avec des probabilités.',
                    (f?: any) => [`P[J](L) = ${f(p / 100)}`, `P[¬J](L) = ${f(q / 100)}`],
                    '« Parmi les moins de 25 ans » indique que J est connu.'
                  ),
                  X(
                    'Calculer les probabilités contraires.',
                    (f?: any) => [`P[J](¬L) = ${f(v4(1 - p / 100))}`, `P[¬J](¬L) = ${f(v4(1 - q / 100))}`],
                    br(`1 − ${nf(p / 100)} = ${nf(v4(1 - p / 100))}`, `1 − ${nf(q / 100)} = ${nf(v4(1 - q / 100))}`)
                  ),
                  C(
                    'Quelle phrase correspond à P[L](J) ?',
                    "La probabilité d'avoir moins de 25 ans quand on lit des livres numériques",
                    [
                      'La probabilité de lire des livres numériques quand on a moins de 25 ans',
                      "La probabilité d'avoir moins de 25 ans et de lire des livres numériques",
                      'La probabilité de ne pas lire de livres numériques'
                    ],
                    "L'événement connu est écrit en petit : ici, L."
                  ),
                  X(
                    'Sur 50 personnes de moins de 25 ans, prévoir le nombre de lecteurs de livres numériques.',
                    (f?: any) => [`${f(p / 100)} × 50 = ${f(p / 2)}`],
                    'On applique la probabilité au groupe des moins de 25 ans.'
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const p = pick([0.4, 0.5, 0.8]),
                c = pick([0.3, 0.6, 0.7]),
                r = v4(p * c),
                q = pick([0.6, 0.75]);
              return {
                i: `Une personne utilise une application de recettes. S : « elle cherche une recette sucrée » ; V : « elle regarde la vidéo ».${dn(`P(S) = ${nf(p)} et P(S ∩ V) = ${nf(r)}`)}`,
                q: [
                  X('Appliquer la formule.', (f?: any) => [`P[S](V) = ${q_(f, r, p)}`, `P[S](V) = ${f(c)}`], 'P[S](V) = {P(S ∩ V)|P(S)}'),
                  X(
                    'Écrire le résultat en pourcentage.',
                    (f?: any) => [`Parmi les recherches sucrées, ${f(v4(c * 100))} % mènent à la vidéo.`],
                    `${nf(c)} × 100 = ${nf(v4(c * 100))}`
                  ),
                  N('Calculer P[S](¬V).', v4(1 - c), `1 − ${nf(c)} = ${nf(v4(1 - c))}`),
                  N('Calculer P(¬S).', v4(1 - p), `1 − ${nf(p)} = ${nf(v4(1 - p))}`)
                ]
              };
            }
          ]
        ],
        2: [
          [
            1,
            () => {
              const n = 200,
                A = 80,
                a = pick([48, 56, 60]),
                c = pick([24, 30, 36]);
              return {
                i: `Un garage contrôle ${n} voitures. ${A} voitures ont plus de 10 ans (A). Parmi elles, ${a} ont besoin d'une réparation (R). Parmi les voitures plus récentes, ${c} ont besoin d'une réparation.`,
                q: [
                  X(
                    'Compléter le tableau.',
                    (f?: any) => [
                      croise(
                        ['R', '¬R', 'Total'],
                        [
                          ['A', a, f(A - a), A],
                          ['¬A', c, f(120 - c), f(120)],
                          ['Total', f(a + c), f(200 - a - c), n]
                        ]
                      )
                    ],
                    'On complète par soustraction et par addition.'
                  ),
                  X(
                    'Calculer la probabilité de réparation dans chaque groupe.',
                    (f?: any) => [`P[A](R) = ${f(a / A)}`, `P[¬A](R) = ${f(c / 120)}`],
                    br(`{${a}|80} = ${nf(a / A)}`, `{${c}|120} = ${nf(c / 120)}`)
                  ),
                  X(
                    "Calculer la probabilité qu'une voiture ait plus de 10 ans, sachant qu'elle a besoin d'une réparation.",
                    (f?: any) => [`P[R](A) = ${q_(f, a, a + c)}`],
                    `On étudie maintenant les ${a + c} voitures à réparer.`
                  ),
                  C(
                    'Pourquoi P[A](R) et P[R](A) sont-ils différents ?',
                    "On ne divise pas par l'effectif du même groupe",
                    ['Une des deux valeurs est fausse', 'Le nombre total de voitures a changé', 'On ne lit pas la même case du tableau'],
                    "Le numérateur est le même. Le dénominateur est l'effectif du groupe connu."
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const p = pick([0.4, 0.6]),
                c = pick([0.25, 0.35, 0.45]),
                q = pick([0.5, 0.3]),
                n = 1000;
              return {
                i: `Un site vend des vêtements. ${nf(p * 100)} % des visiteurs utilisent un téléphone (T). Parmi eux, ${nf(c * 100)} % achètent un article (A). Le site reçoit 1 000 visiteurs.`,
                q: [
                  X(
                    "Traduire l'énoncé.",
                    (f?: any) => [`P(T) = ${f(p)}`, `P[T](A) = ${f(c)}`],
                    '« Parmi eux » annonce une probabilité conditionnelle.'
                  ),
                  X('Calculer P(T ∩ A).', (f?: any) => [`${f(p)} × ${f(c)} = ${f(v4(p * c))}`], 'P(T ∩ A) = P(T) × P[T](A)'),
                  X(
                    'Prévoir le nombre de visiteurs de chaque sorte.',
                    (f?: any) => [`Visiteurs sur téléphone : ${f(p * n)}`, `Achats sur téléphone : ${f(v4(p * c * n))}`],
                    br(`${nf(p)} × 1 000 = ${nf(p * n)}`, `${nf(v4(p * c))} × 1 000 = ${nf(v4(p * c * n))}`)
                  ),
                  X(
                    "Calculer le nombre de visiteurs sur téléphone qui n'achètent rien.",
                    (f?: any) => [`${f(p * n)} − ${f(v4(p * c * n))} = ${f(v4(p * n * (1 - c)))}`],
                    'On reste dans le groupe des visiteurs sur téléphone.'
                  )
                ]
              };
            }
          ],
          [
            0,
            () => {
              const n = pick([10, 20]),
                A = n / 2,
                k = n - 4,
                I = seq_(n, (z?: any) => z % 2 === 0 && z > k);
              return {
                i: `On tire au hasard une boule numérotée de 1 à ${n}.<br>A : « le nombre est pair »<br>B : « le nombre est strictement supérieur à ${k} »`,
                q: [
                  X(
                    'Calculer P(A) et P(B), sous forme décimale.',
                    (f?: any) => [`P(A) = ${f(0.5)}`, `P(B) = ${f(4 / n)}`],
                    br(`{${A}|${n}} = 0,5`, `{4|${n}} = ${nf(4 / n)}`)
                  ),
                  X(
                    'On apprend que le nombre est pair. Calculer la probabilité de B.',
                    (f?: any) => [
                      `Issues encore possibles : ${f(A)}`,
                      `Parmi elles, issues qui réalisent B : ${f(I.length)}`,
                      `P[A](B) = ${f(I.length / A)}`
                    ],
                    `Nombres pairs supérieurs à ${k} : ${I.join(' ; ')}`
                  ),
                  X(
                    'On apprend que le nombre est strictement supérieur à ' + k + '. Calculer la probabilité de A.',
                    (f?: any) => [`P[B](A) = ${q_(f, 2, 4)} = ${f(0.5)}`],
                    `Parmi les 4 nombres possibles, 2 sont pairs.`
                  )
                ]
              };
            }
          ]
        ],
        3: [
          [
            1,
            () => {
              const n = 500,
                A = pick([100, 150, 200]),
                p = pick([0.6, 0.7, 0.8]),
                q = pick([0.1, 0.2, 0.3]),
                a = v4(A * p),
                c = v4((n - A) * q);
              return {
                i: `Une plateforme de cours en ligne compte ${n} inscrits. ${A} inscrits ont pris l'option « suivi » (S). ${nf(p * 100)} % des inscrits avec suivi terminent leur cours (T). Sans suivi, ${nf(q * 100)} % terminent leur cours.`,
                q: [
                  X(
                    'Calculer les effectifs.',
                    (f?: any) => [`Avec suivi, cours terminé : ${f(a)}`, `Sans suivi, cours terminé : ${f(c)}`],
                    br(`${nf(p)} × ${A} = ${a}`, `${nf(q)} × ${n - A} = ${c}`)
                  ),
                  X(
                    "Calculer la probabilité qu'un inscrit termine son cours.",
                    (f?: any) => [`P(T) = ${q_(f, a + c, n)} = ${f(v4((a + c) / n))}`],
                    `${a} + ${c} = ${a + c}`
                  ),
                  X(
                    "Un inscrit a terminé son cours. Calculer la probabilité qu'il ait pris l'option « suivi ».",
                    (f?: any) => [`P[T](S) = ${q_(f, a, a + c)}`],
                    `On étudie les ${a + c} inscrits qui ont terminé.`
                  ),
                  C(
                    "Quelle comparaison permet de juger l'effet du suivi ?",
                    'Comparer P[S](T) et P[¬S](T)',
                    ['Comparer P(S) et P(T)', 'Comparer P[T](S) et P[S](T)', 'Comparer P(S ∩ T) et P(T)'],
                    `On compare la réussite dans les deux groupes : ${nf(p)} avec suivi et ${nf(q)} sans suivi.`
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const a = pick([0.4, 0.5]),
                b = pick([0.25, 0.5]),
                i = pick([0.1, 0.15, 0.2]),
                x = v4(i / a),
                y = v4(i / b);
              return {
                i: `Pour une personne choisie au hasard dans un village, on note C : « elle a un chien » et J : « elle a un jardin ».${dn(`P(C) = ${nf(b)} ; P(J) = ${nf(a)} ; P(C ∩ J) = ${nf(i)}`)}`,
                q: [
                  X('Calculer P[J](C).', (f?: any) => [`P[J](C) = ${q_(f, i, a)} = ${f(x)}`], 'J est connu : on divise par P(J).'),
                  X('Calculer P[C](J).', (f?: any) => [`P[C](J) = ${q_(f, i, b)} = ${f(y)}`], 'C est connu : on divise par P(C).'),
                  N('Calculer P(C ∪ J).', v4(a + b - i), `${nf(b)} + ${nf(a)} − ${nf(i)} = ${nf(v4(a + b - i))}`),
                  C(
                    `Quelle phrase traduit P[C](J) = ${nf(y)} ?`,
                    `Parmi les personnes qui ont un chien, ${nf(v4(y * 100))} % ont un jardin`,
                    [
                      `Parmi les personnes qui ont un jardin, ${nf(v4(y * 100))} % ont un chien`,
                      `${nf(v4(y * 100))} % des personnes ont un chien et un jardin`,
                      `${nf(v4(y * 100))} % des personnes ont un jardin`
                    ],
                    "L'événement écrit en petit, C, est le groupe étudié."
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const a1 = 36,
                A = 90,
                b1 = 7,
                B_ = 10,
                s = R(1, 3) * 9;
              return {
                i: `Un restaurant compare deux services. Le midi, ${a1 + s} clients sur ${A} sont satisfaits. Le soir, ${b1} clients sur ${B_} sont satisfaits. M : « le client vient le midi » ; S : « le client est satisfait ».`,
                q: [
                  X(
                    'Calculer la probabilité de satisfaction pour chaque service.',
                    (f?: any) => [`P[M](S) = ${f(v4((a1 + s) / A))}`, `P[¬M](S) = ${f(0.7)}`],
                    br(`{${a1 + s}|90} = ${nf(v4((a1 + s) / A))}`, '{7|10} = 0,7')
                  ),
                  X(
                    'Calculer la probabilité de satisfaction, tous services réunis.',
                    (f?: any) => [`P(S) = ${q_(f, a1 + s + 7, 100)} = ${f(v4((a1 + s + 7) / 100))}`],
                    `${a1 + s} + 7 = ${a1 + s + 7} et 90 + 10 = 100`
                  ),
                  C(
                    `Le gérant affirme : « Il y a ${a1 + s} satisfaits le midi et 7 le soir, donc le midi est meilleur. » Quelle est son erreur ?`,
                    'Il compare des effectifs au lieu de comparer des proportions',
                    ['Il a mal compté les clients', 'Il devait additionner les deux nombres', 'Il devait comparer les nombres de clients mécontents'],
                    "Les deux groupes n'ont pas la même taille : il faut comparer les fréquences."
                  ),
                  X(
                    "Un client satisfait est choisi au hasard. Calculer la probabilité qu'il soit venu le soir.",
                    (f?: any) => [`P[S](¬M) = ${q_(f, 7, a1 + s + 7)}`],
                    `Parmi les ${a1 + s + 7} clients satisfaits, 7 sont venus le soir.`
                  )
                ]
              };
            }
          ]
        ]
      }
    );

    /* ---------- Terminale ---------- */
    const pr = () => [pick([0.3, 0.4, 0.6, 0.7]), pick([0.2, 0.5, 0.8, 0.9]), pick([0.1, 0.3, 0.4])],
      ch4 = (a?: any, b?: any, c?: any) => [a * b, a * (1 - b), (1 - a) * c, (1 - a) * (1 - c)].map(v4),
      pct = (v?: any) => nf(v4(v * 100));
    acq(
      'sqTa',
      ['Lire et compléter un arbre', "Calculer la probabilité d'un chemin", 'Traduire une situation'],
      [0, 1, 0, 0, 2, 1, 0, 2, 0, 1, 1, 2, 1, 1, 1],
      {
        1: [
          [
            0,
            () => {
              const [a, b, c] = pr();
              return {
                i: 'Cet arbre pondéré représente une expérience à deux étapes.',
                f: arb4(a, b, c),
                q: [
                  X(
                    'Lire les probabilités.',
                    (f?: any) => [`P(A) = ${f(a)}`, `P[A](B) = ${f(b)}`, `P[¬A](B) = ${f(c)}`],
                    'La première étape donne P(A). La deuxième étape donne des probabilités conditionnelles.'
                  ),
                  X(
                    'Vérifier la somme des branches.',
                    (f?: any) => [`${nf(a)} + ${f(v4(1 - a))} = ${f(1)}`, `${nf(b)} + ${f(v4(1 - b))} = ${f(1)}`],
                    "La somme des branches qui partent d'un même nœud est 1."
                  ),
                  X('Calculer P(A ∩ B).', (f?: any) => [`${f(a)} × ${f(b)} = ${f(v4(a * b))}`], 'On multiplie le long du chemin A, puis B.'),
                  X(
                    'Calculer P(¬A ∩ B).',
                    (f?: any) => [`${f(v4(1 - a))} × ${f(c)} = ${f(v4((1 - a) * c))}`],
                    'On multiplie le long du chemin ¬A, puis B.'
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const [a, b, c] = pr(),
                [s, A, B_] = pick([
                  [
                    `Un magasin de jouets étudie ses ventes. ${pct(a)} % des clients achètent pour un anniversaire. Parmi eux, ${pct(b)} % demandent un paquet cadeau. Parmi les autres clients, ${pct(c)} % en demandent un.`,
                    'le client achète pour un anniversaire',
                    'le client demande un paquet cadeau'
                  ],
                  [
                    `Un parking étudie ses usagers. ${pct(a)} % des usagers ont un abonnement. Parmi eux, ${pct(b)} % viennent le lundi. Parmi les autres usagers, ${pct(c)} % viennent le lundi.`,
                    "l'usager a un abonnement",
                    "l'usager vient le lundi"
                  ]
                ]);
              return {
                i: `${s}<br>A : « ${A} » ; B : « ${B_} »`,
                q: [
                  X(
                    'Traduire les données.',
                    (f?: any) => [`P(A) = ${f(a)}`, `P[A](B) = ${f(b)}`, `P[¬A](B) = ${f(c)}`],
                    '« Parmi eux » et « parmi les autres » annoncent des probabilités conditionnelles.'
                  ),
                  X(
                    "Calculer les autres branches de l'arbre.",
                    (f?: any) => [`P(¬A) = ${f(v4(1 - a))}`, `P[A](¬B) = ${f(v4(1 - b))}`, `P[¬A](¬B) = ${f(v4(1 - c))}`],
                    "La somme des branches issues d'un même nœud est égale à 1."
                  ),
                  X('Calculer P(A ∩ B).', (f?: any) => [`${f(a)} × ${f(b)} = ${f(v4(a * b))}`], 'P(A ∩ B) = P(A) × P[A](B)'),
                  C(
                    'Que signifie A ∩ B ?',
                    `« ${A[0].toUpperCase() + A.slice(1)} et ${B_.replace(/^le client |^l'usager /, '')} »`,
                    [
                      `« ${A[0].toUpperCase() + A.slice(1)} ou ${B_.replace(/^le client |^l'usager /, '')} »`,
                      `« ${B_[0].toUpperCase() + B_.slice(1)} »`,
                      `« ${A[0].toUpperCase() + A.slice(1)} »`
                    ],
                    'Les deux événements se produisent.'
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const [a, b, c] = pr(),
                K_ = ch4(a, b, c);
              return {
                i: `On connaît les probabilités suivantes :${dn(`P(A) = ${nf(a)} ; P[A](B) = ${nf(b)} ; P[¬A](B) = ${nf(c)}`)}`,
                f: arb4(a, b, c, { q1: 1, q2: 1 }),
                q: [
                  X(
                    'Trouver les probabilités de la première étape, de haut en bas.',
                    (f?: any) => [`Branche A : ${f(a)}`, `Branche ¬A : ${f(v4(1 - a))}`],
                    `1 − ${nf(a)} = ${nf(v4(1 - a))}`
                  ),
                  X(
                    'Trouver les probabilités de la deuxième étape, de haut en bas.',
                    (f?: any) => [`Depuis A : ${f(b)} puis ${f(v4(1 - b))}`, `Depuis ¬A : ${f(c)} puis ${f(v4(1 - c))}`],
                    'Depuis chaque nœud, la somme est égale à 1.'
                  ),
                  X(
                    'Calculer la probabilité des deux chemins qui partent de A.',
                    (f?: any) => [`P(A ∩ B) = ${f(K_[0])}`, `P(A ∩ ¬B) = ${f(K_[1])}`],
                    br(`${nf(a)} × ${nf(b)} = ${nf(K_[0])}`, `${nf(a)} × ${nf(v4(1 - b))} = ${nf(K_[1])}`)
                  ),
                  X(
                    'Vérifier ces résultats.',
                    (f?: any) => [`P(A ∩ B) + P(A ∩ ¬B) = ${f(a)}`],
                    `On retrouve P(A) : ${nf(K_[0])} + ${nf(K_[1])} = ${nf(a)}`
                  )
                ]
              };
            }
          ]
        ],
        2: [
          [
            1,
            () => {
              const [a, b, c] = pr(),
                K_ = ch4(a, b, c),
                n = 1000;
              return {
                i: `Une usine utilise deux machines. La machine 1 fabrique ${pct(a)} % des pièces. ${pct(b)} % des pièces de la machine 1 sont bleues. ${pct(c)} % des pièces de la machine 2 sont bleues.<br>A : « la pièce vient de la machine 1 » ; B : « la pièce est bleue »`,
                q: [
                  X(
                    'Calculer les quatre probabilités.',
                    (f?: any) => [`P(A ∩ B) = ${f(K_[0])}`, `P(A ∩ ¬B) = ${f(K_[1])}`, `P(¬A ∩ B) = ${f(K_[2])}`, `P(¬A ∩ ¬B) = ${f(K_[3])}`],
                    br(
                      `${nf(a)} × ${nf(b)} = ${nf(K_[0])}`,
                      `${nf(a)} × ${nf(v4(1 - b))} = ${nf(K_[1])}`,
                      `${nf(v4(1 - a))} × ${nf(c)} = ${nf(K_[2])}`,
                      `${nf(v4(1 - a))} × ${nf(v4(1 - c))} = ${nf(K_[3])}`
                    )
                  ),
                  X(
                    'Contrôler les calculs.',
                    (f?: any) => [`Somme des quatre probabilités : ${f(1)}`],
                    'Les quatre chemins représentent toutes les issues.'
                  ),
                  X(
                    'Prévoir les quantités pour 1 000 pièces.',
                    (f?: any) => [`Pièces bleues de la machine 1 : ${f(v4(K_[0] * n))}`, `Pièces bleues de la machine 2 : ${f(v4(K_[2] * n))}`],
                    br(`${nf(K_[0])} × 1 000 = ${nf(v4(K_[0] * n))}`, `${nf(K_[2])} × 1 000 = ${nf(v4(K_[2] * n))}`)
                  ),
                  X(
                    'Trouver la catégorie la plus fréquente.',
                    (f?: any) => [`Sa probabilité est ${f(Math.max(...K_))}.`],
                    'On compare les probabilités des quatre chemins.'
                  )
                ]
              };
            }
          ],
          [
            0,
            () => {
              const A = pick([80, 120]),
                n = 200,
                x = pick([0.25, 0.5, 0.75]),
                y = pick([0.2, 0.3, 0.6]),
                a = v4(A * x),
                c = v4((n - A) * y);
              return {
                i: `Un hôtel interroge ${n} clients. A : « le client vient pour le travail » ; B : « le client prend le petit-déjeuner ».${vtab('A', 'B', a, A - a, c, n - A - c)}On veut construire un arbre qui commence par A.`,
                q: [
                  X(
                    'Calculer les probabilités de la première étape.',
                    (f?: any) => [`P(A) = ${f(A / n)}`, `P(¬A) = ${f(v4(1 - A / n))}`],
                    `{${A}|200} = ${nf(A / n)}`
                  ),
                  X(
                    'Calculer les probabilités des branches issues de A.',
                    (f?: any) => [`P[A](B) = ${f(x)}`, `P[A](¬B) = ${f(v4(1 - x))}`],
                    `On lit la ligne A : {${a}|${A}} = ${nf(x)}`
                  ),
                  X(
                    'Calculer les probabilités des branches issues de ¬A.',
                    (f?: any) => [`P[¬A](B) = ${f(y)}`, `P[¬A](¬B) = ${f(v4(1 - y))}`],
                    `On lit la ligne ¬A : {${c}|${n - A}} = ${nf(y)}`
                  ),
                  X(
                    'Vérifier un chemin avec le tableau.',
                    (f?: any) => [
                      `Avec l'arbre : ${f(A / n)} × ${f(x)} = ${f(v4((A / n) * x))}`,
                      `Avec le tableau : {${f(a)}|200} = ${f(v4(a / n))}`
                    ],
                    'Les deux méthodes donnent P(A ∩ B).'
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const p = pick([0.6, 0.7, 0.8]),
                a = pick([0.9, 0.8]),
                b = pick([0.3, 0.4, 0.5]);
              return {
                i: `Un arrosage automatique dépend de la météo. La probabilité d'un jour sec est ${nf(p)}. Un jour sec, l'arrosage démarre avec la probabilité ${nf(a)}. Un jour de pluie, il démarre quand même avec la probabilité ${nf(v4(1 - a))}.<br>S : « le jour est sec » ; D : « l'arrosage démarre »`,
                q: [
                  X(
                    "Traduire l'énoncé.",
                    (f?: any) => [`P(S) = ${f(p)}`, `P[S](D) = ${f(a)}`, `P[¬S](D) = ${f(v4(1 - a))}`],
                    "La météo est la première étape. L'arrosage est la deuxième."
                  ),
                  C(
                    "Quel chemin correspond à une erreur de l'arrosage un jour sec ?",
                    'S puis ¬D',
                    ['S puis D', '¬S puis D', '¬S puis ¬D'],
                    "Le jour est sec, mais l'arrosage ne démarre pas."
                  ),
                  N('Calculer la probabilité de ce chemin.', v4(p * (1 - a)), `P(S ∩ ¬D) = ${nf(p)} × ${nf(v4(1 - a))} = ${nf(v4(p * (1 - a)))}`),
                  N(
                    "Calculer la probabilité que l'arrosage démarre un jour de pluie : P(¬S ∩ D).",
                    v4((1 - p) * (1 - a)),
                    `${nf(v4(1 - p))} × ${nf(v4(1 - a))} = ${nf(v4((1 - p) * (1 - a)))}`
                  ),
                  N(
                    'Prévoir le nombre de jours secs sans arrosage, sur 100 jours.',
                    v4(100 * p * (1 - a)),
                    `${nf(v4(p * (1 - a)))} × 100 = ${nf(v4(100 * p * (1 - a)))}`
                  )
                ]
              };
            }
          ]
        ],
        3: [
          [
            1,
            () => {
              const a = pick([0.4, 0.5, 0.8]),
                b = pick([0.3, 0.6, 0.7]),
                c = pick([0.2, 0.4]),
                K_ = ch4(a, b, c);
              return {
                i: `Dans un arbre qui commence par A puis se poursuit par B, on connaît :${dn(`P(A) = ${nf(a)} ; P(A ∩ B) = ${nf(K_[0])} ; P(¬A ∩ B) = ${nf(K_[2])}`)}`,
                q: [
                  X(
                    'Calculer P[A](B).',
                    (f?: any) => [`P[A](B) = ${q_(f, K_[0], a)} = ${f(b)}`],
                    'P(A ∩ B) = P(A) × P[A](B), donc on divise par P(A).'
                  ),
                  N('Calculer P(¬A).', v4(1 - a), `1 − ${nf(a)} = ${nf(v4(1 - a))}`),
                  X(
                    'Calculer P[¬A](B).',
                    (f?: any) => [`P[¬A](B) = ${q_(f, K_[2], v4(1 - a))} = ${f(c)}`],
                    `{${nf(K_[2])}|${nf(v4(1 - a))}} = ${nf(c)}`
                  ),
                  X(
                    'Calculer la probabilité des deux autres chemins.',
                    (f?: any) => [`P(A ∩ ¬B) = ${f(K_[1])}`, `P(¬A ∩ ¬B) = ${f(K_[3])}`],
                    br(`${nf(a)} − ${nf(K_[0])} = ${nf(K_[1])}`, `${nf(v4(1 - a))} − ${nf(K_[2])} = ${nf(K_[3])}`)
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const p = pick([0.05, 0.1, 0.2]),
                s = pick([0.9, 0.8]),
                e = pick([0.1, 0.05]),
                n = 10000;
              return {
                i: `Un scanner contrôle ${nf(n)} colis. ${pct(p)} % des colis sont abîmés. Le scanner signale ${pct(s)} % des colis abîmés. Il signale aussi, par erreur, ${pct(e)} % des colis en bon état.<br>A : « le colis est abîmé » ; S : « le scanner signale le colis »`,
                q: [
                  X(
                    "Traduire l'énoncé.",
                    (f?: any) => [`P(A) = ${f(p)}`, `P[A](S) = ${f(s)}`, `P[¬A](S) = ${f(e)}`],
                    '« Des colis abîmés » et « des colis en bon état » désignent le groupe étudié.'
                  ),
                  N(
                    "Calculer la probabilité qu'un colis soit abîmé et non signalé.",
                    v4(p * (1 - s)),
                    `P(A ∩ ¬S) = ${nf(p)} × ${nf(v4(1 - s))} = ${nf(v4(p * (1 - s)))}`
                  ),
                  N(
                    "Calculer la probabilité qu'un colis soit en bon état et signalé par erreur.",
                    v4((1 - p) * e),
                    `P(¬A ∩ S) = ${nf(v4(1 - p))} × ${nf(e)} = ${nf(v4((1 - p) * e))}`
                  ),
                  X(
                    "Prévoir le nombre d'erreurs du scanner.",
                    (f?: any) => [
                      `Colis abîmés non signalés : ${f(v4(n * p * (1 - s)))}`,
                      `Colis en bon état signalés : ${f(v4(n * (1 - p) * e))}`,
                      `Total des erreurs : ${f(v4(n * (p * (1 - s) + (1 - p) * e)))}`
                    ],
                    'On multiplie chaque probabilité par 10 000, puis on additionne.'
                  )
                ]
              };
            }
          ],
          [
            0,
            () => {
              const a = pick([0.4, 0.6]),
                b = pick([0.7, 0.9]),
                c = pick([0.2, 0.3]);
              return {
                i: `Un élève a construit cet arbre :${dn(`Première étape : ${nf(a)} pour A et ${nf(a)} pour ¬A<br>Depuis A : ${nf(b)} pour B et ${nf(v4(1 - b))} pour ¬B<br>Depuis ¬A : ${nf(c)} pour B et ${nf(v4(1 - c))} pour ¬B`)}On sait que P(A) = ${nf(a)} est juste.`,
                q: [
                  C(
                    "Où se trouve l'erreur ?",
                    'Dans la première étape',
                    ['Dans les branches issues de A', 'Dans les branches issues de ¬A', "Il n'y a pas d'erreur"],
                    `${nf(a)} + ${nf(a)} = ${nf(v4(2 * a))}, alors que la somme doit être égale à 1.`
                  ),
                  N('Corriger la probabilité de ¬A.', v4(1 - a), `1 − ${nf(a)} = ${nf(v4(1 - a))}`),
                  X(
                    "Calculer deux chemins avec l'arbre corrigé.",
                    (f?: any) => [`P(A ∩ B) = ${f(v4(a * b))}`, `P(¬A ∩ B) = ${f(v4((1 - a) * c))}`],
                    br(`${nf(a)} × ${nf(b)} = ${nf(v4(a * b))}`, `${nf(v4(1 - a))} × ${nf(c)} = ${nf(v4((1 - a) * c))}`)
                  ),
                  X(
                    "Calculer l'erreur que l'élève aurait faite sur P(¬A ∩ B).",
                    (f?: any) => [`Avec son arbre : ${f(v4(a * c))}`, `Écart avec la bonne valeur : ${f(v4(Math.abs(a * c - (1 - a) * c)))}`],
                    `${nf(a)} × ${nf(c)} = ${nf(v4(a * c))}`
                  )
                ]
              };
            }
          ]
        ]
      }
    );
    acq(
      'sqTb',
      ['Choisir les bons chemins', 'Calculer une probabilité totale', "Calculer une probabilité en remontant l'arbre"],
      [1, 1, 0, 1, 2, 1, 1, 1, 2, 0, 2, 1, 1, 2, 2],
      {
        1: [
          [
            1,
            () => {
              const [a, b, c] = pr(),
                K_ = ch4(a, b, c),
                t = v4(K_[0] + K_[2]);
              return {
                i: 'Cet arbre pondéré représente une expérience à deux étapes. On cherche P(B).',
                f: arb4(a, b, c),
                q: [
                  C(
                    'Quels chemins mènent à B ?',
                    'A puis B, et ¬A puis B',
                    ['A puis B seulement', 'A puis B, et A puis ¬B', '¬A puis B seulement'],
                    'B apparaît au bout de deux chemins.'
                  ),
                  X(
                    'Calculer la probabilité de chacun de ces chemins.',
                    (f?: any) => [`P(A ∩ B) = ${f(a)} × ${f(b)} = ${f(K_[0])}`, `P(¬A ∩ B) = ${f(v4(1 - a))} × ${f(c)} = ${f(K_[2])}`],
                    'On multiplie le long de chaque chemin.'
                  ),
                  X('Calculer P(B).', (f?: any) => [`P(B) = ${f(K_[0])} + ${f(K_[2])} = ${f(t)}`], 'On additionne les probabilités des chemins.'),
                  N('Calculer P(¬B).', v4(1 - t), `1 − ${nf(t)} = ${nf(v4(1 - t))}`)
                ]
              };
            }
          ],
          [
            1,
            () => {
              const p = pick([0.4, 0.5, 0.6]),
                x = R(2, 4),
                y = R(5, 8);
              return {
                i: `On choisit un sac au hasard. Le sac rouge est choisi avec la probabilité ${nf(p)}, sinon on choisit le sac bleu. Le sac rouge contient ${x} bons d'achat sur 10 enveloppes. Le sac bleu en contient ${y} sur 10. On tire ensuite une enveloppe.<br>R : « le sac est rouge » ; G : « on gagne un bon »`,
                q: [
                  X(
                    "Traduire l'énoncé.",
                    (f?: any) => [`P(R) = ${f(p)}`, `P[R](G) = ${f(x / 10)}`, `P[¬R](G) = ${f(y / 10)}`],
                    'Le contenu de chaque sac donne une probabilité conditionnelle.'
                  ),
                  N('Calculer P(R ∩ G).', v4((p * x) / 10), `${nf(p)} × ${nf(x / 10)} = ${nf(v4((p * x) / 10))}`),
                  N('Calculer P(¬R ∩ G).', v4(((1 - p) * y) / 10), `${nf(v4(1 - p))} × ${nf(y / 10)} = ${nf(v4(((1 - p) * y) / 10))}`),
                  N(
                    'Calculer la probabilité de gagner un bon.',
                    v4((p * x + (1 - p) * y) / 10),
                    `${nf(v4((p * x) / 10))} + ${nf(v4(((1 - p) * y) / 10))} = ${nf(v4((p * x + (1 - p) * y) / 10))}`
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const t = pick([0.5, 0.4, 0.8]),
                q = pick([0.25, 0.6, 0.75]),
                i = v4(t * q),
                j = v4(t - i);
              return {
                i: `Un arbre commence par A, puis se poursuit par B. On a déjà calculé :${dn(`P(A ∩ B) = ${nf(i)} et P(¬A ∩ B) = ${nf(j)}`)}`,
                q: [
                  X('Calculer P(B).', (f?: any) => [`${f(i)} + ${f(j)} = ${f(t)}`], 'On additionne les chemins qui mènent à B.'),
                  X('Calculer P[B](A).', (f?: any) => [`P[B](A) = ${q_(f, i, t)} = ${f(q)}`], 'B est connu : on divise par P(B).'),
                  N('Calculer P[B](¬A).', v4(1 - q), `1 − ${nf(q)} = ${nf(v4(1 - q))}`),
                  C(
                    'Que signifie P[B](A) ?',
                    'La probabilité de A quand B est réalisé',
                    ['La probabilité de B quand A est réalisé', 'La probabilité de A et B', 'La probabilité de B'],
                    "L'événement connu est écrit en petit."
                  )
                ]
              };
            }
          ]
        ],
        2: [
          [
            2,
            () => {
              const [p, x, y, t] = pick(
                  [
                    [0.6, 0.5, 0.25, 0.4],
                    [0.5, 0.8, 0.2, 0.5],
                    [0.8, 0.5, 0.5, 0.5],
                    [0.4, 0.5, 0.5, 0.5],
                    [0.2, 0.6, 0.1, 0.2]
                  ].filter((z?: any) => Math.abs(z[0] * z[1] + (1 - z[0]) * z[2] - z[3]) < 1e-9)
                ),
                i = v4(p * x);
              return {
                i: `Une radio diffuse des chansons françaises et étrangères. ${pct(p)} % des chansons sont françaises. ${pct(x)} % des chansons françaises sont récentes. ${pct(y)} % des chansons étrangères sont récentes. On écoute une chanson au hasard.<br>F : « la chanson est française » ; N : « la chanson est récente »`,
                q: [
                  X(
                    'Calculer la probabilité des chemins utiles.',
                    (f?: any) => [`P(F ∩ N) = ${f(i)}`, `P(¬F ∩ N) = ${f(v4((1 - p) * y))}`],
                    br(`${nf(p)} × ${nf(x)} = ${nf(i)}`, `${nf(v4(1 - p))} × ${nf(y)} = ${nf(v4((1 - p) * y))}`)
                  ),
                  N('Calculer la probabilité que la chanson soit récente.', t, `${nf(i)} + ${nf(v4((1 - p) * y))} = ${nf(t)}`),
                  X(
                    "La chanson est récente. Calculer la probabilité qu'elle soit française.",
                    (f?: any) => [`P[N](F) = ${q_(f, i, t)} = ${f(v4(i / t))}`],
                    'On divise P(F ∩ N) par P(N).'
                  ),
                  X(
                    'Comparer avec la probabilité de départ.',
                    (f?: any) => [
                      `P(F) = ${f(p)}`,
                      `Savoir que la chanson est récente ${ou(f, i / t > p + 1e-9 ? 'augmente' : i / t < p - 1e-9 ? 'diminue' : 'ne change pas', ['augmente', 'diminue', 'ne change pas'])} la probabilité qu'elle soit française.`
                    ],
                    `${nf(p)} avant l'information, ${nf(v4(i / t))} après.`
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const [a, b, c] = pr(),
                K_ = ch4(a, b, c),
                t = v4(K_[0] + K_[2]),
                n = 2000;
              return {
                i: `Une ville compte ${nf(n)} logements. ${pct(a)} % sont des appartements. ${pct(b)} % des appartements ont un balcon. ${pct(c)} % des autres logements ont un balcon.<br>A : « le logement est un appartement » ; B : « le logement a un balcon »`,
                q: [
                  X(
                    'Calculer les probabilités des chemins qui mènent à B.',
                    (f?: any) => [`P(A ∩ B) = ${f(K_[0])}`, `P(¬A ∩ B) = ${f(K_[2])}`],
                    br(`${nf(a)} × ${nf(b)} = ${nf(K_[0])}`, `${nf(v4(1 - a))} × ${nf(c)} = ${nf(K_[2])}`)
                  ),
                  N('Calculer P(B).', t, `${nf(K_[0])} + ${nf(K_[2])} = ${nf(t)}`),
                  N('Prévoir le nombre de logements avec un balcon.', v4(t * n), `${nf(t)} × ${nf(n)} = ${nf(v4(t * n))}`),
                  N('Prévoir le nombre de logements sans balcon.', v4((1 - t) * n), `${nf(n)} − ${nf(v4(t * n))} = ${nf(v4((1 - t) * n))}`)
                ]
              };
            }
          ],
          [
            0,
            () => {
              const [a, b, c] = pr(),
                K_ = ch4(a, b, c);
              return {
                i: 'Cet arbre pondéré représente une expérience à deux étapes.',
                f: arb4(a, b, c),
                q: [
                  Y(
                    'Associer chaque probabilité aux chemins utiles. Les chemins sont numérotés de 1 à 4, de haut en bas.',
                    [
                      ['P(B)', 'Chemins 1 et 3'],
                      ['P(¬B)', 'Chemins 2 et 4'],
                      ['P(A)', 'Chemins 1 et 2'],
                      ['P(A ∩ B)', 'Chemin 1']
                    ],
                    "On cherche les chemins qui passent par l'événement demandé."
                  ),
                  X(
                    'Calculer P(¬B) avec les chemins.',
                    (f?: any) => [`Chemin 2 : ${f(K_[1])}`, `Chemin 4 : ${f(K_[3])}`, `P(¬B) = ${f(v4(K_[1] + K_[3]))}`],
                    br(`${nf(a)} × ${nf(v4(1 - b))} = ${nf(K_[1])}`, `${nf(v4(1 - a))} × ${nf(v4(1 - c))} = ${nf(K_[3])}`)
                  ),
                  N('En déduire P(B).', v4(K_[0] + K_[2]), `1 − ${nf(v4(K_[1] + K_[3]))} = ${nf(v4(K_[0] + K_[2]))}`),
                  C(
                    `Un élève écrit P(B) = ${nf(b)} + ${nf(c)}. Quelle est son erreur ?`,
                    'Il oublie les probabilités de la première étape',
                    ['Il fallait multiplier ces deux nombres', 'Il a choisi les mauvais chemins', 'Il fallait soustraire ces deux nombres'],
                    "Il faut d'abord multiplier le long de chaque chemin."
                  )
                ]
              };
            }
          ]
        ],
        3: [
          [
            2,
            () => {
              const p = pick([0.02, 0.05, 0.1]),
                s = pick([0.9, 0.95]),
                e = pick([0.05, 0.1]),
                i = v4(p * s),
                t = v4(i + (1 - p) * e),
                n = 10000;
              return {
                i: `Un test recherche une allergie. ${pct(p)} % de la population est allergique. Le test est positif pour ${pct(s)} % des personnes allergiques et pour ${pct(e)} % des personnes non allergiques.<br>A : « la personne est allergique » ; T : « le test est positif »`,
                q: [
                  X(
                    'Calculer P(A ∩ T) et P(¬A ∩ T).',
                    (f?: any) => [`P(A ∩ T) = ${f(i)}`, `P(¬A ∩ T) = ${f(v4((1 - p) * e))}`],
                    br(`${nf(p)} × ${nf(s)} = ${nf(i)}`, `${nf(v4(1 - p))} × ${nf(e)} = ${nf(v4((1 - p) * e))}`)
                  ),
                  N('Calculer P(T).', t, `${nf(i)} + ${nf(v4((1 - p) * e))} = ${nf(t)}`),
                  X(
                    "Le test d'une personne est positif. Calculer la probabilité qu'elle soit allergique, arrondie au centième.",
                    (f?: any) => [`P[T](A) = ${q_(f, i, t)} ${env(i / t)} ${f(rnd(i / t, 2))}`],
                    `{${nf(i)}|${nf(t)}} ${env(i / t)} ${nf(rnd(i / t, 2))}`
                  ),
                  X(
                    'Prévoir les résultats pour 10 000 personnes.',
                    (f?: any) => [`Tests positifs : ${f(v4(t * n))}`, `Personnes allergiques avec un test positif : ${f(v4(i * n))}`],
                    br(`${nf(t)} × 10 000 = ${nf(v4(t * n))}`, `${nf(i)} × 10 000 = ${nf(v4(i * n))}`)
                  ),
                  C(
                    'Pourquoi un test positif ne suffit-il pas pour conclure ?',
                    'Beaucoup de tests positifs viennent de personnes non allergiques',
                    ["Le test ne détecte jamais l'allergie", 'La population est trop petite', 'Le test est positif pour tout le monde'],
                    `Sur ${nf(v4(t * n))} tests positifs, ${nf(v4((1 - p) * e * n))} viennent de personnes non allergiques.`
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const a = pick([0.4, 0.5, 0.6]),
                b = pick([0.3, 0.5]),
                c = pick([0.8, 0.7]),
                t = v4(a * b + (1 - a) * c);
              return {
                i: `On sait que :${dn(`P(A) = ${nf(a)} ; P[A](B) = ${nf(b)} ; P(B) = ${nf(t)}`)}`,
                q: [
                  N('Calculer P(A ∩ B).', v4(a * b), `${nf(a)} × ${nf(b)} = ${nf(v4(a * b))}`),
                  X('En déduire P(¬A ∩ B).', (f?: any) => [`${f(t)} − ${f(v4(a * b))} = ${f(v4((1 - a) * c))}`], 'P(B) = P(A ∩ B) + P(¬A ∩ B)'),
                  X(
                    'Calculer P[¬A](B).',
                    (f?: any) => [`P[¬A](B) = ${q_(f, v4((1 - a) * c), v4(1 - a))} = ${f(c)}`],
                    `On divise par P(¬A) = ${nf(v4(1 - a))}.`
                  ),
                  X(
                    "Terminer l'arbre.",
                    (f?: any) => [`P[A](¬B) = ${f(v4(1 - b))}`, `P[¬A](¬B) = ${f(v4(1 - c))}`],
                    "La somme des branches issues d'un même nœud est égale à 1."
                  )
                ]
              };
            }
          ],
          [
            2,
            () => {
              const p = pick([0.3, 0.4]),
                x = pick([0.05, 0.1]),
                y = pick([0.02, 0.04]),
                i = v4(p * x),
                j = v4((1 - p) * y),
                t = v4(i + j);
              return {
                i: `Un traiteur commande ses plats à deux cuisines. La cuisine 1 fournit ${pct(p)} % des plats et ${pct(x)} % de ses plats arrivent en retard. La cuisine 2 fournit les autres plats et ${pct(y)} % de ses plats arrivent en retard.<br>U : « le plat vient de la cuisine 1 » ; R : « le plat arrive en retard »`,
                q: [
                  X(
                    'Calculer la probabilité de chaque chemin qui mène à R.',
                    (f?: any) => [`P(U ∩ R) = ${f(i)}`, `P(¬U ∩ R) = ${f(j)}`],
                    br(`${nf(p)} × ${nf(x)} = ${nf(i)}`, `${nf(v4(1 - p))} × ${nf(y)} = ${nf(j)}`)
                  ),
                  N("Calculer la probabilité qu'un plat arrive en retard.", t, `${nf(i)} + ${nf(j)} = ${nf(t)}`),
                  X(
                    "Un plat arrive en retard. Calculer la probabilité qu'il vienne de chaque cuisine, arrondie au centième.",
                    (f?: any) => [`P[R](U) ${env(i / t)} ${f(rnd(i / t, 2))}`, `P[R](¬U) ${env(i / t)} ${f(rnd(1 - rnd(i / t, 2), 2))}`],
                    br(`{${nf(i)}|${nf(t)}} ${env(i / t)} ${nf(rnd(i / t, 2))}`, `1 − ${nf(rnd(i / t, 2))} = ${nf(rnd(1 - rnd(i / t, 2), 2))}`)
                  ),
                  X(
                    "Trouver l'origine la plus probable du retard.",
                    (f?: any) => [`C'est la cuisine ${ou(f, i > j ? '1' : '2', ['1', '2'])}.`],
                    `${nf(Math.max(i, j))} &gt; ${nf(Math.min(i, j))}`
                  )
                ]
              };
            }
          ]
        ]
      }
    );
    acq(
      'sqTc',
      ['Reconnaître des événements indépendants', 'Répéter des épreuves', 'Utiliser « au moins un »'],
      [0, -1, -1, 1, 2, 0, 2, 1, 1, 0, 0, 0, 2, 1, 1],
      {
        1: [
          [
            0,
            () => {
              const a = pick([0.4, 0.5, 0.6]),
                b = pick([0.2, 0.3, 0.7]),
                o = alea() < 0.5,
                i = o ? v4(a * b) : v4(a * b + 0.05);
              return {
                i: `Un musée étudie ses visiteurs. A : « le visiteur prend un audioguide » ; B : « le visiteur achète un souvenir ».${dn(`P(A) = ${nf(a)} ; P(B) = ${nf(b)} ; P(A ∩ B) = ${nf(i)}`)}`,
                q: [
                  X(
                    'Calculer le produit des probabilités.',
                    (f?: any) => [`P(A) × P(B) = ${f(a)} × ${f(b)} = ${f(v4(a * b))}`],
                    `${nf(a)} × ${nf(b)} = ${nf(v4(a * b))}`
                  ),
                  X(
                    'Comparer avec P(A ∩ B), puis conclure.',
                    (f?: any) => [`P(A ∩ B) = ${f(i)}`, `A et B ${ou(f, o ? 'sont' : 'ne sont pas', ['sont', 'ne sont pas'])} indépendants.`],
                    o ? 'Les deux nombres sont égaux.' : `${nf(v4(a * b))} est différent de ${nf(i)}.`
                  ),
                  X('Calculer P[A](B).', (f?: any) => [`P[A](B) = ${q_(f, i, a)}`], 'On divise P(A ∩ B) par P(A).'),
                  C(
                    'Quelle égalité est vraie quand A et B sont indépendants ?',
                    'P[A](B) = P(B)',
                    ['P[A](B) = P(A)', 'P(A ∩ B) = 0', 'P(A) = P(B)'],
                    'Savoir que A est réalisé ne change pas la probabilité de B.'
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const p = pick([0.6, 0.7, 0.8, 0.9]),
                q = v4(1 - p);
              return {
                i: `Un joueur réussit un lancer franc avec la probabilité ${nf(p)}. Il tire deux fois. Les deux lancers sont indépendants. On note R : « réussi » et M : « manqué ».`,
                q: [
                  N('Calculer la probabilité de manquer un lancer.', q, `1 − ${nf(p)} = ${nf(q)}`),
                  X(
                    'Calculer la probabilité de réussir les deux lancers.',
                    (f?: any) => [`${f(p)} × ${f(p)} = ${f(v4(p * p))}`],
                    'Les épreuves sont indépendantes : on multiplie.'
                  ),
                  X(
                    'Calculer la probabilité de manquer les deux lancers.',
                    (f?: any) => [`${f(q)} × ${f(q)} = ${f(v4(q * q))}`],
                    'On multiplie le long du chemin M M.'
                  ),
                  N('Calculer la probabilité de réussir le premier et de manquer le deuxième.', v4(p * q), `${nf(p)} × ${nf(q)} = ${nf(v4(p * q))}`)
                ]
              };
            }
          ],
          [
            2,
            () => {
              const p = pick([0.1, 0.2, 0.3]),
                q = v4(1 - p);
              return {
                i: `Deux ascenseurs fonctionnent de façon indépendante. Chaque jour, chacun tombe en panne avec la probabilité ${nf(p)}. On s'intéresse à l'événement « au moins un ascenseur est en panne ».`,
                q: [
                  C(
                    "Quel est l'événement contraire ?",
                    "« Aucun ascenseur n'est en panne »",
                    ['« Les deux ascenseurs sont en panne »', '« Un seul ascenseur est en panne »', '« Au plus un ascenseur est en panne »'],
                    'Le contraire de « au moins un » est « aucun ».'
                  ),
                  N("Calculer la probabilité qu'un ascenseur fonctionne.", q, `1 − ${nf(p)} = ${nf(q)}`),
                  X(
                    "Calculer la probabilité qu'aucun ascenseur ne soit en panne.",
                    (f?: any) => [`${f(q)} × ${f(q)} = ${f(v4(q * q))}`],
                    'Les deux ascenseurs fonctionnent.'
                  ),
                  X(
                    "Calculer la probabilité qu'au moins un ascenseur soit en panne.",
                    (f?: any) => [`1 − ${f(v4(q * q))} = ${f(v4(1 - q * q))}`],
                    'On soustrait la probabilité de « aucun » à 1.'
                  )
                ]
              };
            }
          ]
        ],
        2: [
          [
            1,
            () => {
              const r = R(4, 7),
                n = 10;
              return {
                i: `Un paquet contient 10 bonbons : ${r} à la cerise et ${n - r} au citron. On prend un bonbon au hasard, on le mange, puis on en prend un deuxième. On note C : « cerise » et L : « citron ».`,
                q: [
                  C(
                    'Les deux tirages sont-ils indépendants ?',
                    'Non, car le contenu du paquet change après le premier tirage',
                    ['Oui, car on tire au hasard', 'Oui, car les bonbons ont la même taille', "Non, car il y a plus d'un parfum"],
                    'Le tirage est sans remise.'
                  ),
                  X(
                    'Calculer les probabilités du premier tirage, puis du deuxième si le premier bonbon est à la cerise.',
                    (f?: any) => [`Premier bonbon à la cerise : ${q_(f, r, 10)}`, `Deuxième bonbon à la cerise : ${q_(f, r - 1, 9)}`],
                    `Après une cerise, il reste ${r - 1} bonbons à la cerise sur 9.`
                  ),
                  X(
                    "Calculer la probabilité d'obtenir deux bonbons à la cerise.",
                    (f?: any) => [`P = ${q_(f, r * (r - 1), 90)}`],
                    `{${r}|10} × {${r - 1}|9} = {${r * (r - 1)}|90}`
                  ),
                  X(
                    "Calculer la probabilité d'obtenir une cerise, puis un citron.",
                    (f?: any) => [`P = ${q_(f, r * (n - r), 90)}`],
                    `{${r}|10} × {${n - r}|9} = {${r * (n - r)}|90}`
                  ),
                  X(
                    "Calculer la probabilité d'obtenir deux citrons.",
                    (f?: any) => [`P = ${q_(f, (n - r) * (n - r - 1), 90)}`],
                    `{${n - r}|10} × {${n - r - 1}|9} = {${(n - r) * (n - r - 1)}|90}`
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const p = pick([0.2, 0.3, 0.4]),
                q = v4(1 - p);
              return {
                i: `Un feu tricolore est rouge avec la probabilité ${nf(p)}. Une personne passe devant deux feux qui fonctionnent de façon indépendante, avec la même probabilité. On note R : « le feu est rouge ».`,
                q: [
                  X(
                    'Calculer la probabilité des quatre chemins.',
                    (f?: any) => [
                      `R puis R : ${f(v4(p * p))}`,
                      `R puis ¬R : ${f(v4(p * q))}`,
                      `¬R puis R : ${f(v4(q * p))}`,
                      `¬R puis ¬R : ${f(v4(q * q))}`
                    ],
                    `P(¬R) = ${nf(q)}. On multiplie le long de chaque chemin.`
                  ),
                  X(
                    "Calculer la probabilité d'avoir exactement un feu rouge.",
                    (f?: any) => [`${f(v4(p * q))} + ${f(v4(q * p))} = ${f(v4(2 * p * q))}`],
                    'Deux chemins conviennent.'
                  ),
                  N("Calculer la probabilité d'avoir au moins un feu rouge.", v4(1 - q * q), `1 − ${nf(v4(q * q))} = ${nf(v4(1 - q * q))}`),
                  N(
                    "La personne fait ce trajet 200 fois dans l'année. Prévoir le nombre de trajets sans feu rouge.",
                    v4(200 * q * q),
                    `${nf(v4(q * q))} × 200 = ${nf(v4(200 * q * q))}`
                  )
                ]
              };
            }
          ],
          [
            0,
            () => {
              const n = 200,
                A = 80,
                o = alea() < 0.5,
                B_ = 50,
                i = o ? 20 : 30;
              return {
                i: `Un lycée interroge ${n} élèves. A : « l'élève vient en bus » ; B : « l'élève mange à la cantine ».${vtab('A', 'B', i, A - i, B_ - i, n - A - B_ + i)}`,
                q: [
                  X(
                    'Calculer P(A), P(B) et P(A ∩ B).',
                    (f?: any) => [`P(A) = ${f(0.4)}`, `P(B) = ${f(0.25)}`, `P(A ∩ B) = ${f(i / n)}`],
                    br('{80|200} = 0,4', '{50|200} = 0,25', `{${i}|200} = ${nf(i / n)}`)
                  ),
                  X(
                    "Étudier l'indépendance.",
                    (f?: any) => [`P(A) × P(B) = ${f(0.1)}`, `A et B ${ou(f, o ? 'sont' : 'ne sont pas', ['sont', 'ne sont pas'])} indépendants.`],
                    o ? '0,4 × 0,25 = 0,1 = P(A ∩ B)' : `0,4 × 0,25 = 0,1, qui est différent de ${nf(i / n)}.`
                  ),
                  X(
                    'Vérifier avec une probabilité conditionnelle.',
                    (f?: any) => [`P[A](B) = ${q_(f, i, 80)} = ${f(i / 80)}`],
                    `On compare avec P(B) = 0,25 : les deux nombres sont ${o ? 'égaux' : 'différents'}.`
                  ),
                  C(
                    'A et B sont-ils incompatibles ?',
                    `Non, car ${i} élèves réalisent les deux événements`,
                    ['Oui, car ce sont deux événements différents', "Oui, car P(A) n'est pas égal à P(B)", 'Non, car il y a 200 élèves'],
                    'Des événements incompatibles ne peuvent pas se produire ensemble.'
                  )
                ]
              };
            }
          ]
        ],
        3: [
          [
            2,
            () => {
              const p = pick([0.1, 0.2, 0.3, 0.4]),
                q = v4(1 - p);
              return {
                i: `Une graine germe avec la probabilité ${nf(p)}. On sème trois graines. Les germinations sont indépendantes.`,
                q: [
                  N("Calculer la probabilité qu'une graine ne germe pas.", q, `1 − ${nf(p)} = ${nf(q)}`),
                  X(
                    "Calculer la probabilité qu'aucune graine ne germe.",
                    (f?: any) => [`${f(q)} × ${f(q)} × ${f(q)} = ${f(v4(q ** 3))}`],
                    'On multiplie les trois probabilités.'
                  ),
                  N("Calculer la probabilité qu'au moins une graine germe.", v4(1 - q ** 3), `1 − ${nf(v4(q ** 3))} = ${nf(v4(1 - q ** 3))}`),
                  N('Calculer la probabilité que les trois graines germent.', v4(p ** 3), `${nf(p)} × ${nf(p)} × ${nf(p)} = ${nf(v4(p ** 3))}`),
                  C(
                    "On sème une quatrième graine. Comment évolue la probabilité d'obtenir au moins une plante ?",
                    'Elle augmente',
                    ['Elle diminue', 'Elle ne change pas', 'Elle devient égale à 1'],
                    `La probabilité de « aucune » est encore multipliée par ${nf(q)} : elle diminue, donc celle de « au moins une » augmente. Elle reste inférieure à 1.`
                  )
                ]
              };
            }
          ],
          [
            0,
            () => {
              const a = pick([0.4, 0.5, 0.8]),
                b = pick([0.3, 0.6, 0.5]),
                i = v4(a * b);
              return {
                i: `A et B sont deux événements indépendants.${dn(`P(A) = ${nf(a)} et P(A ∩ B) = ${nf(i)}`)}`,
                q: [
                  X('Calculer P(B).', (f?: any) => [`P(B) = ${q_(f, i, a)} = ${f(b)}`], 'P(A ∩ B) = P(A) × P(B), donc on divise par P(A).'),
                  N('Calculer P(A ∪ B).', v4(a + b - i), `${nf(a)} + ${nf(b)} − ${nf(i)} = ${nf(v4(a + b - i))}`),
                  N(
                    'Calculer la probabilité que ni A ni B ne se produise.',
                    v4(1 - a - b + i),
                    `1 − ${nf(v4(a + b - i))} = ${nf(v4(1 - a - b + i))}`
                  ),
                  X(
                    'Vérifier ce résultat avec P(¬A) et P(¬B).',
                    (f?: any) => [`${f(v4(1 - a))} × ${f(v4(1 - b))} = ${f(v4((1 - a) * (1 - b)))}`],
                    'Quand A et B sont indépendants, ¬A et ¬B le sont aussi.'
                  )
                ]
              };
            }
          ],
          [
            1,
            () => {
              const r = R(3, 6),
                n = 10,
                p = r / 10,
                av = v4(p * p),
                sa = r * (r - 1);
              return {
                i: `Une boîte contient 10 photos, dont ${r} de montagne. On en tire deux. On compare deux méthodes : avec remise et sans remise.`,
                q: [
                  X(
                    "Calculer la probabilité d'obtenir deux photos de montagne, avec remise.",
                    (f?: any) => [`${f(p)} × ${f(p)} = ${f(av)}`],
                    'La boîte contient toujours les mêmes photos.'
                  ),
                  X(
                    "Calculer la probabilité d'obtenir deux photos de montagne, sans remise. Arrondir au centième.",
                    (f?: any) => [`P = ${q_(f, sa, 90)} ${env(sa / 90)} ${f(rnd(sa / 90, 2))}`],
                    `{${r}|10} × {${r - 1}|9} = {${sa}|90}`
                  ),
                  X(
                    'Comparer les deux méthodes.',
                    (f?: any) => [`La probabilité est plus grande ${ou(f, 'avec remise', ['avec remise', 'sans remise'])}.`],
                    'Sans remise, il reste moins de photos de montagne pour le deuxième tirage.'
                  ),
                  X(
                    "Avec remise, calculer la probabilité d'obtenir au moins une photo de montagne.",
                    (f?: any) => [`P(« aucune ») = ${f(v4((1 - p) ** 2))}`, `P(« au moins une ») = ${f(v4(1 - (1 - p) ** 2))}`],
                    br(`${nf(v4(1 - p))} × ${nf(v4(1 - p))} = ${nf(v4((1 - p) ** 2))}`, `1 − ${nf(v4((1 - p) ** 2))} = ${nf(v4(1 - (1 - p) ** 2))}`)
                  )
                ]
              };
            }
          ]
        ]
      }
    );
    /* ---------- quatrième petit exercice de chaque niveau ---------- */
    const plusMi = (id?: any, mi?: any) => {
      const m = fmtMi(mi);
      for (const n of [1, 2, 3]) (SEQX[id].mi as any)[n].push(...m[n]);
    };
    plusMi('sq2a', {
      1: [
        [
          1,
          () => {
            const n = pick([20, 25, 50]),
              a = R(3, 8),
              b = R(2, 6),
              c = n - a - b;
            return {
              i: `Une tombola vend ${n} billets. ${a} billets font gagner un livre et ${b} billets font gagner un jeu. Les autres billets sont perdants. Une personne achète un billet au hasard.`,
              q: [
                X(
                  'Calculer la probabilité de gagner un livre, sous forme décimale.',
                  (f?: any) => [`{${f(a)}|${f(n)}} = ${f(a / n)}`],
                  'On divise le nombre de billets « livre » par le nombre total de billets.'
                ),
                X(
                  'Calculer la probabilité de gagner un lot.',
                  (f?: any) => [`Nombre de billets gagnants : ${f(a + b)}`, `P = ${f((a + b) / n)}`],
                  `${a} + ${b} = ${a + b} et {${a + b}|${n}} = ${nf((a + b) / n)}`
                ),
                X(
                  'Calculer la probabilité de perdre.',
                  (f?: any) => [`Nombre de billets perdants : ${f(c)}`, `P = ${f(c / n)}`],
                  `${n} − ${a + b} = ${c} et {${c}|${n}} = ${nf(c / n)}`
                ),
                C(
                  'Quel événement est certain ?',
                  '« Obtenir un billet gagnant ou un billet perdant »',
                  ['« Obtenir un billet gagnant »', '« Obtenir un livre et un jeu »', '« Obtenir un billet perdant »'],
                  'Chaque billet est gagnant ou perdant. La probabilité de cet événement est 1.'
                )
              ]
            };
          }
        ]
      ],
      2: [
        [
          2,
          () => {
            const p = pick([0.15, 0.2, 0.3]),
              q = pick([0.25, 0.35, 0.4]),
              n = 40,
              r = v4(1 - p - q);
            return {
              i: `Un parking a trois niveaux. Une voiture choisie au hasard se trouve au niveau 1 avec la probabilité ${nf(p)} et au niveau 2 avec la probabilité ${nf(q)}. Sinon, elle est au niveau 3.`,
              q: [
                N('Calculer la probabilité que la voiture ne soit pas au niveau 1.', v4(1 - p), `1 − ${nf(p)} = ${nf(v4(1 - p))}`),
                N('Calculer la probabilité que la voiture soit au niveau 3.', r, `1 − ${nf(p)} − ${nf(q)} = ${nf(r)}`),
                X(
                  `Le parking contient ${n} voitures. Calculer le nombre de voitures à chaque niveau.`,
                  (f?: any) => [`Niveau 1 : ${f(v4(p * n))}`, `Niveau 2 : ${f(v4(q * n))}`, `Niveau 3 : ${f(v4(r * n))}`],
                  br(`${nf(p)} × ${n} = ${nf(v4(p * n))}`, `${nf(q)} × ${n} = ${nf(v4(q * n))}`, `${nf(r)} × ${n} = ${nf(v4(r * n))}`)
                ),
                X('Vérifier ces trois nombres.', (f?: any) => [`Somme : ${f(n)}`], 'On retrouve le nombre total de voitures.')
              ]
            };
          }
        ]
      ],
      3: [
        [
          1,
          () => {
            const t = 60,
              m = 24 + 2 * R(0, 3),
              l = R(8, 12),
              z = R(5, 9),
              am = m - l,
              az = t - m - z;
            return {
              i: `Un club compte ${t} membres : ${m} adultes et des jeunes. ${l} adultes et ${z} jeunes suivent le cours du samedi. Les autres viennent le mercredi. On choisit un membre au hasard.`,
              q: [
                X(
                  'Compléter le tableau.',
                  (f?: any) => [
                    croise(
                      ['Samedi', 'Mercredi', 'Total'],
                      [
                        ['Adultes', l, f(am), m],
                        ['Jeunes', z, f(az), f(t - m)],
                        ['Total', f(l + z), f(am + az), t]
                      ]
                    )
                  ],
                  'On complète les lignes par soustraction, puis les totaux par addition.'
                ),
                X(
                  'Calculer la probabilité que le membre vienne le samedi.',
                  (f?: any) => [`P = ${q_(f, l + z, t)}`],
                  'On lit le total de la colonne « Samedi ».'
                ),
                X(
                  'Calculer la probabilité que le membre soit un jeune du mercredi.',
                  (f?: any) => [`P = ${q_(f, az, t)}`],
                  'Une seule case du tableau convient.'
                ),
                X(
                  "On choisit au hasard un membre parmi les adultes seulement. Calculer la probabilité qu'il vienne le samedi.",
                  (f?: any) => [`P = ${q_(f, l, m)}`],
                  `Il y a ${m} issues possibles : les adultes.`
                )
              ]
            };
          }
        ]
      ]
    });
    plusMi('sq2b', {
      1: [
        [
          0,
          () => {
            const a = R(14, 26),
              b = R(9, 13),
              c = 50 - a - b;
            return {
              i: `Une personne lance 50 fois une fléchette sur une cible. Elle touche le centre ${b} fois, le bord ${a} fois et manque la cible les autres fois.`,
              q: [
                X(
                  'Calculer le nombre de fléchettes hors de la cible.',
                  (f?: any) => [`50 − ${a} − ${b} = ${f(c)}`],
                  'La somme des trois effectifs est 50.'
                ),
                X(
                  'Calculer les trois fréquences.',
                  (f?: any) => [`Centre : ${f(b / 50)}`, `Bord : ${f(a / 50)}`, `Hors de la cible : ${f(c / 50)}`],
                  br(`{${b}|50} = ${nf(b / 50)}`, `{${a}|50} = ${nf(a / 50)}`, `{${c}|50} = ${nf(c / 50)}`)
                ),
                X('Vérifier les calculs.', (f?: any) => [`Somme des fréquences : ${f(1)}`], 'La somme de toutes les fréquences est égale à 1.'),
                N(
                  'Calculer la fréquence des fléchettes qui touchent la cible.',
                  v4((a + b) / 50),
                  `${nf(b / 50)} + ${nf(a / 50)} = ${nf(v4((a + b) / 50))}`
                )
              ]
            };
          }
        ]
      ],
      2: [
        [
          1,
          () => {
            const L = shuffle([R(12, 16), R(18, 21), R(22, 24), R(26, 29), R(31, 36)]),
              M = Math.max(...L),
              m = Math.min(...L),
              s = L.reduce((x?: any, y?: any) => x + y, 0);
            return {
              i: `On lance 5 fois de suite une série de 100 tirages. La probabilité de succès est 0,25. Le tableau donne le nombre de succès de chaque série.${croise([1, 2, 3, 4, 5], [['Succès', ...L]], 'Série')}`,
              q: [
                X(
                  'Trouver la plus petite et la plus grande fréquence.',
                  (f?: any) => [`Plus petite fréquence : ${f(m / 100)}`, `Plus grande fréquence : ${f(M / 100)}`],
                  br(`{${m}|100} = ${nf(m / 100)}`, `{${M}|100} = ${nf(M / 100)}`)
                ),
                N("Calculer l'étendue des fréquences.", v4((M - m) / 100), `${nf(M / 100)} − ${nf(m / 100)} = ${nf(v4((M - m) / 100))}`),
                X(
                  'Regrouper les cinq séries.',
                  (f?: any) => [`Nombre total de succès : ${f(s)}`, `Nombre total de tirages : ${f(500)}`, `Fréquence : ${f(s / 500)}`],
                  `{${s}|500} = ${nf(s / 500)}`
                ),
                N(
                  "Calculer l'écart entre cette fréquence et la probabilité.",
                  v4(Math.abs(s / 500 - 0.25)),
                  `Écart entre ${nf(s / 500)} et 0,25 : ${nf(v4(Math.abs(s / 500 - 0.25)))}`
                ),
                C(
                  'Pourquoi est-il utile de regrouper les séries ?',
                  'On obtient un échantillon plus grand, donc une fréquence plus stable',
                  ['On obtient toujours exactement la probabilité', 'On supprime complètement le hasard', 'On augmente la probabilité de succès'],
                  "Plus l'échantillon est grand, moins la fréquence fluctue."
                )
              ]
            };
          }
        ]
      ],
      3: [
        [
          2,
          () => {
            const n = 400,
              p = pick([0.15, 0.25, 0.35]),
              k = v4(p * n),
              P_ = pick([2000, 3000]);
            return {
              i: `Avant une fête, une association interroge ${n} habitants choisis au hasard dans une ville de ${nf(P_)} habitants. ${k} personnes pensent venir.`,
              q: [
                N('Calculer la fréquence des personnes qui pensent venir.', p, `{${k}|${n}} = ${nf(p)}`),
                N('Estimer le nombre de visiteurs de la ville.', v4(p * P_), `${nf(p)} × ${nf(P_)} = ${nf(v4(p * P_))}`),
                X(
                  'Chaque visiteur mangera 2 crêpes. Prévoir la quantité.',
                  (f?: any) => [`Nombre de crêpes : ${f(v4(2 * p * P_))}`, `Volume de pâte, avec 10 crêpes par litre : ${f(v4((p * P_) / 5))} L`],
                  br(`${nf(v4(p * P_))} × 2 = ${nf(v4(2 * p * P_))}`, `{${nf(v4(2 * p * P_))}|10} = ${nf(v4((p * P_) / 5))}`)
                ),
                C(
                  "L'association interroge un autre groupe de 400 habitants. Quel résultat est le plus vraisemblable ?",
                  `Une fréquence proche de ${nf(p)}, mais pas forcément égale`,
                  [`Exactement ${k} personnes`, 'Une fréquence égale à 0,5', 'Une fréquence deux fois plus grande'],
                  "La fréquence varie d'un échantillon à l'autre. Avec 400 personnes, elle varie peu."
                )
              ]
            };
          }
        ]
      ]
    });
    plusMi('sq2c', {
      1: [
        [
          0,
          () => {
            const a = R(2, 4),
              b = R(2, 3),
              c = R(2, 3);
            return {
              i: `Une glace se compose d'un contenant (${a} choix), d'un parfum (${b + 3} choix) et d'une garniture (${c} choix).`,
              q: [
                N('Compter les façons de choisir un contenant et un parfum.', a * (b + 3), `${a} × ${b + 3} = ${a * (b + 3)}`),
                X(
                  'Compter les glaces complètes.',
                  (f?: any) => [`${f(a * (b + 3))} × ${f(c)} = ${f(a * (b + 3) * c)}`],
                  'Pour chaque choix précédent, il y a encore le choix de la garniture.'
                ),
                N(
                  'Une personne veut du chocolat, un des parfums proposés. Compter les glaces au chocolat.',
                  a * c,
                  `Le parfum est fixé : ${a} × ${c} = ${a * c}`
                ),
                X(
                  "Une glace est choisie au hasard. Calculer la probabilité qu'elle soit au chocolat.",
                  (f?: any) => [`P = ${q_(f, a * c, a * (b + 3) * c)}`],
                  `On divise le nombre de glaces au chocolat par le nombre total. Cette fraction est égale à {1|${b + 3}}.`
                )
              ]
            };
          }
        ]
      ],
      2: [
        [
          1,
          () => {
            const n = R(3, 5),
              g = R(1, 2),
              t = n * n,
              u = n - g;
            return {
              i: `Une roue a ${n} secteurs de même taille : ${g} ${S1(g, 'gagnant')} et ${u} ${S1(u, 'perdant')}. On fait tourner la roue deux fois. On imagine que les secteurs sont numérotés.`,
              q: [
                X('Compter les issues.', (f?: any) => [`${f(n)} × ${f(n)} = ${f(t)}`], "Les deux tours ont le même nombre d'issues."),
                X(
                  'Calculer la probabilité de gagner deux fois.',
                  (f?: any) => [`Issues favorables : ${f(g)} × ${f(g)} = ${f(g * g)}`, `P = ${q_(f, g * g, t)}`],
                  `Il y a ${g} choix gagnant${g > 1 ? 's' : ''} à chaque tour.`
                ),
                X(
                  'Calculer la probabilité de perdre deux fois.',
                  (f?: any) => [`Issues favorables : ${f(u)} × ${f(u)} = ${f(u * u)}`, `P = ${q_(f, u * u, t)}`],
                  `Il y a ${u} choix ${S1(u, 'perdant')} à chaque tour.`
                ),
                X(
                  'Calculer la probabilité de gagner au moins une fois.',
                  (f?: any) => [`Issues favorables : ${f(t)} − ${f(u * u)} = ${f(t - u * u)}`, `P = ${q_(f, t - u * u, t)}`],
                  "C'est le contraire de « perdre deux fois »."
                )
              ]
            };
          }
        ]
      ],
      3: [
        [
          0,
          () => {
            const a = R(3, 5),
              b = R(4, 6),
              v = 2;
            return {
              i: `Un magasin crée des étiquettes. Chaque étiquette porte une lettre parmi ${a}, puis un chiffre parmi ${b}. Parmi les lettres, il y a ${v} voyelles.`,
              q: [
                X(
                  'Compter les étiquettes différentes.',
                  (f?: any) => [`${f(a)} × ${f(b)} = ${f(a * b)}`],
                  'On multiplie le nombre de lettres par le nombre de chiffres.'
                ),
                X(
                  "Calculer la probabilité qu'une étiquette choisie au hasard porte une voyelle.",
                  (f?: any) => [`Étiquettes favorables : ${f(2 * b)}`, `P = ${q_(f, 2 * b, a * b)}`],
                  `2 × ${b} = ${2 * b}`
                ),
                X(
                  'Le magasin doit étiqueter 100 produits avec des étiquettes différentes. Il ajoute un second chiffre, choisi dans la même liste.',
                  (f?: any) => [
                    `Nombre d'étiquettes : ${f(a)} × ${f(b)} × ${f(b)} = ${f(a * b * b)}`,
                    `Ce nombre est ${ou(f, a * b * b >= 100 ? 'suffisant' : 'insuffisant', ['suffisant', 'insuffisant'])}.`
                  ],
                  `On compare ${a * b * b} avec 100.`
                ),
                X(
                  "Avec ces nouvelles étiquettes, calculer la probabilité d'obtenir deux fois le même chiffre.",
                  (f?: any) => [`Étiquettes favorables : ${f(a)} × ${f(b)} = ${f(a * b)}`, `P = ${q_(f, a * b, a * b * b)}`],
                  `Le second chiffre est imposé par le premier. Cette fraction est égale à {1|${b}}.`
                )
              ]
            };
          }
        ]
      ]
    });
    plusMi('sq1a', {
      1: [
        [
          0,
          () => {
            const L = pick([
              [0.05, 0.15, 0.3, 0.5],
              [0.1, 0.2, 0.3, 0.4],
              [0.05, 0.25, 0.3, 0.4]
            ]);
            return {
              i: `Un musicien publie des morceaux. Le tableau donne la note, de 1 à 4 étoiles, attribuée par un auditeur choisi au hasard.${croise([1, 2, 3, 4], [['Probabilité', ...L.map((z?: any) => nf(z))]], 'Étoiles')}`,
              q: [
                N("Calculer la probabilité d'obtenir 3 étoiles ou plus.", v4(L[2] + L[3]), `${nf(L[2])} + ${nf(L[3])} = ${nf(v4(L[2] + L[3]))}`),
                N("Calculer la probabilité d'obtenir moins de 3 étoiles.", v4(L[0] + L[1]), `${nf(L[0])} + ${nf(L[1])} = ${nf(v4(L[0] + L[1]))}`),
                X(
                  'Comparer ces deux résultats.',
                  (f?: any) => [
                    `Leur somme est ${f(1)}.`,
                    `Les deux événements sont ${ou(f, 'contraires', ['contraires', 'impossibles', 'certains'])}.`
                  ],
                  'Une note est soit inférieure à 3, soit supérieure ou égale à 3.'
                ),
                X(
                  'Prévoir les notes de 300 auditeurs.',
                  (f?: any) => [`Nombre de notes « 4 étoiles » : ${f(v4(300 * L[3]))}`, `Nombre de notes « 1 étoile » : ${f(v4(300 * L[0]))}`],
                  br(`${nf(L[3])} × 300 = ${v4(300 * L[3])}`, `${nf(L[0])} × 300 = ${v4(300 * L[0])}`)
                )
              ]
            };
          }
        ]
      ],
      2: [
        [
          0,
          () => {
            const n = 20,
              a = R(3, 5),
              b = R(4, 6),
              c = n - a - b,
              d = R(1, 2);
            return {
              i: `Une boîte contient ${n} chocolats : ${a} pralinés, ${b} au caramel et des chocolats noirs. On prend un chocolat au hasard.`,
              q: [
                X(
                  'Écrire la loi de probabilité.',
                  (f?: any) => [croise(['Praliné', 'Caramel', 'Noir'], [['Probabilité', f(a / n), f(b / n), f(c / n)]], 'Sorte')],
                  `Nombre de chocolats noirs : ${n} − ${a} − ${b} = ${c}`
                ),
                N('Calculer la probabilité de ne pas prendre un chocolat noir.', v4(1 - c / n), `1 − ${nf(c / n)} = ${nf(v4(1 - c / n))}`),
                X(
                  'Une personne mange 4 chocolats noirs. Écrire la nouvelle probabilité de chaque sorte, sous forme de fraction.',
                  (f?: any) => [`Praliné : ${q_(f, a, 16)}`, `Caramel : ${q_(f, b, 16)}`, `Noir : ${q_(f, c - 4, 16)}`],
                  `Il reste 16 chocolats, dont ${c - 4} noirs.`
                ),
                C(
                  'Comment évolue la probabilité de prendre un praliné ?',
                  'Elle augmente, car le nombre total de chocolats diminue',
                  [
                    'Elle diminue, car il reste moins de chocolats',
                    'Elle ne change pas, car le nombre de pralinés est le même',
                    'Elle devient nulle'
                  ],
                  `{${a}|16} est plus grand que {${a}|20}.`
                )
              ]
            };
          }
        ]
      ],
      3: [
        [
          1,
          () => {
            const x = pick([0.05, 0.08, 0.1]),
              y = v4(3 * x),
              z = v4(1 - x - y),
              n = 50;
            return {
              i: `Une ligne de train peut être à l'heure, avec un petit retard ou avec un grand retard. La probabilité d'un petit retard est le triple de celle d'un grand retard. La probabilité d'être à l'heure est ${nf(z)}.`,
              q: [
                X(
                  "Calculer la probabilité d'un retard, petit ou grand.",
                  (f?: any) => [`1 − ${f(z)} = ${f(v4(1 - z))}`],
                  "C'est l'événement contraire de « à l'heure »."
                ),
                X(
                  "Trouver la probabilité de chaque retard. On note _x la probabilité d'un grand retard.",
                  (f?: any) => [`_x + 3_x = ${f(v4(1 - z))}`, `Grand retard : _x = ${f(x)}`, `Petit retard : 3_x = ${f(y)}`],
                  br(`4_x = ${nf(v4(1 - z))}`, `_x = {${nf(v4(1 - z))}|4} = ${nf(x)}`)
                ),
                N('Calculer la probabilité de ne pas avoir un grand retard.', v4(1 - x), `1 − ${nf(x)} = ${nf(v4(1 - x))}`),
                X(
                  `Prévoir les résultats pour 100 trajets.`,
                  (f?: any) => [`Grands retards : ${f(v4(100 * x))}`, `Petits retards : ${f(v4(100 * y))}`, `Trajets à l'heure : ${f(v4(100 * z))}`],
                  'On multiplie chaque probabilité par 100.'
                )
              ]
            };
          }
        ]
      ]
    });
    plusMi('sq1b', {
      1: [
        [
          1,
          () => {
            const a = R(6, 9),
              i = R(3, 5),
              b = R(5, 8),
              d = 25 - a - i - b;
            return {
              i: `Dans une classe de 25 élèves, ${a} élèves jouent seulement d'un instrument, ${b} élèves font seulement du sport et ${i} élèves font les deux. On choisit un élève au hasard.<br>M : « l'élève joue d'un instrument » ; S : « l'élève fait du sport »`,
              q: [
                X(
                  'Trouver les effectifs.',
                  (f?: any) => [`Nombre d'élèves dans M : ${f(a + i)}`, `Nombre d'élèves dans S : ${f(b + i)}`],
                  br(`${a} + ${i} = ${a + i}`, `${b} + ${i} = ${b + i}`)
                ),
                X(
                  'Calculer P(M ∩ S) et P(M ∪ S), sous forme décimale.',
                  (f?: any) => [`P(M ∩ S) = ${f(i / 25)}`, `P(M ∪ S) = ${f((a + b + i) / 25)}`],
                  br(`{${i}|25} = ${nf(i / 25)}`, `${a} + ${b} + ${i} = ${a + b + i} et {${a + b + i}|25} = ${nf((a + b + i) / 25)}`)
                ),
                N('Compter les élèves qui ne font ni musique ni sport.', d, `25 − ${a + b + i} = ${d}`),
                C(
                  'Un élève fait seulement du sport. Quel événement est réalisé ?',
                  '¬M ∩ S',
                  ['M ∩ S', 'M ∩ ¬S', '¬M ∩ ¬S'],
                  "M n'est pas réalisé et S est réalisé."
                )
              ]
            };
          }
        ]
      ],
      2: [
        [
          2,
          () => {
            const p = pick([0.5, 0.55, 0.6]),
              q = pick([0.3, 0.35, 0.4]),
              i = pick([0.1, 0.15, 0.2]),
              u = v4(p + q - i),
              n = v4(1 - u),
              N_ = 200;
            return {
              i: `Une médiathèque étudie ses emprunts. L : « la personne emprunte un livre » ; F : « la personne emprunte un film ».${dn(`P(L) = ${nf(p)} ; P(F) = ${nf(q)} ; P(¬L ∩ ¬F) = ${nf(n)}`)}`,
              q: [
                X(
                  "Calculer la probabilité d'emprunter au moins un des deux.",
                  (f?: any) => [`P(L ∪ F) = 1 − ${f(n)} = ${f(u)}`],
                  'Le contraire de « aucun des deux » est « au moins un des deux ».'
                ),
                X('Calculer P(L ∩ F).', (f?: any) => [`${f(p)} + ${f(q)} − ${f(u)} = ${f(i)}`], 'P(L ∩ F) = P(L) + P(F) − P(L ∪ F)'),
                N("Calculer la probabilité d'emprunter seulement un film.", v4(q - i), `${nf(q)} − ${nf(i)} = ${nf(v4(q - i))}`),
                N(
                  '200 personnes viennent dans la journée. Prévoir le nombre de personnes qui empruntent un livre et un film.',
                  v4(i * N_),
                  `${nf(i)} × 200 = ${nf(v4(i * N_))}`
                )
              ]
            };
          }
        ]
      ],
      3: [
        [
          1,
          () => {
            const n = 400,
              a = R(20, 26) * 5,
              b = R(16, 22) * 5,
              i = R(6, 10) * 5,
              k = pick([20, 40]),
              u = a + b - i;
            return {
              i: `Un centre de vacances accueille ${n} enfants. ${a} enfants sont inscrits à la piscine. ${b} enfants sont inscrits à la randonnée. ${i} enfants sont inscrits aux deux activités. On choisit un enfant au hasard.`,
              q: [
                X(
                  "Calculer la probabilité qu'il soit inscrit à au moins une activité.",
                  (f?: any) => [`Nombre d'enfants : ${f(u)}`, `Probabilité : ${f(u / n)}`],
                  `${a} + ${b} − ${i} = ${u} et {${u}|400} = ${nf(u / n)}`
                ),
                X(
                  "Calculer la probabilité qu'il soit inscrit à une seule activité.",
                  (f?: any) => [`Nombre d'enfants : ${f(u - i)}`, `Probabilité : ${f((u - i) / n)}`],
                  `${u} − ${i} = ${u - i} et {${u - i}|400} = ${nf((u - i) / n)}`
                ),
                X(
                  `${k} enfants inscrits à la piscine et non à la randonnée s'inscrivent aussi à la randonnée. Mettre à jour les effectifs.`,
                  (f?: any) => [`Enfants inscrits aux deux activités : ${f(i + k)}`, `Enfants inscrits à au moins une activité : ${f(u)}`],
                  `${i} + ${k} = ${i + k}. Ces enfants étaient déjà comptés dans la réunion : elle ne change pas.`
                ),
                N("Calculer la nouvelle probabilité d'être inscrit aux deux activités.", (i + k) / n, `{${i + k}|400} = ${nf((i + k) / n)}`)
              ]
            };
          }
        ]
      ]
    });
    plusMi('sq1c', {
      1: [
        [
          1,
          () => {
            const A = 20,
              a = pick([5, 8, 12]),
              B_ = 30,
              c = pick([6, 12, 15]);
            return {
              i: `Un éleveur a ${A + B_} poules : ${A} rousses et ${B_} blanches. Un matin, ${a} poules rousses et ${c} poules blanches ont pondu. On choisit une poule au hasard.<br>R : « la poule est rousse » ; O : « la poule a pondu »`,
              q: [
                X(
                  'Calculer P(R) et P(O), sous forme décimale.',
                  (f?: any) => [`P(R) = ${f(0.4)}`, `P(O) = ${f((a + c) / 50)}`],
                  br('{20|50} = 0,4', `{${a + c}|50} = ${nf((a + c) / 50)}`)
                ),
                N("La poule est rousse. Calculer la probabilité qu'elle ait pondu.", a / A, `P[R](O) = {${a}|20} = ${nf(a / A)}`),
                N("La poule est blanche. Calculer la probabilité qu'elle ait pondu.", c / B_, `P[¬R](O) = {${c}|30} = ${nf(c / B_)}`),
                X(
                  "La poule a pondu. Calculer la probabilité qu'elle soit rousse.",
                  (f?: any) => [`P[O](R) = ${q_(f, a, a + c)}`],
                  `On étudie seulement les ${a + c} poules qui ont pondu.`
                )
              ]
            };
          }
        ]
      ],
      2: [
        [
          2,
          () => {
            const p = pick([0.4, 0.5, 0.8]),
              i = pick([0.1, 0.2, 0.3]),
              x = v4(i / p),
              n = 200;
            return {
              i: `Un théâtre étudie ses réservations. E : « la réservation est faite en ligne » ; T : « la réservation concerne un tarif réduit ».${dn(`P(E) = ${nf(p)} et P(E ∩ T) = ${nf(i)}`)}`,
              q: [
                X(
                  "Calculer la probabilité d'un tarif réduit, sachant que la réservation est faite en ligne.",
                  (f?: any) => [`P[E](T) = ${q_(f, i, p)} = ${f(x)}`],
                  'P[E](T) = {P(E ∩ T)|P(E)}'
                ),
                X(
                  "Calculer la probabilité d'une réservation en ligne sans tarif réduit.",
                  (f?: any) => [`P(E ∩ ¬T) = ${f(p)} − ${f(i)} = ${f(v4(p - i))}`],
                  'On enlève de E les réservations à tarif réduit.'
                ),
                X(
                  'Vérifier la probabilité conditionnelle avec 200 réservations.',
                  (f?: any) => [
                    `Réservations en ligne : ${f(v4(p * n))}`,
                    `Réservations en ligne à tarif réduit : ${f(v4(i * n))}`,
                    `Quotient : ${q_(f, v4(i * n), v4(p * n))} = ${f(x)}`
                  ],
                  'On retrouve le même résultat avec les effectifs.'
                ),
                C(
                  `Que signifie P[E](T) = ${nf(x)} ?`,
                  `${nf(v4(100 * x))} % des réservations en ligne sont à tarif réduit`,
                  [
                    `${nf(v4(100 * x))} % des réservations sont en ligne et à tarif réduit`,
                    `${nf(v4(100 * x))} % des tarifs réduits sont réservés en ligne`,
                    `${nf(v4(100 * x))} % des réservations sont à tarif réduit`
                  ],
                  'Le groupe étudié est celui des réservations en ligne.'
                )
              ]
            };
          }
        ]
      ],
      3: [
        [
          0,
          () => {
            const p = pick([0.2, 0.25]),
              h = pick([0.6, 0.8]),
              g = pick([0.1, 0.2]),
              n = 1000,
              a = v4(p * n * h),
              c = v4((1 - p) * n * g);
            return {
              i: `Une application propose des alertes météo. On étudie ${nf(n)} journées. Il y a eu un orage pendant ${v4(p * n)} journées. L'application a envoyé une alerte pour ${nf(h * 100)} % des journées d'orage et pour ${nf(g * 100)} % des autres journées.<br>O : « il y a un orage » ; A : « l'application envoie une alerte »`,
              q: [
                X(
                  'Compléter le tableau.',
                  (f?: any) => [
                    croise(
                      ['A', '¬A', 'Total'],
                      [
                        ['O', f(a), f(v4(p * n) - a), v4(p * n)],
                        ['¬O', f(c), f(v4((1 - p) * n) - c), f(v4((1 - p) * n))],
                        ['Total', f(a + c), f(n - a - c), nf(n)]
                      ]
                    )
                  ],
                  br(`${nf(h)} × ${v4(p * n)} = ${a}`, `${nf(g)} × ${v4((1 - p) * n)} = ${c}`)
                ),
                X(
                  "Une alerte est envoyée. Calculer la probabilité d'un orage.",
                  (f?: any) => [`P[A](O) = ${q_(f, a, a + c)}`],
                  `On étudie les ${a + c} journées avec une alerte.`
                ),
                X(
                  "Aucune alerte n'est envoyée. Calculer la probabilité d'un orage.",
                  (f?: any) => [`P[¬A](O) = ${q_(f, v4(p * n) - a, n - a - c)}`],
                  `On étudie les ${n - a - c} journées sans alerte.`
                ),
                C(
                  "Quelle probabilité mesure la confiance que l'on peut accorder à une alerte ?",
                  'P[A](O)',
                  ['P[O](A)', 'P(A ∩ O)', 'P(A)'],
                  "On sait que l'alerte est envoyée et on cherche la probabilité de l'orage."
                )
              ]
            };
          }
        ]
      ]
    });
    plusMi('sqTa', {
      1: [
        [
          1,
          () => {
            const p = pick([0.3, 0.4, 0.6]),
              b = pick([0.2, 0.5, 0.7]),
              c = pick([0.1, 0.4, 0.8]),
              K_ = ch4(p, b, c);
            return {
              i: `Un élève choisit l'escalier avec la probabilité ${nf(p)}, sinon il prend l'ascenseur. Avec l'escalier, il arrive en avance avec la probabilité ${nf(b)}. Avec l'ascenseur, il arrive en avance avec la probabilité ${nf(c)}.<br>A : « il prend l'escalier » ; B : « il arrive en avance »`,
              f: arb4(p, b, c),
              q: [
                N("Calculer la probabilité qu'il prenne l'escalier et arrive en avance.", K_[0], `P(A ∩ B) = ${nf(p)} × ${nf(b)} = ${nf(K_[0])}`),
                N(
                  "Calculer la probabilité qu'il prenne l'ascenseur et arrive en avance.",
                  K_[2],
                  `P(¬A ∩ B) = ${nf(v4(1 - p))} × ${nf(c)} = ${nf(K_[2])}`
                ),
                N(
                  "Calculer la probabilité qu'il prenne l'ascenseur et n'arrive pas en avance.",
                  K_[3],
                  `P(¬A ∩ ¬B) = ${nf(v4(1 - p))} × ${nf(v4(1 - c))} = ${nf(K_[3])}`
                ),
                C(
                  'Que représente le nombre écrit sur la branche qui va de A à B ?',
                  'La probabilité de B sachant que A est réalisé',
                  ['La probabilité de A et B', 'La probabilité de B', 'La probabilité de A sachant que B est réalisé'],
                  "Sur la deuxième étape de l'arbre, on écrit des probabilités conditionnelles."
                )
              ]
            };
          }
        ]
      ],
      2: [
        [
          2,
          () => {
            const p = pick([0.3, 0.4, 0.6]),
              b = pick([0.7, 0.8, 0.9]),
              c = pick([0.2, 0.5]),
              K_ = ch4(p, b, c),
              n = 200;
            return {
              i: `Un cinéma étudie ses séances. ${pct(p)} % des séances ont lieu le week-end. La salle est complète pour ${pct(b)} % des séances du week-end et pour ${pct(c)} % des séances en semaine.<br>W : « la séance a lieu le week-end » ; C : « la salle est complète »`,
              q: [
                X(
                  "Traduire l'énoncé.",
                  (f?: any) => [`P(W) = ${f(p)}`, `P[W](C) = ${f(b)}`, `P[¬W](C) = ${f(c)}`],
                  '« Des séances du week-end » indique que W est connu.'
                ),
                X(
                  'Calculer la probabilité de chaque chemin qui mène à une salle complète.',
                  (f?: any) => [`P(W ∩ C) = ${f(K_[0])}`, `P(¬W ∩ C) = ${f(K_[2])}`],
                  br(`${nf(p)} × ${nf(b)} = ${nf(K_[0])}`, `${nf(v4(1 - p))} × ${nf(c)} = ${nf(K_[2])}`)
                ),
                C(
                  'Que signifie W ∩ ¬C ?',
                  "« La séance a lieu le week-end et la salle n'est pas complète »",
                  [
                    '« La séance a lieu en semaine et la salle est complète »',
                    "« La séance a lieu en semaine et la salle n'est pas complète »",
                    '« La séance a lieu le week-end ou la salle est complète »'
                  ],
                  "W est réalisé et C n'est pas réalisé."
                ),
                N(
                  "Le cinéma programme 200 séances. Prévoir le nombre de séances du week-end avec une salle qui n'est pas complète.",
                  v4(K_[1] * n),
                  `${nf(p)} × ${nf(v4(1 - b))} = ${nf(K_[1])} et ${nf(K_[1])} × 200 = ${nf(v4(K_[1] * n))}`
                )
              ]
            };
          }
        ]
      ],
      3: [
        [
          1,
          () => {
            const p = pick([0.8, 0.9]),
              h = pick([0.6, 0.7]),
              b = pick([0.3, 0.5]),
              K_ = ch4(p, h, b),
              n = 500;
            return {
              i: `Un livreur passe à vélo avec la probabilité ${nf(p)}, sinon en camion. À vélo, il livre en moins de 30 minutes avec la probabilité ${nf(h)}. En camion, cette probabilité est ${nf(b)}.<br>V : « il passe à vélo » ; M : « il livre en moins de 30 minutes »`,
              q: [
                X(
                  'Calculer les probabilités des deux chemins « livraison lente », de 30 minutes ou plus.',
                  (f?: any) => [`P(V ∩ ¬M) = ${f(K_[1])}`, `P(¬V ∩ ¬M) = ${f(K_[3])}`],
                  br(`${nf(p)} × ${nf(v4(1 - h))} = ${nf(K_[1])}`, `${nf(v4(1 - p))} × ${nf(v4(1 - b))} = ${nf(K_[3])}`)
                ),
                X(
                  'Prévoir le nombre de livraisons lentes sur 500 livraisons.',
                  (f?: any) => [`À vélo : ${f(v4(K_[1] * n))}`, `En camion : ${f(v4(K_[3] * n))}`],
                  br(`${nf(K_[1])} × 500 = ${nf(v4(K_[1] * n))}`, `${nf(K_[3])} × 500 = ${nf(v4(K_[3] * n))}`)
                ),
                C(
                  "Il y a plus de livraisons lentes à vélo qu'en camion. Pourquoi ne peut-on pas dire que le vélo est plus lent ?",
                  'Le vélo est utilisé beaucoup plus souvent que le camion',
                  ['Le camion est toujours plus rapide', 'Les deux probabilités sont égales', 'Le vélo ne livre jamais lentement'],
                  `Il faut comparer les probabilités conditionnelles : ${nf(v4(1 - h))} à vélo et ${nf(v4(1 - b))} en camion.`
                ),
                X(
                  'Le livreur change son trajet à vélo : la probabilité de livrer en moins de 30 minutes devient 0,9. Calculer la nouvelle valeur de P(V ∩ M).',
                  (f?: any) => [`P(V ∩ M) = ${f(p)} × ${f(0.9)} = ${f(v4(p * 0.9))}`],
                  `On remplace ${nf(h)} par 0,9.`
                )
              ]
            };
          }
        ]
      ]
    });
    plusMi('sqTb', {
      1: [
        [
          0,
          () => {
            const p = pick([0.3, 0.5, 0.6]),
              b = pick([0.4, 0.8]),
              c = pick([0.1, 0.2, 0.7]),
              K_ = ch4(p, b, c),
              t = v4(K_[0] + K_[2]);
            return {
              i: `Une boutique propose une livraison à domicile (probabilité ${nf(p)}) ou un retrait en magasin. La probabilité qu'un client laisse un avis est ${nf(b)} après une livraison à domicile et ${nf(c)} après un retrait.<br>A : « livraison à domicile » ; B : « le client laisse un avis »`,
              f: arb4(p, b, c),
              q: [
                C(
                  "Quels chemins correspondent à « le client ne laisse pas d'avis » ?",
                  'A puis ¬B, et ¬A puis ¬B',
                  ['A puis ¬B seulement', 'A puis B, et ¬A puis B', '¬A puis B, et ¬A puis ¬B'],
                  'On garde tous les chemins qui se terminent par ¬B.'
                ),
                X(
                  'Calculer la probabilité de ces deux chemins.',
                  (f?: any) => [`P(A ∩ ¬B) = ${f(K_[1])}`, `P(¬A ∩ ¬B) = ${f(K_[3])}`],
                  br(`${nf(p)} × ${nf(v4(1 - b))} = ${nf(K_[1])}`, `${nf(v4(1 - p))} × ${nf(v4(1 - c))} = ${nf(K_[3])}`)
                ),
                N("Calculer la probabilité qu'un client ne laisse pas d'avis.", v4(1 - t), `${nf(K_[1])} + ${nf(K_[3])} = ${nf(v4(1 - t))}`),
                N("Calculer la probabilité qu'un client laisse un avis.", t, `1 − ${nf(v4(1 - t))} = ${nf(t)}`)
              ]
            };
          }
        ]
      ],
      2: [
        [
          2,
          () => {
            const [p, x, y] = pick([
                [0.4, 0.6, 0.1],
                [0.5, 0.3, 0.1],
                [0.2, 0.9, 0.4],
                [0.6, 0.5, 0.5]
              ]),
              i = v4(p * x),
              j = v4((1 - p) * y),
              t = v4(i + j);
            return {
              i: `Un centre d'appels reçoit des demandes techniques ou commerciales. ${pct(p)} % des demandes sont techniques. ${pct(x)} % des demandes techniques et ${pct(y)} % des demandes commerciales nécessitent un second appel.<br>T : « la demande est technique » ; S : « un second appel est nécessaire »`,
              q: [
                N('Calculer P(T ∩ S).', i, `${nf(p)} × ${nf(x)} = ${nf(i)}`),
                N('Calculer P(¬T ∩ S).', j, `${nf(v4(1 - p))} × ${nf(y)} = ${nf(j)}`),
                N('Calculer P(S).', t, `${nf(i)} + ${nf(j)} = ${nf(t)}`),
                X(
                  'Un second appel est nécessaire. Calculer la probabilité que la demande soit technique, arrondie au centième.',
                  (f?: any) => [`P[S](T) = ${q_(f, i, t)} ${env(i / t)} ${f(rnd(i / t, 2))}`],
                  `On divise P(T ∩ S) par P(S) : {${nf(i)}|${nf(t)}} ${env(i / t)} ${nf(rnd(i / t, 2))}`
                ),
                N('Le centre reçoit 500 demandes. Prévoir le nombre de seconds appels.', v4(500 * t), `${nf(t)} × 500 = ${nf(v4(500 * t))}`)
              ]
            };
          }
        ]
      ],
      3: [
        [
          1,
          () => {
            const p = pick([0.2, 0.4, 0.6]),
              x = pick([0.9, 0.8]),
              y = pick([0.5, 0.4]),
              t = v4(p * x + (1 - p) * y),
              m = v4(0.75 * x + 0.25 * y);
            return {
              i: `Un magasin vend un produit après une démonstration ou sans démonstration. Il fait une démonstration à ${pct(p)} % des clients. Un client achète avec la probabilité ${nf(x)} après une démonstration et avec la probabilité ${nf(y)} sans démonstration.<br>D : « le client voit une démonstration » ; V : « le client achète »`,
              q: [
                N("Calculer la probabilité qu'un client achète.", t, `${nf(p)} × ${nf(x)} + ${nf(v4(1 - p))} × ${nf(y)} = ${nf(t)}`),
                N('Prévoir le nombre de ventes pour 200 clients.', v4(200 * t), `${nf(t)} × 200 = ${nf(v4(200 * t))}`),
                X(
                  'Le magasin décide de faire une démonstration à 75 % des clients. Reprendre les calculs.',
                  (f?: any) => [`P(D) = ${f(0.75)}`, `P(V) = ${f(m)}`, `Ventes pour 200 clients : ${f(v4(200 * m))}`],
                  br(`0,75 × ${nf(x)} + 0,25 × ${nf(y)} = ${nf(m)}`, `${nf(m)} × 200 = ${nf(v4(200 * m))}`)
                ),
                X(
                  'Calculer le nombre de ventes gagnées.',
                  (f?: any) => [`${f(v4(200 * m))} − ${f(v4(200 * t))} = ${f(v4(200 * (m - t)))}`],
                  'On compare les deux prévisions.'
                ),
                C(
                  'Quelle est la plus grande valeur possible de P(V), si le magasin change seulement la proportion de démonstrations ?',
                  nf(x),
                  [nf(v4(x + y)), '1', nf(m)],
                  `Si tous les clients voient une démonstration, P(V) = ${nf(x)}. La probabilité ne peut pas dépasser cette valeur.`
                )
              ]
            };
          }
        ]
      ]
    });
    plusMi('sqTc', {
      1: [
        [
          1,
          () => {
            const a = pick([0.6, 0.7, 0.9]),
              b = pick([0.5, 0.8, 0.4]);
            return {
              i: `Une personne passe deux épreuves d'un concours, une écrite et une orale. Elle réussit l'écrit avec la probabilité ${nf(a)} et l'oral avec la probabilité ${nf(b)}. On suppose que ces deux résultats sont indépendants.<br>E : « elle réussit l'écrit » ; O : « elle réussit l'oral »`,
              q: [
                X(
                  'Calculer la probabilité de réussir les deux épreuves.',
                  (f?: any) => [`P(E ∩ O) = ${f(a)} × ${f(b)} = ${f(v4(a * b))}`],
                  'Les événements sont indépendants : on multiplie leurs probabilités.'
                ),
                X(
                  "Calculer la probabilité d'échouer aux deux épreuves.",
                  (f?: any) => [`P(¬E ∩ ¬O) = ${f(v4(1 - a))} × ${f(v4(1 - b))} = ${f(v4((1 - a) * (1 - b)))}`],
                  br(`P(¬E) = 1 − ${nf(a)} = ${nf(v4(1 - a))}`, `P(¬O) = 1 − ${nf(b)} = ${nf(v4(1 - b))}`)
                ),
                N(
                  'Calculer la probabilité de réussir au moins une épreuve.',
                  v4(1 - (1 - a) * (1 - b)),
                  `1 − ${nf(v4((1 - a) * (1 - b)))} = ${nf(v4(1 - (1 - a) * (1 - b)))}`
                ),
                N(
                  "La personne a réussi l'écrit. Donner la probabilité qu'elle réussisse l'oral.",
                  b,
                  `Les événements sont indépendants : P[E](O) = P(O) = ${nf(b)}`
                )
              ]
            };
          }
        ]
      ],
      2: [
        [
          2,
          () => {
            const p = pick([0.1, 0.2, 0.4]),
              q = v4(1 - p);
            return {
              i: `Un site propose un tirage par jour. Chaque jour, une personne gagne avec la probabilité ${nf(p)}. Les tirages sont indépendants. Elle joue trois jours de suite.`,
              q: [
                N('Calculer la probabilité de ne pas gagner un jour donné.', q, `1 − ${nf(p)} = ${nf(q)}`),
                N(
                  'Calculer la probabilité de ne jamais gagner pendant les trois jours.',
                  v4(q ** 3),
                  `${nf(q)} × ${nf(q)} × ${nf(q)} = ${nf(v4(q ** 3))}`
                ),
                N('Calculer la probabilité de gagner au moins une fois.', v4(1 - q ** 3), `1 − ${nf(v4(q ** 3))} = ${nf(v4(1 - q ** 3))}`),
                N(
                  'Calculer la probabilité de gagner seulement le premier jour.',
                  v4(p * q * q),
                  `${nf(p)} × ${nf(q)} × ${nf(q)} = ${nf(v4(p * q * q))}`
                ),
                C(
                  `Un joueur affirme : « En trois jours, la probabilité de gagner au moins une fois est 3 × ${nf(p)}. » Quelle est son erreur ?`,
                  "Il compte plusieurs fois les cas où l'on gagne plus d'une fois",
                  ['Il devait calculer ' + nf(p) + ' × ' + nf(p) + ' × ' + nf(p), 'Il devait diviser par 3', 'Les tirages ne sont pas indépendants'],
                  `Il obtient ${nf(v4(3 * p))} au lieu de ${nf(v4(1 - q ** 3))}. On passe par l'événement contraire « ne jamais gagner ».`
                )
              ]
            };
          }
        ]
      ],
      3: [
        [
          2,
          () => {
            const p = pick([0.7, 0.8, 0.9]),
              q = v4(1 - p);
            return {
              i: `Un refuge possède plusieurs lampes. Chaque lampe s'allume avec la probabilité ${nf(p)}, de façon indépendante. Le refuge est éclairé si au moins une lampe s'allume.`,
              q: [
                X(
                  'Avec deux lampes, calculer la probabilité que le refuge soit éclairé.',
                  (f?: any) => [`P(« aucune lampe ») = ${f(v4(q * q))}`, `P(« au moins une lampe ») = ${f(v4(1 - q * q))}`],
                  br(`${nf(q)} × ${nf(q)} = ${nf(v4(q * q))}`, `1 − ${nf(v4(q * q))} = ${nf(v4(1 - q * q))}`)
                ),
                X(
                  'Avec trois lampes, refaire le calcul.',
                  (f?: any) => [`P(« aucune lampe ») = ${f(v4(q ** 3))}`, `P(« au moins une lampe ») = ${f(v4(1 - q ** 3))}`],
                  br(`${nf(v4(q * q))} × ${nf(q)} = ${nf(v4(q ** 3))}`, `1 − ${nf(v4(q ** 3))} = ${nf(v4(1 - q ** 3))}`)
                ),
                X(
                  'Le gardien veut une probabilité supérieure à 0,95. Trouver le plus petit nombre de lampes.',
                  (f?: any) => [`Il faut au moins ${f(1 - q * q > 0.95 ? 2 : 3)} lampes.`],
                  `Avec deux lampes, la probabilité est ${nf(v4(1 - q * q))}. Avec trois lampes, elle est ${nf(v4(1 - q ** 3))}.`
                ),
                N(
                  "Avec deux lampes, calculer la probabilité qu'exactement une lampe s'allume.",
                  v4(2 * p * q),
                  `Deux chemins conviennent : ${nf(p)} × ${nf(q)} + ${nf(q)} × ${nf(p)} = ${nf(v4(2 * p * q))}`
                )
              ]
            };
          }
        ]
      ]
    });
  }
}
