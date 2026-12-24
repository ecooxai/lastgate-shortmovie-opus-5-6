#!/bin/zsh
# usage: work/check.sh rN  - all checks on a finished preview, side by side
f=work/$1.mp4; [ -s $f ] || { echo "MISSING $f"; exit 1; }
ls -la $f; ffprobe -v error -show_entries format=duration -of csv=p=0 $f
grep -iE 'repaired|error' logs/pv_$1.txt | sort | uniq -c
ffmpeg -hide_banner -i $f -vf blackdetect=d=0.1,freezedetect=n=-55dB:d=0.4 -an -f null - 2>&1 | grep -oE 'black_start.*|freeze_.*' &
ffmpeg -hide_banner -i $f -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "^ +(I:|Peak:)" &
wait; tail -2 work/times.tsv; date
