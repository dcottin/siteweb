/* Contenu migré depuis Maths en série (src/actplus.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { rnd } from './content';
import { ACT } from './act1';
/* ===== Suite des activités : j'observe (tableau à remplir), je conclus (phrase à compléter), j'applique =====
   AP[id] = { o: [ligne 1, ligne 2, positions du curseur (la 1re est donnée en exemple), résultat, question, [réponse juste, autres]], k: conclusion, t: [question, réponse, aide] } */
export const AP: any = {
  tables: {
    o: [
      'Rangées bleues',
      'Chaises bleues',
      [1, 2, 3, 5],
      (v?: any) => 8 * v,
      'Quand on ajoute une rangée, de combien augmente le nombre de chaises ?',
      ['de 8', 'de 7', 'de 1']
    ],
    k: 'On peut couper un produit difficile en {{deux produits connus}}, puis {{ajouter les résultats}}.',
    t: ['Calculer 7 × 12 en coupant 12 en 10 et 2.', 84, '7 × 10 = 70 et 7 × 2 = 14']
  },
  decimaux: {
    o: ['Décalage', 'Nombre du bas', [-1, 0, 1], (v?: any) => [17.5, 1.75, 0.175][v + 1], 'Quel décalage aligne les deux virgules ?', ['0', '−1', '1']],
    k: 'Pour ajouter deux décimaux, on aligne {{les virgules}} pour ajouter ensemble {{les chiffres de même rang}}.',
    t: ['Calculer 12,4 + 3,85.', 16.25, 'Écrire 12,40 pour aligner les chiffres.']
  },
  priorites: {
    o: [
      'Tours de manège',
      'Prix payé (€)',
      [0, 1, 2, 4],
      (v?: any) => 5 + 2 * v,
      'Comment calcule-t-on le prix ?',
      ['On multiplie les tours par 2, puis on ajoute 5', 'On ajoute 5 aux tours, puis on multiplie par 2']
    ],
    k: "Sans parenthèses, on calcule {{la multiplication}} avant {{l'addition}}.",
    t: ['Un sac coûte 4 € et chaque pomme 0,50 €. Calculer 4 + 6 × 0,5.', 7, 'Commencer par 6 × 0,5.']
  },
  rel_add: {
    o: [
      'Déplacement',
      "Niveau d'arrivée",
      [3, -1, -2, 5],
      (v?: any) => -2 + v,
      "Avec un déplacement négatif, que fait l'ascenseur ?",
      ['Il descend', 'Il monte', 'Il ne bouge pas']
    ],
    k: 'Ajouter un nombre positif {{fait monter}}, ajouter un nombre négatif {{fait descendre}}.',
    t: ['La température est de −4 °C. Elle monte de 9 °C. Quelle est la nouvelle température ?', 5, 'Partir de −4 et monter de 9.']
  },
  rel_mul: {
    o: [
      'Temps (s)',
      'Position (m)',
      [3, 1, -1, -3],
      (v?: any) => -3 * v,
      'Quand le temps est négatif, de quel côté est la voiture ?',
      ['du côté positif', 'du côté négatif', 'au repère 0']
    ],
    k: 'Deux nombres de même signe donnent {{un produit positif}}. Deux nombres de signes contraires donnent {{un produit négatif}}.',
    t: [
      'Un réservoir perd 4 litres par minute. Calculer (−4) × (−5) pour savoir combien de litres il avait en plus 5 minutes plus tôt.',
      20,
      'Le produit de deux nombres négatifs est positif.'
    ]
  },
  frac_simpl: {
    o: [
      'Parts sur 4',
      'Parts égales sur 8',
      [1, 2, 3, 4],
      (v?: any) => 2 * v,
      'Comment passe-t-on des quarts aux huitièmes ?',
      ['On multiplie le nombre de parts par 2', 'On ajoute 4 parts', 'On garde le même nombre de parts']
    ],
    k: 'Une fraction ne change pas quand on multiplie ou divise {{le numérateur et le dénominateur}} par {{le même nombre}}.',
    t: ['Une pizza est coupée en 12 parts. Combien de parts faut-il pour manger {2|3} de la pizza ?', 8, 'Écrire {2|3} avec le dénominateur 12.']
  },
  frac_quant: {
    o: [
      'Heures restantes',
      'Heures déjà utilisées',
      [20, 15, 10, 5],
      (v?: any) => 20 - v,
      "Combien d'heures dure un quart de la batterie ?",
      ['5 h', '4 h', '10 h']
    ],
    k: "Pour prendre une fraction d'une quantité, on {{divise par le dénominateur}}, puis on {{multiplie par le numérateur}}.",
    t: ['Un film dure 120 minutes. On en a vu {2|3}. Combien de minutes a-t-on vues ?', 80, "Un tiers de 120, c'est 40."]
  },
  frac_add: {
    o: [
      'Nombre de parts',
      'Parts pour {1|4} de litre',
      [4, 8],
      (v?: any) => v / 4,
      'Quelle graduation permet de lire {1|4} et {3|8} ?',
      ['8 parts', '4 parts', '10 parts']
    ],
    k: "Avant d'ajouter deux fractions, on les écrit avec {{le même dénominateur}}, puis on ajoute {{les numérateurs}}.",
    t: ['On marche {1|2} heure, puis {1|4} heure. Quelle est la durée totale, en minutes ?', 45, '30 minutes, puis 15 minutes']
  },
  puissances: {
    o: [
      'Pliages',
      'Épaisseurs',
      [1, 2, 3, 4, 5],
      (v?: any) => 2 ** v,
      "Que devient le nombre d'épaisseurs à chaque pliage ?",
      ['Il double', 'Il augmente de 2', 'Il ne change pas']
    ],
    k: "Une puissance est {{un produit de facteurs égaux}}. L'exposant donne {{le nombre de facteurs}}.",
    t: [
      "Un message est envoyé à 3 personnes. Chacune l'envoie à 3 autres, puis encore une fois. Combien de messages sont envoyés à la 3^{e} étape ?",
      27,
      '3 × 3 × 3'
    ]
  },
  propor: {
    o: [
      "Verres d'eau",
      "Verres d'eau par verre de sirop",
      [3, 6, 9, 12],
      (v?: any) => v / 3,
      "Dans la première carafe, il y a 3 verres d'eau par verre de sirop. Quelle carafe a le même goût ?",
      ["celle qui contient 9 verres d'eau", "celle qui contient 6 verres d'eau", "celle qui contient 12 verres d'eau"]
    ],
    k: 'Dans une situation de proportionnalité, on multiplie toujours par {{le même nombre}}. Ajouter la même quantité {{ne convient pas}}.',
    t: ['Pour 4 personnes, il faut 300 g de pâtes. Combien de grammes faut-il pour 10 personnes ?', 750, 'Pour 2 personnes, il faut 150 g.']
  },
  pourcent: {
    o: [
      'Réduction (%)',
      'Somme enlevée (€)',
      [10, 20, 30, 50],
      (v?: any) => 0.6 * v,
      'Quand le pourcentage double, que devient la somme enlevée ?',
      ['Elle double aussi', 'Elle augmente de 10 €', 'Elle ne change pas']
    ],
    k: 'Un pourcentage se calcule {{sur le prix de départ}}. Pour comparer deux réductions, on les écrit {{dans la même unité}}.',
    t: ['Un casque coûte 80 €. Le magasin affiche −25 %. Quel est le nouveau prix ?', 60, "Un quart de 80 €, c'est 20 €."]
  },
  vitesse: {
    o: [
      'Temps (min)',
      'Distance à la première vitesse (km)',
      [10, 20, 40, 60],
      (v?: any) => v * 0.4,
      'Quand la durée double, que devient la distance ?',
      ['Elle double aussi', 'Elle augmente de 10 km', 'Elle ne change pas']
    ],
    k: 'La vitesse moyenne est {{la distance parcourue}} en {{une unité de temps}}.',
    t: ['Un train parcourt 150 km en 1 h 30 min. Quelle est sa vitesse moyenne, en km/h ?', 100, '1 h 30 min = 1,5 h']
  },
  conversions: {
    o: [
      'Longueur (cm)',
      'Longueur (m)',
      [100, 110, 120, 125],
      (v?: any) => v / 100,
      'Comment passe-t-on des centimètres aux mètres ?',
      ['On divise par 100', 'On multiplie par 100', 'On divise par 10']
    ],
    k: 'Avant de comparer deux mesures, on les écrit {{dans la même unité}}. De m vers cm, on {{multiplie par 100}}.',
    t: ['Une corde de 3,5 m est coupée en morceaux de 50 cm. Combien de morceaux obtient-on ?', 7, '3,5 m = 350 cm']
  },
  substitution: {
    o: [
      'Durée (h)',
      'Prix (€)',
      [1, 2, 4, 7],
      (v?: any) => 4 + 2 * v,
      'Que se passe-t-il pour chaque heure de plus ?',
      ['Le prix augmente de 2 €', 'Le prix augmente de 4 €', 'Le prix double']
    ],
    k: 'Une lettre remplace un nombre {{qui peut changer}}. Pour calculer, on {{remplace la lettre}} par sa valeur.',
    t: ['Un forfait coûte 3_x + 12 euros pour _x sorties. Calculer le prix de 5 sorties.', 27, '3 × 5 + 12']
  },
  reduire: {
    o: [
      'Valeur de _x',
      '2_x + 6',
      [1, 2, 3, 5],
      (v?: any) => 2 * v + 6,
      'Pour quelle valeur de _x trouve-t-on le même résultat avec 8_x ?',
      ['seulement pour _x = 1', 'pour toutes les valeurs', 'pour _x = 2']
    ],
    k: 'On ajoute {{les _x avec les _x}} et {{les nombres avec les nombres}}. On ne mélange pas les deux.',
    t: ['Pour _x = 10, combien vaut 2_x + 6 ?', 26, '2 × 10 + 6']
  },
  developper: {
    o: [
      'Valeur de _x',
      'Aire totale (m²)',
      [1, 2, 4, 7],
      (v?: any) => 4 * v + 12,
      'Quelle expression donne toujours cette aire ?',
      ['4_x + 12', '4_x + 3', '7_x']
    ],
    k: 'Le nombre placé devant la parenthèse {{multiplie chaque terme}} de {{la parenthèse}}.',
    t: ['Calculer 6 × 103 en écrivant 103 = 100 + 3.', 618, '6 × 100 + 6 × 3']
  },
  equations: {
    o: [
      "Masse d'une boîte (kg)",
      'Masse à gauche (kg)',
      [1, 2, 3, 5],
      (v?: any) => 3 * v + 2,
      'À droite, il y a 14 kg. Entre quelles masses se trouve la solution ?',
      ['entre 3 kg et 5 kg', 'entre 1 kg et 2 kg', 'au-delà de 5 kg']
    ],
    k: "Résoudre une équation, c'est {{trouver la valeur de l'inconnue}}. On fait {{la même opération des deux côtés}}.",
    t: ["4 places de cinéma et un pop-corn à 6 € coûtent 38 €. Quel est le prix d'une place, en euros ?", 8, '4_x + 6 = 38']
  },
  aires: {
    o: [
      'Position du sommet',
      'Aire (cm²)',
      [0, 2, 4, 8],
      () => 20,
      'Que peut-on dire de toutes ces aires ?',
      ['Elles sont égales', 'Elles augmentent', 'Elles diminuent']
    ],
    k: "L'aire d'un triangle ne dépend que {{de sa base}} et {{de sa hauteur}}.",
    t: ['Une voile triangulaire a une base de 3 m et une hauteur de 4 m. Quelle est son aire, en m² ?', 6, '{3 × 4|2}']
  },
  pythagore: {
    o: [
      'Angle (°)',
      'Aire du grand carré (cm²)',
      [60, 75, 90, 105],
      (v?: any) => rnd(25 - 24 * Math.cos((v * Math.PI) / 180), 1),
      "Quand l'angle est droit, que vaut l'aire du grand carré ?",
      ['la somme des deux petites aires', 'le double de la plus grande aire', 'la différence des deux petites aires']
    ],
    k: "Si le triangle est rectangle, le carré {{de l'hypoténuse}} est égal à {{la somme des carrés}} des deux autres côtés.",
    t: [
      'Une échelle est posée contre un mur. Son pied est à 5 dm du mur et elle touche le mur à 12 dm de haut. Quelle est sa longueur, en dm ?',
      13,
      '25 + 144 = 169 et 13 × 13 = 169'
    ]
  },
  volumes: {
    o: [
      'Nombre de couches',
      'Nombre de cubes',
      [1, 2, 3, 6],
      (v?: any) => 15 * v,
      'Par combien multiplie-t-on le nombre de couches ?',
      ['par 15', 'par 5', 'par 3']
    ],
    k: 'Volume = {{aire de la base}} multipliée par {{la hauteur}}.',
    t: ["Un aquarium a une base de 8 dm² et une hauteur d'eau de 5 dm. Combien de litres d'eau contient-il ?", 40, '1 dm³ = 1 L']
  },
  moyenne: {
    o: [
      'Niveau',
      'Vides à remplir',
      [2, 3, 5, 6],
      (v?: any) => [2, 4, 9].reduce((s?: any, n?: any) => s + Math.max(0, v - n), 0),
      'Au niveau 5, il y a 4 jetons au-dessus de la ligne. Que remarque-t-on ?',
      ['Les jetons au-dessus remplissent exactement les vides', 'Il manque des jetons', 'Il reste des jetons']
    ],
    k: 'La moyenne est la valeur obtenue en {{partageant le total}} en {{parts égales}}.',
    t: ['Quatre trajets durent 20, 25, 15 et 40 minutes. Quelle est la durée moyenne, en minutes ?', 25, 'La somme est 100.']
  },
  mediane: {
    o: [
      'Dernier trajet (min)',
      'Moyenne (min)',
      [30, 55, 80, 105],
      (v?: any) => (70 + v) / 5,
      'Pendant ce temps, que devient le trajet du milieu ?',
      ['Il reste à 20 min', 'Il augmente aussi', 'Il diminue']
    ],
    k: 'La médiane partage la série rangée en {{deux groupes de même effectif}}. Une valeur extrême {{ne la change pas}}.',
    t: ['Sept salaires journaliers, en euros : 60 ; 62 ; 65 ; 70 ; 74 ; 80 ; 300. Quelle est la médiane ?', 70, 'Chercher la valeur du milieu.']
  },
  probas: {
    o: [
      'Boules bleues du sac B',
      'Nombre total de boules',
      [7, 5, 3, 0],
      (v?: any) => v + 5,
      'Quand on enlève des boules bleues, que deviennent les chances de tirer une orange ?',
      ['Elles augmentent', 'Elles diminuent', 'Elles ne changent pas']
    ],
    k: 'Une probabilité compare {{les cas favorables}} au {{nombre total de cas}}.',
    t: [
      'Un sac contient 3 billes vertes et 9 billes noires. Quelle est la probabilité de tirer une verte, en écriture décimale ?',
      0.25,
      "3 sur 12, c'est 1 sur 4."
    ]
  },
  fonctions: {
    o: [
      'Nombre entré',
      'Résultat',
      [0, 2, 3, 6],
      (v?: any) => 2 * v + 3,
      'Quelle règle la machine applique-t-elle ?',
      ['multiplier par 2, puis ajouter 3', 'ajouter 4', 'multiplier par 5']
    ],
    k: 'Une fonction associe à chaque nombre {{un seul résultat}}, appelé {{son image}}.',
    t: ["Une machine applique _f(_x) = 5_x − 4. Quelle est l'image de 6 ?", 26, '5 × 6 − 4']
  },
  b_fracdec: {
    o: ['Niveau', 'Niveau en quarts', [0.25, 0.5, 0.75, 1], (v?: any) => 4 * v, 'Combien vaut un quart ?', ['0,25', '0,4', '1,4']],
    k: 'Une fraction est {{un quotient}} : on divise {{le numérateur par le dénominateur}}.',
    t: ['Un sac de 1 kg est rempli aux {3|5}. Quelle est la masse de son contenu, en kg ?', 0.6, '1 divisé par 5 = 0,2']
  },
  b_ecritures: {
    o: [
      'Cases coloriées',
      'Part du carré, en décimal',
      [5, 10, 20, 40],
      (v?: any) => v / 100,
      'Comment passe-t-on du pourcentage au nombre décimal ?',
      ['On divise par 100', 'On multiplie par 100', 'On divise par 10']
    ],
    k: "Un même nombre peut s'écrire avec {{une fraction, un décimal}} ou {{un pourcentage}}.",
    t: ['Dans une classe, {2|5} des élèves viennent à pied. Quel pourcentage cela représente-t-il ?', 40, '{2|5} = {40|100}']
  },
  b_compdec: {
    o: [
      'Second saut (m)',
      'Écart avec 3,7 m, en cm',
      [3.5, 3.6, 3.65, 3.69],
      (v?: any) => Math.round((3.7 - v) * 100),
      'Que faut-il pour que le second saut dépasse 3,7 m ?',
      ['un nombre de centimètres supérieur à 370', 'plus de chiffres après la virgule']
    ],
    k: 'On compare {{les chiffres de même rang}}, de gauche à droite. {{Le nombre de chiffres}} ne décide de rien.',
    t: ['Trois sauts mesurent 4,08 m, 4,8 m et 4,75 m. Quel est le plus long, en mètres ?', 4.8, 'Écrire 4,80.']
  },
  b_scien: {
    o: [
      'Exposant',
      'Zéros écrits après 15',
      [2, 3, 5, 8],
      (v?: any) => v - 1,
      "Que se passe-t-il quand l'exposant augmente de 1 ?",
      ['Le nombre est multiplié par 10', 'Le nombre augmente de 10', 'Le nombre double']
    ],
    k: "L'écriture scientifique est le produit d'un nombre {{compris entre 1 et 10}} et d'{{une puissance de 10}}.",
    t: ['La Lune est à environ 384 000 km de la Terre, soit 3,84 × 10 puissance n. Combien vaut n ?', 5, 'Compter les rangs entre 3,84 et 384 000.']
  },
  b_carres: {
    o: [
      'Côté (dalles)',
      'Nombre de dalles',
      [4, 5, 8, 10],
      (v?: any) => v * v,
      'Quand le côté passe de 4 à 8, que devient le nombre de dalles ?',
      ['Il est multiplié par 4', 'Il double', 'Il augmente de 8']
    ],
    k: "Le carré d'un nombre est ce nombre {{multiplié par lui-même}}. Ce n'est pas {{son double}}.",
    t: ['Un écran carré mesure 9 cm de côté. Quelle est son aire, en cm² ?', 81, '9 × 9']
  },
  b_divis: {
    o: [
      'Photos par page',
      'Photos qui restent',
      [4, 5, 6, 9],
      (v?: any) => 54 % v,
      'Que veut dire « il reste 0 photo » ?',
      ['54 est divisible par ce nombre', '54 est plus petit que ce nombre', '54 est impair']
    ],
    k: 'Un nombre est divisible par un autre quand {{le reste est nul}}. Pour 3 et 9, on regarde {{la somme des chiffres}}.',
    t: ['On range 135 billes dans des sachets de 9. Combien de sachets remplit-on, sans aucun reste ?', 15, '1 + 3 + 5 = 9 : 135 est divisible par 9.']
  },
  b_droite: {
    o: [
      'Pression',
      "Intervalles entre 2 et l'aiguille",
      [2.2, 2.4, 2.8, 3],
      (v?: any) => Math.round((v - 2) * 5),
      'Combien vaut un intervalle ?',
      ['0,2 bar', '0,1 bar', '0,5 bar']
    ],
    k: "On calcule d'abord {{la valeur d'un intervalle}}, puis on {{compte les intervalles}}.",
    t: ['Entre 20 °C et 30 °C, un thermomètre a 5 intervalles. Quelle température lit-on au 4^{e} trait après 20 ?', 28, 'Un intervalle vaut 2 °C.']
  },
  b_vocab: {
    o: [
      'Valeur de _n',
      'Résultat de A',
      [0, 1, 4, 6],
      (v?: any) => 2 * v + 3,
      'Avec B, le résultat dépasse toujours celui de A. De combien ?',
      ['de 3', 'de 2', 'cela dépend de _n']
    ],
    k: "{{L'ordre des opérations}} change le résultat. Les parenthèses montrent {{ce que l'on calcule}} en premier.",
    t: ['Quel est le double de la somme de 7 et de 5 ?', 24, "Calculer d'abord la somme."]
  },
  b_prog: {
    o: [
      'Nombre de départ',
      'Résultat',
      [2, 3, 5, 10],
      (v?: any) => 4 * v + 6,
      'Quand le nombre de départ augmente de 1, que devient le résultat ?',
      ['Il augmente de 4', 'Il augmente de 6', 'Il augmente de 1']
    ],
    k: 'Pour retrouver le nombre de départ, on {{part du résultat}} et on fait {{les opérations contraires}}.',
    t: ['On choisit un nombre, on le multiplie par 5, puis on enlève 3. On trouve 42. Quel est le nombre de départ ?', 9, 'Ajouter 3, puis diviser par 5.']
  },
  b_instr: {
    o: [
      'Angle de rotation (°)',
      'Angle entre les deux côtés (°)',
      [60, 90, 120, 150],
      (v?: any) => 180 - v,
      'Pour obtenir un angle de 60° entre deux côtés, de combien faut-il tourner ?',
      ['de 120°', 'de 60°', 'de 90°']
    ],
    k: 'Une boucle permet de {{répéter les mêmes instructions}}. Le tour complet de 360° est {{partagé entre les virages}}.',
    t: ['Un robot trace un polygone régulier à 8 côtés. De combien de degrés tourne-t-il à chaque sommet ?', 45, '{360|8}']
  },
  b_repere: {
    o: [
      'Horizontal',
      'Écart avec la balise',
      [
        [0, [0, 0]],
        [2, [2, 0]],
        [-1, [-1, 0]],
        [-5, [-5, 0]]
      ],
      (v?: any) => Math.abs(v + 3),
      "Que veut dire un nombre négatif à l'horizontale ?",
      ['un déplacement vers la gauche', 'un déplacement vers la droite', 'un déplacement vers le bas']
    ],
    k: "Les coordonnées se lisent dans l'ordre : d'abord {{le déplacement horizontal}}, puis {{le déplacement vertical}}.",
    t: ['Un drone est en (1 ; 4). Il avance de 5 vers la droite. Quelle est sa nouvelle abscisse ?', 6, "Seule l'abscisse change."]
  },
  b_codage: {
    o: [
      'Position de A',
      'Position de la hauteur par rapport au milieu',
      [3.5, 4, 5, 8],
      (v?: any) => Math.abs(v - 4),
      'Pour quelle position a-t-on AB = AC ?',
      ['seulement au milieu, en 4', 'pour toutes les positions', 'en 3,5 et en 4,5']
    ],
    k: "On ne conclut jamais {{à l'œil}}. Seuls {{les codes de la figure}} donnent des informations sûres.",
    t: ['Un triangle a trois côtés qui portent le même code. Un côté mesure 7 cm. Quel est son périmètre, en cm ?', 21, 'Les trois côtés ont la même longueur.']
  },
  b_angles: {
    o: [
      'Ouverture (°)',
      'Angle restant (°)',
      [30, 60, 90, 150],
      (v?: any) => 180 - v,
      'Que peut-on dire de la somme des deux angles ?',
      ['Elle est toujours égale à 180°', 'Elle augmente', 'Elle est toujours égale à 90°']
    ],
    k: 'On nomme un angle en le comparant {{à 90° et à 180°}}. Deux angles qui forment une ligne droite ont une somme {{égale à 180°}}.',
    t: ["Un ordinateur portable est ouvert à 115°. De combien de degrés peut-on encore l'ouvrir pour le mettre à plat ?", 65, '180 − 115']
  },
  b_somang: {
    o: [
      'Position du sommet',
      'Somme des trois angles (°)',
      [5, 2, 4, 8],
      () => 180,
      'Que remarque-t-on ?',
      ['La somme est toujours la même', 'La somme augmente', 'La somme diminue']
    ],
    k: 'Dans {{tous les triangles}}, la somme des trois angles est {{égale à 180°}}.',
    t: [
      "Un toit a la forme d'un triangle isocèle. L'angle du haut mesure 100°. Combien mesure chacun des deux autres angles, en degrés ?",
      40,
      'Partager 80° en deux.'
    ]
  },
  b_solides: {
    o: [
      'Pailles utilisées',
      'Pailles encore à poser',
      [3, 6, 9, 12],
      (v?: any) => 12 - v,
      "Combien d'arêtes une boîte à chaussures a-t-elle ?",
      ['12', '8', '6']
    ],
    k: 'Un pavé droit a {{6 faces, 12 arêtes}} et {{8 sommets}}.',
    t: ['On construit une pyramide à base carrée avec des pailles. Combien de pailles faut-il ?', 8, '4 pour la base et 4 qui montent vers le sommet']
  },
  b_transfo: {
    o: [
      'Rotation (°)',
      'Rotation encore à faire (°)',
      [0, 60, 90, 180],
      (v?: any) => 180 - v,
      'À quoi correspond une rotation de 180° ?',
      ['à un demi-tour', 'à un pliage', 'à un glissement']
    ],
    k: 'Glisser, plier ou faire un demi-tour : ces mouvements conservent {{les longueurs et les angles}}. Un demi-tour est {{une symétrie centrale}}.',
    t: ['Une figure a un périmètre de 24 cm. On la fait glisser. Quel est le périmètre de son image, en cm ?', 24, 'Les longueurs sont conservées.']
  },
  b_thales: {
    o: [
      "Hauteur de l'arbre (m)",
      'Longueur de son ombre (m)',
      [2, 4, 6, 8],
      (v?: any) => 1.5 * v,
      "Quand la hauteur double, que devient l'ombre ?",
      ['Elle double aussi', 'Elle augmente de 2 m', 'Elle ne change pas']
    ],
    k: 'Avec deux droites parallèles, {{les longueurs des deux triangles}} sont {{proportionnelles}}.',
    t: [
      "Au même moment, un poteau de 5 m a une ombre de 8 m. Quelle est la longueur de l'ombre d'un mur de 2,5 m, en mètres ?",
      4,
      'Le mur est deux fois plus petit.'
    ]
  },
  b_cos: {
    o: [
      "Longueur de l'échelle (m)",
      'Distance du pied au mur (m)',
      [1, 2, 4, 6],
      (v?: any) => v / 2,
      'Que vaut toujours le quotient « distance au mur sur longueur » ?',
      ['0,5', '2', "cela dépend de l'échelle"]
    ],
    k: "Pour un angle donné, le quotient {{adjacent sur hypoténuse}} est {{toujours le même}}. C'est le cosinus de l'angle.",
    t: ['Une échelle de 5 m fait un angle de 60° avec le sol. À quelle distance du mur est son pied, en mètres ?', 2.5, 'cos 60° = 0,5']
  },
  b_convav: {
    o: ['Nombre de rangées', 'Nombre de carreaux', [1, 3, 5, 8], (v?: any) => 10 * v, 'Combien de carreaux contient une rangée ?', ['10', '100', '1']],
    k: 'Pour les aires, on multiplie {{deux fois par 10}}. Pour les volumes, on multiplie {{trois fois par 10}}.',
    t: ['Une nappe a une aire de 2 m². Quelle est son aire en dm² ?', 200, '1 m² = 100 dm²']
  },
  b_durees: {
    o: [
      'Minutes écoulées',
      'Minutes avant la fin du film',
      [0, 20, 80, 105],
      (v?: any) => 105 - v,
      'Au bout de 20 minutes, quelle heure est-il ?',
      ['15 h', '14 h 60', '14 h 20']
    ],
    k: 'Une heure compte {{60 minutes}}. Pour calculer une durée, on passe par {{les heures entières}}.',
    t: ['Un train part à 9 h 50 et arrive à 11 h 15. Combien de minutes dure le trajet ?', 85, '10 min, puis 1 h, puis 15 min']
  },
  b_perim: {
    o: [
      'Rotation (°)',
      'Rotation encore à faire pour un tour (°)',
      [0, 90, 180, 360],
      (v?: any) => 360 - v,
      "Au bout d'un tour, à quoi est égale la distance parcourue ?",
      ['au périmètre de la roue', 'au diamètre de la roue', 'au rayon de la roue']
    ],
    k: "Le périmètre est {{la longueur du contour}}. Celui d'un cercle est {{π × diamètre}}.",
    t: ['On clôture un jardin rectangulaire de 15 m sur 8 m. Combien de mètres de clôture faut-il ?', 46, '2 × (15 + 8)']
  },
  b_graph: {
    o: [
      "L'axe commence à",
      'Hauteur visible de la barre A',
      [45, 30, 15, 0],
      (v?: any) => 50 - v,
      'Avec quel axe les hauteurs respectent-elles les ventes ?',
      ['un axe qui commence à 0', 'un axe qui commence à 45', "n'importe quel axe"]
    ],
    k: "Avant de lire un graphique, on regarde {{le titre et les axes}}. La valeur se lit {{sur la graduation}}, pas à l'œil.",
    t: ["Un axe commence à 100. Une barre monte jusqu'à 130, une autre jusqu'à 145. Quel est l'écart entre les deux valeurs ?", 15, '145 − 130']
  },
  b_recprop: {
    o: [
      'Nombre de photos',
      'Prix dans la boutique B (€)',
      [1, 2, 4, 6],
      (v?: any) => 2 * v + 1,
      'Dans la boutique B, le prix double-t-il quand le nombre de photos double ?',
      ['Non', 'Oui']
    ],
    k: "Il y a proportionnalité quand on multiplie toujours par {{le même nombre}}. Les points sont alors {{alignés avec l'origine}}.",
    t: ['Dans la boutique A, une photo coûte 2 €. Combien coûtent 15 photos, en euros ?', 30, 'Le prix est proportionnel au nombre de photos.']
  },
  b_fgraph: {
    o: [
      'Durée (h)',
      'Distance au refuge (km)',
      [0, 2, 4, 5],
      (v?: any) => rnd(+AP.lire(v), 2),
      'Que fait le groupe entre 4 h et 6 h ?',
      ['Il se rapproche du refuge', "Il s'éloigne du refuge", 'Il ne bouge pas']
    ],
    k: "Pour lire une image, on part de {{l'axe horizontal}}. Un nombre peut avoir {{plusieurs antécédents}}.",
    t: ["Une courbe passe par les points (1 ; 4), (3 ; 7) et (6 ; 4). Combien d'antécédents de 4 connaît-on ?", 2, "Chercher les points d'ordonnée 4."]
  },
  coef_mult: {
    o: [
      'Coefficient',
      'Prix obtenu pour 100 € (€)',
      [0.15, 0.85, 1.15, 1.5],
      (v?: any) => 100 * v,
      'Avec un coefficient plus petit que 1, que fait le prix ?',
      ['Il baisse', 'Il augmente', 'Il ne change pas']
    ],
    k: 'Pour une hausse, le coefficient est {{1 + taux}}. Pour une baisse, il est {{1 − taux}}.',
    t: ['Un loyer de 500 € augmente de 4 %. Quel est le nouveau loyer, en euros ?', 520, '500 × 1,04']
  },
  tva: {
    o: [
      'Prix HT (€)',
      'Prix TTC (€)',
      [80, 90, 100, 120],
      (v?: any) => 1.2 * v,
      'Par quel nombre multiplie-t-on le prix HT ?',
      ['par 1,2', 'par 0,2', 'par 20']
    ],
    k: 'La TVA se calcule {{sur le prix HT}}. Pour revenir au prix HT, on {{divise par le coefficient}}.',
    t: ['Un outil coûte 60 € TTC, avec une TVA de 20 %. Quel est son prix HT, en euros ?', 50, '{60|1,2}']
  },
  evolution: {
    o: [
      'Hausse du café (%)',
      'Prix du café (€)',
      [5, 10, 25, 50],
      (v?: any) => 2 * (1 + v / 100),
      'Quelle hausse fait passer le café de 2 € à 2,50 € ?',
      ['25 %', '50 %', '5 %']
    ],
    k: "Le taux d'évolution compare {{l'écart}} à {{la valeur de départ}}.",
    t: ["Une ville passe de 8 000 à 10 000 habitants. Quel est le taux d'évolution, en % ?", 25, '{2 000|8 000}']
  },
  affine_coef: {
    o: [
      'Nombre de km',
      'Prix (€)',
      [
        [0, [2, 1]],
        [1, [2, 1]],
        [4, [2, 1]],
        [6, [2, 1]]
      ],
      (v?: any) => 2 * v + 1,
      'De combien augmente le prix pour chaque kilomètre de plus ?',
      ['de 2 €', 'de 1 €', 'de 3 €']
    ],
    k: "Le coefficient directeur dit {{de combien on monte}} quand _x augmente de 1. L'ordonnée à l'origine est {{l'image de 0}}.",
    t: ["Un abonnement coûte 15 € par mois, plus 20 € d'inscription. Quel est le prix de 6 mois, en euros ?", 110, '15 × 6 + 20']
  },
  fct_sens: {
    o: [
      'Débit _a (L/min)',
      'Quantité après 6 minutes (L)',
      [3, 0, -2, -4],
      (v?: any) => 30 + 6 * v,
      "Quand _a est égal à 0, que fait la quantité d'eau ?",
      ['Elle reste constante', 'Elle augmente', 'Elle diminue']
    ],
    k: "Si le coefficient directeur est positif, la fonction {{est croissante}}. S'il est négatif, elle {{est décroissante}}.",
    t: ['Une bougie de 20 cm perd 2 cm par heure. Quelle est sa hauteur après 6 heures, en cm ?', 8, '20 − 2 × 6']
  },
  moy_pond: {
    o: [
      'Avis à 1 étoile',
      'Total des étoiles',
      [2, 4, 8, 12],
      (v?: any) => 40 + v,
      'Quand on ajoute des avis à 1 étoile, que fait la moyenne ?',
      ['Elle baisse', 'Elle augmente', 'Elle ne change pas']
    ],
    k: 'Chaque valeur compte {{autant de fois}} que {{son effectif}}.',
    t: ['3 élèves ont 8 et 7 élèves ont 14. Quelle est la moyenne ?', 12.2, '{3 × 8 + 7 × 14|10}']
  },
  frequence: {
    o: [
      'Défauts sur 100',
      'Défauts sur 50',
      [6, 10, 12, 20],
      (v?: any) => v / 2,
      'La machine A a 6 défauts sur 50. À combien de défauts sur 100 cela correspond-il ?',
      ['12', '6', '3']
    ],
    k: "La fréquence est {{le quotient de l'effectif}} par {{l'effectif total}}. Elle permet de comparer.",
    t: ['Sur 80 clients, 20 paient en espèces. Quelle est la fréquence, en % ?', 25, '{20|80} = 0,25']
  },
  suite_suiv: {
    o: [
      'Nombre de chaises',
      'Hauteur (cm)',
      [1, 2, 3, 6],
      (v?: any) => 75 + 5 * v,
      "Que fait-on pour passer d'une hauteur à la suivante ?",
      ['On ajoute toujours 5', 'On multiplie toujours par 5', 'On ajoute toujours 80']
    ],
    k: 'Quand on {{ajoute toujours le même nombre}}, la suite est arithmétique. Ce nombre est {{la raison}}.',
    t: ['Le premier terme est 80 et la raison est 5. Quel est le terme de rang 4 ?', 95, '80 ; 85 ; 90 ; …']
  },
  suite_terme: {
    o: [
      'Numéro du trou',
      "Nombre d'espaces depuis le 1^{er} trou",
      [2, 4, 7, 10],
      (v?: any) => v - 1,
      "Comment trouve-t-on le nombre d'espaces ?",
      ['On enlève 1 au numéro', 'On garde le numéro', 'On ajoute 1 au numéro']
    ],
    k: 'Pour aller du 1^{er} terme au _n^{e}, on ajoute la raison {{_n − 1 fois}}, et non {{_n fois}}.',
    t: [
      'Le 1^{er} poteau est à 3 m du portail, puis les poteaux sont espacés de 5 m. À quelle distance du portail est le 12^{e} poteau, en mètres ?',
      58,
      '3 + 11 × 5'
    ]
  },
  suite_raison: {
    o: [
      'Écart (cm)',
      'Hauteur de la 5^{e} étagère (cm)',
      [10, 20, 25, 30],
      (v?: any) => 20 + 4 * v,
      "Combien de fois l'écart est-il ajouté ?",
      ['4 fois', '5 fois', '3 fois']
    ],
    k: "Pour retrouver la raison, on divise {{l'écart total}} par {{le nombre d'intervalles}}.",
    t: ["Un loyer passe de 400 € à 460 € en augmentant 3 fois de la même somme. De combien d'euros augmente-t-il chaque fois ?", 20, '{60|3}']
  },
  suite_somme: {
    o: [
      'Écart entre les piles',
      'Tubes dans les deux piles',
      [8, 4, 0],
      () => 110,
      'Que forment les deux piles quand elles se touchent ?',
      ['un rectangle de 10 rangées de 11 tubes', 'un carré de 10 rangées de 10 tubes', 'un triangle']
    ],
    k: 'La somme est égale au {{nombre de termes}} multiplié par {{la moyenne du premier et du dernier}} terme.',
    t: [
      'Un théâtre a 10 rangées : 20 places au 1^{er} rang, puis 2 de plus à chaque rang, et 38 au dernier. Combien y a-t-il de places ?',
      290,
      '10 × {20 + 38|2}'
    ]
  },
  poly_image: {
    o: [
      'Vitesse _x',
      'Distance de freinage (m)',
      [3, 4, 6, 8],
      (v?: any) => v * v,
      'Quand _x passe de 3 à 6, par combien la distance de freinage est-elle multipliée ?',
      ['par 4', 'par 2', 'par 3']
    ],
    k: 'Pour calculer une image, on {{remplace chaque _x}} par le nombre, puis on respecte {{les priorités de calcul}}.',
    t: ["Calculer la distance d'arrêt _f(_x) = _x^{2} + 3_x pour _x = 9, en mètres.", 108, '81 + 27']
  },
  derivee2: {
    o: [
      'Valeur de _x',
      'Pente de la tangente',
      [-1, 0, 1, 2],
      (v?: any) => 2 * v,
      'Quel calcul donne la pente à partir de _x ?',
      ['multiplier _x par 2', 'ajouter 2 à _x', 'multiplier _x par lui-même']
    ],
    k: 'La fonction qui donne {{la pente en chaque point}} est {{la fonction dérivée}}.',
    t: ["Pour _f(_x) = _x^{2}, quelle est la pente de la tangente au point d'abscisse 7 ?", 14, '_f′(_x) = 2_x']
  },
  extremum: {
    o: [
      'Bords relevés (cm)',
      'Aire (cm²)',
      [1, 3, 5, 7],
      (v?: any) => -2 * v * v + 20 * v,
      "Que fait l'aire quand _x augmente ?",
      ['Elle augmente, puis elle diminue', 'Elle augmente toujours', 'Elle diminue toujours']
    ],
    k: "À un maximum, {{la dérivée s'annule}} et elle passe {{du positif au négatif}}.",
    t: ['Le bénéfice est _f(_x) = −_x^{2} + 12_x. Sa dérivée est −2_x + 12. Pour quelle valeur de _x est-il maximal ?', 6, 'Résoudre −2_x + 12 = 0.']
  },
  evol_succ: {
    o: [
      'Remise unique (%)',
      'Prix payé (€)',
      [70, 50, 20, 60],
      (v?: any) => 100 - v,
      'Le prix final est de 40 €. Quelle remise unique donne ce prix ?',
      ['60 %', '70 %', '30 %']
    ],
    k: "Pour des évolutions successives, on {{multiplie les coefficients}}. On n'ajoute jamais {{les pourcentages}}.",
    t: ['Un prix de 200 € augmente de 10 %, puis baisse de 10 %. Quel est le prix final, en euros ?', 198, '200 × 1,1 × 0,9']
  },
  proba_union: {
    o: [
      'Clients ayant acheté les deux',
      'Nombre réel de clients',
      [0, 3, 8, 15],
      (v?: any) => 33 - v,
      'Dans 18 + 15, combien de fois compte-t-on les clients qui ont acheté les deux ?',
      ['deux fois', 'une fois', 'trois fois']
    ],
    k: 'Pour compter A ou B, on ajoute les deux groupes, puis on enlève {{une fois la partie commune}}, comptée {{deux fois}}.',
    t: ['P(A) = 0,6, P(B) = 0,3 et P(A ∩ B) = 0,1. Calculer P(A ∪ B).', 0.8, '0,6 + 0,3 − 0,1']
  },
  point_moyen: {
    o: [
      "Abscisse de l'entrepôt",
      'Somme des écarts à droite',
      [
        [1, [1, 5]],
        [3, [3, 5]],
        [4, [4, 5]],
        [5, [5, 5]]
      ],
      (v?: any) => [1, 3, 5, 7].reduce((s?: any, n?: any) => s + Math.max(0, n - v), 0),
      'En 4, la somme des écarts à gauche est aussi 4. Que dit-on alors ?',
      ['Les écarts se compensent', "L'entrepôt est trop à droite", "L'entrepôt est trop à gauche"]
    ],
    k: 'Le point moyen a pour coordonnées {{la moyenne des abscisses}} et {{la moyenne des ordonnées}}.',
    t: ["Trois points ont pour ordonnées 4, 9 et 11. Quelle est l'ordonnée du point moyen ?", 8, '{24|3}']
  },
  trigo: {
    o: [
      'Longueur de la rampe (m)',
      'Hauteur atteinte (m)',
      [2, 3, 4, 6],
      (v?: any) => v / 2,
      'Que vaut toujours le quotient « hauteur sur longueur » ?',
      ['0,5', '2', 'cela dépend de la rampe']
    ],
    k: "Dans un triangle rectangle, le quotient de deux côtés ne dépend que {{de l'angle}}. « Opposé sur hypoténuse » est {{le sinus de l'angle}}.",
    t: ['Une rampe de 9 m fait un angle de 30° avec le sol. Quelle hauteur atteint-elle, en mètres ?', 4.5, 'sin 30° = 0,5']
  },
  vecteurs: {
    o: [
      'Déplacement horizontal',
      'Écart horizontal avec B',
      [
        [1, [1, 0]],
        [2, [2, 0]],
        [4, [4, 0]],
        [6, [6, 0]]
      ],
      (v?: any) => Math.abs(v - 4),
      'Quel déplacement horizontal amène au-dessous de B ?',
      ['4', '3', '6']
    ],
    k: 'Un vecteur décrit {{un déplacement}}. Ses coordonnées se calculent avec {{arrivée − départ}}.',
    t: ["A(3 ; 1) et B(8 ; 6). Quelle est l'abscisse du vecteur qui va de A à B ?", 5, '8 − 3']
  },
  geo_reco: {
    o: [
      'Année',
      "Salaire de l'offre A (€)",
      [1, 2, 3, 6],
      (v?: any) => 900 + 100 * v,
      "L'offre B est multipliée chaque année par 1,08. Laquelle de ces suites est géométrique ?",
      ["l'offre B", "l'offre A", 'les deux']
    ],
    k: 'Ajouter toujours le même nombre donne {{une suite arithmétique}}. Multiplier toujours par le même nombre donne {{une suite géométrique}}.',
    t: ['Une suite géométrique commence par 7 ; 21 ; 63. Quel est le terme suivant ?', 189, 'On multiplie par 3.']
  },
  geo_suiv: {
    o: [
      'Nombre de passages',
      'Épaisseur (mm)',
      [0, 1, 2, 4],
      (v?: any) => 16 / 2 ** v,
      "Que fait-on pour passer d'une épaisseur à la suivante ?",
      ['On multiplie par 0,5', 'On enlève 8', 'On multiplie par 2']
    ],
    k: 'Dans une suite géométrique, on multiplie toujours {{par la raison}}. On la trouve en divisant {{un terme par le précédent}}.',
    t: ['Une culture de 200 bactéries est multipliée par 3 chaque heure. Combien y en a-t-il après 2 heures ?', 1800, '200 × 3 × 3']
  },
  geo_terme: {
    o: [
      'Jour',
      'Nombre de doublements',
      [1, 2, 4, 15],
      (v?: any) => v - 1,
      'Au jour _n, combien de fois a-t-on doublé la somme ?',
      ['_n − 1 fois', '_n fois', '2_n fois']
    ],
    k: "Pour aller du 1^{er} terme au _n^{e}, on multiplie par la raison {{_n − 1 fois}} : c'est {{une puissance de _q}}.",
    t: ['Une suite géométrique a pour premier terme 3 et pour raison 2. Quel est le terme de rang 6 ?', 96, '3 × 2^{5}']
  },
  expo: {
    o: [
      'Valeur de _q',
      '_q^{2}',
      [0.5, 1, 1.5, 2],
      (v?: any) => v * v,
      "Quand _q est plus petit que 1, que fait le nombre d'abonnés ?",
      ['Il diminue', 'Il augmente', 'Il ne change pas']
    ],
    k: 'La fonction _q^{_x} est croissante si {{_q est supérieur à 1}} et décroissante si {{_q est compris entre 0 et 1}}.',
    t: ['Une page a 1 000 abonnés. Leur nombre est multiplié par 1,1 chaque mois. Combien y en a-t-il après 2 mois ?', 1210, '1 000 × 1,1^{2}']
  },
  logdec: {
    o: [
      'Exposant',
      'Puissance de 10',
      [0, 1, 2, 3],
      (v?: any) => 10 ** v,
      "Pour obtenir 500, l'exposant est-il un entier ?",
      ['Non, il est entre 2 et 3', "Oui, c'est 5", "Oui, c'est 2"]
    ],
    k: "Le logarithme décimal d'un nombre est {{l'exposant à donner à 10}} pour {{obtenir ce nombre}}.",
    t: ['Combien vaut log(100 000) ?', 5, '100 000 = 10^{5}']
  },
  derivee3: {
    o: ['Valeur de _x', 'Pente de la tangente', [0, 0.5, 1, 2], (v?: any) => 3 * v * v, 'Quel calcul donne la pente ?', ['3 × _x^{2}', '3 × _x', '_x^{3}']],
    k: "Pour dériver _x^{3}, {{l'exposant passe devant}}, puis {{il baisse de 1}}.",
    t: ['Pour _f(_x) = _x^{3}, combien vaut _f′(4) ?', 48, '3 × 16']
  },
  arbre: {
    o: [
      'Pièces du fournisseur A',
      'Pièces avec un défaut',
      [100, 50, 20, 0],
      (v?: any) => 0.2 * v + 0.1 * (100 - v),
      'Quand on commande plus de pièces à A, que devient le nombre de défauts ?',
      ['Il augmente', 'Il diminue', 'Il ne change pas']
    ],
    k: "On {{multiplie les probabilités}} le long d'un chemin, puis on {{ajoute les chemins}} qui mènent à l'événement.",
    t: ['70 % des clients paient par carte, et 10 % de ceux-ci demandent un ticket. Quelle est la probabilité de « carte et ticket » ?', 0.07, '0,7 × 0,1']
  },
  interets: {
    o: [
      'Années',
      'Capital du placement A (€)',
      [0, 1, 2, 5],
      (v?: any) => 1000 + 100 * v,
      'Le placement B donne 1 210 € après 2 ans. Pourquoi est-ce plus que A ?',
      ['Les intérêts de la 1^{re} année rapportent aussi', 'Le taux augmente', 'Le capital de départ est plus grand']
    ],
    k: "Avec des intérêts composés, les intérêts {{s'ajoutent au capital}} et {{rapportent à leur tour}}.",
    t: ["On place 2 000 € à 5 % d'intérêts composés. Quel est le capital après 2 ans, en euros ?", 2205, '2 000 × 1,05 × 1,05']
  },
  ajustement: {
    o: [
      'Pente de la droite',
      'Prévision pour la semaine 6',
      [4, 8, 10, 14],
      (v?: any) => 6 * v + 10,
      "Quelle pente donne la plus petite somme d'écarts ?",
      ['10', '4', '14']
    ],
    k: "La droite d'ajustement passe {{au plus près des points}}. Son équation sert à {{estimer une valeur}}.",
    t: ["Une droite d'ajustement a pour équation _y = 6_x + 15. Estimer _y pour _x = 10.", 75, '6 × 10 + 15']
  },
  n_diveucl: {
    o: [
      'Sachets complets',
      'Chouquettes qui restent',
      [0, 2, 3, 4],
      (v?: any) => 29 - 6 * v,
      'Avec 3 sachets, il reste 11 chouquettes. Que peut-on encore faire ?',
      ['remplir un sachet de plus', "rien, c'est terminé"]
    ],
    k: 'On forme {{le plus de groupes complets}} possible. Le reste est toujours {{plus petit que le diviseur}}.',
    t: ['50 élèves partent en minibus de 8 places. Combien de minibus faut-il pour emmener tout le monde ?', 7, '50 = 8 × 6 + 2']
  },
  n_cercle: {
    o: [
      'Ruban (cm)',
      'Nombre de diamètres',
      [20, 10, 30, 40],
      (v?: any) => v / 10,
      'Avec 30 cm de ruban, soit 3 diamètres, fait-on le tour ?',
      ['Presque : il manque un petit morceau', 'Oui, exactement', 'Non, il en faut le double']
    ],
    k: "La longueur d'un cercle est égale à {{π × diamètre}}, avec π {{un peu plus grand que 3}}.",
    t: ['Une table ronde a un diamètre de 100 cm. Quelle est la longueur de son bord, en cm ? Prendre 3,14 pour π.', 314, '3,14 × 100']
  },
  n_symaxe: {
    o: [
      'Profondeur du reflet',
      'Distance entre la lampe et son reflet',
      [
        [1, [5, 1]],
        [2, [5, 2]],
        [3, [5, 3]],
        [4, [5, 4]]
      ],
      (v?: any) => 3 + v,
      'La lampe est à 3 carreaux de la surface. À quelle distance est son reflet ?',
      ["à la même distance, de l'autre côté", 'deux fois plus loin', 'plus près de la surface']
    ],
    k: "Deux points symétriques sont {{à la même distance de l'axe}}, sur {{une même perpendiculaire}}.",
    t: ["Un point est à 4,5 cm de l'axe. Quelle distance le sépare de son symétrique, en cm ?", 9, '2 × 4,5']
  },
  n_hasard: {
    o: [
      'Billes perdantes dans B',
      'Nombre total de billes',
      [2, 4, 6, 10],
      (v?: any) => v + 2,
      'Quand on ajoute des billes perdantes, que deviennent les chances de gagner ?',
      ['Elles diminuent', 'Elles augmentent', 'Elles ne changent pas']
    ],
    k: 'Pour mesurer une chance, on compare {{les cas favorables}} au {{nombre total de cas}}.',
    t: ['Une roue a 10 secteurs, dont 3 gagnants. Quelle est la probabilité de gagner, en écriture décimale ?', 0.3, '3 sur 10']
  },
  n_parall: {
    o: [
      'Angle du bas (°)',
      "Écart avec l'angle du haut (°)",
      [45, 50, 60, 75],
      (v?: any) => Math.abs(v - 60),
      "Que se passe-t-il quand l'écart est 0 ?",
      ['Les rails sont parallèles', 'Les rails se coupent', 'Les rails sont perpendiculaires']
    ],
    k: 'Si les angles correspondants {{sont égaux}}, les deux droites {{sont parallèles}}.',
    t: [
      'Deux droites parallèles sont coupées par une sécante. Un angle mesure 72°. Combien mesure son angle correspondant, en degrés ?',
      72,
      'Les angles correspondants sont égaux.'
    ]
  },
  n_parallelo: {
    o: [
      'Décalage du haut (dm)',
      'Périmètre du cadre (dm)',
      [0, 3, 4],
      () => 26,
      "L'aire passe de 40 dm² à 24 dm². Qu'est-ce qui a changé ?",
      ['la hauteur', 'la longueur des côtés', 'le périmètre']
    ],
    k: "L'aire d'un parallélogramme est {{base × hauteur}}. {{Le côté penché}} ne sert pas pour l'aire.",
    t: ['Une place de parking a une base de 5 m et une hauteur de 2,4 m. Quelle est son aire, en m² ?', 12, '5 × 2,4']
  },
  n_fracmul: {
    o: [
      'Carrés mangés',
      'Carrés encore dans la tablette',
      [0, 2, 3, 6],
      (v?: any) => 9 - v,
      'On mange {2|3} des 9 carrés. Combien de carrés cela fait-il ?',
      ['6', '3', '8']
    ],
    k: "Pour prendre une fraction d'une fraction, on multiplie {{les numérateurs entre eux}} et {{les dénominateurs entre eux}}.",
    t: [
      "La moitié d'un jardin est un potager, et {1|4} du potager est planté de tomates. Quelle part du jardin est plantée de tomates, en écriture décimale ?",
      0.125,
      '{1|2} × {1|4} = {1|8}'
    ]
  },
  n_pyram: {
    o: [
      'Cornets versés',
      'Eau versée (cm³)',
      [0, 1, 2, 3],
      (v?: any) => 100 * v,
      'Le verre contient 300 cm³. Quelle part du verre un cornet remplit-il ?',
      ['un tiers', 'la moitié', 'un quart']
    ],
    k: "Le volume d'un cône est {{le tiers du volume}} du cylindre {{de même base et de même hauteur}}.",
    t: ['Une tente en forme de pyramide a une base de 6 m² et une hauteur de 2 m. Quel est son volume, en m³ ?', 4, '{6 × 2|3}']
  },
  n_ratio: {
    o: [
      "Doses d'eau",
      "Doses d'eau par dose de sirop",
      [3, 9, 15, 18],
      (v?: any) => v / 6,
      "Dans le verre réussi, il y a 2,5 doses d'eau par dose de sirop. Quelle carafe convient ?",
      ["celle de 15 doses d'eau", "celle de 9 doses d'eau", "celle de 18 doses d'eau"]
    ],
    k: 'On garde un ratio en {{multipliant les deux quantités}} par {{un même nombre}}.',
    t: ['Un béton contient du ciment et du sable dans le ratio 1 : 3. On utilise 12 seaux de sable. Combien faut-il de seaux de ciment ?', 4, '3 × 4 = 12']
  },
  n_premiers: {
    o: [
      'Nombre de lignes',
      'Reste de 13 dalles',
      [2, 3, 4, 5],
      (v?: any) => 13 % v,
      'Avec 13 dalles, trouve-t-on un rectangle sans aucune dalle isolée ?',
      ['Non, il reste toujours des dalles', 'Oui, avec 3 lignes']
    ],
    k: "Un nombre premier a {{exactement deux diviseurs}}. Les autres nombres s'écrivent comme {{un produit de nombres premiers}}.",
    t: ['On décompose 45 = 3 × 3 × n. Combien vaut n ?', 5, '45 = 9 × 5']
  },
  n_dbl: {
    o: [
      'Valeur de _x',
      'Aire totale (cm²)',
      [1, 2, 3, 5],
      (v?: any) => (v + 3) * (v + 2),
      'Pour _x = 1, _x^{2} + 6 donne 7. Que manque-t-il ?',
      ['les deux bandes orange', 'le carré bleu', 'le rectangle rose']
    ],
    k: "Pour développer un produit de deux sommes, on calcule {{quatre produits}}, puis on {{réduit l'expression}}.",
    t: ['Calculer 12 × 13 en écrivant (10 + 2)(10 + 3).', 156, '100 + 30 + 20 + 6']
  },
  n_nul: {
    o: [
      'Prix de vente (€)',
      'Bénéfice',
      [2, 3, 5, 8],
      (v?: any) => (v - 2) * (8 - v),
      'Que remarque-t-on quand le bénéfice est nul ?',
      ['Un des deux facteurs est égal à 0', 'Les deux facteurs sont égaux', 'Le prix est nul']
    ],
    k: 'Un produit est nul quand {{un de ses facteurs est nul}}. On résout donc {{une équation par facteur}}.',
    t: ['Quelle est la plus grande solution de (_x − 3)(_x − 11) = 0 ?', 11, 'Résoudre _x − 11 = 0.']
  },
  n_lin: {
    o: ['Coefficient', 'Prix pour 2 km (€)', [0.5, 1, 2, 3], (v?: any) => 2 * v, 'Quel coefficient donne 3 € pour 2 km ?', ['1,5', '3', '6']],
    k: "Une fonction linéaire traduit {{une situation de proportionnalité}}. Sa droite passe {{par l'origine}}.",
    t: ['_f est linéaire et _f(5) = 20. Combien vaut _f(8) ?', 32, 'Le coefficient est 4.']
  },
  n_agr: {
    o: [
      'Petites pizzas',
      'Prix (€)',
      [1, 2, 3, 4],
      (v?: any) => 6 * v,
      'La grande pizza coûte 18 € et a la même aire que 4 petites. Que peut-on dire ?',
      ['Elle coûte moins cher que 4 petites', 'Elle coûte plus cher que 4 petites', 'Le prix est le même']
    ],
    k: 'Quand les longueurs sont multipliées par _k, les aires sont {{multipliées par _k^{2}}} et les volumes {{par _k^{3}}}.',
    t: ["On triple toutes les dimensions d'une boîte. Par combien son volume est-il multiplié ?", 27, '3 × 3 × 3']
  },
  n_deux: {
    o: [
      'Résultats affichés',
      'Résultats encore cachés',
      [1, 2, 3, 4],
      (v?: any) => 4 - v,
      'Combien de résultats donnent « une pile et une face » ?',
      ['2', '1', '3']
    ],
    k: 'Avant de comparer des chances, on liste {{tous les résultats possibles}} avec {{un arbre ou un tableau}}.',
    t: ['On lance deux dés à six faces. Combien de résultats différents sont possibles ?', 36, '6 × 6']
  },
  n_suite: {
    o: [
      'Année _n',
      "Nombre d'adhérents _u<sub>_n</sub>",
      [1, 2, 4, 5],
      (v?: any) => [40, 46, 55, 61, 58, 66][v - 1],
      "Les termes d'une suite augmentent-ils toujours ?",
      ['Non, ils peuvent aussi diminuer', 'Oui, toujours']
    ],
    k: 'Le rang est {{la place dans la liste}}. Le terme est {{la valeur}} placée à ce rang.',
    t: ['Une suite commence par 12 ; 9 ; 15 ; 20. Combien vaut _u<sub>3</sub> ?', 15, 'Le 3^{e} nombre de la liste']
  },
  n_fonction: {
    o: [
      'Masse (kg)',
      'Prix (€)',
      [1, 2, 3.5, 6],
      (v?: any) => 4 * v,
      'Combien de prix différents la balance affiche-t-elle pour une même masse ?',
      ['un seul', 'deux', 'cela dépend']
    ],
    k: 'Une fonction associe à chaque nombre {{un seul résultat}}, appelé {{son image}}.',
    t: ['_g(_x) est le prix de _x places de cinéma à 9 €. Combien vaut _g(4) ?', 36, '4 places à 9 €']
  },
  n_tangente: {
    o: [
      'Écart entre les mesures (s)',
      'Vitesse moyenne (m/s)',
      [2, 1, 0.5, 0.1],
      (v?: any) => 4 + v,
      'De quel nombre la vitesse se rapproche-t-elle ?',
      ['4', '6', '0']
    ],
    k: 'La droite qui suit la courbe en un point est {{la tangente}}. Sa pente est {{le nombre dérivé}}.',
    t: ['Une tangente monte de 6 quand _x augmente de 2. Combien vaut le nombre dérivé en ce point ?', 3, '{6|2}']
  }
};
AP.n_compdec = AP.b_compdec;
AP.b_compdec = {
  o: [
    'Température (°C)',
    'Distance à zéro',
    [-2, -5, -7, -9],
    (v?: any) => -v,
    'La distance à zéro augmente. Que fait la température ?',
    ['Elle diminue', 'Elle augmente', 'Elle ne change pas']
  ],
  k: "De deux nombres négatifs, le plus petit est {{le plus éloigné de zéro}}. Un nombre négatif est toujours {{plus petit qu'un positif}}.",
  t: ['Trois plongeurs sont à −12 m, −4,5 m et −9 m. À quelle altitude est le plus profond ?', -12, 'Chercher le nombre le plus éloigné de zéro.']
};
AP.lire = (v?: any) => {
  const m: any = ACT.b_fgraph.m
    .b(v)
    .replace(',', '.')
    .match(/([\d.]+) km/);
  return m ? m[1] : 0;
};
for (const id in ACT)
  if (!AP[id]) {
    const j: any = Object.keys(AP).find((k?: any) => ACT[k] === ACT[id])!;
    if (j) AP[id] = AP[j];
  }
