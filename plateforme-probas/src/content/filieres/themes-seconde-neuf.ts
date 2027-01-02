/** Situations de filière des parties ajoutées en Seconde : intervalle, lecture de solutions, système, fonction carré. */
import { R, pick } from '../../engine/random';
import { nf, rnd } from '../../engine/format';
import { ci, K, ln } from '../../engine/svg';
import { figure } from '../../engine/schemas';
import { inter } from '../notions/neuf/outils';
import { N, QC, X, affine, type Theme } from './outils';
import { plan, trait } from './figures';

const INF = '+∞';
export const intervalle: Theme = (c) => {
  const s = c.service, f = R(...s.f), v = R(...s.v), a = R(3, 5), b = a + R(4, 7), m = (x: number) => f + v * x;
  return {
    i: `${s.un} coûte ${f} € ${s.fixe}, puis ${v} € ${s.par}. Une remise est accordée si le nombre _x de ${s.u} est au moins égal à ${a} et strictement inférieur à ${b}.`,
    q: [
      QC('Quelles inégalités traduisent la condition de la remise ?', `${a} ≤ _x &lt; ${b}`, [`${a} &lt; _x ≤ ${b}`, `${a} ≤ _x ≤ ${b}`, `${a} &lt; _x &lt; ${b}`], `« Au moins égal à ${a} » s’écrit avec ≤. « Strictement inférieur à ${b} » s’écrit avec &lt;.`, 'Chercher si chaque valeur limite donne droit à la remise.'),
      QC('Quel intervalle correspond à cette condition ?', inter(a, b, true, false), [inter(a, b, false, true), inter(a, b, true, true), inter(a, INF, true, false)], `La borne ${a} est comprise et la borne ${b} ne l’est pas.`, 'Un crochet tourné vers l’intérieur signifie que la borne est comprise.'),
      N('Combien de valeurs entières de _x donnent droit à la remise ?', b - a, `De ${a} à ${b - 1} : ${b - 1} − ${a} + 1 = ${b - a}`, 'Écrire la première et la dernière valeur entière acceptées.'),
      X('Calculer les prix, avant remise, aux deux limites de l’intervalle.', (g) => [`pour ${a} ${s.u} : ${g(m(a))} €`, `pour ${b} ${s.u} : ${g(m(b))} €`], `${v} × ${a} + ${f} = ${m(a)} et ${v} × ${b} + ${f} = ${m(b)}`, 'Multiplier, puis ajouter la somme fixe.'),
      QC('On note P le prix avant remise. Quel intervalle décrit les prix qui donnent droit à la remise ?', inter(m(a), m(b), true, false), [inter(m(a), m(b), false, true), inter(m(a), m(b), true, true), inter(a, b, true, false)], `Le prix augmente avec _x : il va de ${m(a)} €, compris, à ${m(b)} €, non compris.`, 'Calculer les prix pour les deux bornes.')
    ]
  };
};

export const solutions: Theme = (c) => {
  const k = c.courbe, t1 = R(1, 2), t2 = t1 + R(3, 4), h = R(2, 4), top = h + R(2, 3), mid = Math.floor((t1 + t2) / 2), bas = h - R(1, 2);
  const P: [number, number][] = [[0, bas], [t1, h], [mid, top], [t2, h], [8, Math.max(0, bas - 1)]], u = k.pas, y1 = 8 * u;
  const dess = (H?: number) => plan({ x1: 8, y1, px: 1, py: u, xn: 'heures', yn: k.y, h: 220 }, (X, Y) => trait(X, Y, P.map(([x, y]) => [x, y * u])) + (H ? ln(X(0), Y(H * u), X(8), Y(H * u), K[2], 2, '6 5') : '') + ci(X(t1), Y(h * u), 4.5, K[1]) + ci(X(t2), Y(h * u), 4.5, K[1]));
  return {
    i: `La courbe de la fonction _f donne ${k.de} pendant 8 heures, en ${k.u}. La variable _x est le temps écoulé, en heures.`,
    f: figure(220, dess(h), 'Courbe et droite horizontale'),
    q: [
      X(`Résoudre graphiquement l’équation _f(_x) = ${nf(h * u)}.`, (g) => [`plus petite solution : ${g(t1)}`, `plus grande solution : ${g(t2)}`], `La droite horizontale de hauteur ${nf(h * u)} coupe la courbe aux points d’abscisses ${t1} et ${t2}.`, 'Lire les abscisses des points communs à la courbe et à la droite orange.'),
      N(`Pendant combien d’heures la valeur est-elle supérieure ou égale à ${nf(h * u)} ?`, t2 - t1, `La courbe est au-dessus de la droite entre ${t1} et ${t2} : ${t2} − ${t1} = ${t2 - t1}`, 'Chercher la partie de la courbe située au-dessus de la droite.', { unit: 'h' }),
      QC(`Quel est l’ensemble des solutions de l’inéquation _f(_x) > ${nf(h * u)} ?`, inter(t1, t2, false, false), [inter(t1, t2, true, true), inter(0, t1, true, false), inter(h * u, top * u, false, false)], `La courbe est strictement au-dessus de la droite entre ${t1} et ${t2}, bornes non comprises.`, 'Une solution est une valeur de _x : elle se lit sur l’axe horizontal.'),
      N(`Combien de solutions l’équation _f(_x) = ${nf((top + 1) * u)} a-t-elle ?`, 0, `Le maximum de la fonction est ${nf(top * u)} : la courbe n’atteint pas la hauteur ${nf((top + 1) * u)}.`, 'Comparer ce nombre au maximum de la fonction.'),
      QC(`Pour quelle valeur de _c l’équation _f(_x) = _c a-t-elle une seule solution ?`, nf(top * u), [nf(h * u), nf((top + 1) * u), nf((top - 0.5) * u)], `La droite horizontale de hauteur ${nf(top * u)} touche la courbe en un seul point, son point le plus haut.`, 'Imaginer une droite horizontale qui monte peu à peu.')
    ]
  };
};

export const deuxOffres: Theme = (c) => {
  const s = c.service, v = R(...s.v), d = Math.max(1, Math.round(v / 6)), x0 = R(4, 8), f1 = Math.max(R(...s.f), d * x0 + 3), w = v + d, f2 = f1 - d * x0, y = v * x0 + f1;
  return {
    i: `Deux offres sont comparées pour _x ${s.u}. Offre A : ${f1} € au départ, puis ${v} € ${s.par}. Offre B : ${f2} € au départ, puis ${w} € ${s.par}. Le prix est noté _y.`,
    q: [
      QC('Quel système traduit les deux offres ?', `_y = ${affine(v, f1)} et _y = ${affine(w, f2)}`, [`_y = ${affine(f1, v)} et _y = ${affine(f2, w)}`, `_y = ${affine(v, f2)} et _y = ${affine(w, f1)}`, `_y = ${v + f1}_x et _y = ${w + f2}_x`], 'On multiplie par _x le prix qui dépend de _x. La somme de départ est ajoutée une seule fois.', 'Écrire une équation pour chaque offre.'),
      X(`Calculer les deux prix pour _x = ${x0}.`, (g) => [`offre A : ${g(y)} €`, `offre B : ${g(y)} €`], `${v} × ${x0} + ${f1} = ${y} et ${w} × ${x0} + ${f2} = ${y}`, 'Remplacer _x par sa valeur dans chaque équation.'),
      X('Un logiciel trace les deux droites. Donner les coordonnées de leur point commun.', (g) => [`(${g(x0)} ; ${g(y)})`], `Pour _x = ${x0}, les deux offres coûtent ${y} €.`, 'Chercher la valeur de _x qui donne deux prix égaux : calculer l’écart de départ, puis l’écart par unité.'),
      QC(`Quelle offre est la moins chère pour plus de ${x0} ${s.u} ?`, 'L’offre A', ['L’offre B', 'Les deux offres ont le même prix', 'Cela change à chaque unité'], `Pour ${x0 + 1} ${s.u} : ${v * (x0 + 1) + f1} € avec A et ${w * (x0 + 1) + f2} € avec B.`, 'Comparer les deux prix pour une valeur plus grande.'),
      N(`Une offre C coûte ${v} € ${s.par}, avec une somme de départ différente de celle de l’offre A. Combien de points communs sa droite a-t-elle avec celle de l’offre A ?`, 0, `Les deux droites ont le même coefficient directeur, ${v} : elles sont parallèles et distinctes.`, 'Comparer les coefficients directeurs.')
    ]
  };
};

export const carre2: Theme = (c) => {
  const a = pick([2, 3, 4, 5]), p = R(...c.a.prix), k = R(20, 60), L = R(4, 8);
  return {
    i: `${c.lieu} fait fabriquer des panneaux carrés de côté _x, en mètres. La matière coûte ${p} € par mètre carré. La livraison coûte ${k} €. Le prix d’un panneau livré est _f(_x) = ${p}_x^{2} + ${k}, en euros.`,
    q: [
      N(`Calculer le prix d’un panneau livré de ${a} m de côté.`, p * a * a + k, `${p} × ${a}^{2} + ${k} = ${p} × ${a * a} + ${k} = ${p * a * a + k}`, 'Calculer le carré en premier.', { unit: '€' }),
      N('Calculer _f(0).', k, `${p} × 0^{2} + ${k} = ${k}. C’est le prix de la livraison seule.`, 'Remplacer _x par 0.'),
      QC('Comment obtient-on la courbe de _f à partir de la parabole d’équation _y = '.concat(`${p}_x^{2} ?`), `En la déplaçant de ${k} vers le haut`, [`En la déplaçant de ${k} vers la droite`, `En la déplaçant de ${k} vers le bas`, 'En la retournant'], `On ajoute ${k} à chaque image.`, 'Comparer les images d’un même nombre par les deux fonctions.'),
      N(`Par combien le prix de la matière, sans la livraison, est-il multiplié quand le côté double ?`, 4, `${p} × (2_x)^{2} = ${p} × 4_x^{2} = 4 × ${p}_x^{2}`, 'Calculer le prix de la matière pour un côté de 1 m, puis pour un côté de 2 m.'),
      N(`Un panneau livré coûte ${p * L * L + k} €. Calculer la longueur de son côté.`, L, `${p}_x^{2} = ${p * L * L}, donc _x^{2} = {${p * L * L}|${p}} = ${L * L}.<br>Le côté est positif : _x = ${L}`, 'Retirer la livraison, diviser par le prix d’un mètre carré, puis chercher le nombre positif qui a ce carré.', { unit: 'm' })
    ]
  };
};
void rnd;
