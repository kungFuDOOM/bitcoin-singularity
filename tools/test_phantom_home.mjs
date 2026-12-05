// The Phantom phone sign-in rules, with no network and no browser: links, encryption, the sealed hand-over, callbacks,
// expiry, and a whole home-screen trip against a fake Phantom, relay and auth server. Run: node tools/test_phantom_home.mjs
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
import { base58Decode, base58Encode, randomBytes } from '../src/profile/base58.js';
import { boxBefore, boxOpen, boxPublicKey, boxSeal } from '../src/profile/nacl.js';
import { FLOW_TTL_MS, SIGN_IN_STATEMENT, isStandalone } from '../src/profile/phantom.js';
import { advance, beginConnect, loadPending, parseCallback, relayPut, relayTake, routeCallback, savePending, signLink, PENDING_KEY } from '../src/profile/phantomLink.js';
import {
  HANDOFF_KEY, LANDING_KEY, beginHandoff, finishInSafari, handoffCode, landingStore, landingTrip, loadHandoff, openRefreshToken, reportFailure, restoreInApp, sealRefreshToken,
} from '../src/profile/phantomHandoff.js';
import { classifyAuthError, formatDiag, keyFromRelay, relayCodeOf } from '../src/profile/phantomDiag.js';
import { APP_URL_PARAMS } from '../src/profile/phantomReturn.js';
import { isStale, reloadIfStale } from '../src/profile/staleBuild.js';

const loc = { origin: 'https://playbvs.xyz', pathname: '/' };
const where = (now) => ({ host: 'playbvs.xyz', uri: 'https://playbvs.xyz', now });
const NOW = Date.parse('2026-12-04T12:00:00Z');
const store = () => { const m = new Map(); return { m, getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) }; };
const fakeRelay = () => {
  const rows = new Map(), puts = [];
  return {
    rows, puts,
    async rpc(fn, a) {
      if (fn === 'bvs_relay_put') { puts.push(a.p_payload); if (rows.has(a.p_id)) return { data: false, error: null }; rows.set(a.p_id, a.p_payload); return { data: true, error: null }; }
      assert.equal(fn, 'bvs_relay_take');
      const r = rows.get(a.p_id) ?? null; rows.delete(a.p_id); return { data: r, error: null };
    },
  };
};
/** What Phantom would send back for a link, as a query string on its redirect_link. */
function phantom(link, wallet) {
  const url = new URL(link), q = url.searchParams, back = new URL(q.get('redirect_link'));
  const secret = wallet.box, dapp = base58Decode(q.get('dapp_encryption_public_key'));
  const shared = boxBefore(dapp, secret), nonce = randomBytes(24);
  let body, message;
  if (url.pathname.endsWith('/connect')) body = { public_key: wallet.address, session: 'sess' };
  else {
    const plain = JSON.parse(new TextDecoder().decode(boxOpen(base58Decode(q.get('payload')), base58Decode(q.get('nonce')), shared)));
    assert.equal(plain.session, 'sess');
    message = new TextDecoder().decode(base58Decode(plain.message));
    body = { signature: base58Encode(new Uint8Array(crypto.sign(null, Buffer.from(message), wallet.key))) };
  }
  if (url.pathname.endsWith('/connect')) back.searchParams.set('phantom_encryption_public_key', base58Encode(boxPublicKey(secret)));
  back.searchParams.set('nonce', base58Encode(nonce));
  back.searchParams.set('data', base58Encode(boxSeal(new TextEncoder().encode(JSON.stringify(body)), nonce, shared)));
  return { search: back.search, message };
}
const ed = crypto.generateKeyPairSync('ed25519');
const wallet = { key: ed.privateKey, box: randomBytes(32), address: base58Encode(new Uint8Array(ed.publicKey.export({ format: 'der', type: 'spki' }).subarray(-32))) };

const tests = {
  'standalone detection (not fullscreen)'() {
    const w = (standalone, mode) => ({ navigator: { standalone }, matchMedia: (q) => ({ matches: q === `(display-mode: ${mode})` }) });
    assert.equal(isStandalone(w(true)), true);
    assert.equal(isStandalone(w(false, 'standalone')), true);
    assert.equal(isStandalone(w(false, 'fullscreen')), false);
  },

  'home-screen connect link'() {
    const s = store(), url = new URL(beginHandoff(s, { loc, now: NOW })), q = url.searchParams;
    assert.equal(url.origin + url.pathname, 'https://phantom.com/ul/v1/connect');
    assert.equal(q.get('app_url'), 'https://playbvs.xyz');
    assert.equal(q.get('cluster'), 'mainnet-beta');
    const back = new URL(q.get('redirect_link'));
    assert.equal(back.origin + back.pathname, 'https://playbvs.xyz/');
    assert.deepEqual([...back.searchParams.keys()], ['bvs_phantom', 'bvs_h', 'bvs_hk', 'bvs_ds']);
    const rec = JSON.parse(s.getItem(HANDOFF_KEY));
    assert.deepEqual(Object.keys(rec).sort(), ['expiresAt', 'id', 'returnTo', 'secret', 'v']);
    assert.equal(rec.id, back.searchParams.get('bvs_h'));
    assert.equal(rec.expiresAt, NOW + FLOW_TTL_MS);
    // the app keeps only the handoff secret; the link carries its public half and the separate dapp secret
    assert.equal(base58Encode(boxPublicKey(base58Decode(rec.secret))), back.searchParams.get('bvs_hk'));
    assert.equal(base58Encode(boxPublicKey(base58Decode(back.searchParams.get('bvs_ds')))), q.get('dapp_encryption_public_key'));
    assert.notEqual(rec.secret, back.searchParams.get('bvs_ds'));
    assert.ok(!url.href.includes(rec.secret));
    assert.match(handoffCode(rec.id), /^[1-9A-Z]{4}$/);
    const again = new URL(beginHandoff(s, { loc, now: NOW })).searchParams;
    assert.notEqual(again.get('dapp_encryption_public_key'), q.get('dapp_encryption_public_key'));
  },

  'in-browser connect link'() {
    const s = store(), q = new URL(beginConnect(s, { loc, now: NOW })).searchParams;
    const back = new URL(q.get('redirect_link'));
    assert.deepEqual([...back.searchParams.keys()], ['bvs_phantom']);
    assert.equal(back.searchParams.get('bvs_phantom'), JSON.parse(s.getItem(PENDING_KEY)).id);
  },

  'the address-bar script strips every parameter'() {
    const js = readFileSync(new URL('../public/phantom-return.js', import.meta.url), 'utf8');
    for (const p of [...Object.values(APP_URL_PARAMS), 'phantom_encryption_public_key', 'nonce', 'data', 'errorCode', 'errorMessage']) assert.ok(js.includes(`'${p}'`), p);
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
    assert.equal(/<script[^>]*>/.exec(html)[0], '<script src="./phantom-return.js">');
    const location = { search: '?x=1&bvs_phantom=a&bvs_ds=b?nonce=c&errorMessage=d', pathname: '/', hash: '' }, window = {};
    let url;
    new Function('window', 'location', 'history', js)(window, location, { replaceState: (_s, _t, u) => { url = u; } });
    assert.equal(url, '/?x=1');
    assert.equal(window.__phantomCb, location.search);
  },

  'NaCl box round trip'() {
    const a = randomBytes(32), b = randomBytes(32), nonce = randomBytes(24), msg = new TextEncoder().encode('hello');
    const box = boxSeal(msg, nonce, boxBefore(boxPublicKey(b), a));
    assert.deepEqual(new Uint8Array(boxOpen(box, nonce, boxBefore(boxPublicKey(a), b))), msg);
    assert.equal(boxOpen(box, nonce, boxBefore(boxPublicKey(a), randomBytes(32))), null);
  },

  'hand-over seals only {rt}'() {
    const secret = randomBytes(32), pub = base58Encode(boxPublicKey(secret));
    const r = sealRefreshToken('tok-123', pub);
    assert.deepEqual(Object.keys(r), ['k', 'n', 'd']);
    assert.notEqual(sealRefreshToken('tok-123', pub).k, r.k); // one-use key
    assert.equal(openRefreshToken(r, { secret: base58Encode(secret) }), 'tok-123');
    const plain = boxOpen(base58Decode(r.d), base58Decode(r.n), boxBefore(base58Decode(r.k), secret));
    assert.deepEqual(JSON.parse(new TextDecoder().decode(plain)), { rt: 'tok-123' });
    for (const bad of [{ ...r, d: r.n }, { n: r.n, d: r.d }, {}]) assert.throws(() => openRefreshToken(bad, { secret: base58Encode(secret) }), { diag: 'HB-READ' });
    assert.throws(() => openRefreshToken(r, { secret: base58Encode(randomBytes(32)) }), { diag: 'HB-READ' });
  },

  'callback parsing'() {
    const id = 'A'.repeat(43), h = `&bvs_h=${id}&bvs_hk=${id}&bvs_ds=${id}`;
    assert.deepEqual(parseCallback(`?bvs_phantom=${id}&errorCode=4001&errorMessage=User%20rejected`), { id, response: { e: '4001' } });
    assert.deepEqual(parseCallback(`?bvs_phantom=${id}${h}?errorCode=-32603`), { id, response: { e: '-32603' }, handoff: { id, pub: id, secret: id } });
    assert.deepEqual(parseCallback(`?bvs_phantom=${id}&nonce=ab&data=cd`), { id, response: { n: 'ab', d: 'cd' } });
    for (const bad of ['', '?x=1', '?bvs_phantom=x', `?bvs_phantom=x${h}&errorCode=4001`, `?bvs_phantom=${id}&bvs_h=${id}&errorCode=4001`,
      `?bvs_phantom=${id}&errorCode=oops`, `?bvs_phantom=${id}&nonce=0O&data=cd`, `?bvs_phantom=${id}`]) assert.equal(parseCallback(bad), null, bad);
    assert.equal(routeCallback({ id }, { id, opened: true }), 'direct');
    assert.equal(routeCallback({ id }, { id, opened: false }), 'relay');
    assert.equal(routeCallback({ id }, null), 'relay');
  },

  'expiry'() {
    const s = store();
    beginHandoff(s, { loc, now: NOW });
    assert.ok(loadHandoff(s, NOW + FLOW_TTL_MS - 1).handoff);
    assert.deepEqual(loadHandoff(s, NOW + FLOW_TTL_MS), { handoff: null, expired: true });
    assert.equal(s.m.size, 0);
    beginConnect(s, { loc, now: NOW });
    const { pending } = loadPending(s, NOW);
    assert.deepEqual(loadPending(s, NOW + FLOW_TTL_MS), { pending: null, expired: true });
    assert.throws(() => advance(s, pending, { e: '4001' }, where(NOW + FLOW_TTL_MS)), { diag: 'EXP' });
    s.setItem(PENDING_KEY, '{"step":"sign"}');
    assert.deepEqual(loadPending(s, NOW), { pending: null, expired: false });
    assert.equal(s.m.size, 0);
  },

  'in-browser trip'() {
    const s = store();
    const one = phantom(beginConnect(s, { loc, now: NOW }), wallet);
    const cb = parseCallback(one.search);
    const next = advance(s, loadPending(s, NOW).pending, cb.response, where(NOW));
    assert.equal(next.kind, 'need-sign');
    savePending(s, { ...next.pending, opened: true });
    const two = phantom(signLink(next.pending, loc), wallet);
    const done = advance(s, loadPending(s, NOW).pending, parseCallback(two.search).response, where(NOW));
    assert.equal(done.kind, 'signed');
    assert.equal(s.m.size, 0);
  },

  async 'whole home-screen trip'() {
    const app = store(), safari = store(), relay = fakeRelay();
    const link = beginHandoff(app, { loc, now: NOW });
    const rec = loadHandoff(app, NOW).handoff;
    const never = { refreshSession: () => assert.fail('too early') };
    assert.deepEqual(await restoreInApp(app, relay, never, NOW), { kind: 'waiting' });
    // Safari, first landing
    const landing = landingStore(safari);
    const cb1 = parseCallback(phantom(link, wallet).search);
    const first = advance(landing, landingTrip(cb1, loadPending(landing, NOW).pending, NOW), cb1.response, where(NOW));
    assert.equal(first.kind, 'need-sign');
    assert.ok(safari.getItem(LANDING_KEY));
    assert.equal(safari.getItem(PENDING_KEY), null);
    savePending(landing, { ...first.pending, opened: true });
    // second trip: the redirect repeats the handoff
    const two = phantom(signLink(first.pending, loc), wallet);
    const cb2 = parseCallback(two.search);
    assert.deepEqual(cb2.handoff, cb1.handoff);
    const lines = two.message.split('\n');
    assert.equal(lines[0], 'playbvs.xyz wants you to sign in with your Solana account:');
    assert.equal(lines[1], wallet.address);
    assert.equal(lines[3], SIGN_IN_STATEMENT);
    assert.deepEqual(lines.slice(5).map((l) => l.split(': ')[0]), ['Version', 'URI', 'Issued At', 'Expiration Time', 'Chain ID', 'Nonce']);
    assert.ok(lines.includes('URI: https://playbvs.xyz') && lines.includes('Chain ID: solana:mainnet'));
    const done = advance(landing, landingTrip(cb2, loadPending(landing, NOW).pending, NOW), cb2.response, where(NOW));
    assert.equal(done.kind, 'signed');
    assert.equal(safari.m.size, 0);
    const safariAuth = {
      async signInWithWeb3(c) {
        assert.ok(crypto.verify(null, Buffer.from(c.message), ed.publicKey, c.signature));
        return { data: { session: { refresh_token: 'rt-secret' } }, error: null };
      },
      signOut: () => assert.fail('Safari must never sign out'),
    };
    await finishInSafari(safariAuth, relay, { message: done.message, signature: done.signature, handoff: cb2.handoff });
    assert.deepEqual([...relay.rows.keys()], [rec.id]);
    assert.ok(!JSON.stringify(relay.puts).includes('rt-secret'));
    // the app collects it once, however many events fire together
    let spent = 0;
    const appAuth = { async refreshSession({ refresh_token }) { assert.equal(refresh_token, 'rt-secret'); spent++; return { data: { session: { user: {} } }, error: null }; } };
    const [a, b] = await Promise.all([restoreInApp(app, relay, appAuth, NOW), restoreInApp(app, relay, appAuth, NOW)]);
    assert.equal(a.kind, 'done');
    assert.equal(a, b);
    assert.equal(spent, 1);
    assert.equal(app.m.size, 0);
    assert.equal(relay.rows.size, 0);
    assert.deepEqual(await restoreInApp(app, relay, appAuth, NOW), { kind: 'none' });
  },

  async 'cancel and failures reach the waiting app, and wipe it'() {
    for (const [why, key] of [[true, 'CXL'], [{ status: 400, message: 'siws: Chain ID is not valid' }, 'W3-400-CHAIN']]) {
      const app = store(), relay = fakeRelay();
      const link = beginHandoff(app, { loc, now: NOW });
      const h = { id: loadHandoff(app, NOW).handoff.id };
      assert.ok(link);
      let error = why;
      if (why !== true) error = await finishInSafari({ signInWithWeb3: async () => ({ data: null, error: why }) }, relay, { message: 'm', signature: new Uint8Array(64), handoff: h }).catch((e) => e);
      await reportFailure(relay, h, error);
      await assert.rejects(restoreInApp(app, relay, {}, NOW), { diag: key });
      assert.equal(app.m.size, 0);
    }
    // Safari's own error callback
    const safari = store(), id = 'A'.repeat(43);
    const cb = parseCallback(`?bvs_phantom=${id}&bvs_h=${id}&bvs_hk=${id}&bvs_ds=${id}&errorCode=4001`);
    assert.throws(() => advance(landingStore(safari), landingTrip(cb, null, NOW), cb.response, where(NOW)), { diag: 'CXL', cancelled: true });
    // the app can't use the token
    const app = store(), relay = fakeRelay();
    const q = new URL(new URL(beginHandoff(app, { loc, now: NOW })).searchParams.get('redirect_link')).searchParams;
    await relayPut(relay, { id: q.get('bvs_h'), response: sealRefreshToken('dead', q.get('bvs_hk')) });
    await assert.rejects(restoreInApp(app, relay, { refreshSession: async () => ({ data: null, error: { status: 400, code: 'refresh_token_not_found' } }) }, NOW), { diag: 'RF-400-OTHER' });
    assert.equal(await relayTake(relay, q.get('bvs_h')), null);
  },

  'diagnostic codes'() {
    assert.equal(keyFromRelay(relayCodeOf('W3-400-CHAIN')), 'W3-400-CHAIN');
    assert.equal(keyFromRelay('4001'), 'CXL');
    assert.equal(keyFromRelay('999999'), 'PH-UNK');
    assert.deepEqual(classifyAuthError({ status: 429 }), { status: 429, reason: 'RATE' });
    assert.equal(formatDiag({ key: 'RF-400-OTHER', ctx: 'app', standalone: 'nav', build: 'abc' }), 'BVS-RF-400-OTHER · app · sa:nav · babc');
    assert.equal(formatDiag({ key: 'secret stuff', ctx: 'tab', standalone: null, build: '' }), 'BVS-UNK · tab · sa:no · bdev');
  },

  async 'stale build reloads once'() {
    assert.equal(isStale('t1', 't2\n'), true);
    for (const [a, b] of [['t1', 't1'], ['dev', 't2'], ['t1', '<!doctype html>']]) assert.equal(isStale(a, b), false);
    let n = 0;
    const d = { running: 't1', fetchLive: async () => 't2', store: store(), reload: () => n++ };
    assert.equal(await reloadIfStale(d), true);
    assert.equal(await reloadIfStale(d), false);
    assert.equal(await reloadIfStale({ ...d, fetchLive: async () => { throw new Error('offline'); } }), false);
    assert.equal(n, 1);
  },
};
for (const [name, fn] of Object.entries(tests)) { await fn(); console.log(`ok  ${name}`); }
