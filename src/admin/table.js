// The weekly table: its columns, sorting, totals and CSV. No server calls here.
import { WAVE_COUNT } from '../game/waves.js';

const num = (v) => Number(v) || 0;
const text = (v) => num(v).toLocaleString('en-US');
export const hms = (s) => {
  const t = Math.max(0, Math.round(num(s)));
  return `${Math.floor(t / 3600)}:${String(Math.floor(t / 60) % 60).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
};
const waveText = (n) => (!num(n) ? '—' : num(n) > WAVE_COUNT ? 'CORE' : String(num(n)));
export const flagTotal = (r) => Object.values(r.flags || {}).reduce((a, n) => a + num(n), 0);

/** `total`: how the totals row combines a column ('sum' or 'max'). */
export const COLUMNS = [
  { key: 'username', label: 'Name', value: (r) => (r.username || '').toLowerCase(), show: (r) => r.username || '—' },
  { key: 'wallet', label: 'Wallet', value: (r) => r.wallet || '' },
  { key: 'games', label: 'Games', total: 'sum', show: (r) => text(r.games) },
  { key: 'verified_games', label: 'Verified', total: 'sum', show: (r) => text(r.verified_games) },
  { key: 'kills', label: 'Kills', total: 'sum', show: (r) => text(r.kills) },
  { key: 'waves', label: 'Waves', total: 'sum', show: (r) => text(r.waves) },
  { key: 'cores_destroyed', label: 'Cores', total: 'sum', show: (r) => text(r.cores_destroyed) },
  { key: 'best_wave', label: 'Best wave', total: 'max', show: (r) => waveText(r.best_wave) },
  { key: 'play_seconds', label: 'Play time', total: 'sum', show: (r) => hms(r.play_seconds) },
  { key: 'flags', label: 'Flags', value: flagTotal },
  { key: 'suggested_score', label: 'Suggested score', total: 'sum', show: (r) => text(r.suggested_score) },
];

export function sortRows(rows, { key, dir }) {
  const column = COLUMNS.find((c) => c.key === key);
  const value = column.value || ((r) => num(r[key]));
  return [...rows].sort((a, b) => {
    const x = value(a), y = value(b);
    const order = typeof x === 'string' ? x.localeCompare(y) : x - y;
    return order * dir || num(b.suggested_score) - num(a.suggested_score) || String(a.wallet).localeCompare(String(b.wallet));
  });
}

export function totals(rows) {
  const out = { flags: {} };
  for (const c of COLUMNS) if (c.total) out[c.key] = rows.reduce((a, r) => (c.total === 'max' ? Math.max(a, num(r[c.key])) : a + num(r[c.key])), 0);
  for (const r of rows) for (const [flag, n] of Object.entries(r.flags || {})) out.flags[flag] = (out.flags[flag] || 0) + num(n);
  return out;
}

const CSV_FIELDS = ['wallet', 'username', 'user_ids', 'games', 'verified_games', 'kills', 'waves', 'cores_destroyed', 'best_wave',
  'play_seconds', 'flags_unverified', 'flags_too_fast', 'flags_kills_high', 'flags_other', 'flags', 'suggested_score'];

/** One cell; a leading = + - @ is defused so a spreadsheet never reads it as a formula. */
function cell(v) {
  let s = v === null || v === undefined ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v);
  if (/^[=+\-@]/.test(s)) s = `'${s}`;
  return /[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}

export const toCsv = (monday, rows) => [['week_start', ...CSV_FIELDS], ...rows.map((r) => [monday, ...CSV_FIELDS.map((f) => r[f])])]
  .map((line) => line.map(cell).join(',')).join('\r\n') + '\r\n';
