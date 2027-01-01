/**
 * Objets à manipuler dans les situations de métier : articles d'une commande, unités d'une prestation, rythme d'une progression.
 * Un pictogramme = un identifiant de Fluent Emoji (scripts/generer-icones.mjs) ou de engine/icones-metier.ts.
 */

/** article a, article b : pictogramme, nom au pluriel */
export const ARTICLES: Record<string, { a: [string, string]; b: [string, string] }> = {
  industrie: { a: ['trappe', 'Trappes'], b: ['equerre', 'Équerres'] },
  commerce: { a: ['jeans', 'Pantalons'], b: ['ceinture', 'Ceintures'] },
  gestion: { a: ['fauteuil', 'Fauteuils'], b: ['classeur', 'Classeurs'] },
  hotellerie: { a: ['nappe', 'Nappes'], b: ['wine-glass', 'Verres'] },
  sanitaire: { a: ['tensiometre', 'Tensiomètres'], b: ['boite-gants', 'Boîtes de gants'] }
};
/** ce que l'on compte dans la prestation du métier */
export const UNITES: Record<string, string> = { industrie: 'stopwatch', commerce: 'delivery-truck', gestion: 'page-facing-up', hotellerie: 'fork-and-knife-with-plate', sanitaire: 'stopwatch' };
/** ce que l'on compte dans la progression régulière du métier */
export const RYTHMES: Record<string, string> = { industrie: 'gear', commerce: 'shopping-bags', gestion: 'file-folder', hotellerie: 'fork-and-knife-with-plate', sanitaire: 'footprints' };
