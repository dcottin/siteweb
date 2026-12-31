/** Clés de progression d'un élève et activation dont chacune dépend (contrôlée aussi par la base). */
export const cleProgression = {
  rappels: (s: string) => `${s}:rappels`,
  controle: (s: string) => `${s}:controle`,
  activite: (s: string, k: number) => `${s}:act:${k}`,
  cours: (s: string, k: number) => `${s}:cours:${k}`,
  serie: (s: string, k: number, lv: number) => `${s}:ex:${k}:${lv}`,
  problemes: (s: string) => `${s}:pb`,
  filiere: (s: string) => `${s}:filiere`,
  jeux: (s: string) => `${s}:jeux`,
  bilan: (s: string) => `${s}:bilan`
};

/** Activation requise pour enregistrer une progression. */
export function activationDe(cle: string): string {
  const [s, t, k] = cle.split(':');
  if (t === 'act') return `act:${s}:${k}`;
  if (t === 'cours') return `cours:${s}:${k}`;
  if (t === 'ex') return `ex:${s}:${k}`;
  return `seq:${s}`;
}

export interface ProgControle {
  notes: number[];
  meilleure: number;
  dernieres: string[];
}
export interface ProgActivite {
  graine: string;
  /** nombre de blocs actifs terminés */
  pos: number;
  justes: number;
  total: number;
  fini: boolean;
}
export interface ProgCours {
  vu: boolean;
  ecran: number;
}
export interface ProgSerie {
  graine: string;
  idx: number;
  /** réussite du premier coup de chaque question faite */
  premiers: boolean[];
  valide: boolean;
  meilleur: number;
  essais: number;
}
export interface ProgBilan {
  notes: number[];
  meilleure: number;
}
export interface ProgJeux {
  croises?: number;
  meles?: number;
  association?: number;
}
export interface ProgProblemes {
  faits: string[];
}
export interface ProgFiliere {
  fini: boolean;
  justes: number;
  total: number;
}
