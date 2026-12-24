import {execSync} from 'node:child_process';
const S=execSync('node tools/playlist.mjs ranges').toString().trim().split('\n').map(l=>l.split(' ').map(Number));
for(const f of [16,30]){const L=execSync(`node tools/playlist.mjs ${f} X`).toString().trim().split('\n').map(l=>+l.match(/f_(\d+)/)[1]);
 const bad=L.filter(i=>!S.some(([p,a,b])=>i>=Math.ceil(a*f-1e-4)&&i<Math.ceil(b*f-1e-4)));
 const J=[];for(let i=1;i<L.length;i++)if(L[i]!==L[i-1]+1)J.push(`v${(i/f).toFixed(3)}: ${(L[i-1]/f).toFixed(3)}->${(L[i]/f).toFixed(3)}`);
 console.log(f,'frames',L.length,'outside listed ranges',bad.length,'\n '+J.join('\n '));}
