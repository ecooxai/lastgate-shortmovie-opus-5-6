#!/bin/bash
# work/sheet.sh NAME A B N OUT.jpg   N evenly spaced preview frames of film time A..B in one picture
cd "$(dirname "$0")/.."; D=work/$1; T=$(mktemp -d); node -e 'const fs=require("fs");const [d,a,b,n,t]=process.argv.slice(1);for(let i=0;i<+n;i++){const f=Math.min(Math.ceil(b*16)-1,Math.round((+a+(b-a)*(i+.5)/n)*16));fs.copyFileSync(`${d}/f_${String(f).padStart(5,"0")}.jpg`,`${t}/${String(i).padStart(3,"0")}.jpg`);}' $D $2 $3 $4 $T
ffmpeg -v error -y -i $T/%03d.jpg -vf "tile=${C:-3}x$(( ($4+${C:-3}-1)/${C:-3} )):padding=4" -frames:v 1 $5; rm -r "$T"
