import * as THREE from 'three';
import { clamp, retain } from '../core/utils.js';
import { OVERCHARGE } from '../entities/quantum.js';
import { BOUNDS } from '../world/layout.js';

const $ = (id) => document.getElementById(id);
const _v = new THREE.Vector3();
const _eye = new THREE.Vector3(), _chest = new THREE.Vector3(); // for the sight tests in scan()

const RIFLE = '<svg class="gun" viewBox="0 0 40 14"><path d="M0 5h9l2-2h8V1h5v2h7v2h9v2h-9v1h-6l1 5h-4l-2-5h-3l-2 4h-4l1-4H9L2 11H0z"/></svg>';
const HEAD = '<svg class="hs" viewBox="0 0 16 16"><path d="M8 1a6 6 0 0 0-6 6c0 2 1 3.300 2.500 4.200V15h7v-3.800C13 10.300 14 9 14 7a6 6 0 0 0-6-6zM5.500 9a1.600 1.600 0 1 1 0-3.200 1.600 1.600 0 0 1 0 3.200zm5 0a1.600 1.600 0 1 1 0-3.200 1.600 1.600 0 0 1 0 3.200z" fill-rule="evenodd"/></svg>';
const COLORS = { SATOSHI: '#ffc43a', HODL: '#4aa8ff', 'LASER EYES': '#7fd0ff' };
const colorOf = (name) => (Object.hasOwn(COLORS, name) ? COLORS[name] : '#4aa8ff');
const POINTS = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' };
const _screen = [0, 0];

/** Blood splatter around the screen edges, painted once. */
function bloodTexture() {
  const c = document.createElement('canvas');
  c.width = 640; c.height = 360;
  const g = c.getContext('2d');
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const blot = (x, y, r, a) => {
    const f = g.createRadialGradient(x, y, 0, x, y, r);
    f.addColorStop(0, `rgba(105,3,0,${a})`); f.addColorStop(0.6, `rgba(130,6,0,${a * 0.55})`); f.addColorStop(1, 'rgba(130,6,0,0)');
    g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  };
  for (let i = 0; i < 150; i++) {
    const t = rnd() * Math.PI * 2, k = 0.92 + rnd() * 0.35;
    const x = 320 + Math.max(-1, Math.min(1, Math.cos(t) * 1.35)) * 320 * k, y = 180 + Math.max(-1, Math.min(1, Math.sin(t) * 1.35)) * 180 * k;
    blot(x, y, 14 + rnd() * 58, 0.25 + rnd() * 0.5);
    for (let j = 0; j < 4; j++) blot(x + (320 - x) * rnd() * 0.22, y + (180 - y) * rnd() * 0.22, 1.5 + rnd() * 5, 0.75);
  }
  return c.toDataURL();
}

export class HUD {
  constructor() {
    this.el = $('hud');
    this.map = $('minimap').getContext('2d');
    this.compass = $('compass').getContext('2d');
    this.prompt = { reload: 'PRESS R TO RELOAD' };
    $('vignette').style.setProperty('--blood', `url("${bloodTexture()}")`);
    this.cache = {}; // what the page already has, by property and element id
    this.vars = {};
    this.scoreShown = null; this.scoreText = '';
    this.numbers = [];
    this.tags = new Map();
    this.reset();
  }

  reset() {
    for (const id of ['toasts', 'feed', 'numbers', 'indicators', 'popups']) $(id).innerHTML = '';
    this.numbers = []; this.indicators = [];
    this.bannerT = 0; this.markT = 0; this.vignette = 0; this.flashT = 0; this.calloutT = 0; this.scanT = 0;
    this.danger('');
    $('banner').classList.remove('show');
    $('overcharge').classList.remove('on');
    $('hud').classList.remove('charged');
  }

  set(id, value, prop = 'textContent') {
    const cache = (this.cache[prop] ||= {});
    if (cache[id] === value) return;
    cache[id] = value;
    if (prop === 'textContent' || prop === 'innerHTML' || prop === 'className') $(id)[prop] = value;
    else $(id).style[prop] = value;
  }

  /** The same for a CSS custom property. */
  setVar(id, name, value) {
    if (this.vars[name] === value) return;
    this.vars[name] = value;
    $(id).style.setProperty(name, value);
  }

  objective(text) { this.set('objective-text', text); }

  /** The warning over the crosshair: '', 'shell' or 'mg'. */
  danger(kind) {
    this.set('danger', kind === 'shell' ? 'INCOMING — MOVE!' : kind === 'mg' ? 'MG FIRE — GET TO COVER' : '');
    this.set('danger', kind, 'className');
  }

  banner(title, sub) {
    $('banner').querySelector('h2').textContent = title;
    $('banner').querySelector('p').textContent = sub;
    $('banner').classList.add('show');
    this.bannerT = 3;
  }

  push(listId, html, cls, life, max) {
    const d = document.createElement('div');
    d.className = cls; d.innerHTML = html;
    const list = $(listId);
    list.appendChild(d);
    while (list.children.length > max) list.firstChild.remove();
    setTimeout(() => d.remove(), life);
  }

  toast(name, text, bad = false) { this.push('toasts', `<b>${name}</b> ${text}`, bad ? 'toast bad' : 'toast', 3400, 4); }
  /** Chatter, rate limited. */
  callout(name, text) { if (this.calloutT <= 0) { this.calloutT = 2.5; this.toast(name, text); } }
  /** Kill feed line: killer, weapon, optional headshot, victim. */
  kill(killer, victim, { head = false, ally = false } = {}) {
    const color = ally ? colorOf(killer) : '#ffc43a';
    const middle = ally ? '<span class="sep">▸</span>' : `${RIFLE}${head ? HEAD : ''}`;
    this.push('feed', `<b style="color:${color}">${killer}</b>${middle}<em>${victim}</em>`, `entry${ally ? ' ally' : ' mine'}${head ? ' headshot' : ''}`, 4200, 5);
  }

  /** "+100" near the crosshair. */
  popup(points, label = '', cls = '') {
    const text = typeof points === 'number' ? `+${points}` : points;
    this.push('popups', `<b>${text}</b>${label ? `<small>${label}</small>` : ''}`, `popup ${cls}`, 1300, 3);
  }

  hitmarker(kill, head) {
    const m = $('hitmarker');
    // a kill confirm is never downgraded by the next stray hit
    if (this.markT > 0.2 && m.classList.contains('kill') && !kill) return;
    m.className = '';
    void m.offsetWidth; // restart the pop animation
    m.className = [kill && 'kill', head && 'head'].filter(Boolean).join(' ') || 'body';
    this.markT = kill ? 0.45 : head ? 0.24 : 0.14;
    this.set('hitmarker', '1', 'opacity');
  }

  damageNumber(point, amount, head) {
    const el = document.createElement('span');
    el.textContent = amount; if (head) el.className = 'head';
    $('numbers').appendChild(el);
    this.numbers.push({ el, p: point.clone(), t: 0.75, dx: (Math.random() - 0.5) * 30 });
    if (this.numbers.length > 24) this.numbers.shift().el.remove();
  }

  /** `heavy` (a nest or a shell) floods the screen red and leaves a thicker pointer to where it came from. */
  hurt(from, heavy = false) {
    this.vignette = Math.min(1, this.vignette + (heavy ? 0.75 : 0.4));
    if (heavy) this.flashT = 0.32;
    const el = document.createElement('i');
    if (heavy) el.className = 'heavy';
    $('indicators').appendChild(el);
    this.indicators.push({ el, from: from.clone(), t: 1.1 });
    if (this.indicators.length > 6) this.indicators.shift().el.remove();
  }

  /** Screen position of a world point, or null. The pair returned is reused by the next call. */
  project(p, camera) {
    _v.copy(p).project(camera);
    if (_v.z > 1 || Math.abs(_v.x) > 1.1 || Math.abs(_v.y) > 1.1) return null;
    _screen[0] = (_v.x * 0.5 + 0.5) * innerWidth; _screen[1] = (-_v.y * 0.5 + 0.5) * innerHeight;
    return _screen;
  }

  update(game, dt) {
    const p = game.player;
    this.calloutT -= dt;
    const hp = Math.ceil(p.hp);
    this.set('hp-num', String(hp));
    this.set('hp-fill', `${(p.hp / p.maxHp) * 100}%`, 'width');
    $('health').classList.toggle('low', hp < 35);
    this.set('ammo-mag', String(p.ammo));
    this.set('ammo-res', String(p.reserve));
    const low = p.ammo <= 8;
    $('ammo').classList.toggle('low', low);
    const empty = p.ammo === 0 && p.reserve === 0;
    const warn = !p.alive ? (p.downT > 0 ? `DOWN · BACK IN ${Math.ceil(p.downT)}s` : '') : p.reloading ? 'RELOADING' : empty ? 'NO AMMO' : low && p.reserve > 0 ? this.prompt.reload : low ? 'LOW AMMO' : '';
    this.set('reload-prompt', warn, 'innerHTML');
    this.set('reload-prompt', p.reloading ? 'busy' : warn ? 'flash' : '', 'className');
    this.setVar('reload-prompt', '--p', p.reloadProgress.toFixed(3));
    this.set('kills', String(game.kills));
    if (game.score !== this.scoreShown) this.scoreText = (this.scoreShown = game.score).toLocaleString('en-US'); // costly to format
    this.set('score', this.scoreText);
    this.set('wave', game.wave > game.waveCount ? 'FINAL ASSAULT' : game.wave === 0 ? 'STAND BY' : `WAVE ${game.wave} / ${game.waveCount}`);

    const core = game.core;
    this.set('corebar', game.phase === 'core' ? 'block' : 'none', 'display');
    if (game.phase === 'core') this.set('core-fill', `${((core.hp / core.maxHp) * 100).toFixed(1)}%`, 'width');

    const pct = Math.floor(game.decrypt);
    this.set('decrypt-num', `${pct}%`);
    this.set('decrypt-fill', `${game.decrypt.toFixed(1)}%`, 'width');
    $('decrypt').classList.toggle('high', pct >= 60);
    $('decrypt').classList.toggle('critical', pct >= 85);
    const charged = p.overcharged && p.alive;
    $('overcharge').classList.toggle('on', charged);
    this.el.classList.toggle('charged', charged);
    if (charged) {
      this.set('overcharge-fill', `${((p.overT / OVERCHARGE.time) * 100).toFixed(1)}%`, 'width');
      this.set('overcharge-num', `${p.overT.toFixed(1)}s`);
    }

    const gap = 5 + Math.max(0, p.spread) * 18 + p.bloom * 20;
    this.setVar('crosshair', '--gap', `${gap.toFixed(1)}px`);
    this.set('crosshair', String(p.alive ? clamp(1 - p.ads * 1.6, 0, 1) * (p.sprinting ? 0.25 : 1) : 0), 'opacity');
    this.markT -= dt;
    this.set('hitmarker', this.markT > 0 ? '1' : '0', 'opacity');

    this.bannerT -= dt;
    if (this.bannerT <= 0) $('banner').classList.remove('show');

    this.vignette = Math.max(0, this.vignette - dt * 0.9);
    this.flashT = Math.max(0, (this.flashT || 0) - dt);
    this.set('hitflash', (this.flashT * 2.4).toFixed(2), 'opacity');
    const hurt = p.alive ? Math.pow(clamp((80 - p.hp) / 70, 0, 1), 1.1) : 1;
    const beat = p.alive && p.hp < 35 ? 0.08 * Math.sin(game.time * 7) : 0;
    this.set('vignette', clamp(this.vignette * 0.85 + hurt + beat, 0, 1).toFixed(2), 'opacity');

    retain(this.indicators, (i) => {
      i.t -= dt;
      const dx = i.from.x - p.pos.x, dz = i.from.z - p.pos.z;
      const ang = Math.atan2(dx * Math.cos(p.yaw) - dz * Math.sin(p.yaw), -dx * Math.sin(p.yaw) - dz * Math.cos(p.yaw));
      i.el.style.transform = `rotate(${ang}rad)`;
      i.el.style.opacity = clamp(i.t, 0, 1);
      if (i.t <= 0) { i.el.remove(); return false; }
      return true;
    });

    retain(this.numbers, (n) => {
      n.t -= dt;
      const s = this.project(n.p, game.camera);
      if (s) n.el.style.transform = `translate(${s[0] + n.dx}px, ${s[1] - (0.75 - n.t) * 60}px)`;
      n.el.style.opacity = s ? clamp(n.t * 2.5, 0, 1) : 0;
      if (n.t <= 0) { n.el.remove(); return false; }
      return true;
    });

    // online players take over teammate slots, so tags come and go
    this.tags.forEach((tag, t) => { if (!game.teammates.includes(t)) { tag.remove(); this.tags.delete(t); } });
    for (const t of game.teammates) {
      let tag = this.tags.get(t);
      if (!tag) {
        tag = document.createElement('div'); tag.className = 'tag';
        tag.innerHTML = '<span></span><div><i></i></div>';
        tag.shown = {}; // what the page already has
        $('tags').appendChild(tag); this.tags.set(t, tag);
      }
      const dist = p.pos.distanceTo(t.pos);
      const s = this.project(_v.set(t.pos.x, t.pos.y + (t.alive ? 1.88 : 0.9), t.pos.z), game.camera);
      const was = tag.shown, display = s ? 'block' : 'none';
      if (was.display !== display) tag.style.display = was.display = display;
      if (!s) continue;
      const transform = `translate(${s[0]}px, ${s[1]}px) translate(-50%,-100%) scale(${clamp(11 / (dist + 4), 0.65, 1)})`;
      if (was.transform !== transform) tag.style.transform = was.transform = transform;
      const label = t.alive ? t.name : `${t.name} · DOWN ${Math.ceil(t.downT)}s`;
      if (was.label !== label) tag.firstChild.textContent = was.label = label;
      const health = `${(t.hp / t.maxHp) * 100}%`;
      if (was.health !== health) tag.lastChild.firstChild.style.width = was.health = health;
      tag.classList.toggle('down', !t.alive);
      tag.classList.toggle('human', !!t.human);
    }
    this.scan(game, dt);
    this.minimap(game);
    this.heading(game);
  }

  /** Marks machines the player can currently see, for the minimap. */
  scan(game, dt) {
    this.scanT -= dt;
    if (this.scanT > 0) return;
    this.scanT = 0.15;
    const p = game.player, eye = p.eyePos(_eye), fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw);
    for (const e of game.enemies) {
      const dx = e.pos.x - p.pos.x, dz = e.pos.z - p.pos.z, d = Math.hypot(dx, dz) || 1;
      if (d < 50 && (dx * fx + dz * fz) / d > 0.5 && game.world.collision.visible(eye, e.center(_chest))) e.pingT = Math.max(e.pingT, 0.6);
    }
  }

  heading(game) {
    const g = this.compass, p = game.player, W = 720, H = 52, span = 120;
    const here = (((-p.yaw * 180) / Math.PI) % 360 + 360) % 360;
    const x = (deg) => W / 2 + ((((deg - here) % 360) + 540) % 360 - 180) * (W / span);
    g.clearRect(0, 0, W, H);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let d = 0; d < 360; d += 15) {
      const px = x(d);
      if (px < 0 || px > W) continue;
      g.globalAlpha = 1 - Math.pow(Math.abs(px - W / 2) / (W / 2), 3);
      g.fillStyle = '#f2ece2';
      if (POINTS[d]) { g.font = d % 90 ? 'bold 20px sans-serif' : 'bold 28px sans-serif'; g.fillText(POINTS[d], px, 20); } else { g.fillRect(px - 1, 14, 2, 12); }
    }
    g.globalAlpha = 1;
    if (game.area && !game.reached) {
      const [ax, az] = game.area.at;
      const px = clamp(x((Math.atan2(ax - p.pos.x, p.pos.z - az) * 180) / Math.PI), 12, W - 12);
      g.fillStyle = '#ffd34a';
      g.beginPath(); g.moveTo(px - 9, 33); g.lineTo(px + 9, 33); g.lineTo(px, 49); g.fill();
    }
    if (game.core.alive) {
      const px = clamp(x((Math.atan2(game.core.pos.x - p.pos.x, p.pos.z - game.core.pos.z) * 180) / Math.PI), 12, W - 12);
      g.fillStyle = game.core.shielded ? '#4a8dff' : '#ff2a1a';
      g.beginPath(); g.moveTo(px, 34); g.lineTo(px + 8, 42); g.lineTo(px, 50); g.lineTo(px - 8, 42); g.fill();
    }
    g.fillStyle = '#f7931a'; g.fillRect(W / 2 - 1.5, 0, 3, 9);
  }

  /** Pulsing gold ring on the minimap at the next area, pinned to the rim while it is out of range. */
  areaPing(game, S, scale) {
    const g = this.map, p = game.player, [ax, az] = game.area.at;
    const dx = (ax - p.pos.x) * scale, dz = (az - p.pos.z) * scale;
    const c = Math.cos(p.yaw), s = Math.sin(p.yaw);
    const k = Math.min(1, (S / 2 - 15) / (Math.hypot(dx, dz) || 1));
    const x = S / 2 + (dx * c - dz * s) * k, y = S / 2 + (dx * s + dz * c) * k;
    const t = (game.time * 1.3) % 1;
    const ring = (r, width, alpha) => { g.globalAlpha = alpha; g.lineWidth = width; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke(); };
    g.strokeStyle = g.fillStyle = '#ffd34a';
    ring(9, 3.5, 1);
    ring(9 + t * 13, 2.5, 1 - t);
    g.globalAlpha = 1;
    g.beginPath(); g.arc(x, y, 3.5, 0, Math.PI * 2); g.fill();
  }

  minimap(game) {
    const g = this.map, p = game.player, S = 180, scale = 2.3;
    g.clearRect(0, 0, S, S);
    g.save();
    g.beginPath(); g.arc(S / 2, S / 2, S / 2 - 2, 0, Math.PI * 2); g.clip();
    g.fillStyle = 'rgba(14,12,11,.72)'; g.fillRect(0, 0, S, S);
    g.translate(S / 2, S / 2); g.rotate(p.yaw); g.scale(scale, scale); g.translate(-p.pos.x, -p.pos.z);
    g.fillStyle = 'rgba(160,140,120,.42)';
    const { blocks, water } = game.world.minimap;
    for (const [x, z, w, d] of blocks) g.fillRect(x - w / 2, z - d / 2, w, d);
    g.fillStyle = 'rgba(50,120,150,.5)';
    for (const [x, z, w, d] of water) g.fillRect(x - w / 2, z - d / 2, w, d);
    g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1; g.strokeRect(BOUNDS.minX, BOUNDS.minZ, BOUNDS.maxX - BOUNDS.minX, BOUNDS.maxZ - BOUNDS.minZ);
    const dot = (x, z, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, z, r, 0, Math.PI * 2); g.fill(); };
    const { x: cx, z: cz } = game.core.pos;
    dot(cx, cz, 3.4, game.core.shielded ? '#4a8dff' : '#ff2a1a');
    dot(cx, cz, 1.8, game.core.alive ? '#ff2a1a' : '#444');
    // machines show when firing or in view; the last stragglers are always marked so nobody has to hunt
    const sweep = game.phase === 'wave' && !game.queue.length && game.enemies.length <= 2;
    for (const e of game.enemies) {
      const a = sweep ? 1 : clamp(e.pingT / 0.6, 0, 1);
      if (a <= 0) continue;
      g.globalAlpha = a;
      dot(e.pos.x, e.pos.z, e.kind === 'elite' ? 3 : e.kind === 'sentinel' ? 2.4 : 1.6, '#ff3526');
    }
    g.globalAlpha = 1;
    for (const t of game.teammates) dot(t.pos.x, t.pos.z, 1.4, t.alive ? (t.def.name === 'SATOSHI' ? '#ffc43a' : '#4aa8ff') : '#777');
    for (const k of game.pickups) {
      const { x, z } = k.mesh.position;
      g.fillStyle = k.type === 'qubit' ? '#5ff0ff' : '#ffd36a';
      if (k.type !== 'qubit') { g.fillRect(x - 0.7, z - 0.7, 1.4, 1.4); continue; }
      g.beginPath(); g.moveTo(x, z - 2.2); g.lineTo(x + 2.2, z); g.lineTo(x, z + 2.2); g.lineTo(x - 2.2, z); g.fill();
    }
    g.restore();
    if (game.area && (game.phase === 'intermission' ? game.wave > 0 : !game.reached)) this.areaPing(game, S, scale);
    g.fillStyle = '#fff';
    g.beginPath(); g.moveTo(S / 2, S / 2 - 7); g.lineTo(S / 2 + 5, S / 2 + 5); g.lineTo(S / 2, S / 2 + 2); g.lineTo(S / 2 - 5, S / 2 + 5); g.fill();
    g.strokeStyle = 'rgba(247,147,26,.8)'; g.lineWidth = 2; g.beginPath(); g.arc(S / 2, S / 2, S / 2 - 2, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#f7931a'; g.font = 'bold 12px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('N', S / 2 + Math.sin(p.yaw) * 78, S / 2 - Math.cos(p.yaw) * 78);
  }
}
