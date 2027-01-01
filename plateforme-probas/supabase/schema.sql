-- =====================================================================
-- Maths en série, plateforme React : schéma Supabase (PostgreSQL)
-- À exécuter une fois dans l'éditeur SQL du projet Supabase (région UE).
-- Toutes les tables ont la Row Level Security activée : un élève ne lit
-- que ses données et les contenus ouverts pour sa classe ; le rôle
-- « teacher » ne peut être donné que par l'administrateur du projet.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------- tables ----------
create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  nom text not null check (length(nom) between 1 and 60),
  niveau text not null check (niveau in ('6e', '5e', '4e', '3e', '2de', '1re', 'Tle')),
  filiere text not null default 'commun' check (filiere in ('commun', 'industrie', 'commerce', 'gestion', 'hotellerie', 'sanitaire')),
  code text not null unique check (code ~ '^[A-Z0-9]{6,10}$'),
  archivee boolean not null default false,
  annee text not null default '',
  enseignant_id uuid not null,
  cree_le timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  prenom text not null default '' check (length(prenom) <= 60),
  nom text not null default '' check (length(nom) <= 60),
  role text not null default 'student' check (role in ('student', 'teacher')),
  classe_id uuid references public.classes (id) on delete set null,
  cree_le timestamptz not null default now()
);

alter table public.classes drop constraint if exists classes_enseignant_fk;
alter table public.classes add constraint classes_enseignant_fk foreign key (enseignant_id) references public.profiles (id) on delete cascade;

create table if not exists public.activations (
  classe_id uuid not null references public.classes (id) on delete cascade,
  cle text not null check (cle ~ '^(seq|exo|partie|act|cours|ex):[a-z0-9-]+(:[0-9]+)?$'),
  actif boolean not null default true,
  primary key (classe_id, cle)
);

create table if not exists public.progressions (
  eleve_id uuid not null references public.profiles (id) on delete cascade,
  cle text not null check (length(cle) <= 80),
  activation text not null,
  donnees jsonb not null default '{}'::jsonb check (pg_column_size(donnees) < 65536),
  maj timestamptz not null default now(),
  primary key (eleve_id, cle)
);

create table if not exists public.tentatives (
  id bigint generated always as identity primary key,
  eleve_id uuid not null references public.profiles (id) on delete cascade,
  competence text not null check (length(competence) <= 40),
  ok boolean not null,
  premier boolean not null,
  lv smallint not null check (lv between 1 and 3),
  origine text not null check (origine in ('exerciseur', 'serie', 'dm', 'bilan', 'controle')),
  activation text,
  date timestamptz not null default now()
);
create index if not exists tentatives_eleve on public.tentatives (eleve_id, date);

create table if not exists public.devoirs (
  id uuid primary key default gen_random_uuid(),
  enseignant_id uuid not null references public.profiles (id) on delete cascade,
  titre text not null check (length(titre) between 1 and 120),
  consignes text not null default '',
  items jsonb not null default '[]'::jsonb,
  individualise boolean not null default true,
  essais smallint not null default 2 check (essais between 1 and 5),
  corrige text not null default 'apres-rendu' check (corrige in ('apres-rendu', 'apres-date')),
  ouverture timestamptz not null default now(),
  limite timestamptz not null,
  tolerance double precision check (tolerance is null or tolerance between 0 and 1),
  cree_le timestamptz not null default now(),
  check (limite > ouverture)
);

create table if not exists public.devoirs_classes (
  devoir_id uuid not null references public.devoirs (id) on delete cascade,
  classe_id uuid not null references public.classes (id) on delete cascade,
  primary key (devoir_id, classe_id)
);

create table if not exists public.copies (
  devoir_id uuid not null references public.devoirs (id) on delete cascade,
  eleve_id uuid not null references public.profiles (id) on delete cascade,
  reponses jsonb not null default '{}'::jsonb check (pg_column_size(reponses) < 262144),
  statut text not null default 'en-cours' check (statut in ('en-cours', 'rendu')),
  debut timestamptz not null default now(),
  rendu_le timestamptz,
  note_finale numeric(4, 2) check (note_finale is null or note_finale between 0 and 20),
  appreciation text not null default '' check (length(appreciation) <= 1000),
  maj timestamptz not null default now(),
  primary key (devoir_id, eleve_id)
);

-- ---------- fonctions d'accès (security definer : pas de récursion RLS) ----------
create or replace function public.est_prof() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'teacher');
$$;

create or replace function public.ma_classe() returns uuid
language sql stable security definer set search_path = public as $$
  select classe_id from profiles where id = auth.uid() and role = 'student';
$$;

create or replace function public.classe_du_prof(p_classe uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from classes c join profiles p on p.id = auth.uid()
                 where c.id = p_classe and c.enseignant_id = p.id and p.role = 'teacher');
$$;

create or replace function public.eleve_du_prof(p_eleve uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles e join classes c on c.id = e.classe_id
                 where e.id = p_eleve and c.enseignant_id = auth.uid() and public.est_prof());
$$;

create or replace function public.devoir_du_prof(p_devoir uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from devoirs d where d.id = p_devoir and d.enseignant_id = auth.uid() and public.est_prof());
$$;

-- Une clé est ouverte si elle ET ses parentes sont actives (même règle que src/services/activation.ts).
create or replace function public.cle_ouverte(p_classe uuid, p_cle text) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare
  t text := split_part(p_cle, ':', 1);
  s text := split_part(p_cle, ':', 2);
  k text := split_part(p_cle, ':', 3);
  requises text[];
begin
  if p_classe is null or s = '' then return false; end if;
  if t = 'seq' then requises := array[p_cle];
  elsif t in ('partie', 'exo') then requises := array[p_cle, 'seq:' || s];
  elsif t in ('act', 'cours', 'ex') and k <> '' then requises := array[p_cle, 'seq:' || s, 'partie:' || s || ':' || k];
  else return false;
  end if;
  return (select count(*) from activations a
          where a.classe_id = p_classe and a.actif and a.cle = any (requises)) = cardinality(requises);
end;
$$;

-- activation exigée par une clé de progression (même règle que src/services/progression.ts)
create or replace function public.activation_de(p_cle text) returns text
language sql immutable as $$
  select case split_part(p_cle, ':', 2)
    when 'act' then 'act:' || split_part(p_cle, ':', 1) || ':' || split_part(p_cle, ':', 3)
    when 'cours' then 'cours:' || split_part(p_cle, ':', 1) || ':' || split_part(p_cle, ':', 3)
    when 'ex' then 'ex:' || split_part(p_cle, ':', 1) || ':' || split_part(p_cle, ':', 3)
    else 'seq:' || split_part(p_cle, ':', 1)
  end;
$$;

create or replace function public.nouveau_code() returns text
language plpgsql volatile security definer set search_path = public as $$
declare
  a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  c text;
begin
  loop
    c := '';
    for i in 1..7 loop c := c || substr(a, 1 + floor(random() * length(a))::int, 1); end loop;
    exit when not exists (select 1 from classes where code = c);
  end loop;
  return c;
end;
$$;

-- catalogue des séquences (même liste que TOUT dans src/content/index.ts) : id, clé « classe:k », niveau, nombre de parties.
-- Liste produite par : node scripts/lancer.mjs scripts/sequences-sql.ts
create table if not exists public.sequences (
  id text primary key,
  cle text not null unique,
  niveau text not null check (niveau in ('6e', '5e', '4e', '3e', '2de', '1re', 'Tle')),
  parties int not null default 3 check (parties between 1 and 12)
);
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

-- clés ouvertes par défaut pour une nouvelle classe : toutes les séquences de son niveau
create or replace function public.activations_defaut(p_niveau text) returns text[]
language sql stable security definer set search_path = public as $$
  select coalesce(array_agg(c), '{}') from (
    select unnest(array['seq:' || s.id, 'exo:' || s.id]) as c from sequences s where s.niveau = p_niveau
    union all
    select unnest(array['partie:' || s.id || ':' || k, 'act:' || s.id || ':' || k, 'cours:' || s.id || ':' || k, 'ex:' || s.id || ':' || k])
    from sequences s, generate_series(0, s.parties - 1) k where s.niveau = p_niveau
  ) y;
$$;

-- ---------- déclencheurs ----------
-- création du profil à l'inscription : le code classe associe l'élève à sa classe (refus si code inconnu)
create or replace function public.creer_profil() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_classe uuid;
  v_code text := upper(trim(coalesce(new.raw_user_meta_data ->> 'code_classe', '')));
begin
  if v_code <> '' then
    select id into v_classe from classes where code = v_code and not archivee;
    if v_classe is null then raise exception 'Code classe inconnu'; end if;
  end if;
  insert into profiles (id, email, prenom, nom, role, classe_id)
  values (new.id, new.email, left(coalesce(new.raw_user_meta_data ->> 'prenom', ''), 60), left(coalesce(new.raw_user_meta_data ->> 'nom', ''), 60), 'student', v_classe);
  return new;
end;
$$;
drop trigger if exists a_l_inscription on auth.users;
create trigger a_l_inscription after insert on auth.users for each row execute function public.creer_profil();

-- le rôle et la classe ne se changent jamais depuis l'application (seulement par l'administrateur, ou par les fonctions ci-dessous)
create or replace function public.verrou_profil() returns trigger
language plpgsql as $$
begin
  if current_setting('app.fonction_sure', true) = 'oui' then return new; end if;
  if auth.uid() is not null and (new.role is distinct from old.role or new.classe_id is distinct from old.classe_id or new.id <> old.id or new.email <> old.email) then
    raise exception 'Le rôle, la classe et l''adresse ne peuvent pas être modifiés ici';
  end if;
  return new;
end;
$$;
drop trigger if exists verrou on public.profiles;
create trigger verrou before update on public.profiles for each row execute function public.verrou_profil();

create or replace function public.avant_classe() returns trigger
language plpgsql as $$
begin
  -- administrateur (éditeur SQL, seed) ou fonction sûre : valeurs gardées telles quelles
  if auth.uid() is null or current_setting('app.fonction_sure', true) = 'oui' then
    if new.code is null then new.code := public.nouveau_code(); end if;
    return new;
  end if;
  if tg_op = 'INSERT' then
    new.code := public.nouveau_code();
    new.enseignant_id := auth.uid();
  else
    new.code := old.code;  -- le code se change avec regenerer_code()
    new.enseignant_id := old.enseignant_id;
  end if;
  return new;
end;
$$;
drop trigger if exists avant_classe on public.classes;
create trigger avant_classe before insert or update on public.classes for each row execute function public.avant_classe();

create or replace function public.apres_classe() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into activations (classe_id, cle, actif) select new.id, unnest(activations_defaut(new.niveau)), true on conflict do nothing;
  return new;
end;
$$;
drop trigger if exists apres_classe on public.classes;
create trigger apres_classe after insert on public.classes for each row execute function public.apres_classe();

-- progression : l'activation est recalculée par la base, jamais crue sur parole
create or replace function public.avant_progression() returns trigger
language plpgsql as $$
begin
  new.activation := public.activation_de(new.cle);
  new.maj := now();
  return new;
end;
$$;
drop trigger if exists avant_progression on public.progressions;
create trigger avant_progression before insert or update on public.progressions for each row execute function public.avant_progression();

-- copie : un élève ne peut ni noter, ni modifier une copie rendue ; le professeur ne touche qu'à la note et à l'appréciation
create or replace function public.avant_copie() returns trigger
language plpgsql as $$
begin
  if current_setting('app.fonction_sure', true) = 'oui' then return new; end if;
  if tg_op = 'INSERT' then
    new.note_finale := null;
    new.appreciation := '';
  else
    if old.statut = 'rendu' then raise exception 'Copie déjà rendue'; end if;
    new.devoir_id := old.devoir_id;
    new.eleve_id := old.eleve_id;
    new.note_finale := old.note_finale;
    new.appreciation := old.appreciation;
  end if;
  if new.statut = 'rendu' and new.rendu_le is null then new.rendu_le := now(); end if;
  new.maj := now();
  return new;
end;
$$;
drop trigger if exists avant_copie on public.copies;
create trigger avant_copie before insert or update on public.copies for each row execute function public.avant_copie();

-- ---------- fonctions appelées par l'application ----------
create or replace function public.code_classe_valide(p_code text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from classes where code = upper(trim(p_code)) and not archivee);
$$;

create or replace function public.regenerer_code(p_classe uuid) returns text
language plpgsql security definer set search_path = public as $$
declare c text;
begin
  if not public.classe_du_prof(p_classe) then raise exception 'Accès refusé'; end if;
  c := public.nouveau_code();
  perform set_config('app.fonction_sure', 'oui', true);
  update classes set code = c where id = p_classe;
  perform set_config('app.fonction_sure', 'non', true);
  return c;
end;
$$;

create or replace function public.retirer_eleve(p_eleve uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.eleve_du_prof(p_eleve) then raise exception 'Accès refusé'; end if;
  delete from progressions where eleve_id = p_eleve;
  delete from tentatives where eleve_id = p_eleve;
  delete from copies where eleve_id = p_eleve;
  perform set_config('app.fonction_sure', 'oui', true);
  update profiles set classe_id = null where id = p_eleve;
  perform set_config('app.fonction_sure', 'non', true);
end;
$$;

create or replace function public.purger_classe(p_classe uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.classe_du_prof(p_classe) then raise exception 'Accès refusé'; end if;
  delete from progressions where eleve_id in (select id from profiles where classe_id = p_classe);
  delete from tentatives where eleve_id in (select id from profiles where classe_id = p_classe);
  delete from copies where eleve_id in (select id from profiles where classe_id = p_classe);
  perform set_config('app.fonction_sure', 'oui', true);
  update profiles set classe_id = null where classe_id = p_classe;
  perform set_config('app.fonction_sure', 'non', true);
  update classes set archivee = true where id = p_classe;
end;
$$;

create or replace function public.noter_copie(p_devoir uuid, p_eleve uuid, p_note numeric, p_appreciation text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.devoir_du_prof(p_devoir) or not public.eleve_du_prof(p_eleve) then raise exception 'Accès refusé'; end if;
  if p_note is not null and (p_note < 0 or p_note > 20) then raise exception 'Note hors de 0 à 20'; end if;
  perform set_config('app.fonction_sure', 'oui', true);
  insert into copies (devoir_id, eleve_id, note_finale, appreciation) values (p_devoir, p_eleve, p_note, coalesce(p_appreciation, ''))
  on conflict (devoir_id, eleve_id) do update set note_finale = excluded.note_finale, appreciation = excluded.appreciation;
  perform set_config('app.fonction_sure', 'non', true);
end;
$$;

-- ---------- Row Level Security ----------
alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.activations enable row level security;
alter table public.progressions enable row level security;
alter table public.tentatives enable row level security;
alter table public.devoirs enable row level security;
alter table public.devoirs_classes enable row level security;
alter table public.copies enable row level security;
alter table public.sequences enable row level security;

-- catalogue : lecture seule pour tous les comptes ; modifiable seulement depuis l'éditeur SQL (service)
drop policy if exists sequences_lire on public.sequences;
create policy sequences_lire on public.sequences for select to authenticated using (true);

drop policy if exists profil_lire on public.profiles;
create policy profil_lire on public.profiles for select to authenticated
  using (id = auth.uid() or public.eleve_du_prof(id));
drop policy if exists profil_modifier on public.profiles;
create policy profil_modifier on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists classe_lire on public.classes;
create policy classe_lire on public.classes for select to authenticated
  using (enseignant_id = auth.uid() or id = public.ma_classe());
drop policy if exists classe_creer on public.classes;
create policy classe_creer on public.classes for insert to authenticated with check (public.est_prof());
drop policy if exists classe_modifier on public.classes;
create policy classe_modifier on public.classes for update to authenticated
  using (public.classe_du_prof(id)) with check (public.classe_du_prof(id));
drop policy if exists classe_supprimer on public.classes;
create policy classe_supprimer on public.classes for delete to authenticated using (public.classe_du_prof(id));

drop policy if exists activation_lire on public.activations;
create policy activation_lire on public.activations for select to authenticated
  using (public.classe_du_prof(classe_id) or classe_id = public.ma_classe());
drop policy if exists activation_ecrire on public.activations;
create policy activation_ecrire on public.activations for all to authenticated
  using (public.classe_du_prof(classe_id)) with check (public.classe_du_prof(classe_id));

drop policy if exists progression_lire on public.progressions;
create policy progression_lire on public.progressions for select to authenticated
  using (eleve_id = auth.uid() or public.eleve_du_prof(eleve_id));
drop policy if exists progression_creer on public.progressions;
create policy progression_creer on public.progressions for insert to authenticated
  with check (eleve_id = auth.uid() and public.cle_ouverte(public.ma_classe(), public.activation_de(cle)));
drop policy if exists progression_modifier on public.progressions;
create policy progression_modifier on public.progressions for update to authenticated
  using (eleve_id = auth.uid()) with check (eleve_id = auth.uid() and public.cle_ouverte(public.ma_classe(), public.activation_de(cle)));

drop policy if exists tentative_lire on public.tentatives;
create policy tentative_lire on public.tentatives for select to authenticated
  using (eleve_id = auth.uid() or public.eleve_du_prof(eleve_id));
drop policy if exists tentative_creer on public.tentatives;
create policy tentative_creer on public.tentatives for insert to authenticated
  with check (eleve_id = auth.uid() and public.ma_classe() is not null and (
    (origine = 'dm' and activation is null) or public.cle_ouverte(public.ma_classe(), activation)));

drop policy if exists devoir_prof on public.devoirs;
create policy devoir_prof on public.devoirs for all to authenticated
  using (enseignant_id = auth.uid() and public.est_prof()) with check (enseignant_id = auth.uid() and public.est_prof());
drop policy if exists devoir_eleve on public.devoirs;
create policy devoir_eleve on public.devoirs for select to authenticated
  using (ouverture <= now() and exists (select 1 from devoirs_classes dc where dc.devoir_id = devoirs.id and dc.classe_id = public.ma_classe()));

drop policy if exists dc_prof on public.devoirs_classes;
create policy dc_prof on public.devoirs_classes for all to authenticated
  using (public.devoir_du_prof(devoir_id)) with check (public.devoir_du_prof(devoir_id) and public.classe_du_prof(classe_id));
drop policy if exists dc_eleve on public.devoirs_classes;
create policy dc_eleve on public.devoirs_classes for select to authenticated using (classe_id = public.ma_classe());

drop policy if exists copie_lire on public.copies;
create policy copie_lire on public.copies for select to authenticated
  using (eleve_id = auth.uid() or public.devoir_du_prof(devoir_id));
drop policy if exists copie_creer on public.copies;
create policy copie_creer on public.copies for insert to authenticated
  with check (eleve_id = auth.uid() and exists (
    select 1 from devoirs d join devoirs_classes dc on dc.devoir_id = d.id
    where d.id = devoir_id and dc.classe_id = public.ma_classe() and d.ouverture <= now()));
drop policy if exists copie_modifier on public.copies;
create policy copie_modifier on public.copies for update to authenticated
  using (eleve_id = auth.uid() and statut = 'en-cours') with check (eleve_id = auth.uid());

-- droits des rôles de l'API (anon ne lit rien ; authenticated passe par la RLS)
revoke all on all tables in schema public from anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
revoke execute on all functions in schema public from public, anon;
grant execute on function public.code_classe_valide(text) to anon, authenticated;
grant execute on function public.regenerer_code(uuid), public.retirer_eleve(uuid), public.purger_classe(uuid),
  public.noter_copie(uuid, uuid, numeric, text), public.est_prof(), public.ma_classe(), public.classe_du_prof(uuid),
  public.eleve_du_prof(uuid), public.devoir_du_prof(uuid), public.cle_ouverte(uuid, text), public.activation_de(text),
  public.nouveau_code(), public.activations_defaut(text) to authenticated;
