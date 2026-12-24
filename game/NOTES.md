# The Last Gate: browser game, working notes

Run: `npm install`, `npm run dev`, then open http://localhost:5199/ (built version: `npm run build`, `npm run preview`).
Pose lab: `/?lab=l1,l2&cape`. Picture test: `node tools/shot.mjs out.jpg "query" "js" [w] [h]`.

## State (2026-12-24, after the 05:10 to 08:02 PST pause)
- Done: engine (WebGPU, WebGL on request), film meshes, looks, animation core, cape, sword drawing.
- Written, never run: fx.js, level.js, fighter.js, player.js.
- Missing: world loop, camera, input, enemies, director, UI, sound, bot. boot.js is a stub, so the game page is empty.

## Next
1. First playable on the avenue: camera, input, copies, HUD, win and lose.
2. Hunter, giant, rival, heart; chapters, checkpoints, endless.
3. Sound, bot, frame times on both backends, build and preview check.

## Log
| time (PST) | change | measured |
|---|---|---|
| 05:05 | film grade, storm look | WebGPU: 85 draws, 1.85 M triangles, load 36 ms from the local server, no console errors |
| 05:10 | fx, level, fighter, player written | not run |

Self-score: none yet, nothing is playable.
