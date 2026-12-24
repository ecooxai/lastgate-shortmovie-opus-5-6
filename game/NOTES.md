# The Last Gate: browser game, working notes

Run: `npm install`, `npm run dev`, then open http://localhost:5199/. Built version: `npm run build`, `npm run preview`.
WebGPU is the default. WebGL starts only when the player picks it on the start screen.

## What is in it
- Chapter 1, The Avenue (6 stages): tutorial, sword bearers, throwers and shells, hunters, brutes, giant. People of the city run past at the start; in stage 2 three groups wait behind the wrecks and run for the gate when you reach them (they cannot be hurt).
- Chapter 2, The Chase (4 stages): hover-bike down an endless street, copies on bikes, hunters, wreck rows, the Alpha, a crash into the tower.
- Chapter 3, The Tower (5 stages): office, enemies through the windows, atrium, dark server hall with stalkers, gunship on the roof.
- Chapter 4, The Bridge (6 stages): shield bearers, shelled run, three gun posts, brutes and throwers, rival duel.
- Chapter 5, The Breach (5 stages): Titan beams, last line, Warden, the heart.
- Endless: waves that grow, through four places (avenue, bridge, breach, roof), five waves each and a boss at the end of each, then round again harder. Stalkers from wave 5, a reward every 2. Best wave and score are kept in the browser.
- Fallen burning blades can be picked up, used as a second blade for 16 s, or thrown (G, gamepad RT).
- Three difficulty levels, checkpoints with Continue, rewards between stages, cars that explode.

## Tools
- `tools/view.mjs name query js…` pictures; `tools/run.mjs query seconds skill` bot plays a chapter (env TEMPO, SEED, BASE)
- `tools/flow.mjs [base]` start screen, keys, pause, death, retry, backend choice, with and without WebGPU
- `tools/bench.mjs` frame cost on both backends; `tools/audio.mjs` sound names and peaks; `tools/title.mjs` start screen pictures
- `tools/pad.mjs` simulated gamepad; `tools/hitch.mjs` long frames; `tools/frame.mjs` how well the camera frames the fight
- `tools/lost.mjs` lost graphics device; `tools/soak.mjs` memory over many chapter changes
- In web addresses for tests the chapters are `ch=1`, `run`, `2`, `3`, `4`, `endless`, in story order; the log below uses these ids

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
| 08:45 to 09:10 | The Tower and the gunship; camera rises over obstacles; warm-up covers high places | 1080p high, batch: tower 3.5 to 4.7 ms WebGPU, 5.3 to 7.3 ms WebGL; no new pipelines during play |
| 09:28 | burning blades, streaked blade trail, limit on summed flashes | bots win ch1, ch3, ch4 (hard) on WebGPU and ch2 on WebGL |
| 09:28 | fixed: the tower lost all ambient light (a NaN from the new camera, so it came in after 08:45) | median picture brightness of tower stage 0: 17 before, 66 after (0 to 255) |
| 09:28 | new camera against old, tower stages 0 to 3, 4 runs of 60 s each | camera nearer than 2.2 m: 7.8/4.2/4.7/1.9 % against 12.0/9.1/13.1/8.1 %. Locked enemy out of picture: 11.4/16.6/4.8/0.8 % against 5.7/16.9/9.2/0.3 %, so worse in stage 0. An earlier 40 s comparison was thrown away: it ran with the light bug |
| 09:40 | built version (24 MB) checked with flow and bots, no errors | 1080p high, batch, WebGPU / WebGL ms: avenue 8.9 / 8.5, tower 4.3 / 8.3, bridge 3.4 / 4.3, breach 6.2 / 23.2. Breach WebGL repeated three times: 9.4, 7.5, 7.6, so 23.2 is taken as noise from the shared machine |
| 09:42 | camera: raised view keeps enemy and hero in the picture, swings out of corners, levels after a fight. `tools/frame.mjs q sec seeds` now uses seeded runs and repeats exactly | 8 seeds of 45 s, too near (<2.2 m): office 10.1 % (before 08:45), 5.3 % (4851d8c), 2.3 % now; lower than both in all 8 stages tested. The unseeded figures in the row at 09:28 are weaker evidence than these |
| 09:47 | fixed: enemies meant to break in through the tower windows almost always fell short and dropped down the front, in every seed looked at. Earlier tower wins and tower balance figures were made with those enemies missing | 18 runs: none lost now |
| 09:47 | fixed: enemies ran against furniture and cars without going round | 6 seeds of 60 s, 7 stages: longest jam 46.5 s before, 2.5 s after; jammed share of far chases in the office 50.7 % before, 3.6 % after |
| 09:47 | full chapters after these changes | bot wins ch1, ch2 (hard), ch3, ch4 on WebGPU and ch2 on WebGL, no errors |
| 09:55 | thick beams and smoke fade close to the camera; shadow ripples at low removed; flashes limited | seeded, 60 pictures per stage: worst washed-out frame in breach stage 2, 26.2 % before, 7.1 % after. A limit on explosion light made no difference to these figures |
| 09:55 | brightness at low, medium, high in real-time play, bridge | all settle at 117 to 120. One of 8 runs of low on WebGL showed 153 to 165; not reproduced, not explained |
| 10:05 | solids are drawn nearest first | avenue 1080p high, same scene: WebGL 12.3 to 10.6 and 12.6 to 10.8 ms; WebGPU unchanged at 9.2 ms |
| 10:08 | Titan sweeps and gunship bomb runs are marked as one strip instead of a heap of rings | pictures; bots finish ch2 and ch4, no errors |
| 10:08 | shader warm-up is awaited behind the loading screen | built game, 720p, first 6 s of play, longest frame: WebGPU 583 to 585 ms before, none over 30 ms after; WebGL 253 and 176 ms before, 37 ms and none after |
| 10:08 | balance, 4 runs each: weak bot (skill .3) and average bot (.6) | all 96 runs finished. Deaths, weak bot, easy/normal/hard: ch1 0/0/1, ch2 0/0/1, ch3 0/2/7, ch4 0/3/14. Average bot: 0, 2 (ch4), 6 |
| 10:18 | far versions for six heavy models; far versions used at half the distance, and always in shadow and mirror when a model is over 20,000 triangles | avenue 3.36 to 2.35 M triangles. 1080p high, batch, WebGPU / WebGL ms, calm machine: avenue 7.7 / 8.8, tower 4.3 / 7.5, bridge 3.0 / 4.2, breach 5.0 / 6.9, Warden 6.6 / 7.8 |
| 10:18 | avenue and breach brighter, nearer to the film; combat lights turned down to match; no hard white spots on wet ground | avenue mean brightness 47 to 54 before, 84 to 90 (film 82 to 116); breach about 65 before, 87 (film about 110). Worst washed-out picture: avenue 15.1 %, breach 11.7 % (7.1 % before, so a little worse). Bots win ch1, ch2 on WebGL and ch3 (hard), ch4 on WebGPU |
| 10:26 | new chapter 2 of 5, The Chase: hover-bike down an endless avenue, copies on bikes, hunters, wreck rows, the Alpha. New: `src/game/ride.js`. Unlocks now count places in the story order, old saves are carried over | 1080p high, stage 2, batch: WebGPU 7.1 ms, WebGL 9.0 ms, 239 / 248 draws, 2.2 M triangles. Bot (skill .6, no perks) wins 3 of 3 in 126 to 140 s; hard on WebGL won in 201 s after 479 damage. Dying, retry, quit, next chapter checked by script |
| 10:39 | fixed in the chase: a dive that began close by had no target and turned the whole picture black (NaN) | the same seed plays through |
| 10:39 | start screen pictures taken again with the new light; built version (24 MB) checked | flow 31 checks and gamepad script pass, bots win all five chapters (three on WebGL), no console errors |
| 10:39 | long frames, built game | mixed. Clean runs show none over 37 ms at the start, but 3 of 8 startup runs and 2 of 5 chase runs had bunches of 100 to 800 ms frames, at a different time and chapter each run, with script time at 3 to 5 ms in the chase runs. Probably other programs using the GPU; not proven |
| 10:44 | chase: rows across the whole road are always low enough to hop, nothing tall reaches into the open lane | 4,000 random rows per density: rows with no way through 662 and 699 before, 0 now |
| 10:49 | heart: the two inner cage rings face the walkway instead of cutting the view; a thrown blade hits a kneeling giant's core; bike engine sound that follows speed (nobody has listened to it); soft flashes option | pictures and scripts |
| 10:49 | a lost graphics device shows a message and a reload button instead of a frozen picture | `tools/lost.mjs`, 8 checks pass. WebGL with a real lost context; WebGPU only by calling the callback |
| 10:52 | fixed: every chapter change leaked graphics memory (environment map generator, road mirror) | `tools/soak.mjs`: textures 36 to 106 in 6 rounds of 6 chapters before, 22 in every round now. Picture after a chapter change equals a direct load within 0.6 of 255 |
| 10:57 | the chase ends with a ramp and a crash through the one lit storey of a tower | pictures; bot wins easy, normal (WebGPU) and hard (WebGL) |
| 11:13 | where the bunches of long frames come from (`tools/control.mjs`) | an almost empty WebGPU page beside the game stalled at the same moments (within about 0.2 s, 5 minutes recorded). Alone, with no game running, the empty page still had 11 frames of 70 to 526 ms in 4 s. So they come from other GPU use on this machine |
| 11:03 | real time, pixel ratio 2 (1512 x 900 window, drawn at 2268 x 1350), high, 10 s each | middle frame 16.6 to 16.9 ms in all six runs (headless Chrome is tied to 60 Hz). 95th percentile 18.5 to 20.2 ms in five; the WebGPU chase run fell into a bunch of long frames (134 ms) |
| 11:17 | hits on bosses give score; reward cards sit above the road while riding | bots win the last stage of all five chapters (three on WebGPU, two on WebGL), no errors |
| 11:24 | fire, smoke and flying rubble thin out where they stand between the eye and the hero; on the bridge the camera stays inside the railing | before, 2 of 2 breach pictures hid the hero; after, visible in 8 of 8 (bridge and breach). Bridge framing over 6 seeded runs per stage: hero out of the picture 0 to 0.5 % of the time (0 before). Bots win all five chapters, bridge also on hard WebGL. Breach stage 2, high 1080p, batch: WebGPU 5.3 ms, WebGL 7.7 ms |
| 11:28 | the camera keeps the hero in view while an enemy high in the air is locked | the same 36 seeded fights before and after (54,000 frames): hero low in the picture with a high enemy locked in 22 frames before, 9 after; worst position -1.45 before (out of view), -1.12 after (still just out, for a few frames). Gunship: 0.6 % of the time at the edge before, 0 after |
| 11:36 | tower: the film's low gold sun. No window got any sun before (computed); one of 46 towers is left out and the sun turned, lighter walls, warm haze, server hall still dark | pictures beside the film. High 1080p, batch: office WebGPU 4.5 ms, WebGL 7.7 ms; atrium 3.8 / 6.1 ms. Bots win on normal (WebGPU) and hard (WebGL) |
| 11:36 | the hero is not drawn while the camera is forced closer than 0.8 m | happens in 6 of 20,000 frames over five stages |
| 11:42 | roof under a clear sky with the skyline sunk round it, bridge in gold haze, both after the film; start pictures for the two taken again | pictures beside the film. High 1080p, batch: roof WebGPU 3.5 ms, WebGL 4.3 ms; bridge 3.2 / 3.8 ms. Bots win roof (hard WebGPU, normal WebGL) and bridge (both), no errors |
| 11:47 | avenue and chase in the film's light: warm glow at the end of the street instead of grey; new start pictures for avenue, chase, Endless | High 1080p, batch: avenue WebGPU 7.5 to 7.9 ms (3 runs; a fourth, earlier run gave 14.6 with stalls and is not counted, cause taken to be other load, not proven), WebGL 10.3; chase 7.4 / 8.9. Bots win avenue (normal WebGPU, hard WebGL) and chase (both), no errors |
| 11:54 | the heart: a big star of branching plasma like the film's, cage struts turned behind it so it is never hidden | High 1080p, batch: WebGPU 2.7 ms, WebGL 3.3 ms, 78 draws. Bots win the last stage and the whole chapter (normal WebGPU, hard WebGL), no errors |
| 12:03 | camera pushed against the hero in tight places: two ideas tried, neither helped, both taken out | 24 bot fights per place and version: nearer than .95 m in 0.21 / 0.16 / 0.38 % of frames (office, atrium, server hall), at most 0.7 s at a time; sliding behind the hero in doorways 0.46 / 0.20 / 0.65 %; swinging round faster 0.23 / 0.22 / 0.40 %. Known limit |
| 12:05 | tower walls dressed: wainscot, binder shelves, wall screens, notice boards, ducts | High 1080p, batch: office WebGPU 4.6, WebGL 7.7 ms; atrium 4.8 / 7.2. Bots win the chapter (normal WebGPU, hard WebGL), no errors |
| 12:13 | Endless travels: avenue, bridge, breach, roof, five waves each with its own boss (giant, rival, Warden, gunship), then round again; the Titan's beam at the breach; waves hit harder from 11 on; the next place loads during play | tools/travel.mjs: 23 waves WebGPU, 44 waves WebGL without errors, geometries level off near 550, heap 100 to 177 MB. Same light as in the chapters. Bots that can die (normal, 9 runs): wave 10 to 31, 2.6 to 13 min. Try again from bridge, breach and roof works. High 1080p, wave 18: WebGPU 4.3, WebGL 5.7 ms |
| 12:26 | Chapter 1: the film's people run for the gate at the start, and a rescue of three groups in stage 2. New `src/game/folk.js`, `tools/folk.mjs` (twelve poses a stride, head, hair and body in one mesh). Unused poses removed from the avenue. Sandbags are solid. Cloth no longer shines in the rain. Giants no longer appear on top of the player at the end of the street | Bots win on easy, normal, hard, both backends. High 1080p start of chapter 1: WebGPU 7.6, WebGL 10.3 ms, 300 draws (before 7.5 to 7.9 and 10.3, 290). Avenue 5.5 to 3.4 MB, people 2.3 MB. No new shader builds during play |
| 12:30 | Bridge: things people dropped, a bus across the end. Breach: the last held line (sandbags, hedgehogs, barriers, wrecks) | Bots win both on easy, normal, hard, both backends. High 1080p: bridge 3.1 / 4.4 ms, 147 / 135 draws; breach 5.4 / 8.8 ms, 234 / 211 draws (WebGPU / WebGL) |
| 12:33 | Shield bearer: new enemy with the robot's armour plate, blocks from the front, breaks on heavy, launch, thrown blade, blast or enough light hits; in the bridge, the breach and Endless | bots win ch3 normal WebGPU 104 s, ch3 hard WebGL 125 s, ch4 normal WebGL 162 s; Endless from wave 8 to 10; no errors |
| 12:40 | Flow test pressed keys behind the loading screen when the machine was busy (4 WebGPU input checks failed once, reproduced under load); G.hold shows the loading state and flow/pad wait for it. The game itself was right | under load, before: fails in 1 of 3 rounds; after: 5 rounds of flow 31, pad 17, lost 8, no fails |
| 12:42 | Shield bearer keeps the plate up until just before its strike; blows from the front do half damage while it still has the plate | 24 bot fights: plate broken first in 17 (before 13), median kill 3.75 s; elite 4, copy 1.75 |
| 12:49 | Gun posts: new enemy and a new bridge stage 'Silence the guns' (three guns, red beam, bursts stopped by cover, parry returns them); also in the breach and Endless from wave 7, dropped from above | bots win ch3 on easy, normal, hard, ch4 from stage 2; Endless WebGPU to wave 40, WebGL to 24, geometries 550, heap 110-147 MB, no errors; built version flow 31, pad 17, lost 8 |
| 12:54 | Long GPU waits seen in hitch runs explained: an empty control page (tools/control-gpu.mjs) gets the same clusters on this shared machine, up to 747 ms with nothing of the game running; the regular 50-100 ms frame came from the test's own pause every 200 frames | no new shaders and no first uploads in play on either backend; CPU 2-4 ms per frame |
| 12:55 | Objective hint brighter and larger; HUD text grows on tall screens (1.2x from 1000 px, 1.5x from 1300 px) | looked at 1280x720, 1920x1080, 2560x1440, 2560x1080 |
| 12:58 | Balance: healing now depends on difficulty (1.2 / .8 / .45), because longer fights with more kills had made Last Stand too easy | 4 runs each, weak (.3) / average (.6) bot, deaths on hard: ch1 0/0, ch2 3/3, ch3 1/1, ch4 5/3; on normal 0/0, 1/1, 0/0, 0/0; all 64 runs finished |
| 13:02 | Fixed: a file that failed to download left the loading screen up for ever. Now three tries per file, then a message with Try again; the same if the game code itself does not arrive. New tools/net.mjs | chapter 1 at 20 Mbit/s and 60 ms delay starts after 5.2 s; first load 8.9 MB (ch1), 6.5-6.9 (run, 2, 3, endless), 12.6 (ch4), music comes after; net 6 ok, flow 31 ok |
| 13:03 | Fixed: the game did not start when the browser blocks storage; without a mouse lock the camera could only turn while a button was held. New tools/edge.mjs | edge 20 ok on both backends (4 window sizes, blur, storage, mouse lock), flow 31 ok |

## Not tested
A real gamepad, a real display's frame rate, other browsers, other GPUs, a human player. Sound was checked for names and peaks only; nobody has listened.
