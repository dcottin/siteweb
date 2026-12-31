/** Feuilles prêtes à l'emploi (sans dépendance au moteur : chargées à la demande avec le tableur). */
export type Feuille = (string | number)[][];

export const FEUILLE_SIMULATION: Feuille = [
  ['Lancer', 'Résultat', '', 'Nombre de 6', 'Fréquence du 6'],
  ...Array.from({ length: 100 }, (_, i) => (i === 0 ? [1, '=ALEA.ENTRE.BORNES(1;6)', '', '=NB.SI(B2:B101;6)', '=D2/100'] : [i + 1, '=ALEA.ENTRE.BORNES(1;6)']))
];

export const FEUILLE_VIDE: Feuille = [];
