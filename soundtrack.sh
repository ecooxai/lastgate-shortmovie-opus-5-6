#!/bin/bash
# rebuilds the soundtrack from its source (js/score*.mjs, js/sfx*.mjs, js/synth.mjs). Not needed: out/film_final3.wav is included.
set -e; cd "$(dirname "$0")"; for p in 1 2 3 4 5 6; do JOIN=1 node js/audio.mjs out/j$p $p; done
node js/gate_audio.mjs; python3 tools/join_audio.py out/film_mix.wav; python3 tools/final_audio.py out/film_final3.wav
