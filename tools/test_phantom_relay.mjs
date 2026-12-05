// The Phantom relay migration on a real Postgres in memory (PGlite), no network. PGlite isn't a dependency of this game:
//   node tools/test_phantom_relay.mjs                                   if @electric-sql/pglite can be resolved
//   PGLITE=/path/to/node_modules/@electric-sql/pglite/dist/index.js node tools/test_phantom_relay.mjs
// Ported from PokeJam's supabase/tests/phantom-relay.test.ts.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

let PGlite;
try {
  ({ PGlite } = await import(process.env.PGLITE ? pathToFileURL(process.env.PGLITE).href : '@electric-sql/pglite'));
} catch {
  console.log('skip  PGlite not found (set PGLITE, see the top of this file)');
  process.exit(0);
}

const SQL = readFileSync(new URL('../supabase/migrations/20261204_bvs_phantom_relay.sql', import.meta.url), 'utf8');
const ID = 'A'.repeat(43);
const box = { k: 'J'.repeat(44), n: 'K'.repeat(33), d: 'M'.repeat(200) };

async function relay() {
  const db = new PGlite();
  await db.exec('create role anon; create role authenticated;');
  await db.exec(SQL);
  await db.exec(SQL); // safe to run again
  const as = (role, headers) => (q, args = []) => db.transaction(async (tx) => {
    await tx.exec(`set local role ${role}`);
    if (headers) await tx.query(`select set_config('request.headers', $1, true)`, [JSON.stringify(headers)]);
    return (await tx.query(q, args)).rows;
  });
  const anon = as('anon');
  const put = async (id, payload, run = anon) => (await run('select public.bvs_relay_put($1, $2::jsonb) as r', [id, JSON.stringify(payload)]))[0].r;
  const take = async (id) => (await anon('select public.bvs_relay_take($1) as r', [id]))[0].r;
  const sql = async (q) => (await db.query(q)).rows;
  const count = async () => Number((await sql('select count(*) c from public.bvs_phantom_relay'))[0].c);
  return { db, as, anon, put, take, sql, count };
}

const tests = {
  async 'works without a session, once'() {
    const r = await relay();
    assert.equal(await r.take(ID), null);
    assert.equal(await r.put(ID, box), true);
    assert.deepEqual(await r.take(ID), box);
    assert.equal(await r.take(ID), null);
    assert.equal(await r.count(), 0);
  },
  async 'first writer wins'() {
    const r = await relay();
    assert.equal(await r.put(ID, box), true);
    assert.equal(await r.put(ID, { e: '4001' }), false);
    assert.deepEqual(await r.take(ID), box);
  },
  async 'takes an error code alone, or a box without the Phantom key'() {
    const r = await relay();
    assert.equal(await r.put('B'.repeat(43), { e: '4001' }), true);
    assert.equal(await r.put('C'.repeat(43), { n: 'a', d: 'b' }), true);
  },
  async 'refuses anything that is not ciphertext or a code, including a token in the clear'() {
    const r = await relay();
    for (const bad of [
      { n: 'a', d: 'b', session: 'x' }, { signature: 'x' }, { rt: 'refresh', k: 'J', n: 'a', d: 'b' }, { refresh_token: 'x' }, { n: 'a' }, { d: 'b' }, {}, [], 'text',
      { n: 'not base58 !', d: 'b' }, { n: 'a', d: { nested: 1 } }, { e: 'free text' }, { e: '4001', n: 'a', d: 'b' }, { n: 'a', d: 'b', k: 'O0Il' },
    ]) assert.equal(await r.put(ID, bad), false, JSON.stringify(bad));
    assert.equal(await r.count(), 0);
  },
  async 'refuses bad ids and oversized answers'() {
    const r = await relay();
    for (const id of ['', 'short', 'A'.repeat(45), 'O'.repeat(43), `${'A'.repeat(42)}'`]) assert.equal(await r.put(id, box), false);
    assert.equal(await r.put(ID, { n: 'a', d: 'b'.repeat(5000) }), false);
  },
  async 'lasts about five minutes; expired is not returned and is purged'() {
    const r = await relay();
    await r.put(ID, box);
    const left = Number((await r.sql('select extract(epoch from expires_at - now()) s from public.bvs_phantom_relay'))[0].s);
    assert.ok(left > 290 && left <= 300);
    await r.sql(`update public.bvs_phantom_relay set expires_at = now() - interval '1 second'`);
    assert.equal(await r.take(ID), null);
    assert.equal(await r.count(), 0);
  },
  async 'no direct access for a guest or a signed-in player'() {
    const r = await relay();
    await r.put(ID, box);
    for (const run of [r.anon, r.as('authenticated')]) {
      for (const q of ['select * from public.bvs_phantom_relay', `insert into public.bvs_phantom_relay(id, payload, expires_at) values ('x', '{}', now())`, 'delete from public.bvs_phantom_relay']) {
        await assert.rejects(run(q), /permission denied/);
      }
    }
  },
  async 'caps one client, without storing its IP'() {
    const r = await relay();
    const from = (ip) => r.as('anon', { 'x-forwarded-for': `${ip}, 10.0.0.1` });
    const id = (i) => `${'D'.repeat(42)}${'123456789ABCDEFGHJKLMNPQRSTUVWXYZ'[i]}`;
    for (let i = 0; i < 20; i++) assert.equal(await r.put(id(i), box, from('1.2.3.4')), true);
    assert.equal(await r.put(id(20), box, from('1.2.3.4')), false);
    assert.equal(await r.put(id(21), box, from('5.6.7.8')), true);
    assert.ok(!JSON.stringify(await r.sql('select * from public.bvs_phantom_relay')).includes('1.2.3.4'));
  },
  async 'caps the table overall'() {
    const r = await relay();
    await r.sql(`insert into public.bvs_phantom_relay(id, payload, expires_at) select 'x' || g, '{}', now() + interval '1 minute' from generate_series(1, 5000) g`);
    assert.equal(await r.put(ID, box), false);
  },
};
for (const [name, fn] of Object.entries(tests)) { await fn(); console.log(`ok  ${name}`); }
