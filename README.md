# The Lantern Keeper's Last Night

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/BlancheVall/point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/BlancheVall/point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)


A complete original point-and-click game, built for the make.fun
"Make the best point and click game" bounty.

Mara, the lighthouse keeper, has one night left before the tide turns:
the supply ship passes the point at eleven, and the great brass lantern
is still dark. Read the tide chart, find the hidden brass key, open the
sea chest, oil the lantern and light the lamp — while the gull on the
windowsill remembers everything you do.

## How to play

- **Click the floor** — Mara walks there at once.
- **Click a hotspot** (brass lantern, tide chart, sea chest, gull, window)
  — Mara walks over and uses it; hover to see what it answers back.
- **Click an inventory item** to hold it up and hear about it.
- **M** toggles sound, **Esc** clears the selected item.

## How to run

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser. No build step,
no network requests: all art is drawn on canvas and all sound is WebAudio.

## Files

- `game/index.html` — the page
- `game/src/main.js` — boot, loop, screenshot staging (`?shot=start|play|end`)
- `game/src/world.js` — state, inventory, walking
- `game/src/render.js` — the painted cottage interior and HUD
- `game/src/input.js` — clicks, hover labels, cursor
- `game/src/dialogue.js` — hotspot answers and the remembering gull
- `game/src/audio.js` — WebAudio sounds
- `game/src/config.js` — tuning numbers and palette
- `main.ts` — the make.fun hand-in program (`MAKEFUN_OUTPUT_DIR=out node main.ts`)
- `shots.json` — the three screenshots
