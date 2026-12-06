// The invented insignia of the beach machine army (HASH BEACH only): a white disc on red
// cloth with a black gear. The gear is a solid eight-tooth cog around a square microchip
// with pin traces to either side. One texture is drawn once and shared by every armband
// and every banner.
import * as THREE from 'three';

let shared = null;

/** The red cloth with the disc and the gear, drawn once into a canvas texture. */
export function insigniaTexture() {
  if (shared) return shared;
  // drawn in a 256-unit space onto a canvas four times that, so the edges stay crisp up close
  const S = 256, K = 4, c = document.createElement('canvas');
  c.width = c.height = S * K;
  const g = c.getContext('2d'), mid = S / 2;
  g.scale(K, K);
  g.fillStyle = '#b01018';
  g.fillRect(0, 0, S, S);
  g.fillStyle = '#7e0a10'; // a darker hem at the edges, so the cloth is not flat
  g.fillRect(0, 0, S, 6); g.fillRect(0, S - 6, S, 6); g.fillRect(0, 0, 6, S); g.fillRect(S - 6, 0, 6, S);
  // the white disc
  g.fillStyle = '#f4f1ea';
  g.beginPath(); g.arc(mid, mid, 100, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#111'; g.lineWidth = 3;
  g.beginPath(); g.arc(mid, mid, 100, 0, Math.PI * 2); g.stroke();
  // the gear: a round body with eight square teeth, every one the same, all of them blunt
  g.fillStyle = '#0b0b0d';
  g.beginPath(); g.arc(mid, mid, 58, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < 8; i++) {
    g.save();
    g.translate(mid, mid); g.rotate((i * Math.PI) / 4);
    g.fillRect(-13, -78, 26, 26);
    g.restore();
  }
  // the microchip in its middle: a pale square socket, the black die, pins left and right
  g.fillStyle = '#f4f1ea';
  g.fillRect(mid - 33, mid - 33, 66, 66);
  g.fillStyle = '#0b0b0d';
  g.fillRect(mid - 25, mid - 25, 50, 50);
  g.fillStyle = '#f4f1ea';
  g.fillRect(mid - 9, mid - 9, 18, 18);
  // the circuit traces: straight pin lines ending in solder dots, left and right only
  g.fillStyle = '#f4f1ea';
  for (const dy of [-16, 0, 16]) {
    for (const side of [-1, 1]) {
      g.fillRect(side > 0 ? mid + 33 : mid - 52, mid + dy - 2, 19, 4);
      g.beginPath(); g.arc(mid + side * 47, mid + dy, 5, 0, Math.PI * 2); g.fill();
    }
  }
  // a faint weave and a row of stitches along the hem, so the cloth is not a flat fill
  g.fillStyle = 'rgba(0,0,0,0.06)';
  for (let y = 0; y < S; y += 2) g.fillRect(0, y, S, 1);
  g.fillStyle = 'rgba(255,200,190,0.35)';
  for (let i = 10; i < S - 10; i += 9) { g.fillRect(i, 9, 4, 1.2); g.fillRect(i, S - 10, 4, 1.2); g.fillRect(9, i, 1.2, 4); g.fillRect(S - 10, i, 1.2, 4); }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping; // beyond the square the cloth stays plain red
  return (shared = tex);
}

/** UVs for a w x h piece of cloth with the disc in its middle and undistorted. */
export function clothUVs(geo, w, h) {
  const m = Math.min(w, h), kx = w / m, ky = h / m, uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5 + (uv.getX(i) - 0.5) * kx, 0.5 + (uv.getY(i) - 0.5) * ky);
  return geo;
}
