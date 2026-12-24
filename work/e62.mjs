import fs from 'fs';import R from './ed.mjs';
R('js/edit.mjs',[["EDIT.push({name:'00_gate'","EDIT.push({name:'12b_fall',a:212,b:214.41,k:[[212,25.75],[214.41,28.16]]},{name:'13_dawn',a:216,b:217.6,k:[[216,27.55],[216.75,27.86],[217.05,28.08],[217.6,28.52]]},{name:'3a_shards',a:220,b:221.88,k:[[220,83.62],[220.44,83.86],[220.495,83.872],[221.88,84.92]]});\nEDIT.push({name:'00_gate'"]]);
let L=fs.readFileSync('js/shots.mjs','utf8').split('\n');const i=L.findIndex(l=>/^ const dying=/.test(l)||l.includes('const dying=(t)'));
L[i]=L[i].replace(/\[(2[678]\.\d+|2[78]),\{/g,(m,n)=>{n=+n;if(n<26.7)return m;const v=n<27?n+.30:n+.45;return `[${v.toFixed(2)},{`;}).replace(/\bfT=27\.12/,'fT=27.57');console.log(L[i].match(/\[2\d\.\d+,\{|\[25,\{/g).join(' '),L[i].slice(-260));
let k=L.findIndex(l=>l.includes("add_('12b_fall',25.75,27.8")),q=L[k];const rp=(a,b)=>{const n=q.split(a).length-1;if(!n)throw a;q=q.split(a).join(b);console.log(a,n);};
rp("25.75,27.8,storm","25.75,28.25,storm");rp("t:27.12,n:170","t:27.57,n:170");rp("fT=27.12","fT=27.57");rp("[27.12,[-3.4","[27.57,[-3.4");rp("[27.8,[-3.3","[28.25,[-3.3");rp("[26.6,[.8,5.6","[26.85,[.85,6.0");rp("[27.15,[.5","[27.60,[.5");rp("[27.8,[.45","[28.25,[.45");rp("[27.8,.37]","[28.25,.37]");rp("[27.3,11]","[27.75,11]");L[k]=q;
const g=L.map((l,n)=>[n+1,(l.match(/dying\([^)]*\)/g)||[]).join(' ')]).filter(x=>x[1]);console.log(g);
let s=L.join('\n').split('R=dying(27.6)').join('R=dying(28.05)');fs.writeFileSync('js/shots.mjs',s);
