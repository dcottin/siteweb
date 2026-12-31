/** Contrat commun du mode démo (localStorage) et de Supabase. L'interface ne connaît que ce contrat. */
import type { Niveau } from '../content/index';
import type { FiliereId } from '../data/filieres';
import type { Copie, Devoir } from '../dm/devoirs';
import type { Tentative } from '../exerciseur/moteur';
import type { Activations } from './activation';

export type Role = 'student' | 'teacher';

export interface Profil {
  id: string;
  email: string;
  prenom: string;
  nom: string;
  role: Role;
  classeId: string | null;
  creeLe: string;
}

export interface Classe {
  id: string;
  nom: string;
  niveau: Niveau;
  filiere: FiliereId;
  code: string;
  archivee: boolean;
  annee: string;
  enseignantId: string;
  creeLe: string;
}

export interface Inscription {
  email: string;
  motDePasse: string;
  prenom: string;
  nom: string;
  code: string;
  /** compte professeur : pas de code classe ; le rôle est donné par l'administrateur (seed.sql), directement en mode démo */
  professeur?: boolean;
}

export interface ProgressionLigne {
  eleveId: string;
  cle: string;
  donnees: unknown;
  maj: string;
}

export interface TentativeEleve extends Tentative {
  eleveId: string;
}

export interface DataService {
  readonly mode: 'demo' | 'supabase';
  /* authentification */
  session(): Promise<Profil | null>;
  connexion(email: string, motDePasse: string): Promise<Profil>;
  inscription(i: Inscription): Promise<Profil>;
  deconnexion(): Promise<void>;
  changerMotDePasse(nouveau: string): Promise<void>;
  /* élève */
  classe(id: string): Promise<Classe | null>;
  activations(classeId: string): Promise<Activations>;
  progressions(eleveId: string): Promise<Record<string, unknown>>;
  enregistrerProgression(cle: string, activation: string, donnees: unknown): Promise<void>;
  tentatives(eleveId: string): Promise<Tentative[]>;
  ajouterTentative(t: Tentative, activation: string | null): Promise<void>;
  devoirsEleve(classeId: string): Promise<Devoir[]>;
  copie(devoirId: string, eleveId: string): Promise<Copie | null>;
  enregistrerCopie(c: Copie): Promise<void>;
  /* professeur */
  classes(): Promise<Classe[]>;
  creerClasse(c: Pick<Classe, 'nom' | 'niveau' | 'filiere' | 'annee'>): Promise<Classe>;
  modifierClasse(id: string, patch: Partial<Pick<Classe, 'nom' | 'niveau' | 'filiere' | 'annee' | 'archivee'>>): Promise<void>;
  regenererCode(id: string): Promise<string>;
  eleves(classeId: string): Promise<Profil[]>;
  retirerEleve(eleveId: string): Promise<void>;
  /** renvoie le message à afficher au professeur */
  reinitialiserMotDePasse(eleve: Profil): Promise<string>;
  /** RGPD : supprime les données des élèves de la classe, les détache et archive la classe */
  purgerClasse(classeId: string): Promise<void>;
  definirActivations(classeId: string, cles: string[], actif: boolean): Promise<void>;
  devoirs(): Promise<Devoir[]>;
  enregistrerDevoir(d: Devoir): Promise<void>;
  supprimerDevoir(id: string): Promise<void>;
  copiesDevoir(devoirId: string): Promise<Copie[]>;
  noterCopie(devoirId: string, eleveId: string, noteFinale: number | null, appreciation: string): Promise<void>;
  progressionsClasse(classeId: string): Promise<ProgressionLigne[]>;
  tentativesClasse(classeId: string): Promise<TentativeEleve[]>;
}

export const genererCode = (): string => {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from({ length: 7 }, () => A[Math.floor(Math.random() * A.length)]).join('');
};

export const nouvelId = (): string =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
