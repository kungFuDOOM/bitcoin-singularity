// Weeks run Monday to Sunday in America/Los_Angeles (bvs_admin_weekly). A week is named by its Monday, 'YYYY-MM-DD';
// the arithmetic is done on UTC dates so this browser's own time zone never enters into it.
const ZONE = 'America/Los_Angeles';
const asDate = (day) => new Date(`${day}T00:00:00Z`);
const asDay = (date) => date.toISOString().slice(0, 10);

export function addDays(day, n) {
  const d = asDate(day);
  d.setUTCDate(d.getUTCDate() + n);
  return asDay(d);
}

/** The Monday of the week that is current in Los Angeles. */
export function currentWeek(now = new Date()) {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  return addDays(today, -((asDate(today).getUTCDay() + 6) % 7));
}

/** "Mon Nov 30 – Sun Dec 6, 2026 (PT)" */
export function weekLabel(monday) {
  const part = (day) => {
    const d = asDate(day);
    const text = (options) => d.toLocaleDateString('en-US', { timeZone: 'UTC', ...options });
    return { name: `${text({ weekday: 'short' })} ${text({ month: 'short' })} ${d.getUTCDate()}`, year: d.getUTCFullYear() };
  };
  const a = part(monday), b = part(addDays(monday, 6));
  return `${a.name}${a.year === b.year ? '' : `, ${a.year}`} – ${b.name}, ${b.year} (PT)`;
}
