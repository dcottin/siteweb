/* Contenu migré depuis Maths en série (src/rappels.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { V, FR, sup, U } from './content';
import { RAC } from './figures';
import { EXTRA } from './brevet';
/* ===== Rappels de cours =====
   r = règles (les {{mots}} sont à retrouver par l'élève dans l'étape « Compléter la règle »)
   ex = exemple rédigé : énoncé, puis étapes affichées une par une */
export const X_: any = V('x');
export const C: any = {
  b_fracdec: {
    r: [
      'Une fraction est {{une division}} : le numérateur est divisé par le dénominateur.',
      `À connaître par cœur : ${FR(1, 2)} = {{0,5}} ; ${FR(1, 4)} = {{0,25}} ; ${FR(3, 4)} = 0,75 ; ${FR(1, 10)} = 0,1.`
    ],
    ex: [`Écrire ${FR(3, 2)} sous forme décimale.`, `${FR(3, 2)}, c'est 3 fois ${FR(1, 2)}.`, '3 × 0,5 = 1,5', `${FR(3, 2)} = 1,5`]
  },
  b_ecritures: {
    r: [
      "Un même nombre peut s'écrire sous forme {{décimale}}, sous forme de {{fraction}} ou en pourcentage.",
      `Un pourcentage est une fraction de {{dénominateur 100}} : 25 % = ${FR(25, 100)} = 0,25.`
    ],
    ex: [
      'Donner trois écritures du nombre 1,2.',
      `Avec une fraction décimale : 1,2 = ${FR(12, 10)}`,
      `En simplifiant : ${FR(12, 10)} = ${FR(6, 5)}`,
      `En pourcentage : 1,2 = ${FR(120, 100)} = 120 %`
    ]
  },
  b_compdec: {
    r: [
      "Pour comparer deux décimaux, on compare d'abord {{la partie entière}}, puis les dixièmes, puis les centièmes.",
      "Un nombre négatif est toujours {{plus petit}} qu'un nombre positif.",
      'De deux nombres négatifs, le plus petit est celui qui est {{le plus loin}} de zéro.'
    ],
    ex: [
      'Comparer 3,7 et 3,65.',
      'Les parties entières sont égales : 3.',
      'On écrit autant de chiffres après la virgule : 3,70 et 3,65.',
      '3,70 &gt; 3,65, donc 3,7 &gt; 3,65.'
    ]
  },
  b_calcdec: {
    r: [
      'Pour ajouter ou soustraire des décimaux, on aligne {{les virgules}} et les chiffres de même rang.',
      'Les {{multiplications}} et les divisions se font avant les additions et les soustractions.',
      "Le produit d'un nombre négatif par un nombre positif est {{un nombre négatif}}, par exemple −3 × 4 = −12."
    ],
    ex: ['Calculer 2 + 3 × 1,5.', 'La multiplication est prioritaire : 3 × 1,5 = 4,5', '2 + 4,5 = 6,5']
  },
  b_fraccomp: {
    r: [
      'On ne change pas une fraction quand on multiplie ou divise le numérateur et le dénominateur par {{le même nombre}} non nul.',
      'Pour comparer deux fractions, on les écrit avec {{le même dénominateur}}, puis on compare les numérateurs.',
      'Une fraction est plus grande que 1 quand son numérateur est {{plus grand}} que son dénominateur.'
    ],
    ex: [`Simplifier ${FR(18, 24)}.`, '18 et 24 sont divisibles par 6.', `${FR(18, 24)} = ${FR('3 × 6', '4 × 6')}`, `${FR(18, 24)} = ${FR(3, 4)}`]
  },
  b_fraccalc: {
    r: [
      'Pour ajouter deux fractions, il faut {{le même dénominateur}}, puis on ajoute les numérateurs.',
      'Pour multiplier deux fractions, on multiplie {{les numérateurs}} entre eux et {{les dénominateurs}} entre eux.'
    ],
    ex: [
      `Calculer ${FR(1, 3)} + ${FR(5, 6)}.`,
      `On écrit ${FR(1, 3)} avec le dénominateur 6 : ${FR(1, 3)} = ${FR(2, 6)}`,
      `${FR(2, 6)} + ${FR(5, 6)} = ${FR(7, 6)}`
    ]
  },
  b_fracde: {
    r: [
      "Prendre la moitié, c'est {{diviser par 2}} ; prendre le tiers, c'est diviser par 3 ; prendre le quart, c'est diviser par 4.",
      `50 %, c'est {{la moitié}} ; 25 %, c'est {{le quart}} ; 10 %, c'est le dixième ; 1 %, c'est le centième.`
    ],
    ex: [`Calculer ${FR(3, 4)} de 60.`, `Le quart de 60 : ${FR(60, 4)} = 15`, 'Trois quarts : 3 × 15 = 45']
  },
  b_scien: {
    r: [
      `En notation scientifique, un nombre positif s'écrit ${V('a')} × 10<sup>${V('n')}</sup>, où ${V('a')} est compris {{entre 1 et 10}} (10 non compris).`,
      "L'exposant est {{positif}} pour les grands nombres et {{négatif}} pour les nombres plus petits que 1."
    ],
    ex: [
      'Écrire 45 000 en notation scientifique.',
      'On place la virgule après le premier chiffre : 4,5',
      'La virgule a été déplacée de 4 rangs.',
      `45 000 = 4,5 × ${sup(10, 4)}`
    ]
  },
  b_carres: {
    r: [
      "Le carré d'un nombre est le produit de ce nombre {{par lui-même}}, par exemple 7<sup>2</sup> = 7 × 7 = 49.",
      "Le carré d'un nombre n'est pas {{son double}} : le double de 7 est 14."
    ],
    ex: ['Calculer 12<sup>2</sup>.', '12<sup>2</sup> = 12 × 12', '12 × 10 = 120 et 12 × 2 = 24', '120 + 24 = 144']
  },
  b_divis: {
    r: [
      'Un nombre est divisible par 2 quand son dernier chiffre est {{0, 2, 4, 6 ou 8}} et par 5 quand il se termine par {{0 ou 5}} seulement.',
      'Un nombre est divisible par 3 quand {{la somme}} de ses chiffres est divisible par 3. La règle est la même pour 9.'
    ],
    ex: ['Le nombre 252 est-il divisible par 9 ?', 'Somme des chiffres : 2 + 5 + 2 = 9', '9 est divisible par 9, donc 252 est divisible par 9.']
  },
  b_droite: {
    r: [
      "Le nombre qui repère un point sur une droite graduée s'appelle {{son abscisse}} et se lit sous la graduation.",
      "Pour connaître la valeur d'une graduation, on compte {{le nombre d'intervalles}} entre deux nombres connus."
    ],
    ex: [
      "Entre 2 et 3, il y a 5 intervalles. Quelle est l'abscisse de la 3<sup>e</sup> graduation après 2 ?",
      `Une graduation vaut ${FR(1, 5)} = 0,2.`,
      '3 × 0,2 = 0,6',
      '2 + 0,6 = 2,6'
    ]
  },
  b_vocab: {
    r: [
      `Le double de ${V('n')} s'écrit {{2${V('n')}}} et le carré de ${V('n')} s'écrit ${V('n')}<sup>2</sup>.`,
      `Le successeur de l'entier ${V('n')} est {{${V('n')} + 1}} et son prédécesseur est {{${V('n')} − 1}} dans la suite des nombres entiers.`
    ],
    ex: ['Donner le double, le prédécesseur et le successeur de 15.', 'Double : 2 × 15 = 30', 'Prédécesseur : 15 − 1 = 14', 'Successeur : 15 + 1 = 16']
  },
  b_simpl: {
    r: [
      `On ne peut ajouter que des termes {{de même nature}} : les ${X_} avec les ${X_}, les nombres avec les nombres.`,
      `${X_} + ${X_} est égal à {{2${X_}}}, alors que ${X_} × ${X_} est égal à {{${X_}<sup>2</sup>}} et se lit « ${X_} au carré ».`
    ],
    ex: [`Réduire 5${X_} + 3 − 2${X_} + 4.`, `Les ${X_} : 5${X_} − 2${X_} = 3${X_}`, 'Les nombres : 3 + 4 = 7', `Résultat : 3${X_} + 7`]
  },
  b_valeur: {
    r: [
      "Pour calculer la valeur d'une expression, on {{remplace la lettre}} par le nombre donné.",
      `Entre un nombre et une lettre, le signe {{multiplier}} est sous-entendu : 5${X_} veut dire 5 × ${X_}.`
    ],
    ex: [`Calculer 3${X_} + 4 pour ${X_} = 5.`, '3 × 5 + 4', '15 + 4 = 19']
  },
  b_devfact: {
    r: [
      "Développer, c'est transformer {{un produit}} en une somme.",
      "Factoriser, c'est transformer {{une somme}} en un produit.",
      `${V('k')}(${V('a')} + ${V('b')}) = {{${V('k')} × ${V('a')}}} + ${V('k')} × ${V('b')}`
    ],
    ex: [`Développer 4(${X_} + 3).`, `4 × ${X_} + 4 × 3`, `4${X_} + 12`]
  },
  b_equa: {
    r: [
      "Résoudre une équation, c'est trouver la valeur de {{l'inconnue}} qui rend l'égalité vraie.",
      'On peut ajouter, soustraire, multiplier ou diviser les deux membres par {{le même nombre}} (non nul si on multiplie ou divise).'
    ],
    ex: [`Résoudre 3${X_} + 5 = 17.`, `On soustrait 5 : 3${X_} = 12`, `On divise par 3 : ${X_} = ${FR(12, 3)}`, `${X_} = 4`]
  },
  b_prog: {
    r: [
      "Dans un programme de calcul, on effectue les étapes {{dans l'ordre}} donné.",
      'Pour retrouver le nombre de départ, on part {{du résultat}} et on fait les opérations contraires.'
    ],
    ex: ['Choisir 5, multiplier par 3, puis ajouter 2.', '5 × 3 = 15', '15 + 2 = 17']
  },
  b_instr: {
    r: [
      "L'instruction « répéter 4 fois » exécute {{quatre fois}} les instructions qu'elle contient.",
      'Pour tracer un polygone régulier, on tourne à chaque sommet de {{360 degrés}} divisés par le nombre de côtés.'
    ],
    ex: ['De quel angle faut-il tourner pour tracer un carré ?', 'Un carré a 4 côtés.', `${FR(360, 4)} = 90, donc on tourne de 90 degrés.`]
  },
  b_repere: {
    r: [
      "Les coordonnées d'un point s'écrivent ({{l'abscisse}} ; {{l'ordonnée}}) dans cet ordre.",
      "L'abscisse se lit sur l'axe {{horizontal}} et l'ordonnée sur l'axe vertical."
    ],
    ex: ['Placer le point A(−2 ; 3).', "On part de l'origine et on se déplace de 2 vers la gauche.", 'On monte ensuite de 3.']
  },
  b_codage: {
    r: ['Des segments qui portent {{le même codage}} ont la même longueur.', 'Un petit carré dans un angle indique {{un angle droit}} sur la figure.'],
    ex: [
      'Un quadrilatère a quatre côtés codés de la même façon. Quelle est sa nature ?',
      "Ses quatre côtés ont la même longueur : c'est un losange.",
      "S'il a en plus un angle droit, c'est un carré."
    ]
  },
  b_angles: {
    r: [
      'Un angle aigu mesure {{moins de 90°}}, un angle droit mesure 90°, un angle obtus est compris {{entre 90° et 180°}}, un angle plat mesure 180°.',
      'Deux angles opposés par le sommet {{sont égaux}} ; deux angles supplémentaires ont une somme de 180°.'
    ],
    ex: [
      'Deux droites se coupent en formant un angle de 40°. Donner les autres angles.',
      "L'angle opposé par le sommet mesure aussi 40°.",
      'Les deux autres mesurent 180 − 40 = 140°.'
    ]
  },
  b_somang: {
    r: [
      "La somme des angles d'un triangle est égale {{à 180°}}, quel que soit le triangle.",
      'Dans un triangle isocèle, les deux angles à la base {{sont égaux}} ; dans un triangle équilatéral, les trois angles mesurent 60°.'
    ],
    ex: ['Un triangle a des angles de 50° et 70°. Calculer le troisième.', '50 + 70 = 120', '180 − 120 = 60°']
  },
  b_solides: {
    r: [
      'Un prisme droit et un cylindre ont {{deux bases}} parallèles et superposables.',
      'Une pyramide et un cône ont {{une seule base}} et un sommet.',
      'Un pavé droit a 6 faces, 12 arêtes et {{8 sommets}} au total.'
    ],
    ex: ['Décrire une boîte de conserve.', 'Elle a deux bases en forme de disque.', "C'est un cylindre."]
  },
  b_transfo: {
    r: [
      "La symétrie axiale correspond {{à un pliage}} le long d'une droite.",
      "La symétrie centrale correspond {{à un demi-tour}} autour d'un point.",
      'La translation correspond {{à un glissement}} sans tourner.'
    ],
    ex: [
      'Une figure et son image se superposent en pliant la feuille. Quelle est la transformation ?',
      'Un pliage correspond à la symétrie axiale.',
      'Les longueurs, les angles et les aires sont conservés.'
    ]
  },
  b_pyth: {
    r: [
      "Dans un triangle rectangle, l'hypoténuse est le côté {{opposé à l'angle droit}} : c'est le plus long.",
      "Si un triangle est rectangle, alors le carré de l'hypoténuse est égal {{à la somme}} des carrés {{des deux autres côtés}} du triangle."
    ],
    ex: [
      'ABC est rectangle en B, avec AB = 3 cm et BC = 4 cm. Calculer AC.',
      'AC<sup>2</sup> = AB<sup>2</sup> + BC<sup>2</sup>',
      'AC<sup>2</sup> = 9 + 16 = 25',
      `AC = ${RAC(25)} = 5 cm`
    ]
  },
  b_thales: {
    r: [
      "Le théorème de Thalès s'utilise quand deux droites {{sont parallèles}} et coupent deux droites sécantes.",
      `Les longueurs des deux triangles sont alors {{proportionnelles}} : ${FR('AM', 'AB')} = ${FR('AN', 'AC')} = ${FR('MN', 'BC')}, avec le petit triangle {{au numérateur}} partout.`
    ],
    ex: [
      '(MN) est parallèle à (BC). AM = 2 cm, AB = 6 cm et MN = 3 cm. Calculer BC.',
      `${FR(2, 6)} = ${FR(3, 'BC')}`,
      'AB est 3 fois plus grand que AM.',
      'BC = 3 × 3 = 9 cm'
    ]
  },
  b_cos: {
    r: [
      `Dans un triangle rectangle, le cosinus d'un angle aigu est égal à ${FR('{{côté adjacent}}', '{{hypoténuse}}')} pour cet angle.`,
      "Le cosinus d'un angle aigu est toujours compris {{entre 0 et 1}} et n'a pas d'unité."
    ],
    ex: [
      'ABC est rectangle en B, avec BC = 4 cm et AC = 5 cm. Calculer cos(C).',
      "Côté adjacent à l'angle en C : [BC]. Hypoténuse : [AC].",
      `cos(C) = ${FR('BC', 'AC')} = ${FR(4, 5)} = 0,8`
    ]
  },
  b_conv: {
    r: ['1 km = {{1 000 m}} ; 1 m = {{100 cm}} ; 1 cm = 10 mm.', '1 kg = 1 000 g ; 1 L = {{100 cL}} = 1 000 mL.'],
    ex: ['Convertir 2,5 m en cm.', '1 m = 100 cm', '2,5 × 100 = 250 cm']
  },
  b_convav: {
    r: ['1 m² = {{10 000 cm²}} car un carré de 1 m de côté mesure 100 cm sur 100 cm.', '1 dm³ = {{1 L}} et 1 m³ = {{1 000 L}} exactement.'],
    ex: ['Convertir 3 m² en cm².', '1 m² = 10 000 cm²', '3 × 10 000 = 30 000 cm²']
  },
  b_durees: {
    r: ['1 h = {{60 min}} et 1 min = 60 s ; 1 jour = {{24 h}} exactement.', '0,5 h ne veut pas dire 50 min : 0,5 h = {{30 min}}, soit une demi-heure.'],
    ex: ['Convertir 135 min en heures et minutes.', '2 h = 120 min', '135 − 120 = 15', '135 min = 2 h 15 min']
  },
  b_perim: {
    r: [
      "Le périmètre d'une figure est la longueur {{de son contour}}, mesurée en cm, en m…",
      "Périmètre d'un cercle = {{2 × π}} × rayon = π × {{diamètre}} du cercle."
    ],
    ex: ["Calculer le périmètre d'un rectangle de 7 cm sur 4 cm.", '7 + 4 = 11', '2 × 11 = 22 cm']
  },
  b_aires: {
    r: [
      "Aire d'un rectangle = {{longueur × largeur}}, en unités carrées.",
      `Aire d'un triangle = ${FR('{{base × hauteur}}', 2)}`,
      "Aire d'un disque = π × {{rayon<sup>2</sup>}} (et non π × diamètre)."
    ],
    ex: ["Calculer l'aire d'un triangle de base 8 cm et de hauteur 5 cm.", `${FR('8 × 5', 2)} = ${FR(40, 2)}`, 'Aire = 20 cm²']
  },
  b_volumes: {
    r: [
      "Volume d'un pavé droit = longueur × largeur × {{hauteur}}, en unités cubes.",
      "Volume d'un prisme droit ou d'un cylindre = {{aire de la base}} × hauteur.",
      "La base d'un cylindre est {{un disque}} d'aire π × rayon<sup>2</sup>."
    ],
    ex: ["Calculer le volume d'un pavé droit de 5 cm sur 3 cm sur 2 cm.", '5 × 3 = 15 cm² (aire de la base)', '15 × 2 = 30 cm³']
  },
  b_proba: {
    r: [
      `Quand toutes les issues ont la même chance, la probabilité est ${FR("{{nombre d'issues favorables}}", "{{nombre total d'issues}}")} de l'expérience.`,
      'Une probabilité est toujours comprise {{entre 0 et 1}} : 0 pour un événement impossible, 1 pour un événement certain.'
    ],
    ex: [
      "On lance un dé équilibré. Quelle est la probabilité d'obtenir un nombre pair ?",
      'Issues favorables : 2, 4 et 6, soit 3 issues.',
      `Probabilité : ${FR(3, 6)} = ${FR(1, 2)}`
    ]
  },
  b_freq: {
    r: [`Fréquence = ${FR('{{effectif}} de la valeur', '{{effectif total}}')}`, "Pour l'écrire en pourcentage, on {{multiplie par 100}} l'écriture décimale."],
    ex: ['Sur 20 élèves, 5 portent des lunettes. Calculer la fréquence.', `${FR(5, 20)} = 0,25`, '0,25 = 25 %']
  },
  b_moy: {
    r: [`Moyenne = ${FR('{{somme de toutes les valeurs}}', '{{nombre de valeurs}}')}`, 'La moyenne correspond à {{un partage égal}} du total.'],
    ex: ['Calculer la moyenne de 8 ; 11 ; 14.', '8 + 11 + 14 = 33', `${FR(33, 3)} = 11`]
  },
  b_med: {
    r: [
      "Pour trouver la médiane, on commence par {{ranger les valeurs}} dans l'ordre croissant.",
      'La médiane partage la série rangée en deux groupes de {{même effectif}} ou presque.',
      'Étendue = plus grande valeur − {{plus petite valeur}} de la série.'
    ],
    ex: [
      'Déterminer la médiane de 9 ; 3 ; 12 ; 5 ; 7.',
      'Série rangée : 3 ; 5 ; 7 ; 9 ; 12',
      'Deux groupes de 2 valeurs : 3 ; 5 et 9 ; 12.',
      "La valeur du milieu est 7 : c'est la médiane."
    ]
  },
  b_graph: {
    r: [
      "Dans un diagramme en barres, {{la hauteur}} de chaque barre donne l'effectif.",
      'Dans un diagramme circulaire, le disque entier représente {{100 %}} des réponses.'
    ],
    ex: ['Trois secteurs représentent 45 %, 30 % et un dernier. Calculer le dernier.', '45 + 30 = 75', '100 − 75 = 25 %']
  },
  b_recprop: {
    r: [
      "Deux grandeurs sont proportionnelles quand on passe de l'une à l'autre en multipliant toujours par {{le même nombre}}, appelé coefficient.",
      "Sur un graphique, une situation de proportionnalité donne des points {{alignés avec l'origine}} du repère."
    ],
    ex: [
      '3 kg coûtent 6 € et 5 kg coûtent 10 €. Le prix est-il proportionnel à la masse ?',
      `${FR(6, 3)} = 2 et ${FR(10, 5)} = 2`,
      'Les quotients sont égaux : le prix est proportionnel à la masse.'
    ]
  },
  b_prop: {
    r: [
      "Pour trouver un prix par proportionnalité, on peut calculer d'abord {{le prix d'une unité}}, puis multiplier.",
      'On peut aussi multiplier ou {{ajouter des colonnes}} du tableau de proportionnalité.'
    ],
    ex: ['4 cahiers coûtent 10 €. Quel est le prix de 7 cahiers ?', `Prix d'un cahier : ${FR(10, 4)} = 2,50 €`, '7 × 2,50 = 17,50 €']
  },
  b_evol: {
    r: [
      "Augmenter un nombre de 10 %, c'est lui ajouter {{10 % de sa valeur}}, ou le multiplier par {{1,1}} directement.",
      "Diminuer un nombre de 10 %, c'est le multiplier par {{0,9}}, car il reste 90 % de sa valeur."
    ],
    ex: ['Un pull à 40 € est soldé à −20 %. Calculer le nouveau prix.', `Réduction : ${FR(20, 100)} × 40 = 8 €`, 'Nouveau prix : 40 − 8 = 32 €']
  },
  b_fgraph: {
    r: [
      "Pour lire une image, on part de {{l'axe des abscisses}}, on rejoint la courbe, puis on lit sur l'axe des ordonnées.",
      "Pour lire un antécédent, on part de {{l'axe des ordonnées}} et on lit sur l'autre axe."
    ],
    ex: [
      'Un graphique donne le prix selon la masse. Comment lire le prix de 3 kg ?',
      "On part de 3 sur l'axe horizontal.",
      'On rejoint la courbe.',
      "On lit le prix sur l'axe vertical."
    ]
  },

  tables: {
    r: [
      "Dans une multiplication, on peut changer {{l'ordre des facteurs}} : 7 × 8 = 8 × 7.",
      'Une division se vérifie {{avec une multiplication}} : 56 ÷ 7 = 8 car 7 × 8 = 56.'
    ],
    ex: ['Calculer 7 × 9.', '7 × 10 = 70', '70 − 7 = 63']
  },
  priorites: {
    r: [
      "On calcule d'abord {{les parenthèses}}, puis les multiplications et les divisions.",
      'On termine par {{les additions}} et les soustractions, de gauche à droite.'
    ],
    ex: ['Calculer 5 + 3 × (6 − 2).', 'Parenthèse : 6 − 2 = 4', 'Multiplication : 3 × 4 = 12', 'Addition : 5 + 12 = 17']
  },
  rel_add: {
    r: [
      'Pour additionner deux nombres négatifs, on additionne {{les distances à zéro}} et on garde le signe −.',
      "Soustraire un nombre, c'est {{ajouter son opposé}} : 3 − (−2) = 3 + 2."
    ],
    ex: ['Calculer −7 + 4.', 'Les signes sont différents : 7 − 4 = 3', '7 est plus loin de zéro que 4 : on garde son signe.', '−7 + 4 = −3']
  },
  rel_mul: {
    r: [
      'Le produit de deux nombres de même signe est {{positif}} dans tous les cas.',
      'Le produit de deux nombres de signes contraires est {{négatif}} dans tous les cas.'
    ],
    ex: ['Calculer −6 × (−5).', 'Les deux nombres sont négatifs : le résultat est positif.', '6 × 5 = 30, donc −6 × (−5) = 30']
  },
  vitesse: {
    r: [`Vitesse = ${FR('{{distance}}', '{{durée}}')}`, 'Distance = {{vitesse × durée}}, avec la durée en heures si la vitesse est en km/h.'],
    ex: ['Une voiture roule 30 min à 80 km/h. Calculer la distance.', '30 min = 0,5 h', '80 × 0,5 = 40 km']
  },
  puissances: {
    r: [
      `Une puissance est un produit de {{facteurs égaux}} : 2<sup>3</sup> = 2 × 2 × 2.`,
      `10<sup>4</sup> s'écrit avec un 1 suivi de {{quatre zéros}} : 10 000.`,
      `Pour multiplier des puissances de 10, on {{ajoute les exposants}} : 10<sup>2</sup> × 10<sup>3</sup> = 10<sup>5</sup>.`
    ],
    ex: ['Calculer 3<sup>4</sup>.', '3 × 3 × 3 × 3', '9 × 9 = 81']
  },
  fonctions: {
    r: [
      `L'image de ${X_} par la fonction ${V('f')} se note {{${V('f')}(${X_})}} et se calcule en remplaçant ${X_} par sa valeur.`,
      `Un antécédent de 5 est un nombre dont {{l'image est 5}} par la fonction.`
    ],
    ex: [`${V('f')}(${X_}) = 3${X_} − 2. Calculer l'image de 4.`, `${V('f')}(4) = 3 × 4 − 2`, `${V('f')}(4) = 10`]
  },
  coef_mult: {
    r: [
      `Augmenter de ${V('t')} %, c'est multiplier par {{1 + ${FR(V('t'), 100)}}} le nombre de départ.`,
      `Diminuer de ${V('t')} %, c'est multiplier par {{1 − ${FR(V('t'), 100)}}} le nombre de départ.`
    ],
    ex: ['Un prix de 60 € augmente de 15 %. Calculer le nouveau prix.', `Coefficient : 1 + ${FR(15, 100)} = 1,15`, '60 × 1,15 = 69 €']
  },
  tva: {
    r: [
      'Prix TTC = {{prix HT}} + montant de la TVA.',
      'Avec une TVA à 20 %, on passe du prix HT au prix TTC en multipliant {{par 1,2}} et du TTC au HT en divisant par ce nombre.'
    ],
    ex: ['Un article coûte 50 € HT. La TVA est de 20 %. Calculer le prix TTC.', `TVA : ${FR(20, 100)} × 50 = 10 €`, '50 + 10 = 60 €']
  },
  evolution: {
    r: [
      `Taux d'évolution = ${FR("{{valeur d'arrivée}} − valeur de départ", '{{valeur de départ}}')}`,
      'Un taux négatif correspond à {{une baisse}} de la valeur.'
    ],
    ex: ["Un prix passe de 40 € à 50 €. Calculer le taux d'évolution.", `${FR('50 − 40', 40)} = ${FR(10, 40)} = 0,25`, 'Le prix a augmenté de 25 %.']
  },
  affine_coef: {
    r: [
      `Une fonction affine s'écrit ${V('f')}(${X_}) = ${V('a')}${X_} + ${V('b')}. Le nombre ${V('a')} est {{le coefficient directeur}} de la droite.`,
      `Le nombre ${V('b')} est {{l'ordonnée à l'origine}} : la droite coupe l'axe des ordonnées en ${V('b')}.`
    ],
    ex: ['Une droite passe par A(1 ; 3) et B(4 ; 9). Calculer son coefficient directeur.', `${V('a')} = ${FR('9 − 3', '4 − 1')}`, `${V('a')} = ${FR(6, 3)} = 2`]
  },
  fct_sens: {
    r: [`Une fonction affine est croissante quand son coefficient directeur est {{positif}} et décroissante quand il est {{négatif}} (strictement).`],
    ex: [
      `Donner le sens de variation de ${V('f')}(${X_}) = 5 − 3${X_}.`,
      `Le coefficient directeur est le nombre devant ${X_} : −3.`,
      'Il est négatif : la fonction est décroissante.'
    ]
  },
  moy_pond: {
    r: [
      "Dans un tableau d'effectifs, on multiplie chaque valeur {{par son effectif}}, puis on ajoute les résultats.",
      "On divise ensuite cette somme {{par l'effectif total}} de la série."
    ],
    ex: ['3 élèves ont 10 et 2 élèves ont 15. Calculer la moyenne.', '3 × 10 + 2 × 15 = 60', `${FR(60, 5)} = 12`]
  },
  suite_suiv: {
    r: [
      "Dans une suite arithmétique, on passe d'un terme au suivant en {{ajoutant toujours}} le même nombre.",
      `Ce nombre s'appelle {{la raison}} et se note ${V('r')}.`
    ],
    ex: ['Donner le terme suivant de la suite 4 ; 7 ; 10 ; 13.', 'Raison : 7 − 4 = 3', '13 + 3 = 16']
  },
  suite_terme: {
    r: [
      `Pour une suite arithmétique de premier terme ${U('u', 1)} et de raison ${V('r')} : ${U('u', V('n'))} = {{${U('u', 1)}}} + {{(${V('n')} − 1)}} × ${V('r')}`
    ],
    ex: [`${U('u', 1)} = 5 et ${V('r')} = 3. Calculer ${U('u', 10)}.`, `${U('u', 10)} = 5 + (10 − 1) × 3`, `${U('u', 10)} = 5 + 27 = 32`]
  },
  suite_raison: {
    r: [
      `La raison est la différence entre {{deux termes consécutifs}} : ${V('r')} = ${U('u', 2)} − ${U('u', 1)}.`,
      `Entre ${U('u', 1)} et ${U('u', 10)}, on ajoute {{9 fois}} la raison.`
    ],
    ex: [
      `${U('u', 1)} = 4 et ${U('u', 6)} = 29. Calculer la raison.`,
      `De ${U('u', 1)} à ${U('u', 6)}, on ajoute 5 fois ${V('r')}.`,
      `29 − 4 = 25`,
      `${V('r')} = ${FR(25, 5)} = 5`
    ]
  },
  suite_somme: {
    r: [`Somme de termes consécutifs = {{nombre de termes}} × ${FR('{{premier terme}} + dernier terme', 2)}`],
    ex: [`Calculer 2 + 4 + 6 + … + 20.`, 'Il y a 10 termes.', `10 × ${FR('2 + 20', 2)} = 10 × 11`, 'Somme = 110']
  },
  poly_image: {
    r: [`Pour calculer ${V('f')}(3), on remplace {{chaque ${X_}}} par 3.`, 'Le carré se calcule {{avant la multiplication}} : 2 × 3<sup>2</sup> = 2 × 9.'],
    ex: [
      `${V('f')}(${X_}) = 2${X_}<sup>2</sup> − ${X_} + 1. Calculer ${V('f')}(3).`,
      `${V('f')}(3) = 2 × 3<sup>2</sup> − 3 + 1`,
      `${V('f')}(3) = 18 − 3 + 1 = 16`
    ]
  },
  derivee2: {
    r: [`La dérivée de ${X_}<sup>2</sup> est {{2${X_}}}, celle de ${V('a')}${X_} est {{${V('a')}}} et celle d'une constante est {{0}} pour tout ${X_}.`],
    ex: [`Dériver ${V('f')}(${X_}) = 3${X_}<sup>2</sup> − 5${X_} + 1.`, `3 × 2${X_} = 6${X_}`, `${V('f')}′(${X_}) = 6${X_} − 5`]
  },
  extremum: {
    r: [
      `Quand la dérivée {{s'annule en changeant}} de signe, la fonction admet un extremum.`,
      `Pour ${V('a')}${X_}<sup>2</sup> + ${V('b')}${X_} + ${V('c')}, c'est un minimum si ${V('a')} est {{positif}} et un maximum si ${V('a')} est {{négatif}} (strictement).`
    ],
    ex: [
      `Trouver l'extremum de ${V('f')}(${X_}) = ${X_}<sup>2</sup> − 6${X_} + 2.`,
      `${V('f')}′(${X_}) = 2${X_} − 6 s'annule pour ${X_} = 3.`,
      `${V('f')}(3) = 9 − 18 + 2 = −7`,
      'Le minimum est −7, atteint en 3.'
    ]
  },
  evol_succ: {
    r: [
      'Pour des évolutions successives, on {{multiplie les coefficients}} multiplicateurs entre eux.',
      "On n'ajoute jamais {{les pourcentages}} d'évolutions successives."
    ],
    ex: ["Une hausse de 20 % est suivie d'une baisse de 10 %. Calculer le taux global.", '1,2 × 0,9 = 1,08', "1,08 − 1 = 0,08 : c'est une hausse de 8 %."]
  },
  proba_union: {
    r: ['P(A ∪ B) = P(A) + P(B) − {{P(A ∩ B)}} dans tous les cas.', "La probabilité de l'événement contraire de A est {{1 − P(A)}}, quel que soit A."],
    ex: ['P(A) = 0,5, P(B) = 0,4 et P(A ∩ B) = 0,2. Calculer P(A ∪ B).', '0,5 + 0,4 − 0,2 = 0,7']
  },
  point_moyen: {
    r: [`Le point moyen G a pour abscisse {{la moyenne des ${X_}}} et pour ordonnée {{la moyenne des ${V('y')}}} de la série.`],
    ex: [
      `${X_} : 1 ; 2 ; 3 et ${V('y')} : 4 ; 6 ; 11. Déterminer G.`,
      `Moyenne des ${X_} : ${FR(6, 3)} = 2`,
      `Moyenne des ${V('y')} : ${FR(21, 3)} = 7`,
      'G(2 ; 7)'
    ]
  },
  trigo: {
    r: [
      `cos = ${FR('{{côté adjacent}}', 'hypoténuse')} ; sin = ${FR('{{côté opposé}}', 'hypoténuse')} ; tan = ${FR('côté opposé', 'côté adjacent')}`,
      "Ces formules s'utilisent seulement dans {{un triangle rectangle}} et pour un angle aigu."
    ],
    ex: ["ABC est rectangle en B, AC = 10 cm et l'angle en C mesure 60°. Calculer BC.", `cos(60°) = ${FR('BC', 'AC')}`, 'BC = 10 × cos(60°) = 5 cm']
  },
  vecteurs: {
    r: [
      `Le vecteur <span class="vec">AB</span> a pour abscisse {{${X_}<sub>B</sub> − ${X_}<sub>A</sub>}} et pour ordonnée ${V('y')}<sub>B</sub> − ${V('y')}<sub>A</sub>.`,
      'Deux vecteurs égaux ont {{la même direction}}, le même sens et la même longueur.'
    ],
    ex: [
      'A(1 ; 2) et B(4 ; 6). Calculer les coordonnées du vecteur <span class="vec">AB</span>.',
      '4 − 1 = 3',
      '6 − 2 = 4',
      '<span class="vec">AB</span>(3 ; 4)'
    ]
  },
  geo_reco: {
    r: [
      'Une suite est arithmétique quand on {{ajoute toujours}} le même nombre.',
      'Une suite est géométrique quand on {{multiplie toujours}} par le même nombre.'
    ],
    ex: [
      'La suite 3 ; 6 ; 12 ; 24 semble-t-elle géométrique ?',
      `${FR(6, 3)} = 2 ; ${FR(12, 6)} = 2 ; ${FR(24, 12)} = 2`,
      'On multiplie toujours par 2 : la suite semble géométrique.'
    ]
  },
  geo_suiv: {
    r: [
      `La raison ${V('q')} d'une suite géométrique est {{le quotient}} de deux termes consécutifs : ${V('q')} = ${FR(U('u', 2), U('u', 1))}.`,
      'Pour obtenir le terme suivant, on {{multiplie par la raison}} le dernier terme.'
    ],
    ex: ['Donner le terme suivant de 5 ; 15 ; 45.', `Raison : ${FR(15, 5)} = 3`, '45 × 3 = 135']
  },
  geo_terme: {
    r: [
      `Pour une suite géométrique de premier terme ${U('u', 1)} et de raison ${V('q')} : ${U('u', V('n'))} = {{${U('u', 1)}}} × {{${V('q')}<sup>${V('n')} − 1</sup>}} pour tout ${V('n')}.`
    ],
    ex: [`${U('u', 1)} = 5 et ${V('q')} = 2. Calculer ${U('u', 4)}.`, `${U('u', 4)} = 5 × 2<sup>3</sup>`, `${U('u', 4)} = 5 × 8 = 40`]
  },
  expo: {
    r: [
      `La fonction ${V('q')}<sup>${X_}</sup> est croissante quand ${V('q')} est {{supérieur à 1}} et décroissante quand ${V('q')} est compris {{entre 0 et 1}} (non compris).`
    ],
    ex: [`Donner le sens de variation de ${V('f')}(${X_}) = 0,7<sup>${X_}</sup>.`, '0,7 est compris entre 0 et 1.', 'La fonction est décroissante.']
  },
  logdec: {
    r: [
      `Pour tout nombre ${V('n')} : log(10<sup>${V('n')}</sup>) = {{${V('n')}}}, donc log(1 000) = 3.`,
      `L'équation ${V('q')}<sup>${X_}</sup> = ${V('a')} a pour solution ${X_} = ${FR(`{{log(${V('a')})}}`, `{{log(${V('q')})}}`)} (avec ${V('a')} et ${V('q')} positifs, ${V('q')} ≠ 1).`
    ],
    ex: [`Résoudre 2<sup>${X_}</sup> = 10.`, `${X_} = ${FR('log(10)', 'log(2)')}`, `${X_} ≈ 3,32`]
  },
  derivee3: {
    r: [`La dérivée de ${X_}<sup>3</sup> est {{3${X_}<sup>2</sup>}}, celle de ${X_}<sup>2</sup> est {{2${X_}}} et celle d'une constante est 0.`],
    ex: [
      `Dériver ${V('f')}(${X_}) = 2${X_}<sup>3</sup> − ${X_}<sup>2</sup> + 4${X_}.`,
      `2 × 3${X_}<sup>2</sup> = 6${X_}<sup>2</sup>`,
      `${V('f')}′(${X_}) = 6${X_}<sup>2</sup> − 2${X_} + 4`
    ]
  },
  arbre: {
    r: [
      "La probabilité d'un chemin est {{le produit}} des probabilités écrites sur ses branches.",
      "La probabilité d'un événement est {{la somme}} des probabilités des chemins qui y conduisent.",
      "La somme des probabilités des branches issues d'un même nœud est {{égale à 1}} dans tous les arbres."
    ],
    ex: ['P(A) = 0,4 et P<sub>A</sub>(B) = 0,5. Calculer P(A ∩ B).', '0,4 × 0,5 = 0,2']
  },
  interets: {
    r: [
      'Avec des intérêts simples, les intérêts sont {{les mêmes}} chaque année.',
      'Avec des intérêts composés, le capital est {{multiplié chaque année}} par le même nombre.'
    ],
    ex: ["500 € sont placés à 2 % d'intérêts composés. Calculer le capital au bout de 2 ans.", '500 × 1,02 = 510 €', '510 × 1,02 = 520,20 €']
  },
  ajustement: {
    r: [
      `Pour estimer ${V('y')}, on {{remplace ${X_}}} par sa valeur dans l'équation de la droite.`,
      `Pour estimer ${X_}, on {{résout l'équation}} obtenue en remplaçant ${V('y')}.`
    ],
    ex: [`${V('y')} = 3${X_} + 10. Estimer ${V('y')} pour ${X_} = 20.`, '3 × 20 + 10', `${V('y')} = 70`]
  }
};
// rappels partagés avec le parcours Brevet
for (const id in EXTRA) if (!C[id]) C[id] = C[EXTRA[id]];
