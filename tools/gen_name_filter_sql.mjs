// Writes the word-list seed block of the bvs migration from src/profile/nameFilterData.json,
// so the browser and the optional server filter names with the same lists.
import { readFileSync, writeFileSync, realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
export const SQL = new URL('supabase/migrations/20261204_bvs_profiles.sql', root);

export function seedBlock() {
  const data = JSON.parse(readFileSync(new URL('src/profile/nameFilterData.json', root), 'utf8'));
  const kinds = { severe: 'severe', mild: 'mild', allow: 'allow', reserved: 'reserved', impersonation: 'impersonation', impersonationAllow: 'impersonation_allow' };
  const rows = Object.entries(kinds).flatMap(([key, kind]) => [...new Set(data[key])].sort().map((t) => `  ('${kind}', '${t}')`));
  return `-- BEGIN GENERATED
-- From src/profile/nameFilterData.json (obscenity 0.4.6 English dataset, MIT, derived from cuss, MIT; adapted).
-- Regenerate: node tools/gen_name_filter_sql.mjs. Mild terms are stored as written (matched with bvs_name_mild_rx);
-- every other kind is stored with repeated letters collapsed, like the names it is compared with.
delete from public.bvs_name_blocklist;
insert into public.bvs_name_blocklist(kind, term)
  select v.kind, case when v.kind = 'mild' then v.term else public.bvs_name_collapse(v.term) end
  from (values
${rows.join(',\n')}
  ) as v(kind, term)
  on conflict do nothing;
-- END GENERATED`;
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const sql = readFileSync(SQL, 'utf8');
  writeFileSync(SQL, sql.replace(/-- BEGIN GENERATED[\s\S]*-- END GENERATED/, () => seedBlock()));
  console.log('wrote the word lists into', fileURLToPath(SQL));
}
