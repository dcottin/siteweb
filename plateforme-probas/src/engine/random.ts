/**
 * Hasard reproductible.
 * Tous les générateurs (contenus migrés, exerciseur, DM) tirent leurs nombres ici.
 * Par défaut le hasard est « frais » ; `avecGraine` rend un tirage déterministe
 * (reprise d'une activité, sujets individualisés de DM).
 */

/** Générateur pseudo-aléatoire mulberry32 : rapide, 32 bits, suffisant pour des exercices. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Empreinte 32 bits d'une chaîne (FNV-1a), utilisée pour `seed = hash(dm_id + student_id)`. */
export function hashString(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

let courant: () => number = Math.random;

/** Nombre au hasard dans [0 ; 1[ (remplace Math.random dans tous les contenus). */
export const alea = (): number => courant();

/** Exécute `f` avec un hasard déterministe tiré de `graine`, puis rétablit le hasard précédent. */
export function avecGraine<T>(graine: number | string, f: () => T): T {
  const avant = courant;
  courant = mulberry32(typeof graine === 'string' ? hashString(graine) : graine);
  try {
    return f();
  } finally {
    courant = avant;
  }
}

/** Entier au hasard entre a et b inclus. */
export const R = (a: number, b: number): number => a + Math.floor(alea() * (b - a + 1));

/** Un élément au hasard. */
export function pick<T>(a: readonly T[]): T {
  return a[Math.floor(alea() * a.length)];
}

/** Copie mélangée (Fisher-Yates). */
export function shuffle<T>(a: readonly T[]): T[] {
  const c = a.slice();
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(alea() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

/** Nouvelle graine au hasard (non déterministe). */
export const nouvelleGraine = (): number => Math.floor(Math.random() * 2 ** 31);
