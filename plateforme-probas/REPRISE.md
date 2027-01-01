# Reprise de la plateforme « Maths en série » (React)

À lire avant toute modification. Les règles d'origine sont dans `reprise-maths-en-serie.md` (dossier APPLI-ENTRAINEMENT/reprise du projet) ; ce fichier dit comment elles s'appliquent ici.

## État
- 62 chapitres (27 au bac pro, 35 au collège) et 6 thèmes du brevet (42 automatismes), soit 68 séquences.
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
| l'image d'une situation de filière | `src/content/filieres/vignettes.ts`, puis `node scripts/generer-icones.mjs <icons.json>` (paquet `@iconify-json/fluent-emoji-flat`) |
| une scène à manipuler (panier, balance, étapes…) | `src/engine/scenes.ts` ; tronc commun : `src/content/notions/manipulations.ts` |
| une filière, un contexte métier | `src/data/filieres.ts`, `src/content/filieres/` |
| un exercice au tableur | `src/tableur/exercices.ts` |
| l'écriture mathématique et les coupures de ligne | `src/engine/mathText.ts` |
| la mise en forme des énoncés | `src/engine/enonces.ts` |
| le style | `src/styles/index.css` |

Ne jamais modifier à la main `src/content/maths/` ni `src/content/probas/` : ces fichiers sont générés.

## Règles contrôlées par les tests
- Contrôle de 10 questions sur 20, ouverture au-dessus de 15 ; séries de 20 à 25 questions sans doublon ; validation à 75 % du premier coup ; bilan de 15 questions.
- Suites à partir de u₁ ; aucun arbre pondéré avant la Terminale ; aucun nombre négatif en 6e ; contextes neutres au collège.
- Contextes interdits : playlist, coffres, cartes, duel, festival ou camping, spam ou messagerie.
- Jamais « tu », ni « avec calculatrice », ni « sans calculatrice ».
- Au moins 7 mots de 10 lettres ou moins par chapitre.

## Règles à contrôler à l'œil
- La réponse n'est ni dans l'énoncé, ni dans la figure, ni dans l'aide.
- Une notion est définie avant d'être utilisée.
- Aucun mot seul sur une ligne à 360, 375 et 402 px ; plan en haut ; 1/3 – 2/3 sur ordinateur.

## Avant de livrer
`npm run typecheck`, `npm test`, `npm run build`, `npm run e2e`, `bash scripts/tester-sql.sh`.
