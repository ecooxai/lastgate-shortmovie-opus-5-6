#!/bin/bash
# ./render_gpu.sh [PROCS]   the whole film on the GPU (macOS): 1920x1080, 30 frames a second -> the_last_gate_1080p_gpu.mp4
# W=1280 BR=6M MR=9M for 720p at 6 Mbps. D=folder in out/ for the frames, NAME=name of the video. Finished frames in that folder are skipped, so it can be stopped and restarted. Each copy pins about 5 GB of memory, so use 1 on a 16 GB machine.
cd "$(dirname "$0")"; export W=${W:-1920} CREDIT=1 D=${D:-final} NAME=${NAME:-the_last_gate_1080p_gpu}; mkdir -p out/$D cache logs; P=${1:-1}; [ -f gpu/render.metallib ] && [ -f gpu/metal_addon.node ] || ./gpu/build.sh || exit 1
./render.sh setup; T0=$(date +%s)
chunk(){ local a=$2 b=$3 try; for try in 1 2 3; do node js/film.mjs part=$1 gpu=1 out=out/$D w=${W:-1920} fps=30 spp=2 lit=2 resume=1 from=$(node -p "$a/30") to=$(node -p "$b/30") >> logs/gpu_$a.txt 2>&1 && return 0; sleep 2; done; echo "frames $a to $b failed, see logs/gpu_$a.txt"; return 1; }; export -f chunk
{ echo 4 6000 6090; echo 1 6240 6312; for p in 1 2 3 4 5 6; do echo $p $(((p-1)*900)) $((p*900)); done; } | xargs -P "$P" -L 1 bash -c 'chunk "$@"' _ || exit 1
T1=$(date +%s); L=out/frames.txt; : > $L; for i in $(seq 6000 6089) $(seq 6240 6311) $(seq 0 5399); do f=$(printf "$D/f_%05d.jpg" $i); [ -f "out/$f" ] || { echo "missing $f"; exit 1; }; printf "file '%s'\nduration 0.0333333333\n" "$f" >> $L; done
V="setpts=N/30/TB,scale=in_range=full:out_range=tv:out_color_matrix=bt709";
ffmpeg -v error -y -r 30 -f concat -safe 0 -i $L -i ${AUDIO:-out/film_final5.wav} -vf "$V,format=yuv420p" -r 30 -t 185.4 -c:v h264_videotoolbox -b:v ${BR:-24M} -maxrate ${MR:-40M} -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart $NAME.mp4 || exit 1
T2=$(date +%s); echo "frames $((T1-T0))s, encode $((T2-T1))s, total $((T2-T0))s"; ls -la $NAME.mp4
