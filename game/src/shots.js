// Staged scenes for the screenshots: ?shot=cover|planner|fork|proof puts the game in a rich,
// repeatable moment (same seed, same numbers) so a headless browser can capture it.

import { BAITS, LINES, RODS, SEASON, SPOTS } from './config.js';
import { SPECIES } from './fish.js';

export const SCRIPT = {
  cover: {
    // The cover: a giant pike clear of the water in the vent's dusk, spray in the air, and the
    // reel coaching under it.
    day: 7,
    cash: 1198.4,
    hooks: 31,
    scale: 88.2,
    spot: 'vent',
    screen: 'fishing',
    fight: true,
    dusk: true,
    cast: { speciesId: 'pike-moss', weight: 16.4, leap: 0.11, power: 78 },
    fightData: { elapsed: 2.1, tension: 72, progress: 46, phase: 1.8, streak: 6, bestStreak: 6, run: 'sulker', runTimer: 0.6, runCount: 2 },
  },
  leap: {
    // The same fight, a bigger fish, pinned at the top of its leap: the scale reads while it is
    // clear of the water.
    day: 7,
    cash: 1198.4,
    hooks: 33,
    scale: 112.6,
    spot: 'vent',
    screen: 'fishing',
    fight: true,
    dusk: true,
    cast: { speciesId: 'sturgeon-moon', weight: 24.8, leap: 0.11, power: 84 },
    fightData: { elapsed: 1.47, tension: 61, progress: 58, phase: 3.4, streak: 9, bestStreak: 9, run: 'bulldog', runTimer: 0.4, runCount: 3 },
  },
  planner: {
    day: 4,
    cash: 512.25,
    hooks: 15,
    scale: 33.2,
    screen: 'planner',
    spot: 'hole',
  },
  matrix: {
    // The planner's spot x time panel, with the day's best spot already highlighted.
    day: 4,
    cash: 512.25,
    hooks: 15,
    scale: 33.2,
    screen: 'planner',
    spot: 'hole',
    watch: 3,
  },
  fork: {
    // Day 6 before the sale: the cash, hooks and kilos are the proof ledger after day 5, and the
    // ghost is the best earlier auction (day 2). The haul is the day-6 catch from the season log.
    day: 6,
    cash: 1051.9,
    hooks: 26,
    scale: 104.2,
    screen: 'market',
    market: { chosen: 'auction', hammer: { perKg: 13.06, amount: 287.4 }, newBest: true },
    ghost: { amount: 241.8, day: 2 },
    haul: [
      { speciesId: 'bream-silver', weight: 3.8 },
      { speciesId: 'minnow-copper', weight: 0.3 },
      { speciesId: 'pike-moss', weight: 3.4 },
      { speciesId: 'carp-ember', weight: 5.8 },
      { speciesId: 'sturgeon-moon', weight: 12.1 },
      { speciesId: 'flounder-glass', weight: 3.0 },
    ],
  },
  proof: {
    day: 7,
    // Cash is startCash plus every order (60 + 1,439.30), and hooks and scale are the season
    // log's fish count and kilos, so the verdict, the ledger and the title reconcile.
    cash: 1499.3,
    hooks: 38,
    scale: 159.4,
    screen: 'proof',
    // 38 fish, 159.4 kg: each day's weights sum exactly to that day's ledger catch, and the
    // wholesale orders pay the flat 40 kg contract while each auction is 22 kg times its hammer.
    seasonLog: [
      { speciesId: 'bream-silver', weight: 3.7 }, { speciesId: 'minnow-copper', weight: 1.6 }, { speciesId: 'perch-copper', weight: 2.4 },
      { speciesId: 'pike-moss', weight: 4.6 }, { speciesId: 'carp-ember', weight: 4.0 }, { speciesId: 'bream-silver', weight: 1.5 },
      { speciesId: 'eel-silver', weight: 1.6 }, { speciesId: 'flounder-glass', weight: 2.9 }, { speciesId: 'sturgeon-moon', weight: 8.6 },
      { speciesId: 'perch-copper', weight: 0.3 }, { speciesId: 'pike-moss', weight: 3.6 }, { speciesId: 'carp-ember', weight: 3.7 },
      { speciesId: 'bream-silver', weight: 1.2 }, { speciesId: 'sturgeon-moon', weight: 12.6 }, { speciesId: 'minnow-copper', weight: 1.2 },
      { speciesId: 'eel-silver', weight: 2.8 }, { speciesId: 'bream-silver', weight: 3.3 }, { speciesId: 'flounder-glass', weight: 5.4 },
      { speciesId: 'pike-moss', weight: 4.8 }, { speciesId: 'sturgeon-moon', weight: 10.3 }, { speciesId: 'perch-copper', weight: 2.4 },
      { speciesId: 'carp-ember', weight: 5.9 }, { speciesId: 'bream-silver', weight: 3.4 }, { speciesId: 'pike-moss', weight: 5.8 },
      { speciesId: 'eel-silver', weight: 2.8 }, { speciesId: 'flounder-glass', weight: 3.8 }, { speciesId: 'bream-silver', weight: 3.8 },
      { speciesId: 'minnow-copper', weight: 0.3 }, { speciesId: 'pike-moss', weight: 3.4 }, { speciesId: 'carp-ember', weight: 5.8 },
      { speciesId: 'sturgeon-moon', weight: 12.1 }, { speciesId: 'flounder-glass', weight: 3.0 }, { speciesId: 'perch-copper', weight: 2.8 },
      { speciesId: 'eel-silver', weight: 3.3 }, { speciesId: 'bream-silver', weight: 3.8 }, { speciesId: 'flounder-glass', weight: 6.0 },
      { speciesId: 'pike-moss', weight: 5.4 }, { speciesId: 'carp-ember', weight: 5.5 },
    ],
    payouts: [
      { day: 1, fish: 4, kg: 12.3, choice: 'wholesale', amount: 160, note: '40 kg contract' },
      { day: 2, fish: 5, kg: 18.6, choice: 'auction', amount: 241.8, note: '22 kg · hammer $10.99/kg' },
      { day: 3, fish: 5, kg: 21.4, choice: 'wholesale', amount: 160, note: '40 kg contract' },
      { day: 4, fish: 6, kg: 27.8, choice: 'auction', amount: 226.4, note: '22 kg · hammer $10.29/kg' },
      { day: 5, fish: 6, kg: 24.1, choice: 'auction', amount: 203.7, note: '22 kg · hammer $9.26/kg' },
      { day: 6, fish: 6, kg: 28.4, choice: 'auction', amount: 287.4, note: '22 kg · hammer $13.06/kg' },
      { day: 7, fish: 6, kg: 26.8, choice: 'wholesale', amount: 160, note: '40 kg contract' },
    ],
    ghost: { amount: 287.4, day: 6 },
  },
};

/** Applies a staged scene on top of a fresh game. Called once, from main.js. */
export function applyShot(game, name) {
  const shot = SCRIPT[name];
  if (!shot) return false;
  game.day = shot.day;
  game.watch = shot.watch ?? Math.min(3, Math.floor((shot.day - 1) / 2));
  game.cash = shot.cash;
  game.startCash = 60;
  game.hooks = shot.hooks;
  game.scale = shot.scale;
  game.spot = shot.spot ?? game.spot;
  game.screen = shot.screen;
  game.shot = name;
  for (const spot of SPOTS) if (spot.unlockDay <= shot.day) game.unlockedSpots.add(spot.id);
  for (const species of SPECIES) if (species.tier <= Math.floor((shot.day - 1) / 2)) game.unlockedSpecies.add(species.id);
  game.unlockedSpecies.add('minnow');
  game.unlockedSpecies.add('perch');
  game.unlockedSpecies.add('bream');
  game.gear = {
    rod: RODS[shot.day >= 5 ? 2 : 1].id,
    line: LINES[shot.day >= 4 ? 1 : 0].id,
    baits: { worm: 4, shrimp: 3, minnow: 2, glow: 2, fly: 3 },
  };
  game.bait = 'shrimp';

  if (shot.screen === 'fishing') {
    game.castIndex = 2;
    game.plan = [1, 0, 2, 1, 0, 2];
    game.log = [
      { speciesId: 'bream-silver', weight: 3.4 },
      { speciesId: 'pike-moss', weight: 4.8 },
    ];
    if (shot.fight) {
      game.cast = {
        spotId: shot.spot ?? 'jetty',
        power: 58,
        depth: 1,
        x: 806,
        state: 'fight',
        timer: 3.2,
        stars: 5,
        speciesId: 'pike-moss',
        weight: 4.8,
        rodId: game.gear.rod,
        lineId: game.gear.line,
        waitTime: 3,
        biteWindow: 1.15,
        flash: 0,
        ...(shot.cast ?? {}),
        leap: shot.cast?.leap,
        fight: {
          progress: 63, tension: 54, elapsed: 7.2, phase: 2.6, holding: true, inBand: true,
          streak: 7, bestStreak: 7, bonus: 0.35, gradeTimer: 0.3, grade: 'perfect',
          run: null, runTimer: 0, runCount: 0,
          ...(shot.fightData ?? {}),
        },
      };
    }
  }

  if (shot.screen === 'market') {
    game.log = shot.haul;
    game.market = { chosen: shot.market.chosen, hammer: shot.market.hammer, newBest: shot.market.newBest };
    game.ghost = shot.ghost;
  }

  if (shot.screen === 'proof') {
    game.log = [
      { speciesId: 'sturgeon-moon', weight: 12.4 },
      { speciesId: 'pike-moss', weight: 4.2 },
      { speciesId: 'bream-silver', weight: 3.1 },
      { speciesId: 'flounder-glass', weight: 5.6 },
      { speciesId: 'carp-ember', weight: 6.3 },
      { speciesId: 'eel-silver', weight: 2.2 },
    ];
    game.seasonLog = shot.seasonLog;
    game.payouts = shot.payouts;
    game.ghost = shot.ghost;
  }

  game.table = game.table ?? [];
  return true;
}
