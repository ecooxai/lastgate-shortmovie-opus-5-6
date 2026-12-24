#!/bin/bash
# ./join.sh : the six files in parts/ -> the_last_gate_1080p.mp4 (185.4 s), with the unbroken soundtrack laid over the whole film
set -e; cd "$(dirname "$0")"; IN=(); for n in 1 2 3 4 5 6; do f=parts/0${n}_part${n}_1080p.mp4; [ -f "$f" ] || { echo "missing $f"; exit 1; }; IN+=(-i "$f"); done
ffmpeg -v error -stats -y "${IN[@]}" -i out/film_final3.wav -filter_complex "[0:v][1:v][2:v][3:v][4:v][5:v]concat=n=6:v=1:a=0[v]" -map "[v]" -map 6:a -t 185.4 -r 30 -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart the_last_gate_1080p.mp4
ls -la the_last_gate_1080p.mp4
