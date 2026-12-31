# Mise en ligne

Sans Supabase, l'application tourne en **mode démo** : chaque navigateur garde ses propres données.
Pour de vrais comptes élèves, suivre les étapes 1 à 4, puis l'étape 5.

## 1. Créer le projet Supabase (hébergé dans l'UE)
1. Sur https://supabase.com, créer un compte, puis « New project ».
2. Choisir la région **Europe** : `eu-west-3` (Paris) ou `eu-central-1` (Francfort).
3. Choisir un mot de passe de base de données et le garder pour soi. L'application n'en a pas besoin.
4. Dans *Authentication › Sign In / Providers*, laisser **Email** activé.
   - « Confirm email » activé (conseillé) : chaque élève valide son adresse avant la première connexion.
5. Dans *Authentication › URL Configuration*, mettre l'adresse du site (étape 5) dans **Site URL** et dans **Redirect URLs**. Sinon les liens de confirmation et de réinitialisation renvoient vers une mauvaise page.

## 2. Créer les tables et la sécurité
Dans *SQL Editor › New query* : coller tout le contenu de `supabase/schema.sql`, puis **Run**.
- Le script crée les tables, les déclencheurs, les fonctions et les politiques Row Level Security.
- Il peut être relancé sans risque.

## 3. Passer son compte en professeur
1. Ouvrir l'application déjà reliée à Supabase (étape 5, ou `npm run dev` avec le fichier `.env`).
2. Choisir « S'inscrire », cocher **Je suis professeur**, puis valider l'e-mail reçu.
3. Ouvrir `supabase/seed.sql` et remplacer `prenom.nom@exemple.fr` par l'adresse de ce compte.
4. Exécuter le fichier dans le *SQL Editor*.
   - Le compte devient `teacher` et trois classes d'exemple sont créées.
   - Le résultat affiche les **codes classe** à donner aux élèves.
   - Seul ce script d'administrateur peut donner le rôle `teacher` : aucun compte ne peut se l'attribuer.

## 4. Clés de l'application
Dans *Project Settings › API*, copier **Project URL** et la clé **anon public**. La clé `service_role` ne doit jamais être utilisée côté navigateur.
- En local : copier `.env.example` en `.env`, puis remplir `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`. Le fichier `.env` n'est pas versionné.
- En ligne : déclarer les deux variables chez l'hébergeur (étape 5).

## 5. Déployer
### Vercel (le plus simple)
1. Sur https://vercel.com : « Add New › Project », puis importer `dcottin/siteweb`.
2. Régler le projet :
   - **Root Directory** : `plateforme-probas` ;
   - **Framework** : Vite (détecté) ;
   - **Build Command** : `npm run build` ;
   - **Output Directory** : `dist`.
3. Dans *Environment Variables*, ajouter `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`.
4. Cliquer sur **Deploy**. L'adresse obtenue va dans *Site URL* de Supabase (étape 1.5).

### GitHub Pages
Le site actuel est publié depuis le dépôt `dcottin/siteweb`. Pour y ajouter la plateforme :
1. Compiler en local avec le fichier `.env` rempli :
   ```
   cd plateforme-probas
   npm ci
   npm run build
   ```
2. Copier le contenu de `dist/` dans un dossier publié, par exemple `probas/` à la racine du dépôt, puis le pousser.
3. Le site est alors à l'adresse `https://dcottin.github.io/siteweb/probas/`.
- Le build utilise des chemins relatifs et des adresses en `#/…` : aucune autre configuration n'est nécessaire.

## 6. En fin d'année
Dans *Classes › une classe › Fin d'année (RGPD)* :
- la purge supprime les progressions, les tentatives et les copies des élèves ;
- elle détache les élèves de la classe, puis archive la classe.

Les comptes eux-mêmes (adresse et mot de passe) se suppriment dans Supabase, *Authentication › Users*. Un navigateur ne peut pas supprimer un compte d'authentification.
