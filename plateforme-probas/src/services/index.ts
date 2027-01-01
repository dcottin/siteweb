/** Choix du service : Supabase si les variables d'environnement sont présentes, sinon mode démo local. */
import type { DataService } from './types';
import { chargerContenus } from '../content/index';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const cle = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const modeDemo = !(url && cle);

let service: Promise<DataService> | null = null;
/** Supabase est chargé à la demande : le mode démo ne télécharge pas son client. */
export const obtenirService = (): Promise<DataService> =>
  (service ||= modeDemo ? Promise.all([import('./demo'), chargerContenus()]).then(([m]) => new m.DemoService()) : import('./supabase').then((m) => new m.SupabaseService(url!, cle!)));
