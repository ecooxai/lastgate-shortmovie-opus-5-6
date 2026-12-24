import fs from 'fs';const L=f=>{const b=fs.readFileSync(f),o=b.indexOf('data')+8;return new Int16Array(b.buffer.slice(b.byteOffset+o,b.byteOffset+o+((b.length-o)>>2)*4));};const a=L('out/film_final5.wav'),b=L('out/film_final6.wav');
const rms=(s,t)=>{let v=0;const i0=Math.round(t*48000);for(let i=0;i<2400;i++)v+=s[2*(i0+i)]**2;return Math.round(10*Math.log10(v/2400/32768**2+1e-9));};
// hits: identical samples at the shifted place, and level across each splice
for(const[t,d]of[[26.4,0],[27.12,.45],[28.8,.9],[83.86,.9],[85.12,1.35],[105.4,1.35],[158,1.35]]){let e=0;const i0=Math.round((t+5.4)*48000),k=Math.round(d*48000);for(let i=0;i<9600;i++)e=Math.max(e,Math.abs(a[2*(i0+i)]-b[2*(i0+k+i)]));console.log('hit',t,'shift',d,'max difference',e);}
for(const t of[27.02,28.28+.45,84.7+.9])console.log('splice',t,Array.from({length:14},(_,i)=>rms(b,t+5.4-.35+i*.05)).join(' '));
