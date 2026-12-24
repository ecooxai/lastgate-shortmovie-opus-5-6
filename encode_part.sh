#!/bin/bash
# ./encode_part.sh 1..6 : finished frames in out/final -> parts/0N_partN_1080p.mp4 with sound. Part 1 starts with the opening picture (credit) and the gate shot.
set -e; cd "$(dirname "$0")"; mkdir -p parts; N=$1; F=out/final; L=$(mktemp); O=parts/0${N}_part${N}_1080p.mp4
FONT=${FONT:-$(fc-match -f '%{file}' 'Inter Display:medium')}
C="scale=in_range=full:out_range=tv:out_color_matrix=bt709"; Q="-c:v libx264 -preset medium -crf 18 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart"
if [ "$N" = 1 ]; then S=0; D=35.4; LIST="$(seq 6000 6089) $(seq 6240 6311) $(seq 0 899)"
 C="$C,drawtext=enable='lt(t,3)':fontfile=$FONT:textfile=tools/credit.txt:fontsize=44:fontcolor=white@0.92:shadowcolor=black@0.55:shadowx=2:shadowy=2:x=w-tw-64:y=h-th-56"
else S=$(node -p "(5.4+30*($N-1)).toFixed(1)"); D=30; LIST="$(seq $(((N-1)*900)) $((N*900-1)))"; fi
for i in $LIST; do f=$(printf "$PWD/$F/f_%05d.jpg" $i); [ -f "$f" ] || { echo "missing frame $f"; exit 1; }; printf "file '%s'\nduration 0.0333333333\n" "$f" >> "$L"; done
ffmpeg -v error -y -r 30 -f concat -safe 0 -i "$L" -ss $S -t $D -i out/film_final3.wav -vf "setpts=N/30/TB,$C,format=yuv420p" -r 30 $Q -shortest "$O"; ls -la "$O"
