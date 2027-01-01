/**
 * Suites et probabilités : dans une filière, l'activité part d'une situation du métier. L'explication animée reprend
 * alors la même idée sur un autre exemple. Chaque texte donne tout ce qu'il faut savoir pour la suivre.
 */
import { AUTRES, TRANSITIONS } from '../../engine/registre';

const ROUE = 'Une roue de quiz a 10 secteurs de même taille, numérotés de 1 à 10. Les secteurs 3 et 7 donnent le thème « musique ».';
const QUIZ = 'À chaque question d’un quiz, la probabilité d’obtenir le thème « musique » est 0,2.';
const PARC = 'Un parc d’attractions interroge 200 visiteurs : 80 jeunes et 120 adultes. Parmi eux, 60 jeunes et 60 adultes ont fait le grand huit.';
const METEO = 'Une application annonce la météo. Sur 200 jours, il a plu 60 jours. E : « il pleut ». N : « la pluie est annoncée ».';
const METEO_P = `${METEO} La pluie est annoncée 9 fois sur 10 quand il pleut, et 2 fois sur 10 quand il ne pleut pas.`;
const JEU = 'Dans un jeu, le niveau 1 rapporte 10 points, le niveau 2 rapporte 40 points, le niveau 3 rapporte 90 points et le niveau 4 rapporte 160 points.';
const COURSE = 'Un programme de course à pied commence par une séance de 15 minutes. Chaque séance dure 4 minutes de plus que la précédente.';

export function chargerAutresExemples(): void {
  Object.assign(AUTRES, {
    q_vocab: ROUE,
    q_proba: ROUE,
    q_contraire: 'Une roue de quiz a 10 secteurs de même taille. Quatre secteurs donnent le thème « sport ». S : « obtenir le thème sport ».',
    q_fluct: `${QUIZ} Une partie compte 20 questions. On observe cinq parties.`,
    q_stab: `${QUIZ} On observe des parties de 20, de 100, puis de 1 000 questions.`,
    q_doute: `${QUIZ} Une joueuse obtient une fréquence de 0,05 sur 20 questions, puis de 0,09 sur 1 000 questions.`,
    q_table: 'Deux joueurs reçoivent chacun un avatar au hasard : chat (C), lion (L), ours (O) ou panda (P).',
    q_arbre: 'Une personne répond au hasard à trois affirmations. Chaque réponse est juste (J) ou fausse (F), avec la même chance.',
    r_loi: 'Un parc d’attractions classe ses visiteurs par âge. On choisit un visiteur au hasard. J : « il a moins de 18 ans ».',
    r_venn: 'Un parc d’attractions interroge 200 visiteurs sur deux attractions : le grand huit et la rivière.',
    r_union: 'On choisit un visiteur d’un parc au hasard. G : « il a fait le grand huit », avec P(G) = 0,6. R : « il a fait la rivière », avec P(R) = 0,45. La probabilité qu’il ait fait les deux est 0,2.',
    r_groupe: PARC,
    r_sachant: `${PARC} J : « le visiteur est un jeune ». G : « il a fait le grand huit ».`,
    r_ordre: `${PARC} J : « le visiteur est un jeune ». G : « il a fait le grand huit ».`,
    t_construire: `${METEO} La pluie était annoncée 54 fois quand il a plu, et 28 fois quand il n’a pas plu.`,
    t_chemin: `${METEO} La pluie était annoncée pour 54 des 60 jours de pluie.`,
    t_total: METEO_P,
    t_inverse: METEO_P,
    t_indep: 'Une ville relève la météo de 200 jours. Il a plu 60 jours en tout, dont 30 des 100 jours pairs et 25 des 50 jours d’hiver. E : « il pleut ». J : « le jour est pair ». H : « c’est l’hiver ».',
    t_moins1: 'Il pleut dans la ville A avec la probabilité 0,3 et dans la ville B avec la probabilité 0,2. Les deux villes sont éloignées : les événements sont indépendants.',
    t_remise: 'Un sac contient 4 jetons rouges et 6 jetons bleus. On tire un jeton, on le garde, puis on tire un deuxième jeton.',
    'film:v_rang': JEU,
    'film:v_indice': JEU,
    'film:v_formule': `${JEU} Le niveau _n rapporte 10_n^{2} points.`,
    'film:v_nuage': JEU,
    'film:v_sens': 'On compare trois listes : les points d’un jeu, la charge d’un téléphone et des températures.',
    'film:v_raison': COURSE,
    'film:v_reco': `${COURSE} Un autre programme prévoit des séances de 12, 15, 18 puis 24 minutes.`,
    'film:v_terme': COURSE,
    'film:v_deux': 'Dans un programme de course à pied, la durée augmente du même nombre de minutes à chaque séance. La séance 1 dure 20 minutes et la séance 7 dure 50 minutes.',
    'film:v_droite': COURSE,
    'film:v_signe': 'On compare trois suites arithmétiques, de raisons 4, −6 et 0.',
    'film:v_seuil': `${COURSE} On cherche la première séance de plus de 90 minutes.`,
    'film:v_paires': `${COURSE} On cherche la durée totale des 10 premières séances.`,
    'film:v_total': COURSE
  });
  /** « série : section : titre » → passage entre l'activité et le cours, sans citer la situation commune */
  Object.assign(TRANSITIONS, {
    'sq2a:1:Donner un nom à ce nombre': 'Le nombre obtenu mesure les chances que l’événement se produise. On l’appelle la *probabilité* de l’événement.',
    "sq2b:0:Bilan de l'activité": 'Chaque relevé est une liste de résultats obtenus dans les mêmes conditions : c’est un *échantillon*. D’un échantillon à l’autre, la fréquence varie. Ce phénomène porte un nom : la *fluctuation*.',
    "sq2c:0:Bilan de l'activité": 'L’expérience se fait en deux étapes. Chaque étape s’appelle une *épreuve*. Le tableau permet de compter toutes les issues sans en oublier : on dit que l’on *dénombre* les issues.',
    'sq1b:0:Donner un nom à chaque groupe': 'Les cas placés dans la partie commune réalisent les deux événements en même temps : ils forment l’*intersection*. Les cas placés dans au moins un des deux groupes forment la *réunion*.',
    "sq1c:0:Bilan de l'activité": 'On a calculé une fréquence à l’intérieur d’un seul groupe, sans regarder le reste. On impose donc une condition : appartenir à ce groupe. C’est une *fréquence conditionnelle*.',
    'sq1c:1:Un nouveau nom': 'L’information reçue a changé la probabilité. On garde seulement les cas où le premier événement est réalisé. La nouvelle probabilité porte un nom : c’est une *probabilité conditionnelle*.',
    "sqTc:0:Bilan de l'activité": 'Quand une information ne change pas la probabilité d’un événement, on dit que les deux événements sont *indépendants*. Quand elle la change, ils ne sont pas indépendants.',
    "ss1:0:Bilan de l'activité": 'À chaque numéro (1, 2, 3, etc.) correspond un seul nombre de la liste. En mathématiques, une liste de ce type porte un nom : c’est une *suite*.',
    'ss1:0:Écrire plus vite': 'Écrire une phrase pour chaque nombre de la liste est long. Pour aller plus vite, on choisit une lettre, par exemple _u, et on écrit le rang en bas, à droite de cette lettre.'
  });
}
