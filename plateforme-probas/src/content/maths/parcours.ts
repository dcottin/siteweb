/* Contenu migré depuis Maths en série (src/parcours.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { COURSES } from './content';
import { EX } from './exos';
/* ===== V11 : parcours complets du lycée professionnel. k = numéro stable du chapitre : les bilans et les jeux déjà faits restent attachés au bon chapitre ===== */
{
  const T: any = {};
  for (const c in COURSES)
    COURSES[c].units.forEach((u?: any) =>
      u.s.forEach(([id, t]: any) => {
        T[id] = T[id] || t;
      })
    );
  Object.assign(T, {
    l_eqtan: 'Équation de la tangente',
    l_ineq: 'Inéquations du premier degré',
    l_varia: "Variations d'une fonction",
    l_resg: 'Résolution graphique',
    l_carre: 'Fonction carré',
    l_syst: 'Systèmes de deux équations',
    l_classes: 'Classes et histogramme',
    l_quart: 'Quartiles et boîte à moustaches',
    l_ecart: 'Étendue, écart interquartile, écart type',
    l_fluct: "Fluctuation d'échantillonnage",
    l_prix: 'Coûts, marges et prix de vente',
    l_intsimp: 'Intérêts simples',
    l_pythrec: 'Réciproque de Pythagore',
    l_python: 'Programmer en Python',
    l_condi: 'Tableau croisé et probabilité conditionnelle',
    l_fg: 'Résoudre f(x) = g(x) graphiquement',
    l_racines: "Racines et signe d'un polynôme",
    l_signe: 'Signe de la dérivée et variations',
    l_inverse: 'Fonction inverse',
    l_seuil: "Variation et seuil d'une suite",
    l_couts: 'Coût, recette et résultat',
    l_cercle: 'Cercle trigonométrique',
    l_colin: 'Vecteurs égaux, opposés, colinéaires',
    l_sections: 'Sections de solides',
    l_qsomme: "Variation et somme d'une suite",
    l_expineq: 'Équations et inéquations avec exposant',
    l_degre3: "Variations d'un polynôme de degré 3",
    l_indep: 'Probabilités totales et indépendance',
    l_emprunt: 'Emprunts et remboursement',
    l_taux: 'Taux équivalents et taux moyen',
    l_modele: 'Ajustements non affines',
    l_espace: "Vecteurs dans l'espace",
    l_eqtrig: 'Équations trigonométriques',
    l_listes: 'Listes et boucle « while »',
    l_angass: 'Angles associés et valeurs remarquables',
    b_fgraph: T.b_fgraph || 'Lire une courbe'
  });
  const U_: any = (k?: any, t?: any, ic?: any, s?: any) => ({
    k,
    t,
    ic,
    s: s.split(' ').map((z?: any) => {
      const [id, n]: any = z.split('=');
      return [id, n ? n.replace(/_/g, ' ') : T[id]];
    })
  });
  Object.assign(T, {
    c_arrond: 'Encadrer, arrondir, comparer',
    c_dixieme: 'Multiplier par 0,1 ; 0,01 ; 0,001',
    c_quot: "La fraction, résultat d'une division",
    c_frac6: 'Calculer avec des fractions',
    c_aire6: 'Aires : carré, rectangle, triangle rectangle',
    c_cubes: 'Volumes et cubes',
    c_media: 'Médiatrice et bissectrice',
    c_tri6: 'Triangles particuliers',
    c_motif: 'Suites de motifs',
    c_divdec: 'Diviser par un nombre décimal',
    c_eq5: 'Premières équations',
    c_ineg: 'Droites remarquables et inégalité triangulaire',
    c_quadpart: 'Rectangle, losange, carré',
    c_symc: 'Symétrie centrale',
    c_circ: 'Diagramme circulaire',
    c_echelle: 'Échelles',
    c_patron: 'Prisme, cylindre et patrons',
    c_depend: "Une grandeur en fonction d'une autre",
    c_racine: 'Racine carrée',
    c_egaux: 'Triangles égaux',
    c_compo: 'Grandeurs composées',
    c_contr: 'Événement contraire',
    c_pave: 'Se repérer dans un pavé droit',
    c_irred: 'Fractions irréductibles',
    c_pneg: "Puissances d'exposant négatif",
    c_ident: 'Factoriser et identité remarquable',
    c_threc: 'Réciproque de Thalès',
    c_sembl: 'Triangles semblables',
    c_homo: 'Rotation et homothétie',
    c_boule: 'Boule et sphère',
    c_sphere: 'Se repérer sur la Terre'
  });
  COURSES.sixieme.units = [
    U_(0, 'Nombres décimaux', '🔢', 'n_compdec n_droite c_arrond decimaux c_dixieme'),
    U_(1, 'Multiplier et partager', '✖️', 'tables n_diveucl b_vocab'),
    U_(2, 'Fractions', '🍕', 'b_fracdec c_quot frac_quant b_fraccomp c_frac6'),
    U_(3, 'Longueurs, aires et durées', '📏', 'conversions n_cercle b_perim c_aire6 b_durees'),
    U_(4, 'Droites, angles et triangles', '📐', 'b_codage b_angles c_media n_symaxe c_tri6'),
    U_(6, 'Solides et volumes', '🧊', 'b_solides c_cubes'),
    U_(5, 'Proportionnalité, données et hasard', '📊', 'propor c_echelle b_fracde=Pourcentages_simples b_graph n_hasard'),
    U_(7, 'Motifs et programmes', '💻', 'c_motif b_instr')
  ];
  COURSES.cinquieme.units = [
    U_(0, 'Enchaîner des opérations', '🧮', 'priorites b_divis b_carres c_divdec'),
    U_(1, 'Nombres relatifs et repérage', '🌡️', 'b_compdec rel_add b_repere'),
    U_(2, 'Fractions', '🍕', 'frac_simpl frac_add b_ecritures'),
    U_(3, 'Calcul littéral et équations', '🔤', 'substitution reduire b_devfact c_eq5'),
    U_(4, 'Angles et triangles', '📐', 'n_parall b_somang c_ineg'),
    U_(8, 'Parallélogrammes et symétrie centrale', '🔷', 'n_parallelo c_quadpart c_symc b_transfo'),
    U_(5, 'Aires et volumes', '📦', 'aires c_patron volumes b_convav'),
    U_(6, 'Proportionnalité et formules', '⚖️', 'b_recprop pourcent c_echelle c_depend'),
    U_(7, 'Statistiques et probabilités', '📊', 'moyenne frequence c_circ probas'),
    U_(9, 'Programmes', '💻', 'b_prog b_instr')
  ];
  COURSES.quatrieme.units = [
    U_(0, 'Nombres relatifs et fractions', '➗', 'rel_mul n_premiers n_fracmul'),
    U_(1, 'Puissances', '🚀', 'puissances b_scien'),
    U_(2, 'Calcul littéral et équations', '🔤', 'reduire developper b_devfact b_prop equations'),
    U_(3, 'Triangle rectangle', '📐', 'c_racine pythagore l_pythrec b_cos'),
    U_(6, 'Triangles égaux, Thalès et translation', '🔺', 'c_egaux b_thales n_agr b_transfo'),
    U_(4, 'Vitesses, ratios et grandeurs', '🚴', 'vitesse c_compo n_ratio c_depend'),
    U_(7, 'Espace', '🧊', 'n_pyram c_pave'),
    U_(5, 'Statistiques et probabilités', '📊', 'mediane moy_pond c_contr')
  ];
  COURSES.troisieme.units = [
    U_(0, 'Nombres et évolutions', '🔢', 'n_premiers c_irred c_pneg coef_mult evolution'),
    U_(1, 'Calcul littéral et équations', '🔤', 'n_dbl c_ident n_nul'),
    U_(2, 'Fonctions', '📈', 'n_fonction b_fgraph fonctions n_lin affine_coef'),
    U_(3, 'Thalès et trigonométrie', '📐', 'b_thales c_threc trigo'),
    U_(5, 'Triangles semblables et homothétie', '🔺', 'c_sembl n_agr c_homo'),
    U_(6, "Géométrie dans l'espace", '🌍', 'c_boule l_sections c_sphere'),
    U_(7, 'Statistiques', '📊', 'moyenne=Moyenne_et_étendue l_classes'),
    U_(4, 'Probabilités', '🎲', 'l_fluct n_deux'),
    U_(8, 'Algorithmique et programmation', '💻', 'b_prog b_instr')
  ];
  COURSES.seconde.units = [
    U_(0, 'Automatismes', '⚡', 'priorites frac_quant frac_simpl frac_add puissances conversions'),
    U_(1, 'Proportionnalité et pourcentages', '💶', 'propor coef_mult evolution'),
    U_(5, 'Calculs commerciaux et financiers', '🧾', 'tva l_prix l_intsimp'),
    U_(6, 'Équations, inéquations et systèmes', '⚖️', 'developper equations l_ineq l_syst'),
    U_(2, 'Fonctions', '📈', 'n_fonction b_fgraph fonctions l_varia l_resg affine_coef fct_sens l_carre'),
    U_(3, 'Statistiques', '📊', 'frequence l_classes moy_pond mediane l_quart l_ecart'),
    U_(7, 'Probabilités', '🎲', 'probas l_fluct n_deux'),
    U_(4, 'Géométrie', '📐', 'pythagore l_pythrec b_thales aires b_solides volumes n_agr'),
    U_(8, 'Algorithmique et programmation', '💻', 'l_python')
  ];
  COURSES.premiere.units = [
    U_(0, 'Suites numériques', '🪜', 'n_suite suite_suiv suite_terme suite_raison suite_somme l_seuil'),
    U_(5, 'Fonctions et polynômes de degré 2', '📈', 'poly_image l_racines l_fg'),
    U_(1, 'Dérivation', '🏔️', 'n_tangente derivee2 l_eqtan l_signe extremum l_inverse'),
    U_(2, 'Calculs commerciaux et financiers', '💶', 'coef_mult evol_succ tva l_couts l_intsimp'),
    U_(6, 'Statistique à deux variables', '📊', 'point_moyen ajustement'),
    U_(3, 'Probabilités', '🎲', 'proba_union l_condi'),
    U_(4, 'Vecteurs et trigonométrie', '📐', 'trigo l_cercle l_angass vecteurs l_colin'),
    U_(7, "Géométrie dans l'espace", '🧊', 'volumes l_sections'),
    U_(8, 'Algorithmique et programmation', '💻', 'l_python l_listes')
  ];
  COURSES.terminale.units = [
    U_(0, 'Suites géométriques', '🌱', 'n_suite geo_reco geo_suiv geo_terme l_qsomme'),
    U_(1, 'Exponentielles et logarithme', '🚀', 'expo logdec l_expineq'),
    U_(2, 'Dérivation et degré 3', '🏔️', 'derivee3 l_degre3'),
    U_(4, 'Statistique à deux variables', '📊', 'point_moyen ajustement l_modele'),
    U_(3, 'Probabilités', '🌳', 'arbre l_indep'),
    U_(5, 'Calculs financiers', '💰', 'interets l_taux l_emprunt'),
    U_(6, "Vecteurs du plan et de l'espace", '🛸', 'vecteurs l_colin l_espace'),
    U_(7, 'Trigonométrie', '🎡', 'l_cercle l_angass l_eqtrig'),
    U_(8, 'Algorithmique et programmation', '💻', 'l_python l_listes')
  ];
}
/* problèmes déjà écrits, ouverts aux classes où leur notion est reprise */
Object.entries({
  x_sondage: 'seconde',
  x_prog: 'seconde',
  x_loterie: 'seconde',
  x_boite: 'seconde',
  x_maquette: 'seconde',
  x_ventes: 'premiere',
  x_aqua: 'premiere',
  x_cuve: 'premiere',
  x_nuage: 'terminale',
  x_grue: 'terminale',
  x_drone: 'terminale',
  x_grande_roue: 'terminale'
}).forEach(([k, c]: any) => {
  if (!EX[k].courses.includes(c)) EX[k].courses.push(c);
});
EX.x_bouquets.courses.push('quatrieme');
EX.x_maquette.courses.push('quatrieme');
EX.x_attente.courses.push('troisieme');
EX.x_randocarte.courses.push('sixieme');
EX.x_epargne_py.courses.push('terminale');
