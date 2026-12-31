/**
 * Service Supabase : Auth e-mail + mot de passe, PostgreSQL (hébergé en UE), Row Level Security.
 * Toutes les règles d'accès sont dans supabase/schema.sql : ce client ne fait que les appeler.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Copie, Devoir } from '../dm/devoirs';
import type { Tentative } from '../exerciseur/moteur';
import type { Activations } from './activation';
import type { Classe, DataService, Inscription, Profil, ProgressionLigne, TentativeEleve } from './types';

type Ligne = Record<string, any>;

const profil = (r: Ligne): Profil => ({ id: r.id, email: r.email, prenom: r.prenom, nom: r.nom, role: r.role, classeId: r.classe_id, creeLe: r.cree_le });
const classe = (r: Ligne): Classe => ({
  id: r.id,
  nom: r.nom,
  niveau: r.niveau,
  filiere: r.filiere,
  code: r.code,
  archivee: r.archivee,
  annee: r.annee,
  enseignantId: r.enseignant_id,
  creeLe: r.cree_le
});
const devoir = (r: Ligne): Devoir => ({
  id: r.id,
  enseignantId: r.enseignant_id,
  titre: r.titre,
  consignes: r.consignes,
  items: r.items,
  individualise: r.individualise,
  essais: r.essais,
  corrige: r.corrige,
  ouverture: r.ouverture,
  limite: r.limite,
  tolerance: r.tolerance ?? undefined,
  classes: (r.devoirs_classes || []).map((x: Ligne) => x.classe_id),
  creeLe: r.cree_le
});
const copie = (r: Ligne): Copie => ({
  devoirId: r.devoir_id,
  eleveId: r.eleve_id,
  reponses: r.reponses || {},
  statut: r.statut,
  debut: r.debut,
  renduLe: r.rendu_le ?? undefined,
  noteFinale: r.note_finale,
  appreciation: r.appreciation ?? '',
  maj: r.maj
});
const tentative = (r: Ligne): TentativeEleve => ({
  eleveId: r.eleve_id,
  competence: r.competence,
  ok: r.ok,
  premier: r.premier,
  lv: r.lv,
  date: r.date,
  origine: r.origine
});

const erreur = (e: { message: string } | null) => {
  if (!e) return;
  const m = e.message || '';
  if (/Invalid login credentials/i.test(m)) throw new Error('Adresse e-mail ou mot de passe incorrect.');
  if (/code classe/i.test(m)) throw new Error('Code classe inconnu : le demander au professeur.');
  if (/already registered/i.test(m)) throw new Error('Un compte existe déjà avec cette adresse.');
  if (/row-level security/i.test(m)) throw new Error('Action non autorisée (contenu fermé ou réservé).');
  throw new Error(m);
};

export class SupabaseService implements DataService {
  readonly mode = 'supabase' as const;
  readonly sb: SupabaseClient;
  constructor(url: string, cle: string) {
    this.sb = createClient(url, cle, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
    // lien « mot de passe oublié » : ouvrir l'écran de choix du nouveau mot de passe
    this.sb.auth.onAuthStateChange((e) => {
      if (e === 'PASSWORD_RECOVERY') window.location.hash = '#/mot-de-passe';
    });
  }
  private async uid(): Promise<string> {
    const { data } = await this.sb.auth.getUser();
    if (!data.user) throw new Error('Session expirée : se reconnecter.');
    return data.user.id;
  }

  async session() {
    const { data } = await this.sb.auth.getSession();
    if (!data.session) return null;
    const { data: p, error } = await this.sb.from('profiles').select('*').eq('id', data.session.user.id).maybeSingle();
    erreur(error);
    return p ? profil(p) : null;
  }
  async connexion(email: string, motDePasse: string) {
    const { error } = await this.sb.auth.signInWithPassword({ email: email.trim(), password: motDePasse });
    erreur(error);
    const p = await this.session();
    if (!p) throw new Error('Profil introuvable.');
    return p;
  }
  async inscription(i: Inscription) {
    if (!i.professeur) {
      const { data: ok, error: e0 } = await this.sb.rpc('code_classe_valide', { p_code: i.code.trim().toUpperCase() });
      erreur(e0);
      if (!ok) throw new Error('Code classe inconnu : le demander au professeur.');
    }
    const { data, error } = await this.sb.auth.signUp({
      email: i.email.trim(),
      password: i.motDePasse,
      options: { data: { prenom: i.prenom.trim(), nom: i.nom.trim(), code_classe: i.professeur ? '' : i.code.trim().toUpperCase() }, emailRedirectTo: window.location.origin + window.location.pathname }
    });
    erreur(error);
    if (!data.session) throw new Error('Compte créé : ouvrir le lien reçu par e-mail pour confirmer l\u2019adresse, puis se connecter.');
    const p = await this.session();
    if (!p) throw new Error('Profil introuvable.');
    return p;
  }
  async deconnexion() {
    await this.sb.auth.signOut();
  }
  async changerMotDePasse(nouveau: string) {
    const { error } = await this.sb.auth.updateUser({ password: nouveau });
    erreur(error);
  }

  async classe(id: string) {
    const { data, error } = await this.sb.from('classes').select('*').eq('id', id).maybeSingle();
    erreur(error);
    return data ? classe(data) : null;
  }
  async activations(classeId: string) {
    const { data, error } = await this.sb.from('activations').select('cle, actif').eq('classe_id', classeId);
    erreur(error);
    return Object.fromEntries((data || []).map((r) => [r.cle, r.actif])) as Activations;
  }
  async progressions(eleveId: string) {
    const { data, error } = await this.sb.from('progressions').select('cle, donnees').eq('eleve_id', eleveId);
    erreur(error);
    return Object.fromEntries((data || []).map((r) => [r.cle, r.donnees]));
  }
  async enregistrerProgression(cle: string, activation: string, donnees: unknown) {
    const eleve_id = await this.uid();
    const { error } = await this.sb.from('progressions').upsert({ eleve_id, cle, activation, donnees, maj: new Date().toISOString() });
    erreur(error);
  }
  async tentatives(eleveId: string) {
    const { data, error } = await this.sb.from('tentatives').select('*').eq('eleve_id', eleveId).order('date', { ascending: true }).limit(5000);
    erreur(error);
    return (data || []).map(tentative) as Tentative[];
  }
  async ajouterTentative(t: Tentative, activation: string | null) {
    const eleve_id = await this.uid();
    const { error } = await this.sb.from('tentatives').insert({ eleve_id, activation, competence: t.competence, ok: t.ok, premier: t.premier, lv: t.lv, origine: t.origine, date: t.date });
    erreur(error);
  }
  async devoirsEleve(classeId: string) {
    const { data, error } = await this.sb.from('devoirs').select('*, devoirs_classes!inner(classe_id)').eq('devoirs_classes.classe_id', classeId);
    erreur(error);
    return (data || []).map(devoir);
  }
  async copie(devoirId: string, eleveId: string) {
    const { data, error } = await this.sb.from('copies').select('*').eq('devoir_id', devoirId).eq('eleve_id', eleveId).maybeSingle();
    erreur(error);
    return data ? copie(data) : null;
  }
  async enregistrerCopie(c: Copie) {
    const { error } = await this.sb.from('copies').upsert({
      devoir_id: c.devoirId,
      eleve_id: c.eleveId,
      reponses: c.reponses,
      statut: c.statut,
      debut: c.debut,
      rendu_le: c.renduLe ?? null,
      maj: c.maj
    });
    erreur(error);
  }

  async classes() {
    const { data, error } = await this.sb.from('classes').select('*').order('cree_le');
    erreur(error);
    return (data || []).map(classe);
  }
  async creerClasse(c: Pick<Classe, 'nom' | 'niveau' | 'filiere' | 'annee'>) {
    const enseignant_id = await this.uid();
    const { data, error } = await this.sb.from('classes').insert({ ...c, enseignant_id }).select('*').single();
    erreur(error);
    return classe(data!);
  }
  async modifierClasse(id: string, patch: Partial<Pick<Classe, 'nom' | 'niveau' | 'filiere' | 'annee' | 'archivee'>>) {
    const { error } = await this.sb.from('classes').update(patch).eq('id', id);
    erreur(error);
  }
  async regenererCode(id: string) {
    const { data, error } = await this.sb.rpc('regenerer_code', { p_classe: id });
    erreur(error);
    return data as string;
  }
  async eleves(classeId: string) {
    const { data, error } = await this.sb.from('profiles').select('*').eq('classe_id', classeId).eq('role', 'student').order('nom');
    erreur(error);
    return (data || []).map(profil);
  }
  async retirerEleve(eleveId: string) {
    const { error } = await this.sb.rpc('retirer_eleve', { p_eleve: eleveId });
    erreur(error);
  }
  async reinitialiserMotDePasse(eleve: Profil) {
    const { error } = await this.sb.auth.resetPasswordForEmail(eleve.email, { redirectTo: window.location.origin + window.location.pathname });
    erreur(error);
    return `Un lien de réinitialisation a été envoyé à ${eleve.email}.`;
  }
  async purgerClasse(classeId: string) {
    const { error } = await this.sb.rpc('purger_classe', { p_classe: classeId });
    erreur(error);
  }
  async definirActivations(classeId: string, cles: string[], actif: boolean) {
    const { error } = await this.sb.from('activations').upsert(cles.map((cle) => ({ classe_id: classeId, cle, actif })));
    erreur(error);
  }
  async devoirs() {
    const { data, error } = await this.sb.from('devoirs').select('*, devoirs_classes(classe_id)').order('cree_le', { ascending: false });
    erreur(error);
    return (data || []).map(devoir);
  }
  async enregistrerDevoir(d: Devoir) {
    const enseignant_id = await this.uid();
    const { error } = await this.sb.from('devoirs').upsert({
      id: d.id,
      enseignant_id,
      titre: d.titre,
      consignes: d.consignes,
      items: d.items,
      individualise: d.individualise,
      essais: d.essais,
      corrige: d.corrige,
      ouverture: d.ouverture,
      limite: d.limite,
      tolerance: d.tolerance ?? null,
      cree_le: d.creeLe
    });
    erreur(error);
    const { error: e1 } = await this.sb.from('devoirs_classes').delete().eq('devoir_id', d.id);
    erreur(e1);
    if (d.classes.length) {
      const { error: e2 } = await this.sb.from('devoirs_classes').insert(d.classes.map((classe_id) => ({ devoir_id: d.id, classe_id })));
      erreur(e2);
    }
  }
  async supprimerDevoir(id: string) {
    const { error } = await this.sb.from('devoirs').delete().eq('id', id);
    erreur(error);
  }
  async copiesDevoir(devoirId: string) {
    const { data, error } = await this.sb.from('copies').select('*').eq('devoir_id', devoirId);
    erreur(error);
    return (data || []).map(copie);
  }
  async noterCopie(devoirId: string, eleveId: string, noteFinale: number | null, appreciation: string) {
    const { error } = await this.sb.rpc('noter_copie', { p_devoir: devoirId, p_eleve: eleveId, p_note: noteFinale, p_appreciation: appreciation });
    erreur(error);
  }
  async progressionsClasse(classeId: string) {
    const { data, error } = await this.sb.from('progressions').select('eleve_id, cle, donnees, maj, profiles!inner(classe_id)').eq('profiles.classe_id', classeId);
    erreur(error);
    return (data || []).map((r: Ligne) => ({ eleveId: r.eleve_id, cle: r.cle, donnees: r.donnees, maj: r.maj })) as ProgressionLigne[];
  }
  async tentativesClasse(classeId: string) {
    const { data, error } = await this.sb.from('tentatives').select('*, profiles!inner(classe_id)').eq('profiles.classe_id', classeId).limit(20000);
    erreur(error);
    return (data || []).map(tentative);
  }
}
