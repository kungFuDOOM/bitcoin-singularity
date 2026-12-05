// The stats outbox against a server still capped for the five-wave game: no endless retries.
//   node tools/test_outbox.mjs
import assert from 'node:assert/strict';
import { drain, MAX_TRIES, RETRY_AFTER } from '../src/profile/drain.js';

let list = [], clock = 0, sent = [];
const outbox = { all: () => structuredClone(list), save: (l) => { list = structuredClone(l); } };
const game = (waves, kills = 10, address = 'me') => ({ address, mode: 'solo', waves, kills });
const server = (g) => {
  sent.push(g);
  if (g.waves > 6 || g.kills > 500) throw new Error('stats:invalid');
};
const run = (send = async (g) => server(g)) => { sent = []; return drain(outbox, 'me', send, () => clock); };

list = [game(10), game(3), game(8), game(2, 900), game(9, 900), game(10, 10, 'other')];
await run();
assert.deepEqual(sent.map((g) => [g.waves, g.kills]), [[10, 10], [3, 10], [2, 900], [9, 900]], 'one long game asks; hopeless ones are dropped');
assert.deepEqual(list.map((g) => [g.address, g.waves]), [['me', 8], ['me', 10], ['other', 10]]);

await run();
assert.equal(sent.length, 0, 'nothing is asked again before its day is up');

for (let day = 1; day < MAX_TRIES; day++) {
  clock += RETRY_AFTER + 1;
  await run();
  assert.equal(sent.length, 1, 'one request a day while capped');
}
assert.deepEqual(list.map((g) => g.address), ['other'], 'refused long games are dropped after the last try');

list = [game(10)];
await run(async () => { throw new Error('Failed to fetch'); });
assert.deepEqual(list, [game(10)], 'a network failure keeps the game and counts no try');
await run(async (g) => { sent.push(g); });
assert.deepEqual([sent.length, list.length], [1, 0], 'a raised cap takes it');

console.log('outbox checks passed');
