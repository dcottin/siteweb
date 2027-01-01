# Décisions techniques, ergonomiques et pédagogiques

Ce fichier consigne les choix faits sans question de cadrage, comme demandé.

## Dépôt, dossier, branche
- **Dépôt** : `dcottin/siteweb`, le seul dépôt du projet. La demande ne le précisait pas.
- **Dossier** : `plateforme-probas/`, un dossier neuf. Aucun autre dossier du dépôt n'est modifié, en particulier `entrainement/` (« Maths en série »).
- **Branche** : `feat/react-probas-plateforme`. Aucune fusion dans `main` : c'est à décider après relecture.
- **Sources de référence** : `APPLI-ENTRAINEMENT/src/*.js` et `reprise/reprise-maths-en-serie.md` (le « REPRISE.md » de la demande). Elles sont lues, jamais modifiées.

## Pile technique
- **Socle** : React 19, TypeScript strict, Vite 8, Tailwind CSS 4, react-router 7.
- **Routeur** : `HashRouter`. Les adresses en `#/…` marchent sur GitHub Pages sans règle de réécriture. Le build utilise `base: './'`, donc le même `dist/` sert sur Pages (sous-dossier) et sur Vercel (racine).
- **Polices** : Nunito pour le texte (comme « Maths en série »), STIX Two Text pour les variables. Elles sont **auto-hébergées** (`@fontsource`), sans Google Fonts : aucune requête vers un tiers, ce qui compte pour le RGPD des mineurs.
- **Découpage du code** : moteur tableur, Supabase, contenus et pages professeur sont chargés à la demande. Le moteur tableur pèse 785 kB et n'est téléchargé qu'à l'ouverture d'un tableur.
- **Tableur : HyperFormula 3.5 (licence GPL v3, `licenseKey: 'gpl-v3'`)**. La version 4 n'est plus open source : elle affiche `#LIC!` sans clé commerciale.
  - Langue `frFR` : séparateur `;` et virgule décimale.
  - `FREQUENCE`, `ORDONNEE.ORIGINE`, `PREVISION` et `PREVISION.LINEAIRE` sont ajoutées par un greffon, car elles manquent à HyperFormula.
  - La recopie décale les références relatives et garde les `$`.
  - Annuler et rétablir passent par la pile du moteur.
  - Le copier-coller utilise du texte tabulé, comme Calc et Excel.
  - Les graphiques sont en SVG (barres, courbe, nuage).
- **GPL** : le code de l'application est public dans `dcottin/siteweb`, ce qui est compatible avec la GPL d'HyperFormula.

## Contenus
- **Migration automatique** : `scripts/migrer-sources.mjs` convertit `probas0/2/1/T.js`, `probas_ex.js` et `sequence.js` en modules TypeScript (`src/content/probas/`). Ces modules sont générés : ne pas les modifier à la main. Pour corriger un énoncé, ajouter une entrée à la liste `CORRECTIONS` du script, puis relancer :
  `node scripts/migrer-sources.mjs /chemin/APPLI-ENTRAINEMENT/src`.
- **Corrections appliquées pendant la migration**, pour respecter les règles de REPRISE.md :
  - les contextes déjà pris sont remplacés : cartes → photos ou jetons, et « duel » → « partie en ligne » dans l'activité de dénombrement de Seconde ;
  - les questions oui/non devinables deviennent des QCM à 3 ou 4 réponses argumentées ;
  - les arbres pondérés portent un marqueur `data-arbre="pondere"`. Les tests vérifient qu'aucun n'apparaît en Seconde ni en Première.
- **Animations** : d'abord remplacées par des schémas interactifs, les explications animées de Maths en série sont reprises depuis le 1er janvier 2027. Le film se joue seul, puis le schéma interactif reste disponible (arbre pondéré en Terminale seulement).
- **Filières** :
  - `src/data/filieres.ts` liste le tronc commun et 5 filières : Industrie/Maintenance, Commerce/Vente, Gestion/Administration, Hôtellerie/Restauration, Sanitaire et social.
  - `src/content/filieres/` fournit, pour chaque filière et chaque niveau, des contextes pour l'exerciseur, un petit exercice ajouté à chaque série, une séance d'approfondissement « Ma filière » et un problème métier.
  - Depuis le 1er janvier 2027 (remarque de Dc), la situation de découverte de chaque section d'activité est aussi propre à la filière, pour tous les chapitres de bac pro : histoire, grandeurs et nombres différents (`activites-*.ts`). Restent communs : cours, exemples « J'applique » et la plupart des exercices. Le collège reste neutre.
  - Tout s'active selon la filière de la classe. Le professeur choisit la filière d'aperçu dans l'en-tête.
- **Formulation de l'exerciseur** : les consignes sont à l'infinitif (« Calculer le nombre de cas à prévoir… »), jamais à la forme interrogative.

## Pédagogie et affichage
- **Style graphique** (choisi par Dc le 01/01/2027 parmi trois essais) : celui de « Maths en série ».
  - Fond lavande, violet, police Nunito, cartes arrondies, boutons en relief, menu en bas de l'écran sur téléphone.
  - Une couleur par niveau de classe, la même que dans l'application d'origine (vert en Seconde, orange en Première, framboise en Terminale).
  - Le rouge reste réservé aux encadrés de cours.
  - La mascotte Pi, les compteurs, les étoiles, les confettis et les pictogrammes sont dans `src/components/Mascotte.tsx`.
  - Objectif du jour : 100 points, soit dix réponses justes du premier coup (`OBJECTIF_JOUR`).
  - Le plan de la séquence reste en haut, regroupé par partie. Le menu reste en haut sur ordinateur.
- **Format séquence** :
  - rappels guidés, puis contrôle des prérequis de 10 questions sur 20 (la suite s'ouvre au-dessus de 15) ;
  - pour chaque partie : Activité k (découverte, « Ce que je retiens », « J'applique »), puis Cours k (une notion par écran) ;
  - exercices sur 3 niveaux, ouverts après l'activité **ou** le cours, validés à 75 % du premier coup ;
  - puis simulation (Seconde), problèmes, séance de filière, jeux, bilan de 15 questions et fiche A4.
- **Aucun taux de réussite affiché aux élèves** (règle de Dc pour Maths en série). L'exerciseur montre une étiquette de maîtrise : « À travailler », « En voie de maîtrise », « Maîtrisé ». Le professeur voit les taux.
- **Maîtrise d'une compétence** : réussite du premier coup sur les 20 dernières tentatives, pondérée par la difficulté (0,75 + 0,25 × niveau). Il faut au moins 3 réponses pour afficher une étiquette.
- **Validation des réponses** :
  - virgule ou point, espaces, fraction équivalente (`1/4` = `0,25`), pourcentage quand la question le permet ;
  - tolérance par défaut de 5 × 10⁻⁵, pour qu'une valeur exacte arrondie au dix-millième soit acceptée ;
  - pour une question « arrondir », la fraction exacte est aussi acceptée ;
  - un DM peut imposer une tolérance plus large.
- **Disposition** :
  - à partir de 1080 px : une colonne de gauche d'un tiers (au moins 340 px, collante) pour la situation et les données, et deux tiers à droite pour la question, la réponse, l'aide et la correction ;
  - en dessous de 1080 px, la situation est reprise au-dessus de la question ;
  - le plan de séquence est toujours une barre en haut, qui défile horizontalement.
- **Pas de mot ni de case isolés sur une ligne** : portage de `soigne` et `colle_`. Un tableau trop étroit s'élargit et défile dans son cadre plutôt que de couper un mot.

## Comptes, sécurité, DM
- **Mode démo** : il s'active dès qu'une variable `VITE_SUPABASE_*` manque. Les données restent dans le `localStorage` du navigateur. Comptes : `prof@demo.fr`, `eleve2de@demo.fr`, `eleve1re@demo.fr`, `eleveTle@demo.fr`, tous avec le mot de passe `demo`. Le service démo applique les mêmes règles que la base : rôles, activations, copies verrouillées.
- **Rôle `teacher`** : personne ne peut se l'attribuer. Le déclencheur `verrou_profil` refuse tout changement de rôle, de classe ou d'e-mail par un client. Le compte de Dc devient professeur par `seed.sql`, exécuté dans l'éditeur SQL de Supabase.
- **Activations** : une clé n'est ouverte que si elle et ses parents le sont. La règle est la même en TypeScript (`cleOuverte`) et en SQL (`cle_ouverte`). Une progression ou une tentative sur un chapitre fermé est refusée par la base.
- **Catalogue SQL** : la table `sequences` donne les séquences de chaque niveau. Ajouter une séquence revient à ajouter une ligne, sans toucher aux fonctions ni aux politiques.
- **Mot de passe oublié** : avec Supabase, l'élève reçoit un e-mail de réinitialisation (bouton du professeur ou lien de connexion). En démo, le professeur obtient un mot de passe provisoire.
- **Sujets individualisés** : la graine est `hash(dm_id + student_id)` (FNV-1a 32 bits). Le professeur régénère exactement la copie de chaque élève. Les copies sont **recorrigées à partir des saisies** et jamais à partir des verdicts enregistrés.
- **Note** : points × meilleure part juste, ramenés sur 20 et arrondis au dixième. La note ajustée par le professeur remplace la note automatique.
- **Export Pronote** :
  - CSV en UTF-8 avec BOM, séparateur `;`, virgule décimale, fins de ligne CRLF ;
  - colonnes Nom, Prénom, Note, Appréciation, élèves triés par nom ;
  - un devoir non rendu est noté `N.Rdu` ;
  - les noms de fichiers sont en ASCII, car certains navigateurs ignorent un nom accentué.
- **Export PDF** : impression du navigateur pour le relevé du professeur. La fiche de séquence a son propre PDF (voir « Fiche à imprimer et PDF »).
- **RGPD** :
  - la base est hébergée dans l'UE (à choisir à la création du projet) ;
  - la purge de fin d'année supprime progressions, tentatives et copies, détache les élèves et archive la classe ;
  - le professeur doit retaper le nom de la classe pour confirmer.

## Limites connues
- Les contenus migrés reprennent les questions de Maths en série telles quelles, à part les corrections listées plus haut. Une relecture par Dc reste nécessaire avant d'utiliser l'application en classe.
- `noUnusedLocals` est désactivé : les modules générés gardent des variables utilitaires communes à tous les fichiers sources.

## Extension à tous les chapitres (nuit du 1er janvier 2027)
- **Branche** : `feat/react-tous-chapitres`, partie de `feat/react-probas-plateforme`. `main` n'est pas touché, donc la démo en ligne reste l'ancienne version (probabilités seules).
- **Assemblage** : les 63 chapitres ont les clés `k` de `src/parcours.js`. Les probabilités et les suites de Première gardent leurs séquences écrites à la main. Les autres chapitres sont assemblés au format séquence à partir des notions de « Maths en série » : activité, « Ce que je retiens », « J'applique », cours, séries, problèmes.
- **Identifiants** : les trois séquences de probabilités gardent leurs identifiants (`probas-2de`…), pour ne pas perdre les progressions existantes. Les autres s'appellent `<classe>-k<clé>`.
- **Contenus générés** : `src/content/maths/` vient des sources. Une correction s'écrit dans `scripts/corrections-notions.mjs`, puis `node scripts/migrer-notions.mjs <dossier src>`.
- **Automatismes du brevet** : onglet à part, sans contrôle des prérequis, problèmes, jeux ni bilan. Ce sont des entraînements courts sur des notions déjà vues.
- **Collège** : contextes neutres, aucune filière. En 6e, l'opération contraire s'écrit en mots, sans signe négatif.
- **Tableur** : il s'ouvre sous toute question qui l'utilise, avec les données à gauche. Exercices au tableur pour les suites, les statistiques, les factures, les intérêts et l'amortissement.
- **Animations** : remplacées par des figures à régler ou des images fixes étape par étape, comme pour les probabilités.
- **Python** : les programmes sont lus, suivis ligne à ligne et complétés. Ils ne sont pas exécutés.
- **Chargement** : les contenus (environ 0,9 Mo compressés) sont téléchargés une fois, après la page de connexion.
- **Commits** : le fonds commun (migration et assemblage de tous les chapitres) est arrivé avec le commit du Lot 1 ; les commits suivants portent les corrections et les relectures de chaque lot.
- **Typographie** : le dernier mot d'une phrase, une fraction et des coordonnées restent avec leurs voisins sur téléphone.

## Activités : but, images et manipulations (1er janvier 2027, remarque de Dc)
- **But annoncé** : chaque section d'activité commence par « Ce que l'on cherche » et se termine, avant le cours, par « Ce que l'on a trouvé » (`src/content/notions/buts.ts`).
- **Images** : remplacées ensuite par des schémas (voir la dernière section). Les pictogrammes ne servent plus qu'aux objets à manipuler ; ils viennent de Fluent Emoji (Microsoft, licence MIT) et de dessins propres au projet.
- **Manipulations** : les barres réglées au curseur sont remplacées par des objets à toucher (`src/engine/scenes.ts`) : ajouter un article et voir le prix changer, peser un colis, remplir des doses, avancer jour par jour. Chaque geste existe aussi en bouton, utilisable au clavier.
- **Graphiques** : les repères et les courbes gardent leur curseur. On peut aussi glisser directement sur la figure.

## Contrôle de toutes les séquences (1er janvier 2027, remarques de Dc)
- **Thalès et trigonométrie** : deux chapitres en 3e. La trigonométrie prend la clé `k=9`, nouvelle : les clés existantes ne changent pas.
- **Activité d'introduction** : une situation classique ouvre les chapitres à théorème. L'idée d'origine est gardée ensuite, retravaillée.
- **Schéma et simulation** : ils restent affichés à côté ou au-dessus de chaque question qui s'y rapporte.
- **Animations** : elles démarrent à l'écran, avancent seules et se commandent (Précédent, Pause, Suivant).
- **Filières et animations** : en suites et en probabilités, l'activité part d'une situation du métier. L'animation reprend l'idée sur un autre exemple, annoncé comme tel et décrit en entier.
- **Cours** : les définitions sont communes, les exemples sont ceux de la filière.
- **Arbres en 3e** : l'arbre de dénombrement ne porte plus de probabilités, réservées à la Terminale.

## Rédaction du cours (1er janvier 2027, remarque de Dc : « il manque des choses »)
- **Théorème** : toutes les hypothèses, « si… alors… », la formule, puis une figure où chaque point cité est nommé.
- **Titres** : la propriété porte le nom du théorème, la méthode dit ce que l'on fait.
- **Exemple** : énoncé, figure en géométrie, puis rédaction attendue (hypothèses, théorème cité, calcul ligne par ligne, unité, phrase de conclusion).
- **Filières** : les exemples des cinq filières suivent la même rédaction. La figure commune n'y est pas reprise, car l'énoncé est différent.
- **Contrôle** : `tests/cours-redaction.test.ts` vérifie ces règles sur toutes les notions.

## Cohérence, difficulté et exercices en DM (1er janvier 2027, demande de Dc)
- **Constat** : les niveaux 2 et 3 reprenaient plus de la moitié des questions du niveau précédent, souvent avec d'autres nombres seulement.
- **Niveaux** : niveau 1, application directe ; niveau 2, plusieurs étapes ou sens de lecture inversé ; niveau 3, situation à organiser, erreur à expliquer, résultat à interpréter.
- **Notion reprise dans une classe suivante** : sa série démarre plus haut et commence par un autre exercice.
- **Ordre des notions** : pas de cône, de pyramide ni de boule dans les volumes de 5e, pas de boule en 4e, pas de calcul avec des lettres en 6e en dehors de la notion qui les présente. En Terminale, les extremums portent sur le degré 3.
- **DM** : le professeur donne un niveau entier ou coche des exercices et des problèmes d'une séquence. Un petit exercice se donne en entier, et ses questions s'ouvrent l'une après l'autre. Les valeurs changent d'un élève à l'autre si le sujet est individualisé.

## Schémas des situations (1er janvier 2027, remarque de Dc : « les miniatures sont inutiles »)
- **Miniatures supprimées partout** : un pictogramme n'aide pas à résoudre.
- **Schéma** : il porte les données de l'énoncé (cotes, quantités, prix, durées). Un « ? » marque ce que l'on cherche. La réponse n'y figure jamais.
- **Nombres** : ils sont lus dans l'énoncé tiré, donc le schéma change avec les valeurs.
- **Échelle** : « schéma sans échelle » est écrit quand un dessin exact donnerait la réponse.
- **Problèmes** : leurs figures d'origine étaient perdues depuis la migration. Elles s'affichent de nouveau, DM compris.
- **Sans figure** : les exercices de calcul pur, où un dessin n'apporterait rien.
- **Contrôle** : `tests/schemas.test.ts` dessine chaque schéma sur 25 tirages.

## Fiche à imprimer et PDF (1er janvier 2027, demande de Dc)

- **Plus de fenêtre d'impression** : l'ancien bouton appelait `window.print()`, qui peut ne rien faire sur iPhone. Le PDF est maintenant fabriqué dans le navigateur, sans serveur.
- **PDF net** : chaque page A4 affichée est relue (textes, traits, figures) et réécrite en vectoriel avec `pdf-lib`. Le texte reste sélectionnable. Jamais de page en image.
- **Choix** : on coche les documents, partie par partie. Version élève, corrigé, ou les deux. « Changer les valeurs » donne un autre tirage.
- **Mise en page** : celle des séquences papier (pastille, titre, encadrés, onglet, pied de page avec logo). Aucun plan de séquence. Ni le niveau ni la filière n'y sont écrits.
- **Élèves** : ils n'impriment que le cours et les mots croisés, pour que les exercices et les corrigés ne circulent pas.
- **Questions de tableur** : absentes du papier. **Figures à régler** : imprimées dans la position obtenue.
- **Dernière page presque vide** : les espaces sont resserrés quand cela supprime la page.
- **Polices du PDF** (`public/pdf/`) : DM Sans et STIX Two Text (licence OFL), DejaVu Sans pour quelques signes (licence libre).
- **Restent en impression du navigateur** : relevé d'un DM, copie d'un élève et suivi de classe.
