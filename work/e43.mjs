import R from './ed.mjs'; import fs from 'fs';
R('js/shots4.mjs',[["{type:0,p:add(p,[1.3,1.3,1.5]),r:.25,e:[400,215,95],range:4,nf:1}","{type:0,p:add(p,[1.0,2.3,1.2]),r:.22,e:[1000,540,240],range:4.5,nf:1},{type:0,p:add(p,[.9,1.9,-1.7]),r:.35,e:[52,45,40],range:4,nf:1}"]]);
let q=fs.readFileSync('js/shots4.mjs','utf8').split('\n');const F="...set().filter(q=>!(/^rub/.test(q.mesh)&&Math.hypot(q.M[0],q.M[4],q.M[8])>.45&&q.M[11]>Z4+8&&q.M[11]<Z4+48&&Math.abs(q.M[3])<16))";
for(const n of ['48_titan','4a_one']){const i=q.findIndex(l=>l.includes("add_('"+n+"'"));let k=0;for(let j=i;j<i+7&&j<q.length&&!(j>i&&q[j].includes("add_('"));j++)if(q[j].includes('...set()')){q[j]=q[j].replace('...set()',F);k++;}console.log(n,k);if(k!==1)process.exit(1);}
fs.writeFileSync('js/shots4.mjs',q.join('\n'));
R('js/shots5.mjs',[["((t-149.2)/.8)**2*3.2)","((t-149.2)/.8)**2*7)"]]);
