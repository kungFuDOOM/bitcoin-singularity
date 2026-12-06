// admin.html: a read-only weekly summary for the owner. The server decides who may read it (bvs_admin_weekly);
// nothing here can send or change anything. Sign-in reuses the game's Phantom modules (src/profile/), and the
// session is the game's own. Built from DOM nodes and text only.
import '../profile/profile.css';
import './admin.css';
import { loadBackend } from '../profile/config.js';
import { phantomAction, getPhantomProvider, asPhantomError, PHANTOM_DOWNLOAD_URL } from '../profile/phantom.js';
import { createPhantomSheet } from '../profile/phantomSheet.js';
import { takePhantomReturn } from '../profile/phantomReturn.js';
import { saveWallet, clearWallet } from '../profile/wallet.js';
import { COLUMNS, flagTotal, sortRows, totals, toCsv } from './table.js';
import { addDays, currentWeek, weekLabel } from './week.js';

const phantomReturn = takePhantomReturn(); // public/phantom-return.js already cleaned the address bar
const app = document.getElementById('app');

const el = (tag, cls = '', text = '') => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== '') e.textContent = text;
  return e;
};
const button = (label, onClick, cls = 'ghost') => {
  const b = el('button', cls, label);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
};

function copyButton(value, label = 'COPY') {
  const b = button(label, async () => {
    try { await navigator.clipboard.writeText(value); b.textContent = 'COPIED'; }
    catch { b.textContent = 'SELECT AND COPY'; }
    setTimeout(() => { b.textContent = label; }, 1500);
  }, 'ghost copy');
  return b;
}

// ---------- where the data comes from ----------

/** The real server, through the game's backend module. */
const server = {
  async whoami() {
    const b = await loadBackend();
    return (await b.hasSession()) ? b.adminWhoami() : null;
  },
  weekly: async (monday) => (await loadBackend()).adminWeekly(monday),
  signInInjected: async () => remember(await (await loadBackend()).signInWithWallet(getPhantomProvider())),
  async signOut() {
    sheet.forget();
    clearWallet();
    await (await loadBackend()).signOut().catch(() => {});
  },
};
let source = server;

function remember(result) {
  if (!saveWallet(result)) throw asPhantomError(new Error('storage'));
}

// ---------- state ----------

let me = null, week = currentWeek(), rows = null, loadError = '', sort = { key: 'suggested_score', dir: -1 }, request = 0;

/** Asks who is signed in and draws the matching screen. */
async function refresh(note = '') {
  try { me = await source.whoami(); }
  catch (e) { paintError(`Couldn't reach the server: ${e.message}`); return; }
  if (!me?.user_id) paintSignedOut(note);
  else if (!me.is_admin) paintNotAdmin();
  else loadWeek();
}

async function loadWeek() {
  const mine = ++request;
  rows = null; loadError = '';
  paintAdmin();
  try {
    const data = await source.weekly(week);
    if (mine !== request) return;
    rows = data || [];
  } catch (e) {
    if (mine !== request) return;
    if (/admin:denied/.test(e.message)) { refresh(); return; }
    loadError = `Couldn't load this week: ${e.message}`;
  }
  paintAdmin();
}

async function signOut() {
  request++;
  await source.signOut();
  me = null;
  refresh();
}

// ---------- screens ----------

function card(...kids) {
  const box = el('section', 'card');
  box.append(...kids);
  return box;
}

function paintError(text) {
  app.replaceChildren(card(el('p', 'status bad', text), button('TRY AGAIN', () => refresh(), 'cta'), button('SIGN OUT', signOut)));
}

function paintSignedOut(note = '') {
  const kids = [el('h2', '', 'SIGN IN')];
  const status = el('p', 'status bad', note);
  const action = source === server ? phantomAction() : 'injected';
  if (action === 'install') {
    const a = el('a', 'ghost', 'GET PHANTOM');
    a.href = PHANTOM_DOWNLOAD_URL; a.target = '_blank'; a.rel = 'noopener';
    kids.push(el('p', 'hint', "Phantom isn't in this browser. Install it, then reload to sign in."), a);
  } else if (action === 'injected') {
    const b = button('SIGN IN WITH PHANTOM', async () => {
      b.disabled = true;
      status.className = 'status';
      status.textContent = 'Approve in Phantom…';
      try { await source.signInInjected(); await refresh(); }
      catch (e) { status.className = 'status bad'; status.textContent = asPhantomError(e).message; b.disabled = false; }
    }, 'cta');
    kids.push(b);
  } else {
    // phones follow a link to the Phantom app (it has to be a real link, tapped)
    const a = el('a', 'cta', 'SIGN IN WITH PHANTOM');
    a.href = '#';
    a.addEventListener('click', (e) => {
      // must stay synchronous: phones only open the Phantom app straight from a tap
      try { sheet.start(a); } catch { e.preventDefault(); status.textContent = "This browser won't save data (private mode?)."; }
    });
    kids.push(a);
  }
  kids.push(el('p', 'hint', 'Only signs a login message. No transaction, no payment.'), status);
  app.replaceChildren(card(...kids));
}

function copyBox(label, value) {
  const box = el('div', 'copybox');
  const line = el('div');
  line.append(el('code', '', value || '—'));
  if (value) line.append(copyButton(value));
  box.append(el('label', '', label), line);
  return box;
}

function paintNotAdmin() {
  app.replaceChildren(card(el('h2', '', 'Not an admin yet'), copyBox('USER ID', me.user_id), copyBox('WALLET', me.wallet), button('SIGN OUT', signOut)));
}

function download() {
  const url = URL.createObjectURL(new Blob([toCsv(week, sortRows(rows, sort))], { type: 'text/csv;charset=utf-8' }));
  const a = el('a');
  a.href = url; a.download = `bvs-week-${week}.csv`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function flagCell(flags) {
  const td = el('td', 'flags');
  const total = flagTotal({ flags });
  if (!total) { td.append(el('span', 'none', '0')); return td; }
  td.classList.add('hot');
  td.append(el('b', '', String(total)));
  for (const [flag, n] of Object.entries(flags).sort()) td.append(el('span', 'chip', `${flag} ${n}`));
  return td;
}

function walletCell(r) {
  const td = el('td', 'wallet');
  const line = el('div');
  line.append(el('code', '', r.wallet || '—'));
  if (r.wallet) line.append(copyButton(r.wallet));
  td.append(line);
  if (r.user_ids > 1) td.append(el('span', 'chip', `${r.user_ids} accounts`));
  return td;
}

function table() {
  const t = el('table');
  const head = el('tr');
  for (const c of COLUMNS) {
    const th = el('th');
    const on = sort.key === c.key;
    if (on) th.setAttribute('aria-sort', sort.dir > 0 ? 'ascending' : 'descending');
    const b = button(`${c.label}${on ? (sort.dir > 0 ? ' ▲' : ' ▼') : ''}`, () => {
      // text starts A to Z, numbers start with the biggest
      sort = on ? { key: c.key, dir: -sort.dir } : { key: c.key, dir: c.key === 'username' || c.key === 'wallet' ? 1 : -1 };
      paintAdmin();
    }, 'sort');
    b.dataset.sort = c.key;
    th.append(b);
    head.append(th);
  }
  const line = (r, first) => {
    const tr = el('tr');
    for (const c of COLUMNS) {
      if (c.key === 'flags') tr.append(flagCell(r.flags || {}));
      else if (c.key === 'username') tr.append(el('th', 'name', first ?? c.show(r)));
      else if (c.key === 'wallet') tr.append(first ? el('td') : walletCell(r));
      else tr.append(el('td', c.key === 'suggested_score' ? 'num score' : 'num', c.show(r)));
    }
    return tr;
  };
  const thead = el('thead'), tbody = el('tbody'), tfoot = el('tfoot');
  thead.append(head);
  tbody.append(...sortRows(rows, sort).map((r) => line(r)));
  tfoot.append(line(totals(rows), `TOTAL (${rows.length})`));
  t.append(thead, tbody, tfoot);
  return t;
}

function paintAdmin() {
  // a redraw keeps the sideways scroll and the focused header
  const left = app.querySelector('.scroll')?.scrollLeft || 0;
  const focused = document.activeElement?.dataset?.sort;

  const picker = el('div', 'picker');
  const step = (n) => { week = addDays(week, n); loadWeek(); };
  const prev = button('‹', () => step(-7));
  const next = button('›', () => step(7));
  prev.setAttribute('aria-label', 'Previous week');
  next.setAttribute('aria-label', 'Next week');
  next.disabled = week >= currentWeek();
  picker.append(prev, el('b', 'week', weekLabel(week)), next);

  const bar = el('div', 'bar');
  const csv = button('EXPORT CSV', download);
  csv.disabled = !rows?.length;
  const out = el('div', 'actions');
  out.append(csv, button('SIGN OUT', signOut));
  bar.append(picker, out);

  const kids = [bar];
  if (loadError) kids.push(el('p', 'status bad', loadError), button('TRY AGAIN', loadWeek, 'cta'));
  else if (!rows) kids.push(el('p', 'status', 'Loading…'));
  else if (!rows.length) kids.push(el('p', 'status', 'No games recorded in this week.'));
  else {
    const scroll = el('div', 'scroll');
    scroll.append(table());
    kids.push(scroll, el('p', 'hint', 'Suggested score counts verified games only: numbered waves × 10 + kills + 50 per core destroyed. Other columns include every game. Flags are hints to review, not proof.'));
  }
  app.replaceChildren(...kids);
  const scroll = app.querySelector('.scroll');
  if (scroll) scroll.scrollLeft = left;
  if (focused) app.querySelector(`[data-sort="${focused}"]`)?.focus({ preventScroll: true });
}

// ---------- start ----------

const sheet = createPhantomSheet({
  host: document.getElementById('profile'),
  show: () => {},
  signedIn: async (result) => {
    try { remember(result); await refresh(); }
    catch (e) { paintSignedOut(asPhantomError(e).message); }
  },
});

async function start() {
  // dev server only: ?mock=out | nonadmin | admin draws each screen from made-up data
  if (import.meta.env.DEV) {
    const mock = new URLSearchParams(location.search).get('mock');
    if (mock) {
      source = (await import('./mock.js')).mockSource(mock);
      refresh();
      return;
    }
  }
  if (!loadBackend) {
    app.replaceChildren(card(el('p', 'status bad', 'This build has no server, so there is nothing to show.')));
    return;
  }
  await refresh();
  // a phone sign-in coming back from Phantom, or still under way
  sheet.resume(phantomReturn);
}

start();
