import {readFileSync as r,writeFileSync as w} from 'fs';
let s=r('work/extend.mjs','utf8');const a=s;
s=s.replace('const lim=(x,on)=>{const a=Math.abs(x)/32768;return !on||a<.48?x:Math.sign(x)*32768*(.48+.11*Math.tanh((a-.48)/.11));};',
'const lim=(x,on,k=1)=>{const a=Math.abs(x)/32768,h=.48*k,m=.11*k;return !on||a<h?x:Math.sign(x)*32768*(h+m*Math.tanh((a-h)/m));};');
if(s===a)throw 1;const n=s.split('lim(').length;console.log('lim calls',n-1);
w('work/extend.mjs',s);
