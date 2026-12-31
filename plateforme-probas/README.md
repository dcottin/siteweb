# Plateforme Probabilités Bac Pro

Séquences de probabilités pour la Seconde, la Première et la Terminale Bac Pro. L'application comprend :
- des déclinaisons par filière ;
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
| `src/content/filieres/`, `src/data/filieres.ts` | filières et déclinaisons (contextes, exercices, séances, problèmes métier) |
| `src/exerciseur/` | générateurs paramétriques et maîtrise par compétence |
| `src/dm/` | devoirs maison : sujets par graine, correction, notes, export Pronote |
| `src/tableur/` | moteur HyperFormula en français, interface, graphiques, exercices tableur |
| `src/services/` | accès aux données : `demo.ts` (localStorage) ou `supabase.ts`, même interface |
| `supabase/` | `schema.sql`, `seed.sql`, tests SQL |

## Ajouter une séquence (suites, statistiques à deux variables…)
1. Écrire son fichier de contenu dans `src/content/<thème>/`. Il déclare dans `SEQ` et `SEQX` les rappels, le contrôle, les parties et les séries, avec le même format que les probabilités.
2. L'appeler dans `chargerContenus()` (`src/content/index.ts`), l'ajouter à `CATALOGUE` et ajouter ses mots dans `src/data/lexique.ts`.
3. Ajouter la ligne correspondante dans la table `sequences` (`supabase/schema.sql`).

Le moteur, les pages, l'activation, l'exerciseur et les DM la prennent en charge sans autre modification.

Choix et justifications : [DECISIONS.md](DECISIONS.md). Mise en ligne : [DEPLOIEMENT.md](DEPLOIEMENT.md).
