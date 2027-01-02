/** Seconde, algorithmique et programmation : fonction sans boucle, boucle « for » sans liste, boucle « while ». */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { R, pick } from '../../../engine/random';
import { nf, rnd } from '../../../engine/format';
import { X, N } from '../../runtime';
import { C } from '../petits';
import { py } from '../nouvelles';
import { row } from '../../maths/figures';
import { PREN, pa } from './outils';
import { PLUS, decliner, s_, Nq, Qq, Mq, Oq } from '../ecrire';

/* =============================== Fonction =============================== */
decliner('fonc2', {
  de: 'py_fonc', titre: 'Compléter et utiliser une fonction', sans: [7, 8, 9], sansPetits: { 3: [2] },
  niveaux: '12333',
  formes: [
    () => { const a = R(2, 9), b = R(1, 9); return Qq(`Un programme de calcul demande de multiplier un nombre par ${a}, puis d’ajouter ${b}. L’entête de la fonction est donnée. Quelle ligne faut-il ajouter ?${py('def calcul(x):', '    …')}`, `return ${a} * x + ${b}`, [`return ${b} * x + ${a}`, `return ${a} * (x + ${b})`, `print = ${a} + x * ${b}`], `On traduit les deux étapes dans l’ordre : ${a} × x, puis + ${b}.`); },
    () => { const p = pick([5, 8, 10]), n = R(3, 9); return Mq(`La fonction affine <i class="v">f</i> est définie par _f(_x) = ${p}_x − 4. Compléter la fonction Python, puis calculer f(${n}).`, (f: any) => `${py('def f(x):', '    return a * x - b')}${row(`a = ${f(p)}`, `b = ${f(4)}`, `f(${n}) = ${f(p * n - 4)}`)}`, `${p} × ${n} − 4 = ${p * n - 4}`); },
    () => { const c = R(2, 6), h = R(3, 9); return Mq(`Ces deux fonctions calculent un volume. Donner le résultat de volume(${c}, ${h}).${py('def aire(c):', '    return c ** 2', '', 'def volume(c, h):', '    return aire(c) * h')}`, (f: any) => row(`aire(${c}) = ${f(c * c)}`, `volume(${c}, ${h}) = ${f(c * c * h)}`), `${c}^{2} = ${c * c}, puis ${c * c} × ${h} = ${c * c * h}`); },
    () => { const s = pick([40, 50, 60]), v = pick([5, 6]), m = s + R(5, 20), n = s - R(5, 20); return Mq(`Une boutique offre la livraison à partir de ${s} €. Donner le prix à payer pour deux commandes.${py('def total(p):', `    if p >= ${s}:`, '        return p', '    else:', `        return p + ${v}`)}`, (f: any) => row(`total(${m}) = ${f(m)}`, `total(${n}) = ${f(n + v)}`), `${m} ≥ ${s} : la livraison est offerte.<br>${n} &lt; ${s} : on ajoute ${v} €.`); },
    () => { const p = pick(PREN), a = R(3, 9), b = R(2, 9); return Qq(`${p} écrit une fonction qui donne l’aire d’un rectangle, mais aire(${a}, ${b}) renvoie ${2 * (a + b)}.${py('def aire(L, l):', '    return 2 * (L + l)')}Quelle correction faut-il faire ?`, 'Écrire return L * l', ['Écrire return L + l', 'Supprimer le mot return', 'Écrire aire(l, L)'], `La formule écrite est celle du périmètre. L’aire est ${a} × ${b} = ${a * b}.`); }
  ]
});
PLUS('fonc2', 3, () => { const a = pick([3, 4, 6]), b = pick([5, 10, 15]), n = R(4, 9); return [`Une fonction calcule le prix d’une impression de _n affiches.${py('def prix(n):', `    return ${a} * n + ${b}`)}`, X('Calculer deux résultats.', (f: any) => [`prix(1) = ${f(a + b)}`, `prix(${n}) = ${f(a * n + b)}`], `${a} × 1 + ${b} = ${a + b} et ${a} × ${n} + ${b} = ${a * n + b}`), N(`Trouver le nombre d’affiches pour lequel la fonction renvoie ${a * 20 + b}.`, 20, `${a}_n + ${b} = ${a * 20 + b}, donc ${a}_n = ${a * 20} et _n = 20.`), C('L’imprimeur offre maintenant la somme fixe. Quelle ligne faut-il écrire ?', `return ${a} * n`, [`return ${b} * n`, `return ${a} + n`, `return n + ${b}`], `On supprime la somme fixe de ${b} €.`), C('Que représente prix(5) − prix(4) ?', 'Le prix d’une affiche', ['Le prix de 9 affiches', 'La somme fixe', 'Le nombre d’affiches'], `La différence est égale à ${a} : c’est le prix d’une affiche de plus.`)] as any; });

/* =============================== Boucle for =============================== */
decliner('boucle2', {
  de: 'l_python', titre: 'Répéter avec une boucle « for »', sans: [0, 1, 2, 5, 6, 7, 10, 11], sansPetits: { 1: [0], 2: [0], 3: [1] },
  niveaux: '1111122233333',
  formes: [
    () => { const n = R(3, 9); return Nq(`Combien de fois le mot « Bonjour » s’affiche-t-il ?${py(`for i in range(${n}):`, '    print("Bonjour")')}`, n, `range(${n}) fait ${n} tours.`); },
    () => { const n = R(3, 8); return Mq(`Donner la première et la dernière valeur affichées.${py(`for i in range(${n}):`, '    print(i)')}`, (f: any) => row(`première valeur : ${f(0)}`, `dernière valeur : ${f(n - 1)}`), `range(${n}) donne les valeurs de 0 à ${n - 1} : il y a bien ${n} valeurs.`); },
    () => { const a = R(1, 4), b = a + R(4, 7); return Mq(`Donner la première et la dernière valeur affichées.${py(`for i in range(${a}, ${b}):`, '    print(i)')}`, (f: any) => row(`première valeur : ${f(a)}`, `dernière valeur : ${f(b - 1)}`), `La première valeur est ${a}. La boucle s’arrête juste avant ${b}.`); },
    () => { const s = R(10, 30), d = R(2, 9), n = R(3, 6); return Nq(`Quel nombre ce programme affiche-t-il ?${py(`s = ${s}`, `for i in range(${n}):`, `    s = s - ${d}`, 'print(s)')}`, s - n * d, `On enlève ${n} fois ${d} : ${s} − ${n} × ${d} = ${nf(s - n * d)}`); },
    () => Qq(`Combien de nombres ce programme affiche-t-il ?${py('s = 1', 'for i in range(4):', '    s = s * 2', 'print(s)')}`, 'Un seul', ['Quatre', 'Deux', 'Aucun'], 'La ligne print(s) n’est pas décalée : elle est exécutée une seule fois, après la boucle.'),
    () => { const a = R(2, 5), n = R(3, 4); let s = 1; const L = [1]; for (let i = 0; i < n; i++) { s *= a; L.push(s); } return Nq(`Quel nombre ce programme affiche-t-il ?${py('p = 1', `for i in range(${n}):`, `    p = p * ${a}`, 'print(p)')}`, s, `Valeurs de p : ${L.map((v) => nf(v)).join(', ')}`); },
    () => { const a = R(3, 9); return Qq(`On veut afficher la table de ${a}, de ${a} × 1 à ${a} × 10. Quelle ligne faut-il écrire à la place des points ?${py('for i in …:', `    print(${a} * i)`)}`, 'range(1, 11)', ['range(10)', 'range(1, 10)', 'range(0, 11)'], 'Il faut les valeurs de 1 à 10. La borne de fin n’est pas comprise : on écrit 11.'); },
    () => { const s = pick([50, 80, 100]), d = pick([15, 20, 25]), n = R(5, 9); return Qq(`Une personne possède ${s} €. Elle ajoute ${d} € par mois pendant ${n} mois. Quel programme calcule la somme finale ?`, py(`s = ${s}`, `for i in range(${n}):`, `    s = s + ${d}`, 'print(s)'), [py(`s = ${d}`, `for i in range(${n}):`, `    s = s + ${s}`, 'print(s)'), py(`s = ${s}`, `for i in range(${d}):`, `    s = s + ${n}`, 'print(s)'), py(`for i in range(${n}):`, `    s = ${s}`, `    s = s + ${d}`, 'print(s)')], `La valeur de départ est placée avant la boucle. Il y a ${n} tours et on ajoute ${d} à chaque tour.`); },
    () => { const a = R(2, 5), n = 4, L = [1, 2, 3, 4].map((i) => a * i); return Mq(`Suivre la valeur de s après chaque tour.${py('s = 0', `for i in range(1, ${n + 1}):`, `    s = s + ${a} * i`)}`, (f: any) => row(...[1, 2, 3, 4].map((i) => `tour ${i} : s = ${f(L.slice(0, i).reduce((u, v) => u + v, 0))}`)), `On ajoute ${L.join(', puis ')}.`); },
    () => { const p = pick(PREN); return Qq(`${p} veut calculer 2 × 2 × 2 × 2 × 2. Le programme affiche 0.${py('p = 0', 'for i in range(5):', '    p = p * 2', 'print(p)')}Quelle correction faut-il faire ?`, 'Écrire p = 1 sur la première ligne', ['Écrire range(6)', 'Écrire p = p + 2 dans la boucle', 'Décaler la ligne print(p)'], 'Multiplier 0 par 2 donne toujours 0. Avec p = 1, le programme affiche 2^{5} = 32.'); },
    () => { const n = R(3, 5), c = pick([40, 50, 60]); return Mq(`Un robot trace un carré.${py('for i in range(4):', `    avancer(${c})`, '    tourner_droite(90)')}Adapter ce programme pour tracer un triangle équilatéral de côté ${n * 10}.`, (f: any) => row(`nombre de tours : ${f(3)}`, `avancer(${f(n * 10)})`, `tourner_droite(${f(120)})`), 'Un triangle a 3 côtés. Le robot fait un tour complet de 360° : {360|3} = 120'); },
    () => Oq('Ranger les lignes du programme qui calcule la somme des nombres entiers de 1 à 20.', ['s = 0', 'for i in range(1, 21):', '→ s = s + i', 'print(s)'], 'La somme part de 0. La boucle ajoute les nombres de 1 à 20, puis on affiche le résultat.'),
    () => { const n = pick([10, 12, 15]), t = R(5, n - 2); return Mq(`Ce programme compte des nombres.${py('c = 0', `for i in range(1, ${n + 1}):`, `    if i > ${t}:`, '        c = c + 1', 'print(c)')}`, (f: any) => row(`plus grande valeur de i : ${f(n)}`, `nombre affiché : ${f(n - t)}`), `Les nombres de ${t + 1} à ${n} sont comptés : il y en a ${n - t}.`); }
  ],
  cours: {
    td: 'Boucle « for »', l: 'La ligne décalée est répétée. La variable i compte les tours.',
    d: ['Une *boucle* répète {{plusieurs fois}} les mêmes instructions.', 'La boucle *for* est utilisée quand {{le nombre de tours est connu}}.', 'La variable écrite après for, souvent notée i, {{change de valeur à chaque tour}}.'],
    t: ['Règles d’écriture d’une boucle', 'Suivre une boucle « for »'],
    r: ['« for i in range(5): » fait {{cinq tours}}. La variable i prend les valeurs 0, 1, 2, 3 et 4.', '« for i in range(1, 6): » donne à i les valeurs {{de 1 à 5}}. La borne de fin, 6, n’est pas comprise.', 'Les lignes répétées sont {{décalées vers la droite}}.', 'Une ligne écrite sans décalage, sous la boucle, est exécutée {{une seule fois}}, à la fin.'],
    me: ['Noter la valeur de départ de chaque variable.', 'Compter les tours de la boucle.', 'Noter la nouvelle valeur des variables après chaque tour.', 'Lire la valeur affichée par print.'],
    ex: [`Donner le nombre affiché par ce programme.${py('s = 10', 'for i in range(3):', '    s = s + 4', 'print(s)')}`, 'Départ : s = 10', 'La boucle fait 3 tours.', 'Tour 1 : s = 10 + 4 = 14', 'Tour 2 : s = 14 + 4 = 18', 'Tour 3 : s = 18 + 4 = 22', 'Le programme affiche 22.']
  },
  guide: () => { const s = R(5, 20), d = R(3, 9), n = R(4, 6); return [`Donner le nombre affiché par ce programme.${py(`s = ${s}`, `for i in range(${n}):`, `    s = s + ${d}`, 'print(s)')}`, [s_('Départ : s = §', 'Quelle est la valeur de départ de s ?', s, 'Lire la première ligne.'), s_('La boucle fait § tours', 'Combien de tours la boucle fait-elle ?', n, 'Lire le nombre écrit dans range.'), s_(`Après le tour 1 : s = ${s} + ${d} = §`, 'Calculer la valeur de s après le premier tour.', s + d, 'Exécuter une fois la ligne décalée.'), s_(`À la fin : s = ${s} + ${n} × ${d} = §`, 'Calculer le nombre affiché.', s + n * d, `On ajoute ${n} fois le même nombre.`)]]; },
  vrai: ['« for i in range(6): » fait 6 tours.', 'La ligne répétée par une boucle est décalée vers la droite.', '« range(1, 4) » donne les valeurs 1, 2 et 3.'],
  faux: [['« range(1, 10) » donne les valeurs de 1 à 10.', 'La borne de fin n’est pas comprise : la dernière valeur est 9.'], ['« range(5) » commence à 1.', 'La première valeur est 0.'], ['Une ligne placée après la boucle, sans décalage, est répétée.', 'Elle est exécutée une seule fois.']],
  paires: [['range(4)', '0, 1, 2, 3'], ['range(1, 4)', '1, 2, 3'], ['ligne décalée', 'répétée à chaque tour'], ['s = s + 5', 'ajouter 5 à s']],
  etapes: ['Noter les valeurs de départ', 'Compter les tours', 'Calculer les nouvelles valeurs à chaque tour', 'Lire la valeur affichée']
});
PLUS('boucle2', 1, () => { const s = R(4, 9) * 10, d = R(3, 8), n = R(4, 6); return [`Un programme suit l’eau contenue dans un arrosoir, en litres.${py(`v = ${s}`, `for i in range(${n}):`, `    v = v - ${d}`, 'print(v)')}`, N('Quelle est la quantité de départ, en litres ?', s, 'La première ligne donne la valeur de départ.'), N('Combien de tours la boucle fait-elle ?', n, `range(${n}) fait ${n} tours.`), N('Quel nombre le programme affiche-t-il ?', s - n * d, `${s} − ${n} × ${d} = ${s - n * d}`)] as any; });
PLUS('boucle2', 2, () => { const n = R(5, 8), a = R(2, 4), c = R(1, 3); return [`Un programme affiche le nombre d’allumettes utilisées pour construire _i carrés alignés.${py(`for i in range(1, ${n + 1}):`, `    print(${a} * i + ${c})`)}`, N('Combien de nombres le programme affiche-t-il ?', n, `i prend les valeurs de 1 à ${n}.`), X('Donner le premier et le dernier nombre affichés.', (f: any) => [`premier : ${f(a + c)}`, `dernier : ${f(a * n + c)}`], `${a} × 1 + ${c} = ${a + c} et ${a} × ${n} + ${c} = ${a * n + c}`), C('De combien le nombre affiché augmente-t-il à chaque tour ?', `De ${a}`, [`De ${c}`, `De ${a + c}`, 'De 1'], `i augmente de 1, donc ${a} × i augmente de ${a}.`)]; });
PLUS('boucle2', 3, () => { const v = pick([200, 300, 400]), a = pick([40, 50]), b = pick([15, 20, 25]), n = R(4, 6); return [`Une association possède ${v} €. Chaque mois, elle reçoit ${a} € et dépense ${b} €.${py(`s = ${v}`, `for mois in range(1, ${n + 1}):`, `    s = s + ${a}`, `    s = s - ${b}`, '    print(mois, s)')}`, X('Donner la somme affichée pour les deux premiers mois.', (f: any) => [`mois 1 : ${f(v + a - b)} €`, `mois 2 : ${f(v + 2 * (a - b))} €`], `${v} + ${a} − ${b} = ${v + a - b}, puis ${v + a - b} + ${a} − ${b} = ${v + 2 * (a - b)}`), N('Combien de lignes le programme affiche-t-il ?', n, 'La ligne print est décalée : elle est exécutée à chaque tour.'), C('Quelle ligne unique peut remplacer les deux calculs de la boucle ?', `s = s + ${a - b}`, [`s = s + ${a + b}`, `s = ${a - b}`, `s = s - ${a - b}`], `${a} − ${b} = ${a - b} : la somme augmente de ${a - b} € par mois.`), N('Calculer la somme affichée à la dernière ligne, en euros.', v + n * (a - b), `${v} + ${n} × ${a - b} = ${v + n * (a - b)}`)] as any; });

/* =============================== Boucle while =============================== */
decliner('seuil2', {
  de: 'py_seuil', titre: 'Répéter avec une boucle « while »', sans: [5, 12], sansPetits: { 2: [1] },
  niveaux: '123',
  guide: () => { const u = R(2, 5) * 10, t = u * 4 + R(1, u); return [`Ce programme compte les tours nécessaires pour que u atteigne ou dépasse ${t}. Quel nombre affiche-t-il ?${py(`u = ${u}`, 'n = 0', `while u < ${t}:`, '    u = u * 2', '    n = n + 1', 'print(n)')}`, [
    s_(`tour 1 : u = [[${u}]] × 2 = § et n = 1`, 'Calculer u après le premier tour.', u * 2, 'Multiplier la valeur de départ par 2.'),
    s_(`tour 2 : u = [[${u * 2}]] × 2 = § et n = 2`, 'Calculer u après le deuxième tour.', u * 4, 'Repartir de la nouvelle valeur.'),
    s_(`[[${u * 4}]] &lt; ${t} : la boucle §`, 'Que fait la boucle ?', ['continue', 's’arrête'], 'La boucle continue tant que la condition est vraie.'),
    s_(`tour 3 : u = ${u * 8} et n = §`, 'Quel nombre le programme affiche-t-il ?', 3, 'La variable n augmente de 1 à chaque tour.')]]; },
  etapes: ['Donner les valeurs de départ', 'Écrire la condition : le seuil n’est pas encore atteint', 'Calculer la nouvelle valeur et compter le tour', 'Afficher le nombre de tours après la boucle'],
  formes: [
    () => { const n = R(5, 12); return Qq(`On connaît d’avance le nombre de tours : ${n}. Quelle ligne faut-il choisir ?`, `for i in range(${n}):`, [`while i == ${n}:`, `if i &lt; ${n}:`, `while ${n}:`], 'Quand le nombre de tours est connu, on utilise une boucle for.'); },
    () => { const a = R(20, 60), q = R(3, 9), n = Math.floor(a / q); return Mq(`Ce programme enlève plusieurs fois ${q}.${py(`x = ${a}`, `while x >= ${q}:`, `    x = x - ${q}`, 'print(x)')}Combien de tours la boucle fait-elle, et quel nombre s’affiche ?`, (f: any) => row(`nombre de tours : ${f(n)}`, `nombre affiché : ${f(a - n * q)}`), `${a} = ${n} × ${q} + ${a - n * q} : on peut enlever ${n} fois ${q}, et il reste ${a - n * q}.`); },
    () => Oq('Ranger les lignes du programme qui cherche combien de fois il faut doubler 3 pour dépasser 1 000.', ['x = 3', 'n = 0', 'while x <= 1000:'.replace('<=', '≤'), '→ x = x * 2', '→ n = n + 1', 'print(n)'], 'Les valeurs de départ sont placées avant la boucle, et l’affichage après la boucle.')
  ],
  cours: {
    t: ['Choisir et arrêter une boucle', 'Suivre une boucle « while »'],
    d: [null, null, 'Un compteur est une variable qui augmente de 1 {{à chaque tour}} : il donne le nombre de tours.'],
    me: ['Noter la valeur de départ de chaque variable.', 'Tester la condition avant chaque tour.', 'Si elle est vraie, faire un tour et noter les nouvelles valeurs.', 'Si elle est fausse, sortir de la boucle et lire la valeur affichée.'] as any,
    ex: [`Donner le nombre affiché par ce programme.${py('u = 15', 'n = 0', 'while u < 100:', '    u = u * 2', '    n = n + 1', 'print(n)')}`, 'Départ : u = 15 et n = 0', 'Tour 1 : u = 30 et n = 1', 'Tour 2 : u = 60 et n = 2', 'Tour 3 : u = 120 et n = 3', '120 n’est plus inférieur à 100 : la boucle s’arrête.', 'Le programme affiche 3.']
  }
});
void pa;
void rnd;
