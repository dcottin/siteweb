/**
 * Encadrés « Propriété » et « Méthode » du cours : un titre propre à chacun, les hypothèses au complet, un exemple rédigé
 * (énoncé, propriété citée, calcul, phrase de conclusion) et, en géométrie, une figure.
 * `null` garde la ligne d'origine ; un champ absent garde tout l'encadré d'origine.
 * Écriture courte : _x, {a|b}, ^{2}, {{mots à compléter}}, *mot défini*. La première ligne de `ex` est l'énoncé.
 */
import * as F from './cours-figures';

type L = (string | null)[];
export interface Redaction {
  /** titre de la propriété, titre de la méthode */
  t: [string, string];
  /** titre de la définition, quand le titre de la notion ne convient pas */
  td?: string;
  d?: L;
  r?: L;
  me?: L;
  ex?: L;
  /** figure de la propriété, figure de l'exemple */
  fr?: () => string;
  fx?: () => string;
}
const rac = (x: string | number) => `<span class="rac">√<span>${x}</span></span>`;
const vec = (x: string) => `<span class="vec">${x}</span>`;

/* ---------- encadrés partagés par deux notions ---------- */
const DECIMAUX: Redaction = { t: ['Règles de calcul', 'Poser une opération'], ex: ['Calculer 1,4 × 0,6.', 'Sans les virgules : 14 × 6 = 84', 'Des dixièmes multipliés par des dixièmes donnent des centièmes : 84 centièmes.', '1,4 × 0,6 = 0,84', 'Ordre de grandeur : 1,4 × 0,6 est proche de 1 × 0,6 = 0,6. Le résultat est vraisemblable.'] };
const SIMPLIFIER: Redaction = { t: ['Fractions égales et comparaison', 'Trouver une fraction plus simple'], ex: ['Simplifier {18|24}.', '18 et 24 sont divisibles par 6.', '{18|24} = {3 × 6|4 × 6}', '{18|24} = {3|4}', 'On ne peut plus simplifier {3|4}.'] };
const CONVERTIR: Redaction = { t: ['Égalités entre unités', 'Convertir une mesure'], ex: ['Convertir 2,5 m en cm.', '1 m = 100 cm', '2,5 × 100 = 250', 'Donc 2,5 m = 250 cm.'] };
const DROITE: Redaction = { t: ['Graduations régulières', 'Lire l’abscisse d’un point'], ex: ['Entre 2 et 3, il y a 5 intervalles égaux. Trouver l’abscisse de la 3^{e} graduation après 2.', 'L’écart entre 2 et 3 est 1. Un intervalle vaut {1|5} = 0,2.', '3 intervalles : 3 × 0,2 = 0,6', '2 + 0,6 = 2,6', 'L’abscisse de cette graduation est 2,6.'] };
const PROPOR: Redaction = { t: ['Calculer avec des grandeurs proportionnelles', 'Passer par la valeur d’une unité'], ex: ['4 cahiers identiques coûtent 10 €. Calculer le prix de 7 cahiers.', 'Les cahiers sont identiques : le prix est proportionnel au nombre de cahiers.', 'Prix d’un cahier : {10|4} = 2,50 €', 'Prix de 7 cahiers : 7 × 2,50 = 17,50 €', 'Les 7 cahiers coûtent 17,50 €.'] };
const AJOUTFRAC: Redaction = { t: ['Ajouter et multiplier', 'Additionner deux fractions'], ex: ['Calculer {1|3} + {5|6}.', 'On écrit {1|3} avec le dénominateur 6 : {1|3} = {1 × 2|3 × 2} = {2|6}', '{1|3} + {5|6} = {2|6} + {5|6}', '{1|3} + {5|6} = {7|6}'] };
const VALEUR: Redaction = { t: ['Remplacer une lettre par un nombre', 'Calculer la valeur d’une expression littérale'], ex: ['Calculer 3_x + 4 pour _x = 5.', '3_x + 4 = 3 × _x + 4', 'Pour _x = 5 : 3 × 5 + 4 = 15 + 4 = 19', 'Pour _x = 5, l’expression 3_x + 4 est égale à 19.'] };
const REDUIRE: Redaction = { t: ['Termes que l’on peut ajouter', 'Regrouper les termes'], ex: ['Réduire 5_x + 3 − 2_x + 4.', '5_x + 3 − 2_x + 4 = 5_x − 2_x + 3 + 4', 'Les termes en _x : 5_x − 2_x = 3_x', 'Les nombres : 3 + 4 = 7', '5_x + 3 − 2_x + 4 = 3_x + 7'] };
const DEVELOPPER: Redaction = { t: ['Distributivité', 'Supprimer une parenthèse'], r: ['Pour tous les nombres _k, _a et _b : _k(_a + _b) = {{_k × _a + _k × _b}}', 'De même : _k(_a − _b) = {{_k × _a − _k × _b}}', null], ex: ['Développer 4(_x + 3).', '4(_x + 3) = 4 × _x + 4 × 3', '4(_x + 3) = 4_x + 12'] };
const EQUATION: Redaction = {
  t: ['Opérations permises', 'Résoudre une équation du premier degré'],
  me: ['Regrouper les termes en _x dans un membre et les nombres dans l’autre, en faisant la même opération sur les deux membres.', 'Diviser les deux membres par le nombre placé devant _x.', 'Vérifier en remplaçant _x par la valeur trouvée, puis conclure.'],
  ex: ['Résoudre 3_x + 5 = 17.', 'On soustrait 5 aux deux membres : 3_x + 5 − 5 = 17 − 5', '3_x = 12', 'On divise les deux membres par 3 : _x = {12|3} = 4', 'Vérification : 3 × 4 + 5 = 12 + 5 = 17', 'La solution de l’équation est 4.']
};
const PYTHAGORE: Redaction = {
  td: 'Triangle rectangle et hypoténuse', t: ['Théorème de Pythagore', 'Calculer une longueur dans un triangle rectangle'],
  r: ['*Théorème de Pythagore* : si un triangle est rectangle, alors le carré de la longueur de l’hypoténuse est égal à {{la somme des carrés}} des longueurs des deux autres côtés.', 'Si le triangle ABC est rectangle en B, alors {{AC^{2} = AB^{2} + BC^{2}}}.'],
  me: ['Écrire que le triangle est rectangle, et nommer son hypoténuse.', 'Citer le théorème de Pythagore et écrire l’égalité.', 'Remplacer les longueurs connues, puis calculer le carré cherché.', 'Prendre la racine carrée et conclure avec l’unité.'],
  ex: ['ABC est un triangle rectangle en B, avec AB = 3 cm et BC = 4 cm. Calculer AC.', 'Le triangle ABC est rectangle en B. Son hypoténuse est [AC].', 'D’après le théorème de Pythagore : AC^{2} = AB^{2} + BC^{2}', 'AC^{2} = 3^{2} + 4^{2} = 9 + 16 = 25', `AC est une longueur, donc AC = ${rac(25)} = 5.`, 'Le côté [AC] mesure 5 cm.'],
  fr: F.pyth, fx: F.pythEx
};
const AIRE: Redaction = {
  t: ['Formules des aires', 'Calculer l’aire d’une figure'],
  ex: ['Calculer l’aire d’un triangle de base 8 cm et de hauteur 5 cm.', 'Aire du triangle = {base × hauteur|2}', 'Aire = {8 × 5|2} = {40|2} = 20', 'L’aire du triangle est 20 cm².'], fx: F.triAire
};
const VOLUME: Redaction = { t: ['Formules des volumes', 'Calculer le volume d’un solide droit'], ex: ['Calculer le volume d’un pavé droit de 5 cm sur 3 cm sur 2 cm.', 'Volume = aire de la base × hauteur', 'Aire de la base : 5 × 3 = 15 cm²', 'Volume : 15 × 2 = 30', 'Le volume du pavé droit est 30 cm³.'] };
const EVOLPC: Redaction = {
  t: ['Augmenter ou diminuer un nombre', 'Calculer un prix après une réduction'],
  r: ['Augmenter un nombre de _t %, c’est {{lui ajouter}} _t % de sa valeur.', 'Diminuer un nombre de _t %, c’est {{lui enlever}} _t % de sa valeur.', 'Augmenter un nombre de 10 %, c’est le multiplier par {{1,1}}, car on obtient 110 % de sa valeur.', 'Diminuer un nombre de 10 %, c’est le multiplier par {{0,9}}, car il reste 90 % de sa valeur.'],
  ex: ['Un pull coûte 40 €. Son prix baisse de 20 %. Calculer le nouveau prix.', 'Réduction : {20|100} × 40 = 8 €', 'Nouveau prix : 40 − 8 = 32 €', 'Le pull coûte maintenant 32 €.']
};
const MOYENNE: Redaction = {
  t: ['Formule de la moyenne', 'Calculer une moyenne et une étendue'],
  me: ['Additionner toutes les valeurs.', 'Diviser la somme par le nombre de valeurs : on obtient la moyenne.', 'Calculer l’étendue : la plus grande valeur moins la plus petite.'],
  ex: ['Calculer la moyenne et l’étendue de la série 8 ; 11 ; 14.', 'Somme des 3 valeurs : 8 + 11 + 14 = 33', 'Moyenne : {33|3} = 11', 'Étendue : 14 − 8 = 6', 'La moyenne de la série est 11 et son étendue est 6.']
};
const MEDIANE: Redaction = { t: ['Place de la médiane', 'Déterminer une médiane'], ex: ['Déterminer la médiane de la série 9 ; 3 ; 12 ; 5 ; 7.', 'Série rangée : 3 ; 5 ; 7 ; 9 ; 12', 'Il y a 5 valeurs, un nombre impair : la médiane est la valeur du milieu, la 3^{e}.', 'Il y a 2 valeurs avant, 3 et 5, et 2 valeurs après, 9 et 12.', 'La médiane de la série est 7.'] };
const FREQ: Redaction = { t: ['Formule de la fréquence', 'Calculer une fréquence'], ex: ['Sur 20 élèves, 5 portent des lunettes. Calculer la fréquence des élèves qui portent des lunettes.', 'Effectif : 5. Effectif total : 20.', 'Fréquence : {5|20} = 0,25', '0,25 × 100 = 25', 'La fréquence est 0,25, soit 25 % des élèves.'] };
const PROBA: Redaction = { t: ['Valeur d’une probabilité', 'Calculer une probabilité'], me: ['Vérifier que toutes les issues ont la même chance, puis les compter.', 'Compter les issues favorables à l’événement.', 'Écrire la fraction, puis la simplifier.'], ex: ['On lance un dé équilibré à 6 faces. Calculer la probabilité d’obtenir un nombre pair.', 'Le dé est équilibré : les 6 issues ont la même chance.', 'Issues favorables : 2, 4 et 6, soit 3 issues.', 'Probabilité : {3|6} = {1|2}', 'La probabilité d’obtenir un nombre pair est {1|2}.'] };

export const REDACTIONS: Record<string, Redaction> = {
  /* =============================== 6e =============================== */
  n_compdec: { t: ['Ordre des nombres décimaux', 'Comparer deux nombres décimaux'] },
  n_droite: DROITE, b_droite: DROITE,
  c_arrond: { t: ['Règle de l’arrondi', 'Arrondir un nombre'] },
  decimaux: DECIMAUX, b_calcdec: DECIMAUX,
  c_dixieme: { t: ['Multiplier par 10 ou par 0,1', 'Déplacer les chiffres d’un nombre'], me: ['Dire si le résultat sera plus grand ou plus petit.', 'Changer la valeur de chaque chiffre dans le tableau de numération.', 'Écrire un zéro si une position reste vide.'], ex: ['Calculer 45 × 0,1, puis 3,6 × 100.', 'Multiplier par 0,1, c’est diviser par 10 : 45 × 0,1 = 4,5', 'Multiplier par 100 donne un nombre 100 fois plus grand : 3,6 × 100 = 360'] },
  tables: { t: ['Ordre des facteurs et vérification', 'Retrouver un produit oublié'], me: ['Choisir un produit connu, proche de celui que l’on cherche.', 'Chercher ce qu’il faut ajouter ou enlever.', 'Calculer le résultat.'], ex: ['Calculer 7 × 9.', 'On connaît 7 × 10 = 70.', 'Dans 7 × 9, il y a un 7 de moins que dans 7 × 10.', '70 − 7 = 63', 'Donc 7 × 9 = 63.'] },
  n_diveucl: { t: ['Égalité de la division euclidienne', 'Effectuer une division euclidienne'], ex: ['Effectuer la division euclidienne de 47 par 6.', '6 × 7 = 42 et 6 × 8 = 48. Le nombre 48 dépasse 47, donc le quotient est 7.', 'Reste : 47 − 42 = 5', 'Le reste 5 est bien plus petit que le diviseur 6.', '47 = 6 × 7 + 5'] },
  b_vocab: { t: ['Écritures avec une lettre', 'Traduire un mot par un calcul'], me: ['Repérer le mot : double, moitié, carré, successeur ou prédécesseur.', 'Remplacer ce mot par l’opération qui correspond.', 'Calculer le résultat.'], ex: ['Donner le double, le prédécesseur et le successeur de 15.', 'Le double de 15 est 2 × 15 = 30.', 'Le prédécesseur de 15 est 15 − 1 = 14.', 'Le successeur de 15 est 15 + 1 = 16.'] },
  b_fracdec: { t: ['Fractions à connaître', 'Passer d’une fraction à un nombre décimal'], ex: ['Écrire {3|2} sous forme décimale.', '{3|2}, c’est 3 fois {1|2}.', '{1|2} = 0,5, donc {3|2} = 3 × 0,5', '{3|2} = 1,5'] },
  c_quot: {
    t: ['Quotient et fraction', 'Écrire un partage avec une fraction'],
    d: ['Le *quotient* d’un nombre _a par un nombre _b est le nombre qui, {{multiplié par _b}}, donne _a.', 'La *fraction* {_a|_b} est {{le quotient de _a par _b}}. Le nombre _b ne peut pas être 0.', null],
    r: ['Si _b est différent de 0, alors _b × {_a|_b} = {{_a}}. Par exemple : 4 × {3|4} = 3.', null, null],
    ex: ['On partage 7 L d’eau entre 4 bouteilles identiques. Calculer la quantité d’eau dans une bouteille.', 'Une bouteille contient {7|4} L.', '{7|4} = 1,75', 'Vérification : 4 × 1,75 = 7', 'Chaque bouteille contient 1,75 L d’eau.']
  },
  frac_quant: { t: ['Fractions et pourcentages à connaître', 'Calculer une fraction d’un nombre'], ex: ['Calculer les {3|4} de 60.', 'Un quart de 60 : {60|4} = 15', 'Trois quarts de 60 : 3 × 15 = 45', 'Les {3|4} de 60 sont égaux à 45.'] },
  b_fraccomp: SIMPLIFIER, frac_simpl: SIMPLIFIER,
  c_frac6: { t: ['Ajouter, soustraire, multiplier', 'Ajouter deux fractions de dénominateurs différents'], ex: ['Calculer {1|3} + {5|6}.', 'Les dénominateurs 3 et 6 sont différents. On écrit {1|3} avec le dénominateur 6.', '{1|3} = {1 × 2|3 × 2} = {2|6}', '{1|3} + {5|6} = {2|6} + {5|6} = {7|6}'] },
  conversions: CONVERTIR, b_conv: CONVERTIR,
  b_perim: { t: ['Formules du périmètre', 'Calculer un périmètre'], ex: ['Calculer le périmètre d’un rectangle de longueur 7 cm et de largeur 4 cm.', 'Périmètre = 2 × (longueur + largeur)', 'Périmètre = 2 × (7 + 4) = 2 × 11 = 22', 'Le périmètre du rectangle est 22 cm.'], fx: F.rect('7 cm', '4 cm') },
  c_aire6: {
    t: ['Formules des aires', 'Calculer l’aire d’un rectangle'],
    r: [null, null, 'Un triangle rectangle est {{la moitié d’un rectangle}}. Son aire est la moitié de celle de ce rectangle.', '1 m² = {{100 dm²}} et 1 dm² = 100 cm²'],
    ex: ['Calculer l’aire d’un rectangle de longueur 8 cm et de largeur 5 cm.', 'Aire du rectangle = longueur × largeur', 'Aire = 8 × 5 = 40', 'L’aire du rectangle est 40 cm².'], fx: F.rect('8 cm', '5 cm')
  },
  n_cercle: { t: ['Formule de la longueur', 'Calculer la longueur d’un cercle à partir du rayon'], ex: ['Calculer la longueur d’un cercle de rayon 5 cm.', 'Diamètre : 2 × 5 = 10 cm', 'Longueur = π × diamètre = π × 10', 'Longueur ≈ 3,14 × 10, soit 31,4', 'Le cercle a une longueur d’environ 31,4 cm.'] },
  b_durees: { t: ['Égalités entre unités de durée', 'Calculer une durée entre deux instants'], ex: ['Un film commence à 14 h 40 et se termine à 16 h 15. Calculer sa durée.', 'De 14 h 40 à 15 h : 20 min', 'De 15 h à 16 h : 1 h', 'De 16 h à 16 h 15 : 15 min', '1 h + 20 min + 15 min = 1 h 35 min', 'Le film dure 1 h 35 min.'] },
  b_codage: { t: ['Ce que dit le codage', 'Trouver la nature d’une figure codée'], ex: ['Les quatre côtés d’un quadrilatère portent le même codage. Trouver la nature de ce quadrilatère.', 'Des segments qui portent le même codage ont la même longueur.', 'Les quatre côtés ont donc la même longueur.', 'Un quadrilatère qui a quatre côtés de même longueur est un losange.', 'Ce quadrilatère est un losange.'], fx: F.losangeCode },
  b_angles: {
    t: ['Mesures et angles égaux', 'Calculer les angles formés par deux droites'],
    r: [null, 'Deux angles opposés par le sommet {{sont égaux}}, comme les angles 1 et 2.', 'Deux angles sont *supplémentaires* quand leur somme est {{égale à 180°}}. Deux angles côte à côte, comme 1 et 3, forment un angle plat : ils sont supplémentaires.'],
    ex: ['Deux droites se coupent. Un des angles mesure 40°. Calculer les trois autres angles.', 'Deux angles opposés par le sommet sont égaux : l’angle en face mesure 40°.', 'Deux angles côte à côte forment un angle plat : 180 − 40 = 140', 'Les deux autres angles mesurent 140° chacun.'], fr: F.opposes, fx: F.opposesEx
  },
  n_symaxe: {
    t: ['Propriétés de la symétrie axiale', 'Construire le symétrique d’un point'],
    r: ['Si un point n’est pas sur l’axe, alors l’axe est {{la médiatrice}} du segment qui relie ce point à son symétrique.', null, null],
    ex: ['Le point A est à 3 cm de la droite (d). Le point B est le symétrique de A par rapport à (d). Calculer AB.', 'La droite (d) est la médiatrice du segment [AB] : elle le coupe en son milieu.', 'Le point B est donc à 3 cm de (d), de l’autre côté.', 'AB = 3 + 3 = 6', 'Le segment [AB] mesure 6 cm.'], fr: () => F.axiale(), fx: F.axialeEx
  },
  c_media: {
    t: ['Points de la médiatrice', 'Tracer une médiatrice au compas'],
    me: ['Choisir un rayon plus grand que la moitié de AB.', 'Tracer des arcs de ce rayon, de centre A, puis de centre B.', 'Nommer les deux points où les arcs se coupent.', 'Tracer la droite qui passe par ces deux points.'],
    ex: ['Tracer la médiatrice d’un segment [AB] de 10 cm.', 'La moitié de AB est 5 cm. On choisit un rayon de 7 cm.', 'Les arcs de centres A et B se coupent en M et en N.', 'Le point M est à 7 cm de A et à 7 cm de B : il est sur la médiatrice de [AB].', 'Il en est de même pour le point N.', 'La médiatrice de [AB] est la droite (MN).'], fr: () => F.media(), fx: F.mediaEx
  },
  c_tri6: { t: ['Angles d’un triangle', 'Calculer les angles d’un triangle isocèle'], ex: ['Le triangle ABC est isocèle en A. L’angle en B mesure 50°. Calculer les deux autres angles.', 'Dans un triangle isocèle, les angles à la base sont égaux : l’angle en C mesure 50°.', 'La somme des angles d’un triangle est égale à 180°.', 'Angle en A : 180 − 50 − 50 = 80', 'L’angle en C mesure 50° et l’angle en A mesure 80°.'], fr: F.somme, fx: F.isoEx },
  b_solides: { t: ['Bases, faces et sommets', 'Reconnaître un solide'], ex: ['Trouver le solide qui a la forme d’une boîte de conserve.', 'La boîte a une surface arrondie et deux bases.', 'Ses bases sont deux disques parallèles et superposables.', 'La boîte a la forme d’un cylindre.'] },
  c_cubes: { t: ['Compter des cubes', 'Calculer un volume avec des cubes'], ex: ['Une boîte contient 3 étages. Chaque étage contient 4 rangées de 5 cubes de 1 cm³. Calculer le volume de la boîte.', 'Un étage : 4 × 5 = 20 cubes', 'Trois étages : 3 × 20 = 60 cubes', 'Chaque cube a un volume de 1 cm³.', 'Le volume de la boîte est 60 cm³.'] },
  b_convav: { t: ['Égalités entre unités', 'Convertir une aire ou un volume'], ex: ['Convertir 3 m² en cm².', '1 m² = 10 000 cm²', '3 × 10 000 = 30 000', 'Donc 3 m² = 30 000 cm².'] },
  propor: PROPOR, b_prop: PROPOR,
  c_echelle: { t: ['Longueurs du plan et longueurs réelles', 'Calculer une longueur réelle'], ex: ['Sur un plan à l’échelle {1|200}, un mur mesure 6 cm. Calculer sa longueur réelle, en mètres.', '1 cm sur le plan représente 200 cm en réalité.', '6 × 200 = 1 200 cm', '1 200 cm = 12 m', 'En réalité, le mur mesure 12 m.'] },
  b_graph: { t: ['Lire un diagramme', 'Exploiter un diagramme'], me: [null, 'Chercher la valeur d’une graduation ou, sur un disque, la valeur totale.', 'Lire la valeur demandée, ou la calculer avec le total.'], ex: ['Un diagramme circulaire a trois secteurs. Deux secteurs représentent 45 % et 30 % des réponses. Calculer le pourcentage du troisième.', 'Le disque entier représente 100 % des réponses.', '45 + 30 = 75', '100 − 75 = 25', 'Le troisième secteur représente 25 % des réponses.'] },
  b_fracde: { t: ['Pourcentages à connaître', 'Calculer un pourcentage d’une quantité'], ex: ['Calculer 30 % de 60 €.', '10 % de 60 € : {60|10} = 6 €', '30 % de 60 €, c’est trois fois 10 % : 3 × 6 = 18 €', '30 % de 60 € sont égaux à 18 €.'] },
  n_hasard: { t: ['Valeur d’une probabilité', 'Calculer une probabilité'], me: ['Vérifier que toutes les issues ont la même chance, puis les compter.', 'Compter les issues favorables.', 'Écrire la fraction et la simplifier si possible.'], ex: ['Un sac contient 2 jetons rouges et 6 jetons bleus, identiques au toucher. On tire un jeton au hasard. Calculer la probabilité de tirer un jeton rouge.', 'Les jetons sont identiques au toucher : ils ont tous la même chance d’être tirés.', 'Nombre de cas possibles : 2 + 6 = 8', 'Nombre de cas favorables : 2', 'Probabilité : {2|8} = {1|4}', 'La probabilité de tirer un jeton rouge est {1|4}.'] },
  c_motif: { t: ['Règle d’un motif', 'Trouver la règle d’un motif'], ex: ['Les motifs 1, 2 et 3 contiennent 5, 8 et 11 carrés. On continue de la même façon. Calculer le nombre de carrés du motif 30.', 'On ajoute 3 carrés à chaque fois.', 'Motif 1 : 3 × 1 + 2 = 5. Motif 2 : 3 × 2 + 2 = 8.', 'Règle : 3 × numéro du motif + 2', 'Motif 30 : 3 × 30 + 2 = 92', 'Le motif 30 contient 92 carrés.'] },
  b_instr: { t: ['Répéter et tourner', 'Programmer un polygone régulier'], ex: ['Un robot trace un carré. Calculer l’angle dont il tourne à chaque sommet.', 'Un carré est un polygone régulier qui a 4 côtés.', 'Angle : {360|4} = 90', 'À chaque sommet, le robot tourne de 90°.'] },
  b_prog: { t: ['Ordre des étapes', 'Exécuter un programme de calcul'], ex: ['Programme : choisir un nombre, le multiplier par 3, puis ajouter 2. Calculer le résultat quand le nombre choisi est 5.', 'Nombre choisi : 5', 'On multiplie par 3 : 5 × 3 = 15', 'On ajoute 2 : 15 + 2 = 17', 'Le programme donne 17.'] },

  /* =============================== 5e =============================== */
  priorites: { t: ['Ordre des calculs', 'Calculer une expression étape par étape'], ex: ['Calculer 5 + 3 × (6 − 2).', 'La parenthèse d’abord : 5 + 3 × (6 − 2) = 5 + 3 × 4', 'La multiplication ensuite : 5 + 3 × 4 = 5 + 12', 'L’addition à la fin : 5 + 12 = 17', '5 + 3 × (6 − 2) = 17'] },
  b_divis: {
    t: ['Critères à connaître', 'Utiliser un critère de divisibilité'],
    r: ['Un nombre entier est divisible par 2 quand son dernier chiffre est {{0, 2, 4, 6 ou 8}}.', 'Il est divisible par 5 quand son dernier chiffre est {{0 ou 5}}, et par 10 quand son dernier chiffre est 0.', 'Il est divisible par 3 quand {{la somme de ses chiffres}} est divisible par 3.', 'Il est divisible par 9 quand la somme de ses chiffres {{est divisible par 9}}.'],
    ex: ['Le nombre 252 est-il divisible par 9 ?', 'Somme des chiffres : 2 + 5 + 2 = 9', 'Cette somme est divisible par 9.', 'Donc 252 est divisible par 9.']
  },
  b_carres: { t: ['Carré, double et aire', 'Calculer le carré d’un nombre'], me: ['Écrire le carré comme un produit de deux facteurs égaux.', 'Si le produit n’est pas connu, décomposer un des facteurs.', 'Calculer le résultat.'], ex: ['Calculer 12^{2}.', '12^{2} = 12 × 12', '12 × 12 = 12 × 10 + 12 × 2', '12 × 12 = 120 + 24 = 144', 'Donc 12^{2} = 144.'] },
  c_divdec: {
    t: ['Quotients égaux', 'Se ramener à un diviseur entier'],
    d: ['Le *quotient* d’un nombre _a par un nombre _b est le nombre qui, multiplié par _b, {{donne _a}}. On le note {_a|_b}, avec _b différent de 0.'],
    r: [null, null, 'Diviser un nombre positif par un nombre compris entre 0 et 1 donne un résultat {{plus grand que le nombre}} de départ.'],
    ex: ['Calculer {7,2|0,6}.', 'On multiplie le numérateur et le dénominateur par 10 : {7,2|0,6} = {72|6}', '{72|6} = 12', 'Vérification : 12 × 0,6 = 7,2', 'Donc {7,2|0,6} = 12.']
  },
  b_compdec: { t: ['Ordre des nombres relatifs', 'Comparer deux nombres négatifs'], ex: ['Comparer −3,7 et −3,65.', 'Les deux nombres sont négatifs.', 'Leurs distances à zéro sont 3,70 et 3,65, et 3,70 &gt; 3,65.', 'Le plus petit est le plus loin de zéro : c’est −3,7.', 'Donc −3,7 &lt; −3,65.'] },
  rel_add: {
    t: ['Règles d’addition et de soustraction', 'Additionner deux nombres relatifs'],
    r: ['Pour additionner deux nombres de même signe, on {{ajoute les distances}} à zéro et on garde le signe.', 'Pour additionner deux nombres de signes contraires, on {{soustrait les distances}} à zéro et on garde le signe du nombre le plus loin de zéro.', null],
    ex: ['Calculer −7 + 4.', 'Les deux nombres sont de signes contraires.', 'On soustrait les distances à zéro : 7 − 4 = 3', '−7 est plus loin de zéro que 4 : le résultat est négatif.', '−7 + 4 = −3']
  },
  b_repere: { t: ['Écrire des coordonnées', 'Placer un point'], ex: ['Placer le point A(−2 ; 3).', 'L’abscisse est −2 : on part de l’origine et on se déplace de 2 unités vers la gauche.', 'L’ordonnée est 3 : on monte ensuite de 3 unités.', 'On marque le point obtenu et on le nomme A.'] },
  frac_add: AJOUTFRAC, b_fraccalc: AJOUTFRAC,
  b_ecritures: { t: ['Passer d’une écriture à l’autre', 'Trouver plusieurs écritures'], me: ['Écrire le nombre décimal avec une fraction de dénominateur 10, 100 ou 1 000.', 'Simplifier cette fraction si c’est possible.', 'Écrire une fraction de dénominateur 100 pour lire le pourcentage.'], ex: ['Écrire le nombre 1,2 avec une fraction décimale, avec une fraction simplifiée, puis avec un pourcentage.', 'Fraction décimale : 1,2 = {12|10}', 'Fraction simplifiée : {12|10} = {6|5}', 'Pourcentage : 1,2 = {120|100} = 120 %'] },
  substitution: VALEUR, b_valeur: VALEUR,
  reduire: REDUIRE, b_simpl: REDUIRE,
  b_devfact: DEVELOPPER, developper: DEVELOPPER,
  c_eq5: {
    t: ['Opérations permises', 'Résoudre une équation simple'],
    r: [null, null, 'Si _x + _b = _c, alors _x = {{_c − _b}}. Si _a_x = _c, avec _a différent de 0, alors _x = {_c|_a}.'],
    ex: ['Résoudre _x + 7 = 19, puis 5_x = 40.', 'On soustrait 7 aux deux membres : _x = 19 − 7 = 12', 'Vérification : 12 + 7 = 19. La solution de la première équation est 12.', 'On divise les deux membres par 5 : _x = {40|5} = 8', 'Vérification : 5 × 8 = 40. La solution de la seconde équation est 8.']
  },
  n_parall: {
    t: ['Deux parallèles et une sécante', 'Calculer un angle avec des parallèles'],
    r: ['Si deux droites parallèles sont coupées par une sécante, alors les angles alternes internes {{sont égaux}}, comme les angles 1 et 2.', 'Dans ce cas, les angles correspondants {{sont égaux aussi}}, comme les angles 2 et 3.', 'Réciproquement, si deux droites coupées par une sécante forment deux angles alternes internes égaux, ou deux angles correspondants égaux, alors ces droites {{sont parallèles}}.'],
    me: ['Vérifier que les deux droites sont parallèles, et repérer la sécante.', 'Nommer la position des deux angles.', 'Citer la propriété, puis conclure.'],
    ex: ['Les droites (d) et (d′) sont parallèles. Une sécante forme un angle de 65° avec (d). Calculer l’angle alterne interne formé avec (d′).', 'Les droites (d) et (d′) sont parallèles et coupées par une sécante.', 'Les angles alternes internes sont donc égaux.', 'L’angle cherché mesure 65°.'], fr: F.angles, fx: F.anglesEx
  },
  b_somang: { t: ['Somme des angles', 'Calculer le troisième angle'], me: ['Additionner les deux angles connus.', 'Citer la propriété : la somme des trois angles est égale à 180°.', 'Soustraire la somme trouvée de 180°, puis conclure.'], ex: ['Dans le triangle ABC, l’angle en A mesure 50° et l’angle en B mesure 70°. Calculer l’angle en C.', '50 + 70 = 120', 'La somme des angles d’un triangle est égale à 180°.', '180 − 120 = 60', 'L’angle en C mesure 60°.'], fr: F.somme, fx: F.sommeEx },
  c_ineg: {
    t: ['Inégalité triangulaire et médiatrices', 'Vérifier qu’un triangle existe'],
    r: ['*Inégalité triangulaire* : dans un triangle, la longueur de chaque côté est plus petite que {{la somme des deux autres}}. Par exemple : BC &lt; AB + AC.', 'Si la plus grande longueur est égale à la somme des deux autres, les trois points {{sont alignés}}.', 'Les trois médiatrices d’un triangle se coupent en un point : {{le centre du cercle circonscrit}}.'],
    ex: ['Peut-on tracer un triangle dont les côtés mesurent 4 cm, 7 cm et 10 cm ?', 'Le plus grand côté mesure 10 cm.', 'Somme des deux autres côtés : 4 + 7 = 11 cm', '10 &lt; 11 : le plus grand côté est plus petit que la somme des deux autres.', 'On peut donc tracer ce triangle.'], fr: F.ineg
  },
  n_parallelo: {
    t: ['Propriétés d’un parallélogramme', 'Calculer l’aire d’un parallélogramme'],
    r: ['Si un quadrilatère est un parallélogramme, alors ses côtés opposés sont {{de même longueur}} et ses angles opposés sont égaux.', 'Ses diagonales se coupent {{en leur milieu}}.', 'Réciproquement, si les diagonales d’un quadrilatère se coupent en leur milieu, alors c’est {{un parallélogramme}}.', 'Aire d’un parallélogramme = {{base × hauteur}}'],
    me: ['Choisir un côté comme base.', 'Repérer la hauteur : elle est perpendiculaire à cette base.', 'Multiplier la base par la hauteur, puis écrire l’unité d’aire.'],
    ex: ['Un parallélogramme a une base de 8 cm et une hauteur de 5 cm. Calculer son aire.', 'Aire du parallélogramme = base × hauteur', 'Aire = 8 × 5 = 40', 'L’aire du parallélogramme est 40 cm².'], fr: F.parallelo, fx: F.paralleloEx
  },
  c_quadpart: {
    t: ['Propriétés des diagonales', 'Trouver la nature d’un parallélogramme'],
    r: ['Un rectangle, un losange et un carré sont des parallélogrammes : leurs diagonales {{se coupent en leur milieu}}.', 'Les diagonales d’un rectangle ont {{la même longueur}}. Réciproquement, un parallélogramme dont les diagonales ont la même longueur est un rectangle.', 'Les diagonales d’un losange sont {{perpendiculaires}}. Réciproquement, un parallélogramme dont les diagonales sont perpendiculaires est un losange.', 'Un parallélogramme qui a {{un angle droit}} est un rectangle. Un parallélogramme qui a deux côtés consécutifs de même longueur est un losange.'],
    me: ['Vérifier que le quadrilatère est un parallélogramme.', 'Chercher une information sur les diagonales, un angle ou deux côtés qui se suivent.', 'Citer la propriété qui correspond, puis conclure.'],
    ex: ['ABCD est un parallélogramme, avec AC = 6 cm et BD = 6 cm. Trouver sa nature.', 'Les diagonales [AC] et [BD] ont la même longueur.', 'Un parallélogramme dont les diagonales ont la même longueur est un rectangle.', 'Donc ABCD est un rectangle.'], fx: F.diagonalesEx
  },
  c_symc: { t: ['Propriétés de la symétrie centrale', 'Construire le symétrique d’une figure'], ex: ['Le point B est le symétrique du point A par rapport au point O. On sait que OA = 4 cm. Calculer AB.', 'B est le symétrique de A par rapport à O, donc O est le milieu de [AB].', 'OB = OA = 4 cm', 'AB = 4 + 4 = 8', 'Le segment [AB] mesure 8 cm.'], fr: () => F.centrale(), fx: F.centraleEx },
  b_transfo: { t: ['Ce que les transformations conservent', 'Reconnaître une transformation'], ex: ['En pliant une feuille le long d’une droite, une figure se superpose exactement à son image. Trouver la transformation.', 'La figure est retournée par un pliage.', 'Un pliage le long d’une droite correspond à une symétrie axiale.', 'La transformation est la symétrie axiale dont l’axe est la droite du pli.'] },
  aires: { ...AIRE, t: ['Formules des périmètres et des aires', 'Calculer l’aire d’une figure'], r: ['Périmètre d’un rectangle = 2 × ({{longueur + largeur}})', 'Périmètre d’un cercle = {{π × diamètre}}', 'Aire d’un rectangle = {{longueur × largeur}}', 'Aire d’un triangle = {base × hauteur|2} : c’est {{la moitié}} de l’aire d’un parallélogramme de même base et de même hauteur.', 'Aire d’un disque = π × {{rayon^{2}}}'] },
  b_aires: AIRE,
  c_patron: { t: ['Règles du dessin et du patron', 'Dessiner un patron'], ex: ['Décrire le patron d’un pavé droit de 5 cm sur 3 cm sur 2 cm.', 'Un pavé droit a 6 faces rectangulaires, identiques deux à deux.', 'Deux rectangles mesurent 5 cm sur 3 cm.', 'Deux rectangles mesurent 5 cm sur 2 cm.', 'Deux rectangles mesurent 3 cm sur 2 cm.'] },
  volumes: VOLUME, b_volumes: VOLUME,
  b_recprop: { t: ['Tableaux et graphiques', 'Vérifier une proportionnalité'], ex: ['3 kg de fruits coûtent 6 € et 5 kg coûtent 10 €. Le prix est-il proportionnel à la masse ?', '{6|3} = 2 et {10|5} = 2', 'Les deux quotients sont égaux.', 'Le prix est donc proportionnel à la masse. Le coefficient est 2 : un kilogramme coûte 2 €.'] },
  pourcent: EVOLPC, b_evol: EVOLPC,
  c_depend: { t: ['Formule et graphique', 'Écrire une formule'], ex: ['Un parking coûte 2 € à l’entrée, puis 3 € par heure. Exprimer le prix _P, en €, en fonction de la durée _t, en heures. Calculer ensuite _P pour 4 heures.', 'Partie fixe : 2. Partie qui change : 3 × _t.', '_P = 2 + 3 × _t', 'Pour _t = 4 : _P = 2 + 3 × 4 = 14', 'Pour 4 heures, on paie 14 €.'] },
  moyenne: MOYENNE, b_moy: MOYENNE,
  frequence: FREQ, b_freq: FREQ,
  c_circ: { t: ['Angles des secteurs', 'Tracer un diagramme circulaire'], ex: ['Sur 24 élèves, 6 viennent à vélo. Calculer l’angle du secteur « vélo ».', 'L’effectif total 24 correspond au disque entier, soit 360°.', 'Angle : {6|24} × 360 = 0,25 × 360 = 90', 'Le secteur « vélo » a un angle de 90°.'] },
  probas: PROBA, b_proba: PROBA,

  /* =============================== 4e =============================== */
  rel_mul: { t: ['Règle des signes', 'Multiplier deux nombres relatifs'], r: ['Le produit de deux nombres négatifs, ou de deux nombres positifs, est {{positif}}.', 'Le produit d’un nombre positif et d’un nombre négatif est {{négatif}}.', null, null], ex: ['Calculer −6 × (−5).', 'Les deux nombres sont négatifs : le produit est positif.', 'Produit des distances à zéro : 6 × 5 = 30', '−6 × (−5) = 30'] },
  n_premiers: { t: ['Décomposition en facteurs premiers', 'Décomposer un nombre entier'], ex: ['Décomposer 60 en produit de facteurs premiers.', '60 = 2 × 30', '30 = 2 × 15', '15 = 3 × 5, et les nombres 3 et 5 sont premiers.', '60 = 2 × 2 × 3 × 5'] },
  n_fracmul: {
    t: ['Produit, inverse et quotient', 'Diviser par une fraction'],
    r: [null, 'Si _a et _b sont différents de 0, l’inverse de {_a|_b} est {_b|_a}. Le nombre 0 {{n’a pas d’inverse}}.', 'Diviser par une fraction différente de 0, c’est {{multiplier par son inverse}}.'],
    ex: ['Diviser {2|3} par {5|7}.', 'L’inverse de {5|7} est {7|5}.', 'On calcule donc {2|3} × {7|5} = {2 × 7|3 × 5}', 'Le quotient de {2|3} par {5|7} est égal à {14|15}.']
  },
  puissances: {
    t: ['Puissances de 10', 'Calculer une puissance'],
    d: ['Pour un entier _n supérieur ou égal à 2, la *puissance* _a^{_n} est le produit de _n {{facteurs égaux}} à _a.', null, null],
    ex: ['Calculer 3^{4}.', '3^{4} = 3 × 3 × 3 × 3', '3^{4} = 9 × 9', '3^{4} = 81']
  },
  b_scien: {
    t: ['Signe de l’exposant', 'Écrire un nombre en notation scientifique'],
    r: ['L’exposant est {{positif ou nul}} pour un nombre supérieur ou égal à 1.', 'L’exposant est {{négatif}} pour un nombre compris entre 0 et 1.', null],
    me: ['Placer la virgule après le premier chiffre différent de 0.', 'Compter le nombre de rangs du déplacement : c’est l’exposant, sans son signe.', 'Écrire la puissance de 10, avec un exposant négatif si le nombre de départ est plus petit que 1.'],
    ex: ['Écrire 45 000 en notation scientifique.', 'On place la virgule après le premier chiffre : 4,5', 'La virgule a été déplacée de 4 rangs et 45 000 est plus grand que 1 : l’exposant est 4.', '45 000 = 4,5 × 10^{4}']
  },
  equations: EQUATION, b_equa: EQUATION,
  c_racine: {
    t: ['Carré et racine carrée', 'Encadrer une racine carrée'],
    d: [`La *racine carrée* d’un nombre positif _a est le nombre positif {{dont le carré est _a}}. On la note ${rac('_a')}.`, null],
    r: [`Si _a est un nombre positif, alors (${rac('_a')})^{2} = {{_a}}.`, null, `Si _a et _b sont deux nombres positifs et si _a &lt; _b, alors ${rac('_a')} &lt; ${rac('_b')}. On peut donc encadrer une racine carrée {{avec des carrés parfaits}}.`],
    ex: [`Encadrer ${rac(30)} entre deux entiers qui se suivent.`, '30 est compris entre les carrés parfaits 25 et 36 : 25 &lt; 30 &lt; 36', `Donc ${rac(25)} &lt; ${rac(30)} &lt; ${rac(36)}`, `5 &lt; ${rac(30)} &lt; 6`]
  },
  pythagore: PYTHAGORE, b_pyth: PYTHAGORE,
  l_pythrec: {
    td: 'Hypoténuse et réciproque', t: ['Réciproque du théorème de Pythagore', 'Vérifier si un triangle est rectangle'],
    r: ['*Réciproque du théorème de Pythagore* : si, dans un triangle, le carré de la longueur du plus long côté est égal à {{la somme des carrés}} des longueurs des deux autres côtés, alors ce triangle {{est rectangle}}.', 'L’angle droit est {{en face du plus long côté}}.', 'Si ces deux résultats sont différents, alors le triangle {{n’est pas rectangle}}.'],
    me: ['Repérer le plus long côté et calculer le carré de sa longueur.', 'Calculer séparément la somme des carrés des deux autres longueurs.', 'Comparer les deux résultats.', 'S’ils sont égaux, citer la réciproque du théorème de Pythagore et conclure.'],
    ex: ['Dans le triangle ABC, AB = 6 cm, BC = 8 cm et AC = 10 cm. Le triangle ABC est-il rectangle ?', 'Le plus long côté est [AC] : AC^{2} = 10^{2} = 100', 'D’autre part : AB^{2} + BC^{2} = 6^{2} + 8^{2} = 36 + 64 = 100', 'On constate que AC^{2} = AB^{2} + BC^{2}.', 'D’après la réciproque du théorème de Pythagore, le triangle ABC est rectangle en B.'], fr: F.pyth, fx: F.pythRecEx
  },
  b_cos: {
    t: ['Formule du cosinus', 'Calculer le cosinus d’un angle'],
    r: ['Dans un triangle rectangle, le cosinus d’un angle aigu est égal à :', '=> cos(angle) = {côté adjacent|hypoténuse}', 'Ce quotient ne dépend que {{de la mesure de l’angle}}.', 'Le cosinus d’un angle aigu est toujours compris {{entre 0 et 1}}. Il n’a pas d’unité.'],
    me: ['Écrire que le triangle est rectangle.', 'Repérer l’hypoténuse et le côté adjacent à l’angle.', 'Écrire la formule du cosinus, puis remplacer et calculer.'],
    ex: ['ABC est un triangle rectangle en B, avec BC = 4 cm et AC = 5 cm. Calculer le cosinus de l’angle en C.', 'Le triangle ABC est rectangle en B. Son hypoténuse est [AC].', 'Le côté adjacent à l’angle en C est [BC].', 'cos(C) = {BC|AC} = {4|5}', 'cos(C) = 0,8'], fr: F.cosin, fx: F.cosEx
  },
  c_egaux: {
    t: ['Trois cas d’égalité', 'Démontrer que deux triangles sont égaux'],
    r: ['Si deux triangles ont {{leurs trois côtés égaux}} deux à deux, alors ils sont égaux.', 'Si deux triangles ont deux côtés égaux deux à deux et {{l’angle entre ces côtés}} égal, alors ils sont égaux.', 'Si deux triangles ont un côté égal et {{les deux angles à ses extrémités}} égaux deux à deux, alors ils sont égaux.'],
    me: ['Repérer trois égalités entre les deux triangles.', 'Citer le cas d’égalité qui correspond.', 'En déduire les autres longueurs et les autres angles.'],
    ex: ['On sait que AB = DE = 5 cm, BC = EF = 7 cm et AC = DF = 6 cm. L’angle en A mesure 78°. Trouver la mesure de l’angle en D.', 'Les triangles ABC et DEF ont leurs trois côtés égaux deux à deux.', 'Donc les triangles ABC et DEF sont égaux.', 'Le sommet D correspond au sommet A : les angles en A et en D sont égaux.', 'L’angle en D mesure 78°.'], fr: F.egaux
  },
  b_thales: {
    td: 'Triangles emboîtés', t: ['Théorème de Thalès', 'Calculer une longueur avec le théorème de Thalès'],
    d: ['Dans le triangle ABC, M est un point du côté [AB] et N est un point du côté [AC]. Les triangles AMN et ABC ont le sommet A en commun : ce sont des triangles *emboîtés*.', 'Quand les droites (MN) et (BC) sont parallèles, les triangles AMN et ABC ont {{la même forme}}.'],
    r: ['*Théorème de Thalès* : soit un triangle ABC, un point M du côté [AB] et un point N du côté [AC].', 'Si les droites (MN) et (BC) sont {{parallèles}}, alors les trois quotients sont {{égaux}} :', '=> {AM|AB} = {AN|AC} = {MN|BC}', 'Les longueurs du petit triangle AMN sont {{au numérateur}}. Les longueurs du grand triangle ABC sont {{au dénominateur}}.'],
    me: ['Écrire les hypothèses : M est sur [AB], N est sur [AC], et (MN) est parallèle à (BC).', 'Citer le théorème de Thalès et écrire l’égalité des trois quotients.', 'Remplacer les longueurs connues, puis garder les deux quotients utiles.', 'Calculer avec un produit en croix, puis conclure avec l’unité.'],
    ex: ['ABC est un triangle. Le point M est sur [AB] et le point N est sur [AC]. Les droites (MN) et (BC) sont parallèles. On donne AM = 3 cm, AB = 9 cm et MN = 4 cm. Calculer BC.', 'Dans le triangle ABC, M est sur [AB], N est sur [AC], et les droites (MN) et (BC) sont parallèles.', 'D’après le théorème de Thalès : {AM|AB} = {AN|AC} = {MN|BC}', 'On remplace par les longueurs connues : {3|9} = {4|BC}', 'Avec un produit en croix : 3 × BC = 4 × 9', 'BC = {4 × 9|3} = 12', 'Le côté [BC] mesure 12 cm.'], fr: F.thales, fx: F.thalesEx
  },
  n_agr: {
    t: ['Effet sur les aires et les volumes', 'Calculer un volume après un agrandissement'],
    r: [null, 'Si les longueurs sont multipliées par _k, alors les aires sont multipliées par {{_k^{2}}}.', 'Si les longueurs sont multipliées par _k, alors les volumes sont multipliés par {{_k^{3}}}.'],
    ex: ['Un cube a un volume de 5 cm³. On l’agrandit avec le coefficient 2. Calculer le volume du nouveau cube.', 'Les longueurs sont multipliées par 2, donc les volumes sont multipliés par 2^{3}.', '2^{3} = 8', '5 × 8 = 40', 'Le nouveau cube a un volume de 40 cm³.']
  },
  vitesse: { t: ['Formules de la vitesse', 'Calculer une distance'], ex: ['Une voiture roule pendant 30 min à la vitesse moyenne de 80 km/h. Calculer la distance parcourue.', 'La vitesse est en km/h : on écrit la durée en heures. 30 min = 0,5 h', 'Distance = vitesse × durée', 'Distance = 80 × 0,5 = 40', 'La voiture parcourt 40 km.'] },
  c_compo: { t: ['Formules à connaître', 'Calculer avec un débit'], ex: ['Une pompe vide 240 L en 8 min, de façon régulière. Calculer son débit, puis le volume vidé en 20 min.', 'Débit = {volume|temps} = {240|8} = 30 L/min', 'Volume = débit × temps = 30 × 20 = 600 L', 'Le débit est de 30 L/min. En 20 min, la pompe vide 600 L.'] },
  n_ratio: { t: ['Parts et quantités', 'Calculer la part de chacun'], ex: ['Léa et Tom se partagent 40 € selon le ratio 3 : 5. Calculer la somme reçue par chacun.', 'Nombre total de parts : 3 + 5 = 8', 'Valeur d’une part : {40|8} = 5 €', 'Léa : 3 × 5 = 15 €. Tom : 5 × 5 = 25 €.', 'Vérification : 15 + 25 = 40', 'Léa reçoit 15 € et Tom reçoit 25 €.'] },
  n_pyram: {
    t: ['Formule du volume', 'Calculer le volume d’une pyramide'],
    r: ['Le volume d’une pyramide ou d’un cône est égal à :', '=> volume = {aire de la base × hauteur|3}', 'C’est {{le tiers du volume}} du prisme ou du cylindre de même base et de même hauteur.'],
    ex: ['Une pyramide a une base d’aire 12 cm² et une hauteur de 5 cm. Calculer son volume.', 'Volume = {aire de la base × hauteur|3}', 'Volume = {12 × 5|3} = {60|3} = 20', 'Le volume de la pyramide est 20 cm³.']
  },
  c_pave: { t: ['Déplacements et coordonnées', 'Trouver les coordonnées d’un point'], ex: ['Un pavé droit mesure 5 unités selon l’axe des abscisses, 3 selon l’axe des ordonnées et 2 en hauteur. L’origine est un de ses sommets. Donner les coordonnées du sommet opposé.', 'On avance de 5 selon l’axe des abscisses : l’abscisse est 5.', 'On avance de 3 selon l’axe des ordonnées : l’ordonnée est 3.', 'On monte de 2 : l’altitude est 2.', 'Le sommet opposé a pour coordonnées (5 ; 3 ; 2).'] },
  mediane: MEDIANE, b_med: MEDIANE,
  moy_pond: { t: ['Formule de la moyenne pondérée', 'Calculer une moyenne avec des effectifs'], r: [null, 'Plus une valeur a un grand effectif, plus elle {{compte dans la moyenne}}.'], ex: ['À un contrôle, 3 élèves ont 10 sur 20 et 2 élèves ont 15 sur 20. Calculer la moyenne de ces notes.', 'Effectif total : 3 + 2 = 5', 'Somme des produits : 3 × 10 + 2 × 15 = 30 + 30 = 60', 'Moyenne : {60|5} = 12', 'La moyenne de ces notes est 12 sur 20.'] },
  c_contr: { t: ['Somme des probabilités', 'Passer par l’événement contraire'], ex: ['Un sac contient 3 boules rouges et 9 boules d’autres couleurs, identiques au toucher. On tire une boule au hasard. Calculer la probabilité de l’événement « la boule n’est pas rouge ».', 'Les 12 boules ont la même chance d’être tirées.', 'P(rouge) = {3|12} = {1|4}', '« La boule n’est pas rouge » est l’événement contraire de « la boule est rouge ».', 'P(pas rouge) = 1 − {1|4} = {3|4}', 'La probabilité de ne pas tirer une boule rouge est {3|4}.'] },

  /* =============================== 3e =============================== */
  c_irred: { t: ['Simplifier en une seule fois', 'Rendre une fraction irréductible'], ex: ['Rendre la fraction {60|84} irréductible.', '60 = 2 × 2 × 3 × 5', '84 = 2 × 2 × 3 × 7', 'Les facteurs communs sont 2, 2 et 3. On divise les deux nombres par 2 × 2 × 3 = 12.', '{60|84} = {5|7}', '5 et 7 n’ont pas d’autre diviseur commun que 1 : la fraction {5|7} est irréductible.'] },
  c_pneg: {
    t: ['Calculer avec des exposants', 'Calculer une puissance d’exposant négatif'],
    d: ['Pour un nombre _a différent de 0 et un entier positif _n, _a^{−_n} est {{l’inverse de _a^{_n}}} : _a^{−_n} = {1|_a^{_n}}.', null],
    r: ['10^{−_n} s’écrit 0,00…01, avec {{_n chiffres après la virgule}}.', 'Pour un nombre _a différent de 0 et deux entiers _n et _m : _a^{_n} × _a^{_m} = _a^{_n + _m}. On {{ajoute les exposants}}.', '{_a^{_n}|_a^{_m}} = _a^{_n − _m}. On {{soustrait les exposants}}.', 'Pour un nombre _a différent de 0 : _a^{0} = {{1}}'],
    ex: ['Calculer 4^{−2}, puis écrire 0,000 6 en écriture scientifique.', '4^{−2} est l’inverse de 4^{2} : 4^{−2} = {1|4^{2}} = {1|16}', 'Dans 0,000 6, on déplace la virgule de 4 rangs pour obtenir 6.', '0,000 6 = 6 × 10^{−4}']
  },
  coef_mult: { t: ['Coefficient d’une hausse ou d’une baisse', 'Calculer une valeur après une évolution'], ex: ['Un prix de 60 € augmente de 15 %. Calculer le nouveau prix.', 'Coefficient multiplicateur : 1 + {15|100} = 1,15', '60 × 1,15 = 69', 'Le nouveau prix est 69 €.'] },
  evolution: { t: ['Formule du taux d’évolution', 'Calculer un taux d’évolution'], ex: ['Un prix passe de 40 € à 50 €. Calculer le taux d’évolution.', 'Taux d’évolution = {valeur d’arrivée − valeur de départ|valeur de départ}', '{50 − 40|40} = {10|40} = 0,25', 'Le taux est positif : le prix a augmenté de 25 %.'] },
  n_dbl: { t: ['Formules de développement', 'Développer un produit de deux sommes'], r: ['Pour tous les nombres : (_a + _b)(_c + _d) = {{_a_c + _a_d + _b_c + _b_d}}', null, null], ex: ['Développer et réduire (_x + 3)(_x + 5).', '(_x + 3)(_x + 5) = _x × _x + _x × 5 + 3 × _x + 3 × 5', '(_x + 3)(_x + 5) = _x^{2} + 5_x + 3_x + 15', '(_x + 3)(_x + 5) = _x^{2} + 8_x + 15'] },
  c_ident: { t: ['Formules de factorisation', 'Factoriser une expression'], r: ['Pour tous les nombres _a et _b : _a^{2} − _b^{2} = {{(_a + _b)(_a − _b)}}', '_k × _a + _k × _b = {{_k × (_a + _b)}}, où _k est le facteur commun.'], ex: ['Factoriser _x^{2} − 49, puis calculer 52 × 48.', '_x^{2} − 49 = _x^{2} − 7^{2} : c’est une différence de deux carrés.', '_x^{2} − 49 = (_x + 7)(_x − 7)', '52 × 48 = (50 + 2)(50 − 2) = 50^{2} − 2^{2}', '52 × 48 = 2 500 − 4 = 2 496'] },
  n_nul: {
    t: ['Produit nul et équation _x^{2} = _a', 'Résoudre en annulant chaque facteur'],
    r: ['Si un produit de facteurs est nul, alors {{au moins un facteur}} est nul.', 'On résout donc {{une équation par facteur}}.', `Si _a est strictement positif, l’équation _x^{2} = _a a deux solutions {{opposées}} : ${rac('_a')} et −${rac('_a')}.`, 'Si _a = 0, la seule solution est 0. Si _a est négatif, l’équation {{n’a pas de solution}}.'],
    ex: ['Résoudre (_x − 4)(_x + 2) = 0.', 'Un produit est nul quand au moins un de ses facteurs est nul.', '_x − 4 = 0 ou _x + 2 = 0', '_x = 4 ou _x = −2', 'L’équation a deux solutions : −2 et 4.']
  },
  n_fonction: { t: ['Trois façons de donner une fonction', 'Calculer et noter une image'] },
  b_fgraph: { t: ['Lire sur les axes', 'Lire une image ou un antécédent'], ex: ['La courbe d’une fonction _f passe par les points (1 ; 4) et (3 ; 7). Lire l’image de 3, puis un antécédent de 4.', 'Image de 3 : on part de 3 sur l’axe des abscisses et on rejoint la courbe au point (3 ; 7).', 'On lit 7 sur l’axe des ordonnées : l’image de 3 est 7.', 'Antécédent de 4 : on part de 4 sur l’axe des ordonnées et on rejoint la courbe au point (1 ; 4).', 'On lit 1 sur l’axe des abscisses : 1 est un antécédent de 4.'] },
  fonctions: { t: ['Calcul avec une formule', 'Calculer une image ou un antécédent'], ex: ['La fonction _f est définie par _f(_x) = 3_x − 2. Calculer l’image de 4, puis l’antécédent de 7.', 'Image de 4 : _f(4) = 3 × 4 − 2 = 10', 'L’image de 4 est 10.', 'Antécédent de 7 : on résout 3_x − 2 = 7, donc 3_x = 9 et _x = 3.', 'L’antécédent de 7 est 3.'] },
  n_lin: { t: ['Droite et proportionnalité', 'Trouver la formule d’une fonction linéaire'], r: [null, null, 'Si _x est différent de 0, le coefficient est égal à {_f(_x)|_x} : c’est {{l’image divisée}} par le nombre.'], ex: ['_f est une fonction linéaire et _f(4) = 12. Calculer _f(7).', '_f est linéaire, donc _f(_x) = _a_x.', 'Coefficient : _a = {12|4} = 3', 'Donc _f(_x) = 3_x.', '_f(7) = 3 × 7 = 21'] },
  affine_coef: { t: ['Droite d’une fonction affine', 'Trouver le coefficient directeur'], ex: ['Une droite passe par les points A(1 ; 3) et B(4 ; 9). Calculer son coefficient directeur _a, puis son ordonnée à l’origine _b.', '_a = {9 − 3|4 − 1} = {6|3} = 2', 'La droite passe par A(1 ; 3) : 3 = 2 × 1 + _b, donc _b = 1.', 'Le coefficient directeur est 2 et l’ordonnée à l’origine est 1. La fonction est _f(_x) = 2_x + 1.'] },
  thales_pap: {
    t: ['Théorème de Thalès, configuration papillon', 'Calculer une longueur dans le papillon'],
    r: ['*Théorème de Thalès* : soient deux droites (BM) et (CN) {{sécantes en A}}.', 'Si les droites (MN) et (BC) sont {{parallèles}}, alors :', '=> {AM|AB} = {AN|AC} = {MN|BC}', 'L’égalité s’écrit {{de la même façon}} que pour deux triangles emboîtés.'],
    me: ['Écrire les hypothèses : (BM) et (CN) se coupent en A, et (MN) est parallèle à (BC).', 'Citer le théorème de Thalès et écrire l’égalité, avec le triangle AMN au numérateur.', 'Remplacer les longueurs connues, puis garder les deux quotients utiles.', 'Calculer avec un produit en croix, puis conclure avec l’unité.'],
    ex: ['Les droites (BM) et (CN) se coupent en A. Les droites (MN) et (BC) sont parallèles. On donne AM = 6 cm, AB = 9 cm et MN = 4 cm. Calculer BC.', 'Les droites (BM) et (CN) sont sécantes en A, et les droites (MN) et (BC) sont parallèles.', 'D’après le théorème de Thalès : {AM|AB} = {AN|AC} = {MN|BC}', 'On remplace par les longueurs connues : {6|9} = {4|BC}', 'Avec un produit en croix : 6 × BC = 4 × 9', 'BC = {4 × 9|6} = 6', 'Le côté [BC] mesure 6 cm.'], fr: F.pap, fx: F.papEx
  },
  c_threc: {
    td: 'Réciproque d’un théorème', t: ['Réciproque du théorème de Thalès', 'Démontrer que deux droites sont parallèles'],
    r: ['*Réciproque du théorème de Thalès* : soient deux droites (BM) et (CN) sécantes en A.', 'Si les points A, M, B et les points A, N, C sont alignés {{dans le même ordre}}, et si {AM|AB} = {AN|AC}, alors les droites (MN) et (BC) sont {{parallèles}}.', 'Si ces deux quotients sont différents, alors les droites (MN) et (BC) {{ne sont pas parallèles}}.'],
    me: ['Vérifier que les points sont alignés dans le même ordre.', 'Calculer séparément les deux quotients.', 'Les comparer.', 'S’ils sont égaux, citer la réciproque du théorème de Thalès et conclure.'],
    ex: ['ABC est un triangle. Le point M est sur [AB] et le point N est sur [AC]. On donne AM = 4 cm, AB = 6 cm, AN = 6 cm et AC = 9 cm. Les droites (MN) et (BC) sont-elles parallèles ?', 'Les points A, M, B et les points A, N, C sont alignés dans le même ordre.', '{AM|AB} = {4|6} = {2|3}', '{AN|AC} = {6|9} = {2|3}', 'Les deux quotients sont égaux : {AM|AB} = {AN|AC}', 'D’après la réciproque du théorème de Thalès, les droites (MN) et (BC) sont parallèles.'], fr: F.recip, fx: F.recipEx
  },
  trigo: {
    t: ['Cosinus, sinus et tangente', 'Calculer un côté avec le cosinus'],
    r: ['Dans un triangle rectangle, pour un angle aigu :', 'Le *cosinus* est le quotient {{côté adjacent sur hypoténuse}}.', '=> cos(angle) = {côté adjacent|hypoténuse}', 'Le *sinus* est le quotient {{côté opposé sur hypoténuse}}.', '=> sin(angle) = {côté opposé|hypoténuse}', 'La *tangente* est le quotient {{côté opposé sur côté adjacent}}.', '=> tan(angle) = {côté opposé|côté adjacent}', 'Ces trois nombres ne dépendent que {{de la mesure de l’angle}}.'],
    me: ['Écrire que le triangle est rectangle.', 'Nommer, par rapport à l’angle, le côté connu et le côté cherché.', 'Choisir la formule qui contient ces deux côtés.', 'Remplacer, calculer, puis conclure avec l’unité.'],
    ex: ['ABC est un triangle rectangle en B. On donne AC = 10 cm, et l’angle en C mesure 60°. Calculer BC, avec cos(60°) = 0,5.', 'Le triangle ABC est rectangle en B.', 'Par rapport à l’angle en C, [BC] est le côté adjacent et [AC] est l’hypoténuse.', 'cos(60°) = {BC|AC}, donc 0,5 = {BC|10}', 'BC = 10 × 0,5 = 5', 'Le côté [BC] mesure 5 cm.'], fr: F.trigo, fx: F.trigoEx
  },
  trigo_long: {
    t: ['Formules pour calculer un côté', 'Choisir la bonne formule'],
    r: ['Dans un triangle rectangle, pour un angle aigu :', 'côté opposé = hypoténuse × {{sinus}} de l’angle', 'côté adjacent = hypoténuse × {{cosinus}} de l’angle', 'côté opposé = côté adjacent × {{tangente}} de l’angle', 'Pour calculer l’hypoténuse, on {{divise}} le côté opposé par le sinus, ou le côté adjacent par le cosinus.'],
    ex: ['ABC est un triangle rectangle en B. On donne AC = 8 cm, et l’angle en C mesure 35°. Calculer AB au dixième, avec sin(35°) ≈ 0,57.', 'Le triangle ABC est rectangle en B.', 'Par rapport à l’angle en C, [AB] est le côté opposé et [AC] est l’hypoténuse : on utilise le sinus.', 'sin(35°) = {AB|AC}, donc AB = AC × sin(35°)', 'AB ≈ 8 × 0,57, soit AB ≈ 4,6', 'Le côté [AB] mesure environ 4,6 cm. Il est bien plus court que l’hypoténuse.'], fr: F.trigo, fx: F.longEx
  },
  trigo_angle: {
    t: ['Propriétés des angles aigus', 'Calculer la mesure d’un angle'],
    r: ['Si C est un angle aigu et si cos(C) = 0,5, alors l’angle C mesure arccos(0,5) = {{60°}}.', null, null],
    ex: ['ABC est un triangle rectangle en B, avec AB = 3 cm et BC = 4 cm. Calculer la mesure de l’angle en C, arrondie au degré.', 'Le triangle ABC est rectangle en B.', 'Par rapport à l’angle en C, [AB] est le côté opposé et [BC] est le côté adjacent : on utilise la tangente.', 'tan(C) = {AB|BC} = {3|4} = 0,75', 'L’angle en C mesure arctan(0,75), soit environ 37°.'], fr: F.trigo, fx: F.angleEx
  },
  c_sembl: {
    t: ['Angles et côtés des triangles semblables', 'Calculer un côté avec des triangles semblables'],
    r: ['Si deux triangles ont {{deux angles égaux}} deux à deux, alors ils sont semblables.', 'Si deux triangles sont semblables, alors les longueurs de leurs côtés sont {{proportionnelles}}. La réciproque est vraie.', 'Si les longueurs sont multipliées par _k, alors l’aire est multipliée par {{_k^{2}}}.'],
    me: ['Justifier que les triangles sont semblables, par exemple avec deux angles égaux.', null, null],
    ex: ['Les triangles ABC et DEF sont semblables. Les sommets A, B, C correspondent à D, E, F. On donne AB = 4 cm, DE = 10 cm et BC = 6 cm. Calculer EF.', 'Les triangles sont semblables : les longueurs des côtés sont proportionnelles.', '[DE] correspond à [AB]. Coefficient d’agrandissement : {10|4} = 2,5', '[EF] correspond à [BC] : EF = 6 × 2,5 = 15', 'Le côté [EF] mesure 15 cm.'], fr: F.semblables, fx: F.semblablesEx
  },
  c_homo: {
    t: ['Ce qui change et ce qui est conservé', 'Construire l’image d’un point par une homothétie'],
    ex: ['On considère l’homothétie de centre O et de rapport −3. Le point M′ est l’image du point M, et OM = 2 cm. Placer M′.', 'M′ est sur la droite (OM).', 'Le rapport −3 est négatif : M′ est de l’autre côté de O.', 'OM′ = 3 × OM = 3 × 2 = 6', 'On place M′ à 6 cm de O, de l’autre côté de M.'], fx: F.homoEx
  },
  c_boule: {
    t: ['Formules et sections', 'Calculer le volume d’une boule et le rayon d’une section'],
    ex: ['Une boule de centre O a pour rayon 6 cm. Calculer son volume, arrondi à l’unité. Un plan la coupe à 3,6 cm de O, en un disque de centre H et de rayon [HM]. Calculer HM.', 'Volume = {4|3} × π × 6^{3}, soit environ 905 cm³', 'OM est un rayon de la boule : OM = 6 cm. Le triangle OHM est rectangle en H.', 'D’après le théorème de Pythagore : OM^{2} = OH^{2} + HM^{2}', 'HM^{2} = 6^{2} − 3,6^{2} = 36 − 12,96 = 23,04', `HM = ${rac('23,04')} = 4,8`, 'Le volume est environ 905 cm³ et le rayon de la section est 4,8 cm.']
  },
  l_sections: { t: ['Forme des sections', 'Décrire une section'], ex: ['Un cylindre a pour rayon 4 cm et pour hauteur 10 cm. Décrire sa section par un plan qui contient son axe, puis calculer l’aire de cette section.', 'Le plan contient l’axe du cylindre : la section est un rectangle.', 'Sa largeur est un diamètre de la base : 2 × 4 = 8 cm. Sa hauteur est 10 cm.', 'Aire : 8 × 10 = 80', 'La section est un rectangle de 8 cm sur 10 cm, d’aire 80 cm².'] },
  c_sphere: { t: ['Latitude, longitude et distance', 'Calculer une distance le long d’un méridien'], me: ['Calculer l’angle entre les deux villes : soustraire les latitudes si elles sont dans le même hémisphère, les ajouter sinon.', 'Écrire la fraction du tour complet : {angle|360}.', 'Multiplier cette fraction par la longueur du tour de la Terre.'], ex: ['Deux villes sont sur le même méridien, aux latitudes 45° Nord et 9° Nord. Le tour de la Terre mesure environ 40 000 km. Calculer la distance entre ces villes, le long du méridien.', 'Les deux villes sont dans l’hémisphère Nord. Angle : 45 − 9 = 36°', 'Fraction du tour : {36|360} = 0,1', '0,1 × 40 000 = 4 000', 'Les deux villes sont séparées d’environ 4 000 km.'] },
  l_classes: { t: ['Lire une classe et choisir un graphique', 'Regrouper des valeurs en classes'] },
  l_fluct: { t: ['Fréquence et probabilité', 'Estimer une probabilité avec une fréquence'], ex: ['On obtient 21 fois « pile » en 50 lancers d’une pièce équilibrée, puis 2 510 fois « pile » en 5 000 lancers. Comparer les deux fréquences à la probabilité 0,5.', 'Pour 50 lancers : {21|50} = 0,42', 'Pour 5 000 lancers : {2 510|5 000} = 0,502', 'Avec le plus grand échantillon, la fréquence est plus proche de la probabilité 0,5.'] },
  n_deux: { t: ['Calculer avec tous les résultats', 'Compter les résultats de deux épreuves'], ex: ['On lance deux fois une pièce équilibrée. Calculer la probabilité d’obtenir deux fois « pile ».', 'La pièce est équilibrée : tous les résultats ont la même chance.', 'Résultats possibles : PP, PF, FP et FF, soit 4 résultats.', 'Résultat favorable : PP, soit 1 résultat.', 'La probabilité d’obtenir deux fois « pile » est {1|4}.'] },

  /* =============================== 2de bac pro =============================== */
  tva: { t: ['Formules de la TVA', 'Calculer un prix TTC'], ex: ['Un article coûte 50 € HT. La TVA est de 20 %. Calculer le prix TTC.', 'Montant de la TVA : {20|100} × 50 = 10 €', 'Prix TTC : 50 + 10 = 60 €', 'Vérification avec le coefficient : 50 × 1,2 = 60', 'Le client paie 60 €.'] },
  l_prix: { t: ['Formules commerciales', 'Calculer un net à payer'], ex: ['Le montant brut d’une commande est 200 €. La remise est de 10 % et la TVA est de 20 %. Calculer le net à payer TTC.', 'Remise : 200 × 0,1 = 20 €', 'Net HT : 200 − 20 = 180 €', 'TVA : 180 × 0,2 = 36 €', 'Net à payer TTC : 180 + 36 = 216 €', 'Le client paie 216 €.'] },
  l_intsimp: { t: ['Formules des intérêts simples', 'Calculer des intérêts et une valeur acquise'], ex: ['1 200 € sont placés pendant 5 mois à 3 % par an, à intérêts simples. Calculer les intérêts et la valeur acquise.', 'La durée, en années, est {5|12}.', 'Intérêts = 1 200 × 0,03 × {5|12} = 36 × {5|12} = 15 €', 'Valeur acquise = 1 200 + 15 = 1 215 €', 'Le placement rapporte 15 € et on dispose de 1 215 €.'] },
  l_ineq: { t: ['Opérations permises', 'Résoudre une inéquation'], r: [null, 'Si l’on multiplie ou divise les deux membres par un nombre strictement positif, le sens de l’inégalité {{ne change pas}}.', 'Si l’on multiplie ou divise les deux membres par un nombre strictement négatif, le sens de l’inégalité {{change}}.', null], ex: ['Résoudre 3_x + 4 ≤ 19.', 'On soustrait 4 aux deux membres : 3_x ≤ 15', 'On divise par 3, qui est strictement positif : le sens ne change pas.', '_x ≤ {15|3}, donc _x ≤ 5', 'Les solutions sont les nombres de l’intervalle ]−∞ ; 5].'] },
  l_syst: { t: ['Droites et nombre de solutions', 'Résoudre un système par le calcul'], r: ['Deux droites non verticales sont parallèles quand elles ont {{le même coefficient directeur}}.', null, null, null], ex: ['Résoudre le système formé des équations _y = 3_x + 1 et _y = _x + 7.', 'Les deux expressions de _y sont égales : 3_x + 1 = _x + 7', '3_x − _x = 7 − 1, donc 2_x = 6 et _x = 3', 'On remplace _x par 3 : _y = 3 × 3 + 1 = 10', 'Vérification dans la seconde équation : 3 + 7 = 10', 'La solution du système est le couple (3 ; 10).'] },
  l_varia: {
    t: ['Lire un tableau de variations', 'Passer de la courbe au tableau'],
    ex: ['La fonction _f est définie sur [−2 ; 4]. Sa courbe monte du point (−2 ; 1) au point (1 ; 5), puis descend jusqu’au point (4 ; 0). Décrire les variations de _f.', '_f est croissante sur [−2 ; 1].', '_f est décroissante sur [1 ; 4].', 'Le maximum de _f est 5. Il est atteint pour _x = 1.', 'Le minimum de _f est 0. Il est atteint pour _x = 4.']
  },
  l_resg: { t: ['Lire des solutions sur une courbe', 'Résoudre graphiquement une équation'], ex: ['La droite d’équation _y = 2 coupe la courbe de _f aux points (−1 ; 2) et (3 ; 2) seulement. Entre ces points, la courbe est au-dessous de la droite. Ailleurs, elle est au-dessus. Résoudre _f(_x) = 2, puis _f(_x) &lt; 2.', 'Les solutions de _f(_x) = 2 sont les abscisses des points communs : −1 et 3.', '_f(_x) &lt; 2 quand la courbe est au-dessous de la droite : entre −1 et 3.', 'Les solutions de _f(_x) &lt; 2 sont les nombres de l’intervalle ]−1 ; 3[.'] },
  fct_sens: { t: ['Cas d’une fonction affine', 'Trouver le sens de variation'], r: ['La fonction affine _f(_x) = _a_x + _b est croissante si le coefficient directeur _a {{est strictement positif}}.', 'Elle est décroissante si _a {{est strictement négatif}}, et constante si _a = 0.', 'Quand on multiplie une fonction par un nombre strictement positif, son sens de variation {{ne change pas}}. Par un nombre strictement négatif, il {{est inversé}}.'], ex: ['Donner le sens de variation de la fonction affine _f(_x) = 5 − 3_x.', '_f(_x) = −3_x + 5 : le coefficient directeur est −3.', '−3 est strictement négatif.', 'Donc la fonction _f est décroissante.'] },
  l_carre: { t: ['Propriétés de la fonction carré', 'Calculer l’image d’un nombre négatif'], r: [null, null, 'La courbe de _x^{2} + _k est celle de _x^{2} {{déplacée verticalement}} de _k.', 'La courbe de _k_x^{2} est tournée vers le haut si {{_k est strictement positif}}, vers le bas si _k est strictement négatif.'], ex: ['La fonction _f est définie par _f(_x) = 2_x^{2} − 5. Calculer l’image de −3.', '_f(−3) = 2 × (−3)^{2} − 5', '(−3)^{2} = 9, donc _f(−3) = 2 × 9 − 5', '_f(−3) = 18 − 5 = 13', 'L’image de −3 par _f est 13.'] },
  l_quart: { t: ['Mesurer la dispersion', 'Déterminer les quartiles'], me: [null, 'Calculer le quart et les trois quarts du nombre de valeurs. Si le résultat n’est pas entier, prendre l’entier juste au-dessus. On obtient les positions de Q<sub>1</sub> et de Q<sub>3</sub>.', null] },
  l_ecart: { t: ['Interpréter les indicateurs', 'Comparer deux séries'], ex: ['Deux machines fabriquent des tiges. Machine A : moyenne 50 mm, écart type 0,2 mm. Machine B : moyenne 50 mm, écart type 1,5 mm. Comparer les deux machines.', 'Les deux moyennes sont égales à 50 mm.', '0,2 &lt; 1,5 : l’écart type de la machine A est le plus petit.', 'La machine A fabrique des tiges de longueur plus régulière.'] },
  py_var: { t: ['Règles d’écriture', 'Suivre un programme ligne par ligne'] },
  py_si: { t: ['Écrire une condition', 'Suivre une instruction « if »'] },
  l_python: { t: ['Règles d’écriture', 'Suivre une boucle'] },

  /* =============================== 1re bac pro =============================== */
  poly_image: { t: ['Ordre des calculs et forme de la courbe', 'Calculer une image'], r: [null, null, 'La parabole est tournée vers le haut si _a {{est strictement positif}}, vers le bas si _a est strictement négatif.'], ex: ['La fonction _f est définie par _f(_x) = 2_x^{2} − _x + 1. Calculer _f(3).', '_f(3) = 2 × 3^{2} − 3 + 1', '_f(3) = 2 × 9 − 3 + 1', '_f(3) = 18 − 3 + 1 = 16', 'L’image de 3 par _f est 16.'] },
  l_racines: {
    t: ['Nombre de racines et signe', 'Factoriser et donner le signe'],
    d: ['Une *fonction polynôme de degré 2* s’écrit {{_f(_x) = _a_x^{2} + _b_x + _c}}, avec _a différent de 0.', null, 'Quand il y a deux racines _x<sub>1</sub> et _x<sub>2</sub>, la *forme factorisée* est l’écriture {{sous la forme d’un produit}} : _a(_x − _x<sub>1</sub>)(_x − _x<sub>2</sub>).'],
    r: [null, 'La parabole est tournée vers le haut si {{_a est strictement positif}}, vers le bas si _a est strictement négatif.', 'Si le polynôme a deux racines, il est {{du signe de _a}} à l’extérieur des racines, et du signe contraire entre les racines.', 'S’il a deux racines, leur produit est égal à {_c|_a} : cela permet de trouver {{la seconde racine}}.', 'La parabole a un axe de symétrie vertical, qui passe par son sommet. S’il y a deux racines, cet axe passe {{au milieu des deux racines}}.'],
    me: [null, 'Écrire la forme factorisée avec le coefficient _a.', 'En déduire le signe : du signe de _a à l’extérieur des racines.'],
    ex: ['La fonction _f est définie par _f(_x) = 2_x^{2} − 8_x + 6. Vérifier que 1 et 3 sont ses racines, puis donner sa forme factorisée et son signe.', '_f(1) = 2 − 8 + 6 = 0 et _f(3) = 18 − 24 + 6 = 0 : 1 et 3 sont les racines.', '_f(_x) = 2(_x − 1)(_x − 3)', '_a = 2 est positif : _f(_x) est positif à l’extérieur des racines.', '_f(_x) est négatif entre 1 et 3, positif avant 1 et après 3, et nul en 1 et en 3.']
  },
  l_fg: { t: ['Lire des solutions avec deux courbes', 'Comparer deux fonctions sur un graphique'], ex: ['Les courbes de _f et de _g se coupent aux points (−1 ; 1) et (2 ; 4) seulement. Entre ces points, la courbe de _f est au-dessous de celle de _g. Ailleurs, elle est au-dessus. Résoudre _f(_x) = _g(_x), puis _f(_x) ≤ _g(_x).', 'Les solutions de _f(_x) = _g(_x) sont les abscisses des points d’intersection : −1 et 2.', 'La courbe de _f est au-dessous de celle de _g entre −1 et 2.', 'Les solutions de _f(_x) ≤ _g(_x) sont les nombres de l’intervalle [−1 ; 2].'] },
  n_tangente: { t: ['Signe du nombre dérivé', 'Lire un nombre dérivé sur un graphique'], ex: ['La tangente à la courbe de _f au point d’abscisse 1 passe par A(1 ; 3) et B(3 ; 7). Déterminer _f′(1).', '_f′(1) est le coefficient directeur de cette tangente.', 'Écart vertical : 7 − 3 = 4. Écart horizontal : 3 − 1 = 2.', '_f′(1) = {4|2} = 2', 'Le nombre dérivé de _f en 1 est 2 : la tangente monte.'] },
  l_eqtan: {
    t: ['Coefficients de la tangente', 'Écrire l’équation d’une tangente'],
    d: ['La *tangente* à la courbe de _f au point A d’abscisse _a est la droite qui passe par A et dont le coefficient directeur est {{le nombre dérivé _f′(_a)}}.', 'L’*équation réduite* d’une droite non verticale est {{_y = _m_x + _p}} : _m est le coefficient directeur et _p est l’ordonnée à l’origine.'],
    r: ['La tangente à la courbe de _f au point d’abscisse _a a pour coefficient directeur {{_f′(_a)}}. Son équation est :', '=> _y = _f′(_a)(_x − _a) + _f(_a)', 'On peut aussi calculer l’ordonnée à l’origine avec {{le point de contact}} :', '=> _p = _f(_a) − _f′(_a) × _a', 'Si _f′(_a) = 0, la tangente est {{horizontale}} : _y = _f(_a).'],
    me: ['Calculer _f(_a), l’ordonnée du point de contact.', 'Calculer _f′(_a), le coefficient directeur.', 'Calculer _p, puis écrire l’équation.'],
    ex: ['La fonction _f est définie par _f(_x) = _x^{2} + 3. Écrire l’équation de la tangente à sa courbe au point d’abscisse 2.', 'Ordonnée du point de contact : _f(2) = 4 + 3 = 7', 'Coefficient directeur : _f′(_x) = 2_x, donc _f′(2) = 4', 'Ordonnée à l’origine : _p = 7 − 4 × 2 = −1', 'La tangente a pour équation _y = 4_x − 1.']
  },
  derivee2: { t: ['Règles de dérivation', 'Dériver un polynôme de degré 2'], ex: ['La fonction _f est définie par _f(_x) = 3_x^{2} − 5_x + 1. Calculer _f′(_x).', 'La dérivée de 3_x^{2} est 3 × 2_x = 6_x.', 'La dérivée de −5_x est −5. Celle de la constante 1 est 0.', '_f′(_x) = 6_x − 5'] },
  l_signe: { t: ['Signe de la dérivée et sens de variation', 'Étudier les variations avec la dérivée'], ex: ['La fonction _f est définie par _f(_x) = _x^{2} − 6_x + 4. Étudier ses variations.', '_f′(_x) = 2_x − 6', '2_x − 6 = 0 donne _x = 3.', '_f′(_x) est négatif avant 3 et positif après 3.', '_f est décroissante sur ]−∞ ; 3] et croissante sur [3 ; +∞[.', 'Le minimum de _f est _f(3) = 9 − 18 + 4 = −5.'] },
  extremum: { t: ['Dérivée et extremum', 'Trouver un extremum'], r: [null, null, 'Pour _f(_x) = _a_x^{2} + _b_x + _c, c’est un minimum si {{_a est positif}} et un maximum si {{_a est négatif}}.'], ex: ['La fonction _f est définie par _f(_x) = _x^{2} − 6_x + 2. Trouver son extremum.', '_f′(_x) = 2_x − 6', '_f′(_x) = 0 pour _x = 3', '_f′(_x) est négatif avant 3 et positif après 3 : _f décroît, puis croît.', '_f(3) = 9 − 18 + 2 = −7', 'La fonction _f a un minimum égal à −7, atteint en 3.'] },
  l_inverse: { t: ['Variations et dérivée', 'Dériver avec la fonction inverse'], ex: ['La fonction _f est définie pour _x &gt; 0 par _f(_x) = 4_x + {9|_x}. Calculer _f′(3).', 'La dérivée de 4_x est 4. Celle de {9|_x} est −{9|_x^{2}}.', '_f′(_x) = 4 − {9|_x^{2}}', '_f′(3) = 4 − {9|9} = 4 − 1 = 3', '_f′(3) est positif : la tangente au point d’abscisse 3 monte.'] },
  evol_succ: { t: ['Coefficient global et taux global', 'Calculer un taux global'], ex: ['Un prix augmente de 20 %, puis baisse de 10 %. Calculer le taux global.', 'Coefficients : 1 + 0,2 = 1,2 et 1 − 0,1 = 0,9', 'Coefficient global : 1,2 × 0,9 = 1,08', 'Taux global : 1,08 − 1 = 0,08', 'Au total, le prix a augmenté de 8 %.'] },
  l_couts: { t: ['Résultat et seuil de rentabilité', 'Trouver un seuil de rentabilité'], ex: ['Un atelier a 300 € de coûts fixes. Chaque objet coûte 5 € à fabriquer et se vend 11 €. Trouver le seuil de rentabilité.', 'Pour _q objets, le coût total est 5_q + 300 et la recette est 11_q.', 'Au seuil, la recette est égale au coût : 11_q = 5_q + 300', '6_q = 300, donc _q = {300|6} = 50', 'Le seuil est de 50 objets. À partir de 51 objets, l’atelier fait un bénéfice.'] },
  point_moyen: { t: ['Coordonnées du point moyen', 'Calculer les coordonnées de G'], ex: ['On a relevé _x : 1 ; 2 ; 3 et _y : 4 ; 6 ; 11. Déterminer les coordonnées du point moyen G.', 'Moyenne des _x : {1 + 2 + 3|3} = {6|3} = 2', 'Moyenne des _y : {4 + 6 + 11|3} = {21|3} = 7', 'Le point moyen est G(2 ; 7).'] },
  ajustement: { t: ['Droite et qualité de l’ajustement', 'Estimer une valeur avec la droite'], ex: ['La droite d’ajustement d’un nuage a pour équation _y = 3_x + 10. Estimer _y pour _x = 20.', 'On remplace _x par 20 : _y = 3 × 20 + 10', '_y = 60 + 10 = 70', 'Pour _x = 20, on estime que _y est proche de 70.'] },
  tab_ajust: { t: ['Fonctions du tableur', 'Trouver la droite avec le tableur'], ex: ['Le tableur affiche PENTE = 2,5 ; ORDONNEE.ORIGINE = 12 ; R^{2} = 0,99. Estimer _y pour _x = 20.', 'L’équation de la droite est _y = 2,5_x + 12.', 'R^{2} est proche de 1 : l’ajustement est fiable.', '2,5 × 20 + 12 = 62', 'Pour _x = 20, on estime que _y est proche de 62.'] },
  l_cercle: { t: ['Propriétés du cosinus et du sinus', 'Convertir un angle et lire son cosinus'], ex: ['Convertir 60° en radians, puis donner son cosinus et son sinus.', '180° correspondent à π radians, donc 60° correspondent à {60|180} × π = {π|3}.', 'Le point M associé à {π|3} a pour abscisse 0,5 : cos({π|3}) = 0,5', 'Il a pour ordonnée environ 0,87 : sin({π|3}) ≈ 0,87', 'Vérification : 0,5^{2} + 0,87^{2} ≈ 1'] },
  l_angass: { t: ['Formules des angles associés', 'Trouver une valeur exacte'], ex: ['Donner la valeur exacte de cos({5π|6}).', '{5π|6} = π − {π|6} : les angles {5π|6} et {π|6} sont supplémentaires.', 'Donc cos({5π|6}) = cos(π − {π|6}) = −cos({π|6})', 'On sait que cos({π|6}) = {√3|2}.', 'cos({5π|6}) = −{√3|2}'] },
  vecteurs: { t: ['Coordonnées d’un vecteur', 'Calculer les coordonnées d’un vecteur'], ex: [`Dans un repère, on donne A(1 ; 2) et B(4 ; 6). Calculer les coordonnées du vecteur ${vec('AB')}.`, 'Arrivée − départ, pour les abscisses : 4 − 1 = 3', 'Arrivée − départ, pour les ordonnées : 6 − 2 = 4', `Le vecteur ${vec('AB')} a pour coordonnées (3 ; 4).`] },
  l_colin: {
    t: ['Colinéarité et relation de Chasles', 'Vérifier que deux vecteurs sont colinéaires'],
    r: ['Deux vecteurs non nuls sont colinéaires quand ils ont {{la même direction}}. Leurs coordonnées sont alors proportionnelles.', null, `*Relation de Chasles* : pour tous les points A, B et C, ${vec('AB')} + ${vec('BC')} = {{${vec('AC')}}}.`, `Si les vecteurs ${vec('AB')} et ${vec('AC')} {{sont colinéaires}}, alors les points A, B et C sont alignés.`],
    me: ['Écrire les coordonnées des vecteurs.', 'Chercher un nombre _k qui multiplie les deux coordonnées.', null],
    ex: [`Dans un repère, le vecteur ${vec('_u')} a pour coordonnées (2 ; −3) et le vecteur ${vec('_v')} a pour coordonnées (−6 ; 9). Ces vecteurs sont-ils colinéaires ?`, 'Abscisses : {−6|2} = −3', 'Ordonnées : {9|−3} = −3', `Le même nombre convient : ${vec('_v')} = −3 × ${vec('_u')}`, 'Les vecteurs sont colinéaires. Le nombre −3 est négatif : ils sont de sens contraires.']
  },
  py_fonc: { t: ['Écrire une fonction', 'Calculer la valeur renvoyée'] },
  l_listes: { t: ['Instructions sur les listes', 'Suivre une boucle « while »'] },

  /* =============================== Tle bac pro =============================== */
  n_suite: { t: ['Rang, terme et représentation', 'Lire un rang et un terme'] },
  geo_reco: { t: ['Différences et quotients', 'Reconnaître la nature d’une suite'], r: ['Suite arithmétique : pour tout rang _n, u~n<sub> + 1</sub> = {{u~n + _r}}. Les différences sont égales.', null, null], ex: ['La suite commence par 3 ; 6 ; 12 ; 24. Semble-t-elle arithmétique ou géométrique ?', 'Différences : 6 − 3 = 3 et 12 − 6 = 6. Elles sont différentes : la suite n’est pas arithmétique.', 'Quotients : {6|3} = 2 ; {12|6} = 2 ; {24|12} = 2. Ils sont égaux.', 'La suite semble géométrique, de raison 2.'] },
  geo_suiv: { t: ['Relation entre deux termes', 'Calculer la raison et le terme suivant'], r: [null, null, 'Avec des termes strictement positifs, la suite est croissante si {{_q est supérieur à 1}} et décroissante si _q est compris entre 0 et 1.'], ex: ['Une suite géométrique commence par 5 ; 15 ; 45. Calculer le terme suivant.', 'Raison : {15|5} = 3', 'Vérification : {45|15} = 3', '45 × 3 = 135', 'Le terme suivant est 135.'] },
  geo_terme: { t: ['Formule du terme de rang _n', 'Calculer un terme avec la formule'], r: ['Pour une suite géométrique de premier terme u~1 et de raison _q : u~n = {{u~1 × _q^{_n − 1}}}', null, null], ex: ['Une suite géométrique a pour premier terme u~1 = 5 et pour raison _q = 2. Calculer u~4.', 'u~4 = u~1 × _q^{4 − 1}', 'u~4 = 5 × 2^{3}', 'u~4 = 5 × 8 = 40', 'Le terme de rang 4 est 40.'] },
  l_qsomme: {
    t: ['Sens de variation et formule de la somme', 'Calculer une somme de termes'],
    r: ['Avec un premier terme strictement positif, la suite est *croissante* si {{_q est supérieur à 1}}, *décroissante* si _q est compris entre 0 et 1.', null, 'Si _q est différent de 1, _S = u~1 × {1 − _q^{_n}|1 − _q}, où _n est {{le nombre de termes}}. Cette formule peut être donnée dans l’énoncé.'],
    ex: ['Une suite géométrique a pour premier terme u~1 = 5 et pour raison _q = 2. Calculer la somme _S de ses 4 premiers termes.', '_S = 5 × {1 − 2^{4}|1 − 2}', '_S = 5 × {−15|−1} = 5 × 15 = 75', 'Vérification : 5 + 10 + 20 + 40 = 75', 'La somme des 4 premiers termes est 75.']
  },
  expo: {
    t: ['Variations et règle de calcul', 'Trouver le sens de variation'],
    d: ['La *fonction exponentielle de base _q* est la fonction {{_f(_x) = _q^{_x}}}, où _q est un nombre strictement positif et différent de 1.', null],
    ex: ['Donner le sens de variation de la fonction _f(_x) = 0,7^{_x}.', 'La base est _q = 0,7.', '0,7 est compris entre 0 et 1.', 'Donc la fonction _f est décroissante.']
  },
  logdec: {
    t: ['Propriétés du logarithme', 'Résoudre une équation avec un exposant'],
    d: ['Le *logarithme décimal* d’un nombre strictement positif _a, noté log(_a), est {{l’exposant à donner}} à 10 pour obtenir _a.', 'Autrement dit, 10^{log(_a)} = _a. La fonction log n’existe que pour {{les nombres strictement positifs}}.'],
    r: [null, 'Pour des nombres _a, _b et _q strictement positifs : log(_a × _b) = {{log(_a) + log(_b)}} et log(_q^{_x}) = {{_x × log(_q)}}.', 'Si _a et _q sont strictement positifs et si _q est différent de 1, l’équation _q^{_x} = _a a pour solution _x = {log(_a)|log(_q)} : on {{divise les deux logarithmes}}.'],
    ex: ['Résoudre 2^{_x} = 10. Arrondir au centième.', 'On applique log aux deux membres : log(2^{_x}) = log(10)', '_x × log(2) = log(10)', '_x = {log(10)|log(2)}', 'La solution est environ 3,32.']
  },
  l_expineq: {
    t: ['Solution et sens de l’inégalité', 'Résoudre une inéquation avec un exposant'],
    d: [null, 'Le *logarithme décimal* d’un nombre strictement positif est {{l’exposant à donner à 10}} pour obtenir ce nombre.'],
    ex: ['Résoudre 0,8^{_x} ≤ 0,5. Arrondir au centième.', 'On applique log aux deux membres : _x × log(0,8) ≤ log(0,5)', 'log(0,8) est négatif : en divisant, l’inégalité change de sens.', '_x ≥ {log(0,5)|log(0,8)}', 'Les solutions sont les nombres supérieurs ou égaux à 3,11 environ.']
  },
  derivee3: { t: ['Règles de dérivation', 'Dériver terme par terme'], ex: ['La fonction _f est définie par _f(_x) = 2_x^{3} − _x^{2} + 4_x. Calculer _f′(_x).', 'La dérivée de 2_x^{3} est 2 × 3_x^{2} = 6_x^{2}.', 'La dérivée de −_x^{2} est −2_x. Celle de 4_x est 4.', '_f′(_x) = 6_x^{2} − 2_x + 4'] },
  l_degre3: {
    t: ['Dérivée, extremums et solutions', 'Étudier les variations'],
    d: [null, 'Une *fonction polynôme de degré 3* s’écrit {{_f(_x) = _a_x^{3} + _b_x^{2} + _c_x + _d}}, avec _a différent de 0.', null],
    r: [null, null, null, 'Dans un tableau, chaque flèche qui passe par la valeur _k donne {{une solution}} de _f(_x) = _k.'],
    ex: ['La fonction _f est définie par _f(_x) = _x^{3} − 12_x + 1. Étudier ses variations.', '_f′(_x) = 3_x^{2} − 12', '_f′(_x) = 0 pour _x^{2} = 4, donc pour _x = −2 et _x = 2.', '_f′(_x) est positif avant −2, négatif entre −2 et 2, positif après 2.', '_f est croissante, puis décroissante, puis croissante.', 'Maximum local : _f(−2) = 17. Minimum local : _f(2) = −15.']
  },
  l_modele: { t: ['Choisir un modèle', 'Estimer avec un changement de variable'], ex: ['On pose _z = _x^{2}. Le tableur donne _y = 3_z + 5, avec R^{2} = 0,98. Estimer _y pour _x = 4.', 'R^{2} est proche de 1 : le modèle convient.', '_z = 4^{2} = 16', '_y = 3 × 16 + 5 = 53', 'Pour _x = 4, on estime que _y est proche de 53.'] },
  interets: { t: ['Formules des intérêts', 'Calculer un capital avec des intérêts composés'], ex: ['500 € sont placés à 2 % par an, à intérêts composés. Calculer le capital au bout de 2 ans.', 'Coefficient multiplicateur : 1 + 0,02 = 1,02', 'Capital = 500 × 1,02^{2}', 'Capital = 500 × 1,0404 = 520,20 €', 'Au bout de 2 ans, le capital est 520,20 €.'] },
  l_taux: {
    t: ['Passer d’une période à une autre', 'Calculer un taux mensuel équivalent'],
    r: ['Si _t est le taux mensuel équivalent au taux annuel _T, alors {{(1 + _t)^{12} = 1 + _T}}.', 'Pour calculer _t, on utilise l’exposant {1|12}, qui {{annule l’exposant 12}} :', '=> 1 + _t = (1 + _T)<sup>{1|12}</sup>', 'Le taux moyen _t sur _n périodes vérifie :', '=> 1 + _t = (coefficient global)<sup>{1|_n}</sup>', 'Le coefficient global est {{le produit des coefficients}} multiplicateurs.'],
    ex: ['Un placement rapporte 6 % par an. Calculer le taux mensuel équivalent _t, arrondi à 0,01 %.', 'Sur 12 mois : (1 + _t)^{12} = 1,06', '1 + _t = 1,06<sup>{1|12}</sup> ≈ 1,00487', '_t ≈ 0,00487, soit environ 0,49 %', 'Le taux mensuel équivalent est environ 0,49 %. Le taux proportionnel serait {6|12} = 0,5 %.']
  },
  l_emprunt: { t: ['Annuités et amortissement', 'Remplir la première ligne d’un tableau'], ex: ['On emprunte 4 000 € à 5 % par an, avec un amortissement constant sur 4 ans. Calculer la première annuité, puis le capital restant dû.', 'Amortissement : {4 000|4} = 1 000 €', 'Intérêts de l’année 1 : 4 000 × 0,05 = 200 €', 'Annuité de l’année 1 : 1 000 + 200 = 1 200 €', 'Capital restant dû après l’année 1 : 4 000 − 1 000 = 3 000 €'] },
  l_espace: {
    t: ['Coordonnées, norme et colinéarité', 'Calculer une distance dans l’espace'],
    r: [`Le vecteur ${vec('AB')} a pour coordonnées {{celles de B moins}} celles de A.`, `Dans un repère orthonormé, la norme du vecteur ${vec('_u')}(_x ; _y ; _z) est ${rac('_x^{2} + _y^{2} + _z^{2}')}, c’est-à-dire {{la racine carrée}} de la somme des carrés.`, null, null],
    ex: ['Dans un repère orthonormé, on donne A(1 ; 0 ; 2) et B(3 ; 3 ; 8). Calculer la distance AB.', `Coordonnées de ${vec('AB')} : (3 − 1 ; 3 − 0 ; 8 − 2) = (2 ; 3 ; 6)`, 'AB^{2} = 2^{2} + 3^{2} + 6^{2} = 4 + 9 + 36 = 49', `AB = ${rac(49)} = 7`, 'La distance AB est égale à 7 unités.']
  },
  l_eqtrig: { t: ['Solutions et vecteurs de Fresnel', 'Résoudre une équation avec un sinus'], ex: ['Résoudre 6 × sin(_x) = 3, pour _x compris entre 0° et 180°.', 'On divise les deux membres par 6 : sin(_x) = {3|6} = 0,5', 'Premier angle : sin^{−1}(0,5) = 30°', 'Deux angles supplémentaires ont le même sinus. Second angle : 180 − 30 = 150°', 'Les solutions sont 30° et 150°.'] },
  py_seuil: { t: ['Choisir et arrêter une boucle', 'Suivre une boucle de seuil'] }
};
