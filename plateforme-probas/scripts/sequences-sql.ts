/** Écrit le catalogue des séquences dans supabase/schema.sql et supabase/seed.sql (entre les repères « sequences »). */
import fs from 'node:fs';
import { TOUT } from '../src/content/index';

export const blocSql = (): string =>
  `-- <sequences>\ninsert into public.sequences (id, cle, niveau, parties) values\n${TOUT.map((s) => `  ('${s.id}', '${s.cle}', '${s.niveau}', ${s.parties.length})`).join(',\n')}\non conflict (id) do update set cle = excluded.cle, niveau = excluded.niveau, parties = excluded.parties;\n-- </sequences>`;

for (const f of ['supabase/schema.sql', 'supabase/seed.sql']) fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/-- <sequences>[^]*?-- <\/sequences>/, () => blocSql()));
