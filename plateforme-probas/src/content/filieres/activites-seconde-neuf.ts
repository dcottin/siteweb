/** Activités de filière des notions ajoutées en Seconde : intervalles, équation d'une courbe, courbes de f + k et de k × f. */
import { nf, rnd } from '../../engine/format';
import { ci, K, ln } from '../../engine/svg';
import { figure, mot } from '../../engine/schemas';
import { C, maj, N, X } from './outils';
import { M, par, plan, S, tab, trait, ech, type Activite } from './figures';

const L2 = ['≤', '&lt;'];
export const SECONDE_NEUF: Record<string, Activite> = {
  interv2: (_c, f) => {
    const [s, nom, u, a, b, fa, fb, min, max, pas] = par<[string, string, string, number, number, boolean, boolean, number, number, number]>(f, [
      ['Un axe en acier est accepté si son diamètre est au moins égal à 19,5 mm et au plus égal à 20,5 mm.', 'le diamètre', 'mm', 19.5, 20.5, true, true, 19, 21, 0.1],
      ['Un bon de réduction est valable si le montant des achats est au moins égal à 30 € et strictement inférieur à 80 €.', 'le montant des achats', '€', 30, 80, true, false, 0, 100, 5],
      ['Une entreprise rembourse le trajet des salariés si la distance est strictement supérieure à 5 km et au plus égale à 40 km.', 'la distance', 'km', 5, 40, false, true, 0, 50, 5],
      ['Une chambre froide est bien réglée si sa température est au moins égale à 0 °C et au plus égale à 4 °C.', 'la température', '°C', 0, 4, true, true, -3, 7, 0.5],
      ['Le taux de sucre dans le sang, mesuré à jeun, est normal s’il est au moins égal à 0,7 g/L et strictement inférieur à 1,1 g/L.', 'le taux de sucre', 'g/L', 0.7, 1.1, true, false, 0.4, 1.4, 0.1]
    ]), ok = (v: number) => (fa ? v >= a - 1e-9 : v > a + 1e-9) && (fb ? v <= b + 1e-9 : v < b - 1e-9), der = rnd(fb ? b : b - pas, 2);
    const X_ = (v: number) => 22 + ((v - min) / (max - min)) * 290;
    const gr = Math.round((max - min) / pas) > 12 ? pas * 2 : pas;
    return {
      t: 'Quelles valeurs respectent la règle ?',
      s: `${s} On note _x ${nom}, en ${u === '€' ? 'euros' : u}.`,
      f: figure(70, ln(10, 30, 330, 30, K[5], 2) + [a, b].map((v) => ln(X_(v), 20, X_(v), 40, K[2], 3) + mot(X_(v), 60, `${nf(v)} ${u}`, { z: 13.5, c: K[2] })).join('') + mot((X_(a) + X_(b)) / 2, 20, '?', { z: 18, h: true }), 'Deux valeurs limites'),
      q: [
        M(`Chercher la plus grande valeur acceptée, en avançant de ${nf(pas)} en ${nf(pas)}.`, [S(maj(nom), min, max, pas, rnd(min + pas, 2), u)], { h: 130, d: (v) => { const k = ok(v) ? K[3] : K[4]; return ln(10, 90, 330, 90, K[5], 2) + Array.from({ length: Math.round((max - min) / gr) + 1 }, (_, i) => rnd(min + i * gr, 2)).map((t, i) => ln(X_(t), 85, X_(t), 95, K[5], 1.6) + (i % 2 && (max - min) / gr > 8 ? '' : mot(X_(t), 115, nf(t), { z: 12.5 }))).join('') + ln(X_(v), 90, X_(v), 42, k, 3) + ci(X_(v), 34, 9, k) + mot(Math.max(56, Math.min(284, X_(v))), 17, ok(v) ? 'règle respectée' : 'règle non respectée', { c: k, h: true, z: 13 }); }, b: (v) => `${maj(nom)} : <b>${nf(v)} ${u}</b>` }, (v) => Math.abs(v - der) < 1e-9, fb ? `La valeur ${nf(b)} ${u} respecte encore la règle.` : `La valeur ${nf(b)} ${u} ne respecte pas la règle : la dernière valeur acceptée, en avançant de ${nf(pas)} en ${nf(pas)}, est ${nf(der)} ${u}.`, 'Une valeur plus grande est encore acceptée, ou bien cette valeur est refusée.'),
        C(`Que se passe-t-il pour une valeur exactement égale à ${nf(a)} ${u} ?`, fa ? 'La règle est respectée' : 'La règle n’est pas respectée', [fa ? 'La règle n’est pas respectée' : 'La règle est respectée', 'La règle ne permet pas de conclure'], fa ? '« Au moins égal » : la valeur limite est acceptée.' : '« Strictement supérieur » : la valeur limite est refusée.', 'Relire les mots « au moins », « au plus » ou « strictement ».'),
        X('Traduire la règle par des inégalités.', (g) => [`${nf(a)} ${g.s(fa ? '≤' : '&lt;', L2)} _x ${g.s(fb ? '≤' : '&lt;', L2)} ${nf(b)}`], 'Le signe ≤ signifie « inférieur ou égal à ». Le signe &lt; signifie « strictement inférieur à ».', 'Chercher d’abord si la valeur limite est acceptée.'),
        C(`Combien de nombres décimaux y a-t-il entre ${nf(a)} et ${nf(b)} ?`, 'Une infinité', [nf(rnd((b - a) / pas, 0)), nf(rnd(b - a, 1)), 'Aucun'], `Entre deux nombres différents, on peut toujours en trouver un autre, par exemple ${nf(rnd(a + (b - a) / 2, 3))} ou ${nf(rnd(a + (b - a) / 8, 4))}.`, 'Un nombre peut avoir plusieurs chiffres après la virgule.')
      ]
    };
  },
  appart2: (_c, f) => {
    const [s, a, b, xs, err, xn, yn, nom] = par<[string, number, number, number[], number, string, string, string]>(f, [
      ['Une pièce métallique chauffe dans un four. Après _x minutes, sa température est donnée par §, en °C. Un capteur affiche trois mesures.', 15, 20, [2, 4, 6], -16, 'minutes', 'température (°C)', 'mesure'],
      ['Une boutique vend du tissu au mètre. Le prix de _x mètres, avec la coupe, est donné par §, en euros. Trois tickets sont contrôlés.', 6, 4, [3, 5, 8], 6, 'mètres', 'prix (€)', 'ticket'],
      ['Un imprimeur facture _x brochures avec la règle §, en euros. Trois factures sont contrôlées.', 3, 12, [4, 8, 10], 9, 'brochures', 'prix (€)', 'facture'],
      ['Un traiteur facture un buffet pour _x convives avec la règle §, en euros. Trois devis sont contrôlés.', 18, 60, [5, 10, 15], -40, 'convives', 'prix (€)', 'devis'],
      ['Une poche de perfusion se vide. Après _x heures, le volume restant est donné par §, en mL. Trois relevés sont contrôlés.', -80, 500, [1, 3, 5], 60, 'heures', 'volume (mL)', 'relevé']
    ]), F = (x: number) => a * x + b, Y = [F(xs[0]), F(xs[1]), F(xs[2]) + err], ex = `_f(_x) = ${nf(a)}_x + ${b}`;
    const mx = Math.max(...xs) + (xs[2] > 6 ? 2 : 1), top = Math.max(...Y, F(0), F(mx)), py = [10, 20, 50, 100].find((p) => top / p <= 7) || 100, y1 = Math.ceil(top / py) * py;
    return {
      t: 'Trouver l’erreur sans tout recommencer',
      s: s.replace('§', ex),
      f: tab([['_x', xs], [nom, Y]]),
      q: [
        M(`Avancer jusqu'${/^[aeiouh]/.test(nom) ? 'à l’' : nom === 'devis' || nom === 'ticket' || nom === 'relevé' ? 'au ' : 'à la '}${nom} qui ne suit pas la règle.`, [S('Valeur de x', 0, mx, 1, 0)], { h: 210, d: (x) => plan({ x1: mx, y1, px: mx > 12 ? 5 : mx > 8 ? 2 : 1, py, xn, yn }, (X, Yy) => trait(X, Yy, ech(F, 0, mx, 2)) + xs.map((t, k) => ci(X(t), Yy(Y[k]), 6, K[2])).join('') + ln(X(x), Yy(0), X(x), Yy(Math.max(0, F(x))), K[3], 2, '5 4') + ci(X(x), Yy(Math.max(0, F(x))), 5, K[3])), b: (x) => `Valeur donnée par la règle pour ${x} : <b>${nf(F(x))}</b>` }, (x) => x === xs[2], `Le point (${xs[2]} ; ${nf(Y[2])}) n’est pas sur la droite.`, 'À cet endroit, le point orange est sur la droite, ou bien il n’y a pas de point.'),
        X('Calculer deux images avec la règle.', (g) => [`_f(${xs[0]}) = ${g(F(xs[0]))}`, `_f(${xs[2]}) = ${g(F(xs[2]))}`], `${nf(a)} × ${xs[0]} + ${b} = ${nf(F(xs[0]))}<br>${nf(a)} × ${xs[2]} + ${b} = ${nf(F(xs[2]))}`, 'Remplacer _x par chaque valeur.'),
        N(`Calculer l'écart entre la valeur fausse et la valeur donnée par la règle.`, Math.abs(err), `${nf(Math.max(Y[2], F(xs[2])))} − ${nf(Math.min(Y[2], F(xs[2])))} = ${Math.abs(err)}`, 'Soustraire la plus petite valeur à la plus grande.'),
        C('Comment reconnaître, par un calcul, un point de la courbe ?', 'Son ordonnée est égale à _f(_x)', ['Son abscisse est égale à _f(_x)', 'Son ordonnée est un nombre entier', 'Il est entre deux autres points'], 'On calcule l’image de l’abscisse, puis on compare le résultat à l’ordonnée.', 'Revoir ce qui a été calculé, puis comparé.')
      ]
    };
  },
  kf2: (_c, f) => {
    const [s, V, k, xn, yn, a, b] = par<[string, number[], number, string, string, number, number]>(f, [
      ['Une fraiseuse suit un profil enregistré. La courbe de _f donne la hauteur de ce profil, en millimètres. Multiplier toutes les hauteurs par un même nombre change la pièce obtenue. On veut le même motif en creux, avec une profondeur de 8 mm.', [0, 1, 3, 4, 3, 1, 0], -2, 'centimètres', 'hauteur (mm)', -3, 3],
      ['La courbe de _f donne le nombre de clients d’une boutique pendant les 6 premières heures d’ouverture. Un jour de soldes, chaque valeur est multipliée par le même nombre. Le maximum atteint alors 60 clients.', [4, 8, 16, 24, 20, 12, 8], 2.5, 'heures', 'nombre de clients', 0.5, 3],
      ['La courbe de _f donne le nombre d’appels reçus par un standard pendant 6 heures. Pendant une campagne de publicité, chaque valeur est multipliée par le même nombre. Le maximum atteint alors 60 appels.', [10, 30, 40, 25, 20, 15, 5], 1.5, 'heures', 'nombre d’appels', 0.5, 3],
      ['La courbe de _f donne le nombre de plats servis chaque heure dans un restaurant. Quand la terrasse est ouverte, chaque valeur est multipliée par le même nombre. Le maximum atteint alors 90 plats.', [5, 20, 45, 30, 10, 15, 35], 2, 'heures', 'nombre de plats', 0.5, 3],
      ['La courbe de _f donne la concentration d’un médicament dans le sang, en mg/L, pendant 6 heures. Si la dose est multipliée par un nombre, chaque concentration est multipliée par le même nombre. L’objectif est un maximum de 12 mg/L.', [0, 5, 8, 6, 4, 2, 1], 1.5, 'heures', 'concentration (mg/L)', 0.5, 3]
    ]);
    const m = Math.max(...V), i = V.indexOf(m), T = k * m, y1 = Math.max(m, 3 * m), y0 = a < 0 ? -3 * m : 0, py = m <= 4 ? 4 : m <= 8 ? 4 : m <= 24 ? 12 : m <= 40 ? 20 : 15, o = { x1: 6, y0, y1: Math.ceil(y1 / py) * py, px: 1, py, xn, yn, h: 220 };
    return {
      t: a < 0 ? 'Transformer un relief en creux' : 'Multiplier toutes les valeurs',
      s,
      f: figure(220, plan(o, (X, Y) => trait(X, Y, V.map((y, x) => [x, y])) + ln(X(0), Y(T), X(6), Y(T), K[2], 2, '6 5') + mot(X(5.9), Y(T) + (T < 0 ? 16 : -6), a < 0 ? 'fond voulu : −8 mm' : `maximum : ${nf(T)}`, { a: 'end', c: K[2], z: 13 })), 'Courbe de départ et valeur à atteindre'),
      q: [
        M(a < 0 ? 'Régler le nombre qui multiplie les hauteurs pour que le fond touche la ligne orange.' : 'Régler le nombre qui multiplie les valeurs pour que le maximum touche la ligne orange.', [S('Nombre k', a, b, 0.5, 1)], { h: 220, d: (v) => plan(o, (X, Y) => ln(X(0), Y(T), X(6), Y(T), K[2], 2, '6 5') + trait(X, Y, V.map((y, x) => [x, y]), '#B9B4E0', 2.4) + trait(X, Y, V.map((y, x) => [x, y * v]))), b: (v) => `Valeurs multipliées par <b>${nf(v)}</b>` }, (v) => v === k, `${m} × ${k < 0 ? `(${nf(k)})` : nf(k)} = ${nf(T)}`, 'La courbe bleue ne touche pas la ligne orange.'),
        X('Calculer deux valeurs de la nouvelle courbe.', (q) => [`pour _x = 1 : ${q(rnd(k * V[1], 2))}`, `pour _x = 4 : ${q(rnd(k * V[4], 2))}`], `${nf(k)} × ${V[1]} = ${nf(k * V[1])} et ${nf(k)} × ${V[4]} = ${nf(k * V[4])}`, 'Lire la valeur de départ, puis la multiplier.'),
        X('Comparer les deux courbes.', (q) => [`De 0 à ${i}, la courbe de départ ${q.s('monte', ['monte', 'descend'])}.`, `De 0 à ${i}, la nouvelle courbe ${q.s(k < 0 ? 'descend' : 'monte', ['monte', 'descend'])}.`], k < 0 ? 'Multiplier par un nombre négatif retourne la courbe.' : 'Multiplier par un nombre positif ne change pas le sens de la courbe.', 'Suivre chaque courbe de gauche à droite.'),
        N(`On décide plutôt d'ajouter 2 à chaque valeur de départ. Calculer le nouveau maximum.`, m + 2, `${m} + 2 = ${m + 2}. Toute la courbe est déplacée de 2 vers le haut.`, 'Le maximum de départ est la plus grande valeur de la première courbe.')
      ]
    };
  }
};
