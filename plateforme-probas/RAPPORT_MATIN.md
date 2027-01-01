# Rapport du matin : tous les chapitres de « Maths en série » dans la plateforme React

Branche : `feat/react-tous-chapitres` (dossier `plateforme-probas/`). `main` et la démo en ligne n'ont pas été touchés.

## Lot 1 : suites et statistiques (bac pro)

- Chapitres : Première k=0 (suites numériques) et k=6 (statistique à deux variables), Terminale k=0 (suites géométriques) et k=4 (statistique à deux variables), Seconde k=3 (statistiques).
- Ce lot apporte aussi le fonds commun à tous les chapitres : 165 notions et 42 automatismes migrés, assemblage automatique au format séquence, tests de contrôle.
- Tableur officiel : il s'ouvre sous chaque question qui l'utilise (activités, exercices, exerciseur, DM) ; 10 nouveaux exercices au tableur avec recopie, sommes, ajustement et amortissement.
- Contrôles : TypeScript et build sans erreur, Vitest 652 tests au vert, Playwright 360 et 1280 px au vert.

## Lot 2 : fonctions, analyse, calculs commerciaux et financiers (bac pro)

- Seconde k=0 (automatismes), k=1 (proportionnalité et pourcentages), k=2 (fonctions), k=5 (calculs commerciaux et financiers), k=6 (équations, inéquations et systèmes).
- Première k=1 (dérivation), k=2 (calculs commerciaux et financiers), k=5 (fonctions et polynômes de degré 2).
- Terminale k=1 (exponentielles et logarithme), k=2 (dérivation et degré 3), k=5 (calculs financiers).
- Repères et courbes à régler avec des curseurs ; factures, résultat et tableau d'amortissement dans le tableur.
- À savoir : l'activité « Retrouver le prix hors taxes » est commune à la Seconde (k=5) et à la Première (k=2), comme dans « Maths en série ».
- Contrôles : Vitest et build au vert ; écrans relus à 360 et 1280 px.

## Lot 3 : géométrie, vecteurs, trigonométrie, algorithmique (bac pro)

- Seconde k=4 (géométrie), k=8 (algorithmique et programmation).
- Première k=4 (vecteurs et trigonométrie), k=7 (géométrie dans l'espace), k=8 (algorithmique et programmation).
- Terminale k=6 (vecteurs du plan et de l'espace), k=7 (trigonométrie), k=8 (algorithmique et programmation).
- Figures à régler : cercle trigonométrique, vecteurs, solides, traces de programmes Python. Les programmes sont lus et complétés, ils ne sont pas exécutés.
- Contrôles : Vitest et build au vert ; écrans relus à 360 et 1280 px.

## Lot 4 : collège et automatismes du brevet

- 6e k=0 à 7, 5e k=0 à 9, 4e k=0 à 7, 3e k=0 à 8 : 35 chapitres au format séquence complet, contextes neutres, aucune déclinaison par filière, aucun nombre négatif en 6e.
- Onglet « Automatismes du brevet » : 42 automatismes en 6 thèmes. Chaque automatisme a son activité, son cours et ses exercices sur 3 niveaux. Il n'y a ni contrôle des prérequis, ni problèmes, ni jeux, ni bilan dans cet onglet.
- Chaque chapitre et chaque thème s'active ou se masque par classe dans l'espace professeur.
- Sur téléphone, le dernier mot d'une phrase ne reste plus seul sur sa ligne (tous les chapitres).
- Contrôles : Vitest 652 tests au vert, build sans erreur ; écrans relus à 360 et 1280 px.

## Validation finale

| Contrôle | Résultat |
|---|---|
| TypeScript et `npm run build` | 0 erreur |
| Vitest | 652 tests au vert. 6 tests (contrôle des prérequis et bilan) ne s'appliquent pas aux 6 thèmes du brevet et sont ignorés |
| Playwright à 360, 375, 402 et 1280 px | 260 tests au vert |
| SQL (schéma, sécurité par élève, seed) | tous les tests passent |

Vitest vérifie, sur plusieurs tirages de chaque chapitre : l'exactitude des égalités affichées, les clés `k`, les suites à partir de u₁, l'absence de nombre négatif en 6e, l'absence d'arbre avant la Terminale, les contextes interdits, le lexique, le tableur, les DM et l'export Pronote.

Je n'ai pas relu à l'œil chacune des questions. J'ai regardé une sélection d'écrans dans chaque lot ; le reste est couvert par les tests automatiques.

## À vérifier au réveil

1. **Démo en ligne** : elle montre toujours l'ancienne version, car `main` ne devait pas être touché. Dire « publier » suffit pour la mettre à jour.
2. **Relecture** : parcourir un ou deux chapitres par niveau avant de les ouvrir aux élèves.
3. **Brevet** : l'onglet n'a pas le format séquence complet (ni contrôle, ni problèmes, ni jeux, ni bilan). À compléter si vous le voulez.
4. **Supabase** : si la base a déjà été créée, réexécuter `schema.sql` puis `seed.sql` sur un projet vide. Les classes de 6e à 3e et les 68 séquences y sont ajoutées.
5. **Premier chargement** : environ 0,9 Mo de contenus, à essayer sur le réseau du lycée.

## Pour essayer

```
git switch feat/react-tous-chapitres
cd plateforme-probas
npm ci
npm run dev
```
Comptes de démo (mot de passe « demo ») : `prof@demo.fr`, puis `eleve6e@demo.fr` à `eleve3e@demo.fr`, `eleve2de@demo.fr`, `eleve1re@demo.fr`, `eleveTle@demo.fr`.

## Contrôle complet du 1er janvier après-midi

- 63 chapitres et 69 séquences : Thalès et trigonométrie sont séparés en 3e.
- Repris dans tous les chapitres : questions répétitives, formulations, énoncés des théorèmes, schémas absents, animations, exemples du cours par filière.
- Vitest : 902 tests au vert, 6 non applicables au brevet. Playwright : 284 tests au vert sur les 4 largeurs.
- Balayage des activités à 360 px (tous les niveaux, questions échantillonnées au collège) et à 1280 px (bac pro, une question sur trois) : aucune page ne déborde.
- Relu à l'œil : la première figure de chaque section, les textes des cours par filière et un échantillon d'écrans, pas chaque tirage de chaque exercice.

## Rédaction du cours (1er janvier, fin d'après-midi)

- Tous les encadrés de cours ont été relus et réécrits quand il le fallait, de la 6e à la Terminale.
- Vitest : 905 tests au vert, 6 non applicables au brevet. Playwright : 284 tests au vert.
- Tous les écrans de cours ont été ouverts à 360 px : aucune page ne déborde.

## Cohérence, difficulté et exercices en DM (1er janvier, soir)

- 580 petits exercices ajoutés aux niveaux 2 et 3, de la 6e à la Terminale et pour le brevet.
- Questions communes entre deux niveaux qui se suivent : environ 5 par série, contre plus de la moitié de la série avant. Entre les niveaux 1 et 3 : 4 au plus.
- Exercices et problèmes des séquences disponibles dans les DM.
- Vitest : 985 tests au vert, 6 non applicables au brevet. Playwright : 288 tests au vert sur les 4 largeurs.
- Textes de tous les nouveaux exercices relus sur un tirage ; égalités recalculées sur 40 tirages.
- Les activités d'une notion reprise dans plusieurs classes restent les mêmes.

## Schémas des situations (1er janvier, nuit)

- Toutes les miniatures sont remplacées par des schémas qui portent les données : activités, petits exercices, séries de probabilités et de suites, problèmes, cinq filières.
- Figures d'origine des problèmes rétablies.
- Vitest : 993 tests au vert, 6 non applicables au brevet. Playwright : 288 tests au vert sur les 4 largeurs.
- Chaque schéma a été regardé sur un tirage et contrôlé automatiquement sur 25.

## Fiche à imprimer et PDF (1er janvier, nuit)

- Le PDF se crée et se télécharge directement, avec les seuls documents cochés (élève, corrigé ou les deux).
- PDF générés pour les 69 séquences, tous documents cochés, élève puis corrigé : aucun contenu coupé, aucun signe absent.
- Réparé au passage, à l'écran aussi : des figures dont les coordonnées étaient abîmées (fonctions de Seconde, trigonométrie de Première et de Terminale), les figures avec un événement contraire, et six pictogrammes.
- Le brevet a aussi sa fiche.
- Vitest : 1 002 tests au vert, 6 non applicables au brevet. Playwright : 296 tests au vert sur les 4 largeurs.
