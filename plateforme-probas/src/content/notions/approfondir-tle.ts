/** Niveaux 2 et 3 : notions de terminale bac pro. « id@classe » : réservé à cette classe. */
import { N, X, br } from '../runtime';
import { C } from './petits';
import { PLUS, PY } from './approfondir';
import { R, pick } from '../../engine/random';
import { nf, rnd } from '../../engine/format';

const ap = (exact: number, arr: number): string => (Math.abs(exact - arr) < 1e-9 ? '=' : '≈');
const par = (v: number): string => (v < 0 ? `(${nf(v)})` : nf(v));
const sg = (v: number): string => `${v < 0 ? '−' : '+'} ${nf(Math.abs(v))}`;

/* ---------- suites géométriques ---------- */
PLUS('n_suite', 2, () => {
  const a = pick([3, 5]), b = R(2, 7);
  const u = (n: number) => a * n * n + b;
  return [
    `Une suite est définie par u~n = ${a}_n^{2} + ${b}, pour tout rang _n à partir de 1.`,
    X('Calculer les trois premiers termes.', (f) => [`u~1 = ${f(u(1))}`, `u~2 = ${f(u(2))}`, `u~3 = ${f(u(3))}`], `${a} × 1 + ${b} = ${u(1)} ; ${a} × 4 + ${b} = ${u(2)} ; ${a} × 9 + ${b} = ${u(3)}`),
    N(`Trouver le rang du terme égal à ${u(6)}.`, 6, `${a}_n^{2} = ${u(6) - b}, donc _n^{2} = 36 et _n = 6.`),
    C('Les différences entre deux termes consécutifs sont-elles égales ?', 'Non, elles augmentent', ['Oui, car on ajoute toujours ' + b, 'Oui, car la formule ne change pas', 'Non, elles diminuent'], `${u(2)} − ${u(1)} = ${u(2) - u(1)} et ${u(3)} − ${u(2)} = ${u(3) - u(2)}`)
  ];
});
PLUS('n_suite', 3, () => {
  const u = pick([10, 20]), r = pick([4, 6]);
  const v = u * 2 - r, w = v * 2 - r;
  return [
    `Une suite a pour premier terme u~1 = ${u}. Chaque terme est égal au double du précédent, diminué de ${r}.`,
    X('Calculer les deux termes suivants.', (f) => [`u~2 = ${f(v)}`, `u~3 = ${f(w)}`], `2 × ${u} − ${r} = ${v} et 2 × ${v} − ${r} = ${w}`),
    C('Quelle est la nature de cette suite ?', 'Ni arithmétique, ni géométrique', ['Arithmétique', 'Géométrique', 'Arithmétique et géométrique'], `Les différences ${v - u} et ${w - v} sont différentes, et les quotients {${v}|${u}} et {${w}|${v}} aussi.`),
    N(`On choisit un autre premier terme pour que tous les termes soient égaux. Trouver ce nombre.`, r, `Il doit vérifier 2_x − ${r} = _x, donc _x = ${r}.`)
  ];
});
PLUS('geo_reco', 2, () => {
  const a = pick([80, 160]), q = pick([0.5, 1.5]);
  const t = [a, a * q, a * q * q];
  return [
    `Voici les trois premiers termes d’une suite : ${t.map((v) => nf(v)).join(' ; ')}.`,
    X('Calculer les quotients de deux termes consécutifs.', (f) => [`{${nf(t[1])}|${nf(t[0])}} = ${f(q)}`, `{${nf(t[2])}|${nf(t[1])}} = ${f(q)}`], 'On divise chaque terme par le précédent.'),
    X('En déduire l’évolution d’un terme au suivant.', (f) => [`${f.s(q > 1 ? 'Hausse' : 'Baisse', ['Hausse', 'Baisse'])} de ${f(50)} %`], `${nf(q)} ${q > 1 ? '− 1' : ''}${q > 1 ? ' = 0,5' : '= 1 − 0,5'}`),
    N('Calculer le quatrième terme si la suite est géométrique.', t[2] * q, `${nf(t[2])} × ${nf(q)} = ${nf(t[2] * q)}`)
  ];
});
PLUS('geo_reco', 3, () => {
  const a = R(2, 5), q = R(2, 4);
  return [
    `On cherche le nombre positif _x pour que les trois nombres ${a} ; _x ; ${a * q * q} soient les termes consécutifs d’une suite géométrique.`,
    C('Quelle égalité faut-il écrire ?', `{_x|${a}} = {${a * q * q}|_x}`, [`_x − ${a} = ${a * q * q} − _x`, `_x + ${a} = ${a * q * q}`, `{_x|${a}} = {_x|${a * q * q}}`], 'Les deux quotients de termes consécutifs doivent être égaux.'),
    X('Calculer.', (f) => [`_x^{2} = ${f(a * a * q * q)}`, `_x = ${f(a * q)}`], `${a} × ${a * q * q} = ${a * a * q * q}`),
    N('Donner la raison de la suite.', q, `{${a * q}|${a}} = ${q}`),
    N('Trouver la valeur de _x qui rendrait la suite arithmétique.', (a + a * q * q) / 2, `{${a} + ${a * q * q}|2} = ${nf((a + a * q * q) / 2)}`)
  ];
});
PLUS('geo_suiv', 2, () => {
  const q = R(2, 4), u = R(2, 6), u3 = u * q * q;
  return [
    `Dans une suite géométrique de raison ${q}, le troisième terme est u~3 = ${u3}.`,
    X('Calculer le terme suivant et le terme précédent.', (f) => [`u~4 = ${f(u3 * q)}`, `u~2 = ${f(u * q)}`], `${u3} × ${q} = ${u3 * q} et {${u3}|${q}} = ${u * q}`),
    N('Calculer le premier terme.', u, `{${u * q}|${q}} = ${u}`),
    C('Quelle opération fait passer directement de u~1 à u~4 ?', `Multiplier par ${q}^{3}`, [`Multiplier par ${q}^{4}`, `Multiplier par ${3 * q}`, `Ajouter ${3 * q}`], 'Il y a trois étapes de la suite entre ces deux termes.')
  ];
});
PLUS('geo_suiv', 3, () => {
  const u2 = pick([12, 20, 30]), q = pick([2, 3]), u4 = u2 * q * q;
  return [
    `Une suite géométrique de termes positifs vérifie u~2 = ${u2} et u~4 = ${u4}.`,
    X('Traduire avec la raison.', (f) => [`${u2} × _q^{2} = ${f(u4)}`, `_q^{2} = ${f(q * q)}`], `{${u4}|${u2}} = ${q * q}`),
    N('Donner la raison de la suite.', q, `La raison est positive et ${q} × ${q} = ${q * q}.`),
    X('Calculer deux autres termes. Arrondir au centième si besoin.', (f) => [`u~3 = ${f(u2 * q)}`, `u~1 = ${f(rnd(u2 / q, 2))}`], `${u2} × ${q} = ${u2 * q} et {${u2}|${q}} ${ap(u2 / q, rnd(u2 / q, 2))} ${nf(rnd(u2 / q, 2))}`)
  ];
});
PLUS('geo_terme', 2, () => {
  const u = pick([500, 800]), q = pick([1.1, 1.2, 0.9]), v = (n: number) => rnd(u * q ** (n - 1), 2);
  return [
    `Un club compte ${u} membres la première année. Ce nombre est multiplié par ${nf(q)} chaque année. On note u~n le nombre de membres l’année _n.`,
    X('Compléter la formule du terme de rang _n.', (f) => [`u~n = ${f(u)} × ${f(q)}^{_n − 1}`], 'u~n = u~1 × _q^{_n − 1}'),
    N('Calculer le nombre de membres la 5^{e} année. Arrondir à l’unité.', Math.round(u * q ** 4), `${u} × ${nf(q)}^{4} ≈ ${Math.round(u * q ** 4)}`),
    C('Une personne calcule ' + u + ' × ' + nf(q) + '^{5} pour la 5^{e} année. Quelle est son erreur ?', 'Elle a compté une année de trop', ['Elle a compté une année de moins', 'Elle a inversé les deux nombres', 'Elle devait additionner'], `De la 1^{re} à la 5^{e} année, il y a 4 évolutions. Par exemple, u~2 = ${nf(v(2))}.`)
  ];
});
PLUS('geo_terme', 3, () => {
  const u = pick([1000, 2000]), q = pick([0.8, 0.7]), lim = u / 4;
  let n = 1;
  while (u * q ** (n - 1) >= lim) n++;
  return [
    `Un filtre laisse passer ${nf(q * 100)} % des particules. L’eau contient ${nf(u)} particules par litre avant le premier filtre. On note u~n ce nombre avant le filtre numéro _n.`,
    C('Quelle est la raison de cette suite ?', nf(q), [nf(rnd(1 - q, 1)), nf(rnd(1 + q, 1)), nf(q * 100)], 'Chaque filtre multiplie le nombre de particules par ce coefficient.'),
    N('Calculer le nombre de particules après 3 filtres. Arrondir à l’unité.', Math.round(u * q ** 3), `Après 3 filtres, on est avant le filtre 4 : u~4 = ${nf(u)} × ${nf(q)}^{3} = ${nf(rnd(u * q ** 3, 2))}.`),
    N(`Trouver le plus petit rang _n tel que u~n soit inférieur à ${nf(lim)}.`, n, `${nf(u)} × ${nf(q)}^{${n - 2}} ${ap(u * q ** (n - 2), rnd(u * q ** (n - 2), 1))} ${nf(rnd(u * q ** (n - 2), 1))} et ${nf(u)} × ${nf(q)}^{${n - 1}} ${ap(u * q ** (n - 1), rnd(u * q ** (n - 1), 1))} ${nf(rnd(u * q ** (n - 1), 1))}`),
    N('En déduire le nombre de filtres à traverser.', n - 1, `Le terme de rang ${n} correspond à ${n - 1} filtres traversés.`)
  ];
});
PLUS('l_qsomme', 2, () => {
  const u = R(2, 6), q = 3, n = 4, S = (u * (q ** n - 1)) / (q - 1);
  return [
    `Une suite géométrique a pour premier terme u~1 = ${u} et pour raison ${q}.`,
    X('Calculer les quatre premiers termes.', (f) => [f(u), f(u * 3), f(u * 9), f(u * 27)], `On multiplie par ${q} à chaque étape.`),
    N('Calculer leur somme en additionnant.', S, `${u} + ${3 * u} + ${9 * u} + ${27 * u} = ${S}`),
    X('Contrôler avec la formule.', (f) => [`_S = ${u} × {1 − ${f(81)}|1 − 3} = ${f(S)}`], `3^{4} = 81 et {1 − 81|1 − 3} = {−80|−2} = 40`)
  ];
});
PLUS('l_qsomme', 2, () => {
  const q = pick([0.5, 2, 0.9, 1.3]), u = pick([40, 100]);
  return [
    `On étudie la suite géométrique de premier terme ${u} et de raison ${nf(q)}.`,
    C('Quel est le sens de variation de cette suite ?', q > 1 ? 'Croissante' : 'Décroissante', [q > 1 ? 'Décroissante' : 'Croissante', 'Constante', 'Elle change de sens'], `Le premier terme est positif et la raison est ${q > 1 ? 'supérieure à 1' : 'comprise entre 0 et 1'}.`),
    N('Calculer la somme des trois premiers termes.', rnd(u * (1 + q + q * q), 2), `${u} + ${nf(u * q)} + ${nf(rnd(u * q * q, 2))} = ${nf(rnd(u * (1 + q + q * q), 2))}`),
    N('Calculer la somme des termes de rang 2 et de rang 3.', rnd(u * (q + q * q), 2), `${nf(u * q)} + ${nf(rnd(u * q * q, 2))} = ${nf(rnd(u * (q + q * q), 2))}`)
  ];
});
PLUS('l_qsomme', 3, () => {
  const u = pick([1000, 3000]), q = pick([1.05, 1.1]), n = 6, S = rnd((u * (1 - q ** n)) / (1 - q), 0);
  return [
    `Une entreprise verse ${nf(u)} € à une association la première année, puis ${rnd((q - 1) * 100, 0)} % de plus chaque année.`,
    N('Calculer le versement de la sixième année, en euros. Arrondir à l’unité.', rnd(u * q ** 5, 0), `${nf(u)} × ${nf(q)}^{5} ≈ ${nf(rnd(u * q ** 5, 0))}`),
    N('Calculer le total versé en six ans, en euros. Arrondir à l’unité.', S, `_S = ${nf(u)} × {1 − ${nf(q)}^{6}|1 − ${nf(q)}} ≈ ${nf(S)}`),
    N('Calculer le versement annuel constant qui donnerait le même total, en euros. Utiliser le total arrondi et arrondir à l’unité.', rnd(S / 6, 0), `{${nf(S)}|6} ≈ ${nf(rnd(S / 6, 0))}`),
    C('Pourquoi ne suffit-il pas de multiplier le premier versement par 6 ?', 'Les versements augmentent chaque année', ['La somme compte sept versements', 'Le taux change chaque année', 'Le premier versement ne compte pas'], `${nf(u)} × 6 = ${nf(6 * u)} est plus petit que le total.`)
  ];
});
PLUS('l_qsomme', 3, () => {
  const u = pick([8, 16]), S4 = u * (1 + 0.5 + 0.25 + 0.125);
  return [
    `Un véhicule ralentit. Il parcourt ${u} m pendant la première seconde. Ensuite, à chaque seconde, il parcourt la moitié de la distance de la seconde précédente.`,
    N('Calculer la distance parcourue en 4 secondes, en mètres.', S4, `${u} + ${u / 2} + ${u / 4} + ${u / 8} = ${S4}`),
    X('Calculer la distance totale après 6 secondes.', (f) => [`_S = ${u} × {1 − 0,5^{6}|1 − 0,5} = ${f(rnd(2 * u * (1 - 0.5 ** 6), 4))} m`], `0,5^{6} = 0,015625, donc _S = ${2 * u} × 0,984375.`),
    C('De quelle distance totale le véhicule se rapproche-t-il sans la dépasser ?', `${2 * u} m`, [`${u} m`, `${4 * u} m`, 'Aucune, elle augmente sans limite'], '0,5^{_n} devient très proche de 0.'),
    N('Calculer la distance qui manque pour atteindre cette valeur après 4 secondes, en mètres.', 2 * u - S4, `${2 * u} − ${S4} = ${2 * u - S4}`)
  ];
});

/* ---------- exponentielles et logarithme ---------- */
PLUS('expo', 2, () => {
  const a = pick([2, 3]), m = R(2, 4), n = R(1, 3);
  return [
    `On utilise les propriétés des puissances avec la fonction _f(_x) = ${a}^{_x}.`,
    X('Calculer.', (f) => [`_f(${m}) × _f(${n}) = ${a}^{${f(m + n)}}`, `{_f(${m + n})|_f(${n})} = ${a}^{${f(m)}}`], 'On additionne les exposants pour un produit et on les soustrait pour un quotient.'),
    N(`Calculer _f(${m + n}).`, a ** (m + n), `${a}^{${m + n}} = ${a ** (m + n)}`),
    C('Quelle égalité est vraie pour tout nombre _x ?', `${a}^{_x + 1} = ${a} × ${a}^{_x}`, [`${a}^{_x + 1} = ${a}^{_x} + 1`, `${a}^{_x + 1} = ${a}^{_x} + ${a}`, `${a}^{2_x} = 2 × ${a}^{_x}`], `Ajouter 1 à l’exposant revient à multiplier par ${a}.`)
  ];
});
PLUS('expo', 2, () => {
  const q = pick([1.2, 1.5, 0.6]), c = pick([50, 100]);
  return [
    `La courbe de _f(_x) = ${c} × ${nf(q)}^{_x} est tracée dans un repère.`,
    N('Donner l’ordonnée du point de la courbe situé sur l’axe des ordonnées.', c, `${nf(q)}^{0} = 1, donc _f(0) = ${c}.`),
    N('Calculer _f(2).', rnd(c * q * q, 2), `${c} × ${nf(q)}^{2} = ${nf(rnd(c * q * q, 2))}`),
    N('Calculer _f(0,5). Arrondir au dixième.', rnd(c * Math.sqrt(q), 1), `${c} × ${nf(q)}^{0,5} ≈ ${nf(rnd(c * Math.sqrt(q), 1))}`),
    C('La courbe coupe-t-elle l’axe des abscisses ?', 'Non, car une puissance d’un nombre positif est toujours positive', ['Oui, pour _x = 0', 'Oui, pour une valeur négative de _x', 'Non, car la courbe est une droite'], 'Elle s’en rapproche d’un côté, mais ne le touche jamais.')
  ];
});
PLUS('expo', 3, () => {
  const c = pick([40, 60]), q = pick([2, 3]);
  return [
    `La courbe d’une fonction _f(_x) = _c × _q^{_x} passe par les points (0 ; ${c}) et (2 ; ${c * q * q}).`,
    N('Trouver le nombre _c.', c, `_f(0) = _c, donc _c = ${c}.`),
    N('Trouver le nombre positif _q.', q, `_q^{2} = {${c * q * q}|${c}} = ${q * q}`),
    N('Calculer _f(3).', c * q ** 3, `${c} × ${q}^{3} = ${c * q ** 3}`),
    N('Calculer _f(−1). Arrondir au centième si besoin.', rnd(c / q, 2), `${c} × ${q}^{−1} = {${c}|${q}} ${ap(c / q, rnd(c / q, 2))} ${nf(rnd(c / q, 2))}`)
  ];
});
PLUS('expo', 3, () => {
  const d = pick([200, 400]), h = pick([4, 6]);
  return [
    `Un médicament est éliminé par l’organisme. Sa quantité, en milligrammes, est _f(_t) = ${d} × 0,5^{{_t|${h}}}, où _t est le temps en heures.`,
    X('Calculer la quantité à différents instants.', (f) => [`Après ${h} h : ${f(d / 2)} mg`, `Après ${2 * h} h : ${f(d / 4)} mg`], `{${h}|${h}} = 1 et {${2 * h}|${h}} = 2`),
    C(`Que représente la durée de ${h} h ?`, 'La durée au bout de laquelle la quantité est divisée par 2', ['La durée de l’élimination complète', 'La durée entre deux prises', 'La durée au bout de laquelle il reste 1 mg'], 'Toutes les ' + h + ' heures, on multiplie par 0,5.'),
    N(`Calculer la quantité après ${h / 2} h, en milligrammes. Arrondir à l’unité.`, Math.round(d * Math.SQRT1_2), `${d} × 0,5^{0,5} ≈ ${Math.round(d * Math.SQRT1_2)}`),
    N(`Trouver le temps nécessaire pour qu’il reste ${d / 8} mg, en heures.`, 3 * h, `{${d}|${d / 8}} = 8 = 2^{3}, donc il faut 3 × ${h} = ${3 * h} heures.`)
  ];
});
PLUS('logdec', 2, () => {
  const a = pick([2, 3, 5]), n = R(2, 5), la = { 2: 0.301, 3: 0.477, 5: 0.699 }[a] as number;
  return [
    `On donne log(${a}) ≈ ${nf(la)}. On utilise les propriétés du logarithme.`,
    N(`Calculer une valeur approchée de log(${a * 10}), au millième.`, rnd(1 + la, 3), `log(${a} × 10) = log(${a}) + log(10) ≈ ${nf(la)} + 1`),
    N(`Calculer une valeur approchée de log(${a}^{${n}}), au millième, à partir de la valeur donnée.`, rnd(n * la, 3), `log(${a}^{${n}}) = ${n} × log(${a}) ≈ ${n} × ${nf(la)}`),
    C('Quelle égalité est fausse ?', `log(${a} + 10) = log(${a}) + log(10)`, [`log({${a}|10}) = log(${a}) − log(10)`, `log(${a} × 10) = log(${a}) + 1`, `log(${a}^{2}) = 2 × log(${a})`], 'Le logarithme transforme un produit en somme, pas une somme en somme.')
  ];
});
PLUS('logdec', 2, () => {
  const n = R(2, 5);
  return [
    br('On cherche des nombres à partir de leur logarithme décimal.'),
    X('Calculer.', (f) => [`log(${nf(10 ** n)}) = ${f(n)}`, `log(0,01) = ${f(-2)}`, `log(1) = ${f(0)}`], 'Le logarithme décimal de 10^{_n} est _n.'),
    N(`Trouver le nombre dont le logarithme est ${n - 1}.`, 10 ** (n - 1), `10^{${n - 1}} = ${nf(10 ** (n - 1))}`),
    C('Entre quels entiers le nombre log(540) est-il compris ?', 'Entre 2 et 3', ['Entre 5 et 6', 'Entre 1 et 2', 'Entre 53 et 54'], '540 est compris entre 10^{2} et 10^{3}.')
  ];
});
PLUS('logdec', 3, () => {
  const p = R(3, 6);
  return [
    `Le pH d’une solution est donné par pH = −log(_c), où _c est la concentration en ions hydronium, en moles par litre.`,
    N(`Calculer le pH pour _c = 10^{−${p}}.`, p, `−log(10^{−${p}}) = −(−${p}) = ${p}`),
    N(`La solution est diluée : la concentration est divisée par 100. Calculer le nouveau pH.`, p + 2, `{10^{−${p}}|10^{2}} = 10^{−${p + 2}}`),
    C('Le pH augmente de 1. Que devient la concentration ?', 'Elle est divisée par 10', ['Elle est multipliée par 10', 'Elle diminue de 10', 'Elle diminue de 1'], 'L’exposant de 10 diminue de 1.'),
    N('Calculer le pH pour _c = 0,0002. Arrondir au dixième.', 3.7, '−log(0,0002) ≈ 3,7')
  ];
});
PLUS('logdec', 3, () => {
  const m = pick([4, 5]), d = pick([1, 2]);
  return [
    `La magnitude d’un séisme est donnée par _M = log(_x), où _x compare l’amplitude des secousses à une amplitude de référence.`,
    N(`Trouver _x pour un séisme de magnitude ${m}.`, 10 ** m, `10^{${m}} = ${nf(10 ** m)}`),
    N(`Un second séisme a une magnitude de ${m + d}. Calculer le quotient des amplitudes des deux séismes.`, 10 ** d, `{10^{${m + d}}|10^{${m}}} = 10^{${d}} = ${10 ** d}`),
    N('Une amplitude est 50 fois plus grande qu’une autre. Calculer l’écart entre les deux magnitudes. Arrondir au dixième.', 1.7, 'log(50) ≈ 1,7')
  ];
});
PLUS('l_expineq', 2, () => {
  const q = pick([2, 3, 5]), n = R(2, 4), k = R(2, 6);
  return [
    `On veut résoudre l’équation ${k} × ${q}^{_x} = ${k * q ** n}.`,
    C('Quelle est la première étape ?', `Diviser les deux membres par ${k}`, [`Multiplier ${k} par ${q}`, `Soustraire ${k} aux deux membres`, `Diviser les deux membres par ${q}`], 'Il faut isoler la puissance avant d’utiliser le logarithme.'),
    X('Résoudre.', (f) => [`${q}^{_x} = ${f(q ** n)}`, `_x = ${f(n)}`], `{${k * q ** n}|${k}} = ${q ** n} et ${q}^{${n}} = ${q ** n}`),
    N(`Résoudre ${q}^{_x} = 50. Arrondir au centième.`, rnd(Math.log(50) / Math.log(q), 2), `_x = {log(50)|log(${q})} ≈ ${nf(rnd(Math.log(50) / Math.log(q), 2))}`)
  ];
});
PLUS('l_expineq', 2, () => {
  const a = pick([7, 20, 30]), n = pick([2, 3]);
  const x = a ** (1 / n);
  return [
    `On compare les équations _x^{${n}} = ${a} et ${n}^{_x} = ${a}, où _x est positif.`,
    N(`Résoudre _x^{${n}} = ${a}. Arrondir au centième.`, rnd(x, 2), `_x = ${a}^{{1|${n}}} ≈ ${nf(rnd(x, 2))}`),
    N(`Résoudre ${n}^{_x} = ${a}. Arrondir au centième.`, rnd(Math.log(a) / Math.log(n), 2), `_x = {log(${a})|log(${n})} ≈ ${nf(rnd(Math.log(a) / Math.log(n), 2))}`),
    C('Comment choisir la méthode ?', 'On utilise le logarithme quand l’inconnue est dans l’exposant', ['On utilise toujours le logarithme', 'On utilise le logarithme quand l’inconnue est à la base', 'Les deux méthodes donnent le même résultat'], `Quand l’inconnue est à la base, on utilise la puissance {1|${n}}.`)
  ];
});
PLUS('l_expineq', 3, () => {
  const v = pick([20000, 30000]), q = pick([0.85, 0.8]), s = v * 0.3;
  const x = Math.log(0.3) / Math.log(q);
  return [
    `Une machine de ${nf(v)} € perd ${rnd((1 - q) * 100, 0)} % de sa valeur par an. On veut savoir quand sa valeur devient inférieure à ${nf(s)} €.`,
    C('Quelle inéquation faut-il résoudre ?', `${nf(v)} × ${nf(q)}^{_n} < ${nf(s)}`, [`${nf(v)} × ${nf(q)}^{_n} > ${nf(s)}`, `${nf(v)} × ${nf(rnd(1 - q, 2))}^{_n} < ${nf(s)}`, `${nf(v)} − ${nf(q)}_n < ${nf(s)}`], 'Le coefficient multiplicateur de la baisse est ' + nf(q) + '.'),
    N('Diviser les deux membres par la valeur de départ. Donner le nombre obtenu à droite.', 0.3, `{${nf(s)}|${nf(v)}} = 0,3`),
    N(`Calculer {log(0,3)|log(${nf(q)})}. Arrondir au centième.`, rnd(x, 2), `{log(0,3)|log(${nf(q)})} ≈ ${nf(rnd(x, 2))}`),
    N('Donner le nombre d’années entières nécessaire.', Math.ceil(x), `log(${nf(q)}) est négatif : le sens change, donc _n est supérieur à ${nf(rnd(x, 2))}.`)
  ];
});
PLUS('l_expineq', 3, () => {
  const a = pick([100, 200]), b = a * 4;
  const x = Math.log(4) / Math.log(1.5);
  return [
    `Deux chaînes vidéo gagnent des abonnés. La chaîne A a ${a} × 1,5^{_n} abonnés après _n mois. La chaîne B garde ${b} abonnés.`,
    X('Calculer le nombre d’abonnés de la chaîne A.', (f) => [`Après 1 mois : ${f(1.5 * a)}`, `Après 2 mois : ${f(2.25 * a)}`], `${a} × 1,5 = ${nf(1.5 * a)} et ${a} × 2,25 = ${nf(2.25 * a)}`),
    N('Trouver le coefficient qui fait passer de l’effectif de départ de A à celui de B.', 4, `{${b}|${a}} = 4`),
    N('Trouver le premier mois où la chaîne A dépasse la chaîne B.', Math.ceil(x), `_n > {log(4)|log(1,5)}, et ce quotient est environ égal à ${nf(rnd(x, 2))}.`),
    C('Le nombre de départ de chaque chaîne est doublé. Que devient la réponse précédente ?', 'Elle ne change pas', ['Elle est divisée par 2', 'Elle est doublée', 'Elle augmente de 2 mois'], 'Le quotient des deux effectifs reste égal à 4.')
  ];
});

/* ---------- dérivation et degré 3 ---------- */
PLUS('derivee3', 2, () => {
  const a = R(1, 3), b = R(2, 5), c = R(2, 9), A = a === 1 ? '' : a;
  return [
    `On dérive _f(_x) = ${A}_x^{3} − ${b}_x^{2} + ${c}_x, terme par terme.`,
    X('Écrire la dérivée.', (f) => [`_f′(_x) = ${f(3 * a)}_x^{2} + ${f(-2 * b)}_x + ${f(c)}`], `3 × ${a} = ${3 * a} et 2 × (−${b}) = −${2 * b}`),
    N('Calculer _f′(−1).', 3 * a + 2 * b + c, `${3 * a} × 1 − ${2 * b} × (−1) + ${c} = ${3 * a + 2 * b + c}`),
    N('Donner le coefficient directeur de la tangente au point d’abscisse 0.', c, `C’est _f′(0) = ${c}.`)
  ];
});
PLUS('derivee3', 2, () => {
  const b = R(1, 4), c = R(2, 7), y = 1 + b - c, m = 3 + 2 * b - c;
  return [
    `On donne _f(_x) = _x^{3} + ${b}_x^{2} − ${c}_x. On cherche la tangente à la courbe au point d’abscisse 1.`,
    X('Calculer les deux nombres utiles.', (f) => [`_f(1) = ${f(y)}`, `_f′(1) = ${f(m)}`], `_f′(_x) = 3_x^{2} + ${2 * b}_x − ${c}`),
    N('Calculer l’ordonnée à l’origine de cette tangente.', y - m, `${nf(y)} − ${par(m)} × 1 = ${nf(y - m)}`),
    C('Que faut-il regarder pour savoir si la fonction augmente au point d’abscisse 1 ?', 'Le signe de _f′(1)', ['Le signe de _f(1)', 'Le signe de l’ordonnée à l’origine', `Le coefficient de _x^{2}`], `Ici, _f′(1) = ${nf(m)}.`)
  ];
});
PLUS('derivee3', 3, () => {
  const a = R(1, 2), k = R(2, 4), c = 3 * a * k * k;
  return [
    `On donne _f(_x) = ${a === 1 ? '' : a}_x^{3} − ${c}_x + 5. On cherche les points où la tangente est horizontale.`,
    X('Calculer la dérivée.', (f) => [`_f′(_x) = ${f(3 * a)}_x^{2} − ${f(c)}`], `La dérivée de −${c}_x est −${c}.`),
    X('Résoudre _f′(_x) = 0. Donner les solutions de la plus petite à la plus grande.', (f) => [f(-k), f(k)], `_x^{2} = {${c}|${3 * a}} = ${k * k}`),
    X('Calculer les ordonnées de ces points.', (f) => [`_f(−${k}) = ${f(-a * k ** 3 + c * k + 5)}`, `_f(${k}) = ${f(a * k ** 3 - c * k + 5)}`], `${a === 1 ? '' : a + ' × '}${k ** 3} − ${c * k} + 5 = ${nf(a * k ** 3 - c * k + 5)}`)
  ];
});
PLUS('derivee3', 3, () => {
  const p = R(2, 4);
  return [
    `Une équipe installe des panneaux. Le nombre de panneaux posés après _t heures est _N(_t) = −_t^{3} + ${3 * p}_t^{2}, pour _t entre 0 et ${2 * p}. Le rythme de pose est donné par _N′(_t).`,
    X('Calculer la dérivée.', (f) => [`_N′(_t) = ${f(-3)}_t^{2} + ${f(6 * p)}_t`], `3 × (−1) = −3 et 2 × ${3 * p} = ${6 * p}`),
    N(`Calculer le rythme de pose après ${p} heures, en panneaux par heure.`, 3 * p * p, `−3 × ${p * p} + ${6 * p} × ${p} = ${3 * p * p}`),
    N(`Calculer le rythme de pose après ${2 * p} heures, en panneaux par heure.`, 0, `−3 × ${4 * p * p} + ${6 * p} × ${2 * p} = 0`),
    C('Que se passe-t-il à ce dernier instant ?', 'Le nombre de panneaux posés n’augmente plus', ['L’équipe retire des panneaux', 'Aucun panneau n’a été posé', 'Le rythme est maximal'], 'Le rythme est nul.')
  ];
});
PLUS('l_degre3', 2, () => {
  const p = -R(1, 3), q = R(1, 4);
  return [
    `La dérivée d’une fonction _f est _f′(_x) = 3(_x + ${-p})(_x − ${q}).`,
    X('Donner les valeurs qui annulent la dérivée, de la plus petite à la plus grande.', (f) => [f(p), f(q)], 'Un produit est nul quand un de ses facteurs est nul.'),
    X('Donner le signe de la dérivée.', (f) => [`Avant ${nf(p)} : ${f.s('positif', ['positif', 'négatif'])}`, `Entre ${nf(p)} et ${q} : ${f.s('négatif', ['positif', 'négatif'])}`, `Après ${q} : ${f.s('positif', ['positif', 'négatif'])}`], 'Le coefficient de _x^{2} est positif : la dérivée est négative entre ses racines.'),
    C('Quelles sont les variations de _f ?', 'Croissante, décroissante, puis croissante', ['Décroissante, croissante, puis décroissante', 'Décroissante, puis croissante', 'Toujours croissante'], 'Chaque changement de signe de la dérivée change le sens de variation.')
  ];
});
PLUS('l_degre3', 2, () => {
  const c = R(2, 9), d = R(1, 9);
  return [
    `On étudie _f(_x) = _x^{3} + ${c}_x − ${d}.`,
    X('Calculer la dérivée.', (f) => [`_f′(_x) = ${f(3)}_x^{2} + ${f(c)}`], 'La constante disparaît.'),
    C('Quel est le signe de cette dérivée ?', 'Toujours positif', ['Toujours négatif', 'Négatif, puis positif', 'Positif, négatif, puis positif'], `3_x^{2} est positif ou nul, et on ajoute ${c}.`),
    X('Comparer des images sans les calculer.', (f) => [`_f(1,2) ${f.s('<', ['<', '>'])} _f(1,7)`, `_f(−2) ${f.s('>', ['<', '>'])} _f(−3)`], 'La fonction est croissante.'),
    N('Calculer le nombre de solutions de l’équation _f(_x) = 0.', 1, `La fonction augmente toujours, et elle passe de valeurs négatives à des valeurs positives : par exemple, _f(0) = −${d} et _f(${d}) est positif.`)
  ];
});
PLUS('l_degre3', 3, () => {
  const k = R(1, 3), d = pick([1, 2]) , M = 2 * k ** 3 + d, m = -2 * k ** 3 + d;
  return [
    `On étudie _f(_x) = _x^{3} − ${3 * k * k}_x + ${d} sur l’intervalle [−${k + 2} ; ${k + 2}].`,
    X('Donner les valeurs qui annulent la dérivée, de la plus petite à la plus grande.', (f) => [f(-k), f(k)], `3_x^{2} − ${3 * k * k} = 0, donc _x^{2} = ${k * k}.`),
    X('Calculer les images de ces valeurs.', (f) => [`_f(−${k}) = ${f(M)}`, `_f(${k}) = ${f(m)}`], `−${k ** 3} + ${3 * k ** 3} + ${d} = ${M} et ${k ** 3} − ${3 * k ** 3} + ${d} = ${nf(m)}`),
    N(`Calculer _f(${k + 2}).`, (k + 2) ** 3 - 3 * k * k * (k + 2) + d, `${(k + 2) ** 3} − ${3 * k * k * (k + 2)} + ${d} = ${nf((k + 2) ** 3 - 3 * k * k * (k + 2) + d)}`),
    C('L’équation _f(_x) = 0 a-t-elle une solution entre ces deux valeurs ?', 'Oui, car la fonction passe d’une valeur positive à une valeur négative', ['Oui, car la dérivée s’annule deux fois', 'Non, car la fonction est décroissante', 'Non, car les deux images sont positives'], `_f(−${k}) = ${M} et _f(${k}) = ${nf(m)} sont de signes contraires.`)
  ];
});
PLUS('l_degre3', 3, () => {
  const p = pick([2, 4]), q = p + pick([2, 4]), b = (3 * (p + q)) / 2, c = 3 * p * q;
  const g = (x: number) => x ** 3 - b * x * x + c * x;
  return [
    `Le niveau d’une nappe d’eau, en centimètres par rapport à un repère, est _f(_t) = _t^{3} − ${b}_t^{2} + ${c}_t, où _t est le temps en mois.`,
    X('Calculer la dérivée.', (f) => [`_f′(_t) = 3_t^{2} − ${f(2 * b)}_t + ${f(c)}`], `2 × ${b} = ${2 * b}`),
    X('Contrôler deux racines de la dérivée.', (f) => [`_f′(${p}) = ${f(0)}`, `_f′(${q}) = ${f(0)}`], `3 × ${p * p} − ${2 * b} × ${p} + ${c} = 0 et 3 × ${q * q} − ${2 * b} × ${q} + ${c} = 0`),
    C('Pendant quels mois le niveau baisse-t-il ?', `Entre le mois ${p} et le mois ${q}`, [`Avant le mois ${p}`, `Après le mois ${q}`, 'Pendant toute la période'], 'La dérivée est négative entre ses deux racines.'),
    N('Calculer la baisse pendant cette période, en centimètres.', g(p) - g(q), `_f(${p}) = ${g(p)} et _f(${q}) = ${g(q)} : ${g(p)} − ${par(g(q))} = ${g(p) - g(q)}`)
  ];
});
PLUS('extremum@terminale', 2, () => {
  const k = R(1, 3), d = R(2, 9);
  return [
    `Une fonction est définie par _f(_x) = _x^{3} − ${3 * k}_x^{2} + ${d}, pour _x compris entre 0 et ${3 * k}.`,
    X('Calculer la dérivée.', (f) => [`_f′(_x) = ${f(3)}_x^{2} − ${f(6 * k)}_x`], `2 × ${3 * k} = ${6 * k}`),
    X('Résoudre _f′(_x) = 0, avec 3_x(_x − ' + 2 * k + ') = 0. Donner les solutions de la plus petite à la plus grande.', (f) => [f(0), f(2 * k)], 'Un des deux facteurs doit être nul.'),
    N('Calculer le minimum de la fonction sur cet intervalle.', d - 4 * k ** 3, `_f(${2 * k}) = ${8 * k ** 3} − ${12 * k ** 3} + ${d} = ${nf(d - 4 * k ** 3)}`),
    X('Calculer les valeurs aux bornes de l’intervalle.', (f) => [`_f(0) = ${f(d)}`, `_f(${3 * k}) = ${f(d)}`], `${27 * k ** 3} − ${27 * k ** 3} + ${d} = ${d}`)
  ];
});
PLUS('extremum@terminale', 2, () => {
  const k = R(2, 4);
  return [
    `Le résultat d’une entreprise, en milliers d’euros, est _B(_x) = −_x^{3} + ${3 * k * k}_x, pour _x tonnes produites, avec _x compris entre 0 et ${2 * k}.`,
    C('Quelle est la dérivée de _B ?', `_B′(_x) = −3_x^{2} + ${3 * k * k}`, [`_B′(_x) = −3_x^{2} + ${3 * k * k}_x`, `_B′(_x) = −_x^{2} + ${3 * k * k}`, `_B′(_x) = 3_x^{2} + ${3 * k * k}`], 'La dérivée de −_x^{3} est −3_x^{2}.'),
    N('Trouver la production qui annule la dérivée, en tonnes.', k, `_x^{2} = ${k * k}, et _x est positif.`),
    N('Calculer le résultat maximal, en milliers d’euros.', 2 * k ** 3, `−${k ** 3} + ${3 * k * k} × ${k} = ${2 * k ** 3}`),
    N(`Calculer le résultat pour ${2 * k} tonnes, en milliers d’euros.`, -2 * k ** 3, `−${8 * k ** 3} + ${6 * k ** 3} = −${2 * k ** 3}`)
  ];
});
PLUS('extremum@terminale', 3, () => {
  const c = pick([12, 18, 24]), m = c / 6, V = (x: number) => x * (c - 2 * x) ** 2;
  return [
    `Dans une plaque carrée de ${c} cm de côté, on découpe un carré de côté _x à chaque coin, puis on plie pour former une boîte sans couvercle.`,
    C('Quelle formule donne le volume de la boîte, en centimètres cubes ?', `_x(${c} − 2_x)^{2}`, [`_x(${c} − _x)^{2}`, `_x^{2}(${c} − 2_x)`, `4_x(${c} − 2_x)`], `Le fond est un carré de côté ${c} − 2_x et la hauteur est _x.`),
    X('Compléter la dérivée du volume développé, _V(_x) = 4_x^{3} − ' + 4 * c + '_x^{2} + ' + c * c + '_x.', (f) => [`_V′(_x) = ${f(12)}_x^{2} − ${f(8 * c)}_x + ${f(c * c)}`], `3 × 4 = 12 et 2 × ${4 * c} = ${8 * c}`),
    N(`La dérivée s’annule pour _x = ${m} et _x = ${c / 2}. Quelle valeur donne la boîte de plus grand volume, en centimètres ?`, m, `Pour _x = ${c / 2}, il ne reste plus de fond : le volume est nul.`),
    N('Calculer ce volume maximal, en centimètres cubes.', V(m), `${m} × (${c} − ${2 * m})^{2} = ${m} × ${(c - 2 * m) ** 2} = ${nf(V(m))}`)
  ];
});
PLUS('extremum@terminale', 3, () => {
  const p = R(1, 2), q = p + 2, b = 3 * (p + 1), c = 3 * p * q, d = 10;
  const g = (x: number) => x ** 3 - b * x * x + c * x + d;
  return [
    `La température d’un local, en degrés Celsius, est _f(_t) = _t^{3} − ${b}_t^{2} + ${c}_t + ${d}, pour _t entre 0 et ${q + 1}, en heures. Sa dérivée est _f′(_t) = 3(_t − ${p})(_t − ${q}).`,
    X('Calculer les températures utiles.', (f) => [`_f(0) = ${f(g(0))}`, `_f(${p}) = ${f(g(p))}`, `_f(${q}) = ${f(g(q))}`, `_f(${q + 1}) = ${f(g(q + 1))}`], 'On étudie les bornes et les valeurs qui annulent la dérivée.'),
    N('Donner la température maximale sur cette période, en degrés Celsius.', Math.max(g(0), g(p), g(q), g(q + 1)), 'On compare les quatre valeurs.'),
    N('Donner la température minimale sur cette période, en degrés Celsius.', Math.min(g(0), g(p), g(q), g(q + 1)), 'On compare les quatre valeurs.'),
    C('Pourquoi faut-il calculer les valeurs aux bornes ?', 'Un extremum peut être atteint au bord de l’intervalle', ['La dérivée est toujours nulle aux bornes', 'La fonction est constante aux bornes', 'Les bornes donnent toujours le maximum'], 'Annuler la dérivée ne suffit pas pour comparer toutes les températures.')
  ];
});

/* ---------- statistique ---------- */
PLUS('l_modele', 2, () => {
  const k = pick([2, 3]), x = pick([5, 10]);
  return [
    br('Un tableur propose trois modèles pour le même nuage.', '• Affine : R^{2} = 0,91', '• Logarithmique : R^{2} = 0,74', '• Polynomial de degré 2 : R^{2} = 0,998'),
    C('Quel modèle choisir ?', 'Le modèle polynomial', ['Le modèle affine', 'Le modèle logarithmique', 'Les trois sont équivalents'], 'Son R^{2} est le plus proche de 1.'),
    N(`L’équation de ce modèle est _y = ${nf(k / 10)}_x^{2} + 4. Calculer la valeur prévue pour _x = ${x}.`, rnd((k / 10) * x * x + 4, 2), `${nf(k / 10)} × ${x * x} + 4 = ${nf(rnd((k / 10) * x * x + 4, 2))}`),
    N(`Trouver la valeur positive de _x pour laquelle ce modèle prévoit ${nf((k / 10) * 400 + 4)}.`, 20, `_x^{2} = {${nf((k / 10) * 400 + 4)} − 4|${nf(k / 10)}} = 400`)
  ];
});
PLUS('l_modele', 2, () => {
  const a = pick([10, 20]), b = pick([30, 40]);
  return [
    `Le rendement d’un champ selon la dose _x d’engrais est modélisé par _y = ${a} × log(_x) + ${b}, pour _x supérieur ou égal à 1.`,
    X('Calculer des rendements.', (f) => [`Pour _x = 1 : ${f(b)}`, `Pour _x = 10 : ${f(a + b)}`, `Pour _x = 100 : ${f(2 * a + b)}`], 'log(1) = 0, log(10) = 1 et log(100) = 2'),
    N('Calculer le rendement pour _x = 50. Arrondir au dixième.', rnd(a * Math.log10(50) + b, 1), `${a} × log(50) + ${b} ≈ ${nf(rnd(a * Math.log10(50) + b, 1))}`),
    C('Que montre ce modèle ?', 'Le rendement augmente de moins en moins vite', ['Le rendement augmente de plus en plus vite', 'Le rendement diminue', 'Le rendement est proportionnel à la dose'], `Il faut multiplier la dose par 10 pour gagner ${a} unités.`)
  ];
});
PLUS('l_modele', 3, () => {
  const c = pick([5, 8]), q = pick([2, 3]);
  return [
    `Un nuage de points est bien ajusté par _y = _c × _q^{_x}. Deux points du nuage sont sur la courbe : (1 ; ${c * q}) et (3 ; ${c * q ** 3}).`,
    N('Calculer _q^{2}.', q * q, `{${c * q ** 3}|${c * q}} = ${q * q}`),
    X('En déduire les deux nombres, avec _q positif.', (f) => [`_q = ${f(q)}`, `_c = ${f(c)}`], `{${c * q}|${q}} = ${c}`),
    N('Estimer la valeur pour _x = 5.', c * q ** 5, `${c} × ${q}^{5} = ${nf(c * q ** 5)}`),
    C('Pourquoi un ajustement affine donnerait-il une valeur trop petite pour _x = 5 ?', 'La croissance est de plus en plus rapide', ['La croissance est de plus en plus lente', 'La droite ne passe pas par l’origine', 'R^{2} serait égal à 1'], 'Une droite augmente toujours de la même quantité.')
  ];
});
PLUS('l_modele', 3, () => {
  const M = pick([12, 20]), a = pick([2, 4]);
  return [
    `La distance de freinage d’un véhicule, en mètres, est modélisée par _y = ${nf(a / 100 / 4)}_x^{2}, où _x est la vitesse en kilomètres par heure. Les mesures vont de 20 à 80 km/h.`,
    X('Calculer des distances.', (f) => [`À 40 km/h : ${f(rnd((a / 400) * 1600, 2))} m`, `À 80 km/h : ${f(rnd((a / 400) * 6400, 2))} m`], `${nf(a / 400)} × 1 600 = ${nf(rnd(a * 4, 2))} et ${nf(a / 400)} × 6 400 = ${nf(rnd(a * 16, 2))}`),
    N('La vitesse double. Par quel nombre la distance est-elle multipliée ?', 4, '2^{2} = 4'),
    N(`Trouver la vitesse correspondant à une distance de ${nf(a * 9)} m, en kilomètres par heure.`, 60, `_x^{2} = {${a * 9}|${nf(a / 400)}} = 3 600`),
    C(`Le modèle prévoit une distance pour ${M * 10} km/h. Que faut-il préciser ?`, 'Cette vitesse est en dehors des mesures', ['Le modèle est toujours exact', 'La distance est négative', 'Le modèle est affine'], 'L’estimation est moins sûre en dehors de l’intervalle étudié.')
  ];
});

/* ---------- calculs financiers ---------- */
PLUS('interets', 2, () => {
  const k = pick([5000, 8000]), t = pick([2, 3]), n = pick([4, 5]), v = rnd(k * (1 + t / 100) ** n, 2);
  return [
    `On place ${nf(k)} € à intérêts composés, au taux annuel de ${t} %, pendant ${n} ans.`,
    X('Compléter la formule de la valeur acquise.', (f) => [`${f(k)} × ${f(1 + t / 100)}^{${f(n)}}`], 'Le capital est multiplié par le même coefficient chaque année.'),
    N('Calculer la valeur acquise, en euros. Arrondir au centime.', v, `${nf(k)} × ${nf(1 + t / 100)}^{${n}} ≈ ${nf(v)}`),
    N('Calculer le total des intérêts, en euros. Utiliser la valeur arrondie.', rnd(v - k, 2), `${nf(v)} − ${nf(k)} = ${nf(rnd(v - k, 2))}`),
    N('Calculer le pourcentage global d’augmentation. Arrondir au centième.', rnd(((1 + t / 100) ** n - 1) * 100, 2), `${nf(1 + t / 100)}^{${n}} ≈ ${nf(rnd((1 + t / 100) ** n, 4))}`)
  ];
});
PLUS('interets', 2, () => {
  const t = pick([4, 5]), n = pick([3, 4]), v = pick([10000, 20000]), c = rnd(v / (1 + t / 100) ** n, 2);
  return [
    `Une personne veut disposer de ${nf(v)} € dans ${n} ans. Son placement à intérêts composés a un taux annuel de ${t} %.`,
    C('Quelle opération donne la somme à placer aujourd’hui ?', `${nf(v)} × ${nf(1 + t / 100)}^{−${n}}`, [`${nf(v)} × ${nf(1 + t / 100)}^{${n}}`, `${nf(v)} × ${nf(1 - t / 100)}^{${n}}`, `${nf(v)} − ${n * t}`], 'On remonte le temps : on divise par le coefficient à chaque année.'),
    N('Calculer cette somme, en euros. Arrondir au centime.', c, `${nf(v)} × ${nf(1 + t / 100)}^{−${n}} ≈ ${nf(c)}`),
    N('Calculer les intérêts obtenus, en euros. Utiliser la somme arrondie.', rnd(v - c, 2), `${nf(v)} − ${nf(c)} = ${nf(rnd(v - c, 2))}`)
  ];
});
PLUS('interets', 3, () => {
  const k = pick([1000, 2000]), t = 4, n = 15, x = Math.log(2) / Math.log(1.04);
  return [
    `Deux placements de ${nf(k)} € ont le même taux annuel de ${t} %. Le premier est à intérêts simples, le second à intérêts composés.`,
    X(`Calculer les valeurs acquises après ${n} ans, arrondies à l’unité.`, (f) => [`Intérêts simples : ${f(k * (1 + (t * n) / 100))} €`, `Intérêts composés : ${f(Math.round(k * 1.04 ** n))} €`], `${nf(k)} + ${n} × ${(k * t) / 100} = ${nf(k * (1 + (t * n) / 100))} et ${nf(k)} × 1,04^{${n}} ≈ ${nf(Math.round(k * 1.04 ** n))}`),
    N('Trouver la durée qui double le capital à intérêts simples, en années.', 25, `{${nf(k)}|${(k * t) / 100}} = 25`),
    N('Trouver la durée minimale qui double le capital à intérêts composés, en années entières.', Math.ceil(x), `{log(2)|log(1,04)} ≈ ${nf(rnd(x, 2))}`),
    C('Cette dernière durée dépend-elle du capital placé ?', 'Non, elle dépend seulement du taux', ['Oui, elle diminue si le capital augmente', 'Oui, elle augmente si le capital augmente', 'Non, elle est la même pour tous les taux'], 'On résout 1,04^{_n} ≥ 2 : le capital a disparu de l’inéquation.')
  ];
});
PLUS('interets', 3, () => {
  const k = pick([4000, 5000]), n = 2, t = pick([5, 10]), v = k * (1 + t / 100) ** 2;
  return [
    `Un capital de ${nf(k)} €, placé à intérêts composés pendant ${n} ans, atteint ${nf(v)} €. On cherche le taux annuel.`,
    N('Calculer le coefficient multiplicateur global.', rnd(v / k, 4), `{${nf(v)}|${nf(k)}} = ${nf(rnd(v / k, 4))}`),
    N('Calculer le coefficient multiplicateur annuel.', 1 + t / 100, `${nf(rnd(v / k, 4))}^{{1|2}} = ${nf(1 + t / 100)}`),
    N('Donner le taux annuel, en pourcentage.', t, `${nf(1 + t / 100)} − 1 = ${nf(t / 100)}`),
    N('Calculer la valeur acquise un an plus tard, en euros.', rnd(v * (1 + t / 100), 2), `${nf(v)} × ${nf(1 + t / 100)} = ${nf(rnd(v * (1 + t / 100), 2))}`)
  ];
});
PLUS('l_taux', 2, () => {
  const t = pick([6, 9, 12]), m = rnd(t / 12, 2), e = rnd(((1 + m / 100) ** 12 - 1) * 100, 2);
  return [
    `Un crédit annonce un taux mensuel de ${nf(m)} %, à intérêts composés.`,
    N('Calculer le taux annuel proportionnel, en pourcentage.', t, `12 × ${nf(m)} = ${t}`),
    N('Calculer le taux annuel équivalent, en pourcentage. Arrondir au centième.', e, `${nf(rnd(1 + m / 100, 4))}^{12} ≈ ${nf(rnd((1 + m / 100) ** 12, 4))}`),
    C('Pourquoi le taux équivalent est-il plus grand ?', 'Les intérêts de chaque mois produisent aussi des intérêts', ['Une année compte plus de 12 mois', 'Le taux mensuel augmente', 'Le taux proportionnel est une erreur de calcul'], 'Les intérêts sont ajoutés au capital chaque mois.')
  ];
});
PLUS('l_taux', 2, () => {
  const a = pick([4, 21, 44]), m = Math.sqrt(1 + a / 100);
  return [
    `Un prix augmente de ${a} % en deux ans. On cherche le taux annuel moyen.`,
    C('Quel calcul donne le coefficient moyen ?', `${nf(1 + a / 100)}^{{1|2}}`, [`{${nf(1 + a / 100)}|2}`, `${nf(1 + a / 100)}^{2}`, `{${a}|2}`], 'Le coefficient moyen, multiplié par lui-même, donne le coefficient global.'),
    N('Calculer ce coefficient. Arrondir au millième si besoin.', rnd(m, 3), `${nf(1 + a / 100)}^{{1|2}} ${ap(m, rnd(m, 3))} ${nf(rnd(m, 3))}`),
    N('En déduire le taux annuel moyen, en pourcentage. Arrondir au dixième si besoin.', rnd((m - 1) * 100, 1), `${nf(rnd(m, 3))} − 1 = ${nf(rnd(rnd(m, 3) - 1, 3))}`)
  ];
});
PLUS('l_taux', 3, () => {
  const a = pick([10, 20]), g = rnd((1 + a / 100) * (1 - a / 100), 4), m = Math.sqrt(g);
  return [
    `Le cours d’une matière première augmente de ${a} % une année, puis baisse de ${a} % l’année suivante.`,
    N('Calculer le coefficient global.', g, `${nf(1 + a / 100)} × ${nf(1 - a / 100)} = ${nf(g)}`),
    N('Calculer le taux d’évolution global, en pourcentage.', rnd((g - 1) * 100, 2), `${nf(g)} − 1 = ${nf(rnd(g - 1, 4))}`),
    N('Calculer le taux annuel moyen, en pourcentage. Arrondir au centième.', rnd((m - 1) * 100, 2), `${nf(g)}^{{1|2}} ≈ ${nf(rnd(m, 4))}`),
    C('La moyenne des deux taux vaut 0 %. Pourquoi n’est-ce pas le taux moyen ?', 'La baisse porte sur un cours plus élevé que la hausse', ['La hausse porte sur un cours plus élevé que la baisse', 'Les deux taux sont faux', 'Il faut diviser par le nombre de mois'], 'On compare des coefficients, pas des pourcentages.')
  ];
});
PLUS('l_taux', 3, () => {
  const s = pick([1, 2]), e = rnd(((1 + s / 100) ** 4 - 1) * 100, 2), an = s * 4;
  return [
    br('Deux livrets à intérêts composés sont proposés.', `• Livret A : ${s} % par trimestre`, `• Livret B : ${an} % par an`),
    N('Donner le nombre de trimestres dans une année.', 4, 'Un trimestre dure 3 mois.'),
    N('Calculer le taux annuel équivalent du livret A, en pourcentage. Arrondir au centième.', e, `${nf(1 + s / 100)}^{4} ≈ ${nf(rnd((1 + s / 100) ** 4, 4))}`),
    C('Quel livret rapporte le plus en un an ?', 'Le livret A', ['Le livret B', 'Les deux rapportent la même somme', 'Cela dépend du capital placé'], `${nf(e)} % est plus grand que ${an} %.`),
    N('Calculer la différence d’intérêts pour 10 000 € placés un an, en euros. Utiliser le taux arrondi.', rnd((e - an) * 100, 2), `10 000 × (${nf(rnd(e / 100, 4))} − ${nf(an / 100)}) = ${nf(rnd((e - an) * 100, 2))}`)
  ];
});
PLUS('l_emprunt', 2, () => {
  const k = pick([10000, 20000]), t = pick([3, 4]), n = 5, am = k / n, i1 = (k * t) / 100, i2 = ((k - am) * t) / 100;
  return [
    `Un emprunt de ${nf(k)} € est remboursé en ${n} ans par amortissements constants. Le taux annuel est de ${t} %.`,
    N('Calculer l’amortissement annuel, en euros.', am, `{${nf(k)}|${n}} = ${nf(am)}`),
    X('Calculer les intérêts.', (f) => [`Année 1 : ${f(i1)} €`, `Année 2 : ${f(i2)} €`], `Le capital restant dû en année 2 est ${nf(k - am)} €.`),
    N('Calculer la deuxième annuité, en euros.', am + i2, `${nf(am)} + ${nf(i2)} = ${nf(am + i2)}`),
    N('Calculer le capital restant dû à la fin de la troisième année, en euros.', k - 3 * am, `${nf(k)} − 3 × ${nf(am)} = ${nf(k - 3 * am)}`)
  ];
});
PLUS('l_emprunt', 2, () => {
  const k = pick([3000, 6000]), t = 0.5, m = pick([200, 250]), i = k * 0.005, a = m - i, r = k - a;
  return [
    `Un emprunt de ${nf(k)} € est remboursé par mensualités constantes de ${m} €. Le taux mensuel est de ${nf(t)} %.`,
    N('Calculer les intérêts du premier mois, en euros.', i, `${nf(k)} × 0,005 = ${nf(i)}`),
    N('Calculer le capital remboursé le premier mois, en euros.', a, `${m} − ${nf(i)} = ${nf(a)}`),
    N('Calculer les intérêts du deuxième mois, en euros. Arrondir au centime si besoin.', rnd(r * 0.005, 2), `Le capital restant dû est ${nf(r)} € : ${nf(r)} × 0,005 ${ap(r * 0.005, rnd(r * 0.005, 2))} ${nf(rnd(r * 0.005, 2))}`),
    C('Comment évolue la part du capital remboursé dans la mensualité ?', 'Elle augmente chaque mois', ['Elle diminue chaque mois', 'Elle est constante', 'Elle augmente, puis diminue'], 'Les intérêts diminuent et la mensualité ne change pas.')
  ];
});
PLUS('l_emprunt', 3, () => {
  const k = pick([12000, 24000]), t = pick([3, 5]), n = 4, am = k / n, I = (((k * t) / 100) * (n + 1)) / 2;
  return [
    `Un emprunt de ${nf(k)} € est remboursé en ${n} ans par amortissements constants, au taux annuel de ${t} %. Des frais de dossier de 150 € s’ajoutent.`,
    X('Calculer les intérêts de chaque année.', (f) => [0, 1, 2, 3].map((j) => `Année ${j + 1} : ${f(((k - j * am) * t) / 100)} €`), `Le capital restant dû diminue de ${nf(am)} € chaque année.`),
    N('Calculer le coût total de l’emprunt, frais compris, en euros.', I + 150, `${[0, 1, 2, 3].map((j) => nf(((k - j * am) * t) / 100)).join(' + ')} + 150 = ${nf(I + 150)}`),
    N('Calculer la part de ce coût par rapport à la somme empruntée, en pourcentage. Arrondir au dixième.', rnd(((I + 150) / k) * 100, 1), `{${nf(I + 150)}|${nf(k)}} ${ap((I + 150) / k, rnd((I + 150) / k, 3))} ${nf(rnd((I + 150) / k, 3))}`),
    C('Quelle est la nature de la suite des intérêts annuels ?', 'Arithmétique', ['Géométrique', 'Ni arithmétique, ni géométrique', 'Constante'], `Ils diminuent de ${nf((am * t) / 100)} € chaque année.`)
  ];
});
PLUS('l_emprunt', 3, () => {
  const a = pick([3, 4]), k = 10000, b = 1 + a / 100, an = rnd((k * (a / 100)) / (1 - b ** -3), 2);
  return [
    br('L’annuité constante d’un emprunt est donnée par _A = {_C × _t|1 − (1 + _t)^{−_n}}.', `• Capital emprunté _C : 10 000 €`, `• Taux annuel _t : ${nf(a / 100)}`, '• Nombre d’années _n : 3'),
    X('Remplacer dans la formule.', (f) => [`_A = {10 000 × ${f(a / 100)}|1 − ${f(b)}^{−3}}`], `1 + ${nf(a / 100)} = ${nf(b)}`),
    N('Calculer l’annuité, en euros. Arrondir au centime.', an, `_A ≈ ${nf(an)}`),
    N('Calculer le coût de l’emprunt avec cette annuité arrondie, en euros.', rnd(3 * an - k, 2), `3 × ${nf(an)} − 10 000 = ${nf(rnd(3 * an - k, 2))}`),
    C('On allonge la durée avec le même taux. Que se passe-t-il ?', 'L’annuité baisse, mais le coût augmente', ['L’annuité et le coût baissent', 'L’annuité et le coût augmentent', 'L’annuité augmente, mais le coût baisse'], 'On rembourse moins par an, mais on paie des intérêts plus longtemps.')
  ];
});

/* ---------- vecteurs ---------- */
PLUS('vecteurs', 2, () => {
  const x = R(1, 4), y = R(2, 6), a = R(2, 5), b = pick([-4, -3, 3, 4]);
  return [
    `On donne les points A(${x} ; ${y}) et B(${x + a} ; ${y + b}).`,
    X('Calculer les coordonnées du vecteur AB.', (f) => [`(${f(a)} ; ${f(b)})`], `${x + a} − ${x} = ${a} et ${y + b} − ${y} = ${nf(b)}`),
    X('Donner les coordonnées du vecteur BA.', (f) => [`(${f(-a)} ; ${f(-b)})`], 'C’est le vecteur opposé.'),
    X('Calculer les coordonnées du milieu du segment [AB].', (f) => [`(${f(x + a / 2)} ; ${f(y + b / 2)})`], `{${x} + ${x + a}|2} = ${nf(x + a / 2)} et {${y} + ${par(y + b)}|2} = ${nf(y + b / 2)}`)
  ];
});
PLUS('vecteurs', 2, () => {
  const [p, q, r] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), k = R(2, 3);
  return [
    `On donne le vecteur _u(${p} ; −${q}).`,
    N('Calculer la norme du vecteur _u.', r, `${p}^{2} + (−${q})^{2} = ${r * r}, et ${r}^{2} = ${r * r}.`),
    X(`Calculer les coordonnées du vecteur ${k}_u.`, (f) => [`(${f(k * p)} ; ${f(-k * q)})`], `On multiplie chaque coordonnée par ${k}.`),
    N(`Calculer la norme du vecteur ${k}_u.`, k * r, `${k} × ${r} = ${k * r}`),
    C('Le vecteur −_u est-il plus court que _u ?', 'Non, les deux vecteurs ont la même norme', ['Oui, car ses coordonnées sont opposées', 'Oui, car sa norme est négative', 'Non, il est deux fois plus long'], 'Le carré de chaque coordonnée ne change pas.')
  ];
});
PLUS('vecteurs', 3, () => {
  const ax = R(0, 2), ay = R(0, 2), a = R(3, 6), b = R(1, 3), c = R(1, 2), d = R(3, 5);
  return [
    `On donne les points A(${ax} ; ${ay}), B(${ax + a} ; ${ay + b}) et C(${ax + a + c} ; ${ay + b + d}). On cherche le point D tel que ABCD soit un parallélogramme.`,
    C('Quelle égalité de vecteurs faut-il utiliser ?', 'vecteur AB = vecteur DC', ['vecteur AB = vecteur CD', 'vecteur AC = vecteur BD', 'vecteur AB = vecteur BC'], 'Les côtés [AB] et [DC] sont parcourus dans le même sens.'),
    X('Trouver les coordonnées de D.', (f) => [`(${f(ax + c)} ; ${f(ay + d)})`], `On retire les coordonnées du vecteur AB, (${a} ; ${b}), à celles de C.`),
    N('Calculer la longueur AC. Arrondir au dixième.', rnd(Math.hypot(a + c, b + d), 1), `AC^{2} = ${a + c}^{2} + ${b + d}^{2} = ${(a + c) ** 2 + (b + d) ** 2}`)
  ];
});
PLUS('vecteurs', 3, () => {
  const [p, q, r] = pick([[30, 40, 50], [60, 80, 100]]);
  return [
    `Une caisse est tirée par deux câbles. Les forces, en newtons, sont représentées par les vecteurs _u(${p} ; 0) et _v(0 ; ${q}).`,
    X('Calculer les coordonnées de la somme des deux forces.', (f) => [`(${f(p)} ; ${f(q)})`], 'On additionne les coordonnées.'),
    N('Calculer l’intensité de cette somme, en newtons.', r, `${p}^{2} + ${q}^{2} = ${nf(r * r)}, et ${r}^{2} = ${nf(r * r)}.`),
    X('Trouver la force qui maintient la caisse immobile.', (f) => [`(${f(-p)} ; ${f(-q)})`], 'Elle doit être opposée à la somme des deux autres.'),
    C('Pourquoi l’intensité totale n’est-elle pas ' + (p + q) + ' N ?', 'Les deux forces n’ont pas la même direction', ['Les deux forces n’ont pas la même intensité', 'Une des forces est négative', 'Le frottement est oublié'], 'On additionne les vecteurs, pas leurs normes.')
  ];
});
PLUS('l_colin', 2, () => {
  const a = R(2, 5), b = R(1, 4), k = pick([-3, -2, 2, 3]);
  return [
    `On donne les vecteurs _u(${a} ; ${b}) et _v(${k * a} ; ${k * b}).`,
    N('Trouver le nombre _k tel que _v = _k_u.', k, `${nf(k * a)} = ${nf(k)} × ${a} et ${nf(k * b)} = ${nf(k)} × ${b}`),
    C('Que peut-on dire de ces vecteurs ?', `Ils ont la même direction et ${k > 0 ? 'le même sens' : 'des sens contraires'}`, [`Ils ont la même direction et ${k > 0 ? 'des sens contraires' : 'le même sens'}`, 'Ils sont perpendiculaires', 'Ils ont la même norme'], `Le nombre ${nf(k)} est ${k > 0 ? 'positif' : 'négatif'}.`),
    N(`La norme de _u est notée 1 unité. Donner la norme de _v dans cette unité.`, Math.abs(k), 'Une norme est toujours positive.')
  ];
});
PLUS('l_colin', 2, () => {
  const a = R(2, 4), b = a + R(1, 3), k = R(2, 3);
  return [
    `Une personne affirme que _u(${a} ; ${b}) et _v(${a + k} ; ${b + k}) sont colinéaires, car on ajoute ${k} à chaque coordonnée.`,
    X('Calculer les produits en croix.', (f) => [`${a} × ${b + k} = ${f(a * (b + k))}`, `${b} × ${a + k} = ${f(b * (a + k))}`], 'On multiplie chaque coordonnée de _u par l’autre coordonnée de _v.'),
    C('Que faut-il répondre ?', 'Les vecteurs ne sont pas colinéaires', ['L’affirmation et la justification sont justes', 'Les vecteurs sont égaux', 'Les vecteurs sont opposés'], 'Il faut multiplier les deux coordonnées par un même nombre, et non leur ajouter un même nombre.'),
    X('Donner un vecteur colinéaire à _u, de première coordonnée ' + 10 * a + '.', (f) => [`(${10 * a} ; ${f(10 * b)})`], `On multiplie par 10.`)
  ];
});
PLUS('l_colin', 3, () => {
  const a = R(1, 3), b = R(2, 4), k = R(3, 4), x = R(0, 2), y = R(1, 3);
  return [
    `On donne les points A(${x} ; ${y}), B(${x + a} ; ${y + b}) et C(${x + k * a} ; _m). On cherche _m pour que les trois points soient alignés.`,
    X('Calculer les premières coordonnées.', (f) => [`vecteur AB : ${f(a)}`, `vecteur AC : ${f(k * a)}`], `${x + a} − ${x} = ${a} et ${x + k * a} − ${x} = ${k * a}`),
    N('Trouver le nombre par lequel il faut multiplier le vecteur AB pour obtenir le vecteur AC.', k, `{${k * a}|${a}} = ${k}`),
    N('En déduire _m.', y + k * b, `_m − ${y} = ${k} × ${b} = ${k * b}, donc _m = ${y + k * b}.`),
    C('Où se trouve le point B ?', 'Entre A et C', ['Après C', 'Avant A', 'Au milieu de [AC]'], `Le vecteur AC est ${k} fois plus long que le vecteur AB, dans le même sens.`)
  ];
});
PLUS('l_colin', 3, () => {
  const a = R(2, 4), b = R(1, 3), k = pick([2, 3]), d = R(1, 2);
  return [
    `Deux rails sont représentés par les droites (AB) et (CD), avec A(0 ; ${d}), B(${a} ; ${b + d}), C(1 ; 0) et D(${1 + k * a} ; ${k * b}).`,
    X('Calculer les coordonnées des vecteurs.', (f) => [`vecteur AB : (${f(a)} ; ${f(b)})`, `vecteur CD : (${f(k * a)} ; ${f(k * b)})`], 'On soustrait les coordonnées du point de départ.'),
    C('Que peut-on dire des rails ?', 'Ils sont parallèles', ['Ils se coupent', 'Ils sont perpendiculaires', 'On ne peut rien dire'], `Le vecteur CD est égal à ${k} fois le vecteur AB.`),
    N('Calculer le quotient des longueurs {CD|AB}.', k, `La longueur est multipliée par ${k}.`),
    X(`Trouver le point E tel que le vecteur CE soit égal au vecteur AB.`, (f) => [`(${f(1 + a)} ; ${f(b)})`], `1 + ${a} = ${1 + a} et 0 + ${b} = ${b}`)
  ];
});
PLUS('l_espace', 2, () => {
  const x = R(1, 3), y = R(1, 3), z = R(1, 4);
  return [
    `On donne les points A(${x} ; ${y} ; ${z}) et B(${x + 2} ; ${y + 3} ; ${z + 6}).`,
    X('Calculer les coordonnées du vecteur AB.', (f) => [`(${f(2)} ; ${f(3)} ; ${f(6)})`], 'On soustrait les coordonnées de A à celles de B.'),
    N('Calculer la distance AB.', 7, '2^{2} + 3^{2} + 6^{2} = 49, et 7^{2} = 49.'),
    X('Trouver le point C tel que le vecteur BC soit égal au vecteur AB.', (f) => [`(${f(x + 4)} ; ${f(y + 6)} ; ${f(z + 12)})`], 'On ajoute les coordonnées du vecteur AB à celles de B.')
  ];
});
PLUS('l_espace', 2, () => {
  const a = R(4, 8), b = R(3, 6), c = R(2, 5);
  return [
    br(`Une caisse a la forme d’un pavé droit ABCDEFGH. Le coin A est l’origine du repère.`, `• B(${a} ; 0 ; 0)`, `• D(0 ; ${b} ; 0)`, `• E(0 ; 0 ; ${c})`, 'Le point G est le coin opposé à A.'),
    X('Donner les coordonnées de G.', (f) => [`(${f(a)} ; ${f(b)} ; ${f(c)})`], 'Le vecteur AG est la somme des vecteurs AB, AD et AE.'),
    N('Calculer la longueur de la diagonale AG. Arrondir au dixième.', rnd(Math.hypot(a, b, c), 1), `${a}^{2} + ${b}^{2} + ${c}^{2} = ${a * a + b * b + c * c}`),
    C(`Une tige de ${Math.ceil(Math.hypot(a, b, c)) + 1} unités tient-elle dans la caisse ?`, 'Non, elle est plus longue que la diagonale', ['Oui, en la plaçant en diagonale', 'Oui, en la posant au fond', 'On ne peut pas le savoir'], 'La diagonale est la plus grande longueur possible dans la caisse.')
  ];
});
PLUS('l_espace', 3, () => {
  const a = R(1, 3), b = R(1, 3), c = R(2, 4), k = R(2, 4);
  return [
    `On étudie l’alignement des points A(1 ; 0 ; 2), B(${1 + a} ; ${b} ; ${2 + c}) et C(${1 + k * a} ; ${k * b} ; ${2 + k * c}).`,
    X('Calculer les coordonnées des vecteurs.', (f) => [`vecteur AB : (${f(a)} ; ${f(b)} ; ${f(c)})`, `vecteur AC : (${f(k * a)} ; ${f(k * b)} ; ${f(k * c)})`], 'On soustrait les coordonnées de A.'),
    N('Trouver le nombre _k tel que le vecteur AC soit égal à _k fois le vecteur AB.', k, `Les trois coordonnées sont multipliées par ${k}.`),
    C('Que peut-on conclure ?', 'Les points A, B et C sont alignés', ['Les points A, B et C forment un triangle', 'B et C sont confondus', 'On ne peut pas conclure dans l’espace'], 'Les vecteurs AB et AC sont colinéaires et partent du même point.'),
    N('Calculer la distance AB. Arrondir au dixième.', rnd(Math.hypot(a, b, c), 1), `${a}^{2} + ${b}^{2} + ${c}^{2} = ${a * a + b * b + c * c}`)
  ];
});
PLUS('l_espace', 3, () => {
  const k = pick([10, 20]);
  return [
    `Un drone part du point D(0 ; 0 ; ${k}). Il se déplace selon le vecteur _u(${2 * k} ; ${3 * k} ; 0), puis selon le vecteur _v(${4 * k} ; 0 ; ${2 * k}). Les distances sont en mètres.`,
    X('Calculer les coordonnées de la somme _u + _v.', (f) => [`(${f(6 * k)} ; ${f(3 * k)} ; ${f(2 * k)})`], 'On additionne les coordonnées de même rang.'),
    X('Trouver le point d’arrivée.', (f) => [`(${f(6 * k)} ; ${f(3 * k)} ; ${f(3 * k)})`], `L’altitude de départ est ${k} m.`),
    N('Calculer la distance en ligne droite entre le départ et l’arrivée, en mètres.', 7 * k, `${nf(36 * k * k)} + ${nf(9 * k * k)} + ${nf(4 * k * k)} = ${nf(49 * k * k)}, et ${7 * k}^{2} = ${nf(49 * k * k)}.`),
    C('Le drone fait les deux déplacements dans l’ordre inverse. Où arrive-t-il ?', 'Au même point', ['Plus haut', 'Plus bas', 'Au point de départ'], 'L’ordre ne change pas la somme de deux vecteurs.')
  ];
});

/* ---------- trigonométrie ---------- */
const DEG = [30, 45, 60] as const;
PLUS('l_cercle', 2, () => {
  const d = pick([60, 120, 135, 210, 240, 300]), g = ((a, b): number => { while (b) [a, b] = [b, a % b]; return a; })(d, 180), n = d / g, m = 180 / g;
  return [
    `Un point M du cercle trigonométrique est associé à un angle de ${d}°.`,
    X('Convertir cet angle en radians.', (f) => [`{${f(n)}π|${f(m)}}`], `{${d}|180} = {${n}|${m}}`),
    C('Dans quel quart du cercle se trouve M ?', d < 90 ? 'En haut à droite' : d < 180 ? 'En haut à gauche' : d < 270 ? 'En bas à gauche' : 'En bas à droite', ['En haut à droite', 'En haut à gauche', 'En bas à gauche', 'En bas à droite'].filter((z) => z !== (d < 90 ? 'En haut à droite' : d < 180 ? 'En haut à gauche' : d < 270 ? 'En bas à gauche' : 'En bas à droite')), 'On tourne dans le sens contraire des aiguilles d’une montre, à partir de la droite.'),
    N('Donner l’angle compris entre −180° et 180° associé au même point.', d > 180 ? d - 360 : d, d > 180 ? `${d} − 360 = ${d - 360}` : `${d}° est déjà dans cet intervalle.`)
  ];
});
PLUS('l_cercle', 2, () => {
  const c = pick([0.6, 0.8]), s = rnd(Math.sqrt(1 - c * c), 1);
  return [
    `Un angle _x compris entre 0° et 90° vérifie cos(_x) = ${nf(c)}.`,
    N('Calculer sin^{2}(_x), avec cos^{2}(_x) + sin^{2}(_x) = 1.', rnd(1 - c * c, 2), `1 − ${nf(c)}^{2} = 1 − ${nf(rnd(c * c, 2))} = ${nf(rnd(1 - c * c, 2))}`),
    N('En déduire sin(_x).', s, `Entre 0° et 90°, le sinus est positif, et ${nf(s)}^{2} = ${nf(rnd(s * s, 2))}.`),
    N('Un autre angle a le même cosinus et un sinus négatif. Donner son sinus.', -s, 'Les deux points du cercle sont symétriques par rapport à l’axe des abscisses.')
  ];
});
PLUS('l_cercle', 3, () => {
  const r = pick([20, 30]), h = r + 2, d = pick([30, 150]);
  return [
    `Une grande roue a un rayon de ${r} m et son centre est à ${h} m du sol. Une cabine est repérée par l’angle _x. Sa hauteur, en mètres, est ${h} + ${r} × sin(_x).`,
    X('Calculer la hauteur pour des positions particulières.', (f) => [`_x = 0° : ${f(h)} m`, `_x = 90° : ${f(h + r)} m`, `_x = 270° : ${f(h - r)} m`], 'sin(0°) = 0, sin(90°) = 1 et sin(270°) = −1'),
    N(`Calculer la hauteur pour _x = ${d}°, en mètres.`, h + r / 2, `sin(${d}°) = 0,5, donc ${h} + ${r} × 0,5 = ${h + r / 2}.`),
    C('Combien de positions de la cabine ont cette même hauteur pendant un tour ?', '2', ['1', '3', '4'], 'Une fois en montant, une fois en descendant.'),
    N('La roue fait un tour en 6 minutes. Calculer le temps nécessaire pour passer de 0° à 90°, en minutes.', 1.5, '90° représente un quart de tour : {6|4} = 1,5.')
  ];
});
PLUS('l_cercle', 3, () => {
  const n = pick([2, 3]), d = pick([60, 90, 120]);
  return [
    `Un point tourne sur le cercle trigonométrique. Il part de la droite et parcourt un angle de ${360 * n + d}° dans le sens contraire des aiguilles d’une montre.`,
    X('Décrire son trajet.', (f) => [`${f(n)} tours complets, puis ${f(d)}°`], `${360 * n + d} = ${n} × 360 + ${d}`),
    N('Calculer la longueur parcourue sur ce cercle de rayon 1. Arrondir au dixième.', rnd(((360 * n + d) * Math.PI) / 180, 1), `{${360 * n + d}|180} × π ≈ ${nf(rnd(((360 * n + d) * Math.PI) / 180, 1))}`),
    N('Donner le cosinus de l’angle final.', { 60: 0.5, 90: 0, 120: -0.5 }[d] as number, `Il est égal à cos(${d}°) : les tours complets ne changent pas la position.`)
  ];
});
PLUS('l_angass', 2, () => {
  const d = pick([20, 35, 50, 65]), c = rnd(Math.cos((d * Math.PI) / 180), 2), s = rnd(Math.sin((d * Math.PI) / 180), 2);
  return [
    `On donne cos(${d}°) ≈ ${nf(c)} et sin(${d}°) ≈ ${nf(s)}. Utiliser les symétries du cercle trigonométrique.`,
    X('Donner les valeurs pour l’angle opposé.', (f) => [`cos(−${d}°) ≈ ${f(c)}`, `sin(−${d}°) ≈ ${f(-s)}`], 'Les points sont symétriques par rapport à l’axe des abscisses.'),
    X('Donner les valeurs pour l’angle supplémentaire.', (f) => [`cos(${180 - d}°) ≈ ${f(-c)}`, `sin(${180 - d}°) ≈ ${f(s)}`], 'Les points sont symétriques par rapport à l’axe des ordonnées.'),
    C('Quel angle a un cosinus et un sinus opposés à ceux de ' + d + '° ?', `${180 + d}°`, [`${180 - d}°`, `${360 - d}°`, `${90 + d}°`], 'Le point est à l’opposé sur le cercle : on ajoute un demi-tour.')
  ];
});
PLUS('l_angass', 2, () => {
  const d = pick(DEG);
  const nom = { 30: ['{√3|2}', '{1|2}'], 45: ['{√2|2}', '{√2|2}'], 60: ['{1|2}', '{√3|2}'] }[d];
  const autres = ['{1|2}', '{√2|2}', '{√3|2}'];
  return [
    `On connaît les valeurs exactes du cosinus et du sinus de ${d}°.`,
    C(`Donner la valeur exacte de cos(${d}°).`, nom[0], [...autres.filter((z) => z !== nom[0]), '1'], 'C’est une valeur remarquable du cours.'),
    C(`Donner la valeur exacte de sin(${180 - d}°).`, nom[1], [...autres.filter((z) => z !== nom[1]), `−${nom[1]}`], `sin(180° − ${d}°) = sin(${d}°)`),
    C(`Donner la valeur exacte de cos(${180 - d}°).`, `−${nom[0]}`, [nom[0], ...autres.filter((z) => z !== nom[0]).map((z) => `−${z}`)], `cos(180° − ${d}°) = −cos(${d}°)`)
  ];
});
PLUS('l_angass', 3, () => {
  const d = pick([25, 40]), c = rnd(Math.cos((d * Math.PI) / 180), 2), s = rnd(Math.sin((d * Math.PI) / 180), 2);
  return [
    `On donne cos(${d}°) ≈ ${nf(c)} et sin(${d}°) ≈ ${nf(s)}.`,
    X('Échanger cosinus et sinus.', (f) => [`cos(${90 - d}°) ≈ ${f(s)}`, `sin(${90 - d}°) ≈ ${f(c)}`], `${90 - d} = 90 − ${d} : le cosinus de l’un est le sinus de l’autre.`),
    X('Calculer pour un angle plus grand.', (f) => [`cos(${180 + d}°) ≈ ${f(-c)}`, `sin(${180 + d}°) ≈ ${f(-s)}`], 'Ajouter 180° change les deux signes.'),
    N(`Calculer cos(${d}°) + cos(${180 - d}°).`, 0, `cos(${180 - d}°) = −cos(${d}°)`),
    N(`Calculer sin(${d}°) + sin(−${d}°).`, 0, `sin(−${d}°) = −sin(${d}°)`)
  ];
});
PLUS('l_angass', 3, () => {
  const [q, d] = pick([[6, 30], [4, 45], [3, 60]]);
  return [
    `On veut situer l’angle {${q - 1}π|${q}} par rapport à l’angle {π|${q}}.`,
    X('Convertir en degrés.', (f) => [`{π|${q}} = ${f(d)}°`, `{${q - 1}π|${q}} = ${f(180 - d)}°`], `{180|${q}} = ${d}`),
    N('Calculer la somme de ces deux angles, en degrés.', 180, `${d} + ${180 - d} = 180`),
    C('Quelle égalité est vraie ?', `sin({${q - 1}π|${q}}) = sin({π|${q}})`, [`cos({${q - 1}π|${q}}) = cos({π|${q}})`, `sin({${q - 1}π|${q}}) = −sin({π|${q}})`, `sin({${q - 1}π|${q}}) = cos({π|${q}}) + 1`], 'Deux angles supplémentaires ont le même sinus et des cosinus opposés.'),
    N(`Calculer cos({${q - 1}π|${q}}). Arrondir au centième.`, rnd(-Math.cos((d * Math.PI) / 180), 2), `−cos(${d}°) ${ap(Math.cos((d * Math.PI) / 180), rnd(Math.cos((d * Math.PI) / 180), 2))} ${nf(rnd(-Math.cos((d * Math.PI) / 180), 2))}`)
  ];
});
PLUS('l_eqtrig', 2, () => {
  const d = pick([30, 60]), v = 0.5, co = d === 60;
  return [
    `On veut résoudre ${co ? 'cos' : 'sin'}(_x) = 0,5, pour _x compris entre 0° et 360°.`,
    N('Donner la plus petite solution, en degrés.', d, `${co ? 'cos' : 'sin'}(${d}°) = ${nf(v)}`),
    N('Donner l’autre solution, en degrés.', co ? 360 - d : 180 - d, co ? `cos(360° − ${d}°) = cos(${d}°)` : `sin(180° − ${d}°) = sin(${d}°)`),
    C('Combien de solutions l’équation ' + (co ? 'cos' : 'sin') + '(_x) = 1,5 possède-t-elle ?', '0', ['1', '2', 'Une infinité'], 'Un cosinus et un sinus sont toujours compris entre −1 et 1.')
  ];
});
PLUS('l_eqtrig', 2, () => {
  const v = pick([0.3, 0.4, 0.7]), a = rnd((Math.acos(v) * 180) / Math.PI, 1);
  return [
    `On veut résoudre cos(_x) = −${nf(v)}, pour _x compris entre −180° et 180°.`,
    N(`Trouver l’angle compris entre 0° et 180°. Arrondir au dixième de degré.`, rnd(180 - (Math.acos(v) * 180) / Math.PI, 1), `L’angle dont le cosinus est ${nf(v)} mesure environ ${nf(a)}°, et cos(180° − _x) = −cos(_x).`),
    N('Donner la solution négative, avec le même arrondi.', -rnd(180 - (Math.acos(v) * 180) / Math.PI, 1), 'Deux angles opposés ont le même cosinus.'),
    C('Où sont les points du cercle qui correspondent à ces solutions ?', 'Dans la moitié gauche du cercle', ['Dans la moitié droite du cercle', 'Dans la moitié haute du cercle', 'Dans la moitié basse du cercle'], 'Le cosinus est l’abscisse du point, et elle est négative.')
  ];
});
PLUS('l_eqtrig', 3, () => {
  const A = pick([2, 4]), m = pick([5, 6]);
  return [
    `La hauteur d’eau dans un port, en mètres, est _h(_t) = ${m} + ${A} × sin(30_t), où _t est le temps en heures et 30_t est un angle en degrés.`,
    X('Donner les hauteurs extrêmes.', (f) => [`Minimum : ${f(m - A)} m`, `Maximum : ${f(m + A)} m`], 'Le sinus est compris entre −1 et 1.'),
    N(`La hauteur est égale à ${m + A / 2} m. Calculer la valeur de sin(30_t).`, 0.5, `{${m + A / 2} − ${m}|${A}} = 0,5`),
    X('Trouver les deux premiers instants correspondants, en heures.', (f) => [f(1), f(5)], '30_t = 30 ou 30_t = 150'),
    N('Calculer la durée entre deux marées hautes, en heures.', 12, 'Un tour complet correspond à 360° : {360|30} = 12.')
  ];
});
PLUS('l_eqtrig', 3, () => {
  const U = pick([10, 20]), T = 20;
  return [
    `Une tension sinusoïdale a pour valeur maximale ${U} V et pour période ${T} ms. À l’instant 0, elle est nulle et augmente.`,
    X('Calculer l’angle parcouru pendant une durée donnée.', (f) => [`En 20 ms : ${f(360)}°`, `En 5 ms : ${f(90)}°`], 'Une période correspond à un tour complet. 5 ms est le quart de 20 ms.'),
    N('Calculer la tension à l’instant 5 ms, en volts.', U, `${U} × sin(90°) = ${U}`),
    N(`La tension vaut ${U / 2} V pour la première fois. Donner l’angle correspondant, en degrés.`, 30, `sin(_x) = {${U / 2}|${U}} = 0,5`),
    N('Calculer la fréquence de cette tension, en hertz.', 50, '{1|0,02} = 50')
  ];
});

/* ---------- programmation ---------- */
PLUS('py_seuil', 2, () => {
  const a = pick([10, 20]), r = R(3, 6), s = a + r * R(4, 6) + 1;
  const n = Math.ceil((s - a) / r);
  return [
    `Voici un programme :${PY(`u = ${a}`, 'n = 1', `while u < ${s}:`, `    u = u + ${r}`, '    n = n + 1', 'print(n, u)')}`,
    X('Calculer les valeurs après deux tours de boucle.', (f) => [`u = ${f(a + 2 * r)}`, `n = ${f(3)}`], `${a} + 2 × ${r} = ${a + 2 * r}`),
    C('Quelle est la nature de la suite des valeurs de u ?', 'Arithmétique', ['Géométrique', 'Ni arithmétique, ni géométrique', 'Constante'], `On ajoute ${r} à chaque tour.`),
    X('Donner les nombres affichés.', (f) => [`n = ${f(n + 1)}`, `u = ${f(a + n * r)}`], `La boucle s’arrête quand u atteint au moins ${s}, après ${n} tours.`)
  ];
});
PLUS('py_seuil', 2, () => {
  const a = pick([100, 500]);
  return [
    `Un élève cherche quand une valeur dépasse ${nf(10 * a)} :${PY(`v = ${a}`, 'n = 0', `while v < ${10 * a}:`, '    n = n + 1', 'print(n)')}`,
    C('Que se passe-t-il quand on lance ce programme ?', 'Il ne s’arrête jamais', ['Il affiche 0', 'Il affiche 10', 'Il affiche une erreur'], 'La valeur de v ne change pas : la condition reste toujours vraie.'),
    C('Quelle ligne faut-il ajouter dans la boucle pour une hausse de 50 % à chaque tour ?', 'v = v * 1.5', ['v = v + 50', 'v = v * 0.5', 'v = 1.5'], 'Augmenter de 50 % revient à multiplier par 1,5.'),
    N('Donner le nombre affiché après cette correction.', 6, `1,5^{5} ≈ 7,59 et 1,5^{6} ≈ 11,39 : il faut dépasser 10 fois la valeur de départ.`)
  ];
});
PLUS('py_seuil', 3, () => {
  const k = pick([1000, 2000]), q = 1.1;
  let s = 0, u = k, n = 0;
  while (s < 5 * k) { s += u; u *= q; n++; }
  return [
    `On verse ${nf(k)} € la première année, puis 10 % de plus chaque année. Le programme cherche quand le total atteint ${nf(5 * k)} €.${PY(`u = ${k}`, 's = 0', 'n = 0', `while s < ${5 * k}:`, '    s = s + u', '    u = u * 1.1', '    n = n + 1', 'print(n)')}`,
    C('Que contient la variable s ?', 'Le total des versements', ['Le dernier versement', 'Le nombre d’années', 'Le taux d’augmentation'], 'On lui ajoute le versement de chaque année.'),
    X('Calculer les valeurs après deux tours.', (f) => [`s = ${f(rnd(2.1 * k, 2))}`, `u = ${f(rnd(1.21 * k, 2))}`], `${nf(k)} + ${nf(1.1 * k)} = ${nf(2.1 * k)} et ${nf(1.1 * k)} × 1,1 = ${nf(rnd(1.21 * k, 2))}`),
    N('Donner le nombre affiché.', n, `Après 4 ans, le total est ${nf(rnd(k * 4.641, 0))} €. Après 5 ans, il est d’environ ${nf(rnd(k * 6.1051, 0))} €.`)
  ];
});
PLUS('py_seuil', 3, () => {
  const a = pick([50, 80]), b = pick([300, 400]);
  let x = a, y = b, n = 0;
  while (x < y) { x *= 2; y += 100; n++; }
  return [
    `Deux stocks évoluent chaque semaine. Le premier double, le second augmente de 100 pièces.${PY(`a = ${a}`, `b = ${b}`, 'n = 0', 'while a < b:', '    a = a * 2', '    b = b + 100', '    n = n + 1', 'print(n)')}`,
    X('Calculer les stocks après deux semaines.', (f) => [`a = ${f(4 * a)}`, `b = ${f(b + 200)}`], `${a} × 2 × 2 = ${4 * a} et ${b} + 2 × 100 = ${b + 200}`),
    N('Donner le nombre affiché.', n, `Après ${n} semaines, a vaut ${x} et b vaut ${y}.`),
    N('Calculer l’écart entre les deux stocks à cet instant.', x - y, `${x} − ${y} = ${x - y}`),
    C('Pourquoi la boucle s’arrête-t-elle forcément ?', 'Une suite géométrique de raison 2 finit par dépasser une suite arithmétique', ['Le second stock diminue', 'Le programme est limité à 10 tours', 'Les deux stocks ont la même évolution'], 'Le premier stock augmente de plus en plus vite.')
  ];
});
