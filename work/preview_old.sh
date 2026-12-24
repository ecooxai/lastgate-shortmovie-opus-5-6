#!/bin/bash
# work/preview.sh NAME [BASE A:B ...]   640x360 16 fps preview -> work/NAME.mp4
# with BASE and film-time ranges, only those ranges are rendered; other frames are taken from work/BASE
cd "$(dirname "$0")/.."; N=$1 B=$2; shift 2; D=work/$N; mkdir -p "$D" logs; T0=$(date +%s); F=16; W=${W:-640}
R(){ CREDIT=1 node js/film.mjs part=$1 gpu=1 out=$D w=$W fps=$F spp=2 lit=2 resume=1 from=$2 to=$3 2>&1 | grep -v Truncating >> logs/pv_$N.txt; return ${PIPESTATUS[0]}; }
if [ -n "$B" ]; then cp -c work/$B/*.jpg $D/; node -e '
const fs=require("fs");const [d,...r]=process.argv.slice(1);for(const x of r){const [a,b]=x.split(":").map(Number);for(let i=Math.floor(a*16);i<Math.ceil(b*16);i++)fs.rmSync(`${d}/f_${String(i).padStart(5,"0")}.jpg`,{force:true});}' $D "$@"; fi
miss(){ local i; for ((i=$1;i<$2;i++)); do [ -f $D/f_$(printf %05d $i).jpg ] || return 0; done; return 1; }
g(){ miss $(node -p "Math.round($2*16)") $(node -p "Math.round($3*16)") || return 0; for k in 1 2 3; do R $1 $2 $3 && return 0; done; echo "part $1 $2-$3 FAILED, see logs/pv_$N.txt"; exit 1; }
touch work/.stamp_$N
g 4 200 203; g 1 208 210.4; for p in 1 2 3 4 5 6; do g $p $(((p-1)*30)) $((p*30)); done
T1=$(date +%s); M=$(find $D -name 'f_*.jpg' -newer work/.stamp_$N | wc -l | tr -d ' ')
L=work/$N.txt; : > $L; for i in $(seq 3200 3247) $(seq 3328 3365) $(seq 0 2879); do printf "file '%s/f_%05d.jpg'\n" $N $i >> $L; done
ffmpeg -v error -y -r $F -f concat -safe 0 -i $L -i ${AUDIO:-out/film_final5.wav} -vf "setpts=N/$F/TB,format=yuv420p" -r $F -c:v libx264 -crf 18 -preset fast -c:a aac -b:a 160k -shortest -movflags +faststart work/$N.mp4 || exit 1
T2=$(date +%s); [ -f work/times.tsv ] || printf 'preview\tframes_rendered\trender_s\ts_per_frame\tencode_s\ttotal_s\n' > work/times.tsv
printf '%s\t%s\t%s\t%s\t%s\t%s\n' $N $M $((T1-T0)) $(node -p "($M?($T1-$T0)/$M:0).toFixed(3)") $((T2-T1)) $((T2-T0)) >> work/times.tsv
echo "$N: $M of $(ls $D | wc -l | tr -d ' ') frames rendered in $((T1-T0))s ($(node -p "($M?($T1-$T0)/$M:0).toFixed(2)") s each), encode $((T2-T1))s, total $((T2-T0))s; $(grep -ciE 'repaired|error' logs/pv_$N.txt) log flags"
