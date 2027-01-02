/**
 * Données métier des filières, utilisées par les déclinaisons de tous les chapitres de bac pro (chapitres.ts).
 * Une filière = une fiche : lieux, articles, prestations, mesures et ordres de grandeur propres au métier.
 * Modifier ou ajouter une fiche suffit : les exercices, séances et problèmes suivent.
 */
import type { FiliereId } from '../../data/filieres';
import { nf } from '../../engine/format';

type Bornes = [number, number];

export interface Metier {
  /** sujet des phrases : « L'atelier » */
  lieu: string;
  /** « de l'atelier » */
  du: string;
  /** commerce qui vend ces articles : « Un magasin » */
  vendeur: string;
  /** deux articles ou prestations, avec leur prix unitaire en euros et leur masse en grammes */
  a: { un: string; des: string; prix: Bornes; g: Bornes };
  b: { un: string; des: string; prix: Bornes; g: Bornes };
  /** prestation avec une part fixe et un prix par unité */
  service: { un: string; fixe: string; par: string; u: string; x: string; f: Bornes; v: Bornes; autre: string };
  /** production proportionnelle : a unités demandent k fois a de matière */
  recette: { verbe: string; X: string; Y: string; u: string; k: number[] };
  /** quantité suivie d'un mois à l'autre */
  suivi: { de: string; u: string; v: Bornes };
  /** quantité entière qui augmente régulièrement : rang = semaine, jour… */
  rythme: { phrase: (u1: number, r: number) => string; nom: string; u: string; rang: string; le: string; u1: Bornes; r: Bornes };
  /** quantité multipliée chaque année ou chaque mois par le même nombre */
  croissance: { phrase: (v: string, t: string) => string; nom: string; u: string; rang: string; pendant: string; v: number[]; t: number[] };
  /** quantité qui diminue d'un même pourcentage */
  baisse: { phrase: (v: string, t: string) => string; nom: string; u: string; rang: string; apres: string; v: number[]; t: number[] };
  /** série statistique regroupée en classes */
  serie: { de: string; ind: string; u: string; debut: number; w: number };
  /** petites valeurs entières observées */
  petits: { phrase: string; nom: string; ind: string; min: number };
  /** deux équipes, deux machines… dont on compare la régularité */
  duo: { phrase: string; A: string; B: string; u: string; m: number };
  /** grandeur qui varie pendant la journée */
  courbe: { de: string; /** nom court : « la température du four » */ nom: string; /** accord de « égal » */ egal: string; /** ce qui se passe quand la valeur § est atteinte */ seuil: string; y: string; u: string; pas: number };
  /** situation à angle droit */
  droit: { phrase: string; h: string; b: string; hyp: string; u: string; e: number };
  /** contrôle d'un angle droit */
  equerre: string;
  /** pièce triangulaire renforcée par un segment parallèle */
  support: string;
  plan: string;
  cylindre: { t: string; d: Bornes; h: Bornes; u: string; v: string };
  pave: { t: string; L: Bornes; l: Bornes; h: Bornes; u: string; v: string };
  projet: string;
  /** très petite et très grande quantité : valeur a × 10^e */
  infime: { t: string; u: string; e: number; n: string };
  enorme: { t: string; u: string; e: number };
  /** nuage de points : y ≈ m x + p */
  nuage: { x: string; y: string; X: number[]; m: number; p: number; d: number; uy: string; prevoir: string };
  roue: string;
  trajet: { phrase: string; mobile: string };
  /** seuil qui déclenche une décision dans un programme */
  regle: { phrase: (s: number, r: number) => string; nom: string; s: number; r: number };
}

const E = (v: string) => `${v}\u00a0€`;
void nf;

export const METIERS: Record<FiliereId, Metier> = {
  commun: {
    lieu: 'Un club de sport',
    du: 'du club',
    vendeur: 'La boutique du club',
    a: { un: 'un maillot', des: 'maillots', prix: [18, 32], g: [140, 190] },
    b: { un: 'une gourde', des: 'gourdes', prix: [6, 14], g: [110, 180] },
    service: { un: 'La location d\u2019un terrain', fixe: 'de réservation', par: 'par heure', u: 'heures', x: 'le nombre d\u2019heures de location', f: [5, 20], v: [8, 18], autre: 'un autre complexe sportif' },
    recette: { verbe: 'Pour remplir', X: 'gourdes', Y: 'litres d\u2019eau', u: 'L', k: [0.5, 0.75, 0.8] },
    suivi: { de: 'Le nombre d\u2019adhérents du club', u: 'adhérents', v: [200, 480] },
    rythme: { phrase: (u, r) => `Une personne court ${u} minutes la première semaine, puis, chaque semaine, ${r} minutes de plus que la semaine précédente.`, nom: 'la durée de course', u: 'min', rang: 'semaine', le: 'la', u1: [15, 30], r: [3, 8] },
    croissance: { phrase: (v, t) => `Une vidéo d\u2019entraînement est vue ${v} fois la première semaine. Chaque semaine, le nombre de vues augmente de ${t}.`, nom: 'le nombre de vues', u: 'vues', rang: 'semaine', pendant: 'pendant la semaine', v: [500, 800, 1000, 2000], t: [10, 20, 25, 30] },
    baisse: { phrase: (v, t) => `Un vélo neuf coûte ${E(v)}. Chaque année, il perd ${t} de sa valeur.`, nom: 'la valeur du vélo', u: '€', rang: 'année', apres: 'ans', v: [600, 800, 1000, 1200], t: [10, 15, 20, 25] },
    serie: { de: 'la durée des séances d\u2019entraînement', ind: 'séances', u: 'min', debut: 20, w: 10 },
    petits: { phrase: 'Le club note le nombre de séances suivies dans la semaine par chaque adhérent.', nom: 'Nombre de séances', ind: 'adhérents', min: 0 },
    duo: { phrase: 'Deux sportifs courent plusieurs fois le même parcours.', A: 'Sportif A', B: 'Sportif B', u: 'min', m: 42 },
    courbe: { de: 'la température extérieure', nom: 'la température', egal: 'égale', seuil: 'Un relevé écrit est prévu chaque fois que la température est égale à §.', y: 'température (°C)', u: '°C', pas: 2 },
    droit: { phrase: 'Un câble est tendu entre le haut d\u2019un poteau vertical et le sol.', h: 'hauteur du poteau', b: 'distance au sol entre le poteau et le câble', hyp: 'longueur du câble', u: 'm', e: 1 },
    equerre: 'Pour tracer le coin d\u2019un terrain de jeu, on mesure deux côtés et la diagonale.',
    support: 'Une voile a la forme d\u2019un triangle ABC. Une bande de renfort [MN] est cousue parallèlement au bord [BC].',
    plan: 'le plan d\u2019un gymnase',
    cylindre: { t: 'Un tapis roulé a la forme d\u2019un cylindre', d: [20, 40], h: [100, 180], u: 'cm', v: 'cm³' },
    pave: { t: 'Un casier a la forme d\u2019un pavé droit', L: [30, 50], l: [30, 40], h: [40, 90], u: 'cm', v: 'cm³' },
    projet: 'acheter du matériel de sport',
    infime: { t: 'Un cheveu a une épaisseur de', u: 'm', e: -5, n: 'cheveux posés côte à côte' },
    enorme: { t: 'La distance entre la Terre et Mars est parfois égale à', u: 'km', e: 7 },
    nuage: { x: 'Durée d\u2019entraînement (h)', y: 'Distance parcourue (km)', X: [2, 3, 4, 5, 6, 8], m: 8.5, p: 2, d: 4, uy: 'km', prevoir: 'la distance parcourue' },
    roue: 'La roue d\u2019un vélo tourne autour de son axe O. La valve est repérée par un point M du cercle trigonométrique.',
    trajet: { phrase: 'Un drone se déplace au-dessus d\u2019un stade. Sa position est repérée dans un repère orthonormé gradué en mètres.', mobile: 'le drone' },
    regle: { phrase: (s, r) => `Un abonnement donne droit à une réduction de ${r} € quand le montant est supérieur ou égal à ${s} €.`, nom: 'montant', s: 60, r: 10 }
  },
  industrie: {
    lieu: 'Un atelier de chaudronnerie',
    du: 'de l\u2019atelier',
    vendeur: 'Un atelier de chaudronnerie',
    a: { un: 'une trappe de visite', des: 'trappes de visite', prix: [45, 95], g: [800, 950] },
    b: { un: 'une équerre de fixation', des: 'équerres de fixation', prix: [3, 9], g: [120, 260] },
    service: { un: 'Une intervention de maintenance', fixe: 'de déplacement', par: 'par heure de travail', u: 'heures', x: 'la durée de l\u2019intervention, en heures', f: [30, 60], v: [38, 52], autre: 'une autre entreprise de maintenance' },
    recette: { verbe: 'Pour fabriquer', X: 'supports', Y: 'kilogrammes d\u2019acier', u: 'kg', k: [1.2, 1.5, 2.4] },
    suivi: { de: 'La production mensuelle de l\u2019atelier', u: 'pièces', v: [400, 900] },
    rythme: { phrase: (u, r) => `Une ligne de production démarre : elle produit ${u} pièces le premier jour, puis, chaque jour, ${r} pièces de plus que la veille.`, nom: 'le nombre de pièces produites', u: 'pièces', rang: 'jour', le: 'le', u1: [40, 80], r: [5, 12] },
    croissance: { phrase: (v, t) => `Un atelier produit ${v} pièces la première année. Chaque année, sa production augmente de ${t}.`, nom: 'la production', u: 'pièces', rang: 'année', pendant: 'pendant l\u2019année', v: [2000, 4000, 5000, 8000], t: [4, 5, 8, 10] },
    baisse: { phrase: (v, t) => `Une plieuse achetée ${E(v)} perd chaque année ${t} de sa valeur.`, nom: 'la valeur de la plieuse', u: '€', rang: 'année', apres: 'ans', v: [12000, 16000, 20000, 30000], t: [10, 15, 20] },
    serie: { de: 'la durée des interventions de maintenance', ind: 'interventions', u: 'min', debut: 10, w: 20 },
    petits: { phrase: 'Le service qualité note le nombre de défauts relevés sur chaque pièce d\u2019un lot.', nom: 'Nombre de défauts', ind: 'pièces', min: 0 },
    duo: { phrase: 'Deux machines percent des trous. On mesure le diamètre de plusieurs trous.', A: 'Machine A', B: 'Machine B', u: 'mm', m: 12 },
    courbe: { de: 'la température d\u2019un four de traitement', nom: 'la température du four', egal: 'égale', seuil: 'Une pièce passe à l\u2019étape suivante du traitement chaque fois que la température est égale à §.', y: 'température (°C)', u: '°C', pas: 100 },
    droit: { phrase: 'Une traverse renforce un cadre métallique rectangulaire : elle relie deux coins opposés.', h: 'hauteur du cadre', b: 'largeur du cadre', hyp: 'longueur de la traverse', u: 'cm', e: 10 },
    equerre: 'Avant de souder un cadre, on mesure deux côtés et la diagonale pour contrôler l\u2019équerrage.',
    support: 'Un gousset a la forme d\u2019un triangle ABC. Un pli [MN] est tracé parallèlement au bord [BC].',
    plan: 'le plan d\u2019une pièce mécanique',
    cylindre: { t: 'Une cuve a la forme d\u2019un cylindre', d: [60, 120], h: [80, 150], u: 'cm', v: 'cm³' },
    pave: { t: 'Un bac de rétention a la forme d\u2019un pavé droit', L: [80, 120], l: [50, 80], h: [20, 40], u: 'cm', v: 'cm³' },
    projet: 'acheter un poste à souder',
    infime: { t: 'Une couche de peinture a une épaisseur de', u: 'm', e: -5, n: 'couches superposées' },
    enorme: { t: 'La pression dans un vérin hydraulique est égale à', u: 'Pa', e: 7 },
    nuage: { x: 'Âge de la machine (années)', y: 'Coût d\u2019entretien (€)', X: [1, 2, 3, 5, 6, 8], m: 120, p: 250, d: 80, uy: '€', prevoir: 'le coût d\u2019entretien' },
    roue: 'Un disque de meuleuse tourne autour de son axe O. Un repère peint sur le bord est noté M, sur le cercle trigonométrique.',
    trajet: { phrase: 'Un pont roulant déplace une charge dans l\u2019atelier. La position de la charge est repérée dans un repère orthonormé gradué en mètres.', mobile: 'la charge' },
    regle: { phrase: (s, r) => `Le fournisseur d\u2019acier accorde une réduction de ${r} € quand la commande est supérieure ou égale à ${s} €.`, nom: 'commande', s: 500, r: 40 }
  },
  commerce: {
    lieu: 'Un magasin de vêtements',
    du: 'du magasin',
    vendeur: 'Un magasin de vêtements',
    a: { un: 'un pantalon', des: 'pantalons', prix: [25, 60], g: [420, 680] },
    b: { un: 'une ceinture', des: 'ceintures', prix: [9, 24], g: [110, 240] },
    service: { un: 'La livraison d\u2019une commande', fixe: 'de prise en charge', par: 'par kilomètre', u: 'kilomètres', x: 'la distance de livraison, en kilomètres', f: [4, 12], v: [2, 4], autre: 'un autre transporteur' },
    recette: { verbe: 'Pour emballer', X: 'colis', Y: 'mètres de ruban adhésif', u: 'm', k: [1.2, 1.5, 1.8] },
    suivi: { de: 'Le nombre de tickets de caisse du mois', u: 'tickets', v: [600, 1500] },
    rythme: { phrase: (u, r) => `Un nouveau rayon vend ${u} articles la première semaine, puis, chaque semaine, ${r} articles de plus que la semaine précédente.`, nom: 'le nombre d\u2019articles vendus', u: 'articles', rang: 'semaine', le: 'la', u1: [25, 60], r: [4, 9] },
    croissance: { phrase: (v, t) => `Une boutique en ligne reçoit ${v} commandes la première année. Chaque année, le nombre de commandes augmente de ${t}.`, nom: 'le nombre de commandes', u: 'commandes', rang: 'année', pendant: 'pendant l\u2019année', v: [1000, 1500, 2000, 4000], t: [8, 10, 15, 20] },
    baisse: { phrase: (v, t) => `Un scooter de livraison acheté ${E(v)} perd chaque année ${t} de sa valeur.`, nom: 'la valeur du scooter', u: '€', rang: 'année', apres: 'ans', v: [2000, 2400, 3000, 4000], t: [15, 20, 25] },
    serie: { de: 'le montant des achats', ind: 'clients', u: '€', debut: 0, w: 20 },
    petits: { phrase: 'Le magasin note le nombre d\u2019articles achetés par chaque client.', nom: 'Nombre d\u2019articles', ind: 'clients', min: 1 },
    duo: { phrase: 'Deux caisses sont ouvertes. On mesure la durée d\u2019attente de plusieurs clients.', A: 'Caisse A', B: 'Caisse B', u: 'min', m: 6 },
    courbe: { de: 'le nombre de clients présents dans le magasin', nom: 'le nombre de clients', egal: 'égal', seuil: 'Une caisse supplémentaire ouvre, puis ferme, quand le nombre de clients est égal à §.', y: 'nombre de clients', u: 'clients', pas: 10 },
    droit: { phrase: 'Un support relie le mur et le bord d\u2019une étagère de présentation.', h: 'hauteur sur le mur', b: 'profondeur de l\u2019étagère', hyp: 'longueur du support', u: 'cm', e: 5 },
    equerre: 'Pour installer une vitrine bien d\u2019équerre, on mesure deux côtés et la diagonale.',
    support: 'Un présentoir a la forme d\u2019un triangle ABC. Une tablette [MN] est posée parallèlement à la base [BC].',
    plan: 'le plan du magasin',
    cylindre: { t: 'Une boîte à chapeau a la forme d\u2019un cylindre', d: [30, 40], h: [15, 25], u: 'cm', v: 'cm³' },
    pave: { t: 'Un carton d\u2019expédition a la forme d\u2019un pavé droit', L: [40, 60], l: [30, 40], h: [20, 35], u: 'cm', v: 'cm³' },
    projet: 'rénover la vitrine',
    infime: { t: 'Un film d\u2019emballage a une épaisseur de', u: 'm', e: -5, n: 'films superposés' },
    enorme: { t: 'Le chiffre d\u2019affaires annuel d\u2019une enseigne est égal à', u: '€', e: 7 },
    nuage: { x: 'Budget publicitaire (centaines d\u2019euros)', y: 'Ventes (articles)', X: [1, 2, 3, 4, 6, 8], m: 22, p: 60, d: 12, uy: 'articles', prevoir: 'le nombre d\u2019articles vendus' },
    roue: 'Un présentoir circulaire tourne autour de son axe O. Un article posé au bord est repéré par un point M du cercle trigonométrique.',
    trajet: { phrase: 'Un chariot se déplace dans la réserve. Sa position est repérée dans un repère orthonormé gradué en mètres.', mobile: 'le chariot' },
    regle: { phrase: (s, r) => `Le magasin offre une réduction de ${r} € quand le montant des achats est supérieur ou égal à ${s} €.`, nom: 'achats', s: 80, r: 15 }
  },
  gestion: {
    lieu: 'Un service administratif',
    du: 'du service',
    vendeur: 'Un fournisseur de matériel de bureau',
    a: { un: 'un fauteuil de bureau', des: 'fauteuils de bureau', prix: [85, 160], g: [900, 980] },
    b: { un: 'un classeur', des: 'classeurs', prix: [3, 8], g: [350, 520] },
    service: { un: 'L\u2019impression d\u2019un document', fixe: 'de mise en page', par: 'par exemplaire', u: 'exemplaires', x: 'le nombre d\u2019exemplaires', f: [20, 45], v: [2, 6], autre: 'un autre imprimeur' },
    recette: { verbe: 'Pour expédier', X: 'dossiers', Y: 'euros de timbres', u: '€', k: [1.5, 2.5, 4.2] },
    suivi: { de: 'Le nombre de factures traitées dans le mois', u: 'factures', v: [250, 700] },
    rythme: { phrase: (u, r) => `Une personne qui débute traite ${u} dossiers la première semaine, puis, chaque semaine, ${r} dossiers de plus que la semaine précédente.`, nom: 'le nombre de dossiers traités', u: 'dossiers', rang: 'semaine', le: 'la', u1: [20, 40], r: [3, 7] },
    croissance: { phrase: (v, t) => `Un service archive ${v} documents numériques la première année. Chaque année, le nombre de documents archivés augmente de ${t}.`, nom: 'le nombre de documents archivés', u: 'documents', rang: 'année', pendant: 'pendant l\u2019année', v: [3000, 5000, 6000, 10000], t: [5, 10, 12, 20] },
    baisse: { phrase: (v, t) => `Un photocopieur acheté ${E(v)} perd chaque année ${t} de sa valeur.`, nom: 'la valeur du photocopieur', u: '€', rang: 'année', apres: 'ans', v: [3000, 4000, 5000, 6000], t: [20, 25, 30] },
    serie: { de: 'la durée des appels téléphoniques', ind: 'appels', u: 'min', debut: 0, w: 4 },
    petits: { phrase: 'Le service note le nombre de pièces manquantes dans chaque dossier reçu.', nom: 'Nombre de pièces manquantes', ind: 'dossiers', min: 0 },
    duo: { phrase: 'Deux bureaux répondent aux demandes. On mesure le délai de réponse à plusieurs demandes.', A: 'Bureau A', B: 'Bureau B', u: 'jours', m: 5 },
    courbe: { de: 'le nombre d\u2019appels reçus par heure', nom: 'le nombre d\u2019appels', egal: 'égal', seuil: 'Un second standardiste commence, puis arrête de répondre, quand le nombre d\u2019appels est égal à §.', y: 'appels par heure', u: 'appels', pas: 5 },
    droit: { phrase: 'Une barre renforce le dos d\u2019une étagère d\u2019archives\u00a0: elle relie deux coins opposés.', h: 'hauteur de l\u2019étagère', b: 'largeur de l\u2019étagère', hyp: 'longueur de la barre', u: 'cm', e: 20 },
    equerre: 'Avant de poser une cloison de bureau, on mesure deux côtés et la diagonale pour contrôler l\u2019angle droit.',
    support: 'Une façade d\u2019accueil a la forme d\u2019un triangle ABC. Une enseigne [MN] est fixée parallèlement au sol [BC].',
    plan: 'le plan des bureaux',
    cylindre: { t: 'Un tube d\u2019expédition pour affiches a la forme d\u2019un cylindre', d: [8, 14], h: [50, 90], u: 'cm', v: 'cm³' },
    pave: { t: 'Une boîte d\u2019archives a la forme d\u2019un pavé droit', L: [32, 36], l: [24, 28], h: [8, 15], u: 'cm', v: 'cm³' },
    projet: 'renouveler le matériel informatique',
    infime: { t: 'Une feuille de papier a une épaisseur de', u: 'm', e: -4, n: 'feuilles empilées' },
    enorme: { t: 'La capacité d\u2019un serveur de fichiers est égale à', u: 'octets', e: 12 },
    nuage: { x: 'Nombre de salariés', y: 'Dépenses de fournitures (€)', X: [2, 4, 5, 8, 10, 12], m: 35, p: 40, d: 25, uy: '€', prevoir: 'les dépenses de fournitures' },
    roue: 'L\u2019aiguille d\u2019une horloge murale tourne autour de son axe O. Son extrémité est repérée par un point M du cercle trigonométrique.',
    trajet: { phrase: 'Un robot range des cartons dans un entrepôt. Sa position est repérée dans un repère orthonormé gradué en mètres.', mobile: 'le robot' },
    regle: { phrase: (s, r) => `Le fournisseur de bureau accorde une remise de ${r} € quand la facture est supérieure ou égale à ${s} €.`, nom: 'facture', s: 200, r: 25 }
  },
  hotellerie: {
    lieu: 'Un restaurant',
    du: 'du restaurant',
    vendeur: 'Un magasin d\u2019arts de la table',
    a: { un: 'une nappe', des: 'nappes', prix: [14, 30], g: [350, 600] },
    b: { un: 'un verre à pied', des: 'verres à pied', prix: [2, 7], g: [130, 220] },
    service: { un: 'La location d\u2019une salle de réception', fixe: 'de frais de ménage', par: 'par convive', u: 'convives', x: 'le nombre de convives', f: [60, 120], v: [18, 32], autre: 'une autre salle' },
    recette: { verbe: 'Pour préparer', X: 'portions', Y: 'kilogrammes de légumes', u: 'kg', k: [0.15, 0.2, 0.25] },
    suivi: { de: 'Le nombre de repas servis dans le mois', u: 'repas', v: [800, 1600] },
    rythme: { phrase: (u, r) => `Un restaurant vient d\u2019ouvrir : il sert ${u} repas la première semaine, puis, chaque semaine, ${r} repas de plus que la semaine précédente.`, nom: 'le nombre de repas servis', u: 'repas', rang: 'semaine', le: 'la', u1: [60, 120], r: [8, 15] },
    croissance: { phrase: (v, t) => `Un hôtel enregistre ${v} nuitées la première année. Chaque année, le nombre de nuitées augmente de ${t}.`, nom: 'le nombre de nuitées', u: 'nuitées', rang: 'année', pendant: 'pendant l\u2019année', v: [2000, 3000, 5000, 6000], t: [4, 5, 6, 10] },
    baisse: { phrase: (v, t) => `Un four professionnel acheté ${E(v)} perd chaque année ${t} de sa valeur.`, nom: 'la valeur du four', u: '€', rang: 'année', apres: 'ans', v: [5000, 6000, 8000, 10000], t: [12, 15, 20] },
    serie: { de: 'la durée des repas en salle', ind: 'tables', u: 'min', debut: 30, w: 15 },
    petits: { phrase: 'Le restaurant note le nombre de personnes par table réservée.', nom: 'Nombre de personnes', ind: 'tables', min: 1 },
    duo: { phrase: 'Deux machines découpent des pâtons. On pèse plusieurs pâtons.', A: 'Machine A', B: 'Machine B', u: 'g', m: 250 },
    courbe: { de: 'la température d\u2019une chambre froide', nom: 'la température de la chambre froide', egal: 'égale', seuil: 'Un message est envoyé au cuisinier chaque fois que la température est égale à §.', y: 'température (°C)', u: '°C', pas: 1 },
    droit: { phrase: 'Un auvent protège la terrasse : sa toile est tendue entre le mur et le bord de la terrasse.', h: 'écart de hauteur entre le mur et le bord', b: 'largeur de la terrasse', hyp: 'longueur de la toile', u: 'm', e: 1 },
    equerre: 'Pour placer un buffet bien d\u2019équerre dans la salle, on mesure deux côtés et la diagonale.',
    support: 'Une part de gâteau a la forme d\u2019un triangle ABC. Une ligne de décor [MN] est tracée parallèlement au bord [BC].',
    plan: 'le plan de la salle',
    cylindre: { t: 'Une marmite a la forme d\u2019un cylindre', d: [24, 40], h: [20, 35], u: 'cm', v: 'cm³' },
    pave: { t: 'Un bac de cuisson a la forme d\u2019un pavé droit', L: [40, 53], l: [25, 32], h: [6, 15], u: 'cm', v: 'cm³' },
    projet: 'acheter un nouveau four',
    infime: { t: 'Une feuille d\u2019aluminium alimentaire a une épaisseur de', u: 'm', e: -5, n: 'feuilles superposées' },
    enorme: { t: 'Le nombre de repas servis chaque année par un groupe de restauration est égal à', u: 'repas', e: 8 },
    nuage: { x: 'Nombre de convives', y: 'Coût des produits (€)', X: [20, 30, 40, 50, 60, 80], m: 7.5, p: 45, d: 30, uy: '€', prevoir: 'le coût des produits' },
    roue: 'Un plateau tournant tourne autour de son axe O. Un plat posé au bord est repéré par un point M du cercle trigonométrique.',
    trajet: { phrase: 'Un chariot de service se déplace dans la salle. Sa position est repérée dans un repère orthonormé gradué en mètres.', mobile: 'le chariot' },
    regle: { phrase: (s, r) => `Le restaurant accorde une remise de ${r} € quand l\u2019addition d\u2019un groupe est supérieure ou égale à ${s} €.`, nom: 'addition', s: 150, r: 20 }
  },
  sanitaire: {
    lieu: 'Un centre de soins',
    du: 'du centre',
    vendeur: 'Un magasin de matériel médical',
    a: { un: 'un tensiomètre', des: 'tensiomètres', prix: [35, 70], g: [280, 450] },
    b: { un: 'une boîte de gants', des: 'boîtes de gants', prix: [4, 10], g: [300, 480] },
    service: { un: 'Un service d\u2019aide à domicile', fixe: 'd\u2019inscription', par: 'par heure d\u2019intervention', u: 'heures', x: 'le nombre d\u2019heures d\u2019intervention', f: [15, 40], v: [19, 26], autre: 'un autre service d\u2019aide à domicile' },
    recette: { verbe: 'Pour préparer', X: 'seaux de nettoyage', Y: 'centilitres de produit désinfectant', u: 'cL', k: [2, 2.5, 4] },
    suivi: { de: 'Le nombre de patients reçus dans le mois', u: 'patients', v: [300, 750] },
    rythme: { phrase: (u, r) => `En rééducation, une personne marche ${u} mètres le premier jour, puis, chaque jour, ${r} mètres de plus que la veille.`, nom: 'la distance marchée', u: 'm', rang: 'jour', le: 'le', u1: [40, 100], r: [10, 20] },
    croissance: { phrase: (v, t) => `Une crèche utilise ${v} repas bio la première année. Chaque année, cette quantité augmente de ${t}.`, nom: 'le nombre de repas bio', u: 'repas', rang: 'année', pendant: 'pendant l\u2019année', v: [1000, 2000, 2500, 4000], t: [5, 10, 15, 20] },
    baisse: { phrase: (v, t) => `Un fauteuil roulant électrique acheté ${E(v)} perd chaque année ${t} de sa valeur.`, nom: 'la valeur du fauteuil', u: '€', rang: 'année', apres: 'ans', v: [3000, 4000, 5000, 6000], t: [15, 20, 25] },
    serie: { de: 'la durée des visites à domicile', ind: 'visites', u: 'min', debut: 15, w: 15 },
    petits: { phrase: 'Le centre note le nombre de visites reçues dans la semaine par chaque résident.', nom: 'Nombre de visites', ind: 'résidents', min: 0 },
    duo: { phrase: 'Deux thermomètres sont testés dans la même eau chaude. On relève plusieurs mesures.', A: 'Thermomètre A', B: 'Thermomètre B', u: '°C', m: 37 },
    courbe: { de: 'la température d\u2019un réfrigérateur à médicaments', nom: 'la température du réfrigérateur', egal: 'égale', seuil: 'Un message est envoyé au pharmacien chaque fois que la température est égale à §.', y: 'température (°C)', u: '°C', pas: 1 },
    droit: { phrase: 'Une bande de couleur traverse un tapis de motricité, d\u2019un coin au coin opposé.', h: 'largeur du tapis', b: 'longueur du tapis', hyp: 'longueur de la bande', u: 'cm', e: 20 },
    equerre: 'Pour poser une barrière de sécurité, on mesure deux côtés et la diagonale de l\u2019ouverture.',
    support: 'Une écharpe de maintien a la forme d\u2019un triangle ABC. Une couture [MN] est faite parallèlement au bord [BC].',
    plan: 'le plan d\u2019une chambre',
    cylindre: { t: 'Un flacon de solution a la forme d\u2019un cylindre', d: [6, 10], h: [12, 20], u: 'cm', v: 'cm³' },
    pave: { t: 'Un bac de désinfection a la forme d\u2019un pavé droit', L: [40, 60], l: [25, 40], h: [15, 25], u: 'cm', v: 'cm³' },
    projet: 'acheter un lit médicalisé',
    infime: { t: 'Une bactérie a une longueur de', u: 'm', e: -6, n: 'bactéries alignées' },
    enorme: { t: 'Le nombre de globules rouges dans une goutte de sang est égal à', u: 'globules', e: 8 },
    nuage: { x: 'Âge de l\u2019enfant (mois)', y: 'Taille (cm)', X: [12, 15, 18, 24, 30, 36], m: 0.9, p: 64, d: 1.5, uy: 'cm', prevoir: 'la taille' },
    roue: 'Un vélo de rééducation possède une roue d\u2019axe O. Un repère collé sur le bord est noté M, sur le cercle trigonométrique.',
    trajet: { phrase: 'Un lève-personne se déplace dans une chambre. Sa position est repérée dans un repère orthonormé gradué en mètres.', mobile: 'le lève-personne' },
    regle: { phrase: (s, r) => `La mutuelle rembourse ${r} € quand la dépense est supérieure ou égale à ${s} €.`, nom: 'dépense', s: 100, r: 30 }
  }
};
