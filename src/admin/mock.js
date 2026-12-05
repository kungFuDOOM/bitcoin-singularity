// Made-up data for screenshots. Only imported under import.meta.env.DEV (admin.js), so it never ships.
const WALLETS = ['7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU', '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM', '4Nd1mYw4r6Qm8mQd5dPj8cV7nY2qk1Zf3bGhT9sLpUeA', 'Gh9ZwEmdLJ8DscKNTkTqPbNwLNNBjuSzaG9Vp2KGtKJr'];

const row = (i, username, games, verified, kills, waves, cores, best, seconds, flags, score, accounts = 1) => ({
  wallet: WALLETS[i], username, user_ids: accounts, games, verified_games: verified, kills, waves, cores_destroyed: cores, best_wave: best,
  play_seconds: seconds, flags, flags_unverified: flags.unverified || 0, flags_too_fast: flags.too_fast || 0, flags_kills_high: flags.kills_high || 0,
  flags_other: Object.entries(flags).filter(([f]) => !['unverified', 'too_fast', 'kills_high'].includes(f)).reduce((a, [, n]) => a + n, 0),
  suggested_score: score,
});

const ROWS = [
  row(0, 'OrangePiller', 14, 14, 1212, 96, 3, 11, 15840, {}, 2322),
  row(1, 'HalFinney_fan', 9, 8, 514, 47, 1, 11, 7425, { unverified: 1 }, 978),
  row(2, 'speedy_sats', 22, 4, 4310, 161, 9, 11, 2210, { too_fast: 11, kills_high: 6, many_games_hour: 9, multi_account: 4 }, 342, 2),
  row(3, null, 2, 2, 38, 5, 0, 3, 611, {}, 88),
];

export function mockSource(kind) {
  let state = kind === 'out' ? 'out' : kind === 'nonadmin' ? 'nonadmin' : 'admin';
  return {
    whoami: async () => (state === 'out' ? null : { user_id: '3f2b8c1e-5a4d-4e8f-9b21-7c6d0a9e4f12', wallet: WALLETS[0], is_admin: state === 'admin' }),
    weekly: async () => structuredClone(ROWS),
    signInInjected: async () => { state = 'nonadmin'; },
    signOut: async () => { state = 'out'; },
  };
}
