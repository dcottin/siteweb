/**
 * Thalès et trigonométrie (3e) : notions écrites pour la plateforme (configuration papillon, calculer une longueur, calculer un angle)
 * et figures justes, où chaque longueur affichée est celle du dessin.
 * NF_ : générateurs et niveaux ; NN : exemple guidé ; D_ : cours ; VIS : schéma et activité ; MN : petits exercices.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { R, pick } from '../../engine/random';
import { nf, rnd } from '../../engine/format';
import { NF_ } from '../maths/nouveau';
import { Nq, Qq, Mq, Aq, NN, s_ } from '../maths/lyc0';
import { D_ } from '../maths/cours';
import { VIS, st_ as st } from '../maths/vis1';
import { row } from '../maths/figures';
import { num, qcm } from '../maths/content';
import { ex, H as Hq, puces } from '../maths/exos';
import { PB } from '../maths/problemes';
import { LX } from '../maths/lexique';
import { FR as FRA, X, N } from '../runtime';
import { MN, C } from './petits';
import { ci, CL, fg, INK, K, ln, rc, sect, tt, VIO } from '../../engine/svg';

type P = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;
export const poly = (L: P[], f: string, s: string = INK, w = 2.4) => `<polygon points="${L.map((p) => p.map((z) => z.toFixed(1)).join(',')).join(' ')}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`;
export const sur = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** longueur écrite à côté du milieu d'un segment, du côté opposé au point `loin` */
export const cote = (a: P, b: P, loin: P, t: string, c: string, d = 15): string => {
  const m = sur(a, b, 0.5), n: P = [b[1] - a[1], a[0] - b[0]], l = Math.hypot(...n) || 1, s = (m[0] - loin[0]) * n[0] + (m[1] - loin[1]) * n[1] > 0 ? 1 : -1;
  const lg = Math.abs(n[0] / l) * t.length * 3.2;
  return tt(m[0] + ((s * n[0]) / l) * (d + lg), m[1] + ((s * n[1]) / l) * d + 5, t, c, 14);
};
export const coin = (p: P, dx: number, dy: number) => `<path d="M${p[0] + dx} ${p[1]} v${dy} h${-dx}" fill="none" stroke="${INK}" stroke-width="2"/>`;

/* ---------- configuration de Thalès, triangles emboîtés ---------- */
interface Lg { AM?: string; AN?: string; MN?: string; AB?: string; AC?: string; BC?: string }
/** AB = 10, AC = 8, BC = 12 (figure à l'échelle) ; `t` = AM/AB, `u` = AN/AC */
export const emboite = (t: number, L: Lg = {}, u = t): string => {
  const e = 19, B: P = [50, 150], C_: P = [50 + 12 * e, 150], A: P = [50 + 7.5 * e, 150 - 6.614 * e], M = sur(A, B, t), N_ = sur(A, C_, u);
  const vert = Math.abs(t - u) < 1e-9 ? K[3] : K[4];
  return (
    poly([A, B, C_], CL[1], K[1]) + poly([A, M, N_], CL[2], K[2]) + ln(...B, ...C_, K[3], 4) + ln(...M, ...N_, vert, 4) +
    tt(A[0], A[1] - 7, 'A', K[0], 15) + tt(B[0] - 12, B[1] + 6, 'B', K[1], 15) + tt(C_[0] + 12, C_[1] + 6, 'C', K[1], 15) + tt(M[0] - 14, M[1] + 2, 'M', K[2], 15) + tt(N_[0] + 14, N_[1] + 2, 'N', K[2], 15) +
    (L.AM ? cote(A, M, C_, L.AM, K[2]) : '') + (L.AN ? cote(A, N_, B, L.AN, K[2]) : '') + (L.MN ? tt((M[0] + N_[0]) / 2, M[1] + 17, L.MN, K[2], 14) : '') + (L.BC ? tt((B[0] + C_[0]) / 2, 168, L.BC, K[1], 14) : '')
  );
};
const figE = (L: Lg = {}) => fg(176, emboite(0.5, L), 'Triangle ABC coupé par la droite (MN) parallèle à (BC)');

/* ---------- configuration papillon ---------- */
/** (BC) et (MN) verticales, A entre les deux ; `a` = AB et `h` = BC en pixels, `k` = AM/AB */
export const papillon = (k: number, L: Lg = {}, o: { a?: number; h?: number; x?: number; y?: number } = {}): string => {
  const { a = 130, h = 70, x = 190, y = 92 } = o, A: P = [x, y], B: P = [x - a, y], C_: P = [x - a, y - h], M: P = [x + a * k, y], N_: P = [x + a * k, y + h * k];
  return (
    poly([A, B, C_], CL[1], K[1]) + poly([A, M, N_], CL[2], K[2]) + ln(...B, ...C_, K[3], 4) + ln(...M, ...N_, K[3], 4) +
    tt(A[0], A[1] - 12, 'A', K[0], 15) + tt(B[0] - 12, B[1] + 8, 'B', K[1], 15) + tt(C_[0] - 12, C_[1] + 2, 'C', K[1], 15) + tt(M[0] + 13, M[1] - 2, 'M', K[2], 15) + tt(N_[0] + 13, N_[1] + 8, 'N', K[2], 15) +
    (L.AB ? tt((A[0] + B[0]) / 2, y + 18, L.AB, K[1], 14) : '') + (L.AM ? tt((A[0] + M[0]) / 2, y - 7, L.AM, K[2], 14) : '') +
    (L.BC ? tt(C_[0] - 8, (B[1] + C_[1]) / 2 + 8, L.BC, K[1], 14, 1, 'end') : '') + (L.MN ? tt(M[0] + 9, (M[1] + N_[1]) / 2 + 10, L.MN, K[2], 14, 1, 'start') : '') +
    (L.AC ? tt((A[0] + C_[0]) / 2 + 12, (A[1] + C_[1]) / 2 - 8, L.AC, K[1], 14, 1, 'start') : '') + (L.AN ? tt((A[0] + N_[0]) / 2 - 8, (A[1] + N_[1]) / 2 + 18, L.AN, K[2], 14, 1, 'end') : '')
  );
};
const figP = (L: Lg = {}) => fg(164, papillon(0.7, L), 'Configuration papillon : A est entre les droites parallèles (BC) et (MN)');

/* ---------- triangle rectangle en B, angle en C ---------- */
export interface Rg { AB?: string; BC?: string; AC?: string; c?: string; a?: string }
export const rectangle = (ang: number, L: Rg = {}, o: { l?: number; x?: number; y?: number; arc?: boolean } = {}): string => {
  const { l = 190, x = 70, y = 138 } = o, al = rad(ang), B: P = [x, y], C_: P = [x + l * Math.cos(al), y], A: P = [x, y - l * Math.sin(al)];
  return (
    poly([A, B, C_], '#F7F6FF') + (o.arc === false ? '' : sect(C_[0], y, 34, 180 - ang, 180, VIO, 0.35)) + coin(B, 12, -12) +
    ln(...B, ...A, K[2], 4.5) + ln(...B, ...C_, K[1], 4.5) + ln(...A, ...C_, K[4], 4.5) +
    tt(B[0] - 12, y + 8, 'B', K[0], 15) + tt(C_[0] + 13, y + 8, 'C', K[0], 15) + tt(A[0] - 2, A[1] - 7, 'A', K[0], 15) +
    (L.AB ? tt(x - 8, (A[1] + y) / 2 + 5, L.AB, K[2], 14, 1, 'end') : '') + (L.BC ? tt((x + C_[0]) / 2, y + 19, L.BC, K[1], 14) : '') + (L.AC ? tt((x + C_[0]) / 2 + 10, (A[1] + y) / 2 - 8, L.AC, K[4], 14, 1, 'start') : '') +
    (L.c ? tt(C_[0] - 52, y - 8, L.c, VIO, 14) : '') + (L.a ? tt(A[0] + 12, A[1] + 42, L.a, VIO, 13, 1, 'start') : '')
  );
};
const figR = (L: Rg = {}, ang = 35) => fg(166, rectangle(ang, L), 'Triangle ABC rectangle en B');
export const cm = (v: number | string) => `${typeof v === 'number' ? nf(v) : v} cm`;
/** valeurs approchées au centième des rapports trigonométriques */
const co = (a: number) => rnd(Math.cos(rad(a)), 2), si = (a: number) => rnd(Math.sin(rad(a)), 2), ta = (a: number) => rnd(Math.tan(rad(a)), 2);
const eg = (x: number, d: number) => (Math.abs(x - rnd(x, d)) < 1e-9 ? '=' : '≈');

/* =============================== Configuration papillon =============================== */
const PP = (): { ab: number; am: number; ac: number; an: number; bc: number; mn: number; k: number } => {
  const k = pick([2, 3, 0.5]) as number, am = R(2, 5) * 2, an = R(3, 6) * 2, mn = R(2, 5) * 2;
  return { k, am, an, mn, ab: am * k, ac: an * k, bc: mn * k };
};
const PARA = 'Les droites (BM) et (CN) se coupent en A. Les droites (MN) et (BC) sont parallèles.';
NF_('thales_pap', '11111222223333', [
  () => Mq(`${PARA} Compléter l'égalité de Thalès.`, (f: any) => row(`{AM|${f.s('AB', ['AB', 'AC', 'BC'])}} = {AN|${f.s('AC', ['AC', 'AB', 'BC'])}} = {MN|${f.s('BC', ['BC', 'AB', 'AC'])}}`), 'Les longueurs du triangle AMN sont au numérateur, celles du triangle ABC au dénominateur, dans le même ordre.', { fig: figP() }),
  () => { const z = PP(); return Nq(`${PARA} AM = ${cm(z.am)}, AB = ${cm(z.ab)} et MN = ${cm(z.mn)}. Calculer BC.`, z.bc, `{AM|AB} = {MN|BC}<br>BC = {${z.mn} × ${z.ab}|${z.am}} = ${cm(z.bc)}`, { unit: 'cm', fig: figP() }); },
  () => { const z = PP(); return Nq(`${PARA} AM = ${cm(z.am)}, AB = ${cm(z.ab)} et AN = ${cm(z.an)}. Calculer AC.`, z.ac, `{AM|AB} = {AN|AC}<br>AC = {${z.an} × ${z.ab}|${z.am}} = ${cm(z.ac)}`, { unit: 'cm', fig: figP() }); },
  () => Qq('Dans la configuration papillon, où se trouve le point A ?', 'Entre les deux droites parallèles', ['Sur la droite (BC)', 'Sur la droite (MN)', 'Au-dessus des deux droites parallèles'], 'Les deux triangles sont opposés par le sommet A.', { fig: figP() }),
  () => Aq('Relier chaque côté du triangle AMN au côté du triangle ABC porté par la même droite, ou parallèle.', [['AM', 'AB'], ['AN', 'AC'], ['MN', 'BC']], 'M est sur la droite (AB), N est sur la droite (AC), et (MN) est parallèle à (BC).', { fig: figP() }),
  () => { const z = PP(), b = z.am + z.ab; return Mq(`${PARA} AM = ${cm(z.am)}, BM = ${cm(b)} et MN = ${cm(z.mn)}. Calculer AB, puis BC.`, (f: any) => row(`AB = ${b} − ${z.am} = ${f(z.ab)} cm`, `BC = {${z.mn} × ${f(z.ab)}|${z.am}} = ${f(z.bc)} cm`), `A est entre B et M : AB = BM − AM = ${cm(z.ab)}<br>BC = {${z.mn} × ${z.ab}|${z.am}} = ${cm(z.bc)}`, { fig: figP() }); },
  () => { const z = PP(); return Nq(`${PARA} AB = ${cm(z.ab)}, AM = ${cm(z.am)} et BC = ${cm(z.bc)}. Calculer MN.`, z.mn, `{AM|AB} = {MN|BC}<br>MN = {${z.bc} × ${z.am}|${z.ab}} = ${cm(z.mn)}`, { unit: 'cm', fig: figP() }); },
  () => { const z = PP(); return Qq(`${PARA} AM = ${cm(z.am)}, AB = ${cm(z.ab)} et MN = ${cm(z.mn)}. Un élève écrit : {${z.am}|${z.ab}} = {BC|${z.mn}}. Quelle est son erreur ?`, 'Dans le second quotient, le numérateur et le dénominateur sont échangés', ['Il fallait utiliser AC à la place de AB', 'Les deux triangles ne sont pas emboîtés, donc l\'égalité n\'existe pas', 'Il fallait additionner les longueurs'], `Le triangle AMN est au numérateur dans les deux quotients : {${z.am}|${z.ab}} = {${z.mn}|BC}.`, { fig: figP() }); },
  () => { const d = R(3, 8) * 10, e = pick([10, 20, 30]) as number, h = pick([12, 18, 24, 30]) as number; return Nq(`Une bougie de ${h} cm est placée à ${d} cm d'un petit trou. Son image se forme sur un écran placé à ${e} cm derrière le trou. La bougie et l'écran sont parallèles. Calculer la hauteur de l'image, en cm. Arrondir au dixième si besoin.`, rnd((h * e) / d, 1), `{${e}|${d}} = {image|${h}}<br>{${h} × ${e}|${d}} ${eg((h * e) / d, 1)} ${nf(rnd((h * e) / d, 1))} cm`, { unit: 'cm', round: 1 }); },
  () => { const z = PP(); return Mq(`${PARA} AM = ${cm(z.am)}, AB = ${cm(z.ab)}, AN = ${cm(z.an)} et MN = ${cm(z.mn)}. Calculer AC et BC.`, (f: any) => row(`AC = ${f(z.ac)} cm`, `BC = ${f(z.bc)} cm`), `Les longueurs du triangle ABC sont ${nf(z.k)} fois celles du triangle AMN.<br>AC = ${z.an} × ${nf(z.k)} = ${cm(z.ac)}<br>BC = ${z.mn} × ${nf(z.k)} = ${cm(z.bc)}`, { fig: figP() }); },
  () => { const z = PP(), t = z.an + z.ac; return Nq(`${PARA} AM = ${cm(z.am)}, AB = ${cm(z.ab)} et AN = ${cm(z.an)}. Calculer la longueur CN.`, t, `AC = {${z.an} × ${z.ab}|${z.am}} = ${cm(z.ac)}<br>A est entre C et N : CN = ${z.ac} + ${z.an} = ${cm(t)}`, { unit: 'cm', fig: figP() }); },
  () => { const z = PP(); return Nq(`${PARA} AM = ${cm(z.am)}, AN = ${cm(z.an)}, MN = ${cm(z.mn)} et AB = ${cm(z.ab)}. Calculer le périmètre du triangle ABC.`, z.ab + z.ac + z.bc, `AC = ${cm(z.ac)} et BC = ${cm(z.bc)}<br>${z.ab} + ${z.ac} + ${z.bc} = ${cm(z.ab + z.ac + z.bc)}`, { unit: 'cm', fig: figP() }); },
  () => { const p = R(2, 5) * 2, q = p * (pick([5, 8, 10]) as number), c = pick([3, 4, 6]) as number; return Nq(`Pour mesurer la largeur d'une rivière, on plante des piquets. Sur la rive, AM = ${p} m et MN = ${c} m. Le point A est entre B et M. Les droites (MN) et (BC) sont parallèles et AB = ${q} m. Calculer BC, en mètres.`, (c * q) / p, `{AM|AB} = {MN|BC}<br>BC = {${c} × ${q}|${p}} = ${nf((c * q) / p)} m`, { unit: 'm', fig: figP() }); },
  () => { const z = PP(); return Qq(`${PARA} Le triangle ABC a des côtés ${z.k > 1 ? `${nf(z.k)} fois plus longs` : '2 fois plus courts'} que le triangle AMN. Que peut-on dire de leurs angles ?`, 'Ils ont les mêmes mesures', [`Ils sont multipliés par ${nf(z.k)}`, 'Ils sont plus grands dans le grand triangle', 'On ne peut pas les comparer'], 'Les deux triangles ont la même forme : seules les longueurs changent.', { fig: figP() }); }
]);
NN('thales_pap', {
  p: () => { const k = pick([2, 3]) as number, am = R(2, 4), mn = R(3, 6); return [`${PARA} Le point A est entre B et M. AM = ${am} cm, AB = ${am * k} cm et MN = ${mn} cm. Calculer BC.`, [
    s_('le triangle AMN a la même forme que le triangle §', 'Quel est l\'autre triangle de la figure ?', ['ABC', 'BMN', 'ACM'], 'Il a aussi A pour sommet.'),
    s_('{AM|AB} = {MN|§}', 'Compléter l\'égalité de Thalès.', ['BC', 'AC', 'AB'], '[MN] est parallèle à ce côté.'),
    s_(`{[[${am}]]|[[${am * k}]]} = {[[${mn}]]|BC} donc BC = § cm`, 'Calculer BC.', mn * k, `AB est ${k} fois plus grand que AM.`)]]; },
  v: ['Dans la configuration papillon, A est entre les deux droites parallèles.', 'L\'égalité de Thalès s\'écrit de la même façon pour les triangles emboîtés et pour le papillon.', 'Les deux triangles du papillon ont les mêmes angles.'],
  f: [['Dans le papillon, le quotient AM sur AB est égal au quotient AC sur AN.', 'Le triangle AMN reste au numérateur : c\'est AN sur AC.'], ['Le théorème de Thalès ne s\'utilise que pour des triangles emboîtés.', 'Il s\'utilise aussi quand A est entre les deux parallèles.'], ['Dans le papillon, M est entre A et B.', 'C\'est A qui est entre B et M.']],
  r: [['{AM|AB}', '{AN|AC}'], ['(MN)', 'parallèle à (BC)'], ['A', 'point commun aux deux triangles'], ['BM', 'AB + AM']],
  o: ['Vérifier que les droites (MN) et (BC) sont parallèles', 'Nommer les deux triangles', 'Écrire les trois quotients égaux', 'Remplacer et calculer la longueur cherchée']
});
D_('thales_pap', {
  l: 'Dans le papillon, le point A est entre les deux parallèles.',
  d: ['Dans la *configuration papillon*, le point A est situé {{entre les deux droites parallèles}}.', 'Les points B, A et M sont alignés {{dans cet ordre}}. Les points C, A et N aussi.'],
  r: ['Soient (BM) et (CN) deux droites sécantes en A.', 'Si les droites (MN) et (BC) sont {{parallèles}}, alors {AM|AB} = {AN|AC} = {MN|BC}.', 'L\'égalité s\'écrit {{de la même façon}} que pour deux triangles emboîtés.'],
  m: ['Nommer les deux triangles : AMN et ABC.', 'Écrire l\'égalité de Thalès : AMN au numérateur, ABC au dénominateur.', 'Garder les deux quotients utiles, puis calculer avec un produit en croix.'],
  ex: ['Les droites (MN) et (BC) sont parallèles. AM = 6 cm, AB = 9 cm et MN = 4 cm. Calculer BC.', '{AM|AB} = {MN|BC}, donc {6|9} = {4|BC}', 'BC = {4 × 9|6}', 'BC = 6 cm']
});
{
  const e = 4.6, y = 84, X0 = 168;
  const chambre = (d: number) => {
    const h = (20 * d) / 30;
    return (
      ln(8, y, 332, y, '#D5D9DF', 2) + papillon(d / 30, {}, { a: 30 * e, h: 20 * 3, x: X0, y }) +
      // bougie (de B à C), paroi percée en A, écran
      rc(X0 - 30 * e - 5, y - 46, 10, 46, '#FFE8A3', 1, 2, K[5]) + `<path d="M${X0 - 30 * e} ${y - 62} c7 8 7 15 0 16 c-7 -1 -7 -8 0 -16 z" fill="#F08C00"/>` +
      ln(X0, 8, X0, y - 5, K[5], 5) + ln(X0, y + 5, X0, 156, K[5], 5) + ln(X0 + d * e, 14, X0 + d * e, 156, K[5], 2, '5 5') +
      ln(X0 + d * e, y, X0 + d * e, y + h * 3, K[3], 5) +
      tt(X0 - 15 * e, y + 18, '30 cm', K[1], 13) + tt(20, y - 24, '20', K[1], 13) + tt(20, y - 10, 'cm', K[1], 11) + tt(X0 + (d * e) / 2, y - 8, `${d} cm`, K[2], 13) + tt(X0 + d * e + 4, 24, 'écran', K[5], 12, 1, d > 27 ? 'end' : 'start')
    );
  };
  const petit = () => papillon(0.6, {}, { a: 110, h: 60, x: 185, y: 78 });
  VIS('thales_pap', {
    sc: () => [150, petit()],
    im: [150, () => chambre(18)],
    act: {
      t: 'L\'image renversée d\'une bougie',
      s: 'Une boîte noire est percée d\'un trou A. Une bougie [BC] de 20 cm est placée à 30 cm du trou. La lumière passe par le trou et dessine l\'image [MN] de la bougie sur un écran. La bougie et l\'écran sont parallèles.',
      q: 'À quelle distance du trou placer l\'écran pour obtenir une image de 8 cm ?',
      av: ['À 12 cm', 'À 18 cm', 'À 8 cm'],
      m: { c: 'Déplacer l\'écran pour obtenir une image [MN] de 8 cm.', s: [['Distance AM entre le trou et l\'écran', 6, 30, 3, 21, 'cm']], h: 164, d: chambre, b: (d: number) => `AM = <2:${d} cm> ; image MN = <3:${nf(rnd((20 * d) / 30, 1))} cm>`, ok: (d: number) => d === 12, non: 'L\'image ne mesure pas 8 cm.', oui: 'Avec l\'écran à 12 cm du trou, l\'image mesure 8 cm. Elle est à l\'envers.' },
      e: [
        st('Le point N est l\'image §', 'Suivre le rayon qui passe par C. Où arrive-t-il ?', ['du haut de la bougie', 'du bas de la bougie', 'du milieu de la bougie'], 'Le rayon part de C, passe par A et arrive en N.'),
        st('{AM|AB} = {[[12]]|[[30]]} = §', 'Calculer le quotient des distances au trou.', 0.4, '12 divisé par 30'),
        st('{MN|BC} = {[[8]]|[[20]]} = §', 'Calculer le quotient des hauteurs, puis le comparer au précédent.', 0.4, '8 divisé par 20'),
        st('{[[15]]|[[30]]} = {MN|[[20]]}, donc MN = § cm', 'L\'écran est maintenant à 15 cm du trou. Prévoir la hauteur de l\'image.', 10, '15 est la moitié de 30.')
      ],
      c: 'Les deux triangles ont la même forme, même si l\'un est à l\'envers.'
    },
    ap: { o: ['Distance AM (cm)', 'Hauteur de l\'image (cm)', [6, 12, 24, 30], (d: number) => (20 * d) / 30, '', ['', '']], k: '', t: ['Les droites (BM) et (CN) se coupent en A, entre les parallèles (BC) et (MN). AM = 4 cm, AB = 10 cm et BC = 15 cm. Calculer MN, en cm.', 6, '{4|10} = {MN|15}'] }
  });
}
MN('thales_pap',
  () => { const k = pick([2, 3]) as number, am = R(3, 6), an = R(4, 8), mn = R(3, 7); return [[`${PARA} AM = ${cm(am)}, AB = ${cm(am * k)}, AN = ${cm(an)} et MN = ${cm(mn)}.`, figP()],
    N('Par combien faut-il multiplier AM pour obtenir AB ?', k, `${am} × ${k} = ${am * k}`),
    N('Calculer AC, en cm.', an * k, `${an} × ${k} = ${an * k}`),
    N('Calculer BC, en cm.', mn * k, `${mn} × ${k} = ${mn * k}`)]; },
  () => { const d = pick([40, 50, 60]) as number, h = pick([10, 15, 20]) as number, e = d / 2, f = d / 5; return [`Une lampe de ${h} cm de haut est placée à ${d} cm d'un trou percé dans une boîte. Son image se forme sur un écran, de l'autre côté du trou.`,
    N(`L'écran est à ${e} cm du trou. Calculer la hauteur de l'image, en cm.`, h / 2, `{${e}|${d}} = 0,5 et ${h} × 0,5 = ${nf(h / 2)}`),
    N(`L'écran est à ${f} cm du trou. Calculer la hauteur de l'image, en cm.`, h / 5, `{${f}|${d}} = 0,2 et ${h} × 0,2 = ${nf(h / 5)}`),
    N(`À quelle distance du trou faut-il placer l'écran pour obtenir une image de ${h} cm ?`, d, 'L\'image a la même hauteur que la lampe quand les deux distances sont égales.')]; },
  () => { const am = R(2, 4) * 3, ab = (am * 5) / 3, mn = R(2, 5) * 3; return [[`${PARA} Un plan de table pliante donne AM = ${cm(am)}, AB = ${cm(ab)} et MN = ${cm(mn)}.`, figP()],
    X('Écrire le quotient utile sous forme de fraction simplifiée.', (f) => [`{AM|AB} = {${am}|${ab}} = {${f(3)}|${f(5)}}`], `On divise ${am} et ${ab} par ${am / 3}.`),
    N('Calculer BC, en cm.', (mn * 5) / 3, `BC = {${mn} × 5|3} = ${(mn * 5) / 3}`),
    N('Calculer la longueur BM, en cm.', am + ab, `A est entre B et M : ${ab} + ${am} = ${am + ab}`)]; });

/* =============================== Calculer une longueur =============================== */
const RECT = 'Le triangle ABC est rectangle en B.';
NF_('trigo_long', '11111222223333', [
  () => { const h = R(3, 12) * 2; return Nq(`${RECT} AC = ${cm(h)} et l'angle en C mesure 30°. Calculer AB, avec sin(30°) = 0,5.`, h / 2, `[AB] est le côté opposé à l'angle en C, [AC] est l'hypoténuse.<br>AB = AC × sin(30°) = ${h} × 0,5 = ${cm(h / 2)}`, { unit: 'cm', fig: figR({ AC: cm(h), c: '30°', AB: '?' }, 30) }); },
  () => { const h = R(3, 12) * 2; return Nq(`${RECT} AC = ${cm(h)} et l'angle en C mesure 60°. Calculer BC, avec cos(60°) = 0,5.`, h / 2, `[BC] est le côté adjacent à l'angle en C, [AC] est l'hypoténuse.<br>BC = AC × cos(60°) = ${h} × 0,5 = ${cm(h / 2)}`, { unit: 'cm', fig: fg(190, rectangle(60, { AC: cm(h), c: '', BC: '?' }, { l: 150, y: 158 }) + tt(118, 150, '60°', VIO, 13)) }); },
  () => { const [c, s, g, w, x] = pick([['l\'hypoténuse [AC]', 'le côté opposé [AB]', 'Le sinus', ['Le cosinus', 'La tangente'], 'opposé et hypoténuse'], ['l\'hypoténuse [AC]', 'le côté adjacent [BC]', 'Le cosinus', ['Le sinus', 'La tangente'], 'adjacent et hypoténuse'], ['le côté adjacent [BC]', 'le côté opposé [AB]', 'La tangente', ['Le sinus', 'Le cosinus'], 'opposé et adjacent']]); return Qq(`${RECT} On connaît l'angle en C et ${c}. On cherche ${s}. Quelle formule faut-il utiliser ?`, g, w, `La formule relie les deux côtés étudiés : ${x}.`, { fig: figR() }); },
  () => { const a = R(3, 15); return Nq(`${RECT} BC = ${cm(a)} et l'angle en C mesure 45°. Calculer AB, avec tan(45°) = 1.`, a, `AB = BC × tan(45°) = ${a} × 1 = ${cm(a)}`, { unit: 'cm', fig: fg(176, rectangle(45, { BC: cm(a), c: '45°', AB: '?' }, { l: 180, y: 148 })) }); },
  () => { const o = pick([0, 1]); return Mq(`${RECT} Compléter la formule qui permet de calculer ${o ? 'BC' : 'AB'}.`, (f: any) => row(`${o ? 'BC' : 'AB'} = ${f.s('AC', ['AC', 'AB', 'BC'].filter((z) => z !== (o ? 'BC' : 'AB')))} × ${f.s(o ? 'cos' : 'sin', ['cos', 'sin', 'tan'])}(C)`), o ? 'cos(C) = {BC|AC}, donc BC = AC × cos(C).' : 'sin(C) = {AB|AC}, donc AB = AC × sin(C).', { fig: figR() }); },
  () => { const a = pick([20, 25, 35, 40, 50]) as number, h = R(4, 15), s = si(a); return Nq(`${RECT} AC = ${cm(h)} et l'angle en C mesure ${a}°. Calculer AB, avec sin(${a}°) ≈ ${nf(s)}. Arrondir au dixième.`, rnd(h * s, 1), `AB = ${h} × sin(${a}°) ≈ ${h} × ${nf(s)}<br>AB ≈ ${cm(rnd(h * s, 1))}`, { unit: 'cm', round: 1, fig: figR({ AC: cm(h), c: `${a}°`, AB: '?' }) }); },
  () => { const o = R(3, 12); return Nq(`${RECT} AB = ${cm(o)} et l'angle en C mesure 30°. Calculer AC, avec sin(30°) = 0,5.`, 2 * o, `sin(30°) = {AB|AC}, donc AC = {AB|sin(30°)}<br>AC = {${o}|0,5} = ${cm(2 * o)}`, { unit: 'cm', fig: figR({ AB: cm(o), c: '30°', AC: '?' }, 30) }); },
  () => { const a = pick([20, 30, 35, 40, 50]) as number, b = R(5, 15), t = ta(a); return Nq(`${RECT} BC = ${cm(b)} et l'angle en C mesure ${a}°. Calculer AB, avec tan(${a}°) ≈ ${nf(t)}. Arrondir au dixième.`, rnd(b * t, 1), `AB = BC × tan(${a}°) ≈ ${b} × ${nf(t)}<br>AB ≈ ${cm(rnd(b * t, 1))}`, { unit: 'cm', round: 1, fig: figR({ BC: cm(b), c: `${a}°`, AB: '?' }) }); },
  () => { const h = R(4, 12) * 2; return Qq(`${RECT} AC = ${cm(h)} et l'angle en C mesure 60°. Un élève écrit : BC = {${h}|cos(60°)}. Quelle est son erreur ?`, `Il faut multiplier ${h} par cos(60°), et non diviser`, ['Il faut utiliser le sinus', 'Il faut utiliser la tangente', `Il faut ajouter ${h} et cos(60°)`], `cos(60°) = {BC|AC}, donc BC = ${h} × cos(60°) = ${cm(h / 2)}. L'élève trouve ${cm(h * 2)} : c'est plus long que l'hypoténuse.`); },
  () => { const l = R(4, 9), a = pick([65, 70, 75]) as number, s = si(a); return Nq(`Une échelle de ${l} m est posée contre un mur. Elle fait un angle de ${a}° avec le sol. Calculer la hauteur atteinte sur le mur, en mètres, avec sin(${a}°) ≈ ${nf(s)}. Arrondir au dixième.`, rnd(l * s, 1), `La hauteur est le côté opposé à l'angle, l'échelle est l'hypoténuse.<br>${l} × ${nf(s)} ≈ ${nf(rnd(l * s, 1))} m`, { unit: 'm', round: 1 }); },
  () => { const d = R(10, 30), a = pick([25, 30, 35, 40]) as number, t = ta(a), o = 1.6; return Mq(`Une personne se tient à ${d} m d'un arbre. Ses yeux sont à 1,6 m du sol. Elle voit le sommet de l'arbre sous un angle de ${a}° au-dessus de l'horizontale, avec tan(${a}°) ≈ ${nf(t)}. Calculer la hauteur de l'arbre. Arrondir au dixième.`, (f: any) => row(`hauteur au-dessus des yeux : ${f(rnd(d * t, 1), { tol: 0.06 })} m`, `hauteur de l'arbre : ${f(rnd(d * t + o, 1), { tol: 0.11 })} m`), `${d} × ${nf(t)} ≈ ${nf(rnd(d * t, 1))} m<br>On ajoute la hauteur des yeux : environ ${nf(rnd(d * t + o, 1))} m`); },
  () => { const b = R(4, 12), a = pick([30, 35, 40, 50]) as number, c = co(a); return Nq(`${RECT} BC = ${cm(b)} et l'angle en C mesure ${a}°. Calculer AC, avec cos(${a}°) ≈ ${nf(c)}. Arrondir au dixième.`, rnd(b / c, 1), `cos(${a}°) = {BC|AC}, donc AC = {BC|cos(${a}°)}<br>AC ≈ {${b}|${nf(c)}} ≈ ${cm(rnd(b / c, 1))}`, { unit: 'cm', round: 1, fig: figR({ BC: cm(b), c: `${a}°`, AC: '?' }) }); },
  () => { const h = R(5, 12) * 2, c = 0.87; return Mq(`${RECT} AC = ${cm(h)} et l'angle en C mesure 30°, avec sin(30°) = 0,5 et cos(30°) ≈ ${nf(c)}. Calculer les deux autres côtés. Arrondir au dixième.`, (f: any) => row(`AB = ${f(h / 2)} cm`, `BC ≈ ${f(rnd(h * c, 1), { tol: 0.06 })} cm`), `AB = ${h} × 0,5 = ${cm(h / 2)}<br>BC ≈ ${h} × ${nf(c)} ≈ ${cm(rnd(h * c, 1))}`, { fig: figR({ AC: cm(h), c: '30°' }, 30) }); },
  () => { const o = R(4, 12), a = pick([20, 25, 35, 40]) as number, t = ta(a); return Nq(`Une rampe de chargement monte de ${nf(o / 10)} m. Elle fait un angle de ${a}° avec le sol horizontal, avec tan(${a}°) ≈ ${nf(t)}. Calculer la distance au sol occupée par la rampe, en mètres. Arrondir au dixième.`, rnd(o / 10 / t, 1), `tan(${a}°) = {hauteur|distance au sol}<br>{${nf(o / 10)}|${nf(t)}} ≈ ${nf(rnd(o / 10 / t, 1))} m`, { unit: 'm', round: 1 }); }
]);
NN('trigo_long', {
  p: () => { const h = R(4, 10) * 2; return [`${RECT} AC = ${cm(h)} et l'angle en C mesure 30°, avec sin(30°) = 0,5. Calculer AB.`, [
    s_('on connaît [AC] : c\'est §', 'Comment s\'appelle le côté connu ?', ['l\'hypoténuse', 'le côté adjacent', 'le côté opposé'], 'Il est en face de l\'angle droit.'),
    s_('on cherche [AB] : la formule utile est §', 'Quelle formule relie ces deux côtés ?', ['sin(C) = {AB|AC}', 'cos(C) = {BC|AC}', 'tan(C) = {AB|BC}'], 'Elle doit contenir AB et AC.'),
    s_(`AB = [[${h}]] × 0,5 = § cm`, 'Calculer AB.', h / 2, 'Multiplier l\'hypoténuse par le sinus.')]]; },
  v: ['Un côté de l\'angle droit est toujours plus court que l\'hypoténuse.', 'Pour calculer le côté opposé, on multiplie l\'hypoténuse par le sinus.', 'La tangente n\'utilise pas l\'hypoténuse.'],
  f: [['Pour calculer l\'hypoténuse, on multiplie le côté opposé par le sinus.', 'On divise le côté opposé par le sinus.'], ['Le cosinus relie le côté opposé et l\'hypoténuse.', 'C\'est le sinus.'], ['On peut utiliser ces formules dans tous les triangles.', 'Le triangle doit être rectangle.']],
  r: [['sinus', 'opposé et hypoténuse'], ['cosinus', 'adjacent et hypoténuse'], ['tangente', 'opposé et adjacent'], ['hypoténuse', 'plus long côté']],
  o: ['Repérer l\'angle droit et l\'angle connu', 'Nommer le côté connu et le côté cherché', 'Choisir la formule qui contient ces deux côtés', 'Remplacer et calculer']
});
D_('trigo_long', {
  l: 'On choisit la formule qui contient le côté connu et le côté cherché.',
  d: ['Dans un triangle rectangle, un angle aigu et {{un seul côté}} suffisent pour calculer les autres côtés.'],
  r: ['côté opposé = hypoténuse × {{sinus}} de l\'angle', 'côté adjacent = hypoténuse × {{cosinus}} de l\'angle', 'côté opposé = côté adjacent × {{tangente}} de l\'angle', 'Pour calculer l\'hypoténuse, on {{divise}} le côté connu par le sinus ou le cosinus.'],
  m: ['Nommer le côté connu et le côté cherché par rapport à l\'angle.', 'Écrire la formule qui contient ces deux côtés.', 'Remplacer, puis calculer. Vérifier que l\'hypoténuse reste le plus long côté.'],
  ex: ['ABC est rectangle en B, AC = 8 cm et l\'angle en C mesure 35°. Calculer AB, avec sin(35°) ≈ 0,57.', 'sin(35°) = {AB|AC}', 'AB = AC × sin(35°)', 'AB ≈ 8 × 0,57 ≈ 4,6 cm']
});
{
  const s = si(40), c = co(40), x = 30, y = 166, e = 4.5;
  const volant = (l: number) => {
    const X = x + l * e * 0.766, Y = y - l * e * 0.643;
    return (
      ln(8, y, 332, y, K[5], 3) + sect(x, y, 38, 0, 40, VIO, 0.4) + ln(x, y, X, Y, K[4], 3.5) + ln(X, y, X, Y, K[2], 3.5, '6 5') + coin([X, y], -11, -11) +
      `<path d="M${X} ${Y - 15} l11 13 l-11 17 l-11 -17 z" fill="#F08C00" stroke="#fff" stroke-width="2"/>` +
      tt(x + 54, y - 9, '40°', VIO, 13) + tt((x + X) / 2 - 8, (y + Y) / 2 - 7, `${l} m`, K[4], 14, 1, 'end') + tt(X + 8, (Y + y) / 2 + 12, `${nf(rnd(l * s, 1))} m`, K[2], 14, 1, 'start') +
      tt(x - 12, y + 16, 'C', K[0], 14) + tt(X, y + 16, 'B', K[0], 14) + tt(X + 17, Y + 3, 'A', K[0], 14)
    );
  };
  VIS('trigo_long', {
    sc: () => [164, rectangle(35, { AB: 'opposé', BC: 'adjacent', AC: 'hypoténuse', c: '' }, { x: 84, l: 190 })],
    im: [186, () => volant(30)],
    act: {
      t: 'La hauteur d\'un cerf-volant',
      s: 'Un cerf-volant A est relié à la main C par un fil tendu. Le fil fait un angle de 40° avec l\'horizontale. On donne sin(40°) ≈ 0,64 et cos(40°) ≈ 0,77.',
      q: 'Quelle longueur de fil faut-il pour que le cerf-volant monte à 32 m ?',
      av: ['50 m', '32 m', '64 m'],
      m: { c: 'Dérouler le fil pour que le cerf-volant soit à 32 m de haut.', s: [['Longueur du fil', 10, 50, 5, 20, 'm']], h: 186, d: volant, b: (l: number) => `Fil : <4:${l} m>. Hauteur : <2:${nf(rnd(l * s, 1))} m>`, ok: (l: number) => l === 50, non: 'Le cerf-volant n\'est pas à 32 m de haut.', oui: 'Avec 50 m de fil, le cerf-volant est à 32 m de haut.' },
      e: [
        st('Dans le triangle ABC, le fil [AC] est §', 'Quel est le nom du côté [AC] ?', ['l\'hypoténuse', 'le côté opposé à l\'angle en C', 'le côté adjacent à l\'angle en C'], 'Il est en face de l\'angle droit.'),
        st('{hauteur|longueur du fil} = §', 'Quel nombre est égal à ce quotient, quelle que soit la longueur du fil ?', ['sin(40°)', 'cos(40°)', 'tan(40°)'], 'La hauteur est le côté opposé à l\'angle de 40°.'),
        st('[[80]] × 0,64 = § m', 'Calculer la hauteur du cerf-volant avec 80 m de fil.', 51.2, 'Multiplier la longueur du fil par sin(40°).'),
        st(`[[80]] × ${nf(c)} = § m`, 'Une personne se place juste sous le cerf-volant. Calculer sa distance à la main C, avec 80 m de fil.', 80 * c, 'Cette distance est le côté adjacent à l\'angle : utiliser cos(40°).')
      ],
      c: 'Le sinus de l\'angle relie la hauteur et la longueur du fil.'
    },
    ap: { o: ['Longueur du fil (m)', 'Hauteur (m)', [10, 20, 30, 50], (l: number) => l * s, '', ['', '']], k: '', t: ['ABC est rectangle en B, AC = 20 cm et l\'angle en C mesure 40°. Calculer AB, en cm, avec sin(40°) ≈ 0,64.', 12.8, '20 × 0,64'] }
  });
}
MN('trigo_long',
  () => { const h = R(4, 12) * 2; return [[`${RECT} L'hypoténuse mesure ${cm(h)} et l'angle en C mesure 30°. On donne sin(30°) = 0,5.`, figR({ AC: cm(h), c: '30°' }, 30)],
    C('Comment s\'appelle le côté [AB] par rapport à l\'angle en C ?', 'le côté opposé', ['le côté adjacent', 'l\'hypoténuse'], '[AB] est en face de l\'angle en C.'),
    N('Calculer AB, en cm.', h / 2, `${h} × 0,5 = ${h / 2}`),
    N('Calculer la mesure de l\'angle en A, en degrés.', 60, '180 − 90 − 30 = 60')]; },
  () => { const l = R(4, 8), s = 0.97, c = 0.26; return [`Une échelle de ${l} m est posée contre un mur vertical. Elle fait un angle de 75° avec le sol. On donne sin(75°) ≈ ${nf(s)} et cos(75°) ≈ ${nf(c)}.`,
    C('Par rapport à l\'angle de 75°, que représente la hauteur atteinte sur le mur ?', 'le côté opposé', ['le côté adjacent', 'l\'hypoténuse'], 'La hauteur est en face de l\'angle formé par l\'échelle et le sol.'),
    N('Calculer la hauteur atteinte, en mètres. Arrondir au dixième.', rnd(l * s, 1), `${l} × ${nf(s)} ≈ ${nf(rnd(l * s, 1))}`, undefined, { round: 1 }),
    N('Calculer la distance entre le pied de l\'échelle et le mur, en mètres. Arrondir au dixième.', rnd(l * c, 1), `${l} × ${nf(c)} ≈ ${nf(rnd(l * c, 1))}`, undefined, { round: 1 })]; },
  () => { const o = R(3, 9) * 2, t = 0.7, s = 0.57; return [`Une tyrolienne descend d'une plateforme de ${o} m de haut. Le câble fait un angle de 35° avec le sol. On donne sin(35°) ≈ ${nf(s)} et tan(35°) ≈ ${nf(t)}.`,
    N('Calculer la longueur du câble, en mètres. Arrondir au dixième.', rnd(o / s, 1), `{${o}|${nf(s)}} ≈ ${nf(rnd(o / s, 1))}`, ['Le câble est l\'hypoténuse : diviser la hauteur par sin(35°).'], { round: 1 }),
    N('Calculer la distance au sol entre le pied de la plateforme et l\'arrivée, en mètres. Arrondir au dixième.', rnd(o / t, 1), `{${o}|${nf(t)}} ≈ ${nf(rnd(o / t, 1))}`, ['Cette distance est le côté adjacent à l\'angle.'], { round: 1 }),
    C('Comment vérifier que les deux résultats sont possibles ?', 'Le câble doit être plus long que la distance au sol', ['Les deux longueurs doivent être égales', `Les deux longueurs doivent être plus petites que ${o} m`, 'La distance au sol doit être plus longue que le câble'], 'L\'hypoténuse est le plus long côté du triangle rectangle.')]; });

/* =============================== Calculer un angle =============================== */
const TRIPLETS: [number, number, number][] = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [8, 15, 17], [15, 8, 17], [12, 5, 13], [7, 24, 25]];
const deg = (r: number) => Math.round((r * 180) / Math.PI);
NF_('trigo_angle', '11111222223333', [
  () => { const h = R(3, 9) * 2; return Nq(`${RECT} BC = ${cm(h / 2)} et AC = ${cm(h)}. Calculer la mesure de l'angle en C, en degrés. On rappelle que cos(60°) = 0,5.`, 60, `cos(C) = {BC|AC} = {${h / 2}|${h}} = 0,5<br>L'angle en C mesure 60°.`, { unit: '°', fig: figR({ BC: cm(h / 2), AC: cm(h), c: '?' }) }); },
  () => { const h = R(3, 9) * 2; return Nq(`${RECT} AB = ${cm(h / 2)} et AC = ${cm(h)}. Calculer la mesure de l'angle en C, en degrés. On rappelle que sin(30°) = 0,5.`, 30, `sin(C) = {AB|AC} = {${h / 2}|${h}} = 0,5<br>L'angle en C mesure 30°.`, { unit: '°', fig: figR({ AB: cm(h / 2), AC: cm(h), c: '?' }, 30) }); },
  () => { const [c, g, w, x] = pick([['AB et AC', 'sin(C)', ['cos(C)', 'tan(C)'], '[AB] est opposé à l\'angle en C, [AC] est l\'hypoténuse.'], ['BC et AC', 'cos(C)', ['sin(C)', 'tan(C)'], '[BC] est adjacent à l\'angle en C, [AC] est l\'hypoténuse.'], ['AB et BC', 'tan(C)', ['sin(C)', 'cos(C)'], '[AB] est opposé à l\'angle en C, [BC] lui est adjacent.']]); return Qq(`${RECT} On connaît les longueurs ${c}. Que peut-on calculer directement pour trouver l'angle en C ?`, g, w, x, { fig: figR() }); },
  () => { const a = R(20, 70); return Nq(`${RECT} L'angle en C mesure ${a}°. Calculer la mesure de l'angle en A, en degrés.`, 90 - a, `Les deux angles aigus d'un triangle rectangle ont pour somme 90° : 90 − ${a} = ${90 - a}`, { unit: '°', fig: figR({ c: `${a}°`, a: '?' }) }); },
  () => { const a = R(3, 12); return Nq(`${RECT} AB = ${cm(a)} et BC = ${cm(a)}. Calculer la mesure de l'angle en C, en degrés. On rappelle que tan(45°) = 1.`, 45, `tan(C) = {AB|BC} = {${a}|${a}} = 1<br>L'angle en C mesure 45°.`, { unit: '°', fig: fg(176, rectangle(45, { AB: cm(a), BC: cm(a), c: '?' }, { l: 180, y: 148 })) }); },
  () => { const [o, a, h] = pick(TRIPLETS), k = R(1, 3); return Nq(`${RECT} BC = ${cm(a * k)} et AC = ${cm(h * k)}. Calculer la mesure de l'angle en C. Arrondir au degré.`, deg(Math.acos(a / h)), `cos(C) = {${a * k}|${h * k}}<br>L'angle en C mesure environ ${deg(Math.atan2(o, a))}°.`, { unit: '°', round: 0, fig: figR({ BC: cm(a * k), AC: cm(h * k), c: '?' }) }); },
  () => { const [o, , h] = pick(TRIPLETS), k = R(1, 3); return Nq(`${RECT} AB = ${cm(o * k)} et AC = ${cm(h * k)}. Calculer la mesure de l'angle en C. Arrondir au degré.`, deg(Math.asin(o / h)), `sin(C) = {${o * k}|${h * k}}<br>L'angle en C mesure environ ${deg(Math.asin(o / h))}°.`, { unit: '°', round: 0, fig: figR({ AB: cm(o * k), AC: cm(h * k), c: '?' }) }); },
  () => { const o = R(3, 9), a = o + R(1, 6); return Nq(`${RECT} AB = ${cm(o)} et BC = ${cm(a)}. Calculer la mesure de l'angle en C. Arrondir au degré.`, deg(Math.atan(o / a)), `tan(C) = {${o}|${a}}<br>L'angle en C mesure environ ${deg(Math.atan(o / a))}°.`, { unit: '°', round: 0, fig: figR({ AB: cm(o), BC: cm(a), c: '?' }) }); },
  () => { const [o, a, h] = pick(TRIPLETS); return Qq(`${RECT} AB = ${cm(o)}, BC = ${cm(a)} et AC = ${cm(h)}. Un élève écrit : sin(C) = {${a}|${h}}. Quelle est son erreur ?`, 'Il a pris le côté adjacent à la place du côté opposé', ['Il a pris le côté opposé à la place de l\'hypoténuse', 'Il fallait inverser la fraction', 'Il fallait additionner les deux longueurs'], `[AB] est en face de l'angle en C : sin(C) = {${o}|${h}}.`, { fig: figR({ AB: cm(o), BC: cm(a), AC: cm(h) }) }); },
  () => { const d = pick([1, 1.2, 1.5, 2]) as number, l = pick([4, 5, 6]) as number; return Nq(`Une échelle de ${l} m est posée contre un mur vertical. Son pied est à ${nf(d)} m du mur. Calculer l'angle entre l'échelle et le sol. Arrondir au degré.`, deg(Math.acos(d / l)), `cos(angle) = {${nf(d)}|${l}}<br>L'angle mesure environ ${deg(Math.acos(d / l))}°.`, { unit: '°', round: 0 }); },
  () => { const h = R(2, 8) * 10, d = R(6, 10) * 100; return Mq(`Une route monte de ${h} m pour une distance horizontale de ${d} m. Calculer sa pente et son angle avec l'horizontale. Arrondir l'angle au dixième.`, (f: any) => row(`{${h}|${d}} ${eg(h / d, 3)} ${f(rnd(h / d, 3), { tol: 0.002 })}`, `angle ≈ ${f(rnd((Math.atan(h / d) * 180) / Math.PI, 1), { tol: 0.06 })}°`), `La pente est la tangente de l'angle : {${h}|${d}} ${eg(h / d, 3)} ${nf(rnd(h / d, 3))}.<br>L'angle mesure environ ${nf(rnd((Math.atan(h / d) * 180) / Math.PI, 1))}°.`); },
  () => { const [o, a, h] = pick(TRIPLETS), k = R(1, 2), c = deg(Math.asin(o / h)); return Mq(`${RECT} AB = ${cm(o * k)} et AC = ${cm(h * k)}. Calculer les deux angles aigus. Arrondir au degré.`, (f: any) => row(`angle en C ≈ ${f(c, { tol: 0.5 })}°`, `angle en A ≈ ${f(90 - c, { tol: 0.5 })}°`), `sin(C) = {${o * k}|${h * k}}, donc l'angle en C mesure environ ${c}°.<br>90 − ${c} = ${90 - c}`.replace('§', String(a)), { fig: figR({ AB: cm(o * k), AC: cm(h * k) }) }); },
  () => { const h = R(4, 9) * 10, l = h * 10 + R(1, 8) * 10, a = (Math.asin(h / l) * 180) / Math.PI, m = pick([5, 6]) as number, ok = a <= m; return Qq(`Une rampe de ${l} cm monte de ${h} cm. Son angle avec le sol ne doit pas dépasser ${m}°. Que peut-on conclure ?`, ok ? `La rampe convient, car son angle mesure environ ${nf(rnd(a, 1))}°` : `La rampe ne convient pas, car son angle mesure environ ${nf(rnd(a, 1))}°`, [`La rampe convient, car son angle mesure environ ${nf(rnd(a / 2, 1))}°`, `La rampe ne convient pas, car son angle mesure environ ${nf(rnd(90 - a, 1))}°`, `La rampe convient, car {${h}|${l}} est plus petit que 1`], `sin(angle) = {${h}|${l}}, donc l'angle mesure environ ${nf(rnd(a, 1))}°.`); },
  () => { const b = R(4, 9), h = R(5, 12); return Nq(`Le triangle ABC est isocèle en A. Sa base [BC] mesure ${2 * b} cm et sa hauteur issue de A mesure ${h} cm. Calculer la mesure de l'angle en C. Arrondir au degré.`, deg(Math.atan(h / b)), `La hauteur coupe la base en son milieu et forme un triangle rectangle.<br>tan(C) = {${h}|${b}}<br>L'angle en C mesure environ ${deg(Math.atan(h / b))}°.`, { unit: '°', round: 0 }); }
]);
NN('trigo_angle', {
  p: () => { const h = R(3, 8) * 2; return [`${RECT} BC = ${cm(h / 2)} et AC = ${cm(h)}. Calculer la mesure de l'angle en C. On rappelle que cos(60°) = 0,5.`, [
    s_('[BC] est § ; [AC] est l\'hypoténuse', 'Comment s\'appelle le côté [BC] par rapport à l\'angle en C ?', ['le côté adjacent', 'le côté opposé', 'l\'hypoténuse'], 'Il touche l\'angle en C et l\'angle droit.'),
    s_(`cos(C) = {[[${h / 2}]]|[[${h}]]} = §`, 'Calculer le cosinus de l\'angle en C.', 0.5, 'Côté adjacent sur hypoténuse.'),
    s_('l\'angle en C mesure §°', 'Quel angle a ce cosinus ?', 60, 'Utiliser le rappel de l\'énoncé.')]]; },
  v: ['Deux longueurs suffisent pour calculer un angle d\'un triangle rectangle.', 'Les deux angles aigus d\'un triangle rectangle ont pour somme 90°.', 'Si sin(C) = 0,5, l\'angle aigu C mesure 30°.'],
  f: [['On trouve un angle en multipliant deux longueurs.', 'On calcule d\'abord un quotient de deux longueurs.'], ['Le cosinus d\'un angle aigu peut être égal à 1,2.', 'L\'hypoténuse est le plus long côté : le quotient est plus petit que 1.'], ['Il faut connaître les trois côtés pour calculer un angle.', 'Deux côtés suffisent.']],
  r: [['{AB|AC}', 'sin(C)'], ['{BC|AC}', 'cos(C)'], ['{AB|BC}', 'tan(C)'], ['90° − C', 'angle en A']],
  o: ['Nommer les deux côtés connus', 'Choisir le quotient qui contient ces deux côtés', 'Calculer ce quotient', 'Retrouver l\'angle qui correspond']
});
D_('trigo_angle', {
  l: 'Deux côtés d\'un triangle rectangle suffisent pour trouver un angle.',
  d: ['À chaque valeur du cosinus, du sinus ou de la tangente correspond {{un seul angle aigu}}.', 'arccos, arcsin et arctan donnent {{la mesure de l\'angle}} à partir de cette valeur.'],
  r: ['Si cos(C) = 0,5, alors l\'angle C mesure arccos(0,5) = {{60°}}.', 'Le cosinus et le sinus d\'un angle aigu sont toujours {{compris entre 0 et 1}}.', 'Les deux angles aigus d\'un triangle rectangle ont pour somme {{90°}}.'],
  m: ['Nommer les deux côtés connus par rapport à l\'angle cherché.', 'Calculer le quotient qui contient ces deux côtés.', 'Utiliser arccos, arcsin ou arctan, puis arrondir.'],
  ex: ['ABC est rectangle en B, AB = 3 cm et BC = 4 cm. Calculer la mesure de l\'angle en C, arrondie au degré.', 'tan(C) = {AB|BC} = {3|4} = 0,75', 'C = arctan(0,75)', 'L\'angle en C mesure environ 37°.']
});
{
  const u = 40, xm = 250, y = 178;
  const echelle = (d: number) => {
    const h = Math.sqrt(16 - d * d), a = (Math.acos(d / 4) * 180) / Math.PI, C_: P = [xm - d * u, y], A: P = [xm, y - h * u];
    return (
      rc(xm, 8, 26, y - 8, CL[5], 1, 0, K[5]) + ln(8, y, 332, y, K[5], 3) + sect(...C_, 30, 0, a, VIO, 0.4) + ln(...C_, ...A, K[4], 6) + ln(...C_, xm, y, K[1], 5) + coin([xm, y], -11, -11) +
      tt(C_[0] - 12, y - 6, 'C', K[0], 15) + tt(A[0] + 13, A[1] + 5, 'A', K[0], 15) + tt(xm + 13, y - 6, 'B', K[0], 15) +
      tt((C_[0] + A[0]) / 2 - 12, (y + A[1]) / 2 - 2, '4 m', K[4], 14, 1, 'end') + tt((C_[0] + xm) / 2, y + 18, `${nf(d)} m`, K[1], 14)
    );
  };
  VIS('trigo_angle', {
    sc: () => [164, rectangle(35, { AB: '3', BC: '4', c: '?' })],
    im: [202, () => echelle(1)],
    act: {
      t: 'Une échelle bien placée',
      s: 'Une échelle [AC] de 4 m est posée contre un mur vertical. Pour ne pas glisser ni basculer, elle doit faire un angle d\'environ 75° avec le sol. On ne dispose que d\'un mètre pour mesurer.',
      q: 'À quelle distance du mur placer le pied de l\'échelle ?',
      av: ['À 1 m', 'À 2 m', 'À 3 m'],
      m: { c: 'Déplacer le pied de l\'échelle pour obtenir un angle d\'environ 75°.', s: [['Distance BC', 0.5, 3.5, 0.5, 3, 'm']], h: 202, d: echelle, b: (d: number) => `BC = <1:${nf(d)} m> ; angle en C : environ ${Math.round((Math.acos(d / 4) * 180) / Math.PI)}°`, ok: (d: number) => d === 1, non: 'L\'angle n\'est pas proche de 75°.', oui: 'Avec le pied à 1 m du mur, l\'angle mesure environ 76°.' },
      e: [
        st('cos(C) = {BC|AC} = {[[1]]|[[4]]} = §', 'Calculer le cosinus de l\'angle en C pour cette position.', 0.25, '1 divisé par 4'),
        st('angle cherché : §', 'On donne cos(70°) ≈ 0,34, cos(75°) ≈ 0,26, cos(80°) ≈ 0,17 et cos(85°) ≈ 0,09. Quel angle a le cosinus le plus proche de 0,25 ?', ['75°', '70°', '80°', '85°'], 'Chercher la valeur la plus proche de 0,25.'),
        st('{[[2]]|[[4]]} = § donc l\'angle mesure 60°', 'Une personne place le pied à 2 m du mur. Calculer le cosinus de l\'angle.', 0.5, 'Diviser BC par AC.'),
        st('{BC|[[6]]} = 0,25, donc BC = § m', 'Une autre échelle mesure 6 m. À quelle distance du mur faut-il placer son pied pour garder le même angle ?', 1.5, 'Le cosinus doit rester égal à 0,25.')
      ],
      c: 'Le quotient de deux longueurs permet de retrouver l\'angle.'
    },
    ap: { o: ['Distance BC (m)', 'Cosinus de l\'angle', [0.5, 1, 2, 3], (d: number) => d / 4, '', ['', '']], k: '', t: ['ABC est rectangle en B, AB = 7 cm et BC = 7 cm. Calculer la mesure de l\'angle en C, en degrés, avec tan(45°) = 1.', 45, 'tan(C) = {7|7}'] }
  });
}
MN('trigo_angle',
  () => { const h = R(3, 9) * 2; return [[`${RECT} AB = ${cm(h / 2)} et AC = ${cm(h)}. On rappelle que sin(30°) = 0,5.`, figR({ AB: cm(h / 2), AC: cm(h), c: '?' }, 30)],
    N('Calculer le sinus de l\'angle en C.', 0.5, `{${h / 2}|${h}} = 0,5`),
    N('En déduire la mesure de l\'angle en C, en degrés.', 30, 'sin(30°) = 0,5'),
    N('Calculer la mesure de l\'angle en A, en degrés.', 60, '90 − 30 = 60')]; },
  () => { const d = R(2, 5), h = d + R(1, 5), a = (Math.atan(h / d) * 180) / Math.PI; return [`À midi, un poteau vertical de ${h} m a une ombre de ${d} m sur un sol horizontal.`,
    C('Par rapport à l\'angle entre le rayon de soleil et le sol, que représente le poteau ?', 'le côté opposé', ['le côté adjacent', 'l\'hypoténuse'], 'Le poteau est en face de cet angle.'),
    N('Calculer la tangente de cet angle. Arrondir au centième.', rnd(h / d, 2), `{${h}|${d}} ${eg(h / d, 2)} ${nf(rnd(h / d, 2))}`, undefined, { round: 2 }),
    N('Calculer la mesure de cet angle. Arrondir au degré.', Math.round(a), `L'angle mesure environ ${Math.round(a)}°.`, undefined, { round: 0 })]; },
  () => { const L = pick([6, 8, 10]) as number, h = pick([2, 3]) as number, a = (Math.atan((2 * h) / L) * 180) / Math.PI; return [`Le toit d'une maison a la forme d'un triangle isocèle. Sa base mesure ${L} m et sa hauteur ${h} m.`,
    N('La hauteur partage la base en deux parties égales. Calculer la longueur de chaque partie, en mètres.', L / 2, `{${L}|2} = ${L / 2}`),
    N('Calculer l\'angle entre un pan du toit et l\'horizontale. Arrondir au degré.', Math.round(a), `tan(angle) = {${h}|${L / 2}}, donc l'angle mesure environ ${Math.round(a)}°.`, ['Utiliser la tangente.'], { round: 0 }),
    N('Calculer l\'angle entre les deux pans du toit, au sommet. Arrondir au degré.', Math.round(180 - 2 * a), `180 − 2 × ${nf(rnd(a, 1))} ≈ ${Math.round(180 - 2 * a)}`, ['La somme des trois angles est égale à 180°.'], { round: 0, tol: 1.1 })]; });

/* =============================== Vocabulaire des deux chapitres =============================== */
LX.thales3 = `Thalès|Son théorème permet de calculer des longueurs quand deux droites sont parallèles
parallèles|Se dit de deux droites qui ne se coupent jamais
sécantes|Se dit de deux droites qui se coupent en un point
papillon|Nom de la figure où le point A est entre les deux parallèles
emboîtés|Se dit de deux triangles placés l'un dans l'autre
réciproque|Théorème obtenu en échangeant la condition et la conclusion
quotient|Résultat d'une division
alignés|Se dit de points placés sur une même droite
sommet|Point où se rejoignent deux côtés d'un triangle
ordre|Il doit être le même pour A, M, B et pour A, N, C
réduction|Passage du grand triangle au petit`;
LX.trigo3 = `cosinus|Côté adjacent divisé par l'hypoténuse
sinus|Côté opposé divisé par l'hypoténuse
tangente|Côté opposé divisé par le côté adjacent
hypoténuse|Côté le plus long d'un triangle rectangle
adjacent|Se dit du côté qui touche l'angle, sans être le plus long
opposé|Se dit du côté situé en face de l'angle
aigu|Se dit d'un angle plus petit que 90°
droit|Se dit d'un angle de 90°
degré|Unité de mesure d'un angle
arctan|Il redonne l'angle à partir de la tangente
pente|Hauteur divisée par la distance horizontale`;

/* =============================== Problèmes =============================== */
ex('x_escabeau', 'Contrôler un escabeau', '🪜', ['troisieme'], () => {
  const ab = pick([100, 120, 140]) as number, ac = ab + 20, t = pick([0.25, 0.5, 0.75]) as number, am = ab * t, ok = pick([true, false]) as boolean, an = ok ? ac * t : ac * t + 6, r = (v: number, w: number) => nf(rnd(v / w, 2));
  return {
    intro: `Vus de côté, les deux montants d'un escabeau forment un triangle ABC. Une barre [MN] relie les deux montants.${puces(`AB = ${ab} cm et AC = ${ac} cm`, `AM = ${nf(am)} cm et AN = ${nf(an)} cm`)}`,
    fig: fg(176, emboite(0.5), 'Escabeau vu de côté'),
    parts: [
      Hq(num(`Calculer le quotient ${FRA('AM', 'AB')}. Arrondir au centième si besoin.`, t, `${FRA(nf(am), ab)} = ${nf(t)}`, { round: 2 }), 'Diviser AM par AB.'),
      Hq(num(`Calculer le quotient ${FRA('AN', 'AC')}. Arrondir au centième si besoin.`, rnd(an / ac, 2), `${FRA(nf(an), ac)} ${eg(an / ac, 2)} ${r(an, ac)}`, { round: 2 }), 'Diviser AN par AC.'),
      Hq(qcm('Que peut-on dire de la barre [MN] ?', ok ? 'Elle est parallèle au sol, car les deux quotients sont égaux' : 'Elle n\'est pas parallèle au sol, car les deux quotients sont différents', [ok ? 'Elle n\'est pas parallèle au sol, car AM et AN sont différentes' : 'Elle est parallèle au sol, car les points sont alignés dans le même ordre', 'On ne peut rien dire sans mesurer MN', 'Elle est parallèle au sol, car AB et AC sont différentes'], 'On compare les deux quotients calculés.'), 'Comparer les deux résultats précédents.'),
      Hq(num('Quelle devrait être la longueur AN pour que la barre soit parallèle au sol ?', ac * t, `AN = ${ac} × ${nf(t)} = ${nf(ac * t)} cm`, { unit: 'cm' }), 'Le quotient de AN par AC doit être égal à celui de AM par AB.')
    ]
  };
});
ex('x_phare', 'La hauteur d\'un phare', '🗼', ['troisieme'], () => {
  const d = pick([40, 50, 60, 80]) as number, a = pick([25, 30, 35, 40]) as number, t = ta(a), h = d * t, D2 = d * 2;
  return {
    intro: `Un bateau C se trouve à ${d} m du pied B d'un phare vertical. Depuis le bateau, on voit le sommet A du phare sous un angle de ${a}° avec l'horizontale. On donne tan(${a}°) ≈ ${nf(t)}.`,
    fig: fg(166, rectangle(a, { BC: `${d} m`, c: `${a}°` }), 'Triangle ABC rectangle en B'),
    parts: [
      Hq(qcm('Par rapport à l\'angle en C, que représente la hauteur [AB] du phare ?', 'le côté opposé', ['le côté adjacent', 'l\'hypoténuse'], '[AB] est en face de l\'angle en C.'), 'Chercher si [AB] touche l\'angle en C.'),
      Hq(num('Calculer la hauteur du phare, en mètres. Arrondir au dixième.', rnd(h, 1), `AB = ${d} × ${nf(t)} ≈ ${nf(rnd(h, 1))} m`, { unit: 'm', round: 1 }), 'La tangente relie le côté opposé et le côté adjacent.'),
      Hq(num(`Le bateau s'éloigne jusqu'à ${D2} m du phare. Calculer la nouvelle mesure de l'angle en C. Arrondir au degré.`, deg(Math.atan(h / D2)), `tan(C) ≈ ${FRA(nf(rnd(h, 1)), D2)}, donc l'angle mesure environ ${deg(Math.atan(h / D2))}°.`, { unit: '°', round: 0 }), 'La hauteur du phare ne change pas.'),
      Hq(qcm('Quand la distance double, que fait l\'angle ?', 'Il diminue, mais il n\'est pas divisé exactement par 2', ['Il est divisé exactement par 2', 'Il double', 'Il ne change pas'], `L'angle passe de ${a}° à environ ${deg(Math.atan(h / D2))}°.`), 'Comparer les deux angles.')
    ]
  };
});
Object.assign(PB, { thales_pap: 'x_thales', c_threc: 'x_escabeau', trigo_long: 'x_phare x_rampe', trigo_angle: 'x_phare' });
