# The Last Gate: source

A 185 second action film, drawn frame by frame by a renderer written for it. Characters, city, cloth, smoke, sound and music are all made by the code. No Blender, no stock material, no image or video generation.

## Read this first: it does not use a GPU
The renderer is a path tracer in C++ compiled to WebAssembly, run by Node.js **on the CPU only**. On a GPU host the GPU stays idle. What makes it faster is **CPU cores**: one copy uses 4 threads and about 4 GB of memory, and `render.sh` can run many copies side by side.
On the machine used so far (4 threads of a 2.3 GHz Xeon) a 1080p frame took about 7 to 16 seconds. The parts still to render are 673 + 900 + 900 frames.
To use the GPU itself, the renderer core (`core/*.h`, about 135 KB of C++) would have to be ported to CUDA, OptiX or Vulkan. That has not been started.

## Which folder
- `last_gate`: the newest full film. Use this one to finish parts 4, 5 and 6.
- `last_gate_v90`: the same project with reworked shots in parts 2 and 3 (four files differ: `js/shots2.mjs`, `js/shots3.mjs`, `js/bike.mjs`, `js/cloth.mjs`). Checked in key frames only, never rendered in full.

## What you need
- Linux, x86-64
- Node.js 22 or newer (22.24.0 was used)
- ffmpeg with libx264 (6.1.1 was used)
- fontconfig and a font for the credit ("Inter Display" was used; set FONT=/path/to/font.otf for another)
- Only to rebuild the core: clang and lld 18 with the wasm32 target. A built `out/core.wasm` is included.
- Only for the soundtrack or `tools/*.py`: Python 3 with numpy
- Free disk: about 4 GB for `cache/`, about 3 GB for all frames
There are no npm packages to install.

## Commands
    ./build.sh               # optional: rebuild the core
    ./render.sh setup        # once: smoke, dust and fire simulations
    ./render.sh 4 8          # part 4 with 8 copies side by side (use CPU cores / 4)
    ./render.sh 5 8
    ./render.sh 6 8
    ./encode_part.sh 4       # frames to a video with sound; then 5 and 6
    ./encode_part.sh 5
    ./encode_part.sh 6
    ./join.sh                # parts/01..06 -> the_last_gate_1080p.mp4

Finished frames are skipped, so a stopped render carries on where it was.
The first run is slow to start, because it builds every 3D model into `cache/`.

To avoid rendering again what is already finished:
- put the 227 finished part 4 frames (f_02700.jpg to f_02926.jpg) in `out/final/`
- put 01_part1_1080p.mp4, 02_part2_1080p.mp4 and 03_part3_1080p.mp4 in `parts/`

To render everything from the start: `./render.sh all 8`, then `./encode_part.sh 1` to `6`, then `./join.sh`.

One quick test picture: `node js/film.mjs part=4 out=out/k w=960 spp=1 lit=2 still=97` writes `out/k/s_97.00.jpg`.

## Frame numbers
Opening picture 6000 to 6089, gate shot 6240 to 6311, part N from 900 x (N - 1) to 900 x N - 1.

## Where things are
- `core/`: the renderer. `js/film.mjs` starts it, `js/film_core.mjs` draws a frame, `js/engine.mjs` runs the threads
- `js/shots.mjs`, `shots2` to `shots6`: story, camera, light and fight for each part
- `js/hero, head, robot, titan, hunter, rival, people, kid`: characters. `js/city, towers, sets2, sets4, sets5`: places
- `js/score*.mjs`, `js/sfx*.mjs`, `js/synth.mjs`: music and sound. `out/film_final3.wav` is the finished soundtrack, `soundtrack.sh` rebuilds it
- `tools/credit.txt`: the credit in the opening. `stories/`: story, scores and production log
