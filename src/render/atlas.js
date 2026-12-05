import * as THREE from 'three';
import { toTexture } from './textures.js';

const WIDTH = 2056, GUTTER = 8; // room for two 1024 px panels side by side

/** Several painted panels packed into one texture, so panels sharing it can be merged into one mesh. */
export class Atlas {
  /** `sizes` are [width, height] in pixels; `paint(context, i)` fills a canvas of the i-th size. */
  constructor(sizes, paint) {
    let x = 0, y = 0, row = 0;
    this.rects = sizes.map(([w, h]) => {
      if (x + w > WIDTH) { x = 0; y += row + GUTTER; row = 0; }
      const rect = { x, y, w, h };
      x += w + GUTTER; row = Math.max(row, h);
      return rect;
    });
    const sheet = document.createElement('canvas');
    sheet.width = Math.max(...this.rects.map((r) => r.x + r.w)); sheet.height = y + row;
    const g = sheet.getContext('2d');
    this.rects.forEach((r, i) => {
      const panel = document.createElement('canvas');
      panel.width = r.w; panel.height = r.h;
      paint(panel.getContext('2d'), i);
      g.drawImage(panel, r.x, r.y);
    });
    this.width = sheet.width; this.height = sheet.height;
    this.texture = toTexture(sheet, { repeat: false });
  }

  /** A plane `w` by `h` metres showing panel `i`. */
  plane(i, w, h) {
    const r = this.rects[i], g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv;
    for (let k = 0; k < uv.count; k++) {
      uv.setXY(k, (r.x + uv.getX(k) * r.w) / this.width, 1 - (r.y + (1 - uv.getY(k)) * r.h) / this.height);
    }
    return g;
  }
}
