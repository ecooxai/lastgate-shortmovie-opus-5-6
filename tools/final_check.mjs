// final_check.mjs framesdir n : every frame present, right size, not black, no single-frame blinks. a list of the brightness jumps for a look by eye
import fs from 'node:fs';import {execFileSync as x} from 'node:child_process';
const [,,d,N]=process.argv,miss=[],small=[];for(let i=0;i<+N;i++){const p=`${d}/f_${String(i).padStart(5,'0')}.jpg`;if(!fs.existsSync(p))miss.push(i);else if(fs.statSync(p).size<60000)small.push(i);}
console.log('missing',miss.length,miss.slice(0,6).join(' '),'| tiny files',small.join(' ')||'none');
const n=miss.length?miss[0]:+N;const b=x('nice',['-n','12','ffmpeg','-v','error','-framerate','24','-i',d+'/f_%05d.jpg','-frames:v',String(n),'-vf','scale=16:9:flags=area,format=gray','-f','rawvideo','-'],{maxBuffer:1e9});
const F=144,m=[];for(let i=0;i<n;i++){let s=0;for(let k=0;k<F;k++)s+=b[i*F+k];m.push(s/F);}
const dark=[],blink=[],same=[];for(let i=0;i<n;i++){if(m[i]<8)dark.push(i);if(i&&i<n-1){let a=0,c=0,e=0;for(let k=0;k<F;k++){const p=b[(i-1)*F+k],q=b[i*F+k],r=b[(i+1)*F+k];a+=Math.abs(q-p);c+=Math.abs(r-q);e+=Math.abs(r-p);}if(a>F*7&&c>F*7&&e<.45*Math.min(a,c))blink.push(`${i}(${(a/F).toFixed(0)},${(c/F).toFixed(0)},${(e/F).toFixed(0)})`);if(a===0)same.push(i);}}
console.log('frames',n,'| dark',dark.join(' ')||'none','| one-frame blinks',blink.join(' ')||'none','| frozen',same.join(' ')||'none');
