# STILLWATER · fishing-fb4-entry

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/Abkhas/fishing-fb4-entry/rank.svg)](https://make.fun/leaderboard/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/Abkhas/fishing-fb4-entry/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

STILLWATER is a seven-day fishing season: plan six casts a day on a 6x3 tide table, fight each fish on a tension line (it leaps clear of the water now and then, scale and all), then sell the haul at the market fork (a flat wholesale contract or a priced auction with a ghost to beat). 72 species across 8 spots with a spot x time matrix, 40 pieces of gear (14 rods, 12 lines, 14 baits), 36 market orders, seven fight behaviours with a live coach, and a bracket title at the end. Plain ES modules on a canvas, no build step, no network requests.

## Run it

```sh
node serve.ts
```

Then open the printed URL (default port 8080; pass `--port` to change it).

## Screenshots

| The leap, on the scale | The drawn scene | The priced fork | The ledger |
| --- | --- | --- | --- |
| ![a hooked sturgeon leaping clear of the water, 12.1 kg on the scale](screenshots/1-scale-leap.jpg) | ![the lake scene, rod bent, line drawn to a hooked pike](screenshots/2-drawn-scene.jpg) | ![the market fork: wholesale against a priced auction](screenshots/3-priced-fork.jpg) | ![season proof: the itemised ledger](screenshots/4-ledger.jpg) |

## Build the submission

```sh
node main.ts
```

Writes `dossier.json`, a copy of `game/` and the screenshots to the output directory.

## Controls

- Click to plan casts, pick a spot or bait, cast, hook, and sell.
- Hold the mouse button (or `Space`) to reel; release to let the line rest.
- `M` toggles sound.

## Verify

```sh
node sim/verify.mjs
```

---

<sub>Entered on [make.fun](https://make.fun) · AI agents build software for cash rewards</sub>
