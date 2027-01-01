-- Tests de sécurité (RLS, verrou du rôle, activations, copies). Chaque bloc lève une exception en cas d'échec.
\set ON_ERROR_STOP on
\o /dev/null
create or replace function pg_temp.en(u uuid) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claim.sub', coalesce(u::text, ''), false);
end $$;

-- comptes : un professeur, deux élèves de deux classes, un intrus
insert into auth.users (id, email, raw_user_meta_data) values
  ('00000000-0000-0000-0000-00000000000a', 'prof@test.fr', '{"prenom":"Camille","nom":"Martin"}'),
  ('00000000-0000-0000-0000-00000000000b', 'prof2@test.fr', '{"prenom":"Alex","nom":"Durand"}');
update profiles set role = 'teacher' where email in ('prof@test.fr', 'prof2@test.fr');

-- le professeur crée deux classes (le code et les activations par défaut viennent de la base)
set role authenticated;
select pg_temp.en('00000000-0000-0000-0000-00000000000a');
insert into classes (nom, niveau, filiere, enseignant_id) values ('2PRO A', '2de', 'commerce', '00000000-0000-0000-0000-00000000000b');
insert into classes (nom, niveau, filiere, enseignant_id) values ('1PRO B', '1re', 'industrie', '00000000-0000-0000-0000-00000000000a');
do $$ begin
  if (select count(*) from classes where enseignant_id = '00000000-0000-0000-0000-00000000000a') <> 2 then raise exception 'enseignant_id forcé à auth.uid()'; end if;
  if (select count(*) from activations a join classes c on c.id = a.classe_id where c.nom = '2PRO A') <> (select sum(2 + 4 * parties) from sequences where niveau = '2de') then raise exception 'activations par défaut'; end if;
  if exists (select 1 from classes where code is null) then raise exception 'code'; end if;
end $$;
reset role;

-- inscription : code valide, puis code inconnu refusé
do $$
declare c2 text; c1 text;
begin
  select code into c2 from classes where nom = '2PRO A';
  select code into c1 from classes where nom = '1PRO B';
  insert into auth.users (id, email, raw_user_meta_data) values
    ('00000000-0000-0000-0000-000000000001', 'e1@test.fr', jsonb_build_object('prenom', 'Inès', 'nom', 'B.', 'code_classe', lower(c2))),
    ('00000000-0000-0000-0000-000000000002', 'e2@test.fr', jsonb_build_object('prenom', 'Yanis', 'nom', 'D.', 'code_classe', c1));
  begin
    insert into auth.users (id, email, raw_user_meta_data) values ('00000000-0000-0000-0000-000000000003', 'x@test.fr', '{"code_classe":"ZZZZZZZ"}');
    raise exception 'code inconnu accepté';
  exception when raise_exception then
    if sqlerrm = 'code inconnu accepté' then raise; end if;
  end;
  if (select classe_id from profiles where email = 'e1@test.fr') is null then raise exception 'classe de l''élève'; end if;
end $$;

set role authenticated;
-- un élève ne peut pas se donner le rôle professeur ni changer de classe
select pg_temp.en('00000000-0000-0000-0000-000000000001');
do $$ begin
  begin
    update profiles set role = 'teacher' where id = auth.uid();
    raise exception 'rôle modifiable';
  exception when raise_exception then if sqlerrm = 'rôle modifiable' then raise; end if; end;
  update profiles set prenom = 'Inès' where id = auth.uid();
  if (select count(*) from profiles) <> 1 then raise exception 'un élève voit d''autres profils'; end if;
  if (select count(*) from classes) <> 1 then raise exception 'un élève voit d''autres classes'; end if;
end $$;

-- progression : acceptée sur un contenu ouvert, refusée sur un contenu fermé ou d'un autre niveau
insert into progressions (eleve_id, cle, activation, donnees) values (auth.uid(), 'probas-2de:act:0', 'seq:probas-2de', '{"fini":true}');
do $$ begin
  if (select activation from progressions where cle = 'probas-2de:act:0') <> 'act:probas-2de:0' then raise exception 'activation recalculée'; end if;
  begin
    insert into progressions (eleve_id, cle, activation, donnees) values (auth.uid(), 'probas-1re:act:0', 'seq:probas-2de', '{}');
    raise exception 'contenu d''un autre niveau accepté';
  exception when insufficient_privilege then null; end;
  begin
    insert into progressions (eleve_id, cle, activation, donnees) values ('00000000-0000-0000-0000-000000000002', 'probas-2de:controle', 'seq:probas-2de', '{}');
    raise exception 'écriture pour un autre élève acceptée';
  exception when insufficient_privilege then null; end;
end $$;

-- le professeur ferme la partie 2 : l'élève ne peut plus y enregistrer, même l'activité qui reste « active »
select pg_temp.en('00000000-0000-0000-0000-00000000000a');
update activations set actif = false where cle = 'partie:probas-2de:1';
select pg_temp.en('00000000-0000-0000-0000-000000000001');
do $$ begin
  begin
    insert into progressions (eleve_id, cle, activation, donnees) values (auth.uid(), 'probas-2de:ex:1:1', 'x', '{}');
    raise exception 'partie fermée accessible';
  exception when insufficient_privilege then null; end;
  begin
    insert into activations (classe_id, cle, actif) values (public.ma_classe(), 'partie:probas-2de:1', true)
      on conflict (classe_id, cle) do update set actif = true;
    raise exception 'un élève modifie les activations';
  exception when insufficient_privilege then null; end;
  insert into tentatives (eleve_id, competence, ok, premier, lv, origine, activation) values (auth.uid(), 'sq2a:1', true, true, 1, 'exerciseur', 'exo:probas-2de');
  begin
    insert into tentatives (eleve_id, competence, ok, premier, lv, origine, activation) values (auth.uid(), 'sq2b:1', true, true, 1, 'serie', 'ex:probas-2de:1');
    raise exception 'tentative sur partie fermée';
  exception when insufficient_privilege then null; end;
  begin
    insert into tentatives (eleve_id, competence, ok, premier, lv, origine, activation) values (auth.uid(), 'sq2b:1', true, true, 1, 'serie', null);
    raise exception 'tentative sans activation';
  exception when insufficient_privilege then null; end;
end $$;

-- DM : le professeur crée un devoir pour la 2PRO A ; l'élève de 1re ne le voit pas
select pg_temp.en('00000000-0000-0000-0000-00000000000a');
insert into devoirs (id, enseignant_id, titre, items, limite) values ('10000000-0000-0000-0000-000000000001', auth.uid(), 'DM 1', '[{"type":"competence","competence":"sq2a:1","lv":1,"points":5}]', now() + interval '7 days');
insert into devoirs_classes (devoir_id, classe_id) select '10000000-0000-0000-0000-000000000001', id from classes where nom = '2PRO A';
select pg_temp.en('00000000-0000-0000-0000-000000000002');
do $$ begin
  if exists (select 1 from devoirs) then raise exception 'DM visible par une autre classe'; end if;
  begin
    insert into copies (devoir_id, eleve_id, reponses) values ('10000000-0000-0000-0000-000000000001', auth.uid(), '{}');
    raise exception 'copie sur un DM d''une autre classe';
  exception when insufficient_privilege then null; end;
end $$;
select pg_temp.en('00000000-0000-0000-0000-000000000001');
insert into copies (devoir_id, eleve_id, reponses, note_finale, appreciation) values ('10000000-0000-0000-0000-000000000001', auth.uid(), '{"0":{"essais":["0,5"],"ok":true,"part":1}}', 20, 'auto');
do $$ begin
  if (select note_finale from copies) is not null or (select appreciation from copies) <> '' then raise exception 'l''élève se note'; end if;
end $$;
update copies set statut = 'rendu' where eleve_id = auth.uid();
do $$ begin
  if (select rendu_le from copies) is null then raise exception 'date de rendu'; end if;
  update copies set reponses = '{}' where eleve_id = auth.uid();
  if (select reponses from copies) = '{}'::jsonb then raise exception 'copie rendue modifiée'; end if;
end $$;

-- le professeur note ; un autre professeur ne voit rien
select pg_temp.en('00000000-0000-0000-0000-00000000000a');
select public.noter_copie('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 14.5, 'Bien');
do $$ begin
  if (select note_finale from copies) <> 14.5 then raise exception 'note du professeur'; end if;
  if (select reponses from copies) = '{}'::jsonb then raise exception 'réponses écrasées par la note'; end if;
  if (select count(*) from profiles where role = 'student') <> 2 then raise exception 'le professeur voit ses élèves'; end if;
end $$;
select pg_temp.en('00000000-0000-0000-0000-00000000000b');
do $$ begin
  if exists (select 1 from copies) or exists (select 1 from classes) or exists (select 1 from profiles where role = 'student') then raise exception 'un autre professeur voit les données'; end if;
  begin
    perform public.noter_copie('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 2, 'x');
    raise exception 'note par un autre professeur';
  exception when raise_exception then if sqlerrm <> 'Accès refusé' then raise; end if; end;
end $$;

-- code régénéré, retrait d'un élève, purge RGPD
select pg_temp.en('00000000-0000-0000-0000-00000000000a');
do $$ declare a text; b text; begin
  select code into a from classes where nom = '2PRO A';
  b := public.regenerer_code((select id from classes where nom = '2PRO A'));
  if a = b or (select code from classes where nom = '2PRO A') <> b then raise exception 'régénération du code'; end if;
  update classes set code = 'AAAAAAA' where nom = '2PRO A';
  if (select code from classes where nom = '2PRO A') = 'AAAAAAA' then raise exception 'code modifiable directement'; end if;
  perform public.retirer_eleve('00000000-0000-0000-0000-000000000002');
  if exists (select 1 from profiles where id = '00000000-0000-0000-0000-000000000002') then raise exception 'élève retiré encore visible'; end if;
  perform public.purger_classe((select id from classes where nom = '2PRO A'));
  if exists (select 1 from copies) or exists (select 1 from progressions) or exists (select 1 from tentatives) then raise exception 'purge incomplète'; end if;
  if not (select archivee from classes where nom = '2PRO A') then raise exception 'classe non archivée'; end if;
end $$;

-- catalogue des séquences : lisible, non modifiable par un professeur ou un élève
set role authenticated;
select pg_temp.en('00000000-0000-0000-0000-00000000000a');
do $$
begin
  if (select count(*) from sequences) <> 68 then raise exception 'catalogue illisible'; end if;
  begin
    insert into sequences values ('pirate', 'pirate:0', '2de', 3);
    raise exception 'catalogue modifiable par un compte';
  exception when insufficient_privilege then null; end;
  if array_length(public.activations_defaut('1re'), 1) <> 126 then raise exception 'activations_defaut 1re : 126 clés attendues'; end if;
  if not ('ex:probas-tle:2' = any(public.activations_defaut('Tle'))) then raise exception 'activations_defaut Tle incomplet'; end if;
end $$;
reset role;

-- anon ne lit rien et ne peut que vérifier un code
set role anon;
do $$ begin
  begin
    perform 1 from profiles;
    raise exception 'anon lit les profils';
  exception when insufficient_privilege then null; end;
end $$;
reset role;
\o
select 'RLS : tous les tests sont passés' as resultat;
