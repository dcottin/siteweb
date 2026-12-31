/**
 * Mots des jeux de vocabulaire, par chapitre (repris de lexique.js de Maths en série).
 * Au moins 7 mots de 10 lettres ou moins par chapitre, sinon la grille de mots mêlés est trop petite.
 * Ajouter une séquence = ajouter sa liste ici et la nommer dans CATALOGUE (content/index.ts).
 */
export interface Mot {
  /** mot tel qu'il s'écrit */
  m: string;
  /** définition affichée */
  d: string;
}

const lire = (s: string): Mot[] =>
  s
    .trim()
    .split('\n')
    .map((l) => {
      const [m, d] = l.split('|');
      return { m: m.trim(), d: d.trim() };
    });

export const LEXIQUE: Record<string, Mot[]> = {
  proba2: lire(`issue|Résultat possible d'une expérience aléatoire
univers|Ensemble de toutes les issues
événement|Ensemble d'issues
certain|Qui se produit toujours
impossible|Qui ne se produit jamais
contraire|« Perdre » est l'événement … de « gagner »
échantillon|Série de résultats obtenus en répétant l'expérience
fréquence|Quotient du nombre de fois où l'événement se produit par le nombre d'essais
fluctuation|Variation de la fréquence d'un échantillon à l'autre
étendue|Différence entre la plus grande et la plus petite fréquence
arbre|Schéma qui présente toutes les issues d'une expérience à plusieurs épreuves
chemin|Suite de branches qui correspond à une issue`),
  proba1: lire(`loi|Tableau qui associe une probabilité à chaque issue
équiprobables|Se dit d'issues qui ont la même probabilité
contraire|Il se produit quand l'événement A ne se produit pas
intersection|Elle se note A ∩ B
réunion|Elle se note A ∪ B
incompatibles|Se dit de deux événements qui ne peuvent pas se produire en même temps
croisé|Se dit d'un tableau qui étudie deux caractères
sachant|Mot qui annonce l'information que l'on connaît
conditionnelle|Se dit d'une probabilité calculée dans une partie du groupe
total|Nombre écrit au bout de la ligne ou de la colonne
issue|Résultat possible d'une expérience aléatoire
effectif|Nombre de personnes ou d'objets
diagramme|Dessin formé ici de deux cercles qui se recouvrent`),
  probaT: lire(`arbre|Schéma qui représente les étapes d'une expérience et leurs probabilités
nœud|Point de départ de plusieurs traits
branche|Trait qui relie deux événements
chemin|Trajet complet, du départ jusqu'à une extrémité
intersection|Elle se note A ∩ B
conditionnelle|Se dit d'une probabilité calculée en sachant qu'un événement est réalisé
indépendants|Se dit de deux événements qui ne s'influencent pas
remise|Action de replacer l'objet tiré avant le tirage suivant
aucun|Contraire de « au moins un »
produit|Résultat d'une multiplication
somme|Résultat d'une addition
contraire|Il se produit quand l'événement A ne se produit pas
totale|Se dit de la probabilité obtenue en additionnant plusieurs trajets`)
};

/** Lettres d'un mot pour les grilles : majuscules sans accents, Œ → OE. */
export const lettres = (s: string): string =>
  s
    .toUpperCase()
    .replace(/Œ/g, 'OE')
    .replace(/Æ/g, 'AE')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Z]/g, '');
