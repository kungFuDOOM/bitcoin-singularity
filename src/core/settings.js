const KEY = 'bvs-sensitivity';
const GRAPHICS_KEY = 'bvs-graphics';
export const SENS_MIN = 0.2, SENS_MAX = 3;
const GRAPHICS = ['auto', 'high', 'low'];

const valid = (v) => (Number.isFinite(v) && v > 0 ? Math.min(SENS_MAX, Math.max(SENS_MIN, v)) : 1);

/** Player preferences, persisted when storage is available. */
export const settings = {
  sensitivity: (() => { try { return valid(parseFloat(localStorage.getItem(KEY))); } catch { return 1; } })(),
  setSensitivity(v) {
    this.sensitivity = valid(v);
    try { localStorage.setItem(KEY, String(this.sensitivity)); } catch { /* private mode */ }
  },
  graphics: (() => { try { const v = localStorage.getItem(GRAPHICS_KEY); return GRAPHICS.includes(v) ? v : 'auto'; } catch { return 'auto'; } })(),
  setGraphics(v) {
    this.graphics = GRAPHICS.includes(v) ? v : 'auto';
    try { localStorage.setItem(GRAPHICS_KEY, this.graphics); } catch { /* private mode */ }
  },
};
