// The online lobby: a panel to host or join a game by room code (opened from PLAY ONLINE on
// the title screen), and a room card (code, players, Kick / Lock / New code / Leave) shown
// on the menus while online. Built with text nodes only: nothing from another player is
// ever parsed as HTML.
import './lobby.css';
import { CODE_LENGTH, cleanCode, showCode } from './net.js';
import { PAD } from '../core/gamepad.js';
import { MAPS, MAP_IDS } from '../world/maps.js';
import { getDisplayName } from './profileName.js';
import { getWallet, shortAddress } from '../profile/wallet.js';

const el = (tag, cls = '', text = '') => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};

export class Lobby {
  /** handlers: map(), onMap(id), onHost(), onJoin(code), onProfile(), onCancel(), onLeave(), onKick(id), onLock(), onNewCode() */
  constructor(handlers) {
    this.h = handlers;
    const panel = (this.panel = el('div'));
    panel.id = 'lobby';
    panel.innerHTML = `
      <div class="box">
        <h2>PLAY ONLINE</h2>
        <p>Up to four players, one squad. Host a game and share its code, or join a friend's.</p>
        <div class="me"><span>PLAYING AS</span><b></b><i class="wbadge"></i><button class="ghost" data-a="profile">CHANGE NAME</button></div>
        <div class="maps" role="group" aria-label="Map to host"><span>MAP</span>${MAP_IDS.map((id) => `<button class="ghost" data-a="map" data-map="${id}">${MAPS[id].label}</button>`).join('')}</div>
        <div class="brutal"></div>
        <button class="cta" data-a="host">HOST A GAME</button>
        <div class="or">OR JOIN WITH A CODE</div>
        <div class="row">
          <input maxlength="${CODE_LENGTH + 4}" placeholder="ROOM CODE" aria-label="Room code" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false">
          <button class="cta" data-a="join">JOIN</button>
        </div>
        <div class="msg" role="status"></div>
        <button class="ghost" data-a="close">CLOSE</button>
      </div>`;
    document.body.appendChild(panel);
    this.input = panel.querySelector('input');
    this.msg = panel.querySelector('.msg');
    panel.addEventListener('click', (e) => {
      const a = e.target.dataset?.a;
      if (a === 'host') this.h.onHost();
      else if (a === 'map') { this.h.onMap(e.target.dataset.map); this.showMap(); }
      else if (a === 'join') this.join();
      else if (a === 'profile') this.h.onProfile();
      else if (a === 'close' || e.target === panel) this.close(true);
    });
    // keys typed here are not for the game
    panel.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter' && e.target === this.input) this.join();
      if (e.key === 'Escape') this.close(true);
    });
    this.input.addEventListener('input', () => {
      const code = cleanCode(this.input.value);
      this.input.value = code.length > 4 ? showCode(code) : code;
    });
    addEventListener('keydown', (e) => { if (this.isOpen && e.key === 'Escape') this.close(true); });

    this.bar = el('div');
    this.bar.id = 'roombar';
    document.body.appendChild(this.bar);
    this.barKey = '';
  }

  get isOpen() { return this.panel.classList.contains('open'); }

  open() {
    if (this.isOpen) return;
    this.panel.classList.add('open');
    this.say('');
    this.showProfile();
    this.showMap();
    // not on touch screens: the keyboard would cover half the panel before it's wanted
    if (!document.body.classList.contains('touching')) setTimeout(() => this.input.focus(), 50);
  }

  showMap() {
    const current = this.h.map();
    for (const b of this.panel.querySelectorAll('[data-map]')) b.setAttribute('aria-pressed', String(b.dataset.map === current));
    this.panel.querySelector('.brutal').textContent = MAPS[current].warning || '';
  }

  showProfile() {
    const w = getWallet(), badge = this.panel.querySelector('.me i');
    this.panel.querySelector('.me b').textContent = getDisplayName();
    badge.textContent = w ? `◈ ${shortAddress(w.address)}` : '';
  }

  close(cancelled = false) {
    if (!this.isOpen) return;
    this.panel.classList.remove('open');
    document.activeElement?.blur?.();
    if (cancelled) this.h.onCancel();
  }

  join() {
    const code = cleanCode(this.input.value);
    if (code.length !== CODE_LENGTH) { this.say(`Enter the ${CODE_LENGTH}-letter code from the host.`); return; }
    this.input.blur();
    this.h.onJoin(code);
  }

  say(text) { this.msg.textContent = text; }

  /** Controller: D-pad moves between buttons, A presses, B closes. */
  padMenu(pressed) {
    const buttons = [...this.panel.querySelectorAll('button')];
    const at = buttons.indexOf(document.activeElement);
    const step = (pressed.has(PAD.DOWN) || pressed.has(PAD.RIGHT) ? 1 : 0) - (pressed.has(PAD.UP) || pressed.has(PAD.LEFT) ? 1 : 0);
    if (step) buttons[at < 0 ? 0 : (at + step + buttons.length) % buttons.length].focus();
    else if (pressed.has(PAD.A)) { if (at < 0) buttons[0].focus(); else buttons[at].click(); }
    else if (pressed.has(PAD.B)) this.close(true);
  }

  /**
   * Called every frame. `room` is null offline, otherwise
   * { role, code, locked, waiting, players: [{ name|null, coin, id, you }] }.
   */
  update(state, room) {
    const show = !!room && state !== 'playing';
    this.bar.classList.toggle('show', show);
    if (!show) return;
    const key = JSON.stringify(room);
    if (key === this.barKey) return;
    this.barKey = key;
    const button = (label, fn, cls = '') => { const b = el('button', cls, label); b.addEventListener('click', (e) => { e.stopPropagation(); b.blur(); fn(); }); return b; };
    const head = el('div', 'head');
    head.append(el('label', '', 'ROOM'), el('b', '', showCode(cleanCode(room.code))));
    const list = el('ul');
    for (const p of room.players) {
      const li = el('li', [p.name ? 'human' : 'ai', p.you ? 'you' : ''].join(' '));
      li.append(el('span', 'name', p.name || 'AI'));
      if (p.name && p.wallet) { // cosmetic only: nothing is verified between players
        const badge = el('i', 'wbadge', '◈');
        badge.title = 'Signed in with Phantom (their claim, not verified)';
        li.append(badge);
      }
      li.append(el('span', 'coin', p.coin));
      if (room.role === 'host' && p.id) li.append(button('KICK', () => this.h.onKick(p.id), 'kick'));
      list.append(li);
    }
    const tools = el('div', 'tools');
    if (room.role === 'host') {
      tools.append(
        button(room.locked ? 'LOCKED' : 'LOCK', () => this.h.onLock(), room.locked ? 'on' : ''),
        button('NEW CODE', () => this.h.onNewCode()),
      );
    }
    tools.append(button('LEAVE', () => this.h.onLeave(), 'leave'));
    this.bar.replaceChildren(head, el('div', 'map', room.map), ...(room.warning ? [el('div', 'brutal', room.warning)] : []), list);
    if (room.waiting) this.bar.append(el('div', 'waiting', room.waiting));
    this.bar.append(tools);
  }
}
