import {buildWorld} from '../js/world.mjs';
const t=Date.now(),W=buildWorld({part:+process.argv[2]});const r=Object.entries(W.P).map(([k,m])=>[k,m.idx?.length/3|0,m.pos?.length/3|0,new Set(m.mat).size]);
console.log('ms',Date.now()-t,'meshes',r.length,'tris',r.reduce((a,b)=>a+b[1],0));console.log(r.map(x=>x[0]+':'+x[1]+'/'+x[3]).join(' '));const s=W.place();const c={};s.forEach(q=>c[q.mesh]=(c[q.mesh]||0)+1);console.log('placed',s.length,JSON.stringify(c));console.log(JSON.stringify(W.off),W.M.length);
