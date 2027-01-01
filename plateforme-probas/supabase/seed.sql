-- =====================================================================
-- Après schema.sql. 1) Créer son compte dans l'application (inscription
-- « professeur », sans code classe). 2) Remplacer l'adresse ci-dessous.
-- 3) Exécuter ce fichier dans l'éditeur SQL : le compte devient
-- professeur et sept classes d'exemple sont créées (une par niveau, de la 6e à la terminale).
-- Le catalogue des séquences (clés « classe:k ») est mis à jour au passage.
-- Le rôle « teacher » ne peut être donné qu'ici (administrateur).
-- =====================================================================
-- <sequences>
insert into public.sequences (id, cle, niveau, parties) values
  ('sixieme-k0', 'sixieme:0', '6e', 3),
  ('sixieme-k1', 'sixieme:1', '6e', 3),
  ('sixieme-k2', 'sixieme:2', '6e', 3),
  ('sixieme-k3', 'sixieme:3', '6e', 3),
  ('sixieme-k4', 'sixieme:4', '6e', 3),
  ('sixieme-k6', 'sixieme:6', '6e', 3),
  ('sixieme-k5', 'sixieme:5', '6e', 3),
  ('sixieme-k7', 'sixieme:7', '6e', 3),
  ('cinquieme-k0', 'cinquieme:0', '5e', 3),
  ('cinquieme-k1', 'cinquieme:1', '5e', 3),
  ('cinquieme-k2', 'cinquieme:2', '5e', 3),
  ('cinquieme-k3', 'cinquieme:3', '5e', 3),
  ('cinquieme-k4', 'cinquieme:4', '5e', 3),
  ('cinquieme-k8', 'cinquieme:8', '5e', 3),
  ('cinquieme-k5', 'cinquieme:5', '5e', 3),
  ('cinquieme-k6', 'cinquieme:6', '5e', 3),
  ('cinquieme-k7', 'cinquieme:7', '5e', 3),
  ('cinquieme-k9', 'cinquieme:9', '5e', 3),
  ('quatrieme-k0', 'quatrieme:0', '4e', 3),
  ('quatrieme-k1', 'quatrieme:1', '4e', 3),
  ('quatrieme-k2', 'quatrieme:2', '4e', 3),
  ('quatrieme-k3', 'quatrieme:3', '4e', 3),
  ('quatrieme-k6', 'quatrieme:6', '4e', 3),
  ('quatrieme-k4', 'quatrieme:4', '4e', 3),
  ('quatrieme-k7', 'quatrieme:7', '4e', 3),
  ('quatrieme-k5', 'quatrieme:5', '4e', 3),
  ('troisieme-k0', 'troisieme:0', '3e', 3),
  ('troisieme-k1', 'troisieme:1', '3e', 3),
  ('troisieme-k2', 'troisieme:2', '3e', 3),
  ('troisieme-k3', 'troisieme:3', '3e', 3),
  ('troisieme-k9', 'troisieme:9', '3e', 3),
  ('troisieme-k5', 'troisieme:5', '3e', 3),
  ('troisieme-k6', 'troisieme:6', '3e', 3),
  ('troisieme-k7', 'troisieme:7', '3e', 3),
  ('troisieme-k4', 'troisieme:4', '3e', 3),
  ('troisieme-k8', 'troisieme:8', '3e', 3),
  ('seconde-k0', 'seconde:0', '2de', 3),
  ('seconde-k1', 'seconde:1', '2de', 3),
  ('seconde-k5', 'seconde:5', '2de', 3),
  ('seconde-k6', 'seconde:6', '2de', 3),
  ('seconde-k2', 'seconde:2', '2de', 3),
  ('seconde-k3', 'seconde:3', '2de', 3),
  ('probas-2de', 'seconde:7', '2de', 3),
  ('seconde-k4', 'seconde:4', '2de', 3),
  ('seconde-k8', 'seconde:8', '2de', 3),
  ('premiere-k0', 'premiere:0', '1re', 3),
  ('premiere-k5', 'premiere:5', '1re', 3),
  ('premiere-k1', 'premiere:1', '1re', 3),
  ('premiere-k2', 'premiere:2', '1re', 3),
  ('premiere-k6', 'premiere:6', '1re', 3),
  ('probas-1re', 'premiere:3', '1re', 3),
  ('premiere-k4', 'premiere:4', '1re', 3),
  ('premiere-k7', 'premiere:7', '1re', 3),
  ('premiere-k8', 'premiere:8', '1re', 3),
  ('terminale-k0', 'terminale:0', 'Tle', 3),
  ('terminale-k1', 'terminale:1', 'Tle', 3),
  ('terminale-k2', 'terminale:2', 'Tle', 3),
  ('terminale-k4', 'terminale:4', 'Tle', 3),
  ('probas-tle', 'terminale:3', 'Tle', 3),
  ('terminale-k5', 'terminale:5', 'Tle', 3),
  ('terminale-k6', 'terminale:6', 'Tle', 3),
  ('terminale-k7', 'terminale:7', 'Tle', 3),
  ('terminale-k8', 'terminale:8', 'Tle', 3),
  ('brevet-0', 'brevet:0', '3e', 11),
  ('brevet-1', 'brevet:1', '3e', 7),
  ('brevet-2', 'brevet:2', '3e', 9),
  ('brevet-3', 'brevet:3', '3e', 6),
  ('brevet-4', 'brevet:4', '3e', 5),
  ('brevet-5', 'brevet:5', '3e', 4)
on conflict (id) do update set cle = excluded.cle, niveau = excluded.niveau, parties = excluded.parties;
-- </sequences>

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
  from (values ('2PRO Exemple', '2de', 'commerce'), ('1PRO Exemple', '1re', 'industrie'), ('TPRO Exemple', 'Tle', 'gestion'),
    ('6e Exemple', '6e', 'commun'), ('5e Exemple', '5e', 'commun'), ('4e Exemple', '4e', 'commun'), ('3e Exemple', '3e', 'commun')) as x(n, v, f)
  where not exists (select 1 from public.classes c where c.enseignant_id = v_id and c.nom = x.n);
end $$;

-- codes des classes à donner aux élèves
select nom, niveau, filiere, code from public.classes order by cree_le;
