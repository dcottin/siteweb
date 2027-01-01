/** État global : service de données, profil connecté, classe, activations, progression et tentatives de l'élève. */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { obtenirService, modeDemo } from '../services/index';
import type { Classe, DataService, Profil } from '../services/types';
import { cleOuverte, clesSequence, type Activations } from '../services/activation';
import { activationDe } from '../services/progression';
import type { Tentative } from '../exerciseur/moteur';
import type { FiliereId } from '../data/filieres';
import { TOUT, chargerContenus } from '../content/index';

interface Etat {
  service: DataService | null;
  pret: boolean;
  profil: Profil | null;
  classe: Classe | null;
  activations: Activations;
  progressions: Record<string, unknown>;
  tentatives: Tentative[];
  /** aperçu professeur : tout est ouvert, rien n'est enregistré */
  apercu: boolean;
  filiere: FiliereId;
  setFiliereApercu: (f: FiliereId) => void;
  ouvert: (cle: string) => boolean;
  prog: <T>(cle: string) => T | undefined;
  sauver: (cle: string, donnees: unknown) => Promise<void>;
  tenter: (t: Omit<Tentative, 'date'>, activation: string | null) => Promise<void>;
  connecter: (p: Profil) => Promise<void>;
  deconnecter: () => Promise<void>;
  recharger: () => Promise<void>;
  erreur: string | null;
  setErreur: (e: string | null) => void;
  demo: boolean;
}

const Ctx = createContext<Etat | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [service, setService] = useState<DataService | null>(null);
  const [pret, setPret] = useState(false);
  const [profil, setProfil] = useState<Profil | null>(null);
  const [classe, setClasse] = useState<Classe | null>(null);
  const [activations, setActivations] = useState<Activations>({});
  const [progressions, setProgressions] = useState<Record<string, unknown>>({});
  const [tentatives, setTentatives] = useState<Tentative[]>([]);
  const [filiereApercu, setFiliereApercu] = useState<FiliereId>('commun');
  const [erreur, setErreur] = useState<string | null>(null);

  const charger = useCallback(async (s: DataService, p: Profil | null) => {
    setProfil(p);
    if (p && p.role === 'student' && p.classeId) {
      const [c, a, pr, t] = await Promise.all([s.classe(p.classeId), s.activations(p.classeId), s.progressions(p.id), s.tentatives(p.id)]);
      setClasse(c);
      setActivations(a);
      setProgressions(pr);
      setTentatives(t);
    } else {
      setClasse(null);
      setActivations({});
      setProgressions({});
      setTentatives([]);
    }
  }, []);

  useEffect(() => {
    let vivant = true;
    Promise.all([obtenirService(), chargerContenus()])
      .then(async ([s]) => {
        const p = await s.session();
        if (!vivant) return;
        setService(s);
        await charger(s, p);
      })
      .catch((e) => setErreur(String(e.message || e)))
      .finally(() => vivant && setPret(true));
    return () => {
      vivant = false;
    };
  }, [charger]);

  const apercu = profil?.role === 'teacher';
  const toutOuvert = useMemo(() => Object.fromEntries(TOUT.flatMap((s) => clesSequence(s.id)).map((k) => [k, true])), []);
  const A = apercu ? toutOuvert : activations;

  const etat: Etat = {
    service,
    pret,
    profil,
    classe,
    activations: A,
    progressions,
    tentatives,
    apercu,
    filiere: apercu ? filiereApercu : classe?.filiere || 'commun',
    setFiliereApercu,
    ouvert: (cle) => cleOuverte(A, cle),
    prog: <T,>(cle: string) => progressions[cle] as T | undefined,
    sauver: async (cle, donnees) => {
      setProgressions((p) => ({ ...p, [cle]: donnees }));
      if (apercu || !service || !profil) return;
      try {
        await service.enregistrerProgression(cle, activationDe(cle), donnees);
      } catch (e) {
        setErreur((e as Error).message);
      }
    },
    tenter: async (t, activation) => {
      const tt = { ...t, date: new Date().toISOString() };
      setTentatives((L) => [...L, tt]);
      if (apercu || !service || !profil) return;
      try {
        await service.ajouterTentative(tt, activation);
      } catch (e) {
        setErreur((e as Error).message);
      }
    },
    connecter: async (p) => {
      if (service) await charger(service, p);
    },
    deconnecter: async () => {
      if (service) await service.deconnexion();
      await charger(service!, null);
    },
    recharger: async () => {
      if (service) await charger(service, await service.session());
    },
    erreur,
    setErreur,
    demo: modeDemo
  };
  return <Ctx.Provider value={etat}>{children}</Ctx.Provider>;
}

export function useApp(): Etat {
  const c = useContext(Ctx);
  if (!c) throw new Error('AppProvider manquant');
  return c;
}
