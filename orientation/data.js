// Contenus de « Ma boussole d'orientation » (3e). Vérifiés le 2027-01-01 ; les dates d'affectation 2027 restent à confirmer par l'académie.
var OR = window.OR = {};

// ---------- Étape 1 : mes goûts (6 profils, 4 phrases chacun) ----------
OR.PROFILS = {
  faire:     { nom: 'Faire de ses mains', emoji: '🔧', couleur: '#E8833A', phrase: 'Fabriquer, monter, réparer : voir le résultat concret de son travail.' },
  chercher:  { nom: 'Comprendre et résoudre', emoji: '🔎', couleur: '#2F80ED', phrase: 'Chercher pourquoi ça ne marche pas, tester, trouver la solution.' },
  creer:     { nom: 'Créer et imaginer', emoji: '🎨', couleur: '#B34BD8', phrase: 'Dessiner, décorer, inventer des formes, des couleurs, des images.' },
  aider:     { nom: 'Aider et prendre soin', emoji: '🤝', couleur: '#27AE60', phrase: 'Être utile aux autres, écouter, accompagner, soigner.' },
  convaincre:{ nom: 'Accueillir et convaincre', emoji: '💬', couleur: '#EB5757', phrase: 'Parler avec les clients, conseiller, vendre, animer une équipe.' },
  organiser: { nom: 'Organiser et gérer', emoji: '📋', couleur: '#5B4BDB', phrase: 'Ranger, planifier, compter, suivre des règles précises.' }
};
OR.GOUTS = [
  ['faire', 'J\u2019aime démonter un objet pour voir comment il est fait.'],
  ['creer', 'J\u2019aime dessiner ou décorer.'],
  ['aider', 'J\u2019aime rendre service à quelqu\u2019un qui en a besoin.'],
  ['convaincre', 'J\u2019aime parler avec des personnes que je ne connais pas.'],
  ['organiser', 'J\u2019aime que mes affaires soient bien rangées.'],
  ['chercher', 'J\u2019aime chercher la solution d\u2019une énigme ou d\u2019une panne.'],
  ['faire', 'J\u2019aime travailler avec des outils ou des machines.'],
  ['aider', 'J\u2019aime m\u2019occuper d\u2019enfants ou de personnes âgées.'],
  ['creer', 'J\u2019aime inventer quelque chose de nouveau.'],
  ['convaincre', 'J\u2019aime donner mon avis et convaincre les autres.'],
  ['chercher', 'J\u2019aime comprendre comment fonctionne un appareil électrique ou un moteur.'],
  ['organiser', 'J\u2019aime préparer un planning ou une liste de choses à faire.'],
  ['faire', 'J\u2019aime bouger et rester debout plutôt qu\u2019être assis toute la journée.'],
  ['aider', 'J\u2019aime écouter les autres quand ils ont un problème.'],
  ['creer', 'Je fais attention à la beauté des objets, des vêtements ou des coiffures.'],
  ['convaincre', 'J\u2019aime conseiller quelqu\u2019un qui veut acheter quelque chose.'],
  ['chercher', 'J\u2019aime utiliser un ordinateur pour autre chose que les jeux.'],
  ['organiser', 'J\u2019aime les chiffres et les calculs précis.'],
  ['faire', 'J\u2019aime construire ou assembler quelque chose de solide.'],
  ['creer', 'J\u2019aime cuisiner et présenter joliment une assiette.'],
  ['aider', 'Je me vois bien travailler dans la santé ou le social.'],
  ['convaincre', 'J\u2019aime accueillir les gens et qu\u2019ils se sentent bien.'],
  ['chercher', 'J\u2019aime faire des expériences et des mesures.'],
  ['organiser', 'J\u2019aime qu\u2019un travail soit fait dans l\u2019ordre, étape par étape.']
];
OR.REPONSES = [['Pas du tout', 0, '😐'], ['Un peu', 1, '🙂'], ['Beaucoup', 2, '😍']];
OR.QUALITES = ['Patient', 'Précis', 'Curieux', 'Calme', 'Courageux', 'Sociable', 'Organisé', 'Créatif', 'Attentif aux autres', 'Habile de ses mains', 'Sportif', 'Ponctuel', 'Autonome', 'Souriant', 'Persévérant', 'Rigoureux', 'Aime le travail en équipe', 'Bon à l\u2019oral'];
OR.MATIERES = ['Français', 'Mathématiques', 'Histoire-géographie', 'Anglais', 'Sciences', 'Technologie', 'Arts plastiques', 'Musique', 'EPS', 'Découverte professionnelle', 'Ateliers'];
OR.ENVIES = ['Travailler dehors', 'Travailler dans un atelier', 'Travailler dans un bureau', 'Travailler dans un magasin', 'Être en contact avec le public', 'Travailler seul', 'Travailler en équipe', 'Se déplacer souvent', 'Avoir des horaires réguliers', 'Utiliser l\u2019informatique'];

// ---------- Étape 2 : les chemins après la 3e ----------
OR.CHEMINS = [
  { id: 'bacpro', nom: '2de professionnelle, puis bac pro', duree: '3 ans', emoji: '🛠️', couleur: '#E8833A',
    quoi: 'Un lycée professionnel prépare à un métier, avec des cours généraux, des cours professionnels en atelier et des stages en entreprise chaque année.',
    points: ['La 2de se fait souvent dans une « famille de métiers » : la spécialité précise se choisit à la fin de la 2de.', 'Les stages en entreprise s\u2019appellent des PFMP (périodes de formation en milieu professionnel).', 'Après le bac pro : travailler, ou continuer ses études, par exemple en BTS.'] },
  { id: 'cap', nom: 'CAP', duree: '2 ans le plus souvent', emoji: '🧰', couleur: '#27AE60',
    quoi: 'Le CAP forme à un métier précis (boulanger, électricien, coiffeur…). On y apprend surtout en atelier, avec des stages en entreprise.',
    points: ['Le CAP permet de travailler tout de suite.', 'Après un CAP, il est possible de continuer vers un bac pro (entrée en 1re pro) ou de se spécialiser.'] },
  { id: 'gt', nom: '2de générale et technologique', duree: '3 ans jusqu\u2019au bac', emoji: '📚', couleur: '#2F80ED',
    quoi: 'Le lycée général et technologique prépare surtout à continuer des études après le bac. Il y a beaucoup de cours et de travail personnel.',
    points: ['En fin de 2de : choix entre la voie générale (spécialités) et la voie technologique (STMG, STI2D, ST2S…).', 'Cette voie demande d\u2019être à l\u2019aise avec les cours généraux.'] },
  { id: 'apprenti', nom: 'L\u2019apprentissage', duree: 'CAP ou bac pro', emoji: '🤝', couleur: '#B34BD8',
    quoi: 'Un apprenti prépare un CAP ou un bac pro en alternant des semaines au centre de formation (CFA ou lycée) et des semaines chez un employeur.',
    points: ['L\u2019apprenti signe un contrat de travail et il est payé.', 'Il faut trouver soi-même une entreprise qui accepte : mieux vaut commencer à chercher tôt.', 'On peut commencer un apprentissage à 15 ans quand on a terminé la 3e.'] }
];
OR.QUIZ = [
  ['Après un CAP, il est possible de préparer un bac pro.', true, 'Vrai : après un CAP, on peut entrer en 1re professionnelle pour préparer un bac pro.'],
  ['En bac pro, il n\u2019y a aucun stage en entreprise.', false, 'Faux : il y a des périodes en entreprise (PFMP) chaque année.'],
  ['Un apprenti est payé par son entreprise.', true, 'Vrai : l\u2019apprenti a un contrat de travail et reçoit un salaire.'],
  ['Après un bac pro, il est impossible de continuer ses études.', false, 'Faux : beaucoup d\u2019élèves continuent, par exemple en BTS.'],
  ['Dans une 2de pro « famille de métiers », la spécialité précise se choisit à la fin de la 2de.', true, 'Vrai : la 2de fait découvrir plusieurs métiers proches, puis on choisit sa spécialité.'],
  ['Il vaut mieux ne demander qu\u2019une seule formation pour être sûr de l\u2019avoir.', false, 'Faux : il faut faire plusieurs vœux, car certaines formations ont peu de places.'],
  ['En fin de 3e, le conseil de classe donne son avis sur l\u2019orientation demandée.', true, 'Vrai : au 2e trimestre, il donne un avis ; au 3e trimestre, il fait une proposition.'],
  ['Pour être apprenti, l\u2019entreprise est trouvée automatiquement par le collège.', false, 'Faux : il faut chercher soi-même un employeur, avec l\u2019aide des adultes.'],
  ['Le CAP prépare le plus souvent en 2 ans à un métier précis.', true, 'Vrai : c\u2019est un diplôme court et concret.'],
  ['La 2de générale et technologique prépare surtout à continuer des études après le bac.', true, 'Vrai : après un bac général ou technologique, la plupart des élèves poursuivent des études.']
];

// ---------- Étape 3 : familles de métiers de la 2de pro et autres spécialités ----------
// p = profils proches ; spe = spécialités de bac pro ; cap = exemples de CAP proches.
OR.FAMILLES = [
  { id: 'construction', nom: 'Construction durable, bâtiment et travaux publics', emoji: '🏗️', p: ['faire', 'organiser'],
    quoi: 'Construire et rénover des maisons, des immeubles, des routes et des ponts.',
    metiers: ['Maçon', 'Peintre en bâtiment', 'Plaquiste', 'Métallier', 'Conducteur d\u2019engins', 'Carreleur'],
    spe: ['Organisation et réalisation du gros œuvre', 'Aménagement et finition du bâtiment', 'Interventions sur le patrimoine bâti', 'Ouvrages du bâtiment : métallerie', 'Travaux publics', 'Menuiserie aluminium-verre'],
    cap: ['Maçon', 'Peintre applicateur de revêtements', 'Carreleur mosaïste', 'Couvreur', 'Métallier'] },
  { id: 'etudes', nom: 'Études et modélisation numérique du bâtiment', emoji: '📐', p: ['chercher', 'creer'],
    quoi: 'Dessiner des plans sur ordinateur, mesurer des terrains, calculer le coût d\u2019un chantier.',
    metiers: ['Dessinateur en bâtiment', 'Géomètre-topographe', 'Assistant d\u2019architecte', 'Métreur'],
    spe: ['Technicien d\u2019études du bâtiment (option études et économie, option assistant en architecture)', 'Géomètre'], cap: [] },
  { id: 'rem', nom: 'Réalisation d\u2019ensembles mécaniques et industriels', emoji: '⚙️', p: ['faire', 'chercher'],
    quoi: 'Fabriquer des pièces en métal : découper, plier, souder, usiner avec des machines.',
    metiers: ['Chaudronnier', 'Soudeur', 'Tôlier', 'Technicien d\u2019usinage', 'Tuyauteur'],
    spe: ['Technicien en chaudronnerie industrielle', 'Technicien en réalisation de produits mécaniques', 'Modélisation et prototypage 3D', 'Traitements des matériaux', 'Fonderie'],
    cap: ['Réalisations industrielles en chaudronnerie ou soudage'] },
  { id: 'tne', nom: 'Transitions numérique et énergétique', emoji: '⚡', p: ['faire', 'chercher'],
    quoi: 'Installer l\u2019électricité, le chauffage, la climatisation, les réseaux informatiques.',
    metiers: ['Électricien', 'Installateur en chauffage', 'Frigoriste', 'Technicien réseaux', 'Installateur de panneaux solaires'],
    spe: ['Métiers de l\u2019électricité et de ses environnements connectés', 'Installateur en chauffage, climatisation et énergies renouvelables', 'Maintenance et efficacité énergétique', 'Métiers du froid et des énergies renouvelables', 'Cybersécurité, informatique et réseaux, électronique'],
    cap: ['Électricien', 'Monteur en installations sanitaires', 'Monteur en installations thermiques'] },
  { id: 'maintenance', nom: 'Maintenance des matériels et des véhicules', emoji: '🚗', p: ['faire', 'chercher'],
    quoi: 'Réparer et entretenir des voitures, des motos, des camions, des tracteurs ou des engins.',
    metiers: ['Mécanicien automobile', 'Technicien moto', 'Mécanicien poids lourds', 'Mécanicien agricole'],
    spe: ['Maintenance des véhicules (voitures, transport routier, motocycles)', 'Maintenance des matériels (agricoles, construction et manutention, espaces verts)'],
    cap: ['Maintenance des véhicules', 'Maintenance des matériels', 'Carrossier automobile'] },
  { id: 'pilotage', nom: 'Pilotage et maintenance d\u2019installations automatisées', emoji: '🤖', p: ['chercher', 'organiser'],
    quoi: 'Faire fonctionner et réparer les machines automatiques des usines.',
    metiers: ['Technicien de maintenance industrielle', 'Conducteur de ligne de production', 'Pilote d\u2019installation'],
    spe: ['Pilote de ligne de production', 'Maintenance des systèmes de production connectés', 'Procédés de la chimie, de l\u2019eau et des papiers-cartons'], cap: ['Conducteur d\u2019installations de production'] },
  { id: 'aero', nom: 'Aéronautique', emoji: '✈️', p: ['faire', 'chercher'],
    quoi: 'Entretenir et réparer les avions et les hélicoptères : moteur, structure, électronique.',
    metiers: ['Mécanicien aéronautique', 'Technicien en avionique', 'Ajusteur-monteur'],
    spe: ['Aéronautique (options avionique, systèmes, structure)', 'Aviation générale'], cap: [] },
  { id: 'agencement', nom: 'Agencement, menuiserie et ameublement', emoji: '🪚', p: ['faire', 'creer'],
    quoi: 'Travailler le bois : fabriquer et poser des meubles, des escaliers, des portes, des cuisines.',
    metiers: ['Menuisier', 'Agenceur', 'Ébéniste', 'Poseur de cuisines'],
    spe: ['Technicien menuisier agenceur', 'Étude et réalisation d\u2019agencement', 'Technicien de fabrication bois et matériaux associés'],
    cap: ['Menuisier fabricant', 'Menuisier installateur', 'Ébéniste'] },
  { id: 'relation', nom: 'Relation client', emoji: '🛍️', p: ['convaincre', 'organiser'],
    quoi: 'Accueillir, conseiller et servir les clients dans un magasin ou une entreprise.',
    metiers: ['Vendeur', 'Employé de commerce', 'Conseiller de vente', 'Hôte d\u2019accueil', 'Caissier'],
    spe: ['Métiers du commerce et de la vente (option animation et gestion de l\u2019espace commercial, option prospection clientèle)', 'Métiers de l\u2019accueil'],
    cap: ['Équipier polyvalent du commerce'] },
  { id: 'gatl', nom: 'Gestion administrative, transport et logistique', emoji: '📦', p: ['organiser', 'convaincre'],
    quoi: 'Organiser : le travail d\u2019un bureau, le stockage des marchandises, leur transport.',
    metiers: ['Assistant de gestion', 'Préparateur de commandes', 'Cariste', 'Agent de transit', 'Magasinier'],
    spe: ['Assistance à la gestion des organisations et de leurs activités', 'Métiers de la logistique', 'Organisation de transport de marchandises'],
    cap: ['Opérateur, opératrice logistique'] },
  { id: 'beaute', nom: 'Beauté et bien-être', emoji: '💇', p: ['creer', 'aider'],
    quoi: 'Prendre soin de l\u2019apparence des clients : coiffure, soins du visage, maquillage.',
    metiers: ['Coiffeur', 'Esthéticien', 'Conseiller en parfumerie'],
    spe: ['Métiers de la coiffure', 'Esthétique cosmétique parfumerie'],
    cap: ['Métiers de la coiffure', 'Esthétique cosmétique parfumerie'] },
  { id: 'graphique', nom: 'Industries graphiques et communication', emoji: '🖨️', p: ['creer', 'chercher'],
    quoi: 'Préparer et imprimer des affiches, des magazines, des emballages, des images numériques.',
    metiers: ['Infographiste', 'Conducteur de machine d\u2019impression', 'Opérateur en façonnage'],
    spe: ['Réalisation de produits imprimés et plurimédia', 'Façonnage de produits imprimés, routage'], cap: ['Signalétique et décors graphiques', 'Sérigraphie industrielle'] },
  { id: 'mer', nom: 'Métiers de la mer', emoji: '⚓', p: ['faire', 'organiser'],
    quoi: 'Travailler à bord d\u2019un bateau : pêche, transport, mécanique marine. Formations dans les lycées maritimes.',
    metiers: ['Marin pêcheur', 'Matelot', 'Mécanicien marine'],
    spe: ['Conduite et gestion des entreprises maritimes', 'Électromécanicien marine', 'Polyvalent navigant pont/machine'], cap: ['Maritime'] }
];
// Spécialités choisies directement dès la 2de (hors famille de métiers) : quelques exemples par domaine.
OR.HORS = [
  { id: 'hotel', nom: 'Hôtellerie-restauration', emoji: '🍽️', p: ['creer', 'convaincre'],
    quoi: 'Cuisiner et servir dans un restaurant ou un hôtel.', note: 'La spécialité se choisit directement dès l\u2019entrée en 2de pro.',
    metiers: ['Cuisinier', 'Serveur', 'Commis de cuisine', 'Réceptionniste d\u2019hôtel'],
    spe: ['Métiers de la restauration (option cuisine, option service et relation clients)'],
    cap: ['Cuisine', 'Commercialisation et services en hôtel-café-restaurant', 'Production et service en restaurations'] },
  { id: 'alim', nom: 'Alimentation', emoji: '🥖', p: ['faire', 'creer'],
    quoi: 'Fabriquer et vendre du pain, des gâteaux, de la viande, du poisson.', note: 'La spécialité se choisit directement dès l\u2019entrée en 2de pro.',
    metiers: ['Boulanger', 'Pâtissier', 'Boucher', 'Charcutier-traiteur', 'Poissonnier'],
    spe: ['Boulangerie pâtisserie (option boulangerie, option pâtisserie)', 'Boucherie charcuterie traiteur', 'Poissonnier écailler traiteur'],
    cap: ['Boulanger', 'Pâtissier', 'Boucher', 'Charcuterie-traiteur'] },
  { id: 'hygiene', nom: 'Propreté et hygiène', emoji: '🧼', p: ['organiser', 'faire'],
    quoi: 'Nettoyer et désinfecter des hôpitaux, des usines, des bureaux, avec des machines et des produits adaptés.',
    metiers: ['Agent de propreté', 'Chef d\u2019équipe de propreté', 'Agent de stérilisation'],
    spe: ['Hygiène, propreté, stérilisation'], cap: ['Propreté et prévention des biocontaminations'] },
  { id: 'optique', nom: 'Optique et prothèse dentaire', emoji: '👓', p: ['faire', 'aider'],
    quoi: 'Fabriquer et ajuster des lunettes ou des prothèses dentaires, avec beaucoup de précision.',
    metiers: ['Monteur-vendeur en optique', 'Prothésiste dentaire'],
    spe: ['Optique lunetterie', 'Technicien en prothèse dentaire'], cap: [] },
  { id: 'social', nom: 'Santé, social, aide à la personne', emoji: '🩺', p: ['aider'],
    quoi: 'Aider des enfants, des personnes âgées ou malades dans leur vie de tous les jours.',
    metiers: ['Aide-soignant (après une formation)', 'Accompagnant éducatif petite enfance', 'Animateur', 'Agent de service hospitalier'],
    spe: ['Accompagnement, soins et services à la personne', 'Animation-enfance et personnes âgées', 'Services aux personnes et animation dans les territoires (lycée agricole ou MFR)'], cap: ['Accompagnant éducatif petite enfance', 'Agent accompagnant au grand âge'] },
  { id: 'securite', nom: 'Sécurité', emoji: '🛡️', p: ['aider', 'organiser'],
    quoi: 'Protéger les personnes et les bâtiments, prévenir les risques et les incendies.',
    metiers: ['Agent de sécurité', 'Agent de prévention', 'Sapeur-pompier (après un concours)'],
    spe: ['Métiers de la sécurité'], cap: ['Agent de sécurité'] },
  { id: 'mode', nom: 'Mode, artisanat et métiers d\u2019art', emoji: '🧵', p: ['creer', 'faire'],
    quoi: 'Créer et fabriquer des vêtements, des bijoux, des objets décorés à la main.',
    metiers: ['Couturier', 'Retoucheur', 'Tapissier', 'Bijoutier'],
    spe: ['Métiers de la couture et de la confection', 'Métiers du cuir', 'Artisanat et métiers d\u2019art'], cap: ['Métiers de la mode - vêtement flou', 'Tapissier-tapissière d\u2019ameublement en décor', 'Ferronnier d\u2019art'] },
  { id: 'nature', nom: 'Agriculture, nature et animaux', emoji: '🌱', p: ['faire', 'aider'],
    quoi: 'Cultiver, entretenir les jardins et les forêts, s\u2019occuper des animaux. Formations dans les lycées agricoles.',
    metiers: ['Paysagiste', 'Agriculteur', 'Horticulteur', 'Soigneur animalier'],
    spe: ['Aménagements paysagers', 'Conduite et gestion de l\u2019entreprise agricole', 'Conduite de productions horticoles', 'Agroéquipement', 'Technicien conseil vente en animalerie'], cap: ['Jardinier-paysagiste (CAP agricole)', 'Métiers de l\u2019agriculture (CAP agricole)', 'Fleuriste'] },
  { id: 'conduite', nom: 'Conduite et transport de personnes ou de marchandises', emoji: '🚚', p: ['organiser', 'faire'],
    quoi: 'Conduire des camions ou des cars en respectant la sécurité et les horaires.',
    metiers: ['Conducteur routier', 'Livreur', 'Conducteur de car'],
    spe: ['Conducteur routier de marchandises'], cap: ['Conducteur routier de marchandises'] }
];
OR.toutes = () => OR.FAMILLES.concat(OR.HORS);
OR.onisep = m => 'https://www.onisep.fr/recherche?context=metier&text=' + encodeURIComponent(m);

// ---------- Étape 4 : carnet de découvertes ----------
OR.DECOUVERTES = [
  ['stage', 'Stage d\u2019observation en entreprise', '🏢'],
  ['ministage', 'Mini-stage dans un lycée professionnel', '🏫'],
  ['po', 'Journée portes ouvertes', '🚪'],
  ['salon', 'Salon ou forum des métiers', '🎪'],
  ['pro', 'Rencontre avec un professionnel', '🧑‍🔧'],
  ['psyen', 'Entretien avec le psychologue de l\u2019Éducation nationale', '🗣️'],
  ['web', 'Recherche sur internet (Onisep, vidéos de métiers)', '💻'],
  ['autre', 'Autre découverte', '⭐']
];
OR.AVIS = [['Pas aimé', '😕'], ['Moyen', '😐'], ['Bien aimé', '🙂'], ['Adoré', '🤩']];

// ---------- Étape 5 : mes vœux ----------
OR.VOIES = [['2de pro', '2de professionnelle'], ['CAP', 'CAP'], ['2de GT', '2de générale et technologique']];
OR.STATUTS = [['scolaire', 'Élève (statut scolaire)'], ['apprenti', 'Apprenti (contrat avec un employeur)']];

// ---------- Calendrier (modifiable par le professeur pour sa classe) ----------
OR.CALENDRIER = [
  { id: 'c1', quand: 'Janvier - février', quoi: 'Découvrir les formations : portes ouvertes, mini-stages, salons.' },
  { id: 'c2', quand: 'Février - mars', quoi: 'Écrire mes intentions d\u2019orientation (choix provisoires) avec ma famille.' },
  { id: 'c3', quand: 'Mars', quoi: 'Conseil de classe du 2e trimestre : avis sur mes intentions.' },
  { id: 'c4', quand: 'Avril - mai', quoi: 'Choix définitifs d\u2019orientation, puis saisie des vœux d\u2019affectation avec ma famille (service en ligne « Affectation après la 3e »).' },
  { id: 'c5', quand: 'Juin', quoi: 'Conseil de classe du 3e trimestre : proposition d\u2019orientation.' },
  { id: 'c6', quand: 'Fin juin - début juillet', quoi: 'Résultats de l\u2019affectation, puis inscription au lycée ou au CFA sans tarder.' }
];
OR.ETAPES = [
  { id: 'moi', nom: 'Qui suis-je ?', emoji: '🪞', court: 'Mes goûts, mes qualités, ce que j\u2019aime.' },
  { id: 'chemins', nom: 'Les chemins après la 3e', emoji: '🛤️', court: 'CAP, bac pro, 2de GT, apprentissage.' },
  { id: 'metiers', nom: 'Explorer les métiers', emoji: '🧭', court: 'Les familles de métiers de la 2de pro.' },
  { id: 'decouvertes', nom: 'Mes découvertes', emoji: '📓', court: 'Stages, portes ouvertes, rencontres.' },
  { id: 'voeux', nom: 'Mes vœux', emoji: '🎯', court: 'Les formations que je demande, dans l\u2019ordre.' }
];
