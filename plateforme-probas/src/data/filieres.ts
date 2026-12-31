/**
 * Registre des filières. Ajouter une filière = ajouter une entrée ici, puis ses contextes dans
 * src/content/filieres/contextes.ts. Les contenus du tronc commun restent valables pour toutes.
 */
export type FiliereId = 'commun' | 'industrie' | 'commerce' | 'gestion' | 'hotellerie' | 'sanitaire';

export interface Filiere {
  id: FiliereId;
  nom: string;
  /** nom court pour les badges */
  court: string;
  ic: string;
  /** couleur d'accent (Tailwind) */
  couleur: string;
  description: string;
  /** exemples de spécialités de bac pro concernées */
  specialites: string[];
}

export const FILIERES: Filiere[] = [
  {
    id: 'commun',
    nom: 'Tronc commun',
    court: 'Commun',
    ic: '📘',
    couleur: 'indigo',
    description: 'Situations générales, valables pour toutes les filières.',
    specialites: ['Toutes les spécialités']
  },
  {
    id: 'industrie',
    nom: 'Industrie et maintenance',
    court: 'Industrie',
    ic: '⚙️',
    couleur: 'slate',
    description: 'Production, contrôle qualité, maintenance des équipements, chaudronnerie.',
    specialites: ['TCI (chaudronnerie)', 'MSPC (maintenance)', 'TU (usinage)', 'MELEC', 'PLP']
  },
  {
    id: 'commerce',
    nom: 'Commerce et vente',
    court: 'Commerce',
    ic: '🛒',
    couleur: 'amber',
    description: 'Magasin, relation client, promotions, stocks.',
    specialites: ['MCV option A', 'MCV option B', 'Accueil']
  },
  {
    id: 'gestion',
    nom: 'Gestion et administration',
    court: 'Gestion',
    ic: '🗂️',
    couleur: 'sky',
    description: 'Dossiers, factures, accueil téléphonique, logistique de bureau.',
    specialites: ['AGOrA', 'Logistique', 'Transport']
  },
  {
    id: 'hotellerie',
    nom: 'Hôtellerie et restauration',
    court: 'Hôtellerie',
    ic: '🍽️',
    couleur: 'rose',
    description: 'Cuisine, service en salle, réservations, hébergement.',
    specialites: ['Cuisine', 'CSR (commercialisation et services en restauration)', 'Boulangerie-pâtisserie']
  },
  {
    id: 'sanitaire',
    nom: 'Sanitaire et social',
    court: 'Santé-social',
    ic: '🩺',
    couleur: 'emerald',
    description: 'Accompagnement, structures de soin et d\u2019accueil, hygiène, prévention.',
    specialites: ['ASSP', 'AEPA', 'Hygiène, propreté, stérilisation']
  }
];

export const filiere = (id: string | null | undefined): Filiere => FILIERES.find((f) => f.id === id) || FILIERES[0];
