# Reprise de la plateforme « Maths en série » (React)

À lire avant toute modification. Les règles d'origine sont dans `reprise-maths-en-serie.md` (dossier APPLI-ENTRAINEMENT/reprise du projet) ; ce fichier dit comment elles s'appliquent ici.

## État
- 63 chapitres (27 au bac pro, 36 au collège) et 6 thèmes du brevet (42 automatismes), soit 69 séquences. En 3e, Thalès (`k=3`) et trigonométrie (`k=9`) sont deux chapitres.
- Branche `feat/react-tous-chapitres`, dossier `plateforme-probas/`. Non fusionnée. La démo en ligne (`probas/` sur `main`) est une copie de `dist/`, à mettre à jour à chaque livraison.
- Détail des lots et points à vérifier : `RAPPORT_MATIN.md`. Choix : `DECISIONS.md`.

## Où modifier
| Pour changer | Fichier |
|---|---|
| un énoncé d'une notion | `scripts/corrections-notions.mjs`, puis `node scripts/migrer-notions.mjs <src>` |
| un énoncé de probabilités | `CORRECTIONS` dans `scripts/migrer-sources.mjs` |
| la liste des chapitres et leurs notions | `src/content/notions/parcours.ts` (la clé `k` ne change jamais) |
| l'assemblage d'un chapitre | `src/content/notions/assembler.ts` |
| la situation d'une activité pour une filière | `src/content/filieres/activites-seconde.ts`, `-premiere.ts`, `-terminale.ts`, `-sequences.ts` (suites et probabilités) |
| le but et le bilan d'une section d'activité | `src/content/notions/buts.ts` |
| le schéma d'une situation de filière | `src/content/filieres/schemas.ts` (activités), `schemas-exercices.ts` et `schemas-probas.ts` (exercices) |
| le schéma d'une situation commune | `src/content/notions/schemas-situations.ts` (activités), `schemas-petits.ts` et `schemas-series.ts` (exercices), `schemas-problemes.ts` (problèmes) |
| les briques de dessin | `src/engine/schemas.ts`, `geo.ts` (géométrie), `schemas-hasard.ts` (probabilités) |
| les objets à manipuler (articles, unités) | `src/content/filieres/articles.ts`, puis `node scripts/generer-icones.mjs <icons.json>` |
| une scène à manipuler (panier, balance, étapes…) | `src/engine/scenes.ts` ; tronc commun : `src/content/notions/manipulations.ts` |
| la formulation d'une question d'activité (sans toucher aux sources) | `src/content/notions/retouches*.ts` |
| une activité classique d'introduction, Thalès, la trigonométrie | `src/content/notions/triangle.ts`, `retouches-geometrie.ts` |
| la rédaction d'un encadré du cours (propriété, méthode, exemple commun) | `src/content/notions/cours-rigoureux.ts` |
| la figure d'une propriété ou d'un exemple de géométrie | `src/content/notions/cours-figures.ts` |
| une explication animée | `src/content/notions/films.ts` ; suites et probabilités : sources `film*.js`, puis `scripts/migrer-sources.mjs` |
| l'autre exemple qui accompagne une animation dans une filière, et le passage de l'activité au cours | `src/content/notions/autres-exemples.ts` |
| l'exemple de métier dans le cours | `src/content/filieres/cours-sequences.ts` (suites, probabilités), `exemples-notions.ts` (autres chapitres) |
| une filière, un contexte métier | `src/data/filieres.ts`, `src/content/filieres/` |
| un petit exercice des niveaux 2 et 3 | `src/content/notions/approfondir-*.ts` (`PLUS('notion', niveau, …)`) ; pour une seule classe : `PLUS('notion@classe', …)` |
| la composition des niveaux 1 à 3 (ordre, notions reprises d'une classe à l'autre) | `composer` et `PAS_ENCORE` dans `src/content/notions/assembler.ts` |
| les exercices proposés dans un DM | `src/dm/exercices.ts`, écran `src/pages/prof/ChoixExercicesDM.tsx` |
| un exercice au tableur | `src/tableur/exercices.ts` |
| l'écriture mathématique et les coupures de ligne | `src/engine/mathText.ts` |
| la mise en forme des énoncés | `src/engine/enonces.ts` |
| le style | `src/styles/index.css` |
| la fiche à imprimer : contenu, mise en pages, écriture du PDF, apparence | `src/pdf/documents.tsx`, `FeuillesA4.tsx`, `versPdf.ts`, `src/styles/fiche.css` |
| les polices et le logo du PDF | `public/pdf/`, `scripts/polices-pdf.py` |

Ne jamais modifier à la main `src/content/maths/` ni `src/content/probas/` : ces fichiers sont générés.

## Règles contrôlées par les tests
- Contrôle de 10 questions sur 20, ouverture au-dessus de 15 ; séries de 20 à 25 questions sans doublon ; validation à 75 % du premier coup ; bilan de 15 questions.
- Suites à partir de u₁ ; aucun arbre pondéré avant la Terminale ; aucun nombre négatif en 6e ; contextes neutres au collège.
- Contextes interdits : playlist, coffres, cartes, duel, festival ou camping, spam ou messagerie.
- Jamais « tu », ni « avec calculatrice », ni « sans calculatrice ».
- Un schéma par situation, avec les données de l'énoncé et un « ? » sur ce que l'on cherche, jamais un pictogramme ; jamais deux fois la même question dans une activité ; la consigne en gras à la fin ; pas de oui/non seul ; élisions correctes.
- Chaque animation bouge et se dessine sans erreur ; chaque filière a autant d'animations que le tronc commun, avec leur situation.
- Le cours de chaque filière diffère de la version commune.
- Au moins 7 mots de 10 lettres ou moins par chapitre.

- Progression (`tests/progression.test.ts`) : au moins deux petits exercices par notion aux niveaux 2 et 3 ; quatre questions au plus communes aux niveaux 1 et 3 ; pas de cône en 5e ; extremums de degré 3 en Terminale.

## Règles à contrôler à l'œil
- Un théorème s'énonce en entier : hypothèses (« Si… »), conclusion (« alors… »), puis la formule.
- Le schéma et la simulation restent visibles d'une question à l'autre.
- Chaque question fait avancer le raisonnement : ne pas redemander la même chose avec d'autres mots.
- Une remarque faite sur un écran se vérifie sur tous les chapitres.
- La réponse n'est ni dans l'énoncé, ni dans la figure, ni dans l'aide.
- Une notion est définie avant d'être utilisée.
- Aucun mot seul sur une ligne à 360, 375 et 402 px ; plan en haut ; 1/3 – 2/3 sur ordinateur.

## Avant de livrer
`npm run typecheck`, `npm test`, `npm run build`, `npm run e2e`, `bash scripts/tester-sql.sh`.
