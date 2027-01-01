/* Contenu migré depuis Maths en série (src/cours.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { C } from './rappels';
import { cz } from './texte';
import { COURSES } from './content';
/* ===== Cours complets : définitions (avec un schéma), propriétés, méthode =====
   C[id].d = définitions ; C[id].r = propriétés à retenir ; C[id].m = étapes de la méthode ; CF[id] = légende du schéma (dessins dans schemas.js)
   *mot* = mot défini ici. {{…}} = à compléter. _x variable, {a|b} fraction, ^{n} exposant, u~n indice. */
export const CF: any = {};

export const D_: any = (id?: any, o?: any) => {
  const c: any = (C[id] = C[id] || {});
  if (o.r) c.r = o.r.map(cz);
  if (o.p) c.r = c.r.concat(o.p.map(cz));
  if (o.ex) c.ex = o.ex.map(cz);
  c.d = (o.d || []).map(cz);
  c.m = (o.m || []).map(cz);
  if (o.l) CF[id] = cz(o.l);
};

(() => {
  /* ---------- Nombres ---------- */
  D_('n_compdec', {
    l: 'Le nombre 3,65 dans un tableau de numération.',
    d: [
      "Un *nombre décimal* s'écrit avec {{un nombre fini de chiffres}} après la virgule.",
      'La *partie entière* se lit {{avant la virgule}}. Après la virgule viennent les *dixièmes*, les *centièmes*, puis les *millièmes*.'
    ],
    r: [
      "On compare d'abord {{les parties entières}}.",
      'Si elles sont égales, on compare {{les dixièmes}}, puis les centièmes.',
      'On peut écrire {{un zéro à la fin}} de la partie décimale sans changer le nombre : 3,7 = 3,70.'
    ],
    m: [
      'Écrire les deux nombres avec autant de chiffres après la virgule.',
      'Comparer les chiffres de même rang, de gauche à droite.',
      'Conclure avec le signe &lt; (plus petit que) ou &gt; (plus grand que).'
    ],
    ex: [
      'Comparer 3,7 et 3,65.',
      'Les parties entières sont égales : 3.',
      'On écrit autant de chiffres après la virgule : 3,70 et 3,65.',
      '3,70 &gt; 3,65, donc 3,7 &gt; 3,65.'
    ]
  });
  D_('b_compdec', {
    l: 'Plus un nombre est à droite sur la droite graduée, plus il est grand.',
    d: [
      "Un *nombre décimal* s'écrit avec {{un nombre fini de chiffres}} après la virgule.",
      "Un *nombre négatif* est {{plus petit que zéro}} : il s'écrit avec le signe −. Un *nombre positif* est plus grand que zéro.",
      "La *distance à zéro* d'un nombre est le nombre {{sans son signe}} : celle de −3 est 3."
    ],
    r: [
      'Pour comparer deux nombres positifs, on compare {{les parties entières}}, puis les dixièmes, puis les centièmes.',
      "Un nombre négatif est toujours {{plus petit qu'un nombre positif}}.",
      'De deux nombres négatifs, le plus petit est celui qui est {{le plus loin de zéro}}.'
    ],
    m: [
      "Regarder d'abord les signes.",
      'Écrire autant de chiffres après la virgule dans les deux nombres.',
      "Comparer, en inversant l'ordre si les deux nombres sont négatifs."
    ],
    ex: [
      'Comparer −3,7 et −3,65.',
      'Les deux nombres sont négatifs. Distances à zéro : 3,70 et 3,65.',
      '3,70 &gt; 3,65 : −3,7 est le plus loin de zéro.',
      '−3,7 &lt; −3,65'
    ]
  });
  D_('b_droite', {
    l: 'Le point A a pour abscisse 2,6.',
    d: [
      "Une *droite graduée* est une droite munie {{d'une origine}}, d'un sens et d'une unité.",
      "L'*abscisse* d'un point est le nombre qui {{repère sa position}} sur la droite graduée. On note A(2,6)."
    ],
    r: [
      'Deux graduations voisines sont toujours séparées {{par le même intervalle}}.',
      "Valeur d'un intervalle = {écart entre deux nombres connus|nombre d'intervalles}, en comptant {{les intervalles}}, pas les traits."
    ],
    m: ['Repérer deux nombres connus sur la droite.', "Calculer la valeur d'un intervalle.", "Avancer d'intervalle en intervalle jusqu'au point."]
  });
  D_('decimaux', {
    l: 'Les virgules sont alignées : on ajoute les chiffres de même rang.',
    d: [
      "Le résultat d'une addition s'appelle une *somme*, celui d'une soustraction {{une *différence*}}.",
      "Le résultat d'une multiplication s'appelle un *produit*. Les nombres multipliés sont {{les *facteurs*}}."
    ],
    r: [
      'Pour ajouter ou soustraire des décimaux, on aligne {{les virgules}} et les chiffres de même rang.',
      "Multiplier par 10, 100 ou 1 000, c'est donner à chaque chiffre une valeur {{10, 100 ou 1 000 fois plus grande}} : 2,5 × 10 = 25.",
      'Pour multiplier deux décimaux, on multiplie {{sans les virgules}}, puis on place la virgule dans le résultat.'
    ],
    m: ['Chercher un ordre de grandeur du résultat.', "Poser l'opération et calculer.", "Comparer le résultat à l'ordre de grandeur."],
    ex: ['Calculer 1,4 × 0,6.', 'Sans les virgules : 14 × 6 = 84', 'Des dixièmes multipliés par des dixièmes donnent des centièmes.', '1,4 × 0,6 = 0,84']
  });
  D_('b_calcdec', {
    l: 'Les virgules sont alignées : on ajoute les chiffres de même rang.',
    d: [
      "Le résultat d'une addition s'appelle une *somme*, celui d'une multiplication {{un *produit*}}.",
      'Un *nombre négatif* est {{plus petit que zéro}}. Sa *distance à zéro* est le nombre sans son signe.'
    ],
    p: ['Pour additionner deux nombres de signes contraires, on garde {{le signe du nombre}} le plus loin de zéro, puis on soustrait les distances à zéro.'],
    m: ["Repérer l'opération à faire en premier.", 'Déterminer le signe du résultat.', 'Calculer avec les distances à zéro.']
  });
  D_('tables', {
    l: '3 × 5 = 15 : 3 rangées de 5 jetons.',
    d: [
      "Un *produit* est le résultat {{d'une multiplication}}. Dans 7 × 8 = 56, les nombres 7 et 8 sont les *facteurs*.",
      "Un *quotient* est le résultat {{d'une division}}. Le quotient de 56 par 7 est 8.",
      'Un *multiple* de 7 est un nombre {{de la table de 7}} : 7, 14, 21, 28…'
    ],
    p: ['Pour un produit difficile, on peut le couper {{en deux produits connus}} : 7 × 8 = 5 × 8 + 2 × 8.']
  });
  D_('n_diveucl', {
    l: '29 = 6 × 4 + 5 : 4 groupes de 6, et il reste 5.',
    d: [
      "Faire la *division euclidienne* de 29 par 6, c'est chercher combien de {{groupes complets de 6}} on peut faire dans 29.",
      '29 est le *dividende*, 6 le *diviseur*, 4 {{le *quotient*}} et 5 {{le *reste*}}.',
      'Un *multiple* de 6 est le produit de 6 {{par un nombre entier}} : 6, 12, 18, 24…'
    ],
    r: [
      'Dans une division euclidienne : dividende = {{diviseur × quotient + reste}}.',
      'Le reste est toujours {{plus petit que le diviseur}}.',
      'Quand le reste est {{égal à zéro}}, le dividende est un multiple du diviseur.'
    ],
    m: [
      'Chercher le plus grand multiple du diviseur qui ne dépasse pas le dividende.',
      'Calculer le reste par une soustraction.',
      'Vérifier que le reste est plus petit que le diviseur.'
    ]
  });
  D_('b_vocab', {
    l: 'Le prédécesseur et le successeur de 15 sur la droite graduée.',
    d: [
      'Une lettre, comme _n, peut remplacer {{un nombre quelconque}}. Ici, _n est un nombre entier.',
      "Le *double* d'un nombre est ce nombre {{multiplié par 2}} ; sa *moitié* est ce nombre divisé par 2.",
      "Le *carré* d'un nombre est ce nombre {{multiplié par lui-même}}.",
      "Le *successeur* d'un entier est l'entier {{juste après}} ; son *prédécesseur* est l'entier juste avant."
    ],
    r: [
      "Le double de _n s'écrit {{2 × _n}}, ou plus simplement 2_n. Sa moitié s'écrit {_n|2}.",
      "Le carré de _n s'écrit {{_n × _n}}, ou _n^{2}.",
      'Le successeur de _n est {{_n + 1}} et son prédécesseur est {{_n − 1}}.'
    ]
  });
  D_('b_fracdec', {
    l: 'Les trois quarts du disque : {3|4} = 0,75.',
    d: [
      "Dans la *fraction* {3|4}, le nombre du haut s'appelle {{le *numérateur*}} et celui du bas {{le *dénominateur*}}.",
      "Le dénominateur dit en combien de {{parts égales}} on partage l'unité. Le numérateur dit combien de parts on prend."
    ],
    r: [
      'Une fraction est aussi un quotient : {3|4} est le résultat {{de la division}} de 3 par 4.',
      'À connaître par cœur : {1|2} = {{0,5}} ; {1|4} = {{0,25}} ; {3|4} = 0,75 ; {1|10} = 0,1 ; {1|5} = 0,2.'
    ],
    m: ['Écrire la fraction comme plusieurs fois une fraction connue.', 'Remplacer la fraction connue par son écriture décimale.', 'Calculer.']
  });
  const fq: any = {
    l: 'Prendre {3|4} de 20 : 4 parts de 5, on en prend 3.',
    d: [
      "Prendre une *fraction d'une quantité*, c'est partager cette quantité {{en parts égales}}, puis en prendre plusieurs.",
      'Le *tiers* est une part sur 3, le *quart* {{une part sur 4}}, le *dixième* une part sur 10.',
      "Un *pourcentage* est une fraction de dénominateur 100 : 25 %, c'est {{25 pour 100}}."
    ],
    p: ["Prendre {3|4} d'une quantité, c'est {{multiplier par {3|4}}} : {3|4} de 60 = {3|4} × 60."],
    m: ['Diviser la quantité par le dénominateur : on obtient une part.', 'Multiplier par le numérateur : on obtient toutes les parts.']
  };
  D_('frac_quant', fq);
  const co: any = {
    l: "Pour passer à l'unité suivante, plus petite, on multiplie par 10.",
    d: [
      'Une *unité* de mesure est une grandeur choisie {{comme référence}} : le mètre (m) pour les longueurs, le gramme (g) pour les masses, le litre (L) pour les contenances.',
      "*Convertir* une mesure, c'est l'écrire {{dans une autre unité}}, sans changer la grandeur.",
      '*Kilo* veut dire {{1 000 fois plus}}, *centi* 100 fois moins et *milli* 1 000 fois moins.'
    ],
    p: ['Vers une unité plus petite, on {{multiplie}}. Vers une unité plus grande, on {{divise}}.'],
    m: ["Écrire l'égalité entre les deux unités.", 'Multiplier ou diviser.', 'Vérifier que le résultat est vraisemblable.']
  };
  D_('conversions', co);
  D_('n_cercle', {
    l: 'Le centre, un rayon et un diamètre.',
    d: [
      'Un *cercle* de centre O est formé de tous les points situés {{à la même distance}} de O.',
      'Le *rayon* est la distance {{du centre au cercle}}.',
      "Le *diamètre* est la longueur d'un segment qui {{passe par le centre}} et qui joint deux points du cercle.",
      'Le nombre *π* (pi) est le quotient {longueur du cercle|diamètre}. Il est {{le même pour tous}} les cercles.'
    ],
    r: [
      'Le diamètre est {{le double du rayon}}.',
      "La longueur d'un cercle est égale à {{π × diamètre}}, ou 2 × π × rayon.",
      "π n'est pas un nombre décimal. On utilise {{la valeur approchée}} 3,14 : on écrit π ≈ 3,14."
    ],
    m: ['Trouver le diamètre.', 'Multiplier par 3,14.', "Écrire le résultat avec le signe ≈ et l'unité."]
  });
  D_('b_perim', {
    l: 'Le périmètre est la longueur du contour rouge.',
    d: [
      "Le *périmètre* d'une figure est {{la longueur de son contour}}. Il se mesure en cm, en m…",
      'Un *polygone* est une figure fermée dont tous les côtés sont {{des segments}} : triangle, carré, rectangle…'
    ],
    r: [
      "Périmètre d'un polygone = {{somme des longueurs}} de tous ses côtés.",
      "Périmètre d'un rectangle = 2 × ({{longueur + largeur}}). Périmètre d'un carré = {{4 × côté}}.",
      "Périmètre d'un cercle = {{π × diamètre}}, avec π ≈ 3,14."
    ],
    m: ['Écrire toutes les longueurs dans la même unité.', 'Additionner les longueurs du contour.', "Écrire l'unité."]
  });
  D_('b_durees', {
    l: 'De 14 h 40 à 16 h 25, en passant par les heures entières.',
    d: [
      'Un *instant* est un moment précis, par exemple 14 h 40.',
      'Une *durée* est {{le temps écoulé}} entre deux instants.',
      "L'*heure* (h), la *minute* (min) et la *seconde* (s) sont {{des unités de durée}}."
    ],
    p: ['Des minutes aux heures décimales, on {{divise par 60}} : 15 min = {15|60} h = 0,25 h.'],
    m: ["Aller de l'heure de départ à l'heure entière suivante.", 'Compter les heures entières.', 'Ajouter les minutes qui restent.']
  });
  D_('b_codage', {
    l: 'Deux côtés de même longueur et un angle droit sont codés.',
    d: [
      'Un *codage* est un petit signe qui indique {{une information sûre}} sur une figure.',
      'Un *triangle isocèle* a {{deux côtés de même longueur}}. Un *triangle équilatéral* a trois côtés de même longueur.',
      'Un *losange* est un quadrilatère qui a {{quatre côtés de même longueur}}. Un *rectangle* a quatre angles droits. Un *carré* est à la fois un losange et un rectangle.'
    ],
    m: ['Repérer les segments qui portent le même code et les angles droits.', 'Citer la définition qui correspond.', "Conclure, sans se fier à l'œil."]
  });
  D_('b_angles', {
    l: "L'angle de sommet O et de côtés [OA) et [OB) se note AÔB.",
    d: [
      "Un *angle* est l'ouverture entre {{deux demi-droites}} de même origine. Cette origine est le *sommet* de l'angle.",
      'Un angle se mesure {{en degrés (°)}}, avec un rapporteur.',
      'Deux angles *opposés par le sommet* sont formés par deux droites qui se coupent, {{face à face}}.'
    ],
    p: ['Pour deux droites qui se coupent, deux angles côte à côte forment un angle plat : leur somme est {{égale à 180°}}.'],
    m: ['Repérer un angle connu.', 'Chercher un angle opposé (même mesure) ou voisin (somme de 180°).', 'Calculer.']
  });
  D_('n_symaxe', {
    l: 'B est le symétrique de A par rapport à la droite (d).',
    d: [
      'Deux droites sont *perpendiculaires* quand elles se coupent {{en formant un angle droit}}.',
      'Deux figures sont *symétriques* par rapport à une droite si elles se superposent {{en pliant le long}} de cette droite.',
      "Cette droite s'appelle {{l'*axe de symétrie*}}.",
      "La *médiatrice* d'un segment est la droite qui le coupe {{en son milieu}} et à angle droit."
    ],
    r: [
      "L'axe de symétrie est {{la médiatrice}} du segment qui relie un point à son symétrique.",
      "Un point placé sur l'axe est {{son propre symétrique}}.",
      'La symétrie axiale conserve {{les longueurs et les angles}}.'
    ],
    m: ["Tracer la perpendiculaire à l'axe qui passe par le point.", "Mesurer la distance du point à l'axe.", "Reporter la même distance de l'autre côté."]
  });
  D_('b_solides', {
    l: "Une face, une arête et un sommet d'un pavé droit.",
    d: [
      "Un *solide* est un objet {{en trois dimensions}} : il occupe de la place dans l'espace.",
      'Une *face* est une surface plane, une *arête* est {{un côté commun}} à deux faces, un *sommet* est un coin.',
      'Un *pavé droit* a {{six faces rectangulaires}}. Un *cube* a six faces carrées.',
      'Une *boule* est un solide rond : tous les points de sa surface sont {{à la même distance}} du centre.'
    ],
    m: [
      "Chercher s'il y a une surface arrondie.",
      'Compter les bases : deux pour un prisme ou un cylindre, une pour une pyramide ou un cône.',
      'Regarder la forme de la base.'
    ]
  });
  const pr_: any = {
    l: "On passe d'une ligne à l'autre en multipliant par 2,5.",
    d: [
      "Une *grandeur* est quelque chose que l'on peut {{mesurer ou compter}} : un prix, une masse, une durée…",
      "Deux grandeurs sont *proportionnelles* quand on passe de l'une à l'autre en multipliant toujours {{par le même nombre}}.",
      "Ce nombre s'appelle {{le *coefficient*}} de proportionnalité."
    ],
    p: ["Si l'on double une grandeur, l'autre {{double aussi}}."],
    m: [
      'Vérifier que la situation est proportionnelle.',
      'Chercher la valeur pour une unité, ou un lien entre les colonnes.',
      'Calculer la valeur demandée et écrire son unité.'
    ]
  };
  D_('propor', pr_);
  D_('b_graph', {
    l: 'Le même sondage en tableau et en diagramme en barres.',
    d: [
      "Une *donnée* est une information recueillie, par exemple {{lors d'un sondage}}.",
      "L'*effectif* d'une réponse est {{le nombre de fois}} où elle apparaît. L'*effectif total* est le nombre total de réponses.",
      'Un *diagramme* est un dessin qui {{représente les données}} : en barres, en bâtons ou circulaire.'
    ],
    p: ["Dans un diagramme circulaire, l'angle d'un secteur est {{proportionnel à l'effectif}}. Le disque entier mesure 360°."],
    m: ['Lire le titre, les axes et les unités.', "Chercher la valeur d'une graduation.", 'Lire la valeur demandée.']
  });
  D_('n_hasard', {
    l: '2 jetons rouges sur 8 : la probabilité est {2|8}.',
    d: [
      'Une *expérience aléatoire* est une expérience dont {{le résultat dépend du hasard}} : lancer un dé, tirer un jeton…',
      "Une *issue* est {{un résultat possible}} de l'expérience.",
      "Un *événement* est formé {{d'une ou plusieurs issues}} : « obtenir un nombre pair », par exemple.",
      "La *probabilité* d'un événement mesure {{ses chances de se réaliser}}."
    ],
    r: [
      'Une probabilité est un nombre compris {{entre 0 et 1}}.',
      "Quand toutes les issues ont la même chance : probabilité = {nombre de cas favorables|nombre de cas possibles}, c'est-à-dire {{les cas favorables sur le total}}.",
      'Un événement impossible a pour probabilité 0. Un événement certain a {{pour probabilité 1}}.'
    ],
    m: ['Compter toutes les issues.', 'Compter les issues favorables.', 'Écrire la fraction et la simplifier si possible.']
  });

  /* ---------- 5e ---------- */
  D_('priorites', {
    l: "L'ordre des calculs dans 5 + 3 × (6 − 2).",
    d: [
      "Une *somme* est le résultat d'une addition, une *différence* celui {{d'une soustraction}}.",
      "Un *produit* est le résultat d'une multiplication, un *quotient* celui {{d'une division}}.",
      'Une opération est *prioritaire* quand elle doit être faite {{avant les autres}}.'
    ],
    p: ['Quand il reste seulement des multiplications et des divisions, on calcule {{de gauche à droite}}.'],
    m: ["Repérer l'opération prioritaire.", 'La calculer et recopier le reste.', "Recommencer jusqu'au résultat."]
  });
  D_('b_divis', {
    l: '12 = 3 × 4 : 12 est un multiple de 3, et 3 est un diviseur de 12.',
    d: [
      'Un nombre est *divisible* par 3 quand le reste de sa division par 3 {{est égal à zéro}}.',
      'On dit alors que 3 est {{un *diviseur*}} de ce nombre, et que ce nombre est {{un *multiple* de 3}}.'
    ],
    p: ['Un nombre est divisible par 9 quand la somme de ses chiffres {{est divisible par 9}}, et par 10 quand il se termine par 0.'],
    m: ['Pour 2, 5 et 10 : regarder le dernier chiffre.', 'Pour 3 et 9 : calculer la somme des chiffres.']
  });
  D_('b_carres', {
    l: '4^{2} = 4 × 4 = 16 : un carré de 4 cases de côté.',
    d: [
      "Le *carré* d'un nombre est le produit de ce nombre {{par lui-même}}. Le carré de 7 s'écrit 7^{2} et se lit « 7 au carré ».",
      "Le *cube* d'un nombre est le produit de {{trois facteurs égaux}} à ce nombre : 2^{3} = 2 × 2 × 2 = 8.",
      "Un *carré parfait* est {{le carré d'un entier}} : 1, 4, 9, 16, 25, 36…",
      "L'*aire* d'une figure est la mesure de {{sa surface intérieure}}."
    ],
    r: [
      '7^{2} = {{7 × 7}} = 49.',
      "Le carré d'un nombre n'est pas {{son double}} : le double de 7 est 14.",
      "L'aire d'un carré de côté 7 cm est {{7^{2} = 49 cm²}}."
    ]
  });
  D_('rel_add', {
    l: '−3 et 3 sont opposés : ils sont à la même distance de zéro.',
    d: [
      'Un *nombre relatif* est un nombre {{positif ou négatif}}. Il a un signe et une *distance à zéro*.',
      'La distance à zéro de −7 est {{égale à 7}}.',
      'Deux nombres sont *opposés* quand ils ont la même distance à zéro et {{des signes contraires}} : −3 et 3.'
    ],
    r: [
      'Deux nombres de même signe : on {{ajoute les distances}} à zéro et on garde le signe.',
      'Deux nombres de signes contraires : on {{soustrait les distances}} à zéro et on garde le signe du nombre le plus loin de zéro.',
      "Soustraire un nombre, c'est {{ajouter son opposé}} : 3 − (−2) = 3 + 2."
    ],
    m: ["Transformer une soustraction en addition de l'opposé.", 'Trouver le signe du résultat.', 'Calculer avec les distances à zéro.']
  });
  D_('b_repere', {
    l: 'Le point A a pour coordonnées (−2 ; 3).',
    d: [
      "Un *repère* du plan est formé de {{deux axes gradués}} qui se coupent en un point O, l'*origine*.",
      "L'axe horizontal est l'*axe des abscisses*. L'axe vertical est {{l'*axe des ordonnées*}}.",
      "Les *coordonnées* d'un point sont {{les deux nombres}} qui donnent sa position : son *abscisse* et son *ordonnée*."
    ],
    p: ["L'origine O a pour coordonnées {{(0 ; 0)}}."],
    m: ["Partir de l'origine.", "Se déplacer horizontalement selon l'abscisse.", "Se déplacer verticalement selon l'ordonnée."]
  });
  const fs_: any = {
    l: '{3|4} = {6|8} : la même surface est coloriée.',
    d: [
      'Dans une *fraction*, le *numérateur* est le nombre du haut et le *dénominateur* {{le nombre du bas}}.',
      'Deux fractions sont *égales* quand elles représentent {{la même quantité}}.',
      "*Simplifier* une fraction, c'est trouver une fraction égale avec {{des nombres plus petits}}.",
      'Une fraction est *irréductible* quand on {{ne peut plus la simplifier}}.'
    ],
    m: ['Chercher un nombre qui divise le numérateur et le dénominateur.', 'Diviser les deux par ce nombre.', "Recommencer si c'est encore possible."]
  };
  D_('frac_simpl', fs_);
  const fa_: any = {
    l: '{1|4} + {3|8} = {2|8} + {3|8} = {5|8}',
    d: [
      'Le *dénominateur* donne {{la taille des parts}}. Le *numérateur* donne leur nombre.',
      "Mettre deux fractions *au même dénominateur*, c'est les écrire avec {{des parts de même taille}}."
    ],
    m: [
      'Écrire les deux fractions avec le même dénominateur.',
      'Ajouter ou soustraire les numérateurs.',
      'Garder le dénominateur, puis simplifier si possible.'
    ]
  };
  D_('frac_add', fa_);
  D_('b_ecritures', {
    l: '20 cases sur 100 : {1|5} = 0,2 = 20 %.',
    d: [
      'Un *pourcentage* est une fraction de {{dénominateur 100}} : 25 % = {25|100}.',
      'Une *fraction décimale* est une fraction de dénominateur {{10, 100, 1 000}}…'
    ],
    r: [
      'Un même nombre peut avoir une écriture décimale, {{une écriture fractionnaire}} et une écriture en pourcentage.',
      "Pour passer d'un nombre décimal à un pourcentage, on {{multiplie par 100}} : 0,25 = 25 %.",
      'À connaître : {1|2} = 50 % ; {1|4} = 25 % ; {3|4} = {{75 %}} ; {1|5} = {{20 %}} ; {1|10} = 10 %.'
    ]
  });
  const su_: any = {
    l: 'Pour _x = 5, on remplace la lettre par 5.',
    d: [
      'Une *expression littérale* est un calcul qui contient {{une ou plusieurs lettres}}. Chaque lettre désigne un nombre.',
      "La lettre s'appelle une *variable* quand elle peut prendre {{plusieurs valeurs}}."
    ],
    p: ['Une même lettre désigne {{toujours le même nombre}} dans une expression.'],
    m: ['Écrire le signe × sous-entendu.', 'Remplacer la lettre par le nombre.', 'Calculer en respectant les priorités.']
  };
  D_('substitution', su_);
  D_('b_prog', {
    l: 'Le programme se lit vers la droite et se remonte vers la gauche.',
    d: [
      "Un *programme de calcul* est une liste d'opérations à faire {{dans un ordre donné}}, à partir d'un nombre choisi.",
      "L'*opération contraire* annule la première : ajouter et soustraire, multiplier {{et diviser}}."
    ],
    p: ["Si le nombre choisi est _x, le programme donne {{une expression littérale}}, c'est-à-dire un calcul qui contient une lettre."],
    m: ['Écrire le nombre de départ.', 'Faire les opérations une par une.', 'Pour remonter, partir de la fin avec les opérations contraires.']
  });
  D_('b_instr', {
    l: 'À chaque sommet du carré, on tourne de 90°.',
    d: [
      'Une *instruction* est un ordre {{donné à une machine}} : « avancer de 50 », « tourner de 90 degrés ».',
      "Un *algorithme* est une suite {{d'instructions à suivre}} dans l'ordre.",
      'Une *boucle* répète {{plusieurs fois}} les mêmes instructions.',
      'Un *polygone régulier* a tous ses côtés de même longueur et {{tous ses angles égaux}}.'
    ],
    m: ['Compter les côtés de la figure.', 'Répéter autant de fois « avancer, tourner ».', "Calculer l'angle : 360° divisés par le nombre de côtés."]
  });
  D_('b_somang', {
    l: '50° + 70° + 60° = 180°',
    d: [
      'Un *triangle* a trois côtés, {{trois sommets}} et trois angles.',
      'Un *triangle isocèle* a {{deux côtés de même longueur}}. Le troisième côté est la *base*.',
      'Un *triangle rectangle* a {{un angle droit}}.'
    ],
    p: ['Dans un triangle rectangle, la somme des deux autres angles est {{égale à 90°}}.'],
    m: ['Additionner les angles connus.', 'Soustraire cette somme de 180°.']
  });
  D_('n_parall', {
    l: 'Deux droites parallèles et une sécante : les angles de même couleur sont égaux.',
    d: [
      'Deux droites *parallèles* sont deux droites qui {{ne se coupent jamais}}.',
      'Une *sécante* est une droite qui {{coupe les deux droites}}.',
      "Deux angles *alternes internes* sont {{entre les deux droites}}, de part et d'autre de la sécante.",
      'Deux angles *correspondants* ont {{la même position}} par rapport à chaque droite.'
    ],
    r: [
      'Si les droites sont parallèles, les angles alternes internes {{sont égaux}}, et les angles correspondants aussi.',
      'Réciproquement, si ces angles sont égaux, les droites {{sont parallèles}}.'
    ],
    m: ['Repérer la sécante et les deux droites.', 'Nommer la position des deux angles.', 'Utiliser la propriété, puis conclure.']
  });
  D_('n_parallelo', {
    l: 'La hauteur est perpendiculaire à la base.',
    d: [
      'Un *parallélogramme* est un quadrilatère dont les côtés opposés {{sont parallèles}}.',
      'Une *diagonale* est un segment qui relie {{deux sommets opposés}}.',
      'La *hauteur* est la distance entre la base et {{le côté opposé}}. Elle est perpendiculaire à la base.'
    ],
    r: [
      'Ses côtés opposés sont {{de même longueur}}.',
      'Ses diagonales se coupent {{en leur milieu}}, et ses angles opposés sont égaux.',
      'Son aire est égale à {{base × hauteur}}.'
    ]
  });
  D_('b_transfo', {
    l: 'Glisser, plier ou faire un demi-tour.',
    d: [
      'Une *transformation* associe à chaque figure {{une autre figure}}, appelée son *image*.',
      "La *symétrie axiale* correspond {{à un pliage}} le long d'une droite, l'axe.",
      "La *symétrie centrale* correspond {{à un demi-tour}} autour d'un point, le centre.",
      'La *translation* correspond {{à un glissement}} sans tourner.'
    ],
    r: [
      'Ces transformations conservent les longueurs, {{les angles et les aires}}.',
      'Dans une symétrie centrale, le centre est {{le milieu du segment}} qui relie un point à son image.'
    ],
    m: [
      "Regarder si la figure est retournée : c'est un pliage.",
      "Regarder si elle a fait un demi-tour : c'est une symétrie centrale.",
      "Sinon, elle a glissé : c'est une translation."
    ]
  });
  const ai_: any = {
    l: 'Un triangle occupe la moitié du rectangle de même base et de même hauteur.',
    d: [
      "L'*aire* d'une figure est la mesure de {{sa surface intérieure}}. Elle se donne en cm², en m²…",
      "1 cm² est l'aire {{d'un carré de 1 cm}} de côté.",
      "La *hauteur* d'un triangle est la distance entre un sommet et {{le côté opposé}}, la *base*. Elle est perpendiculaire à la base.",
      "Un *disque* est {{l'intérieur d'un cercle}}, avec son bord."
    ],
    m: ['Reconnaître la figure et choisir la formule.', 'Écrire les longueurs dans la même unité.', "Calculer et écrire l'unité au carré."]
  };
  D_('aires', ai_);
  D_('b_convav', {
    l: '1 dm² contient 10 × 10 = 100 carreaux de 1 cm².',
    d: [
      "Le *centimètre carré* (cm²) est l'aire d'un carré {{de 1 cm de côté}}.",
      "Le *centimètre cube* (cm³) est le volume d'un cube {{de 1 cm d'arête}}.",
      'La *contenance* est le volume que peut {{contenir un récipient}}. Elle se mesure en litres.'
    ],
    p: ["Vers l'unité suivante, plus petite, on multiplie par {{100 pour les aires}} et par {{1 000 pour les volumes}}."],
    m: ["Écrire l'égalité entre les deux unités.", 'Multiplier ou diviser.']
  });
  const vo_: any = {
    l: 'Volume = aire de la base × hauteur.',
    d: [
      "Le *volume* d'un solide est la mesure de {{l'espace qu'il occupe}}. Il se donne en cm³, en m³, en litres…",
      'Un *prisme droit* a deux bases parallèles et superposables. Ses faces latérales sont {{des rectangles}}.',
      'Un *cylindre* a deux bases {{en forme de disque}}.',
      'La *hauteur* est {{la distance entre}} les deux bases.'
    ],
    m: ["Calculer l'aire de la base.", 'Multiplier par la hauteur, dans la même unité.', "Écrire l'unité au cube."]
  };
  D_('volumes', vo_);
  D_('b_recprop', {
    l: "Les points sont alignés avec l'origine : il y a proportionnalité.",
    d: [
      "Deux grandeurs sont *proportionnelles* quand on passe de l'une à l'autre en multipliant toujours par {{le même nombre}}.",
      'Ce nombre est {{le *coefficient*}} de proportionnalité.'
    ],
    r: [
      "Dans un tableau de proportionnalité, tous les quotients d'une ligne par l'autre {{sont égaux}}.",
      "Sur un graphique, les points sont {{alignés avec l'origine}} du repère.",
      "Un prix avec {{un montant fixe}} de départ n'est pas proportionnel à la quantité."
    ],
    m: ['Calculer le quotient de chaque colonne.', 'Comparer les quotients.', 'Conclure : tous égaux, il y a proportionnalité.']
  });
  const pc_: any = {
    l: '20 % de 60 € : 2 parts sur 10, soit 12 €.',
    d: [
      "*Prendre _t %* d'une quantité, c'est en prendre {{_t centièmes}} : on la multiplie par {_t|100}.",
      "Une *réduction* est la somme {{que l'on enlève}} au prix de départ. Une *augmentation* est la somme que l'on ajoute."
    ],
    m: ['Calculer le pourcentage de la valeur de départ.', "Ajouter ce montant pour une hausse, l'enlever pour une baisse."]
  };
  D_('pourcent', pc_);
  const mo_: any = {
    l: 'Avec 2, 4 et 9 jetons, la moyenne est 5.',
    d: [
      'Une *série statistique* est une liste {{de valeurs recueillies}}.',
      "La *moyenne* est la valeur que l'on obtient {{en partageant le total}} en parts égales.",
      "L'*étendue* est l'écart entre {{la plus grande valeur}} et la plus petite."
    ],
    p: ['La moyenne est toujours comprise entre {{la plus petite valeur}} et la plus grande.'],
    m: ['Additionner toutes les valeurs.', 'Compter les valeurs.', 'Diviser la somme par le nombre de valeurs.']
  };
  D_('moyenne', mo_);
  const fr_: any = {
    l: 'Le vocabulaire sur un exemple : 20 élèves interrogés.',
    d: [
      "La *population* est l'ensemble {{sur lequel porte l'enquête}}. Le *caractère* est ce que l'on étudie.",
      "L'*effectif* d'une valeur est {{le nombre de fois}} où elle apparaît.",
      "L'*effectif total* est {{la somme de tous}} les effectifs.",
      "La *fréquence* d'une valeur est la part {{qu'elle représente}} dans l'effectif total."
    ],
    p: ['La somme de toutes les fréquences est {{égale à 1}}, soit 100 %.'],
    m: ["Trouver l'effectif de la valeur.", "Diviser par l'effectif total.", 'Multiplier par 100 pour obtenir un pourcentage.']
  };
  D_('frequence', fr_);
  const pb_: any = {
    l: "Avec un dé, l'événement « obtenir un nombre pair » contient 3 issues sur 6.",
    d: [
      'Une *expérience aléatoire* est une expérience dont {{le résultat dépend du hasard}}.',
      "Une *issue* est {{un résultat possible}}. L'ensemble de toutes les issues s'appelle l'*univers*.",
      "Un *événement* est formé {{d'une ou plusieurs issues}}.",
      "L'*événement contraire* de A est réalisé {{quand A ne l'est pas}}."
    ],
    p: ["La somme des probabilités d'un événement et de son contraire est {{égale à 1}}."],
    m: ['Compter toutes les issues.', "Compter les issues favorables à l'événement.", 'Écrire la fraction, puis la simplifier.']
  };
  D_('probas', pb_);

  /* ---------- 4e ---------- */
  D_('rel_mul', {
    l: 'La règle des signes pour un produit.',
    d: [
      'Un *nombre relatif* est un nombre positif ou négatif. Il a {{un signe}} et une *distance à zéro*.',
      "Deux nombres sont *de même signe* s'ils sont {{tous les deux positifs}} ou tous les deux négatifs."
    ],
    p: ['La distance à zéro du produit est {{le produit des distances}} à zéro.', 'La règle des signes est {{la même pour un quotient}}.'],
    m: ['Trouver le signe du résultat.', 'Multiplier ou diviser les distances à zéro.']
  });
  D_('n_fracmul', {
    l: '{2|3} de {3|4} : 6 cases sur 12.',
    d: [
      "Le *produit* de deux fractions donne {{une fraction d'une fraction}} : {2|3} de {3|4}, c'est {2|3} × {3|4}.",
      'Deux nombres sont *inverses* quand leur produit {{est égal à 1}} : {2|3} et {3|2}.'
    ],
    r: [
      'Pour multiplier deux fractions, on multiplie {{les numérateurs entre eux}} et les dénominateurs entre eux.',
      "L'inverse de {_a|_b} est {_b|_a}. Le nombre 0 {{n'a pas d'inverse}}.",
      "Diviser par une fraction, c'est {{multiplier par son inverse}}."
    ],
    m: [
      "Remplacer une division par une multiplication par l'inverse.",
      "Simplifier avant de calculer, si c'est possible.",
      'Multiplier les numérateurs, puis les dénominateurs.'
    ]
  });
  D_('puissances', {
    l: "Dans 2^{3}, le nombre 3 est l'exposant : il y a 3 facteurs.",
    d: [
      'Une *puissance* est un produit de {{facteurs égaux}} : _a^{n} est le produit de _n facteurs égaux à _a.',
      "Le nombre _n s'appelle {{l'*exposant*}}. _a^{2} se lit « _a au carré » et _a^{3} se lit « _a au cube ».",
      'Par définition, _a^{1} = _a et _a^{0} = {{1}} pour _a différent de 0.'
    ],
    r: [
      "10^{4} s'écrit avec un 1 suivi de {{quatre zéros}} : 10 000.",
      "10^{−2} est {{l'inverse de 10^{2}}} : 10^{−2} = {1|100} = 0,01.",
      'Pour multiplier des puissances de 10, on {{ajoute les exposants}} : 10^{2} × 10^{3} = 10^{5}.'
    ],
    m: ['Écrire la puissance comme un produit.', 'Calculer de gauche à droite.']
  });
  D_('b_scien', {
    l: 'La virgule se déplace de 4 rangs.',
    d: [
      "Une *puissance de 10* est un nombre qui s'écrit 10^{n} : 10^{3} = 1 000 et 10^{−2} = 0,01. Le nombre _n est {{l'*exposant*}}.",
      "La *notation scientifique* d'un nombre positif est l'écriture _a × 10^{n}, où _a est compris {{entre 1 et 10}} (10 non compris)."
    ],
    r: [
      "L'exposant est {{positif ou nul}} pour les nombres plus grands que 1.",
      "L'exposant est {{négatif}} pour les nombres plus petits que 1.",
      "L'exposant donne {{un ordre de grandeur}} du nombre."
    ],
    m: [
      'Placer la virgule après le premier chiffre différent de 0.',
      'Compter le nombre de rangs du déplacement.',
      'Écrire la puissance de 10, avec le bon signe.'
    ]
  });
  const re_: any = {
    l: "Les longueurs _x s'ajoutent entre elles, les longueurs 3 aussi.",
    d: [
      'Une *expression littérale* est un calcul qui contient {{des lettres}}.',
      "Les *termes* d'une somme sont {{les nombres ajoutés}} : dans 5_x + 3, les termes sont 5_x et 3.",
      "*Réduire* une expression, c'est l'écrire avec {{le moins de termes}} possible."
    ],
    m: ['Repérer les termes en _x et les nombres.', 'Les regrouper, avec le signe placé devant.', 'Additionner chaque groupe.']
  };
  D_('reduire', re_);
  const de_: any = {
    l: "L'aire du grand rectangle est la somme des deux aires.",
    d: [
      "*Développer*, c'est transformer {{un produit en une somme}}.",
      "*Factoriser*, c'est transformer {{une somme en un produit}}.",
      "Les *termes* d'une somme sont les nombres que l'on additionne. Un *facteur commun* est un nombre ou une lettre présent {{dans chaque terme}}."
    ],
    r: [
      '_k(_a + _b) = {{_k × _a + _k × _b}}',
      '_k(_a − _b) = {{_k × _a − _k × _b}}',
      "Pour factoriser, on lit l'égalité dans l'autre sens : 4_x + 12 = {{4 × (_x + 3)}}."
    ],
    m: ['Multiplier chaque terme de la parenthèse par le nombre placé devant.', 'Faire attention aux signes.', 'Réduire si possible.']
  };
  D_('developper', de_);
  const eq_: any = {
    l: "La balance reste en équilibre si l'on fait la même chose des deux côtés.",
    d: [
      "Une *équation* est une égalité qui contient {{un nombre inconnu}}, noté souvent _x : c'est l'*inconnue*.",
      "Les deux *membres* d'une équation sont les expressions placées {{de chaque côté}} du signe =.",
      "Une *solution* est une valeur de l'inconnue qui {{rend l'égalité vraie}}.",
      "*Résoudre* une équation, c'est trouver {{toutes ses solutions}}."
    ],
    r: ['On peut ajouter ou soustraire {{le même nombre}} aux deux membres.', 'On peut multiplier ou diviser les deux membres {{par le même nombre}} non nul.'],
    m: [
      "Regrouper les termes en _x dans un membre et les nombres dans l'autre.",
      'Diviser par le nombre placé devant _x.',
      'Vérifier en remplaçant _x par la solution.'
    ]
  };
  D_('equations', eq_);
  const py_: any = {
    l: "L'hypoténuse est en face de l'angle droit.",
    d: [
      'Un *triangle rectangle* est un triangle qui a {{un angle droit}}.',
      "L'*hypoténuse* est le côté {{opposé à l'angle droit}}. C'est le plus long côté.",
      'La *racine carrée* de 25, notée √<span style="text-decoration:overline">25</span>, est le nombre positif {{dont le carré est 25}} : c\'est 5.'
    ],
    r: [
      "Si un triangle est rectangle, alors le carré de l'hypoténuse est égal à {{la somme des carrés}} des deux autres côtés.",
      'Si ABC est rectangle en B, alors {{AC^{2} = AB^{2} + BC^{2}}}.',
      "Réciproquement, si l'égalité est vraie, alors le triangle {{est rectangle}}. Si elle est fausse, il ne l'est pas."
    ],
    m: ["Repérer l'angle droit et l'hypoténuse.", "Écrire l'égalité de Pythagore.", 'Remplacer, calculer, puis prendre la racine carrée.']
  };
  D_('pythagore', py_);
  D_('b_cos', {
    l: "Les côtés du triangle rectangle, pour l'angle en C.",
    d: [
      "L'*hypoténuse* est le côté {{opposé à l'angle droit}}.",
      "Le *côté adjacent* à un angle aigu est le côté de cet angle qui {{n'est pas l'hypoténuse}}.",
      "Le *cosinus* d'un angle aigu, dans un triangle rectangle, est le quotient {{côté adjacent sur hypoténuse}}."
    ],
    r: [
      "cos(angle) = {longueur du côté adjacent|longueur de l'hypoténuse}. Ce quotient ne dépend que {{de la mesure de l'angle}}.",
      "Le cosinus d'un angle aigu est toujours compris {{entre 0 et 1}} et n'a pas d'unité."
    ],
    m: ["Repérer l'hypoténuse et le côté adjacent à l'angle.", 'Écrire la formule du cosinus.', "Remplacer, puis calculer la longueur ou l'angle."]
  });
  D_('vitesse', {
    l: 'À 80 km/h, on parcourt 80 km en 1 h et 40 km en 30 min.',
    d: [
      'La *vitesse moyenne* est {{la distance parcourue}} en une unité de temps.',
      '*80 km/h* se lit « 80 kilomètres par heure » : on parcourt {{80 km en 1 h}}.'
    ],
    r: [
      "Vitesse = {distance|durée}, c'est-à-dire {{la distance divisée}} par la durée.",
      'Distance = {{vitesse × durée}}. Durée = {distance|vitesse}.',
      "Avec une vitesse en km/h, la durée s'écrit {{en heures}} : 30 min = 0,5 h."
    ],
    m: ['Écrire les grandeurs connues avec leurs unités.', 'Mettre la durée dans la bonne unité.', 'Choisir la formule et calculer.']
  });
  D_('n_ratio', {
    l: '40 € partagés selon le ratio 3 : 5.',
    d: [
      "Deux quantités sont dans le *ratio* 3 : 5 quand il y a {{3 parts de l'une}} pour 5 parts de l'autre, toutes égales.",
      "Autrement dit, si les quantités sont _a et _b, alors {_a|3} = {_b|5} : c'est {{la valeur d'une part}}."
    ],
    r: [
      'Le nombre total de parts est {{la somme des nombres}} du ratio.',
      "Valeur d'une part = {quantité totale|nombre total de parts}, donc on {{divise le total}} par le nombre de parts.",
      'Un ratio ne change pas quand on multiplie {{les deux nombres}} par un même nombre.'
    ],
    m: ['Additionner les parts.', "Calculer la valeur d'une part.", 'Multiplier par le nombre de parts de chacun.']
  });
  D_('n_pyram', {
    l: 'La hauteur va du sommet à la base, à angle droit.',
    d: [
      'Une *pyramide* est un solide qui a {{un polygone pour base}} et des faces latérales triangulaires qui se rejoignent en un *sommet*.',
      'Un *cône* a pour base {{un disque}} et se termine par un sommet.',
      'La *hauteur* est la distance entre {{le sommet et la base}}, mesurée à angle droit.'
    ],
    r: [
      "Volume d'une pyramide ou d'un cône = {aire de la base × hauteur|3}. On n'oublie pas de {{diviser par 3}}.",
      "C'est {{le tiers du volume}} du prisme ou du cylindre de même base et de même hauteur."
    ],
    m: ["Calculer l'aire de la base.", 'Multiplier par la hauteur.', "Diviser par 3 et écrire l'unité au cube."]
  });
  const me_: any = {
    l: 'La médiane partage la série rangée en deux groupes de 2 valeurs.',
    d: [
      'Une *série statistique* est une liste {{de valeurs recueillies}}.',
      'La *médiane* est un nombre qui partage la série rangée en {{deux groupes de même effectif}}.',
      "L'*étendue* est l'écart entre {{la plus grande valeur}} et la plus petite."
    ],
    r: [
      "Avant de chercher la médiane, il faut {{ranger les valeurs}} dans l'ordre croissant.",
      'Si le nombre de valeurs est impair, la médiane est {{la valeur du milieu}}.',
      "S'il est pair, on prend {{la moyenne des deux}} valeurs du milieu."
    ],
    m: ["Ranger les valeurs dans l'ordre croissant.", 'Former deux groupes de même effectif.', 'Lire la médiane entre les deux groupes.']
  };
  D_('mediane', me_);
  D_('moy_pond', {
    l: '3 élèves ont 10 et 2 élèves ont 15.',
    d: [
      "L'*effectif* d'une valeur est {{le nombre de fois}} où elle apparaît. L'*effectif total* est la somme des effectifs.",
      'Une moyenne est *pondérée* quand chaque valeur compte {{autant de fois}} que son effectif.'
    ],
    r: [
      "Moyenne = {somme des produits valeur × effectif|effectif total} : on divise {{par l'effectif total}}, pas par le nombre de colonnes.",
      'La moyenne se rapproche {{de la valeur}} qui a le plus grand effectif.'
    ],
    m: ['Multiplier chaque valeur par son effectif.', 'Ajouter tous les produits.', "Diviser par l'effectif total."]
  });

  /* ---------- 3e ---------- */
  D_('n_premiers', {
    l: 'La décomposition de 60 en facteurs premiers.',
    d: [
      "Un *diviseur* d'un entier est un nombre entier qui {{le divise sans reste}}.",
      "Un *nombre premier* est un entier qui a {{exactement deux diviseurs}} : 1 et lui-même. Le nombre 1 n'est pas premier.",
      "*Décomposer* un entier en facteurs premiers, c'est l'écrire comme {{un produit de nombres premiers}}."
    ],
    r: [
      'Les premiers nombres premiers sont {{2, 3, 5, 7}}, 11, 13, 17 et 19.',
      'Tout entier plus grand que 1 a {{une seule décomposition}} en facteurs premiers.',
      'Pour rendre une fraction irréductible, on simplifie par {{tous les facteurs communs}}.'
    ],
    m: ["Diviser par 2 tant que c'est possible.", 'Continuer avec 3, puis 5, puis 7…', "S'arrêter quand le quotient est 1."]
  });
  D_('coef_mult', {
    l: 'Une hausse de 15 % : on multiplie par 1,15.',
    d: [
      "Une *évolution* est le passage {{d'une valeur de départ}} à une valeur d'arrivée. C'est une hausse ou une baisse.",
      "Le *taux d'évolution* est le pourcentage {{de hausse ou de baisse}}.",
      "Le *coefficient multiplicateur* est le nombre par lequel on multiplie {{la valeur de départ}} pour obtenir la valeur d'arrivée."
    ],
    p: [
      'Pour une hausse, le coefficient est {{plus grand que 1}}. Pour une baisse, il est {{plus petit que 1}}.',
      'Pour retrouver la valeur de départ, on {{divise par le coefficient}}.'
    ],
    m: ['Écrire le taux sous forme décimale : 15 % = 0,15.', 'Calculer le coefficient.', 'Multiplier la valeur de départ.']
  });
  D_('evolution', {
    l: "De 40 € à 50 € : l'écart est de 10 €, soit 25 % de 40 €.",
    d: [
      "La *variation absolue* est l'écart {{entre l'arrivée}} et le départ. Elle a une unité.",
      "Le *taux d'évolution* compare cet écart {{à la valeur de départ}}. Il s'écrit souvent en pourcentage."
    ],
    r: [
      "Taux d'évolution = {valeur d'arrivée − valeur de départ|valeur de départ} : on divise {{par la valeur de départ}}.",
      'Un taux positif correspond à {{une hausse}}, un taux négatif à {{une baisse}}.',
      "Le taux d'évolution est égal au {{coefficient multiplicateur moins 1}}."
    ],
    m: ["Calculer l'écart arrivée − départ.", 'Diviser par la valeur de départ.', 'Multiplier par 100 pour un pourcentage.']
  });
  D_('n_dbl', {
    l: 'Les quatre morceaux du rectangle.',
    d: [
      'La *double distributivité* permet de développer {{un produit de deux sommes}}.',
      "Une *identité remarquable* est une égalité vraie {{pour tous les nombres}}, que l'on retient par cœur."
    ],
    r: [
      '(_a + _b)(_c + _d) = {{_a_c + _a_d + _b_c + _b_d}}',
      'Identité remarquable : (_a + _b)(_a − _b) = {{_a^{2} − _b^{2}}}',
      'Chaque terme de la première parenthèse multiplie {{chaque terme de la seconde}}.'
    ],
    m: ['Calculer les quatre produits, avec leurs signes.', 'Ajouter les quatre résultats.', 'Réduire les termes en _x.']
  });
  D_('n_nul', {
    l: '(_x − 2)(8 − _x) = 0 : il y a deux solutions.',
    d: [
      'Une *équation produit nul* est une équation où un produit de facteurs {{est égal à zéro}} : (_x − 4)(_x + 2) = 0.',
      "Un *facteur* est un des nombres {{que l'on multiplie}}."
    ],
    r: [
      'Un produit est nul quand {{au moins un facteur}} est nul.',
      'On résout donc {{une équation par facteur}}.',
      "Si _a est positif, l'équation _x^{2} = _a a deux solutions {{opposées}} : la racine carrée de _a et son opposé."
    ],
    m: ['Vérifier que le second membre est 0.', 'Écrire « premier facteur = 0 ou second facteur = 0 ».', 'Résoudre les deux équations.']
  });
  D_('n_fonction', {
    l: 'La fonction _f associe à chaque nombre un seul résultat.',
    d: [
      'Une *fonction* est un procédé qui, à chaque nombre _x, associe {{un seul nombre}}, noté _f(_x).',
      '_f(_x) se lit « _f de _x ». La lettre _f est {{le nom de la fonction}}. La lettre _x est la *variable*.',
      "_f(_x) s'appelle {{l'*image* de _x}}. On note : _f : _x ↦ _f(_x).",
      'Si _f(3) = 7, alors 3 est {{un *antécédent* de 7}}.'
    ],
    r: [
      'Une fonction peut être donnée par une formule, {{un tableau de valeurs}} ou une courbe.',
      'La *courbe représentative* de _f est formée de tous les points {{de coordonnées (_x ; _f(_x))}}.',
      'Un nombre a une seule image, mais il peut avoir {{plusieurs antécédents}}, ou aucun.'
    ],
    m: ['Repérer le nombre de départ _x.', 'Appliquer le procédé.', 'Écrire le résultat avec la notation _f(_x).'],
    ex: [
      "Une fonction _f associe à chaque nombre son double augmenté de 1. Écrire l'image de 3 avec la notation _f(_x).",
      'Le double de 3 : 2 × 3 = 6',
      'On ajoute 1 : 6 + 1 = 7',
      "L'image de 3 est 7 : on écrit _f(3) = 7."
    ]
  });
  D_('b_fgraph', {
    l: "L'image de 2 est 3 : on part de 2, on rejoint la courbe, on lit 3.",
    d: [
      "Une *fonction* _f associe à chaque nombre _x {{un seul nombre}}, noté _f(_x) : c'est l'*image* de _x.",
      "Un *antécédent* de 3 est un nombre {{dont l'image est 3}}.",
      'La *courbe représentative* de _f est formée des points {{de coordonnées (_x ; _f(_x))}}.'
    ],
    r: [
      "Les images se lisent sur {{l'axe des ordonnées}}, les antécédents sur {{l'axe des abscisses}}.",
      'Un nombre peut avoir {{plusieurs antécédents}}, mais une seule image.'
    ],
    m: [
      "Pour une image : partir de l'axe des abscisses, rejoindre la courbe, lire sur l'axe des ordonnées.",
      "Pour un antécédent : partir de l'axe des ordonnées, rejoindre la courbe, lire sur l'axe des abscisses."
    ]
  });
  D_('fonctions', {
    l: 'La machine _f(_x) = 3_x − 2 transforme 4 en 10.',
    d: [
      'Une *fonction* _f associe à chaque nombre _x {{un seul nombre}}, noté _f(_x).',
      "_f(_x) est {{l'*image* de _x}} par la fonction _f.",
      "Un *antécédent* de 5 est un nombre {{dont l'image est 5}}."
    ],
    r: ['Pour calculer une image, on {{remplace _x}} par sa valeur dans la formule.', "Pour trouver un antécédent de 5, on {{résout l'équation}} _f(_x) = 5."],
    m: ['Repérer ce qui est donné : un nombre de départ ou un résultat.', 'Nombre de départ : remplacer _x.', 'Résultat : résoudre une équation.']
  });
  D_('n_lin', {
    l: "Une droite qui passe par l'origine.",
    d: [
      'Une *fonction linéaire* est une fonction qui multiplie chaque nombre {{par un même nombre _a}} : _f(_x) = _a_x.',
      'Le nombre _a est {{le *coefficient*}} de la fonction linéaire.'
    ],
    r: [
      'Une fonction linéaire traduit une situation {{de proportionnalité}}.',
      "Sa représentation graphique est une droite qui passe {{par l'origine du repère}}.",
      "Le coefficient est égal à {_f(_x)|_x} : c'est {{l'image divisée}} par le nombre."
    ],
    m: ['Calculer le coefficient avec une image connue.', 'Écrire la formule _f(_x) = _a_x.', 'Remplacer _x.']
  });
  D_('affine_coef', {
    l: '_f(_x) = 2_x + 1 : on part de 1 et on monte de 2 à chaque fois.',
    d: [
      "Une *fonction affine* est une fonction qui s'écrit {{_f(_x) = _a_x + _b}}, où _a et _b sont deux nombres fixés.",
      'Le nombre _a est {{le *coefficient directeur*}} : il dit de combien _f(_x) varie quand _x augmente de 1.',
      "Le nombre _b est {{l'*ordonnée à l'origine*}} : c'est l'image de 0."
    ],
    r: [
      "La représentation graphique d'une fonction affine est {{une droite}}. Elle coupe l'axe des ordonnées en _b.",
      "Pour deux points A et B de la droite : _a = {_y<sub>B</sub> − _y<sub>A</sub>|_x<sub>B</sub> − _x<sub>A</sub>}, soit {{l'écart vertical divisé}} par l'écart horizontal.",
      'Si _b = 0, la fonction est {{linéaire}}.'
    ],
    m: ['Calculer _a avec deux points.', "Lire _b sur l'axe des ordonnées, ou le calculer avec un point.", 'Écrire _f(_x) = _a_x + _b.']
  });
  D_('b_thales', {
    l: '(MN) est parallèle à (BC).',
    d: [
      'Deux droites *sécantes* sont deux droites qui {{se coupent en un point}}. Deux droites *parallèles* ne se coupent jamais.',
      'Une *configuration de Thalès* est formée de deux droites sécantes en A, coupées par {{deux droites parallèles}}.'
    ],
    r: [
      'Si (MN) est parallèle à (BC), alors les longueurs des triangles AMN et ABC {{sont proportionnelles}}.',
      '{AM|AB} = {AN|AC} = {MN|BC} : les côtés {{du petit triangle}} sont au numérateur.',
      'Réciproquement, si {AM|AB} = {AN|AC}, avec les points dans le même ordre, alors les droites {{sont parallèles}}.'
    ],
    m: ['Vérifier que les droites sont parallèles.', 'Écrire les trois quotients égaux.', 'Remplacer les longueurs connues et calculer.']
  });
  D_('trigo', {
    l: "Les trois côtés, pour l'angle en C.",
    d: [
      "Dans un triangle rectangle, l'*hypoténuse* est le côté {{opposé à l'angle droit}}.",
      "Pour un angle aigu, le *côté opposé* est {{en face de l'angle}}. Le *côté adjacent* touche l'angle, sans être l'hypoténuse.",
      "Le *cosinus*, le *sinus* et la *tangente* d'un angle aigu sont {{des quotients de longueurs}} de deux côtés."
    ],
    r: [
      'cos = {côté adjacent|hypoténuse} : {{adjacent sur hypoténuse}}.',
      'sin = {côté opposé|hypoténuse} : {{opposé sur hypoténuse}}.',
      'tan = {côté opposé|côté adjacent} : {{opposé sur adjacent}}.',
      "Ces formules s'utilisent seulement dans {{un triangle rectangle}}."
    ],
    m: ["Nommer les côtés par rapport à l'angle.", 'Choisir la formule qui contient la longueur connue et la longueur cherchée.', 'Remplacer et calculer.']
  });
  D_('n_agr', {
    l: "Avec le coefficient 2, l'aire est multipliée par 4.",
    d: [
      'Un *agrandissement* de coefficient _k multiplie toutes les longueurs par un nombre _k {{plus grand que 1}}.',
      'Une *réduction* multiplie toutes les longueurs par un nombre _k {{compris entre 0 et 1}}.'
    ],
    r: [
      'Un agrandissement ou une réduction {{conserve les angles}}.',
      'Les aires sont multipliées par {{_k^{2}}}.',
      'Les volumes sont multipliés par {{_k^{3}}}.'
    ],
    m: ["Calculer le coefficient : {longueur d'arrivée|longueur de départ}.", 'Choisir _k, _k^{2} ou _k^{3} selon la grandeur.', 'Multiplier.']
  });
  D_('n_deux', {
    l: "L'arbre des résultats de deux lancers d'une pièce.",
    d: [
      'Une expérience *à deux épreuves* est formée de {{deux expériences à la suite}} : lancer deux fois une pièce, par exemple.',
      'Un *arbre* est un schéma qui montre {{tous les résultats possibles}}. Chaque suite de branches est un *chemin*.',
      "L'ordre compte : (pile ; face) et (face ; pile) sont {{deux résultats différents}}.",
      "L'*événement contraire* de A est réalisé {{quand A ne l'est pas}}."
    ],
    r: [
      "Quand tous les résultats ont la même chance, la probabilité d'un événement est {{le nombre de résultats favorables}} divisé par le nombre total de résultats.",
      "La probabilité de l'événement contraire est égale à {{1 moins la probabilité}} de l'événement."
    ],
    m: ['Écrire tous les résultats dans un arbre ou un tableau.', 'Compter les résultats favorables.', 'Diviser par le nombre total de résultats.']
  });

  /* ---------- lycée ---------- */
  D_('tva', {
    l: 'Prix HT + TVA = prix TTC.',
    d: [
      "Le *prix HT* (hors taxes) est le prix {{avant l'ajout de la taxe}}.",
      "La *TVA* (taxe sur la valeur ajoutée) est {{un pourcentage du prix HT}}, versé à l'État.",
      'Le *prix TTC* (toutes taxes comprises) est le prix {{payé par le client}}.'
    ],
    r: [
      'Montant de la TVA = {{prix HT × taux}}.',
      'Prix TTC = {{prix HT + TVA}}.',
      'Avec une TVA à 20 %, on multiplie le prix HT {{par 1,2}} pour obtenir le TTC. On {{divise par 1,2}} pour revenir au HT.'
    ],
    m: ['Repérer le prix connu : HT ou TTC.', 'Calculer le coefficient : 1 + taux.', 'Multiplier vers le TTC, diviser vers le HT.']
  });
  D_('fct_sens', {
    l: 'Le sens de variation dépend du signe de _a.',
    d: [
      'Une fonction est *croissante* sur un intervalle quand _f(_x) {{augmente quand _x augmente}} : la courbe monte.',
      'Elle est *décroissante* quand _f(_x) {{diminue quand _x augmente}} : la courbe descend.',
      'Elle est *constante* quand _f(_x) {{ne change pas}}.',
      'Un *tableau de variations* résume ces informations {{avec des flèches}}.'
    ],
    r: [
      'La fonction affine _f(_x) = _a_x + _b est croissante si le coefficient directeur _a {{est positif}}.',
      'Elle est décroissante si _a {{est négatif}}, et constante si _a = 0.'
    ],
    m: ['Repérer le nombre placé devant _x.', 'Regarder son signe.', 'Conclure sur le sens de variation.']
  });
  D_('n_suite', {
    l: 'Le rang donne la place, le terme donne la valeur.',
    d: [
      'Une *suite numérique* est une liste de nombres {{rangés dans un ordre}} : un premier, un deuxième, un troisième…',
      "Chaque nombre de la liste s'appelle {{un *terme*}} de la suite.",
      "Le *rang* d'un terme est {{son numéro}} dans la liste. C'est un nombre entier, noté _n.",
      'On note u~n {{le terme de rang _n}}. Le *premier terme* est u~1, le deuxième est u~2.'
    ],
    r: [
      'Il ne faut pas confondre le rang _n, qui est {{une position}}, et le terme u~n, qui est {{une valeur}}.',
      'Le terme qui suit u~n se note {{_u<sub>_n + 1</sub>}}.',
      'On représente une suite par {{un nuage de points}} de coordonnées (_n ; u~n). On ne relie pas les points.'
    ],
    m: ["Écrire la liste des termes dans l'ordre.", 'Numéroter les termes à partir de 1.', 'Lire le rang au-dessus et la valeur au-dessous.'],
    ex: [
      "Un club compte 40 adhérents la 1^{re} année, 46 la 2^{e} et 55 la 3^{e}. u~n est le nombre d'adhérents la _n^{e} année. Donner u~1 et u~3.",
      "Le rang est le numéro de l'année.",
      'Rang 1 : u~1 = 40',
      'Rang 3 : u~3 = 55'
    ]
  });
  D_('suite_suiv', {
    l: "On ajoute 3 pour passer d'un terme au suivant.",
    d: [
      'Une *suite* est une liste ordonnée de nombres, {{appelés *termes*}}. Le terme de rang _n se note u~n.',
      'Une suite est *arithmétique* quand on passe de chaque terme au suivant en ajoutant {{toujours le même nombre}}.',
      "Ce nombre s'appelle {{la *raison*}} et se note _r.",
      'Deux termes sont *consécutifs* quand ils {{se suivent}} : u~4 et u~5.'
    ],
    r: [
      'Pour tout rang _n : _u<sub>_n + 1</sub> = {{u~n + _r}}.',
      'La raison est la différence de deux termes consécutifs : _r = {{_u<sub>_n + 1</sub> − u~n}}.',
      'Si _r est positif, la suite {{est croissante}}. Si _r est négatif, elle {{est décroissante}}.',
      'Dans un repère, les points de coordonnées (_n ; u~n) {{sont alignés}}.'
    ],
    m: ['Calculer la différence de deux termes consécutifs.', 'Vérifier que cette différence est toujours la même.', 'Ajouter la raison au dernier terme.']
  });
  D_('suite_terme', {
    l: 'De u~1 à u~4, on ajoute 3 fois la raison.',
    d: [
      'Le *rang* _n est le numéro du terme. Le terme u~n est {{la valeur placée}} au rang _n.',
      'Une *formule explicite* permet de calculer u~n directement, {{sans calculer les termes}} précédents.'
    ],
    r: [
      'Pour une suite arithmétique de premier terme u~1 et de raison _r : u~n = {{u~1 + (_n − 1) × _r}}.',
      'De u~1 à u~n, on ajoute la raison {{_n − 1 fois}}, et non _n fois.'
    ],
    m: ['Repérer u~1, _r et _n.', 'Remplacer dans la formule.', "Calculer la parenthèse, puis la multiplication, puis l'addition."]
  });
  D_('suite_raison', {
    l: 'De u~1 à u~5, il y a 4 intervalles.',
    d: [
      "La *raison* _r d'une suite arithmétique est le nombre {{ajouté à chaque terme}} pour obtenir le suivant.",
      "Le *rang* d'un terme est {{son numéro}} dans la suite."
    ],
    r: [
      'Entre u~1 et u~{10}, on ajoute {{9 fois la raison}}.',
      "_r = {u~n − u~1|_n − 1} : on divise l'écart {{par le nombre d'intervalles}}.",
      "Pour trouver un rang, on {{résout l'équation}} u~1 + (_n − 1) × _r = valeur. Le rang est toujours un nombre entier."
    ].map((s?: any) => s.replace('u~{10}', '_u<sub>10</sub>')),
    m: ["Calculer l'écart entre les deux termes.", "Compter le nombre d'intervalles.", "Diviser l'écart par ce nombre."]
  });
  D_('suite_somme', {
    l: 'Deux fois la somme forment un rectangle de 4 rangées de 5.',
    d: [
      "La *somme* des _n premiers termes d'une suite est le résultat de {{l'addition de ces termes}} : _S = u~1 + u~2 + … + u~n.",
      'Les points de suspension « … » remplacent {{les termes non écrits}}.'
    ],
    r: [
      'Pour une suite arithmétique : _S = {{nombre de termes}} × {premier terme + dernier terme|2}.',
      'De u~1 à u~n, il y a {{_n termes}}.',
      "Cette formule n'est valable que pour {{une suite arithmétique}}."
    ],
    m: ['Compter le nombre de termes.', 'Trouver le premier et le dernier terme.', 'Remplacer dans la formule et calculer.']
  });
  D_('poly_image', {
    l: "La courbe d'une fonction polynôme du second degré est une parabole.",
    d: [
      "Une *fonction polynôme du second degré* est une fonction qui s'écrit {{_f(_x) = _a_x^{2} + _b_x + _c}}, avec _a différent de 0.",
      'Les nombres _a, _b et _c sont {{les *coefficients*}} du polynôme.',
      "Sa courbe représentative s'appelle {{une *parabole*}}.",
      "L'*image* de 3 par _f est le nombre _f(3), obtenu en {{remplaçant _x par 3}}."
    ],
    r: [
      "On remplace {{chaque _x}} par le nombre, entre parenthèses s'il est négatif.",
      'Le carré se calcule {{avant la multiplication}} : 2 × 3^{2} = 2 × 9.',
      'La parabole est tournée vers le haut si _a {{est positif}}, vers le bas si _a est négatif.'
    ],
    m: ['Réécrire la formule en remplaçant _x.', 'Calculer les carrés.', 'Faire les multiplications, puis les additions.']
  });
  D_('n_tangente', {
    l: 'La tangente touche la courbe au point A. Sa pente est _f′(1) = 2.',
    d: [
      'La *tangente* à une courbe au point A est la droite qui {{passe par A}} et qui suit la direction de la courbe en ce point.',
      "Le *nombre dérivé* de _f en _a, noté _f′(_a), est {{le coefficient directeur}} de la tangente au point d'abscisse _a.",
      "Le coefficient directeur d'une droite, ou *pente*, dit de combien {{la droite monte}} quand _x augmente de 1."
    ],
    r: [
      "Si _f′(_a) est positif, la tangente {{monte}}. S'il est négatif, elle {{descend}}.",
      'Si _f′(_a) = 0, la tangente {{est horizontale}}.',
      'Le nombre dérivé change {{selon le point}} de la courbe.'
    ],
    m: ['Choisir deux points de la tangente faciles à lire.', 'Calculer {écart vertical|écart horizontal}.', 'Écrire _f′(_a) = ce résultat.'],
    ex: [
      "La tangente à la courbe de _f au point d'abscisse 1 passe par A(1 ; 3) et B(3 ; 7). Déterminer _f′(1).",
      'Écart vertical : 7 − 3 = 4',
      'Écart horizontal : 3 − 1 = 2',
      '_f′(1) = {4|2} = 2'
    ]
  });
  D_('derivee2', {
    l: 'La pente change en chaque point : la fonction dérivée la donne.',
    d: [
      "Le *nombre dérivé* _f′(_a) est {{la pente de la tangente}} au point d'abscisse _a.",
      'La *fonction dérivée* de _f, notée _f′, est la fonction qui associe à chaque _x {{le nombre dérivé}} en _x.',
      "*Dériver* une fonction, c'est trouver {{sa fonction dérivée}}."
    ],
    r: [
      "La dérivée de _x^{2} est {{2_x}}. Celle de _a_x est {{_a}}. Celle d'une constante est {{0}}.",
      "La dérivée d'une somme est {{la somme des dérivées}}.",
      'Un nombre qui multiplie {{reste en facteur}} : la dérivée de 3_x^{2} est 3 × 2_x = 6_x.',
      'Donc, pour _f(_x) = _a_x^{2} + _b_x + _c : _f′(_x) = {{2_a_x + _b}}.'
    ],
    m: ['Dériver chaque terme séparément.', 'Ajouter les résultats.', "Réduire l'expression."]
  });
  D_('extremum', {
    l: 'Le signe de la dérivée donne les variations de la fonction.',
    d: [
      "Le *maximum* d'une fonction est {{la plus grande valeur}} de _f(_x). Le *minimum* est la plus petite.",
      'Un *extremum* est {{un maximum ou un minimum}}.',
      'Un *tableau de variations* montre le signe de _f′(_x) et {{les variations de _f}}.'
    ],
    r: [
      "Si _f′(_x) est positif sur un intervalle, _f {{est croissante}}. S'il est négatif, _f {{est décroissante}}.",
      "Quand _f′ s'annule {{en changeant de signe}}, _f admet un extremum.",
      "Pour _a_x^{2} + _b_x + _c, c'est un minimum si {{_a est positif}} et un maximum si {{_a est négatif}}."
    ],
    m: [
      'Calculer _f′(_x).',
      'Résoudre _f′(_x) = 0.',
      'Étudier le signe de _f′(_x) et dresser le tableau de variations.',
      "Calculer l'image pour obtenir l'extremum."
    ]
  });
  D_('evol_succ', {
    l: 'Les coefficients se multiplient.',
    d: [
      "Des évolutions sont *successives* quand elles se font {{l'une après l'autre}} : la seconde part du résultat de la première.",
      "Le *taux global* est le taux de l'évolution unique qui donne {{le même résultat}}."
    ],
    r: [
      'Coefficient global = {{produit des coefficients}} multiplicateurs.',
      'Taux global = {{coefficient global − 1}}.',
      "On n'ajoute jamais {{les pourcentages}} d'évolutions successives, car ils ne portent pas sur la même valeur."
    ],
    m: ['Écrire chaque coefficient : 1 + taux ou 1 − taux.', 'Multiplier les coefficients.', 'Retirer 1, puis écrire le résultat en pourcentage.']
  });
  D_('proba_union', {
    l: 'La partie commune A ∩ B est comptée dans A et dans B.',
    d: [
      "L'événement *A ∩ B* (« A inter B ») est réalisé quand {{A et B se réalisent}} tous les deux.",
      "L'événement *A ∪ B* (« A union B ») est réalisé quand {{au moins un des deux}} se réalise.",
      "L'*événement contraire* de A, noté A&#773;, est réalisé {{quand A ne l'est pas}}.",
      'A et B sont *incompatibles* quand ils {{ne peuvent pas se réaliser}} en même temps.'
    ],
    r: ['P(A ∪ B) = {{P(A) + P(B) − P(A ∩ B)}}', 'Si A et B sont incompatibles, alors P(A ∪ B) = {{P(A) + P(B)}}.', 'P(A&#773;) = {{1 − P(A)}}'],
    m: ['Repérer P(A), P(B) et P(A ∩ B).', 'Remplacer dans la formule.', 'Vérifier que le résultat est compris entre 0 et 1.']
  });
  D_('point_moyen', {
    l: 'Le point moyen G est au centre du nuage.',
    d: [
      'Une *série statistique à deux variables* donne {{deux nombres pour chaque}} individu : _x et _y.',
      "Le *nuage de points* est l'ensemble {{des points (_x ; _y)}} placés dans un repère.",
      'Le *point moyen* G est {{le centre du nuage}} : ses coordonnées sont des moyennes.'
    ],
    r: ["L'abscisse de G est {{la moyenne des _x}}.", "L'ordonnée de G est {{la moyenne des _y}}."],
    m: ['Calculer la moyenne des abscisses.', 'Calculer la moyenne des ordonnées.', 'Écrire G(moyenne des _x ; moyenne des _y).']
  });
  D_('vecteurs', {
    l: 'Le vecteur <span class="vec">AB</span> : 4 vers la droite et 3 vers le haut.',
    d: [
      'Un *vecteur* représente {{un déplacement}} : il a une direction, un sens et une longueur.',
      'Le vecteur <span class="vec">AB</span> correspond au déplacement {{de A vers B}}.',
      "La *norme* d'un vecteur est {{sa longueur}}.",
      "Les *coordonnées* d'un vecteur sont le déplacement horizontal {{et le déplacement vertical}}."
    ],
    r: [
      '<span class="vec">AB</span> a pour coordonnées ({{_x<sub>B</sub> − _x<sub>A</sub>}} ; {{_y<sub>B</sub> − _y<sub>A</sub>}}) : arrivée − départ.',
      'Deux vecteurs égaux ont la même direction, {{le même sens}} et la même longueur, donc les mêmes coordonnées.',
      'Pour ajouter deux vecteurs, on {{ajoute leurs coordonnées}}.'
    ],
    m: ["Repérer le point de départ et le point d'arrivée.", 'Soustraire les abscisses, puis les ordonnées.', "Écrire les deux coordonnées dans l'ordre."]
  });
  D_('geo_reco', {
    l: 'En haut, on ajoute 3. En bas, on multiplie par 2.',
    d: [
      'Une *suite* est une liste ordonnée de nombres, {{appelés *termes*}}. Le terme de rang _n se note u~n.',
      "Une suite est *arithmétique* quand on passe d'un terme au suivant en {{ajoutant toujours le même}} nombre, la *raison* _r.",
      "Une suite est *géométrique* quand on passe d'un terme au suivant en {{multipliant toujours par le même}} nombre, la *raison* _q."
    ],
    r: [
      'Suite arithmétique : _u<sub>_n + 1</sub> = {{u~n + _r}}. Les différences sont égales.',
      'Suite géométrique : _u<sub>_n + 1</sub> = {{u~n × _q}}. Les quotients sont égaux.',
      "Si ni les différences ni les quotients ne sont égaux, la suite {{n'est ni l'une}} ni l'autre."
    ],
    m: ['Calculer les différences de termes consécutifs.', 'Si elles changent, calculer les quotients.', 'Conclure.']
  });
  D_('geo_suiv', {
    l: "On multiplie par 3 pour passer d'un terme au suivant.",
    d: [
      "Une suite *géométrique* est une suite où l'on multiplie toujours {{par le même nombre}} pour passer au terme suivant.",
      "Ce nombre s'appelle {{la *raison*}} et se note _q."
    ],
    r: [
      'Pour tout rang _n : _u<sub>_n + 1</sub> = {{u~n × _q}}.',
      '_q = {_u<sub>_n + 1</sub>|u~n} : la raison est {{le quotient de deux}} termes consécutifs.',
      'Avec des termes positifs, la suite est croissante si {{_q est supérieur à 1}} et décroissante si _q est compris entre 0 et 1.'
    ],
    m: ['Diviser un terme par le précédent.', 'Vérifier avec deux autres termes.', 'Multiplier le dernier terme par _q.']
  });
  D_('geo_terme', {
    l: 'De u~1 à u~4, on multiplie 3 fois par la raison.',
    d: [
      'Le *rang* _n est {{le numéro du terme}}. La *raison* _q est le nombre par lequel on multiplie à chaque étape.',
      'La *puissance* _q^{3} est {{le produit de 3 facteurs}} égaux à _q.'
    ],
    r: ['u~n = {{u~1 × _q^{_n − 1}}}', 'De u~1 à u~n, on multiplie par la raison {{_n − 1 fois}}.', 'La puissance se calcule {{avant la multiplication}}.'],
    m: ['Repérer u~1, _q et _n.', 'Calculer _n − 1, puis la puissance.', 'Multiplier par u~1.']
  });
  D_('expo', {
    l: 'La courbe monte si _q &gt; 1 et descend si 0 &lt; _q &lt; 1.',
    d: [
      'La *fonction exponentielle de base _q* est la fonction {{_f(_x) = _q^{_x}}}, où _q est un nombre positif différent de 1.',
      'Dans cette fonction, la variable _x est {{en exposant}}. Elle prend toutes les valeurs, pas seulement des entiers.'
    ],
    r: [
      '_q^{_x} est toujours {{strictement positif}}, et _q^{0} = 1.',
      'La fonction est croissante quand {{_q est supérieur à 1}}.',
      'Elle est décroissante quand {{_q est compris entre 0 et 1}}.',
      '_q^{_a} × _q^{_b} = {{_q^{_a + _b}}}'
    ],
    m: ['Repérer la base _q.', 'La comparer à 1.', 'Conclure sur le sens de variation.']
  });
  D_('logdec', {
    l: "Le logarithme redonne l'exposant.",
    d: [
      "Le *logarithme décimal* d'un nombre positif _a, noté log(_a), est {{l'exposant à donner}} à 10 pour obtenir _a.",
      "Autrement dit, 10^{log(_a)} = _a. La fonction log n'existe que pour {{les nombres positifs}}."
    ],
    r: [
      'log(1) = {{0}}, log(10) = {{1}} et log(10^{_n}) = {{_n}}.',
      'log(_a × _b) = {{log(_a) + log(_b)}} et log(_q^{_x}) = {{_x × log(_q)}}.',
      "L'équation _q^{_x} = _a a pour solution _x = {log(_a)|log(_q)} : on {{divise les deux logarithmes}}."
    ],
    m: ['Isoler la puissance dans un membre.', 'Appliquer log aux deux membres.', 'Diviser par log(_q).']
  });
  D_('derivee3', {
    l: "La dérivée de _x^{3} : l'exposant passe devant, puis il baisse de 1.",
    d: [
      "Une *fonction polynôme de degré 3* s'écrit _f(_x) = {{_a_x^{3} + _b_x^{2} + _c_x + _d}}, avec _a différent de 0.",
      'La *fonction dérivée* _f′ donne, en chaque _x, {{la pente de la tangente}} à la courbe. La *tangente* est la droite qui suit la direction de la courbe en un point.'
    ],
    r: [
      "La dérivée de _x^{3} est {{3_x^{2}}}. Celle de _x^{2} est {{2_x}}. Celle de _x est 1. Celle d'une constante est 0.",
      "La dérivée d'une somme est {{la somme des dérivées}}, et un nombre qui multiplie reste en facteur.",
      "Si _f′(_x) est positif sur un intervalle, _f {{est croissante}}. S'il est négatif, _f est décroissante."
    ],
    m: ['Dériver chaque terme séparément.', 'Ajouter les résultats.', "Étudier le signe de _f′(_x) si l'on cherche les variations."]
  });
  D_('arbre', {
    l: 'Un arbre pondéré : les probabilités sont écrites sur les branches.',
    d: [
      'Un *arbre pondéré* est un schéma où chaque *branche* porte {{une probabilité}}. Le point de départ de plusieurs branches est un *nœud*.',
      "Un *chemin* est une suite de branches {{du départ jusqu'au bout}}.",
      'La *probabilité conditionnelle* P<sub>A</sub>(B) est la probabilité de B {{sachant que A est réalisé}}.',
      'A ∩ B est réalisé quand {{A et B se réalisent}} tous les deux.'
    ],
    r: [
      "La somme des probabilités des branches issues d'un même nœud est {{égale à 1}}.",
      "La probabilité d'un chemin est {{le produit des probabilités}} de ses branches : P(A ∩ B) = P(A) × P<sub>A</sub>(B).",
      "La probabilité d'un événement est {{la somme des probabilités}} des chemins qui y conduisent.",
      'P<sub>A</sub>(B) = {P(A ∩ B)|P(A)}'
    ],
    m: ["Construire l'arbre et compléter les branches.", 'Multiplier le long de chaque chemin.', "Ajouter les chemins qui mènent à l'événement."]
  });
  D_('interets', {
    l: 'Placement A : toujours la même somme. Placement B : une somme qui grandit.',
    d: [
      'Le *capital* est {{la somme placée}} ou empruntée au départ.',
      'Les *intérêts* sont la somme {{que rapporte le placement}}. Le *taux* donne leur pourcentage par an.',
      'Les intérêts sont *simples* quand ils sont calculés {{sur le capital de départ}} seulement.',
      "Ils sont *composés* quand ils s'ajoutent chaque année {{au capital}} et rapportent à leur tour."
    ],
    r: [
      'Intérêts simples : intérêts = {{capital × taux × durée}}. Les capitaux forment une suite arithmétique.',
      'Intérêts composés, après _n années : capital = {{capital de départ × (1 + taux)^{_n}}}. Les capitaux forment une suite géométrique.',
      'La *valeur acquise* est {{le capital plus les intérêts}}.'
    ],
    m: ["Repérer le type d'intérêts.", 'Écrire le taux sous forme décimale.', 'Appliquer la formule.']
  });
  D_('ajustement', {
    l: 'La droite passe au plus près des points et par le point moyen G.',
    d: [
      'Un *nuage de points* représente {{une série à deux variables}} dans un repère.',
      "Une *droite d'ajustement* est une droite qui passe {{au plus près des points}} du nuage. Son équation est _y = _a_x + _b.",
      'Une estimation est une *interpolation* {{entre les valeurs connues}} et une *extrapolation* en dehors.'
    ],
    r: [
      "La droite d'ajustement obtenue par la méthode des moindres carrés passe {{par le point moyen}} G du nuage.",
      "Pour estimer _y, on {{remplace _x}} dans l'équation de la droite.",
      "Pour estimer _x, on remplace _y, puis on {{résout l'équation}}.",
      "Plus R^{2} est {{proche de 1}}, plus l'ajustement est fiable. Le nombre R^{2} s'appelle le *coefficient de détermination*."
    ],
    m: ['Repérer la grandeur connue : _x ou _y.', "La remplacer dans l'équation.", "Calculer ou résoudre, puis conclure avec l'unité."]
  });
})();
C.n_droite = { ...C.b_droite };
CF.n_droite = CF.b_droite;
/* mêmes notions dans l'onglet Brevet */
export const MEME: any = {
  b_fraccomp: 'frac_simpl',
  b_fraccalc: 'frac_add',
  b_fracde: 'frac_quant',
  b_simpl: 'reduire',
  b_valeur: 'substitution',
  b_devfact: 'developper',
  b_equa: 'equations',
  b_pyth: 'pythagore',
  b_conv: 'conversions',
  b_aires: 'aires',
  b_volumes: 'volumes',
  b_proba: 'probas',
  b_freq: 'frequence',
  b_moy: 'moyenne',
  b_med: 'mediane',
  b_prop: 'propor',
  b_evol: 'pourcent'
};
for (const b in MEME) {
  const o: any = C[MEME[b]];
  C[b] = { r: o.r, ex: o.ex, d: o.d, m: o.m };
  CF[b] = CF[MEME[b]];
}

/* place des nouvelles notions dans les parcours */
(() => {
  const ch: any = (c?: any, avant?: any, l?: any) => {
    const u: any = COURSES[c].units.find((u?: any) => u.s.some(([i]: any) => i === avant))!,
      k: any = u.s.findIndex(([i]: any) => i === avant);
    u.s.splice(k, 0, l);
  };
  const six: any = COURSES.sixieme.units;
  six.forEach((u?: any) =>
    u.s.forEach((l?: any) => {
      if (l[0] === 'b_compdec') l[0] = 'n_compdec';
      if (l[0] === 'b_droite') l[0] = 'n_droite';
    })
  );
  const lg: any = six.find((u?: any) => u.s.some(([i]: any) => i === 'n_cercle'))!,
    a: any = lg.s.findIndex(([i]: any) => i === 'b_perim'),
    b: any = lg.s.findIndex(([i]: any) => i === 'n_cercle');
  [lg.s[a], lg.s[b]] = [lg.s[b], lg.s[a]];
  ch('cinquieme', 'rel_add', ['b_compdec', 'Comparer des nombres relatifs']);
  const suite: any = ['n_suite', "Qu'est-ce qu'une suite ?"],
    fct: any = ['n_fonction', "Qu'est-ce qu'une fonction ?"];
  ch('premiere', 'suite_suiv', suite);
  ch('terminale', 'geo_reco', suite);
  ch('troisieme', 'b_fgraph', fct);
  ch('seconde', 'fonctions', fct);
  ch('premiere', 'derivee2', ['n_tangente', 'Tangente et nombre dérivé']);
})();
