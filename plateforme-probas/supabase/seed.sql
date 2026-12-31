-- =====================================================================
-- Après schema.sql. 1) Créer son compte dans l'application (inscription
-- « professeur », sans code classe). 2) Remplacer l'adresse ci-dessous.
-- 3) Exécuter ce fichier dans l'éditeur SQL : le compte devient
-- professeur et trois classes d'exemple sont créées (une par niveau).
-- Le rôle « teacher » ne peut être donné qu'ici (administrateur).
-- =====================================================================
do $$
declare
  v_email text := 'prenom.nom@exemple.fr';
  v_id uuid;
begin
  select id into v_id from public.profiles where lower(email) = lower(v_email);
  if v_id is null then raise exception 'Aucun compte pour %, s''inscrire d''abord dans l''application', v_email; end if;
  perform set_config('app.fonction_sure', 'oui', true);
  update public.profiles set role = 'teacher', classe_id = null where id = v_id;
  insert into public.classes (nom, niveau, filiere, annee, enseignant_id)
  select n, v, f, '2026-2027', v_id
  from (values ('2PRO Exemple', '2de', 'commerce'), ('1PRO Exemple', '1re', 'industrie'), ('TPRO Exemple', 'Tle', 'gestion')) as x(n, v, f)
  where not exists (select 1 from public.classes c where c.enseignant_id = v_id and c.nom = x.n);
end $$;

-- codes des classes à donner aux élèves
select nom, niveau, filiere, code from public.classes order by cree_le;
