// The fish: seventy-two species, each a family and a look put together, with its weight range,
// tide, depth window, fight power, bait pull and the few numbers its drawing needs. The roster is
// built from the family and look tables below, so every species is real data: a name, a size, a
// behaviour and an art spec, never a placeholder. Rules live in fishing.js, art in render.js.

// What each fish family does in a fight, and how it reads on the diagram.
export const BEHAVIOURS = {
  runner: { id: 'runner', name: 'RUNNER', tell: 'Takes line in long bursts', counter: 'Ease on the burst, reel on the lull', pull: [2.6, 1.55], dip: 0.45 },
  thrasher: { id: 'thrasher', name: 'THRASHER', tell: 'Shakes its head in tight bursts', counter: 'Short pumps: reel, wait, reel', pull: [2.2, 1.9], dip: 0.7 },
  diver: { id: 'diver', name: 'DIVER', tell: 'Boars down and holds', counter: 'Hold through the dive, then lift', pull: [1.8, 2.25], dip: 0.85 },
  jumper: { id: 'jumper', name: 'JUMPER', tell: 'Leaps clear of the water', counter: 'Ease while it is in the air', pull: [2.4, 1.35], dip: 0.3 },
  bulldog: { id: 'bulldog', name: 'BULLDOG', tell: 'Settles low and pulls steady', counter: 'Stay in the band, keep the combo', pull: [1.65, 2.05], dip: 0.95 },
  sulker: { id: 'sulker', name: 'SULKER', tell: 'Goes dead, then bolts', counter: 'Reel hard on the bolt', pull: [1.5, 2.5], dip: 0.6 },
  weaver: { id: 'weaver', name: 'WEAVER', tell: 'Crosses left and right', counter: 'Follow it, do not over-pull', pull: [2.0, 1.7], dip: 0.5 },
};

const FAMILIES = [
  { id: 'minnow', word: 'MINNOW', tier: 0, kg: [0.2, 0.9], tide: 'EBB', height: [1.1, 2.7], depth: 0, power: 0.55, speed: 1.6, behaviour: 'runner', art: { len: 46, h: 0.42, color: '#9fbf8a', belly: '#e8f0d8', fin: '#6f8f5e', eye: 0.9 } },
  { id: 'perch', word: 'PERCH', tier: 0, kg: [0.6, 2.4], tide: 'SLACK', height: [1.4, 3.1], depth: 0, power: 0.8, speed: 1.2, behaviour: 'thrasher', art: { len: 72, h: 0.5, color: '#e08a3c', belly: '#f7d9a8', fin: '#b05a22', stripes: 5, eye: 1 } },
  { id: 'bream', word: 'BREAM', tier: 1, kg: [1.2, 4.5], tide: 'EBB', height: [1.2, 2.9], depth: 1, power: 1.0, speed: 1.0, behaviour: 'bulldog', art: { len: 96, h: 0.58, color: '#c8d6d9', belly: '#f2f7f6', fin: '#8da4a8', eye: 1 } },
  { id: 'carp', word: 'CARP', tier: 1, kg: [2.0, 7.0], tide: 'FLOOD', height: [0.9, 2.5], depth: 1, power: 1.25, speed: 0.8, behaviour: 'diver', art: { len: 112, h: 0.52, color: '#a8875c', belly: '#e2cfa9', fin: '#7a5d38', whiskers: true, eye: 0.8 } },
  { id: 'pike', word: 'PIKE', tier: 1, kg: [1.5, 6.0], tide: 'EBB', height: [1.5, 3.4], depth: 1, power: 1.5, speed: 1.3, behaviour: 'sulker', art: { len: 128, h: 0.36, color: '#6f8f57', belly: '#dfe8c4', fin: '#4c6638', teeth: true, spots: 7, eye: 1 } },
  { id: 'tench', word: 'TENCH', tier: 1, kg: [1.0, 4.2], tide: 'SLACK', height: [1.3, 3.0], depth: 1, power: 1.1, speed: 0.75, behaviour: 'bulldog', art: { len: 108, h: 0.5, color: '#7d8f4e', belly: '#d9d8a0', fin: '#5c6b36', spots: 5, eye: 0.9 } },
  { id: 'eel', word: 'EEL', tier: 2, kg: [0.8, 3.0], tide: 'SLACK', height: [1.8, 3.6], depth: 2, power: 1.15, speed: 1.4, behaviour: 'weaver', art: { len: 150, h: 0.18, color: '#9fc9b8', belly: '#d8efe4', fin: '#7fa898', eel: true, eye: 0.7 } },
  { id: 'flounder', word: 'FLOUNDER', tier: 2, kg: [2.0, 8.0], tide: 'FLOOD', height: [1.0, 3.0], depth: 2, power: 1.05, speed: 0.9, behaviour: 'bulldog', art: { len: 104, h: 0.62, color: '#d9b45a', belly: '#f2e3b0', fin: '#a8842f', flat: true, spots: 4, eye: 0.8 } },
  { id: 'gar', word: 'GAR', tier: 2, kg: [2.5, 9.0], tide: 'EBB', height: [1.4, 3.3], depth: 1, power: 1.6, speed: 1.25, behaviour: 'diver', art: { len: 168, h: 0.26, color: '#8a9a6b', belly: '#e2e8cc', fin: '#61704a', teeth: true, eye: 1 } },
  { id: 'sturgeon', word: 'STURGEON', tier: 3, kg: [8.0, 30.0], tide: 'SLACK', height: [2.0, 3.6], depth: 2, power: 2.2, speed: 0.7, behaviour: 'bulldog', art: { len: 190, h: 0.44, color: '#5c6e7d', belly: '#cdd8dd', fin: '#40505c', scutes: 6, whiskers: true, eye: 0.7 } },
  { id: 'ray', word: 'RAY', tier: 3, kg: [5.0, 22.0], tide: 'FLOOD', height: [1.6, 3.5], depth: 2, power: 1.9, speed: 0.6, behaviour: 'jumper', art: { len: 150, h: 0.55, color: '#6b6f86', belly: '#c9cede', fin: '#4a4e63', spots: 6, eye: 0.6 } },
  { id: 'roach', word: 'ROACH', tier: 0, kg: [0.3, 1.4], tide: 'FLOOD', height: [1.1, 2.8], depth: 0, power: 0.6, speed: 1.5, behaviour: 'weaver', art: { len: 58, h: 0.44, color: '#a9c4a3', belly: '#eef3e4', fin: '#7f9a78', eye: 0.9 } },
];

// The looks: a colour set, a marking and a size lean over its family. Family and look alternate
// through the roster so neighbours in the list look different.
const LOOKS = [
  { word: 'COPPER', color: '#c98a4a', belly: '#f4dfb8', fin: '#95612f', mark: 'none', lean: 1.0 },
  { word: 'SILVER', color: '#b9c9cf', belly: '#eef4f6', fin: '#82959c', mark: 'stripes', lean: 0.92 },
  { word: 'MOSS', color: '#87995c', belly: '#dde5bd', fin: '#5f703a', mark: 'spots', lean: 1.04 },
  { word: 'MOON', color: '#7f8aa8', belly: '#d6dbea', fin: '#565f7a', mark: 'none', lean: 1.12 },
  { word: 'EMBER', color: '#c06a44', belly: '#f2cfa8', fin: '#8e4526', mark: 'stripes', lean: 0.96 },
  { word: 'GLASS', color: '#9fc3b2', belly: '#dff0e4', fin: '#6f9788', mark: 'spots', lean: 0.88 },
];

export const SPECIES = [];
FAMILIES.forEach((family, familyIndex) => {
  for (let lookIndex = 0; lookIndex < LOOKS.length; lookIndex += 1) {
    const look = LOOKS[lookIndex];
    const n = familyIndex + lookIndex;
    const art = { ...family.art, color: look.color, belly: look.belly, fin: look.fin };
    if (look.mark === 'stripes') art.stripes = 3 + (n % 4);
    else if (look.mark === 'spots') art.spots = 4 + (n % 5);
    if (n % 7 === 3) art.whiskers = true;
    if (n % 9 === 5) art.teeth = !art.eel;
    const low = Math.round(family.kg[0] * look.lean * 10) / 10;
    const high = Math.round(family.kg[1] * look.lean * 10) / 10;
    SPECIES.push({
      id: `${family.id}-${look.word.toLowerCase()}`,
      name: `${look.word} ${family.word}`,
      tier: family.tier,
      kg: [Math.max(0.1, low), Math.max(low + 0.2, high)],
      tide: family.tide,
      height: family.height,
      depth: family.depth,
      power: Math.round(family.power * (0.92 + (n % 3) * 0.08) * 100) / 100,
      speed: family.speed,
      behaviour: family.behaviour,
      art,
    });
  }
});

export function speciesById(id) {
  for (const species of SPECIES) if (species.id === id) return species;
  return SPECIES[0];
}

/** The fight behaviour of a species, or the first one when an id is unknown. */
export function behaviourById(id) {
  return BEHAVIOURS[id] ?? BEHAVIOURS.runner;
}

/** How much of the roster fights each way, as [{ behaviour, count, share }], most common first. */
export function behaviourShare() {
  const counts = {};
  for (const species of SPECIES) counts[species.behaviour] = (counts[species.behaviour] ?? 0) + 1;
  return Object.values(BEHAVIOURS)
    .map((behaviour) => ({ behaviour, count: counts[behaviour.id] ?? 0, share: (counts[behaviour.id] ?? 0) / SPECIES.length }))
    .sort((a, b) => b.count - a.count);
}

/**
 * The weight of one landed fish, from its species' range and a 0..1 roll. A square-root roll
 * leans the day's log toward keepers without ever leaving the range.
 */
export function rollWeight(species, roll) {
  const [low, high] = species.kg;
  const t = Math.sqrt(roll);
  return Math.round((low + (high - low) * t) * 10) / 10;
}
