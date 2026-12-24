#!/bin/bash
# work/stills.sh PART t1,t2,...   stills -> work/k/sheet.jpg   (C=columns, W=width)
cd "$(dirname "$0")/.."; rm -rf work/k/n; mkdir -p work/k/n; node js/film.mjs part=$1 gpu=1 out=work/k/n w=${W:-960} spp=2 lit=2 still=$2 2>&1 | grep -iE "error|repaired|at " ; cd work/k/n; i=0; for t in ${2//,/ }; do f=s_$(printf %05.2f $t).jpg; [ -f $f ] && mv $f q$(printf %02d $i).jpg && i=$((i+1)); done
c=${C:-2}; ffmpeg -v error -y -i q%02d.jpg -vf "scale=${T:-800}:-1,tile=${c}x$(((i+c-1)/c))" -frames:v 1 ../sheet.jpg; echo "$i stills"
