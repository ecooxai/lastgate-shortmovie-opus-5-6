# The Last Gate: browser game, working notes

Run: `npm install`, `npm run dev`, then open http://localhost:5199/. Built version: `npm run build`, `npm run preview`.
WebGPU is the default. WebGL starts only when the player picks it on the start screen.

## What is in it
- Chapter 1, The Avenue (6 stages): tutorial, sword bearers, throwers and shells, hunters, brutes, giant.
- Chapter 2, The Bridge (5 stages): shelled run, brutes and throwers, rival duel.
- Chapter 3, The Breach (5 stages): Titan beams, last line, Warden, the heart.
- Endless: waves that grow, a giant every 5 waves, a reward every 2. Best wave and score are kept in the browser.
- Three difficulty levels, checkpoints with Continue, rewards between stages, cars that explode.

## Tools
- `tools/view.mjs name query js…` pictures; `tools/run.mjs query seconds skill` bot plays a chapter (env TEMPO, SEED, BASE)
- `tools/flow.mjs [base]` start screen, keys, pause, death, retry, backend choice, with and without WebGPU
- `tools/bench.mjs` frame cost on both backends; `tools/audio.mjs` sound names and peaks; `tools/title.mjs` start screen pictures

## How frame cost is measured
Headless Chrome on the shared Mac. The bot plays, each frame is submitted and the GPU is waited for: ms = CPU + GPU.
This is not a real display's fps. `batch` waits once per 10 frames, `frame` waits every frame.

## Log
| time (PST, 24 Dec) | change | measured |
|---|---|---|
| 04:45 to 05:10 | engine, film grade, looks | first picture |
| 05:10 to 08:02 | pause (usage limit) | nothing done |
| 08:02 to 08:31 | playable chapters, enemies, bosses, UI, sound, bot, draw optimisation | avenue high 1080p: WebGPU 8.6 ms, WebGL 12.5 ms |
| 08:36 | throwers, brutes, shells, cars, rewards, longer chapters, harder balance | bot finishes all chapters on easy, normal, hard; endless ends at wave 27, 17 (normal), 7 (hard) |
| 08:38 | start screen pictures | ch1 stage 2 high 1080p, batch: WebGPU 8.7 ms, WebGL 13.0 ms; 291 / 279 draws; 3.4 M triangles over all passes; load 300 / 970 ms from the local server |
| 08:41 | built version checked | flow test passes with and without WebGPU, bot finishes all chapters on WebGL, no console errors |

## Not tested
A real gamepad, a real display's frame rate, other browsers, other GPUs, a human player. Sound was checked for names and peaks only; nobody has listened.
