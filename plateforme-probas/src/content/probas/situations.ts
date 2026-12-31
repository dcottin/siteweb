/* Situations résumées des activités (sequence.js, SITU) : elles permettent de lire « Cours k » sans avoir fait l'activité k. */
import { SITU } from '../../engine/registre';

export function chargerSituations(): void {
  SITU['premiere:3'] = [
    [
      "Un parc d'attractions tire au sort un visiteur parmi 200. 30 visiteurs ont moins de 12 ans, 50 ont de 12 à 17 ans, 100 ont de 18 à 59 ans et 20 ont 60 ans ou plus.",
      "Un parc d'attractions tire au sort un visiteur parmi 200. 30 visiteurs ont moins de 12 ans et 50 visiteurs ont de 12 à 17 ans. On note J l'événement « le visiteur a moins de 18 ans ».",
      ''
    ],
    [
      "Parmi les 200 visiteurs d'un parc, 120 ont fait le grand huit, 90 ont fait la rivière et 40 ont fait les deux. On tire au sort un visiteur. G : « le visiteur a fait le grand huit ». R : « le visiteur a fait la rivière ».",
      "Parmi les 200 visiteurs d'un parc, 120 ont fait le grand huit, 90 ont fait la rivière et 40 ont fait les deux. On tire au sort un visiteur. G : « le visiteur a fait le grand huit ». R : « le visiteur a fait la rivière ».",
      "On tire au sort un visiteur d'un parc. E : « le visiteur a moins de 12 ans ». S : « le visiteur a 60 ans ou plus »."
    ],
    'Un parc a reçu 200 visiteurs : 80 jeunes et 120 adultes. 60 jeunes et 60 adultes ont fait le grand huit. On tire au sort un visiteur. J : « le visiteur est un jeune ». G : « le visiteur a fait le grand huit ».'
  ];
  SITU['seconde:7'] = [
    "Une roue est partagée en 10 secteurs de même taille, numérotés de 1 à 10. Le secteur obtenu donne le thème d'une question. Quatre secteurs donnent le thème sport. Les secteurs 3 et 7 donnent le thème musique.",
    'Une roue donne le thème « musique » avec la probabilité 0,2. On observe cinq parties de 20 questions. Dans la partie A, une seule question porte sur la musique. Sur les cinq parties, la fréquence du thème « musique » varie de 0,05 à 0,3.',
    ['', 'Un joueur répond au hasard à trois affirmations, par vrai ou faux. J : la réponse est juste. F : la réponse est fausse. Il gagne un bonus avec au moins deux réponses justes.']
  ];
  SITU['terminale:3'] = [
    'Une application annonce chaque soir le temps du lendemain. Sur 200 jours, il a plu 60 jours. La pluie était annoncée 54 fois parmi ces 60 jours, et 28 fois parmi les 140 jours sans pluie. On choisit un jour au hasard. E : « il pleut ». N : « la pluie est annoncée ».',
    'Une application annonce chaque soir le temps du lendemain. Sur 200 jours, il a plu 60 jours. La pluie était annoncée 54 fois parmi ces 60 jours, et 28 fois parmi les 140 jours sans pluie. On choisit un jour au hasard. E : « il pleut ». N : « la pluie est annoncée ».',
    [
      'Sur 200 jours, il a plu 60 jours. 100 jours ont un numéro pair, et il a plu pendant 30 de ces 100 jours. On choisit un jour au hasard. E : « il pleut ». J : « le numéro du jour dans le mois est pair ».',
      '',
      ''
    ]
  ];
}
