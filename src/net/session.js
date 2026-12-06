// The online session: loaded only when online play is opened. Connects the lobby, the
// network layer and the Game, as host (runs the match, applies guests' commands, sends
// snapshots) or as guest (sends commands, mirrors the host's match).
import { Host, Guest, cleanCode, showCode, CODE_LENGTH, MAX_GUESTS } from './net.js';
import { Lobby } from './lobby.js';
import { RemotePlayer } from './remotePlayer.js';
import { Mirror } from './mirror.js';
import { packWorld, packMe, packInput, cleanInput, cleanSnapshot, cleanEvents, wire } from './netstate.js';
import { getDisplayName } from './profileName.js';
import { getWallet } from '../profile/wallet.js';
import { SQUAD } from '../entities/teammate.js';
import { notice } from '../ui/prompts.js';
import { MAPS } from '../world/maps.js';

const SNAPSHOT_EVERY = 0.05;
const REWIND = 0.35;   // at most this far back when testing an online guest's shot (s)
const SILENCE = 15000; // a host not heard from for this long is gone
const $ = (id) => document.getElementById(id);
const slotOf = (id) => Number(id.slice(3)) - 1; // 'net1' is the first guest: SATOSHI's place

export function createSession(app) {
  const { game, audio, hud } = app;
  let net = null;       // host: { role, link, code, ... } · guest: { role, link, code, slot, mirror, ... }
  let connecting = false, attempt = 0;
  const lobby = new Lobby({
    onHost: () => host(),
    map: () => game.map.id,
    onMap: (id) => app.pickMap(id),
    onJoin: (code) => join(code),
    onProfile: () => app.openProfile(),
    onCancel: () => { attempt++; connecting = false; },
    onLeave: () => leave('You left the online game.'),
    onKick: (id) => { if (net?.role === 'host') net.link.kick(id); },
    onLock: () => {
      if (net?.role !== 'host') return;
      net.link.locked = !net.link.locked;
      notice(net.link.locked ? 'ROOM LOCKED' : 'ROOM UNLOCKED');
    },
    onNewCode: () => {
      if (net?.role !== 'host') return;
      const mine = net;
      mine.link.newCode().then((code) => {
        if (net !== mine) return;
        mine.code = code;
        notice(`NEW ROOM CODE ${showCode(code)}`);
      }).catch((err) => notice(err.message.toUpperCase()));
    },
  });

  // ---------- host ----------

  async function host() {
    if (net || connecting) return;
    connecting = true;
    const mine = ++attempt;
    lobby.say('Creating a room…');
    const guests = new Map(); // id -> RemotePlayer
    const link = new Host({
      map: () => game.map.id,
      onJoin: (id, name, wallet) => { if (net?.link === link) addGuest(id, name, wallet); },
      onLeave: (id) => { if (net?.link === link) removeGuest(id); },
      onInput: (id, m) => {
        const rp = net?.link === link && net.guests.get(id);
        const input = rp && cleanInput(m);
        if (input && input.n > rp.seq) rp.receive(input, performance.now());
      },
      onError: (text) => notice(text.toUpperCase()),
    });
    try {
      const code = await link.start();
      if (mine !== attempt) { link.close(); return; }
      net = { role: 'host', link, code, guests, events: [], sendT: 0, history: [], pickupIds: new WeakMap(), nextPickup: 1, name: getDisplayName(), wallet: !!getWallet() };
      hostHooks();
      notice(`HOSTING · ROOM ${showCode(code)}`);
      lobby.close();
    } catch (err) {
      link.close();
      if (mine === attempt) { lobby.open(); lobby.say(err.message); }
    } finally {
      if (mine === attempt) connecting = false;
    }
  }

  function hostHooks() {
    const n = net;
    n.playerName = game.player.name;
    game.player.name = n.name;
    game.player.walletBadge = n.wallet;
    game.net = {
      event: (e) => {
        if (!n.link.count || n.events.length >= 400) return;
        n.events.push(wire(e));
      },
      shot: (who, end, charged, wall) => game.emit('shot', indexOf(who), end, charged, wall ? wall.normal : 0),
      kill: (source, victim, head) => game.emit('kill', source.kind === 'player' ? indexOf(source) : -1, source.name, victim, head),
      rewind,
    };
    // the match's announcements reach everyone: pass them on as the HUD shows them
    hud.banner = (title, sub) => { game.emit('banner', title, sub); Object.getPrototypeOf(hud).banner.call(hud, title, sub); };
    hud.toast = (name, text, bad = false) => { game.emit('toast', name, text, bad); Object.getPrototypeOf(hud).toast.call(hud, name, text, bad); };
    // a hidden tab stops drawing frames, which must not stop everyone else's fight
    const url = URL.createObjectURL(new Blob(['setInterval(() => postMessage(0), 33)'], { type: 'text/javascript' }));
    n.worker = new Worker(url);
    URL.revokeObjectURL(url);
    let last = performance.now();
    n.worker.onmessage = () => {
      const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (document.hidden && net === n && n.link.count) app.tick(dt);
    };
  }

  const indexOf = (who) => (who === game.player ? 0 : game.teammates.indexOf(who) + 1);

  /** Moves the machines back to where `who` saw them, and returns the way to put them back. */
  function rewind(who) {
    const want = who.input?.rt;
    if (!want) return null;
    const t = Math.max(game.time - REWIND, Math.min(game.time, want));
    const past = net.history.find((h) => h.t >= t);
    if (!past) return null;
    const moved = [];
    for (const e of game.enemies) {
      const was = past.at.get(e.id);
      if (!was) continue;
      moved.push([e, e.pos.x, e.pos.y, e.pos.z, e.yaw]);
      e.pos.set(was[0], was[1], was[2]); e.yaw = was[3];
    }
    return () => { for (const [e, x, y, z, yaw] of moved) { e.pos.set(x, y, z); e.yaw = yaw; } };
  }

  function addGuest(id, name, wallet) {
    const slot = slotOf(id);
    const ai = game.teammates[slot];
    if (!ai || ai.human) return;
    const rp = new RemotePlayer(game, slot, name, ai);
    rp.gid = id;
    rp.walletBadge = wallet;
    rp.reset(game.player.pos);
    if (game.state !== 'title') { rp.pos.copy(ai.pos); rp.yaw = game.player.yaw; }
    game.teammates[slot] = rp;
    net.guests.set(id, rp);
    app.stats.joined();
    poseNow(rp);
    audio.play('pickup');
    notice(`${name} JOINED AS ${SQUAD[slot].name}`);
  }

  function poseNow(rp) {
    rp.model.root.position.copy(rp.pos);
    rp.model.root.rotation.set(0, rp.yaw + Math.PI, 0, 'YXZ');
  }

  /** The guest's place goes back to the AI, right where the guest stood. */
  function removeGuest(id, quiet = false) {
    const rp = net.guests.get(id);
    if (!rp) return;
    net.guests.delete(id);
    const ai = rp.ai;
    ai.reset(game.player.pos);
    ai.pos.copy(rp.pos); ai.yaw = rp.yaw + Math.PI;
    if (!rp.alive) { ai.hp = 0; ai.downT = rp.downT || 18; }
    ai.model.root.scale.setScalar(1.02);
    ai.model.root.position.copy(ai.pos);
    ai.model.root.rotation.set(0, ai.yaw, 0, 'YXZ');
    game.teammates[rp.slot] = ai;
    if (!quiet) notice(`${rp.name} LEFT · ${SQUAD[rp.slot].name} IS BACK`);
    if (game.state === 'playing' || game.state === 'paused') game.checkSquadDown();
  }

  function hostSend(dt) {
    if (!net.link.count) { net.events.length = 0; return; }
    const running = game.state === 'playing' || game.state === 'paused';
    if (running) {
      const last = net.history[net.history.length - 1];
      if (last && game.time < last.t) net.history.length = 0; // a new match
      if (!last || game.time > last.t) net.history.push({ t: game.time, at: new Map(game.enemies.map((e) => [e.id, [e.pos.x, e.pos.y, e.pos.z, e.yaw]])) });
      while (net.history.length && net.history[0].t < game.time - REWIND - 0.1) net.history.shift();
    }
    net.sendT -= dt;
    if (net.sendT > 0) return;
    net.sendT = Math.max(0, net.sendT + SNAPSHOT_EVERY);
    const pickupId = (k) => { let i = net.pickupIds.get(k); if (!i) net.pickupIds.set(k, (i = net.nextPickup++)); return i; };
    const world = packWorld(game, net.name, running ? 'playing' : game.state, $('objective-text').textContent, pickupId);
    const now = performance.now();
    for (const [id, rp] of net.guests) {
      if (net.link.sendTo(id, { ...world, you: rp.slot, me: packMe(rp, now), fx: rp.out.concat(net.events) })) rp.out.length = 0;
    }
    net.events.length = 0;
  }

  function stopHosting() {
    for (const id of [...net.guests.keys()]) removeGuest(id, true);
    net.worker?.terminate();
    delete hud.banner; delete hud.toast;
    game.net = null;
    game.player.name = net.playerName;
    game.player.walletBadge = false;
  }

  // ---------- guest ----------

  async function join(raw) {
    if (net || connecting) return;
    const code = cleanCode(raw);
    if (code.length !== CODE_LENGTH) { lobby.open(); lobby.say(`Room codes are ${CODE_LENGTH} letters.`); return; }
    connecting = true;
    const mine = ++attempt;
    lobby.say('Connecting…');
    let early = null;
    const link = new Guest({
      onMessage: (m) => { if (net?.link === link) guestMessage(m); else early = m; },
      onClose: (reason) => { if (net?.link === link) leave(reason, true); },
    });
    try {
      const name = getDisplayName(), wallet = !!getWallet();
      const me = await link.join(code, name, wallet);
      if (mine !== attempt) { link.close(); return; }
      if (game.state !== 'title') app.toTitle();
      const slot = slotOf(me);
      if (!(slot >= 0 && slot < MAX_GUESTS)) throw new Error('The host sent something this game could not read.');
      // the host's map is the one we play; our own comes back when we leave
      const ownMap = game.map.id;
      app.switchMap(link.map);
      net = { role: 'guest', link, code, slot, name, wallet, ownMap, mirror: new Mirror(game, slot, name), joinedAt: performance.now(), heardAt: 0, roster: null, hostState: 'title' };
      notice(`JOINED AS ${SQUAD[slot].name}`);
      lobby.close();
      if (early) guestMessage(early);
    } catch (err) {
      link.close();
      if (mine === attempt) { lobby.open(); lobby.say(err.message); }
    } finally {
      if (mine === attempt) connecting = false;
    }
  }

  function guestMessage(m) {
    if (m.t !== 's') return;
    try {
      const s = cleanSnapshot(m);
      if (!s) return;
      if (!s.mp) { leave('Your friend is on a different version — refresh both games', true); return; }
      if (s.mp !== game.map.id) followMap(s.mp);
      net.heardAt = performance.now();
      net.hostState = s.st;
      net.roster = {
        host: s.H.name, hostWallet: !!(s.H.flags & 4),
        slots: s.T.map((t) => (t.human ? t.name : null)), wallets: s.T.map((t) => t.human && !!(t.flags & 4)),
      };
      if (s.st === 'title') {
        if (game.state !== 'title') app.toTitle();
        net.mirror.match = null;
        return;
      }
      const fresh = s.m !== net.mirror.match;
      // an ended match we never saw being played isn't worth showing
      if (fresh && s.st !== 'playing') return;
      net.mirror.receive(s, cleanEvents(m.fx));
      if (s.st === 'playing') {
        if (fresh) app.stats.begin('coop');
        if (fresh || ['title', 'won', 'lost'].includes(game.state)) {
          app.play(false);
          notice(app.touch.active || app.pad.connected ? 'THE HOST DEPLOYED THE SQUAD' : 'DEPLOYED · CLICK TO TAKE CONTROL');
        }
      } else if (!net.mirror.endShown) {
        net.mirror.endShown = true;
        game.onEnd(s.st === 'won');
      }
    } catch (err) {
      console.error(err);
      leave('The host sent something this game could not read.', true);
    }
  }

  /** The host picked another map: build it, with a fresh mirror to go with it. */
  function followMap(id) {
    if (game.state !== 'title') app.toTitle();
    net.mirror.dispose();
    app.switchMap(id);
    net.mirror = new Mirror(game, net.slot, net.name);
    notice(`HOST PICKED ${MAPS[id].label}`);
  }

  // ---------- both ----------

  function leave(reason, lost = false) {
    if (!net) return;
    const was = net;
    if (was.role === 'host') stopHosting();
    net = null;
    was.link.close();
    document.body.classList.remove('net-guest', 'net-online');
    if (was.role === 'guest') {
      was.mirror.dispose();
      app.toTitle();
      app.switchMap(was.ownMap);
      if (document.pointerLockElement) document.exitPointerLock();
      app.refreshPrompts();
    }
    paint();
    if (reason) {
      notice(reason.toUpperCase());
      if (lost) { lobby.open(); lobby.say(reason); } // the game is over for us: say so plainly
    }
  }

  function roster() {
    if (!net) return null;
    if (net.role === 'host') {
      return {
        role: 'host', code: net.code, locked: net.link.locked, map: MAPS[game.map.id].label, warning: MAPS[game.map.id].warning,
        players: [
          { name: net.name, coin: 'HOST', you: true, wallet: net.wallet },
          ...game.teammates.map((t, i) => ({ name: t.human ? t.name : null, coin: SQUAD[i].name, id: t.gid, wallet: !!t.walletBadge })),
        ],
      };
    }
    const r = net.roster;
    return {
      role: 'guest', code: net.code, map: MAPS[game.map.id].label, warning: MAPS[game.map.id].warning, waiting: net.hostState === 'title' ? 'WAITING FOR HOST' : net.hostState === 'playing' ? '' : 'WAITING FOR HOST TO RESTART',
      players: r ? [{ name: r.host, coin: 'HOST', wallet: r.hostWallet }, ...r.slots.map((n, i) => ({ name: i === net.slot ? net.name : n, coin: SQUAD[i].name, you: i === net.slot, wallet: i === net.slot ? net.wallet : r.wallets[i] }))] : [],
    };
  }

  // the menus read differently online
  let painted = '';
  function paint() {
    const role = net?.role || '';
    const text = (id, value) => { const el = $(id); if (el.textContent !== value) el.textContent = value; };
    if (role === 'guest') { text('deploy', 'WAITING FOR HOST'); text('restart', 'WAITING FOR HOST'); }
    if (role === painted) return;
    painted = role;
    document.body.classList.toggle('net-online', !!role);
    document.body.classList.toggle('net-guest', role === 'guest');
    $('online').classList.toggle('hidden', !!role);
    $('quit').textContent = role === 'guest' ? 'LEAVE GAME' : 'ABANDON MISSION';
    $('pause').querySelector('h2').textContent = role ? 'MENU' : 'PAUSED';
  }

  return {
    open() { if (!net) lobby.open(); },
    /** The name or wallet on the profile screen changed. */
    profileChanged() { lobby.showProfile(); },
    host,
    join,
    leave,
    padMenu: (pressed) => lobby.padMenu(pressed),
    get panelOpen() { return lobby.isOpen; },
    get isGuest() { return net?.role === 'guest'; },
    /** True while the match must keep running whatever this screen's menu says. */
    get live() { return !!net && (net.role === 'guest' || net.link.count > 0); },
    /** A guest's frame, in place of Game.update. */
    play(dt, cmd) {
      const packet = net.mirror.update(dt, cmd, packInput);
      if (packet) { net.link.send(packet); net.lastSent = performance.now(); }
    },
    afterTick(dt) {
      if (net?.role === 'host') hostSend(dt);
      else if (net?.role === 'guest' && performance.now() - (net.heardAt || net.joinedAt) > SILENCE) leave('Lost the connection to the host.', true);
      paint();
      lobby.update(game.state, roster());
    },
    get info() {
      if (!net) return { role: null, code: null, peers: 0, lastSnapshotAge: null };
      return {
        role: net.role, code: net.code,
        peers: net.role === 'host' ? net.link.count : 1,
        lastSnapshotAge: net.role === 'guest' && net.heardAt ? performance.now() - net.heardAt : null,
        slot: net.slot,
        players: roster().players,
      };
    },
  };
}
