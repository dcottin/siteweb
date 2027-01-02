/**
 * Dernière question de « J'applique » : une aide qui met sur la voie sans donner le calcul, et une correction complète
 * (calcul, puis phrase réponse). Une ligne de correction par « / ». Les deux derniers champs remplacent la question d'origine.
 */
import { APPLIQUER } from './ecrire';

const A = (ids: string, aide: string, corr: string, q?: string, r?: number): void => ids.split(' ').forEach((id) => { APPLIQUER[id] = { aide, corr: corr.split(' / ').join('<br>'), ...(q ? { q, r } : {}) }; });

/* ------------------------------ Nombres et opérations ------------------------------ */
A('n_compdec', 'Écrire les trois nombres avec autant de chiffres après la virgule.', '4,8 = 4,80 / 4,80 est plus grand que 4,75 et que 4,08. / Le saut le plus long mesure 4,8 m.');
A('n_droite b_droite', 'Chercher d’abord combien de degrés représente un intervalle.', 'De 20 à 30, il y a 10 °C pour 5 intervalles : un intervalle vaut 2 °C. / 20 + 4 × 2 = 28 / Le thermomètre indique 28 °C.', 'Sur un thermomètre, la distance entre 20 °C et 30 °C est partagée en 5 intervalles égaux. Quelle température lit-on 4 intervalles après 20 °C ?', 28);
A('c_arrond', 'Regarder le chiffre placé juste après la virgule.', 'Le chiffre des dixièmes est 9 : il est supérieur ou égal à 5. / On arrondit à l’unité supérieure. / L’arrondi du prix est 13 €.');
A('decimaux b_calcdec', 'Poser l’addition : aligner les virgules, puis ajouter un zéro si nécessaire.', '12,40 + 3,85 = 16,25');
A('c_dixieme', 'Multiplier par 0,1 revient à prendre le dixième.', '80 × 0,1 = 8 / L’épaisseur des 80 feuilles est 8 mm.');
A('tables', 'Calculer 7 × 10, puis 7 × 2.', '7 × 10 = 70 et 7 × 2 = 14 / 70 + 14 = 84 / Donc 7 × 12 = 84.');
A('n_diveucl', 'Diviser 50 par 8, puis penser aux élèves qui restent.', '50 = 8 × 6 + 2 / Six minibus emmènent 48 élèves. Il reste 2 élèves. / Il faut 7 minibus.');
A('b_fracdec', 'Chercher d’abord la masse qui correspond à un cinquième.', 'Un cinquième de 1 kg, c’est 0,2 kg. / 3 × 0,2 = 0,6 / Le contenu du sac pèse 0,6 kg.');
A('c_quot', 'Le partage est égal : chercher le quotient, sans s’arrêter à la partie entière.', '{5|4} = 1,25 / Chaque famille reçoit 1,25 kg de pommes.');
A('frac_quant b_fracde', 'Chercher d’abord la durée d’un tiers du film.', 'Un tiers de 120 minutes : {120|3} = 40 minutes / Deux tiers : 2 × 40 = 80 / On a vu 80 minutes du film.');
A('c_frac6', 'Chercher combien de parts représente un tiers du gâteau.', 'Un tiers de 12 parts, c’est 4 parts. / 4 + 5 = 9 / On a mangé 9 parts.');
A('conversions b_conv', 'Écrire les deux longueurs dans la même unité.', '3,5 m = 350 cm / {350|50} = 7 / On obtient 7 morceaux.');
A('priorites', 'Chercher l’opération prioritaire.', 'La multiplication est prioritaire : 6 × 0,5 = 3 / 4 + 3 = 7 / On paie 7 €.', 'On achète un sac à 4 € et 6 pommes à 0,50 € l’une. Le prix à payer est 4 + 6 × 0,5. Calculer ce prix, en euros.', 7);
A('b_divis', 'Chercher combien de fois 9 est contenu dans 135.', '1 + 3 + 5 = 9 : 135 est divisible par 9. / {135|9} = 15 / On remplit 15 sachets.');
A('b_carres', 'L’aire d’un carré est le carré de son côté.', '9^{2} = 9 × 9 = 81 / L’aire de l’écran est 81 cm².');
A('c_divdec', 'Multiplier les deux nombres par 100 pour diviser par un nombre entier.', '{2|0,25} = {200|25} = 8 / On remplit 8 sachets.');
A('b_compdec', 'Le plongeur le plus profond a la plus petite altitude.', 'Les trois altitudes sont négatives : la plus petite est celle qui est la plus éloignée de zéro. / −12 est plus petit que −9 et que −4,5. / Le plongeur le plus profond est à −12 m.');
A('rel_add', 'Partir de −4 sur le thermomètre et se déplacer vers le haut.', '−4 + 9 = 5 / La nouvelle température est 5 °C.');
A('b_repere', 'Un déplacement vers la droite change le premier nombre du couple.', '1 + 5 = 6 / L’abscisse du drone est 6 et son ordonnée reste égale à 4.');
A('frac_simpl b_fraccomp', 'Écrire {2|3} avec le dénominateur 12.', '{2|3} = {2 × 4|3 × 4} = {8|12} / Il faut 8 parts.');
A('frac_add b_fraccalc', 'Convertir chaque fraction d’heure en minutes.', '{1|2} h = 30 min et {1|4} h = 15 min / 30 + 15 = 45 / La marche dure 45 minutes, soit {3|4} h.');
A('b_ecritures', 'Chercher une fraction égale qui a pour dénominateur 100.', '{2|5} = {2 × 20|5 × 20} = {40|100} / 40 % des élèves viennent à pied.');
A('rel_mul', 'Un produit de deux nombres négatifs est positif.', '(−4) × (−5) = 20 / Il y a 5 minutes, le réservoir contenait 20 litres de plus.', 'Le volume d’eau d’un réservoir varie de −4 litres par minute. Calculer (−4) × (−5) pour trouver combien de litres il contenait en plus 5 minutes plus tôt.', 20);
A('n_premiers', 'Diviser 45 par 3, puis encore par 3.', '3 × 3 = 9 / {45|9} = 5 / 45 = 3 × 3 × 5. Le nombre cherché est 5.', 'La décomposition de 45 en facteurs premiers est 3 × 3 × … Quel nombre premier manque ?', 5);
A('n_fracmul', 'Prendre le quart de la moitié, c’est multiplier deux fractions.', '{1|4} × {1|2} = {1|8} / {1|8} = 0,125 / Les tomates occupent 0,125 du jardin, soit 12,5 %.');
A('puissances', 'Le nombre de branches est multiplié par 3 à chaque étape.', '3 × 3 × 3 = 3^{3} = 27 / Il y a 27 branches après la troisième étape.', 'Un flocon a 1 branche. À chaque étape du dessin, chaque branche est remplacée par 3 branches plus petites. Combien y a-t-il de branches après 3 étapes ?', 27);
A('b_scien', 'Compter de combien de rangs la virgule se déplace entre 3,84 et 384 000.', '384 000 = 3,84 × 100 000 / 100 000 = 10^{5} / L’exposant est 5.', 'La Lune est à environ 384 000 km de la Terre. On écrit cette distance en notation scientifique, sous la forme 3,84 × 10^{_n}. Trouver l’exposant _n.', 5);
A('c_irred', 'Écrire la liste des diviseurs de 20, puis celle des diviseurs de 30.', 'Diviseurs de 20 : 1, 2, 4, 5, 10 et 20 / Diviseurs de 30 : 1, 2, 3, 5, 6, 10, 15 et 30 / Le plus grand diviseur commun est 10. En divisant par 10, {20|30} = {2|3}.', 'On veut rendre la fraction {20|30} irréductible en une seule étape. Par quel nombre faut-il diviser le numérateur et le dénominateur ?', 10);
A('c_pneg', 'L’exposant négatif donne un nombre plus petit que 1.', '10^{−4} = {1|10 000} = 0,0001');

/* ------------------------------ Calcul littéral ------------------------------ */
A('substitution', 'Remplacer _x par le nombre de sorties, puis respecter les priorités.', '3 × 5 + 12 = 15 + 12 = 27 / Les 5 sorties coûtent 27 €.');
A('b_valeur', 'Remplacer _n par 8, puis respecter les priorités.', '4 × 8 − 5 = 32 − 5 = 27 / L’expression vaut 27.', 'Une expression est égale à 4_n − 5. Calculer sa valeur pour _n = 8.', 27);
A('reduire b_simpl', 'Compter les barres de longueur _x, puis les centimètres qui restent.', 'Longueur totale : _x + 4 + _x + 2 = 2_x + 6 / Pour _x = 10 : 2 × 10 + 6 = 26 / Les deux planches mesurent 26 cm en tout.', 'On met bout à bout deux planches de longueurs _x + 4 et _x + 2, en centimètres. Réduire la somme, puis calculer la longueur totale pour _x = 10.', 26);
A('developper', 'Distribuer 6 à 100 et à 3.', '6 × (100 + 3) = 6 × 100 + 6 × 3 = 600 + 18 = 618');
A('b_devfact', 'Chercher le facteur commun aux deux produits.', '7 × 48 + 7 × 52 = 7 × (48 + 52) = 7 × 100 = 700', 'Calculer 7 × 48 + 7 × 52 en mettant 7 en facteur.', 700);
A('c_eq5', 'Chercher le nombre qui, augmenté de 8, donne 15.', '_x = 15 − 8 = 7 / Vérification : 7 + 8 = 15 / La solution est 7.');
A('equations b_equa', 'Noter _x le prix d’une place, puis écrire l’équation.', '4_x + 6 = 38 / 4_x = 38 − 6 = 32 / _x = {32|4} = 8 / Une place coûte 8 €.');
A('n_dbl', 'Écrire les quatre produits, puis les ajouter.', '(10 + 2)(10 + 3) = 10 × 10 + 10 × 3 + 2 × 10 + 2 × 3 / = 100 + 30 + 20 + 6 = 156');
A('c_ident', 'Écrire 21 = 20 + 1 et 19 = 20 − 1.', '21 × 19 = (20 + 1)(20 − 1) = 20^{2} − 1^{2} / = 400 − 1 = 399', 'Calculer 21 × 19 avec l’identité remarquable (_a + _b)(_a − _b) = _a^{2} − _b^{2}.', 399);
A('n_nul', 'Un produit est nul quand un de ses facteurs est nul : résoudre deux équations.', '_x − 3 = 0 donne _x = 3. / _x − 11 = 0 donne _x = 11. / La plus grande solution est 11.');
A('b_vocab', 'Calculer d’abord la somme.', '7 + 5 = 12 / 2 × 12 = 24 / Le double de la somme est 24.');
A('c_motif', 'Il y a 2 crochets au départ, puis le même nombre de fanions pour chaque mètre.', '2 + 6 × 5 = 2 + 30 = 32 / Il y a 32 objets.', 'Une guirlande a 2 crochets. On accroche 5 fanions par mètre. Combien d’objets, crochets et fanions, compte une guirlande de 6 m ?', 32);
A('b_prog', 'Remonter le programme à l’envers, avec les opérations contraires.', '42 + 3 = 45 / {45|5} = 9 / Le nombre de départ est 9.');
A('b_instr', 'Après un tour complet, le robot a tourné de 360°.', '{360|8} = 45 / Le robot tourne de 45° à chaque sommet.');

/* ------------------------------ Géométrie plane ------------------------------ */
A('b_codage', 'Des côtés qui portent le même code ont la même longueur.', '3 × 7 = 21 / Le périmètre du triangle est 21 cm.');
A('b_angles', 'À plat, l’écran et le clavier forment un angle plat.', 'Un angle plat mesure 180°. / 180 − 115 = 65 / On peut encore ouvrir l’ordinateur de 65°.');
A('c_media', 'Un point de la médiatrice est à égale distance des deux extrémités du segment.', 'M est sur la médiatrice de [AB], donc MA = MB. / MA = 8,5 cm');
A('n_symaxe', 'L’axe passe au milieu du segment qui joint les deux points.', 'Le point et son symétrique sont à la même distance de l’axe. / 2 × 4,5 = 9 / La distance entre les deux points est 9 cm.');
A('c_tri6', 'Les deux angles à la base sont égaux et la somme des trois angles est 180°.', '180 − 40 = 140 / {140|2} = 70 / Chaque angle à la base mesure 70°.');
A('n_parall', 'Repérer la position des deux angles par rapport à la sécante.', 'Les deux droites sont parallèles, donc les angles correspondants sont égaux. / L’angle correspondant mesure 72°.');
A('b_somang', 'Les deux angles du bas sont égaux et la somme des trois angles est 180°.', '180 − 100 = 80 / {80|2} = 40 / Chacun des deux autres angles mesure 40°.');
A('c_ineg', 'Dans un triangle, un côté est plus court que la somme des deux autres.', '6 + 9 = 15 : le troisième côté mesure moins de 15 cm. / La plus grande longueur entière possible est 14 cm.');
A('c_symc', 'O est le milieu du segment [AB].', '{11|2} = 5,5 / OA mesure 5,5 cm.');
A('b_transfo', 'Une translation ne change pas les longueurs.', 'La figure et son image ont les mêmes longueurs, donc le même périmètre. / Le périmètre de l’image est 24 cm.', 'Une figure a un périmètre de 24 cm. On trace son image par une translation. Quel est le périmètre de l’image, en cm ?', 24);
A('n_parallelo', 'Aire d’un parallélogramme = base × hauteur', '5 × 2,4 = 12 / L’aire de la place est 12 m².', 'Une place de parking a la forme d’un parallélogramme. Sa base mesure 5 m et sa hauteur 2,4 m. Calculer son aire, en m².', 12);
A('c_quadpart', 'Penser à la propriété des diagonales d’un rectangle.', 'Les diagonales d’un rectangle ont la même longueur. / BD = AC = 13 cm');
A('pythagore b_pyth', 'L’échelle est l’hypoténuse d’un triangle rectangle.', 'Longueur^{2} = 5^{2} + 12^{2} = 25 + 144 = 169 / 13^{2} = 169, donc la longueur est 13. / L’échelle mesure 13 dm.');
A('l_pythrec', 'Le carré du plus grand côté doit être égal à la somme des carrés des deux autres.', '6^{2} + 8^{2} = 36 + 64 = 100 / 10^{2} = 100 / Le troisième côté doit mesurer 10 cm.', 'Deux côtés d’un triangle mesurent 6 cm et 8 cm. Le troisième côté est le plus long. Quelle longueur doit-il avoir pour que le triangle soit rectangle, en cm ?', 10);
A('c_racine', 'Chercher le nombre positif dont le carré est 1,44.', '1,2 × 1,2 = 1,44, donc √1,44 = 1,2. / Le côté de la table mesure 1,2 m.');
A('b_cos', 'La distance cherchée est le côté adjacent à l’angle de 60°. L’échelle est l’hypoténuse.', 'cos(60°) = {distance|5} / Distance = 5 × 0,5 = 2,5 / Le pied de l’échelle est à 2,5 m du mur.', 'Une échelle de 5 m fait un angle de 60° avec le sol. Calculer la distance entre son pied et le mur, en mètres, avec cos(60°) = 0,5.', 2.5);
A('c_egaux', 'Écrire quel côté de DEF correspond à chaque côté de ABC.', 'B correspond à E et C correspond à F : le côté [EF] correspond à [BC]. / EF = BC = 7,5 cm');
A('n_agr', 'Les dimensions sont multipliées trois fois par 3 : longueur, largeur et hauteur.', '3 × 3 × 3 = 3^{3} = 27 / Le volume est multiplié par 27.');
A('c_threc', 'Les droites sont parallèles quand les deux quotients sont égaux.', '{AM|AB} = {10|50} = 0,2 / Il faut {AN|70} = 0,2, donc AN = 0,2 × 70 = 14. / AN doit mesurer 14.', 'M est un point de [AB] et N un point de [AC]. AB = 50, AC = 70 et AM = 10. Quelle doit être la longueur AN pour que (MN) et (BC) soient parallèles ?', 14);
A('trigo_long', '[AB] est le côté opposé à l’angle en C et [AC] est l’hypoténuse.', 'sin(40°) = {AB|AC} = {AB|20} / AB = 20 × 0,64 = 12,8 / AB mesure environ 12,8 cm.');
A('trigo_angle', '[AB] est le côté opposé à l’angle en C et [BC] est le côté adjacent.', 'tan(C) = {AB|BC} = {7|7} = 1 / tan(45°) = 1, donc l’angle en C mesure 45°.');
A('c_sembl', 'Toutes les longueurs sont multipliées par le même nombre.', '8 × 2,5 = 20 / Le côté du grand triangle mesure 20 cm.', 'Deux triangles sont semblables. Le grand triangle est un agrandissement du petit, de coefficient 2,5. Un côté du petit mesure 8 cm. Combien mesure le côté correspondant du grand, en cm ?', 20);
A('c_homo', 'Une homothétie de rapport 3 multiplie toutes les longueurs par 3.', '2,5 × 3 = 7,5 / L’image du segment mesure 7,5 cm.');

/* ------------------------------ Grandeurs et espace ------------------------------ */
A('c_aire6', 'Aire d’un rectangle = longueur × largeur', '2 × 1,5 = 3 / L’aire de la table est 3 m².');
A('n_cercle', 'Longueur du cercle = π × diamètre', '3,14 × 100 = 314 / Le bord de la table mesure environ 314 cm.');
A('b_durees', 'Aller d’abord jusqu’à 10 h, puis jusqu’à 11 h.', 'De 9 h 50 à 10 h : 10 min / De 10 h à 11 h : 60 min / De 11 h à 11 h 15 : 15 min / 10 + 60 + 15 = 85 / Le trajet dure 85 minutes.');
A('b_solides', 'Compter les arêtes de la base, puis celles qui montent vers le sommet.', 'La base carrée a 4 arêtes. Quatre autres arêtes rejoignent le sommet. / 4 + 4 = 8 / Il faut 8 pailles.');
A('c_cubes', 'Compter les cubes d’un étage, puis multiplier par le nombre d’étages.', '5 × 6 = 30 cubes de 1 cm³ / Le volume de la boîte est 30 cm³.');
A('b_perim', 'Ajouter la longueur et la largeur, puis doubler.', '2 × (15 + 8) = 2 × 23 = 46 / Il faut 46 m de clôture.');
A('aires b_aires', 'L’aire d’un triangle est la moitié du produit base × hauteur.', '{3 × 4|2} = 6 / L’aire de la voile est 6 m².');
A('c_patron', 'La plus grande face est un rectangle formé par les deux plus grandes dimensions.', '5 × 4 = 20 / L’aire de la plus grande face est 20 cm².');
A('volumes b_volumes', 'Volume = aire de la base × hauteur. Penser ensuite au lien entre dm³ et litre.', '8 × 5 = 40 dm³ / 1 dm³ = 1 L / L’aquarium contient 40 litres d’eau.');
A('b_convav', 'Un carré de 1 m de côté contient 10 rangées de 10 carrés de 1 dm de côté.', '1 m² = 100 dm² / 2 × 100 = 200 / L’aire de la nappe est 200 dm².');
A('n_pyram', 'Le volume d’une pyramide est le tiers du produit aire de la base × hauteur.', '{6 × 2|3} = 4 / Le volume de la tente est 4 m³.');
A('c_pave', 'L’altitude est le troisième nombre du triplet.', '5 − 2 = 3 / La nouvelle altitude de l’oiseau est 3 m.');
A('c_boule', 'Une boule occupe les deux tiers du cylindre qui la contient exactement.', '{2|3} × 300 = 200 / Le volume de la boule est 200 cm³.');
A('l_sections', 'La section est une réduction de la base. Chercher son coefficient.', 'À mi-hauteur, le coefficient de réduction est 0,5. / 12 × 0,5 = 6 / Le côté du carré obtenu mesure 6 cm.');
A('c_sphere', 'L’équateur est le parallèle de latitude 0°.', 'Le rayon qui va vers le pôle est perpendiculaire au plan de l’équateur. / 90 − 0 = 90 / L’écart de latitude est 90°.');
A('vitesse', 'Convertir la durée en heures, puis diviser la distance par la durée.', '1 h 30 min = 1,5 h / {150|1,5} = 100 / La vitesse moyenne du train est 100 km/h.');
A('c_compo', 'Une vitesse en km/h est un nombre de kilomètres pour une heure.', '{45|3} = 15 / La vitesse moyenne du cycliste est 15 km/h.');
A('n_ratio', 'Il faut 3 seaux de sable pour 1 seau de ciment.', '{12|3} = 4 / Il faut 4 seaux de ciment.');

/* ------------------------------ Proportionnalité et pourcentages ------------------------------ */
A('propor b_prop', 'Chercher d’abord la masse de pâtes pour 2 personnes.', '{300|2} = 150 : il faut 150 g pour 2 personnes. / 10 = 5 × 2 et 5 × 150 = 750 / Il faut 750 g de pâtes.');
A('b_recprop', 'Chercher le prix de 5 photos à partir des deux prix connus.', '3 + 2 = 5 et 0,60 + 0,40 = 1 : les 5 photos coûtent 1 €. / 15 = 3 × 5 / Les 15 photos coûtent 3 €.', 'Le prix des photos est proportionnel à leur nombre. Trois photos coûtent 0,60 € et deux photos coûtent 0,40 €. Combien coûtent 15 photos, en euros ?', 3);
A('c_echelle', 'À cette échelle, 1 cm sur le plan représente 50 cm en réalité.', '4 × 50 = 200 cm / 200 cm = 2 m / La hauteur réelle de la porte est 2 m.');
A('pourcent b_evol', 'Calculer d’abord le montant de la réduction.', '25 % de 80 € : {25|100} × 80 = 20 € / 80 − 20 = 60 / Le nouveau prix est 60 €.', 'Un casque coûte 80 €. Le magasin baisse ce prix de 25 %. Calculer le nouveau prix, en euros.', 60);
A('c_depend', 'Calculer d’abord le volume qui s’écoule en 10 minutes.', '4 × 10 = 40 : il s’écoule 40 L. / 50 − 40 = 10 / Il reste 10 L dans le bassin.');
A('coef_mult', 'Une hausse de 4 % correspond à 104 % du prix de départ.', 'Coefficient multiplicateur : 1 + {4|100} = 1,04 / 500 × 1,04 = 520 / Le nouveau loyer est 520 €.');
A('evolution', 'Calculer la variation, puis la diviser par la valeur de départ.', '10 000 − 8 000 = 2 000 / {2 000|8 000} = 0,25 = 25 % / Le nombre d’habitants a augmenté de 25 %.');
A('evol_succ', 'Chercher le coefficient multiplicateur de chaque évolution.', 'Hausse de 10 % : × 1,1. Baisse de 10 % : × 0,9. / 200 × 1,1 × 0,9 = 198 / Le prix final est 198 €.');
A('tva', 'Le prix TTC est égal au prix HT multiplié par 1,2.', '{60|1,2} = 50 / Le prix HT de l’outil est 50 €.');
A('l_prix', 'La marge est la différence entre le prix de vente et le prix d’achat.', '45 − 30 = 15 / La marge est 15 €.');
A('l_intsimp', 'Calculer les intérêts d’une année, puis ceux de trois années.', 'Intérêts d’une année : 500 × 0,02 = 10 € / 3 × 10 = 30 / Les intérêts sont de 30 € après 3 ans.');
A('l_couts', 'Chercher la quantité pour laquelle la recette est égale au coût total.', 'Coût total : _q + 40. Recette : 3_q. / 3_q = _q + 40 / 2_q = 40, donc _q = 20. / Il faut vendre 20 objets.', 'Une production a 40 € de coûts fixes et 1 € de coût variable par objet. Chaque objet est vendu 3 €. Combien d’objets faut-il vendre pour que la recette soit égale au coût total ?', 20);
A('interets', 'Le capital est multiplié par 1,05 chaque année.', '2 000 × 1,05^{2} = 2 000 × 1,1025 = 2 205 / Le capital est 2 205 € après 2 ans.');
A('l_taux', 'Chercher le nombre positif dont le carré est 1,21.', '1,1^{2} = 1,21 : le coefficient annuel moyen est 1,1. / 1,1 − 1 = 0,1 = 10 % / Le taux annuel moyen est 10 %.');
A('l_emprunt', 'Calculer la somme de toutes les mensualités, puis la comparer au montant emprunté.', '24 × 110 = 2 640 € / 2 640 − 2 500 = 140 / L’emprunt coûte 140 €.');

/* ------------------------------ Statistiques et probabilités ------------------------------ */
A('b_graph', 'Lire la valeur de chaque barre sur l’axe, pas sa hauteur.', '145 − 130 = 15 / L’écart est 15.', 'L’axe vertical d’un diagramme commence à 100. Une barre s’arrête à 130 et une autre à 145. Calculer l’écart entre les deux valeurs.', 15);
A('n_hasard', 'Compter les cas favorables, puis les cas possibles.', 'Il y a 3 secteurs gagnants sur 10. / {3|10} = 0,3 / La probabilité de gagner est 0,3.', 'Une roue est partagée en 10 secteurs identiques, dont 3 sont gagnants. Calculer la probabilité de gagner, en écriture décimale.', 0.3);
A('moyenne b_moy', 'Ajouter les quatre durées, puis diviser par le nombre de trajets.', '20 + 25 + 15 + 40 = 100 / {100|4} = 25 / La durée moyenne est 25 minutes.');
A('frequence b_freq', 'Diviser l’effectif par l’effectif total.', '{20|80} = 0,25 = 25 % / La fréquence est 25 %.', 'Sur 80 clients, 20 paient en espèces. Calculer la fréquence des clients qui paient en espèces, en pourcentage.', 25);
A('c_circ', 'Le disque entier représente 40 élèves et mesure 360°.', '{10|40} × 360 = 90 / L’angle du secteur est 90°.', 'Sur 40 élèves, 10 jouent d’un instrument. Dans un diagramme circulaire, calculer l’angle du secteur qui les représente, en degrés.', 90);
A('probas b_proba', 'Compter les billes favorables, puis toutes les billes.', '3 + 9 = 12 billes en tout / {3|12} = {1|4} = 0,25 / La probabilité de tirer une bille verte est 0,25.', 'Un sac contient 3 billes vertes et 9 billes noires, identiques au toucher. On tire une bille au hasard. Calculer la probabilité de tirer une bille verte, en écriture décimale.', 0.25);
A('mediane b_med', 'Les sept valeurs sont rangées : chercher celle du milieu.', 'Il y a 7 valeurs. La 4^{e} a trois valeurs avant elle et trois valeurs après elle. / La médiane est 70 €.', 'Voici sept salaires pour une journée de travail, en euros : 60 ; 62 ; 65 ; 70 ; 74 ; 80 ; 300. Quelle est la médiane ?', 70);
A('moy_pond', 'Multiplier chaque note par le nombre d’élèves qui l’ont obtenue.', '3 × 8 + 7 × 14 = 24 + 98 = 122 / 3 + 7 = 10 élèves / {122|10} = 12,2 / La moyenne est 12,2.', 'À un contrôle, 3 élèves ont 8 sur 20 et 7 élèves ont 14 sur 20. Calculer la moyenne de ces notes.', 12.2);
A('c_contr', 'La somme des probabilités d’un événement et de son contraire est 1.', '1 − 0,15 = 0,85 / La probabilité que le bus ne soit pas en retard est 0,85.');
A('l_classes', 'Partager l’intervalle de 0 à 50 en 5 parts égales.', '{50|5} = 10 / Chaque classe a une largeur de 10.');
A('l_fluct', 'Diviser le nombre de « 6 » par le nombre de lancers.', '{12|60} = 0,2 / La fréquence du 6 est 0,2. / Elle est proche de la probabilité {1|6} ≈ 0,17, sans lui être égale.');
A('n_deux', 'Pour chaque résultat du premier dé, compter les résultats du second.', '6 × 6 = 36 / Il y a 36 couples possibles.', 'On lance un dé bleu et un dé rouge à six faces. Combien y a-t-il de couples de résultats possibles ?', 36);
A('l_quart', 'Le premier quartile laisse au moins un quart des valeurs avant lui ou à son niveau.', '{20|4} = 5 / Le premier quartile est la 5^{e} valeur de la série rangée.');
A('l_ecart', 'L’étendue est la différence entre la plus grande et la plus petite valeur.', '19 − 7 = 12 / L’étendue des températures est 12 °C.');
A('point_moyen', 'L’ordonnée du point moyen est la moyenne des ordonnées.', '{4 + 9 + 11|3} = {24|3} = 8 / L’ordonnée du point moyen est 8.');
A('ajustement', 'Remplacer _x par 10 dans l’équation de la droite.', '_y = 6 × 10 + 15 = 75 / L’estimation est 75.');
A('tab_ajust', 'Remplacer _x par 12 dans l’équation de la droite.', '_y = 1,5 × 12 + 20 = 18 + 20 = 38 / L’estimation est 38.');
A('l_modele', 'Remplacer _x par 5. Le carré est calculé en premier.', '_y = 2 × 5^{2} + 3 = 2 × 25 + 3 = 53 / L’estimation est 53.', 'On utilise le modèle _y = 2_x^{2} + 3. Calculer l’estimation de _y pour _x = 5.', 53);

/* ------------------------------ Fonctions ------------------------------ */
A('n_fonction', '_g(4) est le prix de 4 places.', '_g(4) = 4 × 9 = 36 / Les 4 places coûtent 36 €.', '_g(_x) est le prix, en euros, de _x places de cinéma à 9 € l’une. Calculer _g(4).', 36);
A('b_fgraph', 'Un antécédent de 4 est l’abscisse d’un point d’ordonnée 4.', 'Les points (1 ; 4) et (6 ; 4) ont pour ordonnée 4. / 1 et 6 sont deux antécédents de 4. On en connaît 2.');
A('fonctions', 'Remplacer _x par 6 dans l’expression.', '_f(6) = 5 × 6 − 4 = 30 − 4 = 26 / L’image de 6 est 26.', 'La fonction _f est définie par _f(_x) = 5_x − 4. Calculer l’image de 6.', 26);
A('n_lin', 'Chercher par quel nombre la fonction multiplie 5 pour obtenir 20.', '{20|5} = 4, donc _f(_x) = 4_x. / _f(8) = 4 × 8 = 32');
A('affine_coef', 'Calculer le prix des 6 mois, puis ajouter l’inscription.', '_f(6) = 15 × 6 + 20 = 90 + 20 = 110 / Le prix de 6 mois est 110 €.');
A('l_ineq', 'Comparer le prix de _x entrées avec le forfait et sans le forfait.', '10 + 2_x < 4_x / 10 < 2_x, donc _x > 5. / Le forfait est moins cher à partir de 6 entrées.', 'Un forfait coûte 10 €, puis 2 € par entrée. Sans forfait, une entrée coûte 4 €. À partir de combien d’entrées le forfait est-il moins cher ?', 6);
A('l_syst', 'Au point d’intersection, les deux droites ont la même ordonnée.', '3_x = _x + 6 / 2_x = 6, donc _x = 3. / L’abscisse du point d’intersection est 3.', 'Les droites d’équations _y = _x + 6 et _y = 3_x se coupent en un point. Calculer l’abscisse de ce point.', 3);
A('l_varia', 'Le maximum est la plus grande valeur atteinte par la fonction.', 'La fonction monte jusqu’à 9, puis elle redescend. / Son maximum est 9.', 'Les valeurs d’une fonction augmentent de 2 à 9, puis diminuent de 9 à 4. Quel est son maximum ?', 9);
A('l_resg', 'Les solutions sont les abscisses des points communs.', 'Chaque point commun donne une solution. / L’équation a 3 solutions.', 'La courbe de _f et la droite d’équation _y = 2 ont 3 points communs. Combien de solutions l’équation _f(_x) = 2 a-t-elle ?', 3);
A('fct_sens', 'Calculer la longueur brûlée en 6 heures.', '2 × 6 = 12 : la bougie perd 12 cm. / 20 − 12 = 8 / Elle mesure 8 cm après 6 heures.');
A('l_carre', 'Deux nombres opposés ont le même carré.', '7^{2} = 49 et (−7)^{2} = 49 / Le nombre négatif est −7.', 'L’équation _x^{2} = 49 a deux solutions. L’une est 7. Quelle est l’autre ?', -7);
A('poly_image', 'Remplacer _x par 9 et commencer par le carré.', '_f(9) = 9^{2} + 3 × 9 = 81 + 27 = 108 / La distance d’arrêt est 108 m.', 'Une distance d’arrêt, en mètres, est donnée par _f(_x) = _x^{2} + 3_x. Calculer cette distance pour _x = 9.', 108);
A('l_racines', 'Un produit est nul quand un de ses facteurs est nul.', '_x − 3 = 0 donne _x = 3. / _x − 8 = 0 donne _x = 8. / La plus grande racine est 8.');
A('l_fg', 'La solution se lit sur l’axe des abscisses.', 'Au point commun (6 ; 11), on a _f(6) = _g(6) = 11. / Une solution de l’équation est 6.', 'Les courbes de _f et de _g se coupent au point de coordonnées (6 ; 11). Donner une solution de l’équation _f(_x) = _g(_x).', 6);
A('n_tangente', 'Le nombre dérivé est le coefficient directeur de la tangente.', '{6|2} = 3 / Le nombre dérivé en ce point est 3.', 'Sur une tangente, l’ordonnée augmente de 6 quand l’abscisse augmente de 2. Calculer le nombre dérivé en ce point.', 3);
A('l_eqtan', 'Le point de coordonnées (2 ; 5) appartient à la tangente.', '5 = 3 × 2 + _p / _p = 5 − 6 = −1 / L’équation de la tangente est _y = 3_x − 1.', '_f(2) = 5 et _f′(2) = 3. La tangente au point d’abscisse 2 a pour équation _y = 3_x + _p. Calculer _p.', -1);
A('derivee2', 'Le coefficient directeur de la tangente est la valeur de la dérivée.', '_f′(_x) = 2_x / _f′(7) = 2 × 7 = 14 / Le coefficient directeur est 14.', 'On donne _f(_x) = _x^{2}. Calculer le coefficient directeur de la tangente au point d’abscisse 7.', 14);
A('l_signe', 'Résoudre l’équation _f′(_x) = 0.', '3_x − 15 = 0 / 3_x = 15, donc _x = 5. / La dérivée est nulle pour _x = 5.');
A('extremum', 'Le maximum est atteint quand la dérivée est nulle et change de signe.', '−2_x + 12 = 0 / 2_x = 12, donc _x = 6. / Le bénéfice est maximal pour _x = 6.', 'Un bénéfice est donné par _f(_x) = −_x^{2} + 12_x. Sa dérivée est _f′(_x) = −2_x + 12. Pour quelle valeur de _x le bénéfice est-il maximal ?', 6);
A('l_inverse', 'L’inverse d’un nombre est le quotient de 1 par ce nombre.', '{1|4} = 0,25 / L’inverse de 4 est 0,25.');
A('derivee3', 'Calculer d’abord la fonction dérivée de _x^{3}.', '_f′(_x) = 3_x^{2} / _f′(4) = 3 × 4^{2} = 3 × 16 = 48', 'On donne _f(_x) = _x^{3}. Calculer _f′(4).', 48);
A('l_degre3', 'La fonction est croissante quand la dérivée est positive.', 'Avant 2, la dérivée est positive : _f est croissante. / Après 2, la dérivée est négative : _f est décroissante. / Le maximum local est atteint pour _x = 2.');
A('expo', 'Le nombre d’abonnés est multiplié deux fois par 1,1.', '1 000 × 1,1^{2} = 1 000 × 1,21 = 1 210 / La page a 1 210 abonnés après 2 mois.');
A('logdec', 'Écrire 100 000 sous la forme d’une puissance de 10.', '100 000 = 10^{5} / log(100 000) = log(10^{5}) = 5');
A('l_expineq', 'Écrire 10 000 sous la forme d’une puissance de 10.', '10 000 = 10^{4} / 10^{_x} = 10^{4}, donc _x = 4.', 'Résoudre l’équation 10^{_x} = 10 000.', 4);

/* ------------------------------ Suites ------------------------------ */
A('n_suite', '_u~3 est le troisième terme de la suite.', '_u~1 = 12, _u~2 = 9 et _u~3 = 15. / Le troisième terme est 15.');
A('geo_reco', 'Chercher par quel nombre on passe d’un terme au suivant.', '{21|7} = 3 et {63|21} = 3 : la raison est 3. / 63 × 3 = 189 / Le terme suivant est 189.');
A('geo_suiv', 'Calculer d’abord le nombre de bactéries après 1 heure.', 'Après 1 heure : 200 × 3 = 600 / Après 2 heures : 600 × 3 = 1 800 / La culture contient 1 800 bactéries.');
A('geo_terme', 'De _u~1 à _u~6, on multiplie cinq fois par la raison.', '_u~6 = _u~1 × 2^{5} = 3 × 32 = 96', 'Une suite géométrique a pour premier terme _u~1 = 3 et pour raison 2. Calculer _u~6.', 96);
A('l_qsomme', 'Calculer les quatre premiers termes, puis leur somme.', 'Les termes sont 3, 6, 12 et 24. / 3 + 6 + 12 + 24 = 45 / La somme des quatre premiers termes est 45.', 'Une suite géométrique a pour premier terme _u~1 = 3 et pour raison 2. Calculer la somme de ses 4 premiers termes.', 45);

/* ------------------------------ Trigonométrie et vecteurs ------------------------------ */
A('l_cercle', 'Retirer un tour complet.', '390 − 360 = 30 / La nacelle est au même endroit qu’après 30°.', 'Une grande roue fait un tour complet en tournant de 360°. Après 390°, la nacelle est au même endroit qu’après un angle plus petit que 360°. Quel est cet angle, en degrés ?', 30);
A('l_angass', 'Chercher le lien entre 160° et 20°.', '160 = 180 − 20 et sin(180° − _x) = sin(_x). / sin(160°) = sin(20°) ≈ 0,34');
A('vecteurs', 'Soustraire l’abscisse de A à celle de B.', '8 − 3 = 5 / L’abscisse du vecteur est 5.', 'On donne A(3 ; 1) et B(8 ; 6). Calculer l’abscisse du vecteur d’origine A et d’extrémité B.', 5);
A('l_colin', 'Chercher par quel nombre on multiplie 3 pour obtenir 12.', '{12|3} = 4 / _y = −2 × 4 = −8', 'Les vecteurs de coordonnées (3 ; −2) et (12 ; _y) sont colinéaires. Calculer _y.', -8);
A('l_espace', 'Ajouter les carrés des trois coordonnées.', '2^{2} + 3^{2} + 6^{2} = 4 + 9 + 36 = 49 / √49 = 7 / La norme du vecteur est 7.');
A('l_eqtrig', 'Deux angles supplémentaires ont le même sinus.', 'sin(180° − _x) = sin(_x) / 180 − 40 = 140 / L’autre solution est 140°.', 'Entre 0° et 180°, l’équation sin(_x) = sin(40°) a deux solutions. L’une est 40°. Calculer l’autre, en degrés.', 140);

/* ------------------------------ Algorithmique ------------------------------ */
A('py_var', 'Lire les lignes dans l’ordre et noter la valeur de chaque variable.', 'a vaut 12. / b vaut 12 − 5 = 7. / Le programme affiche 7.');
A('py_si', 'Chercher d’abord si la condition « x est inférieur à 5 » est vraie.', '7 n’est pas inférieur à 5 : le programme exécute la partie « sinon ». / 7 + 20 = 27 / Le programme affiche 27.');
A('l_python', 'Chercher de combien S augmente pendant les 6 tours.', '6 × 3 = 18 / 2 + 18 = 20 / S vaut 20 à la fin.');
A('py_fonc', 'Le nombre écrit entre parenthèses remplace x.', 'f(6) = 5 × 6 − 4 = 30 − 4 = 26 / La fonction renvoie 26.', 'Une fonction Python f(x) renvoie 5 * x - 4. Quelle valeur renvoie f(6) ?', 26);
A('l_listes', 'Écrire la valeur de S après chaque tour.', 'S vaut 30, puis 40, puis 50, puis 60. / 60 n’est pas inférieur à 60 : la boucle s’arrête. / Elle fait 4 tours.');
A('py_seuil', 'Écrire les valeurs de u l’une après l’autre et s’arrêter quand la condition est fausse.', 'u vaut 5, puis 15, puis 45, puis 135. / 135 n’est pas inférieur à 100 : la boucle s’arrête. / La dernière valeur de u est 135.');

/* ------------------------------ Thalès et trigonométrie ------------------------------ */
A('b_thales', 'Écrire l’égalité des quotients avec AM, AB, MN et BC.', '(MN) et (BC) sont parallèles : d’après le théorème de Thalès, {AM|AB} = {MN|BC}. / {4|10} = {MN|15} / MN = {4 × 15|10} = 6 cm');
A('thales_pap', 'Les triangles AMN et ABC ont des côtés parallèles : écrire l’égalité des quotients.', '(BC) et (MN) sont parallèles : d’après le théorème de Thalès, {AM|AB} = {MN|BC}. / {4|10} = {MN|15} / MN = {4 × 15|10} = 6 cm');
A('trigo', '[AB] est le côté opposé à l’angle en C et [AC] est l’hypoténuse.', 'sin(30°) = {AB|AC} = {AB|9} / AB = 9 × 0,5 = 4,5 cm');
