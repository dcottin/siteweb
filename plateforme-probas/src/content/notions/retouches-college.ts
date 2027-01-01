/** Corrections des notions de collège (6e à 3e) : contextes neutres, aucun nombre négatif en 6e. */
import { fg, INK, K, CL, ln, rc, sect, tt, VIO } from '../../engine/svg';
import type { Retouche } from './retouches';

const tri = (P: [number, number][], f: string = CL[0]) => `<polygon points="${P.map((p) => p.join(',')).join(' ')}" fill="${f}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
const mainLevee = (): string => fg(150, `<path d="M60 126 q55 -58 112 -104 q50 50 104 106 q-110 -6 -216 -2 z" fill="${CL[0]}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>` + tt(172, 16, 'A', K[0], 15) + tt(46, 134, 'B', K[0], 15) + tt(290, 136, 'C', K[0], 15), 'Triangle ABC dessiné à main levée, sans code');
const carreau = (): string => fg(166, rc(100, 12, 130, 130, CL[1], 1, 2, K[1]) + rc(100, 129, 13, 13, K[2], 1, 0, K[2]) + tt(165, 162, '1 dm', K[1], 15) + tt(90, 141, '1 cm', K[2], 14, 1, 'end'), 'Un carré de 1 dm de côté et un petit carreau de 1 cm de côté');
const aireTriangle = (): string => fg(170, tri([[60, 140], [280, 140], [120, 30]], CL[1]) + ln(120, 30, 120, 140, K[2], 2.5, '6 5') + `<path d="M120 128 h12 v12" fill="none" stroke="${INK}" stroke-width="2"/>` + tt(170, 162, 'base : 8 cm', K[1], 15) + tt(130, 92, 'hauteur : 5 cm', K[2], 14, 1, 'start'), 'Triangle de base 8 cm et de hauteur 5 cm');
const coinsTriangle = (): string => fg(160, tri([[50, 136], [290, 136], [130, 28]], '#FBFBFF') + sect(50, 136, 34, 0, 53.5, K[1], 0.55) + sect(290, 136, 34, 146, 180, K[2], 0.55) + sect(130, 28, 34, 233.5, 326, K[3], 0.55) + tt(50, 155, 'A', K[1], 15) + tt(290, 155, 'C', K[2], 15) + tt(130, 18, 'B', K[3], 15), 'Triangle ABC avec ses trois angles colorés');
const echelle = (): string => fg(170, ln(40, 148, 300, 148, K[5], 3) + ln(230, 148, 230, 12, K[5], 6) + ln(160, 148, 230, 26.8, K[4], 6) + sect(160, 148, 30, 0, 60, VIO, 0.5) + tt(200, 138, '60°', VIO, 13) + tt(186, 80, '2 m', K[4], 15, 1, 'end') + tt(195, 166, '1 m', K[1], 15) + tt(246, 90, 'mur', K[5], 13, 1, 'start'), 'Une échelle de 2 m posée contre un mur, le pied à 1 m du mur');

export const COLLEGE: Record<string, Retouche> = {
  /* ---------------------------------------------------------------- 6e */
  n_compdec: {
    im: 'running-shoe|Première personne : 3,7 m / running-shoe|Seconde personne : 3,65 m',
    ee: { 1: { q: 'Écrire 3,7 avec deux chiffres après la virgule.' }, 2: { l: 'On compare 70 centièmes et 65 centièmes : §', q: 'Quel nombre est le plus grand ?', a: ['3,7 est le plus grand', '3,65 est le plus grand', 'les deux nombres sont égaux'] }, 3: { q: 'Trouver un nombre compris entre 3,65 et 3,7.' } }
  },
  n_droite: {
    s: 'Un manomètre mesure la pression d’un pneu. Entre 2 bars et 3 bars, le cadran est partagé en 5 parties égales. L’aiguille est sur le 3^{e} petit trait après 2.',
    im: 'control-knobs|Aiguille entre 2 et 3 + straight-ruler|5 parties égales',
    ee: { 1: { q: 'Combien vaut un petit intervalle, en bars ?' }, 3: { l: 'Un petit intervalle : {10|4} = §', q: 'Un autre cadran est partagé en 4 parties égales entre 10 et 20. Combien vaut un petit intervalle ?' } }
  },
  c_arrond: {
    ee: { 1: { l: 'Pain : 1,20 € ≈ § €', q: 'Arrondir le prix du pain à l’euro.' }, 2: { l: 'Fruits : 3,10 € ≈ § €', q: 'Arrondir le prix des fruits à l’euro.' }, 3: { q: 'Calculer le total avec les prix arrondis.' }, 4: { q: 'Calculer le total exact. Vérifier qu’il est proche du total arrondi.' } }
  },
  decimaux: {
    ee: { 1: { q: '13 dixièmes font 1 unité et combien de dixièmes ?' }, 2: { q: 'Calculer le nombre d’unités, avec la retenue.' }, 3: { q: 'Écrire le résultat de l’addition.' } },
    d: [null, 'Dans un nombre décimal, la virgule sépare {{la partie entière}} et les dixièmes, centièmes, millièmes…'],
    r: [null, null, null],
    me: ['Repérer l’opération à faire en premier : la multiplication passe avant l’addition.', 'Pour une addition, aligner les virgules. Ajouter des zéros si besoin.', 'Pour une multiplication, calculer sans les virgules, puis placer la virgule.', 'Vérifier l’ordre de grandeur du résultat.']
  },
  c_dixieme: {
    q: 'Quelle est l’épaisseur d’une pile de 50 feuilles ?',
    m: { c: 'Régler le nombre de feuilles pour obtenir une pile de 3 mm.', s: [['Feuilles', 0, 50, 10, 10]] },
    ee: {
      1: { l: '10 feuilles : 10 × 0,1 = § mm', q: 'Calculer l’épaisseur de 10 feuilles.' },
      2: { l: '50 feuilles : 50 × 0,1 = § mm', q: 'Calculer l’épaisseur de 50 feuilles.' },
      3: { q: 'Par quel nombre peut-on diviser 50 pour obtenir le même résultat ?', l: '50 × 0,1 = {50|§}' },
      4: { l: 'Quand on multiplie 50 par 0,1, le résultat est §', q: 'Comparer le résultat avec 50.', a: ['plus petit que 50', 'plus grand que 50', 'égal à 50'] }
    }
  },
  tables: {
    im: 'seat|7 rangées + seat|8 chaises par rangée',
    ee: { 1: { q: 'Combien de chaises y a-t-il dans 5 rangées ?' }, 2: { q: 'Combien de chaises y a-t-il dans les 2 autres rangées ?' }, 3: { q: 'Calculer le nombre total de chaises.' } },
    r: [null, 'Une division se vérifie {{avec une multiplication}} : {56|7} = 8 car 7 × 8 = 56.', null]
  },
  n_diveucl: {
    im: 'cupcake|29 chouquettes > shopping-bags|Sachets de 6',
    ee: { 1: { q: 'Calculer le nombre de chouquettes dans 4 sachets complets.' }, 2: { q: 'Calculer le nombre de chouquettes qui restent.' }, 3: { l: 'Le plus grand reste possible est §', q: 'On change le nombre de chouquettes, mais pas la taille des sachets. Combien de chouquettes peut-il rester au maximum ?' } }
  },
  b_vocab: {
    ee: { 3: { l: 'Devinette B avec _n = 10 : 2 × (10 + 3) = §', q: 'Calculer le résultat de la devinette B pour _n = 10.' } },
    av: ['Non, sauf par hasard : l’ordre des opérations change le résultat', 'Oui']
  },
  b_fracdec: {
    ee: { 1: { q: 'Écrire un quart en écriture décimale.' }, 2: { q: 'Écrire trois quarts en écriture décimale.' }, 3: { l: '{1|5} = 0,2, donc {2|5} = §', q: 'Sur une autre jauge, le niveau est à {2|5}. Écrire ce nombre en écriture décimale.' } }
  },
  c_quot: {
    ee: { 1: { l: 'On coupe chaque crêpe en 4 : 3 × 4 = § parts', q: 'Combien de parts obtient-on en tout ?' }, 2: { q: 'Combien de parts reçoit chaque personne ?' }, 3: { l: 'Chaque part représente § de crêpe', q: 'Quelle fraction de crêpe représente une part ?', a: ['{1|4}', '{1|3}', '{3|4}'] }, 4: { q: 'On réunit ce que reçoivent les 4 personnes. Combien de crêpes retrouve-t-on ?' } },
    r: ['b × {a|b} = {{a}}. Par exemple : 4 × {3|4} = 3.', null, null]
  },
  frac_quant: {
    im: 'battery|Batterie aux trois quarts + stopwatch|20 heures quand elle est pleine',
    ee: { 1: { q: 'Calculer la durée qui correspond à un quart de la batterie.' }, 2: { q: 'Calculer la durée qui correspond à trois quarts de la batterie.' }, 3: { q: 'Calculer la durée restante si la batterie était chargée aux {2|5}.' } }
  },
  b_fraccomp: {
    im: 'pie|Pizza coupée en 8 / pie|Pizza coupée en 4',
    ee: { 1: { q: 'Écrire la même quantité avec des quarts.' }, 2: { q: 'Par quel nombre a-t-on divisé 6 et 8 pour passer des huitièmes aux quarts ?' }, 3: { q: 'Simplifier {10|15} de la même façon.' } }
  },
  c_frac6: { ee: { 1: { q: 'Écrire un quart avec des huitièmes.' }, 2: { q: 'Calculer la fraction de la plaque mangée dans la journée.' }, 3: { q: 'Calculer la fraction de la plaque qui reste.' }, 4: { l: 'Quand on ajoute des huitièmes, le dénominateur §', q: 'Que devient le dénominateur dans cette addition ?', a: ['ne change pas', 'est doublé', 'devient 16'] } } },
  conversions: { ee: { 1: { q: 'Convertir la longueur de l’étagère en centimètres.' }, 2: { q: 'Calculer le dépassement, en centimètres.' }, 3: { q: 'Convertir la largeur de l’espace en mètres.' } } },
  b_perim: {
    im: 'bicycle|Une roue > straight-ruler|Distance parcourue en un tour',
    ee: { 1: { l: 'La distance est égale au diamètre multiplié par environ 3,14. Ce nombre s’appelle §', q: 'Quel est le nom du nombre proche de 3,14 ?' }, 2: { l: '3,14 × 10 ≈ § cm', q: 'Une roue a un diamètre de 10 cm. Calculer la distance parcourue en un tour.' }, 3: { l: '2 × (12 + 5) = § m', q: 'On fait le tour d’un terrain rectangulaire de 12 m sur 5 m. Calculer la distance parcourue.' } }
  },
  c_aire6: {
    x: [3],
    ee: { 1: { l: '2 rangées de 5 carreaux de 1 m² : § m²', q: 'Calculer l’aire de la chambre A.' }, 2: { l: '4 × 3 = § m²', q: 'Calculer l’aire de la chambre B.' }, 4: { l: 'Deux rectangles de même périmètre §', q: 'Que montre cet exemple ?', a: ['peuvent avoir des aires différentes', 'ont toujours la même aire', 'ont toujours les mêmes dimensions'] } }
  },
  n_cercle: {
    im: 'wrapped-gift|Boîte ronde de 10 cm de diamètre + scarf|Ruban',
    ee: { 1: { l: '{31,4|10} = §', q: 'Le tour mesure environ 31,4 cm. Par combien le diamètre est-il multiplié ?' }, 2: { l: '3,14 × 20 = § cm', q: 'Calculer le tour d’une boîte de 20 cm de diamètre.' }, 3: { l: 'Diamètre : 2 × § cm', q: 'Une autre boîte a un rayon de 7 cm. Écrire le calcul du diamètre.', a: 7 } }
  },
  b_durees: { ee: { 1: { q: 'Combien de minutes passent entre 14 h 40 et 15 h ?' }, 2: { q: 'Combien de temps passe entre 15 h et 16 h 25 ?' }, 3: { q: 'Calculer la durée totale.' }, 4: { q: 'Le film est coupé par une pause de 0,5 heure. Écrire cette durée en minutes.' } } },
  b_codage: {
    im: mainLevee,
    ee: { 1: { l: 'Deux côtés qui portent le même petit trait sont §', q: 'Que signifie le même petit trait sur deux côtés ?' }, 2: { q: 'Comment appelle-t-on un triangle qui a deux côtés de même longueur ?' }, 3: { q: 'Que signifie un petit carré dans un angle ?' } },
    av: ['Non : sans code ni mesure, on ne peut pas l’affirmer', 'Oui, cela se voit']
  },
  b_angles: {
    im: 'door|Porte qui s’ouvre + triangular-ruler|Angle mesuré',
    ee: { 1: { q: 'De quel angle la porte peut-elle encore tourner ?' }, 2: { q: 'Comment appelle-t-on un angle de 140° ?' }, 3: { l: '180 − 65 = §°', q: 'Une autre porte est ouverte de 65°. De quel angle peut-elle encore tourner ?' } }
  },
  n_symaxe: {
    im: 'light-bulb|Lampe au-dessus du lac + water-wave|Surface de l’eau',
    ee: { 1: { l: 'La lampe est à 3 carreaux au-dessus de l’eau. Le reflet est à § carreaux au-dessous.', q: 'À quelle distance de la surface se trouve le reflet ?' }, 2: { q: 'Calculer la distance entre la lampe L et son reflet R.' }, 3: { l: 'Le reflet mesure § m', q: 'Un mât vertical mesure 2 m. Combien mesure son reflet ?' } }
  },
  c_media: {
    q: 'Où peut-on placer l’arrêt pour qu’il soit à la même distance des deux écoles ?',
    av: ['Sur la droite perpendiculaire à la rue, au milieu de [AB]', 'Seulement au milieu de [AB]'],
    ee: { 1: { l: 'Quand SA = SB, le point S est au-dessus §', q: 'Au-dessus de quel point de la rue se trouve S ?', a: ['du milieu de [AB]', 'du point A', 'du point B'] }, 3: { l: 'Les points S possibles forment une droite § à la rue', q: 'On place plusieurs arrêts possibles. Quelle est la direction de la droite qu’ils forment ?', a: ['perpendiculaire', 'parallèle', 'oblique'] }, 2: { l: 'Le milieu est à § m de A', q: 'Les deux écoles sont à 100 m l’une de l’autre. À quelle distance de A se trouve le milieu ?' }, 4: { l: 'SB = § m', q: 'L’arrêt S est à 65 m de l’école A. À quelle distance est-il de l’école B ?' } }
  },
  c_tri6: {
    av: ['Non : 6 + 3 = 9, et 9 cm est plus court que 10 cm', 'Oui'],
    ee: { 1: { q: 'On essaie avec une troisième baguette de 3 cm. Calculer la longueur des deux petites baguettes mises bout à bout.' }, 2: { l: '9 cm est § que 10 cm : le triangle ne se ferme pas', q: 'Comparer cette longueur avec la grande baguette.', a: ['plus court', 'plus long', 'aussi long'] }, 3: { q: 'Avec une troisième baguette de 6 cm, comment s’appelle le triangle obtenu ?', a: ['isocèle', 'équilatéral', 'rectangle'] }, 4: { l: '3 × 6 = § cm', q: 'Avec trois baguettes de 6 cm, calculer le tour du triangle.' } },
    r: [null, null, 'Dans un triangle équilatéral, chaque angle mesure {{60°}}.']
  },
  b_solides: { ee: { 1: { q: 'Combien y a-t-il de pailles dans chaque direction (longueur, largeur, hauteur) ?', l: 'Dans chacune des 3 directions : § pailles' }, 2: { q: 'Combien de boules de pâte faut-il pour les coins ?' }, 3: { q: 'Combien de morceaux de carton faut-il pour fermer la boîte ?', l: 'Il faut § morceaux de carton' } } },
  c_cubes: {
    s: 'Des cubes de 1 cm de côté sont rangés dans une boîte : 4 dans la longueur, 2 dans la largeur, sur 3 étages. Sur le dessin, on ne voit que 18 cubes.',
    q: 'Combien de cubes sont cachés ?', av: ['6 cubes', 'Aucun cube', '18 cubes'],
    m: { c: 'Ajouter des étages jusqu’à obtenir la boîte de la situation.' },
    ee: { 1: { q: 'Combien de cubes y a-t-il dans un étage ?' }, 2: { q: 'Calculer le nombre de cubes dans la boîte.' }, 3: { q: 'Calculer le nombre de cubes cachés.' }, 4: { q: 'Chaque cube occupe 1 cm³. Quel est le volume de la boîte ?' } }
  },
  b_convav: { im: carreau, ee: { 1: { q: 'Calculer le nombre de carreaux dans le carré de 1 dm de côté.' }, 2: { q: 'Calculer le nombre de carreaux de 1 cm dans un carré de 1 m de côté.' }, 3: { q: 'Calculer le nombre de cubes de 1 cm de côté dans un cube de 1 dm de côté.' } } },
  propor: { im: 'tropical-drink|2 verres de sirop + droplet|6 verres d’eau', ee: { 1: { q: 'Calculer le nombre de verres d’eau pour 1 verre de sirop.' }, 2: { q: 'Calculer le nombre de verres d’eau pour 3 verres de sirop.' }, 3: { l: '5 × 3 = § verres d’eau', q: 'Calculer le nombre de verres d’eau pour 5 verres de sirop.' } } },
  c_echelle: {
    ee: { 1: { q: 'Convertir la longueur de la chambre en centimètres.' }, 2: { l: '1 cm représente 20 cm : {400|20} = § cm', q: 'Calculer la longueur de la chambre sur le plan.' }, 3: { l: 'L’échelle du plan est {1|§}', q: '1 cm sur le plan représente 20 cm en réalité. Écrire l’échelle sous forme de fraction.' }, 4: { l: '2 m = 200 cm et {200|20} = § cm', q: 'Un lit mesure 2 m de long. Calculer sa longueur sur le plan.' } }
  },
  b_graph: {
    im: 'chart-increasing|Graphique publié par un site > magnifying-glass-tilted-left|À vérifier',
    av: ['Non : 60 ventes contre 50', 'Oui'],
    ee: { 1: { l: 'Le jeu A a § ventes', q: 'Lire le nombre de ventes du jeu A.' }, 2: { l: 'Le jeu B a 60 ventes : 60 − 50 = §', q: 'Combien de ventes le jeu B a-t-il de plus que le jeu A ?' }, 3: { l: '3 × 50 = § ventes', q: 'Combien de ventes faudrait-il au jeu B pour se vendre trois fois plus que le jeu A ?' } }
  },
  b_fracde: {
    t: 'Une batterie à 75 %',
    s: 'Une enceinte pleine fonctionne pendant 20 heures. L’écran indique que la batterie est chargée à 75 %.',
    q: 'Combien d’heures de musique reste-t-il ?',
    im: 'battery|Batterie chargée à 75 % + stopwatch|20 heures quand elle est pleine',
    m: { c: 'Placer le niveau de la batterie sur 75 %, c’est-à-dire aux trois quarts.' },
    e: [
      { l: '75 % = {[[75]]|[[100]]} = {§|4}', q: 'Écrire 75 % avec des quarts.', a: 3, h: '25 % est un quart.' },
      { l: 'Un quart : {20|4} = [[5]] h. Trois quarts : 3 × 5 = § h', q: 'Calculer la durée restante.', a: 15, h: 'Trois fois un quart.' },
      { l: '10 % de 20 h : {20|10} = § h', q: 'Quand il reste 10 % de batterie, l’enceinte envoie une alerte. Combien d’heures reste-t-il alors ?', a: 2, h: '10 % est un dixième.' },
      { l: '30 % de 20 h : 3 × 2 = § h', q: 'Calculer la durée restante quand la batterie est à 30 %.', a: 6, h: '30 %, c’est trois fois 10 %.' }
    ],
    d: ['Un pourcentage est une fraction de dénominateur {{100}} : 25 % se lit « 25 pour cent ».', '50 % est {{la moitié}}. 25 % est {{le quart}}. 10 % est {{le dixième}}.'],
    r: ['Prendre 50 % d’une quantité, c’est {{la diviser par 2}}.', 'Prendre 25 % d’une quantité, c’est {{la diviser par 4}}.', 'Prendre 10 % d’une quantité, c’est {{la diviser par 10}}.', 'Pour les autres pourcentages, on part de 10 % : 30 %, c’est {{trois fois 10 %}}.'],
    me: ['Chercher d’abord 10 %, 25 % ou 50 % de la quantité.', 'Multiplier ou ajouter pour obtenir le pourcentage demandé.'],
    ex: ['Calculer 30 % de 60 €.', '10 % de 60 € : {60|10} = 6 €', '30 % de 60 € : 3 × 6 = 18 €']
  },
  n_hasard: {
    im: 'shopping-bags|Sac A : 1 gagnante sur 4 / shopping-bags|Sac B : 2 gagnantes',
    av: ['Non : cela dépend du nombre total de billes', 'Oui, toujours'],
    ee: { 1: { l: 'Sac A : 1 bille gagnante sur § billes, soit {1|4}', q: 'Combien y a-t-il de billes en tout dans le sac A ?' }, 2: { q: 'Le sac B contient 2 billes gagnantes sur 8 billes. Simplifier la fraction.' }, 3: { l: '{2|10} est plus petit que {1|4} : il faut choisir §', q: 'Le sac B contient maintenant 2 billes gagnantes sur 10. Quel sac faut-il choisir ?', a: ['le sac A', 'le sac B', 'n’importe lequel'] } },
    r: [null, 'Quand toutes les issues ont la même chance, la probabilité est égale au nombre de cas favorables {{divisé par le nombre de cas possibles}}.', '=> probabilité = {nombre de cas favorables|nombre de cas possibles}', 'Un événement impossible a pour probabilité 0. Un événement certain a {{pour probabilité 1}}.']
  },
  c_motif: { ee: { 1: { l: 'On ajoute § allumettes', q: 'Combien d’allumettes ajoute-t-on pour passer de 2 à 3 carrés ?' }, 2: { q: 'Calculer le nombre d’allumettes pour 10 carrés.' }, 3: { q: 'Calculer le nombre d’allumettes pour 20 carrés.' }, 4: { l: '{40 − 1|3} = § carrés', q: 'On a 40 allumettes. Combien de carrés peut-on construire ?' } } },
  b_instr: {
    im: 'robot|Robot qui avance et tourne > triangular-ruler|Triangle équilatéral',
    ee: { 1: { l: 'angle du triangle + angle du robot = 60 + 120 = §°', q: 'Ajouter l’angle du triangle et l’angle dont tourne le robot.' }, 2: { q: 'De combien de degrés le robot a-t-il tourné en tout ?' }, 3: { l: '{360|6} = §°', q: 'Le robot doit dessiner un hexagone régulier, avec 6 virages égaux. De quel angle tourne-t-il à chaque coin ?' } }
  },
  b_prog: { ee: { 1: { q: 'Quel nombre avait-on avant d’ajouter 6 ?' }, 2: { q: 'Quel nombre avait-on avant de multiplier par 4 ?' }, 3: { l: '50 − 6 = 44 et {44|4} = §', q: 'Avec un autre nombre de départ, la personne annonce 50. Retrouver ce nombre.' } } },
  /* ---------------------------------------------------------------- 5e */
  priorites: { ee: { 1: { q: 'Calculer le prix des 3 tours de manège.' }, 2: { q: 'Calculer le prix total, avec l’entrée.' }, 3: { l: '(5 + 3) × 2 = 16 : avec ce calcul, §', q: 'Une personne trouve 16. Qu’a-t-elle calculé en trop ?', a: ['elle a aussi multiplié l’entrée par 2', 'elle a oublié l’entrée', 'elle a compté un tour de trop'], h: 'Dans (5 + 3) × 2, le 5 est multiplié par 2.' } } },
  b_divis: { ee: { 1: { q: 'Calculer la somme des chiffres de 54.' }, 2: { l: '9 est dans la table de 3, donc 54 est §', q: 'Que peut-on en déduire, sans poser de division ?', a: ['divisible par 3', 'divisible par 5', 'divisible par 10'] }, 3: { q: 'Combien de pages faut-il avec 3 photos par page ?' } } },
  b_carres: { ee: { 1: { q: 'Calculer le nombre de dalles d’une terrasse de 8 dalles de côté.' }, 2: { q: 'Le côté passe de 4 à 8 dalles. Par combien le nombre de dalles est-il multiplié ?' }, 3: { l: 'Côté : § dalles', q: 'Une terrasse carrée contient 49 dalles. Combien de dalles y a-t-il sur un côté ?' } } },
  c_divdec: {
    ee: { 1: { l: 'Avec 1 L, on remplit § verres', q: 'Combien de verres de 0,2 L remplit-on avec 1 L ?' }, 4: { q: 'Calculer le nombre de verres remplis avec 3 L.' } },
    q: 'Combien de verres peut-on remplir ?', av: ['15 verres', '6 verres', '1,5 verre']
  },
  b_compdec: {
    im: 'snowflake|Oslo : −7 °C / thermometer|Lille : −3 °C',
    ee: { 1: { l: 'La distance entre −7 et 0 est §', q: 'À quelle distance de zéro se trouve −7 ?' }, 2: { l: 'La distance entre −3 et 0 est §', q: 'À quelle distance de zéro se trouve −3 ?' }, 3: { l: 'Sur la droite graduée, −7 est § de −3', q: 'Où se trouve −7 par rapport à −3 ?' }, 4: { q: 'Comparer −7 et −3.' } }
  },
  rel_add: {
    im: 'door|Ascenseur au niveau −2 > round-pushpin|Niveau −5',
    ee: { 1: { l: '(−2) + (−3) = §', q: 'L’ascenseur part du niveau −2 et descend de 3 niveaux. Calculer la somme.' }, 2: { l: 'Ajouter −3, c’est §', q: 'Quelle opération donne le même résultat que l’ajout de −3 ?', a: ['soustraire 3', 'ajouter 3', 'multiplier par 3'] }, 3: { l: '(−5) + 7 = §', q: 'L’ascenseur est au niveau −5 et monte de 7 niveaux. À quel niveau arrive-t-il ?' } }
  },
  b_repere: { ee: { 2: { l: 'Coordonnées : (4 ; §)', q: 'Un point est placé à 4 carreaux à droite de O, puis 1 carreau au-dessous. Compléter ses coordonnées.' }, 3: { l: 'Pour aller de O à (2 ; −3), on va §', q: 'On échange les deux nombres de la balise. Où se trouve le point (2 ; −3) ?', a: ['à droite, puis en bas', 'à gauche, puis en haut', 'au même endroit que la balise'], h: 'Le premier nombre est horizontal, le second est vertical.' } } },
  frac_simpl: { im: 'pie|Pizza coupée en 8 / pie|Pizza coupée en 4', ee: { 1: { q: 'Écrire la même quantité avec des quarts.' }, 2: { q: 'Par quel nombre a-t-on divisé 6 et 8 pour passer des huitièmes aux quarts ?' }, 3: { q: 'Simplifier {10|15} de la même façon.' } } },
  frac_add: {
    im: 'droplet|Premier versement + droplet|Second versement > glass-of-milk|Bouteille de 1 litre',
    av: ['Non, il y a {5|8} de litre', 'Oui'],
    ee: { 1: { q: 'Écrire un quart avec des huitièmes.' }, 2: { q: 'Calculer la quantité totale, en huitièmes de litre.' }, 3: { l: '{4|12} = {1|3} ≈ 0,33 et {3|8} = 0,375. La réponse {4|12} est §', q: 'Montrer que {4|12} est impossible : comparer avec le second versement seul.', a: ['plus petite que le second versement', 'plus grande que le second versement', 'égale au second versement'] } }
  },
  b_ecritures: { ee: { 1: { q: 'Écrire « 1 membre sur 5 » avec un dénominateur égal à 100.' }, 2: { q: 'Écrire 0,3 en pourcentage.' }, 3: { l: '20 %, 25 % et 30 % : la plus grande part est celle de §', q: 'Comparer les trois pourcentages.' } } },
  substitution: { x: [3], ee: { 1: { q: 'Calculer le prix pour 3 heures.' }, 2: { q: 'Écrire le prix pour une durée de _x heures.' } } },
  reduire: { ee: { 1: { l: 'Les deux côtés de longueur _x : _x + _x = §_x', q: 'Compter les _x.' }, 2: { l: 'Les deux côtés de longueur 3 : 3 + 3 = §', q: 'Ajouter les deux autres côtés.' } }, av: ['Non : pour _x = 2, on trouve 10 et 16', 'Oui'] },
  b_devfact: { im: 'house-with-garden|Jardin de 4 m de large + carrot|Bande de 3 m de long', ee: { 1: { l: '4 × 5 = § m²', q: 'Calculer l’aire du jardin de départ quand _x = 5.' }, 2: { l: '4 × 3 = § m²', q: 'Calculer l’aire de la bande ajoutée.' } } },
  c_eq5: {
    ee: { 1: { l: 'On note _x la masse du sac, en kg. L’équilibre s’écrit : _x + § = 11', q: 'Compléter l’égalité qui traduit l’équilibre.' }, 2: { q: 'On enlève 4 kg de chaque côté. Combien reste-t-il à droite ?' }, 3: { l: '3_x = 21, donc _x = §', q: 'Trois sacs identiques pèsent 21 kg en tout. Calculer la masse d’un sac.' }, 4: { q: 'Quelle opération a-t-on faite sur les deux membres pour trouver ce résultat ?', a: ['divise par 3', 'soustrait 3', 'multiplie par 3'] } },
    r: [null, null, 'Si x + b = c, alors x = {{c − b}}. Si ax = c, alors x = {c|a}.']
  },
  n_parall: {
    im: 'locomotive|Deux rails + straight-ruler|Une traverse',
    ee: { 1: { l: 'Les deux angles colorés sont §', q: 'Les deux angles colorés sont placés de la même façon par rapport aux rails. Comment les appelle-t-on ?', a: ['correspondants', 'opposés par le sommet', 'complémentaires'] }, 2: { l: 'Angle du bas : §°', q: 'Les rails sont parallèles et l’angle du haut mesure 75°. Combien mesure l’angle du bas ?' }, 3: { l: '180 − 60 = §°', q: 'Calculer l’angle voisin de celui de 60°, de l’autre côté de la traverse.' } }
  },
  b_somang: {
    im: coinsTriangle,
    ee: { 1: { q: 'Ajouter les trois angles du triangle obtenu.' }, 2: { l: '70 + 60 + 50 = §°', q: 'Ajouter les trois angles d’un autre triangle.' }, 3: { q: 'Dans un triangle, deux angles mesurent 40° et 75°. Trouver le troisième.' } }
  },
  c_ineg: {
    av: ['Non : 5 + 2 = 7 km, c’est moins que la ligne droite', 'Oui'],
    ee: { 1: { l: '5 + 2 = § km', q: 'On suppose que la boulangerie est à 2 km du collège. Calculer la longueur du trajet qui passe par la boulangerie.' }, 2: { l: 'Ce trajet serait § que la ligne droite de 8 km : c’est impossible', q: 'Comparer ce trajet avec la distance directe.', a: ['plus court', 'plus long', 'aussi long'] }, 3: { l: '5 + 6 = § km', q: 'La boulangerie est en fait à 6 km du collège. Calculer la longueur du trajet.' }, 4: { l: '11 − 8 = § km', q: 'De combien de kilomètres le détour allonge-t-il le trajet ?' } }
  },
  c_symc: { ee: { 1: { q: 'De combien de degrés a-t-on fait tourner la flèche ?', l: 'Un demi-tour mesure §°' }, 2: { l: 'OB = § cm', q: 'Le point A est à 3 cm de O. Le point B est son image par le demi-tour. Calculer OB.' }, 3: { q: 'O est entre A et B. Calculer AB.' }, 4: { l: 'Quand la flèche tourne, ses longueurs §', q: 'Que deviennent les longueurs de la flèche ?', a: ['ne changent pas', 'doublent', 'diminuent'] } } },
  b_transfo: {
    im: 'clockwise-vertical-arrows|Tourner autour du point O',
    ee: { 1: { l: 'Un demi-tour autour d’un point est une §', q: 'Quel est le nom du mouvement que l’on vient de faire ?' }, 2: { q: 'On fait glisser le drapeau sans le tourner. Quel est le nom de ce mouvement ?' }, 3: { q: 'On plie la feuille le long d’une droite pour superposer les drapeaux. Quel est le nom de cette transformation ?' }, 4: { q: 'Que deviennent les longueurs du drapeau dans ces trois cas ?', a: ['ne changent pas', 'sont doublées', 'diminuent'] } }
  },
  n_parallelo: { im: 'cadre|Cadre de 8 dm sur 5 dm', ee: { 1: { q: 'Calculer l’aire du cadre droit.' }, 2: { q: 'Le cadre penche et sa hauteur n’est plus que de 3 dm. Calculer son aire.' }, 3: { l: '2 × (8 + 5) = § dm', q: 'Calculer le périmètre du cadre penché.' } } },
  c_quadpart: { ee: { 1: { l: 'Seconde baguette : § cm', q: 'L’angle reste égal à 60°. Quelle longueur de baguette donne un rectangle ?' }, 2: { l: 'Angle : §°', q: 'La seconde baguette mesure 45 cm. Quel angle entre les baguettes donne un losange ?' }, 3: { q: 'À quelle distance du bout de la première baguette se trouve le point de fixation ?', l: '{60|2} = § cm' }, 4: { q: 'Un carré a deux diagonales de même longueur. Est-ce aussi un rectangle ?', a: ['toujours', 'jamais', 'seulement s’il est petit'] } } },
  aires: { im: aireTriangle, ee: { 1: { l: '8 × 5 = § cm²', q: 'Calculer l’aire du rectangle quadrillé.' }, 2: { l: '{40|2} = § cm²', q: 'Le triangle occupe la moitié du rectangle. Calculer son aire.' }, 3: { l: '{10 × 6|2} = § cm²', q: 'Un autre triangle a une base de 10 cm et une hauteur de 6 cm. Calculer son aire.' } } },
  c_patron: { ee: { 1: { q: 'Combien de disques faut-il pour fermer la boîte ?' }, 2: { l: 'π × 6 ≈ § cm', q: 'L’étiquette fait exactement le tour du disque. Calculer sa longueur, au dixième.' }, 3: { l: 'La largeur de l’étiquette est §', q: 'L’autre côté de l’étiquette est sa largeur. À quelle longueur de la boîte est-elle égale ?', a: ['la hauteur de la boîte', 'le rayon du disque', 'le périmètre du disque'] }, 4: { l: 'Le patron d’un cube contient § carrés', q: 'On découpe maintenant un cube en carton. Combien de carrés obtient-on ?' } } },
  volumes: { im: 'package|Boîte à remplir + ice|Cubes de 1 cm de côté', ee: { 1: { l: '3 × 5 = § cubes', q: 'Calculer le nombre de cubes dans une couche.' }, 2: { l: '15 × 4 = § cubes', q: 'Calculer le nombre de cubes dans 4 couches.' }, 3: { l: '15 × 8 = § cm³', q: 'La boîte a une hauteur de 8 cm. Calculer son volume.' } } },
  b_recprop: { ee: { 1: { l: '7 × 2 = § €', q: 'Dans la boutique B, quel serait le prix de 6 photos si le prix doublait ?' }, 2: { q: 'Calculer le prix d’une photo dans la boutique A, pour chaque commande.' }, 3: { l: 'Boutique B : {3|1} et {7|3} sont §', q: 'Comparer le prix d’une photo pour les deux commandes de la boutique B.', a: ['différents', 'égaux', 'inverses'] }, 4: { q: 'Dans quelle boutique le prix est-il proportionnel au nombre de photos ?', a: ['dans la boutique A', 'dans la boutique B', 'dans les deux boutiques'] } } },
  pourcent: { im: 'backpack|Sac à 60 € > label|Premier magasin : −15 € / label|Second magasin : −20 %', ee: { 1: { l: '{60|10} = § €', q: 'Calculer 10 % de 60 €.' }, 2: { l: '2 × 6 = § €', q: 'En déduire 20 % de 60 €.' }, 3: { l: '60 − 12 = § €', q: 'Calculer le prix du sac dans le second magasin.' } } },
  c_depend: {
    q: 'Comment prévoir la hauteur de la bougie à tout moment ?', av: ['Enlever 2 cm par heure à la hauteur de départ', 'Ajouter 2 cm par heure', 'On ne peut pas la prévoir'],
    ee: { 1: { l: '2 × 6 = § cm', q: 'Calculer la hauteur perdue en 6 heures.' }, 2: { l: '20 − 2 × 4 = § cm', q: 'Calculer la hauteur de la bougie après 4 heures.' }, 3: { q: 'On note _t la durée et _H la hauteur. Compléter la formule.' }, 4: { l: '20 − 2 × § = 0', q: 'Après combien d’heures la bougie est-elle entièrement brûlée ?' } }
  },
  moyenne: { im: 'coin|2 jetons / coin|4 jetons / coin|9 jetons', ee: { 1: { l: '2 + 4 + 9 = § jetons', q: 'Calculer le nombre total de jetons.' }, 2: { l: '{15|3} = § jetons', q: 'On partage les jetons en 3 parts égales. Combien de jetons reçoit chaque personne ?' }, 3: { l: 'La moyenne §', q: 'Une quatrième personne arrive avec 5 jetons. Que devient la moyenne ?' } } },
  frequence: { im: 'gear|Machine A : 50 pièces / gear|Machine B : 100 pièces', ee: { 1: { q: 'Calculer la part de pièces défectueuses de la machine A, en écriture décimale.' }, 2: { q: 'Faire le même calcul pour la machine B, puis comparer.' }, 3: { q: 'Écrire la part de la machine A en pourcentage.' } } },
  c_circ: {
    ee: { 1: { q: 'Les 12 voix occupent le disque entier. Calculer l’angle qui correspond à une voix.' }, 2: { q: 'Calculer l’angle du secteur « piscine ».' }, 3: { q: 'Calculer l’angle du secteur « musée ».' }, 4: { q: 'Vérifier le diagramme : ajouter les trois angles.' } },
    r: [null, null, 'L’angle d’un secteur, en degrés, est égal à {effectif|effectif total} × {{360}}.']
  },
  probas: {
    im: 'shopping-bags|Sac A : 2 orange, 2 bleues / shopping-bags|Sac B : 5 orange, 7 bleues',
    ee: { 1: { l: 'Sac A : {2|4} = §', q: 'Calculer la part de boules orange dans le sac A, en écriture décimale.' }, 2: { l: 'Sac B : 5 boules orange sur §, soit environ 0,42', q: 'Compter toutes les boules du sac B de départ.' }, 3: { l: 'Dans le nouveau sac C, la part de boules orange est {6|10} = §', q: 'Un sac C contient 6 boules orange et 4 boules bleues. Calculer la part de boules orange.', a: 0.6, h: '6 boules orange sur 10 boules en tout.' } }
  },
  /* ---------------------------------------------------------------- 4e et 3e */
  rel_mul: { ee: { 1: { l: '(−3) × 2 = §', q: 'Calculer la position de la voiture 2 secondes après le passage au repère 0.' }, 2: { l: '(−3) × (−2) = §', q: 'Calculer la position de la voiture 2 secondes avant le passage au repère 0.' }, 3: { l: 'Le produit de deux nombres négatifs est §', q: 'Quel est le signe du résultat quand on multiplie deux nombres négatifs ?', a: ['positif', 'négatif', 'nul'] } } },
  n_premiers: { av: ['Non : 13 n’est dans aucune table, sauf celles de 1 et de 13', 'Oui'], ee: { 1: { l: '12 = 3 × §', q: 'Écrire 12 comme un produit : 3 lignes et combien de colonnes ?' }, 2: { q: 'Écrire aussi le nombre 4 comme un produit.' }, 3: { l: 'Comme 13, le nombre § ne forme aucun rectangle', q: 'Quel autre nombre de dalles ne peut pas former un rectangle ?' } } },
  n_fracmul: { im: 'chocolate-bar|Tablette > chocolate-bar|Reste > smiling-face|Part mangée', ee: { 1: { q: 'On a mangé 6 carrés. Compléter le dénominateur avec le nombre de carrés de la tablette entière.' }, 2: { q: 'Simplifier la fraction obtenue.' }, 3: { q: 'Il reste {3|5} d’une autre tablette. On mange la moitié de ce reste. Calculer la part mangée.' } } },
  puissances: { ee: { 1: { l: '2 × 2 × 2 = § épaisseurs', q: 'Calculer le nombre d’épaisseurs après 3 pliages.' }, 2: { q: 'Après 7 pliages, on multiplie 7 fois par 2. Compléter l’écriture courte.' }, 3: { l: '2^{3} = § ; 2 × 3 = 6', q: 'Calculer 2^{3}. Vérifier que le résultat n’est pas 2 × 3.', a: 8, h: '2 × 2 × 2' } }, x: [1] },
  b_scien: { ee: { 1: { q: 'Écrire la distance de la Terre au Soleil avec une puissance de 10.' }, 2: { q: 'Écrire 3 millions avec une puissance de 10.' }, 3: { q: 'Écrire 0,002 avec une puissance de 10.' } } },
  developper: {
    t: 'Carreler deux pièces', s: 'Deux pièces côte à côte ont la même largeur : 5 m. La première mesure _x m de long et la seconde mesure 2 m de long. L’aire totale est 5 × (_x + 2).',
    im: 'house|Première pièce + house|Seconde pièce',
    q: 'Comment écrire cette aire sans parenthèses ?', av: ['5_x + 10', '5_x + 2', '7_x'],
    m: {
      c: 'Régler _x pour que l’aire totale soit de 40 m².', s: [['Valeur de x', 1, 8, 1, 2, 'm']], h: 150,
      d: (x: number) => { const u = 20, w = x * u; return rc(56, 20, w, 5 * u, CL[1], 1, 2, K[1]) + rc(56 + w, 20, 2 * u, 5 * u, CL[2], 1, 2, K[2]) + tt(56 + w / 2, 74, String(5 * x), K[1], 17) + tt(56 + w + u, 74, '10', K[2], 17) + tt(46, 74, '5', INK, 15, 1, 'end') + tt(56 + w / 2, 138, String(x), K[1], 15) + tt(56 + w + u, 138, '2', K[2], 15); },
      b: (x: number) => `5 × (<1:${x}> + <2:2>) = <1:${5 * x}> + <2:10> = ${5 * x + 10} m²`, ok: (x: number) => x === 6, non: 'L’aire totale n’est pas 40 m².', oui: 'Pour _x = 6, l’aire totale est 30 + 10 = 40 m².'
    },
    e: [
      { l: 'Première pièce : §', q: 'Écrire l’aire de la première pièce pour une longueur _x quelconque.', a: ['5_x', '5 + _x', '_x + 2'], h: 'Largeur × longueur' },
      { l: 'Seconde pièce : 5 × 2 = § m²', q: 'Calculer l’aire de la seconde pièce.', a: 10, h: 'Largeur × longueur' },
      { l: '5 × (_x + 2) = §', q: 'Quelle écriture donne l’aire totale pour toutes les valeurs de _x ?', a: ['5_x + 10', '5_x + 2', '_x + 10'], h: 'Ajouter les deux aires.' }
    ],
    tab: false
  },
  b_prop: {
    t: 'Imprimer des affiches', s: 'Une imprimante utilise 12 mL d’encre pour imprimer 8 affiches. Il reste 30 mL d’encre dans la cartouche.',
    im: 'printer|8 affiches > droplet|12 mL d’encre', q: 'Combien d’affiches peut-on encore imprimer ?', av: ['20 affiches', '26 affiches', '45 affiches'],
    m: {
      c: 'Régler le nombre d’affiches pour utiliser exactement 30 mL d’encre.', s: [['Nombre d’affiches', 0, 24, 2, 8]], h: 118,
      d: (n: number) => { const u = 12.5; return tt(20, 20, 'Affiches', K[1], 14, 1, 'start') + rc(20, 28, 24 * u, 24, '#F1F3F5', 1, 4, K[5]) + rc(20, 28, n * u, 24, K[1], 1, 4) + tt(20, 76, 'Encre utilisée', K[2], 14, 1, 'start') + rc(20, 84, 24 * u, 24, '#F1F3F5', 1, 4, K[5]) + rc(20, 84, n * u, 24, K[2], 1, 4) + ln(20 + 20 * u, 80, 20 + 20 * u, 112, INK, 2.5, '4 3') + tt(20 + 20 * u, 76, '30 mL', INK, 13) + tt(326, 20, `${n}`, K[1], 15, 1, 'end'); },
      b: (n: number) => `<1:${n} affiches> utilisent <2:${String(1.5 * n).replace('.', ',')} mL> d’encre.`, ok: (n: number) => n === 20, non: 'Ce nombre d’affiches n’utilise pas 30 mL.', oui: '20 affiches utilisent 30 mL d’encre.'
    },
    e: [
      { l: '{12|8} = § mL par affiche', q: 'Calculer la quantité d’encre pour une affiche.', a: 1.5, h: 'Partager 12 mL entre 8 affiches.' },
      { l: '{30|1,5} = § affiches', q: 'Calculer le nombre d’affiches imprimées avec 30 mL.', a: 20, h: 'Combien de fois 1,5 dans 30 ?' },
      { l: '50 × 1,5 = § mL', q: 'Calculer la quantité d’encre nécessaire pour 50 affiches.', a: 75, h: 'Multiplier par la quantité pour une affiche.' }
    ], tab: false
  },
  equations: { im: 'balance-scale|3 boîtes et 2 kg à gauche, 14 kg à droite', ee: { 1: { l: '3_x + 2 = 14, donc 3_x = §', q: 'On note _x la masse d’une boîte. On enlève 2 kg de chaque côté. Combien reste-t-il à droite ?' }, 2: { q: 'Calculer la masse d’une boîte.' }, 3: { q: 'Résoudre de la même façon l’équation 5_x + 1 = 21.' } } },
  c_racine: {
    ee: { 1: { l: '4² = §', q: 'Calculer l’aire d’un carré de 4 m de côté. Comparer avec 20 m².' }, 2: { l: '4,4² = §', q: 'Calculer l’aire d’un carré de 4,4 m de côté. Comparer avec 20 m².' }, 3: { l: '4,5² = §', q: 'Calculer l’aire d’un carré de 4,5 m de côté. Comparer avec 20 m².', a: 20.25, h: '4,5 × 4,5' }, 4: { l: '4,472 m ≈ § m', q: 'Le côté exact mesure environ 4,472 m. Écrire cette longueur au centimètre près, c’est-à-dire au centième de mètre.', h: 'Regarder le troisième chiffre après la virgule.' } },
    r: ['(√a)² = {{a}}', null, null], me: [null, null, 'Pour une valeur approchée, essayer des nombres décimaux entre ces deux entiers.']
  },
  l_pythrec: { av: ['Oui, en mesurant la distance entre les deux points', 'Non, il faut une équerre', 'Non, il faut mesurer l’angle'], ee: { 1: { l: '3^{2} + 4^{2} = 9 + 16 = §', q: 'Calculer la somme des carrés des deux petites longueurs.' }, 2: { l: '5^{2} = §', q: 'L’angle est droit quand la distance est de 5 m. Calculer le carré de 5.' }, 3: { l: '4,5^{2} = §', q: 'Dans une autre pièce, on mesure 4,5 m au lieu de 5 m. Calculer le carré de 4,5.' }, 4: { l: '20,25 est différent de 25 : dans cette pièce, l’angle §', q: 'Que peut-on dire de l’angle de cette autre pièce ?', a: ['n’est pas droit', 'est droit', 'mesure 180°'] } } },
  b_cos: {
    im: echelle,
    e: [
      { l: '{distance au mur|longueur de l’échelle} = {[[1]]|[[2]]} = §', q: 'Calculer ce quotient pour l’échelle de 2 m.', a: 0.5, h: 'Diviser 1 par 2.' },
      { l: '[[7]] × 0,5 = § m', q: 'L’angle reste égal à 60°. À quelle distance du mur placer le pied d’une échelle de 7 m ?', a: 3.5, h: 'Le quotient est le même pour toutes les échelles inclinées de 60°.' },
      { l: 'longueur × 0,5 = [[4]], donc longueur = § m', q: 'Le pied est à 4 m du mur. Quelle est la longueur de l’échelle ?', a: 8, h: 'La distance au mur est la moitié de la longueur.' }
    ]
  },
  c_egaux: { av: ['Non, il faut aussi au moins une longueur', 'Oui'], ee: { 1: { l: 'Avec les trois angles seulement, on obtient §', q: 'Que peut-on dessiner si l’on connaît seulement les trois angles ?', a: ['des triangles de tailles différentes', 'un seul triangle', 'aucun triangle'] }, 2: { l: 'Il manque §', q: 'Quelle information faut-il ajouter au message ?', a: ['la longueur d’un côté', 'un quatrième angle', 'la couleur du triangle'] }, 3: { l: 'Nombre de triangles différents : §', q: 'Le message donne les trois côtés : 5 cm, 6 cm et 9 cm. Combien de triangles différents peut-on dessiner ?' }, 4: { l: '5 + 6 + 9 = § cm', q: 'Calculer le périmètre du triangle dessiné par la seconde personne.' } } },
  n_agr: { im: 'pie|20 cm de diamètre : 6 € / pie|40 cm de diamètre : 18 €', ee: { 1: { l: '{40|20} = §', q: 'Par combien le diamètre est-il multiplié ?' }, 2: { l: '2 × 2 = §', q: 'La largeur et la longueur sont multipliées par 2. Par combien l’aire est-elle multipliée ?' }, 3: { l: '4 × 6 = § €', q: 'La grande pizza vaut 4 petites. Calculer le prix de 4 petites pizzas, puis comparer avec 18 €.' } } },
  vitesse: { ee: { 1: { l: '2 × 12 = § km', q: 'La première personne garde la même allure. Calculer la distance parcourue en 1 heure.' }, 2: { l: 'Seconde personne : 20 km en 1 h. Écart : 24 − 20 = § km', q: 'Calculer l’écart entre les deux personnes après 1 heure.', a: 4, h: 'Soustraire les deux distances.' }, 3: { l: '24 + 12 = § km', q: 'Calculer la distance parcourue par la première personne en 1 h 30.' } } },
  c_compo: { ee: { 1: { l: 'Robinet A : {30|5} = § L/min', q: 'Combien de litres le robinet A donne-t-il en une minute ?' }, 2: { l: 'Robinet B : {32|8} = § L/min', q: 'Combien de litres le robinet B donne-t-il en une minute ?' }, 3: { l: '{150|6} = § min', q: 'Calculer le temps nécessaire pour remplir une baignoire de 150 L avec le robinet A.' }, 4: { l: 'L/min signifie : des litres § des minutes', q: 'Dans l’unité L/min, que signifie la barre ?', a: ['divisés par', 'multipliés par', 'ajoutés à'] } } },
  n_ratio: { im: 'tropical-drink|2 doses de sirop + droplet|5 doses d’eau', ee: { 1: { q: 'Par combien la quantité de sirop est-elle multipliée entre le verre et la carafe ?' }, 2: { q: 'Calculer le nombre de doses d’eau à verser dans la carafe.' }, 3: { l: '2 + 5 = 7 doses, donc § verres', q: 'La carafe contient 21 doses en tout. Combien de verres réussis peut-on servir ?', a: 3, h: 'Un verre contient 7 doses.' } } },
  n_pyram: { ee: { 1: { l: '30 × 10 = § cm³', q: 'La base du verre a une aire de 30 cm² et le verre mesure 10 cm de haut. Calculer le volume du verre.' }, 2: { l: 'Volume du cornet = {volume du verre|§}', q: 'Il faut 3 cornets pour remplir le verre. Par combien divise-t-on le volume du verre ?' }, 3: { l: '{300|3} = § cm³', q: 'Calculer le volume du cornet.' } }, x: [2] },
  c_pave: { ee: { 1: { l: 'Au sol, la hauteur est égale à §', q: 'Le robot est posé sur le sol. Quelle est sa hauteur ?' }, 2: { l: 'Position du colis : (4 ; 2 ; §)', q: 'Le colis est à 4 m selon l’axe x, 2 m selon l’axe y et 3 m de haut. Compléter sa position.' }, 3: { l: 'Seul §', q: 'Le robot monte de 1 m. Quel nombre de sa position change ?', a: ['le troisième nombre change', 'le premier nombre change', 'le deuxième nombre change'] }, 4: { l: '(0 ; 0 ; §)', q: 'Le robot revient au coin de départ, posé au sol. Compléter sa position.' } }, x: [1] },
  mediane: { im: 'house|Domicile > stopwatch|De 10 à 30 minutes > classical-building|Collège', ee: { 1: { l: '10 ; 15 ; 20 ; 25 ; 90 : § valeurs avant la barre verte, et autant après', q: 'Combien de valeurs y a-t-il de chaque côté de la barre verte ?' }, 2: { q: 'Le dernier trajet dure maintenant 90 minutes. Quel est le temps de la personne du milieu ?' }, 3: { l: '90 − 10 = § min', q: 'Calculer l’écart entre le trajet le plus long et le trajet le plus court.' } } },
  moy_pond: { im: 'star|8 avis à 5 étoiles + star|2 avis à 1 étoile', ee: { 1: { l: '8 × 5 = § étoiles', q: 'Calculer le total des étoiles données par les 8 premiers avis.' }, 2: { l: '40 + 2 × 1 = § étoiles', q: 'Ajouter les étoiles des 2 autres avis.', a: 42, h: 'Chaque avis donne 1 étoile.' }, 3: { l: '{42|10} = § étoiles', q: 'Partager ce total entre les 10 avis.' } } },
  c_contr: { ee: { 1: { q: 'On est sûr de gagner ou de perdre. Calculer la somme des deux probabilités.' }, 2: { l: '1 − 0,7 = §', q: 'Retrouver la probabilité de gagner par le calcul.' }, 3: { l: '0,3 × 360 = §°', q: 'Le disque entier mesure 360°. Calculer l’angle du secteur vert.' }, 4: { l: '200 × 0,7 = § parties', q: 'On joue 200 parties. Combien de parties perdues peut-on prévoir ?' } }, r: [null, 'P(Ā) = {{1 − P(A)}}', null] },
  c_irred: { ee: { 1: { q: 'On prépare 12 sachets. Calculer le nombre de crayons par sachet.' }, 2: { q: 'Calculer le nombre de gommes par sachet.' }, 3: { q: 'Diviser le numérateur et le dénominateur par 12.' }, 4: { l: '4 et 3 sont divisibles tous les deux seulement par §', q: 'Peut-on encore simplifier {4|3} ? Chercher les nombres qui divisent à la fois 4 et 3.' } } },
  c_pneg: { ee: { 1: { l: '10^{3} = 1 000 ; 10^{2} = 100 ; 10^{1} = 10 ; 10^{0} = §', q: 'À chaque pas, le nombre est divisé par 10. Continuer la liste.' }, 2: { l: '10^{−1} = {1|§} = 0,1', q: 'Diviser encore par 10. Écrire le résultat en fraction.' }, 3: { l: '10^{−2} = {1|§} = 0,01', q: 'Continuer pour l’exposant −2.' }, 4: { l: '1 mm = {1|1 000} m = 10^{−3} m ; un dixième de millimètre = 10^{−k} m avec k = §', q: 'Écrire de la même façon un dixième de millimètre.', a: 4, h: 'Diviser encore une fois par 10.' } }, r: [null, null, null, 'Pour un nombre a différent de 0, a⁰ = {{1}}.'] },
  coef_mult: { ee: { 1: { l: '15 % de 100 € = § €', q: 'Calculer la hausse de l’article à 100 €.' }, 2: { l: 'Nouveau prix = § % de l’ancien prix', q: 'L’ancien prix représente 100 %. Quel pourcentage représente le nouveau prix ?' }, 3: { l: '1 − 0,15 = §', q: 'Le magasin annonce ensuite une baisse de 15 %. Par quel nombre faut-il multiplier les prix ?' } } },
  evolution: { ee: { 1: { l: 'Café : {0,50|2} = §', q: 'Le café a augmenté de 0,50 €. Diviser cette hausse par le prix de départ.' }, 2: { l: 'Repas : {1|20} = §', q: 'Le repas a augmenté de 1 €. Faire le même calcul.' }, 3: { l: '0,05 = § %', q: 'Écrire la hausse du repas en pourcentage, puis comparer avec celle du café.' } } },
  n_dbl: { av: ['Non, il manque les deux bandes orange', 'Oui, car 3 × 2 = 6'], ee: { 1: { q: 'Ajouter les aires des deux bandes orange.' }, 2: { l: 'Aire totale : _x^{2} + 5_x + §', q: 'Ajouter le petit rectangle rose pour obtenir l’aire totale.' }, 3: { q: 'Sur un autre carré, on allonge un côté de 4 cm et l’autre de 1 cm. Compléter l’aire totale.' } } },
  c_ident: {
    ee: { 1: { q: 'Calculer l’aire du terrain carré.' }, 2: { q: 'Calculer l’aire du terrain rectangulaire.' }, 3: { l: '100 − 91 = 9 = §²', q: 'Écrire la perte comme le carré d’un nombre positif.' }, 4: { l: '14 × 6 = 84, donc la perte est 100 − 84 = § m²', q: 'On recommence avec une modification de 4 m. Calculer la perte.' } },
    r: ['(a + b)(a − b) = {{a² − b²}}', 'k × a + k × b = {{k × (a + b)}} : k est le facteur commun.']
  },
  n_nul: { x: [2], ee: { 1: { l: '_x − 2 = 0, donc _x = §', q: 'Le premier facteur est _x − 2. Pour quel prix est-il égal à 0 ?' }, 3: { q: 'Trouver les deux solutions d’une autre équation.' } } },
  n_fonction: { ee: { 1: { l: 'Pour 3 kg : § €', q: 'Quel prix la balance affiche-t-elle pour 3 kg ?' }, 2: { l: 'On écrit _f(5) = §, ce qui se lit « f de 5 »', q: 'On appelle _f la balance. Compléter l’écriture pour une masse de 5 kg.', a: 20, h: 'Chercher le prix de 5 kg.' }, 3: { l: '_f(4) = 16 signifie : §', q: 'Que veut dire cette écriture pour la balance ?', a: ['4 kg coûtent 16 €', '16 kg coûtent 4 €', '4 kg coûtent 16 € de plus'], h: 'Le nombre entre parenthèses est la masse.' }, 4: { l: '_f(_x) = § × _x', q: 'Écrire le prix pour une masse de _x kg.' } } },
  b_fgraph: { im: 'house|Refuge > person-walking|Randonnée > courbe|Distance au refuge', ee: { 1: { l: 'Après 4 h : § km', q: 'À quelle distance du refuge se trouve le groupe après 4 heures ?' }, 2: { l: 'À l’aller : après § h', q: 'À l’aller, après combien d’heures le groupe est-il à 3 km du refuge ?' }, 3: { l: 'Après 2 h et après § h', q: 'À quels moments le groupe est-il à 3 km du refuge ? Compléter.', a: 5, h: 'Le groupe passe une fois à l’aller et une fois au retour.' } } },
  fonctions: { ee: { 1: { l: 'Le résultat augmente de §', q: 'On ajoute 1 au nombre entré. De combien le résultat augmente-t-il ?' }, 2: { q: 'On entre un nombre _x. Quelle est la règle de la machine ?' }, 3: { q: 'Calculer le résultat pour le nombre 10.' }, 4: { q: 'Quel nombre faut-il entrer pour obtenir 17 ?' } } },
  n_lin: { ee: { 1: { l: '{3|2} = § € par km', q: 'Calculer le prix d’un kilomètre.' }, 2: { l: '1,5 × 10 = § €', q: 'Calculer le prix d’un trajet de 10 km.' }, 3: { l: 'Pour 0 km, on paierait 5 € : la droite §', q: 'Une autre société ajoute 5 € de frais de départ. Que devient la droite ?', a: ['ne passe plus par l’origine', 'passe encore par l’origine', 'devient horizontale'] } } },
  affine_coef: { im: 'delivery-truck|Livreur > receipt|Trois factures', q: 'Quel est le tarif du livreur ?', av: ['1 € fixe, puis 2 € par km', '3 € par km', '2 € fixe, puis 1 € par km'], ee: { 1: { l: '5 − 3 = § €', q: 'Vérifier le prix d’un kilomètre avec les deux premières factures.' }, 2: { l: '3 − 2 = § €', q: 'Enlever le prix d’un kilomètre à la première facture pour trouver le prix fixe.' }, 3: { l: '2 × 10 + 1 = § €', q: 'Calculer le prix d’une livraison à 10 km.' } } },
  c_sembl: { ee: { 1: { q: 'Par quel nombre le côté de 4 cm a-t-il été multiplié ?' }, 2: { q: 'Calculer le nouveau côté qui correspond à 5 cm.' }, 3: { q: 'Calculer le nouveau côté qui correspond à 6 cm.' }, 4: { l: '6 + 2 = § cm, au lieu de 9 cm', q: 'Une personne ajoute 2 cm à chaque côté. Quelle longueur trouve-t-elle pour le côté de 6 cm ?' } }, r: [null, null, 'Si les longueurs sont multipliées par k, l’aire est multipliée par {{k²}}.'] },
  c_homo: { ee: { 1: { l: '2 × 2 = § cm', q: 'Un côté du logo mesure 2 cm. Calculer sa longueur avec le rapport 2.' }, 2: { l: 'Le nouveau logo est §', q: 'On choisit maintenant le rapport 0,5. Que devient le logo ?', a: ['deux fois plus petit', 'deux fois plus grand', 'de la même taille'] }, 3: { l: 'Le nouveau logo est §', q: 'De quel côté de O se trouve le logo quand le rapport est négatif ?', a: ['de l’autre côté de O', 'du même côté de O', 'centré sur O'] }, 4: { l: '2 × 2 = §', q: 'Avec le rapport 2, par combien l’aire du logo est-elle multipliée ?' } }, r: [null, null, 'Une homothétie de rapport k multiplie les longueurs par k (sans son signe) et les aires par {{k²}}. Les angles {{ne changent pas}}.'] },
  c_boule: { x: [4], ee: { 1: { l: 'π × 6² × 12 ≈ § cm³', q: 'Calculer le volume de la boîte, arrondi à l’unité.' }, 2: { l: '{8|12} = {2|§}', q: 'L’eau monte à 8 cm dans une boîte de 12 cm. Quelle part de la boîte est remplie ?' }, 3: { l: 'Volume de la boule = {2|3} × 1 357 ≈ § cm³', q: 'En déduire le volume de la boule, arrondi à l’unité.', a: 905, h: 'La boule a le même volume que l’eau versée.' } }, r: ['Aire d’une sphère de rayon R : {{4 × π × R²}}', 'Volume d’une boule de rayon R : {4|3} × {{π × R³}}', null, null] },
  l_sections: { s: 'Une carotte a la forme d’un cône de 10 cm de long. Son grand bout est un disque de 5 cm de rayon. On coupe une rondelle bien droite, parallèle au grand bout.', ee: { 1: { l: '{5|10} × 5 = § cm', q: 'On coupe au milieu, à 5 cm de la pointe. Calculer le rayon de la rondelle.' }, 2: { l: '{8|10} × 5 = § cm', q: 'On coupe à 8 cm de la pointe. Calculer le rayon de la rondelle.' }, 3: { l: 'La coupe est toujours un §', q: 'Quelle est la forme de la coupe ?', a: ['disque', 'rectangle', 'triangle'] }, 4: { l: 'Rayon de la coupe : § cm', q: 'On coupe une boîte de conserve de 5 cm de rayon à mi-hauteur. Quel est le rayon de la coupe ?' } } },
  c_sphere: { ee: { 1: { l: 'Équateur : §°', q: 'L’équateur est le départ des mesures vers le Nord et vers le Sud. Quelle valeur lui donne-t-on ?' }, 2: { l: '30° Nord est une §', q: 'Comment s’appelle la position vers le Nord ou vers le Sud ?', a: ['latitude', 'longitude', 'altitude'] }, 3: { l: '30° Ouest est une §', q: 'Comment s’appelle la position vers l’Est ou vers l’Ouest ?', a: ['longitude', 'latitude', 'altitude'] }, 4: { l: '30 × 111 = § km', q: 'Un degré vers le Nord représente environ 111 km. Calculer la distance entre le voilier et l’équateur.' } } },
  l_classes: { s: 'Une classe de 20 élèves note son temps de trajet, en minutes. Presque toutes les valeurs sont différentes.', ee: { 1: { l: 'De 0 à 10 min : § élèves', q: 'Combien d’élèves mettent moins de 10 minutes ?' }, 2: { l: 'De 10 à 20 min : § élèves', q: 'Combien d’élèves mettent au moins 10 minutes, mais moins de 20 minutes ?' }, 3: { l: '{10 + 20|2} = §', q: 'Calculer le nombre situé au milieu, entre 10 et 20.' }, 4: { q: 'Un élève met exactement 10 minutes. Dans quel groupe le compte-t-on ?', a: ['de 10 à 20', 'de 0 à 10', 'dans les deux groupes'] } } },
  l_fluct: { ee: { 1: { l: '{7|10} = §', q: 'Calculer la fréquence de « pile » pour les 10 premiers lancers.' }, 2: { l: '{102|200} = §', q: 'On obtient 102 « pile » en 200 lancers. Calculer la nouvelle fréquence.' }, 3: { l: '{1|2} = §', q: 'La pièce a deux côtés qui ont la même chance. Calculer la probabilité de « pile ».' }, 4: { q: 'Que fait la fréquence quand le nombre de lancers augmente ?', a: ['se rapproche', 's’éloigne', 'devient le double'] } } },
  n_deux: { av: ['Non : « une pile et une face » se produit 2 fois sur 4', 'Oui, un tiers chacun'], ee: { 1: { l: '2 × 2 = § résultats', q: 'Compter tous les résultats possibles des deux pièces.' }, 2: { q: 'Combien de ces résultats donnent une pile et une face ?' }, 3: { l: '« Deux piles » : {§|4}', q: 'Combien de ces résultats donnent deux piles ?', a: 1, h: 'Regarder la liste des quatre résultats.' } } },
  b_valeur: { x: [3], ee: { 1: { q: 'Calculer le prix pour 3 heures.' }, 2: { q: 'Écrire le prix pour une durée de _x heures.' } } }
};
