// « Mes tests » : six tests courts de connaissance de soi. Contenus seulement, l'affichage est dans app.js.
// Chaque question : [phrase, ...] ; les réponses sont gardées dans data.tests[id].r, dans l'ordre des questions.
(function () {
  // ----- 1. Mes points forts : 6 points forts, 2 situations chacun -----
  const FORCES = {
    equipe:    { nom: 'Travailler avec les autres', emoji: '🤝', dire: 'Je sais travailler en équipe.', plus: 'Proposer son aide à un camarade pendant un travail de groupe, puis lui demander son avis.' },
    autonomie: { nom: 'Se débrouiller seul', emoji: '🧗', dire: 'Je sais avancer sans qu’on me rappelle tout.', plus: 'Chercher cinq minutes sans aide avant d’appeler le professeur.' },
    effort:    { nom: 'Aller au bout', emoji: '💪', dire: 'Je n’abandonne pas quand c’est difficile.', plus: 'Découper un long travail en petites parties et cocher chaque partie terminée.' },
    parole:    { nom: 'Parler et expliquer', emoji: '🗣️', dire: 'Je sais m’exprimer et expliquer les choses clairement.', plus: 'Prendre la parole une fois par jour en classe, même pour une phrase courte.' },
    ordre:     { nom: 'S’organiser', emoji: '🗂️', dire: 'Je sais organiser mon travail.', plus: 'Préparer son sac la veille et noter chaque devoir au même endroit.' },
    soin:      { nom: 'Travailler avec soin', emoji: '🔍', dire: 'Je fais attention aux détails et je vérifie mon travail.', plus: 'Garder deux minutes à la fin de chaque travail pour le relire ou le contrôler.' }
  };
  const Q_FORCES = [
    ['equipe', 'Dans un groupe, j’écoute les idées des autres, même quand je ne suis pas d’accord.'],
    ['ordre', 'J’ai mes affaires et je rends mon travail à temps.'],
    ['effort', 'Quand un exercice est difficile, j’essaie encore avant d’abandonner.'],
    ['parole', 'Je sais expliquer quelque chose à un camarade qui n’a pas compris.'],
    ['soin', 'Je relis ou je vérifie mon travail avant de le rendre.'],
    ['autonomie', 'Je commence mon travail sans attendre qu’on me le rappelle.'],
    ['equipe', 'J’aide un camarade quand il est en difficulté.'],
    ['effort', 'Je termine ce que j’ai commencé, même quand c’est long.'],
    ['parole', 'J’ose poser une question ou parler devant la classe.'],
    ['ordre', 'Je prévois à l’avance ce que je dois faire dans la semaine.'],
    ['soin', 'Je préfère prendre mon temps pour que le résultat soit propre et précis.'],
    ['autonomie', 'Quand je ne sais pas faire, je cherche d’abord une solution moi-même.']
  ];

  // ----- 2. Mes priorités : duels entre 6 priorités (15 duels) -----
  const VALEURS = {
    utile:   { nom: 'Être utile aux autres', emoji: '❤️', question: 'À qui votre travail rend-il service ?' },
    argent:  { nom: 'Bien gagner sa vie', emoji: '💶', question: 'Comment le salaire évolue-t-il avec l’expérience ?' },
    creer:   { nom: 'Créer quelque chose', emoji: '✨', question: 'Pouvez-vous apporter vos propres idées dans votre travail ?' },
    stable:  { nom: 'Avoir un emploi stable', emoji: '🏠', question: 'Est-il facile de trouver un emploi durable dans ce métier ?' },
    libre:   { nom: 'Décider moi-même', emoji: '🕊️', question: 'Travaillez-vous souvent seul, sans qu’on vous dise quoi faire ?' },
    temps:   { nom: 'Avoir du temps libre', emoji: '⏰', question: 'Quels sont vos horaires dans une semaine normale ?' }
  };
  // Ordre choisi pour ne pas revoir la même priorité deux fois de suite quand c'est possible.
  const DUELS = [['utile', 'argent'], ['creer', 'stable'], ['libre', 'temps'], ['utile', 'creer'], ['argent', 'libre'], ['stable', 'temps'], ['utile', 'libre'], ['creer', 'temps'], ['argent', 'stable'], ['utile', 'temps'], ['stable', 'libre'], ['argent', 'creer'], ['utile', 'stable'], ['argent', 'temps'], ['creer', 'libre']];

  // ----- 3. Mon lieu de travail idéal : 7 choix A / peu importe / B -----
  const LIEUX = [
    ['dehors', 'Où travailler ?', ['Dehors', '🌤️'], ['À l’intérieur', '🏢'], 'surtout dehors', 'surtout à l’intérieur'],
    ['bouge', 'Dans quelle position ?', ['Debout, en mouvement', '🚶'], ['Assis, à un poste', '💺'], 'debout et en mouvement', 'assis une grande partie de la journée'],
    ['lieu', 'Toujours au même endroit ?', ['Au même endroit chaque jour', '📍'], ['Dans des lieux différents', '🗺️'], 'toujours au même endroit', 'dans des lieux différents'],
    ['public', 'Avec des clients ou des usagers ?', ['Oui, voir du monde', '👥'], ['Plutôt avec mes collègues seulement', '🧑‍🔧'], 'en contact avec le public', 'sans beaucoup de contact avec le public'],
    ['horaires', 'À quels horaires ?', ['En journée, du lundi au vendredi', '☀️'], ['Tôt, le soir ou le week-end, c’est possible', '🌙'], 'surtout en journée, du lundi au vendredi', 'parfois tôt le matin, le soir ou le week-end'],
    ['salir', 'Se salir les mains ?', ['Cela ne me gêne pas', '🧤'], ['Je préfère rester propre', '🧼'], 'dans un métier où l’on se salit', 'dans un métier où l’on reste propre'],
    ['force', 'Quel genre de gestes ?', ['Des gestes précis et délicats', '🪡'], ['Des gestes physiques', '🏋️'], 'avec des gestes précis', 'avec des gestes physiques']
  ];
  // Conditions les plus fréquentes par famille, dans l'ordre de LIEUX : A, B ou - (les deux existent).
  const CONDITIONS = {
    construction: 'AABBAAB', etudes: 'BBABABA', rem: 'BAAB-A-', tne: '-ABAAA-', maintenance: 'BAA-AA-', pilotage: 'BAABB--', aero: 'BAAB--A', agencement: 'BA--AAA',
    relation: 'BAAABB-', gatl: 'B-A-AB-', beaute: 'BAAABBA', graphique: 'BBA-ABA', mer: 'AABBBAB', hotel: 'BAAAB--', alim: 'BAA-BAA', hygiene: 'BABBB-B', optique: 'BBA-ABA',
    social: 'BA-AB--', securite: '-ABAB-B', mode: 'B-ABA-A', nature: 'AA-BBAB', conduite: '-BB-B--'
  };

  // ----- 4. Ma façon d'agir : 8 situations, 4 réactions -----
  const ACTIONS = {
    agir:     { nom: 'Passer à l’action', emoji: '⚡', fort: 'Je me lance vite et je donne de l’énergie aux autres.', attention: 'Prendre un instant pour lire la consigne avant de commencer.' },
    penser:   { nom: 'Observer et réfléchir', emoji: '🧠', fort: 'Je regarde et je comprends avant d’agir. Je fais peu d’erreurs d’étourderie.', attention: 'Oser se lancer, même quand tout n’est pas encore clair.' },
    ensemble: { nom: 'Faire avec les autres', emoji: '🫱‍🫲', fort: 'Je demande, j’écoute et je partage. L’ambiance compte pour moi.', attention: 'Apprendre aussi à faire une tâche seul, jusqu’au bout.' },
    methode:  { nom: 'Suivre une méthode', emoji: '✅', fort: 'J’avance étape par étape. On peut compter sur moi.', attention: 'Garder son calme quand le programme change au dernier moment.' }
  };
  const Q_ACTIONS = [
    ['Premier jour de stage : on me confie une tâche que je ne connais pas.', [['penser', 'Je regarde d’abord quelqu’un la faire.'], ['agir', 'Je demande à essayer tout de suite.'], ['methode', 'Je demande les étapes et je les note.'], ['ensemble', 'Je propose de la faire avec un collègue.']]],
    ['Un travail de groupe commence en classe.', [['ensemble', 'Je vérifie que chacun a une place dans le groupe.'], ['methode', 'Je partage le travail et je fais une liste.'], ['agir', 'Je commence tout de suite une partie.'], ['penser', 'Je réfléchis au sujet avant de parler.']]],
    ['Je monte un meuble livré en pièces détachées.', [['methode', 'Je suis la notice, étape après étape.'], ['agir', 'J’assemble, et je corrige si cela ne va pas.'], ['ensemble', 'J’appelle quelqu’un pour le faire à deux.'], ['penser', 'J’étale les pièces et je cherche comment elles vont ensemble.']]],
    ['Un client n’est pas content pendant mon stage.', [['ensemble', 'Je l’écoute et je reste aimable.'], ['penser', 'Je cherche à comprendre d’où vient le problème.'], ['agir', 'Je vais vite chercher quelqu’un qui peut le régler.'], ['methode', 'Je fais exactement ce que mon tuteur m’a appris.']]],
    ['J’ai un contrôle important dans une semaine.', [['methode', 'Je prévois un petit temps de révision chaque jour.'], ['ensemble', 'Je révise avec un camarade.'], ['penser', 'Je relis mon cours pour bien le comprendre.'], ['agir', 'Je fais directement des exercices.']]],
    ['Une sortie est annulée au dernier moment.', [['agir', 'Je propose tout de suite autre chose.'], ['ensemble', 'Je demande aux autres ce qu’ils veulent faire.'], ['penser', 'Je compare les idées avant de choisir.'], ['methode', 'Je cherche une nouvelle date et je la note.']]],
    ['Je me trompe pendant un travail en atelier.', [['penser', 'Je cherche pourquoi je me suis trompé.'], ['methode', 'Je reprends à la dernière étape réussie.'], ['ensemble', 'Je demande conseil à un camarade ou au professeur.'], ['agir', 'Je recommence aussitôt.']]],
    ['On me félicite. Ce qui me fait le plus plaisir :', [['agir', '« Tu as été rapide et efficace. »'], ['penser', '« Tu as trouvé la bonne solution. »'], ['ensemble', '« C’est agréable de travailler avec toi. »'], ['methode', '« Ton travail est sérieux et bien fait. »']]]
  ];

  // ----- 5. Quelle voie me ressemble ? : 4 voies, 3 phrases chacune -----
  const VOIES = {
    bacpro:   { nom: '2de pro, puis bac pro', emoji: '🛠️', oui: 'Apprendre un métier en 3 ans, avec des ateliers, des stages et des cours généraux.', verifier: 'Visiter un lycée professionnel et demander un mini-stage.' },
    cap:      { nom: 'CAP au lycée', emoji: '🧰', oui: 'Apprendre un métier précis en 2 ans, surtout par la pratique.', verifier: 'Bien connaître le métier : faire un stage avant de choisir.' },
    apprenti: { nom: 'Apprentissage', emoji: '🤝', oui: 'Apprendre en travaillant, avec un salaire et le rythme d’une entreprise.', verifier: 'Chercher une entreprise dès maintenant et vérifier la condition d’âge.' },
    gt:       { nom: '2de générale et technologique', emoji: '📚', oui: 'Continuer les cours généraux et préparer des études après le bac.', verifier: 'Parler de ses résultats et de sa méthode de travail avec le professeur principal.' }
  };
  const Q_VOIES = [
    ['bacpro', 'J’aime les cours où l’on fabrique, où l’on manipule ou où l’on s’entraîne à un métier.'],
    ['gt', 'Je suis à l’aise avec les cours de français, de mathématiques et d’histoire.'],
    ['cap', 'Je sais déjà assez précisément quel métier je veux faire.'],
    ['apprenti', 'Chercher moi-même une entreprise, téléphoner et me présenter ne me fait pas peur.'],
    ['gt', 'Faire souvent des devoirs à la maison ne me pose pas de problème.'],
    ['bacpro', 'Je veux apprendre un métier, mais garder du temps pour choisir ma spécialité.'],
    ['apprenti', 'Je me sens capable de suivre les horaires et les règles d’une entreprise.'],
    ['cap', 'J’aimerais avoir un premier diplôme en deux ans.'],
    ['bacpro', 'Après le bac, j’aimerais pouvoir choisir : travailler ou continuer mes études.'],
    ['cap', 'Je comprends mieux en pratiquant qu’avec de longs textes à lire.'],
    ['apprenti', 'Avoir moins de vacances que les lycéens ne me dérange pas.'],
    ['gt', 'J’ai envie de faire plusieurs années d’études après le bac.']
  ];

  const freq = [['Rarement', 0, '🌱'], ['Parfois', 1, '🌿'], ['Souvent', 2, '🌳']];
  OR.T = { FORCES, Q_FORCES, VALEURS, DUELS, LIEUX, CONDITIONS, ACTIONS, Q_ACTIONS, VOIES, Q_VOIES };
  OR.TESTS = [
    { id: 'forces', nom: 'Mes points forts', emoji: '💪', duree: '3 min', but: 'Trouver trois points forts à citer dans une lettre ou un entretien.', consigne: 'Penser à ce que je fais vraiment, au collège, en stage ou à la maison.', n: Q_FORCES.length, q: i => ({ t: Q_FORCES[i][1], o: freq }) },
    { id: 'valeurs', nom: 'Mes priorités', emoji: '⚖️', duree: '2 min', but: 'Découvrir ce qui compte le plus pour moi dans un métier.', consigne: 'Choisir à chaque fois ce qui compte le plus dans un futur métier, même si les deux plaisent.', n: DUELS.length, q: i => ({ t: 'Le plus important pour moi :', o: DUELS[i].map(k => [VALEURS[k].nom, k, VALEURS[k].emoji]) }) },
    { id: 'lieu', nom: 'Mon lieu de travail idéal', emoji: '🏞️', duree: '2 min', but: 'Comparer mes envies avec les conditions de travail des métiers.', consigne: 'Imaginer une journée de travail qui donne envie de se lever le matin.', n: LIEUX.length, q: i => ({ t: LIEUX[i][1], o: [[LIEUX[i][2][0], 'A', LIEUX[i][2][1]], ['Peu importe', '-', '🤷'], [LIEUX[i][3][0], 'B', LIEUX[i][3][1]]] }) },
    { id: 'action', nom: 'Ma façon d’agir', emoji: '🎬', duree: '3 min', but: 'Savoir comment je réagis dans des situations de classe et de stage.', consigne: 'Choisir la réaction la plus proche de la mienne, pas celle qui paraît la meilleure.', n: Q_ACTIONS.length, liste: true, q: i => ({ t: Q_ACTIONS[i][0], o: Q_ACTIONS[i][1].map(([k, t]) => [t, k, '']) }) },
    { id: 'voie', nom: 'Quelle voie me ressemble ?', emoji: '🛤️', duree: '3 min', but: 'Voir si le bac pro, le CAP, l’apprentissage ou la 2de générale me correspond.', consigne: 'Lire chaque phrase, puis dire si elle me ressemble.', n: Q_VOIES.length, q: i => ({ t: Q_VOIES[i][1], o: OR.REPONSES }) },
    { id: 'proche', nom: 'Le regard d’un proche', emoji: '👀', duree: '2 min', but: 'Comparer mon avis avec celui d’une personne qui me connaît bien.', special: true }
  ];
})();
