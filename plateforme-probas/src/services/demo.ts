/**
 * Mode démo : toute l'application fonctionne sans serveur, données dans le localStorage du navigateur.
 * Activé automatiquement quand VITE_SUPABASE_URL ou VITE_SUPABASE_ANON_KEY manquent.
 * Comptes pré-remplis (mot de passe « demo ») : prof@demo.fr et eleve6e@demo.fr … eleveTle@demo.fr (un élève par niveau).
 * Les mêmes règles que la base (rôle verrouillé, activations, copies) sont appliquées ici.
 */
import { mulberry32 } from '../engine/random';
import { infoSequence, type Niveau } from '../content/index';
import { bonneReponse } from '../engine/answer';
import { competencesSequence, type Tentative } from '../exerciseur/moteur';
import { nouvelleCopie, rendre, repondre, sujetDm, type Copie, type Devoir } from '../dm/devoirs';
import { activationsParDefaut, cleOuverte, type Activations } from './activation';
import { activationDe, cleProgression } from './progression';
import { genererCode, nouvelId, type Classe, type DataService, type Inscription, type Profil, type ProgressionLigne, type TentativeEleve } from './types';
import type { FiliereId } from '../data/filieres';

interface Compte extends Profil {
  motDePasse: string;
}
interface Base {
  version: number;
  comptes: Compte[];
  classes: Classe[];
  activations: Record<string, Activations>;
  progressions: ProgressionLigne[];
  tentatives: TentativeEleve[];
  devoirs: Devoir[];
  copies: Copie[];
}

const CLE = 'plateforme-probas:demo:v2';
const CLE_SESSION = 'plateforme-probas:demo:session';
const VERSION = 2;
export const MOT_DE_PASSE_DEMO = 'demo';

const jour = 86400000;
const iso = (t: number) => new Date(t).toISOString();

/** chapitre travaillé par chaque classe de démonstration */
const SEQ_DEMO: Record<Niveau, string> = { '6e': 'sixieme-k0', '5e': 'cinquieme-k1', '4e': 'quatrieme-k3', '3e': 'troisieme-k2', '2de': 'probas-2de', '1re': 'probas-1re', Tle: 'probas-tle' };
/** exercice tableur du DM de démonstration (lycée) */
const TABLEUR_DEMO: Partial<Record<Niveau, string>> = { '2de': 't2-simulation', '1re': 't1-croise', Tle: 'tT-conditionnelle' };

export function baseDemo(maintenant = Date.now()): Base {
  const rnd = mulberry32(20261231);
  const r = (a: number, b: number) => a + Math.floor(rnd() * (b - a + 1));
  const prof: Compte = { id: 'prof-demo', email: 'prof@demo.fr', motDePasse: MOT_DE_PASSE_DEMO, prenom: 'Camille', nom: 'Martin', role: 'teacher', classeId: null, creeLe: iso(maintenant - 60 * jour) };
  const defs: [string, Niveau, FiliereId, string][] = [
    ['2PRO MRC', '2de', 'commerce', 'DEMO2DE'],
    ['1PRO MSPC', '1re', 'industrie', 'DEMO1RE'],
    ['TPRO AGORA', 'Tle', 'gestion', 'DEMOTLE'],
    ['3e prépa-métiers', '3e', 'commun', 'DEMO3E'],
    ['4e B', '4e', 'commun', 'DEMO4E'],
    ['5e A', '5e', 'commun', 'DEMO5E'],
    ['6e C', '6e', 'commun', 'DEMO6E']
  ];
  const classes: Classe[] = defs.map(([nom, niveau, filiere, code], i) => ({
    id: `classe-${niveau}`,
    nom,
    niveau,
    filiere,
    code,
    archivee: false,
    annee: '2026-2027',
    enseignantId: prof.id,
    creeLe: iso(maintenant - (50 - i) * jour)
  }));
  const activations: Record<string, Activations> = {};
  classes.forEach((c) => (activations[c.id] = Object.fromEntries(activationsParDefaut(c.niveau).map((k) => [k, true]))));
  // la 3e partie de Terminale n'est pas encore ouverte : montre la matrice d'activation
  activations['classe-Tle']['partie:probas-tle:2'] = false;

  const prenoms = ['Inès', 'Yanis', 'Léa', 'Nathan', 'Sarah', 'Lucas', 'Manon', 'Adam', 'Chloé', 'Rayan', 'Jade', 'Hugo', 'Lina', 'Noah', 'Emma'];
  const noms = ['B.', 'D.', 'F.', 'G.', 'K.', 'L.', 'M.', 'N.', 'P.', 'R.', 'S.', 'T.'];
  const comptes: Compte[] = [prof];
  const tentatives: TentativeEleve[] = [];
  const progressions: ProgressionLigne[] = [];
  classes.forEach((c, ci) => {
    const seq = infoSequence(SEQ_DEMO[c.niveau])!;
    const comps = competencesSequence(seq.id);
    for (let e = 0; e < (ci < 3 ? 6 : 4); e++) {
      const principal = e === 0;
      const id = principal ? `eleve-${c.niveau}` : `eleve-${c.niveau}-${e}`;
      comptes.push({
        id,
        email: principal ? `eleve${c.niveau}@demo.fr` : `eleve${c.niveau}.${e}@demo.fr`,
        motDePasse: MOT_DE_PASSE_DEMO,
        prenom: prenoms[(ci * 5 + e) % prenoms.length],
        nom: noms[(ci * 3 + e) % noms.length],
        role: 'student',
        classeId: c.id,
        creeLe: iso(maintenant - 40 * jour)
      });
      if (principal) continue; // le compte de test commence au début du parcours
      const niveauEleve = 0.45 + rnd() * 0.5;
      const nbJours = r(3, 14);
      for (let d = 0; d < nbJours; d++) {
        const date = maintenant - r(0, 20) * jour - r(0, 8) * 3600000;
        for (let n = 0; n < r(4, 10); n++) {
          const comp = comps[r(0, Math.min(comps.length - 1, 4 + e))];
          const lv = r(1, 3);
          const premier = rnd() < niveauEleve - (lv - 1) * 0.08;
          tentatives.push({ eleveId: id, competence: comp.id, ok: premier || rnd() < 0.5, premier, lv, date: iso(date + n * 60000), origine: rnd() < 0.5 ? 'exerciseur' : 'serie' });
        }
      }
      const note = Math.min(20, Math.round((10 + niveauEleve * 10) * 2) / 2);
      progressions.push({ eleveId: id, cle: cleProgression.controle(seq.id), donnees: { notes: [note], meilleure: note, dernieres: [] }, maj: iso(maintenant - 30 * jour) });
      if (note > 15) {
        progressions.push({ eleveId: id, cle: cleProgression.activite(seq.id, 0), donnees: { graine: `demo-${id}`, pos: 999, justes: r(8, 14), total: 14, fini: true }, maj: iso(maintenant - 25 * jour) });
        const valide = rnd() < niveauEleve;
        progressions.push({
          eleveId: id,
          cle: cleProgression.serie(seq.id, 0, 1),
          donnees: { graine: `demo-${id}-s`, idx: 24, premiers: Array.from({ length: 24 }, () => rnd() < niveauEleve), valide, meilleur: valide ? 0.8 : 0.6, essais: 1 },
          maj: iso(maintenant - 20 * jour)
        });
      }
    }
  });

  const devoirs: Devoir[] = classes.map((c, i) => {
    const seq = infoSequence(SEQ_DEMO[c.niveau])!;
    const comps = competencesSequence(seq.id);
    const passe = i === 1;
    return {
      id: `dm-demo-${c.niveau}`,
      enseignantId: prof.id,
      titre: `DM : ${seq.titre}`,
      consignes: 'Faire les exercices dans l\u2019ordre. Le travail est enregistré automatiquement : il est possible de reprendre plus tard.',
      items: [
        { type: 'competence', competence: comps[0].id, lv: 1, points: 4 },
        { type: 'competence', competence: comps[1].id, lv: 2, points: 4 },
        { type: 'competence', competence: comps[Math.min(3, comps.length - 1)].id, lv: 2, points: 6 },
        ...(TABLEUR_DEMO[c.niveau] ? [{ type: 'tableur', exo: TABLEUR_DEMO[c.niveau], lv: 1, points: 6 }] : [{ type: 'competence', competence: comps[comps.length - 1].id, lv: 1, points: 6 }])
      ],
      individualise: true,
      essais: 2,
      corrige: 'apres-rendu',
      ouverture: iso(maintenant - 10 * jour),
      limite: iso(maintenant + (passe ? -2 : 7) * jour),
      classes: [c.id],
      creeLe: iso(maintenant - 11 * jour)
    } as Devoir;
  });

  const copies: Copie[] = [];
  devoirs.forEach((dm) => {
    const c = classes.find((x) => x.id === dm.classes[0])!;
    comptes
      .filter((x) => x.classeId === c.id && x.id !== `eleve-${c.niveau}`)
      .forEach((el, n) => {
        if (n === 4) return; // non commencé
        const sujet = sujetDm(dm, el.id, c.filiere);
        let cp = nouvelleCopie(dm, el.id, iso(maintenant - 5 * jour));
        sujet.forEach((q, k) => {
          if (n === 3 && k > 1) return; // en cours
          const juste = rnd() < 0.7;
          const rep = juste ? bonneReponse(q.question) : q.question.kind === 'num' ? '0' : bonneReponse(q.question);
          cp = repondre(dm, sujet, cp, k, juste ? rep : typeof rep === 'string' ? rep + '1' : rep, iso(maintenant - 4 * jour)).copie;
        });
        if (n < 3) cp = rendre(cp, iso(maintenant - 3 * jour));
        if (n === 0) cp = { ...cp, appreciation: 'Travail sérieux et soigné.' };
        copies.push(cp);
      });
  });

  return { version: VERSION, comptes, classes, activations, progressions, tentatives, devoirs, copies };
}

const sansMdp = ({ motDePasse: _m, ...p }: Compte): Profil => p;

export class DemoService implements DataService {
  readonly mode = 'demo' as const;
  private db: Base;
  private moi: string | null;
  constructor(private store: Storage = window.localStorage) {
    const brut = store.getItem(CLE);
    let db: Base | null = null;
    try {
      db = brut ? (JSON.parse(brut) as Base) : null;
    } catch {
      db = null;
    }
    this.db = db && db.version === VERSION ? db : baseDemo();
    this.moi = store.getItem(CLE_SESSION);
    this.sauver();
  }
  private sauver() {
    this.store.setItem(CLE, JSON.stringify(this.db));
  }
  /** remet les données de démonstration à zéro */
  reinitialiser() {
    this.db = baseDemo();
    this.sauver();
  }
  private moiCompte(): Compte {
    const c = this.db.comptes.find((x) => x.id === this.moi);
    if (!c) throw new Error('Session expirée : se reconnecter.');
    return c;
  }
  private prof(): Compte {
    const c = this.moiCompte();
    if (c.role !== 'teacher') throw new Error('Action réservée au professeur.');
    return c;
  }
  private classeDuProf(id: string): Classe {
    const p = this.prof();
    const c = this.db.classes.find((x) => x.id === id && x.enseignantId === p.id);
    if (!c) throw new Error('Classe introuvable.');
    return c;
  }
  private moiEleve(): Compte {
    const c = this.moiCompte();
    if (c.role !== 'student') throw new Error('Action réservée aux élèves.');
    return c;
  }

  async session() {
    return this.moi ? (this.db.comptes.find((x) => x.id === this.moi) ? sansMdp(this.moiCompte()) : null) : null;
  }
  async connexion(email: string, motDePasse: string) {
    const c = this.db.comptes.find((x) => x.email.toLowerCase() === email.trim().toLowerCase());
    if (!c || c.motDePasse !== motDePasse) throw new Error('Adresse e-mail ou mot de passe incorrect.');
    this.moi = c.id;
    this.store.setItem(CLE_SESSION, c.id);
    return sansMdp(c);
  }
  async inscription(i: Inscription) {
    const email = i.email.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Adresse e-mail non valide.');
    if (i.motDePasse.length < 8) throw new Error('Le mot de passe doit contenir au moins 8 caractères.');
    if (this.db.comptes.some((x) => x.email === email)) throw new Error('Un compte existe déjà avec cette adresse.');
    const classe = i.professeur ? undefined : this.db.classes.find((c) => c.code === i.code.trim().toUpperCase() && !c.archivee);
    if (!i.professeur && !classe) throw new Error('Code classe inconnu : le demander au professeur.');
    const c: Compte = {
      id: nouvelId(),
      email,
      motDePasse: i.motDePasse,
      prenom: i.prenom.trim(),
      nom: i.nom.trim(),
      role: i.professeur ? 'teacher' : 'student',
      classeId: classe ? classe.id : null,
      creeLe: new Date().toISOString()
    };
    this.db.comptes.push(c);
    this.sauver();
    return this.connexion(email, i.motDePasse);
  }
  async deconnexion() {
    this.moi = null;
    this.store.removeItem(CLE_SESSION);
  }
  async changerMotDePasse(nouveau: string) {
    if (nouveau.length < 8) throw new Error('Le mot de passe doit contenir au moins 8 caractères.');
    this.moiCompte().motDePasse = nouveau;
    this.sauver();
  }

  async classe(id: string) {
    const m = this.moiCompte();
    const c = this.db.classes.find((x) => x.id === id) || null;
    if (c && m.role === 'student' && m.classeId !== id) return null;
    if (c && m.role === 'teacher' && c.enseignantId !== m.id) return null;
    return c;
  }
  async activations(classeId: string) {
    const m = this.moiCompte();
    if (m.role === 'student' && m.classeId !== classeId) return {};
    return { ...(this.db.activations[classeId] || {}) };
  }
  async progressions(eleveId: string) {
    const m = this.moiCompte();
    if (m.role === 'student' && m.id !== eleveId) throw new Error('Accès refusé.');
    return Object.fromEntries(this.db.progressions.filter((p) => p.eleveId === eleveId).map((p) => [p.cle, p.donnees]));
  }
  private verifierActivation(activation: string) {
    const m = this.moiEleve();
    if (!m.classeId || !cleOuverte(this.db.activations[m.classeId] || {}, activation)) throw new Error('Ce contenu n\u2019est pas ouvert pour la classe.');
    return m;
  }
  async enregistrerProgression(cle: string, activation: string, donnees: unknown) {
    if (activationDe(cle) !== activation) throw new Error('Clé de progression incohérente.');
    const m = this.verifierActivation(activation);
    const i = this.db.progressions.findIndex((p) => p.eleveId === m.id && p.cle === cle);
    const l = { eleveId: m.id, cle, donnees, maj: new Date().toISOString() };
    if (i >= 0) this.db.progressions[i] = l;
    else this.db.progressions.push(l);
    this.sauver();
  }
  async tentatives(eleveId: string) {
    const m = this.moiCompte();
    if (m.role === 'student' && m.id !== eleveId) throw new Error('Accès refusé.');
    return this.db.tentatives.filter((t) => t.eleveId === eleveId).map(({ eleveId: _e, ...t }) => t as Tentative);
  }
  async ajouterTentative(t: Tentative, activation: string | null) {
    const m = activation ? this.verifierActivation(activation) : this.moiEleve();
    if (!activation && t.origine !== 'dm') throw new Error('Activation manquante.');
    this.db.tentatives.push({ ...t, eleveId: m.id });
    this.sauver();
  }
  async devoirsEleve(classeId: string) {
    const m = this.moiEleve();
    if (m.classeId !== classeId) return [];
    const now = new Date().toISOString();
    return this.db.devoirs.filter((d) => d.classes.includes(classeId) && d.ouverture <= now);
  }
  async copie(devoirId: string, eleveId: string) {
    const m = this.moiCompte();
    if (m.role === 'student' && m.id !== eleveId) throw new Error('Accès refusé.');
    if (m.role === 'teacher' && !this.db.devoirs.some((d) => d.id === devoirId && d.enseignantId === m.id)) throw new Error('Accès refusé.');
    return this.db.copies.find((c) => c.devoirId === devoirId && c.eleveId === eleveId) || null;
  }
  async enregistrerCopie(c: Copie) {
    const m = this.moiEleve();
    if (c.eleveId !== m.id) throw new Error('Accès refusé.');
    const dm = this.db.devoirs.find((d) => d.id === c.devoirId && m.classeId && d.classes.includes(m.classeId));
    if (!dm) throw new Error('Devoir introuvable.');
    const i = this.db.copies.findIndex((x) => x.devoirId === c.devoirId && x.eleveId === m.id);
    if (i >= 0 && this.db.copies[i].statut === 'rendu') throw new Error('Copie déjà rendue.');
    // l'élève ne peut pas écrire la note ni l'appréciation
    const prec = i >= 0 ? this.db.copies[i] : undefined;
    const propre: Copie = { ...c, noteFinale: prec?.noteFinale ?? null, appreciation: prec?.appreciation ?? '' };
    if (i >= 0) this.db.copies[i] = propre;
    else this.db.copies.push(propre);
    this.sauver();
  }

  async classes() {
    const p = this.prof();
    return this.db.classes.filter((c) => c.enseignantId === p.id);
  }
  async creerClasse(c: Pick<Classe, 'nom' | 'niveau' | 'filiere' | 'annee'>) {
    const p = this.prof();
    let code = genererCode();
    while (this.db.classes.some((x) => x.code === code)) code = genererCode();
    const cl: Classe = { ...c, id: nouvelId(), code, archivee: false, enseignantId: p.id, creeLe: new Date().toISOString() };
    this.db.classes.push(cl);
    this.db.activations[cl.id] = Object.fromEntries(activationsParDefaut(cl.niveau).map((k) => [k, true]));
    this.sauver();
    return cl;
  }
  async modifierClasse(id: string, patch: Partial<Pick<Classe, 'nom' | 'niveau' | 'filiere' | 'annee' | 'archivee'>>) {
    Object.assign(this.classeDuProf(id), patch);
    this.sauver();
  }
  async regenererCode(id: string) {
    const c = this.classeDuProf(id);
    let code = genererCode();
    while (this.db.classes.some((x) => x.code === code)) code = genererCode();
    c.code = code;
    this.sauver();
    return code;
  }
  async eleves(classeId: string) {
    this.classeDuProf(classeId);
    return this.db.comptes.filter((x) => x.role === 'student' && x.classeId === classeId).map(sansMdp);
  }
  private eleveDuProf(eleveId: string): Compte {
    const e = this.db.comptes.find((x) => x.id === eleveId && x.role === 'student');
    if (!e || !e.classeId) throw new Error('Élève introuvable.');
    this.classeDuProf(e.classeId);
    return e;
  }
  async retirerEleve(eleveId: string) {
    const e = this.eleveDuProf(eleveId);
    this.effacerDonnees([e.id]);
    e.classeId = null;
    this.sauver();
  }
  async reinitialiserMotDePasse(eleve: Profil) {
    const e = this.eleveDuProf(eleve.id);
    const mdp = 'eleve-' + Math.floor(1000 + Math.random() * 9000);
    e.motDePasse = mdp;
    this.sauver();
    return `Mode démo : nouveau mot de passe provisoire de ${e.prenom} : ${mdp}`;
  }
  private effacerDonnees(ids: string[]) {
    const S = new Set(ids);
    this.db.progressions = this.db.progressions.filter((p) => !S.has(p.eleveId));
    this.db.tentatives = this.db.tentatives.filter((p) => !S.has(p.eleveId));
    this.db.copies = this.db.copies.filter((p) => !S.has(p.eleveId));
  }
  async purgerClasse(classeId: string) {
    const c = this.classeDuProf(classeId);
    const E = this.db.comptes.filter((x) => x.classeId === classeId);
    this.effacerDonnees(E.map((e) => e.id));
    E.forEach((e) => (e.classeId = null));
    c.archivee = true;
    this.sauver();
  }
  async definirActivations(classeId: string, cles: string[], actif: boolean) {
    this.classeDuProf(classeId);
    const A = (this.db.activations[classeId] ||= {});
    cles.forEach((k) => (A[k] = actif));
    this.sauver();
  }
  async devoirs() {
    const p = this.prof();
    return this.db.devoirs.filter((d) => d.enseignantId === p.id);
  }
  async enregistrerDevoir(d: Devoir) {
    const p = this.prof();
    d.classes.forEach((c) => this.classeDuProf(c));
    const i = this.db.devoirs.findIndex((x) => x.id === d.id);
    if (i >= 0 && this.db.devoirs[i].enseignantId !== p.id) throw new Error('Accès refusé.');
    const v = { ...d, enseignantId: p.id };
    if (i >= 0) this.db.devoirs[i] = v;
    else this.db.devoirs.push(v);
    this.sauver();
  }
  async supprimerDevoir(id: string) {
    const p = this.prof();
    this.db.devoirs = this.db.devoirs.filter((d) => !(d.id === id && d.enseignantId === p.id));
    this.db.copies = this.db.copies.filter((c) => c.devoirId !== id || this.db.devoirs.some((d) => d.id === id));
    this.sauver();
  }
  async copiesDevoir(devoirId: string) {
    const p = this.prof();
    if (!this.db.devoirs.some((d) => d.id === devoirId && d.enseignantId === p.id)) throw new Error('Accès refusé.');
    return this.db.copies.filter((c) => c.devoirId === devoirId);
  }
  async noterCopie(devoirId: string, eleveId: string, noteFinale: number | null, appreciation: string) {
    const p = this.prof();
    const dm = this.db.devoirs.find((d) => d.id === devoirId && d.enseignantId === p.id);
    if (!dm) throw new Error('Accès refusé.');
    if (noteFinale !== null && (noteFinale < 0 || noteFinale > 20)) throw new Error('La note doit être comprise entre 0 et 20.');
    let c = this.db.copies.find((x) => x.devoirId === devoirId && x.eleveId === eleveId);
    if (!c) {
      c = nouvelleCopie(dm, eleveId, new Date().toISOString());
      this.db.copies.push(c);
    }
    c.noteFinale = noteFinale;
    c.appreciation = appreciation;
    this.sauver();
  }
  async progressionsClasse(classeId: string) {
    this.classeDuProf(classeId);
    const E = new Set(this.db.comptes.filter((x) => x.classeId === classeId).map((x) => x.id));
    return this.db.progressions.filter((p) => E.has(p.eleveId));
  }
  async tentativesClasse(classeId: string) {
    this.classeDuProf(classeId);
    const E = new Set(this.db.comptes.filter((x) => x.classeId === classeId).map((x) => x.id));
    return this.db.tentatives.filter((p) => E.has(p.eleveId));
  }
}
