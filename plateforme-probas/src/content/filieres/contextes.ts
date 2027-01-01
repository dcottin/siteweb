/**
 * Contextes métiers des déclinaisons. Une filière = un objet `CtxFiliere`.
 * Toutes les données sont inventées et plausibles ; aucun contexte déjà pris par les séquences
 * du professeur (playlist, coffres, cartes, duel, festival ou camping, spam ou messagerie).
 */
import { nf } from '../../engine/format';
import type { FiliereId } from '../../data/filieres';

/** Seconde, partie 1 : un lot d'objets répartis en trois catégories, un tirage au hasard. */
export interface CtxLot {
  /** phrase complète : N objets, a de la 1re catégorie, b de la 2e, les autres de la 3e ; puis le tirage */
  phrase: (N: number, a: number, b: number) => string;
  /** catégories au pluriel */
  noms: [string, string, string];
  /** événements : « la vis est zinguée » */
  evt: [string, string, string];
  totaux: number[];
}

/** Seconde, partie 2 : une expérience répétée (contrôle, observation), fluctuation et estimation. */
export interface CtxEssai {
  /** « Un technicien contrôle n soudures : k sont défectueuses. » */
  phrase: (n: number, k: number) => string;
  /** pour « la probabilité qu'… » */
  evt: string;
  /** probabilité réelle approximative */
  p: [number, number];
  /** « Quatre équipes contrôlent chacune » */
  groupes: string;
  unite: string;
  /** titre de la ligne du tableau */
  compte: string;
}

/** Seconde, partie 3 : choix successifs (dénombrement par un produit). */
export interface CtxChoix {
  intro: string;
  etapes: [string, string[]][];
  /** « configurations possibles » */
  objet: string;
}

/** Première, partie 1 : loi de probabilité à quatre issues. */
export interface CtxLoi {
  intro: string;
  issues: [string, string, string, string];
  titre: string;
}

/** Première, parties 2 et 3 : tableau croisé d'effectifs. */
export interface CtxCroise {
  intro: (N: number) => string;
  /** « un salarié » */
  individu: string;
  lignes: [string, string];
  colonnes: [string, string];
  /** événements correspondant à la 1re ligne et à la 1re colonne */
  A: string;
  B: string;
  totaux: number[];
}

/** Terminale : expérience à deux étapes (arbre pondéré). */
export interface CtxArbre {
  intro: string;
  /** événement de la 1re étape et son contraire, puis de la 2e étape */
  A: string;
  nA: string;
  B: string;
  /** probabilités possibles (en centièmes) */
  pA: [number, number];
  qA: [number, number];
  qnA: [number, number];
  /** phrase des données : P(A), P_A(B), P_¬A(B) en pourcentages */
  donnees: (pA: number, qA: number, qnA: number) => string;
  /** deux événements indépendants du même métier : [phrase d'introduction, E, F] */
  indep: [string, string, string];
}

export interface CtxFiliere {
  lot: CtxLot;
  essai: CtxEssai;
  choix: CtxChoix;
  loi: CtxLoi;
  croise: CtxCroise;
  arbre: CtxArbre;
  /** thème des séances d'approfondissement */
  theme: { s2: string; s1: string; st: string };
}

const pc = (x: number) => `${x} %`;

export const CONTEXTES: Record<FiliereId, CtxFiliere> = {
  commun: {
    lot: {
      phrase: (N, a, b) => `Une boîte de rangement contient ${N} piles de même format : ${a} piles neuves, ${b} piles à moitié usées et les autres sont vides. On prend une pile au hasard.`,
      noms: ['piles neuves', 'piles à moitié usées', 'piles vides'],
      evt: ['la pile est neuve', 'la pile est à moitié usée', 'la pile est vide'],
      totaux: [20, 25, 40, 50]
    },
    essai: {
      phrase: (n, k) => `Une association de quartier lance ${nf(n)} fois une punaise : elle retombe ${nf(k)} fois la pointe en l'air.`,
      evt: 'la punaise retombe la pointe en l\u2019air',
      p: [0.55, 0.7],
      groupes: 'Quatre familles lancent chacune',
      unite: 'punaises',
      compte: 'Pointe en l\u2019air'
    },
    choix: {
      intro: 'Une personne compose son vélo de location dans une application.',
      etapes: [
        ['un cadre', ['classique', 'pliant']],
        ['une couleur', ['bleu', 'vert', 'gris']],
        ['un panier', ['avant', 'arrière']]
      ],
      objet: 'vélos différents'
    },
    loi: {
      intro: 'Un bus de ville peut arriver à l\u2019arrêt en avance, à l\u2019heure, en retard de moins de 5 minutes ou en retard de plus de 5 minutes.',
      issues: ['En avance', 'À l\u2019heure', 'Retard < 5 min', 'Retard ≥ 5 min'],
      titre: 'Arrivée du bus'
    },
    croise: {
      intro: (N) => `Une médiathèque a interrogé ${N} usagers sur leurs habitudes.`,
      individu: 'un usager',
      lignes: ['Moins de 25 ans', '25 ans ou plus'],
      colonnes: ['Emprunte des livres', 'N\u2019emprunte pas de livres'],
      A: 'l\u2019usager a moins de 25 ans',
      B: 'l\u2019usager emprunte des livres',
      totaux: [200, 250, 400, 500]
    },
    arbre: {
      intro: 'Dans une ville, les habitants vont au travail en vélo ou en voiture. Certains d\u2019entre eux arrivent en retard.',
      A: 'la personne vient en vélo',
      nA: 'la personne vient en voiture',
      B: 'la personne arrive en retard',
      pA: [30, 45],
      qA: [4, 9],
      qnA: [12, 20],
      donnees: (pA, qA, qnA) => `${pc(pA)} des personnes viennent en vélo. ${pc(qA)} des cyclistes arrivent en retard. ${pc(qnA)} des automobilistes arrivent en retard.`,
      indep: ['Une personne prend chaque matin le bus, puis le tramway. Les retards des deux lignes sont indépendants.', 'le bus est en retard', 'le tramway est en retard']
    },
    theme: { s2: 'Le distributeur de piles', s1: 'Les habitudes à la médiathèque', st: 'Vélo ou voiture ?' }
  },
  industrie: {
    lot: {
      phrase: (N, a, b) => `Un bac de l'atelier contient ${N} vis de même taille : ${a} vis zinguées, ${b} vis en inox et les autres sont en laiton. Un opérateur prend une vis au hasard.`,
      noms: ['vis zinguées', 'vis en inox', 'vis en laiton'],
      evt: ['la vis est zinguée', 'la vis est en inox', 'la vis est en laiton'],
      totaux: [20, 25, 40, 50]
    },
    essai: {
      phrase: (n, k) => `Un technicien contrôle ${nf(n)} soudures réalisées par un robot : ${nf(k)} soudures sont défectueuses.`,
      evt: 'une soudure du robot soit défectueuse',
      p: [0.04, 0.12],
      groupes: 'Quatre équipes contrôlent chacune',
      unite: 'soudures',
      compte: 'Soudures défectueuses'
    },
    choix: {
      intro: 'Un client commande une tôle découpée au laser.',
      etapes: [
        ['une matière', ['acier', 'inox', 'aluminium']],
        ['une épaisseur', ['2 mm', '3 mm']],
        ['une finition', ['brute', 'peinte']]
      ],
      objet: 'commandes différentes'
    },
    loi: {
      intro: 'À la sortie d\u2019une presse, chaque pièce est classée en quatre catégories après contrôle.',
      issues: ['Conforme', 'À reprendre', 'Rebut matière', 'Rebut cote'],
      titre: 'Classement'
    },
    croise: {
      intro: (N) => `Une entreprise de maintenance a relevé ${N} interventions du mois.`,
      individu: 'une intervention',
      lignes: ['Panne électrique', 'Panne mécanique'],
      colonnes: ['Réparée en moins d\u2019une heure', 'Réparée en une heure ou plus'],
      A: 'la panne est électrique',
      B: 'la réparation dure moins d\u2019une heure',
      totaux: [200, 250, 400, 500]
    },
    arbre: {
      intro: 'Un atelier fabrique des brides sur deux machines, M1 et M2. Certaines brides présentent un défaut.',
      A: 'la bride vient de la machine M1',
      nA: 'la bride vient de la machine M2',
      B: 'la bride présente un défaut',
      pA: [55, 70],
      qA: [2, 5],
      qnA: [6, 10],
      donnees: (pA, qA, qnA) => `La machine M1 fabrique ${pc(pA)} des brides. ${pc(qA)} des brides de M1 présentent un défaut. ${pc(qnA)} des brides de M2 présentent un défaut.`,
      indep: ['Un atelier possède une presse et un compresseur, entretenus séparément. Leurs pannes sont indépendantes.', 'la presse tombe en panne dans la semaine', 'le compresseur tombe en panne dans la semaine']
    },
    theme: { s2: 'Le contrôle qualité à l\u2019atelier', s1: 'Le tableau de bord de la maintenance', st: 'Deux machines, un défaut' }
  },
  commerce: {
    lot: {
      phrase: (N, a, b) => `Un présentoir contient ${N} coques de téléphone emballées : ${a} coques noires, ${b} coques transparentes et les autres sont rouges. Une vendeuse en offre une au hasard à un client.`,
      noms: ['coques noires', 'coques transparentes', 'coques rouges'],
      evt: ['la coque est noire', 'la coque est transparente', 'la coque est rouge'],
      totaux: [20, 25, 40, 50]
    },
    essai: {
      phrase: (n, k) => `Un magasin observe ${nf(n)} clients passés en caisse : ${nf(k)} clients ont utilisé un bon de réduction.`,
      evt: 'un client utilise un bon de réduction',
      p: [0.15, 0.3],
      groupes: 'Quatre caisses relèvent chacune',
      unite: 'clients',
      compte: 'Bons utilisés'
    },
    choix: {
      intro: 'Un client compose un coffret cadeau sur le site d\u2019une parfumerie.',
      etapes: [
        ['un parfum', ['fleuri', 'boisé', 'fruité']],
        ['une taille', ['30 mL', '50 mL']],
        ['un emballage', ['doré', 'argenté']]
      ],
      objet: 'coffrets différents'
    },
    loi: {
      intro: 'Chaque client d\u2019une boutique paie d\u2019une seule façon.',
      issues: ['Sans contact', 'Code', 'Espèces', 'Téléphone'],
      titre: 'Paiement'
    },
    croise: {
      intro: (N) => `Une enseigne a interrogé ${N} clients à la sortie du magasin.`,
      individu: 'un client',
      lignes: ['A un compte client', 'N\u2019a pas de compte client'],
      colonnes: ['A acheté en promotion', 'N\u2019a pas acheté en promotion'],
      A: 'le client a un compte client',
      B: 'le client a acheté un article en promotion',
      totaux: [200, 250, 400, 500]
    },
    arbre: {
      intro: 'Une boutique en ligne propose la livraison à domicile ou en point relais. Certains clients laissent un avis.',
      A: 'le client choisit la livraison à domicile',
      nA: 'le client choisit le point relais',
      B: 'le client laisse un avis',
      pA: [55, 70],
      qA: [20, 35],
      qnA: [8, 15],
      donnees: (pA, qA, qnA) => `${pc(pA)} des clients choisissent la livraison à domicile. ${pc(qA)} d\u2019entre eux laissent un avis. ${pc(qnA)} des clients du point relais laissent un avis.`,
      indep: ['Un magasin reçoit deux livraisons le même jour, par deux transporteurs différents. Leurs retards sont indépendants.', 'le premier transporteur est en retard', 'le second transporteur est en retard']
    },
    theme: { s2: 'Les bons de réduction en caisse', s1: 'Les comptes clients', st: 'Livraison et avis clients' }
  },
  gestion: {
    lot: {
      phrase: (N, a, b) => `Un classeur contient ${N} factures du mois : ${a} factures réglées par virement, ${b} factures réglées par chèque et les autres ne sont pas encore réglées. Une comptable en prend une au hasard.`,
      noms: ['factures réglées par virement', 'factures réglées par chèque', 'factures non réglées'],
      evt: ['la facture est réglée par virement', 'la facture est réglée par chèque', 'la facture n\u2019est pas réglée'],
      totaux: [20, 25, 40, 50]
    },
    essai: {
      phrase: (n, k) => `Un service d\u2019accueil reçoit ${nf(n)} appels : ${nf(k)} appels concernent un rendez-vous.`,
      evt: 'un appel concerne un rendez-vous',
      p: [0.35, 0.5],
      groupes: 'Quatre agents notent chacun',
      unite: 'appels',
      compte: 'Appels pour un rendez-vous'
    },
    choix: {
      intro: 'Une assistante prépare l\u2019envoi d\u2019un courrier.',
      etapes: [
        ['une enveloppe', ['blanche', 'kraft']],
        ['un mode d\u2019envoi', ['lettre verte', 'lettre suivie', 'recommandé']],
        ['un format', ['A4', 'A5']]
      ],
      objet: 'envois différents'
    },
    loi: {
      intro: 'Chaque dossier reçu par un service administratif est classé selon son délai de traitement.',
      issues: ['Moins de 2 jours', '2 à 5 jours', '6 à 10 jours', 'Plus de 10 jours'],
      titre: 'Délai'
    },
    croise: {
      intro: (N) => `Une entreprise a classé ${N} commandes de fournitures de bureau.`,
      individu: 'une commande',
      lignes: ['Commande en ligne', 'Commande par téléphone'],
      colonnes: ['Livrée à temps', 'Livrée en retard'],
      A: 'la commande est passée en ligne',
      B: 'la commande est livrée à temps',
      totaux: [200, 250, 400, 500]
    },
    arbre: {
      intro: 'Un service comptable reçoit des factures papier ou numériques. Certaines contiennent une erreur.',
      A: 'la facture est numérique',
      nA: 'la facture est sur papier',
      B: 'la facture contient une erreur',
      pA: [60, 75],
      qA: [2, 5],
      qnA: [8, 12],
      donnees: (pA, qA, qnA) => `${pc(pA)} des factures sont numériques. ${pc(qA)} des factures numériques contiennent une erreur. ${pc(qnA)} des factures papier contiennent une erreur.`,
      indep: ['Un bureau utilise une imprimante et un scanner, qui fonctionnent séparément. Leurs pannes sont indépendantes.', 'l\u2019imprimante tombe en panne dans le mois', 'le scanner tombe en panne dans le mois']
    },
    theme: { s2: 'Les appels de l\u2019accueil', s1: 'Les commandes de fournitures', st: 'Factures et erreurs' }
  },
  hotellerie: {
    lot: {
      phrase: (N, a, b) => `Une chambre froide contient ${N} bacs de même taille : ${a} bacs de légumes, ${b} bacs de viande et les autres contiennent du poisson. Un commis prend un bac au hasard.`,
      noms: ['bacs de légumes', 'bacs de viande', 'bacs de poisson'],
      evt: ['le bac contient des légumes', 'le bac contient de la viande', 'le bac contient du poisson'],
      totaux: [20, 25, 40, 50]
    },
    essai: {
      phrase: (n, k) => `Un restaurant note ${nf(n)} réservations : ${nf(k)} réservations sont annulées au dernier moment.`,
      evt: 'une réservation soit annulée au dernier moment',
      p: [0.08, 0.16],
      groupes: 'Quatre restaurants de la chaîne notent chacun',
      unite: 'réservations',
      compte: 'Réservations annulées'
    },
    choix: {
      intro: 'Un restaurant propose une formule du midi.',
      etapes: [
        ['une entrée', ['salade', 'velouté']],
        ['un plat', ['poisson', 'volaille', 'végétarien']],
        ['un dessert', ['tarte', 'mousse']]
      ],
      objet: 'menus différents'
    },
    loi: {
      intro: 'Un hôtel classe chaque séjour selon le nombre de nuits réservées.',
      issues: ['1 nuit', '2 nuits', '3 nuits', '4 nuits ou plus'],
      titre: 'Durée du séjour'
    },
    croise: {
      intro: (N) => `Un hôtel-restaurant a interrogé ${N} clients.`,
      individu: 'un client',
      lignes: ['A dîné au restaurant', 'N\u2019a pas dîné au restaurant'],
      colonnes: ['Séjour d\u2019affaires', 'Séjour de loisirs'],
      A: 'le client a dîné au restaurant',
      B: 'le client est en séjour d\u2019affaires',
      totaux: [200, 250, 400, 500]
    },
    arbre: {
      intro: 'Un restaurant accueille des clients avec ou sans réservation. Certains prennent un dessert.',
      A: 'le client a réservé',
      nA: 'le client n\u2019a pas réservé',
      B: 'le client prend un dessert',
      pA: [55, 70],
      qA: [40, 55],
      qnA: [20, 35],
      donnees: (pA, qA, qnA) => `${pc(pA)} des clients ont réservé. ${pc(qA)} des clients qui ont réservé prennent un dessert. ${pc(qnA)} des autres clients prennent un dessert.`,
      indep: ['Un restaurant commande le pain et le poisson chez deux fournisseurs différents. Leurs retards de livraison sont indépendants.', 'le boulanger livre en retard', 'le poissonnier livre en retard']
    },
    theme: { s2: 'Les réservations annulées', s1: 'Les clients de l\u2019hôtel', st: 'Réservation et dessert' }
  },
  sanitaire: {
    lot: {
      phrase: (N, a, b) => `Une armoire de soins contient ${N} boîtes de gants de même modèle : ${a} boîtes de taille S, ${b} boîtes de taille M et les autres sont de taille L. Une aide-soignante prend une boîte au hasard.`,
      noms: ['boîtes de taille S', 'boîtes de taille M', 'boîtes de taille L'],
      evt: ['la boîte est de taille S', 'la boîte est de taille M', 'la boîte est de taille L'],
      totaux: [20, 25, 40, 50]
    },
    essai: {
      phrase: (n, k) => `Une crèche note pendant ${nf(n)} jours si au moins un enfant est absent pour maladie : c\u2019est le cas ${nf(k)} jours.`,
      evt: 'au moins un enfant soit absent pour maladie un jour donné',
      p: [0.25, 0.4],
      groupes: 'Quatre crèches notent chacune sur',
      unite: 'jours',
      compte: 'Jours avec une absence'
    },
    choix: {
      intro: 'Une structure organise un atelier pour les résidents.',
      etapes: [
        ['une activité', ['chant', 'peinture', 'jardinage']],
        ['un créneau', ['matin', 'après-midi']],
        ['une salle', ['salle bleue', 'salle verte']]
      ],
      objet: 'ateliers différents'
    },
    loi: {
      intro: 'Un service d\u2019aide à domicile classe chaque visite selon sa durée.',
      issues: ['30 min', '1 h', '1 h 30', '2 h ou plus'],
      titre: 'Durée'
    },
    croise: {
      intro: (N) => `Un centre de vaccination a accueilli ${N} personnes dans la semaine.`,
      individu: 'une personne',
      lignes: ['Moins de 65 ans', '65 ans ou plus'],
      colonnes: ['Vaccin contre la grippe', 'Autre vaccin'],
      A: 'la personne a moins de 65 ans',
      B: 'la personne reçoit le vaccin contre la grippe',
      totaux: [200, 250, 400, 500]
    },
    arbre: {
      intro: 'Pendant l\u2019hiver, une partie des agents d\u2019un établissement est vaccinée contre la grippe. Certains agents tombent malades.',
      A: 'l\u2019agent est vacciné',
      nA: 'l\u2019agent n\u2019est pas vacciné',
      B: 'l\u2019agent a la grippe',
      pA: [55, 75],
      qA: [3, 6],
      qnA: [12, 20],
      donnees: (pA, qA, qnA) => `${pc(pA)} des agents sont vaccinés. ${pc(qA)} des agents vaccinés ont la grippe. ${pc(qnA)} des agents non vaccinés ont la grippe.`,
      indep: ['Une structure commande des gants et des masques chez deux fournisseurs différents. Leurs ruptures de stock sont indépendantes.', 'les gants sont en rupture de stock', 'les masques sont en rupture de stock']
    },
    theme: { s2: 'Les absences à la crèche', s1: 'Le centre de vaccination', st: 'Vaccination et grippe' }
  }
};
