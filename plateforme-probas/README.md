# Plateforme « Maths en série »

Tous les chapitres de la 6e à la 3e et du bac professionnel (Seconde, Première, Terminale) au format séquence, et les 42 automatismes du brevet. L'application comprend :
- des déclinaisons par filière au lycée ;
- un exerciseur ;
- un vrai tableur en français (HyperFormula) ;
- des comptes élèves ;
- un espace professeur : classes, activation des chapitres, DM individualisés, suivi, export Pronote.

React, TypeScript, Vite et Tailwind. Supabase pour les comptes, ou **mode démo** local sans serveur.

## Démarrer
```
npm ci
npm run dev        # http://localhost:5173, mode démo
```
Comptes de démonstration, tous avec le mot de passe `demo` :
- `prof@demo.fr` ;
- `eleve6e@demo.fr`, `eleve5e@demo.fr`, `eleve4e@demo.fr`, `eleve3e@demo.fr` ;
- `eleve2de@demo.fr`, `eleve1re@demo.fr`, `eleveTle@demo.fr`.

Des boutons sur la page de connexion les remplissent.

## Vérifier
```
npm run typecheck   # TypeScript
npm test            # Vitest
npm run build       # build de production dans dist/
npm run e2e         # Playwright à 360, 375, 402 et 1280 px (lance build + preview)
bash scripts/tester-sql.sh   # schéma, RLS et seed sur un PostgreSQL local (PostgreSQL 16)
```
Playwright utilise `/usr/bin/google-chrome` s'il existe, sinon `CHROME_PATH`, sinon le Chromium de `npx playwright install chromium`.

## Organisation
| Dossier | Rôle |
|---|---|
| `src/engine/` | moteur indépendant des contenus : hasard reproductible, écriture courte vers HTML, validation des réponses, séries, séquence |
| `src/content/probas/` | les 3 séquences, **générées** par `scripts/migrer-sources.mjs` à partir des sources de Maths en série |
| `src/content/maths/` | notions de tous les autres chapitres, **générées** par `scripts/migrer-notions.mjs` ; corrections dans `scripts/corrections-notions.mjs` |
| `src/content/notions/` | liste des chapitres avec leurs clés `k` (`parcours.ts`) et assemblage d'un chapitre au format séquence (`assembler.ts`) |
| `src/content/filieres/`, `src/data/filieres.ts` | filières et déclinaisons (contextes, exercices, séances, problèmes métier) |
| `src/exerciseur/` | générateurs paramétriques et maîtrise par compétence |
| `src/dm/` | devoirs maison : sujets par graine, correction, notes, export Pronote |
| `src/tableur/` | moteur HyperFormula en français, interface, graphiques, exercices tableur |
| `src/services/` | accès aux données : `demo.ts` (localStorage) ou `supabase.ts`, même interface |
| `supabase/` | `schema.sql`, `seed.sql`, tests SQL |

## Ajouter un chapitre
1. Déclarer le chapitre dans `src/content/notions/parcours.ts` : classe, clé `k` (elle ne change jamais ensuite), titre, parties et notions.
2. Écrire les notions manquantes, sur le modèle de `src/content/notions/nouvelles.ts`, et les mots du chapitre dans `src/data/lexique.ts`.
3. Lancer `node scripts/lancer.mjs scripts/planifier.ts`, puis `node scripts/lancer.mjs scripts/sequences-sql.ts` : le second met à jour la liste des séquences dans `schema.sql` et `seed.sql`.
4. Lancer `npm test` : les contrôles communs s'appliquent au nouveau chapitre.

Le moteur, les pages, l'activation, l'exerciseur et les DM le prennent en charge sans autre modification.

Choix et justifications : [DECISIONS.md](DECISIONS.md). Mise en ligne : [DEPLOIEMENT.md](DEPLOIEMENT.md).

## Pictogrammes
`src/engine/icones.ts` contient des pictogrammes de Fluent Emoji, © Microsoft Corporation, licence MIT (https://github.com/microsoft/fluentui-emoji). Ceux de `src/engine/icones-metier.ts` sont propres au projet.
