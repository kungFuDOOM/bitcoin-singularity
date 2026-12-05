// The PROFILE screen: your name, Sign in with Phantom, and your stats. Loaded when first
// opened (or when Phantom sends a phone back here). Built from fixed markup and text nodes.
import './profile.css';
import { PAD } from '../core/gamepad.js';
import { getChosenName, getDisplayName, setDisplayName } from '../net/profileName.js';
import { NAME_MAX, checkUsername, nameErrorText, serverNameError } from './username.js';
import { getWallet, saveWallet, clearWallet, shortAddress } from './wallet.js';
import { phantomAction, getPhantomProvider, signInInjected, asPhantomError, PHANTOM_DOWNLOAD_URL } from './phantom.js';
import { createPhantomSheet } from './phantomSheet.js';
import { guardStaleBuild } from './staleBuild.js';
import { loadBackend } from './config.js';
import { statsFor, syncStats } from './stats.js';
import { WAVE_COUNT } from '../game/waves.js';

const el = (tag, cls = '', text = '') => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};

const ROWS = [['games', 'GAMES'], ['kills', 'KILLS'], ['waves', 'WAVES CLEARED'], ['best', 'BEST WAVE']];
const waveText = (n) => (!n ? '—' : n > WAVE_COUNT ? 'CORE' : String(n));

/**
 * app: inRoom() — online name changes only reach a new room; onTitle() — the title screen is up; playing() — a mission is
 * being fought; onChange() — name or wallet changed.
 */
export function createProfileScreen(app) {
  const panel = el('div');
  panel.id = 'profile';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Profile');
  panel.innerHTML = `
    <div class="box">
      <h2>PROFILE</h2>
      <div class="cols">
        <section class="who">
          <label>PLAYING AS</label>
          <div class="current"><b></b><span></span></div>
          <label class="pick" for="pname"></label>
          <div class="row">
            <input id="pname" maxlength="${NAME_MAX}" placeholder="3-16: A-Z 0-9 _" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">
            <button class="cta" data-a="save">SAVE</button>
          </div>
          <div class="msg" role="status"></div>
          <div class="wallet"></div>
        </section>
        <section class="record">
          <table>
            <thead><tr><th></th><th>SOLO</th><th>CO-OP</th></tr></thead>
            <tbody></tbody>
          </table>
          <p class="source"></p>
        </section>
      </div>
      <button class="ghost" data-a="close">CLOSE</button>
    </div>`;
  document.body.appendChild(panel);
  const $ = (s) => panel.querySelector(s);
  const input = $('input'), msg = $('.msg');
  let busy = false, walletNote = '';

  const say = (text, bad = false) => { msg.textContent = text; msg.classList.toggle('bad', bad); };

  function paintStats(stats, source) {
    $('tbody').replaceChildren(...ROWS.map(([key, label]) => {
      const tr = el('tr');
      tr.dataset.stat = key;
      tr.append(el('th', '', label), ...['solo', 'coop'].map((m) => {
        const v = stats[m][key];
        const td = el('td', '', key === 'best' ? waveText(v) : v.toLocaleString('en-US'));
        td.dataset.mode = m;
        return td;
      }));
      return tr;
    }));
    $('.source').textContent = source;
  }

  function button(label, action, cls = 'cta') { const b = el('button', cls, label); b.dataset.a = action; return b; }

  function paintWallet() {
    const box = $('.wallet'), w = getWallet();
    const kids = [el('label', '', 'PHANTOM WALLET')];
    if (w) {
      const line = el('div', 'signed');
      const address = el('b', 'address', shortAddress(w.address));
      address.title = w.address;
      line.append(el('i', 'wbadge', '◈'), address, button('SIGN OUT', 'signout', 'ghost'));
      kids.push(line, el('p', 'note', w.verified === 'server' ? 'Signed in. Your name and stats are saved to your account.'
        : w.verified === 'local' ? 'Signature checked in this browser. It proves ownership to this device only.'
          : "Saved unchecked: this browser can't verify signatures. This device only."));
    } else {
      const action = phantomAction();
      if (action === 'standalone' && !loadBackend) {
        // only builds without the server: the home-screen app needs it to collect a sign-in from Safari
        kids.push(el('p', 'note strong', 'Open playbvs.xyz in Safari to sign in with Phantom.'));
      } else if (action === 'install') {
        const a = el('a', 'ghost', 'GET PHANTOM');
        a.href = PHANTOM_DOWNLOAD_URL; a.target = '_blank'; a.rel = 'noopener';
        kids.push(el('p', 'note', "Phantom isn't in this browser. Install it, then reload to sign in."), a);
      } else {
        // phones follow a link to the Phantom app (it has to be a real link, tapped); an injected wallet needs a button
        const b = action === 'injected' ? button('SIGN IN WITH PHANTOM', 'signin') : el('a', 'cta', 'SIGN IN WITH PHANTOM');
        if (action !== 'injected') { b.href = '#'; b.dataset.a = 'signin'; }
        kids.push(b, el('p', 'note', action === 'standalone' ? 'Only signs a login message. No transaction, no payment. Phantom finishes in Safari; then come back here.'
          : 'Only signs a login message. No transaction, no payment.'));
        guardStaleBuild(() => isOpen() && !sheet.isOpen && app.onTitle() && !app.inRoom() && !!box.querySelector('[data-a="signin"]'));
      }
    }
    if (walletNote) kids.push(el('p', 'note error', walletNote));
    box.replaceChildren(...kids);
  }

  function paint() {
    const chosen = getChosenName(), w = getWallet();
    $('.current b').textContent = getDisplayName();
    const tag = $('.current span');
    tag.textContent = w ? `◈ ${shortAddress(w.address)}` : chosen ? 'GUEST' : 'GUEST DEFAULT';
    tag.className = w ? 'wbadge' : '';
    $('.pick').textContent = chosen ? 'CHANGE NAME' : 'PICK A NAME';
    paintWallet();
    const local = statsFor(w?.address);
    const whose = w ? `Wallet ${shortAddress(w.address)}` : 'Guest';
    paintStats(local, `${whose} · saved on this device`);
    if (w?.backend && loadBackend) {
      syncStats().then(() => loadBackend()).then((b) => b.myStats()).then((server) => {
        if (!server || getWallet()?.address !== w.address) return;
        for (const m of ['solo', 'coop']) server[m].best = local[m].best;
        paintStats(server, `${whose} · account totals (best wave: this device)`);
      }).catch(() => {});
    }
    app.onChange?.();
  }

  async function save() {
    if (busy) return;
    const name = input.value.trim();
    const bad = checkUsername(name);
    if (bad) { say(nameErrorText(bad), true); return; }
    busy = true;
    try {
      if (getWallet()?.backend && loadBackend) {
        say('Saving…');
        try { await (await loadBackend()).setName(name); }
        catch (e) { say(serverNameError(e.message) || "Couldn't reach the server. Try again.", true); return; }
      }
      if (!setDisplayName(name)) { say("This browser won't save data (private mode?).", true); return; }
      input.value = name;
      input.blur();
      say(app.inRoom() ? 'Saved. Your room sees it next time you host or join.' : `Saved. You're playing as ${name}.`);
      paint();
    } finally {
      busy = false;
    }
  }

  /** After a wallet checks out: remember it, and with a server, take the account's name. */
  async function signedIn(result) {
    if (!saveWallet(result)) throw asPhantomError(new Error('storage'));
    sheet.forget();
    say('Signed in with Phantom.');
    if (result.backend) {
      try {
        const b = await loadBackend();
        const name = await b.myName();
        if (name && setDisplayName(name)) input.value = name;
        else if (!name && getChosenName()) say('Signed in. Press SAVE to claim your name on your account.');
      } catch { say("Signed in, but couldn't load your account name.", true); }
    }
  }

  /** Runs one wallet step, showing what went wrong. */
  async function walletStep(fn) {
    if (busy) return;
    busy = true;
    walletNote = '';
    try { await fn(); }
    catch (e) { const err = asPhantomError(e); walletNote = err.message; }
    finally { busy = false; paint(); }
  }

  const actions = {
    save,
    close: () => close(),
    signin: (target, event) => {
      const action = phantomAction();
      if (action === 'deeplink' || (action === 'standalone' && loadBackend)) {
        // must stay synchronous: phones only open the Phantom app straight from a tap
        walletNote = '';
        say('');
        try { sheet.start(target); } catch { event.preventDefault(); walletNote = "This browser won't save data (private mode?)."; paintWallet(); }
      } else if (action === 'injected') {
        walletStep(async () => {
          say('Approve in Phantom…');
          const provider = getPhantomProvider();
          try {
            await signedIn(loadBackend ? await (await loadBackend()).signInWithWallet(provider) : await signInInjected(provider));
          } catch (e) { say(''); throw e; }
        });
      } else { event.preventDefault(); paintWallet(); }
    },
    signout: () => walletStep(async () => {
      const w = getWallet();
      clearWallet(); sheet.forget();
      if (w?.backend && loadBackend) await (await loadBackend()).signOut().catch(() => {});
      else getPhantomProvider()?.disconnect?.()?.catch?.(() => {});
      say('Signed out. Your name stays on this device.');
    }),
  };

  panel.addEventListener('click', (e) => {
    e.stopPropagation();
    const target = e.target.closest('[data-a]');
    if (target) actions[target.dataset.a](target, e);
    else if (e.target === panel) close();
  });
  // keys typed here are not for the game
  panel.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter' && e.target === input) save(); });
  addEventListener('keydown', (e) => { if (isOpen() && e.key === 'Escape') { e.stopImmediatePropagation(); close(); } }, true);
  // the touch layer blocks page scrolling; this panel may need to scroll on very short screens
  panel.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });

  const isOpen = () => panel.classList.contains('open');

  function open() {
    if (!isOpen()) {
      say(''); walletNote = '';
      input.value = getChosenName() || '';
      panel.classList.add('open');
      document.activeElement?.blur?.();
    }
    paint();
  }

  function close() {
    panel.classList.remove('open');
    document.activeElement?.blur?.();
    app.onChange?.();
  }

  const sheet = createPhantomSheet({
    host: panel,
    show: () => { if (!app.playing()) open(); },
    signedIn: async (result) => {
      try { await signedIn(result); } catch (e) { walletNote = asPhantomError(e).message; }
      paint();
    },
  });

  return {
    open,
    close,
    get isOpen() { return isOpen(); },
    /** On load: Phantom sent the player back with `search`, and/or a phone sign-in is part-way through. */
    resumePhantom: (search) => sheet.resume(search),
    /** Controller: D-pad moves between buttons, A presses, B closes. */
    padMenu(pressed) {
      const buttons = [...(sheet.element ?? panel).querySelectorAll('button, a')];
      const at = buttons.indexOf(document.activeElement);
      const step = (pressed.has(PAD.DOWN) || pressed.has(PAD.RIGHT) ? 1 : 0) - (pressed.has(PAD.UP) || pressed.has(PAD.LEFT) ? 1 : 0);
      if (step) buttons[at < 0 ? 0 : (at + step + buttons.length) % buttons.length].focus();
      else if (pressed.has(PAD.A)) { if (at < 0) buttons[0].focus(); else buttons[at].click(); }
      else if (pressed.has(PAD.B)) close();
    },
  };
}
