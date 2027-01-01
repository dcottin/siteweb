import { sequencesDe, type Niveau } from '../../content/index';
import { competence, type Tentative } from '../../exerciseur/moteur';
/** Chargement des données du professeur (hook générique avec rechargement). */
import { useCallback, useEffect, useState } from 'react';
import { useApp } from '../../app/contexte';
import type { DataService } from '../../services/types';

export function useDonnees<T>(f: (s: DataService) => Promise<T>, deps: unknown[] = []): { d: T | null; recharger: () => void; erreur: string | null } {
  const a = useApp();
  const [d, setD] = useState<T | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!a.service) return;
    let vivant = true;
    f(a.service)
      .then((x) => vivant && setD(x))
      .catch((e) => vivant && setErreur(e.message));
    return () => {
      vivant = false;
    };
  }, [a.service, n, ...deps]); // eslint-disable-line react-hooks/exhaustive-deps
  return { d, erreur, recharger: useCallback(() => setN((x) => x + 1), []) };
}

export const dateFr = (d: string | undefined | null) => (d ? new Date(d).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }) : '—');

export function telecharger(nom: string, contenu: string, type = 'text/csv;charset=utf-8') {
  const b = new Blob([contenu], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(b);
  // nom de fichier en ASCII : certains navigateurs ignorent un nom accentué pour un fichier blob
  a.download = nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w.-]+/g, '-');
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** Chapitre le plus travaillé (d'après les réponses), sinon le premier du niveau. */
export function sequenceTravaillee(niveau: Niveau, T: Tentative[]): string {
  const n = new Map<string, number>();
  for (const t of T) {
    const s = competence(t.competence)?.sequence;
    if (s) n.set(s, (n.get(s) || 0) + 1);
  }
  return [...n].sort((a, b) => b[1] - a[1])[0]?.[0] || sequencesDe(niveau)[0].id;
}
