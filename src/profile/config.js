// The optional backend. OFF unless BOTH build variables are set (docs/phantom-signin.md).
// When they aren't, Vite turns this into `null`, so neither backend.js nor supabase-js is
// built into the game at all.
export const loadBackend = import.meta.env.VITE_BVS_SUPABASE_URL && import.meta.env.VITE_BVS_SUPABASE_ANON_KEY
  ? () => import('./backend.js')
  : null;
