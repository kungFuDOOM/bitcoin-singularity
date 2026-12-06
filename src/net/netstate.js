// What travels between host and guests: the host packs its Game into a compact snapshot
// about 20 times a second, guests send their commands, and each side checks everything it
// receives before using it. Nothing from another player is trusted: numbers are clamped to
// sane ranges, only known types and names are accepted, lists and strings are capped, and
// text that may reach the page has markup characters removed.
import { TYPES } from '../entities/enemy.js';
import { SQUAD } from '../entities/teammate.js';
import { cleanName } from './profileName.js';
import { WAVE_COUNT } from '../game/waves.js';
import { isMap } from '../world/mapIds.js';

const r1 = (v) => Math.round(v * 10) / 10;
const r2 = (v) => Math.round(v * 100) / 100;
const r3 = (v) => Math.round(v * 1000) / 1000;
export const v3 = (v) => [r2(v.x), r2(v.y), r2(v.z)];
/** An event's arguments as they go on the wire. */
export const wire = (args) => args.map((v) => (v && v.isVector3 ? v3(v) : v ?? 0));
export const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export const STATES = ['title', 'playing', 'won', 'lost'];
export const PHASES = ['intermission', 'wave', 'core', 'victory', 'defeat', 'cracked'];
const SOUNDS = new Set(['hit', 'headshot', 'kill', 'hurt', 'overcharge', 'pickup']);
const POPUP_CLASSES = new Set(['', 'ammo', 'quantum', 'headshot']);

// ---------- guest -> host ----------

const SPRINT = 1, CROUCH = 2, FIRE = 4, ADS = 8;
const JUMP = 1, RELOAD = 2, PRESSED = 4, SLIDE = 8;

export function packInput(n, c, edges, yaw, pitch, rt) {
  return {
    t: 'i', n, f: r2(c.forward), s: r2(c.strafe), y: r3(wrapAngle(yaw)), p: r3(pitch), rt: r3(rt),
    b: (c.sprint ? SPRINT : 0) | (c.crouch ? CROUCH : 0) | (c.fire ? FIRE : 0) | (c.ads ? ADS : 0),
    e: (edges.jump ? JUMP : 0) | (edges.reload ? RELOAD : 0) | (edges.firePressed ? PRESSED : 0) | (edges.crouchPressed ? SLIDE : 0),
  };
}

/** A guest's command, or null if anything about it is off. */
export function cleanInput(m) {
  for (const k of ['n', 'f', 's', 'y', 'p', 'rt', 'b', 'e']) if (typeof m[k] !== 'number' || !Number.isFinite(m[k])) return null;
  if (Math.abs(m.y) > 100) return null;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const b = m.b & 15, e = m.e & 15;
  return {
    n: clamp(Math.floor(m.n), 0, 1e9), f: clamp(m.f, -1, 1), s: clamp(m.s, -1, 1), y: wrapAngle(m.y), p: clamp(m.p, -1.5, 1.5), rt: clamp(m.rt, 0, 1e7),
    sprint: !!(b & SPRINT), crouch: !!(b & CROUCH), fire: !!(b & FIRE), ads: !!(b & ADS),
    edges: { jump: !!(e & JUMP), reload: !!(e & RELOAD), firePressed: !!(e & PRESSED), crouchPressed: !!(e & SLIDE) },
  };
}

// ---------- host -> guest ----------

// The wallet bit only draws a lobby badge. It is a player's own unproven claim: nothing is
// verified between peers, so never trust it for anything.
const humanFlags = (p) => (p.crouching ? 1 : 0) | (p.slideT > 0 ? 2 : 0) | (p.walletBadge ? 4 : 0);

/** The part of a snapshot every guest gets. */
export function packWorld(g, hostName, state, objective, pickupId) {
  const p = g.player;
  return {
    t: 's', st: state, mp: g.map.id, m: g.match, tm: r3(g.time), w: g.wave, ph: g.phase, tr: r1(g.timer || 0), q: g.queue.length,
    k: g.kills, sc: g.score, hd: g.headshots, dc: r2(g.decrypt), co: [Math.round(g.core.hp), g.core.shielded ? 1 : 0], re: g.reached ? 1 : 0, ob: objective,
    H: [hostName, ...v3(p.pos), r3(p.aimYaw), Math.ceil(p.hp), humanFlags(p), r1(p.downT)],
    T: g.teammates.map((t) => [
      t.human ? t.name : 0, ...v3(t.pos), r3(t.human ? t.aimYaw : t.yaw), Math.ceil(t.hp), t.human ? humanFlags(t) : 0, r1(t.downT || 0),
    ]),
    E: g.enemies.map((e) => [e.id, e.kind, ...v3(e.pos), r3(e.yaw), Math.round(e.hp), Math.round(e.maxHp), r2(Math.max(0, e.spawnT)), e.armored ? 1 : 0]),
    P: g.pickups.map((k) => [pickupId(k), k.type === 'qubit' ? 1 : 0, ...v3(k.mesh.position), r1(Math.min(9999, k.life)), k.mesh.scale.x > 1.1 ? 1 : 0]),
  };
}

/** The part of a snapshot about the receiving guest's own player. */
export function packMe(t, now) {
  return [
    t.seq, r3(Math.min(2, (now - t.heardAt) / 1000)), ...v3(t.pos), Math.ceil(t.hp), t.ammo, t.reserve,
    t.reloading ? 1 : 0, r2(t.overT), r1(t.downT), t.respawns,
    t.tally.kills, t.tally.waves, // this guest's own, for their player stats
  ];
}

// ---------- checking what a host sends ----------

const num = (v, lo, hi, d = 0) => { v = Number(v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
const int = (v, lo, hi, d = 0) => Math.round(num(v, lo, hi, d));
const str = (v, max) => (typeof v === 'string' ? v.replace(/[<>&]/g, '').slice(0, max) : '');
const list = (v, max) => (Array.isArray(v) ? v.slice(0, max) : []);
// comfortably beyond the map (see world/layout.js), plus the reach of a shot fired along it
const pos = (v) => num(v, -600, 600);
const point = (a) => (Array.isArray(a) ? [pos(a[0]), pos(a[1]), pos(a[2])] : null);
const own = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);

/** A snapshot, or null if it isn't one. */
export function cleanSnapshot(s) {
  if (!s || !STATES.includes(s.st) || !PHASES.includes(s.ph)) return null;
  if (!Array.isArray(s.H) || !Array.isArray(s.T) || s.T.length !== SQUAD.length || !s.T.every(Array.isArray) || !Array.isArray(s.me)) return null;
  const h = s.H, me = s.me, co = list(s.co, 2);
  return {
    st: s.st, mp: isMap(s.mp) ? s.mp : null, m: int(s.m, 0, 1e9), tm: num(s.tm, 0, 1e7), w: int(s.w, 0, WAVE_COUNT + 1), ph: s.ph, tr: num(s.tr, 0, 1e5), q: int(s.q, 0, 100),
    k: int(s.k, 0, 1e7), sc: int(s.sc, 0, 1e9), hd: int(s.hd, 0, 1e7), dc: num(s.dc, 0, 100), co: [num(co[0], 0, 1e6), co[1] ? 1 : 0], re: !!s.re, ob: str(s.ob, 120),
    H: { name: cleanName(h[0], 'HOST'), x: pos(h[1]), y: pos(h[2]), z: pos(h[3]), yaw: num(h[4], -1e4, 1e4), hp: num(h[5], 0, 100), flags: int(h[6], 0, 7), downT: num(h[7], 0, 60) },
    T: s.T.map((r, i) => {
      const human = !!r[0];
      return { human, name: human ? cleanName(r[0]) : SQUAD[i].name, x: pos(r[1]), y: pos(r[2]), z: pos(r[3]), yaw: num(r[4], -1e4, 1e4), hp: num(r[5], 0, 150), flags: int(r[6], 0, 7), downT: num(r[7], 0, 60) };
    }),
    me: {
      seq: int(me[0], 0, 1e9), age: num(me[1], 0, 2), x: pos(me[2]), y: pos(me[3]), z: pos(me[4]), hp: num(me[5], 0, 100), ammo: int(me[6], 0, 30),
      reserve: int(me[7], 0, 270), reloading: !!me[8], overT: num(me[9], 0, 10), downT: num(me[10], 0, 60), respawns: int(me[11], 0, 1e9),
      kills: int(me[12], 0, 1e5), waves: int(me[13], 0, WAVE_COUNT),
    },
    E: list(s.E, 40).filter((r) => Array.isArray(r) && own(TYPES, r[1])).map((r) => ({
      id: int(r[0], 1, 1e9), type: r[1], x: pos(r[2]), y: pos(r[3]), z: pos(r[4]), yaw: num(r[5], -1e4, 1e4), hp: num(r[6], 0, 5000), maxHp: num(r[7], 1, 5000), spawnT: num(r[8], 0, 0.8), armored: !!r[9],
    })),
    P: list(s.P, 80).filter(Array.isArray).map((r) => ({ id: int(r[0], 1, 1e9), qubit: !!r[1], x: pos(r[2]), y: pos(r[3]), z: pos(r[4]), life: num(r[5], 0, 9999), crate: !!r[6] })),
  };
}

// Every event a host can send, with how to check it and the most of each per message.
const EVENTS = {
  shot: [40, (e) => [int(e[1], 0, 3), point(e[2]), !!e[3], point(e[4])]],
  ai: [24, (e) => [int(e[1], 0, 2), point(e[2]), point(e[3]), int(e[4], 0, 0xffffff), point(e[5])]],
  react: [60, (e) => [int(e[1], 1, 1e9), point(e[2]), point(e[3]), !!e[4]]],
  die: [40, (e) => [int(e[1], 1, 1e9), point(e[2]), !!e[3]]],
  bolt: [40, (e) => [point(e[1]), point(e[2]), num(e[3], 1, 100), !!e[4]]],
  jump: [10, (e) => [int(e[1], 1, 1e9), point(e[2])]],
  core: [24, (e) => [point(e[1])]],
  shield: [12, (e) => [point(e[1]), point(e[2])]],
  revive: [8, (e) => [point(e[1])]],
  qget: [4, (e) => [point(e[1])]],
  kill: [24, (e) => [int(e[1], -1, 3), SQUAD.some((d) => d.name === e[2]) ? e[2] : cleanName(e[2]), str(e[3], 20), !!e[4]]],
  banner: [3, (e) => [str(e[1], 60), str(e[2], 90)]],
  toast: [6, (e) => [str(e[1], 20), str(e[2], 100), !!e[3]]],
  wave: [1, (e) => [int(e[1], 1, WAVE_COUNT)]],
  stage: [3, (e) => (['break', 'core', 'victory', 'cracked', 'defeat'].includes(e[1]) ? [e[1]] : null)],
  // for the receiving guest only
  dmg: [20, (e) => [point(e[1]), int(e[2], 0, 999), !!e[3]]],
  mark: [20, (e) => [!!e[1], !!e[2]]],
  popup: [6, (e) => [typeof e[1] === 'number' ? int(e[1], 0, 1e6) : str(e[1], 12), str(e[2], 40), POPUP_CLASSES.has(e[3]) ? e[3] : '']],
  hurt: [24, (e) => [point(e[1]), !!e[2]]],
  // HASH BEACH: a nest laid on a lane, and a shell on its way
  mg: [8, (e) => [int(e[1], 0, 200), point(e[2]), point(e[3])]],
  shell: [16, (e) => [point(e[1]), num(e[2], 0.2, 6)]],
  snd: [24, (e) => (SOUNDS.has(e[1]) ? [e[1], point(e[2]), num(e[3], 0, 1.5, 1)] : null)],
};
// events whose points may legitimately be missing
const OPTIONAL = { shot: [3], ai: [4], snd: [1] };

export function cleanEvents(raw) {
  const out = [], count = {};
  for (const e of list(raw, 400)) {
    if (!Array.isArray(e) || !own(EVENTS, e[0])) continue;
    const [name] = e, [cap, check] = EVENTS[name];
    if ((count[name] = (count[name] || 0) + 1) > cap) continue;
    const args = check(e);
    if (!args || args.some((a, i) => a === null && !OPTIONAL[name]?.includes(i))) continue;
    out.push([name, ...args]);
  }
  return out;
}
