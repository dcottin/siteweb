/**
 * Notions écrites pour la plateforme, au même format que le fonds migré :
 * Python (variables, conditions, fonctions, recherche d'un seuil) et ajustement affine au tableur.
 * NF_ : générateurs et niveaux ; NN : exemple guidé et questions de cours ; D_ : cours ; VIS : schéma et activité ; MN : petits exercices.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { R, alea, pick, shuffle } from '../../engine/random';
import { nf, rnd } from '../../engine/format';
import { NF_ } from '../maths/nouveau';
import { Nq, Qq, Mq, Oq, Aq, NN, s_ } from '../maths/lyc0';
import { D_ } from '../maths/cours';
import { VIS, st_ as st } from '../maths/vis1';
import { rc, tt, K, CL, ci, rep_ } from '../maths/film';
import { ln, row } from '../maths/figures';
import { num } from '../maths/content';
import { F, NIV } from '../maths/index';
import { X, N, br } from '../runtime';
import { MN, C } from './petits';

/** programme Python dans un énoncé */
export const py = (...l: string[]): string =>
  `<pre class="py">${l.map((z) => z.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\*/g, '&#42;').replace(/ /g, '&nbsp;')).join('<br>')}</pre>`;
const es = (s: string): string => s.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** programme Python dans une figure ; `on` : ligne surlignée */
const code = (L: string[], on = -1, x = 10, y = 8, w = 190): string =>
  rc(x, y, w, 14 + L.length * 24, '#F4F3FF', 1, 8, K[5]) +
  L.map(
    (l, k) =>
      (k === on ? rc(x + 4, y + 6 + k * 24, w - 8, 23, '#FFE8A3', 1, 4) : '') +
      `<text x="${x + 12 + l.match(/^ */)![0].length * 8.4}" y="${y + 23 + k * 24}" font-size="14" font-weight="700" font-family="ui-monospace,Menlo,Consolas,monospace" fill="${K[0]}">${es(l.trim())}</text>`
  ).join('');
const boite = (x: number, y: number, w: number, h: number, t: string, c = 1, z = 15): string =>
  rc(x, y, w, h, CL[c], 1, 9, K[c]) +
  t
    .split('|')
    .map((l, i, a) => tt(x + w / 2, y + h / 2 + 5 + (i - (a.length - 1) / 2) * (z + 4), l, K[c], z))
    .join('');
const OPS = ['+', '−', '*', '/'];
void OPS;

/* =============================== Variables et affichage =============================== */
NF_('py_var', '11111222223333', [
  () => { const a = R(3, 30); const b = R(2, 20); return Nq(`Qu'affiche ce programme ?${py(`a = ${a}`, `b = ${b}`, 'print(a + b)')}`, a + b, `a vaut ${a} et b vaut ${b} : ${a} + ${b} = ${a + b}.`); },
  () => { const a = R(3, 12); const b = R(2, 9); return Nq(`Qu'affiche ce programme ?${py(`prix = ${a}`, `total = prix * ${b}`, 'print(total)')}`, a * b, `En Python, le signe &#42; est une multiplication : ${a} × ${b} = ${a * b}.`); },
  () => { const [q, g, w] = pick([['afficher un résultat', 'print', ['input', 'int', 'range']], ['demander une valeur à l\'utilisateur', 'input', ['print', 'range', 'return']], ['transformer un texte en nombre entier', 'int', ['print', 'str', 'input']]] as [string, string, string[]][]); return Qq(`Quelle instruction de Python sert à ${q} ?`, g, w, `L'instruction ${g} sert à ${q}.`); },
  () => { const [e, t] = pick([['a = 12', 'un entier'], ['a = 3.5', 'un flottant'], ['a = "Léa"', 'une chaîne de caractères'], ['a = True', 'un booléen'], ['a = 0.25', 'un flottant'], ['a = "15"', 'une chaîne de caractères']]); return Qq(`Quel est le type de la variable a ?${py(e)}`, t, ['un entier', 'un flottant', 'une chaîne de caractères', 'un booléen'].filter((z) => z !== t), 'Un entier s\'écrit sans point, un flottant avec un point, une chaîne entre guillemets. Un booléen vaut True ou False.'); },
  () => { const a = R(2, 9); const k = R(2, 9); return Mq(`Suivre la valeur de n après chaque ligne.${py(`n = ${a}`, `n = n + ${k}`, 'n = n * 2')}`, (f: any) => row(`après la ligne 1 : n = ${f(a)}`, `après la ligne 2 : n = ${f(a + k)}`, `après la ligne 3 : n = ${f((a + k) * 2)}`), `${a}, puis ${a} + ${k} = ${a + k}, puis ${a + k} × 2 = ${(a + k) * 2}.`); },
  () => { const a = R(10, 40); const b = R(2, 9); return Nq(`Qu'affiche ce programme ?${py(`a = ${a}`, `b = ${b}`, 'a = a - b', 'b = a + b', 'print(b)')}`, a, `a devient ${a} − ${b} = ${a - b}. Puis b devient ${a - b} + ${b} = ${a}.`); },
  () => { const c = R(3, 9); const e = pick([2, 3]); return Nq(`Qu'affiche ce programme ?${py(`c = ${c}`, `print(c ** ${e})`)}`, c ** e, `En Python, &#42;&#42; est une puissance : ${Array(e).fill(c).join(' × ')} = ${c ** e}.`); },
  () => { const b = R(3, 9), q = R(3, 9), r = R(1, b - 1), a = b * q + r; return Mq(`Compléter ce qu'affiche ce programme.${py(`print(${a} // ${b})`, `print(${a} % ${b})`)}`, (f: any) => row(`première ligne : ${f(q)}`, `deuxième ligne : ${f(r)}`), `${a} = ${b} × ${q} + ${r}. En Python, // donne le quotient entier et % donne le reste.`); },
  () => { const L = R(4, 15), l = R(2, 9), v = pick(['p', 'aire']); return Qq(`Un programme contient les variables longueur et largeur. Quelle ligne calcule ${v === 'p' ? 'le périmètre' : 'l\'aire'} du rectangle ?`, v === 'p' ? 'p = 2 &#42; (longueur + largeur)' : 'a = longueur &#42; largeur', v === 'p' ? ['p = longueur &#42; largeur', 'p = 2 &#42; longueur + largeur', 'p = longueur + largeur'] : ['a = longueur + largeur', 'a = 2 &#42; (longueur + largeur)', 'a = longueur ** largeur'].map((z) => z.replace(/\*\*/g, '&#42;&#42;')), `Pour une longueur de ${L} et une largeur de ${l}, on obtient ${v === 'p' ? `2 × (${L} + ${l}) = ${2 * (L + l)}` : `${L} × ${l} = ${L * l}`}.`); },
  () => { const h = R(2, 9) * 5, n = R(3, 9), f0 = R(5, 20); return Nq(`Qu'affiche ce programme ?${py(`tarif = ${h}`, `heures = ${n}`, `deplacement = ${f0}`, 'facture = tarif * heures + deplacement', 'print(facture)')}`, h * n + f0, `${h} × ${n} = ${h * n}<br>${h * n} + ${f0} = ${h * n + f0}`); },
  () => { const ht = R(2, 20) * 10; return Nq(`Qu'affiche ce programme ?${py(`ht = ${ht}`, 'tva = ht * 0.2', 'ttc = ht + tva', 'print(ttc)')}`, ht * 1.2, `La taxe vaut ${ht} × 0,2 = ${nf(ht * 0.2)}.<br>${ht} + ${nf(ht * 0.2)} = ${nf(ht * 1.2)}`); },
  () => { const a = R(2, 9), b = R(11, 20); return Mq(`Ce programme échange deux valeurs. Suivre les variables.${py(`a = ${a}`, `b = ${b}`, 'c = a', 'a = b', 'b = c')}`, (f: any) => row(`c = ${f(a)}`, `a = ${f(b)}`, `b = ${f(a)}`), `c garde l'ancienne valeur de a (${a}). Puis a prend la valeur de b (${b}), et b prend celle de c (${a}).`); },
  () => { const n = R(12, 30); return Qq(`L'utilisateur tape ${n}. Quel est le problème de ce programme ?${py('age = input("Âge ? ")', 'print(age + 1)')}`, 'age est une chaîne de caractères : il faut écrire int(input(…))', ['Il manque une boucle', 'print ne peut pas afficher un nombre', 'Le nom age est interdit'], 'input renvoie toujours un texte. int le transforme en nombre entier.'); },
  () => { const a = R(2, 6), b = R(2, 9), x = R(2, 9); return Nq(`Un élève veut que le programme affiche ${a * x + b}. Quelle valeur faut-il donner à x ?${py('x = …', `print(${a} * x + ${b})`)}`, x, `${a} × ${x} + ${b} = ${a * x + b}`); }
]);
NN('py_var', {
  p: () => { const a = R(4, 15), b = R(2, 9), c = R(2, 5); return [`Qu'affiche ce programme ?${py(`a = ${a}`, `b = a + ${b}`, `a = b * ${c}`, 'print(a)')}`, [
    s_('ligne 1 : a = §', 'Quelle valeur la première ligne donne-t-elle à a ?', a, 'Lire le nombre écrit à droite du signe =.'),
    s_(`ligne 2 : b = [[${a}]] + ${b} = §`, 'Quelle valeur prend b ?', a + b, 'Remplacer a par sa valeur.'),
    s_(`ligne 3 : a = [[${a + b}]] × ${c} = §`, 'Quelle nouvelle valeur prend a ?', (a + b) * c, 'Le signe &#42; est une multiplication. L\'ancienne valeur de a est perdue.')]]; },
  v: ['Écrire n = 5 range la valeur 5 dans la variable n.', 'En Python, ** calcule une puissance.'.replace(/\*/g, '&#42;'), 'input renvoie une chaîne de caractères.'],
  f: [['n = n + 1 est une équation sans solution.', 'C\'est une affectation : n augmente de 1.'], ['Le nombre 3,5 s\'écrit 3,5 en Python.', 'Le séparateur décimal de Python est le point : 3.5.'], ['"12" est un nombre entier.', 'Entre guillemets, "12" est une chaîne de caractères.']],
  r: [['print', 'afficher'], ['input', 'demander une valeur'], ['int', 'transformer en entier'], ['=', 'ranger une valeur']],
  o: ['Lire la ligne de haut en bas', 'Calculer ce qui est à droite du signe =', 'Ranger le résultat dans la variable', 'Lire la valeur affichée par print']
});
D_('py_var', {
  l: 'Une variable est une boîte qui porte un nom et contient une valeur.',
  d: ['Un *programme* est une suite d\'instructions exécutées {{de haut en bas}}, l\'une après l\'autre.', 'Une *variable* est un nom qui contient {{une valeur}}. Ranger une valeur dans une variable s\'appelle une *affectation*.', 'Le *type* d\'une valeur dit ce qu\'elle est : *entier* (12), *flottant* (3.5), {{chaîne de caractères}} ("Léa") ou *booléen* (True ou False).'],
  r: ['Dans a = b + 3, on calcule d\'abord {{la partie droite}}, puis on range le résultat dans a.', 'Une nouvelle affectation {{remplace}} l\'ancienne valeur.', 'En Python, on écrit &#42; pour multiplier et {{&#42;&#42; pour une puissance}}.', 'print {{affiche}} une valeur ; input {{demande}} une valeur à l\'utilisateur.'],
  m: ['Suivre le programme ligne par ligne.', 'Noter la valeur de chaque variable après chaque ligne.', 'Lire la valeur affichée par print.'],
  ex: ['a = 6, puis b = a + 4, puis a = b × 2. Quelle est la valeur finale de a ?', 'Ligne 1 : a = 6', 'Ligne 2 : b = 6 + 4 = 10', 'Ligne 3 : a = 10 × 2 = 20', 'La valeur finale de a est 20.']
});
{
  const P = ['prix = 8', 'total = prix * n', 'print(total)'];
  VIS('py_var', {
    sc: () => [126, code(['n = 5', 'n = n + 3', 'print(n)']) + boite(222, 14, 96, 42, 'n|5', 1) + boite(222, 70, 96, 42, 'n|8', 3)],
    im: [104, () => boite(14, 18, 92, 62, 'une entrée|8 €', 1) + tt(124, 56, '×', K[0], 24) + boite(142, 18, 92, 62, 'nombre|n', 2) + tt(252, 56, '=', K[0], 24) + boite(270, 18, 60, 62, 'total|?', 5)],
    act: {
      t: 'La caisse du musée', s: 'Une entrée de musée coûte 8 €. La caisse utilise un petit programme. L\'employé indique seulement le nombre de visiteurs, et le programme affiche le prix à payer.', q: 'Pourquoi utiliser un nom comme « n » plutôt qu\'un nombre écrit dans le calcul ?',
      av: ['Le même programme sert pour n\'importe quel nombre de visiteurs', 'Le programme calcule plus vite', 'Le résultat est toujours le même'],
      m: { c: 'Régler la valeur de n pour que le programme affiche 40.', s: [['Valeur de n', 1, 9, 1, 2]], h: 130, d: (v: number) => code([`n = ${v}`, ...P], 0) + boite(216, 14, 108, 42, `n|${v}`, 1) + boite(216, 72, 108, 42, `total|${8 * v}`, 3), b: (v: number) => `n contient <1:${v}> : le programme affiche <3:${8 * v}>`, ok: (v: number) => v === 5, non: 'Le programme n\'affiche pas 40.', oui: 'Avec n = 5, le programme calcule 8 × 5 et affiche 40.' },
      e: [st('prix contient §', 'Quelle valeur la ligne « prix = 8 » range-t-elle dans prix ?', 8, 'Lire le nombre écrit à droite du signe =.', 5), st('pour n = 3 : total = [[8]] × [[3]] = §', 'Quelle valeur le programme range-t-il dans total quand n vaut 3 ?', 24, 'Le signe &#42; est une multiplication.', 3), st('pour n = 7, le programme affiche §', 'Qu\'affiche le programme quand n vaut 7 ?', 56, 'Refaire le calcul avec la nouvelle valeur.', 7)],
      c: 'Un nom garde une valeur en mémoire. Le même programme donne le résultat pour n\'importe quelle valeur.'
    },
    ap: { o: ['Valeur de n', 'Valeur affichée', [1, 2, 4, 6], (v: number) => 8 * v, 'Que se passe-t-il quand n augmente de 1 ?', ['La valeur affichée augmente de 8', 'La valeur affichée augmente de 1', 'La valeur affichée ne change pas']], k: 'Une variable {{garde une valeur}} en mémoire.', t: ['Un programme contient : a = 12, puis b = a − 5, puis print(b). Quel nombre affiche-t-il ?', 7, 'Remplacer a par 12 dans la deuxième ligne.'] }
  });
}
MN('py_var',
  () => { const p = R(3, 9), q = R(4, 9), r = R(5, 20); return [`Un programme calcule le prix d'une commande de ${q} plantes :${py(`prix = ${p}`, `quantite = ${q}`, 'total = prix * quantite', `total = total + ${r}`, 'print(total)')}`,
    N('Quelle valeur contient la variable prix ?', p, `La première ligne range ${p} dans prix.`),
    N('Calculer la valeur de total après la troisième ligne.', p * q, `${p} × ${q} = ${p * q}`),
    N('Calculer le nombre affiché.', p * q + r, `${p * q} + ${r} = ${p * q + r}`)]; },
  () => { const d = R(3, 9) * 20, t = pick([2, 4, 5]); return [`Un programme calcule une vitesse moyenne :${py(`distance = ${d}`, `duree = ${t}`, 'vitesse = distance / duree', 'print(vitesse)')}`,
    C('À quoi sert le signe / dans ce programme ?', 'À diviser', ['À multiplier', 'À écrire une fraction sans la calculer', 'À séparer deux nombres'], 'En Python, le signe / est une division.'),
    N('Calculer le nombre affiché.', d / t, `{${d}|${t}} = ${nf(d / t)}`),
    N(`On remplace la deuxième ligne par « duree = 10 ». Calculer le nouveau nombre affiché.`, d / 10, `{${d}|10} = ${nf(d / 10)}`)]; },
  () => { const a = R(11, 30), b = R(2, 9); return [`Un programme utilise trois variables :${py(`x = ${a}`, `y = ${b}`, 'z = x % y', 'x = x // y', 'print(x, z)')}`,
    X('Calculer le quotient et le reste.', (f) => [`quotient de ${a} par ${b} : ${f(Math.floor(a / b))}`, `reste : ${f(a % b)}`], `${a} = ${b} × ${Math.floor(a / b)} + ${a % b}`, ['Chercher combien de fois y est contenu dans x.']),
    C('Quelle variable contient le reste ?', 'z', ['x', 'y', 'aucune'], 'Le signe % donne le reste : il est rangé dans z.'),
    X('Compléter ce qu\'affiche le programme.', (f) => [`${f(Math.floor(a / b))} ${f(a % b)}`], `x contient ${Math.floor(a / b)} et z contient ${a % b}.`)]; });

/* =============================== Choisir avec une condition =============================== */
const CTX_SI = (): [string, string, string, number, number, string] => pick([
  ['age', 'plein tarif', 'tarif réduit', 18, 6, 'Un cinéma affiche le tarif selon l\'âge.'],
  ['temperature', 'alerte', 'normal', 60, 15, 'Un capteur surveille la température d\'une machine.'],
  ['quantite', 'remise', 'prix normal', 50, 20, 'Un magasin accorde une remise selon la quantité.'],
  ['note', 'validé', 'à revoir', 10, 6, 'Un module est validé selon la note.']
] as [string, string, string, number, number, string][]);
NF_('py_si', '11112222233333', [
  () => { const [v, a, b, s, e, t] = CTX_SI(), x = s + R(-e, e), o = x >= s; return Qq(`${t} Qu'affiche ce programme ?${py(`${v} = ${x}`, `if ${v} >= ${s}:`, `    print("${a}")`, 'else:', `    print("${b}")`)}`, o ? a : b, [o ? b : a, 'rien', 'les deux textes'], `${x} ${o ? '≥' : '&lt;'} ${s} : la condition est ${o ? 'vraie' : 'fausse'}.`); },
  () => { const [q, g, w] = pick([['est égal à', '==', ['=', '!=', '>=']], ['est différent de', '!=', ['==', '<', '=']], ['est supérieur ou égal à', '>=', ['>', '<=', '==']], ['est inférieur ou égal à', '<=', ['<', '>=', '==']]] as [string, string, string[]][]); return Qq(`Comment écrire « ${q} » dans une condition en Python ?`, es(g), w.map(es), `On écrit ${es(g)}. Un seul signe = range une valeur dans une variable.`); },
  () => { const s = R(5, 20), x = pick([s - 1, s, s + 1]), o = x > s; return Qq(`Ce programme affiche-t-il « gagné » quand score vaut ${x} ?${py(`if score > ${s}:`, '    print("gagné")')}`, o ? `Oui, car ${x} est strictement supérieur à ${s}` : `Non, car ${x} n'est pas strictement supérieur à ${s}`, [o ? `Non, car ${x} n'est pas égal à ${s}` : `Oui, car ${x} est supérieur ou égal à ${s}`, 'Non, car il manque « else »', 'Oui, car le texte est entre guillemets'], `Le signe &gt; veut dire « strictement supérieur ».`); },
  () => { const s = R(2, 9) * 10, a = R(2, 5), b = R(6, 9), x = s + pick([-10, 10, 20]), o = x < s; return Nq(`Qu'affiche ce programme ?${py(`x = ${x}`, `if x < ${s}:`, `    y = x + ${a}`, 'else:', `    y = x - ${b}`, 'print(y)')}`, o ? x + a : x - b, o ? `${x} &lt; ${s} : on calcule ${x} + ${a} = ${x + a}.` : `${x} n'est pas inférieur à ${s} : on calcule ${x} − ${b} = ${x - b}.`); },
  () => { const p = R(3, 9), s = pick([10, 20]), n = s + pick([-4, -2, 0, 5]), o = n >= s; return Nq(`Qu'affiche ce programme ?${py(`n = ${n}`, `prix = ${p} * n`, `if n >= ${s}:`, '    prix = prix - 10', 'print(prix)')}`, p * n - (o ? 10 : 0), `${p} × ${n} = ${p * n}<br>${o ? `${n} ≥ ${s} : on enlève 10, soit ${p * n - 10}.` : `${n} &lt; ${s} : la ligne décalée n'est pas exécutée.`}`); },
  () => { const s = R(3, 9) * 5; return Mq(`Compléter les valeurs affichées.${py(`if x <= ${s}:`, '    print(x * 2)', 'else:', '    print(x + 100)')}`, (f: any) => row(`pour x = ${s - 3} : ${f((s - 3) * 2)}`, `pour x = ${s} : ${f(s * 2)}`, `pour x = ${s + 4} : ${f(s + 104)}`), `Jusqu'à ${s} compris, on double le nombre. Au-dessus, on ajoute 100.`); },
  () => { const a = R(6, 9), b = R(12, 16), x = pick([a - 2, a + 1, b + 2]), g = x < a ? 'petit' : x < b ? 'moyen' : 'grand'; return Qq(`Qu'affiche ce programme ?${py(`x = ${x}`, `if x < ${a}:`, '    print("petit")', `elif x < ${b}:`, '    print("moyen")', 'else:', '    print("grand")')}`, g, ['petit', 'moyen', 'grand', 'rien'].filter((z) => z !== g), `On teste les conditions dans l'ordre : la première qui est vraie décide. Ici x vaut ${x}.`); },
  () => { const a = R(5, 10), b = a + R(8, 15), x = pick([a - 1, a, a + 3, b, b + 2]), o = x >= a && x <= b; return Qq(`Qu'affiche ce programme ?${py(`x = ${x}`, `if x >= ${a} and x <= ${b}:`, '    print("accepté")', 'else:', '    print("refusé")')}`, o ? 'accepté' : 'refusé', [o ? 'refusé' : 'accepté', 'rien', 'accepté, puis refusé'], `« and » demande que les deux conditions soient vraies. ${x} ${o ? 'est' : 'n\'est pas'} compris entre ${a} et ${b}.`); },
  () => Oq('Remettre dans l\'ordre les lignes du programme qui affiche le plus grand de deux nombres a et b.', ['if a &gt; b:', '    print(a)'.replace(/ {4}/, '→ '), 'else:', '    print(b)'.replace(/ {4}/, '→ ')], 'Après « if », la ligne décalée (→) est exécutée si la condition est vraie. Après « else », elle l\'est si la condition est fausse.'),
  () => { const s = R(2, 5) * 10, f0 = R(4, 9), m = pick([s - 5, s, s + 12]); return Qq(`La livraison est gratuite à partir de ${s} €, sinon elle coûte ${f0} €. Quelle condition faut-il écrire pour que la livraison soit gratuite ?`, `if montant >= ${s}:`.replace('>', '&gt;'), [`if montant > ${s}:`.replace('>', '&gt;'), `if montant <= ${s}:`.replace('<', '&lt;'), `if montant = ${s}:`], `« À partir de » inclut la valeur ${s}. Pour un montant de ${m} €, la livraison ${m >= s ? 'est gratuite' : `coûte ${f0} €`}.`); },
  () => { const t = R(3, 8) * 10, h = R(36, 42), b = 35; return Nq(`Un salarié est payé ${t / 10} € de l'heure, et le double après ${b} heures. Qu'affiche ce programme ?${py(`h = ${h}`, `if h > ${b}:`, `    paie = ${b} * ${t / 10} + (h - ${b}) * ${t / 5}`, 'else:', `    paie = h * ${t / 10}`, 'print(paie)')}`, (b * t) / 10 + ((h - b) * t) / 5, `${h} &gt; ${b} : ${b} × ${t / 10} = ${(b * t) / 10} et ${h - b} × ${t / 5} = ${((h - b) * t) / 5}.<br>Total : ${(b * t) / 10 + ((h - b) * t) / 5}`); },
  () => { const n = R(10, 60), o = n % 2 === 0; return Qq(`Qu'affiche ce programme ?${py(`n = ${n}`, 'if n % 2 == 0:', '    print("pair")', 'else:', '    print("impair")')}`, o ? 'pair' : 'impair', [o ? 'impair' : 'pair', '0', 'rien'], `n % 2 est le reste de la division de ${n} par 2. Ce reste vaut ${n % 2}.`); },
  () => { const s = R(5, 15), p = py(`if x > ${s}:`, `    x = x - ${s}`, 'print(x)'), y = R(1, s - 1); return Mq(`Compléter les valeurs affichées.${p}`, (f: any) => row(`pour x = ${y} : ${f(y)}`, `pour x = ${s + y} : ${f(y)}`), `Si x dépasse ${s}, on enlève ${s}. Sinon x ne change pas.`); },
  () => { const s = pick([12, 15, 18]); return Qq(`Ce programme doit afficher « mineur » pour un âge inférieur à 18. Quelle est l'erreur ?${py('if age > 18:', '    print("mineur")', 'else:', '    print("majeur")')}`, 'Le signe de la condition est dans le mauvais sens', ['Il manque des guillemets', 'Il faut écrire « if » à la place de « else »', 'Le mot print est mal écrit'], `Pour un âge de ${s - 2} ans, la condition age &gt; 18 est fausse : le programme affiche « majeur ». Il faut écrire age &lt; 18.`); }
]);
NN('py_si', {
  p: () => { const s = R(3, 8) * 10, r = R(5, 15), m = s + R(1, 30); return [`Qu'affiche ce programme ?${py(`montant = ${m}`, `if montant >= ${s}:`, `    montant = montant - ${r}`, 'print(montant)')}`, [
    s_('montant vaut § au départ', 'Quelle est la valeur de départ ?', m, 'Lire la première ligne.'),
    s_(`[[${m}]] ≥ [[${s}]] : la condition est §`, 'Que peut-on dire de la condition ?', ['vraie', 'fausse'], 'Comparer les deux nombres.'),
    s_(`montant = [[${m}]] − ${r} = §`, 'Quelle est la nouvelle valeur ?', m - r, 'La ligne décalée est exécutée quand la condition est vraie.')]]; },
  v: ['La ligne décalée sous « if » est exécutée quand la condition est vraie.', 'Le test d\'égalité s\'écrit ==.', 'La ligne sous « else » est exécutée quand la condition est fausse.'],
  f: [['Pour tester une égalité, on écrit un seul signe =.', 'On écrit == : un seul signe = range une valeur.'], ['Les lignes sous « if » et sous « else » sont toutes exécutées.', 'Une seule des deux parties est exécutée.'], ['« x &gt; 5 » est vraie quand x vaut 5.', '5 n\'est pas strictement supérieur à 5 : il faudrait écrire &gt;=.']],
  r: [['if', 'si'], ['else', 'sinon'], ['==', 'est égal à'], ['!=', 'est différent de']],
  o: ['Lire la valeur de la variable', 'Dire si la condition est vraie ou fausse', 'Exécuter seulement la partie qui convient', 'Continuer avec les lignes non décalées']
});
D_('py_si', {
  l: 'La condition décide de la partie du programme exécutée.',
  d: ['Une *condition* est une comparaison qui est soit {{vraie}}, soit {{fausse}}.', 'Une *instruction conditionnelle* commence par if : elle exécute des lignes {{seulement si}} la condition est vraie.'],
  r: ['Les lignes exécutées si la condition est vraie sont {{décalées vers la droite}} sous if.', 'Les lignes sous else sont exécutées si la condition est {{fausse}}.', 'Pour comparer, on écrit &lt;, &gt;, &lt;=, &gt;=, {{== pour l\'égalité}} et != pour « différent de ».', 'Avec elif, on teste {{une autre condition}} quand la première est fausse.'],
  m: ['Remplacer la variable par sa valeur dans la condition.', 'Dire si la condition est vraie ou fausse.', 'Exécuter la partie qui convient, puis la suite du programme.'],
  ex: ['x = 12. Si x ≥ 10, on affiche x − 10, sinon on affiche x. Qu\'affiche le programme ?', '12 ≥ 10 : la condition est vraie.', 'On calcule 12 − 10 = 2.', 'Le programme affiche 2.']
});
{
  const P = ['if n >= 10:', '    prix = 6 * n', 'else:', '    prix = 8 * n'];
  VIS('py_si', {
    sc: () => [150, boite(110, 8, 120, 40, 'x ≥ 10 ?', 2) + ln(140, 48, 80, 84, K[3], 3) + ln(200, 48, 260, 84, K[4], 3) + tt(84, 68, 'vrai', K[3], 14) + tt(256, 68, 'faux', K[4], 14) + boite(20, 88, 130, 46, 'lignes|sous if', 3) + boite(190, 88, 130, 46, 'lignes|sous else', 4)],
    im: [92, () => boite(14, 14, 148, 62, 'moins de 10 places|8 € la place', 1, 14) + boite(178, 14, 148, 62, '10 places ou plus|6 € la place', 2, 14)],
    act: {
      t: 'Le tarif de groupe', s: 'Un théâtre vend ses places 8 €. À partir de 10 places achetées ensemble, chaque place coûte 6 €. Un programme calcule le prix.', q: 'Comment le programme choisit-il le bon tarif ?',
      av: ['Il compare le nombre de places à 10', 'Il calcule toujours les deux prix et les ajoute', 'Il choisit au hasard'],
      m: { c: 'Trouver le plus petit nombre de places payées 6 € chacune.', s: [['Nombre de places', 6, 14, 1, 7]], h: 150, d: (v: number) => code(P, v >= 10 ? 1 : 3, 10, 8, 180) + boite(206, 14, 120, 42, `n ≥ 10|${v >= 10 ? 'vrai' : 'faux'}`, v >= 10 ? 3 : 4) + boite(206, 70, 120, 42, `prix|${v >= 10 ? 6 * v : 8 * v} €`, 1), b: (v: number) => `<1:${v}> places : la condition est <${v >= 10 ? 3 : 4}:${v >= 10 ? 'vraie' : 'fausse'}>`, ok: (v: number) => v === 10, non: 'Ce n\'est pas le premier nombre de places au tarif de 6 €.', oui: 'À 10 places, la condition devient vraie : le programme utilise le tarif de 6 €.' },
      e: [st('9 places : 9 × 8 = § €', 'Combien coûtent 9 places ?', 72, 'Le nombre de places est inférieur à 10.', 9), st('10 places : 10 × 6 = § €', 'Combien coûtent 10 places ?', 60, 'Le tarif de groupe commence à 10 places.', 10), st('12 places : la ligne exécutée est §', 'Quelle ligne du programme est exécutée pour 12 places ?', ['prix = 6 &#42; n', 'prix = 8 &#42; n'], 'Regarder si 12 ≥ 10 est vrai.', 12)],
      c: 'Le programme teste une comparaison, puis exécute une seule des deux parties.'
    },
    ap: { o: ['Nombre de places', 'Prix (€)', [7, 9, 10, 12], (v: number) => (v >= 10 ? 6 * v : 8 * v), 'Que remarque-t-on entre 9 et 10 places ?', ['Le prix total baisse', 'Le prix total augmente de 8 €', 'Le prix total ne change pas']], k: 'Le programme exécute la partie « if » si la condition est {{vraie}}, sinon la partie « else ».', t: ['x vaut 7. Le programme affiche x × 2 si x est inférieur à 5, sinon x + 20. Quel nombre affiche-t-il ?', 27, '7 n\'est pas inférieur à 5.'] }
  });
}
MN('py_si',
  () => { const s = R(3, 6) * 10, t = R(2, 4) * 5, a = s - 10, b = s + 20; return [`Un parking affiche le prix selon la durée, en minutes :${py(`if duree <= ${s}:`, '    prix = 0', 'else:', `    prix = ${t}`, 'print(prix)')}`,
    N(`Une voiture reste ${a} minutes. Quel nombre le programme affiche-t-il ?`, 0, `${a} ≤ ${s} : le stationnement est gratuit.`),
    N(`Une voiture reste ${b} minutes. Quel nombre le programme affiche-t-il ?`, t, `${b} n'est pas inférieur ou égal à ${s} : le prix est ${t} €.`),
    N('Quelle est la plus longue durée gratuite, en minutes ?', s, `La condition est vraie jusqu'à ${s} compris.`)]; },
  () => { const a = R(15, 18), b = a + 6, x = a - 3, y = a + 2, z = b + 1; return [`Un thermostat commande un chauffage :${py(`if t < ${a}:`, '    print("chauffer")', `elif t <= ${b}:`, '    print("attendre")', 'else:', '    print("ventiler")')}`,
    X('Compléter ce qu\'affiche le programme.', (f) => [x, y, z].map((v) => `t = ${v} : ${f.s(v < a ? 'chauffer' : v <= b ? 'attendre' : 'ventiler', ['chauffer', 'attendre', 'ventiler'], 1)}`), br(`${x} &lt; ${a} : chauffer`, `${y} est compris entre ${a} et ${b} : attendre`, `${z} &gt; ${b} : ventiler`)),
    N('Quelle est la plus petite température entière pour laquelle le programme affiche « attendre » ?', a, `t &lt; ${a} est fausse à partir de ${a}.`),
    N('Quelle est la plus grande température entière pour laquelle il affiche « attendre » ?', b, `t ≤ ${b} est vraie jusqu'à ${b}.`)]; },
  () => { const p = R(4, 9), s = 20, n = s + R(2, 10); return [`Un imprimeur vend des affiches ${p} € l'une. Au-delà de ${s} affiches, chaque affiche supplémentaire coûte la moitié.${py(`if n <= ${s}:`, `    prix = ${p} * n`, 'else:', `    prix = ${p} * ${s} + ${nf(p / 2).replace(',', '.')} * (n - ${s})`, 'print(prix)')}`,
    N(`Calculer le prix affiché pour ${s - 5} affiches.`, p * (s - 5), `${p} × ${s - 5} = ${p * (s - 5)}`),
    N(`Calculer le prix affiché pour ${s} affiches.`, p * s, `${p} × ${s} = ${p * s}`),
    X(`Calculer le prix affiché pour ${n} affiches.`, (f) => [`affiches supplémentaires : ${n} − ${s} = ${f(n - s)}`, `prix : ${p * s} + ${nf(p / 2)} × ${f(n - s)} = ${f(p * s + (p / 2) * (n - s))}`], `${p * s} + ${nf(p / 2)} × ${n - s} = ${nf(p * s + (p / 2) * (n - s))}`)]; });

/* =============================== Créer une fonction =============================== */
NF_('py_fonc', '11112222333333', [
  () => { const a = R(2, 9), b = R(1, 9), x = R(2, 9); return Nq(`Quel nombre renvoie f(${x}) ?${py('def f(x):', `    return ${a} * x + ${b}`)}`, a * x + b, `${a} × ${x} + ${b} = ${a * x + b}`); },
  () => { const [q, g, w] = pick([['commencer la définition d\'une fonction', 'def', ['return', 'for', 'print']], ['donner le résultat d\'une fonction', 'return', ['def', 'input', 'range']]] as [string, string, string[]][]); return Qq(`Quel mot de Python sert à ${q} ?`, g, w, `Le mot ${g} sert à ${q}.`); },
  () => { const [n, p, e] = pick([['perimetre', 'c', '4 * c'], ['double', 'n', '2 * n'], ['ttc', 'ht', '1.2 * ht'], ['carre', 'x', 'x ** 2']]); return Qq(`Quel est le paramètre de cette fonction ?${py(`def ${n}(${p}):`, `    return ${e}`)}`, p, [n, 'return', 'def'], `Le paramètre est écrit entre les parenthèses : ${p}.`); },
  () => { const L = R(4, 12), l = R(2, 9); return Nq(`Quel nombre renvoie aire(${L}, ${l}) ?${py('def aire(longueur, largeur):', '    return longueur * largeur')}`, L * l, `Le premier nombre est la longueur, le second la largeur : ${L} × ${l} = ${L * l}.`); },
  () => { const x = R(2, 6), b = R(1, 9); return Nq(`Quel nombre renvoie g(${x}) ?${py('def g(x):', '    y = x ** 2', `    return y + ${b}`)}`, x * x + b, `y = ${x} × ${x} = ${x * x}, puis ${x * x} + ${b} = ${x * x + b}.`); },
  () => { const s = R(4, 9) * 10, p = R(4, 9), m = s + pick([-10, 15]); return Nq(`Quel nombre renvoie total(${m}) ?${py('def total(m):', `    if m >= ${s}:`, '        return m', '    else:', `        return m + ${p}`)}`, m >= s ? m : m + p, m >= s ? `${m} ≥ ${s} : la fonction renvoie ${m}.` : `${m} &lt; ${s} : la fonction renvoie ${m} + ${p} = ${m + p}.`); },
  () => { const a = R(2, 5), b = R(1, 9), x = R(2, 5), y = R(6, 9); return Nq(`Qu'affiche ce programme ?${py('def f(x):', `    return ${a} * x - ${b}`, `print(f(${x}) + f(${y}))`)}`, a * x - b + a * y - b, `f(${x}) = ${a * x - b} et f(${y}) = ${a * y - b}.<br>${a * x - b} + ${a * y - b} = ${a * x + a * y - 2 * b}`.replace(/= -/g, '= −')); },
  () => { const [e, g, w] = pick([['le prix après une baisse de 10 %', 'return p &#42; 0.9', ['return p &#42; 0.1', 'return p - 10', 'return p &#42; 1.1']], ['le prix après une hausse de 5 %', 'return p &#42; 1.05', ['return p &#42; 0.05', 'return p + 5', 'return p &#42; 1.5']], ['le prix TTC avec une TVA de 20 %', 'return p &#42; 1.2', ['return p &#42; 0.2', 'return p + 20', 'return p &#42; 1.02']]] as [string, string, string[]][]); return Qq(`Une fonction reçoit un prix p et doit renvoyer ${e}. Quelle ligne convient ?`, g, w, 'On multiplie le prix par le coefficient multiplicateur de l\'évolution.'); },
  () => { const u = R(2, 9), r = R(3, 9), n = R(5, 12); return Nq(`La fonction terme calcule un terme d'une suite arithmétique. Quel nombre renvoie terme(${n}) ?${py('def terme(n):', `    return ${u} + (n - 1) * ${r}`)}`, u + (n - 1) * r, `${u} + (${n} − 1) × ${r} = ${u} + ${(n - 1) * r} = ${u + (n - 1) * r}`); },
  () => { const s0 = R(1, 9), k = R(2, 6), n = R(3, 6); return Nq(`Quel nombre renvoie somme(${n}) ?${py('def somme(n):', `    s = ${s0}`, '    for i in range(n):', `        s = s + ${k}`, '    return s')}`, s0 + n * k, `La boucle ajoute ${n} fois ${k} : ${s0} + ${n} × ${k} = ${s0 + n * k}.`); },
  () => { const a = R(2, 6), b = R(2, 9), x = R(3, 9); return Nq(`Pour quelle valeur de x la fonction renvoie-t-elle ${a * x + b} ?${py('def f(x):', `    return ${a} * x + ${b}`)}`, x, `${a} × ${x} + ${b} = ${a * x + b}`); },
  () => { const c = R(3, 9); return Qq(`Le programme affiche None au lieu de ${c * c}. Quelle est l'erreur ?${py('def carre(c):', '    r = c ** 2', `print(carre(${c}))`)}`, 'Il manque la ligne return r', ['Il manque une boucle', 'Le paramètre doit s\'appeler x', 'Il faut écrire def deux fois'], 'Sans return, la fonction ne renvoie aucun résultat.'); },
  () => { const t = R(2, 5), k = R(10, 30); return Mq(`Compléter les résultats.${py('def cout(n):', `    return ${k} + ${t} * n`)}`, (f: any) => row(`cout(0) = ${f(k)}`, `cout(10) = ${f(k + 10 * t)}`, `cout(25) = ${f(k + 25 * t)}`), `On remplace n par 0, par 10, puis par 25 dans ${k} + ${t} × n.`); },
  () => Oq('Remettre dans l\'ordre les lignes de la fonction qui renvoie la moyenne de deux notes.', ['def moyenne(a, b):', '→ s = a + b', '→ m = s / 2', '→ return m'], 'On définit la fonction, on calcule la somme, on divise par 2, puis on renvoie le résultat. La flèche → montre une ligne décalée.')
]);
NN('py_fonc', {
  p: () => { const a = R(2, 6), b = R(3, 12), x = R(4, 9); return [`Quel nombre renvoie prix(${x}) ?${py('def prix(n):', `    return ${a} * n + ${b}`)}`, [
    s_('La fonction s\'appelle §', 'Quel est le nom de la fonction ?', ['prix', 'n', 'return'], 'Le nom est écrit après def.'),
    s_('Le paramètre n prend la valeur §', 'Quelle valeur donne-t-on à n ?', x, 'Lire le nombre écrit entre les parenthèses de l\'appel.'),
    s_(`prix(${x}) = ${a} × [[${x}]] + ${b} = §`, 'Quel est le résultat ?', a * x + b, 'Remplacer n par sa valeur dans la ligne return.')]]; },
  v: ['Une fonction peut être utilisée plusieurs fois.', 'Le mot return donne le résultat de la fonction.', 'Le paramètre est écrit entre les parenthèses.'],
  f: [['Une fonction s\'exécute dès qu\'elle est définie.', 'Elle s\'exécute quand on l\'appelle par son nom.'], ['Une fonction a toujours un seul paramètre.', 'Elle peut en avoir aucun, un seul ou plusieurs.'], ['return affiche le résultat à l\'écran.', 'return renvoie le résultat ; c\'est print qui affiche.']],
  r: [['def', 'définir la fonction'], ['return', 'renvoyer le résultat'], ['paramètre', 'valeur donnée à la fonction'], ['appel', 'utilisation de la fonction']],
  o: ['Lire le nom et les paramètres de la fonction', 'Remplacer chaque paramètre par sa valeur', 'Faire les calculs ligne par ligne', 'Lire la valeur renvoyée par return']
});
D_('py_fonc', {
  l: 'La fonction reçoit une valeur et renvoie un résultat.',
  d: ['Une *fonction* Python est un morceau de programme qui porte {{un nom}} et que l\'on peut réutiliser.', 'Un *paramètre* est une variable qui reçoit {{la valeur donnée}} entre les parenthèses.', 'Un *appel* de fonction est l\'utilisation de la fonction avec {{une valeur précise}}, comme prix(5).'],
  r: ['La définition commence par {{def}} et se termine par deux-points.', 'Le mot {{return}} donne le résultat de la fonction.', 'Comme en mathématiques, à chaque valeur du paramètre correspond {{un seul résultat}}.'],
  m: ['Repérer la valeur donnée à chaque paramètre.', 'Remplacer le paramètre par cette valeur dans la fonction.', 'Calculer la valeur renvoyée par return.'],
  ex: ['La fonction prix(n) renvoie 4 × n + 15. Calculer prix(6).', 'Le paramètre n vaut 6.', '4 × 6 + 15 = 24 + 15', 'prix(6) = 39']
});
VIS('py_fonc', {
  sc: () => [120, boite(10, 34, 76, 46, 'valeur|6', 1) + ln(88, 57, 112, 57, K[0], 3) + boite(116, 20, 116, 74, 'fonction prix|4 × n + 15', 2, 14) + ln(234, 57, 258, 57, K[0], 3) + boite(262, 34, 70, 46, 'résultat|39', 3, 14)],
  im: [96, () => boite(14, 16, 146, 62, 'prise en charge|3 €', 1, 15) + tt(172, 54, '+', K[0], 22) + boite(186, 16, 140, 62, 'chaque km|2 €', 2, 15)],
  act: {
    t: 'Le prix de la course', s: 'Un taxi demande 3 € de prise en charge, puis 2 € par kilomètre. Une application donne le prix de chaque course. Elle refait le même calcul des centaines de fois par jour, avec des distances différentes.', q: 'Comment éviter de réécrire le calcul pour chaque course ?',
    av: ['Donner un nom au calcul et l\'utiliser avec chaque distance', 'Écrire un programme différent par course', 'Calculer seulement la première course'],
    m: { c: 'Régler la distance pour que le calcul « prix » donne 17.', s: [['Distance (km)', 1, 10, 1, 2]], h: 112, d: (v: number) => code(['def prix(d):', '    return 2 * d + 3'], 1, 10, 8, 190) + boite(214, 10, 112, 40, `d = ${v}`, 1) + boite(214, 62, 112, 40, `prix(${v})|${2 * v + 3}`, 3, 14), b: (v: number) => `Pour <1:${v} km>, le calcul donne <3:${2 * v + 3} €>`, ok: (v: number) => v === 7, non: 'Le résultat n\'est pas 17.', oui: 'Pour 7 km, 2 × 7 + 3 = 17.' },
    e: [st('prix(4) = 2 × [[4]] + 3 = §', 'Quel est le prix pour 4 km ?', 11, 'Remplacer d par 4.', 4), st('prix(10) = 2 × [[10]] + 3 = §', 'Quel est le prix pour 10 km ?', 23, 'Remplacer d par 10.', 10), st('Le nombre écrit entre parenthèses est §', 'Que représente le nombre écrit entre les parenthèses ?', ['la distance', 'le prix', 'la prise en charge'], 'Regarder ce qui change dans la figure.', 5)],
    c: 'On donne un nom au calcul. Il suffit ensuite de donner la distance pour obtenir le prix.'
  },
  ap: { o: ['Distance (km)', 'Prix (€)', [1, 3, 5, 8], (v: number) => 2 * v + 3, 'De combien le prix augmente-t-il pour 1 km de plus ?', ['de 2 €', 'de 3 €', 'de 5 €']], k: 'Une fonction reçoit {{une valeur}} et renvoie {{un résultat}}.', t: ['Une fonction f(x) renvoie 5 × x − 4. Calculer f(6).', 26, 'Remplacer x par 6.'] }
});
MN('py_fonc',
  () => { const a = R(3, 9), b = R(10, 30); return [`Une fonction calcule le prix de la location d'un vélo :${py('def location(h):', `    return ${b} + ${a} * h`)}`,
    C('Que représente h ?', 'la durée de la location', ['le prix de la location', 'le nom de la fonction', 'le prix d\'une heure'], 'Le paramètre h est le nombre d\'heures.'),
    N('Calculer location(2).', b + 2 * a, `${b} + ${a} × 2 = ${b + 2 * a}`),
    N('Calculer location(5).', b + 5 * a, `${b} + ${a} × 5 = ${b + 5 * a}`)]; },
  () => { const L = R(5, 12), l = R(3, 8), h = R(2, 5); return [`Une fonction calcule le volume d'un pavé droit, en mètres cubes :${py('def volume(a, b, h):', '    s = a * b', '    return s * h')}`,
    N('Combien la fonction a-t-elle de paramètres ?', 3, 'Les paramètres sont a, b et h.'),
    X(`Calculer volume(${L}, ${l}, ${h}).`, (f) => [`s = ${L} × ${l} = ${f(L * l)}`, `résultat : ${f(L * l)} × ${h} = ${f(L * l * h)}`], `${L} × ${l} × ${h} = ${L * l * h}`),
    N(`Pour a = ${L} et b = ${l}, quelle hauteur donne le résultat ${L * l * (h + 1)} ?`, h + 1, `{${L * l * (h + 1)}|${L * l}} = ${h + 1}`)]; },
  () => { const s = R(4, 8) * 50, c = s - 50, d = s + 100; return [`Une fonction calcule le salaire d'un vendeur selon ses ventes, en euros :${py('def salaire(v):', `    if v <= ${s}:`, '        return 1400', '    else:', `        return 1400 + 0.1 * (v - ${s})`)}`,
    N(`Calculer salaire(${c}).`, 1400, `${c} ≤ ${s} : le salaire reste égal à 1 400 €.`),
    N(`Calculer salaire(${d}).`, 1410, `${d} − ${s} = 100, et 0,1 × 100 = 10.<br>1 400 + 10 = 1 410`),
    N('Quel montant de ventes donne un salaire de 1 450 € ?', s + 500, `Il faut 50 € de prime, donc 500 € de ventes au-delà de ${s} €.<br>${s} + 500 = ${s + 500}`)]; });

/* =============================== Chercher un seuil =============================== */
const puiss = (u: number, q: number, n: number) => u * q ** (n - 1);
NF_('py_seuil', '1111222223333', [
  () => { const a = R(5, 15), k = R(4, 9), t = R(2, 4), m = a + k * t - R(0, k - 1); return Nq(`Qu'affiche ce programme ?${py(`x = ${a}`, `while x < ${m}:`, `    x = x + ${k}`, 'print(x)')}`, a + k * t, `x prend les valeurs ${Array.from({ length: t + 1 }, (_, i) => a + k * i).join(' ; ')}. La boucle s'arrête quand x n'est plus inférieur à ${m}.`); },
  () => { const a = R(2, 5), t = R(2, 4), m = a * 2 ** t - R(0, a * 2 ** (t - 1) - 1); return Nq(`Qu'affiche ce programme ?${py(`x = ${a}`, `while x < ${m}:`, '    x = x * 2', 'print(x)')}`, a * 2 ** t, `x prend les valeurs ${Array.from({ length: t + 1 }, (_, i) => a * 2 ** i).join(' ; ')}.`); },
  () => Qq('Quel mot de Python répète des lignes tant qu\'une condition est vraie ?', 'while', ['for', 'if', 'def'], '« while » veut dire « tant que ».'),
  () => { const s = R(5, 20) * 10; return Qq(`On veut répéter un calcul jusqu'à ce que u atteigne ou dépasse ${s}. Quelle ligne convient ?`, `while u &lt; ${s}:`, [`while u &gt;= ${s}:`, `while u == ${s}:`, `if u &lt; ${s}:`], `On continue tant que ${s} n'est pas atteint, donc tant que u est inférieur à ${s}.`); },
  () => { const u = R(10, 30), r = R(6, 12), t = R(3, 5), s = u + r * t - R(0, r - 1); return Nq(`Qu'affiche ce programme ?${py(`u = ${u}`, 'n = 1', `while u < ${s}:`, `    u = u + ${r}`, '    n = n + 1', 'print(n)')}`, t + 1, `u prend les valeurs ${Array.from({ length: t + 1 }, (_, i) => u + r * i).join(' ; ')}. Le programme affiche ${t + 1}.`); },
  () => { const u = R(2, 6), q = pick([2, 3]), t = R(2, 4), s = puiss(u, q, t + 1) - R(0, 3); return Nq(`Ce programme cherche le premier rang n pour lequel u atteint ou dépasse ${s}. Qu'affiche-t-il ?${py(`u = ${u}`, 'n = 1', `while u < ${s}:`, `    u = u * ${q}`, '    n = n + 1', 'print(n)')}`, t + 1, `u prend les valeurs ${Array.from({ length: t + 1 }, (_, i) => puiss(u, q, i + 1)).join(' ; ')}. Le programme affiche ${t + 1}.`); },
  () => { const c = R(4, 9) * 100, k = R(5, 12) * 10, t = R(2, 4); return Mq(`Compléter le suivi du programme.${py(`c = ${c}`, `while c > ${c - k * t}:`, `    c = c - ${k}`)}`, (f: any) => row(...Array.from({ length: t }, (_, i) => `après le tour ${i + 1} : c = ${f(c - k * (i + 1))}`)), `On enlève ${k} à chaque tour. La boucle s'arrête quand c n'est plus supérieur à ${c - k * t}.`); },
  () => { const k = R(3, 9), t = R(3, 6), a = R(1, 9); return Nq(`Combien de tours la boucle fait-elle ?${py(`x = ${a}`, `while x < ${a + k * t}:`, `    x = x + ${k}`)}`, t, `x augmente de ${k} à chaque tour. ${a} + ${t} × ${k} = ${a + k * t} : la condition devient fausse après ${t} tours.`); },
  () => { const t = pick([2, 3, 4, 5]), c = R(5, 20) * 100; return Qq(`Un capital de ${nf(c)} € augmente de ${t} % par an. Quelle ligne calcule le capital de l'année suivante ?`, `c = c &#42; 1.0${t}`, [`c = c + ${t}`, `c = c &#42; 0.0${t}`, `c = c &#42; 1.${t}`], `Augmenter de ${t} % revient à multiplier par 1,0${t}.`); },
  () => { const c = 1000, t = 10; const s = pick([1050, 1200, 1300]); let v = c, n = 0; const L = [c]; while (v < s) { v = rnd(v * 1.1, 2); n++; L.push(v); } return Nq(`Un club a ${nf(c)} abonnés. Ce nombre augmente de ${t} % par an. Ce programme compte les années nécessaires pour atteindre ${nf(s)} abonnés. Quel nombre affiche-t-il ?${py('c = 1000', 'n = 0', `while c < ${s}:`, '    c = c * 1.1', '    n = n + 1', 'print(n)')}`, n, `Le nombre d'abonnés prend les valeurs ${L.map((z) => nf(z)).join(' ; ')}. Le programme affiche ${n}.`); },
  () => { const a = R(2, 9); return Qq(`Ce programme ne s'arrête jamais. Pourquoi ?${py(`x = ${a}`, 'while x < 50:', `    print(x)`)}`, 'x ne change pas : la condition reste toujours vraie', ['50 est un nombre trop grand', 'Il manque « else »', 'print est interdit dans une boucle'], 'Il faut modifier x dans la boucle, par exemple avec x = x + 1.'); },
  () => { const p = R(4, 9) * 100, s = p / 2; let v = p, n = 0; while (v > s) { v = v * 0.8; n++; } return Nq(`Une machine perd 20 % de sa valeur chaque année. Elle vaut ${nf(p)} €. Quel nombre ce programme affiche-t-il ?${py(`v = ${p}`, 'n = 0', `while v > ${s}:`, '    v = v * 0.8', '    n = n + 1', 'print(n)')}`, n, `On multiplie par 0,8 à chaque tour : ${[1, 2, 3, 4].map((i) => nf(rnd(p * 0.8 ** i, 2))).join(' ; ')}. La valeur passe sous ${nf(s)} au tour ${n}.`); },
  () => Oq('Remettre dans l\'ordre les lignes du programme qui cherche le premier rang pour lequel u dépasse 500.', ['u = 20 et n = 1', 'while u &lt;= 500:', '→ u = u &#42; 2', '→ n = n + 1', 'print(n)'], 'On donne les valeurs de départ, on répète le calcul tant que 500 n\'est pas dépassé, puis on affiche le rang.')
]);
NN('py_seuil', {
  p: () => { const u = R(2, 5) * 10, s = u * 2 ** 2 + R(1, u); return [`Ce programme cherche le premier rang pour lequel u atteint ou dépasse ${s}. Qu'affiche-t-il ?${py(`u = ${u}`, 'n = 1', `while u < ${s}:`, '    u = u * 2', '    n = n + 1', 'print(n)')}`, [
    s_(`tour 1 : u = [[${u}]] × 2 = § et n = 2`, 'Que vaut u après le premier tour ?', u * 2, 'Multiplier la valeur de départ par 2.'),
    s_(`tour 2 : u = [[${u * 2}]] × 2 = § et n = 3`, 'Que vaut u après le deuxième tour ?', u * 4, 'Repartir de la nouvelle valeur.'),
    s_(`[[${u * 4}]] &lt; ${s} : la boucle §`, 'Que fait la boucle ?', ['continue', 's\'arrête'], 'La boucle continue tant que la condition est vraie.'),
    s_(`tour 3 : u = ${u * 8} et n = §`, 'Quel rang le programme affiche-t-il ?', 4, 'Le rang augmente de 1 à chaque tour.')]]; },
  v: ['« while » veut dire « tant que ».', 'La variable de la condition doit changer dans la boucle.', 'Avec « while », on n\'a pas besoin de connaître le nombre de tours.'],
  f: [['Une boucle while s\'arrête quand sa condition devient vraie.', 'Elle s\'arrête quand sa condition devient fausse.'], ['while et for s\'utilisent toujours de la même façon.', 'for répète un nombre de fois connu, while tant qu\'une condition est vraie.'], ['Pour chercher quand u dépasse 100, on écrit while u &gt; 100.', 'On écrit while u &lt;= 100 : on continue tant que 100 n\'est pas dépassé.']],
  r: [['while', 'tant que'], ['n = n + 1', 'compter un tour de plus'], ['condition fausse', 'fin de la boucle'], ['seuil', 'valeur à atteindre']],
  o: ['Donner les valeurs de départ', 'Écrire la condition : le seuil n\'est pas encore atteint', 'Calculer la valeur suivante et augmenter le rang', 'Afficher le rang après la boucle']
});
D_('py_seuil', {
  l: 'On double la valeur tant que le seuil de 100 n\'est pas atteint.',
  d: ['Un *seuil* est {{une valeur à atteindre}} ou à dépasser.', 'Une *boucle « while »* répète des lignes {{tant qu\'une condition}} est vraie.', 'Un *compteur* est une variable qui augmente de 1 {{à chaque tour}} : il donne le rang ou le nombre de tours.'],
  r: ['Pour chercher quand u atteint 100, on répète le calcul {{tant que u est inférieur à 100}}.', 'La variable de la condition {{doit changer}} dans la boucle, sinon le programme ne s\'arrête jamais.', 'On utilise for quand le nombre de tours est {{connu}}, while quand il est à chercher.'],
  m: ['Ranger les valeurs de départ dans u et n.', 'Écrire la condition : le seuil n\'est pas encore atteint.', 'Dans la boucle, calculer la valeur suivante et ajouter 1 à n.', 'Après la boucle, afficher n.'],
  ex: ['u = 15 et n = 1. Tant que u &lt; 100, on double u et on ajoute 1 à n. Quel rang obtient-on ?', 'Rang 2 : 30 ; rang 3 : 60 ; rang 4 : 120', '120 n\'est plus inférieur à 100 : la boucle s\'arrête.', 'Le premier rang qui convient est 4.']
});
{
  const val = (v: number) => 20 * 2 ** v;
  const bar = (v: number) => Array.from({ length: v + 1 }, (_, k) => rc(20 + k * 52, 190 - Math.min(150, val(k) * 0.3), 40, Math.min(150, val(k) * 0.3), K[val(k) >= 300 ? 3 : 1], 1, 3) + tt(40 + k * 52, 184 - Math.min(150, val(k) * 0.3), val(k), K[0], 13)).join('') + ln(12, 100, 330, 100, K[4], 2.5, '6 5') + tt(326, 94, 'seuil 300', K[4], 13, 1, 'end') + ln(12, 190, 330, 190, K[0], 2);
  VIS('py_seuil', {
    sc: () => [150, code(['u = 20', 'n = 1', 'while u < 100:', '    u = u * 2', '    n = n + 1'], 2, 10, 8, 180) + boite(206, 14, 120, 52, '20 ; 40 ; 80|160', 1, 14) + boite(206, 82, 120, 52, 'premier rang|n = 4', 3, 14)],
    im: [96, () => boite(14, 16, 130, 62, 'jour 1|20 vues', 1) + tt(170, 54, '→', K[0], 24) + boite(196, 16, 130, 62, 'chaque jour|× 2', 2)],
    act: {
      t: 'La vidéo qui double', s: 'Une vidéo de bricolage a 20 vues le premier jour. Son nombre de vues double chaque jour. On cherche le premier jour où elle atteint au moins 300 vues.', q: 'Comment faire chercher ce jour par un programme ?',
      av: ['Répéter le calcul tant que 300 n\'est pas atteint, en comptant les jours', 'Diviser 300 par 20', 'Répéter le calcul 300 fois'],
      m: { c: 'Trouver le nombre de doublements nécessaires pour atteindre 300 vues.', s: [['Nombre de doublements', 0, 5, 1, 1]], h: 200, d: bar, b: (v: number) => `Après <2:${v}> doublement${v > 1 ? 's' : ''} : <1:${val(v)} vues>`, ok: (v: number) => v === 4, non: 'Ce n\'est pas le premier moment où le nombre de vues atteint 300.', oui: 'Après 4 doublements, la vidéo a 320 vues : le seuil est atteint.' },
      e: [st('jour 2 : [[20]] × 2 = § vues', 'Combien la vidéo a-t-elle de vues le jour 2 ?', 40, 'Doubler le nombre de vues du jour 1.', 1), st('jour 4 : § vues', 'Combien la vidéo a-t-elle de vues le jour 4 ?', 160, 'Doubler encore deux fois.', 3), st('le seuil est atteint le jour §', 'Quel jour le seuil de 300 vues est-il atteint ?', 5, 'Le jour 1 correspond à 0 doublement.', 4)],
      c: 'On répète le calcul tant que le seuil n\'est pas atteint. Un compteur garde le numéro du jour.'
    },
    ap: { o: ['Nombre de doublements', 'Nombre de vues', [0, 1, 2, 4], val, 'Que fait-on pour passer d\'une valeur à la suivante ?', ['On multiplie par 2', 'On ajoute 20', 'On multiplie par 20']], k: 'On répète le calcul {{tant que}} le seuil n\'est pas atteint.', t: ['u vaut 5. On multiplie u par 3 tant que u est inférieur à 100. Quelle est la dernière valeur de u ?', 135, 'Écrire les valeurs : 5 ; 15 ; 45 ; …'] }
  });
}
MN('py_seuil',
  () => { const u = R(2, 6) * 5, r = R(6, 12), t = 4, s = u + r * t - R(0, 4); return [`Une personne court ${u} minutes le premier jour, puis ajoute ${r} minutes chaque jour. Ce programme cherche le premier jour où elle court au moins ${s} minutes.${py(`u = ${u}`, 'n = 1', `while u < ${s}:`, `    u = u + ${r}`, '    n = n + 1', 'print(n)')}`,
    N('Calculer la durée du deuxième jour.', u + r, `${u} + ${r} = ${u + r}`),
    X('Calculer les durées suivantes.', (f) => [`jour 3 : ${f(u + 2 * r)} min`, `jour 4 : ${f(u + 3 * r)} min`, `jour 5 : ${f(u + 4 * r)} min`], [2, 3, 4].map((i) => `${u + (i - 1) * r} + ${r} = ${u + i * r}`).join('<br>')),
    N('Quel nombre le programme affiche-t-il ?', t + 1, `${u + 3 * r} &lt; ${s} et ${u + 4 * r} ≥ ${s} : le premier jour qui convient est le jour 5.`)]; },
  () => { const u = R(2, 5) * 100; return [`Une population de ${u} poissons augmente de 50 % par an. Le programme cherche quand elle dépasse ${nf(u * 3)}.${py(`p = ${u}`, 'n = 0', `while p <= ${u * 3}:`, '    p = p * 1.5', '    n = n + 1', 'print(n)')}`,
    C('Pourquoi multiplie-t-on par 1,5 ?', 'Augmenter de 50 % revient à multiplier par 1,5', ['Il y a 1,5 poisson en plus', 'La population double presque', '50 + 100 = 1,5'], '1 + {50|100} = 1,5'),
    X('Calculer les premières valeurs.', (f) => [`après 1 an : ${f(u * 1.5)}`, `après 2 ans : ${f(u * 2.25)}`], `${u} × 1,5 = ${nf(u * 1.5)}<br>${nf(u * 1.5)} × 1,5 = ${nf(u * 2.25)}`),
    N('Quel nombre le programme affiche-t-il ?', 3, `Après 3 ans : ${nf(u * 2.25)} × 1,5 = ${nf(u * 3.375)}, qui dépasse ${nf(u * 3)}.`)]; },
  () => { const v = R(2, 6) * 1000; return [`Un véhicule de ${nf(v)} € perd 20 % de sa valeur chaque année. On veut savoir quand sa valeur passe sous la moitié du prix de départ.${py(`v = ${v}`, 'n = 0', `while v >= ${v / 2}:`, '    v = v * 0.8', '    n = n + 1', 'print(n)')}`,
    N('Par quel nombre multiplie-t-on la valeur chaque année ?', 0.8, '1 − {20|100} = 0,8'),
    X('Calculer la valeur après chaque année.', (f) => [`après 1 an : ${f(v * 0.8)} €`, `après 2 ans : ${f(rnd(v * 0.64, 2))} €`, `après 3 ans : ${f(rnd(v * 0.512, 2))} €`], `On multiplie chaque fois par 0,8.`),
    N('Quel nombre le programme affiche-t-il ?', 4, `Après 3 ans, la valeur est encore supérieure à ${nf(v / 2)} €. Après 4 ans, elle vaut ${nf(rnd(v * 0.4096, 2))} €.`)]; });

/* =============================== Ajuster et prévoir avec le tableur =============================== */
/** série presque alignée : y = a x + b + petit écart, avec n valeurs */
const serieAff = (n = 5) => {
  const a = pick([2, 3, 4, 5, 1.5, 2.5]), b = R(5, 30), p = pick([1, 2, 5, 10]), x0 = pick([1, 2, 5]);
  const X_ = Array.from({ length: n }, (_, i) => x0 + i * p);
  const e = shuffle([-1, 1, 0, 1, -1, 0, 1, -1]).slice(0, n);
  const Y_ = X_.map((x, i) => rnd(a * x + b + e[i] * Math.max(0.5, rnd(a * p * 0.1, 1)), 1));
  const mx = X_.reduce((s, v) => s + v, 0) / n, my = Y_.reduce((s, v) => s + v, 0) / n;
  const sxy = X_.reduce((s, v, i) => s + (v - mx) * (Y_[i] - my), 0), sxx = X_.reduce((s, v) => s + (v - mx) ** 2, 0), syy = Y_.reduce((s, v) => s + (v - my) ** 2, 0);
  const m = sxy / sxx, r = sxy / Math.sqrt(sxx * syy);
  return { X: X_, Y: Y_, n, mx: rnd(mx, 4), my: rnd(my, 4), a: rnd(m, 2), b: rnd(my - m * mx, 2), m, c: my - m * mx, r2: r * r };
};
const CTX_TAB = () => pick([
  ['le nombre de semaines', 'le nombre d\'abonnés', 'Semaine', 'Abonnés'], ['la durée de chauffe, en minutes', 'la température, en °C', 'Durée', 'Température'],
  ['la surface, en m²', 'la durée du nettoyage, en minutes', 'Surface', 'Durée'], ['le nombre d\'années', 'le prix d\'un abonnement, en euros', 'Année', 'Prix']]);
const tabl = (S: ReturnType<typeof serieAff>, c: string[]) => `<div class="tw"><table class="qt"><tr><th>${c[2]}</th>${S.X.map((v) => `<td>${nf(v)}</td>`).join('')}</tr><tr><th>${c[3]}</th>${S.Y.map((v) => `<td>${nf(v)}</td>`).join('')}</tr></table></div>`;
const feu = (S: ReturnType<typeof serieAff>, c: string[]) => [[c[2], c[3]], ...S.X.map((v, i) => [v, S.Y[i]])];
const pl = (S: ReturnType<typeof serieAff>, l: string) => `${l}2:${l}${S.n + 1}`;
NF_('tab_ajust', '11112222233333', [
  () => { const [q, g, w] = pick([['la pente de la droite d\'ajustement', 'PENTE', ['MOYENNE', 'ORDONNEE.ORIGINE', 'SOMME']], ['l\'ordonnée à l\'origine de la droite d\'ajustement', 'ORDONNEE.ORIGINE', ['PENTE', 'MAX', 'COEFFICIENT.CORRELATION']], ['les coordonnées du point moyen', 'MOYENNE', ['PENTE', 'SOMME', 'NB']], ['le coefficient de corrélation', 'COEFFICIENT.CORRELATION', ['PENTE', 'MOYENNE', 'PREVISION.LINEAIRE']]] as [string, string, string[]][]); return Qq(`Quelle fonction du tableur calcule ${q} ?`, g, w, `La fonction ${g} calcule ${q}.`); },
  () => { const S = serieAff(), c = CTX_TAB(); return Mq(`Calculer les coordonnées du point moyen G avec le tableur. Arrondir au dixième si besoin.`, (f: any) => row(`moyenne de la colonne A : ${f(rnd(S.mx, 1))}`, `moyenne de la colonne B : ${f(rnd(S.my, 1))}`), `=MOYENNE(${pl(S, 'A')}) et =MOYENNE(${pl(S, 'B')})`, { feuille: feu(S, c) }); },
  () => { const n = R(6, 12); return Qq(`Les valeurs de _x sont dans la plage A2:A${n} et celles de _y dans la plage B2:B${n}. Quelle formule calcule la pente ?`, `=PENTE(B2:B${n};A2:A${n})`, [`=PENTE(A2:A${n};B2:B${n})`, `=PENTE(A2;B${n})`, `=MOYENNE(B2:B${n};A2:A${n})`], 'Dans le tableur, on donne d\'abord les valeurs de _y, puis celles de _x.'); },
  () => { const a = pick([1.5, 2.4, 3.2, 0.8]), b = R(5, 40), x = R(6, 20); return Nq(`Le tableur affiche l'équation _y = ${nf(a)}_x + ${b}. Calculer la valeur de _y pour _x = ${x}.`, rnd(a * x + b, 2), `${nf(a)} × ${x} + ${b} = ${nf(rnd(a * x + b, 2))}`); },
  () => { const S = serieAff(), c = CTX_TAB(); return Mq('Déterminer la droite d\'ajustement avec le tableur. Arrondir au centième.', (f: any) => row(`pente : ${f(S.a)}`, `ordonnée à l'origine : ${f(S.b)}`), `=PENTE(${pl(S, 'B')};${pl(S, 'A')}) ≈ ${nf(S.a)}<br>=ORDONNEE.ORIGINE(${pl(S, 'B')};${pl(S, 'A')}) ≈ ${nf(S.b)}`, { feuille: feu(S, c) }); },
  () => { const S = serieAff(), c = CTX_TAB(); return Nq('Calculer le coefficient de détermination R^{2} avec le tableur. Arrondir au millième.', rnd(S.r2, 3), `=COEFFICIENT.CORRELATION(${pl(S, 'A')};${pl(S, 'B')})^2 ≈ ${nf(rnd(S.r2, 3))}`, { round: 3, feuille: feu(S, c) }); },
  () => { const [v, g] = pick([[0.992, 'très fiable : les points sont presque alignés'], [0.21, 'peu fiable : les points sont très dispersés'], [0.975, 'très fiable : les points sont presque alignés'], [0.34, 'peu fiable : les points sont très dispersés']] as [number, string][]); return Qq(`Le tableur donne R^{2} = ${nf(v)}. Que peut-on dire de l'ajustement affine ?`, g, ['très fiable : les points sont presque alignés', 'peu fiable : les points sont très dispersés', 'impossible : R^{2} doit dépasser 1', 'la droite est horizontale'].filter((z) => z !== g), 'Plus R^{2} est proche de 1, plus les points sont proches de la droite.'); },
  () => { const S = serieAff(), c = CTX_TAB(), x = S.X[S.n - 1] + 2 * (S.X[1] - S.X[0]), y = rnd(S.m * x + S.c, 1); return Nq(`La colonne A contient ${c[0]} et la colonne B contient ${c[1]}. Prévoir la valeur pour ${nf(x)} avec le tableur. Arrondir au dixième.`, y, `=PREVISION.LINEAIRE(${nf(x)};${pl(S, 'B')};${pl(S, 'A')}) ≈ ${nf(y)}`, { round: 1, feuille: feu(S, c) }); },
  () => Aq('Relier chaque fonction du tableur à son rôle.', [['MOYENNE', 'point moyen'], ['PENTE', 'coefficient directeur'], ['ORDONNEE.ORIGINE', 'valeur de _y pour _x = 0'], ['PREVISION.LINEAIRE', 'estimation pour une nouvelle valeur']], 'Ces quatre fonctions suffisent pour étudier un ajustement affine.'),
  () => { const a = pick([2, 2.5, 4, 5]), b = R(2, 9) * 5, x = R(8, 20), y = a * x + b; return Nq(`Le tableur affiche l'équation _y = ${nf(a)}_x + ${b}. Pour quelle valeur de _x la droite donne-t-elle _y = ${nf(y)} ?`, x, `${nf(a)}_x = ${nf(y)} − ${b} = ${nf(y - b)}<br>_x = {${nf(y - b)}|${nf(a)}} = ${x}`); },
  () => { const m = R(4, 9), M = m + R(8, 12), x = pick([m + 3, M + 10]); const o = x <= M; return Qq(`Les valeurs de _x de la série vont de ${m} à ${M}. On estime _y pour _x = ${x}. Comment s'appelle ce calcul ?`, o ? 'une interpolation, car la valeur est dans l\'intervalle étudié' : 'une extrapolation, car la valeur est hors de l\'intervalle étudié', [o ? 'une extrapolation, car la valeur est hors de l\'intervalle étudié' : 'une interpolation, car la valeur est dans l\'intervalle étudié', 'une corrélation, car R^{2} est calculé', 'une moyenne, car on utilise G'], `${x} ${o ? 'est' : 'n\'est pas'} compris entre ${m} et ${M}. ${o ? 'L\'estimation est plutôt fiable.' : 'L\'estimation est moins fiable.'}`); },
  () => { const S = serieAff(6), c = CTX_TAB(); return Mq('Étudier la série avec le tableur. Arrondir au centième.', (f: any) => row(`abscisse de G : ${f(rnd(S.mx, 2))}`, `pente : ${f(S.a)}`, `ordonnée à l'origine : ${f(S.b)}`), `=MOYENNE(${pl(S, 'A')}) = ${nf(rnd(S.mx, 2))}<br>=PENTE(${pl(S, 'B')};${pl(S, 'A')}) ≈ ${nf(S.a)}<br>=ORDONNEE.ORIGINE(${pl(S, 'B')};${pl(S, 'A')}) ≈ ${nf(S.b)}`, { feuille: feu(S, c) }); },
  () => { const n = R(6, 12); return Qq(`Un élève a écrit =PENTE(A2:A${n};B2:B${n}), avec _x dans la colonne A et _y dans la colonne B. Quelle est l'erreur ?`, 'Les deux plages sont inversées', ['Il faut écrire MOYENNE', 'Il manque le signe = au début', 'Il faut des virgules entre les plages'], `Les valeurs de _y viennent d'abord : =PENTE(B2:B${n};A2:A${n}).`); },
  () => { const a = pick([1.2, 2.4, 3.5]), b = R(10, 40), x = R(3, 9), y = rnd(a * x + b + pick([-2, 2, 3]), 1); return Mq(`La droite d'ajustement a pour équation _y = ${nf(a)}_x + ${b}. La série contient le point (${x} ; ${nf(y)}). Comparer la valeur mesurée et la valeur donnée par la droite.`, (f: any) => row(`valeur donnée par la droite : ${f(rnd(a * x + b, 1))}`, `écart avec la mesure : ${f(rnd(Math.abs(y - a * x - b), 1))}`), `${nf(a)} × ${x} + ${b} = ${nf(rnd(a * x + b, 1))}<br>Écart : ${nf(rnd(Math.abs(y - a * x - b), 1))}`); }
]);
NN('tab_ajust', {
  p: () => { const a = pick([1.5, 2, 2.5, 3]), b = R(5, 20), x = R(8, 15); return [`Le tableur donne PENTE = ${nf(a)}, ORDONNEE.ORIGINE = ${b} et R^{2} = 0,98. Estimer _y pour _x = ${x}.`, [
    s_(`équation : _y = §_x + ${b}`, 'Quel nombre multiplie _x ?', a, 'La pente est le coefficient directeur de la droite.'),
    s_('R^{2} = 0,98 : les points sont §', 'Que peut-on dire des points ?', ['presque alignés', 'très dispersés'], 'Comparer R^{2} à 1.'),
    s_(`_y = ${nf(a)} × [[${x}]] + ${b} = §`, 'Quelle est l\'estimation ?', rnd(a * x + b, 2), 'Remplacer _x par sa valeur dans l\'équation.')]]; },
  v: ['La fonction PENTE donne le coefficient directeur de la droite d\'ajustement.', 'Plus R^{2} est proche de 1, plus les points sont alignés.', 'La droite d\'ajustement passe par le point moyen G.'],
  f: [['R^{2} peut être égal à 2.', 'R^{2} est toujours compris entre 0 et 1.'], ['Dans =PENTE(… ; …), on donne d\'abord les valeurs de _x.', 'On donne d\'abord les valeurs de _y, puis celles de _x.'], ['Une estimation loin des données est toujours fiable.', 'Plus on s\'éloigne des données, moins l\'estimation est fiable.']],
  r: [['PENTE', 'coefficient directeur'], ['ORDONNEE.ORIGINE', 'valeur pour _x = 0'], ['R^{2}', 'qualité de l\'ajustement'], ['MOYENNE', 'point moyen']],
  o: ['Saisir les deux séries dans deux colonnes', 'Afficher le nuage de points', 'Calculer la pente, l\'ordonnée à l\'origine et R^{2}', 'Utiliser l\'équation pour estimer une valeur']
});
D_('tab_ajust', {
  l: 'La droite passe au plus près des points et par le point moyen G.',
  d: ['La *courbe de tendance affine* est la droite que le tableur place {{au plus près des points}} du nuage.', 'Le *coefficient de détermination*, noté R^{2}, est un nombre compris entre {{0 et 1}} : il mesure la qualité de l\'ajustement.', 'Une *interpolation* est une estimation {{dans l\'intervalle}} des données. Une *extrapolation* est une estimation {{en dehors}} de cet intervalle.'],
  r: ['=PENTE(valeurs de _y ; valeurs de _x) donne {{le coefficient directeur}}.', '=ORDONNEE.ORIGINE(valeurs de _y ; valeurs de _x) donne {{l\'ordonnée à l\'origine}}.', 'Plus R^{2} est {{proche de 1}}, plus l\'ajustement est fiable.', '=PREVISION.LINEAIRE(_x ; valeurs de _y ; valeurs de _x) donne directement {{une estimation}}.'],
  m: ['Saisir _x dans la colonne A et _y dans la colonne B.', 'Observer le nuage : les points doivent être presque alignés.', 'Calculer la pente, l\'ordonnée à l\'origine et R^{2}.', 'Remplacer _x dans l\'équation pour estimer _y.'],
  ex: ['PENTE = 2,5 ; ORDONNEE.ORIGINE = 12 ; R^{2} = 0,99. Estimer _y pour _x = 20.', 'L\'équation de la droite est _y = 2,5_x + 12.', 'R^{2} est proche de 1 : l\'ajustement est fiable.', '2,5 × 20 + 12 = 62, donc _y ≈ 62.']
});
{
  const PT: [number, number][] = [[1, 14], [2, 17], [3, 21], [4, 23], [5, 27]];
  const g = (): any => rep_({ x0: 0, x1: 8, y0: 0, y1: 40, sy: 5, u: 32, uy: 20, xn: 'semaine', yn: 'abonnés' });
  const nuage = (r: any) => PT.map(([x, y]) => ci(r.X(x), r.Y(y), 5.5, K[1])).join('');
  const dr = (r: any, a: number, b: number, c: string) => ln(r.X(0), r.Y(b), r.X(8), r.Y(a * 8 + b), c, 3);
  const ecart = (v: number) => rnd(PT.reduce((s, [x, y]) => s + Math.abs(y - (v * (x - 3) + 20.4)), 0), 1);
  VIS('tab_ajust', {
    sc: () => { const r = g(); return [200, r.g + dr(r, 3.2, 10.8, K[3]) + nuage(r) + ci(r.X(3), r.Y(20.4), 6, K[2]) + tt(r.X(3) + 16, r.Y(20.4) + 18, 'G', K[2], 16)]; },
    im: [200, () => { const r = g(); return r.g + nuage(r); }],
    act: {
      t: 'Les abonnés d\'une chaîne', s: 'Une chaîne de tutoriels compte ses abonnés chaque semaine : 14, puis 17, 21, 23 et 27 centaines. Les points du graphique sont presque alignés. On veut prévoir le nombre d\'abonnés de la semaine 8.', q: 'Comment choisir la droite qui représente le mieux les points ?',
      av: ['Prendre la droite la plus proche de tous les points', 'Relier le premier et le dernier point', 'Prendre une droite horizontale'],
      m: { c: 'Régler la pente de la droite pour obtenir le plus petit écart total possible.', s: [['Pente', 1, 5, 0.2, 1]], h: 200, d: (v: number) => { const r = g(); return r.g + PT.map(([x, y]) => ln(r.X(x), r.Y(y), r.X(x), r.Y(v * (x - 3) + 20.4), K[2], 2)).join('') + dr(r, v, 20.4 - 3 * v, K[3]) + nuage(r); }, b: (v: number) => `Pente : <3:${nf(rnd(v, 1))}>, écart total : <2:${nf(ecart(v))}>`, ok: (v: number) => Math.abs(v - 3.2) < 0.05 || Math.abs(v - 3) < 0.05, non: 'Les segments orange peuvent encore être plus courts.', oui: 'La droite passe au plus près des points. Le tableur fait ce réglage automatiquement.' },
      e: [st('moyenne des semaines : §', 'Calculer la moyenne de 1, 2, 3, 4 et 5.', 3, 'Ajouter les cinq nombres, puis diviser par 5.', 3.2), st('moyenne des abonnés : §', 'Calculer la moyenne de 14, 17, 21, 23 et 27.', 20.4, 'Ajouter les cinq nombres, puis diviser par 5.', 3.2), st('semaine 8 : 3,2 × [[8]] + 10,8 = §', 'La droite a pour équation _y = 3,2_x + 10,8. Estimer _y pour la semaine 8.', 36.4, 'Remplacer _x par 8.', 3.2)],
      c: 'Le tableur trouve la droite la plus proche de tous les points. Son équation permet de prévoir une valeur.'
    },
    ap: { o: ['Semaine', 'Valeur donnée par la droite', [[0, [3.2]], [1, [3.2]], [5, [3.2]], [10, [3.2]]], (v: number) => rnd(3.2 * v + 10.8, 1), 'De combien la droite augmente-t-elle chaque semaine ?', ['de 3,2', 'de 10,8', 'de 8']], k: 'La droite d\'ajustement passe {{au plus près}} de tous les points.', t: ['Une droite d\'ajustement a pour équation _y = 1,5_x + 20. Estimer _y pour _x = 12.', 38, '1,5 × 12 = 18'] }
  });
}
MN('tab_ajust',
  () => { const S = serieAff(), c = CTX_TAB(); return [`La colonne A contient ${c[0]} et la colonne B contient ${c[1]}.${tabl(S, c)}`,
    X('Calculer les coordonnées du point moyen avec le tableur. Arrondir au dixième.', (f) => [`abscisse : ${f(rnd(S.mx, 1))}`, `ordonnée : ${f(rnd(S.my, 1))}`], `=MOYENNE(${pl(S, 'A')}) et =MOYENNE(${pl(S, 'B')})`, ['Utiliser la fonction MOYENNE sur chaque colonne.'], { feuille: feu(S, c) }),
    N('Calculer la pente de la droite d\'ajustement. Arrondir au centième.', S.a, `=PENTE(${pl(S, 'B')};${pl(S, 'A')}) ≈ ${nf(S.a)}`, ['Donner d\'abord les valeurs de la colonne B.'], { round: 2, feuille: feu(S, c) }),
    C('La droite d\'ajustement passe par un point connu. Lequel ?', 'le point moyen G', ['le premier point de la série', 'l\'origine du repère', 'le dernier point de la série'], 'La droite d\'ajustement du tableur passe toujours par G.')]; },
  () => { const S = serieAff(6), c = CTX_TAB(), x = S.X[2] + (S.X[1] - S.X[0]) / 2, y = rnd(S.m * x + S.c, 1); return [`La colonne A contient ${c[0]} et la colonne B contient ${c[1]}.${tabl(S, c)}`,
    X('Déterminer la droite d\'ajustement avec le tableur. Arrondir au centième.', (f) => [`pente : ${f(S.a)}`, `ordonnée à l'origine : ${f(S.b)}`], `=PENTE(${pl(S, 'B')};${pl(S, 'A')}) ≈ ${nf(S.a)}<br>=ORDONNEE.ORIGINE(${pl(S, 'B')};${pl(S, 'A')}) ≈ ${nf(S.b)}`, ['Utiliser PENTE, puis ORDONNEE.ORIGINE.'], { feuille: feu(S, c) }),
    N(`Estimer la valeur pour ${nf(x)}, avec PREVISION.LINEAIRE. Arrondir au dixième.`, y, `=PREVISION.LINEAIRE(${nf(x)};${pl(S, 'B')};${pl(S, 'A')}) ≈ ${nf(y)}`, ['Donner la valeur de _x, puis les valeurs de _y, puis celles de _x.'], { round: 1, feuille: feu(S, c) }),
    C('Pourquoi cette estimation est-elle plutôt fiable ?', `${nf(x)} est compris entre deux valeurs de la série`, ['La pente est positive', 'La série contient six valeurs', 'Le tableur ne se trompe jamais'], 'C\'est une interpolation : on reste dans l\'intervalle étudié.')]; },
  () => { const S = serieAff(6), c = CTX_TAB(), x = S.X[5] + 3 * (S.X[1] - S.X[0]), y = rnd(S.m * x + S.c, 1); return [`La colonne A contient ${c[0]} et la colonne B contient ${c[1]}.${tabl(S, c)}`,
    N('Calculer R^{2}, arrondi au millième.', rnd(S.r2, 3), `=COEFFICIENT.CORRELATION(${pl(S, 'A')};${pl(S, 'B')})^2 ≈ ${nf(rnd(S.r2, 3))}`, ['Élever au carré le résultat de COEFFICIENT.CORRELATION.'], { round: 3, feuille: feu(S, c) }),
    N(`Estimer la valeur pour ${nf(x)}, arrondie au dixième.`, y, `=PREVISION.LINEAIRE(${nf(x)};${pl(S, 'B')};${pl(S, 'A')}) ≈ ${nf(y)}`, ['Utiliser PREVISION.LINEAIRE.'], { round: 1, feuille: feu(S, c) }),
    C('Quelle réserve faut-il faire sur cette estimation ?', `${nf(x)} est en dehors des valeurs étudiées : la tendance peut changer`, ['R^{2} est trop proche de 1', 'La droite ne passe pas par G', 'Il fallait utiliser une moyenne'], 'C\'est une extrapolation : elle suppose que l\'évolution continue de la même façon.')]; });
void alea;

/** titres des notions ajoutées */
export const TITRES: Record<string, string> = {
  thales_pap: 'La configuration papillon',
  trigo_long: 'Calculer une longueur',
  trigo_angle: 'Calculer un angle',
  py_var: 'Variables et affichage',
  py_si: 'Instruction conditionnelle « if »',
  py_fonc: 'Définir et utiliser une fonction',
  py_seuil: 'Chercher un seuil avec « while »',
  tab_ajust: 'Droite d\u2019ajustement au tableur',
  l_python: 'Lire un programme et répéter avec « for »'
};

/* Repérage sur une droite graduée : deux formes simples de plus au premier niveau. */
F.b_droite.push(
  () => {
    const d = R(1, 9) * 10,
      p = pick([2, 5, 10, 20]),
      n = R(3, 7);
    return num(
      `Une droite est graduée de ${p} en ${p}. Le point A est placé sur la ${n}<sup>e</sup> graduation après le nombre ${d}. Calculer l'abscisse du point A.`,
      d + n * p,
      `${n} × ${p} = ${n * p}<br>${d} + ${n * p} = ${d + n * p}`
    );
  },
  () => {
    const p = pick([2, 5, 10, 25]),
      n = pick([4, 5, 8]),
      d = R(1, 8) * 10;
    return num(
      `Sur une droite graduée, ${n} graduations séparent le nombre ${d} du nombre ${d + n * p}. Calculer la valeur d'une graduation.`,
      p,
      `Écart : ${d + n * p} − ${d} = ${n * p}<br>{${n * p}|${n}} = ${p}`
    );
  }
);
NIV.b_droite.push(1, 1);

/* Proportionnalité : deux formes simples de plus au premier niveau. */
F.b_recprop.push(
  () => {
    const k = R(3, 9),
      a = R(2, 4),
      b = a + R(2, 4);
    return num(
      `Le prix est proportionnel à la masse. Pour ${a} kg, le prix est de ${a * k} €. Calculer le prix de ${b} kg.`,
      b * k,
      `Prix de 1 kg : {${a * k}|${a}} = ${k} €<br>Prix de ${b} kg : ${b} × ${k} = ${b * k} €`,
      { unit: '€' }
    );
  },
  () => {
    const k = R(2, 6),
      x = [2, 3, 5, 8],
      i = R(1, 3),
      y = x.map((v, j) => v * k + (j === i ? R(1, 3) : 0));
    return num(
      `Dans ce tableau, une seule colonne ne respecte pas la proportionnalité. Donner la durée de cette colonne, en minutes.<div class="tw"><table class="qt"><tr><th>Durée (min)</th>${x.map((v) => `<td>${v}</td>`).join('')}</tr><tr><th>Volume (L)</th>${y.map((v) => `<td>${v}</td>`).join('')}</tr></table></div>`,
      x[i],
      `On divise chaque volume par la durée : le quotient vaut ${k} dans toutes les colonnes, sauf pour ${x[i]} min.<br>${x[i]} × ${k} = ${x[i] * k}, et le tableau donne ${y[i]}.`,
      { unit: 'min' }
    );
  }
);
NIV.b_recprop.push(1, 1);
