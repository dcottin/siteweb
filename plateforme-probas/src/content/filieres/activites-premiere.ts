/** Activités de filière, notions de Première (certaines servent aussi en Terminale). Mêmes règles que activites-seconde.ts. */
import { R } from '../../engine/random';
import { nf, rnd } from '../../engine/format';
import { ci, K, ln, tt } from '../../engine/svg';
import { py } from '../notions/nouvelles';
import { C, N, X, eur, maj } from './outils';
import { ech, fig, lecture, G, M, objet, par, plan, S, tab, trait, un, type Activite } from './figures';
import { origine } from './origine';
import { UNITES } from './vignettes';
import { deuxPiles, etapes, etiquette, panier, partage, tuiles } from '../../engine/scenes';

/** partie d'une courbe visible dans le repère */
const visible = (f: (x: number) => number, a: number, b: number, lo: number, hi: number): [number, number][] => ech(f, a, b, 120).filter(([, y]) => y >= lo - 1e-9 && y <= hi + 1e-9);
const ms = (v: number) => nf(v).replace('-', '−');

export const PREMIERE: Record<string, Activite> = {
  /* ---------- polynômes ---------- */
  poly_image: (_c, f) => {
    const [t, s, b, x0, u, deb] = par<[string, string, number, number, string, string]>(f, [
      ['La tôle et sa bande', 'Une tôle est formée d’un carré de côté _x dm et d’une bande de 3 dm de large, soudée le long d’un côté.', 3, 7, 'dm²', 'L’aire de la tôle, en dm², est'],
      ['L’affiche et son bandeau', 'Une affiche est formée d’un carré de côté _x dm et d’un bandeau de prix de 2 dm de haut, collé sous le carré.', 2, 8, 'dm²', 'L’aire de l’affiche, en dm², est'],
      ['Les cases d’un tableau', 'Un tableau de suivi a _x lignes et _x colonnes. On lui ajoute 4 colonnes pour les remarques et les totaux.', 4, 6, 'cases', 'Le nombre de cases est'],
      ['Les verrines du buffet', 'Un buffet présente des verrines en carré : _x rangées de _x verrines. On ajoute 5 rangées identiques devant le carré.', 5, 5, 'verrines', 'Le nombre de verrines est'],
      ['Un sol souple à poser', 'Une salle de motricité est formée d’un carré de côté _x m et d’un couloir de 1 m de large, le long d’un côté.', 1, 8, 'm²', 'L’aire du sol, en m², est']
    ]);
    const g = (x: number) => x * x + b * x, T = g(x0), bx = b === 1 ? '_x' : `${b}_x`, calc = (x: number) => `${x}² + ${b === 1 ? '' : b + ' × '}${x}`;
    return {
      t, s: `${s} ${deb} _f(_x) = _x² + ${bx}.`,
      q: [
        M(`Trouver la valeur de _x pour laquelle _f(_x) est égal à ${T}.`, [G(S('Valeur de _x', 1, 10, 1, 1), 'Réduire le carré', 'Agrandir le carré')], objet(tuiles(b, ['Carré', b === 1 ? 'Bande de 1' : `Bande de ${b}`], u)), (x) => x === x0, `${calc(x0)} = ${x0 * x0} + ${b * x0} = ${T}`, 'Le total n’est pas le bon.'),
        N('Calculer _f(3).', g(3), `${calc(3)} = 9 + ${3 * b} = ${g(3)}`, 'Remplacer _x par 3. Le carré de 3 est 3 × 3.'),
        N('Calculer _f(10).', g(10), `${calc(10)} = 100 + ${10 * b} = ${g(10)}`, 'Remplacer _x par 10.'),
        C(`Une personne affirme que _f(6) est le double de _f(3). Que peut-on répondre ?`, `C’est faux, car _f(6) = ${g(6)}`, [`C’est vrai, car 6 est le double de 3`, `C’est faux, car _f(6) = ${6 * 2 + 6 * b}`, `C’est vrai, car _f(6) = ${2 * g(3)}`], `${calc(6)} = ${g(6)}, alors que 2 × ${g(3)} = ${2 * g(3)}.`, 'Calculer _f(6), puis comparer au double de _f(3).')
      ]
    };
  },
  l_racines: (_c, f) => {
    const [t, s, a, b, u] = par<[string, string, number, number, string]>(f, [
      ['La bonne quantité de pièces', 'Un atelier fabrique des supports sur commande. Avec trop peu de supports, les réglages coûtent trop cher. Avec trop de supports, il faut payer des heures supplémentaires. Ici, _x est le nombre de centaines de supports.', 1, 5, 'centaines'],
      ['Le bon prix de vente', 'Un magasin lance un nouvel accessoire. À bas prix, il vend à perte. À prix élevé, presque personne n’achète. Ici, _x est le prix de vente, en dizaines d’euros.', 2, 6, 'dizaines d’euros'],
      ['Combien de groupes former ?', 'Un centre de gestion organise des formations. Avec trop peu de groupes, la location des salles n’est pas remboursée. Avec trop de groupes, il faut payer des formateurs extérieurs. Ici, _x est le nombre de groupes.', 1, 7, 'groupes'],
      ['Un menu d’exception', 'Un restaurant prépare une soirée à menu unique. Avec trop peu de menus, il perd de l’argent. Avec trop de menus, il doit louer du matériel. Ici, _x est le nombre de dizaines de menus.', 2, 8, 'dizaines'],
      ['Des ateliers parents-enfants', 'Une crèche organise des ateliers payants. Avec trop peu d’ateliers, le matériel n’est pas remboursé. Avec trop d’ateliers, il faut louer une salle. Ici, _x est le nombre d’ateliers.', 1, 5, 'ateliers']
    ]);
    const g = (x: number) => -(x - a) * (x - b), m = (a + b) / 2, H = g(m) + 1, L = -4;
    return {
      t, s: `${s} Le bénéfice, en centaines d’euros, est _f(_x) = −_x² + ${a + b}_x − ${a * b}.`,
      q: [
        M('Trouver une valeur de _x pour laquelle le bénéfice est nul.', [S('Valeur de _x', 0, b + 1, 1, m)], { h: 210, d: (x) => plan({ x1: b + 1, y0: L, y1: H, px: 1, py: 2, xn: '_x'.slice(1), yn: 'bénéfice' }, (X, Y) => trait(X, Y, visible(g, 0, b + 1, L, H)) + (g(x) >= L ? ln(X(x), Y(0), X(x), Y(g(x)), K[2], 2, '5 4') + ci(X(x), Y(g(x)), 6, K[4]) : '')), b: (x) => `_x = <b>${x}</b> : bénéfice <b>${ms(g(x))}</b>` }, (x) => g(x) === 0, 'Le point est sur l’axe horizontal : il n’y a ni gain ni perte.', 'Le point n’est pas sur l’axe horizontal.'),
        X('Lire les deux valeurs de _x pour lesquelles le bénéfice est nul, de la plus petite à la plus grande.', (h) => [`Première valeur : ${h(a)}`, `Seconde valeur : ${h(b)}`], `La courbe coupe l'axe horizontal pour _x = ${a} et pour _x = ${b}.`, 'Chercher les points où la courbe coupe l’axe horizontal.'),
        N(`Calculer le bénéfice pour _x = ${m}.`, g(m), `−${m}² + ${a + b} × ${m} − ${a * b} = −${m * m} + ${(a + b) * m} − ${a * b} = ${g(m)}`, 'Calculer le carré en premier, puis prendre son opposé.'),
        X('Compléter.', (h) => [`Entre ${a} et ${b}, le bénéfice est ${h.s('positif', ['positif', 'négatif', 'nul'])}.`, `Après ${b}, le bénéfice est ${h.s('négatif', ['positif', 'négatif', 'nul'])}.`], 'Le bénéfice est positif quand la courbe est au-dessus de l’axe horizontal, négatif quand elle est en dessous.', 'Regarder si la courbe est au-dessus ou en dessous de l’axe.')
      ]
    };
  },
  l_fg: (_c, f) => {
    const [t, s, a, b, u] = par<[string, string, number, number, string]>(f, [
      ['Rentable ou pas ?', 'Un atelier produit des garde-corps. Pour _x dizaines de garde-corps, le coût de fabrication est _f(_x) et la somme reçue est _g(_x), en milliers d’euros.', 1, 5, 'dizaines'],
      ['Une collection à lancer', 'Un magasin crée sa propre collection de tee-shirts. Pour _x centaines de tee-shirts, la dépense est _f(_x) et la somme reçue est _g(_x), en milliers d’euros.', 2, 4, 'centaines'],
      ['Sous-traiter la saisie', 'Une société saisit des dossiers pour ses clients. Pour _x milliers de dossiers, la dépense est _f(_x) et la somme reçue est _g(_x), en milliers d’euros.', 2, 5, 'milliers'],
      ['Vendre des plats à emporter', 'Un traiteur propose des plats à emporter. Pour _x centaines de plats, la dépense est _f(_x) et la somme reçue est _g(_x), en centaines d’euros.', 1, 3, 'centaines'],
      ['Louer du matériel médical', 'Un magasin loue des lits médicalisés. Pour _x dizaines de lits, la dépense est _f(_x) et la somme reçue est _g(_x), en milliers d’euros.', 3, 5, 'dizaines']
    ]);
    const F = (x: number) => x * x + a * b, g = (x: number) => (a + b) * x, X1 = b + 1, mx = Math.ceil(F(X1) / 10) * 10;
    return {
      t, s: `${s} On sait que _f(_x) = _x² + ${a * b} et _g(_x) = ${a + b}_x.`,
      q: [
        M('Trouver une valeur de _x pour laquelle la dépense et la somme reçue sont égales.', [S('Valeur de _x', 0, X1, 1, 0)], { h: 210, d: (x) => plan({ x1: X1, y1: mx, px: 1, py: mx / 5, xn: 'x', yn: 'euros (milliers ou centaines)' }, (X, Y) => trait(X, Y, visible(F, 0, X1, 0, mx), K[2]) + trait(X, Y, [[0, 0], [X1, g(X1)]], K[1]) + ln(X(x), Y(0), X(x), Y(mx), K[4], 2, '5 4') + ci(X(x), Y(F(x)), 5, K[2]) + ci(X(x), Y(g(x)), 5, K[1])), b: (x) => `Dépense (orange) : <b>${F(x)}</b>. Somme reçue (bleu) : <b>${g(x)}</b>` }, (x) => F(x) === g(x), 'Les deux courbes se coupent pour cette valeur de _x.', 'Les deux points ne sont pas confondus.'),
        X('Donner les deux valeurs de _x, de la plus petite à la plus grande.', (h) => [`Première valeur : ${h(a)}`, `Seconde valeur : ${h(b)}`], `_f(${a}) = ${F(a)} et _g(${a}) = ${g(a)}<br>_f(${b}) = ${F(b)} et _g(${b}) = ${g(b)}`, 'Chercher les deux points où les courbes se coupent.'),
        X(`Calculer les deux montants pour _x = ${X1}.`, (h) => [`_f(${X1}) = ${h(F(X1))}`, `_g(${X1}) = ${h(g(X1))}`], `${X1}² + ${a * b} = ${F(X1)}<br>${a + b} × ${X1} = ${g(X1)}`, 'Remplacer _x dans chaque expression.'),
        C(`Entre _x = ${a} et _x = ${b}, quelle est la situation ?`, 'La somme reçue est plus grande que la dépense', ['La dépense est plus grande que la somme reçue', 'La dépense et la somme reçue sont égales', 'La dépense est nulle'], `Entre ces deux valeurs, la droite bleue est au-dessus de la courbe orange.`, 'Regarder quelle courbe est au-dessus de l’autre.')
      ]
    };
  },
  /* ---------- dérivation ---------- */
  n_tangente: (_c, f) => {
    const o = par(f, ['Un chariot automatique démarre dans l’atelier', 'Un scooter de livraison démarre devant le magasin', 'Un robot distributeur de courrier démarre dans le couloir', 'Un petit train de buffet démarre dans la salle', 'Un fauteuil roulant électrique démarre en test']);
    return {
      t: 'La vitesse à un instant précis',
      s: `${o}. Après _x secondes, la distance parcourue est _f(_x) = _x² mètres. Un capteur doit donner la vitesse exactement 2 secondes après le départ. Pour calculer une vitesse, il faut pourtant deux mesures.`,
      q: [
        origine('n_tangente', { c: 'Le point A correspond à l’instant 2 s. Rapprocher la seconde mesure B jusqu’à ce que la droite suive la courbe en A.', oui: 'Quand B rejoint A, la droite suit la direction de la courbe. Sa pente est 4.' }),
        X('Calculer la vitesse moyenne entre 2 s et 4 s.', (h) => [`Distance parcourue : 4² − 2² = ${h(12)} m`, `Durée : ${h(2)} s`, `Vitesse moyenne : ${h(6)} m/s`], '16 − 4 = 12 et 4 − 2 = 2<br>{12|2} = 6', 'Diviser la distance parcourue par la durée.'),
        N('Calculer la vitesse moyenne entre 2 s et 3 s.', 5, '{3² − 2²|3 − 2} = {9 − 4|1} = 5', 'Faire le même calcul avec une durée de 1 s.', { unit: 'm/s' }),
        N('De quel nombre la vitesse moyenne se rapproche-t-elle quand la durée devient très petite ?', 4, 'La figure donne 4 quand la seconde mesure rejoint la première.', 'Revenir à la figure et réduire encore l’écart.', { unit: 'm/s' })
      ]
    };
  },
  l_eqtan: (_c, f) => ({
    t: 'Prolonger une forme courbe',
    s: par(f, ['Une goulotte d’évacuation de copeaux', 'Un toboggan de présentation pour des chaussures', 'Le trait d’un logo d’entreprise', 'Le décor en chocolat d’un entremets', 'Un petit toboggan de motricité']) + ' a la forme de la courbe _y = _x². Au point A(1 ; 1), on prolonge cette forme par une partie droite. Pour que le raccord soit bien lisse, la partie droite doit suivre la tangente à la courbe en A.',
    q: [
      origine('l_eqtan', { c: 'Régler la pente de la partie droite pour qu’elle touche la courbe sans la traverser.', non: 'La partie droite traverse la courbe au point A.', oui: 'La droite touche la courbe au point A sans la traverser. C’est la tangente, de pente 2.' }),
      N('De combien la partie droite monte-t-elle quand _x augmente de 1 ?', 2, 'La pente est égale à 2.', 'Lire la pente trouvée avec la figure.'),
      N('La droite passe par A(1 ; 1). Quelle est son ordonnée pour _x = 0 ?', -1, 'Quand _x diminue de 1, l’ordonnée diminue de 2 : 1 − 2 = −1', 'Partir de A et reculer de 1.'),
      N('Quelle est l’ordonnée du point de la droite pour _x = 3 ?', 5, 'Quand _x augmente de 2, l’ordonnée augmente de 2 × 2 = 4 : 1 + 4 = 5', 'Partir de A et avancer de 2.')
    ]
  }),
  derivee2: (_c, f) => ({
    t: 'Une pente différente en chaque point',
    s: par(f, ['Le profil d’une tôle cintrée', 'Le profil d’une vague décorative en vitrine', 'La courbe des coûts affichée dans un rapport', 'Le profil d’un moule à gâteau', 'Le profil d’une semelle de correction']) + ' suit la courbe de _f(_x) = _x². La pente n’est pas la même partout. On pose une règle qui touche la courbe en un point : c’est la tangente.',
    q: [
      origine('derivee2', {}),
      X('Lire la pente pour chaque valeur de _x.', (h) => [`Pour _x = 1 : ${h(2)}`, `Pour _x = 2 : ${h(4)}`, `Pour _x = 3 : ${h(6)}`], 'La pente est toujours le double de _x.', 'Déplacer le point sur la figure.'),
      C('Comment écrire la pente pour toutes les valeurs de _x ?', '2_x', ['_x + 2', '_x²', '2_x²'], '2 × 1 = 2, 2 × 2 = 4 et 2 × 3 = 6', 'Tester chaque expression avec les trois valeurs.'),
      N('Calculer la pente pour _x = −1,5.', -3, '2 × (−1,5) = −3. La pente est négative : la courbe descend.', 'Utiliser l’expression trouvée.')
    ]
  }),
  l_signe: (_c, f) => ({
    t: 'Trouver le point le plus bas',
    s: par(f, ['Une gouttière de récupération d’huile', 'Un présentoir à bijoux en forme de creux', 'Un repose-document incurvé', 'Un plat de service creux', 'Une assise de fauteuil incurvée']) + ' est ' + (/^Une/.test(par(f, ['Une', 'Un', 'Un', 'Un', 'Une'])) ? 'vue' : 'vu') + ' de côté. Son profil est la courbe de _f(_x) = (_x − 2)² + 1, pour _x compris entre 0 et 4. On fait glisser une règle le long de ce profil : elle suit la tangente.',
    q: [
      origine('l_signe', { c: 'Déplacer la règle jusqu’à ce qu’elle soit horizontale.', non: 'La règle est encore inclinée.', oui: 'La pente est nulle. À gauche de ce point, la courbe descend. À droite, elle monte.' }),
      N('Quelle est la pente pour _x = 1 ?', -2, 'La figure donne une pente de −2.', 'Placer la règle sur 1.'),
      X('Compléter.', (h) => [`Quand la pente est négative, la courbe ${h.s('descend', ['monte', 'descend', 'reste horizontale'])}.`, `Quand la pente est positive, la courbe ${h.s('monte', ['monte', 'descend', 'reste horizontale'])}.`], 'Le signe de la pente indique si la courbe monte ou descend.', 'Comparer les deux côtés du point le plus bas.'),
      N('Calculer la hauteur du point le plus bas.', 1, '_f(2) = (2 − 2)² + 1 = 1', 'Remplacer _x par la valeur pour laquelle la pente est nulle.')
    ]
  }),
  extremum: (_c, f) => {
    const [t, s, L, uL, yn, calc] = par<[string, string, number, string, string, string]>(f, [
      ['Une zone de sécurité', 'Autour d’une machine, on délimite une zone rectangulaire contre un mur avec 16 m de barrière. Deux côtés mesurent _x m et le troisième 16 − 2_x m. L’aire de la zone', 16, 'm²', 'aire (m²)', 'aire'],
      ['Baisser le prix pour vendre plus', 'Une boutique baisse le prix d’une écharpe de 2_x euros. Elle gagne alors 24 − 2_x euros par écharpe et en vend _x dans la journée. Le bénéfice de la journée', 24, '€', 'bénéfice (€)', 'bénéfice'],
      ['Combien de demandes accepter ?', 'Un service traite _x dossiers par heure. Quand il accélère, il fait plus d’erreurs : sa note de qualité est 20 − 2_x. Son score d’efficacité, égal au nombre de dossiers multiplié par la note,', 20, 'points', 'score', 'score'],
      ['Une terrasse contre le mur', 'Un restaurant délimite une terrasse rectangulaire contre sa façade avec 28 m de jardinières. Deux côtés mesurent _x m et le troisième 28 − 2_x m. L’aire de la terrasse', 28, 'm²', 'aire (m²)', 'aire'],
      ['L’effet d’un médicament', 'Après une prise, on suit la quantité de médicament dans le sang d’un patient pendant 6 heures. Après _x heures, cette quantité, en milligrammes,', 12, 'mg', 'quantité (mg)', 'quantité']
    ]);
    const g = (x: number) => -2 * x * x + L * x, m = L / 4, xm = L / 2, mx = Math.ceil(g(m) / 10) * 10;
    return {
      t, s: `${s} est _f(_x) = −2_x² + ${L}_x.`,
      q: [
        M(`Trouver la valeur de _x qui donne ${f === 'commerce' ? 'le plus grand bénéfice' : f === 'gestion' ? 'le plus grand score' : f === 'sanitaire' ? 'la plus grande quantité' : 'la plus grande aire'}.`, [S('Valeur de _x', 0, xm, 1, 1)], { h: 210, d: (x) => plan({ x1: xm, y1: mx, px: xm > 10 ? 2 : 1, py: mx / 5, xn: 'x', yn }, (X, Y) => trait(X, Y, visible(g, 0, xm, 0, mx)) + lecture(X, Y, x, g(x))), b: (x) => `_x = <b>${x}</b> : <b>${g(x)} ${uL}</b>` }, (x) => x === m, `_f(${m}) = −2 × ${m * m} + ${L} × ${m} = ${g(m)}`, 'Un autre point de la courbe est plus haut.'),
        N(`Calculer _f(${m - 1}).`, g(m - 1), `−2 × ${(m - 1) ** 2} + ${L} × ${m - 1} = ${g(m - 1)}`, 'Calculer le carré en premier.'),
        N(`La pente de la courbe est _f′(_x) = −4_x + ${L}. Pour quelle valeur de _x est-elle nulle ?`, m, `−4_x + ${L} = 0, donc _x = {${L}|4} = ${m}`, 'Résoudre l’équation.'),
        X('Compléter.', (h) => [`Avant le point le plus haut, la pente est ${h.s('positive', ['positive', 'négative', 'nulle'])}.`, `Après le point le plus haut, la pente est ${h.s('négative', ['positive', 'négative', 'nulle'])}.`], 'La courbe monte, puis elle descend.', 'Regarder si la courbe monte ou descend.')
      ]
    };
  },
  l_inverse: (_c, f) => {
    const [t, s, A, k, u, un] = par<[string, string, number, number, string, string]>(f, [
      ['Partager une bobine de câble', 'Une bobine contient 24 m de câble. On la coupe en _x morceaux de même longueur.', 24, 8, 'm', 'longueur d’un morceau'],
      ['Partager une prime d’équipe', 'Une équipe de vente reçoit une prime de 600 €. Elle la partage en parts égales entre _x personnes.', 600, 5, '€', 'part d’une personne'],
      ['Répartir des dossiers', 'Un service doit traiter 120 dossiers. Ils sont répartis équitablement entre _x personnes.', 120, 8, 'dossiers', 'nombre de dossiers par personne'],
      ['Partager une soupe', 'Une marmite contient 12 L de soupe. On la répartit dans _x récipients identiques.', 12, 5, 'L', 'contenu d’un récipient'],
      ['Régler une perfusion', 'Une poche contient 1 000 mL de solution. Elle doit s’écouler de façon régulière en _x heures.', 1000, 8, 'mL', 'quantité écoulée par heure']
    ]);
    const T = A / k;
    return {
      t, s,
      q: [
        M(`Régler _x pour obtenir ${nf(T)} ${u}.`, [G(S('Valeur de _x', 1, 10, 1, 1), 'Une part de moins', 'Une part de plus')], objet(partage(A, u, maj(un))), (x) => x === k, `{${nf(A)}|${k}} = ${nf(T)}`, 'La barre ne s’arrête pas au repère.'),
        X('Calculer le résultat du partage.', (h) => [`Pour _x = 2 : ${h(A / 2)} ${u}`, `Pour _x = 4 : ${h(A / 4)} ${u}`], `{${nf(A)}|2} = ${nf(A / 2)} et {${nf(A)}|4} = ${nf(A / 4)}`, 'Diviser la quantité totale par _x.'),
        C('Que devient le résultat quand _x est multiplié par 2 ?', 'Il est divisé par 2', ['Il est multiplié par 2', 'Il diminue de 2', 'Il ne change pas'], `${nf(A / 2)} est le double de ${nf(A / 4)}.`, 'Comparer les deux résultats calculés.'),
        C('Pour quelle valeur de _x le calcul est-il impossible ?', '0', ['1', '10', '0,5'], 'On ne peut pas diviser par 0.', 'Chercher un partage qui n’a pas de sens.')
      ]
    };
  },
  /* ---------- calculs commerciaux ---------- */
  evol_succ: (_c, f) => {
    const [s, P, a, b] = par<[string, number, number, number]>(f, [
      ['Un poste à souder coûte 200 €. Le fournisseur accorde une remise de 10 %, puis une seconde remise de 20 % sur le prix déjà réduit.', 200, 10, 20],
      ['En période de soldes, un blouson à 100 € est affiché à −20 %. En seconde démarque, une remise de 25 % s’applique sur le prix soldé.', 100, 20, 25],
      ['Un abonnement logiciel coûte 300 €. Il est réduit de 30 % pour les nouveaux clients, puis encore de 10 % pour un paiement en une fois.', 300, 30, 10],
      ['Hors saison, une chambre à 120 € est réduite de 25 %. Une remise de fidélité de 20 % s’applique ensuite sur le nouveau prix.', 120, 25, 20],
      ['Un lit médicalisé est facturé 1 000 €. Le fabricant accorde une remise de 40 %, puis une remise de 15 % sur le prix déjà réduit.', 1000, 40, 15]
    ]);
    const p1 = P * (1 - a / 100), p2 = rnd(p1 * (1 - b / 100), 2), t = rnd(100 - (100 - a) * (100 - b) / 100, 2);
    return {
      t: 'Deux remises à la suite',
      s: `${s} Une personne pense que la remise totale est de ${a + b} %.`,
      q: [
        M('Trouver la remise unique qui donne le même prix final.', [G(S('Remise unique', 0, 60, 1, a + b, '%'), 'Enlever 1 %', 'Ajouter 1 %', [10])], objet(etiquette({ ic: ['high-voltage', 'coat', 'computer-disk', 'bed', 'bed'][['industrie', 'commerce', 'gestion', 'hotellerie', 'sanitaire'].indexOf(f)], n: 1, titre: 'Prix avec une remise unique', max: P, grad: P / 20, cible: p2, fond: { t: 'Prix de départ', v: P }, L: (x) => [{ t: `Après une remise de ${x} %`, v: P * (1 - x / 100), c: 3 }] })), (x) => x === t, `${nf(P)} × (1 − ${nf(t / 100)}) = ${nf(p2)}`, 'Les deux prix sont différents.'),
        N('Calculer le prix après la première remise.', p1, `${nf(P)} × ${nf(1 - a / 100)} = ${nf(p1)}`, `Il reste ${100 - a} % du prix.`, { unit: '€' }),
        N('Calculer le prix après la seconde remise.', p2, `${nf(p1)} × ${nf(1 - b / 100)} = ${nf(p2)}`, 'La seconde remise se calcule sur le prix déjà réduit.', { unit: '€' }),
        N('Par quel nombre a-t-on multiplié le prix de départ en tout ?', rnd(1 - t / 100, 4), `${nf(1 - a / 100)} × ${nf(1 - b / 100)} = ${nf(1 - t / 100)}`, 'Multiplier entre eux les deux nombres utilisés.')
      ]
    };
  },
  l_couts: (_c, f) => {
    const [t, s, F, v, p, o] = par<[string, string, number, number, number, string]>(f, [
      ['Une petite série d’équerres', 'Un atelier fabrique une série d’équerres. Le réglage de la machine coûte 90 €. Chaque équerre coûte 4 € à fabriquer et se vend 7 €.', 90, 4, 7, 'équerres'],
      ['Une vente de ceintures', 'Un magasin tient un stand de ceintures dans une galerie. L’emplacement coûte 120 €. Chaque ceinture est achetée 8 € et revendue 14 €.', 120, 8, 14, 'ceintures'],
      ['Des agendas personnalisés', 'Une petite société vend des agendas personnalisés. La création du modèle coûte 75 €. Chaque agenda coûte 2 € à imprimer et se vend 7 €.', 75, 2, 7, 'agendas'],
      ['Un stand de crêpes', 'Un restaurant tient un stand de crêpes. La location de la crêpière coûte 80 €. Chaque crêpe coûte 1 € à préparer et se vend 3 €.', 80, 1, 3, 'crêpes'],
      ['Un livre de recettes', 'Une crèche vend un livre de recettes pour financer une sortie. La mise en page coûte 48 €. Chaque livre coûte 3 € à imprimer et se vend 6 €.', 48, 3, 6, 'livres']
    ]);
    const n = F / (p - v), a = 10, z = 2 * n, mx = Math.max(p * (n + 20), F + v * (n + 20));
    return {
      t, s,
      q: [
        M('Trouver la quantité pour laquelle on ne gagne rien et on ne perd rien.', [G(S('Quantité vendue', 0, n + 20, 1, 0), 'Une vente de moins', 'Une vente de plus', [10])], objet(deuxPiles({ ic: ['equerre', 'ceinture', 'spiral-calendar', 'pancakes', 'open-book'][['industrie', 'commerce', 'gestion', 'hotellerie', 'sanitaire'].indexOf(f)], D: (x) => F + v * x, R: (x) => p * x, max: n + 20 })), (x) => x === n, `${F} + ${v} × ${n} = ${F + v * n} et ${p} × ${n} = ${p * n}`, 'Les deux barres n’ont pas la même longueur.'),
        X(`Calculer la dépense et l'argent reçu pour ${a} ${o}.`, (h) => [`Dépense : ${h(F + v * a)} €`, `Argent reçu : ${h(p * a)} €`], `${F} + ${v} × ${a} = ${F + v * a}<br>${p} × ${a} = ${p * a}`, 'La somme payée au départ ne dépend pas de la quantité.'),
        N(`Calculer la perte pour ${a} ${o}. Donner un nombre positif.`, F + v * a - p * a, `${F + v * a} − ${p * a} = ${F + v * a - p * a}`, 'Soustraire l’argent reçu de la dépense.', { unit: '€' }),
        N(`Calculer le gain pour ${z} ${o}.`, p * z - F - v * z, `${p} × ${z} − (${F} + ${v} × ${z}) = ${p * z} − ${F + v * z} = ${p * z - F - v * z}`, 'Calculer l’argent reçu et la dépense, puis leur différence.', { unit: '€' })
      ]
    };
  },
  /* ---------- statistique à deux variables ---------- */
  point_moyen: (_c, f) => {
    const [s, P] = par<[string, [number, number][]]>(f, [
      ['Quatre postes de travail sont repérés sur le plan d’un atelier. On veut placer une armoire à outils commune', [[1, 1], [2, 5], [6, 4], [7, 6]]],
      ['Quatre points de vente sont repérés sur le plan d’une galerie. On veut placer une borne d’accueil', [[1, 6], [3, 2], [4, 7], [8, 5]]],
      ['Quatre bureaux sont repérés sur le plan d’un étage. On veut placer une imprimante partagée', [[0, 3], [2, 7], [5, 4], [5, 2]]],
      ['Quatre tables sont repérées sur le plan d’une salle. On veut placer un meuble de service', [[2, 2], [4, 8], [6, 3], [8, 7]]],
      ['Quatre chambres sont repérées sur le plan d’un service. On veut placer un poste de soins', [[1, 7], [3, 5], [7, 8], [5, 4]]]
    ]);
    const A = P.reduce((z, p) => z + p[0], 0), B = P.reduce((z, p) => z + p[1], 0), a = A / 4, b = B / 4;
    const ec = (v: number, x: number, d: string, g: string) => (rnd(v - 4 * x, 2) === 0 ? 'aucun' : rnd(v - 4 * x, 2) > 0 ? `${nf(rnd(v - 4 * x, 2))} ${d}` : `${nf(rnd(4 * x - v, 2))} ${g}`);
    return {
      t: 'Trouver le meilleur emplacement',
      s: `${s} au centre : les écarts à gauche et à droite doivent se compenser, et aussi les écarts en haut et en bas.`,
      q: [
        M('Placer le point G pour que tous les écarts se compensent.', [S('Horizontal', 0, 8, 1, 1), S('Vertical', 0, 9, 1, 8)], { h: 230, d: (x, y) => plan({ x1: 8, y1: 9, px: 1, py: 1, xn: 'x', yn: 'y', h: 230 }, (X, Y) => P.map(([u, v]) => ln(X(x), Y(y), X(u), Y(v), K[5], 1.5, '4 4') + ci(X(u), Y(v), 6, K[1])).join('') + ci(X(x), Y(y), 8, K[2]) + tt(X(x) + 14, Y(y) - 8, 'G', K[2], 16)), b: (x, y) => `Écart total : <b>${ec(A, x, 'à droite', 'à gauche')}</b> ; <b>${ec(B, y, 'en haut', 'en bas')}</b>` }, (x, y) => x === a && y === b, `L'équilibre est atteint en G(${a} ; ${b}).`, 'Les écarts ne se compensent pas dans les deux directions.'),
        N('Calculer la moyenne des abscisses des quatre points.', a, `{${P.map((p) => p[0]).join(' + ')}|4} = {${A}|4} = ${a}`, 'Additionner les quatre abscisses, puis diviser par 4.'),
        N('Calculer la moyenne des ordonnées des quatre points.', b, `{${P.map((p) => p[1]).join(' + ')}|4} = {${B}|4} = ${b}`, 'Additionner les quatre ordonnées, puis diviser par 4.'),
        C('Que représentent ces deux moyennes ?', 'Les coordonnées de G', ['Les coordonnées du point le plus proche du centre', 'Les distances entre G et les axes, divisées par 4', 'Les plus grands écarts entre les points'], `Les deux moyennes sont ${a} et ${b}. Le point G a pour coordonnées (${a} ; ${b}).`, 'Comparer avec la position trouvée sur la figure.')
      ]
    };
  },
  ajustement: (c) => {
    const z = c.nuage, e = [0.5, -1, 0.5, 0.5, -1, 0.5].map((v) => v * z.d), Y = z.X.map((x, i) => rnd(z.m * x + z.p + e[i], 1)), xm = z.X.reduce((a, b) => a + b, 0) / 6, ym = Y.reduce((a, b) => a + b, 0) / 6;
    const x0 = Math.max(0, Math.min(...z.X) - (z.X[1] - z.X[0])), lastX = z.X[5], x1 = lastX + (z.X[1] - z.X[0]) * 2, brut = (z.m * x1 + z.p) * 1.08, pas = [0.5, 1, 2, 5, 10, 20, 50, 100, 200, 250, 500].find((p) => brut / p <= 8)!, y1 = Math.ceil(brut / pas) * pas, pas2 = (x1 - x0) / (z.X[1] - z.X[0]) > 9 ? 2 * (z.X[1] - z.X[0]) : z.X[1] - z.X[0];
    const ys = Math.min(...Y) > y1 / 2 ? Math.floor((Math.min(...Y) * 0.9) / pas) * pas : 0;
    const d = (m: number, x: number) => ym + m * (x - xm), xi = rnd((z.X[3] + z.X[4]) / 2, 1), xe = x1, v = (x: number) => rnd(z.m * x + z.p, 2);
    const coupe = (m: number): [number, number][] => ech((x) => d(m, x), x0, x1, 100).filter(([, y]) => y >= ys && y <= y1);
    return {
      t: 'Prévoir à partir de quelques relevés',
      s: `On a relevé deux grandeurs : ${z.x.charAt(0).toLowerCase() + z.x.slice(1)} et ${z.y.charAt(0).toLowerCase() + z.y.slice(1)}. Les points ne sont pas parfaitement alignés, mais ils suivent une tendance. On veut prévoir ${z.prevoir}.`,
      f: tab([['_x', z.X], ['_y', Y]]),
      q: [
        M('Incliner la droite pour que l’écart total avec les points soit le plus petit possible.', [S('Pente', 0, 2 * z.m, z.m / 5, 0)], { h: 220, d: (m) => plan({ x0, x1, y0: ys, y1, px: pas2, py: pas, xn: 'x', yn: 'y', h: 220 }, (X, Yp) => z.X.map((x, i) => (d(m, x) >= ys && d(m, x) <= y1 ? ln(X(x), Yp(Y[i]), X(x), Yp(d(m, x)), K[4], 2, '4 3') : '')).join('') + trait(X, Yp, coupe(m)) + z.X.map((x, i) => ci(X(x), Yp(Y[i]), 5, K[2])).join('')), b: (m) => `Écart total : <b>${nf(rnd(z.X.reduce((a, x, i) => a + Math.abs(Y[i] - d(m, x)), 0), 1))}</b>` }, (m) => Math.abs(m - z.m) < 1e-6, 'La droite passe au plus près de tous les points.', 'On peut encore réduire l’écart total.'),
        N(`La droite obtenue a pour équation _y = ${nf(z.m)}_x + ${nf(z.p)}. Calculer _y pour _x = ${nf(xi)}.`, v(xi), `${nf(z.m)} × ${nf(xi)} + ${nf(z.p)} = ${nf(v(xi))}`, 'Remplacer _x dans l’équation.'),
        N(`Calculer _y pour _x = ${nf(xe)}.`, v(xe), `${nf(z.m)} × ${nf(xe)} + ${nf(z.p)} = ${nf(v(xe))}`, 'Remplacer _x dans l’équation.'),
        C('Laquelle de ces deux prévisions est la plus fiable ?', `Celle pour _x = ${nf(xi)}, car elle est entre des valeurs relevées`, [`Celle pour _x = ${nf(xe)}, car elle est plus grande`, 'Les deux sont exactes, car elles viennent d’un calcul', `Celle pour _x = ${nf(xe)}, car elle est plus récente`], `Les relevés vont de ${nf(z.X[0])} à ${nf(lastX)}. Au-delà, rien ne garantit que la tendance continue.`, 'Comparer chaque valeur de _x avec les valeurs du tableau.')
      ]
    };
  },
  tab_ajust: (_c, f) => {
    const [t, s, Y, u] = par<[string, string, number[], string]>(f, [
      ['L’usure d’un outil', 'On mesure l’usure d’une plaquette de coupe après chaque semaine d’utilisation, en centièmes de millimètre.', [12, 15, 16, 20, 22], 'centièmes'],
      ['Un rayon qui progresse', 'On note chaque semaine le nombre d’articles vendus dans un nouveau rayon.', [31, 34, 38, 41, 46], 'articles'],
      ['Moins de papier', 'Un service réduit sa consommation de papier. On note chaque mois le nombre de ramettes utilisées.', [50, 46, 45, 41, 38], 'ramettes'],
      ['Une carte de fidélité', 'Un restaurant lance une application de fidélité. On note chaque semaine le nombre de nouveaux inscrits.', [20, 26, 29, 36, 39], 'inscrits'],
      ['Retrouver sa mobilité', 'En rééducation, on mesure chaque semaine la distance atteinte par la main d’un patient, en centimètres.', [8, 9, 11, 12, 15], 'cm']
    ]);
    const m = Y.reduce((a, b) => a + b, 0) / 5, a = rnd(Y.reduce((z, y, i) => z + (i - 2) * y, 0) / 10, 1), b = rnd(m - 3 * a, 1), e = (k: number) => Y.reduce((z, y, i) => z + (y - m - k * (i - 2)) ** 2, 0), per = f === 'gestion' ? 'mois' : 'semaine', lo = Math.floor((Math.min(...Y) - 6) / 5) * 5, hi = Math.ceil((Math.max(...Y) + 6) / 5) * 5;
    const s0 = a < 0 ? -6 : 0, s1 = a < 0 ? 0 : 6, v7 = rnd(a * 7 + b, 1), eq = `_y = ${nf(a).replace('-', '−')}_x + ${nf(b)}`;
    return {
      t, s: `${s} Les points sont presque alignés. On veut prévoir la valeur suivante.`,
      f: tab([[maj(per), [1, 2, 3, 4, 5]], ['Valeur', Y]]),
      q: [
        M('Régler la pente pour obtenir le plus petit écart total possible.', [S('Pente', s0, s1, 0.1, 0)], { h: 210, d: (k) => plan({ x1: 6, y0: lo, y1: hi, px: 1, py: 5, xn: per, yn: u }, (X, Yp) => trait(X, Yp, ech((x) => m + k * (x - 3), 0, 6, 60).filter(([, y]) => y >= lo && y <= hi)) + Y.map((y, i) => ci(X(i + 1), Yp(y), 5, K[2])).join('')), b: (k) => `Écart total : <b>${nf(rnd(e(k), 2))}</b>` }, (k) => Math.abs(k - a) < 1e-6, `La pente qui convient est ${nf(a).replace('-', '−')}.`, 'On peut encore réduire l’écart total.'),
        N('Calculer la moyenne des cinq valeurs relevées.', m, `{${Y.join(' + ')}|5} = ${m}`, 'Additionner les cinq valeurs, puis diviser par 5.'),
        N(`La droite a pour équation ${eq}. Calculer _y pour _x = 7.`, v7, `${nf(a).replace('-', '−')} × 7 + ${nf(b)} = ${nf(v7)}`, 'Remplacer _x par 7.')
      ]
    };
  },
  /* ---------- trigonométrie, vecteurs ---------- */
  trigo: (_c, f) => {
    const [o, but, H] = par<[string, string, number]>(f, [
      ['Un convoyeur incliné', 'une plateforme', 3], ['Un tapis roulant incliné', 'l’étage du magasin', 4], ['Un monte-documents incliné', 'la mezzanine des archives', 2.5], ['Une glissière à caisses', 'le quai de la cuisine', 1.5], ['Une barre de maintien inclinée', 'le palier', 2]
    ]), L = 2 * H;
    return {
      t: 'Plus long, mais avec le même angle',
      s: `${o} de 2 m fait un angle de 30° avec le sol et monte de 1 m. On en veut ${/^Une/.test(o) ? 'une plus longue' : 'un plus long'}, avec le même angle, pour atteindre ${but} à ${nf(H)} m de haut.`,
      q: [
        M(`Régler la longueur pour atteindre ${nf(H)} m de haut.`, [S('Longueur', 1, 9, 1, 2, 'm')], { h: 180, d: (x) => { const k = 29, X = 20 + x * k * Math.cos(Math.PI / 6), Y = 160 - x * k * 0.5; return ln(20, 160, 320, 160, K[0], 2.5) + ln(20, 160 - H * k, 320, 160 - H * k, K[3], 2, '6 5') + ln(20, 160, X, Y, K[1], 5) + ln(X, Y, X, 160, K[2], 2.5, '5 4') + tt(30, 173, '30°', K[4], 13); }, b: (x) => `Longueur : <b>${x} m</b>. Hauteur : <b>${nf(x / 2)} m</b>` }, (x) => x === L, `Une longueur de ${L} m permet de monter de ${nf(H)} m.`, 'La hauteur n’est pas la bonne.'),
        N('Premier modèle : diviser la hauteur par la longueur.', 0.5, '{1|2} = 0,5', 'La hauteur se place en haut du quotient.'),
        N('Second modèle : faire le même calcul.', 0.5, `{${nf(H)}|${L}} = 0,5`, 'Utiliser la hauteur et la longueur trouvées.'),
        C('Que peut-on dire du quotient de la hauteur par la longueur quand l’angle reste de 30° ?', 'Il ne change pas', ['Il augmente avec la longueur', 'Il diminue avec la longueur', 'Il est toujours égal à la hauteur'], 'Les deux quotients sont égaux à 0,5. Ce nombre dépend seulement de l’angle.', 'Comparer les deux résultats.')
      ]
    };
  },
  l_cercle: (_c, f) => {
    const [s, P] = par<[string, string]>(f, [
      ['Un grand volant de machine a un rayon de 1 m. Une poignée M est fixée sur son bord.', 'la poignée'], ['Une roue décorative de vitrine a un rayon de 1 m. Un article M est accroché sur son bord.', 'l’article'], ['L’horloge d’une façade a un cadran de 1 m de rayon. L’extrémité d’une aiguille est notée M.', 'l’extrémité de l’aiguille'], ['La roue à eau d’un ancien moulin, devenu restaurant, a un rayon de 1 m. Un godet M est fixé sur son bord.', 'le godet'], ['Un panneau de rééducation rond a un rayon de 1 m. Le patient fait glisser une poignée M sur le bord.', 'la poignée']
    ]);
    return {
      t: 'Deux positions à la même hauteur',
      s: `${s} La position de M est repérée par l’angle parcouru depuis la droite, en tournant dans le sens inverse des aiguilles d’une montre. La hauteur est mesurée par rapport au centre.`,
      q: [
        origine('l_cercle', { c: `Trouver l'autre angle pour lequel ${P} est à 0,5 m au-dessus du centre.`, oui: 'À 150°, le point M est à la même hauteur qu’à 30°, de l’autre côté.' }),
        N('Quelle est la plus grande hauteur possible ?', 1, 'Tout en haut, la hauteur est égale au rayon : 1 m.', 'Placer le point M tout en haut, à 90°.', { unit: 'm' }),
        N('Sous le centre, la hauteur est négative. Quelle est la hauteur pour un angle de 210° ?', -0.5, 'Le point est à 0,5 m sous le centre.', 'Régler l’angle sur 210°.', { unit: 'm' }),
        C('À quel angle le point M est-il le plus à gauche ?', '180°', ['90°', '270°', '0°'], 'Après un demi-tour, le point est à l’opposé de son départ.', 'Partir de la droite et faire un demi-tour.')
      ]
    };
  },
  l_angass: (_c, f) => {
    const s = par(f, ['On perce quatre trous de fixation dans une bride de 1 m de rayon.', 'On fixe quatre spots sur un décor de vitrine rond de 1 m de rayon.', 'On place quatre repères sur une enseigne ronde de 1 m de rayon.', 'On dispose quatre bougies au bord d’une table ronde de 1 m de rayon.', 'On fixe quatre ventouses sur un cerceau de motricité de 1 m de rayon.']);
    return {
      t: 'Quatre points symétriques',
      s: `${s} Les quatre points sont placés de façon symétrique. Le premier, M, est à 35° : il est à 0,82 m à droite du centre et à 0,57 m au-dessus.`,
      q: [
        origine('l_angass', { c: 'Trouver l’angle du point N, à la même hauteur que M, de l’autre côté.', non: 'Le point N n’est pas à la même hauteur que M, de l’autre côté.', oui: '145 = 180 − 35. Les deux points sont symétriques par rapport à l’axe vertical.' }),
        X('Compléter les coordonnées du point placé à 145°.', (h) => [`Abscisse : ${h(-0.82)}`, `Ordonnée : ${h(0.57)}`], 'Le point est à gauche du centre : son abscisse est négative. Sa hauteur ne change pas.', 'Comparer la position des deux points.'),
        N('Quel angle correspond au point situé exactement à l’opposé de M ?', 215, '35 + 180 = 215', 'Ajouter un demi-tour.', { unit: '°' }),
        X('Compléter les coordonnées de ce point.', (h) => [`Abscisse : ${h(-0.82)}`, `Ordonnée : ${h(-0.57)}`], 'Les deux coordonnées changent de signe.', 'Ce point est à gauche du centre et en dessous.')
      ]
    };
  },
  vecteurs: (c) => {
    const m = c.trajet.mobile, de = m.startsWith('le ') ? m : m;
    return {
      t: 'Un seul ordre de déplacement',
      s: `${c.trajet.phrase} Il faut aller du point A(2 ; 1) au point B(6 ; 4). On donne un seul ordre : un déplacement horizontal, puis un déplacement vertical.`,
      q: [
        origine('vecteurs', { c: `Donner l'ordre qui amène ${de} de A à B.`, oui: 'L’ordre (4 ; 3) permet d’arriver exactement en B.' }),
        X('Retrouver cet ordre par le calcul, avec les coordonnées de A et de B.', (h) => [`Horizontal : 6 − 2 = ${h(4)}`, `Vertical : 4 − 1 = ${h(3)}`], 'On soustrait les coordonnées du départ à celles de l’arrivée.', 'Calculer « arrivée moins départ ».'),
        X('On part maintenant du point C(1 ; 2) avec le même ordre. Donner les coordonnées du point d’arrivée.', (h) => [`Abscisse : ${h(5)}`, `Ordonnée : ${h(5)}`], '1 + 4 = 5 et 2 + 3 = 5', 'Ajouter chaque déplacement à la coordonnée correspondante.'),
        C('Quel ordre permet de revenir de B à A ?', '(−4 ; −3)', ['(4 ; 3)', '(3 ; 4)', '(−3 ; −4)'], 'Il faut faire le même trajet en sens inverse.', 'Chercher comment annuler chaque déplacement.')
      ]
    };
  },
  l_colin: (c) => {
    const m = c.trajet.mobile;
    return {
      t: 'Un bouton qui règle le déplacement',
      s: `${c.trajet.phrase} Une touche commande le déplacement _u de coordonnées (2 ; 1). On choisit seulement un nombre k : le déplacement devient alors k × _u. L’arrivée souhaitée est le point orange.`,
      q: [
        origine('l_colin', { c: `Choisir le nombre k qui amène ${m} sur le point orange.`, non: 'Le point orange n’est pas encore atteint.' }),
        X('Calculer les coordonnées du déplacement pour k = 3.', (h) => [`Première coordonnée : 3 × 2 = ${h(6)}`, `Seconde coordonnée : 3 × 1 = ${h(3)}`], '3 × 2 = 6 et 3 × 1 = 3', 'Multiplier chaque coordonnée par 3.'),
        C('Que change un nombre k négatif ?', 'Le sens du déplacement', ['La direction du déplacement', 'Le point de départ', 'Rien du tout'], 'Le mobile reste sur la même droite, mais il part de l’autre côté.', 'Essayer k = 1, puis k = −1.'),
        N('Quelle valeur de k donne le déplacement de coordonnées (8 ; 4) ?', 4, '4 × 2 = 8 et 4 × 1 = 4', 'Le même nombre doit multiplier les deux coordonnées.')
      ]
    };
  },
  /* ---------- espace ---------- */
  l_sections: (_c, f) => {
    const o = par(f, ['Un pointeau en acier a la forme d’un cône', 'Une bougie décorative a la forme d’un cône', 'Un trophée d’entreprise en bois a la forme d’un cône', 'Un cône en chocolat plein est prêt à être décoré', 'Un plot de motricité en mousse a la forme d’un cône']);
    return {
      t: 'Où faut-il couper ?',
      s: `${o}. ${/^Une/.test(o) ? 'Elle' : 'Il'} mesure 10 cm de long et son grand bout a un rayon de 5 cm. On coupe une tranche bien droite, parallèle au grand bout.`,
      q: [
        origine('l_sections', { c: 'Couper à l’endroit où la tranche a un rayon de 3 cm.', non: 'Le rayon n’est pas de 3 cm.', oui: 'À 6 cm de la pointe, le rayon est de 3 cm. La tranche est une réduction du grand bout.', mots: [[/[Rr]ondelle/g, (m) => (m[0] === 'R' ? 'Tranche' : 'tranche')]] }),
        X('Lire le rayon de la tranche à deux endroits.', (h) => [`À 4 cm de la pointe : ${h(2)} cm`, `À 8 cm de la pointe : ${h(4)} cm`], 'Le rayon est toujours la moitié de la distance à la pointe.', 'Déplacer la coupe sur la figure.'),
        C('Quelle est la forme de la tranche vue de face ?', 'Un disque', ['Un triangle', 'Un rectangle', 'Un ovale'], 'Une coupe parallèle au grand bout a la même forme que lui.', 'Regarder le dessin de la tranche à plat.'),
        N('Un cylindre de 5 cm de rayon est coupé de la même façon, à 2 cm du bout. Quel est le rayon de la tranche ?', 5, 'Un cylindre a la même largeur partout.', 'Imaginer la coupe à plusieurs endroits du cylindre.', { unit: 'cm' })
      ]
    };
  },
  /* ---------- programmation ---------- */
  py_fonc: (c, f) => {
    const s = c.service, a = R(...s.f), v = R(...s.v), n = R(5, 9);
    return {
      t: 'Un calcul refait des centaines de fois',
      s: `${s.un} coûte ${a} € ${s.fixe}, puis ${v} € ${s.par}. Pour répondre aux clients, un programme refait toujours le même calcul. On lui donne un nom : « prix ».`,
      f: py('def prix(x):', `    return ${v} * x + ${a}`),
      q: [
        M(`Régler le nombre entre parenthèses pour obtenir ${v * n + a}.`, [G(S('Valeur de _x', 0, 10, 1, 0), `Retirer ${un(s.u)}`, `Ajouter ${un(s.u)}`)], objet(panier({ ic: UNITES[f], prix: () => '+ 1', max: 10, lieu: maj(s.u), lignes: (x) => [`prix(${x})`], caisses: [{ t: 'Résultat', v: (x) => v * x + a, u: '' }] })), (x) => x === n, `${v} × ${n} + ${a} = ${v * n + a}`, 'Le résultat n’est pas le bon.'),
        N('Quel résultat donne prix(4) ?', 4 * v + a, `${v} × 4 + ${a} = ${4 * v + a}`, 'Remplacer _x par 4 dans le calcul.'),
        C('Que représente le nombre écrit entre les parenthèses ?', maj(s.x), ['Le prix à payer', 'La somme fixe', 'Le nombre de lignes du programme'], `Ce nombre remplace _x dans le calcul ${v} × _x + ${a}.`, 'Chercher ce qui change d’un client à l’autre.'),
        N('De combien le résultat augmente-t-il quand on passe de prix(4) à prix(5) ?', v, `${5 * v + a} − ${4 * v + a} = ${v}`, 'Comparer les deux résultats.')
      ]
    };
  },
  l_listes: (_c, f) => {
    const [t, s, a, r, L, u] = par<[string, string, number, number, number, string]>(f, [
      ['Empiler des tôles', 'Une palette porte déjà 30 tôles. Un robot dépose 12 tôles à chaque passage. Il s’arrête dès que la palette en porte au moins 80.', 30, 12, 80, 'tôles'],
      ['Une collecte en caisse', 'La collecte d’un magasin contient 25 €. Chaque jour, les clients donnent 15 €. La collecte s’arrête dès qu’elle atteint au moins 100 €.', 25, 15, 100, '€'],
      ['Remplir une boîte d’archives', 'Une boîte contient 50 feuilles. On ajoute des dossiers de 40 feuilles. On arrête dès qu’elle en contient au moins 200.', 50, 40, 200, 'feuilles'],
      ['Chauffer une préparation', 'Une préparation est à 20 °C. Elle gagne 9 °C par minute. Le chauffage s’arrête dès que la température atteint au moins 63 °C.', 20, 9, 63, '°C'],
      ['Augmenter la durée de marche', 'Un patient marche 10 minutes le premier jour. Chaque jour, il marche 5 minutes de plus que la veille. Le programme s’arrête dès qu’il marche au moins 30 minutes.', 10, 5, 30, 'min']
    ]);
    const V = [a]; while (V[V.length - 1] < L) V.push(V[V.length - 1] + r);
    const n = V.length - 1;
    return {
      t, s: `${s} Un programme garde toutes les valeurs, dans l’ordre.`,
      f: py(`S = ${a}`, 'L = [S]', `while S < ${L}:`, `    S = S + ${r}`, '    L.append(S)'),
      q: [
        M('Trouver le nombre de répétitions après lequel le programme s’arrête.', [G(S('Répétitions', 0, n + 2, 1, 0), 'Une de moins', 'Répéter')], objet(etapes({ nom: 'Répétition', de: 0, a: n + 2, V: (x) => a + r * x, u, seuil: { v: L, t: `${L} ${u}` } })), (x) => x === n, `${a} + ${n} × ${r} = ${V[n]}. Le seuil de ${L} est atteint pour la première fois.`, 'Chercher la première valeur qui atteint le seuil.'),
        X('Compléter les valeurs gardées par le programme.', (h) => [`${a} ; ${h(V[1])} ; ${h(V[2])} ; ${h(V[3])}`], `On ajoute ${r} à chaque répétition.`, 'Partir de la valeur de départ.'),
        N('Combien de valeurs le programme a-t-il gardées à la fin, avec la valeur de départ ?', n + 1, `1 valeur de départ et ${n} répétitions : 1 + ${n} = ${n + 1}`, 'Ne pas oublier la valeur de départ.'),
        C(`S est égal à ${V[n - 1]}. Que fait le programme ?`, 'Il répète encore une fois les deux lignes décalées', ['Il s’arrête', 'Il recommence depuis la première ligne', 'Il efface les valeurs gardées'], `${V[n - 1]} est plus petit que ${L} : la condition est encore vraie.`, `Comparer ${V[n - 1]} et ${L}.`)
      ]
    };
  }
};
void fig;
void eur;
