/**
 * Activités de filière, Seconde (plusieurs notions servent aussi en Première et en Terminale).
 * Une activité = une situation du métier, une figure à régler quand elle aide à chercher, puis des questions
 * de découverte qui n'utilisent aucun mot défini plus loin dans le cours.
 */
import { R, pick } from '../../engine/random';
import { nf, rnd } from '../../engine/format';
import { ci, fle, K, CL, ln, rc, tt } from '../../engine/svg';
import { py } from '../notions/nouvelles';
import { C, N, X, enU, eur, maj, unSeul, de } from './outils';
import { bande, brisee, ech, fig, lecture, G, M, objet, par, plan, S, tab, tarif, trait, un, type Activite } from './figures';
import { origine } from './origine';
import { ARTICLES, UNITES } from './articles';
import { balance, doses, equilibre, etapes, etiquette, groupes, panier } from '../../engine/scenes';

const art = (n: number, des: string) => `${n} ${des}`;

export const SECONDE: Record<string, Activite> = {
  /* ---------- automatismes ---------- */
  priorites: (c, f) => {
    const p = R(...c.b.prix), l = R(5, 12), n = R(4, 7), T = l + n * p;
    return {
      t: 'Deux résultats pour une même commande',
      s: `${c.lieu} commande ${art(n, c.b.des)} à ${p} € pièce. La livraison coûte ${l} €. Pour calculer ${l} + ${n} × ${p}, deux personnes ne trouvent pas le même résultat.`,
      q: [
        M(`Régler le nombre d'articles pour payer exactement ${T} €, livraison comprise.`, [G(S('Articles', 0, 10, 1, 0), 'Retirer un article', 'Ajouter un article')], objet(panier({ ic: ARTICLES[f].b[0], prix: () => `${p} €`, max: 10, lignes: (x) => [`Livraison : ${l} €`, `${x} article${x > 1 ? 's' : ''} à ${p} €`], caisses: [{ t: 'Total', v: (x) => l + x * p }] })), (x) => x === n, `La livraison est payée une seule fois : ${l} + ${n} × ${p} = ${T}.`, `Le total n'est pas égal à ${T} €.`),
        N(`Calculer le prix des ${n} ${c.b.des}, sans la livraison.`, n * p, `${n} × ${p} = ${n * p}`, 'Multiplier le prix d’un article par le nombre d’articles.', { unit: '€' }),
        N('Calculer le montant total à payer.', T, `${l} + ${n * p} = ${T}`, 'Ajouter la livraison au prix des articles.', { unit: '€' }),
        C(`Une personne commence par calculer ${l} + ${n}. D'où vient son erreur ?`, 'Elle ajoute des euros et un nombre d’articles', ['Elle oublie la livraison', 'Elle compte deux fois la livraison', 'Elle multiplie les mauvais nombres entre eux'], `${l} est un prix et ${n} est un nombre d'articles. Il faut calculer le prix des articles en premier.`, 'Chercher ce que représente chacun des deux nombres.')
      ]
    };
  },
  conversions: (_c, f) => {
    const [o, L, P, lieu] = par(f, [
      ['Un tube d’acier', 1.35, 130, 'un casier de rangement'],
      ['Une barre de penderie', 1.24, 120, 'une cabine d’essayage'],
      ['Un tableau d’affichage', 1.45, 140, 'une niche du mur'],
      ['Une planche à découper', 0.85, 80, 'un meuble de cuisine'],
      ['Un matelas de change', 0.92, 90, 'un plan de soin']
    ] as [string, number, number, string][]);
    const Lc = rnd(L * 100);
    return {
      t: 'Un objet à faire rentrer',
      s: `${o} mesure ${nf(L)} m de long. L’objet doit rentrer dans ${lieu} de ${P} cm.`,
      q: [
        M(`Donner à l'objet sa vraie longueur, ${nf(L)} m, sur la règle en centimètres.`, [S('Longueur', 50, 150, 1, 60, 'cm')], { h: 120, d: (x) => { const X = (v: number) => 20 + v * 1.9; return rc(20, 24, x * 1.9, 26, K[1], 0.85) + ln(20, 74, 318, 74, K[0], 2.5) + Array.from({ length: 16 }, (_, k) => ln(X(k * 10), 74, X(k * 10), k % 5 ? 80 : 86, K[0], 2) + (k % 5 ? '' : tt(X(k * 10), 102, k * 10, K[0], 13))).join(''); }, b: (x) => `Longueur : <b>${x} cm</b>` }, (x) => x === Lc, `${nf(L)} m correspond à ${Lc} cm.`, 'Chercher combien de centimètres il y a dans un mètre.'),
        N('Combien de centimètres y a-t-il dans un mètre ?', 100, 'Centi veut dire « cent fois plus petit » : 1 m = 100 cm.', 'Lire la règle.', { unit: 'cm' }),
        N('De combien de centimètres l’objet dépasse-t-il l’espace prévu ?', Lc - P, `${Lc} − ${P} = ${Lc - P}`, 'Comparer deux longueurs écrites avec la même unité.', { unit: 'cm' }),
        N('Écrire la longueur de l’espace prévu en mètres.', P / 100, `{${P}|100} = ${nf(P / 100)}`, 'Diviser par 100.', { unit: 'm' })
      ]
    };
  },
  frac_quant: (_c, f) => {
    const [s, T, u, a, b] = par(f, [
      ['La batterie pleine d’une visseuse permet de poser 240 vis. Elle est encore chargée aux {3|4}.', 240, 'vis', 3, 4],
      ['Une palette pleine contient 60 cartons. Elle est encore remplie aux {2|5}.', 60, 'cartons', 2, 5],
      ['Une ramette pleine contient 500 feuilles. Il en reste les {3|5}.', 500, 'feuilles', 3, 5],
      ['Un bidon plein contient 24 L d’huile. Il est encore rempli aux {5|6}.', 24, 'L', 5, 6],
      ['Un flacon plein contient 400 mL de solution. Il est encore rempli aux {3|8}.', 400, 'mL', 3, 8]
    ] as [string, number, string, number, number][]);
    return {
      t: 'Ce qu’il reste',
      s,
      q: [
        M(`Placer le niveau aux {${a}|${b}}.`, [S('Parts restantes', 0, b, 1, 0)], { h: 90, d: (x) => bande(24, b, x) + tt(20, 80, 0, K[0], 13) + tt(318, 80, `${T} ${u}`, K[0], 13, 1, 'end'), b: (x) => `Parts colorées : <b>${x}</b> sur ${b}` }, (x) => x === a, `Le tout est partagé en ${b} parts égales et on en prend ${a}.`, 'Le nombre du bas donne le nombre de parts égales, celui du haut le nombre de parts à prendre.'),
        N(`Quelle quantité représente une seule part, c'est-à-dire {1|${b}} du total ?`, T / b, `{${T}|${b}} = ${T / b}`, `Partager ${T} en ${b} parts égales.`, { unit: u }),
        N(`Quelle quantité reste-t-il ?`, (T / b) * a, `${a} × ${T / b} = ${(T / b) * a}`, 'Multiplier la valeur d’une part par le nombre de parts.', { unit: u }),
        N('Quelle quantité a déjà été utilisée ?', T - (T / b) * a, `${T} − ${(T / b) * a} = ${T - (T / b) * a}`, 'Retirer la quantité restante du total.', { unit: u })
      ]
    };
  },
  frac_simpl: (_c, f) => {
    const [o, p, n1, k1, n2] = par(f, [
      ['plaques de tôle', 'découpée', 8, 6, 4], ['rouleaux de papier cadeau', 'coupé', 10, 4, 5], ['planches d’étiquettes', 'partagée', 12, 8, 3], ['tartes', 'coupée', 12, 9, 4], ['bandes de gaze', 'coupée', 10, 6, 5]
    ] as [string, string, number, number, number][]);
    const m = /^(rouleaux)/.test(o) ? ['deux', 'Le premier', 'Le second'] : ['deux', 'La première', 'La seconde'];
    const k2 = (k1 * n2) / n1, d = n1 / n2;
    return {
      t: 'Même quantité utilisée ?',
      s: `On dispose de ${m[0]} ${o} de même taille. ${m[1]} est ${p} en ${n1} parts égales : on en utilise ${k1}. ${m[2]} est ${p} en ${n2} parts égales.`,
      q: [
        M('Utiliser la même quantité dans la seconde bande.', [S('Parts de la seconde', 0, n2, 1, 0)], { h: 130, d: (x) => bande(24, n1, k1) + bande(80, n2, x, 2), b: (x) => `{${k1}|${n1}} et {<b>${x}</b>|${n2}}`.replace(/\{<b>(\d+)<\/b>\|(\d+)\}/, '{$1|$2}') }, (x) => x === k2, `{${k1}|${n1}} et {${k2}|${n2}} représentent la même quantité.`, 'Les deux zones colorées n’ont pas la même longueur.'),
        X('Compléter pour écrire la même quantité avec deux fractions.', (g) => [`{${k1}|${n1}} = {${g(k2)}|${n2}}`], `Les deux zones colorées ont la même longueur : {${k1}|${n1}} = {${k2}|${n2}}.`, 'Lire la figure.'),
        N(`Par quel nombre faut-il diviser ${k1} et ${n1} pour obtenir la seconde fraction ?`, d, `{${k1}|${d}} = ${k2} et {${n1}|${d}} = ${n2}`, 'Chercher un seul nombre qui convient en haut et en bas.')
      ]
    };
  },
  frac_add: (_c, f) => {
    const [l, a, b, e, d] = par(f, [
      ['de litre de lubrifiant', 1, 4, 3, 8], ['de litre de nettoyant pour vitrine', 1, 2, 2, 5], ['d’heure pour trier le courrier', 1, 3, 5, 12], ['de litre de crème', 1, 6, 2, 3], ['de litre de désinfectant', 1, 5, 3, 10]
    ] as [string, number, number, number, number][]);
    const h = l.startsWith('d’heure'), m = [b, d].reduce((x, y) => { let z = Math.max(x, y); while (z % x || z % y) z++; return z; }), A = (a * m) / b, B = (e * m) / d;
    return {
      t: 'Deux quantités à réunir',
      s: `${h ? 'On passe' : 'On verse'} {${a}|${b}} ${l}, puis {${e}|${d}} ${h ? 'd’heure pour répondre aux demandes' : 'de litre du même produit'}. Une personne additionne les nombres du haut entre eux, puis les nombres du bas entre eux.`,
      q: [
        M('Partager la bande en parts égales pour que les deux quantités tombent juste sur une graduation.', [S('Nombre de parts', 2, 12, 1, 2)], { h: 120, d: (n) => bande(56, n, 0) + rc(20, 24, (300 * a) / b, 26, K[1], 0.85, 2) + rc(20 + (300 * a) / b, 24, (300 * e) / d, 26, K[2], 0.85, 2) + ln(20 + (300 * a) / b, 18, 20 + (300 * a) / b, 96, K[4], 2, '4 4') + ln(20 + 300 * (a / b + e / d), 18, 20 + 300 * (a / b + e / d), 96, K[4], 2, '4 4'), b: (n) => `Parts égales : <b>${n}</b>` }, (n) => n % b === 0 && n % d === 0, `Avec ${m} parts égales, les deux quantités se mesurent avec les mêmes parts.`, 'Une des deux limites ne tombe pas sur une graduation.'),
        X(`Écrire les deux quantités avec ${m} parts égales.`, (g) => [`{${a}|${b}} = {${g(A)}|${m}}`, `{${e}|${d}} = {${g(B)}|${m}}`], `{${a}|${b}} = {${A}|${m}} et {${e}|${d}} = {${B}|${m}}`, 'Compter les parts sur la bande.'),
        X('Calculer la quantité totale.', (g) => [`{${A}|${m}} + {${B}|${m}} = {${g(A + B)}|${m}}`], `${A} + ${B} = ${A + B} parts, toujours prises parmi ${m}.`, 'Les parts ont la même taille : il suffit de les compter.'),
        C('Pourquoi ne faut-il pas additionner les nombres du bas ?', 'Ils donnent la taille des parts, qui ne change pas', ['Ils sont trop grands', 'Ils sont toujours égaux', 'Ils donnent le nombre de parts utilisées'], 'En réunissant les deux quantités, on a plus de parts, mais chaque part garde la même taille.', 'Chercher ce qui change quand on réunit les parts.')
      ]
    };
  },
  puissances: (_c, f) => {
    const [t, s, k, u, seuil] = par(f, [
      ['Découper une plaque', 'Une plaque est coupée en 2. Les morceaux sont empilés, puis coupés en 2, et ainsi de suite. Le nombre de morceaux augmente à chaque découpe.', 2, 'morceaux', 100],
      ['Le bouche-à-oreille', 'Le premier jour, une offre est partagée par 3 clients. Chaque jour, chaque nouveau client la fait connaître à 3 autres personnes. On compte les nouveaux clients informés chaque jour.', 3, 'nouveaux clients', 200],
      ['Couper des étiquettes', 'Une feuille d’étiquettes est coupée en 2. Les morceaux sont empilés, puis coupés en 2, et ainsi de suite. Le nombre de morceaux augmente à chaque coupe.', 2, 'morceaux', 60],
      ['La pâte feuilletée', 'Une pâte est pliée en 3, puis encore en 3, et ainsi de suite. Le nombre de couches augmente à chaque pliage.', 3, 'couches', 500],
      ['Des bactéries sur une surface', 'Une bactérie se divise en 2. Ensuite, chaque bactérie se divise à son tour en 2, et ainsi de suite. On compte les bactéries après chaque division.', 2, 'bactéries', 200]
    ] as [string, string, number, string, number][]);
    let n = 1; while (k ** n <= seuil) n++;
    return {
      t, s,
      q: [
        M(`Trouver la première étape qui dépasse ${seuil} ${u}.`, [G(S('Étape', 1, n + 2, 1, 1), 'Étape précédente', 'Étape suivante')], objet(etapes({ nom: 'Étape', de: 1, a: n + 2, V: (x) => k ** x, u, seuil: { v: seuil, t: `${seuil} ${u}` } })), (x) => x === n, `À l'étape ${n}, on obtient ${nf(k ** n)} ${u}.`, 'Avancer jusqu’à la première colonne plus haute que la ligne en pointillés.'),
        X(`Calculer le nombre de ${u} à l'étape 3.`, (g) => [`${k} × ${k} × ${k} = ${g(k ** 3)}`], `${k} × ${k} = ${k * k}, puis ${k * k} × ${k} = ${k ** 3}`, `On multiplie par ${k} à chaque étape.`),
        N(`Pour écrire le calcul de l'étape ${n}, combien de fois faut-il écrire le nombre ${k} ?`, n, `On multiplie par ${k} à chacune des ${n} étapes.`, 'Comparer avec l’étape 3.'),
        C(`Une personne calcule 3 × ${k} pour l'étape 3. Quelle est son erreur ?`, `Elle ajoute ${k} à chaque étape au lieu de multiplier par ${k}`, [`Elle multiplie par ${k} une fois de trop`, 'Elle oublie la première étape', `Elle divise par ${k} à chaque étape`], `3 × ${k} = ${k} + ${k} + ${k} = ${3 * k}, alors que ${k} × ${k} × ${k} = ${k ** 3}.`, `Écrire 3 × ${k} sous la forme d'une somme.`)
      ]
    };
  },
  /* ---------- proportionnalité, pourcentages ---------- */
  propor: (c) => {
    const r = c.recette, k = pick(r.k), a = 10, b = pick([15, 20, 30]), d = 5, mx = rnd(k * 40, 4);
    return {
      t: 'Préparer une commande plus grande',
      s: `${r.verbe} ${a} ${r.X}, il faut ${nf(rnd(k * a, 2))} ${rnd(k * a, 2) < 2 ? r.Y.replace('kilogrammes', 'kilogramme') : r.Y}. Une nouvelle demande porte sur ${b} ${r.X}.`,
      q: [
        M(`Régler la quantité nécessaire pour ${b} ${r.X}, en gardant la même quantité pour ${unSeul(r.X)}.`, [G(S('Quantité', 0, mx, rnd(k * 5, 4), 0, r.u), 'En enlever', 'En ajouter')], objet(doses({ a, qa: rnd(k * a, 4), b, u: r.u, X: r.X })), (x) => Math.abs(x - k * b) < 1e-6, `Pour ${b} ${r.X}, il faut ${nf(rnd(k * b, 2))} ${r.Y}.`, `Comparer ${b} et ${a}, puis comparer le niveau des cases avec celui du modèle.`),
        N(`Calculer la quantité nécessaire pour ${unSeul(r.X)}.`, k, `{${nf(rnd(k * a, 2))}|${a}} = ${nf(k)}`, `Partager la quantité entre les ${a} ${r.X}.`, { unit: r.u }),
        N(`Calculer la quantité nécessaire pour ${d} ${r.X}.`, rnd(k * d, 4), `${d} × ${nf(k)} = ${nf(rnd(k * d, 4))}`, `Utiliser la quantité nécessaire pour ${unSeul(r.X)}.`, { unit: r.u }),
        C(`Comment passe-t-on toujours du nombre de ${r.X} à la quantité nécessaire ?`, `En multipliant par ${nf(k)}`, [`En ajoutant ${nf(rnd(k * a - a, 2)).replace('-', '−')}`, `En multipliant par ${a}`, `En divisant par ${nf(k)}`], `${a} × ${nf(k)} = ${nf(rnd(k * a, 2))} et ${b} × ${nf(k)} = ${nf(rnd(k * b, 2))}`, 'Tester chaque règle avec les deux commandes.')
      ]
    };
  },
  coef_mult: (c, f) => {
    const t = par(f, [20, 10, 5, 25, 30]);
    return {
      t: 'Modifier tous les tarifs d’un coup',
      s: `${c.vendeur} augmente tous ses prix de ${t} %. Le catalogue contient des centaines de références. On cherche un seul nombre par lequel multiplier chaque ancien prix.`,
      q: [
        M(`Régler le nombre pour qu'un article à 100 € passe à ${100 + t} €.`, [G(S('Multiplier par', 0.5, 1.5, 0.05, 0.8), 'Diminuer', 'Augmenter')], objet(etiquette({ ic: ARTICLES[f].b[0], n: 1, titre: 'Nouveau prix', max: 160, grad: 5, cible: 100 + t, fond: { t: 'Ancien prix', v: 100 }, L: (x) => [{ t: `100 × ${nf(x)}`, v: 100 * x, c: 2 }] })), (x) => Math.abs(x - 1 - t / 100) < 1e-6, `100 × ${nf(1 + t / 100)} = ${100 + t}`, `Le nouveau prix n'est pas de ${100 + t} €.`),
        N(`De combien d'euros le prix d'un article à 200 € augmente-t-il ?`, 2 * t, `200 × {${t}|100} = ${2 * t}`, `Calculer ${t} % de 200.`, { unit: '€' }),
        N('Quel pourcentage de l’ancien prix le nouveau prix représente-t-il ?', 100 + t, `L'ancien prix représente 100 %. On ajoute ${t} % : 100 + ${t} = ${100 + t}`, 'L’ancien prix représente 100 %.', { unit: '%' }),
        N(`Par quel nombre faudrait-il multiplier les prix pour une baisse de ${t} % ?`, rnd(1 - t / 100, 2), `100 − ${t} = ${100 - t}. Il reste ${100 - t} % de l'ancien prix : {${100 - t}|100} = ${nf(1 - t / 100)}`, 'Chercher le pourcentage de l’ancien prix qui reste à payer.')
      ]
    };
  },
  evolution: (c, f) => {
    const [a, h] = par(f, [[4, 1], [10, 2], [5, 2], [5, 1], [8, 2]]), A = par(f, [80, 50, 100, 20, 50]), H = par(f, [4, 4, 5, 2, 5]), t = (h / a) * 100, T = (H / A) * 100;
    return {
      t: 'Quelle hausse est la plus forte ?',
      s: `Le prix d’${c.b.un} passe de ${a} € à ${a + h} €. Le prix d’${c.a.un} passe de ${A} € à ${A + H} €. Une personne regarde seulement le nombre d’euros ajoutés pour comparer les deux hausses.`,
      q: [
        M(`Trouver le pourcentage de hausse de l'article le moins cher.`, [G(S('Hausse', 0, 50, 5, 5, '%'), 'Enlever 5 %', 'Ajouter 5 %')], objet(etiquette({ ic: ARTICLES[f].b[0], n: 2, titre: 'Nouveau prix', max: a * 1.6, grad: a / 20, cible: a + h, fond: { t: 'Ancien prix', v: a }, L: (x) => [{ t: 'Ancien prix', v: a, c: 1 }, { t: `Hausse de ${x} %`, v: (a * x) / 100, c: 2 }] })), (x) => Math.abs(x - t) < 1e-6, `Une hausse de ${nf(t)} % fait passer le prix de ${a} € à ${a + h} €.`, `Le nouveau prix n'est pas de ${a + h} €.`),
        N('Article le moins cher : diviser l’augmentation par le prix de départ.', h / a, `{${h}|${a}} = ${nf(h / a)}`, `L'augmentation est la différence entre les deux prix.`),
        N('Article le plus cher : faire le même calcul.', H / A, `{${H}|${A}} = ${nf(H / A)}`, 'Diviser l’augmentation par le prix de départ.'),
        C('Que peut-on conclure ?', 'L’article le moins cher a la plus forte hausse par rapport à son prix', ['L’article le plus cher a la plus forte hausse par rapport à son prix', 'Les deux hausses sont égales par rapport au prix de départ', 'On ne peut pas comparer des articles de prix différents'], `${nf(t)} % est plus grand que ${nf(T)} %.`, 'Comparer les deux quotients obtenus.')
      ]
    };
  },
  /* ---------- calculs commerciaux ---------- */
  tva: (c) => {
    const H = pick([150, 200, 250, 300]), T = H * 1.2;
    return {
      t: 'Retrouver le prix sans la taxe',
      s: `${c.lieu} reçoit une facture de ${T} €, taxe comprise. La taxe, appelée TVA, est égale à 20 % du prix sans taxe. Une personne enlève 20 % de ${T} € pour retrouver le prix sans taxe.`,
      q: [
        M(`Régler le prix sans taxe pour obtenir ${T} € taxe comprise.`, [G(S('Prix sans taxe', 100, 350, 10, 100, '€'), 'Enlever 10 €', 'Ajouter 10 €', [50])], objet(etiquette({ ic: 'receipt', n: 2, titre: 'Montant à payer', max: 430, grad: 10, cible: T, L: (x) => [{ t: 'Prix sans taxe', v: x, c: 1 }, { t: 'Taxe (20 %)', v: x * 0.2, c: 2 }] })), (x) => x === H, `${H} + ${H * 0.2} = ${T}`, `Le prix taxe comprise n'est pas de ${T} €.`),
        N('Calculer le montant de la taxe.', H * 0.2, `${H} × 0,2 = ${H * 0.2}`, 'Prendre 20 % du prix sans taxe.', { unit: '€' }),
        N('Par quel nombre multiplie-t-on le prix sans taxe pour obtenir le prix taxe comprise ?', 1.2, `{${T}|${H}} = 1,2`, 'Diviser le prix taxe comprise par le prix sans taxe.'),
        C('Pourquoi la personne se trompe-t-elle ?', 'Les 20 % sont calculés sur le prix sans taxe', ['Les 20 % sont calculés sur la livraison', 'Il faut enlever 40 %', 'Il faut ajouter 20 %'], `Elle trouve ${T} − ${nf(T * 0.2)} = ${nf(T * 0.8)} €, alors que le prix sans taxe est de ${H} €.`, 'Chercher de quel prix on a pris 20 %.')
      ]
    };
  },
  l_prix: (c, f) => {
    const [A, H] = par(f, [[80, 100], [40, 60], [100, 125], [20, 30], [50, 70]]), T = H * 1.2;
    return {
      t: 'D’où vient le prix affiché ?',
      s: `${f === 'industrie' ? 'Une quincaillerie professionnelle' : c.vendeur} achète un article ${A} € et le revend avec une marge, c’est-à-dire un supplément pour payer ses frais et gagner de l’argent. Une TVA de 20 % s’ajoute ensuite au prix hors taxes. Le prix affiché doit être de ${T} €.`,
      q: [
        M(`Régler la marge pour que le prix affiché soit de ${T} €.`, [G(S('Marge', 0, 50, 5, 0, '€'), 'Enlever 5 €', 'Ajouter 5 €')], objet(etiquette({ ic: ARTICLES[f].b[0], n: 3, titre: 'Prix affiché', max: (A + 50) * 1.25, grad: 5, cible: T, L: (x) => [{ t: 'Prix d’achat', v: A, c: 1 }, { t: 'Marge', v: x, c: 3 }, { t: 'Taxe (20 %)', v: (A + x) * 0.2, c: 2 }] })), (x) => x === H - A, `${A} + ${H - A} = ${H}, puis ${H} × 1,2 = ${T}`, `Le prix affiché n'est pas de ${T} €.`),
        N('Quel est le prix hors taxes ?', H, `${A} + ${H - A} = ${H}`, 'Ajouter la marge au prix d’achat.', { unit: '€' }),
        N('Quel est le montant de la TVA ?', H * 0.2, `${H} × 0,2 = ${H * 0.2}`, 'Calculer 20 % du prix hors taxes.', { unit: '€' }),
        N('Calculer la marge en pourcentage du prix d’achat.', rnd(((H - A) / A) * 100, 2), `{${H - A}|${A}} × 100 = ${nf(((H - A) / A) * 100)}`, 'Diviser la marge par le prix d’achat, puis multiplier par 100.', { unit: '%' })
      ]
    };
  },
  l_intsimp: (c, f) => {
    const [C0, t, n] = par(f, [[2000, 4, 5], [1500, 2, 6], [3000, 3, 5], [4000, 5, 4], [2500, 2, 7]]), I = (C0 * t) / 100, V = C0 + n * I;
    return {
      t: 'Une somme placée pour un projet',
      s: `Pour ${c.projet}, on place ${nf(C0)} € à ${t} % par an. Chaque année, la somme gagnée est calculée sur les ${nf(C0)} € du départ. On voudrait obtenir ${nf(V)} €.`,
      q: [
        M(`Trouver au bout de combien d'années on dispose de ${nf(V)} €.`, [G(S('Années', 0, 10, 1, 0), 'Un an de moins', 'Un an de plus')], objet(etapes({ nom: 'Année', de: 0, a: 10, V: (x) => C0 + x * I, u: '€', seuil: { v: V, t: `${nf(V)} €` } })), (x) => x === n, `Après ${n} ans : ${nf(C0)} + ${n} × ${I} = ${nf(V)}`, 'La colonne ne s’arrête pas à la ligne en pointillés.'),
        N('Combien gagne-t-on en un an ?', I, `${nf(C0)} × {${t}|100} = ${I}`, `Calculer ${t} % de la somme placée.`, { unit: '€' }),
        N('Combien gagne-t-on en 3 ans ?', 3 * I, `3 × ${I} = ${3 * I}`, 'Le gain est le même chaque année.', { unit: '€' }),
        N('Combien gagne-t-on en 6 mois ?', I / 2, `6 mois représentent la moitié d'une année : {${I}|2} = ${nf(I / 2)}`, 'Comparer 6 mois à une année.', { unit: '€' })
      ]
    };
  },
  /* ---------- équations ---------- */
  developper: (_c, f) => {
    const [o, l, a, x0] = par(f, [['Un atelier', 6, 2, 8], ['Un espace de vente', 5, 3, 7], ['Un bureau', 4, 2, 6], ['Une salle de restaurant', 7, 3, 9], ['Une salle de jeux de crèche', 5, 2, 8]] as [string, number, number, number][]);
    return {
      t: 'Agrandir un local',
      s: `${o} rectangulaire mesure ${l} m de large et _x m de long. On agrandit le local : sa longueur augmente de ${a} m. Son aire devient ${l} × (_x + ${a}).`,
      q: [
        M(`Régler _x pour que l'aire totale soit de ${l * (x0 + a)} m².`, [S('Longueur _x', 2, 10, 1, 2, 'm')], { h: 130, d: (x) => rc(30, 30, x * 22, 70, K[1], 0.85, 2) + rc(30 + x * 22, 30, a * 22, 70, K[2], 0.85, 2) + tt(30 + x * 11, 22, '_x', K[1], 15) + tt(30 + (x + a / 2) * 22, 22, a, K[2], 15) + tt(16, 70, l, K[0], 15), b: (x) => `${l * x} + ${l * a} = <b>${l * (x + a)} m²</b>` }, (x) => x === x0, `${l} × (${x0} + ${a}) = ${l * (x0 + a)}`, 'L’aire totale n’est pas la bonne.'),
        N('Calculer l’aire de la partie orange.', l * a, `${l} × ${a} = ${l * a}`, 'Multiplier la largeur par la longueur de cette partie.', { unit: 'm²' }),
        N('Calculer l’aire de la partie bleue quand _x = 5.', 5 * l, `${l} × 5 = ${5 * l}`, 'Remplacer _x par 5.', { unit: 'm²' }),
        C('Quelle écriture donne l’aire totale pour toutes les valeurs de _x ?', `${l}_x + ${l * a}`, [`${l}_x + ${a}`, `_x + ${l * a}`, `${l + a}_x`], `Partie bleue : ${l}_x. Partie orange : ${l * a}. Le total est ${l}_x + ${l * a}.`, 'Additionner les aires des deux parties.')
      ]
    };
  },
  equations: (c, f) => {
    const n = pick([3, 4, 5]), m = R(2, 9) * 50, e = pick([100, 150, 200]), T = n * m + e;
    return {
      t: 'La masse d’un article',
      s: `Un colis contient ${n} ${c.b.des} identiques. L’emballage vide pèse ${e} g. Le colis complet pèse ${nf(T)} g. On note _x la masse d’un article, en grammes.`,
      q: [
        M('Régler la masse d’un article pour retrouver la masse du colis.', [G(S('Masse', 0, 500, 50, 0, 'g'), 'Plus léger', 'Plus lourd')], objet(balance({ ic: ARTICLES[f].b[0], n, e, T, u: 'g' })), (x) => x === m, `${n} × ${m} + ${e} = ${nf(T)}`, 'Le colis n’a pas la bonne masse.'),
        C('Quelle égalité traduit la situation ?', `${n}_x + ${e} = ${nf(T)}`, [`${n}_x = ${nf(T)} + ${e}`, `_x + ${e} = ${nf(T)}`, `${e}_x + ${n} = ${nf(T)}`], `Les ${n} articles pèsent ${n}_x. On ajoute l'emballage.`, 'Écrire la masse des articles, puis ajouter celle de l’emballage.'),
        N(`Quelle est la masse des ${n} articles réunis, sans l'emballage ?`, T - e, `${nf(T)} − ${e} = ${nf(T - e)}`, 'Retirer la masse de l’emballage.', { unit: 'g' }),
        N('Calculer la masse d’un article.', m, `{${nf(T - e)}|${n}} = ${m}`, `Partager la masse obtenue entre les ${n} articles.`, { unit: 'g' })
      ]
    };
  },
  l_ineq: (c, f) => {
    const v = R(...c.service.v) + 4, d = pick([2, 3]), k = R(6, 9), F = d * k, w = v - d;
    return {
      t: 'Choisir un abonnement',
      s: `Sans abonnement, un service est facturé ${v} € ${c.service.par}. Avec un abonnement de ${F} €, il n’est plus facturé que ${w} € ${c.service.par}.`,
      q: [
        M(`Trouver le plus petit nombre entier pour lequel l'abonnement est moins cher.`, [G(S(maj(c.service.u), 0, 15, 1, 0), `Retirer ${un(c.service.u)}`, `Ajouter ${un(c.service.u)}`)], objet(panier({ ic: UNITES[f], prix: () => '+ 1', max: 15, lieu: maj(c.service.u), caisses: [{ t: 'Sans abonnement', v: (x) => v * x }, { t: 'Avec abonnement', v: (x) => F + w * x }] })), (x) => x === k + 1, `Pour ${k + 1} ${c.service.u} : ${v * (k + 1)} € sans abonnement et ${F + w * (k + 1)} € avec.`, 'Comparer les deux prix affichés, puis ajouter ou retirer une unité.'),
        X(`Calculer les deux prix pour ${k} ${c.service.u}.`, (g) => [`Sans abonnement : ${g(v * k)} €`, `Avec abonnement : ${g(F + w * k)} €`], `${v} × ${k} = ${v * k}<br>${F} + ${w} × ${k} = ${F + w * k}`, 'Ne pas oublier le prix de l’abonnement dans le second calcul.'),
        N(`Combien l'abonnement fait-il économiser ${c.service.par} ?`, d, `${v} − ${w} = ${d}`, 'Comparer les deux tarifs.', { unit: '€' }),
        C('Quelle condition doit vérifier le nombre _x pour que l’abonnement soit moins cher ?', `${F} + ${w}_x < ${v}_x`, [`${F} + ${w}_x > ${v}_x`, `${F} + ${v}_x < ${w}_x`, `${F} + ${w}_x = ${v}_x`], `Le prix avec abonnement, ${F} + ${w}_x, doit être plus petit que le prix sans abonnement, ${v}_x.`, 'Écrire les deux prix avec _x, puis les comparer.')
      ]
    };
  },
  l_syst: (c) => {
    const s = c.service, v = R(...s.v) + 2, d = Math.max(pick([1, 2]), Math.round(v / 6)), x0 = R(3, 6), f1 = Math.max(R(...s.f), d * x0 + 2), w = v + d, f2 = f1 - d * x0, y = (k: number) => f1 + v * k, z = (k: number) => f2 + w * k, mx = Math.ceil(z(8) / 50) * 50;
    return {
      t: 'Comparer deux offres',
      s: `${tarif(c, f1, v).replace('.', '')} : c’est l’offre A. L’offre B vient d’${s.autre.replace(/^une? /, (m) => m)} : ${f2} € au départ, puis ${w} € ${s.par}.`,
      q: [
        M('Trouver le nombre pour lequel les deux offres ont le même prix.', [S(maj(s.u), 0, 8, 1, 0)], { h: 210, d: (x) => plan({ x1: 8, y1: mx, px: 1, py: mx / 5, xn: s.u, yn: 'prix (€)' }, (X, Y) => trait(X, Y, [[0, y(0)], [8, y(8)]], K[1]) + trait(X, Y, [[0, z(0)], [8, z(8)]], K[2]) + ln(X(x), Y(0), X(x), Y(mx), K[4], 2, '5 4')), b: (x) => `Offre A : <b>${y(x)} €</b>. Offre B : <b>${z(x)} €</b>` }, (x) => x === x0, `Pour ${x0} ${s.u}, les deux offres coûtent ${y(x0)} €.`, 'Les deux prix sont encore différents.'),
        X(`On note _x le nombre ${de(s.u)} et _y le prix. Écrire le prix de chaque offre.`, (g) => [`Offre A : _y = ${g(v)}_x + ${g(f1)}`, `Offre B : _y = ${g(w)}_x + ${g(f2)}`], `Offre A : _y = ${v}_x + ${f1}. Offre B : _y = ${w}_x + ${f2}.`, `Le prix ${s.par} est multiplié par _x. La somme de départ est ajoutée une seule fois.`),
        N(`Calculer le prix de l'offre B pour ${x0 + 2} ${s.u}.`, z(x0 + 2), `${w} × ${x0 + 2} + ${f2} = ${z(x0 + 2)}`, 'Utiliser l’écriture de l’offre B.', { unit: '€' }),
        C(`Quelle offre choisir pour ${x0 + 2} ${s.u} ?`, `L'offre A, car elle coûte ${y(x0 + 2)} €`, [`L'offre B, car elle coûte ${z(x0 + 2)} €`, 'L’offre B, car sa somme de départ est plus petite', 'Les deux offres coûtent le même prix'], `Offre A : ${y(x0 + 2)} €. Offre B : ${z(x0 + 2)} €.`, 'Calculer le prix de l’offre A pour la même quantité.')
      ]
    };
  },
  /* ---------- fonctions ---------- */
  n_fonction: (c, f) => {
    const p = R(...c.b.prix), n = R(6, 9);
    return {
      t: 'Le logiciel de caisse',
      s: `Un logiciel calcule le prix d’une commande ${de(c.b.des)}. On saisit le nombre d’articles et le prix s’affiche.`,
      q: [
        M(`Composer une commande qui coûte ${n * p} €.`, [G(S('Articles', 0, 10, 1, 0), 'Retirer un article', 'Ajouter un article')], objet(panier({ ic: ARTICLES[f].b[0], prix: () => '+ 1', max: 10, lignes: (x) => ['Nombre saisi', `${x} article${x > 1 ? 's' : ''}`], caisses: [{ t: 'Prix', v: (x) => p * x }] })), (x) => x === n, `${n} × ${p} = ${n * p}`, `Le prix affiché n'est pas de ${n * p} €.`),
        N('Retrouver le prix d’un seul article.', p, `{${n * p}|${n}} = ${p}`, 'Diviser un prix affiché par le nombre d’articles.', { unit: '€' }),
        N('Quel prix s’affiche pour 3 articles ?', 3 * p, `3 × ${p} = ${3 * p}`, 'Multiplier le nombre d’articles par le prix d’un article.', { unit: '€' }),
        C(`Un matin, on saisit deux fois 4 articles. Le logiciel affiche ${4 * p} €, puis ${4 * p + 3} €. Que faut-il en conclure ?`, 'Il est en panne : une même saisie doit donner un seul prix', ['Il fonctionne : le prix augmente avec le nombre d’articles', 'Il fonctionne : deux saisies donnent toujours deux prix', 'Il est en panne : tous les prix devraient être égaux'], 'Pour un nombre d’articles donné, il doit y avoir un seul prix.', 'Comparer ce qui a été saisi, puis ce qui s’est affiché.')
      ]
    };
  },
  b_fgraph: (c) => {
    const u = c.courbe.pas, V = [1, 2, 3, 4, 5, 4, 3, 2, 1].map((z) => z * u), g = brisee(V), o = { x1: 8, y1: 6 * u, px: 1, py: u, xn: 'heures', yn: c.courbe.y };
    return {
      t: 'Un relevé sur 8 heures',
      s: `La courbe donne ${c.courbe.de} pendant 8 heures. Elle monte, puis elle descend.`,
      f: fig(o, (X, Y) => trait(X, Y, V.map((y, x) => [x, y]))),
      q: [
        M(`Trouver le second moment où ${c.courbe.nom} est ${c.courbe.egal} à ${nf(3 * u)}.`, [S('Temps', 0, 8, 0.5, 2, 'h')], { h: 210, d: (x) => plan(o, (X, Y) => trait(X, Y, V.map((y, k) => [k, y])) + lecture(X, Y, x, g(x))), b: (x) => `Après <b>${nf(x)} h</b> : <b>${nf(g(x))} ${c.courbe.u}</b>` }, (x) => x === 6, `Après 6 heures, ${c.courbe.nom} est de nouveau ${c.courbe.egal} à ${nf(3 * u)}.`, `Chercher sur la partie de la courbe qui descend.`),
        N(`Lire ${c.courbe.nom} après 4 heures.`, 5 * u, `Le point de la courbe situé au-dessus de 4 est à la hauteur ${nf(5 * u)}.`, 'Partir de 4 sur l’axe horizontal, monter jusqu’à la courbe, puis lire à gauche.', { unit: c.courbe.u }),
        N(`Quel est le premier moment où ${c.courbe.nom} est ${c.courbe.egal} à ${nf(3 * u)} ?`, 2, `La courbe passe à la hauteur ${nf(3 * u)} une première fois après 2 heures.`, 'Partir de la valeur sur l’axe vertical.', { unit: 'h' }),
        C('À un moment donné, combien de valeurs peut-on lire sur la courbe ?', 'Une seule', ['Deux', 'Trois', 'Cela dépend du moment'], 'À chaque instant correspond un seul point de la courbe.', 'Tracer en pensée une droite verticale.')
      ]
    };
  },
  fonctions: (c, fil) => {
    const s = c.service, f = R(...s.f), v = R(...s.v), x0 = R(6, 9);
    return {
      t: 'Retrouver un tarif',
      s: `On ne connaît pas le tarif d’un prestataire, mais on dispose de trois factures : ${f + v} € pour ${unSeul(s.u)}, ${f + 2 * v} € pour 2 ${s.u} et ${f + 3 * v} € pour 3 ${s.u}.`,
      q: [
        N('De combien le prix augmente-t-il d’une facture à la suivante ?', v, `${f + 2 * v} − ${f + v} = ${v}`, 'Comparer deux factures qui se suivent.', { unit: '€' }),
        C('Quelle règle permet de calculer le prix à partir du nombre _x ?', `${v}_x + ${f}`, [`${f}_x + ${v}`, `${f + v}_x`, `_x + ${f + v}`], `Pour _x = 1 : ${v} × 1 + ${f} = ${f + v}. Pour _x = 2 : ${v} × 2 + ${f} = ${f + 2 * v}.`, 'Tester chaque règle avec les trois factures.'),
        M(`Trouver le nombre qui correspond à une facture de ${f + v * x0} €.`, [G(S(maj(s.u), 0, 10, 1, 0), `Retirer ${un(s.u)}`, `Ajouter ${un(s.u)}`)], objet(panier({ ic: UNITES[fil], prix: () => `${v} €`, max: 10, lieu: maj(s.u), lignes: (x) => [`Somme fixe : ${f} €`, `${x} × ${v} €`], caisses: [{ t: 'Facture', v: (x) => f + v * x }] })), (x) => x === x0, `${v} × ${x0} + ${f} = ${f + v * x0}`, 'Le montant n’est pas le bon.'),
        N(`Calculer le prix pour 10 ${s.u}.`, f + 10 * v, `${v} × 10 + ${f} = ${f + 10 * v}`, 'Remplacer _x par 10 dans la règle.', { unit: '€' })
      ]
    };
  },
  l_varia: (c) => {
    const u = c.courbe.pas, V = [3, 1, 2, 4, 6, 5, 2].map((z) => z * u), g = brisee(V), o = { x1: 6, y1: 7 * u, px: 1, py: u, xn: 'heures', yn: c.courbe.y };
    return {
      t: 'Décrire un relevé en quelques mots',
      s: `Un autre jour, on relève ${c.courbe.de} pendant 6 heures. On veut résumer la courbe en quelques phrases courtes.`,
      f: fig(o, (X, Y) => trait(X, Y, V.map((y, x) => [x, y]))),
      q: [
        M(`Avancer jusqu’au moment où ${c.courbe.nom} est au plus haut.`, [S('Temps', 0, 6, 1, 0, 'h')], { h: 210, d: (x) => plan(o, (X, Y) => trait(X, Y, V.map((y, k) => [k, y])) + lecture(X, Y, x, g(x))), b: (x) => `Après <b>${x} h</b> : <b>${nf(g(x))} ${c.courbe.u}</b>` }, (x) => x === 4, `La plus grande valeur, ${nf(6 * u)}, est atteinte après 4 heures.`, 'La courbe passe plus haut à un autre moment.'),
        N(`À quel moment ${c.courbe.nom} est-${c.courbe.egal === 'égale' ? 'elle' : 'il'} au plus bas ?`, 1, 'Le point le plus bas de la courbe est au-dessus de 1.', 'Chercher le point le plus bas.', { unit: 'h' }),
        X('Compléter le résumé.', (h) => [`De 0 h à 1 h, ${c.courbe.nom} ${h.s('diminue', ['augmente', 'diminue', 'ne change pas'])}.`, `De 1 h à 4 h, ${c.courbe.nom} ${h.s('augmente', ['augmente', 'diminue', 'ne change pas'])}.`, `De 4 h à 6 h, ${c.courbe.nom} ${h.s('diminue', ['augmente', 'diminue', 'ne change pas'])}.`], 'La courbe descend, puis monte, puis descend.', 'Suivre la courbe de gauche à droite.')
      ]
    };
  },
  l_resg: (c) => {
    const u = c.courbe.pas, g = (x: number) => (5 - ((x - 3) ** 2) / 2) * u, o = { x1: 6, y1: 6 * u, px: 1, py: u, xn: 'heures', yn: c.courbe.y }, P = ech(g, 0, 6);
    return {
      t: 'À quel moment ?',
      s: `La courbe donne ${c.courbe.de} pendant 6 heures. ${c.courbe.seuil.replace('§', `${nf(3 * u)}${c.courbe.u === '°C' ? ' °C' : ''}`)}`,
      q: [
        M(`Placer la droite horizontale à la hauteur ${nf(3 * u)}.`, [S('Hauteur', 0, 6 * u, u, 6 * u)], { h: 210, d: (h) => plan(o, (X, Y) => trait(X, Y, P) + ln(44, Y(h), X(6), Y(h), K[4], 2.5) + [-1, 1].map((e) => { const x = 3 + e * Math.sqrt(Math.max(0, 2 * (5 - h / u))); return h <= 5 * u && x >= 0 && x <= 6 ? ln(X(x), Y(h), X(x), Y(0), K[2], 2, '5 4') + ci(X(x), Y(h), 5, K[2]) : ''; }).join('')), b: (h) => `Hauteur : <b>${nf(h)}</b>` }, (h) => Math.abs(h - 3 * u) < 1e-6, `La droite coupe la courbe en deux points : ${c.courbe.nom} est ${c.courbe.egal} à ${nf(3 * u)} à deux moments.`, 'La droite n’est pas à la bonne hauteur.'),
        X(`Lire les deux moments où ${c.courbe.nom} est ${c.courbe.egal} à ${nf(3 * u)}.`, (h) => [`Premier moment : ${h(1)} h`, `Second moment : ${h(5)} h`], 'Les points d’intersection sont au-dessus de 1 et de 5.', 'Descendre des points d’intersection jusqu’à l’axe horizontal.'),
        N(`La droite est placée à la hauteur ${nf(6 * u)}. Combien de fois coupe-t-elle la courbe ?`, 0, `La plus grande valeur est ${nf(5 * u)} : la courbe n'atteint pas cette hauteur.`, 'Comparer cette hauteur au point le plus haut de la courbe.')
      ]
    };
  },
  affine_coef: (_c, g) => {
    const [o, par1, u, plus, v, f] = par<[string, string, string, string, number, number]>(g, [
      ['La location d’une perceuse est facturée', 'jour', 'jours', 'quand la location dure un jour de plus', R(7, 9), R(3, 6)],
      ['L’impression d’étiquettes est facturée', 'lot', 'lots', 'quand on commande un lot de plus', R(4, 6), R(7, 9)],
      ['L’envoi d’un colis est facturé', 'kilogramme', 'kilogrammes', 'quand le colis pèse un kilogramme de plus', R(2, 3), R(4, 8)],
      ['La livraison du pain est facturée', 'kilomètre', 'kilomètres', 'quand la distance augmente d’un kilomètre', R(1, 2), R(5, 9)],
      ['La location de béquilles est facturée', 'semaine', 'semaines', 'quand la location dure une semaine de plus', R(3, 5), R(6, 10)]
    ]), mx = Math.ceil((f + 4 * v + 4) / 10) * 10;
    return {
      t: 'Trois factures pour retrouver un tarif',
      s: `${o} avec une somme fixe, puis un prix par ${par1}. Trois factures sont connues : ${f + v} € pour ${unSeul(u)}, ${f + 2 * v} € pour 2 ${u} et ${f + 3 * v} € pour 3 ${u}.`,
      q: [
        M('Régler les deux prix pour que la droite passe par les trois factures.', [S(`Prix par ${par1}`, 0, 10, 1, 1, '€'), S('Somme fixe', 0, 10, 1, 0, '€')], { h: 210, d: (a, b) => plan({ x1: 4, y1: mx, px: 1, py: mx / 5, xn: u, yn: 'prix (€)' }, (X, Y) => trait(X, Y, [[0, b], [Math.min(4, a ? (mx - b) / a : 4), Math.min(mx, b + 4 * a)]]) + [1, 2, 3].map((x) => ci(X(x), Y(f + v * x), 6, K[2])).join('')), b: (a, b) => `Prix : <b>${a}</b> × _x + <b>${b}</b>` }, (a, b) => a === v && b === f, `La droite passe par les trois points avec ${v} € par ${par1} et une somme fixe de ${f} €.`, 'La droite ne passe pas par les trois points.'),
        N(`De combien le prix augmente-t-il ${plus} ?`, v, `${f + 2 * v} − ${f + v} = ${v}`, 'Comparer deux factures qui se suivent.', { unit: '€' }),
        N('Quelle est la somme fixe ?', f, `${f + v} − ${v} = ${f}`, `Retirer le prix d’${unSeul(u)} à la première facture.`, { unit: '€' }),
        N(`Calculer le prix pour 10 ${u}.`, f + 10 * v, `${v} × 10 + ${f} = ${f + 10 * v}`, 'Ne compter la somme fixe qu’une fois.', { unit: '€' })
      ]
    };
  },
  fct_sens: (_c, f) => {
    const [s, V, T, u] = par(f, [
      ['Une cuve contient 60 L de liquide de coupe. Une pompe change cette quantité de façon régulière.', 60, 12, 'L'],
      ['Un distributeur contient 40 L d’eau. La quantité d’eau change de façon régulière pendant une journée de vente.', 40, 8, 'L'],
      ['Un réservoir de chasse d’eau de 30 L se vide ou se remplit de façon régulière.', 30, 10, 'L'],
      ['Une marmite contient 24 L de soupe. Le service change cette quantité de façon régulière.', 24, 8, 'L'],
      ['Une baignoire de soin contient 90 L d’eau. Son contenu change de façon régulière.', 90, 9, 'L']
    ] as [string, number, number, string][]);
    const a = V / T, pa = 1;
    return {
      t: 'Remplir ou vider',
      s: `${s} Après _t minutes, la quantité est _a × _t + ${V}.`,
      q: [
        M(`Choisir _a pour que le contenu soit nul après ${T} minutes.`, [S('Nombre _a', -12, 4, pa, 2)], { h: 210, d: (x) => plan({ x1: 12, y1: V * 1.5, px: 2, py: V / 2, xn: 'minutes', yn: `quantité (${u})` }, (X, Y) => { const t = x < 0 ? Math.min(12, -V / x) : x > 0 ? Math.min(12, (V * 0.5) / x) : 12; return trait(X, Y, [[0, V], [t, V + x * t]]); }), b: (x) => `Chaque minute : <b>${x > 0 ? '+ ' : x < 0 ? '− ' : ''}${Math.abs(x)} ${u}</b>` }, (x) => x === -a, `${V} − ${a} × ${T} = 0. Le nombre _a est négatif, car le contenu diminue.`, `Le contenu n'est pas nul après ${T} minutes.`),
        N(`Quelle quantité s'écoule alors chaque minute ?`, a, `{${V}|${T}} = ${a}`, `Partager ${V} ${u} en ${T} minutes.`, { unit: u }),
        X('Compléter.', (h) => [`Quand _a est négatif, la quantité ${h.s('diminue', ['augmente', 'diminue', 'ne change pas'])}.`, `Quand _a est positif, la quantité ${h.s('augmente', ['augmente', 'diminue', 'ne change pas'])}.`, `Quand _a est nul, la quantité ${h.s('ne change pas', ['augmente', 'diminue', 'ne change pas'])}.`], 'Le signe de _a indique si la droite monte ou descend.', 'Revenir à la figure et essayer plusieurs valeurs.')
      ]
    };
  },
  l_carre: (_c, f) => {
    const [o, a] = par(f, [['une zone de stockage', 3], ['un espace de présentation', 4], ['une salle d’archives', 3], ['une terrasse de restaurant', 5], ['une salle de rééducation', 4]] as [string, number][]);
    return {
      t: 'Doubler le côté d’un sol carré',
      s: `Le sol carré d’${o} est recouvert de dalles de 1 m de côté. Le côté du carré mesure ${a} m. On veut doubler ce côté.`,
      q: [
        M(`Régler le côté sur le double de ${a} m et observer le nombre de dalles.`, [S('Côté', 1, 10, 1, a, 'm')], { h: 190, d: (x) => Array.from({ length: x * x }, (_, k) => rc(85 + (k % x) * 17, 176 - (Math.floor(k / x) + 1) * 17, 16, 16, k % x < a && k < a * x ? K[1] : CL[1], 1, 1, K[1])).join(''), b: (x) => `Côté : ${x} m. Dalles : <b>${x * x}</b>` }, (x) => x === 2 * a, `Avec un côté de ${2 * a} m, il faut ${4 * a * a} dalles.`, `Le double de ${a} est une autre valeur.`),
        N(`Combien faut-il de dalles pour un côté de ${a} m ?`, a * a, `${a} × ${a} = ${a * a}`, 'Multiplier le nombre de rangées par le nombre de dalles d’une rangée.'),
        N('Par combien le nombre de dalles est-il multiplié quand le côté double ?', 4, `{${4 * a * a}|${a * a}} = 4`, 'Diviser le second nombre de dalles par le premier.'),
        N('Combien faut-il de dalles pour un côté de 11 m ?', 121, '11 × 11 = 121', 'Appliquer la même règle.')
      ]
    };
  },
  /* ---------- statistiques ---------- */
  frequence: (_c, f) => {
    const [A, B, q, a, n, b, m] = par(f, [
      ['La machine A', 'La machine B', 'pièces défectueuses', 7, 50, 9, 100],
      ['La caisse A', 'La caisse B', 'erreurs de rendu', 3, 25, 9, 100],
      ['Le service A', 'Le service B', 'dossiers incomplets', 8, 40, 15, 100],
      ['Le fournisseur A', 'Le fournisseur B', 'livraisons en retard', 3, 20, 12, 100],
      ['L’équipe A', 'L’équipe B', 'visites annulées', 9, 50, 14, 100]
    ] as [string, string, string, number, number, number, number][]);
    const tot = q.startsWith('pièces') ? 'pièces' : q.startsWith('erreurs') ? 'passages en caisse' : q.startsWith('dossiers') ? 'dossiers' : q.startsWith('livraisons') ? 'livraisons' : 'visites';
    return {
      t: 'Comparer deux résultats',
      s: `${A} compte ${a} ${q} sur ${n} ${tot}. ${B} compte ${b} ${q} sur ${m} ${tot}. Une personne compare seulement ${a} et ${b}.`,
      q: [
        M(`${A} garde la même proportion. Régler son nombre de ${q} sur ${m} ${tot}.`, [G(S(maj(q), 0, 30, 1, a), 'Retirer', 'Ajouter')], objet(groupes({ a, n, m })), (x) => x === (a * m) / n, `${m} est égal à ${nf(m / n)} × ${n}, donc ${nf(m / n)} × ${a} = ${(a * m) / n}.`, `Chercher par combien il faut multiplier ${n} pour obtenir ${m}.`),
        N(`Pour A, diviser le nombre de ${q} par le nombre total.`, a / n, `{${a}|${n}} = ${nf(a / n)}`, 'Le nombre total se place en bas.'),
        N('Pour B, faire le même calcul.', b / m, `{${b}|${m}} = ${nf(b / m)}`, 'Le nombre total se place en bas.'),
        C('Que peut-on conclure ?', `${A} a le moins bon résultat, avec ${nf((a / n) * 100)} ${q} pour 100 ${tot}`, [`${B} a le moins bon résultat, avec ${b} ${q} pour 100 ${tot}`, 'Les deux résultats sont identiques', 'On ne peut pas comparer, car les totaux sont différents'], `${nf(a / n)} est plus grand que ${nf(b / m)}.`, 'Comparer les deux quotients, et non les deux nombres de départ.')
      ]
    };
  },
  l_classes: (c) => {
    const z = c.serie, w = z.w, v = [0.1, 0.3, 0.5, 0.6, 0.8, 1.05, 1.15, 1.2, 1.3, 1.45, 1.5, 1.6, 1.7, 1.8, 1.95, 2.1, 2.25, 2.4, 2.6, 2.9].map((t) => z.debut + t * w), fin = z.debut + 3 * w;
    return {
      t: 'Trop de valeurs différentes',
      s: `On relève ${z.de} pour 20 ${z.ind}, en ${z.u === '€' ? 'euros' : 'minutes'}. Presque toutes les valeurs sont différentes. On décide de les regrouper.`,
      q: [
        M('Regrouper les valeurs pour obtenir exactement 3 groupes de même largeur.', [S('Largeur d’un groupe', w / 2, 1.5 * w, w / 2, w / 2, z.u)], { h: 210, d: (L) => plan({ x0: z.debut, x1: fin, y1: 12, px: w, py: 2, xn: z.u, yn: z.ind }, (X, Y) => { let b = ''; for (let g = z.debut; g < fin - 1e-9; g += L) { const n = v.filter((y) => y >= g && y < g + L).length; b += rc(X(g), Y(n), X(g + L) - X(g), Y(0) - Y(n), K[1], 0.8, 0); } return b; }), b: (L) => `Nombre de groupes : <b>${Math.round((3 * w) / L)}</b>` }, (L) => L === w, `Avec une largeur de ${w}, on obtient 3 groupes.`, 'Compter les rectangles.'),
        X(`Lire le nombre de ${z.ind} dans chaque groupe.`, (g) => [`Premier groupe : ${g(5)}`, `Deuxième groupe : ${g(10)}`, `Troisième groupe : ${g(5)}`], 'La hauteur de chaque rectangle donne la réponse : 5, 10 et 5.', 'Régler la largeur sur 3 groupes, puis lire la hauteur des rectangles.'),
        N(`Quel nombre est au milieu du deuxième groupe, qui va de ${z.debut + w} à ${z.debut + 2 * w} ?`, z.debut + 1.5 * w, `{${z.debut + w} + ${z.debut + 2 * w}|2} = ${nf(z.debut + 1.5 * w)}`, 'Additionner les deux limites, puis diviser par 2.'),
        C(`Dans quel groupe compter la valeur ${z.debut + w} pour ne la compter qu'une fois ?`, `Dans le groupe qui commence à ${z.debut + w}`, [`Dans le groupe qui finit à ${z.debut + w}`, 'Dans les deux groupes', 'Dans aucun groupe'], 'Par convention, un groupe contient sa première limite, mais pas la dernière.', 'Une règle fixe évite de compter deux fois une valeur : le début du groupe est compris.')
      ]
    };
  },
  moy_pond: (c) => {
    const z = c.petits, a = 4, b = z.min, n = pick([6, 8]), m = 2, T = n * a + m * b;
    return {
      t: 'Une moyenne trop rapide',
      s: `${z.phrase} On trouve ${n} fois la valeur ${a} et ${m} fois la valeur ${b}. Une personne calcule la moyenne de ${a} et de ${b}, sans tenir compte du nombre de fois.`,
      q: [
        M(`Trouver combien de fois il faudrait la valeur ${b} pour que la moyenne soit égale à ${nf((a + b) / 2)}.`, [G(S(`Nombre de fois ${b}`, 0, 12, 1, m), 'Retirer une valeur', 'Ajouter une valeur')], objet(equilibre({ a, b, n, lib: z.nom })), (x) => x === n, `La moyenne est au milieu seulement si les deux valeurs apparaissent autant de fois : ${n} fois chacune.`, 'La moyenne n’est pas la bonne.'),
        N('Calculer la somme de toutes les valeurs relevées.', T, `${n} × ${a} + ${m} × ${b} = ${T}`, 'Chaque valeur compte autant de fois qu’elle apparaît.'),
        N('Combien de valeurs a-t-on relevées ?', n + m, `${n} + ${m} = ${n + m}`, 'Additionner les deux nombres de fois.'),
        N('Calculer la vraie moyenne.', T / (n + m), `{${T}|${n + m}} = ${nf(T / (n + m))}`, 'Diviser la somme par le nombre de valeurs.', { tol: 0.005 })
      ]
    };
  },
  mediane: (c) => {
    const z = c.serie, q = Math.round(z.w / 4), V = [2, 4, 5, 7, 9].map((k) => z.debut + k * q), S4 = V.slice(0, 4).reduce((a, b) => a + b, 0), L = V[4] + 4 * z.w;
    return {
      t: 'Une valeur très éloignée',
      s: `On relève ${z.de} pour 5 ${z.ind} : ${V.map((v) => nf(v)).join(' ; ')} (en ${z.u === '€' ? 'euros' : 'minutes'}). Un nouveau relevé remplace la dernière valeur par ${nf(L)}.`,
      q: [
        M('Régler la dernière valeur sur celle du nouveau relevé et observer les deux repères.', [S('Dernière valeur', V[4], L, z.w, V[4])], { h: 130, d: (x) => { const X = (v: number) => 20 + ((v - z.debut) / (L - z.debut)) * 298; const moy = (S4 + x) / 5; return ln(20, 80, 318, 80, K[0], 2.5) + [...V.slice(0, 4), x].map((v) => ci(X(v), 80, 7, K[1])).join('') + ln(X(V[2]), 46, X(V[2]), 96, K[3], 3) + tt(X(V[2]), 40, 'milieu', K[3], 13) + ln(X(moy), 66, X(moy), 112, K[2], 3) + tt(X(moy), 126, 'moyenne', K[2], 13); }, b: (x) => `Moyenne : <b>${nf(rnd((S4 + x) / 5, 2))}</b>. Valeur du milieu : <b>${nf(V[2])}</b>` }, (x) => x === L, 'La moyenne a beaucoup changé. La valeur du milieu est restée la même.', 'Continuer jusqu’à la valeur du nouveau relevé.'),
        N('Quelle est la valeur du milieu de la série rangée ?', V[2], `Deux valeurs sont plus petites et deux valeurs sont plus grandes que ${nf(V[2])}.`, 'Il doit y avoir autant de valeurs avant qu’après.'),
        N('Calculer l’écart entre la plus grande et la plus petite valeur du premier relevé.', V[4] - V[0], `${nf(V[4])} − ${nf(V[0])} = ${nf(V[4] - V[0])}`, 'Soustraire la plus petite valeur à la plus grande.')
      ]
    };
  },
  l_quart: (c) => {
    const z = c.serie, e = Math.round(z.w / 4), V = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 14].map((k) => z.debut + k * e);
    return {
      t: 'Le premier quart',
      s: `On relève ${z.de} pour 12 ${z.ind}. Les valeurs sont rangées dans l’ordre croissant. On s’intéresse au quart des ${z.ind} qui a les plus petites valeurs.`,
      f: tab([['Rang', [1, 2, 3, 4, 5, 6]], ['Valeur', V.slice(0, 6).map((v) => nf(v))], ['Rang', [7, 8, 9, 10, 11, 12]], ['Valeur', V.slice(6).map((v) => nf(v))]]),
      q: [
        M('Colorier exactement un quart des valeurs, en partant de la plus petite.', [S('Valeurs coloriées', 0, 12, 1, 0)], { h: 80, d: (x) => V.map((v, k) => rc(10 + k * 27, 24, 25, 32, k < x ? K[3] : CL[5], 1, 4) + tt(22.5 + k * 27, 45, nf(v), k < x ? '#fff' : K[0], 11)).join(''), b: (x) => `Valeurs coloriées : <b>${x}</b> sur 12` }, (x) => x === 3, 'Un quart de 12 valeurs, c’est 3 valeurs.', 'Chercher un quart de 12.'),
        N('Quelle est la 3<sup>e</sup> valeur de la série ?', V[2], `La 3<sup>e</sup> valeur est ${nf(V[2])} : 3 valeurs sur 12 sont inférieures ou égales à elle.`, 'Lire la série dans l’ordre.'),
        N('Combien de valeurs représentent trois quarts de la série ?', 9, '{3|4} × 12 = 9', 'Prendre trois fois un quart de 12.'),
        N('Quelle est la 9<sup>e</sup> valeur de la série ?', V[8], `La 9<sup>e</sup> valeur est ${nf(V[8])}.`, 'Lire la série dans l’ordre.')
      ]
    };
  },
  l_ecart: (c) => {
    const z = c.duo, e = z.u === 'mm' || z.u === '°C' ? 0.1 : z.u === 'g' ? 2 : z.u === 'min' ? 1 : 1, A = [-1, 0, 0, 0, 1].map((k) => rnd(z.m + k * e, 2)), B = [-3, -1, 0, 1, 3].map((k) => rnd(z.m + k * e, 2));
    return {
      t: 'Même moyenne, mais…',
      s: `${z.phrase} Les deux séries ont la même moyenne : ${nf(z.m)} ${z.u}. Il faut pourtant en choisir une.`,
      f: tab([[z.A, A.map((v) => nf(v))], [z.B, B.map((v) => nf(v))]]),
      q: [
        M('Resserrer les points orange jusqu’à ce que les deux séries soient aussi regroupées.', [S('Écartement de B', 0, 3, 1, 3)], { h: 130, d: (x) => ln(20, 50, 318, 50, K[5], 2) + ln(20, 100, 318, 100, K[5], 2) + ln(169, 16, 169, 120, K[0], 2, '4 4') + tt(28, 32, 'A', K[1], 15) + tt(28, 84, 'B', K[2], 15) + [-1, 0, 1].map((k) => ci(169 + k * 42, 50, 8, K[1], 0.8)).join('') + [-1, -0.34, 0, 0.34, 1].map((k) => ci(169 + k * x * 42, 100, 8, K[2], 0.8)).join(''), b: (x) => `Écart entre les points extrêmes de B : <b>${nf(rnd(2 * x * e, 2))} ${z.u}</b>` }, (x) => x === 1, `Les points extrêmes des deux séries ont alors le même écart : ${nf(2 * e)} ${z.u}.`, 'Comparer la position des points extrêmes.'),
        X('Calculer l’écart entre la plus grande et la plus petite valeur de chaque série.', (g) => [`${z.A} : ${g(rnd(2 * e, 2))} ${z.u}`, `${z.B} : ${g(rnd(6 * e, 2))} ${z.u}`], `${nf(A[4])} − ${nf(A[0])} = ${nf(2 * e)} et ${nf(B[4])} − ${nf(B[0])} = ${nf(6 * e)}`, 'Lire les valeurs dans le tableau.'),
        C('Quelle série est la plus régulière ?', `${z.A}, car ses valeurs sont plus proches les unes des autres`, [`${z.B}, car ses valeurs sont plus variées`, `${z.A}, car sa moyenne est plus grande`, `${z.B}, car sa plus grande valeur est plus élevée`], 'Les moyennes sont égales. La différence vient de l’écart entre les valeurs.', 'Comparer les deux écarts calculés.')
      ]
    };
  },
  /* ---------- géométrie ---------- */
  pythagore: (c) => {
    const d = c.droit, e = d.e, k = pick([2, 3, 4]) * e, [a, b, h] = [3 * k, 4 * k, 5 * k];
    return {
      t: 'Une longueur à prévoir',
      s: `${d.phrase} On connaît deux longueurs : ${d.h}, ${a} ${d.u} ; ${d.b}, ${b} ${d.u}. Ces deux côtés forment un angle droit. On cherche la ${d.hyp}.`,
      q: [
        origine('pythagore', { c: 'Pour comprendre, construire un carré sur chaque côté d’un triangle plus petit. Ouvrir l’angle jusqu’à ce que le grand carré ait la même aire que les deux petits réunis.' }),
        X('Calculer le carré de chacune des deux longueurs connues, puis leur somme.', (g) => [`${a}² = ${g(a * a)}`, `${b}² = ${g(b * b)}`, `Somme : ${g(h * h)}`], `${a}² = ${nf(a * a)} et ${b}² = ${nf(b * b)}<br>${nf(a * a)} + ${nf(b * b)} = ${nf(h * h)}`, 'Le carré d’un nombre est ce nombre multiplié par lui-même.'),
        N(`Le carré de la longueur cherchée est égal à cette somme. Calculer la ${d.hyp}.`, h, `${h} × ${h} = ${nf(h * h)}, donc la longueur est ${h} ${d.u}.`, `Chercher le nombre positif dont le carré est ${nf(h * h)}.`, { unit: d.u })
      ]
    };
  },
  l_pythrec: (c) => ({
    t: 'Vérifier un angle avec un mètre',
    s: `${c.equerre} Sur un côté, on marque un point à 3 m du coin. Sur l’autre côté, on marque un point à 4 m du coin. On mesure ensuite la distance entre ces deux points.`,
    q: [
      origine('l_pythrec', {}),
      X('Calculer les deux quantités à comparer pour une distance de 5 m.', (g) => [`3² + 4² = ${g(25)}`, `5² = ${g(25)}`], '9 + 16 = 25 et 5 × 5 = 25', 'Calculer chaque carré.'),
      N('Calculer le carré de 4,8.', 23.04, '4,8 × 4,8 = 23,04', 'Multiplier 4,8 par lui-même.'),
      C('On mesure une distance de 4,8 m. Que peut-on dire de l’angle ?', 'L’angle n’est pas droit, car 23,04 est différent de 25', ['L’angle est droit, car 4,8 est proche de 5', 'L’angle est droit, car 4,8 est plus grand que 4', 'On ne peut rien dire sans équerre'], 'Pour un angle droit, le carré de la distance doit être égal à 25.', 'Comparer les deux nombres calculés.')
    ]
  }),
  b_thales: (_c, f) => {
    const [o, k] = par(f, [['la cheminée d’une usine', 4], ['l’enseigne d’un magasin', 3], ['le mât devant une mairie', 5], ['la façade d’un hôtel', 6], ['le pignon d’une crèche', 3]] as [string, number][]);
    return {
      t: 'Une hauteur mesurée avec une ombre',
      s: `On veut connaître la hauteur d’un point élevé : ${o}. Au soleil, un bâton vertical de 2 m a une ombre de 3 m. Au même moment, l’ombre à étudier mesure ${3 * k} m.`,
      q: [
        M('Régler la hauteur pour que le rayon de soleil touche à la fois les deux sommets.', [S('Hauteur', 1, 14, 1, 1, 'm')], { h: 190, d: (H) => { const X = (v: number) => 20 + (v / (3 * k)) * 290, Y = (v: number) => 172 - v * 10.5; return ln(20, 172, 318, 172, K[0], 2.5) + ln(X(3), 172, X(3), Y(2), K[1], 5) + ln(X(3 * k), 172, X(3 * k), Y(H), K[2], 6) + ln(20, 172, X(3 * k), Y(2 * k), '#E0A800', 2.5, '7 5') + tt(X(1.5), 188, '3 m', K[1], 12) + tt(X(3 * k * 0.66), 188, `ombre : ${3 * k} m`, K[2], 12); }, b: (H) => `Hauteur : <b>${H} m</b>` }, (H) => H === 2 * k, `À ${2 * k} m, le sommet touche le rayon de soleil.`, 'Le sommet ne touche pas le rayon de soleil.'),
        N('Par combien l’ombre du bâton est-elle multipliée ?', k, `{${3 * k}|3} = ${k}`, 'Diviser la grande ombre par la petite.'),
        N('Calculer la hauteur cherchée.', 2 * k, `2 × ${k} = ${2 * k}`, 'La hauteur est multipliée par le même nombre que l’ombre.', { unit: 'm' }),
        N(`L'ombre d'un autre bâtiment mesure 24 m. Calculer sa hauteur.`, 16, '{24|3} = 8, puis 2 × 8 = 16', 'Chercher par combien l’ombre du bâton est multipliée.', { unit: 'm' })
      ]
    };
  },
  n_agr: (_c, f) => {
    const [o, d, p, P] = par(f, [['disque de tôle', 10, 3, 9], ['autocollant rond', 10, 2, 7], ['tapis rond', 50, 12, 40], ['tarte ronde', 15, 5, 18], ['coussin rond', 20, 8, 28]] as [string, number, number, number][]);
    return {
      t: 'Deux fois plus large',
      s: `Un ${o} de ${d} cm de diamètre coûte ${p} €. Le même article, avec un diamètre de ${2 * d} cm, coûte ${P} €.`.replace('Un tarte ronde', 'Une tarte ronde'),
      q: [
        M('Chercher combien de petits disques ont la même aire que le grand.', [S('Petits disques', 1, 6, 1, 1)], { h: 170, d: (x) => ci(90, 86, 64, K[2], 0.8) + Array.from({ length: x }, (_, k) => ci(200 + (k % 3) * 50, 54 + Math.floor(k / 3) * 66, 32 * 0.7, K[1], 0.8)).join(''), b: (x) => `Aire de ${x} petit${x > 1 ? 's' : ''} : <b>≈ ${nf(rnd((x * Math.PI * d * d) / 4, 0))} cm²</b>. Grand : <b>≈ ${nf(rnd(Math.PI * d * d, 0))} cm²</b>` }, (x) => x === 4, 'Il faut 4 petits disques pour obtenir l’aire du grand.', 'Les deux aires sont encore différentes.'),
        N('Par combien le diamètre est-il multiplié ?', 2, `{${2 * d}|${d}} = 2`, 'Diviser le grand diamètre par le petit.'),
        N('Combien coûtent les petits articles nécessaires pour obtenir la même aire ?', 4 * p, `4 × ${p} = ${4 * p}`, 'Utiliser le nombre de petits disques trouvé.', { unit: '€' }),
        C('Que peut-on dire du prix du grand article ?', 'Il est plus avantageux, car on paie moins cher pour la même aire', ['Il est moins avantageux, car il coûte plus cher', 'Il revient au même prix que les petits', 'Il devrait coûter le double du petit'], `${P} € est plus petit que ${4 * p} €.`, 'Comparer des prix pour la même aire.')
      ]
    };
  },
  aires: (_c, f) => ({
    t: 'Découper un triangle dans un rectangle',
    s: par(f, ['Un gousset triangulaire est découpé dans une tôle', 'Un fanion triangulaire est découpé dans un tissu', 'Un chevalet de bureau triangulaire est découpé dans un carton', 'Un décor triangulaire est découpé dans une pâte d’amande', 'Une compresse triangulaire est découpée dans une gaze']) + '. La base du triangle mesure 8 cm et sa hauteur 5 cm. Son sommet peut glisser le long d’une droite parallèle à la base.',
    q: [
      origine('aires', {}),
      N('Calculer l’aire du rectangle de 8 cm sur 5 cm.', 40, '8 × 5 = 40', 'Multiplier la longueur par la largeur.', { unit: 'cm²' }),
      N('Calculer l’aire du triangle.', 20, '{40|2} = 20', 'Comparer le triangle au rectangle qui l’entoure.', { unit: 'cm²' }),
      N('Calculer l’aire d’un triangle de base 12 cm et de hauteur 7 cm.', 42, '{12 × 7|2} = 42', 'Calculer d’abord l’aire du rectangle qui a les mêmes dimensions.', { unit: 'cm²' })
    ]
  }),
  b_solides: (c) => ({
    t: 'Le squelette d’une boîte',
    s: `${c.pave.t}. Pour le représenter, on fabrique d’abord son squelette : une tige pour chaque bord, une boule pour chaque coin.`,
    q: [
      origine('b_solides', { c: 'Poser les tiges une par une pour terminer le squelette.', mots: [[/[Pp]ailles/g, (m) => (m[0] === 'P' ? 'Tiges' : 'tiges')]] }),
      N('Combien de boules faut-il, une pour chaque coin ?', 8, '4 coins en bas et 4 coins en haut : 4 + 4 = 8', 'Compter les coins du bas, puis ceux du haut.'),
      N('Combien de plaques faut-il pour fermer complètement la boîte ?', 6, 'Le dessus, le dessous et les 4 côtés : 2 + 4 = 6', 'Ne pas oublier le dessus et le dessous.')
    ]
  }),
  volumes: (c) => ({
    t: 'Remplir une boîte par couches',
    s: `${c.pave.t}. Pour calculer la place disponible dans une boîte, on la remplit avec des cubes identiques de 1 cm de côté. Une couche contient 3 rangées de 5 cubes.`,
    q: [
      origine('volumes', {}),
      N('Combien de cubes y a-t-il dans une couche ?', 15, '3 × 5 = 15', 'Multiplier le nombre de rangées par le nombre de cubes d’une rangée.'),
      N('Combien de cubes y a-t-il dans 9 couches ?', 135, '9 × 15 = 135', 'Multiplier le nombre de cubes d’une couche par le nombre de couches.'),
      N('Une couche d’une autre boîte contient 20 cubes. La boîte est remplie avec 140 cubes. Combien y a-t-il de couches ?', 7, '{140|20} = 7', 'Chercher combien de fois 20 est contenu dans 140.')
    ]
  }),
  /* ---------- programmation ---------- */
  py_var: (c, f) => {
    const p = R(...c.b.prix), n = R(5, 9), P = (x: number | string) => py(`n = ${x}`, `prix = ${p}`, 'total = prix * n', 'print(total)');
    return {
      t: 'Un petit programme de caisse',
      s: `${c.vendeur} vend des ${c.b.des} à ${p} € pièce. Un programme calcule le prix à payer. On indique seulement le nombre d’articles, noté n.`,
      f: P('…'),
      q: [
        M(`Régler la valeur de n pour que le programme affiche ${n * p}.`, [G(S('Valeur de n', 0, 10, 1, 0), 'Retirer un article', 'Ajouter un article')], objet(panier({ ic: ARTICLES[f].b[0], prix: () => `${p} €`, max: 10, lieu: 'Commande : n articles', lignes: (x) => [`n = ${x}`, `prix = ${p}`], caisses: [{ t: 'Écran', v: (x) => p * x, u: '' }] })), (x) => x === n, `${p} × ${n} = ${n * p}`, 'Le nombre affiché n’est pas le bon.'),
        N('Quelle valeur la ligne « prix = … » range-t-elle dans prix ?', p, `La ligne est prix = ${p}.`, 'Lire le programme.'),
        N('Quelle valeur le programme range-t-il dans total quand n vaut 3 ?', 3 * p, `${p} × 3 = ${3 * p}`, 'Le signe &#42; représente une multiplication.'),
        N('Quel nombre le programme affiche-t-il quand n vaut 10 ?', 10 * p, `${p} × 10 = ${10 * p}`, 'La dernière ligne affiche la valeur de total.')
      ]
    };
  },
  py_si: (c, f) => {
    const p = R(...c.b.prix) + 3, s = 10, r = Math.round(p * 0.8);
    return {
      t: 'Un tarif qui dépend de la quantité',
      s: `${c.vendeur} vend des ${c.b.des} à ${p} € pièce. À partir de ${s} articles achetés ensemble, chaque article coûte ${r} €. Un programme calcule le prix.`,
      f: py(`if n >= ${s}:`, `    prix = ${r} * n`, 'else:', `    prix = ${p} * n`, 'print(prix)'),
      q: [
        M(`Trouver le plus petit nombre d'articles vendus ${r} € chacun.`, [G(S('Articles', 0, 15, 1, 5), 'Retirer un article', 'Ajouter un article')], objet(panier({ ic: ARTICLES[f].b[0], prix: (x) => `${x >= s ? r : p} €`, max: 15, lignes: (x) => [`n = ${x}`, `Prix d’un article : ${x >= s ? r : p} €`], caisses: [{ t: 'Total', v: (x) => (x >= s ? r : p) * x }] })), (x) => x === s, `À partir de ${s} articles, le prix d'un article baisse.`, `Chercher à partir de quel nombre le total diminue d'un coup.`),
        X('Calculer le prix total des deux commandes.', (g) => [`${s - 1} articles : ${g(p * (s - 1))} €`, `${s} articles : ${g(r * s)} €`], `${p} × ${s - 1} = ${p * (s - 1)} et ${r} × ${s} = ${r * s}`, 'Choisir le bon prix pour chaque commande.'),
        C(`Quelle ligne calcule le prix de ${s + 2} articles ?`, `prix = ${r} &#42; n`, [`prix = ${p} &#42; n`, 'print(prix)', 'else:'], `${s + 2} est plus grand que ${s} : le programme utilise la première ligne de calcul.`, `Comparer ${s + 2} et ${s}.`)
      ]
    };
  },
  l_python: (c) => {
    const r = c.rythme, u = R(...r.u1), d = R(...r.r), n = R(4, 6);
    return {
      t: 'Répéter un même calcul',
      s: `${r.phrase(u, d)} Un programme calcule ${r.nom}${enU(r.u)}. Il répète la même ligne plusieurs fois.`,
      f: py(`S = ${u}`, 'for i in range(n):', `    S = S + ${d}`, 'print(S)'),
      q: [
        M(`Régler le nombre de répétitions pour que le programme affiche ${u + n * d}.`, [G(S('Répétitions', 0, 8, 1, 0), 'Une de moins', 'Répéter')], objet(etapes({ nom: 'Répétition', de: 0, a: 8, V: (x) => u + x * d, u: '', seuil: { v: u + n * d, t: `${u + n * d}` } })), (x) => x === n, `${u} + ${n} × ${d} = ${u + n * d}`, 'Le nombre affiché n’est pas le bon.'),
        X('Suivre le programme pas à pas.', (g) => [`Au départ : S = ${g(u)}`, `Après la première répétition : S = ${g(u + d)}`, `Après la deuxième répétition : S = ${g(u + 2 * d)}`], `${u}, puis ${u} + ${d} = ${u + d}, puis ${u + d} + ${d} = ${u + 2 * d}`, 'Ajouter le même nombre à chaque répétition.'),
        C('À quoi reconnaît-on la ligne répétée dans le programme ?', 'Elle est décalée vers la droite', ['Elle est écrite en premier', 'Elle contient un nombre', 'Elle est écrite plusieurs fois'], 'En Python, le décalage indique les lignes qui appartiennent à la répétition.', 'Comparer la position des lignes.')
      ]
    };
  }
};
void fle;
void eur;
