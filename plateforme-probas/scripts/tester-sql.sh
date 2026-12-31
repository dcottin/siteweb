#!/usr/bin/env bash
# Teste supabase/schema.sql, supabase/seed.sql et les règles RLS sur un PostgreSQL local jetable.
set -euo pipefail
cd "$(dirname "$0")/.."
BIN=$(ls -d /usr/lib/postgresql/*/bin 2>/dev/null | sort -V | tail -1)
[ -x "$BIN/initdb" ] || { echo "PostgreSQL introuvable : test SQL ignoré"; exit 0; }
D=$(mktemp -d)
RUN=""
if [ "$(id -u)" = 0 ]; then id postgres >/dev/null 2>&1 || { echo "utilisateur postgres absent : test SQL ignoré"; exit 0; }; chown postgres "$D"; RUN="runuser -u postgres --"; fi
trap '$RUN "$BIN/pg_ctl" -D "$D/data" stop -m immediate >/dev/null 2>&1 || true; rm -rf "$D"' EXIT
$RUN "$BIN/initdb" -D "$D/data" -U postgres -A trust >/dev/null
$RUN "$BIN/pg_ctl" -D "$D/data" -o "-k $D -p 54329 -c listen_addresses=''" -l "$D/log" start -w >/dev/null
P="psql -q -h $D -p 54329 -U postgres -v ON_ERROR_STOP=1"
$P -c "create database t" >/dev/null
$P -d t -f supabase/tests/simulation-supabase.sql >/dev/null
$P -d t -f supabase/schema.sql >/dev/null
$P -d t -f supabase/schema.sql >/dev/null   # le schéma peut être rejoué
$P -d t -f supabase/tests/rls.test.sql
$P -d t -c "insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000cc', 'moi@exemple.fr')" >/dev/null
sed "s/prenom.nom@exemple.fr/moi@exemple.fr/" supabase/seed.sql | $P -d t >/dev/null
$P -d t -tAc "select 'seed : ' || count(*) || ' classes, rôle ' || (select role from profiles where email = 'moi@exemple.fr') from classes where enseignant_id = '00000000-0000-0000-0000-0000000000cc'"
