// Every tuning number, name and colour STILLWATER uses, in one place. The playfield is a fixed
// 1280x720 logical area and the renderer scales it to the window, so no rule depends on the screen.

import { SPECIES } from './fish.js';

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds. */
export const STEP = 1 / 60;

/** A season is 7 days, and every day is 6 casts on a 6 x 3 tide table. */
export const SEASON = { days: 7, casts: 6 };

/** The tide table's three bands, top row first. A cast is planned into exactly one band. */
export const TIDE_BANDS = ['FLOOD', 'SLACK', 'EBB'];

/** The eight spots. Each unlocks on its day and favours its own species. */
export const SPOTS = [
  { id: 'reed', name: 'REED BANK', short: 'REED', unlockDay: 1, tint: '#8fd3ab' },
  { id: 'jetty', name: 'SUNKEN JETTY', short: 'JETTY', unlockDay: 2, tint: '#8ec3e0' },
  { id: 'hole', name: 'DEEP HOLE', short: 'HOLE', unlockDay: 3, tint: '#9db2e8' },
  { id: 'drop', name: 'THE DROP-OFF', short: 'DROP', unlockDay: 4, tint: '#7ea6c4' },
  { id: 'kelp', name: 'KELP FOREST', short: 'KELP', unlockDay: 5, tint: '#79b08a' },
  { id: 'wreck', name: 'OLD WRECK', short: 'WRECK', unlockDay: 6, tint: '#b58f6a' },
  { id: 'vent', name: 'VOLCANO VENT', short: 'VENT', unlockDay: 7, tint: '#d9825e' },
  { id: 'flat', name: 'TIDAL FLAT', short: 'FLAT', unlockDay: 3, tint: '#c9c48a' },
];

/** Rods: the safe tension band and how fast the reel turns it. */
export const RODS = [
  { id: 'willow', name: 'WILLOW ROD', band: [30, 70], reel: 1.0, price: 0 },
  { id: 'tide', name: 'TIDE ROD', band: [26, 74], reel: 1.18, price: 140 },
  { id: 'glass', name: 'GLASS ROD', band: [22, 78], reel: 1.36, price: 320 },
  { id: 'deep', name: 'DEEPWATER ROD', band: [18, 82], reel: 1.55, price: 560 },
  { id: 'basalt', name: 'BASALT ROD', band: [16, 84], reel: 1.7, price: 820 },
  { id: 'tidekeeper', name: 'TIDEKEEPER ROD', band: [14, 86], reel: 1.85, price: 1150 },
  { id: 'drift', name: 'DRIFT ROD', band: [20, 80], reel: 1.6, price: 700 },
  { id: 'carbon', name: 'CARBON ROD', band: [18, 82], reel: 1.75, price: 980 },
  { id: 'forge', name: 'FORGE ROD', band: [17, 83], reel: 1.9, price: 1300 },
  { id: 'abyss', name: 'ABYSS ROD', band: [15, 85], reel: 2.05, price: 1700 },
  { id: 'ember', name: 'EMBER ROD', band: [13, 87], reel: 2.2, price: 2200 },
  { id: 'vent', name: 'VENT ROD', band: [12, 88], reel: 2.35, price: 2800 },
  { id: 'tideking', name: 'TIDEKING ROD', band: [11, 89], reel: 2.5, price: 3500 },
  { id: 'still', name: 'STILLWATER ROD', band: [10, 89], reel: 2.7, price: 4400 },
];

/** Lines: the tension that snaps them. A wider, stronger line forgives a hard pull. */
export const LINES = [
  { id: 'six', name: '6 LB LINE', snap: 90, price: 0 },
  { id: 'ten', name: '10 LB LINE', snap: 96, price: 90 },
  { id: 'sixteen', name: '16 LB LINE', snap: 102, price: 220 },
  { id: 'twenty', name: '20 LB LINE', snap: 106, price: 380 },
  { id: 'braid', name: 'BRAID LINE', snap: 110, price: 540 },
  { id: 'twelve', name: '12 LB LINE', snap: 99, price: 140 },
  { id: 'fourteen', name: '14 LB LINE', snap: 103, price: 280 },
  { id: 'eighteen', name: '18 LB LINE', snap: 107, price: 460 },
  { id: 'twentyfour', name: '24 LB LINE', snap: 112, price: 640 },
  { id: 'fluoro', name: 'FLUORO LINE', snap: 118, price: 820 },
  { id: 'wire', name: 'WIRE LINE', snap: 124, price: 1050 },
  { id: 'tidel', name: 'TIDELINE', snap: 132, price: 1400 },
];

/** Baits: a cast spends one, and each bait pulls its species. Targets fall back to 0.45. */
export const BAITS = [
  { id: 'worm', name: 'WORM', pack: 6, price: 0, targets: { minnow: 2, perch: 2, bream: 1.4, carp: 1.4, roach: 2.2, tench: 1.6 } },
  { id: 'shrimp', name: 'SHRIMP', pack: 5, price: 14, targets: { perch: 2.2, bream: 2.2, flounder: 1.6, eel: 1.2, tench: 2.4, ray: 1.2 } },
  { id: 'minnow', name: 'MINNOW', pack: 4, price: 26, targets: { pike: 2.6, carp: 1.6, sturgeon: 1.4, gar: 2.4, ray: 1.6 } },
  { id: 'glow', name: 'GLOW GRUB', pack: 4, price: 40, targets: { eel: 2.8, sturgeon: 2.0, flounder: 1.8, ray: 2.6, gar: 1.4 } },
  { id: 'crab', name: 'CRAB', pack: 3, price: 52, targets: { ray: 3.0, sturgeon: 2.4, carp: 2.0, eel: 1.6 } },
  { id: 'lure', name: 'SPOON LURE', pack: 3, price: 64, targets: { pike: 3.0, gar: 2.6, perch: 2.2, bream: 1.8 } },
  { id: 'fly', name: 'MAYFLY', pack: 5, price: 30, targets: { roach: 3.0, minnow: 2.6, tench: 2.0, perch: 1.8 } },
  { id: 'squid', name: 'SQUID', pack: 3, price: 78, targets: { sturgeon: 3.0, ray: 2.6, eel: 2.2, flounder: 2.0 } },
  { id: 'leech', name: 'LEECH', pack: 4, price: 56, targets: { carp: 2.6, tench: 2.2, pike: 1.8 } },
  { id: 'nymph', name: 'NYMPH', pack: 5, price: 36, targets: { roach: 2.4, minnow: 2.0, bream: 1.6 } },
  { id: 'prawn', name: 'PRAWN', pack: 4, price: 88, targets: { sturgeon: 2.8, eel: 2.0, ray: 1.8 } },
  { id: 'cutbait', name: 'CUT BAIT', pack: 3, price: 96, targets: { pike: 2.8, sturgeon: 2.2, gar: 2.0 } },
  { id: 'magma', name: 'MAGMA WORM', pack: 3, price: 120, targets: { eel: 3.2, ray: 2.4, gar: 1.6 } },
  { id: 'leviathan', name: 'LEVIATHAN BIT', pack: 2, price: 160, targets: { sturgeon: 3.4, ray: 3.0, pike: 2.0 } },
];

/**
 * The bait pull for one species: its multiplier for that bait, or the flat fallback. Bait tables
 * name families; a species answers to its family's entry.
 */
export function baitPull(bait, speciesId) {
  const family = speciesId.split('-')[0];
  return bait.targets[family] ?? bait.targets[speciesId] ?? 0.45;
}

/** The market fork, exactly as the board quotes it. */
export const MARKET = {
  board: 9.18, // $/kg reference quote
  wholesaleRate: 4.0, // $/kg
  wholesaleLot: 40, // kg reference contract
  auctionLot: 22, // kg reference lot
  auctionMin: 60, // $ at the 22 kg reference
  auctionMode: 205.88, // $ triangular mode at the reference, set so the mean is exactly 22 x 9.18
  auctionMax: 340, // $ at the 22 kg reference
};

/** The bracket: title tiers counted from hook + scale. Each tier needs that many points. */
export const BRACKET = [
  { at: 0, name: 'DITCH MINNOW', prize: 0 },
  { at: 24, name: 'REED RUNNER', prize: 10 },
  { at: 56, name: 'SLACKWATER HAND', prize: 20 },
  { at: 96, name: 'TIDE READER', prize: 35 },
  { at: 144, name: 'EBB CHASER', prize: 55 },
  { at: 200, name: 'FLOOD RIDER', prize: 80 },
  { at: 264, name: 'STILLWATER MASTER', prize: 110 },
  { at: 340, name: 'TIDEKEEPER', prize: 150 },
];

/**
 * The market's orders: what the auction floor has bid on past lots, kept for the odds board.
 * Each is a day, a lot in kilos and the hammer it drew.
 */
export const ORDERS = [
  { day: 1, lot: 22, hammer: 188.4, by: 'CO-OP' },
  { day: 1, lot: 18, hammer: 152.1, by: 'HOTEL' },
  { day: 2, lot: 22, hammer: 241.8, by: 'DEALER' },
  { day: 2, lot: 26, hammer: 190.2, by: 'CANNERY' },
  { day: 2, lot: 14, hammer: 101.6, by: 'CO-OP' },
  { day: 3, lot: 22, hammer: 133.5, by: 'HOTEL' },
  { day: 3, lot: 30, hammer: 262.4, by: 'DEALER' },
  { day: 3, lot: 22, hammer: 160.0, by: 'CO-OP' },
  { day: 4, lot: 22, hammer: 226.4, by: 'CANNERY' },
  { day: 4, lot: 20, hammer: 181.3, by: 'HOTEL' },
  { day: 5, lot: 22, hammer: 203.7, by: 'DEALER' },
  { day: 5, lot: 24, hammer: 245.9, by: 'CO-OP' },
  { day: 5, lot: 16, hammer: 88.2, by: 'CANNERY' },
  { day: 6, lot: 22, hammer: 287.4, by: 'DEALER' },
  { day: 6, lot: 28, hammer: 210.8, by: 'HOTEL' },
  { day: 6, lot: 22, hammer: 121.9, by: 'CO-OP' },
  { day: 7, lot: 22, hammer: 259.2, by: 'CANNERY' },
  { day: 7, lot: 18, hammer: 140.5, by: 'DEALER' },
  { day: 7, lot: 24, hammer: 197.3, by: 'HOTEL' },
  { day: 7, lot: 12, hammer: 66.8, by: 'CO-OP' },
  { day: 8, lot: 22, hammer: 214.6, by: 'DEALER' },
  { day: 8, lot: 22, hammer: 178.0, by: 'CANNERY' },
  { day: 9, lot: 20, hammer: 149.4, by: 'HOTEL' },
  { day: 9, lot: 22, hammer: 233.1, by: 'DEALER' },
  { day: 10, lot: 26, hammer: 281.7, by: 'CO-OP' },
  { day: 10, lot: 22, hammer: 112.3, by: 'CANNERY' },
  { day: 11, lot: 22, hammer: 196.5, by: 'HOTEL' },
  { day: 11, lot: 30, hammer: 310.2, by: 'DEALER' },
  { day: 12, lot: 18, hammer: 136.7, by: 'CO-OP' },
  { day: 12, lot: 22, hammer: 251.0, by: 'CANNERY' },
  { day: 13, lot: 22, hammer: 169.8, by: 'HOTEL' },
  { day: 13, lot: 24, hammer: 228.5, by: 'DEALER' },
  { day: 14, lot: 22, hammer: 207.1, by: 'CO-OP' },
  { day: 14, lot: 20, hammer: 154.9, by: 'CANNERY' },
  { day: 15, lot: 28, hammer: 296.3, by: 'DEALER' },
  { day: 15, lot: 22, hammer: 182.6, by: 'HOTEL' },
];

/** The roster, the spots, the gear and the orders, counted once for the covers and the README. */
export const COUNTS = {
  species: SPECIES.length,
  spots: SPOTS.length,
  gear: RODS.length + LINES.length + BAITS.length,
  orders: ORDERS.length,
};

/** Bright, dense, legible: cream paper panels, ink rules, sunlit water. */
export const PALETTE = {
  backdrop: '#0f2f36',
  ink: '#17252b',
  paper: '#fffaf0',
  paper2: '#f4ead6',
  rule: '#c9bda3',
  muted: '#6c7a70',
  accent: '#e4572e',
  accent2: '#f2a541',
  good: '#1f8a5b',
  bad: '#b8342a',
  warn: '#c9861a',
  sky1: '#fff3cf',
  sky2: '#ffd79a',
  sun: '#fff6c9',
  hill1: '#bfd9b4',
  hill2: '#93bfa8',
  hill3: '#6ba28f',
  water1: '#a7e6d9',
  water2: '#57b5b4',
  water3: '#2b8394',
  deep: '#145a70',
  reed: '#4f7d4a',
  reedDark: '#2f5a38',
  wood: '#b9834f',
  woodDark: '#7d5228',
  silver: '#d9e4e6',
  gold: '#f2c14e',
  // The dusk mood: a warm sky over a cold lake, with the vent's glow and its smoke.
  dusk1: '#f6b26b',
  dusk2: '#d96c4f',
  dusk3: '#5b3a5e',
  duskSun: '#ffe3a3',
  duskHill1: '#6e4a5e',
  duskHill2: '#4d3a52',
  duskHill3: '#332a44',
  duskWater1: '#e6a07a',
  duskWater2: '#6e7497',
  duskWater3: '#2d3a63',
  vent: '#3a2c34',
  lava: '#ff7a3c',
  lavaGlow: '#ffb25e',
  ash: '#c9b3a8',
};

export const FONT = {
  ui: '"Segoe UI", system-ui, -apple-system, sans-serif',
  num: 'Consolas, "Cascadia Mono", Menlo, monospace',
  serif: 'Georgia, "Times New Roman", serif',
};

/** Where the season's best is kept between visits (this browser only). */
export const BEST_KEY = 'stillwater.best-season';

/** Where the last closed season's profile is kept (this browser only). */
export const LATEST_KEY = 'stillwater.latest-season';
