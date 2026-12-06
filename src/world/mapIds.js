// The maps by id, on their own so the netcode can check one without loading any world.

export const MAP_IDS = ['city', 'beach'];
export const DEFAULT_MAP = 'city';
export const isMap = (id) => MAP_IDS.includes(id);

const KEY = 'bvs_map';

/** The map this player last picked. */
export function savedMap() {
  try { const v = localStorage.getItem(KEY); return isMap(v) ? v : DEFAULT_MAP; } catch { return DEFAULT_MAP; }
}

export function saveMap(id) {
  try { localStorage.setItem(KEY, id); } catch { /* private mode */ }
}
