/** XP, régularité et séries : calculés à partir des tentatives (mêmes règles pour l'élève et le professeur). */
import type { Tentative } from '../../exerciseur/moteur';

export const xp = (T: Tentative[]): number => T.reduce((s, t) => s + (t.premier ? 10 : t.ok ? 4 : 1), 0);

/** objectif quotidien : dix réponses justes du premier coup */
export const OBJECTIF_JOUR = 100;
export const xpDuJour = (T: Tentative[], maintenant = new Date()): number => xp(T.filter((t) => jourDe(t.date) === maintenant.toISOString().slice(0, 10)));

const jourDe = (d: string) => d.slice(0, 10);

/** jours d'activité sur les 14 derniers jours, et série de jours consécutifs en cours */
export function regularite(T: Tentative[], maintenant = new Date()): { jours14: number; serie: number; derniere: string | null } {
  const J = new Set(T.map((t) => jourDe(t.date)));
  const j = (n: number) => new Date(maintenant.getTime() - n * 86400000).toISOString().slice(0, 10);
  let jours14 = 0;
  for (let n = 0; n < 14; n++) if (J.has(j(n))) jours14++;
  let serie = 0;
  for (let n = J.has(j(0)) ? 0 : 1; J.has(j(n)); n++) serie++;
  const derniere = T.length ? T.map((t) => t.date).sort().slice(-1)[0] : null;
  return { jours14, serie, derniere };
}
