// The wave table, on its own so the HUD, netcode and stats can use it without the Game.

/** `eliteHp` scales the Warden (mini-boss) on top of the per-wave toughness. */
export const WAVES = [
  { grunt: 6, sentinel: 0, alive: 5 },
  { grunt: 9, sentinel: 0, alive: 6 },
  { grunt: 7, phase: 3, sentinel: 1, alive: 7 },
  { grunt: 8, phase: 4, sentinel: 1, alive: 7 },
  { grunt: 8, phase: 4, sentinel: 1, elite: 1, eliteHp: 1, alive: 8 },
  { grunt: 9, phase: 5, sentinel: 2, alive: 8 },
  { grunt: 10, phase: 5, sentinel: 3, alive: 8 },
  { grunt: 10, phase: 6, sentinel: 3, alive: 9 },
  { grunt: 9, phase: 6, sentinel: 2, elite: 1, eliteHp: 1.4, alive: 9 },
  { grunt: 12, phase: 7, sentinel: 4, alive: 9 },
];

export const WAVE_COUNT = WAVES.length;

export const WAVE_NOTES = [
  'The Singularity is decrypting Bitcoin', 'Qubit relays are feeding the core', 'Phase Drones detected', 'Entangled swarm — Sentinels shimmering', 'Quantum decryption surging',
  'The mempool is flooding with machines', 'Halving shock — hold the bridge', 'Cold storage breached — they want the keys', 'Orphaned blocks rising from the ruins', 'Final confirmation — break the Core Gate',
];

/** The score has five wave levels: two waves share each one. */
export const musicLevel = (wave) => Math.ceil(wave / 2);
