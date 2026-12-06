// HASH BEACH, "Operation Genesis Block": a landing from the surf (+z) up the beach and over
// the bluffs to the cliff-top bunker that houses the Singularity Core (-z).
import { spawnsAhead } from '../areas.js';

export const BEACH_SPAWNS = [
  // the lower beach, between the tide line and the seawall
  [0, 7], [-20, 6], [18, 4], [-38, 1], [40, -1], [-30, -12], [28, -14], [8, -18], [-8, -20], [42, -26], [-42, -27],
  // behind the seawall
  [-29, -54], [0, -55], [28, -54], [-14, -53], [15, -52],
  // dunes
  [-31, -70], [22, -76], [-6, -92], [6, -79], [-27, -94], [35, -90],
  // bluff
  [-29, -108], [29, -110], [2, -109], [-14, -106],
  // trenches
  [-28, -127], [24, -127], [6, -141], [-12, -141], [34, -131],
  // pillbox ridge
  [-31, -161], [26, -163], [-4, -166], [12, -169], [34, -157],
  // halving hill
  [-28, -188], [24, -186], [3, -190], [16, -195], [-19, -196], [32, -198],
  // the bunker court around the core
  [-26, -222], [26, -222], [-28, -239], [28, -239], [-14, -244], [14, -244], [0, -249], [-24, -201], [24, -201],
];

// each sector: the marked spot, how many spawn points feed its wave, and where the crates go
const AREAS = [
  { name: 'COLD WALLET SHORE', at: [0, 28], spawns: 5 },
  { name: 'TANK TRAP FLATS', at: [-14, 0], spawns: 5 },
  { name: 'SEED PHRASE SEAWALL', at: [10, -35], spawns: 6 },
  { name: 'MEMPOOL DUNES', at: [-8, -70], spawns: 6 },
  { name: 'BLUFF NODE', at: [12, -98], spawns: 6 },
  { name: 'TRENCH LEDGER', at: [-4, -123], spawns: 6 },
  { name: 'PILLBOX RIDGE', at: [14, -150], spawns: 6 },
  { name: 'HALVING HILL', at: [-10, -177], spawns: 7 },
  { name: 'CORE BUNKER', at: [0, -202], spawns: 7 },
].map(({ name, at: [x, z], spawns }) => ({
  name, at: [x, z], spawns: spawnsAhead([x, z], BEACH_SPAWNS, spawns),
  ammo: [[x - 3.5, z + 2], [x + 3.5, z - 2.5], [x - 3, z - 3.5]],
}));

/*
 * Nine waves and then the core. BRUTAL: the beach is made hard by tougher, faster, sharper
 * machines, more of them standing at once, veterans (`armored`), Wardens (`elite`), the MG nests
 * and the barrages (see HARD below) and NOT by raising the number of machines, which the server's
 * anti-cheat limits (supabase/migrations/20261205_bvs_p2e_games.sql, bvs_record_game).
 *
 *   wave                 1   2   3   4   5   6   7    8    9   (10)
 *   beach machines       6   8  10  12  14  16  17   18   20
 *   beach running        6  14  24  36  50  66  83  101  121
 *   server's running     6  15  26  39  53  69  87  106  124   147
 *
 * 'kills_high' (solo) allows server_running[min(waves + 1, 10)] + 10, so the beach never exceeds
 * it. Every Warden and veteran counts as one machine. `armored` is how many of the wave's ordinary
 * machines arrive as veterans; it adds none.
 *
 * Reaching the core is reported as 10 numbered waves (11 once it falls; src/profile/stats.js),
 * which unlocks the server's core-reinforcement allowance, 8 + ceil((seconds - 156.5) / 3.2).
 * 'too_fast' floors are 156.5 s (10) and 164.5 s (11); the fastest beach run is the 4 s opening
 * count, eight 18 s breaks and 121 spawns at the quickest (0.2 s, then 0.6 s apart, per wave):
 * 4 + 144 + 9 * 0.2 + 112 * 0.6 = 217 s, well clear. Spawning averages 0.8 s apart, inside the
 * 0.6 s rate cap. Core reinforcements average 3.2 s apart (squads, see HARD.core.cadence), and
 * 121 numbered machines leave 26 spare under the 147 the server assumes.
 */
// EASED OPENING (owner feedback: "ease it off a little"): only waves 1 and 2 (Cold Wallet Shore and Tank
// Trap Flats) use HARD.ease below, multiplied onto the numbers in HARD. Waves 3 to 9 and the core use HARD
// exactly as written, and machine counts in this table are untouched (anti-cheat). The smoke tool asserts it.
const WAVES = [
  { grunt: 6, sentinel: 0, armored: 1, alive: 6 },
  { grunt: 7, sentinel: 1, armored: 2, alive: 7 },
  { grunt: 6, phase: 3, sentinel: 1, armored: 2, alive: 9 },
  { grunt: 6, phase: 4, sentinel: 1, elite: 1, eliteHp: 0.9, armored: 3, alive: 10 },
  { grunt: 7, phase: 4, sentinel: 2, elite: 1, eliteHp: 1, armored: 3, alive: 11 },
  { grunt: 8, phase: 5, sentinel: 2, elite: 1, eliteHp: 1.1, armored: 4, alive: 12 },
  { grunt: 8, phase: 5, sentinel: 2, elite: 2, eliteHp: 1.15, armored: 5, alive: 13 },
  { grunt: 8, phase: 5, sentinel: 3, elite: 2, eliteHp: 1.25, armored: 6, alive: 13 },
  { grunt: 8, phase: 6, sentinel: 3, elite: 3, eliteHp: 1.3, armored: 7, alive: 14 },
];

/**
 * Everything that makes HASH BEACH brutal. Only a map that has `hard` gets any of it, so the
 * city plays exactly as it always has.
 */
export const HARD = {
  /** Machine multipliers. `spread` and `rest` below 1 mean sharper aim and shorter pauses. */
  machine: { hp: 1.6, damage: 1.35, speed: 1.2, spread: 0.65, rest: 0.8, boltSpeed: 1.1, lead: [0.3, 0.9] },
  /** Veterans, on top of the above. */
  armored: { hp: 1.9, damage: 1.15, scale: 1.1, score: 1.6 },
  /**
   * The gentler opening: waves 1 and 2 only (never the core, never wave 3+). Resulting numbers on waves 1-2:
   * machine hp 1.6 -> 1.36, damage 1.35 -> 1.15, speed 1.2 -> 1.14, spread 0.65 -> 0.78 (looser aim);
   * MG damage 9 -> 6.5 a round with a tighter hit width (1.25 -> 1.0), barrages: first one 12 s -> 24 s (wave 2: 9-13 s),
   * interval x1.25 (a wave has one shell each, so the count stays), ammo box 40 -> 50, 3 crates a break instead of 2,
   * wave-clear top-up 120 -> 150, regen 15/s after 6 s -> 20/s after 5 s, wave-clear heal 60 -> 75. All still scarcer than the city.
   */
  ease: {
    waves: 2,
    hp: 0.85, damage: 0.85, speed: 0.95, spread: 1.2,
    mgDamage: 0.72, mgHit: 1.0,
    barrageFirst: 24, barrageSecond: [9, 13], barrageEvery: 1.25,
    ammo: { box: 50, crates: 3, clear: 150 },
    regen: { delay: 5, rate: 20 },
    waveHeal: 75,
  },
  /** Seconds between two machines of a wave. */
  spawnGap: [0.6, 1.0],
  /** Health comes back slower, and a cleared wave only patches the player up. */
  regen: { delay: 6, rate: 15 },
  waveHeal: 60,
  /** Rounds: per box, per wave-clear top-up, at the core, from the emergency drop; crates a break; drop odds. */
  ammo: { box: 40, clear: 120, core: 210, emergency: 60, emergencyWait: 7, crates: 2, drop: 0.25, heavyDrop: 0.7 },
  core: {
    hp: 6800,
    alive: 12,
    first: 1,
    /** Squads of three, 9.6 s apart: 3.2 s a machine on average. */
    cadence: [0.8, 0.8, 8],
    wardenEvery: 10, // reinforcement 1, 11, 21 ... is a Warden, while fewer than `wardens` stand
    wardens: 2,
  },
  /** Machine-gun nests whose fire is real. Per wave (the last entry also serves the core). */
  mg: {
    first: 7, // seconds into the first wave
    warn: 1.1, sweep: 2.6, gap: 0.09, width: 15,
    damage: 9, most: 36, // per round, and per victim per sweep
    guns: [1, 1, 2, 2, 2, 3, 3, 3, 3, 3],
    every: [6.5, 6, 5, 4.6, 4.2, 3.8, 3.4, 3.1, 2.8, 3.4],
  },
  /** Shell barrages. A salvo never aims two shells near the same fighter. */
  barrage: {
    first: 12, // seconds into the first wave
    fuse: 1.7, radius: 4.2, damage: 58, edge: 16,
    shells: [1, 1, 2, 2, 3, 3, 4, 4, 5, 3],
    every: [12, 11, 10, 9.5, 9, 8.5, 8, 7.5, 7, 9],
  },
};

const NOTES = [
  'Ramps down — get off the water', 'Tank traps ahead — move between them', 'Phase Drones over the seawall', 'The mempool is buried in the dunes',
  'Bluff node online — quantum surge', 'Trenches full of machines', 'Pillbox ridge — keep your head down', 'Halving Hill — a Warden holds the crest',
  'Final confirmation — storm the Core Bunker',
];

export const BEACH_FIRES = [
  [-40.5, 0.6, 31, 1.1], [35.5, 0.3, 17, 0.9], [-24, 0.3, -9, 0.8], [33, 0.3, -31, 1.0], [-37, 2.5, -46, 0.9],
  // wrecks burning in the surf, and the bluffs ablaze above the sand
  [-22.5, 0.9, 54, 1.3], [24, 0.9, 53.5, 1.1], [10, 0.6, 63, 1.2], [-52, 12, -3, 1.6], [51.5, 12.5, -29, 1.5],
  [27, 0.3, -66, 1.1], [-34, 0.3, -101, 1.0], [45.5, 9.6, -118, 1.3], [-35, 0.3, -119, 0.9], [22, 0.3, -157, 1.1],
  [-45.5, 10.4, -171, 1.4], [29, 0.3, -193, 1.0], [-24, 0.3, -233, 1.3], [24, 0.3, -243, 1.3], [-20, 15.5, -255.5, 1.5],
];

export const BEACH = {
  areas: AREAS,
  spawns: BEACH_SPAWNS,
  coreSpawns: BEACH_SPAWNS.filter(([, z]) => z < -195),
  fires: BEACH_FIRES,
  waves: WAVES,
  notes: NOTES,
  intro: ['SATOSHI', 'Ramps down! Get off the water!'],
  haze: [0.4, 0.43, 0.47],
  envIntensity: 0.55,
  /** The squad rides in on the middle landing craft: the player's spot, then the three AI's. */
  start: { x: 0, z: 45, squad: [[-2.1, 45.2], [1.9, 46.6], [2.1, 43.9]] },
  /** A downed squad mate is shown short a leg until revived. */
  wounded: true,
  hard: HARD,
  /** Machines come apart harder here (entities/corpse.js, gibs.js). */
  violent: true,
  warning: 'BRUTAL — bring a squad',
};
