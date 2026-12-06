import * as THREE from 'three';
import { seeded, TAU } from '../core/utils.js';
import { grounded, wet } from './surface.js';

function canvas(w, h = w) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

/** Tileable value noise fbm in [0,1]. */
function noiseField(size, seed, baseCells = 4, octaves = 5) {
  const rng = seeded(seed);
  const out = new Float32Array(size * size);
  let amp = 1, total = 0;
  for (let o = 0; o < octaves; o++) {
    const n = baseCells << o;
    const grid = new Float32Array(n * n).map(() => rng());
    for (let y = 0; y < size; y++) {
      const fy = (y / size) * n, iy = fy | 0, ty = fy - iy, sy = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < size; x++) {
        const fx = (x / size) * n, ix = fx | 0, tx = fx - ix, sx = tx * tx * (3 - 2 * tx);
        const x1 = (ix + 1) % n, y1 = (iy + 1) % n;
        const a = grid[iy * n + ix], b = grid[iy * n + x1], c = grid[y1 * n + ix], d = grid[y1 * n + x1];
        out[y * size + x] += amp * (a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy);
      }
    }
    total += amp; amp *= 0.55;
  }
  for (let i = 0; i < out.length; i++) out[i] /= total;
  return out;
}

/** Applies fine grain and large stains over a canvas. */
function grime(ctx, size, seed, { contrast = 0.55, grain = 26, stain = [30, 22, 16] } = {}) {
  const img = ctx.getImageData(0, 0, size, size), d = img.data;
  const big = noiseField(size, seed, 3, 6), blot = noiseField(size, seed + 7, 6, 4), rng = seeded(seed + 3);
  for (let i = 0; i < size * size; i++) {
    const shade = 1 + (big[i] - 0.5) * contrast * 2 + (rng() - 0.5) * (grain / 128);
    const s = Math.max(0, blot[i] - 0.56) * 3.2;
    for (let k = 0; k < 3; k++) d[i * 4 + k] = d[i * 4 + k] * shade * (1 - s) + stain[k] * s;
  }
  ctx.putImageData(img, 0, 0);
}

function crack(ctx, rng, size, len, width) {
  let x = rng() * size, y = rng() * size, a = rng() * TAU;
  ctx.lineWidth = width;
  ctx.beginPath(); ctx.moveTo(x, y);
  for (let i = 0; i < len; i++) {
    a += (rng() - 0.5) * 1.1;
    x += Math.cos(a) * 6; y += Math.sin(a) * 6;
    ctx.lineTo(x, y);
    if (rng() < 0.06) {
      ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y);
      a += rng() < 0.5 ? 1 : -1; ctx.lineWidth = Math.max(0.5, ctx.lineWidth * 0.7);
    }
  }
  ctx.stroke();
}

const filtered = new Set();
let anisotropy = 8;

/**
 * Keeps a texture's anisotropic filtering at the level the graphics tier asks for.
 * The renderer caps it at what the GPU supports.
 */
export function filterTexture(t) {
  t.anisotropy = anisotropy;
  filtered.add(t);
  return t;
}

/** A change uploads the textures again, so only the Low setting asks for a different level. */
export function setAnisotropy(level) {
  if (level === anisotropy) return;
  anisotropy = level;
  for (const t of filtered) { t.anisotropy = level; t.needsUpdate = true; }
}

/** Frees a texture for good (a map being thrown away). */
export function releaseTexture(t) {
  filtered.delete(t);
  t.dispose();
}

export function toTexture(c, { repeat = true, srgb = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return filterTexture(t);
}

function surface(size, seed, base, draw, grimeOpts) {
  const [c, ctx] = canvas(size);
  const rng = seeded(seed);
  ctx.fillStyle = base; ctx.fillRect(0, 0, size, size);
  draw?.(ctx, rng, size);
  grime(ctx, size, seed + 11, grimeOpts);
  const map = toTexture(c);
  const bump = toTexture(c, { srgb: false });
  return { map, bumpMap: bump };
}

function speckle(ctx, rng, size, count, colors, r0, r1) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[(rng() * colors.length) | 0];
    ctx.beginPath(); ctx.arc(rng() * size, rng() * size, r0 + rng() * (r1 - r0), 0, TAU); ctx.fill();
  }
}

export function makeMaterials() {
  const concrete = surface(512, 101, '#8d857b', (ctx, rng, s) => {
    speckle(ctx, rng, s, 900, ['#6f685f', '#a49b8f', '#5b554e'], 0.5, 2.2);
    ctx.strokeStyle = 'rgba(40,34,28,.55)';
    for (let i = 0; i < 2; i++) { ctx.fillStyle = 'rgba(40,34,28,.5)'; ctx.fillRect(0, i * 256, s, 3); ctx.fillRect(i * 256 + 90, 0, 2, s); }
    for (let i = 0; i < 14; i++) crack(ctx, rng, s, 8 + rng() * 22, 0.8 + rng() * 1.4);
    for (let i = 0; i < 26; i++) {
      const x = rng() * s, y = rng() * s, g = ctx.createLinearGradient(0, y, 0, y + 90);
      g.addColorStop(0, 'rgba(35,26,18,.35)'); g.addColorStop(1, 'rgba(35,26,18,0)');
      ctx.fillStyle = g; ctx.fillRect(x, y, 2 + rng() * 12, 90);
    }
    speckle(ctx, rng, s, 40, ['rgba(25,20,16,.8)'], 2, 5);
  });
  const brick = surface(512, 202, '#6a625a', (ctx, rng, s) => {
    const bw = 64, bh = 28.4444;
    for (let row = 0; row < 18; row++) for (let i = -1; i < 9; i++) {
      const x = i * bw + (row % 2) * 32, y = row * bh;
      const h = 10 + rng() * 14, l = 24 + rng() * 18;
      ctx.fillStyle = rng() < 0.04 ? '#3a332e' : `hsl(${h},${28 + rng() * 22}%,${l}%)`;
      ctx.fillRect(x + 2, y + 2, bw - 4, bh - 4);
    }
    ctx.strokeStyle = 'rgba(20,14,10,.7)';
    for (let i = 0; i < 7; i++) crack(ctx, rng, s, 20, 1.5);
  });
  const asphalt = surface(1024, 303, '#45423f', (ctx, rng, s) => {
    speckle(ctx, rng, s, 9000, ['#2d2b29', '#5e5a55', '#6d675f', '#383533'], 0.6, 2.4);
    ctx.strokeStyle = 'rgba(12,10,8,.75)';
    for (let i = 0; i < 40; i++) crack(ctx, rng, s, 15 + rng() * 50, 0.8 + rng() * 2);
    speckle(ctx, rng, s, 500, ['#7d746a', '#8a8177', '#55493d'], 1.5, 5);
  }, { contrast: 0.45, stain: [78, 64, 48] });
  const paving = surface(512, 313, '#7b746b', (ctx, rng, s) => {
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      ctx.fillStyle = `hsl(30,8%,${36 + rng() * 14}%)`; ctx.fillRect(x * 64 + 2, y * 64 + 2, 60, 60);
    }
    ctx.strokeStyle = 'rgba(25,20,16,.7)';
    for (let i = 0; i < 24; i++) crack(ctx, rng, s, 10 + rng() * 20, 1.4);
  }, { contrast: 0.5 });
  const rust = surface(256, 404, '#5a4334', (ctx, rng, s) => {
    speckle(ctx, rng, s, 260, ['#8a4b22', '#3b2a20', '#a0622f', '#2a2422', '#6d6a66'], 1, 9);
  }, { contrast: 0.7, grain: 40 });
  const cloth = surface(256, 505, '#9a8a66', (ctx, rng, s) => {
    ctx.fillStyle = 'rgba(60,50,32,.28)';
    for (let i = 0; i < s; i += 4) { ctx.fillRect(i, 0, 1, s); ctx.fillRect(0, i, s, 1); }
  }, { contrast: 0.4 });
  const metal = surface(256, 606, '#b8bcc2', (ctx, rng, s) => {
    for (let i = 0; i < 220; i++) {
      ctx.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,.16)' : 'rgba(30,32,36,.18)';
      ctx.fillRect(rng() * s, rng() * s, 4 + rng() * 40, 1);
    }
  }, { contrast: 0.2, grain: 12, stain: [70, 60, 52] });

  const std = (tex, o = {}) => new THREE.MeshStandardMaterial({
    map: tex.map, bumpMap: tex.bumpMap, bumpScale: 2.2, roughness: 0.92, metalness: 0.02, vertexColors: true, ...o,
  });
  const mats = {
    textures: { concrete, brick, asphalt, paving, rust, cloth, metal },
    concrete: std(concrete),
    brick: std(brick),
    asphalt: std(asphalt, { roughness: 0.82, bumpScale: 2.6 }),
    paving: std(paving),
    rust: std(rust, { roughness: 0.7, metalness: 0.45 }),
    cloth: std(cloth, { roughness: 1, bumpScale: 1.5 }),
    steel: std(metal, { roughness: 0.42, metalness: 0.85, color: 0x777a80 }),
    char: new THREE.MeshStandardMaterial({ color: 0x151210, roughness: 0.95, vertexColors: true }),
    ember: new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 0.9, 0.18), vertexColors: true }),
  };
  for (const k of ['concrete', 'brick', 'rust', 'cloth', 'steel']) grounded(mats[k]);
  wet(mats.asphalt);
  wet(mats.paving);
  return mats;
}

/** Rippled, pebbly sand for the beach. Made when that map is, and freed with it. */
export function sandSurface() {
  return surface(1024, 707, '#a09a8b', (ctx, rng, s) => {
    speckle(ctx, rng, s, 21000, ['#837d70', '#b6b0a0', '#767166', '#c6c1b2'], 0.6, 2);
    speckle(ctx, rng, s, 420, ['#5a5750', '#d2cdbd', '#665f53', '#aea998'], 1.6, 4.5);
    // wind ripples: long, slightly wandering crests, each a pale lip over a dark lee
    for (let y = 10; y < s; y += 30) {
      const phase = rng() * 6, amp = 4 + rng() * 5, wob = 2 + rng() * 2;
      ctx.lineWidth = 3 + rng() * 3;
      ctx.strokeStyle = 'rgba(78,72,62,.3)';
      ctx.beginPath();
      for (let x = 0; x <= s; x += 12) ctx.lineTo(x, y + Math.sin((x / s) * TAU * wob + phase) * amp);
      ctx.stroke();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = 'rgba(226,220,200,.22)';
      ctx.beginPath();
      for (let x = 0; x <= s; x += 12) ctx.lineTo(x, y - 3 + Math.sin((x / s) * TAU * wob + phase) * amp);
      ctx.stroke();
    }
    // shell grit and the odd pebble, with a shadow on one side
    for (let i = 0; i < 90; i++) {
      const x = rng() * s, y = rng() * s, r = 1.5 + rng() * 3.5;
      ctx.fillStyle = 'rgba(40,32,22,.28)'; ctx.beginPath(); ctx.ellipse(x + 1.5, y + 1.5, r * 1.1, r * 0.8, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = ['#7c7466', '#b7aa90', '#92877a', '#d6ccb5'][(rng() * 4) | 0];
      ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.75, rng() * 3, 0, TAU); ctx.fill();
    }
  }, { contrast: 0.3, grain: 30, stain: [88, 82, 70] });
}

/** Smooth tiling noise used as a mask by surface shaders. */
export function valueNoiseTexture(size = 256) {
  const [c, ctx] = canvas(size);
  const n = noiseField(size, 1201, 4, 5), img = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) img.data.set([n[i] * 255, n[i] * 255, n[i] * 255, 255], i * 4);
  ctx.putImageData(img, 0, 0);
  return toTexture(c, { srgb: false });
}

/** A ragged tongue of flame, hot at the root. */
export function flameTexture() {
  const size = 128, [c, ctx] = canvas(size);
  const n = noiseField(size, 1307, 5, 4), img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x;
    const v = 1 - y / size; // 0 at the foot, 1 at the tip
    const wob = (n[(y * size + ((x + 40) % size))] - 0.5) * 0.5;
    const half = 0.36 * Math.sin(Math.PI * Math.min(1, v * 0.78 + 0.2)) * (1 - v * 0.55);
    const edge = 1 - Math.abs(x / size - 0.5 + wob * v) / Math.max(0.02, half);
    const a = Math.max(0, Math.min(1, edge * 1.7)) * Math.min(1, v * 5) * Math.min(1, (1 - v) * 2.6) * Math.max(0, Math.min(1, (n[i] - 0.22) * 2.6));
    const heat = 190 + 65 * Math.max(0, Math.min(1, edge * (1 - v) * 1.6));
    img.data.set([255, heat, heat * 0.75, a * 255], i * 4);
  }
  ctx.putImageData(img, 0, 0);
  return toTexture(c, { repeat: false });
}

export function radialTexture(stops, size = 128) {
  const [c, ctx] = canvas(size);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [at, col] of stops) g.addColorStop(at, col);
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  return toTexture(c, { repeat: false });
}

export function smokeTexture() {
  const size = 128, [c, ctx] = canvas(size);
  const n = noiseField(size, 909, 4, 4), img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x, r = Math.hypot(x - 64, y - 64) / 64;
    const a = Math.max(0, 1 - r) ** 1.3 * Math.max(0, (n[i] - 0.25) * 2.2);
    const v = 170 + n[i] * 85;
    img.data.set([v, v, v, Math.min(255, a * 330)], i * 4);
  }
  ctx.putImageData(img, 0, 0);
  return toTexture(c, { repeat: false });
}

export function bulletHoleTexture() {
  const [c, ctx] = canvas(64);
  const rng = seeded(77);
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(0,0,0,.95)'); g.addColorStop(0.25, 'rgba(10,8,6,.85)');
  g.addColorStop(0.5, 'rgba(60,50,40,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  ctx.strokeStyle = 'rgba(0,0,0,.6)';
  for (let i = 0; i < 6; i++) crack(ctx, rng, 64, 4, 1);
  return toTexture(c, { repeat: false });
}

/** Back side of the mascot coin: embossed ₿. */
export function coinBackTexture() {
  const s = 512, [c, ctx] = canvas(s);
  const g = ctx.createRadialGradient(200, 180, 40, 256, 256, 280);
  g.addColorStop(0, '#ffb62e'); g.addColorStop(1, '#d97f0c');
  ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  ctx.lineWidth = 30; ctx.strokeStyle = '#f2b937';
  ctx.beginPath(); ctx.arc(256, 256, 238, 0, TAU); ctx.stroke();
  ctx.lineWidth = 6; ctx.strokeStyle = '#9c5d08';
  for (const r of [222, 200]) { ctx.beginPath(); ctx.arc(256, 256, r, 0, TAU); ctx.stroke(); }
  ctx.fillStyle = '#f6cb55';
  for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU; ctx.beginPath(); ctx.arc(256 + Math.cos(a) * 211, 256 + Math.sin(a) * 211, 5, 0, TAU); ctx.fill(); }
  ctx.save(); ctx.translate(256, 266); ctx.rotate(0.2);
  ctx.font = '900 300px Arial, Helvetica, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const bars = (dx, dy, col) => {
    ctx.fillStyle = col;
    ctx.lineWidth = 16; ctx.strokeStyle = col; ctx.strokeText('B', dx, dy);
    ctx.fillText('B', dx, dy);
    for (const x of [-46, 8]) { ctx.fillRect(x + dx, -150 + dy, 28, 46); ctx.fillRect(x + dx, 100 + dy, 28, 46); }
  };
  bars(12, 14, '#6e3c02'); bars(-4, -4, '#fff2bd'); ctx.lineWidth = 0; bars(2, 2, '#e9a21c'); ctx.fillStyle = '#ffd75e'; ctx.fillText('B', 0, 0); for (const x of [-46, 8]) { ctx.fillRect(x, -150, 28, 46); ctx.fillRect(x, 100, 28, 46); }
  ctx.restore();
  return toTexture(c, { repeat: false });
}
