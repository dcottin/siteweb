/**
 * Images des situations de filière. Cinq lignes par section : industrie, commerce, gestion, hôtellerie, sanitaire.
 * « > » : donne ; « + » : avec ; « / » : ou. @a et @b : les deux articles du métier (pictogramme et nom).
 * Un pictogramme = un identifiant de Fluent Emoji (scripts/generer-icones.mjs) ou de engine/icones-metier.ts.
 */
import type { FiliereId } from '../../data/filieres';

const F: FiliereId[] = ['industrie', 'commerce', 'gestion', 'hotellerie', 'sanitaire'];
/** article a, article b : pictogramme, nom au pluriel */
export const ARTICLES: Record<string, { a: [string, string]; b: [string, string] }> = {
  industrie: { a: ['trappe', 'Trappes'], b: ['equerre', 'Équerres'] },
  commerce: { a: ['jeans', 'Pantalons'], b: ['ceinture', 'Ceintures'] },
  gestion: { a: ['fauteuil', 'Fauteuils'], b: ['classeur', 'Classeurs'] },
  hotellerie: { a: ['nappe', 'Nappes'], b: ['wine-glass', 'Verres'] },
  sanitaire: { a: ['tensiometre', 'Tensiomètres'], b: ['boite-gants', 'Boîtes de gants'] }
};
/** ce que l'on compte dans la prestation du métier */
export const UNITES: Record<string, string> = { industrie: 'stopwatch', commerce: 'delivery-truck', gestion: 'page-facing-up', hotellerie: 'fork-and-knife-with-plate', sanitaire: 'stopwatch' };
/** ce que l'on compte dans la progression régulière du métier */
export const RYTHMES: Record<string, string> = { industrie: 'gear', commerce: 'shopping-bags', gestion: 'file-folder', hotellerie: 'fork-and-knife-with-plate', sanitaire: 'footprints' };

const tous = (t: string) => [t, t, t, t, t];
const SERVICE = ['mechanic|Intervention + stopwatch|Heures > receipt|Facture', 'delivery-truck|Livraison + world-map|Kilomètres > receipt|Facture', 'printer|Impression + page-facing-up|Exemplaires > receipt|Facture', 'clinking-glasses|Réception + busts-in-silhouette|Convives > receipt|Facture', 'house-with-garden|Aide à domicile + stopwatch|Heures > receipt|Facture'];
const RYTHME = ['factory|Ligne de production + calendar|Chaque jour > gear|Pièces en plus', 'convenience-store|Nouveau rayon + calendar|Chaque semaine > shopping-bags|Articles en plus', 'office-worker|Service + calendar|Chaque semaine > file-folder|Dossiers en plus', 'cook|Restaurant + calendar|Chaque semaine > fork-and-knife-with-plate|Repas en plus', 'health-worker|Rééducation + calendar|Chaque jour > footprints|Mètres en plus'];
const SERIE = ['mechanic|Intervention > stopwatch|Durée', 'shopping-cart|Client > receipt|Montant', 'telephone-receiver|Appel > stopwatch|Durée', 'fork-and-knife-with-plate|Table > stopwatch|Durée du repas', 'stethoscope|Visite > stopwatch|Durée'];
const COURBE = ['fire|Four de traitement > thermometer|Température > courbe|Relevé', 'convenience-store|Magasin > busts-in-silhouette|Clients présents > courbe|Relevé', 'telephone|Standard > speech-balloon|Appels reçus > courbe|Relevé', 'snowflake|Chambre froide > thermometer|Température > courbe|Relevé', 'pill|Réfrigérateur à médicaments > thermometer|Température > courbe|Relevé'];
const CROISSANCE = ['factory|Atelier + calendar|Chaque année > gear|Pièces produites', 'laptop|Boutique en ligne + calendar|Chaque année > package|Commandes', 'office-building|Service + calendar|Chaque année > file-folder|Documents', 'hotel|Hôtel + calendar|Chaque année > bed|Nuitées', 'teddy-bear|Crèche + calendar|Chaque année > steaming-bowl|Repas bio'];
const PROJET = (fin: string) => ['high-voltage|Poste à souder', 'convenience-store|Vitrine à rénover', 'desktop-computer|Ordinateurs à changer', 'fire|Nouveau four', 'bed|Lit médicalisé'].map((t) => t + fin);
const DEPLACE = ['pont|Pont roulant', 'shopping-cart|Chariot', 'robot|Robot', 'bellhop-bell|Chariot de service', 'motorized-wheelchair|Lève-personne'].map((t) => `${t} > round-pushpin|Arrivée`);
const BOITES = ['boite|Bac de rétention', 'package|Carton d’expédition', 'card-file-box|Boîte d’archives', 'shallow-pan-of-food|Bac de cuisson', 'soap|Bac de désinfection'];
const LOT = ['toolbox|Bac de vis > raised-hand|Prise au hasard > nut-and-bolt|Une vis', 'convenience-store|Présentoir > raised-hand|Prise au hasard > mobile-phone|Une coque', 'classeur|Classeur > raised-hand|Prise au hasard > receipt|Une facture', 'snowflake|Chambre froide > raised-hand|Prise au hasard > takeout-box|Un bac', 'locked|Armoire de soins > raised-hand|Prise au hasard > boite-gants|Une boîte'];
const ESSAI = ['robot|Robot + magnifying-glass-tilted-left|Soudures contrôlées > warning|Défauts', 'shopping-cart|Caisse + busts-in-silhouette|Clients observés > ticket|Bons utilisés', 'telephone|Accueil + telephone-receiver|Appels reçus > calendar|Rendez-vous', 'spiral-notepad|Réservations + calendar|Jour après jour > cross-mark|Annulations', 'teddy-bear|Crèche + calendar|Jour après jour > thermometer|Absences'];
const CHOIX = ['tole|Matière > straight-ruler|Épaisseur > paintbrush|Finition', 'wrapped-gift|Coffret cadeau > clipboard|Choix successifs', 'envelope|Courrier à envoyer > clipboard|Choix successifs', 'fork-and-knife-with-plate|Formule du midi > clipboard|Choix successifs', 'artist-palette|Atelier des résidents > clipboard|Choix successifs'];
const LOI = ['factory|Presse > magnifying-glass-tilted-left|Contrôle > tableau|4 catégories', 'shopping-cart|Client > credit-card|Paiement > tableau|4 façons de payer', 'file-folder|Dossier > stopwatch|Délai > tableau|4 catégories', 'hotel|Hôtel > bed|Nuits réservées > tableau|4 catégories', 'house-with-garden|Visite > stopwatch|Durée > tableau|4 catégories'];
const CROISE = ['high-voltage|Panne électrique + stopwatch|Moins d’une heure > tableau|200 interventions', 'identification-card|Compte client + label|Promotion > tableau|200 clients', 'laptop|Commande en ligne + delivery-truck|Livraison à temps > tableau|200 commandes', 'fork-and-knife-with-plate|Dîner + briefcase|Séjour d’affaires > tableau|200 clients', 'bust-in-silhouette|Moins de 65 ans + syringe|Vaccin grippe > tableau|200 personnes'];
const ARBRE = ['factory|Machine M1 ou M2 > disque|Bride > warning|Défaut ou non', 'delivery-truck|Domicile ou relais > package|Colis > star|Avis ou non', 'laptop|Facture numérique ou papier > receipt|Facture > warning|Erreur ou non', 'spiral-notepad|Réservation ou non > bust-in-silhouette|Client > shortcake|Dessert ou non', 'syringe|Vacciné ou non > health-worker|Agent > face-with-thermometer|Grippe ou non'];
const INDEP = ['factory|Presse / gear|Compresseur > warning|Panne ?', 'delivery-truck|Transporteur 1 / delivery-truck|Transporteur 2 > stopwatch|Retard ?', 'printer|Imprimante / fax-machine|Scanner > warning|Panne ?', 'baguette-bread|Pain / fish|Poisson > stopwatch|Retard ?', 'gloves|Gants / face-with-medical-mask|Masques > warning|Rupture ?'];
const DEUX_TIRAGES = LOT.map((t) => t.replace('Prise au hasard', 'Deux prises au hasard').replace(/> (\S+)\|.*?$/, '> $1|Premier, puis second'));
const LARGE = ['disque|Petit disque de tôle / disque|Grand disque de tôle', 'smiling-face|Petit autocollant / smiling-face|Grand autocollant', 'disque|Petit tapis rond / disque|Grand tapis rond', 'pie|Petite tarte / pie|Grande tarte', 'yellow-circle|Petit coussin / yellow-circle|Grand coussin'];
const SOMMET = ['safety-vest|Machine à protéger + construction|Barrière > triangular-ruler|Plus grande aire', 'scarf|Écharpe + label|Prix baissé > money-bag|Meilleur bénéfice', 'file-folder|Dossiers + alarm-clock|Cadence > star|Meilleur score', 'hotel|Façade + potted-plant|Jardinières > triangular-ruler|Plus grande terrasse', 'pill|Médicament + stopwatch|Heures > droplet|Quantité dans le sang'];
const PREVOIR = ['gear|Âge de la machine > euro-banknote|Coût d’entretien', 'megaphone|Publicité > shopping-bags|Ventes', 'busts-in-silhouette|Salariés > paperclip|Dépenses de fournitures', 'busts-in-silhouette|Convives > euro-banknote|Coût des produits', 'baby|Âge de l’enfant > straight-ruler|Taille'];
const TENDANCE = ['gear|Outil de coupe + calendar|Chaque semaine > courbe|Usure', 'shopping-bags|Nouveau rayon + calendar|Chaque semaine > courbe|Ventes', 'page-facing-up|Papier + calendar|Chaque mois > courbe|Ramettes', 'mobile-phone|Application + calendar|Chaque semaine > courbe|Inscrits', 'flexed-biceps|Rééducation + calendar|Chaque semaine > courbe|Distance atteinte'];
const CENTRE = ['hammer-and-wrench|Postes de travail > toolbox|Armoire à outils', 'convenience-store|Points de vente > information|Borne d’accueil', 'desktop-computer|Bureaux > printer|Imprimante partagée', 'fork-and-knife-with-plate|Tables > bellhop-bell|Meuble de service', 'bed|Chambres > health-worker|Poste de soins'];
const ANGLES = ['disque|Bride ronde > cercle4|Quatre trous', 'light-bulb|Spots > cercle4|Décor rond', 'office-building|Enseigne ronde > cercle4|Quatre repères', 'candle|Bougies > cercle4|Table ronde', 'teddy-bear|Cerceau > cercle4|Quatre ventouses'].map((t) => t.replace('light-bulb', 'bullseye'));
const TOURNE = ['disque|Volant de machine + round-pushpin|Poignée M', 'ferris-wheel|Roue de vitrine + round-pushpin|Article M', 'mantelpiece-clock|Horloge + round-pushpin|Bout de l’aiguille M', 'water-wave|Roue à eau + round-pushpin|Godet M', 'bullseye|Panneau rond + round-pushpin|Poignée M'];
const SEUIL = ['robot|Robot + tole|Tôles posées > package|Palette pleine', 'coin|Dons des clients + calendar|Chaque jour > money-bag|Collecte finie', 'file-folder|Dossiers > card-file-box|Boîte pleine', 'pot-of-food|Préparation + fire|Chaque minute > thermometer|Bonne température', 'person-walking|Marche + calendar|Chaque jour > stopwatch|Durée visée'];
const TAXE = tous('receipt|Facture de 300 € > label|Prix sans taxe + bank|Taxe');
const COEF = tous('@a + @b > label|Nouveaux prix');
const INTERETS = PROJET(' > bank|Somme placée > money-bag|Somme visée');

/** sections des notions (bac pro) */
export const VIGNETTES: Record<string, string[]> = {
  /* Seconde */
  priorites: tous('@b + delivery-truck|Livraison > receipt|Total à payer'),
  conversions: ['tube|Tube d’acier > toolbox|Casier', 'jeans|Barre de penderie > door|Cabine', 'pushpin|Tableau d’affichage > office-building|Niche du mur', 'kitchen-knife|Planche à découper > cooking|Meuble de cuisine', 'baby|Matelas de change > soap|Plan de soin'],
  frac_quant: ['battery|Batterie entamée > nut-and-bolt|Vis à poser', 'package|Palette entamée > package|Cartons restants', 'page-facing-up|Ramette entamée > printer|Feuilles restantes', 'oil-drum|Bidon entamé > droplet|Huile restante', 'lotion-bottle|Flacon entamé > droplet|Solution restante'],
  frac_simpl: ['tole|Première tôle / tole|Seconde tôle', 'wrapped-gift|Premier rouleau / wrapped-gift|Second rouleau', 'bookmark-tabs|Première planche / bookmark-tabs|Seconde planche', 'pie|Première tarte / pie|Seconde tarte', 'adhesive-bandage|Première bande / adhesive-bandage|Seconde bande'],
  frac_add: ['oil-drum|Lubrifiant + oil-drum|Lubrifiant > cuve|En tout ?', 'lotion-bottle|Nettoyant + lotion-bottle|Nettoyant > bucket|En tout ?', 'envelope|Courrier + e-mail|Demandes > stopwatch|Temps total ?', 'glass-of-milk|Crème + glass-of-milk|Crème > pot-of-food|En tout ?', 'lotion-bottle|Désinfectant + lotion-bottle|Désinfectant > bucket|En tout ?'],
  puissances: ['tole|Plaque + carpentry-saw|Découpes > tole|Morceaux', 'mobile-phone|Offre + calendar|Chaque jour > busts-in-silhouette|Nouveaux clients', 'bookmark-tabs|Étiquettes + scissors|Coupes > label|Morceaux', 'croissant|Pâte feuilletée + cook|Pliages > pancakes|Couches', 'microbe|Une bactérie + hourglass-not-done|Divisions > petri-dish|Bactéries'],
  propor: ['factory|Supports à fabriquer > tole|Acier', 'package|Colis à emballer > knot|Ruban adhésif', 'file-folder|Dossiers à expédier > envelope|Timbres', 'fork-and-knife-with-plate|Portions à préparer > carrot|Légumes', 'bucket|Seaux à préparer > lotion-bottle|Désinfectant'],
  coef_mult: COEF,
  evolution: tous('@b + @a > chart-increasing|Deux hausses'),
  tva: TAXE,
  l_prix: tous('@b > convenience-store|Achat du magasin > label|Prix affiché'),
  l_intsimp: INTERETS,
  developper: ['factory|Atelier + straight-ruler|Agrandissement > triangular-ruler|Nouvelle aire', 'convenience-store|Espace de vente + straight-ruler|Agrandissement > triangular-ruler|Nouvelle aire', 'office-building|Bureau + straight-ruler|Agrandissement > triangular-ruler|Nouvelle aire', 'fork-and-knife-with-plate|Salle + straight-ruler|Agrandissement > triangular-ruler|Nouvelle aire', 'teddy-bear|Salle de jeux + straight-ruler|Agrandissement > triangular-ruler|Nouvelle aire'],
  equations: tous('@b + package|Emballage > balance-scale|Masse du colis'),
  l_ineq: ['mechanic|Prix normal / identification-card|Abonnement > receipt|Moins cher ?', 'delivery-truck|Prix normal / identification-card|Abonnement > receipt|Moins cher ?', 'printer|Prix normal / identification-card|Abonnement > receipt|Moins cher ?', 'clinking-glasses|Prix normal / identification-card|Abonnement > receipt|Moins cher ?', 'house-with-garden|Prix normal / identification-card|Abonnement > receipt|Moins cher ?'],
  l_syst: ['mechanic|Offre A / mechanic|Offre B', 'delivery-truck|Offre A / delivery-truck|Offre B', 'printer|Offre A / printer|Offre B', 'clinking-glasses|Offre A / clinking-glasses|Offre B', 'house-with-garden|Offre A / house-with-garden|Offre B'],
  n_fonction: tous('@b > laptop|Logiciel > label|Prix affiché'),
  b_fgraph: COURBE,
  fonctions: SERVICE,
  l_varia: COURBE,
  l_resg: COURBE,
  affine_coef: ['hammer-and-wrench|Location de perceuse + calendar|Jours > receipt|Facture', 'printer|Impression + label|Lots d’étiquettes > receipt|Facture', 'package|Colis + balance-scale|Kilogrammes > receipt|Facture', 'bread|Pain livré + world-map|Kilomètres > receipt|Facture', 'crutch|Béquilles louées + calendar|Semaines > receipt|Facture'],
  fct_sens: ['cuve|Cuve de liquide + stopwatch|Minutes > droplet|Quantité', 'tumbler-glass|Distributeur d’eau + stopwatch|Minutes > droplet|Quantité', 'cuve|Réservoir + stopwatch|Minutes > droplet|Quantité', 'pot-of-food|Marmite + stopwatch|Minutes > droplet|Quantité', 'bathtub|Baignoire + stopwatch|Minutes > droplet|Quantité'],
  l_carre: ['package|Zone de stockage', 'shopping-bags|Espace de vente', 'card-file-box|Salle d’archives', 'fork-and-knife-with-plate|Terrasse', 'flexed-biceps|Salle de rééducation'].map((t) => `${t} > tableau|Dalles carrées`),
  frequence: ['gear|Machine A / gear|Machine B', 'shopping-cart|Caisse A / shopping-cart|Caisse B', 'file-folder|Service A / file-folder|Service B', 'delivery-truck|Fournisseur A / delivery-truck|Fournisseur B', 'health-worker|Équipe A / health-worker|Équipe B'],
  l_classes: SERIE,
  moy_pond: ['gear|Pièces du lot > warning|Défauts', 'shopping-cart|Clients > shopping-bags|Articles achetés', 'file-folder|Dossiers reçus > page-facing-up|Pièces manquantes', 'fork-and-knife-with-plate|Tables réservées > busts-in-silhouette|Personnes', 'bed|Résidents > waving-hand|Visites reçues'],
  mediane: SERIE,
  l_quart: SERIE,
  l_ecart: ['gear|Machine A / gear|Machine B > straight-ruler|Diamètres', 'shopping-cart|Caisse A / shopping-cart|Caisse B > stopwatch|Attentes', 'office-building|Bureau A / office-building|Bureau B > calendar|Délais', 'bread|Machine A / bread|Machine B > balance-scale|Masses', 'thermometer|Modèle A / thermometer|Modèle B > hot-face|Mesures'],
  pythagore: ['cadre|Cadre et traverse', 'triangular-ruler|Support d’étagère', 'cadre|Étagère et barre', 'umbrella-on-ground|Auvent de terrasse', 'cadre|Tapis et bande'],
  l_pythrec: ['cadre|Cadre à souder', 'window|Vitrine à poser', 'door|Cloison à poser', 'bento-box|Buffet à placer', 'construction|Barrière à poser'].map((t) => `${t} + straight-ruler|Mètre > triangular-ruler|Angle droit ?`),
  b_thales: ['factory|Cheminée d’usine', 'convenience-store|Enseigne', 'classical-building|Mât de mairie', 'hotel|Façade d’hôtel', 'house|Pignon de crèche'].map((t) => `sun|Soleil + ombre|Bâton et ombre > ${t}`),
  n_agr: LARGE,
  aires: ['tole|Tôle + carpentry-saw|Découpe > triangular-ruler|Gousset', 'scarf|Tissu + scissors|Découpe > triangular-ruler|Fanion', 'page-facing-up|Carton + scissors|Découpe > triangular-ruler|Chevalet', 'honey-pot|Pâte d’amande + kitchen-knife|Découpe > triangular-ruler|Décor', 'adhesive-bandage|Gaze + scissors|Découpe > triangular-ruler|Compresse'],
  b_solides: BOITES,
  volumes: BOITES.map((t) => `${t} + ice|Cubes de 1 cm`),
  py_var: tous('@b > prog|Programme > receipt|Prix à payer'),
  py_si: tous('@b > prog|Programme > label|Quel tarif ?'),
  l_python: RYTHME,
  /* Première */
  poly_image: ['tole|Tôle carrée + tole|Bande soudée', 'framed-picture|Affiche carrée + label|Bandeau de prix', 'tableau|Tableau carré + tableau|Colonnes ajoutées', 'cocktail-glass|Carré de verrines + cocktail-glass|Rangées ajoutées', 'teddy-bear|Salle carrée + door|Couloir'],
  l_racines: ['equerre|Supports fabriqués', 'handbag|Accessoire vendu', 'teacher|Groupes formés', 'menu|Menus servis', 'teddy-bear|Ateliers organisés'].map((t) => `${t.replace('menu|', 'spiral-notepad|')} > money-bag|Gain / money-with-wings|Perte`),
  l_fg: ['construction|Garde-corps', 't-shirt|Tee-shirts', 'file-folder|Dossiers', 'takeout-box|Plats à emporter', 'bed|Lits loués'].map((t) => `${t} > money-with-wings|Dépense / money-bag|Somme reçue`),
  n_tangente: ['robot|Chariot automatique', 'motor-scooter|Scooter de livraison', 'robot|Robot du courrier', 'locomotive|Petit train', 'motorized-wheelchair|Fauteuil électrique'].map((t) => `${t} + stopwatch|À 2 secondes > high-voltage|Vitesse ?`),
  l_eqtan: ['factory|Goulotte', 'running-shoe|Toboggan à chaussures', 'office-building|Logo', 'chocolate-bar|Décor en chocolat', 'playground-slide|Toboggan'].map((t) => `${t} > creux|Forme courbe + straight-ruler|Partie droite`),
  derivee2: ['tole|Tôle cintrée', 'water-wave|Vague décorative', 'chart-increasing|Courbe des coûts', 'birthday-cake|Moule à gâteau', 'running-shoe|Semelle'].map((t) => `${t} > creux|Profil courbe + straight-ruler|Règle posée`),
  l_signe: ['oil-drum|Gouttière d’huile', 'ring|Présentoir à bijoux', 'page-facing-up|Repose-document', 'bowl-with-spoon|Plat creux', 'seat|Assise'].map((t) => `${t} > creux|Point le plus bas`),
  extremum: SOMMET,
  l_inverse: ['link|Bobine de câble > scissors|Morceaux égaux', 'money-bag|Prime > busts-in-silhouette|Parts égales', 'file-folder|Dossiers > busts-in-silhouette|Parts égales', 'pot-of-food|Marmite de soupe > steaming-bowl|Parts égales', 'droplet|Poche de solution > stopwatch|Débit régulier'],
  evol_succ: ['high-voltage|Poste à souder', 'coat|Blouson soldé', 'computer-disk|Logiciel', 'bed|Chambre d’hôtel', 'bed|Lit médicalisé'].map((t) => `${t} > label|Première remise > label|Seconde remise`),
  l_couts: ['equerre|Série d’équerres', 'ceinture|Stand de ceintures', 'spiral-calendar|Agendas', 'pancakes|Stand de crêpes', 'open-book|Livre de recettes'].map((t) => `${t} > money-with-wings|Dépense / money-bag|Somme reçue`),
  point_moyen: CENTRE,
  ajustement: PREVOIR,
  tab_ajust: TENDANCE,
  trigo: ['tapis|Convoyeur incliné', 'tapis|Tapis roulant', 'tapis|Monte-documents', 'tapis|Glissière à caisses', 'tapis|Barre de maintien'].map((t, k) => `${t} > up-arrow|${['Plateforme', 'Étage du magasin', 'Mezzanine', 'Quai de la cuisine', 'Palier'][k]}`),
  l_cercle: TOURNE,
  l_angass: ANGLES,
  vecteurs: DEPLACE,
  l_colin: DEPLACE.map((t) => t.replace('> ', '+ control-knobs|Réglage > ')),
  l_sections: ['cone|Pointeau en acier', 'cone|Bougie', 'cone|Trophée', 'cone|Cône en chocolat', 'cone|Plot en mousse'].map((t) => `${t} > scissors|Coupe droite > disque|Disque obtenu`),
  py_fonc: SERVICE.map((t) => t.replace('> receipt|Facture', '> prog|Programme')),
  l_listes: SEUIL,
  /* Terminale */
  n_suite: RYTHME.map((t) => t.replace(/> (\S+?)\|.*/, '> tableau|Relevé')),
  geo_reco: CROISSANCE,
  geo_suiv: ['cuve|Bain pollué + clockwise-vertical-arrows|Filtrations > droplet|Bain nettoyé', 'label|Article à 160 € + calendar|Chaque semaine > label|Prix réduit', 'file-folder|Retard + calendar|Chaque mois > check-mark-button|Retard réduit', 'honey-pot|Sirop + droplet|Dilutions > tropical-drink|Boisson', 'pill|Médicament + stopwatch|Toutes les 4 h > droplet|Quantité restante'].map((t) => t.replace('check-mark-button', 'check-box-with-check')),
  geo_terme: ['tole|Tache de rouille + calendar|Chaque semaine > warning|Seuil', 'mobile-phone|Offre partagée + calendar|Chaque jour > busts-in-silhouette|Partages', 'bug|Virus + stopwatch|Chaque heure > desktop-computer|Fichiers touchés', 'bread|Levain + calendar|Chaque jour > balance-scale|Masse', 'microbe|Bactéries + stopwatch|Chaque heure > petri-dish|Culture'],
  l_qsomme: ['gear|Machine en rodage + calendar|Chaque jour > package|Production totale', 'shopping-cart|Vente flash + stopwatch|Chaque heure > package|Commandes en tout', 'laptop|Plateforme + calendar|Chaque semaine > inbox-tray|Demandes en tout', 'telephone|Restaurant + calendar|Chaque mois > spiral-notepad|Réservations en tout', 'drop-of-blood|Don du sang + calendar|Chaque jour > busts-in-silhouette|Inscrits en tout'],
  expo: ['factory|Production', 'shopping-bags|Ventes', 'envelope|Courrier papier', 'hotel|Réservations', 'microbe|Nouveaux malades'].map((t) => `${t} > chart-increasing|Hausse / chart-decreasing|Baisse`),
  logdec: ['control-knobs|Cran du capteur > antenna-bars|Sensibilité', 'video-camera|Vidéo > eye|Nombre de vues', 'computer-disk|Base de données > card-index|Nombre de fiches', 'pot-of-food|Plat contrôlé > microbe|Bactéries', 'test-tube|Échantillon > microbe|Virus'],
  l_expineq: CROISSANCE.map((t) => t.replace(/> (\S+)\|.*/, '> $1|Seuil dépassé ?')),
  derivee3: ['ice|Bloc d’acier', 'package|Emballage', 'package|Boîte', 'ice|Glaçon', 'ice|Cube en mousse'].map((t) => `straight-ruler|Côté > ${t} > cuve|Volume`),
  l_degre3: ['tole|Tôle carrée', 'page-facing-up|Carton carré', 'page-facing-up|Plaque cartonnée', 'page-facing-up|Feuille alimentaire', 'page-facing-up|Plaque en plastique'].map((t) => `${t} + scissors|Coins coupés > boite|Boîte pliée`),
  l_modele: ['warning|Vieille machine + calendar|Chaque année > stopwatch|Heures d’arrêt', 'laptop|Boutique en ligne + calendar|Chaque mois > package|Commandes', 'computer-disk|Archives + calendar|Chaque année > file-folder|Taille', 'bread|Pâte + stopwatch|Chaque heure > bread|Volume', 'microbe|Culture + stopwatch|Chaque heure > petri-dish|Bactéries'],
  interets: PROJET(' > bank|Placement A / bank|Placement B'),
  l_taux: PROJET(' > bank|Banque A / bank|Banque B'),
  l_emprunt: PROJET(' > bank|Emprunt > euro-banknote|Remboursements'),
  l_espace: ['pont|Pont roulant', 'helicopter|Drone', 'robot|Bras automatique', 'robot|Robot', 'bed|Lève-personne'].map((t) => `${t} > bullseye|Cible`),
  l_eqtrig: ['bras|Bras de soudure', 'bras|Portique antivol', 'bras|Barrière de parking', 'bras|Batteur', 'bras|Appareil de radiologie'].map((t) => `${t} > satellite-antenna|Capteur > straight-ruler|Position`),
  py_seuil: ['oil-drum|Fuite d’huile + calendar|Chaque jour > warning|Arrêt machine', 'megaphone|Annonce + calendar|Chaque jour > eye|Vues', 'laptop|Service en ligne + calendar|Chaque jour > warning|Renfort', 'star|Avis en ligne + calendar|Chaque mois > trophy|Objectif', 'mosquito|Moustiques + calendar|Chaque jour > warning|Traitement'],
  /* Séquences : suites de Première */
  'ss1:0': ['gear|Pièces au rebut', 'shopping-bags|Articles rapportés', 'telephone-receiver|Appels sans réponse', 'fork-and-knife-with-plate|Tables réservées', 'adhesive-bandage|Pansements refaits'].map((t) => `${t} + calendar|Chaque jour > tableau|Relevé`),
  'ss1:1': ['tole|Tôle perforée', 'package|Présentoir', 'tableau|Tableau de suivi', 'cupcake|Plateau de petits fours', 'tableau|Tapis en dalles'].map((t) => `${t} 1 > ${t} 2 > ${t} 3`),
  'ss1:2': ['thread|Bobine de fil + calendar|Chaque jour > courbe|Longueur', 'shopping-bags|Nouveau produit + calendar|Chaque semaine > courbe|Ventes', 'file-folder|Pile de dossiers + calendar|Chaque jour > courbe|Dossiers', 'bread|Pâte + stopwatch|Chaque heure > courbe|Volume', 'footprints|Patient + calendar|Chaque séance > courbe|Marches'],
  'ss2:0': RYTHME, 'ss2:1': RYTHME, 'ss2:2': RYTHME, 'ss2:3': RYTHME, 'ss3:0': RYTHME, 'ss3:1': RYTHME,
  /* Séquences : probabilités */
  'sq2a:0': LOT, 'sq2a:1': LOT, 'sq2a:2': LOT,
  'sq2b:0': ESSAI, 'sq2b:1': ESSAI, 'sq2b:2': ESSAI,
  'sq2c:0': CHOIX, 'sq2c:1': CHOIX,
  'sq1a:0': LOI, 'sq1a:1': LOI, 'sq1a:2': LOI,
  'sq1b:0': CROISE, 'sq1b:1': CROISE, 'sq1b:2': LOI,
  'sq1c:0': CROISE, 'sq1c:1': CROISE, 'sq1c:2': CROISE,
  'sqTa:0': ARBRE, 'sqTa:1': ARBRE, 'sqTb:0': ARBRE, 'sqTb:1': ARBRE,
  'sqTc:0': ARBRE, 'sqTc:1': INDEP, 'sqTc:2': DEUX_TIRAGES
};

/** image d'une situation (chaîne lue par `vignette`) */
export const vignetteDe = (cle: string, f: FiliereId): string | undefined => {
  const t = VIGNETTES[cle]?.[F.indexOf(f)];
  const A = ARTICLES[f];
  return t?.replace(/@a/g, A.a.join('|')).replace(/@b/g, A.b.join('|'));
};
