// Drives a Phantom phone sign-in on screen: the tap that leaves for Phantom, what the page does when Phantom sends the player
// back, and the wait for an answer left in the relay. A sheet over the profile screen. The rules are in phantomLink.js and
// phantomHandoff.js. Ported from PokeJam's phantomSheet.ts and phantomView.ts.
import { stepError, PhantomError, isStandalone, standaloneSignal, judgeSignature } from './phantom.js';
import { advance, beginConnect, clearPending, loadPending, parseCallback, relayPut, relayTake, routeCallback, savePending, signLink } from './phantomLink.js';
import { beginHandoff, clearHandoff, finishInSafari, handoffCode, landingStore, landingTrip, loadHandoff, reportFailure, restoreInApp } from './phantomHandoff.js';
import { formatDiag } from './phantomDiag.js';
import { runningBuild } from './staleBuild.js';
import { loadBackend } from './config.js';

const POLL_MS = 2500;
const here = () => ({ origin: location.origin, pathname: location.pathname });
const signedAt = () => ({ host: location.host, uri: location.origin, now: Date.now() });

const el = (tag, cls = '', text = '') => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};
const button = (label, action, cls = 'ghost') => {
  const b = el('button', cls, label);
  b.type = 'button';
  b.dataset.ph = action;
  return b;
};
const msg = (text, tone = '') => { const p = el('p', 'ph-msg', text); if (tone) p.dataset.tone = tone; return p; };
const codeLine = (code, tail = '') => {
  const p = el('p', 'ph-code', 'Check code ');
  p.append(el('b', '', code), tail);
  return p;
};
const cancel = () => button('CANCEL', 'cancel');
const closer = () => button('CLOSE', 'close');

const VIEWS = {
  opening: () => [msg('Opening Phantom…'), cancel()],
  approve: (s) => [el('p', 'ph-step', `Step ${s.step} of 2`), msg('Approve in Phantom, then come back.'), cancel()],
  'sign-ready': (s) => {
    const a = el('a', 'cta', 'SIGN IN PHANTOM');
    a.href = s.href;
    a.dataset.ph = 'sign';
    const row = el('div', 'ph-btns');
    row.append(a, cancel());
    return [el('p', 'ph-step', 'Step 2 of 2'), msg('Connected. Now sign in with Phantom.'), el('p', 'ph-step', 'Signing costs nothing and never moves funds.'),
      ...(s.code ? [codeLine(s.code, ' — the home-screen app shows the same one.')] : []), row];
  },
  'wait-safari': (s) => [msg('Approve in Phantom. It finishes in Safari, then come back here.'), codeLine(s.code), cancel()],
  'safari-done': (s) => [msg('Signed in — go back to Bitcoin vs The Singularity on your home screen.'), codeLine(s.code), closer()],
  working: (s) => [msg(s.text)],
  failed: (s) => {
    const p = msg(s.text, s.tone);
    p.setAttribute('role', 'alert');
    return [p, el('p', 'ph-diag', s.diag), closer()];
  },
  'go-back': (s) => [msg('Phantom answered.'), codeLine(s.code, '. It should match the page you started from.'),
    el('p', 'ph-step', 'Go back to the Bitcoin vs The Singularity tab you started from to continue.'), closer()],
};

/**
 * `host`: the profile panel the sheet covers. `show()`: open the profile, if the game isn't being played.
 * `signedIn(result)`: remember a wallet that checked out and load its account.
 */
export function createPhantomSheet({ host, show, signedIn }) {
  let sheet = null, body = null, stop = null;
  /** Set while this page is Safari finishing a home-screen app's sign-in: the trip state is then under the landing key. */
  let landing = null;
  /** Which page this is, for the diagnostic code. */
  let ctx = 'tab';
  const tripStore = () => (landing ? landingStore(localStorage) : localStorage);
  const backend = () => { if (!loadBackend) throw stepError('STATE'); return loadBackend(); };
  const report = (h, why) => { backend().then((b) => reportFailure(b.relay, h, why)).catch(() => {}); };

  function draw(kind, state = {}) {
    if (!sheet) {
      sheet = el('div', 'ph-sheet');
      sheet.dataset.phantomSheet = '';
      const panel = el('div', 'ph-panel');
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-modal', 'true');
      panel.setAttribute('aria-label', 'Sign in with Phantom');
      body = el('div', 'ph-body');
      body.setAttribute('aria-live', 'polite');
      panel.append(el('h3', '', 'PHANTOM'), body);
      sheet.append(panel);
      sheet.addEventListener('click', onClick);
      host.append(sheet);
    }
    sheet.dataset.state = kind;
    body.replaceChildren(...VIEWS[kind](state));
  }

  const unwatch = () => { stop?.(); stop = null; };
  function close() {
    unwatch();
    sheet?.remove();
    sheet = body = null;
  }

  function onClick(e) {
    e.stopPropagation();
    const a = e.target.closest('[data-ph]')?.dataset.ph;
    if (a === 'close') close();
    else if (a === 'cancel') {
      clearPending(localStorage);
      clearHandoff(localStorage);
      if (landing) { clearPending(tripStore()); report(landing, true); landing = null; }
      close();
    } else if (a === 'sign') {
      // the link's own navigation is what leaves for Phantom: leave the default action alone and redraw after it
      const { pending } = loadPending(tripStore(), Date.now());
      if (pending) savePending(tripStore(), { ...pending, opened: true });
      setTimeout(() => { if (sheet) draw('approve', { step: 2 }); }, 0);
    }
  }

  function fail(e, where = landing ? 'safari' : ctx) {
    unwatch();
    if (landing) { clearPending(tripStore()); report(landing, e); landing = null; }
    const err = e instanceof PhantomError ? e : stepError('UNK');
    show();
    draw('failed', {
      text: err.message, tone: err.cancelled ? 'warn' : 'bad',
      diag: formatDiag({ key: err.diag ?? 'UNK', ctx: where, standalone: standaloneSignal(window), build: runningBuild() }),
    });
  }

  async function succeed(result) {
    close();
    show();
    await signedIn(result);
  }

  /** Runs `tick` now, every few seconds, and whenever the page comes back; one at a time. */
  function poll(tick) {
    unwatch();
    let busy = false, live = true;
    const wake = async () => {
      if (!live || busy || document.visibilityState === 'hidden') return;
      busy = true;
      try { await tick(); } catch (e) { if (live) fail(e); } finally { busy = false; }
    };
    const timer = setInterval(wake, POLL_MS);
    const events = [[document, 'visibilitychange'], [window, 'pageshow'], [window, 'focus']];
    for (const [t, type] of events) t.addEventListener(type, wake);
    stop = () => { live = false; clearInterval(timer); for (const [t, type] of events) t.removeEventListener(type, wake); };
    void wake();
  }

  // ---------- a normal browser ----------

  async function apply(p, r) {
    try {
      const out = advance(localStorage, p, r, signedAt());
      // this stops at a button: a universal link only opens the app reliably from a tap
      if (out.kind === 'need-sign') { watch(out.pending); return; }
      unwatch();
      draw('working', { text: 'Signing in…' });
      await succeed(loadBackend ? await (await backend()).signInWithMessage(out)
        : { address: out.address, verified: await judgeSignature(out.address, out.message, out.signature) });
    } catch (e) {
      fail(e);
    }
  }

  /** Shows the step in progress and watches the relay for an answer that landed in another browser. */
  function watch(p) {
    ctx = 'tab';
    if (p.step === 'sign' && !p.opened) draw('sign-ready', { href: signLink(p, here()) });
    else draw('approve', { step: p.step === 'connect' ? 1 : 2 });
    poll(async () => {
      const { pending, expired } = loadPending(localStorage, Date.now());
      if (expired) throw stepError('EXP');
      if (!pending) { close(); show(); return; } // finished or cancelled in another tab
      if (pending.id !== p.id) { watch(pending); return; } // another tab moved it on
      if (!pending.opened || !loadBackend) return;
      const answer = await relayTake((await backend()).relay, pending.id).catch(() => null);
      // cancelled, or moved on, during the request
      const now = loadPending(localStorage, Date.now()).pending;
      if (answer && now?.id === pending.id) await apply(now, answer);
    });
  }

  // ---------- the home-screen app ----------

  /** Waiting for Safari to leave the sealed session in the relay. Survives an iOS reload: the handoff is in localStorage. */
  function watchHandoff() {
    ctx = 'app';
    const { handoff } = loadHandoff(localStorage, Date.now());
    if (!handoff) return;
    draw('wait-safari', { code: handoffCode(handoff.id) });
    poll(async () => {
      const b = await backend().catch(() => null);
      if (!b) return; // offline: try again
      const r = await restoreInApp(localStorage, b.relay, b.auth, Date.now());
      if (r.kind === 'none') { unwatch(); return; }
      if (r.kind !== 'done' || r.used) return;
      r.used = true; // watchers can share one restore: apply it once
      await succeed(await b.walletOf(r.session));
    });
  }

  // ---------- Safari, finishing for the home-screen app ----------

  async function resumeLanding(cb) {
    const h = cb.handoff;
    landing = h;
    ctx = 'safari';
    // this very page is the app that started it (a redirect that did open in the app): keep the session here
    const sameApp = loadHandoff(localStorage, Date.now()).handoff?.id === h.id;
    try {
      const store = tripStore();
      const trip = landingTrip(cb, loadPending(store, Date.now()).pending, Date.now());
      show();
      draw('working', { text: 'Checking with Phantom…' });
      const out = advance(store, trip, cb.response, signedAt());
      if (out.kind === 'need-sign') {
        draw('sign-ready', { href: signLink(out.pending, here()), code: handoffCode(h.id) });
        return;
      }
      draw('working', { text: 'Signing in…' });
      const b = await backend();
      // a handoff uses a throwaway client, so Safari stores nothing and never rotates or revokes the token
      const { data } = await finishInSafari(sameApp ? b.auth : b.ephemeralAuth(), b.relay,
        { message: out.message, signature: out.signature, handoff: h, keepSession: sameApp });
      landing = null;
      if (sameApp) {
        clearHandoff(localStorage);
        await succeed(await b.walletOf(data.session, out.address));
      } else draw('safari-done', { code: handoffCode(h.id) });
    } catch (e) {
      fail(e);
    }
  }

  // ---------- entry points ----------

  function resume(search) {
    const cb = search ? parseCallback(search) : null;
    if (cb?.handoff) { void resumeLanding(cb); return; }
    const { pending, expired } = loadPending(localStorage, Date.now());
    if (cb) {
      show();
      if (routeCallback(cb, pending) === 'direct') {
        ctx = 'tab';
        draw('working', { text: 'Checking with Phantom…' });
        void apply(pending, cb.response);
        return;
      }
      draw('working', { text: 'Passing this back…' });
      backend().then((b) => relayPut(b.relay, cb)).catch(() => false).then((ok) => {
        if (ok) draw('go-back', { code: handoffCode(cb.id) });
        else fail(stepError('HO-PASS'), 'safari');
      });
      return;
    }
    if (pending) { show(); watch(pending); return; }
    if (expired) { fail(stepError('EXP')); return; }
    // the home-screen app was reloaded while Safari was finishing the sign-in
    const h = loadHandoff(localStorage, Date.now());
    if (h.handoff) { show(); watchHandoff(); return; }
    if (h.expired) { fail(stepError('EXP'), 'app'); return; }
    // Safari, reopened between the two Phantom trips: the button is still there
    const l = loadPending(landingStore(localStorage), Date.now());
    if (l.pending?.handoff) {
      landing = l.pending.handoff;
      show();
      if (l.pending.opened) draw('approve', { step: 2 });
      else draw('sign-ready', { href: signLink(l.pending, here()), code: handoffCode(landing.id) });
    } else if (l.expired) fail(stepError('EXP'), 'safari');
    // a link that claims to be from Phantom but can't be read, with nothing under way
    else if (search) fail(stepError('STATE'), 'tab');
  }

  return {
    get isOpen() { return !!sheet; },
    get element() { return sheet; },
    close,
    /**
     * The tap on "Sign in with Phantom": points the link `a` at Phantom and lets the tap follow it. Synchronous, because
     * universal links need the tap. A home-screen app opens it as a new context so its own page stays alive, and hands the
     * rest of the sign-in to Safari. Throws when storage is blocked.
     */
    start(a) {
      const app = isStandalone(window);
      ctx = app ? 'app' : 'tab';
      landing = null;
      if (app) {
        clearPending(localStorage);
        a.href = beginHandoff(localStorage, { loc: here(), now: Date.now() });
        a.target = '_blank';
        a.rel = 'noopener';
      } else {
        clearHandoff(localStorage);
        a.href = beginConnect(localStorage, { loc: here(), now: Date.now() });
      }
      setTimeout(() => {
        draw('opening');
        const opening = sheet;
        setTimeout(() => {
          if (sheet !== opening || sheet.dataset.state !== 'opening') return;
          if (app) watchHandoff();
          else {
            const { pending } = loadPending(localStorage, Date.now());
            if (pending) watch(pending);
          }
        }, 1200);
      }, 0);
    },
    /** On load: a callback from Phantom (`search`), and/or a sign-in in progress on this device. */
    resume(search) {
      try { resume(search); } catch {
        try { clearPending(localStorage); clearHandoff(localStorage); clearPending(landingStore(localStorage)); } catch { /* storage is gone */ }
        landing = null;
        fail(stepError('STATE'));
      }
    },
    /** Signing out: forget every trip. */
    forget() {
      close();
      landing = null;
      clearPending(localStorage);
      clearHandoff(localStorage);
      clearPending(landingStore(localStorage));
    },
  };
}
