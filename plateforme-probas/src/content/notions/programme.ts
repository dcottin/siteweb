/**
 * Ce que les programmes officiels placent plus tard que la classe : une question qui en parle est écartée des séries de la classe.
 * Sixième : programme de 2025. Cinquième : programme de 2026. Quatrième et troisième : programme de 2020 et repères de 2019.
 * Bac pro : programmes de 2019 (seconde) et 2020 (première, terminale). Les tests vérifient que rien n'en reste à l'écran.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
type Regle = { sauf?: RegExp; seulement?: RegExp; r: RegExp };

const LETTRE = /(?:\d|[+−×(=][\s\u00a0]*)_?[nxy](?![\p{L}\d])|(?<![\p{L}\d])_?[nxy][\s\u00a0]*(?:[+−×=²)]|\^)/u;

export const TROP_TOT: Record<string, Regle[]> = {
  sixieme: [
    // aucun calcul avec une lettre, aucune vitesse, aucun indicateur de dispersion
    { r: LETTRE },
    { r: /irréductible|étendue|médiane(?!\p{L})|km\/h|coefficient de proportionnalité|produit en croix|hypoténuse/iu },
    { seulement: /^b_codage/, r: /médiatrice/i },
    { seulement: /^frac|^fracomp/, r: /simplifi/i }
  ],
  cinquieme: [
    { r: /irréductible|étendue|univers(?!\p{L})|hypoténuse|cosinus|racine carrée|\^\{−/iu },
    { seulement: /proba/, r: /événement contraire|incompatible/i },
    // un pourcentage d'évolution se traduit par un coefficient en troisième seulement
    { seulement: /pourcent/, r: /coefficient|multiplier par [01],\d/i },
    // pyramides et cônes : quatrième ; boules : troisième
    { seulement: /volum|pave|patron|solide/, r: /cône|pyramide|boule|sphère/i }
  ],
  quatrieme: [
    { r: /irréductible|boule(?=s? de rayon)|sphère|sinus(?<!cosinus)|tangente|étendue/iu },
    { seulement: /volum|pave|pyram/, r: /boule|sphère/i }
  ],
  troisieme: [{ r: /arbre pondéré|arbre de probabilité|univers(?!\p{L})/iu }],
  seconde: [{ r: /arbre pondéré|probabilité conditionnelle|dériv|suite (?:arithmétique|géométrique)|logarithme|\bliste\b.*append/iu }],
  premiere: [{ r: /arbre pondéré|logarithme|exponentielle|intérêts composés/iu }],
  terminale: []
};

/** ce texte parle-t-il d'une notion que la classe n'a pas encore étudiée ? */
export const tropTot = (classe: string, id: string, texte: string): boolean => (TROP_TOT[classe] || []).some((z) => !(z.seulement && !z.seulement.test(id)) && !z.sauf?.test(id) && z.r.test(texte));
export const aDesRegles = (classe: string): boolean => !!TROP_TOT[classe]?.length;

/** mots remplacés dans les énoncés d'une classe qui ne les connaît pas encore */
const AVANT_LA_TROISIEME: [RegExp, string][] = [
  [/la forme d['’]une fraction irréductible/g, 'la forme d’une fraction, la plus simple possible'],
  [/(?:une|la) fraction irréductible/g, 'la fraction la plus simple possible'],
  [/ \(fraction irréductible\)/g, ' (fraction la plus simple possible)']
];
const MOTS: Record<string, [RegExp, string][]> = {
  sixieme: [[/ sous la forme d['’]une fraction irréductible/g, ' sous la forme d’une fraction'], ...AVANT_LA_TROISIEME],
  cinquieme: AVANT_LA_TROISIEME,
  quatrieme: AVANT_LA_TROISIEME
};
export const motsDeClasse = (classe: string, s: string): string => (MOTS[classe] || []).reduce((t, [r, v]) => t.replace(r, v), s);
/** question écrite avec les mots de la classe */
export function pourClasse<Q extends { q: string; expl: string }>(classe: string, q: Q): Q {
  if (!MOTS[classe]) return q;
  const z: any = { ...q };
  for (const k of ['q', 'expl', 'hint', 'body']) if (typeof z[k] === 'string') z[k] = motsDeClasse(classe, z[k]);
  return z;
}
