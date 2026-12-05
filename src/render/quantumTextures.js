import * as THREE from 'three';
import { toTexture, filterTexture } from './textures.js';

export const CYAN = [0.35, 2.4, 3.2];
export const VIOLET = [1.9, 0.55, 3.4];
export const GLYPH_CELLS = 4;

/** 4x4 atlas of code glyphs: hex digits, kets, a key and the coin mark. */
export function glyphAtlas() {
  const S = 128, c = document.createElement('canvas');
  c.width = c.height = S * GLYPH_CELLS;
  const g = c.getContext('2d');
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = g.strokeStyle = '#fff'; g.shadowColor = '#fff';
  const glyphs = ['0', '1', 'A', 'F', '7', 'E', '0x', '9C', 'key', '₿', 'ψ', '|0⟩', '|1⟩', '#', '3B', 'key'];
  glyphs.forEach((t, i) => {
    const x = (i % GLYPH_CELLS) * S + S / 2, y = ((i / GLYPH_CELLS) | 0) * S + S / 2;
    g.shadowBlur = 14;
    if (t === 'key') {
      g.lineWidth = 11;
      g.beginPath(); g.arc(x - 24, y, 20, 0, Math.PI * 2); g.stroke();
      g.fillRect(x - 5, y - 6, 56, 12);
      g.fillRect(x + 25, y, 10, 25); g.fillRect(x + 42, y, 10, 19);
    } else {
      g.font = `900 ${t.length > 2 ? 54 : t.length > 1 ? 70 : 96}px "Courier New", monospace`;
      g.fillText(t, x, y + 4);
      g.fillText(t, x, y + 4);
    }
  });
  return toTexture(c, { repeat: false });
}

/** Recolours the robot's red face art so Phase Drones read cyan at a glance. */
export function phaseFaceTextures(face, glow) {
  const recolour = (source, glowMap) => {
    const img = source.image, c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const g = c.getContext('2d');
    g.drawImage(img, 0, 0);
    const data = g.getImageData(0, 0, c.width, c.height), d = data.data;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], gr = d[i + 1], b = d[i + 2];
      if (glowMap) {
        const l = Math.max(r, gr, b);
        d[i] = l * 0.08; d[i + 1] = l * 0.78; d[i + 2] = l;
      } else if (r > gr * 1.35 && r > b * 1.35) {
        d[i] = gr * 0.4; d[i + 1] = r * 0.85; d[i + 2] = r;
      } else {
        // a cold violet cast over the metal
        d[i] = r * 0.82; d[i + 1] = gr * 0.8; d[i + 2] = Math.min(255, b * 1.18);
      }
    }
    g.putImageData(data, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.flipY = source.flipY;
    return filterTexture(t);
  };
  return { map: recolour(face, false), glow: recolour(glow, true) };
}
