// Name-rule checks (and two small ones for the Phantom code). Run: node tools/test_username.mjs
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
import { checkUsername, serverNameError } from '../src/profile/username.js';
import { boxPublicKey, boxBefore, boxSeal, boxOpen } from '../src/profile/nacl.js';
import { buildSiwsMessage, verifySignature } from '../src/profile/phantom.js';
import { base58Encode } from '../src/profile/base58.js';
import { SQL, seedBlock } from './gen_name_filter_sql.mjs';

const expect = {
  null: ['Alice', 'coin_king', 'Moon99', 'abc', 'A'.repeat(8) + 'bcdefgh', 'Classic', 'Assassin', 'Titan_X', 'Scunthorpe', 'Modern_Max', 'HodlerJoe', 'SatoshiFan', 'Bitcoiner'],
  length: ['', 'ab', 'a'.repeat(17)],
  charset: ['has space', 'dash-name', 'ünï', '12345', '___', 'a.b.c', '<b>x</b>'],
  reserved: ['admin', 'ADMIN', 'adm1n', 'bitcoin', 'B1tc0in', 'satoshi', 'SATOSHI', 'S4t0shi', 'Satoshi_99', 'hodl', 'HODL', 'h0dl', 'laser_eyes', 'LaserEyes', 'L4ser_Ey3s', 'singularity', 'host', 'H0ST', 'player', 'guest', 'phantom', 'aadmiin'],
  impersonation: ['bvs_admin', 'TheModerator', 'official_bob', 'st4ff_mike', 'KungFuDoom_X', 'playbvs_team', 'mod_anna'],
  profanity: ['fuck', 'FuUuCk', 'sh1thead', 'f_u_c_k', 'b1tch_boy', 'big_ass', 'n1gga'],
};
let n = 0;
for (const [want, names] of Object.entries(expect)) {
  for (const name of names) { assert.equal(checkUsername(name), want === 'null' ? null : want, JSON.stringify(name)); n++; }
}
assert.equal(serverNameError('username:taken'), 'That name is taken. Pick another.');
assert.equal(serverNameError('username:cooldown:12'), 'You can change your name again in 12 days.');
assert.equal(serverNameError('network down'), null);
console.log(`ok  ${n} sample names`);

assert.ok(readFileSync(SQL, 'utf8').includes(seedBlock()), 'SQL word lists are stale: node tools/gen_name_filter_sql.mjs');
console.log('ok  SQL word lists match nameFilterData.json');

// the ported NaCl box against Node's own x25519, both directions
const pair = () => {
  const k = crypto.generateKeyPairSync('x25519');
  const raw = (key, type) => new Uint8Array(key.export({ format: 'der', type }).subarray(-32));
  return { secret: raw(k.privateKey, 'pkcs8'), pub: raw(k.publicKey, 'spki') };
};
for (let i = 0; i < 5; i++) {
  const a = pair(), b = pair();
  assert.deepEqual(boxPublicKey(a.secret), a.pub);
  const ab = boxBefore(b.pub, a.secret), ba = boxBefore(a.pub, b.secret);
  assert.deepEqual(ab, ba);
  const msg = new Uint8Array(crypto.randomBytes(1 + i * 90)), nonce = new Uint8Array(crypto.randomBytes(24));
  const box = boxSeal(msg, nonce, ab);
  assert.deepEqual(new Uint8Array(boxOpen(box, nonce, ba)), msg);
  box[box.length - 1] ^= 1;
  assert.equal(boxOpen(box, nonce, ba), null);
}
// NaCl's published crypto_box vector (first bytes), which pins xsalsa20-poly1305 itself
const hex = (s) => new Uint8Array(Buffer.from(s, 'hex'));
const shared = boxBefore(hex('de9edb7d7b7dc1b4d35b61c2ece435373f8343c85b78674dadfc7e146f882b4f'), hex('77076d0a7318a57d3c16c17251b26645df4c2f87ebc0992ab177fba51db92c2a'));
assert.equal(Buffer.from(shared).toString('hex'), '1b27556473e985d462cd51197a9a46c76009549eac6474f206c4ee0844f68389');
const sealed = boxSeal(hex('be075fc53c81f2d5cf141316'), hex('69696ee955b62b73cd62bda875fc73d68219e0036b7a0b37'), shared);
assert.equal(sealed.length, 28);
assert.equal(Buffer.from(sealed.subarray(16)).toString('hex'), '8e993b9f48681273c29650ba');
console.log('ok  x25519 + xsalsa20-poly1305');

const ed = crypto.generateKeyPairSync('ed25519');
const address = base58Encode(new Uint8Array(ed.publicKey.export({ format: 'der', type: 'spki' }).subarray(-32)));
const message = buildSiwsMessage({ host: 'playbvs.xyz', uri: 'https://playbvs.xyz', address, nonce: 'abc12345', issuedAt: 0, expiresAt: 600000 });
assert.match(message, /^playbvs\.xyz wants you to sign in with your Solana account:\n/);
assert.match(message, /\nChain ID: solana:mainnet\n/);
const sig = new Uint8Array(crypto.sign(null, Buffer.from(message), ed.privateKey));
assert.equal(await verifySignature(address, message, sig), true);
assert.equal(await verifySignature(address, `${message}x`, sig), false);
console.log('ok  sign-in message and ed25519 check');
