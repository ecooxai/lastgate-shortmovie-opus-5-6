#!/bin/bash
# ./render.sh setup          smoke, dust and fire simulations (once, before the first render)
# ./render.sh open|gate|1..6 [PROCS]   one piece, 1920x1080, 30 frames a second. Finished frames are skipped, so it can be stopped and restarted.
# ./render.sh all [PROCS]    everything
# PROCS = how many copies run side by side. Each uses 4 CPU threads and about 4 GB of memory, so use (CPU cores / 4).
cd "$(dirname "$0")"; mkdir -p out/final cache logs; P=${2:-1}
SET="out=out/final w=1920 fps=30 spp=2 lit=2 resume=1"
[ -f out/core.wasm ] || ./build.sh || exit 1
sims(){ for s in slam blast fire jet; do [ -f cache/sim_$s.bin ] || node js/fluid.mjs $s || exit 1; done; }
# piece NAME PART FIRSTFRAME ENDFRAME
piece(){ sims; local n=$1 part=$2 a=$3 b=$4 i pids=()
  sec(){ node -p "$1/30"; }
  # the first frame runs alone: it builds the shared models in cache/, so the copies don't build them at the same time
  node js/film.mjs part=$part $SET from=$(sec $a) to=$(sec $((a+1))) >> logs/$n.txt 2>&1 || { echo "$n: first frame failed, see logs/$n.txt"; exit 1; }
  for ((i=0;i<P;i++)); do local s=$((a+(b-a)*i/P)) e=$((a+(b-a)*(i+1)/P))
    ( for try in 1 2 3; do node js/film.mjs part=$part $SET from=$(sec $s) to=$(sec $e) >> logs/${n}_$i.txt 2>&1 && exit 0; sleep 3; done; exit 1 ) & pids+=($!); done
  for i in "${pids[@]}"; do wait $i || echo "$n: one copy failed, see logs/"; done; echo "$n finished $(date)"; }
go(){ case $1 in open) piece open 4 6000 6090;; gate) piece gate 1 6240 6312;; [1-6]) piece part$1 $1 $((($1-1)*900)) $(($1*900));; *) sed -n 2,5p "$0"; exit 1;; esac; }
case "$1" in setup) sims;; all) for x in open gate 1 2 3 4 5 6; do go $x; done;; *) go "$1";; esac
