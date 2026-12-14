// The tide table: the 6 x 3 grid a day is planned on. One column per cast, one row per tide band
// (FLOOD, SLACK, EBB), each cell with its height in metres, its flow in knots and a run rating
// counted from the species the day has in the water. A plan is one cell per column; the table is
// pure data, so the sim harness can check it without a browser.

import { SEASON, SPOTS, TIDE_BANDS } from './config.js';
import { SPECIES } from './fish.js';

/** Each weather's grip on the table: the tide's swell, how fast the water moves, the run bonus. */
export const WEATHER_TIDE = {
  sun: { amp: 1.0, flow: 1.0, run: 0 },
  cloud: { amp: 1.06, flow: 1.05, run: 0 },
  mist: { amp: 0.9, flow: 0.85, run: 1 },
  storm: { amp: 1.25, flow: 1.35, run: -1 },
};

/**
 * The spots x time matrix: each spot's run at each of the four watches of the day, 1..5. A spot's
 * water turns over the day, so the same cast is not worth the same everywhere: the vent runs at
 * night, the flat at the ebb watches, the drop-off early. The planner draws this grid, so a plan
 * can put the right spot against the right hour.
 */
export const SPOT_TIME = [
  { id: 'reed', runs: [4, 3, 2, 2] }, // reed bank: dawn and morning
  { id: 'flat', runs: [2, 4, 4, 1] }, // tidal flat: the daylight ebb
  { id: 'jetty', runs: [3, 3, 4, 2] }, // sunken jetty: afternoon
  { id: 'hole', runs: [2, 2, 3, 5] }, // deep hole: night
  { id: 'drop', runs: [5, 3, 2, 2] }, // the drop-off: the early tide
  { id: 'kelp', runs: [3, 4, 3, 2] }, // kelp forest: midday
  { id: 'wreck', runs: [2, 3, 4, 4] }, // old wreck: late
  { id: 'vent', runs: [1, 2, 3, 5] }, // volcano vent: night, when the tide turns
];

/** The four watches a day is read in, one per two casts. */
export const WATCHES = ['DAWN', 'MORNING', 'AFTERNOON', 'NIGHT'];

/** The spot's run in one watch, 1..5. */
export function spotRun(spotId, watch) {
  const row = SPOT_TIME.find((entry) => entry.id === spotId);
  return row ? row.runs[((watch % 4) + 4) % 4] : 1;
}

/** For one watch, the spots ordered by their run, best first: [{ spot, run }]. */
export function bestSpots(watch) {
  return SPOTS
    .map((spot) => ({ spot, run: spotRun(spot.id, watch) }))
    .sort((a, b) => b.run - a.run || a.spot.name.localeCompare(b.spot.name));
}

/** A day's tide phase and weather, from the season seed and the day number. */
export function daySky(random, day) {
  const phase = random() * Math.PI * 2;
  const amp = 1.2 + random() * 0.5;
  const drift = 0.5 + random() * 0.7;
  const weatherRoll = random();
  const weather = day === SEASON.days ? 'storm' : weatherRoll < 0.2 ? 'mist' : weatherRoll < 0.42 ? 'cloud' : 'sun';
  return { phase, amp, drift, weather, wind: 0.4 + random() * 1.6 };
}

/**
 * One day's table: cells[cast][band] = { height, flow, stars, hint, band, cast }.
 * Height is a sine of the hour plus the band's offset, flow is its slope, and the run rating
 * counts the species whose tide and height window the cell matches.
 */
export function makeTable(day, sky, unlockedSpecies) {
  const rows = TIDE_BANDS.length;
  const grip = WEATHER_TIDE[sky.weather] ?? WEATHER_TIDE.sun;
  const cells = [];
  for (let cast = 0; cast < SEASON.casts; cast += 1) {
    const column = [];
    for (let band = 0; band < rows; band += 1) {
      const phase = sky.phase + (cast / SEASON.casts) * Math.PI * 2 + (band - 1) * 0.62;
      const height = Math.round((2.2 + sky.amp * grip.amp * Math.sin(phase)) * 10) / 10;
      const flow = Math.round(Math.abs(2.4 * grip.flow * Math.cos(phase)) * 10) / 10;
      const bandName = TIDE_BANDS[band];
      let score = 0;
      let hint = null;
      let hintWeight = -1;
      for (const species of SPECIES) {
        if (!unlockedSpecies.has(species.id)) continue;
        const tideMatch = species.tide === bandName ? 1 : 0.18;
        const heightMatch = height >= species.height[0] && height <= species.height[1] ? 1 : 0.3;
        let spotWeight = 0;
        for (const spot of SPOTS) spotWeight = Math.max(spotWeight, spotSpeciesWeight(spot.id, species.id));
        const weight = tideMatch * heightMatch * spotWeight;
        if (weight > hintWeight) {
          hintWeight = weight;
          hint = species;
        }
        score += tideMatch * heightMatch * Math.min(1, spotWeight / 4);
      }
      const stars = Math.max(0, Math.min(5, Math.round(score * 1.9 + flow * 0.5 + grip.run)));
      column.push({ cast, band, bandName, height, flow, stars, hint: hint ? hint.id : null });
    }
    cells.push(column);
  }
  return cells;
}

/**
 * How strongly a spot favours a species, by the species' tier: a spot runs a few families well
 * and the rest poorly, so the eight spots together cover the whole roster.
 */
const FAMILY_ORDER = ['minnow', 'perch', 'bream', 'carp', 'pike', 'tench', 'eel', 'flounder', 'gar', 'sturgeon', 'ray', 'roach'];

function spotSpeciesWeightRaw(spotId, family) {
  const spotIndex = SPOTS.findIndex((spot) => spot.id === spotId);
  const familyIndex = FAMILY_ORDER.indexOf(family);
  if (spotIndex < 0 || familyIndex < 0) return 0;
  const n = (spotIndex * 5 + familyIndex * 7) % 12;
  if (n === 0) return 6;
  if (n <= 2) return 4;
  if (n <= 4) return 3;
  if (n <= 6) return 2;
  if (n <= 8) return 1;
  return 0;
}

/** A spot's pull on one species, by the species' family. */
export function spotSpeciesWeight(spotId, speciesId) {
  return spotSpeciesWeightRaw(spotId, speciesId.split('-')[0]);
}

/** The species a spot can put on the line today, as [speciesId, weight] pairs, unlocked only. */
export function spotSlate(spotId, unlockedSpecies) {
  return SPECIES
    .filter((species) => unlockedSpecies.has(species.id))
    .map((species) => [species.id, spotSpeciesWeight(spotId, species.id)])
    .filter(([, weight]) => weight > 0);
}

/** A fresh, unplanned table: every column empty. */
export function emptyPlan() {
  return new Array(SEASON.casts).fill(-1);
}

/** The plan's cells, or null where a cast is unplanned. */
export function planCells(table, plan) {
  return plan.map((band, cast) => (band < 0 ? null : table[cast][band]));
}

/** How well a cast's cell is running, 0..5 stars, for the bite and the draw. */
export function cellRun(cell) {
  return cell === null ? 1 : cell.stars;
}
